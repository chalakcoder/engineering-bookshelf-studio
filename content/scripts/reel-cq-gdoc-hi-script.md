# Reel · Curiosity · DDIA Chapter 6 · Two people, same Google Doc line: conflicts and OT/CRDTs (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English. Voice style C. Google Docs uses operational transformation (publicly documented); CRDTs are the other family.

---

## 1. Hook
[curious] College project, एक Google Doc. आप और आपकी दोस्त, दोनों एक ही line, एक ही second में edit कर रहे हैं। फिर भी document टूटता नहीं, और किसी का लिखा गायब नहीं होता। [thoughtful] ये होता कैसे है?

## 2. Everyone has a copy
राज़ ये है कि हर browser के पास document की अपनी copy है। आप टाइप करते हैं, तो बदलाव पहले आपकी copy में तुरंत होता है, server का इंतज़ार किए बिना। इसीलिए typing कभी lag नहीं करती।

## 3. The conflict
[dramatic] अब मान लो line है: Hello. आपने आख़िर में exclamation लगाया, position पाँच पर। आपकी दोस्त ने शुरुआत में Hi लिखा। अब आपका बदलाव उसकी copy में position पाँच पर लगे, तो exclamation शब्द के बीच घुस जाएगा। Text बिगड़ गया!

## 4. Transform the edit
[excited] इसलिए Google Docs हर बदलाव को सीधे नहीं लगाता, उसे transform करता है। सिस्टम समझता है कि पहले तीन characters जुड़ चुके हैं, तो आपका exclamation position पाँच से खिसककर आठ पर जाता है। दोनों copies में एक जैसा text: Hi Hello! इसे operational transformation कहते हैं।

## 5. Why not last write wins
सबसे आसान तरीका होता, last write wins, यानी जिसका बदलाव बाद में आया वो जीतेगा। पर तब किसी एक का typing चुपचाप गायब हो जाता। इसीलिए collaborative apps operational transformation या CRDTs जैसे तरीके use करते हैं, जो दोनों के बदलाव बचाते हैं।

## 6. Takeaway
[thoughtful] DDIA का chapter six इसे multi-leader replication कहता है: जब कई जगह एक साथ लिखा जा सकता है, तो conflicts होंगे ही। सवाल ये है कि आप उन्हें कैसे सुलझाते हो, बिना किसी का data खोए।

## 7. Call to action
[curious] आप group project में सबसे ज़्यादा कौन सा tool use करते हो? Comment में बताइए। पूरा chapter, visuals के साथ, YouTube पर The Engineering Bookshelf पर है। Follow करें, ऐसे और सवालों के लिए।
