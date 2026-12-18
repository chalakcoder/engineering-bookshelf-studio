# DDIA Chapter 4, Part 4 — Hinglish narration

---

## 1. Hook (title)
[[sale]][dramatic] Diwali sale की रात, ठीक नौ बजे। Ops head को एक dashboard चाहिए: हर city में, हर घंटे, कितने orders? [[run]][frustrated] किसी ने ये query सीधे orders database पर चला दी, और अचानक customers के checkout अटक गए! [[why]][curious] Query गलत नहीं थी, गलत जगह थी। [[ch]][calm] ये है Chapter four, Storage and Retrieval, का Part four, आख़िरी part। [[promise]][excited] आज देखेंगे analytics का storage: column storage, compression, vectorised execution, और data cubes!

## 2. Two kinds of queries
[[oltp]][calm] Chapter one याद कीजिए। App की query: order ten forty-two का status, एक key, कुछ rows, जवाब milliseconds में। इसे OLTP कहते हैं। [[olap]][curious] Dashboard की query बिल्कुल अलग: लाखों rows scan करो, पर हर row के बस दो-तीन columns, और फिर count या sum। ये OLAP है, analytics। [[clash]][frustrated] दोनों एक ही database पर चलें, तो भारी scan app के छोटे reads का रास्ता रोक देता है। [[wh]][thoughtful] इसीलिए analytics के लिए अलग copy रखते हैं: data warehouse, जिसमें data ETL से आता है। [[star]]Chapter three वाला star schema: बीच में orders की fact table, आसपास city और restaurant जैसी dimension tables। [[engine]]और Parts one से three वाले LSM और B-tree, OLTP के लिए बने हैं। Warehouse को अलग storage engine चाहिए।

## 3. The cloud warehouse, unbundled
[[old]][calm] पहले warehouse एक बड़ा product होता था। आज cloud में वो layers में बँट गया है। [[s3]]सबसे नीचे object storage, जैसे S3, जहाँ files immutable रहती हैं। [[fmt]]उसके ऊपर storage format: rows bytes कैसे बनें, जैसे Parquet या ORC। [[table]][curious] फिर table format, जैसे Iceberg या Delta: कौन सी files मिलकर एक table बनाती हैं, और उसमें inserts, deletes, time travel। [[cat]]Catalog बताता है कौन-कौन सी tables हैं। [[qe]][excited] सबसे ऊपर query engine, Trino, Spark, DuckDB, जो SQL को parallel में चलाता है। [[sep]][thoughtful] Snowflake और BigQuery भी storage और compute को अलग scale करते हैं।

## 4. Row vs column layout
[[table]][calm] हमारी orders table में सौ columns हैं: order id, date, city, status, amount, restaurant, rider, address, और भी बहुत कुछ। [[row]]Row-oriented storage में एक row के सारे columns disk पर साथ-साथ, जैसे OLTP databases करते हैं। [[col]][excited] Column-oriented storage उल्टा: हर column की अपनी file। सारी dates एक साथ, सारी cities एक साथ। [[align]][serious] शर्त एक: हर column file में rows का order same, तो row twenty-three मतलब हर file की twenty-third entry। [[block]]असल में table को blocks में बाँटते हैं, और हर block के अंदर column by column, Parquet के row groups ऐसे ही हैं। [[wide]][thoughtful] ध्यान रहे, Bigtable और HBase जैसे wide-column stores, column-oriented नहीं हैं, वो row को साथ रखते हैं।

## 5. One query, bytes read
[[q]][curious] अब dashboard की query: हर city और date के लिए orders की गिनती। चाहिए बस तीन columns। [[size]][calm] मान लो एक billion rows, सौ columns, हर value eight bytes। [[rowread]][frustrated] Row store को पूरी rows पढ़नी पड़ेंगी, यानी लगभग eight hundred GB, और उसका सत्तानवे percent फेंक दिया! [[colread]][excited] Column store सिर्फ़ तीन files पढ़ता है: twenty-four GB। [[comp]]और columns compress भी होते हैं, पाँच गुना compression, तो करीब पाँच GB। [[ratio]][dramatic] यानी करीब एक सौ साठ गुना कम disk I/O! [[who]][calm] इसीलिए Snowflake, BigQuery, Redshift, DuckDB, और Parquet, सब column layout पर हैं।

