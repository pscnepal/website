import { p4Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const GG_PDF = '/materials/good-governance-act-2064.pdf';
const CSA_PDF = '/materials/civil-service-act-2049.pdf';
const LGOA_PDF = '/materials/local-government-operation-act-2074.pdf';
const FIN_PDF = '/materials/public-procurement-fiscal-act.pdf';
const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';
const NS_PDF = '/materials/psc-nayab-subba-syllabus.pdf';
const SO_PDF = '/materials/psc-section-officer-syllabus.pdf';
const HERITAGE_PDF = '/materials/nepal-parichaya-culture-heritage.pdf';
const CORR_PDF = '/materials/corruption-prevention-act-2059.pdf';

export const PAPER_4_BATCH_L_QUESTIONS: WrittenQuestion[] = [
  p4Q({
    id: 'PSC-WR-4336',
    subject: 'Frontline Service Delivery',
    marks: 10,
    sourceTitle: 'Good Governance Act 2064 & Digital Citizen Charter Standards',
    sourcePath: GG_PDF,
    en: {
      title: 'Designing Zero-Queue Digital Appointment & Token Systems for *Malpot* & *Yatayat* Smartcards',
      question:
        'Citizens arrive at Land Revenue (*Malpot*) and Transport Management (*Yatayat*) offices before dawn only to wait all day in chaotic crowds vulnerable to *Bichauliya* queue-jumping. Design an end-to-end digital appointment and time-slot token architecture.',
      introduction:
        'Chaotic manual queues breed frustration, crowd stress, and broker manipulation; predictable digital time-slots restore dignity and transparency.',
      sections: [
        [
          '1. Pre-Verified Online Booking & Time-Slotted Counter Routing',
          '**Nagarik App & Web Time-Slot Booking**: Require applicants to upload basic document scans (citizenship, *Lalpurja*, tax receipts) online 48 hours beforehand to receive a 30-minute physical window QR token—reserving 20% walk-in quota strictly for elders and rural offline citizens.',
          '**Pre-Arrival Document Completeness Screening**: Run automated checklist validation before issuing tokens so citizens never wait four hours only to be turned away over a missing stamp.',
        ],
        [
          '2. Live Queue Screens, SMS Alerts & Smartcard Print SLA',
          'Mount **Public Lobby Token Displays** synced with real-time desk SLA timers (max 15 minutes per deed/biometric file) while sending automated SMS alerts when Smartcard Licenses or *Lalpurja* prints are ready for collection or home courier.',
        ],
      ],
      conclusion:
        'Pre-screened online booking windows and live desk SLA dashboards eliminate dawn lines and squeeze out corridor middlemen.',
    },
    ne: {
      title: 'मालपोत र यातायात कार्यालयमा लाइनरहित डिजिटल समय-तालिका तथा टोकन प्रणालीको ढाँचा',
      question:
        'मालपोत र यातायात व्यवस्था कार्यालयमा सेवाग्राही बिहानैदेखि भीडमा उभिनुपर्ने र बिचौलियाले लाइन मिचेर काम गराइदिने विकृति छ । लाइनरहित डिजिटल समय-तालिका (Appointment) र टोकन प्रणालीको खाका तयार पार्नुहोस् ।',
      introduction:
        'अव्यवस्थित भीडले सेवाग्राहीलाई सास्ती र कर्मचारीमाथि अनावश्यक दबाब बढाउँछ भने बिचौलियालाई पैसा असुल्ने मौका दिन्छ ।',
      sections: [
        [
          '१. पूर्व-जाँचसहितको अनलाइन समय-तालिका र टोकन',
          '**नागरिक एप र अनलाइन स्लट बुकिङ**: लिखत वा लाइसेन्स बायोमेट्रिकका लागि अनलाइन कागजात अपलोड गरेपछि ३०-मिनेटको निश्चित समय-तालिका (QR Token) दिने र ज्येष्ठ नागरिक तथा दुर्गमका लागि २० प्रतिशत वाक-इन कोटा छुट्याउनुपर्छ ।',
          '**कागजात पूर्व-परीक्षण**: टोकन जारी हुनुअघि नै आवश्यक रसिद र प्रमाण अपलोड भएको प्रणालीले रुजु गर्दा कागजात नपुगेर रित्तो हात फर्कनुपर्ने समस्या हट्छ ।',
        ],
        [
          '२. लाइभ टोकन डिस्प्ले र स्मार्टकार्ड तयारी एसएमएस',
          'प्रतीक्षालयमा डिजिटल स्क्रिन जडान गरी प्रतिफाइल १५ मिनेटको सेवास्तर अनुगमन गर्नुपर्छ र **स्मार्टकार्ड वा लालपुर्जा तयार हुनासाथ एसएमएस वा हुलाक डेलिभरी** बाट बुझाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'पूर्व-जाँच र समय-सीमित डिजिटल टोकनले कार्यालयको अनावश्यक भीडभाड हटाई सम्मानजनक र छिटो सार्वजनिक सेवा सुनिश्चित गर्छ ।',
    },
    rubric: [
      ['Designs pre-verified QR slot booking with senior/remote walk-in quota', 'पूर्व-जाँचसहित QR समय-तालिका र ज्येष्ठ/दुर्गम वाक-इन कोटा राखेको'],
      ['Integrates waiting-hall token displays and SMS card-readiness alerts', 'प्रतीक्षालय डिजिटल टोकन र कार्ड तयारी एसएमएस प्रणाली जोडेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4337',
    subject: 'Modern HR & Operations Management',
    marks: 5,
    sourceTitle: 'Good Governance Rules & Contractual Technical Oversight',
    sourcePath: CSA_PDF,
    en: {
      title: 'Managing Hybrid Technical Consultants & Verifiable Deliverable Timesheets',
      question:
        'Ministries and municipal IT/engineering cells rely on external specialists working off-site who bill full monthly man-days without verifiable output logs. Design a deliverable-linked remote oversight protocol.',
      introduction:
        'Rigid physical-seat attendance fails to measure intellectual output, while unverified remote billing invites phantom timesheets.',
      sections: [
        [
          '1. Output-Milestone Contracts Over Pure Attendance Billing',
          '**Sprint-Based Deliverable Ledgers**: Break consultancy terms into bi-weekly concrete artifacts (CAD structural drawings, Git commits, GIS shapefiles, legal review drafts) logged in GIOMS/project repositories.',
          '**Daily Activity & Version-History Logs**: Require remote ICT/GIS consultants to maintain version-controlled commits and attend weekly recorded standups before monthly invoice sign-off.',
        ],
        [
          '2. Dual Verification & Conflict-of-Interest Disclosures',
          'Require **Technical Supervisor Sign-Off** verifying deliverable acceptance alongside non-overlapping full-time disclosures before Accounts releases fee disbursements.',
        ],
      ],
      conclusion:
        'Version-controlled sprint deliverables and supervisor acceptance sign-offs ensure accountability without stifling remote specialist flexibility.',
    },
    ne: {
      title: 'हाइब्रिड/दूरस्थ प्राविधिक परामर्शदाता व्यवस्थापन र प्रमाणयोग्य कार्य-प्रतिवेदन प्रणाली',
      question:
        'मन्त्रालय र पालिकाका आईटी तथा इन्जिनियरिङ शाखामा कार्यालयबाहिर बसेर काम गर्ने परामर्शदाताले ठोस नतिजा नदेखाइ पूरा महिनाको पारिश्रमिक दाबी गर्ने जोखिम छ । प्रतिफल-आधारित सुपरिवेक्षण कार्यविधि बनाउनुहोस् ।',
      introduction:
        'बौद्धिक तथा प्राविधिक कामको मूल्याङ्कन हाजिरी पुस्तिकामा सही गरेर मात्र हुँदैन; प्रमाणित डिजिटल आउटपुट नै वास्तविक मापदण्ड हुनुपर्छ ।',
      sections: [
        [
          '१. उपस्थितिभन्दा प्रतिफल-आधारित कार्य-तालिका',
          '**पाक्षिक नतिजा अभिलेख (Sprint Log)**: परामर्श कार्यलाई दुई-हप्ते ठोस नतिजा (जस्तै: क्याड डिजाइन, सफ्टवेयर कोड कमिट, जीआईएस नक्सा वा कानुनी मस्यौदा) मा विभाजन गरी परियोजना पोर्टलमा अपलोड गर्नुपर्छ ।',
          '**साप्ताहिक प्रगति समीक्षा र भर्सन लग**: टाढाबाट काम गर्ने विज्ञले साप्ताहिक अनलाइन समीक्षा बैठकमा सहभागी भई कामको भर्सन इतिहास पेश गर्नुपर्छ ।',
        ],
        [
          '२. दोहोरो प्राविधिक प्रमाणीकरणपछि मात्र भुक्तानी',
          'शाखा प्रमुखले गुणस्तर स्वीकार गरेको लिखित प्रमाण र अन्यत्र पूर्णकालीन नखटिएको स्वघोषणा रुजु भएपछि मात्र लेखा शाखाले मासिक बिल पास गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'भर्सन-नियन्त्रित नतिजा र प्राविधिक स्वीकृतिले दूरस्थ विशेषज्ञ सेवामा लचकतासँगै पूर्ण जवाफदेहिता कायम राख्छ ।',
    },
    rubric: [
      ['Ties consultant payouts to deliverable sign-offs and milestone outputs', 'परामर्शदाताको भुक्तानी स्पष्ट प्रतिफल र माइलस्टोन प्रमाणीकरणमा जोडेको'],
      ['Prevents double-billing through verified attendance and Git/field logs', 'उपस्थिति तथा कार्य-प्रगति अभिलेख भिडाई दोहोरो भुक्तानी रोकेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4338',
    subject: 'Inclusive Frontline Administration',
    marks: 5,
    sourceTitle: 'Constitution Art. 38–42 & Senior Citizens / Disability Rights Acts',
    sourcePath: CONST_PDF,
    en: {
      title: 'Running Dignified Senior Citizen, Pregnant & Disability Priority Windows (*Prathamikta Kaksha*)',
      question:
        'Despite legal mandates, elderly pensioners, wheelchair users, and pregnant mothers often climb steep stairs to third-floor offices or wait helplessly at standard counters. Design an operational *Prathamikta Kaksha* (Priority Cell) standard.',
      introduction:
        'Physical accessibility and compassionate triage transform constitutional social-inclusion pledges into daily reality at every government counter.',
      sections: [
        [
          '1. Ground-Floor One-Stop Accessibility & Dedicated Liaison',
          '**Ground-Floor Barrier-Free Desk**: Locate the *Prathamikta Kaksha* strictly on the ground floor with standardized 1:12 wheelchair ramps, tactile paths, clean seated waiting lounges, and accessible washrooms.',
          '**Reverse File-Routing ("Officer Comes Down")**: Assign a trained Frontline Assistant who carries applications upstairs for signatures so seniors and persons with disabilities never climb flights.',
        ],
        [
          '2. Priority Queue Flags & Sign-Language / Vernacular Support',
          'Embed **Auto-Priority Token Routing** on queue machines alongside basic Nepali Sign Language video-relay tablets and local-language audio prompts.',
        ],
      ],
      conclusion:
        'Ground-floor *Prathamikta Kakshas* where files travel upstairs instead of vulnerable citizens realize humane inclusive governance.',
    },
    ne: {
      title: 'ज्येष्ठ नागरिक, गर्भवती र अपाङ्गतामैत्री ‘प्राथमिकता कक्ष’ सञ्चालनको मानक कार्यविधि',
      question:
        'कानुनी व्यवस्था भए पनि ज्येष्ठ नागरिक, ह्वीलचेयर प्रयोगकर्ता र गर्भवती महिलाहरू तेस्रो तला उक्लनुपर्ने र सामान्य लाइनमा घण्टौँ उभिनुपर्ने अवस्था अझै छ । मर्यादित प्राथमिकता कक्ष सञ्चालनको मापदण्ड तयार पार्नुहोस् ।',
      introduction:
        'संवैधानिक समावेशिताको वास्तविक अनुभूति कार्यालयको भुइँतलामै उपलब्ध अपाङ्गतामैत्री पूर्वाधार र संवेदनशील सेवाप्रवाहबाट सुरु हुन्छ ।',
      sections: [
        [
          '१. भुइँतलामा एकद्वार पहुँच र ‘फाइल माथि जाने’ पद्धति',
          '**अवरोधरहित भुइँतला कक्ष**: प्राथमिकता कक्षलाई अनिवार्य रूपमा भुइँतलामा राखी १:१२ अनुपातको ऱ्याम्प, आरामदायी प्रतीक्षालय र अपाङ्गतामैत्री शौचालयको व्यवस्था गर्नुपर्छ ।',
          '**सेवाग्राही होइन, फाइल माथि लैजाने नियम**: तोकिएको सेवा सहायकले ज्येष्ठ नागरिक वा अशक्तको फाइल सम्बन्धित माथिल्ला शाखामा लगेर सही गराई ल्याउने व्यवस्था अनिवार्य गर्नुपर्छ ।',
        ],
        [
          '२. प्राथमिकता टोकन र दोभाषे सहायता',
          'टोकन मेसिनमै स्वतः प्राथमिकता स्लट र सांकेतिक भाषा भिडियो सहायता तथा स्थानीय भाषामा सहयोग उपलब्ध गराउनुपर्छ ।',
        ],
      ],
      conclusion:
        'भुइँतलामा प्राथमिकता कक्ष र फाइल कर्मचारीले बोकेर सदर गराउने अभ्यासले सार्वजनिक सेवालाई मानवीय र समावेशी बनाउँछ ।',
    },
    rubric: [
      ['Establishes dedicated Priority Desks with tactile ramps and interpreters', 'स्पर्श सङ्केत, र्‍याम्प र दोभाषेसहितको प्राथमिकता कक्ष व्यवस्था गरेको'],
      ['Mandates zero-queue token routing for elders, disabled, and pregnant citizens', 'ज्येष्ठ, अपाङ्ग र गर्भवतीलाई लाइनरहित टोकन र घरदैलो सेवा तोकेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4339',
    subject: 'Public Estate & Cost Control',
    marks: 5,
    sourceTitle: 'Financial Procedures Rules & Public Facility Management Norms',
    sourcePath: FIN_PDF,
    en: {
      title: 'Auditing Government Guest-House (*Atithi Griha*) & Official Quarters (*Awas*) Occupancy & Utility Bills',
      question:
        'District *Atithi Grihas* and ministerial *Awas* quarters often accumulate unpaid electricity/water arrears, host unauthorized political guests indefinitely, and lack room inventory control. Design a transparent guest-house and quarters audit SOP.',
      introduction:
        'Unaccounted public accommodation turns state hospitality assets into silent fiscal drains and rent-free patronage hubs.',
      sections: [
        [
          '1. Digital Check-In Registers & Strict Stay Ceilings',
          '**Travel-Order (*Kaj*) Linked Room Booking**: Permit *Atithi Griha* check-ins strictly upon verified official travel orders (*Kaj Adesh*) or approved diplomatic protocols, capping continuous stays at 7 days unless extended in writing.',
          '**Published Official Tariff & Instant Digital Receipts**: Collect standardized per-night room charges via SuTRA/CGAS QR vouchers directly to treasury revenue heads rather than informal caretaker cashbooks.',
        ],
        [
          '2. Official Quarters (*Awas*) Metered Utilities & Post-Transfer Vacation',
          'Require **Separate Sub-Metered Utility Billing** paid personally by occupants and mandate an **Automatic 15-Day Vacation Clearance** tying store *Barabujharath* and last salary release to physical quarters handover upon transfer or retirement.',
        ],
      ],
      conclusion:
        '*Kaj*-linked booking, digital room receipts, and metered *Awas* vacation locks eliminate ghost guests and unpaid utility arrears.',
    },
    ne: {
      title: 'सरकारी अतिथि गृह (Atithi Griha) र कर्मचारी आवास (Awas) को बसाइ, भाडा र बिजुली-पानी बिल लेखापरीक्षण',
      question:
        'जिल्लाका सरकारी अतिथि गृह र कर्मचारी आवासमा अनधिकृत व्यक्ति लामो समय बस्ने, बिजुली–पानीको बक्यौता थुप्रिने र सामान हराउने समस्या छ । पारदर्शी अतिथि गृह तथा आवास व्यवस्थापन कार्यविधि बनाउनुहोस् ।',
      introduction:
        'नियमनविहीन सरकारी आवास व्यवस्थापनले राज्यलाई अनावश्यक बिजुली–मर्मत खर्चको भार थप्नुका साथै सार्वजनिक सम्पत्तिको दुरुपयोग बढाउँछ ।',
      sections: [
        [
          '१. काज-आबद्ध डिजिटल दर्ता र बसाइ अवधि सीमा',
          '**काज आदेश र डिजिटल बिलिङ**: अतिथि गृहमा आधिकारिक काज पत्र वा स्वीकृत अतिथि मात्र अधिकतम ७ दिनसम्म बस्न पाउने नियम राखी तोकिएको शुल्क सरकारी खातामा क्यूआर रसिदमार्फत लिनुपर्छ ।',
          '**कोठा जिन्सी अभिलेख**: प्रत्येक कोठाको फर्निचर र सामग्री सूचीकृत गरी चेक-आउट हुँदा भण्डार शाखाले रुजु गर्नुपर्छ ।',
        ],
        [
          '२. आवासमा छुट्टै मिटर र सरुवा हुँदा १५-दिने खाली सर्त',
          'कर्मचारी आवासमा बसेका पदाधिकारीले **छुट्टै सब-मिटरको बिजुली–पानी आफैँ तिर्नुपर्ने** र सरुवा वा अवकाशको १५ दिनभित्र आवास नछोडेमा रमाना तथा अन्तिम तलब रोकिने व्यवस्था कडाइ गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'काज-आबद्ध बसाइ, छुट्टै युटिलिटी मिटर र सरुवा-आबद्ध आवास हस्तान्तरणले सरकारी गेस्टहाउस र क्वाटरको बेथिति अन्त्य गर्छ ।',
    },
    rubric: [
      ['Standardizes guest-house billing, meter logs, and transparent occupancy registers', 'अतिथिगृह शुल्क, मिटर अभिलेख र पारदर्शी बसाइ दर्ता अनिवार्य गरेको'],
      ['Separates official duty stays from private guest recovery charges', 'सरकारी कामको बसाइ र निजी पाहुनाको शुल्क असुली स्पष्ट छुट्याएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4340',
    subject: 'Digital Office Administration',
    marks: 5,
    sourceTitle: 'Government Integrated Office Management System (GIOMS) & Records Management Standards',
    sourcePath: NS_PDF,
    en: {
      title: 'Standardizing Official Email, Digital Archiving & GIOMS Folder Naming Conventions',
      question:
        'Staff frequently route sensitive correspondence through personal Gmail/WhatsApp accounts and save files on local desktops as "Final_v2_new.docx," losing institutional memory upon staff transfers. Establish an office-wide GIOMS & email governance SOP.',
      introduction:
        'Disorganized personal storage destroys auditability, leaks citizen data, and paralyzes offices whenever clerks transfer.',
      sections: [
        [
          '1. Mandatory `@gov.np` & GIOMS File Discipline',
          '**Zero Personal Email/Chat for Official Decisions**: Prohibit transmitting official orders, bid attachments, or citizen files via personal Gmail or social messengers; mandate NITC-hosted `@gov.np` accounts and GIOMS workflow routing.',
          '**Standardized File-Naming Taxonomy**: Enforce uniform folder trees (`FY / Division / Subject-Code / Date_RefNo_Topic_Status`) so any successor locates complete file chains in seconds.',
        ],
        [
          '2. Role-Based Shared Drives & Automated Daily Cloud Backups',
          'Migrate working folders off personal PC hard drives onto **Ministry/Palika Role-Based Network Drives** synced to GIDC backups with automated retention tags (5-year vs permanent archives).',
        ],
      ],
      conclusion:
        'Role-based GIOMS folders and uniform file-naming conventions protect institutional memory seamlessly across staff rotations.',
    },
    ne: {
      title: 'सरकारी इमेल (`@gov.np`), डिजिटल अभिलेख र जिओम्स (GIOMS) फाइल नामकरण मानकीकरण कार्यविधि',
      question:
        'कर्मचारीले सरकारी पत्राचार व्यक्तिगत जिमेल/ह्वाट्सएपबाट गर्ने र फाइल निजी कम्प्युटरमा जथाभावी नाममा राख्दा सरुवा भएपछि कार्यालयको अभिलेख नै हराउने समस्या छ । एकरूप डिजिटल अभिलेख मानक तयार पार्नुहोस् ।',
      introduction:
        'अव्यवस्थित व्यक्तिगत फाइल संकलनले संस्थागत स्मृति नष्ट पार्नुका साथै सूचना सुरक्षा र लेखापरीक्षणमा गम्भीर बाधा पुर्‍याउँछ ।',
      sections: [
        [
          '१. आधिकारिक इमेल र एकरूप फाइल नामकरण पद्धति',
          '**व्यक्तिगत माध्यम निषेध**: सरकारी आदेश, खरिद कागजात वा नागरिकका विवरण व्यक्तिगत इमेल वा च्याटमा नपठाई अनिवार्य `@gov.np` इमेल र GIOMS प्रणालीबाट मात्र पठाउनुपर्छ ।',
          '**मानक फाइल नामकरण ढाँचा**: सबै शाखामा `आर्थिक वर्ष / शाखा / विषय-कोड / मिति_च.नं._विषय` ढाँचामा फाइल राख्ने नियम लागू गर्दा नयाँ कर्मचारीले तुरुन्त फाइल भेट्टाउन सक्छन् ।',
        ],
        [
          '२. पद-आधारित साझा ड्राइभ र स्वचालित ब्याकअप',
          'व्यक्तिगत डेस्कटपको सट्टा **पद र शाखाअनुसारको केन्द्रीय नेटवर्क फोल्डर** प्रयोग गरी राष्ट्रिय सूचना प्रविधि केन्द्र (GIDC) को सुरक्षित सर्भरमा दैनिक ब्याकअप राख्नुपर्छ ।',
        ],
      ],
      conclusion:
        'मानक फाइल नामकरण र पद-आधारित साझा जिओम्स प्रणालीले कर्मचारी सरुवा हुँदासमेत कार्यालयको अभिलेख अखण्ड राख्छ ।',
    },
    rubric: [
      ['Enforces GIOMS digital workflow and role-based institutional email naming', 'GIOMS डिजिटल कार्यप्रवाह र पद-आधारित सरकारी इमेल नामकरण लागू गरेको'],
      ['Requires automated handoff archiving upon transfer or retirement', 'सरुवा वा अवकाशमा स्वचालित फाइल हस्तान्तरण अभिलेख व्यवस्था गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4341',
    subject: 'High-Volume Frontline Operations',
    marks: 5,
    sourceTitle: 'Passport Act 2076 & Ministry of Education NOC Service Standards',
    sourcePath: GG_PDF,
    en: {
      title: 'Handling Seasonal Mass Passport & No-Objection Letter (NOC) Surges Without Queue Collapse',
      question:
        'Before overseas intake deadlines or labor drives, thousands of students and youth overwhelm Passport desks and MOE No-Objection Letter (NOC) counters overnight, causing server crashes and corridor stampedes. Design a surge-capacity management plan.',
      introduction:
        'Predictable seasonal spikes require elastic capacity, decentralized pre-enrollment, and cloud auto-scaling rather than emergency firefighting.',
      sections: [
        [
          '1. Decentralized Biometric Hubs & Cloud Load-Balancing',
          '**Auto-Scaling Cloud Queues & Asynchronous Submissions**: Host pre-enrollment and NOC applications on auto-scaling cloud servers using asynchronous batch uploads rather than letting thousands hit live database locks at 10:00 AM.',
          '**Extended Shift Counters & Palika/District Facilitation**: During peak April–August student waves, open 7 AM–7 PM double shifts and authorize provincial/district offices to process routine university NOC verifications digitally.',
        ],
        [
          '2. Prepaid Home Courier & Transparent SMS Turnaround',
          'Eliminate double physical visits by defaulting finished e-Passports and QR-signed NOC PDFs to **Digital Self-Download or Insured Postal Home Delivery**.',
        ],
      ],
      conclusion:
        'Cloud auto-scaling, double shifts during peak months, and digital/courier delivery eliminate seasonal passport and NOC chaos.',
    },
    ne: {
      title: 'मौसमी राहदानी र वैदेशिक अध्ययन अनुमतिपत्र (NOC) चाप व्यवस्थापन तथा भीड नियन्त्रण योजना',
      question:
        'विदेशी विश्वविद्यालय भर्ना र वैदेशिक रोजगारीको सिजनमा राहदानी र एनओसी शाखामा हजारौँ युवाको भीड थाम्न नसकी सर्भर क्र्यास र धकेलाधकेल हुने गर्छ । अत्यधिक चाप व्यवस्थापन कार्ययोजना बनाउनुहोस् ।',
      introduction:
        'हरेक वर्ष दोहोरिने मौसमी चापलाई आकस्मिक संकट मान्नुको सट्टा लचकदार प्रविधि र दोहोरो सिफ्टबाट व्यवस्थित गर्न सकिन्छ ।',
      sections: [
        [
          '१. विकेन्द्रित सेवा केन्द्र र क्लाउड क्षमता विस्तार',
          '**अटो-स्केलिङ क्लाउड र असिंक्रोनस आवेदन**: बिहान १० बजे एकैपटक सर्भर खुल्ने प्रणाली हटाई २४ घण्टै खुला रहने अटो-स्केलिङ अनलाइन आवेदन र क्रमिक टोकन प्रणाली चलाउनुपर्छ ।',
          '**दोहोरो सिफ्ट र प्रादेशिक विकेन्द्रीकरण**: वैशाख–भदौको उच्च चापमा बिहान ७ देखि साँझ ७ बजेसम्म दुई सिफ्ट सेवा चलाउँदै सामान्य एनओसी प्रमाणीकरण प्रदेश तहबाटै गरिदिनुपर्छ ।',
        ],
        [
          '२. अनलाइन डाउनलोड र हुलाक होम-डेलिभरी',
          'अध्ययन एनओसी शतप्रतिशत क्यूआर-सहितको अनलाइन पीडीएफ र राहदानी हुलाक/कुरियरमार्फत घरमै पठाउँदा कार्यालय आउने दोहोरो भीड आधा घट्छ ।',
        ],
      ],
      conclusion:
        'लचकदार सर्भर, दोहोरो सिफ्ट र अनलाइन/हुलाक वितरणले राहदानी तथा एनओसी सेवामा देखिने मौसमी अराजकता अन्त्य गर्छ ।',
    },
    rubric: [
      ['Plans seasonal biometric surge counters and extended shift rosters', 'मौसमी चापअनुसार अतिरिक्त बायोमेट्रिक काउन्टर र सिफ्ट तालिका बनाएको'],
      ['Uses pre-verification checklists to stop repeat counter visits', 'कागजात पूर्व-परीक्षण सूचीबाट दोहोरो काउन्टर धाउनुपर्ने अवस्था रोकेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4342',
    subject: 'Municipal Asset Disposal & Auctions',
    marks: 5,
    sourceTitle: 'Financial Procedures Rules — Obsolete Store Disposal (Lilaami)',
    sourcePath: FIN_PDF,
    en: {
      title: 'Organizing Transparent Public Land, Timber & Unused Asset Auctions Inside *Palikas*',
      question:
        'Condemned municipal tractors, scrap transformers, unclaimed impound vehicles, and fallen timber rust away in yards for years—or get sold quietly via rigged paper auctions to insiders. Establish a transparent *Palika Lilaami* SOP.',
      introduction:
        'Delayed asset disposal destroys salvage value while opaque sealed-box auctions invite syndicate price suppression.',
      sections: [
        [
          '1. Annual Depreciation Triage & Independent Valuation',
          '**Mandatory *Jinsi* Scrap Triage Committee**: Every Shrawan, inspect non-functional equipment older than economic lifespan, formally condemn unrepairable lots via technical valuation (*Lilaami Mulyankan*) pegged to scrap/market indices.',
          '**Mandatory Open Viewing & Lot Cataloging**: Publish high-resolution photos, engine serial numbers, and reserve prices 21 days prior alongside three open inspection days in municipal yards.',
        ],
        [
          '2. Digital E-Bidding & Instant Treasury Settlement',
          'Conduct **Online E-Auctions or Live Video-Streamed Open Outcry Auctions** requiring 10% ConnectIPS earnest money beforehand and full treasury deposit within 7 days before gate pass release.',
        ],
      ],
      conclusion:
        'Annual *Jinsi* write-off calendars and e-auction open bidding maximize salvage revenue and clear cluttered municipal yards.',
    },
    ne: {
      title: 'स्थानीय तहका थोत्रा सवारी, काठ र प्रयोगविहीन सम्पत्तिको पारदर्शी लिलामी (Lilaami) कार्यविधि',
      question:
        'प्रयोगमा नआएका नगरका ट्याक्टर, पुराना कम्प्युटर, जफत सवारी र ढलेका काठ वर्षौँसम्म कम्पाउन्डमा सडेर खेर जाने वा मिलेमतोमा सस्तोमा बेचिने समस्या छ । पारदर्शी लिलामी कार्यविधि बनाउनुहोस् ।',
      introduction:
        'समयमै लिलामी नगर्दा सामग्रीको कवाडी मूल्यसमेत घट्छ भने गोप्य कागजी प्रक्रियाले सिन्डिकेटलाई फाइदा पुर्‍याउँछ ।',
      sections: [
        [
          '१. वार्षिक जिन्सी छँटनी र वैज्ञानिक मूल्याङ्कन',
          '**वार्षिक लिलामी पात्रो**: हरेक साउनमा मर्मत नहुने पुराना सामग्री प्राविधिक समितिबाट मूल्याङ्कन गरी प्रचलित बजार वा कवाडी दरअनुसार न्यूनतम लिलामी अंक तोक्नुपर्छ ।',
          '**खुला निरीक्षण र विस्तृत सूची**: लिलाम हुने सामग्रीको फोटो, इन्जिन नम्बर र विवरण २१ दिनअगावै सार्वजनिक गरी खरिदकर्तालाई ३ दिन प्रत्यक्ष हेर्ने अवसर दिनुपर्छ ।',
        ],
        [
          '२. अनलाइन ई-लिलामी वा प्रत्यक्ष प्रसारित डाँक बढाबढ',
          '१० प्रतिशत धरौटी अनलाइन जम्मा गरी **ई-लिलामी वा भिडियो प्रत्यक्ष प्रसारणसहित खुला डाँक बढाबढ** बाट उच्चतम बोलकबोलकर्तालाई बिक्री गरी रकम बैंक दाखिला भएपछि मात्र गेटपास दिनुपर्छ ।',
        ],
      ],
      conclusion:
        'वार्षिक लिलामी पात्रो र ई-लिलामी खुला प्रतिस्पर्धाले कम्पाउन्ड सफा राख्नुका साथै स्थानीय तहको गैरकर आम्दानी बढाउँछ ।',
    },
    rubric: [
      ['Follows Jinsi technical inspection before auction valuation and public notice', 'लिलामीअघि प्राविधिक मूल्याङ्कन र रीतपूर्वक सार्वजनिक सूचना प्रकाशन गरेको'],
      ['Mandates sealed/e-auction transparency and immediate scrap handover records', 'सिलबन्दी वा ई-लिलामी र सामग्री बुझबुझारथको पारदर्शी अभिलेख राखेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4343',
    subject: 'Workplace Safety & Facility Resilience',
    marks: 5,
    sourceTitle: 'DRRM Act 2074 & National Building Code Fire Safety Rules',
    sourcePath: NS_PDF,
    en: {
      title: 'Managing Multi-Hazard Evacuation Drills & Fire-Safety Wardens Inside Singha Durbar & District Secretariats',
      question:
        'Multi-story government complexes housing thousands of paper archives, LPG canteens, and overloaded server wiring rarely conduct real evacuation drills or maintain functional hydrants. Design a Secretariat Emergency Safety SOP.',
      introduction:
        'Earthquake aftershocks or electrical short-circuits in uninspected administrative complexes endanger both public servants and irreplaceable national records.',
      sections: [
        [
          '1. Floor-Wise Safety Wardens & Electrical/Fire Audits',
          '**Trained Floor Fire & Quake Wardens**: Designate two trained staff per wing responsible for clear unobstructed fire exits, quarterly extinguisher pressure checks, and guiding visiting citizens during alarms.',
          '**Eliminate Corridor Storage & Overloaded Extension Strips**: Ban piling archived files inside stairwells and run semi-annual thermographic electrical load audits across server/AC rooms.',
        ],
        [
          '2. Unannounced Semi-Annual Drills & Vital Record Vaulting',
          'Conduct **Semi-Annual Multi-Hazard Evacuation Drills** timed under 4 minutes to safe muster zones alongside fireproof/cloud backups of active land, citizenship, and treasury registries.',
        ],
      ],
      conclusion:
        'Clear stairwells, designated floor wardens, and semi-annual evacuation drills turn Secretariat buildings into resilient safe workplaces.',
    },
    ne: {
      title: 'सिंहदरबार र जिल्ला प्रशासन परिसरमा बहुप्रकोप निकासी अभ्यास (Evacuation Drill) तथा अग्नि सुरक्षा कार्यविधि',
      question:
        'पुरानो विद्युत् वायरिङ, ग्यास क्यान्टिन र कागजातका थुप्रो भएका बहुमञ्जिला सरकारी कार्यालयमा अग्नि सुरक्षा उपकरण र वास्तविक आपत्कालीन निकासी अभ्यासको अभाव छ । सरकारी परिसर सुरक्षा कार्यविधि बनाउनुहोस् ।',
      introduction:
        'विद्युतीय सर्ट-सर्किट वा भूकम्पको जोखिमबाट कर्मचारी, सेवाग्राही र अमूल्य राष्ट्रिय अभिलेख जोगाउन नियमित पूर्वाभ्यास र सुरक्षित निकास अनिवार्य छ ।',
      sections: [
        [
          '१. तल्लागत सुरक्षा वार्डन र विद्युत्-अग्नि परीक्षण',
          '**तालिमप्राप्त फ्लोर वार्डन**: प्रत्येक तलामा दुई जना कर्मचारीलाई सुरक्षा वार्डन तोकी आपत्कालीन भर्याङ खुला राख्ने, फायर एक्स्टिङगुइसरको म्याद जाँच्ने र सेवाग्राहीलाई सुरक्षित मार्ग देखाउने जिम्मा दिनुपर्छ ।',
          '**भर्याङमा फाइल राख्ने रोक र वायरिङ जाँच**: निकासी मार्गमा पुराना दराज वा फाइल राख्न निषेध गर्दै अर्धवार्षिक रूपमा सर्भर र एसीको विद्युतीय लोड परीक्षण गर्नुपर्छ ।',
        ],
        [
          '२. अर्धवार्षिक निकासी अभ्यास र अभिलेख सुरक्षा',
          'प्रत्येक छ महिनामा ४ मिनेटभित्र सुरक्षित खुला चौरमा पुग्ने **आकस्मिक निकासी अभ्यास** र महत्वपूर्ण अभिलेखको अग्नि-प्रतिरोधी तथा क्लाउड ब्याकअप सुनिश्चित गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'खुला निकासी मार्ग, फ्लोर वार्डन र अर्धवार्षिक अभ्यासले सरकारी भवनलाई भूकम्प र आगलागीबाट सुरक्षित कार्यस्थल बनाउँछ ।',
    },
    rubric: [
      ['Organizes half-yearly evacuation drills, extinguisher checks, and exit audits', 'अर्धवार्षिक उद्धार अभ्यास, अग्नि-नियन्त्रक जाँच र निकास मार्ग लेखापरीक्षण गरेको'],
      ['Assigns floor wardens and waterproof backup protection for vital files', 'तल्ला सुरक्षा संयोजक र महत्त्वपूर्ण अभिलेखको जलरोधी सुरक्षा तोकेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4344',
    subject: 'Fleet & Logbook Auditing',
    marks: 5,
    sourceTitle: 'Financial Procedures Rules — Vehicle Maintenance & Logbook Controls',
    sourcePath: FIN_PDF,
    en: {
      title: 'Auditing Fuel, Mileage & Repair Workshop Bills for Municipal Ambulances & Fire Trucks',
      question:
        'Municipalities and district health offices spend huge budgets on ambulance/fire-truck diesel and workshop repairs while emergency vehicles sit grounded due to phantom spare-part billing or private fuel siphoning. Design an audit-proof fleet control SOP.',
      introduction:
        'Unmonitored logbooks and cozy garage arrangements drain public fuel budgets while endangering emergency life-saving readiness.',
      sections: [
        [
          '1. GPS Telemetry + Fuel-Card Reconciliation',
          '**GPS Odometer Match Against Fuel Coupons**: Install tamper-proof GPS trackers and fuel-cap sensors on every ambulance, fire engine, and official SUV—requiring CGAS/SuTRA fuel vouchers to match GPS kilometers per liter before settlement.',
          '**Authorized Cashless Pump Cards**: Replace open paper chits with vehicle-linked digital fuel cards restricting fills strictly to vehicle tank capacity.',
        ],
        [
          '2. Pre-Repair Technical Inspection & Salvage Part Return',
          'Require **Independent Mechanical Engineer Inspection** before workshop repairs exceed Rs. 15,000, mandating physical return of replaced old batteries, tires, and alternators (*Badli Jinsi*) to stores before bill payment.',
        ],
      ],
      conclusion:
        'GPS mileage matching, vehicle-locked fuel cards, and mandatory return of replaced scrap parts end phantom fleet expenses.',
    },
    ne: {
      title: 'नगरपालिकाको एम्बुलेन्स, दमकल र सरकारी सवारीसाधनको इन्धन तथा मर्मत बिल लेखापरीक्षण कार्यविधि',
      question:
        'एम्बुलेन्स, दमकल र कार्यालयका सवारीमा नक्कली पार्टपुर्जा बिल र इन्धन चुहावटका कारण अत्यधिक मर्मत खर्च हुने तर विपद्का बेला गाडी बिग्रिएर थन्किने समस्या छ । छलीरहित सवारी तथा इन्धन नियन्त्रण कार्यविधि बनाउनुहोस् ।',
      introduction:
        'म्यानुअल लगबुक र ग्यारेजसँगको मिलेमतोले एकातिर इन्धन–मर्मत खर्च आकासिन्छ भने अर्कोतिर आकस्मिक सेवाको तयारी कमजोर हुन्छ ।',
      sections: [
        [
          '१. जीपीएस दूरी र डिजिटल इन्धन कार्ड मिलान',
          '**जीपीएस किलोमिटरसँग इन्धन भिडान**: सबै एम्बुलेन्स, दमकल र सरकारी गाडीमा जीपीएस ट्र्याकर जडान गरी गाडी गुडेको वास्तविक किलोमिटर र माइलेज अनुपात मिलेपछि मात्र इन्धन बिल पास गर्नुपर्छ ।',
          '**सवारी-लक्ड इन्धन कार्ड**: कागजी कुपन हटाई गाडीकै नम्बरमा आबद्ध डिजिटल फ्युल कार्डमार्फत ट्याङ्की क्षमताभित्र मात्र इन्धन भर्न मिल्ने बनाउनुपर्छ ।',
        ],
        [
          '२. मर्मतपूर्व प्राविधिक जाँच र पुरानो पार्ट्स फिर्ता नियम',
          'रु. १५ हजारमाथिको मर्मतअघि मेकानिकल इन्जिनियरको पूर्वस्वीकृति र **फेरिएका पुराना ब्याट्री, टायर र पार्टपुर्जा भण्डारमा फिर्ता दाखिला** गरेपछि मात्र ग्यारेजको बिल भुक्तानी गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'जीपीएस मिलान, डिजिटल फ्युल कार्ड र पुरानो पार्टपुर्जा फिर्ता अनिवार्य गर्दा सवारी मर्मत र इन्धनको बेथिति पूर्ण नियन्त्रण हुन्छ ।',
    },
    rubric: [
      ['Matches GPS mileage logs against fuel coupons and emergency dispatch slips', 'जीपीएस दूरी, इन्धन कुपन र आकस्मिक प्रेषण लगबुक नियमित भिडाएको'],
      ['Maintains preventive servicing logs and penalizes unauthorized diversion', 'नियमित मर्मत अभिलेख राखी गैर-आकस्मिक प्रयोगमा कारबाही तोकेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4345',
    subject: 'Federal HR & Field Readiness',
    marks: 5,
    sourceTitle: 'Civil Service Act 2049 & Employee Adjustment / Local Deployment',
    sourcePath: CSA_PDF,
    en: {
      title: 'Designing Practical Onboarding Playbooks for Newly Transferred Federal Staff in Rural Municipalities',
      question:
        'Newly recruited PSC officers and engineers posted to remote *Gaunpalikas* struggle with unfamiliar SuTRA accounting, Ward politics, and lack of housing—leading to rapid transfer requests and vacant remote posts. Design a 30-day Rural Onboarding Playbook.',
      introduction:
        'Structured operational support during the first month dramatically improves rural retention and prevents costly newbie compliance mistakes.',
      sections: [
        [
          '1. Pre-Arrival Logistics & 7-Day Digital/Legal Starter Kit',
          '**Guaranteed Decent Housing & Stipend Transparency**: Arrange safe municipal transit quarters and publish clear remote hardship allowances upfront so newcomers settle smoothly.',
          '**Role-Specific 7-Day Compliance Bootpack**: Provide a concise local binder covering Municipal Bylaws, LGOA 2074 checklists, SuTRA user credentials, active contract *Dharauti* statuses, and OAG *Beruju* flags.',
        ],
        [
          '2. Peer Buddy Pairing & 30-Day Executive Alignment',
          'Pair new CAOs/Engineers with **Experienced Neighboring-Palika Peer Mentors** while hosting an early Mayor/Chair–Staff expectation alignment briefing clarifying administrative vs political boundaries.',
        ],
      ],
      conclusion:
        'Decent transit housing, SuTRA compliance starter kits, and peer mentorship turn daunting remote postings into productive public service.',
    },
    ne: {
      title: 'दुर्गम गाउँपालिकामा खटिने नयाँ निजामती कर्मचारीका लागि ३०-दिने व्यावहारिक अभिमुखीकरण (Onboarding) ढाँचा',
      question:
        'लोकसेवाबाट पास भई वा सरुवा भई दुर्गम गाउँपालिका जाने नयाँ अधिकृत र प्राविधिकहरू सूत्र (SuTRA), स्थानीय राजनीति र आवासको कठिनाइले चाँडै सरुवा माग्ने गर्छन् । ३०-दिने व्यावहारिक अभिमुखीकरण पुस्तिकाको खाका बनाउनुहोस् ।',
      introduction:
        'कार्यस्थल प्रवेशको पहिलो महिनामै स्पष्ट कार्यविधि र न्यूनतम आवास–सहजीकरण मिल्यो भने दुर्गम सेवामा टिकाउपन र कार्यदक्षता उल्लेखनीय बढ्छ ।',
      sections: [
        [
          '१. आवास सुनिश्चितता र ७-दिने कानुनी–डिजिटल स्टार्टर किट',
          '**सुरक्षित आवास र दुर्गम भत्ता स्पष्टता**: पदस्थापनअघि नै सुरक्षित कर्मचारी आवास वा भाडा सहजीकरण तथा दुर्गम भत्ताको स्पष्ट तालिका उपलब्ध गराउनुपर्छ ।',
          '**स्थानीय कानुन र सूत्र प्रवेश प्याकेज**: पालिकाका ऐन–नियम, चालू ठेक्का अवस्था, बेरुजु सूची र SuTRA/PAMS प्रयोगकर्ता पहुँच पहिलो साताभित्रै हस्तान्तरण गर्नुपर्छ ।',
        ],
        [
          '२. अनुभवी सहकर्मी सल्लाहकार र ३०-दिने भूमिका स्पष्टता',
          'छिमेकी पालिकाका अनुभवी प्रमुख प्रशासकीय अधिकृत वा इन्जिनियरसँग **सहकर्मी मेन्टरसिप** जोड्दै जनप्रतिनिधि र कर्मचारीको कार्यक्षेत्र स्पष्ट गर्ने संयुक्त अभिमुखीकरण गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'आवास सहजीकरण, डिजिटल स्टार्टर किट र मेन्टरसिपले दुर्गम स्थानीय तहमा दक्ष जनशक्तिको स्थायित्व र मनोबल उच्च राख्छ ।',
    },
    rubric: [
      ['Provides localized SOP toolkits, statutory templates, and buddy mentoring', 'स्थानीय कार्यविधि पुस्तिका, नमुना ढाँचा र सिनियर मार्गदर्शन व्यवस्था गरेको'],
      ['Tracks 90-day rural service-integration checkpoints and local compliance', '९०-दिने दुर्गम कार्यसम्पादन माइलस्टोन र स्थानीय कानुन अभिमुखीकरण जोडेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4346',
    subject: 'Human Resource Welfare & Fairness',
    marks: 5,
    sourceTitle: 'Civil Service Act 2049 — Leave & Medical Protection Rules',
    sourcePath: CSA_PDF,
    en: {
      title: 'Managing Civil Servant Mental-Health Stress Leave & Compassionate Transfers Fairly',
      question:
        'Burnout, chronic illness, and post-disaster trauma among civil servants often go unaddressed until productivity collapses or informal VIP recommendations hijack medical/compassionate transfers. Establish a fair, stigma-free welfare SOP.',
      introduction:
        'Equitable medical and mental-health support preserves skilled civil service morale while preventing abuse of compassionate transfer quotas.',
      sections: [
        [
          '1. Confidential Wellness Support & Stress-Leave Pathways',
          '**Stigma-Free Medical Board Confidentiality**: Recognize certified psychological exhaustion and clinical depression explicitly under Medical Leave protections without disclosing diagnoses onto open office *Tippani* sheets.',
          '**Confidential Counseling Helplines**: Partner with civil service hospitals and provincial health academies to offer voluntary burnout and trauma debriefing after emergencies.',
        ],
        [
          '2. Objective Scoring for Compassionate Transfers',
          'Evaluate humanitarian transfers (cancer care, single-parent disability care, spousal unification) strictly via **Standardized Medical/Family Dependency Point Rubrics** verified by impartial Civil Service Medical Boards rather than political favors.',
        ],
      ],
      conclusion:
        'Confidential mental-health accommodations paired with transparent medical-point transfer scoring uphold compassion without patronage.',
    },
    ne: {
      title: 'कर्मचारीको मानसिक स्वास्थ्य बिदा र मानवीय संवेदनशील सरुवाको निष्पक्ष व्यवस्थापन कार्यविधि',
      question:
        'कार्यबोझ र तनावले कर्मचारीमा मानसिक थकान र गम्भीर रोग देखिँदा गोपनीयता नहुने, तर मानवीय सरुवाको कोटाचाहिँ भनसुनबाट दुरुपयोग हुने समस्या छ । निष्पक्ष कर्मचारी कल्याण कार्यविधि बनाउनुहोस् ।',
      introduction:
        'सबल निजामती सेवाका लागि कर्मचारीको शारीरिक तथा मानसिक स्वास्थ्यको सम्मान र मानवीय सरुवामा वस्तुगत न्याय अपरिहार्य हुन्छ ।',
      sections: [
        [
          '१. गोप्य मानसिक स्वास्थ्य सहायता र बिदा सुरक्षा',
          '**रोग विवरणको गोपनीयता**: मानसिक तनाव वा गम्भीर रोगको मेडिकल बिदा टिप्पणीमा रोगको संवेदनशील नाम सार्वजनिक नगरी गोप्य मेडिकल बोर्ड सिफारिसका आधारमा बिदा स्वीकृत गर्नुपर्छ ।',
          '**निजामती परामर्श सेवा**: निजामती अस्पताल र प्रदेश प्रशिक्षण केन्द्रमार्फत स्वेच्छिक मनोसामाजिक परामर्श र विपद्पछिको तनाव व्यवस्थापन उपलब्ध गराउनुपर्छ ।',
        ],
        [
          '२. मानवीय सरुवामा वस्तुगत अङ्क प्रणाली',
          'दीर्घरोग उपचार, अपाङ्गता भएका आश्रित वा दम्पती मिलान सरुवा राजनीतिक सिफारिसमा होइन, **मेडिकल बोर्ड प्रमाणित वस्तुगत अङ्क तालिका** बाट मात्र निर्णय गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'गोपनीयता-सुरक्षित स्वास्थ्य सहायता र वस्तुगत अङ्क प्रणालीले भनसुन रोकी वास्तविक पीडित कर्मचारीलाई न्याय दिलाउँछ ।',
    },
    rubric: [
      ['Protects medical privacy in mental-health leave and compassionate posting', 'मानसिक स्वास्थ्य बिदा र सहानुभूतिपूर्ण सरुवामा गोपनीयता संरक्षण गरेको'],
      ['Provides confidential counseling referrals without career stigma', 'विना पूर्वाग्रह गोप्य परामर्श र पुनर्वहाली समर्थन संयन्त्र राखेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4347',
    subject: 'Frontline Integrity & Compound Control',
    marks: 5,
    sourceTitle: 'Good Governance Act 2064 & District Security Directives',
    sourcePath: CORR_PDF,
    en: {
      title: 'Eliminating Unofficial Helper/Agent (*Bichauliya* Loitering) Inside CDO & Transport Compounds',
      question:
        'Licensed *Lekhapadhi* scribes and unlicensed *Bichauliya* brokers routinely crowd corridors inside CDO, *Malpot*, and Transport offices, intercepting citizens and colluding with desk clerks. Design an access-controlled compound SOP.',
      introduction:
        'Physically separating form-drafting assistance from internal public-service processing desks cuts off informal bribery networks.',
      sections: [
        [
          '1. Physical Access Zoning & Badge Governance',
          '**Citizen-Only Counter Perimeter**: Restrict access inside file-processing corridors strictly to badged staff and token-holding applicants; relocate regulated *Lekhapadhi* booths to transparent exterior service pavilions with posted fixed fees.',
          '**Prohibit Unauthorized Desk Loitering**: Enforce mandatory staff uniforms/QR ID cards and CCTV surveillance covering back-office cabinets so unauthorized brokers never handle active office ledgers.',
        ],
        [
          '2. Free Public Help Desks Eliminating Broker Dependency',
          'Operate **Free Frontline Form-Filling Help Desks** staffed by rotating interns/volunteers who assist illiterate citizens directly—removing the excuse citizens have for paying brokers.',
        ],
      ],
      conclusion:
        'Free municipal help desks paired with perimeter access badges starve corridor *Bichauliya* networks of both access and demand.',
    },
    ne: {
      title: 'जिल्ला प्रशासन, मालपोत र यातायात कार्यालय परिसरबाट अनधिकृत बिचौलिया प्रवेश नियन्त्रण कार्यविधि',
      question:
        'कार्यालयका करिडोर र फाँटभित्रै बिचौलिया तथा अनधिकृत सहयोगी पसेर फाइल बोक्ने र सेवाग्राहीसँग कमिसन उठाउने प्रवृति अझै रोकिएको छैन । कडा परिसर पहुँच नियन्त्रण कार्यविधि बनाउनुहोस् ।',
      introduction:
        'लेखापढी र कार्यालयको आन्तरिक कामकाजबीच स्पष्ट भौतिक पर्खाल नहुँदा कर्मचारी–बिचौलिया साँठगाँठ फस्टाउँछ ।',
      sections: [
        [
          '१. परिसर प्रवेश क्षेत्र विभाजन र परिचयपत्र कडाइ',
          '**सेवाग्राही र कर्मचारी मात्र प्रवेश क्षेत्र**: फाँट र अभिलेख कोठामा कर्मचारी र टोकन लिएका वास्तविक सेवाग्राहीबाहेक अन्यको प्रवेश पूर्ण निषेध गरी लेखापढी केन्द्रलाई कार्यालय कम्पाउन्डबाहिर निश्चित शुल्क सूचीसहित व्यवस्थित गर्नुपर्छ ।',
          '**अनिवार्य पोशाक र सीसीटीभी**: फाँटभित्र अनधिकृत व्यक्तिले ढड्डा पल्टाएमा सीसीटीभी अनुगमनबाट सम्बन्धित फाँट प्रमुखलाई तत्काल विभागीय कारबाही गर्नुपर्छ ।',
        ],
        [
          '२. निःशुल्क नागरिक सहायता कक्ष',
          'निरक्षर र ग्रामीण सेवाग्राहीको निवेदन निःशुल्क भरिदिने **कार्यालयकै सक्रिय सहायता कक्ष** चलाउँदा बिचौलियाको आवश्यकता स्वतः समाप्त हुन्छ ।',
        ],
      ],
      conclusion:
        'निःशुल्क सहायता कक्ष र फाँटभित्र बाह्य प्रवेश निषेधले बिचौलियाको पहुँच र माग दुवै एकैसाथ अन्त्य गर्छ ।',
    },
    rubric: [
      ['Bans unauthorized middlemen inside compounds via visitor badges and Help Desks', 'परिचयपत्र र सहायता कक्षमार्फत कार्यालय परिसरभित्र बिचौलिया प्रवेश रोकेको'],
      ['Pairs CCTV monitoring with plain-language fee charts outside counters', 'सिसिटिभी निगरानी र काउन्टरबाहिर स्पष्ट दस्तुर तालिका राखेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4348',
    subject: 'Official Logistics & Dispatch Security',
    marks: 5,
    sourceTitle: 'Postal Services Rules & Office Darta-Chalani Standards',
    sourcePath: NS_PDF,
    en: {
      title: 'Standardizing Inter-Office Courier, *Hulak* Express & Secure Diplomatic Pouch Dispatches',
      question:
        'Court summons, sealed tender guarantees, confidential *KaSaMu* evaluations, and passport pouches frequently get delayed, misplaced, or tampered with in transit across Nepal’s terrain. Design a modern secure dispatch protocol.',
      introduction:
        'Slow or untraceable physical document transit breaks statutory court deadlines and endangers confidential personnel evaluations.',
      sections: [
        [
          '1. Barcode Manifests & Tamper-Evident Security Envelopes',
          '**Serialized *Chalani* Barcode Tracking**: Replace handwritten dispatch registers with printed barcode manifests integrated with Nepal Post (*Hulak* EMS) and district courier relays showing end-to-end chain custody.',
          '**Tamper-Evident Polymer Seals for *KaSaMu* & Judicial Files**: Seal confidential evaluation forms, exam keys, and court notices inside numbered tear-proof envelopes logged into recipient *Darta* within 24 hours.',
        ],
        [
          '2. Digital Mirror Pre-Alert & Diplomatic Pouch Rules',
          'Transmit authenticated scanned advance copies via GIOMS/`@gov.np` simultaneously when dispatching physical originals—while sealing MOFA overseas mission bags strictly under Vienna Convention Diplomatic Pouch seals.',
        ],
      ],
      conclusion:
        'Barcode tracking, tamper-evident pouches, and parallel GIOMS scans combine digital speed with ironclad physical custody.',
    },
    ne: {
      title: 'अन्तर-कार्यालय चिठीपत्र, हुलाक एक्सप्रेस र कूटनीतिक थैली (Pouch) पठाउने सुरक्षित कार्यविधि',
      question:
        'अदालतका म्याद, गोप्य कासमु मूल्याङ्कन, परीक्षा प्रश्नपत्र र कूटनीतिक कागजात ढुवानीका क्रममा बाटोमै हराउने, ढिलो पुग्ने वा खोलिने जोखिम रहन्छ । आधुनिक सुरक्षित पत्राचार तथा ढुवानी कार्यविधि बनाउनुहोस् ।',
      introduction:
        'भौतिक कागजात ढुवानीको भरपर्दो ट्र्याकिङ नहुँदा कानुनी म्याद गुज्रने र गोपनीयता भङ्ग हुने खतरा हुन्छ ।',
      sections: [
        [
          '१. बारकोड ट्र्याकिङ र ट्याम्पर-प्रुफ खाम',
          '**डिजिटल चलानी र हुलाक ईएमएस**: हस्तलिखित चलानी ढड्डाको सट्टा नेपाल हुलाकको एक्सप्रेस सेवासँग जोडिएको बारकोड म्यानिफेस्ट प्रयोग गरी प्रस्थान र प्राप्ति समय अनलाइन ट्र्याक गर्नुपर्छ ।',
          '**गोप्य सामग्री सिलबन्दी**: कासमु, परीक्षा र न्यायिक कागजात च्यात्दा चिनिने नम्बरयुक्त सुरक्षा खाममा सिल गरी पठाउनुपर्छ ।',
        ],
        [
          '२. समानान्तर जिओम्स प्रतिलिपि र कूटनीतिक थैली नियम',
          'अति आवश्यक पत्र भौतिक रूपमा पठाउँदा नै आधिकारिक डिजिटल स्क्यान `@gov.np`/GIOMS मा पठाई कार्य समयमै सुरु गर्नुपर्छ भने विदेशस्थित नियोगका सामग्री भियना अभिसन्धिबमोजिम कूटनीतिक सिलमा मात्र पठाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'बारकोड ट्र्याकिङ, सुरक्षा खाम र समानान्तर डिजिटल प्रेषणले सरकारी कागजातको गति र गोपनीयता दुवै सुनिश्चित गर्छ ।',
    },
    rubric: [
      ['Secures diplomatic pouches and postal parcels with tamper-evident tracking', 'कूटनीतिक थैली र हुलाक पार्सलमा सिल र डिजिटल ट्र्याकिङ लागू गरेको'],
      ['Separates customs clearance inspection from inviolable diplomatic mail', 'भन्सार जाँच र भियना महासन्धिअनुसारको कूटनीतिक सुरक्षा स्पष्ट छुट्याएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4349',
    subject: 'Knowledge Archives & Public Access',
    marks: 5,
    sourceTitle: 'National Archives Preservation Act 2046 & Public Library Standards',
    sourcePath: HERITAGE_PDF,
    en: {
      title: 'Modernizing Public Libraries, National Archives & Museum Reading-Room Access Standards',
      question:
        'Priceless historical manuscripts, *Lal Mohars*, and public reading-room collections suffer humidity mold, restrictive bureaucratic permission hurdles, and zero digital indexing. Design an archive preservation and equitable citizen access SOP.',
      introduction:
        'Balancing conservation of fragile manuscripts with open academic and citizen access requires climate-controlled digitization.',
      sections: [
        [
          '1. Climate Preservation & "Digitize-Once, Access-Everywhere" Policy',
          '**Archival Climate & Microfilm/High-DPI Scanning**: Maintain controlled temperature/humidity vaults at National Archives and municipal libraries while running continuous non-contact overhead digitization of fragile palm-leaf and *Nepali Kagaj* manuscripts.',
          '**Restricted Original Handling, Open Digital Reading**: Grant immediate free online/reading-room tablet access to digitized surrogates—restricting physical *Lal Mohar* handling strictly to vetted conservation scholars.',
        ],
        [
          '2. Extended Evening Citizen Reading Hours',
          'Keep municipal public libraries and museum archives open on Saturdays and evening hours with searchable digital catalogs welcoming students and researchers.',
        ],
      ],
      conclusion:
        'Climate-controlled preservation coupled with open digital surrogate catalogs safeguards national memory while democratizing research access.',
    },
    ne: {
      title: 'सार्वजनिक पुस्तकालय, राष्ट्रिय अभिलेखालय र संग्रहालय अध्ययन कक्षको आधुनिकीकरण तथा पहुँच मानक',
      question:
        'ऐतिहासिक लालमोहर, ताडपत्र र सार्वजनिक पुस्तकालयका दुर्लभ पुस्तक ओसले बिग्रँदै जाने तर अध्येता तथा नागरिकका लागि झन्झटिलो अनुमति प्रक्रियाका कारण पहुँच कठिन हुने समस्या छ । संरक्षण र खुला पहुँच कार्यविधि बनाउनुहोस् ।',
      introduction:
        'मूल अभिलेखको भौतिक संरक्षण र नागरिक–अनुसन्धानकर्ताको सहज ज्ञान पहुँचबीच डिजिटलाइजेसन नै सर्वोत्तम सेतु हो ।',
      sections: [
        [
          '१. जलवायु नियन्त्रित संरक्षण र डिजिटल प्रतिलिपि नीति',
          '**ताडपत्र र नेपाली कागज स्क्यानिङ**: अभिलेखालय र पुस्तकालयमा तापक्रम–आद्रता नियन्त्रित कक्ष राखी पुराना दस्तावेजको उच्च-गुणस्तरको डिजिटल प्रतिलिपि तयार पार्नुपर्छ ।',
          '**मूल सुरक्षित, डिजिटल खुला**: सामान्य अध्येतालाई वाचनालयका ट्याब्लेट वा अनलाइन पोर्टलबाट डिजिटल प्रति तुरुन्त उपलब्ध गराई मूल अभिलेख संरक्षणविद्का लागि मात्र सुरक्षित राख्नुपर्छ ।',
        ],
        [
          '२. साँझ र शनिबारसमेत खुला वाचनालय',
          'स्थानीय तहका पुस्तकालय र वाचनालय विद्यार्थी र पाठकका लागि शनिबार तथा साँझसमेत खोली खोज्न मिल्ने डिजिटल सूची (Catalog) उपलब्ध गराउनुपर्छ ।',
        ],
      ],
      conclusion:
        'भौतिक संरक्षण, उच्च-गुणस्तरको डिजिटलाइजेसन र विस्तारित पुस्तकालय समयले ऐतिहासिक ज्ञानलाई जीवन्त र सर्वसुलभ बनाउँछ ।',
    },
    rubric: [
      ['Controls archival humidity, acid-free storage, and non-destructive digitization', 'अभिलेखालयको आर्द्रता नियन्त्रण, सुरक्षित भण्डारण र डिजिटाइजेसन गरेको'],
      ['Establishes tiered public reading access and metadata cataloguing', 'वर्गीकृत सार्वजनिक पहुँच र मेटाडेटा सूचीकरण प्रणाली लागू गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4350',
    subject: 'Technical Store & Inventory Management',
    marks: 5,
    sourceTitle: 'Financial Procedures Rules & PAMS Inventory Control',
    sourcePath: FIN_PDF,
    en: {
      title: 'Auditing Store Shelf-Life, Lab Reagent Potency & Seed Germination Viability in Agro/Health Depots',
      question:
        'Provincial agriculture depots and health supply stores regularly sit on expired hybrid paddy seeds, stale veterinary vaccines, and degraded blood-chemistry reagents booked as "active assets" in PAMS. Establish a technical shelf-life audit SOP.',
      introduction:
        'Counting unopened boxes on paper hides biological decay that destroys farm harvests and produces false clinical diagnoses.',
      sections: [
        [
          '1. Automated FEFO Alerts Inside PAMS',
          '**Mandatory Batch-Expiry & Germination Metadata**: Require storekeepers entering seeds, medicines, or reagents into PAMS to log batch numbers, manufacture dates, and automated **First-Expired-First-Out (FEFO)** dispatch prioritization.',
          '**90-Day Red-Zone Reallocation Triggers**: Alert provincial networks automatically 90 days before expiry so slow-moving districts transfer surplus batches swiftly to high-demand hospitals or planting zones.',
        ],
        [
          '2. Pre-Distribution Potency & Germination Spot-Testing',
          'Mandate **Seed Germination Lab Re-Tests** before seasonal distribution of carryover stock—immediately segregating and writing off failed batches rather than distributing dead seed to farmers.',
        ],
      ],
      conclusion:
        'Batch-level PAMS FEFO alerts and pre-season germination/potency re-tests prevent worthless expired stocks from harming farmers and patients.',
    },
    ne: {
      title: 'कृषि तथा स्वास्थ्य भण्डारमा बीउ, रसायन र औषधिको म्याद तथा गुणस्तर (Shelf-Life) लेखापरीक्षण कार्यविधि',
      question:
        'प्रादेशिक कृषि तथा स्वास्थ्य भण्डारमा म्याद गुज्रिएका बीउ, भ्याक्सिन र ल्याब रिएजेन्टसमेत जिन्सी खातामा सक्रिय मौज्दात देखाइराख्दा किसान र बिरामीमाथि गम्भीर असर पर्ने गरेको छ । प्राविधिक भण्डार परीक्षण कार्यविधि बनाउनुहोस् ।',
      introduction:
        'केवल बट्टाको संख्या गन्ने जिन्सी प्रथाले जैविक तथा रसायनिक गुणस्तर ह्रास नदेखाउने हुँदा ब्याच–आधारित डिजिटल निगरानी आवश्यक छ ।',
      sections: [
        [
          '१. प्याम्स (PAMS) मा स्वचालित एफइएफओ (FEFO) चेतावनी',
          '**ब्याच र म्याद प्रविष्टि अनिवार्य**: भण्डारमा बीउ, औषधि वा रिएजेन्ट दाखिला गर्दा ब्याच नम्बर र म्याद मिति अनिवार्य प्रविष्ट गरी ‘पहिले म्याद सकिने पहिले वितरण’ (FEFO) लागू गर्नुपर्छ ।',
          '**९०-दिने स्थानान्तरण संकेत**: म्याद सकिनु ९० दिनअगावै प्रणालीबाट चेतावनी आई कम खपत हुने जिल्लाबाट बढी माग भएको स्थानमा मौज्दात सार्नुपर्छ ।',
        ],
        [
          '२. वितरणपूर्व उमारशक्ति र क्षमता परीक्षण',
          'अघिल्लो वर्षको बाँकी बीउ किसानलाई बाँड्नुअघि अनिवार्य **उमारशक्ति प्रयोगशाला परीक्षण** गरी फेल भएमा तत्काल अलग्याई लिलाम वा नष्ट प्रक्रिया थाल्नुपर्छ ।',
        ],
      ],
      conclusion:
        'प्याम्समा आधारित ब्याच ट्र्याकिङ र पूर्व-परीक्षणले म्याद गुज्रिएका निष्क्रिय सामग्री किसान र बिरामीसम्म पुग्न दिँदैन ।',
    },
    rubric: [
      ['Tracks batch expiry in PAMS with automated 90-day redistribution alerts', 'PAMS मा म्याद दर्ता र ९० दिनअघिको पुनर्वितरण सूचना प्रणाली राखेको'],
      ['Prevents dead-stock expiry through inter-district health/agro transfers', 'अन्तर-जिल्ला हस्तान्तरणमार्फत औषधि तथा बीउबिजन म्याद गुज्रन रोकेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4351',
    subject: 'Security Stationery & Fraud Prevention',
    marks: 5,
    sourceTitle: 'Financial Procedures & Fiscal Accountability Rules — Revenue Receipts',
    sourcePath: FIN_PDF,
    en: {
      title: 'Handling Lost Official Stamps, Passbooks & Blank Security Stationery (*Rasid/Chalan*) Protocols',
      question:
        'When an official office stamp, blank revenue receipt book (*Nagadi Rasid*), or bank cheque leaf goes missing inside a ward or customs post, silent casual re-ordering invites massive impersonation and revenue embezzlement. Design an ironclad loss protocol.',
      introduction:
        'Unaccounted blank *Rasids* or lost seals allow fraudsters to issue forged land deeds, fake tax receipts, and bogus bank withdrawals.',
      sections: [
        [
          '1. Zero-Delay Cancelation, Police Report & Gazette Notice',
          '**Immediate Bank/DTCO & Police Lockdown**: Within 2 hours of discovering missing cheque leaves, seals, or serialized *Rasid* pads, freeze corresponding cheque serials with banks/DTCOs and lodge a formal District Police report.',
          '**Public Notice of Cancelled Serial Numbers**: Publish exact cancelled receipt serial ranges and stamp redesign dates in local media and on the municipal/ministry portal immediately to void third-party use.',
        ],
        [
          '2. Physical Redesign & Serial Reconciliation Audits',
          'Retire the old seal layout permanently (changing font/border/date code), log the loss inside *Barabujharath* registers, and transition revenue desks away from paper *Rasids* toward tamper-proof SuTRA electronic receipts.',
        ],
      ],
      conclusion:
        'Rapid serial blacklisting, permanent seal redesign, and migrating to digital SuTRA receipts neutralize lost-stationery fraud.',
    },
    ne: {
      title: 'हराएको सरकारी छाप, चेकबुक र रसिद ठेली (सुरक्षा मसलन्द) सम्बन्धी आकस्मिक नियन्त्रण कार्यविधि',
      question:
        'वडा, मालपोत वा भन्सार कार्यालयबाट आधिकारिक छाप, खाली नगदी रसिद ठेली वा सरकारी चेक पाना हराउँदा चुपचाप अर्को छाप बनाउने गल्तीले ठूलो कीर्ते र राजस्व हिनामिना निम्त्याउन सक्छ । कडा सुरक्षा कार्यविधि बनाउनुहोस् ।',
      introduction:
        'हराएका खाली रसिद वा छापबाट नक्कली लालपुर्जा, फर्जी कर रसिद र अवैध बैंक भुक्तानी हुने गम्भीर जोखिम रहन्छ ।',
      sections: [
        [
          '१. तत्काल बैंक रोक्का, प्रहरी उजुरी र सार्वजनिक सूचना',
          '**२ घण्टाभित्र रोक र उजुरी**: चेक पाना, छाप वा रसिद ठेली हराएको थाहा हुनासाथ बैंक तथा कोलेनिकामा सिरियल नम्बर रोक्का गरी प्रहरीमा औपचारिक उजुरी दर्ता गर्नुपर्छ ।',
          '**रद्द सिरियलको सार्वजनिक सूचना**: हराएका रसिदका क्रमसंख्या र पुरानो छाप अमान्य भएको सूचना पत्रिका र कार्यालयको वेबसाइटमा तुरुन्त प्रकाशन गर्नुपर्छ ।',
        ],
        [
          '२. छापको ढाँचा परिवर्तन र डिजिटल रसिदमा रूपान्तरण',
          'पुरानो छापको आकार र कोड स्थायी रूपमा बदली नयाँ छाप बनाउँदै कागजी रसिद ठेली विस्थापित गरी **SuTRA/CGAS डिजिटल रसिद** लागू गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'सिरियल नम्बरको तत्काल रोक्का, छाप ढाँचा परिवर्तन र डिजिटल रसिद प्रणालीले हराएका सामग्रीबाट हुने कीर्ते ठगी रोक्छ ।',
    },
    rubric: [
      ['Mandates immediate police notice, gazette cancellation, and audit freeze', 'हराएको छाप/रसिदमा तत्काल प्रहरी जाहेरी, सार्वजनिक रद्द सूचना र अडिट रोक्का गरेको'],
      ['Introduces serialized QR-coded receipts and biometric stamp custody', 'क्रमसङ्ख्यायुक्त QR रसिद र छाप जिम्मा अभिलेख अनिवार्य गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4352',
    subject: 'Personnel Operations & Payroll Integrity',
    marks: 5,
    sourceTitle: 'Civil Service Rules & FPFAA Budget Austerity Guidelines',
    sourcePath: CSA_PDF,
    en: {
      title: 'Designing Fair, Abuse-Proof Overtime & Holiday Duty Compensatory Time-Off Rules',
      question:
        'Budget-season overtime allowances and weekend field *Tiffin* bills frequently become automatic salary top-ups for favored administrative staff while essential emergency hospital/border shift workers remain undercompensated. Design an equitable overtime SOP.',
      introduction:
        'Opaque blanket overtime drains recurrent budgets without raising output, whereas structured compensatory leave rewards genuine surge hours fairly.',
      sections: [
        [
          '1. Prior Written Authorization & Biometric Output Proof',
          '**Pre-Approved Surge Tasks Only**: Ban retrospective overtime claims; allow extended-hour allowances strictly upon pre-approved written work orders (e.g., Ashadh budget closing, disaster EOC duty, election counting) backed by biometric check-out logs.',
          '**Capped Hourly Ceiling & Output Log**: Enforce statutory monthly maximum hour caps alongside verifiable task completions recorded by supervisors.',
        ],
        [
          '2. Compensatory Time-Off (Comp-Off) Default for Non-Essential Desks',
          'Grant **Paid Compensatory Leave Days** (valid within 60 days) instead of cash overtime for routine weekend seminars or administrative duties—reserving cash allowances strictly for 24/7 hospitals, customs borders, and disaster responders.',
        ],
      ],
      conclusion:
        'Pre-authorized biometric logs and Comp-Off defaults focus scarce cash allowances squarely onto essential frontline workers.',
    },
    ne: {
      title: 'अतिरिक्त समय (Overtime) भत्ता र सार्वजनिक बिदा कामको सट्टा बिदा (Comp-Off) व्यवस्थापन कार्यविधि',
      question:
        'बजेट र वर्षान्तका नाममा प्रशासनिक शाखाका निकट कर्मचारीले नियमित तलबसरह अतिरिक्त समय र खाजा भत्ता लिने तर अस्पताल र नाकाका वास्तविक चौबीसै घण्टे कर्मचारी मर्कामा पर्ने समस्या छ । न्यायोचित अतिरिक्त कार्य कार्यविधि बनाउनुहोस् ।',
      introduction:
        'पूर्वस्वीकृतिबिनाको हचुवा ओभरटाइम भत्ताले चालु खर्च बढाउँछ भने वास्तविक आपत्कालीन सेवाका कर्मचारीको मनोबल घटाउँछ ।',
      sections: [
        [
          '१. पूर्वस्वीकृति र बायोमेट्रिक–नतिजा प्रमाण',
          '**पहिले लिखित आदेश, अनि मात्र भत्ता**: काम सकिएपछि भत्ता माग्ने प्रथा रोकी बजेट निर्माण, विपद् उद्धार वा निर्वाचनजस्ता काममा कार्यालय प्रमुखको पूर्वलिखित आदेश र बायोमेट्रिक प्रस्थान समय अनिवार्य गर्नुपर्छ ।',
          '**मासिक अधिकतम घण्टा सीमा**: कार्यविवरण र सुपरिवेक्षकको प्रमाणीकरणसहित कानुनी मासिक घण्टा सीमा कडाइका साथ लागू गर्नुपर्छ ।',
        ],
        [
          '२. प्रशासनिक काममा नगदको सट्टा ‘सट्टा बिदा’ (Comp-Off)',
          'नियमित बैठक वा प्रशासनिक बिदा ड्युटीमा नगद भत्ता नदिई ६० दिनभित्र लिन मिल्ने **सट्टा बिदा** दिँदै नगद भत्ता २४-घण्टे अस्पताल, भन्सार र विपद्कर्मीमा मात्र केन्द्रित गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'पूर्वलिखित आदेश, बायोमेट्रिक मिलान र सट्टा बिदा व्यवस्थाले फजुल ओभरटाइम खर्च घटाई अग्रपङ्क्तिका सेवाकर्मीलाई न्याय गर्छ ।',
    },
    rubric: [
      ['Enforces prior written overtime authorization and biometric duty verification', 'पूर्व लिखित स्वीकृति र बायोमेट्रिक समयमा आधारित अतिरिक्त समय भत्ता तोकेको'],
      ['Balances Comp-Off scheduling against fiscal ceiling and essential staffing', 'बजेट सीमा र अत्यावश्यक सेवाअनुसार सट्टा बिदा व्यवस्थापन मिलाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4353',
    subject: 'High-Stakes Exam Logistics',
    marks: 5,
    sourceTitle: 'Education Act, NEB/PSC Exam Security & District Coordination Rules',
    sourcePath: SO_PDF,
    en: {
      title: 'Coordinating Multi-School Exam Question-Paper Escrow Transport Across Mountain & Helicopter Routes',
      question:
        'During SEE, Grade 12, and PSC exams across high-altitude districts (Dolpa, Humla, Mugu, Manang), monsoon storms or snowblocks threaten timely question-paper delivery and zero-leak escrow security. Design a mountain exam-logistics SOP.',
      introduction:
        'A single leaked paper or missed mountain drop forces nationwide exam cancellation and traumatizes thousands of rural candidates.',
      sections: [
        [
          '1. Layered Airlift Contingency & Tamper-Evident Double Vaults',
          '**Early Weather-Window Airlift & Dual Custody**: Dispatch sealed steel trunks 10 days before exam day to District Police Armories/Agricultural Development Bank strongrooms under joint Magistrate–Police–Education custody rather than waiting for last-minute flights.',
          '**GPS-Tracked Tamper Seals & One-Time Passcodes**: Seal sub-center envelopes inside wax-and-QR tamper bags opened only 30 minutes before exam bell under three-witness CCTV/smartphone video.',
        ],
        [
          '2. Encrypted Print-on-Demand Backup for Stranded Valleys',
          'Maintain secure encrypted regional printer hubs at District Headquarters capable of generating authorized watermarked backup papers strictly upon Central Controller emergency authorization if helicopter snowblocks isolate snowbound centers.',
        ],
      ],
      conclusion:
        'Early police-armory staging, multi-witness sealed pouches, and encrypted HQ contingency printing guarantee leak-free mountain exams.',
    },
    ne: {
      title: 'हिमाली तथा दुर्गम जिल्लामा परीक्षा प्रश्नपत्रको सुरक्षित ढुवानी र हेलिकोप्टर/भण्डार सुरक्षा कार्यविधि',
      question:
        'डोल्पा, हुम्ला वा मनाङजस्ता उच्च हिमाली जिल्लामा एसईई, कक्षा १२ वा लोकसेवा परीक्षाका प्रश्नपत्र हिमपात वा मौसम प्रतिकूलताबीच चुहावटरहित ढुवानी तथा भण्डारण गर्ने चुनौती रहन्छ । सुरक्षित हिमाली परीक्षा ढुवानी कार्यविधि बनाउनुहोस् ।',
      introduction:
        'एउटा केन्द्रबाट प्रश्नपत्र चुहावट हुँदा वा समयमै नपुग्दा देशभरका हजारौँ परीक्षार्थीको भविष्य र राज्यको विश्वसनीयतामा आघात पुग्छ ।',
      sections: [
        [
          '१. अग्रिम ढुवानी र दोहोरो सुरक्षा कोष भण्डारण',
          '**१० दिनअगावै प्रहरी शस्त्रागार/बैंक लकरमा भण्डारण**: अन्तिम दिनको मौसम पर्खनुको सट्टा परीक्षाको १० दिनअगावै सिलबन्दी ट्रङ्क जिल्ला प्रहरी वा सरकारी बैंकको सुरक्षित भल्टमा त्रिपक्षीय रोहवरमा राख्नुपर्छ ।',
          '**क्यूआर सिल र ३०-मिनेटअघिको भिडियो मुचुल्का**: उपकेन्द्रका खाम परीक्षा सुरु हुनु ठीक ३० मिनेटअगाडि तीन साक्षी र भिडियो प्रमाणसहित खोल्ने नियम कडाइ गर्नुपर्छ ।',
        ],
        [
          '२. मौसम अवरोधका लागि इन्क्रिप्टेड वैकल्पिक प्रणाली',
          'अति प्रतिकूल हिमपातले केन्द्र छुटेमा केन्द्रीय परीक्षा नियन्त्रकको विशेष अनुमति र डिजिटल साँचोबाट सदरमुकाममै **वाटरमार्कयुक्त वैकल्पिक छपाइ** गर्ने आपत्कालीन व्यवस्था राख्नुपर्छ ।',
        ],
      ],
      conclusion:
        'अग्रिम सुरक्षित भण्डारण, त्रिपक्षीय सिल मुचुल्का र आपत्कालीन इन्क्रिप्टेड छपाइले हिमाली परीक्षाको निष्पक्षता अक्षुण्ण राख्छ ।',
    },
    rubric: [
      ['Uses double-sealed GPS trunks, weather buffers, and police escort chains', 'दोहोरो सिलबन्दी, मौसम जगेडा र सुरक्षा एस्कर्टसहितको ढुवानी श्रृंखला बनाएको'],
      ['Includes contingency airlift plans and seal-verification protocols at centers', 'हवाई जगेडा योजना र परीक्षा केन्द्रमा सिल रुजु मुचुल्का अनिवार्य गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4354',
    subject: 'Institutional Catering & Academy Ops',
    marks: 5,
    sourceTitle: 'Food Act 2023 & Public Training Academy Operations',
    sourcePath: NS_PDF,
    en: {
      title: 'Running Hygienic Hostel & Canteen Vendor Inspections at Public Training Academies (NASC/PSTC)',
      question:
        'Public training academies, civil service hostels, and university messes frequently suffer food poisoning scares or stale cooking oils from captive canteen contractors. Design a continuous hygiene and nutrition inspection SOP.',
      introduction:
        'Captive trainee populations depend directly on institutional kitchens where lax vendor monitoring harms both health and training outcomes.',
      sections: [
        [
          '1. Surprise Kitchen Audits & DFTQC Rating Display',
          '**Weekly Unannounced Trainee–Staff Hygiene Audits**: Check cold-chain refrigeration logs, cooking oil Total Polar Material (TPM) strip tests, stainless prep separation of raw vs cooked meats, and valid municipal food-handler health cards.',
          '**24-Hour Control Sample Retention**: Require academy messes to retain frozen 48-hour labeled samples of every served batch for immediate DFTQC lab tracing if any illness arises.',
        ],
        [
          '2. Penalty Demerit Points & Menu Price Controls',
          'Tie **Monthly Vendor Invoice Releases** to trainee satisfaction scores and zero demerit hygiene breaches—terminating repeat offenders without waiting for annual contract expiry.',
        ],
      ],
      conclusion:
        'Oil TPM testing, 48-hour sample retention, and monthly hygiene-linked vendor payouts protect academy trainees reliably.',
    },
    ne: {
      title: 'सरकारी तालिम प्रतिष्ठान (NASC/PSTC) र छात्रावास क्यान्टिनको स्वच्छता तथा गुणस्तर निरीक्षण कार्यविधि',
      question:
        'निजामती तालिम केन्द्र, छात्रावास र विश्वविद्यालयका क्यान्टिन ठेकेदारले बासी तेल र अस्वच्छ भान्सा चलाउँदा फुड प्वाइजनिङ हुने जोखिम रहन्छ । निरन्तर भान्सा स्वच्छता र पोषण अनुगमन कार्यविधि बनाउनुहोस् ।',
      introduction:
        'तालिममा सहभागी आवासीय कर्मचारी र विद्यार्थीको स्वास्थ्य तथा सिकाइ क्षमता सुरक्षित राख्न क्यान्टिन गुणस्तरको नियमित जाँच अपरिहार्य छ ।',
      sections: [
        [
          '१. आकस्मिक भान्सा निरीक्षण र नमुना संरक्षण नियम',
          '**साप्ताहिक संयुक्त स्वच्छता जाँच**: फ्रिज तापक्रम, खाना पकाउने तेलको गुणस्तर (TPM) परीक्षण, काँचो–पाकेको अलग तयारी र भान्सेको स्वास्थ्य प्रमाणपत्र आकस्मिक जाँच्नुपर्छ ।',
          '**४८-घण्टे कन्ट्रोल नमुना (Control Sample)**: पकाइएको प्रत्येक छाकको सानो नमुना लेबल लगाई ४८ घण्टा फ्रिजमा सुरक्षित राख्दा बिरामी परेमा तत्काल ल्याब परीक्षण गर्न सकिन्छ ।',
        ],
        [
          '२. स्वच्छता अङ्क र ठेक्का कटौती',
          'मासिक बिल भुक्तानीलाई प्रशिक्षार्थीको मूल्याङ्कन र भान्सा स्वच्छता अङ्कसँग जोडी पटक-पटक त्रुटि गर्ने ठेकेदारको सम्झौता बीचमै रद्द गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'तेल परीक्षण, ४८-घण्टे नमुना संकलन र स्वच्छता-आबद्ध भुक्तानीले तालिम केन्द्रका क्यान्टिनलाई सुरक्षित र गुणस्तरीय बनाउँछ ।',
    },
    rubric: [
      ['Mandates food-handler medical checks, daily price boards, and kitchen hygiene', 'भान्से स्वास्थ्य परीक्षण, मूल्यसूची र भान्छा सरसफाइ मापदण्ड लागू गरेको'],
      ['Enforces surprise quality sampling and zero-plastic catering penalties', 'आकस्मिक गुणस्तर जाँच र प्लास्टिक-मुक्त तथा दण्ड व्यवस्था जोडेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4355',
    subject: 'Public Communications & Digital Governance',
    marks: 5,
    sourceTitle: 'RTI Act 2064 & Government Social Media Guidelines',
    sourcePath: GG_PDF,
    en: {
      title: 'Managing Official Government Social-Media Pages (`Facebook/X`) Fact-Checking, Moderation & Accessibility',
      question:
        'Many municipal and ministry Facebook/X pages post partisan personal praise of mayors/ministers, turn off citizen comments arbitrarily, or fail to refute viral rumors swiftly. Design a professional government social-media governance SOP.',
      introduction:
        'Official institutional pages belong to citizens as public-service noticeboards—never as personal political campaign feeds.',
      sections: [
        [
          '1. Strictly Institutional Non-Partisan Content & Comment Rules',
          '**Separate Official Spokesperson Handles from Personal Politician Pages**: Prohibit posting partisan slogans or personal campaign photos on verified `@gov.np` institutional accounts; publish verified service notices, road closures, vacancies, and disaster advisories exclusively.',
          '**Transparent Comment Moderation Policy**: Leave comments open for civic feedback, hiding *only* explicit hate speech, spam links, or personal doxxing under published moderation rules—never deleting polite policy criticism.',
        ],
        [
          '2. Rapid Rumor Rebuttal & Accessible Multilingual Graphics',
          'Maintain a **2-Hour Viral Rumor Verification Protocol** coordinated with Spokespersons alongside plain-Nepali alt-text graphics and local language clips.',
        ],
      ],
      conclusion:
        'Non-partisan notice discipline, open civic comments, and rapid fact-checking turn official social handles into trusted public channels.',
    },
    ne: {
      title: 'सरकारी कार्यालयका आधिकारिक सामाजिक सञ्जाल (Facebook/X) सञ्चालन, तथ्य-जाँच र पहुँच मानक',
      question:
        'पालिका र मन्त्रालयका आधिकारिक फेसबुक वा एक्स पेजमा जनप्रतिनिधिको व्यक्तिगत प्रचार हाल्ने, आलोचनात्मक टिप्पणी मेटाउने तर भ्रामक अफवाहको समयमै खण्डन नगर्ने समस्या छ । व्यावसायिक सामाजिक सञ्जाल सञ्चालन कार्यविधि बनाउनुहोस् ।',
      introduction:
        'सरकारी डिजिटल पेज व्यक्तिगत राजनीतिक प्रचारको थलो होइन, नागरिकलाई छिटो र सत्य सूचना दिने संस्थागत सार्वजनिक मञ्च हो ।',
      sections: [
        [
          '१. गैर-दलीय संस्थागत सामग्री र टिप्पणी मर्यादा',
          '**संस्थागत र व्यक्तिगत खाता पृथकता**: आधिकारिक पेजमा दलगत प्रचार वा व्यक्तिगत प्रशंसा नराखी सेवा प्रवाह सूचना, बाटो अवरोध, बोलपत्र र विपद् सतर्कता मात्र प्रकाशन गर्नुपर्छ ।',
          '**पारदर्शी कमेन्ट नीति**: गालीगलौज, अश्लील वा स्पामबाहेक नागरिकका नीतिगत प्रश्न र आलोचना मेटाउन वा ब्लक गर्न पूर्णतः रोक लगाउनुपर्छ ।',
        ],
        [
          '२. २-घण्टे अफवाह खण्डन र बहुभाषिक पहुँच',
          'प्रवक्ताको समन्वयमा भाइरल भ्रामक सूचनाको **२ घण्टाभित्र तथ्यसहित खण्डन** राख्दै दृष्टिविहीनमैत्री अल्ट-टेक्स्ट र स्थानीय भाषाका इन्फोग्राफिक्स प्रयोग गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'गैर-दलीय सामग्री, खुला नागरिक टिप्पणी र द्रुत तथ्य-जाँचले सरकारी सामाजिक सञ्जालप्रतिको जनविश्वास सुदृढ बनाउँछ ।',
    },
    rubric: [
      ['Separates verified factual alerts from partisan commentary in official posts', 'आधिकारिक सामाजिक सञ्जालमा तथ्यपरक सूचना र दलीय तटस्थता कायम राखेको'],
      ['Maintains two-person approval, rumor-rebuttal SLAs, and FOIA archiving', 'दोहोरो प्रमाणीकरण, भ्रम खण्डन समयसीमा र अभिलेख सुरक्षा व्यवस्था गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4356',
    subject: 'Administrative Audit & Travel Control',
    marks: 5,
    sourceTitle: 'Financial Procedures Rules & Travel/Daily Allowance Directives',
    sourcePath: FIN_PDF,
    en: {
      title: 'Auditing Conference, Seminar & Study-Tour Outcome Reports Before Final *Peski* Settlement',
      question:
        'Officials and municipal delegations frequently take *Peski* advances for domestic "exposure study tours" and hotel workshops without submitting concrete reform briefs or verified attendance lists afterward. Design a strict outcome-linked settlement SOP.',
      introduction:
        'Unreviewed junkets drain training budgets into vacation perks while transferring zero institutional innovation back to offices.',
      sections: [
        [
          '1. Pre-Travel Relevance Justification & Cost Ceilings',
          '**Relevance Gatekeeping**: Approve domestic or foreign study tours *only* when clearly mapped to an active municipal/ministry reform project—capping delegation size strictly to functional executors.',
          '**Non-Hotel Government Venue Preference**: Mandate using NASC, PSTC, or municipal halls rather than luxury private resorts for internal workshops.',
        ],
        [
          '2. Actionable Implementation Memo Gate for *Peski* Clearance',
          'Bar Accounts from clearing travel *Peski* unless delegates upload: (a) **Signed Biometric Workshop Attendance**, (b) **Original Boarding Passes/Toll Receipts**, and (c) a **Concrete 3-Point Policy Transfer Brief** presented within 15 days and posted on the agency portal.',
        ],
      ],
      conclusion:
        'Mandatory boarding-pass proof and published 3-point policy transfer memos end junket tourism and enforce knowledge return.',
    },
    ne: {
      title: 'तालिम, गोष्ठी र अध्ययन भ्रमणको पेश्की फर्स्योटअघि प्रतिफल प्रतिवेदन अनिवार्य गर्ने लेखापरीक्षण विधि',
      question:
        'कर्मचारी र जनप्रतिनिधिले अवलोकन भ्रमण र महँगा होटल गोष्ठीका नाममा पेश्की लैजाने तर संस्थामा कुनै ठोस सुधार प्रस्ताव वा प्रमाणित उपस्थिति पेश नगरी फस्र्योट गर्ने विकृति छ । नतिजा-आबद्ध पेश्की फर्स्योट कार्यविधि बनाउनुहोस् ।',
      introduction:
        'औपचारिकतामात्रका भ्रमण र रिसोर्ट गोष्ठीले राज्यको ठूलो चालु खर्च अनुत्पादक बनाइरहेको छ ।',
      sections: [
        [
          '१. भ्रमणपूर्व औचित्य र सरकारी हल प्राथमिकता',
          '**आयोजना-सम्बद्ध औचित्य**: सक्रिय सुधार वा निर्माण योजनासँग प्रत्यक्ष जोडिएको भ्रमण मात्र स्वीकृत गरी टोलीको आकार न्यूनतम राख्नुपर्छ ।',
          '**सरकारी तालिम हल प्राथमिकता**: आन्तरिक गोष्ठी निजी रिसोर्टको सट्टा निजामती प्रशिक्षण केन्द्र वा सरकारी सभाहलमा मात्र गर्ने नियम कडाइ गर्नुपर्छ ।',
        ],
        [
          '२. नतिजा प्रतिवेदन र प्रमाणबिना पेश्की फर्स्योट रोक',
          'हवाई बोर्डिङ पास, बायोमेट्रिक हाजिरी र १५ दिनभित्र कार्यक्षेत्रमा लागू गर्न सकिने **३-बुँदे सुधार कार्ययोजना** कार्यालयको पोर्टलमा नचढाएसम्म लेखा शाखाले पेश्की फर्स्योट गर्न नपाउने नियम लागू गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'सरकारी हल प्राथमिकता र ३-बुँदे सुधार प्रतिवेदन अनिवार्यताले भ्रमण र गोष्ठी खर्चलाई वास्तविक क्षमता विकासमा रूपान्तरण गर्छ ।',
    },
    rubric: [
      ['Requires itemized boarding-pass/receipts and written outcome briefs before Peski clearance', 'बोर्डिङ पास, बिल र ठोस कार्य-प्रतिवेदनपछि मात्र विदेश भ्रमण पेस्की फर्स्योट गरेको'],
      ['Blocks repeat foreign travel approvals for officers with overdue advances', 'पेस्की बाँकी रहेका पदाधिकारीको अर्को भ्रमण स्वीकृति स्वचालित रोकेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4357',
    subject: 'Green Public Facility Operations',
    marks: 5,
    sourceTitle: 'Energy Efficiency Policy & FPFAA Utility Cost Reduction',
    sourcePath: SO_PDF,
    en: {
      title: 'Implementing Energy-Saving AC/Solar Audits & LED Retrofits Across Public Complexes',
      question:
        'Public hospitals, ministries, and district offices run aging incandescent fixtures, electric heaters, and unserviced split ACs in empty rooms all day while paying steep NEA arrears and burning diesel generators. Design a facility energy-audit SOP.',
      introduction:
        'Low-cost operational conservation across thousands of public buildings slashes utility arrears while cutting peak hydro-import demand.',
      sections: [
        [
          '1. Building Energy Benchmarking & Quick-Win Retrofits',
          '**100% LED, Occupancy Sensors & AC Temperature Locks**: Replace inefficient bulbs with LEDs, fit corridor motion-sensors, and lock office ACs at 25°C cooling / 20°C heating with mandatory master off-switches at 5:00 PM.',
          '**Rooftop Net-Metered Solar PV**: Prioritize daytime-peaking government buildings and hospitals for solar rooftop arrays feeding surplus power into NEA’s net-metering grid instead of polluting diesel gensets.',
        ],
        [
          '2. Monthly Wing-Wise kWh Dashboards',
          'Sub-meter major building wings and publish monthly kWh-per-staff benchmarks in internal *Baithaks* to reward conservation.',
        ],
      ],
      conclusion:
        '25°C AC controls, LED motion-sensors, and net-metered rooftop solar cut utility bills permanently across public complexes.',
    },
    ne: {
      title: 'सरकारी भवन परिसरमा ऊर्जा लेखापरीक्षण, एसी/सोलार नियमन र एलइडी रूपान्तरण कार्यविधि',
      question:
        'मन्त्रालय, अस्पताल र जिल्ला कार्यालयमा खाली कोठामा दिनभरि एसी–हिटर चल्ने, पुराना बत्ती बल्ने र डिजेल जेनेरेटर चल्दा विद्युत् बक्यौता र इन्धन खर्च अत्यधिक बढेको छ । कार्यालय ऊर्जा बचत कार्यविधि बनाउनुहोस् ।',
      introduction:
        'सानातिना प्राविधिक सुधार र व्यवहारगत अनुशासनबाट सरकारी भवनको बिजुली तथा इन्धन खर्च ३० प्रतिशतसम्म घटाउन सकिन्छ ।',
      sections: [
        [
          '१. सहज प्राविधिक सुधार र सौर्य नेट-मिटरिङ',
          '**एलइडी, मोसन सेन्सर र २५°से. एसी लक**: सबै कार्यालयमा एलइडी बत्ती, करिडोरमा मोसन सेन्सर जडान गरी एसीको तापक्रम चिसोमा २५°से. मा लक गर्ने र ५ बजे मुख्य स्विच बन्द गर्ने नियम राख्नुपर्छ ।',
          '**छतमा सोलार नेट-मिटरिङ**: दिउँसो बढी खपत हुने सरकारी भवन र अस्पतालको छतमा सोलार राखी डिजेल जेनेरेटर विस्थापित गर्नुपर्छ ।',
        ],
        [
          '२. मासिक एकाइगत ऊर्जा अनुगमन',
          'मुख्य शाखाहरूमा सब-मिटर राखी मासिक प्रति-कर्मचारी बिजुली खपत तुलना सार्वजनिक गर्दा ऊर्जा मितव्ययिताको संस्कृति बस्छ ।',
        ],
      ],
      conclusion:
        'तापक्रम लक, एलइडी सेन्सर र छतको सोलार नेट-मिटरिङले सरकारी ऊर्जा खर्च र डिजेल निर्भरता स्थायी रूपमा घटाउँछ ।',
    },
    rubric: [
      ['Sets timed HVAC thermostats, LED retrofits, and rooftop solar net-metering', 'एसी समयसीमा, एलइडी बत्ती र छत सौर्य नेट-मिटरिङ प्रणाली लागू गरेको'],
      ['Benchmarks monthly kWh per floor against austerity performance targets', 'तल्लाअनुसार मासिक विद्युत् खपत मापन र मितव्ययिता लक्ष्य तोकेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4358',
    subject: 'Social Protection Frontline Services',
    marks: 5,
    sourceTitle: 'Domestic Violence (Offence & Punishment) Act 2066 & LGOA Sec. 11',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Handling Sensitive Domestic Violence & Elder-Abuse Walk-Ins at Municipal Women’s Cells',
      question:
        'Traumatized survivors of domestic violence or abandoned elderly parents frequently arrive at Municipal Women & Children Cells seeking urgent protection, yet untrained clerks push forced family "reconciliation" inside crowded halls. Design a survivor-centered SOP.',
      introduction:
        'Coerced mediation inside open public desks revictimizes survivors and breaches the Domestic Violence Act 2066.',
      sections: [
        [
          '1. Private Trauma-Informed Intake & Urgent Medical/Police Handoffs',
          '**Dedicated Soundproof Counseling Room**: Immediately move walk-in survivors out of open halls into private rooms staffed by trained female psychosocial counselors.',
          '**No Forced Mediation on Physical/Sexual Abuse**: Offer survivors informed choice between safe-house referral, District Court Protection Orders, or Police FIRs—using mediation *strictly* if voluntarily requested for minor non-violent disputes.',
        ],
        [
          '2. One-Stop Crisis Management (OCMC) & Legal-Aid Linkages',
          'Coordinate seamlessly with **District Hospital OCMC Centers, Safe Houses, and Municipal Emergency Shelter Funds** for immediate food, medical exams, and free legal representation.',
        ],
      ],
      conclusion:
        'Private trauma-informed intake, strict bans on coerced mediation, and rapid OCMC hospital links protect vulnerable survivors safely.',
    },
    ne: {
      title: 'स्थानीय तहका महिला तथा बालबालिका शाखामा आउने घरेलु हिंसा र ज्येष्ठ नागरिक दुव्र्यवहार उजुरीको संवेदनशील व्यवस्थापन',
      question:
        'घरेलु हिंसा वा परिवारबाट अपहेलित ज्येष्ठ नागरिक सहायता माग्दै पालिका आउँदा खुला हलमै असम्बद्ध व्यक्तिअघि जबरजस्ती ‘मिलापत्र’ गराउन खोज्ने प्रवृत्ति छ । पीडित-केन्द्रित संवेदनशील सेवा कार्यविधि बनाउनुहोस् ।',
      introduction:
        'भीडभाडमा गरिने दवाबपूर्ण मिलापत्रले पीडितलाई झन् ठूलो हिंसा र असुरक्षाको जोखिममा धकेल्ने भएकाले गोपनीयता र सुरक्षा प्राथमिक सर्त हुन् ।',
      sections: [
        [
          '१. एकान्त परामर्श कक्ष र आकस्मिक सुरक्षा छनोट',
          '**ध्वनि-निरोधक गोप्य कक्ष**: पीडित आउनासाथ खुला कक्षबाट तालिमप्राप्त महिला मनोसामाजिक परामर्शदाता भएको गोप्य कोठामा लैजानुपर्छ ।',
          '**कुटपिट वा यौन हिंसामा जबरजस्ती मेलमिलाप निषेध**: पीडितको इच्छाविपरीत मेलमिलापको दबाब नदिई सेफ हाउस, प्रहरी उजुरी र अदालतको संरक्षण आदेशको स्वतन्त्र विकल्प दिनुपर्छ ।',
        ],
        [
          '२. ओसीएमसी (OCMC) र निःशुल्क कानुनी सहायता आबद्धता',
          'जिल्ला अस्पतालको **एकद्वार संकट व्यवस्थापन केन्द्र (OCMC)**, सुरक्षित आवास र पालिकाको आकस्मिक राहत कोषसँग तत्काल समन्वय गरी उपचार र कानुनी लडाइँ सुनिश्चित गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'गोप्य परामर्श कक्ष, स्वैच्छिक न्याय छनोट र ओसीएमसी आबद्धताले हिंसा पीडित महिला र ज्येष्ठ नागरिकलाई सुरक्षित संरक्षण दिन्छ ।',
    },
    rubric: [
      ['Integrates confidential safe-house intake, legal aid, and medical referral', 'गोप्य सुरक्षित आवास, निःशुल्क कानुनी सहायता र स्वास्थ्य उपचार समन्वय गरेको'],
      ['Enforces strict victim-identity sealing and 24-hour hotline coordination', 'पीडित पहिचान गोपनीयता र २४-घण्टे हेल्पलाइन समन्वय सुनिश्चित गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4359',
    subject: 'Mass Event & Crowd Logistics',
    marks: 5,
    sourceTitle: 'Local Administration Act 2028 & Public Sanitation Guidelines',
    sourcePath: HERITAGE_PDF,
    en: {
      title: 'Coordinating Major Festival (*Mela*) Crowd Sanitation, Lost-Child Desks & First-Aid Posts',
      question:
        'Hundreds of thousands gather at Pashupatinath *Shivaratri*, Janakpur *Vivaha Panchami*, Gadhimai, or Pathibhara festivals, straining narrow corridors with stampede bottlenecks, waste piles, and separated children. Design a festival logistics SOP.',
      introduction:
        'Preventing stampedes, cholera outbreaks, and lost-person trauma during religious *Melas* depends on disciplined pre-festival site engineering.',
      sections: [
        [
          '1. One-Way Crowd Flow & Medical/Water Infrastructure',
          '**Unidirectional Barricaded Queue Lanes**: Eliminate head-on two-way crowd intersections using clear entry/exit separation, emergency lateral ambulance lanes, and overhead drone/CCTV density monitoring.',
          '**Temporary Bio-Toilets, Safe Drinking Water & First-Aid Tents**: Deploy gender-segregated mobile sanitation blocks serviced every 4 hours alongside standby trauma ambulances and ORS/oxygen booths.',
        ],
        [
          '2. Joint *Khoya-Paya* Lost-Child Command & Price Monitoring',
          'Operate unified **Multi-Lingual Loudspeakers & Police–Volunteer Lost-Child Reunification Desks** using instant digital photo tags while posting approved prasad/parking rate boards.',
        ],
      ],
      conclusion:
        'One-way crowd zoning, rapid sanitation servicing, and centralized *Khoya-Paya* desks turn massive *Melas* into safe spiritual gatherings.',
    },
    ne: {
      title: 'ठूला चाडपर्व तथा मेलामा भीड व्यवस्थापन, सरसफाइ, ‘खोया-पाया’ कक्ष र प्राथमिक उपचार समन्वय कार्यविधि',
      question:
        'शिवरात्रि, विवाह पञ्चमी, गढीमाई वा पाथीभरा मेलामा लाखौँ तीर्थालु जम्मा हुँदा भागदौड, फोहोरमैला, बालबालिका हराउने र आकस्मिक उपचार नपाउने जोखिम हुन्छ । सुरक्षित मेला व्यवस्थापन कार्यविधि बनाउनुहोस् ।',
      introduction:
        'धार्मिक मेलामा हुने मानवीय र स्वास्थ्य दुर्घटना रोक्न मेला सुरु हुनुअघि नै एकतर्फी मार्ग र आधारभूत सेवा पूर्वाधार तयार हुनुपर्छ ।',
      sections: [
        [
          '१. एकतर्फी भीड मार्ग र स्वास्थ्य–सरसफाइ पूर्वाधार',
          '**आवागमन नबाझिने एकतर्फी लेन**: प्रवेश र निकास बाटो पूरै अलग राखी बीचमा आकस्मिक एम्बुलेन्स लेन र ड्रोन/सीसीटीभीबाट भीड घनत्व निगरानी गर्नुपर्छ ।',
          '**घुम्ती शौचालय, शुद्ध पानी र प्राथमिक उपचार**: हरेक ४ घण्टामा सफाइ हुने अस्थायी शौचालय, सुरक्षित पिउने पानी र अक्सिजन/जीवनजलसहितका स्वास्थ्य शिविर राख्नुपर्छ ।',
        ],
        [
          '२. डिजिटल ‘खोया-पाया’ केन्द्र र मूल्य नियन्त्रण',
          'प्रहरी र स्वयंसेवकको संयुक्त **डिजिटल फोटो-आधारित ‘खोया-पाया’ (Lost-Child) कक्ष** तथा बहुभाषिक लाउडस्पिकर चलाउँदै पार्किङ र पूजा सामग्रीको दरसूची अनिवार्य टाँस्नुपर्छ ।',
        ],
      ],
      conclusion:
        'एकतर्फी लेन, नियमित सरसफाइ र डिजिटल खोया-पाया केन्द्रले विशाल धार्मिक मेलालाई सुरक्षित र व्यवस्थित बनाउँछ ।',
    },
    rubric: [
      ['Maps crowd choke-points, mobile toilets, drinking water, and Lost-and-Found hubs', 'भीड नियन्त्रण मार्ग, घुम्ती शौचालय, खानेपानी र खोया-पाया कक्ष व्यवस्थापन गरेको'],
      ['Coordinates waste sweeping shifts and emergency medical evacuation corridors', 'मेला फोहोर सरसफाइ सिफ्ट र एम्बुलेन्स आपत्कालीन करिडोर खुला राखेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4360',
    subject: 'Inventory Audit & Store Accountability',
    marks: 5,
    sourceTitle: 'Financial Procedures & Fiscal Accountability Rules — Annual Physical Stocktake',
    sourcePath: FIN_PDF,
    en: {
      title: 'Running Surprise Physical Store Stocktakes (*Barshik Jinsi Nirikshan*) & Variance Adjustments',
      question:
        'Annual *Jinsi* inspection reports routinely turn into rubber-stamped copies of last year’s storekeeper ledger without counting actual laptops, furniture, or diesel drums on shelves. Establish an authentic surprise stocktake SOP.',
      introduction:
        'Phantom book inventories mask theft, unrecorded staff take-home laptops, and rotting unused stock.',
      sections: [
        [
          '1. Blind Count Methodology & QR/Barcode Asset Tagging',
          '**Independent Blind-Count Sheets**: Issue physical verification teams blank shelf sheets showing item descriptions *without* PAMS book quantities—forcing actual manual barcode scans and headcounts.',
          '**Mandatory Barcode/Engraved Asset Plates**: Stick permanent serial-QR asset tags on every durable item (>Rs. 5,000), tying each laptop or printer inside PAMS explicitly to a named staff custodian.',
        ],
        [
          '2. Statutory Variance Resolution & Custodian Recovery',
          'Investigate shortages above zero tolerance immediately via **7-Day Show-Cause Verification**, deducting unexplained missing asset replacement value straight from the custodian’s salary or *Barabujharath* clearance.',
        ],
      ],
      conclusion:
        'Blind barcode counts and named custodian PAMS tagging turn *Jinsi* inspections from paper rituals into genuine asset safeguards.',
    },
    ne: {
      title: 'वार्षिक तथा आकस्मिक जिन्सी भौतिक निरीक्षण (Physical Stocktake) र फरक मिलान कार्यविधि',
      question:
        'कार्यालयको वार्षिक जिन्सी निरीक्षण प्रतिवेदन भण्डारमा वास्तविक गन्ती नगरी पुरानै खाता सारेर औपचारिकता पूरा गर्ने क्रममा ल्यापटप, फर्निचर वा सामग्री हराएको लुक्ने गरेको छ । यथार्थपरक जिन्सी जाँच कार्यविधि बनाउनुहोस् ।',
      introduction:
        'कागजी मिलानले चोरी, कर्मचारीले घर लगेर नफर्काएका उपकरण र सडेर गएका सामग्रीको वास्तविक क्षति वर्षौँसम्म लुकाइदिन्छ ।',
      sections: [
        [
          '१. ‘ब्लाइन्ड काउन्ट’ विधि र बारकोड ट्यागिङ',
          '**मौज्दात अंक नदेखाई गन्ती**: निरीक्षण समितिलाई सफ्टवेयरको अंक नदेखाई खाली विवरण पाना दिई स्टोर र कोठा-कोठामा गई वास्तविक गन्ती (Blind Count) गराउनुपर्छ ।',
          '**स्थायी बारकोड र व्यक्तिगत जिम्मा**: रु. ५ हजारमाथिका प्रत्येक टिकाउ सामग्रीमा बारकोड टाँसी PAMS प्रणालीमै प्रयोगकर्ता कर्मचारीको नाममा जिम्मा दर्ज गर्नुपर्छ ।',
        ],
        [
          '२. फरक परेमा असुली र बरबुझारथ कडाइ',
          'गन्तीमा सामग्री घटी पाइए ७ दिनभित्र स्पष्टीकरण लिई कारण नखुले **जिम्मावालको तलब वा बरबुझारथबाट प्रचलित बजार मूल्य असुल** गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'ब्लाइन्ड गन्ती, बारकोड ट्यागिङ र व्यक्तिगत जिम्मा अभिलेखले सरकारी जिन्सी सम्पत्तिको पूर्ण रक्षा गर्छ ।',
    },
    rubric: [
      ['Conducts blind physical shelf counts before reconciling Jinsi ledger balances', 'जिन्सी खाता हेर्नुअघि भौतिक गोदामको आकस्मिक अन्धो गणना (Blind Count) गरेको'],
      ['Investigates shortages promptly under Financial Procedure and Fiscal Act rules', 'फरक परेको मौज्दातमा आर्थिक कार्यविधि ऐनअनुसार तत्काल असुली कारबाही गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4361',
    subject: 'Business Continuity & HR Design',
    marks: 5,
    sourceTitle: 'Good Governance Act 2064 & Office Operations Resilience',
    sourcePath: NS_PDF,
    en: {
      title: 'Designing Staff Cross-Training Matrices to Eliminate Single-Person Desk Bottlenecks',
      question:
        'When the sole SuTRA operator, *Malpot* scanner clerk, or GIS engineer takes sick leave or transfers, entire municipal payments or land-registration counters freeze for weeks. Design an office Cross-Training Matrix SOP.',
      introduction:
        'Single-point human failure creates artificial bottlenecks that invite informal extortion and halt essential public services.',
      sections: [
        [
          '1. Role Redundancy ("No Desk of One") Mapping',
          '**Primary + Backup Certified Operator Rule**: Require every mission-critical desk (CGAS/SuTRA accounts, e-GP, PAMS, vital registration, passport biometrics) to maintain at least **Two Cross-Trained Staff** holding active secondary credentials.',
          '**Quarterly 5-Day Job Rotation Exercises**: Schedule planned 5-day shadow rotations where backup clerks actually process routine transactions under supervision so skills never atrophy.',
        ],
        [
          '2. Step-by-Step Desk SOP Cards',
          'Maintain concise **1-Page Visual Desk Manuals** (portal login steps, troubleshooting contacts, statutory checklists) locked in each unit’s shared GIOMS folder for seamless emergency handovers.',
        ],
      ],
      conclusion:
        'Certified backup operators and living desk manuals ensure uninterrupted citizen services despite sudden staff leave or transfers.',
    },
    ne: {
      title: 'एकल कर्मचारी निर्भरता अन्त्य गर्न कार्यालयमा अन्तर-सीप तालिम (Cross-Training Matrix) प्रणाली',
      question:
        'कार्यालयको एकमात्र सूत्र अपरेटर, स्क्यानर कर्मचारी वा जीआईएस प्राविधिक बिदा वा सरुवा हुँदा हप्तौँसम्म भुक्तानी वा नागरिक सेवा ठप्प हुने समस्या छ । एकल निर्भरता हटाउने क्रस-ट्रेनिङ कार्यविधि बनाउनुहोस् ।',
      introduction:
        'कुनै एक व्यक्तिमा मात्र प्रणालीको पासवर्ड र सीप सीमित हुँदा सेवा रोकिने मात्र होइन, एकाधिकार र अनियमितताको जोखिमसमेत बढ्छ ।',
      sections: [
        [
          '१. ‘एक डेस्क, कम्तीमा दुई दक्ष कर्मचारी’ नियम',
          '**प्राथमिक र वैकल्पिक अपरेटर**: CGAS/SuTRA, e-GP, पञ्जीकरण र बायोमेट्रिकजस्ता संवेदनशील डेस्कमा कम्तीमा **दुई जना तालिमप्राप्त कर्मचारी** र अलग-अलग युजर आईडी हुनैपर्छ ।',
          '**त्रैमासिक ५-दिने कार्य-साटासाट अभ्यास**: हरेक तीन महिनामा वैकल्पिक कर्मचारीलाई ५ दिन प्रत्यक्ष काम गराई सीप अद्यावधिक राख्नुपर्छ ।',
        ],
        [
          '२. १-पृष्ठको सरल डेस्क कार्यपुस्तिका',
          'प्रत्येक शाखाको साझा जिओम्स फोल्डरमा पोर्टल चलाउने चरणबद्ध चित्र र प्राविधिक सहयोग नम्बर समेटिएको **१-पृष्ठको डेस्क म्यानुअल** राख्नुपर्छ ।',
        ],
      ],
      conclusion:
        'वैकल्पिक दक्ष अपरेटर र अद्यावधिक डेस्क म्यानुअलले बिदा वा सरुवाका कारण सार्वजनिक सेवा कहिल्यै रोकिन दिँदैन ।',
    },
    rubric: [
      ['Builds a skills-coverage matrix preventing single-person desk bottlenecks', 'एकल कर्मचारी निर्भरता हटाउन बहु-सीप कार्यसक्षमता तालिका तयार पारेको'],
      ['Rotates backup clerks quarterly across revenue, registration, and store desks', 'राजस्व, दर्ता र भण्डार फाँटमा त्रैमासिक वैकल्पिक कार्य-अभ्यास चलाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4362',
    subject: 'Diplomatic & Protocol Logistics',
    marks: 5,
    sourceTitle: 'MOFA Diplomatic Protocol Guidelines & TIA Facilitation',
    sourcePath: GG_PDF,
    en: {
      title: 'Managing Foreign VIP & Technical Delegation Airport–Customs Facilitation Smoothly',
      question:
        'Visiting ministerial delegations, bilateral donor technical missions, and international sports teams frequently experience confusion at Tribhuvan International Airport VIP lounges, visa-on-arrival desks, and equipment customs clearance. Outline a seamless coordination SOP.',
      introduction:
        'First impressions at international gateways reflect national administrative competence and diplomatic hospitality.',
      sections: [
        [
          '1. 72-Hour Single-Window Arrival Advance Manifest',
          '**Unified Protocol–Immigration–Customs–Police Checklist**: Circulate one MOFA/Host-Ministry arrival sheet 72 hours ahead verifying diplomatic/official passport visas, VIP lounge quotas, security motorcade level, and temporary ATA-carnet gear imports (broadcast cameras, medical kits).',
          '**Pre-Cleared On-Arrival Desk Routing**: Pre-encode diplomatic/conference delegate visas inside Immigration systems before landing to avoid terminal bottlenecks.',
        ],
        [
          '2. Strictly Proportional VIP Lounge Criteria',
          'Apply transparent Gazette VIP lounge tiers—preventing political hangers-on from crowding restricted airside gates.',
        ],
      ],
      conclusion:
        '72-hour unified airport manifests and pre-cleared temporary equipment permits deliver dignified, glitch-free international delegation handling.',
    },
    ne: {
      title: 'विदेशी विशिष्ट अतिथि र प्राविधिक प्रतिनिधिमण्डलको विमानस्थल–भन्सार सहजीकरण कार्यविधि',
      question:
        'विदेशी मन्त्री, विकास साझेदार टोली र अन्तर्राष्ट्रिय खेलकुद प्रतिनिधिमण्डल त्रिभुवन विमानस्थलमा ओर्लंदा भिसा, भीआईपी कक्ष र प्राविधिक उपकरण जाँचपासमा समन्वय अभाव देखिने गरेको छ । सहज सहजीकरण कार्यविधि बनाउनुहोस् ।',
      introduction:
        'अन्तर्राष्ट्रिय विमानस्थलमा हुने छिटो र मर्यादित स्वागतले मुलुकको कूटनीतिक परिपक्वता र प्रशासनिक दक्षता झल्काउँछ ।',
      sections: [
        [
          '१. ७२-घण्टे एकीकृत आगमन समन्वय तालिका',
          '**परराष्ट्र–अध्यागमन–भन्सार–सुरक्षा साझा सूची**: पाहुना आउनु ७२ घण्टाअगावै राहदानी विवरण, आगमन भिसा, भीआईपी कक्ष अनुमति र क्यामेरा/मेडिकल उपकरणको अस्थायी भन्सार छुट विवरण एकै तालिकामा पठाउनुपर्छ ।',
          '**आगमनपूर्व प्रणालीगत स्वीकृति**: प्रतिनिधिमण्डलको भिसा विवरण अध्यागमन प्रणालीमा पहिले नै प्रविष्ट गरी विमानस्थलमा पर्खन नपर्ने बनाउनुपर्छ ।',
        ],
        [
          '२. भीआईपी कक्षमा मापदण्डको कडाइ',
          'असम्बन्धित व्यक्तिहरूको भीड रोक्न राजपत्रमा तोकिएको मापदण्डअनुसार मात्र विमानस्थल विशिष्ट कक्ष प्रवेश अनुमति दिनुपर्छ ।',
        ],
      ],
      conclusion:
        'अग्रिम एकीकृत आगमन तालिका र अस्थायी भन्सार सहजीकरणले विदेशी प्रतिनिधिमण्डल व्यवस्थापनलाई चुस्त र मर्यादित बनाउँछ ।',
    },
    rubric: [
      ['Coordinates MoFA protocol, TIA VIP lounge, immigration, and customs green-channel', 'परराष्ट्र प्रोटोकल, विमानस्थल भिआइपी कक्ष, अध्यागमन र भन्सार समन्वय गरेको'],
      ['Balances diplomatic courtesy with security screening and convoy scheduling', 'कूटनीतिक सम्मान, सुरक्षा जाँच र सवारी मार्ग समयतालिका सन्तुलित राखेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4363',
    subject: 'Hospital Operations & Contract Control',
    marks: 5,
    sourceTitle: 'Health Institution Operation Standards & Public Procurement',
    sourcePath: FIN_PDF,
    en: {
      title: 'Auditing Public Hospital Laundry, Dietary Kitchen & Bio-Medical Incinerator Vendors',
      question:
        'Outsourced patient dietary kitchens, linen laundries, and bio-medical waste autoclaves at provincial/district hospitals often cut corners on nutrition, infection control, and needle disposal while billing full monthly fees. Design a strict hospital vendor audit SOP.',
      introduction:
        'Poor hospital vendor oversight causes hospital-acquired infections (HAIs) and illegal hazardous waste dumping.',
      sections: [
        [
          '1. Clinical Hygiene & Nutritional Compliance Gates',
          '**Daily Matron & Dietitian Spot-Checks**: Audit inpatient meal caloric portions against contracted menus and inspect sterile separation of infectious ward linens vs clean packs using chlorine-bleach concentration strips.',
          '**Autoclave Logbooks & Manifested Ash Disposal**: Verify autoclave temperature/pressure spore-test strips weekly alongside signed municipal hazardous-waste landfill receipts so sharps never reach open drains.',
        ],
        [
          '2. SLA Penalty Deductions Tied to Infection-Control Committees',
          'Empower the **Hospital Infection Control Committee** to trigger automatic 5%–15% monthly invoice penalties upon failed hygiene audits.',
        ],
      ],
      conclusion:
        'Spore-strip autoclave logs, dietician spot-checks, and infection-committee fee deductions keep hospital support vendors accountable.',
    },
    ne: {
      title: 'सार्वजनिक अस्पतालका लन्ड्री, बिरामी भान्सा र बायो-मेडिकल फोहोर ठेकेदारको लेखापरीक्षण कार्यविधि',
      question:
        'अस्पतालमा आउटसोर्स गरिएका बिरामी खाना, कपडा धुलाइ र संक्रामक फोहोर निर्मलीकरण ठेकेदारले गुणस्तर र संक्रमण नियन्त्रणमा सम्झौता गरी पूरा मासिक बिल भुक्तानी लिने जोखिम छ । अस्पताल ठेकेदार निरीक्षण कार्यविधि बनाउनुहोस् ।',
      introduction:
        'अस्पतालका सहायक सेवामा हुने लापरबाहीले बिरामीमा संक्रमण फैलाउने र जोखिमयुक्त सिरिन्ज–रगत बाहिर फालिने गम्भीर खतरा निम्त्याउँछ ।',
      sections: [
        [
          '१. क्लिनिकल स्वच्छता र पोषण अनुपालन परीक्षण',
          '**दैनिक नर्सिङ तथा डाइटिसियन जाँच**: बिरामीको खानामा तोकिएको पोषण तौल र संक्रमित तथा सफा तन्ना अलग-अलग धुने क्लोरिन मापदण्ड दैनिक जाँच्नुपर्छ ।',
          '**अटोक्लेभ स्पोर-टेस्ट र फोहोर रसिद**: संक्रामक फोहोर निर्मलीकरण मेसिनको साप्ताहिक तापक्रम/स्पोर परीक्षण र सुरक्षित विसर्जनको रसिद अनिवार्य रुजु गर्नुपर्छ ।',
        ],
        [
          '२. संक्रमण नियन्त्रण समितिको सिफारिसमा भुक्तानी कटौती',
          'अस्पताल संक्रमण नियन्त्रण समितिको प्रतिवेदनमा त्रुटि देखिए **मासिक बिलबाट ५ देखि १५ प्रतिशत स्वतः जरिवाना कटौती** हुने सर्त लागू गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'स्पोर परीक्षण, पोषण जाँच र संक्रमण समितिमा आधारित शुल्क कटौतीले अस्पतालका सहायक सेवा सुरक्षित र गुणस्तरीय राख्छ ।',
    },
    rubric: [
      ['Enforces infectious-linen segregation, autoclave sterilization, and ash disposal', 'संक्रमित कपडा वर्गीकरण, अटोक्लेभ निर्मलीकरण र भस्म व्यवस्थापन जाँच गरेको'],
      ['Monitors kitchen diet nutrition, pest control, and waste-contractor SLAs', 'अस्पताल भान्छा पोषण गुणस्तर, कीट नियन्त्रण र ठेक्का सेवास्तर अनुगमन गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4364',
    subject: 'Outreach Service Delivery',
    marks: 5,
    sourceTitle: 'Good Governance Act 2064 & District Integrated Mobile Camps',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Operating Seasonal *Ghumti Sewa* Mobile Camps via Boats & Mule Logistics in Flooded Tarai & Upper Humla',
      question:
        'Monsoon river islands in Tarai districts and snowbound valleys in Upper Dolpa/Humla stay cut off from district headquarters for months, isolating citizens needing citizenship, disability IDs, and veterinary care. Design a resilient *Ghumti Sewa* (Mobile Camp) SOP.',
      introduction:
        'Bringing multi-agency state desks physically to isolated settlements fulfills inclusive governance where roads and fiber fail.',
      sections: [
        [
          '1. Pre-Announced Multi-Agency Convergence & Offline Kits',
          '**Seasonal Pre-Monsoon / Autumn Calendars**: Schedule joint camps carrying CDO Citizenship, Vital Registration, Disability Screening Doctors, Land-Tax, and Agri-Vet teams via boats or mule caravans before peak isolation.',
          '**Offline Encrypted Enrollment Laptops + Portable Solar Power**: Equip camps with satellite/offline NID & CCIMS capture kits plus portable LiFePO4 solar banks syncing seamlessly back at HQ.',
        ],
        [
          '2. Ward-Led Pre-Verification Avoiding Wasted Trips',
          'Deploy **Ward Secretaries 7 Days Prior** to pre-check elderly/disabled applicants’ documents and *Sarjamin* so every camp visitor receives completed IDs on the spot.',
        ],
      ],
      conclusion:
        'Pre-verified Ward lists, solar offline enrollment kits, and seasonal boat/mule teams turn *Ghumti Sewa* into reliable last-mile justice.',
    },
    ne: {
      title: 'बाढीग्रस्त तराई र उच्च हिमाली भेगमा डुङ्गा तथा खच्चरमार्फत घुम्ती सेवा (Ghumti Sewa) सञ्चालन कार्यविधि',
      question:
        'वर्षामा नदीले घेरिएका तराईका टापु र हिउँदमा हिउँले थुनिने उपल्लो हुम्ला–डोल्पाका बस्ती नागरिकता, अपाङ्गता परिचयपत्र र पशु–स्वास्थ्य सेवाबाट महिनौँ वञ्चित हुन्छन् । दुर्गम घुम्ती सेवा सञ्चालन कार्यविधि बनाउनुहोस् ।',
      introduction:
        'सडक र इन्टरनेट नपुगेका बस्तीमा राज्य स्वयं बहु-निकाय टोली लिएर पुग्नु समावेशी सुशासनको वास्तविक रूप हो ।',
      sections: [
        [
          '१. मौसमी पूर्व-तालिका र अफलाइन सौर्य प्रविधि',
          '**एकीकृत बहु-सेवा टोली**: नाकाबन्दी वा बाढीअगावै नागरिकता, पञ्जीकरण, अपाङ्गता स्वास्थ्य जाँच र कृषि–पशु विशेषज्ञसहितको टोली डुङ्गा वा खच्चरबाट पठाउनुपर्छ ।',
          '**पोर्टेबल सोलार र अफलाइन किट**: ब्याट्रीसहितको सोलार र अफलाइन डाटा संकलन ल्यापटप लगी सदरमुकाम फर्केपछि सर्भरमा सिङ्क गर्ने व्यवस्था मिलाउनुपर्छ ।',
        ],
        [
          '२. ७ दिनअगावै वडाबाट पूर्व-प्रमाणीकरण',
          'टोली पुग्नु ७ दिनअगावै वडा सचिवले लाभग्राहीको सर्जमिन र कागजात तयार पारिदिँदा शिविरकै दिन नागरिकले हातहातै प्रमाणपत्र पाउँछन् ।',
        ],
      ],
      conclusion:
        'वडाको पूर्व-तयारी, पोर्टेबल सौर्य किट र मौसमी डुङ्गा–खच्चर यातायातले दुर्गमका नागरिकलाई घरदैलोमै प्रभावकारी राज्य सेवा दिलाउँछ ।',
    },
    rubric: [
      ['Combines multi-agency citizenship, banking, and health teams via offline sync', 'नागरिकता, बैङ्किङ र स्वास्थ्य टोलीलाई अफलाइन प्रविधिसहित एकीकृत घुम्ती शिविरमा खटाएको'],
      ['Plans seasonal river/trail logistics and publishes prior ward schedules', 'नदी/खच्चड मार्ग ढुवानी योजना र अग्रिम वडा कार्यतालिका प्रकाशन गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4365',
    subject: 'Local E-Governance & Service SLAs',
    marks: 5,
    sourceTitle: 'Local Government Operation Act 2074 — Ward Recommendations & SLAs',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Standardizing Ward-to-Municipality Digital Escalation SLAs for Vital & Recommendation Services',
      question:
        'Ward offices frequently lack harmonized recommendation (*Sifaris*) templates and bounce applicants back and forth to Municipal centers over minor boundary or relationship verifications. Design an automated Ward-to-Municipality digital SLA workflow.',
      introduction:
        'Seamless digital *Sifaris* routing between Wards and Municipal headquarters cuts citizen travel costs across sprawling rural hills.',
      sections: [
        [
          '1. Unified Standardized Digital *Sifaris* Templates',
          '**Municipal-Wide Digital *Sifaris* Catalog**: Standardize all 40+ Ward recommendation letters inside a single shared web portal pre-linked to VERSP-MIS and Property Tax records—removing arbitrary custom formats across Wards.',
          '**QR Signature & Direct Electronic Forwarding**: Enable Ward Chairs/Secretaries to digitally endorse *Sifaris* files routed instantly to Municipal engineering, judicial, or social-security desks without citizens carrying paper folders miles uphill.',
        ],
        [
          '2. Escalating SLA Red-Flag Dashboards',
          'Set automated **24-Hour SLA Clocks** inside municipal portals escalating overdue Ward or *Palika* desk files directly to the Chief Administrative Officer’s daily morning dashboard.',
        ],
      ],
      conclusion:
        'Standardized digital *Sifaris* templates and 24-hour escalation SLAs save rural citizens days of steep hillside commuting.',
    },
    ne: {
      title: 'वडा र पालिका केन्द्रबीच सिफारिस तथा पञ्जीकरण सेवाको डिजिटल समयसीमा (SLA) कार्यविधि',
      question:
        'वडा कार्यालयपिच्छे सिफारिसको ढाँचा फरक पर्ने र सानो प्रमाणित गर्नसमेत नागरिकले घण्टौँ हिँडेर पालिका धाउनुपर्ने बाध्यता छ । वडा–पालिका डिजिटल समन्वय र सेवास्तर कार्यविधि बनाउनुहोस् ।',
      introduction:
        'वडा र पालिका केन्द्रबीच कागजी फाइल ओसार्ने बोझ हटाउन एकरूप डिजिटल सिफारिस पोर्टल र बाध्यकारी समयसीमा आवश्यक हुन्छ ।',
      sections: [
        [
          '१. एकरूप डिजिटल सिफारिस ढाँचा र सोझो प्रेषण',
          '**एकीकृत सिफारिस पोर्टल**: कर र पञ्जीकरण प्रणालीसँग जोडिएका ४० भन्दा बढी सिफारिसका मानक ढाँचा पालिकाभरि एकै पोर्टलमा राख्नुपर्छ ।',
          '**क्यूआर डिजिटल प्रेषण**: वडाबाट डिजिटल हस्ताक्षर भएको सिफारिस सीधै पालिकाको इन्जिनियरिङ, न्यायिक वा सामाजिक सुरक्षा शाखामा पुग्ने र नागरिकले फाइल बोक्न नपर्ने बनाउनुपर्छ ।',
        ],
        [
          '२. २४-घण्टे सेवास्तर (SLA) चेतावनी प्रणाली',
          '२४ घण्टाभित्र फाइल अघि नबढेमा प्रणालीबाट स्वतः प्रमुख प्रशासकीय अधिकृतको ड्यासबोर्डमा रातो संकेत जाने अनुगमन लागू गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'एकीकृत डिजिटल सिफारिस प्रणाली र २४-घण्टे चेतावनी ड्यासबोर्डले ग्रामीण नागरिकको अनावश्यक यातायात र समय खर्च जोगाउँछ ।',
    },
    rubric: [
      ['Establishes uniform SLA timers across Ward recommendations and Palika sign-offs', 'वडा सिफारिस र पालिका स्वीकृतिमा एकरूप सेवास्तर समयसीमा तोकेको'],
      ['Prevents duplicate tax receipts via linked digital Ward-Palika ledgers', 'वडा-पालिका डिजिटल प्रणाली जोडेर दोहोरो कर रसिद र ढिलासुस्ती रोकेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4366',
    subject: 'Payroll & Deduction Accounting',
    marks: 5,
    sourceTitle: 'Financial Procedures Rules & Employee Provident/CIT/Tax Payroll Norms',
    sourcePath: FIN_PDF,
    en: {
      title: 'Managing Staff Loan & Cooperative Payroll Deductions Accurately on TSA/SuTRA Systems',
      question:
        'Accounts sections routinely deduct Employee Provident Fund (EPF), Citizen Investment Trust (CIT), SSF, and staff cooperative EMIs from monthly salaries but fail to remit amounts timely—costing employees penalty interest and lost dividends. Design a zero-lag payroll remittance SOP.',
      introduction:
        'Withheld employee deductions represent trust money; delayed remittance penalizes staff financially and breaches statutory fiduciary duties.',
      sections: [
        [
          '1. Synchronized Payroll-to-Sub-Ledger Straight-Through Processing',
          '**One-Click Bundled Remittance**: Configure CGAS/SuTRA salary batches so EPF (*Karmachari Sanchaya Kosh*), CIT (*Nagrik Lagani Kosh*), Social Security Tax, and verified cooperative deductions dispatch via automated ConnectIPS APIs on the *exact same day* net salaries hit staff accounts.',
          '**Zero Manual Split Cheques**: Eliminate disconnected manual schedule entries by syncing PIS employee codes directly with EPF/CIT/PAN numbers.',
        ],
        [
          '2. Monthly Employee Digital Payslip Verification',
          'Send automated **Monthly Itemized Payslips & Deduction Confirmation SMS** allowing staff to detect missing EPF/CIT credits immediately rather than discovering 5-year gaps at retirement.',
        ],
      ],
      conclusion:
        'Straight-through salary-day deduction transfers paired with automated employee confirmation SMS eliminate provident/loan credit lags.',
    },
    ne: {
      title: 'कर्मचारीको संचय कोष, नागरिक लगानी कोष र सहकारी ऋण कट्टी TSA/SuTRA बाट त्रुटिरहित दाखिला प्रणाली',
      question:
        'लेखा शाखाले कर्मचारीको तलबबाट संचय कोष, नागरिक लगानी कोष र सहकारी किस्ता कट्टी गर्ने तर कोषमा समयमै दाखिला नगरीदिँदा कर्मचारीले ब्याज र लाभांश गुमाउने समस्या छ । शून्य-विलम्ब तलब कट्टी दाखिला कार्यविधि बनाउनुहोस् ।',
      introduction:
        'तलबबाट काटिएको रकम कर्मचारीको निजी बचत र नासो भएकाले सोही दिन सम्बन्धित कोषमा जम्मा हुनु कानुनी तथा नैतिक दायित्व हो ।',
      sections: [
        [
          '१. तलब भुक्तानीसँगै एकीकृत स्वचालित प्रेषण',
          '**एउटै क्लिकमा बन्डल ट्रान्सफर**: CGAS र SuTRA बाट तलब निकासा हुनासाथै कर्मचारी संचय कोष, नागरिक लगानी कोष, सामाजिक सुरक्षा कर र सहकारी ऋण एपीआईमार्फत सोही दिन जम्मा हुनुपर्छ ।',
          '**PIS र कोष नम्बर आबद्धता**: कर्मचारी संकेत नम्बर, प्यान र कोष परिचय नम्बर एकपटक रुजु गरी म्यानुअल विवरण भर्ने त्रुटि हटाउनुपर्छ ।',
        ],
        [
          '२. मासिक डिजिटल पे-स्लिप र एसएमएस पुष्टि',
          'हरेक महिना कट्टी जम्मा हुनासाथ कर्मचारीको मोबाइलमा पे-स्लिप र जम्मा भएको सन्देश जाँदा अवकाशको बेलामा हिसाब हराउने समस्या अन्त्य हुन्छ ।',
        ],
      ],
      conclusion:
        'तलबकै दिन हुने स्वचालित कोष प्रेषण र मासिक एसएमएस पुष्टिले कर्मचारीको अवकाश बचत र ब्याज सुरक्षा पूर्ण ग्यारेन्टी गर्छ ।',
    },
    rubric: [
      ['Reconciles TSA/SuTRA payroll withholdings with EPF, CIT, and TDS challans monthly', 'TSA/SuTRA तलब कट्टीलाई सञ्चय कोष, नागरिक लगानी कोष र TDS सँग मासिक भिडाएको'],
      ['Blocks late-remittance penalties through automated pre-cutoff alerts', 'म्यादअघि स्वचालित चेतावनी प्रणाली राखी बिलम्ब जरिवाना रोकेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4367',
    subject: 'Municipal Utility & SLA Management',
    marks: 5,
    sourceTitle: 'LGOA 2074 & Municipal Infrastructure Maintenance Contracts',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Auditing Municipal Streetlight Smart-Meter Power Bills & Maintenance Contractor SLAs',
      question:
        'Municipalities face sky-high unmetered NEA streetlight arrears alongside darkened roads where maintenance contractors delay replacing burned-out LED drivers for months. Design an automated streetlight billing and maintenance SLA system.',
      introduction:
        'Estimated unmetered flat billing breeds inter-governmental NEA disputes, while dark wards endanger nighttime pedestrian and women’s safety.',
      sections: [
        [
          '1. Dedicated Smart Streetlight Meters & Timer/Photocell Controls',
          '**Separate Automated Streetlight Metering**: Install calibrated NEA smart feeders with automatic astronomical timers/photocells preventing streetlights from burning during broad daylight—reconciling municipal–NEA bills strictly on actual kWh.',
          '**Asset-Tagged Pole GIS Map**: Number every municipal light pole on GIS so citizens report dead lamps by scanning or messaging the Pole ID.',
        ],
        [
          '2. 72-Hour Contractor Replacement SLA & Penalty Deductions',
          'Tie quarterly maintenance contractor retainers to **Verified Photo-Timestamped 72-Hour Lamp Repairs**, deducting pro-rata penalties automatically for unresolved outages.',
        ],
      ],
      conclusion:
        'Smart feeder timers, GIS pole IDs, and 72-hour photo-verified repair SLAs simultaneously resolve NEA arrears and keep streets illuminated.',
    },
    ne: {
      title: 'नगरपालिकाको सडक बत्ती स्मार्ट-मिटर विद्युत् बिल तथा मर्मत ठेकेदार सेवास्तर (SLA) लेखापरीक्षण कार्यविधि',
      question:
        'दिउँसै सडक बत्ती बलिराख्ने तर राति बत्ती बिग्रँदा ठेकेदारले महिनौँ नफेरिदिने र विद्युत् प्राधिकरणसँग अनुमानित बिलको बक्यौता विवाद चुलिने समस्या छ । स्मार्ट सडक बत्ती व्यवस्थापन कार्यविधि बनाउनुहोस् ।',
      introduction:
        'मिटररहित अनुमानित बिलिङले स्थानीय तह–प्राधिकरण विवाद बढाउँछ भने अँध्यारो सडकले महिला तथा पैदलयात्री सुरक्षामा असर पार्छ ।',
      sections: [
        [
          '१. छुट्टै स्मार्ट मिटर र स्वचालित सेन्सर नियन्त्रण',
          '**स्वतन्त्र मिटर र टाइमर/फोटोसेल**: सडक बत्ती लाइनमा छुट्टै स्मार्ट मिटर र सूर्यास्त/सूर्योदयअनुसार बल्ने–निभ्ने सेन्सर जोडी दिउँसो बत्ती बल्ने बर्बादी रोक्नुपर्छ ।',
          '**जीआईएस पोल नम्बरिङ**: प्रत्येक पोलमा स्पष्ट नम्बर राखी नागरिकले मोबाइलबाटै बिग्रिएको पोलको उजुरी पठाउन सक्ने बनाउनुपर्छ ।',
        ],
        [
          '२. ७२-घण्टे मर्मत समयसीमा र बिल कटौती',
          'ठेकेदारको त्रैमासिक भुक्तानीलाई **७२ घण्टाभित्र मर्मत गरी जियो-ट्याग फोटो अपलोड** गर्ने सर्तसँग जोडी ढिलाइ भए स्वतः जरिवाना काट्नुपर्छ ।',
        ],
      ],
      conclusion:
        'स्मार्ट मिटर, अटोमेटिक टाइमर र ७२-घण्टे मर्मत कार्यविधिले सडक बत्ती बक्यौता विवाद र अँध्यारो सडक दुवै समस्या सुल्झाउँछ ।',
    },
    rubric: [
      ['Ties contractor O&M payments to smart-meter uptime and fault-repair logs', 'स्मार्ट मिटर अपटाइम र मर्मत अभिलेखका आधारमा मात्र ठेकेदार भुक्तानी गरेको'],
      ['Resolves NEA-Palika tariff billing disputes through joint sub-meter audits', 'विद्युत् प्राधिकरण र पालिकाबीच संयुक्त सब-मिटर जाँचबाट महसुल विवाद सुल्झाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4368',
    subject: 'Executive Transition & Asset Custody',
    marks: 5,
    sourceTitle: 'Local Government Operation Act 2074 & Public Asset Custody Rules',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Managing Post-Election Office Transition & Asset Custody Audits for Outgoing Elected Executives',
      question:
        'When five-year terms of Mayors, Deputy Mayors, Ward Chairs, or Ministry Executives end, incoming teams regularly discover missing official SUVs, unreturned laptops, pending *Peski* advances, and vanished contract files. Design a mandatory Transition Handover SOP.',
      introduction:
        'Institutional continuity requires formalized custody handovers before outgoing political executives exit public office.',
      sections: [
        [
          '1. Mandatory 15-Day Pre-Exit Asset & File *Barabujharath*',
          '**CAO–Storekeeper Transition Audit Matrix**: Two weeks prior to election expiry/handover, freeze outgoing vehicle fuel cards, retrieve all PAMS-tagged laptops/tablets/official seals, and sign a binding *Transition Status Dossier*.',
          '**Clear Financial & Litigation Briefing Pack**: Summarize active bank balances, unspent conditional grants, top 10 ongoing procurement milestones, and pending High Court/CIAA deadlines.',
        ],
        [
          '2. Personal Clearance Linked to Final Benefit Settlement',
          'Require formal **PAMS Asset-Clearance Signatures** before releasing outgoing political executives’ final monthly allowances or retirement entitlements.',
        ],
      ],
      conclusion:
        'Structured PAMS transition audits and institutional briefing packs protect public assets and ensure smooth democratic handovers.',
    },
    ne: {
      title: 'निर्वाचन वा पदावधि समाप्तिपछिको कार्यालय हस्तान्तरण र निवर्तमान पदाधिकारीको सम्पत्ति बरबुझारथ कार्यविधि',
      question:
        'नगरप्रमुख, वडाध्यक्ष वा कार्यकारी पदाधिकारीको कार्यकाल सकिएर बाहिरिँदा सरकारी सवारीसाधन, ल्यापटप, छाप र चालू फाइल फिर्ता नहुने तथा नयाँ नेतृत्वले अन्योल भोग्नुपर्ने समस्या छ । अनिवार्य हस्तान्तरण कार्यविधि बनाउनुहोस् ।',
      introduction:
        'लोकतान्त्रिक सत्ता हस्तान्तरणसँगै संस्थागत स्मृति र सार्वजनिक सम्पत्तिको अक्षुण्ण सुरक्षाका लागि औपचारिक बरबुझारथ आवश्यक हुन्छ ।',
      sections: [
        [
          '१. बहिर्गमनअघिको १५-दिने अनिवार्य सम्पत्ति र फाइल बरबुझारथ',
          '**जिन्सी तथा सवारी फिर्ता तालिका**: कार्यकाल सकिनु दुई साताअगावै सरकारी गाडी, इन्धन कार्ड, प्याम्समा दर्ता ल्यापटप र आधिकारिक छाप बुझिलिएको भरपाई गराउनुपर्छ ।',
          '**नयाँ नेतृत्वका लागि संस्थागत ब्रिफिङ नोट**: बैंक मौज्दात, चालू ठेक्का, अदालतका विचाराधीन मुद्दा र अख्तियार/महालेखाका निर्देशन समेटिएको संक्षिप्त हस्तान्तरण पुस्तिका तयार पार्नुपर्छ ।',
        ],
        [
          '२. अन्तिम सुविधासँग जिन्सी क्लियरेन्स आबद्धता',
          'निवर्तमान पदाधिकारीको अन्तिम महिनाको सुविधा फर्स्योट गर्नुअघि **भण्डार र लेखा शाखाको क्लियरेन्स** अनिवार्य गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'योजनाबद्ध बरबुझारथ र संस्थागत ब्रिफिङ पुस्तिकाले सत्ता परिवर्तनका बेला हुने सम्पत्ति लोप र प्रशासनिक शून्यता अन्त्य गर्छ ।',
    },
    rubric: [
      ['Uses standardized Barabujharath checklists covering seals, vehicles, bank keys, and litigation', 'छाप, सवारी, बैंक हस्ताक्षर र मुद्दा अभिलेख समेटिएको बरबुझारथ सूची लागू गरेको'],
      ['Freezes last-week discretionary spending while ensuring continuity of daily services', 'निर्वाचनपछिको जथाभावी खर्च रोकी दैनिक सेवा प्रवाह निरन्तर राखेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4369',
    subject: 'Field Workforce Attendance',
    marks: 5,
    sourceTitle: 'Civil Service Act 2049 & Digital Field Attendance Norms',
    sourcePath: CSA_PDF,
    en: {
      title: 'Implementing Biometric & Field Geo-Fenced Attendance for Forest Rangers & Road Overseers',
      question:
        'Rural health-post staff, agricultural JTs/JTAs, forest rangers, and municipal sub-engineers work across dispersed sites where wall-mounted office fingerprint machines fail—or invite ghost attendance. Design a fair mobile geo-fenced attendance SOP.',
      introduction:
        'Holding field technicians inside headquarters merely to punch biometric clocks defeats outreach, while unlogged field absences harm villages.',
      sections: [
        [
          '1. Offline-Capable Geo-Fenced Mobile Check-Ins',
          '**Site-Tagged Biometric App Check-In**: Deploy a lightweight government app using phone biometrics + GPS coordinates logged directly at project sites, community health clinics, or forest beat posts—working offline and syncing when cellular signals return.',
          '**Visit Output Pairing**: Require field check-ins to attach simple 1-photo/1-line inspection notes (e.g., canal concrete pour check, livestock vaccination tally).',
        ],
        [
          '2. Travel-Safety & Privacy Safeguards',
          'Restrict GPS capture strictly to **Check-In/Check-Out Duty Timestamps** (zero 24/7 continuous tracking) while synchronizing verified field-visit days directly into monthly payroll sheets.',
        ],
      ],
      conclusion:
        'Check-in-only offline geo-fenced apps verify genuine village outreach fairly without forcing field engineers back to headquarters.',
    },
    ne: {
      title: 'वन रक्षक, कृषि प्राविधिक र सडक ओभरसियरका लागि जियो-फेन्स (Geo-Fenced) मोबाइल हाजिरी प्रणाली',
      question:
        'फिल्डमा खटिनुपर्ने स्वास्थ्यकर्मी, कृषि जेटीए, वन रक्षक र सब-इन्जिनियरलाई कार्यालयको भित्तोमा थम्प्रिन्ट हान्न बोलाउँदा फिल्डको काम रोकिने र नबोलाउँदा हाजिरी छल्ने समस्या छ । निष्पक्ष मोबाइल हाजिरी कार्यविधि बनाउनुहोस् ।',
      introduction:
        'फिल्ड प्राविधिकलाई कार्यालयमै बाँध्नु सेवाप्रवाहविरोधी हो भने अनुगमनरहित छोड्नु अनुशासनहीनता हो; जियो-फेन्स्ड प्रविधि यसको सन्तुलित समाधान हो ।',
      sections: [
        [
          '१. अफलाइन चल्ने जियो-फेन्स मोबाइल चेक-इन',
          '**कार्यस्थल जीपीएस र बायोमेट्रिक एप**: निर्माण स्थल, स्वास्थ्य चौकी वा वन पोष्टमा पुगेर औँठाछाप र जीपीएस लोकेसनसहित चेक-इन गर्ने हल्का मोबाइल एप (नेट नचल्दा पछि सिङ्क हुने) चलाउनुपर्छ ।',
          '**संक्षिप्त कार्य-फोटो संलग्नता**: फिल्ड हाजिरीसँगै कामको एक थान जियो-ट्याग फोटो र संक्षिप्त नोट अपलोड हुने व्यवस्था गर्नुपर्छ ।',
        ],
        [
          '२. गोपनीयता सुरक्षा र तलब आबद्धता',
          'कर्मचारीको २४ घण्टा ट्र्याकिङ नगरी **ड्युटी समयको चेक-इन/चेक-आउट बिन्दु मात्र** रेकर्ड गरी मासिक तलब हाजिरीमा स्वतः जोडिनुपर्छ ।',
        ],
      ],
      conclusion:
        'गोपनीयता-सुरक्षित जियो-फेन्स हाजिरीले प्राविधिकलाई गाउँमै खटाउन सहज बनाउँदै वास्तविक फिल्ड उपस्थिति प्रमाणित गर्छ ।',
    },
    rubric: [
      ['Combines geo-fenced mobile check-ins with verifiable field-visit deliverables', 'जीपीएस उपस्थिति सँगै स्थलगत प्रतिवेदन र सरोकारवाला प्रमाणीकरण जोडेको'],
      ['Provides offline sync fallbacks for zero-connectivity Himalayan duty posts', 'नेटवर्क नभएको दुर्गम क्षेत्रमा अफलाइन लगिङ र समकक्षी प्रमाणीकरण राखेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4370',
    subject: 'Citizen-Centric Process Design',
    marks: 5,
    sourceTitle: 'Good Governance Act 2064 — Service Simplification & Citizen Access',
    sourcePath: GG_PDF,
    en: {
      title: 'Running Plain-Nepali Citizen Form Simplification Workshops to Cut Rejection Rates',
      question:
        'Citizens routinely hire outside writers because official applications for business registration, social security, and land deeds use archaic Sanskritized legalese (*"Shree... Nivedan Chadhauchhu Ki..."*) and demand redundant attachments. Design a Form Simplification Workshop SOP.',
      introduction:
        'Opaque bureaucratic jargon excludes ordinary citizens and generates needless desk rejections and middleman reliance.',
      sections: [
        [
          '1. Plain-Language Audit & Eliminating Redundant Attachments',
          '**"Once-Only" Document Pruning**: Convene frontline clerks and citizen representatives quarterly to strike obsolete requirements (like asking citizens to attach photocopies of *Malpot* tax receipts already held internally or notarized stamps not mandated by law).',
          '**Checkbox Plain-Nepali Templates + Visual Samples**: Redesign top 20 high-volume forms into single-page checkbox grids in conversational Nepali/mother tongues alongside laminated filled-in sample boards at every desk.',
        ],
        [
          '2. Tracking First-Pass Approval Rates',
          'Measure success via declining **First-Visit Form Rejection Rates** and falling external writer complaints.',
        ],
      ],
      conclusion:
        'Plain-Nepali checkbox forms and pruning redundant attachments allow every literate citizen to apply independently without paying scribes.',
    },
    ne: {
      title: 'नागरिक फारम सरलीकरण कार्यशाला: क्लिष्ट भाषा हटाएर फारम अस्वीकृति दर घटाउने विधि',
      question:
        'व्यापार दर्ता, सामाजिक सुरक्षा र मालपोतका निवेदनमा जटिल कानुनी भाषा र अनावश्यक कागजात मागिँदा सामान्य नागरिकले बाहिर लेखापढी खोज्नुपर्ने र फारम रित्तै फर्किने समस्या छ । फारम सरलीकरण कार्यविधि बनाउनुहोस् ।',
      introduction:
        'अनावश्यक संस्कृतनिष्ठ शब्दावली र दोहोरिने कागजातको मागले नागरिकलाई प्रशासनबाट टाढा धकेल्छ र बिचौलियामा निर्भर बनाउँछ ।',
      sections: [
        [
          '१. सरल नेपाली भाषा र दोहोरिएका कागजात कटौती',
          '**‘एकपटक मात्र प्रमाण’ र छँटनी**: अग्रपङ्क्तिका कर्मचारी र सेवाग्राही राखेर हरेक त्रैमासिकमा कानुनले नमागेका नोटरी र कार्यालयभित्रै रहेका पुराना रसिदको फोटोकपी माग्ने अभ्यास हटाउनुपर्छ ।',
          '**चेक-बक्स फारम र नमुना बोर्ड**: सर्वाधिक माग हुने २० सेवालाई १-पानाको सरल चेक-बक्स ढाँचामा ढाली सहायता कक्षमा भरिएको नमुना बोर्ड टाँस्नुपर्छ ।',
        ],
        [
          '२. पहिलो प्रयासमै स्वीकृति दर मापन',
          'नागरिकले आफैँ भरेको निवेदन **पहिलो पटकमै पास हुने अनुपात** लाई कार्यालयको सेवा सुधार सूचकका रूपमा मापन गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'सरल चेक-बक्स फारम र अनावश्यक फोटोकपी कटौतीले नागरिकलाई स्वतन्त्र र सम्मानजनक ढंगले सेवा लिन सक्षम बनाउँछ ।',
    },
    rubric: [
      ['Replaces archaic legalese with plain Nepali, tick-boxes, and sample filled forms', 'क्लिष्ट शब्द हटाई सरल नेपाली, टिक-बक्स र भरिएका नमुना फाराम राखेको'],
      ['Pilot-tests revised forms with first-time rural applicants before rollout', 'लागू गर्नुअघि ग्रामीण सेवाग्राहीमाथि परीक्षण गरी त्रुटि घटाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4371',
    subject: 'Hazardous Waste & Asset Disposal',
    marks: 5,
    sourceTitle: 'Environment Protection Act 2076 & Pesticides Management Act 2076',
    sourcePath: FIN_PDF,
    en: {
      title: 'Safe Disposal Auctions for Expired Hazardous Pesticides, Batteries & Chemical Reagents',
      question:
        'District agriculture offices, hospitals, and municipal garages accumulate leaking lead-acid batteries, expired organophosphate pesticides, and obsolete lab acids that cannot legally be sold to informal scrap dealers. Design a compliant hazardous-disposal SOP.',
      introduction:
        'Dumping toxic public inventory into normal landfills or backyard scrap yards poisons groundwater and violates environmental statutes.',
      sections: [
        [
          '1. Segregated Hazmat Inventory & Licensed-Recycler Pre-Qualification',
          '**Dedicated Bunded Hazmat Quarantine Bays**: Isolate leaking batteries, lab reagents, and banned agro-chemicals inside spill-contained ventilated lockups—strictly banning open-market *Lilaami* to uncertified *Kabadi* buyers.',
          '**Certified Reverse-Logistics & Licensed Cement-Kiln Co-Processing**: Restrict disposal tenders exclusively to Department of Environment–licensed battery recyclers and high-temperature cement-kiln co-processing facilities.',
        ],
        [
          '2. Destruction Certificates (*Nashtakaran*) Over Salvage Profit',
          'Treat net disposal fees as legitimate environmental compliance expenses in FPFAA accounts once verified **Manifested Destruction Certificates** attach to PAMS write-offs.',
        ],
      ],
      conclusion:
        'Licensed-recycler restrictions and manifested co-processing destruction eliminate toxic public store liabilities safely.',
    },
    ne: {
      title: 'म्याद गुज्रिएका विषादी, ब्याट्री र प्रयोगशाला रसायनको सुरक्षित विसर्जन तथा लिलामी कार्यविधि',
      question:
        'कृषि, अस्पताल र सवारी ग्यारेजका भण्डारमा चुहिने एसिड ब्याट्री, म्याद नाघेका विषादी र खतरनाक रसायन जम्मा हुने तर सामान्य कवाडीलाई लिलाम गर्न नमिल्ने अवस्था छ । वातावरणमैत्री विसर्जन कार्यविधि बनाउनुहोस् ।',
      introduction:
        'विषालु सरकारी मौज्दात जथाभावी फाल्दा वा कवाडीलाई बेच्दा भूमिगत जल र जनस्वास्थ्यमा अपूरणीय क्षति पुग्छ ।',
      sections: [
        [
          '१. सुरक्षित अलग भण्डारण र इजाजतप्राप्त रिसाइकलर छनोट',
          '**असुरक्षित कवाडी बिक्री निषेध**: पुराना ब्याट्री, विषादी र रसायनलाई चुहावटरहित कोठामा अलग्याई सामान्य लिलामीमा नराख्नुपर्छ ।',
          '**प्रमाणित रिसाइकलर र सिमेन्ट भट्टी प्रशोधन**: वातावरण विभागबाट इजाजत पाएका सुरक्षित ब्याट्री रिसाइकलर वा उच्च-तापक्रम सिमेन्ट भट्टी प्रशोधनकर्तालाई मात्र विसर्जन ठेक्का दिनुपर्छ ।',
        ],
        [
          '२. नाफाको सट्टा सुरक्षित नष्ट प्रमाणपत्र प्राथमिकता',
          'प्रमाणित **नष्टीकरण प्रमाणपत्र (Destruction Certificate)** PAMS मा राखी लाग्ने विसर्जन शुल्कलाई वैध वातावरणीय खर्च मान्नुपर्छ ।',
        ],
      ],
      conclusion:
        'इजाजतप्राप्त प्रशोधनकर्ता र प्रमाणित नष्टीकरणले सरकारी भण्डारमा थुप्रिएका विषाक्त सामग्रीको सुरक्षित व्यवस्थापन सुनिश्चित गर्छ ।',
    },
    rubric: [
      ['Segregates hazardous pesticides, batteries, and toners under EPA manifest rules', 'वातावरण ऐनअनुसार विषादी, ब्याट्री र टोनरको सुरक्षित वर्गीकरण र ढुवानी अभिलेख राखेको'],
      ['Verifies licensed recycler destruction certificates prior to asset write-off', 'अनुमतिप्राप्त प्रशोधनकर्ताको नष्ट प्रमाणपत्रपछि मात्र जिन्सी मिनाहा गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4372',
    subject: 'Inclusive Exam Administration',
    marks: 5,
    sourceTitle: 'Rights of Persons with Disabilities Act 2074 & PSC/NEB Exam Guidelines',
    sourcePath: SO_PDF,
    en: {
      title: 'Coordinating Scribe, Braille & Extra-Time Accommodations for Disabled Candidates in Public Exams',
      question:
        'Visually impaired, neurodivergent, and motor-impaired candidates taking PSC, SEE, or university exams often face chaotic last-minute rejections of volunteer scribes, missing Braille sheets, or inaccessible upstairs halls. Design a dignified exam-accommodation SOP.',
      introduction:
        'Equal opportunity in civil service and national examinations requires standardized, barrier-free testing logistics planned weeks ahead.',
      sections: [
        [
          '1. Pre-Verified Digital Accommodation Approvals',
          '**Portal-Embedded Accommodation Selection**: Capture Disability ID category, Braille/Large-Print font requests, ground-floor hall needs, and verified scribe eligibility directly during online form submission—eliminating exam-morning panic.',
          '**Clear Scribe Qualification Rules & Honoraria**: Allow qualified junior scribes (strictly one academic tier below the exam level) verified 7 days beforehand with a standardized center scribe allowance.',
        ],
        [
          '2. Mandatory Extra Time & Calm Ground-Floor Exam Rooms',
          'Enforce **Statutory Extra Writing Time (typically 20–30 minutes per hour)** inside quiet ground-floor rooms monitored respectfully by trained invigilators.',
        ],
      ],
      conclusion:
        'Pre-approved online scribe verification, ground-floor placement, and extra-time guarantees ensure merit shines across all abilities.',
    },
    ne: {
      title: 'सार्वजनिक परीक्षामा अपाङ्गता भएका परीक्षार्थीका लागि सहयोगी (Scribe), ब्रेल र अतिरिक्त समय व्यवस्थापन कार्यविधि',
      question:
        'लोकसेवा, एसईई वा विश्वविद्यालय परीक्षामा दृष्टिविहीन तथा शारीरिक अपाङ्गता भएका परीक्षार्थीले परीक्षाकै बिहान सहयोगी अस्वीकृत हुने, ब्रेल सामग्री नपाउने र माथिल्लो तलामा कक्ष पर्ने सास्ती भोग्ने गरेका छन् । सम्मानजनक परीक्षा सहजीकरण कार्यविधि बनाउनुहोस् ।',
      introduction:
        'प्रतिस्पर्धात्मक परीक्षामा समान अवसर सुनिश्चित गर्न फारम भर्ने चरणबाटै पहुँचयुक्त र अवरोधरहित व्यवस्था आवश्यक हुन्छ ।',
      sections: [
        [
          '१. अनलाइन फारमबाटै पूर्व-स्वीकृत सहजीकरण',
          '**आवेदन पोर्टलमै सुविधा छनोट**: फारम भर्दा नै ब्रेल/ठूलो अक्षर, भुइँतलाको परीक्षा कक्ष र सहयोगीको आवश्यकता स्पष्ट दर्ज गरी परीक्षाको ७ दिनअगावै स्वीकृति पत्र पठाउनुपर्छ ।',
          '**सहयोगी मापदण्ड र भत्ता**: परीक्षा तहभन्दा एक तह मुनि अध्ययनरत सहयोगीको योग्यता अग्रिम प्रमाणित गरी केन्द्रबाटै पारिश्रमिक उपलब्ध गराउनुपर्छ ।',
        ],
        [
          '२. अनिवार्य अतिरिक्त समय र शान्त भुइँतला कक्ष',
          'कानुनबमोजिम प्रतिघण्टा **२० देखि ३० मिनेट अतिरिक्त समय** र शान्त भुइँतला कोठामा संवेदनशील निरीक्षक खटाई परीक्षा सञ्चालन गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'पूर्व-प्रमाणित सहयोगी, भुइँतला कक्ष र अतिरिक्त समय व्यवस्थाले अपाङ्गता भएका प्रतिभाशाली परीक्षार्थीलाई निष्पक्ष प्रतिस्पर्धाको वातावरण दिन्छ ।',
    },
    rubric: [
      ['Arranges ground-floor rooms, verified scribes, Braille/large print, and extra time', 'भुइँतल्ला कक्ष, योग्य लेखन सहयोगी, ब्रेल सामग्री र थप समय व्यवस्था गरेको'],
      ['Protects examination integrity through strict scribe qualification screening', 'लेखन सहयोगीको योग्यता जाँच गरी परीक्षाको मर्यादा कायम राखेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4373',
    subject: 'Citizen Feedback & Grievance Operations',
    marks: 5,
    sourceTitle: 'Good Governance Act 2064 Sec. 31 & Grievance Handling Rules',
    sourcePath: GG_PDF,
    en: {
      title: 'Operating Anonymous Citizen Suggestion-Box Triage & Monthly CAO Action-Taken Reports',
      question:
        'Dusty, rusted *Gunasho Petika* (Suggestion Boxes) hang locked beside office toilets without ever being opened—or get opened privately by the very clerks accused of misconduct. Design a credible Suggestion-Box and QR Feedback SOP.',
      introduction:
        'Visible, protected grievance feedback deters petty bribery only when citizens trust that anonymous tips trigger real independent action.',
      sections: [
        [
          '1. Multi-Key Custody & QR Instant Micro-Feedback',
          '**Independent Dual-Key Opening Committee**: Mount transparent suggestion boxes in unmonitored privacy corners alongside **Anonymous Desk QR Posters** feeding straight into Nodal Grievance Officers—opening physical boxes bi-weekly jointly with civil-society/Ward witnesses.',
          '**Zero-Retaliation Whistleblower Triage**: Forward corruption or bribery complaints containing factual clues confidentially to Head of Office/CIAA rather than handing them back to the accused section.',
        ],
        [
          '2. Monthly Public "You Said, We Fixed" Dashboard',
          'Publish a 1-page **Monthly Action-Taken Summary (*Karbahi Bibaran*)** beside the main Citizen Charter showing resolved bottlenecks and disciplinary steps.',
        ],
      ],
      conclusion:
        'Dual-witness box openings, anonymous desk QRs, and monthly "You Said, We Fixed" boards rebuild public faith in grievance channels.',
    },
    ne: {
      title: 'बेनामी नागरिक ‘गुनासो पेटिका’ र क्यूआर पृष्ठपोषणको निष्पक्ष छानबिन तथा मासिक ‘कारबाही विवरण’ प्रणाली',
      question:
        'कार्यालयका गुनासो पेटिका धुलो जमेर बन्द रहने वा आरोप लागेकै फाँटका कर्मचारीले खोलेर च्यात्ने विकृति देखिन्छ । विश्वसनीय गुनासो पेटिका र डिजिटल पृष्ठपोषण कार्यविधि बनाउनुहोस् ।',
      introduction:
        'नागरिकले निर्धक्क भएर दिएको गोप्य सुझावमा स्वतन्त्र छानबिन र दृश्य सुधार हुँदा मात्र गुनासो संयन्त्र जीवन्त रहन्छ ।',
      sections: [
        [
          '१. दोहोरो साँचो व्यवस्थापन र डेस्क क्यूआर प्रणाली',
          '**साक्षी रोहवरमा पाक्षिक पेटिका खोल्ने**: गुनासो पेटिकालाई क्यामेरा नपर्ने तर सहज ठाउँमा राखी हरेक १५ दिनमा नोडल अधिकृत र नागरिक समाज/वडा प्रतिनिधिको रोहवरमा मात्र खोल्नुपर्छ ।',
          '**प्रत्येक काउन्टरमा गोप्य क्यूआर**: सेवा लिनासाथ नागरिकले मोबाइलबाट सिधै गुनासो र रेटिङ पठाउने प्रणाली नोडल अधिकारीसँग जोडिनुपर्छ ।',
        ],
        [
          '२. मासिक ‘तपाईंको गुनासो, हाम्रो सुधार’ सूचना पाटी',
          'आरोपित शाखालाई उजुरी नसुम्पई प्रमुखले छानबिन गरी **मासिक कारबाही र सुधार विवरण** नागरिक बडापत्रसँगै टाँस्नुपर्छ ।',
        ],
      ],
      conclusion:
        'बहुपक्षीय रोहवर, गोप्य डेस्क क्यूआर र मासिक कारबाही विवरण प्रकाशनले नागरिक गुनासो प्रणालीलाई परिणाममुखी बनाउँछ ।',
    },
    rubric: [
      ['Installs sealed QR/suggestion boxes opened jointly under third-party witnesses', 'तेस्रो पक्षको रोहवरमा खुल्ने सिलबन्दी गुनासो पेटिका र QR उजुरी व्यवस्था गरेको'],
      ['Protects whistleblower anonymity and tracks 15-day corrective action postings', 'उजुरीकर्ताको गोपनीयता जोगाई १५-दिने सुधारात्मक प्रगति सार्वजनिक गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4374',
    subject: 'Disaster Relief Logistics',
    marks: 5,
    sourceTitle: 'DRRM Act 2074 & District Emergency Warehouse Guidelines',
    sourcePath: NS_PDF,
    en: {
      title: 'Managing District Emergency Warehouse Pre-Positioning & First-Expired-First-Out (FEFO) Rotation',
      question:
        'District Disaster Emergency Warehouses often hold dry tarpaulins crumbling from humidity, rusted rescue saws, and expired oral rehydration packets because stock sits untouched between crises. Design an operational readiness SOP.',
      introduction:
        'Emergency gear that fails on monsoon night costs lives; readiness demands active quarterly maintenance and stock rotation.',
      sections: [
        [
          '1. Standardized Monsoon Pre-Positioning & Stock Rotation',
          '**Palletized Climate Protection & Monthly Tool Tests**: Elevate tarpaulins, blankets, and tents onto moisture-proof pallets, starting chain-saws, portable generators, and inflatable rescue boats monthly for 15 minutes under logged test checklists.',
          '**FEFO Swap with Active Health Posts**: Rotate consumable water-purification tablets, ORS, and trauma kits out of disaster reserves 6 months prior to expiry by swapping fresh batches with District Hospitals.',
        ],
        [
          '2. Pre-Agreed Helicopter/Boat Staging & Digital Stock Mirror',
          'Sync warehouse stocks live into **BIPAD Portal** so Federal/Provincial EOCs immediately redirect surplus tarpaulins across district lines within 2 hours of an earthquake.',
        ],
      ],
      conclusion:
        'Monthly equipment run-tests, hospital FEFO kit swaps, and live BIPAD stock syncing keep district warehouses battle-ready.',
    },
    ne: {
      title: 'जिल्ला आपत्कालीन विपद् गोदामको पूर्व-भण्डारण, उपकरण परीक्षण र म्याद रोटेसन कार्यविधि',
      question:
        'जिल्ला आपत्कालीन भण्डारमा राखिएका त्रिपाल मक्किने, चेन-स र जेनेरेटर जाम हुने तथा जीवनजल–औषधिको म्याद सकिएर विपद्का बेला काम नलाग्ने समस्या छ । विपद् गोदाम तयारी कार्यविधि बनाउनुहोस् ।',
      introduction:
        'विपद्को रात काम नलाग्ने आपत्कालीन भण्डारले उद्धार कार्य ठप्प पार्ने भएकाले नियमित परीक्षण र सामग्री रोटेसन अनिवार्य छ ।',
      sections: [
        [
          '१. नियमित उपकरण परीक्षण र स्वास्थ्य केन्द्रसँग रोटेसन',
          '**मासिक १५-मिनेट सञ्चालन जाँच**: त्रिपाल र कम्बललाई चिसोबाट जोगाउन प्यालेटमाथि राख्दै चेन-स, जेनेरेटर र रबर बोट प्रत्येक महिना कम्तीमा १५ मिनेट चलाएर परीक्षण लग राख्नुपर्छ ।',
          '**म्याद ६ महिनाअगावै साटासाट**: पानी शुद्धीकरण चक्की र प्राथमिक उपचार किटको म्याद सकिनु ६ महिनाअगावै जिल्ला अस्पतालको ताजा मौज्दातसँग साटासाट (FEFO Swap) गर्नुपर्छ ।',
        ],
        [
          '२. विपद् पोर्टल (BIPAD) मा प्रत्यक्ष मौज्दात समन्वय',
          'गोदामको वास्तविक मौज्दात विपद् पोर्टलमा प्रत्यक्ष अद्यावधिक राख्दा ठूलो प्रकोपमा छिमेकी जिल्लाबाट तुरुन्त आपूर्ति मगाउन सहज हुन्छ ।',
        ],
      ],
      conclusion:
        'मासिक उपकरण परीक्षण, स्वास्थ्य केन्द्रसँगको म्याद साटासाट र विपद् पोर्टल आबद्धताले आपत्कालीन गोदामलाई सधैँ तयारी अवस्थामा राख्छ ।',
    },
    rubric: [
      ['Applies FEFO rotation, elevated humidity-safe racks, and BIPAD real-time stock sync', 'FEFO चक्र, ओसिलोपन-रहित भण्डारण र BIPAD डिजिटल मौज्दात अद्यावधिक गरेको'],
      ['Pre-positions seasonal monsoon/winter kits ahead of road blockages', 'सडक अवरुद्ध हुनुअघि नै मनसुन तथा हिउँदे राहत सामग्री अग्रिम भण्डारण गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4375',
    subject: 'Administrative Overhead & Utility Controls',
    marks: 5,
    sourceTitle: 'FPFAA 2076 Austerity Directives & Telecom Allowance Rules',
    sourcePath: FIN_PDF,
    en: {
      title: 'Auditing Official Telecom SIM/Data Allowances & Postpaid Ceiling Controls',
      question:
        'Ministries, commissions, and municipalities issue unlimited corporate postpaid SIM cards and office fiber bills without capping personal roaming, entertainment packages, or unreturned retired officials’ lines. Design an austere telecom audit SOP.',
      introduction:
        'Uncapped corporate telecom subscriptions quietly leak recurrent funds years after staff transfer or retire.',
      sections: [
        [
          '1. Role-Linked Capped Closed-User-Group (CUG) Plans',
          '**Automated Rank-Tiered Monthly Caps**: Negotiate bulk government Closed-User-Group (CUG) mobile/data packages with Nepal Telecom setting hard automatic billing cutoffs per rank tier—requiring private mobile wallets for international roaming or excess data.',
          '**Zero Unassigned SIMs & Retirement Surrender**: Maintain every official SIM inside PAMS tied to active employee PIS codes, immediately reverting or deactivating lines upon transfer/retirement.',
        ],
        [
          '2. Wi-Fi Firewall Filtering & Consolidated Fiber Audits',
          'Audit office broadband connections quarterly to cancel redundant legacy ADSL/unused leased lines while deploying standard office bandwidth prioritization for GIOMS, CGAS, and e-GP traffic.',
        ],
      ],
      conclusion:
        'CUG hard billing caps, PIS-linked SIM registries, and legacy-line cleanups eliminate silent public telecom leaks.',
    },
    ne: {
      title: 'सरकारी कार्यालयको सिम, डाटा भत्ता र पोस्टपेड दूरसञ्चार खर्च सीमा लेखापरीक्षण कार्यविधि',
      question:
        'मन्त्रालय, आयोग र पालिकामा पोस्टपेड सिम र इन्टरनेटको असीमित बिल तिर्ने तथा अवकाश वा सरुवा भएका पदाधिकारीको सिमसमेत कार्यालयकै खर्चमा चलिरहने समस्या छ । मितव्ययी दूरसञ्चार नियन्त्रण कार्यविधि बनाउनुहोस् ।',
      introduction:
        'सीमारहित पोस्टपेड योजना र अभिलेखरहित सिम वितरणले चालु खर्चमा निरन्तर अनावश्यक भार थप्ने गर्छ ।',
      sections: [
        [
          '१. क्लोज्ड-युजर-ग्रुप (CUG) सीमा र पद-आधारित प्याकेज',
          '**स्वचालित मासिक खर्च सीमा**: नेपाल टेलिकमसँग सरकारी CUG प्याकेज लिई पदअनुसारको मासिक सीमा नाघ्नासाथ प्रणालीबाटै कटौती हुने वा अतिरिक्त रोमिङ–डाटा प्रयोगकर्ताले व्यक्तिगत वालेटबाट तिर्नुपर्ने नियम लागू गर्नुपर्छ ।',
          '**पीआईएस–आबद्ध सिम अभिलेख**: सरकारी सिम PAMS मा दर्ता गरी सरुवा वा अवकाश हुनासाथै सिम फिर्ता वा नामसारी नभए बरबुझारथ रोक्नुपर्छ ।',
        ],
        [
          '२. दोहोरो इन्टरनेट खारेजी र ट्राफिक प्राथमिकता',
          'प्रत्येक त्रैमासिकमा प्रयोगविहीन पुराना लाइन रद्द गरी कार्यालयको इन्टरनेट ब्यान्डविथ जिओम्स, सिगास र ई-जीपी प्रणालीमा प्राथमिकताका साथ केन्द्रित गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'सीयुजी खर्च सीमा र पीआईएस–आबद्ध सिम अभिलेखले दूरसञ्चार खर्चको चुहावट रोकी सरकारी बजेटको मितव्ययी उपयोग सुनिश्चित गर्छ ।',
    },
    rubric: [
      ['Enforces role-based CUG postpaid caps and automated billing threshold cutoffs', 'पदअनुसार CUG पोस्टपेड सीमा र स्वचालित अतिरिक्त बिल रोक्का लागू गरेको'],
      ['Cancels inactive lines immediately upon staff transfer or retirement', 'कर्मचारी सरुवा वा अवकाश हुनासाथ सिमकार्ड र सुविधा तत्काल खारेज गरेको'],
    ],
  }),
];
