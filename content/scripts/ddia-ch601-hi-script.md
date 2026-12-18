# DDIA Chapter 6, Part 1 — Hinglish narration

---

## 1. Hook (title)
[[leak]][curious] सोचिए, आप GitHub खोलते हैं... और screen पर किसी और का private data दिख रहा है। [[nohack]][dramatic] कोई hacker नहीं था, कोई चोरी नहीं। [[promote]][thoughtful] बस एक database follower, जो थोड़ा पीछे चल रहा था, उसे leader बना दिया गया। [[ch]][calm] ये है Chapter six, Replication, का Part one: leaders और followers। [[promise]][excited] आज हम एक-एक step trace करेंगे: write कैसे बहता है, नया follower कैसे जुड़ता है, और leader मरे तो क्या-क्या टूटता है!

## 2. One leader, one order
[[app]][playful] हमारा running example: एक food-delivery app, जिसका orders database तीन machines पर है। [[leader]]एक node leader है, बाकी दो followers। [[write]][calm] Order आया, तो write सिर्फ़ leader पर। Leader पहले अपने storage में लिखता है, [[log]]फिर उस change को replication log में position ten forty-one पर डालता है। [[stream]]Followers वही log पढ़ते हैं और बिलकुल उसी order में apply करते हैं, और reads किसी भी copy से। [[order]][serious] Order इतना ज़रूरी क्यों? Wallet में सौ रुपये: पहले सौ जोड़ो फिर double करो, तो चार सौ, उल्टा करो, तो तीन सौ! [[who]][thoughtful] PostgreSQL, MySQL, MongoDB, Kafka, सब इसी model पर चलते हैं।

## 3. Synchronous: the leader waits
[[ok]][curious] असली सवाल: leader customer को "order placed" कब बोले? [[sync]]Synchronous replication में leader रुकता है। [[send]]Change follower one को भेजा, [[ack]]follower ने लिखा और ack भेजा, [[reply]]तब जाकर client को OK। [[safe]][calm] फायदा: OK मिलते ही order दो machines पर है, leader की disk जल जाए तो भी order safe। [[stall]][frustrated] पर कीमत? हर write उतना ही slow, जितना वो follower। और अगर follower reboot हो रहा हो, या network अटका हो, [dramatic] तो हर एक write रुक जाता है। [thoughtful] इसीलिए सारे followers को sync रखना practically नामुमकिन है।

## 4. Asynchronous: fast, until it isn't
[[async]][excited] Asynchronous में leader wait ही नहीं करता: अपने storage में लिखा, और तुरंत OK! [[behind]]Followers पीछे-पीछे आते हैं, आमतौर पर milliseconds में, पर load या network issue में minutes तक। [[trace]][serious] ये trace देखिए: leader ने ten forty-three, forty-four और forty-five, तीनों पर OK दे दिया, [[f1]]पर follower one अभी ten forty-two पर ही है... [[crash]][dramatic] और leader crash! [[gone]][sighs] तीन orders, जिनका confirmation customers के phone पर है, बाकी किसी copy पर हैं ही नहीं। [[still]][thoughtful] फिर भी async बहुत common है, खासकर जब followers बहुत हों, या दूर regions में।

## 5. Semi-synchronous
[[semi]][calm] बीच का रास्ता है semi-synchronous। [[one]]एक follower sync, बाकी async। [[two]]तो हर confirmed write कम से कम दो nodes पर रहता है। [[swap]]Sync follower slow हो जाए, तो किसी async follower को sync बना दो। [[mysql]][thoughtful] MySQL के semi-sync में एक twist है: ack timeout तक नहीं आया, तो leader चुपचाप async पर लौट आता है। Availability बची, guarantee गई। [[pg]]PostgreSQL में आप तय करते हैं कि कितने standbys sync हों। [[quorum]][curious] और अगर पाँच में से तीन का wait करो? वो quorum है, Part four में मिलेंगे।

## 6. Adding a new follower
[[new]][curious] Traffic बढ़ा, चौथी copy चाहिए। [[naive]]Files copy कर लें? नहीं, copy के दौरान data बदल रहा है, आधी files पुरानी, आधी नई। और database lock किया, तो पूरा app बंद। [[snap]][calm] सही तरीका: बिना lock किए leader का consistent snapshot लो, [[pos]]और note करो कि वो snapshot log की किस position का है, मान लो five thousand। [serious] Position एक भी गलत, तो changes चुपचाप छूटेंगे या दो बार लगेंगे। [[catch]]Copy होने तक leader fifty-three hundred पर है, तो follower five thousand one से fifty-three hundred तक के changes माँगता है। [[live]][excited] Backlog खत्म, follower live! [[names]]PostgreSQL में ये position LSN कहलाती है, MySQL में binlog coordinates या GTID।

