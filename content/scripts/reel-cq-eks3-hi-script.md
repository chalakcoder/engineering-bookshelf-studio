# Reel · AWS EKS part 3 · How traffic finds a pod (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English ("I P", "V P C", "C N I", "D N S", "A L B", "N L B" spelled for the voice). Voice style C. Harbour theme (EKS series). Own words only.

---

## 1. Hook
[curious] Payment pod restart हुआ। पहले उसकी I P थी, दस शून्य तीन सत्ताईस। अब है, दस शून्य पाँच इक्यासी। Cart service अभी भी, पुराने पते पर call कर रही है, और errors आ रहे हैं। [thoughtful] जब pods बार-बार जगह बदलते हैं, तो traffic उन्हें ढूँढता कैसे है?

## 2. VPC CNI
पहले, pod को I P मिलती कहाँ से है? E K S में V P C C N I, हर pod को आपके V P C की असली I P देता है, subnet से। इसलिए pods आपस में, और बाक़ी A W S से, सीधे बात करते हैं। लेकिन ध्यान रहे: हर pod एक I P खाता है। Subnet छोटा हुआ, तो I P ख़त्म, और नए pods अटक जाते हैं। इसलिए E K S के लिए, बड़े subnets रखो।

## 3. Service
[excited] अब असली जवाब: Service। Service एक पक्का नाम और पक्की I P है, जैसे payment service। वो labels से, अपने pods पहचानती है। Pod मरा, नया आया, नई I P, कोई फ़र्क़ नहीं। Cart बस नाम से call करती है, D N S नाम को Service तक ले जाता है, और Service, किसी healthy pod तक।

## 4. Only ready pods
और healthy का मतलब? हर pod पर readiness check चलता है। जब तक pod तैयार नहीं, उसे traffic नहीं मिलता। Pod गिरा, तो वो list से अपने आप हट जाता है। आपको कुछ नहीं करना।

## 5. Traffic from outside
ये था cluster के अंदर का traffic। बाहर से, यानी users से? Service का type load balancer रखो, तो A W S एक N L B बना देता है। या Ingress लिखो, तो A W S Load Balancer Controller, एक A L B बनाता है। Slash cart, cart service पर। Slash pay, payment service पर। एक A L B, कई services।

## 6. Straight to the pod
और क्योंकि pods के पास असली V P C I P है, A L B traffic सीधे pod तक भेज सकता है, बीच में कोई extra hop नहीं। अंदर से: Service का नाम। बाहर से: A L B। Pods कितनी भी बार बदलें, रास्ता वही रहता है।

## 7. Call to action
[curious] याद रखो: pod की I P बदलती है, Service का नाम नहीं। अगले part में: रात आठ बजे traffic दस गुना हुआ, तो pods और machines, अपने आप कैसे बढ़ते हैं? Follow करें।
