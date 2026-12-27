#!/usr/bin/env python3
"""Writes src/reels/cNN/script.json for the "Brand ka Raaz" reels (dark cinematic look, 28 Dec 2026).

Why this series: every D2C reel (old CASE and new FLASH) stops at ~100-140 views, because the topics only mean
something to people who already run a brand. These are "how brands make money" stories every shopper gets,
with one lesson for sellers at the end.

Rules: voice text is all Devanagari (numbers as words, no colons/semicolons/dashes); the roman line has the same
commas, full stops and question marks as the voice; example numbers say "maan lo"; facts carry a source in post.sources.
"""
import json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

FOLLOW = {"roman": "Aur *follow karo. Roz ek *brand_ka_raaz.", "voice": "और फ़ॉलो करो। रोज़ एक ब्रांड का राज़।"}


def L(roman, voice):
    return {"roman": roman, "voice": voice}


R = []

# ------------------------------------------------------------------ c01 popcorn: decoy price
R.append({
    "id": "c01", "slug": "popcorn", "no": "02",
    "data": {"cinema": [180, 250, 270], "before": [68, 32], "after": [16, 0, 84], "packs": [399, 749, 799]},
    "post": {
        "title": "Popcorn ka medium kyun hota hai",
        "hook": "Popcorn. Medium ₹250. Large ₹270. Aapne large liya na? Fas gaye.",
        "example": True,
        "sources": ["Dan Ariely's magazine-subscription test with 100 MIT students (Predictably Irrational): 68 picked the cheap plan with two options, 84 picked the costly plan once a useless third option was added; summary by Gary Mortimer, QUT / The Conversation"],
        "caption": "Medium ₹250. Large ₹270. Aapne large liya na? 🍿 Fas gaye.\n\nMedium bechne ke liye rakha hi nahi tha. Uska kaam hai large ko sasta dikhana. Isse kehte hain decoy pricing.\n\n🧪 100 students pe test:\n▪️ 2 plan the: 68 ne sasta liya\n▪️ Beech mein 1 bekaar plan daala: 84 ne mehenga liya\n\nAap bhi try karo:\n✅ Apne product ke 3 pack banao\n✅ Beech wala, bade wale ke daam ke paas rakho\n✅ Bada wala sabse achhi deal lagega\n\n👇 Us dost ko bhejo jo hamesha large leta hai.\n\nSource: Dan Ariely ka magazine test (Predictably Irrational). Cinema aur pack ke daam example hain.\n\n#OnlineBusiness #BusinessHindi #MarketingTricks #PricingStrategy #SmallBusinessIndia",
    },
    "scenes": [
        {"id": "b1", "lines": [L("Popcorn. Medium *₹250|dhaai_sau. *Large *₹270|do_sau_sattar. Aapne *large liya na? *Fas_gaye.",
                                "पॉपकॉर्न। मीडियम ढाई सौ। लार्ज दो सौ सत्तर। आपने लार्ज लिया ना? फंस गए।")]},
        {"id": "b2", "lines": [L("*Medium bechne ke liye rakha hi nahi tha. Uska *ek hi kaam hai. *Large ko *sasta dikhana.",
                                "मीडियम बेचने के लिए रखा ही नहीं था। उसका एक ही काम है। लार्ज को सस्ता दिखाना।")]},
        {"id": "b3", "lines": [L("Ek *professor ne ise *test kiya. Magazine ke *do plan the. *100|sau mein se *68|adsath logon ne *sasta liya.",
                                "एक प्रोफ़ेसर ने इसे टेस्ट किया। मैगज़ीन के दो प्लान थे। सौ में से अड़सठ लोगों ने सस्ता लिया।")]},
        {"id": "b4", "lines": [L("Phir beech mein ek *bekaar plan daal diya. Ab *84|chaurasi logon ne *mehenga liya. *Daam wahi the.",
                                "फिर बीच में एक बेकार प्लान डाल दिया। अब चौरासी लोगों ने महंगा लिया। दाम वही थे।")]},
        {"id": "b5", "lines": [L("Aap bhi apne product ke *teen pack banao. *Beech_wala aisa rakho, ki *bada_wala sabse achhi *deal lage.",
                                "आप भी अपने प्रोडक्ट के तीन पैक बनाओ। बीच वाला ऐसा रखो, कि बड़ा वाला सबसे अच्छी डील लगे।")]},
        {"id": "b6", "lines": [L("Ye us *dost ko bhejo, jo hamesha *large leta hai.", "ये उस दोस्त को भेजो, जो हमेशा लार्ज लेता है।"), FOLLOW]},
    ],
})

