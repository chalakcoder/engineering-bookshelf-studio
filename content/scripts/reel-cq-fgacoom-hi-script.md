# Reel · AWS Data · FGAC system driver out of memory (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English ("F G A C", "S three", "G two X" spelled for the voice). Voice style C. Spark notebook theme (pair with the Spark OOM reel). Own words only. Point 4 is framed as common causes, not official AWS behaviour.

---

## 1. Hook
[curious] Glue job आराम से चल रहा था। फिर Lake Formation का fine grained access, यानी F G A C चालू किया। और error आया: system driver, Java heap space। [thoughtful] ये system driver है क्या? और इसके logs, दिखते क्यों नहीं?

## 2. Two drivers
F G A C चालू होते ही, Glue पाँच के job में, दो drivers बनते हैं। User driver, जो आपका code चलाता है। लेकिन ये हल्का Spark है: S three नहीं पढ़ सकता, बस plan बनाता है। और system driver: पूरा Spark। वही S three पढ़ता है, row और column filters लगाता है, और executors माँगता है। दोनों के बीच, एक secure channel।

## 3. Workers split
Workers भी बँट जाते हैं। एक user driver, एक system driver, बाक़ी में से दस प्रतिशत, user executors के लिए, और बाक़ी सब, system executors। इसलिए कम से कम चार workers चाहिए। बीस workers हों, तो एक, एक, दो, और सोलह।

## 4. Why the system driver fills up
अब system driver क्यों भरता है? क्योंकि हर protected read की भारी planning, उसी पर है। सारी files की list, हर task का हिसाब, filters। लाखों छोटी files, partition filter के बिना query, या एक job में कई बड़ी tables, सब उसी एक driver पर बोझ बढ़ाते हैं। और मुश्किल ये, कि system driver के Spark logs, आपको पूरे दिखते ही नहीं।

## 5. Fixes
[excited] इलाज। Partition columns पर filter लगाओ, ताकि कम files list हों। छोटी files को compact करो। बड़े result पर collect मत करो। एक बड़े job को, छोटे jobs में तोड़ो। और worker type बड़ा करो, जैसे G two X, क्योंकि हर driver को पूरा एक worker मिलता है।

## 6. One more knob
और अगर user executors कम पड़ें, तो max executors ratio से, user और system का बँटवारा बदल सकते हो।

## 7. Call to action
[curious] याद रखो: F G A C में आपके job के, दो दिमाग़ हैं। एक गिरे, तो पहले देखो, कौन सा। आपने F G A C में, कौन सा error देखा है? Comment में बताइए। और Follow करें।
