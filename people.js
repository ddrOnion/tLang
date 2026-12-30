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

  // One visit to the bench per cycle. Ease into turns before reaching for the samples.
  function update(t, cue, age, mode, phase) {
    const u = phase ?? 0
    function ramp(start, duration) {
      const f = Math.max(0,Math.min(1,(u-start)/duration))
      return f*f*(3-2*f)
    }
    const travel = ramp(1,1.6) - ramp(10,1.6)
    const work = ramp(2.68,.7) - ramp(8.7,.7)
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
    if(cue && work>0){
      const present=work*Math.pow(Math.max(0,Math.sin(age*.92-2)),2)
      root.rotation.y-=present*2.2
      torso.rotation.x-=present*.13
      const beat=Math.sin(age*2.2)
      const side=beat>0?1:-1
      head.rotation.y+=work*(mode==='listen'?-.45:beat*.38)
      head.rotation.x-=work*.32
      for(const {s,arm,elbow} of limbs){
        if(mode==='listen' && s===1){
          arm.rotation.z+=work*1.05
          elbow.rotation.x-=work*1.38
        }else if(mode==='scan'){
          arm.rotation.x+=work*.32*Math.sin(age*5+s)
          elbow.rotation.x+=work*.3*Math.cos(age*4+s)
        }else if(s===side){
          const point=work*Math.abs(beat)
          arm.rotation.x-=point*.83
          arm.rotation.z+=s*point*.38
          elbow.rotation.x+=point*.4
        }
      }
    }
  }
  update(0)
  return {root,update}
}
