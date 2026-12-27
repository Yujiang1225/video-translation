const $=s=>document.querySelector(s)
const msg=s=>$('#status').textContent=s
const clean=s=>String(s??'').replace(/([\\\[\]*_#|])/g,'\\$1').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/[\r\n]+/g,' ')
function file(data,full){
  const {vid,title,author,rows,marks,notes,date}=data
  const link=VTSource.url(vid)
  const lines=['# '+clean(title),'',date+' · '+clean(author)+' · [原视频]('+link+')','']
  if(data.live)lines.push(VTSource.coverage(data),'')
  if(notes)lines.push('## 核心结论','',clean(notes.summary),'',clean(notes.keywords),'',...notes.points.map(s=>'- '+clean(s)),'')
  const fmt=r=>{const t=Math.floor(r.t);return '['+Math.floor(t/60)+':'+String(t%60).padStart(2,'0')+']('+VTSource.time(vid,t)+') '+clean(r.text)+(r.provisional?'（待核对）':'')+(r.zh&&r.zh!==r.text?'  \n'+clean(r.zh):'')+'\n'}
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
    if(!VTSource.url(n.vid)||![VTSource.platform(n.vid),n.title,n.author,n.notes?.summary,n.notes?.keywords].join(' ').toLowerCase().includes($('#search').value.trim().toLowerCase()))continue
    const tr=body.insertRow()
    tr.insertCell().textContent=n.date
    const title=tr.insertCell(),a=document.createElement('a'),by=document.createElement('small')
    a.textContent=n.title;a.href=VTSource.url(n.vid);a.target='_blank';by.textContent=VTSource.platform(n.vid)+' · '+n.author;title.append(a,by)
    const brief=tr.insertCell(),tag=document.createElement('small')
    brief.textContent=n.notes?.summary||n.rows.length+' 条字幕 · 尚未总结'
    tag.textContent=[n.live?'实时记录 · 仅已识别片段':null,n.notes?.category,n.notes?.keywords].filter(Boolean).join(' · ');brief.append(tag)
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
let pair
$('#prepare').onclick=async()=>{
  try{
    if(!await grant())return msg('未获得 DeepSeek 网站访问权限。')
    pair=await crypto.subtle.generateKey({name:'RSA-OAEP',modulusLength:3072,publicExponent:new Uint8Array([1,0,1]),hash:'SHA-256'},false,['encrypt','decrypt'])
    const pub=await crypto.subtle.exportKey('spki',pair.publicKey)
    const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',pub)),b=>b.toString(16).padStart(2,'0')).join('').slice(0,20)
    const a=document.createElement('a')
    a.href=URL.createObjectURL(new Blob([pub],{type:'application/octet-stream'}))
    a.download='Tingye-'+hash+'.pub'
    a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
    $('#load').hidden=false;msg('已生成一次性公钥 '+hash+'。请保持此页打开并导入加密文件。')
  }catch{msg('无法生成导入公钥。')}
}
$('#load').onclick=()=>$('#encrypted').click()
$('#encrypted').onchange=async e=>{
  try{
    const file=e.target.files[0]
    if(!pair||file.size!==384)throw Error()
    const data=await crypto.subtle.decrypt({name:'RSA-OAEP'},pair.privateKey,await file.arrayBuffer())
    try{await vault.save(new TextDecoder().decode(data).trim())}finally{new Uint8Array(data).fill(0)}
    pair=null;$('#load').hidden=true;msg('已加密导入 DeepSeek 密钥，尚未调用 API。');draw()
  }catch{msg('导入失败，请选择与当前公钥配对的加密文件。')}
  finally{e.target.value=''}
}
$('#test').onclick=async()=>{
  if(!confirm('用两句自写英文分别测试一次翻译和一次总结，最多两次 DeepSeek 请求，按用量计费。继续吗？'))return
  $('#test').disabled=true
  msg('正在验证翻译和总结…')
  try{msg((await chrome.runtime.sendMessage('verify-study')).message)}
  catch{msg('连接中断，未自动重试。')}
}
chrome.storage.onChanged.addListener(changes=>{if(Object.keys(changes).some(k=>k.startsWith('note_')))draw()})
draw()
