#!/usr/bin/env python3
"""Writes src/reels/fNN/script.json for the first FLASH batch (22 Dec 2026).
Facts come from sources read on 22 Dec 2026 (listed per reel in post.sources).
Example numbers are marked maanLo. Voice text: all Devanagari, no colons/semicolons/dashes."""
import json, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

CTA = {
    "id": "b6",
    "lines": [{"roman": "Ye reel us *dost ko bhejo, jo online bechta hai. *Follow karo, roz ek *D2C|dee_too_see update.",
               "voice": "ये रील उस दोस्त को भेजो, जो ऑनलाइन बेचता है। फ़ॉलो करो, रोज़ एक डी टू सी अपडेट।"}],
    "set": "stage",
    "visual": {"type": "cta", "send": "Us dost ko bhejo", "sendCue": "bhejo", "followCue": "follow"},
    "person": {"who": "rohit", "pose": "wave", "mood": "happy", "x": 640, "y": 1060, "s": 0.42},
}

TAGS = "#D2CIndia #D2CFounders #EcommerceIndia #OnlineBusiness #Shopify"

R = []

# ---------- f01 RULES: 1 Jan 2027 e-commerce rules ----------
R.append({
  "id": "f01-rules", "tag": "D2C NEWS", "series": "news",
  "post": {
    "title": "1 Jan se discount ka rule badal raha hai",
    "hook": "Online kuch bechte ho? 1 January se discount dikhane ka rule badal raha hai.",
    "sources": ["Consumer Protection (E-Commerce) (Amendment) Rules, 2026, notified 9 Sep 2026, in force 1 Jan 2027 (PIB; summaries by tatvalawllp.com, inovabeing.com, adullamcorp.com)"],
    "caption": "1 January 2027 se online discount dikhane ka rule badal raha hai. ⚠️\n\nSarkar ke naye e-commerce rules (Consumer Protection E-Commerce Amendment Rules, 2026) aapki apni D2C website pe bhi laagu hain:\n✅ Kaata hua daam = pichhle 30 din ka sabse kam daam\n✅ Saal mein ek baar dark pattern self-audit\n✅ Seller ki poori jaankari, GSTIN, country of origin\n\nAaj hi apne sale pages check karo. 👇 Is reel ko apne developer ko bhejo.\n\nSource: Department of Consumer Affairs notification, 9 Sep 2026 (in force 1 Jan 2027). Ye legal salaah nahi hai, apne CA ya lawyer se confirm karo.\n\n" + TAGS,
  },
  "scenes": [
    {"id": "b1", "lines": [{"roman": "Online kuch *bechte ho? *1_January|ek_january se *discount dikhane ka *rule badal raha hai.",
                             "voice": "ऑनलाइन कुछ बेचते हो? एक जनवरी से डिस्काउंट दिखाने का रूल बदल रहा है।"}],
     "hook": [{"text": "1 January 2027 se"}, {"text": "discount ka naya rule", "kind": "red", "size": 84}],
     "visual": {"type": "price", "old": "₹3,999", "now": "₹1,999", "oldSub": "kaata hua daam", "nowSub": "sale price", "cue": "rule"},
     "punch": ["rule"]},
    {"id": "b2", "lines": [{"roman": "Sarkar ke naye *e-commerce|ee_commerce rules, *aapki apni website pe bhi laagu hain. Sirf Amazon, Flipkart pe nahi.",
                             "voice": "सरकार के नए ई कॉमर्स रूल्स, आपकी अपनी वेबसाइट पे भी लागू हैं। सिर्फ़ ऐमज़ॉन, फ़्लिपकार्ट पे नहीं।"}],
     "set": "office",
     "visual": {"type": "news", "kicker": "SARKARI NOTIFICATION · 9 SEP 2026", "title": "E-commerce rules badle. 1 Jan 2027 se laagu. Apni D2C website pe bhi.", "source": "Consumer Protection (E-Commerce) (Amendment) Rules, 2026"},
     "stamp": {"text": "AAPKI SITE BHI", "cue": "website", "color": "violet", "x": 210, "y": 1120, "size": 80}},
    {"id": "b3", "lines": [{"roman": "Ab *kaata_hua daam kuch bhi nahi likh sakte. Saath mein dikhana hoga, *pichhle_30_din|pichhle_tees_din ka *sabse_kam daam.",
                             "voice": "अब काटा हुआ दाम कुछ भी नहीं लिख सकते। साथ में दिखाना होगा, पिछले तीस दिन का सबसे कम दाम।"}],
     "visual": {"type": "vs", "title": "DISCOUNT KAISE DIKHE",
                "left": {"label": "Ab tak", "value": "₹3,999", "sub": "kaata daam, kuch bhi", "color": "red", "cue": "kaata hua"},
                "right": {"label": "1 Jan se", "value": "30 din", "sub": "ka sabse kam daam bhi dikhao", "color": "green", "cue": "pichhle 30 din"}}},
    {"id": "b4", "lines": [{"roman": "Matlab, mahine bhar *₹1,999|unnees_sau_ninyaanve pe becha, toh *₹3,999|unchaalis_sau_ninyaanve kaat ke dikhana *nahi chalega.",
                             "voice": "मतलब, महीने भर उन्नीस सौ निन्यानवे पे बेचा, तो उनतालीस सौ निन्यानवे काट के दिखाना नहीं चलेगा।"}],
     "visual": {"type": "math", "title": "EXAMPLE",
                "rows": [{"label": "Mahine bhar daam", "value": "₹1,999", "cue": "₹1,999"},
                         {"label": "Kaata hua daam", "value": "₹3,999", "color": "red", "cue": "₹3,999"}],
                "total": {"label": "Ye dikhana", "value": "NAHI", "color": "red", "cue": "chalega"}},
     "person": {"who": "priya", "pose": "idle", "mood": "neutral", "x": 640, "y": 1080, "s": 0.4, "react": {"cue": "nahi", "pose": "shrug", "mood": "shock"}}},
    {"id": "b5", "lines": [{"roman": "Aur saal mein ek baar *dark_patterns ki khud jaanch. Jaise *jhootha_timer, ya chupke se *cart mein cheez daalna.",
                             "voice": "और साल में एक बार डार्क पैटर्न्स की ख़ुद जांच। जैसे झूठा टाइमर, या चुपके से कार्ट में चीज़ डालना।"}],
     "set": "office",
     "visual": {"type": "list", "tone": "bad", "title": "DARK PATTERNS · SAAL MEIN 1 AUDIT",
                "items": [{"text": "Jhootha countdown timer", "cue": "jhootha timer"}, {"text": "Chupke se cart mein add", "cue": "cart"}]}},
    CTA,
  ],
})

