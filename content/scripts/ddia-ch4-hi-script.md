# DDIA Chapter 4 — Hinglish narration

---

## 1. Hook (title)
[[two]]एक database के दो ही काम हैं: जो data आप दें उसे संभालकर रखना, और माँगने पर वापस देना। [[hood]]Chapter four hood खोलकर दिखाता है कि disk पर ये होता कैसे है। [[tune]]शायद आप कभी storage engine खुद नहीं लिखेंगे, लेकिन एक choose और tune ज़रूर करेंगे। इनकी दो families हैं: एक, [[fam1]]engines जो एक record तेज़ी से ढूँढने के लिए बने हैं, और दो, [[fam2]]engines जो billions rows scan करने के लिए बने हैं।

## 2. The simplest database
[[file]]सबसे simple database से शुरू करते हैं: बस एक file। [[write]]Write करना हो, तो end में एक line append कर दो। इससे सस्ता write हो ही नहीं सकता। [[read]]Read करना हो, तो पूरी file scan करो और अपनी key का आख़िरी match रखो। [[slower]]File जितनी बढ़ेगी, ये उतना slow होगा। [[index]]इसका fix है index: extra data जिससे read सीधे जवाब पर jump कर सके। [[cost]]लेकिन हर index disk space लेता है और हर write को slow करता है, इसलिए indexes अपनी queries देखकर चुनो।

## 3. From hash maps to SSTables
[[hash]]पहला idea: memory में एक hash map रखो, जो हर key से file में उसकी position तक point करे। [[jump]]Reads बस एक jump बन जाते हैं। [[but]]लेकिन हर key memory में fit होनी चाहिए, और range queries नहीं चलतीं। [[sorted]]बेहतर idea: file को key से sorted रखो। इसे SSTable कहते हैं। [[sparse]]अब बस एक sparse index चाहिए, मान लो हर कुछ kilobytes पर एक key। [[find]]handiwork ढूँढना है, तो handcuffs पर jump करो और थोड़ा आगे scan करो।

## 4. The LSM-tree write path
[[q]]लेकिन writes तो किसी भी order में आते हैं, फिर files sorted कैसे रहें? [[mem]]नए writes memory में एक sorted tree में जाते हैं, जिसे memtable कहते हैं। [[flush]]ये बड़ा हो जाए, तो disk पर एक नई, immutable sorted file के रूप में flush हो जाता है। [[read]]Reads पहले memtable check करते हैं, फिर सबसे नई file, फिर पुरानी files। [[compact]]Background में files merge और compact होती रहती हैं, और हर key की सिर्फ़ latest value बचती है। [[tomb]]Deletes tombstones के रूप में लिखे जाते हैं। [[lsm]]इस design को log-structured merge tree, यानी LSM-tree कहते हैं।

## 5. Bloom filters and compaction
[[waste]]किसी missing key के लिए बहुत सारी files check करना waste है। [[bloom]]इसलिए हर file को एक Bloom filter मिलता है, एक छोटा सा bit array जो पक्का बता सकता है कि key यहाँ नहीं है, तो वो file skip हो जाती है। [[styles]]Compaction के दो styles हैं। [[size]]Size-tiered छोटी files को merge करके बड़ी और बड़ी files बनाता है, जो heavy writes के लिए अच्छा है। [[level]]Leveled keys को fixed-size files के levels में बाँटता है, जो heavy reads के लिए अच्छा है। [[who]]RocksDB, Cassandra और Lucene सब इसी तरह काम करते हैं।

## 6. B-trees
[[btree]]दूसरी family है B-tree, जो लगभग हर relational database में use होता है। [[pages]]Data fixed-size pages में रहता है, हर page कुछ kilobytes का, और ये एक balanced tree में arranged होते हैं। [[find]]कोई key ढूँढनी हो, तो root से शुरू करो और हर level पर एक page follow करते हुए leaf तक जाओ। [[depth]]हर page में सैकड़ों children हों, तो चार levels में करीब two hundred fifty terabytes आ सकते हैं। [[split]]Page भर जाए, तो वो दो में split हो जाता है। [[wal]]Split के बीच crash से बचने के लिए हर change पहले write-ahead log में जाता है।

