import { p3Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';
const GEO_PDF = '/materials/nepal-parichaya-geography.pdf';
const GG_PDF = '/materials/good-governance-act-2064.pdf';
const LGOA_PDF = '/materials/local-government-operation-act-2074.pdf';
const PF_PDF = '/materials/public-procurement-fiscal-act.pdf';
const CORR_PDF = '/materials/corruption-prevention-act-2059.pdf';

export const PAPER_3_BATCH_F_QUESTIONS: WrittenQuestion[] = [
  p3Q({
    id: 'PSC-WR-3136',
    subject: 'Trade & Public Health Policy',
    marks: 5,
    sourceTitle: 'WTO TRIPS Agreement, LDC Transition & Pharmaceutical Policy',
    sourcePath: PF_PDF,
    en: {
      title: 'TRIPS Pharmaceutical Patent Transition After LDC Graduation: Safeguarding Affordable Generics in Nepal',
      question:
        'Following Nepal’s 2026 LDC graduation (and expiration of WTO TRIPS pharmaceutical patent waivers by 2033), domestic drug makers could lose automatic freedom to produce affordable generic versions of patented life-saving medicines. Propose legal and industrial preparedness.',
      introduction:
        'Graduating from Least Developed Country status must not price cancer, diabetes, and hepatitis drugs beyond ordinary Nepalese families’ reach.',
      sections: [
        [
          '1. Post-Waiver Patent Cliff Risks for Domestic Pharma',
          'Under the WTO TRIPS LDC pharmaceutical waiver, Nepali factories currently supply ~45% of domestic essential medicines via generic versions free of product-patent blocks. Once TRIPS compliance triggers, multinational evergreening patents risk choking cheap generic manufacturing and driving up National Health Insurance drug costs.',
        ],
        [
          '2. Embedding TRIPS Flexibilities Inside Patent Law Reform',
          'Amend Nepal’s obsolete 1965 Patent, Design and Trademark Act *before* transition closure to codify strict anti-evergreening criteria (India’s Section 3(d) benchmark), clear *Compulsory Licensing* triggers for public health emergencies, international exhaustion (*parallel imports*), and Bolar research exemptions allowing Nepali firms to prepare generics ahead of patent expiry.',
        ],
      ],
      conclusion:
        'Enacting rigorous TRIPS public-health flexibilities before 2033 protects both patient affordability and domestic WHO-GMP generic drug makers.',
    },
    ne: {
      title: 'LDC स्तरोन्नतिपछि TRIPS औषधि पेटेन्ट संक्रमण: सस्तो जेनेरिक औषधि पहुँच सुरक्षा',
      question:
        'नेपाल २०२६ मा अतिकम विकसित राष्ट्रबाट स्तरोन्नति भई २०३३ पछि WTO TRIPS औषधि पेटेन्ट छुट समाप्त हुँदा स्वदेशी औषधि उद्योगले सस्तो जेनेरिक औषधि उत्पादन गर्ने स्वतन्त्रता गुमाउने जोखिम छ । जनस्वास्थ्य र स्वदेशी उद्योग जोगाउने कानुनी र नीतिगत तयारी लेख्नुहोस् ।',
      introduction:
        'आर्थिक स्तरोन्नतिसँगै जीवनरक्षक क्यान्सर वा मधुमेहका औषधि बहुराष्ट्रिय पेटेन्ट एकाधिकारले महँगो बन्ने खतरा टार्न समयमै बौद्धिक सम्पत्ति कानुन सुधार्नुपर्दछ ।',
      sections: [
        [
          '१. पेटेन्ट छुट समाप्तिपछिको औषधि मूल्य र उद्योग जोखिम',
          'TRIPS छुटको आडमा स्वदेशी उद्योगले झन्डै ४५% अत्यावश्यक जेनेरिक औषधि सस्तोमा उत्पादन गर्दै आएका छन्; छुट हटेपछि अनावश्यक दोहोरो पेटेन्ट (Evergreening) ले स्वदेशी उत्पादन रोक्ने र स्वास्थ्य बिमाको औषधि खर्च ह्वात्तै बढाउने जोखिम रहन्छ ।',
        ],
        [
          '२. पेटेन्ट ऐनमा TRIPS लचकता (Flexibilities) समावेश गर्ने उपाय',
          '२०२२ सालको पुरानो पेटेन्ट ऐन तुरुन्त संशोधन गरी नक्कली र सामान्य हेरफेरमा पेटेन्ट नदिने कडा मापदण्ड (Anti-Evergreening), जनस्वास्थ्य सङ्कटमा अनिवार्य इजाजत (Compulsory Licensing), समानान्तर आयात र पेटेन्ट समाप्त हुनुअघि नै जेनेरिक तयारी गर्न मिल्ने Bolar छुट व्यवस्था समेटिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'TRIPS का जनस्वास्थ्यमैत्री लचकता कानुनमै सुनिश्चित गर्नाले सस्तो जेनेरिक औषधि पहुँच र स्वदेशी फार्मा उद्योग दुवै सुरक्षित रहन्छन् ।',
    },
    rubric: [
      ['Explained loss of TRIPS LDC pharmaceutical waiver threatening generic drug affordability.', 'TRIPS छुट समाप्ति र जेनेरिक औषधि मूल्यवृद्धि जोखिम स्पष्ट गरिएको ।'],
      ['Proposed updating the 1965 Patent Act with anti-evergreening, compulsory licensing, and Bolar rules.', 'नयाँ पेटेन्ट ऐनमा एन्टी–एभरग्रिनिङ र अनिवार्य इजाजत सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3137',
    subject: 'Fintech & Monetary Policy',
    marks: 5,
    sourceTitle: 'NRB Payment Systems & Cross-Border QR Interoperability',
    sourcePath: PF_PDF,
    en: {
      title: 'Cross-Border Digital Payments (NepalPay–UPI / Alipay QR): Boosting Tourism Receipts vs FX Leakage Controls',
      question:
        'Enabling Indian and Chinese visitors to scan Nepali merchant QR codes seamlessly via UPI and Alipay boosts formal tourism receipts—yet informal "pocket QR" bypasses using foreign accounts drain foreign exchange. Assess opportunities and regulatory guardrails.',
      introduction:
        'Seamless cross-border QR rails convert casual street spending of regional tourists directly into Nepal Rastra Bank’s formal foreign-exchange reserves.',
      sections: [
        [
          '1. Gains From Formal Interoperability vs Informal Foreign-Wallet Leakages',
          'Before official *Fonepay–NPCI/UPI* and *Alipay+* integration, foreign tourists relied on cash conversion hassles or paid hotels run by foreign operators directly through foreign WeChat/Paytm QR stickers—bypassing Nepal’s banking tax net and FX ledger completely.',
        ],
        [
          '2. Merchant Incentives, Tax Sync & Anti-Leakage Enforcement',
          'Eliminate punitive double merchant MDR fees on cross-border QR settlements so Pokhara/Thamel tea-shops and homestays adopt official Nepali QR displays eagerly; enforce NRB/IRD real-time bans against unauthorized foreign-settled QR stickers inside tourist resorts, and incentivize digital tourist payments with automated VAT refunds on handicraft exports.',
        ],
      ],
      conclusion:
        'Zero-hassle official QR interoperability combined with firm crackdowns on foreign-settled stickers maximizes captured tourism dollars.',
    },
    ne: {
      title: 'सीमापार डिजिटल भुक्तानी (UPI / Alipay QR): पर्यटन आम्दानी वृद्धि र विदेशी मुद्रा चुहावट नियन्त्रण',
      question:
        'भारतीय र चिनियाँ पर्यटकले नेपालका पसलमा UPI र Alipay बाट सोझै QR स्क्यान गरी तिर्न मिल्दा औपचारिक पर्यटन आय बढ्दछ तर कतिपय होटेलमा विदेशी खाताकै QR राखेर विदेशी मुद्रा उतै रोक्ने विकृति छ । अवसर र नियमन सन्तुलन लेख्नुहोस् ।',
      introduction:
        'अधिकृत सीमापार डिजिटल भुक्तानी प्रणालीले विदेशी पर्यटकको सानोभन्दा सानो खर्चलाई समेत सोझै नेपालको औपचारिक बैङ्किङ र कर प्रणालीमा भित्र्याउँछ ।',
      sections: [
        [
          '१. औपचारिक लाभ बनाम अनधिकृत विदेशी QR चुहावट',
          'आधिकारिक Fonepay–UPI/Alipay एकीकरणअघि नगद सटही झन्झट वा विदेशी सञ्चालित रिसोर्टमा विदेशी वालेटकै QR प्रयोग हुँदा नेपालको विदेशी मुद्रा सञ्चिति र कर दुवै गुम्ने गरेको थियो ।',
        ],
        [
          '२. सस्तो शुल्क प्रोत्साहन र अनधिकृत QR मा कडाइ',
          'साना व्यापारी र होमस्टेलाई सीमापार QR शुल्क सस्तो बनाइदिने, पर्यटकीय क्षेत्रमा अनधिकृत विदेशी खाताको QR प्रयोगमा राष्ट्र बैङ्क–राजस्वबाट कडा कारबाही गर्ने तथा हस्तकला खरिदमा पर्यटकलाई डिजिटल VAT फिर्ता सुविधा जोडिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सुलभ आधिकारिक QR सञ्जाल र अनधिकृत विदेशी वालेट नियन्त्रणले पर्यटनबाट प्राप्त हुने विदेशी मुद्रा सञ्चिति उच्च बनाउँछ ।',
    },
    rubric: [
      ['Contrasted formal UPI/Alipay FX capture against unauthorized foreign-settled resort QR stickers.', 'औपचारिक विदेशी मुद्रा प्राप्ति र अनधिकृत विदेशी QR चुहावट तुलना गरिएको ।'],
      ['Proposed low merchant MDR fees, tourist VAT refunds, and bans on unregistered foreign QRs.', 'सस्तो व्यापारी शुल्क, VAT फिर्ता र अवैध QR निषेध सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3138',
    subject: 'Investment Climate & Land Policy',
    marks: 5,
    sourceTitle: 'FITTA 2075, Lands Act Ceiling Exemptions & Industrial Environment',
    sourcePath: GG_PDF,
    en: {
      title: 'Reforming Nepal’s Foreign Investment Negative List & Land-Ceiling Hurdles in Agro-Industrial Estates',
      question:
        'While FITTA 2075 sought to welcome foreign capital, restrictive *Negative List* bans on primary agro-processing partnerships and rigid *Land Ceiling* (*Hadbandi*) caps stall export-scale orchards, tea estates, and manufacturing parks. Recommend balanced reforms.',
      introduction:
        'No serious global investor builds modern value-chain plantations or factories when obsolete land ceilings block collateral swaps or minimal farm scales.',
      sections: [
        [
          '1. Tension Between Smallholder Protection & Export Scale',
          'FITTA’s blanket prohibition on primary agricultural FDI shields marginal farmers from corporate land displacement yet cuts off global greenhouse, seed, and cold-chain know-how; simultaneously, cumbersome Cabinet approvals for *Hadbandi* ceiling exemptions under Lands Act 2021 trap genuine factories wanting expansion or bank loan collateral restructuring.',
        ],
        [
          '2. High-Tech Contract Agriculture Windows & Pre-Cleared Industrial Land Banks',
          'Open selective minority/joint-venture FDI in high-tech agro-processing, tissue-culture nurseries, and climate-controlled greenhouses *without allowing foreign farmland ownership* (leasing/contract-farming with Nepali cooperatives instead); replace ad-hoc Cabinet land-ceiling permissions with instant automatic exemptions inside designated Industrial Zones and SEZs.',
        ],
      ],
      conclusion:
        'Protecting Nepali land ownership through long-term lease/contract models while automating factory land-ceiling rules unlocks productive FDI safely.',
    },
    ne: {
      title: 'वैदेशिक लगानीको नकारात्मक सूची र कृषि–औद्योगिक क्षेत्रमा हदबन्दी (Land Ceiling) अवरोध सुधार',
      question:
        'FITTA २०७५ ले विदेशी लगानी भित्र्याउन खोजे पनि प्राथमिक कृषि निषेध सूची र जग्गा हदबन्दी स्वीकृतिको झन्झटले ठुलो परिमाणको निर्यातमुखी फलफूल, चिया र औद्योगिक पार्क विस्तार अड्किएको छ । किसान सुरक्षा र लगानी सन्तुलन उपाय लेख्नुहोस् ।',
      introduction:
        'साना किसानको जमिन गुम्ने डर र अर्कोतर्फ आधुनिक कृषि–उद्योग विस्तारको अभावबीच भाडा र करार खेतीको स्मार्ट कानुनी बाटो आवश्यक छ ।',
      sections: [
        [
          '१. किसान संरक्षण बनाम व्यावसायिक स्केलको द्वन्द्व',
          'प्राथमिक कृषिमा विदेशी लगानी पूर्ण बन्द हुँदा आधुनिक बीउ, ग्रिनहाउस र प्रशोधन प्रविधि नभित्रिने तथा भूमि ऐन २०२१ को हदबन्दी छुट पाउन मन्त्रिपरिषद् धाउनुपर्ने झन्झटले स्वदेशी–विदेशी उद्योगहरू पछि हट्ने गरेका छन् ।',
        ],
        [
          '२. जग्गा स्वामित्व नदिई करार कृषि र स्वचालित औद्योगिक भूमि बैंक',
          'विदेशीलाई जमिनको स्वामित्व नदिई नेपाली किसान समूहसँगको साझेदारी, दीर्घकालीन लिज वा उच्च–प्रविधि ग्रिनहाउस–प्रशोधनमा ससर्त लगानी खुला गर्ने तथा औद्योगिक क्षेत्र/SEZ भित्र हदबन्दी छुट स्वचालित गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'जमिन स्वामित्व नेपालीमै सुरक्षित राख्ने करार/लिज प्रविधि र स्वचालित औद्योगिक हदबन्दी छुटले उत्पादक लगानी भित्र्याउँछ ।',
    },
    rubric: [
      ['Balanced smallholder land protection against FDI technology gaps and Cabinet Hadbandi delays.', 'किसान जमिन संरक्षण र हदबन्दी/प्रविधि अवरोध सन्तुलन गरिएको ।'],
      ['Proposed cooperative contract-farming leases without foreign ownership plus automatic SEZ exemptions.', 'स्वामित्व नदिई करार/लिज साझेदारी र स्वचालित औद्योगिक हदबन्दी छुट सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3139',
    subject: 'Agricultural Supply Chains',
    marks: 5,
    sourceTitle: 'Agriculture Development Strategy (ADS) & Post-Harvest Loss Reduction',
    sourcePath: GEO_PDF,
    en: {
      title: 'Cold-Chain Logistics & Post-Harvest Vegetable/Fruit Loss Reduction Across Rural–Urban Market Corridors',
      question:
        'Up to 25%–35% of Nepal’s fresh vegetables, tomatoes, and citrus fruits spoil between farm-gates in Kavre, Palpa, or Mustang and Kalimati wholesale markets—while Nepal imports billions in Indian produce. Design practical cold-chain and market-yard reforms.',
      introduction:
        'Boosting crop yields achieves little when bruised produce rots in bamboo baskets (*Dokos*) atop bumpy hill trucks before reaching urban kitchens.',
      sections: [
        [
          '1. Why Farmers Dump Tomatoes While Cities Import Vegetables',
          'Lack of pre-cooling collection chambers at rural roadheads, reliance on non-ventilated gunny sacks instead of stackable plastic crates, broken wholesale cartel price-discovery at Kalimati, and uncoordinated harvest gluts collapse farm-gate prices overnight.',
        ],
        [
          '2. Hub-and-Spoke Solar Cooling, Plastic Crates & Regional Mandi Reform',
          'Establish solar-powered *zero-energy evaporative cooling* and mini-packhouses at municipal collection centers; subsidize standard reusable plastic crates eliminating 30% bruising transit loss; deploy refrigerated reefer vans along major highways (BP, Prithvi, Mid-Hill); and run electronic auction transparency across regional *Krishi Mandis* beyond Kathmandu.',
        ],
      ],
      conclusion:
        'Simple plastic-crate transitions and solar farm-gate pre-cooling double farmer margins faster than chemical input subsidies.',
    },
    ne: {
      title: 'ग्रामीण–सहरी कृषि बजार करिडोरमा कोल्ड–चेन लजिस्टिक्स र फसलपछिको तरकारी–फलफूल क्षति न्यूनीकरण',
      question:
        'काभ्रे, पाल्पा वा मुस्ताङका बारीबाट कालिमाटीजस्ता बजारसम्म आइपुग्दा २५%–३५% ताजा तरकारी र फलफूल सड्ने तर भारतबाट अर्बौँको तरकारी आयात हुने विरोधाभास अन्त्य गर्न कोल्ड–चेन र कृषि बजार सुधार प्रस्तुत गर्नुहोस् ।',
      introduction:
        'उत्पादन बढाएर मात्र पुग्दैन; बारीदेखि भान्सासम्म पुग्ने सुरक्षित ढुवानी र भण्डारण नभए किसानले सस्तोमा फसल सडकमा फ्याँक्नुपर्ने बाध्यता रहिरहन्छ ।',
      sections: [
        [
          '१. फसलपछिको उच्च क्षति र बजार बिचौलियाका कारण',
          'सङ्कलन केन्द्रमा प्रि–कुलिङ र ग्रेडिङ नहुनु, प्लास्टिक क्रेटको सट्टा बोरा र डोकोमा कोचेर ढुवानी गर्दा ३०% तरकारी कुहिनु तथा क्षेत्रीय थोक बजार अभावमा मूल्य सूचना पारदर्शी नहुनु मुख्य कमजोरी हुन् ।',
        ],
        [
          '२. सौर्य चिस्यान, प्लास्टिक क्रेट र क्षेत्रीय कृषि मन्डी सुधार',
          'ग्रामीण सडक–केन्द्रमा सौर्य प्रि–कुलिङ च्याम्बर र ग्रेड–प्याकेजिङ केन्द्र राख्ने, बोरा हटाई पुनःप्रयोग हुने प्लास्टिक क्रेट अनुदान दिने, प्रमुख राजमार्गमा रेफ्रिजेरेटेड भ्यान चलाउने र काठमाडौँबाहिर आधुनिक ई–लिलामी कृषि मन्डी विस्तार गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्लास्टिक क्रेट र ग्रामीण सौर्य प्रि–कुलिङ विस्तारले फसल क्षति घटाएर किसानको आम्दानी र स्वदेशी आपूर्ति तुरुन्तै बढाउँछ ।',
    },
    rubric: [
      ['Identified 25-35% post-harvest loss from sacks/bumpy transit, missing pre-cooling, and seasonal gluts.', 'बोरा ढुवानी, प्रि–कुलिङ अभाव र मूल्य अस्थिरता औँल्याइएको ।'],
      ['Proposed rural solar packhouses, plastic crates, reefer vans, and transparent regional mandis.', 'सौर्य प्याकहाउस, प्लास्टिक क्रेट र क्षेत्रीय कृषि मन्डी सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3140',
    subject: 'Agrarian Structural Reform',
    marks: 10,
    sourceTitle: 'Land Use Act 2076 & Cooperative Land Consolidation (*Chaklabandi*)',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Land Consolidation (*Chaklabandi*) & Cooperative Mechanization on Fragmented Hill Terraces',
      question:
        'Decades of generational inheritance splitting have reduced average Nepali farm holdings below 0.55 hectares scattered across multiple non-contiguous parcels—making irrigation, mini-tillers, and commercial horticulture uneconomic. Design voluntary *Chaklabandi* (land consolidation) incentives.',
      introduction:
        'Commercial agriculture cannot compete globally when families farm five handkerchief-sized terraces separated by hours of mountain walking.',
      sections: [
        [
          '1. Paralysis of Hyper-Fragmentation & Fallow Farmlands (*Banjo Jagga*)',
          'Multiple tiny plots prevent modern drip-irrigation layouts and scare off rural youth, leaving nearly 25%–30% of mid-hill arable land fallow (*Banjo*) while absentee urban owners cling to inheritance parcels solely for speculative capital appreciation.',
        ],
        [
          '2. Voluntary Land-Pooling Trusts, Tax Disincentives on Fallow Plots & Custom Hiring',
          'Empower municipalities under the Land Use Act 2076 to create **Local Land Banks**: pool small plots voluntarily into cooperative/corporate commercial blocks where owners receive guaranteed annual lease dividends plus revenue-shares without forfeiting legal title; waive registration/survey fees for mutual parcel-swapping (*Chaklabandi*); levy progressive municipal *fallow-land taxes* on idle prime farmland; and subsidize palika-shared *Custom Hiring Centers* (power tillers, mini-harvesters).',
        ],
      ],
      conclusion:
        'Title-preserving Land Banks paired with fallow-land taxes turn abandoned terraces into competitive commercial fruit and vegetable hubs.',
    },
    ne: {
      title: 'खण्डीकृत पहाडी कृषिभूमिमा चक्लाबन्दी (Land Consolidation) र सहकारी यान्त्रिकीकरण',
      question:
        'अंशबन्डाले औसत नेपाली कृषि जोत ०.५५ हेक्टरभन्दा सानो र छरिएका टुक्रे गह्रामा विभाजित हुँदा यान्त्रिकीकरण र सिँचाइ अलाभकारी बनी पहाडी जमिन बाँझो बन्दै गएको छ । स्वामित्व सुरक्षित राख्ने स्वैच्छिक चक्लाबन्दी मोडल प्रस्तुत गर्नुहोस् ।',
      introduction:
        'घन्टौँ टाढा छरिएका साना गह्रामा निर्वाहमुखी खेती सम्भव नहुँदा युवा पलायन र उर्वर जमिन बाँझो बस्ने समस्या गहिरिएको छ ।',
      sections: [
        [
          '१. अत्यधिक खण्डीकरण र बाँझो जमिन (Banjo Jagga) को चक्र',
          'टुक्रे गह्रामा थोपा सिँचाइ र ट्याक्टर नचल्नु तथा सहर पसेका जग्गाधनीले जग्गाको भाउ बढ्ने आसमा खेती नगरी ओगटिरहनाले २५%–३०% मध्यपहाडी खेतबारी बाँझो बसेका छन् ।',
        ],
        [
          '२. स्थानीय भूमि बैंक, स्वैच्छिक चक्लाबन्दी र बाँझो कर नीति',
          'भू–उपयोग ऐन २०७६ बमोजिम पालिकामा "स्थानीय भूमि बैंक" स्थापना गरी जग्गाधनीको लालपुर्जा स्वामित्व सुरक्षित राख्दै व्यावसायिक खेती समूहलाई दीर्घकालीन लिज/लाभांशमा एकीकृत गर्न दिने; जग्गा साटासाट चक्लाबन्दीमा रजिस्ट्रेसन दस्तुर शून्य गर्ने; खेतीयोग्य जमिन बाँझो राख्नेमा प्रगतिशील कर लगाउने र सामूहिक कृषि यन्त्र भाडा केन्द्र (Custom Hiring Center) चलाइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्वामित्व–सुरक्षित भूमि बैंक, कर प्रोत्साहन र साझा कृषि यान्त्रिकीकरणले बाँझो पहाडी जमिनमा व्यावसायिक हरियाली फर्काउँछ ।',
    },
    rubric: [
      ['Linked <0.55 ha parcel fragmentation and speculative holding to 25-30% Banjo fallow rates.', '०.५५ हेक्टरमुनिको खण्डीकरण र सट्टाबाजीले बाँझो जमिन बढाएको विश्लेषण गरिएको ।'],
      ['Proposed title-safe municipal Land Banks, zero-fee parcel swaps, fallow taxes, and custom hiring.', 'भूमि बैंक, निःशुल्क चक्लाबन्दी सट्टा, बाँझो कर र यन्त्र केन्द्र सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3141',
    subject: 'Agricultural Inputs & Industry',
    marks: 5,
    sourceTitle: 'National Fertilizer Supply Debates & Energy-Feedstock Economics',
    sourcePath: PF_PDF,
    en: {
      title: 'Domestic Urea Chemical Fertilizer Plant Feasibility vs Dedicated Long-Term G2G Buffer Import Architecture',
      question:
        'Every Ashadh planting season witnesses desperate farmer queues for DAP/Urea, prompting political promises of a massive domestic chemical fertilizer plant. Evaluate the gas vs hydro-electrolysis economics against streamlined G2G buffer stocking.',
      introduction:
        'Solving seasonal fertilizer starvation demands sober chemical-engineering math rather than unfunded populist mega-plant announcements.',
      sections: [
        [
          '1. Economic Reality Check on a Nepali Urea Plant',
          'Natural-gas steam-reforming urea plants dominate global prices ($300/ton), whereas Nepal lacks domestic natural gas; building a green-hydrogen electrolysis plant requires ~800–1,000 MW continuous cheap year-round power and > Rs. 150 arba capex yielding higher-cost fertilizer—leaving massive dry-winter power deficits today.',
        ],
        [
          '2. Pragmatic Dual Strategy: Instant G2G Buffers + Long-Term Green Blending',
          'In the immediate 5 years, end queues by signing 5-year sovereign **G2G Contracts** with India/Oman/Bangladesh backed by a mandatory 250,000-MT regional warehouse buffer stocked by Baisakh; convert paper subsidy coupons to digital QR farm quotas via Salt Trading & AICL; and only pilot smaller *organic/bio-NPK* and modular green-ammonia units once reservoir hydro secures winter power.',
        ],
      ],
      conclusion:
        'Pre-monsoon G2G buffer stocks and digital quota distribution solve farmer queues today while reservoir hydro matures for future green ammonia.',
    },
    ne: {
      title: 'स्वदेशी रासायनिक मल कारखानाको सम्भाव्यता बनाम दीर्घकालीन G2G बफर भण्डारण व्यवस्था',
      question:
        'प्रत्येक वर्ष धान रोप्ने बेला युरिया–डीएपी अभाव हुँदा स्वदेशी रासायनिक मल कारखाना खोल्ने चर्चा चल्ने गर्दछ । प्राकृतिक ग्यास अभाव र हिउँदे बिजुली सङ्कटको यथार्थमा स्वदेशी कारखानाको आर्थिक सम्भाव्यता र भरपर्दो G2G बफर भण्डारण तुलना गर्नुहोस् ।',
      introduction:
        'असारमा किसानलाई मल पुर्‍याउन लोकप्रिय नाराभन्दा ऊर्जा अर्थशास्त्र र व्यावहारिक आपूर्ति व्यवस्थापनको वस्तुपरक विश्लेषण आवश्यक छ ।',
      sections: [
        [
          '१. स्वदेशी युरिया कारखानाको प्राविधिक–आर्थिक यथार्थ',
          'विश्व बजारमा सस्तो प्राकृतिक ग्यासबाट मल बन्छ तर नेपालमा ग्यास छैन; बिजुलीबाट ग्रिन हाइड्रोजन मल कारखाना चलाउन ८००–१,००० मेगावाट बाह्रै महिना सस्तो बिजुली र रु. १.५ खर्बभन्दा बढी लगानी चाहिने हुँदा हिउँदमा बिजुली आयात गर्ने नेपालमा तत्काल उत्पादन महँगो पर्न जान्छ ।',
        ],
        [
          '२. तत्काल G2G बफर र दीर्घकालीन हरित ऊर्जा तयारी',
          'तत्कालका लागि भारत/ओमान/बङ्गलादेशसँग ५ वर्षे G2G सम्झौता गरी वैशाखमै प्रदेशस्तरीय गोदाममा २.५ लाख मेट्रिक टन बफर स्टक राख्ने, डिजिटल QR किसान कोटा लागू गर्ने र जलाशययुक्त बिजुली आत्मनिर्भर भएपछि मात्र चरणबद्ध ग्रिन एमोनिया र जैविक मल उद्योगमा जानुपर्दछ ।',
        ],
      ],
      conclusion:
        'वैशाखअगावै G2G बफर भण्डारण र पारदर्शी वितरणले तत्काल मल सङ्कट समाधान गर्दछ भने दीर्घकालमा जलाशय बिजुलीले हरित मलको ढोका खोल्छ ।',
    },
    rubric: [
      ['Assessed lack of domestic natural gas, winter power deficit, and green-ammonia capex barriers.', 'ग्यास अभाव, हिउँदे बिजुली कमी र उच्च लागत यथार्थ औँल्याइएको ।'],
      ['Advocated 5-year G2G pre-monsoon 250k-MT buffers plus digital farmer distribution.', '५ वर्षे G2G बफर भण्डारण र डिजिटल किसान कोटा सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3142',
    subject: 'Agro-Industry & Farmer Protection',
    marks: 5,
    sourceTitle: 'Cash Crop Value Chains & Industrial Cane Settlement Reforms',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Nepal’s Sugar & Sugarcane Farmer Crisis: Breaking Cartelized Delayed Mill Payments & Ethanol Diversification',
      question:
        'Terai sugarcane growers repeatedly protest in Kathmandu’s biting winter waiting years for dues from private sugar mills, driving domestic cane acreage down while sugar imports climb. Propose structural industry reforms.',
      introduction:
        'Leaving small Terai farmers unpaid for two harvest seasons kills domestic sugar production faster than international trade competition.',
      sections: [
        [
          '1. Causes of Chronic Sugarcane Arrears & Mill Losses',
          'Mills delay payments citing unsold inventories against cheaper smuggled Indian sugar, lack co-generation power/ethanol revenue streams, and face zero automatic penalty interest when holding farmers’ cane proceeds for years.',
        ],
        [
          '2. Escrow Bank Settlement, Ethanol Co-Product & Border Anti-Smuggling',
          'Mandate bank-escrowed **14-day Electronic Cane Payment Rules** linking mill sugar-stock collateral to automatic farmer credit settlement; incentivize mills with green-credit loans to diversify into **10% fuel-ethanol blending** and bagasse biomass electricity (like India’s turnaround); and seal border sugar smuggling while disbursing government MSP grants straight to farmers’ bank accounts.',
        ],
      ],
      conclusion:
        'Mandatory 14-day escrow settlement and ethanol fuel-blending diversification transform sick sugar mills into profitable Terai rural engines.',
    },
    ne: {
      title: 'नेपालको उखु किसान भुक्तानी सङ्कट: चिनी मिलको बक्यौता चक्र तोड्ने र इथानोल विविधीकरण',
      question:
        'तराईका उखु किसान वर्षौँ बक्यौता नपाएर काठमाडौँमा धर्ना बस्न बाध्य हुँदा स्वदेशी उखु खेती घट्दै र चिनी आयात बढ्दै गएको छ । १४ दिने भुक्तानी सुरक्षा र इथानोल विविधीकरणसहित संरचनागत सुधार लेख्नुहोस् ।',
      introduction:
        'किसानले उधारोमा उखु बेच्नुपर्ने र मिलले वर्षौँ पैसा रोकेर राख्ने अन्याय नहटाएसम्म स्वदेशी चिनी उद्योग आत्मनिर्भर हुन सक्दैन ।',
      sections: [
        [
          '१. उखु भुक्तानी ढिलाइ र मिल अस्वस्थताका कारण',
          'तस्करीको सस्तो चिनीसँग प्रतिस्पर्धा नहुनु, केवल चिनीमा मात्र निर्भर भई बगास बिजुली र इथानोल उत्पादन नगर्नु तथा ढिला भुक्तानीमा मिलमाथि स्वचालित ब्याज जरिवाना नलाग्नु मुख्य कारण हुन् ।',
        ],
        [
          '२. एस्क्रो भुक्तानी ग्यारेन्टी र पेट्रोलमा १०% इथानोल मिश्रण',
          'मिलको चिनी मौज्दात धितोमा बैङ्कमार्फत १४ दिनभित्र किसानको खातामा सिधै पैसा जाने एस्क्रो नियम र ढिलाइमा ब्याज जरिवाना लागू गर्ने; मिलहरूलाई पेट्रोलमा १०% इथानोल मिश्रण र को–जेनेरेसन बिजुली उत्पादनमा सहुलियत कर्जा दिई सीमा चिनी तस्करी रोकिनुपर्दछ ।',
        ],
      ],
      conclusion:
        '१४ दिने एस्क्रो भुक्तानी र इथानोल विविधीकरणले उखु किसानको आँसु पुछ्दै पेट्रोलियम आयातसमेत घटाउँछ ।',
    },
    rubric: [
      ['Linked missing payment penalties, border sugar smuggling, and single-product reliance to arrears.', 'भुक्तानी दण्ड अभाव, तस्करी र इथानोल विविधीकरण कमी औँल्याइएको ।'],
      ['Proposed 14-day bank escrow settlement, bagasse power, and 10% ethanol blending.', '१४ दिने एस्क्रो भुक्तानी र १०% इथानोल मिश्रण सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3143',
    subject: 'Rural Women & Niche Livelihoods',
    marks: 5,
    sourceTitle: 'Inclusive Micro-Enterprises & Climate-Resilient Rural Income',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Commercializing Aquaculture, Beekeeping & Silk Sericulture for Women-Led Rural Incomes',
      question:
        'Explain why low-land-footprint high-value enterprises like cold-water rainbow trout, Terai *pangas/carp* aquaculture, organic beekeeping (*Chiuri/Mustard* honey), and mulberry sericulture offer rapid income wins for Nepalese rural women and youth.',
      introduction:
        'Escaping rural poverty on tiny plots requires high-protein, high-value niche micro-enterprises requiring minimal acreage and steady cooperative aggregation.',
      sections: [
        [
          '1. Comparative Advantage & Current Bottlenecks',
          'Nepal’s clean snow-fed mid-hill streams suit premium rainbow trout, *Chiuri* and wild cliff flora yield rare medicinal honey, and pond fisheries thrive across Terai—yet adulterated fake honey tarnishes exports, hatcheries lack quality fingerlings, and fragmented producers miss EU pesticide-free certification.',
        ],
        [
          '2. Cluster Hatcheries, Lab Certification & Women Cooperative Aggregation',
          'Establish provincial trout/carp brood-stock hatcheries and cold-chain feed mills; accredit affordable public honey-purity/antibiotic-residue testing labs unlocking Gulf/European niche labels; and channel municipal zero-collateral seed grants specifically to women’s farmer producer collectives (*Mahila Krishi Sahakari*).',
        ],
      ],
      conclusion:
        'Certified purity labs and collective hatcheries turn small backyard ponds and hives into prosperous women-led rural exports.',
    },
    ne: {
      title: 'ग्रामीण महिला र युवा आयका लागि मत्स्यपालन, मौरीपालन र रेशमखेतीको व्यावसायीकरण',
      question:
        'थोरै जमिनमै उच्च प्रतिफल दिने रेन्बो ट्राउट र तराईको माछापालन, चिउरी–तोरीको जैविक मह तथा रेशमखेतीले ग्रामीण महिलाको आयस्तर कसरी उकास्न सक्दछ ? गुणस्तर परीक्षण र सहकारी सङ्कलन सुधारसहित लेख्नुहोस् ।',
      introduction:
        'साना घडेरी वा थोरै खेतबारी भएका ग्रामीण परिवारका लागि कम क्षेत्रफलमा उच्च मूल्य दिने मत्स्य र मौरी उद्यम द्रुत गरिबी निवारणको माध्यम हुन् ।',
      sections: [
        [
          '१. नेपालको तुलनात्मक लाभ र विद्यमान अवरोध',
          'मध्यपहाडी चिसो पानीमा ट्राउट माछा र वन–चिउरी क्षेत्रमा औषधीय गुणयुक्त महको अपार सम्भावना भए पनि शुद्ध माछाको भुरा अभाव, महमा चिनी मिसावट र अन्तर्राष्ट्रिय ल्याब प्रमाणीकरण कमीले निर्यात खुम्चिएको छ ।',
        ],
        [
          '२. ह्याचरी सुदृढीकरण, शुद्धता ल्याब र महिला सहकारी बजार',
          'प्रदेशस्तरमा गुणस्तरीय भुरा ह्याचरी र सस्तो दाना मिल विस्तार गर्ने, खाडी तथा युरोप निर्यातयोग्य मह र रेशमको एन्टिबायोटिक/शुद्धता परीक्षण प्रयोगशाला सस्तो बनाउने र महिला उत्पादक समूहलाई धितोरहित पालिका बीउ–पुँजी जोडिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्रमाणित शुद्धता प्रयोगशाला र महिला सहकारी सङ्कलन केन्द्रले सानो माछा–मौरी व्यवसायलाई निर्यातमुखी ग्रामीण समृद्धिमा बदल्दछ ।',
    },
    rubric: [
      ['Highlighted low-land suitability of trout, Terai fish, and Chiuri honey plus lab/adulteration gaps.', 'कम जमिन उपयुक्तता र भुरा/मिसावट/ल्याब अवरोध पहिचान गरिएको ।'],
      ['Proposed provincial hatcheries, residue-testing labs, and women-cooperative seed funding.', 'ह्याचरी, शुद्धता ल्याब र महिला सहकारी बीउ–पुँजी सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3144',
    subject: 'Livestock & Forestry Balance',
    marks: 5,
    sourceTitle: 'National Livestock Breeding Strategy & Forest Conservation',
    sourcePath: GEO_PDF,
    en: {
      title: 'Livestock Fodder Scarcity, Stall-Feeding Transition & Reducing Unmanaged Grazing Forest Degradation',
      question:
        'Open-forest grazing of low-yielding scrub cattle degrades steep hill soils and sparks stray-cattle road hazards in the Terai, while farmers struggle with winter fodder deficits. Propose an integrated stall-feeding, silage, and stray-cattle governance model.',
      introduction:
        'Modern dairy and meat competitiveness requires fewer, healthier high-yield animals nourished inside clean stalls rather than starving herds trampling forest regeneration.',
      sections: [
        [
          '1. Ecological & Economic Cost of Free-Range Scrub Herds',
          'Uncontrolled open grazing compacts fragile forest floors, prevents natural *Sal* and oak sapling regrowth, and leaves abandoned male calves roaming Terai highways—while dry-season straw-only diets keep Nepalese dairy yields under 5 liters/day.',
        ],
        [
          '2. Silage Banks, Fodder Agro-Forestry & Humane Municipal *Gau-Shalas*',
          'Incentivize year-round green forage (*Napier*, *Oat*, *Berseem*) and community **Silage/Hay-Bale Banks** utilizing surplus monsoon grass; scale sexed-semen AI technology reducing unwanted male calves; and partner municipalities with dairy co-ops to run productive *Gau-Shala* biogas/vermicompost sanctuaries funded by tiny livestock cess.',
        ],
      ],
      conclusion:
        'Combining sexed-semen AI, monsoon silage banks, and bio-gas *Gau-Shalas* lifts dairy farmer income while healing mountain forests.',
    },
    ne: {
      title: 'पशु आहारा अभाव, गोठे–पालन रूपान्तरण र अनियन्त्रित चरिचरनबाट हुने वन विनाश नियन्त्रण',
      question:
        'जङ्गलमा छाडा चरिचरन र तराईका सडकमा छाडा चौपाया समस्या बढिरहँदा किसानले हिउँदे हरियो घाँस अभावमा कम दुध उत्पादन भोगिरहेका छन् । गोठे–पालन, साइलेज र छाडा पशु व्यवस्थापनको एकीकृत उपाय लेख्नुहोस् ।',
      introduction:
        'कम उत्पादनशील धेरै पशु जङ्गलमा छाड्नुभन्दा उन्नत नश्ल र पोषिलो गोठे–आहारा प्रणाली अपनाउँदा वन संरक्षण र किसानको मुनाफा दुवै बढ्दछ ।',
      sections: [
        [
          '१. खुला चरिचरन र छाडा चौपायाको दोहोरो सङ्कट',
          'अनियन्त्रित चरिचरनले साना बिरुवा नष्ट भई भूक्षय बढाउँछ भने हिउँदमा पराल मात्र खुवाउँदा दुध लागत महँगो पर्छ; साथसाथै बाच्छा छाडिदिँदा राजमार्ग दुर्घटना र बाली विनाश बढेको छ ।',
        ],
        [
          '२. साइलेज बैंक, सेक्स्ड सिमेन प्रविधि र बायोग्यास गौशाला',
          'वर्षे घाँस जोगाउने सामुदायिक "साइलेज/हे बैंक" र डालेघाँस कृषि–वन विस्तार गर्ने, बाच्छा जन्म घटाउने "सेक्स्ड सिमेन" कृत्रिम गर्भाधान सुलभ बनाउने र पालिका–सहकारी साझेदारीमा गोबर ग्यास तथा प्राङ्गारिक मल उत्पादन गर्ने आत्मनिर्भर गौशाला सञ्चालन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सेक्स्ड सिमेन प्रविधि, हरियो साइलेज बैंक र उत्पादक गौशाला मोडलले वन, राजमार्ग र डेरी अर्थतन्त्र एकैपटक सुधार्दछ ।',
    },
    rubric: [
      ['Linked unmanaged scrub grazing to sapling loss, low milk yields, and Terai stray hazards.', 'चरिचरन वन क्षति, न्यून दुध उत्पादन र छाडा चौपाया समस्या जोडिएको ।'],
      ['Recommended monsoon silage banks, sexed-semen AI, and biogas/compost Gau-Shalas.', 'साइलेज बैंक, सेक्स्ड सिमेन र बायोग्यास गौशाला सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3145',
    subject: 'Transport & Inland Waterways',
    marks: 5,
    sourceTitle: 'Nepal–India Inland Waterway Transit Protocol & Hydrology',
    sourcePath: GEO_PDF,
    en: {
      title: 'Riverine Inland Waterways (Koshi & Narayani–Ganga Corridors): Engineering Limits vs Bulk Freight Promise',
      question:
        'Since adding Narayani (Gandaki) and Koshi terminals to the Nepal–India Transit Treaty, inland waterways have been hailed as Nepal’s gateway to the sea. Assess seasonal hydrological realities against niche bulk-cargo viability.',
      introduction:
        'Treating Himalayan rivers casually like calm European canals leads to costly illusions—yet seasonal river barges near border barrages offer real niche freight savings.',
      sections: [
        [
          '1. Himalayan River Engineering & Ecological Constraints',
          'Upstream of Bhimnagar and Triveni barrages, steep boulder gradients, violent monsoon floods, massive sediment load, and near-trickle winter flows prevent year-round heavy 1,500-ton barges; reckless dredging also threatens endangered *Gharial* crocodiles and *Gangetic Dolphins*.',
        ],
        [
          '2. Pragmatic Border-Barge Integration Near India’s NW-1',
          'Concentrate infrastructure practically at low-gradient border-adjacent terminals (Triveni/Narayani and Hanuman Nagar/Koshi linking via Kalughat/Sahibganj to India’s National Waterway-1 toward Haldia port) for seasonal *bulk low-value cargo* (cement clinker, coal, stone, fertilizer)—complementing rather than replacing efficient electric cross-border freight rail.',
        ],
      ],
      conclusion:
        'Focusing strictly on border-barrage barge interchanges for heavy bulk cargo avoids mountain-river engineering delusions while cutting Indian transit bills.',
    },
    ne: {
      title: 'नदी जलमार्ग (कोशी र नारायणी–गङ्गा करिडोर): भौगोलिक सीमा बनाम थोक ढुवानी सम्भावना',
      question:
        'नेपाल–भारत पारवहन सन्धिमा कोशी र नारायणी जलमार्ग समेटिएपछि समुद्रसँग सिधा जलसम्पर्कको चर्चा चलेको छ । हिमाली नदीको मौसमी बहाव र पर्यावरणीय सीमाबीच थोक मालसामान ढुवानीको व्यावहारिक सम्भावना मूल्याङ्कन गर्नुहोस् ।',
      introduction:
        'भिरालो हिमाली नदीमा युरोपेली समथर नहरको कल्पनाभन्दा सीमावर्ती ब्यारेज–तल्लो तटीय जलमार्गको यथार्थपरक उपयोगिता जाँच्नुपर्दछ ।',
      sections: [
        [
          '१. हिमाली नदीको प्राविधिक र पर्यावरणीय सीमा',
          'त्रिवेणी र भीमनगर ब्यारेजमाथिको तीव्र भिरालो, वर्षे भेल र थिग्रेनी तथा हिउँदे न्यून बहावले बाह्रै महिना ठुला मालवाहक जहाज चल्न कठिन हुन्छ; जथाभाबी ड्रेजिङले घडियाल गोही र डल्फिनजस्ता दुर्लभ जलचरलाई जोखिम पार्दछ ।',
        ],
        [
          '२. सीमावर्ती बार्ज टर्मिनल र भारी थोक कार्गो प्राथमिकता',
          'पहाडभित्र होइन, सीमावर्ती समथर बिन्दु (त्रिवेणी र हनुमाननगर) बाट भारतको कालुघाट/साहिबगन्ज हुँदै हल्दिया बन्दरगाह जोडिने मार्गमा सिमेन्ट क्लिङ्कर, कोइला र मलजस्ता भारी थोक कार्गोमा मौसमी जलमार्ग प्रयोग गरी विद्युतीय रेलमार्गको पूरक बनाइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सीमावर्ती तल्लो तटमा भारी थोक कार्गोका लागि जलमार्ग उपयोग गर्नाले अनावश्यक पहाडी संरचना खर्चबिनै पारवहन लागत घट्दछ ।',
    },
    rubric: [
      ['Identified steep gradients, siltation, winter low-flows, and Gharial/Dolphin risks.', 'भिरालो, हिउँदे न्यून बहाव, थिग्रेनी र जलचर जोखिम पहिचान गरिएको ।'],
      ['Targeted seasonal bulk cargo at border barge links connecting to India NW-1 alongside rail.', 'सीमावर्ती टर्मिनलबाट थोक कार्गो र रेल पूरकता सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3146',
    subject: 'Aviation & Connectivity Diplomacy',
    marks: 10,
    sourceTitle: 'Nepal Civil Aviation Policy & Bilateral Air Services Agreements',
    sourcePath: GEO_PDF,
    en: {
      title: 'Nepal’s Air-Entry Route Bottleneck (Mahendranagar/Janakpur/Bhairahawa) & Aviation Bilateral Diplomacy With India',
      question:
        'Nepal spent over Rs. 75 arba building Gautam Buddha (Bhairahawa) and Pokhara International Airports—yet both struggle for international flights partly because all incoming jets must enter through the sole *Simara* corridor, wasting 15–20 minutes fuel per flight. Analyze technical and diplomatic solutions.',
      introduction:
        'World-class runways turn into stranded white elephants without high-altitude cross-border air-entry corridors, ILS instrument approvals, and smart bilateral reciprocity.',
      sections: [
        [
          '1. Technical & Diplomatic Deadlock Over Air-Entry Points',
          'While outgoing aircraft exit Nepal toward multiple western/eastern Indian corridors, India restricts incoming commercial jets exclusively to the eastern *Simara* entry point—forcing Middle East/European flights bound for Bhairahawa to fly all the way east past Bhairahawa to Simara and double back. Additional hurdles include restricted **ILS (Instrument Landing System)** cross-border airspace overshoot around Bhairahawa and Indian defense sensitivity over Himalayan air corridors.',
        ],
        [
          '2. Multi-Pronged Diplomatic & Commercial Turnaround Strategy',
          'Negotiate phased bilateral aviation packages with New Delhi linking India-bound fifth-freedom/regional frequency expansions with opening **Mahendranagar (L889 high-altitude > 30,000 ft)** and **Janakpur/Biratnagar** bidirectional entry routes avoiding sensitive border defense bases via high-altitude overflight; authorize *RNP-AR satellite-guided approaches* reducing cross-border ILS friction; and offer competitive ATF jet-fuel parity plus subsidized labor-departure terminal packages at Bhairahawa and Pokhara.',
        ],
      ],
      conclusion:
        'Pairing high-altitude (>30,000 ft) route proposals and RNP-AR satellite approaches with competitive ATF pricing unlocks Pokhara and Bhairahawa sustainably.',
    },
    ne: {
      title: 'हवाई प्रवेश मार्ग अवरोध (महेन्द्रनगर/जनकपुर/भैरहवा) र भारतसँग उड्डयन कूटनीति',
      question:
        'रु. ७५ अर्बभन्दा बढी लागतमा भैरहवा र पोखरा अन्तर्राष्ट्रिय विमानस्थल बने पनि सबै अन्तर्राष्ट्रिय जहाज एउटै "सिमरा" बिन्दुबाट मात्र पस्नुपर्ने बाध्यता र ILS अवरोधले व्यावसायिक उडान प्रभावित भएका छन् । प्राविधिक र कूटनीतिक निकास विश्लेषण गर्नुहोस् ।',
      introduction:
        'विमानस्थलको धावनमार्ग मात्र बनेर पुग्दैन; छोटो र सुरक्षित अन्तर्राष्ट्रिय हवाई प्रवेश बिन्दु (Air Entry Route) तथा प्रतिस्पर्धी इन्धन दरबिना एयरलाइन्स आकर्षित हुँदैनन् ।',
      sections: [
        [
          '१. एकमात्र सिमरा प्रवेश बिन्दु र कूटनीतिक–प्राविधिक गाँठो',
          'नेपालबाट बाहिरिने बहु–मार्ग खुले पनि भित्रिने जेट विमान सिमराबाटै पस्नुपर्दा पश्चिमबाट आउने जहाजले भैरहवा नाघेर सिमरा पुगी फर्किँदा १५–२० मिनेट अतिरिक्त इन्धन खर्चनुपर्दछ; भैरहवाको ILS अवतरण र भारतीय सुरक्षा संवेदनशीलताले उच्च–उचाइ पश्चिम प्रवेश मार्ग अड्किएको छ ।',
        ],
        [
          '२. कूटनीतिक प्याकेज, भू–उपग्रह प्रविधि (RNP-AR) र व्यावसायिक प्रोत्साहन',
          'भारतसँग क्षेत्रीय उडान आवृत्ति सहकार्यसँगै भारतीय रक्षा आधार क्षेत्र छल्ने गरी ३०,००० फिटमाथिको **महेन्द्रनगर (L889)** र **जनकपुर/विराटनगर** दुईतर्फी हवाई प्रवेश मार्ग वार्ता गर्ने; सीमा नछुने **RNP-AR उपग्रह अवतरण प्रविधि** सक्रिय पार्ने तथा भैरहवा–पोखरामा सस्तो हवाई इन्धन (ATF) र श्रम–यात्रु प्याकेज दिइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'उच्च–उचाइ हवाई मार्गको कूटनीतिक सहमति, RNP-AR अवतरण र सस्तो इन्धन नीतिले भैरहवा तथा पोखरा विमानस्थललाई गतिशील बनाउँछ ।',
    },
    rubric: [
      ['Explained Simara-only entry detour, cross-border ILS hurdles, and defense sensitivities.', 'सिमरा एकल मार्ग घुमाउरो, ILS र भारतीय सुरक्षा संवेदनशीलता स्पष्ट गरिएको ।'],
      ['Proposed >30,000ft Mahendranagar/Janakpur negotiations, RNP-AR approaches, and ATF fuel cuts.', 'उच्च–उचाइ प्रवेश वार्ता, RNP-AR प्रविधि र इन्धन सहुलियत सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3147',
    subject: 'Clean Construction & Air Quality',
    marks: 5,
    sourceTitle: 'Urban Air Pollution Mitigation & Sustainable Building Materials',
    sourcePath: GG_PDF,
    en: {
      title: 'Brick Kiln Modernization (Zig-Zag & Hollow-Brick Transition) & Alternative Low-Carbon Construction Materials',
      question:
        'Traditional coal-burning brick kilns surrounding Kathmandu Valley, Pokhara, and Terai towns drive massive winter *PM2.5* spikes, topsoil depletion, and bonded seasonal child labor. Chart a low-carbon construction material transition.',
      introduction:
        'Rebuilding cities should never choke schoolchildren with toxic kiln smoke or strip away Nepal’s fertile paddy topsoil layer.',
      sections: [
        [
          '1. Environmental & Social Toll of Obsolete Brick Kilns',
          'Even after 2015 Zig-Zag retrofits reduced emissions marginally, hundreds of inefficient Fixed-Chimney kilns burn imported dirty coal, excavate precious alluvial clay farms, and hide migrant family child labor.',
        ],
        [
          '2. Green Procurement, AAC/Hollow Blocks & CSEB Mandates',
          'Mandate at least 30% **hollow concrete bricks, AAC (Autoclaved Aerated Concrete) blocks, or Compressed Stabilized Earth Blocks (CSEB)** in all government school and municipal building contracts (*Green Public Procurement*); enforce continuous real-time stack sensors on surviving kilns with automatic operating-license suspension for non-Zig-Zag emitters; and phase in fly-ash/bamboo-composite seismic panels.',
        ],
      ],
      conclusion:
        'Using public building tenders to anchor AAC/hollow-brick demand cleans winter skies while preserving Nepal’s food-producing soil.',
    },
    ne: {
      title: 'इँटाभट्टा आधुनिकीकरण (जिग–ज्याग/खोक्रो इँटा) र न्यून–कार्बन वैकल्पिक निर्माण सामग्री प्रवर्द्धन',
      question:
        'काठमाडौँ उपत्यका र तराईका परम्परागत कोइला इँटाभट्टाले हिउँदे PM2.5 वायु प्रदूषण, उर्वर माटो विनाश र मौसमी बालश्रम निम्त्याइरहेका छन् । न्यून–कार्बन वैकल्पिक निर्माण सामग्रीतर्फ रूपान्तरण गर्ने नीति लेख्नुहोस् ।',
      introduction:
        'सहर बनाउने नाममा बालबालिकाको फोक्सो धुवाँले भर्ने र धान फल्ने उर्वरा सतही माटो काटेर इँटा पोल्ने प्रविधि अब विस्थापित हुनुपर्दछ ।',
      sections: [
        [
          '१. परम्परागत इँटाभट्टाको वातावरणीय र सामाजिक मूल्य',
          'आयातित कोइला पोल्दा निस्कने कालो धुवाँ र माटो खन्दा हुने कृषि क्षतिसँगै कतिपय भट्टामा कमसल कार्यसुरक्षा र बालश्रमसमेत लुकेको पाइन्छ ।',
        ],
        [
          '२. हरित सार्वजनिक खरिद र AAC/होलो ब्लक अनिवार्यता',
          'सबै सरकारी विद्यालय र पालिका भवनमा कम्तीमा ३०% **खोक्रो (Hollow) इँटा, AAC ब्लक वा कम्प्रेस्ड माटो ब्लक (CSEB)** अनिवार्य गर्ने; पुराना भट्टामा रियल–टाइम धुवाँ सेन्सर जोडी जिग–ज्याग मापदण्ड नमान्नेको इजाजत खारेज गर्ने र फ्लाई–एस तथा बाँस–कम्पोजिट प्यानललाई कर सहुलियत दिइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सरकारी भवन खरिदमा AAC र होलो ब्लक अनिवार्यताले हिउँदे वायु प्रदूषण घटाउँदै कृषि योग्य माटो जोगाउँछ ।',
    },
    rubric: [
      ['Linked legacy coal brick kilns to winter PM2.5 air toxicity, clay soil loss, and labor abuses.', 'कोइला भट्टाको वायु प्रदूषण, माटो क्षति र श्रम समस्या पहिचान गरिएको ।'],
      ['Mandated AAC/hollow-block public procurement floors and strict stack emissions sensing.', 'सरकारी भवनमा AAC/होलो ब्लक कोटा र धुवाँ सेन्सर सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3148',
    subject: 'Mineral & Extractive Governance',
    marks: 5,
    sourceTitle: 'Mines and Minerals Act 2042 & Domestic Resource Extraction',
    sourcePath: GEO_PDF,
    en: {
      title: 'Sustainable Mineral Policy: Auditing Nepal’s Limestone Quarries, Iron Ore (Dhaubadi) & Gemstone Value Chains',
      question:
        'While Nepal imports billions in steel billets, petroleum, and polished jewelry, domestic limestone hills crumble under poorly monitored quarrying while Dhaubadi iron ore and Himalayan tourmaline/aquamarine gemstones remain stuck in limbo. Propose balanced mineral governance.',
      introduction:
        'Responsible geology turns finite mountain minerals into durable industrial jobs without scarring watersheds or gifting raw crystals to foreign smugglers.',
      sections: [
        [
          '1. Extraction Gaps Across Bulk Limestone, Iron & Precious Stones',
          'Cement limestone quarries blast fragile Mahabharat slopes without enforcing progressive *mine-closure reforestation bonds*; Dhaubadi Iron Company delays commercial sponge-iron viability; and precious *tourmaline, kyanite, and quartz* from Sankhuwasabha/Jajarkot leave Nepal illegally as cheap unpolished rough pebbles.',
        ],
        [
          '2. Value-Added Lapidary Hubs, Reclamation Bonds & Competitive Tenders',
          'Ban raw unprocessed semi-precious crystal exports while building certified domestic *lapidary cutting-polishing centers* in Kathmandu/Surkhet/Dhankuta; lock mandatory **Escrowed Mine-Reclamation Bonds** before granting limestone leases; and bring private technical steel consortia via transparent PPP into Dhaubadi commercial processing.',
        ],
      ],
      conclusion:
        'Upfront mine-reclamation bonds and domestic gemstone polishing centers convert geological wealth into high-skill clean export value.',
    },
    ne: {
      title: 'दिगो खनिज नीति: चुनढुङ्गा खानी अनुगमन, धौवादी फलाम र बहुमूल्य रत्न–पत्थर प्रशोधन मूल्य–शृङ्खला',
      question:
        'चुनढुङ्गा खानीले महाभारत पहाड र जलस्रोत जोखिममा पारिरहेको, धौवादी फलाम खानी व्यावसायिक हुन नसकेको र संखुवासभा–जाजरकोटका टुरमालिन/काइनाइट रत्न कच्चै अवैध निर्यात भइरहेको अवस्थामा सन्तुलित खनिज नीति प्रस्ताव गर्नुहोस् ।',
      introduction:
        'वैज्ञानिक खनिज उत्खननले वातावरण नबिगारी र कच्चा पत्थर सस्तोमा नपठाई स्वदेशमै रोजगारी र आयात प्रतिस्थापन गर्नुपर्दछ ।',
      sections: [
        [
          '१. चुनढुङ्गा, फलाम र रत्न क्षेत्रका कमजोरी',
          'चुनढुङ्गा खानीमा उत्खननपछिको वृक्षरोपण र ढल व्यवस्थापन नहुनु, धौवादी फलाम लामो समय परीक्षणमै अल्झिनु र पहाडी रत्न–पत्थर कटाइ–पालिसबिनै कच्चा ढुङ्गाका रूपमा बाहिरिनु मुख्य घाटा हुन् ।',
        ],
        [
          '२. खानी पुनर्स्थापना धरौटी, PPP र स्वदेशी रत्न प्रशोधन केन्द्र',
          'चुनढुङ्गा लाइसेन्सअघि नै हरियाली पुनर्स्थापना एस्क्रो धरौटी अनिवार्य राख्ने, धौवादी फलाममा व्यावसायिक निजी स्टिल कन्सोर्टियमसँग पारदर्शी PPP गर्ने र कच्चा रत्न निर्यात रोकी स्वदेशमै कटाइ–पालिस (Lapidary) र प्रमाणीकरण केन्द्र स्थापना गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'खानी पुनर्स्थापना धरौटी र स्वदेशी रत्न प्रशोधन केन्द्रले खनिज सम्पदाबाट दिगो औद्योगिक र निर्यात लाभ सुनिश्चित गर्दछ ।',
    },
    rubric: [
      ['Covered Mahabharat limestone runoff, Dhaubadi delays, and raw rough-gemstone leakage.', 'चुनढुङ्गा क्षति, धौवादी ढिलाइ र कच्चा रत्न पलायन पहिचान गरिएको ।'],
      ['Proposed escrowed reclamation bonds, private PPP in iron, and domestic lapidary hubs.', 'पुनर्स्थापना धरौटी, फलाम PPP र रत्न कटाइ केन्द्र सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3149',
    subject: 'Logistics & Competition Policy',
    marks: 5,
    sourceTitle: 'Competition Promotion Act 2063 & Transport Logistics Efficiency',
    sourcePath: GG_PDF,
    en: {
      title: 'Nepal’s Heavy Machinery & Transport Syndicate Legacy: Fostering Competitive Freight Logistics',
      question:
        'Despite the 2075 Cabinet decision outlawing transport committees’ route cartels, informal *turn-based truck queues* (*Dial-Queue/Syndicate*) still inflate domestic freight rates—making moving potatoes from Jumla to Kathmandu costlier than shipping from India. Propose logistics competition reforms.',
      introduction:
        'Artificially protected truck queues tax every Nepalese consumer and price rural farmers out of their own country’s cities.',
      sections: [
        [
          '1. How Residual Freight Cartels Raise Domestic Costs',
          'Re-registered under Companies Act facades, local truck associations still coerce factory gates and agricultural mandis into "rotational turn" dispatches (*Palo*), blocking newer GPS-tracked 3PL logistics startups and leaving return trucks 40% empty (*deadhead mileage*).',
        ],
        [
          '2. Digital Freight Exchanges, Axle-Load Reform & Competition Enforcement',
          'Launch an open digital **National Freight Matching Platform** pairing empty return trucks with hill produce directly at competitive market bids; aggressively prosecute gate-blocking cartel intimidation under Competition Promotion Act 2063; and align highway weighbridge axle-load enforcement evenly so safe modern multi-axle carriers replace overloaded clunkers.',
        ],
      ],
      conclusion:
        'Breaking rotational truck monopolies with open digital freight matching slashes food inflation and rural farm transport penalties.',
    },
    ne: {
      title: 'ढुवानी तथा यातायात सिन्डिकेटको अवशेष अन्त्य र प्रतिस्पर्धी मालसामान लजिस्टिक्स प्रवर्द्धन',
      question:
        '२०७५ मा यातायात सिन्डिकेट कानुनी रूपमा खारेज भए पनि अघोषित "पालो प्रणाली" ले आन्तरिक ढुवानी अत्यधिक महँगो भई जुम्लाको स्याउ वा तराईको सामान काठमाडौँ ल्याउनुभन्दा विदेशबाट आयात सस्तो पर्ने गरेको छ । प्रतिस्पर्धी लजिस्टिक्स सुधार लेख्नुहोस् ।',
      introduction:
        'मालवाहक ट्रकको पालो सिन्डिकेटले स्वदेशी किसान र उद्योगीको प्रतिस्पर्धात्मक क्षमता सिधै नष्ट गरिदिन्छ ।',
      sections: [
        [
          '१. अघोषित "पालो प्रणाली" ले बढाएको ढुवानी लागत',
          'कम्पनीमा रूपान्तरित भए पनि स्थानीय ट्रक समितिले कारखाना र मन्डीमा "पालो" जबर्जस्ती लाद्दा आधुनिक 3PL लजिस्टिक्स प्रवेश रोकिने र फर्कने ट्रक खाली (Deadhead) गुड्ने समस्या छ ।',
        ],
        [
          '२. डिजिटल फ्रेट एक्सचेन्ज र प्रतिस्पर्धा ऐनको कडा कार्यान्वयन',
          'खाली फर्कने ट्रक र किसान–उद्योगीको सामान सिधै प्रतिस्पर्धी दरमा जोड्ने राष्ट्रिय डिजिटल मालसामान मिलान (Freight Matching) एप प्रवर्द्धन गर्ने, कारखाना गेटमा पालो दबाब दिनेमाथि प्रतिस्पर्धा ऐन २०६३ बमोजिम कडा कारबाही गर्ने र आधुनिक बहु–एक्सेल गाडी प्रोत्साहन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'डिजिटल मालसामान मिलान र सिन्डिकेट कारबाहीले स्वदेशी कृषि र औद्योगिक उत्पादनको आन्तरिक ढुवानी खर्च उल्लेख्य घटाउँछ ।',
    },
    rubric: [
      ['Exposed post-2075 company-facade rotational Palo queues and empty return trucks.', 'कम्पनी आवरणको पालो प्रणाली र खाली ट्रक ढुवानी लागत औँल्याइएको ।'],
      ['Proposed digital freight matching exchanges and active Competition Act 2063 enforcement.', 'डिजिटल फ्रेट मिलान प्लेटफर्म र प्रतिस्पर्धा ऐन कारबाही सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3150',
    subject: 'Export Standards & Trade Infrastructure',
    marks: 10,
    sourceTitle: 'Nepal Trade Integration Strategy (NTIS) & WTO SPS/TBT Compliance',
    sourcePath: PF_PDF,
    en: {
      title: 'Evaluating Domestic Tea, Coffee & Spice Quality Labs: Overcoming European/Indian Sanitary & Phytosanitary (SPS) Rejections',
      question:
        'Nepalese Orthodox Tea, Large Cardamom, and Ginger trucks routinely get stranded at Panitanki/Raxaul or rejected at European customs because Nepal lacks internationally accredited pesticide-residue and quarantine labs. Design an SPS export-infrastructure overhaul.',
      introduction:
        'A nation loses diplomatic and commercial dignity when its finest mountain harvests sit rotting at border posts waiting for foreign lab certificates.',
      sections: [
        [
          '1. Border Quarantine Chokeholds & Accreditation Deficits',
          'DFTQC and Plant Quarantine checkposts lack **ISO/IEC 17025** internationally recognized MRL (Maximum Residue Limit) accreditation—forcing exporters to mail samples to Kolkata/Delhi, giving non-tariff barriers free rein to halt perishable cardamom and ginger shipments at peak harvest.',
        ],
        [
          '2. Border Accredited Labs, MRA Diplomacy & Farm-Level Good Agricultural Practices (GAP)',
          'Fast-track ISO/IEC 17025 accreditation and modern LC-MS/MS pesticide-testing hardware inside Birgunj, Biratnagar, Kakarbhitta, and Kathmandu labs; negotiate binding **Mutual Recognition Agreements (MRAs)** with India’s FSSAI and EU authorities honoring Nepali digital certificates; and enforce traceability QR batch-tagging plus *NepalGAP* organic IPM training down to small tea/spice growers.',
        ],
      ],
      conclusion:
        'ISO 17025 accredited border labs backed by FSSAI/EU Mutual Recognition unlock premium export markets for Nepali hill farmers.',
    },
    ne: {
      title: 'चिया, कफी र मसला निर्यातमा प्रयोगशाला सुदृढीकरण: युरोपेली तथा भारतीय SPS अवरोध समाधान',
      question:
        'नेपाली अर्थोडक्स चिया, अलैँची र अदुवाका ट्रकहरू पानीट्याङ्की–रक्सौल वा युरोपेली भन्सारमा विषादी र क्वारेन्टाइन परीक्षण मान्यता नपाएर रोकिने गरेका छन् । अन्तर्राष्ट्रिय स्तरको SPS गुणस्तर पूर्वाधार सुधार योजना लेख्नुहोस् ।',
      introduction:
        'नेपालकै प्रयोगशालाको प्रमाणपत्र विदेशी भन्सारमा नचल्नु कृषि निर्यातको सबैभन्दा ठुलो गैर–भन्सार तगारो हो ।',
      sections: [
        [
          '१. सीमा क्वारेन्टाइन अवरोध र मान्यता (Accreditation) खाडल',
          'खाद्य प्रविधि (DFTQC) र बाली क्वारेन्टाइनका ल्याबमा ISO/IEC 17025 अन्तर्राष्ट्रिय मान्यता र आधुनिक उपकरण नहुँदा कलकत्ता–दिल्लीबाट रिपोर्ट कुर्नुपर्दा हरियो अदुवा र अलैँची नाकामै बिग्रिने गरेको छ ।',
        ],
        [
          '२. सीमामा मान्यताप्राप्त ल्याब, MRA कूटनीति र NepalGAP प्रणाली',
          'काँकडभिट्टा, विराटनगर, वीरगन्ज र काठमाडौँ ल्याबमा ISO 17025 मान्यता र आधुनिक परीक्षण मेसिन जडान गर्ने, भारतको FSSAI र युरोपसँग पारस्परिक मान्यता सम्झौता (MRA) गर्ने तथा किसान तहदेखि नै नेपाल–ग्याप (NepalGAP) र QR ब्याच ट्रेसिबिलिटी अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'ISO 17025 ल्याब मान्यता, पारस्परिक सम्झौता (MRA) र खेतबारीदेखि QR ट्रेसिबिलिटीले नेपाली चिया–मसला निर्यातको नाका अवरोध सधैँका लागि खोल्दछ ।',
    },
    rubric: [
      ['Diagnosed lack of ISO/IEC 17025 MRL labs forcing samples to Kolkata/Delhi and perishable delays.', 'ISO 17025 ल्याब अभावले नाकामा अदुवा–अलैँची रोकिने समस्या औँल्याइएको ।'],
      ['Proposed border LC-MS/MS lab accreditation, FSSAI/EU MRAs, and farm NepalGAP QR tagging.', 'सीमा ल्याब मान्यता, MRA कूटनीति र NepalGAP ट्रेसिबिलिटी सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3151',
    subject: 'Peri-Urban High-Tech Agribusiness',
    marks: 5,
    sourceTitle: 'Protected Horticulture & Youth Agri-Entrepreneurship',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Floriculture, Mushroom Farming & Controlled-Environment Polyhouse Peri-Urban Agribusiness',
      question:
        'Peri-urban valleys around Kathmandu, Pokhara, Chitwan, and Rupandehi import millions in cut flowers during Tihar and exotic mushrooms year-round despite ideal mild climates. Propose scaling controlled-environment polyhouse agribusiness.',
      introduction:
        'Precision polyhouse horticulture turns tiny 2-ropani peri-urban plots into high-margin year-round youth enterprises immune to erratic hailstorms.',
      sections: [
        [
          '1. Hurdles in Nepal’s Protected Horticulture & Floriculture',
          'High upfront UV-plastic tunnel capex, lack of disease-free imported flower mother-bulbs/mushroom spawn labs, expensive hail-wind insurance denials, and cold-room absence push educated youth startups into losses during off-season slumps.',
        ],
        [
          '2. Tissue-Culture Labs, Smart Irrigation & Festival Supply Contracts',
          'Establish regional public-private **tissue-culture and sterile spawn labs** cutting costly seedling imports; shift municipal agricultural subsidies from scattered plastic sheets to *climate-smart automated drip/sensor polyhouses*; mandate domestic-floriculture sourcing for government events; and introduce standardized parametric storm/hail polyhouse insurance.',
        ],
      ],
      conclusion:
        'Domestic spawn/tissue-culture hubs and storm-insured automated polyhouses turn peri-urban smallholdings into thriving youth agribusiness.',
    },
    ne: {
      title: 'सहरोन्मुख क्षेत्रमा पुष्प व्यवसाय, च्याउ खेती र नियन्त्रित पोलिहाउस कृषि–उद्यम विस्तार',
      question:
        'काठमाडौँ, पोखरा, चितवन र रूपन्देही आसपास अनुकूल हावापानी हुँदाहुँदै तिहारको फूल र च्याउसमेत आयात हुने अवस्था छ । सहरोन्मुख क्षेत्रमा नियन्त्रित पोलिहाउस र आधुनिक पुष्प/च्याउ उद्यम प्रवर्द्धन उपाय लेख्नुहोस् ।',
      introduction:
        'असिना र बेमौसमी वर्षातबाट सुरक्षित नियन्त्रित पोलिहाउस प्रविधिले २–४ रोपनी जग्गामै युवाका लागि उच्च मुनाफाको कृषि उद्यम सिर्जना गर्दछ ।',
      sections: [
        [
          '१. संरक्षित बागवानी र पुष्प व्यवसायका बाधा',
          'उच्च टनेल लागत, स्वदेशमा रोगमुक्त माउ–बिरुवा (Tissue Culture) र च्याउ बीउ प्रयोगशाला अभाव तथा हावाहुरी–असिना बिमा नहुनुले युवा उद्यमी निरुत्साहित छन् ।',
        ],
        [
          '२. टिस्यु–कल्चर ल्याब, स्मार्ट थोपा र मौसमी बिमा सुरक्षा',
          'प्रदेशस्तरमा सार्वजनिक–निजी साझेदारीमा टिस्यु–कल्चर र च्याउ बीउ ल्याब स्थापना गर्ने, अनुदानलाई गुणस्तरीय स्वचालित सिँचाइयुक्त पोलिहाउसमा केन्द्रित गर्ने, सरकारी कार्यक्रममा स्वदेशी फूल अनिवार्य गर्ने र पोलिहाउस संरचनाको सहज विपद् बिमा लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्वदेशी बीउ–प्रयोगशाला र सुरक्षित स्मार्ट पोलिहाउस प्रविधिले सहरोन्मुख युवालाई आयात प्रतिस्थापन गर्ने उच्च आयको कृषिमा जोड्छ ।',
    },
    rubric: [
      ['Identified tissue-culture/spawn import gaps, capex barriers, and storm insurance exclusions.', 'टिस्यु–कल्चर बीउ अभाव, लागत र असिना बिमा समस्या औँल्याइएको ।'],
      ['Recommended regional spawn/tissue labs, smart drip polyhouses, and storm parametric cover.', 'प्रदेश बीउ ल्याब, स्मार्ट पोलिहाउस र विपद् बिमा सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3152',
    subject: 'Dairy Economy & Value Addition',
    marks: 5,
    sourceTitle: 'National Dairy Development Board (NDDB) & Livestock Policy',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Solving Nepal’s Milk Holidays: Powder-Plant Storage, UHT Packaging & Dairy Export Competitiveness',
      question:
        'During lush autumn–winter flush seasons, Nepalese dairy farmers suffer "Milk Holidays" dumping thousands of liters of fresh milk on roads—only for Nepal to import skimmed milk powder (SMP) in dry spring. Propose permanent dairy balancing reforms.',
      introduction:
        'A nation cannot claim dairy self-sufficiency when autumn surpluses spoil unbought while dry-season shelves import foreign milk powder.',
      sections: [
        [
          '1. Structural Seasonal Mismatch & DDC Inefficiency',
          'Over 60% of milk flows during the flush Oct–Feb season while DDC and private dairies operate under-capitalized powder-drying plants, owe months of farmer arrears, and struggle with high per-liter production costs caused by imported grain feeds.',
        ],
        [
          '2. Expanding SMP/Butter Balancing Plants, UHT Milk & School Programs',
          'Upgrade Chitwan, Biratnagar, and western regional **Skimmed Milk Powder (SMP) & Butter Conversion Plants** converting flush milk into shelf-stable inventory for dry summer blending; replace risky plastic-pouch distribution with aseptic **UHT Tetrapak** lines reaching remote hills and school midday meals; and curb cheap smuggled Indian SMP during flush windows.',
        ],
      ],
      conclusion:
        'Strategic flush-to-SMP conversion, school milk procurement, and UHT packaging end painful *Milk Holidays* forever.',
    },
    ne: {
      title: '"मिल्क होलिडे" समस्याको स्थायी समाधान: पाउडर प्लान्ट भण्डारण, UHT प्याकेजिङ र डेरी प्रतिस्पर्धा',
      question:
        'असोज–माघको अत्यधिक उत्पादन सिजनमा किसानले सडकमा दुध पोख्नुपर्ने "मिल्क होलिडे" भोग्ने तर सुख्खा याममा विदेशबाट धुलो दुध आयात हुने विरोधाभास अन्त्य गर्न स्थायी डेरी सन्तुलन उपाय लेख्नुहोस् ।',
      introduction:
        'मौसमी दुध उत्पादनको उतारचढावलाई धुलो दुध र UHT प्रविधिमा रूपान्तरण गर्न सके मात्र किसानको दैनिक आय सुरक्षित रहन्छ ।',
      sections: [
        [
          '१. मौसमी असन्तुलन र डेरी क्षेत्रको कमजोरी',
          'हिउँदे सिजनमा दुध ६०% भन्दा बढी हुँदा पर्याप्त धुलो दुध (SMP) बनाउने क्षमता नहुनु, DDC को कमजोर व्यवस्थापनले किसानको बक्यौता अड्किनु र महँगो दाना–चोकरले उत्पादन लागत उच्च हुनु मुख्य कारण हुन् ।',
        ],
        [
          '२. क्षेत्रीय SMP भण्डारण, UHT दुध र विद्यालय पोषण एकीकरण',
          'चितवन, विराटनगर र पश्चिम क्षेत्रमा पूर्ण क्षमताका धुलो दुध र बटर प्रशोधन प्लान्ट विस्तार गरी सुख्खा यामका लागि मौज्दात राख्ने, ६ महिना टिक्ने **UHT टेट्राप्याक दुध** मार्फत विद्यालय दिवा खाजा र दुर्गम बजार जोड्ने तथा सिजनमा अवैध धुलो दुध आयात रोकिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'क्षेत्रीय पाउडर दुध रूपान्तरण, UHT प्याकेजिङ र विद्यालय पोषण मागले नेपालबाट मिल्क होलिडे सधैँका लागि अन्त्य गर्दछ ।',
    },
    rubric: [
      ['Explained autumn-winter flush vs dry-summer SMP deficit and high feed costs.', 'सिजनल उत्पादन उतारचढाव, पाउडर क्षमता अभाव र दाना लागत औँल्याइएको ।'],
      ['Proposed regional SMP conversion plants, aseptic UHT school-milk sourcing, and import checks.', 'SMP प्लान्ट, UHT विद्यालय दुध र अवैध आयात नियन्त्रण सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3153',
    subject: 'Manufacturing & Craft Exports',
    marks: 5,
    sourceTitle: 'NTIS Leather, Footwear & Natural-Fiber Value Chains',
    sourcePath: CONST_PDF,
    en: {
      title: 'Revitalizing Nepal’s Leather, Footwear & Natural-Fiber (*Allo*/Hemp) Value Chains via Modern Tanneries',
      question:
        'Nepalese footwear and Himalayan *Allo* (nettle) and hemp textiles enjoy booming global eco-fashion demand, yet domestic shoe factories import processed leather while raw Nepali hides rot or leak untanned. Propose green value-chain upgrades.',
      introduction:
        'Moving from polluting open hide-salting to zero-liquid-discharge (ZLD) tanneries and standardized eco-fibers captures immense green-fashion value.',
      sections: [
        [
          '1. The Raw-Hide Paradox & Micro-Fiber Fragmentation',
          'Outdated Birgunj-belt tanneries closed or shrank over river pollution, forcing Nepali shoe manufacturers (~50% domestic market share) to import finished leather while local hides leak cheaply abroad; similarly, Himalayan *Allo* and hemp fibers suffer manual harsh-caustic degumming lacking standardized yarn consistency.',
        ],
        [
          '2. Common Effluent ZLD Tannery Parks & Eco-Fiber Certification',
          'Build a modern **Zero-Liquid-Discharge (ZLD) Leather & Footwear Industrial Cluster** in Terai SEZs compliant with strict Chrome-free/vegetable-tanned EU eco-standards; deploy decentralized enzyme-degumming & spinning units across mid-hill *Allo*/hemp districts; and enforce mandatory domestic footwear/school-shoe public procurement floors.',
        ],
      ],
      conclusion:
        'Clean ZLD leather parks and enzyme-spun *Allo*/hemp textiles position Nepal inside high-margin sustainable global fashion.',
    },
    ne: {
      title: 'स्वदेशी छाला, जुत्ता र प्राकृतिक रेशा (अल्लो/भाँगो) मूल्य–शृङ्खलाको हरित पुनरुत्थान',
      question:
        'विश्व बजारमा नेपाली जुत्ता र हिमाली अल्लो–भाँगोको उच्च माग हुँदाहुँदै स्वदेशी जुत्ता उद्योगले प्रशोधित छाला विदेशबाट किन्नुपर्ने तर स्वदेशी काँचो छाला सड्ने/बाहिरिने विरोधाभास अन्त्य गर्ने हरित औद्योगिक सुधार लेख्नुहोस् ।',
      introduction:
        'वातावरणमैत्री आधुनिक छाला प्रशोधन (ZLD टेनरी) र मानकीकृत अल्लो रेशा प्रविधिले मात्र स्वदेशी जुत्ता–कपडा उद्योगलाई विश्व प्रतिस्पर्धी बनाउँछ ।',
      sections: [
        [
          '१. काँचो छाला विरोधाभास र अल्लो रेशाका अवरोध',
          'प्रदूषणका कारण पुराना टेनरी बन्द हुँदा जुत्ता उद्योगले आयातित छाला प्रयोग गर्नुपरेको छ; त्यस्तै अल्लो र भाँगोमा परम्परागत हातले पकाउने र कात्ने विधिले एकरूप धागो बन्न नसकी अन्तर्राष्ट्रिय फेसन ब्रान्डमा टिकाउ माग पूरा हुन सकेको छैन ।',
        ],
        [
          '२. शून्य–प्रदूषण (ZLD) टेनरी पार्क र इन्जाइम स्पिनिङ प्रविधि',
          'तराईको औद्योगिक क्षेत्र/SEZ मा युरोपेली हरित मापदण्डअनुकूल "शून्य तरल प्रदूषण (ZLD)" साझा प्रशोधन केन्द्रसहित आधुनिक टेनरी पार्क स्थापना गर्ने, पहाडमा अल्लो–भाँगो इन्जाइम स्पिनिङ मेसिन जोड्ने र सुरक्षा निकाय तथा विद्यालय जुत्ता खरिदमा स्वदेशी उत्पादन प्राथमिकता दिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'हरित ZLD टेनरी पार्क र आधुनिक अल्लो धागो प्रविधिले स्वदेशी छाला र रेशा उद्यमलाई उच्च मूल्यको निर्यात क्षेत्रमा स्थापित गर्दछ ।',
    },
    rubric: [
      ['Identified raw-hide export vs imported leather paradox and manual fiber inconsistency.', 'काँचो छाला पलायन–आयात विरोधाभास र अल्लो धागो कमजोरी औँल्याइएको ।'],
      ['Proposed ZLD leather cluster, enzyme fiber spinning, and institutional shoe procurement.', 'ZLD टेनरी पार्क, इन्जाइम स्पिनिङ र स्वदेशी जुत्ता खरिद सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3154',
    subject: 'Labor & Industrial Relations',
    marks: 5,
    sourceTitle: 'Labor Act 2074 & Tripartite Social Dialogue',
    sourcePath: CONST_PDF,
    en: {
      title: 'Industrial Relations Balance: Ending Factory Lockouts, Unfair Casualization & Linking Wages to Productivity',
      question:
        'Nepal’s Labor Act 2074 introduced "hire-and-fire" flexibility balanced with universal Social Security Fund (SSF) protections—yet manufacturers lament unpredictable wildcat strikes while workers face rampant outsourced casualization. Propose healthy tripartite industrial relations.',
      introduction:
        'Sustainable manufacturing needs neither sweatshop exploitation nor politicized factory shutdowns—it thrives on shared productivity gains and respected labor dignity.',
      sections: [
        [
          '1. Dual Frictions Under Labor Act 2074 Practice',
          'To dodge minimum-wage and SSF contributions, many factories hire permanent production-line workers via shady labor-supply contractors (*Thekedari*); conversely, politicized rival trade unions inside factories still block gates ignoring statutory 30-day secret-ballot strike notices.',
        ],
        [
          '2. Enforcing Direct SSF Compliance, Single Bargaining Units & Gain-Sharing',
          'Crack down via digital EPF/SSF/Tax cross-audits on disguised permanent-labor outsourcing (*Labor Act Sec. 58*); mandate **Single Recognized Collective Bargaining Agents (CBA)** per enterprise elected bi-annually via secret ballot to stop rival-union blackmail; and incentivize factory-level *productivity-linked bonus compacts* pairing upskilling with real wage rises.',
        ],
      ],
      conclusion:
        'Single-union secret-ballot bargaining alongside genuine SSF enforcement builds industrial peace and rising factory productivity.',
    },
    ne: {
      title: 'श्रम ऐन २०७४ अनुसार सन्तुलित औद्योगिक सम्बन्ध: कारखाना बन्द अन्त्य, ठेकेदारी श्रम नियन्त्रण र उत्पादकत्व–सापेक्ष ज्याला',
      question:
        'श्रम ऐन २०७४ ले लचकता र सामाजिक सुरक्षा कोष (SSF) सँगै ल्याए पनि उद्योगीले अनावश्यक हडताल र श्रमिकले ठेकेदारी अस्थायी शोषणको गुनासो गरिरहेका छन् । त्रिपक्षीय स्वस्थ औद्योगिक सम्बन्ध निर्माण उपाय लेख्नुहोस् ।',
      introduction:
        'औद्योगिक शान्ति दमन वा अराजकताबाट होइन, श्रमिकको सामाजिक सुरक्षा सम्मान र उत्पादकत्व वृद्धिको साझा लाभबाट मात्र स्थापित हुन्छ ।',
      sections: [
        [
          '१. श्रम ऐन कार्यान्वयनका दोहोरा घर्षण',
          'SSF र न्यूनतम ज्याला छल्न स्थायी कामदारसमेत श्रम आपूर्तिकर्ता ठेकेदारमार्फत राख्ने प्रवृत्ति छ भने अर्कोतर्फ दलीय बहु–ट्रेड युनियनले कानुनी प्रक्रिया नपुर्‍याई कारखाना गेटमा ताला लगाउने अराजकता अझै देखिन्छ ।',
        ],
        [
          '२. ठेकेदारी श्रम कडाइ, एकल सौदाबाजी एकाइ र उत्पादकत्व बोनस',
          'स्थायी प्रकृतिको काममा ठेकेदारी श्रम राख्नेमाथि कर–SSF क्रस–अडिटबाट कारबाही गर्ने; प्रत्येक उद्योगमा गोप्य मतदानबाट निर्वाचित एउटै आधिकारिक सामूहिक सौदाबाजी प्रतिनिधि (CBA) मात्र मान्ने र सीप वृद्धिसँग जोडिएको उत्पादकत्व–बोनस सम्झौता प्रोत्साहन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'एकल आधिकारिक ट्रेड युनियन अभ्यास र कडा SSF अनुपालनले औद्योगिक शान्ति तथा श्रमिक–उद्योगी दुवैको समृद्धि सुनिश्चित गर्दछ ।',
    },
    rubric: [
      ['Exposed disguised contractor casualization dodging SSF and multi-union wildcat strikes.', 'ठेकेदारी श्रम शोषण र बहु–युनियन हडताल समस्या औँल्याइएको ।'],
      ['Recommended Section 58 outsourcing audits, single elected CBAs, and productivity gain-sharing.', 'दफा ५८ अनुगमन, एकल CBA र उत्पादकत्व–सापेक्ष बोनस सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3155',
    subject: 'Energy Economics & Grid Policy',
    marks: 10,
    sourceTitle: 'NEA Annual Energy Reviews & Domestic Electricity Consumption Strategy',
    sourcePath: GEO_PDF,
    en: {
      title: 'Hydropower Domestic Consumption Bottlenecks: Industrial Feeder Voltage Drops, Tariffs & EV Fast-Charging Grids',
      question:
        'Nepal faces a bizarre paradox:NEA spills billions of rupees of wet-season electricity while domestic steel, cement, and data-center industries report chronic voltage tripping—and imported LPG/petrol bills soar. Diagnose domestic power absorption bottlenecks.',
      introduction:
        'Generating megawatts at remote river gorges enriches Nepal only if resilient substations and competitive industrial/EV tariffs deliver reliable electrons inside Nepal.',
      sections: [
        [
          '1. Why Domestic Demand Lags Hydropower Supply Growth',
          'Obsolete 11kV/33kV distribution feeders, unbuilt 132kV/400kV industrial corridor substations (Birgunj–Pathlaiya, Butwal–Bhairahawa), peak industrial tariffs still higher than private captive diesel generation headaches, and uncoordinated urban transformer blowups during induction-cooking surges choke domestic electricity uptake.',
        ],
        [
          '2. Time-of-Use Tariffs, Industrial Dedicated Feeders & Urban Grid Upgrades',
          'Introduce deep **Wet-Season Off-Peak Time-of-Use (ToU) Discounts** making NEA power decisively cheaper than coal/furnace oil for brick kilns, cement, cold storages, and data centers; prioritize capital budgets onto distribution substation transformers and dedicated automated industrial feeders ahead of remote new IPP PPAs; and deploy fast highway/municipal **EV charging hubs** paired with night-rate EV/induction residential slabs.',
        ],
      ],
      conclusion:
        'Upgrading last-mile transformers and pricing wet-season off-peak power aggressively unlocks clean import substitution at home.',
    },
    ne: {
      title: 'जलविद्युत् आन्तरिक खपतका अवरोध: औद्योगिक भोल्टेज ट्रिपिङ, महसुल र EV चार्जिङ ग्रिड सुधार',
      question:
        'एकातिर बर्खामा अर्बौँको बिजुली खेर जाने तर अर्कोतिर स्वदेशी सिमेन्ट, स्टिल र सूचना प्रविधि उद्योगले लो–भोल्टेज र ट्रिपिङ झेल्दै खाना पकाउने ग्यास र डिजेल आयात बढिरहने विरोधाभास छ । आन्तरिक विद्युत् खपत बढाउने संरचनागत सुधार लेख्नुहोस् ।',
      introduction:
        'उत्पादित बिजुली स्वदेशी उद्योग, भान्सा र यातायातमा भरपर्दो रूपमा नपुग्दासम्म जलविद्युत्ले इन्धन आयात प्रतिस्थापन गर्न सक्दैन ।',
      sections: [
        [
          '१. आन्तरिक विद्युत् खपत अड्किनुका प्राविधिक र मूल्य कारण',
          'पुरानो वितरण ट्रान्सफर्मर र १३२/४०० केभी औद्योगिक सबस्टेसन ढिलाइले बारम्बार ट्रिपिङ हुनु, बर्खाको अतिरिक्त बिजुलीमा पर्याप्त सस्तो औद्योगिक दर नहुनु र सहरी क्षेत्रमा इन्डक्सन लोड धान्न नसक्ने कमजोर फिडर मुख्य बाधा हुन् ।',
        ],
        [
          '२. समय–आधारित सस्तो महसुल (ToU), समर्पित औद्योगिक फिडर र वितरण सुदृढीकरण',
          'बर्खा र रातिको सस्तो समय–आधारित (ToU) महसुलबाट कोइला/फर्नेस आयल विस्थापन गर्ने, नयाँ उत्पादनसँगै वितरण ट्रान्सफर्मर र समर्पित औद्योगिक फिडरमा उच्च बजेट खन्याउने तथा राजमार्ग EV चार्जिङ र सस्तो रात्रि इन्डक्सन स्ल्याब विस्तार गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'वितरण सबस्टेसन सुदृढीकरण र बर्खाको आक्रामक सस्तो ToU महसुलले स्वदेशी उद्योग र भान्सालाई स्वच्छ बिजुलीमा रूपान्तरण गर्दछ ।',
    },
    rubric: [
      ['Identified weak 33kV feeders, missing corridor substations, and wet-season spill paradox.', 'कमजोर वितरण फिडर, सबस्टेसन ढिलाइ र खेर जाने बिजुली विरोधाभास औँल्याइएको ।'],
      ['Proposed aggressive wet-season ToU discounts, distribution capex priority, and EV/induction grids.', 'सस्तो ToU महसुल, वितरण सुदृढीकरण र EV/इन्डक्सन ग्रिड सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3156',
    subject: 'Tourism & Health Economy',
    marks: 5,
    sourceTitle: 'National Tourism Strategic Plan & Ayurvedic Heritage Advantage',
    sourcePath: CONST_PDF,
    en: {
      title: 'Developing Nepal’s Medical, Wellness & Ayurvedic (*Panchakarma/Herbal*) Health Tourism Competitiveness',
      question:
        'Surrounded by billion-person markets in India and China while boasting rich Himalayan medicinal flora and quiet valley retreats, Nepal lags far behind Kerala and Sri Lanka in Wellness & Ayurveda tourism. Outline strategic policy interventions.',
      introduction:
        'Combining authentic Himalayan *Ayurveda*, Buddhist mindfulness, and affordable specialized eye/dental surgeries positions Nepal beyond seasonal trekking.',
      sections: [
        [
          '1. Untapped Potential vs Quality & Visa Gaps',
          'While Nepal’s Tilganga/Lumbini eye networks and Pokhara/Kathmandu dental clinics already attract regional patients, unstructured spa outfits lack medical-grade certification, raw *Jadibuti* herbs vanish abroad unprocessed, and travelers lack convenient long-stay *Medical/Wellness Visas*.',
        ],
        [
          '2. Accredited Himalayan Wellness Standards & Medical Visa Windows',
          'Introduce a dedicated 6-month renewable **Medical & Wellness E-Visa**; establish strict Department of Ayurveda & Tourism accreditation grading authentic *Panchakarma*, *Sowa-Rigpa* (Amchi), and yoga-meditation centers to weed out unlicensed spas; and link Himalayan herb estates in Jumla/Mustang directly to certified luxury wellness resorts.',
        ],
      ],
      conclusion:
        'Certified *Ayurveda/Sowa-Rigpa* quality seals and streamlined medical e-visas diversify Nepalese tourism into year-round high-yield wellness.',
    },
    ne: {
      title: 'नेपालमा स्वास्थ्य, वेलनेस र आयुर्वेदिक (पञ्चकर्म/जडीबुटी) पर्यटन प्रतिस्पर्धात्मकता विकास',
      question:
        'हिमाली जडीबुटी, योग–ध्यान परम्परा र भारत–चीनजस्ता ठुला बजार नजिकै हुँदाहुँदै पनि नेपाल केरला वा श्रीलंकाजस्तै आयुर्वेद र मेडिकल वेलनेस पर्यटनमा पछि परेको छ । नीतिगत र गुणस्तरीय सुधारका उपाय लेख्नुहोस् ।',
      introduction:
        'मौसमी पदयात्राभन्दा बाह्रै महिना चल्ने उच्च खर्चिलो वेलनेस, आँखा/दन्त उपचार र आयुर्वेदिक पञ्चकर्म पर्यटन नेपालका लागि सुनौलो अवसर हो ।',
      sections: [
        [
          '१. विशाल सम्भावना बनाम प्रमाणीकरण र भिसा अभाव',
          'तिलगङ्गाजस्ता आँखा अस्पताल र सुन्दर पहाडी उपत्यका हुँदाहुँदै अनियन्त्रित स्पा संस्कृतिले विश्वसनीयता घटाएको, जडीबुटी कच्चै बाहिरिने र सहज दीर्घकालीन मेडिकल/वेलनेस भिसा नभएको समस्या छ ।',
        ],
        [
          '२. प्रमाणित आयुर्वेद–सोवारिग्पा मापदण्ड र मेडिकल ई–भिसा',
          'सजिलो ६ महिने नवीकरणीय "मेडिकल तथा वेलनेस ई–भिसा" सुरु गर्ने, आयुर्वेद विभाग र पर्यटन बोर्डबाट पञ्चकर्म र हिमाली सोवारिग्पा (आम्ची) केन्द्रको कडा गुणस्तर वर्गीकरण प्रमाणपत्र दिने तथा जुम्ला–मुस्ताङका जडीबुटी उत्पादकलाई वेलनेस रिसोर्टसँग जोडिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्रमाणित हिमाली आयुर्वेद गुणस्तर र सहज मेडिकल ई–भिसाले नेपाललाई वर्षभरि चल्ने उच्च आयको स्वास्थ्य पर्यटन केन्द्र बनाउँछ ।',
    },
    rubric: [
      ['Noted clinical eye/dental strengths alongside unaccredited spas and missing wellness visas.', 'आँखा/दन्त सेवा क्षमता तर अप्रामाणिक स्पा र भिसा अभाव पहिचान गरिएको ।'],
      ['Proposed renewable Medical/Wellness e-visas, Ayurveda/Sowa-Rigpa grading, and herb links.', 'मेडिकल ई–भिसा, आयुर्वेद–आम्ची प्रमाणीकरण र जडीबुटी जडान सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3157',
    subject: 'Community Tourism & Culture',
    marks: 5,
    sourceTitle: 'Community Homestay Guidelines & Sustainable Rural Tourism',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Eco-Homestay Quality Standardization, Hospitality Skilling & Preventing Cultural Commodification in Hill Villages',
      question:
        'Community homestays in Sirubari, Ghalegaun, Panauti, and Tharu villages empowered rural women economically—yet mushrooming unstandardized homestays serving packaged instant noodles erode authenticity. Recommend sustainable quality standards.',
      introduction:
        'Community homestays thrive when guests pay warmly for clean local hospitality, authentic ancestral cuisine, and proud living traditions—not commercial concrete imitations.',
      sections: [
        [
          '1. Dilution & Hygiene Challenges in Unregulated Homestays',
          'Rapid mimicry across districts created inconsistent toilet/kitchen hygiene, price undercutting, and artificial tourist shows serving store-bought noodles instead of local *Dhindo*, *Sisno*, or *Tharu* recipes, alienating youth and discerning eco-travelers.',
        ],
        [
          '2. Tiered Star-Homestay Grading & Local-Sourcing Covenants',
          'Have municipal tourism boards implement simple **Green-Leaf Hygiene & Authenticity Audits** certifying safe clean bathrooms, local farm-to-table menus (>70% local produce), and multilingual NATHM mobile hospitality training for hosts; integrate verified homestays onto unified digital booking maps while setting carrying-capacity limits protecting village calm.',
        ],
      ],
      conclusion:
        'Hygiene certification, local-food covenants, and mobile NATHM skilling safeguard rural homestay incomes without eroding village culture.',
    },
    ne: {
      title: 'सामुदायिक होमस्टे गुणस्तर मापदण्ड, आतिथ्य सीप र ग्रामीण सांस्कृतिक मौलिकता संरक्षण',
      question:
        'सिरुबारी, घलेगाउँ र थारू होमस्टेले ग्रामीण महिलाको आय बढाए पनि मापदण्डबिना खुलेका होमस्टेमा सरसफाइ कमजोरी र स्थानीय खानाको साटो बजारिया तयारी खाजा पस्किने प्रवृत्तिले मौलिकता गुम्दै छ । दिगो गुणस्तर मापदण्ड लेख्नुहोस् ।',
      introduction:
        'होमस्टेको आकर्षण कंक्रीट होटेलको नक्कलमा होइन, स्वच्छ ग्रामीण परिवारको न्यानो आतिथ्य, स्थानीय रैथाने स्वाद र जीवन्त संस्कृतिमा निर्भर रहन्छ ।',
      sections: [
        [
          '१. अनियन्त्रित होमस्टेमा देखिएको गुणस्तर र मौलिकता ह्रास',
          'शौचालय–भान्सा स्वच्छतामा एकरूपता नहुनु, स्थानीय कोदो–फापर–थारू परिकारको सट्टा प्याकेट चाउचाउ दिने र सांस्कृतिक पहिचानलाई कृत्रिम प्रदर्शनमा झार्ने कमजोरी देखा परेका छन् ।',
        ],
        [
          '२. हरित सरसफाइ प्रमाणीकरण र रैथाने मेनु सर्त',
          'पालिकाले अनिवार्य स्वच्छता र मौलिकता परीक्षण गरी तारा/हरित–पात वर्गीकरण प्रमाणपत्र दिने, ७०% भन्दा बढी स्थानीय अर्गानिक परिकार अनिवार्य गर्ने, NATHM को घुम्ती आतिथ्य तालिम दिने र सबै प्रमाणित होमस्टेलाई एकीकृत डिजिटल नक्सा–बुकिङ पोर्टलमा जोडिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सरसफाइ प्रमाणीकरण, स्थानीय मेनु सर्त र डिजिटल बुकिङ पहुँचले ग्रामीण होमस्टेलाई दिगो र सम्मानजनक बनाउँछ ।',
    },
    rubric: [
      ['Critiqued inconsistent hygiene, price wars, and store-bought food replacing heritage meals.', 'सरसफाइ कमी, मूल्य प्रतिस्पर्धा र रैथाने खाना ह्रास औँल्याइएको ।'],
      ['Proposed municipal hygiene star-grading, >70% local menus, NATHM mobile training, and portals.', 'हरित स्वच्छता प्रमाणीकरण, स्थानीय मेनु र NATHM तालिम सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3158',
    subject: 'Energy Trade & SOE Reform',
    marks: 5,
    sourceTitle: 'Nepal Oil Corporation (NOC) Pricing & Petroleum Reserve Policy',
    sourcePath: PF_PDF,
    en: {
      title: 'Overhauling Nepal’s Petroleum Supply Monopoly (NOC): Dynamic Pricing, Ethanol Blending & Strategic Storage Reserves',
      question:
        'Nepal Oil Corporation (NOC) holds a state monopoly over Rs. 300+ arba of annual fossil-fuel imports yet keeps under 10 days of national storage reserves while subsidizing imported LPG cooking gas heavily. Propose energy-security and pricing reforms.',
      introduction:
        'Having less than ten days of petroleum buffer leaves a landlocked nation acutely vulnerable to border blockades, global price spikes, and transport strikes.',
      sections: [
        [
          '1. Strategic Vulnerability & Regressive LPG Subsidies',
          'Expanding Amlekhgunj–Motihari and planned Siliguri–Jhapa pipelines lower transport friction, yet storage tank capacity still hovers near a week’s demand; meanwhile, selling cross-subsidized red LPG cylinders to affluent urban hotels drains NOC while delaying hydro-induction adoption.',
        ],
        [
          '2. 90-Day Strategic Reserves, Automated Formula Pricing & Dual LPG Tiers',
          'Construct at least **30-to-90-day strategic regional underground/tank reserves** across all seven provinces funded via dedicated infrastructure cess; adhere strictly to **bi-weekly automated import-parity pricing** shielding NOC from political deficits; phase out subsidies on commercial blue/urban LPG redirecting savings to rural induction grants; and enforce 10% domestic ethanol petrol blending.',
        ],
      ],
      conclusion:
        'Expanding regional storage reserves, enforcing automated pricing, and ending urban LPG subsidies fortify Nepal’s energy sovereignty.',
    },
    ne: {
      title: 'नेपाल आयल निगम (NOC) को सुधार: स्वचालित मूल्य प्रणाली, इथानोल मिश्रण र रणनीतिक इन्धन भण्डारण',
      question:
        'वार्षिक ३ खर्बभन्दा बढीको इन्धन एकाधिकार राख्ने नेपाल आयल निगमसँग १० दिन पनि नपुग्ने भण्डारण क्षमता हुनु र सहरी एलपीजी ग्यासमा ठुलो सहुलियत दिँदा विद्युतीय चुल्हो पछि पर्नु गम्भीर कमजोरी हुन् । ऊर्जा सुरक्षा सुधार लेख्नुहोस् ।',
      introduction:
        'भूपरिवेष्ठित राष्ट्रमा कम्तीमा एक–तीन महिनाको रणनीतिक इन्धन भण्डारण र वैज्ञानिक मूल्य प्रणाली राष्ट्रिय आर्थिक सुरक्षाको आधार हो ।',
      sections: [
        [
          '१. न्यून भण्डारण जोखिम र अन्यायपूर्ण एलपीजी अनुदान',
          'पाइपलाइन विस्तार भए पनि प्रादेशिक भण्डारण क्षमता अत्यन्त कम रहनु र धनी सहरी उपभोक्ता तथा होटेललाई समेत घाटा खाएर ग्यास बेच्दा इन्डक्सन रूपान्तरण अवरुद्ध हुनु मुख्य समस्या हुन् ।',
        ],
        [
          '२. प्रादेशिक रणनीतिक भण्डारण, स्वचालित मूल्य र रातो/निलो ग्यास सुधार',
          'पूर्वाधार करको पारदर्शी उपयोगबाट सातै प्रदेशमा कम्तीमा ३०–९० दिनको इन्धन भण्डारण बनाउने, राजनीतिक हस्तक्षेपमुक्त स्वचालित पाक्षिक मूल्य लागू गर्ने, व्यावसायिक/सहरी ग्यासको सहुलियत हटाई सो रकम विद्युतीय चुल्होमा सार्ने र पेट्रोलमा इथानोल मिश्रण सुरु गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्रादेशिक भण्डारण विस्तार, स्वचालित मूल्य र एलपीजी सहुलियत पुनर्संरचनाले ऊर्जा सुरक्षा र जलविद्युत् खपत एकैपटक बढाउँछ ।',
    },
    rubric: [
      ['Highlighted <10-day strategic stock vulnerability and regressive urban LPG subsidies.', '१० दिनमुनिको न्यून भण्डारण र सहरी ग्यास अनुदानको विरोधाभास औँल्याइएको ।'],
      ['Proposed 30-90 day provincial storage, strict automated pricing, and phased-out commercial LPG subsidy.', 'प्रादेशिक भण्डारण, स्वचालित मूल्य र एलपीजी अनुदान पुनर्संरचना सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3159',
    subject: 'Bullion & Trade Compliance',
    marks: 5,
    sourceTitle: 'NRB Gold Import Quotas, Customs Enforcement & Handicraft Exports',
    sourcePath: CORR_PDF,
    en: {
      title: 'Gold Quota Restrictions, Unchecked Bullion Smuggling & Formalizing Jewelry Artisans’ Export Hubs',
      question:
        'Strict daily bank gold import quotas (10–20 kg/day) fail to meet wedding-season demand—inadvertently turning Tribhuvan International Airport and northern passes into lucrative smuggling corridors—while starving skilled Nepalese *Sunar/Shakya* jewelry exporters. Propose balanced policy.',
      introduction:
        'Rigid quantitative quotas far below genuine domestic demand invariably spawn underground smuggling syndicates rather than curbing gold appetite.',
      sections: [
        [
          '1. Unintended Smuggling Dynamics of Rigid Gold Quotas',
          'When NRB’s rationed quota falls short of seasonal demand or diverges sharply from Indian tariff rates, organized cartels exploit porous air/land corridors, hurting honest jewelers while fueling FATF/AML illicit cash settlements.',
        ],
        [
          '2. Tariff Harmonization, Sovereign Gold Bonds & Certified Craft-Export Rebates',
          'Calibrate Nepal’s customs gold tariff swiftly in sync with Indian Budget duty cuts eliminating cross-border arbitrage; introduce **Sovereign Gold Deposit / Digital Gold Schemes** mobilizing idle household bullion back into the banking system rather than constant fresh imports; and allow duty-drawback **Bonded Jewelry Export Zones** exporting Nepali artisanal Filigree/Newari ornaments globally.',
        ],
      ],
      conclusion:
        'Synchronized tariffs, digital gold-deposit mobilization, and bonded artisan export zones starve smuggling syndicates while earning formal foreign exchange.',
    },
    ne: {
      title: 'सुन आयात कोटा नियन्त्रण, तस्करी अर्थतन्त्र र स्वदेशी गरगहना शिल्प निर्यात प्रवर्द्धन',
      question:
        'बैङ्कबाट दिइने कडा दैनिक सुन कोटाले लगनको माग नधान्दा त्रिभुवन विमानस्थल र उत्तरी नाकाबाट सुन तस्करी फस्टाउने तथा स्वदेशी सुनचाँदी कालीगढ र गहना निर्यात प्रभावित हुने गरेको छ । सन्तुलित नीतिगत समाधान लेख्नुहोस् ।',
      introduction:
        'वास्तविक माग र छिमेकी भन्सार दरसँग मेल नखाने कृत्रिम कोटा नियन्त्रणले तस्करी र हुण्डीलाई नै प्रोत्साहन दिन्छ ।',
      sections: [
        [
          '१. कठोर कोटा र भन्सार अन्तरले जन्माएको तस्करी चक्र',
          'सिजनल मागभन्दा कम कोटा र भारतको भन्सार दरभन्दा ठुलो फरक हुँदा अवैध गिरोह सक्रिय भई कालोधन र सम्पत्ति शुद्धीकरण जोखिम बढेको छ भने निर्यातमुखी कालीगढले कच्चा सुन सहज पाउन सकेका छैनन् ।',
        ],
        [
          '२. भन्सार दर समायोजन, स्वर्ण निक्षेप योजना र गहना निर्यात क्षेत्र',
          'भारतसँग सुन भन्सार दर सन्तुलनमा राखी तस्करीको मुनाफा समाप्त पार्ने, घरमै थुप्रिएको सुन बैङ्कमा ल्याउन "डिजिटल/स्वर्ण निक्षेप बन्ड" चलाउने र नेपाली मौलिक फिलिग्री/नेवारी गहना निर्यातका लागि कर–फिर्तासहितको बोन्डेड शिल्प निर्यात केन्द्र बनाइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सन्तुलित भन्सार दर, स्वर्ण निक्षेप योजना र गहना निर्यात प्रोत्साहनले तस्करी तोड्दै परम्परागत कालीगढीबाट विदेशी मुद्रा आर्जन गर्दछ ।',
    },
    rubric: [
      ['Linked quota deficits and Nepal-India tariff divergence to airport smuggling and AML risks.', 'कोटा अभाव र भारत–नेपाल भन्सार अन्तरले तस्करी र हुण्डी बढाएको विश्लेषण गरिएको ।'],
      ['Proposed tariff parity, sovereign gold-deposit mobilization, and bonded jewelry export hubs.', 'भन्सार समायोजन, स्वर्ण बन्ड र बोन्डेड गहना निर्यात क्षेत्र सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3160',
    subject: 'Maritime Transit & Trade Diplomacy',
    marks: 5,
    sourceTitle: 'Nepal–India / Nepal–Bangladesh Transit Protocols & Bay of Bengal Ports',
    sourcePath: CONST_PDF,
    en: {
      title: 'Enhancing Landlocked Transit Beyond Kolkata: Operationalizing Haldia, Dhamra, Vizag & Mongla/Chattogram Access',
      question:
        'Over-dependence on congested, shallow-draft Kolkata port delays Nepali containers for weeks and escalates demurrage fines. Assess operationalizing alternative deep-sea ports—Visakhapatnam, Dhamra, Mongla, and Chattogram—for Nepal’s third-country trade.',
      introduction:
        'For a landlocked Himalayan economy, diverse multi-port maritime competition is just as strategic as paved domestic highways.',
      sections: [
        [
          '1. Bottlenecks at Historic Kolkata Dependence',
          'Kolkata’s riverine silt limits large mother vessels, triggering transshipment delays and costly port congestion surcharges—while procedural roadblocks along the Phulbari–Banglabandha corridor still constrain Bangladesh port access despite bilateral transit pacts.',
        ],
        [
          '2. Activating Deep-Sea Rail-Linked Corridors & Electronic Cargo Tracking',
          'Scale direct containerized block-trains from Birgunj and Biratnagar ICPs into deep-draft **Visakhapatnam (Vizag)** and **Dhamra/Mundra** via full **Electronic Cargo Tracking Systems (ECTS)** waiving redundant Indian customs escorts; upgrade the Kakarbhitta–Panitanki–Banglabandha–Mongla multimodal corridor under BBIN motor-vehicle rules to slash eastern Nepal export times.',
        ],
      ],
      conclusion:
        'ECTS-sealed rail connectivity to deep-draft Vizag, Dhamra, and Bangladeshi ports breaks Nepal’s single-port congestion vulnerability.',
    },
    ne: {
      title: 'कलकत्ता निर्भरता घटाउँदै हल्दिया, धाम्रा, विशाखापट्टनम र मोङ्गला/चट्टोग्राम बन्दरगाह पहुँच विस्तार',
      question:
        'भिडभाडयुक्त र कम गहिराइको कलकत्ता बन्दरगाहमाथिको अत्यधिक निर्भरताले नेपाली कन्टेनर हप्तौँ अड्किँदा उच्च डिमरेज शुल्क तिर्नुपरेको छ । भूपरिवेष्ठित नेपालका लागि गहिरा वैकल्पिक बन्दरगाह सञ्चालनका व्यावहारिक उपाय लेख्नुहोस् ।',
      introduction:
        'बहु–बन्दरगाह प्रतिस्पर्धा र छरितो रेल–ट्रान्जिट सञ्जालबिना नेपालको तेस्रो मुलुक व्यापार लागत कहिल्यै घट्न सक्दैन ।',
      sections: [
        [
          '१. कलकत्ता बन्दरगाह एकाधिकार र बंगलादेश मार्गको अवरोध',
          'कलकत्तामा ठुला मदर–भेसेल नपस्ने र ढिलो जाँचले डिमरेज खर्च बढ्नुका साथै बंगलादेशको मोङ्गला–चट्टोग्राम उपयोगका लागि फुलबारी–बङ्गलाबन्ध करिडोरको भन्सार–सडक प्रक्रिया अझै झन्झटिलो छ ।',
        ],
        [
          '२. ECTS युक्त प्रत्यक्ष रेल सञ्जाल र BBIN करिडोर सक्रियता',
          'वीरगन्ज र विराटनगर ICP बाट गहिरो बन्दरगाह **विशाखापट्टनम र धाम्रा** सम्म विद्युतीय कार्गो ट्र्याकिङ (ECTS) सहित सिधा ब्लक–ट्रेन विस्तार गरी अनावश्यक कागजी एस्कर्ट हटाउने तथा पूर्वी नेपालका लागि काँकडभिट्टा–बङ्गलाबन्ध–मोङ्गला मार्गलाई BBIN मोटर सम्झौताअनुरूप सहज बनाइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'ECTS प्रविधिमा आधारित बहु–बन्दरगाह रेल सञ्जालले नेपालको पारवहन लागत र समय दुवैमा उल्लेखनीय कटौती गर्दछ ।',
    },
    rubric: [
      ['Contrasted shallow/congested Kolkata demurrage penalties with Phulbari-Banglabandha hurdles.', 'कलकत्ता डिमरेज समस्या र बंगलादेश करिडोर बाधा औँल्याइएको ।'],
      ['Recommended ECTS container block-trains to Vizag/Dhamra plus BBIN Mongla upgrades.', 'ECTS रेल कन्टेनर, विशाखापट्टनम/धाम्रा र मोङ्गला सुदृढीकरण सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3161',
    subject: 'Export Finance & SME Trade',
    marks: 5,
    sourceTitle: 'NTIS Trade Finance & Export Credit Guarantee Mechanisms',
    sourcePath: PF_PDF,
    en: {
      title: 'Reforming Nepal’s Export-Import Bank / Trade Finance Guarantee Mechanisms for First-Time Exporters',
      question:
        'Small Nepalese apparel, software, coffee, and handmade-paper producers struggle to accept big foreign orders because commercial banks reject Letters of Credit (LCs) or overseas buyer-default risk without urban real-estate collateral. Design modern export-trade finance.',
      introduction:
        'Collateral-obsessed traditional banking strangles talented first-time exporters before their maiden international container ever leaves Birgunj.',
      sections: [
        [
          '1. Missing Export-Working-Capital & Buyer-Risk Insurance',
          'Without an operational **Export-Import (EXIM) Credit Facility** or affordable export-credit insurance, SMEs cannot obtain pre-shipment working capital against confirmed foreign purchase orders or hedge buyer bankruptcy across Europe and North America.',
        ],
        [
          '2. Pre-Shipment Order Financing & Export Credit Guarantee Window',
          'Create a dedicated **Nepal Export Credit Guarantee Window** under Deposit & Credit Guarantee Fund (DCGF) insuring 75%–80% of commercial banks’ non-collateral *Pre-Shipment Packing Credit* backed purely by verified foreign buyer LCs/POs; introduce automated foreign currency export-receivables factoring; and streamline NRB’s e-commerce/courier small-parcel ($5,000) dollar settlement.',
        ],
      ],
      conclusion:
        'Order-backed packing-credit guarantees and small-parcel fintech settlement empower Nepal’s creative SMEs to sell directly to the world.',
    },
    ne: {
      title: 'नवप्रवेशी निर्यातकर्ताका लागि निर्यात–आयात वित्त र व्यापार ऋण जमानी (Export Credit Guarantee) सुधार',
      question:
        'कपडा, कफी, हस्तनिर्मित कागज र सफ्टवेयर बनाउने साना नेपाली उद्यमीहरूले सहरको घरजग्गा धितो नहुँदा बैङ्कबाट पूर्व–निर्यात चालु पुँजी र विदेशी क्रेता जोखिम बिमा नपाएर ठुला अर्डर गुमाउने गरेका छन् । आधुनिक निर्यात वित्त उपाय लेख्नुहोस् ।',
      introduction:
        'केवल घरजग्गा धितोमा सीमित बैङ्किङ प्रणालीले नवप्रवेशी निर्यातकर्ताको विश्व बजार प्रवेशलाई सुरुमै रोकिदिन्छ ।',
      sections: [
        [
          '१. पूर्व–निर्यात चालु पुँजी र विदेशी क्रेता जोखिमको खाडल',
          'समर्पित एक्जिम (EXIM) सुविधा वा क्रेता–टाट पल्टिने जोखिम बिमा नहुँदा बैङ्कहरूले विदेशी खरिद अर्डर (PO/LC) को आधारमा चालु पुँजी कर्जा दिन मान्दैनन् ।',
        ],
        [
          '२. अर्डर–आधारित प्याकिङ क्रेडिट जमानी र साना पार्सल भुक्तानी सहजता',
          'निक्षेप तथा कर्जा सुरक्षण कोषमातहत प्रमाणित विदेशी LC/अर्डरको आधारमा बैङ्कले दिने धितोरहित पूर्व–निर्यात कर्जाको ७५%–८०% जमानी लिने छुट्टै "निर्यात ऋण सुरक्षण सञ्झ्याल" बनाउने, ई–कमर्समार्फत $५,००० मुनिका साना पार्सलको डलर भुक्तानी र कुरियर भन्सार सरलीकरण गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'अर्डर–आधारित प्याकिङ क्रेडिट जमानी र सरल ई–कमर्स पार्सल भुक्तानीले साना नेपाली उद्यमीलाई विश्व बजारसँग सिधै जोड्दछ ।',
    },
    rubric: [
      ['Diagnosed real-estate collateral barriers blocking packing credit against valid foreign POs/LCs.', 'घरजग्गा धितो बाध्यताले पूर्व–निर्यात पुँजी र अर्डर गुम्ने औँल्याइएको ।'],
      ['Proposed 75-80% DCGF export packing-credit guarantees, receivables factoring, and parcel FX ease.', 'निर्यात ऋण जमानी, फ्याक्टरिङ र साना पार्सल डलर सफाइ सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3162',
    subject: 'Urban Economy & Tourism',
    marks: 5,
    sourceTitle: 'Urban Nightlife Economy & Safe Municipal Street Management',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Unlocking Nighttime Economy, Pedestrian Markets & Cultural Gastronomy Zones Safely in Nepali Cities',
      question:
        'Most Nepalese cities go eerily dark by 8:30 PM due to blanket police shutters and poor street lighting—wasting tourism spend, evening youth jobs, and urban vibrancy. Assess how controlled *Nighttime Economy* zones boost urban GDP safely.',
      introduction:
        'Shutting down entire city centers at sunset drains hospitality tax revenues while shifting evening gatherings into unregulated back-alleys.',
      sections: [
        [
          '1. Security-Only Bans vs Measured Evening Vitality',
          'Blanket 9 PM curfews across Lakeside, Thamel, Patan, or Biratnagar slash restaurant, transit, and street-vendor revenues; meanwhile, lack of dark-alley LED lighting, late-night electric buses, and decibel-regulated acoustic zoning previously caused noise complaints.',
        ],
        [
          '2. Designing Safe Pedestrian Night Markets & Gastronomy Streets',
          'Notify zoned **24-Hour / Late-Night Tourism & Gastronomy Corridors** (like regulated Thamel/Lakeside, Newari *Khaja* heritage lanes, and Terai seasonal night bazaars) equipped with bright CCTV/LED lighting, acoustic glass-sound limits protecting nearby homes, regular late-night municipal electric shuttle loops, and trained joint municipal-tourist police patrols.',
        ],
      ],
      conclusion:
        'Well-lit, transit-served pedestrian night zones expand service-sector youth employment safely without disturbing residential sleep.',
    },
    ne: {
      title: 'नेपाली सहरमा सुरक्षित रात्रिकालीन अर्थतन्त्र, पैदल बजार र सांस्कृतिक पाककला क्षेत्र प्रवर्द्धन',
      question:
        'सडक बत्ती, रात्रि यातायात अभाव र प्रशासनिक सटर–बन्दी नियमले राति ८:३० बजे नै नेपाली सहर सुत्ने हुँदा पर्यटन खर्च र सेवा क्षेत्रको रोजगारी खुम्चिएको छ । सुरक्षित रात्रिकालीन अर्थतन्त्र (Nighttime Economy) प्रवर्द्धनका उपाय लेख्नुहोस् ।',
      introduction:
        'नियन्त्रित र सुरक्षित रात्रिकालीन बजारले सहरको राजस्व, युवा रोजगारी र पर्यटकको बसाइँ अवधि उल्लेख्य रूपमा बढाउँछ ।',
      sections: [
        [
          '१. एकमुष्ट सटर–बन्दीको आर्थिक नोक्सानी',
          'ठमेल, लेकसाइड र मुख्य सहर बेलुका चाँडै बन्द गरिँदा होटेल, रेस्टुरेन्ट, कलाकार र ट्याक्सी व्यवसायको आम्दानी घट्ने तथा नियमनबाहिरको अनौपचारिक गतिविधि बढ्ने गर्दछ ।',
        ],
        [
          '२. सुरक्षित पैदल रात्रि बजार र आवासीय ध्वनि–सन्तुलन',
          'आवासीय क्षेत्रको निद्रामा असर नपर्ने गरी ध्वनि मापदण्ड (Decibel Limit), पर्याप्त LED बत्ती र CCTV सहित तोकिएका पर्यटकीय तथा सांस्कृतिक पाककला (Gastronomy) पैदल गल्लीलाई राति अबेर/२४सै घण्टा खुला गर्ने; साथै रात्रिकालीन विद्युतीय बस र संयुक्त नगर–पर्यटक प्रहरी गस्ती व्यवस्था गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'उज्यालो, ध्वनि–नियन्त्रित र सुरक्षित सार्वजनिक यातायातयुक्त रात्रि करिडोरले सहरी अर्थतन्त्रमा नयाँ जीवन्तता र रोजगारी सिर्जना गर्दछ ।',
    },
    rubric: [
      ['Critiqued blanket early shutdowns sacrificing hospitality spend and late-shift jobs.', 'चाँडो सटर–बन्दीले पर्यटन आय र रोजगारी गुमेको विश्लेषण गरिएको ।'],
      ['Recommended zoned bright CCTV pedestrian lanes, decibel limits, and late electric shuttles.', 'LED/CCTV क्षेत्र, ध्वनि सीमा र रात्रि विद्युतीय बस सुझाइएको ।'],
    ],
  }),
];
