# Reel · AWS Data · How Apache Iceberg works (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English ("S three" spelled for the voice). Voice style C. Diagram style, NEW light "ice" theme (icy blue-white, layered metadata cards). Own words only.

---

## 1. Hook
[curious] रात के दो बजे, Glue job आज के orders, S three में लिख रहा है। ठीक उसी वक़्त, एक analyst Athena पर query चलाता है। Job आधा ही लिख पाया था। तो query को आधी files मिलीं, और total ग़लत। [thoughtful] Iceberg table पर ऐसा होता ही नहीं। क्यों?

## 2. The problem with plain folders
पुराने तरीक़े में, table मतलब एक S three folder। Query आती है, folder की files list करती है, और जो भी files वहाँ पड़ी हैं, सब पढ़ लेती है। Folder को पता ही नहीं, कि कौन सी file पूरी लिखी गई, और कौन सी अधूरी। Job fail हुआ, तो आधी files वहीं पड़ी रह जाती हैं।

## 3. Iceberg's idea: a list, not a folder
Iceberg कहता है, table folder नहीं, files की एक list है। नीचे असली data, Parquet files। उनके ऊपर manifest files, जो बताती हैं कौन सी data file table में है, और उसमें हर column की min और max value। उनके ऊपर manifest list, यानी एक snapshot। उसके ऊपर metadata file, जिसमें schema और सारे snapshots। और सबसे ऊपर, Glue Data Catalog में एक pointer, जो बताता है current metadata file कौन सी है।

## 4. How a write works
अब वही रात वाला job। पहले नई Parquet files लिखता है। कोई reader उन्हें नहीं देखता। फिर नए manifests, नया snapshot, नई metadata file। [excited] और आख़िर में, एक ही step में, catalog का pointer version एक से version दो पर। Pointer बदलने से पहले, सबको पूरा पुराना data दिखता है। बदलने के बाद, पूरा नया। आधा कभी नहीं। और job बीच में fail हुआ? Pointer हिला ही नहीं, तो table पर कोई असर नहीं।

## 5. How a read works
अब Athena की query। वो folder list नहीं करती। Catalog से pointer, pointer से metadata file, फिर snapshot, फिर manifests। और manifests में min max लिखा है। Query को सिर्फ़ आज के orders चाहिए? तो बाकी files बिना खोले ही skip। इसलिए बड़ी tables पर भी planning तेज़।

## 6. Two writers, and a bonus
अगर दो jobs एक साथ लिखें? दोनों pointer बदलने की कोशिश करते हैं। एक जीतता है। दूसरा देखता है कि version बदल गया, नए version के ऊपर अपना काम दोबारा जोड़ता है, और फिर commit। [curious] और पुराने snapshots मिटते नहीं, जब तक आप ख़ुद expire न करें। मतलब, कल की table भी query कर सकते हो। इसे कहते हैं time travel, अगली reel में।

## 7. Call to action
[curious] याद रखो: Iceberg table एक folder नहीं, एक pointer है, files की list की तरफ़। आपका data lake अभी भी plain folders पर है, या Iceberg पर? Comment में बताइए। और Follow करें।
