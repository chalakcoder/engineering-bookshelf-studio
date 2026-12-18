# DDIA Chapter 1 — Hinglish narration

---

## 1. Hook (title)
[[title]]हर database, हर pipeline, हर cloud bill जो आपने कभी देखा है, वो एक trade-off का नतीजा है। [[noPerfect]]कोई perfect data architecture नहीं होता, बस choices होती हैं जो किसी situation में बेहतर या बदतर fit होती हैं। [[book]]Designing Data-Intensive Applications का chapter one आपको इन choices पर बात करने की vocabulary देता है। [[walk]]चलिए, इसे visually समझते हैं।

## 2. The four trade-offs
पूरा chapter चार balancing acts पर टिका है। [[a]]Operational versus analytical systems। [[b]]Software खुद चलाना, या cloud से किराए पर लेना। [[c]]एक machine, या कई machines। [[d]]और business data के साथ क्या करना चाहता है, बनाम उन लोगों के rights जिनके बारे में वो data है। हम इन्हें एक-एक करके देखेंगे।

## 3. OLTP vs OLAP
[[table]]सोचिए एक sales table है, जिसमें millions of rows हैं। एक app पूछता है, [[ask1]]order 8812 दिखाओ। [[oneRow]]ये अपनी key से सिर्फ़ एक row को छूता है, और milliseconds में जवाब आ जाता है। [[oltp]]ये online transaction processing है, यानी OLTP, और ये हर second हज़ारों बार होता है। [[ask2]]अब एक analyst पूछता है, पिछले महीने हर store का revenue कितना था? [[sweep]]ये query millions of rows से होकर गुज़रती है, [[cols]]लेकिन सिर्फ़ दो columns पढ़ती है, [[perStore]]और हर store के लिए एक number लौटाती है। [[olap]]ये analytical processing है, OLAP। [[same]]Data वही, लेकिन काम का shape बिल्कुल अलग।

## 4. Why a separate warehouse
[[q]]तो दोनों काम एक ही database पर क्यों न चलाएँ? चार वजहें हैं। [[r1]]Data कई अलग-अलग systems में बिखरा होता है, तो उसे एक जगह join नहीं कर सकते। [[r2]]जो layouts transactions के लिए अच्छे हैं, वो analytics के लिए खराब हैं। [[r3]]एक भारी analytical scan असली customers को slow कर देगा। [[r4]]और production databases अक्सर ऐसे networks पर होते हैं जहाँ analysts को जाने की इजाज़त नहीं। [[wh]]इसका जवाब है data warehouse, सब कुछ की एक read-only copy, analysis के लिए बनी, [[etl]]और ETL नाम के process से भरी जाती है।

## 5. Lakes, ETL and ELT
[[lake]]Data scientists को अक्सर साफ़-सुथरी tables नहीं, raw material चाहिए, जैसे logs, images, JSON, sensor data। [[lakeDef]]ये रहता है data lake में, जो बस सस्ते object storage में रखी files हैं, बिना किसी schema के। [[etl]]ETL में data पहले extract होता है, फिर transform, फिर warehouse में load। [[elt]]ELT में raw data पहले load होता है और warehouse के अंदर transform होता है, ज़्यादातर modern cloud warehouses ऐसे ही use होते हैं। [[reverse]]और जब results वापस product में जाते हैं, जैसे कोई recommendation model, तो उसे reverse ETL कहते हैं।

## 6. Source of truth vs derived data
एक idea है जिस पर पूरी किताब टिकी है। [[sor]]System of record वो जगह है जहाँ data सबसे पहले लिखा जाता है। उसमें हर fact ठीक एक बार होता है, [[wins]]और अगर कुछ भी उससे mismatch करे, तो system of record ही जीतता है। [[derived]]उससे बनी हर चीज़ derived data है, जैसे caches, search indexes, materialised views, warehouse tables, यहाँ तक कि machine learning models भी। [[test]]Test सीधा है। अगर ये खो जाए, तो क्या आप इसे दोबारा बना सकते हैं? [[cache]]Cache खो जाए, तो वो खुद भर जाता है। [[lostSor]]System of record खो जाए, तो data गया। [[usage]]ध्यान दीजिए, tool क्या है ये नहीं, बल्कि आप उसे कैसे use करते हैं, ये तय करता है कि वो कौन सा है।

