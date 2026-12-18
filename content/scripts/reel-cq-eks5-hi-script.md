# Reel · AWS EKS part 5 · Security: who can do what (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English ("I A M", "R B A C", "E K S", "S three", "E C R" spelled for the voice). Voice style C. Harbour theme (EKS series). Own words only.

---

## 1. Hook
[curious] Invoice service के pod को, एक S three bucket पढ़ना है। सबसे आसान तरीक़ा: node की I A M role को S three की इजाज़त दे दो। काम हो गया। [thoughtful] लेकिन अब उस node का हर pod, invoices पढ़ सकता है। अगर कोई एक pod hack हुआ, तो वो भी।

## 2. Two questions
E K S security में दो अलग सवाल हैं। पहला: कौन लोग, cluster में क्या कर सकते हैं? दूसरा: कौन से pods, A W S में क्या कर सकते हैं? दोनों के जवाब, अलग औज़ारों से आते हैं।

## 3. People: access entries and RBAC
लोगों के लिए: आप अपनी I A M पहचान से login करते हो। E K S access entries, उस I A M role को, cluster की पहचान से जोड़ती हैं। फिर Kubernetes का R B A C तय करता है, कि आप क्या कर सकते हो। जैसे, cart team, cart namespace में pods देख सकती है, लेकिन production में delete नहीं कर सकती।

## 4. Namespaces
Namespace यानी cluster के अंदर, अलग-अलग कमरे। हर team या app का अपना namespace, और R B A C के rules, हर कमरे के लिए अलग। एक team की ग़लती, दूसरे के कमरे तक नहीं जाती।

## 5. Pods: Pod Identity
[excited] अब pods के लिए। E K S Pod Identity से, आप एक service account को, एक I A M role से जोड़ते हो। सिर्फ़ वही pods, जो उस service account से चलते हैं, उस role के temporary credentials पाते हैं। Invoice pod को, सिर्फ़ एक bucket पढ़ने की इजाज़त। बाक़ी pods को कुछ नहीं। पुराना तरीक़ा, I R S A, भी यही करता है।

## 6. Back to the hack
अब वापस उस hacked pod पर। Cart pod ने invoices bucket खोलने की कोशिश की: access denied। क्योंकि इजाज़त pod की है, machine की नहीं। और node की role में, बस ज़रूरी चीज़ें: E C R से image खींचना, और networking। जितनी कम इजाज़त, उतना छोटा नुक़सान।

## 7. Call to action
[curious] याद रखो: लोगों के लिए access entries और R B A C, pods के लिए Pod Identity। आख़िरी part में: पूरा सफ़र, आपके tap से लेकर database तक। Follow करें।
