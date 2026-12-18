# DDIA Chapter 4, Part 3 — Hinglish narration

---

## 1. Hook (title)
[[sale]][excited] Diwali sale की रात, आपके shopping app पर एक ही second में चार सवाल आते हैं। [[q]][curious] मेरे सारे orders दिखाओ। पास की दुकानें कौन सी हैं? "samsng phone", typo के साथ। और... चाय गरम रखने वाली चीज़। [[fail]][dramatic] Database के पास बस एक index है, order id पर, और वो इनमें से एक का भी जवाब नहीं दे पाता! [[ch]][calm] ये है Chapter four, Storage and Retrieval, का Part three: secondary, full-text और vector indexes। [[promise]][thoughtful] आज हर सवाल के लिए एक अलग index बनाएँगे, और देखेंगे कि हर एक अंदर से कैसे चलता है।

## 2. Primary vs secondary
[[table]][calm] हमारा orders table: primary key है order id, one-oh-one, one-oh-two, और आगे। [[pk]]Part one और two के LSM-trees और B-trees इसी key से row तक पहुँचते हैं। [[ask]][curious] पर user seven के orders चाहिए, तो? बिना index के, करोड़ों rows का full scan। [[sec]]हल है secondary index, user id पर: user three के orders one-oh-two और one-oh-four, user seven के one-oh-one और one-oh-three। [[dup]][thoughtful] फ़र्क एक है: ये key unique नहीं है। [[two]]तो या तो हर key के साथ row ids की list रखो, जिसे postings list कहते हैं, या हर entry में row id जोड़कर उसे unique बना दो, जैसे seven comma one-oh-one। [[both]]दोनों तरीके B-trees और LSM-trees, दोनों में चलते हैं।

## 3. Heap file + pointer
[[where]][curious] अब असली सवाल: index ने row id दे दिया, पर row खुद रहती कहाँ है? [[heap]]पहला तरीका, heap file: rows एक बिना order की file में पड़ी हैं, और हर index बस उनका address रखता है, जैसे user seven, heap address seventy-A। [[pg]]PostgreSQL यही करता है। [[many]][calm] फायदा: दस indexes हों, तो भी data की copy एक ही है। [[grow]][frustrated] दिक्कत तब, जब update से row बड़ी हो जाए और पुरानी जगह में fit न हो। [[move]]Row नई जगह गई, तो या तो हर index का pointer बदलो, या पुरानी जगह एक forwarding pointer छोड़ दो, जो कहे: अब मैं वहाँ हूँ।

## 4. Clustered index
[[clu]][excited] दूसरा तरीका: row को index के अंदर ही रख दो। इसे clustered index कहते हैं। [[inno]]MySQL का InnoDB यही करता है: primary key B-tree के leaf pages में पूरी row बैठी है। [[fast]][calm] Primary key से lookup? एक ही trip, row वहीं मिल गई। [[seclook]][thoughtful] पर secondary index अब disk address नहीं, primary key रखता है। [[double]]तो user seven की query में दो lookups: पहले secondary index से order id one-oh-three, फिर primary B-tree में उसकी row। [[why]][curious] ये detour क्यों? क्योंकि अब row page split में इधर-उधर हो भी जाए, तो secondary indexes को छूना नहीं पड़ता। [[sql]]SQL Server में भी हर table का एक clustered index चुन सकते हैं।

## 5. Covering index
[[cover]][playful] बीच का रास्ता: covering index। [[q]]Query है: user seven ने कुल कितना खर्च किया? [[inc]]अगर amount column भी index में copy हो, जैसे user seven, one-oh-one, पाँच सौ बीस, [[skip]]तो query table को छूती ही नहीं, जवाब index से ही! [[cost]][serious] पर कीमत है: हर copy disk space खाती है, [[write]]और एक नया order insert हुआ, तो primary index, user index, date index, सबको update करना पड़ेगा। एक write, चार writes! [[rule]][thoughtful] इसीलिए indexes वही बनाइए, जो आपकी असली queries माँगती हैं।

