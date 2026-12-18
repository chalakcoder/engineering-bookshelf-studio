# Reel · Curiosity · DDIA Chapter 7 · One celebrity post, millions of likes: hot spots (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English. Voice style C. Framed as "systems like this typically", not any company's internals.

---

## 1. Hook
[excited] एक बड़ा cricketer photo post करता है, और एक मिनट में दस लाख likes। [curious] App बाकी सबके लिए ठीक चलता है, फिर भी engineers के लिए ये सबसे डरावना पल होता है। क्यों?

## 2. Sharding
[thoughtful] इतने बड़े app का data एक machine पर नहीं रहता। उसे टुकड़ों में बाँटा जाता है, जिन्हें shards कहते हैं। हर post का data, उसकी ID के हिसाब से, किसी एक shard पर जाता है।

## 3. Normal day
आम दिन पर likes हज़ारों posts पर बिखरे होते हैं, तो हर shard पर थोड़ा-थोड़ा काम। Load बराबर बँटा रहता है।

## 4. Hot spot
[dramatic] पर celebrity की post एक ही ID है, तो वो एक ही shard पर है। दस लाख likes, सारे उसी एक machine पर। बाकी machines खाली बैठी हैं, और ये एक machine जल रही है। इसे hot spot कहते हैं।

## 5. The fix
[excited] इलाज? उस hot key को कई टुकड़ों में तोड़ो। Like count को, मान लो, सौ अलग counters में लिखो, अलग-अलग shards पर। पढ़ते समय सबको जोड़ लो। Writes बँट गए, machine बच गई।

## 6. Takeaway
[thoughtful] DDIA का chapter seven यही सिखाता है: data बराबर बाँटना काफ़ी नहीं, load भी बराबर बँटना चाहिए। और हर system में कोई न कोई celebrity होता है।

## 7. Call to action
[curious] आपके हिसाब से किस celebrity की post सबसे बड़ा hot spot बनेगी? Comment में बताइए। पूरा chapter, visuals के साथ, YouTube पर The Engineering Bookshelf पर है। Follow करें, ऐसे और सवालों के लिए।
