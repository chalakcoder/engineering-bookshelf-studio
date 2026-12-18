# Reel · DDIA Chapter 4 · LSM-tree vs B-tree (Hinglish)

Vertical 1080×1920, ~75 s, voice: Shubham (ElevenLabs clone). Hindi in Devanagari, technical terms in English so they're pronounced as engineers say them.

---

## 1. Hook
आपके database में हर second हज़ारों writes आ रहे हैं। सवाल ये है: ये data disk पर रखा कैसे जाता है? जवाब में बस दो तरीके हैं।

## 2. Two ways
पहला, LSM-tree। दूसरा, B-tree। लगभग हर database इन्हीं दोनों में से एक पर बना है।

## 3. LSM-tree
LSM-tree में नया data पहले memory में जाता है, sorted रखा जाता है। ये भर जाए, तो disk पर एक sorted file बन जाती है, जिसे SSTable कहते हैं। Background में ये files merge होती रहती हैं। इसलिए writes बहुत तेज़ होते हैं।

## 4. B-tree
B-tree में data छोटे-छोटे pages में रहता है, एक balanced tree की तरह। कोई key ढूँढनी हो, तो root से नीचे चलो। बस तीन-चार page reads, और जवाब मिल गया। इसलिए reads predictable होते हैं।

## 5. Rule of thumb
तो rule सीधा है। Writes ज़्यादा हों, तो LSM-tree, जैसे Cassandra और RocksDB। Reads ज़्यादा हों, तो B-tree, जैसे Postgres और MySQL। लेकिन फ़ैसला हमेशा अपने workload पर test करके लें।

## 6. Call to action
पूरा chapter, visuals के साथ, YouTube पर The Engineering Bookshelf पर है। Follow करें, अगले chapter के लिए।
