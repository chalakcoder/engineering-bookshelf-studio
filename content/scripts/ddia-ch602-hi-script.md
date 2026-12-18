# DDIA Chapter 6, Part 2 — Hinglish narration

---

## 1. Hook (title)
[[save]][curious] सोचिए, आपने food app में अपना delivery address बदला, Save दबाया, और screen बोली: saved! [[refresh]][pause] फिर page refresh किया... [[old]][dramatic] और वही पुराना address वापस! [[notlost]][thoughtful] Data खोया नहीं था। बस आपका read एक ऐसे follower पर गया, जो अभी थोड़ा पीछे चल रहा था। [[ch]][calm] ये है Chapter six, Replication, का Part two: replication lag और उसकी anomalies। [[promise]][excited] आज तीन अजीब bugs trace करेंगे, और हर एक का fix, step by step!

## 2. Why followers fall behind
[[readheavy]][calm] Part one वाला food app याद है? वहाँ लोग order कम करते हैं, पर menu, reviews और order status बहुत ज़्यादा पढ़ते हैं। [[scale]]तो plan simple है: writes एक leader पर, और reads के लिए followers बढ़ाते जाओ। [[async]][serious] पर ये तभी चलता है जब replication asynchronous हो। [[sync]][frustrated] दस followers, सब synchronous? एक भी node slow या down, और हर write अटक जाएगा। [[lag]][thoughtful] तो async ही रास्ता है, और इसकी कीमत है lag: leader position two thousand पर है, follower one nineteen ninety-eight पर, और follower two सिर्फ़ nineteen sixty पर।

## 3. Eventually... but when?
[[same]][curious] एक ही पल में, एक ही सवाल leader से पूछो और follower two से, तो दो अलग जवाब मिलेंगे। [[stop]][calm] पर writes रोक दो और थोड़ा रुको, तो सारे followers पकड़ लेते हैं, और सब copies एक जैसी हो जाती हैं। [[ec]]इसी को कहते हैं eventual consistency। [[how]][thoughtful] पर "eventually" मतलब कितनी देर? कोई limit नहीं! [[normal]]आमतौर पर एक second से भी कम, [[spike]][dramatic] पर system full load पर हो, या network अटका हो, तो कई seconds, यहाँ तक कि minutes। [[measure]][calm] Leader-based system में lag नापना आसान है: leader की log position में से follower की position घटाओ, और उस पर alert लगाओ।

## 4. Anomaly 1: your own write vanishes
[[trace]][serious] अब hook वाला bug, step by step। [[write]]Asha ने address बदला: write leader पर गया, log position two thousand one, [[ok]]और तुरंत OK। [[read]][curious] Refresh हुआ, और load balancer ने read follower two को भेजा, [[stale]]जो अभी nineteen ninety-eight पर है। [[old]][frustrated] Screen पर पुराना address! Lag बस कुछ milliseconds का था, पर refresh उससे भी तेज़ निकला। Asha सोचती है, मेरा change गया। [[need]][calm] यहाँ चाहिए read-after-write consistency, यानी read-your-writes: user को अपने किए changes हमेशा दिखें। [[others]][thoughtful] दूसरों के changes थोड़ी देर बाद दिखें, तो चलेगा।

## 5. Fix 1: read your own data from the leader
[[fix1]][calm] पहला fix: जो चीज़ user ख़ुद बदल सकता है, वो leader से पढ़ो, बाकी सब followers से। [[profile]]Asha का अपना profile और address, हमेशा leader से। [[menu]]Restaurant का menu, या किसी और की profile, followers से। [[rule]][thoughtful] इसके लिए database से कुछ पूछना नहीं पड़ता, बस app को पता हो कि ये data किसका है। [[catch]][frustrated] पर अगर app में ज़्यादातर चीज़ें user edit कर सकता है, तो ज़्यादातर reads leader पर जाएँगे, [[lost]][sighs] और read scaling का पूरा फायदा ख़त्म!

