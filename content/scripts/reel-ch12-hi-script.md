# Reel · DDIA Chapter 12 · The fake Diwali outage: event time vs processing time (Hinglish)

Vertical 1080×1920, ~70 s, voice: Shubham. Hindi in Devanagari, technical terms in English. Voice style C.

---

## 1. Hook
[curious] Diwali sale की रात, नौ बजकर एक मिनट, dashboard पर orders अचानक zero! [dramatic] और अगले ही मिनट, दोगुने! पर customers तो पूरे समय बराबर order कर रहे थे। तो गड़बड़ कहाँ थी?

## 2. The redeploy
ठीक उसी मिनट, stream processor एक मिनट के लिए redeploy हो रहा था। Orders Kafka के log में जमा होते रहे, और restart पर सब एक साथ पढ़े गए।

## 3. Processing time
[serious] असली गलती ये थी: processor हर order अपनी घड़ी से गिन रहा था, यानी processing time से। रुका हुआ मिनट zero दिखा, और backlog अगले मिनट में घुसकर double।

## 4. Event time
इलाज है event time। हर order में वो timestamp पहले से है, जब customer ने सच में order किया। उसी से गिनो, तो देर से पढ़ा गया order भी अपने सही मिनट में जाता है, और graph सीधा रहता है।

## 5. Rule of thumb
[thoughtful] तो rule ये है। गिनती event time से करो। देर से आने वाले events के लिए window थोड़ी देर खुली रखो, और बहुत देर हो जाए, तो correction भेजो।

## 6. Call to action
पूरा chapter, visuals के साथ, YouTube पर The Engineering Bookshelf पर है। Follow करें, अगले chapter के लिए।
