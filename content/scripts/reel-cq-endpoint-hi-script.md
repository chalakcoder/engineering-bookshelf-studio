# Reel · AWS Networking #6 · VPC Endpoints (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English. Voice style C. Cartoon style with a new cast. Own words only.

---

## 1. Hook
[curious] आपका server private subnet में है, और उसे S3 से files उठानी हैं। S3 भी AWS का, server भी AWS का। [thoughtful] फिर भी traffic बाहर internet पर घूमकर क्यों जाए? और उसका bill कौन भरे?

## 2. The long way round
बिना किसी setup के, private server की request पहले NAT Gateway जाती है, फिर Internet Gateway, फिर public internet से होकर S3 तक। जैसे एक ही tech park में बैंक हो, पर आप main gate से बाहर निकलकर, सड़क से घूमकर, फिर उसी park में वापस आओ। धीमा, और NAT का हर GB का पैसा भी लगता है।

## 3. Gateway Endpoint
[excited] इसका हल है VPC Endpoint, यानी park के अंदर का corridor। S3 और DynamoDB के लिए आता है Gateway Endpoint। बस route table में एक entry जुड़ती है: S3 जाना है, तो इस corridor से। Traffic AWS के network से बाहर ही नहीं निकलता। और सबसे अच्छी बात, ये free है।

## 4. Interface Endpoint
बाक़ी services के लिए, जैसे Secrets Manager, SQS, या किसी दूसरी company की service, आता है Interface Endpoint, जिसे PrivateLink भी कहते हैं। ये आपके subnet में एक छोटा network card रख देता है, private IP के साथ। Server को लगता है service उसके बगल में बैठी है। इसका हर घंटे का थोड़ा charge लगता है।

## 5. Lock it down
[thoughtful] और security भी कसो। Endpoint policy से तय करो कि इस corridor से सिर्फ़ आपकी company का bucket खुले। और bucket policy में लिखो: सिर्फ़ इसी endpoint से आने वाली requests मानो। Data कभी public रास्ते पर नहीं।

## 6. Takeaway
[thoughtful] AWS Solutions Architect exam का pattern: private subnet से S3 या DynamoDB, बिना internet, सबसे सस्ता, तो Gateway Endpoint। बाक़ी services, या PrivateLink, तो Interface Endpoint। NAT का खर्च घटाने वाले सवालों में भी यही जवाब।

## 7. Call to action
[curious] आपके office में shortcut corridor कौन सा है? Comment में बताइए। ये था AWS Networking series का part six। अगले part में: office से AWS तक, VPN या Direct Connect। Follow करें, ताकि छूटे नहीं।
