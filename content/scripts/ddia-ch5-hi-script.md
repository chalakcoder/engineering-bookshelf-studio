# DDIA Chapter 5 — Hinglish narration

---

## 1. Hook (title)
[[change]]Applications कभी बदलना बंद नहीं करतीं। [[fields]]नए features को नए fields चाहिए, और पुराने fields हटते जाते हैं। [[cant]]लेकिन आप हर machine और हर phone को एक ही पल में upgrade नहीं कर सकते। [[side]]तो कुछ समय तक पुराना code और नया code साथ-साथ चलते हैं, और एक-दूसरे का data पढ़ते हैं। [[ch]]Chapter five उन formats के बारे में है जो इसे safe बनाते हैं, और ये कि data processes के बीच कैसे flow करता है।

## 2. Two directions of compatibility
[[two]]यहाँ दो वादे निभाने होते हैं। [[back]]Backward compatibility का मतलब है, नया code पुराने code का लिखा data पढ़ सके। [[easy]]ये आमतौर पर आसान है, क्योंकि पुराना format आपको पता है। [[fwd]]Forward compatibility का मतलब है, पुराना code नए code का लिखा data पढ़ सके। [[harder]]ये मुश्किल है, क्योंकि पुराने code को वो चीज़ें ignore करनी पड़ती हैं जो उसने कभी देखी ही नहीं। [[both]]Rolling upgrade के दौरान आपको दोनों एक साथ चाहिए।

## 3. Bytes in, objects out
[[mem]]Memory में data objects, lists और pointers में रहता है। [[bytes]]उसे store करने या भेजने के लिए, आप उसे bytes के sequence में बदलते हैं। [[enc]]इसे encoding या serialization कहते हैं, और उल्टा process decoding है। [[lang]]कई languages में इसका built-in तरीका होता है, जैसे Java serialization या Python का pickle। [[avoid]]इनसे बचिए। [[lock]]ये आपको एक language में lock कर देते हैं, अक्सर slow होते हैं, [[attack]]और untrusted bytes को decode करने से attacker आपकी machine पर code चला सकता है।

## 4. JSON, XML and CSV
[[reach]]इसलिए teams JSON, XML या CSV use करती हैं। [[edges]]ये readable हैं और हर जगह supported हैं, लेकिन इनमें कुछ sharp edges हैं। [[num]]JSON integers और floating point numbers में फ़र्क नहीं करता, इसलिए two to the fifty-three से बड़ी IDs JavaScript में चुपचाप precision खो सकती हैं। [[b64]]Binary data को base64 encode करना पड़ता है, जो एक-तिहाई बड़ा हो जाता है। [[schema]]Schemas optional हैं और complex भी। [[csv]]और CSV में तो कोई schema है ही नहीं, एक गलत comma पूरी file तोड़ सकता है।

## 5. Protocol Buffers
[[inside]]आपकी अपनी organization के अंदर के data के लिए, schema वाले binary formats space और time दोनों बचाते हैं। [[pb]]Protocol Buffers को लीजिए। [[schema]]Schema हर field को एक name, एक type, और एक number देता है जिसे tag कहते हैं। [[wire]]Wire पर bytes में सिर्फ़ tag numbers होते हैं, field names कभी नहीं। [[shrink]]वही record JSON के eighty-one bytes से घटकर करीब thirty-three bytes का रह जाता है। [[thrift]]Thrift भी लगभग इसी तरह काम करता है।

## 6. Evolving with field tags
[[tags]]Field tags ही evolution को possible बनाते हैं। [[add]]नया field जोड़ना हो, तो उसे नया tag number दीजिए। [[old]]पुराना code जब किसी unknown tag से मिलता है, तो उसे बस skip कर देता है, यही है forward compatibility। [[newc]]नया code जब पुराना data पढ़ता है, तो field missing पाता है और default use करता है, यही है backward compatibility। [[rules]]Rules दो हैं: tag number कभी reuse मत करो, और नए field को कभी required मत बनाओ।

