# Reel · DDIA Chapter 7 · Why hash mod N is a trap (Hinglish)

Vertical 1080×1920, ~70 s, voice: Shubham. Hindi in Devanagari, technical terms in English. Voice style C.

---

## 1. Hook
[curious] तीन database nodes थे, आपने बस एक और जोड़ा... और बारह में से नौ keys अपनी जगह छोड़कर भाग गईं! क्यों?

## 2. Hash mod N
सीधा तरीका: key का hash लो, और nodes की गिनती से mod करो। तीन nodes हैं, तो hash सात वाली key node one पर जाती है, क्योंकि सात mod तीन, एक।

## 3. Add a node
अब nodes चार हो गए। सात mod चार, तीन। तो वही key node three पर चली गई। बारह में से सिर्फ़ तीन keys अपनी जगह रहती हैं, [dramatic] नौ move होती हैं! ये सब बेकार का network traffic है।

## 4. Fixed shards
बेहतर तरीका: shards की गिनती fix रखो, nodes से ज़्यादा, जैसे बारह shards। Key का shard कभी नहीं बदलता। नया node आता है, तो हर पुराने node से एक पूरा shard उठा लेता है। Move हुए सिर्फ़ तीन।

## 5. Takeaway
तो याद रखिए: hash mod N से बचो। Shards fix रखो, और nodes बदलें तो सिर्फ़ पूरे shards move करो।

## 6. Call to action
पूरा chapter, visuals के साथ, YouTube पर The Engineering Bookshelf पर है। Follow करें, ऐसे और explainers के लिए।
