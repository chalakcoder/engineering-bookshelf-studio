# DDIA Chapter 2 — Hinglish narration

---

## 1. Hook (title)
[[slow]]एक slow app, या एक flaky app, होना न होना बराबर है। [[users]]Users को फ़र्क नहीं पड़ता कि आपके features कितने clever हैं, अगर page दस seconds लेता है या उनका data खो देता है। [[ch]]Chapter two इन्हीं nonfunctional requirements के बारे में है। ये इन्हें describe करने के लिए चार शब्द देता है: [[w1]]performance, [[w2]]reliability, [[w3]]scalability और [[w4]]maintainability। [[measure]]और ये भी दिखाता है कि हर एक को measure कैसे करें।

## 2. Home timeline
[[ex]]Running example है एक social network की home timeline। [[stats]]Users हर second लगभग छह हज़ार posts करते हैं, और हर user करीब दो सौ accounts follow करता है। [[pull]]Option one: compute on read। जब भी कोई app खोले, जिन्हें वो follow करता है उन सबको look up करो और उनके recent posts merge करो। [[pullMath]]Millions of users refresh कर रहे हों, तो ये हर second सैकड़ों million lookups बन जाते हैं। [[push]]Option two: compute on write। जब कोई post करे, उसे तुरंत हर follower की timeline में copy कर दो। [[trivial]]फिर reading बिल्कुल आसान हो जाती है।

## 3. Fan-out and celebrities
[[fan]]इस copying को fan-out कहते हैं, जैसे एक चिट्ठी को दो सौ mailboxes में डालना। [[mv]]ऐसे precomputed result को materialised view कहते हैं। [[cost]]Writes महँगे हो जाते हैं, पर reads बहुत सस्ते। [[celeb]]दिक्कत है celebrities। [[hundredM]]सौ million followers वाले account का एक post, मतलब सौ million writes। [[hybrid]]Fix है एक hybrid: celebrity posts अलग store करो, और timeline पढ़ते वक़्त उन्हें merge कर दो।

## 4. Response time and queues
अब, performance। [[two]]दो numbers मायने रखते हैं। [[rt]]Response time मतलब user कितनी देर wait करता है। [[tp]]Throughput मतलब आप हर second कितनी requests handle करते हैं, इसी से तय होता है कितने servers का खर्च आएगा। [[queue]]जैसे-जैसे server full capacity के करीब पहुँचता है, requests queue में लगने लगती हैं, और response time shoot up करता है। [[retry]]ऊपर से, slow responses पर clients time out होकर retry करते हैं, और load बढ़ जाता है। [[storm]]ये retry storm system को original spike ख़त्म होने के बहुत बाद तक broken रख सकता है।

## 5. Percentiles
तो response time report कैसे करें? [[avg]]Average से तो नहीं। [[sort]]हर request को fastest से slowest तक sort करो। [[p50]]बीच वाली request median है, यानी p50: typical experience। [[p99]]p99 निन्यानवे percent requests से slow होती है। [[tail]]ये tail latencies मायने रखती हैं, [[valuable]]क्योंकि सबसे slow requests अक्सर आपके सबसे valuable customers की होती हैं, जिनके पास सबसे ज़्यादा data है।

## 6. Tails and SLOs
[[fan]]Tails और बिगड़ जाती हैं जब एक page कई backend services को call करता है, क्योंकि आपको सबसे slow call का wait करना पड़ता है। [[onePct]]अगर सिर्फ़ एक percent calls slow हों, तो सौ calls करने वाला page ज़्यादातर वक़्त slow रहेगा। [[slo]]Teams अपने targets को service level objective के रूप में लिखती हैं, जैसे p99 एक second से कम। [[sla]]Service level agreement वो contract है जो बताता है कि target miss होने पर क्या होगा। [[merge]]और अलग-अलग machines के percentiles का कभी average मत निकालो। उनके histograms merge करो।

## 7. Faults vs failures
[[rel]]Reliability मतलब चीज़ें गड़बड़ होने पर भी काम करते रहना। [[fault]]Fault मतलब एक part का टूटना, जैसे एक disk। [[failure]]Failure मतलब पूरा system अपने users के लिए रुक जाना। [[goal]]Goal है faults को failures बनने से रोकना। [[scale]]Scale पर faults रोज़ की बात हैं। [[disks]]दस हज़ार disks हों, तो लगभग हर दिन एक disk मरती है। [[indep]]Hardware faults ज़्यादातर independent होते हैं। [[corr]]Software faults correlated होते हैं: एक ही bug हर machine को एक ही पल में hit करता है।

## 8. Redundancy and people
[[red]]Modern systems इसे software में redundancy से handle करते हैं। अगर एक machine मर जाए, तो दूसरी संभाल लेती है, [[rolling]]जिससे आप एक-एक node को बिना downtime के upgrade भी कर सकते हैं। [[people]]लेकिन outages की सबसे बड़ी वजह लोग हैं, ख़ासकर configuration changes। [[blame]]इसका जवाब blame नहीं है। [[list]]जवाब है fast rollbacks, gradual rollouts, अच्छी monitoring, और [[post]]blameless postmortems, जो इंसान को सज़ा देने के बजाय system को fix करें।

## 9. Scalability
[[wrong]]क्या आपका system scalable है? ये ग़लत सवाल है। [[describe]]इसके बजाय अपना load describe करो, और पूछो: अगर ये इस ख़ास तरीके से बढ़ा, तो हमारे options क्या हैं? [[up]]आप बड़ी machine लेकर scale up कर सकते हो, [[disk]]कई machines के बीच एक disk array share कर सकते हो, [[out]]या कई independent machines पर scale out कर सकते हो। [[nomagic]]कोई magic recipe नहीं है। [[tenx]]हर बार load दस गुना बढ़े, तो design दोबारा सोचने के लिए तैयार रहो, [[dont]]और जो scale अभी है ही नहीं, उसके लिए build मत करो।

## 10. Maintainability
[[maint]]आख़िर में, maintainability। [[cost]]Software का ज़्यादातर cost launch के बाद आता है: bugs fix करना, उसे चलाते रहना, और नई ज़रूरतों के हिसाब से ढालना। [[three]]तीन principles मदद करते हैं। [[op]]Operability: इसे चलाना आसान बनाओ। [[simp]]Simplicity: complexity को अच्छे abstractions के पीछे छुपाओ, [[sql]]जैसे SQL छुपा लेता है कि data store कैसे होता है। [[evo]]Evolvability: इसे बदलना आसान बनाओ। [[rev]]और changes को reversible रखो, ताकि आप तेज़ी से move कर सको और कुछ गड़बड़ हो तो वापस switch कर सको।

## 11. Recap
तो, चार शब्द। [[r1]]Performance: response time को percentiles से measure करो, averages से नहीं। [[r2]]Reliability: faults को tolerate करो ताकि वो कभी failures न बनें। [[r3]]Scalability: scale करने से पहले अपना load describe करो। [[r4]]Maintainability: उन लोगों के लिए design करो जो आपके बाद आएँगे। [[next]]अगले chapter में हम data models explore करेंगे: relational, document और graph। [[thanks]]देखने के लिए शुक्रिया।
