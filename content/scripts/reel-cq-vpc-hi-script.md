# Reel · AWS Networking #1 · VPC, subnets, route tables (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English. Voice style C. Cartoon style with a new cast. Own words only.

---

## 1. Hook
[curious] Kavya ने अपनी startup का app AWS पर डाला। पहला सवाल, जो हर कोई पूछता है: मेरे servers आख़िर रहते कहाँ हैं? और दुनिया भर के लाखों customers के बीच, मेरा data बाक़ियों से अलग कैसे रहता है? [thoughtful] जवाब है VPC।

## 2. VPC is your own plot
सोचो AWS का एक region, एक बहुत बड़ा tech park है। उसमें Kavya अपना एक प्लॉट लेती है, चारों तरफ़ दीवार, अपना address range, जैसे ten dot zero dot zero dot zero slash sixteen। यही है VPC, यानी Virtual Private Cloud। अंदर क्या आएगा, कौन आएगा, सब Kavya तय करती है।

## 3. Subnets are floors
[excited] अब इस building को floors में बाँटो। ये हैं subnets। Ground floor पर reception, जहाँ बाहर के लोग आ सकते हैं, यानी public subnet, वहाँ website के servers। ऊपर का locked floor, जहाँ सिर्फ़ staff, यानी private subnet, वहाँ database और payments। और हर subnet एक Availability Zone में रहता है, इसलिए दो zones में दो-दो subnets बनाओ।

## 4. Route tables are the signboards
पर packets को रास्ता कौन बताए? हर subnet के साथ एक route table होती है, बिल्कुल गलियारे के signboard जैसी। उस पर लिखा है: अंदर के address के लिए, अंदर ही जाओ। और public subnet के signboard पर एक extra लाइन: बाक़ी सब कुछ, यानी zero dot zero dot zero dot zero slash zero, मुख्य दरवाज़े की तरफ़, Internet Gateway।

## 5. What makes a subnet public
[thoughtful] यही असली राज़ है। Subnet public इसलिए नहीं कि उसका नाम public है। वो public है क्योंकि उसकी route table में Internet Gateway का रास्ता है। जिस subnet में ये रास्ता नहीं, वो private। इसलिए database private subnet में, बाहर से कोई सीधा पहुँच ही नहीं सकता।

## 6. Takeaway
[thoughtful] AWS Solutions Architect exam में ये बार-बार पूछा जाता है: VPC एक region में, subnet एक Availability Zone में, और subnet public तभी जब route table में Internet Gateway हो। Web servers public में, database private में।

## 7. Call to action
[curious] आपकी company में सबसे ज़्यादा locked floor कौन सा है? Comment में बताइए। ये था AWS Networking series का part one। अगले part में: private servers internet से updates कैसे लेते हैं, बिना दरवाज़ा खोले। Follow करें, ताकि छूटे नहीं।
