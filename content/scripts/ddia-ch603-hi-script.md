# DDIA Chapter 6, Part 3 — Hinglish narration

---

## 1. Hook (title)
[[two]][curious] सोचिए, Riya Mumbai में है, और Kabir Frankfurt में। दोनों एक ही trip plan का title बदलते हैं, लगभग एक ही second में। [[ok]][excited] दोनों के phone पर: saved! [[gone]][dramatic] और अगली सुबह... Riya का title ग़ायब। कोई error नहीं, कोई warning नहीं। [[ch]][calm] ये है Chapter six, Replication, का Part three: multi-leader replication। [[promise]][thoughtful] आज देखेंगे: एक से ज़्यादा leaders क्यों, वो आपस में कैसे जुड़ते हैं, और conflict हो तो कौन जीतता है... और क्यों अक्सर गलत वाला जीतता है।

## 2. A leader in every region
[[single]][curious] Part one का setup याद है? एक leader, सारे writes उसी पर। मान लो वो leader Mumbai में है। [[far]][frustrated] तो Frankfurt में Kabir का हर write पहले समुद्र पार करके Mumbai जाएगा, और जवाब वापस आएगा, हर बार सौ milliseconds से ज़्यादा। [[multi]][excited] Multi-leader में हर region का अपना leader! [[local]]Kabir का write Frankfurt leader पर local लिखा गया, और तुरंत OK। [[sync]][calm] फिर leaders आपस में changes async भेजते रहते हैं। [[followers]]और हर region के अंदर, वही Part one वाला leader-follower setup।

## 3. Single vs multi: the trade-off
[[table]][thoughtful] तो दोनों को तौल कर देखते हैं। [[lat]]Latency: single-leader में दूर वाले users हर write पर wait करते हैं, multi-leader में write local। [[outage]][dramatic] पूरा Mumbai region down? Single-leader में failover करो, multi-leader में Frankfurt चलता ही रहता है। [[net]]Regions के बीच का link flaky हो, तो भी multi-leader झेल लेता है, क्योंकि sync बाद में होता है। [[cons]][serious] पर कीमत: हर leader अपने हिसाब से write approve करता है, तो unique username या "balance negative न हो" जैसी guarantees टूट सकती हैं। [[retro]][sighs] और ये feature अक्सर पुराने databases पर बाहर से जोड़ा जाता है, जहाँ auto-increment, triggers और constraints के साथ अजीब bugs आते हैं। तो ज़रूरत न हो, तो बचिए।

## 4. Your phone is a leader
[[phone]][playful] अब एक surprise: आपका phone भी एक leader है! [[cal]]Calendar app सोचिए, phone, laptop और tablet, तीनों पर। [[offline]][calm] Flight में phone offline है, फिर भी आपने meeting add की, और वो write phone के local database ने accept किया। Landing के बाद sync। [[lag]][thoughtful] मतलब हर device एक छोटा datacenter है, और उनके बीच का replication lag घंटों या दिनों का हो सकता है! [[engine]][excited] यही सोच sync engines और local-first apps की है: UI तुरंत react करता है, और offline होना बस एक बहुत लंबा network delay है। [[who]]CouchDB और PouchDB इसी के लिए बने, आज Automerge और Yjs जैसी libraries भी। [[limit]][serious] Limit बस इतनी: जो data चाहिए, वो पहले से device पर होना चाहिए।

## 5. Collaborative editing
[[docs]][curious] और Google Docs? वहाँ हर खुला tab एक replica है। [[type]]आप type करते हैं, तो edit पहले आपकी screen पर लगता है, server का wait किए बिना, [[send]]फिर बाकी tabs तक पहुँचता है। [[lock]][thoughtful] Conflict से बचने का एक रास्ता था lock: एक समय में एक ही इंसान edit करे, जो बिलकुल single-leader जैसा है। [[slow]][frustrated] पर तब बाकी सब wait करते रहेंगे। [[tiny]][calm] इसलिए collaborative editors change की unit बहुत छोटी रखते हैं, जैसे एक keystroke, और locks से बचते हैं। यानी ये multi-leader replication ही है, बस बहुत तेज़। [[conf]]और concurrent edits के conflicts तो आएँगे ही, उनका हल इसी part के आख़िर में।

