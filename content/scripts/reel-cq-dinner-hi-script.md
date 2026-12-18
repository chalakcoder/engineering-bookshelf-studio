# Reel · Curiosity · Comic style · DDIA Chapter 10 · 5 friends, no boss: consensus and leader election (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English. Voice style C. Comic-book visual style. Framed as how Raft-style consensus works in general.

---

## 1. Hook
[curious] पाँच दोस्त, एक group chat, और एक सवाल: आज dinner कहाँ? कोई boss नहीं, और network भी बीच-बीच में गायब। [thoughtful] फिर भी सबको एक ही जगह पहुँचना है। Servers रोज़ यही problem solve करते हैं।

## 2. The chaos
Rahul बोला pizza, Priya बोली biryani, और Aman का message देर से पहुँचा। [excited] अगर हर कोई अपनी मर्ज़ी से निकल जाए, तो पाँच दोस्त, पाँच अलग restaurants। Servers में इसे split brain कहते हैं।

## 3. Pick a leader
[excited] तो पहला rule: पहले एक leader चुनो। Neha बोली, "मुझे leader बना दो!" Rahul ने vote दिया, Priya ने vote दिया। Neha को मिलाकर तीन votes। पाँच में से तीन, यानी majority। Neha अब leader है।

## 4. Why majority
[thoughtful] Majority ही क्यों? क्योंकि अगर दो दोस्तों का phone off हो, तब भी बाकी तीन फ़ैसला ले सकते हैं। और दो अलग groups, दोनों को majority कभी नहीं मिल सकती। इसलिए एक time पर दो leaders नहीं बनते।

## 5. The decision
Leader Neha ने कहा: biryani, आठ बजे। तीन दोस्तों ने "ok" बोला, तो फ़ैसला पक्का। Aman का phone बाद में on हुआ, तो Neha ने उसे भी बता दिया। [curious] और अगर leader ही गायब हो जाए? तो थोड़ी देर wait, फिर नया चुनाव।

## 6. Takeaway
[thoughtful] इसे consensus कहते हैं, और Raft जैसे algorithms ठीक यही करते हैं। DDIA का chapter ten यही सिखाता है: बिना boss के, unreliable network पर भी, majority के दम पर सब एक बात पर agree कर सकते हैं।

## 7. Call to action
[curious] आपके friends group में असली leader कौन है? Comment में बताइए। पूरा chapter, visuals के साथ, YouTube पर The Engineering Bookshelf पर है। Follow करें, ऐसे और सवालों के लिए।
