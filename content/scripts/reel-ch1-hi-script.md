# Reel · DDIA Chapter 1 · OLTP vs OLAP (Hinglish)

Vertical 1080×1920, ~70 s, voice: Shubham. Hindi in Devanagari, technical terms in English.

---

## 1. Hook
एक ही database पर दो लोग query चलाते हैं। एक को जवाब milliseconds में मिलता है, और दूसरे की query पूरे system को slow कर देती है। ऐसा क्यों?

## 2. OLTP
पहला है आपका app। वो पूछता है: order 8812 दिखाओ। Database सीधा एक row पर जाता है, उसकी key से। इसे OLTP कहते हैं, और ये हर second हज़ारों बार होता है।

## 3. OLAP
दूसरा है एक analyst। वो पूछता है: पिछले महीने हर store का revenue कितना था? अब database को लाखों rows scan करनी पड़ती हैं, पर सिर्फ़ दो columns चाहिए। ये OLAP है।

## 4. Warehouse
दोनों को एक ही database पर चलाओगे, तो analyst की भारी query आपके customers को slow कर देगी। इसलिए data को ETL से एक अलग data warehouse में copy किया जाता है।

## 5. Rule of thumb
तो rule सीधा है। App के लिए OLTP database, और analytics के लिए warehouse। Data वही है, बस काम का shape बिल्कुल अलग है।

## 6. Call to action
पूरा chapter, visuals के साथ, YouTube पर The Engineering Bookshelf पर है। Follow करें, अगले chapter के लिए।
