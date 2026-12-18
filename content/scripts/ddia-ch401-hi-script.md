# DDIA Chapter 4, Part 1 — Hinglish narration

---

## 1. Hook (title)
[[two]][curious] क्या दो lines के shell script को database कह सकते हैं? [[fast]][playful] Writes में ये सच में बहुत तेज़ है, बस file के आख़िर में एक line जोड़ता है। [[slow]][dramatic] पर दस लाख orders के बाद, एक order का status ढूँढने के लिए पूरी file पढ़नी पड़ती है! [[ch]][calm] ये है Chapter four, Storage and Retrieval, का Part one। [[promise]][excited] आज इसी छोटे से log को step by step बड़ा करेंगे: hash index, compaction, SSTables, और वो LSM-tree जो RocksDB और Cassandra के अंदर चलता है!

## 2. The world's simplest database
[[app]][playful] हमारा running example: एक food-delivery app, जो हर order का status एक key-value store में रखता है। [[set]][calm] set function: key, comma, value, और ये line file के आख़िर में append। Order ten forty-two placed हुआ, फिर cooking, फिर picked। [[log]]पुरानी line कभी बदली नहीं जाती, नई line नीचे जुड़ती है। इसे log कहते हैं, records की एक append-only sequence। [[get]][curious] अब get ten forty-two: पूरी file scan करो, और key की आख़िरी match ही असली value है। [[cost]][frustrated] Problem? Read का cost file के size के साथ बढ़ता है। दस लाख lines, तो हर एक read पर दस लाख lines! [[index]][thoughtful] हल है index।

## 3. The index trade-off
[[what]][calm] Index मतलब data के साथ रखी एक extra structure, एक signpost, जो बताए कि चीज़ कहाँ पड़ी है। [[derived]]ये primary data से derived है: index जोड़ो या हटाओ, data वही रहता है, बस speed बदलती है। [[read]][excited] Reads तुरंत: scan नहीं, सीधा jump। [[write]][serious] पर अब हर write पर index भी update करना पड़ेगा, और simple append से सस्ता कुछ नहीं। [[choose]][thoughtful] इसीलिए databases अपने-आप हर चीज़ पर index नहीं बनाते। आप अपनी queries देखकर चुनते हैं कि index कहाँ चाहिए।

## 4. A hash map of byte offsets
[[map]][curious] सबसे simple index: memory में एक hash map, जिसमें हर key के आगे उसका byte offset, यानी file में उसकी line कहाँ से शुरू होती है। [[w1]]Ten forty-two placed, offset zero पर लिखा, तो map में ten forty-two, zero। [[w2]]Ten seventeen, offset twelve। [[w3]]Ten forty-two cooking, offset twenty-four, तो map में उसका offset update होकर twenty-four। [[read]][excited] अब get ten forty-two: map देखा, twenty-four, disk पर सीधा वहाँ, एक read, काम ख़त्म! [[bitcask]][calm] Riak का default storage engine, Bitcask, ठीक यही करता है। [[fit]][thoughtful] शर्त एक: सारी keys RAM में fit होनी चाहिए। ये तब बढ़िया है जब keys कम हों पर हर key बार-बार update हो, जैसे हमारे orders का status।

## 5. Segments and compaction
[[full]][frustrated] पर हम सिर्फ़ append करते रहें, तो disk भर जाएगी, जबकि ten forty-two की पुरानी lines किसी काम की नहीं। [[seg]][calm] तरीका: log को segments में तोड़ो। Segment एक size तक पहुँचा, तो उसे बंद करो, और नए writes नई file में। [[compact]]फिर compaction: बंद segment से duplicate keys फेंको, हर key की सिर्फ़ latest value रखो। [[merge]]कई छोटे segments को compaction के साथ merge करके एक नई file भी बना सकते हैं। [[bg]][thoughtful] बंद segments कभी modify नहीं होते, तो ये सब background thread में चलता है, और पुराने segments से reads चलते रहते हैं। [[swap]]Merge पूरा, तो reads नई file पर, और पुरानी files delete। [[maps]]हर segment का अपना hash map: पहले newest segment देखो, फिर उससे पुराना।

