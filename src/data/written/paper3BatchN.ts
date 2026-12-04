import { p3Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const SO_PDF = '/materials/psc-section-officer-syllabus.pdf';
const NS_PDF = '/materials/psc-nayab-subba-syllabus.pdf';
const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';
const FIN_PDF = '/materials/public-procurement-fiscal-act.pdf';
const LGOA_PDF = '/materials/local-government-operation-act-2074.pdf';
const GG_PDF = '/materials/good-governance-act-2064.pdf';
const GEO_PDF = '/materials/nepal-parichaya-geography.pdf';
const ETA_PDF =
  'https://giwmscdnone.gov.np/media/pdf_upload/15.%20%E0%A4%B5%E0%A4%BF%E0%A4%A6%E0%A5%8D%E0%A4%AF%E0%A5%81%E0%A4%A4%E0%A5%80%E0%A4%AF%20(%E0%A4%87%E0%A4%B2%E0%A5%87%E0%A4%95%E0%A5%8D%E0%A4%9F%E0%A5%8D%E0%A4%B0%E0%A5%8B%E0%A4%A8%E0%A4%BF%E0%A4%95)%20%E0%A4%95%E0%A4%BE%E0%A4%B0%E0%A5%8B%E0%A4%AC%E0%A4%BE%E0%A4%B0%20%E0%A4%90%E0%A4%A8%2C%20%E0%A5%A8%E0%A5%A6%E0%A5%AC%E0%A5%A9_jkxllj0.pdf';

export const PAPER_3_BATCH_N_QUESTIONS: WrittenQuestion[] = [
  p3Q({
    id: 'PSC-WR-3416',
    subject: 'Digital Public Infrastructure',
    marks: 10,
    sourceTitle: 'National AI Concept Paper & Open-Source GovTech Commons',
    sourcePath: ETA_PDF,
    en: {
      title: 'Sovereign AI Compute & Open-Source GovTech Commons for Nepal’s Public Sector',
      question:
        'As Nepali ministries rush to buy proprietary vendor software and foreign cloud APIs, public registries stay locked inside incompatible vendor silos. How can shared Sovereign AI Compute and Open-Source Digital Public Goods (DPGs) lower costs and protect digital sovereignty?',
      introduction:
        'Reinventing isolated proprietary IT portals across 753 *Palikas* wastes public budgets while surrendering sensitive national data governance to opaque vendors.',
      sections: [
        [
          '1. Risks of Proprietary GovTech Lock-In',
          '**Vendor Capture & Fragmentation**: Agencies pay recurring foreign license rents for closed portals that cannot exchange APIs across ministries or provinces.',
          '**Data Residency Blind Spots**: Uploading citizens’ land, health, and legal records straight to external commercial AI models compromises national privacy and sovereignty.',
        ],
        [
          '2. Sovereign Compute & Open DPG Strategy',
          'Establish a hydro-powered **National Academic & GovTech GPU Compute Cluster** (at GIDC/universities) available to Nepali researchers, startups, and public agencies.',
          'Adopt a **Public Money, Public Code** rule requiring newly procured civic software (*e-Sifarish*, hospital EHR, municipal taxes) to use open APIs and reusable **Open-Source Digital Public Goods (DPGs)**.',
          'Curate open **Nepali Sovereign Law, Agriculture & Health Benchmark Datasets** for secure domestic AI fine-tuning.',
        ],
      ],
      conclusion:
        'Pooling clean hydro-powered GPU infrastructure with "Public Money, Public Code" open standards keeps Nepal’s digital state sovereign, interoperable, and affordable.',
    },
    ne: {
      title: 'सार्वभौम एआई कम्प्युट (Sovereign AI) र खुला–स्रोत डिजिटल सार्वजनिक पूर्वाधार (DPGs)',
      question:
        'सरकारी निकायहरूले महँगो विदेशी र निजी ‘प्रोप्राइटरी’ सफ्टवेयर किन्दा डेटा समन्वय नहुने र विदेशी निर्भरता बढ्ने जोखिम छ । साझा सार्वभौम एआई कम्प्युट र खुला–स्रोत गभटेक नीतिले लागत र डिजिटल सुरक्षा कसरी बलियो बनाउँछ ?',
      introduction:
        '७५३ पालिका र मन्त्रालयमा अलग–अलग बन्द सफ्टवेयर किन्ने प्रवृतिले करदाताको रकम खेर फाल्नुका साथै राष्ट्रिय डेटाको नियन्त्रण कमजोर पारेको छ ।',
      sections: [
        [
          '१. निजी भेन्डर लक्–इनको खतरा',
          '**डेटा एकाधिकार र दोहोरो खर्च**: बन्द सफ्टवेयरमा एकपटक छिरेपछि एपीआई (API) नखुल्ने र हरेक वर्ष महँगो लाइसेन्स शुल्क तिर्नुपर्ने बाध्यता रहन्छ ।',
          '**संवेदनशील डेटा सुरक्षा**: नागरिकका स्वास्थ्य, जग्गा र न्यायिक विवरण सिधै बाह्य व्यावसायिक एआईमा पठाउँदा गोपनीयता र सार्वभौमसत्ता जोखिममा पर्छ ।',
        ],
        [
          '२. सार्वभौम कम्प्युट र खुला गभटेक रणनीति',
          'सस्तो जलविद्युत्‌मा आधारित **राष्ट्रिय शैक्षिक तथा सरकारी GPU कम्प्युट क्लस्टर** निर्माण गरी स्वदेशी स्टार्टअप र अनुसन्धानकर्तालाई पहुँच दिनुपर्छ ।',
          'सरकारी बजेटमा बन्ने सबै सफ्टवेयर खुला एपीआई र पुनःप्रयोगयोग्य हुने **‘सार्वजनिक पैसा, सार्वजनिक कोड’ (Public Money, Public Code)** नीति लागू गर्नुपर्छ ।',
          'कानुन, कृषि र स्वास्थ्यका लागि सुरक्षित **नेपाली खुला डेटासेट** तयार गरी स्वदेशी एआई विकास गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'जलविद्युत्–संचालित साझा कम्प्युट र खुला–स्रोत डिजिटल सार्वजनिक पूर्वाधारले नेपालको डिजिटल राज्यलाई सुरक्षित र स्वावलम्बी बनाउँछ ।',
    },
    rubric: [
      ['Critiques vendor lock-in silos and external commercial AI privacy leakage', 'भेन्डर लक्–इन र बाह्य एआईमा नागरिक डेटा बाहिरिने जोखिम देखाएको'],
      ['Advocates hydro GPU cluster + Public Money Public Code open DPGs', 'जलविद्युत् GPU क्लस्टर र ‘सार्वजनिक पैसा, सार्वजनिक कोड’ नीति सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3417',
    subject: 'Inclusive AI Interfaces',
    marks: 5,
    sourceTitle: 'Multilingual Speech Technology & Digital Inclusion',
    sourcePath: CONST_PDF,
    en: {
      title: 'Vernacular Voice-AI Interfaces in Nepali, Maithili & Tamang for Low-Literacy Citizens',
      question:
        'Typing Romanized forms on complex English web portals locks out millions of elderly citizens and rural farmers. How can vernacular Voice-AI chatbots make public services and farm advisories genuinely accessible?',
      introduction:
        'True digital inclusion means adapting interfaces to how citizens actually speak—rather than demanding rural grandmothers master complex dropdown menus.',
      sections: [
        [
          '1. The Literacy & Keyboard Wall',
          '**Form-Filling Exclusion**: Even with 4G coverage, rural mothers and smallholders rely on expensive middlemen (*Lekhandas*) outside offices simply to navigate text-heavy portals.',
        ],
        [
          '2. Speech-First Public Interfaces',
          'Train open **Automatic Speech Recognition (ASR) & Text-to-Speech** models across **Nepali, Maithili, Bhojpuri, Tharu, Tamang, Newari, and Limbu**.',
          'Embed toll-free **Voice-AI Interactive Helplines** enabling farmers to ask voice queries on crop blight, *Nagarik App* certificates, or pension status without reading complex screens.',
        ],
      ],
      conclusion:
        'Multilingual speech interfaces dismantle literacy barriers and free rural citizens from digital form brokers.',
    },
    ne: {
      title: 'नेपाली, मैथिली र तामाङ भाषामा भ्वाइस–एआई (Voice-AI): न्यून साक्षर नागरिकका लागि डिजिटल पहुँच',
      question:
        'अङ्ग्रेजी वा जटिल लेखाइमा आधारित सरकारी वेब पोर्टल प्रयोग गर्न नसक्दा ग्रामीण किसान र ज्येष्ठ नागरिक लेखापढी बिचौलियामा भर पर्न बाध्य छन् । बहुभाषिक भ्वाइस–एआईले कसरी सेवा सरल बनाउँछ ?',
      introduction:
        'सच्चा डिजिटल समावेशीकरण भनेको नागरिकलाई जटिल टाइपिङ सिकाउनु होइन, प्रविधिलाई नै नागरिकको मातृभाषा र बोलीचाली अनुकूल बनाउनु हो ।',
      sections: [
        [
          '१. साक्षरता र टाइपिङको पर्खाल',
          '**फाराम बिचौलिया निर्भरता**: फोरजी इन्टरनेट पुगे पनि फाराम भर्न नजान्दा किसानले सानो सिफारिस र भत्ता विवरण बुझ्न अतिरिक्त शुल्क तिर्नुपर्छ ।',
        ],
        [
          '२. बोली–आधारित बहुभाषिक एआई समाधान',
          '**नेपाली, मैथिली, भोजपुरी, थारू, तामाङ, नेवारी र लिम्बू** भाषामा खुला बोली पहिचान (ASR) र भ्वाइस संश्लेषण मोडेल विकास गर्नुपर्छ ।',
          'टोल–फ्री फोनमार्फत **भ्वाइस–एआई सहायता सेवा** जोडी किसानले बोलेरै बाली रोग, नागरिक एप वा सामाजिक सुरक्षा जानकारी पाउने बनाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'स्थानीय भाषाका भ्वाइस–एआई इन्टरफेसले लेखपढ नजानेका नागरिकलाई समेत डिजिटल राज्यको प्रत्यक्ष सेवाग्राही बनाउँछ ।',
    },
    rubric: [
      ['Links text-heavy English forms to reliance on middlemen Lekhandas', 'लेखाइयुक्त पोर्टलले लेखापढी बिचौलियामा निर्भरता बढाएको औँल्याएको'],
      ['Proposes ASR/TTS across Nepali/Maithili/Tamang via toll-free voice lines', 'मातृभाषा ASR र टोल–फ्री भ्वाइस–एआई सेवा सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3418',
    subject: 'Precision Agri-Tech',
    marks: 5,
    sourceTitle: 'Smart Agriculture Pilot & Hyper-Local Agro-Met Advisories',
    sourcePath: GEO_PDF,
    en: {
      title: 'Agri-IoT Soil Sensors & Hyper-Local Microclimate Weather Advisories in Mountain Valleys',
      question:
        'Nepal’s dramatic elevation shifts cause rainfall and frost to vary wildly within 5 km, making broad national weather forecasts useless for farmers. How can IoT field sensors and microclimate advisories boost yields?',
      introduction:
        'When a farmer receives district-level forecasts tuned to the valley floor while farming 1,000 meters higher on the ridge, planting and spraying decisions misfire.',
      sections: [
        [
          '1. Microclimate Forecast Blind Spots',
          '**Elevation Variance**: Missing localized humidity, frost, and soil-moisture data leads to wasted urea top-dressing before downpours and late blight outbreaks in tomatoes.',
        ],
        [
          '2. Cooperative IoT & Push Advisories',
          'Deploy affordable **LoRaWAN Cooperative Weather & Soil-Moisture Nodes** inside high-value vegetable, tea, and apple pockets.',
          'Combine sensor streams with satellite imagery to push **Weekly Actionable SMS/Voice Advisories** ("Hold fungicide today; rain due in 6 hrs") directly to pocket-zone growers.',
        ],
      ],
      conclusion:
        'Pocket-level IoT moisture nodes transform generic meteorology into precise farm savings on water, spray, and fertilizer.',
    },
    ne: {
      title: 'पहाडी उपत्यकामा कृषि IoT माटो सेन्सर र सूक्ष्म–हावापानी मौसम सल्लाह',
      question:
        '५ किलोमिटरको दूरीमै उचाइअनुसार वर्षा र तुषारो फरक पर्ने पहाडी भूगोलमा सामान्य राष्ट्रिय मौसम अनुमान किसानलाई उपयोगी हुँदैन । कृषि IoT सेन्सर र स्थानीय सल्लाह प्रणालीले कसरी उत्पादन बढाउँछ ?',
      introduction:
        'बालीमा मल छर्ने वा औषधि हाल्ने सही समय पत्ता लगाउन खेतको वास्तविक चिस्यान र सूक्ष्म–हावापानीको तथ्याङ्क निर्णायक हुन्छ ।',
      sections: [
        [
          '१. सामान्य मौसम पूर्वानुमानको सीमा',
          '**उचाइको भिन्नता**: बेँसी र लेकको तापक्रम तथा आर्द्रता फरक हुँदा सामान्य सूचनाका आधारमा हालिएको मल वर्षात्ले बगाउने वा डढुवा रोग लाग्ने गर्छ ।',
        ],
        [
          '२. सहकारी IoT र लक्षित सल्लाह प्रणाली',
          'तरकारी, चिया र स्याउ पकेट क्षेत्रका सहकारीमा सस्तो **LoRaWAN माटो चिस्यान र सूक्ष्म मौसम सेन्सर** जडान गर्नुपर्छ ।',
          'सेन्सर र स्याटेलाइट डेटा जोडेर किसानलाई **‘आज विषादी नछर्नुहोस्, ६ घण्टामा पानी पर्छ’** जस्ता साप्ताहिक एसएमएस/भ्वाइस सल्लाह पठाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'पकेटस्तरीय IoT सेन्सरमा आधारित सूक्ष्म मौसम सल्लाहले मल–विषादीको खर्च घटाउँदै बाली क्षति कम गर्छ ।',
    },
    rubric: [
      ['Explains 5km elevation variance ruining broad valley-floor forecasts', '५ किमीमै बदलिने सूक्ष्म मौसमले सामान्य पूर्वानुमान असफल हुने देखाएको'],
      ['Proposes cooperative LoRaWAN moisture nodes pushing actionable SMS advisories', 'सहकारी LoRaWAN सेन्सर र व्यावहारिक एसएमएस सल्लाह सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3419',
    subject: 'Future Cybersecurity',
    marks: 5,
    sourceTitle: 'NRB Cyber Resilience & Post-Quantum Cryptography Roadmap',
    sourcePath: ETA_PDF,
    en: {
      title: 'Post-Quantum Cryptography (PQC) Readiness for Nepali Banking & Government PKIs',
      question:
        'As global adversaries already run "Harvest Now, Decrypt Later" attacks against encrypted traffic before fault-tolerant quantum computers mature, why must Nepal’s banks and Digital Signature CAs start PQC migration early?',
      introduction:
        'Long-lived sovereign secrets, medical files, and national PKI root keys protected solely by legacy RSA-2048 face retroactive exposure within the coming decade.',
      sections: [
        [
          '1. The "Harvest Now, Decrypt Later" Threat',
          '**Long Shelf-Life Secrets**: Encrypted diplomatic cables, banking core archives, and National ID databases intercepted today can be stored cheaply and cracked once quantum Shor’s algorithm scales.',
        ],
        [
          '2. Phased Crypto-Agility Roadmap',
          'Audit all banking and e-governance **Public Key Infrastructure (PKI)** certificates and TLS gateways under NRB and DoIT oversight to inventory legacy RSA/ECC dependencies.',
          'Enforce **Crypto-Agile Hybrid Encryption** supporting NIST-standardized **ML-KEM / ML-DSA Post-Quantum Algorithms** inside all new core-banking and sovereign cloud contracts.',
        ],
      ],
      conclusion:
        'Building cryptographic agility and hybrid NIST post-quantum upgrades today prevents retroactive decryption of Nepal’s sensitive archives tomorrow.',
    },
    ne: {
      title: 'नेपाली बैंकिङ र सरकारी डिजिटल हस्ताक्षरमा क्वान्टम–सुरक्षित क्रिप्टोग्राफी (PQC) तयारी',
      question:
        'भविष्यको क्वान्टम कम्प्युटरले आजको इन्क्रिप्सन तोड्न सक्ने जोखिमलाई ध्यानमा राख्दै ‘अहिले संकलन गर, पछि डिक्रिप्ट गर’ (Harvest Now, Decrypt Later) हमलाबाट नेपाली बैंक र सरकारी प्रणाली जोगाउन PQC तयारी किन जरुरी छ ?',
      introduction:
        'अहिले प्रचलित RSA र ECC इन्क्रिप्सन क्वान्टम एल्गोरिदमसामु कमजोर हुने भएकाले दीर्घकालीन गोप्य र वित्तीय डेटा अहिल्यै जोखिममा पर्न थालेको छ ।',
      sections: [
        [
          '१. दीर्घकालीन गोपनीयताको खतरा',
          '**अहिले चोरी, पछि डिक्रिप्ट**: आज इन्टरनेटबाट चोरिएका बैंक अभिलेख, कूटनीतिक र राष्ट्रिय परिचयपत्रका डेटा भविष्यमा क्वान्टम मेसिनले सहजै खोल्न सक्छन् ।',
        ],
        [
          '२. चरणबद्ध PQC रूपान्तरण मार्गचित्र',
          'राष्ट्र बैंक र सूचना प्रविधि विभागले सबै सरकारी PKI र बैंकिङ गेटवेमा पुराना क्रिप्टोग्राफिक निर्भरताको अडिट (Inventory) गर्नुपर्छ ।',
          'नयाँ कोर–बैंकिङ र क्लाउड खरिदमा **NIST मान्यताप्राप्त पोस्ट–क्वान्टम (ML-KEM/ML-DSA) हाइब्रिड क्रिप्टो–एजिलिटी** अनिवार्य गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'अहिले नै हाइब्रिड पोस्ट–क्वान्टम क्रिप्टोग्राफी र क्रिप्टो–एजिलिटी अपनाउँदा नेपालका संवेदनशील अभिलेख भविष्यको प्रविधिबाट सुरक्षित रहन्छन् ।',
    },
    rubric: [
      ['Explains Harvest-Now-Decrypt-Later threat to RSA/ECC archives', '‘अहिले संकलन, पछि डिक्रिप्ट’ र RSA/ECC को जोखिम स्पष्ट पारेको'],
      ['Proposes PKI crypto inventory + hybrid NIST ML-KEM/ML-DSA procurement rules', 'PKI क्रिप्टो अडिट र हाइब्रिड NIST PQC खरिद मापदण्ड सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3420',
    subject: 'Digital Health Tech',
    marks: 5,
    sourceTitle: 'National Telemedicine Guidelines & AI TB Triage',
    sourcePath: SO_PDF,
    en: {
      title: 'District Hospital Tele-Medicine & AI Chest X-Ray TB Screening Across Remote Hills',
      question:
        'Radiologists and specialist physicians are concentrated almost entirely inside major cities while mountain district hospitals leave digital X-ray machines idle or miss early Tuberculosis (TB). How can Tele-Medicine + AI triage bridge this gap?',
      introduction:
        'Portable battery-operated digital X-rays paired with offline-capable Computer-Aided Detection (CAD) AI detect TB cavities inside 60 seconds without waiting weeks for city radiologists.',
      sections: [
        [
          '1. Rural Specialist Bottlenecks',
          '**Idle Hardware & Missed TB**: Many rural hospitals own X-ray units yet send patients home unscreened because zero radiologist exists on payroll to read films.',
        ],
        [
          '2. Hub-Spoke Tele-Diagnostics',
          'Deploy **WHO-Approved AI CAD Chest X-Ray Screening Software** on portable units in high-TB Tarai and remote hill camps to flag high-probability cases immediately for confirmatory GeneXpert sputum testing.',
          'Institutionalize **Reimbursable Specialist Tele-Consultations** under Nepal’s Health Insurance Board linking rural paramedics live with provincial cardiologists and dermatologists.',
        ],
      ],
      conclusion:
        'Pairing AI X-ray screening with insured provincial tele-consultations brings specialist diagnostics into every remote Nepali valley.',
    },
    ne: {
      title: 'जिल्ला अस्पतालमा टेलि–मेडिसिन र एआई एक्स–रे क्षयरोग (TB) स्क्रिनिङ सञ्जाल',
      question:
        'रेडियोलोजिस्ट र विशेषज्ञ चिकित्सक सहरकेन्द्रित हुँदा ग्रामीण अस्पतालका एक्स–रे मेसिन थन्किएका छन् भने क्षयरोग पहिचान ढिलो हुने गरेको छ । टेलि–मेडिसिन र एआई स्क्रिनिङले यो खाडल कसरी पुर्छ ?',
      introduction:
        'पोर्टेबल डिजिटल एक्स–रेमा एआई सफ्टवेयर जोड्दा विशेषज्ञ नभएको दुर्गम गाउँमै ६० सेकेन्डभित्र क्षयरोगको शङ्कास्पद सङ्क्रमण पत्ता लगाउन सकिन्छ ।',
      sections: [
        [
          '१. ग्रामीण विशेषज्ञ अभाव',
          '**थन्किएका उपकरण**: मेसिन भए पनि एक्स–रे रिपोर्ट पढ्ने रेडियोलोजिस्ट नहुँदा बिरामी सामान्य निमोनिया र क्षयरोग जाँच्न सहर रेफर हुन बाध्य छन् ।',
        ],
        [
          '२. हब–स्पोक टेलि–डायग्नोस्टिक्स उपाय',
          'दुर्गम र उच्च क्षयरोग जोखिम क्षेत्रमा **विश्व स्वास्थ्य संगठन मान्यताप्राप्त एआई एक्स–रे (CAD) प्रविधि** जडान गरी तुरुन्त जीनएक्सपर्ट खकार जाँचमा जोड्नुपर्छ ।',
          'स्वास्थ्य बीमा बोर्डले **विशेषज्ञ टेलि–परामर्श सेवा शुल्क** लाई बीमा कभरेजमा समेटी जिल्ला स्वास्थ्यकर्मीलाई प्रादेशिक विशेषज्ञसँग जोड्नुपर्छ ।',
        ],
      ],
      conclusion:
        'एआई एक्स–रे स्क्रिनिङ र बीमा–समर्थित टेलि–मेडिसिनले दुर्गमका बिरामीलाई घरदैलोमै विशेषज्ञ रोग पहिचान सेवा उपलब्ध गराउँछ ।',
    },
    rubric: [
      ['Notes idle rural X-ray units lacking radiologists and delayed TB diagnosis', 'रेडियोलोजिस्ट अभावले एक्स–रे थन्किने र क्षयरोग ढिलो हुने समस्या देखाएको'],
      ['Proposes WHO-approved AI CAD screening + insurance-backed tele-consults', 'एआई एक्स–रे स्क्रिनिङ र बीमा–सम्बद्ध टेलि–परामर्श सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3421',
    subject: 'Trust & Digital Verification',
    marks: 5,
    sourceTitle: 'Verifiable Digital Credentials & Academic Fraud Prevention',
    sourcePath: ETA_PDF,
    en: {
      title: 'W3C Verifiable Digital Diplomas & Ending Fake Academic/License Certificate Scams',
      question:
        'High-profile scandals over forged medical, engineering, and foreign-employment degrees expose Nepal’s dependence on easily photoshopped paper certificates and slow manual verification. Explain how cryptographically signed Verifiable Credentials solve this.',
      introduction:
        'Manually mailing paper verification letters across university registrar rooms wastes months for honest graduates while letting forged degrees slip through.',
      sections: [
        [
          '1. Vulnerability of Paper Seals & Static PDFs',
          '**Slow & Forgeable**: Rubber stamps and basic PDF scans are trivially doctored, while embassies and PSC offices face huge backlogs verifying transcripts manually.',
        ],
        [
          '2. Cryptographic Verifiable Credentials',
          'Mandate universities, NEB, CTEVT, and professional councils (NMC/NEC) issue **W3C Tamper-Proof Digitally Signed Credentials** directly into graduates’ *Nagarik App* wallets.',
          'Any employer, embassy, or bank verifies authenticity in **2 Seconds via Offline QR Scan** against the issuer’s public cryptographic key without revealing unrelated personal grades.',
        ],
      ],
      conclusion:
        'QR-verifiable cryptographic degrees eliminate document-forgery rings while cutting weeks off visa, licensing, and hiring checks.',
    },
    ne: {
      title: 'डिजिटल प्रमाणित शैक्षिक अभिलेख (Verifiable Credentials): नक्कली प्रमाणपत्र ठगीको अन्त्य',
      question:
        'नक्कली मेडिकल, इन्जिनियरिङ र शैक्षिक प्रमाणपत्रका काण्डहरूले कागजी र स्ट्याम्प प्रणालीको कमजोरी उजागर गरेका छन् । क्रिप्टोग्राफिक डिजिटल प्रमाणपत्र (W3C VC) ले यो ठगी कसरी अन्त्य गर्छ ?',
      introduction:
        'कागजी ट्रान्सक्रिप्ट प्रमाणीकरणका लागि महिनौँ रजिस्ट्रार कार्यालय धाउनुपर्ने झन्झट एकातिर छ भने स्क्यान र छाप किर्ते गर्ने गिरोह अर्कोतिर सक्रिय छ ।',
      sections: [
        [
          '१. कागजी छाप र पीडीएफको असुरक्षा',
          '**सजिलो किर्ते र ढिलासुस्ती**: साधारण स्ट्याम्प र पीडीएफ सहजै फोटोसप हुने र विदेशी दूतावास तथा लोक सेवालाई जाँच गर्न हप्तौँ लाग्ने गर्छ ।',
        ],
        [
          '२. क्रिप्टोग्राफिक प्रमाणीकरण समाधान',
          'विश्वविद्यालय, NEB, CTEVT र काउन्सिलहरूले **W3C मापदण्डको डिजिटल हस्ताक्षरित प्रमाणपत्र** सिधै विद्यार्थीको नागरिक एप वालेटमा जारी गर्नुपर्छ ।',
          'रोजगारदाता वा दूतावासले **२ सेकेन्डमै क्यूआर कोड स्क्यान** गरी जारीकर्ताको पब्लिक–की मार्फत सक्कली/नक्कली तुरुन्त प्रमाणित गर्न सक्छन् ।',
        ],
      ],
      conclusion:
        'डिजिटल हस्ताक्षरित क्यूआर शैक्षिक अभिलेखले नक्कली सर्टिफिकेट गिरोह समाप्त पार्दै भर्ना र भिसा प्रक्रियालाई सेकेन्डमै सहज बनाउँछ ।',
    },
    rubric: [
      ['Critiques slow manual registrar stamps vulnerable to PDF forgery', 'कागजी छाप र पीडीएफ किर्ते तथा ढिलासुस्तीको कमजोरी देखाएको'],
      ['Explains W3C cryptographic QR credentials inside Nagarik App verified in seconds', 'नागरिक एपमा W3C क्रिप्टोग्राफिक क्यूआर प्रमाणपत्र प्रणाली स्पष्ट पारेको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3422',
    subject: 'Decentralized Smart Energy',
    marks: 5,
    sourceTitle: 'Rural Micro-Grid Smart Inverters & P2P Energy Sharing',
    sourcePath: NS_PDF,
    en: {
      title: 'Smart Inverters & Peer-to-Peer Solar Micro-Grids in Off-Grid Himalayan Settlements',
      question:
        'In remote upper-Dolpa or Manaslu clusters far from national transmission towers, individual solar home kits waste excess midday electricity while neighbors run out. Explain how smart-inverter micro-grids enable peer-to-peer sharing.',
      introduction:
        'Linking standalone household solar panels through smart DC/AC micro-grids turns isolated roof kits into resilient village power cooperatives.',
      sections: [
        [
          '1. Inefficiency of Siloed Solar Home Systems',
          '**Unusable Surplus**: A clinic or closed household’s battery fills by 11 AM and spills clean sunshine while a nearby grain mill lacks torque to start.',
        ],
        [
          '2. Smart-Inverter Peer-to-Peer Sharing',
          'Deploy **Bidirectional Smart Micro-Grid Inverters** allowing village households and lodges to trade surplus kilowatt-hours peer-to-peer through simple prepaid smart meters.',
          'Pool shared lithium/flow community batteries to run productive village carpentry saws, oil expellers, and vaccine refrigerators.',
        ],
      ],
      conclusion:
        'Peer-to-peer smart micro-grids convert wasted rooftop solar hours into productive village agro-processing power.',
    },
    ne: {
      title: 'दुर्गम हिमाली बस्तीमा स्मार्ट इन्भर्टर र पियर–टु–पियर (P2P) सौर्य माइक्रो–ग्रिड',
      question:
        'केन्द्रीय प्रसारण नपुगेको उपल्लो डोल्पा वा मनास्लु जस्ता गाउँमा घरपिच्छे राखिएका छुट्टाछुट्टै सोलारको दिउँसोको बिजुली खेर गइरहेको छ । स्मार्ट इन्भर्टर र P2P माइक्रो–ग्रिडले सामुदायिक साझेदारी कसरी सम्भव बनाउँछ ?',
      introduction:
        'व्यक्तिगत सोलार प्यानलहरूलाई एउटै स्थानीय स्मार्ट ग्रिडमा जोड्दा खेर जाने घामको ऊर्जा गाउँको मिल र स्वास्थ्य चौकी चलाउन काम लाग्छ ।',
      sections: [
        [
          '१. एकल सोलार प्रणालीको अपव्यय',
          '**अतिरिक्त ऊर्जा खेर**: दिउँसो ११ बजे नै घरको ब्याट्री भरिएपछि प्यानलबाट आउने बाँकी बिजुली खेर जान्छ, जबकि छेउको मिल वा चिस्यान चल्दैन ।',
        ],
        [
          '२. स्मार्ट इन्भर्टर र P2P साझेदारी',
          '**द्विदिशीय स्मार्ट इन्भर्टर र प्रिपेड स्मार्ट मिटर** जडान गरी घरधनीले अतिरिक्त युनिट छिमेकी वा सामुदायिक मिललाई स्वचालित रूपमा बेच्न–साट्न सक्छन् ।',
          'साझा ब्याट्री बैंकबाट गाउँको काठ मिल, तेल पेल्ने र खोप फ्रिज सञ्चालन गर्न सकिन्छ ।',
        ],
      ],
      conclusion:
        'स्मार्ट माइक्रो–ग्रिड र पियर–टु–पियर ऊर्जा व्यापारले दुर्गमका छरिएका सोलार किटलाई ग्रामीण उत्पादनशील ऊर्जा केन्द्रमा रूपान्तरण गर्छ ।',
    },
    rubric: [
      ['Notes mid-day battery saturation wasting power in standalone solar kits', 'एकल सोलारमा ११ बजे नै ब्याट्री भरिएर ऊर्जा खेर जाने समस्या देखाएको'],
      ['Explains bidirectional smart inverters enabling village P2P load sharing', 'द्विदिशीय स्मार्ट इन्भर्टर र सामुदायिक P2P ऊर्जा साझेदारी सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3423',
    subject: 'Cyber Defense',
    marks: 10,
    sourceTitle: 'National Cyber Security Policy 2080 & CERT-NP',
    sourcePath: ETA_PDF,
    en: {
      title: 'Defending Nepal’s Banks, Grids & Gov Portals: Strengthening CERT-NP Against Ransomware',
      question:
        'Recent outages at Nepal’s immigration systems, government websites, and financial cooperatives exposed fragile server hygiene, weak backups, and fragmented incident response. Outline a national ransomware & critical-infrastructure defense plan.',
      introduction:
        'As Nepal digitizes banking (ConnectIPS/QR), passports, and power SCADA, a coordinated ransomware strike can paralyze national life within hours.',
      sections: [
        [
          '1. Critical Cybersecurity Vulnerabilities',
          '**Outdated Legacy Servers & Weak Backups**: Government portals run unpatched PHP/CMS software with shared admin credentials and lack immutable offline backups.',
          '**Underpowered CERT-NP**: Nepal’s National Cybersecurity Center lacks 24/7 automated SOC threat feeds and binding mandatory breach-reporting powers.',
        ],
        [
          '2. Four-Pillar Cyber Resilience Strategy',
          'Enforce **Mandatory Zero-Trust Access, MFA & Immutable Offline (3-2-1) Backups** across all Tier-1 banking, civil-registry, telecom, and NEA SCADA networks.',
          'Legally designate **Critical Information Infrastructure (CII)** operators with **72-Hour Mandatory Breach Disclosure** and regular red-team penetration audits via **CERT-NP**.',
          'Shift agencies off ad-hoc vulnerable single servers onto hardened **Government Private Cloud (GIDC)** with automated WAF and patch management.',
        ],
      ],
      conclusion:
        'Immutable offline backups, mandatory red-team audits, and an empowered 24/7 CERT-NP shield Nepal’s digital backbone against ransomware.',
    },
    ne: {
      title: 'नेपालका बैंक, ग्रिड र सरकारी पोर्टलको साइबर रक्षा: CERT-NP सुदृढीकरण र र्‍यानसमवेयर सुरक्षा',
      question:
        'अध्यागमन र सरकारी वेबसाइट बारम्बार डाउन हुने तथा वित्तीय प्रणालीमा साइबर हमलाको जोखिम बढ्ने घटनाले कमजोर सर्भर सुरक्षा देखाएका छन् । राष्ट्रिय र्‍यानसमवेयर र पूर्वाधार सुरक्षा कार्ययोजना प्रस्तुत गर्नुहोस् ।',
      introduction:
        'डिजिटल भुक्तानी, राहदानी र विद्युत् SCADA प्रणाली विस्तारसँगै एकीकृत साइबर हमलाले सम्पूर्ण राज्य सेवा ठप्प पार्न सक्ने जोखिम उच्च छ ।',
      sections: [
        [
          '१. मुख्य साइबर कमजोरीहरू',
          '**अपडेट नभएका सर्भर र ब्याकअप अभाव**: सरकारी पोर्टलमा पुराना सफ्टवेयर, कमजोर पासवर्ड र हमला हुँदा तुरुन्त रिकभर गर्ने अफलाइन ब्याकअप नहुने समस्या छ ।',
          '**कमजोर समन्वय**: राष्ट्रिय साइबर सुरक्षा केन्द्र (CERT-NP) सँग २४ घण्टे स्वचालित अनुगमन र बाध्यकारी उल्लंघन–रिपोर्टिङ अधिकार सीमित छ ।',
        ],
        [
          '२. चार–खम्बे साइबर प्रतिरक्षा रणनीति',
          'बैंक, राहदानी, टेलिकम र प्राधिकरण SCADA मा **जिरो–ट्रस्ट, बहु–तह प्रमाणीकरण (MFA) र परिवर्तन गर्न नमिल्ने ३–२–१ अफलाइन ब्याकअप** अनिवार्य गर्नुपर्छ ।',
          '**महत्त्वपूर्ण सूचना पूर्वाधार (CII)** घोषणा गरी ७२ घण्टाभित्र घटना रिपोर्टिङ र नियमित रेड–टिम पेनेट्रेसन परीक्षण अनिवार्य गर्नुपर्छ ।',
          'असुरक्षित एकल सर्भर हटाई बलियो सुरक्षा पर्खालयुक्त **सरकारी एकीकृत क्लाउड (GIDC)** मा प्रणाली सार्नुपर्छ ।',
        ],
      ],
      conclusion:
        'बलियो अफलाइन ब्याकअप, नियमित सुरक्षा अडिट र अधिकारसम्पन्न २४ घण्टे CERT-NP ले नेपालको डिजिटल पूर्वाधारलाई अभेद्य बनाउँछ ।',
    },
    rubric: [
      ['Links unpatched legacy CMS portals and weak backups to downtime risks', 'पुराना सर्भर र अफलाइन ब्याकअप अभावले सेवा ठप्प हुने जोखिम देखाएको'],
      ['Proposes 3-2-1 immutable backups, CII breach disclosure, and 24/7 CERT-NP SOC', '३–२–१ ब्याकअप, CII रिपोर्टिङ र २४ घण्टे CERT-NP सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3424',
    subject: 'Cross-Border FinTech',
    marks: 5,
    sourceTitle: 'NRB Cross-Border QR Payment Integration (NepalPay / UPI)',
    sourcePath: FIN_PDF,
    en: {
      title: 'Cross-Border QR Interoperability (NepalPay/Fonepay–UPI/Alipay): Capturing Formal Tourism Receipts',
      question:
        'Indian and Chinese tourists routinely bring unaccounted cash or pay informal home-country QR agents when visiting Kathmandu and Lumbini. How does formal cross-border QR interoperability expand formal foreign exchange reserves?',
      introduction:
        'Frictionless instant QR payments let foreign visitors spend effortlessly at homestays, *Thangka* shops, and mountain lodges via formal bank rails.',
      sections: [
        [
          '1. Informal Cash & Pocket Leakage',
          '**FX Leakage & Cash Friction**: Foreign tourists relying on black-market cash exchanges or informal WeChat/UPI wallet transfers to overseas accounts deprive Nepali banks of foreign currency inflows.',
        ],
        [
          '2. Formal Merchant QR Scaling',
          'Expand **NRB-Regulated Bilateral QR Rails** (UPI, Alipay+, UnionPay) seamlessly across rural trekking lodges, national parks, and heritage craft shops with instant NPR merchant settlement.',
          'Reduce small-merchant MDR settlement fees for tourism MSMEs so street cafés and taxis welcome cross-border QR.',
        ],
      ],
      conclusion:
        'Low-fee cross-border merchant QR converts hidden informal tourist spending straight into official NRB foreign-exchange inflows.',
    },
    ne: {
      title: 'अन्तरदेशीय क्यूआर (QR) भुक्तानी अन्तर–सञ्चालन: अनौपचारिक पर्यटक खर्चबाट औपचारिक विदेशी मुद्रा आर्जन',
      question:
        'भारतीय र चिनियाँ पर्यटकले नेपाल घुम्दा अनौपचारिक विदेशी वालेट वा नगदमार्फत खर्च गर्दा औपचारिक बैंकिङ प्रणालीमा विदेशी मुद्रा नआउने समस्या छ । अन्तरदेशीय क्यूआर अन्तर–सञ्चालनले यसलाई कसरी सुधार्छ ?',
      introduction:
        'सहज क्रस–बोर्डर डिजिटल भुक्तानीले पर्यटकलाई होमस्टे र पदमार्ग लजसम्म सिधै स्थानीय व्यापारीको बैंक खातामा तिर्न सहज बनाउँछ ।',
      sections: [
        [
          '१. अनौपचारिक मुद्रा चुहावट',
          '**विदेशमै फरफारक**: पर्यटकले उतैको खातामा वीच्याट वा युपिआई गरिदिँदा नेपालमा सामान र सेवा खपत भए पनि डलर वा भारु देशको बैंकमा भित्रिँदैन ।',
        ],
        [
          '२. औपचारिक मर्चेन्ट क्यूआर विस्तार',
          'राष्ट्र बैंकको नियमनमा **NepalPay/Fonepay सँग भारतीय UPI, चिनियाँ Alipay+ र अन्तर्राष्ट्रिय कार्डको सहज क्यूआर आबद्धता** पदमार्ग, निकुञ्ज र हस्तकला पसलसम्म विस्तार गर्नुपर्छ ।',
          'साना पर्यटकीय व्यवसायीलाई प्रोत्साहन गर्न क्रस–बोर्डर क्यूआरको सेवा शुल्क (MDR) न्यूनतम राख्नुपर्छ ।',
        ],
      ],
      conclusion:
        'कम शुल्कको अन्तरदेशीय क्यूआर विस्तारले पर्यटकको अनौपचारिक खर्चलाई सिधै नेपालको औपचारिक विदेशी मुद्रा सञ्चितिमा रूपान्तरण गर्छ ।',
    },
    rubric: [
      ['Exposes overseas wallet transfers leaking tourist FX inflows outside banks', 'विदेशकै वालेटमा भुक्तानी हुँदा नेपालमा विदेशी मुद्रा नआउने चुहावट देखाएको'],
      ['Proposes rural lodge/park UPI-Alipay+ integration with low tourism MDR fees', 'पदमार्ग लजसम्म युपिआई/अलीपे विस्तार र न्यून सेवा शुल्क सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3425',
    subject: 'FinTech Consumer Protection',
    marks: 5,
    sourceTitle: 'NRB Digital Lending Guidelines & Anti-Predatory Enforcement',
    sourcePath: GG_PDF,
    en: {
      title: 'Stopping Predatory Illegal Micro-Loan Apps & Digital Contact-List Harassment',
      question:
        'Unlicensed smartphone loan apps target desperate youths with instant NPR 10,000 disbursements—then deduct 30% upfront and blackmail entire phone contact lists via morphed photos. How can Nepal crush predatory digital loan-sharking?',
      introduction:
        'Illegal app-based *Meter-Byaj* mimics legitimate digital credit while operating outside NRB licensing and data-privacy law.',
      sections: [
        [
          '1. Mechanism of Digital Extortion',
          '**Permission Abuse**: Rogue APKs demand full access to phone contacts, gallery photos, and SMS logs, turning tiny 7-day 200%-APR loans into brutal social blackmail.',
        ],
        [
          '2. Coordinated FinTech & Cyber Crackdown',
          'Publish an official **NRB Whitelist of Licensed Digital Lenders** and direct NTA + Google/Apple app stores to geo-block all unlisted loan APKs immediately.',
          'Criminalize contact-scraping debt harassment strictly under the **Electronic Transactions Act & Anti-Usury Laws**, while offering legitimate micro-overdrafts via licensed banks/e-wallets.',
        ],
      ],
      conclusion:
        'App-store APK geo-blocking paired with accessible licensed micro-overdrafts shuts down digital *Meter-Byaj* extortion.',
    },
    ne: {
      title: 'अवैध डिजिटल ऋण एप (Loan Apps) र फोन कन्ट्याक्टमार्फत हुने ब्ल्याकमेल नियन्त्रण',
      question:
        'अनुमतिबिनाका मोबाइल ऋण एपले युवालाई तत्काल १० हजार ऋण दिएर चर्को ब्याज काट्ने र पछि फोन कन्ट्याक्ट तथा फोटो दुरुपयोग गरी ब्ल्याकमेल गर्ने डिजिटल मिटरब्याज फैलँदो छ । नियमन कसरी गर्ने ?',
      introduction:
        'डिजिटल प्रविधिको दुरुपयोग गरी भइरहेको यो नयाँ स्वरूपको मिटरब्याजले युवामाझ चरम मानसिक तनाव र आत्महत्यासमेत निम्त्याइरहेको छ ।',
      sections: [
        [
          '१. डिजिटल ब्ल्याकमेलको तरिका',
          '**डाटा पहुँच दुरुपयोग**: मोबाइलमा इन्स्टल गर्दा कन्ट्याक्ट र ग्यालरीको अनुमति लिने र ७ दिनमा दोब्बर असुली गर्न आफन्तलाई विकृत तस्बिर पठाएर तर्साउने गरिन्छ ।',
        ],
        [
          '२. कडा प्राविधिक र वित्तीय कारबाही',
          'राष्ट्र बैंकले **वैध डिजिटल ऋणदाताको श्वेतसूची (Whitelist)** जारी गरी दूरसञ्चार प्राधिकरण र एप स्टोरमार्फत अवैध एपीके तुरुन्त ब्लक गर्नुपर्छ ।',
          'कन्ट्याक्ट चोरी गरी धम्क्याउनेमाथि साइबर र मिटरब्याजविरुद्धको कानुन लगाउँदै वैध बैंक र वालेटबाट सस्तो सूक्ष्म ओभरड्राफ्ट सहज बनाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'अवैध ऋण एप ब्लक, कडा साइबर कारबाही र वैध डिजिटल लघु–कर्जा पहुँचले डिजिटल मिटरब्याज सञ्जाल ध्वस्त पार्छ ।',
    },
    rubric: [
      ['Details contact/gallery permission harvesting and 7-day extortion harassment', 'कन्ट्याक्ट र ग्यालरी पहुँच चोरेर ७ दिने ऋण ब्ल्याकमेल हुने तरिका देखाएको'],
      ['Proposes NRB lender whitelist, NTA app-store takedowns, and legal micro-credit', 'श्वेतसूची, एप ब्लक र वैध सूक्ष्म ओभरड्राफ्ट सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3426',
    subject: 'Digital Equity',
    marks: 5,
    sourceTitle: 'Rural Telecommunications Development Fund (RTDF) Reform',
    sourcePath: CONST_PDF,
    en: {
      title: 'Closing Rural Gender & Mountain Digital Divides Using RTDF Community Wi-Fi & Device Grants',
      question:
        'Urban Nepal enjoys 5G trials and fiber broadband while rural mountain girls share one basic feature phone per family—widening educational and civic gaps. How should Nepal’s billions-rich RTDF close this divide?',
      introduction:
        'Laying fiber backbone cables past district headquarters fails poor households unless last-mile community Wi-Fi, power, and affordable smartphones exist.',
      sections: [
        [
          '1. The Last-Mile & Gender Access Gap',
          '**Idle RTDF Billions**: Hundreds of millions sitting unspent in the Rural Telecommunications Development Fund (RTDF) miss remote wards, while intra-household norms hand smartphones to sons first.',
        ],
        [
          '2. Last-Mile Equity Deployment',
          'Unlock RTDF grants strictly for **Free Public Community Wi-Fi Hotspots** at every rural school, health post, and ward office with solar battery backups.',
          'Provide **Subsidized Girl-Student Tablets & Digital Literacy Bootcamps** in Madhesh and Karnali secondary schools.',
        ],
      ],
      conclusion:
        'Deploying idle RTDF funds into solar-powered school Wi-Fi hubs and girls’ learning tablets turns connectivity into genuine rural equality.',
    },
    ne: {
      title: 'ग्रामीण दूरसञ्चार कोष (RTDF) बाट पहाड र लैङ्गिक डिजिटल खाडल पुर्ने उपाय',
      question:
        'सहरमा फाइबर र उच्च गतिको इन्टरनेट हुँदाहुँदै दुर्गम पहाड र मधेशका छात्रासँग स्मार्ट उपकरण र इन्टरनेट पहुँच नहुँदा शैक्षिक र नागरिक खाडल झन् फराकिलो बनेको छ । अर्बौँको RTDF कोष कसरी उपयोग गर्ने ?',
      introduction:
        'मुख्य राजमार्गमा अप्टिकल फाइबर बिछ्याएर मात्र पुग्दैन; घर–विद्यालयको अन्तिम बिन्दुमा सस्तो उपकरण, बिजुली र स्थानीय डिजिटल साक्षरता नभई समान पहुँच बन्दैन ।',
      sections: [
        [
          '१. अन्तिम–माइल र लैङ्गिक असमानता',
          '**थन्किएको कोष र पारिवारिक प्राथमिकता**: ग्रामीण दूरसञ्चार विकास कोषमा अर्बौँ रकम उपयोगविहीन रहँदा घरमा भएको एउटा मोबाइल पहिले छोराले पाउने लैङ्गिक विभेद कायमै छ ।',
        ],
        [
          '२. समतामूलक डिजिटल पहुँच योजना',
          'RTDF कोष परिचालन गरी प्रत्येक ग्रामीण विद्यालय, स्वास्थ्य चौकी र वडामा **सौर्य ब्याकअपसहितको निःशुल्क सामुदायिक वाइफाइ हटस्पट** राख्नुपर्छ ।',
          'कर्णाली र मधेशका माध्यमिक विद्यालयका छात्राहरूलाई सहुलियत ट्याब्लेट र व्यावहारिक डिजिटल साक्षरता शिविर सञ्चालन गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'निष्क्रिय RTDF रकमलाई विद्यालय वाइफाइ हटस्पट र छात्रा डिजिटल उपकरणमा लगाउँदा प्रविधि समानताको संवाहक बन्छ ।',
    },
    rubric: [
      ['Critiques idle RTDF billions alongside rural/gender smartphone deprivation', 'RTDF कोष थन्किनु र लैङ्गिक उपकरण विभेदको समस्या देखाएको'],
      ['Proposes solar school/ward Wi-Fi hotspots and girls’ learning tablets', 'सौर्य विद्यालय वाइफाइ हटस्पट र छात्रा ट्याब्लेट अनुदान सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3427',
    subject: 'Spatial Heritage Tech',
    marks: 5,
    sourceTitle: 'Heritage Conservation & Municipal LiDAR Digital Twins',
    sourcePath: LGOA_PDF,
    en: {
      title: 'LiDAR & Photogrammetry Digital Twins for Earthquake-Prone Heritage & Urban Planning',
      question:
        'After the 2015 earthquake, rebuilding intricate carved wooden *Kasthamandap* and *Rani Pokhari* monuments suffered from missing architectural blueprints. How do LiDAR Digital Twins safeguard heritage and city planning?',
      introduction:
        'Millimeter-accurate 3D laser scanning captures fragile temple carvings, underground utilities, and informal settlement footprints before disasters strike.',
      sections: [
        [
          '1. Missing Architectural & Utility Blueprints',
          '**Blind Excavation & Lost Details**: Road crews routinely slice undocumented water pipes during digging, while artisans guess historic proportions after seismic collapses.',
        ],
        [
          '2. 3D Digital Twin Adoption',
          'Partner Tribhuvan/Kathmandu University engineering labs with DoA and metros to capture **Open 3D LiDAR & Drone Photogrammetry Scans** of all UNESCO and Tier-1 heritage monuments.',
          'Maintain a unified **3D Underground Utility Twin** mapping water, sewer, and fiber lines before issuing municipal street-cutting permits.',
        ],
      ],
      conclusion:
        'Pre-disaster 3D LiDAR heritage archives and underground utility twins save both centuries-old woodwork and torn-up city asphalt.',
    },
    ne: {
      title: 'सम्पदा संरक्षण र सहरी योजनामा LiDAR र ३डी डिजिटल ट्विन (Digital Twin) प्रविधि',
      question:
        '२०७२ को भूकम्पपछि ऐतिहासिक मठ–मन्दिरको पुरानो नक्सा नहुँदा पुनर्निर्माणमा कठिनाइ र सहरमा सडक खन्दा भूमिगत पाइप काटिने समस्या छ । LiDAR र ३डी डिजिटल ट्विनले कसरी सहयोग गर्छ ?',
      introduction:
        'मिलिमिटरस्तरको लेजर स्क्यानिङले विपद्अघि नै सम्पदाको सूक्ष्म बुट्टा र जमिनमुनिका पाइपहरूको यथार्थ ३डी नक्सा सुरक्षित राख्छ ।',
      sections: [
        [
          '१. नक्सा र अभिलेख अभावको क्षति',
          '**अन्धाधुन्ध खनाइ र हराएका आकार**: प्राचीन काष्ठकलाको डिजिटल नाप नहुँदा पुनर्निर्माणमा अन्योल हुने र भूमिगत तार–पाइप नचिनेर सडक भत्काउने दोहोरिन्छ ।',
        ],
        [
          '२. ३डी डिजिटल ट्विन प्रयोग',
          'विश्वविद्यालयका इन्जिनियरिङ विभाग र पुरातत्व विभाग मिली देशभरका प्रमुख सम्पदाको **३डी LiDAR र ड्रोन फोटोग्रामेट्री स्क्यान** अभिलेखीकरण गर्नुपर्छ ।',
          'सहरको खानेपानी, ढल र फाइबरको **भूमिगत ३डी ट्विन** बनाएर मात्र सडक खन्ने अनुमति दिनुपर्छ ।',
        ],
      ],
      conclusion:
        'सम्पदा र भूमिगत पूर्वाधारको ३डी डिजिटल ट्विन तयार राख्दा विपद्पछिको पुनर्निर्माण र सहरी मर्मत दुवै सटीक र मितव्ययी बन्छन् ।',
    },
    rubric: [
      ['Links 2015 blueprint deficits + blind pipe-cutting to missing 3D scans', '२०७२ पुनर्निर्माण नक्सा अभाव र भूमिगत पाइप काटिने समस्या देखाएको'],
      ['Proposes university-DoA LiDAR heritage scans and underground utility twins', 'विश्वविद्यालय LiDAR स्क्यान र भूमिगत युटिलिटी ट्विन सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3428',
    subject: 'Science & Innovation',
    marks: 5,
    sourceTitle: 'NAST Mandate & Research-to-Market Commercialization',
    sourcePath: SO_PDF,
    en: {
      title: 'Reforming NAST & University R&D: Moving From Unread Reports to Patent Commercialization',
      question:
        'Nepal Academy of Science and Technology (NAST) and university departments produce thesis shelves that gather dust while industry imports basic testing kits and agro-machinery. How can R&D translate into commercial patents?',
      introduction:
        'Divorced from private industry pain points and bound by rigid civil-service promotion rules, domestic science produces paper citations rather than market prototypes.',
      sections: [
        [
          '1. Causes of Lab-to-Market Disconnect',
          '**Academic Silos**: Researchers earn promotions purely from journal PDFs rather than technology transfers, royalty licenses, or startup spin-outs.',
        ],
        [
          '2. Commercialization & Spin-Out Reforms',
          'Grant university and NAST scientists **30%–50% Personal Patent Royalty Shares** and sabbatical rights to launch commercial spin-off companies.',
          'Create **Industry-Matched Challenge Grants** co-funding prototypes specifically requested by Nepali tea, pharma, hydro-turbine, and IoT firms.',
        ],
      ],
      conclusion:
        'Rewarding researchers with patent royalties and matching grants turns dusty thesis projects into exportable Nepali hardware and biotech.',
    },
    ne: {
      title: 'नास्ट (NAST) र विश्वविद्यालय अनुसन्धान सुधार: दराजका प्रतिवेदनबाट व्यावसायिक पेटेन्टतर्फ',
      question:
        'नास्ट र विश्वविद्यालयका अनुसन्धान प्रतिवेदन दराजमै थन्किने तर स्वदेशी उद्योगले सामान्य प्रविधि पनि विदेशबाट किन्नुपर्ने अवस्था छ । अनुसन्धानलाई व्यावसायिक पेटेन्ट र बजारमा कसरी पुर्‍याउने ?',
      introduction:
        'निजी उद्योगका वास्तविक समस्या र बौद्धिक सम्पत्ति लाभसँग नजोडिएको अनुसन्धान केवल पदोन्नतिको कागजी औपचारिकतामा सीमित हुन्छ ।',
      sections: [
        [
          '१. प्रयोगशाला र बजार बीचको दूरी',
          '**शैक्षिक घेरा**: प्राध्यापक र वैज्ञानिकको मूल्याङ्कन जर्नल लेखमा मात्र हुने, प्रविधि हस्तान्तरण वा स्टार्टअप निर्माणमा नजोडिने समस्या छ ।',
        ],
        [
          '२. व्यावसायीकरण सुधार उपाय',
          'वैज्ञानिक र प्राध्यापकलाई आविष्कारबाट आउने **पेटेन्ट रोयल्टीमा ३०–५०% व्यक्तिगत हिस्सा** र स्पिन–अफ कम्पनी खोल्ने अनुमति दिनुपर्छ ।',
          'औषधि, चिया, जलविद्युत् र कृषि यन्त्र उद्योगका समस्या समाधान गर्न **उद्योग–सहलगानी च्यालेन्ज अनुदान** सञ्चालन गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'पेटेन्ट रोयल्टी प्रोत्साहन र उद्योग–केन्द्रित अनुदानले नेपालको वैज्ञानिक जनशक्तिलाई आयात प्रतिस्थापन गर्ने प्रविधि सिर्जनामा जोड्छ ।',
    },
    rubric: [
      ['Critiques journal-only promotion divorcing academia from factory needs', 'जर्नल–सीमित मूल्याङ्कन र उद्योगसँगको विच्छेद औँल्याएको'],
      ['Proposes 30-50% scientist patent royalties and industry-matched challenge funds', 'वैज्ञानिक पेटेन्ट रोयल्टी हिस्सा र उद्योग सह–लगानी अनुदान सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3429',
    subject: 'Open Spatial Data',
    marks: 5,
    sourceTitle: 'National Spatial Data Infrastructure (NSDI) & Open Mapping',
    sourcePath: GEO_PDF,
    en: {
      title: 'Open Geospatial Data (NSDI) & Citizen Mapping for Agile Municipal Service Delivery',
      question:
        'Ministries, utility agencies, and *Palikas* jealously hoard fragmented GIS layers or pay consultants repeatedly to re-survey the same roads and landslides. How does an Open National Spatial Data Infrastructure (NSDI) transform planning?',
      introduction:
        'When disaster teams, road builders, and water utilities work off contradictory closed maps, billions get wasted digging each other’s trenches.',
      sections: [
        [
          '1. Cost of Closed Map Silos',
          '**Duplicate Surveys & Data Hoarding**: Public agencies charge each other for tax-funded GIS shapefiles, slowing flood relief and municipal tax mapping.',
        ],
        [
          '2. Open NSDI & Crowdsourced Civic GIS',
          'Launch a legally mandated **Open National Spatial Data Portal (NSDI)** publishing free machine-readable administrative boundaries, flood zones, schools, and road centerlines.',
          'Partner municipal engineers with active Nepali **OpenStreetMap Youth Mappers** to keep trail bridges, landslide blocks, and fire hydrants updated live.',
        ],
      ],
      conclusion:
        'Open shared NSDI spatial layers eliminate duplicate survey tenders while equipping every *Palika* and rescuer with one source of geographic truth.',
    },
    ne: {
      title: 'खुला भू–सूचना पूर्वाधार (NSDI) र नागरिक नक्साङ्कन: एकीकृत स्थानीय योजना र सेवा प्रवाह',
      question:
        'सरकारी निकायहरूले एउटै सडक र पहिरोको नक्सा पटक–पटक पैसा तिरेर बनाउने तर आपसमा डेटा नसाट्ने प्रवृत्ति छ । खुला राष्ट्रिय भू–सूचना पूर्वाधार (NSDI) ले योजना निर्माण कसरी छिटो र मितव्ययी बनाउँछ ?',
      introduction:
        'सरकारी बजेटबाट बनेका नक्साहरू बन्द कोठामा थन्किँदा विपद् उद्धार, सडक निर्माण र कर संकलनमा दोहोरो खर्च तथा समन्वय अभाव देखिएको छ ।',
      sections: [
        [
          '१. बन्द नक्सा र दोहोरो खर्चको समस्या',
          '**तथ्याङ्क थुपार्ने बानी**: एउटै करदाताको पैसाले बनेको नक्सा एक मन्त्रालयले अर्कोलाई वा पालिकालाई निःशुल्क नदिँदा उही सर्भे बारम्बार दोहोरिन्छ ।',
        ],
        [
          '२. खुला NSDI र नागरिक सहभागिता',
          'प्रशासनिक सिमाना, बाढी क्षेत्र, विद्यालय र सडक सञ्जाल निःशुल्क र मेसिन–पठनीय रूपमा उपलब्ध हुने **खुला राष्ट्रिय NSDI पोर्टल** अनिवार्य गर्नुपर्छ ।',
          'स्थानीय तहले नेपालका सक्रिय **OpenStreetMap युवा म्यापर** सँग सहकार्य गरी झोलुङ्गे पुल, पहिरो र पानी पँधेरो अद्यावधिक राख्नुपर्छ ।',
        ],
      ],
      conclusion:
        'खुला NSDI भू–सूचना प्रणालीले नक्सा सर्भेको दोहोरो खर्च रोक्दै विपद् र विकास योजनामा एउटै सत्य नक्सा उपलब्ध गराउँछ ।',
    },
    rubric: [
      ['Critiques agency shapefile hoarding causing duplicate survey tenders', 'निकायहरूले नक्सा लुकाउँदा दोहोरो सर्भे खर्च हुने समस्या देखाएको'],
      ['Recommends mandatory open machine-readable NSDI + OpenStreetMap youth ties', 'खुला NSDI पोर्टल र OpenStreetMap युवा सहकार्य सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3430',
    subject: 'Data Governance & AI Ethics',
    marks: 5,
    sourceTitle: 'Individual Privacy Act 2075 & Algorithmic Accountability',
    sourcePath: CONST_PDF,
    en: {
      title: 'Regulating Algorithmic Credit Scoring & Digital Privacy in Nepal’s Financial Sector',
      question:
        'As Nepali banks and wallets begin adopting AI credit scoring using mobile call logs, e-commerce purchases, and social behavior, how should regulators prevent hidden algorithmic bias and privacy abuse?',
      introduction:
        'Alternative credit scoring promises loans for unbanked citizens lacking land collateral—yet un-audited black-box models can quietly discriminate by gender, surname, or geography.',
      sections: [
        [
          '1. Black-Box Bias & Consent Risks',
          '**Opaque Rejections & Over-Collection**: Citizens rejected by automated credit engines rarely get explanations, while bundled consent checkboxes harvest excessive behavioral metadata.',
        ],
        [
          '2. Explainable AI & Privacy Rules',
          'Enforce the **Privacy Act 2075 & Right to Explanation**: require NRB-licensed lenders using AI scoring to provide **Reason Codes for Loan Denial** and opt-in granular consent limited strictly to financial cashflow data.',
          'Mandate periodic **Bias Audits** checking models do not proxy caste, gender, or Karnali/Madhesh postal codes unfairly.',
        ],
      ],
      conclusion:
        'Mandating explainable reason codes and bias audits lets digital credit unlock collateral-free SME loans safely without opaque algorithmic discrimination.',
    },
    ne: {
      title: 'वित्तीय क्षेत्रमा एल्गोरिदमिक कर्जा मूल्याङ्कन र डिजिटल गोपनीयता नियमन',
      question:
        'नेपाली बैंक र डिजिटल वालेटले मोबाइल व्यवहार र खरिद इतिहास हेरेर एआईबाट कर्जा स्कोर तय गर्न थाल्दा अदृश्य विभेद र गोपनीयता हनन रोक्न कस्तो नियमन आवश्यक छ ?',
      introduction:
        'जग्गा धितो नभएका साना उद्यमीलाई वैकल्पिक कर्जा दिन एआई उपयोगी भए पनि अपारदर्शी एल्गोरिदमले भूगोल, लिङ्ग वा जातका आधारमा अदृश्य पक्षपात गर्न सक्छ ।',
      sections: [
        [
          '१. अपारदर्शी एआईका जोखिम',
          '**कारणबिना अस्वीकृति र अति–डाटा संकलन**: स्वचालित प्रणालीले ऋण अस्वीकृत गर्दा कारण नखुल्ने र अनावश्यक निजी मोबाइल विवरण तान्ने खतरा रहन्छ ।',
        ],
        [
          '२. व्याख्यायोग्य एआई र गोपनीयता सुरक्षा',
          'वैयक्तिक गोपनीयता ऐन २०७५ अनुरूप ऋण अस्वीकृत भएमा **स्पष्ट कारण कोड (Reason Code)** दिनुपर्ने र वित्तीय लेनदेनबाहेकको निजी डेटा तान्न नपाइने नियम राख्नुपर्छ ।',
          'राष्ट्र बैंकमार्फत एआई मोडेलले दुर्गम वा सीमान्तकृत समुदायमाथि अप्रत्यक्ष विभेद नगरेको **आवधिक बायस अडिट (Bias Audit)** अनिवार्य गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'स्पष्ट कारण खुलाउने दायित्व र नियमित बायस अडिटले बिनाधितो डिजिटल कर्जालाई न्यायपूर्ण र गोपनीयता–मैत्री बनाउँछ ।',
    },
    rubric: [
      ['Balances collateral-free credit benefit vs proxy caste/gender/region bias', 'बिनाधितो कर्जा लाभसँगै अदृश्य क्षेत्रीय/लैङ्गिक विभेदको जोखिम देखाएको'],
      ['Mandates adverse-action Reason Codes, strict data minimization, and bias audits', 'अस्वीकृति कारण कोड, सीमित डाटा र बायस अडिट सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3431',
    subject: 'Smart Customs & Borders',
    marks: 5,
    sourceTitle: 'Department of Customs Automation & AI Risk-Engine',
    sourcePath: FIN_PDF,
    en: {
      title: 'Automated Customs Risk-Engines & AI X-Ray Inspection to Curb Border Corruption',
      question:
        'Physical hand-checking of cargo trucks at Birgunj, Rasuwagadhi, and Bhairahawa causes multi-day queues while encouraging face-to-face bribery and mis-declaration. How can AI X-ray image analytics and risk-scoring modernize customs?',
      introduction:
        'Subjecting 100% of containers to subjective manual rummaging paralyzes trade while letting sophisticated mis-classified consignments slip past.',
      sections: [
        [
          '1. Flaws of Manual Physical Checks',
          '**Discretionary Delays**: Subjective officer selection breeds rent-seeking on honest urgent perishables while missing dense contraband hidden behind innocent boxes.',
        ],
        [
          '2. Risk-Based Automated Clearance',
          'Upgrade ASYCUDA’s **Green/Yellow/Red Risk-Engine** using machine-learning anomaly flags (comparing declared HS codes, invoice prices, and shipper history).',
          'Pair drive-through **Non-Intrusive Container X-Ray Scanners with AI Density-Anomaly Alerts**, clearing 75% of low-risk Authorized Economic Operators (AEOs) automatically without breaking seals.',
        ],
      ],
      conclusion:
        'AI risk-scoring and non-intrusive X-ray analytics slash border truck queues while catching sophisticated valuation and contraband fraud.',
    },
    ne: {
      title: 'भन्सार नाकामा स्वचालित जोखिम इन्जिन र एआई एक्स–रे जाँच: तस्करी र ढिलाइ नियन्त्रण',
      question:
        'वीरगञ्ज, भैरहवा र रसुवागढीमा हातैले प्रत्येक गाडी खोतल्दा घण्टौँ जाम लाग्ने, तजबिजी भ्रष्टाचार बढ्ने तर चलाख कर छली नरोकिने समस्या छ । एआई एक्स–रे र जोखिम इन्जिनले भन्सार कसरी आधुनिक बनाउँछ ?',
      introduction:
        'शतप्रतिशत मालवाहक ट्रकलाई हातैले जाँच्ने पुरानो शैलीले इमानदार व्यापारको समय खेर फाल्छ र वास्तविक तस्करी पहिल्याउन चुक्छ ।',
      sections: [
        [
          '१. म्यानुअल जाँचका कमजोरी',
          '**तजबिजी मोलमोलाइ र जाम**: कर्मचारीको तजबिजमा गाडी रोकिँदा सागसब्जी सड्ने तर भित्र लुकाइएको सामान वा गलत HS कोड सहजै छुट्ने हुन्छ ।',
        ],
        [
          '२. जोखिम–आधारित स्वचालित भन्सार प्रणाली',
          'आसिकुडा (ASYCUDA) मा **मेसिन–लर्निङ जोखिम इन्जिन** जोडी इतिहास र मूल्य असंगति देखाउने कन्साइनमेन्ट मात्र रातो लेनमा पठाउनुपर्छ ।',
          '**ड्राइभ–थ्रु कन्टेनर एक्स–रेमा एआई घनत्व–विश्लेषण** जोडी ७५% कम–जोखिम इमानदार व्यापारलाई सिल नखोली छिटो छाड्नुपर्छ ।',
        ],
      ],
      conclusion:
        'स्वचालित एआई जोखिम वर्गीकरण र नखोलीकनै स्क्यान गर्ने एक्स–रे प्रविधिले नाकाको जाम र तजबिजी भ्रष्टाचार एकैसाथ घटाउँछ ।',
    },
    rubric: [
      ['Critiques 100% manual rummaging for both queue delays and discretion abuse', 'शतप्रतिशत हात जाँचले जाम र तजबिजी भ्रष्टाचार बढाएको देखाएको'],
      ['Proposes ASYCUDA ML HS-code risk flags + drive-through AI X-ray density scans', 'आसिकुडा एआई जोखिम इन्जिन र ड्राइभ–थ्रु एक्स–रे सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3432',
    subject: 'Youth Digital Safety',
    marks: 5,
    sourceTitle: 'Child Online Safety & Cyber Bureau Capacity',
    sourcePath: ETA_PDF,
    en: {
      title: 'Combating Online Child Exploitation, Sextortion & Teen Cyber-Safety Gaps in Nepal',
      question:
        'Rapid adolescent smartphone penetration without digital safety literacy has triggered surging cases of teen sextortion, non-consensual photo leaks, and online grooming reported to Nepal Police Cyber Bureau. Design a school-and-platform response.',
      introduction:
        'Teenagers enter global social-media ecosystems far faster than Nepali schools or police Cyber Bureau units can equip them for predatory manipulation.',
      sections: [
        [
          '1. Rising Adolescent Vulnerability',
          '**Silence & Victim Shaming**: Victims—especially schoolgirls—fear family blame and public exposure, allowing blackmailers to extract cash or self-harm.',
        ],
        [
          '2. Preventive Literacy & Rapid Takedowns',
          'Integrate **Practical Cyber-Safety, Privacy Settings & Consent Modules** directly into Grades 6–10 curricula alongside non-judgemental school safeguarding focal teachers.',
          'Establish fast-track **Police Cyber Bureau–Platform Takedown Channels (NCMEC/Hash-Matching)** and provincial cyber forensic desks outside Kathmandu so victims get swift confidential relief.',
        ],
      ],
      conclusion:
        'Provincial cyber-forensic desks, rapid image-takedown pipelines, and teen privacy curricula dismantle online extortion before lives shatter.',
    },
    ne: {
      title: 'नेपालमा किशोरकिशोरीमाथि अनलाइन यौन शोषण (Sextortion) र साइबर सुरक्षा साक्षरता',
      question:
        'डिजिटल साक्षरताबिनै किशोरकिशोरीको हातमा स्मार्टफोन पुग्दा सेक्सटोर्सन, अनुमतिबिनाको तस्बिर दुरुपयोग र अनलाइन ग्रुमिङका घटना साइबर ब्युरोमा तीव्र बढिरहेका छन् । विद्यालय र राज्यस्तरको समाधान लेख्नुहोस् ।',
      introduction:
        'सामाजिक लाज र परिवारको डरका कारण अधिकांश किशोरी पीडितहरूले उजुरी नगरी लामो समय ब्ल्याकमेल सहन बाध्य हुने गम्भीर स्थिति छ ।',
      sections: [
        [
          '१. किशोर असुरक्षाका कारण',
          '**मौनता र लाञ्छना**: गोपनीयता सुरक्षाको ज्ञान नहुनु र पीडितलाई नै दोष दिने सामाजिक प्रवृतिले अपराधीको मनोबल बढाइरहेको छ ।',
        ],
        [
          '२. रोकथाम र द्रुत हटाउने संयन्त्र',
          'कक्षा ६–१० को पाठ्यक्रममै **व्यावहारिक साइबर सुरक्षा, गोपनीयता सेटिङ र डिजिटल सहमति शिक्षा** समेट्नुपर्छ ।',
          'नेपाल प्रहरी साइबर ब्युरोको सेवा प्रादेशिक स्तरमा विस्तार गरी अन्तर्राष्ट्रिय प्लेटफर्मसँग **तत्काल आपत्तिजनक सामग्री हटाउने फास्ट–ट्र्याक (Hash-Matching)** जोड्नुपर्छ ।',
        ],
      ],
      conclusion:
        'विद्यालयस्तरको गोपनीयता शिक्षा, प्रादेशिक साइबर डेस्क र द्रुत कन्टेन्ट टेकडाउन प्रणालीले युवा पुस्तालाई अनलाइन शोषणबाट जोगाउँछ ।',
    },
    rubric: [
      ['Links stigma and Kathmandu-only Cyber Bureau bottleneck to silent teen harm', 'लाञ्छना र काठमाडौँकेन्द्रित साइबर ब्युरोले पीडित चुप बस्ने अवस्था देखाएको'],
      ['Proposes Grade 6-10 privacy curricula + provincial desks + fast platform takedowns', 'कक्षा ६–१० सुरक्षा शिक्षा, प्रादेशिक डेस्क र द्रुत सामग्री हटाउने संयन्त्र सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3433',
    subject: 'Synthetic Media & Democracy',
    marks: 5,
    sourceTitle: 'Election Disinformation & AI Voice-Cloning Fraud',
    sourcePath: ETA_PDF,
    en: {
      title: 'Deepfake Election Manipulation & AI Voice-Cloning Scams Targeting Nepali Seniors',
      question:
        'Cheap generative AI lets scammers clone Nepali relatives’ voices for urgent QR money-transfer frauds and fabricate realistic political deepfakes 48 hours before voting. Propose legal and media-literacy defenses.',
      introduction:
        'Synthetic audio and video undermine both family trust over phone calls and electoral integrity during Nepal’s sensitive campaign silence periods.',
      sections: [
        [
          '1. Dual Fraud & Electoral Threat',
          '**48-Hour Silence-Period Poisoning & Grandma Scams**: A synthetic Nepali video released Friday night before Sunday polls spreads viral across WhatsApp before traditional fact-checkers react; voice-clones trick elders into instant mobile wallet transfers.',
        ],
        [
          '2. Labeling, Rapid Rebuttal & Banking Friction',
          'Mandate **Mandatory Watermarking & Criminal Liability** under Election Commission codes for undisclosed synthetic political ads during elections.',
          'Add **5-Minute Cooling-Off & Voice-Scam Prompts** inside banking apps for sudden large peer-transfers by senior users alongside continuous community *Fact-Check Literacy*.',
        ],
      ],
      conclusion:
        'Pre-election synthetic-disclosure enforcement, banking wallet friction prompts, and rapid fact-checking protect citizens from generative scams.',
    },
    ne: {
      title: 'डिपफेक चुनावी भ्रम र ज्येष्ठ नागरिक लक्षित एआई भ्वाइस–क्लोनिङ ठगी नियन्त्रण',
      question:
        'सस्तो जेनेरेटिभ एआईबाट आफन्तको आवाज नक्कल गरी वालेटमा पैसा मगाउने ठगी र मतदानको ४८ घण्टाअघि नक्कली राजनीतिक डिपफेक भिडियो फैलाउने खतरा बढ्दै छ । कानुनी र प्रविधिगत सुरक्षा उपाय लेख्नुहोस् ।',
      introduction:
        'मिथ्या श्रव्य–दृश्य सामग्रीले एकातिर ज्येष्ठ नागरिकको बचत लुट्ने र अर्कोतिर निर्वाचनको मौन अवधिमा मतदातालाई भ्रमित पार्ने दोहोरो जोखिम ल्याएको छ ।',
      sections: [
        [
          '१. दोहोरो खतरा',
          '**मौन अवधि विषाक्तता र आवाज ठगी**: मतदानअघिको राति भाइरल हुने नक्कली भिडियो तथ्य–जाँच नहुँदै मत बदल्न सक्छ भने छोरा–नातिको नक्कली आवाजले वृद्धलाई ठगी गर्छ ।',
        ],
        [
          '२. कानुनी र सुरक्षात्मक उपाय',
          'निर्वाचन आचारसंहितामा **खुलासा नगरिएका एआई राजनीतिक विज्ञापनमा कडा सजाय र डिजिटल वाटरमार्किङ** अनिवार्य गर्नुपर्छ ।',
          'बैंक तथा वालेट एपमा ज्येष्ठ नागरिकका लागि ठूलो रकम पठाउँदा **‘कल प्रमाणित गर्नुहोस्’ भन्ने ५ मिनेटको सतर्कता विराम** र सामुदायिक मिडिया साक्षरता चलाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'डिजिटल वाटरमार्किङ कडाइ, वालेट सतर्कता विराम र तीव्र तथ्य–जाँच सञ्जालले एआई दुरुपयोगबाट लोकतन्त्र र नागरिक बचत दुवै जोगाउँछ ।',
    },
    rubric: [
      ['Identifies 48-hour election silence deepfakes and senior voice-clone QR scams', 'मौन अवधि डिपफेक र ज्येष्ठ नागरिक लक्षित आवाज क्लोनिङ ठगी औँल्याएको'],
      ['Proposes EC synthetic disclosure rules and wallet cooling-off prompts', 'निर्वाचन खुलासा नियम र वालेट सतर्कता विराम सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3434',
    subject: 'Circular Hardware & Schools',
    marks: 5,
    sourceTitle: 'Digital Nepal E-Waste & School IT Refurbishment',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Certified Corporate Laptop Refurbishment: Equipping Rural School Labs While Cutting E-Waste',
      question:
        'Kathmandu banks, INGOs, and ministries replace thousands of perfectly usable 4-year-old laptops annually—locking them in basement storerooms (*Lilaam* limbo)—while rural public high schools have zero computers. How can certified refurbishment close this gap?',
      introduction:
        'Obsolete government inventory auction rules trap depreciated working PCs in storerooms until batteries swell into toxic e-waste.',
      sections: [
        [
          '1. Bureaucratic Disposal Paralysis',
          '**Storeroom Rot**: Public offices fear audit queries (*Beruju*) when donating depreciated laptops, while rural schools buy fragile ultra-cheap new netbooks.',
        ],
        [
          '2. Circular Refurbishment Pipeline',
          'Amend Financial Procedures Rules allowing **Tax-Deductible Certified Data-Wiped Donations** of 3–5-year-old corporate/government laptops straight to licensed **Nepali Youth Refurbishment Social Enterprises**.',
          'Upgrade donated laptops with SSDs and lightweight open-source educational Linux suites—putting durable lab hardware into rural schools at 20% of new cost.',
        ],
      ],
      conclusion:
        'Streamlined audit-safe disposal and SSD/Linux refurbishment turn corporate hardware turnover into thousands of working rural school computers.',
    },
    ne: {
      title: 'प्रमाणीकृत ल्यापटप पुनःसंस्करण (Refurbishment): इ–वेस्ट घटाउँदै ग्रामीण विद्यालयमा कम्प्युटर ल्याब',
      question:
        'बैंक, सरकारी कार्यालय र आइएनजिओमा ४ वर्ष पुराना काम चल्ने हजारौँ ल्यापटप लिलाम प्रक्रियामा अड्किएर स्टोरमा सडिरहेका छन् भने ग्रामीण विद्यालय कम्प्युटरविहीन छन् । यो खाडल कसरी जोड्ने ?',
      introduction:
        'कठोर लिलाम र बेरुजु डरले काम लाग्ने कम्प्युटर फोहोर बन्नुका साथै ग्रामीण विद्यार्थीको डिजिटल शिक्षा अवसर गुमिरहेको छ ।',
      sections: [
        [
          '१. प्रशासनिक जडता',
          '**स्टोरमा सड्ने प्रविधि**: कार्यालयहरूले लेखापरीक्षणको डरले पुराना ल्यापटप विद्यालयलाई हस्तान्तरण गर्न नसक्दा वर्षौँ थन्किएर इ–वेस्ट बन्छन् ।',
        ],
        [
          '२. चक्रीय पुनःसंस्करण (Refurbishment) मोडल',
          'आर्थिक कार्यविधि नियमावली सुधार गरी सरकारी र कर्पोरेट संस्थाका ३–५ वर्ष पुराना ल्यापटप सुरक्षित डाटा मेटाएर **प्रमाणीकृत युवा रिफर्बिसमेन्ट उद्यम** लाई कर–छुटसहित दान दिन मिल्ने व्यवस्था गर्नुपर्छ ।',
          'ती ल्यापटपमा SSD र हल्का ओपन–स्रोत शैक्षिक लिनक्स राखेर नयाँ मूल्यको २०% लागतमा ग्रामीण विद्यालय ल्याबमा वितरण गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'बेरुजुमुक्त हस्तान्तरण नियम र SSD/लिनक्स स्तरोन्नतिले इ–वेस्ट घटाउँदै ग्रामीण विद्यालयमा टिकाउ कम्प्युटर प्रयोगशाला स्थापना गर्छ ।',
    },
    rubric: [
      ['Critiques audit-fear Lilaam limbo rotting working PCs into e-waste', 'लिलाम र बेरुजु डरले काम लाग्ने कम्प्युटर स्टोरमा थन्किएको औँल्याएको'],
      ['Proposes audit-safe corporate donations to SSD/Linux school refurbishers', 'कर–छुट हस्तान्तरण र SSD/लिनक्स रिफर्बिसमेन्ट मोडल सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3435',
    subject: 'Open-Source Gov IT',
    marks: 5,
    sourceTitle: 'National Digital Governance Standards & Software Licensing',
    sourcePath: ETA_PDF,
    en: {
      title: 'Eliminating Pirated Software in Public Offices via Auditable Open-Source Stacks',
      question:
        'A shocking share of district offices, public hospitals, and schools run cracked, pirated operating systems and office suites—exposing the state to malware backdoors and legal liability. Outline a clean open-source migration.',
      introduction:
        'Running unpatched pirated software on civil-registry and treasury desktops violates legal ethics and opens glaring Trojan security holes.',
      sections: [
        [
          '1. Security & Licensing Risk',
          '**Malware via Cracks**: "Free" activation cracks on treasury/land desktops routinely drop keyloggers and ransomware inside ministries.',
        ],
        [
          '2. Managed Open-Source Transition',
          'Mandate **Open Document Formats (ODF), LibreOffice & Hardened Linux Desktops** across routine clerical and school workstations—zero foreign licensing fees.',
          'Where proprietary enterprise tools are truly required, centralize **Volume Sovereign Licensing Pools** via DoIT rather than leaving field offices installing cracked copies.',
        ],
      ],
      conclusion:
        'Standardizing on auditable open-source desktops and ODF document formats hardens cybersecurity while saving millions in foreign software royalties.',
    },
    ne: {
      title: 'सरकारी कार्यालयबाट पाइरेटेड सफ्टवेयर हटाई सुरक्षित ओपन–स्रोत प्रणालीमा रूपान्तरण',
      question:
        'धेरैजसो जिल्ला कार्यालय, अस्पताल र विद्यालयका कम्प्युटरमा क्र्याक गरिएका पाइरेटेड सफ्टवेयर चल्दा भाइरस र डेटा चोरीको जोखिम उच्च छ । सुरक्षित ओपन–स्रोत प्रणालीमा कसरी रूपान्तरण गर्ने ?',
      introduction:
        'सरकारी अभिलेख राख्ने डेस्कटपमै अवैध सफ्टवेयर र क्र्याक टुल चलाउनु कानुनी मर्यादाविपरीत हुनुका साथै साइबर हमलाको खुला निम्तो हो ।',
      sections: [
        [
          '१. पाइरेसीको सुरक्षा र कानुनी खतरा',
          '**क्र्याक सफ्टवेयरमा मालवेयर**: निःशुल्क सक्रिय बनाउने क्र्याक फाइलसँगै पासवर्ड चोर्ने स्पाइवेयर र र्‍यानसमवेयर कार्यालयको नेटवर्कमा छिर्ने गर्छन् ।',
        ],
        [
          '२. व्यवस्थित ओपन–स्रोत रूपान्तरण',
          'सामान्य प्रशासनिक र विद्यालय कम्प्युटरमा विदेशी लाइसेन्स शुल्क नलाग्ने **हार्डेन्ड लिनक्स (Linux), लिब्रेअफिस र खुला कागजात ढाँचा (ODF)** अनिवार्य गर्नुपर्छ ।',
          'अपरिहार्य स्वामित्व सफ्टवेयरका लागि जिल्ला स्तरमा पाइरेसी छोडेर सूचना प्रविधि विभागमार्फत एकीकृत सस्तो **केन्द्रीय भोल्युम लाइसेन्स** लिनुपर्छ ।',
        ],
      ],
      conclusion:
        'खुला–स्रोत डेस्कटप र एकीकृत लाइसेन्स नीतिले सरकारी कार्यालयको साइबर जोखिम घटाउँदै विदेशी मुद्रा बचत गर्छ ।',
    },
    rubric: [
      ['Links pirated OS/office cracks directly to malware/Trojan vulnerabilities', 'क्र्याक पाइरेसीबाट मालवेयर र सुरक्षा भ्वाङ पर्ने जोखिम देखाएको'],
      ['Advocates ODF/LibreOffice/Linux desktops plus centralized DoIT licenses', 'लिब्रेअफिस/लिनक्स मानक र केन्द्रीय लाइसेन्स पूल सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3436',
    subject: 'Mountain Telecom Policy',
    marks: 5,
    sourceTitle: 'NTA Regulatory Framework & LEO Satellite Broadband',
    sourcePath: ETA_PDF,
    en: {
      title: 'LEO Satellite Constellations vs Himalayan Fiber: Smart Regulation for Remote Valleys',
      question:
        'Stringing terrestrial fiber across Upper Mustang, Dolpa, and Humla cliffs snaps every landslide season. Evaluate how Nepal should regulate Low-Earth-Orbit (LEO) satellite internet without undermining domestic telcos.',
      introduction:
        'LEO satellite terminals deliver 100+ Mbps low-latency links instantly to remote ridges—yet licensing inertia and cross-border spectrum worries keep them stuck in grey limbo.',
      sections: [
        [
          '1. Geography vs Telecom Economics',
          '**Unprofitable Mountain Towers**: Building diesel-backed cellular towers over 4,000m valleys rarely recoups capex, leaving trekking routes and rural clinics offline.',
        ],
        [
          '2. Sovereign Gateway Licensing Model',
          'Allow **NTA-Licensed LEO Satellite Operators** strictly conditional on **Domestic Ground Gateway Interconnects, Lawful Interception & Nepalese Billing Compliance**.',
          'Subsidize shared **LEO Terminal Community Backhaul** solely for off-fiber mountain schools, health posts, and Everest/Annapurna rescue stations rather than urban homes.',
        ],
      ],
      conclusion:
        'Requiring domestic ground gateways lets LEO satellites bridge mountain connectivity gaps cleanly without eroding regulatory sovereignty.',
    },
    ne: {
      title: 'हिमाली उपत्यकामा भू–उपग्रह इन्टरनेट (LEO Satellite) बनाम फाइबर: सन्तुलित नियमन नीति',
      question:
        'उपल्लो मुस्ताङ, डोल्पा र हुम्लामा पहिरोले बारम्बार फाइबर चुँडिने र टावर महँगो हुने समस्या छ । स्वदेशी दूरसञ्चार र सुरक्षामा आँच नआउने गरी LEO स्याटेलाइट इन्टरनेट कसरी नियमन गर्ने ?',
      introduction:
        'न्यून–कक्ष स्याटेलाइट (LEO) प्रविधिले दुर्गम हिमाली बस्तीमा तुरुन्त उच्च गतिको इन्टरनेट दिन सक्ने भए पनि स्पष्ट लाइसेन्स नीति अभावले प्रयोग अन्योलमा छ ।',
      sections: [
        [
          '१. हिमाली दूरसञ्चार अर्थशास्त्र',
          '**अव्यावहारिक टावर लागत**: ४,००० मिटरमाथि सौर्य–ब्याट्रीसहित टावर राख्दा आम्दानीले खर्च नधान्ने हुँदा दुर्गम बस्ती अफलाइन छन् ।',
        ],
        [
          '२. सार्वभौम गेटवे आधारित इजाजत मोडल',
          'दूरसञ्चार प्राधिकरण (NTA) बाट **स्वदेशमै ग्राउन्ड गेटवे राख्ने, कर र सुरक्षा कानुन मान्ने सर्तमा** मात्र LEO अपरेटरलाई इजाजत दिनुपर्छ ।',
          'सहरमा होइन, फाइबर नपुगेका दुर्गम विद्यालय, स्वास्थ्य चौकी र हिमाली उद्धार केन्द्रमा RTDF बाट साझा **LEO ब्याकहल टर्मिनल** अनुदान दिनुपर्छ ।',
        ],
      ],
      conclusion:
        'स्वदेशी ग्राउन्ड गेटवे र दुर्गम सार्वजनिक ब्याकहल सर्तसहितको इजाजतले हिमाली डिजिटल खाडल छिटो पुर्छ ।',
    },
    rubric: [
      ['Contrasts landslide-snapped cliff fiber vs unprofitable 4000m towers', 'पहिरोले फाइबर चुँडिने र ४००० मिटर टावरको उच्च लागत देखाएको'],
      ['Mandates domestic ground gateways + targeted off-fiber school/clinic subsidy', 'स्वदेशी ग्राउन्ड गेटवे सर्त र दुर्गम विद्यालय ब्याकहल अनुदान सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3437',
    subject: 'Intelligent Transport Systems',
    marks: 5,
    sourceTitle: 'Kathmandu Intelligent Traffic Signal & ANPR Modernization',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Smart Synchronized Traffic Signals & Automated ANPR Enforcement in Kathmandu',
      question:
        'Kathmandu’s intersections still depend on traffic constables whistling amid exhaust fumes while broken traffic lights blink erratically. Explain how sensor-synchronized signals and ANPR cameras improve urban flow and transparency.',
      introduction:
        'Manual junction whistling creates asymmetric gridlock—trapping ambulance lanes on red because adjoining intersections cannot talk to each other.',
      sections: [
        [
          '1. Limits of Unconnected Junctions',
          '**Dumb Timers & Fume Exposure**: Isolated fixed-timer lights worsen jams when rush-hour volumes flip directions, harming police officers’ respiratory health.',
        ],
        [
          '2. Adaptive ITS & Automated Enforcement',
          'Deploy **Adaptive Area Traffic Control (ATC) Radar Loops** dynamically syncing green waves across Ring Road and Maitighar–Koteshwor corridors.',
          'Install **Automated Number Plate Recognition (ANPR) Red-Light & Lane Cameras** issuing tamper-proof SMS e-challans—eliminating roadside bribery disputes.',
        ],
      ],
      conclusion:
        'Adaptive radar-synced signals and ANPR e-challans free traffic officers from toxic smoke while clearing cross-city bottlenecks.',
    },
    ne: {
      title: 'स्मार्ट ट्राफिक सिग्नल र स्वचालित नम्बर प्लेट पहिचान (ANPR): काठमाडौँको जाम र पारदर्शिता सुधार',
      question:
        'काठमाडौँका चोकमा अझै ट्राफिक प्रहरीले धुवाँमा उभिएर सिट्ठी फुक्नुपर्ने र बत्तीहरू आपसमा समन्वय नहुने समस्या छ । सेन्सर–आधारित स्मार्ट सिग्नल र ANPR क्यामेराले यातायात कसरी सुधार्छ ?',
      introduction:
        'चोकचोकमा आपसी समन्वयबिनाको सिग्नल वा म्यानुअल नियन्त्रणले एउटै लेनमा लामो जाम लगाउने र प्रहरीको स्वास्थ्य बिगार्ने गरेको छ ।',
      sections: [
        [
          '१. असंगठित चोक नियन्त्रणको कमजोरी',
          '**एक्लै चल्ने टाइमर र स्वास्थ्य हानि**: सवारी चापअनुसार समय नबदलिने बत्तीले जाम झन् बढाउँछ र सडकमै उभिने प्रहरी धूलो–धुवाँको सिकार हुन्छन् ।',
        ],
        [
          '२. अनुकूली ITS र स्वचालित जरिवाना',
          'रिङरोड र मुख्य करिडोरमा सवारी चाप नाप्ने **राडार सेन्सरयुक्त अनुकूली ट्राफिक नियन्त्रण (ATC)** जडान गरी हरियो बत्तीको तरङ्ग (Green Wave) मिलाउनुपर्छ ।',
          'रातो बत्ती र लेन उल्लंघनमा **ANPR क्यामेराबाट सिधै मोबाइलमा ई–चलान** पठाउँदा सडकको विवाद र मोलमोलाइ समाप्त हुन्छ ।',
        ],
      ],
      conclusion:
        'आपसमा जोडिएका स्मार्ट सिग्नल र ANPR ई–चलानले सहरको ट्राफिक गति बढाउँदै प्रहरीलाई विषालु धुवाँबाट मुक्त गर्छन् ।',
    },
    rubric: [
      ['Links isolated timers and whistle policing to gridlock and constable lung harm', 'एक्लो टाइमर र सिट्ठी नियन्त्रणले जाम र प्रहरी स्वास्थ्य बिग्रने देखाएको'],
      ['Proposes adaptive ATC radar green waves + ANPR SMS e-challans', 'अनुकूली राडार सिग्नल र ANPR ई–चलान सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3438',
    subject: 'Biometric Privacy',
    marks: 5,
    sourceTitle: 'National ID (*Rastriya Parichayapatra*) Data Protection',
    sourcePath: CONST_PDF,
    en: {
      title: 'Protecting Biometrics in Nepal’s National ID (*Rastriya Parichayapatra*) Against Leaks & Exclusion',
      question:
        'As Nepal mandates National ID (*NIN*) linkage across passports, banking, pensions, and SIM cards, civil-society groups raise alarms over biometric exclusion and centralized surveillance risks. Recommend privacy-by-design safeguards.',
      introduction:
        'Unlike a stolen password, a compromised fingerprint or iris template can never be revoked or reset across a citizen’s lifetime.',
      sections: [
        [
          '1. Biometric & Centralization Risks',
          '**Authentication Failure & Mission Creep**: Manual laborers and seniors with worn fingerprints fail biometric checks for social allowances, while unchecked API sharing risks surveillance profiling.',
        ],
        [
          '2. Privacy-by-Design Architecture',
          'Enact an independent **Data Protection Authority (DPA)** mandating **Tokenized Virtual IDs (VIDs)**—so banks verify identity without storing raw NIN numbers or biometrics.',
          'Guarantee frictionless **Non-Biometric Offline Fallback (PIN/OTP/Face+Human Verification)** so elders with faded fingerprints never lose pension payouts.',
        ],
      ],
      conclusion:
        'Tokenized Virtual IDs, an independent Data Protection Authority, and fail-safe pension fallbacks safeguard both digital speed and fundamental privacy.',
    },
    ne: {
      title: 'राष्ट्रिय परिचयपत्र (NIN) मा बायोमेट्रिक गोपनीयता र नागरिक बहिष्करण सुरक्षा',
      question:
        'राहदानी, बैंक, पेन्सन र सिमकार्डमा राष्ट्रिय परिचयपत्र अनिवार्य हुँदै जाँदा औँठाछाप नमिल्ने ज्येष्ठ नागरिक सेवाबाट वञ्चित हुने र केन्द्रीकृत डेटा चुहावटको जोखिम देखिएको छ । ‘गोपनीयता–आधारित डिजाइन’ का उपाय लेख्नुहोस् ।',
      introduction:
        'पासवर्ड बदल्न सकिन्छ तर एकपटक बायोमेट्रिक औँठाछाप वा आँखाको नमुना चोरिएमा जीवनभर बदल्न नसकिने हुँदा उच्चतम कानुनी र प्राविधिक सुरक्षा चाहिन्छ ।',
      sections: [
        [
          '१. बायोमेट्रिक र केन्द्रीकरणका जोखिम',
          '**सेवा बहिष्करण र निगरानी खतरा**: खेत–ज्याला मजदुर र वृद्धको औँलाको रेखा मेटिँदा भत्ता रोकिने र अनियन्त्रित एपीआई पहुँचले नागरिक प्रोफाइलिङ हुने डर छ ।',
        ],
        [
          '२. गोपनीयता–सुरक्षित (Privacy-by-Design) संरचना',
          'स्वतन्त्र **डेटा संरक्षण प्राधिकरण** गठन गरी बैंक–टेलिकमलाई मूल नम्बरको सट्टा **टोकनाइज्ड भर्चुअल आईडी (VID)** बाट मात्र प्रमाणीकरण दिने नियम बनाइनुपर्छ ।',
          'औँठाछाप नमिल्ने वृद्ध र मजदुरको सेवा नरोक्न **ओटीपी/पिन वा वडा प्रमाणीकरण वैकल्पिक प्रणाली** सधैँ खुला राख्नुपर्छ ।',
        ],
      ],
      conclusion:
        'स्वतन्त्र डेटा प्राधिकरण, टोकनाइज्ड भर्चुअल आईडी र बायोमेट्रिक असफल हुँदाको वैकल्पिक व्यवस्थाले राष्ट्रिय परिचयपत्रलाई सुरक्षित र समावेशी बनाउँछ ।',
    },
    rubric: [
      ['Notes irrevocable biometric leaks and worn-fingerprint elder pension lockouts', 'बायोमेट्रिक बदल्न नमिल्ने खतरा र वृद्धको औँठाछाप असफलता देखाएको'],
      ['Proposes independent DPA, tokenized Virtual IDs, and non-biometric fallbacks', 'डेटा संरक्षण प्राधिकरण, भर्चुअल आईडी र वैकल्पिक प्रमाणीकरण सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3439',
    subject: 'Land Registry Security',
    marks: 5,
    sourceTitle: 'Department of Land Management & Tamper-Proof *Malpot* Logs',
    sourcePath: GG_PDF,
    en: {
      title: 'Immutable Cryptographic Audit Logs to Stop *Malpot* (Land-Registry) Record Tampering',
      question:
        'High-profile land-grabbing scandals (*Lalita Niwas*, fake *Guthi* transfers) exploit unauthorized silent edits inside *Malpot* office ledgers and software logs. How do cryptographic tamper-evident logs secure land titles?',
      introduction:
        'Digitizing paper *Dhadda* registries without immutable audit trails simply lets insiders alter database rows electronically.',
      sections: [
        [
          '1. Vulnerability of Editable Databases',
          '**Silent Insider Edits**: Without cryptographic hash-chaining, corrupt database admins or coerced clerks can back-date parcel splits or overwrite public *Parti* status.',
        ],
        [
          '2. Tamper-Evident Land Ledger Design',
          'Anchor every *Malpot* mutation inside an **Append-Only Cryptographic Hash-Chained Audit Log** mirrored automatically to Supreme Court/CIAA observer nodes—making silent backdating mathematically detectable.',
          'Send **Instant Real-Time SMS & Nagarik App Alerts** to registered owners whenever *anyone* queries or modifies their *Kitta* record.',
        ],
      ],
      conclusion:
        'Append-only cryptographic ledger hashes plus instant owner SMS notifications lock Nepal’s *Malpot* titles against silent insider fraud.',
    },
    ne: {
      title: 'मालपोत अभिलेख छेडछाड रोक्न अपरिवर्तनीय क्रिप्टोग्राफिक अडिट लग (Tamper-Proof Malpot)',
      question:
        'सरकारी तथा गुठी जग्गा हिनामिना काण्डहरूले मालपोतको ढड्डा र सफ्टवेयर भित्रबाटै गोप्य सच्याइ हुने जोखिम उजागर गरेका छन् । क्रिप्टोग्राफिक अपरिवर्तनीय लगले जग्गाधनीको हक कसरी सुरक्षित गर्छ ?',
      introduction:
        'कागजी ढड्डालाई साधारण डेटाबेसमा सार्दैमा किर्ते रोकिँदैन; यदि भित्री प्रशासकले नै पछाडिको मिति राखेर डाटा बदल्न सक्छ भने डिजिटल जोखिम झन् बढ्छ ।',
      sections: [
        [
          '१. सच्याउन मिल्ने डेटाबेसको कमजोरी',
          '**भित्री गोप्य हेरफेर**: ह्यास–चेनिङ नभएको प्रणालीमा मिलिभगतमा सार्वजनिक पर्ती जग्गा व्यक्तिका नाममा सार्ने वा मिति सच्याउने काम पत्ता लाग्न वर्षौँ लाग्छ ।',
        ],
        [
          '२. छेडछाड–असम्भव अभिलेख प्रणाली',
          'मालपोतको हरेक कित्ताकाट र नामसारीलाई **थप्न मात्र मिल्ने क्रिप्टोग्राफिक ह्यास–चेन लग (Append-Only Ledger)** मा बाँधी बाह्य निगरानी नोडमा मिरर गर्नुपर्छ ।',
          'जग्गाधनीको कित्ता कसैले हेर्नासाथ वा प्रक्रिया चल्नासाथ **तत्काल एसएमएस र नागरिक एप अलर्ट** जाने व्यवस्था गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'ह्यास–चेन अपरिवर्तनीय लग र जग्गाधनीलाई तुरुन्त मोबाइल सूचना जाने व्यवस्थाले मालपोतको जग्गा किर्तेलाई प्राविधिक रूपमा असम्भव बनाउँछ ।',
    },
    rubric: [
      ['Warns editable database rows allow insider backdating like paper Dhadda scams', 'सच्याउन मिल्ने डेटाबेसबाट भित्री मिति छेडछाड हुन सक्ने देखाएको'],
      ['Proposes append-only cryptographic hash logs + instant owner SMS alerts', 'ह्यास–चेन लग र जग्गाधनीलाई तत्काल एसएमएस अलर्ट सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3440',
    subject: 'GovTech Ecosystem',
    marks: 5,
    sourceTitle: 'Ethical Hacking & Public Bug-Bounty Incentives',
    sourcePath: ETA_PDF,
    en: {
      title: 'Empowering Nepali Youth Ethical Hackers: Safe-Harbor GovTech Bug-Bounty Programs',
      question:
        'Talented young Nepali researchers frequently discover fatal flaws in government portals—only to face police arrest threats instead of gratitude when reporting them. Why does Nepal need a formal Safe-Harbor Bug-Bounty policy?',
      introduction:
        'Criminalizing responsible vulnerability disclosure blinds public agencies while foreign malicious actors exploit those exact bugs silently.',
      sections: [
        [
          '1. Chilling Effect of Punitive Responses',
          '**Brain-Drain & Silent Exploits**: Under vague Electronic Transactions Act misuse clauses, well-meaning Nepali white-hat hackers get treated like criminals and leave to hunt bounties for US/EU firms.',
        ],
        [
          '2. Coordinated Vulnerability Disclosure (CVD)',
          'Issue an official **National Safe-Harbor CVD & Bug-Bounty Policy** shielding good-faith researchers who report flaws responsibly via `security.gov.np`.',
          'Fund tiered cash bounties and civic Hall-of-Fame recognitions turning thousands of Nepali CS students into proactive defenders of the digital state.',
        ],
      ],
      conclusion:
        'Legal Safe-Harbor disclosure rules transform Nepal’s bright young hackers from alienated bystanders into patriotic frontline cyber defenders.',
    },
    ne: {
      title: 'नेपाली युवा इथिकल ह्याकर प्रवर्द्धन: सुरक्षित बग–बाउन्टी (Safe-Harbor Bug-Bounty) नीति',
      question:
        'नेपाली युवा अनुसन्धानकर्ताले सरकारी पोर्टलको सुरक्षा कमजोरी पत्ता लगाएर जानकारी दिँदासमेत उल्टै पक्राउको डर भोग्नुपर्ने अवस्था छ । राज्यले ‘सेफ–हार्बर बग–बाउन्टी’ नीति किन लागू गर्नुपर्छ ?',
      introduction:
        'जिम्मेवार सुरक्षा खोजकर्तालाई अपराधी सरह व्यवहार गर्दा स्वदेशी युवा विदेश पलायन हुन्छन् भने विदेशी ह्याकरले त्यही प्वालको फाइदा उठाइरहन्छन् ।',
      sections: [
        [
          '१. दण्डात्मक रवैयाको नकारात्मक असर',
          '**असहिष्णु कानुन र पलायन**: विद्युतीय कारोबार ऐनको अस्पष्ट दफाले इमानदार ह्वाइट–ह्याट ह्याकरसमेत डराएर विदेशी कम्पनीका लागि मात्र काम गर्न थालेका छन् ।',
        ],
        [
          '२. समन्वित कमजोरी खुलासा (CVD) नीति',
          'असली नियतले कमजोरी पत्ता लगाई आधिकारिक पोर्टलमार्फत जानकारी दिने अनुसन्धानकर्तालाई मुद्दा नलाग्ने **‘राष्ट्रिय सेफ–हार्बर र बग–बाउन्टी नीति’** जारी गर्नुपर्छ ।',
          'कमजोरीको गम्भीरता हेरी उचित नगद पुरस्कार र राष्ट्रिय सम्मान दिँदा हजारौँ नेपाली आईटी विद्यार्थी राज्यको साइबर रक्षक बन्छन् ।',
        ],
      ],
      conclusion:
        'सेफ–हार्बर सुरक्षा ग्यारेन्टी र बग–बाउन्टी प्रोत्साहनले नेपाली युवा प्रतिभाको शक्ति राज्यको डिजिटल सुरक्षामा जोड्छ ।',
    },
    rubric: [
      ['Critiques ETA arrest chill driving ethical hackers abroad while bugs stay open', 'इथिकल ह्याकरमाथिको कारबाही डरले प्रतिभा बाहिरिने र कमजोरी बाँकी रहने देखाएको'],
      ['Proposes national Safe-Harbor disclosure policy and tiered student bounties', 'सेफ–हार्बर खुलासा नीति र बग–बाउन्टी पुरस्कार सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3441',
    subject: 'Migrant Digital Health',
    marks: 5,
    sourceTitle: 'Foreign Employment Board & Migrant Mental Health Tele-Support',
    sourcePath: CONST_PDF,
    en: {
      title: 'Anonymous Tele-Psychiatry & Multilingual Tele-Health Hubs for Migrant Workers Abroad',
      question:
        'Over three Nepali migrant workers return home in coffins every day—many due to sudden cardiac arrest, heat exhaustion, or silent depression/suicide inside Gulf/Malaysian labor camps. How can Nepal deploy Tele-Health abroad?',
      introduction:
        'Long shifts, confiscated passports, and language barriers keep isolated workers inside Qatar, UAE, and Malaysia out of local psychiatric and GP clinics.',
      sections: [
        [
          '1. Health Isolation in Host Countries',
          '**Language & Fear**: Migrants fear employer termination or deportation if they admit severe insomnia, depression, or chest pain to company camp medics.',
        ],
        [
          '2. 24/7 Embassy-Linked Tele-Medicine',
          'Use **Foreign Employment Welfare Fund** interest to operate a **24/7 Encrypted Nepali/Maithili/Tamang Tele-Psychiatry & Cardiology App/WhatsApp Clinic** staffed by doctors at Patan/TUTH.',
          'Connect urgent high-risk medical triage directly to Labor Attachés inside Nepali embassies for swift hospital intervention.',
        ],
      ],
      conclusion:
        'Confidential mother-tongue tele-psychiatry funded by migrant welfare pools brings compassionate Nepali doctors straight into Gulf dormitories.',
    },
    ne: {
      title: 'विदेशिएका नेपाली श्रमिकका लागि गोपनीय टेलि–मनोचिकित्सा र स्वास्थ्य सेवा',
      question:
        'खाडी र मलेसियाबाट दैनिक औसत तीनभन्दा बढी नेपाली श्रमिक बाकसमा फर्किरहेका छन्, जसमा हृदयाघात र गोप्य मानसिक तनाव/आत्महत्या प्रमुख छन् । टेलि–हेल्थले प्रवासी श्रमिकको ज्यान कसरी जोगाउन सक्छ ?',
      introduction:
        'भाषा नबुझ्ने, कम्पनीले निकाल्ने डर र लामो ड्युटीका कारण श्रमिकहरू विदेशमा गम्भीर डिप्रेसन र रक्तचापको उपचारबाट वञ्चित रहन्छन् ।',
      sections: [
        [
          '१. प्रवासमा स्वास्थ्य विच्छेद',
          '**भाषा र रोजगारी गुम्ने भय**: मानसिक तनाव वा छाती दुख्ने समस्या कम्पनी क्लिनिकमा भन्दा भिसा रद्द हुने डरले श्रमिकले रोग लुकाउँछन् ।',
        ],
        [
          '२. २४ घण्टे दूतावास–सम्बद्ध टेलि–क्लिनिक',
          'वैदेशिक रोजगार कल्याणकारी कोषको रकमबाट **२४ घण्टे गोप्य नेपाली/मातृभाषा टेलि–मनोचिकित्सा र मुटुरोग परामर्श सेवा** सञ्चालन गर्नुपर्छ ।',
          'गम्भीर अवस्था पहिचान भएमा सिधै नेपाली दूतावासका श्रम सहचारीमार्फत अस्पताल भर्ना र उद्धार समन्वय गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'श्रमिककै कल्याणकारी कोषबाट चल्ने गोपनीय मातृभाषा टेलि–मेडिसिनले प्रवासी श्रमिकको एक्लोपन र अकाल मृत्यु घटाउन निर्णायक भूमिका खेल्छ ।',
    },
    rubric: [
      ['Links language fear and deportation anxiety to silent cardiac/suicide deaths', 'भाषा र काम गुम्ने डरले श्रमिकले रोग लुकाउँदा मृत्यु बढेको देखाएको'],
      ['Proposes Foreign Employment Fund 24/7 encrypted tele-psychiatry via embassies', 'कल्याणकारी कोषबाट २४ घण्टे टेलि–मनोचिकित्सा र दूतावास समन्वय सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3442',
    subject: 'Smart Water Utilities',
    marks: 5,
    sourceTitle: 'Urban Water Telemetry & Non-Revenue Water (NRW) Control',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Digital Water-Quality Telemetry & Leak Detection to Cut 35%+ Non-Revenue Water Losses',
      question:
        'Across Kathmandu Upatyaka Khanepani Limited (KUKL) and regional water boards, over 35% of treated *Melamchi* and river water vanishes through broken underground leaks while sewage infiltrates empty pipes. How does smart telemetry fix this?',
      introduction:
        'Intermittent negative pressure inside rusty century-old pipes sucks surrounding sewer filth right into municipal tap water whenever supply switches off.',
      sections: [
        [
          '1. Twin Leaks & Contamination Cycle',
          '**Blind Underground Networks**: Utilities cannot locate silent pipe ruptures beneath asphalt roads and only learn about fecal E. coli spikes after cholera cases erupt.',
        ],
        [
          '2. District Metered Areas (DMAs) & Chlorine Sensors',
          'Divide urban pipes into **Smart District Metered Areas (DMAs)** fitted with real-time pressure loggers and acoustic leak detectors to drop NRW below 15%.',
          'Install continuous **Online Residual-Chlorine & Turbidity Sensors** at reservoir outlets publishing daily tap-water safety maps publicly.',
        ],
      ],
      conclusion:
        'DMA pressure telemetry and public online chlorine sensors deliver clean, pressurized water while saving millions of liters lost underground.',
    },
    ne: {
      title: 'स्मार्ट खानेपानी टेलिमेट्री: ३५% चुहावट नियन्त्रण र पाइपभित्रको ढल प्रदूषण जाँच',
      question:
        'मेलम्ची र सहरी खानेपानी प्रणालीमा ३५% भन्दा बढी सफा पानी पुराना पाइपबाट चुहिएर खेर गइरहेको छ भने दबाब घट्दा ढल भित्र पस्ने खतरा छ । डिजिटल टेलिमेट्री र DMA प्रविधिले यो समस्या कसरी समाधान गर्छ ?',
      introduction:
        'पुरानो र अनियमित आपूर्ति प्रणालीमा पाइप रित्तो हुँदा नकारात्मक चापले वरपरको ढल र हिलो तानेर धारामा पुर्‍याउने गम्भीर स्वास्थ्य जोखिम रहन्छ ।',
      sections: [
        [
          '१. चुहावट र प्रदूषणको दोहोरो चक्र',
          '**अदृश्य भूमिगत क्षय**: कालोपत्रेमुनि कहाँ पाइप फुटेको छ र कुन टोलमा क्लोरिन घटेको छ भन्ने वास्तविक–समय तथ्याङ्क निकायहरूसँग छैन ।',
        ],
        [
          '२. स्मार्ट DMA र क्लोरिन सेन्सर समाधान',
          'सहरलाई साना **स्मार्ट डिस्ट्रिक्ट मिटर क्षेत्र (DMA)** मा बाँडी दबाब सेन्सर र ध्वनि चुहावट पत्ता लगाउने यन्त्रबाट पानी क्षति १५% मुनि झार्नुपर्छ ।',
          'ट्याङ्की र वितरण बिन्दुमा **अनलाइन क्लोरिन र धमिलोपना सेन्सर** राखी खानेपानीको शुद्धता नक्सा सार्वजनिक गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'स्मार्ट DMA दबाब अनुगमन र अनलाइन क्लोरिन सेन्सरले भूमिगत पानी चुहावट रोकी धाराबाटै सुरक्षित खानेपानी सुनिश्चित गर्छ ।',
    },
    rubric: [
      ['Explains intermittent-pipe negative pressure sucking sewage into taps', 'पाइप खाली हुँदाको नकारात्मक चापले ढल पानीमा मिसिने विज्ञान स्पष्ट पारेको'],
      ['Proposes Smart DMAs + acoustic leak sensors + live online chlorine sensors', 'स्मार्ट DMA, ध्वनि चुहावट पत्ता र अनलाइन क्लोरिन सेन्सर सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3443',
    subject: 'Telecom Integrity',
    marks: 5,
    sourceTitle: 'NTA Telecom Revenue Protection & Anti-Spoofing Rules',
    sourcePath: ETA_PDF,
    en: {
      title: 'Crushing Illegal VoIP SIM-Box Bypass & Caller-ID Spoofing Under NTA Oversight',
      question:
        'Illegal international call-bypass syndicates (*SIM-Box* hubs) rob Nepal Telecom and state coffers of millions in termination revenue while spoofing local Nepali numbers for bank OTP scams. Propose technical and regulatory defenses.',
      introduction:
        'Routing overseas voice calls covertly over local prepaid SIM cards strips telecom tax revenues and blinds law enforcement tracing international fraud.',
      sections: [
        [
          '1. Telecom Fraud Mechanics',
          '**Anonymous Bulk SIMs**: Syndicates abuse loose biometric KYC verification at corner *Kirana* SIM resellers to load 64-port GSM gateways inside rented flats.',
        ],
        [
          '2. AI Pattern Detection & STIR/SHAKEN',
          'Mandate **Real-Time AI Call-Behavior Analytics** inside NTC/Ncell switches automatically flagging static IMEIs making non-stop outbound local bursts from one cell tower.',
          'Adopt **STIR/SHAKEN Caller-ID Cryptographic Authentication** plus strict 2-SIM-per-NIN caps via live *Rastriya Parichayapatra* KYC.',
        ],
      ],
      conclusion:
        'Biometric NIN SIM caps, switch-level AI anomaly blocks, and STIR/SHAKEN authentication eradicate VoIP bypass and spoofed bank calls.',
    },
    ne: {
      title: 'अवैध भीओआईपी (VoIP) सिम–बक्स बाइपास र नक्कली कलर–आईडी स्पुफिङ नियन्त्रण',
      question:
        'अवैध सिम–बक्समार्फत अन्तर्राष्ट्रिय कल बाइपास हुँदा दूरसञ्चार राजस्व गुम्नुका साथै नेपाली नम्बरकै नक्कल गरी बैंक ओटीपी ठगी बढेको छ । प्राधिकरण (NTA) र सेवाप्रदायकले कस्तो प्राविधिक नियमन गर्नुपर्छ ?',
      introduction:
        'फितलो सिमकार्ड केवाईसीको फाइदा उठाउँदै कोठामा दर्जनौँ सिम हालेर अन्तर्राष्ट्रिय कल चोर्ने र नम्बर स्पुफ गर्ने अपराध प्रविधिबाटै रोक्नुपर्छ ।',
      sections: [
        [
          '१. दूरसञ्चार ठगीका संयन्त्र',
          '**अवैध सिम संकलन**: किराना पसलबाट अर्काको नागरिकतामा निकालिएका सयौँ सिमकार्ड अवैध सिम–बक्स उपकरणमा प्रयोग हुन्छन् ।',
        ],
        [
          '२. एआई पहिचान र प्रमाणीकरण प्रविधि',
          'टेलिकम स्विचमै **एआई कल–व्यवहार विश्लेषण** राखी एउटै टावर र स्थिर IMEI बाट लगातार स्थानीय कल मात्र गर्ने सिम स्वतः ब्लक गर्नुपर्छ ।',
          'राष्ट्रिय परिचयपत्रमा आधारित कडा सिम–केवाईसी सीमा र **STIR/SHAKEN क्रिप्टोग्राफिक कलर–आईडी प्रमाणीकरण** लागू गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'कडा बायोमेट्रिक सिम सीमा र एआई–आधारित स्विच निगरानीले कल बाइपास राजस्व चुहावट र नक्कली बैंक कल ठगी रोक्छ ।',
    },
    rubric: [
      ['Links lax corner-shop SIM KYC to 64-port SIM-box bypass and OTP spoofing', 'फितलो सिम केवाईसीलाई सिम–बक्स बाइपास र ओटीपी ठगीसँग जोडेको'],
      ['Proposes switch-level AI anomaly auto-blocks + STIR/SHAKEN + NIN SIM caps', 'एआई स्वचालित ब्लक, STIR/SHAKEN र परिचयपत्र सिम सीमा सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3444',
    subject: 'Applied Engineering',
    marks: 5,
    sourceTitle: 'University Fab-Labs & Domestic Prototyping Ecosystems',
    sourcePath: SO_PDF,
    en: {
      title: 'University Fab-Labs & 3D-Printed Medical/Agri Spare-Part Prototyping in Nepal',
      question:
        'Hospitals and factories wait months for imported plastic gears, incubator brackets, or sensor housings costing pennies to manufacture locally. How can regional Fab-Labs empower domestic hardware prototyping?',
      introduction:
        'Modern CNC routers, SLA resin 3D printers, and PCB mills turn engineering campuses into rapid spare-parts factories for local clinics and startups.',
      sections: [
        [
          '1. Hardware Dependency on Tiny Parts',
          '**Idle Machinery Over Pennies**: Public district hospitals discard expensive lab centrifuges or ventilators solely because one small plastic latch broke.',
        ],
        [
          '2. Provincial Fab-Lab Network',
          'Establish open **Provincial Fab-Labs & Makerspaces** inside public engineering campuses (Dharan, Pokhara, Lamahi, Dhangadhi) equipped with 3D printers, laser cutters, and PCB fabrication.',
          'Reward engineering students for **Reverse-Engineering Non-Patented Medical & Agricultural Spare Parts** directly for nearby provincial hospitals and SMEs.',
        ],
      ],
      conclusion:
        'Accessible provincial Fab-Labs train hands-on hardware engineers while rescuing public hospitals from minor spare-part downtime.',
    },
    ne: {
      title: 'विश्वविद्यालय फ्याब–ल्याब (Fab-Labs) र ३डी–प्रिन्टेड मेडिकल/कृषि स्पेयर पार्ट्स निर्माण',
      question:
        'सामान्य प्लास्टिक गियर वा सेन्सर खोल भाँचिँदा अस्पतालका महँगा मेसिन र कृषि उपकरण महिनौँ थन्किने गरेका छन् । प्रादेशिक फ्याब–ल्याब र ३डी प्रिन्टिङले स्वदेशी प्रविधि उत्पादन कसरी बढाउन सक्छ ?',
      introduction:
        'आधुनिक ३डी प्रिन्टर, सीएनसी र पीसीबी मिलले इन्जिनियरिङ कलेजलाई सैद्धान्तिक कक्षाबाट स्थानीय उद्योग र अस्पतालको समस्या सुल्झाउने कार्यशालामा बदल्छन् ।',
      sections: [
        [
          '१. सानो पार्ट्समाथिको परनिर्भरता',
          '**सानो पुर्जा अभावमा ठूलो क्षति**: एक टुक्रा प्लास्टिक वा बन्धक भाँचिएकै कारण जिल्ला अस्पतालका उपकरण बेकम्मा बन्ने गर्छन् ।',
        ],
        [
          '२. प्रादेशिक फ्याब–ल्याब सञ्जाल',
          'धरान, पोखरा, लमही र धनगढीका सरकारी इन्जिनियरिङ क्याम्पसमा ३डी प्रिन्टर र लेजर कटरयुक्त **खुला प्रादेशिक फ्याब–ल्याब** स्थापना गर्नुपर्छ ।',
          'विद्यार्थीलाई स्थानीय अस्पताल र कृषि मिलका साधारण पार्ट्स र प्रोटोटाइप बनाउने **व्यावहारिक क्रेडिट प्रोजेक्ट** सँग जोड्नुपर्छ ।',
        ],
      ],
      conclusion:
        'प्रादेशिक फ्याब–ल्याबले नेपाली इन्जिनियरिङ शिक्षालाई व्यावहारिक बनाउँदै साना उपकरण र पार्ट्समा स्वावलम्बन बढाउँछ ।',
    },
    rubric: [
      ['Notes expensive hospital machines sidelined by tiny broken plastic parts', 'सानो प्लास्टिक पुर्जाको अभावमा महँगा उपकरण थन्किएको समस्या देखाएको'],
      ['Proposes provincial university Fab-Labs building open medical/agri spares', 'प्रादेशिक विश्वविद्यालय फ्याब–ल्याब र स्वदेशी स्पेयर प्रोटोटाइपिङ सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3445',
    subject: 'Linguistic Preservation Tech',
    marks: 5,
    sourceTitle: 'Language Commission & Endangered Language Digitization',
    sourcePath: CONST_PDF,
    en: {
      title: 'Preserving Nepal’s 120+ Endangered Languages via Open Speech Datasets & Unicode Fonts',
      question:
        'Of Nepal’s 124 spoken mother tongues, dozens have fewer than 1,000 remaining elderly speakers—risking silent linguistic extinction within one generation. How can modern speech tech and open datasets save them?',
      introduction:
        'Without keyboards, spell-checkers, and audio archives, younger indigenous generations abandon ancestral tongues the moment they buy their first smartphone.',
      sections: [
        [
          '1. Digital Extinction Trap',
          '**Zero Phone Support**: Languages like *Kusunda*, *Raute*, *Dura*, and *Surel* lack standard Unicode input tools, OCR, or voice datasets, rendering them invisible online.',
        ],
        [
          '2. Open Digital Language Preservation',
          'Fund the **Language Commission & University Linguistics Labs** to crowdsource **CC-BY Open Audio Corpora & Bilingual Lexicons** with elders across endangered communities.',
          'Release free cross-platform **Unicode Keyboards, Mobile Voice Dictionaries & Children’s Audio-Visual Story Apps** in every documented Nepalese tongue.',
        ],
      ],
      conclusion:
        'Capturing open audio corpora and phone keyboards today ensures Nepal’s ancient indigenous languages live digitally among smartphone youths.',
    },
    ne: {
      title: 'नेपालका १२०+ लोपोन्मुख भाषाको संरक्षण: खुला आवाज डेटासेट र युनिकोड प्रविधि',
      question:
        'नेपालका दर्जनौँ मातृभाषा एक हजारभन्दा कम वृद्ध वक्तामा सीमित भई लोप हुने संघारमा छन् । खुला आवाज डेटासेट, युनिकोड किबोर्ड र डिजिटल प्रविधिले तिनलाई कसरी जोगाउन सक्छ ?',
      introduction:
        'स्मार्टफोनमा टाइप गर्ने किबोर्ड, शब्दकोश र अडियो अभिलेख नभएसम्म नयाँ पुस्ताले आफ्नो पुर्ख्यौली भाषा डिजिटल जीवनबाट स्वतः गुमाउँदै जान्छ ।',
      sections: [
        [
          '१. डिजिटल लोपको खतरा',
          '**फोनमा अदृश्य भाषा**: कुसुन्डा, राउटे, दुरा र सुरेल जस्ता भाषामा मानक युनिकोड, शब्दकोश वा अडियो अभिलेख नहुँदा अनलाइन संसारमा तिनको अस्तित्व छैन ।',
        ],
        [
          '२. खुला डिजिटल भाषा संरक्षण उपाय',
          'भाषा आयोग र विश्वविद्यालयको सहकार्यमा वृद्ध वक्ताहरूको आवाज संकलन गरी **खुला अडियो कर्पोरा (Open Audio Corpus) र द्विभाषी शब्दकोश** निर्माण गर्नुपर्छ ।',
          'हरेक भाषाका लागि निःशुल्क **मोबाइल युनिकोड किबोर्ड, अडियो कथा र डिजिटल सिकाइ एप** तयार पार्नुपर्छ ।',
        ],
      ],
      conclusion:
        'खुला अडियो अभिलेखीकरण र मोबाइल किबोर्ड प्रविधिले नेपालको बहुभाषिक सम्पदालाई आगामी डिजिटल पुस्तासम्म जीवित राख्छ ।',
    },
    rubric: [
      ['Links missing phone keyboards/OCR to rapid youth shift away from small tongues', 'मोबाइल किबोर्ड र अभिलेख नहुँदा युवा पुस्ताबाट भाषा लोप हुने देखाएको'],
      ['Proposes Language Commission open audio corpora and free mobile Unicode tools', 'खुला अडियो डेटासेट र निःशुल्क मोबाइल युनिकोड/अडियो एप सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3446',
    subject: 'Digital Consumer Law',
    marks: 5,
    sourceTitle: 'Consumer Protection Act 2075 & Digital Platform Governance',
    sourcePath: GG_PDF,
    en: {
      title: 'Regulating "Dark Patterns," Junk Fees & Algorithmic Price Gouging on Nepali Apps',
      question:
        'Popular ride-hailing, food-delivery, and e-commerce apps in Nepal increasingly use deceptive UI "dark patterns," surprise checkout service fees, and extreme monsoon surge pricing. Recommend consumer protection rules.',
      introduction:
        'Digital convenience should not become a license to trick consumers with pre-checked add-ons, fake countdown timers, and uncapped crisis gouging.',
      sections: [
        [
          '1. Emerging Platform Abuses',
          '**Hidden Markups & Forced Arbitration**: Delivery platforms hide 25%–35% menu markups plus platform fees until the final payment screen while denying easy cash refunds on wrong items.',
        ],
        [
          '2. Fair Digital Commerce Rules',
          'Ban **UI Dark Patterns & Drip Pricing** under Department of Commerce guidelines—requiring all-inclusive upfront prices and 1-click cancellation/refund buttons.',
          'Enforce transparent **Monsoon/Festival Surge-Pricing Ceilings** on licensed ride-sharing apps alongside mandatory Nepali consumer grievance officers.',
        ],
      ],
      conclusion:
        'Banning hidden checkout fees and setting crisis surge caps protects Nepali digital shoppers while keeping platform innovation fair.',
    },
    ne: {
      title: 'नेपाली एपहरूमा ‘डार्क प्याटर्न’, लुकाइएको शुल्क र मनपरी सर्ज–प्राइसिङ (Surge Pricing) नियमन',
      question:
        'राइड–सेयरिङ, फुड डेलिभरी र इ–कमर्स एपहरूले उपभोक्तालाई झुक्याउने डिजाइन, अन्तिममा थपिने अतिरिक्त शुल्क र चाडपर्व/वर्षामा अचाक्ली भाडा बढाउने प्रवृत्ति बढ्दो छ । डिजिटल उपभोक्ता सुरक्षा नियम लेख्नुहोस् ।',
      introduction:
        'डिजिटल सहजताको आवरणमा मूल्य लुकाउने र उपभोक्तालाई झुक्याउने ‘डार्क प्याटर्न’ अभ्यास रोक्न स्पष्ट नियामक मापदण्ड आवश्यक भइसकेको छ ।',
      sections: [
        [
          '१. प्लेटफर्म उपभोक्ता ठगीका रूप',
          '**अदृश्य शुल्क र असहज फिर्ता**: मेनुमा सस्तो देखाएर चेकआउटमा प्लेटफर्म शुल्क थप्ने, नक्कली टाइमर देखाउने र गलत सामान आए पैसा फिर्ता नदिने समस्या छ ।',
        ],
        [
          '२. स्वच्छ डिजिटल वाणिज्य नियम',
          'वाणिज्य विभागबाट **डार्क प्याटर्न र ड्रिप–प्राइसिङ प्रतिबन्ध** लगाई कर र शुल्कसहितको अन्तिम मूल्य सुरुमै देखाउने तथा १–क्लिक रिफन्ड अनिवार्य गर्नुपर्छ ।',
          'राइड–सेयरिङ एपमा वर्षा वा चाडपर्वमा **अधिकतम सर्ज–प्राइसिङ सीमा** र नेपालमै गुनासो सुन्ने अधिकारी अनिवार्य गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'सुरुमै पूर्ण मूल्य प्रदर्शन र आपत्कालीन भाडा सीमा तोक्नाले डिजिटल व्यापारलाई पारदर्शी र उपभोक्ता–विश्वसनीय बनाउँछ ।',
    },
    rubric: [
      ['Identifies drip checkout fees, fake urgency dark patterns, and monsoon surges', 'चेकआउटमा थपिने शुल्क, डार्क प्याटर्न र वर्षाको महँगो भाडा औँल्याएको'],
      ['Proposes upfront all-in pricing rules, 1-click refunds, and surge ceilings', 'सुरुमै पूर्ण मूल्य, १–क्लिक रिफन्ड र अधिकतम सर्ज सीमा सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3447',
    subject: 'Green Data Centers',
    marks: 5,
    sourceTitle: 'IT & Business Process Outsourcing Policy — Green Data Hosting',
    sourcePath: FIN_PDF,
    en: {
      title: 'Green Data Centers in Nepal’s Cool Hills: Leveraging Clean Hydro & Natural Cooling',
      question:
        'While tropical coastal cities in India and Southeast Asia spend huge electricity cooling massive AI/cloud server farms, Nepal’s cool hill ridges (Kavre, Dolakha, Mustang) sit next to surplus clean hydro. Assess green data-center viability.',
      introduction:
        'Cooling accounts for up to 40% of tropical data-center electricity—giving cool high-elevation hydro basins a natural thermodynamic edge.',
      sections: [
        [
          '1. Competitive Edge vs Real Constraints',
          '**Cool Air + Green Hydro vs Fiber Latency**: Ambient 12°C–18°C mountain air slashes HVAC chillers, yet international Tier-III/IV hosting requires diverse redundant cross-border submarine fiber routes and rock-solid uptime.',
        ],
        [
          '2. Strategic Hosting Roadmap',
          'Build diverse **Multi-Border Terrestrial Fiber Paths** (via Birgunj, Bhairahawa, and Rasuwagadhi/Kimathanka) and dual-substation power feeds into zoned hill tech parks (Banepa IT Park revival).',
          'Target **ESG-Committed Regional AI Training Clusters & Disaster-Recovery Backups** exempt from multi-year corporate taxes for green compute exports.',
        ],
      ],
      conclusion:
        'Redundant cross-border fiber and dual-grid hill IT parks can turn Nepal’s cool hydro climate into a South Asian green-compute sanctuary.',
    },
    ne: {
      title: 'चिसो पहाड र जलविद्युत्‌मा आधारित हरित डेटा सेन्टर (Green Data Centers): नेपालको तुलनात्मक लाभ',
      question:
        'गर्मी तटीय सहरमा डेटा सेन्टर चिस्याउनै ४०% बिजुली खर्च भइरहँदा नेपालका चिसो पहाड र सस्तो जलविद्युत्‌ले हरित डेटा सेन्टरको के–कस्तो सम्भावना र पूर्वाधार चुनौती बोकेका छन् ? मूल्याङ्कन गर्नुहोस् ।',
      introduction:
        'काभ्रे, दोलखा वा पोखराको प्राकृतिक चिसो हावा र शतप्रतिशत स्वच्छ जलविद्युत्‌ले एआई तथा क्लाउड कम्प्युटिङका लागि दुर्लभ ऊर्जा बचत प्रदान गर्छ ।',
      sections: [
        [
          '१. लाभ र वास्तविक अवरोध',
          '**प्राकृतिक शीतलन बनाम फाइबर र विश्वसनीयता**: चिसो हावाले एसी खर्च आधा घटाए पनि अन्तर्राष्ट्रिय ग्राहक तान्न अवरोधरहित द्वि–पावर लाइन र बहु–देशीय फाइबर मार्ग अनिवार्य हुन्छ ।',
        ],
        [
          '२. हरित क्लाउड विकास रणनीति',
          'वीरगञ्ज, भैरहवा र रसुवागढी हुँदै **बहु–मार्ग अन्तर्राष्ट्रिय अप्टिकल फाइबर** र दोहोरो सब–स्टेसनसहित बनेपा आईटी पार्क जस्ता केन्द्र स्तरोन्नति गर्नुपर्छ ।',
          'क्षेत्रीय बैंकको **डिजास्टर–रिकभरी ब्याकअप र ESG–प्रतिबद्ध एआई ट्रेनिङ क्लस्टर** लाई हरित विद्युत् र कर सहुलियत प्याकेज दिनुपर्छ ।',
        ],
      ],
      conclusion:
        'बहु–मार्ग फाइबर र अविच्छिन्न दोहोरो विद्युत् जोडेर चिसो पहाडमा हरित डेटा सेन्टर बनाउँदा नेपाल नयाँ डिजिटल निर्यात केन्द्र बन्न सक्छ ।',
    },
    rubric: [
      ['Balances 40% tropical HVAC savings against redundant fiber & dual-grid hurdles', 'चिसो हावाको शीतलन बचतसँगै फाइबर र अविच्छिन्न विद्युत् चुनौती तौलेको'],
      ['Targets ESG AI training and regional DR backups at revived hill IT parks', 'ESG एआई ट्रेनिङ, डीआर ब्याकअप र बनेपा जस्ता आईटी पार्क सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3448',
    subject: 'Digital Agri-Extension',
    marks: 5,
    sourceTitle: 'Digital Krishi Extension & NARC Advisory Integration',
    sourcePath: NS_PDF,
    en: {
      title: 'Bridging Research & Farm Gates: Connecting NARC Scientists Straight to Farmer Phones',
      question:
        'Decades of valuable NARC variety trials and pest diagnostics sit locked inside English annual reports while farmers take defective chemical advice from roadside dealers. How can a unified digital Krishi platform close this loop?',
      introduction:
        'Putting trusted Nepali-language plant doctors inside every smallholder’s pocket crowds out profit-driven misinformation at village *Agro-Vets*.',
      sections: [
        [
          '1. Broken Lab-to-Farm Pipeline',
          '**10-Year Knowledge Lag**: Proven blight-resistant varieties and soil ratios developed by NARC take a decade to trickle past provincial barriers to remote fields.',
        ],
        [
          '2. Two-Way Digital *Krishi* Bridge',
          'Build a unified **Open Digital Krishi Plant-Clinic Portal** where farmers upload smartphone leaf-blight photos routed directly to regional NARC/Palika agronomists within 24 hours.',
          'Push **Seasonal Crop Calendars & Seed Availability Maps** straight to municipal ward *Krishi Sakhas* and SMS subscribers.',
        ],
      ],
      conclusion:
        'Photo-assisted digital plant clinics connect NARC laboratory expertise directly to remote mountain farms overnight.',
    },
    ne: {
      title: 'नार्क (NARC) का वैज्ञानिकलाई सिधै किसानको मोबाइलमा जोड्ने डिजिटल कृषि विस्तार',
      question:
        'नार्कका बहुमूल्य अनुसन्धान अङ्ग्रेजी वार्षिक प्रतिवेदनमा थन्किँदा किसान एग्रोभेट पसलेको भरमा गलत विषादी हाल्न बाध्य छन् । एकीकृत डिजिटल कृषि प्लेटफर्मले यो दूरी कसरी घटाउँछ ?',
      introduction:
        'प्रत्येक किसानको खल्तीमा भरपर्दो नेपाली भाषाको बाली चिकित्सक पुर्‍याउन सके मात्र नाफामुखी गलत सल्लाह विस्थापित हुन्छ ।',
      sections: [
        [
          '१. प्रयोगशाला र खेतबीचको खाडल',
          '**१० वर्षे ढिलाइ**: नार्कले निकालेको रोग–प्रतिरोधी जात र सही मल मात्रा किसानसम्म पुग्न एक दशक लाग्ने गरेको छ ।',
        ],
        [
          '२. दुई–तर्फी डिजिटल कृषि सेतु',
          'एकीकृत **डिजिटल प्लान्ट–क्लिनिक एप/पोर्टल** बनाई किसानले रोग लागेको पातको फोटो पठाउँदा २४ घण्टाभित्र नार्क र पालिका प्राविधिकले सही उपचार पठाउने व्यवस्था गर्नुपर्छ ।',
          'मौसमी बाली पात्रो र नजिकै पाइने उन्नत बीउको नक्सा एसएमएस र वडा कृषि शाखामार्फत सिधै प्रसारण गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'फोटोमा आधारित डिजिटल प्लान्ट क्लिनिकले नार्कको वैज्ञानिक ज्ञानलाई दुर्गम खेतबारीको तत्काल समस्या समाधानमा बदल्छ ।',
    },
    rubric: [
      ['Critiques 10-year NARC report lag leaving farmers prey to agro-vet upselling', 'नार्क प्रतिवेदन थन्किँदा एग्रोभेटको गलत सल्लाह चल्ने समस्या देखाएको'],
      ['Proposes 24-hr photo plant-clinic triage + live seed availability maps', '२४ घण्टे फोटो प्लान्ट–क्लिनिक र बीउ उपलब्धता नक्सा सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3449',
    subject: 'Disaster Telecom Tech',
    marks: 5,
    sourceTitle: 'National Emergency Telecom & Cell-Broadcast Early Warning',
    sourcePath: ETA_PDF,
    en: {
      title: 'Automated Cell-Broadcast Disaster Alerts: Reaching Every Phone Without Apps or Internet',
      question:
        'Traditional SMS alerts clog telecom networks slowly during big floods and miss travelers passing through danger gorges who lack local weather apps. Explain why Nepal must mandate Cell-Broadcast (CBS) disaster sirens.',
      introduction:
        'Unlike bulky SMS queues that take 45 minutes to reach 100,000 phones, Cell-Broadcast pings every handset inside a river valley tower radius inside 3 seconds.',
      sections: [
        [
          '1. Fatal Delays in Legacy SMS Alerts',
          '**Congested Towers & App Gaps**: During floods or earthquakes, voice and standard SMS queues crash while visiting tourists and drivers lack Nepali DRR smartphone apps.',
        ],
        [
          '2. Geo-Targeted Cell-Broadcast Deployment',
          'Mandate **3GPP Cell-Broadcast System (CBS)** integration across NTC and Ncell under NTA/NDRRMA command—delivering un-ignorable loud bilingual warning tones to every active feature phone and smartphone inside a threatened river polygon.',
          'Geo-target flash-flood, GLOF, and heatwave alerts instantaneously without needing user sign-up or mobile data.',
        ],
      ],
      conclusion:
        'Tower-level Cell-Broadcast alerts turn every citizen’s basic keypad or smart phone into an instant, app-free flood siren.',
    },
    ne: {
      title: 'इन्टरनेट र एपबिना नै हरेक फोनमा बज्ने सेल–ब्रोडकास्ट (Cell-Broadcast) विपद् पूर्वसूचना',
      question:
        'साधारण एसएमएस पठाउँदा नेटवर्क जाम हुने र बाटो हिँड्ने यात्रुसँग विपद् एप नहुने हुँदा तत्काल चेतावनी पुग्दैन । हरेक फोनमा ३ सेकेन्डमै बज्ने ‘सेल–ब्रोडकास्ट’ प्रणाली नेपालमा किन अनिवार्य छ ?',
      introduction:
        'सामान्य एसएमएसले एक लाख फोनमा पुग्न ४५ मिनेट लगाउँछ र नेटवर्क व्यस्त हुँदा अड्किन्छ, तर सेल–ब्रोडकास्टले ३ सेकेन्डमै खतरा क्षेत्रका सबै फोनमा साइरन बजाउँछ ।',
      sections: [
        [
          '१. पुरानो एसएमएस प्रणालीको कमजोरी',
          '**नेटवर्क जाम र एपको सीमितता**: विपद्का बेला फोन कल र एसएमएस चोक हुँदा सूचना ढिलो पुग्छ र सामान्य किप्याड फोनमा एप चल्दैन ।',
        ],
        [
          '२. भू–लक्षित सेल–ब्रोडकास्ट कार्यान्वयन',
          'दूरसञ्चार प्राधिकरण र विपद् प्राधिकरणको समन्वयमा एनटीसी र एनसेलमा **3GPP सेल–ब्रोडकास्ट (CBS)** जडान गर्नुपर्छ ।',
          'खतरा क्षेत्रको मोबाइल टावरभित्र रहेका जोकोहीको फोनमा **डाटा वा दर्ताबिना नै ठूलो चेतावनी ध्वनिसहित द्विभाषी सन्देश** तुरुन्त पुर्‍याउनुपर्छ ।',
        ],
      ],
      conclusion:
        'टावर–आधारित सेल–ब्रोडकास्ट प्रणालीले इन्टरनेट वा एप नचाहिने गरी हरेक नागरिकको गोजीको फोनलाई तत्काल जीवनरक्षक साइरन बनाउँछ ।',
    },
    rubric: [
      ['Contrasts 45-min congested SMS queues vs 3-sec geo-fenced Cell Broadcast', 'एसएमएस जाम बनाम ३ सेकेन्डको सेल–ब्रोडकास्ट क्षमता स्पष्ट पारेको'],
      ['Mandates NTC/Ncell 3GPP CBS requiring zero user signup or data plan', 'एनटीसी/एनसेलमा डाटा र एपबिना चल्ने 3GPP CBS सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3450',
    subject: 'Equitable GovTech',
    marks: 10,
    sourceTitle: 'Digital Governance Divide & Multi-Channel Service Charter',
    sourcePath: GG_PDF,
    en: {
      title: 'Bridging Nepal’s Digital Governance Divide: Keeping Offline & Assisted Access Alongside Apps',
      question:
        'Well-meaning drives to push tax filing, passport slots, and *Nagarik App* mandates online risk locking out elderly, disabled, and off-grid citizens behind frustrating cyber-café fees. Design a "Digital-First, Never Digital-Only" public service standard.',
      introduction:
        'Digitizing bureaucracy should shrink paper queues for urban smartphone users without erecting invisible electronic walls against marginalized citizens.',
      sections: [
        [
          '1. Exclusion Created by "Digital-Only" Mandates',
          '**Cyber-Broker Exploitation**: Sudden online-only passport slots or PAN portals simply shift bribes from clerk desks to roadside cyber-cafés charging NPR 1,500 per booking.',
          '**Marginalization**: Visually impaired citizens, mountain elders, and daily-wage laborers suffer delays when paper helpdesks shut down prematurely.',
        ],
        [
          '2. "Digital-First, Assisted-Always" Public Charter',
          'Mandate **Dual-Channel Guarantees**: every ward office, hospital, and DAO must retain **Free Assisted Digital Kiosks (*Sahayata Kaksha*)** where salaried clerks enter applications verbally for un-connected citizens.',
          'Enforce **WCAG 2.1 Screen-Reader Accessibility, Low-Bandwidth USSD/SMS Options & Simple Nepali Flows** on all federal/municipal portals before public launch.',
          'Break cyber-café slot hoarding using NIN-locked captcha queues and automated regional slot expansion.',
        ],
      ],
      conclusion:
        'Combining fast self-service portals with free ward-level digital assistance desks ensures modernization leaves zero Nepali citizen behind.',
    },
    ne: {
      title: 'डिजिटल सुशासनको खाडल: अनलाइनसँगै निःशुल्क सहायता र अफलाइन पहुँच (Digital-First, Never Digital-Only)',
      question:
        'राहदानी, कर र नागरिक एप पूर्ण अनलाइन बनाउँदा इन्टरनेट नचलाउने ज्येष्ठ नागरिक, अपाङ्गता भएका र ग्रामीण बासिन्दा साइबर क्याफेको महँगो शुल्क तिर्न बाध्य भएका छन् । समावेशी डिजिटल सेवा मापदण्ड प्रस्तुत गर्नुहोस् ।',
      introduction:
        'प्रविधिले सहरका युवालाई सहज बनाउनु राम्रो हो, तर त्यसकै कारण प्रविधि नचलाउने नागरिक राज्यको आधारभूत सेवाबाट वञ्चित हुनु अन्याय हुन्छ ।',
      sections: [
        [
          '१. ‘डिजिटल मात्र’ नीतिका बहिष्करण',
          '**साइबर–दलालको शोषण**: राहदानी र लाइसेन्स फर्म अनलाइन मात्र हुँदा भित्रको घुस बाहिरको साइबर पसलमा सरेर प्रतिफाराम हजारौँ असुल्ने अवस्था आयो ।',
          '**अपाङ्गता र ज्येष्ठ नागरिक बाधा**: स्क्रिन–रिडर नचल्ने वेबसाइट र सहायता डेस्क नहुँदा दृष्टिविहीन तथा वृद्धवृद्धा मर्कामा छन् ।',
        ],
        [
          '२. ‘डिजिटल–प्रथम, सहायता–सदैव’ सेवा बडापत्र',
          'हरेक वडा, मालपोत र प्रशासन कार्यालयमा **निःशुल्क ‘सहायता डिजिटल किओस्क’** राखी कर्मचारीले नै बोलेर आएका नागरिकको अनलाइन फाराम भरिदिनुपर्छ ।',
          'सबै सरकारी पोर्टलमा **WCAG पहुँच मापदण्ड, कम ब्यान्डविथ र सरल नेपाली भाषा** अनिवार्य परीक्षणपछि मात्र लागू गर्नुपर्छ ।',
          'राष्ट्रिय परिचयपत्र–सम्बद्ध कतार प्रणालीबाट साइबर पसलले स्लट ओगट्ने सिन्डिकेट रोक्नुपर्छ ।',
        ],
      ],
      conclusion:
        'छिटो अनलाइन सेवा र वडास्तरको निःशुल्क सहायता कक्ष सँगसँगै चलाउँदा प्रविधि रूपान्तरणमा कोही पनि नागरिक पछि पर्दैनन् ।',
    },
    rubric: [
      ['Exposes cyber-café slot brokers replacing clerk bribes on digital-only portals', 'अनलाइन–मात्र प्रणालीले साइबर दलाल सिर्जना र वृद्ध बहिष्करण गरेको देखाएको'],
      ['Establishes Digital-First Never Digital-Only charter with free ward kiosks & WCAG', 'निःशुल्क सहायता किओस्क र WCAG मापदण्डसहितको समावेशी बडापत्र सुझाएको'],
    ],
  }),
];
