# Reel · AWS Data · CDC into Iceberg, without duplicates (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English ("D M S", "S three" spelled for the voice). Voice style C. Diagram style, same "ice" theme as the Iceberg reels (part 3 of the Iceberg series). Own words only.

---

## 1. Hook
[curious] Orders database में, एक order का status दिन में पाँच बार बदलता है: placed, paid, packed, shipped, delivered। हर पाँच मिनट में ये changes, data lake तक पहुँचाने हैं, production database को छेड़े बिना। [thoughtful] और जब pipeline restart हो, तो कुछ changes दो बार आ जाते हैं। Lake में एक order की, सात rows। कैसे बचें?

## 2. What CDC is
इसे कहते हैं C D C, यानी change data capture। हर रात पूरी table copy करने की जगह, सिर्फ़ बदलाव उठाओ। A W S D M S, database का transaction log पढ़ता है, तो database पर लगभग कोई बोझ नहीं। और हर insert, update, delete को, S three में files की तरह लिखता है। हर row के आगे एक op column: I, U, या D।

## 3. Why duplicates happen
लेकिन ये files, table नहीं हैं। ये बदलावों की एक लंबी लिस्ट है। एक order पाँच बार बदला, तो पाँच rows। और D M S task अचानक रुककर दोबारा चले, तो वही changes फिर से लिखे जा सकते हैं। Glue job भी fail होकर retry करे, तो वही batch दोबारा। [serious] अगर हम इन्हें सीधे append करते रहे, तो revenue दो बार गिना जाएगा।

## 4. Step one: dedupe the batch
इलाज दो steps में। पहला, हर batch के अंदर, हर order id की सिर्फ़ आख़िरी change रखो। D M S हर row के साथ, बदलाव का timestamp भी लिख सकता है। तो order id से group करो, timestamp से sort करो, और सबसे नई row रखो। Row number एक। अब हर order की बस एक row, उसका latest हाल।

## 5. Step two: MERGE into Iceberg
[excited] दूसरा, उस batch को Iceberg table में merge into करो, order id पर match करके। Order पहले से है, और op U है? Update। Op D है? Delete। Order नया है? Insert। और ये सब, एक ही commit में। या तो पूरा batch लगेगा, या कुछ नहीं। Plain S three folder में update और delete होते ही नहीं, Iceberg में ये एक statement है।

## 6. Rerun-safe
अब सबसे अच्छी बात। Glue job fail होकर वही batch दोबारा चलाए, तो? Merge फिर से उन्हीं orders को, उसी हाल पर set करेगा। कोई नई row नहीं बनेगी। इसे कहते हैं idempotent, दस बार चलाओ, नतीजा एक। और updates बहुत ज़्यादा हों, तो merge on read mode, जिसमें पूरी files दोबारा लिखने की जगह, छोटी delete files बनती हैं।

## 7. Call to action
[curious] याद रखो: C D C की files बदलावों की लिस्ट हैं, table नहीं। Dedupe करो, फिर merge, और pipeline कितनी भी बार चले, data एक ही रहेगा। आपकी pipeline में duplicates कहाँ से आते हैं? Comment में बताइए। और Follow करें।
