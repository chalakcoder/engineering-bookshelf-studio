# DDIA Chapter 4, Part 2 — Hinglish narration

---

## 1. Hook (title)
[[num]][curious] सोचिए, दो सौ छप्पन terabytes का data है... और उसमें से बस एक order ढूँढना है। [[four]][dramatic] कितने कदम लगेंगे? हज़ारों? नहीं... बस चार! [[btree]][thoughtful] ये कमाल है B-tree का, जो nineteen seventy में आया, और आज भी PostgreSQL, MySQL, Oracle, सबके अंदर बैठा है। [[ch]][calm] ये है Chapter four, Storage and Retrieval, का Part two: B-trees versus LSM-trees। [[rival]][playful] Part one का हीरो LSM-tree था, जो बस append करता है। [[promise]][excited] आज उसका सबसे पुराना rival, जो data को उसी जगह update करता है... और फिर दोनों का आमने-सामने मुकाबला!

## 2. Pages, not segments
[[recall]][calm] पहले याद कीजिए: LSM अलग-अलग size के segments बनाता है, एक बार लिखे, फिर कभी नहीं बदले। [[pages]][curious] B-tree बिलकुल उल्टा सोचता है। Disk को fixed-size pages में बाँट दो, आम तौर पर four से sixteen kilobytes के। [[addr]]हर page का एक number होता है, जैसे disk पर उसका पता। [[refs]]Page के अंदर keys, और साथ में दूसरे pages के references, यानी pointers, पर memory में नहीं, disk पर। [[inplace]][serious] और सबसे बड़ा फ़र्क़: value बदली, तो वही page उसी जगह overwrite। [[hw]][thoughtful] ये design hardware से मेल खाता है, क्योंकि disk भी fixed-size blocks में ही पढ़ती-लिखती है।

## 3. Tracing a lookup: order 251
[[app]][playful] हमारा running example: food-delivery app की orders table, और हमें चाहिए order two fifty-one। [[root]]शुरुआत root page से। उसमें keys हैं: hundred, two hundred, three hundred, four hundred। [[range]][curious] Two fifty-one कहाँ गिरेगा? दो सौ और तीन सौ के बीच, तो उसी बीच वाला pointer पकड़ो। [[inner]]अगला page सिर्फ़ two hundred से three hundred की range संभालता है, उसमें two fifty और two seventy के बीच वाला pointer। [[leaf]]और अब leaf page, जहाँ two fifty-one की value रखी है। [[three]][excited] तीन page reads, और order हाथ में! [[scan]][calm] Range चाहिए, तो भी यही रास्ता: पहली key ढूँढो, फिर leaves में आगे पढ़ते जाओ।

## 4. Branching factor: why so shallow
[[bf]][curious] अब वो चार कदम का जादू। एक page में जितने child pointers, उसे branching factor कहते हैं, आम तौर पर कई सौ। [[l1]][calm] मान लो पाँच सौ। Root से एक कदम: पाँच सौ pages। [[l2]]दूसरा कदम: ढाई लाख। [[l3]]तीसरा: साढ़े बारह करोड़। [[total]][excited] चौथा कदम: बासठ billion pages, four kilobyte वाले, यानी करीब दो सौ छप्पन terabytes! [[log]][thoughtful] Tree हमेशा balanced रहता है, depth log n से बढ़ती है, तो data पाँच सौ गुना हो, तब भी बस एक कदम और। [[cache]]और ऊपर के pages अक्सर memory में ही रहते हैं, तो disk तक के reads और भी कम।

## 5. Insert 334: the page split
[[new]][curious] अब नया order आया: three thirty-four। [[find]]Lookup वाला ही रास्ता, और पहुँचे उस leaf पर, जिसमें three thirty-three से three forty-four तक की keys हैं। [[full]][frustrated] पर page पूरा भरा है, three thirty-four के लिए जगह ही नहीं! [[split]][calm] तो page को दो आधे-भरे pages में तोड़ो: एक में three thirty-three से three thirty-five, दूसरे में three thirty-seven से आगे। [[parent]]फिर parent page में नई boundary, three thirty-seven, और नया pointer। [[ripple]][dramatic] Parent भी भरा हो? तो वो भी split, और ये ऊपर तक जा सकता है। [[grow]][thoughtful] Root split हो, तो उसके ऊपर नया root बनता है: B-tree नीचे नहीं, ऊपर से लंबा होता है, इसीलिए हमेशा balanced।