# ---------- f02 AILABEL: Instagram AI label enforcement, 2 Dec 2026 ----------
R.append({
  "id": "f02-ailabel", "tag": "D2C NEWS", "series": "news",
  "post": {
    "title": "AI content pe label nahi, toh reach gayi",
    "hook": "AI se ad ya reel banate ho? Label nahi lagaya, toh reach ja sakti hai.",
    "sources": ["Instagram AI labelling enforcement from 2 Dec 2026, as reported by akglobalconnect.com (Dec 2026) and blog.chatplace.io (Dec 2026)"],
    "caption": "AI se reel ya product photo banate ho? Ye zaroor dekho. 🤖\n\n2 December 2026 se Instagram ne AI label ka rule sakht kiya hai: asli jaisi dikhne wali AI photo, video ya awaaz pe label nahi, toh woh naye logon ko recommend hona band ho sakta hai.\n\n✅ Post karte waqt AI label wala option on karo\n✅ AI UGC videos aur AI model wali product photos pe khaas dhyaan\n✅ Label lagi post recommend hone layak rehti hai\n\n👇 Apni content team ko bhejo.\n\nSource: Instagram update roundups, Dec 2026 (akglobalconnect, chatplace).\n\n" + TAGS.replace("#Shopify", "#InstagramUpdate"),
  },
  "scenes": [
    {"id": "b1", "lines": [{"roman": "*AI se ad ya reel banate ho? *Label nahi lagaya, toh *reach ja sakti hai.",
                             "voice": "ए आई से ऐड या रील बनाते हो? लेबल नहीं लगाया, तो रीच जा सकती है।"}],
     "hook": [{"text": "AI reel, bina label?"}, {"text": "REACH JA SAKTI HAI", "kind": "red", "size": 80}],
     "visual": {"type": "switch", "label": "AI label", "sub": "post karte waqt", "cue": "never"},
     "person": {"who": "rohit", "pose": "idle", "mood": "neutral", "x": 620, "y": 1000, "s": 0.42, "react": {"cue": "reach", "pose": "shrug", "mood": "shock"}},
     "punch": ["reach"]},
    {"id": "b2", "lines": [{"roman": "*2_December|do_December se Instagram ne *AI_label ka rule *sakht kar diya.",
                             "voice": "दो दिसंबर से इंस्टाग्राम ने ए आई लेबल का रूल सख़्त कर दिया।"}],
     "set": "office",
     "visual": {"type": "news", "kicker": "INSTAGRAM UPDATE · 2 DEC 2026", "title": "Asli jaisa AI content, bina label? Recommend hona band ho sakta hai.", "source": "Instagram update roundups, Dec 2026"}},
    {"id": "b3", "lines": [{"roman": "Asli jaisi AI *photo, *video ya *awaaz, bina label? Toh *naye_logon ko recommend hona *band ho sakta hai.",
                             "voice": "असली जैसी ए आई फ़ोटो, वीडियो या आवाज़, बिना लेबल? तो नए लोगों को रिकमेंड होना बंद हो सकता है।"}],
     "visual": {"type": "chips", "title": "BINA LABEL · ASLI JAISA AI",
                "items": [{"text": "AI photo", "cue": "photo", "color": "violet"}, {"text": "AI video", "cue": "video", "color": "violet"}, {"text": "AI awaaz", "cue": "awaaz", "color": "violet"}]},
     "stamp": {"text": "RECOMMEND BAND?", "cue": "band", "color": "red", "x": 150, "y": 1010, "size": 84}},
    {"id": "b4", "lines": [{"roman": "Brand page ke *AI_UGC|ai_ugc videos, aur AI model wali *product_photos, dono pe dhyaan do.",
                             "voice": "ब्रांड पेज के ए आई यू जी सी वीडियोज़, और ए आई मॉडल वाली प्रोडक्ट फ़ोटोज़, दोनों पे ध्यान दो।"}],
     "visual": {"type": "list", "tone": "steps", "title": "D2C BRANDS · YE CHECK KARO",
                "items": [{"text": "AI UGC videos", "cue": "ai ugc"}, {"text": "AI model wali product photos", "cue": "product photos"}]},
     "person": {"who": "priya", "pose": "idle", "mood": "neutral", "x": 640, "y": 1050, "s": 0.4}},
    {"id": "b5", "lines": [{"roman": "Ilaaj simple. Post karte waqt *AI_label wala option *on karo. Label laga ho, toh post *recommend hone layak rehti hai.",
                             "voice": "इलाज सिंपल। पोस्ट करते वक़्त ए आई लेबल वाला ऑप्शन ऑन करो। लेबल लगा हो, तो पोस्ट रिकमेंड होने लायक़ रहती है।"}],
     "set": "office",
     "visual": {"type": "switch", "label": "AI label", "sub": "Post karte waqt, advanced settings", "cue": "on"},
     "stamp": {"text": "RECOMMEND HOGA", "cue": "recommend", "color": "green", "x": 260, "y": 1000, "size": 84}},
    CTA,
  ],
})

# ---------- f03 COD: Clickpost FY2026 RTO data ----------
R.append({
  "id": "f03-cod", "tag": "D2C DATA", "series": "data",
  "post": {
    "title": "100 COD order, 37 wapas",
    "hook": "100 COD order bheje. 37 wapas aa gaye.",
    "sources": ["Clickpost, '10 Ecommerce & Logistics Trends in India 2027' (Nov 2026): RTO 37.51% for COD vs 5.28% for prepaid D2C orders, FY2026"],
    "caption": "100 COD order bheje, 37 wapas aa gaye. 📦↩️\n\nClickpost ke FY2026 data ke hisaab se, D2C orders mein:\n❌ COD pe RTO: 37.51%\n✅ Prepaid pe RTO: 5.28%\n\nHar wapas order = 2 baar shipping + doobe hue ad ka paisa.\n\nIlaaj:\n✅ Prepaid pe chhota discount\n✅ Order ke baad WhatsApp confirm\n✅ Baar baar lautaane wale pincode pe COD band\n\n👇 Apne ops wale ko bhejo.\n\nSource: Clickpost blog, Nov 2026.\n\n" + TAGS.replace("#Shopify", "#RTO"),
  },
  "scenes": [
    {"id": "b1", "lines": [{"roman": "*100|sau COD|see_o_dee order bheje. *37|saintees wapas aa gaye.",
                             "voice": "सौ सी ओ डी ऑर्डर भेजे। सैंतीस वापस आ गए।"}],
     "hook": [{"text": "100 COD order bheje"}, {"text": "37 WAPAS", "kind": "red"}],
     "visual": {"type": "grid", "bad": 37, "label": "100 COD ORDERS", "badLabel": "37 WAPAS", "cue": "37"},
     "punch": ["37"]},
    {"id": "b2", "lines": [{"roman": "Ye andaaza nahi. *Clickpost|click_post ka *FY2026|ef_why_chhabbees data, D2C|dee_too_see orders ka.",
                             "voice": "ये अंदाज़ा नहीं। क्लिकपोस्ट का एफ़ वाई छब्बीस डेटा, डी टू सी ऑर्डर्स का।"}],
     "set": "dispatch",
     "visual": {"type": "news", "kicker": "DATA · FY2026 · D2C ORDERS", "title": "COD vs prepaid: kitne order wapas aaye", "source": "Clickpost, India ecommerce trends report, Nov 2026"}},
    {"id": "b3", "lines": [{"roman": "COD|see_o_dee pe RTO|aar_tee_o *37.5%|saadhe_saintees_percent. Prepaid pe sirf *5.3%|paanch_point_teen_percent.",
                             "voice": "सी ओ डी पे आर टी ओ साढ़े सैंतीस परसेंट। प्रीपेड पे सिर्फ़ पांच पॉइंट तीन परसेंट।"}],
     "visual": {"type": "bars", "title": "RTO · FY2026 · D2C",
                "bars": [{"label": "COD", "value": "37.5%", "frac": 0.75, "color": "red", "cue": "37.5%"},
                         {"label": "Prepaid", "value": "5.3%", "frac": 0.106, "color": "green", "cue": "5.3%"}]}},
    {"id": "b4", "lines": [{"roman": "Har wapas order pe *do_baar shipping lagti hai. Aur us order ka *ad_kharcha bhi doob jaata hai.",
                             "voice": "हर वापस ऑर्डर पे दो बार शिपिंग लगती है। और उस ऑर्डर का ऐड ख़र्चा भी डूब जाता है।"}],
     "set": "door",
     "visual": {"type": "list", "tone": "bad", "title": "HAR WAPAS ORDER KA NUKSAAN",
                "items": [{"text": "Shipping do baar", "cue": "do baar"}, {"text": "Ad ka paisa doob gaya", "cue": "ad kharcha"}]},
     "person": {"who": "rohit", "pose": "sad", "mood": "sad", "x": 640, "y": 1040, "s": 0.42}},
    {"id": "b5", "lines": [{"roman": "Ilaaj. *Prepaid pe chhota discount do. Order ke baad *WhatsApp pe confirm karo. Aur baar baar lautaane wale *pincode pe COD|see_o_dee band.",
                             "voice": "इलाज। प्रीपेड पे छोटा डिस्काउंट दो। ऑर्डर के बाद व्हाट्सऐप पे कन्फ़र्म करो। और बार बार लौटाने वाले पिनकोड पे सी ओ डी बंद।"}],
     "visual": {"type": "list", "tone": "fix", "title": "RTO KAM KARO",
                "items": [{"text": "Prepaid pe chhota discount", "cue": "prepaid"}, {"text": "WhatsApp pe order confirm", "cue": "whatsapp"}, {"text": "Bure pincode pe COD band", "cue": "pincode"}]}},
    CTA,
  ],
})

