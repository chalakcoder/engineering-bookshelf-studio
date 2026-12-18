# Reel · AWS Data · Glue fine-grained access control (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English. Voice style C. Own words only.

---

## 1. Hook
[curious] Glue Data Catalog में एक Iceberg table है, employees। इसमें name, city, salary, सब कुछ है। HR team को पूरी table दिखती है, Pune की analytics team को सिर्फ़ Pune की rows, और data science team को salary का column दिखता ही नहीं। Table एक, नज़ारे तीन, ये होता कैसे है? [thoughtful] इसका जवाब है fine-grained access control, और AWS Glue के Spark jobs में इसका तरीक़ा बड़ा मज़ेदार है।

## 2. Why IAM is not enough
Iceberg table का data, S three में Parquet files में रखा है, और हर file में सारे columns और सारी rows होती हैं। IAM या bucket policy बस इतना बोल सकती है: ये file पढ़ सकते हो, या नहीं। Salary का column छोड़ कर पढ़ो, ये उसके बस का नहीं। इसलिए पहले लोग हर team के लिए data की अलग copy बनाते थे, और वो copies धीरे-धीरे पुरानी हो जाती थीं।

## 3. Lake Formation writes the rule once
Lake Formation में आप rule एक ही बार लिखते हो, table पर। Column permission: data science team को salary नहीं दिखेगी। Row filter: Pune वाली team को सिर्फ़ Pune की rows। और यही rule Athena, Redshift, EMR और Glue, सब जगह एक जैसा लागू होता है।

## 4. Why Spark is tricky
[thoughtful] पर Spark में एक दिक्कत है। Athena का engine पूरी तरह AWS का है, पर Spark के executors पर आपका अपना code चलता है। अगर executors के पास S three की चाबी हो, तो आपका code सीधे raw file पढ़ कर हर filter को bypass कर सकता है। इसलिए चाबी आपके code के हाथ में दी ही नहीं जा सकती।

## 5. Two spaces
[excited] तो Glue version five में job दो हिस्सों में बँट जाती है। User space में आपका code, बिना S three की चाबी के। System space में AWS का अपना driver और executors। System space, Lake Formation से पूछता है कि इस role को क्या दिखाना है, S three से file पढ़ता है, salary का column हटाता है, बाक़ी शहरों की rows हटाता है, और सिर्फ़ बचा हुआ data आपके code तक भेजता है। आपके joins और aggregations वैसे ही चलते रहते हैं।

## 6. Takeaway
[thoughtful] याद रखो: Glue version five या उससे नया, और job parameter में enable lakeformation fine grained access, true। फ़ायदा: एक policy हर engine में, data की कोई copy नहीं, और हर access CloudTrail में log। क़ीमत: system space के लिए कुछ extra workers लगते हैं।

## 7. Call to action
[curious] आपकी team, data lake पर access कैसे control करती है? Comment में बताइए। AWS के ऐसे ही और concepts के लिए Follow करें, ताकि कोई part छूटे नहीं।
