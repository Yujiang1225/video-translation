const $=s=>document.querySelector(s)
const msg=s=>$('#status').textContent=s
const clean=s=>String(s??'').replace(/([\\\[\]*_#|])/g,'\\$1').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/[\r\n]+/g,' ')
function file(data,full){
  const {vid,title,author,rows,marks,notes,date}=data
  const link='https://www.youtube.com/watch?v='+vid
  const lines=['# '+clean(title),'',date+' · '+clean(author)+' · [原视频]('+link+')','']
  if(notes)lines.push('## 核心结论','',clean(notes.summary),'',clean(notes.keywords),'',...notes.points.map(s=>'- '+clean(s)),'')
  const fmt=r=>{const t=Math.floor(r.t);return '['+Math.floor(t/60)+':'+String(t%60).padStart(2,'0')+']('+link+'&t='+t+'s) '+clean(r.text)+(r.zh&&r.zh!==r.text?'  \n'+clean(r.zh):'')+'\n'}
  if(marks?.length)lines.push('## 标记','',...marks.filter(i=>rows[i]).map(i=>fmt(rows[i])))
  if(full)lines.push('## 逐句回看','',...rows.map(fmt))
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/markdown;charset=utf-8'}))
  a.download=title.replace(/[^\p{L}\p{N} ._-]/gu,'').slice(0,54)+'-'+vid+(full?'-完整版':'-精简版')+'.md'
  a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
}
async function draw(){
  const saved=await chrome.storage.local.get(null)
  $('#keyState').textContent='DeepSeek 设置 · '+(saved.studyReady?'已保存':'未设置')
  const body=$('tbody');body.replaceChildren()
  for(const [k,n] of Object.entries(saved).filter(([k])=>k.startsWith('note_')).sort((a,b)=>b[1].date.localeCompare(a[1].date))){
    if(!/^[\w-]{11}$/.test(n.vid)||![n.title,n.author,n.notes?.summary,n.notes?.keywords].join(' ').toLowerCase().includes($('#search').value.trim().toLowerCase()))continue
    const tr=body.insertRow()
    tr.insertCell().textContent=n.date
    const title=tr.insertCell(),a=document.createElement('a'),by=document.createElement('small')
    a.textContent=n.title;a.href='https://www.youtube.com/watch?v='+n.vid;a.target='_blank';by.textContent=n.author;title.append(a,by)
    const brief=tr.insertCell(),tag=document.createElement('small')
    brief.textContent=n.notes?.summary||n.rows.length+' 条字幕 · 尚未总结'
    tag.textContent=[n.notes?.category,n.notes?.keywords].filter(Boolean).join(' · ');brief.append(tag)
    const cell=tr.insertCell()
    for(const full of [true,false]){
      if(!full&&!n.notes&&!n.marks?.length)continue
      const b=document.createElement('button');b.textContent=full?'完整版':'精简版';b.onclick=()=>file(n,full);cell.append(b)
    }
  }
  $('#empty').hidden=!!body.rows.length
}
$('#search').oninput=draw
const grant=()=>chrome.permissions.request({origins:['https://api.deepseek.com/*']})
$('#apply').onclick=async()=>{
  if(!await grant())return msg('未获得 DeepSeek 网站访问权限。')
  try{await vault.save($('#key').value.trim());msg('已保存，未发出计费请求。');draw()}
  catch{msg('请核对密钥格式或浏览器存储。')}
  finally{$('#key').value=''}
}
$('#forget').onclick=async()=>{await vault.clear();msg('已移除浏览器内的密钥。');draw()}
$('#test').onclick=async()=>{
  if(!confirm('用两句自写英文分别测试一次翻译和一次总结，最多两次 DeepSeek 请求，按用量计费。继续吗？'))return
  $('#test').disabled=true
  msg('正在验证翻译和总结…')
  try{msg((await chrome.runtime.sendMessage('verify-study')).message)}
  catch{msg('连接中断，未自动重试。')}
}
chrome.storage.onChanged.addListener(changes=>{if(Object.keys(changes).some(k=>k.startsWith('note_')))draw()})
draw()
