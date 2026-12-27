// Archive identifiers are never arbitrary links. Keep older YouTube keys unchanged.
globalThis.VTSource=(()=>{
  const part=/^bili_(BV[a-zA-Z0-9]{10}|av[1-9]\d{0,15})_p([1-9]\d{0,4})$/
  function url(id){
    const m=part.exec(id)
    if(m)return 'https://www.bilibili.com/video/'+m[1]+'/?p='+m[2]
    if(/^[\w-]{11}$/.test(id))return 'https://www.youtube.com/watch?v='+id
    return ''
  }
  function page(loc){
    if(loc.origin==='https://www.youtube.com'&&loc.pathname==='/watch'){
      const v=new URLSearchParams(loc.search).get('v')
      return /^[\w-]{11}$/.test(v||'')?v:null
    }
    if(loc.origin!=='https://www.bilibili.com')return null
    const m=/^\/video\/(BV[a-zA-Z0-9]{10}|av[1-9]\d{0,15})\/?$/.exec(loc.pathname)
    const p=Number(new URLSearchParams(loc.search).get('p')||1)
    return m&&Number.isInteger(p)&&p>0&&p<100000?'bili_'+m[1]+'_p'+p:null
  }
  const time=(id,t)=>url(id)+'&t='+Math.floor(t)+(part.test(id)?'':'s')
  const platform=id=>part.test(id)?'哔哩哔哩':'YouTube'
  const stamp=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
  function coverage(note){
    if(!note.live)return ''
    const ranges=[]
    for(const row of note.rows){
      const last=ranges.at(-1)
      if(!last||row.t>last.end+4)ranges.push({t:row.t,end:row.end})
      else last.end=Math.max(last.end,row.end)
    }
    return '实时记录（仅已识别片段） · '+ranges.map(r=>stamp(r.t)+'–'+stamp(Math.ceil(r.end))).join('、')
  }
  return {url,page,platform,time,coverage,part}
})()