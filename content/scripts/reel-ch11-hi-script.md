# Reel · DDIA Chapter 11 · The shuffle: how equal keys meet (Hinglish)

Vertical 1080×1920, ~70 s, voice: Shubham. Hindi in Devanagari, technical terms in English. Voice style C.

---

## 1. Hook
[curious] सोचिए, करोड़ों UPI payments, सौ machines पर बिखरे हुए। आपको हर city का total चाहिए। पर Pune के records तो हर machine पर हैं! वो एक जगह मिलेंगे कैसे?

## 2. Split by hash
जवाब है shuffle। हर mapper अपना output reducers में बाँटता है, एक simple formula से: hash of key, mod reducers की गिनती।

## 3. Worked example
मान लो तीन reducers हैं। Hash of Pune, mod three, आया one। तो हर mapper, Pune का हर record, reducer one को ही भेजेगा। Delhi जाएगा reducer zero पर। [excited] Same key, same reducer, हर बार!

## 4. Merge sort
फिर हर reducer हर mapper से अपनी file लाता है, और उन्हें merge-sort करता है। अब सारे Pune records एक के बाद एक आते हैं। Total बस एक loop है।

## 5. Takeaway
[calm] जैसे post office में, same PIN code की चिट्ठियाँ एक ही थैले में जाती हैं। हर GROUP BY और हर JOIN इसी trick पर चलता है।

## 6. Call to action
पूरा chapter, visuals के साथ, YouTube पर The Engineering Bookshelf पर है। Follow करें, अगले chapter के लिए।
