# Reel · AWS Data · How Lake Formation works (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English ("S three", "I A M" spelled for the voice). Voice style C. Diagram style, AWS light theme. Own words only.

---

## 1. Hook
[curious] नया data lake। आपने Lake Formation on किया, और analyst को सिर्फ़ sales table की permission दी। अगले दिन वही analyst, Athena में HR की salary वाली table भी आराम से पढ़ रहा है। Lake Formation ख़राब है? [thoughtful] नहीं। ये Lake Formation का सबसे मशहूर gotcha है। और इसे समझने के लिए पहले समझना होगा, कि Lake Formation असल में काम कैसे करता है।

## 2. Three layers
Data lake के तीन हिस्से हैं। S three में असली Parquet files। Glue Data Catalog में tables का हिसाब: कौन से columns, कौन सी files। और Lake Formation, जो तय करता है कि कौन क्या देखेगा। पहला कदम: S three की location को Lake Formation में register करना, एक role के साथ। अब उस data की चाबी, Lake Formation के पास है।

## 3. Grants
फिर permissions, बिलकुल database की तरह: sales table पर select, analyst role को। Table, column, या row level तक। और मज़े की बात: analyst को अब S three bucket की permission चाहिए ही नहीं। I A M में बस इतना चाहिए, कि वो Lake Formation और Glue Catalog से बात कर सके।

## 4. Credential vending
[excited] अब असली जादू। Analyst, Athena में query चलाता है। Athena, Lake Formation से पूछता है: क्या इस role को ये table दिखाऊँ? Lake Formation अपने grants check करता है, और हाँ होने पर कुछ ही मिनटों के लिए temporary credentials देता है, सिर्फ़ उसी table की S three location के लिए। इसे कहते हैं credential vending। और हर request, CloudTrail में log होती है।

## 5. The gotcha
[thoughtful] तो analyst salary कैसे पढ़ पाया? क्योंकि पुराने setups टूटें नहीं, इसलिए Lake Formation default में हर नई table पर एक special group को पूरा access दे देता है: I A M Allowed Principals। मतलब, जिसके पास I A M में permission है, उसे सब कुछ दिखेगा। और आपके Lake Formation वाले grants, बस सजावट बनकर रह जाते हैं।

## 6. Fix and takeaway
Fix आसान है। Settings में, new databases और tables के लिए use only I A M access control वाले दोनों checkbox हटाओ। और पुरानी tables से I A M Allowed Principals का access revoke करो। धीरे-धीरे migrate करना है, तो hybrid access mode भी है। याद रखो: location register करो, grants दो, default group हटाओ, और access CloudTrail में देखो।

## 7. Call to action
[curious] आपके साथ कभी हुआ है, कि Lake Formation में permission दी और फिर भी सबको सब दिख रहा था? Comment में बताइए। AWS data के ऐसे ही concepts के लिए Follow करें।
