# DDIA Chapter 13 — Hinglish narration

---

## 1. Hook (title)
[[sale]][playful] सोचिए, Diwali sale चल रही है, और seller ने एक phone का price घटाकर सत्रह हज़ार कर दिया। [[split]][dramatic] Database में नया price... पर search में अब भी पुराना, बीस हज़ार! [[forever]][frustrated] और ये फ़र्क कभी अपने-आप ठीक नहीं होता। [[ch]][calm] Chapter thirteen इसी का इलाज है, और इस बार book खुलकर एक side लेती है। [[log]][excited] हीरो है एक ordered log: हर fact एक बार लिखो, बाकी सब उससे derive करो।

## 2. Many tools, many copies
[[one]][thoughtful] कोई एक database सब कुछ नहीं कर सकता। [[tools]]तो एक shopping app असल में कई tools जोड़ता है: database, search index, cache, warehouse, recommendations। [[copies]][serious] यानी एक ही product की पाँच copies, पाँच अलग जगह। [[hard]][sighs] असली मुश्किल tools चलाना नहीं, सारी copies को सही रखना है। [[record]][calm] इनमें एक system of record होता है, बाकी सब derived data, जिसे दोबारा बनाया जा सकता है।

## 3. Dual writes vs one log
[[dual]][curious] पहला idea: application खुद दोनों जगह लिखे, database में भी, search में भी। [[race]][dramatic] अब दो sellers एक ही second में price बदलते हैं। Database में पहले A पहुँचा, search में पहले B! [[disagree]][frustrated] Database कहता है B, search कहता है A, हमेशा के लिए। [[cdc]][excited] इलाज: सिर्फ़ database में लिखो, वही order तय करे, और change data capture उसी order में log से index तक पहुँचाए। [[same]][calm] Same order, same result। [[xa]]Distributed transactions भी एक रास्ता है, पर slow और fragile।

## 4. When one order is not enough
[[limits]][thoughtful] पर एक total order की भी हद है। [[limit]]Log बड़ा हो तो shards में बँटता है, फिर अलग data centers, अलग microservices, offline phones, और इनके बीच कोई common order नहीं। [[unfriend]][playful] अब एक किस्सा: आपने ex को unfriend किया, फिर friends को एक गुस्से वाला post भेजा। [[late]][dramatic] पर unfriend वाला event देर से पहुँचा... [[oops]]और notification ex के पास चली गई! [whispers] Oops। [[open]][serious] Causality को सही पकड़ना, book के हिसाब से, अब भी एक खुला सवाल है।

## 5. Reprocessing: the third rail
[[change]][curious] अब पूरा data एक नए model में बदलना हो, तो? [[rail]][playful] Railways से सीखिए: gauge बदलना था, तो track पर तीसरी rail बिछा दी गई, ताकि दोनों तरह की trains साथ चलें। [[view]][calm] Data में भी वही: उसी log को replay करके नया view बनाइए, पुराने के बगल में। [[shift]]Users को धीरे-धीरे नए view पर ले जाइए, [[undo]][excited] और हर कदम undo हो सकता है! [[kappa]][thoughtful] Kappa architecture में batch और stream के लिए एक ही engine, एक ही code।

## 6. Unbundling the database
[[index]][curious] जब आप CREATE INDEX चलाते हैं, database असल में क्या करता है? [[snap]]Snapshot लेता है, index बनाता है, फिर बीच के changes catch up करता है, [[keep]]और आगे हर write पर उसे update रखता है। [[same]][excited] यही तो CDC है! [[unbundle]][thoughtful] तो आपकी company का पूरा dataflow एक बड़ा database है, बस अलग-अलग tools में खुला हुआ। [[loose]]Log इन्हें जोड़ता है, और एक consumer धीमा हो, तो बाकी पर असर नहीं। [[but]][serious] पर हर नया tool एक नया सिरदर्द है, ज़रूरत हो तभी जोड़िए।

