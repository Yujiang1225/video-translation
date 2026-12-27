// Page context. Only subtitle text and timestamps leave this script.
(() => {
  const getId=()=>new URL(location.href).searchParams.get('v')
  async function read(track,vid,translate){
    if(!track?.baseUrl)return []
    const url=new URL(track.baseUrl,location.href)
    if(url.origin!==location.origin||url.pathname!=='/api/timedtext'||url.searchParams.get('v')!==vid)return []
    url.searchParams.set('fmt','json3')
    if(translate)url.searchParams.set('tlang',translate)
    const r=await fetch(url,{signal:AbortSignal.timeout(3800),redirect:'error'})
    if(!r.ok)return []
    const items=await r.json(), rows=[]
    for(const e of items.events||[]){
      const text=(e.segs||[]).map(s=>s.utf8||'').join('').replace(/\s+/g,' ').trim()
      const t=e.tStartMs/1000
      if(!text||!Number.isFinite(t))continue
      const prev=rows.at(-1)
      if(prev&&prev.t===t){prev.text+=' '+text;continue}
      if(prev)prev.end=Math.min(prev.end,t)
      rows.push({t,end:t+(e.dDurationMs||4500)/1000,text})
    }
    return rows
  }
  let last=0
  window.addEventListener('message',async e=>{
    const msg=e.data
    if(e.source!==window||e.origin!==location.origin||msg?.type!=='tingye:read'||msg.vid!==getId()||
        !/^[\w-]{11}$/.test(msg.vid)||Date.now()-last<500)return
    last=Date.now()
    const reply={type:'tingye:captions',vid:msg.vid,id:msg.id,original:[],chinese:[]}
    try{
      const player=document.getElementById('movie_player')
      const info=[player?.getPlayerResponse?.(),window.ytInitialPlayerResponse].find(x=>x?.videoDetails?.videoId===msg.vid&&x.captions)
      const tracks=info?.captions?.playerCaptionsTracklistRenderer?.captionTracks||[]
      const cn=tracks.find(x=>x.languageCode==='zh-Hans')||tracks.find(x=>/^zh/.test(x.languageCode))
      const lang=player?.getAudioTrack?.()?.languageCode?.split('-')[0]
      const origin=tracks.find(x=>lang&&x.languageCode===lang&&x.kind!=='asr')||tracks.find(x=>x.languageCode==='en'&&x.kind!=='asr')||tracks.find(x=>x.kind==='asr')||tracks[0]
      if(!origin)return
      reply.lang=origin.languageCode
      const [a,b]=await Promise.all([
        read(origin,msg.vid).catch(()=>[]),
        cn===origin?[]:read(cn||origin,msg.vid,cn?null:'zh-Hans').catch(()=>[])
      ])
      reply.original=a
      reply.chinese=b
    }catch{}finally{if(getId()===msg.vid)window.postMessage(reply,location.origin)}
  })
})()
