# Reel · DDIA Chapter 5 · Add a field without breaking prod (Hinglish)

Vertical 1080×1920, ~70 s, voice: Shubham. Hindi in Devanagari, technical terms in English.

---

## 1. Hook
आपने एक नया field add किया, deploy किया, और पुराने servers crash होने लगे। ऐसा क्यों हुआ?

## 2. Rolling upgrade
क्योंकि deploy एक साथ नहीं होता। Rolling upgrade में कुछ nodes नए code पर होते हैं, कुछ पुराने पर, और दोनों एक ही data पढ़ते हैं।

## 3. Both directions
इसलिए compatibility दोनों तरफ़ चाहिए। Backward, यानी नया code पुराना data पढ़ सके। Forward, यानी पुराना code नया data पढ़ सके, और जो field उसे नहीं पता, उसे ignore कर दे।

## 4. Field tags
Protocol Buffers ये field tags से करता है। हर field का एक number होता है। पुराना code कोई अनजान tag देखता है, तो बस उसे skip कर देता है।

## 5. Rule of thumb
तो rule ये है। नए fields optional रखो, या उन्हें default दो। कोई field हटाओ, तो उसका tag कभी reuse मत करो। और field का type बदलने से पहले दो बार सोचो।

## 6. Call to action
पूरा chapter, visuals के साथ, YouTube पर The Engineering Bookshelf पर है। Follow करें, अगले chapter के लिए।
