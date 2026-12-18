# Reel · Curiosity · DDIA Chapter 13 · UPI debited but "failed": logs and reconciliation (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English. Voice style C. RBI's 2019 TAT circular: failed UPI debits are auto-reversed by T+1.

---

## 1. Hook
[frustrated] Dukaan पर आपने UPI से पाँच सौ रुपये भेजे। Bank का SMS आया: debited. पर shopkeeper की screen पर लिखा है: failed. [curious] तो पैसा गया कहाँ? हवा में?

## 2. The chain
[thoughtful] एक UPI payment में कई systems होते हैं: आपका app, आपका bank, बीच में network, और shopkeeper का bank. आपके bank ने पैसा काट लिया, फिर shopkeeper के bank से जवाब का इंतज़ार किया।

## 3. The timeout
[dramatic] पर जवाब time पर नहीं आया। शायद message रास्ते में अटका, शायद दूसरा bank धीमा था। आपके app को पता ही नहीं कि पैसा पहुँचा या नहीं, तो screen पर दिखा: failed या pending.

## 4. Nothing is forgotten
[excited] पर अच्छी बात ये है: हर system हर step को एक log में लिख रहा है, एक unique transaction ID के साथ। आपका debit उस log में दर्ज है। पैसा हवा में नहीं, एक record में है।

## 5. Reconciliation
फिर आता है reconciliation. Banks अपने logs मिलाते हैं: इस ID पर debit है, credit है या नहीं? Credit मिला, तो पैसा shopkeeper का। नहीं मिला, तो पैसा वापस आपके account में। RBI के rule से ये reversal ज़्यादा से ज़्यादा अगले working day तक होना चाहिए।

## 6. Takeaway
[thoughtful] DDIA का chapter thirteen यही कहता है: distributed systems में हर बार सब कुछ सही नहीं होगा। इसलिए हर event को एक log में लिखो, हर request को unique ID दो, और बाद में check करो। Trust करो, पर verify भी करो।

## 7. Call to action
[curious] क्या आपका पैसा कभी ऐसे अटका है? Comment में बताइए। पूरा chapter, visuals के साथ, YouTube पर The Engineering Bookshelf पर है। Follow करें, ऐसे और सवालों के लिए।