# ------------------------------------------------------------------ c02 T-shirt: where ₹999 goes
R.append({
    "id": "c02", "slug": "tshirt", "no": "03",
    "data": {"price": 999, "parts": [
        {"label": "BANANA", "rs": 180}, {"label": "TAX + FEES", "rs": 73}, {"label": "DABBA + DELIVERY", "rs": 90},
        {"label": "WAPSI", "rs": 80}, {"label": "ADS", "rs": 350}, {"label": "TEAM + SOFTWARE", "rs": 150}, {"label": "BACHA", "rs": 76}]},
    "post": {
        "title": "₹999 ki T-shirt ka asli hisaab",
        "hook": "₹999 ki T-shirt. Banane mein lage ₹180. Toh baaki paisa gaya kahan?",
        "example": True,
        "sources": ["Example numbers (maan lo). GST on clothing priced up to ₹2,500 taken at 5%, inside the ₹999"],
        "caption": "₹999 ki T-shirt. Banane mein lage ₹180. Toh baaki ₹819 gaya kahan? 👕\n\nMaan lo ek online brand ka hisaab aisa hai:\n▪️ Banana: ₹180\n▪️ Tax + payment fees: ₹73\n▪️ Dabba + delivery: ₹90\n▪️ Wapas aane wale orders: ₹80\n▪️ Instagram ads: ₹350\n▪️ Team + software: ₹150\n▪️ Haath mein bacha: ₹76\n\nBechte ho? Toh:\n✅ Daam rakhne se pehle har kharcha likho\n✅ Ads ka kharcha har order pe baanto\n✅ Wapsi ka paisa bhi jodo\n\n👇 Us dost ko bhejo jo har cheez pe bolta hai, itna mehenga kyun?\n\n(Example numbers. Har brand ka hisaab alag hota hai.)\n\n#OnlineBusiness #ClothingBrand #MeeshoSeller #BusinessHindi #SmallBusinessIndia",
    },
    "scenes": [
        {"id": "b1", "lines": [L("*₹999|nau_sau_ninyaanve ki *T-shirt|tee_shirt. Maan lo, banane mein lage *₹180|ek_sau_assi. Toh *baaki paisa gaya *kahan?",
                                "नौ सौ निन्यानवे की टी शर्ट। मान लो, बनाने में लगे एक सौ अस्सी। तो बाकी पैसा गया कहां?")]},
        {"id": "b2", "lines": [L("*Tax aur payment ki *fees, *₹73|tihattar. *Dabba aur delivery, *₹90|nabbe.",
                                "टैक्स और पेमेंट की फ़ीस, तिहत्तर। डब्बा और डिलीवरी, नब्बे।")]},
        {"id": "b3", "lines": [L("Kuch log T-shirt|tee_shirt *wapas bhej dete hain. Uska kharcha bhi, har T-shirt|tee_shirt pe *₹80|assi.",
                                "कुछ लोग टी शर्ट वापस भेज देते हैं। उसका ख़र्चा भी, हर टी शर्ट पे अस्सी।")]},
        {"id": "b4", "lines": [L("Aur *sabse_bada hissa? Instagram ke *ads. *₹350|saadhe_teen_sau. *Team aur software, *₹150|dedh_sau.",
                                "और सबसे बड़ा हिस्सा? इंस्टाग्राम के ऐड्स। साढ़े तीन सौ। टीम और सॉफ़्टवेयर, डेढ़ सौ।")]},
        {"id": "b5", "lines": [L("Brand ke haath mein *bacha, sirf *₹76|chhihattar_rupaye. Isliye *bechne se pehle, *har_kharcha likho. Warna sale hogi, *kamaai nahi.",
                                "ब्रांड के हाथ में बचा, सिर्फ़ छिहत्तर रुपये। इसलिए बेचने से पहले, हर ख़र्चा लिखो। वरना सेल होगी, कमाई नहीं।")]},
        {"id": "b6", "lines": [L("Ye us *dost ko bhejo, jo har cheez pe bolta hai, *itna_mehenga kyun?", "ये उस दोस्त को भेजो, जो हर चीज़ पे बोलता है, इतना महंगा क्यों?"), FOLLOW]},
    ],
})

# ------------------------------------------------------------------ c03 what India ordered in 2026
R.append({
    "id": "c03", "slug": "orders-2026", "no": "01",
    "data": {"biryani": "10.68 crore", "dubai": 366, "matcha": 455, "protein": 50, "coconut": 2},
    "post": {
        "title": "2026 mein India ne kya order kiya",
        "hook": "Har second, lagbhag 4 biryani. Par asli mauka kahin aur hai.",
        "example": False,
        "sources": ["How India Swiggy'd 2026 (21 Dec 2026): 106.8 million biryanis, about 3.9 a second (ThePrint, Business Today); Dubai chocolate orders +366% year on year (BW Disrupt)", "How India Instamarted 2026: matcha +455%, protein orders up nearly 50%, coconut water more than doubled (YourStory, Curly Tales)"],
        "caption": "Har second lagbhag 4 biryani. 🍛 Is saal Swiggy pe 10.68 crore biryani order hui. Par asli mauka kahin aur hai.\n\n2026 mein sabse tez kya badha:\n🍫 Dubai chocolate: +366%\n🍵 Matcha (Instamart): +455%\n💪 Protein wali cheezein: lagbhag +50%\n🥥 Nariyal paani: double se zyada\n\n2027 mein kuch bechna hai?\n✅ Wo mat dekho jo sabse bada hai, wahan bheed hai\n✅ Wo dekho jo tezi se badh raha hai\n✅ Chhota shuru karo, trend ke saath badho\n\n👇 Us dost ko bhejo jo naye saal mein business shuru karne wala hai.\n\nSource: How India Swiggy'd 2026 aur How India Instamarted 2026 reports.\n\n#BusinessIdeas2027 #OnlineBusiness #BusinessHindi #FoodBusiness #SmallBusinessIndia",
    },
    "scenes": [
        {"id": "b1", "lines": [L("*Har_second, lagbhag *4|chaar *biryani. Is saal *Swiggy pe itne order aaye. Par *asli_mauka *kahin aur hai.",
                                "हर सेकंड, लगभग चार बिरयानी। इस साल स्विगी पे इतने ऑर्डर आए। पर असली मौक़ा कहीं और है।")]},
        {"id": "b2", "lines": [L("*Dubai_chocolate ke order dekho. *Ek_saal mein, *366%|teen_sau_chhiyaasath_percent badh gaye.",
                                "दुबई चॉकलेट के ऑर्डर देखो। एक साल में, तीन सौ छियासठ परसेंट बढ़ गए।")]},
        {"id": "b3", "lines": [L("Instamart pe *matcha, *455%|chaar_sau_pachpan_percent upar. *Protein wali cheezein, lagbhag *50%|pachaas_percent. Aur *nariyal_paani, *double se bhi zyada.",
                                "इंस्टामार्ट पे माचा, चार सौ पचपन परसेंट ऊपर। प्रोटीन वाली चीज़ें, लगभग पचास परसेंट। और नारियल पानी, डबल से भी ज़्यादा।")]},
        {"id": "b4", "lines": [L("*Biryani badi hai, par wahan *bheed bhi badi hai. *Nayi_cheez chhoti hai, par wahan *jagah khaali hai.",
                                "बिरयानी बड़ी है, पर वहां भीड़ भी बड़ी है। नई चीज़ छोटी है, पर वहां जगह ख़ाली है।")]},
        {"id": "b5", "lines": [L("*2027|do_hazaar_sattaais mein kuch *bechna hai? Wo mat dekho, jo *bada hai. *Wo_dekho, jo *tezi_se badh raha hai.",
                                "दो हज़ार सत्ताईस में कुछ बेचना है? वो मत देखो, जो बड़ा है। वो देखो, जो तेज़ी से बढ़ रहा है।")]},
        {"id": "b6", "lines": [L("Ye us *dost ko bhejo, jo *naye_saal mein business shuru karne wala hai.", "ये उस दोस्त को भेजो, जो नए साल में बिज़नेस शुरू करने वाला है।"), FOLLOW]},
    ],
})

