# Reel · DDIA Chapter 6 · Your comment vanished on refresh (Hinglish)

Vertical 1080×1920, ~65 s, voice: Shubham. Hindi in Devanagari, technical terms in English. Voice style C.

---

## 1. Hook
[curious] आपने Instagram पर comment post किया, page refresh किया... और comment गायब! Bug? नहीं।

## 2. Leader and follower
Database की कई copies होती हैं। सारे writes leader पर जाते हैं, और leader उन्हें followers को भेजता है। लेकिन asynchronously, इसलिए follower थोड़ा पीछे चलता है।

## 3. The vanishing comment
अब देखिए। आपका comment leader पर लिख गया। Refresh पर read गया follower पर, जो अभी दो second पीछे है। [dramatic] वहाँ comment है ही नहीं! इसे replication lag कहते हैं।

## 4. Read-your-writes
Fix का नाम है read-your-writes consistency। जो data user ख़ुद बदलता है, जैसे उसकी profile या उसके comments, वो leader से पढ़ो। या write के बाद एक minute तक, उस user के सारे reads leader पर भेजो।

## 5. Takeaway
तो याद रखिए: replica पीछे रह सकता है, लेकिन user को अपना लिखा हुआ हमेशा दिखना चाहिए।

## 6. Call to action
पूरा chapter, visuals के साथ, YouTube पर The Engineering Bookshelf पर है। Follow करें, ऐसे और explainers के लिए।
