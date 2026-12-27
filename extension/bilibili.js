// Read the active video part with the same public interfaces used by the player.
// No cookie access, request interception, URL signing or playback downloads.
(()=>{
  const api='https://api.bilibili.com'
  function current(){
    const m=location.pathname.match(/^\/video\/(BV[a-zA-Z0-9]{10}|av[1-9]\d{0,15})\/?$/)
    const p=Number(new URL(location.href).searchParams.get('p')||1)
    if(m&&Number.isInteger(p)&&p>0&&p<100000)return {code:m[1],p,key:'bili_'+m[1]+'_p'+p}
  }
  async function json(url,credentials='include'){
    const r=await fetch(url,{credentials,redirect:'error',signal:AbortSignal.timeout(4200)})
    if(!r.ok)throw Error('unavailable')
    return r.json()
  }
  const matches=(data,code)=>data&&(data.bvid===code||'av'+data.aid===code)
  const priority=track=>/^(zh|cmn)/i.test(track.lan)?0:/^ai-zh/i.test(track.lan)?1:track.ai_status?3:2
  function normalize(raw){
    const list=[]
    if(!Array.isArray(raw)||raw.length>30000)return list
    for(const line of raw){
      const t=Number(line.from),end=Number(line.to)
      const text=typeof line.content==='string'?line.content.trim().replace(/\s+/g,' '):''
      if(!text||text.length>10000||!Number.isFinite(t)||!Number.isFinite(end)||t<0||end<=t)continue
      list.push({t,end,text})
    }
    return list.sort((a,b)=>a.t-b.t)
  }
  async function read(ctx,reply){
    let info=window.__INITIAL_STATE__?.videoData
    if(!matches(info,ctx.code)||!info.pages?.[ctx.p-1]){
      const arg=ctx.code.startsWith('BV')?'bvid='+ctx.code:'aid='+ctx.code.slice(2)
      info=(await json(api+'/x/web-interface/view?'+arg)).data
    }
    if(!matches(info,ctx.code))return
    const page=info.pages?.find(p=>Number(p.page)===ctx.p)||info.pages?.[ctx.p-1]
    const cid=Number(page?.cid||(ctx.p===1&&info.cid)),aid=Number(info.aid)
    if(!Number.isSafeInteger(cid)||cid<1||!Number.isSafeInteger(aid)||aid<1)return
    reply.title=String(info.title||'').slice(0,250)
    if(info.pages?.length>1)reply.title+=' · P'+ctx.p+' '+String(page.part||'').slice(0,120)
    reply.author=String(info.owner?.name||'').slice(0,140)
    const video=document.querySelector('#bilibili-player video,.bpx-player-video-wrap video,.bpx-player-video-wrap bwp-video,video')
    const expected=Number(page?.duration||(info.pages?.length===1&&info.duration))
    const duration=Number(video?.duration)||expected
    if(expected&&duration&&Math.abs(duration-expected)>Math.max(6,expected*.035)){
      reply.reason='part';return
    }
    const compact=t=>t.toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
    const sample=()=>{
      const node=document.querySelector('.bpx-player-subtitle-panel-text,.bpx-player-subtitle-panel .subtitle-item-text,.bilibili-player-video-subtitle span')
      const text=node?.getClientRects().length?compact(node.innerText||''):''
      return text.length>=4?{t:video?.currentTime,text}:null
    }
    const reference=sample()
    let rejected=false,loaded=false,restricted=false
    const attempted=new Set()
    const tracks=Number(info.cid)===cid&&Array.isArray(info.subtitle?.list)?[...info.subtitle.list]:[]
    // The resource log can contain previous episodes. Reuse only a player request
    // that identifies both this upload and its exact part, never a bare subtitle URL.
    const seen=performance.getEntriesByType('resource').map(r=>r.name).reverse()
    const params='aid='+aid+'&cid='+cid
    const player=seen.find(name=>{
      if(!name.startsWith(api+'/x/player/'))return false
      const u=new URL(name),q=u.searchParams
      return ['/x/player/wbi/v2','/x/player/v2'].includes(u.pathname)&&q.get('cid')===String(cid)&&
        (q.get('aid')===String(aid)||q.get('bvid')===info.bvid)
    })
    const routes=[player,api+'/x/player/wbi/v2?'+params,api+'/x/player/v2?'+params].filter(Boolean)
    let best=null
    async function tryTrack(tr,observed=false){
      if(!tr?.subtitle_url||current()?.key!==ctx.key)return
      try{
        const url=new URL(tr.subtitle_url,location.href)
        if(url.protocol!=='https:'||url.port||url.username||url.password||
          !/^(?:aisubtitle|i[0-9]|subtitle|s[0-9])\.hdslb\.com$/.test(url.hostname)||
          attempted.has(url.href)||attempted.size>=8)return
        attempted.add(url.href)
        const rows=normalize((await json(url,'omit')).body)
        if(!rows.length)return
        const end=rows.at(-1).end
        if(duration>0&&(end>duration+Math.max(4,duration*.02)||
          (end<duration*.62&&duration-end>35))){
          rejected=true;return
        }
        const ref=reference||sample()
        const nearby=ref?compact(rows.filter(r=>r.t<=ref.t+1.2&&r.end>=ref.t-1.2).map(r=>r.text).join('')):''
        const aligned=ref&&nearby.includes(ref.text)
        if(observed&&!aligned)return
        if(ref&&!aligned&&/[\u3400-\u9fff]/.test(ref.text)&&/zh|cmn/i.test(tr.lan)){
          rejected=true;return
        }
        const score=(aligned?100:0)+(seen.includes(url.href)?12:0)-priority(tr)
        if(!best||score>best.score)best={rows,lang:tr.lan,score,aligned:!!aligned}
      }catch{}
    }
    for(const route of new Set(routes)){
      if(current()?.key!==ctx.key)return
      try{
        const response=await json(route)
        if(response.code!==0){restricted=true;continue}
        const data=response.data,sub=data?.subtitle
        if(Number(data?.cid)!==cid||(data.aid&&Number(data.aid)!==aid)||
          (data.bvid&&info.bvid&&data.bvid!==info.bvid)){rejected=true;continue}
        if(sub?.need_login_subtitle)restricted=true
        if(Array.isArray(sub?.subtitles)){tracks.push(...sub.subtitles);loaded=true}
      }catch{}
      for(const tr of tracks.filter(Boolean).sort((a,b)=>priority(a)-priority(b))){
        await tryTrack(tr)
        if(best?.aligned||best?.score>=0)break
      }
      if(best?.aligned||best?.score>=0)break
    }
    if(!best?.aligned&&(reference||sample())){
      for(const name of seen.filter(n=>/^https:\/\/(?:aisubtitle|i\d|subtitle|s\d)\.hdslb\.com\/bfs\/(?:ai)?subtitle\//.test(n)).slice(0,3)){
        await tryTrack({subtitle_url:name,lan:'player'},true)
        if(best?.aligned)break
      }
    }
    if(best){
      reply.original=best.rows;reply.lang=best.lang;reply.reason='track';reply.aligned=best.aligned
    }else reply.reason=rejected?'mismatch':tracks.length||restricted?'restricted':loaded?'none':'unavailable'
  }
  let last=0
  window.addEventListener('message',async e=>{
    const m=e.data,ctx=current()
    if(e.source!==window||e.origin!==location.origin||!ctx||m?.type!=='tingye:read'||
       m.vid!==ctx.key||typeof m.id!=='string'||m.id.length>64||Date.now()-last<500)return
    last=Date.now()
    const reply={type:'tingye:captions',id:m.id,vid:ctx.key,reason:'unavailable'}
    try{await read(ctx,reply)}catch{}
    if(current()?.key===ctx.key)window.postMessage(reply,location.origin)
  })
})()