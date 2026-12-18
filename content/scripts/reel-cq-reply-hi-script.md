# Reel · Curiosity · DDIA Chapter 9 · No reply: unreliable networks and timeouts (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English. Voice style C.

---

## 1. Hook
[curious] आपने दोस्त को message भेजा: "चल, movie चलें?" दस मिनट, कोई reply नहीं। वो आपको ignore कर रहा है, उसका phone बंद है, या network ही खराब है? [thoughtful] आप बता नहीं सकते। और मज़े की बात, servers भी नहीं बता सकते।

## 2. Four possibilities
जब एक server दूसरे को request भेजता है और जवाब नहीं आता, तो चार चीज़ें हो सकती हैं। Request रास्ते में खो गई। दूसरा server crash हो गया। वो ज़िंदा है पर बहुत धीमा है। या उसने जवाब भेजा, पर जवाब रास्ते में खो गया।

## 3. Silence looks the same
[dramatic] और भेजने वाले के लिए ये चारों बिल्कुल एक जैसे दिखते हैं: बस सन्नाटा। Network कोई guarantee नहीं देता कि message कब पहुँचेगा, या पहुँचेगा भी या नहीं।

## 4. The timeout
तो servers एक ही चीज़ कर सकते हैं: timeout. इतने seconds में जवाब नहीं आया, तो मान लो वो dead है। [thoughtful] पर कितना timeout? बहुत छोटा रखा, तो एक धीमे पर ज़िंदा server को dead मान लोगे, और बेवजह failover हो जाएगा। बहुत लंबा रखा, तो users बैठे इंतज़ार करते रहेंगे।

## 5. Ticks are evidence
[excited] WhatsApp की ticks यही समस्या आपके लिए थोड़ी हल करती हैं। एक tick: message server तक पहुँचा। दो ticks: दोस्त के phone तक। Blue ticks: उसने पढ़ लिया। हर tick एक acknowledgement है, ताकि आपको अंदाज़ा न लगाना पड़े।

## 6. Takeaway
[thoughtful] DDIA का chapter nine यही कहता है: distributed systems में आप कभी पक्का नहीं जान सकते कि दूसरी तरफ़ क्या हुआ। इसलिए acknowledgements लो, समझदारी से timeout चुनो, और हमेशा मानकर चलो कि कुछ भी fail हो सकता है।

## 7. Call to action
[curious] आप reply ना आने पर कितनी देर इंतज़ार करते हैं? Comment में बताइए। पूरा chapter, visuals के साथ, YouTube पर The Engineering Bookshelf पर है। Follow करें, ऐसे और सवालों के लिए।