## 6. Fix 2: a time window after each write
[[fix2]][calm] दूसरा fix: समय से तय करो। [[stamp]]App याद रखे कि user ने आखिरी update कब किया, जैसे उसकी session में एक timestamp। [[window]]उसके बाद एक minute तक, उस user के सारे reads leader से। [[after]][playful] Minute बीत गया? अब followers से पढ़ो, वो पकड़ चुके होंगे। [[monitor]][thoughtful] साथ में followers का lag monitor करो, और जो follower एक minute से ज़्यादा पीछे हो, उसे reads भेजना ही बंद। [[guess]][serious] पर ध्यान दीजिए, ये एक अंदाज़ा है: lag कभी एक minute से भी बढ़ गया, तो bug वापस।

## 7. Fix 3: remember your write's position
[[fix3]][excited] तीसरा fix सबसे precise है: client अपने आखिरी write का timestamp याद रखे। [[pos]]Asha का write था position two thousand one, तो app ये number अपने साथ रखता है। [[ask]][calm] Read आया, पर follower two सिर्फ़ nineteen ninety-eight पर है, उसने two thousand one अभी देखा ही नहीं। [[route]]तो या तो read किसी ऐसे follower पर जाए जो two thousand one पार कर चुका है, [[wait]]या follower two रुककर पहले catch up करे। [[logical]][thoughtful] ये timestamp log position जैसा logical हो तो best। Wall clock का time हो, तो clocks का sync होना ज़रूरी, जो Chapter nine में देखेंगे। [[mongo]]MongoDB के causally consistent sessions कुछ ऐसा ही करते हैं, और PostgreSQL का follower भी बता सकता है कि उसने कौन सा LSN replay कर लिया।

## 8. One user, two devices
[[devices]][curious] अब twist: Asha ने laptop से address बदला, और फिर phone पर app खोला। [[nometa]][frustrated] Phone को पता ही नहीं कि laptop ने position two thousand one पर लिखा था। [[central]][calm] तो "आखिरी write" वाला metadata किसी central जगह रखना पड़ेगा, किसी एक device पर नहीं। [[regions]][serious] और replicas अलग regions में हों, तो दिक्कत और बढ़ती है: laptop home broadband से एक region तक जाता है, phone mobile network से शायद दूसरे region। [[same]]Leader से पढ़ना हो, तो उस user के हर device को leader वाले region पर ही route करना होगा।

## 9. So far
[[sofar]][calm] एक साँस लेते हैं। अब तक: [[s1]]async followers पीछे रहते हैं, और "eventually" की कोई limit नहीं। [[s2]]Read-your-writes: अपना change कभी ग़ायब नहीं दिखना चाहिए। [[s3]]Fixes: leader से पढ़ो, time window रखो, या write की position याद रखो। [[s4]]और अलग devices पर ये सब मुश्किल। [[weird]][dramatic] पर अगला bug इससे भी अजीब है... [whispers] इसमें time पीछे चलता है।

## 10. Anomaly 2: time goes backwards
[[reviews]][playful] Asha एक restaurant के reviews देख रही है। [[ravi]]Ravi ने अभी नया review लिखा, position two thousand five। [[r1]][calm] पहला refresh follower one पर गया, जो two thousand five पर है, तो Ravi का review दिखा। [[r2]][curious] दूसरा refresh follower two पर गया, जो अभी nineteen ninety-nine पर है... [[gone]][dramatic] और review ग़ायब! [[back]][frustrated] Asha को लगता है, time पीछे चला गया: पहले कुछ देखा, फिर वो मिट गया। [[mono]][thoughtful] इसे रोकने वाला guarantee कहलाता है monotonic reads।

## 11. Fix: pin each user to one replica
[[promise]][calm] Monotonic reads का वादा छोटा है: पुराना data दिख सकता है, पर एक बार नया देख लिया, तो उसके बाद उससे पुराना कभी नहीं। [[ladder]]ये eventual consistency से strong है, पर strong consistency से कमज़ोर। [[hash]][excited] Fix: हर user हमेशा एक ही replica से पढ़े। [[calc]]जैसे user ID का hash लो, और उसके हिसाब से एक fixed replica चुनो: Asha के लिए हमेशा follower one। [[fail]][serious] पर follower one fail हुआ, तो Asha के reads दूसरे replica पर भेजने पड़ेंगे, [[careful]][thoughtful] और अगर वो replica ज़्यादा पीछे हुआ, तो time फिर से पीछे चल सकता है।

