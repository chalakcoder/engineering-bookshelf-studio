# Reel · AWS EKS part 4 · Scaling pods and nodes (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English ("C P U", "H P A", "E C two" spelled for the voice). Voice style C. Harbour theme (EKS series). Own words only.

---

## 1. Hook
[curious] रात आठ बजे, traffic दस गुना। तीन pods, C P U नब्बे प्रतिशत, जवाब धीमे। और pods चाहिए। [thoughtful] लेकिन एक दिक़्क़त है: सारे nodes पहले से भरे हुए हैं। नए pods चलेंगे कहाँ?

## 2. HPA: more pods
पहला हिस्सा: Horizontal Pod Autoscaler, यानी H P A। आप बताते हो: C P U साठ प्रतिशत के आसपास रखो। H P A हर कुछ seconds में देखता है, और जब C P U ऊपर जाता है, तो replicas बढ़ा देता है। तीन से छह, छह से दस। ध्यान दो, H P A सिर्फ़ pods बढ़ाता है, machines नहीं।

## 3. Pending
अब scheduler नए pods रखने चलता है। लेकिन किसी node पर, इतनी ख़ाली C P U या memory नहीं। तो pods अटक जाते हैं: pending। Pods तैयार हैं, जगह नहीं है। अब machines बढ़ानी होंगी।

## 4. Karpenter: more nodes
[excited] यहाँ आता है node scaling। पुराना तरीक़ा: Cluster Autoscaler, जो node group की गिनती बढ़ाता है, पहले से तय machine types के साथ। नया तरीक़ा: Karpenter। वो pending pods को देखता है, और उनके नाप की सही E C two machine, सीधे launch कर देता है। ज़रूरत हो तो सस्ती spot machine भी। और जल्दी।

## 5. Node options
Nodes चलाने के तीन तरीक़े। Managed node groups: machine types आप चुनते हो, बाक़ी lifecycle A W S संभालता है। Fargate: हर pod अपनी अलग छोटी machine पर, nodes दिखते ही नहीं। और Auto Mode: nodes का launch, scaling, और upgrade, सब A W S करता है।

## 6. Night falls
रात बारह बजे traffic गिरा। H P A pods घटाता है, दस से तीन। अब कुछ nodes ख़ाली हैं, तो Karpenter उन्हें हटा देता है, और बिल भी गिर जाता है। बस एक शर्त: हर pod की C P U और memory requests सही लिखो। वही scheduling और scaling, दोनों का आधार है।

## 7. Call to action
[curious] याद रखो: H P A pods बढ़ाता है, Karpenter machines। अगले part में: एक pod को S three पढ़ना है, तो क्या पूरी machine को इजाज़त दे दें? Follow करें।
