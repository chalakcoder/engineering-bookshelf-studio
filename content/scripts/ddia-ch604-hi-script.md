# DDIA Chapter 6, Part 4 — Hinglish narration

---

## 1. Hook (title)
[[sale]][curious] सोचिए, Diwali sale की रात, लाखों लोग "Add to cart" दबा रहे हैं, और तभी एक database server गिर जाता है। [[works]][excited] कोई failover नहीं, कोई pause नहीं, cart चलता रहता है! [[ghost]][dramatic] पर उसी रात एक अजीब चीज़... app बोला "add failed", और फिर भी वो item कभी cart में दिखता है, कभी नहीं। [[ch]][calm] ये है Chapter six, Replication, का Part four, आख़िरी part: leaderless replication और quorums। [[promise]][thoughtful] आज देखेंगे: बिना leader के writes, quorum का गणित, और वो गणित कहाँ-कहाँ टूटता है।

## 2. No leader at all
[[recall]][calm] अब तक हर design में कोई leader था, कभी एक, कभी कई। [[none]][curious] पर अगर leader हो ही नहीं? [[parallel]]हमारा cart तीन replicas पर है, R1, R2 और R3, और client अपना write सीधे तीनों को एक साथ भेजता है। [[coord]]या एक coordinator node ये करता है, पर writes का कोई order तय नहीं करता। [[dynamo]][excited] ये idea Amazon के Dynamo से मशहूर हुआ, और आज Riak, Cassandra और ScyllaDB इसी पर चलते हैं। [[ddb]][playful] बस एक twist: नाम मिलता-जुलता है, पर Amazon का DynamoDB अंदर से leader-based है!

## 3. Writing while a node is down
[[down]][dramatic] Sale के बीच R3 reboot हो रहा है। [[leader]]अगर R3 leader होता, तो failover करना पड़ता। यहाँ? कुछ नहीं। [[write]][calm] Client ने cart का version seven भेजा। [[acks]]R1 और R2 ने OK दिया, R3 से कोई जवाब नहीं, और दो OK काफ़ी हैं: write successful! [[back]][thoughtful] अब R3 वापस आया, पर उसके पास अभी भी पुराना version six है। [[read]]इसलिए read भी कई nodes से होता है: R1 और R2 से seven, R3 से six। [[newest]]हर value के साथ version number है, तो client सबसे नया, यानी seven, चुन लेता है।

## 4. Read repair and hinted handoff
[[catch]][curious] पर R3 पर पड़ा पुराना six ठीक कौन करेगा? [[repair]]पहला तरीका, read repair: client ने read में देखा कि R3 पीछे है, तो उसी वक़्त seven वापस R3 पर लिख दिया। [[hot]][calm] जो data बार-बार पढ़ा जाता है, उसके लिए बढ़िया। [[cold]][frustrated] पर कम पढ़ी जाने वाली key लंबे समय तक stale रह सकती है। [[hint]]दूसरा तरीका, hinted handoff: R3 down था, तो एक पड़ोसी node ने उसका write एक hint की तरह संभाल कर रखा, [[handoff]]और R3 लौटते ही वो hint उसे सौंप दिया। [[cost]][thoughtful] कीमत: recovery के वक़्त hints का extra load।

## 5. Anti-entropy and Merkle trees
[[ae]][calm] तीसरा तरीका: anti-entropy। एक background process replicas को compare करके missing data copy करता है, बिना किसी fixed order के। [[problem]][curious] पर करोड़ों keys को एक-एक करके compare करना? बहुत महँगा। [[merkle]]इसलिए Merkle tree: keys को ranges में बाँटो, हर range का hash, फिर उन hashes का hash, ऊपर एक root तक। [[root]]दोनों replicas पहले सिर्फ़ root hash मिलाते हैं। अलग निकला? [[descend]]तो बस उस branch में नीचे उतरो जहाँ hash अलग है, [[range]][excited] और कुछ ही comparisons में वो एक range मिल जाती है जिसे sync करना है! [[who]][thoughtful] Cassandra और Riak, दोनों anti-entropy के लिए Merkle trees use करते हैं।

## 6. Quorums: why w + r > n
[[n]][curious] अब असली सवाल: कितने OK काफ़ी हैं? मान लो हर value n replicas पर है, [[w]]हर write को w nodes का OK चाहिए, [[r]]और हर read में r nodes से जवाब। [[rule]][serious] Rule simple है: w plus r, n से बड़ा होना चाहिए। [[trace]]Trace करते हैं: n five, w three, r three। Write R1, R2, R3 पर गया, read R3, R4, R5 से हुआ। [[overlap]][excited] देखा? R3 दोनों में है! तीन और तीन छह, nodes सिर्फ़ पाँच, तो एक node दोनों में होगा ही। [[fresh]][calm] यानी read के जवाबों में कम से कम एक नया value ज़रूर होगा।

