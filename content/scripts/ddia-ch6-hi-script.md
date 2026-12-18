# DDIA Chapter 6 — Hinglish narration

---

## 1. Hook (title)
[[post]]आपने एक comment post किया, page refresh किया, और comment गायब। [[nobug]]Code में कोई bug नहीं था। [[copy]]बस आपका read एक ऐसी copy पर गया जिस तक आपका write अभी पहुँचा ही नहीं था। [[ch]]Chapter six इसी के बारे में है: replication, यानी एक ही data को कई machines पर रखना। [[hard]]एक बार copy करना आसान है, मुश्किल है बदलते data को सब copies में sync रखना।

## 2. Why keep copies
[[why]]Data की copies रखते क्यों हैं? [[avail]]पहला, availability: एक machine या पूरा zone गिर जाए, तब भी system चलता रहे। [[dur]]दूसरा, durability: disk हमेशा के लिए चली जाए, तब भी data बचा रहे। [[lat]]तीसरा, latency: data को users के पास रखो। [[scale]]चौथा, read scaling: reads को कई replicas पर बाँट दो। [[fam]]इसके तीन बड़े तरीके हैं: single-leader, multi-leader, और leaderless। [[backup]]और याद रखिए, replica backup नहीं है: गलती से delete किया, तो हर replica पर delete हो जाएगा।

## 3. Leaders and followers
[[leader]]सबसे common design है single-leader। [[writes]]सारे writes एक node पर जाते हैं, जिसे leader कहते हैं। [[log]]Leader हर change को एक replication log में लिखता है, [[follow]]और followers वही changes उसी order में apply करते हैं। [[reads]]Reads किसी भी replica से हो सकते हैं, लेकिन writes सिर्फ़ leader पर। [[who]]PostgreSQL, MySQL और Kafka, सब यही model use करते हैं।

## 4. Synchronous or asynchronous
[[ok]]सवाल ये है: leader client को OK कब बोले? [[sync]]Synchronous follower में leader wait करता है जब तक follower confirm न करे, तो data पक्का दो जगह है। [[stall]]लेकिन वो follower अटक गया, तो हर write अटक जाएगा। [[async]]Asynchronous में leader wait नहीं करता, तेज़ है, पर follower पीछे रह सकता है। [[semi]]इसलिए ज़्यादातर systems semi-synchronous चलाते हैं: एक follower sync, बाकी async, तो latest data हमेशा कम से कम दो nodes पर रहता है।

## 5. Catching up
[[new]]नया follower जोड़ना हो, तो files बस copy नहीं कर सकते, वो बदलती रहती हैं। [[snap]]पहले leader का consistent snapshot लो, [[pos]]उसकी exact log position note करो, [[after]]फिर उस position के बाद के सारे changes माँगो। [[live]]Backlog खत्म हुआ, और follower live हो गया। [[crash]]Follower crash होकर लौटे, तो भी यही: बस अपनी last position के बाद का log माँगता है, इसलिए leader को उतना log संभाल कर रखना पड़ता है।

## 6. Failover
[[dies]]असली मुश्किल तब है जब leader ही मर जाए। [[detect]]पहले detect करो, आमतौर पर timeout से, [[promote]]फिर सबसे up-to-date follower को leader बनाओ, [[route]]और writes उसकी तरफ़ भेजो। [[lost]]Async replication में नए leader के पास पुराने leader के आख़िरी writes नहीं होते, तो confirmed writes भी खो सकते हैं। [[github]]GitHub पर एक पीछे चल रहे follower को promote किया गया, उसने पुराने IDs दोबारा दे दिए, और private data गलत users को दिख गया। [[split]]और अगर दोनों nodes ख़ुद को leader मानें, तो split brain होता है, और data corrupt होता है।

## 7. What goes in the log
[[ship]]Leader changes भेजता कैसे है? [[stmt]]पहला तरीका, SQL statement ही भेज दो, लेकिन NOW या RANDOM हर replica पर अलग value देंगे। [[wal]]दूसरा, write-ahead log के raw bytes भेजो, पर तब हर node पर same database version चाहिए, PostgreSQL यही करता है। [[logical]]तीसरा, logical log: हर row का बदला हुआ data। [[cdc]]ये storage से अलग है, upgrades आसान बनाता है, और change data capture भी इसी को पढ़ता है।

## 8. Replication lag
[[lag]]Async followers पीछे रहते हैं, आमतौर पर एक second से कम, पर load में minutes तक। [[eventual]]इसे eventual consistency कहते हैं, और eventually की कोई upper limit नहीं है। [[ryw]]पहली problem: अपना ही write न दिखे। Fix: user का अपना data leader से पढ़ो। [[mono]]दूसरी: comment दिखा, फिर अगले refresh पर गायब, जैसे time पीछे चला गया। Fix: हर user को एक ही replica पर pin करो। [[prefix]]तीसरी: जवाब सवाल से पहले दिख जाए। Fix: related writes एक ही shard पर।

## 9. Multi-leader
[[multi]]अब, अगर हर region में अपना leader हो? [[local]]Writes local होते हैं, तेज़, और एक region गिरे तो बाकी चलते रहें। [[phone]]आपका phone भी एक leader है: calendar offline edit होता है और बाद में sync। [[docs]]Google Docs या Figma में हर खुला tab एक replica है। [[conf]]कीमत ये है कि दो leaders एक ही record को एक साथ बदल सकते हैं, और conflict बन जाता है। [[avoid]]इसलिए जब तक ज़रूरत न हो, multi-leader से बचिए।

## 10. Resolving conflicts
[[title]]एक user title को B करता है, दूसरा C, दो अलग leaders पर। [[concur]]ये concurrent हैं: clock से मतलब नहीं, बस किसी को दूसरे का पता नहीं था। [[lww]]Last write wins में बड़ा timestamp जीतता है, बाकी writes चुपचाप drop हो जाते हैं। [[sib]]या दोनों versions रखो, और app को merge करने दो। [[cart]]पर naive merge भी गलत होता है: cart से हटाए items union में वापस आ जाते हैं। [[crdt]]CRDTs deletions भी याद रखते हैं, तो हर replica एक ही result पर पहुँचता है।

## 11. Leaderless quorums
[[none]]तीसरा family: कोई leader ही नहीं, Dynamo style, जैसे Cassandra। [[write]]Client तीन replicas को write भेजता है, और दो का OK काफ़ी है। [[read]]Read भी दो replicas से होता है, और सबसे नया version जीतता है। [[overlap]]Rule है w plus r, n से बड़ा हो, तो read और write sets overlap करते हैं। [[repair]]पुरानी copy read repair, hinted handoff, या background anti-entropy से ठीक होती है। [[not]]फिर भी, quorum stale reads कम करता है, ख़त्म नहीं।

## 12. Recap
[[r1]]तो, single-leader समझने में आसान है, पर failover मुश्किल। [[r2]]Async replication तेज़ है, जब तक कुछ fail न हो। [[r3]]Lag के लिए read-your-writes और monotonic reads जैसी guarantees सोचिए। [[r4]]Multi-leader और leaderless में conflicts तय हैं, तो उन्हें resolve करने का plan रखिए। [[next]]अगले chapter में, data इतना बड़ा कि एक machine में न आए, तो उसे sharding से बाँटेंगे। [[thanks]]देखने के लिए शुक्रिया।