## 6. A crash in the middle of a split
[[three]][serious] अब ध्यान से देखिए: उस एक split में तीन pages लिखने पड़े। दो halves, और parent। [[crash]][dramatic] और दूसरा page लिखते ही... बिजली गई! [[orphan]][frustrated] नया half disk पर है, पर parent उसे जानता ही नहीं: orphan page। [[torn]][whispers] या इससे बुरा: sixteen kilobyte का page आधा ही लिखा गया, आधा पुराना। इसे torn page कहते हैं। [[corrupt]][sighs] नतीजा: tree corrupt, और order three thirty-four शायद हमेशा के लिए ग़ायब। [[lsm]][thoughtful] LSM को ये डर कम है, क्योंकि वो पुरानी files कभी overwrite ही नहीं करता।

## 7. The write-ahead log saves the tree
[[wal]][calm] हल है write-ahead log, जिसे redo log भी कहते हैं। [[first]]Page छूने से पहले, change एक append-only file में लिखो: page forty-two split, three thirty-four डाला। [[fsync]]और fsync करो, यानी disk पर पक्का। [[then]]उसके बाद ही असली pages बदलो। [[replay]][excited] Crash हुआ? Restart पर WAL replay करो, और tree फिर से consistent! [[lazy]][thoughtful] Bonus: durability WAL ने दे दी, तो बदले हुए pages memory में रुक सकते हैं, और disk पर आराम से, batch में जाएँ। [[real]]PostgreSQL इसे WAL कहता है, InnoDB redo log, और torn pages से बचने के लिए InnoDB हर page पहले एक doublewrite area में भी लिखता है।

## 8. Copy-on-write: never overwrite
[[cow]][curious] पर WAL अकेला रास्ता नहीं। LMDB जैसे databases page overwrite ही नहीं करते। [[copy]]Leaf बदलना है? उसकी नई copy किसी नई जगह लिखो। [[up]]अब parent को नए leaf की तरफ़ point करना है, तो parent की भी नई copy, और ऐसे ही root तक। [[swap]][excited] आख़िर में एक atomic step: root pointer नए root पर। Crash बीच में हुआ? पुराना tree पूरा सही सलामत! [[snap]][thoughtful] और जो reader पुराने root से पढ़ रहा था, उसे एक consistent snapshot मिलता रहता है, यही idea Chapter eight के snapshot isolation में काम आएगा। [[cost]][calm] कीमत: हर छोटे change पर पूरा path दोबारा लिखना।

## 9. Latches, and smarter B-trees
[[threads]][curious] अब Diwali sale: सौ threads एक साथ tree पढ़ और बदल रहे हैं। [[half]][dramatic] एक thread page split कर रहा है, और दूसरा ठीक उसी पल आधा-बदला page पढ़ ले, तो गलत जवाब! [[latch]][calm] इसलिए हर page पर latch, यानी हल्का सा lock: बदलते वक़्त exclusive, पढ़ते वक़्त shared। [[lsmeasy]][thoughtful] LSM में ये सिरदर्द कम: merging background में होती है, और पुराने segments को नए से एक झटके में बदल दिया जाता है। [[abbr]]और B-tree की कुछ tricks: interior pages में पूरी key नहीं, बस boundary बताने लायक छोटा हिस्सा, तो एक page में ज़्यादा pointers, और tree और छोटा। [[sib]]और हर leaf में बगल वाले leaf का pointer, ताकि range scan parent पर लौटे बिना आगे बढ़ता रहे।

## 10. So far
[[sofar]][calm] एक साँस लेते हैं। अब तक: [[s1]]fixed-size pages, root से leaf तक बस कुछ कदम। [[s2]]भरा page split होता है, और tree ऊपर से बढ़ता है। [[s3]]Crash से बचाव: WAL, या copy-on-write। [[s4]]और concurrency के लिए latches। [[fight]][dramatic] अब असली मुकाबला... [excited] B-tree versus LSM-tree, कौन किस बात में जीतता है?

## 11. Reads vs writes: the rule of thumb
[[rule]][curious] पहला round: speed। [[lsmw]]LSM का write बस memory में insert और log में append, तो writes तेज़। [[btr]]B-tree में हर key की ठीक एक जगह है, तो read सीधा एक path। [[lsmr]][frustrated] LSM में read को memtable, फिर कई segments देखने पड़ सकते हैं, Bloom filters के बावजूद। और range scan में तो हर segment से merge करना पड़ता है। [[thumb]][calm] तो rule of thumb: write-heavy हो तो LSM, read-heavy हो तो B-tree। [[test]][serious] पर benchmarks workload पर बहुत depend करते हैं, अपने असली workload पर test किए बिना फ़ैसला मत कीजिए।

## 12. Sequential beats random, even on SSDs
[[hdd]][curious] LSM के writes तेज़ क्यों? Spinning disk पर साफ़ है: random write के लिए head को घूमकर सही जगह जाना पड़ता है, sequential में बस लिखते जाओ। [[ssd]][thoughtful] पर SSD में तो कोई head नहीं, फिर भी फ़र्क़? हाँ! [[pagesb]]Flash four kilobyte के pages में लिखता है, पर erase सिर्फ़ बड़े blocks में होता है, करीब five twelve kilobytes। [[mixed]][frustrated] B-tree के random overwrites से हर block में valid और stale pages मिल जाते हैं, तो erase से पहले SSD को valid pages कहीं और copy करने पड़ते हैं: garbage collection। Bandwidth भी गई, और flash भी घिसा। [[clean]][excited] LSM का segment पूरे blocks भरता है, और compaction के बाद delete हो, तो पूरा block साफ़, कोई copying नहीं।