## 7. Choosing n, w and r
[[common]][calm] सबसे common setup: n three, w two, r two। [[tol1]]एक node down हो, तो भी writes और reads दोनों चलते हैं। [[five]]n five, w three, r three, तो दो nodes तक down चल जाएँगे। [[tradeoff]][thoughtful] Reads ज़्यादा हों, तो w बराबर n और r बराबर one: reads सबसे तेज़, पर एक भी node down हुआ, तो writes fail। [[fewer]]और इतने nodes न मिलें, तो साफ़ error। [[slow]][excited] एक छुपा फायदा: कोई node मरा नहीं, बस धीमा है, तो उसका इंतज़ार ही नहीं, बाकी nodes से quorum पूरा। [[big]][serious] पर quorum जितना बड़ा, धीमे node से टकराने का chance उतना ज़्यादा, इसलिए quorums छोटे रखे जाते हैं।

## 8. So far
[[sofar]][calm] एक साँस लेते हैं। [[s1]]कोई leader नहीं, writes और reads कई replicas पर एक साथ। [[s2]]Down node की catch-up: read repair, hinted handoff, और Merkle trees वाली anti-entropy। [[s3]]और quorum: w plus r, n से बड़ा, तो read और write sets overlap करते हैं। [[cracks]][dramatic] सुनने में पक्का लगता है ना? [whispers] पर अब देखिए, ये गणित कहाँ-कहाँ टूटता है।

## 9. Sloppy quorums
[[cut]][dramatic] पहली दरार: sloppy quorum। Network कटा, और cart के home nodes R2 और R3 पहुँच से बाहर। सिर्फ़ R1 बचा, पर w two चाहिए। [[choice]][curious] अब? Error दें, या write ले लें? [[sloppy]]Sloppy quorum कहता है: पहुँच में जो भी node है, जैसे R4, जो इस cart का home ही नहीं, वो R2 का write hint की तरह रख ले। [[avail]][excited] दो OK, write successful! [[broken]][frustrated] पर दूसरी तरफ़ का reader R2 और R3 से पढ़े, तो दोनों पुराने। Overlap गया। [[durable]][thoughtful] Hinted handoff होने तक ये बस durability का भरोसा है, fresh read का नहीं। [[any]]Cassandra का consistency level ANY इसी तरह का option है।

## 10. A read during a write, and a half-done write
[[slow]][curious] अगली दो दरारें, एक ही trace में। Client version eight लिख रहा है, और अभी वो सिर्फ़ R1 तक पहुँचा है। [[ra]]उसी पल reader A ने R1 और R2 से पढ़ा: eight मिला। [[rb]][dramatic] फिर reader B ने R2 और R3 से पढ़ा: seven! [[back]]यानी एक ही user के लिए time उल्टा चल सकता है, Part two वाली monotonic reads problem। [[partial]][serious] अब मान लो write वहीं अटक गया: R1 पर eight, बाकी पर नहीं। Quorum नहीं मिला, तो client को "failed" बताया गया। [[norollback]][frustrated] पर R1 से eight हटाया नहीं जाता! आगे के reads कभी eight लौटाएँगे, कभी seven: यही था hook वाला भूत।

## 11. A stale restore, and measuring staleness
[[restore]][dramatic] अगली दरार: R2 पर eight था, उसकी disk खराब हुई, और उसे एक पुराने replica से restore किया गया, जिसमें seven था। [[count]][serious] अब eight सिर्फ़ R1 पर है। नया value रखने वाले nodes w से कम हो गए, और quorum की guarantee ख़त्म। [[rebal]]Rebalancing में भी nodes असहमत हो सकते हैं कि copy किन n nodes पर है। [[monitor]][thoughtful] तो पता कैसे करें कि data कितना stale है? [[lead]]Leader-based में आसान: log positions का फ़र्क ही lag है। [[noorder]][frustrated] पर leaderless में writes का कोई fixed order ही नहीं, तो ये नापना मुश्किल। [[repaironly]]और अगर सिर्फ़ read repair हो, तो कम पढ़ी जाने वाली value कितनी भी पुरानी हो सकती है।

## 12. Concurrent writes
[[two]][curious] और सबसे बड़ी दरार: concurrent writes। Asha और Ravi, एक ही पल में cart की एक ही key लिखते हैं। [[order]]Network delay से R1 पर पहले Asha पहुँचती है फिर Ravi, पर R2 पर उल्टा। [[diverge]][dramatic] हर replica बस आख़िरी write रखे, तो R1 पर Ravi का value, R2 पर Asha का, हमेशा के लिए अलग! [[lww]][thoughtful] Last write wins याद है? Timestamp देखो, बड़ा जीतेगा, Cassandra और ScyllaDB यही करते हैं। [[drop]][serious] पर हारने वाला write चुपचाप drop होता है, और clocks में skew हो, तो वो writes भी जो concurrent थे ही नहीं। [[need]]तो पहले पता हो कि दो writes सच में concurrent हैं या नहीं।

