# Reel · Curiosity · Cartoon style · DDIA Chapter 2 · India vs Pak: why the live stream doesn't crash (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English. Voice style C. Cartoon visual style. Framed as how big live-streaming systems typically work, no specific app.

---

## 1. Hook
[excited] India vs Pakistan, last over। करोड़ों लोग एक साथ phone पर match देख रहे हैं। [curious] पड़ोसी, office वाला दोस्त, गाँव में चाचा, सब एक ही second में play दबाते हैं। फिर भी stream crash क्यों नहीं होती?

## 2. The problem
अगर पूरा video एक ही server से आता, तो वो server एक second में बैठ जाता। एक server, करोड़ों requests। [thoughtful] इसे load spike कहते हैं, और ये सबसे बड़ा spike है।

## 3. Bring video closer
[excited] तो पहला trick: video को आपके पास ले आओ। Match की copies देश भर के हज़ारों छोटे servers पर रखी जाती हैं, Delhi, Mumbai, Patna, हर शहर के पास। इसे CDN कहते हैं। आप अपने सबसे नज़दीकी server से match देखते हो।

## 4. Scale out
दूसरा trick: एक बड़ा server नहीं, सैकड़ों छोटे servers जोड़ो। इसे scale out कहते हैं। Load सब में बँट जाता है, और एक server थक जाए तो बाकी संभाल लेते हैं।

## 5. Be ready before the toss
[thoughtful] और सबसे smart बात: match का time पहले से पता है। तो engineers toss से पहले ही extra servers चालू कर देते हैं। Traffic का wait नहीं, पहले से तैयार। और फिर भी भीड़ ज़्यादा हो, तो video quality थोड़ी कम, पर match रुकता नहीं।

## 6. Takeaway
[thoughtful] DDIA का chapter two यही सिखाता है: पहले अपना load समझो, कितने लोग, कब, कितना। फिर scale out करो, data को users के पास रखो, और जाने हुए spike के लिए पहले से तैयार रहो।

## 7. Call to action
[curious] आपने आख़िरी बार कौन सा match live देखा था? Comment में बताइए। पूरा chapter, visuals के साथ, YouTube पर The Engineering Bookshelf पर है। Follow करें, ऐसे और सवालों के लिए।
