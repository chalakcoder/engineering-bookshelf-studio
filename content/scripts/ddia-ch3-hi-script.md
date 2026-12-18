# DDIA Chapter 3 — Hinglish narration

---

## 1. Hook (title)
[[shape]]आप अपना data किस shape में रखते हैं, ये चुपचाप तय करता है कि कौन से सवाल पूछना आसान होगा, और कौन से दर्दनाक। [[tour]]Chapter three main data models का एक tour है: [[models]]tables, documents, graphs, event logs और data frames। [[each]]हर एक के लिए हम देखेंगे कि वो किसमें अच्छा है, कहाँ struggle करता है, और उसके साथ कौन सी query languages आती हैं।

## 2. Say what, not how
पहले, एक बड़ा idea। [[imp]]Imperative language में आप steps लिखते हैं: हर order पर loop करो, late वाले रखो, उन्हें sort करो, top ten लो। [[dec]]SQL जैसी declarative language में आप बस बताते हैं कि result क्या चाहिए। [[opt]]कैसे करना है, ये database का query optimizer तय करता है: कौन सा index use करना है, कौन सा join method, और काम कितने cores पर बाँटना है। [[faster]]इसलिए आपकी एक भी query बदले बिना database तेज़ हो सकता है।

## 3. One profile, two shapes
[[resume]]एक résumé लीजिए: एक इंसान, कई jobs, कुछ schools। [[rel]]Relational database में ये कई tables में बँट जाता है, और profile load करने के लिए multi-way join चाहिए। [[doc]]Document database में ये एक JSON tree है, एक ही read में आ जाता है, सारा data एक साथ stored। [[fits]]One-to-many relationships का tree, जिसे आप एक बार में load करते हैं, उसके लिए document naturally fit होता है। [[orm]]Nested objects को flat rows में map करना ORM का काम है, जो handy है, पर इससे गलती से सैकड़ों छोटी queries चला देना बहुत आसान हो जाता है।

## 4. Normalize or copy?
[[q]]हर record में region का नाम रखें, या सिर्फ़ उसका ID? [[id]]ID रखिए, तो human-readable text बस एक जगह रहता है। [[rename]]किसी city का नाम बदला, तो बस एक row बदली। [[copy]]Text हर जगह copy करें, तो reads तेज़ होते हैं, क्योंकि कुछ lookup नहीं करना पड़ता। [[crash]]लेकिन हर rename को हर copy छूनी पड़ती है, और बीच में crash हो जाए तो copies आपस में मेल नहीं खातीं। [[derived]]Denormalized data असल में derived data है। उसे sync में रखने के लिए एक process चाहिए।

## 5. Three kinds of relationship
[[shapes]]Relationships तीन shapes में आते हैं। [[one]]One-to-many एक tree है: profile अपनी jobs का मालिक है। Documents इसे अच्छे से handle करते हैं। [[mto]]Many-to-one मतलब बहुत सारे लोग एक ही city की तरफ़ point कर रहे हैं, इसके लिए ID चाहिए। [[mtm]]और many-to-many, जैसे लोग और वो companies जिनमें उन्होंने काम किया, इसके लिए join table चाहिए, दोनों directions में indexes के साथ। [[cross]]जब आपके data में ऐसे बहुत सारे cross links हों, तो एक self-contained document काफ़ी नहीं रहता।

## 6. Stars and snowflakes
[[star]]Analytics का अपना favourite layout है: star schema। [[fact]]बीच में एक बहुत बड़ी fact table होती है, हर event की एक row, जैसे अब तक बिका हर item। [[dims]]उसके चारों तरफ़ dimension tables होती हैं जो बताती हैं कौन, क्या, कहाँ और कब: customer, product, store, date। [[snow]]Dimensions को और split करें, तो snowflake बन जाता है। [[fine]]यहाँ denormalize करना ठीक है, क्योंकि history एक बार लिख दी गई, तो फिर बदलती नहीं।

