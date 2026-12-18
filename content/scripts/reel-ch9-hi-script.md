# Reel · DDIA Chapter 9 · The zombie leader and the fencing token (Hinglish)

Vertical 1080×1920, ~65 s, voice: Shubham. Hindi in Devanagari, technical terms in English. Voice style C.

---

## 1. Hook
[dramatic] एक leader पंद्रह seconds के लिए freeze हो गया। जागा, और उसे लगा वो अब भी leader है। [curious] इसे कहते हैं zombie leader।

## 2. The lease
Leader के पास lock service से दस seconds का lease है। Write से पहले वो check करता है: lease valid है। Check pass... और ठीक उसी पल, GC pause।

## 3. The zombie
पंद्रह seconds तक कुछ नहीं। इस बीच lease expire हुआ, और node two नया leader बन गया। [dramatic] अब पुराना leader जागता है, और बेधड़क write कर देता है। Data corrupt!

## 4. Fencing token
इलाज है fencing token। Lock service हर lease के साथ एक बढ़ता number देती है। पुराने leader को मिला था thirty-three, नए को thirty-four। Storage thirty-four देख चुका है, तो thirty-three वाला write... [excited] reject!

## 5. Takeaway
Paused node को पता ही नहीं चलता कि वो रुका था। इसलिए check storage खुद करे। यही है fencing।

## 6. Call to action
पूरा chapter, visuals के साथ, YouTube पर The Engineering Bookshelf पर है। Follow करें, अगले chapter के लिए।
