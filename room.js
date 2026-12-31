import * as T from './three.module.min.js'
import { researcher } from './people.js'
import { exhibit } from './exhibits.js'
import { bench } from './bench.js'
import {questions,cycle} from './fieldwork.js'
import { stations } from './stations.js'

const cube = new T.BoxGeometry()
const paints = new Map()
const cream = '#fff3d8', oak = '#bd8051', pine = '#214948', brass = '#da9a41'

function mesh(parent,geometry,color,x,y,z){
  if(!paints.has(color)) paints.set(color,new T.MeshStandardMaterial({color}))
  const m = new T.Mesh(geometry,paints.get(color))
  m.position.set(x,y,z)
  m.castShadow = m.receiveShadow = true
  parent.add(m)
  return m
}
function box(parent,color,x,y,z,w,h,d){
  const m=mesh(parent,cube,color,x,y,z)
  m.scale.set(w,h,d)
  return m
}
function cylinder(parent,color,x,y,z,r,h,base=r){
  return mesh(parent,new T.CylinderGeometry(r,base,h,32),color,x,y,z)
}

function texture(w,h,draw){
  const canvas=document.createElement('canvas')
  canvas.width=w
  canvas.height=h
  draw(canvas.getContext('2d'))
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=4
  return map
}
function sign(parent,x,y,z,w,h,bg,fg,label){
  const map=texture(1024,256,c=>{
    c.fillStyle=bg
    c.fillRect(0,0,1024,256)
    c.fillStyle=fg
    c.font='bold 108px "Microsoft JhengHei",sans-serif'
    c.textAlign='center'
    c.fillText(label,512,164,966)
  })
  const plane=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}))
  plane.position.set(x,y,z)
  parent.add(plane)
}
function plant(parent,x,z,size){
  const pot=new T.Group()
  parent.add(pot)
  pot.position.set(x,0,z)
  pot.scale.setScalar(size)
  cylinder(pot,'#ce7852',0,.27,0,.34,.54,.24)
  cylinder(pot,'#753e28',0,.54,0,.31,.02)
  for(let i=0;i<12;i++){
    const angle=2.4*i,r=.15+i*.03
    const leaf=mesh(pot,new T.SphereGeometry(1,8,6),['#487441','#28614e','#88a94d'][i%3],
      r*Math.sin(angle),1.34-i*.045,r*Math.cos(angle))
    leaf.scale.set(.16,.65-i*.02,.085)
    leaf.rotation.order='YXZ'
    leaf.rotation.set(.16+i*.12,angle,0)
  }
}
function bookcase(parent,x,z,angle){
  const shelf=new T.Group()
  parent.add(shelf)
  shelf.position.set(x,0,z)
  shelf.rotation.y=angle
  box(shelf,oak,0,1,0,1.65,2,.38)
  for(let row=0;row<4;row++){
    box(shelf,cream,0,.08+row*.48,.12,1.73,.07,.45)
    for(let i=0;i<10;i++){
      const h=.26+.12*Math.abs(Math.cos(i+row))
      const color=[pine,'#b35636',cream,'#688e92',brass][(i*3+row)%5]
      box(shelf,color,-.7+i*.155,.12+row*.48+h/2,.25,.138,h,.18)
    }
  }
}
function building(scene){
  box(scene,pine,0,-.29,0,18.16,.44,14.86)
  const wood=texture(2048,1672,c=>{
    for(let j=0;j<46;j++){
      for(let i=-1;i<9;i++){
        const x=i*256+(j%3)*85, y=j*37
        c.fillStyle=['#eac79d','#eac395','#eacaa6','#f2d2a7','#edc69d'][(i+2+j*3)%5]
        c.fillRect(x,y,256,37)
        c.strokeStyle='#975c3433'
        c.strokeRect(x,y,256,37)
        c.fillStyle='#975c3410'
        for(let k=0;k<6;k++) c.fillRect(x+k*19,y+((k*7+j)%36),128,1)
      }
    }
  })
  const floor=box(scene,cream,0,-.04,0,18,.08,14.7)
  floor.material=new T.MeshStandardMaterial({map:wood})
  const shadow=texture(128,128,c=>{
    const g=c.createRadialGradient(64,64,0,64,64,64)
    g.addColorStop(0,'#152e2c77')
    g.addColorStop(1,'#152e2c00')
    c.fillStyle=g
    c.fillRect(0,0,128,128)
  })
  const base=new T.Mesh(new T.PlaneGeometry(28,23),new T.MeshBasicMaterial({map:shadow,transparent:true}))
  base.rotation.x=-Math.PI/2
  base.position.y=-.54
  scene.add(base)
  box(scene,'#c9ded3',0,1.75,-7.34,18,.0+3.5,.16)
  box(scene,pine,0,3.53,-7.34,18.2,.12,.24)
  for(const side of [-1,1]){
    box(scene,pine,side*8.94,.37,0,.15,.74,14.7)
    box(scene,oak,side*8.94,.78,0,.2,.08,14.7)
    for(const z of [-3.2,3.2]) bookcase(scene,side*8.54,z,-side*Math.PI/2)
    for(const z of [-6.6,6.55]) plant(scene,side*8.12,z,1.16)
    for(const z of [-2.45,2.45]) plant(scene,side*3.25,z,.94)
    box(scene,pine,side*5.25,.24,7.28,7.5,.48,.14)
    box(scene,oak,side*5.25,.51,7.28,7.5,.06,.18)
    for(const x of [3,6]){
      const cx=side*x
      box(scene,'#97c8ca',cx,2,-7.23,2.76,2.38,.08)
      for(const off of [-1.4,0,1.4]) box(scene,cream,cx+off,2,-7.13,.09,2.53,.14)
      for(const y of [.8,2.55,3.2])box(scene,cream,cx,y,-7.13,2.88,.09,.14)
      box(scene,oak,cx,.77,-7.08,2.98,.1,.33)
    }
    for(let j=0;j<9;j++)box(scene,oak,side*(7.54+j*.16),1.75,-7.2,.075,3.5,.17)
  }
  box(scene,pine,0,2.75,-7.19,3.05,1,.15)
  sign(scene,0,2.75,-7.1,2.86,.78,pine,cream,'tLang   語言研究所')
  for(const x of [-3,3])for(const z of [-6.5,6.5])plant(scene,x,z,.8)
}

