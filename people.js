import {selected} from './split.js'
// Each rigid part shares a vertex-colour material, keeping the whole team inexpensive to animate.
const kits = new WeakMap()

function figureKit(T) {
  if (!kits.has(T)) {
    kits.set(T, {
      ball: new T.SphereGeometry(.5, 12, 9),
      block: new T.BoxGeometry(),
      lens: new T.TorusGeometry(.075, .009, 5, 18),
      material: new T.MeshStandardMaterial({vertexColors:true, roughness:.77})
    })
  }
  return kits.get(T)
}

export function researcher(T, index, color) {
  const {ball, block, lens, material} = figureKit(T)
  const root = new T.Group()
  const skin = ['#f6bd8c','#bf805b','#f0ad7a','#ffd2a2','#a56343'][index % 5]
  const hair = ['#272334','#543128','#212f3a','#935134','#443347','#c2b5a3'][index % 6]
  const ink = '#20283a', paper = '#fff9ed'
  const coat = index % 3 === 0 ? paper : color
  const shirt = index % 3 === 0 ? color : paper
  const pants = index % 2 ? '#334957' : '#363045'

  function joint(parent, x, y, z) {
    const node = new T.Group()
    parent.add(node)
    node.position.set(x,y,z)
    return node
  }

  function sculpt(parent, draw) {
    const positions = [], normals = [], colors = [], indices = []
    function part(shape, tone, x,y,z, w,h,d, tilt=0) {
      const mesh = shape.clone()
      mesh.scale(w,h,d)
      mesh.rotateZ(tilt)
      mesh.translate(x,y,z)
      const base = positions.length / 3
      const rgb = new T.Color(tone)
      positions.push(...mesh.attributes.position.array)
      normals.push(...mesh.attributes.normal.array)
      for (const i of mesh.index.array) indices.push(base+i)
      for (let i=0; i<mesh.attributes.position.count; i++) colors.push(rgb.r,rgb.g,rgb.b)
      mesh.dispose()
    }
    draw(part)
    const geometry = new T.BufferGeometry()
    geometry.setIndex(indices)
    for (const [key,values] of Object.entries({position:positions,normal:normals,color:colors})) {
      geometry.setAttribute(key, new T.Float32BufferAttribute(values,3))
    }
    const body = new T.Mesh(geometry, material)
    body.castShadow = true
    parent.add(body)
    return body
  }

  const hips = joint(root,0,.49,0)
  const torso = joint(hips,0,0,0)
  sculpt(torso, p => {
    p(ball,pants,0,.02,0,.37,.21,.27)
    p(ball,coat,0,.235,0,.46,.565,.325)
    p(block,coat,0,.12,0,.396,.225,.267)
    p(ball,skin,0,.492,0,.18,.19,.18)
    p(ball,shirt,0,.402,.093,.215,.168,.118)
    for (const s of [-1,1]) {
      p(block,ink,s*.049,.336,.16,.014,.2,.014,s*-.45)
    }
    p(block,paper,0,.18,.168,.12,.143,.019)
    p(block,color,0,.218,.181,.1,.036,.01)
    p(block,ink,0,.161,.181,.071,.013,.009)
  })
  const head = joint(torso,0,.77,0)
  sculpt(head, p => {
    p(ball,skin,0,0,0,.602,.593,.541)
    p(ball,hair,0,.092,-.067,.666,.539,.541)
    if (index % 3 === 0) {
      p(ball,hair,0,.313,-.161,.278,.264,.278)
      p(ball,color,0,.257,-.146,.267,.084,.255)
    } else if (index % 3 === 1) {
      p(ball,hair,0,-.061,-.156,.648,.534,.348)
    }
    for (const s of [-1,1]) {
      p(ball,skin,s*.284,-.033,0,.108,.139,.11)
      p(ball,hair,s*.259,.084,.059,.107,.24,.194)
      p(ball,ink,s*.102,-.021,.253,.036,.063,.023)
      p(ball,paper,s*.105,-.01,.265,.011,.012,.009)
      p(ball,hair,s*.105,.049,.25,.066,.019,.011,s*-.13)
      p(ball,'#dc8167',s*.154,-.079,.224,.067,.029,.02)
      if (index % 2 === 0) {
        p(lens,ink,s*.105,-.019,.275,1.14,1,1)
        p(block,ink,s*.226,.006,.14,.015,.015,.235)
      }
      if (index === 2 || index === 7) {
        p(ball,ink,s*.315,-.01,0,.125,.22,.19)
        p(ball,color,s*.366,-.01,0,.043,.15,.12)
      }
    }
    if (index % 2 === 0) p(block,ink,0,-.008,.274,.05,.015,.014)
    p(ball,hair,-.102,.205,.166,.366,.158,.195,.39)
    p(ball,hair,.156,.203,.144,.256,.169,.178,-.52)
    p(ball,'#833e39',0,-.117,.248,.072,.018,.013)
  })
  const limbs = [-1,1].map(s => {
    const leg = joint(hips,s*.104,0,0)
    sculpt(leg, p => {
      p(block,pants,0,-.19,0,.15,.39,.182)
      p(ball,ink,0,-.419,.046,.188,.135,.286)
      p(block,paper,0,-.467,.043,.171,.042,.233)
    })
    const arm = joint(torso,s*.212,.373,0)
    sculpt(arm, p => {
      p(ball,coat,0,-.084,0,.16,.32,.17)
    })
    const elbow = joint(arm,0,-.193,0)
    sculpt(elbow, p => {
      p(ball,coat,0,-.073,0,.146,.282,.148)
      p(block,shirt,0,-.163,0,.113,.049,.115)
      p(ball,skin,0,-.224,0,.122,.146,.131)
    })
    return {s,leg,arm,elbow}
  })

  // Props are parented to the wrist so they follow elbow and shoulder motion.
  const hand=joint(limbs[0].elbow,0,-.224,0)
  const tools={}
  function tool(name,build){
    const node=joint(hand,0,0,0)
    sculpt(node,build)
    tools[name]=node
  }
  tool('pointer',p=>{
    p(block,ink,0,-.09,0,.045,.24,.045)
    p(block,paper,0,-.29,0,.022,.3,.022)

  })
  tool('card',p=>{
    p(block,paper,0,-.115,0,.25,.26,.028)
    p(block,color,0,-.19,.017,.22,.045,.008)
    p(block,ink,0,-.105,.017,.17,.017,.008)
  })
  tool('stamp',p=>{
    p(block,ink,0,-.072,0,.065,.2,.065)
    p(block,'#ce553a',0,-.16,0,.16,.06,.17)
  })
  tool('lens',p=>{
    p(block,'#e0a546',0,-.08,0,.043,.19,.043)
    p(lens,'#e0a546',0,-.29,0,1.65,1.65,1.65)
  })
  tool('chip',p=>{
    p(block,ink,0,-.075,0,.19,.185,.038)
    for(const d of [-1,1]){
      p(block,'#47d7bb',0,-.08,d*.024,.11,.11,.02)
      for(let j=-2;j<3;j++)p(block,'#fda83d',j*.036,-.075+d*.105,0,.016,.048,.02)
    }
  })
  // A telescoping pointer follows the actual mark on the instrument.
  const stick=tools.pointer
  const dot=new T.Mesh(ball,new T.MeshBasicMaterial({color:'#ff8b39'}))
  dot.scale.setScalar(.079)
  hand.add(dot)
  const direction=new T.Vector3(0,-1,0)
  const tip=new T.Vector3()
  function aim(page,age){
    const t=age%8, side=t<4?-1:1
    const ease=(a,b)=>{const v=Math.max(0,Math.min(1,(t-a)/(b-a)));return v*v*(3-2*v)}
    const u=t%4
    switch(page){
      case 17:tip.set(side*.68,1.49,.31);break
      case 18:{
        const column=selected<0?Math.floor(t/1.6):selected
        const phase=selected<0?(t%1.6)/1.6:t/8
        tip.set((column-2)*.534,phase<.48?1.69:1.36,.51)
        break
      }
      case 22:{
        const column=t<2.15?0:t<2.95?1:t<4.15?2:3
        tip.set((column-1.5)*.66,1.36,.26)
        break
      }
      case 27:tip.set((Math.floor(t/2)-1.5)*.645,1.39,.46);break
      case 28:tip.set(t<4?-.67:t<6 ? .32:.89,t<6?1.34:1.32,.48);break
      case 21:{
        const id=t<1.42?3:t<2.7?4:t<4?9:1
        tip.set(-.666+(id-1)*.164,1.58,.25)
        break
      }
      case 24:tip.set(-.6+Math.min(1,u/2.25)*(side<0?1.15:.64),side<0?1.786:1.446,.27);break
      case 25:tip.set((Math.floor(t/2)-1.5)*.66,1.25,.385);break
      case 8:tip.set(side<0?-.54:.61,side<0?1.81:1.45,.39);break
      case 12:tip.set(side*.66,1.45,.45);break
      default:tip.set(-.65+1.3*ease(3,4),1.53,.36)
    }
    root.parent.localToWorld(tip)
    hand.worldToLocal(tip)
    dot.position.copy(tip)
    const reach=tip.length()
    stick.quaternion.setFromUnitVectors(direction,tip.normalize())
    stick.scale.y=reach/.445
  }
  function update(t, cue, age, mode, phase, focus=0, greet=0, page=0, review=0) {
    const u = phase ?? 0
    function ramp(start, duration) {
      const f = Math.max(0,Math.min(1,(u-start)/duration))
      return f*f*(3-2*f)
    }
    const travel = (ramp(1,1.6) - ramp(10,1.6))*(1-focus)*(1-greet)
    const work = (ramp(2.68,.7) - ramp(8.7,.7))*(1-focus)*(1-greet)
    const facing = ramp(.3,.7) - ramp(2.45,.7) - ramp(9.4,.7) + ramp(11.5,.8)
    const pace = Math.sin(travel*Math.PI)
    const step = Math.sin(travel*4*Math.PI)*pace
    root.position.set(-1.55+.8*travel,.025,.8+.3*travel)
    root.rotation.y = facing*1.212 + work*2.53
    hips.position.y = .49 + .028*Math.abs(step) + .005*Math.sin(t*3)
    torso.rotation.x = .13*work
    head.rotation.x = .18*work + .039*Math.sin(t*3.4)
    head.rotation.y = .23*Math.sin(t*1.52+index)
    for (const {s,leg,arm,elbow} of limbs) {
      leg.rotation.x = s*step*.47
      arm.rotation.z = s*(.115+.096*work)
      arm.rotation.x = -s*step*.47 - work*(1.43 + .14*Math.sin(t*5+s))
      elbow.rotation.x = -.21 - work*(.46+.21*Math.sin(t*6+s))
    }
    for(const [key,item] of Object.entries(tools))item.visible=key===mode&&focus>.5
    if(greet>0){
      root.rotation.y*=1-greet
      limbs[1].arm.rotation.z+=greet*(2.28+.29*Math.sin(t*5))
      limbs[1].elbow.rotation.x=-.55*greet
      head.rotation.x+=greet*.16*Math.sin(t*3)
    }
    if(focus<=0){dot.visible=false;return}
    const beat=age*Math.PI/2
    const pulse=Math.pow((1+Math.cos(beat))/2,4)
    const sweep=Math.sin(beat*.5)
    const facesDesk=['pointer','listen','lens','chip','stamp'].includes(mode)
    const turn=(facesDesk ? .19 : 1)*Math.pow((1-Math.cos(beat))/2,3)
    const action=age%8
    const scan=[4,5,7,18,19,22,27].includes(page)
    const stage=page===23?T.MathUtils.smoothstep(action,1.68,2.43)+T.MathUtils.smoothstep(action,4,4.75)-2*T.MathUtils.smoothstep(action,7.22,8):0
    const stride=page===23?-.13+.14*stage:scan ? .17*Math.sin((action-2)*Math.PI/4) : .075*sweep
    // Follow the read head, then look back at the audience at the end of a pass.
    const look=page===19?(action<1.22?-.95:action<2.51?-.32:action<4.46?.95:.32):
      page===23?stage-1:page===18&&selected>=0?(selected-2)/2:
      page===27||page===25?(Math.floor(action/2)-1.5)*.62:Math.tanh(Math.sin((action-4)*Math.PI/4)*4)
    const inspect=page===13?(action<6?Math.max(0,1-Math.abs(action%2-.45)*2):0):page===19?Math.pow(Math.cos((action-5.7)*Math.PI/8),12):pulse
    const mix=(v,target)=>v+(target-v)*focus
    root.position.x=mix(root.position.x,-1.47+stride)
    root.position.z=mix(root.position.z,.84+.08*turn)
    root.rotation.y=mix(root.rotation.y,2.11-1.54*turn)
    hips.position.y+=focus*.022*Math.abs(Math.sin(beat*2))
    torso.rotation.x=mix(torso.rotation.x,.04+.13*pulse)
    head.rotation.x=mix(head.rotation.x,.075+.17*inspect)
    head.rotation.y=mix(head.rotation.y,-.18*turn-.15*look+.06*sweep)
    for(const {s,arm,elbow,leg} of limbs){
      const left=s<0
      const reach=left?pulse:turn
      let lift=left?1.18+.33*reach:.33+1.03*reach
      let bend=left?.59:.39
      let spread=.21+.16*reach
      if(left){
        if(mode==='listen'){lift=1.08+.21*pulse;bend=1.98;spread=.42}
        if(mode==='stamp'){lift=1.56-.63*inspect;bend=.43;spread=.24+.16*look}
        if(mode==='chip'){
          const load=page===23?Math.pow(Math.cos((action-.86-stage*2.38)*1.35),6):Math.pow(Math.cos((action-6.6)*Math.PI/4),6)
          lift=1.31+.31*load;bend=.94-.57*load;spread=.21+.13*look
        }
        if(mode==='lens'){lift=1.32+.18*sweep;bend=.92}
        if(mode==='pointer'){lift=1.26+.11*sweep;bend=.54-.17*look;spread=.16+.09*look}
        if(mode==='card'){lift=1.13+.39*turn;bend=.76+.32*turn}
      }
      if(!left&&page===26){lift=.74+.70*turn;bend=.78;spread=.42+.21*turn}
      if(!left&&(page===6||page===29)){lift=.75+.36*pulse;bend=.68}
      arm.rotation.x=mix(arm.rotation.x,-lift)
      arm.rotation.z=mix(arm.rotation.z,s*spread)
      elbow.rotation.x=mix(elbow.rotation.x,-bend)
      leg.rotation.x=mix(leg.rotation.x,s*.14*Math.sin(beat*2))
    }
    if(review>0){
      // Turn from the evidence to the audience, lowering the instrument.
      const blend=(a,b)=>a+(b-a)*review
      root.rotation.y=blend(root.rotation.y,.46)
      head.rotation.x=blend(head.rotation.x,.06*Math.sin(t*2.6))
      head.rotation.y=blend(head.rotation.y,-.14)
      for(const {s,arm,elbow} of limbs){
        arm.rotation.x=blend(arm.rotation.x,s<0?-.35:-1.04)
        arm.rotation.z=blend(arm.rotation.z,s<0?-.22:.76+.1*Math.sin(t*2))
        elbow.rotation.x=blend(elbow.rotation.x,s<0?-.5:-.92)
      }
      if(review>.45&&tools[mode])tools[mode].visible=false
    }
    dot.visible=stick.visible
    if(stick.visible)aim(page,age)
  }
  update(0)
  return {root,update}
}
