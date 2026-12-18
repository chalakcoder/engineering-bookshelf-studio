# Reel · Curiosity · DDIA Chapter 8 · The last flight seat: race conditions and transactions (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English. Voice style C.

---

## 1. Hook
[curious] Diwali की flight, सिर्फ़ एक seat बाकी। Delhi में Priya और Mumbai में Arjun, दोनों ने ठीक एक ही second में Book दबाया। [dramatic] Seat किसको मिलेगी?

## 2. Read, then write
[thoughtful] Booking दो steps में होती है। पहले app पूछता है: कितनी seats बची हैं? जवाब: एक। फिर वो लिखता है: seat booked, अब zero बची।

## 3. The race
[dramatic] अब दोनों requests साथ चलीं। Priya की request ने पढ़ा: एक seat। Arjun की request ने भी पढ़ा: एक seat। दोनों ने सोचा seat मेरी है, दोनों ने booking लिख दी। एक seat, दो tickets! इसे race condition कहते हैं।

## 4. The fix
[excited] Database के पास इसका इलाज है: transactions. एक तरीका है, check और update को एक ही atomic step में करो: seats तभी घटाओ जब seats ज़ीरो से ज़्यादा हों। दूसरी request को zero मिलेगा, और उसे साफ़ दिखेगा: sold out.

## 5. Locks and isolation
या फिर पढ़ते समय ही row को lock कर दो, SELECT FOR UPDATE से, ताकि दूसरी request इंतज़ार करे। या सबसे strong isolation, serializable, चलाओ, जहाँ database खुद ऐसे टकराव पकड़ लेता है।

## 6. Takeaway
[thoughtful] और हाँ, airlines कभी-कभी जानबूझकर overbook करती हैं, पर वो business का फ़ैसला है, bug नहीं। DDIA का chapter eight यही सिखाता है: जब दो लोग एक ही चीज़ पढ़कर उसे बदलें, तो transaction और सही isolation के बिना data पर भरोसा मत करो।

## 7. Call to action
[curious] आपके हिसाब से seat किसे मिलनी चाहिए, Priya या Arjun? Comment में बताइए। पूरा chapter, visuals के साथ, YouTube पर The Engineering Bookshelf पर है। Follow करें, ऐसे और सवालों के लिए।