## 6. Bitmap encoding
[[col]][curious] Column इतना compress क्यों होता है? City column देखिए: बारह rows, पर values बस तीन, Delhi, Mumbai, Pune। [[idea]][calm] तरीका: हर distinct value के लिए एक bitmap, हर row का एक bit। [[delhi]]Delhi का bitmap: जिस row में Delhi, वहाँ one, बाकी zero। [[mumbai]]Mumbai का अलग bitmap, [[pune]]Pune का अलग। [[few]][thoughtful] Distinct values कम हों, तो ये बहुत छोटा पड़ता है। लाखों orders, पर cities शायद कुछ सौ ही। [[many]][serious] पर values ज़्यादा हों, तो हर bitmap में लगभग सारे zeros।

## 7. Run-length encoding
[[runs]][curious] Zeros से भरे bitmap का इलाज: run-length encoding। [[pune]][calm] Pune का bitmap पढ़िए: तीन zeros, एक one, दो zeros, एक one, चार zeros, एक one। [[enc]]तो store करो बस गिनतियाँ: three, one, two, one, four, one। [[long]][excited] असली data में runs हज़ारों लंबे होते हैं, तो एक पूरा bitmap कुछ ही bytes में! [[roaring]][thoughtful] Roaring bitmaps हर हिस्से के लिए वो रूप चुनते हैं जो छोटा पड़े: plain bitmap, list, या runs। [[cpu]]और compressed data कम memory bandwidth खाता है, CPU cache में ज़्यादा fit होता है।

## 8. Queries become bitwise AND
[[where]][curious] अब असली जादू। Query: Pune के cancelled orders कितने? [[b1]][calm] City column से Pune का bitmap उठाओ, [[b2]]status column से cancelled का bitmap। [[and]][excited] दोनों का bitwise AND, और हर one वाली row, दोनों शर्तें पूरी करती है! [[count]]Rows three और eleven, यानी गिनती दो। Bits गिनना CPU के लिए एक instruction है। [[or]][thoughtful] और city IN Delhi, Pune हो, तो बस OR। [[same]]ये bitmaps भी same row order में हैं, इसीलिए ये bit-by-bit match होते हैं।

## 9. So far
[[sofar]][calm] एक साँस लेते हैं। अब तक: [[s1]]analytics की queries कई rows, पर कम columns पढ़ती हैं। [[s2]]Column storage बस ज़रूरी columns पढ़ता है। [[s3]]Bitmaps और run-length encoding से columns छोटे, और filters bitwise AND बन जाते हैं। [[s4]][curious] पर runs लंबे कैसे बनें? और नया order आए, तो sorted, compressed files में घुसेगा कैसे? [[twist]][excited] जवाब: sort order, और Part one का पुराना दोस्त, LSM!

## 10. Sort order makes long runs
[[unsorted]][curious] Date column, insertion order में: Tuesday, Monday, Wednesday, Monday, सब बिखरा हुआ। [[sort]][calm] अब rows को date से sort कर दो। [[runs]][excited] Column बन गया: चार Monday, तीन Tuesday, पाँच Wednesday। Run-length में बस तीन pairs! [[whole]][serious] पर एक column को अकेले sort नहीं कर सकते, वरना row twenty-three का मतलब टूट जाएगा। पूरी rows sort होती हैं। [[second]][thoughtful] दूसरी sort key city: हर date के अंदर cities sort, इसके runs छोटे, और तीसरे column में बिखराव और ज़्यादा। [[range]]Bonus: हर block अपनी dates का min और max रखता है, तो पिछले हफ़्ते की query, बाकी blocks बिना पढ़े skip।

## 11. Several sort orders
[[queries]][curious] पर कुछ queries date से filter करती हैं, कुछ city से। Sort order एक ही चुनें? [[copies]][calm] Vertica का तरीका: data की कई copies तो रखनी ही हैं, crash से बचने के लिए। [[diff]][excited] तो हर copy अलग sort order में रखो! एक copy date से, दूसरी city से। [[pick]]Query आई, तो वो copy चुनो जिसकी sort order सबसे ज़्यादा मदद करे। [[vs]][thoughtful] ये secondary index जैसा लगता है, पर फ़र्क है: यहाँ कोई pointer नहीं, हर copy में पूरे column values ही sorted पड़े हैं। [[cost]][serious] कीमत: हर write को हर copy में, उसकी अपनी order में लगाना पड़ता है।

