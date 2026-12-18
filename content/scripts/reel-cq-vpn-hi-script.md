# Reel · AWS Networking #7 · Site-to-Site VPN vs Direct Connect (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English. Voice style C. Cartoon style with a new cast. Own words only.

---

## 1. Hook
[curious] Pune की एक factory। हर रात करोड़ों sensor readings, AWS तक भेजनी हैं, और office के पुराने servers को भी cloud से बात करनी है। [thoughtful] Data public internet पर भेजें? या अपनी ख़ुद की सड़क बनाएँ?

## 2. Site-to-Site VPN
पहला रास्ता: Site-to-Site VPN। Public highway पर ही, एक बख़्तरबंद tunnel। Factory के router और AWS के बीच, IPsec encryption से सुरक्षित। Setup कुछ ही घंटों में, खर्च कम। AWS की तरफ़ होता है Virtual Private Gateway, या Transit Gateway।

## 3. The catch with VPN
[thoughtful] पर highway तो public है। Traffic jam हुआ, तो speed गिरी। Latency कभी कम, कभी ज़्यादा। रोज़ terabytes भेजने हों, या हर बार एक जैसी speed चाहिए, तो VPN भरोसे लायक़ नहीं।

## 4. Direct Connect
[excited] दूसरा रास्ता: Direct Connect। अपनी ख़ुद की private railway line। Factory से एक Direct Connect location तक, physical fibre, और वहाँ से सीधे AWS। Internet बीच में ही नहीं। Steady speed, कम latency, और बड़े data transfer का खर्च भी कम।

## 5. The catch with Direct Connect
पर railway line बनने में समय लगता है, हफ़्ते, कभी महीने। और एक बात exam में ज़रूर पूछी जाती है: Direct Connect अपने आप encrypted नहीं होता। Encryption चाहिए, तो उसके ऊपर VPN चलाओ। और एक ही line है, तो वो भी टूट सकती है, इसलिए backup के लिए VPN रखो।

## 6. Takeaway
[thoughtful] AWS Solutions Architect exam में: जल्दी और सस्ता, encrypted, तो Site-to-Site VPN। Steady, तेज़, private, बहुत सारा data, तो Direct Connect। और सबसे भरोसेमंद pattern: Direct Connect primary, VPN backup।

## 7. Call to action
[curious] आपके घर का internet कितना steady है? Comment में बताइए। ये था AWS Networking series का part seven। अगले और आख़िरी part में: Route 53, जो तय करता है आप किस server तक पहुँचोगे। Follow करें, ताकि छूटे नहीं।