# ------------------------------------------------------------------ c04 why ₹999
R.append({
    "id": "c04", "slug": "nau-sau-ninyaanve", "no": "04",
    "data": {},
    "post": {
        "title": "₹999 hi kyun, ₹1,000 kyun nahi",
        "hook": "Daam ₹999. ₹1,000 kyun nahi? Kyunki ek rupaye mein aapka dimaag phisal jaata hai.",
        "example": False,
        "sources": ["Anderson & Simester (2003), Effects of $9 Price Endings on Retail Sales: three field experiments, demand went up in all three (Kellogg School of Management)"],
        "caption": "Daam ₹999. ₹1,000 kyun nahi? 🤔 Kyunki ek rupaye mein aapka dimaag phisal jaata hai.\n\n🧠 Dimaag number ko left se padhta hai. Pehle 9 dikha, toh laga ₹900 ke aas paas hai.\n\n🧪 America mein 3 test hue. Jis daam ke peeche 9 tha, uski demand teeno baar badhi.\n\nAap kya likho?\n✅ Sasta dikhna hai: aakhir mein 9 (₹499, ₹999)\n✅ Khaas dikhna hai: round number (₹5,000)\n✅ Dono mat milao, ek raasta chuno\n\n👇 Us dost ko bhejo jo ₹999 ko ₹900 bolta hai.\n\nSource: Anderson & Simester, 2003 (price ending in 9, teen field test).\n\n#MarketingTricks #OnlineBusiness #BusinessHindi #PricingStrategy #MeeshoSeller",
    },
    "scenes": [
        {"id": "b1", "lines": [L("Daam *₹999|nau_sau_ninyaanve. *₹1,000|ek_hazaar *kyun nahi? Kyunki *ek_rupaye mein, aapka *dimaag *phisal jaata hai.",
                                "दाम नौ सौ निन्यानवे। एक हज़ार क्यों नहीं? क्योंकि एक रुपये में, आपका दिमाग़ फिसल जाता है।")]},
        {"id": "b2", "lines": [L("Dimaag number ko *left se padhta hai. *Pehle *9|nau dikha, toh laga *₹900|nau_sau ke aas paas hai. *Hazaar laga hi nahi.",
                                "दिमाग़ नंबर को लेफ़्ट से पढ़ता है। पहले नौ दिखा, तो लगा नौ सौ के आस पास है। हज़ार लगा ही नहीं।")]},
        {"id": "b3", "lines": [L("America mein iske *teen test hue. Jis daam ke *peeche *9|nau tha, uski *demand *teeno_baar badhi.",
                                "अमेरिका में इसके तीन टेस्ट हुए। जिस दाम के पीछे नौ था, उसकी डिमांड तीनों बार बढ़ी।")]},
        {"id": "b4", "lines": [L("Par kai *mehenge brand *ulta karte hain. *Seedha *₹5,000|paanch_hazaar. Kyunki unhe *sasta dikhna hi nahi hai.",
                                "पर कई महंगे ब्रांड उल्टा करते हैं। सीधा पांच हज़ार। क्योंकि उन्हें सस्ता दिखना ही नहीं है।")]},
        {"id": "b5", "lines": [L("Toh aap kya *likho? *Sasta dikhna hai, toh aakhir mein *9|nau. *Khaas dikhna hai, toh seedha *round number.",
                                "तो आप क्या लिखो? सस्ता दिखना है, तो आख़िर में नौ। ख़ास दिखना है, तो सीधा राउंड नंबर।")]},
        {"id": "b6", "lines": [L("Ye us *dost ko bhejo, jo *₹999|nau_sau_ninyaanve ko *₹900|nau_sau bolta hai.", "ये उस दोस्त को भेजो, जो नौ सौ निन्यानवे को नौ सौ बोलता है।"), FOLLOW]},
    ],
})

# ------------------------------------------------------------------ c05 dark store
R.append({
    "id": "c05", "slug": "10-minute", "no": "05",
    "data": {},
    "post": {
        "title": "10 minute delivery kaise hoti hai",
        "hook": "Abhi order kiya. 10 minute mein ghar pe. Kaise?",
        "example": False,
        "sources": ["Dark stores in India usually serve a 2-3 km radius, no walk-in customers (Base.com India; IIM Bangalore paper on quick commerce)", "Order prepared in about 2 minutes inside the store (Blinkit rep., ITLN)", "Products that do not sell in 5-7 days often lose shelf space (Base.com India)"],
        "caption": "Abhi order kiya. 10 minute mein ghar pe. Kaise? 🛵\n\nAapke ghar ke paas ek chhupi hui dukaan hai. Naam hai dark store.\n▪️ Bahar board nahi, andar graahak nahi\n▪️ Order aate hi packing shuru\n▪️ Ghar zyadatar 2-3 km hi door\n▪️ Jo cheez roz nahi bikti, wo aksar rack se bahar\n\nApna saamaan wahan bechna hai?\n✅ Poori dukaan mat bhejo\n✅ Wo ek cheez bhejo jo log baar baar khareedte hain\n✅ Chhota pack, jaldi khatam hone wala\n\n👇 Us dost ko bhejo jo sab kuch 10 minute mein mangaata hai.\n\nSource: Base.com India, ITLN aur IIM Bangalore ka quick commerce paper.\n\n#QuickCommerce #OnlineBusiness #BusinessHindi #Blinkit #SmallBusinessIndia",
    },
    "scenes": [
        {"id": "b1", "lines": [L("Abhi *order kiya. *10_minute|das_minute mein ghar pe. *Kaise? Kyunki aapke *ghar ke paas, ek *chhupi_hui *dukaan hai.",
                                "अभी ऑर्डर किया। दस मिनट में घर पे। कैसे? क्योंकि आपके घर के पास, एक छुपी हुई दुकान है।")]},
        {"id": "b2", "lines": [L("Iska naam hai *dark_store. Bahar *board nahi. Andar koi *graahak nahi. Sirf *rack, aur saamaan *uthaate log.",
                                "इसका नाम है डार्क स्टोर। बाहर बोर्ड नहीं। अंदर कोई ग्राहक नहीं। सिर्फ़ रैक, और सामान उठाते लोग।")]},
        {"id": "b3", "lines": [L("Order aate hi *packing shuru. *Rider bahar taiyaar hai. Aur *ghar, zyadatar *2-3_km|do_teen_kilometre hi door.",
                                "ऑर्डर आते ही पैकिंग शुरू। राइडर बाहर तैयार है। और घर, ज़्यादातर दो तीन किलोमीटर ही दूर।")]},
        {"id": "b4", "lines": [L("Par wahan *jagah kam hai. Jo cheez *roz nahi bikti, wo aksar rack se *bahar ho jaati hai.",
                                "पर वहां जगह कम है। जो चीज़ रोज़ नहीं बिकती, वो अक्सर रैक से बाहर हो जाती है।")]},
        {"id": "b5", "lines": [L("Apna saamaan wahan *bechna hai? *Poori_dukaan mat bhejo. Wo *ek_cheez bhejo, jo log *baar_baar khareedte hain.",
                                "अपना सामान वहां बेचना है? पूरी दुकान मत भेजो। वो एक चीज़ भेजो, जो लोग बार बार ख़रीदते हैं।")]},
        {"id": "b6", "lines": [L("Ye us *dost ko bhejo, jo sab kuch *10_minute|das_minute mein mangaata hai.", "ये उस दोस्त को भेजो, जो सब कुछ दस मिनट में मंगाता है।"), FOLLOW]},
    ],
})