## 7. When a follower crashes
[[crash]][playful] Follower two की बिजली गई। [pause] कोई बात नहीं। [[last]][calm] हर follower अपनी disk पर याद रखता है कि आख़िरी apply किया change कौन सा था, मान लो eight eighty-two। [[ask]]वापस आया, और leader से बोला: eight eighty-two के बाद का सब भेजो। [[apply]]Backlog apply हुआ, फिर से live। [[keep]][thoughtful] पर इसका मतलब, leader को वो पुराना log तब तक रखना पड़ेगा, जब तक हर follower उसे ले न ले। [[full]][frustrated] PostgreSQL के replication slots ठीक यही करते हैं, और कोई follower हमेशा के लिए गायब हो जाए, तो leader की disk भर सकती है। [[reseed]]और log पहले delete हुआ, तो follower snapshot से दोबारा बनेगा।

## 8. So far
[[sofar]][calm] एक साँस लेते हैं। अब तक: [[s1]]एक leader, सारे writes, एक ordered log। [[s2]]Sync मतलब safe पर slow, async मतलब तेज़ पर risky, और semi-sync बीच में। [[s3]]नया follower: snapshot, position, catch-up। [[s4]]Follower crash: अपनी position से resume। [[dies]][dramatic] लेकिन अब वो सवाल, जिससे हर DBA डरता है... [whispers] अगर leader ही मर जाए तो?

## 9. Detecting a dead leader
[[dead]][curious] Leader मर गया, ये पता कैसे चले? [[nosig]]कोई node मरते वक़्त अलविदा message नहीं भेजता। [[hb]][calm] तो nodes बार-बार एक दूसरे को heartbeat भेजते हैं, [[timeout]]और मान लो thirty seconds तक कोई जवाब नहीं, तो leader dead declare। [[maybe]][thoughtful] पर ज़रा रुकिए: जवाब न आना और मर जाना, एक बात नहीं है। हो सकता है leader overload में हो, garbage collection pause में अटका हो, या बस network का एक हिस्सा कटा हो। [[ch9]][serious] Chapter nine में देखेंगे कि distributed system में ये पक्का जानना ही नामुमकिन है।

## 10. Choosing and reconfiguring
[[choose]][serious] Step two: नया leader चुनो। [[best]]सबसे अच्छा candidate वो follower है जिसकी log position सबसे आगे हो, ताकि सबसे कम data खोए। [[how]]या तो बचे हुए replicas vote करके majority से चुनते हैं, या एक controller node appoint करता है। [[consensus]][thoughtful] सबको एक ही leader पर agree कराना असल में consensus problem है, Chapter ten में। [[reconf]][calm] Step three: reconfigure। Clients के writes नए leader पर, और बाकी followers अब नए leader का log पढ़ें। [[old]][dramatic] और पुराना leader लौटे, तो उसे मानना होगा कि अब वो follower है। [[real]]MongoDB replica sets ये ख़ुद करते हैं, PostgreSQL में अक्सर Patroni जैसा tool।

## 11. Lost writes, and the leader who returns
[[pain]][curious] अब failover का पहला दर्द। [[newl]]Follower one, जो ten forty-two पर था, leader बना, और नए orders को ten forty-three और forty-four दे दिए। [[ret]][dramatic] तभी पुराना leader वापस आता है। उसकी disk पर भी ten forty-three से forty-five हैं, पर बिलकुल अलग orders! [[clash]]एक ही position, दो अलग history। [[discard]][serious] आम हल: पुराने leader के वो unreplicated writes फेंक दो। PostgreSQL में pg rewind यही करता है। [[broken]][sighs] यानी जिन customers को "order confirmed" मिला था, उनके orders चुपचाप ग़ायब। Durability का वादा टूट गया।

## 12. The GitHub incident, traced
[[github]][serious] और अब hook वाली कहानी, step by step। [[ids]]GitHub के MySQL database में नई rows को auto-increment IDs मिलते थे। [[redis]]यही IDs एक Redis store में भी इस्तेमाल होते थे, database के बाहर। [[lag]]Leader कुछ IDs दे चुका था, जो एक पीछे चल रहे follower तक पहुँचे ही नहीं थे। [[promote]][dramatic] वही follower promote हुआ, उसका counter पीछे था, तो उसने वही IDs नई rows को दोबारा दे दिए! [[mix]][frustrated] Redis में उन IDs से पुराना data जुड़ा था, और नतीजा: कुछ private data गलत users तक पहुँच गया। [[lesson]][thoughtful] सबक: writes फेंकना तब और ख़तरनाक है, जब database के बाहर के systems उसी data पर भरोसा कर रहे हों।

