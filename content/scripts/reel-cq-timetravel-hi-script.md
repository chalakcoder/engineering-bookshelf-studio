# Reel · AWS Data · Iceberg time travel and rollback (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English ("S three" spelled for the voice). Voice style C. Diagram style, same "ice" theme as the "How Iceberg works" reel (part 2 of the Iceberg series). Own words only.

---

## 1. Hook
[curious] रात के तीन बजे, एक cleanup job चला। उसे सिर्फ़ test orders delete करने थे। लेकिन filter ग़लत था, और कल के सारे असली orders भी गायब। सुबह dashboard पर revenue, zero। [thoughtful] Plain S three folder होता, तो backup ढूँढते रहो। Iceberg पर, एक query, और data वापस। कैसे?

## 2. Every commit is a snapshot
पिछली reel याद है? Iceberg में हर write एक नया snapshot बनाता है, और catalog का pointer नए snapshot पर चला जाता है। लेकिन पुराना snapshot मिटता नहीं। उसकी files, उसके manifests, सब वहीं हैं। Delete ने बस एक नया snapshot बनाया, जिसकी list में वो orders नहीं हैं। Data अभी भी S three में पड़ा है।

## 3. Time travel query
तो पहले देखो, गड़बड़ से पहले table कैसी थी। Athena में, select from orders, for timestamp as of, रात के दो बजकर पचपन मिनट। [excited] और आपको ठीक वही table दिखती है, जो delete से पाँच मिनट पहले थी। किसी ख़ास snapshot का number पता है? तो for version as of। Table की history भी query कर सकते हो, कौन सा snapshot कब बना, किस operation से।

## 4. Rollback
अब ठीक करो। Glue के Spark job में, rollback to snapshot procedure चलाओ, और delete से पहले वाले snapshot का number दो। Pointer बस पीछे चला जाता है। कोई data copy नहीं, कोई file दोबारा नहीं लिखी, और कुछ ही सेकंड में table पहले जैसी। Athena से करना हो, तो पुराने snapshot से गायब rows select करके, वापस insert कर दो।

## 5. The catch: snapshots cost storage
लेकिन एक बात। पुराने snapshots रखने का मतलब, पुरानी files भी रखना। हर दिन updates हों, तो storage बढ़ता जाता है। इसलिए snapshots को expire करना पड़ता है। Athena में vacuum command, by default पाँच दिन से पुराने snapshots हटाता है। या Glue Data Catalog में snapshot retention on कर दो, वो अपने आप करेगा। [serious] बस याद रहे, expire हुआ snapshot, उस पर time travel नहीं।

## 6. Where it helps
Time travel कहाँ काम आता है? ग़लत delete या update को undo करना। किसी बीते दिन की report को, उसी दिन के data पर दोबारा चलाना, audit के लिए। और machine learning में, model किस data पर train हुआ था, वो snapshot pin करके रखना।

## 7. Call to action
[curious] याद रखो: Iceberg में delete का मतलब, बस एक नया snapshot। पुराना तब तक ज़िंदा है, जब तक आप उसे expire न करो। आप अपनी tables पर कितने दिन के snapshots रखते हो? Comment में बताइए। और Follow करें।
