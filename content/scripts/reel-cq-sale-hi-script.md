# Reel · Curiosity · Cartoon style (new cast) · AWS SAA · Midnight mega sale: Load Balancer + Auto Scaling (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English. Voice style C. Cartoon style with a new cast (Mummy, Arjun). Own words; generic shopping app, no real brand or sale names.

---

## 1. Hook
[excited] रात के बारह बजे, mega sale शुरू। Mummy का cart तैयार, pressure cooker आधे दाम में। और उसी second, लाखों लोग एक साथ Buy दबाते हैं। [curious] App गिरता क्यों नहीं? और sale ख़त्म होते ही, उन extra servers का क्या होता है?

## 2. The problem with fixed servers
Mummy का बेटा Arjun, उसी shopping app में cloud engineer है। अगर app सिर्फ़ दस servers पर चले, तो आम दिन ठीक, पर sale की रात सब बैठ जाते हैं। [thoughtful] और अगर पूरे साल सौ servers रखो, तो नब्बे servers साल भर खाली खड़े रहते हैं, बस bill बढ़ाते हैं।

## 3. Load balancer
[excited] AWS में पहला हिस्सा है load balancer। ये दरवाज़े पर खड़े guard जैसा है। हर customer पहले उसी के पास आता है, और वो उसे उस server पर भेजता है जो free है। कोई server बीमार हो, यानी health check fail, तो उसे traffic भेजना बंद।

## 4. Auto Scaling group
दूसरा हिस्सा है Auto Scaling group। Arjun बस rules लिखता है: कम से कम दस servers, ज़्यादा से ज़्यादा दो सौ, और CPU साठ percent से ऊपर जाए तो नए servers जोड़ो। Sale शुरू होते ही CPU चढ़ा, और कुछ ही minutes में नए EC2 servers तैयार। Load balancer अपने आप उन्हें भी customers भेजने लगता है।

## 5. Ready before midnight, smaller by morning
[thoughtful] और sale का time तो पहले से पता है। इसलिए Arjun scheduled scaling लगाता है: साढ़े ग्यारह बजे ही सौ servers तैयार। सुबह भीड़ घटी, CPU नीचे आया, और Auto Scaling ने extra servers हटा दिए। Bill सिर्फ़ उतने घंटों का, जितने चले। [excited] और Mummy का pressure cooker? Order confirmed।

## 6. Takeaway
[thoughtful] AWS Solutions Architect exam में ये pattern बार-बार आता है: Application Load Balancer, Auto Scaling group, और servers कई Availability Zones में फैले हुए। भीड़ बढ़े तो scale out, घटे तो scale in, और एक zone गिर भी जाए, तो app चलता रहे।

## 7. Call to action
[curious] आपने पिछली sale में क्या ख़रीदा था? Comment में बताइए। AWS Solutions Architect की तैयारी कर रहे हो, तो Follow करें, ऐसे और AWS सवालों के लिए।
