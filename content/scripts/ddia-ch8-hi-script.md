# DDIA Chapter 8 — Hinglish narration

---

## 1. Hook (title)
[[crash]]आप एक हज़ार रुपये transfer करते हैं, और ठीक बीच में database crash हो जाता है। [[half]]पैसा एक account से कट गया, लेकिन दूसरे में पहुँचा ही नहीं। [[race]]या दो लोग एक ही पल में आखिरी seat book करते हैं, और दोनों को confirmation मिल जाता है। [[ch]]Chapter eight transactions के बारे में है: वो tool जो crashes और races को छुपा देता है, [[cost]]और ये कि उसकी कीमत क्या है।

## 2. Commit or abort
[[group]]Transaction कई reads और writes को एक unit में बाँध देता है। [[begin]]BEGIN से शुरू, फिर email insert, फिर unread counter update। [[commit]]सब ठीक रहा, तो commit, और हर write एक साथ लागू होता है। [[abort]]कुछ भी fail हुआ, तो abort, और कोई write लागू नहीं होता, इसलिए retry करना safe है। [[nosql]]NoSQL के दौर में कहा गया कि transactions scale नहीं करते, [[newsql]]लेकिन Spanner और CockroachDB जैसे systems ने ये गलत साबित कर दिया।

## 3. ACID, decoded
[[acid]]Transactions के वादों को ACID कहते हैं। [[a]]Atomicity यानी all or nothing: fault आए तो सब undo, इसे abortability भी कह सकते हैं। [[c]]Consistency असल में आपकी application की ज़िम्मेदारी है, जैसे debits और credits का balance होना। [[i]]Isolation यानी concurrent transactions एक-दूसरे के रास्ते में न आएँ। [[d]]Durability यानी commit हुआ data भूला नहीं जाएगा, [[layers]]लेकिन perfect durability होती नहीं, बस disk, replicas और backups की परतें होती हैं।

## 4. Two writes, one unit
[[two]]अक्सर दो objects को sync में रहना होता है, जैसे inbox की emails और unread counter। [[dirty]]Isolation के बिना, user नई email देख लेगा पर counter अब भी zero दिखेगा, इसे dirty read कहते हैं। [[atomic]]Atomicity के बिना, counter update fail हुआ तो दोनों हमेशा के लिए out of sync। [[retry]]Abort के बाद retry आसान लगता है, पर इसमें traps हैं। [[acklost]]अगर commit हो गया पर acknowledgement खो गया, तो retry वही काम दो बार कर देगा। [[email]]और database के बाहर भेजा गया email भी दोबारा चला जाएगा।

## 5. Read committed
[[weak]]Serializable isolation महँगा है, इसलिए ज़्यादातर databases default में weaker levels देते हैं। [[rc]]सबसे basic है read committed। [[nodirty]]आप सिर्फ़ committed data पढ़ते हैं: जब तक user one commit न करे, बाकी सबको पुरानी value दिखती है। [[nowrite]]और कोई uncommitted data को overwrite नहीं कर सकता, दूसरा writer row lock के लिए wait करता है। [[car]]वरना car एक buyer के नाम होती, और invoice दूसरे के नाम।

## 6. Snapshot isolation
[[skew]]फिर भी read committed में read skew हो सकता है। [[aal]]Aaliyah के दो accounts में five hundred dollars हैं, और एक से दूसरे में hundred dollars transfer हो रहे हैं। [[sees]]वो एक account transfer से पहले पढ़ती है, दूसरा बाद में, और total nine hundred दिखता है। [[backup]]Backup के लिए ये disaster है। [[si]]इलाज है snapshot isolation, जो MVCC से बनता है: database हर row के पुराने versions रखता है, [[txid]]और हर transaction वही देखता है जो उसके शुरू होने पर committed था। [[noblock]]Readers writers को block नहीं करते, और writers readers को नहीं।

