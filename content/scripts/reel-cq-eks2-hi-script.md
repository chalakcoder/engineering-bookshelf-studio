# Reel · AWS EKS part 2 · What happens on kubectl apply (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English ("E K S", "A P I", "I A M", "R B A C", "E C R", "I P" spelled for the voice). Voice style C. Harbour theme (EKS series). Own words only.

---

## 1. Hook
[curious] आपने terminal में लिखा: kubectl apply, और Enter दबाया। कुछ seconds बाद, आपके app की तीन copies चल रही थीं। [thoughtful] इन कुछ seconds में, अंदर एक relay race हुई। छह हिस्सों ने, एक के बाद एक, baton आगे बढ़ाया। चलो देखते हैं।

## 2. API server
पहला कदम: kubectl आपकी Y A M L को, E K S के A P I server पर भेजता है। A P I server तीन सवाल पूछता है। आप कौन हो? E K S में ये आपकी I A M पहचान से तय होता है। क्या आपको इजाज़त है? ये R B A C देखता है। और क्या Y A M L सही है? तीनों पास, तो ये record etcd में save हो जाता है। ध्यान दो, अभी तक कोई container नहीं बना। बस एक record।

## 3. Controllers
अब controllers की बारी। Deployment controller ने नया record देखा, और एक ReplicaSet बनाया। ReplicaSet controller ने देखा, तीन copies चाहिए, तो तीन pod records बना दिए। लेकिन इन pods के पास अभी कोई machine नहीं है। इनका status है pending।

## 4. Scheduler
अब scheduler आता है। वो pending pods देखता है, और हर node को परखता है। पहले छाँटता है: किस node पर, इस pod जितनी C P U और memory ख़ाली है? फिर बचे हुए nodes को score देता है, और सबसे अच्छा चुनता है। फिर बस लिख देता है: pod एक, node दो पर।

## 5. Kubelet
[excited] Node दो का kubelet देखता है, कि उसके नाम पर एक pod आया है। अब असली काम शुरू। Container runtime, E C R से image खींचता है। V P C C N I, pod को एक I P देता है। Container start होता है, और kubelet, A P I server को बताता है: running।

## 6. The big idea
सबसे दिलचस्प बात: इनमें से कोई, किसी को सीधे call नहीं करता। सब A P I server को, notice board की तरह देखते रहते हैं, और जो बदला, उस पर काम करते हैं। इसीलिए cluster ख़ुद को ठीक कर लेता है। एक pod delete करो, तो ReplicaSet देखता है, तीन में से दो, और पूरी relay फिर से चल जाती है।

## 7. Call to action
[curious] एक command, watchers की एक chain, और cluster उसे सच कर देता है। अगले part में: pods बार-बार नई I P के साथ आते हैं, तो traffic उन्हें ढूँढता कैसे है? Follow करें।