# ---------- f04 THREADS: Meta ads placement changes ----------
R.append({
  "id": "f04-threads", "tag": "META ADS NEWS", "series": "news",
  "post": {
    "title": "Aapka ad Threads pe bhi chal raha hai",
    "hook": "Meta pe ads chalate ho? Aapka ad shayad Threads pe bhi chal raha hai.",
    "sources": ["Meta Help Center as summarised by aureliusmedia.co (Dec 2026): Advantage+ placements select the Threads feed by default; placement selection leaving the ad set level (documented 12 Oct)", "ecollectivedigital.co.uk (Nov 2026): advertisers opted in to Threads feed placement by default"],
    "caption": "Meta pe ads chalate ho? Aapka ad shayad Threads pe bhi chal raha hai. 🧵\n\n📌 Advantage+ placements mein Threads feed ab default on hai\n📌 Ad set level pe placement chunne ka option dheere dheere hat raha hai\n\nKya karo:\n✅ Jo jagah kabhi nahi chahiye, account level placement controls mein band karo\n✅ Har hafte breakdown mein Threads ka kharcha aur sale dekho\n\n👇 Apne ads wale ko bhejo.\n\nSource: Meta Help Center via Aurelius Media & eCollective Digital, Dec 2026.\n\n" + TAGS.replace("#Shopify", "#MetaAds"),
  },
  "scenes": [
    {"id": "b1", "lines": [{"roman": "Meta pe *ads chalate ho? Aapka ad shayad *Threads pe bhi chal raha hai.",
                             "voice": "मेटा पे ऐड्स चलाते हो? आपका ऐड शायद थ्रेड्स पे भी चल रहा है।"}],
     "hook": [{"text": "Aapka Meta ad"}, {"text": "THREADS PE BHI?", "kind": "violet"}],
     "visual": {"type": "chips", "title": "AAPKE AD KI JAGAH",
                "items": [{"text": "Facebook", "cue": "zz1"}, {"text": "Instagram", "cue": "zz2"}, {"text": "Threads", "color": "red", "cue": "threads"}]},
     "person": {"who": "rohit", "pose": "idle", "mood": "neutral", "x": 640, "y": 1030, "s": 0.42, "react": {"cue": "threads", "pose": "shrug", "mood": "shock"}},
     "punch": ["threads"]},
    {"id": "b2", "lines": [{"roman": "Meta ke help center ke mutaabik, *Advantage+|advantage_plus placements mein *Threads_feed ab *default on hai.",
                             "voice": "मेटा के हेल्प सेंटर के मुताबिक़, ऐडवांटेज प्लस प्लेसमेंट्स में थ्रेड्स फ़ीड अब डिफ़ॉल्ट ऑन है।"}],
     "set": "office",
     "visual": {"type": "switch", "label": "Threads feed", "sub": "Advantage+ placements · default", "startOn": True, "cue": "default"},
     "stamp": {"text": "DEFAULT ON", "cue": "default", "color": "violet", "x": 280, "y": 900, "size": 84}},
    {"id": "b3", "lines": [{"roman": "Aur *ad_set level pe placement chunne ka option, *dheere_dheere hat raha hai.",
                             "voice": "और ऐड सेट लेवल पे प्लेसमेंट चुनने का ऑप्शन, धीरे धीरे हट रहा है।"}],
     "visual": {"type": "news", "kicker": "META ADS · OCT TO DEC 2026", "title": "Ad set level pe placement choice dheere dheere hat raha hai", "source": "Meta Help Center, via Aurelius Media, Dec 2026"}},
    {"id": "b4", "lines": [{"roman": "Kya karo? Jo jagah *kabhi nahi chahiye, use *account_level placement controls mein band karo.",
                             "voice": "क्या करो? जो जगह कभी नहीं चाहिए, उसे अकाउंट लेवल प्लेसमेंट कंट्रोल्स में बंद करो।"}],
     "set": "office",
     "visual": {"type": "list", "tone": "fix", "title": "KYA KARO",
                "items": [{"text": "Account level placement controls", "cue": "account level"}, {"text": "Bekaar jagah yahin band karo", "cue": "band"}]}},
    {"id": "b5", "lines": [{"roman": "Aur har hafte *breakdown mein dekho, *Threads pe kitna kharch hua, aur kitni *sale aayi.",
                             "voice": "और हर हफ़्ते ब्रेकडाउन में देखो, थ्रेड्स पे कितना ख़र्च हुआ, और कितनी सेल आई।"}],
     "visual": {"type": "math", "title": "HAR HAFTE · BREAKDOWN › PLACEMENT",
                "rows": [{"label": "Threads pe kharcha", "value": "₹ ?", "color": "red", "cue": "threads"},
                         {"label": "Threads se sale", "value": "₹ ?", "color": "green", "cue": "sale"}]},
     "person": {"who": "priya", "pose": "idle", "mood": "neutral", "x": 640, "y": 1000, "s": 0.42}},
    CTA,
  ],
})