## 6. In-memory: why really faster
[[mem]][curious] अब एक अलग सवाल: अगर पूरा data RAM में ही आ जाए? [[cheap]]RAM सस्ती हुई है, और कई datasets कुछ सौ GB के ही होते हैं, जो कुछ machines में आराम से समा जाते हैं। [[myth]][playful] आम सोच: in-memory database इसलिए fast है, क्योंकि disk से पढ़ता नहीं। [[bust]][dramatic] पर ये पूरा सच नहीं! Disk वाले database के पास भी काफ़ी RAM हो, तो OS hot blocks को cache कर लेता है, और disk reads लगभग होते ही नहीं। [[real]][thoughtful] असली बचत ये है: memory के data structures को disk के page format में encode करने का काम ही नहीं। [[ds]]इसीलिए Redis sets और priority queues जैसे structures दे पाता है, जो disk पर बनाना मुश्किल है।

## 7. In-memory durability
[[dur]][serious] पर बिजली गई, तो RAM ख़ाली। [[mc]]Memcached को फ़र्क नहीं पड़ता, वो सिर्फ़ cache है, data खो जाना acceptable है। [[log]][calm] बाकी durability के लिए हर change एक append-only log में डालते हैं, [[snap]]बीच-बीच में पूरे data का snapshot disk पर, [[rep]]या दूसरी machines पर replicas। Restart पर snapshot load करो, फिर log replay। [[volt]]VoltDB, SingleStore और Oracle TimesTen, ये in-memory relational databases इसी तरह चलते हैं। [[redis]][frustrated] Redis और Couchbase disk पर asynchronously लिखते हैं, तो crash पर आख़िरी कुछ writes जा सकते हैं। Durability कमज़ोर है, ये याद रखिए।

## 8. So far
[[sofar]][calm] एक साँस लेते हैं। अब तक: [[s1]]secondary index, non-unique keys के लिए postings list या key plus id। [[s2]]Row heap में, clustered index के अंदर, या कुछ columns covering index में। [[s3]]In-memory databases encoding बचाते हैं, durability log और snapshot से। [[turn]][dramatic] पर अब तक हर index एक ही key पर था। [whispers] और अगर query दो चीज़ें एक साथ माँगे तो?

## 9. Concatenated index
[[phone]][playful] पुरानी phone book याद है? वो concatenated index है: पहले last name, फिर first name। [[iyer]]Iyer ढूँढना? तुरंत। Iyer, Meera? वो भी तुरंत। [[anil]][frustrated] पर सारे Anil ढूँढने हों, तो पूरी book पलटनी पड़ेगी, क्योंकि Anil हर page पर बिखरे हैं। [[prefix]][thoughtful] Rule: concatenated index सिर्फ़ अपने columns के prefix पर काम आता है। [[orders]]हमारे app में index user id, फिर date पर: user seven के October के orders, एक ही range scan। [[order]][calm] Columns किस order में हों, ये आपकी queries तय करती हैं।

## 10. Maps: two dimensions at once
[[near]][curious] अब "पास की दुकानें"। Query: latitude इस range में, और longitude उस range में। [[band]][frustrated] Latitude index अकेला पूरी एक horizontal पट्टी लौटाता है, longitude index एक vertical पट्टी। दोनों एक साथ नहीं। [[rtree]][calm] हल, R-tree: पास-पास के points को boxes में group करो, boxes को बड़े boxes में, और search सिर्फ़ उन boxes में, जो query से overlap करें। PostGIS यही करता है। [[curve]][thoughtful] दूसरा trick, space-filling curve: x two, यानी one zero, और y three, यानी one one, इनके bits बारी-बारी से जोड़ो, तो एक number, thirteen। अब साधारण B-tree चल जाएगा। [[more]]Lucene के Bkd-trees और hex grids भी यही problem हल करते हैं।

## 11. Full-text: the inverted index
[[docs]][excited] अब search box! चार products: Fresh red apples, Green apples, Red chilli powder, Organic red apples। [[token]]पहले tokenisation: text को words में तोड़ो, lowercase करो, और stemming से apples को apple बना दो। [[inv]]फिर inverted index: हर term से उन documents की list। red: one, three, four। apple: one, two, four। [[and]][calm] "red apples" search किया? दोनों postings lists का intersection: one और four! [[bitmap]]ये lists bitmaps भी हो सकती हैं, तो AND बस bits का AND है। [[lucene]][thoughtful] Lucene, जिस पर Elasticsearch और Solr बने हैं, ये lists SSTable जैसी sorted files में रखता है, और background में merge करता है, Part one वाला LSM idea! PostgreSQL का GIN index भी ऐसा ही है।

