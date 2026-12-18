# Reel · AWS Data · Spark shuffle and broadcast join (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English ("G B", "M B", "A Q E" spelled for the voice). Voice style C. Diagram style, Spark notebook theme (same as the Spark architecture, data skew and GC reels). Own words only.

---

## 1. Hook
[curious] Glue job में एक simple join था। Orders table, पचास करोड़ rows। और stores table, सिर्फ़ पाँच सौ rows। फिर भी job चालीस मिनट चला। Spark UI खोला, तो एक stage में लिखा था: shuffle write, तीन सौ G B। [thoughtful] पाँच सौ rows की छोटी सी table के लिए, तीन सौ G B data network पर क्यों घूम रहा था?

## 2. Why a join needs a shuffle
Join के लिए, एक जैसी key वाली rows एक ही machine पर होनी चाहिए। लेकिन data executors में files के हिसाब से बँटा होता है, key के हिसाब से नहीं। Store नंबर सात के orders, हर executor पर थोड़े-थोड़े हैं। तो Spark shuffle करता है। हर executor अपनी rows को key के हिसाब से buckets में बाँटता है, disk पर लिखता है, और फिर हर executor, बाक़ी सब से अपना bucket network पर खींचता है।

## 3. Why shuffle is expensive
[serious] Shuffle Spark का सबसे महँगा काम है। Disk पर लिखना, network पर भेजना, फिर disk से पढ़ना। और यहाँ दोनों tables shuffle हुईं, बड़ी वाली भी। पूरे पचास करोड़ orders सिर्फ़ इसलिए हिले, ताकि पाँच सौ stores से मिल सकें। Spark UI में ये Exchange नाम से दिखता है, और plan में Sort Merge Join।

## 4. Broadcast join
[excited] अब तरकीब। अगर एक table छोटी है, तो बड़ी table को हिलाओ ही मत। छोटी table की पूरी copy, हर executor पर भेज दो। इसे कहते हैं broadcast join। अब हर executor अपने orders को, वहीं बैठे-बैठे, stores से join कर लेता है। कोई shuffle नहीं। तीन सौ G B की जगह, बस पाँच सौ rows की कुछ copies। और वही job, चालीस मिनट से छह मिनट।

## 5. How to get it
ये कैसे मिलेगा? Spark ख़ुद broadcast करता है, अगर छोटी table दस M B से छोटी हो। ये limit, auto broadcast join threshold से बदल सकते हो। या code में साफ़ बोल दो: broadcast, stores। और A Q E चालू हो, तो Spark filter के बाद असली size देखकर, बीच में भी broadcast पर switch कर लेता है। पक्का करने के लिए plan देखो: Broadcast Hash Join लिखा होना चाहिए।

## 6. The catch
लेकिन ध्यान रहे। Broadcast से पहले, पूरी table driver पर आती है, और फिर हर executor की memory में बैठती है। बड़ी table broadcast की, तो out of memory, या लंबा G C। तो broadcast सिर्फ़ छोटी tables के लिए, कुछ दसियों M B तक। और बाक़ी shuffles, जैसे group by या distinct, उनसे पहले filter करो, और सिर्फ़ ज़रूरी columns रखो। जितना कम data, उतना छोटा shuffle।

## 7. Call to action
[curious] याद रखो: छोटी table के लिए, बड़ी table को कभी मत हिलाओ। आपके job का सबसे बड़ा shuffle कौन सा है? Comment में बताइए। और Follow करें।
