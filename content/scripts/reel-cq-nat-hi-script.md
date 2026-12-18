# Reel · AWS Networking #2 · Internet Gateway vs NAT Gateway (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English. Voice style C. Cartoon style with a new cast. Own words only.

---

## 1. Hook
[curious] Hospital का records room। Patients का पूरा data, एकदम private, बाहर से कोई अंदर ना आ पाए। पर उस room के computers को भी हर हफ़्ते security updates चाहिए, internet से। [thoughtful] तो दरवाज़ा बंद भी रखना है, और बाहर से सामान भी मँगाना है। AWS ये कैसे करता है?

## 2. The Internet Gateway is the main door
पिछले part में देखा, VPC एक building है। Internet Gateway उसका मुख्य दरवाज़ा है, जो दोनों तरफ़ खुलता है। Public subnet के server, जिनके पास public IP है, इस दरवाज़े से बाहर भी जा सकते हैं, और बाहर के लोग इन तक आ भी सकते हैं। Website के लिए बढ़िया, पर records room के लिए ख़तरनाक।

## 3. The NAT Gateway is a one-way exit
[excited] इसलिए आता है NAT Gateway। इसे public subnet में रखा जाता है, और private subnet की route table कहती है: internet जाना हो, तो NAT के पास जाओ। NAT, private server की request अपने नाम से बाहर भेजता है, और जवाब वापस उसी server तक पहुँचा देता है।

## 4. Out yes, in no
अब फ़र्क़ देखो। Records room का computer बाहर जाकर update ले आया। पर बाहर का कोई अनजान आदमी अगर सीधे उस computer तक आना चाहे, तो NAT उसे नहीं पहचानता, request वहीं ख़त्म। मतलब, बात private server ही शुरू कर सकता है, बाहर वाला नहीं।

## 5. Keep it highly available
[thoughtful] एक बात और: NAT Gateway एक Availability Zone में रहता है। अगर वो zone गिरा, तो दूसरे zone के servers भी updates नहीं ले पाएँगे। इसलिए हर zone में अपना NAT Gateway रखो। और ये free नहीं है, हर घंटे और हर GB का पैसा लगता है।

## 6. Takeaway
[thoughtful] AWS Solutions Architect exam का pattern: Internet Gateway, दोनों तरफ़ का दरवाज़ा, public subnet के लिए। NAT Gateway, सिर्फ़ बाहर जाने का रास्ता, private subnet के लिए, public subnet में रखा हुआ, और हर zone में एक।

## 7. Call to action
[curious] आपके phone में आख़िरी update कब आया था? Comment में बताइए। ये था AWS Networking series का part two। अगले part में: Security Group और NACL, एक flat का ताला, और एक society का gate। Follow करें, ताकि छूटे नहीं।
