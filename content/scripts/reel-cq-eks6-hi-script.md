# Reel · AWS EKS part 6 · The full journey (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English ("E K S", "D N S", "A L B", "I P", "Route fifty three" spelled for the voice). Voice style C. Harbour theme (EKS series finale). Own words only.

---

## 1. Hook
[curious] आपने app खोला, और place order दबाया। कुछ सौ milliseconds में जवाब आया: order confirmed। [thoughtful] इन milliseconds में, आपकी request, इस series के हर हिस्से से गुज़री। चलो, उसके पीछे चलते हैं।

## 2. DNS and ALB
पहला कदम: app का address, Route fifty three, D N S से, एक A L B तक पहुँचाता है। ये A L B किसी ने हाथ से नहीं बनाया। Ingress की Y A M L देखकर, Load Balancer Controller ने बनाया था।

## 3. To the pod
A L B देखता है: path है slash orders। तो request, order service के pods की तरफ़। और सिर्फ़ उन pods तक, जिनका readiness check पास है। Pods के पास V P C की असली I P है, इसलिए A L B, सीधे pod तक पहुँचता है।

## 4. Inside the cluster
Order pod को payment करवानी है। वो payment service को नाम से call करता है, और Service, किसी healthy payment pod तक ले जाती है। Order save करना है, तो Pod Identity से मिली अपनी इजाज़त से, database में लिखता है। जवाब उसी रास्ते से वापस, और आपकी screen पर: confirmed।

## 5. Meanwhile at 8 pm
उसी वक़्त, लाखों लोग order कर रहे हैं। C P U बढ़ा, तो H P A ने pods बढ़ाए। Nodes भरे, तो Karpenter ने नई machine जोड़ी। और ये सब, control plane की निगरानी में, जो A W S चला रहा है।

## 6. A new version, no downtime
[excited] अब नया version deploy करना है। Image बदली, kubectl apply। Kubernetes, rolling update करता है। पहले एक नया pod आता है, readiness पास करता है, A L B में जुड़ता है। फिर एक पुराना pod, अपनी चल रही requests ख़त्म करके, हटता है। एक-एक करके। Users को पता भी नहीं चलता। और नया pod fail हुआ, तो rollout रुक जाता है, पुराने pods काम करते रहते हैं।

## 7. Call to action
[serious] तो यही है E K S: दिमाग़ A W S का, desired state आपकी, और बीच में watchers की chain, जो उसे सच रखती है। [curious] इस series का कौन सा part, आप और गहराई में चाहते हो? Comment में बताइए। और Follow करें।