## 6. Replication topologies
[[topo]][curious] तीन या चार leaders हों, तो एक write किस रास्ते से फैले? [[circ]]Circular: हर leader अगले को भेजे, गोल-गोल। [[star]]Star: एक root leader, जो बाकी सबको भेजे। [[loop]][thoughtful] Write घूम-फिर कर वापस न आ जाए, इसलिए हर write अपने साथ उन nodes के IDs लेकर चलता है जिनसे वो गुज़र चुका है, और अपना ID दिखा तो ignore। [[break]][dramatic] पर दिक्कत: circle या star में एक node गिरा, तो बाकियों के बीच का flow ही कट गया, और अक्सर reconfigure हाथ से करना पड़ता है। [[all]][calm] All-to-all में हर leader सीधे सबको भेजता है, तो एक node गिरने पर भी बाकी रास्ते चलते रहते हैं।

## 7. When messages overtake
[[but]][serious] पर all-to-all का अपना bug है। [[ins]]Leader one पर Riya ने एक expense insert किया, row seven। [[upd]]Leader two को वो insert मिला, और उस पर Kabir ने update किया: amount पाँच सौ। [[race]][dramatic] अब Leader three: तेज़ रास्ते से update पहले पहुँचा, और insert बाद में! [[miss]][frustrated] Update ऐसी row पर, जो अभी है ही नहीं। [[clock]][thoughtful] हर write पर timestamp लगा दें? काफ़ी नहीं, clocks इतने sync नहीं होते कि ये order पक्का कर सकें। [[vv]][calm] सही औज़ार है version vectors, जो Part four में आएँगे। और कई systems ये ordering ठीक से नहीं संभालते, तो अपना setup test ज़रूर कीजिए।

## 8. So far
[[sofar]][calm] एक साँस लेते हैं। [[s1]]Multi-leader: हर region में leader, writes local, sync async। [[s2]]Offline phone और Google Docs भी इसी के रूप हैं। [[s3]]Topology: circle और star नाज़ुक, all-to-all में messages आगे-पीछे। [[conf]][dramatic] और अब वो सवाल, जिसकी वजह से ये सब इतना मुश्किल है... [whispers] जब दो leaders एक ही चीज़ को अलग-अलग बदल दें?

## 9. Anatomy of a write conflict
[curious] Hook वाली कहानी, step by step। [[start]]Title है "Goa trip"। [[riya]]Riya, Mumbai leader पर: "Goa, Dec twenty"। [[kabir]]Kabir, Frankfurt leader पर: "Goa, Dec twenty-seven"। [[oks]]दोनों को अपने local leader से तुरंत OK। [[cross]][dramatic] फिर async sync में दोनों writes एक-दूसरे से टकराते हैं, पर तब तक दोनों users जा चुके हैं! [[syncd]][thoughtful] Conflict उसी वक़्त पकड़ना हो, तो हर write को सारे leaders का wait करना पड़ेगा, और तब multi-leader का फ़ायदा ही ख़त्म, उससे अच्छा single-leader ले लो। [[conc]][serious] और याद रखिए: concurrent का मतलब same second नहीं, बस किसी को दूसरे के write का पता नहीं था।

## 10. Avoid it: a home leader
[[avoid]][calm] सबसे आसान इलाज: conflict होने ही मत दो। [[home]]हर record का एक home leader तय करो। Riya की trip का home है Mumbai। [[route]]तो Kabir का write भी Frankfurt से Mumbai जाएगा। उसके लिए थोड़ा slow, पर conflict zero। [[user]][playful] User के हिसाब से ये बढ़िया चलता है: आपका data, आपके पास वाले region में। [[ids]]Auto-increment IDs के लिए भी यही trick: एक leader odd IDs दे, दूसरा even। [[move]][dramatic] पर Mumbai datacenter गिरा, या Riya Berlin shift हो गई, तो home बदलना पड़ेगा... [[back2]][sighs] और बदलाव के उस बीच वाले समय में, फिर से concurrent writes, फिर से conflicts।

## 11. Last write wins
[[lww]][curious] Conflict हो ही गया, तो सबसे popular हल: last write wins। [[ts]]हर write पर timestamp, और जिसका बड़ा, वो जीता। [[real]][serious] अब असली घड़ी देखिए: Kabir ने दस बजकर तीन seconds पर लिखा, Riya ने दस बजकर पाँच पर, यानी Riya सच में बाद में। [[skew]][dramatic] पर Frankfurt server की घड़ी चार seconds आगे चल रही थी, तो Kabir के write पर stamp लगा दस बजकर सात! [[drop]][frustrated] Kabir जीता, और Riya का write, जिसका OK उसे मिल चुका था, चुपचाप drop। यही था hook का mystery। [[who]][thoughtful] Cassandra और ScyllaDB जैसे systems LWW ही use करते हैं। [[safe]][calm] LWW तभी safe है, जब हर key सिर्फ़ एक बार लिखी जाए, जैसे हर नए event को एक unique ID।

