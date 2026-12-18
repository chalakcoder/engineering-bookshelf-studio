# Reel · Curiosity · Cartoon style (new cast) · DDIA Chapter 4 · "Restaurants near me": geospatial indexes (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English. Voice style C. Cartoon style with a new cast (Meera and Dadaji). Framed as how map search generally works, no specific app.

---

## 1. Hook
[curious] रात के दस बजे, Dadaji को भूख लगी। Meera ने phone पर लिखा: restaurants near me। एक second में, आसपास के दस restaurants map पर। [thoughtful] पर India में लाखों restaurants हैं। क्या app ने सबको check किया?

## 2. The slow way
अगर हर restaurant की दूरी, Meera से नापी जाए, तो हर search पर लाखों calculations। और उसी पल करोड़ों लोग यही search कर रहे हैं। बहुत धीमा।

## 3. A normal index isn't enough
[thoughtful] तो normal index बना दो, latitude से sort करके? उससे वो सारे restaurants मिलेंगे जो उसी line पर हैं, Gujarat से Bengal तक, पर पास वाले नहीं। Location में दो numbers हैं, और दोनों साथ देखने पड़ते हैं।

## 4. Split the map into squares
[excited] तो trick: पूरे map को छोटे-छोटे squares में बाँट दो, chessboard की तरह। हर square का एक code, और हर restaurant अपने square में रखा जाता है।

## 5. The search
अब Meera search करती है, तो app बस देखता है वो किस square में है, फिर वो square और उसके आसपास के squares उठाता है। लाखों नहीं, बस कुछ दर्जन restaurants, और उनमें से सबसे पास वाले। [excited] Dadaji का dosa, बीस मिनट में।

## 6. Takeaway
[thoughtful] इसे geospatial index कहते हैं, जैसे geohash या R-tree। DDIA का chapter four यही सिखाता है: जब data दो dimensions में हो, तो index भी दोनों dimensions को साथ समझे।

## 7. Call to action
[curious] आप रात को सबसे ज़्यादा क्या order करते हो? Comment में बताइए। पूरा chapter, visuals के साथ, YouTube पर The Engineering Bookshelf पर है। Follow करें, ऐसे और सवालों के लिए।
