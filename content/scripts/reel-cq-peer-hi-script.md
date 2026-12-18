# Reel · AWS Networking #5 · VPC Peering vs Transit Gateway (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English. Voice style C. Cartoon style with a new cast. Own words only.

---

## 1. Hook
[curious] एक company, दस teams, और हर team का अपना VPC। Payments का अलग, HR का अलग, analytics का अलग। अब सबको आपस में बात करनी है। [thoughtful] तो क्या हर VPC से हर VPC तक, अलग सड़क बनाओगे?

## 2. VPC Peering is a private road
दो VPCs को जोड़ने का सबसे सीधा तरीक़ा है VPC Peering। ये दोनों के बीच एक private सड़क है, internet से नहीं गुज़रती, AWS के अंदर ही। बस एक शर्त: दोनों के address ranges, यानी CIDR, आपस में overlap नहीं होने चाहिए।

## 3. Peering is not transitive
[excited] अब असली twist। A से B की सड़क है, और B से C की सड़क है। तो क्या A, B से होकर C तक जा सकता है? नहीं! Peering transitive नहीं होती। हर जोड़ी के लिए अलग सड़क चाहिए। दस VPCs के लिए, पूरी पैंतालीस सड़कें, और हर सड़क की अपनी route table entries।

## 4. Transit Gateway is the central bus stand
[excited] इसीलिए आया Transit Gateway। शहर के बीच एक बड़ा bus stand। हर VPC, बस एक सड़क से bus stand तक जुड़ता है। अब कोई भी VPC, bus stand से होकर, किसी भी दूसरे तक पहुँच सकता है। दस VPCs, बस दस connections। और यहीं पर office का VPN और Direct Connect भी जुड़ जाते हैं।

## 5. Which to choose
[thoughtful] तो कब क्या? सिर्फ़ दो-तीन VPCs, तो peering, सस्ती और सीधी। दर्जनों VPCs, कई accounts, office networks भी, तो Transit Gateway। Hub and spoke, एक जगह से पूरा control।

## 6. Takeaway
[thoughtful] AWS Solutions Architect exam में याद रखो: VPC Peering, एक-एक जोड़ी, transitive नहीं, CIDR overlap नहीं। Transit Gateway, hub and spoke, transitive routing, हज़ारों VPCs और on-premises एक साथ।

## 7. Call to action
[curious] आपकी family के WhatsApp groups कितने हैं, और सबको जोड़ने वाला bus stand कौन है? Comment में बताइए। ये था AWS Networking series का part five। अगले part में: S3 तक पहुँचना, बिना internet पर निकले। Follow करें, ताकि छूटे नहीं।
