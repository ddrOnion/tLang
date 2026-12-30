// Tabletop demonstrations. All coordinates are relative to the active desk.
export function language(page, kit) {
  const {box, tag, group, ball, ink, teal, gold, red, paper, blue} = kit
  const light = '#fcf3da'
  const smooth = x => {
    const v = Math.min(1, Math.max(0, x))
    return v*v*(3-2*v)
  }
  const plate = (text,x,y,z,w,bg=ink,fg=paper,h=.22,parent) => {
    const g=group(x,y,z,parent)
    box(0,0,0,w,h,.056,bg,g)
    tag(text,0,0,.031,w-.018,h-.01,bg,fg,g)
    return g
  }
  const bench = (x,w,color=ink) => box(x,.12,0,w,.22,.78,color)
  const lamp = (x,y,z,color,parent) => {
    const g=group(x,y,z,parent)
    ball(0,0,0,.061,color,g)
    return g
  }
  const glow = (g,k) => g.scale.setScalar(.62+.52*k)
  const cycles = render => seconds => render(((seconds%8)+8)%8)

  if(page===2){
    // A proposal folder waits at a gate until the supervisor clears it.
    bench(0,2.66)
    plate('先等等',-.69,.125,.41,1.10)
    plate('主管同意再送',.64,.125,.41,1.24)
    for(const z of [-.18,.16])box(0,.26,z,2.59,.06,.05,blue)
    const file=group(-.84,.31,0)
    box(0,.23,0,.81,.44,.12,gold,file)
    box(-.2,.48,0,.35,.09,.11,gold,file)
    box(0,.25,.07,.75,.27,.03,light,file)
    tag('proposal',0,.25,.09,.73,.24,light,ink,file)
    box(0,.47,-.31,.1,.48,.12,ink)
    const barrier=group(0,.68,-.31)
    box(0,0,.34,.12,.09,.71,red,barrier)
    for(let i=0;i<3;i++)box(0,0,.12+i*.20,.123,.095,.07,paper,barrier)
    const signal=plate('等待',0,.90,-.32,.66,red)
    const ok=plate('同意',0,.90,-.32,.66,teal)
    return cycles(t=>{
      const open=smooth((t-4)*2)-smooth((t-7.35)*2)
      // Swing sideways to let the folder pass.
      barrier.rotation.y=-open*1.55
      signal.visible=t<4||t>7.35
      ok.visible=!signal.visible
      file.position.x=-.89+.34*smooth(t/1.7)+1.42*smooth((t-4.55)/1.5)-1.76*smooth((t-6.7)/.63)
      file.scale.y=1-.98*(smooth((t-6.38)/.36)-smooth((t-7.34)/.56))
    })
  }
  if(page===10){
    // The amount of material on the left never fills the missing cohort.
    for(const side of [-1,1]){
      const x=.67*side
      bench(x,1.25)
      plate(side<0?'年輕員工':'其他世代',x,.13,.414,1.18)
      for(const dx of [-.585,.585])box(x+dx,.5,0,.072,.56,.60,blue)
      box(x,.49,-.28,1.15,.54,.06,blue)
    }
    const cards=[]
    for(let i=0;i<7;i++){
      const g=group(-1.12+i*.15,.26,.01)
      box(0,.30,0,.117,.60,.43,i%2?teal:gold,g)
      box(0,.38,.218,.077,.18,.02,paper,g)
      cards.push(g)
    }
    const missing=plate('缺少錄音',.67,.53,.05,.94,light,red,.29)
    return cycles(t=>{
      cards.forEach((g,i)=>g.scale.y=.25+.75*(smooth(t*2-i)-smooth((t-7)*2)))
      missing.position.y=.52+.22*(smooth(t-4)-smooth(t-7))
    })
  }
  if(page===11){
    // Route one learned expression to two different contexts.
    bench(0,2.6)
    for(const sign of [-1,1]){
      const x=sign*.78
      const line=box(x*.53,.52,0,.75,.045,.07,gold)
      line.rotation.z=sign*.46
      box(x,.47,-.15,.09,.53,.11,ink)
      plate(sign<0?'提案':'場面',x,.88,0,.94,ink)
    }
    plate('hold 住',0,.34,.22,.86,teal)
    const answers=[plate('暫緩',-.78,.62,.15,.84,light,ink),plate('穩住',.78,.62,.15,.84,light,ink)]
    const bead=lamp(0,.5,.08,red)
    return cycles(t=>{
      const k=t%4, side=t<4?-1:1
      const track=smooth(k/1.7)-smooth(k-3)
      bead.position.set(side*.68*track,.4+.29*track,.10)
      answers.forEach((a,i)=>a.scale.y=.08+.92*(i===Number(t>=4)?smooth((k-1)*2)-smooth((k-3.4)*2):0))
    })
  }
  if(page===12){
    // Two drawers expose different kinds of intervention.
    const drawers=[-1,1].map(s=>{
      const x=s*.66
      bench(x,1.24)
      plate(s<0?'權重不變':'訓練參數',x,.13,.415,1.2)
      box(x,.56,-.27,1.21,.66,.24,ink)
      const tray=group(x,.24,-.15)
      box(0,.05,.15,1.16,.1,.49,blue,tray)
      for(const k of [0,1]){
        const name=s<0?['給示範','查詞庫'][k]:['SFT','CPT'][k]
        plate(name,0,.54-k*.29,.09+k*.15,1.09,k?light:teal,k?ink:paper,.255,tray)
      }
      box(0,.115,.39,.34,.08,.055,gold,tray)
      return tray
    })
    return cycles(t=>drawers.forEach((tray,i)=>{
      const k=(t+4*i)%8, v=smooth(k)-smooth(k-3)
      tray.position.z=-.15+.21*v
      tray.position.y=.24+.09*v
    }))
  }
  if(page===13){
    // Three independent test lamps. A fluent reply can fail the action check.
    const signals=['辨識','理解','生成'].map((name,i)=>{
      const x=(i-1)*.87
      bench(x,.81)
      plate(name,x,.13,.415,.77)
      box(x,.55,0,.75,.68,.39,blue)
      plate(['hold 住','先等','馬上送'][i],x,.74,.21,.73,light,ink)
      return plate(i===2?'相反':'相符',x,.44,.21,.70,i===2?red:teal,paper)
    })
    const head=box(0,.94,.04,.77,.07,.51,gold)
    return cycles(t=>{
      head.position.x=.87*(-1+smooth(t-1.3)+smooth(t-3.4)-2*smooth(t-7))
      signals.forEach((s,i)=>s.visible=t>i*2+.42 && t<7.7)
    })
  }
  if(page===14){
    bench(0,2.64)
    plate('圈出六個混語詞',0,.13,.407,1.92)
    box(0,.59,-.12,2.61,.70,.16,ink)
    const words=['proposal','hold 住','buy-in','push','over','feedback'].map((word,i)=>{
      const x=(i%3-1)*.855, y=i<3?.75:.44
      const g=plate(word,x,y,.01,.805,light,ink,.245)
      const focus=box(x,y,-.025,.848,.29,.018,gold)
      return {g,focus}
    })
    return cycles(t=>words.forEach(({g,focus},i)=>{
      const k=i<3?t-i:t-i-1
      focus.visible=k>=0&&k<1
      g.position.z=.01+.085*Math.sin(Math.max(0,Math.min(1,k))*Math.PI)
    }))
  }
  if(page===15){
    // Two input/output demonstrations, followed by the same target as P16.
    const examples=['反應太 over','沒測完就上線']
    const pairs=examples.map((text,i)=>{
      const x=i? .67:-.67
      bench(x,1.24)
      plate('示範 '+(i+1),x,.13,.41,1.15)
      box(x,.57,-.15,1.17,.72,.16,ink)
      plate(text,x,.76,.01,1.12,light,ink,.23)
      return plate(i?'太冒進':'太誇張',x,.45,.08,1.09,i?teal:blue,paper,.25)
    })
    return cycles(t=>pairs.forEach((card,i)=>{
      const k=(t+4*i)%8
      card.position.z=.08+.25*(smooth(k)-smooth(k-3))
    }))
  }
  if(page===16){
    // Retrieve both candidate records, then select by context.
    const records=[-1,1].map(side=>{
      const x=.67*side
      bench(x,1.24)
      plate(side<0?'[01] 反應':'[02] 時機',x,.13,.41,1.16)
      for(let i=0;i<6;i++)box(x-.45+i*.18,.51,-.19,.145,.56,.31,i%2?blue:teal)
      const card=group(x,.51,.08)
      plate(side<0?'反應太 over':'硬上太 over',0,.14,0,1.14,light,ink,.238,card)
      plate(side<0?'太誇張':'太冒進',0,-.11,0,1.14,side<0?blue:teal,paper,.235,card)
      return card
    })
    const selected=box(.67,.295,.36,1.1,.045,.06,gold)
    return cycles(t=>{
      records.forEach((card,i)=>{
        const v=smooth(t-i*1.6)-smooth(t-7)
        card.position.z=.08+.21*v
        card.position.y=.49+.22*v
      })
      selected.visible=t>4&&t<7.6
    })
  }
  if(page===27){
    const stages=['任務','語料','設計','評估']
    bench(0,2.64)
    plate('「這份」指哪一份？',0,.13,.412,2.13)
    const lights=stages.map((name,i)=>{
      const x=(i-1.5)*.645
      box(x,.5,-.1,.57,.54,.41,i%2?blue:teal)
      plate(name,x,.61,.121,.55,ink,paper,.23)
      return lamp(x,.848,-.08,gold)
    })
    const query=plate('？',0,.375,.33,.35,gold,ink,.235)
    return cycles(t=>{
      lights.forEach((g,i)=>glow(g,Math.floor(t/2)===i?1:0))
      query.position.x=.645*(-1.5+smooth(t-1)+smooth(t-3)+smooth(t-5)-3*smooth((t-7.2)*1.3))
    })
  }
  if(page===28){
    // Separate evidence drawers preserve who voiced the reservation.
    const slips=[-1,1].map(s=>{
      const x=s*.67
      bench(x,1.25)
      plate(s<0?'行動':'態度',x,.13,.411,1.12)
      box(x,.53,-.13,1.19,.58,.21,ink)
      plate(s<0?'先 hold 住':'對方的回饋',x,.72,.02,1.12)
      return plate(s<0?'先暫緩':'對方有保留',x,.42,.20,1.15,s<0?teal:gold,s<0?paper:ink,.26)
    })
    return cycles(t=>slips.forEach((g,i)=>{
      const v=smooth((t-i*4)*1.6)-smooth((t-7.2)*1.3)
      g.scale.y=.07+.93*v
      g.position.z=.08+.25*v
    }))
  }
  return ()=>{}
}