# ------------------------------------------------------------------ c06 free delivery line
R.append({
    "id": "c06", "slug": "free-delivery", "no": "06",
    "data": {"cart": 380, "line": 499, "extra": 150, "delivery": 40, "average": 400},
    "post": {
        "title": "Free delivery ₹499 pe hi kyun",
        "hook": "Cart mein ₹380. Free delivery ₹499 pe. Aur aapne ek cheez aur daal di.",
        "example": True,
        "sources": ["Example numbers. Free-delivery line kept a little above the average order is a common store practice"],
        "caption": "Cart mein ₹380. Free delivery ₹499 pe. Aur aapne ek cheez aur daal di. 🛒\n\n₹40 ki delivery bachaane ke liye ₹150 ka saamaan le liya. Dukaandaar khush: dabba ek, delivery ek, par bill bada.\n\nYe line aise hi nahi rakhi jaati:\n✅ Pehle dekho log average kitne ka lete hain (maan lo ₹400)\n✅ Free delivery ki line usse thodi upar rakho (₹499)\n✅ Bahut upar rakhi toh log cart chhod denge\n✅ Cart mein likho: \"bas ₹119 aur, free delivery\"\n\n👇 Us dost ko bhejo jo free delivery ke chakkar mein zyada kharch karta hai.\n\n(Example numbers hain.)\n\n#OnlineBusiness #MarketingTricks #ShopifyIndia #BusinessHindi #SmallBusinessIndia",
    },
    "scenes": [
        {"id": "b1", "lines": [L("Cart mein saamaan, *₹380|teen_sau_assi ka. *Free_delivery, *₹499|chaar_sau_ninyaanve pe. Aur aapne, *ek_cheez *aur daal di.",
                                "कार्ट में सामान, तीन सौ अस्सी का। फ़्री डिलीवरी, चार सौ निन्यानवे पे। और आपने, एक चीज़ और डाल दी।")]},
        {"id": "b2", "lines": [L("*₹40|chaalis_rupaye ki delivery *bachaane ke liye, *₹150|dedh_sau ka saamaan *le_liya.",
                                "चालीस रुपये की डिलीवरी बचाने के लिए, डेढ़ सौ का सामान ले लिया।")]},
        {"id": "b3", "lines": [L("*Dukaandaar khush. *Dabba ek, *delivery ek, par *bill *bada ho gaya.",
                                "दुकानदार ख़ुश। डब्बा एक, डिलीवरी एक, पर बिल बड़ा हो गया।")]},
        {"id": "b4", "lines": [L("Ye *line aise hi nahi rakhi jaati. Log *average|ausat *₹400|chaar_sau ka lete hain, toh line usse *thodi_upar. *Haath pahunch jaaye, bas utni.",
                                "ये लाइन ऐसे ही नहीं रखी जाती। लोग औसत चार सौ का लेते हैं, तो लाइन उससे थोड़ी ऊपर। हाथ पहुंच जाए, बस उतनी।")]},
        {"id": "b5", "lines": [L("Apni dukaan pe bhi *yahi karo. Line *bahut_upar rakhi, toh log *cart chhod ke *chale jaayenge.",
                                "अपनी दुकान पे भी यही करो। लाइन बहुत ऊपर रखी, तो लोग कार्ट छोड़ के चले जाएंगे।")]},
        {"id": "b6", "lines": [L("Ye us *dost ko bhejo, jo *free_delivery ke chakkar mein zyada kharch karta hai.", "ये उस दोस्त को भेजो, जो फ़्री डिलीवरी के चक्कर में ज़्यादा ख़र्च करता है।"), FOLLOW]},
    ],
})

