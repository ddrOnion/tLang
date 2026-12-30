import * as T from './three.module.min.js'
import {language} from './language.js'
import {training} from './training.js'
import {results} from './results.js'

const cube=new T.BoxGeometry(), sphere=new T.SphereGeometry(1,16,12), face=new T.PlaneGeometry()
const palette={ink:'#183644',teal:'#087e74',gold:'#ffbe51',red:'#bc4338',paper:'#fffaf0',blue:'#315887'}
const paints=new Map()
function kitFor(root){
  function add(item,x,y,z,parent=root){
    item.position.set(x,y,z)
    parent.add(item)
    return item
  }
  function group(x=0,y=0,z=0,parent){return add(new T.Group(),x,y,z,parent)}
  function shape(geom,x,y,z,w,h,d,color,parent){
    if(!paints.has(color)) paints.set(color,new T.MeshStandardMaterial({color,roughness:.64}))
    const part=add(new T.Mesh(geom,paints.get(color)),x,y,z,parent)
    part.scale.set(w,h,d)
    part.castShadow=part.receiveShadow=true
    return part
  }
  function box(x,y,z,w,h,d,color,parent){return shape(cube,x,y,z,w,h,d,color,parent)}
  function ball(x,y,z,r,color,parent){return shape(sphere,x,y,z,r,r,r,color,parent)}
  function tag(text,x,y,z,w,h,bg=palette.ink,fg=palette.paper,parent){
    const sheet=document.createElement('canvas')
    sheet.width=Math.min(1024,Math.ceil(w*480));sheet.height=Math.ceil(h*480)
    const ctx=sheet.getContext('2d')
    ctx.fillStyle=bg;ctx.fillRect(0,0,sheet.width,sheet.height)
    ctx.textAlign='center';ctx.textBaseline='middle'
    ctx.font='bold '+Math.round(sheet.height*.76)+'px "Microsoft JhengHei",sans-serif'
    ctx.fillStyle=fg;ctx.fillText(text,sheet.width/2,sheet.height*.54,sheet.width*.94)
    const map=new T.CanvasTexture(sheet)
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
    const label=add(new T.Mesh(face,new T.MeshBasicMaterial({map,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),x,y,z,parent)
    label.scale.set(w,h,1)
    return label
  }
  return {root,group,box,ball,tag,...palette}
}

// First six tools stay on their desks. Add a moving piece of evidence to each.
function field(page,{box,tag,group,ink,teal,paper,red,gold,blue}){
  const rail=group(0,.155,.515)
  const texts=[
    ['場次一 · A','場次二 · A'],['詞形相似','詞義待查'],['先 ｜ hold 住','先 hold 住'],
    ['字面 · hold','近義 · 先緩緩'],['提案 · 暫緩','場面 · 穩住'],['核對來源','查授權']
  ][page-4]
  box(0,0,0,2.42,.27,.075,ink,rail)
  texts.forEach((v,i)=>tag(v,i? .6:-.6,0,.04,1.15,.225,i?blue:teal,paper,rail))
  const tab=box(0,.15,.042,1.14,.04,.045,gold,rail)
  const marker=group()
  if(page===4||page===5||page===8){
    box(0,0,0,.82,.29,.06,paper,marker)
    tag(({4:'同一人？',5:'核對用例',8:'反例'})[page],0,0,.033,.79,.26,page===8?red:ink,paper,marker)
  }
  if(page===6){
    box(0,0,0,.025,.47,.04,gold,marker)
    box(0,.24,0,.1,.06,.05,gold,marker)
  }
  if(page===7){
    tag('hold 住',-.46,.56,.035,.64,.18,ink,paper)
    tag('先緩緩',.46,.48,.035,.64,.18,teal,paper)
  }
  if(page===9){
    for(let i=0;i<5;i++)tag(String(i+1),0,0,.235,.16,.14,ink,paper,marker).position.x=(i-2)*.39
  }
  return t=>{
    const u=(1-Math.cos(t*Math.PI/4))/2
    tab.position.x=1.2*u-.6
    marker.position.set((u-.5)*1.52,.64+.25*Math.sin(u*Math.PI),.42)
    if(page===6)marker.position.set(((t%4)/4-.5)*1.48,.52,.345)
    if(page===8)marker.position.set(.6,.45+.07*Math.sin(t*2),.33)
    if(page===9){
      marker.position.set(0,.42,0)
      marker.children.forEach((m,i)=>m.position.x=((t*.42+i*.39)%1.95)-.975)
    }
  }
}

// Build lazily and reuse on reverse navigation; never redraw textures per frame.
export function bench(desk){
  const cache=new Map()
  let active
  return (page,age,revealed)=>{
    if(active && page!==active.page)active.root.visible=false
    if(!page){active=null;return}
    if(!cache.has(page)){
      const root=new T.Group()
      desk.add(root)
      const build=page>=22&&page<=26?results:page>=17&&page<=21?training:page>=4&&page<=9?field:language
      cache.set(page,{root,page,animate:build(page,kitFor(root))})
    }
    active=cache.get(page)
    active.root.visible=true
    active.root.scale.y=.02+.98*T.MathUtils.smoothstep(age,0,.38)
    active.animate(page>=4&&page<=9?age:age%8,revealed)
  }
}
