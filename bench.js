import * as T from './three.module.min.js'
import {replay} from './fieldwork.js'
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

// Evidence above each instrument is paired with an eight-second demonstration.
function field(page,{box,tag,group,ink,teal,paper,red,gold,blue}){
  const rail=group(0,.155,.515)
  const captions=[
    ['同代碼 A','分場記錄'],['查近緣詞典','請說話者核對'],['停一下再說','連著說'],
    ['只查字面','再查意思'],['提案 · 暫緩','場面 · 穩住'],['重複匯入','不同講者']
  ][page-4]
  box(0,0,0,2.42,.27,.075,ink,rail)
  captions.forEach((v,i)=>tag(v,i ? .6:-.6,0,.04,1.15,.225,i?blue:teal,paper,rail))
  const tab=box(-.6,.15,.042,1.14,.036,.045,gold,rail)
  const smooth=v=>T.MathUtils.smoothstep(v,0,1)
  let step
  if(page===4){
    const files=[-1,1].map(s=>{
      const card=group(s*.82,.68,.36)
      box(0,0,0,.56,.53,.044,paper,card)
      tag(s<0?'訪談一':'訪談二',0,.144,.024,.553,.21,s<0?blue:teal,paper,card)
      tag('A',0,-.08,.025,.41,.213,paper,ink,card)
      return card
    })
    const verdict=tag('先分開',0,.448,.455,.82,.204,red)
    step=t=>{
      const together=smooth(t/1.6)-smooth((t-3.5)/1.1)
      files.forEach((item,i)=>{
        item.position.x=(i?1:-1)*(.82-.49*together)
        item.position.y=.646+.14*together
        item.rotation.z=(i?1:-1)*.09*(1-together)
      })
      verdict.visible=t>4.3
    }
  }else if(page===5){
    const slips=['查詞形','比用例','朋友／長輩？'].map((v,i)=>tag(v,0,.905,.39,1.17,.211,i===2?red:ink))
    step=t=>slips.forEach((s,i)=>s.visible=i===(t<2?0:t<5?1:2))
  }else if(page===6){
    const head=group(0,.5,.38)
    box(0,0,0,.024,.46,.043,gold,head)
    box(0,.22,0,.1,.074,.04,gold,head)
    const gap=tag('停頓',-.19,.853,.374,.55,.202,red)
    const bars=Array.from({length:31},(_,i)=>box((i-15)*.052,.425,.312,.037,.09,.033,teal))
    step=t=>{
      const halt=t<4&&t>1.2&&t<2.35
      gap.visible=halt
      const k=t>=4?(t-4)/4:t<1.2?t*.31:halt ? .372:.372+(t-2.35)*.38
      head.position.x=1.56*(k-.5)
      bars.forEach((bar,i)=>bar.scale.y=t<4&&i>=10&&i<=13 ? .018:.06+.17*Math.abs(Math.sin(i*14)))
    }
  }else if(page===7){
    tag('hold 住',-.46,.56,.035,.64,.18,ink,paper)
    const also=tag('先緩緩',.46,.48,.035,.64,.18,teal,paper)
    const check=tag('回看前後文',0,.885,.13,1.26,.205,blue)
    step=t=>{also.visible=t>3.8;check.visible=t>5.2}
  }else if(page===8){
    const slips=['提案','場面'].map((v,i)=>tag(v,i ? .61:-.54,.53,.128,.6,.215,i?red:teal))
    const stamp=tag('反例',.61,.356,.27,.59,.178,red)
    step=t=>{slips[1].visible=t>4;stamp.visible=t>5;stamp.rotation.z=-.12-.4*(1-smooth((t-5)*5))}
  }else{
    const cards=Array.from({length:5},(_,i)=>{
      const packet=group(0,.514,.397)
      const same=tag('A',0,0,0,.26,.175,red,paper,packet)
      const other=tag('ABCDE'[i],0,0,0,.26,.175,teal,paper,packet)
      return {packet,same,other}
    })
    const marks=['同一錄音 × 5','五人各說一次'].map((v,i)=>tag(v,0,.957,.41,1.68,.207,i?teal:ink))
    step=t=>{
      cards.forEach(({packet,same,other},i)=>{
        packet.position.x=((t*.42+i*.39)%1.95)-.975
        same.visible=t%8<4;other.visible=!same.visible
      })
      marks[0].visible=t%8<4;marks[1].visible=t%8>=4
    }
  }
  return age=>{
    const t=age%8
    tab.position.x=-.6+1.2*(smooth((t-3.68)/.32)-smooth((t-7.68)/.32))
    step(page===9?age:t)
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
      const build=page===29?replay:page>=22&&page<=26?results:page>=17&&page<=21?training:page>=4&&page<=9?field:language
      cache.set(page,{root,page,animate:build(page,kitFor(root))})
    }
    active=cache.get(page)
    active.root.visible=true
    active.root.scale.y=.02+.98*T.MathUtils.smoothstep(age,0,.38)
    active.animate(page===26||page===9?age:age%8,revealed)
  }
}
