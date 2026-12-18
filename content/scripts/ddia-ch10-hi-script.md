# DDIA Chapter 10 — Hinglish narration

---

## 1. Hook (title)
[[score]]Aaliyah अपने phone पर देखती है: match खत्म, final score आ गया। [[bryce]]वो Bryce को बताती है, Bryce refresh करता है, और उसे match अब भी चालू दिखता है। [[stale]]Bryce की request एक पीछे चल रहे replica पर गई थी। [[ch]]Chapter ten consistency और consensus के बारे में है: [[one]]कई nodes को एक node जैसा कैसे दिखाएँ, [[cost]]और इसकी कीमत क्या है।

## 2. The illusion of one copy
[[reps]]Replication से data की कई copies बनती हैं, और वो कभी-कभी disagree करती हैं। [[ev]]Eventual consistency में ये गड़बड़ application को खुद संभालनी पड़ती है। [[lin]]Linearizability कहती है: system ऐसे behave करे जैसे data की बस एक copy हो, और हर operation atomic हो। [[write]]जैसे ही कोई write पूरा हो, [[read]]या किसी read ने नई value लौटा दी, [[after]]उसके बाद शुरू होने वाले हर read को वही या उससे नई value दिखनी चाहिए। [[recency]]यानी ये एक recency guarantee है।

## 3. Not the same as serializable
[[confuse]]Linearizable और serializable, नाम मिलते-जुलते हैं, पर चीज़ें अलग हैं। [[ser]]Serializability transactions की isolation है: कई objects, और result ऐसा जैसे transactions एक-एक करके चले हों। [[linz]]Linearizability एक object की recency है, transactions के बिना। [[seronly]]Serializable database भी stale data पढ़ा सकता है। [[both]]दोनों एक साथ मिलें, तो उसे strict serializability कहते हैं, जैसे Spanner में।

## 4. Where you need it
[[need]]तो linearizability ज़रूरी कब है? [[lock]]पहला, locks और leader election: दो nodes खुद को leader मान लें, तो split brain। [[unique]]दूसरा, uniqueness: एक username, आखिरी seat, या balance जो negative न हो। [[video]]तीसरा, दो channels की race। [[upload]]Server video storage में लिखता है, फिर queue पर transcode का message डालता है। [[old]]Queue तेज़ है, और transcoder ऐसे replica से पढ़ता है जिस तक file पहुँची ही नहीं।

## 5. Which systems can provide it
[[single]]Single-leader replication linearizable हो सकता है, अगर सारे reads असली leader से हों। [[cons]]Raft जैसे consensus algorithms भी। [[multi]]Multi-leader नहीं, [[quorum]]और leaderless quorums भी आमतौर पर नहीं, चाहे w plus r, n से बड़ा हो। [[race]]Writer की नई value अभी सिर्फ़ एक replica तक पहुँची है, reader A उसे देख लेता है, [[b]]पर उसके बाद आया reader B दो पुराने replicas पढ़कर zero लौटाता है।

## 6. The cost: CAP, read correctly
[[cut]]अब दो regions के बीच network link कट जाए। [[cp]]या तो कटे हुए replicas wait करें या error दें: consistent, पर unavailable। [[ap]]या सब serve करते रहें: available, पर linearizable नहीं। [[cap]]यही CAP का सही मतलब है, pick any two नहीं, क्योंकि partition आपकी choice नहीं है। [[speed]]और असली कीमत speed है: linearizable system का response time network delay की अनिश्चितता के साथ बढ़ता है, faults के बिना भी।

## 7. Ordering with logical clocks
[[ids]]Distributed systems को अक्सर ऐसे IDs चाहिए जो unique हों और order भी बताएँ। [[lamport]]Lamport clock एक counter और node ID की जोड़ी है। [[tick]]हर event पर counter बढ़ता है, [[jump]]और message में बड़ा counter दिखे, तो उस तक jump कर जाता है। [[causal]]इससे ऐसा total order मिलता है जो causality से consistent है। [[hlc]]Hybrid logical clock इसे wall-clock time जैसा बनाता है, [[vector]]और vector clock बता सकता है कि दो events concurrent थे।

## 8. Causal is not linearizable
[[photo]]पर causal order भी हमेशा काफ़ी नहीं। [[priv]]User laptop पर account private करता है, timestamp twelve। [[up]]फिर phone से photo upload करता है, पर photos database का clock पीछे है, timestamp eleven। [[snap]]Timestamp eleven point five पर पढ़ने वाले अजनबी को photo दिखती है, और account public। [[oracle]]Fix है एक linearizable ID generator, जैसे TiDB का timestamp oracle, [[wait]]या Spanner की तरह clock uncertainty खत्म होने तक wait करना।

## 9. Consensus: one problem, many faces
[[agree]]Consensus यानी कई nodes का एक value पर agree करना, fault tolerance के साथ। [[props]]इसकी चार properties हैं। [[agreement]]कोई दो nodes अलग decide नहीं करते, [[integrity]]decide करने के बाद मन नहीं बदलते, [[validity]]value किसी ने सच में propose की हो, [[term]]और जो node crash नहीं हुआ, वो आखिर में decide करे। [[faces]]Compare-and-set, locks, uniqueness, atomic commit, और total order broadcast यानी shared log, सब इसी problem के रूप हैं।

## 10. How Raft and Paxos agree
[[epoch]]Raft, Paxos और Zab में हर leader का एक epoch number होता है, Raft इसे term कहता है। [[elect]]Leader से heartbeat न आए, तो कोई node ऊँचे epoch के साथ election शुरू करता है, और उसे majority के votes चाहिए। [[append]]फिर हर log entry के लिए दोबारा majority की vote। [[overlap]]कोई भी दो majorities कम से कम एक node पर overlap करती हैं, और वो node बता देगा अगर कोई नया leader आ चुका है। [[vs2pc]]Two-phase commit से फ़र्क ये है कि यहाँ quorum काफ़ी है, सबकी yes नहीं।

## 11. Coordination services
[[rent]]Consensus खुद मत लिखिए, ZooKeeper या etcd जैसी coordination service use कीजिए। [[small]]तीन या पाँच nodes का छोटा ensemble, बड़े fleet को coordinate करता है। [[lease]]ये locks और leases देते हैं, [[fence]]हर lease के साथ बढ़ता हुआ fencing token, [[watch]]और heartbeats और watches भी। [[fit]]Leader election और shards assign करना इनका सही काम है, [[cost]]पर हर write quorum से होकर जाता है, इसलिए high-volume data के लिए ये गलत tool है।

## 12. Recap
[[r1]]तो, linearizability यानी एक copy का भ्रम, एक object पर recency guarantee। [[r2]]इसकी कीमत है partition में availability, और हमेशा latency। [[r3]]Logical clocks causal order देते हैं, real-time order नहीं। [[r4]]Locks, uniqueness और leader election सब consensus हैं, तो ZooKeeper या etcd जैसा proven tool use कीजिए। [[next]]अगले chapter में replicas को sync रखने से आगे बढ़कर, data से derived data बनाएँगे: batch processing। [[thanks]]देखने के लिए शुक्रिया।