## 6. Deletes are tombstones
[[cancel]][curious] अब customer ने order ten seventeen cancel किया, और key delete करनी है। पर append-only file में मिटाएँ कैसे? [[tomb]][calm] एक ख़ास delete record append करो, जिसे tombstone कहते हैं। [[old]]Ten seventeen की पुरानी values पुराने segments में अभी भी पड़ी हैं, [[mergeit]]पर merge के वक़्त tombstone देखते ही, process उस key की सारी पुरानी values छोड़ देता है। [[readit]][thoughtful] और read? Tombstone मिला, तो जवाब: key है ही नहीं। [[late]][serious] ध्यान रहे, delete करते ही data disk से नहीं मिटता, वो compaction तक वहीं पड़ा रहता है।

## 7. Crashes and half-written records
[[crash]][dramatic] अब server की बिजली गई। [[lost]]Hash maps memory में थे, सब गायब! [[rescan]][frustrated] Restart पर हर segment शुरू से आख़िर तक पढ़ो, और map दोबारा बनाओ, बड़े data पर इसमें काफ़ी वक़्त लगता है। [[hint]][calm] Bitcask का जुगाड़: हर segment के hash map का snapshot disk पर, जिसे hint file कहते हैं, तो restart तेज़। [[torn]][serious] दूसरा ख़तरा: crash ठीक तब हुआ जब आख़िरी record आधा लिखा गया था। [[crc]]हर record के साथ एक checksum, तो टूटा हुआ record पकड़ा जाता है और ignore। [[one]][thoughtful] और concurrency? सिर्फ़ एक writer thread, और files append-only, तो reads बिना किसी lock के साथ-साथ चलते हैं।

## 8. Why append-only?
[[why]][curious] सवाल: पुरानी value को उसी जगह overwrite क्यों नहीं करते? [[seq]]पहला कारण, sequential writes, random writes से काफ़ी तेज़ हैं। Hard disk का head इधर-उधर नहीं भागता, [[ssd]]और SSD पर भी sequential writes आसान पड़ते हैं, ये Part two में खोलेंगे। [[safe]][calm] दूसरा, crash का डर कम: कोई value कभी आधी पुरानी, आधी नई नहीं होती। [[frag]]तीसरा, merging से files बिखरती नहीं। [[limits]][serious] पर hash index की दो सीमाएँ हैं: keys RAM में fit होनी चाहिए, [[range]]और range query मुश्किल। Orders ten thousand से twenty thousand चाहिए, तो हर key अलग से ढूँढो।

## 9. So far
[[sofar]][calm] एक साँस लेते हैं। अब तक: [[s1]]log में append, सबसे सस्ता write। [[s2]]Memory में hash map, एक seek में read। [[s3]]Segments, compaction और tombstones से disk साफ़। [[s4]][thoughtful] पर keys RAM से बड़ी हो जाएँ, या range चाहिए हो, तो? [[twist]][excited] Twist बस इतना: segment के अंदर keys को sort कर दो!

## 10. SSTables and the sparse index
[[sst]][calm] Key से sorted segment को कहते हैं SSTable, यानी Sorted String Table। हर file में हर key बस एक बार। [[mergesort]]Merge अब mergesort जैसा: सारी files साथ-साथ पढ़ो, सबसे छोटी key आगे लिखो, और same key कई files में हो, तो newest segment की value जीतेगी। [[big]]Files memory से बड़ी हों, तब भी चलता है, क्योंकि सब sequential है। [[sparse]][excited] और सबसे बड़ा फायदा: अब हर key memory में नहीं चाहिए। Sparse index में हर कुछ kilobytes पर बस एक key। [[find]][curious] Order thirteen thirty-seven ढूँढना है? Index में नहीं है, पर sorting बताती है कि वो twelve fifty और fifteen hundred के बीच है, [[scan]]तो बस वो एक block scan करो। [[compress]][thoughtful] हर block compress भी हो सकता है: थोड़ा CPU, कम disk I/O।

## 11. The LSM write path
[[problem]][curious] पर writes तो किसी भी order में आते हैं, file sorted कैसे रखें? [[mem]][calm] Write पहले memory में जाता है, एक sorted tree में, जैसे red-black tree या skip list। इसे memtable कहते हैं। [[wal]][serious] साथ ही, वही write disk पर एक unsorted log में भी append, ताकि crash हो, तो memtable दोबारा बन सके। [[flush]]Memtable कुछ megabytes का हुआ, तो उसे sorted order में, disk पर एक नई SSTable की तरह लिख दो। [[discard]]Flush हो गया, तो log का वो हिस्सा फेंक दो, अब उसकी ज़रूरत नहीं। [[newmem]][excited] और flush के दौरान नए writes एक नए memtable में जाते रहते हैं, कोई रुकावट नहीं!

