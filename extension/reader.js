(() => {
  const bili=location.origin==='https://www.bilibili.com'
  const speechKey=bili?'biliSpeech':'ytSpeech'
  const host = document.createElement('div')
  const ui = host.attachShadow({mode:'closed'})
  const subHost = document.createElement('div')
  const overlay = subHost.attachShadow({mode:'closed'})
  const $ = sel => ui.querySelector(sel)
  const icon=path=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`
  const waves=icon('M3 10v4m4-8v12m5-15v18m5-14v10m4-7v4')
  const cc=icon('M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM6 12h2m4 0h6M6 16h7m4 0h1')
  const segments=(id,label,options)=>`<div class="row"><span>${label}</span><div class="seg" role="group" aria-label="${label}" id="${id}">${options.map(([value,name])=>`<button value="${value}" aria-pressed="false">${name}</button>`).join('')}</div></div>`
  ui.innerHTML = `<style>
:host{all:initial;position:fixed;display:block;right:16px;top:72px;width:min(392px,calc(100vw - 24px));height:min(770px,calc(100dvh - 88px));min-width:min(322px,calc(100vw - 16px));max-width:calc(100vw - 16px);max-height:calc(100dvh - 16px);z-index:2147483646;color-scheme:dark;font:14px/1.55 system-ui,"Microsoft YaHei",sans-serif;color:#ececec;text-align:left}
*{box-sizing:border-box}
[hidden]{display:none!important}
section,#workspace,#empty{display:flex;flex-direction:column}
section{height:100%;background:#111;border-radius:19px;border:1px solid #393939;box-shadow:0 16px 52px #0004,0 2px 7px #0003;overflow:hidden;container-type:inline-size}
header,nav,.info,footer,.row,.settings-title,label,.seg{display:flex;align-items:center}
header{cursor:grab;touch-action:none;user-select:none;gap:2px;padding:14px 12px 12px 18px}
header:active{cursor:grabbing}
strong{display:flex;align-items:center;gap:10px;letter-spacing:-.45px;font:650 16px/1.25 "Segoe UI",system-ui;color:#fafafa;margin-right:auto}
.logo{font:900 15px/28px Arial;letter-spacing:-1.3px;background:#fafafa;color:#121212;border-radius:8px;width:32px;text-align:center;padding-right:1px}
button{display:inline-flex;align-items:center;justify-content:center;gap:7px;font:inherit;font-size:13px;white-space:nowrap;cursor:pointer;height:33px;background:none;color:#c4c4c4;border:0;border-radius:8px;padding:0 9px;transition:background .14s,color .14s}
button:hover:not(:disabled),header [aria-expanded=true]{background:#303030;color:white}
button:focus-visible,summary:focus-visible,input:focus-visible{outline:2px solid #ddd;outline-offset:-2px}
button:disabled{opacity:.42;cursor:default}
svg{width:17px;height:17px;flex:none;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
header button{width:32px;padding:0;color:#aaa}header svg{width:19px;height:19px}
#workspace{flex:1;min-height:0}
nav{background:#1e1e1e;border:1px solid #303030;margin:2px 14px 0;padding:4px;gap:1px;border-radius:13px}
nav button{flex:1;padding:0 4px;font-weight:500;color:#e5e5e5;height:34px}
nav #audio{flex:0 0 34px;color:#b8b8b8}
nav #source{flex:1.15;background:#333;color:white}
nav #source:hover{background:#414141}
.divider{width:1px;height:16px;background:#404040;margin:0 4px}
.info{gap:6px;justify-content:space-between;padding:9px 15px 9px 19px;color:#999;font-size:12px;border-bottom:1px solid #262626;overflow-wrap:anywhere}
.info button{color:#ddd;font-size:12px;gap:6px;height:27px;padding:0 6px}
.info svg{width:14px;height:14px}
#follow[aria-pressed=false],#stop{background:#343434;color:#fff}
#stop svg,#mark[aria-pressed=true] svg{fill:currentColor}
#status{max-height:4.7em;overflow:auto;scrollbar-width:thin}
main,#options,details{overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#494949 transparent}
main{flex:1;min-height:46px;padding:9px 10px}
main:empty,main:not(:empty)+#empty{display:none}
#empty{flex:1;align-items:center;justify-content:center;text-align:center;min-height:0;overflow:auto;gap:6px;font-size:13px;color:#a1a1a1}
#empty>*{flex-shrink:0}#empty>svg{width:38px;height:38px;stroke-width:1.25;margin-bottom:8px}
#empty b{font-size:16px;color:#eee}
#dictate{margin-top:10px;font-size:12px;color:#ccc;background:#212121}
main button{display:grid;grid-template-columns:47px minmax(0,1fr);gap:0;height:auto;text-align:left;align-items:start;width:100%;padding:12px 11px;margin-bottom:3px;line-height:1.7;font-size:var(--vt-font,15px);color:#b2b2b2;white-space:normal;overflow-wrap:anywhere;border-radius:9px}
main button:hover:not(:disabled){background:#202020}
time{font-size:12px;color:#909090;font-variant-numeric:tabular-nums;margin-top:3px}
main button.active,main button.active:hover:not(:disabled){color:white;font-weight:750;background:#2b2b2b;box-shadow:inset 3px 0 white}
.active time{font-weight:700;color:#fff}
small{grid-column:2;display:block;font-weight:400;color:#aaa;font-size:13px;margin-top:4px}
footer{border-top:1px solid #303030;padding:11px 18px 13px 10px;gap:4px}
#save,#done{background:#f6f6f6;color:#111;font-weight:650;margin-left:auto;padding-inline:14px}
#save:hover,#done:hover{background:#ddd}
#mark[aria-pressed=true]{color:white}
details{max-height:30%;flex-shrink:0;padding:11px 18px;border-top:1px solid #303030}
details div{white-space:pre-wrap;margin-top:9px;line-height:1.75;overflow-wrap:anywhere}
summary{cursor:pointer;font-weight:650}
#options{padding:14px 19px 18px;border-top:1px solid #2b2b2b;font-size:13px}
.settings-title{font-size:16px;margin-bottom:17px}
.row,label{gap:10px;margin-bottom:14px;color:#ccc}
.row>span{width:58px}
.seg{flex:1;padding:3px;background:#202020;border-radius:9px}
.seg button{flex:1;height:31px;padding:0 3px;font-size:12px;border-radius:6px}
.seg [aria-pressed=true],.seg [aria-pressed=true]:hover:not(:disabled){background:#fafafa;color:#121212;font-weight:650}
.styles{border-block:1px solid #303030;padding:19px 0 5px;margin:20px 0 14px}
label{display:grid;grid-template-columns:58px 1fr 42px}
input{width:100%;margin:0;cursor:pointer;accent-color:#eee}
output{text-align:right;color:#fff;font-variant-numeric:tabular-nums}
#reset{background:#242424;width:100%}
#grip{position:absolute;bottom:2px;right:2px;width:18px;height:18px;cursor:nwse-resize;touch-action:none;background:linear-gradient(135deg,transparent 46%,#666 48% 52%,transparent 54% 60%,#666 62% 66%,transparent 68%);clip-path:inset(4px)}
@container(max-width:362px){
header{padding:9px 7px 9px 12px}strong{font-size:14px;gap:7px}
nav{margin-inline:9px}nav button,footer button{font-size:12px;gap:4px;padding-inline:3px}
nav #audio{flex-basis:27px}.divider{margin:0 2px}
footer{padding:8px 14px 9px 10px;gap:9px}
#options{padding:10px 12px}.row{gap:5px}.seg button{padding:0 1px}
.info{padding:6px 10px 6px 14px}main{padding:6px}
}
@container(max-width:307px){nav button:not(#audio) svg,footer svg{display:none}header button{width:26px}strong{font-size:12px}}
@media(max-height:430px){#empty>svg,#empty span{display:none}#workspace{overflow-y:auto}header{padding-block:6px}#empty{min-height:90px}main{min-height:95px}}
#pin{display:none}
:host(.mini){width:82px!important;min-width:0!important;height:42px!important;left:var(--pin-x)!important;top:var(--pin-y)!important;right:auto!important}
:host(.mini) section{display:none}
:host(.mini) #pin{display:flex;height:100%;padding:5px;gap:3px;align-items:center;background:#111;border:1px solid #484848;border-radius:15px;box-shadow:0 4px 16px #0004;user-select:none}
#expand{padding:0;cursor:grab;touch-action:none;height:30px;width:34px}
#expand:hover{color:#111;background:#ddd}#expand:active{cursor:grabbing}
#miniEye{width:32px;height:30px;padding:0}
#follow[aria-pressed=true]{cursor:pointer;color:#bbb}
#exit svg{width:16px}
@container(max-width:342px){header{gap:0}header button{width:28px}footer{gap:5px}#save{padding-inline:9px}}
  </style>
  <div id="pin"><button class="logo" id="expand" aria-label="展开 Video Translation" title="点击展开 · 拖动浮标">VT</button><button id="miniEye"></button></div>
  <section>
    <header title="拖动移动，双击还原">
      <strong><span class="logo">VT</span>Video Translation</strong>
      <button id="library" title="学习库" aria-label="学习库">${icon('M4 4v16M9 4v16m4-15 4-1 4 15-4 1z')}</button>
      <button id="settings" title="字幕设置" aria-label="字幕设置" aria-expanded="false" aria-controls="options">${icon('M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm6 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z')}</button>
      <button id="close" aria-label="收起面板" title="收起为 VT 浮标">${icon('M5 12h14')}</button>
      <button id="exit" aria-label="关闭 Video Translation" title="关闭面板和字幕，停止当前任务">${icon('M5 5l14 14M19 5 5 19')}</button>
    </header>
    <div id="workspace">
      <nav aria-label="字幕工具">
        <button id="source" title="读取当前视频字幕">${cc}读取字幕</button>
        <button id="audio" title="听写 · 识别正在播放的音轨" aria-label="听写">${waves}</button>
        <span class="divider"></span>
        <button id="translate" title="使用 DeepSeek 翻译">${icon('M2 5h12M8 3v2m3 0c0 5-3 9-8 12m2-8c1 3 3 5 6 7m1 5 5-12 5 12m-8-4h6')}AI 翻译</button>
        <button id="summary" title="使用 DeepSeek 生成摘要">${icon('M4 6h8M4 12h9M4 18h13m1-16c.4 3 1.4 4 4 4.5-2.6.5-3.6 1.5-4 4.5-.4-3-1.4-4-4-4.5C16.6 6 17.6 5 18 2Z')}AI 总结</button>
      </nav>
      <div class="info">
        <span id="status" role="status"></span>
        <button id="pack" hidden>安装语言包</button>
        <button id="stop" hidden disabled>${icon('M6 6h12v12H6z')}停止</button>
        <button id="follow" hidden aria-pressed="true" title="回到正在播放的句子">${icon('M4 5v14m5-10v6m5-12v18m5-14v10')}<span>跟随播放</span></button>
      </div>
      <main></main>
      <div id="empty">${cc}<b>从视频字幕开始</b><span>点击「读取字幕」加载时间轴</span><button id="dictate">${waves}没有字幕？试试本地听写</button><button id="recordCC" hidden>跟录播放器 CC 字幕</button></div>
      <details id="result" hidden><summary>学习摘要</summary><div></div></details>
      <footer>
        <button id="mark" title="标记当前句" aria-pressed="false">${icon('M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4z')}<span>标记</span></button>
        <button id="off"></button>
        <button id="save">${icon('M3 4h18v4H3zM5 8v12h14V8m-9 5h4')}归档学习</button>
      </footer>
    </div>
    <div id="options" hidden>
      <div class="settings-title"><b>字幕设置</b><button id="done">完成</button></div>
      ${segments('mode','显示位置',[['画面内','画面内'],['画面下方','画面下方'],['仅右栏','仅浮窗']])}
      ${segments('lang','显示语言',[['中文','简体中文'],['双语','双语'],['原文','原文']])}
      ${segments('target','AI 译为',[['zh','简体中文'],['en','英语']])}
      ${segments(speechKey,'听写语言',[['zh-CN','普通话'],['en-US','英语']])}
      <div class="styles">
        <label for="listSize">浮窗字号<input type="range" min="13" max="26" id="listSize"><output id="listSizeVal" for="listSize"></output></label>
        <label for="size">画面字号<input type="range" min="14" max="40" id="size"><output id="sizeVal" for="size"></output></label>
        <label for="shade">背景浓度<input type="range" min="0" max="100" id="shade"><output id="shadeVal" for="shade"></output></label>
      </div>
      <button id="reset">${icon('M12 2v5m0 10v5M2 12h5m10 0h5M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0Z')}画面字幕居中</button>
    </div>
    <div id="grip" title="拖动调整大小"></div>
  </section>`
  overlay.innerHTML=`<style>:host{all:initial;display:block;z-index:2147483645;pointer-events:none}
  div{box-sizing:border-box;cursor:grab;touch-action:none;user-select:none;font:750 18px/1.48 system-ui,"Microsoft YaHei";color:white;text-align:center;border-radius:7px;padding:5px 13px;pointer-events:auto;max-width:96%;margin:auto;overflow-wrap:anywhere;text-shadow:0 2px 5px #000,0 0 1px #000;white-space:pre-line}
  </style><div></div>`
  const cap=overlay.querySelector('div'), list=$('main'), state={biliSpeech:'zh-CN',ytSpeech:'en-US',listSize:15,target:'zh',mode:'画面内',lang:'中文',size:18,shade:55,x:.5,y:.82}
  const status=t=>$('#status').textContent=t
  const video=()=>bili?(document.querySelector('#bilibili-player video,.bpx-player-video-wrap video,.bpx-player-video-wrap bwp-video')||document.querySelector('video,bwp-video')):document.querySelector('#movie_player video.html5-main-video') || document.querySelector('video')
  const id=()=>VTSource.page(location)
  let live=false,ccTimer,liveAbort,meta={}
  if(bili){
    $('#recordCC').hidden=false
    $('#recordCC').onclick=()=>request('cc').catch(()=>{finish();status('跟录未启动。')})
    $('#empty b').textContent='把这一课存入学习库'
    $('#empty span').textContent='点「归档学习」直接获取本分 P 的字幕'
  }
  let vid=null, rows=[], active=-1, port=null, follow=true, drag, marks=new Set(), enabled=false, timer
  let notes,run=0,asr,stream,sourceName=''
  const simplify=OpenCC.Converter({from:'tw',to:'cn'})
  const buttons=['source','audio','translate','save','summary']
  // Store only the panel geometry, independently of the subtitle position.
  const header=$('header'),grip=$('#grip')
  const clamp=(n,min,max)=>Math.max(min,Math.min(n,max))
  function layout(g){
    const vw=innerWidth,vh=innerHeight
    const w=clamp(g.w,Math.min(322,vw-16),vw-16),h=clamp(g.h,Math.min(405,vh-16),vh-16)
    const x=clamp(g.x,8,vw-w-8),y=clamp(g.y,8,vh-h-8)
    Object.assign(host.style,{right:'auto',left:x+'px',top:y+'px',width:w+'px',height:h+'px'})
    host.classList.toggle('compact',h<526||w<351)
  }
  function box(){
    const {x,y,width:w,height:h}=host.getBoundingClientRect()
    return {x,y,w,h}
  }
  let geometry
  chrome.storage.local.get('geometry').then(v=>{geometry=v.geometry;if(geometry&&host.isConnected)layout(geometry)})

  for(const handle of [header,grip]){
    let origin
    handle.onpointerdown=e=>{
      if(e.button!==0||e.target.closest('button'))return
      origin={...box(),mx:e.clientX,my:e.clientY}
      handle.setPointerCapture(e.pointerId);e.preventDefault()
    }
    handle.onpointermove=e=>{
      if(!origin)return
      const {x,y,w,h,mx,my}=origin,dx=e.clientX-mx,dy=e.clientY-my
      if(handle===grip)layout({x,y,w:Math.min(w+dx,innerWidth-x-8),h:Math.min(h+dy,innerHeight-y-8)})
      else layout({x:x+dx,y:y+dy,w,h})
    }
    handle.onlostpointercapture=()=>{
      if(!origin)return
      origin=null;geometry=box();chrome.storage.local.set({geometry});tick(true)
    }
  }
  header.ondblclick=e=>{
    if(e.target.closest('button'))return
    geometry=null;host.removeAttribute('style');host.classList.remove('compact')
    chrome.storage.local.remove('geometry')
  }
  function busy(on){
    for(const key of buttons) $('#'+key).disabled=on
    $('#recordCC').disabled=on;$('#pack').hidden=true
    $('#stop').disabled=!on;$('#stop').hidden=!on;$('#dictate').disabled=on;syncToolbar()
  }
  function finish(){
    if(live&&asr&&vid===id()&&rows.some(r=>r.partial)){
      for(const row of rows)if(row.partial){row.partial=false;row.provisional=true}
      snapshot()
    }
    run++;clearInterval(ccTimer);ccTimer=null;liveAbort?.abort()

    if(asr){asr.onend=null;asr.abort();asr=null}if(stream){stream.getTracks().forEach(track=>track.stop());stream=null}if(port){port.disconnect();port=null}busy(false)}
  function cleanSpeech(text){
    return text.replace(/([\p{Script=Han}])\s+(?=[\p{Script=Han}])/gu,'$1').trim()
  }
  function change(){
    if(vid===id())return
    $('#result').hidden=true;notes=null;sourceName='';finish();live=false;meta={};vid=id();rows=[];marks.clear();list.replaceChildren();active=-1;subHost.remove();syncToolbar()
    status(vid?(bili?'哔哩哔哩 · 可直接归档，无需 AI':'优先使用 YouTube 自带字幕 · AI 按量计费'):'请打开普通视频页。')
  }
  function label(r){
    return state.lang==='原文'||!r.zh?r.text:state.lang==='双语'?r.zh+'\n'+r.text:r.zh
  }
  function stamp(n){return Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0')}
  function remember(){
    if(vid)chrome.storage.local.set({['marks_'+vid]:[...marks]})
  }
  function restoreMarks(){
    const v=vid,base=marks
    chrome.storage.local.get('marks_'+v).then(values=>{
      if(vid!==v||marks!==base)return
      const saved=values['marks_'+v]
      if(!Array.isArray(saved))return
      marks=new Set(saved)
      rows.forEach((_,i)=>paint(i))
      tick(true)
    })
  }
  function paint(i){
    const r=rows[i],b=list.children[i]||document.createElement('button')
    const ts=document.createElement('time')
    ts.textContent=(marks.has(i)?'★ ':'')+stamp(r.t)
    b.replaceChildren(ts,document.createTextNode((state.lang==='原文'?r.text:(r.zh||r.text))+(r.provisional?'（待核对）':'')))
    if(state.lang==='双语' && r.zh && r.zh!==r.text){const s=document.createElement('small');s.textContent=r.text;b.append(s)}
    b.onclick=()=>{const v=video();if(v){v.currentTime=r.t;follow=true;tick(true)}}
    if(!b.parentNode)list.append(b)

  }
  function position(){
    const w=subHost.clientWidth,h=subHost.clientHeight
    const limit=(n,max)=>Math.max(0,Math.min(n,max))
    cap.style.left=limit(w*state.x-cap.offsetWidth/2,w-cap.offsetWidth)+'px'
    cap.style.top=limit(h*state.y-cap.offsetHeight/2,h-cap.offsetHeight)+'px'
  }
  function tick(force=false){
    change()
    const v=video()
    if(!enabled||!v||!rows.length||document.querySelector('#movie_player.ad-showing')){subHost.remove();return}
    const player=(bili?v.closest('.bpx-player-video-wrap,.bpx-player-container,#bilibili-player'):document.querySelector('#movie_player'))||v.parentElement
    const below=state.mode==='画面下方'&&!document.fullscreenElement
    const target=below?(bili?(document.querySelector('#bilibili-player')?.parentElement||player.parentElement):(document.querySelector('#below')||player.parentElement)):player
    let lo=0,hi=rows.length
    while(lo<hi){const mid=(lo+hi)>>1;if(rows[mid].t<=v.currentTime)lo=mid+1;else hi=mid}
    const i=lo-1,r=rows[i]
    const visible=r && v.currentTime<r.end && state.mode!=='仅右栏'
    if(force||i!==active){
      list.children[active]?.classList.remove('active');active=i
      const b=list.children[i];b?.classList.add('active')
      if(b && follow && list.clientHeight){
        const row=b.getBoundingClientRect(),area=list.getBoundingClientRect()
        const delta=row.top-area.top-Math.max(0,(area.height-row.height)/2)
        const smooth=!force&&Math.abs(delta)<area.height&&!matchMedia('(prefers-reduced-motion: reduce)').matches
        list.scrollTo({top:list.scrollTop+delta,behavior:smooth?'smooth':'instant'})
      }
      syncToolbar()
    }
    if(!visible){subHost.remove();return}
    if(subHost.parentElement!==target || force){
      if(below&&bili)(document.querySelector('#bilibili-player')||player).after(subHost);else if(below&&target===player.parentElement)player.after(subHost);else if(below)target.prepend(subHost);else target.append(subHost)
      subHost.style.cssText=below?'position:relative;background:#080808;padding:8px;box-sizing:border-box':'position:absolute;inset:0'
      cap.style.position=below?'relative':'absolute'
      cap.style.width=below?'auto':'max-content'
      cap.style.left=cap.style.top=''
    }
    const text=label(r)
    if(cap.textContent!==text)cap.textContent=text
    cap.style.fontSize=state.size+'px';cap.style.backgroundColor='rgba(0,0,0,'+state.shade/100+')'
    if(!below && !drag)position()
  }
  function settings(open){
    $('#options').hidden=!open
    $('#workspace').hidden=open
    $('#settings').setAttribute('aria-expanded',String(open))
    if(!open)tick(true)
  }
  $('#settings').onclick=()=>settings($('#options').hidden)
  $('#done').onclick=()=>settings(false)
  ui.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&!$('#options').hidden){e.stopPropagation();settings(false);$('#settings').focus()}
  })
  $('#dictate').onclick=()=>$('#audio').click()
  const syncToolbar=()=>{
    $('#follow').hidden=!rows.length||!$('#stop').disabled
    $('#follow').setAttribute('aria-pressed',String(follow))
    $('#follow span').textContent=follow?'跟随播放':'回到当前句'
    $('#mark').disabled=active<0
    $('#mark').setAttribute('aria-pressed',String(marks.has(active)))
    $('#mark span').textContent=marks.has(active)?'已标记':'标记'
  }
  function prefs(){
    syncEyes()
    for(const key of ['mode','lang','target',speechKey]){
      for(const b of $('#'+key).children)b.setAttribute('aria-pressed',String(b.value===state[key]))
    }
    for(const key of ['size','shade','listSize']){
      $('#'+key).value=state[key]
      $('#'+key+'Val').value=state[key]+(key==='shade'?'%':' px')
    }
    $('#translate').title='使用 DeepSeek 译为'+(state.target==='en'?'英语':'简体中文')
    list.style.setProperty('--vt-font',state.listSize+'px')
    tick(true)
  }
  chrome.storage.local.get('prefs').then(x=>{Object.assign(state,x.prefs);prefs()})
  $('#library').onclick=()=>chrome.runtime.sendMessage('library')
  function store(){chrome.storage.local.set({prefs:state})}
  for(const k of ['mode','lang','target',speechKey])$('#'+k).onclick=e=>{
    const b=e.target.closest('button')
    if(!b)return
    if(k==='mode'&&state.mode!=='仅右栏')state.previousMode=state.mode
    if(k===speechKey)$('#pack').hidden=true
    state[k]=b.value
    if(k==='lang')rows.forEach((_,i)=>paint(i))
    prefs();store()
  }
  for(const k of ['size','shade','listSize'])$('#'+k).oninput=e=>{
    state[k]=+e.target.value;prefs();store()
  }
  cap.onpointerdown=e=>{
    if(cap.style.position!=='absolute')return
    e.preventDefault();e.stopPropagation();cap.setPointerCapture(e.pointerId)
    const p=cap.getBoundingClientRect();drag=[e.clientX-p.left-p.width/2,e.clientY-p.top-p.height/2]
  }
  cap.onpointermove=e=>{
    if(!drag)return
    const p=subHost.getBoundingClientRect()
    state.x=(e.clientX-drag[0]-p.left)/p.width;state.y=(e.clientY-drag[1]-p.top)/p.height;position()
  }
  cap.onlostpointercapture=()=>{drag=null;store()}
  cap.onclick=e=>e.stopPropagation()
  $('#reset').onclick=()=>{state.x=.5;state.y=.82;prefs();store()}
  function parseSegment(el){
    const time=el.querySelector('.segment-timestamp,[class*="Timestamp"],[class*="timestamp"]')
    const words=el.querySelector('.segment-text,[class*="SegmentText"],[class*="segment-text"]')
    const labels=[el.getAttribute('aria-label'),time&&words&&time.textContent.trim()+' '+words.textContent.trim(),
      el.innerText,el.textContent]
    for(const value of labels){
      if(!value)continue
      const s=value.replace(/[\u200b-\u200f\ufeff]/g,'').replace(/\s+/g,' ').trim()
      const clock=s.match(/^(\d{1,4}:[0-5]\d(?::[0-5]\d)?)\s*(.+)$/)
      if(clock){
        const t=clock[1].split(':').reduce((n,p)=>n*60+Number(p),0)
        const repeated=clock[2].match(/^(?:(\d+)小[时時])?(?:(\d+)分[钟鐘])?(?:(\d+)秒[钟鐘])?\s+(.+)$/)
        const duplicate=repeated&&Number(repeated[1]||0)*3600+Number(repeated[2]||0)*60+Number(repeated[3]||0)===t
        return {t,text:duplicate?repeated[4]:clock[2]}
      }
      const label=s.match(/^(?:(\d+)\s*(?:小时|小時|hours?)[,， ]*)?(?:(\d+)\s*(?:分钟|分鐘|分|minutes?)[,， ]*)?(?:(\d+)\s*(?:秒钟|秒鐘|秒|seconds?))?[,， ]*(.+)$/i)
      if(label&&label.slice(1,4).some(x=>x!=null))
        return {t:Number(label[1]||0)*3600+Number(label[2]||0)*60+Number(label[3]||0),text:label[4]}
    }
  }
  function transcript(){
    const player=video()
    if(!player || document.querySelector('#movie_player.ad-showing'))return
    for(const track of Array.from(player.textTracks||[])){
      if(!['subtitles','captions'].includes(track.kind)||!track.cues?.length)continue
      const cues=Array.from(track.cues).map(c=>({t:c.startTime,end:c.endTime,text:c.text?.trim()})).filter(c=>c.text)
      if(cues.length && cues[0].t<60 && cues.at(-1).end>=player.duration-60)return cues
    }
    const duration=player.duration
    if(!Number.isFinite(duration))return
    const panels=Array.from(document.querySelectorAll('[target-id*="transcript"],ytd-transcript-renderer,yt-transcript-view-model,ytd-engagement-panel-section-list-renderer[visibility="ENGAGEMENT_PANEL_VISIBILITY_EXPANDED"]'))
    const search=document.querySelector('input[placeholder*="转写"],input[placeholder*="transcript" i],input[placeholder*="文字稿"]')
    if(search){
      let root=search.parentElement
      while(root&&root!==document.body&&root.querySelectorAll('[role="button"][aria-label],button[aria-label]').length<5)root=root.parentElement
      if(root&&root!==document.body)panels.push(root)
    }
    for(const panel of panels){
      if(!panel.getClientRects().length)continue
      const data=[]
      const selectors='[role="button"],button,ytd-transcript-segment-renderer,yt-transcript-segment-view-model,transcript-segment-view-model,yt-transcript-segment-view-model-v2,[class*="TranscriptSegmentViewModelHost"]'
      for(const el of panel.querySelectorAll(selectors)){
        if(el.parentElement.closest(selectors)&&panel.contains(el.parentElement.closest(selectors)))continue
        const item=parseSegment(el)
        if(!item)continue
        const {t,text}=item
        const prev=data.at(-1)
        if(t>duration||prev&&t<prev.t)continue
        if(prev&&t===prev.t){if(!prev.text.endsWith(text))prev.text+=' '+text;continue}
        if(prev)prev.end=Math.min(prev.t+12,t)
        data.push({t,end:t+5,text})
      }
      if(data.length&&data[0].t<=60&&data.at(-1).t>=duration-60)return data
    }
  }
  async function pageTranscript(){
    let page=transcript()
    if(page)return page
    const target=vid
    const findButton=()=>document.querySelector('ytd-video-description-transcript-section-renderer button')||
      [...document.querySelectorAll('ytd-watch-metadata button, #description button')].find(b=>
        /^(内容转文字|显示文字记录|显示转写文稿|显示字幕稿|Show transcript|顯示轉錄稿)$/i.test((b.getAttribute('aria-label')||b.textContent).trim()))
    let button=findButton()
    if(!button){
      document.querySelector('ytd-watch-metadata #description #expand')?.click()
      await new Promise(resolve=>setTimeout(resolve,350))
      if(target!==id()||!enabled)return
      button=findButton()
    }
    if(!button)return transcript()
    const opened=!document.querySelector('[target-id*="transcript"][visibility="ENGAGEMENT_PANEL_VISIBILITY_EXPANDED"]')
    if(opened)button.click()
    for(let i=0;i<24;i++){
      await new Promise(resolve=>setTimeout(resolve,250))
      if(target!==id()||!enabled)return
      page=transcript()
      if(page){
        if(opened){
          const panels=document.querySelectorAll('[target-id*="transcript"],ytd-engagement-panel-section-list-renderer[visibility="ENGAGEMENT_PANEL_VISIBILITY_EXPANDED"]')
          for(const panel of panels){
            if(!panel.getClientRects().length||!panel.querySelector('input[placeholder*="转写"],input[placeholder*="transcript" i],ytd-transcript-renderer,[class*="TranscriptSegment"],[aria-label^="0秒"]'))continue
            const close=panel.querySelector('#visibility-button button,button[aria-label="关闭"],button[aria-label="Close"]')
            if(close){close.click();break}
          }
        }
        return page
      }
    }
  }
  function trackRows(list){
    if(!Array.isArray(list)||list.length>30000)return []
    return list.filter(r=>Number.isFinite(r?.t)&&r.t>=0&&Number.isFinite(r.end)&&r.end>=r.t&&typeof r.text==='string'&&r.text.length<12000)
      .map(r=>({t:r.t,end:r.end,text:r.text})).sort((a,b)=>a.t-b.t)
  }
  function fromPlayer(target){
    return new Promise(resolve=>{
      const nonce=crypto.randomUUID()
      const finish=data=>{clearTimeout(timeout);window.removeEventListener('message',receive);resolve(data)}
      const receive=e=>{
        const d=e.data
        if(e.origin!==location.origin||e.source!==window||d?.type!=='tingye:captions'||d.id!==nonce||d.vid!==target)return
        finish(d)
      }
      const timeout=setTimeout(()=>finish({}),bili?14500:4500)
      window.addEventListener('message',receive)
      window.postMessage({type:'tingye:read',id:nonce,vid:target},location.origin)
    })
  }
  function combine(original,cn){
    if(!original.length)return cn
    if(!cn.length)return original
    let j=0
    for(const row of original){
      while(j<cn.length&&cn[j].end<=row.t)j++
      const words=[]
      for(let k=j;k<cn.length&&cn[k].t<row.end;k++){
        const overlap=Math.min(cn[k].end,row.end)-Math.max(cn[k].t,row.t)
        if(overlap>=Math.min(.5,(row.end-row.t)/2))words.push(cn[k].text)
      }
      if(words.length)row.zh=words.join(' ')
    }
    return original
  }
  function display(data,name,partial=false){
    if(partial)for(const row of data){
      row.text=cleanSpeech(row.text)
      if(row.zh)row.zh=cleanSpeech(row.zh)
    }
    live=partial;notes=null;$('#result').hidden=true
    for(const r of data){
      if(r.zh)r.zh=simplify(r.zh)
      else if(/[㐀-鿿]/.test(r.text)&&!/[ぁ-ヿ]/.test(r.text)){
        const cn=simplify(r.text)
        if(cn!==r.text)r.zh=cn
      }
    }
    sourceName=name
    rows=data;list.replaceChildren();active=-1;follow=true;marks=new Set()
    rows.forEach((_,i)=>paint(i));restoreMarks();tick(true)
    status(name.replace('YouTube ','')+' · '+rows.length+' 句')
  }
  async function present(data,name,target,serial){
    const lang=state.target
    const key='cache_'+target+'_'+lang
    const cache=(await chrome.storage.local.get(key).catch(()=>({})))[key]
    if(target!==id()||serial!==run)return
    let restored=0
    if(cache&&state.target===lang){
      for(const [start,entry] of Object.entries(cache)){
        const i=Number(start),out=entry?.result
        if(!Number.isInteger(i)||i<0||!Array.isArray(out)||!out.length||i+out.length>data.length)continue
        if(!out.every(x=>typeof x==='string'&&x.trim()))continue
        if(entry.source!==JSON.stringify(data.slice(i,i+out.length).map(r=>r.text)))continue
        out.forEach((line,j)=>{data[i+j].zh=line;restored++})
      }
    }
    display(data,name)
    if(restored)status('已恢复译文 · '+restored+' / '+data.length+' 句')
  }
  async function load(target,serial){
    if(bili){
      status('正在读取本分 P 的字幕…')
      const result=await fromPlayer(target)
      if(serial!==run||target!==id())return
      meta={title:String(result.title||'').slice(0,400),author:String(result.author||'').slice(0,140)}
      const track=trackRows(result.original)
      if(track.length){
        const origin=result.aligned?'已对照播放器字幕':/^ai/i.test(result.lang)?'B 站 AI 字幕':'B 站原字幕'
        await present(track,origin,target,serial)
        return
      }
      const v=video()
      const mismatch=['mismatch','part'].includes(result.reason)
      for(const track of Array.from(v?.textTracks||[])){
        if(!['subtitles','captions'].includes(track.kind))continue
        const cues=Array.from(track.cues||[],c=>({t:c.startTime,end:c.endTime,text:c.text})).filter(c=>c.text?.trim())
        if(cues.length&&track.mode==='showing'&&(!v.duration||cues.at(-1).end>=v.duration*.62)){
          display(trackRows(cues),'播放器字幕');return
        }
      }
      const key='note_'+target
      const saved=(await chrome.storage.local.get(key))[key]
      if(serial!==run||target!==id())return
      if(mismatch){
        if(!live){rows=[];active=-1;list.replaceChildren();subHost.remove();syncToolbar()}
        status(result.reason==='part'?'分 P 和播放时长不符，等正片加载后再试。':'已拦截与视频不符的字幕。请开启 B 站中文字幕后重读，或用听写。')
        return
      }
      if(saved?.rows?.length&&(saved.live||saved.checkedVersion===1)){
        display(saved.rows,saved.live?'已存听写片段':'学习库',!!saved.live)
        if(saved.notes)showNotes(saved.notes)
        return
      }
      status((result.reason==='restricted'?'有字幕但未取得正文，请登录 B 站并打开 CC 后重试。':
        result.reason==='none'?'当前分 P 没有可读字幕。':'暂时无法读取字幕，请检查登录状态或稍后重试。')+'也可播放后听写。')
      return
    }
    status('正在读取 YouTube 字幕轨…')
    const result=await fromPlayer(target)
    if(target!==id()||serial!==run)return
    const original=trackRows(result.original),cn=trackRows(result.chinese)
    if(original.length||cn.length){
      const name=original.length&&cn.length?'YouTube 双语字幕':cn.length||/^zh/.test(result.lang)?'YouTube 中文字幕':'YouTube 原文'
      await present(combine(original,cn),name,target,serial)
      return
    }
    status('正在读取 YouTube 转写文稿…')
    const page=await pageTranscript()
    if(target!==id()||serial!==run)return
    if(page?.length){await present(page,'YouTube 转写文稿',target,serial);return}
    const key='note_'+target
    const saved=(await chrome.storage.local.get(key))[key]
    if(target!==id()||serial!==run)return
    if(saved?.rows?.length){display(saved.rows,'学习库',!!saved.live);if(saved.notes)showNotes(saved.notes);return}
    status('未取得完整字幕。可在简介中打开「内容转文字」再重试，或点「听写」识别播放中的英语。')
  }
  function showNotes(n){
    notes=n
    n.summary=simplify(n.summary);n.points=n.points.map(v=>simplify(String(v)))
    $('#result div').textContent=[n.summary,...n.points.map(s=>'• '+s)].join('\n\n')
    $('#result').hidden=false;$('#result').open=true
  }
  function metadata(){
    const p=VTSource.part.exec(vid)?.[2]
    return {
      title:bili?(meta.title||((document.querySelector('h1.video-title,h1')?.textContent||document.title).trim()+' · P'+p)):
        (document.querySelector('h1.ytd-watch-metadata')?.textContent||document.title).trim().replace(/ - YouTube$/,''),
      author:bili?(meta.author||document.querySelector('.up-name,.up-detail .name')?.textContent.trim()||'哔哩哔哩'):
        document.querySelector('#owner #channel-name')?.textContent.trim()||'YouTube',
      source:sourceName,live,checkedVersion:bili&&!live?1:undefined
    }
  }
  function snapshot(){
    if(!live||!rows.length||vid!==id())return
    const v=vid
    const confirmed=rows.filter(r=>!r.partial)
    if(!confirmed.length)return
    chrome.runtime.sendMessage({type:'vt-checkpoint',vid:v,rows:confirmed,marks:[...marks].filter(i=>i<confirmed.length),...metadata()})
      .then(r=>{if(vid===v&&live&&r?.status)status(r.status)})
      .catch(()=>{if(vid===v)status('自动保存失败，请停止后手动归档。')})
  }
  function startLive(source){
    if(rows.length&&!live&&!confirm('开始实时记录将替换当前面板内容，已归档的全文会保留。继续吗？'))return false
    if(!live){notes=null;$('#result').hidden=true;display([],source,true)}
    else sourceName=source
    return true
  }
  function record(t,end,text,partial=false){
    if(!text||!Number.isFinite(t)||!Number.isFinite(end))return
    const row={t:Math.max(0,t),end:Math.max(t+0.4,end),text,partial}
    const cn=simplify(text)
    if(cn!==text)row.zh=cn
    let i=rows.length
    while(i&&rows[i-1].t>row.t)i--
    if(rows[i]?.t===row.t)rows[i]=row
    else if(i>0&&rows[i-1].t===row.t){i--;rows[i]=row}
    else{
      rows.splice(i,0,row)
      if(i!==rows.length-1)marks=new Set([...marks].map(n=>n>=i?n+1:n))
    }
    for(let j=i;j<rows.length;j++)paint(j)
    tick(true)
    if(!partial)snapshot()
  }
  function followCC(serial){
    const v=video()
    if(!startLive('B 站 CC 跟录')){busy(false);return}
    let last='',at=-1
    status('跟录中 · 请在播放器打开 CC，识别到字幕后自动保存。')
    const sample=()=>{
      if(serial!==run||vid!==id()||v!==video()||v.ended){finish();return}
      const el=document.querySelector('.bpx-player-subtitle-panel-text,.bilibili-player-video-subtitle span,.bpx-player-subtitle-panel .subtitle-item-text')
      const text=el?.getClientRects().length?el.innerText?.trim():''
      if(!text){last='';return}
      if(last!==text||Math.abs(v.currentTime-at)>8){
        last=text;record(v.currentTime,v.currentTime+1.5,text)
      }else if(rows.at(-1)?.text===text)rows.at(-1).end=v.currentTime+0.4
      at=v.currentTime
    }
    ccTimer=setInterval(sample,200);sample()
  }
  async function listen(serial){
    const Speech=window.SpeechRecognition||window.webkitSpeechRecognition
    const v=video(),lang=state[speechKey],chinese=lang==='zh-CN'
    const name=chinese?'普通话':'英语'
    const fail=t=>{if(serial===run){finish();status(t)}}
    if(!Speech?.available||!('processLocally' in Speech.prototype)||!v.captureStream)
      return fail('此浏览器不支持本地听写，请尝试读取视频自带字幕。')
    let cfg,available
    for(const code of chinese?['zh-CN','zh-Hans']:['en-US']){
      cfg={langs:[code],processLocally:true}
      available=await Speech.available(cfg).catch(()=>'unavailable')
      if(serial!==run)return
      if(available!=='unavailable')break
    }
    if(available!=='available'){
      if(available==='downloading')return fail('Chrome 正在下载'+name+'语言包，完成后重试。')
      if(available!=='downloadable'||!Speech.install)return fail('Chrome 未提供'+name+'离线识别。未上传音频。')
      fail('需要'+name+'离线语言包，请点击「安装语言包」。')
      const button=$('#pack')
      button.hidden=false
      button.onclick=async()=>{
        button.hidden=true
        try{status(await Speech.install(cfg)?'已安装，请播放视频并点击听写。':'未安装语言包。')}
        catch{status('语言包安装失败，请检查 Chrome 支持情况。')}
      }
      return
    }
    if(v.paused)return fail('请先播放视频，再点听写。')
    try{stream=v.captureStream()}catch{return fail('浏览器未允许读取当前音轨，无法听写。')}
    const track=stream.getAudioTracks()[0]
    stream.getVideoTracks().forEach(t=>t.stop())
    if(!track||track.readyState!=='live'||track.muted)return fail('当前视频音轨暂不可用，请检查播放状态。')
    if(!startLive('浏览器听写'))return finish()
    const rec=asr=new Speech()
    rec.processLocally=true;rec.lang=cfg.langs[0];rec.continuous=true;rec.interimResults=true
    let start=v.currentTime,pendingStart=null,stopping=false
    const stop=message=>{
      if(serial!==run)return
      fail(message)
    }
    rec.onresult=e=>{
      if(serial!==run||id()!==vid||v!==video())return
      if(document.querySelector('#movie_player.ad-showing'))return stop('广告期间已暂停，正片开始后可继续听写。')
      for(let i=e.resultIndex;i<e.results.length;i++){
        const text=cleanSpeech(e.results[i][0].transcript),end=v.currentTime
        if(!text)continue
        pendingStart??=Math.max(start,end-5)
        record(pendingStart,end+0.5,text,!e.results[i].isFinal)
        if(e.results[i].isFinal){start=end;pendingStart=null}
      }
    }
    rec.onerror=e=>stop('听写已停止 · '+e.error)
    rec.onend=()=>{
      if(serial!==run||id()!==vid)return
      if(!stopping&&!v.ended&&!v.paused&&track.readyState==='live'){
        try{rec.start(track);return}catch{}
      }
      stop('听写结束，已保留确认的片段。')
    }
    rec.flushVT=()=>{
      if(stopping||run!==serial)return
      stopping=true;status('正在整理最后一句…')
      try{rec.stop()}catch{stop('听写已停止。');return}
      setTimeout(()=>{if(serial===run)stop('听写结束，末句请核对。')},1800)
    }
    liveAbort=new AbortController()
    v.addEventListener('seeking',()=>stop('跳转后已暂停，点听写可继续。'),{signal:liveAbort.signal})
    v.addEventListener('ended',()=>{if(serial===run)rec.flushVT()},{signal:liveAbort.signal})
    rec.start(track)
    status('正在本地听写'+name+' · 确认的句子将自动存入学习库')
  }
  async function request(action){
    change()
    if(!vid||!video())return status('请先打开普通视频并等待播放器就绪。')
    if(document.querySelector('#movie_player.ad-showing'))return status('请在广告播放完毕后再处理视频。')
    const target=vid,serial=++run
    busy(true)
    if(action==='cc')return followCC(serial)
    if(action==='audio')return listen(serial)
    if(action==='source'||!rows.length){
      await load(target,serial)
      if(target!==id()||serial!==run)return
      if(action==='source'||!rows.length){busy(false);return}
    }
    if(action==='translate'||action==='summary'){
      if(!(await chrome.storage.local.get('studyReady')).studyReady){
        busy(false);return status('请点「学习库」设置 DeepSeek。读取已有字幕和普通归档免费。')
      }
      if(!confirm('将当前视频的 '+rows.length+' 句字幕发给 DeepSeek 进行'+(action==='translate'?(state.target==='en'?'翻译（英语）':'翻译（简体中文）'):'总结')+'，按 API 用量计费。继续吗？')){busy(false);return}
    }
    if(serial!==run||target!==id())return
    const p=chrome.runtime.connect({name:'study'});port=p
    status(action==='save'?'正在保存学习资料…':'正在请求 DeepSeek…')
    p.onDisconnect.addListener(()=>{if(port===p){port=null;busy(false);status('扩展连接中断，请刷新当前页面后再试。')}})
    p.onMessage.addListener(m=>{
      if(p!==port||vid!==id())return
      if(m.translations){m.translations.forEach((v,i)=>{rows[m.start+i].zh=simplify(v);paint(m.start+i)});tick(true)}
      if(m.notes)showNotes(m.notes)
      if(m.status)status(m.status)
      if(m.done)finish()
    })
    p.postMessage({action,vid,rows,notes,marks:[...marks],at:video().currentTime,target:state.target,...metadata()})
  }

  for(const k of buttons)$('#'+k).onclick=()=>request(k).catch(()=>{finish();status('读取未完成，请刷新视频后重试。')})
  $('#mark').onclick=()=>{if(active<0)return;marks.has(active)?marks.delete(active):marks.add(active);remember();paint(active);tick(true);if(live)snapshot()}
  $('#stop').onclick=()=>{if(asr?.flushVT)return asr.flushVT();const recording=!!ccTimer;if(recording)snapshot();finish();status(recording?'已停止实时记录 · 仅保留已识别的片段。':'已停止接收结果，已发出的请求可能仍会计费。')}
  let resumeTimer
  function pauseScroll(){
    if(!rows.length||list.scrollHeight<=list.clientHeight)return
    follow=false;syncToolbar()
    clearTimeout(resumeTimer)
    resumeTimer=setTimeout(()=>{if(enabled&&!video()?.paused)resumeScroll()},8000)
  }
  function resumeScroll(){
    clearTimeout(resumeTimer)
    follow=true;syncToolbar();tick(true)
  }
  list.addEventListener('wheel',pauseScroll,{passive:true})
  list.addEventListener('touchmove',pauseScroll,{passive:true})
  list.addEventListener('pointerdown',e=>{if(e.target===list)pauseScroll()})
  document.addEventListener('seeked',e=>{if(enabled&&e.target===video())resumeScroll()},true)
  document.addEventListener('play',e=>{if(enabled&&e.target===video())resumeScroll()},true)
  $('#follow').onclick=resumeScroll
  new ResizeObserver(()=>{if(enabled&&follow&&list.clientHeight)tick(true)}).observe(list)
  const eye=icon('M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Zm13 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z')
  const eyeOff=icon('M3 3l18 18M10 5.2a9 9 0 0 1 2-.2c6.5 0 10 7 10 7s-.8 1.7-2.5 3.4M6 7.2C3.4 9.2 2 12 2 12s3.5 7 10 7c1.8 0 3.4-.5 4.7-1.2M10 10a3 3 0 0 0 4 4')
  function syncEyes(){
    const on=state.mode!=='仅右栏'
    const label=on?'隐藏字幕':'显示字幕'
    for(const b of [$('#off'),$('#miniEye')]){
      b.setAttribute('aria-label',label)
      b.title=label+' · 只控制 VT 画面字幕'
      b.innerHTML=(on?eye:eyeOff)+(b.id==='off'?label:'')
    }
  }
  $('#off').onclick=$('#miniEye').onclick=()=>{
    if(state.mode==='仅右栏')state.mode=state.previousMode||'画面内'
    else{state.previousMode=state.mode;state.mode='仅右栏'}
    prefs();store()
  }
  const mini=()=>host.classList.contains('mini')
  let pin
  chrome.storage.local.get('vtPin').then(v=>{if(v.vtPin&&!pin)pin=v.vtPin})
  function movePin(x,y){
    pin={x:clamp(x,8,innerWidth-90),y:clamp(y,8,innerHeight-50)}
    host.style.setProperty('--pin-x',pin.x+'px')
    host.style.setProperty('--pin-y',pin.y+'px')
  }
  function minimize(){
    const b=box()
    settings(false)
    movePin(pin?.x??b.x+b.w-82,pin?.y??b.y)
    host.classList.add('mini')
  }
  function expand(){
    host.classList.remove('mini')
    if(geometry)layout(geometry)
    resumeScroll()
  }
  const badge=$('#expand')
  let anchor,moved=false
  badge.onpointerdown=e=>{
    if(e.button!==0)return
    moved=false;anchor={...pin,mx:e.clientX,my:e.clientY}
    badge.setPointerCapture(e.pointerId)
  }
  badge.onpointermove=e=>{
    if(!anchor)return
    const dx=e.clientX-anchor.mx,dy=e.clientY-anchor.my
    if(Math.hypot(dx,dy)>4)moved=true
    if(moved)movePin(anchor.x+dx,anchor.y+dy)
  }
  badge.onlostpointercapture=()=>{
    anchor=null
    if(moved)chrome.storage.local.set({vtPin:pin})
  }
  badge.onclick=e=>{if(!moved||!e.detail)expand();moved=false}
  function attach(){
    const fs=document.fullscreenElement
    const parent=fs&&fs.tagName!=='VIDEO'?fs:document.body
    if(host.parentElement!==parent)parent.append(host)
    if(geometry)layout(geometry)
    if(mini()&&pin)movePin(pin.x,pin.y)
  }
  window.addEventListener('resize',()=>{if(enabled)attach()})
  document.addEventListener('fullscreenchange',()=>{if(enabled){attach();tick(true)}})
  for(const event of ['click','dblclick','keydown','keyup','wheel'])host.addEventListener(event,e=>e.stopPropagation())
  $('#close').onclick=minimize
  function shutdown(){
    enabled=false;clearInterval(timer);clearTimeout(resumeTimer)
    finish();settings(false);host.classList.remove('mini');host.remove();subHost.remove()
  }
  $('#exit').onclick=shutdown
  chrome.runtime.onMessage.addListener(m=>{
    if(m!=='toggle')return
    if(enabled){if(mini())expand();else minimize();return}
    enabled=true;attach();clearInterval(timer);timer=setInterval(tick,150);change();prefs();resumeScroll()
  })
})()