# ------------------------------------------------------------------ c07 iceberg: sale vs profit
R.append({
    "id": "c07", "slug": "iceberg", "no": "07",
    "data": {"sale": 500000, "left": 20000, "costs": [
        {"label": "MAAL", "rs": 175000}, {"label": "DELIVERY", "rs": 55000}, {"label": "DABBA", "rs": 15000}, {"label": "WAPSI", "rs": 45000},
        {"label": "ADS", "rs": 125000}, {"label": "PADA HUA MAAL", "rs": 35000}, {"label": "AAPKI SALARY", "rs": 30000}]},
    "post": {
        "title": "₹5 lakh ki sale, haath mein kitna",
        "hook": "Mahine ki sale ₹5 lakh. Par paani ke neeche kya hai, wo kisi ne nahi dekha.",
        "example": True,
        "sources": ["Example numbers (maan lo)"],
        "caption": "Mahine ki sale ₹5 lakh. Sab bole wah. 👏 Par paani ke neeche kya hai, wo kisi ne nahi dekha. 🧊\n\nMaan lo:\n▪️ Maal: ₹1,75,000\n▪️ Ads: ₹1,25,000\n▪️ Delivery: ₹55,000\n▪️ Wapas aaye order: ₹45,000\n▪️ Godown mein pada maal: ₹35,000\n▪️ Aapki salary: ₹30,000\n▪️ Dabba: ₹15,000\n💰 Haath mein bacha: ₹20,000\n\nIs saal se:\n✅ Sale ka screenshot nahi, munafe ka hisaab\n✅ Har mahine ek hi sheet mein\n✅ Apni salary bhi kharche mein likho\n\n👇 Us dost ko bhejo jo sirf sale ka screenshot lagaata hai.\n\n(Example numbers hain.)\n\n#OnlineBusiness #BusinessHindi #ProfitVsSales #MeeshoSeller #SmallBusinessIndia",
    },
    "scenes": [
        {"id": "b1", "lines": [L("Mahine ki *sale, *₹5_lakh|paanch_lakh. Sab bole, *wah. Par *paani ke *neeche kya hai, wo kisi ne nahi dekha.",
                                "महीने की सेल, पांच लाख। सब बोले, वाह। पर पानी के नीचे क्या है, वो किसी ने नहीं देखा।")]},
        {"id": "b2", "lines": [L("Sabse pehle *maal ka paisa. Phir *delivery. Phir *dabba. Aur wo order, jo *wapas aa gaye.",
                                "सबसे पहले माल का पैसा। फिर डिलीवरी। फिर डब्बा। और वो ऑर्डर, जो वापस आ गए।")]},
        {"id": "b3", "lines": [L("Thoda *aur neeche chalo. *Ads ka bill. *Godown|godaam mein *pada maal. Aur aapki apni *salary, jo aapne kabhi *likhi hi nahi.",
                                "थोड़ा और नीचे चलो। ऐड्स का बिल। गोदाम में पड़ा माल। और आपकी अपनी सैलरी, जो आपने कभी लिखी ही नहीं।")]},
        {"id": "b4", "lines": [L("Maan lo sab *kaat diya. *Haath mein bacha, *₹20,000|bees_hazaar. *₹5_lakh|paanch_lakh ki sale, aur *₹20,000|bees_hazaar ki *kamaai.",
                                "मान लो सब काट दिया। हाथ में बचा, बीस हज़ार। पांच लाख की सेल, और बीस हज़ार की कमाई।")]},
        {"id": "b5", "lines": [L("Isliye sale ka *screenshot nahi, *munafe ka hisaab rakho. *Har_mahine. Ek hi *sheet mein.",
                                "इसलिए सेल का स्क्रीनशॉट नहीं, मुनाफ़े का हिसाब रखो। हर महीने। एक ही शीट में।")]},
        {"id": "b6", "lines": [L("Ye us *dost ko bhejo, jo sirf *sale ka *screenshot lagaata hai.", "ये उस दोस्त को भेजो, जो सिर्फ़ सेल का स्क्रीनशॉट लगाता है।"), FOLLOW]},
    ],
})

# ------------------------------------------------------------------ c08 one person + AI
R.append({
    "id": "c08", "slug": "ai-dukaan", "no": "08",
    "data": {},
    "post": {
        "title": "Wo so raha hai, dukaan chal rahi hai",
        "hook": "Raat ke do baje hain. Ye banda so raha hai. Aur iski dukaan chal rahi hai.",
        "example": False,
        "sources": ["What today's AI tools can do for a small shop: auto-replies on chat, photo background change, caption writing, daily sales summary (general product features, no numbers claimed)"],
        "caption": "Raat ke 2 baje. 🌙 Ye banda so raha hai. Aur iski dukaan chal rahi hai. Kaise? AI.\n\nAkele business chala rahe ho? AI se ye 3 kaam karwao:\n✅ Customer ke sawaal ka jawaab (size, daam, delivery)\n✅ Phone se kheenchi photo ka background, aur caption\n✅ Roz subah ka hisaab: kya bika, kya khatam hone wala hai\n\n⚠️ Ek baar khud zaroor padh lo. AI galti bhi karta hai.\n\nPar achha product banana, wo aapko hi karna hai. ❤️\n\n👇 Us dost ko bhejo jo saara kaam akele kar raha hai.\n\nSource: aaj ke AI tools ke aam features (chat reply, photo edit, caption, summary).\n\n#AIForBusiness #OnlineBusiness #BusinessHindi #WhatsAppBusiness #SmallBusinessIndia",
    },
    "scenes": [
        {"id": "b1", "lines": [L("Raat ke *do baje hain. Ye *banda *so raha hai. Aur iski *dukaan *chal rahi hai.",
                                "रात के दो बजे हैं। ये बंदा सो रहा है। और इसकी दुकान चल रही है।")]},
        {"id": "b2", "lines": [L("*Customer ne pucha, *large size hai kya? *AI|a_eye ne usi waqt *jawaab de diya. *Order aa gaya.",
                                "कस्टमर ने पूछा, लार्ज साइज़ है क्या? ए आई ने उसी वक़्त जवाब दे दिया। ऑर्डर आ गया।")]},
        {"id": "b3", "lines": [L("Product ki *photo phone se kheenchi thi. *AI|a_eye ne peeche ka *background badal diya. *Caption bhi likh diya.",
                                "प्रोडक्ट की फ़ोटो फ़ोन से खींची थी। ए आई ने पीछे का बैकग्राउंड बदल दिया। कैप्शन भी लिख दिया।")]},
        {"id": "b4", "lines": [L("Kal *kya_bika, kya *khatam hone wala hai, *subah tak poora *hisaab taiyaar.",
                                "कल क्या बिका, क्या ख़त्म होने वाला है, सुबह तक पूरा हिसाब तैयार।")]},
        {"id": "b5", "lines": [L("Par *ek kaam *AI|a_eye nahi karega. *Achha_product banana. Wo *aapko hi karna hai.",
                                "पर एक काम ए आई नहीं करेगा। अच्छा प्रोडक्ट बनाना। वो आपको ही करना है।")]},
        {"id": "b6", "lines": [L("Ye us *dost ko bhejo, jo saara kaam *akele kar raha hai.", "ये उस दोस्त को भेजो, जो सारा काम अकेले कर रहा है।"), FOLLOW]},
    ],
})

