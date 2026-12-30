import {split,selected} from './split.js'
// All positions are local to the workbench. The two demonstrations in each
// cycle begin on the researcher's 0 s and 4 s cues.
export function training(page,kit){
  const {box,tag,group,ball,ink,teal,gold,red,paper,blue}=kit
  const ease=x=>{const u=Math.max(0,Math.min(1,x));return u*u*(3-2*u)}
  const pulse=t=>ease(t/.68)*(1-ease((t-3.18)/.75))
  function plaque(text,x,y,z,w,h,color,fg=paper,parent){
    box(x,y,z-.046,w,h,.08,color,parent)
    tag(text,x,y,z,w,h,color,fg,parent)
  }
  function tray(x,w,text,tone){
    box(x,.07,0,w,.12,.82,ink)
    box(x,.205,.365,w,.19,.10,tone)
    tag(text,x,.205,.422,w-.025,.184,tone,paper)
    for(const s of [-1,1])box(x+s*(w/2-.03),.21,-.04,.06,.24,.72,tone)
  }
  if(page===17){
    // Two flashcard presses. One matches a label, the other uncovers the next token.
    const presses=[-1,1].map(s=>{
      const x=.68*s, supervised=s<0, color=supervised?teal:blue
      tray(x,1.26,supervised?'標註答案':'原文接續',color)
      box(x,.56,-.23,1.14,.78,.12,paper)
      plaque(supervised?'over 的詞義':'現在硬上太',x,.81,-.15,1.07,.205,ink)
      const answer=group(x,.48,0)
      plaque(supervised?'太冒進':'over',0,0,.08,1.04,.245,color,paper,answer)
      const mask=group(x,.48,.2)
      plaque('？',0,0,.055,1.10,.27,gold,ink,mask)
      return {mask,answer}
    })
    return seconds=>presses.forEach(({mask,answer},i)=>{
      const p=pulse(seconds%8-i*4)
      mask.position.y=.48-.35*p
      answer.position.z=.06*p
    })
  }
  if(page===18){
    const stacks=split.map(([label,n,m],i)=>{
      const x=(i-2)*.534
      const g=group(x,0,0)
      box(0,.495,-.12,.506,.96,.26,ink,g)
      box(0,.095,0,.51,.18,.74,ink,g)
      tag(['支持','反對','暫緩','風險','抱怨'][i],0,.121,.382,.488,.206,ink,paper,g)
      for(const [count,y,paint,unit] of [[n,.777,blue,'筆'],[m,.435,teal,'題']]){
        box(0,y,.073,.47,.277,.191,paint,g)
        tag(count+unit,0,y,.174,.454,.218,paint,paper,g)
        for(let j=0;j<count;j++)box((j-(count-1)/2)*.037,y+.142,.098,.023,.026,.123,paper,g)
      }
      const marker=box(0,.253,.31,.455,.03,.095,gold,g)
      return {g,marker}
    })
    return seconds=>{
      const active=selected<0?Math.floor(seconds/1.6):selected
      stacks.forEach(({g,marker},i)=>{
        marker.visible=i===active
        g.position.z=i===active ? .105 : 0
        g.position.y=i===active ? .025 : 0
      })
    }
  }
  if(page===19){
    // The original word list omits chart. Keep this omission visible.
    box(0,.485,-.235,2.60,.90,.23,ink)
    box(0,.068,0,2.68,.115,.83,teal)
    const tabs=['deck','flow','chart','busy'].map((word,i)=>{
      const x=(i-1.5)*.633
      const g=group(x,.753,0)
      plaque(word,0,0,.057,.588,.227,paper,ink,g)
      plaque(['簡報','節奏','漏標','過滿'][i],x,.422,.025,.578,.20,i===2?red:teal)
      return g
    })
    const pen=group(0,.565,.15)
    box(0,0,0,.57,.052,.13,gold,pen)
    plaque('busy → 資訊過滿',0,.18,.399,1.85,.21,ink)
    return seconds=>{
      const t=seconds%8
      const pos=ease(t/.7)+2*ease((t-1.5)/.92)-ease((t-4)/.75)-2*ease((t-7)/.96)
      pen.position.x=(pos-1.5)*.633
      tabs.forEach((tab,i)=>tab.position.z=.10*Math.max(0,1-Math.abs(i-pos)))
    }
  }
  if(page===20){
    // The two trainable matrices feed a correction into the frozen output.
    tray(-.74,1.15,'原模型固定',ink)
    box(-.74,.524,-.03,.972,.645,.415,blue)
    for(const side of [-1,1]) box(-.74+side*.153,.868,-.02,.064,.211,.076,gold)
    box(-.74,.977,-.02,.37,.068,.076,gold)
    ball(-.74,.627,.199,.07,ink)
    box(-.74,.552,.202,.052,.123,.042,ink)
    tag('98.82%',-.74,.405,.186,.85,.187,blue)
    plaque('＋',-.005,.59,.209,.245,.23,ink)
    tray(.731,1.193,'A 縮小 · B 展開',teal)
    const grids=[.47,.984].map((x,i)=>{
      const g=group(x,.56,-.04)
      box(0,0,0,.45,.453,.142,ink,g)
      for(let j=0;j<8;j++){
        const a=(j%2-.5)*.189,b=(Math.floor(j/2)-1.5)*.092
        box(i?b:a,i?a:b,.091,i ? .071 : .163,i ? .163 : .071,.054,j%3?teal:gold,g)
      }
      return g
    })
    plaque('1.18%',.731,.914,-.05,1.004,.192,teal)
    const impulse=ball(.47,.545,.24,.069,gold)
    return seconds=>{
      const t=seconds%8
      grids.forEach((g,i)=>g.position.z=-.04+.14*pulse(t-4*i))
      impulse.position.x=.47+.514*ease((t-3)/1.05)-.93*ease((t-6)/1.5)
      impulse.scale.setScalar(.069*pulse(t%4))
      impulse.position.y=.54+.071*Math.sin(t*5)
    }
  }
  if(page===21){
    // Exact test order. Only 003/004/009 turn correct, and 001 turns incorrect.
    box(0,.493,-.133,2.61,.922,.205,ink)
    box(0,.066,0,2.69,.095,.805,blue)
    for(const [y,title,after] of [[.717,'前 9',false],[.393,'後 11',true]]){
      tag(title,-.997,y,.014,.50,.212,ink)
      for(let id=1;id<=12;id++){
        const good=after?id!==1:![3,4,9].includes(id)
        const x=-.666+(id-1)*.164
        ball(x,y,.026,.068,good?teal:red)
        tag(good?'✓':'×',x,y,.099,.13,.13,good?teal:red,paper)
      }
    }
    const marks=[3,4,9,1].map(id=>{
      const g=group(-.666+(id-1)*.164,.558,.09)
      box(0,0,0,.115,.044,.09,id===1?red:gold,g)
      return g
    })
    plaque('3 題改對',-.62,.181,.345,1.16,.20,teal)
    plaque('1 題改錯',.62,.181,.345,1.16,.20,red)
    return seconds=>marks.forEach((g,i)=>{
      const t=seconds%8
      const f=pulse(i===3?t-4:t-i*.5)
      g.scale.setScalar(.4+.84*f)
      g.position.z=.09+.172*f
    })
  }
}
