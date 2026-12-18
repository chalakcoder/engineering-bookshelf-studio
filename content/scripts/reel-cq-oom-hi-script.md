# Reel · AWS Data · Spark out of memory (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English ("G C", "U D F", "G one X" spelled for the voice). Voice style C. Spark notebook theme (same as the GC, skew and shuffle reels). Own words only.

---

## 1. Hook
[curious] वही job, वही data। कल ठीक चला, आज error: Java heap space। Out of memory। [thoughtful] लेकिन सवाल ये है: memory किसकी ख़त्म हुई? Driver की, या किसी executor की?

## 2. Two kinds of memory
Spark में driver planner है, और executors मज़दूर। दोनों की memory अलग है। Error log ध्यान से पढ़ो, वो बताता है, कौन गिरा। Driver गिरा, तो पूरा job गया। Executor गिरा, तो उसके tasks retry होते हैं, और बार-बार गिरा, तो job fail।

## 3. Inside an executor
Executor की memory के हिस्से हैं। Execution, यानी join, sort, और shuffle का काम। Storage, यानी cache। और heap के बाहर, overhead, जहाँ Python workers रहते हैं। तीन अलग errors: Java heap space, यानी heap भरा। G C overhead limit, यानी सारा वक़्त सफ़ाई में। और container killed, यानी overhead ख़त्म, heap नहीं।

## 4. Driver OOM
Driver की memory कब भरती है? जब collect या to Pandas से, सारा data driver पर खींच लिया। जब बहुत बड़ी table broadcast की। या जब लाखों छोटी files की list, driver को बनानी पड़ी।

## 5. Executor OOM
Executor कब गिरता है? जब एक partition बहुत बड़ा है, जैसे skew। जब shuffle partitions बहुत कम हैं। जब ज़रूरत से ज़्यादा cache किया। या explode और Python U D F, memory फुला देते हैं।

## 6. Fixes
[excited] इलाज, वजह के हिसाब से। Collect मत करो, result S three पर लिखो। Broadcast की limit घटाओ। Shuffle partitions बढ़ाओ, और skew के लिए salting। जो cache नहीं चाहिए, unpersist करो। छोटी files को group करो। और आख़िर में, worker बड़ा करो, G one X से G two X।

## 7. Call to action
[curious] याद रखो: पहले error पढ़ो, वो बताता है, कौन सी memory ठीक करनी है। आपके job में आख़िरी OOM, कहाँ आया था? Comment में बताइए। और Follow करें।