## 12. Typos and fuzzy search
[[typo]][frustrated] पर user ने type किया "samsng"। Exact term मिलेगा ही नहीं। [[edit]][calm] Fuzzy search edit distance से चलता है: samsng में बस एक letter, u, जोड़ो, तो samsung। Distance one। [[auto]][thoughtful] पर लाखों terms से एक-एक compare करना slow है। Lucene अपनी term dictionary को trie जैसे automaton में रखता है, और उसे Levenshtein automaton से मिलाकर, distance one या two वाले सारे terms तेज़ी से निकाल लेता है। [[tri]][curious] और word का कोई टुकड़ा ढूँढना हो, जैसे "sung"? तीन-तीन letters के टुकड़े बनाओ, यानी trigrams, जैसे sam, sun, ung। [[cost]]हर trigram का index, तो substring और regex search संभव, पर index बहुत बड़ा।

## 13. Search by meaning: embeddings
[[meaning]][curious] अब सबसे मुश्किल सवाल: चाय गरम रखने वाली चीज़। Product का नाम है "Steel vacuum flask"। एक भी word common नहीं! [[embed]][excited] यहाँ आता है semantic search। एक embedding model, अक्सर कोई LLM, हर text को numbers की एक लंबी list में बदलता है, यानी vector। [[space]]Meaning मिलती-जुलती, तो vectors पास-पास। Flask और kettle एक कोने में, phones दूसरे कोने में। [[dims]][thoughtful] Screen पर दो dimensions हैं, असली embeddings में हज़ार से ज़्यादा। [[dist]]पास कितना? Cosine similarity, यानी दोनों vectors के बीच का angle, या Euclidean distance, सीधी line की दूरी। [[rag]][calm] RAG, यानी chatbot को आपके documents से जवाब देना, इसी के ऊपर चलता है।

## 14. Flat and IVF
[[why]][serious] पर इसके लिए index कैसा? R-trees दो-तीन dimensions में अच्छे हैं, हज़ार dimensions में बेकार। [[flat]]सबसे सीधा: flat index। Query vector को हर एक vector से compare करो। जवाब exact, [[slow]][frustrated] पर एक करोड़ products, यानी हर query पर एक करोड़ comparisons! [[ivf]][calm] IVF: पहले सारे vectors को clusters में बाँटो, हर cluster का एक centroid। [[probe]]Query आई, तो सबसे पास के कुछ centroids चुनो, और सिर्फ़ उनके clusters में ढूँढो। [[miss]][thoughtful] पर सबसे पास वाला vector पड़ोसी cluster में हो, तो छूट सकता है, इसीलिए ये approximate है। ज़्यादा probes, तो accuracy ज़्यादा, पर speed कम।

## 15. HNSW
[[hnsw]][excited] तीसरा, HNSW: layers वाला एक graph। [[top]]सबसे ऊपर की layer में बहुत कम nodes और लंबी छलाँगें, जैसे Mumbai की fast local। [[hop]]Query के सबसे पास वाले node तक कूदो, फिर एक layer नीचे, जहाँ nodes ज़्यादा हैं और छलाँगें छोटी, slow local की तरह। [[bottom]]सबसे नीचे की layer में हर vector, और वहाँ आख़िरी कुछ steps। [[trade]][thoughtful] बहुत fast और accurate, पर graph काफ़ी RAM खाता है, और build करना महँगा। [[real]][calm] Faiss और PostgreSQL का pgvector, दोनों IVF और HNSW देते हैं। [[pick]]Exact चाहिए? Flat। कम memory? IVF। Speed? HNSW।

## 16. Recap
[[r1]][calm] तो Part three का सार: secondary index से दूसरे columns पर lookup, और row heap में, clustered index में, या covering index में। [[r2]]In-memory databases encoding बचाकर तेज़, durability log और snapshot से। [[r3]]Concatenated index बस prefix पर, और maps के लिए R-trees या space-filling curves। [[r4]]Words के लिए inverted index, typos के लिए edit distance। [[r5]]Meaning के लिए embeddings, और flat, IVF या HNSW। [[next]][warm] अगले और आख़िरी part में: analytics। अरबों rows पर एक query, जो बस तीन columns पढ़ती है: column storage। [[thanks]]देखने के लिए शुक्रिया।
