import { p4Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';
const GG_PDF = '/materials/good-governance-act-2064.pdf';
const CSA_PDF = '/materials/civil-service-act-2049.pdf';
const CORR_PDF = '/materials/corruption-prevention-act-2059.pdf';
const LGOA_PDF = '/materials/local-government-operation-act-2074.pdf';
const FISCAL_PDF = '/materials/public-procurement-fiscal-act.pdf';
const RTI_PDF = '/materials/right-to-information-act-2064.pdf';

export const PAPER_4_BATCH_E_QUESTIONS: WrittenQuestion[] = [
  p4Q({
    id: 'PSC-WR-4109',
    subject: 'Case Study: Crisis Law & Order vs Rights',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'Constitution Art. 17/35, Local Administration Act 2028 & Highway Maintenance SOP',
    sourcePath: CONST_PDF,
    en: {
      title: 'Case Study: Highway Blockade After Fatal Bus Accident Strands Ambulances & Essentials',
      question:
        'Following a fatal bus crash on the Prithvi Highway, enraged locals block the road demanding immediate Rs 2 million compensation from the district budget and arrest of the fleeing driver. Two critical emergency ambulances and 400 passenger buses are stranded. As CDO on site, outline your immediate humanitarian, legal, and negotiation actions.',
      introduction:
        'Highway blockades pit grieving citizens’ demand for justice directly against thousands of stranded travelers’ right to movement and emergency life-saving care.',
      sections: [
        [
          '1. Immediate Life-Saving & Traffic-Opening Imperatives',
          'Never leave emergency ambulances trapped: negotiate an immediate humanitarian corridor (or deploy police/ambulance transfer across the barrier within 10 minutes), secure crash injured victims into trauma care, launch police manhunt alerts for the driver, and avoid premature lathi-charge unless violent arson/assault escalates.',
        ],
        [
          '2. Lawful Compensation & Peaceful De-Escalation',
          'Explain transparently on megaphone/dialogue circle with Ward Chairs and victims’ kin that CDOs cannot lawfully grant unbudgeted Rs 2 million cash out of district funds—instead immediately initiating statutory Motor Vehicle & Transport Management Act third-party insurance/transport committee compensation (plus *Bipanna* interim relief if eligible), recording a clear *Muchulka*/dialogue commitment, and opening the highway smoothly.',
        ],
      ],
      conclusion:
        'Humane empathy, instant ambulance passage, honest refusal of unlawful cash promises, and binding transport-insurance enforcement reopen highways peacefully.',
    },
    ne: {
      title: 'मामिला अध्ययन: सवारी दुर्घटनापछि राजमार्ग अवरुद्ध र एम्बुलेन्स तथा यात्रु अलपत्र संकट',
      question:
        'पृथ्वी राजमार्गमा भएको बस दुर्घटनापछि आक्रोशित स्थानीयले जिल्ला बजेटबाट तत्काल रु. २० लाख क्षतिपूर्ति र फरार चालक पक्राउको माग राख्दै राजमार्ग अवरुद्ध गर्दा २ वटा गम्भीर एम्बुलेन्स र ४०० बस थुनिएका छन् । प्रमुख जिल्ला अधिकारीका रूपमा तपाईंको तत्कालिक र कानुनी कदम लेख्नुहोस् ।',
      introduction:
        'राजमार्ग अवरोधमा शोकसन्तप्त परिवारको न्यायको माग र हजारौँ यात्रु तथा बिरामीको बाँच्न पाउने एवं आवतजावतको अधिकारबीच संवेदनशील सन्तुलन चाहिन्छ ।',
      sections: [
        [
          '१. जीवनरक्षा प्राथमिकता र मानवीय करिडोर व्यवस्थापन',
          'तत्कालै संवादमार्फत दुवै एम्बुलेन्सका गम्भीर बिरामीलाई मानवीय करिडोर खोली अस्पताल पठाउने, घाइतेको निःशुल्क आकस्मिक उपचार र फरार चालक खोजतलासमा प्रहरी परिचालन गर्ने तथा हिंस्रक तोडफोड नभएसम्म अनावश्यक बल प्रयोगबाट जोगिने कदम चालिनुपर्दछ ।',
        ],
        [
          '२. कानुनी क्षतिपूर्ति प्रक्रिया र शान्तिपूर्ण राजमार्ग खुलाउने वार्ता',
          'जनप्रतिनिधि र पीडित परिवारसँग संवाद गरी प्रजिअले सरकारी कोषबाट गैरकानुनी रूपमा रु. २० लाख दिन नमिल्ने यथार्थ विनम्रतापूर्वक राखी सवारी तथा यातायात व्यवस्था ऐनबमोजिम तेस्रो पक्ष बीमा/यातायात समितिबाट तुरुन्त कानुनी क्षतिपूर्ति दिलाउने लिखित मुचुल्का र समयतालिकासहित राजमार्ग खुलाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'मानवीय संवेदनशीलता, एम्बुलेन्सको तत्काल निकास र सवारी बीमामार्फत न्यायपूर्ण क्षतिपूर्ति सुनिश्चितताले राजमार्ग शान्तिपूर्ण खुल्दछ ।',
    },
    rubric: [
      ['Prioritized immediate ambulance corridor, trauma care, and proportionate policing.', 'एम्बुलेन्सको तत्काल निकास, घाइते उपचार र संयमित सुरक्षा परिचालन प्राथमिकता दिइएको ।'],
      ['Refused unlawful treasury promise while activating statutory motor insurance & Muchulka.', 'गैरकानुनी नगद अस्वीकार गरी सवारी ऐन बीमा र लिखित मुचुल्काबाट समाधान निकालिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4110',
    subject: 'Case Study: Municipal Fiscal Integrity',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'Local Government Operation Act 2074 & Financial Accountability Act 2076',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Case Study: Mayor Pressures CAO to Divert Rural Water Grant Into Purchasing a Luxury SUV',
      question:
        'Two months before fiscal year-end, the newly elected Mayor demands in an Executive meeting that the Chief Administrative Officer (CAO) divert Rs 12 million unspent Conditional Grant meant for a Dalit-settlement drinking water pipe into buying a luxury SUV for the Mayor. As CAO, draft your statutory stand and alternative solution.',
      introduction:
        'Chief Administrative Officers serve as statutory Accounting Officers inside local governments—legally bound by Assembly budgets and conditional-grant covenants.',
      sections: [
        [
          '1. Statutory & Audit Prohibitions on Conditional-Grant Diversion',
          'State respectfully yet firmly on record in the Executive minute and *Tippani* that: (a) Federal/Provincial Conditional Grants (*Sasharta Anudan*) cannot legally be reallocated outside MoF-approved program lines without federal donor/MoF consent; (b) LGOA & FAA prohibit shifting capital water-infrastructure funds into administrative vehicles without Assembly approval; and (c) executing it triggers severe personal *Beruju* and CIAA corruption charges.',
        ],
        [
          '2. Constructive Operational Path Forward',
          'Expedite the water-pipe technical tender/work schedule (or lawfully report surplus/unimplementable grant back to Treasury per IGFA rules if genuinely stalled), and advise the Executive transparently on repairing existing vehicles or pooling transport lawfully in next year’s Municipal Assembly budget rather than violating current fiscal law.',
        ],
      ],
      conclusion:
        'Firm written *Tippani* dissent paired with expedited water-project execution protects both drinking-water beneficiaries and municipal fiscal legality.',
    },
    ne: {
      title: 'मामिला अध्ययन: खानेपानीको सशर्त अनुदान रकमान्तर गरी मेयरका लागि विलासी गाडी खरिद गर्ने दबाब',
      question:
        'आर्थिक वर्ष सकिनु २ महिनाअघि मेयरले कार्यपालिका बैठकमा दलित बस्तीको खानेपानी पाइपलाइनका लागि आएको रु. १ करोड २० लाख खर्च नभएको सशर्त अनुदानबाट महँगो SUV गाडी किन्न प्रमुख प्रशासकीय अधिकृत (CAO) लाई दबाब दिन्छन् । तपाईंको कानुनी अडान र समाधान लेख्नुहोस् ।',
      introduction:
        'स्थानीय तहमा प्रमुख प्रशासकीय अधिकृत मुख्य लेखाउत्तरदायी अधिकारी भएकाले जनप्रतिनिधिसँग समन्वय गर्दै वित्तीय कानुनको रक्षा गर्नु निजको वैधानिक कर्तव्य हो ।',
      sections: [
        [
          '१. सशर्त अनुदान रकमान्तरविरुद्ध स्पष्ट कानुनी अडान',
          'बैठकको निर्णय पुस्तिका र टिप्पणीमा विनम्रतापूर्वक तर स्पष्ट रूपमा अभिलेख राख्नुपर्दछ कि: (क) सङ्घीय/प्रादेशिक सशर्त अनुदान सम्बन्धित मन्त्रालयको सहमतिविना अन्यत्र खर्च गर्न मिल्दैन; (ख) सभाको स्वीकृतिविना खानेपानी पुँजीगत रकमबाट सवारी साधन किन्नु वित्तीय उत्तरदायित्व ऐनविपरीत छ; र (ग) यसो गर्दा असुलउपर बेरुजु र अख्तियारको मुद्दा लाग्दछ ।',
        ],
        [
          '२. रचनात्मक प्रशासनिक निकास',
          'तत्कालै खानेपानी पाइपलाइनको ठेक्का/उपभोक्ता कार्यतालिका द्रुत गतिमा अघि बढाउने (अथवा साँच्चै कार्यान्वयन असम्भव भए कानुनअनुसार फिर्ता गर्ने) तथा गाडी आवश्यकता भए विद्यमान सवारी मर्मत गर्ने वा आगामी नगर सभाबाट वैधानिक प्रक्रियाले मात्र प्रस्ताव गर्न सुझाव दिइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'लिखित कानुनी अडान र खानेपानी आयोजनाको तीव्र कार्यान्वयनले विपन्न समुदायको अधिकार र पालिकाको वित्तीय अनुशासन दुवै जोगाउँछ ।',
    },
    rubric: [
      ['Blocked conditional-grant diversion via written minute/Tippani citing FAA & LGOA bans.', 'सशर्त अनुदान र पुँजीगत रकमान्तर निषेधलाई बैठक/टिप्पणीमै लिखित अडान लिइएको ।'],
      ['Accelerated water project execution and offered lawful vehicle-repair/next-Assembly path.', 'खानेपानी आयोजना द्रुत कार्यान्वयन र वैधानिक सवारी विकल्प सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4111',
    subject: 'Case Study: Forged Land Registration',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'National Penal Code 2074, Land Revenue Act 2034 (Sec. 7/24) & LRIMS Audit',
    sourcePath: CORR_PDF,
    en: {
      title: 'Case Study: Spotting a Forged Migrant Citizenship Power-of-Attorney at a *Malpot* Land Transfer Desk',
      question:
        'A broker presents a verified-looking *Waresnama* (Power of Attorney) and citizenship photocopy seeking urgent transfer (*Rajinama*) of a prime Rs 40 million urban plot while the registered owner allegedly works in South Korea. You notice mismatched thumbprint pixels and a duplicate *Chalan* date. What steps do you take?',
      introduction:
        'Forged *Waresnamas* targeting overseas Nepali migrant landowners rob families of lifetime savings within minutes unless frontline *Malpot* officers act sharply.',
      sections: [
        [
          '1. Immediate Freeze & Verification Protocol',
          'Halt deed registration (*Pass*) instantly without tipping off the perpetrators to flee; hold the physical dossier intact under Section-Officer seal; cross-check original *Moth/Dhadda* photos and biometrics in LRIMS/Citizenship records; verify the *Waresnama* authentication code directly via DoCS/Embassy in Seoul; and telephone/video-confirm with the actual owner abroad.',
        ],
        [
          '2. Criminal Referral & Internal Registry Safeguards',
          'Upon confirming forgery, alert on-duty police immediately to detain the presenter and accomplice broker with seized forged stamps/documents for *Kirté* (forgery) prosecution under the Penal Code; flag the parcel in LRIMS with a biometric OTP Owner-Lock; and audit whether any inside clerk accessed the *Moth* irregularly.',
        ],
      ],
      conclusion:
        'Instant deed freeze, embassy-code verification, police seizure, and LRIMS biometric alerts crush *Malpot* land-mafia fraud.',
    },
    ne: {
      title: 'मामिला अध्ययन: वैदेशिक रोजगारीमा रहेका व्यक्तिको जग्गा किर्ते वारेसनामाबाट पास गर्ने प्रयास',
      question:
        'दक्षिण कोरियामा रहेका जग्गाधनीको नाममा रु. ४ करोडको जग्गा पास गर्न एक बिचौलियाले नागरिकता प्रतिलिपि र शङ्कास्पद वारेसनामा पेस गर्दछन् । औँठाछापको पिक्सेल र चलानी मिति नमिलेको शङ्का लागेमा मालपोत अधिकृतका रूपमा तपाईं के कदम चाल्नुहुन्छ?',
      introduction:
        'विदेशमा रहेका नेपालीहरूको बहुमूल्य जग्गा किर्ते वारेसनामा र जाली नागरिकतामार्फत हडप्ने गिरोह रोक्नु मालपोत कार्यालयको संवेदनशील दायित्व हो ।',
      sections: [
        [
          '१. तत्काल रजिस्ट्रेसन रोक्का र बहु–स्तरीय प्रमाणीकरण',
          'गिरोह भाग्न नपाओस् भनी हल्ला नगरी तत्काल लिखत पास रोक्ने; सक्कल मोठ–ढड्डा र LRIMS अभिलेखको तस्बिर–औँठाछाप भिडान गर्ने; सोलस्थित नेपाली दूतावास/कन्सुलर विभागको QR/चलानी प्रमाणीकरण र वास्तविक जग्गाधनीसँग प्रत्यक्ष भिडियो सम्पर्क गरिनुपर्दछ ।',
        ],
        [
          '२. फौजदारी कारबाही र प्रणालीगत सुरक्षा',
          'किर्ते पुष्टि हुनासाथ जाली कागजात सुरक्षित राखी प्रहरी बोलाई संलग्न व्यक्ति र बिचौलियालाई किर्ते कसुरमा पक्राउ बुझाउने; LRIMS मा जग्गाधनीको बायोमेट्रिक/OTP लक राख्ने; र कार्यालयभित्रको मोठ बाहिरिए/नबाहिरिएको आन्तरिक छानबिन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'तत्काल रोक्का, दूतावास प्रमाणीकरण, प्रहरी पक्राउ र बायोमेट्रिक अलर्टले प्रवासी नेपालीको सम्पत्ति जाली गिरोहबाट बचाउँछ ।',
    },
    rubric: [
      ['Halted registration covertly, preserved evidence, and verified Embassy/LRIMS/owner video.', 'हल्ला नगरी पास रोकी दूतावास/LRIMS र वास्तविक धनीबाट प्रमाणीकरण गरिएको ।'],
      ['Handed suspects/evidence to police for Kirte, added biometric lock, and checked insiders.', 'किर्तेमा प्रहरी जिम्मा, बायोमेट्रिक लक र आन्तरिक साँठगाँठ जाँच समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4112',
    subject: 'Case Study: VAT Export Fraud Ring',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'VAT Act 2052 (Sec. 24), Revenue Leakage Act 2052 & DRI Coordination',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Case Study: Detecting a Shell-Company Fake Export Ring Claiming Rs 35 Million Cash VAT Refund',
      question:
        'A newly registered trading firm files a Rs 35 million Sec. 24 zero-rated export VAT refund claim backed by paper invoices from four supplier firms whose addresses match empty sheds—and whose customs exit declarations lack corresponding border truck weight-bridge logs. As Tax Officer, how do you investigate and act?',
      introduction:
        'Phantom export-refund rings drain Treasury cash directly—unlike ordinary non-payment—requiring swift forensic freeze before payout.',
      sections: [
        [
          '1. Immediate Refund Freeze & Multi-Agency Forensic Audit',
          'Freeze the Rs 35 million payout immediately under Sec. 24 verification powers; inspect the four upstream suppliers’ premises physically alongside municipal ward witnesses; cross-check ASYCUDA border truck manifests, weigh-bridge (*Dharamkanta*) weights, Indian counterpart customs import entries, and NRB L/C foreign-exchange inflow (not cash *Hundi*).',
        ],
        [
          '2. Enforcement, Asset Freezing & Ring Dismantling',
          'Disallow fraudulent ITC, assess 100% penalty plus interest under VAT Act Sec. 29/Revenue Leakage Act; suspend PAN/CBMS billing of all five shell entities immediately; freeze corporate/director bank accounts under Sec. 21; and coordinate criminal revenue-leakage prosecution with DRI and AML (FiU-Nepal) to trace ultimate masterminds.',
        ],
      ],
      conclusion:
        'Cross-matching weigh-bridges, banking FX inflows, and physical upstream inspections stops phantom VAT refunds before cash leaves the Treasury.',
    },
    ne: {
      title: 'मामिला अध्ययन: खोस्टा फर्ममार्फत रु. ३ करोड ५० लाख नक्कली निकासी VAT फिर्ता दाबी',
      question:
        'एक नयाँ व्यापारिक फर्मले खाली गोदाम ठेगाना भएका ४ फर्मका खरिद बिल र तौल–काँटा (Dharamkanta) अभिलेख नमिलेको भन्सार निकासी देखाई रु. ३ करोड ५० लाख नगद VAT फिर्ता (दफा २४) दाबी गर्दछ । कर अधिकृतका रूपमा तपाईंको अनुसन्धान र कारबाही के हुन्छ?',
      introduction:
        'नक्कली निकासी देखाई राज्यकोषबाट सोझै नगद फिर्ता लैजाने सङ्गठित कर छली रोक्न भुक्तानीपूर्व नै बहु–निकाय फरेन्सिक जाँच अनिवार्य हुन्छ ।',
      sections: [
        [
          '१. भुक्तानी रोक्का र बहु–निकाय फरेन्सिक परीक्षण',
          'तत्काल रु. ३.५ करोड फिर्ता रोकी चारै आपूर्तिकर्ता फर्मको स्थलगत मुचुल्का गर्ने; भन्सारको ASYCUDA र धर्मकाँटा तौल अभिलेख, पारि भारतीय भन्सारको आयात विवरण र राष्ट्र बैङ्कबाट वास्तविक विदेशी मुद्रा (LC/TT) भित्रिएको/नभित्रिएको प्रमाण भिडान गरिनुपर्दछ ।',
        ],
        [
          '२. कर निर्धारण, खाता रोक्का र सङ्गठित अपराध कारबाही',
          'नक्कली ITC अस्वीकार गरी शतप्रतिशत जरिवाना र ब्याजसहित कर निर्धारण गर्ने, पाँचै खोस्टा फर्मको PAN/CBMS बिलिङ निलम्बन र बैङ्क खाता रोक्का गर्ने तथा मुख्य योजनाकार समात्न राजस्व अनुसन्धान विभाग (DRI) र सम्पत्ति शुद्धीकरण (FIU) मा मुद्दा पठाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'भन्सार तौल, बैङ्किङ विदेशी मुद्रा प्रमाण र स्थलगत परीक्षणको त्रिकोणीय जाँचले नक्कली VAT फिर्ता गिरोहलाई असफल बनाउँछ ।',
    },
    rubric: [
      ['Froze refund and verified premises, weigh-bridge logs, cross-border customs, and NRB FX inflow.', 'भुक्तानी रोकी स्थलगत मुचुल्का, धर्मकाँटा, भन्सार र विदेशी मुद्रा प्रमाण जाँचिएको ।'],
      ['Assessed 100% penalty, suspended PAN/bank accounts, and referred to DRI/FIU.', 'शतप्रतिशत जरिवाना, PAN/खाता रोक्का र DRI/FIU समन्वय कारबाही लेखिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4113',
    subject: 'Case Study: Bid Cartel & Collusion',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'Public Procurement Act 2063 (Sec. 26 & 62/63) & Competition Promotion Act 2063',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Case Study: Spotting Identical BOQ Errors & Shared Metadata Among Three "Competing" Bidders',
      question:
        'While evaluating a Rs 90 million irrigation canal NCB on e-GP, your Evaluation Committee notices three nominally separate construction companies submitted identical 0.12% discounts, identical typographical typos in their technical methods, and PDF metadata created on the same computer 14 minutes apart. What should you do?',
      introduction:
        'Digital metadata leaves fingerprints when colluding cartels divide public contracts behind closed doors while staging fake e-GP competition.',
      sections: [
        [
          '1. Evidence Preservation & Statutory Bid Cancellation',
          'Preserve tamper-proof e-GP system timestamps, PDF author/timestamp metadata, identical BOQ unit rates, and shared bank-guarantee branch serials formally inside an Evaluation Committee forensic memo; invoke PPA Sec. 26(1)(d) and Sec. 62 to reject all collusive bids and cancel the tainted tender cleanly.',
        ],
        [
          '2. Escalation for Blacklisting, Bid-Security Forfeiture & Market Openness',
          'Forfeit bid securities (*Boli Jamana*) if statutory fraud/collusion triggers apply; refer all three firms with metadata proof to PPMO under Sec. 63 for 1–3 year Blacklisting plus the Competition Promotion Board; and re-tender immediately with broadened fair qualification bands and integrity-monitoring observers.',
        ],
      ],
      conclusion:
        'Preserving e-GP forensic metadata, canceling rigged bids under Sec. 26, and triggering PPMO blacklisting break local bid cartels.',
    },
    ne: {
      title: 'मामिला अध्ययन: तीन बोलपत्रदाताको समान टाइपिङ गल्ती, मिल्दोजुल्दो दर र एउटै कम्प्युटर मेटाडेटा (कार्टेलिङ)',
      question:
        'रु. ९ करोडको सिँचाइ नहर बोलपत्र मूल्याङ्कन गर्दा तीन फरक निर्माण कम्पनीले ०.१२% समान छुट, एउटै टाइपिङ त्रुटि र १४ मिनेटको अन्तरमा एउटै कम्प्युटरबाट बनेको PDF अपलोड गरेको भेटियो । मूल्याङ्कन समितिको अधिकृतका रूपमा के गर्नुहुन्छ?',
      introduction:
        'मिलोमतो (Bid Rigging/Carteling) गर्ने गिरोहले कागजमा फरक कम्पनी देखाए पनि डिजिटल मेटाडेटा र दररेटको समानताले तिनको पोल खोल्दछ ।',
      sections: [
        [
          '१. डिजिटल प्रमाण संरक्षण र बोलपत्र खारेजी',
          'e-GP लग, PDF मेटाडेटा, समान टाइपिङ गल्ती र बैङ्क जमानतको मिल्दोजुल्दो सिरियल नम्बर प्रमाणित गरी मूल्याङ्कन समितिको विशेष प्रतिवेदनमा सुरक्षित राख्ने तथा सार्वजनिक खरिद ऐन दफा २६ र ६२ बमोजिम मिलोमतोपूर्ण सबै बोलपत्र अस्वीकार गरी टेन्डर रद्द गरिनुपर्दछ ।',
        ],
        [
          '२. जमानत जफत, कालोसूची सिफारिस र स्वच्छ पुनःबोलपत्र',
          'कानुनबमोजिम बोलपत्र जमानत जफत गर्ने, तीनै फर्मलाई प्रमाणसहित दफा ६३ अन्तर्गत कालोसूचीका लागि PPMO र प्रतिस्पर्धा प्रवर्द्धन बोर्डमा सिफारिस गर्ने तथा योग्य फर्मको प्रतिस्पर्धा बढ्ने गरी तत्काल पुनःबोलपत्र आह्वान गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'डिजिटल मेटाडेटा प्रमाण, दफा २६ अन्तर्गत रद्द र कालोसूची सिफारिसले ठेक्का कार्टेलिङको सञ्जाल तोड्दछ ।',
    },
    rubric: [
      ['Preserved e-GP PDF metadata/rate typos and rejected collusive bids under PPA Sec. 26/62.', 'मेटाडेटा/टाइपिङ त्रुटि प्रमाण जोगाई दफा २६/६२ बाट बोलपत्र रद्द गरिएको ।'],
      ['Recommended bid-security action, Sec. 63 PPMO blacklisting referral, and open re-tender.', 'जमानत जफत, दफा ६३ कालोसूची सिफारिस र स्वच्छ पुनःबोलपत्र समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4114',
    subject: 'Case Study: Engineering Quality Integrity',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'Good Governance Act 2064, PPA Contract Supervision & DoR Technical Specs',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Case Study: Political Pressure to Certify Substandard Bridge Pier Concrete & Pass IPC Bill',
      question:
        'During an unannounced site visit, you (District Project Chief) and your site engineer discover low-grade unwashed river silt mixed in bridge pier concrete and missed 28-day cube-crushing tests—yet the local MP and contractor demand you sign a Rs 18 million Interim Payment Certificate (IPC) before Ashadh 28. How do you handle this?',
      introduction:
        'Signing a false measurement or lab-failed IPC turns structural failure into future human tragedy—and destroys an engineer/administrator’s career.',
      sections: [
        [
          '1. Uncompromising Structural Safety & Payment Hold',
          'Refuse immediately to certify the Rs 18 million IPC; issue a formal written Site Order halting further superstructure pour; seal concrete sample cores for independent Non-Destructive Testing (NDT / Schmidt Hammer & ultrasonic core extraction) at an accredited lab; and document photos/GPS timestamps with site witnesses.',
        ],
        [
          '2. Diplomatic Handling of Pressure & Remediation Order',
          'Brief the local MP calmly with lab facts—highlighting that faulty bridge piers collapse in the first monsoon flood, endangering constituents—while instructing the contractor in writing under contract defect clauses to demolish/recast defective sections at zero state cost (or forfeit retention/BG), and surrender lapsed fiscal funds honestly rather than committing Ashadh-end corruption.',
        ],
      ],
      conclusion:
        'Halting defective pours, enforcing accredited core-lab testing, and rejecting Ashadh-rush false IPCs protect lives and public money.',
    },
    ne: {
      title: 'मामिला अध्ययन: कमसल पुल पिलर ढलानमा राजनीतिक दबाबका बीच असार २८ को बिल पास गर्ने अस्वीकृति',
      question:
        'असार २८ गते रु. १ करोड ८० लाखको रनिङ बिल (IPC) पास गर्न ठेकेदार र स्थानीय सांसदको दबाब आइरहँदा स्थलगत निरीक्षणमा पिलर ढलानमा धमिलो बालुवा–माटो मिसिएको र २८ दिने क्युब टेस्ट नभएको भेटियो । आयोजना प्रमुखका रूपमा के गर्नुहुन्छ?',
      introduction:
        'कमसल संरचनाको बिल पास गर्नु भविष्यको मानवीय विपद्लाई आमन्त्रण गर्नु र सार्वजनिक कोषमाथि प्रत्यक्ष भ्रष्टाचार गर्नु हो ।',
      sections: [
        [
          '१. भुक्तानी रोक्का र स्वतन्त्र प्राविधिक परीक्षण',
          'तत्कालै रु. १.८० करोडको IPC हस्ताक्षर गर्न अस्वीकार गरी काम रोक्ने लिखित साइट आदेश जारी गर्ने; स्थलगत प्रमाण फोटो–मुचुल्कासहित मान्यताप्राप्त प्रयोगशालामा कोर–टेस्ट र गैर–विनाशकारी परीक्षण (NDT) अनिवार्य गराउनुपर्दछ ।',
        ],
        [
          '२. दबाब व्यवस्थापन र ठेकेदारकै खर्चमा पुनर्निर्माण',
          'सांसदलाई तथ्य र प्रयोगशाला नतिजासहित कमजोर पिलर बर्खाको भेलमै बग्दा स्थानीय नागरिककै ज्यान जाने यथार्थ स्पष्ट राख्ने; दोषी संरचना ठेकेदारकै खर्चमा भत्काएर मापदण्डअनुसार बनाउन आदेश दिने (नमाने जमानत जफत) र असार मसान्तको नाममा झुटो भुक्तानी गर्नुभन्दा बजेट फ्रिज हुन दिनु नै नैतिक र कानुनी कर्तव्य ठान्नु पर्दछ ।',
        ],
      ],
      conclusion:
        'असारको दबाबभन्दा संरचनात्मक सुरक्षा र प्रयोगशाला प्रमाणलाई सर्वोच्च राख्नु नै इमानदार प्राविधिक–प्रशासकीय नेतृत्व हो ।',
    },
    rubric: [
      ['Refused IPC certification, halted pour, and ordered accredited NDT/core testing.', 'बिल रोकी काम स्थगन र कोर/NDT प्रयोगशाला परीक्षण आदेश दिइएको ।'],
      ['Explained safety risks calmly to MP, ordered zero-cost contractor rectification, accepted lapse.', 'सांसदलाई तथ्य बुझाई ठेकेदारकै खर्चमा सुधार र गलत भुक्तानी अस्वीकार गरिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4115',
    subject: 'Case Study: Vital Registration Ethics',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'National ID & Civil Registration Act 2076 & National Penal Code 2074',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Case Study: Ward Chair Pressures Ward Secretary to Backdate Birth Registration for Early Marriage/Foreign Job',
      question:
        'A grieving father and the Ward Chair urge you (the Ward Secretary / Local Registrar) to alter a 15-year-old girl’s birth registration backward by 5 years so she can obtain a passport for domestic work abroad (or bypass child-marriage age limits). How do you respond legally and empathetically?',
      introduction:
        'Local Registrars hold quasi-judicial statutory integrity over vital records; falsifying birthdates enables human trafficking and child marriage.',
      sections: [
        [
          '1. Absolute Legal Refusal Under Civil Registration Act 2076',
          'Refuse firmly to falsify birth records: verify original hospital delivery slips, school admission ledgers (*IEMIS*), and vaccination cards; inform both the Ward Chair and father politely that altering vital ages violates the National ID & Civil Registration Act 2076 and Penal Code forgery provisions—and risks direct child-trafficking facilitation abroad.',
        ],
        [
          '2. Empathetic Livelihood & Child-Protection Alternatives',
          'Recognize the family’s economic distress instead of scolding them: link the girl smoothly to municipal secondary-school scholarships (*Chhori Shiksha* / TVET stipends), connect parents with Prime Minister Employment Program / local livelihood grants, and notify Ward Child Rights Committee confidentially if forced early marriage is suspected.',
        ],
      ],
      conclusion:
        'Refusing birth-date forgery steadfastly while connecting poor families to scholarships and livelihood relief protects vulnerable girls twice over.',
    },
    ne: {
      title: 'मामिला अध्ययन: वैदेशिक रोजगार वा विवाहका लागि १५ वर्षे किशोरीको जन्मदर्ता उमेर सच्याउन दबाब',
      question:
        'वडाध्यक्ष र एक गरिब अभिभावकले १५ वर्षीया किशोरीलाई विदेश पठाउन (वा विवाहका लागि) जन्मदर्तामा उमेर ५ वर्ष बढाएर लिखत बनाइदिन वडा सचिव/पञ्जीकाधिकारीलाई दबाब दिन्छन् । कानुनी र मानवीय दृष्टिकोणले के गर्नुहुन्छ?',
      introduction:
        'जन्मदर्ता राज्यको आधिकारिक आधार–अभिलेख भएकाले उमेर किर्ते गरिदिँदा बालविवाह र मानव बेचबिखनजस्ता गम्भीर अपराधलाई वैधता मिल्दछ ।',
      sections: [
        [
          '१. पञ्जीकरण ऐन २०७६ अनुसार अटल कानुनी अस्वीकृति',
          'अस्पतालको जन्म प्रमाण, विद्यालयको IEMIS भर्ना अभिलेख र खोप कार्ड भिडान गरी वास्तविक उमेर मात्र दर्ता गर्ने; वडाध्यक्ष र अभिभावकलाई राष्ट्रिय परिचयपत्र तथा पञ्जीकरण ऐन २०७६ र किर्ते कसुरअनुसार उमेर सच्याउन नमिल्ने तथा यसले किशोरी विदेशमा शोषणमा पर्ने स्पष्ट जानकारी दिनुपर्दछ ।',
        ],
        [
          '२. आर्थिक सङ्कटका लागि मानवीय र कल्याणकारी विकल्प',
          'परिवारलाई हप्काउनुको सट्टा गरिबीको मर्म बुझी किशोरीलाई पालिकाको छात्रा छात्रवृत्ति, सीपमूलक प्राविधिक तालिम र अभिभावकलाई स्थानीय रोजगारी/सामाजिक सुरक्षा कार्यक्रममा जोड्ने तथा बालविवाहको जोखिम भए बाल अधिकार समितिमा गोप्य समन्वय गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'किर्ते उमेर प्रमाणित गर्न अस्वीकार गर्दै शिक्षा र जीविकोपार्जनको विकल्प जोडिदिनु नै नैतिक र जनमुखी पञ्जीकरण सेवा हो ।',
    },
    rubric: [
      ['Refused falsification citing Civil Registration Act 2076, school/hospital proof, and anti-trafficking.', 'ऐन २०७६, अस्पताल/विद्यालय प्रमाण र बेचबिखन जोखिम देखाई किर्ते अस्वीकार गरिएको ।'],
      ['Connected destitute family to scholarships, TVET/livelihood grants, and child-protection alerts.', 'छात्रवृत्ति, सीप/रोजगारी र बाल संरक्षण समितिको मानवीय विकल्प समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4116',
    subject: 'Case Study: Immigration & Anti-Trafficking',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'Immigration Act 2049 & Human Trafficking and Transportation (Control) Act 2064',
    sourcePath: GG_PDF,
    en: {
      title: 'Case Study: Immigration Officer at TIA Spots Forged Visit-Visa Sponsorship & Potential Trafficking Indicators',
      question:
        'During busy late-night departure clearance at Tribhuvan International Airport, three young women from remote districts present brand-new tourist visas to the Gulf alongside identical hotel bookings paid in cash by an escort hovering near check-in, yet cannot state hotel names or return plans. What actions must you take?',
      introduction:
        'Airport immigration stands as both a sovereign border gate and Nepal’s critical last line of defense against irregular labor trafficking.',
      sections: [
        [
          '1. Respectful Secondary Screening Without Profiling Bias',
          'Avoid arbitrary humiliation or blanket bans on women traveling legitimately: pull the travelers discreetly into a private female-staffed Secondary Screening booth; verify visit-visa/hotel QR authenticity electronically; check DoFE labor-permit systems gently; and interview them separately from any accompanying agent to spot coaching or coercion.',
        ],
        [
          '2. Victim Protection, Offload Record & Trafficking Interdiction',
          'If deception or forged sponsorship emerges, issue a reasoned written Offload Memo (never informal extortion), protect the women safely alongside Anti-Human Trafficking Bureau (AHTB) police & shelter NGOs as potential victims rather than criminals, detain the hovering escort/agent for trafficking inquiry under the 2064 Act, and alert MoFA/TIA intelligence regarding recurring fake hotel-booking gangs.',
        ],
      ],
      conclusion:
        'Respectful private screening, victim-centered protection, and decisive agent arrest combat trafficking without infringing genuine travelers’ rights.',
    },
    ne: {
      title: 'मामिला अध्ययन: त्रिभुवन विमानस्थल अध्यागमनमा नक्कली भिजिट भिसा र मानव तस्करीको आशङ्का',
      question:
        'विमानस्थलको रात्रिकालीन प्रस्थान कक्षमा ३ युवतीसँग खाडी मुलुकको भिजिट भिसा र एउटै होटल बुकिङ छ तर होटलको नाम वा फर्कने योजनाबारे अनभिज्ञ छन् र बाहिर एक एजेन्ट निगरानी गरिरहेको देखिन्छ । अध्यागमन अधिकृतका रूपमा के गर्नुहुन्छ?',
      introduction:
        'अध्यागमन डेस्क वैध यात्रुको सम्मानजनक सहजीकरण र गैरकानुनी मानव तस्करी रोकथामबीच सन्तुलन राख्ने संवेदनशील सीमा बिन्दु हो ।',
      sections: [
        [
          '१. सम्मानजनक दोस्रो स्क्रिनिङ (विभेदरहित जाँच)',
          'सक्षम महिला यात्रुमाथि हचुवा विभेद नगरी महिला कर्मचारीसहितको निजी कक्षमा सम्मानजनक कुराकानी गर्ने; भिसा, दोहोरो टिकट र होटल बुकिङ QR अनलाइन रुजु गर्ने; तथा एजेन्टको दबाब र सिकाएको बयान छुट्याउन अलग–अलग सोधपुछ गरिनुपर्दछ ।',
        ],
        [
          '२. पीडित संरक्षण र मानव बेचबिखन गिरोहमाथि कारबाही',
          'नक्कली कागजात वा झुक्याइएको पुष्टि भए लिखित कारणसहित प्रस्थान रोक (Offload Memo) जारी गरी युवतीहरूलाई अपराधी होइन सम्भावित पीडित मानी मानव बेचबिखन अनुसन्धान ब्युरो (AHTB) र सुरक्षित आश्रयसँग समन्वय गर्ने तथा बाहिर रहेको एजेन्टमाथि ऐन २०६४ अन्तर्गत अनुसन्धान थालिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'गोप्य र मर्यादित स्क्रिनिङ, पीडितमैत्री सुरक्षा र एजेन्टउपर फौजदारी कारबाहीले मानव तस्करी विरुद्ध प्रभावकारी सुरक्षा दिन्छ ।',
    },
    rubric: [
      ['Conducted dignified female-staffed private screening and electronic visa/booking verification.', 'महिलामैत्री निजी स्क्रिनिङ र भिसा/बुकिङ डिजिटल रुजु सम्मानजनक तरिकाले गरिएको ।'],
      ['Issued written Offload Memo, treated travelers as protected victims, and triggered AHTB arrest.', 'लिखित अफलोड मेमो, पीडित संरक्षण र AHTB मार्फत एजेन्ट कारबाही समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4117',
    subject: 'Case Study: Consular Rescue Operations',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'Foreign Employment Act 2064 & MoFA Consular Crisis Guidelines',
    sourcePath: GG_PDF,
    en: {
      title: 'Case Study: Undocumented Nepali Workers Detained After Employer Confiscates Passports Abroad',
      question:
        'As Labour Attaché / Consular Officer at a Nepali Embassy in a destination country, 14 undocumented Nepali cleaners contact you hiding after escaping an abusive subcontractor who confiscated their passports, withheld 6 months’ wages, and reported them as absconders to host immigration police. Detail your step-by-step rescue response.',
      introduction:
        'When employers weaponize passport confiscation and "absconding" reports, stranded workers fear both arrest and starvation.',
      sections: [
        [
          '1. Immediate Safe Shelter, Emergency Travel Docs & Legal Aid',
          'Verify identities swiftly via NID/passport databases back in Kathmandu; bring the 14 workers safely into Embassy shelter (or partner diaspora/IOM safe housing) with food/medical triage; verify passport-withholding violation under host labor law; and issue free Emergency Travel Documents if host authorities clear exit.',
        ],
        [
          '2. Wage Recovery, Exit Waiver & Blacklisting Errant Manpower Agency',
          'Engage host Labor Ministry/police formally with Embassy legal retainers to quash bad-faith "absconding" penalties, pursue unpaid 6-month wage recovery before repatriation, fund emergency airfares via Foreign Employment Board (FEB) Welfare Fund, and notify DoFE Kathmandu to blacklist the recruiting Nepalese agency/subcontractor and claim victim compensation.',
        ],
      ],
      conclusion:
        'Coordinated Embassy legal representation, FEB welfare airfare support, and DoFE agency blacklisting deliver holistic protection overseas.',
    },
    ne: {
      title: 'मामिला अध्ययन: गन्तव्य मुलुकमा राहदानी खोसी ६ महिनाको तलब नदिई अलपत्र पारिएका १४ नेपाली कामदारको उद्धार',
      question:
        'विदेशी भूमिमा एक उप–ठेकेदारले १४ नेपाली कामदारको राहदानी जफत गरी ६ महिनाको तलब नदिएर उल्टै ‘भागेको’ (Absconding) उजुरी प्रहरीमा दिएपछि कामदार दूतावासको शरणमा पुग्छन् । श्रम सहचारी/कन्सुलर अधिकृतका रूपमा तपाईंको उद्धार कार्ययोजना लेख्नुहोस् ।',
      introduction:
        'पासपोर्ट जफत र झुटो ‘रन–अवे’ उजुरी प्रवासी श्रमिक शोषणको साझा हतियार हो, जसमा दूतावासको द्रुत कूटनीतिक र कानुनी हस्तक्षेप अनिवार्य हुन्छ ।',
      sections: [
        [
          '१. तत्काल सुरक्षित आश्रय, पहिचान पुष्टि र स्वास्थ्य सहायता',
          'काठमाडौँको राहदानी/NID प्रणालीबाट १४ जनाकै पहिचान रुजु गरी तत्काल दूतावासको सेफ–हाउसमा सुरक्षित आश्रय, खाना र स्वास्थ्य उपचार दिने तथा बहिर्गमनका लागि आवश्यक ट्राभल डकुमेन्ट तयार गरिनुपर्दछ ।',
        ],
        [
          '२. कूटनीतिक कानुनी लडाइँ, तलब असुली र म्यानपावर कारबाही',
          'दूतावासको स्थानीय वकिलमार्फत गन्तव्य मुलुकको श्रम मन्त्रालय र प्रहरीमा पासपोर्ट जफतविरुद्ध उजुरी दिई झुटो ‘भागेको’ मुद्दा र जरिवाना मिनाहा गराउने, बाँकी ६ महिनाको तलब असुल गर्ने, वैदेशिक रोजगार बोर्डको कोषबाट हवाई टिकट दिलाउने र पठाउने नेपालको म्यानपावरमाथि कारबाहीका लागि वैदेशिक रोजगार विभागमा सिफारिस गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'कानुनी प्रतिरक्षा, बक्यौता तलब असुली, कल्याणकारी कोषबाट फिर्ती र दोषी म्यानपावर कारबाहीले पूर्ण कन्सुलर न्याय सुनिश्चित गर्दछ ।',
    },
    rubric: [
      ['Secured safe shelter, identity verification, food/medical aid, and ETD preparation.', 'सुरक्षित आश्रय, पहिचान रुजु, उपचार र ट्राभल डकुमेन्ट व्यवस्था लेखिएको ।'],
      ['Used host labor-law aid for absconding waivers/wages plus FEB airfare and DoFE agency action.', 'स्थानीय कानुनी सहायताबाट जरिवाना मिनाहा/तलब असुली, बोर्ड टिकट र म्यानपावर कारबाही समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4118',
    subject: 'Case Study: Forest & Anti-Smuggling Duty',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'Forest Act 2076 (Sec. 49–58) & Good Governance Integrity',
    sourcePath: CORR_PDF,
    en: {
      title: 'Case Study: Midnight Seizure of Unmarked *Sal* Timber Truck Linked to Influential Local Leader',
      question:
        'During night patrol, Forest Rangers intercept a truck loaded with fresh unmarked *Sal* timber logs lacking Hammer-Marks (*Tancha*) or Transit Permits (*Chhodpurji*). Within an hour, an influential provincial politician phones you (Divisional Forest Officer / DFO) claiming it is "community temple timber" and warning you of immediate transfer. Outline your statutory action.',
      introduction:
        'Natural forest protection collapses the moment enforcement officers yield to midnight phone calls over mandatory *Chhodpurji* and Hammer-Marks.',
      sections: [
        [
          '1. Immediate Uncompromising Seizure & Forensic Custody',
          'Direct rangers cleanly to seize the truck and logs immediately, measure and photograph exact log dimensions/cut stumps with independent witnesses (*Muchulka*), lodge an arrest/seizure entry in the Division Office register, and inspect origin community forests at dawn to match fresh stump markings.',
        ],
        [
          '2. Handling Political Pressure & Quasi-Judicial Prosecution',
          'Speak respectfully yet firmly on the phone—never arguing angrily—stating that under the Forest Act 2076 even genuine temple timber requires prior Community Forest operational-plan permission, *Tancha* hammer-marking, and valid *Chhodpurji*; proceed objectively with Forest Act Sec. 49–58 investigation/charge-sheet filing without fear of transfer, keeping full phone/threat logs documented if protective escalation is needed.',
        ],
      ],
      conclusion:
        'Witnessed seizure *Muchulkas*, stump forensics, and fearless Forest Act prosecution defend Nepal’s *Sal* forests regardless of political threats.',
    },
    ne: {
      title: 'मामिला अध्ययन: मध्यरातमा अवैध सालको काठ ट्रक पक्राउ र सरुवाको राजनीतिक धम्की',
      question:
        'रात्रिकालीन गस्तीमा टाँचा (Hammer-Mark) र छोडपुर्जी नभएको सालको गोलिया बोकेको ट्रक पक्राउ पर्दछ । एक घण्टामै एक प्रभावशाली नेताले डिभिजनल वन अधिकृत (DFO) लाई फोन गरी ‘मन्दिरको काठ हो, नछोडे भोलि नै सरुवा गरिदिन्छु’ भनी दबाब दिन्छन् । तपाईंको कदम लेख्नुहोस् ।',
      introduction:
        'वन संरक्षण कानुनको प्रभावकारिता टाँचा र छोडपुर्जीको निष्पक्ष जाँच तथा राजनीतिक दबाबअगाडि नझुक्ने प्रशासकीय नैतिक साहसमा निर्भर गर्दछ ।',
      sections: [
        [
          '१. तत्काल जफत, नापजाँच मुचुल्का र ठुटा मिलान जाँच',
          'कर्मचारीलाई तुरुन्त सवारी र काठ नियन्त्रणमा लिई साक्षीसहितको स्थलगत मुचुल्का, गोलिया नापजाँच र फोटो अभिलेख तयार गर्न निर्देशन दिने तथा बिहानै शङ्कास्पद वन क्षेत्रको ताजा रूखको ठुटा (Stump) सँग काठको नाप मिलान गरिनुपर्दछ ।',
        ],
        [
          '२. शालीन अडान र वन ऐन २०७६ बमोजिम निष्पक्ष मुद्दा दायर',
          'फोनमा उत्तेजित नभई विनम्रतापूर्वक तर अडिग रही मन्दिरकै काठ भए पनि वन ऐन २०७६ अनुसार कार्ययोजना स्वीकृति, टाँचा र छोडपुर्जी अनिवार्य हुने स्पष्ट पार्ने; सरुवाको डर नमानी दफा ४९–५८ बमोजिम अनुसन्धान र अभियोजन अघि बढाई दबाबको अभिलेख सुरक्षित राखिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्रमाणित मुचुल्का, ठुटा मिलान परीक्षण र निर्भीक अभियोजनले अवैध काठ तस्करीविरुद्ध कानुनी राज्य कायम गर्दछ ।',
    },
    rubric: [
      ['Ordered immediate seizure Muchulka, log measurements, and dawn stump-matching.', 'तत्काल जफत मुचुल्का, नापजाँच र बिहानै ठुटा मिलान फरेन्सिक जाँच गरिएको ।'],
      ['Resisted threat respectfully citing Forest Act Tancha/Chhodpurji and filed prosecution.', 'टाँचा–छोडपुर्जीको कानुनी अडान लिँदै सरुवा भयबिना मुद्दा चलाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4119',
    subject: 'Case Study: Public Health Safety',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'Public Health Service Act 2075 & Immunization Cold-Chain SOPs',
    sourcePath: GG_PDF,
    en: {
      title: 'Case Study: Discovering Compromised Vaccine Cold-Chain Refrigerators Before Infant Immunization Day',
      question:
        'During an inspection of a rural Municipal Health Post the evening before monthly infant immunization day, you discover a 36-hour solar-battery failure warmed the vaccine refrigerator to +14°C—shifting Vaccine Vial Monitors (VVMs) past discard point—yet the Health Post In-charge begs to administer them anyway to avoid "public anger and audit waste." What do you do?',
      introduction:
        'Injecting heat-compromised vaccines destroys infant protection against deadly measles or polio while fooling parents into false security.',
      sections: [
        [
          '1. Immediate Quarantine & Zero-Compromise Public Safety',
          'Quarantine and seal every affected batch inside a labeled "DO NOT USE / HEAT-EXPOSED" box immediately under Public Health Service Act 2075 safety rules—never allowing a single VVM-compromised dose to touch a child regardless of waste audit fears.',
        ],
        [
          '2. Rapid Replenishment, Transparent Notice & Root-Cause Fix',
          'Dispatch an emergency cold-box courier from the District Vaccine Store overnight (or postpone by 24 hours with honest Ward/FCHV SMS notice to mothers if stock cannot arrive by 9 AM); log cold-chain excursion transparently as unavoidable equipment failure (*force majeure* rather than hiding negligence); and install GSM temperature-alarm sensors plus backup solar-battery servicing across all municipal health posts.',
        ],
      ],
      conclusion:
        'Quarantining VVM-failed vaccines, rushing fresh overnight District supply, and installing GSM temp alerts protect infant lives and public trust.',
    },
    ne: {
      title: 'मामिला अध्ययन: बाल खोप अभियानको अघिल्लो साँझ कोल्ड–चेन बिग्रिएको खोप लगाउन खोज्ने दबाब',
      question:
        'मासिक बाल खोपको अघिल्लो साँझ निरीक्षण गर्दा ३६ घण्टा सोलार ब्याट्री बिग्रेर खोप फ्रिज +१४°C पुगेको र VVM सूचक बिग्रेको भेटियो । स्वास्थ्य चौकी प्रमुखले ‘अभिभावक रिसाउँछन् र बेरुजु आउँछ, यही लगाइदिऔँ’ भनी आग्रह गर्दछन् । तपाईंको निर्णय के हुन्छ?',
      introduction:
        'प्रभावकारिता नष्ट भएको खोप बालबालिकालाई लगाउनु भनेको रोगबाट जोगाउने होइन, अभिभावकलाई झुटो सुरक्षा भ्रममा पारेर जीवन जोखिममा पार्नु हो ।',
      sections: [
        [
          '१. तत्काल खोप सिलबन्दी र जनस्वास्थ्य सुरक्षामा शून्य सम्झौता',
          'जनस्वास्थ्य सेवा ऐन २०७५ र खोप मापदण्डबमोजिम VVM बिग्रिएका सम्पूर्ण खोपमा तत्काल ‘प्रयोग नगर्ने’ रातो स्टिकर लगाई सिलबन्दी गरिनुपर्दछ—बेरुजु वा आलोचनाको डरले एक थोपा पनि बिग्रिएको खोप प्रयोग गर्न दिनु हुँदैन ।',
        ],
        [
          '२. रात्रि–आपूर्ति समन्वय, इमानदार सूचना र प्राविधिक सुधार',
          'तत्कालै जिल्ला खोप भण्डारबाट राति नै भ्याक्सिन क्यारियरमार्फत ताजा खोप मगाउने (समय नपुग्ने भए महिला स्वास्थ्य स्वयंसेविकामार्फत आमाहरूलाई इमानदार सूचना दिई २४ घण्टा सार्ने); प्राविधिक खराबीको सत्य प्रतिवेदन राखी सबै स्वास्थ्य चौकीमा GSM तापमान अलार्म जडान गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'बिग्रिएको खोप सिलबन्दी, राति नै ताजा खोप ढुवानी र GSM अलार्म जडानले बालजीवन र खोप कार्यक्रमको विश्वसनीयता जोगाउँछ ।',
    },
    rubric: [
      ['Quarantined VVM-failed vials immediately refusing unsafe administration.', 'VVM बिग्रेका खोप तत्काल सिल गरी प्रयोग गर्न अस्वीकार गरिएको ।'],
      ['Organized emergency district replenishment/honest rescheduling plus GSM temp alarms.', 'जिल्ला भण्डारबाट आकस्मिक ढुवानी/सूचना र GSM तापमान अलार्म उपाय समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4120',
    subject: 'Case Study: Electoral Enforcement',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'Election (Offense and Punishment) Act 2073 & Election Code of Conduct',
    sourcePath: CONST_PDF,
    en: {
      title: 'Case Study: Silence-Period Paid Social Media Boosts & Cash-Distribution Rumors Before Polling Day',
      question:
        'During the 48-hour Pre-Election Silence Period (*Maun Abadhi*), a leading candidate’s supporters flood local Facebook feeds with boosted attack ads while police intercept suspicious cash envelopes near a rural settlement. As Returning Officer (*Nirwachan Adhikrit*), detail your swift legal actions.',
      introduction:
        'Digital micro-targeting and late-night cash bribes during the 48-hour Silence Period corrupt voter free will right before ballots open.',
      sections: [
        [
          '1. Immediate Multi-Front Silence-Period Enforcement',
          'Capture timestamped screenshots/URLs of boosted ads and notify the Election Commission’s central Cyber/Social Media Monitoring Desk immediately to demand platform ad takedown and issue a 24-hour Show-Cause Notice; simultaneously dispatch mobile Armed/Nepal Police + District Election Monitoring squads with Magistrates to secure seized cash envelopes under *Muchulka*.',
        ],
        [
          '2. Proportional Statutory Sanctions & Neutral Confidence',
          'Initiate summary proceedings under the Election (Offense and Punishment) Act 2073 (fines up to Rs 100,000, criminal bribery charge for cash distribution, or candidacy cancellation recommendation if severe), treat all parties equally regardless of ruling/opposition status, and reassure voters publicly that polling stations remain fully protected.',
        ],
      ],
      conclusion:
        'Swift digital-evidence takedowns, rapid cash-seizure *Muchulkas*, and non-partisan legal notices guard Silence-Period integrity.',
    },
    ne: {
      title: 'मामिला अध्ययन: निर्वाचनको ४८ घण्टे मौन अवधिमा डिजिटल बुस्ट प्रचार र नगद बाँडेको आशङ्का',
      question:
        'मतदानको अघिल्लो मौन अवधि (Silence Period) मा एक उम्मेदवारका समर्थकले फेसबुकमा पैसा तिरेर बुस्ट विज्ञापन चलाएको र ग्रामीण बस्तीनजिक शङ्कास्पद नगद खाम भेटिएको सूचना आयो । निर्वाचन अधिकृतका रूपमा तपाईंको तत्कालिक कारबाही लेख्नुहोस् ।',
      introduction:
        'मौन अवधिमा हुने डिजिटल दुष्प्रचार र रातारात बाँडिने नगद प्रलोभनले मतदाताको स्वतन्त्र विवेक र निष्पक्ष निर्वाचनलाई दूषित बनाउँछ ।',
      sections: [
        [
          '१. डिजिटल प्रमाण संकलन र स्थलगत सुरक्षा परिचालन',
          'बुस्ट विज्ञापनको स्क्रिनसट र URL सुरक्षित गरी तत्काल निर्वाचन आयोगको साइबर अनुगमन डेस्कमार्फत विज्ञापन हटाउन लगाउने र २४ घण्टे स्पष्टीकरण सोध्ने; साथै नगद खाम भेटिएको स्थानमा घुम्ती अनुगमन टोली र मजिस्ट्रेटसहित प्रहरी पठाई साक्षी मुचुल्कासहित नगद बरामद गरिनुपर्दछ ।',
        ],
        [
          '२. दलीय भेदभावरहित कानुनी कारबाही र मतदाता आश्वस्तता',
          'निर्वाचन (कसुर तथा सजाय) ऐन २०७३ बमोजिम नगद प्रलोभनमा फौजदारी मुद्दा र आचारसंहिता उल्लङ्घनमा रु. १ लाखसम्म जरिवाना वा गम्भीर अवस्थामा उम्मेदवारी खारेजी सिफारिस प्रक्रिया सत्ता–प्रतिपक्ष नहेरी समान रूपमा चलाई मतदान सुरक्षाको विश्वास दिलाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'डिजिटल स्क्रिनसट, नगद बरामद मुचुल्का र निष्पक्ष कानुनी कारबाहीले मौन अवधिको पवित्रता रक्षा गर्दछ ।',
    },
    rubric: [
      ['Logged digital ad proofs, alerted EC Cyber Desk for takedown, and secured cash via Muchulka.', 'डिजिटल स्क्रिनसट, आयोग साइबर डेस्क र नगद बरामद मुचुल्का प्रक्रिया लेखिएको ।'],
      ['Applied Election Offense Act 2073 non-partisan fines/prosecution and voter reassurance.', 'ऐन २०७३ बमोजिम निष्पक्ष दण्ड/मुद्दा र मतदाता सुरक्षा आश्वस्तता समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4121',
    subject: 'Case Study: Tax Audit Autonomy',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'Income Tax Act 2058 (Sec. 101) & Good Governance Act 2064',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Case Study: Tax Officer Resists Ministerial Aide’s Oral Request to Halt Ongoing Tax Audit',
      question:
        'While finalizing a Rs 65 million amended tax assessment against a politically connected importer who concealed off-book sales, a senior Ministry aide calls you (Chief Tax Officer) demanding you "quietly close the file or transfer the auditor." How do you preserve statutory tax autonomy?',
      introduction:
        'Quasi-judicial tax assessments under Sec. 101 belong strictly to the Tax Officer—never ministerial aides or informal phone brokers.',
      sections: [
        [
          '1. Exercising Quasi-Judicial Independence Lawfully',
          'Inform the caller politely that ongoing Sec. 101 tax audits are quasi-judicial proceedings bound solely by evidence and statutory deadlines—no verbal directive can halt an open file; instruct your audit team to complete verification cleanly with airtight bank/CBMS/customs proofs; and avoid retaliatory team reshuffles.',
        ],
        [
          '2. Ensuring Due Process for the Taxpayer Simultaneously',
          'Grant the taxpayer full lawful opportunity to inspect audit findings and submit counter-evidence within the mandatory 15-day notice (*Sec. 101(6)*) before passing a reasoned written Final Assessment Order—advising them transparently of their constitutional/statutory right to pursue Administrative Review at IRD rather than political lobbying.',
        ],
      ],
      conclusion:
        'Quiet quasi-judicial firmness paired with strict 15-day taxpayer due process defeats political interference cleanly.',
    },
    ne: {
      title: 'मामिला अध्ययन: राजनीतिक पहुँच भएका व्यवसायीको रु. ६.५ करोड कर परीक्षण रोक्न मौखिक दबाब',
      question:
        'खाताबहिर बिक्री लुकाएका एक पहुँचवाला व्यवसायीको रु. ६ करोड ५० लाख कर निर्धारण अन्तिम चरणमा पुग्दा मन्त्रालयका एक सल्लाहकारले कर अधिकृतलाई फोन गरी ‘फाइल तामेलीमा राख्न वा परीक्षक फेर्न’ दबाब दिन्छन् । कर प्रशासनको स्वायत्तता कसरी जोगाउनुहुन्छ?',
      introduction:
        'आयकर ऐन दफा १०१ अन्तर्गतको कर निर्धारण अर्ध–न्यायिक कार्य भएकाले प्रमाण र कानुनबाहेक कुनै मौखिक दबाब स्वीकार्य हुँदैन ।',
      sections: [
        [
          '१. अर्ध–न्यायिक स्वायत्तता र कर्मचारी संरक्षण',
          'फोनमा विनम्रतापूर्वक तर स्पष्ट रूपमा कर परीक्षण अर्ध–न्यायिक प्रक्रिया भएकाले मौखिक आदेशमा फाइल बन्द गर्न वा परीक्षक हटाउन नमिल्ने बताउने; परीक्षण टोलीलाई पूर्ण संरक्षण दिई बैङ्क, CBMS र भन्सारको अटुट प्रमाणसहित प्रतिवेदन तयार पार्न लगाउनुपर्दछ ।',
        ],
        [
          '२. करदाताको कानुनी सुनुवाइ र पुनरावलोकनको बाटो',
          'पूर्वाग्रह नराखी दफा १०१(६) बमोजिम करदातालाई १५ दिनको सफाइ मौका र प्रमाण पेस गर्ने समय दिई सकारण कर निर्धारण आदेश जारी गर्ने तथा असन्तुष्टि भए राजनीतिक दबाब होइन आन्तरिक राजस्व विभागमा प्रशासनिक पुनरवलोकन गर्न कानुनी मार्ग खुला गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'अर्ध–न्यायिक अटलता र करदातालाई १५ दिने पूर्ण सुनुवाइको अवसरले राजनीतिक हस्तक्षेपलाई कानुनी मर्यादाभित्र परास्त गर्दछ ।',
    },
    rubric: [
      ['Asserted Sec. 101 quasi-judicial autonomy, rejected oral halt, and protected audit team.', 'दफा १०१ को अर्ध–न्यायिक स्वायत्तता र परीक्षक टोलीको सुरक्षा स्पष्ट गरिएको ।'],
      ['Upheld 15-day taxpayer hearing notice and directed grievances to Administrative Review.', '१५ दिने सफाइ मौका र प्रशासनिक पुनरवलोकनको वैधानिक मार्ग समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4122',
    subject: 'Case Study: Earthquake Triage Logistics',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'Disaster Risk Reduction and Management Act 2074 & District EOC Protocol',
    sourcePath: GG_PDF,
    en: {
      title: 'Case Study: Post-Earthquake Helicopter & Tarpaulin Triage Amid Clashing Political Demands',
      question:
        'After a 6.4-magnitude nighttime earthquake flattens homes across five hilly municipalities, limited helicopters and the first 1,500 tarpaulins arrive at district HQ. While Ward 4 suffers 80% collapsed stone houses and zero road access, an influential minister demands helicopters prioritize his relatively accessible home ward first. As CDO / District Disaster Committee Chair, decide.',
      introduction:
        'In disaster golden hours, objective casualty triage saves lives while politically skewed helilifts breed deadly resentment.',
      sections: [
        [
          '1. Strict Need-Based & Sphere-Standard Triage',
          'Convene the District Disaster Management Committee (DDMC) immediately with Army, Police, Red Cross, and Mayors; deploy helicopters strictly by verified **vulnerability + inaccessibility**—sending airlift trauma rescue and shelter first to isolated Ward 4 while dispatching truck convoys down open roads to accessible wards simultaneously.',
        ],
        [
          '2. Transparent Public Dispatch Logs & One-Door Distribution',
          'Publish live public tally boards of every helicopter sortie, ward-wise casualty figure, and tarpaulin batch at the EOC gate and local FM radio—turning down partisan diversion calmly using transparent data while routing NGO/private donations strictly through the DDMC One-Door Relief Desk (*Ekadwar Rahat*).',
        ],
      ],
      conclusion:
        'Data-driven need triage, dual air-plus-road routing, and live FM/gate transparency preserve lives and neutralize political interference.',
    },
    ne: {
      title: 'मामिला अध्ययन: भूकम्पपछिको आकस्मिक उद्धारमा हेलिकप्टर र त्रिपाल वितरणमा राजनीतिक हस्तक्षेप',
      question:
        'मध्यरातको ६.४ म्याग्निच्युड भूकम्पपछि ५ पहाडी पालिकामध्ये सडक विच्छेद भएको वडा ४ मा ८०% घर भत्केका छन् । जिल्लामा सीमित हेलिकप्टर र १५०० त्रिपाल आइपुग्दा एक प्रभावशाली मन्त्रीले सडक पहुँच भएको आफ्नै गृह वडामा पहिले हेलिकप्टर पठाउन दबाब दिन्छन् । प्रजिअका रूपमा तपाईंको निर्णय लेख्नुहोस् ।',
      introduction:
        'विपद्को ‘गोल्डेन आवर’ मा आवश्यकता र पहुँचविहीनताको वस्तुपरक वर्गीकरणले जीवन बचाउँछ, तर पक्षपातपूर्ण वितरणले मानवीय क्षति र आक्रोश बढाउँछ ।',
      sections: [
        [
          '१. मानवीय आवश्यकता र पहुँचविहीनतामा आधारित ट्राइज (Triage)',
          'तत्काल सेना, प्रहरी, रेडक्रस र पालिका प्रमुखसहित जिल्ला विपद् व्यवस्थापन समिति (DDMC) को निर्णयबाट सडक विच्छेद भई धेरै क्षति भएको वडा ४ मा हेलिकप्टर उद्धार–राहत पठाउने र सडक पुगेको मन्त्रीको वडामा सडकमार्गबाट ट्रक कन्भोय समानान्तर रूपमा पठाइनुपर्दछ ।',
        ],
        [
          '२. एकद्वार राहत प्रणाली र रेडियो/बोर्ड पारदर्शिता',
          'हेलिकप्टर उडान सूची, घाइते–क्षति विवरण र त्रिपाल वितरण सङ्ख्या जिल्ला प्रशासनको गेट र स्थानीय एफएमबाट सार्वजनिक गरी दबाब निस्तेज पार्ने तथा गैरसरकारी राहतलाई एकद्वार प्रणालीबाट वितरण गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'तथ्यमा आधारित ट्राइज, हवाई–स्थल समानान्तर परिचालन र सार्वजनिक सूचना पारदर्शिताले विपद्मा न्याय र जीवन रक्षा गर्दछ ।',
    },
    rubric: [
      ['Applied DDMC need/isolation triage (airlift isolated Ward 4, truck road-linked wards).', 'DDMC निर्णयबाट सडकविहीन वडामा हेलिकप्टर र सडक पहुँचमा ट्रक कन्भोय सन्तुलन गरिएको ।'],
      ['Published live FM/EOC dispatch logs and enforced DDMC One-Door Relief distribution.', 'एफएम/बोर्ड पारदर्शिता र एकद्वार राहत समन्वय समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4123',
    subject: 'Case Study: Municipal Payroll Squeeze',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'Local Government Operation Act 2074 & Fiscal Equalization Rules',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Case Study: Municipal Teacher Payroll Shortfall After Federal Conditional Transfer Deficit',
      question:
        'Mid-fiscal year, a Rural Municipality discovers its locally hired contract teachers (*Niji Srot*) plus over-budgeted ward administrative expenses leave a Rs 9 million shortfall for permanent community-school teacher salaries before Chaitra, causing teachers to picket the municipal gate. As CAO, resolve this lawfully.',
      introduction:
        'Unbudgeted local hiring without dedicated revenue creates recurring payroll crises that punish permanent public-school teachers.',
      sections: [
        [
          '1. Lawful Emergency Reallocation & Zero Illegal Deficit Borrowing',
          'Convene an urgent Executive + Municipal Assembly Special Session (or statutory reallocation review) to protect mandatory teacher salaries first—freezing non-essential seminar/fuel/consultancy budgets and redirecting uncommitted *Abanda* / internal revenue cleanly via SuTRA rather than taking unlawful bank overdrafts.',
        ],
        [
          '2. Addressing Structural Causes & Union Dialogue',
          'Communicate transparently with teacher representatives with exact published Treasury balances and disbursement dates; audit unauthorized *Niji Srot* political hires against actual student-teacher ratios (merging near-empty schools gracefully); and submit verified federal teacher-quota mismatch data to MoEST/FCGO ahead of next year’s Jestha 15 equalization allocation.',
        ],
      ],
      conclusion:
        'Reprioritizing non-essential recurrent lines through lawful Assembly amendment while auditing excess *Niji Srot* hires solves both immediate picketing and structural deficits.',
    },
    ne: {
      title: 'मामिला अध्ययन: पालिकामा शिक्षक तलब नपुग भएपछि तालाबन्दी र आन्तरिक बजेट व्यवस्थापन',
      question:
        'चैतमा स्थानीय स्रोतबाट जथाभावी राखिएका निजी स्रोत शिक्षक र अनावश्यक चालु खर्चका कारण स्थायी शिक्षकको तलबमा रु. ९० लाख नपुग भई पालिका गेटमा धर्ना सुरु हुन्छ । प्रमुख प्रशासकीय अधिकृतका रूपमा कानुनी समाधान लेख्नुहोस् ।',
      introduction:
        'दीर्घकालीन स्रोत सुनिश्चित नगरी जथाभावी करार भर्ना गर्दा अनिवार्य तलब दायित्वसमेत संकटमा परी शिक्षा सेवा प्रभावित बन्दछ ।',
      sections: [
        [
          '१. वैधानिक बजेट समायोजन र अनिवार्य दायित्व प्राथमिकता',
          'अवैध बैङ्क ओभरड्राफ्ट नलिई तत्काल कार्यपालिका र विशेष नगर/गाउँ सभा (वा कानुनी रकमान्तर प्रक्रिया) मार्फत अनावश्यक गोष्ठी, भ्रमण, इन्धन र अबन्डा कोष रोक्का गरी शिक्षक तलबको अनिवार्य दायित्व SuTRA बाट प्राथमिकताका साथ निकासा गरिनुपर्दछ ।',
        ],
        [
          '२. शिक्षक संवाद र संरचनागत भर्ना सुधार',
          'शिक्षक सङ्गठनसँग कोषको यथार्थ मौज्दात र भुक्तानी तालिका राखी शान्तिपूर्ण संवाद गर्ने; विद्यार्थी–शिक्षक अनुपातअनुसार विद्यालय समायोजन तथा जथाभावी ‘निजी स्रोत’ भर्ना रोक्ने; र वास्तविक दरबन्दी अभावको विवरण आगामी आर्थिक वर्षका लागि शिक्षा/अर्थ मन्त्रालयमा पेस गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'अनावश्यक चालु खर्च कटौतीबाट वैधानिक समायोजन र दरबन्दी–आधारित शिक्षक मिलानले तत्कालको धर्ना र दीर्घकालीन घाटा दुवै हल गर्दछ ।',
    },
    rubric: [
      ['Protected mandatory payroll via lawful Assembly reallocation/freezing non-essential perks.', 'अनावश्यक चालु खर्च रोकी सभाको वैधानिक रकमान्तरबाट तलब प्राथमिकता दिइएको ।'],
      ['Combined transparent teacher dialogue with Niji Srot hiring curbs and MoEST quota reconciliation.', 'शिक्षक संवाद, निजी स्रोत नियन्त्रण र दरबन्दी मिलान समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4124',
    subject: 'Case Study: Digital Outage Crisis',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'Electronic Transactions Act 2063, BCP Protocol & Passport/DoFE Standards',
    sourcePath: GG_PDF,
    en: {
      title: 'Case Study: Biometric Passport Server Crash Leaves 600 Rural Applicants Stranded Overnight',
      question:
        'At 11:00 AM, a central optical-fiber cut and database deadlock crash the District Passport/NID biometric enrollment system while 600 citizens—many who traveled two days from remote hills with confirmed overseas flight tickets—crowd the courtyard angrily. Outline your crisis management.',
      introduction:
        'Centralized single-point server outages strike remote travelers hardest; compassionate communication and offline fallback prevent chaos.',
      sections: [
        [
          '1. Immediate Crowd Stabilization, Triage & Comfort',
          'Step outside personally with a loudspeaker within 15 minutes (never hide inside locked rooms), explain the technical outage honestly with real restoration ETAs from DoIT/Passport HQ, provide drinking water/shaded tents, and triage urgent confirmed flight-ticket emergencies cleanly.',
        ],
        [
          '2. Offline Pre-Verification & Priority Rescheduling',
          'Do not waste citizens’ travel completely: keep counters open to manually/locally pre-verify citizenship & application completeness, stamp priority VIP/Zero-Wait Token slips for next-day/earliest sync slots, coordinate with Kathmandu HQ for 4G-VPN/satellite fallback or extended evening batch recovery once restored, and issue SMS rescheduling alerts to non-urgent slots.',
        ],
      ],
      conclusion:
        'Visible empathetic leadership, pre-verification token slips, and urgent-traveler triage maintain dignity through major IT outages.',
    },
    ne: {
      title: 'मामिला अध्ययन: राहदानी/NID बायोमेट्रिक सर्भर अवरुद्ध हुँदा ६०० दुर्गम सेवाग्राही अलपत्र',
      question:
        'बिहान ११ बजे केन्द्रीय अप्टिकल फाइबर र सर्भर क्र्यास हुँदा दुई दिन हिँडेर आएका र विदेश उडान टिकट भइसकेका ६०० सेवाग्राही कार्यालय प्राङ्गणमा आक्रोशित छन् । कार्यालय प्रमुखका रूपमा तत्काल संकट व्यवस्थापन लेख्नुहोस् ।',
      introduction:
        'प्रविधि अवरोध हुँदा अधिकारी कोठाभित्र लुकिरहने प्रवृत्तिका कारण भीड आक्रोशमा बदलिन्छ; पारदर्शी संवाद र वैकल्पिक उपाय नै समाधान हो ।',
      sections: [
        [
          '१. १५ मिनेटभित्रै प्रत्यक्ष संवाद र आकस्मिक टिकेट प्राथमिकता',
          'कोठाभित्र नलुकी १५ मिनेटभित्रै बाहिर आई प्राविधिक समस्याको सत्य जानकारी र मर्मत समय दिने, पिउने पानी र छहारी मिलाउने तथा तत्काल विदेश उडान टिकट भएका अति–जरुरी यात्रुहरूको छुट्टै आपतकालीन सूची बनाइनुपर्दछ ।',
        ],
        [
          '२. अफलाइन पूर्व–रुजु र प्राथमिकता टोकन प्रणाली',
          'टाढाबाट आएका नागरिक रित्तो हात नफर्किऊन् भनी अफलाइनमै नागरिकता र फारम पूर्व–रुजु गरी ‘प्रथम प्राथमिकता टोकन’ रसिद बाँड्ने, केन्द्रसँग 4G/ब्याकअप लिङ्क र प्रणाली चल्नासाथ साँझसम्म अतिरिक्त समय चलाउने व्यवस्था तथा अन्यलाई SMS बाट नयाँ मिति दिइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्रत्यक्ष संवाद, अफलाइन कागजात रुजु, प्राथमिकता टोकन र अतिरिक्त समय सेवा सञ्चालनले प्रविधि अवरोधको मानवीय क्षति घटाउँछ ।',
    },
    rubric: [
      ['Demonstrated visible 15-min transparent briefing, amenities, and urgent-flight triage.', 'प्रत्यक्ष पारदर्शी संवाद, आधारभूत सुविधा र उडान यात्रु प्राथमिकता दिइएको ।'],
      ['Used offline pre-verification, next-day priority tokens, extended shift, and SMS alerts.', 'अफलाइन रुजु, प्राथमिकता टोकन, अतिरिक्त समय र SMS सूचना समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4125',
    subject: 'Case Study: SOE Restructuring & Labor',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'Labor Act 2074, Public Enterprise Board Guidelines & Corporate Governance',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Case Study: Confronting Fake Overtime Rings & Bloated Payroll in a Loss-Making Public Utility',
      question:
        'Appointed Managing Director of a chronically loss-making state utility, an audit reveals 45% of annual wage bills go to fabricated "night overtime" signed for staff who leave at 3:00 PM—protected by militant union threats of an immediate city-wide service strike if touched. Outline your reform strategy.',
      introduction:
        'Breaking entrenched rent-seeking inside state-owned utilities requires pairing ironclad digital attendance proof with principled union communication and productivity incentives.',
      sections: [
        [
          '1. Unassailable Digital Proof & Essential-Service Continuity Plan',
          'Deploy tamper-proof biometric/facial-recognition shift gates tied straight to payroll APIs alongside CCTV-verified field maintenance logs so overtime requires genuine system-logged breakdown work—while quietly preparing an Essential Services Contingency Roster (retired technicians/army-police engineering liaison) under the Essential Services Operation Act 2014 before announcement.',
        ],
        [
          '2. Separating Honest Workers From Ring-Leaders Through Fair Incentives',
          'Share transparent audited loss figures publicly so citizens and honest staff see that fake overtime threatens long-term pensions; abolish blanket ghost overtime cleanly while offering legitimate **performance/safety bonuses** to actual field repair crews restoring outages fast; and engage responsible union leaders formally without yielding to extortion.',
        ],
      ],
      conclusion:
        'Biometric payroll locks, Essential-Services continuity readiness, and fair repair bonuses isolate fake-overtime cartels sustainably.',
    },
    ne: {
      title: 'मामिला अध्ययन: घाटामा रहेको सार्वजनिक संस्थानमा फर्जी ओभरटाइम र हडताल धम्कीको व्यवस्थापन',
      question:
        'तपाईं घाटामा चलिरहेको एक सार्वजनिक सेवा संस्थानको कार्यकारी प्रमुख नियुक्त हुनुहुन्छ । ३ बजे नै घर जाने कर्मचारीलाई ४५% बजेट ‘रात्रिकालीन ओभरटाइम’ मा बाँडिएको र रोक्न खोजे सेवा नै ठप्प पार्ने युनियनको धम्की छ । तपाईंको सुधार रणनीति लेख्नुहोस् ।',
      introduction:
        'संस्थानको नक्कली भत्ता रोक्न बलियो डिजिटल प्रमाण, अत्यावश्यक सेवा निरन्तरताको पूर्वतयारी र इमानदार कामदारलाई न्यायको सन्तुलन चाहिन्छ ।',
      sections: [
        [
          '१. बायोमेट्रिक तलब प्रणाली र अत्यावश्यक सेवा सुरक्षा तयारी',
          'ओभरटाइमलाई वास्तविक प्रणाली–लग र बायोमेट्रिक/CCTV हाजिरीसँग प्रत्यक्ष जोड्ने; साथै हडतालको जोखिम सामना गर्न आवश्यक सेवा सञ्चालन ऐन २०१४ बमोजिम वैकल्पिक प्राविधिक रोस्टर पहिले नै तयार पारिनुपर्दछ ।',
        ],
        [
          '२. पारदर्शी संवाद र वास्तविक काममा आधारित प्रोत्साहन',
          'संस्थानको वास्तविक घाटा र नक्कली भत्ताले दीर्घकालीन पेन्सन नै डुब्ने तथ्य इमानदार कर्मचारी र जनतासामु राख्ने; फर्जी ओभरटाइम बन्द गरी वास्तविक फिल्ड मर्मत टोलीलाई कार्यसम्पादनमा आधारित न्यायपूर्ण प्रोत्साहन भत्ता दिई हडताल धम्कीलाई एक्ल्याइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'बायोमेट्रिक हाजिरी आबद्धता, वैकल्पिक सेवा तयारी र वास्तविक मर्मत प्रोत्साहनले संस्थानको नक्कली खर्च स्थायी रूपमा रोक्दछ ।',
    },
    rubric: [
      ['Linked biometric/shift logs to payroll and prepared Essential Services contingency roster.', 'बायोमेट्रिक तलब आबद्धता र आवश्यक सेवा ऐन २०१४ वैकल्पिक तयारी गरिएको ।'],
      ['Balanced firm cutoff of ghost overtime with public audit transparency and real-repair bonuses.', 'पारदर्शी तथ्य संवाद, नक्कली भत्ता अन्त्य र वास्तविक कामको प्रोत्साहन समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4126',
    subject: 'Case Study: Emergency Customs Clearance',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'Customs Act 2064 (Sec. 18/72) & Humanitarian Relief Rules',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Case Study: Expiring Refrigerated Cancer Drugs & Flood Relief Kits Held Over Missing Consignment Stamp',
      question:
        'At a dry port / airport customs office, a shipment of temperature-sensitive insulin and cancer biologics (worth Rs 25 million, cooling battery failing within 12 hours) lacks one counter-signature on the Ministry of Health import recommendation letter—and arrives Friday at 3:00 PM ahead of a two-day holiday. As Chief Customs Officer, how do you prevent spoilage without breaching law?',
      introduction:
        'Blind clerical rigidity ruins life-saving medicine; reckless waiver without collateral invites smuggling. Customs law permits intelligent conditional release.',
      sections: [
        [
          '1. Lawful Provisional / Bank-Guarantee Release (*Dharauti / Bonded Release*)',
          'Never hold perishable life-saving biologics hostage over a curable clerical stamp over the weekend: invoke Customs Act provisional clearance provisions—verifying genuine supplier invoice, DDA registration, and MoHP online approval electronically via phone/email with DDA Duty Officer, then releasing the cold-chain cargo immediately against a **written undertaking / refundable bank guarantee (*Dharauti*)** requiring the stamped original within 7 working days.',
        ],
        [
          '2. Cold-Chain Safeguarding & Digital Single-Window Follow-Up',
          'Transfer vials temporarily into airport cold-storage if any inspection takes minutes, document every serial batch via photos/ASYCUDA provisional flag, and log the case cleanly into Nepal National Single Window (NNSW) so future emergency pharma clearances use instant e-signatures rather than Friday paper stamps.',
        ],
      ],
      conclusion:
        'Provisional *Dharauti*/undertaking clearance paired with DDA digital verification saves irreplaceable cancer drugs within full legal compliance.',
    },
    ne: {
      title: 'मामिला अध्ययन: शुक्रबार दिउँसो ३ बजे कोल्ड–चेन बिग्रिन लागेको क्यान्सर औषधि कागजी छाप अभावमा अड्किएको अवस्था',
      question:
        'शुक्रबार दिउँसो ३ बजे (लगातार २ दिन बिदाअगाडि) विमानस्थल/सुक्खा बन्दरगाह भन्सारमा १२ घण्टाभित्र चिस्यान सकिने रु. २.५ करोडको क्यान्सर तथा इन्सुलिन औषधि स्वास्थ्य मन्त्रालयको सिफारिसमा एक प्रति–छाप नभएको कारण अड्किएको छ । प्रमुख भन्सार अधिकृतका रूपमा कानुन नमिची कसरी निकास दिनुहुन्छ?',
      introduction:
        'जीवनरक्षक औषधिलाई सामान्य कार्यविधिगत छापका लागि बिदाभरि थन्क्याउँदा औषधि नष्ट हुन्छ; कानुनले यस्ता अवस्थामा ससर्त र धरौटी जाँचपासको विकल्प दिएको छ ।',
      sections: [
        [
          '१. भन्सार ऐनबमोजिम धरौटी/कबुलियतनामा (Provisional Release) जाँचपास',
          'औषधि व्यवस्था विभाग (DDA) र स्वास्थ्य मन्त्रालयका अधिकारीसँग टेलिफोन/इमेलमार्फत दर्ता र सिफारिसको वास्तविकता डिजिटल रूपमा यकिन गरी भन्सार ऐनको अस्थायी/धरौटी जाँचपास प्रावधानअन्तर्गत **७ कार्यदिनभित्र सक्कल छापयुक्त पत्र पेस गर्ने कबुलियतनामा र आवश्यक धरौटी/बैङ्क ग्यारेन्टी** लिई तत्काल औषधि छुटाइनुपर्दछ ।',
        ],
        [
          '२. चिस्यान संरक्षण र राष्ट्रिय एकद्वार प्रणाली (NNSW) सुधार',
          'जाँचपास प्रक्रियाभरि औषधिलाई कोल्ड–स्टोरेजमा राख्ने, ASYCUDA मा ससर्त फ्ल्याग र ब्याच अभिलेख राख्ने तथा भविष्यमा कागजी छापको सट्टा राष्ट्रिय एकद्वार प्रणाली (NNSW) मार्फत तत्काल ई–स्वीकृति लिने व्यवस्था मिलाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'डिजिटल प्रमाणीकरण र ससर्त धरौटी जाँचपासले भन्सार सुरक्षा कायम राख्दै करोडौँको जीवनरक्षक औषधि बिग्रनबाट जोगाउँछ ।',
    },
    rubric: [
      ['Invoked Customs Act provisional/Dharauti/undertaking release verified digitally with DDA/MoHP.', 'DDA/स्वास्थ्यसँग डिजिटल पुष्टि गरी भन्सार ऐनको अस्थायी/धरौटी जाँचपास प्रयोग गरिएको ।'],
      ['Protected cold-chain storage during inspection and linked NNSW e-signature reform.', 'कोल्ड–स्टोरेज सुरक्षा र NNSW ई–सिग्नेचर सुधार समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4127',
    subject: 'Case Study: Peaceful Eviction Ethics',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'Constitution Art. 37 (Housing), Local Administration Act 2028 & Supreme Court Precedents',
    sourcePath: CONST_PDF,
    en: {
      title: 'Case Study: Executing Court-Ordered Road-Widening Demolition Involving Landless Elderly Squatters',
      question:
        'Armed with a final Supreme Court eviction order to clear a public feeder road corridor, your municipal/district demolition team arrives to find 12 genuinely landless (*Sukumbasi*) families—including bedridden elders and school children—blocking excavators peacefully. Detail your legal and humane execution.',
      introduction:
        'Executing final court decrees upholds the Rule of Law—yet Article 37’s right to housing forbids throwing destitute elders onto rain-soaked pavements overnight.',
      sections: [
        [
          '1. Immediate Pause on Force & Emergency Humanitarian Transition',
          'Hold excavators safely 50 meters back; verify strictly which structures are wealthy commercial encroachments vs genuinely destitute landless families via *Palika*/Land Commission records; and never demolish occupied destitute shelters before arranging emergency transit housing.',
        ],
        [
          '2. Sequencing Lawful Clearance With Dignified Rehabilitation',
          'Coordinate immediately with the Ward Chair, National Land Commission, Red Cross, and Ministry of Women/Children to shift bedridden elders and families into safe municipal rental-voucher/transit shelter within a firm 7–15 day agreed transition schedule (executing commercial clearings immediately), logging humane compliance back to the Supreme Court Judgment Execution Directorate.',
        ],
      ],
      conclusion:
        'Separating wealthy encroachers from genuine landless elders and securing transit housing fulfills both court mandates and constitutional dignity.',
    },
    ne: {
      title: 'मामिला अध्ययन: अदालतको फैसला कार्यान्वयनमा सुकुम्बासी र अशक्त वृद्धवृद्धाको घर भत्काउनुपर्ने नैतिक संकट',
      question:
        'सडक विस्तारका लागि सार्वजनिक जग्गा खाली गराउने सर्वोच्च अदालतको अन्तिम फैसला कार्यान्वयन गर्न पुग्दा डोजरअगाडि १२ अतिविपन्न वास्तविक सुकुम्बासी परिवार (जसमा अशक्त वृद्ध र विद्यालय जाने बालबालिका छन्) शान्तिपूर्ण विरोधमा बस्दछन् । कानुनी र मानवीय समाधान लेख्नुहोस् ।',
      introduction:
        'अदालतको फैसला कार्यान्वयन गर्नु विधिको शासन हो, तर संविधानको धारा ३७ (आवासको हक) ले विपन्न वृद्धवृद्धालाई आकाशमुनि फाल्ने क्रूरता स्वीकार गर्दैन ।',
      sections: [
        [
          '१. बल प्रयोग स्थगन र वास्तविक विपन्न पहिचान',
          'तत्काल डोजर पछाडि रोकी शान्तिपूर्ण संवाद गर्ने; धनाढ्य व्यापारिक अतिक्रमण र वास्तविक भूमिहीन विपन्न परिवार छुट्याई व्यापारिक अतिक्रमण तत्काल हटाउने तर ओत नभएका विपन्नमाथि वैकल्पिक व्यवस्थाविना डोजर नचलाउने निर्णय गरिनुपर्दछ ।',
        ],
        [
          '२. वैकल्पिक आवास र समयबद्ध मानवीय हस्तान्तरण',
          'पालिका, भूमि आयोग र रेडक्रससँग समन्वय गरी ७–१५ दिनको निश्चित कार्यतालिकामा विपन्न परिवारका लागि अस्थायी आवास वा भाडा–भौचर व्यवस्था मिलाएर खाली गराउने र उक्त मानवीय कार्यप्रगति फैसला कार्यान्वयन निर्देशनालयमा अभिलेख पठाइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'व्यापारिक अतिक्रमणमा कडाइ र वास्तविक भूमिहीनका लागि अस्थायी आवास समन्वयले न्यायिक आदेश र संवैधानिक मानवता दुवै जोगाउँछ ।',
    },
    rubric: [
      ['Avoided bulldozing destitute elders immediately; distinguished commercial vs landless.', 'डोजर रोकी व्यापारिक अतिक्रमण र वास्तविक भूमिहीन विपन्नबीच भेद गरिएको ।'],
      ['Arranged transit shelter/rental vouchers with Palika/Land Commission and reported compliance.', 'पालिका–आयोगबाट अस्थायी आवास/भाडा प्रबन्ध गरी अदालतमा प्रगति पेस गरिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4128',
    subject: 'Case Study: RTI Disclosure Courage',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'Right to Information Act 2064 (Sec. 3, 7 & 32)',
    sourcePath: RTI_PDF,
    en: {
      title: 'Case Study: Office Chief Pressures Information Officer to Withhold Embarrassing Bridge Audit Annex',
      question:
        'A journalist files a formal RTI petition requesting the technical lab-testing annex of a newly cracked municipal bridge. Your Office Chief whispers to reject it under "internal confidential working paper" because it embarrasses contractors close to councilors. As *Suchana Adhikari*, what do you do?',
      introduction:
        'Embarrassment to officials or political allies is never a lawful exemption under the RTI Act 2064—and personal NIC penalties fall on the *Suchana Adhikari*, not the whispering boss.',
      sections: [
        [
          '1. Applying the Sec. 3(3) Legal Test Faithfully',
          'Examine the lab-testing annex strictly against the 5 narrow Sec. 3(3) exemptions: cracked public-bridge safety data threatens neither national sovereignty nor pending criminal police prosecution (unless sub-judice criminal seizure prohibits disclosure, and even then public safety outweighs commercial face-saving). Record clearly in a *Tippani* that no Sec. 3(3) exemption applies.',
        ],
        [
          '2. Respectful Escalation & Lawful Disclosure Within 15 Days',
          'Brief the Office Chief respectfully that illegal withholding risks Rs 1,000–25,000 personal fines under Sec. 32 and far worse public scandal once NIC orders disclosure; prepare clean redacted-only-if-needed copies (redacting only private phone numbers) within the 15-day statutory deadline—or seek formal written order from the Office Chief (whom Sec. 10 appeal targets) if overruled, shielding personal compliance integrity.',
        ],
      ],
      conclusion:
        'Testing Sec. 3(3) objectively and releasing public-safety lab data within 15 days protects citizens and the *Suchana Adhikari* alike.',
    },
    ne: {
      title: 'मामिला अध्ययन: चर्किएको पुलको प्राविधिक परीक्षण प्रतिवेदन लुकाउन सूचना अधिकारीमाथि दबाब',
      question:
        'एक पत्रकारले भर्खरै चर्किएको स्थानीय पुलको प्रयोगशाला परीक्षण प्रतिवेदन माग गर्दै RTI निवेदन दिन्छन् । कार्यालय प्रमुखले ‘कार्यपालिका नजिकका ठेकेदारको बेइज्जत हुन्छ, आन्तरिक गोप्य भनी खारेज गरिदिनू’ भनी अनौपचारिक दबाब दिन्छन् । सूचना अधिकारीका रूपमा के गर्नुहुन्छ?',
      introduction:
        'व्यक्ति वा ठेकेदारको बदनामी हुने डर सूचनाको हक ऐन २०६४ अनुसार सूचना लुकाउने वैधानिक आधार होइन, र दफा ३२ को जरिवाना सूचना अधिकारी स्वयंले भोग्नुपर्दछ ।',
      sections: [
        [
          '१. दफा ३(३) को वस्तुनिष्ठ परीक्षण र जनसुरक्षाको प्राथमिकता',
          'पुलको सुरक्षा र गुणस्तर परीक्षण प्रतिवेदन दफा ३(३) का ५ गोपनीयता अपवादभित्र पर्दैन; बरु सार्वजनिक पुल भत्किने जोखिममा नागरिकको सुरक्षा र सार्वजनिक चासो सर्वोपरि हुन्छ भनी लिखित टिप्पणीमा स्पष्ट अभिलेख राख्नुपर्दछ ।',
        ],
        [
          '२. १५ दिनभित्र कानुनसम्मत सूचना प्रवाह र स्वायत्त संरक्षण',
          'कार्यालय प्रमुखलाई दफा ३२ को व्यक्तिगत जरिवाना र राष्ट्रिय सूचना आयोगबाट उल्टिँदा झन् ठुलो बदनामी हुने यथार्थ विनम्रतापूर्वक बुझाई व्यक्तिगत फोन नम्बरजस्ता निजी विवरण मात्र छोपेर १५ दिनभित्रै प्रतिवेदन उपलब्ध गराउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'दफा ३(३) को इमानदार व्याख्या र १५ दिनभित्रको पारदर्शी सूचना वितरणले जनसुरक्षा र सूचना अधिकारीको कानुनी मर्यादा दुवै जोगाउँछ ।',
    },
    rubric: [
      ['Tested annex against Sec. 3(3) 5 exemptions and cited public safety override over embarrassment.', 'दफा ३(३) का ५ अपवाद र सार्वजनिक सुरक्षा चासो स्पष्ट परीक्षण गरिएको ।'],
      ['Educated Chief on Sec. 32 NIC fines and released data within 15 days (redacting only PII).', 'दफा ३२ दण्ड, १५ दिने म्याद र निजी विवरण मात्र छोप्ने प्रक्रिया लेखिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4129',
    subject: 'Case Study: Judicial Committee Equity',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'Constitution Art. 217, LGOA 2074 (Sec. 47) & Caste Discrimination Act 2068',
    sourcePath: CONST_PDF,
    en: {
      title: 'Case Study: Ward Mediators Pressure Dalit Woman Into Dropping Untouchability Complaint via "Village Apology"',
      question:
        'A Dalit woman files a complaint before the Municipal Judicial Committee alleging public tap exclusion and assault (*Jaatiya Chhuwachhut*). Powerful village elders pressure the Deputy Mayor and you (Legal/Administrative Officer assisting the Committee) to force an informal mediation compromise ("Rs 5,000 fine + silent apology") to "keep village harmony." What is your legal advice?',
      introduction:
        'Mediation (*Melmilap*) exists to resolve civil neighbor boundaries—never to bury non-compoundable constitutional crimes like caste untouchability.',
      sections: [
        [
          '1. Strict Statutory Boundary: Criminal Offenses Cannot Be Mediated',
          'Advise the Deputy Mayor and Judicial Committee firmly in writing that under Constitution Art. 24, the Caste-Based Discrimination and Untouchability Act 2068, and LGOA Sec. 47(2), caste untouchability and physical assault are **state-prosecuted criminal offenses** strictly OUTSIDE the Judicial Committee’s civil mediation mandate—forced "village harmony compromises" are void and illegal.',
        ],
        [
          '2. Victim Protection & Immediate Police/OAG Referral',
          'Ensure immediate safety and non-retaliation for the survivor alongside municipal social-protection support; forward the complaint formally with initial statements to the nearest Nepal Police station/District Court for FIR registration (*Jaheri*); and sensitize listed Ward Mediators immediately so they never coerce survivors into silencing crimes.',
        ],
      ],
      conclusion:
        'Refusing illegal mediation of Art. 24 crimes while protecting the survivor and forwarding the case to Police upholds constitutional dignity.',
    },
    ne: {
      title: 'मामिला अध्ययन: जातीय छुवाछूतको उजुरी न्यायिक समितिमा ‘गाउँले मिलापत्र’ बाट दबाउने दबाब',
      question:
        'सार्वजनिक धारामा छुवाछूत र कुटपिट भएको भनी एक दलित महिलाले स्थानीय न्यायिक समितिमा उजुरी दिन्छिन् । गाउँका अगुवाहरूले ‘सामाजिक सद्भाव जोगाउन’ रु. ५ हजार र माफीमा मिलापत्र गराउन उपमेयर र समिति सचिव/कानुन अधिकृतलाई दबाब दिन्छन् । तपाईंको कानुनी राय के हुन्छ?',
      introduction:
        'स्थानीय न्यायिक समितिको मेलमिलाप अधिकार देवानी विवादमा मात्र सीमित छ; जातीय छुवाछूतजस्तो फौजदारी अपराधलाई ‘सद्भाव’ का नाममा दबाउन मिल्दैन ।',
      sections: [
        [
          '१. क्षेत्राधिकार स्पष्टता: फौजदारी अपराधमा मेलमिलाप निषेध',
          'उपमेयर र समितिलाई लिखित कानुनी राय दिनुपर्दछ कि संविधानको धारा २४, जातीय भेदभाव तथा छुवाछूत कसुर ऐन २०६८ र स्थानीय सरकार सञ्चालन ऐन दफा ४७ अनुसार छुवाछूत र कुटपिट राज्यवादी फौजदारी कसुर भएकाले न्यायिक समितिले मिलापत्र गराउन पाउँदैन—जबरजस्ती मिलापत्र गैरकानुनी र शून्य हुन्छ ।',
        ],
        [
          '२. पीडित सुरक्षा, प्रहरी जाहेरी र मेलमिलापकर्ता सचेतना',
          'पीडित महिलाको सुरक्षा र सामाजिक संरक्षण सुनिश्चित गर्दै तत्काल नजिकको प्रहरी कार्यालयमा जाहेरी दर्ता तथा कानुनी कारबाहीका लागि पठाउने एवं सूचीकृत मेलमिलापकर्तालाई यस्ता कसुरमा मिलापत्र नगराउन अभिमुखीकरण गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'फौजदारी कसुरमा गैरकानुनी मिलापत्र रोकी पीडित सुरक्षासहित प्रहरीमा पठाउनु नै संवैधानिक न्यायको पालना हो ।',
    },
    rubric: [
      ['Advised firmly in writing that Art. 24/2068 Act crimes sit outside LGOA Sec. 47 mediation.', 'धारा २४ र ऐन २०६८ का फौजदारी कसुर दफा ४७ को मेलमिलाप क्षेत्राधिकार बाहिर रहेको स्पष्ट गरिएको ।'],
      ['Protected survivor from retaliation, forwarded to Police FIR, and retrained mediators.', 'पीडित सुरक्षा, प्रहरी जाहेरी र मेलमिलापकर्ता सचेतना समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4130',
    subject: 'Case Study: Municipal Cyber Incident',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'Electronic Transactions Act 2063, National Cyber Security Policy 2080 & BCP',
    sourcePath: GG_PDF,
    en: {
      title: 'Case Study: Ransomware Locks Municipal Tax & Vital Records Server With 48-Hour Bitcoin Demand',
      question:
        'Monday morning, staff open municipal computers to find a ransom note encrypting local tax-billing and building-permit files—demanding 1.5 Bitcoin within 48 hours. As CAO / Municipal IT Head, outline your immediate technical, legal, and public-communication response.',
      introduction:
        'Paying cyber-extortionists funds future attacks with no guarantee of decryption; disciplined isolation and offline-backup recovery defeat ransomware.',
      sections: [
        [
          '1. Immediate Technical Containment & Zero Ransom Payment',
          'Unplug infected servers/workstations from LAN/Wi-Fi immediately (never turn off RAM abruptly before forensics if possible, but isolate network switches fast to stop lateral spread to SuTRA!); refuse categorically to pay public money as ransom (unlawful + ineffective); notify **DoIT / National Cyber Security Center (NCSC)** and Nepal Police Cyber Bureau immediately; and preserve encrypted logs intact.',
        ],
        [
          '2. Verified Offline-Backup Restoration & Service Continuity',
          'Audit your air-gapped / immutable GIDC off-site backup integrity for malware before clean OS rebuild and restoration; rotate all admin/VPN/DB credentials with mandatory MFA; run manual paper-token contingency for urgent tax/building receipts temporarily; and issue an honest public notice disclosing status (complying with privacy duty if citizen PII leaked).',
        ],
      ],
      conclusion:
        'Instant network isolation, zero ransom, NCSC/Police Cyber Bureau engagement, and clean immutable backup recovery restore municipal systems safely.',
    },
    ne: {
      title: 'मामिला अध्ययन: पालिकाको कर तथा नक्सापास सर्भरमा र्‍यानसमवेयर (Ransomware) आक्रमण र बिटकोइन फिरौती माग',
      question:
        'सोमबार बिहान कार्यालय खुल्दा पालिकाको कर र भवन नक्सा सर्भर र्‍यानसमवेयरले लक गरी ४८ घण्टाभित्र १.५ बिटकोइन फिरौती मागिएको भेटिन्छ । प्रमुख प्रशासकीय अधिकृत/IT प्रमुखका रूपमा तत्कालिक प्राविधिक, कानुनी र सेवा निरन्तरता कदम लेख्नुहोस् ।',
      introduction:
        'साइबर आक्रमणकारीलाई फिरौती तिर्नु गैरकानुनी र असुरक्षित मात्र होइन, पुनः आक्रमणलाई प्रोत्साहन गर्नु हो; तत्काल आइसोलेसन र स्वच्छ ब्याकअप नै अचूक उपचार हो ।',
      sections: [
        [
          '१. तत्काल नेटवर्क विच्छेद र फिरौती अस्वीकार',
          'SuTRA र अन्य प्रणालीमा फैलन नदिन तत्काल संक्रमित सर्भर–कम्प्युटरको नेटवर्क/Wi-Fi विच्छेद गर्ने; सार्वजनिक कोषबाट फिरौती तिर्न पूर्ण अस्वीकार गर्दै सूचना प्रविधि विभाग/राष्ट्रिय साइबर सुरक्षा केन्द्र (NCSC) र नेपाल प्रहरी साइबर ब्युरोमा तुरुन्त जाहेरी गरी फरेन्सिक लग सुरक्षित राखिनुपर्दछ ।',
        ],
        [
          '२. स्वच्छ अफ–साइट ब्याकअप पुनर्स्थापना र वैकल्पिक सेवा',
          'अफ–लाइन/GIDC ब्याकअपमा भाइरस नभएको जाँची नयाँ सफा प्रणालीमा डेटा पुनर्स्थापना गर्ने, सबै पासवर्ड र VPN मा बहु–कारक प्रमाणीकरण (MFA) लागु गर्ने, अस्थायी रूपमा वैकल्पिक रसिदबाट अत्यावश्यक सेवा चलाउने र नागरिकलाई इमानदार सार्वजनिक सूचना दिइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'द्रुत नेटवर्क आइसोलेसन, साइबर ब्युरो–NCSC समन्वय र सुरक्षित ब्याकअप पुनर्स्थापनाले र्‍यानसमवेयर सङ्कट परास्त गर्दछ ।',
    },
    rubric: [
      ['Isolated network rapidly, refused ransom, and engaged DoIT/NCSC & Police Cyber Bureau.', 'नेटवर्क विच्छेद, फिरौती अस्वीकार र NCSC/साइबर ब्युरो समन्वय स्पष्ट गरिएको ।'],
      ['Restored from clean air-gapped/GIDC backups, enforced MFA, and maintained paper contingency.', 'सुरक्षित ब्याकअप पुनर्स्थापना, MFA र अस्थायी सेवा निरन्तरता समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4131',
    subject: 'Case Study: Environmental Enforcement',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'Environment Protection Act 2076 & Riverbed Mining Standards 2077',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Case Study: Illegal Midnight Riverbed Excavator Mining Threatening Bridge Foundations',
      question:
        'Villagers alert you at 10:00 PM that an unlicensed crusher syndicate is running heavy excavators right inside a prohibited 300-meter buffer of a concrete highway bridge—violating approved IEE depth limits and intimidating local ward guards. As CDO / Chief Municipal Officer, outline your joint enforcement.',
      introduction:
        'Unchecked nocturnal riverbed excavation scours bridge piers until entire highway lifelines collapse during monsoon floods.',
      sections: [
        [
          '1. Swift Joint Night-Raid & Heavy-Machinery Seizure',
          'Coordinate immediately with District Police / Armed Police Force (*APF*) plus DoR/municipal engineer on site to halt excavation cleanly before dawn, seize excavator keys/tippers under joint *Muchulka*, record exact GPS coordinates inside the prohibited 500-meter bridge buffer, and avoid letting drivers flee with vehicles.',
        ],
        [
          '2. Statutory Fines, Blacklisting & Systemic Structural Fixes',
          'Enforce statutory riverbed mining fines and environmental restoration damages under the Environment Protection Act 2076 and Municipal Extraction Rules; suspend crusher/contractor municipal registration; coordinate DoR bridge-pier scour inspection immediately; and deploy geo-fenced CCTV/GPS tracking on all licensed riverbed tippers thereafter.',
        ],
      ],
      conclusion:
        'Rapid night police-engineer seizure, Environment Act fines, and GPS geo-fenced crusher oversight protect bridges and river ecology.',
    },
    ne: {
      title: 'मामिला अध्ययन: पुलको ३०० मिटर नजिक रातारात अवैध नदी उत्खनन र एक्स्काभेटर परिचालन',
      question:
        'राति १० बजे स्थानीयले पक्की राजमार्ग पुलको ३०० मिटर नजिक क्रसर समूहले IEE मापदण्ड र गहिराइ सीमा मिचेर भारी एक्स्काभेटर चलाइरहेको सूचना दिन्छन् । प्रजिअ/प्रमुख प्रशासकीय अधिकृतका रूपमा संयुक्त कारबाही लेख्नुहोस् ।',
      introduction:
        'पुल र बस्तीनजिक राति गरिने अवैध गिट्टी–बालुवा उत्खननले बर्खामा पुलको जग भत्काएर ठुलो जनधन क्षति निम्त्याउँछ ।',
      sections: [
        [
          '१. तत्काल संयुक्त रात्रि छापा र मेसिनरी नियन्त्रण',
          'जिल्ला प्रहरी/सशस्त्र प्रहरी र प्राविधिक (इन्जिनियर) सहित तत्काल घटनास्थल पुगी उत्खनन रोक्ने, पुलबाट निषेधित दूरीभित्र रहेको GPS प्रमाण र फोटोसहितको मुचुल्का गरी एक्स्काभेटर र टिपर नियन्त्रणमा लिइनुपर्दछ ।',
        ],
        [
          '२. कडा जरिवाना, पुल जाँच र दीर्घकालीन निगरानी',
          'वातावरण संरक्षण ऐन २०७६ र नदीजन्य पदार्थ उत्खनन मापदण्डबमोजिम अधिकतम जरिवाना तथा वातावरणीय क्षतिपूर्ति असुल गर्ने, क्रसर/ठेक्का दर्ता निलम्बन गर्ने, सडक डिभिजनबाट पुलको जग जाँच गराउने र वैध खानीका टिपरमा GPS/CCTV निगरानी अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'संयुक्त रात्रि नियन्त्रण, वातावरण ऐनको दण्ड र GPS निगरानीले पुल र नदी पर्यावरण दुवै जोगाउँछ ।',
    },
    rubric: [
      ['Mobilized rapid Police/APF/engineer raid, seized machinery via Muchulka & GPS buffer proof.', 'प्रहरी–प्राविधिक संयुक्त कारबाही, मुचुल्का र GPS प्रमाणसहित मेसिन नियन्त्रण गरिएको ।'],
      ['Applied Environment Act 2076 restoration fines, bridge-pier inspection, and GPS tracking.', 'ऐन २०७६ दण्ड, पुल सुरक्षा जाँच र टिपर GPS निगरानी समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4132',
    subject: 'Case Study: Agricultural Procurement Failure',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'Seeds Act 2045, Consumer Protection Act 2075 & PPA Supplier Liability',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Case Study: Subsidized Hybrid Maize Seed Supplied Through Municipal Tender Fails to Germinate',
      question:
        'Two weeks after distributing 50%-subsidized hybrid maize seed procured via a lowest-bidder tender to 800 smallholder farmers, 85% of seeds fail to germinate—destroying the seasonal crop window while furious farmers dump empty sacks outside your municipal gate. As Agriculture/Administrative Officer, respond legally and compassionately.',
      introduction:
        'Substandard seed destroys an entire farming family’s annual income—making swift forensic lab proof, immediate re-sowing relief, and supplier recovery essential.',
      sections: [
        [
          '1. Urgent Scientific Verification & Emergency Re-Sowing Relief',
          'Meet farmers sympathetically immediately; collect sealed seed samples from unopened/farmer lots jointly with NARC/SQCC (Seed Quality Control Center) lab teams for official germination testing; and immediately deploy emergency municipal agricultural contingencies (*Krishi Aapat Kosh*) to airlift/rush short-duration certified replacement seeds within the narrow planting window so farmers do not lose the entire year.',
        ],
        [
          '2. Enforcing Supplier Liability, Blacklisting & Internal Quality Reform',
          'Once SQCC lab confirms sub-standard germination, forfeit the vendor’s Performance Security, recover full contract cost plus farmer crop-loss compensation under the Seeds Act 2045 / Consumer Protection Act 2075, blacklist the firm via PPMO, and reform tenders to mandate **pre-delivery SQCC lab certification** before *Jinsi Dakhila* forever.',
        ],
      ],
      conclusion:
        'Rapid replacement seeds, SQCC forensic claims against the supplier, and mandatory pre-delivery lab gating restore farmers’ livelihoods and trust.',
    },
    ne: {
      title: 'मामिला अध्ययन: पालिकाबाट अनुदानमा वितरित हाइब्रिड मकैको बीउ नउम्रिएपछि ८०० किसान आन्दोलित',
      question:
        'न्यूनतम बोलपत्रबाट खरिद गरी ८०० साना किसानलाई ५०% अनुदानमा बाँडिएको मकैको बीउ ८५% नउम्रिँदा सिजन बित्न लागेपछि किसान रित्तो बोरा लिएर पालिका गेटमा घेराउ गर्दछन् । कृषि/प्रशासन अधिकृतका रूपमा तत्कालिक र कानुनी कदम लेख्नुहोस् ।',
      introduction:
        'नक्कली वा कमसल बीउले किसानको वर्षभरिको गास खोस्ने हुनाले तत्काल वैकल्पिक बाली संरक्षण र आपूर्तिकर्ताउपर कडा क्षतिपूर्ति असुली आवश्यक हुन्छ ।',
      sections: [
        [
          '१. वैज्ञानिक प्रयोगशाला जाँच र आकस्मिक पुनः–बीउ वितरण',
          'किसानसँग तुरुन्त सहानुभूतिपूर्ण संवाद गरी नार्क/बीउ बिजन गुणस्तर नियन्त्रण केन्द्र (SQCC) मार्फत बाँकी नमुनाको परीक्षण पठाउने; साथै खेतीको याम नगुमोस् भनी पालिकाको आकस्मिक कृषि कोषबाट तत्काल छोटो अवधिको प्रमाणित वैकल्पिक बीउ वितरण गरिनुपर्दछ ।',
        ],
        [
          '२. आपूर्तिकर्ताबाट क्षतिपूर्ति असुली र पूर्व–प्रयोगशाला नियम',
          'SQCC बाट कमसल पुष्टि हुनासाथ आपूर्तिकर्ताको कार्यसम्पादन जमानत जफत गरी बीउ ऐन २०४५ र उपभोक्ता संरक्षण ऐन २०७५ अनुसार बीउ मूल्य र किसानको बाली क्षतिपूर्ति असुल तथा कालोसूची सिफारिस गर्ने र भविष्यमा प्रयोगशाला पास प्रतिवेदनविना जिन्सी दाखिला नगर्ने नियम लागु गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'तत्काल वैकल्पिक बीउ, आपूर्तिकर्ताबाट क्षतिपूर्ति असुली र अनिवार्य पूर्व–प्रयोगशाला परीक्षणले किसानको आजीविका र विश्वास जोगाउँछ ।',
    },
    rubric: [
      ['Sent SQCC/NARC samples and rushed short-cycle replacement seeds before planting window closed.', 'SQCC प्रयोगशाला जाँच र यामभित्रै आकस्मिक वैकल्पिक बीउ वितरण गरिएको ।'],
      ['Forfeited vendor security, claimed Seeds/Consumer Act compensation, and mandated pre-Dakhila lab tests.', 'जमानत जफत, क्षतिपूर्ति असुली/कालोसूची र दाखिलापूर्व प्रयोगशाला जाँच नियम समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4133',
    subject: 'Case Study: Ashadh 30 Treasury Integrity',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'Fiscal Procedures and Financial Accountability Act 2076 (Sec. 22–26) & DTCO Rules',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Case Study: Treasury Officer (DTCO) Confronted With Ashadh 30 Backdated Completion Invoices & Cheque Pressure',
      question:
        'At 4:00 PM on Ashadh 30, a line-agency Chief brings Rs 22 million in blacktop road invoices stamped "100% completed," urging you (District Treasury Controller / DTCO Chief) to push TSA/EFT payment before midnight freeze—yet heavy monsoon has poured nonstop all week and satellite/spot photos show gravel unpaved. Detail your statutory action.',
      introduction:
        'DTCO Treasury Officers stand as the final fiscal gatekeeper before Ashadh midnight TSA closure; paying fictitious Ashadh-30 bills seals irrecoverable cash losses.',
      sections: [
        [
          '1. Invoking Sec. 25 Physical-Verification & Payment Refusal',
          'Exercise statutory DTCO authority under FAA 2076: decline EFT release immediately on incomplete supporting proofs (missing lab asphalt density/bitumen extraction test, questionable Ashadh-30 monsoon completion date), conduct rapid spot-verification with an independent engineer if feasible, and freeze/lapse unverified TSA authority cleanly at fiscal close.',
        ],
        [
          '2. Preventing Future *Asare Bikash* & Reporting Suspected Fraud',
          'Refer the suspected fake completion claim (*Kagazi Bhuktani*) quietly to FCGO, OAG, and CIAA if forged measurement books (*Napi Kitab*) were attested; remind the Accounting Officer that genuine unpaid prior-year liabilities can still be settled transparently in the next budget cycle once work actually completes properly—never by fabricating Ashadh completion.',
        ],
      ],
      conclusion:
        'Courageous Ashadh-30 EFT withholding backed by FAA verification rules protects taxpayers from Nepal’s classic *Asare* ghost-billing trap.',
    },
    ne: {
      title: 'मामिला अध्ययन: असार ३० दिउँसो ४ बजे झुटो कालोपत्रे बिलको TSA/EFT भुक्तानी रोक्ने कोलेनिका (DTCO) अधिकृतको भूमिका',
      question:
        'असार ३० दिउँसो ४ बजे एक कार्यालय प्रमुखले अविरल वर्षाका कारण काम नभएको ग्राभेल सडकलाई ‘शतप्रतिशत कालोपत्रे सम्पन्न’ भनी रु. २ करोड २० लाखको बिल राति १२ बजेअघि नै TSA बाट भुक्तानी गरिदिन कोष तथा लेखा नियन्त्रक (DTCO) समक्ष दबाब दिन्छन् । तपाईंको कदम लेख्नुहोस् ।',
      introduction:
        'आर्थिक वर्षको अन्तिम रात गरिने कागजी कार्यसम्पन्न भुक्तानी (असारे विकास भ्रष्टाचार) रोक्न कोष तथा लेखा नियन्त्रक अन्तिम वैधानिक पहरेदार हुन् ।',
      sections: [
        [
          '१. वित्तीय उत्तरदायित्व ऐनबमोजिम EFT भुक्तानी अस्वीकार र आकस्मिक जाँच',
          'बिटुमिन/घनत्व प्रयोगशाला प्रतिवेदन र अविरल वर्षाबीच कालोपत्रे सम्भव नहुने शङ्काका आधारमा तत्काल TSA/EFT भुक्तानी रोक्का गरी सम्भव भएसम्म स्वतन्त्र प्राविधिकसहित आकस्मिक स्थलगत रुजु गर्ने र प्रमाणविना रकम निकासा नदिई असार मसान्तमा बजेट फ्रिज हुन दिनुपर्दछ ।',
        ],
        [
          '२. नक्कली नापी किताबको प्रतिवेदन र आगामी वर्षको वैध विकल्प',
          'झुटो नापी किताब प्रमाणित भएको देखिएमा महालेखा नियन्त्रक, महालेखापरीक्षक र अख्तियारमा गोप्य प्रतिवेदन पठाउने तथा वास्तविक काम पछि सम्पन्न भएमा आगामी वर्षको बजेटबाट दायित्व सरी भुक्तानी गर्न सकिने कानुनी बाटो स्पष्ट पारिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'असार ३० को दबाबमा EFT रोक्ने कोलेनिका अधिकृतको साहसले ‘कागजी असारे भुक्तानी’ जस्तो ठुलो भ्रष्टाचार रोक्दछ ।',
    },
    rubric: [
      ['Refused midnight TSA/EFT release citing missing lab proof and FAA verification power.', 'प्रयोगशाला/स्थलगत प्रमाण अभावमा असार ३० को TSA/EFT भुक्तानी अस्वीकार गरिएको ।'],
      ['Escalated fake measurement book to FCGO/CIAA and noted lawful next-FY liability settlement.', 'नक्कली नापी प्रतिवेदन FCGO/अख्तियार पठाउने र आगामी वर्ष दायित्व भुक्तानी विकल्प लेखिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4134',
    subject: 'Case Study: Ethical Mentoring & Harassment',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'RTI Act Sec. 29, Civil Service Conduct Rules & Anti-Harassment Act 2071',
    sourcePath: CSA_PDF,
    en: {
      title: 'Case Study: Mentoring a Threatened Probationer Who Uncovered Padding in Training Workshop Bills',
      question:
        'A newly appointed *Nayab Subba* under your supervision discovers Rs 450,000 in padded hotel seminar invoices (ghost attendees signed by the Senior Accountant) and gets cornered in the corridor by seniors warning "keep quiet or we’ll ruin your probation report." As Section Officer, how do you protect your junior and uphold integrity?',
      introduction:
        'How supervisors respond when a young probationer spots internal fraud defines whether a ministry breeds cynicism or ethical courage.',
      sections: [
        [
          '1. Immediate Protection & Unbiased Probation Shielding',
          'Stand visibly behind your junior staff: log the discovery cleanly under YOUR own Section-Officer authority so retaliation cannot target the probationer alone; remind seniors firmly that threatening whistleblowers breaches RTI Sec. 29 and Civil Service Conduct rules; and ensure fair, objective evaluation of the probationer shielded from retaliatory *KaSaMu* sabotage.',
        ],
        [
          '2. Quiet Audit Verification & Systemic Fix',
          'Cross-check hotel attendance registers, biometric hotel CCTV/POS bills, and participant mobile-OTP confirmations discreetly; disallow payment of unverified ghost lines before TSA disbursement (or order immediate recovery via *Tippani* to the Accounting Officer); and shift future training expenses onto direct participant EFT stipends rather than opaque hotel cash packages.',
        ],
      ],
      conclusion:
        'Shielding young truth-tellers under supervisor accountability and cutting off ghost-invoice payouts preserves both human integrity and Treasury funds.',
    },
    ne: {
      title: 'मामिला अध्ययन: तालिम बिल अनियमितता पत्ता लगाउने परीक्षणकालीन नायब सुब्बालाई धम्की र संरक्षण',
      question:
        'तपाईंको शाखामा कार्यरत एक नवनियुक्त परीक्षणकालीन नायब सुब्बाले होटल सेमिनारमा सहभागी नआएका व्यक्तिको नक्कली सही गरी रु. ४ लाख ५० हजार बिल बढाइएको पत्ता लगाउँछन्, तर वरिष्ठ लेखापालले ‘चुप नलागे परीक्षणकाल बिगारिदिने’ धम्की दिन्छन् । शाखा अधिकृतका रूपमा के गर्नुहुन्छ?',
      introduction:
        'नयाँ कर्मचारीले भ्रष्टाचार देख्दा सुपरिवेक्षकले संरक्षण नदिएमा सम्पूर्ण कर्मचारीतन्त्रमा जीवनभर अनियमितता सहेर बस्ने संस्कृति विकास हुन्छ ।',
      sections: [
        [
          '१. कनिष्ठ कर्मचारीको निर्भीक संरक्षण र निष्पक्ष मूल्याङ्कन',
          'तत्कालै उक्त फाइल जाँचको सम्पूर्ण संस्थागत स्वामित्व तपाईं (शाखा अधिकृत) ले लिई कनिष्ठ कर्मचारीलाई एक्लो निशानामा पर्न नदिने; धम्की दिनेलाई सूचनाको हक दफा २९ र आचरण नियम स्मरण गराउँदै परीक्षणकाल मूल्याङ्कनमा कुनै प्रतिशोध हुन नदिने सुरक्षा दिइनुपर्दछ ।',
        ],
        [
          '२. गोप्य प्रमाण रुजु, भुक्तानी रोक्का र प्रणाली सुधार',
          'होटलको वास्तविक बिल, सहभागीको हस्ताक्षर/सम्पर्क पुष्टि गरी नक्कली अंशको भुक्तानी तुरुन्त रोक्ने (वा भइसकेको भए असुलीका लागि लेखाउत्तरदायी अधिकृतमा टिप्पणी पेस गर्ने) तथा भविष्यमा तालिम भत्ता नगद होटल प्याकेजको सट्टा सहभागीको खातामा सोझै EFT पठाउने सुधार लागु गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सुपरिवेक्षकको संरक्षण र नक्कली सेमिनार बिल रोक्काले युवा कर्मचारीमा सदाचारको विश्वास र कोषको सुरक्षा दुवै कायम राख्दछ ।',
    },
    rubric: [
      ['Shielded probationer via Section-Officer ownership, RTI Sec. 29 defense, and unbiased rating.', 'शाखा अधिकृतले स्वामित्व लिई दफा २९ संरक्षण र निष्पक्ष परीक्षणकाल मूल्याङ्कन गरेको ।'],
      ['Verified ghost-attendee invoices, halted payout/recovered, and shifted to direct EFT stipends.', 'नक्कली बिल रोक्का/असुली र सहभागीको खातामा सोझै EFT सुधार समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4135',
    subject: 'Case Study: Multi-District Flood Rescue',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'Constitution Art. 232, DRRM Act 2074 & Three-Tier Federal Disaster Coordination',
    sourcePath: CONST_PDF,
    en: {
      title: 'Case Study: Flash Flood Cuts Across Three Adjacent Districts & Two Provinces With Fragmented Rescue',
      question:
        'An overnight GLOF/cloudburst floods a river valley spanning two districts in Gandaki and one downstream district in Lumbini—washing out bridges, inundating 18 villages, and trapping tourists while provincial, municipal, and federal rescue agencies issue conflicting evacuation orders. As Federal/Provincial Crisis Coordinator, align the response.',
      introduction:
        'Floodwaters ignore municipal and provincial borders; constitutional cooperation (*Sahakarya, Sah-astitwa, Samanwaya*) must activate instantaneously under unified incident command.',
      sections: [
        [
          '1. Activating Unified Multi-Tier Incident Command System (ICS)',
          'Do not debate jurisdiction while waters rise: immediately invoke NDRRMA / Provincial EOC unified **Incident Command System (ICS)** linking all three CDOs, three municipal Mayors, Nepali Army/APF/Police air-boat teams, and DHM upstream early-warning sirens onto one shared tactical radio/frequency channel.',
        ],
        [
          '2. Upstream-to-Downstream Coordination & Transparent Evacuation',
          'Broadcast unified downstream flood-arrival warnings 2 hours ahead via cellular SMS/sirens across Lumbini riverside wards; divide search sectors clearly (helicopters for stranded valley pockets/tourists, inflatable rafts along downstream meanders) avoiding double sorties; pool mutual municipal food/medical warehouses; and establish one joint Missing-Persons & Family Reunification portal.',
        ],
      ],
      conclusion:
        'Shared Incident Command across provincial boundaries and upstream-to-downstream SMS early warnings turn fragmented rescue into coordinated life-saving action.',
    },
    ne: {
      title: 'मामिला अध्ययन: दुई प्रदेश र तीन जिल्ला छुने आकस्मिक बाढीमा तीन–तहको विपद् उद्धार समन्वय',
      question:
        'हिमताल फुटेर आएको आकस्मिक बाढीले गण्डकी प्रदेशका दुई र लुम्बिनी प्रदेशको एक तल्लो जिल्लाका १८ बस्ती डुबाउँदा तीन तहका सरकारबाट फरक–फरक र बाझिने उद्धार आदेश आइरहेका छन् । सङ्घीय/प्रादेशिक विपद् समन्वयकर्ताका रूपमा एकीकृत उद्धार प्रणाली कसरी चलाउनुहुन्छ?',
      introduction:
        'बाढीले प्रदेश र पालिकाको सिमाना चिन्दैन; संविधानको धारा २३२ (सहकार्य, समन्वय र सहअस्तित्व) र एकीकृत कमान्ड प्रणाली नै विपद् उद्धारको मेरुदण्ड हो ।',
      sections: [
        [
          '१. एकीकृत घटना कमान्ड प्रणाली (ICS) को तत्काल सक्रियता',
          'क्षेत्राधिकारको विवाद नगरी NDRRMA र प्रदेश EOC को संयोजनमा तीनवटै जिल्लाका प्रजिअ, पालिका प्रमुख तथा सेना–सशस्त्र–नेपाल प्रहरीको हवाई तथा जल–उद्धार टोलीलाई एउटै साझा सञ्चार च्यानल र एकीकृत कमान्ड (ICS) मा आबद्ध गरिनुपर्दछ ।',
        ],
        [
          '२. माथिल्लो–तल्लो तटीय पूर्वसूचना र साझा स्रोत परिचालन',
          'जल तथा मौसम विज्ञान विभागको डेटाबाट लुम्बिनीका तल्लो तटीय बस्तीमा २ घण्टाअगावै SMS/साइरन पूर्वसूचना पठाउने; हेलिकप्टर र र्‍याफ्टिङ क्षेत्र दोहोरो नपर्ने गरी बाँड्ने; पालिकाबीच खाद्यान्न–औषधि भण्डार साझा गर्ने र एकीकृत ‘हराएका व्यक्ति तथा परिवार पुनर्मिलन’ डेस्क सञ्चालन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'एकीकृत घटना कमान्ड, तल्लो तटीय SMS पूर्वसूचना र साझा भण्डार परिचालनले अन्तर–प्रादेशिक विपद्मा जीवन रक्षा सुनिश्चित गर्दछ ।',
    },
    rubric: [
      ['Activated unified multi-tier Incident Command System (ICS) across all 3 CDOs/Mayors/forces.', 'तीन जिल्ला र सेना–प्रहरी समेट्ने एकीकृत घटना कमान्ड प्रणाली (ICS) सक्रिय गरिएको ।'],
      ['Used upstream-to-downstream SMS early warning, deconflicted air/raft sectors, and shared relief.', 'तल्लो तटीय SMS पूर्वसूचना, दोहोरो नपर्ने उद्धार क्षेत्र र साझा राहत समेटिएको ।'],
    ],
  }),
];