## 7. Cloud vs self-hosting
[[intro]]अगला सवाल, build करें या buy। अक्सर फ़ैसला आपके load के shape से होता है। [[peak]]अगर machines आपकी अपनी हैं, तो दिन के सबसे busy moment के लिए काफ़ी machines खरीदनी पड़ेंगी। [[steady]]जब load steady हो, तो वो machines busy रहती हैं और owning सस्ता पड़ता है, खासकर अगर आपकी team उन्हें चलाना पहले से जानती है। [[spiky]]जब load spiky हो, जैसा analytics में अक्सर होता है, तो ज़्यादातर hardware खाली पड़ा रहता है, और cloud में सिर्फ़ इस्तेमाल का pay करना जीतता है। [[control]]Cloud की कीमत है control। आप उसके bugs fix नहीं कर सकते, उसके अंदर देख नहीं सकते, और lock-in से बच नहीं सकते।

## 8. Storage and compute separation
[[intro]]Cloud native systems architecture को भी बदल देते हैं। [[coupled]]Traditionally, हर server में processor और disk दोनों होते हैं, [[dies]]तो अगर server मर गया, तो उसका data भी साथ गया। [[split]]Cloud native databases इन दोनों को अलग कर देते हैं। [[s3]]Durable data S3 जैसे object storage में रहता है, कई machines पर फैला हुआ, और compute nodes disposable बन जाते हैं। [[kill]]एक compute node को kill करो, तो दूसरा बस वही data पढ़ लेता है। [[net]]Trade-off ये है कि अब हर cold read network पार करके जाता है।

## 9. One machine vs many
[[why]]System को distribute करना ही क्यों? [[reasons]]क्योंकि users अलग-अलग devices पर हैं, क्योंकि hardware failures झेलने हैं, एक machine से ज़्यादा load handle करना है, servers को users के पास रखना है, data residency laws follow करने हैं, और कुछ और वजहें भी। [[cost]]लेकिन distribution की एक कीमत है। सबसे खतरनाक वाली ये है। [[send]]आप एक request भेजते हैं और कोई reply नहीं आता। [[f1]]हो सकता है request ही खो गई हो। [[f2]]हो सकता है server बीच में crash हो गया हो। [[f3]]हो सकता है काम हो गया हो और सिर्फ़ reply खो गया हो। [[same]]बाहर से तीनों बिल्कुल एक जैसे दिखते हैं, एक timeout। [[retry]]आँख बंद करके retry करो, तो शायद customer से दो बार पैसे कट जाएँ। [[advice]]इसलिए chapter की सलाह साफ़ है। आज की machines बहुत बड़ी हैं, तो एक node पर ही रहिए, जब तक कोई असली वजह आपको मजबूर न करे।

## 10. Law and society
[[people]]आखिर में, data लोगों के बारे में होता है। [[gdpr]]GDPR जैसे privacy laws लोगों को अपना data erase करवाने का हक देते हैं। [[log]]लेकिन बहुत से systems append-only logs पर बने होते हैं, [[spread]]और किसी इंसान का data caches, warehouses और model training sets में फैल जाता है। [[hard]]एक इंसान को हर जगह से delete करना सच में मुश्किल है। [[iceberg]]और storage का bill तो बस iceberg का tip है। [[below]]सतह के नीचे हैं breach liability, fines, forced disclosure, और आपके data में मौजूद लोगों के लिए असली risks। [[less]]अक्सर सबसे अच्छा फ़ैसला यही होता है कि data कम collect करें।

## 11. Recap
तो, चार trade-offs। [[r1]]Transactional और analytical काम को अलग रखिए। [[r2]]Cloud या self-hosting अपने load और अपनी team के हिसाब से चुनिए। [[r3]]एक machine पर रहिए, जब तक distribute करने को मजबूर न हों। [[r4]]और सिर्फ़ उतना data collect कीजिए जितना सच में ज़रूरी है। [[next]]अगले chapter में हम सीखेंगे कि कैसे मापें कि कोई system fast, reliable और scalable है या नहीं। [[thanks]]देखने के लिए शुक्रिया।