## 13. Write amplification, in numbers
[[wa]][curious] अब एक number, जो हर storage engineer को पता होना चाहिए: write amplification। एक app write के लिए disk पर कितने bytes लिखे गए? [[bt]][calm] Order का status बदला, सौ bytes का change। B-tree: WAL में सौ bytes, फिर पूरा eight kilobyte page दोबारा, यानी करीब अस्सी गुना! [[ls]]LSM: log में एक बार, flush में एक बार, फिर हर compaction उसे दोबारा लिखता है। मान लो पाँच बार, तो करीब सात गुना, और compression से और कम। [[why]][serious] फ़र्क़ क्यों पड़ता है? Disk की bandwidth fixed है: जितना amplification, उतने कम writes per second, और SSD उतनी जल्दी घिसेगी। [[trap]][playful] और एक trap: खाली LSM पर benchmark चलाओ, तो सब तेज़ लगता है। असली कीमत तब दिखती है, जब compaction शुरू होता है।

## 14. Disk space and fragmentation
[[space]][curious] तीसरा round: disk space। [[frag]][frustrated] B-tree में splits के बाद pages आधे खाली छूट जाते हैं, और deletes के बाद भी जगह बिखरी रहती है: fragmentation। [[vacuum]]PostgreSQL में तो ये कचरा साफ़ करने के लिए VACUUM चलाना पड़ता है। [[compact]][excited] LSM files compaction में बार-बार दोबारा लिखी जाती हैं, तो बिखराव नहीं, और sorted data compress भी बढ़िया होता है। [[ghost]][whispers] पर एक छुपा पेच: LSM में delete बस एक tombstone है। [[gdpr]][serious] पुरानी value नीचे के levels में तब तक पड़ी रहती है, जब तक tombstone हर level तक merge न हो जाए। User बोले "मेरा data मिटाओ", तो GDPR के हिसाब से ये बड़ा सवाल है।

## 15. Compaction vs live traffic
[[bg]][calm] चौथा round: predictability। [[share]]Compaction background में चलता है, पर disk वही है, bandwidth वही। [[spike]][frustrated] Diwali sale के peak पर compaction भी चल रहा हो, तो कुछ requests अचानक slow: average ठीक, पर p ninety-nine latency में spikes। [[behind]][dramatic] और अगर writes इतनी तेज़ आएँ कि compaction पीछे छूट जाए? Unmerged segments बढ़ते जाएँगे, reads धीमे, disk भरती जाएगी। [[stall]][serious] इसीलिए RocksDB ऐसे में writes को धीमा या रोक देता है: ये backpressure है। [[pred]][calm] B-tree ज़्यादा predictable है, और हर key की एक ही जगह होने से transactions के locks भी सीधे वहीं लग जाते हैं।

## 16. Who runs what
[[who]][calm] तो दुनिया में कौन क्या चलाता है? [[btlist]]B-tree: PostgreSQL, MySQL का InnoDB, SQL Server, Oracle, यानी ज़्यादातर relational databases। [[lsmlist]][excited] LSM: RocksDB, Cassandra, ScyllaDB, HBase, write-heavy दुनिया के हीरो। [[myrocks]][curious] और एक मज़ेदार मोड़: MyRocks। Facebook ने MySQL के नीचे InnoDB की जगह RocksDB लगा दिया, ताकि वही data कम disk में आए, और SSD कम घिसे। [[blend]][thoughtful] कई engines तो दोनों ideas मिलाते भी हैं। [[pick]]तो सवाल कभी "कौन बेहतर" नहीं, बल्कि "मेरे workload के लिए कौन"।

## 17. Recap
[[r1]][calm] तो Part two का सार: B-tree fixed-size pages का balanced tree है, जो कुछ ही कदमों में किसी भी key तक पहुँचता है। [[r2]]Insert पर page split, और tree ऊपर से बढ़ता है। [[r3]]Crash से बचाव WAL या copy-on-write, concurrency के लिए latches। [[r4]][serious] Showdown में: LSM writes, compression और SSD-friendliness में आगे, B-tree reads और predictability में। [[r5]]Write amplification और compaction की असली कीमत, लंबे benchmark में ही दिखती है। [[next]][warm] अगले part में: एक table पर कई indexes, full-text search, और vectors से meaning के हिसाब से search। [[thanks]]देखने के लिए शुक्रिया।
