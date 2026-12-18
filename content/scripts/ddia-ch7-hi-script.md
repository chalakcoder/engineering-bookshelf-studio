# DDIA Chapter 7 — Hinglish narration

---

## 1. Hook (title)
[[ten]]आपके पास दस database nodes हैं, लेकिन एक node सौ percent पर जल रहा है और बाकी नौ खाली बैठे हैं। [[celeb]]वजह? एक celebrity का post, जिसे लाखों लोग एक साथ पढ़ रहे हैं। Machines दस गुना, लेकिन speed एक machine जितनी। [[ch]]Chapter seven sharding के बारे में है: data को टुकड़ों में बाँटना, ताकि हर machine अलग हिस्सा संभाले। [[q]]और ये बाँटना सही कैसे करें, ताकि load सच में बराबर फैले।

## 2. Sharding vs replication
[[rep]]Replication एक ही data की copies कई machines पर रखता है। [[shard]]Sharding data को टुकड़ों में बाँटता है, हर machine पर अलग हिस्सा। [[one]]हर record ठीक एक shard में रहता है। [[both]]और हर shard की copies कई nodes पर होती हैं, तो दोनों साथ चलते हैं। [[lead]]एक node कुछ shards का leader हो सकता है और बाकियों का follower। [[names]]Kafka इसे partition कहता है, Cassandra token range, Bigtable tablet, नाम अलग, idea एक।

## 3. Should you shard at all?
[[ask]]पहला सवाल: क्या shard करना ज़रूरी है? [[no]]अगर सिर्फ़ reads ज़्यादा हैं, तो read replicas काफ़ी हैं। [[yes]]Shard तब कीजिए जब data या writes एक machine के लिए बहुत ज़्यादा हों। [[cost]]लेकिन कीमत चुकानी पड़ती है: partition key बाद में बदलना मुश्किल है, joins दर्द देते हैं, [[cross]]और कई shards पर write के लिए distributed transactions चाहिए। [[tenant]]SaaS में अक्सर हर customer अपना shard या cell पाता है, तो एक cell का fault बाकियों तक नहीं पहुँचता।

## 4. Skew and hot spots
[[goal]]Goal है load को बराबर फैलाना। [[fair]]दस nodes पर fair split हो, तो दस गुना capacity मिलती है। [[skew]]लेकिन split unfair हो, तो इसे skew कहते हैं। [[hot]]एक hot shard पूरे system को रोक देता है, जबकि बाकी nodes idle बैठे हैं। [[key]]और कभी-कभी problem एक ही hot key होती है, जैसे किसी celebrity का account। इसलिए sharding algorithm ऐसा चाहिए जो बाद में rebalance भी कर सके।

## 5. Key-range sharding
[[range]]पहली strategy: key range से shard करो, जैसे encyclopedia के volumes, A से B एक में, T से Z दूसरे में। [[scan]]हर shard के अंदर keys sorted होती हैं, तो range scans सस्ते हैं। [[trap]]लेकिन अगर key timestamp है, तो हर नया write आख़िरी shard में जाता है, और वही hot spot बन जाता है। [[fix]]Fix: key के आगे sensor ID लगाओ। [[split]]जब कोई shard बहुत बड़ा हो जाए, वो दो हिस्सों में split होता है, और आधा दूसरे node पर चला जाता है।

## 6. Hash of the key
[[hash]]दूसरी strategy: key का hash लो। [[scatter]]लगातार आने वाले timestamps भी hash होकर दूर-दूर गिरते हैं, तो hot spot गायब। MongoDB MD5 use करता है, Cassandra Murmur3, बस same input पर same output चाहिए। [[lose]]बदले में key order खो जाता है, तो range query हर shard पर जाती है। [[mod]]अब hash को nodes में कैसे बाँटें? सीधा तरीका है hash mod N। [[add]]लेकिन तीन से चार nodes होते ही ज़्यादातर keys अपनी जगह बदल लेती हैं। [[waste]]ये बहुत सारा बेकार network traffic है।

## 7. Fixed shards and consistent hashing
[[fixed]]बेहतर तरीका: shards की संख्या fix रखो, nodes से कहीं ज़्यादा, जैसे दस nodes पर एक हज़ार shards। [[map]]Key से shard कभी नहीं बदलता, सिर्फ़ shard से node बदलता है। [[steal]]नया node आता है, तो दूसरों से कुछ पूरे shards उठा लेता है, और सिर्फ़ वही move होते हैं। [[ranges]]या hash space को ranges में बाँटो, जो busy होने पर split होती हैं, DynamoDB और YugabyteDB यही करते हैं। [[consistent]]इसे consistent hashing कहते हैं: load बराबर, और कम से कम keys move हों।

## 8. Hot keys and salting
[[celeb]]लेकिन keys बराबर होने का मतलब load बराबर नहीं है। [[one]]एक celebrity के post पर लाखों writes एक ही key पर आते हैं, और hashing एक key को नहीं बाँट सकता। [[salt]]उपाय है salting: key के आगे दो random digits लगाओ, तो writes सौ keys में फैल जाते हैं। [[read]]लेकिन अब हर read को सौ keys पढ़कर जोड़नी पड़ती हैं। [[track]]और याद रखना पड़ता है कि कौन सी keys salted हैं, क्योंकि कोई viral post कुछ दिनों में ठंडा भी हो जाता है।

## 9. Who rebalances?
[[who]]Rebalancing कौन करे, इंसान या system? [[auto]]DynamoDB जैसे systems खुद minutes में rebalance कर लेते हैं, लेकिन ये unpredictable हो सकता है। [[slow]]सोचिए, node A overload होकर धीमा पड़ता है, [[dead]]बाकी nodes उसे dead मान लेते हैं, [[move]]और उसके shards B और C पर भेज देते हैं। [[cascade]]अब B और C भी धीमे पड़ते हैं, और cascading failure शुरू। [[human]]इसलिए loop में एक इंसान रखना धीमा है, लेकिन safer है।

## 10. Request routing
[[where]]अब client को कैसे पता चले कि उसकी key किस node पर है? [[any]]तीन तरीके हैं: किसी भी node से पूछो, वो forward कर देगा। [[tier]]या बीच में एक routing tier रखो जो shard map जानता है। [[smart]]या client खुद smart हो और सीधे सही node पर जाए। [[zk]]Shard map अक्सर ZooKeeper या etcd जैसी coordination service में रहता है, जो consensus से safe रखा जाता है। [[notify]]Map बदलते ही routers और clients को खबर मिल जाती है।

## 11. Secondary indexes
[[q]]Primary key से shard करना आसान है, लेकिन सारी red cars कैसे ढूँढें? [[local]]Local index में हर shard अपनी cars का index रखता है। [[lw]]Write एक shard पर होता है, लेकिन read के लिए सारे shards से पूछना पड़ता है, यानी scatter gather। [[global]]Global index में index खुद term से shard होता है, color red एक ही जगह। [[gr]]Read एक shard से, लेकिन एक write कई index shards बदलता है, और index अक्सर थोड़ा stale रहता है।

## 12. Recap
[[r1]]तो, shard तभी कीजिए जब एक machine data या writes नहीं संभाल पा रही। [[r2]]Key range से fast scans मिलते हैं, hash से बराबर load। [[r3]]Hash mod N कभी नहीं, fixed shards या splitting ranges use कीजिए। [[r4]]Routing के लिए coordination service, और index local या global चुनिए। [[next]]अगले chapter में देखेंगे कि जब एक write कई shards को छूए और आधा fail हो जाए, तो transactions कैसे बचाते हैं। [[thanks]]देखने के लिए शुक्रिया।
