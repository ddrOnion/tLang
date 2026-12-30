export const talk=[
  [
    "開場",
    "各位好。今天我們會做三件事。先看智慧代理能替語言研究者省下哪些工夫，再拿一組小實驗看看模型學到了什麼，最後請大家一起改一道考題。\n\n先想像你剛到公司，手機跳出這則訊息。"
  ],
  [
    "先 hold 住",
    "〔念完訊息，停五秒〕如果你是收到訊息的人，現在會把提案送出去嗎？是哪幾個字讓你決定先等一下？\n\n今天借大家熟悉的中英混語，也就是俗稱的「晶晶體」，一起練習判讀。這裡用它模擬標註資料有限的研究情境。換到不同語言社群，詞義、分類和例句都得重新確認。\n\n如果要知道「hold 住」還有哪些用法，光靠我們幾個人的直覺夠嗎？"
  ],
  [
    "智慧代理的六項工作",
    "智慧代理能根據研究者交代的目標，在授權範圍內選用工具，並把結果連回原始資料。語料就是拿來研究的錄音、逐字稿或文本。\n\n〔指向六項工作〕先把資料和人對上，再找可以比較的用例，最後檢查解釋和資料是否可靠。接下來六頁都是研究情境示範。請留意每一步還有哪些判斷要由人做。\n\n剛才傳訊息的人叫 A。另一份訪談也有一個 A，可以合併嗎？\n\n研究背景｜六項工作是演講設計。ReAct 提供依任務使用工具的方法背景。\nYao et al. (2023). ReAct: Synergizing Reasoning and Acting in Language Models. ICLR. https://arxiv.org/abs/2210.03629"
  ],
  [
    "整理逐字稿",
    "兩份逐字稿都用 A，可能只是各自把第一位講者叫作 A。請代理列出場次、匿名代碼和行號。只在對照表能確認身分時才合併。\n\n有了可追溯的例句，如果目標語言的詞典裡還沒有這個詞，能不能借用別的語言的解釋？\n\n研究背景｜兩篇討論文字標註，不能證明能辨認跨場次的同一人。保留人工核對。\nTan et al. (2024). Large Language Models for Data Annotation and Synthesis: A Survey. EMNLP. https://aclanthology.org/2024.emnlp-main.54/\nGilardi et al. (2023). ChatGPT outperforms crowd workers for text-annotation tasks. PNAS. https://pubmed.ncbi.nlm.nih.gov/37463210/"
  ],
  [
    "比對跨語言詞義",
    "近緣語言指有親屬關係的語言。詞形相近可以提供搜尋線索，詞義還要另外驗證。請代理把兩邊例句排在一起，再請熟悉當地用法的人說明，換到哪種場合就不能這樣說。\n\n有時候差別連文字都看不出來。請聽我把同一句話念兩次。\n\n研究背景｜MTOB 使用文法書做翻譯，MAD-X 研究跨語言遷移。借用近緣語言詞典是教學情境。\nTanzer et al. (2024). A Benchmark for Learning to Translate a New Language from One Grammar Book. ICLR. https://arxiv.org/abs/2309.16575\nPfeiffer et al. (2020). MAD-X: An Adapter-Based Framework for Multi-Task Cross-Lingual Transfer. EMNLP. https://aclanthology.org/2020.emnlp-main.617/"
  ],
  [
    "對齊錄音與逐字稿",
    "〔一次平讀「先 hold 住」，一次在「先」後停頓〕字一樣，你聽起來一樣嗎？先把停頓的位置標在時間軸上，再聽前後幾秒。不能只憑一次停頓，就斷定說話者有顧慮。\n\n如果同一個意思根本沒用到 hold 這個字，又該怎麼找？\n\n研究背景｜MMS、Whisper 支持語音辨識背景，另補 MFA 對齊文字與錄音。停頓的意義仍需人工確認。\nPratap et al. (2024). Scaling Speech Technology to 1,000+ Languages. JMLR. https://jmlr.org/papers/v25/23-1318.html\nRadford et al. (2023). Robust Speech Recognition via Large-Scale Weak Supervision. ICML. https://proceedings.mlr.press/v202/radford23a.html\nMcAuliffe et al. (2017). Montreal Forced Aligner: Trainable Text-Speech Alignment Using Kaldi. Interspeech. https://www.isca-archive.org/interspeech_2017/mcauliffe17_interspeech.html"
  ],
  [
    "搜尋相近說法",
    "只搜 hold，找不到「我們先緩緩」。語意檢索讓我們按意思找候選句，卻也可能把「穩住場面」一起帶回來。把搜尋方式遮起來，請人讀上下文，再看哪種方法漏了什麼、多收了什麼。\n\n手上有了一批看似相近的句子，就能說 hold 住都等於暫緩嗎？\n\n研究背景｜改以 Sentence-BERT 說明語意相似，MIRACL 說明多語檢索。RAG 的生成步驟留到 P14–16。\nReimers & Gurevych (2019). Sentence-BERT: Sentence Embeddings using Siamese BERT-Networks. EMNLP-IJCNLP. https://aclanthology.org/D19-1410/\nZhang et al. (2023). MIRACL: A Multilingual Retrieval Dataset Covering 18 Diverse Languages. TACL. https://aclanthology.org/2023.tacl-1.63/"
  ],
  [
    "提出假設與反例",
    "〔先念「這個提案先 hold 住」，再念「台上快亂了，你先 hold 住場面」〕第二句要對方停下來，還是趕快做點事？\n\n這是為了解釋差異而造的例句。要檢驗假設，得回到自然對話，檢查動作對象和情境。假如搜尋結果中，同一句出現了五次，算幾個證據？\n\n研究背景｜更正 Zhou 的發表場次為 NLP4Science 工作坊。Qiu 探討假設修正。兩句 hold 住均為教學例句。\nZhou et al. (2024). Hypothesis Generation with Large Language Models. NLP4Science Workshop. https://aclanthology.org/2024.nlp4science-1.10/\nQiu et al. (2024). Phenomenal Yet Puzzling: Testing Inductive Reasoning Capabilities of Language Models with Hypothesis Refinement. ICLR. https://arxiv.org/abs/2310.08559"
  ],
  [
    "語料檢查",
    "同一段錄音匯入五次，和五位受訪者各說一次，意義不同。請代理按研究者訂的規則寫檢查程式，列出可疑紀錄。研究者再核對來源、版本和授權，決定能不能用。\n\n資料整理好了，是不是就能回答任何問題？請看下一個例子。\n\n研究背景｜兩篇支持資料來源、組成與使用紀錄。重複檢查流程是本講示範。\nBender & Friedman (2018). Data Statements for Natural Language Processing: Toward Mitigating System Bias and Enabling Better Science. TACL. https://aclanthology.org/Q18-1041/\nGebru et al. (2021). Datasheets for Datasets. Communications of the ACM. https://doi.org/10.1145/3458723"
  ],
  [
    "研究缺少哪些證據",
    "假設有一萬句職場對話，夠不夠比較不同世代的用法？〔停三秒〕如果錄音全來自二十多歲的同事，整理得再好，也聽不到其他世代的聲音。\n\n資源夠不夠，取決於研究任務。可能缺錄音、缺能核對的標註，或缺一批獨立的測試資料。缺哪一種，補法就不同。模型也不能替缺席的人說話。\n\n如果已有一些獲准使用的例句，可以借用現有模型的能力嗎？\n\n研究背景｜補全 Joshi 題名，Bird 用於社群參與。世代與一萬句是設問。\nJoshi et al. (2020). The State and Fate of Linguistic Diversity and Inclusion in the NLP World. ACL. https://aclanthology.org/2020.acl-main.560/\nBird (2020). Decolonising Speech and Language Technology. COLING. https://aclanthology.org/2020.coling-main.313/"
  ],
  [
    "遷移學習",
    "〔指向書和例句卡〕書代表模型先前學過的語言材料，卡片代表研究者手上的在地用例。把先前學到的能力用在新的語言或任務上，就是遷移學習的基本想法。\n\n「提案」和「場面」換了，hold 住的意思也跟著換了。先試現有模型，不必一開始就重新訓練。\n\n研究背景｜遷移學習概念依 Pan 與 Yang。兩種用法為教學例句。\nPan & Yang (2010). A Survey on Transfer Learning. IEEE TKDE. https://doi.org/10.1109/TKDE.2009.191"
  ],
  [
    "選擇方法",
    "這頁是選方法的地圖。權重是影響模型作答的一組數值。左邊兩種做法只改模型眼前能參考的資料。少樣本提示給它示範，檢索增強生成讓它先查再答。\n\n右邊兩種要訓練參數。監督微調用標註答案教任務，持續預訓練讓模型從原文練習接下去。這四種做法可以搭配，沒有必須走完的順序。\n\n要知道有沒有改善，先留下一份什麼都還沒加的成績。\n\n研究背景｜區分推論時補資料與訓練參數。LoRA 是調整參數的方法。\nBrown et al. (2020). Language Models are Few-Shot Learners. NeurIPS. https://papers.nips.cc/paper/2020/hash/1457c0d6bfcb4967418bfb8ac142f64a-Abstract.html\nLewis et al. (2020). Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. NeurIPS. https://papers.nips.cc/paper/2020/file/6b493230205f780e1bc26945df7481e5-Paper.pdf\nOuyang et al. (2022). Training language models to follow instructions with human feedback. NeurIPS. https://papers.nips.cc/paper_files/paper/2022/file/b1efde53be364a73914f58805a001731-Paper-Conference.pdf\nGururangan et al. (2020). Don’t Stop Pretraining: Adapt Language Models to Domains and Tasks. ACL. https://aclanthology.org/2020.acl-main.740/\nHu et al. (2022). LoRA: Low-Rank Adaptation of Large Language Models. ICLR. https://arxiv.org/abs/2106.09685"
  ],
  [
    "基線量測",
    "基線就像起跑點。固定題目和評分方式，先記下原模型怎麼答。要挑範例或修改提示，另外準備練習題，最後的考題留著驗收。\n\n〔依次指三欄〕找得到詞，知道應該等主管同意，回覆卻寫「我馬上送」。如果只看前兩欄，這個問題就被藏起來了。這裡是教學示例。\n\n現在把開場那句補完整，看看後半句有沒有改變你的決定。"
  ],
  [
    "先 hold 住，怎麼問 AI？",
    "〔先問觀眾〕看到「有點保留」，你會直接撤案嗎？這是行動判讀，和 P22 五選一的立場評分不同。\n\n左欄先示範怎麼分類。右欄由檢索系統以「hold 住提案」「buy-in」查詞庫，把查回的內容連同問題送給模型。這裡用自編詞條模擬檢索結果。直接貼右欄只能示範生成步驟。\n\n少樣本提示｜可直接貼給 LLM\n請讀這則台灣職場訊息。列出混語詞，從「暫緩、撤案、資訊不足」選出下一步，引用原句說明理由，再用一句話回覆同事。不要推測說話者是否反對整份提案。\n請照這兩個例子判斷。\n「等法務確認再簽」→ 暫緩，因為仍有後續條件。\n「這案子取消，不再送審」→ 撤案，因為已明確終止。\n待判讀訊息　「這個 proposal 先 hold 住，等老闆 buy-in 再 push；現在硬上太 over，而且對方的 feedback 其實有點保留。」\n\nRAG｜檢索後送給 LLM 的完整文字\n請讀這則台灣職場訊息。列出混語詞，從「暫緩、撤案、資訊不足」選出下一步，引用原句說明理由，再用一句話回覆同事。不要推測說話者是否反對整份提案。\n以下是系統查回的詞庫內容。請比對上下文，列出採用的詞條編號。證據不足時請明說。\n[詞庫 01] hold 住提案：先暫停推進。\n[詞庫 02] buy-in：取得支持或認可。\n待判讀訊息　「這個 proposal 先 hold 住，等老闆 buy-in 再 push；現在硬上太 over，而且對方的 feedback 其實有點保留。」\n\n教學參考答案，非模型實測\n混語詞　proposal、hold 住、buy-in、push、over、feedback。\n行動　暫緩。「等老闆 buy-in 再 push」表示主管同意後仍可繼續。\n回覆　好，我先不送，等主管點頭再推。\nRAG 版另附 [詞庫 01、02]。\n\n請檢查辨識、理解、生成三項。漏掉「住」、把暫緩當撤案、回覆今天就送，分別錯在哪裡？人工可以要求完整圈出「hold 住」，後面實驗的自動計分只要找到核心詞 hold 也可能得分。下一頁再比較兩種方法適合什麼情況。\n\n研究背景｜原句取自 JJ-VA-001。補入兩套可貼給模型的提示。檢索資料為自編，答案為示範。\nBrown et al. (2020). Language Models are Few-Shot Learners. NeurIPS. https://papers.nips.cc/paper/2020/hash/1457c0d6bfcb4967418bfb8ac142f64a-Abstract.html\nLewis et al. (2020). Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. NeurIPS. https://papers.nips.cc/paper/2020/file/6b493230205f780e1bc26945df7481e5-Paper.pdf\n\n原題　jingjing_sft_lab/dataset/val_frozen.jsonl，JJ-VA-001。"
  ],
  [
    "用例句教 AI 改寫「太 over」",
    "〔先請觀眾改寫〕上一頁我們判斷要不要先等。現在把同一段話裡的「現在硬上太 over」換成白話。是反應太誇張，還是事情做得太早？\n\n請看兩組例子。第一句講反應，第二句講時機。模型可以參照示範，不需要更新權重。請觀眾找出目標句更接近哪一組。\n\n少樣本提示｜可直接貼給 LLM\n請用台灣常用的繁體中文改寫目標句。\n先寫白話句，再引用前文說明理由。\n請參考這兩組改寫。\n「你反應太 over」→「你反應太誇張了。」\n「還沒測完就上線太 over」→「沒測完就上線，太冒進了。」\n前文「這個 proposal 先 hold 住，等老闆 buy-in 再 push。」\n目標句「現在硬上太 over。」\n\n預期回答（教學示例，未實測）\n現在就硬推這個提案，太冒進了。\n「等老闆 buy-in 再 push」表示要先取得主管同意。現在推，時機太早。\n\n第一個示範也有 over，但只看表面相同的字，容易漏掉「等老闆同意」的條件。這兩例示範白話改寫，理由必須從題目的前文找。\n\n如果不先挑示範，改成讓系統查詞庫，模型會拿到什麼？\n\n原題　JJ-VA-001。方法背景\nBrown et al. (2020). Language Models are Few-Shot Learners. NeurIPS. https://papers.nips.cc/paper/2020/hash/1457c0d6bfcb4967418bfb8ac142f64a-Abstract.html\nLewis et al. (2020). Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. NeurIPS. https://papers.nips.cc/paper/2020/file/6b493230205f780e1bc26945df7481e5-Paper.pdf"
  ],
  [
    "RAG 查回哪些詞條？",
    "〔先遮住右欄〕上一頁由研究者挑例子。這次使用相同的前文、目標句與作答要求，系統先依「硬上、太 over」找資料。請大家選一筆更適合的詞條。哪個字讓你選它？\n\n以下自編兩筆詞條，模擬檢索系統把結果填入提示。直接貼上只會演示生成步驟，沒有實際連接詞庫。\n\nRAG｜檢索後送給 LLM 的完整文字\n請用台灣常用的繁體中文改寫目標句。\n先寫白話句，再引用前文說明理由。\n依據下列詞條回答，附上採用的編號。\n[01] 反應太 over：反應超出情境所需，指太誇張。\n[02] 硬上太 over：條件未齊就強行推進，指太冒進。\n前文「這個 proposal 先 hold 住，等老闆 buy-in 再 push。」\n目標句「現在硬上太 over。」\n\n預期回答（教學示例，未實測）\n現在就硬推這個提案，太冒進了。\n「等老闆 buy-in 再 push」表示要先取得主管同意。現在推，時機太早。\n依據　[02]「硬上太 over」\n\n第二筆詞條說明「硬上」，前文又要求等老闆同意。兩者合起來，才有理由解釋成太冒進。若查到的資料無關，仍需要回頭核對原句。兩種方法也可以合用。這次沒有做成效比較。\n\n找對詞條、讀懂「太冒進」，就能判對立場嗎？下一步來看模型訓練。\n\n原題　JJ-VA-001。方法背景\nBrown et al. (2020). Language Models are Few-Shot Learners. NeurIPS. https://papers.nips.cc/paper/2020/hash/1457c0d6bfcb4967418bfb8ac142f64a-Abstract.html\nLewis et al. (2020). Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. NeurIPS. https://papers.nips.cc/paper/2020/file/6b493230205f780e1bc26945df7481e5-Paper.pdf"
  ],
  [
    "SFT 和 CPT 各自學什麼？",
    "〔先問觀眾〕剛才兩種方法都可能把 over 改寫成「太冒進」。這就表示模型知道同事要先等一下嗎？如果換了多段對話，補過例句和詞條仍反覆出錯，可以再考慮訓練。這裡固定同一句話，改變訓練目標，讓大家看清楚兩種訓練各自拿什麼當答案。\n\n這是保留題 JJ-VA-001 的格式示範，沒有放進任何一組訓練。以下每個 JSON 物件各占一行，列出訓練程式實際讀取的文字欄位。請保留這題作測試。\n\n〔指左欄〕SFT 的 messages 按順序放進任務說明、使用者原句和標準答案。研究者把 over 標成「太誇張、太冒進」，整句立場卻是「暫緩觀望」。前者說明用詞，後者要看「等老闆同意再推」。模型還要練習找出混語詞、意譯和自然回覆。\n\n訓練程式把三則訊息套入模型的對話格式。system 和 user 提供上下文，提示部分的標籤設為 -100，計算誤差時略過。模型在 assistant 的答案位置逐步預測下一個詞元，依誤差更新可訓練參數。\n\n〔指右欄〕CPT 直接讀 text，不需要人工填立場。請把「現在硬上太」後面遮起來，請大家猜。原文接的是 over。這是按詞示意，模型一次處理的詞元可能只是單字的一部分。模型用原文中各個可預測位置練習中英搭配。\n\n程式將原文切成詞元，附上文件結束符號，再分成最多 256 個詞元的區塊。訓練標籤複製自原文，由模型錯開一格做預測，補齊長度的部分不計分。\n\n兩邊都練習預測下一個詞元，差別在於哪些位置計入誤差。SFT 練習產生研究者示範的答案，CPT 練習接續原文。接得自然，仍要另測立場。LoRA 決定哪些參數可以改，兩種訓練都能用。現在先拿另外 48 筆標註對話做 SFT，保留 12 題驗收。\n\nSFT｜完整 messages 示範（JSONL）\n{\"messages\":[{\"role\":\"system\",\"content\":\"你是台灣職場與日常「晶晶體（中英夾雜 Code-Switching）」語言分析專家。請針對使用者提供的晶晶體句子，嚴格輸出合法 JSON（不要加任何說明或 Markdown 標記），欄位如下：\\n{\\\"csw_terms\\\": [{\\\"term\\\": \\\"英文或混語詞\\\", \\\"local_meaning\\\": \\\"台灣語境下的精準語意\\\"}], \\\"pragmatic_stance\\\": \\\"正面支持 | 委婉反對 | 暫緩觀望 | 提醒風險 | 抱怨壓力\\\", \\\"plain_zh_tw\\\": \\\"自然繁體中文意譯\\\", \\\"natural_reply\\\": \\\"符合台灣職場語域的簡短自然回覆\\\"}\"},{\"role\":\"user\",\"content\":\"這個 proposal 先 hold 住，等老闆 buy-in 再 push；現在硬上太 over，而且對方的 feedback 其實有點保留。\"},{\"role\":\"assistant\",\"content\":\"{\\\"csw_terms\\\": [{\\\"term\\\": \\\"proposal\\\", \\\"local_meaning\\\": \\\"提案計畫\\\"}, {\\\"term\\\": \\\"hold 住\\\", \\\"local_meaning\\\": \\\"暫緩扣住不推進\\\"}, {\\\"term\\\": \\\"buy-in\\\", \\\"local_meaning\\\": \\\"取得支持認可\\\"}, {\\\"term\\\": \\\"push\\\", \\\"local_meaning\\\": \\\"強力推進\\\"}, {\\\"term\\\": \\\"over\\\", \\\"local_meaning\\\": \\\"太誇張、太冒進\\\"}, {\\\"term\\\": \\\"feedback\\\", \\\"local_meaning\\\": \\\"回饋意見\\\"}], \\\"pragmatic_stance\\\": \\\"暫緩觀望\\\", \\\"plain_zh_tw\\\": \\\"這份提案先暫緩推進，等主管認可後再說；現在強推太冒進，且對方的回饋其實有所保留。\\\", \\\"natural_reply\\\": \\\"收到，那我先暫停對外推送，整理好對方疑慮後再找主管對齊。\\\"}\"}]}\n\nCPT｜完整 text 示範（JSONL）\n{\"text\":\"這個 proposal 先 hold 住，等老闆 buy-in 再 push；現在硬上太 over，而且對方的 feedback 其實有點保留。\"}\n\n資料與程式　jingjing_sft_lab/dataset/val_frozen.jsonl、jingjing_sft_lab/train_lora_thor.py、jingjing_cpt_lab/train_cpt_thor.py。\n\n研究背景｜以 Ouyang 的監督微調階段、Gururangan 的領域預訓練和 Hu 的 LoRA 說明三者差異。\nOuyang et al. (2022). Training language models to follow instructions with human feedback. NeurIPS. https://papers.nips.cc/paper_files/paper/2022/file/b1efde53be364a73914f58805a001731-Paper-Conference.pdf\nGururangan et al. (2020). Don’t Stop Pretraining: Adapt Language Models to Domains and Tasks. ACL. https://aclanthology.org/2020.acl-main.740/\nHu et al. (2022). LoRA: Low-Rank Adaptation of Large Language Models. ICLR. https://arxiv.org/abs/2106.09685"
  ],
  [
    "五種立場怎麼分組？",
    "剛才我們借「現在硬上太 over」看資料格式。這次真的要做監督微調，開場那一整題得先收進考卷。訓練時用其他 48 筆的示範答案更新 LoRA 參數，12 題的標準答案只在評分時使用。\n\n〔指第三列，先念左邊〕等法務看完合約再決定，算拒絕嗎？〔再念右邊〕換成等老闆點頭再推，誰在等、等什麼都變了。兩句的共同點是條件滿足後還能繼續。本題原標籤是「暫緩觀望」。如果把考題也拿來練，即使答對，也難以分辨模型是記住原句，還是能把學到的判斷用在新句子上。\n\n八成練習、兩成留考，是這 60 筆的小型實驗安排。每類有 9 到 11 筆可練，另有 2 到 3 題可考。沒有比較其他比例，不能說 48 筆最合適。原句不重複，也不等於涵蓋了所有語境。\n\n先保存原模型的答案，再用相同的任務說明、題目與評分規則測微調後的模型。立場按每題和標準標籤是否相符計分。12 題中，改變一題就差約 8.3 個百分點。要把原本答錯後來改對、原本答對後來改錯的題目分開看。混語詞和詞義另計，結果留到 P21、P22 再揭曉。\n\n下一頁先打開第一筆真正的訓練資料。「這份 deck 的 flow 很順」聽起來是稱讚，為什麼研究者把整句標成提醒風險？\n\n五類完整原句，供現場追問時查閱\n\n正面支持　訓練 11 筆，測試 2 題\n訓練 JJ-TR-013　這次活動多虧行銷團隊大力 carry，現場報名人數直接爆表，超感謝！\n測試 JJ-VA-005　你們這套自動化檢核 tool 超給力，原本要人工對兩天的表格，現在十分鐘就搞定！\n\n委婉反對　訓練 9 筆，測試 2 題\n訓練 JJ-TR-015　這個功能技術上做得到，但維護 cost 偏高，效益上我個人其實沒那麼看好。\n測試 JJ-VA-008　這個新功能 UI 很漂亮，只是使用者要多點四次才能完成結帳，我覺得動線上可能不太理想。\n\n暫緩觀望　訓練 9 筆，測試 3 題\n訓練 JJ-TR-005　先別急著簽約，等法務 review 完合約裡的 NDA 條款再做決定比較保險。\n測試 JJ-VA-001　這個 proposal 先 hold 住，等老闆 buy-in 再 push；現在硬上太 over，而且對方的 feedback 其實有點保留。\n\n提醒風險　訓練 10 筆，測試 3 題\n訓練 JJ-TR-022　這份外部資料集的 license 條款寫得很模糊，如果直接拿來商業訓練會有法務風險。\n測試 JJ-VA-003　剛查到這版韌體在低溫下會 random reboot，這顆雷出貨前一定要抓出來解掉！\n\n抱怨壓力　訓練 9 筆，測試 2 題\n訓練 JJ-TR-008　客戶一直改 spec 又不願意加 budget，我們團隊最近被搞到很崩潰。\n測試 JJ-VA-004　這週連趕三場客戶 audit，晚上還要回美國總部 call，每天睡不到五小時真的快撐不住。\n\n來源　jingjing_sft_lab/dataset/train.jsonl、val_frozen.jsonl、eval_before_after.py。"
  ],
  [
    "「很順」為什麼標成「提醒風險」？",
    "上一頁把 48 筆訓練對話和 12 題測試分開。現在打開訓練集第一筆。先只念「這份 deck 的 flow 很順」，請大家猜立場。再念完「但第三頁的 chart 稍微有點 busy，建議再精簡一下」。聽到「但」之後，你會改答案嗎？\n\nJSONL 每行存一筆資料。先看三個角色。system 是出題規則，要求用 JSON 填四個欄位，立場五選一。user 是待分析的整句話。assistant 是研究者給的參考答案，裡面的 natural_reply 才是同事可以說的回話。反斜線用來把答案中的引號存進字串。\n\n第一，csw_terms 把混語詞和在地語意配對。deck 是簡報投影片，flow 是敘事節奏與邏輯流暢度，busy 形容畫面資訊過滿。第二，pragmatic_stance 看說話者想提醒什麼。前半句肯定，後半句要求精簡，這筆選「提醒風險」。第三，plain_zh_tw 用自然中文把整句意思說清楚。第四，natural_reply 示範接住建議，回應會怎麼改圖表。\n\n請大家數數看。原句有四個英文詞，詞表只列三個。意譯提到圖表，詞表卻漏了 chart。這裡保留原始標註，讓大家看見研究者需要複核的地方。單筆標註也可能讓模型學到遺漏。\n\n訓練程式取出 messages，套用模型的對話模板。system 和 user 提供上下文，訓練時計算誤差會略過這兩段。模型逐步預測 assistant 的下一個 token，依參考答案調整參數。能否用在新句子上，還要回到保留的 12 題。下一頁看 LoRA 怎麼用這些誤差更新少量參數。\n\nmessages｜訓練程式讀取的欄位\n{\"messages\":[{\"role\":\"system\",\"content\":\"你是台灣職場與日常「晶晶體（中英夾雜 Code-Switching）」語言分析專家。請針對使用者提供的晶晶體句子，嚴格輸出合法 JSON（不要加任何說明或 Markdown 標記），欄位如下：\\n{\\\"csw_terms\\\": [{\\\"term\\\": \\\"英文或混語詞\\\", \\\"local_meaning\\\": \\\"台灣語境下的精準語意\\\"}], \\\"pragmatic_stance\\\": \\\"正面支持 | 委婉反對 | 暫緩觀望 | 提醒風險 | 抱怨壓力\\\", \\\"plain_zh_tw\\\": \\\"自然繁體中文意譯\\\", \\\"natural_reply\\\": \\\"符合台灣職場語域的簡短自然回覆\\\"}\"},{\"role\":\"user\",\"content\":\"這份 deck 的 flow 很順，但第三頁的 chart 稍微有點 busy，建議再精簡一下。\"},{\"role\":\"assistant\",\"content\":\"{\\\"csw_terms\\\": [{\\\"term\\\": \\\"deck\\\", \\\"local_meaning\\\": \\\"簡報投影片\\\"}, {\\\"term\\\": \\\"flow\\\", \\\"local_meaning\\\": \\\"敘事節奏與邏輯流暢度\\\"}, {\\\"term\\\": \\\"busy\\\", \\\"local_meaning\\\": \\\"畫面資訊過滿雜亂\\\"}], \\\"pragmatic_stance\\\": \\\"提醒風險\\\", \\\"plain_zh_tw\\\": \\\"這份簡報的邏輯很順，但第三頁圖表資訊太雜亂，建議精簡一下。\\\", \\\"natural_reply\\\": \\\"收到，我把第三頁的圖表拆成兩張重點，讓畫面乾淨一點。\\\"}\"}]}\n\n原始紀錄｜train.jsonl 第一筆，含編號、原句、標註與對話\n{\"id\": \"JJ-TR-001\", \"utterance\": \"這份 deck 的 flow 很順，但第三頁的 chart 稍微有點 busy，建議再精簡一下。\", \"ground_truth\": {\"csw_terms\": [{\"term\": \"deck\", \"local_meaning\": \"簡報投影片\"}, {\"term\": \"flow\", \"local_meaning\": \"敘事節奏與邏輯流暢度\"}, {\"term\": \"busy\", \"local_meaning\": \"畫面資訊過滿雜亂\"}], \"pragmatic_stance\": \"提醒風險\", \"plain_zh_tw\": \"這份簡報的邏輯很順，但第三頁圖表資訊太雜亂，建議精簡一下。\", \"natural_reply\": \"收到，我把第三頁的圖表拆成兩張重點，讓畫面乾淨一點。\"}, \"messages\": [{\"role\": \"system\", \"content\": \"你是台灣職場與日常「晶晶體（中英夾雜 Code-Switching）」語言分析專家。請針對使用者提供的晶晶體句子，嚴格輸出合法 JSON（不要加任何說明或 Markdown 標記），欄位如下：\\n{\\\"csw_terms\\\": [{\\\"term\\\": \\\"英文或混語詞\\\", \\\"local_meaning\\\": \\\"台灣語境下的精準語意\\\"}], \\\"pragmatic_stance\\\": \\\"正面支持 | 委婉反對 | 暫緩觀望 | 提醒風險 | 抱怨壓力\\\", \\\"plain_zh_tw\\\": \\\"自然繁體中文意譯\\\", \\\"natural_reply\\\": \\\"符合台灣職場語域的簡短自然回覆\\\"}\"}, {\"role\": \"user\", \"content\": \"這份 deck 的 flow 很順，但第三頁的 chart 稍微有點 busy，建議再精簡一下。\"}, {\"role\": \"assistant\", \"content\": \"{\\\"csw_terms\\\": [{\\\"term\\\": \\\"deck\\\", \\\"local_meaning\\\": \\\"簡報投影片\\\"}, {\\\"term\\\": \\\"flow\\\", \\\"local_meaning\\\": \\\"敘事節奏與邏輯流暢度\\\"}, {\\\"term\\\": \\\"busy\\\", \\\"local_meaning\\\": \\\"畫面資訊過滿雜亂\\\"}], \\\"pragmatic_stance\\\": \\\"提醒風險\\\", \\\"plain_zh_tw\\\": \\\"這份簡報的邏輯很順，但第三頁圖表資訊太雜亂，建議精簡一下。\\\", \\\"natural_reply\\\": \\\"收到，我把第三頁的圖表拆成兩張重點，讓畫面乾淨一點。\\\"}\"}]}\n\n來源　jingjing_sft_lab/dataset/train.jsonl、train_lora_thor.py。"
  ],
  [
    "LoRA 怎麼從 busy 的標註學習？",
    "上一頁的 JJ-TR-001 有一句「第三頁的 chart 稍微有點 busy」。問大家，這張圖表很忙嗎？「很忙」只是現場假設的錯答，沒有這筆逐字預測紀錄。研究者在 assistant 寫的是「畫面資訊過滿雜亂」，整句立場標為「提醒風險」。\n\n先看上排。system 和 user 提供規則與原句，程式把這兩段的標籤設為 -100，略過它們的誤差。訓練時，模型看到前文和標註答案中已經出現的部分，預測下一個文字片段（token）。例如看到 busy 的 local_meaning 欄位開頭，目標就是接出標註的詞義。這裡用詞義說明，實際計分涵蓋整段 assistant 回答，包括立場、意譯、自然回覆和 JSON 格式。\n\n假設某一步，模型給正確片段的機率是 10%，交叉熵損失就是 −ln(0.1) ≈ 2.30。若給 80%，損失就降到約 0.22。這是教學試算。每批把有效位置的損失取平均，透過反向傳播，算出 A、B 的每個參數怎麼變會影響損失，優化器再據此更新權重。一次更新綜合了整批訊號。\n\n再看下排。左側上鎖，原模型照常運算。右側用同一份輸入，先由 A 壓到 16 維，再由 B 展開到輸出大小。把修正量加回左側結果，就能改變下一層收到的訊息。這種做法假設任務需要的變化可以用較少的方向表示，效果要靠測試驗證。\n\n舉例來說，假設某層輸入和輸出都是 1,024 維，完整矩陣有 1,048,576 個權重，兩個小矩陣只要 1,024 × 16 ＋ 16 × 1,024 ＝ 32,768 個。這是單層示意。實驗使用 Qwen2.5-1.5B-Instruct，在注意力與前饋網路的七種投影加入 LoRA，秩 r = 16，α = 32。推論時這些層的計算可寫成 Wx ＋ (α/r) B(Ax)。\n\n原有 1,543,714,304 個參數全部凍結，加上 18,464,768 個可訓練參數，總計 1,562,179,072 個。兩部分各占 98.82% 和 1.18%。換模型、矩陣大小、秩或加入的位置，比例也會變。\n\n48 筆對話，每批 4 筆，訓練 6 輪共 72 次更新。第一輪到第六輪的平均訓練損失從 1.3288 降到 0.0305。這只能說模型更會預測訓練答案，連上一頁漏列 chart 的標註也可能學進去。下一頁讓它再做同一組保留的 12 題，看看立場能不能超過原來的 9 題。\n\n來源　jingjing_sft_lab/dataset/train.jsonl、train_lora_thor.py、results/train_metrics.json。\n\n研究背景｜矩陣方法參考 Hu。1.18% 為本地 train_metrics.json 的參數比例。\nHu et al. (2022). LoRA: Low-Rank Adaptation of Large Language Models. ICLR. https://arxiv.org/abs/2106.09685"
  ],
  [
    "訓練誤差下降，換成新句子也進步了嗎？",
    "上一頁，模型練習從 busy 接出「畫面資訊過滿雜亂」。48 筆訓練對話練了六輪，第一輪到第六輪的平均損失從 1.3288 降到 0.0305。這說明模型更能預測練過的答案。換句話也行嗎？我們讓原模型和只做 LoRA SFT 的模型回答相同的 12 題，這些題目都沒拿來更新權重。\n\n先看格式。兩次都是 12 題都能解析成 JSON，四個必要欄位齊全。欄位填得對不對，要另外看。\n\n找詞的平均召回率從 72.2% 升到 95.8%，增加 23.6 個百分點。標註詞或它的第一個詞出現在預測詞串就算找到，多列詞不扣分。這個分數回答的是漏掉多少。\n\n詞義文字命中率從 38.9% 升到 65.3%，增加 26.4 個百分點。程式把模型的意譯和各詞解釋合起來，檢查每個標註詞義裡相鄰的兩字組合。有至少四分之一出現，該詞就算命中。找詞與詞義都先逐題算比例，再平均。意思相近但換個說法可能失分，重複相同字眼也可能解釋錯。自然回覆沒有單獨評分。這次平均每題耗時從 2.07 秒到 4.04 秒，僅代表本次執行環境與生成結果。\n\n〔指下方第 3、4、9 欄〕三題從錯變對。再看第一欄，原本答對的九題保住八題，加三題就是十一題。也就是 9 ＋ 3 − 1 ＝ 11。模型更新的是許多句子共用的權重，同一個更新可能讓不同句子的判斷往不同方向走。總分提高，個別題目仍可能退步。\n\n第 1 題的標註是「暫緩觀望」，微調後意譯仍寫「先延後」，立場卻選「委婉反對」。評分只接受一個標籤，所以算錯。我們知道它在哪裡失分，單靠輸出還無法確定改判原因。12 題中每一題就占約 8.3 個百分點，這組結果不足以推論所有職場混語。下一頁把第 3、4、9、1 題排在一起，請大家聽聽看，哪一句最難只選一種立場？\n\n來源　jingjing_sft_lab/results/train_metrics.json、results/eval_comparison.json、eval_before_after.py。"
  ],
  [
    "「先 hold 住」為什麼失分？",
    "上一頁多答對兩題。把四句話讀一遍，先讓大家猜說話的人想做什麼，再看微調前後兩欄。這裡評的是立場，右欄摘錄模型自己的意譯。\n\n第 3 題，出貨前要排除低溫重開機的問題。模型從「委婉反對」改成「提醒風險」，立場對了，意譯卻多出「取消上市」。原句沒有這個決定。這一題提醒我們，立場答對，模型仍可能說錯事實。\n\n第 4 題的「真的快撐不住」和第 9 題的「超無力」都在說壓力。微調前，模型的意譯已經寫出疲累或無力，立場卻都填「暫緩觀望」。微調後兩題都選「抱怨壓力」。這兩題可見的進步，是模型更能把說話者的感受對應到研究者的分類。\n\n回到第 1 題。現在要不要推？先等主管同意。對現在硬推有什麼看法？有保留。前者是行動，後者是態度。模型改判後還寫著「先延後」，但它把立場填成「委婉反對」。程式只接受與「暫緩觀望」完全相同的答案，所以這題失分。後半句可能讓人讀出反對，但有保留也未必等於反對。單看輸出，無法確認模型改判的內部原因。\n\n請大家想想，如果把「是否暫緩」和「是否有保留」分開評，這題會怎麼給分？先記下這個問題。我們也想測試，先多讀晶晶體原文，能不能幫模型掌握這些用法？下一頁從原模型重新開始，先做兩輪持續預訓練（CPT），再接相同的 48 筆 SFT，與這次單做 SFT 比較。\n\n以下逐欄保留研究者標註和模型原答，包含原來的用字與錯誤。來源為 jingjing_sft_lab/results/eval_comparison.json，評分依據為 eval_before_after.py。\n\nJJ-VA-003　剛查到這版韌體在低溫下會 random reboot，這顆雷出貨前一定要抓出來解掉！\n\n研究者標註　提醒風險\n混語詞　random reboot（隨機異常重開機）\n意譯　剛測出這版韌體在低溫環境會隨機重開機，這個重大缺陷出貨前務必徹底修復。\n回覆　感謝攔截，硬體與韌體組立刻進溫箱複現問題，解掉前全面暫緩出貨。\n\n微調前　委婉反對\n混語詞　random reboot（隨機重启）\n意譯　這顆雷出貨前一定要抓出來解掉！\n回覆　建議在出貨前進行檢查，確保無誤。\n\n微調後　提醒風險\n混語詞　random reboot（隨機重启）\n意譯　剛查到這版硬體在低溫下會隨機重启，這顆雷在出貨前必須先拿下來取消上市。\n回覆　收到，我已通知供應商 ASAP，并同步改用高溫度驗證環境重跑全項測。\n\nJJ-VA-004　這週連趕三場客戶 audit，晚上還要回美國總部 call，每天睡不到五小時真的快撐不住。\n\n研究者標註　抱怨壓力\n混語詞　audit（稽核審查）、call（跨國視訊／電話會議）\n意譯　這週連續應付三場客戶稽核，晚上還得跟美國總部開會，睡眠嚴重不足快撐不住了。\n回覆　這週排程真的太硬了，稽核結束後務必排休補眠，非緊急回信先交給團隊分擔。\n\n微調前　暫緩觀望\n混語詞　audit（審核）\n意譯　這週連趕三場客戶審核，晚上還要回美國總部打電話，每天只睡不到五小時，真的快撐不住了。\n回覆　聽起來真的很辛苦，希望你能夠好好休息，保持好狀態。\n\n微調後　抱怨壓力\n混語詞　audit（審查測試）、call（電話會議）\n意譯　這週連續三天接待客戶審查，晚上還得回美國總部開電話會，每天只睡不到五小時非常疲累。\n回覆　辛苦了，今天下午兩點我們在咖啡廳聚一聚休息一下。\n\nJJ-VA-009　上層一下要衝成長、一下又要砍 headcount，方向每個月都在 flip，底層做事超無力。\n\n研究者標註　抱怨壓力\n混語詞　headcount（人力編制員額）、flip（反覆翻盤改變）\n意譯　高層一下要求高速成長、一下又縮減人力編制，策略每個月反覆變動，讓基層非常無力。\n回覆　完全理解大家的挫折感，我會向高層反映優先順序衝突，幫團隊爭取穩定的執行目標。\n\n微調前　暫緩觀望\n混語詞　flip（轉變）\n意譯　上層下層的策略頻繁變化，讓底層員工感到無力。\n回覆　建議上層可以穩定策略，讓團隊有更清晰的方向。\n\n微調後　抱怨壓力\n混語詞　headcount（人力數量）、flip（更迭變動）\n意譯　上層一再要求高速成長與大幅壓減人數，但每月底業務就不停變動，最底层員工實在無法負荷。\n回覆　這波組織結構確實太亂了，我來把整體部門版圖畫清楚給上層看。\n\nJJ-VA-001　這個 proposal 先 hold 住，等老闆 buy-in 再 push；現在硬上太 over，而且對方的 feedback 其實有點保留。\n\n研究者標註　暫緩觀望\n混語詞　proposal（提案計畫）、hold 住（暫緩扣住不推進）、buy-in（取得支持認可）、push（強力推進）、over（太誇張、太冒進）、feedback（回饋意見）\n意譯　這份提案先暫緩推進，等主管認可後再說；現在強推太冒進，且對方的回饋其實有所保留。\n回覆　收到，那我先暫停對外推送，整理好對方疑慮後再找主管對齊。\n\n微調前　暫緩觀望\n混語詞　proposal（提案）\n意譯　這個提案先放一放，等老闆買單再推動；現在直接硬攻可能過頭了，而且對方的反饋其實有些保留。\n回覆　建議先考慮一下，等老闆買單後再做決定，這樣比較穩健。\n\n微調後　委婉反對\n混語詞　proposal（提案）、hold（暫停延後）、buy-in（主導共識）、push（強推催促）、over（過時不及早）、feedback（回饋意見）、reserve（保留權限）\n意譯　這項提案先延後，等主管共識後再強催；目前硬推出太晚且對方回饋不願接受。\n回覆　了解，那我們先把這塊重點收斂到可談范围内，改用規格較低的草稿向高階部門報價。"
  ],
  [
    "三階段設計",
    "〔從第一列往下指〕這組從原模型重來，沒有沿用剛才答對十一題的模型。第一輪讀科技和產品，第二輪加入商務等文本，也複習十二篇科技文本。兩輪都混入通用文本。CPT 直接用接下來的原文當答案，不必逐句標立場。\n\n第三輪才用原來四十八筆標註對話做 SFT。每個階段都測同一批三十篇晶晶體文本和十二道立場題。另外二十篇通用文本只用來追蹤一般文本的預測表現。\n\n先暫停在這裡。下一頁借另一組單輪實驗解釋困惑度，之後再回到這張表的三個階段。\n\n來源　jingjing_cpt_lab/run_continual_pipeline.py、results/continual_3stage_results.json。\n\n研究背景｜三階段訓練依 run_continual_pipeline.py 和 continual_3stage_results.json，未接續 P21 的模型。\nGururangan et al. (2020). Don’t Stop Pretraining: Adapt Language Models to Domains and Tasks. ACL. https://aclanthology.org/2020.acl-main.740/\nOuyang et al. (2022). Training language models to follow instructions with human feedback. NeurIPS. https://papers.nips.cc/paper_files/paper/2022/file/b1efde53be364a73914f58805a001731-Paper-Conference.pdf"
  ],
  [
    "單輪 CPT 與困惑度",
    "〔念到 executive 先停〕各位會接什麼？原文是 summary。即使還有其他合理接法，這個指標只看模型給原文接法多少機率。\n\n同一套切詞方式、同一批文本，每一步都給正確前文，記錄下一個實際詞元的機率。把機率取幾何平均，再取倒數。若平均是十分之一，倒數就是十。這只是一個算例，沒有單獨量到 summary 的機率。\n\n表格第一篇的 59.57 到 28.51 是整篇的結果。三十篇合計按預測詞元數加權，先平均負對數概似再取指數。34.95 是獨立的單輪 CPT 結果。算這個分數時，模型根本不必選立場。\n\n現在回到三階段，看看兩項指標會不會一起進步。\n\n量測程式　jingjing_cpt_lab/eval_cpt_before_after.py。數據　results/cpt_eval_comparison.json。"
  ],
  [
    "三階段結果",
    "〔先看困惑度，再看答對題數〕兩輪 CPT 後，困惑度從 62.84 降到 37.56，立場卻從九題、六題掉到五題。只靠預測下一個詞元，並沒有練習如何在五個標籤中做選擇。單看總分，無法判定每道題的錯因。\n\n接回標註對話後，從五題回到十題，困惑度又升到 56.38。單獨做 SFT 是十一題，這裡是十題。只差一道，不能用這十二題判定哪一條路普遍更好。\n\n如果研究的是續寫自然度，就得讓人讀實際輸出。下一頁回到剛才單輪 CPT 的模型，請大家投票。\n\n來源　jingjing_cpt_lab/results/continual_3stage_results.json。"
  ],
  [
    "單輪續寫投票",
    "〔先不要按下一步〕程式的功能大致跑通，還有兩種特殊情況沒處理。工程師建議先補測試。哪個接法比較像同事？選 A 的請舉手，選 B 的呢？\n\n〔停五秒，按一下揭曉〕A 是原模型，後面還附了一段加減乘除的程式碼。B 經過單輪 CPT。「放進 production」就是放到正式環境。第一句接得順，第二句開始，你會從哪裡刪？\n\n〔指「這份資料表」〕前文沒有交代資料表，也不知道它和那兩個例外狀況有沒有關係。這只是單一案例，並沒有統計大家的偏好。\n\n如果請你和工程師一起設計這套工具，要在哪個階段處理這種問題？\n\n來源　CPT-P01，jingjing_cpt_lab/results/cpt_eval_comparison.json。"
  ],
  [
    "語言學家的角色",
    "「這份」暗示談話雙方知道指的是什麼。這兩個字就能帶我們走過四個決策。\n\n第一，跟使用者約定，工作訊息可以建議下一步，不能擅自補寫已發生的事。第二，語料要保留前後文，讓人標出「這份」指什麼。第三，和工程師決定模型能看到哪些對話，線索不足時可以追問。第四，分別評口吻和依據，拿錯例補強，再換新題重測。這些是開發建議。\n\n還記得那道改錯的考題嗎？既然自然和有根據可以拆開，行動和態度呢？"
  ],
  [
    "拆開行動與態度",
    "〔先問〕你今天會把提案送出去嗎？〔再問〕那你敢跟主管說，這位同事反對整份提案嗎？\n\n「先」和「再」交代行動順序。「現在硬上太 over」表示說話者覺得時機不對。「對方的」則指出有保留的是對方。這三個觀察可以同時成立。\n\n請兩位標註者各自填兩欄、引用依據。行動要看出先暫緩，態度要認對是誰、有多保留。證據不足就記下來。畫面是假設作答，分欄後能看到它判對行動，卻把對方的保留說成同事反對。舊成績不變。\n\n訓練時另造一對例句，把「對方有點保留」換成「我有點保留」，行動維持不變，只改態度的持有人。原題繼續留作測試。這就是語言學的分析怎麼改變 AI 學到的答案。\n\n原題　jingjing_sft_lab/dataset/val_frozen.jsonl，JJ-VA-001。"
  ],
  [
    "結語",
    "回到第一則訊息。收到它，我會先把提案放下。但要我告訴老闆「這位同事反對提案」，我會再等一等。今天要「先 hold 住」的，還有我們自己的判斷。\n\n從整理錄音、找例句到訓練模型，AI 讓我們能處理更多材料。可是這次實驗裡，預測用詞最準的那一輪，恰好也是立場答對最少的一輪。要知道模型究竟懂了什麼，我們還得回頭檢查自己問了什麼。\n\n晶晶體是今天的共同例子。換到一個只有幾段授權錄音的語言社群，我會請 AI 找出相同說法，邀請當地的說話者一起聽。這句話誰對誰說？換個場合還成立嗎？有沒有一句話，剛好推翻我們原來的解釋？\n\nAI 擴大能力，語言學深化理解。最後，請各位想一句話。在你熟悉的語言裡，哪一句話換個人說，意思就變了？\n\n〔停五秒〕如果你已經想到一句，或許那就是下一個值得研究的問題。謝謝大家。"
  ]
]