## 12. Merge, or keep both
[[merge]][curious] Data खोना मंज़ूर नहीं? [[concat]]तो values merge करो, जैसे title बने "Goa, Dec twenty / Dec twenty-seven"। [[sib]][calm] या दोनों versions, यानी siblings, संभालकर रखो, और conflict app को सौंप दो। [[onw]]On write: conflict मिलते ही database आपका handler चलाता है, background में, तो user से पूछ नहीं सकता। [[onr]]On read: अगली read पर दोनों versions लौटते हैं, app या user चुनता है, और result वापस लिखता है। CouchDB conflicts ऐसे ही रखता है। [[cart]][dramatic] पर naive merge भी धोखा देता है: shopping cart में Riya ने book हटाई, Kabir ने DVD, [[union]]और merge में union लिया, तो दोनों हटाए items वापस! [frustrated] Deleted items, फिर से ज़िंदा।

## 13. CRDTs: counters and sets
[excited] इसका असली हल: CRDTs, यानी conflict-free replicated data types। [[counter]]Trip के likes counter से शुरू करते हैं। Mumbai पर तीन likes, Frankfurt पर दो। [[naive]][frustrated] Value को LWW से merge करो, तो जवाब या तीन या दो, दोनों गलत! [[slots]][calm] CRDT counter हर leader का अपना अलग खाना रखता है: Mumbai तीन, Frankfurt दो। [[max]]Merge में हर खाने का max लो, और total है जोड़: पाँच। किसी भी order में merge करो, जवाब वही। [[set]][thoughtful] Set में भी यही सोच: हर हटाया item, deletion के निशान के साथ याद रखा जाता है, [[fixed]]तो cart का merge सही निकलता है: बस soap। [[who]]Riak के data types और Redis Enterprise का active-active इसी पर चलते हैं।

## 14. Text: OT vs CRDT
[[text]][curious] सबसे मुश्किल है text, जहाँ position मायने रखती है। Note में लिखा है "Goa"। [[r]]Riya आख़िर में exclamation जोड़ती है, position three पर। [[k]]उसी वक़्त Kabir शुरू में "North" जोड़ता है, position zero पर। [[bad]][frustrated] Kabir के tab पर अब "North Goa" है, और Riya का "position three" बिना बदले लगा, तो बना "Nor, exclamation, th Goa"! [[ot]][calm] Operational transformation: आने वाले operation को पहले हुए edits के हिसाब से shift करो, three बन जाता है nine, और result "North Goa!"। Google Docs इसी पर चलता है। [[ids]][excited] CRDT का तरीका अलग: हर character को एक permanent ID, और insert कहता है "a के बाद", position नहीं, तो transform की ज़रूरत ही नहीं। [[libs]]Automerge और Yjs यही करते हैं।

## 15. Conflicts you can't see
[[subtle]][thoughtful] आख़िर में, एक चालाक conflict। [[room]]Meeting room app: Mumbai पर Riya ने room A, दस से ग्यारह, book किया। [[room2]]उसी पल Frankfurt पर Kabir ने भी room A, दस से ग्यारह। [[diff]][curious] ये दो अलग rows हैं, कोई field दो बार नहीं बदला, तो हर leader को अपना write बिलकुल valid दिखता है। [[double]][dramatic] Sync के बाद: एक room, एक slot, दो bookings! [[later]][calm] ऐसे conflicts पकड़ने के लिए constraints और coordination चाहिए, ये कहानी Chapter eight के transactions में आगे आएगी।

## 16. Recap
[[r1]][calm] तो Part three का सार: multi-leader मतलब हर region, हर device या हर tab पर writes local। [[r2]]फ़ायदा: कम latency, और outage या offline में भी काम चालू। [[r3]]Topology: all-to-all मज़बूत, पर messages आगे-पीछे हो सकते हैं। [[r4]][serious] कीमत है conflicts: home leader से बचो, LWW से सावधान, या merge करो और siblings रखो। [[r5]][excited] और collaborative apps का सबसे अच्छा default: CRDTs और OT, जो हर replica को एक ही जवाब तक पहुँचाते हैं। [[next]][warm] अगले और आख़िरी part में: leader ही न हो तो? Leaderless replication और quorums। [[thanks]]देखने के लिए शुक्रिया।