# ---------- f05 CAKE: Creme Castle dark stores ----------
R.append({
  "id": "f05-cake", "tag": "D2C STORY", "series": "story",
  "post": {
    "title": "Cake brand ke 45 dark stores",
    "hook": "Cake bechne wale brand ne 45 dark stores khol diye.",
    "sources": ["startupfox.in, 15 Dec 2026: Creme Castle raises $5M Series A led by Sharrp Ventures; 45 dark stores across six markets supplied from a central kitchen; monthly revenue grown nearly tenfold since its 2024 seed round (company's statement)"],
    "caption": "Cake bechne wale brand ne 45 dark stores khol diye. 🎂\n\nNoida ka Creme Castle. 15 Dec 2026 ko $5 million ki Series A mili.\n\nModel:\n✅ 1 central kitchen\n✅ 6 markets mein 45 dark stores\n✅ Cake jaldi pahunchta hai\n\nCompany ke mutaabik, 2024 ke seed round ke baad mahine ki revenue lagbhag 10 guna.\n\nSeekh: jo cheez log turant chahte hain, wahan speed hi brand hai.\n\n👇 Apne co-founder ko bhejo.\n\nSource: startupfox.in, 15 Dec 2026.\n\n" + TAGS.replace("#Shopify", "#StartupIndia"),
  },
  "scenes": [
    {"id": "b1", "lines": [{"roman": "Cake bechne wale brand ne *45|paintaalees *dark_stores khol diye.",
                             "voice": "केक बेचने वाले ब्रांड ने पैंतालीस डार्क स्टोर्स खोल दिए।"}],
     "hook": [{"text": "Cake bechne wala brand"}, {"text": "45 DARK STORES", "kind": "violet"}],
     "visual": {"type": "big", "label": "DARK STORES · 6 MARKETS", "value": "45", "cue": "45"},
     "person": {"who": "priya", "pose": "cheer", "mood": "grin", "x": 660, "y": 1040, "s": 0.4},
     "punch": ["45"]},
    {"id": "b2", "lines": [{"roman": "Noida ka *Creme_Castle|kreem_castle. Is mahine *$5_million|paanch_million_dollar ki funding mili.",
                             "voice": "नोएडा का क्रीम कैसल। इस महीने पांच मिलियन डॉलर की फ़ंडिंग मिली।"}],
     "set": "office",
     "visual": {"type": "news", "kicker": "FUNDING · 15 DEC 2026", "title": "Creme Castle ko $5M Series A", "source": "startupfox.in, 15 Dec 2026"},
     "stamp": {"text": "$5 MILLION", "cue": "$5 million", "color": "green", "x": 300, "y": 980, "size": 90}},
    {"id": "b3", "lines": [{"roman": "Model simple hai. Ek *central_kitchen, aur shahar bhar mein chhote *dark_stores, jahan se cake *jaldi pahunchta hai.",
                             "voice": "मॉडल सिंपल है। एक सेंट्रल किचन, और शहर भर में छोटे डार्क स्टोर्स, जहां से केक जल्दी पहुंचता है।"}],
     "set": "dispatch",
     "visual": {"type": "list", "tone": "steps", "title": "MODEL",
                "items": [{"text": "1 central kitchen", "cue": "central kitchen"}, {"text": "Shahar bhar mein chhote dark stores", "cue": "dark stores"}, {"text": "Cake jaldi pahunchta hai", "cue": "jaldi"}]}},
    {"id": "b4", "lines": [{"roman": "Company ke mutaabik, *2024|twenty_twenty_four ke seed round ke baad, mahine ki revenue lagbhag *10_guna|das_guna ho gayi.",
                             "voice": "कंपनी के मुताबिक़, ट्वेंटी ट्वेंटी फ़ोर के सीड राउंड के बाद, महीने की रेवेन्यू लगभग दस गुना हो गई।"}],
     "visual": {"type": "big", "label": "MAHINE KI REVENUE · 2024 SE", "value": "~10x", "color": "green", "sub": "company ke mutaabik", "cue": "10 guna"}},
    {"id": "b5", "lines": [{"roman": "Seekh. Jo cheez log *turant chahte hain, wahan *speed hi *brand hai.",
                             "voice": "सीख। जो चीज़ लोग तुरंत चाहते हैं, वहां स्पीड ही ब्रांड है।"}],
     "set": "stage",
     "visual": {"type": "quote", "text": "Speed hi brand hai", "sub": "jab log cheez turant chahte hain", "cue": "speed"}},
    CTA,
  ],
})

# ---------- f06 OFFLINE: Honasa results ----------
R.append({
  "id": "f06-offline", "tag": "D2C STORY", "series": "story",
  "post": {
    "title": "Online brand, dukaan mein tez growth",
    "hook": "Online se shuru hua brand, ab dukaanon mein zyada tez badh raha hai.",
    "sources": ["Honasa Consumer (Mamaearth) Q2 FY27 results via Inc42, 6 Nov 2026: revenue ₹731.2 Cr, up 35.9% YoY", "growwwtech.com State of Indian D2C 2026: Honasa reports general-trade secondary sales and modern-trade offtake grew 40% vs 20% in ecommerce (company's claim)"],
    "caption": "Online se shuru hua brand, ab dukaanon mein zyada tez badh raha hai. 🏪\n\nMamaearth ki parent company Honasa, July–September 2026:\n📈 Revenue ₹731.2 crore, 35.9% upar\n🏪 Company ke hisaab se dukaanon wali sale 40% badhi\n💻 Online 20%\n\nSabak: online brand banata hai, bada scale aksar dukaan ki shelf se aata hai.\n\nShuruaat chhoti karo:\n✅ Apne shahar ki 10 dukaanein\n✅ Repeat order dekho\n✅ Phir badhao\n\n👇 Apne co-founder ko bhejo.\n\nSource: Honasa Q2 FY27 results (Inc42), Growwwtech report, Nov 2026.\n\n" + TAGS.replace("#Shopify", "#Retail"),
  },
  "scenes": [
    {"id": "b1", "lines": [{"roman": "Online se shuru hua brand, ab *dukaanon mein *zyada_tez badh raha hai.",
                             "voice": "ऑनलाइन से शुरू हुआ ब्रांड, अब दुकानों में ज़्यादा तेज़ बढ़ रहा है।"}],
     "hook": [{"text": "Online brand"}, {"text": "DUKAAN MEIN TEZ", "kind": "green"}],
     "visual": {"type": "bars", "title": "GROWTH · JUL TO SEP 2026",
                "bars": [{"label": "Dukaan", "value": "40%", "frac": 0.8, "color": "green", "cue": "dukaanon"},
                         {"label": "Online", "value": "20%", "frac": 0.4, "color": "violet", "cue": "zyada tez"}]},
     "punch": ["dukaanon"]},
    {"id": "b2", "lines": [{"roman": "Mamaearth ki parent company *Honasa. July se September mein revenue *₹731_crore|saat_sau_ikattees_crore, *36%|chhattees_percent upar.",
                             "voice": "ममाअर्थ की पैरेंट कंपनी होनासा। जुलाई से सितंबर में रेवेन्यू सात सौ इकत्तीस करोड़, छत्तीस परसेंट ऊपर।"}],
     "set": "office",
     "visual": {"type": "news", "kicker": "RESULTS · JUL TO SEP 2026", "title": "Honasa (Mamaearth): revenue ₹731.2 Cr, 35.9% upar", "source": "Honasa Q2 FY27 results, via Inc42"}},
    {"id": "b3", "lines": [{"roman": "Company ke hisaab se, *dukaanon wali sale *40%|chaalis_percent badhi. Online sirf *20%|bees_percent.",
                             "voice": "कंपनी के हिसाब से, दुकानों वाली सेल चालीस परसेंट बढ़ी। ऑनलाइन सिर्फ़ बीस परसेंट।"}],
     "visual": {"type": "vs", "title": "COMPANY KE HISAAB SE",
                "left": {"label": "Dukaan wali sale", "value": "+40%", "color": "green", "cue": "40%"},
                "right": {"label": "Online sale", "value": "+20%", "color": "violet", "cue": "20%"}},
     "person": {"who": "rohit", "pose": "idle", "mood": "neutral", "x": 660, "y": 1080, "s": 0.38, "react": {"cue": "20%", "pose": "shrug", "mood": "shock"}}},
    {"id": "b4", "lines": [{"roman": "Sabak? Online *brand banata hai. Lekin *bada_scale aksar dukaan ki *shelf se aata hai.",
                             "voice": "सबक़? ऑनलाइन ब्रांड बनाता है। लेकिन बड़ा स्केल अक्सर दुकान की शेल्फ़ से आता है।"}],
     "set": "stage",
     "visual": {"type": "quote", "text": "Online brand banata hai", "sub": "bada scale aksar dukaan ki shelf se", "cue": "brand"}},
    {"id": "b5", "lines": [{"roman": "Shuruaat chhoti karo. *10_dukaanein|das_dukaanein, apne shahar mein. *Repeat dekho, phir *badhao.",
                             "voice": "शुरुआत छोटी करो। दस दुकानें, अपने शहर में। रिपीट देखो, फिर बढ़ाओ।"}],
     "set": "pack",
     "visual": {"type": "list", "tone": "steps", "title": "CHHOTA SHURU KARO",
                "items": [{"text": "Apne shahar ki 10 dukaanein", "cue": "10 dukaanein"}, {"text": "Repeat order dekho", "cue": "repeat"}, {"text": "Phir badhao", "cue": "badhao"}]}},
    CTA,
  ],
})

