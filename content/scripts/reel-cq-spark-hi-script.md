# Reel · AWS Data · Spark architecture (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English ("S three", "D P U" spelled for the voice). Voice style C. Diagram style, AWS light theme. Own words only.

---

## 1. Hook
[curious] आपके Glue job में दस workers हैं। लेकिन आपका Python code तो एक ही machine पर चलता है। फिर ये एक line, df dot groupBy city, dot sum, दस machines पर एक साथ कैसे चल जाती है? [thoughtful] इसका जवाब है Spark का architecture। चलो, एक query को शुरू से आख़िर तक follow करते हैं।

## 2. Driver
सबसे पहले driver। आपका code यहीं चलता है। लेकिन driver, data को छूता तक नहीं। उसका काम है plan बनाना, और बाकी machines को काम बाँटना। जैसे एक restaurant का head chef, जो ख़ुद खाना नहीं बनाता, बस orders बाँटता है।

## 3. Lazy plan
[excited] और मज़े की बात: read, filter, groupBy, ये lines लिखते वक़्त कुछ भी नहीं चलता। Spark बस एक plan लिखता जाता है। काम तभी शुरू होता है, जब आप कोई action बुलाते हो, जैसे write या count। इसे कहते हैं lazy evaluation। इससे Spark पूरा plan देखकर, उसे optimize कर पाता है।

## 4. Stages and shuffle
अब ये plan, stages में टूटता है। Read और filter, हर machine अपने हिस्से के data पर ख़ुद कर लेती है। लेकिन groupBy city के लिए, Pune की सारी rows एक जगह चाहिए। तो data machines के बीच network पर move होता है। इसे कहते हैं shuffle। जहाँ भी shuffle आता है, वहाँ नया stage शुरू होता है।

## 5. Partitions and tasks
Data छोटे टुकड़ों में बँटा होता है, जिन्हें partitions कहते हैं। हर partition के लिए एक task। सौ partitions, मतलब सौ tasks। और ये tasks चलते हैं executors पर। हर executor के पास कुछ cores होते हैं, और हर core एक बार में एक task चलाता है। इसलिए दस machines, सैकड़ों tasks साथ-साथ निपटा देती हैं।

## 6. Executors and Glue
Executors ही असली मज़दूर हैं। वो S three से data पढ़ते हैं, काम करते हैं, और result driver को वापस भेजते हैं। Glue में आप जो workers या D P U चुनते हो, वो असल में यही executors हैं। और Spark UI खोलो, तो यही stages और tasks वहाँ दिखते हैं। याद रखो: driver plan बनाता है, shuffle पर stage टूटता है, हर partition एक task, और executors काम करते हैं।

## 7. Call to action
[curious] लेकिन सोचो, अगर एक partition, बाकी सबसे पचास गुना बड़ा हो जाए तो? बाकी executors खाली बैठेंगे, और job घंटों चलेगा। वो अगली reel में। आपने कभी Spark UI में कोई अटका हुआ task देखा है? Comment में बताइए, और Follow करें।