## 7. Avro: writer and reader schemas
[[avro]]Avro अलग approach लेता है: इसमें tags हैं ही नहीं। [[values]]Values बस एक के बाद एक लिखी जाती हैं, इसलिए encoding और भी compact होती है। [[writer]]Decode करने के लिए आपको वही exact schema चाहिए जिससे data लिखा गया था, यानी writer's schema। [[reader]]Reader अपना schema लाता है, और Avro fields को name से match करता है। [[extra]]Extra fields ignore हो जाते हैं, और missing fields को default मिल जाता है। [[db]]ये database से generate हुए schemas के लिए बढ़िया fit है।

## 8. Why schemas pay off
[[bad]]Schemas की image भले खराब हो, लेकिन इनका फ़ायदा मिलता है। [[compact]]Binary encodings कहीं ज़्यादा compact होती हैं। [[doc]]Schema ऐसी documentation है जो कभी outdated नहीं होती। [[registry]]Schema registry हर change को deploy से पहले compatibility के लिए check कर सकती है। [[gen]]और typed languages में आप उससे code generate कर सकते हैं। [[flex]]Schemaless JSON वाली flexibility भी मिलती है, और tooling कहीं बेहतर।

## 9. Dataflow through databases
[[how]]अब, data processes के बीच flow कैसे करता है? पहला, databases के ज़रिए। [[future]]यहाँ लिखना ऐसा है जैसे अपने future self को message भेजना। [[outlives]]Data code से ज़्यादा जीता है: पाँच साल पहले लिखा record कई deploys के बाद भी वहीं है। [[trap]]एक trap है: पुराना code नए field वाला record पढ़ता है, update करता है, और उस field के बिना वापस लिख देता है। [[lost]]नया data चुपचाप खो जाता है, इसलिए unknown fields को preserve कीजिए।

## 10. Dataflow through services
[[svc]]दूसरा, services के ज़रिए, जहाँ clients network पर requests भेजते हैं। [[rest]]REST APIs अक्सर HTTP पर JSON use करती हैं, और OpenAPI से describe होती हैं। [[rpc]]gRPC जैसे RPC frameworks remote call को local function जैसा दिखाते हैं, लेकिन वो है नहीं। [[timeout]]Requests time out हो सकती हैं, और पता नहीं चलता कि वो चलीं या नहीं। [[retry]]Retries से काम दोबारा हो सकता है, जब तक calls idempotent न हों। [[version]]और क्योंकि आप clients को upgrade करने पर मजबूर नहीं कर सकते, public APIs के versions अक्सर सालों तक रखने पड़ते हैं।

## 11. Workflows and events
[[durable]]तीसरा, durable execution। [[engines]]Temporal जैसे engines workflow का हर step record करते हैं, तो crash के बाद काम वहीं से resume होता है, card दो बार charge किए बिना। [[det]]Code deterministic होना चाहिए, क्योंकि वो replay होता है। [[async]]चौथा, asynchronous messages। [[broker]]Kafka या RabbitMQ जैसा broker messages hold करता है, तो sender को wait नहीं करना पड़ता, और एक message कई consumers तक पहुँच सकता है। [[actors]]Actor frameworks अलग-अलग nodes पर फैले actors के बीच messages pass करते हैं।

## 12. Recap
[[r1]]तो, compatibility दोनों directions में रखिए, क्योंकि पुराना और नया code हमेशा overlap करते हैं। [[r2]]Language-specific formats से बचिए। [[r3]]Public interfaces के लिए JSON use कीजिए, और अंदर schema वाले binary formats। [[r4]]Fields नए tags और defaults के साथ जोड़िए, और tag कभी reuse मत कीजिए। [[next]]अगले chapter में हम देखेंगे कि data कई machines पर copy कैसे होता है, replication के साथ। [[thanks]]देखने के लिए शुक्रिया।