# ------------------------------------------------------------------ c09 seven steps down
R.append({
    "id": "c09", "slug": "7-seedhi", "no": "09",
    "data": {"steps": ["SALE KAM", "DISCOUNT", "AADAT", "MUNAFA GAYA", "ADS BAND", "MAAL KHATAM", "SHUTTER DOWN"]},
    "post": {
        "title": "Brand 7 seedhiyon mein khatam hota hai",
        "hook": "Ek brand 7 seedhiyon mein khatam hota hai. Aur teesri seedhi sabse khatarnaak hai.",
        "example": False,
        "sources": ["A common business pattern (constant discounting trains people to wait); no statistic claimed"],
        "caption": "Ek brand 7 seedhiyon mein khatam hota hai. 🪜 Teesri sabse khatarnaak hai.\n\n1️⃣ Sale thodi kam hui\n2️⃣ Bhaari discount laga diya\n3️⃣ Logon ko discount ki aadat pad gayi ⚠️\n4️⃣ Munafa gaya\n5️⃣ Ads band\n6️⃣ Maal khatam\n7️⃣ Shutter down\n\nBachna hai?\n✅ Tyohaar ki sale achhi hai, usse order badhte hain\n✅ Har hafte ki sale mat lagao\n✅ Daam giraane se pehle gift ya combo de ke dekho\n\n👇 Us dost ko bhejo jo har hafte sale lagaata hai.\n\nSource: aam business pattern hai, kisi survey ka number nahi.\n\n#OnlineBusiness #BusinessHindi #BrandBuilding #MeeshoSeller #SmallBusinessIndia",
    },
    "scenes": [
        {"id": "b1", "lines": [L("Ek brand *7|saat *seedhiyon mein *khatam hota hai. Aur *teesri seedhi, sabse *khatarnaak hai.",
                                "एक ब्रांड सात सीढ़ियों में ख़त्म होता है। और तीसरी सीढ़ी, सबसे ख़तरनाक है।")]},
        {"id": "b2", "lines": [L("*Pehli, sale thodi kam hui. *Doosri, bhaari *discount laga diya. Sale *wapas aa gayi. *Maza aa gaya.",
                                "पहली, सेल थोड़ी कम हुई। दूसरी, भारी डिस्काउंट लगा दिया। सेल वापस आ गई। मज़ा आ गया।")]},
        {"id": "b3", "lines": [L("*Teesri. Ab log *bina discount ke khareedte hi *nahi. Sab *agli sale ka *intezaar karte hain.",
                                "तीसरी। अब लोग बिना डिस्काउंट के ख़रीदते ही नहीं। सब अगली सेल का इंतज़ार करते हैं।")]},
        {"id": "b4", "lines": [L("*Chauthi, *munafa gaya. *Paanchvi, *ads band. *Chhathi, *maal khatam. *Saatvi, *shutter down.",
                                "चौथी, मुनाफ़ा गया। पांचवीं, ऐड्स बंद। छठी, माल ख़त्म। सातवीं, शटर डाउन।")]},
        {"id": "b5", "lines": [L("*Tyohaar ki sale achhi hai. *Har_hafte ki sale, *aadat ban jaati hai. Daam *giraane se pehle, ek *gift ya *combo de ke dekho.",
                                "त्योहार की सेल अच्छी है। हर हफ़्ते की सेल, आदत बन जाती है। दाम गिराने से पहले, एक गिफ़्ट या कॉम्बो दे के देखो।")]},
        {"id": "b6", "lines": [L("Ye us *dost ko bhejo, jo *har_hafte sale lagaata hai.", "ये उस दोस्त को भेजो, जो हर हफ़्ते सेल लगाता है।"), FOLLOW]},
    ],
})

# ------------------------------------------------------------------ c10 leaking bucket
R.append({
    "id": "c10", "slug": "balti", "no": "10",
    "data": {"new": 400, "old": 1},
    "post": {
        "title": "Naya graahak ₹400, purana ₹1",
        "hook": "Naya graahak laane mein ₹400. Purana wapas laane mein ₹1. Phir bhi sab naye ke peeche bhaagte hain.",
        "example": True,
        "sources": ["Example numbers (maan lo). A WhatsApp marketing message in India costs roughly ₹1"],
        "caption": "Naya graahak laane mein ₹400. Purana wapas laane mein ₹1. Phir bhi sab naye ke peeche bhaagte hain. 🪣\n\nYe aisi balti hai jisme upar se paani daal rahe ho, aur neeche se tapak raha hai.\n\nChhed band karo:\n✅ Order ke 20 din baad ek WhatsApp message: \"Khatam hone wala hai? Dobara bhej doon?\"\n✅ Birthday ya tyohaar pe purane graahak ko pehle batao\n✅ Naya product aaye, toh pehla mauka unhe do\n\n👇 Us dost ko bhejo jo sirf naye graahak ke peeche bhaagta hai.\n\n(Maan lo wale example numbers hain. Asli kharcha har business ka alag.)\n\n#OnlineBusiness #WhatsAppBusiness #CustomerRetention #BusinessHindi #SmallBusinessIndia",
    },
    "scenes": [
        {"id": "b1", "lines": [L("Maan lo, *naya graahak laane mein *₹400|chaar_sau lagte hain. *Purana wapas laane mein, *₹1|ek_rupaya. Phir bhi sab *naye ke peeche *bhaagte hain.",
                                "मान लो, नया ग्राहक लाने में चार सौ लगते हैं। पुराना वापस लाने में, एक रुपया। फिर भी सब नए के पीछे भागते हैं।")]},
        {"id": "b2", "lines": [L("Ye aisi *balti hai, jisme *upar se paani daal rahe ho. Aur *neeche se *tapak raha hai.",
                                "ये ऐसी बाल्टी है, जिसमें ऊपर से पानी डाल रहे हो। और नीचे से टपक रहा है।")]},
        {"id": "b3", "lines": [L("*Graahak ne *ek_baar khareeda. Phir na koi *message, na koi *yaad. Wo *doosri dukaan *chala gaya.",
                                "ग्राहक ने एक बार ख़रीदा। फिर ना कोई मैसेज, ना कोई याद। वो दूसरी दुकान चला गया।")]},
        {"id": "b4", "lines": [L("*Chhed band karna *aasaan hai. *20_din|bees_din baad, ek *WhatsApp message. *Khatam hone wala hai? *Dobara bhej doon?",
                                "छेद बंद करना आसान है। बीस दिन बाद, एक व्हाट्सऐप मैसेज। ख़त्म होने वाला है? दोबारा भेज दूं?")]},
        {"id": "b5", "lines": [L("Balti *apne_aap *bharne lagegi. Aur har *naye graahak ka paisa, sach mein *kaam aayega.",
                                "बाल्टी अपने आप भरने लगेगी। और हर नए ग्राहक का पैसा, सच में काम आएगा।")]},
        {"id": "b6", "lines": [L("Ye us *dost ko bhejo, jo sirf *naye graahak ke peeche bhaagta hai.", "ये उस दोस्त को भेजो, जो सिर्फ़ नए ग्राहक के पीछे भागता है।"), FOLLOW]},
    ],
})

