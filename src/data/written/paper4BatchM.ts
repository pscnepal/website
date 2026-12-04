import { p4Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const FIN_PDF = '/materials/public-procurement-fiscal-act.pdf';
const GG_PDF = '/materials/good-governance-act-2064.pdf';
const LGOA_PDF = '/materials/local-government-operation-act-2074.pdf';
const CSA_PDF = '/materials/civil-service-act-2049.pdf';
const CORR_PDF = '/materials/corruption-prevention-act-2059.pdf';
const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';
const SO_PDF = '/materials/psc-section-officer-syllabus.pdf';
const HERITAGE_PDF = '/materials/nepal-parichaya-culture-heritage.pdf';
const GEO_PDF = '/materials/nepal-parichaya-geography.pdf';

export const PAPER_4_BATCH_M_QUESTIONS: WrittenQuestion[] = [
  p4Q({
    id: 'PSC-WR-4376',
    subject: 'Infrastructure Quality Supervision',
    marks: 10,
    sourceTitle: 'Electricity Act / DoED Standards & Public Infrastructure QA Rules',
    sourcePath: SO_PDF,
    en: {
      title: 'Auditing Hydropower Tunnel & Dam Quality Assurance Logs by Provincial Energy Engineers',
      question:
        'Several small and medium hydropower headrace tunnels and intake cofferdams suffer premature concrete lining collapse or flood failure shortly after commercial commissioning. Design a rigorous engineering quality-assurance audit protocol for DoED/provincial regulators.',
      introduction:
        'Post-disaster hydropower failures endanger downstream settlements while eroding investor confidence and national electricity security.',
      sections: [
        [
          '1. Independent Non-Destructive & Core-Log Verification',
          '**Hold-Point Witnessing Before Tunnel Lining**: Mandate independent regulator inspections at key geotechnical hold points—rock-bolt pull tests, shotcrete thickness cores, and waterproof membrane welds—before contractors pour final concrete.',
          '**Cross-Audit Batching-Plant & Lab Cube Crushing Logs**: Reconcile computerized concrete batching-plant cement mix records directly against accredited 28-day compressive strength logs rather than developer self-certificates.',
        ],
        [
          '2. Hydrological Spillway & Dam Safety Certifications',
          'Condition **Commercial Operation Date (COD) Power-Purchase Clearance** on an independent *Dam Safety Panel* stress-test verifying PMF (Probable Maximum Flood) spillway gate operation and early-warning siren links to downstream wards.',
        ],
      ],
      conclusion:
        'Mandatory geotechnical hold-point audits and independent Dam Safety COD clearances turn paper hydro QA into real structural safety.',
    },
    ne: {
      title: 'जलविद्युत् सुरुङ र बाँध निर्माण गुणस्तर आश्वासन (QA) लगको प्रादेशिक तथा संघीय ऊर्जा इन्जिनियरिङ लेखापरीक्षण',
      question:
        'साना तथा मझौला जलविद्युत् आयोजनाका हेडरेस सुरुङ र इन्टेक बाँध व्यावसायिक उत्पादन सुरु भएको छोटो समयमै भत्कने वा बाढीले बगाउने घटना दोहोरिएका छन् । कडा प्राविधिक गुणस्तर लेखापरीक्षण कार्यविधि बनाउनुहोस् ।',
      introduction:
        'निर्माण चरणमा गुणस्तर सम्झौता हुँदा तल्लो तटीय बस्तीमा मानवीय जोखिम र राष्ट्रिय विद्युत् प्रणालीमा अर्बौँको क्षति पुग्छ ।',
      sections: [
        [
          '१. निर्माण रोकावट विन्दु (Hold-Point) र स्वतन्त्र कोर परीक्षण',
          '**सुरुङ लाइनिङअघिको अनिवार्य साक्षी परीक्षण**: रक-बोल्ट तान्ने क्षमता, सटक्रिटको मोटाइ र वाटरप्रुफ झिल्लीको परीक्षण नियामक इन्जिनियरको रोहवरमा पास भएपछि मात्र अन्तिम ढलान अनुमति दिनुपर्छ ।',
          '**ब्याचिङ प्लान्ट र २८-दिने क्युब मिलान**: प्रवर्द्धकको कागजी रिपोर्ट होइन, कम्प्युटराइज्ड ब्याचिङ प्लान्टको सिमेन्ट अनुपात र स्वतन्त्र प्रयोगशालाको २८-दिने मजबुती रिपोर्ट भिडाउनुपर्छ ।',
        ],
        [
          '२. बाँध सुरक्षा प्यानल प्रमाणीकरण र पूर्वसूचना',
          'स्वतन्त्र **बाँध सुरक्षा विज्ञ प्यानल** बाट उच्चतम बाढी (PMF) निकास ढोका र तल्लो बस्तीको साइरन प्रणाली प्रमाणित भएपछि मात्र व्यावसायिक उत्पादन अनुमति दिनुपर्छ ।',
        ],
      ],
      conclusion:
        'होल्ड-पोइन्ट परीक्षण र स्वतन्त्र बाँध सुरक्षा प्रमाणीकरणले जलविद्युत् संरचनालाई बाढी र भूगर्भीय जोखिमबाट सुरक्षित बनाउँछ ।',
    },
    rubric: [
      ['Enforces tunnel/intake QA hold-points and independent 28-day lab cube tests', 'सुरुङ/बाँध होल्ड-पोइन्ट साक्षी जाँच र स्वतन्त्र २८-दिने क्युब परीक्षण अनिवार्य गरेको'],
      ['Requires Dam Safety Panel sign-off on PMF spillways and sirens before COD', 'व्यावसायिक उत्पादनअघि बाँध सुरक्षा प्यानलबाट निकास ढोका र साइरन प्रमाणित गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4377',
    subject: 'Local Education Supervision',
    marks: 5,
    sourceTitle: 'Local Government Operation Act 2074 Sec. 11(2)(h) & School Inspection',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Running Unannounced School Teacher-Attendance & Midday-Meal Spot Audits',
      question:
        'Community schools in many *Palikas* experience chronic teacher proxy attendance (*Khepala Teacher* sub-contracting) and watered-down *Diwa Khaja* midday meals despite 100% EMIS payroll billing. Design a constructive yet firm municipal spot-audit SOP.',
      introduction:
        'Absentee teachers and siphoned nutrition grants directly rob rural public-school children of both learning and health.',
      sections: [
        [
          '1. Surprise Classroom Verification & Biometric Cross-Checks',
          '**Unannounced Morning Headcounts & Classroom Observation**: Send joint Municipal Education Officer–Ward Citizen monitors unannounced at 10:15 AM to verify live classroom teaching against approved *Darbandi* rosters and parent-teacher display boards.',
          '**Zero-Tolerance Proxy Teaching Ban**: Treat unauthorized substitute (*Khepala*) arrangements as grave misconduct triggering instant salary stoppage and departmental action.',
        ],
        [
          '2. Nutrition-Plate & EMIS-Kitchen Alignment',
          'Inspect hot midday-meal portions, iodized salt/egg/pulse menus, and clean kitchens jointly with mothers’ committees, deducting inflated student headcount variances automatically from subsequent grants.',
        ],
      ],
      conclusion:
        'Unannounced classroom spot audits paired with mothers-committee meal checks restore teaching hours and nutritious school lunches.',
    },
    ne: {
      title: 'सामुदायिक विद्यालयमा शिक्षक उपस्थिति (खेपाला नियन्त्रण) र दिवा खाजाको आकस्मिक स्थलगत अनुगमन विधि',
      question:
        'कतिपय सामुदायिक विद्यालयमा दरबन्दीका शिक्षक आफैँ नपढाई सस्तोमा ‘खेपाला शिक्षक’ राख्ने र दिवा खाजामा गुणस्तरहीन वा थोरै खाना दिएर पूरा बिल भुक्तानी लिने गुनासो छ । प्रभावकारी आकस्मिक विद्यालय अनुगमन कार्यविधि बनाउनुहोस् ।',
      introduction:
        'नियमित पठनपाठन र पोषणयुक्त दिवा खाजाको अभावले गरिब घरपरिवारका बालबालिकाको सिकाइ र स्वास्थ्य दुवैमा गम्भीर क्षति पुर्‍याउँछ ।',
      sections: [
        [
          '१. आकस्मिक कक्षाकोठा निरीक्षण र खेपाला शिक्षक नियन्त्रण',
          '**बिहान १०:१५ बजेको छड्के जाँच**: पालिका शिक्षा अधिकृत र अभिभावक प्रतिनिधिले पूर्वसूचनाबिना विद्यालय पुगी स्वीकृत दरबन्दीअनुसार वास्तविक शिक्षक कक्षामा उपस्थित भए/नभएको रुजु गर्नुपर्छ ।',
          '**खेपाला प्रथामा तत्काल तलब रोक्का**: अनधिकृत सट्टा शिक्षक राखेको भेटिए तुरुन्त तलब रोक्का गरी प्रधानाध्यापक र सम्बन्धित शिक्षकलाई विभागीय कारबाही गर्नुपर्छ ।',
        ],
        [
          '२. आमा समूहको रोहवरमा दिवा खाजा गुणस्तर जाँच',
          'स्थानीय आमा समूहसँग मिलेर ताजा मेनु, भान्सा सफाइ र वास्तविक विद्यार्थी संख्या भिडाई नक्कली हाजिरीको अनुदान कट्टा गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'आकस्मिक कक्षा निरीक्षण र अभिभावक संलग्न खाजा अनुगमनले सामुदायिक विद्यालयको पठनपाठन र बालपोषण दुवै सुधार्छ ।',
    },
    rubric: [
      ['Checks real classroom presence, substitute logs, and kitchen midday-meal portions', 'कक्षाकोठा उपस्थिति, सट्टा शिक्षक अभिलेख र दिवा खाजा गुणस्तर स्थलगत जाँच गरेको'],
      ['Ties municipal school grants to verified attendance and parent committee audits', 'प्रमाणीकृत हाजिरी र अभिभावक समिति अनुगमनसँग विद्यालय अनुदान जोडेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4378',
    subject: 'Rural Public Health Logistics',
    marks: 5,
    sourceTitle: 'Public Health Service Act 2075 & National Immunization Cold-Chain Norms',
    sourcePath: GG_PDF,
    en: {
      title: 'Managing Cold-Chain Vaccine Power-Outage Escalation Drills in Off-Grid Health Posts',
      question:
        'Extended monsoon grid blackouts and dead solar batteries at remote hill health posts risk silently spoiling temperature-sensitive pentavalent, measles, and rabies vaccines between 2°C–8°C limits. Design a reliable rural cold-chain escalation SOP.',
      introduction:
        'Spoiled vaccines injected without potency leave rural infants unprotected against fatal preventable outbreaks.',
      sections: [
        [
          '1. Continuous Digital Data-Logging & Solar Battery Redundancy',
          '**30-Day Electronic Freeze-Tag & SMS Alarms**: Equip every rural ILR (Ice-Lined Refrigerator) with calibrated digital temperature loggers transmitting SMS breach alerts whenever internal storage drifts outside 2°C–8°C for over 2 hours.',
          '**Dual Solar-Backup & Phase-Change Holdover Packs**: Require 72-hour autonomous solar LiFePO4 battery sizing plus pre-conditioned icepacks inside insulated passive cold boxes.',
        ],
        [
          '2. 4-Hour District Transfer Drills & VVM Audits',
          'Practice quarterly **"Code Cold-Chain" Evacuation Drills** transferring vaccines within 4 hours to nearest District Hospital backup hubs while discarding any vial failing Vaccine Vial Monitor (VVM) Stage 3/4 checks.',
        ],
      ],
      conclusion:
        'SMS temperature alerts, 72-hour solar redundancy, and 4-hour evacuation drills safeguard rural vaccine potency through monsoon blackouts.',
    },
    ne: {
      title: 'विद्युत् नपुगेका ग्रामीण स्वास्थ्य चौकीमा खोप कोल्ड-चेन (२°–८°से.) र विद्युत् अवरोध प्रतिकार्य अभ्यास',
      question:
        'दुर्गम पहाडी स्वास्थ्य चौकीमा लामो समय बिजुली जाँदा वा सोलार ब्याट्री बिग्रँदा बालखोप तथा रेबिज भ्याक्सिनको २° देखि ८° सेन्टिग्रेड तापक्रम टुट्ने र खोप निष्क्रिय हुने जोखिम रहन्छ । भरपर्दो कोल्ड-चेन कार्यविधि बनाउनुहोस् ।',
      introduction:
        'तापक्रम बिग्रिएको खोप बालबालिकालाई लगाउँदा रोग प्रतिरोधक क्षमता नबन्ने भएकाले निरन्तर डिजिटल तापक्रम निगरानी अनिवार्य हुन्छ ।',
      sections: [
        [
          '१. डिजिटल तापक्रम अलार्म र ७२-घण्टे सोलार जगेडा',
          '**एसएमएस तापक्रम चेतावनी**: प्रत्येक भ्याक्सिन फ्रिज (ILR) मा २°–८° से. भन्दा बाहिर २ घण्टाभन्दा बढी तापक्रम सरेमा तुरुन्त स्वास्थ्य प्रमुखलाई एसएमएस आउने डिजिटल लगर जडान गर्नुपर्छ ।',
          '**दोहोरो सोलार ब्याट्री र आइसप्याक**: कम्तीमा ७२ घण्टा टिक्ने सौर्य ब्याट्री र आकस्मिक कोल्ड-बक्स सधैँ तयार राख्नुपर्छ ।',
        ],
        [
          '२. ४-घण्टे स्थानान्तरण अभ्यास र भीभीएम (VVM) परीक्षण',
          'हरेक त्रैमासिकमा बिजुली अवरोध भए **४ घण्टाभित्र नजिकको अस्पतालमा खोप सार्ने पूर्वाभ्यास** गर्दै रङ बदलिएको (VVM Stage 3/4) खोप तत्काल अलग्याउनुपर्छ ।',
        ],
      ],
      conclusion:
        'डिजिटल तापक्रम अलार्म, ७२-घण्टे सोलार क्षमता र ४-घण्टे स्थानान्तरण अभ्यासले दुर्गमका बालबालिकाले सुरक्षित र प्रभावकारी खोप पाउने सुनिश्चित गर्छ ।',
    },
    rubric: [
      ['Maintains 2–8°C continuous loggers, solar/LPG backups, and ice-pack contingency', '२–८ डिग्री तापक्रम लगर, सौर्य/एलपीजी जगेडा र आइसप्याक योजना राखेको'],
      ['Conducts quarterly blackout drills and batch potency freeze-tag checks', 'त्रैमासिक विद्युत् कटौती अभ्यास र भ्याक्सिन फ्रिज-ट्याग परीक्षण गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4379',
    subject: 'Veterinary Public Health & Food Safety',
    marks: 5,
    sourceTitle: 'Animal Slaughterhouse & Meat Inspection Act 2055 & LGOA 2074',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Enforcing Municipal Slaughterhouse & Dairy Pasteurization Veterinary Inspection Protocols',
      question:
        'Unregulated roadside meat chopping and unpasteurized raw dairy supply chains spread zoonotic brucellosis, tapeworms, and bacterial diarrhea across fast-growing municipalities. Design a practical municipal veterinary inspection SOP.',
      introduction:
        'Modern urban sanitation requires separating illegal street slaughter from certified ante-mortem and post-mortem veterinary controls.',
      sections: [
        [
          '1. Mandatory Ante-Mortem & Post-Mortem Veterinary Stamping',
          '**Zoned Municipal Abattoirs**: Prohibit open-drain roadside livestock slaughtering; channel municipal butchers through hygienic central or ward abattoirs featuring potable wash-water, tiled chillers, and wastewater traps.',
          '**Certified Meat Inspector Stamp**: Require municipal veterinary doctors/technicians to verify live animal health (*Ante-Mortem*) and stamp inspected carcasses daily before retail shop dispatch.',
        ],
        [
          '2. Rapid Milk Fat/Adulteration & Coliform Strip Audits',
          'Equip Municipal Consumer Cells with portable ultrasonic milk analyzers and antibiotic-residue/caustic-soda test kits for surprise dawn dairy tanker inspections.',
        ],
      ],
      conclusion:
        'Veterinary-stamped abattoirs and dawn dairy adulteration spot-tests protect municipal consumers cleanly from foodborne zoonoses.',
    },
    ne: {
      title: 'नगरपालिका बधशाला र दूध पाश्चराइजेसनको पशु-चिकित्सा निरीक्षण तथा खाद्य सुरक्षा कार्यविधि',
      question:
        'सडकछेउको खुला मासु काँटछाँट र मिसावटयुक्त काँचो दूध बिक्रीले सहरमा जुनेटिक रोग र झाडापखाला फैलाउने जोखिम बढाएको छ । व्यवहारिक नगर पशु-चिकित्सा निरीक्षण कार्यविधि बनाउनुहोस् ।',
      introduction:
        'उपभोक्ताको स्वास्थ्य रक्षाका लागि वधपूर्व र वधपछिको पशु-चिकित्सा जाँच तथा डेरी गुणस्तर परीक्षण स्थानीय सरकारको आधारभूत दायित्व हो ।',
      sections: [
        [
          '१. वधशाला व्यवस्थापन र पशु-चिकित्सकको प्रमाणित छाप',
          '**खुला सडक वध निषेध**: ढल छेउमा खुला पशु वध रोक लगाई स्वच्छ पानी, चिलिङ र फोहोर प्रशोधनसहितको व्यवस्थित बधशालामा मात्र काटमार गराउनुपर्छ ।',
          '**वधपूर्व तथा वधपछि जाँच र छाप**: पशु चिकित्सकले जीवित पशुको स्वास्थ्य र काटिएको मासु परीक्षण गरी दैनिक प्रमाणित छाप लगाएपछि मात्र पसलमा बिक्री अनुमति दिनुपर्छ ।',
        ],
        [
          '२. बिहानी डेरी ट्याङ्कर र एन्टिबायोटिक परीक्षण',
          'नगर अनुगमन टोलीले बिहानै दूध संकलन केन्द्रमा पोर्टेबल ल्याक्टो-एनलाइजरबाट सोडा, युरिया र एन्टिबायोटिक अवशेषको छड्के जाँच गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'प्रमाणित बधशाला छाप र बिहानी डेरी गुणस्तर परीक्षणले सहरी मासु तथा दुग्धजन्य खाद्य सुरक्षालाई बलियो बनाउँछ ।',
    },
    rubric: [
      ['Mandates ante/post-mortem vet stamps, chilled transport, and FSSAI/DFTQC checks', 'पशु चिकित्सक छाप, चिस्यान ढुवानी र खाद्य प्रविधि गुणस्तर जाँच अनिवार्य गरेको'],
      ['Shuts down unhygienic slabs via joint municipal-veterinary surprise inspections', 'नगर र पशु सेवाको संयुक्त आकस्मिक जाँचबाट अस्वस्थकर वधशाला बन्द गराएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4380',
    subject: 'Disaster Incident Command',
    marks: 10,
    sourceTitle: 'DRRM Act 2074 & Multi-Agency Highway Search & Rescue Norms',
    sourcePath: GEO_PDF,
    en: {
      title: 'Coordinating Multi-Agency Search & Rescue (SAR) Incident Command Posts After Bus Plunges',
      question:
        'When an overloaded passenger bus plunges down a steep Trishuli or Karnali gorge into swollen rapids, overlapping crowds, conflicting orders between Police/APF/Army divers, and delayed trauma dispatch cost golden hours. Design a unified SAR Incident Command Post (ICP) SOP.',
      introduction:
        'Mountain river rescues fail when fragmented responders arrive without unified command, shoreline crowd control, or pre-staged trauma corridors.',
      sections: [
        [
          '1. Unified Single Incident Commander & Sector Zoning',
          '**Immediate ICP Activation (<15 Min)**: Establish a visible roadside Incident Command Post co-led by the CDO-designated Incident Commander unifying Nepal Police, Armed Police Force (APF) Swift-Water Rescue Divers, Nepali Army Rope Teams, and District Health triage.',
          '**Strict Three-Ring Perimeter Control**: Keep onlookers and cameras behind an Outer Cordon, staging ambulances and stretchers in a clear Middle Zone while rope/raft specialists work inside the Inner Gorge Zone.',
        ],
        [
          '2. Golden-Hour Trauma Triage & Hospital Pre-Alert',
          'Apply **START Color-Coded Triage Tags (Red/Yellow/Green)** on shore while transmitting live trauma headcounts to trauma hospitals and helicopter medevac desks simultaneously.',
        ],
      ],
      conclusion:
        'A single unified ICP, clear three-ring crowd cordons, and color-coded trauma pre-alerts maximize survival during mountain highway disasters.',
    },
    ne: {
      title: 'राजमार्ग बस दुर्घटनामा बहु-निकाय खोज तथा उद्धार (SAR) र एकीकृत कमान्ड पोष्ट सञ्चालन कार्यविधि',
      question:
        'त्रिशूली वा कर्णालीजस्ता गहिरा नदी र भिरालो खोंचमा यात्रुवाहक बस खस्दा अनावश्यक भीड, सुरक्षा निकायबीच आदेशको दोहोरोपना र अस्पताल समन्वय ढिलाइले ‘गोल्डेन आवर’ खेर जाने गरेको छ । एकीकृत उद्धार कमान्ड पोष्ट कार्यविधि बनाउनुहोस् ।',
      introduction:
        'भिरालो र तीव्र बहाव भएको नदी उद्धारमा एकल कमान्ड, भीड घेराबन्दी र द्रुत ट्रमा प्रेषण नै जीवन बचाउने निर्णायक तत्व हुन् ।',
      sections: [
        [
          '१. एकीकृत कमान्ड पोष्ट (ICP) र त्रि-स्तरीय सुरक्षा घेरा',
          '**१५ मिनेटभित्र एकल कमान्ड**: प्रजिअको समन्वयमा नेपाल प्रहरी, सशस्त्र प्रहरीका गोताखोर, नेपाली सेनाको डोरी उद्धार टोली र स्वास्थ्यकर्मीलाई एउटै देखिने कमान्ड पोष्टमुनि परिचालन गर्नुपर्छ ।',
          '**तीन-तहको क्षेत्र विभाजन**: सर्वसाधारण र युट्युबरलाई बाहिरी घेरामा रोकी मध्य क्षेत्रमा एम्बुलेन्स/स्ट्रेचर लाइन र भित्री खोंचमा तालिमप्राप्त उद्धारकर्ता मात्र पठाउनुपर्छ ।',
        ],
        [
          '२. गोल्डेन आवर ट्रयाज र अस्पताल पूर्वसूचना',
          'किनारमै रातो/पहेँलो/हरियो रङको **प्राथमिकता वर्गीकरण (START Triage)** गरी नजिकको ट्रमा सेन्टर र हेलिकोप्टर उद्धार कक्षलाई तत्काल संख्या सूचित गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'एकीकृत कमान्ड पोष्ट, भीड नियन्त्रण घेरा र रङ-आधारित ट्रयाजले कठिन राजमार्ग दुर्घटनामा घाइतेको जीवनरक्षा दर उच्च बनाउँछ ।',
    },
    rubric: [
      ['Establishes unified Incident Command Post combining Police, APF, Army, and local divers', 'प्रहरी, सशस्त्र, सेना र स्थानीय गोताखोर समेटिएको एकीकृत कमान्ड पोस्ट स्थापना गरेको'],
      ['Enforces downstream riverbank observation grids, drone thermal sweeps, and family briefs', 'तल्लो तटीय खोज ग्रिड, ड्रोन खोजी र पीडित परिवारलाई नियमित सूचना दिएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4381',
    subject: 'Multi-Agency Labor Inspection',
    marks: 5,
    sourceTitle: 'Labor Act 2074, Child Labor Act 2056 & Occupational Safety Rules',
    sourcePath: CSA_PDF,
    en: {
      title: 'Auditing Brick-Kiln Labor, Wage & Child-Labor Compliance Jointly (Labor + Police + Palika)',
      question:
        'Thousands of migrant and Dalit families work seasonal 6-month brick-kiln shifts under opaque *Peshgi* debt-bondage advances, hazardous coal-smoke exposure, and missing safety boots. Design a joint seasonal kiln compliance SOP.',
      introduction:
        'Seasonal brick kilns escape routine factory inspections unless multi-agency teams target pre-firing and firing windows jointly.',
      sections: [
        [
          '1. Integrated Pre-Season & Mid-Season Joint Audits',
          '**Mandatory Digital Worker & Family Rosters**: Require kiln operators before firing kilns in Mangsir to file full family rosters with Municipalities and Labor Offices—separating working adults from accompanying school-age children.',
          '**Minimum Wage + PPE + Crèche Enforcement**: Audit piece-rate brick tallies against statutory minimum wages, mandate dust masks/safety gloves, and require on-site temporary classrooms/daycare (*Baal Bikash Kendra*) linked to municipal schools.',
        ],
        [
          '2. Debt-Bondage (*Bandha Shram*) & Toxic Emission Sanctions',
          'Prosecute coercive *Peshgi* debt withholding under anti-forced-labor provisions while sealing zigzag-kiln violators breaching particulate air standards.',
        ],
      ],
      conclusion:
        'Pre-season family rosters, wage tally audits, and on-site childcare centers eradicate bonded and child labor inside seasonal brick kilns.',
    },
    ne: {
      title: 'इँटाभट्टामा श्रम, ज्याला, बालश्रम र व्यवसायजन्य सुरक्षाको संयुक्त निरीक्षण कार्यविधि',
      question:
        'मौसमी इँटाभट्टामा हजारौँ मजदुर परिवार ‘पेश्की ऋण’ को बन्धन, कम ज्याला, सुरक्षा सामग्रीको अभाव र बालश्रममा पर्ने गरेका छन् । श्रम कार्यालय, प्रहरी र पालिकाको संयुक्त भट्टा निरीक्षण कार्यविधि बनाउनुहोस् ।',
      introduction:
        'मौसमी उद्योग भएकाले मंसिर–वैशाखको सञ्चालन अवधिलाई लक्षित गरी संयुक्त निरीक्षण नगरेसम्म इँटाभट्टाको श्रम शोषण रोकिँदैन ।',
      sections: [
        [
          '१. भट्टी सल्काउनुअघिको दर्ता र कार्यस्थल सुविधा',
          '**पूर्ण मजदुर तथा बालबालिका लगत**: भट्टी सञ्चालनअघि नै काम गर्ने वयस्क र सँगै आएका बालबालिकाको नामावली पालिका र श्रम कार्यालयमा बुझाउनुपर्ने अनिवार्य गर्नुपर्छ ।',
          '**न्यूनतम ज्याला, सुरक्षा सामग्री र शिशुस्याहार**: गन्तीअनुसारको ज्याला बैंक/अभिलेखमा राख्ने, मास्क–पन्जा उपलब्ध गराउने र भट्टामै अस्थायी बालविकास कक्षा तथा नजिकको विद्यालय भर्ना सुनिश्चित गर्नुपर्छ ।',
        ],
        [
          '२. बाँधा श्रम र प्रदूषणमा संयुक्त कारबाही',
          'ऋणको नाममा जबर्जस्ती काम लगाउनेमाथि श्रम तथा फौजदारी कारबाही र जिगज्याग चिम्नी मापदण्ड मिच्ने भट्टीमा सिलबन्दी गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'पूर्व-दर्ता, ज्याला मिलान र भट्टी परिसरमै बालशिक्षा केन्द्रको अनिवार्यताले मौसमी इँटाभट्टामा मर्यादित श्रम स्थापित गर्छ ।',
    },
    rubric: [
      ['Verifies zero child labor, written contracts, and safe brick-kiln crèche facilities', 'बालश्रम शून्यता, लिखित ज्याला र सुरक्षित शिशु स्याहार केन्द्र संयुक्त अनुगमन गरेको'],
      ['Coordinates school enrollment for migrant workers’ children and smoke-stack norms', 'मजदुर बालबालिकाको विद्यालय भर्ना र चिम्नी धुवाँ मापदण्ड कडाइका साथ लागू गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4382',
    subject: 'Cadastral Operations & Conflict Resolution',
    marks: 5,
    sourceTitle: 'Land (Survey and Measurement) Act 2019 & LGOA Sec. 11',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Running Fair Public-Land Boundary Re-Surveys Using RTK-GPS Alongside Hostile Neighbors',
      question:
        'Whenever municipal surveyors attempt re-demarcating encroached public riverbanks, school grounds, or road corridors, hostile private abutters challenge chain-tape surveys as biased. Design a transparent RTK-GPS re-survey SOP.',
      introduction:
        'Objective millimeter-accurate GNSS positioning paired with transparent multi-party witnessing defuses emotional land confrontations.',
      sections: [
        [
          '1. Advance 15-Day Statutory Notice & Multi-Witness Field Protocol',
          '**Official Survey-Office (*Napi*) Calibration**: Conduct encroachments re-surveys solely with licensed Department of Survey Amins using calibrated RTK-GPS units anchored to national trigonometric control benchmarks (*Trig-Points*).',
          '**7-Day Written Notice to All Adjacent *Sandhiyars***: Serve verifiable advance notices inviting every bordering landowner, Ward Chair, and Police observer to watch live map overlays on-site.',
        ],
        [
          '2. Instant Georeferenced *Sarjamin* & Peaceful Notice Before Demolition',
          'Issue an objective **35-Day Voluntary Encroachment-Clearance Order** attaching georeferenced boundary coordinates and statutory appeal instructions before mobilizing bulldozers.',
        ],
      ],
      conclusion:
        'Licensed *Napi* RTK-GPS ties, advance *Sandhiyar* attendance, and 35-day reasoned orders make public boundary recovery peaceful and court-proof.',
    },
    ne: {
      title: 'विवादित सार्वजनिक जग्गाको आरटिके-जीपीएस (RTK-GPS) बाट निष्पक्ष पुनः नापजाँच र सीमाङ्कन कार्यविधि',
      question:
        'नदी किनार, विद्यालय चौर वा सडक क्षेत्रको मिचिएको सार्वजनिक जग्गा नापजाँच गर्दा सँधियारहरूले फिता नापीमा पक्षपातको आरोप लगाउँदै झडप निम्त्याउने गरेका छन् । पारदर्शी आरटिके-जीपीएस नापी कार्यविधि बनाउनुहोस् ।',
      introduction:
        'आधुनिक जीपीएस प्रविधि र सबै सँधियारको साक्षी उपस्थितिले भावनात्मक जग्गा विवादलाई वैज्ञानिक प्रमाणमा आधारित शान्तिपूर्ण निरूपणतर्फ लैजान्छ ।',
      sections: [
        [
          '१. पूर्वसूचना र आधिकारिक नापी प्राविधिकको सहभागिता',
          '**नापी कार्यालयको प्रमाणित अमिन र ट्रिग-पोइन्ट**: विवादित सीमाङ्कन नापी कार्यालयका इजाजतप्राप्त अमिनमार्फत राष्ट्रिय आधार विन्दु (Trig-Point) सँग जोडिएको RTK-GPS बाट मात्र गर्नुपर्छ ।',
          '**सबै सँधियारलाई अग्रिम सूचना**: कम्तीमा ७ दिनअगावै छिमेकी जग्गाधनी, वडाध्यक्ष र सुरक्षाकर्मीलाई आमन्त्रण गरी नक्सा ओभरले प्रत्यक्ष देखाइनुपर्छ ।',
        ],
        [
          '२. जियो-रेफरेन्स मुचुल्का र ३५-दिने कानुनी म्याद',
          'अतिक्रमण देखिएमा तुरुन्तै डोजर नचलाई कोर्डिनेटसहितको प्रमाण संलग्न **३५ दिने स्वेच्छिक खाली सूचना** र पुनरावेदन अधिकार दिई मात्र हटाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'आरटिके-जीपीएस प्रविधि, सँधियार साक्षी र ३५-दिने कानुनी सूचनाले सार्वजनिक जग्गा संरक्षणलाई शान्तिपूर्ण र अदालतमा टिकाउ बनाउँछ ।',
    },
    rubric: [
      ['Uses high-precision RTK-GPS surveys paired with historical cadastral Napi sheets', 'ऐतिहासिक नापी नक्सा र RTK-GPS प्रविधि भिडाई सार्वजनिक जग्गा सिमाना यकिन गरेको'],
      ['Issues statutory demarcation notices and fences recovered public land immediately', 'रीतपूर्वक सिमाना मुचुल्का र सूचना टाँस गरी जग्गा तत्काल संरक्षण/घेराबार गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4383',
    subject: 'Hospital Safety & Biohazard Control',
    marks: 5,
    sourceTitle: 'Health Care Waste Management Guidelines & Environment Protection Rules',
    sourcePath: GG_PDF,
    en: {
      title: 'Managing Hazardous Bio-Medical Waste Autoclave & Needle-Pit Compliance at District Hospitals',
      question:
        'Rural and district hospitals frequently mix infectious blood-soaked bandages and hypodermic needles into municipal garbage trucks or operate smoky broken backyard incinerators next to maternity wards. Design a clean bio-medical waste SOP.',
      introduction:
        'Improper hospital waste spreads Hepatitis B/C, HIV, and toxic dioxins across waste pickers and surrounding neighborhoods.',
      sections: [
        [
          '1. Color-Coded Ward Segregation & Non-Burn Autoclaving',
          '**Strict Four-Bin Color Segregation at Point of Care**: Enforce Red (infectious plastics/tubing), Yellow (anatomical/pathological), Blue/Puncture-Proof Hub Cutters (sharps/needles), and Green/Black (general non-risk waste) across every nursing station.',
          '**Replace Open Burners with Steam Autoclaves & Lined Needle Pits**: Disinfect infectious loads via validated steam autoclaves plus shredders—disposing only sterile shredded material—while securing sharps inside concrete-lined sealed needle pits.',
        ],
        [
          '2. Monthly Staff Needle-Stick Surveillance & Hepatitis B Vaccination',
          'Provide free Hepatitis B vaccinations and mandatory PPE boots/gloves to all hospital sanitation workers audited monthly by the Nursing Superintendent.',
        ],
      ],
      conclusion:
        'Four-bin ward segregation, validated autoclaving, and sealed needle pits eliminate infectious hospital waste hazards.',
    },
    ne: {
      title: 'जिल्ला अस्पतालमा संक्रामक बायो-मेडिकल फोहोर अटोक्लेभ र सियो खाडल (Needle-Pit) सुरक्षा कार्यविधि',
      question:
        'जिल्ला र ग्रामीण अस्पतालमा रगत लतपतिएका ब्यान्डेज र सुईसमेत नगरपालिकाको सामान्य फोहोर गाडीमा मिसाइने वा प्रसूति कक्षछेउ नै धुवाँ आउने भट्टीमा बालिने गम्भीर समस्या छ । सुरक्षित बायो-मेडिकल फोहोर कार्यविधि बनाउनुहोस् ।',
      introduction:
        'अस्पतालको फोहोर अव्यवस्थित हुँदा सरसफाइकर्मी र समुदायमा हेपाटाइटिस, एचआईभी तथा विषालु धुवाँको संक्रमण फैलिन्छ ।',
      sections: [
        [
          '१. रङ-सङ्केत वर्गीकरण र धुवाँरहित निर्मलीकरण',
          '**वार्डमै चार-रङको बाल्टिन प्रणाली**: प्रत्येक नर्सिङ स्टेसनमा रातो (संक्रामक प्लास्टिक), पहेंलो (शरीरजन्य फोहोर), निलो पन्क्चर-प्रुफ बक्स (सुई/धारिलो) र हरियो/कालो (सामान्य फोहोर) अनिवार्य अलग गर्नुपर्छ ।',
          '**स्टिम अटोक्लेभ र कंक्रिट निडल-पिट**: खुल्ला आगो बालेर फोहोर जलाउन बन्द गरी स्टिम अटोक्लेभ र श्रेडरबाट निर्मलीकरण गरेर मात्र सुरक्षित विसर्जन तथा धारिलो सुई सिमेन्टेड निडल-पिटमा हाल्नुपर्छ ।',
        ],
        [
          '२. सरसफाइकर्मीको खोप र सुरक्षा उपकरण',
          'अस्पतालका सबै सफाइकर्मीलाई निःशुल्क हेपाटाइटिस-बी खोप र पन्जा–बुट उपलब्ध गराई नर्सिङ प्रमुखबाट मासिक अनुगमन गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'चार-रङ वर्गीकरण, अटोक्लेभ निर्मलीकरण र सफाइकर्मीको खोप सुरक्षाले अस्पतालजन्य संक्रमणको जोखिम समाप्त पार्छ ।',
    },
    rubric: [
      ['Audits color-coded bin segregation, autoclave spore tests, and sharps needle-pits', 'रङ-सङ्केत फोहोर वर्गीकरण, अटोक्लेभ जैविक जाँच र सुई खाडल अनुगमन गरेको'],
      ['Prohibits open burning and verifies licensed municipal hazardous disposal manifests', 'खुला जलाउन प्रतिबन्ध लगाई सुरक्षित विसर्जन प्रमाणीकरण अभिलेख जाँच गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4384',
    subject: 'Consular Justice & Diplomatic Operations',
    marks: 5,
    sourceTitle: 'Vienna Convention on Consular Relations 1963 Art. 36 & MOFA Consular SOP',
    sourcePath: CONST_PDF,
    en: {
      title: 'Coordinating Cross-Border Prisoner Transfers & Consular Jail Visits Under Bilateral Norms',
      question:
        'When Nepalese citizens are detained abroad—or foreign nationals are incarcerated inside Nepali prisons—delayed consular notifications, language barriers, and medical neglect spark diplomatic protests and human-rights violations. Design a consular jail-access SOP.',
      introduction:
        'Article 36 of the Vienna Convention on Consular Relations obligates timely consular access and dignified translation support for foreign detainees.',
      sections: [
        [
          '1. Mandatory 72-Hour Consular Notification & Prison Access',
          '**Reciprocal Vienna Art. 36 Protocol**: Require District Police and Prison Wardens to notify MOFA Consular Services within 72 hours whenever any foreign national is arrested (subject to detainee consent), facilitating prompt embassy visits and interpreters.',
          '**Proactive Overseas Mission Prison Mapping**: Maintain an automated MOFA database tracking all Nepalese detainees abroad (Gulf, Malaysia, India) requiring quarterly embassy welfare visits, Arabic/Malay legal translators, and blood-money/legal-aid assistance.',
        ],
        [
          '2. Bilateral Transfer-of-Sentenced-Persons Agreements',
          'Expedite **Consular Repatriation** of convicted sick/elderly prisoners where bilateral Prisoner Transfer Treaties exist upon verified victim restitution.',
        ],
      ],
      conclusion:
        'Timely 72-hour notifications, overseas mission jail trackers, and court interpreters uphold consular dignity both at home and abroad.',
    },
    ne: {
      title: 'विदेशी कैदीको कूटनीतिक कारागार भेटघाट र सीमापार बन्दी स्थानान्तरण समन्वय कार्यविधि',
      question:
        'विदेशका जेलमा रहेका नेपाली नागरिक र नेपालका कारागारमा रहेका विदेशी बन्दीहरूले भाषागत समस्या, कानुनी सहायता र कन्सुलर पहुँच समयमै नपाउँदा मानव अधिकार तथा कूटनीतिक जटिलता आउने गर्छन् । मानक कन्सुलर कारागार कार्यविधि बनाउनुहोस् ।',
      introduction:
        'सन् १९६३ को भियना कन्सुलर अभिसन्धिको धारा ३६ ले विदेशी थुनुवालाई समयमै कूटनीतिक नियोगको पहुँच र दोभाषे सुविधा सुनिश्चित गर्छ ।',
      sections: [
        [
          '१. ७२-घण्टे कूटनीतिक सूचना र विदेशस्थित नियोग अनुगमन',
          '**पारस्परिक धारा ३६ पालना**: नेपालमा विदेशी नागरिक पक्राउ परेको ७२ घण्टाभित्र बन्दीको सहमतिमा परराष्ट्रको कन्सुलर सेवा विभागमार्फत सम्बन्धित दूतावासलाई सूचित गरी भेटघाट सहज बनाइनुपर्छ ।',
          '**विदेशस्थित नेपाली बन्दी डेटाबेस**: खाडी, मलेसिया र भारतका जेलमा रहेका नेपालीको आवधिक दूतावास भ्रमण, दोभाषे र कानुनी सहायता परराष्ट्रको पोर्टलबाट ट्र्याक गर्नुपर्छ ।',
        ],
        [
          '२. द्विपक्षीय सझौताअनुसार बन्दी स्थानान्तरण',
          'गम्भीर बिरामी वा लामो कैद भएका बन्दीलाई द्विपक्षीय बन्दी स्थानान्तरण सम्झौताको दायराभित्र स्वदेश फर्काई बाँकी सजाय भुक्तान गर्ने प्रक्रिया छिटो गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        '७२-घण्टे सूचना, नियमित दूतावास भ्रमण र दोभाषे सहयोगले देशभित्र र बाहिर रहेका बन्दीको आधारभूत कन्सुलर हक सुरक्षित गर्छ ।',
    },
    rubric: [
      ['Operationalizes Vienna Art. 36 timely consular notice, prison visits, and translator access', 'भियना धारा ३६ अनुसार समयमै कन्सुलर सूचना, कारागार भेट र दोभाषे व्यवस्था गरेको'],
      ['Monitors fair-trial custody standards and coordinates voluntary repatriation papers', 'न्यायोचित थुना मापदण्ड अनुगमन र स्वैच्छिक स्वदेश फिर्ती कागजात समन्वय गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4385',
    subject: 'Cooperative Supervision & Financial Audits',
    marks: 5,
    sourceTitle: 'Cooperatives Act 2074 & NRB Collateral Valuation Norms',
    sourcePath: CORR_PDF,
    en: {
      title: 'Auditing Cooperative Real-Estate Collateral Valuations During Crisis Audits',
      question:
        'Troubled saving-and-credit cooperatives collapsed largely after insiders accepted steeply over-valued steep hillside plots as collateral for crooked unsecured loans. Design a forensic collateral valuation audit SOP for provincial/municipal cooperative registrars.',
      introduction:
        'Inflated collusive valuations disguise unsecured insider looting as "fully secured loans" on cooperative balance sheets.',
      sections: [
        [
          '1. Independent Re-Valuation & Distress-Sale Haircuts',
          '**Cross-Compare Against *Malpot* Minimum & Bank Valuations**: Flag loans where cooperative collateral valuation exceeds 150% of prevailing *Malpot* land-revenue schedules or independent licensed engineer market estimates.',
          '**Check Encumbrance Priority & Access Roads**: Inspect *Malpot* trace maps verifying legal road access (*Bato*) and whether plots sit in landslide zones or hold prior senior bank mortgages.',
        ],
        [
          '2. Criminal Referral for Collusive Valuators & Directors',
          'Blacklist fraudulent valuators with Nepal Engineering Council and prosecute directors under Cooperatives Act Section 122 for fraudulent over-valuation.',
        ],
      ],
      conclusion:
        'Independent engineering re-valuations and *Malpot* road-access checks expose fictitious collateral cushions swiftly.',
    },
    ne: {
      title: 'संकटग्रस्त सहकारीको घरजग्गा धितो मूल्याङ्कनको फोरेन्सिक लेखापरीक्षण कार्यविधि',
      question:
        'सञ्चालक निकट ऋणीहरूलाई भिरालो, बाटो नभएको पाखो जग्गाको अस्वाभाविक उच्च मूल्याङ्कन देखाई ठूलो कर्जा प्रवाह गर्दा धेरै सहकारी टाट पल्टिएका छन् । सहकारी नियामकका लागि धितो मूल्याङ्कन परीक्षण कार्यविधि बनाउनुहोस् ।',
      introduction:
        'मिलेमतोमा गरिएको अधिक धितो मूल्याङ्कनले असुरक्षित र अनियमित कर्जालाई ब्यालेन्स सिटमा सुरक्षित देखाएर बचतकर्तालाई झुक्याउँछ ।',
      sections: [
        [
          '१. स्वतन्त्र पुनःमूल्याङ्कन र मालपोत नक्सा रुजु',
          '**बजार र मालपोत दर तुलना**: सहकारीको धितो मूल्याङ्कन मालपोतको न्यूनतम दर वा स्वतन्त्र इजाजतप्राप्त मूल्याङ्कनकर्ताको प्रचलित बजार मूल्यभन्दा १५० प्रतिशत माथि देखिएमा तुरुन्त रातो चिह्न लगाउनुपर्छ ।',
          '**बाटो र पहिरो जोखिम परीक्षण**: नापी नक्सामा वैध बाटो भए/नभएको, नदी किनार वा पहिरो क्षेत्रमा परे/नपरेको र अन्य बैंकमा दोहोरो धितो रहे/नरहेको स्थलगत र डिजिटल रुजु गर्नुपर्छ ।',
        ],
        [
          '२. मिलेमतो गर्ने मूल्याङ्कनकर्ता र सञ्चालकमाथि कारबाही',
          'झूटो मूल्याङ्कन गर्ने इन्जिनियरको इजाजत खारेजीका लागि काउन्सिलमा लेखी पठाई सञ्चालकमाथि सहकारी ठगी कसुरमा मुद्दा चलाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'स्वतन्त्र पुनःमूल्याङ्कन र नापी नक्सा रुजुले कागजी धितोको आवरणमा हुने सहकारी ऋण हिनामिनाको भण्डाफोर गर्छ ।',
    },
    rubric: [
      ['Audits insider lending caps, collateral valuation inflation, and PEARLS liquidity ratios', 'सञ्चालक ऋण सीमा, धितो अधिक मूल्याङ्कन र PEARLS तरलता अनुपात जाँच गरेको'],
      ['Freezes distressed payouts early and triggers cooperative regulator intervention', 'सङ्कटग्रस्त संस्थाको भुक्तानी समयमै नियमन गरी बचतकर्ताको हित सुरक्षित गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4386',
    subject: 'Urban Transport Hub Operations',
    marks: 5,
    sourceTitle: 'LGOA 2074 & Public Transport Terminal Management Guidelines',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Managing Municipal Bus-Park Stall Allocation, Sanitation & Nighttime Passenger Security',
      question:
        'Inter-city municipal bus parks frequently suffer illegal syndicate counter monopolies, filthy toilets, pickpocketing at night, and overcharging porters. Design a comprehensive Bus-Park Operations & Safety SOP.',
      introduction:
        'Bus parks are frontline civic gateways for millions of working migrants and families whose safety and dignity reflect municipal governance.',
      sections: [
        [
          '1. Transparent Counter Franchising & Unified Digital Ticketing',
          '**Anti-Syndicate Open Route Counter Allocation**: Allocate ticket counters purely through transparent transport-operator licensing rather than cartel monopolies, displaying standardized DoTM fares visibly above every booth.',
          '**Mandatory Clean Pay-Toilets & Drinking Water**: Outsource terminal sanitation under strict daily 2-hour cleaning checklists tied to citizen QR rating monitors.',
        ],
        [
          '2. 24/7 Lighting, Police Outpost & Women’s Safe Waiting Lounge',
          'Maintain high-mast LED floodlights, CCTV linked to a permanent Terminal Police Beat, licensed QR-badged porters, and a safe monitored overnight waiting lounge for women and elders arriving on late night buses.',
        ],
      ],
      conclusion:
        'Open ticket booths, QR-monitored sanitation, and 24/7 Police-linked lighting transform chaotic bus parks into safe transit hubs.',
    },
    ne: {
      title: 'नगर बसपार्कको टिकट काउन्टर व्यवस्थापन, सरसफाइ र रात्रिकालीन यात्रु सुरक्षा कार्यविधि',
      question:
        'नगर बसपार्कहरूमा यातायात सिन्डिकेटको काउन्टर कब्जा, दुर्गन्धित शौचालय, रात्रि पकेटमारी र भरिया–दलालको ठगी अत्यधिक बढेको छ । सुरक्षित र व्यवस्थित बसपार्क सञ्चालन कार्यविधि बनाउनुहोस् ।',
      introduction:
        'लाखौँ यात्रु र श्रमिकको दैनिक ओहोरदोहोर हुने बसपार्कको सुरक्षा र स्वच्छताले स्थानीय सरकारको कार्यक्षमता प्रत्यक्ष देखाउँछ ।',
      sections: [
        [
          '१. सिन्डिकेटमुक्त काउन्टर र देखिने भाडादर',
          '**पारदर्शी टिकट काउन्टर बाँडफाँड**: यातायात विभागको रुट इजाजतप्राप्त सबै कम्पनीलाई निष्पक्ष रूपमा काउन्टर उपलब्ध गराई प्रत्येक बुथअगाडि सरकारी भाडादर र अनलाइन टिकट विकल्प राख्नुपर्छ ।',
          '**२-घण्टे सफाइ अनुगमन**: शौचालय र पिउने पानी क्षेत्रको सफाइलाई यात्रुको क्यूआर प्रतिक्रिया र ठेकेदार भुक्तानीसँग आबद्ध गर्नुपर्छ ।',
        ],
        [
          '२. रात्रि सुरक्षा बत्ती, प्रहरी बिट र महिला प्रतीक्षालय',
          'बसपार्कमा उच्च क्षमताको एलइडी लाइट, प्रहरी बिटसँग जोडिएको सीसीटीभी, परिचयपत्रयुक्त भरिया र राति पुग्ने महिला तथा ज्येष्ठ यात्रुका लागि सुरक्षित प्रतीक्षालय सञ्चालन गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'खुला काउन्टर, नियमित सरसफाइ अनुगमन र २४-घण्टे सुरक्षा कक्षले बसपार्कलाई सुरक्षित र यात्रुमैत्री यातायात केन्द्र बनाउँछ ।',
    },
    rubric: [
      ['Separates passenger bays, pedestrian crossings, ticket booths, and stall leasing auctions', 'यात्रु प्रवेश, पैदल मार्ग, टिकट काउन्टर र पारदर्शी सटर भाडा बोलपत्र अलग राखेको'],
      ['Monitors breathalyzer checks, CCTV blind-spots, and hygienic restroom SLAs', 'चालक मापसे जाँच, सिसिटिभी निगरानी र शौचालय सरसफाइ ठेक्का अनुगमन गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4387',
    subject: 'Urban Surveillance & Citizen Privacy',
    marks: 5,
    sourceTitle: 'Constitution Art. 28 (Privacy), Individual Privacy Act 2075 & LGOA',
    sourcePath: CONST_PDF,
    en: {
      title: 'Running Participatory Streetlight & CCTV Privacy Placement Consultations Inside Residential Wards',
      question:
        'Municipalities installing Ward CCTV networks sometimes point zoom cameras straight into private bedrooms/courtyards or hand footage feeds casually to local politicians. Design a privacy-compliant municipal CCTV SOP.',
      introduction:
        'Community safety cameras work ethically only when protected by Article 28 privacy boundaries, optical masking, and strict police-only footage custody.',
      sections: [
        [
          '1. Participatory Ward Mapping & Optical Privacy Masking',
          '**Public-Intersection Placement Hearings**: Conduct Ward-level consultations with women’s groups to site cameras and LED streetlights strictly at blind intersections, school gates, and bus stops.',
          '**Hardware Privacy Zone Masking**: Configure digital black-out privacy masks inside camera firmware covering residential windows, balconies, and private courtyards permanently.',
        ],
        [
          '2. Dual-Approval Footage Access & Auto-Purge Limits',
          'Restrict recorded video retrieval strictly to **Formal Police Investigation Requests** logged in tamper-proof audit trails, automatically purging routine non-incident footage every 30 days.',
        ],
      ],
      conclusion:
        'Firmware privacy masking, Ward placement hearings, and police-only audit logs reconcile neighborhood crime prevention with Article 28 privacy.',
    },
    ne: {
      title: 'आवासीय वडामा सडक बत्ती र सीसीटीभी जडान गर्दा नागरिक गोपनीयता (Privacy) सुरक्षा कार्यविधि',
      question:
        'नगरपालिकाले टोल-टोलमा सीसीटीभी जडान गर्दा निजी घरको आँगन वा झ्यालतिर क्यामेरा फर्कने र फुटेज अनधिकृत व्यक्तिले हेर्ने जोखिम रहन्छ । गोपनीयता-सुरक्षित सामुदायिक सीसीटीभी कार्यविधि बनाउनुहोस् ।',
      introduction:
        'समुदायको सुरक्षा बढाउन जडान गरिने प्रविधि संविधानको धारा २८ र वैयक्तिक गोपनीयता ऐन २०७५ को सम्मानभित्रै सञ्चालित हुनुपर्छ ।',
      sections: [
        [
          '१. टोल परामर्श र क्यामेरा ‘प्राइभेसी मास्किङ’',
          '**सार्वजनिक चोकमा मात्र जडान**: महिला समूह र टोल विकास संस्थासँगको परामर्शमा अँध्यारा गल्ली, चोक र विद्यालय गेटमा मात्र क्यामेरा र बत्ती जडान गर्नुपर्छ ।',
          '**सफ्टवेयर प्राइभेसी ब्लक**: निजी घरका झ्याल, कौसी र आँगन देखिने भागलाई क्यामेराकै सेटिङमा स्थायी रूपमा कालो मास्क (Privacy Zone Mask) लगाइदिनुपर्छ ।',
        ],
        [
          '२. प्रहरीको औपचारिक मागमा मात्र फुटेज पहुँच',
          'अर्काइभ फुटेज राजनीतिकर्मी वा कर्मचारीले व्यक्तिगत रूपमा हेर्न नपाउने गरी **प्रहरी अनुसन्धानको लिखित अनुरोध र पहुँच लग** मा मात्र दिने तथा ३० दिनमा स्वतः मेटिने व्यवस्था गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'प्राइभेसी मास्किङ, टोल सहभागिता र प्रहरी-केन्द्रित पहुँच अभिलेखले टोल सुरक्षासँगै नागरिकको निजी गोपनीयता अक्षुण्ण राख्छ ।',
    },
    rubric: [
      ['Applies privacy-masking zones blocking private windows and yards in public CCTV', 'सार्वजनिक सिसिटिभीमा निजी झ्याल र आँगन छोपिने गोपनीयता मास्किङ प्रविधि राखेको'],
      ['Enforces 30-day auto-overwrite, dual-key log access, and public signage notices', '३०-दिने स्वचालित मेटाउने नियम, दोहोरो पहुँच लग र सूचना बोर्ड अनिवार्य गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4388',
    subject: 'Rural Infrastructure Safety',
    marks: 5,
    sourceTitle: 'Local Infrastructure Trail Bridge Strategy & Municipal Maintenance Rules',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Auditing Rural Suspension-Bridge Cable Tension & Deck Maintenance Registries',
      question:
        'Thousands of rural suspension (*Jholunge*) bridges carrying school children and pack animals collapse or suffer snapped rusted deck plates after decades without preventive greasing or cable-tension audits. Design a municipal bridge-safety SOP.',
      introduction:
        'A minimal annual maintenance budget prevents catastrophic rural bridge collapses across Himalayan gorges.',
      sections: [
        [
          '1. Annual Pre-Monsoon Engineering Checklist & Local Warden Care',
          '**GIS Inventory & Annual Torque/Tension Audits**: Map every trail bridge inside municipal asset registries and mandate annual engineer inspections checking main-cable sag, anchor-block erosion, suspender-rod tightness, and rusted deck-plate bolts.',
          '**Trained Local Bridge Caretaker (*Herallu*)**: Appoint a trained nearby villager paid a modest monthly retainer to keep drainage channels clear, tighten loose deck nuts, and grease wire-rope saddles annually.',
        ],
        [
          '2. Immediate Structural Red-Tagging & Load Boards',
          'Post clear steel capacity plaques (*Max Mules/Persons*) and empower Ward Engineers to **Physically Barricade & Red-Tag** unsafe flood-undermined bridges immediately alongside rapid repair funds.',
        ],
      ],
      conclusion:
        'Annual pre-monsoon engineering checks and paid village *Herallus* keep rural suspension bridges safe for decades.',
    },
    ne: {
      title: 'ग्रामीण झोलुङ्गे पुलको लठ्ठा तनाव, डेक नट-बोल्ट र नियमित मर्मत अभिलेख परीक्षण कार्यविधि',
      question:
        'पहाडी खोला र नदीमाथिका हजारौँ झोलुङ्गे पुल नियमित ग्रिसिङ र लठ्ठा जाँच नहुँदा खिया लागेर वा डेक भाँचिएर बालबालिका र यात्रु दुर्घटनामा पर्ने जोखिम छ । स्थानीय तहको पुल सुरक्षा मर्मत कार्यविधि बनाउनुहोस् ।',
      introduction:
        'अत्यन्त सानो वार्षिक मर्मत खर्च र स्थानीय हेरालु परिचालनले ग्रामीण झोलुङ्गे पुलको आयु दोब्बर बनाई मानवीय क्षति रोक्न सकिन्छ ।',
      sections: [
        [
          '१. मनसुनपूर्व प्राविधिक जाँच र स्थानीय हेरालु प्रणाली',
          '**वार्षिक लठ्ठा तथा एङ्कर परीक्षण**: पालिकाभित्रका सबै पुलको डिजिटल अभिलेख राखी हरेक वर्ष प्राविधिकबाट मुख्य लठ्ठाको तन्काइ, एङ्कर ब्लकको कटान र सस्पेन्डर रडको कसाइ परीक्षण गर्नुपर्छ ।',
          '**तालिमप्राप्त पुल हेरालु**: नजिकैका स्थानीयलाई न्यूनतम भत्तामा हेरालु तोकी नट-बोल्ट कस्ने, झारपात हटाउने र लठ्ठामा ग्रिस लगाउने जिम्मा दिनुपर्छ ।',
        ],
        [
          '२. भार क्षमता बोर्ड र जोखिमयुक्त पुल तत्काल बन्द',
          'प्रत्येक पुलमा अधिकतम यात्रु/खच्चर क्षमताको बोर्ड राख्दै बाढीले जग खियाएको पाइएमा तुरुन्त **रातो संकेत लगाई आवागमन बन्द** र मर्मत बजेट निकासा गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'वार्षिक प्राविधिक परीक्षण र स्थानीय हेरालु परिचालनले दुर्गमका झोलुङ्गे पुललाई सधैँ सुरक्षित र भरपर्दो राख्छ ।',
    },
    rubric: [
      ['Trains local Herallu caretakers to check cable tension, turnbuckles, and deck bolts', 'स्थानीय हेरालुलाई लठ्ठा तनाब, नट-बोल्ट र डेक जाँच तालिम र उपकरण दिएको'],
      ['Mandates post-monsoon engineering recertification and load-limit signage', 'वर्षात्पछिको प्राविधिक पुनःप्रमाणीकरण र भारवहन सीमा बोर्ड अनिवार्य गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4389',
    subject: 'Adventure Tourism Safety Regulation',
    marks: 5,
    sourceTitle: 'Tourism Act 2035 & Adventure Safety Inspection Norms',
    sourcePath: GEO_PDF,
    en: {
      title: 'Managing Public Swimming-Pool, Whitewater Rafting & Adventure Zipline Safety Licensing Audits',
      question:
        'Unregulated ziplines, bungee towers, Trishuli/Seti rafting outfits, and seasonal hotel/public pools operate with frayed ropes, untrained guides, and absent lifeguards. Design an adventure-tourism safety audit protocol.',
      introduction:
        'Preventable adventure fatalities shatter Nepal’s global tourism brand and take young domestic lives every summer.',
      sections: [
        [
          '1. Pre-Season Engineering Load & Equipment Certification',
          '**Third-Party Structural & Harness Logbooks**: Require zipline, bungee, and paragliding operators to hold annual mechanical cable-tension certifications and serialized harness retirement tags verified before Tourism Office renewal.',
          '**Certified Lifeguard & River-Guide Ratios**: Enforce strict certified Swift-Water Guide/Lifeguard-to-Guest ratios, mandatory helmet/ISO lifejacket wear, and functional water-chlorination + depth signage at all public pools.',
        ],
        [
          '2. Surprise On-Site Closure & Mandatory Accident Insurance',
          'Empower joint Tourism–CDO–Municipal inspectors to **Seal Non-Compliant Sites Immediately** and verify mandatory Rs. 10–20 lakh passenger medical/rescue insurance policies.',
        ],
      ],
      conclusion:
        'Annual mechanical cable certifications, mandatory guide ratios, and surprise safety seals safeguard adventure travelers across Nepal.',
    },
    ne: {
      title: 'सार्वजनिक स्विमिङ पुल, र्‍याफ्टिङ र साहसिक जिपलाइन सुरक्षा इजाजत तथा निरीक्षण कार्यविधि',
      question:
        'मापदण्डबिनाका जिपलाइन, बन्जी, नदी र्‍याफ्टिङ र स्विमिङ पुलमा पुरानो डोरी, लाइफगार्डको अभाव र तालिमरहित गाइडका कारण पर्यटक तथा युवाको ज्यान जाने घटना भइरहेका छन् । साहसिक पर्यटन सुरक्षा परीक्षण कार्यविधि बनाउनुहोस् ।',
      introduction:
        'साहसिक पर्यटनमा हुने एउटा सानो लापरबाहीले अमूल्य ज्यान लिनुका साथै नेपालको अन्तर्राष्ट्रिय पर्यटन छविमा गम्भीर आँच पुर्‍याउँछ ।',
      sections: [
        [
          '१. यान्त्रिक भार परीक्षण र प्रमाणित गाइड अनुपात',
          '**केबल तथा हार्नेस आयु लगबुक**: जिपलाइन र बन्जी सञ्चालकले वार्षिक मेकानिकल केबल परीक्षण प्रमाणपत्र र सुरक्षा बेल्ट फेर्ने अनिवार्य समय अभिलेख पेश नगरी इजाजत नवीकरण गर्नु हुँदैन ।',
          '**लाइफगार्ड र गुणस्तरीय लाइफज्याकेट**: स्विमिङ पुलमा गहिराइ संकेत र प्रमाणित लाइफगार्ड तथा र्‍याफ्टिङमा तालिमप्राप्त गाइड अनुपात र आईएसओ लाइफज्याकेट अनिवार्य गर्नुपर्छ ।',
        ],
        [
          '२. आकस्मिक सिल र अनिवार्य दुर्घटना बीमा',
          'पर्यटन र प्रशासनको संयुक्त अनुगमनमा सुरक्षा मापदण्ड नपुगे **स्थल तत्काल सिल गर्ने** र यात्रुको अनिवार्य दुर्घटना–उद्धार बीमा जाँच्ने नियम लागू गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'नियमित यान्त्रिक परीक्षण, प्रमाणित गाइड अनुपात र आकस्मिक स्थलगत कारबाहीले नेपालको साहसिक पर्यटनलाई सुरक्षित र विश्वसनीय बनाउँछ ।',
    },
    rubric: [
      ['Inspects certified guide licenses, helmet/lifejacket wear tests, and harness expiry', 'प्रमाणित गाइड इजाजत, हेलमेट/लाइफज्याकेट जाँच र डोरी म्याद परीक्षण गरेको'],
      ['Requires third-party liability insurance and river/wind-speed shutdown triggers', 'तेस्रो पक्ष बीमा र मौसम/नदी बहाव जोखिम सीमाअनुसार तत्काल बन्द नियम लागू गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4390',
    subject: 'Civil-Military Disaster Engineering',
    marks: 5,
    sourceTitle: 'DRRM Act 2074 & Emergency Strategic Road Restoration',
    sourcePath: GEO_PDF,
    en: {
      title: 'Coordinating Monsoon Highway Bailey-Bridge Emergency Launches With Nepal Army Engineers',
      question:
        'Every monsoon, flash floods wash away critical highway bridges (e.g., BP, Prithvi, or Karnali corridors), severing food and medical lifelines for districts while bureaucratic procurement drags for months. Design a fast-track Bailey-Bridge launch SOP.',
      introduction:
        'Rapid modular Bailey-bridge launching preserves regional supply chains while permanent concrete bridges undergo multi-year redesign.',
      sections: [
        [
          '1. Pre-Positioned Modular Spans & Rapid Army Deployment Triggers',
          '**Regional Strategic Stockpiles (4–6 Spans Per Province)**: Pre-stock reusable modular Bailey-bridge panels and abutments at Department of Roads (DoR) regional yards—eliminating post-flood emergency international imports.',
          '**48-Hour DoR–Nepali Army Joint Mobilization MoU**: Trigger automatic joint DoR technical abutment design + Nepali Army Engineer Combat Battalion heavy-launch mobilization within 48 hours of confirmed bridge collapse via NDRRMA/Cabinet Standing Orders.',
        ],
        [
          '2. Temporary Diversion & Load-Limit Enforcement',
          'Station permanent **Weighbridge & Single-Truck Traffic Marshals** at launched Bailey bridges to prevent overweight tippers from buckling temporary trusses.',
        ],
      ],
      conclusion:
        'Pre-stocked modular spans and standing DoR–Army engineer mobilization agreements restore severed mountain lifelines within days.',
    },
    ne: {
      title: 'मनसुनमा राजमार्गका पुल बगाउँदा नेपाली सेनाको इन्जिनियरिङ टोलीसहित आकस्मिक बेलीब्रिज जडान समन्वय कार्यविधि',
      question:
        'वर्षायाममा बाढीले मुख्य राजमार्गका पुल बगाउँदा खरिद प्रक्रियाकै ढिलाइले महिनौँसम्म जिल्लाको खाद्यान्न र औषधि आपूर्ति विच्छेद हुने गरेको छ । द्रुत बेलीब्रिज जडान कार्यविधि तयार पार्नुहोस् ।',
      introduction:
        'स्थायी पक्की पुल बन्न वर्षौँ लाग्ने हुँदा पूर्व-भण्डारित बेलीब्रिज र सेना–सडक विभागको शीघ्र परिचालन नै जीवनरेखा जोड्ने भरपर्दो उपाय हो ।',
      sections: [
        [
          '१. क्षेत्रीय जगेडा भण्डार र ४८-घण्टे संयुक्त परिचालन',
          '**प्रदेशस्तरमा जगेडा बेलीब्रिज प्यानल**: विपद्पछि बोलपत्र गरेर विदेशबाट मगाउनुको सट्टा सडक विभागका क्षेत्रीय डिपोमा कम्तीमा ४–६ थान बेलीब्रिज सेट सधैँ तयार राख्नुपर्छ ।',
          '**सडक विभाग–नेपाली सेना स्थायी समझदारी**: पुल भत्किएको ४८ घण्टाभित्र विपद् प्राधिकरणको स्थायी आदेशबमोजिम सडक विभागले एबटमेन्ट र नेपाली सेनाको इन्जिनियरिङ टोलीले जडान थाल्ने संयन्त्र बनाउनुपर्छ ।',
        ],
        [
          '२. तौल सीमा र एकतर्फी ट्राफिक नियमन',
          'जडान गरिएको बेलीब्रिजमा ओभरलोड टिपरले क्षति नपुर्‍याओस् भनेर तौल सीमा जाँच र एकतर्फी ट्राफिक नियमन अनिवार्य गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'क्षेत्रीय बेलीब्रिज भण्डार र सडक विभाग–नेपाली सेनाको स्थायी समन्वयले बाढीले चुँडिएको राजमार्ग सम्पर्क केही दिनमै जोडिदिन्छ ।',
    },
    rubric: [
      ['Coordinates pre-positioned Bailey bridge stock, abutment soil tests, and Army engineers', 'अग्रिम बेली ब्रिज मौज्दात, जग्गा जाँच र नेपाली सेना इन्जिनियरिङ टोली समन्वय गरेको'],
      ['Ensures rapid monsoon diversion clearance and load-restricted traffic marshaling', 'मनसुन अवरोध तत्काल पन्छाई भारवहन सीमासहित सुरक्षित यातायात सुचारु गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4391',
    subject: 'Municipal Regulatory Compliance',
    marks: 5,
    sourceTitle: 'LGOA 2074 & Consumer Protection Act 2075',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Auditing Private Hostel & Coaching-Center Safety, Tuition Refund & Tax Compliance',
      question:
        'Urban hubs like Putalisadak, Bagbazar, Pokhara, and Chitwan host hundreds of unregulated student hostels and entrance-coaching centers running in cramped fire-trap buildings while refusing refunds and evading local taxes. Design a joint inspection SOP.',
      introduction:
        'Young students migrating from rural districts deserve safe lodging, transparent fee rules, and fair municipal taxation parity.',
      sections: [
        [
          '1. Structural Fire-Safety & Standard Refund Contracts',
          '**Minimum Habitation & Escape Audits**: Require municipal fire-safety clearances, natural ventilation, safe potable water, and clean female-only hostel warden supervision prior to granting annual business registration renewals.',
          '**Standardized Fee-Refund & Receipts Rule**: Mandate transparent PAN/VAT digital invoices for coaching tuition and cap non-refundable registration deductions strictly at 10% if students withdraw within 15 days.',
        ],
        [
          '2. IRD–Municipality Tax Registry Sync',
          'Cross-link municipal *Byabasaya Kar* business registries with Inland Revenue house-rent TDS checks to close informal cash coaching evasion.',
        ],
      ],
      conclusion:
        'Fire clearances, standardized 15-day refund rights, and digital billing audits protect rural migrant students while curbing urban tax leaks.',
    },
    ne: {
      title: 'सहरी निजी होस्टेल तथा कोचिङ सेन्टरको सुरक्षा, शुल्क फिर्ती र कर अनुपालन निरीक्षण कार्यविधि',
      question:
        'सहरका भीडभाड क्षेत्रमा मापदण्डविपरीत साँघुरा भवनमा चलेका निजी छात्रावास र कोचिङ सेन्टरमा आगलागी जोखिम, भर्नापछि शुल्क फिर्ती अस्वीकार र कर छलीको समस्या छ । संयुक्त नियमन कार्यविधि बनाउनुहोस् ।',
      introduction:
        'जिल्लाबाट अध्ययनका लागि सहर आउने हजारौँ विद्यार्थीको आवास सुरक्षा र उपभोक्ता हक सुनिश्चित गर्न स्थानीय र कर प्रशासनको समन्वय आवश्यक छ ।',
      sections: [
        [
          '१. अग्नि सुरक्षा मापदण्ड र पारदर्शी शुल्क फिर्ती सर्त',
          '**न्यूनतम बसोबास र निकास जाँच**: व्यवसाय दर्ता नवीकरणअघि नै आपत्कालीन निकास, शुद्ध खानेपानी, कोठाको हावा र महिला होस्टेलमा तालिमप्राप्त वार्डेनको व्यवस्था जाँच्नुपर्छ ।',
          '**१५-दिने शुल्क फिर्ती र प्यान बिल**: भर्ना भएको १५ दिनभित्र छोड्न चाहे न्यूनतम प्रशासनिक खर्च कटाई बाँकी शुल्क फिर्ता दिनुपर्ने र अनिवार्य प्यान/भ्याट बिल दिनुपर्ने नियम लागू गर्नुपर्छ ।',
        ],
        [
          '२. पालिका र आन्तरिक राजस्व कर मिलान',
          'नगरको व्यवसाय कर अभिलेखलाई आन्तरिक राजस्वको बहाल तथा आयकर प्रणालीसँग जोडी नगद कोचिङ कर छली नियन्त्रण गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'सुरक्षा मापदण्ड, शुल्क फिर्तीको स्पष्ट नियम र डिजिटल बिलिङ अनुगमनले सहरमा अध्ययनरत विद्यार्थी र राज्यको राजस्व दुवै सुरक्षित गर्छ ।',
    },
    rubric: [
      ['Audits fire exits, room density norms, female warden ratios, and fee refund policies', 'अग्नि निकास, कोठा क्षमता मापदण्ड, महिला वार्डेन र शुल्क फिर्ती नियम जाँच गरेको'],
      ['Cancels unregistered hostels and resolves student deposit disputes swiftly', 'दर्ताविहीन होस्टेल बन्द गराई विद्यार्थीको धरौटी र शुल्क विवाद तुरुन्त टुङ्ग्याएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4392',
    subject: 'Emergency Health Logistics',
    marks: 5,
    sourceTitle: 'National Blood Transfusion Policy & Hospital Operations Standards',
    sourcePath: GG_PDF,
    en: {
      title: 'Managing District Blood-Bank Emergency Donor Mobilization & Screening Logs',
      question:
        'Rural patients undergoing emergency C-sections or highway trauma surgeries frequently face desperate blood shortages for rare negative blood groups and risks of unscreened emergency replacement transfusions. Design a resilient District Blood-Bank SOP.',
      introduction:
        'Zero-delay safe blood availability depends on digital live inventory visibility and pre-screened voluntary walking-donor pools.',
      sections: [
        [
          '1. Live Provincial Blood Inventory Dashboard & Rare-Type Registry',
          '**Real-Time Component Stock Sync**: Connect District Red Cross Blood Transfusion Centers with public hospitals on a live provincial stock dashboard showing Red Cells, Platelets, and Fresh Frozen Plasma by blood group—automating inter-district courier transfers during shortages.',
          '**Verified "Walking Blood Bank" SMS Registry**: Maintain pre-consented, recently screened voluntary donor databases (especially Rh-Negative types) mobilized immediately via automated SMS/local security personnel alerts.',
        ],
        [
          '2. Mandatory Four-Marker Viral Screening & Fee-Waiver Reimbursement',
          'Enforce zero-exception ELISA/CLIA screening (HIV, Hep-B, Hep-C, Syphilis, Malaria) logged digitally per blood bag while ensuring free municipal reimbursement for indigent maternity/trauma cases.',
        ],
      ],
      conclusion:
        'Live blood stock dashboards, Rh-negative walking-donor SMS pools, and strict viral screening save rural maternal and trauma lives.',
    },
    ne: {
      title: 'जिल्ला रक्तसंचार केन्द्रमा आकस्मिक रक्तदाता परिचालन र सुरक्षित स्क्रिनिङ अभिलेख व्यवस्थापन',
      question:
        'आकस्मिक प्रसूति शल्यक्रिया वा दुर्घटनामा परेका ग्रामीण बिरामीका लागि नेगेटिभ रगत समूहको अभाव हुने तथा हतारमा अपूर्ण परीक्षणको जोखिम रहने गर्छ । सुरक्षित जिल्ला रक्तसंचार कार्यविधि बनाउनुहोस् ।',
      introduction:
        'अमूल्य मानवीय जीवन बचाउन सुरक्षित, परीक्षण गरिएको रगतको वास्तविक समय मौज्दात तथा स्वेच्छिक दाता सञ्जाल निर्णायक हुन्छ ।',
      sections: [
        [
          '१. लाइभ रगत मौज्दात र दुर्लभ समूहको ‘वाकिङ डोनर’ सूची',
          '**एकीकृत रगत मौज्दात ड्यासबोर्ड**: जिल्ला रक्तसंचार केन्द्र र अस्पतालबीच कुन समूहको रगत कति युनिट छ भनी प्रत्यक्ष देखिने प्रणाली राखी छिमेकी जिल्लासँग आदानप्रदान सहज बनाउनुपर्छ ।',
          '**दुर्लभ नेगेटिभ रक्तदाता एसएमएस सञ्जाल**: पूर्व-परीक्षण गरिएका स्वेच्छिक रक्तदाता र सुरक्षाकर्मीको अद्यावधिक सूची राखी आकस्मिकतामा तत्काल एसएमएसबाट बोलाउने व्यवस्था गर्नुपर्छ ।',
        ],
        [
          '२. अनिवार्य पाँच-रोग स्क्रिनिङ र विपन्न निःशुल्क सहुलियत',
          'एचआईभी, हेपाटाइटिस बी/सी, सिफिलिस र मलेरिया परीक्षणको डिजिटल अभिलेखबिना रगत जारी गर्न रोक लगाउँदै विपन्न र प्रसूति बिरामीको शुल्क पालिका/अस्पतालबाट शोधभर्ना गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'प्रत्यक्ष मौज्दात ड्यासबोर्ड, स्वेच्छिक दाता सञ्जाल र कडा प्रयोगशाला परीक्षणले जिल्लास्तरमा सुरक्षित रगतको उपलब्धता सुनिश्चित गर्छ ।',
    },
    rubric: [
      ['Maintains verified rare-blood walking-donor registries synced with district hospitals', 'दुर्लभ रक्तसमूहका स्वयंसेवी दाताको सूची र जिल्ला अस्पताल समन्वय अद्यावधिक राखेको'],
      ['Enforces zero-cost cross-matching transparency and emergency cold-box courier chains', 'निःशुल्क वा तोकिएको रगत जाँच शुल्क र आकस्मिक ढुवानी श्रृंखला सुनिश्चित गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4393',
    subject: 'Industrial Environmental Compliance',
    marks: 5,
    sourceTitle: 'Environment Protection Act 2076 & National Ambient Air/Noise Standards',
    sourcePath: FIN_PDF,
    en: {
      title: 'Enforcing Acoustic & Dust-Emission Night Inspections Around Urban Cement/Crusher Plants',
      question:
        'Communities bordering cement grinding units and highway stone crushers endure choking nighttime PM10 dust clouds and deafening rock-breaker noise when electrostatic precipitators are switched off after dark to save electricity. Design an inspection SOP.',
      introduction:
        'Switching off pollution-control filters at night turns industrial savings into neighborhood respiratory disease and structural sleep deprivation.',
      sections: [
        [
          '1. Dedicated Filter Energy Meters & Unannounced Night Drives',
          '**Dedicated Bag-Filter Power Interlocks**: Require cement kilns and crushers to run dust-collectors and water-sprinklers on interlocked power meters linked to plant main drives—making daytime or nighttime grinding impossible unless filters run concurrently.',
          '**Calibrated Night Decibel & PM2.5 Spot Audits**: Conduct surprise midnight perimeter sound-meter (dBA) and portable particulate readings around adjacent schools and villages.',
        ],
        [
          '2. Buffer Vegetation & Escalating License Sanctions',
          'Enforce mandatory 15-meter greenbelt dust-screens, enclosed conveyor belts, and automatic 30-day operating suspension upon night filter-bypass violations.',
        ],
      ],
      conclusion:
        'Power-interlocked dust filters and surprise midnight dBA/PM2.5 patrols stop stealth nocturnal pollution cleanly.',
    },
    ne: {
      title: 'सिमेन्ट तथा क्रसर उद्योग आसपास रात्रिकालीन ध्वनि र धुलो उत्सर्जन आकस्मिक निरीक्षण कार्यविधि',
      question:
        'बिजुली बचाउन राति धुलो छान्ने फिल्टर बन्द गर्दा सिमेन्ट र क्रसर उद्योग नजिकका बस्तीमा धुलो र ध्वनि प्रदूषणले जनस्वास्थ्य बिग्रिएको गुनासो छ । रात्रि वातावरणीय निरीक्षण कार्यविधि बनाउनुहोस् ।',
      introduction:
        'रातिको समयमा प्रदूषण नियन्त्रण उपकरण बन्द गर्नु कानुनको गम्भीर उल्लङ्घन र नजिकका नागरिकको स्वच्छ वातावरणमा बाँच्न पाउने हकमाथिको प्रहार हो ।',
      sections: [
        [
          '१. फिल्टर पावर इन्टरलक र आकस्मिक मध्यरात परीक्षण',
          '**मेसिन र फिल्टरको विद्युतीय इन्टरलक**: धुलो संकलक (Bag-Filter) वा पानी फोहोरा नचलेसम्म मुख्य क्रसर वा ग्राइन्डिङ मेसिन नचल्ने प्राविधिक इन्टरलक अनिवार्य गर्नुपर्छ ।',
          '**मध्यरात ध्वनि र धुलो मापन**: नजिकका बस्तीमा पोर्टेबल पीएम २.५/१० र डेसिबल (dBA) मिटर लिएर राति आकस्मिक छड्के मापन गर्नुपर्छ ।',
        ],
        [
          '२. हरित पर्खाल र निलम्बन कारबाही',
          'उद्योग वरिपरि कम्तीमा १५ मिटर हरित क्षेत्र र छोपिएको कन्भेयर बेल्ट अनिवार्य गर्दै राति फिल्टर बन्द पाइए ३० दिन उत्पादन निलम्बन गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'विद्युतीय इन्टरलक र आकस्मिक रात्रि मापनले उद्योगहरूलाई दिनरात समान रूपमा वातावरणीय मापदण्ड पालना गर्न बाध्य बनाउँछ ।',
    },
    rubric: [
      ['Inspects bag-filter differential pressure logs and online stack-emission telemetry', 'ब्याग-फिल्टर प्रेसर लग र अनलाइन चिम्नी धुवाँ टेलिमेट्री रातिसमेत जाँच गरेको'],
      ['Triggers automatic plant interlocks and river-setback enforcement for violators', 'मापदण्ड नाघ्ने उद्योगको स्वचालित लकिङ र नदी दुरी नियम कडाइका साथ लागू गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4394',
    subject: 'Forest Enforcement & Custody Auditing',
    marks: 5,
    sourceTitle: 'Forest Act 2076 & Timber Marking/Transit Rules',
    sourcePath: GEO_PDF,
    en: {
      title: 'Auditing Community-Forest Timber Auction Marks (*Tancha*) & Depot Release Permits',
      question:
        'Illegal loggers periodically exploit blank or duplicated hammer-marks (*Tancha*) to smuggle green felled *Sal* trees disguised as permitted dead-or-fallen community forest lots. Design a modern timber-custody audit protocol.',
      introduction:
        'Antiquated iron hammer stamps easily invite over-extraction along forest roads unless linked to GPS log-by-log inventories.',
      sections: [
        [
          '1. GPS Stump Tagging & Unique Digital Log Barcodes',
          '**Stump-to-Depot GPS Matching**: Require Divisional Forest Rangers to photograph and geo-tag every marked tree stump before felling, matching stump diameter against numbered depot log volumes.',
          '**Tamper-Proof Plastic Barcodes Alongside *Tancha***: Nail unique QR-barcode plates onto each log face registered in the National Forest Timber Portal alongside traditional *Tancha* hammer seals.',
        ],
        [
          '2. Surprise Roadside Checkpost Volume Scans',
          'Cross-scan truck manifests at forest checkposts—impounding trucks instantly whenever loaded cubic-foot log dimensions deviate from digital depot release sheets.',
        ],
      ],
      conclusion:
        'GPS stump tags and QR depot log barcodes close the loopholes around illicit green *Sal* smuggling.',
    },
    ne: {
      title: 'सामुदायिक वन काठ लिलामीको टाँचा (Tancha) र डिपो निकासी अनुमतिको लेखापरीक्षण विधि',
      question:
        'ढलेपडेका वा सुकेका रूख काट्ने अनुमतिको आडमा हरिया सालका रूख काटेर एउटै टाँचा वा दोहोरो चलानीबाट तस्करी हुने जोखिम छ । आधुनिक काठ अभिलेख तथा निकासी परीक्षण कार्यविधि बनाउनुहोस् ।',
      introduction:
        'परम्परागत फलामे टाँचा र कागजी नापजाँच मात्र हुँदा कटान र डिपोमा दाखिला हुने परिमाणबीचको फरक सहजै लुकाउन सकिन्छ ।',
      sections: [
        [
          '१. ठुटाको जीपीएस ट्यागिङ र डिजिटल गोलिया बारकोड',
          '**ठुटा–देखि–डिपो मिलान**: रूख ढाल्नुअघि नै वन रक्षकले ठुटाको जीपीएस स्थान र गोलाइ फोटो खिची डिपोमा आउने गोलियाको आयतनसँग प्रणालीमा भिडाउनुपर्छ ।',
          '**फलामे टाँचासँगै क्यूआर प्लेट**: प्रत्येक गोलियामा नखस्ने प्लास्टिक क्यूआर ट्याग ठोकेर राष्ट्रिय वन पोर्टलमा दर्ता गर्नुपर्छ ।',
        ],
        [
          '२. वन चेकपोष्टमा स्क्यान मिलान',
          'सडक जाँच चौकीमा ट्रकमा लोड भएका गोलियाको बारकोड र घनफिट डिजिटल निकासी पुर्जीसँग नमिलेमा तत्काल काठ र सवारी नियन्त्रणमा लिनुपर्छ ।',
        ],
      ],
      conclusion:
        'जीपीएस ठुटा दर्ता र गोलियाको बारकोड ट्यागिङले वैध अनुमतिको आडमा हुने हरियो काठ तस्करी नियन्त्रण गर्छ ।',
    },
    rubric: [
      ['Matches hammer Tancha marks, GPS stump coordinates, and DFO transit permits', 'टाँचा छाप, ठुटाको जीपीएस लोकेसन र डिभिजन वन छपान/छोडपुर्जी अभिलेख भिडाएको'],
      ['Audits CFUG depot auctions against scientific forest-management yield quotas', 'सामुदायिक वन लिलामीलाई वैज्ञानिक कटान कोटा र घाटगद्दी अभिलेखसँग मिलाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4395',
    subject: 'Humanitarian Camp Operations',
    marks: 5,
    sourceTitle: 'DRRM Act 2074 & Sphere Humanitarian Standards',
    sourcePath: CONST_PDF,
    en: {
      title: 'Managing Post-Disaster Temporary Learning Centers (TLCs) & Gender-Safe Mobile Toilets in Camps',
      question:
        'When landslides or Terai floods force displaced families into school halls or roadside camps for weeks, girls’ schooling collapses and unlit shared camp toilets trigger gender-based violence risks. Design a humanitarian camp-operations SOP.',
      introduction:
        'Dignified disaster camps protect education continuity and women’s safety—not merely handing out instant noodles.',
      sections: [
        [
          '1. Rapid Education Continuity Without Occupying Permanent Schools Long-Term',
          '**Dedicated Tarpaulin/Prefab TLCs**: Set up separate Temporary Learning Centers with recreational kits and psychosocial teachers within 7 days so displaced families relocate out of regular classrooms swiftly.',
          '**Child-Friendly Roster Protection**: Track displaced children daily at TLCs to guard against post-disaster trafficking.',
        ],
        [
          '2. Sphere-Standard Lit Gender-Segregated WASH Blocks',
          'Construct well-lit, inside-latching **Separate Male/Female Toilets & Menstrual-Hygiene Washing Cubicles** at least 20 meters safely sited along guarded camp paths.',
        ],
      ],
      conclusion:
        'Separate rapid TLC tents and inside-latching, solar-lit women’s washrooms preserve dignity and learning inside displacement camps.',
    },
    ne: {
      title: 'विपद्पछिको शिविरमा अस्थायी सिकाइ केन्द्र (TLC) र महिलामैत्री सुरक्षित शौचालय सञ्चालन कार्यविधि',
      question:
        'बाढी वा पहिरोले विस्थापित परिवार लामो समय विद्यालय भवनमै बस्दा बालबालिकाको पढाइ बिथोलिने र अँध्यारा साझा शौचालयमा महिला तथा किशोरी असुरक्षित हुने समस्या छ । मानवीय शिविर सञ्चालन कार्यविधि बनाउनुहोस् ।',
      introduction:
        'विपद् राहत भनेको चाउचाउ बाँड्नु मात्र होइन; शिविरभित्र बालशिक्षाको निरन्तरता र महिला–किशोरीको मर्यादित सुरक्षा सुनिश्चित गर्नु हो ।',
      sections: [
        [
          '१. छुट्टै अस्थायी सिकाइ केन्द्र र बालसंरक्षण',
          '**७ दिनभित्र अलग अस्थायी सिकाइ केन्द्र (TLC)**: नियमित विद्यालय कक्षा छिट्टै खाली गरी विस्थापित क्षेत्रनजिकै प्रिफ्याब/त्रिपालको सिकाइ केन्द्र र मनोसामाजिक खेल सामग्रीबाट पढाइ सुचारु गर्नुपर्छ ।',
          '**दैनिक बाललगत अनुगमन**: विपद्पछिको बेचबिखन रोक्न शिविरका बालबालिकाको दैनिक उपस्थिति अभिलेख राख्नुपर्छ ।',
        ],
        [
          '२. उज्यालो र भित्रैबाट चुकुल लाग्ने महिला शौचालय',
          'अन्तर्राष्ट्रिय मानकबमोजिम सोलार बत्ती जडित, भित्रैबाट चुकुल लाग्ने **महिला र पुरुष अलग शौचालय तथा महिनावारी सरसफाइ कक्ष** सुरक्षित स्थानमा निर्माण गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'छुट्टै अस्थायी सिकाइ केन्द्र र सुरक्षित सोलारयुक्त महिला शौचालयले विपद् शिविरमा शिक्षा र मानवीय मर्यादा जोगाउँछ ।',
    },
    rubric: [
      ['Sets up safe bamboo/CGI Temporary Learning Centres (TLCs) with gender-segregated WASH', 'सुरक्षित अस्थायी सिकाइ केन्द्र (TLC) र महिला-मैत्री शौचालय तथा पानी व्यवस्था गरेको'],
      ['Tracks displaced child attendance and provides trauma-informed psychosocial support', 'विस्थापित बालबालिकाको हाजिरी र मनोसामाजिक परामर्श निरन्तर राखेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4396',
    subject: 'Electoral & Civic Inclusion',
    marks: 5,
    sourceTitle: 'Constitution Art. 84 & Election Commission Voter Registration Rules',
    sourcePath: CONST_PDF,
    en: {
      title: 'Coordinating Civil/Voter-Roll Inclusion Drives for Migrated Slum & Hostel Populations',
      question:
        'Hundreds of thousands of internal labor migrants, university students, and informal settlement dwellers lose voting and municipal-subsidy access because registration remains locked to distant ancestral villages. Design an inclusive urban enrollment drive.',
      introduction:
        'Accessible civic registration guarantees universal adult suffrage and realistic urban service planning.',
      sections: [
        [
          '1. Mobile Biometric Enrollment Camps at Campuses & Industrial Hubs',
          '**Saturday/Evening Out-Station Voter Biometrics**: Partner Election Commission District Offices with Municipalities to deploy mobile enrollment desks directly inside Tribhuvan/regional campuses, brick-kiln clusters, and urban settlements without requiring return travel home.',
          '**Clear Documentary Alternative Verification**: Coordinate Ward *Sarjamin* residency confirmations alongside landlord rental records for informal dwellers while securely retaining voters’ preferred constituency options.',
        ],
        [
          '2. Continuous De-Duplication Using NID Biometrics',
          'Cross-link Voter Rolls strictly with **National ID Biometric De-Duplication** to expand urban participation seamlessly with zero duplicate entries.',
        ],
      ],
      conclusion:
        'Campus/workplace mobile enrollment desks paired with NID de-duplication expand democratic inclusion without compromising roll integrity.',
    },
    ne: {
      title: 'आन्तरिक आप्रवासी, सुकुम्बासी र छात्रावासका विद्यार्थीको मतदाता नामावली तथा पञ्जीकरण समावेशीकरण अभियान',
      question:
        'काम र अध्ययनका लागि सहर झरेका लाखौँ नागरिक र अनौपचारिक बस्तीका बासिन्दा पुर्ख्यौली गाउँ जान नसक्दा मतदाता नामावली र स्थानीय सेवाबाट छुट्ने गरेका छन् । समावेशी दर्ता अभियान कार्यविधि बनाउनुहोस् ।',
      introduction:
        'सर्वसुलभ नागरिक र मतदाता दर्ताले लोकतान्त्रिक मताधिकार सुनिश्चित गर्नुका साथै सहरको वास्तविक जनसंख्याअनुसार बजेट योजना बनाउन सघाउँछ ।',
      sections: [
        [
          '१. विश्वविद्यालय र औद्योगिक क्षेत्रमा घुम्ती बायोमेट्रिक शिविर',
          '**बाह्य-जिल्ला घुम्ती दर्ता**: निर्वाचन कार्यालय र पालिकाको सहकार्यमा शनिबार तथा साँझ क्याम्पस, छात्रावास र औद्योगिक करिडोरमा गई गाउँ नफर्कीकनै नामावली दर्ता गरिदिने व्यवस्था मिलाउनुपर्छ ।',
          '**सजिलो बसोबास प्रमाण**: अनौपचारिक बस्ती वा डेरावालाका लागि वडाको बसोबास प्रमाण र बहाल सम्झौतालाई सहज आधार मान्नुपर्छ ।',
        ],
        [
          '२. राष्ट्रिय परिचयपत्रबाट दोहोरो दर्ता निवारण',
          'राष्ट्रिय परिचयपत्रको बायोमेट्रिक प्रणालीसँग आबद्ध गरी दोहोरो नाम स्वतः हट्ने सुनिश्चिततासहित दर्तालाई सरल र समावेशी बनाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'कार्यस्थलमै घुम्ती दर्ता शिविर र बायोमेट्रिक दोहोरोपन जाँचले मतदाता नामावली शुद्ध राख्दै आप्रवासी नागरिकको मताधिकार सुरक्षित गर्छ ।',
    },
    rubric: [
      ['Runs mobile biometric voter enrollment camps inside informal settlements and hostels', 'सुकुम्बासी बस्ती र छात्रावासमा घुम्ती बायोमेट्रिक मतदाता दर्ता शिविर चलाएको'],
      ['Guides out-of-district renters smoothly through legal transfer/temporary lists', 'अन्तर-जिल्ला बसाइँ सरेका र भाडावालाको मतदाता नामसारी प्रक्रिया सहज बनाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4397',
    subject: 'Pharmaceutical Supply-Chain Oversight',
    marks: 5,
    sourceTitle: 'Drugs Act 2035 & Good Distribution Practices (GDP)',
    sourcePath: GG_PDF,
    en: {
      title: 'Auditing Pharmaceutical Wholesaler Cold-Room Calibration & Expired Stock Destruction (*Nashtakaran*)',
      question:
        'Private medicine wholesalers occasionally re-label near-expiry insulin/syrups or dump expired narcotics/antibiotics into open municipal drains instead of verified destruction. Design a Department of Drug Administration (DDA) audit SOP.',
      introduction:
        'Lax wholesale GDP supervision introduces degraded drugs and antimicrobial resistance toxins directly into public water supplies.',
      sections: [
        [
          '1. Calibrated Cold-Room Telemetry & Batch Traceability',
          '**Annual Calibration & Continuous Logger Audits**: Require DDA inspectors to verify independent NABL/NBSM temperature calibration certificates and 90-day power-backup cold-room chart logs during surprise wholesale depot inspections.',
          '**Quarantine Red-Zone Isolation**: Enforce physically locked cages marked *"Expired / Quarantined — Not For Sale"* separating expired items immediately from active dispatch racks.',
        ],
        [
          '2. Witnessed Encapsulation & High-Temp Destruction (*Nashtakaran*)',
          'Require wholesalers to dispose of expired antibiotics, cytotoxics, and narcotics solely via **DDA/Palika-Witnessed High-Temperature Incineration**, recording exact batch quantities on destruction *Muchulkas* to prevent counterfeit re-packaging.',
        ],
      ],
      conclusion:
        'Continuous cold-room chart checks, locked quarantine cages, and witnessed incineration safeguard national medicine integrity.',
    },
    ne: {
      title: 'औषधि थोक विक्रेताको कोल्ड-रूम क्यालिब्रेसन र म्याद नाघेको औषधि नष्टीकरण (Nashtakaran) लेखापरीक्षण',
      question:
        'औषधि थोक विक्रेताले कोल्ड-रूमको तापक्रम नराख्ने, म्याद सकिन लागेका औषधिमा नयाँ लेबल टाँस्ने वा म्याद नाघेका एन्टिबायोटिक जथाभावी फोहोरमा फाल्ने जोखिम रहन्छ । औषधि व्यवस्था विभागको निरीक्षण कार्यविधि बनाउनुहोस् ।',
      introduction:
        'औषधि वितरणमा असल अभ्यास (GDP) को अभावले बिरामीको ज्यानमाथि खेलबाड र वातावरणमा एन्टिबायोटिक प्रतिरोधक प्रदूषण निम्त्याउँछ ।',
      sections: [
        [
          '१. कोल्ड-रूम तापक्रम लग र छुट्टै ‘क्वारेन्टिन’ पिँजडा',
          '**आकस्मिक क्यालिब्रेसन र ब्याकअप परीक्षण**: इन्सुलिन र भ्याक्सिन राख्ने कोल्ड-रूमको प्रमाणित तापक्रम मिटर र ९०-दिने लगातार तापक्रम चार्ट आकस्मिक जाँच्नुपर्छ ।',
          '**तालाबन्दी रातो क्षेत्र**: म्याद सकिएका वा फिर्ता आएका औषधि तुरुन्तै बिक्री कक्षबाट अलग राखी ‘बिक्रीका लागि होइन’ लेखिएको तालाबन्दी कक्षमा राख्नुपर्छ ।',
        ],
        [
          '२. रोहवरमा उच्च-तापक्रम नष्टीकरण (Nashtakaran)',
          'म्याद नाघेका औषधि र लागुऔषधजन्य सिरप औषधि निरीक्षक र पालिका प्रतिनिधिको रोहवरमा **मुचुल्का उठाई उच्च-तापक्रम इन्सिनेरेटरमा मात्र नष्ट** गरी रि-प्याकेजिङको बाटो बन्द गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'कोल्ड-रूम तापक्रम अभिलेख, तालाबन्दी क्वारेन्टिन र साक्षी रोहवरको नष्टीकरणले देशको औषधि आपूर्ति शृङ्खला सुरक्षित राख्छ ।',
    },
    rubric: [
      ['Calibrates pharma cold rooms quarterly and maintains DDA batch recall registers', 'औषधि चिस्यान कक्षको त्रैमासिक क्यालिब्रेसन र DDA फिर्ता अभिलेख राखेको'],
      ['Executes witnessed Nashtakaran destruction of expired narcotics and biologics', 'म्याद गुज्रेका औषधि साक्षीको रोहवरमा सुरक्षित नष्टीकरण (Nashtakaran) गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4398',
    subject: 'Municipal Recreation & Lease Audits',
    marks: 5,
    sourceTitle: 'Local Government Operation Act 2074 & Public Recreation Assets',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Managing Municipal Park Entry Ticketing & Cleanliness Lease Compliance',
      question:
        'Municipal public parks, botanical gardens, and boating lakes outsourced to private contractors often generate complaints of cash-ticket leakage, broken swings, and neglected restrooms. Design a transparent park concession audit SOP.',
      introduction:
        'Public parks belong to citizens as restorative green commons whose maintenance cannot be compromised by cash-skimming contractors.',
      sections: [
        [
          '1. Cashless Gate Turnstiles & Real-Time Revenue Sharing',
          '**QR / Thermal-Printed Municipal Gate Tickets**: Ban pre-printed paper coupon pads; mandate POS/turnstile ticketing integrated directly into municipal SuTRA dashboards for accurate visitor counts and instant revenue sharing.',
          '**Published Zero-Discrimination Tariff Boards**: Display clear concessional entry fees (free for under-10 children, seniors, disabled citizens) prominently at entrances.',
        ],
        [
          '2. Monthly Play-Equipment & Hygiene Escrow Checks',
          'Condition contractor lease extensions on **Monthly Playground Safety, Greenery & Clean-Toilet Inspections** backed by performance retention deposits.',
        ],
      ],
      conclusion:
        'Digital turnstile ticketing and monthly play-safety inspections preserve green public spaces while preventing revenue skimming.',
    },
    ne: {
      title: 'नगर पार्कको प्रवेश टिकट प्रणाली र सरसफाइ ठेक्का अनुपालनको लेखापरीक्षण कार्यविधि',
      question:
        'निजी ठेक्कामा दिइएका नगर पार्क, बगैँचा र तालमा कागजी टिकटको दोहोरो छपाइ, भाँचिएका पिङ र फोहोर शौचालयको गुनासो आउने गरेको छ । पारदर्शी पार्क ठेक्का अनुगमन कार्यविधि बनाउनुहोस् ।',
      introduction:
        'सार्वजनिक हरियाली पार्कमा हुने टिकट चुहावट र मर्मत लापरबाहीले नगरको राजस्व घटाउनुका साथै नागरिकको सुरक्षित मनोरञ्जन हक खोस्छ ।',
      sections: [
        [
          '१. डिजिटल गेट टिकट र सुत्र आबद्धता',
          '**क्यूआर तथा थर्मल प्रिन्टर टिकट**: छापिएका कागजी ठेली बन्द गरी पालिकाको सुत्र प्रणालीमा आगन्तुक संख्या सिधै दर्ज हुने डिजिटल पीओएस टिकट अनिवार्य गर्नुपर्छ ।',
          '**स्पष्ट छुट दररेट पाटी**: ज्येष्ठ नागरिक, बालबालिका र अपाङ्गता भएकालाई दिइएको निःशुल्क/सहुलियत प्रवेश दर प्रवेशद्वारमै स्पष्ट टाँस्नुपर्छ ।',
        ],
        [
          '२. मासिक खेल-उपकरण सुरक्षा र सरसफाइ मूल्याङ्कन',
          'बालउद्यानका उपकरणको मजबुती, बिरुवा गोडमेल र शौचालय स्वच्छताको मासिक परीक्षण पास भए मात्र ठेक्का निरन्तरता र धरौटी फुकुवा गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'डिजिटल गेट टिकट र मासिक सुरक्षा–सरसफाइ परीक्षणले पार्कलाई स्वच्छ, सुरक्षित र राजस्व-पारदर्शी बनाउँछ ।',
    },
    rubric: [
      ['Replaces cash gate leaks with QR e-ticketing synced directly to Palika treasury', 'नगद चुहावट रोकी पालिका कोषमा सिधै जम्मा हुने QR ई-टिकट प्रणाली जोडेको'],
      ['Ties park vendor leases to strict sanitation KPIs and zero-plastic penalties', 'पार्क सफाइ मापदण्ड र प्लास्टिक निषेध सर्तमा आधारित पसल भाडा सम्झौता गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4399',
    subject: 'Urban Construction Safety',
    marks: 5,
    sourceTitle: 'National Building Code, Labor Act 2074 & Municipal Building Bylaws',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Enforcing Construction-Site Dust Netting, Safety Helmets & Scaffolding Inspections on High-Rises',
      question:
        'Rapid multi-story urban construction frequently sends wet cement, bricks, and dust onto busy sidewalks while unharnessed daily-wage workers fall from bamboo scaffolding. Design an enforceable municipal site-safety SOP.',
      introduction:
        'Preventable scaffolding falls and falling debris reflect weak municipal building-permit supervision across urban centers.',
      sections: [
        [
          '1. Mandatory Safety Clearance Before Slab Pouring',
          '**Green Dust-Mesh Screens & Steel Toe-Boards**: Condition municipal building-permit validity on continuous perimeter green safety-netting, overhead pedestrian hoardings, and covered material-hoist chutes.',
          '**Zero-Tolerance PPE & Harness Checks**: Enforce mandatory steel scaffolding/certified bamboo tie-ins, safety harnesses above 2 meters, helmets, and reflective vests under Section 74 Labor Act.',
        ],
        [
          '2. Instant Stop-Work Fines & Builder Liability',
          'Empower Municipal Inspectors to issue **Immediate Stop-Work Seals** upon unharnessed height work—holding builders strictly liable for full medical and accident insurance coverage.',
        ],
      ],
      conclusion:
        'Perimeter containment nets and instant stop-work seals for missing harnesses protect urban pedestrians and daily construction workers.',
    },
    ne: {
      title: 'अग्ला सहरी भवन निर्माण स्थलमा धुलो जाली, सेफ्टी हेलमेट र खट (Scaffolding) सुरक्षा निरीक्षण कार्यविधि',
      question:
        'सहरका बहुमञ्जिला भवन निर्माणबाट बाटोमा इँटा–मसला खस्ने, धुलो उड्ने र सुरक्षा पेटीबिनाका मजदुर खटबाट खसेर ज्यान जाने घटना बढेका छन् । कडा निर्माण स्थल सुरक्षा कार्यविधि बनाउनुहोस् ।',
      introduction:
        'निर्माण अनुमति (नक्सापास) सँगै सुरक्षा मापदण्ड कडाइ नगरिँदा पैदलयात्री र दैनिक ज्यालादारी श्रमिकको जीवन निरन्तर जोखिममा पर्छ ।',
      sections: [
        [
          '१. सुरक्षा जाली, पेटी र ढलानपूर्व निरीक्षण',
          '**हरियो धुलो जाली र पैदलयात्री छत**: भवनको चारैतिर हरियो सुरक्षा जाली, बाटो हिँड्ने माथि सुरक्षा छाना (Overhead Guard) र फोहोर झार्ने बन्द पाइप अनिवार्य गर्नुपर्छ ।',
          '**२ मिटरमाथि सेफ्टी हार्नेस र हेलमेट**: श्रम ऐनअनुसार हेलमेट, जुत्ता, मजबुत खट र उचाइमा काम गर्दा सुरक्षा पेटी (Safety Harness) अनिवार्य हुनुपर्छ ।',
        ],
        [
          '२. तत्काल काम रोक्का र निर्माणकर्ताको बीमा दायित्व',
          'सुरक्षा उपकरणबिना काम गराए नगर निरीक्षकले **तुरुन्त काम रोक्का आदेश** दिई श्रमिकको अनिवार्य दुर्घटना बीमा रुजु गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'सुरक्षा जाली, अनिवार्य हार्नेस र तत्काल काम रोक्का अधिकारले सहरी निर्माणलाई मजदुर र पैदलयात्री दुवैका लागि सुरक्षित बनाउँछ ।',
    },
    rubric: [
      ['Enforces perimeter safety-nets, full-body harnesses, and pedestrian covered walkways', 'निर्माणस्थल जाली, सुरक्षा बेल्ट र पैदल यात्रुका लागि छानोयुक्त सुरक्षित बाटो तोकेको'],
      ['Issues instant stop-work orders when scaffolding or crane permits lapse', 'मचान वा क्रेन सुरक्षा प्रमाणपत्र नभएमा तत्काल काम रोक्का आदेश जारी गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4400',
    subject: 'Migrant Protection & Border Reintegration',
    marks: 5,
    sourceTitle: 'Human Trafficking Control Act 2064 & Foreign Employment Welfare Rules',
    sourcePath: CONST_PDF,
    en: {
      title: 'Coordinating Safe Return & Shelter Handoffs of Rescued Migrant Domestic Workers at TIA',
      question:
        'Undocumented women migrant workers rescued from abusive households in Lebanon, Kuwait, or Iraq arrive traumatized at Tribhuvan International Airport (TIA) holding emergency travel documents, risking airport brokers or family stigma. Design a dignified reception SOP.',
      introduction:
        'Airport handoffs must protect survivor privacy and economic survival rather than treating rescued trafficking victims as immigration offenders.',
      sections: [
        [
          '1. Confidential Immigration Fast-Track & Immediate Psychosocial Care',
          '**Dedicated Private Arrival Lounge**: Bypass public arrival queues for embassy-repatriated survivors via an MOFA–Immigration–Women’s Commission trauma desk providing warm meals, medical triage, and non-judgmental emergency travel-document clearance.',
          '**Zero Arbitrary Detention**: Waive technical exit-route penalties for bona-fide trafficking/abuse survivors verified by Nepali Embassies.',
        ],
        [
          '2. Seamless Shelter, Welfare Compensation & Livelihood Grants',
          'Hand survivors discreetly to accredited **Safe Transit Shelters**, initiating Foreign Employment Board welfare claims, free legal aid against recruiters, and municipal micro-enterprise seed grants.',
        ],
      ],
      conclusion:
        'Private trauma-informed airport arrivals linked directly to transit shelters and welfare compensation restore dignity to rescued returnees.',
    },
    ne: {
      title: 'विदेशबाट उद्धार गरिएका घरेलु महिला श्रमिकको त्रिभुवन विमानस्थलमा सुरक्षित आगमन र पुनर्स्थापना समन्वय',
      question:
        'हिंसा वा बेचबिखनबाट उद्धार भई अस्थायी ट्राभल डकुमेन्टमा त्रिभुवन विमानस्थल ओर्लने श्रमिक महिलाहरू विमानस्थलमै बिचौलिया, लाञ्छना र अन्योलको शिकार हुने जोखिम रहन्छ । मर्यादित आगमन तथा आश्रय हस्तान्तरण कार्यविधि बनाउनुहोस् ।',
      introduction:
        'पुनःपीडित हुनबाट जोगाउन उद्धार गरिएका श्रमिकलाई अध्यागमन अपराधी होइन, विशेष संरक्षण आवश्यक नागरिकका रूपमा व्यवहार गर्नुपर्छ ।',
      sections: [
        [
          '१. गोप्य आगमन कक्ष र मानवीय अध्यागमन सहजीकरण',
          '**भीडरहित गोप्य स्वागत डेस्क**: दूतावासको समन्वयमा फर्किएका महिलाका लागि परराष्ट्र, अध्यागमन र महिला आयोगको गोप्य कक्षबाट प्राथमिक स्वास्थ्य, खाना र मनोपरामर्शसहित आगमन प्रक्रिया पूरा गर्नुपर्छ ।',
          '**कानुनी झन्झटबाट उन्मुक्ति**: बेचबिखन वा शोषणमा परेका पीडितमाथि कागजातसम्बन्धी सामान्य प्रक्रियागत जरिवाना नलगाई सहज प्रवेश दिनुपर्छ ।',
        ],
        [
          '२. सुरक्षित आश्रय, कल्याणकारी क्षतिपूर्ति र सीप आबद्धता',
          'प्रमाणित सुरक्षित आश्रयगृहमा पुर्‍याई **वैदेशिक रोजगार बोर्डको राहत, ठग दलालविरुद्ध निःशुल्क मुद्दा** र स्थानीय तहको जीविकोपार्जन अनुदानमा जोड्नुपर्छ ।',
        ],
      ],
      conclusion:
        'गोप्य विमानस्थल स्वागत, सुरक्षित आश्रय र कल्याणकारी क्षतिपूर्ति संयन्त्रले उद्धार भएका श्रमिक महिलाको सम्मानजनक पुनर्मिलन सुनिश्चित गर्छ ।',
    },
    rubric: [
      ['Establishes discrete TIA reception, trauma medical triage, and emergency shelter transfer', 'विमानस्थलमा गोप्य स्वागत, आकस्मिक स्वास्थ्य जाँच र सुरक्षित आवास समन्वय गरेको'],
      ['Fast-tracks consular wage-claim documentation and zero-stigma family reintegration', 'पारिश्रमिक दाबी कागजात छिटो मिलाई सम्मानजनक पारिवारिक पुनर्मिलन गराएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4401',
    subject: 'Community Water Utility Governance',
    marks: 5,
    sourceTitle: 'Water Resources Act 2049 & Municipal WASH Governance',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Auditing Rural Water-User Committee (*Khanepani Upabhokta*) Tariff Collections & Chlorination Logs',
      question:
        'Community-managed rural and peri-urban *Khanepani Upabhokta Samitis* hold millions in household tariffs without regular audits while reservoir tanks rarely receive consistent chlorination during monsoon floods. Design a municipal WASH audit SOP.',
      introduction:
        'Community water democracy collapses when user fees sit unaudited in personal accounts and unchlorinated taps carry E. coli.',
      sections: [
        [
          '1. Standardized Bookkeeping & Digital Tariff Accountability',
          '**Mandatory Dual-Signatory Bank Accounts & Annual AGM Audits**: Require every registered *Khanepani Samiti* collecting public tariffs to submit annual audited statements via municipal WASH cells before receiving repair pipes or matching grants.',
          '**Transparent Household Metering**: Transition flat-rate inequities to calibrated household water meters backed by e-payment receipts.',
        ],
        [
          '2. Residual Chlorine Logbooks & Quarterly *E. coli* Spot-Tests',
          'Provide trained village pump caretakers with simple **Ortho-Toluidine (OT) Residual Chlorine Kits** logging daily 0.2–0.5 mg/L reservoir checks verified quarterly by municipal health assistants.',
        ],
      ],
      conclusion:
        'Audited dual-signatory accounts paired with daily OT chlorine testing secure both community funds and safe household tap water.',
    },
    ne: {
      title: 'ग्रामीण खानेपानी उपभोक्ता समितिको महसुल कोष लेखापरीक्षण र क्लोरिनेसन (पानी शुद्धीकरण) अनुगमन कार्यविधि',
      question:
        'समुदायद्वारा सञ्चालित खानेपानी उपभोक्ता समितिमा लाखौँ महसुल रकम लेखापरीक्षणबिना रहने र मनसुनका बेला ट्याङ्कीमा नियमित क्लोरिनेसन नहुँदा पानीजन्य रोग फैलिने जोखिम छ । स्थानीय वास (WASH) अनुगमन कार्यविधि बनाउनुहोस् ।',
      introduction:
        'उपभोक्ता समितिको वित्तीय पारदर्शिता र दैनिक पानी शुद्धीकरण परीक्षणबिना सुरक्षित खानेपानीको संवैधानिक हक पूरा हुन सक्दैन ।',
      sections: [
        [
          '१. एकरूप लेखापरीक्षण र मिटर-आधारित महसुल',
          '**वार्षिक आमसभा र लेखापरीक्षण**: पालिकाबाट मर्मत अनुदान वा पाइप पाउन समितिले अनिवार्य बैंक खाता र वार्षिक लेखापरीक्षण प्रतिवेदन पेस गर्नुपर्ने सर्त राख्नुपर्छ ।',
          '**घरधुरी मिटर र डिजिटल रसिद**: हचुवा दर हटाई घरधुरी मिटर जडान र पारदर्शी रसिद/भुक्तानी प्रणाली लागू गर्नुपर्छ ।',
        ],
        [
          '२. दैनिक क्लोरिन परीक्षण लग र ई-कोली जाँच',
          'गाउँका पानी हेरालुलाई सरल **क्लोरिन परीक्षण किट** दिई ट्याङ्कीमा ०.२–०.५ मि.ग्रा./लिटर मात्रा रहेको दैनिक लग र त्रैमासिक ई-कोली परीक्षण पालिका स्वास्थ्यकर्मीले रुजु गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'पारदर्शी वार्षिक लेखापरीक्षण र दैनिक क्लोरिनेसन लगले उपभोक्ता समितिको विश्वास र सुरक्षित पिउने पानी दुवै सुनिश्चित गर्छ ।',
    },
    rubric: [
      ['Audits Khanepani user-committee accounts, meter tariffs, and free-chlorine logs', 'खानेपानी उपभोक्ता समितिको लेखा, मिटर महसुल र दैनिक क्लोरिन मापन जाँच गरेको'],
      ['Tests intake turbidity/E. coli seasonally and protects upstream spring sources', 'वर्षात्मा धमिलोपन/ई-कोली परीक्षण र मुहान क्षेत्र संरक्षण योजना लागू गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4402',
    subject: 'Trade Event & Safety Governance',
    marks: 5,
    sourceTitle: 'Consumer Protection Act 2075 & District Event Safety Rules',
    sourcePath: GG_PDF,
    en: {
      title: 'Managing Provincial Trade-Fair Stall Lotteries, Fire Exits & Consumer Price Displays',
      question:
        'Provincial *Mahotsavs* and industrial trade fairs frequently draw criticism for opaque VIP stall favoritism, tangled electrical cables inside bamboo domes, and inflated festival snack prices. Design a clean *Mahotsav* licensing SOP.',
      introduction:
        'Regional trade fairs promote local artisans only when stall access is fair, aisles stay fire-safe, and visitors avoid price gouging.',
      sections: [
        [
          '1. Public Stall Lotteries & MSME Artisan Quotas',
          '**Reserved 30% Subsidized Local MSME/Dalit/Women Stalls**: Allocate core exhibition stalls via transparent public draw, reserving discounted bays strictly for verified local agricultural and handicraft producers.',
          '**Mandatory Retail Price Boards**: Enforce printed price menus and digital scale verification across all fair food courts and retail booths.',
        ],
        [
          '2. Pre-Opening Fire, Electrical & Crowd-Width Inspections',
          'Prohibit opening any *Mahotsav* gate until District Fire Brigade and NEA Electrical Inspectors certify **4-Meter Clear Emergency Aisles, Grounded MCB Distribution Boards, and Extinguishers every 20 meters**.',
        ],
      ],
      conclusion:
        'Public stall lotteries, artisan quotas, and mandatory pre-opening electrical/fire clearances keep trade *Mahotsavs* vibrant and safe.',
    },
    ne: {
      title: 'प्रादेशिक व्यापार महोत्सवमा स्टल गोलाप्रथा, अग्नि निकास र उपभोक्ता मूल्यसूची नियमन कार्यविधि',
      question:
        'जिल्ला तथा प्रादेशिक महोत्सवमा राम्रा स्टल पहुँचवालालाई दिइने, बाँसका पन्डालभित्र अव्यवस्थित बिजुली तारले आगलागी जोखिम हुने र खानामा अत्यधिक महँगी लिइने गुनासो आउँछ । सुरक्षित महोत्सव अनुमति कार्यविधि बनाउनुहोस् ।',
      introduction:
        'स्थानीय उत्पादन प्रवर्द्धन गर्ने महोत्सवहरू निष्पक्ष स्टल वितरण, कडा अग्नि सुरक्षा र पारदर्शी मूल्यसूचीमा आधारित हुनुपर्छ ।',
      sections: [
        [
          '१. पारदर्शी स्टल बाँडफाँड र स्थानीय उद्यमी कोटा',
          '**३० प्रतिशत स्थानीय लघु तथा महिला उद्यमी आरक्षण**: स्टलहरू सार्वजनिक गोलाप्रथाबाट बाँड्दै ३० प्रतिशत सहुलियत स्टल स्थानीय कृषि र हस्तकला उत्पादकका लागि सुरक्षित गर्नुपर्छ ।',
          '**स्पष्ट मूल्यसूची र नापतौल जाँच**: मेलाभित्रका सबै खाजा तथा खुद्रा स्टलमा देखिने मूल्यसूची र प्रमाणित तराजु अनिवार्य गर्नुपर्छ ।',
        ],
        [
          '२. उद्घाटनपूर्व अग्नि र विद्युत् सुरक्षा प्रमाणीकरण',
          'दमकल र विद्युत् प्राविधिकले **४-मिटर फराकिलो आपत्कालीन मार्ग, सुरक्षित एमसीबी बक्स र हरेक २० मिटरमा अग्नि-नियन्त्रक** प्रमाणित नगरेसम्म महोत्सव खोल्न नदिने कडा नियम लागू गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'सार्वजनिक गोलाप्रथा, उद्यमी आरक्षण र उद्घाटनपूर्व सुरक्षा परीक्षणले महोत्सवलाई सुरक्षित तथा वास्तविक व्यापारिक मञ्च बनाउँछ ।',
    },
    rubric: [
      ['Allocates Mahotsav stalls via transparent public lottery and enforces wide fire aisles', 'महोत्सव स्टल गोलाप्रथाबाट पारदर्शी वितरण गरी फराकिलो दमकल मार्ग खुला राखेको'],
      ['Verifies amusement-ride structural certificates and bans banned-plastic food stalls', 'रोटेपिङको प्राविधिक सुरक्षा जाँच र प्लास्टिक-रहित खाद्य स्टल नियम लागू गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4403',
    subject: 'Conservation & Buffer-Zone Governance',
    marks: 5,
    sourceTitle: 'National Parks & Wildlife Conservation Act 2029 — SMART Patrol & Compensation',
    sourcePath: GEO_PDF,
    en: {
      title: 'Enforcing Protected-Area Anti-Poaching Patrol Logs & Wildlife Buffer-Zone Compensation Timelines',
      question:
        'Buffer-zone farmers suffer crop raids and livestock loss from rhinos, elephants, and leopards—waiting over a year for relief while retaliatory poisoning threatens wildlife. Design a balanced patrol-and-compensation SOP.',
      introduction:
        'Conservation collapses without timely farmer compensation alongside GPS-verified anti-poaching accountability.',
      sections: [
        [
          '1. GPS SMART Patrol Telemetry & Integrity Audits',
          '**Digital SMART Patrol Verification**: Require National Park–Army Joint Patrol Units to upload encrypted GPS SMART patrol tracks showing actual night/monsoon deep-core coverage rather than static roadside camps.',
          '**Zero-Tolerance Insider Poaching Audits**: Audit informant funds transparently under strict security supervision.',
        ],
        [
          '2. 30-Day Fast-Track Buffer-Zone Relief Transfers',
          'Empower Ward Chairs and Park Rangers to complete **Geo-Tagged Crop/Livestock Loss Assessments Within 7 Days**, releasing statutory Wildlife Damage Relief directly into victims’ bank accounts within **30 Days** via Buffer Zone Management Funds.',
        ],
      ],
      conclusion:
        'Verified SMART patrols combined with 30-day direct bank relief keep buffer-zone communities allied with conservation.',
    },
    ne: {
      title: 'संरक्षित क्षेत्रको चोरी-शिकारी गस्ती (SMART Patrol) लग र वन्यजन्तु क्षतिपूर्तिको ३०-दिने कार्यविधि',
      question:
        'मध्यवर्ती क्षेत्रका किसानले हात्ती, गैंडा र चितुवाबाट भएको बाली तथा पशु क्षतिको राहत पाउन एक वर्ष कुर्नुपर्दा संरक्षणप्रति आक्रोश बढ्ने र वन्यजन्तुमाथि विष प्रयोगको जोखिम रहन्छ । गस्ती र द्रुत क्षतिपूर्ति कार्यविधि बनाउनुहोस् ।',
      introduction:
        'संरक्षण सफलताका लागि एकातिर जीपीएस प्रमाणित गस्ती अनुशासन र अर्कोतिर पीडित किसानलाई समयमै न्यायपूर्ण राहत अपरिहार्य हुन्छ ।',
      sections: [
        [
          '१. डिजिटल स्मार्ट गस्ती (SMART Patrol) प्रमाणीकरण',
          '**वास्तविक जीपीएस मार्ग अभिलेख**: निकुञ्ज र नेपाली सेनाको संयुक्त गस्तीले संवेदनशील भित्री कोरिडोर र रात्रि गस्ती गरेको इन्क्रिप्टेड जीपीएस लग नियमित अपलोड र समीक्षा गर्नुपर्छ ।',
        ],
        [
          '२. ७-दिने स्थलगत जाँच र ३०-दिने बैंक क्षतिपूर्ति',
          'क्षति भएको **७ दिनभित्र वडा र रेन्जरले जियो-ट्याग मुचुल्का** तयार पारी मध्यवर्ती क्षेत्र कोषबाट **३० दिनभित्र पीडित किसानको बैंक खातामा** राहत पठाउने बाध्यकारी समयसीमा लागू गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'जीपीएस गस्ती लग र ३०-दिने द्रुत बैंक राहतले मध्यवर्ती समुदायलाई वन्यजन्तु संरक्षणको भरपर्दो साझेदार बनाउँछ ।',
    },
    rubric: [
      ['Combines SMART digital patrol telemetry with community Rapid Response Teams', 'SMART डिजिटल गस्ती सँगै स्थानीय समुदायको द्रुत प्रतिकार्य टोली परिचालन गरेको'],
      ['Clears human-wildlife crop and injury relief claims strictly within 30 days', 'वन्यजन्तु क्षति राहत दाबी ३० दिनभित्र भुक्तानी गर्ने कार्यविधि सुनिश्चित गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4404',
    subject: 'Religious Trust & Crowd Stewardship',
    marks: 5,
    sourceTitle: 'Guthi Corporation Act 2033 & Animal Welfare / Temple Trust Rules',
    sourcePath: HERITAGE_PDF,
    en: {
      title: 'Managing Fair *Guthi/Devasthan* Festival Crowds, Animal-Welfare Rules & Donation-Box Counting',
      question:
        'Major *Guthi* temples handle millions in cash/gold offerings (*Bheti*) vulnerable to skimming alongside intense public friction over festival animal cruelty and chaotic priest queues. Design a transparent temple trust management SOP.',
      introduction:
        'Revered cultural heritage trusts maintain community devotion only through visible cash accountability and humane festival order.',
      sections: [
        [
          '1. Camera-Recorded Multi-Key *Bheti* Counting & Bank Deposits',
          '**Sealed Multi-Padlock Donation Boxes (*Danpetika*)**: Lock cash/jewelry boxes with three separate padlocks held by Trust Chair, Municipal Rep, and Police/Bank Observer—opening boxes solely under continuous CCTV inside public glass-walled counting rooms with instant same-day bank deposit.',
          '**Fixed *Puja* Receipting**: Route special *Panchamrita/Rudrabhishek* offerings through digital QR receipts rather than informal middlemen priests.',
        ],
        [
          '2. Humane Transport & Sanitation at Cultural Festivals',
          'Enforce veterinary screening and humane transport shelters during traditional festivals alongside zero plastic-waste cleanup brigades.',
        ],
      ],
      conclusion:
        'Three-key CCTV *Bheti* counting and digital *Puja* receipts protect sacred trust funds transparently for cultural conservation.',
    },
    ne: {
      title: 'मठमन्दिर तथा गुठीको भेटी गणना पारदर्शिता, भीड व्यवस्थापन र सांस्कृतिक पर्व कल्याण कार्यविधि',
      question:
        'प्रमुख धार्मिक मन्दिर र गुठीमा नगद तथा सुन–चाँदीको भेटी अपचलनको आशंका, विशेष पूजाका नाममा दलाली र पर्वहरूमा पशु ढुवानी तथा सरसफाइ अव्यवस्था देखिने गरेको छ । पारदर्शी गुठी–मन्दिर व्यवस्थापन कार्यविधि बनाउनुहोस् ।',
      introduction:
        'श्रद्धालुहरूको आस्था जोगाउन धार्मिक कोषको पारदर्शी बैंकिङ अभिलेख र मर्यादित पर्व व्यवस्थापन अनिवार्य सर्त हुन् ।',
      sections: [
        [
          '१. सीसीटीभी र तीन-साँचो प्रणालीबाट भेटी गणना',
          '**तीन-साँचो र सिसाको कोठामा गणना**: दानपेटिकामा गुठी, पालिका र प्रहरी/बैंक प्रतिनिधिको अलग-अलग तीन ताल्चा लगाई सीसीटीभीको प्रत्यक्ष निगरानीमा गनेर सोही दिन बैंक दाखिला गर्नुपर्छ ।',
          '**विशेष पूजाको डिजिटल रसिद**: विशेष पूजा शुल्क दलाल वा अनौपचारिक हातमा नदिई काउन्टरको क्यूआर रसिद प्रणालीबाट मात्र लिनुपर्छ ।',
        ],
        [
          '२. पर्व सरसफाइ र मानवीय पशु कल्याण',
          'चाडपर्वमा भित्रिने पशुको स्वास्थ्य तथा यातनामुक्त ढुवानी जाँच्दै प्लास्टिकमुक्त मन्दिर परिसर सफाइ अभियान सञ्चालन गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'तीन-साँचो सीसीटीभी भेटी गणना र डिजिटल पूजा रसिदले मठमन्दिरको आस्था र सम्पदा संरक्षण कोषलाई पूर्ण पारदर्शी राख्छ ।',
    },
    rubric: [
      ['Implements 3-key CCTV-recorded Bheti counting and immediate daily bank deposits', 'सिसिटिभी निगरानीमा तीन-साँचो भेटी गणना र सोही दिन बैंक दाखिला अनिवार्य गरेको'],
      ['Publishes monthly shrine income-expenditure boards and registered Guthi asset rolls', 'मन्दिरको मासिक आयव्यय विवरण र गुठी सम्पत्तिको अभिलेख सार्वजनिक गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4405',
    subject: 'Vocational Grant & Skills Auditing',
    marks: 5,
    sourceTitle: 'CTEVT Accreditation Standards & Result-Based Vocational Grants',
    sourcePath: FIN_PDF,
    en: {
      title: 'Auditing Vocational Training Institutes (CTEVT) Against Ghost Trainees & Idle Machinery',
      question:
        'Donor and municipal short-term CTEVT skill grants (plumbing, tailoring, electrical wiring) frequently fund private training providers registering "ghost trainees" on attendance sheets while expensive donated lathe machines sit dusty in boxes. Design a performance-audit SOP.',
      introduction:
        'Input-based training payouts reward fake attendance registers instead of real employment skills for youth.',
      sections: [
        [
          '1. Biometric Trainee Attendance & Live Machine Audits',
          '**National ID / Biometric Check-Ins + Phone Audits**: Require training providers to log daily trainee biometric attendance alongside unannounced provincial monitor spot-visits and random phone calls confirming training delivery.',
          '**Serial-Tagged Practical Toolkits & Lab Audits**: Verify active workshop equipment usage and distribute personal starter toolkits *directly* to graduates on passing exam day—never through contractor bulk claims.',
        ],
        [
          '2. Outcome-Linked 40:30:30 Staged Grant Payouts',
          'Tie funding release to **40% enrollment verification, 30% independent CTEVT Skill-Test Level-1 pass rate, and 30% verified 6-month job/self-employment placement**.',
        ],
      ],
      conclusion:
        'Biometric attendance, direct toolkit handoffs, and employment-linked 40:30:30 payouts eliminate ghost CTEVT training contracts.',
    },
    ne: {
      title: 'व्यावसायिक तालिम केन्द्र (CTEVT) मा नक्कली प्रशिक्षार्थी र थन्किएका मेसिन रोक्ने नतिजा-आधारित लेखापरीक्षण',
      question:
        'संघ, प्रदेश र पालिकाले निजी तालिम प्रदायकलाई दिने छोटो अवधिका सीपमूलक तालिम अनुदानमा कागजी ‘भूत प्रशिक्षार्थी’ देखाउने र तालिम मेसिन बाकसमै थन्क्याएर भुक्तानी लिने विकृति छ । नतिजा-आबद्ध सीप लेखापरीक्षण कार्यविधि बनाउनुहोस् ।',
      introduction:
        'हाजिरीका पानामा मात्र आधारित भुक्तानीले युवालाई वास्तविक सीप र रोजगारी दिन नसकी तालिम बजेट दुरुपयोग गराउँछ ।',
      sections: [
        [
          '१. बायोमेट्रिक हाजिरी र कार्यशाला उपकरण जाँच',
          '**परिचयपत्र-आधारित बायोमेट्रिक हाजिरी**: प्रशिक्षार्थीको दैनिक बायोमेट्रिक हाजिरी अनिवार्य गर्दै आकस्मिक स्थलगत जाँच र फोनबाट वास्तविक सहभागिता रुजु गर्नुपर्छ ।',
          '**सक्रिय कार्यशाला र प्रत्यक्ष टुलकिट**: प्रयोगशालाका मेसिन चालू अवस्थामा हुनुपर्ने र सीप परीक्षण पास भएका युवालाई टुलकिट सीधै वितरण गरिनुपर्छ ।',
        ],
        [
          '२. नतिजामा आधारित ४०:३०:३० किस्ता भुक्तानी',
          'तालिम प्रदायकलाई ४० प्रतिशत भर्ना रुजुमा, ३० प्रतिशत **सीप परीक्षण पास भएपछि** र अन्तिम ३० प्रतिशत ६ महिनाभित्र रोजगारी वा स्वरोजगार प्रमाणित भएपछि मात्र भुक्तानी दिनुपर्छ ।',
        ],
      ],
      conclusion:
        'बायोमेट्रिक हाजिरी र रोजगारीसँग जोडिएको ४०:३०:३० भुक्तानी ढाँचाले सीप तालिम अनुदानको दुरुपयोग पूर्णतः रोक्छ ।',
    },
    rubric: [
      ['Audits 40:30:30 CTEVT tranche milestones via biometric attendance and on-site OJT checks', '४०:३०:३० अनुदान किस्तालाई बायोमेट्रिक हाजिरी र कार्यस्थल तालिम अनुगमनमा जोडेको'],
      ['Verifies third-party employment/self-employment retention before final 30% release', 'अन्तिम ३०% भुक्तानीअघि रोजगारी वा स्वरोजगार निरन्तरता प्रमाणित गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4406',
    subject: 'Inclusive Crisis Communication',
    marks: 5,
    sourceTitle: 'DRRM Act 2074 & Disability-Inclusive Emergency Information Standards',
    sourcePath: CONST_PDF,
    en: {
      title: 'Issuing Multi-Lingual Broadcast Alerts & Sign-Language Briefings During National Emergencies',
      question:
        'Early-warning flash-flood alerts and national health bulletins frequently transmit solely in high-register official Nepali text, leaving Maithili, Bhojpuri, Tamang, Tharu elders and deaf citizens unaware until waters hit homes. Design an inclusive crisis-alert SOP.',
      introduction:
        'An early warning that citizens cannot hear or understand fails completely to save lives.',
      sections: [
        [
          '1. Pre-Translated Multilingual Audio/SMS & CAP Triggers',
          '**Pre-Recorded Local-Language Alert Templates**: Pre-stage standardized flood, landslide, and heatwave warnings across Nepal’s major regional languages (Maithili, Bhojpuri, Tharu, Tamang, Newari, Awadhi, Doteli) linked to FM community radios and Common Alerting Protocol (CAP) cell broadcasts.',
          '**Visual Color Icons + Siren Differentiation**: Pair text SMS blasts with simple color-coded icons and distinct siren tones comprehensible to non-literate citizens.',
        ],
        [
          '2. Mandatory Sign-Language Picture-in-Picture on Emergency Briefings',
          'Require all Ministry, NDRRMA, and provincial live disaster press briefings broadcast on television or social feeds to include a **Dedicated Nepali Sign-Language Interpreter Window & Open Captions**.',
        ],
      ],
      conclusion:
        'Pre-recorded multilingual radio alerts and mandatory sign-language briefing insets make disaster warnings genuinely universal.',
    },
    ne: {
      title: 'राष्ट्रिय विपद् तथा आकस्मिकतामा बहुभाषिक पूर्वसूचना र सांकेतिक भाषा अनिवार्य प्रसारण कार्यविधि',
      question:
        'बाढी, पहिरो वा महामारीका आकस्मिक सूचना केबल जटिल नेपाली पाठमा मात्र जारी हुँदा मैथिली, भोजपुरी, थारू, तामाङ वा डोटेली भाषी ज्येष्ठ नागरिक तथा बहिरा नागरिक समयमै सचेत हुन सक्दैनन् । समावेशी संकट सूचना कार्यविधि बनाउनुहोस् ।',
      introduction:
        'सबै नागरिकले बुझ्न र सुन्न नसक्ने पूर्वसूचना प्रणालीले विपद्को बखत जीवनरक्षा गर्न सक्दैन ।',
      sections: [
        [
          '१. पूर्व-तयार बहुभाषिक अडियो र सामुदायिक रेडियो प्रसारण',
          '**क्षेत्रीय भाषाका तयार सन्देश टेम्प्लेट**: विपद्अगावै प्रमुख स्थानीय भाषामा बाढी, पहिरो र लुसम्बन्धी स्पष्ट अडियो तथा एसएमएस ढाँचा तयार पारी स्थानीय एफएम र मोबाइल सेल-ब्रोडकास्टमा जोड्नुपर्छ ।',
          '**रङ-सङ्केत र साइरन विभेदीकरण**: निरक्षर नागरिकले समेत बुझ्ने सरल चित्र र निश्चित खतरा साइरन प्रयोग गर्नुपर्छ ।',
        ],
        [
          '२. प्रत्यक्ष प्रसारणमा सांकेतिक भाषा दोभाषे अनिवार्य',
          'संघ र प्रदेशका सबै विपद् पत्रकार सम्मेलन र टीभी बुलेटिनमा स्पष्ट देखिने **नेपाली सांकेतिक भाषा दोभाषे र सब-टाइटल** अनिवार्य गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'स्थानीय भाषाका पूर्व-तयार अडियो र सांकेतिक भाषा दोभाषेको अनिवार्यताले विपद् पूर्वसूचनालाई साँच्चै सबैको पहुँचमा पुर्‍याउँछ ।',
    },
    rubric: [
      ['Issues disaster alerts in local mother tongues, visual pictograms, and sign-language video', 'स्थानीय मातृभाषा, चित्र-सङ्केत र साङ्केतिक भाषामा विपद् पूर्वसूचना प्रसारण गरेको'],
      ['Trains Ward volunteers on accessible last-mile evacuation for deaf and blind residents', 'श्रवण तथा दृष्टिविहीन नागरिकको सुरक्षित उद्धारका लागि वडा स्वयंसेवक खटाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4407',
    subject: 'Municipal Operations & Animal Welfare',
    marks: 5,
    sourceTitle: 'Local Government Operation Act 2074 & Animal Welfare Directives',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Managing Urban Stray-Cattle (*Chhada Chaupaya*) Impound Shelters & Ear-Tag Traceability',
      question:
        'Abandoned unproductive dairy cows and bulls wander urban highways in Tarai and Kathmandu towns, causing fatal night traffic crashes and crop damage while municipal pound shelters suffer starvation and zero owner accountability. Design a humane traceability SOP.',
      introduction:
        'Dumping spent dairy cattle onto highways creates severe road-safety hazards and animal cruelty unless digital ownership links exist.',
      sections: [
        [
          '1. Mandatory Municipal Dairy Ear-Tagging & Owner Penalties',
          '**RFID / Numbered Ear-Tag Registration**: Require commercial urban dairies and cattle owners to ear-tag every cow/calf registered inside municipal livestock databases—treating untagged abandonment as a statutory fine under LGOA & Animal Cruelty norms.',
          '**Graduated Impound Recovery Fines**: Trace impounded cattle via tags and levy stiff transport, fodder, and road-hazard fines before releasing animals to owners.',
        ],
        [
          '2. Cooperative *Gaushala* Biogas & Community Fodder Partnerships',
          'Replace overcrowded starvation pens with **PPP Community *Gaushala* Sanctuaries** pairing municipal green-market vegetable waste and biogas/vermicompost revenue alongside veterinary care.',
        ],
      ],
      conclusion:
        'Mandatory dairy ear-tagging and biogas-linked community *Gaushalas* end highway stray-cattle crashes humanely.',
    },
    ne: {
      title: 'सहरी छाडा चौपाया (Chhada Chaupaya) नियन्त्रण, ट्यागिङ र मानवीय गौशाला व्यवस्थापन कार्यविधि',
      question:
        'दूध दिन छाडेका गाई–गोरु सहर र राजमार्गमा छाडिँदा राति सवारी दुर्घटना र बालीनाली क्षति हुने तथा नगरपालिकाको काञ्जीहाउसमा पशु भोकै मर्ने समस्या छ । मानवीय छाडा चौपाया व्यवस्थापन कार्यविधि बनाउनुहोस् ।',
      introduction:
        'पशुधनीको पहिचान प्रणाली र दिगो गौशाला व्यवस्थापन नहुँदा सडक सुरक्षा र पशु कल्याण दुवै गम्भीर संकटमा परेका छन् ।',
      sections: [
        [
          '१. डेरी गाई–भैँसीमा अनिवार्य ‘इयर-ट्याग’ र धनी जिम्मेवारी',
          '**डिजिटल इयर-ट्याग दर्ता**: नगरपालिकाभित्र पालिएका गाई–भैँसीमा नम्बरयुक्त कान ट्याग लगाई धनीसँग जोड्दा सडकमा छाडिएको चौपायाको धनी तुरुन्त पत्ता लगाउन सकिन्छ ।',
          '**जरिवाना र हेरचाह शुल्क असुली**: छाडा छाड्ने धनीबाट नियन्त्रण खर्च, दाना र सडक जोखिम जरिवाना असुल गर्नुपर्छ ।',
        ],
        [
          '२. सामुदायिक गौशाला र बायोग्यास–कम्पोष्ट साझेदारी',
          'भोकै थुन्ने काञ्जीहाउसको सट्टा तरकारी बजारको हरियो फोहोर उपयोग गर्ने, गोबर ग्यास र प्राङ्गारिक मल उत्पादन गर्ने **सामुदायिक तथा सहकारी गौशाला** सँग साझेदारी गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'अनिवार्य पशु ट्यागिङ र गोबरग्यासमा आधारित सामुदायिक गौशालाले राजमार्ग दुर्घटना र पशु क्रुरता दुवैको मानवीय समाधान दिन्छ ।',
    },
    rubric: [
      ['Uses RFID/ear-tagging to deter livestock abandonment and penalizes negligent owners', 'गाईवस्तुको इयर-ट्यागिङ गरी छाडा छोड्ने धनीमाथि नगर जरिवाना लागू गरेको'],
      ['Partners with sustainable Gaushalas linking compost/biogas sales to shelter upkeep', 'कम्पोस्ट र बायोग्यास आम्दानीमा आधारित दिगो गौशाला सञ्चालन सहकार्य गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4408',
    subject: 'Agri-Input Supply Integrity',
    marks: 5,
    sourceTitle: 'Essential Commodities Control Act & Cooperative Fertilizer Rules',
    sourcePath: FIN_PDF,
    en: {
      title: 'Auditing Cooperative Chemical Fertilizer & Seed Quota Distribution Against Black-Marketing',
      question:
        'During paddy planting peaks, subsidized Urea and DAP bags distributed through local agricultural cooperatives mysteriously vanish onto cross-border black markets while genuine smallholders queue overnight empty-handed. Design an abuse-proof fertilizer audit SOP.',
      introduction:
        'Transparent digital landholding quotas keep subsidized farm inputs with real cultivators instead of hoarding syndicates.',
      sections: [
        [
          '1. Ward-Verified Farmer Cards & Land-Size Caps',
          '**Digital Farmer Ledger & Citizenship/NID Scan**: Link Krishi Samagri / Salt Trading district allocations directly to Municipal Ward *Kisan* lists—verifying bag issuance per *Ropani/Bigha* strictly via NID/Citizenship OTP or QR scan rather than fake handwritten signatures.',
          '**Display Real-Time Cooperative Stock Boards**: Require every authorized dealer cooperative to post arrival quantities, fixed government prices, and remaining stock daily outside shutters.',
        ],
        [
          '2. Surprise Waybill Audits & Dealer License Cancellation',
          'Cross-audit Krishi Samagri dispatch *Chalanis* against cooperative daily sales tallies weekly—revoking quotas permanently and prosecuting hoarders under Black-Marketing Act upon unexplained stock diversions.',
        ],
      ],
      conclusion:
        'NID-linked per-acre allocation scans and visible cooperative stock boards eradicate seasonal fertilizer hoarding.',
    },
    ne: {
      title: 'सहकारीमार्फत वितरित अनुदानको रासायनिक मल र बीउ कोटामा कालोबजारी रोक्ने लेखापरीक्षण कार्यविधि',
      question:
        'रोपाइँको बेला सरकारी अनुदानको युरिया र डिएपी मल स्थानीय सहकारीबाटै कालोबजारी वा सीमापार तस्करी हुँदा वास्तविक किसान रातभर लाइन बसेर पनि रित्तो हात फर्कनुपर्ने समस्या छ । छलीरहित मल वितरण अनुगमन कार्यविधि बनाउनुहोस् ।',
      introduction:
        'किसानको वास्तविक खेती क्षेत्रफलसँग जोडिएको डिजिटल वितरणबिना अनुदानको मल बिचौलियाको हातमा पुग्ने क्रम रोकिँदैन ।',
      sections: [
        [
          '१. वडा-प्रमाणित किसान सूची र नागरिकता/परिचयपत्र स्क्यान',
          '**क्षेत्रफलअनुसार डिजिटल कोटा**: कृषि सामग्री कम्पनी र साल्ट ट्रेडिङको कोटालाई वडाको किसान सूचीसँग जोडी रोपनी/बिघाका आधारमा नागरिकता वा राष्ट्रिय परिचयपत्र स्क्यान गरेर मात्र मल वितरण गर्नुपर्छ ।',
          '**दैनिक मौज्दात र मूल्य पाटी**: प्रत्येक डिलर सहकारीको बाहिर प्राप्त परिमाण, सरकारी दर र बाँकी मौज्दात दैनिक स्पष्ट टाँस्नुपर्छ ।',
        ],
        [
          '२. साप्ताहिक चलानी मिलान र कालोबजारी कारबाही',
          'साप्ताहिक रूपमा सहकारीको बिक्री अभिलेख र प्राप्त चलानी भिडाई हिनामिना भेटिए कोटा खारेज गरी कालोबजारी ऐनअनुसार मुद्दा चलाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'परिचयपत्रमा आधारित डिजिटल वितरण र दैनिक मौज्दात प्रकाशनले किसानलाई समयमै सहज मल उपलब्ध गराउँछ ।',
    },
    rubric: [
      ['Ties subsidized fertilizer quotas to NID/land-area verification and crop-cycle caps', 'राष्ट्रिय परिचयपत्र र खेती क्षेत्रफल भिडाई अनुदान मल कोटा पारदर्शी वितरण गरेको'],
      ['Requires cooperative price-board display, daily stock logs, and hoarding seizures', 'सहकारीमा मूल्यसूची, दैनिक मौज्दात विवरण र कालोबजारी जफत कारबाही गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4409',
    subject: 'Higher-Education Campus Administration',
    marks: 5,
    sourceTitle: 'University Hostel Bylaws & Good Governance Campus Norms',
    sourcePath: CSA_PDF,
    en: {
      title: 'Managing University Campus Hostel Seat Allocations & Anti-Ragging Proctoral Discipline',
      question:
        'Public university hostels suffer prolonged occupation by "non-student political alumni," arbitrary room-brokerage fees, and violent freshman ragging incidents. Design a fair, transparent campus hostel administration SOP.',
      introduction:
        'Merit- and need-based student housing collapses unless strict enrollment gates and zero-tolerance anti-ragging enforcement apply equally.',
      sections: [
        [
          '1. Automated Enrollment-Linked Allocation & Clear Exit Locks',
          '**Algorithmic Need + Merit Hostel Lottery**: Allocate seats strictly via published weighted criteria (remote district distance, parental economic status, academic merit, disability/Dalit inclusion) tied to active semester registration.',
          '**Graduation Clearance Gate**: Embed automatic Hostel Clearance checks inside University Transcript & Degree Migration workflows—cutting off meal cards and smart room access 15 days after final exams.',
        ],
        [
          '2. 24/7 Anti-Ragging Helplines & Hostel CCTV Corridors',
          'Establish an **Anonymous Campus Anti-Ragging Committee**, segregated first-year wings for the opening 90 days, and rapid expulsion penalties for hazing.',
        ],
      ],
      conclusion:
        'Enrollment-linked room access, transcript clearance gates, and segregated freshman wings restore safe academic hostels.',
    },
    ne: {
      title: 'विश्वविद्यालय छात्रावासको निष्पक्ष सिट बाँडफाँड र र्‍यागिङ-विरोधी अनुशासन कार्यविधि',
      question:
        'सार्वजनिक विश्वविद्यालयका छात्रावासमा अध्ययन सकिएका पूर्व-विद्यार्थी र गैर-विद्यार्थीले वर्षौँ कोठा ओगट्ने, कोठा किनबेच हुने र नवआगन्तुकमाथि र्‍यागिङ हुने समस्या छ । पारदर्शी छात्रावास व्यवस्थापन कार्यविधि बनाउनुहोस् ।',
      introduction:
        'दुर्गम र विपन्न विद्यार्थीको सस्तो आवासीय शिक्षाको हक जोगाउन निष्पक्ष कोठा वितरण र कडा बहिर्गमन नियम अपरिहार्य हुन्छ ।',
      sections: [
        [
          '१. सक्रिय भर्ना-आबद्ध कोठा वितरण र ट्रान्सक्रिप्ट क्लियरेन्स लक',
          '**वस्तुगत आवश्यकता तथा मेरिट सूची**: दुर्गम दूरी, आर्थिक अवस्था, समावेशिता र शैक्षिक नतिजाको पारदर्शी अङ्कका आधारमा सक्रिय सेमेस्टर भर्ना भएका विद्यार्थीलाई मात्र कोठा दिनुपर्छ ।',
          '**डिग्री क्लियरेन्ससँग आबद्धता**: अन्तिम परीक्षा सकिएको १५ दिनभित्र कोठा खाली नगरे ट्रान्सक्रिप्ट र चारित्रिक प्रमाणपत्र रोकिने प्रणाली लागू गर्नुपर्छ ।',
        ],
        [
          '२. गोप्य र्‍यागिङ-विरोधी कक्ष र प्रथम-वर्ष अलग ब्लक',
          'नयाँ विद्यार्थीका लागि सुरुवाती ९० दिन छुट्टै ब्लक, करिडोर सीसीटीभी र गोप्य उजुरी हेल्पलाइन चलाउँदै दुव्र्यवहार गर्नेमाथि तत्काल निष्कासन कारबाही गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'भर्ना र ट्रान्सक्रिप्टसँग जोडिएको कोठा नियन्त्रण तथा र्‍यागिङविरुद्ध शून्य सहनशीलताले छात्रावासलाई सुरक्षित शैक्षिक थलो बनाउँछ ।',
    },
    rubric: [
      ['Applies merit-distance lottery allocation blocking union seat-capture in hostels', 'छात्रावास सिट वितरणमा दलीय भागबन्डा रोकी दूरी-आधारित निष्पक्ष प्रणाली अपनाएको'],
      ['Enforces zero-tolerance anti-ragging committees, warden patrols, and 24-hour helplines', 'र्‍यागिङविरुद्ध कडा समिति, वार्डेन गस्ती र २४-घण्टे उजुरी संयन्त्र राखेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4410',
    subject: 'Transport & Natural-Resource Revenue',
    marks: 5,
    sourceTitle: 'Motor Vehicles & Transport Act 2049 & Provincial Quarry Royalty Rules',
    sourcePath: FIN_PDF,
    en: {
      title: 'Enforcing Digital Weighbridge & Quarry Royalty Checks at District Highway Exit Gates',
      question:
        'Overloaded gravel and limestone tippers shred newly paved provincial highways overnight while slipping past district borders with forged paper royalty *Chalanis*. Design an automated highway exit-gate enforcement SOP.',
      introduction:
        'One 35-ton overloaded tipper inflicts road pavement fatigue equivalent to thousands of passenger cars while cheating municipal mineral taxes.',
      sections: [
        [
          '1. Integrated Weigh-In-Motion (WIM) + QR Royalty Gate Checkpoints',
          '**Automated Axle-Load Scales & Camera ANPR**: Install unmanned Weigh-in-Motion sensors and Automatic Number Plate Recognition cameras at strategic highway choke points syncing directly with Traffic Police and DoR databases.',
          '**Unified QR Aggregate Transit Pass**: Replace handwritten quarry slips with central *SuTRA*-generated QR transit passes matching gross truck weight at the weighbridge.',
        ],
        [
          '2. Mandatory Offloading Before Onward Movement',
          'Enforce **Physical Excess-Load Offloading Yards** alongside steep statutory axle-overload fines—rather than letting drivers pay a small cash fine and continue destroying the highway.',
        ],
      ],
      conclusion:
        'ANPR weighbridges linked to QR *SuTRA* royalty passes and mandatory offloading yards protect highways and quarry revenues simultaneously.',
    },
    ne: {
      title: 'राजमार्ग निकास नाकामा डिजिटल धर्मकाँटा (Weighbridge) र खानी रोयल्टी जाँच कार्यविधि',
      question:
        'क्षमताभन्दा दोब्बर भारी बोकेका गिट्टी–चुनढुङ्गाका टिपरले नयाँ कालोपत्रे सडक तत्काल भत्काउने र नक्कली कागजी चलानी देखाई रोयल्टी छल्ने समस्या छ । स्वचालित निकास नाका नियन्त्रण कार्यविधि बनाउनुहोस् ।',
      introduction:
        'ओभरलोड टिपरलाई सामान्य जरिवाना तिराएर अगाडि जान दिँदा राज्यको अर्बौँको सडक पूर्वाधार समयअगावै ध्वस्त हुन्छ ।',
      sections: [
        [
          '१. वे-इन-मोसन (WIM) धर्मकाँटा र क्यूआर रोयल्टी मिलान',
          '**स्वचालित एक्सल तौल र नम्बर प्लेट क्यामेरा**: राजमार्गका मुख्य नाकामा चलिरहेको गाडीकै तौल नाप्ने सेन्सर र नम्बर प्लेट पहिचान क्यामेरा जोडी ट्राफिक प्रहरी प्रणालीमा जोड्नुपर्छ ।',
          '**एकीकृत सुत्र क्यूआर चलानी**: हस्तलिखित रसिद हटाई धर्मकाँटाको तौलसँग मिल्ने डिजिटल क्यूआर खनिज पास मात्र मान्य गरिनुपर्छ ।',
        ],
        [
          '२. जरिवानामात्र होइन, अतिरिक्त भार झार्ने (Offloading) नियम',
          'ओभरलोड भेटिएको टिपरलाई जरिवाना तिराएर पठाउनुको सट्टा **नाकामै अतिरिक्त माल झारेपछि मात्र अघि बढ्न दिने** कडा नियम लागू गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'स्वचालित धर्मकाँटा, क्यूआर रोयल्टी पास र अतिरिक्त भार झार्ने कडाइले राजमार्ग सुरक्षा र खनिज राजस्व दुवै बचाउँछ ।',
    },
    rubric: [
      ['Deploys automated Weigh-in-Motion (WIM) sensors paired with ANPR camera ticketing', 'ANPR क्यामेरा सहितको स्वचालित तौल-पुल (WIM) बाट ओभरलोड जरिवाना गरेको'],
      ['Mandates mandatory load shedding at holding yards before overloaded trucks proceed', 'अतिरिक्त भार नझारेसम्म सवारी अगाडि बढ्न नदिने यार्ड नियम कडाइका साथ लागू गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4411',
    subject: 'Anti-Smuggling & Contraband Custody',
    marks: 10,
    sourceTitle: 'Customs Act 2064, Foreign Exchange Regulation Act 2019 & DRI Rules',
    sourcePath: CORR_PDF,
    en: {
      title: 'Coordinating Joint Customs–DRI–Police Gold & Currency Seizure Inventory Chains',
      question:
        'High-value smuggled gold bars, hidden electronic bullion inside machinery, and undeclared foreign currencies seized at TIA or Tatopani/Rasuwagadhi occasionally spark public suspicion over weight losses or brass substitutions during custody. Design a forensic seizure chain SOP.',
      introduction:
        'Zero-doubt custody of high-value contraband is essential both for court conviction and anti-corruption credibility.',
      sections: [
        [
          '1. Live Video Assaying, Micro-Gram Weighing & Dual Vault Custody',
          '**Continuous Uncut Video Recording During Unpacking**: Weigh and XRF-assay seized gold or count serial-numbered currency notes inside continuous multi-angle CCTV rooms witnessed jointly by Customs, DRI, Nepal Police, and Suspect/Counsel.',
          '**Immediate Sealed Deposit into NRB Mint Vaults**: Transfer weighed gold/silver bars or currency within 24 hours directly to Nepal Rastra Bank Security Vaults holding tamper-evident wax-and-QR seals—never inside ordinary police lockers.',
        ],
        [
          '2. Serialized Treasury Escrow & Post-Verdict Liquidation',
          'Track every gram and bank note in a unified Customs–DRI–Court digital inventory dashboard until final Supreme/Special Court forfeiture passes proceeds into the Consolidated Fund.',
        ],
      ],
      conclusion:
        'Uncut multi-agency XRF weighing videos and 24-hour NRB vault deposits make contraband custody unassailable.',
    },
    ne: {
      title: 'भन्सार, राजस्व अनुसन्धान र प्रहरीको संयुक्त सुन तथा विदेशी मुद्रा बरामद अभिलेख सुरक्षा कार्यविधि',
      question:
        'विमानस्थल वा उत्तरी नाकाबाट बरामद हुने अवैध सुन र विदेशी मुद्रा जोख्दा, भण्डारण गर्दा तौल घट्ने वा नक्कली धातु साटिने आशंका उठ्ने गरेको छ । त्रुटिरहित बरामद तथा भण्डारण शृङ्खला कार्यविधि बनाउनुहोस् ।',
      introduction:
        'अत्यन्त उच्च मूल्यका बरामद सामग्रीको विश्वसनीय अभिलेखबिना अदालतमा मुद्दा प्रमाणित गर्न र निकायको नैतिक साख जोगाउन सकिँदैन ।',
      sections: [
        [
          '१. अविच्छिन्न भिडियो तौल, XRF परीक्षण र बहुपक्षीय मुचुल्का',
          '**प्याकेट खोल्दै निरन्तर भिडियो**: भन्सार, राजस्व अनुसन्धान, प्रहरी र आरोपीको रोहवरमा बहु-कोणीय सीसीटीभी अगाडि नै सुन गाल्ने/तौलिने, एक्सआरएफ शुद्धता जाँच्ने र नोटको सिरियल नम्बर मुचुल्कामा उतार्नुपर्छ ।',
          '**२४ घण्टाभित्र राष्ट्र बैंक भल्टमा दाखिला**: बरामद सुनचाँदी र मुद्रा सामान्य कार्यालयको दराजमा नराखी २४ घण्टाभित्रै सिलबन्दी गरी **नेपाल राष्ट्र बैंकको सुरक्षित भल्ट** मा बुझाउनुपर्छ ।',
        ],
        [
          '२. एकीकृत डिजिटल अभिलेख र सञ्चित कोष दाखिला',
          'मुद्दाको अन्तिम किनारा नलागुन्जेल प्रत्येक ग्रामको डिजिटल स्थिति एउटै पोर्टलमा ट्र्याक गरी जफतपछि सञ्चित कोषमा दाखिला गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'निरन्तर भिडियो प्रमाणसहितको तौल परीक्षण र २४-घण्टे राष्ट्र बैंक भल्ट दाखिलाले बरामद सम्पत्तिमा शंकाको सम्पूर्ण गुञ्जायस अन्त्य गर्छ ।',
    },
    rubric: [
      ['Executes joint video-recorded gold purity assaying and numbered tamper-proof vaulting', 'भिडियो अभिलेखसहित संयुक्त सुन शुद्धता परीक्षण र सिलबन्दी भल्ट भण्डारण गरेको'],
      ['Transfers seized foreign currency promptly to NRB escrow accounts with chain logs', 'जफत विदेशी मुद्रा चेन-अफ-कस्टडीसहित तत्काल राष्ट्र बैंक धरौटी खातामा पठाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4412',
    subject: 'Public Enterprise HR Governance',
    marks: 5,
    sourceTitle: 'Civil Service Principles, PSC Guidelines & SOE Service Bylaws',
    sourcePath: CSA_PDF,
    en: {
      title: 'Auditing Public Enterprise HR Promotion Committees (*Baduwa Samiti*) Against Procedural Bias',
      question:
        'State-Owned Enterprises (NEA, NOC, NTC, NAC, public banks) often suffer Supreme Court and PSC writs overturning internal staff promotions due to hidden subjective interview weightings and unverified experience calculations. Design a clean SOE Promotion SOP.',
      introduction:
        'Unfair internal promotions paralyze SOE morale with injunctions and reward political proximity over operational competence.',
      sections: [
        [
          '1. Transparent Objective Scoring & PSC Representative Oversight',
          '**Strict Algorithmic Seniority, Geography & *KaSaMu* Formulas**: Pre-publish clear arithmetic weights for seniority, remote-posting points, academic relevance, and multi-year *KaSaMu* averages before vacancies open—capping subjective interviews cleanly.',
          '**Mandatory PSC Observer & Conflict Recusal**: Require an independent Public Service Commission representative on all officer-level *Baduwa Samitis*, forcing written recusal of any member related to applicants.',
        ],
        [
          '2. Pre-Finalization 15-Day Score Disclosure & Objection Window',
          'Publish provisional score breakdowns internally for 15 days allowing administrative error corrections *prior* to issuing formal promotion letters.',
        ],
      ],
      conclusion:
        'PSC oversight, strict arithmetic formulas, and 15-day provisional score reviews protect SOE promotions from litigation and favoritism.',
    },
    ne: {
      title: 'सार्वजनिक संस्थानको कर्मचारी बढुवा समिति (Baduwa Samiti) को प्रक्रियागत पक्षपात रोक्ने लेखापरीक्षण विधि',
      question:
        'सार्वजनिक संस्थानहरूमा आन्तरिक बढुवा गर्दा अनुभव अंकको गलत गणना र अन्तर्वार्तामा मनपरी अंक दिँदा लोकसेवा आयोग र अदालतबाट नतिजा बदर हुने क्रम बढेको छ । निष्पक्ष संस्थान बढुवा कार्यविधि बनाउनुहोस् ।',
      introduction:
        'बढुवा प्रणाली विवादित हुँदा कर्मचारीको मनोबल खस्कन्छ र वर्षौँसम्म मुद्दा मामिलाले संस्थानको पदपूर्ति प्रक्रिया अवरुद्ध हुन्छ ।',
      sections: [
        [
          '१. वस्तुगत अंक सूत्र र लोकसेवा प्रतिनिधित्व',
          '**गणितीय स्पष्टता**: ज्येष्ठता, दुर्गम सेवा, शैक्षिक योग्यता र बहुवर्षीय कार्यसम्पादन मूल्याङ्कन (कासमु) को अंक सूत्र विज्ञापनअगावै सार्वजनिक गरी तजबिजी अन्तर्वार्ता भार न्यूनतम राख्नुपर्छ ।',
          '**लोकसेवा पर्यवेक्षक र स्वार्थ-द्वन्द्व अलग्याइ**: अधिकृत स्तरको बढुवा समितिमा लोकसेवा आयोगको प्रतिनिधिको अनिवार्य उपस्थिति र नातेदार उम्मेदवार भए सदस्य अलग बस्ने नियम कडाइ गर्नुपर्छ ।',
        ],
        [
          '२. अन्तिम नतिजाअघिको १५-दिने दाबी विरोध विन्डो',
          'नियुक्तिपत्र दिनुअगावै अस्थायी अंक विवरण १५ दिनका लागि आन्तरिक प्रकाशन गरी लिपिकीय त्रुटि सच्याउने मौका दिँदा अदालत जाने क्रम घट्छ ।',
        ],
      ],
      conclusion:
        'वस्तुगत गणितीय सूत्र, लोकसेवा पर्यवेक्षण र १५-दिने अस्थायी अंक प्रकाशनले सार्वजनिक संस्थानको बढुवालाई निष्पक्ष र विवादरहित बनाउँछ ।',
    },
    rubric: [
      ['Enforces objective Baduwa Samiti scoring with mandatory PSC observer presence', 'लोक सेवा पर्यवेक्षकको रोहवरमा वस्तुनिष्ठ बढुवा समिति अङ्कभार लागू गरेको'],
      ['Excludes ad-hoc favoritism by sealing ACR ratings prior to interview boards', 'अन्तर्वार्ताअघि नै कार्यसम्पादन मूल्याङ्कन अङ्क सिलबन्दी गरी पक्षपात रोकेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4413',
    subject: 'Inland Waterways & Border Safety',
    marks: 5,
    sourceTitle: 'Local Administration Act 2028 & River Transport Safety Norms',
    sourcePath: GEO_PDF,
    en: {
      title: 'Managing Cross-Border River Ferry & Boat Overloading Safety Inspections During Festivals',
      question:
        'During *Chhath*, *Makar Sankranti*, and monsoon ferry crossings on the Koshi, Narayani, Karnali, and Mahakali rivers, overloaded wooden boats lacking lifejackets capsize tragically. Design an enforceable river-ferry safety SOP.',
      introduction:
        'Simple capacity markings and mandatory lifejackets prevent recurring rural boat capsizes along Nepal’s major floodplains.',
      sections: [
        [
          '1. Licensed Hull Marking & Mandatory Lifejacket Parity',
          '**Color-Coded Freeboard Load-Lines**: Have Municipal Technicians inspect wooden/motorized ferries pre-monsoon and paint visible maximum passenger load-lines (*Plimsoll Line*) and passenger caps on every hull.',
          '**No-Lifejacket, No-Launch Enforcement**: Require licensed ferrymen to stock child- and adult-sized lifejackets matching hull capacity—barring boat departure until every rider fastens one.',
        ],
        [
          '2. Festival Police Ghat Marshals & Flood-Trigger Suspensions',
          'Deploy joint Police–APF Ghat Marshals during *Chhath/Mela* surges and enforce automatic ferry suspension whenever upstream DHM hydrology gauges breach monsoon danger red-lines.',
        ],
      ],
      conclusion:
        'Painted hull load-lines, universal lifejacket wear, and DHM danger-level boat bans prevent tragic river ferry capsizes.',
    },
    ne: {
      title: 'चाडपर्व र मनसुनमा नदी डुङ्गा तथा फेरीको अधिक भार (Overloading) नियन्त्रण र सुरक्षा निरीक्षण कार्यविधि',
      question:
        'कोशी, नारायणी, कर्णाली र महाकाली नदीमा छठ, माघे संक्रान्ति र वर्षायाममा लाइफज्याकेटबिना क्षमताभन्दा बढी यात्रु चढाउँदा डुङ्गा पल्टिएर मानवीय क्षति हुने गरेको छ । नदी यातायात सुरक्षा कार्यविधि बनाउनुहोस् ।',
      introduction:
        'सरल यात्रु सीमा रेखा र अनिवार्य लाइफज्याकेट नियमले नेपालका ठूला नदी किनारमा हुने दुःखद डुङ्गा दुर्घटना सहजै रोक्न सक्छ ।',
      sections: [
        [
          '१. डुङ्गामा क्षमता रेखा र शतप्रतिशत लाइफज्याकेट',
          '**अधिकतम भार रेखा (Load-Line) पेन्ट**: मनसुनपूर्व पालिका प्राविधिकले प्रत्येक डुङ्गाको अवस्था जाँची बाहिरी भागमा पानीको खतरा रेखा र अधिकतम यात्रु संख्या स्पष्ट रङले लेखिदिनुपर्छ ।',
          '**लाइफज्याकेटबिना डुङ्गा नचल्ने नियम**: बच्चा र वयस्क दुवैका लागि पर्याप्त लाइफज्याकेट नभएका तथा यात्रुले नलगाएका डुङ्गालाई घाटबाट खोल्न पूर्ण रोक लगाउनुपर्छ ।',
        ],
        [
          '२. मेला घाट सुरक्षा और बाढी स्तरमा स्वचालित रोक',
          'मेलाका बेला घाटमा प्रहरी/सशस्त्र खटाई र माथिल्लो तटीय जल तथा मौसम विज्ञान विभागको बाढी चेतावनी स्तर नाघ्नासाथ डुङ्गा सञ्चालन तत्काल बन्द गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'डुङ्गा क्षमता रेखा, अनिवार्य लाइफज्याकेट र बाढी-सूचनामा आधारित बन्द नियमले नदी घाटको यात्रालाई सुरक्षित बनाउँछ ।',
    },
    rubric: [
      ['Enforces painted Plimsoll load-lines, one-passenger-one-lifejacket, and jetty marshals', 'डुङ्गामा भार-रेखा, प्रत्येक यात्रुलाई लाइफज्याकेट र घाटमा सुरक्षा खटाएको'],
      ['Halts crossings immediately during high river discharge or foggy low visibility', 'उच्च बहाव र कुहिरोमा डुङ्गा सञ्चालन तत्काल रोक्ने अधिकार र समन्वय राखेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4414',
    subject: 'Municipal Innovation & Clean Tech',
    marks: 5,
    sourceTitle: 'LGOA 2074 & Urban Clean Mobility / Waste-to-Energy Policy',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Designing Municipal Regulatory Sandboxes for Waste-to-Energy & E-Mobility Pilots',
      question:
        'Innovators offering electric three-wheelers, decentralized organic bio-methanation plants, or smart EV battery-swapping stations stall for years because rigid old municipal bylaws lack categories for emerging clean technologies. Design a Municipal Regulatory Sandbox SOP.',
      introduction:
        'Time-bound regulatory sandboxes enable municipalities to test clean innovations safely under strict performance monitoring before permanent bylaw reform.',
      sections: [
        [
          '1. Bounded Pilot Charter & Safety Guardrails',
          '**12–18 Month Time-Bound Exemption Window**: Permit Municipal Executives to approve vetted clean-tech pilots (e.g., 20 EV battery-swap kiosks or ward anaerobic digesters) within bounded wards while preserving strict electrical, fire, and environmental safeguards.',
          '**Zero Unfair Monopoly**: Award sandbox access via open competitive Expression of Interest (EoI) notices with clear open-API telemetry sharing.',
        ],
        [
          '2. Objective Graduation Gate Into Permanent Bylaws',
          'Evaluate sandbox pilots at Month 12 on citizen safety, emissions saved, and unit cost—either codifying permanent municipal standards or sunsetting failed pilots cleanly.',
        ],
      ],
      conclusion:
        'Open-EoI 18-month sandboxes allow cities to embrace e-mobility and waste-to-energy safely without compromising regulatory safety.',
    },
    ne: {
      title: 'फोहोरबाट ऊर्जा र विद्युतीय यातायात पाइलटका लागि नगरपालिकास्तरीय ‘नियामक स्यान्डबक्स’ (Regulatory Sandbox) ढाँचा',
      question:
        'ब्याट्री स्वापिङ स्टेसन, साना बायोग्यास प्लान्ट वा नयाँ विद्युतीय सवारी प्रविधि सुरु गर्न खोज्दा पुराना स्थानीय कार्यविधिमा वर्ग नै नभएको कारण वर्षौँ फाइल अड्किने समस्या छ । सुरक्षित नियामक स्यान्डबक्स कार्यविधि बनाउनुहोस् ।',
      introduction:
        'समय-सीमित र कडा सुरक्षा घेराभित्रको परीक्षण अनुमति (Sandbox) ले स्थानीय सरकारलाई जोखिम नबढाई स्वच्छ प्रविधि भित्र्याउन मद्दत गर्छ ।',
      sections: [
        [
          '१. सीमित अवधिको परीक्षण क्षेत्र र सुरक्षा मापदण्ड',
          '**१२ देखि १८ महिने परीक्षण इजाजत**: कार्यपालिकाले खुला आशयपत्र (EoI) बाट छनोट भएका स्वच्छ प्रविधि पाइलटलाई विद्युतीय तथा अग्नि सुरक्षा मापदण्ड यथावत् राखी सीमित वडामा परीक्षण अनुमति दिनुपर्छ ।',
          '**एकाधिकार निषेध र तथ्याङ्क साझेदारी**: परीक्षण अवधिको ऊर्जा बचत र सुरक्षा तथ्याङ्क पालिकासँग खुला रूपमा साझा गर्ने सर्त राख्नुपर्छ ।',
        ],
        [
          '२. १२औँ महिनाको वस्तुगत मूल्याङ्कन र स्थायी नियमावली',
          'एक वर्षको नतिजा सफल देखिए नगर सभाबाट स्थायी मापदण्ड बनाई विस्तार गर्ने र असफल भए परीक्षण स्वतः अन्त्य हुने व्यवस्था गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'खुला प्रतिस्पर्धा र सुरक्षा सर्तसहितको १८-महिने स्यान्डबक्सले सहरमा स्वच्छ ऊर्जा र हरित यातायात नवप्रवर्तनलाई गति दिन्छ ।',
    },
    rubric: [
      ['Designs bounded municipal regulatory sandboxes with clear exit/sunset clauses', 'स्पष्ट समयावधि र परीक्षण सीमासहितको स्थानीय नियामकीय स्यान्डबक्स ढाँचा बनाएको'],
      ['Protects consumer safety and tariff transparency during e-mobility/waste-energy pilots', 'ई-मोबिलिटी र फोहोर-ऊर्जा परीक्षणमा उपभोक्ता सुरक्षा र पारदर्शी शुल्क कायम राखेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4415',
    subject: 'Administrative Leadership & Change Management',
    marks: 10,
    sourceTitle: 'Good Governance Act 2064 & Public Sector Change Management',
    sourcePath: SO_PDF,
    en: {
      title: 'Leading Cross-Departmental Administrative Reform Task Forces Under Political Gridlock & Change Fatigue',
      question:
        'Senior section officers and joint secretaries tasked with unifying fragmented portals (SuTRA/LMBIS/e-GP), digitizing paper *Tippani*, or rationalizing overlapping offices face fierce turf protection, staff change fatigue, and coalition turnover. Outline a durable reform leadership playbook.',
      introduction:
        'Technical reform plans routinely fail not from bad software or statutes, but from unaddressed bureaucratic incentives and fractured leadership.',
      sections: [
        [
          '1. Building Durable Cross-Silo Coalitions & Quick Wins',
          '**De-Politicized Citizen-Pain Framing**: Anchor reforms explicitly to shared non-partisan pain points—eliminating contractor queues, pension delays, or flood relief lags—so shifting coalition ministers retain ownership.',
          '**90-Day Frontline Burden-Relief Wins**: Deliver tangible relief to reluctant clerks early (e.g., ending duplicate manual ledger entry via automated CGAS–e-TDS sync) to flip frontline skeptics into reform champions.',
        ],
        [
          '2. Institutionalizing Reforms Beyond Individual Tenure',
          'Lock new workflows into **Mandatory Digital Gates, Gazette Rules & Training Curricula (NASC)** rather than fragile personal directives (*Paripatras*)—co-creating KPIs with middle-management section officers who sustain continuity across cabinet reshuffles.',
        ],
      ],
      conclusion:
        'Early clerk-burden wins, non-partisan citizen framing, and software/Gazette locking insulate vital governance reforms from political churn.',
    },
    ne: {
      title: 'राजनीतिक अस्थिरता र कर्मचारीको ‘परिवर्तन थकान’ बीच अन्तर-विभागीय प्रशासनिक सुधार कार्यदलको नेतृत्व कला',
      question:
        'कागजी टिप्पणीलाई डिजिटल बनाउने, प्रणालीहरू एकीकृत गर्ने वा दोहोरिएका संरचना घटाउने प्रशासनिक सुधारमा विभागहरूको क्षेत्राधिकार मोह, कर्मचारीको असहयोग र छिटोछिटो नेतृत्व परिवर्तनले अवरोध आउने गर्छ । दिगो सुधार नेतृत्व रणनीति प्रस्तुत गर्नुहोस् ।',
      introduction:
        'राम्रा कानुनी र प्रविधिगत योजनासमेत सरोकारवालाको प्रोत्साहन र संस्थागत स्वामित्व नमिलाउँदा कागजमै सीमित हुने गर्छन् ।',
      sections: [
        [
          '१. गैर-दलीय नागरिक लाभ र ९०-दिने ‘द्रुत जित’ (Quick Wins)',
          '**साझा नागरिक पीडामा केन्द्रित संवाद**: सुधारलाई दलगत होइन, पेन्सन ढिलाइ वा कर चुक्ताको लाइन हटाउने साझा नागरिक हितसँग जोड्दा मन्त्री वा नेतृत्व फेरिए पनि निरन्तरता पाउँछ ।',
          '**अग्रपङ्क्ति कर्मचारीको कार्यबोझ घटाउने सुरुवात**: दोहोरो लेजर चढाउने झन्झट हटाउने स्वचालित प्रविधि सुरुमै दिँदा तल्लो तहका कर्मचारी सुधारका समर्थक बन्छन् ।',
        ],
        [
          '२. व्यक्तिमा होइन, प्रणाली र नियममा सुधार संस्थागत गर्ने',
          'मौखिक वा व्यक्तिगत परिपत्रको सट्टा **राजपत्रित नियम, सफ्टवेयर लक र तालिम पाठ्यक्रम (NASC)** मा सुधार बाँधिदिँदा नेतृत्व सरुवा भएपछि पनि प्रक्रिया उल्टिँदैन ।',
        ],
      ],
      conclusion:
        'कर्मचारीको दैनिक बोझ घटाउने द्रुत नतिजा र सफ्टवेयर–नियममा बाँधिएको संस्थागत सुधारले राजनीतिक उतारचढावबीच पनि प्रशासनिक रूपान्तरण टिकाउँछ ।',
    },
    rubric: [
      ['Sequences quick-win front-office fixes alongside co-designed SOP simplification', 'कर्मचारी र सेवाग्राहीसँग सह-निर्माण गरी शीघ्र देखिने सेवा सुधारबाट विश्वास जितेको'],
      ['Replaces decree-driven fatigue with peer champions and measurable monthly KPI wins', 'थोपर्ने आदेशको सट्टा आन्तरिक सुधार दूत र मासिक उपलब्धि मापन प्रयोग गरेको'],
    ],
  }),
];
