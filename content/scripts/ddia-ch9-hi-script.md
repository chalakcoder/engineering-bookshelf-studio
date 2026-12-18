# DDIA Chapter 9 — Hinglish narration

---

## 1. Hook (title)
[[freeze]]एक leader node data लिखने ही वाला है, और तभी वो पंद्रह seconds के लिए freeze हो जाता है। [[elect]]बाकी nodes मान लेते हैं कि वो मर गया, और नया leader चुन लेते हैं। [[wake]]फिर पुराना leader जागता है, उसे लगता है कुछ हुआ ही नहीं, और वो write कर देता है। [[ch]]Chapter nine इसी के बारे में है: networks, clocks और pauses, वो सब जो distributed systems में गलत हो सकता है। [[truth]]और ये भी कि इन मुसीबतों के बीच सच तय कैसे होता है।

## 2. Partial failure
[[one]]एक computer या तो ठीक चलता है, या पूरा crash हो जाता है, उसे design ही ऐसे किया गया है। [[many]]लेकिन cluster में कुछ nodes ठीक हैं, कुछ slow हैं, और कुछ down। [[partial]]इसे partial failure कहते हैं, और ये nondeterministic है: वही operation अभी चलेगा, अगले पल fail होगा। [[unknown]]कई बार आपको ये भी पता नहीं होता कि वो succeed हुआ या नहीं। [[scale]]बड़े scale पर million में एक वाली घटना रोज़ होती है, इसलिए हर fault के लिए design कीजिए।

## 3. Unreliable networks
[[send]]आप किसी node को request भेजते हैं, और जवाब नहीं आता। [[lost]]शायद request रास्ते में खो गई, या queue में अटकी है। [[dead]]शायद server crash हो गया, या GC pause में रुका हुआ है। [[reply]]या काम हो गया, पर reply खो गई या late है। [[same]]आपकी तरफ़ से ये छहों cases एक जैसे दिखते हैं: बस silence। [[tcp]]TCP भी नहीं बचाता, ACK का मतलब बस इतना कि remote kernel को data मिला, application ने process किया या नहीं, पता नहीं।

## 4. Timeouts and queues
[[timeout]]तो failure पकड़ने का इकलौता आम तरीका है timeout। [[short]]Timeout छोटा रखा, तो ज़िंदा पर slow node को dead मान लेंगे, और उसका load बाकी पर डालकर cascade शुरू कर देंगे। [[long]]लंबा रखा, तो असली dead node के लिए users इंतज़ार करते रहेंगे। [[queues]]Delays unbounded हैं, क्योंकि हर switch, हर OS और हर VM में queues हैं। [[measure]]इसलिए timeouts अंदाज़े से नहीं, measured round-trip times से तय कीजिए, [[phi]]या Phi Accrual जैसे detector से, जो jitter देखकर खुद adjust होता है।

## 5. Two kinds of clocks
[[two]]हर machine में दो तरह की clocks होती हैं। [[wall]]Time-of-day clock बताती है कि अभी क्या बजा है, पर NTP sync होने पर ये पीछे भी कूद सकती है। [[mono]]Monotonic clock सिर्फ़ आगे बढ़ती है, इसलिए durations और timeouts इसी से मापिए। [[drift]]Quartz crystal drift करता है: दिन में एक बार sync करो, तो seventeen seconds तक का फ़र्क। [[silent]]और खराब clock कुछ crash नहीं करती, बस चुपचाप data खो देती है।

## 6. Last write wins, lost write
[[lww]]देखिए कैसे। [[a]]Client A node one पर x equals one लिखता है, timestamp forty-two point zero zero four। [[b]]उसके बाद client B node three पर x equals two लिखता है, लेकिन node three की clock थोड़ी पीछे है, timestamp forty-two point zero zero three। [[drop]]Last write wins देखकर node two बाद वाली write ही फेंक देता है, कोई error नहीं। [[logical]]इलाज है logical clocks: counters जो before और after पकड़ते हैं, seconds नहीं।

## 7. Clock readings are ranges
[[range]]असल में clock की reading एक point नहीं, एक range है: earliest से latest तक। [[nooverlap]]दो ranges overlap न करें, तो order पक्का है। [[overlap]]Overlap करें, तो कौन पहले हुआ, पता नहीं। [[spanner]]Google Spanner का TrueTime यही interval देता है, [[wait]]और commit से पहले Spanner uncertainty खत्म होने तक wait करता है, [[gps]]जिसे GPS और atomic clocks से करीब seven milliseconds रखा जाता है।

## 8. Process pauses
[[lease]]अब एक leader, जो हर request से पहले check करता है कि उसका lease valid है। [[check]]Check पास हुआ, और ठीक उसी line पर thread पंद्रह seconds के लिए रुक गया। [[causes]]वजह GC pause, VM suspend, swapping या disk I/O, कुछ भी हो सकती है। [[expired]]इस बीच lease expire हो गया और कोई और leader बन गया। [[unsafe]]Thread जागता है और expired lease के साथ write कर देता है, [[unaware]]क्योंकि paused thread को पता ही नहीं चलता कि वो pause हुआ था।

## 9. The majority decides
[[alone]]तो कोई node अपने बारे में खुद फ़ैसला नहीं कर सकता। [[deaf]]हो सकता है वो ठीक चल रहा हो, पर उसके messages कोई सुन ही न रहा हो। [[quorum]]इसलिए फ़ैसला quorum करता है, यानी आधे से ज़्यादा nodes। [[votes]]अगर majority कहती है कि node dead है, तो वो dead है, और उसे step down करना होगा। [[onlyone]]एक समय पर सिर्फ़ एक ही majority हो सकती है, इसीलिए ये safe है।

## 10. Fencing tokens
[[zombie]]फिर भी, पुराना leaseholder ज़िंदा लौट सकता है, इसे zombie कहते हैं। [[t33]]Lock service client one को token thirty-three देता है, फिर वो pause में चला जाता है। [[t34]]Lease expire होता है, और client two को token thirty-four मिलता है, जो storage पर लिखता है। [[reject]]Zombie जागकर token thirty-three के साथ लिखता है, और storage उसे reject कर देता है, क्योंकि वो thirty-four देख चुका है। [[resource]]Check resource खुद करता है, यही fencing है, Raft term और Kafka epoch भी यही काम करते हैं।

## 11. Lies, models and testing
[[honest]]ये chapter मानता है कि nodes unreliable हैं, पर honest। [[byz]]जो nodes झूठ भी बोलें, वो Byzantine faults हैं, ये blockchains और aerospace की समस्या है। [[model]]Algorithms एक system model पर prove होते हैं, और असली दुनिया के लिए सबसे useful है partial synchrony, crash-recovery के साथ। [[safety]]Safety यानी कुछ बुरा कभी न हो, ये हमेशा hold करनी चाहिए। [[liveness]]Liveness यानी कुछ अच्छा आखिरकार हो। [[dst]]और bugs पकड़ने के लिए fault injection और deterministic simulation testing।

## 12. Recap
[[r1]]तो, network में silence का कोई मतलब नहीं, timeouts measure करके रखिए। [[r2]]Durations के लिए monotonic clock, order के लिए logical clock। [[r3]]कोई भी line पंद्रह seconds ले सकती है, इसलिए हर lease को fence कीजिए। [[r4]]कोई node अकेले फ़ैसला नहीं करता, majority करती है। [[next]]अगले chapter में देखेंगे कि इन सब मुसीबतों के बावजूद nodes एक बात पर agree कैसे करते हैं: linearizability, Raft और consensus। [[thanks]]देखने के लिए शुक्रिया।