export function laboratory(scene){
  building(scene)
  return stations.map(([x,z,angle,color,title],i)=>{
    const group=new T.Group()
    group.position.set(x,0,z)
    group.rotation.y=angle
    scene.add(group)
    const rug=box(group,color,0,.012,.26,4.35,.023,2.98)
    rug.receiveShadow=true
    for(const side of [-1,1]){
      box(group,cream,0,.026,.26+side*1.39,4.15,.006,.018)
      box(group,cream,side*2.065,.026,.26,.018,.006,2.8)
      box(group,pine,side*1.15,.47,0,.16,.91,1.02)
      box(group,brass,side*1.15,.1,0,.22,.08,1.1)
    }
    box(group,oak,0,.9,0,2.85,.16,1.25)
    box(group,cream,0,.99,0,2.9,.06,1.29)
    box(group,pine,0,.66,.5,2.34,.35,.14)
    box(group,brass,0,.47,.56,2.34,.03,.06)
    sign(group,0,.67,.58,2.15,.38,pine,'#ffffff',title)
    const desk=new T.Group()
    desk.position.y=1.02
    group.add(desk)
    const equipment=new T.Group()
    desk.add(equipment)
    const animate=exhibit(T,i,color,equipment)
    const play=bench(desk)
    const person=researcher(T,i,color)
    group.add(person.root)
    person.root.position.y=.025
    // Project the two pieces of evidence over the active instrument.
    const display=new T.Group()
    display.position.set(0,2.53,-.58)
    group.add(display)
    box(display,pine,0,0,-.05,3.32,.86,.08)
    const map=texture(1024,256,()=>{})
    const face=new T.Mesh(new T.PlaneGeometry(3.25,.79),new T.MeshBasicMaterial({map}))
    display.add(face)
    const cursor=box(display,brass,0,-.39,.012,1.52,.045,.035)
    const duties=[null,null,'card',null,'card','card','listen','lens','pointer','stamp',
      'lens','card','pointer','stamp','lens','card','lens','pointer','pointer','stamp','chip',
      'pointer','pointer','chip','pointer','pointer','card','pointer','pointer']
    let last=null,phase=i*3.7,time=0,focus=0
    const beacon=new T.Group()
    group.add(beacon)
    const dutiesText=['整理逐字稿','核對詞義','對齊錄音','找相近說法','找反例','查來源','分開評量','找例句','訓練模型']
    const tile=texture(384,128,c=>{
      c.fillStyle=color;c.fillRect(0,0,384,128)
      c.fillStyle='#fff';c.textAlign='center';c.font='bold 81px Microsoft JhengHei,sans-serif'
      c.fillText(title,192,93,360)
    })
    const label=new T.Sprite(new T.SpriteMaterial({map:tile,depthTest:false}))
    label.scale.set(4.05,1.07,1)
    label.renderOrder=10
    beacon.add(label)
    const actionMap=texture(480,112,c=>{
      c.fillStyle='#ffd581';c.fillRect(0,0,480,112)
      c.fillStyle='#123e3d';c.textAlign='center';c.font='bold 76px Microsoft JhengHei,sans-serif'
      c.fillText(dutiesText[i],240,84,455)
    })
    const task=new T.Sprite(new T.SpriteMaterial({map:actionMap,depthTest:false}))
    task.position.y=1.18;task.scale.set(4.05,.96,1);task.renderOrder=11
    beacon.add(task)
    return (t,cue,age,page,revealed,flying)=>{
      const overview=!flying&&(page===1||page===3)
      const route=page===1?[2,0,4]:[0,1,2,3,4,5]
      const active=overview&&route[Math.floor(age/4)%route.length]===i
      const demo=active?i+4:page
      const mode=demo===29?'listen':duties[demo]
      const {time:elapsed,review}=cue?cycle(page,age,revealed):{time:age,review:0}
      const checking=review>.5
      const key=cue?page+(revealed?100:0)+(checking?200:0):0
      if(cue && last!==key){
        const pair=page===26&&revealed?['A · 原模型','B · 單輪 CPT']:[cue[2],cue[3]]
        const c=map.image.getContext('2d')
        c.fillStyle='#fffbee';c.fillRect(0,0,1024,256)
        c.fillStyle=color;c.fillRect(0,0,1024,86)
        c.textAlign='center'
        c.fillStyle='white';c.font='bold 51px Microsoft JhengHei, sans-serif'
        c.fillText(cue[1],512,61)
        c.fillStyle='#163f39';c.font='bold 64px Microsoft JhengHei,sans-serif'
        c.fillText(pair[0],258,191,466);c.fillText(pair[1],766,191,466)
        c.fillStyle='#bfd2c8';c.fillRect(510,106,4,125)
        if(checking){
          const [topic,question]=page===26?['查續寫依據','原文哪裡提到了資料表？']:questions[page]
          c.fillStyle='#ffdc92';c.fillRect(0,0,1024,86)
          c.fillStyle='#173e43';c.fillText(topic,512,63,960)
          c.fillStyle='#163f39';c.fillRect(0,86,1024,170)
          c.fillStyle='#fffaf0';c.font='bold 68px Microsoft JhengHei,sans-serif'
          c.fillText(question,512,194,973)
        }
        map.needsUpdate=true
      }
      last=key
      display.visible=!!cue
      // Stage headers are not a two-choice result. Show an underline only on paired comparisons.
      display.position.y=2.53+.055*Math.sin(review*Math.PI)
      cursor.visible=!checking&&![29,13,14,18,19,20,21,22,23,25,27].includes(page)
      cursor.position.x=-Math.tanh(Math.sin(age*Math.PI/4)*5)*.8
      const dt=T.MathUtils.clamp(t-time,0,.1);time=t
      if(!cue || phase<4 || phase>8)phase=(phase+dt*(cue?2:1))%15
      const intro=overview
      const spotlight=page===3&&i<6

      task.visible=active
      beacon.visible=intro&&(spotlight||active)
      beacon.position.y=2.35+(active ? .45 : 0)
      label.material.opacity=active||page===1?1:.78
      const approach=(v,goal)=>T.MathUtils.clamp(goal,v-dt*1.9,v+dt*1.9)
      focus=approach(focus,cue||active?1:0)
      const clock=active?(age%4)*2:elapsed
      person.update(t,cue,clock,mode,phase,focus,0,demo,review)
      const field=page>=4&&page<=9
      equipment.visible=!cue||field
      play(cue||active?demo:0,clock,revealed)
      if(equipment.visible)animate(cue||active?clock:t)
    }
  })
}
