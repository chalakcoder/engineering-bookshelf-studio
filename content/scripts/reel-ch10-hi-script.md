# Reel · DDIA Chapter 10 · The stale scoreboard: what linearizability forbids (Hinglish)

Vertical 1080×1920, ~70 s, voice: Shubham. Hindi in Devanagari, technical terms in English. Voice style C.

---

## 1. Hook
[excited] Last ball, India जीत गया! Priya के phone पर final score आ गया। वो Rahul को बताती है। Rahul refresh करता है... [frustrated] और उसे अब भी दिखता है: match live, एक ball बाकी।

## 2. Stale replica
हुआ क्या? Score की तीन copies हैं, तीन replicas पर। नया score अभी सिर्फ़ एक replica तक पहुँचा था। Rahul की request एक पीछे चल रहे replica पर गई।

## 3. One copy
[serious] Linearizability ठीक यही forbid करती है। System ऐसे behave करे, जैसे data की बस एक ही copy हो।

## 4. The rule
Rule simple है। जैसे ही किसी read ने नई value देख ली, उसके बाद शुरू होने वाले हर read को वही या उससे नई value दिखनी चाहिए। Priya ने final देखा, तो Rahul को भी final ही दिखे। Time पीछे नहीं जा सकता।

## 5. Takeaway
कीमत है speed, और network कटे तो availability। Score के लिए चल जाएगा, पर last seat या bank balance के लिए नहीं।

## 6. Call to action
पूरा chapter, visuals के साथ, YouTube पर The Engineering Bookshelf पर है। Follow करें, अगले chapter के लिए।
