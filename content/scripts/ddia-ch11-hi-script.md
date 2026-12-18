# DDIA Chapter 11 — Hinglish narration

---

## 1. Hook (title)
[[bug]]रात के दो बजे एक buggy deploy ने आपकी recommendations table में लाखों गलत rows लिख दीं। [[db]]अगर ये live database होता, तो हर गलत row ढूँढकर ठीक करनी पड़ती। [[rerun]]लेकिन batch job के साथ इलाज आसान है: output delete करो, code fix करो, और rerun। [[ch]]Chapter eleven batch processing के बारे में है: [[scale]]एक laptop की Unix pipeline से लेकर हज़ारों machines वाले Spark clusters तक।

## 2. Three kinds of systems
[[online]]Systems तीन तरह के होते हैं। Online service एक request लेती है और जल्दी जवाब देती है, यहाँ response time मायने रखता है। [[batch]]Batch job एक fixed, bounded input लेता है, उसे crunch करता है, और output लिखता है। [[through]]यहाँ measure होता है throughput: एक घंटे में कितना data process हुआ। [[sched]]ऐसे jobs minutes से लेकर days तक चलते हैं, अक्सर किसी schedule पर। [[stream]]और stream processing में input कभी खत्म नहीं होता, उसे हम अगले chapter में देखेंगे।

## 3. The batch contract
[[immut]]Batch का contract simple है: input files read-only हैं, job उन्हें कभी नहीं बदलता। [[derived]]Output derived data है, जो हर run में शुरू से दोबारा बनता है। [[human]]इसका फ़ायदा है human fault tolerance: गलत code deploy हुआ, तो rollback करो और rerun, output फिर से सही। [[reuse]]वही input files कई jobs को feed कर सकती हैं। [[cost]]कीमत ये है कि एक byte बदलने पर भी पूरा input दोबारा process होता है, और results घंटों बाद आते हैं।

## 4. The Unix pipeline
[[log]]शुरुआत एक machine से। मान लीजिए web server का log है, और सवाल है: सबसे popular पाँच pages कौन से हैं? [[cat]]cat से file पढ़ो, [[awk]]awk से हर line का URL निकालो, [[sort]]sort से same URLs को पास-पास लाओ, [[uniq]]uniq dash c से गिनो, [[top]]फिर count से sort करके head से top five। [[fast]]छह छोटे tools, और gigabytes का data seconds में।

## 5. Hash table vs sorting
[[two]]Count करने के दो तरीके हैं। [[hash]]एक script memory में hash table रखती है: हर distinct URL के लिए एक counter। [[fits]]जब तक distinct URLs RAM में fit हों, ये बहुत fast है। [[spill]]Unix sort अलग चलता है: data का एक chunk sort करो, disk पर segment file लिखो, [[merge]]फिर सारे sorted segments को merge करो, जैसे LSM tree compaction में। [[big]]ये तब भी चलता है जब data RAM से कई गुना बड़ा हो। [[limit]]लेकिन एक machine की disk की सीमा है, आगे cluster चाहिए।

## 6. Distributed storage
[[dos]]Batch cluster एक distributed operating system जैसा है। [[dfs]]Filesystem की जगह आता है distributed filesystem, जैसे HDFS, या object store, जैसे S3। [[blocks]]Files एक सौ अट्ठाईस MB के बड़े blocks में बँटती हैं, जो कई machines पर रहते हैं। [[rep]]Machine खराब हो तो बचाव के लिए हर block की तीन copies, [[ec]]या erasure coding, जिसमें parity pieces से खोया data कम storage में वापस बनता है। [[rename]]एक trap: S3 पर directory rename असल में हर object की copy है, atomic नहीं।

## 7. Scheduling and workflows
[[orch]]कौन सा task किस machine पर चलेगा, ये decide करता है orchestrator, जैसे Kubernetes या YARN। [[dilemma]]जब दो jobs को सौ-सौ cores चाहिए पर cluster में एक सौ साठ हैं, तो fairness और efficiency में trade-off होता है। [[dag]]Jobs जुड़ते हैं workflows में, एक DAG, जिसे Airflow जैसा tool चलाता है। [[fault]]और जब कोई task बीच में मर जाए, [[retry]]तो उसका partial output फेंको और सिर्फ़ उस task को कहीं और rerun करो, इसलिए सस्ते spot instances batch के लिए perfect हैं।

## 8. MapReduce and dataflow
[[mr]]Two thousand four में Google का MapReduce आया, जो असल में Unix pipeline का distributed version है। [[read]]Input को records में बाँटो, [[map]]map function हर record से key-value pair निकालता है, [[sortk]]framework keys से sort करता है, [[reduce]]और reduce function एक key की सारी values पर काम करता है। [[slow]]Problem ये थी कि हर stage के बाद सब कुछ distributed filesystem पर लिखा जाता था। [[spark]]Spark और Flink जैसे dataflow engines stages को memory में pipeline करते हैं, इसलिए वो जीत गए।

## 9. The shuffle
[[shuffle]]इन सबका दिल है shuffle। [[mappers]]हर mapper अपने output को हर reducer के लिए एक file में बाँटता है, hash of key mod reducers के हिसाब से, और हर file को sort करता है। [[fetch]]फिर हर reducer हर mapper से अपनी file लाता है, [[mergek]]और उन्हें merge-sort करता है। [[meet]]नतीजा: एक जैसी keys एक ही reducer पर मिलती हैं। [[notrand]]नाम के बावजूद shuffle random नहीं है, ये एक distributed sort है, और हर GROUP BY और JOIN इसी पर चलता है।

## 10. Sort-merge join
[[join]]अब एक join: एक तरफ़ clickstream events, दूसरी तरफ़ users की profiles। [[key]]दोनों को user ID से key करो। [[same]]Shuffle एक user की profile और उसके सारे events को एक ही reducer पर पहुँचा देता है, [[first]]profile सबसे पहले, इसे secondary sort कहते हैं। [[nonet]]Reducer एक वक़्त में एक ही user याद रखता है और कोई network call नहीं करता। [[age]]फिर दूसरा job URL से shuffle करके हर page के viewers की age गिनता है।

## 11. Output into production
[[serve]]Batch output, जैसे recommendations, आखिर में production तक पहुँचना चाहिए। [[bad]]गलत तरीका: हर task से live database में row-by-row writes, ये slow है, database को overwhelm करता है, और retry पर duplicate rows बनती हैं। [[stream]]बेहतर: output को Kafka जैसी stream में डालो, consumers अपनी speed से पढ़ें। [[bulk]]या सबसे अच्छा: job खुद database files build करे, [[swap]]और bulk load के बाद एक atomic swap में नया version live हो। [[sql]]और आज ये सब SQL और DataFrames से लिखा जाता है, batch engines और warehouses एक हो रहे हैं।

## 12. Recap
[[r1]]तो, batch में input immutable है और output derived, इसलिए bug का इलाज है rerun। [[r2]]Cluster एक distributed OS है: storage, scheduler और workflows। [[r3]]Shuffle एक distributed sort है, जिस पर हर GROUP BY और join चलता है। [[r4]]MapReduce से dataflow और फिर SQL तक, usability जीती। [[next]]अगले chapter में input कभी खत्म नहीं होगा: stream processing। [[thanks]]देखने के लिए शुक्रिया।