## 7. Schema on write or on read
[[myth]]Document databases को अक्सर schemaless कहा जाता है, पर ये misleading है। Structure तो फिर भी होता है। [[when]]सवाल ये है कि वो check कब होता है। [[write]]Schema-on-write, जैसे relational databases में, हर row को store करते वक़्त check करता है, static typing की तरह। [[read]]Schema-on-read कुछ भी store कर लेता है, और पुराने और नए formats समझने का काम पढ़ने वाले code पर छोड़ देता है, dynamic typing की तरह। [[neither]]कोई भी नहीं जीतता। [[conv]]और दोनों camps पास आ रहे हैं: relational databases अब JSON store करते हैं, और document databases अब joins support करते हैं।

## 8. Graphs
[[graph]]जब कुछ भी किसी से भी जुड़ सकता हो, तो graph use कीजिए। [[v]]Vertices चीज़ें हैं, जैसे लोग और जगहें। [[e]]Edges उनके बीच labelled arrows हैं, जैसे born in, lives in, या within। [[ask]]पूछिए: कौन Asia में पैदा हुआ, पर Europe में रहता है? [[cypher]]Graph language Cypher में ये बस चार lines है, क्योंकि आप कह सकते हैं कि within को जितनी बार चाहो follow करो। [[sql]]SQL में यही सवाल एक recursive query माँगता है, लगभग तीस lines लंबी।

## 9. Triples and GraphQL
[[triples]]Graph लिखने का एक और तरीका है: subject, predicate और object के triples। [[ex]]Priya, born in, Pune। Pune, within, Maharashtra। [[rdf]]यही model RDF के पीछे है, और उसकी query language है SPARQL। [[gql]]और नाम के बावजूद, GraphQL graph database है ही नहीं। [[shape]]ये app को data बिल्कुल उसी shape में माँगने देता है जो उसे screen पर दिखाना है, [[ban]]और ये जानबूझकर expensive queries ban करता है, क्योंकि requests untrusted clients से आती हैं।

## 10. Event sourcing
[[es]]अब एक बिल्कुल अलग idea: event sourcing। [[append]]Rows को उसी जगह update करने की बजाय, आप हर change को एक log में immutable fact की तरह append करते हैं, past tense में नाम देकर: seats booked, booking cancelled। [[views]]उस log से आप जितने चाहें उतने read views बना सकते हैं। [[replay]]किसी view में bug मिला? उसे delete करो और log replay कर दो। [[cqrs]]Write log को read views से अलग रखने को CQRS कहते हैं। [[catch]]Catch ये है: events को बिल्कुल उसी order में replay करना होता है, और immutable logs की वजह से personal data delete करना मुश्किल हो जाता है।

## 11. DataFrames and matrices
[[ds]]आख़िर में, data science। [[df]]Pandas जैसे tools data frames के साथ काम करते हैं: ऐसी tables जिन्हें आप एक बड़ी query की बजाय step by step transform करते हैं। [[matrix]]Machine learning के लिए, table अक्सर एक matrix बन जाती है। [[grid]]User ratings एक बहुत बड़ा, ज़्यादातर खाली grid बन जाते हैं, हर user की एक row और हर product का एक column। [[onehot]]Categories ones और zeros के columns बन जाती हैं, जिसे one-hot encoding कहते हैं, ताकि maths चल सके।

## 12. Recap
तो, कौन सा model? [[r1]]Self-contained trees के लिए documents। [[r2]]Many-to-one और many-to-many links के लिए relational। [[r3]]जब कुछ भी किसी से भी link हो सकता हो, तो graphs। [[r4]]जब history और कई views चाहिए, तो event logs। [[r5]]और analysis और machine learning के लिए data frames। [[mix]]ज़्यादातर real systems इनमें से कई को mix करते हैं। [[next]]अगले chapter में हम under the hood जाएँगे, और देखेंगे कि databases ये सब असल में disk पर कैसे store करते हैं। [[thanks]]देखने के लिए शुक्रिया।
