# Reel · AWS Networking #8 · Route 53 routing policies (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English. Voice style C. Cartoon style with a new cast. Own words only.

---

## 1. Hook
[curious] आप एक pizza chain का एक ही number dial करते हो, और call अपने आप सबसे पास वाले outlet पर लगती है। [thoughtful] App का नाम type करने पर भी यही होता है। Mumbai वाला Mumbai के server पर, Delhi वाला Delhi के। ये फ़ैसला कौन करता है? Route 53।

## 2. DNS is the phone book
पहले basics। Computer नाम नहीं समझता, सिर्फ़ IP address। DNS, दुनिया की phone book है: नाम दो, number लो। Route 53, AWS की DNS service है। पर ये सिर्फ़ phone book नहीं, एक smart operator है, जो routing policy के हिसाब से number देता है।

## 3. Latency and geolocation
[excited] Latency routing: जिस region से आपको सबसे तेज़ जवाब मिलेगा, वहीं भेजो। Geolocation routing: user किस देश से है, उसी हिसाब से, जैसे Indian users को Indian prices वाला server, और data देश के अंदर।

## 4. Weighted routing
नया version launch करना है, पर डर है कहीं गड़बड़ ना हो? Weighted routing: नब्बे percent लोग पुराने version पर, दस percent नए पर। सब ठीक रहा, तो धीरे-धीरे weight बढ़ाओ। बिना किसी को बताए, असली users पर test।

## 5. Failover with health checks
[thoughtful] और सबसे ज़रूरी: failover routing। Route 53 हर कुछ seconds में primary server की health check करता है। Primary region गिरा, तो वो अपने आप सबको secondary region पर भेज देता है। Users को पता भी नहीं चलता।

## 6. Takeaway
[thoughtful] AWS Solutions Architect exam में: सबसे तेज़ region, तो latency। देश के हिसाब से, तो geolocation। थोड़ा-थोड़ा traffic बाँटना, तो weighted। Disaster में दूसरा region, तो failover, health checks के साथ। और AWS resources के लिए alias record।

## 7. Call to action
[curious] आपका पसंदीदा pizza outlet कौन सा है? Comment में बताइए। ये था AWS Networking series का आख़िरी part। पूरी series देखो, और Follow करें, ऐसे और AWS सवालों के लिए।
