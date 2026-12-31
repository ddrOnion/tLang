// The instrument runs for eight seconds. Then the researcher turns to the audience.
export const questions = [
  null,null,
  ['問同事','等誰同意後，才繼續推？'],
  null,
  ['查訪談紀錄','兩場的 A 是同一個人嗎？'],
  ['請說話者舉例','對長輩也能這樣說嗎？'],
  ['和當事人重聽','你還記得，當時為什麼停下來嗎？'],
  ['回看前後文','「先緩緩」要暫緩什麼？'],
  ['找反例','受詞相同，換個場合還成立嗎？'],
  ['核對來源','五筆來自幾段錄音、幾個人？'],
  ['回到社群','還沒聽到哪個世代的說法？'],
  ['請在地說話者核對','這裡的 hold 是穩住還是暫緩？'],
  ['先查錯例','缺詞義，還是常判錯立場？'],
  ['分項評量','說要等，回覆卻答應馬上送？'],
  ['找原句依據','哪個詞表示之後還能推進？'],
  ['檢查示範','反應太大，還是行動太早？'],
  ['查檢索紀錄','詞庫有「時機」，系統找到了嗎？'],
  ['分清訓練目標','哪份資料教了模型判斷立場？'],
  ['核對分組','測試句有沒有混入訓練集？'],
  ['重讀「但」後面','稱讚開頭，整段在提醒什麼？'],
  ['回查標註','busy 說的是人，還是圖表？'],
  ['逐題核對','多答對兩題，哪一題反而失分？'],
  ['對照原文','誰說要「取消上市」？'],
  ['比較訓練順序','多讀原文後，還會判立場嗎？'],
  ['確認量測範圍','猜中下一詞，就知道誰有保留？'],
  ['檢查樣本數','十二題差一題，能下結論嗎？'],
  ['先投票','哪一段更像同事會說的話？'],
  ['追問指稱','若有兩個人，「他」指誰？'],
  ['問當事人','「有點保留」在這裡算拒絕嗎？'],
  ['回到田野','再聽一次，你想問說話者什麼？']
]
export function cycle(page,age,revealed){
  if(!questions[page] || (page===26&&!revealed))return {time:age,review:0}
  const t=age%14
  const ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
  return {time:Math.min(t,7.96),review:ease((t-8)*1.6)-ease((t-13.375)*1.6)}
}

// A field recorder with two independent interpretations; neither is scored.
export function replay(page,{box,tag,group,ink,teal,blue,paper,gold}){
  box(0,.51,0,2.57,1,.32,ink)
  tag('先',-.92,.86,.17,.53,.22,teal)
  tag('停頓',-.38,.86,.17,.55,.22,gold,ink)
  tag('hold 住',.58,.86,.17,1.24,.22,teal)
  for(let n=0;n<46;n++){
    const h=n>=11&&n<20?.022:.08+.25*Math.abs(Math.sin(n*1.4)*Math.cos(n*.39))
    box((n-22.5)*.051,.555,.184,.027,h,.03,n>=11&&n<20?gold:paper)
  }
  const needle=box(0,.55,.226,.035,.38,.03,gold)
  const slips=['猶豫？','等人接話？'].map((v,i)=>{
    const slip=group(i?.62:-.62,.205,.34)
    box(0,0,0,1.19,.32,.07,paper,slip)
    tag(v,0,0,.04,1.16,.30,paper,blue,slip)
    return slip
  })
  return t=>{
    const f=t<4?t/4:Math.min(1,(t-4)/2)
    needle.position.x=t<4?-1.16+2.32*f:-.74+.66*f
    slips.forEach((s,i)=>s.scale.y=.01+.99*Math.min(1,Math.max(0,(t-4.7-i*.85)*3)))
  }
}
