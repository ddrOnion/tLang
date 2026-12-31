import {touchSurface,tapControls} from './touch.js'
import {split,selectExample} from './split.js'
import * as T from './three.module.min.js'
import { talk } from './script.js'
import { stations,cues } from './stations.js'
import { laboratory } from './room.js'

const renderer = new T.WebGLRenderer({antialias:true,alpha:true})
renderer.shadowMap.enabled=true
renderer.shadowMap.type=T.PCFSoftShadowMap
const stage=document.querySelector('#stage')
stage.append(renderer.domElement)
const mobile=matchMedia('(max-width: 800px), (orientation: portrait), (max-height: 600px) and (max-width: 1150px)')
const description=document.querySelector('#description')
const scroller=()=>mobile.matches?description:article
const scene=new T.Scene()
const camera=new T.PerspectiveCamera(38,1,.06,120)
scene.add(new T.HemisphereLight(0xfff8ec,0xffe4d1,1.85))
const sun=new T.DirectionalLight(0xffefd6,2.06)
sun.position.set(-5,13,6)
sun.castShadow=true
const shadowSize=mobile.matches?1024:2048
sun.shadow.mapSize.set(shadowSize,shadowSize)
Object.assign(sun.shadow.camera,{left:-13,right:13,bottom:-13,top:13,near:.1,far:40})
sun.shadow.normalBias=.016
sun.shadow.bias=-.00015
scene.add(sun)
const updates=laboratory(scene)
const $=selector=>document.querySelector(selector)
const article=$('article'), next=$('#next'), back=$('#back')
const route=$('#route'), viewer=$('#viewer')
const zone=i=>cues[i][0]
const overview=i=>zone(i)<0
talk.forEach(([title],i)=>route.add(new Option('P'+String(i+1)+'  '+title,i)))
let current=0,flight=null,revealed=false,arrived=0
const V=T.Vector3, up=new V(0,1,0)
function pose(index){
  const ratio=camera.aspect
  const narrow=mobile.matches
  if(overview(index)){
    const distance=narrow?Math.max(32,35/ratio):Math.max(39,34/ratio)
    const look=new V(0,0,1.65)
    return {eye:look.clone().add(new V([.22,0,-.22][index===0?0:index===2?1:2],.64,.74).normalize().multiplyScalar(distance)),look,fov:38}
  }
  const [x,z,a]=stations[zone(index)]
  const local=(u,y,v)=>new V(u,y,v).applyAxisAngle(up,a).add(new V(x,0,z))
  const offset=narrow?-.16:-.97
  const distance=narrow?5.6:Math.max(6.05,7.2/ratio)
  return {eye:local(.44+.38*Math.sin(index*2),1.39+distance*.34,distance),look:local(offset,1.55,.38),fov:narrow?Math.max(35.5,2*Math.atan(.346/ratio)*180/Math.PI):38}
}
function draw({eye,look,fov},progress){
  camera.fov=fov
  camera.position.copy(eye)
  camera.lookAt(look)
  camera.clearViewOffset()
  if(progress) camera.setViewOffset(innerWidth,innerHeight,0,innerHeight*progress,innerWidth,innerHeight)
}
function shift(i){
  if(mobile.matches)return 0
  if(overview(i))return -.12
  return innerWidth<=800 || camera.aspect<=1 ? .15 : 0
}
function resize(){
  const w=stage.clientWidth,h=stage.clientHeight
  if(!w||!h)return
  renderer.setPixelRatio(Math.min(devicePixelRatio,mobile.matches?1.8:1.6))
  renderer.setSize(w,h,false)
  camera.aspect=w/h
  camera.updateProjectionMatrix()
  draw(pose(current),shift(current))
}
const voting=()=>current===25&&!revealed
function showSplit(){
  $('#story').hidden=false
  document.querySelector('#split')?.remove()
  selectExample(-1)
  if(current!==17)return
  const panel=document.createElement('section')
  panel.id='split'
  const example=document.createElement('div')
  const buttons=split.map(([name,n,m,a,b],i)=>{
    const btn=document.createElement('button')
    btn.textContent=name
    btn.setAttribute('aria-pressed','false')
    btn.onclick=()=>{
      const active=btn.getAttribute('aria-pressed')!=='true'
      selectExample(active?i:-1)
      buttons.forEach(node=>node.setAttribute('aria-pressed',String(active&&node===btn)))
      example.replaceChildren()
      if(active){
        for(const [title,quote] of [['訓練 '+n+' 筆',a],['測試 '+m+' 題',b]]){
          const strong=document.createElement('strong')
          strong.textContent=title
          example.append(strong,document.createTextNode(quote))
        }
      }
      $('#story').hidden=active
      scroller().scrollTop=active?Math.max(0,scroller().scrollTop+example.getBoundingClientRect().bottom-scroller().getBoundingClientRect().bottom+14):0
      if(held!==null)$('#freeze').click()
    }
    panel.append(btn)
    return btn
  })
  panel.append(example)
  $('#story').after(panel)
}
function content(){
  const [title,notes]=talk[current], cue=cues[current]
  route.value=current
  document.body.classList.toggle('panorama',overview(current))
  $('#intro').hidden=!overview(current)
  article.hidden=overview(current)
  const label='P'+String(current+1)+' / 29'
  if(overview(current)){
    $('#intro small').textContent=label+'　·　80 坪虛擬實驗室'
    $('h1').textContent=current===0?'AI 時代的低資源語言研究':current===28?'AI 擴大能力，語言學深化理解':title
    $('#closing').textContent=cue[4]
  }else{
    $('#step').textContent=label+'　·　'+stations[zone(current)][4]
    $('article h2').textContent=title
    $('#story').textContent=current===25 && revealed?'A 是原模型，從補測試跳到算術題。B 經單輪 CPT，「放進 production」接得順，卻憑空多了資料表。語言學家會怎麼分開評口吻和語意？':cue[4]
    scroller().scrollTop=0
  }
  if(!slideMode() || slideTarget===current)displayPage(current)
  $('#heading').textContent=label+'　'+title
  showSplit()
  renderNotes(voting()?notes.split('〔揭曉〕')[0]:notes)
  $('#text').style.whiteSpace=current===25?'pre-wrap':''
  next.textContent=voting()?'揭曉答案':current===28?'重新導覽':current===0?'開始導覽 →':'繼續 →'
}
function renderNotes(notes){
  const body=$('#text')
  body.replaceChildren()
  for(const part of notes.split(/(https:\/\/[^\s]+)/)){
    if(!part.startsWith('https://')){body.append(part);continue}
    const link=document.createElement('a')
    link.href=part
    link.target='_blank'
    link.rel='noopener noreferrer'
    link.textContent='查看原文 ↗'
    body.append(link)
  }
  document.querySelector('#prompts')?.remove()
  if((current<13||current>16)&&current!==18&&current!==26&&current!==27&&(current<21||current>24))return
  const row=document.createElement('div')
  row.id='prompts'
  row.className='controls'
  if((current>=21&&current<=24)||current===26||current===27){
    const separators=[
      /\n\n(?=JJ-VA-\d{3}　)/,
      /\n\n(?=(?:第一輪|第二輪|第三階段)｜)/,
      /\n\n(?=(?:原文|逐篇)｜)/,
      /\n\n(?=(?:四次量測|評分方法)｜)/
    ]
    const separator=current===27?/\n\n(?=(?:標註依據|分項評量|訓練示範)｜)/:current===26?/\n\n(?=(?:任務定義|語料建置|模型設計|評估修正)｜)/:separators[current-21]
    const [intro,...cases]=notes.split(separator)
    for(const part of [intro,...cases]){
      const button=document.createElement('button')
      if(part===intro)button.textContent='講稿'
      else if(current===21)button.textContent='第 '+Number(part.slice(6,9))+' 題'
      else if(current===23)button.textContent=part.startsWith('原文')?'第 8 篇原文':'30 篇實測'
      else button.textContent=part.split('｜')[0]
      button.onclick=()=>{
        body.textContent=part
        for(const other of row.children)other.setAttribute('aria-pressed',String(other===button))
      }
      row.append(button)
    }
    body.before(row)
    row.firstElementChild.click()
    return
  }
  for(const section of notes.split('\n\n')){
    if(!/^(少樣本提示|RAG|SFT|CPT|messages|原始紀錄)｜/.test(section))continue
    const button=document.createElement('button')
    const value=section.slice(section.indexOf('\n')+1)
    const title=current===18?(section.startsWith('messages')?'複製 messages JSONL':'複製完整原始紀錄'):current===16?'複製 '+section.slice(0,3)+' JSONL':section.startsWith('RAG')?'複製 RAG 輸入':'複製少樣本提示'
    button.textContent=title
    button.onclick=async()=>{
      try{
        await navigator.clipboard.writeText(value)
        button.textContent='已複製'
        setTimeout(()=>button.textContent=title,1600)
      }catch{
        let area=row.querySelector('textarea')
        if(!area){
          area=document.createElement('textarea')
          area.readOnly=true
          area.rows=7
          area.style.width='100%'
          area.setAttribute('aria-label','請手動複製文字')
          row.append(area)
        }
        area.value=value
        area.select()
      }
    }
    row.append(button)
  }
  body.before(row)
}
let held=null
function restart(){
  held=null
  arrived=performance.now()/1000
  $('#freeze').textContent='暫停演示'
}
$('#again').onclick=restart
$('#freeze').onclick=()=>{
  const now=performance.now()/1000
  if(held===null)held=now
  else {arrived+=now-held;held=null}
  $('#freeze').textContent=held===null?'暫停演示':'恢復演示'
}
function arrive(index){
  current=index;flight=null;restart();revealed=false
  content()
  for(const b of document.querySelectorAll('header button,main button,footer button,select'))b.disabled=false
  back.disabled=$('#overview').disabled=current===0
}
function slideMode(){
  return viewer.open && !$('#page').hidden
}
function focusScene(on){
  document.body.classList.toggle('focused',on)
  $('#focus').textContent=on?'顯示說明':'收起說明'
  $('#focus').setAttribute('aria-pressed',String(on))
}
$('#focus').onclick=()=>focusScene(!document.body.classList.contains('focused'))
function move(to){
  if(flight||current===to||!talk[to])return
  sceneTouch.reset()
  if(!slideMode())viewer.close()
  if(overview(to))focusScene(false)
  const same=zone(to)===zone(current)
  flight={to,start:performance.now(),duration:same?1050:overview(current)||overview(to)?2800:2200}
  $('#intro').hidden=article.hidden=true
  for(const b of document.querySelectorAll('header button:not(#full),main button,footer button,select')) b.disabled=true
  next.textContent='移動中…'
}
function advance(){
  if(flight)return
  if(voting()){revealed=true;restart();content();return}
  move((current+1)%talk.length)
}
next.onclick=advance
back.onclick=()=>{if(current===25&&revealed){revealed=false;restart();content()}else move(current-1)}
route.onchange=()=>{route.blur();move(+route.value)}
$('#overview').onclick=()=>move(0)
// The slide can change immediately while the uninterrupted camera catches up.
let slideTarget=0
function displayPage(i){
  const file=i===25 && (i!==current || !revealed || flight)?'vote':i+1
  const src='slides/'+file+'.webp'
  if($('#page').getAttribute('src')!==src){
    $('#page').src=src
    slides.reset()
  }
  $('#pageTitle').textContent=route.options[i].text
  $('#pageNo').textContent=(i+1)+' / '+talk.length
  $('#summary').textContent=i===25?(file==='vote'?'看完兩段續寫，先選 A 或 B，再按「揭曉」。':$('#story').textContent):cues[i][4]
  $('#readout').scrollTop=0
  $('#answer').hidden=file!=='vote'
  $('#answer').disabled=!!flight||current!==25
  $('#prevPage').disabled=i===0
  $('#nextPage').disabled=i===talk.length-1
  $('#page').alt=i===0?'AI 時代的低資源語言研究，掃描左側 QR Code 進入 https://ddronion.github.io/tLang/':'P'+(i+1)+' '+talk[i][0]
}
function changePage(i){
  if(!talk[i])return
  slideTarget=i
  displayPage(i)
  viewer.scrollTop=0
  if(flight)flight.follow=i
  else move(i)
}
function show(notes){
  slideTarget=flight?.follow ?? flight?.to ?? current
  viewer.classList.toggle('presenting',!notes)
  $('#sheet').hidden=notes
  if(!notes){slides.reset();displayPage(slideTarget)}
  $('#page').hidden=notes
  $('#speech').hidden=!notes
  if(!viewer.open)viewer.showModal()
  viewer.scrollTop=0
}
$('#slide').onclick=$('#zoom').onclick=()=>show(false)
$('#script').onclick=()=>show(true)
$('#close').onclick=()=>viewer.close()
viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
$('#full').hidden=!document.fullscreenEnabled
$('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
$('#prevPage').onclick=()=>changePage(slideTarget-1)
$('#nextPage').onclick=()=>changePage(slideTarget+1)
$('#answer').onclick=()=>{if(!flight&&voting())advance()}
tapControls(viewer)
const slides=touchSurface($('#sheet'),$('#page'),dir=>changePage(slideTarget+dir),$('#magnify'))
const sceneTouch=touchSurface(stage,renderer.domElement,dir=>{
  if(!flight&&!viewer.open)(dir>0?next:back).click()
})
viewer.addEventListener('close',()=>slides.reset())
new ResizeObserver(()=>{resize();sceneTouch.reset()}).observe(stage)
new ResizeObserver(()=>slides.reset()).observe($('#sheet'))
addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||e.repeat)return
  if(e.target.matches('select,textarea,#prompts button,#text a') || (e.target.closest('#slideTools')&&['Enter','Space'].includes(e.code)))return
  if(['ArrowDown','Enter','NumpadEnter'].includes(e.code)){
    e.preventDefault()
    if(slideMode())viewer.close()
    else show(false)
    return
  }
  if(slideMode() && ['ArrowLeft','ArrowRight'].includes(e.code)){
    e.preventDefault()
    changePage(slideTarget+(e.code==='ArrowRight'?1:-1))
    return
  }
  if(e.code==='KeyS'&&!flight){viewer.open?viewer.close():show(false);return}
  if(viewer.open){
    if(slideMode()&&e.code==='Space'){e.preventDefault();if(!flight&&voting())advance()}
    return
  }
  if(e.code==='ArrowLeft'||e.code==='ArrowRight'){
    e.preventDefault()
    move(current+(e.code==='ArrowRight'?1:-1))
    return
  }
  if(e.code==='Space'&&e.target.matches('button:focus-visible'))return
  if(e.code==='Space'){
    e.preventDefault()
    next.click()
  }
  if(e.code==='Home')$('#overview').click()
})
function fly(now){
  const {to,start,duration}=flight
  const u=T.MathUtils.clamp((now-start)/duration,0,1)
  const f=u*u*(3-2*u)
  const a=pose(current), b=pose(to)
  const eye=a.eye.lerp(b.eye,f)
  const look=a.look.lerp(b.look,f)
  const lift=Math.sin(f*Math.PI)
  eye.y+=lift*(zone(current)===zone(to)?.14:overview(current)||overview(to)?1:2.6)
  // Avoid aiming straight down when travelling between opposing desks.
  if(!overview(current) && !overview(to) && stations[zone(current)][2]!==stations[zone(to)][2]){
    const arc=new V(0,0,1.7*lift).applyAxisAngle(up,stations[zone(current)][2])
    arc.applyAxisAngle(up,(stations[zone(to)][2]-stations[zone(current)][2]>0?1:-1)*Math.PI/2)
    eye.add(arc)
  }
  draw({eye,look,fov:T.MathUtils.lerp(a.fov,b.fov,f)},T.MathUtils.lerp(shift(current),shift(to),f))
  if(u===1){
    const follow=flight.follow
    arrive(to)
    if(follow!==undefined)move(follow)
  }
}
resize()
addEventListener('resize',resize)
arrive(0)
renderer.setAnimationLoop(now=>{
  if(flight)fly(now)
  if(!flight&&viewer.open)return
  if(held===null||flight){
    const age=Math.max(0,now/1000-arrived)
    updates.forEach((update,i)=>update(now/1000,!flight&&zone(current)===i?cues[current]:null,age,current+1,revealed,!!flight))
  }
  renderer.render(scene,camera)
})
