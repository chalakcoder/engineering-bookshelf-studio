# Reel · DDIA Chapter 2 · Why the average lies: p99 (Hinglish)

Vertical 1080×1920, ~70 s, voice: Shubham. Hindi in Devanagari, technical terms in English.

---

## 1. Hook
आपका dashboard कहता है: average latency सिर्फ़ 100 milliseconds। सब ठीक लगता है। फिर भी users complain कर रहे हैं। क्यों?

## 2. Sort
क्योंकि average झूठ बोलता है। हर request का response time लो, और उन्हें sort करो। बीच वाला p50 है, यानी आधे users को इससे तेज़ जवाब मिलता है।

## 3. Tail
अब ऊपर जाओ। p99 का मतलब है, सौ में से एक request इससे भी slow है। यहाँ latency दो seconds तक जा सकती है। इसे tail latency कहते हैं।

## 4. Fan-out
और ये बहुत common है। अगर एक page सौ backend calls करता है, और हर call सिर्फ़ एक percent बार slow है, तो लगभग तिरसठ percent pages slow होंगे।

## 5. Rule of thumb
तो average मत देखो। p95 और p99 measure करो, और SLO उन्हीं पर लिखो। सबसे slow users अक्सर आपके सबसे valuable customers होते हैं।

## 6. Call to action
पूरा chapter, visuals के साथ, YouTube पर The Engineering Bookshelf पर है। Follow करें, अगले chapter के लिए।
