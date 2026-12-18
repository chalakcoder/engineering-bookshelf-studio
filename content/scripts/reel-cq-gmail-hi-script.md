# Reel · Curiosity · DDIA Chapter 4 · How Gmail searches 10 years of email: the inverted index (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English. Voice style C. Framed as "how search systems like this typically work", not Gmail internals.

---

## 1. Hook
[curious] आपके inbox में दस साल के, पचास हज़ार emails हैं। आप search में लिखते हैं "train ticket", और आधे second में सारे emails सामने। [thoughtful] क्या computer हर email एक-एक करके पढ़ता है?

## 2. The slow way
अगर ऐसा करे, तो हर search पर पचास हज़ार emails, शुरू से आख़िर तक scan। इसे full scan कहते हैं। एक inbox के लिए धीमा, और करोड़ों users के लिए तो नामुमकिन।

## 3. The book index
[excited] तो search systems वही करते हैं जो किताब के पीछे वाला index करता है। हर शब्द के आगे लिखा होता है, वो किन pages पर है। आप शब्द ढूँढते हो, page number मिलता है, पूरी किताब नहीं पढ़नी पड़ती।

## 4. Inverted index
Email के साथ भी यही। हर नया email आते ही उसके शब्द तोड़े जाते हैं, और हर शब्द की एक list बनती है: train वाले emails, ticket वाले emails। इसे inverted index कहते हैं।

## 5. The search
[excited] अब "train ticket" search किया, तो system बस दो lists उठाता है, train की और ticket की, और देखता है कौन से emails दोनों में हैं। पचास हज़ार नहीं, बस कुछ सौ IDs मिलाने हैं। इसलिए जवाब आधे second में।

## 6. Takeaway
[thoughtful] पर इसकी एक क़ीमत है: हर नए email पर index भी update करना पड़ता है। DDIA का chapter four यही सिखाता है: index, writes को थोड़ा धीमा करके, reads को बहुत तेज़ बना देता है।

## 7. Call to action
[curious] आपके inbox में कितने unread emails हैं? Comment में बताइए। पूरा chapter, visuals के साथ, YouTube पर The Engineering Bookshelf पर है। Follow करें, ऐसे और सवालों के लिए।
