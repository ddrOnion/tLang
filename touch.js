// Keep pinch and drag local to a visual. Text, buttons and notes keep native scrolling.
export function touchSurface(frame,visual,navigate,zoomButton){
  const fingers=new Map()
  let scale=1,x=0,y=0,anchor,start,lastTap,pinched=false
  const max=zoomButton?5:2.6
  const clamp=(v,d)=>Math.max(-d,Math.min(d,v))
  function paint(){
    x=clamp(x,Math.max(0,(visual.clientWidth*scale-frame.clientWidth)/2))
    y=clamp(y,Math.max(0,(visual.clientHeight*scale-frame.clientHeight)/2))
    visual.style.transform=scale===1?'':`translate3d(${x}px,${y}px,0) scale(${scale})`
    if(zoomButton){
      zoomButton.textContent=scale>1?'還原':'放大'
      zoomButton.setAttribute('aria-label',scale>1?'還原投影片':'放大投影片')
    }
  }
  function reset(){
    fingers.clear();scale=1;x=y=0;lastTap=null;paint()
  }
  function local(e){
    const r=frame.getBoundingClientRect()
    return {x:e.clientX-r.left-r.width/2,y:e.clientY-r.top-r.height/2}
  }
  const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
  function measure(){
    const [a,b]=fingers.values()
    return b?{x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(1,dist(a,b))}:{...a,d:1}
  }
  function capture(){
    anchor={...measure(),scale,x0:x,y0:y}
  }
  function toggle(p){
    if(scale>1.01){reset();return}
    scale=zoomButton?Math.min(max,Math.max(2,frame.clientHeight/visual.clientHeight)):1.65
    x=-p.x*scale;y=-p.y*scale
    paint()
  }
  if(zoomButton)zoomButton.onclick=()=>toggle({x:0,y:0})
  frame.addEventListener('pointerdown',e=>{
    if(e.button!==0||fingers.size>=2)return
    const p=local(e)
    frame.setPointerCapture(e.pointerId)
    if(!fingers.size){start={...p,time:e.timeStamp};pinched=false}
    else{pinched=true;lastTap=null}
    fingers.set(e.pointerId,p);capture()
  })
  frame.addEventListener('pointermove',e=>{
    if(!fingers.has(e.pointerId))return
    fingers.set(e.pointerId,local(e))
    if(fingers.size===1&&scale===1)return
    const m=measure()
    scale=Math.min(max,Math.max(1,anchor.scale*m.d/anchor.d))
    x=m.x-(anchor.x-anchor.x0)*scale/anchor.scale
    y=m.y-(anchor.y-anchor.y0)*scale/anchor.scale
    paint()
  })
  function end(e){
    if(!fingers.delete(e.pointerId))return
    if(fingers.size){capture();return}
    if(pinched||e.type!=='pointerup'){if(scale<1.04)reset();return}
    const p=local(e), dx=p.x-start.x, duration=e.timeStamp-start.time
    if(scale===1&&duration<850&&Math.abs(dx)>45&&Math.abs(dx)>1.6*Math.abs(p.y-start.y)){
      lastTap=null;navigate(dx<0?1:-1)
    }else if(duration<300&&dist(p,start)<12){
      if(lastTap&&e.timeStamp-lastTap.time<340&&dist(p,lastTap)<32){
        lastTap=null;toggle(p)
      }else lastTap={...p,time:e.timeStamp}
    }else lastTap=null
  }
  for(const event of ['pointerup','pointercancel','lostpointercapture'])frame.addEventListener(event,end)
  return {reset}
}

// A quick tap after a swipe can lose its compatibility click in mobile browsers.
export function tapControls(root){
  let tap
  root.addEventListener('touchstart',e=>{
    const button=e.target.closest('button')
    tap=button&&e.touches.length===1?{button,point:e.touches[0],time:e.timeStamp}:null
  },{passive:true})
  root.addEventListener('touchcancel',()=>{tap=null})
  root.addEventListener('touchend',e=>{
    if(!tap)return
    const {button,point,time}=tap
    tap=null
    const end=e.changedTouches[0]
    if(!e.cancelable||e.timeStamp-time>500||Math.hypot(point.clientX-end.clientX,point.clientY-end.clientY)>10)return
    e.preventDefault()
    button.click()
  },{passive:false})
}
