import * as T from './three.module.min.js'
import { stations } from './stations.js'
import { laboratory } from './room.js'

const renderer = new T.WebGLRenderer({antialias:true,alpha:true})
renderer.shadowMap.enabled=true
renderer.shadowMap.type=T.PCFSoftShadowMap
document.body.prepend(renderer.domElement)
const scene=new T.Scene()
const camera=new T.PerspectiveCamera(38,1,.06,120)
scene.add(new T.HemisphereLight(0xfff8ec,0xffe4d1,1.85))
const sun=new T.DirectionalLight(0xffefd6,2.06)
sun.position.set(-5,13,6)
sun.castShadow=true
sun.shadow.mapSize.set(2048,2048)
Object.assign(sun.shadow.camera,{left:-13,right:13,bottom:-13,top:13,near:.1,far:40})
sun.shadow.normalBias=.016
sun.shadow.bias=-.00015
scene.add(sun)
const updates=laboratory(scene)
const $=selector=>document.querySelector(selector)
const article=$('article'), next=$('#next'), back=$('#back')
const stops=stations.map((s,i)=>{
  const button=document.createElement('button')
  button.textContent=String(i+1).padStart(2,'0')
  button.title=s[4]
  button.setAttribute('aria-label',button.textContent+' '+s[4])
  button.onclick=()=>move(i)
  $('#route').append(button)
  return button
})
let current=-1, flight=null
const V=T.Vector3, up=new V(0,1,0)
function pose(index){
  const ratio=camera.aspect
  const narrow=innerWidth<=800 || ratio<=1
  if(index<0){
    const distance=Math.max(34,35/ratio)
    const look=new V(0,0,1.65)
    return {eye:look.clone().add(new V(.22,.64,.74).normalize().multiplyScalar(distance)),look}
  }
  const [x,z,a]=stations[index]
  const local=(u,y,v)=>new V(u,y,v).applyAxisAngle(up,a).add(new V(x,0,z))
  const offset=narrow?-.42:-.99
  const distance=narrow?Math.max(5.1,4.75/ratio):Math.max(5.2,7.2/ratio)
  return {eye:local(.63,1.12+distance*.34,distance),look:local(offset,1.02,.38)}
}
function draw({eye,look},progress){
  camera.position.copy(eye)
  camera.lookAt(look)
  camera.clearViewOffset()
  if(progress) camera.setViewOffset(innerWidth,innerHeight,0,innerHeight*progress,innerWidth,innerHeight)
}
function shift(i){
  if(i<0)return -.07
  return innerWidth<=800 || camera.aspect<=1 ? .17 : 0
}
function resize(){
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.6))
  renderer.setSize(innerWidth,innerHeight)
  camera.aspect=innerWidth/innerHeight
  camera.updateProjectionMatrix()
  draw(pose(current),shift(current))
}
function arrive(index){
  current=index
  flight=null
  $('#intro').hidden=index>=0
  if(index<0){
    $('#intro small').textContent=index===-2?'研究結語　 /　簡報 P25–27':'AI × 語言學　 /　80 坪虛擬實驗室'
    $('h1').textContent=index===-2?'從研究問題到反例，語言學家如何驗證 AI？':'AI 時代的低資源語言研究'
    $('#closing').hidden=index!==-2
  }
  if(index>=0){
    const station=stations[index]
    $('#step').textContent='研究站 '+String(index+1).padStart(2,'0')+'　 /　簡報 P'+station[5]
    $('h2').textContent=station[4]
    $('#story').textContent=station[6]
    $('#notes').textContent=station[7]
    $('details').open=false
    article.hidden=false
    article.scrollTop=0
  }
  stops.forEach((button,i)=>button.classList.toggle('active',index===i))
  next.textContent=index===-2?'重新導覽　→':index===-1?'開始導覽　→':'繼續　→'
  for(const b of document.querySelectorAll('button')) b.disabled=false
  back.disabled=$('#overview').disabled=index===-1
}
function move(to){
  if(flight || current===to || to < -2 || to>=stations.length)return
  if(current===-2 && to===-1)return arrive(-1)
  flight={to,start:performance.now(),duration:current<0||to<0?3400:2600}
  $('#intro').hidden=article.hidden=true
  for(const b of [back,next,...stops,$('#overview')]) b.disabled=true
  next.textContent='移動中…'
}
next.onclick=()=>move(current===stations.length-1 ? -2 : Math.max(0,current+1))
back.onclick=()=>move(current===-2 ? stations.length-1 : current-1)
$('#overview').onclick=()=>move(-1)
$('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||e.repeat)return
  if(e.code==='Space' && e.target.matches('button,summary'))return
  if(['ArrowRight','Space'].includes(e.code)){
    e.preventDefault()
    next.click()
  }
  if(e.code==='ArrowLeft')back.click()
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
  eye.y+=lift*(current<0||to<0?1:3.3)
  // Avoid aiming straight down when travelling between opposing desks.
  if(current>=0 && to>=0 && stations[current][2]!==stations[to][2]){
    const arc=new V(0,0,1.7*lift).applyAxisAngle(up,stations[current][2])
    arc.applyAxisAngle(up,(stations[to][2]-stations[current][2]>0?1:-1)*Math.PI/2)
    eye.add(arc)
  }
  draw({eye,look},T.MathUtils.lerp(shift(current),shift(to),f))
  if(u===1)arrive(to)
}
resize()
addEventListener('resize',resize)
arrive(-1)
renderer.setAnimationLoop(now=>{
  if(flight)fly(now)
  for(const update of updates)update(now/1000)
  renderer.render(scene,camera)
})
