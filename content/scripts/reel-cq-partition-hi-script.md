# Reel · AWS Data · Partitioning in S3 + Athena (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English ("S three", "M S C K" spelled for the voice). Voice style C. Diagram style, NEW light "receipt / bill" theme (warm paper, receipt cards, cost stamps). Own words only.

---

## 1. Hook
[curious] एक analyst ने Athena पर सिर्फ़ कल की sales देखने के लिए query चलाई। Result आया दो second में। लेकिन नीचे लिखा था: data scanned, दो terabyte। बिल, लगभग साढ़े आठ सौ रुपये। [thoughtful] वही query, partitions के साथ: पाँच GB, और लगभग दो रुपये। फ़र्क़ कहाँ से आया?

## 2. Athena charges for what it reads
Athena का हिसाब सीधा है। आप जितना data scan करते हो, उतना पैसा, लगभग पाँच dollar प्रति terabyte। अब अगर सारी sales files, S three के एक ही folder में पड़ी हैं, तो कल का data ढूँढने के लिए भी, Athena को तीन साल की हर file खोलनी पड़ती है। Filter बाद में लगता है, पढ़ना पहले पड़ता है।

## 3. Partitions are just folders
Partitioning मतलब, data को folders में बाँटना, किसी column के हिसाब से। जैसे year बराबर दो हज़ार छब्बीस, फिर month बराबर बारह, फिर day बराबर सत्रह। हर दिन का data अपने folder में। Table बनाते वक़्त Athena को बताओ, कि ये columns partition हैं। अब Athena जानता है, कौन सा data कहाँ रखा है।

## 4. Partition pruning
[excited] अब वही query, where day बराबर सत्रह। Athena सीधे उसी एक folder में जाता है, और बाकी हज़ार से ज़्यादा folders को छूता भी नहीं। इसे कहते हैं partition pruning। लेकिन ध्यान रहे: filter partition column पर होना चाहिए। अगर आपने किसी और date column पर filter लगाया, तो Athena फिर से सब पढ़ेगा।

## 5. Too many partitions
तो क्या हर चीज़ पर partition कर दें? नहीं। अगर आप customer id पर partition करोगे, तो लाखों छोटे-छोटे folders बनेंगे, हर एक में कुछ KB की files। अब Athena का समय folders list करने और files खोलने में जाएगा। Rule of thumb: वो column चुनो, जिस पर आप सबसे ज़्यादा filter करते हो, जैसे date। और हर partition में कम से कम कुछ सौ MB data हो।

## 6. New partitions every day
एक और झंझट। हर रोज़ नया folder बनता है, और Athena को उसके बारे में बताना पड़ता है। इसके लिए लोग M S C K repair table चलाते हैं, या Glue crawler। बेहतर तरीक़ा है partition projection। Table में बस pattern लिख दो, कि day एक से इकतीस तक हो सकता है। Athena ख़ुद समझ लेता है, कुछ register नहीं करना पड़ता। और Iceberg tables में तो hidden partitioning है, वो ये सब अपने आप संभालता है।

## 7. Call to action
[curious] याद रखो: Athena में आप query के नहीं, पढ़े गए data के पैसे देते हो। आपकी सबसे महँगी query कितना scan करती है? Comment में बताइए। और Follow करें।