## 12. Writing into a column store
[[ins]][frustrated] अब नया order आया। Sorted और compressed column files के बीच में एक row घुसानी है, तो सौ files दोबारा लिखो! [[nope]][serious] Update in place, B-tree वाला तरीका, यहाँ नहीं चलता। [[mem]][calm] हल वही LSM: नया write पहले memory में, एक sorted, row-oriented store में। [[merge]]काफ़ी writes जमा हुए, तो उन्हें disk की column files के साथ merge करके, bulk में नई files लिख दो। [[both]][excited] Query दोनों जगह पढ़ती है, memory भी और column files भी, user को फ़र्क दिखता ही नहीं। [[small]][serious] और हर order पर एक नई file? नहीं, छोटी files की बाढ़ आ जाएगी, इसलिए writes हमेशा batch में। [[cloud]][thoughtful] Object storage पर files immutable हैं, तो ये तरीका वहाँ बिल्कुल fit बैठता है।

## 13. When the CPU is the bottleneck
[[shift]][curious] Disk से पढ़ना सस्ता हो गया, तो अब bottleneck कौन? CPU। एक billion rows, हर row पर if-else! [[branch]][frustrated] Row-by-row loop में हर value पर function call, branch, और CPU की pipeline बार-बार टूटती है। [[two]][calm] दो रास्ते हैं। [[compile]]पहला, query compilation: हर query के लिए नया code generate करो, उसे LLVM जैसे compiler से machine code बनाओ, और columns पर चलाओ। [[loop]]पूरी query एक tight loop बन जाती है, बिना function calls के। [[who]][thoughtful] Spark और Redshift ये तरीका इस्तेमाल करते हैं। [[cost]]पर हर नई query पर compile का थोड़ा खर्च भी है।

## 14. Vectorised processing
[[vec]][excited] दूसरा रास्ता: vectorised processing। Query interpret करो, पर एक-एक value नहीं, column values का पूरा batch एक साथ। [[eq]][calm] equals operator: city column का batch लो, Pune से compare करो, और निकला एक bitmap। [[and2]]फिर status के bitmap से AND, और batch का count। [[why]][curious] ये तेज़ क्यों? [[seq]]Memory sequential पढ़ी जाती है, cache misses कम। [[simd]][excited] Tight loop में branches नहीं, SIMD instructions एक साथ कई values पर, और threads parallel में। [[duck]][thoughtful] DuckDB और ClickHouse इसी तरीके पर हैं, और कई बार ये compressed data पर ही चल जाते हैं।

## 15. Data cubes and materialised views
[[again]][curious] अब सोचिए, dashboard हर मिनट refresh होता है, और हर बार वही गिनती। बार-बार scan क्यों? [[mv]][calm] आम view बस query का shortcut है, हर बार दोबारा चलती है। Materialised view में query का result सच में disk पर store होता है। [[cube]]इसका ख़ास रूप है data cube: एक तरफ़ cities, दूसरी तरफ़ dates, हर cell में orders की गिनती। [[totals]][excited] Rows और columns के totals भी precomputed। Delhi के कुल orders, या Wednesday के कुल, बस एक lookup! [[cost]][serious] कीमत: हर write पर cube भी update करना पड़ता है, [[limit]][frustrated] और जो dimension cube में नहीं, उस पर सवाल पूछ ही नहीं सकते। पाँच सौ रुपये से ऊपर वाले orders का share? Amount तो dimension है ही नहीं। [[raw]][thoughtful] इसलिए warehouses raw data रखते हैं, और cubes बस boost के लिए।

## 16. Recap
[[r1]][calm] तो Part four का सार: analytics कम columns और बहुत सारी rows पढ़ता है, इसलिए column storage। [[r2]]Bitmaps, run-length और sort order से छोटे columns, और filters बनते हैं bitwise AND। [[r3]]Writes LSM की तरह memory से bulk merge, और CPU के लिए vectorised या compiled execution। [[r4]]Cubes precomputed हैं, तेज़ पर सीमित। [[look]][warm] और पूरा Chapter four: logs और LSM-trees, B-trees का मुकाबला, secondary, full-text और vector indexes, और आज column storage। [[next]][excited] अगला Chapter five, Encoding and Evolution: data bytes कैसे बनता है, और schema बदले तो पुराना code टूटे नहीं। [[thanks]]देखने के लिए शुक्रिया।