# ------------------------------------------------------------------ c11 case study: Wakefit pays people to sleep
R.append({
    "id": "c11", "slug": "neend-ke-paise", "no": "11", "tag": "ASLI CASE STUDY", "brand": "Wakefit",
    "data": {"prize": 960000, "days": 60, "hours": 9, "forms": 200000, "picked": 10, "since": 2019, "sales_cr": 1489},
    "post": {
        "title": "Sirf neend ke ₹9.6 lakh",
        "hook": "Sirf neend lene ke, ₹9.6 lakh! Mumbai ki ek ladki ko, sach mein mile.",
        "example": False,
        "sources": [
            "Business Today, 9 Nov 2026: Jiniya Chatterjee of Mumbai won ₹9.6 lakh in Wakefit's fifth Sleep Internship, a 60-day contest of about nine hours of sleep a day; over 2 lakh applications; first four seasons since 2019 drew more than 10 lakh applications and paid 65 interns ₹1 lakh each",
            "BestMediaInfo, Nov 2026: season 5 had over 2 lakh applications for 10 spots; season 1 (launched Nov 2019) drew 1.7 lakh",
            "Wakefit Innovations FY26 results (Indian Startup News, 23 May 2026): revenue from operations ₹1,488.9 crore, up 16.9%",
        ],
        "caption": "Sirf neend lene ke ₹9.6 lakh! 😴💰 Mumbai ki ek ladki ko, November 2026 mein sach mein mile.\n\nPaisa diya Wakefit ne, jo gadde bechta hai:\n▪️ 60 din, roz lagbhag 9 ghante ki neend\n▪️ 2 lakh se zyada form, chune gaye 10 log\n▪️ 2019 se ab tak ye paanch baar hua\n▪️ Har baar khabar bani: Business Today, India Today, YourStory\n\nBrand ki pichhle saal ki sale: ₹1,489 crore (FY26).\n\nAap kya seekho?\n✅ Sirf \"hamara product best hai\" mat bolo\n✅ Product se judi ek mazedaar baat banao\n✅ Aisi, ki log khud apne dost ko bhejein\n\n👇 Us dost ko bhejo jo din bhar sota hai.\n\nSource: Business Today (9 Nov 2026), BestMediaInfo, Wakefit FY26 results. Ye paid post nahi hai.\n\n#BrandStory #MarketingHindi #BusinessHindi #D2CIndia #OnlineBusiness",
    },
    "scenes": [
        {"id": "b1", "lines": [L("Sirf *neend lene ke, *₹9.6_lakh|nau_lakh_saath_hazaar! *Mumbai ki ek ladki ko, *sach_mein mile.",
                                "सिर्फ़ नींद लेने के, नौ लाख साठ हज़ार! मुंबई की एक लड़की को, सच में मिले।")]},
        {"id": "b2", "lines": [L("*60_din|saath_din, roz *9_ghante|nau_ghante sona. *Form aaye, *2_lakh|do_lakh se zyada. *Chune gaye, sirf *10|das.",
                                "साठ दिन, रोज़ नौ घंटे सोना। फ़ॉर्म आए, दो लाख से ज़्यादा। चुने गए, सिर्फ़ दस।")]},
        {"id": "b3", "lines": [L("Paisa *kisne diya? *Wakefit|wake_fit ne. *Bechta kya hai? *Gadda! Aur ye *khabar, *akhbaaron ne khud chhaapi.",
                                "पैसा किसने दिया? वेकफ़िट ने। बेचता क्या है? गद्दा! और ये ख़बर, अख़बारों ने ख़ुद छापी।")]},
        {"id": "b4", "lines": [L("Ye *khel *2019|do_hazaar_unnees se chal raha hai. Aur *pichhle saal ki *sale? *₹1,489_crore|chaudah_sau_navasi_karod.",
                                "ये खेल दो हज़ार उन्नीस से चल रहा है। और पिछले साल की सेल? चौदह सौ नवासी करोड़।")]},
        {"id": "b5", "lines": [L("Aap bhi *product *mat chillao. Ek *mazedaar baat banao, jo log *khud *share karein.",
                                "आप भी प्रोडक्ट मत चिल्लाओ। एक मज़ेदार बात बनाओ, जो लोग ख़ुद शेयर करें।")]},
        {"id": "b6", "lines": [L("Ye us *dost ko bhejo, jo *din_bhar sota hai.", "ये उस दोस्त को भेजो, जो दिन भर सोता है।"), FOLLOW]},
    ],
})

