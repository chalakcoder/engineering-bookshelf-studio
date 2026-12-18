# Reel · Curiosity · DDIA Chapter 2 · Why Tatkal struggles at 10 am: load, queues, retries (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English. Voice style C. Framed as "systems like this typically work", not IRCTC internals.

---

## 1. Hook
[curious] सुबह के नौ बजकर उनसठ मिनट। आप, आपके पापा, और लाखों लोग, सब Tatkal page पर refresh दबाए बैठे हैं। दस बजते ही... [frustrated] spinner, error, फिर से login। आख़िर दस बजे ही ऐसा क्यों होता है?

## 2. Average vs peak
[thoughtful] जवाब है load. पूरे दिन का average traffic कुछ भी नहीं, असली मुश्किल है peak. दस बजकर एक second पर लाखों requests एक साथ आती हैं, जितनी बाकी दिन में घंटों में आती हैं।

## 3. The queue
हर server एक second में गिनी-चुनी requests ही संभाल सकता है। बाकी लाइन में लगती हैं, बिल्कुल ticket counter की तरह। लाइन जितनी लंबी, हर किसी का wait उतना लंबा, और आपको दिखता है बस spinner।

## 4. Retry storm
[dramatic] अब असली गड़बड़। Spinner देखकर हम क्या करते हैं? Refresh! हर refresh एक नई request है, तो लाइन और लंबी, wait और लंबा, और लोग और refresh करते हैं। Retries load को कई गुना कर देते हैं।

## 5. The fix
[excited] तो ऐसे systems क्या करते हैं? पहले से ज़्यादा servers तैयार रखते हैं, क्योंकि spike का time पता है। आने वाली requests पर rate limit लगाते हैं, और आपको एक waiting room में बिठाते हैं, जिससे लोग बार-बार refresh न करें। और retry करें तो थोड़ा रुककर, धीरे-धीरे।

## 6. Takeaway
[thoughtful] Designing Data-Intensive Applications का chapter two यही सिखाता है: system को average से नहीं, peak से नापो, और latency को percentiles में देखो, क्योंकि सबसे धीमे users ही सबसे ज़्यादा परेशान होते हैं।

## 7. Call to action
[curious] Tatkal में आपका सबसे बुरा experience क्या था? Comment में बताइए। पूरा chapter, visuals के साथ, YouTube पर The Engineering Bookshelf पर है। Follow करें, ऐसे और सवालों के लिए।
