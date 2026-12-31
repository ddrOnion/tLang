// Measurements stay fixed. Moving parts select evidence or a checkpoint, never a synthetic value.
export function results(page, kit) {
  const {box, tag, group, ball, ink, teal, gold, red, paper, blue} = kit
  const ease = x => {
    const u = Math.max(0, Math.min(x, 1))
    return u*u*(3-2*u)
  }
  const cycle = t => ((t % 8) + 8) % 8
  // Counter-printed sides on the same physical card. The second side is
  // always attached to the hinge, not displayed as a floating caption.
  function reverseCard(card, axis='y'){
    const back=group(0,0,0,card)
    back.rotation[axis]=Math.PI
    return back
  }

  if(page===22){
    // JJ-VA-003 / 004 / 009 / 001. Each stand keeps the gold label
    // stationary so the model answer can be checked on either side.
    const cases=[
      ['3 低溫','提醒風險','委婉反對','提醒風險'],
      ['4 熬夜','抱怨壓力','暫緩觀望','抱怨壓力'],
      ['9 人力','抱怨壓力','暫緩觀望','抱怨壓力'],
      ['1 hold 住','暫緩觀望','暫緩觀望','委婉反對']
    ]
    const cards=cases.map(([name,truth,before,after],i)=>{
      const x=(i-1.5)*.66
      box(x,.14,0,.63,.28,.7,ink)
      tag('標註',x,.21,.353,.6,.136,ink,paper)
      tag(truth,x,.085,.353,.6,.162,gold,ink)
      box(x,.49,0,.06,.93,.06,ink)
      const card=group(x,.615,0)
      box(0,0,0,.609,.595,.084,paper,card)
      for(const [side,label,value] of [[card,'前',before],[reverseCard(card),'後',after]]){
        const good=value===truth
        tag(name,0,.198,.044,.585,.176,ink,paper,side)
        tag(value,0,0,.044,.59,.181,paper,ink,side)
        tag(label+' '+(good?'✓':'×'),0,-.192,.044,.587,.177,good?teal:red,paper,side)
      }
      ball(x,.965,0,.05,gold)
      return card
    })
    return t=>{
      const u=cycle(t)
      cards.forEach((card,i)=>{
        card.rotation.y=Math.PI*(ease((u-[1.35,2.15,2.95,4.15][i])/.64)-ease((u-7.35)/.62))
      })
    }
  }

  if(page===23){
    // A single carriage carries the updated model onward. The twelve
    // blue sheets in stage two are part of its 84, not 84 extra documents.
    const stages=[
      ['CPT ①','科技產品','72 篇',blue],
      ['CPT ②','含複習 12 篇','84 篇',teal],
      ['SFT','標註對話','48 筆',red]
    ]
    const feeds=stages.map(([label,domain,n,color],i)=>{
      const x=(i-1)*.895
      box(x,.46,-.18,.834,.917,.44,ink)
      tag(label,x,.792,.046,.79,.211,color,paper)
      tag(domain,x,.59,.046,.80,.174,paper,ink)
      // The travel path starts at each feed slot and ends at the same cartridge.
      box(x,.471,.075,.782,.06,.166,ink)
      const sheaf=group(x,.4,.144)
      for(let j=0;j<3;j++)box(0,j*.026,-j*.046,.68,.189,.039,j===1&&i===1?blue:paper,sheaf)
      tag(n,0,0,.022,.675,.195,paper,ink,sheaf)
      for(let j=0;j<3;j++)box(x,.922+j*.035,-.151,.632,.029,.25,j===1&&i===1?blue:paper)
      const bar=box(x,.671,.063,.774,.029,.04,gold)
      return {sheaf,bar}
    })
    for(const z of [.165,.47])box(0,.044,z,2.63,.08,.055,ink)
    const carriage=group(0,.184,.348)
    box(0,0,0,.708,.196,.385,gold,carriage)
    tag('模型',0,0,.195,.612,.193,gold,ink,carriage)
    for(let j=0;j<5;j++)box((j-2)*.112,.104,0,.059,.028,.168,ink,carriage)
    return t=>{
      const u=cycle(t)
      const index=ease((u-1.68)/.75)+ease((u-4)/.75)-2*ease((u-7.22)/.76)
      carriage.position.x=(index-1)*.895
      feeds.forEach(({sheaf,bar},i)=>{
        const step=u-[0,2.43,4.75][i]
        const feed=ease((step-.34)/.85)-ease((step-1.2)/.36)
        sheaf.position.y=.38-.19*feed
        sheaf.position.z=.144+.189*feed
        sheaf.rotation.x=-.60*feed
        bar.visible=step>=0&&step<[1.68,1.57,2.47][i]
      })
    }
  }

  if(page===24){
    // Word-level cloze is illustrative. Both PPL bars refer to all 30 texts.
    const readings=[62.84,34.95]
    box(0,.137,0,2.64,.26,.83,ink)
    tag('executive',-.70,.132,.419,1.12,.223,ink,paper)
    const hinge=group(.621,.135,.501)
    box(0,0,0,1.26,.224,.038,gold,hinge)
    tag('？',0,0,.021,1.23,.209,gold,ink,hinge)
    tag('summary',0,0,.021,1.23,.209,teal,paper,reverseCard(hinge,'x'))
    const gauges=readings.map((value,i)=>{
      const y=.766-.34*i
      const paint=i?teal:blue
      box(0,y,-.12,2.61,.304,.32,paper)
      tag(i?'單輪後':'原模型',-.956,y,.051,.65,.235,ink,paper)
      tag(String(value),.969,y,.051,.62,.235,paint,paper)
      const width=value/64*1.17
      box(-.60+width/2,y,.087,width,.166,.082,paint)
      return box(-.60+width,y,.143,.044,.255,.045,gold)
    })
    box(0,.988,-.14,2.61,.16,.23,ink)
    tag('30 篇 PPL   ·   1,919 個預測位置',0,.984,-.021,2.554,.157,ink,paper)
    const marker=ball(-.60,.766,.204,.061,gold)
    return t=>{
      const u=cycle(t)
      const i=Math.floor(u/4)
      hinge.rotation.x=Math.PI*(ease((u-2.25)/.48)-ease((u-7.44)/.54))
      marker.position.y=.766-.34*i
      marker.position.x=-.60+Math.min(1,(u%4)/2.25)*readings[i]/64*1.17
      gauges.forEach((g,k)=>g.visible=k===i)
    }
  }

  if(page===25){
    // A two-part reading head links each PPL to its stance bar.
    // Only stance uses height; twelve lamps count correct trials.
    const samples=[['原模型',62.84,9],['CPT ①',41.39,6],['CPT ②',37.56,5],['SFT',56.38,10]]
    const heads=samples.map(([name,ppl,n],i)=>{
      const x=(i-1.5)*.66
      const color=i===2?red:teal
      box(x,.107,0,.632,.206,.68,ink)
      tag(name,x,.110,.348,.602,.18,ink,paper)
      box(x,.595,-.172,.612,.776,.158,ink)
      tag(String(ppl),x,.928,-.087,.605,.19,i===2?teal:blue,paper)
      const h=.67*n/12
      box(x+.043,.214+h/2,0,.439,h,.271,color)
      tag(n+' 題',x+.043,.214+h-.088,.141,.434,.175,color,paper)
      // These lamps indicate the total, not which questions were answered correctly.
      for(let j=0;j<12;j++)box(x-.237,.249+j*.049,.039,.066,.032,.06,j<n?paper:'#485969')
      const tab=group(x,0,0)
      box(0,1.04,-.098,.606,.034,.146,gold,tab)
      box(0,.219,.305,.592,.038,.144,gold,tab)
      return tab
    })
    return t=>{
      const u=cycle(t)
      heads.forEach((m,i)=>m.visible=Math.floor(u/2)===i)
    }
  }

  if(page===26){
    // Matched excerpts stay visible during the anonymous vote. Once
    // revealed, the two answer keys turn over and mark the topic drift.
    const ballots=[-1,1].map((s,i)=>{
      const x=s*.667
      box(x,.138,0,1.257,.264,.80,ink)
      box(x,.583,-.16,1.241,.772,.134,ink)
      tag(i?'B · 放進 production':'A · 進行測試',x,.829,-.086,1.19,.214,blue,paper)
      tag(i?'這份資料表…':'請問以下的程式碼…',x,.595,-.086,1.19,.202,paper,ink)
      const flip=group(x,.418,.02)
      box(0,0,0,1.175,.19,.05,gold,flip)
      tag('哪句更自然？',0,0,.029,1.17,.19,paper,ink,flip)
      const model=tag(i?'單輪 CPT':'原模型',0,0,.029,1.17,.19,gold,ink,reverseCard(flip,'x'))
      const question=tag(i?'資料表從哪來？':'怎麼出題了？',x,.138,.411,1.2,.216,red,paper)
      const choice=tag(i?'選 B':'選 A',x,.138,.411,1.2,.216,ink,paper)
      const key=box(x,.292,.291,.735,.06,.18,gold)
      return {question,choice,key,flip,model}
    })
    return (t,revealed)=>{
      ballots.forEach(({question,choice,key,flip,model},i)=>{
        model.visible=question.visible=!!revealed
        choice.visible=!revealed
        key.position.y=revealed ? .286 : .302+.022*Math.sin(cycle(t)*Math.PI/2+i*Math.PI)
        flip.rotation.x=revealed?Math.PI*ease(t/.56):0
      })
    }
  }
  throw new RangeError('Unknown result page '+page)
}