# ------------------------------------------------------------------ c12 case study: boAt started with one cable
R.append({
    "id": "c12", "slug": "tooti-taar", "no": "12", "tag": "ASLI CASE STUDY", "brand": "boAt",
    "data": {"bends": 10000, "each": 1500000, "start": 3000000, "sales_cr": 2931},
    "post": {
        "title": "Ek tooti taar se bana boAt",
        "hook": "Aapke charger ki taar bhi yahin se tootti hai na? Do doston ne isi se karodon ka brand bana diya.",
        "example": False,
        "sources": [
            "boAt's own blog (boat-lifestyle.com, 'Co-founder Aman Gupta has plugged into a new zone'): first product was a tough charging cable and charger because cables broke near the connector and people taped them; life cycle of 10,000 bends; both founders put in ₹15 lakh each from savings; launched 2016",
            "Outlook Business and exchange4media, Aug 2026: boAt FY26 revenue from operations ₹2,931 crore, profit after tax ₹84.5 crore, up 38%",
        ],
        "caption": "Charger ki taar yahin se tootti hai na? 🔌 Isi baat se bana boAt.\n\nKahani:\n▪️ 2016: do doston ne bas ek mazboot charging taar banayi\n▪️ Company ke hisaab se 10,000 baar modne pe bhi chale\n▪️ Dono ne apni bachat se ₹15-₹15 lakh lagaye\n▪️ Phir earphone, speaker, smartwatch\n▪️ Pichhle saal (FY26) ki sale: ₹2,931 crore\n\nAap kya seekho?\n✅ Naya idea dhoondne mein saal mat lagao\n✅ Dekho log roz kis cheez se pareshaan hain\n✅ Pehle wahi ek cheez theek karo\n\n👇 Us dost ko bhejo jiska charger tape pe chal raha hai.\n\nSource: boAt ka apna blog, Outlook Business (Aug 2026). Ye paid post nahi hai.\n\n#BrandStory #BusinessHindi #StartupIndia #D2CIndia #OnlineBusiness",
    },
    "scenes": [
        {"id": "b1", "lines": [L("Aapke *charger ki *taar bhi, *yahin se *tootti hai na? *Do_doston ne *isi se, *karodon ka brand bana diya.",
                                "आपके चार्जर की तार भी, यहीं से टूटती है ना? दो दोस्तों ने इसी से, करोड़ों का ब्रांड बना दिया।")]},
        {"id": "b2", "lines": [L("*2016|do_hazaar_solah mein, unhone bas *ek_taar banayi. *Company ke hisaab se, *10,000_baar|das_hazaar_baar *modo, tab bhi *chale.",
                                "दो हज़ार सोलह में, उन्होंने बस एक तार बनाई। कंपनी के हिसाब से, दस हज़ार बार मोड़ो, तब भी चले।")]},
        {"id": "b3", "lines": [L("*Dono ne apni *bachat se lagaye, *₹15-₹15_lakh|pandrah_pandrah_lakh. Brand ka *naam? *boAt|bote.",
                                "दोनों ने अपनी बचत से लगाए, पंद्रह पंद्रह लाख। ब्रांड का नाम? बोट।")]},
        {"id": "b4", "lines": [L("Phir aaye *earphone, *speaker aur *ghadi. *Pichhle saal ki *sale, *₹2,931_crore|untees_sau_ikattees_karod.",
                                "फिर आए ईयरफ़ोन, स्पीकर और घड़ी। पिछले साल की सेल, उनतीस सौ इकतीस करोड़।")]},
        {"id": "b5", "lines": [L("Aap bhi *naya idea *mat dhoondo. *Dekho, log roz kis cheez se *pareshaan hain. *Wahi aapka *pehla_product hai.",
                                "आप भी नया आइडिया मत ढूंढो। देखो, लोग रोज़ किस चीज़ से परेशान हैं। वही आपका पहला प्रोडक्ट है।")]},
        {"id": "b6", "lines": [L("Ye us *dost ko bhejo, jiska *charger *tape pe chal raha hai.", "ये उस दोस्त को भेजो, जिसका चार्जर टेप पे चल रहा है।"), FOLLOW]},
    ],
})

COMMON = {
    "look": "cine", "format": "cine", "series": "brand-ka-raaz", "tag": "BRAND KA RAAZ",
    "voice": {"speaker": "aditya_hi_conversational", "model": "bulbul:v4-flash", "pace": 1.15, "lang": "hi-IN", "script": "all Devanagari"},
    "timing": {"gap": 0.12, "tail": 0.16, "endHold": 0.9, "lead": 0.06},
}

# seconds of silence kept after a line so the picture's punch can be seen
HOLD = {"c01": {"b1": .60, "b4": .20, "b5": .25}, "c02": {"b1": .35, "b4": .20, "b5": .40}, "c03": {"b1": .25, "b2": .25, "b5": .35}, "c04": {"b1": .35, "b3": .20, "b5": .25}, "c05": {"b1": .35, "b4": .25, "b5": .25},
        "c06": {"b1": .40, "b3": .20, "b5": .25}, "c07": {"b1": .25, "b4": .45, "b5": .20}, "c08": {"b1": .35, "b2": .25, "b5": .25}, "c09": {"b1": .25, "b3": .20, "b4": .55, "b5": .20}, "c10": {"b1": .25, "b3": .20, "b4": .65, "b5": .35},
        "c11": {"b1": .45, "b2": .30, "b3": .25, "b4": .70, "b5": .35}, "c12": {"b1": .30, "b2": .45, "b3": .60, "b4": .75, "b5": .35}}

if __name__ == "__main__":
    for r in R:
        d = os.path.join(ROOT, "src", "reels", r["id"])
        os.makedirs(d, exist_ok=True)
        for sc in r["scenes"]:
            if sc["id"] in HOLD.get(r["id"], {}): sc["hold"] = HOLD[r["id"]][sc["id"]]
        out = {**COMMON, **{k: v for k, v in r.items() if k != "scenes"}, "scenes": r["scenes"]}
        with open(os.path.join(d, "script.json"), "w") as f:
            json.dump(out, f, ensure_ascii=False, indent=1)
            f.write("\n")
        n = sum(len(l["voice"].split()) for s in r["scenes"] for l in s["lines"])
        print(r["id"], r["slug"], n, "words")
