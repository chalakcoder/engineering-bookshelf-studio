# Reel · DDIA Chapter 13 · The double-tap UPI payment: request IDs (Hinglish)

Vertical 1080×1920, ~70 s, voice: Shubham. Hindi in Devanagari, technical terms in English. Voice style C.

---

## 1. Hook
[dramatic] UPI पर आपने ग्यारह सौ रुपये भेजे, spinner घूमता रहा, और आपने फिर से Pay दबा दिया। अब बताइए, पैसा दो बार कटेगा?

## 2. TCP
[curious] कौन रोकेगा? TCP? वो सिर्फ़ एक connection के अंदर duplicate packets हटाता है। पर दूसरा tap एक नई request है, नए connection पर।

## 3. Transactions
और database transaction? [sighs] उसके लिए दूसरी request एक बिल्कुल नई, valid transaction है। Exactly-once stream processing भी इसे duplicate नहीं मानेगी।

## 4. Request ID
[excited] असली इलाज phone पर है। Pay दबाते ही app एक unique request ID बनाता है, और retry पर वही ID भेजता है। Database में उस column पर UNIQUE constraint है, तो दूसरा insert fail, और पैसा सिर्फ़ एक बार कटता है।

## 5. Rule of thumb
[thoughtful] यही end-to-end argument है। ID वहीं बनाओ जहाँ request शुरू होती है, और check वहाँ करो जहाँ data पहुँचता है।

## 6. Call to action
पूरा chapter, visuals के साथ, YouTube पर The Engineering Bookshelf पर है। Follow करें, अगले chapter के लिए।
