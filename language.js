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
  // A spring-loaded tabletop sign. Its face flips up when the evidence arrives.
  const flip=(g,v)=>{
    g.visible=v>.015
    g.rotation.x=-(1-v)*1.44
  }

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
    const stop=lamp(-.45,.9,-.32,red)
    const go=lamp(.45,.9,-.32,teal)
    // Receipt slot at the far end of the rail.
    box(.91,.266,0,.91,.055,.55,teal)
    for(const z of [-.25,.25])box(.91,.316,z,.91,.085,.045,teal)
    const receipt=plate('已送出',.918,.995,-.03,.762,teal)
    return cycles(t=>{
      const open=smooth((t-4)*2)-smooth((t-7.35)*2)
      // Swing sideways to let the folder pass.
      barrier.rotation.y=-open*1.55
      signal.visible=t<4||t>7.35
      ok.visible=!signal.visible
      glow(stop,1-open)
      glow(go,open)
      flip(receipt,smooth((t-5.9)*3)-smooth((t-6.7)*3))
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
    const count=plate('一萬句',-.67,.92,-.06,1.03,teal)
    const more=plate('誰沒被訪問？',.67,.93,-.06,1.19,red)
    // Empty file slots remain visible when the records on the left pile up.
    for(let i=0;i<7;i++)box(.22+i*.15,.251,.007,.102,.043,.46,ink)
    return cycles(t=>{
      cards.forEach((g,i)=>{
        const v=smooth(t*2-i)-smooth((t-7)*2)
        g.scale.y=.14+.86*v
        g.rotation.x=-.49*(1-v)
      })
      flip(count,smooth((t-3)*2)-smooth((t-7)*2))
      flip(more,smooth((t-4.25)*1.75)-smooth((t-7)*2))
      missing.position.z=.04+.18*(smooth(t-4)-smooth(t-7))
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
    const outcomes=[plate('等同意再送',-.62,.13,.41,1.19,teal),plate('穩住局面',.62,.13,.41,1.19,blue)]
    const branch=box(0,.54,.15,.09,.26,.08,gold)
    const bead=lamp(0,.5,.08,red)
    return cycles(t=>{
      const k=t%4, side=t<4?-1:1
      const track=smooth(k/1.7)-smooth(k-3)
      bead.position.set(side*.68*track,.4+.29*track,.10)
      branch.rotation.z=-side*.8*track
      answers.forEach((a,i)=>{
        const v=i===Number(t>=4)?smooth((k-1)*2)-smooth((k-3.4)*2):0
        flip(a,v)
        flip(outcomes[i],v)
      })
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
        const name=s<0?['給示範','查詞庫'][k]:['SFT 標註','CPT 原文'][k]
        plate(name,0,.54-k*.29,.09+k*.15,1.09,k?light:teal,k?ink:paper,.255,tray)
      }
      box(0,.115,.39,.34,.08,.055,gold,tray)
      if(s<0){
        // A closed lock marks the unchanged model.
        for(const dx of [-.092,.092])box(dx,.724,.02,.046,.11,.055,gold,tray)
        box(0,.78,.02,.23,.046,.055,gold,tray)
        box(0,.67,.02,.31,.115,.07,gold,tray)
      }
      return tray
    })
    const sliders=[-.24,0,.24].map(dx=>{
      box(dx,.714,.02,.055,.2,.05,ink,drawers[1])
      return box(dx,.72,.06,.135,.057,.06,gold,drawers[1])
    })
    return cycles(t=>{
      drawers.forEach((tray,i)=>{
        const k=(t+4*i)%8, v=smooth(k)-smooth(k-3)
        tray.position.z=-.15+.21*v
        tray.position.y=.24+.09*v
      })
      sliders.forEach((slider,i)=>slider.position.y=.71+.076*Math.sin(i*2+Math.max(t-4,0)*Math.PI))
    })
  }
  if(page===13){
    // Three independent test lamps. A fluent reply can fail the action check.
    const signals=['辨識','理解','生成'].map((name,i)=>{
      const x=(i-1)*.87
      bench(x,.81)
      plate(name,x,.13,.415,.77)
      box(x,.55,0,.75,.68,.39,blue)
      plate(['hold 住','先等','馬上送'][i],x,.74,.21,.73,light,ink)
      return plate(i===2?'× 相反':'✓ 相符',x,.44,.21,.70,i===2?red:teal,paper)
    })
    const head=box(0,.94,.04,.77,.07,.51,gold)
    const handle=box(0,1.0,.04,.28,.09,.17,ink)
    return cycles(t=>{
      const k=t%2
      const press=t<6?smooth(k*3)-smooth((k-.48)*3):0
      head.position.x=handle.position.x=.87*(-1+smooth((t-1.1)*1.3)+smooth((t-3.1)*1.3)-2*smooth(t-7))
      head.position.y=.99-.065*press
      handle.position.y=head.position.y+.072
      signals.forEach((s,i)=>flip(s,smooth((t-i*2-.32)*4)-smooth((t-7.63)*3)))
    })
  }
  if(page===14){
    bench(0,2.64)
    const task=plate('圈出六個混語詞',0,.13,.407,1.92)
    const verdict=plate('再 push → 暫緩',0,.13,.407,2.10,teal)
    box(0,.59,-.12,2.61,.70,.16,ink)
    const words=['proposal','hold 住','buy-in','push','over','feedback'].map((word,i)=>{
      const x=(i%3-1)*.855, y=i<3?.75:.44
      const g=plate(word,x,y,.01,.805,light,ink,.245)
      const focus=box(x,y,-.025,.848,.29,.018,gold)
      return {g,focus}
    })
    return cycles(t=>{
      task.visible=t<6
      verdict.visible=!task.visible
      words.forEach(({g,focus},i)=>{
        const k=t-(i%3)*2-Math.floor(i/3)
        focus.visible=t>=6?(i===2||i===3):k>=0&&k<1
        g.position.z=.01+.085*Math.sin(Math.max(0,Math.min(1,k))*Math.PI)
      })
    })
  }
  if(page===15){
    // Two input/output demonstrations, followed by the same target as P16.
    const examples=['反應太 over','沒測完就上線']
    const pairs=examples.map((text,i)=>{
      const x=i? .67:-.67
      bench(x,1.24)
      const label=plate('示範 '+(i+1),x,.13,.41,1.15)
      box(x,.57,-.15,1.17,.72,.16,ink)
      plate(text,x,.76,.01,1.12,light,ink,.23)
      const card=plate(i?'太冒進':'太誇張',x,.45,.08,1.09,i?teal:blue,paper,.25)
      return {label,card}
    })
    const match=plate('現在硬上太 over → 太冒進',0,.13,.42,2.52,teal)
    const selector=box(0,.93,.01,1.19,.045,.23,gold)
    return cycles(t=>{
      const selected=smooth((t-4)*2)-smooth((t-7.45)*2)
      selector.position.x=.67*(-1+2*smooth((t-1.5)*2)-2*smooth((t-7.45)*2))
      match.visible=t>=4&&t<7.75
      pairs.forEach(({card,label},i)=>{
        const k=t-i*2
        card.position.z=.08+.22*(smooth(k*2)-smooth((k-1.4)*2))+(i?.24*selected:0)
        label.visible=!match.visible
      })
    })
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
    const pointer=box(0,.27,.39,.23,.055,.06,gold)
    const source=plate('採用 [02]',.67,.13,.485,1.16,teal)
    return cycles(t=>{
      records.forEach((card,i)=>{
        const v=smooth(t-i*2)-smooth(t-(i?7:4))
        card.position.z=.08+.21*v
        card.position.y=.49+.22*v
      })
      pointer.position.x=-.67+1.34*(smooth(t-1.4)-smooth(t-7))
      source.visible=t>4&&t<7.6
      selected.visible=t>4&&t<7.6
    })
  }
  if(page===27){
    // Trace the same unsupported reference through four research decisions.
    const stages=['任務','語料','設計','評估']
    const captions=['口吻和依據分開評','前文沒有這份資料表','追問哪兩個例外','口吻自然，依據不足']
    bench(0,2.64)
    const tools=stages.map((name,i)=>{
      const x=(i-1.5)*.645
      const caption=plate(captions[i],0,.13,.42,2.49,i===3?red:ink,paper,.23)
      box(x,.318,0,.6,.18,.56,i%2?blue:teal)
      plate(name,x,.36,.299,.57,ink,paper,.21)
      const g=group(x,.42,-.04)
      if(i===0){
        // Two test criteria on a clipboard.
        box(0,.22,0,.47,.47,.065,blue,g)
        box(0,.22,.04,.416,.405,.027,paper,g)
        box(0,.455,.06,.21,.072,.043,gold,g)
        for(const h of [.15,.29]){
          box(-.127,h,.065,.063,.063,.018,teal,g)
          box(.052,h,.065,.205,.032,.018,ink,g)
        }
      }else if(i===1){
        // Transcript folder with a blank slot for the missing antecedent.
        box(0,.17,0,.51,.33,.13,gold,g)
        box(-.12,.367,0,.23,.084,.13,gold,g)
        plate('這份？',0,.2,.089,.48,light,red,.22,g)
      }else if(i===2){
        // A clarification bubble replaces an invented fact.
        box(-.12,.132,0,.122,.122,.048,teal,g).rotation.z=.785
        plate('追問',0,.289,0,.52,teal,paper,.271,g)
      }else{
        // A passed tone check and failed grounding check stay independent.
        box(0,.235,0,.54,.34,.085,ink,g)
        plate('✓',-.124,.235,.05,.224,teal,paper,.25,g)
        plate('×',.124,.235,.05,.224,red,paper,.25,g)
      }
      return {caption,g}
    })
    const cursor=box(0,.475,.28,.575,.042,.088,gold)
    return cycles(t=>{
      const active=Math.floor(t/2)
      tools.forEach(({g,caption},i)=>{
        const k=t-i*2, v=smooth(k*2.5)-smooth((k-1.55)*2.5)
        caption.visible=i===active
        g.position.y=.421+.115*v
        g.position.z=-.04+.095*v
        g.rotation.y=.19*Math.sin(Math.PI*v)
      })
      cursor.position.x=.645*(-1.5+smooth((t-1.7)*3.4)+smooth((t-3.7)*3.4)+smooth((t-5.7)*3.4)-3*smooth((t-7.6)*2.5))
    })
  }
  if(page===28){
    // Keep reference wording visible above each fragment of the real paraphrase.
    const slips=[-1,1].map(s=>{
      const x=s*.67
      bench(x,1.25)
      box(x,.58,-.13,1.23,.72,.21,ink)
      plate(s<0?'先 hold 住':'對方有點保留',x,.789,.014,1.18,light,ink,.24)
      box(x,.578,.012,1.16,.054,.05,blue)
      const slip=group(x,.456,.076)
      box(0,0,0,1.197,.265,.11,paper,slip)
      plate(s<0?'先延後':'對方不願接受',0,0,.057,1.171,blue,paper,.246,slip)
      const idle=plate(s<0?'核對行動':'核對態度',x,.125,.411,1.19,ink)
      const pass=plate(s<0?'✓ 先暫緩':'✓ 認對人',x,.125,.411,1.19,teal)
      return {slip,idle,pass}
    })
    const strong=plate('× 語氣過重',.67,.125,.411,1.19,red)
    // Underline first the holder, then the unsupported strength of the claim.
    const underline=box(0,-.131,.09,.4,.036,.042,gold,slips[1].slip)
    const focus=box(0,.954,-.076,1.23,.041,.19,gold)
    return cycles(t=>{
      focus.position.x=-.67+1.34*(smooth((t-3.48)*2)-smooth((t-7.49)*2))
      slips.forEach(({slip,idle,pass},i)=>{
        const k=t-i*4
        const v=smooth(k*1.45)-smooth((t-7.5)*2)
        slip.position.z=.07+.21*v
        idle.visible=k<.65||t>=7.7
        pass.visible=!idle.visible&&(!i||t<6)
      })
      strong.visible=t>=6&&t<7.7
      underline.visible=t>=4.65&&t<7.7
      const u=smooth((t-5.73)*3.7)
      underline.position.x=-.364+.548*u
      underline.scale.x=.36+.37*u
    })
  }
  return ()=>{}
}