## 13. One region or many
[[single]][calm] उससे पहले, regions का सवाल। एक region में सारे n replicas, तो quorum के round trips कुछ milliseconds में। [[multi]]Cassandra और ScyllaDB में replicas कई regions में हों, तो write local coordinator को जाता है, [[forward]]जो हर remote region को बस एक बार forward करता है। [[local]][thoughtful] अब आप चुनते हैं: local quorum, यानी Mumbai के replicas का OK काफ़ी: तेज़, पर दूसरे region में stale reads possible। [[global]][serious] या global quorum, जो हर write में समंदर पार का round trip जोड़ता है, मान लो सौ milliseconds से भी ज़्यादा। [[riak]]Riak अलग रास्ता लेता है: quorum एक region के अंदर, और regions के बीच async, multi-leader जैसा।

## 14. Happens-before
[[hb]][curious] तो concurrent का मतलब क्या है? दो operations A और B के बीच तीन ही रिश्ते हो सकते हैं। [[ab]]A happens before B: B को A का पता था, उसने A पर build किया, तो B, A को overwrite कर सकता है। [[ba]]या उल्टा, B पहले हुआ। [[concurrent]][serious] या concurrent: किसी को दूसरे का पता ही नहीं था। तब ये conflict है, जिसे सुलझाना पड़ेगा। [[slow]][thoughtful] ध्यान दीजिए, ये घड़ी का खेल नहीं है। Network धीमा हो, तो seconds के फ़ासले वाले दो writes भी concurrent हो सकते हैं, [[knowledge]][excited] क्योंकि concurrency का मतलब है knowledge, time नहीं।

## 15. Version numbers, traced on a cart
[[rules]][calm] अब इसे एक replica पर पकड़ते हैं, version numbers से। Server हर write पर key का version बढ़ाता है, और client लिखते वक़्त वो version भेजता है जो उसने पढ़ा था। [[c1]][playful] Asha ने cart में milk डाला: version one। [[c2]]Ravi ने, बिना milk देखे, eggs डाले: version two। Server ने milk को overwrite नहीं किया, दोनों को siblings की तरह रखा। [[c3]]Asha ने flour जोड़ा, पर उसने version one देखा था: तो milk flour, version three, सिर्फ़ milk की जगह लेता है, eggs बचा रहता है। [[c4]]Ravi ने दोनों siblings merge किए, paneer जोड़ा, और version two के साथ भेजा: version four। [[law]][thoughtful] नियम: client जिस version पर खड़ा था, उस तक के values overwrite होते हैं, उससे नए siblings बने रहते हैं।

## 16. Merging siblings, and tombstones
[[union]][curious] Siblings मिले, तो merge कैसे करें? Cart के लिए: union। Milk flour और eggs milk paneer, मिलाकर milk, flour, eggs, paneer। [[remove]][thoughtful] पर Part three में देखा था, सिर्फ़ union हो, तो हटाया हुआ item वापस आ जाता है। [[tomb]][serious] हल है tombstone: eggs को मिटाओ मत, एक marker लिखो: eggs, version five पर, deleted। [[merge2]]Merge में tombstone दिखा, तो eggs बाहर, चाहे किसी पुराने sibling में हो। [[keep]][dramatic] पर tombstone कब तक रखें? Cassandra default में दस दिन रखता है। उस बीच कोई replica repair न हुआ, और tombstone मिट गया, तो पुराना eggs फिर ज़िंदा! [[crdt]][calm] Riak के CRDT data types ये हिसाब अपने-आप रखते हैं।

## 17. Version vectors
[[many]][curious] पर ये एक replica पर था, leaderless में writes कई replicas पर आते हैं। [[vv]]तो एक number काफ़ी नहीं: हर replica का अपना counter, और इन सबका set कहलाता है version vector। [[cmpa]]R1 three, R2 one, versus R1 two, R2 two: कोई भी दूसरे से पूरा बड़ा नहीं, तो concurrent, siblings रखो। [[cmpb]]R1 three, R2 two, versus R1 two, R2 two: हर entry बड़ी या बराबर, तो ये नया है, overwrite safe। [[ctx]][calm] Client read में vector पाता है और अगले write के साथ वापस भेजता है, Riak इसे causal context कहता है, [[dotted]][thoughtful] और अंदर dotted version vectors use करता है।

## 18. Recap
[[r1]][calm] तो Part four का सार: leaderless में client कई replicas को लिखता और पढ़ता है, और पीछे रहा node read repair, hints और anti-entropy से पकड़ता है। [[r2]]w plus r, n से बड़ा, तो overlap, पर sloppy quorums, अधूरे writes और stale restores से पुराना data फिर भी दिख सकता है। [[r3]]Concurrency का मतलब knowledge है, और version numbers, version vectors और tombstones उसे पकड़ते हैं। [[look]][warm] और पूरा Chapter six एक नज़र में: leader और failover, replication lag, multi-leader के conflicts, और अब leaderless quorums। [[next]][excited] अगले chapter में, data इतना बड़ा कि एक machine में न समाए: Chapter seven, Sharding। [[thanks]][calm] देखने के लिए शुक्रिया।
