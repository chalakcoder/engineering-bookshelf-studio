# Reel · AWS Data · Data skew (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English ("A Q E" spelled for the voice). Voice style C. Diagram style, Spark notebook theme (same as the Spark architecture reel). Own words only.

---

## 1. Hook
[curious] वही Glue job। कल पाँच मिनट में ख़त्म हुआ था। आज दो घंटे से चल रहा है, और data लगभग उतना ही है। Spark UI खोला, तो दो सौ में से एक सौ निन्यानवे tasks कब के done। बस एक task, अटका हुआ, चलता ही जा रहा है। [thoughtful] इसे कहते हैं data skew।

## 2. Why it happens
पिछली reel याद है? groupBy city पर shuffle होता है, और एक city की सारी rows, एक ही task में जाती हैं। अब मान लो, आज की sale में साठ प्रतिशत orders सिर्फ़ Pune से आए। तो Pune वाला task, बाकी सबसे दस गुना बड़ा। बाकी executors अपना काम ख़त्म करके, खाली बैठे इंतज़ार करते हैं। और job तभी ख़त्म होगा, जब सबसे धीमा task ख़त्म होगा।

## 3. The damage
और बात सिर्फ़ धीमेपन की नहीं है। उस एक task के पास, उसकी memory से कहीं ज़्यादा data है। Garbage collector बार-बार executor को रोकता है, data disk पर spill होता है, और आख़िर में out of memory, executor lost। Job retry करता है, और फिर उसी जगह फँसता है।

## 4. How to spot it
पहचानना आसान है। Spark UI में stage खोलो, और task duration देखो। Median दस second, लेकिन max बीस मिनट? या एक task का shuffle read, बाकियों से सौ गुना? यही skew है। और एक छुपा हुआ culprit भी: null keys। लाखों rows जिनकी city null है, वो सब भी एक ही task में जाती हैं।

## 5. Fix one, A Q E and broadcast
[excited] अब इलाज। पहला, A Q E, यानी adaptive query execution। Spark three में ये default on है, तो Glue three और उसके बाद। Join में कोई partition बहुत बड़ा दिखा, तो Spark उसे अपने आप छोटे टुकड़ों में बाँट देता है। दूसरा, broadcast join। अगर join की एक table छोटी है, तो उसकी copy हर executor को भेज दो। Shuffle ही नहीं होगा, तो skew भी नहीं।

## 6. Fix two, salting
लेकिन groupBy में A Q E मदद नहीं करता। तब आता है salting। Pune की key के साथ एक random number जोड़ो: Pune zero, Pune one, Pune nine तक। अब Pune का data दस tasks में बँट गया। पहले हर हिस्से का sum निकालो, फिर number हटाकर, आख़िरी sum। दो steps, लेकिन सब executors साथ काम करते हैं। और job फिर से पाँच मिनट का।

## 7. Call to action
[curious] याद रखो: job उतना ही तेज़, जितना उसका सबसे धीमा task। आपके data में सबसे बड़ी hot key कौन सी है? Comment में बताइए। और Follow करें।
