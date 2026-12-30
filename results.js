// All time-dependent motion describes a comparison, never interpolated measurements.
export function results(page, kit) {
  const {box, tag, group, ball, ink, teal, gold, red, paper, blue} = kit
  const ease = x => {
    const u = Math.max(0, Math.min(x, 1))
    return u*u*(3-2*u)
  }
  const cycle = t => ((t % 8) + 8) % 8
  if (page === 22) {
    // Four independently hinged grading cards. The fourth changed in the opposite direction.
    const cards = ['低溫', '熬夜', '人力', 'hold 住'].map((name, i) => {
      const x = (i-1.5)*.66
      const stand = group(x, 0, 0)
      box(0,.135,0,.624,.25,.63,ink,stand)
      tag(name,0,.14,.32,.60,.205,ink,paper,stand)
      box(0,.495,-.15,.115,.51,.12,gold,stand)
      const card = group(0,.67,.045,stand)
      box(0,0,0,.594,.594,.086,paper,card)
      for (const after of [false,true]) {
        const right = after === (i !== 3)
        const face = group(0,0,0,card)
        if (after) face.rotation.y = Math.PI
        tag(after?'微調後':'微調前',0,.166,.045,.56,.19,ink,paper,face)
        tag(right?'對':'錯',0,-.097,.045,.56,.317,right?teal:red,paper,face)
      }
      ball(0,1.003,.045,.035,gold,stand)
      return card
    })
    return t => {
      const u = cycle(t)
      cards.forEach((card,i) => {
        const flip = ease((u-[1.35,2.15,2.95,4.15][i])/.64) - ease((u-7.35)/.62)
        card.rotation.y = Math.PI*flip
      })
    }
  }

  if (page === 23) {
    // One model cartridge travels between three successive training stations.
    const lights = ['CPT ①','CPT ②','SFT'].map((stage,i)=>{
      const x=(i-1)*.895
      const paint=[blue,teal,red][i]
      box(x,.51,-.18,.816,.94,.47,ink)
      tag(stage,x,.83,.061,.78,.23,paint,paper)
      tag(['科技產品','商務日常','標註對話'][i],x,.598,.061,.78,.218,paper,ink)
      for(let k=0;k<3;k++) box(x+(k-1)*.19,.404,.066,.147,.06,.045,paint)
      return box(x,.998,-.18,.52,.057,.19,gold)
    })
    for (const z of [.16,.41]) box(0,.049,z,2.63,.078,.065,ink)
    const chip=group(-.895,.208,.296)
    box(0,0,0,.67,.244,.333,gold,chip)
    tag('模型',0,0,.171,.61,.206,gold,ink,chip)
    return t=>{
      const u=cycle(t)
      const index=ease((u-1.68)/.75)+ease((u-4)/.75)-2*ease((u-7.22)/.76)
      chip.position.x=(index-1)*.895
      lights.forEach((m,i)=>m.visible=Math.abs(i-index)<.15)
    }
  }

  if (page === 24) {
    // Both meters use the same scale. The pointer follows the selected
    // reading for all 30 documents, not an individual word.
    const readings=[62.84,34.95]
    box(0,.135,0,2.64,.24,.83,ink)
    tag('單輪 CPT   ·   30 篇 PPL',0,.132,.419,2.52,.209,ink,paper)
    const gauges=readings.map((value,i)=>{
      const y=.766-.34*i
      const paint=i?teal:blue
      box(0,y,-.12,2.61,.304,.32,paper)
      tag(i?'訓練後':'訓練前',-.956,y,.051,.65,.235,ink,paper)
      tag(String(value),.969,y,.051,.62,.235,paint,paper)
      const width=value/64*1.17
      box(-.60+width/2,y,.087,width,.166,.082,paint)
      return box(-.60+width,y,.143,.044,.255,.045,gold)
    })
    const marker=ball(-.60,.766,.204,.061,gold)
    return t=>{
      const u=cycle(t)
      const i=Math.floor(u/4)
      marker.position.y=.766-.34*i
      marker.position.x=-.60+ease((u%4)/2.25)*readings[i]/64*1.17
      gauges.forEach((g,k)=>g.visible=k===i)
    }
  }

  if (page === 25) {
    // Only the stance series encodes magnitude with height.
    const samples=[['原模型',62.84,9],['CPT ①',41.39,6],['CPT ②',37.56,5],['SFT',56.38,10]]
    box(0,.937,-.241,2.636,.205,.083,ink)
    const marks=samples.map(([name,ppl,correct],i)=>{
      const x=(i-1.5)*.66
      box(x,.112,0,.632,.21,.68,ink)
      tag(name,x,.115,.348,.602,.181,ink,paper)
      const h=.73*correct/12
      box(x,.221+h/2,0,.489,h,.303,i===2?red:teal)
      tag(correct+' 題',x,.221+h-.098,.161,.48,.186,i===2?red:teal,paper)
      // Thread the PPL readings along the top rail; bars encode only stance counts.
      box(x,.513,-.252,.072,.878,.074,ink)
      tag(String(ppl),x,.941,-.192,.61,.182,blue,paper)
      return box(x,.227,.235,.56,.024,.16,gold)
    })
    return t=>{
      const u=cycle(t)
      marks.forEach((m,i)=>m.visible=Math.floor(u/2)===i)
    }
  }

  if (page === 26) {
    // Matching ballot stands keep model identities hidden until the explicit reveal.
    const ballots=[-1,1].map((s,i)=>{
      const x=s*.667
      box(x,.138,0,1.253,.264,.80,ink)
      box(x,.526,-.16,1.219,.76,.134,blue)
      tag(i?'B · 資料表':'A · 程式題',x,.739,-.086,1.168,.241,blue,paper)
      const prompt=tag('像同事嗎？',x,.474,-.086,1.168,.241,paper,ink)
      const model=tag(i?'單輪 CPT':'原模型',x,.474,-.084,1.168,.241,paper,ink)
      const question=tag(i?'話題有根據？':'怎麼出題了？',x,.138,.411,1.2,.212,i?teal:red,paper)
      const choice=tag(i?'選 B':'選 A',x,.138,.411,1.2,.212,ink,paper)
      const key=box(x,.306,.201,.77,.1,.274,gold)
      return {prompt,model,question,choice,key}
    })
    return (t,revealed)=>{
      ballots.forEach(({prompt,model,question,choice,key},i)=>{
        prompt.visible=choice.visible=!revealed
        model.visible=question.visible=!!revealed
        key.position.y=.305+.04*Math.sin(cycle(t)*Math.PI/2+i*Math.PI)
      })
    }
  }
  throw new RangeError('Unknown result page '+page)
}

