# Reel · AWS Data · Reading the Spark UI (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English. Voice style C. Spark notebook theme. Own words only. Kept short to fit the remaining voice credits.

---

## 1. Hook
[curious] Glue job दो घंटे से चल रहा है। दो सौ में से एक सौ निन्यानवे tasks ख़त्म, एक अटका है। Spark UI खोला, और छह tabs। [thoughtful] देखें कहाँ? दो मिनट में सीखते हैं।

## 2. Jobs
Jobs tab: हर action, जैसे write या count, एक job बनाता है। यहाँ देखो, कौन सा job fail हुआ, और कौन सबसे लंबा चला। फिर उस पर click करो।

## 3. Stages
Stages tab: हर shuffle पर नया stage। सबसे धीमा stage खोलो। Shuffle read और write देखो, कितना data घूमा। और अगर disk spill दिखे, तो memory कम पड़ रही है।

## 4. Task summary
सबसे काम की चीज़: task summary। Median task दस सेकंड, और max task चालीस मिनट? यही skew है। एक partition, बाक़ी सबसे बहुत बड़ा।

## 5. SQL tab
SQL tab में पूरा plan, डिब्बों में। Join कौन सा हुआ: Broadcast Hash Join, या Sort Merge Join? और हर डिब्बे पर rows की गिनती। पता चलता है, data कहाँ फूला।

## 6. Executors
Executors tab: GC time अगर task time के दस प्रतिशत से ज़्यादा, तो memory पर दबाव। यहीं दिखता है, कौन सा executor मरा। और Environment tab: जो config आपने सोचा, वो सच में लगा या नहीं।

## 7. Call to action
[excited] याद रखो: Jobs बताता है कौन सा, Stages बताता है कहाँ, Summary बताता है क्यों। Glue में Spark UI, job settings से चालू करो। आप सबसे पहले कौन सा tab खोलते हो? Comment में बताइए। और Follow करें।
