# Reel · Curiosity · DDIA Chapter 11 · How Spotify Wrapped knows your year: batch processing (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English. Voice style C. Framed as "systems like Wrapped typically work", not Spotify internals.

---

## 1. Hook
[excited] दिसंबर आते ही सबकी stories में एक ही चीज़: Spotify Wrapped। आपके top songs, top artist, और कितने हज़ार minutes आपने सुने। [curious] पूरे साल का हिसाब, करोड़ों users के लिए, एक साथ कैसे बनता है?

## 2. Every play is logged
[thoughtful] हर बार जब आप गाना play करते हो, एक छोटी सी line log में लिखी जाती है: कौन user, कौन सा गाना, कितनी देर। पूरे साल में, सब users मिलाकर, ये अरबों lines बनती हैं।

## 3. Why not live
इतना बड़ा हिसाब हर play पर live update करना महँगा भी है, और ज़रूरी भी नहीं। Wrapped साल में एक बार आता है। तो इसे एक बार, बड़े batch में, बनाया जा सकता है।

## 4. Split the work
[excited] Batch processing में ये अरबों lines हज़ारों machines में बाँट दी जाती हैं। हर machine अपने हिस्से की lines पढ़कर गिनती करती है: इस user ने ये गाना कितनी बार सुना।

## 5. Combine
फिर same user की सारी गिनतियाँ एक जगह इकट्ठी होती हैं, जोड़ी जाती हैं, और sort होती हैं। Top five songs तैयार। करोड़ों users के लिए, कुछ घंटों में।

## 6. Takeaway
[thoughtful] DDIA का chapter eleven यही सिखाता है: जब जवाब तुरंत नहीं चाहिए, तो बड़े data को टुकड़ों में बाँटो, अलग-अलग process करो, और आख़िर में जोड़ दो। धीमा, पर भरोसेमंद, और बहुत बड़े scale पर।

## 7. Call to action
[curious] इस साल आपका top song कौन सा था? Comment में बताइए। पूरा chapter, visuals के साथ, YouTube पर The Engineering Bookshelf पर है। Follow करें, ऐसे और सवालों के लिए।
