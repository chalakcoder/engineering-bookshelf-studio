# Reel · AWS EKS part 1 · Why Kubernetes, and what EKS manages (Hinglish)

Vertical 1080×1920, voice: Shubham. Hindi in Devanagari, technical terms in English ("E K S", "A P I", "A Z", "E C two", "Y A M L" spelled for the voice). Voice style C. New light theme for the EKS series (harbour: control plane = port office, nodes = ships, pods = containers). Own words only.

---

## 1. Hook
[curious] एक company के पचास containers, दस servers पर चल रहे हैं। रात दो बजे, एक server बंद हो गया। उस पर चल रहे पाँच containers भी गए। [thoughtful] अब इन्हें दोबारा कौन चलाएगा? किस server पर? और किसी को पता भी कैसे चलेगा? Kubernetes के बिना, जवाब है: on call engineer, नींद से उठकर।

## 2. Desired state
Kubernetes का idea simple है। आप बताते हो, आपको क्या चाहिए। जैसे: payment service की पाँच copies, हमेशा चलती रहें। Kubernetes लगातार देखता है, अभी कितनी चल रही हैं। चार? तो एक नई बना दो। छह? तो एक हटा दो। देखो, मिलाओ, ठीक करो। ये loop कभी नहीं रुकता। इसे कहते हैं desired state।

## 3. Brain and hands
Kubernetes cluster के दो हिस्से हैं। Control plane, यानी दिमाग़। और worker nodes, यानी हाथ। Control plane में A P I server, जिससे हर बात होती है। etcd, जो cluster की memory है, और desired state याद रखता है। Scheduler, जो तय करता है नया container किस node पर जाएगा। और controllers, जो वो loop चलाते हैं। हर worker node पर kubelet होता है, जो control plane से order लेकर, containers चलाता है।

## 4. The hard part
[serious] दिक़्क़त ये है, कि control plane ख़ुद चलाना मुश्किल है। etcd का backup, Kubernetes के upgrades, certificates, और high availability। अगर control plane गिर गया, तो पूरा cluster अंधा हो जाता है। कोई नया container नहीं, कोई ठीक करना नहीं।

## 5. What EKS does
[excited] यहीं आता है E K S। E K S में control plane, A W S चलाता है। A P I server और etcd, तीन availability zones में, A W S के अपने account में। Patching, scaling, backup, सब उनका काम। आपको मिलता है बस एक endpoint। आपका काम है worker nodes, यानी आपके V P C में E C two machines। या Fargate, जहाँ servers दिखते ही नहीं। या Auto Mode, जहाँ nodes भी A W S संभालता है।

## 6. Back to 2 am
अब वापस रात दो बजे। Server बंद हुआ, तो उसका kubelet, control plane को signal भेजना बंद कर देता है। Control plane उस node को not ready मान लेता है, और कुछ मिनटों में, उसके containers दूसरे nodes पर चला देता है। Engineer सो रहा है। हाँ, कुछ काम अभी भी आपका है: app की Y A M L लिखना, nodes का size चुनना, और version upgrade का button दबाना।

## 7. Call to action
[curious] याद रखो: Kubernetes, desired state को सच रखने वाली machine है। और E K S में, उसका दिमाग़ A W S चलाता है। अगले part में देखेंगे, kubectl apply दबाने के बाद, पाँच seconds में अंदर क्या होता है। Follow करें, ताकि miss न हो।
