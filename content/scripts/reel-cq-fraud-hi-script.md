# Reel · Curiosity · DDIA Chapter 12 · How a bank flags fraud in seconds: stream processing (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English. Voice style C. Framed as "banks typically", not any bank's internals.

---

## 1. Hook
[dramatic] रात के दो बजे। आपका card Delhi में है, आप सो रहे हैं, और Dubai से पचास हज़ार रुपये का payment होने लगता है। [curious] दो seconds में bank का SMS: "Was this you?" Bank को इतनी जल्दी पता कैसे चला?

## 2. Every swipe is an event
[thoughtful] हर card swipe, हर UPI payment, एक event है: कौन, कितना, कहाँ, कब। ये events रुककर file में जमा नहीं होते, ये लगातार एक stream की तरह बहते रहते हैं।

## 3. Batch is too late
अगर bank रात को सारे payments एक साथ check करता, जिसे batch processing कहते हैं, तो fraud का पता अगली सुबह चलता। तब तक पैसा जा चुका होता।

## 4. Stream processing
[excited] इसलिए banks stream processing use करते हैं। हर event आते ही, कुछ milliseconds में, उसे rules से check किया जाता है। पिछले पाँच मिनट में कितने payments? आख़िरी payment कहाँ हुआ था?

## 5. The rule fires
[dramatic] दस मिनट पहले आपका card Delhi में चला, और अब Dubai में? इतनी जल्दी कोई वहाँ पहुँच ही नहीं सकता। Rule fire होता है, payment hold, और आपको SMS।

## 6. Takeaway
[thoughtful] DDIA का chapter twelve यही सिखाता है: जब जवाब तुरंत चाहिए, तो data के रुकने का इंतज़ार मत करो। Events को आते ही process करो, time windows में।

## 7. Call to action
[curious] क्या आपके bank ने कभी ऐसा alert भेजा है? Comment में बताइए। पूरा chapter, visuals के साथ, YouTube पर The Engineering Bookshelf पर है। Follow करें, ऐसे और सवालों के लिए।
