# Reel · AWS Data · Garbage collector in Spark (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English ("G C", "J V M", "U D F" spelled for the voice). Voice style C. Diagram style, Spark notebook theme (same as the Spark architecture and data skew reels). Own words only.

---

## 1. Hook
[curious] Glue job धीमा चल रहा था। Spark UI खोला, एक task देखा। Duration चार मिनट। और उसके बगल में एक column, G C time: ढाई मिनट। [thoughtful] मतलब चार में से ढाई मिनट, Spark काम कर ही नहीं रहा था। वो सफ़ाई कर रहा था।

## 2. What GC is
हर executor एक J V M है, यानी उसकी अपनी memory। Spark जो भी row पढ़ता है, उसके लिए memory में छोटे-छोटे objects बनते हैं। Row process हो गई, तो वो objects बेकार। Garbage collector का काम है, इन बेकार objects को ढूँढना, और memory ख़ाली करना। ताकि नए data के लिए जगह बने।

## 3. Young and old, and the big pause
Memory के दो हिस्से समझो। नए objects young हिस्से में आते हैं। वहाँ की सफ़ाई छोटी और तेज़ होती है। लेकिन जो objects देर तक ज़िंदा रहते हैं, वो old हिस्से में चले जाते हैं। [serious] और जब old हिस्सा भर जाता है, तब full G C होता है। उस वक़्त executor के सारे tasks रुक जाते हैं। सब। इसे कहते हैं stop the world।

## 4. Why it gets bad
G C कब परेशान करता है? जब एक task के पास बहुत ज़्यादा data हो, जैसे skew वाला बड़ा partition। जब हम ज़रूरत से ज़्यादा data cache कर लेते हैं। जब RDD या Python U D F, लाखों छोटे objects बनाते हैं। और जब collect करके, सारा data driver पर खींच लेते हैं।

## 5. How to spot it
पहचान कैसे करें? Spark UI में Executors tab खोलो। अगर G C time, task time का दस प्रतिशत से ज़्यादा है, तो memory दबाव में है। और अगर logs में heartbeat timeout या executor lost दिखे, तो अक्सर वजह लंबा G C pause होता है। Executor इतनी देर रुका, कि driver ने उसे मरा हुआ मान लिया।

## 6. Fixes
[excited] अब इलाज। पहला, partitions बढ़ाओ, ताकि हर task के हिस्से कम data आए। दूसरा, RDD की जगह DataFrame, क्योंकि DataFrame data को compact binary format में रखता है, कम objects, कम सफ़ाई। तीसरा, जो cache अब नहीं चाहिए, उसे unpersist करो, और बड़ा data collect मत करो। और फिर भी memory कम पड़े, तो Glue में worker type बड़ा करो। G one X से G two X, यानी हर executor को दुगुनी memory।

## 7. Call to action
[curious] याद रखो: धीमा job हमेशा compute नहीं कर रहा होता। कभी-कभी वो बस सफ़ाई कर रहा होता है। आपके job में G C time कितना है? Comment में बताइए। और Follow करें।
