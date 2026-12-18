# Reel · DDIA Chapter 8 · The on-call doctors bug: write skew (Hinglish)

Vertical 1080×1920, ~70 s, voice: Shubham. Hindi in Devanagari, technical terms in English. Voice style C.

---

## 1. Hook
[curious] Hospital में दो doctors on call थे। एक second बाद, on call doctors की गिनती... zero! हुआ कैसे?

## 2. The rule
Rule है: कम से कम एक doctor हमेशा on call रहे। Doctor Anjali और Doctor Rohan, दोनों को बुखार है, और दोनों एक ही पल में app पर छुट्टी माँगते हैं।

## 3. Both check
दोनों की transaction पहले check करती है: अभी कितने doctors on call हैं? दोनों को जवाब मिलता है, दो। ठीक है, मैं जा सकता हूँ।

## 4. Both write
तो Anjali अपनी row update करती है, Rohan अपनी row। [dramatic] दोनों commit, और अब zero doctors! Snapshot isolation ने कुछ नहीं पकड़ा, क्योंकि दोनों ने अलग rows लिखीं। इसे write skew कहते हैं।

## 5. Takeaway
तो याद रखिए: जब write, check का जवाब बदल दे, तो check वाली rows को SELECT FOR UPDATE से lock करो, या serializable isolation चलाओ।

## 6. Call to action
पूरा chapter, visuals के साथ, YouTube पर The Engineering Bookshelf पर है। Follow करें, ऐसे और explainers के लिए।