# ---------- f07 QCOMM: quick commerce 2027 ----------
R.append({
  "id": "f07-qcomm", "tag": "D2C 2027", "series": "news",
  "post": {
    "title": "2027 ka sabse bada D2C game",
    "hook": "2027 mein D2C ka sabse bada game? 10 minute delivery.",
    "sources": ["Bain & Company projection via Clickpost India D2C statistics (Nov 2026): quick commerce to supply 45–50% of incremental e-retail GMV over the next five years; already 16–17% of e-commerce GMV", "startupfox.in, 21 Dec 2026: Nootie raises ₹11.3 Cr; profitable; 28 lakh+ units sold via quick commerce", "growwwtech.com: quick commerce becomes a margin decision, brands choose fewer SKUs"],
    "caption": "2027 mein D2C ka sabse bada game? 10 minute delivery. ⚡\n\nBain ke mutaabik, aane wale 5 saal mein online ki nayi growth ka 45–50% quick commerce se aayega.\n\nExample: D2C brand Nootie ne quick commerce pe 28 lakh+ units beche, aur woh profitable hai (startupfox, 21 Dec 2026).\n\nPar dhyaan do:\n❌ Margin kam, ads ka kharcha alag\n✅ Saare products mat daalo\n✅ Sirf 2–3 best sellers jo log baar baar khareedte hain\n\n👇 Apne co-founder ko bhejo.\n\nSources: Bain via Clickpost; startupfox.in.\n\n" + TAGS.replace("#Shopify", "#QuickCommerce"),
  },
  "scenes": [
    {"id": "b1", "lines": [{"roman": "*2027|twenty_twenty_seven mein D2C|dee_too_see ka *sabse_bada game? *10_minute|das_minute delivery.",
                             "voice": "ट्वेंटी ट्वेंटी सेवन में डी टू सी का सबसे बड़ा गेम? दस मिनट डिलीवरी।"}],
     "hook": [{"text": "2027 ka sabse bada game"}, {"text": "10 MINUTE", "kind": "violet"}],
     "visual": {"type": "big", "label": "QUICK COMMERCE", "value": "10 min", "cue": "10 minute"},
     "person": {"who": "rohit", "pose": "cheer", "mood": "grin", "x": 660, "y": 1060, "s": 0.4},
     "punch": ["10 minute"]},
    {"id": "b2", "lines": [{"roman": "Bain ke mutaabik, aane wale *5_saal|paanch_saal mein, online ki *nayi_growth ka *45_se_50%|paintaalees_se_pachaas_percent quick commerce se aayega.",
                             "voice": "बेन के मुताबिक़, आने वाले पांच साल में, ऑनलाइन की नई ग्रोथ का पैंतालीस से पचास परसेंट क्विक कॉमर्स से आएगा।"}],
     "set": "office",
     "visual": {"type": "big", "label": "NAYI ONLINE GROWTH · AGLE 5 SAAL", "value": "45–50%", "size": 170, "sub": "quick commerce se (Bain)", "cue": "45 se 50%"}},
    {"id": "b3", "lines": [{"roman": "Example. D2C|dee_too_see brand *Nootie ne quick commerce pe *28_lakh|atthaais_lakh se zyada units beche. Aur woh *profitable hai.",
                             "voice": "एग्ज़ाम्पल। डी टू सी ब्रांड नूटी ने क्विक कॉमर्स पे अट्ठाईस लाख से ज़्यादा यूनिट्स बेचे। और वो प्रॉफ़िटेबल है।"}],
     "visual": {"type": "news", "kicker": "FUNDING · 21 DEC 2026", "title": "Nootie: quick commerce pe 28 lakh+ units, profitable", "source": "startupfox.in, 21 Dec 2026"},
     "stamp": {"text": "PROFITABLE", "cue": "profitable", "color": "green", "x": 280, "y": 1020, "size": 90}},
    {"id": "b4", "lines": [{"roman": "Par dhyaan do. Quick commerce pe *margin kam, aur *ads ka kharcha alag. Isliye *saare products mat daalo.",
                             "voice": "पर ध्यान दो। क्विक कॉमर्स पे मार्जिन कम, और ऐड्स का ख़र्चा अलग। इसलिए सारे प्रोडक्ट्स मत डालो।"}],
     "set": "pack",
     "visual": {"type": "list", "tone": "bad", "title": "DHYAAN DO",
                "items": [{"text": "Margin kam", "cue": "margin"}, {"text": "Ads ka kharcha alag", "cue": "ads"}, {"text": "Saare products mat daalo", "cue": "saare"}]}},
    {"id": "b5", "lines": [{"roman": "Sirf *2_ya_3|do_ya_teen best sellers. Woh jo log *baar_baar khareedte hain.",
                             "voice": "सिर्फ़ दो या तीन बेस्ट सेलर्स। वो जो लोग बार बार ख़रीदते हैं।"}],
     "visual": {"type": "quote", "text": "Sirf 2–3 best sellers", "sub": "jo log baar baar khareedte hain", "color": "green", "cue": "2 ya 3"},
     "person": {"who": "priya", "pose": "idle", "mood": "happy", "x": 640, "y": 1050, "s": 0.4}},
    CTA,
  ],
})