## 13. Split brain and fencing
[[split]][dramatic] दूसरा बड़ा ख़तरा: split brain। [[two]]Network कुछ देर कटा, follower leader बन गया, पर पुराना leader भी ज़िंदा है, और दोनों writes ले रहे हैं। [[corrupt]][frustrated] Single-leader system में conflicts सुलझाने का कोई तरीका होता ही नहीं, तो data lost या corrupt। [[fence]][serious] बचाव है fencing: दो leaders दिखें, तो एक को ज़बरदस्ती बंद करो, कभी-कभी सीधे power काटकर, जिसे STONITH कहते हैं, shoot the other node in the head। [[both]][sighs] पर जल्दबाज़ी वाला design दोनों को ही बंद कर सकता है! [[tokens]][curious] बेहतर तरीका, fencing tokens, Chapter nine में।

## 14. The timeout dilemma
[[dilemma]][thoughtful] और वो thirty seconds का timeout, सही कितना हो? [[long]]बहुत लंबा, तो leader मरा पड़ा है, हर write fail हो रहा है, और recovery धीमी। [[short]][frustrated] बहुत छोटा, तो Diwali sale का load spike आया, leader का जवाब थोड़ा late हुआ, और बेवजह failover! [[worse]][dramatic] अब नया leader catch-up कर रहा है, load वैसा ही है, और system पहले से भी बुरी हालत में। [[manual]][calm] इन्हीं वजहों से, automatic failover होने के बावजूद, कई ops teams leader बदलना हाथ से करना पसंद करती हैं। [[nofix]]इसका कोई आसान हल नहीं है।

## 15. Statement-based replication
[[how]][curious] अब अंदर चलते हैं: replication log में असल में जाता क्या है? [[stmt]]पहला तरीका, statement-based: जो SQL leader पर चला, वही text followers को भेज दो। छोटा और सरल। [[now]][frustrated] पर NOW या RAND हर replica पर अलग value देंगे। [[autoinc]]Auto-increment, या ऐसा update जो मौजूदा data पर depend करे, उसे हर replica पर बिलकुल same order में चलाना पड़ेगा, यानी concurrent transactions पर रोक। [[trig]]Triggers और stored procedures के side effects भी अलग निकल सकते हैं। [[fix]][thoughtful] Leader NOW की जगह fixed value डाल सकता है, पर edge cases बहुत हैं। [[who]]MySQL five point one से पहले यही चलता था, आज default row-based है।

## 16. Write-ahead log shipping
[[wal]][calm] दूसरा तरीका: write-ahead log shipping। [[already]]Storage engine हर change पहले से एक append-only log में लिखता है, crash recovery के लिए। [[ship]]तो वही log followers को भेज दो, और follower वही data structures बना लेता है। [[pg]]PostgreSQL की streaming replication और Oracle यही करते हैं। [[bytes]][thoughtful] पर ये log बहुत low-level है: किस disk block के किन bytes में क्या बदला। [[version]][frustrated] Storage format बदला, तो leader और follower का version same होना ज़रूरी, और upgrade के लिए अक्सर downtime। [[ideal]][curious] अगर log versions के पार चल पाता, तो पहले followers upgrade करो, फिर failover, और zero downtime!

## 17. Logical logs and CDC
[[logical]][excited] तीसरा तरीका: logical, यानी row-based log। [[ins]]Insert हो, तो पूरी row की values। [[del]]Delete हो, तो बस primary key, update हो, तो key और बदले हुए columns, और transaction के अंत में एक commit record। [[decouple]][calm] ये storage internals से अलग है, तो leader और follower के versions अलग हों, तब भी चलेगा। [[cdc]]बाहर के systems भी इसे आसानी से पढ़ते हैं: यही change data capture है, जैसे Debezium, MySQL binlog या Postgres logical decoding से data warehouse तक। [[trigger]][thoughtful] पूरा control चाहिए? Trigger-based replication: trigger हर change को एक अलग table में लिखता है, और बाहर का process उसे आगे भेजता है। Flexible, पर slow और bug-prone।

## 18. Recap
[[r1]][calm] तो Part one का सार: एक leader, एक ordered log, और followers उसी order में। [[r2]]Sync durability देता है, async speed, पर async में confirmed writes भी खो सकते हैं। [[r3]]नया follower: snapshot और उसकी exact log position। [[r4]][serious] Failover सबसे नाज़ुक है: lost writes, reused IDs, split brain, और timeout का dilemma। [[r5]]Log statement, WAL या logical हो सकता है, और logical log ही CDC की नींव है। [[next]][warm] अगले part में: async followers पीछे रहें, तो users को कौन से अजीब bugs दिखते हैं? Replication lag और उसकी anomalies। [[thanks]]देखने के लिए शुक्रिया।