## 7. Lost updates
[[lost]]अब दो transactions एक ही counter बढ़ाते हैं। [[both]]दोनों forty-two पढ़ते हैं, दोनों forty-three लिखते हैं, और एक increment गायब, इसे lost update कहते हैं। [[atomicw]]सबसे अच्छा fix है atomic write: value equals value plus one। [[lock]]या SELECT FOR UPDATE से row को lock कीजिए। [[detect]]कुछ databases lost update खुद detect करके एक transaction abort कर देते हैं। [[cas]]या compare-and-set: तभी लिखो जब version अब भी वही हो।

## 8. Write skew and phantoms
[[doctors]]अब एक hospital, जहाँ rule है कि कम से कम एक doctor on call रहे। [[check]]Alice और Bob दोनों बीमार हैं, दोनों check करते हैं: दो doctors on call हैं, ठीक है। [[write]]दोनों खुद को off call कर देते हैं, और अब zero doctors। [[skew]]इसे write skew कहते हैं: अलग-अलग rows लिखी गईं, इसलिए snapshot isolation इसे नहीं पकड़ता। [[pattern]]Pattern हमेशा यही है: check, decide, write, और write ने check का जवाब बदल दिया। [[phantom]]और जब check किसी चीज़ के न होने का हो, जैसे room booking, तो lock करने को row ही नहीं होती, इसे phantom कहते हैं।

## 9. Serial execution and 2PL
[[serial]]हर race का पक्का इलाज है serializable isolation: result वैसा ही, जैसे transactions एक-एक करके चले हों। [[ways]]इसके तीन तरीके हैं। [[one]]पहला, सच में एक thread पर एक-एक करके चलाओ, जैसे VoltDB और Redis। [[ram]]ये तब possible हुआ जब data RAM में fit होने लगा, पर ये एक CPU core तक सीमित है। [[twopl]]दूसरा, two-phase locking: readers और writers एक-दूसरे को block करते हैं, [[dead]]जिससे deadlocks होते हैं और latency unpredictable हो जाती है।

## 10. Serializable snapshot isolation
[[ssi]]तीसरा, serializable snapshot isolation, यानी SSI, जो PostgreSQL और CockroachDB में है। [[opt]]ये optimistic है: किसी को block मत करो, सबको अपने snapshot पर चलने दो। [[commit]]और commit के समय check करो कि आपका premise अब भी सच है या नहीं। [[stale]]अगर आपने जो पढ़ा था, वो किसी और के commit से बदल चुका है, [[abort]]तो आपका transaction abort होकर retry करता है। [[cont]]Contention कम हो तो ये बहुत fast है, ज़्यादा हो तो aborts बढ़ जाते हैं।

## 11. Two-phase commit
[[nodes]]जब transaction कई nodes पर फैला हो, तो हर node को अलग से commit भेजना काफ़ी नहीं, कुछ commit करेंगे, कुछ abort। [[twopc]]Two-phase commit में coordinator पहले सबसे पूछता है: prepare? [[yes]]हर participant yes बोलकर abort करने का हक़ छोड़ देता है। [[decide]]फिर coordinator अपने log में decision लिखता है, और सबको commit भेजता है। [[crash]]अगर coordinator उसी पल crash हो जाए, तो participants locks पकड़े in doubt अटके रहते हैं। [[idem]]इसलिए अक्सर message ID और idempotence बेहतर रास्ता है, एक ही database transaction में।

## 12. Recap
[[r1]]तो, atomicity यानी all or nothing, ताकि retry safe हो। [[r2]]अपने database का असली isolation level जानिए, सिर्फ़ नाम पर भरोसा मत कीजिए। [[r3]]Snapshot isolation भी write skew होने देता है। [[r4]]जहाँ हो सके, serializable, खासकर SSI, use कीजिए। [[next]]अगले chapter में देखेंगे कि distributed systems में असल में क्या-क्या गलत होता है: networks, clocks और pauses। [[thanks]]देखने के लिए शुक्रिया।