# ---------- f08 FUNDING: profit is common ----------
R.append({
  "id": "f08-funding", "tag": "D2C NEWS", "series": "news",
  "post": {
    "title": "Funding wale brands mein 1 cheez common",
    "hook": "Haal mein jin D2C brands ko paisa mila, teeno mein ek cheez common thi.",
    "sources": ["startupfox.in: Skillmatics (14 Dec 2026) ₹600 Cr round led by Premji Invest, FY26 revenue ₹659 Cr, profit ₹17.57 Cr; Nootie (21 Dec 2026) ₹11.3 Cr, run rate above ₹33 Cr, profitable; Zavya (23 Nov 2026) ₹22.6 Cr, EBITDA-profitable"],
    "caption": "Haal mein jin D2C brands ko paisa mila, teeno mein ek cheez common thi. 💰\n\n🎲 Skillmatics (14 Dec): FY26 revenue ₹659 Cr, profit ₹17.57 Cr. ₹600 Cr ka round.\n🥜 Nootie (21 Dec): ₹33 Cr+ run rate, profitable.\n💍 Zavya (23 Nov): EBITDA profitable.\n\nCommon cheez: PROFIT. Sirf sale nahi, kamaai bhi.\n\nFunding chahiye? Pehle har order ka munafa theek karo.\n\n👇 Apne co-founder ko bhejo.\n\nSource: startupfox.in, Nov–Dec 2026.\n\n" + TAGS.replace("#Shopify", "#StartupFunding"),
  },
  "scenes": [
    {"id": "b1", "lines": [{"roman": "Haal mein jin D2C|dee_too_see brands ko *paisa mila, teeno mein *ek_cheez *common thi.",
                             "voice": "हाल में जिन डी टू सी ब्रांड्स को पैसा मिला, तीनों में एक चीज़ कॉमन थी।"}],
     "hook": [{"text": "Funding mili, teeno mein"}, {"text": "1 CHEEZ COMMON", "kind": "red"}],
     "visual": {"type": "big", "label": "NOV TO DEC 2026 · D2C FUNDING", "value": "?", "size": 240, "cue": "common"},
     "person": {"who": "rohit", "pose": "shrug", "mood": "shock", "x": 660, "y": 1060, "s": 0.4},
     "punch": ["common"]},
    {"id": "b2", "lines": [{"roman": "*Skillmatics. Toys aur games. FY26|ef_why_chhabbees revenue *₹659_crore|chhe_sau_unsath_crore. Profit *₹17.57_crore|satrah_point_paanch_saat_crore.",
                             "voice": "स्किलमैटिक्स। टॉयज़ और गेम्स। एफ़ वाई छब्बीस रेवेन्यू छह सौ उनसठ करोड़। प्रॉफ़िट सत्रह पॉइंट पांच सात करोड़।"}],
     "set": "office",
     "visual": {"type": "math", "title": "SKILLMATICS · FY26 · ₹600 CR ROUND (14 DEC)",
                "rows": [{"label": "Revenue", "value": "₹659 Cr", "cue": "₹659 crore"}],
                "total": {"label": "Profit", "value": "₹17.57 Cr", "color": "green", "cue": "₹17.57 crore"}}},
    {"id": "b3", "lines": [{"roman": "*Nootie. ₹33_crore|taintees_crore se zyada ka run rate, aur *profitable. *Zavya, pichhle mahine. *EBITDA|ebitda profitable.",
                             "voice": "नूटी। तैंतीस करोड़ से ज़्यादा का रन रेट, और प्रॉफ़िटेबल। ज़ाव्या, पिछले महीने। एबिटडा प्रॉफ़िटेबल।"}],
     "visual": {"type": "list", "tone": "fix", "title": "AUR BHI",
                "items": [{"text": "Skillmatics · profit ₹17.57 Cr", "cue": "zz"}, {"text": "Nootie · profitable", "cue": "profitable"}, {"text": "Zavya · EBITDA profitable", "cue": "ebitda"}]}},
    {"id": "b4", "lines": [{"roman": "Common cheez? *Profit. Sirf sale nahi, *kamaai bhi.",
                             "voice": "कॉमन चीज़? प्रॉफ़िट। सिर्फ़ सेल नहीं, कमाई भी।"}],
     "set": "stage",
     "visual": {"type": "quote", "text": "PROFIT", "sub": "sirf sale nahi, kamaai bhi", "color": "green", "cue": "profit"},
     "punch": ["profit"]},
    {"id": "b5", "lines": [{"roman": "*Funding chahiye? Toh pehle *har_order ka *munafa theek karo.",
                             "voice": "फ़ंडिंग चाहिए? तो पहले हर ऑर्डर का मुनाफ़ा ठीक करो।"}],
     "visual": {"type": "math", "title": "HAR ORDER KA MUNAFA · MAAN LO",
                "rows": [{"label": "Order", "value": "₹999", "cue": "funding"}, {"label": "Maal + ad + shipping", "value": "₹870", "color": "red", "cue": "har order"}],
                "total": {"label": "Munafa", "value": "₹129", "color": "green", "cue": "munafa"}},
     "maanLo": True},
    CTA,
  ],
})

# ---------- f09 CART: abandoned cart recovery (example) ----------
R.append({
  "id": "f09-cart", "tag": "PAISA MATH", "series": "math",
  "post": {
    "title": "₹2 lakh ka maal cart mein",
    "hook": "₹2 lakh ka maal log cart mein chhod ke chale gaye.",
    "sources": ["Example numbers (maan lo)"],
    "caption": "₹2 lakh ka maal log cart mein chhod ke chale gaye. 🛒\n\n(Example numbers, maan lo)\n500 log mahine mein cart bhar ke chale jaate hain = ₹2,00,000\n\n✅ 1 ghante baad WhatsApp message: product ki photo, daam, checkout link\n✅ 5 mein se 1 bhi laute = ₹40,000 wapas\n✅ Ad ka ek rupaya extra nahi\n\n👇 Us dost ko bhejo jo online bechta hai.\n\n" + TAGS.replace("#Shopify", "#WhatsAppMarketing"),
  },
  "scenes": [
    {"id": "b1", "lines": [{"roman": "*₹2_lakh|do_lakh ka maal log *cart mein chhod ke chale gaye.",
                             "voice": "दो लाख का माल लोग कार्ट में छोड़ के चले गए।"}],
     "hook": [{"text": "₹2 lakh ka maal"}, {"text": "CART MEIN PADA", "kind": "red"}],
     "visual": {"type": "big", "label": "IS MAHINE · CART MEIN CHHODA", "value": "₹2,00,000", "size": 160, "color": "red", "cue": "₹2 lakh"},
     "person": {"who": "rohit", "pose": "sad", "mood": "sad", "x": 660, "y": 1050, "s": 0.4},
     "maanLo": True, "punch": ["cart"]},
    {"id": "b2", "lines": [{"roman": "Maan lo, aapki site pe mahine mein *500|paanch_sau log cart bharte hain, aur *bina_khareede nikal jaate hain.",
                             "voice": "मान लो, आपकी साइट पे महीने में पांच सौ लोग कार्ट भरते हैं, और बिना ख़रीदे निकल जाते हैं।"}],
     "set": "pack",
     "visual": {"type": "big", "label": "CART BHAR KE CHALE GAYE", "value": "500", "sub": "log, har mahine", "cue": "500"},
     "maanLo": True},
    {"id": "b3", "lines": [{"roman": "Ek *WhatsApp message, *1_ghante|ek_ghante baad. Product ki *photo, daam, aur *checkout_link.",
                             "voice": "एक व्हाट्सऐप मैसेज, एक घंटे बाद। प्रोडक्ट की फ़ोटो, दाम, और चेकआउट लिंक।"}],
     "visual": {"type": "chat", "title": "Aapka Brand", "sub": "WhatsApp · 1 ghante baad",
                "msgs": [{"text": "Hi Neha! Aapka serum cart mein rakha hai. ₹649", "cue": "whatsapp"}, {"text": "Yahan se order poora karo: checkout link", "cue": "checkout link"}, {"me": True, "text": "Ok, abhi karti hoon", "cue": "checkout link"}]}},
    {"id": "b4", "lines": [{"roman": "Agar *5_mein_se_1|paanch_mein_se_ek bhi laut aaye, toh *₹40,000|chaalis_hazaar wapas.",
                             "voice": "अगर पांच में से एक भी लौट आए, तो चालीस हज़ार वापस।"}],
     "visual": {"type": "math", "title": "HISAAB · MAAN LO",
                "rows": [{"label": "Cart mein pada", "value": "₹2,00,000", "cue": "agar"}, {"label": "Laute", "value": "5 mein se 1", "cue": "5 mein se 1"}],
                "total": {"label": "Wapas aaya", "value": "₹40,000", "color": "green", "cue": "₹40,000"}},
     "maanLo": True},
    {"id": "b5", "lines": [{"roman": "Aur ad ka *ek_rupaya extra nahi. Ye log aapko *pehle_se jaante hain.",
                             "voice": "और ऐड का एक रुपया एक्स्ट्रा नहीं। ये लोग आपको पहले से जानते हैं।"}],
     "set": "stage",
     "visual": {"type": "quote", "text": "Ad ka ₹0 extra", "sub": "ye log aapko pehle se jaante hain", "color": "green", "cue": "ek rupaya"},
     "person": {"who": "rohit", "pose": "cheer", "mood": "grin", "x": 640, "y": 1060, "s": 0.4}},
    CTA,
  ],
})

