import { p4Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const GG_PDF = '/materials/good-governance-act-2064.pdf';
const CSA_PDF = '/materials/civil-service-act-2049.pdf';
const LGOA_PDF = '/materials/local-government-operation-act-2074.pdf';
const FISCAL_PDF = '/materials/public-procurement-fiscal-act.pdf';
const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';
const CORR_PDF = '/materials/corruption-prevention-act-2059.pdf';

export const PAPER_4_BATCH_D_QUESTIONS: WrittenQuestion[] = [
  p4Q({
    id: 'PSC-WR-4082',
    subject: 'Service Delivery SLAs',
    marks: 5,
    sourceTitle: 'Good Governance Act 2064 & Citizen Service Standards',
    sourcePath: GG_PDF,
    en: {
      title: 'Operationalizing Time-Bound Service Level Agreements (SLAs) at Frontline Desks',
      question:
        'Why do citizens still face unpredictable multi-day delays at Transport, Land Revenue, and Ward counters despite official guidelines? Explain how to design measurable, desk-level Service Level Agreements (SLAs) and monitor them daily.',
      introduction:
        'Unmeasured service duration invites arbitrary back-door prioritization; time-stamped SLAs turn vague promises into verifiable desk accountability.',
      sections: [
        [
          '1. Designing Realistic, Measurable Frontline SLAs',
          'Break end-to-end services into micro-stages (e.g., Document Intake ≤10 mins, Verification ≤30 mins, Sign-off ≤2 hrs, Dispatch ≤15 mins), calibrating realistic peak vs normal times instead of unachievable slogans, and pre-publishing exceptions transparently.',
        ],
        [
          '2. Live Monitoring & Escalation Triggers',
          'Embed automated clock timers inside e-office/counter software that turn Amber at 75% elapsed SLA and Auto-Escalate Red alerts to the Office Chief; publish weekly average turn-around dashboards publicly to spark healthy inter-desk competition.',
        ],
      ],
      conclusion:
        'Micro-stage SLA clocks and automated red-alert escalation squeeze slack out of routine citizen services.',
    },
    ne: {
      title: 'सेवा प्रवाहमा समयबद्ध सेवा स्तर सम्झौता (SLA) र काउन्टर जवाफदेहिता',
      question:
        'यातायात, मालपोत र वडा कार्यालयमा एउटै कामका लागि नागरिकले अनिश्चित दिनसम्म कुर्नुपर्ने अवस्था छ । डेस्क–तहमै मापनयोग्य सेवा स्तर सम्झौता (SLA) निर्माण र अनुगमन गर्ने उपाय लेख्नुहोस् ।',
      introduction:
        'समयको स्पष्ट मापन नहुँदा इमानदार सेवाग्राही लाइनमा अल्झिने र पछाडिको ढोकाबाट फाइल अगाडि सर्ने विकृति मौलाउँछ ।',
      sections: [
        [
          '१. व्यवहारिक र चरणबद्ध SLA निर्धारण',
          'सेवालाई सूक्ष्म चरणमा बाँडी (जस्तै: दर्ता १० मिनेट, रुजु ३० मिनेट, स्वीकृति २ घण्टा, वितरण १५ मिनेट) सामान्य र भीडभाडको समयलाई यथार्थपरक समयसीमा तोकी स्पष्ट अपवादहरूसहित सार्वजनिक गरिनुपर्दछ ।',
        ],
        [
          '२. डिजिटल घडी ट्र्याकिङ र स्वचालित चेतावनी (Escalation)',
          'काउन्टर प्रणालीमै टाइमर राखी ७५% समय बित्दा पहेँलो र सीमा नाघ्नासाथ कार्यालय प्रमुखको ड्यासबोर्डमा रातो अलर्ट जाने व्यवस्था गर्ने तथा साप्ताहिक औसत सेवा समय सार्वजनिक गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सूक्ष्म समय–सीमा र स्वचालित रातो अलर्टले सरकारी काउन्टरमा फाइल अड्काउने प्रवृत्ति अन्त्य गर्दछ ।',
    },
    rubric: [
      ['Decomposed end-to-end services into realistic micro-stage time budgets.', 'सेवालाई सूक्ष्म चरणमा बाँडी यथार्थपरक समयसीमा तोकिएको ।'],
      ['Proposed automated amber/red SLA escalation clocks and public turn-around dashboards.', 'स्वचालित रातो अलर्ट र साप्ताहिक ड्यासबोर्ड अनुगमन उपाय समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4083',
    subject: 'Process Redesign & One-Stop Desks',
    marks: 10,
    sourceTitle: 'Good Governance Act 2064 (Sec. 19) & One-Stop Service Reform Models',
    sourcePath: GG_PDF,
    en: {
      title: 'Building True One-Stop Service Centers (*Ekadwar Sewa Kendra*) Instead of "Multi-Window Waiting"',
      question:
        'Many Nepalese offices rename a corridor "One-Stop Service Center" while forcing citizens to carry paper files across seven rooms for stamps, bank deposits, and signatures. Design an authentic back-office integrated *Ekadwar* workflow.',
      introduction:
        'True One-Stop service means the **file** travels electronically behind the counter while the **citizen** waits peacefully at one reception desk.',
      sections: [
        [
          '1. Core Architectural Shifts Required for Authentic *Ekadwar*',
          'Separate Front-Office (single intake/QR payment/output window) cleanly from Back-Office (verification, survey, accounts, sign-off); eliminate physical file-carrying by citizens entirely; integrate POS/ConnectIPS/QR fee payment directly at intake (ending external bank queues); and empower trained generalist Intake Officers to validate completeness upfront.',
        ],
        [
          '2. Inter-Agency Data Exchange & Back-End Automation',
          'Connect *Ekadwar* desks via secure APIs to National ID (NID), citizenship, *Malpot* LRIMS, and tax PAN databases so citizens stop notarizing documents already held by the state—backed by strong delegation of signing authority (*Adhikar Pratyayojan*) down to Unit Chiefs for routine clearances.',
        ],
      ],
      conclusion:
        'Separating front intake from integrated digital back-offices turns *Ekadwar* from signage into genuine one-visit convenience.',
    },
    ne: {
      title: 'साँचो एकद्वार सेवा केन्द्र (Ekadwar) को कार्यप्रवाह पुनर्संरचना: ‘फाइल घुमाउने’ प्रथाको अन्त्य',
      question:
        'कतिपय कार्यालयमा ‘एकद्वार सेवा’ बोर्ड राखे पनि नागरिक आफैँले फाइल बोकेर सातवटा कोठा, बैङ्क र छापका लागि भौँतारिनुपर्दछ । वास्तविक एकद्वार प्रणाली (Back-office Integration) को नमुना कार्यप्रवाह लेख्नुहोस् ।',
      introduction:
        'साँचो एकद्वार प्रणालीमा नागरिक एकै डेस्कमा बस्दछ र पृष्ठभूमिमा कागजात वा डिजिटल फाइल कर्मचारी र प्रणालीबीच घुम्दछ ।',
      sections: [
        [
          '१. अग्र–कार्यालय (Front-Office) र पृष्ठ–कार्यालय (Back-Office) पृथकीकरण',
          'नागरिकले एउटै काउन्टरमा आवेदन र ConnectIPS/QR बाट राजस्व तिरेपछि रसिद लिई प्रतीक्षा कक्षमा बस्ने; पृष्ठ–भागमा रुजु, प्राविधिक जाँच र स्वीकृति डिजिटल रूपमा पूरा भई सोही काउन्टरबाट प्रमाणपत्र वितरण गरिनुपर्दछ—नागरिकलाई हातमा फाइल बोकाउन पूर्ण निषेध गरिनुपर्दछ ।',
        ],
        [
          '२. अन्तर–निकाय डेटा विनिमय र अधिकार प्रत्यायोजन',
          'NID, मालपोत, नागरिकता र PAN डेटाबेसबीच सुरक्षित API जोडी प्रमाणपत्र प्रतिलिपि बोक्ने झन्झट हटाउने तथा नियमित स्वीकृतिको अधिकार शाखा/एकाइ प्रमुखमा प्रत्यायोजन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'डिजिटल ब्याक–अफिस एकीकरण, काउन्टरमै डिजिटल राजस्व र अधिकार प्रत्यायोजनले एकद्वार सेवालाई सार्थक बनाउँछ ।',
    },
    rubric: [
      ['Separated Front-Office intake/QR payment/delivery from Back-Office digital processing.', 'अग्र र पृष्ठ कार्यालय अलग गरी नागरिकले फाइल बोक्ने प्रथा अन्त्य गर्ने ढाँचा दिइएको ।'],
      ['Included NID/PAN API data reuse and routine signing-authority delegation.', 'NID/PAN डेटा आबद्धता र नियमित अधिकार प्रत्यायोजन समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4084',
    subject: 'Outreach & Rural Service Delivery',
    marks: 5,
    sourceTitle: 'Local Administration Act 2028 & LGOA 2074 Service Equity Rules',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Organizing Cost-Effective Mobile Governance Camps (*Ekikrit Ghumti Sewa*) in Remote Wards',
      question:
        'Citizens in remote Himalayan and Karnali villages spend days trekking and Rs 5,000+ in travel costs to obtain citizenship cards, NIDs, disability IDs, or agricultural subsidies at district/municipal centers. Explain how to run impactful *Ghumti Sewa* camps.',
      introduction:
        'Bringing state services to remote doorsteps realizes constitutional equality—provided camps are well-publicized, technically equipped, and followed up.',
      sections: [
        [
          '1. Pre-Camp Targeting & Technical Readiness',
          'Coordinate Ward Chairs, FCHVs, and school teachers 15 days ahead to pre-screen eligible senior citizens, persons with disabilities, and youth turning 16; pack portable biometric NID kits, offline-sync printers, solar power banks, and integrated CDO–Palika–Health–Veterinary teams so one trip solves multiple needs.',
        ],
        [
          '2. Ensuring Legal Integrity & Post-Camp Follow-Up',
          'Maintain strict statutory verification standards (never shortcuts in citizenship field *Sarjamin*), capture digital photos/biometrics cleanly on site, and guarantee delivery of printed smart cards back through Ward Secretaries within a fixed 21-day window.',
        ],
      ],
      conclusion:
        'Pre-screened multi-agency *Ghumti Sewa* camps cut citizen travel poverty while upholding full legal verification.',
    },
    ne: {
      title: 'दुर्गम क्षेत्रमा प्रभावकारी एकीकृत घुम्ती सेवा शिविर (Ghumti Sewa) व्यवस्थापन',
      question:
        'दुर्गम हिमाली र ग्रामीण भेगका नागरिकले नागरिकता, राष्ट्रिय परिचयपत्र वा अपाङ्गता परिचयपत्रका लागि हजारौँ खर्च र दिनौँ पैदल हिँड्नुपर्दछ । प्रभावकारी एकीकृत घुम्ती सेवा सञ्चालनको कार्ययोजना लेख्नुहोस् ।',
      introduction:
        'सेवाग्राहीको दैलोमै राज्य पुर्‍याउने घुम्ती सेवाले समावेशी सुशासन स्थापित गर्दछ, तर पूर्वतयारी कमजोर भए शिविर देखावटी मात्र बन्दछ ।',
      sections: [
        [
          '१. पूर्व–तयारी, लक्षित छनोट र बहु–सेवा प्याकेज',
          '१५ दिनअगावै वडाध्यक्ष र स्वास्थ्य स्वयंसेविकामार्फत लक्षित ज्येष्ठ नागरिक, अपाङ्गता भएका र १६ वर्ष पुगेका युवाको सूची तयार गर्ने; पोर्टेबल बायोमेट्रिक NID किट, सोलार ब्याकअप र जिल्ला प्रशासन–पालिका–स्वास्थ्य–कृषि टोली एकैसाथ परिचालन गरिनुपर्दछ ।',
        ],
        [
          '२. कानुनी शुद्धता र शिविरपछिको कार्ड वितरण दायित्व',
          'नागरिकता सर्जमिनजस्ता कानुनी जाँचमा सम्झौता नगरी स्थलगत रुजु पूरा गर्ने र पछि छापिने कार्डहरू २१ दिनभित्र वडा सचिवमार्फत घरदैलोमै पुर्‍याउने लिखित समयतालिका सुनिश्चित गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'पूर्व–सूचीकरण, बहु–निकाय सहकार्य र शिविरपछिको वितरण ग्यारेन्टीले घुम्ती सेवालाई परिणाममुखी बनाउँछ ।',
    },
    rubric: [
      ['Planned 15-day pre-screening, multi-agency bundling, and off-grid biometric/solar kits.', '१५ दिनअघिको पूर्व–सूचीकरण, बहु–निकाय टोली र पोर्टेबल बायोमेट्रिक तयारी लेखिएको ।'],
      ['Preserved legal Sarjamin rigor plus fixed 21-day card delivery follow-up.', 'कानुनी सर्जमिन शुद्धता र २१ दिने कार्ड वितरण दायित्व समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4085',
    subject: 'E-Office & Digital Signatures',
    marks: 5,
    sourceTitle: 'Electronic Transactions Act 2063 & DoIT GIOMS Standards',
    sourcePath: GG_PDF,
    en: {
      title: 'Transitioning to Paperless E-Office (GIOMS) & Legally Valid Digital Signatures',
      question:
        'Many Nepalese ministries still print emails, attach wet signatures to paper *Tippanis*, and scan them back into computers—"digitizing paper clutter" instead of running genuine E-Office workflows. How should Government Integrated Office Management System (GIOMS) be institutionalized?',
      introduction:
        'True E-Office eliminates physical file transit times, creates tamper-evident audit trails, and anchors decisions in cryptographic PKI signatures.',
      sections: [
        [
          '1. Replacing Wet-Ink Habits With PKI Digital Signatures',
          'Under Electronic Transactions Act 2063, Digital Signatures issued by licensed Certifying Authorities (CAs) carry full statutory equivalence to wet ink; agencies must mandate Digital Tokens for all Section Officers and above inside GIOMS so *Darta–Chalani*, *Tippani*, and approvals never touch printer paper.',
        ],
        [
          '2. Operational Discipline & Hybrid Transition Guardrails',
          'Enforce zero dual-channel filing (ending parallel "paper shadow files"), deploy immutable version logs showing who delayed a file and for how many hours, train senior executives hands-on, and back up servers safely at GIDC.',
        ],
      ],
      conclusion:
        'Retiring parallel paper files alongside mandatory PKI signatures unlocks fast, transparent, audit-ready E-Office governance.',
    },
    ne: {
      title: 'कागजरहित ई–अफिस (GIOMS) र डिजिटल हस्ताक्षरको संस्थागत कार्यान्वयन',
      question:
        'कतिपय कार्यालयमा इमेल प्रिन्ट गरी हातले सही गरेर पुनः स्क्यान गर्ने ‘कागजी डिजिटलाइजेशन’ चलिरहेको छ । विद्युतीय कारोबार ऐन २०६३ अनुसार वैध डिजिटल हस्ताक्षर र वास्तविक ई–अफिस (GIOMS) लागु गर्ने उपाय लेख्नुहोस् ।',
      introduction:
        'कम्प्युटरमा टिप्पणी टाइप गरेर पुनः कागजमै फाइल दौडाउने अभ्यासले समय र मसलन्द दुवै दोब्बर खर्च गराउँछ ।',
      sections: [
        [
          '१. डिजिटल हस्ताक्षर (PKI) र कागज–विहीन स्वीकृति',
          'विद्युतीय कारोबार ऐन २०६३ बमोजिम प्रमाणित निकायबाट प्राप्त डिजिटल हस्ताक्षर कानुनी रूपमा हस्तलिखित सहीसरह मान्य हुने भएकाले शाखा अधिकृतदेखि सचिवसम्म GIOMS भित्रै डिजिटल टोकनबाट दर्ता–चलानी, टिप्पणी र स्वीकृति अनिवार्य गरिनुपर्दछ ।',
        ],
        [
          '२. समानान्तर कागजी फाइल अन्त्य र समय–लग पारदर्शिता',
          'एकै विषयको समानान्तर ‘छाया कागजी फाइल’ बन्द गर्ने, कुन टेबलमा फाइल कति घण्टा अड्कियो भन्ने अपरिवर्तनीय डिजिटल लग (Audit Trail) हेर्ने, उच्च अधिकारीलाई व्यावहारिक तालिम दिने र GIDC मा सुरक्षित ब्याकअप राखिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'समानान्तर कागजी फाइल खारेजी र अनिवार्य डिजिटल टोकनले ई–अफिसलाई छरितो र जवाफदेही बनाउँछ ।',
    },
    rubric: [
      ['Cited Electronic Transactions Act 2063 PKI equivalence and GIOMS token workflows.', 'विद्युतीय कारोबार ऐन २०६३ को डिजिटल हस्ताक्षर मान्यता र GIOMS प्रवाह स्पष्ट गरिएको ।'],
      ['Targeted elimination of parallel paper shadow files and immutable dwell-time audit logs.', 'समानान्तर कागजी फाइल अन्त्य र फाइल अड्किएको समय–लग अनुगमन समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4086',
    subject: 'Queue & Crowd Management',
    marks: 5,
    sourceTitle: 'Passport, DoTM & Malpot Service Modernization Guidelines',
    sourcePath: GG_PDF,
    en: {
      title: 'Eliminating Overnight Lines: Smart Appointment Scheduling & Token Discipline at High-Volume Offices',
      question:
        'Overnight queues outside Passport, Driving License, Foreign Employment, and *Malpot* offices humiliate citizens and fuel middleman exploitation. Design a modern appointment, token, and flow-control system.',
      introduction:
        'Chaos at the counter is a predictable queuing-theory failure—solvable by online slot pacing, pre-validation, and strict first-in-first-out token displays.',
      sections: [
        [
          '1. Demand Smoothing & Digital Pre-Appointment Slots',
          'Replace open-gate dawn rushes with capacity-calibrated online time slots (e.g., 15-minute windows via SMS/QR confirmation), pre-verify basic documents online BEFORE granting biometric appointments so incomplete applicants do not clog counters, and split express/senior/disability lanes cleanly.',
        ],
        [
          '2. Tamper-Proof FIFO Tokens & Decentralized Intake',
          'Run centralized wall-mounted audio-visual Token Queues (preventing desk staff from pulling friends out of sequence), display live wait-time status online, and offload routine form capture and biometric collection to municipal/ward satellites.',
        ],
      ],
      conclusion:
        'Pre-verified online time slots, strict FIFO audio tokens, and ward-level intake eliminate humiliating dawn queues permanently.',
    },
    ne: {
      title: 'राहदानी, लाइसेन्स र मालपोतजस्ता भीडभाडयुक्त कार्यालयमा स्मार्ट टोकन र लाइन व्यवस्थापन',
      question:
        'राहदानी, यातायात र मालपोत कार्यालयमा रातिदेखि लाइन बस्नुपर्ने बाध्यताले नागरिकलाई सास्ती र बिचौलियालाई अवसर दिएको छ । आधुनिक अनलाइन अपोइन्टमेन्ट र टोकन व्यवस्थापन प्रणालीको खाका प्रस्तुत गर्नुहोस् ।',
      introduction:
        'काउन्टरको भीडभाड सेवाको चापभन्दा पनि अव्यवस्थित समय–वितरण र पूर्व–रुजु अभावको नतिजा हो ।',
      sections: [
        [
          '१. अनलाइन स्लट वितरण र कागजात पूर्व–प्रमाणीकरण',
          'सबैलाई बिहानै बोलाउने प्रथा हटाई काउन्टर क्षमताअनुसार १५/३० मिनेटका अनलाइन टाइम–स्लट र SMS/QR पुष्टिकरण दिने, बायोमेट्रिक मिति दिनुअगावै अनलाइनबाटै कागजात पूर्णता जाँच्ने र ज्येष्ठ–अशक्तका लागि छुट्टै लेन राखिनुपर्दछ ।',
        ],
        [
          '२. निष्पक्ष FIFO डिजिटल टोकन र सेवा विकेन्द्रीकरण',
          'आफन्त वा बिचौलियाका फाइल अगाडि तान्न नमिल्ने गरी डिजिटल स्क्रिन र अडियोसहितको कडा क्रमिक (FIFO) टोकन प्रणाली चलाउने तथा फारम र बायोमेट्रिक सङ्कलन वडा/स्थानीय तहसम्म विस्तार गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'अनलाइन पूर्व–जाँचसहितको टाइम–स्लट र क्रमिक टोकनले रातिदेखिको लाइन र बिचौलिया शोषण अन्त्य गर्दछ ।',
    },
    rubric: [
      ['Designed capacity-paced online time slots plus pre-appointment document validation.', 'क्षमता–आधारित अनलाइन टाइम–स्लट र पूर्व–कागजात जाँच प्रणाली प्रस्ताव गरिएको ।'],
      ['Enforced tamper-proof FIFO audio-visual tokens and ward-level decentralization.', 'क्रमिक FIFO डिजिटल टोकन र स्थानीय विकेन्द्रीकरण उपाय समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4087',
    subject: 'Office Layout & Citizen Ergonomics',
    marks: 5,
    sourceTitle: 'Good Governance Service Standards & Modern Office Ergonomics',
    sourcePath: GG_PDF,
    en: {
      title: 'Citizen-Centric Office Layout, Ergonomics & Active Helpdesks (*Sahayata Kaksha*)',
      question:
        'Cramped corridors, hidden officers behind opaque curtains, and silent unstaffed "Helpdesks" alienate ordinary citizens entering government buildings. Explain how thoughtful physical layout and active *Sahayata Kakshas* improve efficiency and dignity.',
      introduction:
        'The physical design of an office communicates immediately whether the bureaucracy exists to serve citizens or intimidate them.',
      sections: [
        [
          '1. Functional Zoning & Ergonomic Standards',
          'Locate high-traffic citizen reception, *Sahayata Kaksha*, bank/QR kiosk, and shaded waiting seating with clean drinking water, gender/disability toilets, and nursing space on the ground floor; arrange back-office desks by workflow sequence (reducing walking loops); and replace closed wooden barriers with transparent glass counters and ergonomic seating.',
        ],
        [
          '2. Turning Helpdesks Into Active Problem-Solvers',
          'Staff the *Sahayata Kaksha* with polite, knowledgeable bilingual personnel (never temporary messengers), equip desks with pre-filled sample forms and fee posters, and actively assist non-literate or elderly citizens fill forms free—starving outdoor form-writers (*Lekhandas*) of predatory fees.',
        ],
      ],
      conclusion:
        'Ground-floor transparent layouts paired with actively staffed *Sahayata Kakshas* restore public warmth and speed workflow.',
    },
    ne: {
      title: 'सेवामैत्री कार्यालय लेआउट, एर्गोनोमिक्स र सक्रिय सहायता कक्ष (Helpdesk) व्यवस्थापन',
      question:
        'साँघुरा कोठा, पर्दाले छोपिएका अधिकारी र निष्क्रिय सहायता कक्षले नागरिकलाई सरकारी कार्यालय प्रवेशमै त्रसित बनाउँछन् । आधुनिक कार्यालय लेआउट र सक्रिय सहायता कक्षको महत्त्व र मापदण्ड लेख्नुहोस् ।',
      introduction:
        'कार्यालयको भौतिक संरचना र बस्ने व्यवस्थाले नै कर्मचारीको कार्यक्षमता र नागरिकप्रतिको सम्मानको स्तर झल्काउँछ ।',
      sections: [
        [
          '१. सेवामैत्री भुईँतले जोनिङ र कार्यस्थल एर्गोनोमिक्स',
          'भीड हुने दर्ता, सहायता कक्ष, भुक्तानी काउन्टर, स्वच्छ पिउने पानी, स्तनपान कक्ष र अपाङ्गमैत्री शौचालयसहितको प्रतीक्षालय भुईँतल्लामै राख्ने; कामको क्रमअनुसार टेबुल सजाई खुला पारदर्शी सिसा र स्वास्थ्यमैत्री कुर्सी–प्रकाश व्यवस्था गरिनुपर्दछ ।',
        ],
        [
          '२. निपुण जनशक्तिसहितको सक्रिय सहायता कक्ष',
          'सहायता कक्षमा कार्यालय सहयोगी होइन दक्ष, विनम्र र बहुभाषी कर्मचारी खटाई निःशुल्क नमुना फारम र निरक्षर/ज्येष्ठ नागरिकलाई फारम भर्न मद्दत गर्ने व्यवस्था गरी बाहिरका लेखनदासको शोषण रोकिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'पारदर्शी भुईँतले लेआउट र सक्रिय सहायता कक्षले सेवाको गति र नागरिक आत्मसम्मान दुवै बढाउँछ ।',
    },
    rubric: [
      ['Mapped ground-floor citizen zoning, workflow-aligned open desks, water/toilets/nursing room.', 'भुईँतले सेवा जोनिङ, खुला कार्यप्रवाह टेबुल र आधारभूत सुविधा समेटिएको ।'],
      ['Specified trained active Helpdesk staff offering free form assistance over Lekhandas.', 'दक्ष सहायता कक्ष कर्मचारी र निःशुल्क फारम सहयोग उपाय लेखिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4088',
    subject: 'Store & Inventory Science',
    marks: 5,
    sourceTitle: 'Public Procurement Rules 2064 (Store Chapter) & PAMS Standards',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Scientific Government Store Management: FIFO, ABC Analysis, Reorder Levels & *Jinsi Khata*',
      question:
        'Hospital warehouses often discard expired medicines while facing sudden shortages of routine consumables due to ad-hoc storekeeping. Explain how FIFO/FEFO, ABC prioritization, Reorder Levels, and digital *Jinsi Khata* prevent waste and stockouts.',
      introduction:
        'Store management is active financial stewardship—not locking donated or purchased cartons inside a dusty basement room.',
      sections: [
        [
          '1. Applying Core Inventory Control Techniques',
          'Use **FIFO / FEFO** (First-Expired, First-Out) strictly for medicines, vaccines, toner, and chemicals; apply **ABC Analysis** (tight security and frequent cycle-counts for high-value Class-A assets vs streamlined bulk checks for Class-C clips/paper); and calibrate **Minimum, Reorder & Maximum Stock Levels** mathematically using average monthly burn plus procurement lead time.',
        ],
        [
          '2. Digital *Jinsi Khata* Integration in PAMS',
          'Log every *Dakhila*, *Kharcha/Nikasi*, and employee personal-custody ledger (*Jinsi Kitab*) inside FCGO’s PAMS rather than paper books—triggering automatic low-stock procurement alerts and zero-gap annual physical verification.',
        ],
      ],
      conclusion:
        'FEFO rotation, ABC prioritization, mathematical Reorder Levels, and PAMS tracking eliminate both expired dumps and emergency stockouts.',
    },
    ne: {
      title: 'वैज्ञानिक सरकारी भण्डार व्यवस्थापन: FIFO/FEFO, ABC विश्लेषण, पुनःआदेश तह र जिन्सी खाता',
      question:
        'सरकारी अस्पताल र कार्यालयका स्टोरमा एकातिर औषधि म्याद गुज्रेर फालिने र अर्कोतिर अत्यावश्यक सामग्री अभाव हुने विरोधाभास देखिन्छ । वैज्ञानिक भण्डारण विधि र PAMS जिन्सी प्रणालीको उपयोग लेख्नुहोस् ।',
      introduction:
        'जिन्सी व्यवस्थापन केवल कोठामा सामान थन्क्याएर चाबी लगाउनु होइन, नगदसरहको सक्रिय सम्पत्ति सुरक्षा र आपूर्ति निरन्तरता हो ।',
      sections: [
        [
          '१. आधुनिक भण्डार नियन्त्रण विधिहरूको प्रयोग',
          'औषधि, केमिकल र मसीमा **FEFO/FIFO** (पहिले म्याद सकिने पहिले वितरण) लागु गर्ने; **ABC विश्लेषण** अनुसार उच्च मूल्यका A वर्गका सामग्रीमा कडा र सस्ता C वर्गमा सरल नियन्त्रण राख्ने; र खपत दर तथा खरिद समय हेरी न्यूनतम/पुनःआदेश तह (Reorder Level) तोकिनुपर्दछ ।',
        ],
        [
          '२. PAMS मा डिजिटल जिन्सी खाता र वार्षिक निरीक्षण',
          'दाखिला, निकासी र कर्मचारी जिम्मा अभिलेख महालेखा नियन्त्रकको PAMS सफ्टवेयरमै राखी न्यूनतम मौज्दात पुग्नासाथ स्वचालित खरिद सूचना आउने र वर्षान्तमा शतप्रतिशत भौतिक बरबुझारथ रुजु गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'FEFO नियम, पुनःआदेश तह र डिजिटल PAMS जिन्सी प्रणालीले म्याद गुज्रेको नोक्सानी र आकस्मिक अभाव दुवै रोक्दछ ।',
    },
    rubric: [
      ['Applied FIFO/FEFO, ABC value classification, and lead-time Reorder Levels accurately.', 'FIFO/FEFO, ABC वर्गीकरण र पुनःआदेश तहको वैज्ञानिक प्रयोग स्पष्ट गरिएको ।'],
      ['Connected digital Jinsi Dakhila/Nikasi and annual verification inside FCGO PAMS.', 'PAMS मा जिन्सी खाता अद्यावधिक र वार्षिक भौतिक परीक्षण समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4089',
    subject: 'Fleet & Fuel Administration',
    marks: 5,
    sourceTitle: 'Government Vehicle Operation & Maintenance Guidelines',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Curbing Vehicle & Fuel Misuse: Fleet Pooling, GPS Telemetry & Digital *Logbook* Audits',
      question:
        'Excessive government SUV fleets, personal weekend driving, phantom fuel coupons, and inflated garage repair bills strain Nepal’s recurrent budget. Propose practical fleet-management reforms.',
      introduction:
        'Official vehicles are operational tools for public duty, yet unchecked individual allotments turn them into costly status perks.',
      sections: [
        [
          '1. Fleet Pooling & Strict Operational Controls',
          'Replace personalized 1-officer-1-SUV entitlements below eligible ranks with shared Office Vehicle Pools booked via dispatch apps; enforce mandatory Government White-Plate identification; prohibit unauthorized holiday travel without written *Kaj* movement orders; and gradually electrify urban fleets to slash imported fuel bills.',
        ],
        [
          '2. GPS Telemetry, Digital Fuel Cards & Garage Transparency',
          'Install tamper-proof GPS/odometer telemetry tied to digital fleet cards (cross-checking exact km-per-liter mileage against fuel coupons), auction obsolete/high-maintenance clunkers promptly, and execute transparent rate-contract servicing at accredited workshops.',
        ],
      ],
      conclusion:
        'Vehicle pooling, GPS odometer-to-fuel reconciliation, and rapid disposal of aging fleets cut recurrent waste sharply.',
    },
    ne: {
      title: 'सरकारी सवारी, इन्धन र मर्मत खर्च नियन्त्रण: भेहिकल पुल, GPS र डिजिटल लगबुक',
      question:
        'सरकारी कार्यालयमा सवारी साधनको व्यक्तिगत दुरुपयोग, फर्जी इन्धन कुपन र अस्वाभाविक मर्मत बिलले चालु खर्च बढाइरहेको छ । सवारी तथा इन्धन व्यवस्थापनमा मितव्ययिता ल्याउने उपाय लेख्नुहोस् ।',
      introduction:
        'सरकारी सवारी सुविधा जनताको सेवाका लागि कार्यमूलक साधन हो, तर नियन्त्रण अभावमा यो विलासिता र अनियमितताको स्रोत बन्दछ ।',
      sections: [
        [
          '१. भेहिकल पुल, सेतो प्लेट अनुशासन र विद्युतीयकरण',
          'कानुनी मापदण्डबाहेक व्यक्तिगत सवारी वितरण बन्द गरी साझा ‘भेहिकल पुल’ प्रणाली चलाउने, सेतो नम्बर प्लेट र बिदाको दिन लिखित अनुमति (काज) अनिवार्य गर्ने र सहरभित्र विद्युतीय सवारीतर्फ रूपान्तरण गरिनुपर्दछ ।',
        ],
        [
          '२. GPS, डिजिटल इन्धन कार्ड र मर्मत पारदर्शिता',
          'सवारीमा GPS र ओडोमिटर ट्र्याकिङ जोडी इन्धन कार्डमार्फत गुडेको किमी र माइलेज मिलान गर्ने, मर्मत नउठ्ने थोत्रा सवारी तत्काल लिलाम गर्ने तथा अधिकृत वर्कसपसँग दररेट सम्झौतामा मर्मत गराइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'साझा भेहिकल पुल, GPS–इन्धन भिडान र पुराना सवारी लिलामीले चालु खर्चमा उल्लेख्य बचत गर्दछ ।',
    },
    rubric: [
      ['Proposed shared Vehicle Pools, holiday movement permits, and urban EV transition.', 'साझा भेहिकल पुल, बिदा अनुमति र विद्युतीय सवारी नीति उल्लेख गरिएको ।'],
      ['Included GPS/odometer fuel-card audits, rate-contract repairs, and obsolete auctioning.', 'GPS–इन्धन मिलान, दररेट मर्मत र थोत्रा सवारी लिलाम उपाय समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4090',
    subject: 'Civil Service Training & ROI',
    marks: 5,
    sourceTitle: 'National Training Policy & NASC/LDTA Capacity Guidelines',
    sourcePath: CSA_PDF,
    en: {
      title: 'Training Needs Assessment (TNA) & Measuring Real Workplace ROI Beyond "Allowance Workshops"',
      question:
        'Nepalese agencies spend millions annually on hotel seminars treated as allowance perks (*Bhatta*) rather than skill transfer, often sending irrelevant staff. Explain how Training Needs Assessment (TNA) and Kirkpatrick evaluation raise training ROI.',
      introduction:
        'Training succeeds only when the right skill gap is diagnosed upfront and visibly changes back-on-desk job behavior afterward.',
      sections: [
        [
          '1. Evidence-Based Training Needs Assessment (TNA)',
          'Analyze Organizational goals, Task/Role competencies (e.g., e-GP procurement, SuTRA, mediation), and Individual skill gaps from annual evaluations before nominating trainees—ending arbitrary rotation of "favorite staff" into unsuited seminars.',
        ],
        [
          '2. Four-Level Evaluation & Transfer Lock-In',
          'Apply Kirkpatrick’s model beyond Level-1 "happy-sheet feedback": run pre/post competency tests (Level 2), audit whether trainees actually apply skills 90 days later on their desk via supervisor projects (Level 3), and measure departmental KPI gains like reduced *Beruju* or faster turnaround (Level 4)—paired with minimum post-training post-retention periods.',
        ],
      ],
      conclusion:
        'Skill-gap TNA matching and 90-day post-training application audits turn training budgets into genuine institutional competence.',
    },
    ne: {
      title: 'तालिम आवश्यकता पहिचान (TNA) र भत्तामुखी गोष्ठीबाट कार्यस्थल सुधार (Training ROI)',
      question:
        'सरकारी तालिम र गोष्ठीहरू सीप हस्तान्तरणभन्दा भत्ता र भ्रमणको अवसरमा सीमित भएको आलोचना हुने गर्दछ । वैज्ञानिक तालिम आवश्यकता पहिचान (TNA) र तालिमपछिको प्रभाव मूल्याङ्कन प्रणाली लेख्नुहोस् ।',
      introduction:
        'कामको वास्तविक अभाव नहेरी मनपरी व्यक्ति पठाइने तालिमले बजेट मात्र खर्च गर्दछ तर कार्यालयको सेवा गुणस्तर बदल्दैन ।',
      sections: [
        [
          '१. त्रि–स्तरीय तालिम आवश्यकता पहिचान (TNA)',
          'तालिम छनोट गर्नुअघि संस्थागत लक्ष्य, कार्यविवरणका प्राविधिक आवश्यकता (जस्तै e-GP, SuTRA, कानुनी मस्यौदा) र व्यक्तिगत कार्यसम्पादन मूल्याङ्कनमा देखिएको सीप–अभाव विश्लेषण गरी सम्बन्धित डेस्ककै कर्मचारी पठाउनुपर्दछ ।',
        ],
        [
          '२. कर्कप्याट्रिक ढाँचाबाट वास्तविक कार्यस्थल प्रभाव मूल्याङ्कन',
          'सत्रको अन्त्यमा ‘सन्तुष्टि फारम’ मात्र नभरी सिकाइ पूर्व–पश्चात् जाँच गर्ने, तालिमको ९० दिनपछि सुपरिवेक्षकले डेस्कमा सीप प्रयोग भएको (Behaviour change) र बेरुजु वा सेवा समय घटेको (Results) लेखाजोखा गरी निश्चित अवधि सोही भूमिकामा खटाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'तथ्यपरक TNA छनोट र ९० दिने कार्यस्थल प्रयोग परीक्षणले तालिम खर्चलाई वास्तविक संस्थागत क्षमतामा रूपान्तरण गर्दछ ।',
    },
    rubric: [
      ['Defined organizational, task, and individual TNA skill-gap matching.', 'संस्था, कार्य र व्यक्तिगत सीप–अभावमा आधारित TNA छनोट व्याख्या गरिएको ।'],
      ['Applied Kirkpatrick Levels 1–4, 90-day transfer check, and retention rules.', 'तालिमपछिको सिकाइ, ९० दिने व्यवहार प्रयोग र नतिजा मूल्याङ्कन समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4091',
    subject: 'Performance Management & KPIs',
    marks: 10,
    sourceTitle: 'Civil Service Act 2049 & Performance Contract (*Karyasampadan Samjhauta*) Rules',
    sourcePath: CSA_PDF,
    en: {
      title: 'Fixing Paper Performance Evaluations: SMART KPIs, Balanced Scorecards & Genuine Differentiation',
      question:
        'Over 98% of Nepalese civil servants routinely receive 99–100% scores in annual Performance Evaluations (*KaSaMu*), making promotions mechanical seniority queues. Show how SMART KPIs and Balanced Scorecards make performance measurement meaningful.',
      introduction:
        'When every performer—diligent innovator and chronic absentee alike—receives identical top grades, excellence loses institutional reward.',
      sections: [
        [
          '1. Diagnosing Why *KaSaMu* & Performance Contracts Fail',
          'Vague output descriptions ("perform assigned duties well"), cultural reluctance to give honest scores, zero objective baseline data, and disconnecting Performance Contracts (*Karyasampadan Samjhauta*) signed by Secretaries/CDOs/CAOs from day-to-day e-office/fiscal logs reduce evaluations to rubber stamps.',
        ],
        [
          '2. Designing SMART KPIs & Public-Sector Balanced Scorecards',
          'Translate annual plans into **SMART** targets (Specific, Measurable, Achievable, Relevant, Time-bound) organized across four Balanced Scorecard perspectives: (a) Citizen Service Delivery (SLA adherence, grievance closure); (b) Financial & Procurement Stewardship (timely Q1–Q4 capital burn, *Beruju* clearance); (c) Internal Process & Digitization (GIOMS dwell-time, E-GP compliance); and (d) Learning & Integrity (staff mentoring, RTI compliance). Anchor scores in automated system logs plus semi-annual coaching reviews and genuine forced-evidence calibration.',
        ],
      ],
      conclusion:
        'Tying automated GIOMS/SuTRA metrics to Balanced Scorecard contracts turns *KaSaMu* from automatic charity into fair merit recognition.',
    },
    ne: {
      title: 'कार्यसम्पादन मूल्याङ्कन (का.स.मू.) र कार्यसम्पादन सम्झौतामा SMART KPI तथा सन्तुलित स्कोरकार्ड',
      question:
        'नेपालको निजामती सेवामा ९८% भन्दा बढी कर्मचारीले का.स.मू. मा पूर्ण अङ्क पाउने गर्दछन्, जसले मेहनती र अल्छीबीच भेदभाव गर्दैन । SMART KPI र सन्तुलित स्कोरकार्ड (Balanced Scorecard) मार्फत कार्यसम्पादन प्रणाली सुधार्ने उपाय लेख्नुहोस् ।',
      introduction:
        'सबैलाई एकनास ९९–१०० अङ्क बाँड्ने का.स.मू. ले कार्यसम्पादन होइन केवल ज्येष्ठताको प्रतीक्षा सूचीलाई प्रोत्साहन गर्दछ ।',
      sections: [
        [
          '१. विद्यमान का.स.मू. र कार्यसम्पादन सम्झौताको कमजोरी',
          '‘तोकिएको काम गर्ने’ जस्ता अस्पष्ट सूचक, वास्तविक तथ्य–तथ्याङ्कबिना अङ्क दिने सामाजिक संकोच र सचिव/प्रजिअ/प्रशासकीय अधिकृतका सम्झौता दैनिक डिजिटल प्रणालीसँग नजोडिनुले मूल्याङ्कन औपचारिकतामा सीमित भएको छ ।',
        ],
        [
          '२. सार्वजनिक क्षेत्रमा SMART सूचक र सन्तुलित स्कोरकार्ड ढाँचा',
          'लक्ष्यलाई SMART (विशिष्ट, मापनयोग्य, प्राप्तयोग्य, सान्दर्भिक, समयबद्ध) बनाई चार आयाममा बाँडिनुपर्दछ: (क) नागरिक सेवा (SLA पालना, गुनासो फर्छ्यौट), (ख) वित्तीय अनुशासन (पुँजीगत खर्च र बेरुजु फर्छ्यौट), (ग) आन्तरिक प्रक्रिया (GIOMS फाइल समय), र (घ) सिकाइ–सदाचार (तालिम प्रयोग, RTI अनुपालना); जसमा अङ्क डिजिटल प्रणाली डेटा र अर्धवार्षिक पृष्ठपोषणसँग जोडिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्रणाली–प्रमाणित SMART सूचक र चार–आयामी स्कोरकार्डले उत्कृष्ट कार्यसम्पादनको वास्तविक पहिचान र पुरस्कार सुनिश्चित गर्दछ ।',
    },
    rubric: [
      ['Critiqued inflated universal KaSaMu grading and unmeasured contract prose.', '९८% पूर्ण अङ्क वितरण र अस्पष्ट सूचकको कमजोरी स्पष्ट औँल्याइएको ।'],
      ['Applied SMART criteria plus 4 public Balanced Scorecard pillars tied to system logs.', 'SMART र नागरिक–वित्तीय–प्रक्रिया–सिकाइ चार आयाम डिजिटल लगसँग जोडिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4092',
    subject: 'Team Dynamics & Conflict Resolution',
    marks: 5,
    sourceTitle: 'Civil Service Leadership & Organizational Behavior Principles',
    sourcePath: CSA_PDF,
    en: {
      title: 'Resolving Intra-Office Team Conflict & Bridging Multi-Generational Civil Service Teams',
      question:
        'Nepalese offices often experience friction between newly recruited tech-savvy youth and experienced veteran staff—or between administrative generalists and technical engineers/doctors. How should a Section Officer or CAO build collaborative teams?',
      introduction:
        'Unresolved workplace friction splits offices into silent camps, stalling public projects far more than resource shortages.',
      sections: [
        [
          '1. Diagnosing Common Bureaucratic Conflict Sources',
          'Clashes emerge from ambiguous role boundaries (admin vs technical sign-offs), generational tech anxiety vs dismissive arrogance, opaque duty/training distribution, and politicized union cliques.',
        ],
        [
          '2. Constructive Conflict Resolution & Team Alignment',
          'Clarify RACI responsibility matrices upfront; pair veteran statutory/institutional wisdom with youth digital fluency in reverse-mentoring pairs; mediate task disputes calmly in interest-based private dialogue before they harden publicly; and enforce zero tolerance for toxic gossip while celebrating joint team milestones.',
        ],
      ],
      conclusion:
        'Clear RACI roles, cross-generational mutual respect, and fair task allocation convert office friction into complementary strength.',
    },
    ne: {
      title: 'कार्यस्थल द्वन्द्व व्यवस्थापन र अन्तर–पुस्ता (प्रविधिक–अनुभवी) कर्मचारी टिम निर्माण',
      question:
        'सरकारी कार्यालयमा नयाँ प्रविधिमैत्री युवा कर्मचारी र अनुभवी पुराना कर्मचारीबीच, तथा प्रशासनिक र प्राविधिक समूहबीच मनमुटाव देखिने गर्दछ । कार्यालय प्रमुख वा अधिकृतले सहकार्यपूर्ण टिम कसरी बनाउने लेख्नुहोस् ।',
      introduction:
        'आन्तरिक गुटबन्दी र अहम्‌को टकरावले बजेट र कानुन छँदाछँदै पनि कार्यालयको सेवा प्रवाह ठप्प पार्न सक्दछ ।',
      sections: [
        [
          '१. कार्यस्थल द्वन्द्वका प्रमुख स्रोतहरू',
          'प्रशासन र प्राविधिक शाखाबीच अधिकार अस्पष्टता, डिजिटल प्रविधिप्रति अनुभवी पुस्ताको डर र नयाँ पुस्ताको अधीरता, काम/सुविधाको असमान वितरण र दलीय ट्रेड युनियनको ध्रुवीकरण मुख्य कारण हुन् ।',
        ],
        [
          '२. रचनात्मक द्वन्द्व समाधान र समन्वयात्मक टिम संस्कार',
          'स्पष्ट कार्यजिम्मेवारी (RACI) तोक्ने, अनुभवीको कानुनी–संस्थागत ज्ञान र युवाको डिजिटल सीप जोड्ने सह–सिकाइ (Reverse Mentoring) चलाउने, विवाद चर्कनुअघि नै गोप्य संवादबाट समाधान खोज्ने र साझा उपलब्धिमा सामूहिक सम्मान प्रदान गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्पष्ट भूमिका विभाजन, आपसी अनुभव–प्रविधि सम्मान र निष्पक्ष व्यवहारले विविध कर्मचारीलाई एकजुट टिममा बदल्दछ ।',
    },
    rubric: [
      ['Identified admin-vs-technical friction, generational tech gaps, and role ambiguity.', 'प्रशासन–प्राविधिक द्वन्द्व, पुस्तान्तर र भूमिका अस्पष्टता पहिचान गरिएको ।'],
      ['Proposed RACI clarity, reverse mentoring, early mediation, and fair task rotation.', 'RACI स्पष्टता, सह–सिकाइ, शीघ्र मध्यस्थता र निष्पक्ष कार्यवितरण सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4093',
    subject: 'Internal Integrity & Whistleblowing',
    marks: 5,
    sourceTitle: 'RTI Act 2064 (Sec. 29 Whistleblower Protection) & UNCAC',
    sourcePath: CORR_PDF,
    en: {
      title: 'Handling Internal Whistleblower Disclosures Confidentially Under RTI Act Sec. 29',
      question:
        'Junior clerks and engineers rarely report procurement fraud internally because whistleblowers suffer punitive transfers, harsh ratings, and identity leaks. Explain how to operationalize Sec. 29 whistleblower protection inside offices.',
      introduction:
        'An honest insider alerts leadership before scandal erupts; retaliating against whistleblowers blinds the entire organization.',
      sections: [
        [
          '1. Statutory Duty to Protect Whistleblowers (RTI Sec. 29)',
          'RTI Act Sec. 29 obligates every employee to report unlawful waste or corruption internally/to oversight bodies while expressly prohibiting employers from firing, demoting, harassing, or revealing the identity of good-faith disclosers.',
        ],
        [
          '2. Confidential Intake & Anti-Retaliation Safeguards',
          'Establish encrypted anonymous/confidential Vigilance Reporting channels bypassing immediate suspected supervisors, enforce mandatory identity sealing (*Gopya*) in preliminary verification, freeze retaliatory transfer or adverse *KaSaMu* downgrades of protected reporters for 24 months unless vetted independently, and penalize identity leakers decisively.',
        ],
      ],
      conclusion:
        'Confidential bypass channels and statutory anti-retaliation freezes make early internal integrity alerts safe.',
    },
    ne: {
      title: 'आन्तरिक सुराकी (Whistleblower) संरक्षण: सूचनाको हक ऐन दफा २९ र गोपनीयता सुरक्षा',
      question:
        'कार्यालयभित्रको अनियमितता उजागर गर्ने इमानदार कर्मचारीले प्रतिशोधात्मक सरुवा र मानसिक दबाब भोग्नुपर्ने डरले मौन बस्ने प्रवृत्ति छ । दफा २९ बमोजिम गोप्य उजुरी र सुराकी संरक्षण कसरी कार्यान्वयन गर्ने लेख्नुहोस् ।',
      introduction:
        'आन्तरिक अनियमितता बाहिरी काण्ड बन्नुअगावै सुधार्न इमानदार कर्मचारीको निडर आवाज र तिनको पहिचानको कडा सुरक्षा अपरिहार्य हुन्छ ।',
      sections: [
        [
          '१. सूचनाको हक ऐन दफा २९ को कानुनी संरक्षण',
          'दफा २९ ले भ्रष्टाचार वा अनियमितताको सूचना दिने कर्मचारीको पहिचान गोप्य राख्नुपर्ने र निजलाई सेवाबाट हटाउने, घटुवा गर्ने वा कुनै हानि–नोक्सानी पुर्‍याउन नपाइने बाध्यकारी कानुनी कवच प्रदान गरेको छ ।',
        ],
        [
          '२. सुरक्षित उजुरी संयन्त्र र प्रतिशोध रोकथाम उपाय',
          'सङ्कास्पद प्रत्यक्ष हाकिम छलेर माथिल्लो निकाय वा सतर्कता कक्षमा पुग्ने गोप्य/इन्क्रिप्टेड उजुरी प्रणाली राख्ने, प्रारम्भिक छानबिनमा उजुरीकर्ताको नाम पूर्ण सिलबन्दी राख्ने र उजुरीपछिको निश्चित अवधि प्रतिशोधात्मक सरुवा वा का.स.मू. घटुवामा स्वतन्त्र पुनरवलोकन अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'पहिचान गोपनीयता र प्रतिशोधात्मक सरुवा–दण्ड रोक्ने स्वतन्त्र निगरानीले संस्थागत शुद्धीकरणलाई बलियो बनाउँछ ।',
    },
    rubric: [
      ['Cited RTI Act Sec. 29 statutory duty and non-retaliation/anonymity mandate.', 'सूचनाको हक ऐन दफा २९ को सुराकी संरक्षण र पहिचान गोपनीयता उल्लेख गरिएको ।'],
      ['Proposed bypass reporting channels and independent freezes on retaliatory transfers/ratings.', 'बाइपास उजुरी प्रणाली र प्रतिशोधात्मक सरुवा/का.स.मू. रोकथाम सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4094',
    subject: 'Disciplinary Drafting Precision',
    marks: 5,
    sourceTitle: 'Civil Service Act 2049 (Sec. 59–74) & Civil Service Rules 2050',
    sourcePath: CSA_PDF,
    en: {
      title: 'Drafting Legally Defensible Disciplinary Charge Sheets (*Spastikaran*) & Proportionality',
      question:
        'Disciplinary dismissals or demotions against delinquent staff are routinely quashed by the Administrative Court due to defective *Spastikaran* (charge sheets) or skipped double-notice steps. Detail precision drafting rules under the Civil Service Act 2049.',
      introduction:
        'Letting corrupt or habitually absent employees win reinstatement on procedural sloppiness undermines civil-service morale.',
      sections: [
        [
          '1. Strict Two-Step *Spastikaran* Sequence for Major Penalties',
          'Under Civil Service Act Sec. 59–74 and CSR 2050, imposing major penalties (removal/dismissal under Sec. 61(b)) requires: (a) **First Charge Sheet (*Pratham Spastikaran*)** specifying exact charges, dates, evidence, and statutory breach (granting adequate defense time + inspection of documents); (b) Inquiry/evidence evaluation; (c) **Second Notice (*Dosro Spastikaran*)** stating the *proposed specific punishment* prior to final order; and (d) mandatory PSC consultation (*Paramarsha*).',
        ],
        [
          '2. Drafting Precision & Penalty Proportionality',
          'Avoid vague charges ("bad behavior"); align each charge strictly with proven documentary facts; verify the issuing officer’s exact Appointing/Disciplinary Authority jurisdiction; and match penalty severity proportionately to offense gravity.',
        ],
      ],
      conclusion:
        'Faultless first-and-second *Spastikaran* notices, PSC consultation, and evidence-backed proportionality withstand Administrative Court scrutiny.',
    },
    ne: {
      title: 'विभागीय कारबाहीमा त्रुटिरहित स्पष्टीकरण पत्र (Spastikaran) मस्यौदा र दण्डको समानुपातिकता',
      question:
        'प्रक्रियागत त्रुटि वा अपूर्ण स्पष्टीकरण पत्रका कारण विभागीय कारबाहीमा परेका कर्मचारी प्रशासनिक अदालतबाट सफाइ पाई फर्किने गरेका छन् । निजामती सेवा ऐन २०४९ बमोजिम स्पष्टीकरण पत्र मस्यौदा र कारबाहीका नियम लेख्नुहोस् ।',
      introduction:
        'गम्भीर कसुर गर्ने कर्मचारी कार्यविधिगत गल्तीका कारण पुनःस्थापित हुँदा कार्यालयको अनुशासन र इमानदार कर्मचारीको मनोबल खस्कन्छ ।',
      sections: [
        [
          '१. विशेष सजायका लागि दुई–चरणीय स्पष्टीकरण र लोसेआ परामर्श',
          'निजामती सेवा ऐन दफा ५९–७४ र नियमावलीबमोजिम सेवाबाट हटाउने वा बर्खास्त गर्ने विशेष सजायमा: (क) कसुर, प्रमाण र कानुनी दफा स्पष्ट खुलाई प्रतिरक्षा समयसहितको **पहिलो स्पष्टीकरण**, (ख) छानबिन मूल्याङ्कन, (ग) **प्रस्तावित सजाय नै तोकिएको दोस्रो स्पष्टीकरण**, र (घ) लोक सेवा आयोगको अनिवार्य परामर्श पूरा गरिनुपर्दछ ।',
        ],
        [
          '२. मस्यौदा शुद्धता र दण्डको समानुपातिकता',
          '‘खराब आचरण’ जस्ता अस्पष्ट आरोप नलगाई मिति र प्रमाणसहित ठोस आरोप लेख्ने, अख्तियारवालाको क्षेत्राधिकार यकिन गर्ने र कसुरको गाम्भीर्यअनुसार समानुपातिक सजाय तोकिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'दुवै स्पष्टीकरण, लोसेआ परामर्श र प्रमाणसम्मत समानुपातिक सजायले विभागीय कारबाहीलाई अदालतमा दिगो बनाउँछ ।',
    },
    rubric: [
      ['Sequenced first charge sheet, evidence access, second proposed-penalty notice, and PSC consultation.', 'पहिलो र प्रस्तावित सजायसहितको दोस्रो स्पष्टीकरण तथा लोसेआ परामर्श सही लेखिएको ।'],
      ['Stressed specific factual pleading, disciplinary authority check, and proportionality.', 'ठोस तथ्यगत आरोप, क्षेत्राधिकार र समानुपातिक दण्ड समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4095',
    subject: 'Workplace Dignity & Safety',
    marks: 5,
    sourceTitle: 'Sexual Harassment at Workplace (Prevention) Act 2071',
    sourcePath: CSA_PDF,
    en: {
      title: 'Implementing the Workplace Sexual Harassment (Prevention) Act 2071 Inside Public Offices',
      question:
        'Under the 2071 Act, every public and private employer must maintain safe, harassment-free workplaces—yet many offices still lack active Complaint Handling Officers and confidential inquiry protocols. Outline practical compliance duties.',
      introduction:
        'Safe, respectful offices enable all staff—especially women, interns, and junior personnel—to serve with full confidence and dignity.',
      sections: [
        [
          '1. Statutory Duties of Office Chiefs Under the 2071 Act',
          'Define clearly that unwelcome physical contact, sexually colored remarks, suggestive messages, or *quid pro quo* career threats constitute punishable misconduct; display zero-tolerance notices prominently; designate an accessible, trained Complaint Management Officer (*Ujury Byawasthapan Adhikari*); and conduct annual staff sensitization.',
        ],
        [
          '2. Victim-Centered Confidential Inquiry & Prevention of Victim-Blaming',
          'Ensure immediate interim protective separation (never punishing the complainant with unwanted remote transfers), resolve inquiries confidentially within the statutory **15-day** window (or forward promptly to the CDO where applicable), enforce strict privacy against social stigmatization, and punish malicious retaliation decisively.',
        ],
      ],
      conclusion:
        'Trained Complaint Officers, swift 15-day confidential inquiries, and zero victim-retaliation build genuinely dignified public workplaces.',
    },
    ne: {
      title: 'कार्यस्थलमा हुने यौनजन्य दुर्व्यवहार (निवारण) ऐन २०७१ को कार्यान्वयन र सुरक्षित कार्यवातावरण',
      question:
        'कार्यस्थलमा हुने यौनजन्य दुर्व्यवहार निवारण ऐन २०७१ ले प्रत्येक कार्यालयलाई सुरक्षित र मर्यादित बनाउने दायित्व तोकेको छ । सरकारी कार्यालयमा यसको व्यावहारिक कार्यान्वयन, उजुरी प्रणाली र पीडित संरक्षण उपाय लेख्नुहोस् ।',
      introduction:
        'महिला, प्रशिक्षार्थी तथा कनिष्ठ कर्मचारीले भयमुक्त र सम्मानजनक वातावरणमा काम गर्न पाउनु सुशासनको आधारभूत सर्त हो ।',
      sections: [
        [
          '१. ऐन २०७१ बमोजिम कार्यालय प्रमुखका वैधानिक कर्तव्य',
          'अवांछित शारीरिक स्पर्श, द्विअर्थी टिप्पणी, डिजिटल सन्देश वा पद–सुविधाको लोभ–धम्की दुर्व्यवहार हुने स्पष्ट पार्दै शून्य–सहनशीलता सूचना टाँस्ने, दक्ष उजुरी व्यवस्थापक तोक्ने र नियमित सचेतना अभिमुखीकरण सञ्चालन गरिनुपर्दछ ।',
        ],
        [
          '२. पीडित–मैत्री गोप्य छानबिन र प्रतिशोध संरक्षण',
          'उजुरीकर्तालाई दण्डित हुने गरी सरुवा नगरी सुरक्षित कार्यव्यवस्था मिलाउने, कानुनबमोजिम गोप्य राखी **१५ दिनभित्र** आन्तरिक छानबिन टुङ्ग्याउने (वा प्रजिअसमक्ष पठाउने) र पीडितको गोपनीयता तथा मानमर्यादा पूर्ण रक्षा गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सक्रिय उजुरी व्यवस्थापक, १५ दिने गोप्य छानबिन र प्रतिशोध–रहित सुरक्षा कवचले मर्यादित कार्यस्थल निर्माण गर्दछ ।',
    },
    rubric: [
      ['Cited 2071 Act conduct scope, zero-tolerance display, and Complaint Officer designation.', 'ऐन २०७१ को दायरा, शून्य–सहनशीलता र उजुरी व्यवस्थापक कर्तव्य स्पष्ट गरिएको ।'],
      ['Emphasized interim protection without victim transfer, 15-day inquiry, and confidentiality.', 'पीडित सरुवा नगरी सुरक्षा, १५ दिने छानबिन र गोपनीयता समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4096',
    subject: 'Civil Service Morale & Transfers',
    marks: 5,
    sourceTitle: 'Civil Service Act 2049 (Sec. 18 Transfer Rules) & Welfare Policies',
    sourcePath: CSA_PDF,
    en: {
      title: 'Predictable Transfer Systems, Non-Monetary Welfare & Restoring Civil Service Morale',
      question:
        'Arbitrary, premature political transfers—and stigma toward civil servants amid relentless public scrutiny—have drained institutional morale and encouraged "defensive inactivity." Propose practical transfer fairness and morale-building reforms.',
      introduction:
        'Insecure administrators stop taking lawful bold decisions; fair, predictable HR management restores courage and pride in public service.',
      sections: [
        [
          '1. Enforcing Transparent Algorithmic Transfer Rules',
          'Respect the statutory 2-year minimum tenure (CSA Sec. 18) strictly except on recorded misconduct or health emergencies; automate transparent geographical scoring (Remote *Ka* → *Ga* → Urban *Ka* rotation) via MoFAGA’s PIS portal so officers know when and why transfers happen without political lobbying (*Bhan-Sun*).',
        ],
        [
          '2. Non-Monetary Recognition, Legal Protection & Welfare',
          'Provide institutional legal defense for officers acting in verified *bona fide* good faith; create daycare crèches, mental-wellness counseling, and safe family quarters in remote Karnali/Himalayan postings; and celebrate quiet high performers through transparent *Sarbautkrishta* merit citations.',
        ],
      ],
      conclusion:
        'Two-year tenure sanctity, transparent PIS rotation, and *bona fide* legal protection revive fearless civil-service professionalism.',
    },
    ne: {
      title: 'निजामती सेवामा अनुमानयोग्य सरुवा प्रणाली, कर्मचारी कल्याण र मनोबल अभिवृद्धि',
      question:
        'असमयको राजनीतिक सरुवा र असुरक्षा भावले कर्मचारीमा ‘निर्णय नगर्ने’ रक्षात्मक मानसिकता र निराशा बढाएको छ । निष्पक्ष सरुवा प्रणाली र कर्मचारी मनोबल उकास्ने व्यावहारिक उपाय लेख्नुहोस् ।',
      introduction:
        'सरुवामा निष्पक्षता र असल नियतको निर्णयमा संस्थागत सुरक्षा नहुँदा सक्षम प्रशासकहरू जोखिम लिन हच्किन्छन् ।',
      sections: [
        [
          '१. पारदर्शी र अनुमानयोग्य सरुवा चक्र',
          'निजामती सेवा ऐन दफा १८ को न्यूनतम २ वर्षे अवधि कडाइका साथ पालना गर्ने, PIS प्रणालीबाट दुर्गम–सुगम अङ्क र कार्यअवधिको स्वचालित रोटेसन सूची सार्वजनिक गरी ‘भनसुन’ प्रथा अन्त्य गरिनुपर्दछ ।',
        ],
        [
          '२. कर्मचारी कल्याण, सम्मान र असल नियतको कानुनी संरक्षण',
          'असल नियतले कानुनसम्मत निर्णय गर्ने कर्मचारीलाई संस्थागत कानुनी प्रतिरक्षा दिने, दुर्गममा सुरक्षित आवास, कार्यालयमा शिशु स्याहार (Daycare) र मानसिक स्वास्थ्य परामर्श उपलब्ध गराउने तथा निष्पक्ष कार्यसम्पादन पुरस्कार दिइनुपर्दछ ।',
        ],
      ],
      conclusion:
        '२ वर्षे कार्यकाल सुरक्षा, पारदर्शी PIS रोटेसन र असल नियतको संरक्षणले निजामती सेवाको व्यावसायिक मनोबल फर्काउँछ ।',
    },
    rubric: [
      ['Defended CSA Sec. 18 2-year tenure sanctity and transparent PIS geographic rotation.', 'दफा १८ को २ वर्षे अवधि सुरक्षा र PIS स्वचालित रोटेसन प्रणाली स्पष्ट गरिएको ।'],
      ['Added bona fide legal defense, remote housing/daycare welfare, and merit recognition.', 'असल नियतको कानुनी रक्षा, शिशु स्याहार/आवास र निष्पक्ष सम्मान उपाय समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4097',
    subject: 'Digital Change Management',
    marks: 5,
    sourceTitle: 'Digital Nepal Framework & Public Sector Change Management',
    sourcePath: GG_PDF,
    en: {
      title: 'Overcoming Staff Resistance During E-Governance Rollouts (SuTRA, GIOMS & e-GP)',
      question:
        'Whenever new software like SuTRA, GIOMS, or e-GP launches, offices witness quiet sabotage, "server-down" excuses, and return to manual registers. Apply Change Management principles to sustain digital adoption.',
      introduction:
        'New IT systems rarely fail on code; they fail when human habits, fear of irrelevance, and lost informal rent-seeking trigger silent staff resistance.',
      sections: [
        [
          '1. Diagnosing Root Causes of Digital Resistance',
          'Resistance stems from genuine digital illiteracy among senior clerks, fear of losing discretion/informal influence, unreliable rural internet/electricity, and clumsy non-Nepali UIs poorly aligned with real desk workflows.',
        ],
        [
          '2. ADKAR / Kotter-Inspired Rollout Strategy',
          'Engage frontline clerks early during UI/workflow design rather than top-down surprises; appoint peer "Digital Champions" inside every department for friendly shoulder-to-shoulder coaching; pair dual-power/4G failover backup before cutting manual registers off cleanly on fixed sunset dates; and recognize fastest zero-paper offices visibly.',
        ],
      ],
      conclusion:
        'Peer Digital Champions, reliable backup infrastructure, and fixed manual-register sunset dates turn skeptical staff into confident e-users.',
    },
    ne: {
      title: 'ई–गभर्नेन्स (SuTRA, GIOMS, e-GP) लागु गर्दा कर्मचारी प्रतिरोध व्यवस्थापन र परिवर्तन व्यवस्थापन',
      question:
        'नयाँ डिजिटल प्रणाली लागु हुँदा ‘सर्भर चलेन’ भन्ने बहाना बनाउने र पुरानै ढड्डामा फर्किने कर्मचारी प्रतिरोध देखिने गर्दछ । परिवर्तन व्यवस्थापन (Change Management) सिद्धान्तअनुसार सफल डिजिटल रूपान्तरणका उपाय लेख्नुहोस् ।',
      introduction:
        'ई–गभर्नेन्स सफ्टवेयर कोडिङले मात्र सफल हुँदैन; कर्मचारीको डर, प्रविधि सीप अभाव र पुरानो बानी बदल्न सचेत परिवर्तन व्यवस्थापन चाहिन्छ ।',
      sections: [
        [
          '१. डिजिटल प्रतिरोधका वास्तविक कारण',
          'पुराना कर्मचारीमा प्रविधि नजान्दा अपमानित हुने डर, स्वविवेक र अनौपचारिक लाभ गुम्ने भय, ग्रामीण इन्टरनेट–बिजुली अवरोध र डेस्कको वास्तविक कार्यप्रवाहसँग नमिल्दो सफ्टवेयर इन्टरफेस मुख्य कारण हुन् ।',
        ],
        [
          '२. व्यावहारिक परिवर्तन व्यवस्थापन रणनीति',
          'सुरुमै डेस्क कर्मचारीको सुझाव समेटी प्रणाली सुधार्ने, प्रत्येक शाखामा साथी–प्रशिक्षक (Digital Champions) तयार पार्ने, ब्याकअप इन्टरनेट–सोलार सुनिश्चित गरी निश्चित मितिपछि कागजी ढड्डा बन्द गर्ने र सफल कार्यालयलाई पुरस्कृत गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सहभागी डिजाइन, आन्तरिक डिजिटल च्याम्पियन र भरपर्दो पूर्वाधारले कर्मचारी प्रतिरोधलाई आत्मविश्वासपूर्ण उपयोगमा बदल्दछ ।',
    },
    rubric: [
      ['Diagnosed skill anxiety, lost informal discretion, connectivity gaps, and workflow mismatch.', 'सीपको डर, अनौपचारिक लाभ गुम्ने भय र पूर्वाधार/कार्यप्रवाह समस्या पहिचान गरिएको ।'],
      ['Applied co-design, peer Digital Champions, failover backups, and manual sunset dates.', 'सहभागी डिजाइन, डिजिटल च्याम्पियन, ब्याकअप र ढड्डा बन्द मिति रणनीति समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4098',
    subject: 'Inclusive & Accessible Services',
    marks: 5,
    sourceTitle: 'Rights of Persons with Disabilities Act 2074 & Senior Citizens Act 2063',
    sourcePath: CONST_PDF,
    en: {
      title: 'Barrier-Free Public Offices: Disability Accessibility & Senior-Citizen Priority Standards',
      question:
        'Climbing steep three-story stairs at District Administration or Municipal buildings bars wheelchair users, visually impaired citizens, and frail elders from basic state services. Detail statutory accessibility and priority-counter standards.',
      introduction:
        'An inaccessible building denies equal citizenship physically before a citizen even reaches the service counter.',
      sections: [
        [
          '1. Statutory Universal Design & Priority Obligations',
          'Under the Rights of Persons with Disabilities Act 2074 and Senior Citizens Act 2063, public offices must install compliant gentle-gradient ramps (≤1:12 slope) with handrails, tactile paving for blind visitors, ground-floor accessible counters and grab-barred toilets, and legally prioritized zero-wait queues for elders, pregnant women, and persons with disabilities.',
        ],
        [
          '2. Communication Accessibility & Home-Visit Flexibility',
          'Provide Sign Language video-relay helpdesk options, Braille/large-print charters, screen-reader compliant web portals, and authorized ward-level home-visit biometric/documentation options for completely bedridden citizens.',
        ],
      ],
      conclusion:
        'Universal physical ramps, tactile/digital accessibility, and priority ground-floor counters fulfill constitutional dignity for all citizens.',
    },
    ne: {
      title: 'अपाङ्गमैत्री र ज्येष्ठ नागरिक प्राथमिकतायुक्त सरकारी कार्यालय र सेवा मापदण्ड',
      question:
        'धेरैजसो सरकारी भवनमा भिराला भर्याङ र लिफ्ट/र्‍याम्प अभावले अपाङ्गता भएका व्यक्ति र ज्येष्ठ नागरिक सेवाबाट वञ्चित छन् । कानुनी व्यवस्थाबमोजिम पहुँचयुक्त भौतिक तथा सञ्चार मापदण्ड लेख्नुहोस् ।',
      introduction:
        'भौतिक र सञ्चार अवरोधले नागरिकलाई कार्यालयको ढोकाबाटै फर्काउनु संवैधानिक समानता र मानव अधिकारको उल्लङ्घन हो ।',
      sections: [
        [
          '१. अपाङ्गता ऐन २०७४ र ज्येष्ठ नागरिक ऐन २०६३ बमोजिमका मापदण्ड',
          '१:१२ भन्दा कम भिरालोपनको सुरक्षित र्‍याम्प र रेलिङ, दृष्टिविहीनका लागि ट्याक्टाइल मार्ग, भुईँतल्लामै अपाङ्गमैत्री काउन्टर र शौचालय तथा ज्येष्ठ नागरिक, गर्भवती र अपाङ्गता भएकाका लागि लाइनरहित प्राथमिकता सेवा अनिवार्य गरिनुपर्दछ ।',
        ],
        [
          '२. सञ्चार पहुँच र अशक्तका लागि घरदैलो सुविधा',
          'साङ्केतिक भाषा भिडियो सहायता, ब्रेल/ठुलो अक्षरको वडापत्र, स्क्रिन–रिडरमैत्री वेबसाइट तथा ओछ्यानमै थलिएका नागरिकका लागि वडा/प्रशासनको संयुक्त घरदैलो प्रमाणीकरण सुविधा व्यवस्था गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सर्वव्यापी पहुँचयुक्त संरचना, प्राथमिकता काउन्टर र डिजिटल–सञ्चार सुविधाले सबै नागरिकलाई समान सेवा सुनिश्चित गर्दछ ।',
    },
    rubric: [
      ['Referenced Disabilities Act 2074 & Senior Citizens Act 2063 physical ramp/counter standards.', 'ऐन २०७४/२०६३ अनुसार र्‍याम्प, ट्याक्टाइल, भुईँतले काउन्टर र प्राथमिकता नियम लेखिएको ।'],
      ['Included Sign Language/Braille/web accessibility and bedridden home-visit options.', 'साङ्केतिक भाषा, ब्रेल/वेब पहुँच र अशक्त घरदैलो सेवा समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4099',
    subject: 'Anti-Broker Counter Integrity',
    marks: 5,
    sourceTitle: 'Good Governance Act 2064 & Frontline Integrity Directives',
    sourcePath: GG_PDF,
    en: {
      title: 'Eliminating Middlemen (*Bichauliya*) Around Land Revenue, Transport & Passport Desks',
      question:
        'Why do citizens willingly pay middlemen (*Bichauliya*) outside *Malpot*, Transport (DoTM), and Passport offices despite knowing official fees are tiny? Diagnose the root incentives and design a decisive anti-broker strategy.',
      introduction:
        'Brokers survive not merely because they loiter outside gates, but because confusing forms and opaque inside delays create artificial demand for them.',
      sections: [
        [
          '1. Why Citizens Rely on *Bichauliyas*',
          'Complex legalese forms (*Likhat*), confusing multiple-building fee stops, unpredictable "file-missing" delays for unassisted citizens vs fast-track back-door access for insider-connected brokers, and poorly staffed Helpdesks drive citizens straight to middlemen.',
        ],
        [
          '2. Cutting Supply & Demand for Brokerage Simultaneously',
          'Simplify plain-Nepali standardized online forms (or free trained *Sahayata Kaksha* filling), enforce strict ID-badge access barring unauthorized non-applicant entry into restricted staff zones, mandate digital FIFO queues plus cashless QR payments (zero cash hands), monitor desk dwell times via CCTV/audit logs, and enforce CIAA/police stings against colluding insiders.',
        ],
      ],
      conclusion:
        'Plain-language digital forms, free Helpdesks, strict staff-zone access, and FIFO cashless queues starve *Bichauliyas* out of business naturally.',
    },
    ne: {
      title: 'मालपोत, यातायात र राहदानी कार्यालयमा बिचौलिया (Bichauliya) प्रथा उन्मूलन रणनीति',
      question:
        'आधिकारिक शुल्क न्यून हुँदाहुँदै पनि नागरिकहरू बाध्य भई बिचौलियाको सहारा लिनुका कारण के हुन्? बिचौलिया माग र आपूर्ति दुवै अन्त्य गर्ने व्यावहारिक कार्ययोजना लेख्नुहोस् ।',
      introduction:
        'अस्पष्ट फारम, गोप्य ढिलासुस्ती र भित्रका कर्मचारीसँगको मिलोमतो रहेसम्म गेटबाहिरको बिचौलिया पक्राउले मात्र समस्या हल हुँदैन ।',
      sections: [
        [
          '१. नागरिक बिचौलियाकहाँ जान बाध्य हुने कारण',
          'जटिल कानुनी भाषाका लिखत/फारम, काम हुने–नहुने अनिश्चितता, एक्लै आउनेको फाइल अड्किने तर बिचौलियामार्फत छिटो बन्ने अनौपचारिक सञ्जाल र निष्क्रिय सहायता कक्ष मुख्य कारण हुन् ।',
        ],
        [
          '२. बिचौलिया अन्त्य गर्ने दोहोरो सुधार रणनीति',
          'सरल नेपाली भाषाका अनलाइन/नमुना फारम र निःशुल्क सहायता कक्ष सुदृढ गर्ने, कर्मचारी कार्यकक्षमा असम्बन्धित प्रवेश निषेध, नगदरहित QR भुक्तानी र क्रमिक डिजिटल टोकन अनिवार्य गर्ने तथा भित्रबाट साँठगाँठ गर्ने कर्मचारीउपर CCTV र स्टिङ कारबाही गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सरल डिजिटल प्रणाली, निःशुल्क सहायता र नगदरहित टोकनले बिचौलियाको आवश्यकता नै समाप्त पारिदिन्छ ।',
    },
    rubric: [
      ['Diagnosed complex forms, asymmetric back-door speed, and weak Helpdesks.', 'जटिल फारम, पछाडिको ढोका गति र कमजोर सहायता कक्ष समस्या पहिचान गरिएको ।'],
      ['Paired plain-language forms/free Helpdesk with FIFO cashless queues, access limits, and insider stings.', 'सरल फारम/सहायता कक्षसँगै टोकन, नगदरहित भुक्तानी र आन्तरिक निगरानी समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4100',
    subject: 'Business Continuity Planning',
    marks: 5,
    sourceTitle: 'Disaster Risk Reduction & Management Act 2074 & GIDC BCP Guidelines',
    sourcePath: GG_PDF,
    en: {
      title: 'Office Business Continuity Planning (BCP): Surviving Fire, Flood, Earthquake & Server Outages',
      question:
        'When a district office burns, floods during monsoon, or loses its server/power grid during a cyber outage, vital land records, citizen files, and payrolls freeze. Outline an actionable public-office Business Continuity Plan (BCP).',
      introduction:
        'Disaster resilience means keeping vital state services—relief payouts, civil registration, security coordination—operational within hours of disruption.',
      sections: [
        [
          '1. Critical Function Identification & Data Resilience',
          'Map Mission-Critical Services (treasury EFT payroll, emergency procurement, citizenship/vital records, CDO command) with explicit Recovery Time Objectives (RTO ≤24 hrs); enforce daily encrypted off-site/GIDC cloud backups for all digital databases; and digitize fragile legacy paper *Darta/Malpot* ledgers into fireproof vaults.',
        ],
        [
          '2. Physical Redundancy, Alternate Sites & Drills',
          'Pre-designate alternate municipal/school backup command halls, maintain solar-hybrid inverters/portable generators, issue clear staff Crisis Duty Cards (who secures servers, who guards archives, who staffs temporary citizen tents), and run annual fire/earthquake evacuation drills.',
        ],
      ],
      conclusion:
        'Off-site GIDC backups, pre-assigned alternate command halls, and regular drills guarantee continuous governance through crises.',
    },
    ne: {
      title: 'कार्यालय व्यापार निरन्तरता योजना (BCP): आगलागी, बाढी, भूकम्प र सर्भर अवरोधमा सेवा निरन्तरता',
      question:
        'आगलागी, बाढी, भूकम्प वा साइबर/सर्भर अवरोध हुँदा कार्यालयको महत्त्वपूर्ण अभिलेख नष्ट भई सेवा ठप्प हुने जोखिम रहन्छ । सरकारी कार्यालयका लागि व्यावहारिक निरन्तरता योजना (BCP) लेख्नुहोस् ।',
      introduction:
        'विपद् वा प्राविधिक अवरोध आएको केही घण्टाभित्रै अत्यावश्यक सरकारी सेवा र अभिलेख सुचारु राख्न सक्नु नै प्रशासनिक उत्थानशीलता हो ।',
      sections: [
        [
          '१. अत्यावश्यक सेवा पहिचान र डेटा–अभिलेख सुरक्षा',
          'कोष भुक्तानी, विपद् राहत, पञ्जीकरण र सुरक्षा समन्वयजस्ता अति–जरुरी सेवाका लागि पुनःसञ्चालन समयसीमा (RTO) तोक्ने; दैनिक डेटा GIDC वा अफ–साइट क्लाउडमा इन्क्रिप्टेड ब्याकअप राख्ने र पुराना मालपोत/अभिलेख स्क्यान गरी अग्निरोधक दराजमा सुरक्षित गरिनुपर्दछ ।',
        ],
        [
          '२. वैकल्पिक कार्यस्थल, ऊर्जा ब्याकअप र वार्षिक अभ्यास',
          'विपद्मा तत्काल सर्ने वैकल्पिक भवन पूर्वनिश्चित गर्ने, सोलार–इन्भर्टर/जेनेरेटर राख्ने, विपद्का बखत कुन कर्मचारीले सर्भर वा अभिलेख जोगाउने स्पष्ट जिम्मेवारी कार्ड बाँड्ने र वार्षिक अग्नि–भूकम्प अभ्यास गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'अफ–साइट डिजिटल ब्याकअप, वैकल्पिक कार्यस्थल र नियमित विपद् अभ्यासले सङ्कटमा पनि राज्यको सेवा रोकिन दिँदैन ।',
    },
    rubric: [
      ['Defined RTOs, daily off-site/GIDC encrypted backups, and fireproof legacy digitization.', 'RTO निर्धारण, अफ–साइट/GIDC ब्याकअप र अग्निरोधक अभिलेख डिजिटाइजेसन लेखिएको ।'],
      ['Included alternate sites, solar/power redundancy, crisis role cards, and annual drills.', 'वैकल्पिक स्थल, ऊर्जा ब्याकअप, कार्यजिम्मेवारी र वार्षिक अभ्यास समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4101',
    subject: 'Business Process Re-engineering',
    marks: 5,
    sourceTitle: 'Good Governance Act 2064 (Sec. 19 Work Simplification) & BPR Standards',
    sourcePath: GG_PDF,
    en: {
      title: 'Work Simplification & Process Mapping: Cutting Redundant Signatures in Public Files',
      question:
        'A routine travel-bill or pension clearance file in Nepal often travels through 9–12 signatures ("Up from clerk to Officer, Under-Sec, Joint-Sec, Sec and back down") without adding substantive value. Explain how Process Mapping and BPR eliminate waste.',
      introduction:
        'Adding signatures multiplies delay and diffuses responsibility—making no single desk feel accountable.',
      sections: [
        [
          '1. Conducting As-Is vs To-Be Process Mapping',
          'Chart every handoff, wait queue, duplicate register entry, and stamp on a service timeline; test each step ruthlessly with "Does this step catch real risk or fulfill law, or merely rubber-stamp a junior clerk?"—targeting 50%+ step elimination.',
        ],
        [
          '2. Four Classic Simplification Levers',
          'Apply **Eliminate** (redundant notarized copies/unnecessary forwardings), **Combine** (intake + fee receipt + verification check at one window), **Delegate** (push routine approvals down to Unit/Section Officers with post-audit spot checks), and **Automate** (auto-generate standard certificates once data verifies).',
        ],
      ],
      conclusion:
        'Eliminate-Combine-Delegate-Automate mapping turns bloated 12-signature trails into crisp 3-step accountability.',
    },
    ne: {
      title: 'कार्यसरलीकरण र प्रक्रिया पुनर्संरचना (BPR): फाइलमा अनावश्यक हस्ताक्षर तह कटौती',
      question:
        'सामान्य भत्ता, पेन्सन वा सिफारिस फाइलमा ९–१२ तहको हस्ताक्षर घुम्दा काम ढिलो र जिम्मेवारी फितलो हुने गरेको छ । प्रक्रिया चित्रण (Process Mapping) र कार्यसरलीकरणबाट अनावश्यक तह कसरी घटाउने लेख्नुहोस् ।',
      introduction:
        'धेरै टेबुल र हस्ताक्षर थप्दैमा शुद्धता बढ्दैन, बरु समय बर्बादी र कसैले जिम्मा नलिने संस्कृति हुर्कन्छ ।',
      sections: [
        [
          '१. विद्यमान प्रक्रिया चित्रण (As-Is) र मूल्याङ्कन',
          'कुनै सेवाको सुरुदेखि अन्त्यसम्मका हरेक टेबुल, दोहोरो ढड्डा र पर्खाइ समय नक्साङ्कन गरी ‘यो चरणले कुन कानुनी जोखिम रोक्दछ वा कुन मूल्य थप्दछ?’ भनी निर्मम परीक्षण गरी अनावश्यक तह ५०% भन्दा बढी कटौती गरिनुपर्दछ ।',
        ],
        [
          '२. कार्यसरलीकरणका चार सूत्र (ECDA)',
          '**हटाउने** (अनावश्यक नोटरी र दोहोरो दर्ता), **गाभ्ने** (आवेदन, शुल्क र प्रारम्भिक रुजु एउटै डेस्कमा), **प्रत्यायोजन गर्ने** (नियमित स्वीकृति शाखा अधिकृत तहमा राखी पछि छड्के जाँच गर्ने) र **स्वचालित बनाउने** (प्रणालीबाट स्वतः प्रमाणपत्र तयार हुने) विधि अपनाइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'हटाउने–गाभ्ने–प्रत्यायोजन–स्वचालित सूत्रले १२ तहको झन्झटलाई ३ चरणको जवाफदेही सेवामा बदल्दछ ।',
    },
    rubric: [
      ['Applied As-Is vs To-Be mapping questioning non-value-adding handoffs.', 'प्रक्रिया नक्साङ्कन र मूल्य नथप्ने हस्ताक्षर तहको परीक्षण स्पष्ट गरिएको ।'],
      ['Used Eliminate, Combine, Delegate (with spot-audit), and Automate levers.', 'हटाउने, गाभ्ने, प्रत्यायोजन र स्वचालन चारै सूत्र व्यवहारिक रूपमा लेखिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4102',
    subject: 'Coaching & Remediation',
    marks: 5,
    sourceTitle: 'Civil Service HR Management & Supervisory Leadership',
    sourcePath: CSA_PDF,
    en: {
      title: 'Constructive Performance Counseling & Improvement Plans for Underperforming Staff',
      question:
        'With permanent civil-service tenure, supervisors often either tolerate chronic low performers silently (dumping extra work onto diligent staff) or rush straight to bitter disciplinary memos. How should supervisors conduct constructive counseling first?',
      introduction:
        'Fair supervision balances accountability with support—giving struggling employees clear expectations and coaching before formal sanctions.',
      sections: [
        [
          '1. Diagnosing Skill vs Will vs System Barriers',
          'Before labeling an employee lazy, hold a private non-judgmental diagnostic talk checking: (a) **Skill gap** (untrained in SuTRA/drafting); (b) **System hurdle** (broken PC, unclear instructions, personal health/family crisis); or (c) **Motivation/Will deficit** (habitual absenteeism, attitude).',
        ],
        [
          '2. Time-Bound Performance Improvement Plan (PIP)',
          'Co-write a clear 60-to-90-day written PIP with specific weekly outputs, assign targeted peer mentoring or IT coaching, hold bi-weekly feedback check-ins, recognize genuine progress promptly—and initiate lawful CSA transfer/reassignment or formal disciplinary measures fairly only if documented PIP milestones fail.',
        ],
      ],
      conclusion:
        'Private root-cause diagnosis plus structured 60–90 day coaching PIPs rescues recoverable staff while building fair proof against chronic slackers.',
    },
    ne: {
      title: 'न्यून कार्यसम्पादन गर्ने कर्मचारीको परामर्श, कोचिंग र कार्यसम्पादन सुधार योजना (PIP)',
      question:
        'स्थायी सेवाको सुरक्षाका कारण कम काम गर्ने कर्मचारीलाई चुपचाप सहेर मेहनतीमाथि भार थप्ने वा सिधै कारबाहीमा उत्रने दुई अतिवाद देखिन्छ । रचनात्मक परामर्श र सुधार योजना (PIP) को प्रक्रिया लेख्नुहोस् ।',
      introduction:
        'दक्ष नेतृत्वले कर्मचारीलाई दण्डित गर्नुअघि कमजोरीको कारण पहिचान गरी सुध्रने स्पष्ट अवसर र सहयोग प्रदान गर्दछ ।',
      sections: [
        [
          '१. समस्याको जड पहिचान: सीप, प्रणाली कि इच्छाशक्ति अभाव',
          'आलोचना गर्नुअघि गोप्य संवादबाट कर्मचारीमा (क) **सीप अभाव** (प्रणाली/मस्यौदा तालिम नपाएको), (ख) **साधन वा पारिवारिक सङ्कट** (कम्प्युटर/कार्यभार वा स्वास्थ्य समस्या), वा (ग) **अनुशासन/इच्छाशक्ति अभाव** के हो भनी यकिन गर्नुपर्दछ ।',
        ],
        [
          '२. समयबद्ध ६०–९० दिने कार्यसम्पादन सुधार योजना (PIP)',
          'सहमतिमै ६०–९० दिने ठोस साप्ताहिक लक्ष्यसहितको सुधार योजना बनाई सहकर्मी मेन्टरिङ र १५–१५ दिने समीक्षा गर्ने; सुधार भएमा प्रोत्साहन दिने र लिखित अवसरपछि पनि सुधार नभए मात्र नियमअनुसार सरुवा वा विभागीय कारबाही अघि बढाइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सीप–प्रणाली पहिचान र समयबद्ध सुधार योजनाले योग्य कर्मचारी जोगाउँछ र अटेरीमाथि न्यायोचित कारबाहीको आधार दिन्छ ।',
    },
    rubric: [
      ['Distinguished Skill gaps, System/personal barriers, and Will/attitude deficits privately.', 'सीप, प्रणाली/परिस्थिति र इच्छाशक्ति अभावबीच गोप्य संवादबाट भेद गरिएको ।'],
      ['Outlined 60–90 day measurable PIP, peer coaching, check-ins, and fair escalation.', '६०–९० दिने PIP, मेन्टरिङ, नियमित समीक्षा र कानुनी कारबाही क्रम समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4103',
    subject: 'Linguistic & Cultural Inclusion',
    marks: 5,
    sourceTitle: 'Constitution Art. 6/7/32 & Inclusive Public Service Guidelines',
    sourcePath: CONST_PDF,
    en: {
      title: 'Multilingual Signage, Local-Language Audio Guides & Citizen-Friendly Forms in Diverse Districts',
      question:
        'In Madhesh, Himalayan Tamang/Sherpa, Tharu, Limbu, or Newar communities, older citizens and women who speak mother tongues fluently struggle with dense official *Khas-Nepali* legalese. Design inclusive linguistic access inside offices.',
      introduction:
        'Citizens should never feel like foreigners inside their own local Ward or District Administration Office.',
      sections: [
        [
          '1. Constitutional Spirit & Visual/Audio Navigation',
          'Reflect Constitution Arts. 6/7 and Language Commission recommendations via bilingual/trilingual directional boards (Nepali + predominant local *Rashtrabhasha* + English icons), universal intuitive pictograms (payment, stamp, restroom, complaint), and automated lobby audio-announcements in local mother tongues.',
        ],
        [
          '2. Plain-Language Forms & Frontline Linguistic Diversity',
          'Rewrite intimidating bureaucratic forms in everyday language with pictorial sample sheets, prioritize recruiting or deploying local-language-fluent Helpdesk staff at frontline counters, and offer telephone/video interpreter bridges where scarce dialects exist.',
        ],
      ],
      conclusion:
        'Universal pictograms, local mother-tongue audio tokens, and plain-language forms fulfill inclusive constitutional service delivery.',
    },
    ne: {
      title: 'विविधतापूर्ण जिल्लामा बहुभाषिक सूचना पाटी, मातृभाषा अडियो गाइड र सरल फारम सेवा',
      question:
        'मधेस, हिमाली र जनजाति बहुल क्षेत्रमा स्थानीय मातृभाषा मात्र राम्ररी बुझ्ने ज्येष्ठ नागरिक र महिलालाई कठिन प्रशासनिक भाषाका फारम बुझ्न गाह्रो हुने गरेको छ । समावेशी भाषिक सेवा व्यवस्थापनका उपाय लेख्नुहोस् ।',
      introduction:
        'आफ्नै स्थानीय वडा र प्रशासन कार्यालयमा भाषिक अवरोधका कारण नागरिक सेवाबाट टाढिनु वा ठगिनु समावेशी लोकतन्त्रविपरीत हो ।',
      sections: [
        [
          '१. संवैधानिक मर्मअनुसार बहुभाषिक सङ्केत र अडियो सेवा',
          'संविधानको धारा ६, ७ र भाषा आयोगको सिफारिसअनुरूप नेपालीसँगै स्थानीय बाहुल्य मातृभाषामा सूचना पाटी, सबैले बुझ्ने चित्र–सङ्केत (Pictograms) र प्रतीक्षालयमा स्थानीय भाषामा टोकन अडियो घोषणा व्यवस्था गरिनुपर्दछ ।',
        ],
        [
          '२. सरल भाषाका फारम र भाषिक विविधतायुक्त सहायता कक्ष',
          'क्लिष्ट कानुनी शब्द हटाई सरल भाषा र चित्रसहितका नमुना फारम राख्ने, अग्र–काउन्टर र सहायता कक्षमा स्थानीय भाषा बुझ्ने कर्मचारी परिचालन गर्ने तथा अल्पसङ्ख्यक भाषाका लागि दोभाषे सहायता उपलब्ध गराइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'चित्र–सङ्केत, स्थानीय भाषाको टोकन घोषणा र सरल नमुना फारमले भाषिक विभेदरहित नागरिक सेवा सुनिश्चित गर्दछ ।',
    },
    rubric: [
      ['Grounded multilingual boards, pictograms, and audio tokens in Arts. 6/7 inclusion.', 'धारा ६/७ अनुरूप बहुभाषिक पाटी, चित्र–सङ्केत र अडियो टोकन व्यवस्था लेखिएको ।'],
      ['Recommended plain-language sample forms and mother-tongue Helpdesk staffing.', 'सरल भाषाका नमुना फारम र मातृभाषी सहायता कक्ष जनशक्ति परिचालन समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4104',
    subject: 'Modern Records & Metadata',
    marks: 5,
    sourceTitle: 'National Records & File Indexing Standards',
    sourcePath: GG_PDF,
    en: {
      title: 'Scientific File Indexing, Metadata Tagging & QR-Coded Physical–Digital File Tracking',
      question:
        '"The file is missing in the cupboard" (*File Bhetiyena*) remains one of the most notorious bottlenecks in Nepalese land, pension, and personnel desks. Design a hybrid QR-coded physical–digital filing and metadata architecture.',
      introduction:
        'Until decades of paper registries are fully digitized, hybrid QR indexing guarantees zero "lost files" inside cupboards.',
      sections: [
        [
          '1. Standardized File Taxonomy & Rich Metadata',
          'Adopt a uniform decimal/functional Subject Classification Code (e.g., `ADM-PER`, `FIN-AUD`, `LND-MIS`) instead of ad-hoc clerk titles; tag every file electronically upon opening with Citizen ID/PAN, Subject, Desk Owner, Opened Date, and Retention Category (Permanent / 10-yr / 5-yr).',
        ],
        [
          '2. QR/Barcode Custody Scanning & Automated Audits',
          'Affix printed QR/barcode stickers onto every physical *Misil* cover; require quick smartphone/handheld scans whenever a file moves between desks or into Archive racks so the registry pinpoints exact current custodian within seconds—paired with progressive scanning of high-demand archives.',
        ],
      ],
      conclusion:
        'Uniform subject codes, searchable metadata, and QR desk-transfer scans end the era of lost paper *Misils*.',
    },
    ne: {
      title: 'वैज्ञानिक अभिलेख वर्गीकरण, मेटाडेटा र QR कोडमा आधारित फाइल ट्र्याकिङ प्रणाली',
      question:
        'मालपोत, पेन्सन र कर्मचारी प्रशासनमा ‘मिसिल वा फाइल भेटिएन’ भन्ने समस्याले नागरिकलाई वर्षौँ दुःख हुने गर्दछ । भौतिक र डिजिटल अभिलेख जोड्ने QR फाइल ट्र्याकिङ तथा मेटाडेटा प्रणालीको खाका लेख्नुहोस् ।',
      introduction:
        'पुराना सबै ढड्डा पूर्ण रूपमा डिजिटल नहुँदासम्म भौतिक मिसिलमा QR ट्यागिङ र वैज्ञानिक अनुक्रमणिका राखेर फाइल हराउने समस्या तत्काल रोक्न सकिन्छ ।',
      sections: [
        [
          '१. मानकीकृत विषय वर्गीकरण कोड र मेटाडेटा ट्यागिङ',
          'फाइल खोल्दा मनपरी शीर्षक नराखी मानक विषयगत कोड (जस्तै प्रशासन, वित्तीय, भूमि) तोक्ने र दर्तामै नागरिकता/PAN नम्बर, विषय, जिम्मेवार डेस्क र अभिलेख धुल्याउने अवधि (स्थायी/१० वर्ष/५ वर्ष) डिजिटल मेटाडेटामा प्रविष्ट गरिनुपर्दछ ।',
        ],
        [
          '२. QR कोड हस्तान्तरण स्क्यान र क्रमिक डिजिटाइजेसन',
          'प्रत्येक भौतिक मिसिलको गातामा QR स्टिकर टाँसी फाइल एक टेबुलबाट अर्को टेबुल वा अभिलेख कोठामा सर्दा मोबाइल/स्क्यानरबाट स्क्यान गर्ने (जसले फाइल अहिले कसको जिम्मामा छ सेकेन्डमै देखाओस्) र अति प्रयोग हुने पुराना अभिलेख स्क्यान गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'मानक वर्गीकरण कोड, मेटाडेटा र QR स्क्यान हस्तान्तरणले ‘फाइल हरायो’ भन्ने प्रशासनिक विकृति समाप्त गर्दछ ।',
    },
    rubric: [
      ['Designed uniform subject classification, Citizen-ID/PAN metadata, and retention tags.', 'मानक विषय कोड, नागरिकता/PAN मेटाडेटा र धुल्याउने अवधि वर्गीकरण लेखिएको ।'],
      ['Proposed physical-cover QR custody scans on every desk handoff plus gradual scanning.', 'मिसिल गातामा QR स्क्यान हस्तान्तरण र क्रमिक स्क्यानिङ उपाय समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4105',
    subject: 'Outsourcing & Vendor SLAs',
    marks: 5,
    sourceTitle: 'Public Procurement Act 2063 (Service Outsourcing Rules) & Labor Act 2074',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Managing Outsourced Public Services: Security, Cleaning & IT Maintenance Vendor SLAs',
      question:
        'Ministries and hospitals increasingly outsource security guards, sanitation, cafeteria, and IT maintenance—yet suffer dirty toilets, unpaid outsourced workers, or vendor lock-in. Outline strong Outsourcing Governance & SLA controls.',
      introduction:
        'Outsourcing delegates execution—never institutional responsibility for hygiene, labor justice, or cybersecurity.',
      sections: [
        [
          '1. Outcome-Based SLAs & Zero-Exploitation Labor Clauses',
          'Draft contracts tied to measurable **service outcomes** (hourly washroom hygiene scores, 99.5% IT uptime, response minutes) rather than passive headcount alone; verify monthly bank payroll slips plus Social Security Fund (SSF) / minimum-wage compliance under the Labor Act 2074 before paying vendor invoices so agencies never profit off exploited janitors or guards.',
        ],
        [
          '2. Preventing IT Vendor Lock-In & Ensuring Continuity',
          'In IT outsourcing, mandate source-code/database ownership vesting in the Government, open API documentation, strict non-disclosure clauses, clean Exit/Handover transition periods, and penalty deductions (*LD*) directly off monthly SLA scorecards.',
        ],
      ],
      conclusion:
        'Outcome SLAs, verified Labor-Act payroll checks, and full government IP ownership make outsourcing accountable and ethical.',
    },
    ne: {
      title: 'आउटसोर्सिङ सेवा व्यवस्थापन (सुरक्षा, सरसफाइ र IT): SLA र श्रम अधिकार अनुपालना',
      question:
        'सरकारी अस्पताल र मन्त्रालयमा सरसफाइ, सुरक्षा र IT सेवा आउटसोर्सिङ गर्दा गुणस्तर कमजोर हुने, कामदारले न्यून ज्याला नपाउने र IT भेन्डरमाथि एकाधिकार (Lock-in) हुने समस्या छ । नियमनका उपाय लेख्नुहोस् ।',
      introduction:
        'सेवा करारमा दिँदैमा स्वच्छता, डेटा सुरक्षा र मजदुर न्यायप्रतिको राज्यको दायित्व समाप्त हुँदैन ।',
      sections: [
        [
          '१. नतिजा–आधारित SLA र श्रम ऐन २०७४ को कडा पालना',
          'जनशक्ति सङ्ख्या मात्र होइन सफा शौचालय, अपटाइम (९९.५%) र प्रतिकार्य समयजस्ता मापनयोग्य नतिजा SLA मा भुक्तानी आबद्ध गर्ने; ठेकेदारलाई मासिक बिल भुक्तानी दिनुअगावै कामदारको बैङ्क तलब र सामाजिक सुरक्षा कोष (SSF) दाखिला प्रमाण अनिवार्य रुजु गरिनुपर्दछ ।',
        ],
        [
          '२. IT भेन्डर एकाधिकार (Lock-in) र डेटा सुरक्षा रोकथाम',
          'IT आउटसोर्सिङमा सोर्स–कोड र डेटाबेसको पूर्ण स्वामित्व सरकारमै राख्ने, खुला API डकुमेन्टेसन, गोपनीयता सम्झौता (NDA), ठेक्का सकिँदाको सहज हस्तान्तरण सर्त र मासिक SLA नतिजाअनुसार स्वतः कटौती हुने दण्ड लागु गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'मापनयोग्य SLA, बैङ्क–प्रमाणित श्रमिक ज्याला जाँच र सरकारी डेटा स्वामित्वले आउटसोर्सिङलाई गुणस्तरीय र नैतिक बनाउँछ ।',
    },
    rubric: [
      ['Tied payments to measurable hygiene/uptime SLAs plus Labor Act SSF/bank payroll proof.', 'मापनयोग्य SLA र श्रम ऐनअनुसार SSF/बैङ्क तलब प्रमाणमा भुक्तानी आबद्ध गरिएको ।'],
      ['Protected IT government IP/source ownership, NDA, and clean exit handover clauses.', 'IT सोर्सकोड/डेटा स्वामित्व, NDA र सहज बहिर्गमन सर्त समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4106',
    subject: 'Surge & Seasonal Capacity Planning',
    marks: 5,
    sourceTitle: 'Service Operations & Peak-Load Management Standards',
    sourcePath: GG_PDF,
    en: {
      title: 'Managing Predictable Seasonal Crowds: Tax Deadlines, University Admissions & Ashadh Renewals',
      question:
        'Every Ashadh, Poush tax deadline, Dashain travel rush, or SEE/TU transcript season overwhelms counters and crashes government servers. Outline proactive seasonal surge-management strategies.',
      introduction:
        'Waiting until predictable annual peaks collapse servers and lobbies every single year is planning negligence—not unforeseen emergency.',
      sections: [
        [
          '1. Smoothing Demand Ahead of Peak Cliffs',
          'Stagger license/tax/vehicle renewals evenly by birth month, vehicle plate digit, or alphabetical PAN block instead of one national Ashadh 31 cliff; offer early-bird online discounts/zero-fee digital portals in Jestha; and run SMS countdown nudges weeks before deadlines.',
        ],
        [
          '2. Elastic Capacity & Pre-Scaled IT Stress Testing',
          'Auto-scale GIDC cloud server bandwidth and run load tests 30 days ahead of SEE results or tax deadlines; temporarily cross-deploy back-office clerks onto extra extended-shift reception counters (morning 8–10 and evening 4–6) during predictable 3-week surges.',
        ],
      ],
      conclusion:
        'Staggered renewal calendars, elastic IT stress-testing, and cross-trained extended-hour counters defeat predictable seasonal gridlock.',
    },
    ne: {
      title: 'मौसमी र आवधिक भीडभाड व्यवस्थापन: कर म्याद, नतिजा/भर्ना र असार नवीकरण चाप',
      question:
        'प्रत्येक वर्ष पुस/असारको कर म्याद, दशैँ र नतिजा प्रकाशनका बेला सरकारी सर्भर क्र्यास हुने र काउन्टरमा थामिनसक्नु भीड लाग्ने गर्दछ । पूर्वानुमानयोग्य मौसमी चाप व्यवस्थापन गर्ने रणनीति लेख्नुहोस् ।',
      introduction:
        'हरेक वर्ष एउटै मितिमा दोहोरिने भीडभाडलाई आकस्मिक सङ्कट भन्न मिल्दैन—यो अग्रिम क्षमता योजनाको कमजोरी हो ।',
      sections: [
        [
          '१. चाप वितरण (Demand Staggering) र अग्रिम प्रोत्साहन',
          'सबै नवीकरण र कर असार ३१ मै थुपार्नुको सट्टा जन्म महिना वा नम्बर प्लेटको अन्तिम अङ्कअनुसार वर्षभरि बाँड्ने, अनलाइन अग्रिम नवीकरणमा सहुलियत र म्यादअगावै SMS सचेतना पठाउनुपर्दछ ।',
        ],
        [
          '२. लचिलो जनशक्ति, विस्तारित समय र सर्भर लोड परीक्षण',
          'नतिजा र कर म्यादको ३० दिनअगावै GIDC सर्भरको लोड परीक्षण र क्षमता विस्तार (Auto-scaling) गर्ने तथा उच्च चापका ३ हप्ता ब्याक–अफिसका बहु–दक्ष कर्मचारीलाई बिहान–बेलुका थप सिफ्ट काउन्टरमा परिचालन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'चक्रिय म्याद वितरण, अग्रिम सर्भर लोड परीक्षण र अतिरिक्त सिफ्टले वार्षिक भीडभाड र प्रणाली अवरोध अन्त्य गर्दछ ।',
    },
    rubric: [
      ['Proposed staggered renewal calendars (birth month/plate) and early-bird online incentives.', 'म्याद बाँडफाँड (जन्म महिना/प्लेट) र अग्रिम डिजिटल प्रोत्साहन सुझाइएको ।'],
      ['Included pre-peak GIDC server stress tests and cross-trained extended counter shifts.', 'अग्रिम सर्भर लोड परीक्षण र विस्तारित सिफ्ट जनशक्ति परिचालन समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4107',
    subject: 'Grievance Redress Loops',
    marks: 5,
    sourceTitle: 'Good Governance Act 2064 (Sec. 28) & Hello Sarkar Directives',
    sourcePath: GG_PDF,
    en: {
      title: 'Closing the Loop on Citizen Grievances (*Hello Sarkar* & Municipal *Gunaso* Portals)',
      question:
        'Citizens routinely get formal copy-pasted replies ("forwarded to concerned unit") from *Hello Sarkar* and local *Gunaso* portals while underlying broken services continue unchanged. How do offices convert complaint tickets into root-cause reform?',
      introduction:
        'Logging tickets rapidly without citizen-verified closure or systemic pattern analysis breeds cynicism instead of trust.',
      sections: [
        [
          '1. Citizen-Verified Closure & Meaningful SLA Discipline',
          'Ban closing any *Hello Sarkar* or *Palika Gunaso* ticket solely upon "letter forwarded"—require verifiable action proof (photo, receipt, decision notice) plus a citizen satisfaction callback/OTP confirmation before marking a complaint resolved.',
        ],
        [
          '2. Monthly Root-Cause Analytics & Policy Feedback',
          'Categorize incoming tickets by service type, ward, and bottleneck desk monthly; wherever 20+ complaints hit the same issue (e.g., broken water billing app or stalled birth certificate sync), trigger mandatory Process Simplification rather than answering identical tickets forever.',
        ],
      ],
      conclusion:
        'Citizen-confirmed ticket closure paired with monthly root-cause process fixes turns complaint portals into continuous service-improvement radars.',
    },
    ne: {
      title: 'नागरिक गुनासो व्यवस्थापन (हेलो सरकार र स्थानीय गुनासो पोर्टल): औपचारिकताबाट मूल कारण समाधान',
      question:
        'हेलो सरकार र स्थानीय गुनासो पोर्टलमा आएका उजुरीमा ‘सम्बन्धित शाखामा पठाइएको’ भनी टालटुले जवाफ दिई फाइल बन्द गर्ने प्रवृत्ति छ । गुनासोलाई प्रणाली सुधारमा रूपान्तरण गर्ने कार्यविधि लेख्नुहोस् ।',
      introduction:
        'गुनासो दर्ता गर्ने तर समस्या समाधान नगरी टिकट बन्द गरिदिने अभ्यासले नागरिकको राज्यप्रतिको विश्वास झन् घटाउँछ ।',
      sections: [
        [
          '१. नागरिक–प्रमाणित समाधान (Verified Closure) मापदण्ड',
          '‘पत्र पठाइयो’ वा ‘ध्यानाकर्षण भयो’ भन्ने जस्ता वाक्यांशबाट गुनासो बन्द गर्न निषेध गरी ठोस कामको प्रमाण (फोटो, रसिद वा निर्णय) अपलोड तथा सेवाग्राहीको सन्तुष्टि पुष्टिपछि मात्र गुनासो फर्स्यौट मानिनुपर्दछ ।',
        ],
        [
          '२. मासिक मूल–कारण विश्लेषण (Root-Cause Analytics) र सुधार',
          'महिनाको अन्त्यमा कुन शाखा वा वडामा एउटै प्रकृतिको गुनासो दोहोरियो भनी वर्गीकरण विश्लेषण गर्ने र दोहोरिने समस्या (जस्तै सफ्टवेयर त्रुटि वा ढिलो काउन्टर) मा कार्यप्रक्रिया नै सच्याउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सेवाग्राही–प्रमाणित फर्स्यौट र मासिक मूल–कारण विश्लेषणले गुनासो पोर्टललाई निरन्तर प्रशासनिक सुधारको इन्जिन बनाउँछ ।',
    },
    rubric: [
      ['Banned "letter forwarded" closures in favor of proof + citizen-confirmed resolution.', '‘पत्र पठाइयो’ भनी बन्द गर्न रोकी प्रमाण र सेवाग्राही पुष्टि अनिवार्य लेखिएको ।'],
      ['Proposed monthly thematic grievance analytics triggering root-cause process redesign.', 'मासिक दोहोरिने गुनासो विश्लेषण र प्रणालीगत सुधार लुप समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4108',
    subject: 'Civil Service Induction & Probation',
    marks: 5,
    sourceTitle: 'Civil Service Act 2049 (Sec. 16 Probation) & NASC Induction Standards',
    sourcePath: CSA_PDF,
    en: {
      title: 'Structuring Probation (*Parikshan Kal*) & Mentoring for Newly Recruited Civil Servants',
      question:
        'Freshly recommended PSC officers (*Section Officers*, *Nayab Subbas*, *Kharidars*) often enter busy offices without structured onboarding—left learning *Tippani*, *Darta*, and ethics through trial and error. Design a rigorous 6–12 month Probation & Mentoring framework.',
      introduction:
        'The first year in service shapes lifelong work ethics, legal rigor, and citizen empathy—making structured probation critical.',
      sections: [
        [
          '1. Structured Onboarding & Multi-Desk Rotation',
          'During the statutory 6-month (women) / 1-year (men) probation (*Parikshan Kal*, CSA Sec. 16), combine foundational NASC/provincial induction (statutes, SuTRA/LMBIS/e-GP, ethics) with mandatory short rotations across Administration, Planning/Procurement, Accounts, and Citizen Frontline desks.',
        ],
        [
          '2. Assigned Mentor Officers & Meaningful Probation Confirmation',
          'Pair each probationer with an experienced vetted Mentor Officer reviewing sample *Tippanis* and citizen communication weekly; evaluate attitude, punctuality, legal accuracy, and teamwork rigorously at 6/12 months before confirming permanent appointment rather than treating confirmation as automatic.',
        ],
      ],
      conclusion:
        'Cross-desk probation rotations, dedicated mentors, and merit-gated confirmation launch ethical, confident public administrators.',
    },
    ne: {
      title: 'नवनियुक्त कर्मचारीको परीक्षणकाल (Parikshan Kal) र मेन्टरिङ प्रणालीको सुदृढीकरण',
      question:
        'लोक सेवा आयोगबाट सिफारिस भई आउने नयाँ अधिकृत, नायब सुब्बा र खरिदारलाई व्यवस्थित अभिमुखीकरण र मेन्टरिङ नदिई सिधै काममा लगाउँदा सिकाइ कमजोरी र त्रुटि हुने गर्दछ । प्रभावकारी परीक्षणकाल ढाँचा लेख्नुहोस् ।',
      introduction:
        'सेवाको पहिलो वर्षमा बन्ने कार्यशैली, कानुनी संवेदनशीलता र नागरिकप्रतिको व्यवहारले नै कर्मचारीको सम्पूर्ण सेवा जीवनको दिशा तय गर्दछ ।',
      sections: [
        [
          '१. व्यवस्थित अभिमुखीकरण र बहु–शाखा रोटेसन',
          'निजामती सेवा ऐन दफा १६ बमोजिमको परीक्षणकाल (महिला ६ महिना / पुरुष १ वर्ष) मा NASC/तालिम केन्द्रको कानुनी–प्रणाली प्रशिक्षणसँगै प्रशासन, योजना/खरिद, लेखा र नागरिक अग्र–काउन्टरमा अनिवार्य रोटेसन अभ्यास गराउनुपर्दछ ।',
        ],
        [
          '२. मेन्टर अधिकृत र सार्थक स्थायीकरण मूल्याङ्कन',
          'प्रत्येक प्रशिक्षार्थीलाई अनुभवी मेन्टर अधिकृतको निगरानीमा राखी टिप्पणी लेखन, मस्यौदा र सेवाग्राही व्यवहारको साप्ताहिक मार्गदर्शन दिने तथा आचरण, समयपालना र कार्यसम्पादन परीक्षणपछि मात्र स्थायीकरण गर्ने संस्कार बसालिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'बहु–शाखा रोटेसन, समर्पित मेन्टर र परीक्षणपछिको स्थायीकरणले सक्षम र नैतिकवान् नयाँ पुस्ताको प्रशासन तयार पार्दछ ।',
    },
    rubric: [
      ['Referenced CSA Sec. 16 probation window, NASC induction, and cross-desk rotations.', 'दफा १६ को परीक्षणकाल अवधि, आधारभूत तालिम र बहु–शाखा रोटेसन उल्लेख गरिएको ।'],
      ['Proposed vetted Mentor pairing plus non-automatic confirmation evaluation.', 'मेन्टर अधिकृत मार्गदर्शन र कार्यसम्पादन जाँचेर मात्र स्थायीकरण गर्ने सुधार समेटिएको ।'],
    ],
  }),
];
