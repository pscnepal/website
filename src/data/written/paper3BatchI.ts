import { p3Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const FIN_PDF = '/materials/public-procurement-fiscal-act.pdf';
const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';
const SO_PDF = '/materials/psc-section-officer-syllabus.pdf';
const FED_PDF = '/materials/nepal-parichaya-federal-structure.pdf';
const CORR_PDF = '/materials/corruption-prevention-act-2059.pdf';
const GG_PDF = '/materials/good-governance-act-2064.pdf';
const LGOA_PDF = '/materials/local-government-operation-act-2074.pdf';

export const PAPER_3_BATCH_I_QUESTIONS: WrittenQuestion[] = [
  p3Q({
    id: 'PSC-WR-3216',
    subject: 'Macroeconomics & Productivity',
    marks: 10,
    sourceTitle: 'Sixteenth Plan & Total Factor Productivity (TFP) Growth Diagnostics',
    sourcePath: SO_PDF,
    en: {
      title: 'Nepal’s Low Total Factor Productivity (TFP): Factor Accumulation vs Innovation Deficit',
      question:
        'Nepal achieves 3%–5% GDP growth largely through remittance-fueled consumption and factor accumulation rather than Total Factor Productivity (TFP). Diagnose why TFP stagnates across Nepali firms and farms and outline productivity-led reforms.',
      introduction:
        'Sustained 7%+ growth toward middle-income status requires squeezing higher output from each unit of capital and labor—not merely pouring concrete or exporting youths.',
      sections: [
        [
          '1. Causes of Stagnant TFP',
          '**Resource Misallocation**: Banking credit funnels overwhelmingly into speculative real estate and import trade rather than manufacturing machinery or R&D.',
          '**Logistics & Energy Friction**: Unreliable industrial voltage, steep hill haulage costs, and fragmented land terraces keep factory unit costs above regional peers.',
          '**Human Capital Attrition**: Skilled technicians emigrate abroad right after gaining experience, leaving domestic firms stuck with low-skill turnover.',
        ],
        [
          '2. Productivity-Led Structural Reforms',
          'Tie concessional credit and fiscal tax shields strictly to **Verified Capital-Equipment Upgrades, Factory Automation & Export Intensity**.',
          'Slash industrial logistics drag by upgrading East–West freight corridors, reliable 33kV/132kV factory feeders, and automated dry ports.',
          'Institutionalize **University–Industry R&D Vouchers** and dual industry apprenticeships to turn domestic youth skills into firm-level efficiency.',
        ],
      ],
      conclusion:
        'Shifting capital out of land speculation into technology-backed manufacturing, reliable industrial grids, and skilled apprenticeships unlocks high-TFP growth.',
    },
    ne: {
      title: 'नेपालको न्यून कुल उत्पादकत्व (TFP): रेमिट्यान्स उपभोगबाट नवप्रवर्तन–आधारित वृद्धि',
      question:
        'नेपालको आर्थिक वृद्धि पुँजी र श्रमको दक्षता (TFP) बाट नभई रेमिट्यान्स उपभोग र जग्गा लगानीमा टिकेको छ । नेपाली अर्थतन्त्रमा कुल उत्पादकत्व कम हुनुका कारण र सुधार उपाय लेख्नुहोस् ।',
      introduction:
        'दीर्घकालीन ७%+ आर्थिक वृद्धिका लागि केवल इँटा–सिमेन्ट थुपारेर पुग्दैन; प्रविधि, कौशल र व्यवस्थापकीय दक्षताबाट प्रतिइकाइ उत्पादन बढाउनु पर्दछ ।',
      sections: [
        [
          '१. उत्पादकत्व स्थिर रहनुका कारण',
          '**स्रोतको गलत विनियोजन**: बैंक कर्जा उद्योग–नवप्रवर्तनको सट्टा जग्गा सट्टाबाजी र आयात व्यापारमा थुप्रिएको छ ।',
          '**औद्योगिक र ऊर्जा घर्षण**: अनियमित औद्योगिक भोल्टेज, महँगो ढुवानी र दक्ष जनशक्तिको विदेश पलायनले उत्पादन लागत बढाएको छ ।',
        ],
        [
          '२. उत्पादकत्व–केन्द्रित सुधार',
          'सहुलियत कर्जा र कर छुट **मेसिनरी आधुनिकीकरण तथा निर्यात उत्पादकत्व** सँग जोडी भरपर्दो औद्योगिक फिडर र सुख्खा बन्दरगाहबाट ढुवानी लागत घटाइनुपर्छ ।',
          'विश्वविद्यालय–उद्योग **संयुक्त अनुसन्धान भौचर** र प्रशिक्षार्थी कार्यक्रमबाट स्वदेशी उद्यममा प्रविधि र सीप टिकाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'जग्गा सट्टाबाजीबाट प्रविधि–आधारित उत्पादन, भरपर्दो ऊर्जा र सीप विकासमा पुँजी मोड्दा नेपालको कुल उत्पादकत्व (TFP) तीव्र गतिमा बढ्दछ ।',
    },
    rubric: [
      ['Diagnosed real-estate credit bias, industrial power/logistics drag, and skill drain.', 'जग्गा कर्जा, ऊर्जा–ढुवानी लागत र दक्ष पलायनको विश्लेषण गरिएको ।'],
      ['Recommended productivity-tied credit, reliable feeders, and industry R&D vouchers.', 'उत्पादकत्व–आबद्ध कर्जा, भरपर्दो फिडर र R&D भौचर सुझाइएको ।'],
    ],
  }),

  p3Q({
    id: 'PSC-WR-3217',
    subject: 'Macroeconomics & Monetary Policy',
    marks: 5,
    sourceTitle: 'NRB Monetary Policy — REER Appreciation & Remittance Dutch Disease',
    sourcePath: FIN_PDF,
    en: {
      title: 'Managing Real Effective Exchange Rate (REER) Appreciation Under Remittance Inflows',
      question:
        'Because Nepal pegs the Rupee at 1.60 NPR/INR while remittance inflows and higher domestic inflation outpace Indian prices, Nepal’s Real Effective Exchange Rate (REER) appreciates—hurting exports. Explain this mechanism and policy remedies.',
      introduction:
        'An appreciating REER makes Nepali goods look expensive globally while making foreign imports artificially cheap inside domestic stores.',
      sections: [
        [
          '1. How Peg + Higher Inflation Erode Competitiveness',
          'When Nepal’s domestic wage and food inflation runs faster than India’s under a fixed nominal 1.60 peg, Nepal’s **real exchange rate rises**, squeezing domestic garments, agro-processors, and hotels against cheaper Indian imports.',
        ],
        [
          '2. Structural Supply-Side Defenses',
          'Keep inflation tightly anchored near Indian CPI via **coordinated monetary-supply discipline**, cut **port/energy transaction costs** to offset real appreciation, and channel remittances from real estate into productive agro/hydro machinery.',
        ],
      ],
      conclusion:
        'Matching Indian inflation through supply-chain efficiency preserves external competitiveness without destabilizing the trusted NPR–INR peg.',
    },
    ne: {
      title: 'रेमिट्यान्स र मूल्यवृद्धिबीच वास्तविक विनिमय दर (REER) अधिमूल्यनको निर्यात असर',
      question:
        'नेपाल–भारत १.६० स्थिर विनिमय दर हुँदा नेपालमा मूल्यवृद्धि भारतभन्दा उच्च हुँदा वास्तविक विनिमय दर (REER) महँगो भई निर्यात कसरी घट्छ ? कारण र समाधान लेख्नुहोस् ।',
      introduction:
        'नाममात्रको विनिमय दर स्थिर रहे पनि आन्तरिक महँगी छिटो बढ्दा स्वदेशी वस्तु विदेशी बजारमा महँगो र आयातित वस्तु सस्तो पर्न जान्छ ।',
      sections: [
        [
          '१. प्रतिस्पर्धात्मकता ह्रास हुने संयन्त्र',
          'रेमिट्यान्स–प्रेरित उपभोग र ज्याला–मूल्यवृद्धि भारतभन्दा बढी हुँदा **REER अधिमूल्यन** भई नेपाली गार्मेन्ट, कृषि र उद्योग सस्तो आयातसँग टिक्न कठिन हुन्छ ।',
        ],
        [
          '२. आपूर्ति र मुद्रास्फीति सन्तुलन उपाय',
          'स्थिर विनिमय दर नहल्लाई **मुद्रास्फीति भारतकै हाराहारीमा नियन्त्रण** गर्ने तथा ऊर्जा–ढुवानी लागत घटाई उत्पादकत्व बढाएर निर्यात प्रतिस्पर्धा जोगाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'आपूर्ति सुधार र मूल्यस्थिरताले १.६० को स्थिर दर जोगाउँदै स्वदेशी उत्पादनको निर्यात क्षमता सुरक्षित राख्दछ ।',
    },
    rubric: [
      ['Explained nominal peg + inflation differential driving real REER appreciation cleanly.', 'स्थिर दर र मुद्रास्फीति अन्तरबाट REER अधिमूल्यन स्पष्ट पारिएको ।'],
      ['Proposed inflation anchoring and non-exchange-rate logistics/productivity gains.', 'मूल्य नियन्त्रण र ढुवानी–उत्पादकत्व सुधार सुझाइएको ।'],
    ],
  }),

  p3Q({
    id: 'PSC-WR-3218',
    subject: 'Macroeconomics & Monetary Policy',
    marks: 5,
    sourceTitle: 'NRB Monetary Operations — Interest Rate Corridor (IRC) & SDF Friction',
    sourcePath: FIN_PDF,
    en: {
      title: 'Improving NRB’s Interest Rate Corridor (IRC) & Monetary Policy Transmission Speed',
      question:
        'Even when Nepal Rastra Bank lowers its Bank Rate or Standing Deposit Facility (SDF) rate inside its Interest Rate Corridor (IRC), commercial loan rates fall sluggishly and interbank rates drift outside bands. Explain transmission lags.',
      introduction:
        'Effective central banking relies on fast predictable pass-through from policy policy rates to interbank call money and SME lending rates.',
      sections: [
        [
          '1. Causes of Sluggish Transmission',
          'Long **fixed-term deposit lock-ins** (~55% of bank deposits) prevent banks from repricing liabilities rapidly, while high NPL caution and rigid spread ceilings make treasurers hoard liquidity inside SDF rather than lending.',
        ],
        [
          '2. Sharpening Corridor Operations',
          'Conduct **active daily Fine-Tuning Repos/Reverse Repos** keeping weighted interbank rates tight around the Policy Rate, link commercial loans transparently to **monthly dynamic Base Rates**, and deepen secondary T-Bill/bond trading.',
        ],
      ],
      conclusion:
        'Active daily open-market tuning and transparent base-rate resets accelerate monetary easing to productive businesses.',
    },
    ne: {
      title: 'नेपाल राष्ट्र बैंकको ब्याजदर करिडोर (IRC) र मौद्रिक नीति प्रसारणको सुस्तता',
      question:
        'राष्ट्र बैंकले नीतिगत दर र स्थायी निक्षेप सुविधा (SDF) घटाउँदा पनि वाणिज्य बैंकको कर्जा ब्याजदर छिटो नघट्नु र अन्तर–बैंक दर विचलन हुनुका कारण र सुधार लेख्नुहोस् ।',
      introduction:
        'केन्द्रीय बैंकको नीतिगत सङ्केत वास्तविक उद्यमीको कर्जा ब्याजदरसम्म छिटो पुग्दा मात्र आर्थिक मन्दी वा मुद्रास्फीति नियन्त्रण प्रभावकारी हुन्छ ।',
      sections: [
        [
          '१. प्रसारण ढिलाइका कारण',
          'बैंक निक्षेपको ठूलो हिस्सा लामो **मुद्दती निक्षेप (Fixed Deposit)** मा अड्कनु, निष्क्रिय कर्जाको डरले बैंकहरू SDF मै पैसा थुपार्नु र सक्रिय दोस्रो ऋणपत्र बजार नहुनु मुख्य कारण हुन् ।',
        ],
        [
          '२. करिडोर सुधार उपाय',
          'दैनिक सक्रिय **रिपो/रिभर्स–रिपो खुला बजार कारोबार**, मासिक गतिशील **आधार दर (Base Rate)** समायोजन र सरकारी ऋणपत्रको सक्रिय दोस्रो बजार विकास गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'सक्रिय दैनिक खुला बजार कारोबार र पारदर्शी आधार दरले मौद्रिक नीतिलाई वास्तविक अर्थतन्त्रमा छिटो पुर्याउँछ ।',
    },
    rubric: [
      ['Identified fixed-deposit maturity lag and NPL aversion parking cash in SDF.', 'मुद्दती निक्षेप अवधि र SDF मा रकम थुप्रिने कारण देखाइएको ।'],
      ['Proposed active fine-tuning OMO, dynamic base rates, and bond markets.', 'दैनिक OMO, गतिशील आधार दर र ऋणपत्र बजार सुझाइएको ।'],
    ],
  }),

  p3Q({
    id: 'PSC-WR-3219',
    subject: 'Public Finance & Fiscal Policy',
    marks: 10,
    sourceTitle: 'FCGO Treasury Single Account (TSA) & Idle Subnational Cash Balances',
    sourcePath: FIN_PDF,
    en: {
      title: 'Eliminating Idle Provincial & Local Cash Pools Inside Nepal’s Treasury Single Account',
      question:
        'At any quarter, tens of billions sit idle across 753 local and 7 provincial treasury accounts while the federal government simultaneously borrows expensive T-Bills to pay pensions. Analyze this cash-management paradox and recommend TSA reforms.',
      introduction:
        'Fragmented cash parking drives unnecessary public borrowing costs even when aggregate public sector balances show positive liquidity.',
      sections: [
        [
          '1. Causes of the Cash-Management Paradox',
          'Unspent federal grants transferred quarterly remain parked across commercial-bank local accounts earning zero federal treasury offset, while slow Ashadh capital execution freezes balances until fiscal year-end.',
        ],
        [
          '2. Unified Active Treasury Sweeping',
          'Link federal **TSA, Provincial TSA, and municipal SuTRA bank ledgers** under FCGO real-time visibility so **just-in-time cash releases** flow purely as physical contractor invoices verify.',
          'Allow **Overnight Zero-Balance Commercial Bank Sweeps** returning idle subnational balances into NRB’s Consolidated Treasury overnight—while preserving guaranteed electronic withdrawal rights.',
        ],
      ],
      conclusion:
        'Real-time cash sweeping and invoice-linked releases slash federal short-term T-Bill interest bills without infringing subnational spending autonomy.',
    },
    ne: {
      title: 'एकल कोष खाता (TSA) र प्रदेश–स्थानीय खातामा थुप्रिने निष्क्रिय नगद मौज्दात व्यवस्थापन',
      question:
        'प्रदेश र ७५३ स्थानीय तहका खातामा अर्बौँ रकम निष्क्रिय बसिरहँदा सङ्घीय सरकारले महँगो ब्याजमा ट्रेजरी बिल उठाउनुपर्ने विरोधाभास कसरी अन्त्य गर्ने ? नगद व्यवस्थापन सुधार लेख्नुहोस् ।',
      introduction:
        'सरकारी क्षेत्रभित्रै एक हातमा निष्क्रिय नगद थुप्रिने र अर्को हातमा आन्तरिक ऋणको ब्याज तिर्नुपर्ने अवस्था आधुनिक कोष व्यवस्थापनको कमजोरी हो ।',
      sections: [
        [
          '१. नगद विरोधाभासको जड',
          'त्रैमासिक अनुदान अग्रिम सार्दा निर्माण खर्च ढिलो भई वाणिज्य बैंकका स्थानीय खातामा रकम महिनौँ निष्क्रिय रहनु मुख्य कारण हो ।',
        ],
        [
          '२. वास्तविक–समय नगद स्वीपिङ र बिल–आधारित निकासा',
          'सङ्घ, प्रदेश र स्थानीय सूत्र (SuTRA) लाई महालेखा नियन्त्रक (FCGO) को **रियल–टाइम TSA ड्यासबोर्ड** मा जोडी **बिल प्रमाणित हुँदा मात्र तत्काल निकासा (Just-in-Time)** गरिनुपर्छ ।',
          'स्थानीय स्वायत्त खर्च अधिकार सुरक्षित राख्दै रात्रिकालीन निष्क्रिय मौज्दात **स्वचालित स्वीपिङ (Zero-Balance Sweep)** बाट केन्द्रीय कोषमा उपयोग गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'रियल–टाइम स्वीपिङ र कामको बिल–आधारित निकासाले अनावश्यक आन्तरिक ऋण र ब्याज खर्च करोडौँ बचाउँछ ।',
    },
    rubric: [
      ['Exposed aggregate public cash paradox raising T-Bill interest bills unnecessarily.', 'निष्क्रिय मौज्दात र महँगो T-Bill ऋणको विरोधाभास देखाइएको ।'],
      ['Proposed just-in-time invoice releases and zero-balance overnight sweeping.', 'बिल–आधारित निकासा र रात्रिकालीन स्वीपिङ सुझाइएको ।'],
    ],
  }),

  p3Q({
    id: 'PSC-WR-3220',
    subject: 'Public Finance & Fiscal Policy',
    marks: 5,
    sourceTitle: 'Tax Base Broadening — Corporate Exemptions & Minimum Alternate Tax (MAT)',
    sourcePath: FIN_PDF,
    en: {
      title: 'Expanding Nepal’s Narrow Corporate Tax Base Through Minimum Alternate Tax (MAT) Discipline',
      question:
        'Large profitable conglomerates exploit layered tax holidays, accelerated depreciation, and transfer pricing to declare perpetual tax losses while salaried workers pay progressive PAYE faithfully. Evaluate MAT and tax-expenditure audits.',
      introduction:
        'Opaque corporate tax exemptions erode both fiscal revenue and horizontal tax fairness.',
      sections: [
        [
          '1. Base Erosion & Tax Expenditure Blind Spots',
          'Nepal’s Ministry of Finance grants overlapping statutory exemptions without publishing an annual **Tax Expenditure Budget** estimating lost billions.',
        ],
        [
          '2. Annual Tax-Expenditure Audits & Clean MAT',
          'Publish an explicit **Tax Expenditure Statement** alongside every Jestha 15 Finance Bill, sunset un-audited industry rebates after 5 years, and enforce a **2% Minimum Alternate Tax (MAT)** on book-profits of perpetual zero-tax entities.',
        ],
      ],
      conclusion:
        'Transparent tax-expenditure accounting and clean MAT rules protect fiscal fairness between corporations and ordinary wage earners.',
    },
    ne: {
      title: 'कर्पोरेट कर छुट कटौती र न्यूनतम वैकल्पिक कर (MAT) मार्फत प्रत्यक्ष कर विस्तार',
      question:
        'ठूला कम्पनीहरूले अनेक छुट र ह्रासकट्टी देखाएर वर्षौँसम्म शून्य कर तिर्ने तर तलबभोगी कर्मचारीले नियमित आयकर तिर्नुपर्ने असमानता सुधार्न ‘न्यूनतम वैकल्पिक कर (MAT)’ र कर–खर्च अडिट कसरी लागू गर्ने ?',
      introduction:
        'अनुमानहीन कर छुट र बहु–सुविधाले करको आधार साँघुरो पारी बजेटमा आयात करप्रतिको निर्भरता बढाएको छ ।',
      sections: [
        [
          '१. कर आधार क्षयीकरण',
          'वार्षिक बजेटसँगै **कर–खर्च (Tax Expenditure) विवरण** सार्वजनिक नहुँदा कति अर्ब छुट दिइयो र त्यसले कति रोजगारी सिर्जना गर्यो भन्ने लेखाजोखा छैन ।',
        ],
        [
          '२. कर–खर्च अडिट र प्रभावकारी MAT',
          'जेठ १५ मै **कर–खर्च प्रतिवेदन** अनिवार्य पेस गरी ५ वर्ष नाघेका निष्क्रिय छुट खारेज गर्ने र नाफामा रहेका शून्य–कर कम्पनीमा पुस्तक नाफाको **२% न्यूनतम वैकल्पिक कर (MAT)** लगाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'कर–खर्च पारदर्शिता र MAT अनुशासनले करदाताबीचको समता र आन्तरिक प्रत्यक्ष राजस्व दुवै सुदृढ गर्दछ ।',
    },
    rubric: [
      ['Critiqued hidden corporate tax holidays vs faithful salaried PAYE compliance.', 'गुप्त कर्पोरेट छुट र तलबभोगी करदाताबीचको असमानता देखाइएको ।'],
      ['Proposed mandatory Tax-Expenditure Statements, sunsets, and 2% book-profit MAT.', 'कर–खर्च प्रतिवेदन, समय–समाप्ति र २% MAT सुझाइएको ।'],
    ],
  }),

  p3Q({
    id: 'PSC-WR-3221',
    subject: 'Trade & External Sector',
    marks: 10,
    sourceTitle: 'Non-Tariff Barriers (NTBs) & Lab Certification Friction With India & China',
    sourcePath: SO_PDF,
    en: {
      title: 'Overcoming Non-Tariff Barriers (NTBs) & Lab Rejections Blocking Nepali Agro & Industrial Exports',
      question:
        'Even where Nepal enjoys zero-duty access under bilateral trade treaties, Nepali ginger, orthodox tea, cardamom, and plywood face sudden import bans, quarantine bottlenecks, and BIS/FSSAI rejections at borders. Design a trade-facilitation breakthrough.',
      introduction:
        'For small landlocked exporters, non-tariff barriers—not customs tariff percentages—act as the decisive wall blocking regional markets.',
      sections: [
        [
          '1. Persistent NTB Bottlenecks',
          'Trucks rot along Panitanki and Raxaul borders awaiting Kolkata/Lucknow lab clearances because Nepali domestic lab certificates lack Indian FSSAI/BIS Mutual Recognition.',
          'Sudden seasonal Indian export restrictions (*e.g., palm oil rules-of-origin audits or BIS quality orders*) halt factory lines overnight.',
        ],
        [
          '2. Mutual Recognition & Border Quality Labs',
          'Negotiate binding **Mutual Recognition Agreements (MRAs)** accrediting Nepal’s upgraded DFTQC and NBSM border labs directly under **SAARC/India BIS & FSSAI standards**.',
          'Establish **Joint Border Integrated Plant-Quarantine Desks** clearing perishable ginger, tea, and vegetables within 24 hours.',
          'Diversify value-added exports toward **EU, Middle East, and East Asian organic/specialty markets** reducing single-corridor vulnerability.',
        ],
      ],
      conclusion:
        'Accredited border testing labs backed by binding bilateral MRAs turn perishable Himalayan produce into reliable foreign exchange.',
    },
    ne: {
      title: 'नेपाली कृषि र औद्योगिक निर्यातमा गैर–भन्सार अवरोध (NTBs) र प्रयोगशाला समस्या समाधान',
      question:
        'द्विपक्षीय सन्धिमा भन्सार शून्य भए पनि नेपाली अदुवा, अलैँची, चिया र प्लाईउड भारतीय BIS/FSSAI तथा क्वारेन्टाइन जाँचमा नाकामै अड्किने गरेका छन् । गैर–भन्सार अवरोध हटाउने उपाय लेख्नुहोस् ।',
      introduction:
        'भूपरिवेष्टित नेपालका लागि भन्सार दरभन्दा सीमानाकामा हुने प्रयोगशाला अस्वीकृति र गुणस्तर प्रमाणपत्र विवाद नै निर्यात विस्तारको मुख्य बाधक हो ।',
      sections: [
        [
          '१. गैर–भन्सार अवरोधका रूप',
          'नेपाली प्रयोगशालाको प्रतिवेदन भारतमा मान्य नहुँदा कोल्काता–लखनऊ परीक्षण कुर्नुपर्दा हरिया तरकारी र अदुवा नाकामै सड्ने गरेका छन् ।',
        ],
        [
          '२. पारस्परिक मान्यता (MRA) र नाकामै मान्यताप्राप्त ल्याब',
          'भारत र चीनसँग **द्विपक्षीय गुणस्तर पारस्परिक मान्यता सम्झौता (MRA)** गरी काँकडभिट्टा–वीरगञ्ज–भैरहवा नाकामै अन्तर्राष्ट्रिय मान्यताप्राप्त **संयुक्त क्वारेन्टाइन तथा BIS/FSSAI ल्याब** स्थापना गरिनुपर्छ ।',
          'एकल बजार निर्भरता घटाउन खाडी, युरोप र पूर्वी एसियामा **अर्गानिक–विशिष्ट निर्यात** विस्तार गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'नाकामै मान्यताप्राप्त ल्याब र पारस्परिक मान्यता सम्झौताले नेपाली किसान र उद्योगको निर्यात लागत र जोखिम ह्वात्तै घटाउँछ ।',
    },
    rubric: [
      ['Identified missing BIS/FSSAI mutual recognition and distant-lab truck delays.', 'BIS/FSSAI मान्यता अभाव र टाढाको ल्याब ढिलाइ देखाइएको ।'],
      ['Proposed binding bilateral MRAs, accredited ICP border labs, and market diversification.', 'द्विपक्षीय MRA, नाकामै ल्याब र बजार विविधीकरण सुझाइएको ।'],
    ],
  }),

  p3Q({
    id: 'PSC-WR-3222',
    subject: 'Banking & Financial Sector',
    marks: 10,
    sourceTitle: 'NRB Financial Stability — High Credit-to-GDP Ratio vs Low Real Growth',
    sourcePath: FIN_PDF,
    en: {
      title: 'The Credit-to-GDP Paradox: Why > 95% Private Credit Fails to Yield Rapid GDP Growth in Nepal',
      question:
        'Nepal’s private-sector credit-to-GDP ratio exceeds 95%—far higher than regional South Asian peers—yet real GDP growth lags below 5%. Analyze why heavy bank lending generates asset bubbles and import leaks rather than growth.',
      introduction:
        'Normally financial deepening accelerates industrialization; in Nepal, massive credit expansion inflated urban land prices and trade deficits instead.',
      sections: [
        [
          '1. Causes of Low Credit-to-Growth Multiplier',
          '**Working-Capital Overdraft & Land Speculation**: Over 65% of bank loans sit collateralized strictly against real estate, recycling into plot flips and consumer imports (*vehicles/electronics*).',
          '**Evergreening Distortions**: Rolling over stressed interest via fresh working-capital credit masks unproductive zombie firms while crowding out new startups.',
        ],
        [
          '2. Reorienting Credit to Real Output',
          'Enforce strict **Debt-Service-to-Income & Loan-to-Value caps** curbing speculative land leverage while widening **Project-Finance & Cash-Flow Lending** for factories and agro-cold chains.',
          'Deepen **Long-Term Corporate Bond & Private Equity** channels so long-gestation dams and cement lines stop mismatching short commercial deposits.',
        ],
      ],
      conclusion:
        'Pivoting bank balance sheets from real-estate overdraft flips to cash-flow manufacturing and corporate bonds restores credit’s growth multiplier.',
    },
    ne: {
      title: 'उच्च कर्जा–GDP अनुपात (९५%+) तर न्यून आर्थिक वृद्धि: नेपालको कर्जा उत्पादकत्व सङ्कट',
      question:
        'दक्षिण एसियामै उच्च कर्जा–GDP अनुपात हुँदा पनि नेपालमा आर्थिक वृद्धि ५% मुनि सीमित रहनुका कारण विश्लेषण गर्दै कर्जालाई वास्तविक उत्पादनमा मोड्ने उपाय लेख्नुहोस् ।',
      introduction:
        'वित्तीय विस्तारले औद्योगिक उत्पादन बढाउनुपर्नेमा नेपालमा बैंक कर्जाको ठूलो हिस्सा घरजग्गा मूल्यवृद्धि र आयातित उपभोगमा बगेको छ ।',
      sections: [
        [
          '१. कर्जाको न्यून आर्थिक प्रतिफलका कारण',
          '**जग्गा–केन्द्रित धितो कर्जा**: चालु पुँजी र ओभरड्राफ्ट कर्जा घरजग्गा किनबेच तथा आयात व्यापारमा घुम्ने तर कारखाना र प्रविधिमा कम जाने प्रवृत्ति छ ।',
          '**एभरग्रिनिङ**: बिग्रिएको कर्जालाई पुनः चालु पुँजी थपेर ढाकछोप गर्दा नयाँ उद्यमले पुँजी पाउन सकेका छैनन् ।',
        ],
        [
          '२. उत्पादनमुखी कर्जा रूपान्तरण',
          'जग्गामा कडा ऋण–मूल्य अनुपात (LTV) लागू गर्दै **नगद–प्रवाह र परियोजनामा आधारित कर्जा** तथा दीर्घकालीन **कर्पोरेट बन्ड बजार** विकास गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'सट्टाबाजी जग्गा र आयात कर्जा घटाई परियोजना–आधारित उत्पादनशील कर्जा र बन्ड बजार विस्तार गर्दा नै उच्च आर्थिक वृद्धि हासिल हुन्छ ।',
    },
    rubric: [
      ['Linked >95% credit-GDP ratio to real-estate collateral, imports, and evergreening.', 'जग्गा धितो, आयात र एभरग्रिनिङले कर्जा उत्पादकत्व घटाएको देखाइएको ।'],
      ['Proposed tight speculative LTV caps, cash-flow lending, and corporate bond depth.', 'सट्टाबाजी LTV कडाइ, नगद–प्रवाह कर्जा र बन्ड बजार सुझाइएको ।'],
    ],
  }),

  p3Q({
    id: 'PSC-WR-3223',
    subject: 'Banking & Financial Sector',
    marks: 5,
    sourceTitle: 'Secured Transactions Act 2063 — Movable Collateral & Cash-Flow Lending',
    sourcePath: FIN_PDF,
    en: {
      title: 'Unlocking Youth & SME Loans Without Land Collateral via Secured Transactions Registries',
      question:
        'Young IT engineers, women tailors, and commercial dairy farmers are locked out of bank loans because Nepali bankers insist on Kathmandu/city land collateral (*Jagga Dhito*). How can Movable-Asset Registries change this?',
      introduction:
        'Strict real-estate collateral dependency traps wealth inside landowning families while starving dynamic young entrepreneurs.',
      sections: [
        [
          '1. Limits of Land-Only Banking',
          'Bankers avoid machinery, receivables, inventory, or intellectual-property pledges due to slow foreclosure enforcement and thin movable registries.',
        ],
        [
          '2. Modernizing Secured Transactions (STR)',
          'Operationalize an automated **Online Movable Asset & Receivables Registry (Secured Transactions Act amendments)** letting SMEs pledge **factory equipment, unpaid corporate invoices, warehouse crop receipts, and verified SaaS export contracts** smoothly.',
        ],
      ],
      conclusion:
        'Enforceable online movable-asset registries turn invoices, tractors, and equipment—not just ancestral plots—into bankable credit keys.',
    },
    ne: {
      title: 'जग्गा धितोबाहेक चल–सम्पत्ति र नगद–प्रवाहका आधारमा युवा तथा साना उद्यमी कर्जा',
      question:
        'घरजग्गा धितो नहुँदा युवा आइटी उद्यमी र साना किसान बैंक कर्जाबाट वञ्चित हुने अवस्था हटाउन सुरक्षित कारोबार दर्ता (Secured Transactions Registry) प्रणाली कसरी उपयोगी हुन्छ ? लेख्नुहोस् ।',
      introduction:
        '‘जग्गा भए कर्जा, सीप मात्र भए वञ्चिति’ हुने बैंकिङ अभ्यास नबदलेसम्म समावेशी उद्यमशीलता सम्भव छैन ।',
      sections: [
        [
          '१. जग्गा धितो एकाधिकारका कारण',
          'मेसिनरी, मौज्दात वा प्राप्य बिल धितो राख्दा असुली कानुनी प्रक्रिया जटिल र अभिलेख कमजोर हुनु मुख्य बाधक हो ।',
        ],
        [
          '२. अनलाइन चल–सम्पत्ति दर्ता प्रणाली',
          'सुरक्षित कारोबार ऐन परिमार्जन गरी **अनलाइन चल–सम्पत्ति तथा प्राप्य–बिल दर्ता केन्द्र** सक्रिय पारे **कृषि गोदाम रसिद, कारखाना उपकरण र निर्यात बिल** धितोमै सहज कर्जा खुला गर्न सकिन्छ ।',
        ],
      ],
      conclusion:
        'विश्वसनीय चल–सम्पत्ति दर्ता र सहज असुली कानुनले पैतृक जग्गाबिना नै सिपयुक्त युवालाई बैंकिङ पुँजी दिलाउँछ ।',
    },
    rubric: [
      ['Identified land-collateral monopoly excluding asset-light youth/SME innovators.', 'जग्गा धितो एकाधिकारले युवा/साना उद्यमी रोकिएको देखाइएको ।'],
      ['Proposed online Movable-Asset & Receivables Registry covering equipment/invoices.', 'चल–सम्पत्ति दर्ता केन्द्रमार्फत उपकरण/बिल धितो सुझाइएको ।'],
    ],
  }),

  p3Q({
    id: 'PSC-WR-3224',
    subject: 'Macroeconomics & External Sector',
    marks: 10,
    sourceTitle: 'NRB & Customs Enforcement — Open-Border Gold, Forex & Crypto Arbitrage',
    sourcePath: CORR_PDF,
    en: {
      title: 'Combating Gold Smuggling, Informal *Hundi* & Crypto Capital Flight Across Open Borders',
      question:
        'Artificial customs differentials, daily bank gold-import quotas, and capital-account bans incentivize huge underground *Hundi* settlements, airport gold smuggling, and OTC crypto-USDT arbitrage. Analyze the root economics and enforcement fixes.',
      introduction:
        'Prohibitions that ignore cross-border price wedges automatically create billion-rupee black markets along porous 1,880-km borders.',
      sections: [
        [
          '1. Economic Drivers of Illicit Channels',
          'Whenever Nepali gold duties or vehicle tariffs diverge wildly from Dubai/Indian black-market spreads, smugglers finance *Hundi* settlement abroad using expatriate Nepalis’ remittance dollars (*siphoning formal NRB FX reserves*).',
          'Blocked cross-border digital payments push youths and traders toward illicit OTC stablecoins (*USDT*).',
        ],
        [
          '2. Calibrated Customs Parity & Forensic Tracking',
          'Align **gold and luxury customs tariffs** closely with Indian regional rates—crushing smuggling profit margins overnight.',
          'Offer **0.5% Remittance Cashback / Priority IPO Quotas** exclusively for formal banking channels.',
          'Upgrade FIU **Blockchain Analytics & Trade Price-Benchmarks** at customs to catch under-invoiced electronics paired with *Hundi* offsets.',
        ],
      ],
      conclusion:
        'Removing tariff arbitrage wedges alongside remittance formalization incentives chokes *Hundi* far better than reactive border arrests.',
    },
    ne: {
      title: 'सुन तस्करी, हुण्डी र क्रिप्टो पुँजी पलायनको अर्थशास्त्र र नियन्त्रण उपाय',
      question:
        'भन्सार दर अन्तर, दैनिक सुन कोटा र अनौपचारिक विनिमय मागले हुण्डी, विमानस्थल सुन तस्करी र अवैध क्रिप्टो कारोबार बढाएको छ । आर्थिक कारण र व्यावहारिक समाधान लेख्नुहोस् ।',
      introduction:
        'सीमापार मूल्य अन्तर र वैध भुक्तानी च्यानलको जटिलताले गर्दा नै प्रवासी श्रमिकको डलर औपचारिक बैंकबाट बाहिरिएर हुण्डी–सुन सञ्जालमा बग्ने गर्दछ ।',
      sections: [
        [
          '१. अवैध कारोबारका आर्थिक प्रेरक',
          'भारतभन्दा नेपालमा सुन वा अन्य वस्तुको भन्सार दर असमान हुँदा तस्करी नाफा बढ्ने र प्रवासी श्रमिकको विदेशी मुद्रा विदेशमै राखी स्वदेशमा हुण्डी भुक्तानी हुने गरेको छ ।',
        ],
        [
          '२. भन्सार समायोजन र रेमिट्यान्स प्रोत्साहन',
          'सुन तथा उच्च–जोखिम वस्तुको भन्सार **छिमेकी बजारसँग सन्तुलित** गरी तस्करी मार्जिन समाप्त पारिनुपर्छ ।',
          'बैंकबाट रेमिट्यान्स पठाउनेलाई **ब्याज/IPO प्रोत्साहन**, भन्सारमा **न्यून–बिजकीकरण मूल्य जाँच** र FIU मा डिजिटल मुद्रा विश्लेषण क्षमता थप्नुपर्छ ।',
        ],
      ],
      conclusion:
        'भन्सार दर सन्तुलन र औपचारिक रेमिट्यान्स प्रोत्साहनले हुण्डी र तस्करीको आर्थिक आकर्षण जरैदेखि घटाउँछ ।',
    },
    rubric: [
      ['Linked cross-border tariff spreads and forex controls to Hundi dollar siphoning.', 'भन्सार दर अन्तरले हुण्डीमा विदेशी मुद्रा मोड्ने अर्थशास्त्र देखाइएको ।'],
      ['Recommended Indian-aligned gold tariff parity, remittance incentives, and FIU tools.', 'भन्सार समायोजन, रेमिट्यान्स प्रोत्साहन र FIU उपकरण सुझाइएको ।'],
    ],
  }),

  p3Q({
    id: 'PSC-WR-3225',
    subject: 'Banking & Financial Sector',
    marks: 5,
    sourceTitle: 'Banking Consolidation & Systemic Too-Big-to-Fail Risk Supervision',
    sourcePath: FIN_PDF,
    en: {
      title: 'Post-Merger Banking Giants: Managing Concentration & Too-Big-To-Fail Risk',
      question:
        'NRB’s big-merger push reduced Class-A commercial banks from 32 to ~20 massive institutions. Assess efficiency gains versus emerging systemic concentration ("Too-Big-To-Fail") risks.',
      introduction:
        'Fewer, larger banks enjoy stronger tech budgets and lending scale—yet one megabank failure can freeze Nepal’s entire payment system.',
      sections: [
        [
          '1. Gains vs Emerging Systemic Risks',
          '**Gains**: Bigger balance sheets fund large hydro consortia and slash branch overhead; **Risks**: Correlated real-estate/contractor exposures across mega-banks heighten systemic contagion.',
        ],
        [
          '2. Domestic Systemically Important Bank (D-SIB) Rules',
          'Designate top asset banks as **D-SIBs** requiring **1%–2% Extra Capital Conservation Buffers**, strict **Single-Group Borrower Ceilings**, and mandatory annual **Recovery & Resolution ("Living Will") Plans**.',
        ],
      ],
      conclusion:
        'Adding D-SIB capital buffers ensures banking consolidation strengthens scale without exposing depositors to mega-bank shocks.',
    },
    ne: {
      title: 'बैंक मर्जरपछिको ‘टु–बिग–टु–फेल’ (Too-Big-to-Fail) प्रणालीगत जोखिम र सुपरिवेक्षण',
      question:
        'वाणिज्य बैंकको सङ्ख्या ३२ बाट करिब २० मा झर्दा आएको पुँजी क्षमता र सँगसँगै बढेको प्रणालीगत जोखिम नियन्त्रण गर्न राष्ट्र बैंकले कस्तो नियमन अपनाउनुपर्दछ ? लेख्नुहोस् ।',
      introduction:
        'ठूला मर्जरले जलविद्युत् र ठूला पूर्वाधारमा लगानी क्षमता बढाए पनि एक ठूलो बैंक सङ्कटमा पर्दा सम्पूर्ण अर्थतन्त्र हल्लिने जोखिम बढ्दछ ।',
      sections: [
        [
          '१. लाभ र प्रणालीगत जोखिम',
          'सञ्चालन खर्च घट्नु र ठूला कर्जा क्षमता बढ्नु लाभ हो तर एउटै व्यापारिक घराना वा जग्गामा केन्द्रित जोखिमले समग्र भुक्तानी प्रणालीमै असर पार्ने खतरा रहन्छ ।',
        ],
        [
          '२. प्रणालीगत महत्त्वपूर्ण बैंक (D-SIB) मापदण्ड',
          'ठूला बैंकलाई **D-SIB** वर्गीकरण गरी **१%–२% अतिरिक्त पुँजी बफर**, एकल समूह कर्जा सीमा कडाइ र वार्षिक **सङ्कट उद्धार योजना (Living Will)** अनिवार्य गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'अतिरिक्त पुँजी बफर र सङ्कट योजनाले ठूला बैंकको क्षमता जोगाउँदै समग्र वित्तीय प्रणाली सुरक्षित राख्दछ ।',
    },
    rubric: [
      ['Weighed hydro-scale/cost synergies against correlated megabank failure contagion.', 'क्षमता वृद्धि र प्रणालीगत सङ्क्रमण जोखिम सन्तुलित देखाइएको ।'],
      ['Proposed D-SIB capital surcharges, group ceilings, and Living Will plans.', 'D-SIB अतिरिक्त पुँजी, कर्जा सीमा र सङ्कट योजना सुझाइएको ।'],
    ],
  }),

  p3Q({
    id: 'PSC-WR-3226',
    subject: 'Public Finance & Fiscal Policy',
    marks: 5,
    sourceTitle: 'Green Taxation — Carbon, Plastic & Congestion Levies With Equity Rebates',
    sourcePath: CONST_PDF,
    en: {
      title: 'Designing Progressive Green Taxes Without Penalizing Low-Income Households',
      question:
        'Nepal levies modest pollution charges inside petroleum prices yet parks them unspent in Consolidated Funds while fuel-burning trucks pollute highways. Design a socially fair green-taxation model.',
      introduction:
        'Environmental taxes deter pollution effectively only when revenues visibly fund cleaner affordable alternatives for ordinary families.',
      sections: [
        [
          '1. Flaw of Un-Earmarked Fuel Charges',
          'Collecting Rs. 1.50/liter pollution tax into general treasury deficits feels like pure inflation rather than climate action.',
        ],
        [
          '2. Revenue-Recycled Green Feebates',
          'Ring-fence petroleum pollution charges inside a dedicated **Clean Transit & Induction Subsidy Escrow** funding municipal **electric buses and poor-household induction stoves** (*making low-income commuters net winners*).',
        ],
      ],
      conclusion:
        'Recycling fuel pollution fees directly into cheap electric buses and induction stoves turns green taxes from regressive burdens into popular equity.',
    },
    ne: {
      title: 'न्यून–आय वर्गलाई मर्का नपर्ने गरी हरित कर (Green Tax) र सफा ऊर्जा पुनःलगानी',
      question:
        'पेट्रोलियम पदार्थमा उठाइने प्रदूषण शुल्क सर्वसाधारणको भान्सा र यातायातमा महँगी बन्ने तर हरित सुधारमा खर्च नहुने समस्या सुल्झाउन न्यायपूर्ण हरित कर मोडल लेख्नुहोस् ।',
      introduction:
        'वातावरण कर तब मात्र जनप्रिय र प्रभावकारी हुन्छ जब त्यसबाट उठेको रकम गरिब तथा मध्यम वर्गलाई सस्तो विद्युतीय विकल्प दिन खर्च गरिन्छ ।',
      sections: [
        [
          '१. वर्तमान करको कमजोरी',
          'इन्धनमा उठ्ने प्रदूषण शुल्क सामान्य बजेट घाटा टार्न खर्च हुँदा नागरिकले वातावरणीय लाभबिना महँगी मात्र व्यहोरेका छन् ।',
        ],
        [
          '२. समर्पित हरित फिबेट (Feebate) मोडल',
          'प्रदूषण र कार्बन शुल्कलाई **स्वच्छ यातायात र विद्युतीय चुल्हो कोष** मा राखी विपन्न परिवारलाई **इन्डक्सन चुल्हो अनुदान र सस्तो नगर विद्युतीय बस** सञ्चालनमा सिधै प्रयोग गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'सफा बस र इन्डक्सन अनुदानमा पुनःलगानी गरिँदा हरित करले प्रदूषण घटाउँदै गरिब परिवारको मासिक खर्चसमेत बचाउँछ ।',
    },
    rubric: [
      ['Critiqued general-fund absorption of petroleum pollution surcharges.', 'प्रदूषण शुल्क सामान्य बजेटमा हराउने कमजोरी देखाइएको ।'],
      ['Proposed ring-fenced recycling into public electric buses and poor-household stoves.', 'कोष छुट्याएर विद्युतीय बस र इन्डक्सन अनुदान सुझाइएको ।'],
    ],
  }),

  p3Q({
    id: 'PSC-WR-3227',
    subject: 'Agriculture & Rural Finance',
    marks: 10,
    sourceTitle: 'Warehouse Receipt Financing & Regional Commodity Exchanges in Nepal',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Ending Harvest Distress Sales via Warehouse Receipt Financing & Commodity Exchanges',
      question:
        'Cash-strapped paddy, maize, and lentil farmers dump grain at rock-bottom prices right at harvest to repay moneylenders—only to watch traders triple prices four months later. Design a Warehouse Receipt & Commodity Exchange system.',
      introduction:
        'Harvest distress sales transfer agricultural wealth from millions of smallholders to warehouse speculators every autumn.',
      sections: [
        [
          '1. Why Farmers Sell Cheap Immediately After Harvest',
          'Lack of scientific municipal silos causes 15%–20% post-harvest weevil loss, while urgent school/debt bills prevent waiting for off-season prices.',
        ],
        [
          '2. Tripartite Warehouse Receipt & E-Mandi Architecture',
          'Certify regional **Accredited Agro-Warehouses & Cold Storages** issuing tamper-proof **Electronic Negotiable Warehouse Receipts (e-NWR)**.',
          'Authorize banks under NRB’s priority-sector mandate to lend farmers **70%–80% instant liquidity against e-NWRs**, allowing smallholders to sell gradually when prices stabilize.',
          'Operate a transparent **SEBON-Regulated National Agro-Spot Exchange** posting live farm-gate Tarai and hill wholesale prices cleanly.',
        ],
      ],
      conclusion:
        'Bankable electronic warehouse receipts turn harvested grain itself into immediate working credit—shielding farmers from distress dumping.',
    },
    ne: {
      title: 'बाली भित्र्याउँदाको सस्तो बिक्री अन्त्य गर्न गोदाम–रसिद कर्जा (Warehouse Receipt) र कमोडिटी बजार',
      question:
        'ऋण र घरायसी खर्च तिर्न किसानले धान–मकै काट्नेबित्तिकै सस्तोमा बेच्नुपर्ने र पछि बिचौलियाले महँगोमा बेच्ने समस्या हटाउन ‘इलेक्ट्रोनिक गोदाम रसिद कर्जा’ प्रणाली लेख्नुहोस् ।',
      introduction:
        'सुरक्षित भण्डारण र बाली धितो ऋण नहुँदा किसानले आफ्नो श्रमको मूल्य पाउन नसकी वर्षेनि कम मूल्यमा उब्जनी फाल्न बाध्य हुन्छन् ।',
      sections: [
        [
          '१. सस्तो बिक्री (Distress Sale) को बाध्यता',
          'वैज्ञानिक गोदाम नहुँदा कीरा लाग्ने डर र तत्काल नगदको आवश्यकताले किसानलाई व्यापारीसामु झुकाउँछ ।',
        ],
        [
          '२. ई–गोदाम रसिद र कृषि विनिमय बजार',
          'प्रमुख कृषि करिडोरमा प्रमाणित गोदाम र कोल्डस्टोरबाट **डिजिटल गोदाम रसिद (e-NWR)** जारी गरी सोही रसिद धितोमा बैंकले बाली मूल्यको **७०%–८०% तत्काल सहुलियत कर्जा** दिनुपर्छ ।',
          'राष्ट्रिय **ई–कृषि स्पट एक्सचेन्ज** मार्फत किसानले सिधै वास्तविक बजार मूल्यमा बिक्री गर्न सक्ने पारदर्शिता जोडिनुपर्छ ।',
        ],
      ],
      conclusion:
        'डिजिटल गोदाम रसिद कर्जाले किसानको अन्नलाई तत्काल नगद धितोमा बदली बिचौलिया शोषण अन्त्य गर्दछ ।',
    },
    rubric: [
      ['Linked missing silos and urgent harvest debt to post-harvest dumping losses.', 'गोदाम अभाव र ऋण चापले सस्तो बिक्री हुने देखाइएको ।'],
      ['Designed accredited e-NWR silos, 70-80% bank credit, and live e-Mandi spot pricing.', 'ई–गोदाम रसिद, ७०–८०% कर्जा र स्पट एक्सचेन्ज सुझाइएको ।'],
    ],
  }),

  p3Q({
    id: 'PSC-WR-3228',
    subject: 'Public Finance & Fiscal Policy',
    marks: 5,
    sourceTitle: 'Pension Fiscal Cliff — Contributory Reform & Reserve Management',
    sourcePath: FIN_PDF,
    en: {
      title: 'Managing Nepal’s Escalating Civil-Service & Security Pension Liability',
      question:
        'Non-contributory legacy pensions and retirement gratuities consume an ever-larger slice of recurrent federal revenues, crowding out development spending. Assess Nepal’s 2075 Contributory Pension reform and remaining unfunded gaps.',
      introduction:
        'Rising life expectancy turned unfunded pay-as-you-go state pensions into a slow-moving fiscal time bomb across federal treasuries.',
      sections: [
        [
          '1. Long Transition Tail & Gaps',
          'Although post-2075 appointees joined the **Contributory Pension Fund**, pre-2075 military, police, teacher, and civil cadres still accrue unfunded defined-benefit liabilities for another 25–30 years.',
        ],
        [
          '2. Sovereign Pension Buffer & Portfolio Yields',
          'Ring-fence annual **Sovereign Pension Amortization Reserves** inside EPF/SSF invested transparently into **inflation-indexed domestic hydro/bond yields** rather than letting returns trail CPI inflation.',
        ],
      ],
      conclusion:
        'Earmarking dedicated long-term reserves and optimizing contributory fund returns cushions the 25-year pre-2075 pension hump safely.',
    },
    ne: {
      title: 'पेन्सनको बढ्दो वित्तीय भार र योगदानमा आधारित निवृत्तिभरण सुधारको दिगोपन',
      question:
        'विसं २०७५ पछि योगदानमा आधारित पेन्सन लागू भए पनि सोअघिका निजामती, शिक्षक र सुरक्षाकर्मीको पेन्सन दायित्वले चालू खर्च थिचिरहेको छ । दीर्घकालीन वित्तीय व्यवस्थापन उपाय लेख्नुहोस् ।',
      introduction:
        'बढ्दो औसत आयुसँगै पुरानो पेन्सन दायित्वले आगामी दुई–तीन दशकसम्म सङ्घीय राजस्वको ठूलो हिस्सा ओगटिरहने निश्चित छ ।',
      sections: [
        [
          '१. दीर्घकालीन दायित्वको चुनौती',
          '२०७५ अघिका लाखौँ कर्मचारीको पेन्सन कोषमा अग्रिम सञ्चय नहुँदा कर राजस्वबाटै तलबसरह निरन्तर भुक्तानी गर्नुपर्ने चाप छ ।',
        ],
        [
          '२. पेन्सन रिजर्भ कोष र उच्च प्रतिफल लगानी',
          'अतिरिक्त कोष सिर्जना गरी सञ्चय/योगदान कोषको रकम कम ब्याजका निक्षेपमा थन्क्याउनुको सट्टा **मुद्रास्फीति–सुरक्षित दीर्घकालीन जलविद्युत् र पूर्वाधार बन्ड** मा लगानी गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'अग्रिम पेन्सन रिजर्भ र उत्पादनशील दीर्घकालीन लगानीले पेन्सन बोझबाट विकास बजेट निसास्सिने जोखिम घटाउँछ ।',
    },
    rubric: [
      ['Distinguished post-2075 contributory inflow from 25-yr legacy defined-benefit hump.', '२०७५ अघिको पेन्सन बोझ र पछिको योगदान प्रणाली छुट्याइएको ।'],
      ['Recommended dedicated amortization reserves and productive infrastructure yields.', 'समर्पित रिजर्भ र पूर्वाधार बन्ड प्रतिफल सुझाइएको ।'],
    ],
  }),

  p3Q({
    id: 'PSC-WR-3229',
    subject: 'Macroeconomics & External Sector',
    marks: 10,
    sourceTitle: 'Remittance Shock Stress-Test — Gulf Transition & Liquidity Contingency',
    sourcePath: SO_PDF,
    en: {
      title: 'Stress-Testing Nepal’s Economy Against Gulf Geopolitical & Green-Transition Remittance Shocks',
      question:
        'Remittances exceeding 23% of GDP fund Nepal’s banking deposits, import customs duties, and rural household survival. Analyze how a sudden GCC geopolitical conflict or oil-demand transition could shock Nepal, and design macroeconomic buffers.',
      introduction:
        'Over-concentration in low-skill Gulf construction makes Nepal acutely vulnerable to external Middle East labor and oil-revenue cycles.',
      sections: [
        [
          '1. Three Transmission Channels of a Remittance Shock',
          '**External Balance Crunch**: Sudden repatriation slashes USD inflows, squeezing import capacity for fuel and industrial inputs.',
          '**Banking & Fiscal Squeeze**: Deposit growth stalls—triggering sharp domestic credit crunches—while collapsing import duties cut federal tax revenues simultaneously.',
        ],
        [
          '2. Multi-Layer Resilience Buffers',
          'Maintain strict **≥ 8–10 Months Goods-and-Services FX Reserves** alongside standing IMF/bilateral currency swap lines.',
          'Diversify migration corridors urgently toward **Japan, South Korea, EU healthcare/hospitality, and green trades** (*reducing GCC concentration*).',
          'Scale domestic **Clean Hydro Exports & IT/SaaS Services** as non-remittance hard-currency pillars.',
        ],
      ],
      conclusion:
        'Deep FX cushions, diversified high-skill destinations, and domestic hydro/IT export engines insulate Nepal before Gulf winds shift.',
    },
    ne: {
      title: 'खाडी सङ्कट वा हरित रूपान्तरणबाट रेमिट्यान्स घट्दा नेपालको अर्थतन्त्रमा पर्ने झट्का र प्रतिरक्षा',
      question:
        'GDP को २३% नाघ्ने रेमिट्यान्स घटेमा नेपालको विदेशी मुद्रा सञ्चिति, बैंक तरलता र भन्सार राजस्वमा कस्तो त्रिपक्षीय असर पर्दछ ? समष्टिगत आर्थिक प्रतिरक्षा रणनीति लेख्नुहोस् ।',
      introduction:
        'एउटै क्षेत्रको अर्ध–दक्ष श्रम बजारमा निर्भर रहनु नेपाली अर्थतन्त्रको सबैभन्दा संवेदनशील बाह्य जोखिम हो ।',
      sections: [
        [
          '१. झट्काका तीन आर्थिक प्रभाव',
          'विदेशी मुद्रा सञ्चिति घटेर इन्धन आयात प्रभावित हुनु, बैंकमा निक्षेप सुकेर कर्जा सङ्कट आउनु र आयात भन्सार घटी सरकारी बजेट घाटा चर्कनु मुख्य असर हुन् ।',
        ],
        [
          '२. बहु–स्तरीय आर्थिक प्रतिरक्षा कवच',
          'कम्तीमा **८–१० महिनाको वस्तु–सेवा आयात धान्ने विदेशी मुद्रा सञ्चिति** कायम राख्दै श्रम गन्तव्यलाई **जापान, दक्षिण कोरिया र युरोपको दक्ष केयर–प्रविधि क्षेत्र** मा विविधीकरण गरिनुपर्छ ।',
          'रेमिट्यान्सबाहेकको स्थायी डलर आम्दानीका रूपमा **जलविद्युत् निर्यात र आइटी–सफ्टवेयर सेवा** लाई तीव्र बनाइनुपर्छ ।',
        ],
      ],
      conclusion:
        'दक्ष श्रम गन्तव्य विविधीकरण र ऊर्जा–आइटी निर्यातले नेपाललाई बाह्य रेमिट्यान्स झट्काबाट सुरक्षित राख्दछ ।',
    },
    rubric: [
      ['Mapped FX reserves, banking liquidity crunch, and customs revenue collapse.', 'विदेशी मुद्रा, बैंक तरलता र भन्सार राजस्वको त्रिपक्षीय असर देखाइएको ।'],
      ['Proposed 8-10 mo FX buffers, high-skill migration shifts, and hydro/IT exports.', '८–१० महिने सञ्चिति, दक्ष गन्तव्य र ऊर्जा/आइटी निर्यात सुझाइएको ।'],
    ],
  }),

  p3Q({
    id: 'PSC-WR-3230',
    subject: 'Energy & Infrastructure Finance',
    marks: 10,
    sourceTitle: 'NRB Hedging Regulation 2079 — Foreign Currency Debt & USD PPA Risks',
    sourcePath: FIN_PDF,
    en: {
      title: 'Resolving Foreign Exchange Hedging & USD Power Purchase Agreement (PPA) Risks in Mega-Hydropower',
      question:
        'Developing storage hydropower plants requires billion-dollar foreign loans whose repayments spike whenever the Nepalese Rupee depreciates against the USD—yet disputes over who pays hedging premiums freeze financial closure. Propose a balanced hedging framework.',
      introduction:
        'Domestic rupee budgets cannot absorb open-ended currency depreciation passively, yet zero forex protection scares away international project lenders.',
      sections: [
        [
          '1. Hedging Stalemate',
          'Foreign developers refuse absorbing uncapped NPR devaluation risk over 25-year PPAs, while NEA and MoF resist socializing private exchange losses onto electricity taxpayers.',
        ],
        [
          '2. Natural Dollar Hedge & Sovereign Cost-Split',
          'Create a **Natural Dollar Hedge** by tying USD-financed storage projects explicitly to **Cross-Border USD/INR Export Contracts** with India and Bangladesh.',
          'For domestic-grid debt tranches, operate an **NRB Pooled Hedging Facility** splitting predictable premium fees fairly across developer equity, NEA tariff pass-through ceilings, and state clean-energy funds.',
        ],
      ],
      conclusion:
        'Matching USD project debt with export dollar revenues and predictable pooled hedging unlocks stalled billion-dollar storage hydro projects.',
    },
    ne: {
      title: 'ठूला जलविद्युत्मा विदेशी मुद्रा हेजिङ (Hedging) र डलर PPA जोखिम समाधान',
      question:
        'अर्बौँ डलरको विदेशी ऋणमा जलाशययुक्त जलविद्युत् बनाउँदा नेपाली मुद्रा अवमूल्यनको जोखिम कसले व्यहोर्ने भन्ने हेजिङ विवादले वित्तीय व्यवस्थापन अड्किएको छ । सन्तुलित समाधान लेख्नुहोस् ।',
      introduction:
        'विदेशी लगानीकर्तालाई विनिमय जोखिम सुरक्षा चाहिन्छ तर सम्पूर्ण अवमूल्यन भार राज्य र विद्युत् उपभोक्तामा थोपर्नु वित्तीय रूपले जोखिमपूर्ण हुन्छ ।',
      sections: [
        [
          '१. हेजिङ गतिरोधको कारण',
          '२५ वर्षे सम्झौतामा डलर महँगो हुँदा प्रवर्द्धकले भार लिन नमान्नु र राज्यले असीमित क्षतिपूर्ति दिन नसक्नु मुख्य गाँठो हो ।',
        ],
        [
          '२. प्राकृतिक डलर हेज र साझा प्रिमियम कोष',
          'डलर ऋणमा बन्ने ठूला आयोजनालाई भारत–बङ्गलादेश **विद्युत् निर्यातको डलर आम्दानीसँग जोड्ने प्राकृतिक हेज (Natural Hedge)** बनाइनुपर्छ ।',
          'आन्तरिक खपत खण्डका लागि **राष्ट्र बैंकको एकीकृत हेजिङ कोष** मा प्रवर्द्धक, प्राधिकरण र राज्यले पूर्वनिर्धारित अनुपातमा प्रिमियम बाँडफाँड गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'निर्यात–आधारित प्राकृतिक हेज र साझा प्रिमियम कोषले ठूला जलाशय आयोजनाको वित्तीय अवरोध खोल्दछ ।',
    },
    rubric: [
      ['Framed 25-yr depreciation risk tension between developers and state/consumers.', 'अवमूल्यन भारको प्रवर्द्धक–राज्य द्वन्द्व स्पष्ट पारिएको ।'],
      ['Proposed natural export-revenue hedges plus shared NRB pooled hedging fund.', 'निर्यात प्राकृतिक हेज र साझा हेजिङ कोष सुझाइएको ।'],
    ],
  }),

  p3Q({
    id: 'PSC-WR-3231',
    subject: 'Macroeconomics & Monetary Policy',
    marks: 5,
    sourceTitle: 'NRB Central Bank Digital Currency (e-NPR) — Financial Inclusion vs Privacy',
    sourcePath: GG_PDF,
    en: {
      title: 'Evaluating Nepal’s Central Bank Digital Currency (CBDC / e-NPR) Readiness',
      question:
        'Nepal Rastra Bank is piloting a retail Central Bank Digital Currency (CBDC). Weigh the potential benefits of an e-NPR for cheap cross-border remittances and rural offline payments against bank disintermediation and privacy risks.',
      introduction:
        'With QR payments booming in cities, a wholesale and offline-capable retail CBDC could strengthen monetary sovereignty if engineered cautiously.',
      sections: [
        [
          '1. Strategic Upside',
          'Programmable **offline NFC e-NPR** supports disaster zones during telecom blackouts and could integrate with foreign central banks to slash remittance transfer fees below 1%.',
        ],
        [
          '2. Risks & Protective Guardrails',
          'Prevent **commercial bank deposit flight** by imposing zero-interest wallet holding caps, and build strict **tiered cryptographic privacy** barring granular surveillance of minor daily purchases.',
        ],
      ],
      conclusion:
        'Offline-resilient caps and strong transaction privacy make CBDC a resilient complement—not disruptor—to Nepal’s banking system.',
    },
    ne: {
      title: 'नेपालको केन्द्रीय बैंक डिजिटल मुद्रा (CBDC / e-NPR) को सम्भावना र जोखिम सुरक्षा',
      question:
        'नेपाल राष्ट्र बैंकले अध्ययन गरिरहेको डिजिटल मुद्रा (e-NPR) बाट रेमिट्यान्स लागत घटाउन र ग्रामीण भुक्तानी सहज पार्न कस्तो फाइदा हुन्छ तथा बैंक निक्षेप पलायन र गोपनीयता जोखिम कसरी जोगाउने ?',
      introduction:
        'QR भुक्तानी विस्तार भइसकेको नेपालमा अफलाइन क्षमतासहितको डिजिटल मुद्राले वित्तीय समावेशीकरणमा नयाँ आयाम थप्न सक्दछ ।',
      sections: [
        [
          '१. सम्भावित लाभ',
          'इन्टरनेटबिना चल्ने **अफलाइन e-NPR वालेट** विपद् क्षेत्रमा उपयोगी हुनुका साथै विदेशी केन्द्रीय बैंकसँग जोडिँदा रेमिट्यान्स शुल्क १% मुनि झर्न सक्छ ।',
        ],
        [
          '२. जोखिम र सुरक्षा सीमा',
          'मानिसले वाणिज्य बैंकबाट पैसा झिकेर डिजिटल मुद्रामा थुपार्न नदिने **ब्याजरहित वालेट सीमा** र साना दैनिक खर्चमा गोपनीयता जोगाउने प्राविधिक सुरक्षा अनिवार्य गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'ब्याजरहित सीमा र गोपनीयता रक्षाले डिजिटल मुद्रालाई नेपाली बैंकिङ प्रणालीको सुरक्षित पूरक बनाउँछ ।',
    },
    rubric: [
      ['Balanced offline disaster/remittance savings against bank-run and privacy risks.', 'अफलाइन/रेमिट्यान्स लाभ र निक्षेप पलायन/गोपनीयता जोखिम सन्तुलित देखाइएको ।'],
      ['Proposed zero-interest wallet caps and tiered purchase privacy.', 'ब्याजरहित वालेट सीमा र गोपनीयता तह सुझाइएको ।'],
    ],
  }),

  p3Q({
    id: 'PSC-WR-3232',
    subject: 'Macroeconomics & Social Welfare',
    marks: 5,
    sourceTitle: 'Urban Inflation, Housing Rent & Statutory Minimum Wage Gaps',
    sourcePath: CONST_PDF,
    en: {
      title: 'Addressing the Urban Cost-of-Living Crisis: Housing Rent Inflation vs Static Wages',
      question:
        'Official CPI baskets report 4%–6% headline inflation while urban renters in Kathmandu, Pokhara, and Butwal face spiraling room rents, private school fees, and food costs far outpacing formal minimum wages. Analyze this gap.',
      introduction:
        'Headline national inflation averages often fail to capture the crushing shelter and healthcare squeeze experienced by urban working families.',
      sections: [
        [
          '1. Why Real Urban Living Costs Exceed Headline CPI',
          'Under-weighted urban rent indices and unrecorded informal utility/tuition fees underestimate real monthly outlays for migrant renters.',
        ],
        [
          '2. Urban Affordability Policy Mix',
          'Link biennial **Minimum Wage Reviews** automatically to urban regional CPI, scale **Municipal Transit & Cooperative Affordable Rental Housing** near industrial corridors, and formalize transparent written lease protections.',
        ],
      ],
      conclusion:
        'Index-linked wages paired with affordable rental housing and electric mass transit ease urban worker stress without fueling wage-price spirals.',
    },
    ne: {
      title: 'सहरी जीवनयापन लागत सङ्कट: घरभाडा–शिक्षा महँगी र न्यूनतम ज्यालाबीचको खाडल',
      question:
        'आधिकारिक मूल्यवृद्धि सूचकाङ्क ५% वरिपरि देखिए पनि काठमाडौँ र प्रमुख सहरमा कोठाभाडा, विद्यालय शुल्क र खाद्य महँगीले श्रमिकको न्यूनतम पारिश्रमिक अपर्याप्त बन्दै गएको छ । कारण र नीतिगत उपाय लेख्नुहोस् ।',
      introduction:
        'राष्ट्रिय औसत मुद्रास्फीति सूचकाङ्कमा सहरी डेरावाल श्रमिकले भोग्ने घरभाडा र निजी शिक्षा–स्वास्थ्यको वास्तविक भार पर्याप्त प्रतिबिम्बित हुँदैन ।',
      sections: [
        [
          '१. सूचकाङ्क र वास्तविक खर्चबीच खाडल',
          'तथ्याङ्क टोकरीमा सहरी घरभाडाको कम भार र अनौपचारिक कोठाभाडा वृद्धि अभिलेख नहुनुले वास्तविक महँगी कम देखिएको हो ।',
        ],
        [
          '२. सहरी जीवनयापन सहज पार्ने उपाय',
          'प्रत्येक दुई वर्षको **न्यूनतम ज्याला पुनरावलोकन** लाई क्षेत्रीय सहरी महँगीसँग जोड्दै औद्योगिक करिडोरमा **सस्तो सामुदायिक भाडा आवास** र लिखित भाडा करार सुरक्षा लागू गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'क्षेत्रीय महँगी–सापेक्ष ज्याला र सस्तो सहरी भाडा आवासले श्रमिक परिवारको जीवनस्तर सुरक्षित गर्दछ ।',
    },
    rubric: [
      ['Identified CPI rent under-weighting behind wage-to-living-cost squeeze.', 'CPI मा घरभाडा कम भार र वास्तविक खर्च अन्तर देखाइएको ।'],
      ['Proposed CPI-indexed wage updates, social rental housing, and written lease protection.', 'महँगी–सापेक्ष ज्याला, सामुदायिक भाडा आवास र करार सुरक्षा सुझाइएको ।'],
    ],
  }),

  p3Q({
    id: 'PSC-WR-3233',
    subject: 'Trade & External Sector',
    marks: 10,
    sourceTitle: 'Nepal Trade Integration Strategy (NTIS) — Structural Trade Deficit Beyond Fuel',
    sourcePath: SO_PDF,
    en: {
      title: 'Tackling Nepal’s Chronic Trade Deficit Beyond Fuel: Agro Imports, Steel Inputs & Services',
      question:
        'Nepal’s annual merchandise trade deficit routinely exceeds 10× total exports—driven increasingly not just by petroleum, but billions in imported rice, vegetables, edible oil inputs, pharma, and gold. Design a realistic multi-sector deficit-narrowing strategy.',
      introduction:
        'Closing Nepal’s massive trade deficit through crude import bans damages customs revenue and hurts consumers; only competitive import replacement and service exports close the gap sustainably.',
      sections: [
        [
          '1. Anatomy of Non-Fuel Import Surge',
          'Importing over Rs. 200 billion annually in basic cereals, potatoes, cooking oil seeds, and medicines exposes severe domestic yield and agro-processing neglect.',
          'Arbitrage re-exports (crude soybean/palm oil imports) inflate fragile export figures with slim domestic value addition.',
        ],
        [
          '2. Three-Pillar Trade Rebalancing Strategy',
          '**Smart Agro Replacement**: Invest sikta/irrigation + hybrid rice/maize seeds and cold-chain hubs to substitute basic grain/onion/potato imports cleanly.',
          '**Clean Energy Substitution**: Replace petroleum freight/cooking via domestic hydro-electricity and EV buses.',
          '**High-Margin Service & Niche Exports**: Scale IT SaaS exports, high-value *Jadibuti*/tea extracts, and clean electricity surpluses under NTIS priorities.',
        ],
      ],
      conclusion:
        'Replacing basic food/fuel imports with irrigated farming and hydro EVs while scaling IT and power exports narrows the external deficit sustainably.',
    },
    ne: {
      title: 'इन्धनबाहेकको व्यापार घाटा: आधारभूत खाद्यान्न आयात प्रतिस्थापन र सेवा निर्यात रणनीति',
      question:
        'नेपालको व्यापार घाटा निर्यातको १० गुणा नाघ्दा पेट्रोलियम मात्र होइन खर्बौँको चामल, तरकारी, तेल र औषधि आयात प्रमुख कारण बनेका छन् । दिगो व्यापार सन्तुलन रणनीति प्रस्तुत गर्नुहोस् ।',
      introduction:
        'अस्थायी आयात प्रतिबन्धले भन्सार र उपभोक्तामा क्षति पुर्याउँछ; वास्तविक समाधान स्वदेशी कृषि–ऊर्जा प्रतिस्थापन र सेवा निर्यात विस्तार नै हो ।',
      sections: [
        [
          '१. गैर–इन्धन आयातको संरचना',
          'आधारभूत चामल, आलु, प्याज, तेल र औषधिमा खर्बौँ बाहिरिनु तथा पाम–भटमास तेलको अल्प–मूल्य अभिवृद्धि व्यापारमा भर पर्नु दिगो कमजोरी हुन् ।',
        ],
        [
          '२. तीन–खम्बे व्यापार सन्तुलन नीति',
          '**स्मार्ट कृषि प्रतिस्थापन**: सिँचाइ, उन्नत बीउ र शीतभण्डारबाट आधारभूत अन्न–तरकारी आयात घटाउने; **स्वच्छ ऊर्जा प्रतिस्थापन**: विद्युतीय सवारी र चुल्होबाट इन्धन घटाउने; र **आइटी, जडिबुटी तथा बिजुली निर्यात** तीव्र पारिनुपर्छ ।',
        ],
      ],
      conclusion:
        'सिँचित कृषि, विद्युतीय यातायात र आइटी–ऊर्जा निर्यातको समन्वयले व्यापार घाटालाई दिगो रूपमा घटाउँछ ।',
    },
    rubric: [
      ['Decomposed non-fuel import dependence (cereals, pharma, oil arbitrage).', 'खाद्यान्न, औषधि र अस्थायी तेल व्यापारको संरचना देखाइएको ।'],
      ['Balanced smart agro substitution, hydro EV fuel replacement, and IT/power exports.', 'कृषि प्रतिस्थापन, विद्युतीय इन्धन कटौती र आइटी–ऊर्जा निर्यात दिइएको ।'],
    ],
  }),

  p3Q({
    id: 'PSC-WR-3234',
    subject: 'Public Finance & Fiscal Policy',
    marks: 5,
    sourceTitle: 'Customs Automation (ASYCUDA World) & Authorized Economic Operators (AEO)',
    sourcePath: FIN_PDF,
    en: {
      title: 'Slashing Border Clearance Times via Risk-Based ASYCUDA Lanes & Trusted-Trader (AEO) Channels',
      question:
        'Examining 100% of containers manually at Birgunj or Bhairahawa borders fuels congestion, demurrage penalties, and bribery. Explain how Automated Risk Engines inside ASYCUDA World and AEO programs accelerate honest trade.',
      introduction:
        'Manual physical inspection of every truck wastes customs officers’ time on compliant factories while letting clever smugglers slip through.',
      sections: [
        [
          '1. Bottleneck of 100% Manual Inspection',
          'Endless yard queues penalize raw-material importers via high Kolkata detention charges.',
        ],
        [
          '2. Green-Yellow-Red Risk Routing & AEO Fast-Track',
          'Route verified clean manufacturers onto **Green-Lane Automated Release** under **Authorized Economic Operator (AEO)** accreditation, focusing **X-ray scanners and Post-Clearance Audits (PCA)** sharply onto high-risk Red-Lane consignments.',
        ],
      ],
      conclusion:
        'Risk-weighted Green Lanes and Post-Clearance Audits speed honest manufacturing imports while concentrating raids on genuine smugglers.',
    },
    ne: {
      title: 'भन्सार प्रशासनमा जोखिम–आधारित ‘आसिकुडा’ (ASYCUDA) हरित लेन र विश्वस्त व्यापारी (AEO)',
      question:
        'नाकामा शतप्रतिशत कन्टेनर खोलेर जाँच्ने परम्परागत अभ्यासले विलम्ब शुल्क र भ्रष्टाचार बढाएको छ । आसिकुडा जोखिम वर्गीकरण र विश्वस्त व्यापारी (AEO) प्रणालीबाट व्यापार कसरी सहज हुन्छ ? लेख्नुहोस् ।',
      introduction:
        'हरेक इमानदार उद्योगीको कच्चा पदार्थ घण्टौँ रोक्नुको सट्टा प्रविधि–आधारित जोखिम विश्लेषणमा केन्द्रित भन्सार जाँच आधुनिक व्यापारको मानक हो ।',
      sections: [
        [
          '१. शतप्रतिशत भौतिक जाँचको हानि',
          'कम्प्युटर प्रणाली हुँदाहुँदै हरेक ट्रक खोलेर जाँच्दा यार्ड जाम हुने र उद्योगले महँगो विलम्ब शुल्क तिर्नुपर्ने समस्या छ ।',
        ],
        [
          '२. हरियो–पहेँलो–रातो लेन र पश्चात्–अडिट (PCA)',
          'स्वच्छ अभिलेख भएका उद्योगीलाई **AEO मान्यता दिई हरियो लेनबाट तत्काल जाँचपास** गर्ने र एक्स–रे स्क्यानर तथा **भन्सार जाँचपासपछिको लेखापरीक्षण (PCA)** उच्च–जोखिम रातो लेनमा केन्द्रित गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'हरियो लेन र भन्सारपछिको अडिटले वैध उद्योगको लागत घटाई असली तस्करी नियन्त्रणमा बल पुर्याउँछ ।',
    },
    rubric: [
      ['Critiqued 100% manual inspection creating yard delays and corruption leverage.', 'शतप्रतिशत भौतिक जाँचको ढिलाइ र भ्रष्टाचार जोखिम देखाइएको ।'],
      ['Explained Green-Lane AEO fast-tracking paired with X-ray Red Lanes and PCA.', 'AEO हरियो लेन, एक्स–रे र भन्सारपछिको अडिट (PCA) सुझाइएको ।'],
    ],
  }),

  p3Q({
    id: 'PSC-WR-3235',
    subject: 'Macroeconomics & Financial Inclusion',
    marks: 10,
    sourceTitle: 'Preventing Digital Ponzi, Informal *Dhikuti* & Unregulated App Frauds',
    sourcePath: CORR_PDF,
    en: {
      title: 'Financial Literacy & Early Enforcement Against Digital Ponzi, *Dhikuti* & App Scams',
      question:
        'Thousands of small Nepali savers lost lifetimes of savings in illegal *Dhikuti* failures, hyper-fund crypto pyramids, and predatory social-media loan apps even as mobile QR penetration soared. Propose a consumer financial protection strategy.',
      introduction:
        'Digital wallet familiarity without critical risk literacy leaves rural families and migrant spouses exposed to high-return digital scams.',
      sections: [
        [
          '1. Gaps in Financial Consumer Protection',
          'QR payment tutorials teach how to tap "Pay"—never how to verify NRB licensing or detect pyramid schemes promising 5% monthly returns.',
          'Slow inter-agency coordination across NRB, CIB Police, and NTA lets fraudulent APK loan apps harvest contact lists to blackmail borrowers.',
        ],
        [
          '2. Proactive Literacy & Rapid Fraud Takedowns',
          'Embed **Practical Scam-Detection & Interest-Math Literacy** inside municipal youth/FCHV networks and migrant pre-departure briefings.',
          'Establish a **24/7 NRB–Cyber Bureau Rapid Financial Takedown Cell** freezing mule bank accounts instantly upon victim alerts and delisting unregistered APK loan apps.',
          'Upgrade safe regulated **Village Digital Savings Groups** inside commercial banks so low-income savers abandon risky informal *Dhikuti* circles.',
        ],
      ],
      conclusion:
        'Instant mule-account freezes coupled with scam-literacy campaigns and accessible bank micro-savings protect household wealth safely.',
    },
    ne: {
      title: 'डिजिटल पोन्जी घोटाला, अवैध ढुकुटी र अनधिकृत ऋण एपबाट बचतकर्ता जोगाउने वित्तीय साक्षरता रणनीति',
      question:
        'QR भुक्तानी विस्तार हुँदाहुँदै उच्च ब्याजको प्रलोभन देखाउने डिजिटल पोन्जी, अवैध ढुकुटी र सामाजिक सञ्जाल ऋण एपबाट नागरिक ठगिने क्रम बढ्दो छ । उपभोक्ता वित्तीय सुरक्षा रणनीति लेख्नुहोस् ।',
      introduction:
        'डिजिटल पैसा पठाउन जान्नु मात्र वित्तीय साक्षरता होइन; ठगी चिन्ने सचेतना र तुरुन्त खाता रोक्का गर्ने सरकारी संयन्त्र आवश्यक छ ।',
      sections: [
        [
          '१. उपभोक्ता सुरक्षाका खाडल',
          'इजाजतपत्र नहेरी मासिक उच्च प्रतिफलको लोभमा फस्नु तथा ठगीका म्युल (Mule) बैंक खाता तुरुन्त रोक्का गर्ने द्रुत संयन्त्र कमजोर रहनु मुख्य कारण हुन् ।',
        ],
        [
          '२. व्यावहारिक सचेतना र २४ घण्टे खाता फ्रिज सेल',
          'वैदेशिक रोजगार अभिमुखीकरण र स्थानीय तहमा **ठगी पहिचान तथा ब्याज गणित शिक्षा** दिँदै राष्ट्र बैंक–साइबर ब्युरोको **२४ घण्टे द्रुत खाता रोक्का एकाइ** र अनधिकृत ऋण एप ब्लक गर्ने प्रणाली लागू गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'तुरुन्त खाता फ्रिज गर्ने प्रविधि र सचेत वित्तीय शिक्षाले सर्वसाधारणको पसिनाको बचत ठगीबाट सुरक्षित गर्दछ ।',
    },
    rubric: [
      ['Distinguished QR payment literacy from critical scam/interest-rate risk literacy.', 'QR प्रयोग र ठगी पहिचान साक्षरताको फरक देखाइएको ।'],
      ['Proposed 24/7 rapid mule-account freezes, APK takedowns, and safe micro-savings.', '२४ घण्टे खाता फ्रिज, एप ब्लक र सुरक्षित सूक्ष्म बचत सुझाइएको ।'],
    ],
  }),

  p3Q({
    id: 'PSC-WR-3236',
    subject: 'Public Finance & Fiscal Policy',
    marks: 5,
    sourceTitle: 'Export Cash Subsidies (4%–8%) — Value Addition vs Windfall Leakages',
    sourcePath: FIN_PDF,
    en: {
      title: 'Auditing Nepal’s Cash Export Subsidies (4%–8%) for Genuine Domestic Value Addition',
      question:
        'Nepal offers 4%–8% cash grants on targeted exports to spur foreign currency earnings—yet bulky payouts often subsidize low-value re-exports or face multi-year MoF disbursement delays. Reform this incentive cleanly.',
      introduction:
        'Export subsidies fail when slow treasury arrears deter honest producers while clever re-packagers pocket free cash.',
      sections: [
        [
          '1. Implementation Flaws',
          'Firms wait 18 months for Ministry cash clearances, eroding cash flow, while verifying true ≥ 30%–50% domestic value addition lacks standardized audits.',
        ],
        [
          '2. Instant Automated Tax-Credit Drawbacks & WTO Alignment',
          'Replace delayed cash payouts with **Automated IRD Tax-Credit Certificates**, tighten rules strictly on **verified high-value domestic agricultural/IT processing**, and pivot smoothly toward **WTO-compliant R&D/lab-testing grants** ahead of post-LDC compliance.',
        ],
      ],
      conclusion:
        'Automated tax-credit drawbacks and R&D/lab support replace slow cash queues while guarding against WTO subsidy challenges.',
    },
    ne: {
      title: 'निर्यातमा नगद अनुदान (४%–८%) को दुरुपयोग रोकी वास्तविक मूल्य अभिवृद्धिमा सुधार',
      question:
        'निर्यात प्रोत्साहनका लागि दिइने नगद अनुदान समयमा भुक्तानी नहुने र कम मूल्य अभिवृद्धि भएका पुनःनिर्यातमा खेर जाने समस्या सुधार्ने उपाय लेख्नुहोस् ।',
      introduction:
        'निर्यात अनुदानको ढिलाइले वास्तविक स्वदेशी उत्पादकलाई हैरान बनाउँछ भने कमजोर परीक्षणले नक्कली मूल्य अभिवृद्धिलाई फाइदा पुर्याउँछ ।',
      sections: [
        [
          '१. कार्यान्वयन त्रुटि',
          'भुक्तानी पाउन वर्षौँ मन्त्रालय धाउनुपर्ने र स्वदेशी मूल्य अभिवृद्धि प्रतिशत वैज्ञानिक रूपमा जाँच गर्ने संयन्त्र नहुनु मुख्य कमजोरी हुन् ।',
        ],
        [
          '२. स्वचालित कर–क्रेडिट र WTO अनुकूल प्रयोगशाला अनुदान',
          'ढिलो नगदको सट्टा भन्सार–कर प्रणालीबाटै **स्वचालित कर–क्रेडिट (Tax Credit)** दिई LDC स्तरोन्नतिपछि WTO अनुकूल हुने गरी **प्रयोगशाला परीक्षण र R&D अनुदान** तर्फ रूपान्तरण गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'स्वचालित कर–क्रेडिट र गुणस्तर प्रयोगशाला अनुदानले निर्यातकर्ताको नगद प्रवाह र अन्तर्राष्ट्रिय विश्वसनीयता दुवै सुधार्दछ ।',
    },
    rubric: [
      ['Exposed 18-month payout delays and thin-value arbitrage under cash grants.', 'भुक्तानी ढिलाइ र न्यून मूल्य अभिवृद्धि दुरुपयोग देखाइएको ।'],
      ['Recommended automated tax-credit drawbacks and WTO-compliant R&D/lab grants.', 'स्वचालित कर–क्रेडिट र WTO अनुकूल ल्याब अनुदान सुझाइएको ।'],
    ],
  }),

  p3Q({
    id: 'PSC-WR-3237',
    subject: 'Public Finance & Fiscal Policy',
    marks: 5,
    sourceTitle: 'Excise Duty Balance — Sin Taxes vs Essential Industrial Input Costs',
    sourcePath: FIN_PDF,
    en: {
      title: 'Rebalancing Nepal’s Excise Duties: High Sin Taxes vs Domestic Manufacturing Costs',
      question:
        'In chasing annual tax targets, Nepali Finance Bills frequently slap excise duties onto packaging, industrial sugar, or construction materials—raising factory input costs while tobacco/alcohol tax evasion persists along open borders. Suggest clean excise reform.',
      introduction:
        'Economically sound excise policy targets harmful externalities like tobacco, alcohol, and luxury emissions—never intermediate factory inputs.',
      sections: [
        [
          '1. Cascading Manufacturing Harm',
          'Taxing industrial inputs hurts domestic biscuit, dairy, and pharmaceutical plants competing against cheaper Indian finished imports.',
        ],
        [
          '2. Digital Track-and-Trace on Sin Goods',
          'Eliminate excise on intermediate raw inputs, index **tobacco/liquor excises automatically to inflation + WHO health targets**, and enforce **tamper-proof QR Track-and-Trace Tax Stamps** curbing illicit border liquor/cigarettes.',
        ],
      ],
      conclusion:
        'Removing input excises while digitizing tobacco/alcohol tax stamps boosts factory competitiveness and public health simultaneously.',
    },
    ne: {
      title: 'अन्तःशुल्क (Excise) नीति सुधार: औद्योगिक कच्चा पदार्थमा छुट र सुर्ती–मदिरामा डिजिटल कडाइ',
      question:
        'राजस्व लक्ष्य पुर्याउन औद्योगिक कच्चा पदार्थमा अन्तःशुल्क थोपर्दा स्वदेशी उद्योग महँगो पर्ने तर खुला सीमामा मदिरा–चुरोट छली भइरहने समस्या सुधार्ने उपाय लेख्नुहोस् ।',
      introduction:
        'अन्तःशुल्क स्वास्थ्य र पर्यावरणमा हानि गर्ने वस्तुमा लाग्नुपर्दछ, स्वदेशी उद्योगको उत्पादन लागत बढाउने कच्चा पदार्थमा होइन ।',
      sections: [
        [
          '१. औद्योगिक प्रतिस्पर्धामा क्षति',
          'प्याकेजिङ वा औद्योगिक कच्चा पदार्थमा अन्तःशुल्क लाग्दा नेपाली बिस्कुट र औषधि उद्योग भारतीय तयारी वस्तुसँग प्रतिस्पर्धा गर्न नसक्ने हुन्छन् ।',
        ],
        [
          '२. ट्र्याक–एन्ड–ट्रेस र कच्चा पदार्थ मुक्ति',
          'उद्योगका कच्चा पदार्थबाट अन्तःशुल्क हटाई चुरोट–मदिरामा **अनिवार्य डिजिटल QR ट्याक्स स्ट्याम्प (Track-and-Trace)** लागू गरिए स्वास्थ्य सुरक्षा र राजस्व दुवै बढ्दछ ।',
        ],
      ],
      conclusion:
        'कच्चा पदार्थ करमुक्ति र डिजिटल अन्तःशुल्क टिकटले स्वदेशी उद्योग र जनस्वास्थ्य एकसाथ सुरक्षित गर्दछ ।',
    },
    rubric: [
      ['Distinguished harmful final sin-goods from cascading intermediate manufacturing inputs.', 'हानिकारक अन्तिम वस्तु र औद्योगिक कच्चा पदार्थको भेद देखाइएको ।'],
      ['Proposed input-excise elimination plus QR Track-and-Trace stamps on sin goods.', 'कच्चा पदार्थ मुक्ति र QR ट्याक्स स्ट्याम्प सुझाइएको ।'],
    ],
  }),

  p3Q({
    id: 'PSC-WR-3238',
    subject: 'Social Security & Informal Labor',
    marks: 5,
    sourceTitle: 'Micro-Pensions for Informal Farmers, Domestic Workers & Rickshaw Pullers',
    sourcePath: CONST_PDF,
    en: {
      title: 'Designing Voluntary Co-Matched Micro-Pensions for Nepal’s Unorganized Workers',
      question:
        'Nearly 80% of Nepal’s workforce earns irregular daily incomes in farming, construction, or street vending—relying solely on flat tax-funded Old-Age Allowances (*Briddha Bhatta*) later. How can co-matched micro-pensions ease fiscal strain?',
      introduction:
        'Helping informal workers save even Rs. 200 monthly with modest state matching builds dignified personal wealth while shielding future national budgets.',
      sections: [
        [
          '1. Why Traditional SSF Fails Daily Earners',
          'Rigid monthly employer payroll deductions break down when masons work intermittently across five contractors a season.',
        ],
        [
          '2. Mobile-Wallet Co-Matched Micro-Pensions',
          'Launch a **Flexible Micro-Pension Tier inside CIT/SSF** letting workers deposit Rs. 100–500 anytime via **eSewa/Khalti/QR** with a **1:1 State Matching Bonus** (capped at Rs. 3,000/year) plus instant emergency medical withdrawal access.',
        ],
      ],
      conclusion:
        'Flexible QR micro-deposits with modest state matching convert vulnerable informal earners into dignified pension-holders.',
    },
    ne: {
      title: 'अनौपचारिक किसान र दैनिक ज्यालादारीका लागि ‘सह–योगदान सूक्ष्म पेन्सन’ मोडल',
      question:
        'करिब ८०% अनौपचारिक श्रमिक भविष्यमा करदातामा आधारित वृद्धभत्तामै भर पर्नुपर्ने हुँदा राज्यको बोझ घटाउँदै श्रमिकलाई सुरक्षित गर्ने स्वेच्छिक सूक्ष्म पेन्सन ढाँचा लेख्नुहोस् ।',
      introduction:
        'मासिक निश्चित तलब नहुने किसान, निर्माण मजदुर र रिक्सा चालकका लागि लचिलो मोबाइल बचत–आधारित पेन्सन प्रणाली अपरिहार्य छ ।',
      sections: [
        [
          '१. परम्परागत सामाजिक सुरक्षा कोषको सीमा',
          'एउटै स्थायी रोजगारदाता र नियमित मासिक किस्ता सर्त अनौपचारिक ज्यालादारी श्रमिकसँग मेल खाँदैन ।',
        ],
        [
          '२. मोबाइल–वालेट र १:१ राज्य सह–योगदान मोडल',
          'नागरिक लगानी कोष वा SSF मा श्रमिकले **इ–सेवा/खल्ती/QR बाट जतिबेला पनि रू. १००–५०० जम्मा गर्न मिल्ने** र राज्यले वार्षिक सीमित सीमासम्म **१:१ बोनस थपिदिने लचिलो सूक्ष्म पेन्सन** लागू गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'लचिलो मोबाइल किस्ता र राज्य सह–योगदानले अनौपचारिक श्रमिकलाई आत्मसम्मानपूर्ण बुढ्यौली सुरक्षा प्रदान गर्दछ ।',
    },
    rubric: [
      ['Explained mismatch between monthly payroll SSF rules and seasonal informal cash.', 'नियमित पेरोल नियम र मौसमी आयको असङ्गति देखाइएको ।'],
      ['Designed flexible QR micro-deposits with capped 1:1 state matching.', 'लचिलो QR बचत र सीमित १:१ राज्य सह–योगदान सुझाइएको ।'],
    ],
  }),

  p3Q({
    id: 'PSC-WR-3239',
    subject: 'Public Finance & Infrastructure',
    marks: 10,
    sourceTitle: 'Macroeconomic Drag From Unplanned Project Variations & Cost Escalations',
    sourcePath: FIN_PDF,
    en: {
      title: 'Quantifying & Ending Cost Escalations in Nepal’s Multi-Year Infrastructure Contracts',
      question:
        'Nepal’s strategic irrigation canals, fast-track highways, and drinking-water schemes routinely double or triple initial cost estimates due to unready DPRs, endless time extensions, and unpriced variations. Analyze the macro-fiscal drain and engineering fixes.',
      introduction:
        'Trebling project budgets while stretching five-year bridges across fifteen years destroys expected economic internal rates of return (EIRR).',
      sections: [
        [
          '1. Drivers of Chronic Cost Overruns',
          'Political leaders lay foundation stones (*Shilanyas*) ahead of finalized **Detailed Project Reports (DPRs), land acquisition, and utility pole shifting**.',
          'Contractors win bids via predatory low-balling (-35% below estimate) expecting profit recovery through inflated **Variation Orders (VOs)** later.',
        ],
        [
          '2. Readiness Gates & Variation Ceilings',
          'Legally ban tendering any project above Rs. 100M until **100% Land Acquisition, Tree-Cutting & Utility Clearance** achieves sign-off.',
          'Penalize predatory low-balling via mandatory **Performance-Bond Escalation above 15% discount** and cap non-force-majeure **Variation Orders strictly at ≤ 10%** requiring OAG/Cabinet oversight above that.',
          'Digitize **Real-Time Geo-Tagged Contractor Dashboards** blocking repeat awards to stalled chronic-delayer firms.',
        ],
      ],
      conclusion:
        'Zero-tendering before land clearance and hard 10% variation caps cure Nepal’s cost-overrun epidemic.',
    },
    ne: {
      title: 'आयोजनाको लागत वृद्धि र म्याद थप रोग: पूर्व–तयारी र भेरिएसन सीमा समाधान',
      question:
        'सडक, सिँचाइ र खानेपानी आयोजनाको लागत दोब्बर–तेब्बर बढ्ने र ५ वर्षे काम १५ वर्ष लम्बिने प्रवृत्तिले अर्थतन्त्रमा पारेको क्षति र नियन्त्रणका उपाय लेख्नुहोस् ।',
      introduction:
        'जग्गा मुआब्जा र रुख कटानी नटुङ्ग्याई शिलान्यास र ठेक्का लगाउने हतारो नै लागत र समय बर्बादीको मूल जड हो ।',
      sections: [
        [
          '१. लागत दोब्बर हुने कारण',
          'अपरिपक्व DPR मै ठेक्का लगाउनु र ठेकेदारले ३५% कम दर (Low-Bidding) हालेर पछि भेरिएसन अर्डरमार्फत रकम असुल्ने दाउ राख्नु मुख्य कारण हुन् ।',
        ],
        [
          '२. अनिवार्य पूर्व–तयारी र १०% भेरिएसन सीमा',
          'जग्गा अधिग्रहण, पोल सार्ने र वन स्वीकृति **शतप्रतिशत सकिएपछि मात्र बोलपत्र** खुलाउने नियम लागू गरिनुपर्छ ।',
          '१५% भन्दा कम दर हाल्नेमाथि अतिरिक्त कार्यसम्पादन जमानत र भेरिएसन अर्डर **अधिकतम १०% सीमा** भित्र कडाइ गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'पूर्ण पूर्व–तयारीपछिको ठेक्का र १०% भेरिएसन सीमाले आयोजना समयमै सम्पन्न भई राष्ट्रिय पुँजीको प्रतिफल सुरक्षित गर्दछ ।',
    },
    rubric: [
      ['Linked unready DPR/land clearance and predatory low-bidding to 2-3x escalations.', 'अपरिपक्व DPR र कम–दर बोलीको लागत वृद्धि चक्र देखाइएको ।'],
      ['Proposed 100% pre-tender clearance gates, extra low-bid bonds, and 10% VO caps.', 'पूर्व–तयारी गेट, अतिरिक्त जमानत र १०% भेरिएसन सीमा सुझाइएको ।'],
    ],
  }),

  p3Q({
    id: 'PSC-WR-3240',
    subject: 'Macroeconomics & Monetary Policy',
    marks: 5,
    sourceTitle: 'Measuring Nepal’s Informal Economy & Household Care Valuation',
    sourcePath: SO_PDF,
    en: {
      title: 'Measuring Nepal’s Unobserved Economy: Cash Trade, Informal Construction & Care Work',
      question:
        'Over 40% of Nepal’s actual economic activity—from daily farm labor and cash *kirana* trade to women’s unpaid water/fuelwood/eldercare—lies outside official GDP ledgers. Why does better measurement matter for fiscal policy?',
      introduction:
        'What national accounts omit gets invisible budgets: ignoring unpaid care work and informal micro-trades distorts tax and welfare design.',
      sections: [
        [
          '1. Policy Blind Spots of Unmeasured Informality',
          'Official tax-to-GDP (~18%–21%) looks misleadingly high relative to formal firms yet fails to capture booming cash retail and rural digital gigs.',
        ],
        [
          '2. Satellite Accounts & Digital Payment Integration',
          'Have NSO publish **Household Care Satellite Accounts (Time-Use Surveys)** valuing women’s unpaid care alongside informal trade estimates via QR-settlement analytics—guiding daycare and SME formalization grants fairly.',
        ],
      ],
      conclusion:
        'Time-use satellite accounts and digital merchant analytics turn invisible labor into evidence-based fiscal priorities.',
    },
    ne: {
      title: 'नेपालको अनौपचारिक अर्थतन्त्र र अवैतनिक घरायसी श्रमको लेखाङ्कन महत्त्व',
      question:
        'नगद खुद्रा व्यापार, अनौपचारिक निर्माण र महिलाको अवैतनिक घरायसी स्याहार श्रम GDP मा नसमेटिँदा नीतिनिर्माणमा कस्तो असर पर्दछ ? वैज्ञानिक मापनका उपाय लेख्नुहोस् ।',
      introduction:
        'राष्ट्रिय आय लेखामा नदेखिएको श्रम र अर्थतन्त्र नीति तथा बजेट प्राथमिकताबाट समेत ओझेलमा पर्ने गर्दछ ।',
      sections: [
        [
          '१. मापन अभावका असर',
          'महिलाको पानी–दाउरा र वृद्ध–शिशु स्याहार श्रम नसमेटिँदा कर–GDP अनुपातको वास्तविक आधार र शिशु–स्याहार पूर्वाधारको आवश्यकता कम आकलन हुन्छ ।',
        ],
        [
          '२. स्याटेलाइट लेखा र डिजिटल भुक्तानी तथ्याङ्क',
          'राष्ट्रिय तथ्याङ्क कार्यालयले **समय–उपयोग सर्वेक्षणमा आधारित स्याटेलाइट लेखा** र QR कारोबार तथ्याङ्क जोडी अनौपचारिक अर्थतन्त्रको यथार्थ आकार प्रकाशित गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'अवैतनिक श्रम र अनौपचारिक क्षेत्रको सही तथ्याङ्कले लैङ्गिक न्याय र कर नीतिको आधार अझ यथार्थपरक बनाउँछ ।',
    },
    rubric: [
      ['Showed how omitting informal retail and unpaid care distorts tax/welfare policies.', 'अनौपचारिक व्यापार र स्याहार श्रम छुट्दा हुने नीतिगत विकृति देखाइएको ।'],
      ['Proposed Time-Use Care Satellite Accounts and QR payment formalization analytics.', 'समय–उपयोग स्याटेलाइट लेखा र QR तथ्याङ्क विश्लेषण सुझाइएको ।'],
    ],
  }),

  p3Q({
    id: 'PSC-WR-3241',
    subject: 'Public Finance & Fiscal Policy',
    marks: 5,
    sourceTitle: 'Subnational Revenue Forecasting Errors Across Seven Provinces',
    sourcePath: FED_PDF,
    en: {
      title: 'Improving Credibility of Provincial Budget Ceilings & Mid-Year Revenue Forecasts',
      question:
        'Provincial governments routinely pass inflated annual budgets assuming unrealistic federal grants and internal vehicle/land taxes—only to slash spending 35% mid-year. How can provincial Medium-Term Expenditure Frameworks (MTEFs) gain credibility?',
      introduction:
        'Unrealistic bloated budgets invite political project over-promising in Ashadh followed by chaotic frozen payments in Chaitra.',
      sections: [
        [
          '1. Causes of Provincial Budget Inflation',
          'Copying federal optimistic tax assumptions blindly and carrying unverified cash balances forward inflate initial provincial Red Books.',
        ],
        [
          '2. Binding Fiscal Forecast Guardrails',
          'Tie provincial budget ceilings strictly to **NNRFC-published statutory transfer floors** plus conservative 3-year moving averages of actual malpot/vehicle collections, enforced via open mid-year variance disclosures.',
        ],
      ],
      conclusion:
        'Three-year conservative revenue averages keep provincial budgets realistic from Day One without winter austerity shocks.',
    },
    ne: {
      title: 'प्रदेश बजेटको अति–अनुमानित आकार घटाई यथार्थपरक राजस्व प्रक्षेपण सुधार',
      question:
        'प्रदेश सरकारहरूले केन्द्रको अनुदान र मालपोत/सवारी करको अति–महत्त्वाकाङ्क्षी अनुमान राखेर ठुलो बजेट ल्याउने तर मध्यावधिमा ३५% कटौती गर्नुपर्ने प्रवृत्ति कसरी सुधार्ने ? लेख्नुहोस् ।',
      introduction:
        'फुलिएको काल्पनिक बजेटले असारमा धेरै योजना बाँड्ने तर हिउँदमा भुक्तानी नपाएर ठेक्का रोकिने समस्या सिर्जना गर्दछ ।',
      sections: [
        [
          '१. बजेट फुलिने कारण',
          'अनुमानित नगद मौज्दात बढी देखाउनु र घरजग्गा–सवारी करको अस्वाभाविक वृद्धि दर राख्नु मुख्य कमजोरी हुन् ।',
        ],
        [
          '२. यथार्थपरक प्रक्षेपण नियम',
          'सङ्घीय अनुदान सीमामा वित्त आयोगको न्यूनतम ग्यारेन्टी मात्र राख्दै आन्तरिक कर प्रक्षेपण **पछिल्लो ३ वर्षको वास्तविक सङ्कलनको औसत** भित्र सीमित गर्ने वित्तीय नियम लागू गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'तीन वर्षे वास्तविक औसतमा आधारित बजेट सीमाले प्रदेश सरकारको मध्यकालीन खर्च खाका (MTEF) विश्वसनीय बनाउँछ ।',
    },
    rubric: [
      ['Exposed 35% mid-year provincial slashes caused by inflated Ashadh revenue guesses.', 'फुलिएको अनुमानले मध्यावधि कटौती हुने समस्या देखाइएको ।'],
      ['Proposed 3-year trailing moving-average caps and NNRFC transfer floors.', '३ वर्षे वास्तविक औसत र आयोगको न्यूनतम अनुदान सीमा सुझाइएको ।'],
    ],
  }),

  p3Q({
    id: 'PSC-WR-3242',
    subject: 'Trade & External Sector',
    marks: 5,
    sourceTitle: 'SAFTA, BIMSTEC & Bilateral Trade Treaties — Rules of Origin & Renegotiation',
    sourcePath: SO_PDF,
    en: {
      title: 'Recalibrating Nepal’s Bilateral & Regional Trade Treaties Beyond Passive Tariff Cuts',
      question:
        'Nepal’s membership in WTO, SAFTA, and BIMSTEC coincided with widening trade deficits because domestic industry lacked capacity while strict Rules of Origin blocked regional access. What trade-treaty updates does Nepal need?',
      introduction:
        'Tariff liberalization without supply-side readiness favors large neighboring factories over tiny Himalayan exporters.',
      sections: [
        [
          '1. Treaty Asymmetries',
          'Complex 30%+ bilateral **Rules of Origin (RoO)** and India’s sensitive lists limit Nepal’s agro-manufactured access, while SAFTA remains deadlocked politically.',
        ],
        [
          '2. Targeted BIMSTEC & Nepal–India Treaty Refresh',
          'Prioritize updating the **Nepal–India Trade & Transit Treaties** to lock automatic digital Rules-of-Origin, rail-to-port **Visakhapatnam/Dhamra container corridors**, and **BIMSTEC Power-Grid & Services Trade** integration.',
        ],
      ],
      conclusion:
        'Modernized bilateral transit protocols and digital Rules-of-Origin convert paper regional treaties into real export corridors.',
    },
    ne: {
      title: 'SAFTA, BIMSTEC र द्विपक्षीय व्यापार सन्धिहरूको समसामयिक पुनरावलोकन आवश्यकता',
      question:
        'विश्व व्यापार सङ्गठन र क्षेत्रीय व्यापार सञ्जालमा आबद्ध हुँदा पनि व्यापार घाटा झन् चुलिएको सन्दर्भमा नेपाल–भारत व्यापार सन्धि र BIMSTEC बाट लाभ लिन कस्तो सुधार आवश्यक छ ? लेख्नुहोस् ।',
      introduction:
        'आपूर्ति क्षमता नबढाई र उत्पत्ति नियम (Rules of Origin) सरल नपारी गरिने व्यापार उदारीकरणले आयात मात्र बढाउँछ ।',
      sections: [
        [
          '१. सन्धिगत असमानता',
          'जटिल उत्पत्ति प्रमाणपत्र (RoO), संवेदनशील वस्तु सूची र सार्कको राजनीतिक निष्क्रियताले क्षेत्रीय लाभ रोकिएको छ ।',
        ],
        [
          '२. लक्षित सन्धि अद्यावधिक',
          'नेपाल–भारत व्यापार तथा पारवहन सन्धिलाई **डिजिटल उत्पत्ति प्रमाणपत्र र विशाखापट्टनम/धामरा रेल–कन्टेनर सुविधा** अनुरूप अद्यावधिक गर्दै **BIMSTEC ऊर्जा तथा सेवा व्यापार** मा जोड दिनुपर्छ ।',
        ],
      ],
      conclusion:
        'डिजिटल उत्पत्ति नियम र रेल–बन्दरगाह सहजताले क्षेत्रीय सन्धिलाई वास्तविक निर्यात अवसरमा बदल्दछ ।',
    },
    rubric: [
      ['Pinpointed RoO barriers, sensitive lists, and stagnant SAFTA dynamics.', 'उत्पत्ति नियम बाधा र सार्क निष्क्रियता स्पष्ट पारिएको ।'],
      ['Targeted digital RoO, Dhamra/Vizag rail access, and BIMSTEC grid/services pacts.', 'डिजिटल RoO, रेल पहुँच र BIMSTEC ऊर्जा/सेवा सुझाइएको ।'],
    ],
  }),

  p3Q({
    id: 'PSC-WR-3243',
    subject: 'Banking & Financial Sector',
    marks: 5,
    sourceTitle: 'Reforming Nepal’s State-Owned Banks (RBB, NBL, ADBL) & Nepal Reinsurance',
    sourcePath: FIN_PDF,
    en: {
      title: 'Repositioning State Banks (RBB, NBL, ADBL) & *Nepal Re* for Development Finance Gaps',
      question:
        'Rather than competing identically with private banks for urban car loans, how should partially state-owned banks (Rastriya Banijya Bank, Nepal Bank, ADBL) and *Nepal Reinsurance* plug green and rural financing gaps?',
      introduction:
        'State-backed financial institutions justify public equity only when addressing market failures private commercial lenders avoid.',
      sections: [
        [
          '1. Mission Drift Toward Urban Retail',
          'Commercialized state banks chase safe Kathmandu real-estate loans just like private banks, leaving rural hill agribusiness underserved.',
        ],
        [
          '2. Targeted Development-Finance Mandates',
          'Pivot **ADBL strictly into modernized agro-cold-chain, drip irrigation & crop-receipt syndication**, focus **RBB/NBL on sovereign municipal infrastructure bonds & green SME credit guarantees**, and harness **Nepal Re** pools for domestic infrastructure reinsurance.',
        ],
      ],
      conclusion:
        'Clear niche mandates stop state banks from crowding out private retail lending while channeling capital into rural agro and green grids.',
    },
    ne: {
      title: 'सरकारी बैंक (RBB, NBL, ADBL) र नेपाल पुनर्बीमा कम्पनीको विकास वित्त भूमिका पुनर्संरचना',
      question:
        'निजी वाणिज्य बैंककै सिको गर्दै सहरी घरजग्गा कर्जामा प्रतिस्पर्धा गर्नुको सट्टा सरकारी स्वामित्वका बैंक र नेपाल पुनर्बीमाले कस्तो विकास वित्तको खाडल पुर्नुपर्दछ ? लेख्नुहोस् ।',
      introduction:
        'सार्वजनिक हिस्सेदारी रहेका वित्तीय संस्थाको औचित्य निजी क्षेत्र जान हिचकिचाउने हरित र ग्रामीण उत्पादन क्षेत्रको पुँजी अभाव पुर्नुमा निहित हुन्छ ।',
      sections: [
        [
          '१. लक्ष्य विचलनको समस्या',
          'सरकारी बैंकसमेत सुरक्षित सहरी रिटेल र जग्गा धितोमा रमाउँदा ग्रामीण कृषि र स्थानीय पूर्वाधार वित्तपोषण कमजोर छ ।',
        ],
        [
          '२. विशिष्ट विकास वित्त कार्यक्षेत्र',
          '**कृषि विकास बैंक** लाई कोल्ड–चेन, सिँचाइ र गोदाम–रसिद कृषि कर्जामा; **रावा बैंक/नेपाल बैंक** लाई हरित SME र स्थानीय पूर्वाधार बन्डमा; तथा **नेपाल पुनर्बीमा** को पुँजीलाई दीर्घकालीन आन्तरिक पूर्वाधार र कृषि जोखिम सुरक्षणमा केन्द्रित गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'स्पष्ट विकास वित्त लक्षीकरणले सरकारी बैंकलाई निजी क्षेत्रसँगको दोहोरो प्रतिस्पर्धाबाट राष्ट्र निर्माणको विशिष्ट उत्प्रेरकमा रूपान्तरण गर्दछ ।',
    },
    rubric: [
      ['Critiqued state-bank mission drift into identical urban retail/property lending.', 'सरकारी बैंकको सहरी रिटेल नक्कल प्रवृत्तिको आलोचना गरिएको ।'],
      ['Assigned distinct agro-cold-chain, green/municipal bond, and reinsurance roles.', 'कृषि कोल्ड–चेन, हरित बन्ड र पुनर्बीमा भूमिका स्पष्ट तोकिएको ।'],
    ],
  }),

  p3Q({
    id: 'PSC-WR-3244',
    subject: 'Macroeconomics & Monetary Policy',
    marks: 5,
    sourceTitle: 'Deposit and Credit Guarantee Fund (DCGF) — Microfinance & Bank Trust Shield',
    sourcePath: FIN_PDF,
    en: {
      title: 'Strengthening the Deposit & Credit Guarantee Fund (DCGF) Amid Cooperative & MFI Shocks',
      question:
        'Although bank deposits up to Rs. 500,000 enjoy statutory DCGF insurance, savings cooperatives remain excluded while SME credit guarantees face slow claims. Propose targeted DCGF strengthening.',
      introduction:
        'Credible deposit insurance prevents panic bank runs while well-designed partial credit guarantees unlock SME bank lending.',
      sections: [
        [
          '1. Structural Coverage Gaps',
          'Thin DCGF fund reserves relative to total insured deposits and lack of risk-weighted premium tiers weaken systemic deterrence.',
        ],
        [
          '2. Tiered Reserves & Cooperative Stabilization',
          'Scale DCGF’s **Deposit Insurance Fund toward ≥ 2% of insured deposits** via **risk-adjusted bank/MFI premiums**, extend capped **statutory insurance strictly to NCRA-compliant audited cooperatives**, and automate 7-day SME default claims.',
        ],
      ],
      conclusion:
        'Risk-priced premiums and rapid automated claim settlement keep depositor panics from turning isolated defaults into systemic runs.',
    },
    ne: {
      title: 'निक्षेप तथा कर्जा सुरक्षण कोष (DCGF) सुदृढीकरण र साना बचतकर्ता संरक्षण',
      question:
        'बैंकका रू. ५ लाखसम्मका निक्षेप सुरक्षित भए पनि सहकारी बाहिर पर्नु र साना उद्यमी कर्जा सुरक्षण दाबी ढिलो हुनुका सन्दर्भमा DCGF सुधारका उपाय लेख्नुहोस् ।',
      introduction:
        'बलियो निक्षेप सुरक्षण कोषले वित्तीय हल्लामा हुने ‘बैंक रन’ रोक्दछ र कर्जा सुरक्षणले बैंकलाई बिनाधितो साना उद्यमीमा लगानी गर्ने आँट दिलाउँछ ।',
      sections: [
        [
          '१. विद्यमान कमजोरी',
          'बीमित निक्षेपको अनुपातमा कोषको आकार सानो रहनु र सबै बैंकलाई जोखिम नहेरी एउटै प्रिमियम दर लागू गरिनु मुख्य कमजोरी हुन् ।',
        ],
        [
          '२. जोखिम–आधारित प्रिमियम र सहकारी आबद्धता',
          'बैंक तथा लघुवित्तको जोखिमस्तरअनुसार **प्रिमियम दर समायोजन** गरी कोषको आकार बढाउँदै **कडा अडिट पास गरेका सहकारीमा समेत सीमित निक्षेप सुरक्षण** विस्तार गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'जोखिम–सापेक्ष प्रिमियम र छिटो दाबी भुक्तानीले वित्तीय बजार र साना बचतकर्ताको विश्वास अझ बलियो बनाउँछ ।',
    },
    rubric: [
      ['Identified flat-rate pricing and cooperative coverage exclusions.', 'समान प्रिमियम दर र सहकारी वञ्चितिको कमजोरी देखाइएको ।'],
      ['Proposed risk-adjusted premiums, >=2% reserve targets, and compliant-coop extension.', 'जोखिम–आधारित प्रिमियम, कोष वृद्धि र योग्य सहकारी समावेश सुझाइएको ।'],
    ],
  }),

  p3Q({
    id: 'PSC-WR-3245',
    subject: 'Macroeconomics & Monetary Policy',
    marks: 5,
    sourceTitle: 'Capital Gains Tax (CGT) Policy on Real Estate vs Equity Market Stability',
    sourcePath: FIN_PDF,
    en: {
      title: 'Using Differentiated Holding-Period Capital Gains Taxes to Curb Land Speculation',
      question:
        'Short-term speculative *Kitta-kat* flipping of peri-urban farmland creates huge unearned windfalls while productive factory equity struggles for patient capital. How can Nepal’s Capital Gains Tax (CGT) structure reward long-term investment?',
      introduction:
        'Tax policy shapes asset allocation subtly: identical flat tax rates on 3-month land flips and 5-year factory shares fuel real-estate fever.',
      sections: [
        [
          '1. Speculative Asset Distortion',
          'Under-declared Malpot *Thaili* values allow land speculators to evade real CGT, channeling national savings out of productive equities.',
        ],
        [
          '2. Tapered Speculation Disincentives',
          'Impose **steep short-term CGT (e.g., 15%–20% on real estate sold within < 2 years)** alongside **digital bank-statement price verification**, while lowering CGT progressively (**≤ 2.5%**) for **patient equity/hydro shares held > 3 years**.',
        ],
      ],
      conclusion:
        'Penalizing rapid real-estate flipping while rewarding patient equity builds stable domestic capital markets.',
    },
    ne: {
      title: 'घरजग्गा सट्टाबाजी नियन्त्रण र दीर्घकालीन सेयर लगानी प्रोत्साहनका लागि पुँजीगत लाभकर (CGT) नीति',
      question:
        'छिटो जग्गा प्लटिङ गरी नाफा कमाउने प्रवृत्ति निरुत्साहित गर्दै उद्योग तथा जलविद्युत् सेयरमा दीर्घकालीन पुँजी भित्र्याउन पुँजीगत लाभकर (CGT) मा कस्तो विभेदीकृत दर आवश्यक छ ? लेख्नुहोस् ।',
      introduction:
        'कर नीतिले समाजको बचत अनुत्पादक सट्टाबाजीमा जान्छ कि दीर्घकालीन औद्योगिक पुँजी बन्छ भन्ने दिशा निर्देश गर्दछ ।',
      sections: [
        [
          '१. वर्तमान कर विकृति',
          'मालपोतमा वास्तविक कारोबार मूल्य लुकाएर कर छल्नु र छोटो अवधिको जग्गा व्यापारमा कडा कर नहुनुले पुँजी उत्पादनबाट भड्काएको छ ।',
        ],
        [
          '२. स्वामित्व अवधि–आधारित कर दर',
          '**२ वर्षभित्र घरजग्गा बेच्ने अल्पकालीन सट्टाबाजीमा उच्च (१५%–२०%) पुँजीगत लाभकर** तथा बैंकिङ मूल्य प्रमाणित गरिनुपर्छ; उता **३ वर्षभन्दा बढी होल्ड गरिने उत्पादनशील/ऊर्जा सेयरमा कर न्यून (२.५%)** पारिनुपर्छ ।',
        ],
      ],
      conclusion:
        'छोटो अवधिको जग्गा मुनाफामा कडाइ र दीर्घकालीन सेयरमा सहुलियतले पुँजी बजारलाई परिपक्व र उत्पादनमुखी बनाउँछ ।',
    },
    rubric: [
      ['Diagnosed real-estate short-flipping fueled by Malpot under-valuation.', 'मालपोत कम मूल्याङ्कन र छिटो जग्गा सट्टाबाजी देखाइएको ।'],
      ['Proposed high <2-yr property CGT vs tapered <=2.5% >3-yr equity rates.', 'छोटो जग्गा बिक्रीमा उच्च कर र ३+ वर्षे सेयरमा न्यून दर सुझाइएको ।'],
    ],
  }),

  p3Q({
    id: 'PSC-WR-3246',
    subject: 'Macroeconomics & Fiscal Policy',
    marks: 5,
    sourceTitle: 'Political Business Cycles & Election-Year Fiscal Indiscipline',
    sourcePath: CONST_PDF,
    en: {
      title: 'Taming Political Business Cycles & Off-Budget Election-Year Transfers in Nepal',
      question:
        'Prior to federal and local elections, ministries routinely push non-budgeted constituency roads, supplementary allowances, and rushed contractor advances—driving fiscal deficits up. Propose statutory fiscal rules.',
      introduction:
        'Short-term electoral giveaways strain macroeconomic stability long after ballots are counted.',
      sections: [
        [
          '1. Election-Cycle Fiscal Leaks',
          'Exploiting *Bibidh* miscellaneous contingency lines and last-quarter *Rakamantar* shifts lets outgoing coalitions distribute pork without parliamentary budget scrutiny.',
        ],
        [
          '2. Fiscal Responsibility Rules & 120-Day Freeze',
          'Enact binding **Fiscal Responsibility & Budget Management (FRBM) caps** restricting *Rakamantar* transfers to ≤ 5% total budget and enforcing an **automated 120-day pre-election freeze on all new unbudgeted projects/allowances**.',
        ],
      ],
      conclusion:
        'Hard pre-election freeze rules and strict *Rakamantar* caps shield treasury discipline from coalition electioneering.',
    },
    ne: {
      title: 'निर्वाचन–वर्षको अनियन्त्रित रकमान्तर र राजनीतिक व्यापार चक्र नियन्त्रण',
      question:
        'चुनाव नजिकिएपछि गैर–बजेटरी योजना, वितरणमुखी भत्ता र विविध शीर्षकबाट रकमान्तर गरी वित्तीय अनुशासन भङ्ग गर्ने प्रवृत्ति रोक्ने कानुनी वित्तीय नियम लेख्नुहोस् ।',
      introduction:
        'निर्वाचन जित्नका लागि गरिने अल्पकालीन गैर–बजेटरी खर्चले चुनावपछि मूल्यवृद्धि, ऋण भार र पुँजीगत सङ्कट निम्त्याउँछ ।',
      sections: [
        [
          '१. चुनावी खर्च चुहावटका बाटा',
          'विविध खर्च र अन्तिम त्रैमासिक रकमान्तरको अधिकार प्रयोग गरी संसदीय स्वीकृतिबिना निर्वाचन क्षेत्रमुखी रकम बाँडिने गरेको छ ।',
        ],
        [
          '२. वित्तीय उत्तरदायित्व सीमा र १२० दिने रोक',
          'बजेटको **५% भन्दा बढी रकमान्तर गर्न नपाइने कडा वित्तीय उत्तरदायित्व (FRBM) नियम** र निर्वाचन मितिभन्दा **१२० दिनअघिदेखि नयाँ गैर–बजेटरी कार्यक्रम वा भत्ता घोषणा पूर्ण निषेध** गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        '१२० दिने पूर्व–चुनावी खर्च रोक र ५% रकमान्तर सीमाले करदाताको कोषलाई दलीय चुनावी दुरुपयोगबाट जोगाउँछ ।',
    },
    rubric: [
      ['Exposed Bibidh contingency and Rakamantar loopholes during election cycles.', 'विविध र रकमान्तर दुरुपयोगको चुनावी चक्र देखाइएको ।'],
      ['Proposed statutory FRBM 5% Rakamantar cap and 120-day pre-election freeze.', '५% रकमान्तर सीमा र १२० दिने पूर्व–चुनावी रोक सुझाइएको ।'],
    ],
  }),

  p3Q({
    id: 'PSC-WR-3247',
    subject: 'Macroeconomics & Fiscal Policy',
    marks: 5,
    sourceTitle: 'National Planning Commission — Aligning 16th Plan Public–Private–Cooperative Mix',
    sourcePath: SO_PDF,
    en: {
      title: 'Rebalancing the 16th Plan’s Investment Shares Across Public, Private & Cooperative Pillars',
      question:
        'Nepal’s periodic plans consistently assign ~55%–60% of capital formation to the Private Sector and ~5% to Cooperatives, yet banking shocks, red tape, and cooperative scandals undercut both pillars. How can the 16th Plan hit its private-investment goals?',
      introduction:
        'A Five-Year Plan succeeds only when regulatory certainty and credit supply unlock private enterprise rather than crowding it out with erratic decrees.',
      sections: [
        [
          '1. Why Private & Cooperative Targets Underperform',
          'Unpredictable tax circulars chill private factory outlays while unregulated cooperative collapses shattered grassroots trust.',
        ],
        [
          '2. Enablers to Hit 16th Plan Ratios',
          'Guarantee **5-Year Tax-Tariff Stability** for manufacturing, streamline **Automatic FDI repatriation**, and rebuild genuine cooperative capital via **NCRA prudential supervision** focused strictly on agro-processing.',
        ],
      ],
      conclusion:
        'Regulatory stability for private factories and clean prudential supervision for cooperatives turn 16th Plan targets into realized investment.',
    },
    ne: {
      title: 'सोह्रौँ योजनाको सार्वजनिक–निजी–सहकारी लगानी अनुपात यथार्थमा हासिल गर्ने उपाय',
      question:
        'सोह्रौँ योजनाले कुल लगानीको ठूलो हिस्सा निजी क्षेत्र र सहकारीबाट अपेक्षा गरे पनि नीतिगत अस्थिरता र सहकारी सङ्कटले दुवै खम्बा कमजोर छन् । अपेक्षित लगानी कसरी जुटाउने ? लेख्नुहोस् ।',
      introduction:
        'आवधिक योजनामा निजी क्षेत्रको हिस्सा कागजमा लेखेर पुग्दैन; लगानी सुरक्षा, स्थिर कर र स्वच्छ वित्तीय वातावरण अनिवार्य पूर्वसर्त हुन् ।',
      sections: [
        [
          '१. लक्ष्य नपुग्नुका कारण',
          'बारम्बार फेरिने कर नियम, जग्गा प्राप्ति झन्झट र सहकारी काण्डले दुवै क्षेत्रको आत्मविश्वास घटाएको छ ।',
        ],
        [
          '२. सोह्रौँ योजना लक्ष्य प्राप्तिका आधार',
          'उद्योगमा कम्तीमा **५ वर्षे कर–भन्सार स्थिरता**, सहज विदेशी लाभांश फिर्ती र सहकारीलाई कडा वित्तीय नियमनसहित **कृषि–प्रशोधन उत्पादनमा केन्द्रित** गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'नीति स्थिरता र विश्वसनीय सहकारी नियमनले सोह्रौँ योजनाको त्रिक्षेत्रीय लगानी लक्ष्यलाई व्यावहारिक गति दिन्छ ।',
    },
    rubric: [
      ['Linked tax volatility and cooperative collapses to missed plan investment shares.', 'नीति अस्थिरता र सहकारी सङ्कटले लगानी घटेको देखाइएको ।'],
      ['Recommended 5-yr tax stability, FDI repatriation ease, and NCRA agro focus.', '५ वर्षे कर स्थिरता, लाभांश सहजता र कृषि–सहकारी सुझाइएको ।'],
    ],
  }),

  p3Q({
    id: 'PSC-WR-3248',
    subject: 'Macroeconomics & Monetary Policy',
    marks: 5,
    sourceTitle: 'Sovereign Wealth / Remittance Stabilization Fund — Institutional Case',
    sourcePath: FIN_PDF,
    en: {
      title: 'Is a Remittance Stabilization or Infrastructure Sovereign Fund Feasible for Nepal?',
      question:
        'Unlike oil-exporting Norway, Nepal is a capital-scarce importer—yet during remittance booms excess FX piles up while capital budgets stall. Should Nepal create a Sovereign Infrastructure Fund, and what rules prevent political raids?',
      introduction:
        'Channeling temporary external windfalls or pension/reinsurance liquidity into ring-fenced long-horizon infrastructure requires ironclad governance.',
      sections: [
        [
          '1. Why Traditional Oil-SWFs Don’t Copy Directly',
          'Nepal lacks commodity surpluses; however, pooling **unspent diaspora bonds, hydroelectric royalty reserves, and SSF/EPF long-term capital** into a professional **Nepal Infrastructure Investment Fund (NIIF)** is realistic.',
        ],
        [
          '2. Anti-Raid Governance Locks',
          'Enforce **commercial bankable returns (≥ 10% IRR)**, independent **international-standard fund boards** free from ministerial politicians, and zero fiscal-deficit bailouts.',
        ],
      ],
      conclusion:
        'A ring-fenced, return-driven Infrastructure Fund—strictly insulated from coalition patronage—bridges Nepal’s patient equity deficit cleanly.',
    },
    ne: {
      title: 'नेपालमा ‘पूर्वाधार सार्वभौम कोष’ (Infrastructure Sovereign Fund) को सम्भाव्यता र सुरक्षा सर्त',
      question:
        'खनिज–तेल नभए पनि रेमिट्यान्स बन्ड, पेन्सन कोष र जलविद्युत् रोयल्टी जोडेर दीर्घकालीन पूर्वाधार कोष बनाउँदा राजनीतिक दुरुपयोगबाट जोगाउने कस्ता नियम आवश्यक छन् ? लेख्नुहोस् ।',
      introduction:
        'दीर्घकालीन स्वदेशी पुँजी सङ्कलन गर्ने संस्थामा राजनीतिक हस्तक्षेप भएमा करदाता र बचतकर्ताको अर्बौँ रकम डुब्ने खतरा रहन्छ ।',
      sections: [
        [
          '१. नेपाल–सुहाउँदो कोष संरचना',
          'नर्वे जस्तो तेल कोष नभए पनि **डायस्पोरा बन्ड, सञ्चय–सामाजिक सुरक्षा कोष र ऊर्जा रोयल्टी** जोडी व्यावसायिक **नेपाल पूर्वाधार लगानी कोष** बनाउन सकिन्छ ।',
        ],
        [
          '२. दुरुपयोग रोक्ने सुरक्षा साँचा',
          'कम्तीमा **१०% व्यावसायिक प्रतिफल (IRR)** सुनिश्चित भएका आयोजनामा मात्र लगानी गर्ने, **गैर–दलीय स्वतन्त्र विशेषज्ञ बोर्ड** राख्ने र बजेट घाटा टार्न कोष चलाउन पूर्ण निषेध गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'स्वतन्त्र व्यावसायिक बोर्ड र कडा प्रतिफल सीमाले मात्र पूर्वाधार कोषलाई राजनीतिक दोहनबाट जोगाउन सक्दछ ।',
    },
    rubric: [
      ['Distinguished oil-SWF surpluses from pooled domestic pension/diaspora equity.', 'तेल कोष र पेन्सन/डायस्पोरा पुँजी कोषबीच भेद स्पष्ट पारिएको ।'],
      ['Mandated commercial IRR floors, independent boards, and anti-deficit-raid locks.', 'व्यावसायिक प्रतिफल, स्वतन्त्र बोर्ड र बजेट–दुरुपयोग निषेध सुझाइएको ।'],
    ],
  }),

  p3Q({
    id: 'PSC-WR-3249',
    subject: 'Trade & Development Strategy',
    marks: 5,
    sourceTitle: 'Import-Substituting Protectionism vs Export-Led Productivity in Nepal',
    sourcePath: SO_PDF,
    en: {
      title: 'Weighing High-Tariff Protectionism Against Competitive Export-Oriented Policy in Nepal',
      question:
        'Successive Finance Bills hike customs duties to shield domestic confectionery, biscuits, plastics, or vehicles—often creating high-priced domestic oligopolies instead of global exporters. Assess smart infant-industry limits.',
      introduction:
        'Perpetual tariff walls shelter cozy domestic inefficiency at consumers’ expense unless paired with strict export milestones.',
      sections: [
        [
          '1. Infant Industries That Never Grow Up',
          'Decades of 30%–60% tariff protection let protected assemblers rely purely on the small 30-million domestic market without upgrading quality.',
        ],
        [
          '2. Time-Bound Performance Tariffs',
          'Limit infant-industry protection strictly to **5-Year Sunset Schedules** tied explicitly to **verified export ratios and domestic value-addition tiers** (*mirroring East Asian conditional support*).',
        ],
      ],
      conclusion:
        'Temporary, export-conditioned protection forces protected Nepali factories to compete regionally rather than milk captive local consumers.',
    },
    ne: {
      title: 'उच्च भन्सार संरक्षणवाद बनाम प्रतिस्पर्धी निर्यातमुखी औद्योगिक नीति',
      question:
        'स्वदेशी उद्योग जोगाउने नाममा वर्षौँसम्म उच्च भन्सार संरक्षण दिँदा उपभोक्ता महँगीमा पर्ने तर उद्योग निर्यातयोग्य नबन्ने समस्या सुल्झाउन सर्तयुक्त शिशु–उद्योग नीति कसरी बनाउने ? लेख्नुहोस् ।',
      introduction:
        'समयसीमा र निर्यात सर्तबिनाको भन्सार संरक्षणले प्रतिस्पर्धी कारखाना होइन, आन्तरिक बजार दोहन गर्ने अल्छी एकाधिकार जन्माउँछ ।',
      sections: [
        [
          '१. अनन्त संरक्षणको दोष',
          '३०%–६०% भन्सार पर्खालपछाडि बसेका उद्योगले गुणस्तर र प्रविधि सुधार्नुको सट्टा सानो घरेलु बजारमै महँगो मूल्य असुलिरहन्छन् ।',
        ],
        [
          '२. समय–सीमित तथा निर्यात–सर्तयुक्त संरक्षण',
          'पूर्वी एसियाली मोडलझैँ भन्सार संरक्षण **अधिकतम ५ वर्षे घट्दो तालिका (Sunset)** मा राखी निश्चित **स्वदेशी मूल्य अभिवृद्धि र निर्यात लक्ष्य** पूरा नगरे स्वतः घटाइनुपर्छ ।',
        ],
      ],
      conclusion:
        '५ वर्षे घट्दो संरक्षण र निर्यात सर्तले स्वदेशी उद्योगलाई बाह्य प्रतिस्पर्धाका लागि सक्षम बनाउँछ ।',
    },
    rubric: [
      ['Critiqued perpetual tariff shelters trapping factories inside captive domestic margins.', 'अनिश्चित संरक्षणले गुणस्तर र निर्यात रोकेको देखाइएको ।'],
      ['Proposed 5-year sunset schedules tied to export/value-addition benchmarks.', '५ वर्षे घट्दो तालिका र निर्यात सर्त सुझाइएको ।'],
    ],
  }),

  p3Q({
    id: 'PSC-WR-3250',
    subject: 'Macroeconomics & Fiscal Policy',
    marks: 5,
    sourceTitle: 'Domestic Bond Market & Treasury Yield Curve — T-Bills vs Development Bonds',
    sourcePath: FIN_PDF,
    en: {
      title: 'Developing a Liquid Secondary Government Bond Market & Benchmark Yield Curve',
      question:
        'Because commercial banks buy Government Development Bonds solely to satisfy Statutory Liquidity Ratio (SLR) quotas and hold them till maturity, Nepal lacks an active bond market or long-term yield curve. Why does this hurt infrastructure finance?',
      introduction:
        'Without a liquid sovereign yield curve, private hydro developers and municipalities cannot price 15-year corporate bonds reliably.',
      sections: [
        [
          '1. Captive Hold-to-Maturity Trap',
          'Bank buyers sit passively on bonds without real-time price discovery, leaving long-term corporate debt unpriced.',
        ],
        [
          '2. Retail E-Bonds & Market-Maker Reforms',
          'Open **Fractional Retail Citizen Savings Bonds** via Nagarik App/ConnectIPS directly to households, introduce **Primary Dealer Market-Making obligations**, and list treasury tranches seamlessly on NEPSE’s electronic bond platform.',
        ],
      ],
      conclusion:
        'Retail digital access and active market-makers build the sovereign yield curve needed for Nepal’s corporate bond market.',
    },
    ne: {
      title: 'सरकारी विकास ऋणपत्रको सक्रिय दोस्रो बजार र दीर्घकालीन प्रतिफल वक्र (Yield Curve)',
      question:
        'वाणिज्य बैंकहरूले वैधानिक तरलता अनुपात (SLR) पुर्याउन मात्र विकास ऋणपत्र किनेर परिपक्वतासम्म थन्क्याउँदा सक्रिय बन्ड बजार र कर्पोरेट ऋणपत्र मूल्य निर्धारणमा परेको असर तथा सुधार लेख्नुहोस् ।',
      introduction:
        'तरल सरकारी ऋणपत्र बजारबिना निजी जलविद्युत् र उद्योगका १०–१५ वर्षे दीर्घकालीन बन्डको ब्याजदर निर्धारण गर्न कठिन हुन्छ ।',
      sections: [
        [
          '१. निष्क्रिय ‘होल्ड–टु–म्याचुरिटी’ पासो',
          'ऋणपत्रको दैनिक किनबेच नहुँदा वास्तविक बजार ब्याजदर वक्र (*Yield Curve*) बन्न सकेको छैन ।',
        ],
        [
          '२. नागरिक डिजिटल बन्ड र प्राइमरी डिलर',
          'सर्वसाधारणले नागरिक एप/कनेक्टआइपिएसबाट सिधै किन्न मिल्ने **खुद्रा डिजिटल बन्ड**, बैंक–ब्रोकर **प्राइमरी डिलर (Market-Maker)** व्यवस्था र नेप्सेमा सहज अनलाइन कारोबार सुचारु गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'सर्वसाधारणको सहज पहुँच र सक्रिय मार्केट–मेकरले नेपालको दीर्घकालीन बन्ड तथा पूर्वाधार वित्त बजारलाई जीवन्त बनाउँछ ।',
    },
    rubric: [
      ['Explained SLR captive holding preventing benchmark yield curves for corporate bonds.', 'SLR होल्डिङले प्रतिफल वक्र र कर्पोरेट बन्ड अवरुद्ध पारेको देखाइएको ।'],
      ['Proposed digital retail access, primary dealers, and live NEPSE bond trading.', 'खुद्रा डिजिटल बन्ड, प्राइमरी डिलर र नेप्से कारोबार सुझाइएको ।'],
    ],
  }),

  p3Q({
    id: 'PSC-WR-3251',
    subject: 'Macroeconomics & Monetary Policy',
    marks: 5,
    sourceTitle: 'NRB Regional CPI Weights — Food vs Housing & Non-Food Inflation Drivers',
    sourcePath: SO_PDF,
    en: {
      title: 'Diagnosing Structural Drivers of Nepali Food & Vegetable Inflation Volatility',
      question:
        'Despite modest non-food prices, Nepal experiences violent seasonal price spikes in potatoes, onions, tomatoes, and pulses—hitting poor households where food eats > 50% of budgets. Analyze structural anti-inflation remedies.',
      introduction:
        'Raising central bank policy interest rates cannot harvest monsoon tomatoes; food inflation in Nepal is predominantly structural and logistic.',
      sections: [
        [
          '1. Supply-Chain Drivers of Food Spikes',
          'Broken rural feeder roads during monsoons, zero decentralized cold-storages causing glut-then-scarcity swings, and multi-layered *Kalimati*-style wholesale syndicates amplify retail markups.',
        ],
        [
          '2. Cold Chains, Digital Mandi & Buffer Reserves',
          'Build **Solar Provincial Cold-Storages**, mandate **Real-Time Farm-to-Market Price Transparency Apps**, break wholesale stall monopolies via **farmer-direct municipal *Haat Bazaars***, and maintain rotating pulse/grain buffer stocks.',
        ],
      ],
      conclusion:
        'Cold storages and competitive wholesale stalls tame food inflation far more effectively than monetary rate hikes alone.',
    },
    ne: {
      title: 'तरकारी र खाद्यान्न मूल्यवृद्धिको संरचनात्मक कारण र आपूर्ति–आधारित नियन्त्रण',
      question:
        'नेपालमा आलु, प्याज, गोलभेँडा र दालको मूल्य मौसमी रूपमा आकाशिँदा विपन्न परिवारको बजेट ध्वस्त हुने गरेको छ । ब्याजदर बढाएर मात्र नरोकिने खाद्य महँगी नियन्त्रण उपाय लेख्नुहोस् ।',
      introduction:
        'नेपालको खाद्य मुद्रास्फीति मौद्रिकभन्दा पनि भण्डारण अभाव, मनसुनी सडक अवरोध र थोक तहको बिचौलिया तहसँग प्रत्यक्ष जोडिएको छ ।',
      sections: [
        [
          '१. खाद्य मूल्य उतारचढावका कारण',
          'बाली आउँदा शीतभण्डार नहुनाले कुहिनु, बेमौसममा आयातमा भर पर्नुपर्नु र थोक मण्डीमा स्टल सिन्डिकेट रहनु मुख्य कारण हुन् ।',
        ],
        [
          '२. शीतभण्डार र किसान–प्रत्यक्ष बजार',
          'प्रदेशस्तरीय **सौर्य शीतभण्डार**, किसानले सिधै बेच्न पाउने **नगर हाटबजार विस्तार**, वास्तविक समयको मूल्य सूचना एप र अत्यावश्यक गेडागुडी/अन्नको घुम्ती बफर भण्डार व्यवस्था गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'शीतभण्डार र प्रतिस्पर्धी किसान बजारले उत्पादकलाई उचित मूल्य र उपभोक्तालाई स्थिर सस्तो भान्सा सुनिश्चित गर्दछ ।',
    },
    rubric: [
      ['Distinguished supply-logistics food shocks from monetary rate tools.', 'आपूर्ति–आधारित खाद्य महँगी र ब्याजदर नीतिको सीमा देखाइएको ।'],
      ['Proposed provincial cold storages, open municipal Haat Bazaars, and buffer reserves.', 'शीतभण्डार, हाटबजार विस्तार र बफर भण्डार सुझाइएको ।'],
    ],
  }),

  p3Q({
    id: 'PSC-WR-3252',
    subject: 'Public Finance & Federalism',
    marks: 5,
    sourceTitle: 'IGFMA 2074 — Subnational Borrowing Covenants & Bailout Moral Hazard',
    sourcePath: FED_PDF,
    en: {
      title: 'Preventing Moral Hazard & Bailout Contagion When Provinces/Palikas Borrow',
      question:
        'As provinces and large metropolitan cities prepare to borrow for urban infrastructure under NNRFC limits, what hard legal rules prevent reckless mayors from assuming Kathmandu will bail out defaulted municipal debts?',
      introduction:
        'Subnational debt distress in countries like Argentina or Brazil nearly bankrupted central treasuries when local deficits assumed implicit federal bailouts.',
      sections: [
        [
          '1. Implicit Bailout Moral Hazard',
          'Banks lend carelessly to politically well-connected mayors if they assume the Federal Treasury will cover defaults out of NNRFC equalization transfers.',
        ],
        [
          '2. Binding "No-Bailout" & Debt-Service Intercepts',
          'Legally enact a strict **"No Federal Bailout" Statutory Clause**, enforce **12% Own-Revenue Debt-Service Ceilings**, ban operating-deficit borrowing ("Golden Rule" strictly for capital assets), and require clean OAG accrual audits.',
        ],
      ],
      conclusion:
        'Explicit no-bailout laws and Golden Rule capital locks harness safe municipal borrowing without endangering Nepal’s macro-fiscal stability.',
    },
    ne: {
      title: 'प्रदेश–स्थानीय ऋणमा ‘कुनै सङ्घीय उद्धार नहुने’ (No-Bailout) नियम र स्वर्ण नियम',
      question:
        'प्रदेश र महानगरले आन्तरिक ऋण उठाउन थाल्दा भोलि ऋण तिर्न नसके सङ्घले तिरिदिन्छ भन्ने गलत अपेक्षा (Moral Hazard) रोक्न कस्ता कडा वित्तीय कानुनी नियम आवश्यक छन् ? लेख्नुहोस् ।',
      introduction:
        'अन्य सङ्घीय मुलुकको अनुभवले स्थानीय तहको अनियन्त्रित ऋणले अन्ततः केन्द्रीय ढुकुटीमै सङ्कट निम्त्याउने खतरा देखाएको छ ।',
      sections: [
        [
          '१. नैतिक जोखिम (Moral Hazard)',
          'ऋण डुबेमा सङ्घीय समानीकरण अनुदानबाट उद्धार भइहाल्छ भन्ने आशाले बैंक र मेयर दुवैलाई गैरजिम्मेवार बनाउँछ ।',
        ],
        [
          '२. नो–बेलआउट र ‘गोल्डेन रुल’ कडाइ',
          'कानुनमै स्पष्ट **“सङ्घीय सरकार जमानी नबस्ने (No-Bailout)”** व्यवस्था, चालू खर्चका लागि ऋण निषेध गरी **पुँजीगत पूर्वाधारमा मात्र सीमित (Golden Rule)** र आन्तरिक आयको १२% ऋण सीमा कडाइका साथ लागू गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'नो–बेलआउट नियम र पुँजीगत ऋण सर्तले उप–राष्ट्रिय ऋणलाई सुरक्षित सहरी विकासको भरपर्दो माध्यम बनाउँछ ।',
    },
    rubric: [
      ['Identified implicit federal bailout moral hazard across banks and mayors.', 'अप्रत्यक्ष सङ्घीय उद्धार अपेक्षाको नैतिक जोखिम देखाइएको ।'],
      ['Specified statutory No-Bailout, Golden Rule (capital only), and 12% service caps.', 'नो–बेलआउट, गोल्डेन रुल र १२% सीमा सुझाइएको ।'],
    ],
  }),

  p3Q({
    id: 'PSC-WR-3253',
    subject: 'Macroeconomics & Social Policy',
    marks: 5,
    sourceTitle: 'Evaluating Remittance Usage — Consumption vs Productive Micro-Asset Conversion',
    sourcePath: SO_PDF,
    en: {
      title: 'Shifting Household Remittances From Status Consumption & Land to Productive Assets',
      question:
        'Over 75% of household remittances in Nepal fund daily consumption, debt repayment, and urban housing plots, while under 5% enters capital formation. Design voluntary nudges—without banning family spending—to raise remittance savings.',
      introduction:
        'Commanding poor migrant families how to spend hard-earned money fails; rewarding productive savings with irresistible incentives works.',
      sections: [
        [
          '1. Why Families Favor Land & Consumption',
          'Urgent food, health, and *Sauji* debt repayment rightly absorb early remittances, while zero accessible rural investment channels push residual savings into plots.',
        ],
        [
          '2. Voluntary Co-Matched Productive Instruments',
          'Offer **Tax-Free Remittance Sovereign Hydro/Infra Bonds**, **1:0.5 Municipal Migrant-Co-Investment Grants** for local cold-stores/homestays, and high-yield **Fixed Education/Entrepreneur Deposits** bundled automatically inside remittance apps.',
        ],
      ],
      conclusion:
        'Attractive tax-free hydro bonds and co-matched municipal agro shares draw diaspora savings voluntarily into nation-building.',
    },
    ne: {
      title: 'परिवारको रेमिट्यान्स खर्चलाई उपभोग र घडेरीबाट उत्पादनशील बचतमा प्रेरित गर्ने उपाय',
      question:
        '७५% भन्दा बढी रेमिट्यान्स दैनिक उपभोग, ऋण तिर्न र घडेरीमा खर्च हुँदा पुँजी निर्माण न्यून छ । परिवारको स्वतन्त्रता नखोसी उत्पादनशील लगानीमा मोड्ने स्वैच्छिक प्रोत्साहन लेख्नुहोस् ।',
      introduction:
        'गाँस–बास र ऋण तिर्ने प्राथमिकता स्वाभाविक हो; बाँकी बचतलाई जग्गाको सट्टा सुरक्षित प्रतिफल दिने विकल्प उपलब्ध गराउनु राज्यको दायित्व हो ।',
      sections: [
        [
          '१. घडेरी र उपभोगतर्फ झुकावको कारण',
          'सुरुवाती वर्ष साहूको ऋण तिर्नै ठिक्क हुनु र ग्रामीण भेगमा भरपर्दो सानो लगानी माध्यम नहुँदा बचत घडेरीतिर जान्छ ।',
        ],
        [
          '२. करमुक्त ऊर्जा बन्ड र पालिका सह–लगानी',
          'रेमिट्यान्स एपमै सहज **करमुक्त जलविद्युत्/पूर्वाधार बन्ड**, स्थानीय कोल्डस्टोर र होमस्टेमा **पालिका सह–लगानी अनुदान** तथा आकर्षक **बाल–शिक्षा उच्च ब्याज खाता** उपलब्ध गराइनुपर्छ ।',
        ],
      ],
      conclusion:
        'सुरक्षित उच्च प्रतिफलका बन्ड र स्थानीय सह–लगानी अवसरले रेमिट्यान्स बचतलाई स्वेच्छिक रूपमै उत्पादनशील पुँजीमा रूपान्तरण गर्दछ ।',
    },
    rubric: [
      ['Validated basic consumption/debt repayment while highlighting missing rural asset channels.', 'आधारभूत उपभोग र ग्रामीण लगानी विकल्प अभाव स्पष्ट पारिएको ।'],
      ['Proposed tax-free hydro bonds, municipal co-grants, and mobile-app savings products.', 'करमुक्त बन्ड, पालिका सह–लगानी र मोबाइल बचत सुझाइएको ।'],
    ],
  }),

  p3Q({
    id: 'PSC-WR-3254',
    subject: 'Trade & Development Strategy',
    marks: 5,
    sourceTitle: 'Customs Valuation Database & Combating Twin-Invoice Under/Over-Invoicing',
    sourcePath: CORR_PDF,
    en: {
      title: 'Reforming Customs Valuation Beyond Arbitrary Reference Lists to Curb Under-Invoicing',
      question:
        'When customs offices rely on rigid outdated reference valuation books rather than WTO transaction values, honest importers suffer arbitrary markups while smugglers split twin invoices via *Hundi*. Propose modern valuation governance.',
      introduction:
        'Outdated manual valuation books breed bribery at customs desks while failing to track real-time global commodity prices.',
      sections: [
        [
          '1. Arbitrary Reference-Book Traps',
          'Discrepancies between official WTO transaction-value principles and rigid internal reference circulars fuel endless Revenue Tribunal disputes.',
        ],
        [
          '2. Live Global Price Feeds & Digital L/C Matching',
          'Integrate **Real-Time International Commodity & Manufacturer E-Catalog APIs** inside ASYCUDA alongside **NRB Electronic Letter-of-Credit / TT Bank Settlement Matching** so actual bank remittances validate customs declarations cleanly.',
        ],
      ],
      conclusion:
        'Matching bank-wired payment trails with live global e-catalog APIs eliminates both arbitrary customs harassment and twin-invoice fraud.',
    },
    ne: {
      title: 'भन्सार मूल्याङ्कन सुधार: स्वेच्छाचारी सन्दर्भ पुस्तिकाबाट वास्तविक डिजिटल कारोबार मिलान',
      question:
        'पुरानो सन्दर्भ मूल्य पुस्तिकाका आधारमा भन्सार जाँचपास हुँदा इमानदार आयातकर्ता मर्कामा पर्ने तर दुईवटा बिल (Twin Invoice) बाट न्यून–बिजकीकरण नरोकिने समस्या समाधान गर्ने उपाय लेख्नुहोस् ।',
      introduction:
        'विश्व व्यापार सङ्गठन (WTO) को वास्तविक कारोबार मूल्य सिद्धान्त र बैंक भुक्तानी प्रविधि नजोडिँदा भन्सारमा विवाद र चुहावट कायम छ ।',
      sections: [
        [
          '१. सन्दर्भ पुस्तिकाको दोष',
          'म्यानुअल सन्दर्भ सूचीले बजारको वास्तविक घटबढ नदेखाउँदा तजबिजी बार्गेनिङ र राजस्व न्यायाधिकरणमा मुद्दा थुप्रिने गरेको छ ।',
        ],
        [
          '२. लाइभ मूल्य डाटा र बैंकिङ L/C मिलान',
          'आसिकुडा प्रणालीमा **अन्तर्राष्ट्रिय उत्पादक मूल्य डाटाबेस** र **राष्ट्र बैंकको प्रतीतपत्र (L/C)/TT भुक्तानी विवरण स्वचालित मिलान** जोडी वास्तविक बैंकिङ कारोबारलाई मान्यता दिइनुपर्छ ।',
        ],
      ],
      conclusion:
        'बैंक भुक्तानी ट्र्याकिङ र लाइभ विश्व मूल्य डाटाले भन्सार तजबिजी र न्यून–बिजकीकरण दुवै एकसाथ अन्त्य गर्दछ ।',
    },
    rubric: [
      ['Critiqued outdated reference books vs WTO transaction-value principles.', 'सन्दर्भ पुस्तिका र WTO कारोबार मूल्य सिद्धान्तको द्वन्द्व देखाइएको ।'],
      ['Proposed live global catalog feeds plus automated NRB L/C-TT matching.', 'लाइभ मूल्य डाटा र बैंकिङ L/C मिलान सुझाइएको ।'],
    ],
  }),

  p3Q({
    id: 'PSC-WR-3255',
    subject: 'Development Economics & Transformation',
    marks: 10,
    sourceTitle: 'National Economic Transformation — Breaking Nepal’s Low-Equilibrium Remittance Trap',
    sourcePath: SO_PDF,
    en: {
      title: 'Breaking Nepal’s Low-Equilibrium Remittance–Import–Revenue Trap Toward Industrial Maturity',
      question:
        'Nepal sits locked in a self-reinforcing equilibrium: youth leave → remittances flow → imports surge → customs duties fund government salaries → domestic manufacturing stays uncompetitive → more youth leave. Architect a structural exit strategy.',
      introduction:
        'Comfortable short-term customs and remittance stability hides deep long-term deindustrialization that no developing country can sustain indefinitely.',
      sections: [
        [
          '1. Mechanics of the Low-Equilibrium Trap',
          'Easy import VAT/customs revenue reduces political urgency to fix business permits, land ceilings, industrial electricity, or technical vocational schools.',
          'Meanwhile, high domestic consumption inflation erodes factory margins, driving the next cohort of graduates to airport departure gates.',
        ],
        [
          '2. Coordinated Four-Engine Structural Exit',
          '**Fiscal Pivot**: Shift progressively from border-duty dependence toward broad **corporate compliance, property taxes, and hydro/service royalties**.',
          '**Clean Energy Industrial Advantage**: Price surplus wet-season hydro competitively for **green steel, data centers, electric transit, and cold chains**.',
          '**Human Capital Retention**: Couple dual industry apprenticeships and modern STEM colleges with meritocratic civil/corporate hiring.',
          '**Predictable Governance**: Lock 5-year regulatory stability and digital single-window clearances to attract export-oriented FDI.',
        ],
      ],
      conclusion:
        'Only replacing the import-customs comfort zone with competitive hydro-powered manufacturing, digital services, and domestic job dignity breaks Nepal’s remittance trap.',
    },
    ne: {
      title: 'नेपालको ‘रेमिट्यान्स–आयात–भन्सार राजस्व’ को दुश्चक्र तोड्ने संरचनात्मक रूपान्तरण रणनीति',
      question:
        'युवा विदेशिने → रेमिट्यान्स भित्रिने → आयात बढ्ने → भन्सार राजस्वले सरकार चल्ने → स्वदेशी उद्योग थला पर्ने → झन् युवा पलायन हुने नेपालको निम्न–सन्तुलन पासो कसरी तोड्ने ? समग्र रणनीति लेख्नुहोस् ।',
      introduction:
        'सजिलो भन्सार राजस्व र रेमिट्यान्सले तत्कालको अर्थतन्त्र चलाए पनि स्वदेशी उत्पादन आधार र युवा श्रमशक्ति रित्तिँदै जाने गम्भीर संरचनात्मक सङ्कट निम्त्याएको छ ।',
      sections: [
        [
          '१. दुश्चक्रको अर्थतन्त्र',
          'आयात भन्सारबाट सजिलै तलब चल्दा उद्योगमैत्री सुधार र गुणस्तरीय शिक्षातर्फ राजनीतिक दबाब कमजोर भयो जसले अर्को पुस्तालाई पनि विमानस्थलतर्फ धकेल्यो ।',
        ],
        [
          '२. चार–इन्जिन संरचनात्मक निकास',
          '**वित्तीय मोड**: भन्सार निर्भरता घटाई आन्तरिक प्रत्यक्ष कर र जलविद्युत् रोयल्टीमा आधारित बन्ने; **स्वच्छ ऊर्जा लाभ**: सस्तो बिजुली डाटा सेन्टर, हरित उद्योग र शीतभण्डारमा खपत गर्ने; **सीप र मेरिट**: प्राविधिक प्रशिक्षार्थी र निष्पक्ष रोजगारी; तथा **स्थिर शासन**: ५ वर्षे नीति स्थिरताबाट निर्यातमुखी FDI भित्र्याइनुपर्छ ।',
        ],
      ],
      conclusion:
        'सजिलो आयात करको निर्भरता त्यागेर सस्तो जलविद्युत्, डिजिटल सेवा र मर्यादित स्वदेशी रोजगारीमा आधारित उत्पादनमुखी अर्थतन्त्र निर्माण नै नेपालको एकमात्र दिगो निकास हो ।',
    },
    rubric: [
      ['Mapped all 6 links of the self-reinforcing remittance-import-customs-migration trap.', 'रेमिट्यान्स–आयात–भन्सार–पलायन दुश्चक्रको पूर्ण विश्लेषण गरिएको ।'],
      ['Integrated fiscal shift, hydro-industrial pricing, skills, and FDI stability.', 'वित्तीय मोड, हरित ऊर्जा उद्योग, सीप र स्थिर नीतिको एकीकृत निकास दिइएको ।'],
    ],
  }),
];
