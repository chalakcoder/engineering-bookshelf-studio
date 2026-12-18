# Reel · AWS Data · Iceberg schema evolution (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English ("I D", "S Q L" spelled for the voice). Voice style C. Diagram style, ice theme (same as the other Iceberg reels; Iceberg series part 4). Own words only.

---

## 1. Hook
[curious] Monday सुबह, revenue dashboard खोला। तीन साल का data, और revenue column, पूरा ख़ाली। Null, null, null। Data delete नहीं हुआ था। [thoughtful] बस weekend पर किसी ने, एक column का नाम बदल दिया था। amount से order amount। एक नाम बदलने से, तीन साल का data कैसे ग़ायब हो गया?

## 2. Why plain tables break
Normal Athena table में, Parquet files से columns, नाम से मिलाए जाते हैं। पुरानी files के अंदर, column का नाम अभी भी amount लिखा है। अब table order amount ढूँढती है, file में मिलता नहीं, तो जवाब आता है null। और CSV में तो columns, position से मिलते हैं। Order बदला, तो values ग़लत column में चली जाती हैं, और कोई error भी नहीं आता।

## 3. Iceberg's trick
[excited] Iceberg में हर column की, एक पक्की I D होती है। जैसे amount की I D तीन। ये I D metadata में भी है, और हर data file के अंदर भी। नाम सिर्फ़ एक label है। Rename करो, तो बस metadata में label बदलता है, I D तीन ही रहती है। Query I D से data ढूँढती है, तो तीन साल का पुराना data, नए नाम के नीचे, वैसे का वैसा दिखता है।

## 4. What is safe
तो Iceberg में ये सब safe है। नया column जोड़ो: पुरानी files rewrite नहीं होतीं, पुरानी rows में बस null। Column हटाओ: उसकी I D retire हो जाती है, दोबारा कभी use नहीं होती। इसलिए उसी नाम से नया column बनाओ, तो पुराना data ज़िंदा नहीं होता। Rename, reorder, और type बड़ा करना, जैसे int से bigint। सब सिर्फ़ metadata का बदलाव। एक नया metadata version, और काम पल भर में।

## 5. How to do it
Athena में, ALTER TABLE orders, ADD COLUMNS, discount। या CHANGE COLUMN, amount को order amount। Glue job में Spark से, RENAME COLUMN। Glue Data Catalog हर schema version याद रखता है। और time travel से पुराना snapshot पढ़ो, तो उसी वक़्त का schema इस्तेमाल होता है।

## 6. The catch
[serious] लेकिन दो बातें। पहली, type छोटा नहीं कर सकते, जैसे bigint से int, या string से number। उसके लिए नया column बनाओ, और data भर दो। दूसरी, table तो rename संभाल लेती है, लेकिन जो dashboards और queries, पुराना नाम इस्तेमाल करते हैं, वो टूटेंगे। तो पहले नया नाम जोड़ो, या view बनाओ, फिर धीरे-धीरे पुराना हटाओ।

## 7. Call to action
[curious] याद रखो: column का नाम सिर्फ़ label है, उसकी पहचान उसकी I D है। आपके pipeline में आख़िरी बार, किस schema change ने कुछ तोड़ा था? Comment में बताइए। और Follow करें।
