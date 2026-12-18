# DDIA Chapter 12 — Hinglish narration

---

## 1. Hook (title)
[[dip]][curious] सोचिए, Diwali sale चल रही है, और dashboard पर अचानक orders एक मिनट के लिए zero! [[spike]][dramatic] और अगले ही पल, दोगुने! [[calm]][thoughtful] पर customers तो पूरे समय बराबर order कर रहे थे... [[deploy]][playful] हुआ बस इतना कि stream processor एक मिनट redeploy हुआ, और उसने events अपनी घड़ी से गिने। [[ch]][excited] यही है Chapter twelve, stream processing। [[journey]][calm] आज एक event के साथ पूरा सफ़र करेंगे।

## 2. Data that never ends
[[bounded]][calm] Batch job मानता है कि input कहीं खत्म होता है। [[unbounded]][curious] पर food delivery app का data कब खत्म होता है? [pause] कभी नहीं! [[event]][playful] Order placed, rider assigned, delivered, हर एक छोटा सा event है, immutable, timestamp के साथ। [[topic]][calm] App इन्हें orders topic में भेजता है, [[push]][excited] और kitchen, rider और analytics, सबको नया event तुरंत push होता है।

## 3. Drop, buffer or block
[[fast]][dramatic] अब sale की रात, orders की बाढ़, और consumer धीमा पड़ गया। [curious] क्या करें? [[drop]][serious] Events drop कर दो? गिनती गलत हो जाएगी। [[buffer]][thoughtful] Queue में buffer करो? पर queue memory से बड़ी हो गई तो? [[back]][calm] या backpressure, यानी भेजने वाले को रुकवा दो, जैसे TCP करता है। [[broker]][excited] और अगर machine ही crash हो जाए? कुछ न खोए, इसलिए बीच में broker, जो हर message disk पर durable रखता है।

## 4. Load balancing and fan-out
[[lb]][calm] एक topic, कई consumers। Load balancing में हर order किसी एक worker को मिलता है, काम बँट जाता है। [[fan]][playful] Fan-out में हर event हर service को जाता है। [[ack]][calm] काम पूरा? Worker ack भेजता है। [[redeliver]][dramatic] पर worker बीच में crash हुआ, तो broker वो order किसी और को दे देता है... [[order]][frustrated] और order बिगड़ जाता है। [[dlq]][serious] जो message हर बार crash कराए, उसे dead letter queue में डालो।

## 5. The log-based broker
[[log]][excited] अब आता है इस chapter का हीरो, Kafka जैसा log। [[parts]][calm] सोचिए cricket का live score, हर ball एक event, एक append-only log में। [[offset]][playful] हर ball का number है, offset, और पढ़ने से वो मिटता नहीं। [[bookmark]][thoughtful] Broker बस याद रखता है कि score app ball forty-two तक पढ़ चुका है, जैसे bookmark। [[replay]][excited] Highlights app बाद में आए? ball one से replay कर ले! [[lag]][serious] बस बहुत पीछे मत छूटिए, पुराने segments delete हो जाते हैं।

## 6. Dual writes vs CDC
[[dual]][curious] एक phone की price बदली। App database में लिखता है, और search index में भी, यानी dual write। [[race]][dramatic] Client one ने लिखा four ninety-nine, client two ने three ninety-nine, पर index तक उल्टे order में पहुँचे। [[diverge]][frustrated] Database कहता है three ninety-nine, search कहता है four ninety-nine, कोई error नहीं! [[cdc]][calm] इलाज है change data capture: database इकलौता leader, उसका log एक stream। [[followers]][excited] Index, cache, warehouse सब उसी order में चलते हैं।

## 7. State is the integral of events
[[ledger]][calm] अपनी UPI passbook देखिए। हर credit और debit एक event है। [[integral]][thoughtful] और balance? उन सबका जोड़, यानी events का integral। [[two]][playful] Table और log दुश्मन नहीं, एक ही सिक्के के दो पहलू। [[source]][excited] Log को source of truth रखो, bug आया तो fix करो और views दोबारा बनाओ। [[compact]][calm] Compaction हर key की सिर्फ़ latest value रखता है। [[gdpr]][serious] पर GDPR कहे data मिटाओ, तो immutability की भी हद है।

## 8. Event time vs processing time
[[etime]][curious] Metro में आपने खाने को rating दी, नौ बजकर दो मिनट, ये event time। [[ptime]][playful] पर phone को network मिला नौ बजकर बीस पर, ये processing time। [[fake]][dramatic] Hook वाला fake outage यही था: processing time से गिना, तो pause dip बन गया, फिर spike। [[late]][thoughtful] तो event time से गिनो। पर window पूरी कब मानें, जब straggler देर से आए? [[options]][calm] छोड़ दो, correction भेजो, या watermark से बताओ कि अब पुराने नहीं आएँगे।

## 9. Four kinds of windows
[[tumble]][playful] Cricket से समझिए। Tumbling window: हर over के runs, बिना overlap। [[hop]][calm] Hopping window: पिछले पाँच overs के runs, हर over पर update। [[slide]][curious] Sliding window: एक दूसरे से पाँच minutes के अंदर के सारे events। [[session]][thoughtful] Session window: user जब तक app पर active है, उसकी कोई fixed length नहीं। [[state]][serious] याद रखिए, बड़ी window यानी ज़्यादा state, memory या disk में।

## 10. Stream joins
[[ss]][curious] User ने biryani search किया। Click किया या नहीं? Stream-stream join, एक घंटे की window में। [[st]][calm] Stream-table join: हर order को user profile से enrich करो, profiles की local copy CDC से ताज़ा। [[tt]][playful] Table-table join: posts और follows मिलकर बनती है आपकी timeline। [[common]][thoughtful] तीनों में join state रखता है, इसलिए order मायने रखता है। [[tax]][dramatic] और September की sale को आज के नए GST rate से join किया? गलत जवाब! [calm] हर rate version को उसकी ID दो।

## 11. Exactly-once, effectively
[[crash]][dramatic] Cashback event process हुआ, और commit से ठीक पहले crash! [[retry]][curious] Retry पर cashback दो बार? नहीं..., काम दो बार चले, पर असर एक बार, यानी effectively-once। [[micro]][calm] Spark छोटे microbatches बनाता है, [[checkpoint]][thoughtful] Flink barriers भेजकर checkpoints लेता है। [[atomic]][excited] Kafka output, state और offset एक साथ commit करता है। [[idem]][playful] और बाहर के लिए idempotence: count plus one नहीं, offset fifty-two तक count seventeen।

## 12. Recap
[[r1]][calm] तो, ordered streams के लिए log-based broker, offsets और replay के साथ। [[r2]][thoughtful] Dual writes नहीं, CDC। [[r3]][playful] State events का integral है। [[r4]][serious] Event time से गिनो, stragglers का plan रखो, और sinks idempotent। [[next]][excited] अगले chapter में zoom out: streams और logs पूरी company के data की रीढ़ कैसे बनते हैं, A Philosophy of Streaming Systems। [[thanks]][warm] देखने के लिए शुक्रिया।