# ---------- f10 CAC: ad cost per order > product price ----------
R.append({
  "id": "f10-cac", "tag": "PAISA MATH", "series": "math",
  "post": {
    "title": "₹499 ka product, ₹520 ka ad",
    "hook": "₹499 ka product. Ek order laane mein ₹520 ka ad.",
    "sources": ["Example numbers (maan lo)"],
    "caption": "₹499 ka product. Ek order laane mein ₹520 ka ad. 😬\n\n(Example numbers, maan lo)\nGalti ad mein nahi. Order chhota hai.\n\n✅ Combo do: 2 piece ₹899. Ad wahi ₹520, order ab ₹899\n✅ ₹599 se upar free shipping\n✅ Order bada = ad ka bojh halka\n\n👇 Us dost ko bhejo jo ads pe paisa jala raha hai.\n\n" + TAGS.replace("#Shopify", "#MetaAds"),
  },
  "scenes": [
    {"id": "b1", "lines": [{"roman": "*₹499|chaar_sau_ninyaanve ka product. Ek order laane mein *₹520|paanch_sau_bees ka ad.",
                             "voice": "चार सौ निन्यानवे का प्रोडक्ट। एक ऑर्डर लाने में पांच सौ बीस का ऐड।"}],
     "hook": [{"text": "₹499 ka product"}, {"text": "₹520 KA AD", "kind": "red"}],
     "visual": {"type": "vs", "left": {"label": "Product", "value": "₹499", "color": "navy", "cue": "zz"}, "right": {"label": "Ad, har order", "value": "₹520", "color": "red", "cue": "₹520"}},
     "maanLo": True, "punch": ["₹520"]},
    {"id": "b2", "lines": [{"roman": "Maan lo, ye aapka hisaab hai. Har order pe *ad ka kharcha hi *product se zyada.",
                             "voice": "मान लो, ये आपका हिसाब है। हर ऑर्डर पे ऐड का ख़र्चा ही प्रोडक्ट से ज़्यादा।"}],
     "set": "office",
     "visual": {"type": "math", "title": "HAR ORDER · MAAN LO",
                "rows": [{"label": "Order", "value": "₹499", "cue": "hisaab"}, {"label": "Ad kharcha", "value": "₹520", "color": "red", "cue": "ad"}],
                "total": {"label": "Ad ke baad", "value": "−₹21", "color": "red", "cue": "zyada"}},
     "person": {"who": "rohit", "pose": "shrug", "mood": "shock", "x": 660, "y": 1100, "s": 0.36}},
    {"id": "b3", "lines": [{"roman": "Galti ad mein nahi. *Order_chhota hai.",
                             "voice": "ग़लती ऐड में नहीं। ऑर्डर छोटा है।"}],
     "set": "stage",
     "visual": {"type": "quote", "text": "Order chhota hai", "sub": "galti ad mein nahi", "color": "red", "cue": "order chhota"}},
    {"id": "b4", "lines": [{"roman": "Same customer ko *combo do. *2_piece|do_piece *₹899|aath_sau_ninyaanve mein. Ad wahi ₹520|paanch_sau_bees, order ab *₹899|aath_sau_ninyaanve.",
                             "voice": "उसी कस्टमर को कॉम्बो दो। दो पीस आठ सौ निन्यानवे में। ऐड वही पांच सौ बीस, ऑर्डर अब आठ सौ निन्यानवे।"}],
     "visual": {"type": "vs", "title": "MAAN LO",
                "left": {"label": "Pehle order", "value": "₹499", "color": "red", "cue": "combo"},
                "right": {"label": "Combo order", "value": "₹899", "sub": "ad wahi ₹520", "color": "green", "cue": "₹899"}}},
    {"id": "b5", "lines": [{"roman": "Ya *₹599|paanch_sau_ninyaanve se upar *free_shipping. Order bada, ad ka *bojh halka.",
                             "voice": "या पांच सौ निन्यानवे से ऊपर फ़्री शिपिंग। ऑर्डर बड़ा, ऐड का बोझ हल्का।"}],
     "set": "pack",
     "visual": {"type": "list", "tone": "fix", "title": "ORDER BADA KARO",
                "items": [{"text": "Combo: 2 piece ₹899", "cue": "zz"}, {"text": "₹599+ pe free shipping", "cue": "free shipping"}, {"text": "Ad ka bojh halka", "cue": "bojh"}]}},
    CTA,
  ],
})

# ---------- f11 REPEAT: 55% founders under-invest in retention ----------
R.append({
  "id": "f11-repeat", "tag": "D2C DATA", "series": "data",
  "post": {
    "title": "100 mein se 55 founders ki galti",
    "hook": "100 mein se 55 D2C founders ek galti karte hain.",
    "sources": ["DSG Consumer Partners × Meta × ViralMint founder study (Dec 2025) via MediaNews4U, cited in growwwtech.com: 55% under-invest in CRM and retention", "WhatsApp cost and ₹400 CAC are example numbers (maan lo)"],
    "caption": "100 mein se 55 D2C founders ek galti karte hain. 👀\n\nDSG Consumer Partners × Meta × ViralMint ki study (Dec 2025): 55% founders CRM aur retention pe kam kharch karte hain.\n\n(Maan lo) Naya customer ₹400 mein. Purane ko wapas laana, ek WhatsApp message, lagbhag ₹1.\n\nHar mahine 3 kaam:\n✅ Order ke 20 din baad refill reminder\n✅ Birthday pe offer\n✅ Naya product, pehle purane customers ko\n\n👇 Us dost ko bhejo jo sirf naye customers ke peeche bhaag raha hai.\n\nSource: DSG Consumer Partners × Meta × ViralMint founder study, Dec 2025 (via MediaNews4U).\n\n" + TAGS.replace("#Shopify", "#Retention"),
  },
  "scenes": [
    {"id": "b1", "lines": [{"roman": "*100|sau mein se *55|pachpan D2C|dee_too_see founders ek *galti karte hain.",
                             "voice": "सौ में से पचपन डी टू सी फ़ाउंडर्स एक ग़लती करते हैं।"}],
     "hook": [{"text": "100 mein se 55 founders"}, {"text": "YE GALTI", "kind": "red"}],
     "visual": {"type": "grid", "bad": 55, "label": "100 D2C FOUNDERS", "badLabel": "55", "cue": "55"},
     "punch": ["galti"]},
    {"id": "b2", "lines": [{"roman": "Purane customers pe *kharcha_hi_nahi karte. Ye *Meta aur DSG|dee_es_jee ki ek *study mein nikla.",
                             "voice": "पुराने कस्टमर्स पे ख़र्चा ही नहीं करते। ये मेटा और डी एस जी की एक स्टडी में निकला।"}],
     "set": "office",
     "visual": {"type": "news", "kicker": "STUDY · DEC 2025", "title": "55% founders CRM aur retention pe kam kharch karte hain", "source": "DSG Consumer Partners x Meta x ViralMint"}},
    {"id": "b3", "lines": [{"roman": "Maan lo, naya customer *₹400|chaar_sau mein aata hai. Purane ko wapas laana, ek *WhatsApp message, lagbhag *₹1|ek_rupaya.",
                             "voice": "मान लो, नया कस्टमर चार सौ में आता है। पुराने को वापस लाना, एक व्हाट्सऐप मैसेज, लगभग एक रुपया।"}],
     "visual": {"type": "vs", "left": {"label": "Naya customer", "value": "₹400", "color": "red", "cue": "₹400"}, "right": {"label": "Purana, WhatsApp se", "value": "~₹1", "color": "green", "cue": "₹1"}},
     "maanLo": True},
    {"id": "b4", "lines": [{"roman": "Har mahine *3|teen kaam. Order ke *20_din|bees_din baad *refill yaad dilao. *Birthday pe offer. Aur *naya_product, pehle puraanon ko.",
                             "voice": "हर महीने तीन काम। ऑर्डर के बीस दिन बाद रीफ़िल याद दिलाओ। बर्थडे पे ऑफ़र। और नया प्रोडक्ट, पहले पुरानों को।"}],
     "set": "pack",
     "visual": {"type": "list", "tone": "steps", "title": "HAR MAHINE 3 KAAM",
                "items": [{"text": "20 din baad refill reminder", "cue": "refill"}, {"text": "Birthday pe offer", "cue": "birthday"}, {"text": "Naya product, pehle puraanon ko", "cue": "naya product"}]}},
    {"id": "b5", "lines": [{"roman": "Naye customer ke peeche *bhaago, par purane ko *bhoolo mat.",
                             "voice": "नए कस्टमर के पीछे भागो, पर पुराने को भूलो मत।"}],
     "set": "stage",
     "visual": {"type": "quote", "text": "Purane ko bhoolo mat", "sub": "woh sabse sasta customer hai", "color": "violet", "cue": "bhoolo"},
     "person": {"who": "priya", "pose": "cheer", "mood": "grin", "x": 640, "y": 1060, "s": 0.4}},
    CTA,
  ],
})