## 7. Subscribe, don't ask
[[sheet]][playful] Excel sheet याद कीजिए: एक cell बदला, और total, chart, सब अपने-आप update। [[goal]][thoughtful] Data systems से भी यही चाहिए, बस fault tolerance और scale के साथ। [[fx]][curious] अब एक shopping app, जहाँ dollar में कुछ खरीदना है। [[ask]]Purchase service हर order पर rate service को call करे? [[down]][frustrated] Rate service down, तो purchase भी down। [[sub]][excited] Dataflow तरीका: rate updates पहले से subscribe करो, और local copy में रखो। [[fast]][calm] सबसे तेज़ network call वो है, जो करनी ही न पड़े।

## 8. Write path meets read path
[[paths]][thoughtful] हर derived data दो रास्तों के मिलने की जगह है। [[write]]Write path पहले से काम करता है, data आते ही। [[read]]Read path तब, जब कोई पूछे। [[move]][calm] Cache और index बस काम को read time से write time पर खिसकाते हैं। [[screen]][excited] अब इस write path को सीधे user की screen तक खींचिए! [[score]][playful] छक्का लगा, event log से होकर, एक second में लाखों phones पर score बदल गया। [[offline]][calm] Phone offline था? वापस आते ही, log consumer की तरह, वहीं से पढ़ना शुरू।

## 9. The end-to-end argument
[[pay]][dramatic] UPI पर आपने ग्यारह सौ रुपये भेजे, reply नहीं आया, और आपने दोबारा Pay दबा दिया। [[who]][curious] अब double charge कौन रोकेगा? [[tcp]]TCP? वो सिर्फ़ एक connection के अंदर duplicate packets हटाता है। [[txn]][sighs] Database transaction? दूसरी request उसके लिए बिल्कुल नई transaction है। [[id]][excited] असली इलाज: phone पर ही एक unique request ID बनाओ, और database उसी ID की दूसरी entry reject कर दे। [[e2e]][serious] यही है end-to-end argument: कुछ guarantees सिर्फ़ दोनों सिरों पर ही मिलती हैं।

## 10. Constraints through a log
[[tatkal]][excited] अब Tatkal की आखिरी seat, और दो लोग एक ही second में click करते हैं। [[nolock]][curious] बिना locks के कौन जीतेगा? [[shard]]हर request seat number के hash से एक log shard में जाती है। [[single]][calm] उस shard को एक ही processor, एक thread पर, order में पढ़ता है। [[first]]जो पहले log में आया, seat उसकी, [[second]][sighs] दूसरे को साफ़ मना। [[multi]][thoughtful] Request ID के साथ, कई shards वाला payment भी बिना two-phase commit के हो जाता है।

## 11. Timeliness vs integrity
[[two]][thoughtful] Consistency असल में दो चीज़ें है। [[time]]Timeliness: कल की coffee अभी statement में नहीं दिखी, [calm] थोड़ा रुकिए, अपने-आप आ जाएगी। [[integ]][serious] Integrity: balance ही गलत जुड़ गया, तो इंतज़ार से कुछ ठीक नहीं होगा। [[sorry]][playful] और कई constraints में sorry बोलना सस्ता है: airlines जानबूझकर overbook करती हैं, और upgrade देकर मना लेती हैं। [[audit]][serious] बस एक शर्त: trust, but verify, अपने data को लगातार check करते रहिए।

## 12. Recap
[[r1]][calm] तो, हर fact एक ordered log में एक बार लिखिए, बाकी सब derive कीजिए। [[r2]]Schema बदलना हो, तो replay करके नया view साथ-साथ चलाइए। [[r3]]Duplicates को दोनों सिरों पर request ID से रोकिए। [[r4]]और timeliness थोड़ी ढीली चल सकती है, integrity कभी नहीं। [[next]][thoughtful] अगले chapter में सवाल technology का नहीं, इंसानों का है: data के साथ सही काम करना। [[thanks]][warm] देखने के लिए शुक्रिया।
