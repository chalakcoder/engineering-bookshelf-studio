# Reel · AWS Networking #4 · Application vs Network Load Balancer (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English. Voice style C. Cartoon style with a new cast. Own words only.

---

## 1. Hook
[curious] Railway station पर दो तरह के रास्ते होते हैं। एक enquiry counter, जो आपका ticket पढ़कर बताता है, कौन सा platform। और एक metro gate, जो कुछ नहीं पूछता, बस भीड़ को बिजली की तेज़ी से अंदर छोड़ता है। [thoughtful] AWS के load balancers भी यही दो तरह के हैं।

## 2. ALB reads every request
Application Load Balancer, यानी ALB, वो enquiry counter है। ये layer seven पर काम करता है, यानी HTTP request को पूरा पढ़ता है। URL में slash payments है, तो payment वाले servers। Slash menu है, तो menu वाले servers। Host name, headers, सब देखकर फ़ैसला।

## 3. One ALB, many apps
[excited] इसीलिए एक ही ALB, पूरे food app को संभाल सकता है: अलग-अलग microservices, अलग target groups, containers भी, Lambda भी। HTTPS का certificate भी यहीं लग जाता है। Websites और APIs के लिए ये default choice है।

## 4. NLB is the metro gate
Network Load Balancer, यानी NLB, metro gate है। ये layer four पर काम करता है, बस TCP और UDP packets देखता है, अंदर क्या लिखा है, नहीं पढ़ता। इसलिए बेहद तेज़: हर second लाखों requests, बहुत कम latency। और हर zone में इसका एक fixed IP होता है, जो आप अपने partners को दे सकते हो।

## 5. When to pick NLB
[thoughtful] तो NLB कब? Online gaming, जहाँ हर millisecond मायने रखता है। Video calls और UDP traffic। Stock trading जैसी चीज़ें। या जब किसी bank partner को सिर्फ़ fixed IP whitelist करना हो। बाक़ी web traffic के लिए, ALB।

## 6. Takeaway
[thoughtful] AWS Solutions Architect exam की चाबी: HTTP, paths, hosts, microservices, तो ALB, layer seven। TCP, UDP, extreme performance, static IP, तो NLB, layer four। सवाल में ये शब्द ढूँढो, जवाब मिल जाएगा।

## 7. Call to action
[curious] आपको कौन सा पसंद है, enquiry counter की लाइन या metro gate की भीड़? Comment में बताइए। ये था AWS Networking series का part four। अगले part में: दस VPCs को आपस में कैसे जोड़ें। Follow करें, ताकि छूटे नहीं।
