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
    // Two presses share a sentence, but reveal different learning targets.
    const presses=[-1,1].map(s=>{
      const x=.68*s, supervised=s<0, color=supervised?teal:blue
      tray(x,1.26,supervised?'SFT · 學標註':'CPT · 接原文',color)
      box(x,.56,-.23,1.21,.84,.12,paper)
      plaque(supervised?'over 的詞義':'現在硬上太',x,.81,-.15,1.13,.205,ink)
      for(const d of [-1,1])box(x+d*.571,.46,.18,.035,.59,.058,ink)
      const answer=group(x,.48,0)
      plaque(supervised?'太誇張、太冒進':'over',0,0,.08,1.095,.245,color,paper,answer)
      const mask=group(x,.48,.2)
      plaque('？',0,0,.055,1.10,.27,gold,ink,mask)
      const carriage=group(x,.99,-.01)
      box(0,0,0,1.13,.076,.31,color,carriage)
      for(const d of [-1,1])ball(d*.45,0,.17,.044,gold,carriage)
      return {mask,answer,carriage}
    })
    return seconds=>presses.forEach(({mask,answer,carriage},i)=>{
      // Keep both answers available for comparison after the second reveal.
      const t=seconds%8
      const p=ease((t-i*4-.14)/.61)*(1-ease((t-7.34)/.63))
      mask.position.y=.48-.35*p
      answer.position.z=.067*p
      carriage.position.y=.99+.095*pulse(t-i*4)
    })
  }
  if(page===18){
    const stacks=split.map(([label,n,m],i)=>{
      const x=(i-2)*.534
      const g=group(x,0,0)
      box(0,.495,-.12,.506,.96,.26,ink,g)
      box(0,.095,0,.51,.18,.74,ink,g)
      tag(['支持','反對','暫緩','風險','抱怨'][i],0,.121,.382,.488,.206,ink,paper,g)
      // The labelled examples are in the blue files. The held-out test
      // set stays in separate green drawers, even while a file is opened.
      const files=[[n,.777,blue,'筆'],[m,.435,teal,'題']].map(([count,y,paint,unit])=>{
        const file=group(0,y,0,g)
        box(0,0,.073,.47,.27,.191,paint,file)
        tag(count+unit,0,0,.174,.454,.218,paint,paper,file)
        for(let j=0;j<count;j++)box((j-(count-1)/2)*.037,.141,.06,.024,.06,.147,paper,file)
        box(0,-.109,.192,.151,.024,.041,gold,file)
        return file
      })
      const marker=box(0,.253,.31,.455,.03,.095,gold,g)
      return {g,marker,files}
    })
    return seconds=>{
      const t=seconds%8
      const active=selected<0?Math.floor(t/1.6):selected
      const phase=selected<0?(t%1.6)/1.6:t/8
      stacks.forEach(({g,marker,files},i)=>{
        marker.visible=i===active
        const opening=i===active?ease(phase*6)*(1-ease((phase-.83)*6)):0
        g.position.y=.033*opening
        files[0].position.z=.216*opening
        files[1].position.z=.216*opening*ease((phase-.38)*5)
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
    const pen=group(0,.585,.15)
    box(0,0,0,.57,.052,.13,gold,pen)
    for(const s of [-1,1])box(s*.298,.014,.02,.027,.634,.06,gold,pen)
    box(0,.32,.02,.62,.03,.06,gold,pen)
    box(0,-.29,.02,.62,.03,.06,gold,pen)
    const readouts=['deck · 簡報投影片','flow · 敘事節奏與邏輯','chart · 詞表漏了一筆','busy · 畫面資訊過滿'].map((text,i)=>{
      const status=group(0,.221,.445)
      plaque(text,0,0,0,2.28,.214,i===2?red:ink,paper,status)
      return status
    })
    return seconds=>{
      const t=seconds%8
      const pos=ease((t-1)/.44)+2*ease((t-2.24)/.54)-ease((t-4.2)/.52)-2*ease((t-7.42)/.58)
      pen.position.x=(pos-1.5)*.633
      tabs.forEach((tab,i)=>{
        tab.position.z=.10*Math.max(0,1-Math.abs(i-pos))
        readouts[i].visible=i===(t<1.22?0:t<2.51?1:t<4.46?3:t<7.71?2:0)
      })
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
    tray(.731,1.193,'',teal)
    const signals=['A 壓到 16 維','B 展開加回','誤差回傳','更新 A、B'].map((name,i)=>
      tag(name,.731,.205,.432,1.164,.184,i<2?teal:gold,i<2?paper:ink))
    const grids=[.47,.984].map((x,i)=>{
      const g=group(x,.56,-.04)
      box(0,0,0,.45,.453,.142,ink,g)
      const cells=[]
      for(let j=0;j<8;j++){
        const a=(j%2-.5)*.189,b=(Math.floor(j/2)-1.5)*.092
        cells.push(box(i?b:a,i?a:b,.091,i ? .071 : .163,i ? .163 : .071,.054,j%3?teal:gold,g))
      }
      tag(i?'B':'A',0,.321,.11,.185,.156,ink,paper,g)
      return {g,cells}
    })
    plaque('LoRA 1.18%',.731,1.012,.07,1.11,.167,teal)
    const impulse=ball(.47,.545,.24,.069,gold)
    const error=ball(0,.545,.24,.069,red)
    return seconds=>{
      const t=seconds%8
      signals.forEach((sign,i)=>sign.visible=i===Math.floor(t/2))
      // The forward pass carries a correction A → B → sum; gradients travel
      // back through B and A. Only the adapter tiles move on the update.
      grids.forEach(({g,cells},i)=>{
        g.position.z=-.04+.084*pulse((t-i*2)*2)
        cells.forEach((cell,j)=>{
          const tap=ease((t-6-j*.071)/.32)*(1-ease((t-7.25-j*.035)/.45))
          cell.position.z=.091+tap*(j%3 ? .048 : .15)
        })
      })
      impulse.position.x=.47+.514*ease((t-1)/1.1)-.99*ease((t-2.56)/1.26)
      impulse.scale.setScalar(.075*pulse(t))
      impulse.position.y=.54+.18*Math.sin(Math.PI*ease((t-2.56)/1.26))
      error.position.x=.984*ease((t-4)/1.06)-.514*ease((t-5.1)/.9)
      error.scale.setScalar(.074*pulse((t-4)*1.89))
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
      const color=id===1?red:gold
      for(const x of [-.079,.079])box(x,0,0,.017,.55,.039,color,g)
      for(const y of [-.275,.275])box(0,y,0,.175,.018,.039,color,g)
      const caption=group(0,.178,.367)
      const summary=id===1?'第 1 題改錯 · 暫緩觀望':id===3?'第 3 題改對 · 提醒風險':'第 '+id+' 題改對 · 抱怨壓力'
      plaque(summary,0,0,0,2.387,.21,id===1?red:teal,paper,caption)
      return {g,caption}
    })
    const arithmetic=group(0,.178,.367)
    plaque('9 ＋ 3 － 1 ＝ 11 題',0,0,0,2.387,.21,ink,paper,arithmetic)
    return seconds=>{
      const t=seconds%8
      const target=t<1.42?0:t<2.7?1:t<4?2:3
      arithmetic.visible=t>=6.2
      marks.forEach(({g,caption},i)=>{
        g.visible=i===target||arithmetic.visible
        caption.visible=i===target&&!arithmetic.visible
      })
    }
  }
}
