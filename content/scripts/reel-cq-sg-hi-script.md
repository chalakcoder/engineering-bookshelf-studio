# Reel · AWS Networking #3 · Security Group vs NACL (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English. Voice style C. Cartoon style with a new cast. Own words only.

---

## 1. Hook
[curious] Pune की एक housing society। Delivery boy पहले society के gate पर रुकता है, फिर flat के दरवाज़े पर। दो जगह check क्यों? [thoughtful] AWS में भी ठीक यही होता है, और exam में इसका सवाल लगभग पक्का आता है: Security Group और NACL।

## 2. Security Group is the flat's door
Security Group, आपके server का अपना दरवाज़ा है। इसमें सिर्फ़ allow rules होते हैं: जैसे, port four four three पर सबको आने दो, और SSH सिर्फ़ office के IP से। जो लिस्ट में नहीं, वो अंदर नहीं। और ये हर server पर अलग से लगता है।

## 3. Stateful: it remembers
[excited] इसकी सबसे बड़ी ख़ूबी: ये stateful है। यानी ये याद रखता है। अगर request अंदर आने दी, तो उसका जवाब बाहर जाने के लिए अलग rule नहीं चाहिए। जैसे flat वाले uncle को याद है कि pizza उन्होंने ही मँगाया था, तो लौटते delivery boy को रोकते नहीं।

## 4. NACL is the society gate
NACL, यानी Network ACL, पूरे subnet का gate है, यानी पूरी society का। इसमें allow भी और deny भी, दोनों rules होते हैं, number के हिसाब से, छोटे number वाला पहले। और ये stateless है: आते वक़्त भी check, जाते वक़्त भी check, कुछ याद नहीं रखता। इसलिए जवाब वाले traffic के लिए भी rule चाहिए, ephemeral ports वाला।

## 5. When to use which
[thoughtful] तो कब क्या? रोज़ का काम, Security Group से। पर अगर कोई एक IP बार-बार हमला कर रहा है, और उसे पूरे subnet से बाहर रखना है, तो NACL में deny rule। क्योंकि Security Group में deny होता ही नहीं।

## 6. Takeaway
[thoughtful] AWS Solutions Architect exam के लिए याद रखो: Security Group, server level पर, stateful, सिर्फ़ allow। NACL, subnet level पर, stateless, allow और deny, numbered rules। और traffic दोनों से गुज़रता है, पहले gate, फिर दरवाज़ा।

## 7. Call to action
[curious] आपकी society का guard कितना सख़्त है? Comment में बताइए। ये था AWS Networking series का part three। अगले part में: Application Load Balancer और Network Load Balancer में असली फ़र्क़। Follow करें, ताकि छूटे नहीं।