## 12. Reads across segments
[[read]][curious] Read कैसे? पहले memtable, फिर newest SSTable, फिर उससे पुरानी, और पहली match पर रुक जाओ। [[hit]]Order ten forty-two? Memtable में मिल गया, done। [[miss]][frustrated] पर जो key है ही नहीं, उसके लिए हर segment देखना पड़ेगा! [[bg]][calm] इसीलिए background में compaction segments को merge करता रहता है, ताकि files कम रहें। [[name]][thoughtful] इस पूरे design का नाम है LSM-tree, log-structured merge-tree। [[who]]LevelDB, RocksDB, Cassandra, ScyllaDB, HBase, सब इसी design पर, और Lucene का search index भी। [[cloud]]Segments immutable हैं, तो object storage में भी आराम से रहते हैं।

## 13. Bloom filters
[[bloom]][curious] Missing key का इलाज: Bloom filter, हर SSTable के साथ एक छोटा सा bit array। [[add1]][calm] सोलह bits, और हर key तीन hash functions से तीन bits on करती है। Twelve fifty: bits two, four, nine। [[add2]]Fifteen hundred: bits one, nine, thirteen। [[query]][excited] अब check करो thirteen thirty-seven: bits two, six, eleven। [[zero]]Six और eleven zero हैं, तो ये key पक्का इस file में नहीं, file skip! [[fp]][thoughtful] सारे bits one हों, तो key शायद है। कभी-कभी false positive, जिसकी कीमत बस एक बेकार block read। [[rule]][calm] Rule of thumb: हर key पर दस bits, तो करीब एक percent false positives, और हर पाँच extra bits उसे दस गुना कम कर देते हैं।

## 14. Size-tiered compaction
[[when]][curious] Compaction कब, और किन files को merge करे? दो बड़ी strategies। [[st]][calm] पहली, size-tiered: नई छोटी SSTables को धीरे-धीरे पुरानी, बड़ी SSTables में merge करो। [[ex]]जैसे चार files, हर एक two fifty-six MB की, मिलकर लगभग nine hundred MB की एक file, छोटी क्योंकि overwrites और tombstones हट गए। [[writes]][excited] ये write-heavy load के लिए बढ़िया है, data कम बार दोबारा लिखा जाता है। [[space]][frustrated] पर बड़ा merge चल रहा हो, तो पुरानी और नई दोनों files साथ रहती हैं, यानी काफ़ी extra disk space चाहिए। [[reads]][serious] और एक key कई tiers में बिखरी हो सकती है, तो reads को ज़्यादा files देखनी पड़ती हैं। [[who]]Cassandra और ScyllaDB में ये option है।

## 15. Leveled compaction
[[lv]][calm] दूसरी, leveled compaction। Key range छोटी, fixed-size SSTables में बँटा होता है, और पुराना data अलग-अलग levels में। [[levels]]Level one, two, three, हर level पिछले से लगभग दस गुना बड़ा। [[l0]]Flush हुई file ऊपर आती है, फिर compaction उसे नीचे वाले level की बस उन files से merge करता है, जिनकी key range overlap करती है। [[inc]][excited] काम छोटे-छोटे टुकड़ों में, incremental, और disk space कम लगती है। [[read]]हर level में एक key बस एक file में, तो read को कम files देखनी पड़ती हैं। [[cost]][thoughtful] कीमत: data levels में नीचे जाते हुए बार-बार rewrite होता है। [[who]]LevelDB और RocksDB इसी पर चलते हैं। मोटा नियम: write-heavy तो size-tiered, read-heavy तो leveled।

## 16. Recap
[[r1]][calm] तो Part one का सार: सबसे simple database एक append-only log है, writes सस्ते, reads महँगे। [[r2]]Hash index से एक seek में read, और segments, compaction, tombstones से disk साफ़। [[r3]]SSTable: sorted segments, sparse index, और range scans। [[r4]]LSM-tree: memtable, write-ahead log, flush और background merge, और Bloom filter बेकार reads बचाता है। [[r5]]Compaction: size-tiered writes के लिए, leveled reads के लिए। [[next]][warm] अगले part में दूसरा बड़ा school: B-tree, जो data को उसी जगह update करता है, और फिर B-tree versus LSM-tree, आमने-सामने। [[thanks]]देखने के लिए शुक्रिया।