# ---------- f12 FREESHIP: free shipping threshold (example) ----------
R.append({
  "id": "f12-freeship", "tag": "PAISA MATH", "series": "math",
  "post": {
    "title": "Free shipping ka galat number",
    "hook": "Free shipping ₹499 pe rakhi? Shayad galat number hai.",
    "sources": ["Example numbers (maan lo); threshold 20–30% above average order is a common rule of thumb"],
    "caption": "Free shipping ₹499 pe rakhi? Shayad galat number hai. 🚚\n\n(Example numbers, maan lo)\nAverage order ₹420 → ₹499 bas thoda upar, log waise hi pahunch jaate hain.\n\n✅ Ek aam tareeka: free shipping ki line average order se 20–30% upar. Yahan ~₹549\n✅ Cart mein dikhao: \"bas ₹129 aur, free shipping\"\n✅ Saath mein chhota add-on suggest karo\n✅ 2 hafte baad average order check karo\n\n👇 Us dost ko bhejo jiska Shopify store hai.\n\n" + TAGS,
  },
  "scenes": [
    {"id": "b1", "lines": [{"roman": "Free shipping *₹499|chaar_sau_ninyaanve pe rakhi? Shayad *galat_number hai.",
                             "voice": "फ़्री शिपिंग चार सौ निन्यानवे पे रखी? शायद ग़लत नंबर है।"}],
     "hook": [{"text": "Free shipping ₹499 pe?"}, {"text": "GALAT NUMBER?", "kind": "red"}],
     "visual": {"type": "big", "label": "FREE SHIPPING ABOVE", "value": "₹499", "cue": "₹499"},
     "person": {"who": "rohit", "pose": "idle", "mood": "neutral", "x": 660, "y": 1050, "s": 0.4, "react": {"cue": "galat number", "pose": "shrug", "mood": "shock"}},
     "maanLo": True, "punch": ["galat number"]},
    {"id": "b2", "lines": [{"roman": "Maan lo, aapka *average_order *₹420|chaar_sau_bees hai. ₹499|chaar_sau_ninyaanve bas *thoda_sa upar hai.",
                             "voice": "मान लो, आपका एवरेज ऑर्डर चार सौ बीस है। चार सौ निन्यानवे बस थोड़ा सा ऊपर है।"}],
     "visual": {"type": "vs", "left": {"label": "Average order", "value": "₹420", "color": "violet", "cue": "₹420"}, "right": {"label": "Free shipping", "value": "₹499", "sub": "bas thoda upar", "color": "red", "cue": "thoda sa"}},
     "maanLo": True},
    {"id": "b3", "lines": [{"roman": "Ek aam tareeka. Free shipping ki line, average order se *20_se_30%|bees_se_tees_percent upar rakho. Yahan lagbhag *₹549|paanch_sau_unchaas.",
                             "voice": "एक आम तरीक़ा। फ़्री शिपिंग की लाइन, एवरेज ऑर्डर से बीस से तीस परसेंट ऊपर रखो। यहां लगभग पांच सौ उनचास।"}],
     "set": "office",
     "visual": {"type": "math", "title": "MAAN LO",
                "rows": [{"label": "Average order", "value": "₹420", "cue": "average"}, {"label": "+20 se 30%", "value": "₹504–546", "cue": "20 se 30%"}],
                "total": {"label": "Nayi line", "value": "~₹549", "color": "green", "cue": "₹549"}}},
    {"id": "b4", "lines": [{"roman": "Aur cart mein dikhao, *bas_₹129|bas_ek_sau_untees aur, free shipping. Saath mein ek *chhota_add-on|chhota_add_on suggest karo.",
                             "voice": "और कार्ट में दिखाओ, बस एक सौ उनतीस और, फ़्री शिपिंग। साथ में एक छोटा ऐड ऑन सजेस्ट करो।"}],
     "visual": {"type": "chat", "title": "Aapka cart", "sub": "Website · cart page",
                "msgs": [{"text": "Bas ₹129 aur, FREE shipping!", "cue": "bas ₹129"}, {"text": "Add karo: lip balm ₹149", "cue": "chhota add-on"}]}},
    {"id": "b5", "lines": [{"roman": "Kaam kiya ya nahi, *2_hafte|do_hafte baad *average_order dekh ke pata chalega.",
                             "voice": "काम किया या नहीं, दो हफ़्ते बाद एवरेज ऑर्डर देख के पता चलेगा।"}],
     "set": "pack",
     "visual": {"type": "list", "tone": "steps", "title": "CHECK",
                "items": [{"text": "Line ~₹549 karo", "cue": "zz"}, {"text": "2 hafte ruko", "cue": "2 hafte"}, {"text": "Average order dekho", "cue": "average order"}]}},
    CTA,
  ],
})

COMMON = {"look": "cartoon", "format": "flash",
          "voice": {"speaker": "aditya_hi_conversational", "model": "bulbul:v4-flash", "pace": 1.2, "lang": "hi-IN", "script": "all Devanagari"},
          "timing": {"gap": 0.1, "tail": 0.12, "endHold": 0.6, "lead": 0.05}}

if __name__ == "__main__":
    only = set(sys.argv[1:])
    for r in R:
        if only and r["id"].split("-")[0] not in only:
            continue
        out = {**{k: v for k, v in r.items() if k != "scenes"}, **COMMON, "scenes": r["scenes"]}
        d = os.path.join(ROOT, "src", "reels", r["id"].split("-")[0])
        os.makedirs(d, exist_ok=True)
        with open(os.path.join(d, "script.json"), "w") as f:
            json.dump(out, f, ensure_ascii=False, indent=1)
        n = sum(len(l["roman"].split()) for s in r["scenes"] for l in s["lines"])
        print(r["id"], "words", n)