## 12. Anomaly 3: the answer before the question
[[chat]][curious] तीसरा bug सबसे दिमाग़ घुमाने वाला है। [[q]]Asha delivery partner Raju से chat में पूछती है: "Order कहाँ है?" [[a]]Raju जवाब देता है: "Gate पर खड़ा हूँ!" [[order]][calm] Asha और Raju के लिए order बिलकुल सही है। [[observer]][dramatic] पर support agent की screen पर पहले आता है जवाब, "Gate पर खड़ा हूँ!", और उसके बाद सवाल! [[cause]][frustrated] जैसे Raju भविष्य देख रहा हो। Causality टूट गई। [[prefix]][thoughtful] इसका guarantee है consistent prefix reads: writes जिस order में हुए, कोई भी पढ़े, उसे उसी order में दिखें।

## 13. Why shards break the order
[[single]][calm] एक leader और एक log हो, तो ये bug आता ही नहीं, क्योंकि हर follower सब कुछ उसी order में apply करता है। [[shards]][serious] पर बड़े systems में data shards में बँटा होता है, और हर shard अपनी replication अलग चलाता है। Shards के बीच कोई global order नहीं। [[qa]]सवाल shard A पर गया, जिसका follower दस seconds पीछे है, [[ab]]और जवाब shard B पर, जिसका follower बिलकुल fresh। [[read]][dramatic] Agent दोनों followers से पढ़ता है: जवाब मिला, सवाल नहीं! [[fix]][calm] Fix: causally related writes एक ही shard पर, जैसे पूरी chat उसकी conversation ID से एक shard पर। [[track]][thoughtful] ये हमेशा मुमकिन नहीं, तब causal dependencies track करने वाले algorithms चाहिए, जो इसी chapter में आगे आएँगे।

## 14. App or database?
[[worst]][thoughtful] तो असली सवाल: lag अगर minutes तक बढ़ जाए, तो आपके app का क्या होगा? जैसे Diwali sale का load, और followers पाँच minute पीछे। [[fine]][calm] कोई फ़र्क़ नहीं पड़ता, तो eventual consistency काफ़ी है। [[bad]][serious] अगर users को अजीब चीज़ें दिखेंगी, तो read-after-write जैसा guarantee चाहिए। [[pretend]][frustrated] सबसे बड़ी गलती: replication async है, पर code ऐसे लिखा जैसे sync हो। [[appcode]]और हर fix app code में डालना? Complex भी, और गलत होना बहुत आसान। [[db]][excited] बेहतर ये कि database ख़ुद मज़बूत guarantees दे, ताकि developers को ये सब सोचना ही न पड़े।

## 15. Stronger guarantees
[[tx]][calm] इसीलिए transactions बने: database का वादा कि ऐसे subtle issues वो ख़ुद संभालेगा, Chapter eight में। [[gaveup]][thoughtful] Single-node databases में transactions बरसों से हैं, पर distributed दुनिया में कई databases ने उन्हें छोड़ दिया, ये कहकर कि scale पर eventual consistency ही चलेगी। [[nuance]][serious] सच इससे ज़्यादा nuanced है। [[lin]][excited] और सबसे strong guarantee, linearizability: हर read को latest write दिखे, जैसे data की एक ही copy हो, Chapter ten में। [[ladder]][calm] तो एक सीढ़ी बनती है: नीचे eventual, बीच में आज के तीन guarantees, और सबसे ऊपर linearizable।

## 16. Recap
[[r1]][calm] तो Part two का सार: async followers reads को scale करते हैं, पर पीछे रहते हैं, और "eventually" की कोई limit नहीं। [[r2]]Read-your-writes: अपना data leader से, time window, या write की position याद रखो। [[r3]]Monotonic reads: हर user एक ही replica से, ताकि time पीछे न चले। [[r4]]Consistent prefix: related writes एक shard पर, ताकि जवाब सवाल से पहले न आए। [[r5]][thoughtful] और lag को app पर छोड़ने से बेहतर, database से guarantees माँगो। [[next]][warm] अगले part में: अगर leader एक नहीं, कई हों तो? Multi-leader replication, और उसके conflicts। [[thanks]]देखने के लिए शुक्रिया।
