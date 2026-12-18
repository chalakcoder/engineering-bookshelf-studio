# Reel · AWS Data · Which database for which job (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English ("S Q L", "G P S", "R D S" spelled for the voice). Voice style C. Diagram style, new light theme (food delivery app map). Own words only. Timestream: use "Timestream for InfluxDB" (LiveAnalytics is closed to new customers).

---

## 1. Hook
[curious] रात के आठ बजे, एक food delivery app पर, लाखों लोग एक साथ order कर रहे हैं। आपको लगेगा, पीछे एक बड़ा सा database होगा। [thoughtful] असल में, वहाँ छह-सात अलग databases होते हैं। क्यों? क्योंकि हर काम अलग है। और हर काम के लिए, अलग औज़ार।

## 2. Orders and payments: relational
सबसे पहले, orders और payments। यहाँ पैसा है, तो कोई गड़बड़ नहीं चलेगी। या तो order और payment दोनों save हों, या दोनों नहीं। इसे कहते हैं transaction। Customer, restaurant, order, सब tables में, और आपस में joins। इसके लिए relational database, यानी Aurora या R D S, Postgres या MySQL के साथ।

## 3. Cart and live status: DynamoDB
अब cart, login session, और order का live status। करोड़ों छोटी-छोटी reads और writes, हर एक key से। Order नंबर दो, status लो। यहाँ joins नहीं चाहिए, चाहिए speed, किसी भी scale पर। तो DynamoDB। Key value database, जो रात आठ बजे की भीड़ में भी, milliseconds में जवाब देता है। बस शर्त ये, कि आपको पहले से पता हो, data किस key से पढ़ोगे।

## 4. Hot data: ElastiCache
Menu और restaurant की details, हर second हज़ारों बार पढ़ी जाती हैं, लेकिन बदलती कम हैं। हर बार main database से पढ़ोगे, तो वो थक जाएगा। तो बीच में ElastiCache, यानी Redis या Valkey। Data memory में रहता है, जवाब microseconds में। लेकिन ये cache है, असली record नहीं। असली copy, main database में ही रहती है।

## 5. Search and recommendations
[excited] अब customer type करता है: spicy paneer near me। Spelling थोड़ी ग़लत भी हो, तो भी सही नतीजे, और पास वाले पहले। ये search का काम है, OpenSearch का। और नीचे दिखता है: जिन्होंने ये order किया, उन्होंने ये भी किया। ये रिश्तों का जाल है, customers, dishes, restaurants। इसके लिए graph database, Neptune।

## 6. GPS pings and reports
Delivery partner का phone, हर पाँच second में location भेजता है। Time के साथ आता हुआ data, लाखों points हर मिनट। इसके लिए time series database, जैसे Timestream for InfluxDB। और सुबह manager पूछता है: कल हर शहर में revenue कितना था? करोड़ों rows पर बड़ा हिसाब। ये analytics है, Redshift का काम, जो data columns में रखता है।

## 7. Call to action
[serious] तो rule याद रखो: पहले database मत चुनो। पहले पूछो, data कैसे लिखा जाएगा, और कैसे पढ़ा जाएगा। जवाब से database ख़ुद चुन जाएगा। [curious] आपके project में कितने databases हैं? Comment में बताइए। और Follow करें।