## 7. B-tree vs LSM-tree
[[which]]तो बेहतर कौन है? [[rule]]Rough rule ये है: write-heavy काम के लिए LSM-trees, read-heavy काम के लिए B-trees। [[seq]]LSM-trees sequentially, बड़े chunks में लिखते हैं, जो SSDs के लिए बेहतर है। [[pages]]B-trees छोटे से change के लिए भी पूरा page दोबारा लिखते हैं। [[amp]]इस extra writing को write amplification कहते हैं। [[stall]]लेकिन compaction पीछे रह जाए, तो LSM-trees stall हो सकते हैं। [[test]]Benchmarks बहुत हद तक workload पर depend करते हैं, इसलिए अपने workload पर test करो।

## 8. Secondary indexes
[[more]]Tables को आमतौर पर एक से ज़्यादा index चाहिए। [[sec]]Secondary index, मान लो user ID पर, हर value को matching rows की list से map करता है। [[where]]Row खुद main index के अंदर रह सकती है, जैसे MySQL में, या अलग heap file में, जैसे Postgres में। [[cover]]Covering index कुछ columns index में ही copy कर लेता है, तो कुछ queries table को छूती ही नहीं। [[mem]]और in-memory databases सिर्फ़ disk avoid करने की वजह से fast नहीं हैं। वो data को disk formats में encode करने का काम skip कर देते हैं।

## 9. Column storage
[[game]]Analytics बिल्कुल अलग game है। [[q]]एक query को शायद सौ में से तीन columns चाहिए, एक billion rows पर। [[row]]Row store को हर row का हर column पढ़ना पड़ता है। [[col]]Column store हर column को उसकी अपनी file में रखता है, तो वो सिर्फ़ वही तीन पढ़ता है जो चाहिए। [[who]]Snowflake, BigQuery, DuckDB और Parquet files इसी तरह काम करते हैं। [[lake]]आज का lakehouse इसे और बाँटता है: object storage में files, Iceberg जैसा एक table format, एक catalog, और एक query engine।

## 10. Compression and fast scans
[[comp]]Columns बहुत अच्छे से compress होते हैं। [[bitmap]]जिस column में कम distinct values हों, वो हर value के लिए एक bitmap बन जाता है, जो फिर छोटे run lengths में compress हो जाता है। [[and]]product thirty-one और store three जैसा filter बस दो bitmaps का bitwise AND बन जाता है। [[sort]]Rows को date से sort करने पर same value के लंबे runs बनते हैं। [[batch]]और CPU values के पूरे batches एक साथ process करता है। [[cube]]Data cube इससे आगे जाकर totals पहले से compute कर लेता है, लेकिन वो सिर्फ़ उन्हीं सवालों का जवाब देता है जो आपने पहले से plan किए थे।

## 11. Beyond one key
[[special]]कुछ queries को special indexes चाहिए। [[geo]]Map search को latitude और longitude एक साथ चाहिए, इसलिए वो R-trees जैसे spatial indexes use करता है। [[text]]Full-text search inverted index use करता है: हर word उन documents की तरफ़ point करता है जिनमें वो है। [[vec]]और vector search text को numbers की lists में बदलता है, जिन्हें embeddings कहते हैं, जहाँ similar meanings पास-पास होते हैं। [[hnsw]]HNSW जैसे indexes nearest neighbours तेज़ी से ढूँढते हैं। [[rag]]Retrieval-augmented generation के पीछे यही engine है।

## 12. Recap
तो, [[r1]]heavy writes के लिए LSM-trees: memtables, sorted files और compaction। [[r2]]Predictable reads के लिए B-trees: pages, splits और write-ahead log। [[r3]]Analytics के लिए column storage: सिर्फ़ जो चाहिए वो पढ़ो, compressed। [[r4]]और maps, words और meanings के लिए special indexes। [[next]]अगले chapter में देखेंगे कि data bytes में encode कैसे होता है, और formats बिना कुछ तोड़े कैसे बदलते हैं। [[thanks]]देखने के लिए शुक्रिया।
