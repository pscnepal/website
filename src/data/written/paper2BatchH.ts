import { p2Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';
const FED_PDF = '/materials/nepal-parichaya-federal-structure.pdf';
const GG_PDF = '/materials/good-governance-act-2064.pdf';
const CS_PDF = '/materials/civil-service-act-2049.pdf';
const LGOA_PDF = '/materials/local-government-operation-act-2074.pdf';
const PF_PDF = '/materials/public-procurement-fiscal-act.pdf';
const RTI_PDF = '/materials/right-to-information-act-2064.pdf';
const CORR_PDF = '/materials/corruption-prevention-act-2059.pdf';

export const PAPER_2_BATCH_H_QUESTIONS: WrittenQuestion[] = [
  p2Q({
    id: 'PSC-WR-2206',
    subject: 'Security & Civil-Military Governance',
    marks: 10,
    sourceTitle: 'Constitution Art. 266–267 & Civil-Military Relations Principles',
    sourcePath: CONST_PDF,
    en: {
      title: 'Civil–Military Relations & Balancing Nepali Army’s Disaster/Engineering Contracts With Core Defense Readiness',
      question:
        'Under Articles 266–267, the Nepali Army excels in disaster search-and-rescue, UN peacekeeping, and remote mountain trail opening—yet awarding massive commercial highways (*Fast Track*), real estate, and procurement without full civilian procurement oversight stirs debate. Analyze constitutional civil–military balance.',
      introduction:
        'Democratic civil–military harmony depends on maintaining a trusted, apolitical, battle-ready defense force strictly subordinate to elected civilian transparency.',
      sections: [
        [
          '1. Strengths vs Mission-Creep Risks in Commercial Projects',
          'Deploying the Army on treacherous Karnali rock-blasting cliffs or rapid flood/quake rescues leverages disciplined logistics; however, non-competitive mega-contracts (Kathmandu–Terai Expressway), welfare-fund businesses, and defense-exempt medical purchases risk diverting focus from core sovereignty/mountain-defense readiness while escaping normal PPMO scrutiny.',
        ],
        [
          '2. Preserving Civilian Oversight & Niche Engineering Boundaries',
          'Limit military engineering assignments strictly to extraordinary rugged terrain or disaster-emergency openings where civilian contractors lack capacity; subject all non-classified civil construction and welfare-fund enterprises to regular Public Procurement Act rules, OAG financial-performance audits, and Parliamentary State Affairs Committee briefings.',
        ],
      ],
      conclusion:
        'Clear civilian fiscal oversight and restricting military construction to high-risk frontier niches safeguard both military professionalism and democratic accountability.',
    },
    ne: {
      title: 'नागरिक–सैनिक सम्बन्ध र नेपाली सेनाको विपद्/पूर्वाधार भूमिका तथा मुख्य सुरक्षा तयारीबीच सन्तुलन',
      question:
        'संविधानको धारा २६६–२६७ अनुसार नेपाली सेनाले विपद् उद्धार, शान्ति सेना र विकट पहाडी ट्र्याक खोल्न सराहनीय काम गरे पनि ठुला व्यापारिक सडक (फास्ट ट्र्याक) र व्यावसायिक कार्यमा संलग्नताले सुशासन बहस निम्त्याएको छ । सन्तुलित नागरिक–सैनिक सम्बन्धको विश्लेषण गर्नुहोस् ।',
      introduction:
        'लोकतान्त्रिक शासनमा व्यावसायिक र अराजनीतिक सेनाको गरिमा नागरिक सर्वोच्चता, पारदर्शिता र मूल रक्षा दायित्वमा केन्द्रित रहँदा मात्र अक्षुण्ण रहन्छ ।',
      sections: [
        [
          '१. विपद् र दुर्गम योगदान बनाम व्यावसायिक विस्तारको जोखिम',
          'विपद् खोज–उद्धार र कर्णालीजस्ता कठोर चट्टानी ट्र्याकमा सेनाको अनुशासन उपयोगी भए पनि प्रतिस्पर्धारहित ठुला निर्माण र कल्याणकारी व्यावसायिक विस्तारले मूल प्रतिरक्षा तयारी र सार्वजनिक खरिद पारदर्शितामाथि प्रश्न उठाउँछ ।',
        ],
        [
          '२. स्पष्ट सीमाङ्कन र नागरिक–संसदीय लेखाजोखा',
          'सैन्य निर्माण भूमिकालाई निजी ठेकेदार पुग्न नसक्ने अति–दुर्गम वा आपत्कालीन काममा मात्र सीमित गर्ने; गोप्य प्रतिरक्षाबाहेकका सबै निर्माण खरिद र व्यावसायिक कोषमा नियमित खरिद ऐन, महालेखा परीक्षण र संसदीय समिति निगरानी पूर्ण लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'मूल रक्षा र विपद् भूमिकामा सेनालाई केन्द्रित गर्दै गैर–प्रतिरक्षा खर्चमा पूर्ण नागरिक पारदर्शिता लागू गर्नु नै स्वस्थ नागरिक–सैनिक सम्बन्ध हो ।',
    },
    rubric: [
      ['Balanced alpine/disaster engineering strengths against procurement and mission-creep concerns.', 'दुर्गम/विपद् योगदान र व्यापारिक खरिद पारदर्शिता जोखिम तौलिएको ।'],
      ['Recommended civilian procurement/OAG audits on non-classified works and clear scope limits.', 'गैर–प्रतिरक्षा काममा खरिद ऐन, महालेखा परीक्षण र कार्यक्षेत्र सीमा सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2207',
    subject: 'Border & Paramilitary Governance',
    marks: 5,
    sourceTitle: 'Armed Police Force Act 2058 & Border Security Architecture',
    sourcePath: FED_PDF,
    en: {
      title: 'Armed Police Force (APF) Border Management, Customs Coordination & Specialized Disaster Niche',
      question:
        'As Nepal’s dedicated paramilitary border security and disaster-response agency, how can the Armed Police Force (APF) modernize its 1,800+ km open border management alongside Customs and Nepal Police without duplicating regular policing?',
      introduction:
        'Managing Nepal’s open southern frontier and rugged northern passes demands high-tech border intelligence and seamless inter-agency discipline rather than overlapping street checkpoints.',
      sections: [
        [
          '1. Border Smuggling, BOP Gaps & Inter-Agency Overlaps',
          'Despite expanding Border Outposts (BOPs), wide porous riverine stretches enable revenue leakage, fertilizer/cattle smuggling, and human trafficking, while uncoordinated highway check-posts between APF, Customs, and Nepal Police frustrate legitimate trade trucks.',
        ],
        [
          '2. Smart Border Surveillance & Unified Checkpost Integration',
          'Equip APF BOPs with thermal drones, ground sensors, and shared real-time ANPR camera feeds linked directly to Department of Customs and Nepal Police; integrate joint border checkpoints eliminating duplicate stops, and sharpen APF’s specialized USAR (Urban Search & Rescue) swift-water battalions.',
        ],
      ],
      conclusion:
        'Smart BOP technology and unified border-customs protocols elevate APF effectiveness while eliminating highway checkpoint friction.',
    },
    ne: {
      title: 'सशस्त्र प्रहरी बल (APF) को सीमा सुरक्षा, भन्सार समन्वय र विशिष्ट विपद् उद्धार भूमिका',
      question:
        'नेपालको १,८०० किमीभन्दा लामो खुला दक्षिणी र विकट उत्तरी सीमा सुरक्षा तथा विपद् उद्धारको प्रमुख निकाय सशस्त्र प्रहरी बल (APF) ले नेपाल प्रहरी र भन्सारसँग दोहोरोपन नगरी आधुनिक सीमा व्यवस्थापन कसरी गर्नुपर्दछ ?',
      introduction:
        'प्रभावकारी सीमा सुरक्षा सडकपिच्छे फरक–फरक सुरक्षा चेकपोस्ट थपेर होइन, प्रविधियुक्त सीमा निगरानी र एकीकृत निकायगत समन्वयबाट सम्भव हुन्छ ।',
      sections: [
        [
          '१. खुला सीमा चुनौती र राजमार्ग चेकपोस्ट दोहोरोपन',
          'BOP विस्तार भए पनि नदी र खुला फाँटबाट तस्करी, राजस्व चुहावट र मानव बेचबिखन हुने तथा राजमार्गमा सशस्त्र, नेपाल प्रहरी र भन्सारका छुट्टाछुट्टै जाँचले वैध व्यापार ढिलो बनाउने समस्या छ ।',
        ],
        [
          '२. स्मार्ट सीमा प्रविधि र एकीकृत भन्सार–सुरक्षा समन्वय',
          'BOP हरूमा थर्मल ड्रोन, सेन्सर र भन्सारसँग जोडिएको डिजिटल क्यामेरा सञ्जाल जडान गर्ने, राजमार्गमा संयुक्त एकीकृत जाँच बिन्दु चलाउने तथा सशस्त्र बलको विशिष्टीकृत विपद् र जल–उद्धार बटालियन क्षमता विस्तार गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्मार्ट सीमा प्रविधि र संयुक्त भन्सार–सुरक्षा जाँचले तस्करी नियन्त्रणसँगै वैध व्यापार सहजीकरण गर्दछ ।',
    },
    rubric: [
      ['Identified open-border smuggling gaps and duplicate highway stops with Police/Customs.', 'खुला सीमा चुहावट र राजमार्ग जाँच दोहोरोपन औँल्याइएको ।'],
      ['Proposed thermal drones/sensors at BOPs, joint checkpoints, and specialized USAR units.', 'स्मार्ट BOP प्रविधि, संयुक्त जाँच र विशिष्ट विपद् उद्धार क्षमता सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2208',
    subject: 'Intelligence & Privacy Governance',
    marks: 5,
    sourceTitle: 'Constitution Art. 28, Special Service Rules & Democratic Oversight',
    sourcePath: CONST_PDF,
    en: {
      title: 'National Investigation Department (NID/Intelligence) Democratic Oversight & Citizen Privacy Boundaries',
      question:
        'Intelligence gathering by the National Investigation Department (NID) is essential against counter-terrorism and economic espionage, yet unchecked phone-tapping powers threaten Article 28 privacy and dissent. Outline democratic oversight guardrails.',
      introduction:
        'An intelligence service without legal boundaries risks turning into a political surveillance weapon, whereas weak intelligence leaves sovereign security blind.',
      sections: [
        [
          '1. Constitutional Privacy Risks of Executive Intelligence Interception',
          'Placing NID directly under OPMCM without independent judicial or parliamentary scrutiny creates risks of warrantless interception targeting journalists, opposition politicians, and civil activists under vague "national security" pretexts.',
        ],
        [
          '2. Judicial Warranting & Closed-Door Parliamentary Oversight',
          'Require prior written warrants from a designated Supreme/High Court Judge before any communication interception—strictly time-limited (e.g., 30 days) for terrorism, espionage, or organized crime; establish a security-vetted *Joint Parliamentary Intelligence Oversight Panel* auditing NID budgets and compliance annually without compromising sensitive operational sources.',
        ],
      ],
      conclusion:
        'Judicial wiretap warrants and vetted parliamentary committee oversight harmonize national intelligence effectiveness with Art. 28 privacy rights.',
    },
    ne: {
      title: 'राष्ट्रिय अनुसन्धान विभाग (NID) को लोकतान्त्रिक निगरानी र नागरिक गोपनीयता सुरक्षा (धारा २८)',
      question:
        'आतङ्कवाद र राष्ट्रिय सुरक्षा खतरा रोक्न राष्ट्रिय अनुसन्धान विभाग (NID) को गुप्तचर सूचना अपरिहार्य छ, तर अनियन्त्रित फोन ट्यापिङ अधिकारले धारा २८ को गोपनीयता हक जोखिममा पार्दछ । सन्तुलित लोकतान्त्रिक नियन्त्रण उपाय लेख्नुहोस् ।',
      introduction:
        'गुप्तचर संयन्त्र कानुनी लगामबिना राजनीतिक जासुसीमा दुरुपयोग नहोस् तर राष्ट्रिय सुरक्षामा कमजोर पनि नहोस् भन्नका लागि न्यायिक र संसदीय सन्तुलन आवश्यक हुन्छ ।',
      sections: [
        [
          '१. अनियन्त्रित गुप्तचर अनुगमनका संवैधानिक जोखिम',
          'स्वतन्त्र न्यायिक वा संसदीय निगरानीबिना कार्यपालिकाले चाहेमा पत्रकार, विपक्षी वा नागरिक अभियन्ताको सञ्चार गोपनीयता भङ्ग हुने खतरा रहन्छ ।',
        ],
        [
          '२. न्यायिक पूर्व–अनुमति (Warrant) र गोप्य संसदीय समिति निगरानी',
          'कुनै पनि टेलिफोन/डिजिटल इन्टरसेप्सनका लागि तोकिएको उच्च/सर्वोच्च न्यायाधीशको समय–सीमित लिखित आदेश अनिवार्य गर्ने तथा गोपनीयता शपथ लिएको सानो सर्वदलीय संसदीय गुप्तचर निगरानी समितिबाट वार्षिक बजेट र वैधानिकता परीक्षण गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'न्यायिक वारेन्ट र गोप्य संसदीय निगरानीले राष्ट्रिय गुप्तचरी क्षमता र धारा २८ को नागरिक गोपनीयता दुवैको रक्षा गर्दछ ।',
    },
    rubric: [
      ['Warned against warrantless executive surveillance chilling dissent and violating Art. 28.', 'न्यायिक अनुमतिबिनाको निगरानीले धारा २८ र लोकतन्त्रमा पार्ने खतरा औँल्याइएको ।'],
      ['Proposed time-bound judicial wiretap warrants and a vetted parliamentary oversight panel.', 'समय–सीमित न्यायिक वारेन्ट र गोप्य संसदीय निगरानी समिति सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2209',
    subject: 'Judicial Governance',
    marks: 10,
    sourceTitle: 'Constitution Art. 153 & Judicial Council Act 2073',
    sourcePath: CONST_PDF,
    en: {
      title: 'Judicial Council (Art. 153) Composition Debate, Merit Appointments & Judges’ Asset Disclosure',
      question:
        'Persistent allegations of *Bhagbanda* (partisan quota-sharing) in District, High, and Supreme Court judge appointments have eroded public faith in Nepal’s Judicial Council under Article 153. Evaluate structural reforms in appointment criteria and judicial accountability.',
      introduction:
        'An independent judiciary begins at the appointment gate: partisan judges rarely command unquestioned moral legitimacy on constitutional benches.',
      sections: [
        [
          '1. Structural Flaws Inside Article 153 Judicial Council',
          'Because three of five Judicial Council seats comprise the Law Minister and two political appointees (PM and Nepal Bar nominees) outnumbering the Chief Justice and senior-most Judge 3-to-2, political coalition calculus regularly penetrates High and Supreme Court rosters ahead of objective courtroom competence.',
        ],
        [
          '2. Merit-Scored Screening, Clear Qualification Rules & Asset Openness',
          'Rebalance Council rules (or amend Art. 153) restoring judicial majority alongside non-partisan retired jurists; mandate transparent public *Notice-and-Comment* shortlisting grading Bar candidates on verified appellate briefs, peer reviews, and written jurisprudence exams; compel annual public asset disclosures by judges (as recommended by Hari Krishna Karki Committee); and enforce transparent disciplinary dockets.',
        ],
      ],
      conclusion:
        'Objective Bar merit scoring, balanced Council composition, and public judicial asset openness insulate Nepal’s courts from partisan *Bhagbanda*.',
    },
    ne: {
      title: 'न्यायपरिषद् (धारा १५३) को संरचनागत बहस, योग्यता–आधारित न्यायाधीश नियुक्ति र सम्पत्ति पारदर्शिता',
      question:
        'जिल्ला, उच्च र सर्वोच्च अदालतका न्यायाधीश नियुक्तिमा दलीय "भागबन्डा" को आरोपले न्यायपालिकाप्रतिको जनविश्वासमा आँच पुर्‍याएको छ । धारा १५३ को न्यायपरिषद् संरचना, नियुक्ति मापदण्ड र न्यायिक जवाफदेहिताका सुधारहरू विश्लेषण गर्नुहोस् ।',
      introduction:
        'स्वतन्त्र न्यायपालिकाको जग न्यायाधीश छनोट प्रक्रियाबाटै सुरु हुन्छ; अपारदर्शी दलीय भागबन्डाले इजलासको नैतिक ओज कमजोर पार्दछ ।',
      sections: [
        [
          '१. न्यायपरिषद् संरचना र नियुक्ति विवादका कारण',
          'पाँच सदस्यीय न्यायपरिषद्मा कानुन मन्त्री र प्रधानमन्त्री/बारका दुई राजनीतिक सिफारिसकर्ताको ३–२ बहुमत रहने हुँदा योग्यता र कार्यक्षमताभन्दा सत्ता गठबन्धनको समीकरण हाबी हुने आलोचना छ ।',
        ],
        [
          '२. वस्तुगत योग्यता अङ्कभार र सम्पत्ति विवरण सार्वजनिक सुधार',
          'न्यायपरिषद्मा गैरदलीय न्यायिक बहुमत कायम गर्ने, वकिलबाट नियुक्ति गर्दा बहस गरिएका नजिर–मुद्दा र लिखित कार्यक्षमताका आधारमा पारदर्शी रोस्टर र सार्वजनिक दाबी–विरोध खुलाउने तथा हरिकृष्ण कार्की प्रतिवेदनअनुसार न्यायाधीशको सम्पत्ति विवरण र उजुरी कारबाही पारदर्शी बनाइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'वस्तुगत रोस्टर मूल्याङ्कन र सम्पत्ति पारदर्शिताले न्यायपरिषद्लाई भागबन्डाको छायाबाट मुक्त गरी स्वतन्त्र न्यायको साख उठाउँछ ।',
    },
    rubric: [
      ['Critiqued the 3-to-2 political-appointment tilt in Art. 153 and opaque High/SC rosters.', 'धारा १५३ को ३–२ संरचना र भागबन्डा नियुक्ति समस्या विश्लेषण गरिएको ।'],
      ['Proposed objective merit shortlisting, public comment windows, and judicial asset disclosure.', 'रोस्टर अङ्कभार, सार्वजनिक उजुरी र न्यायाधीश सम्पत्ति पारदर्शिता सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2210',
    subject: 'Correctional Governance',
    marks: 5,
    sourceTitle: 'Criminal Offenses (Sentencing & Execution) Act 2074 & Prison Reforms',
    sourcePath: CONST_PDF,
    en: {
      title: 'Prison Overcrowding, Parole/Probation Act 2074 & Reformative Open-Prison Agriculture Models',
      question:
        'Nepal’s 74 prisons operate at nearly 150%–200% capacity, cramming minor non-violent debtors and drug-users beside hardened felons. How can operationalizing Parole, Probation, Community Service, and Open Prisons under the 2074 Sentencing Act transform correctional governance?',
      introduction:
        'Overcrowded concrete jails function as universities of crime rather than centers of human reform and safe community reintegration.',
      sections: [
        [
          '1. Bottlenecks in Enforcing the 2074 Sentencing Alternatives',
          'Although Nepal enacted progressive Sentencing & Execution Act 2074 provisions for *Community Service*, *Probation*, *Parole*, and *Open Prisons* (*Khulla Karagar*), delayed rules, missing Probation Officers in districts, and prosecutorial hesitation keep judges defaulting to prison cells.',
        ],
        [
          '2. Activating Non-Custodial Alternatives & Skill-Farm Open Prisons',
          'Appoint trained Probation/Parole Officers at District Coordination hubs; enforce mandatory non-custodial community service for first-time minor offenses under 1 year; transfer vetted non-violent long-term inmates into productive **Open Prison Agri-Workshops** earning minimum wages toward family support and victim restitution.',
        ],
      ],
      conclusion:
        'Deploying Probation Officers and productive Open Prisons relieves inhumane overcrowding while lowering repeat criminal recidivism.',
    },
    ne: {
      title: 'कारागारको भिडभाड नियन्त्रण: प्यारोल, प्रोबेशन (ऐन २०७४) र खुला कारागार सुधार मोडल',
      question:
        'नेपालका कारागार क्षमताभन्दा १५०%–२००% अधिक कैदीबन्दीले भरिँदा साना कसुरदारसमेत पेसेवर अपराधीसँग मिसिने अवस्था छ । फौजदारी कसुर (सजाय निर्धारण तथा कार्यान्वयन) ऐन २०७४ का सामुदायिक सेवा, प्यारोल र खुला कारागार कसरी सक्रिय पार्ने ?',
      introduction:
        'सुधारगृहको मर्म कैदीलाई यातनामय भिडमा थुन्नु होइन, सुध्रिने अवसर र सीपसहित समाजमा पुनर्स्थापित गर्नु हो ।',
      sections: [
        [
          '१. २०७४ को प्रगतिशील सजाय विकल्प कार्यान्वयन अवरोध',
          'ऐनमा सामुदायिक सेवा, प्रोबेशन, प्यारोल र खुला कारागारको व्यवस्था भए पनि जिल्लामा प्रोबेशन अधिकृत नियुक्ति नहुनु र कार्यविधि अभावमा अदालतहरू अझै जेल सजायमै सीमित छन् ।',
        ],
        [
          '२. वैकल्पिक सजाय र उत्पादनमुखी खुला कारागार विस्तार',
          'जिल्लास्तरमा प्रोबेशन/प्यारोल अधिकृत खटाई १ वर्षमुनिका साना कसुरमा अनिवार्य सामुदायिक सेवा लागू गर्ने तथा असल चालचलन भएका कैदीलाई पारिश्रमिक र सीपसहितको कृषि–उद्योगमा आधारित "खुला कारागार" मा सारिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सामुदायिक सेवा, सक्रिय प्यारोल र उत्पादनमुखी खुला कारागारले कारागारको मानवीय सङ्कट र पुनःअपराध दर दुवै घटाउँछ ।',
    },
    rubric: [
      ['Identified missing Probation Officers stalling progressive 2074 Sentencing Act alternatives.', '२०७४ को ऐनका विकल्प रोक्ने प्रोबेशन अधिकृत अभाव औँल्याइएको ।'],
      ['Proposed community service for <1yr minor offenses, district probation hubs, and Open Prisons.', 'सामुदायिक सेवा, प्रोबेशन अधिकृत र उत्पादनमुखी खुला कारागार सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2211',
    subject: 'Juvenile Justice Administration',
    marks: 5,
    sourceTitle: 'Children Act 2075 & Juvenile Justice Rules',
    sourcePath: CONST_PDF,
    en: {
      title: 'Juvenile Justice & Child Correction Homes (*Bal Sudhar Griha*) Reforms Under Children Act 2075',
      question:
        'Frequent violent clashes and escapes inside overcrowded Child Correction Homes (*Bal Sudhar Griha*) expose serious failures—including holding adult 18–24 detainees alongside 13-year-olds. Recommend Children Act 2075 reforms.',
      introduction:
        'Juvenile justice seeks behavioral counseling, schooling, and family diversion—not warehouse detention mirroring adult prisons.',
      sections: [
        [
          '1. Dysfunctions Inside *Bal Sudhar Grihas*',
          'Over-incarceration during minor bail disputes, acute shortage of child psychologists and school teachers, and continuing to keep inmates who turn 18+ inside juvenile facilities beside younger adolescents turn correction homes into violent gang incubators.',
        ],
        [
          '2. Diversion, Age Segregation & Restorative Juvenile Benches',
          'Mandate police-prosecutor *Diversion* (*Bishayantar*) into family counseling for non-violent youth offenses before filing court cases; establish dedicated age-segregated Wings for 18+ young-adult transfers per Children Act rules; and staff every *Bal Sudhar Griha* with accredited vocational trainers, accredited classrooms, and full-time counselors.',
        ],
      ],
      conclusion:
        'Strict pre-trial diversion, 18+ segregation, and educational rehabilitation rescue vulnerable adolescents from lifelong institutionalization.',
    },
    ne: {
      title: 'बाल न्याय प्रणाली र बाल सुधार गृह (Bal Sudhar Griha) सुधारका उपायहरू',
      question:
        'बाल सुधार गृहहरूमा बारम्बार हुने झडप र कैदी भाग्ने घटनाले १८ वर्ष नाघेका युवा र साना बालक सँगै राख्ने तथा मनोसामाजिक सुधार अभावको गम्भीर कमजोरी उजागर गरेको छ । बालबालिका ऐन २०७५ अनुसार सुधार उपाय लेख्नुहोस् ।',
      introduction:
        'बाल न्यायको दर्शन दण्ड होइन, बालबालिकाको गल्ती सुधारी शिक्षा र पारिवारिक पुनर्एकीकरणतर्फ फर्काउनु हो ।',
      sections: [
        [
          '१. बाल सुधार गृहका संरचनात्मक विकृति',
          'साना विवादमा समेत वैकल्पिक विषयान्तर (Diversion) नअपनाई थुनामा पठाउनु, १८ वर्ष कटेका कैदीसमेत बाल सुधार गृहमै राख्नु तथा शिक्षक र मनोविमर्शकर्ता अभाव हुनुले सुधार गृह हिंसाको थलो बन्न पुगेका छन् ।',
        ],
        [
          '२. विषयान्तर (Diversion), उमेर विभाजन र सीपमूलक शिक्षा',
          'सामान्य बाल कसुरमा मुद्दा चलाउनुअघि नै परिवार–परामर्शमा आधारित विषयान्तर अनिवार्य गर्ने, १८ वर्ष पूरा भएकालाई कानुनबमोजिम छुट्टै युवा सुधार ब्लकमा सार्ने तथा सबै सुधार गृहमा नियमित विद्यालय र व्यावसायिक सीप कार्यक्रम सुनिश्चित गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'विषयान्तर अभ्यास, उमेरगत पृथकीकरण र नियमित शिक्षा–परामर्शले बाल सुधार गृहलाई वास्तविक सुधार केन्द्र बनाउँछ ।',
    },
    rubric: [
      ['Diagnosed 18+ inmate mixing, missing counselors/teachers, and scarce diversion.', '१८ वर्षमाथिको मिसावट, परामर्श अभाव र विषयान्तर कमी पहिचान गरिएको ।'],
      ['Proposed mandatory pre-trial Diversion, 18+ youth wings, and accredited classrooms/vocational training.', 'विषयान्तर, उमेर पृथकीकरण र शिक्षा/सीप तालिम सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2212',
    subject: 'Land & Heritage Governance',
    marks: 10,
    sourceTitle: 'Lands Act 2021, Guthi Trust Framework & Landless Commissions',
    sourcePath: CONST_PDF,
    en: {
      title: 'Land Governance, *Guthi* Modernization, *Mohiyani Haq* & Neutral Landless Commissions Fairness',
      question:
        'Successive governments repeatedly dissolve and re-appoint partisan Landless/Squatter Commissions every political shift, while *Guthi* heritage trusts and residual dual-ownership (*Mohiyani*) disputes drag on. Propose permanent, non-partisan land governance reform.',
      introduction:
        'Politicizing land titles turns Nepal’s most sensitive economic and cultural asset into endless electoral brinkmanship rather than secure collateral for poor farmers.',
      sections: [
        [
          '1. Institutional Failures: Revolving Commissions & Cultural Anxiety',
          'Disbanding Land Commissions whenever cabinets shift wastes billions in duplicate surveys and strands genuine landless *Dalit/Sukumbasi* families while opportunistic urban land-grabbers game political patron lists. Meanwhile, insensitive *Guthi* centralization bills alienate Newar and indigenous communities guarding living temple festivals (*Jatras*).',
        ],
        [
          '2. Autonomous Survey Agency, Co-Operative *Guthi* & Clear Dual-Ownership Closure',
          'Replace temporary political commissions with a permanent, tenure-protected technical **Land Settlement Tribunal** inside the Survey/Land Ministry using satellite cadastral GIS and municipal verification to settle *Sukumbasi/Avyabasthit* claims transparently; safeguard *Rajguthi/Nijiguthi* community autonomy via transparent heritage audits; and enforce swift 50:50 statutory division of remaining *Mohiyani* plots.',
        ],
      ],
      conclusion:
        'Depoliticizing land settlement via GIS-verified permanent tribunals and respecting community *Guthi* custodianship brings lasting land justice.',
    },
    ne: {
      title: 'भूमि सुशासन, गुठी आधुनिकीकरण, मोहीयानी हक र निष्पक्ष भूमि आयोग सुधार',
      question:
        'सरकार फेरिएपिच्छे सुकुमबासी/भूमि आयोग विघटन र दलीय पुनर्गठन हुँदा वास्तविक भूमिहीनले लालपुर्जा नपाउने तर जग्गा अतिक्रमण बढ्ने समस्या छ; अर्कोतर्फ गुठी र मोही विवादसमेत थाती छन् । दिगो र निष्पक्ष भूमि सुशासन सुधार लेख्नुहोस् ।',
      introduction:
        'भूमि जस्तो संवेदनशील आर्थिक र सांस्कृतिक विषयलाई दलीय भर्ती आयोगको साटो स्थायी प्राविधिक र न्यायिक प्रक्रियाबाट टुङ्ग्याइनुपर्दछ ।',
      sections: [
        [
          '१. अस्थिर आयोग चक्र र गुठी–समुदाय संवेदनशीलता',
          'सत्ता परिवर्तनसँगै आयोग खारेज हुँदा दोहोरो नापीमा अर्बौँ खेर जाने तर वास्तविक भूमिहीन दलित/सुकुमबासी छुट्ने स्थिति छ; त्यस्तै सामुदायिक संवेदनशीलता नबुझी ल्याइने केन्द्रीकृत गुठी कानुनले जात्रा–पर्वको जीवन्त संस्कृतिमा अविश्वास पैदा गर्दछ ।',
        ],
        [
          '२. स्थायी प्राविधिक न्यायिक संरचना र सामुदायिक गुठी संरक्षण',
          'अस्थायी राजनीतिक आयोग सधैँका लागि अन्त्य गरी नापी/मालपोतमातहत डिजिटल GIS प्रमाणित स्थायी "भूमि व्यवस्थापन न्यायाधिकरण" बाट वास्तविक भूमिहीनलाई निश्चित सर्तसहित पुर्जा दिने, निजी/सामुदायिक गुठीको परम्परागत स्वायत्तता जोगाउँदै आय–व्यय पारदर्शी बनाउने तथा बाँकी मोहीयानी बाँडफाँट समयबद्ध टुङ्ग्याउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'डिजिटल प्रमाणित स्थायी भूमि न्यायाधिकरण र सामुदायिक गुठीको सम्मानले भूमि न्याय र सांस्कृतिक संरक्षण दुवै हासिल गर्दछ ।',
    },
    rubric: [
      ['Critiqued revolving-door partisan Land Commissions and top-down Guthi alienation.', 'राजनीतिक आयोग फेरबदल र केन्द्रीकृत गुठी हस्तक्षेपको कमजोरी औँल्याइएको ।'],
      ['Proposed GIS-backed permanent land tribunals, autonomous community Guthis, and swift Mohiyani closure.', 'स्थायी भूमि न्यायाधिकरण, सामुदायिक गुठी सुरक्षा र मोही टुङ्गो सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2213',
    subject: 'Financial Inclusion & Consumer Justice',
    marks: 10,
    sourceTitle: 'Criminal Code Usury Amendments 2080 & NRB Microfinance Directives',
    sourcePath: GG_PDF,
    en: {
      title: 'Microfinance Over-Indebtedness, Predatory Meter-Interest (*Meterbyaj*) & Rural Financial Literacy Governance',
      question:
        'Rural Terai and hill borrowers marched hundreds of kilometers to Kathmandu protesting predatory *Meterbyaj* (illegal usury) and coercive MFI multi-borrowing (*Laghubitta*) debt traps. Design a holistic administrative, legal, and financial-literacy response.',
      introduction:
        'Credit uplifts poor households only when enforceable interest caps, transparent collateral laws, and debt-counseling guard against modern debt bondage.',
      sections: [
        [
          '1. Structural Roots of Usury & Microfinance Distress',
          'Excluded from formal commercial banks lacking urban collateral, poor villagers sign blank *Tamasuk* promissory notes for *Meterbyaj* loan sharks charging 36%–60% monthly/compounded interest—or juggle overlapping loans across 4–5 MFIs using one loan to pay another until coercive recovery agents seize livestock and homesteads.',
        ],
        [
          '2. Enforcement of Anti-Usury Laws, Credit Bureau Caps & Formal Small Credit',
          'Strictly enforce the 2080 National Penal Code criminalization of unregistered usury (*Anuchit Len-Den*) via permanent DAO mediation-plus-prosecution panels cancelling fraudulent *Tamasuks*; mandate real-time *Credit Information Bureau (CIB)* integration blocking MFIs from cross-lending beyond single-borrower debt-service ratios and capping NRB interest spreads; and expand subsidized municipal/BFI collateral-free farm credit paired with ward-level financial literacy.',
        ],
      ],
      conclusion:
        'Combining stern DAO usury invalidation, strict MFI debt-cap integration, and accessible bank credit breaks rural debt servitude.',
    },
    ne: {
      title: 'लघुवित्त अति–ऋण, मिटरब्याज शोषण (अनुचित लेनदेन) र ग्रामीण वित्तीय साक्षरता सुशासन',
      question:
        'मिटरब्याज (अनुचित लेनदेन) र लघुवित्तको बहु–कर्जा जालोमा फसेका ग्रामीण पीडितहरू न्याय माग्दै काठमाडौँसम्म पैदल यात्रा गर्न बाध्य भए । यसको कानुनी, नियामकीय र वित्तीय साक्षरतामुखी दीर्घकालीन समाधान प्रस्तुत गर्नुहोस् ।',
      introduction:
        'औपचारिक बैङ्कमा सहज पहुँच नहुँदा गरिब किसान नक्कली तमसुक र दोहोरिएको लघुवित्त किस्ताको आधुनिक दासत्वमा फस्न पुग्दछन् ।',
      sections: [
        [
          '१. मिटरब्याज र लघुवित्त सङ्कटका कारण',
          'धनी साहुबाट दोब्बर–तेब्बर अङ्कका खाली तमसुक लेखाइ ३६%–६०% ब्याज असुल्ने तथा एउटै व्यक्तिले ४–५ लघुवित्तबाट कर्जा लिएर एकको किस्ता अर्काले तिर्ने चक्र र असुली कर्मचारीको दबाबले आत्महत्यासमेत निम्त्याएको छ ।',
        ],
        [
          '२. फौजदारी कारबाही, कर्जा सूचना सीमा र सस्तो औपचारिक कर्जा',
          '२०८० को अनुचित लेनदेन कसुर कानुनअनुसार जिल्ला प्रशासनमार्फत फर्जी तमसुक बदर र साहुमाथि कडा कारबाही निरन्तर राख्ने; सबै लघुवित्तलाई अनिवार्य कर्जा सूचना केन्द्र (CIB) मा जोडी दोहोरो कर्जा र कडा असुली रोक्ने तथा पालिका जमानीमा सस्तो बैङ्क कर्जा र वडा वित्तीय साक्षरता चलाइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'फर्जी तमसुक खारेजी, लघुवित्त दोहोरो कर्जा रोक र सहज स्थानीय बैङ्क पहुँचले ग्रामीण ऋण शोषण सधैँका लागि अन्त्य गर्दछ ।',
    },
    rubric: [
      ['Explained blank Tamasuk Meterbyaj traps and 4-5 overlapping MFI cross-borrowing cycles.', 'खाली तमसुक मिटरब्याज र बहु–लघुवित्त ऋण चक्र पहिचान गरिएको ।'],
      ['Proposed persistent Penal Code 2080 DAO redress, mandatory CIB MFI debt caps, and literacy.', 'अनुचित लेनदेन कारबाही, अनिवार्य CIB सीमा र स्थानीय कर्जा/साक्षरता सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2214',
    subject: 'Media & Public Accountability',
    marks: 5,
    sourceTitle: 'Public Service Broadcasting Act & Media Autonomy Principles',
    sourcePath: RTI_PDF,
    en: {
      title: 'Public Broadcasting Editorial Independence (Radio Nepal, Nepal TV & RSS Merger Safeguards)',
      question:
        'State broadcasters Radio Nepal, Nepal Television, and RSS run on taxpayer grants yet routinely function as uncritical government mouthpieces applauding ruling coalitions. How does transforming them into an independent *Public Service Broadcaster (PSB)* foster democracy?',
      introduction:
        'Publicly funded media must answer to citizens’ right to balanced facts—not act as an advertising agency for whichever party controls the Communications Ministry.',
      sections: [
        [
          '1. Flaws of Ministerial Control Over State Media',
          'Direct ministerial appointment of Chairs/GMs turns prime-time bulletins into ministerial ribbon-cutting diaries, sidelines critical policy voices, and erodes commercial viewership against private networks.',
        ],
        [
          '2. Independent Charter, Multiparty Board & Ring-Fenced Funding',
          'Under an autonomous **Public Service Broadcasting (PSB)** framework, replace ministerial appointees with an independent board vetted by Parliament representing journalists, educators, and linguistic minorities; establish an enforceable Editorial Independence Charter covering opposition and rural voices equally; and guarantee multi-year statutory budget formulas preventing executive retaliation over investigative reporting.',
        ],
      ],
      conclusion:
        'Arm’s-length governance and pluralistic editorial charters transform state mouthpieces into trusted BBC/NHK-style public broadcasters.',
    },
    ne: {
      title: 'सार्वजनिक प्रसारण सेवा (Radio Nepal, NTV, RSS) को सम्पादकीय स्वतन्त्रता र स्वायत्तता',
      question:
        'करदाताको रकमबाट चल्ने रेडियो नेपाल, नेपाल टेलिभिजन र रासस सधैँ सत्तासीन दलको प्रचारमुखी माध्यम बन्ने गरेको आलोचना छ । तिनलाई स्वतन्त्र "सार्वजनिक सेवा प्रसारक" (PSB) मा रूपान्तरण गर्ने संस्थागत उपाय लेख्नुहोस् ।',
      introduction:
        'सरकारी करबाट चल्ने सञ्चारमाध्यम सरकारको होइन, जनताको निष्पक्ष सूचना र बहुलवादी विचारको साझा मञ्च बन्नुपर्दछ ।',
      sections: [
        [
          '१. मन्त्रालय नियन्त्रित सरकारी सञ्चारको कमजोरी',
          'सञ्चार मन्त्रीबाट सोझै अध्यक्ष र महाप्रबन्धक नियुक्ति हुँदा समाचार बुलेटिन मन्त्रीको रिबन काटेको प्रचारमा सीमित हुने, प्रतिपक्ष र आलोचनात्मक आवाज दबिने र दर्शक विश्वास घट्ने समस्या छ ।',
        ],
        [
          '२. स्वतन्त्र बोर्ड, सम्पादकीय बडापत्र र सुरक्षित बजेट सूत्र',
          'संसदीय सुनुवाइमार्फत पत्रकार, प्राज्ञ र भाषिक अल्पसङ्ख्यक सम्मिलित स्वायत्त PSB बोर्ड गठन गर्ने, सत्ता–प्रतिपक्ष सन्तुलन राख्ने बाध्यकारी सम्पादकीय स्वतन्त्रता बडापत्र लागू गर्ने र खोजमूलक रिपोर्टिङमा बजेट नकाटिने बहुवर्षीय कोष सूत्र तोकिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्वायत्त बोर्ड र सुरक्षित बजेट सूत्रले सरकारी सञ्चारलाई विश्वसनीय जनताको सार्वजनिक प्रसारणमा बदल्दछ ।',
    },
    rubric: [
      ['Critiqued partisan ministerial appointments turning taxpayer outlets into coalition mouthpieces.', 'मन्त्रालय नियन्त्रणले सरकारी मिडिया सत्ता–प्रचारक बनेको औँल्याइएको ।'],
      ['Proposed Parliament-vetted independent PSB board, editorial charter, and protected multi-year funding.', 'स्वायत्त PSB बोर्ड, सम्पादकीय बडापत्र र सुरक्षित बजेट सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2215',
    subject: 'Press Freedom & Cyber Law',
    marks: 5,
    sourceTitle: 'Constitution Art. 19, Press Council Act & Electronic Transactions Act Sec. 47',
    sourcePath: RTI_PDF,
    en: {
      title: 'Press Council Self-Regulation vs Criminal Defamation Chilling Effects Under Electronic Transactions Act Sec. 47',
      question:
        'Police and influential politicians frequently arrest journalists under Section 47 of the Electronic Transactions Act 2063 (ETA) for critical Facebook posts or news articles—bypassing the Press Council. Analyze how Nepal should replace criminal cyber-libel with civil remedies.',
      introduction:
        'Handcuffing journalists under cyber-crime arrest warrants over critical reporting betrays Article 19’s guarantee against prior press censorship.',
      sections: [
        [
          '1. Misuse of ETA Sec. 47 Against Journalism',
          'Designed originally to police financial hacking and e-commerce fraud, vaguely worded ETA Section 47 ("morality, hatred, malice") grants police non-bailable arrest leverage, creating a severe chilling effect across local investigative outlets.',
        ],
        [
          '2. Repealing Criminal Cyber-Libel & Empowering Press Council Ethics',
          'Repeal ETA Section 47 over speech offenses; route online news accuracy/defamation disputes exclusively through strengthened, politically neutral **Press Council** mediation, mandatory right-of-reply corrections, and proportionate *civil* tort damages—reserving criminal law solely for genuine cyber-attacks, CSAM, fraud, and incitement to imminent violence.',
        ],
      ],
      conclusion:
        'Decriminalizing journalistic defamation while enforcing swift Press Council corrections defends both free speech and personal reputation fairly.',
    },
    ne: {
      title: 'प्रेस काउन्सिल स्व–नियमन बनाम विद्युतीय कारोबार ऐन दफा ४७ अन्तर्गत पत्रकार पक्राउको त्रास',
      question:
        'समाचार वा सामाजिक सञ्जाल टिप्पणीका आधारमा पत्रकार र नागरिकलाई प्रेस काउन्सिल छलेर विद्युतीय कारोबार ऐन २०६३ को दफा ४७ मा फौजदारी पक्राउ गर्ने क्रमले धारा १९ माथि प्रहार गरेको छ । गालीबेइज्जतीलाई देवानी उपचारतर्फ सार्ने सुधार लेख्नुहोस् ।',
      introduction:
        'पत्रकारिताको त्रुटि सुधार्ने माध्यम हतकडी र साइबर थुना होइन, व्यावसायिक आचारसंहिता, खण्डन र देवानी क्षतिपूर्ति हो ।',
      sections: [
        [
          '१. दफा ४७ को दुरुपयोग र भयको वातावरण',
          'विद्युतीय व्यापार सुरक्षाका लागि बनेको ऐनको अस्पष्ट दफा ४७ प्रयोग गरी शक्तिशाली व्यक्तिले आलोचनात्मक पत्रकारलाई थुन्ने प्रवृत्तिले खोज पत्रकारितामा स्व–सेन्सरसिप (Chilling Effect) फैलाएको छ ।',
        ],
        [
          '२. भाषणमा फौजदारी धारा खारेजी र सशक्त प्रेस काउन्सिल',
          'दफा ४७ बाट अभिव्यक्ति–सम्बन्धी फौजदारी सजाय हटाई समाचार विवाद स्वतन्त्र प्रेस काउन्सिलको खण्डन/आचारसंहिता र देवानी अदालतको क्षतिपूर्तिमा सीमित गर्ने तथा फौजदारी कानुन साइबर ह्याकिङ, बाल–शोषण र प्रत्यक्ष हिंसा उक्साहटमा मात्र प्रयोग गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'दफा ४७ को दुरुपयोग अन्त्य र निष्पक्ष प्रेस काउन्सिल स्व–नियमनले प्रेस स्वतन्त्रता र नागरिक प्रतिष्ठा दुवै जोगाउँछ ।',
    },
    rubric: [
      ['Exposed ETA Sec. 47 misuse imposing non-bailable arrests chilling investigative journalism.', 'दफा ४७ को दुरुपयोगले प्रेस स्वतन्त्रता र खोज पत्रकारितामा पारेको असर औँल्याइएको ।'],
      ['Recommended repealing speech-crime clauses, routing disputes via Press Council and civil remedies.', 'भाषणमा फौजदारी खारेजी, प्रेस काउन्सिल खण्डन र देवानी क्षतिपूर्ति सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2216',
    subject: 'Digital Rights & Platform Regulation',
    marks: 10,
    sourceTitle: 'Constitution Art. 17(2)(a) & Global Platform Governance Principles',
    sourcePath: CONST_PDF,
    en: {
      title: 'Regulating Social Media Platforms & Misinformation Without Infringing Art. 17 Free Expression',
      question:
        'Viral hate speech, deepfake scams, and unregistered foreign social-media giants raise genuine regulatory dilemmas in Nepal—yet unilateral Cabinet platform bans or vague "decency" directives risk authoritarian censorship. Design rights-respecting platform governance.',
      introduction:
        'Democratic states must hold trillion-dollar algorithmic platforms accountable for real-world harm without giving ministers arbitrary switches to silence critics.',
      sections: [
        [
          '1. Constitutional Pitfalls of Arbitrary Platform Bans',
          'Sudden sweeping executive shutdowns (like abrupt app bans via Directive) fail Art. 17(2)(a)’s *proportionality test*, cripple thousands of digital micro-entrepreneurs and diaspora families, and concentrate unchecked censorship power in ministerial bureaucrats.',
        ],
        [
          '2. Co-Regulatory Transparency, Local Grief Officers & Judicial Takedowns',
          'Enact a clear **Digital Services Act** through Parliament: compel large foreign platforms operating commercially in Nepal to maintain local tax registration and responsive *Nepali-language Grievance Officers*; regulate *harmful algorithmic amplification* (deepfake financial scams, child exploitation, election disinformation) via independent multi-stakeholder Media-Tech Regulators rather than Cabinet switches; and require *reasoned judicial orders* before permanent content takedowns.',
        ],
      ],
      conclusion:
        'Parliament-enacted Digital Services rules enforcing platform accountability and judicial warrants fight online harm while defending Art. 17 liberty.',
    },
    ne: {
      title: 'धारा १७ को वाक् स्वतन्त्रता कुण्ठित नगरी सामाजिक सञ्जाल र भ्रामक सूचना नियमन गर्ने ढाँचा',
      question:
        'सामाजिक सञ्जालमा फैलिने घृणास्पद अभिव्यक्ति, डिपफेक ठगी र विदेशी प्लेटफर्मको गैरजिम्मेवारी नियन्त्रण गर्न आवश्यक भए पनि मन्त्रिपरिषद्को तजबिजी प्रतिबन्धले धारा १७ को अभिव्यक्ति स्वतन्त्रता हनन गर्दछ । अधिकार–मैत्री सन्तुलित नियमन मोडल लेख्नुहोस् ।',
      introduction:
        'अनलाइन अपराध र ठगी रोक्ने नाममा पूरै प्लेटफर्म बन्द गर्नु वा मन्त्रीको आदेशमा आलोचना मेटाउनु लोकतान्त्रिक समाधान होइन ।',
      sections: [
        [
          '१. एकतर्फी प्लेटफर्म प्रतिबन्धका संवैधानिक जोखिम',
          'संसदीय ऐनबिना निर्देशिकाका भरमा सञ्जाल बन्द गर्दा धारा १७(२)(क) को समानुपातिकता सिद्धान्त उल्लङ्घन हुने, हजारौँ डिजिटल साना व्यवसायी मारमा पर्ने र राज्य सेन्सरसिपको बाटो खुल्ने खतरा हुन्छ ।',
        ],
        [
          '२. संसदीय डिजिटल सेवा ऐन, स्थानीय गुनासो अधिकृत र न्यायिक आदेश',
          'संसद्बाट डिजिटल सेवा ऐन बनाई ठुला विदेशी प्लेटफर्मलाई नेपालमा कर दर्ता र नेपालीभाषी गुनासो अधिकृत राख्न बाध्य पार्ने; एल्गोरिदम पारदर्शिता र डिपफेक/वित्तीय ठगी रोक्न स्वतन्त्र बहु–सरोकारवाला नियामक बनाउने तथा गम्भीर सामग्री हटाउँदा न्यायिक आदेश अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'संसदीय ऐन, प्लेटफर्म उत्तरदायित्व र न्यायिक वारेन्टमा आधारित नियमनले अनलाइन सुरक्षा र वाक् स्वतन्त्रता दुवै जोगाउँछ ।',
    },
    rubric: [
      ['Critiqued executive app shutdowns for failing Art. 17 proportionality and hurting SMEs.', 'तजबिजी प्रतिबन्धले धारा १७ को समानुपातिकता र साना डिजिटल उद्यममा पार्ने असर औँल्याइएको ।'],
      ['Proposed statutory Digital Services Act, local grievance officers, and judicial takedown orders.', 'संसदीय डिजिटल सेवा ऐन, स्थानीय गुनासो अधिकृत र न्यायिक आदेश सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2217',
    subject: 'Humanitarian & Migration Law',
    marks: 5,
    sourceTitle: 'Customary International Law (Non-Refoulement) & Immigration Act 2049',
    sourcePath: CONST_PDF,
    en: {
      title: 'Refugee & Statelessness Management Without 1951 Convention: Balancing Sovereignty and Non-Refoulement',
      question:
        'Nepal is not a signatory to the 1951 Refugee Convention, yet hosts Tibetan, Bhutanese remnants, and urban asylum seekers (Rohingya, Afghan, etc.) without a domestic Refugee Act. How can Nepal balance border sovereignty with customary *Non-Refoulement* duties?',
      introduction:
        'Acting purely through ad-hoc Cabinet grace leaves genuine persecution survivors in legal limbo while eroding transparent immigration border control.',
      sections: [
        [
          '1. Consequences of Nepal’s Statutory Vacuum',
          'Without domestic Refugee Status Determination (RSD) procedures under the Immigration Act 2049, urban asylum seekers face perpetual fines for "overstaying," arbitrary detention risk, and exclusion from formal bank accounts or schooling—while porous borders invite exploitation by traffickers.',
        ],
        [
          '2. Enacting a Pragmatic Domestic Asylum & Humanitarian Screening Rule',
          'Without surrendering sovereign border discretion, adopt clear Home Ministry statutory rules honoring customary international *Non-Refoulement* (never deporting persons facing proven torture/persecution); issue biometric temporary humanitarian residence IDs permitting basic healthcare and schooling in coordination with UNHCR; and pursue dignified third-country resettlement.',
        ],
      ],
      conclusion:
        'Biometric humanitarian permits and clear domestic RSD screening replace ad-hoc ambiguity with humane, sovereign order.',
    },
    ne: {
      title: '१९५१ महासन्धि बाहिर रहेर शरणार्थी र राज्यविहीनता व्यवस्थापन: सार्वभौमिकता र गैर–फिर्ता (Non-Refoulement) सन्तुलन',
      question:
        'नेपाल १९५१ को शरणार्थी महासन्धिको पक्ष राष्ट्र नभए पनि तिब्बती, भुटानी तथा सहरी शरणार्थी (रोहिङ्ग्या आदि) को आश्रयस्थल बनेको छ । राष्ट्रिय शरणार्थी ऐन अभावमा सीमा सार्वभौमिकता र मानवीय गैर–फिर्ता (Non-Refoulement) दायित्वबीच सन्तुलन कसरी मिलाउने ?',
      introduction:
        'स्पष्ट घरेलु कार्यविधि नहुँदा वास्तविक शरणार्थी अनिश्चित अस्थायीपनमा फस्छन् र राज्यको अध्यागमन रेकर्डसमेत पारदर्शी हुँदैन ।',
      sections: [
        [
          '१. कानुनी रिक्तताको व्यावहारिक समस्या',
          'अध्यागमन ऐन २०४९ मा शरणार्थी पहिचान (RSD) कार्यविधि नहुँदा सहरी शरणार्थीमाथि ओभर–स्टे जरिवाना, बैङ्क–शिक्षा वञ्चना र मानव तस्करको शोषण बढ्ने जोखिम छ ।',
        ],
        [
          '२. सार्वभौम मानवीय छनोट र बायोमेट्रिक अस्थायी परिचयपत्र',
          'राष्ट्रिय सुरक्षा र सीमा नियन्त्रण कायम राख्दै यातना/हिंसाको जोखिम भएका व्यक्तिलाई जबरजस्ती नफर्काउने प्रथाजनित Non-Refoulement सिद्धान्त पालन गर्ने; गृह मन्त्रालय र UNHCR समन्वयमा बायोमेट्रिक अस्थायी मानवीय परिचयपत्र दिई आधारभूत शिक्षा–स्वास्थ्य र तेस्रो देश पुनर्वास सहजीकरण गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'बायोमेट्रिक मानवीय दर्ता र स्पष्ट घरेलु छनोट मापदण्डले राष्ट्रिय सुरक्षा र अन्तर्राष्ट्रिय मानवीय उत्तरदायित्वबीच सन्तुलन कायम गर्दछ ।',
    },
    rubric: [
      ['Identified statutory vacuum creating overstay limbo and border/trafficking risks.', 'कानुनी रिक्तताले शरणार्थी अन्योल र अध्यागमन जोखिम बढाएको पहिचान गरिएको ।'],
      ['Recommended domestic RSD screening honoring Non-Refoulement via biometric humanitarian permits.', 'Non-Refoulement, बायोमेट्रिक अस्थायी परिचयपत्र र पुनर्वास सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2218',
    subject: 'Labor Diplomacy & Governance',
    marks: 10,
    sourceTitle: 'Foreign Employment Act 2064 & Bilateral Labor Agreements',
    sourcePath: GG_PDF,
    en: {
      title: 'Labor Diplomacy & Bilateral MoU Enforcement Protecting Nepalese Domestic & Migrant Workers Abroad',
      question:
        'Over 2,000 Nepalese youth leave daily for the Gulf, Malaysia, Europe, and Japan—yet "Free Visa, Free Ticket" rules fail, women domestic-worker travel bans drive illegal human-trafficking routes, and embassies lack legal attaches. Overhaul Nepal’s labor diplomacy governance.',
      introduction:
        'Remittances sustain Nepal’s macroeconomy only through immense human sacrifice—making protective, dignified migration governance a supreme constitutional duty.',
      sections: [
        [
          '1. Regulatory Failures at Home & Mission Deficits Abroad',
          'Manpower agents extract illegal Rs. 2–4 lakh cash fees behind fake "zero-cost" bank receipts; blanket age/gender bans on Gulf domestic work push rural women onto perilous Visited-Visa trafficking circuits via Delhi/Mumbai; and understaffed Nepalese embassies in Riyadh, Doha, and Kuala Lumpur struggle to pursue unpaid-wage or blood-money claims.',
        ],
        [
          '2. G2G Corridors, Employer-Pays MoUs & Mission Legal Empowerment',
          'Shift from private brokerage toward transparent G2G pipelines (Korea EPS / Japan SSW / European care corridors) enforcing *Employer-Pays* recruitment; replace discriminatory women’s domestic-worker bans with licensed bilateral standard contracts backed by mandatory mission registration and emergency shelters; digitalize DoFE grievance tracing; and deploy fluent Arabic/Malay labor attaches and welfare-fund legal defense retainers across top destination missions.',
        ],
      ],
      conclusion:
        'Expanding transparent G2G corridors, repealing counterproductive women’s bans, and deploying mission legal attaches safeguard migrant dignity.',
    },
    ne: {
      title: 'श्रम कूटनीति र द्विपक्षीय सम्झौता कार्यान्वयन: वैदेशिक रोजगारी तथा घरेलु कामदार संरक्षण',
      question:
        'दैनिक २,००० भन्दा बढी युवा विदेशिँदा "निःशुल्क भिसा–टिकट" कागजमै सीमित हुनु, महिला घरेलु कामदार प्रतिबन्धले अवैध तस्करी बढाउनु र दूतावासमा कानुनी जनशक्ति अभाव हुनु मुख्य समस्या हुन् । श्रम कूटनीति र वैदेशिक रोजगार सुशासन सुधार प्रस्तुत गर्नुहोस् ।',
      introduction:
        'अर्थतन्त्र धान्ने विप्रेषण पठाउने श्रमिकको ज्यान, पारिश्रमिक र मर्यादा जोगाउनु राज्यको प्राथमिक संवैधानिक दायित्व हो ।',
      sections: [
        [
          '१. घरेलु म्यानपावर र वैदेशिक नियोगका कमजोरी',
          'कागजमा शून्य लागत देखाएर २–४ लाख असुलिने, महिला घरेलु कामदारमाथि प्रतिबन्ध लगाउँदा भिजिट भिसामा भारत हुँदै मानव तस्करी झन् बढ्ने र खाडी/मलेसियास्थित नेपाली दूतावासमा वकिल तथा दोभासे अभावले पीडितले न्याय नपाउने अवस्था छ ।',
        ],
        [
          '२. G2G विस्तार, प्रतिबन्धको साटो सुरक्षित करार र नियोग सशक्तीकरण',
          'कोरिया (EPS) र जापान मोडलमा रोजगारदाताले नै खर्च बेहोर्ने (Employer-Pays) G2G प्रणाली विस्तार गर्ने; महिलामाथिको विभेदकारी प्रतिबन्ध हटाई द्विपक्षीय मानक करार, दूतावास दर्ता र सुरक्षित आवासगृह चलाउने तथा कल्याणकारी कोषबाट प्रमुख गन्तव्य नियोगमा अरबी/मलयभाषी श्रम सहचारी र वकिल खटाइनु पर्दछ ।',
        ],
      ],
      conclusion:
        'पारदर्शी G2G प्रणाली, सुरक्षित महिला श्रम करार र दूतावासमा कानुनी प्रतिरक्षा व्यवस्था नै प्रभावकारी श्रम कूटनीति हो ।',
    },
    rubric: [
      ['Critiqued fake zero-cost receipts, counterproductive domestic-worker bans, and weak mission defense.', 'नक्कली शून्य लागत, महिला प्रतिबन्धको तस्करी असर र दूतावास कमजोरी औँल्याइएको ।'],
      ['Advocated G2G/Employer-Pays corridors, regulated women’s contracts, and bilingual embassy lawyers.', 'G2G विस्तार, मानक करार र दूतावासमा भाषिक वकिल सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2219',
    subject: 'Central Bank Governance',
    marks: 5,
    sourceTitle: 'Nepal Rastra Bank Act 2058 & Monetary Independence',
    sourcePath: PF_PDF,
    en: {
      title: 'Nepal Rastra Bank Central-Bank Independence vs Fiscal Dominance & Directed-Lending Pressures',
      question:
        'Why does safeguarding the operational autonomy of Nepal Rastra Bank (NRB) under the NRB Act 2058 matter when Finance Ministers pressure the central bank to slash rates, monetize fiscal deficits, or relax bank-loan write-off rules?',
      introduction:
        'Short-term electoral credit booms engineered by subordinating central banks invariably trigger runaway inflation, import depletion, and banking collapse.',
      sections: [
        [
          '1. Threats of Fiscal Dominance & Politicized Monetary Policy',
          'Under NRB Act 2058, statutory 5-year Governor tenure and overdraft caps protect price and external-sector stability (sustaining India peg and FX reserves). Yet periodic ministerial suspension attempts, lobbying by big real-estate debtors for arbitrary interest caps, and excessive directed-lending quotas risk eroding NRB credibility.',
        ],
        [
          '2. Strengthening Transparent Accountability Alongside Operational Autonomy',
          'Strictly respect Governor tenure immunity unless proven statutory misconduct occurs via judicial inquiry; keep Treasury deficit borrowing capped strictly within NRB Act limits; and pair autonomy with transparent Parliamentary Finance Committee briefings explaining Monetary Policy trade-offs.',
        ],
      ],
      conclusion:
        'Insulating NRB monetary policy from partisan fiscal dominance anchors inflation stability and investor confidence.',
    },
    ne: {
      title: 'नेपाल राष्ट्र बैङ्कको स्वायत्तता बनाम वित्तीय प्रभुत्व (Fiscal Dominance) र ब्याजदर राजनीतिकरण',
      question:
        'अर्थ मन्त्रालय वा राजनीतिक नेतृत्वले राष्ट्र बैङ्कलाई सस्तो ब्याजदर, घाटा बजेट पूर्ति वा ऋणी संरक्षणका लागि दबाब दिँदा केन्द्रीय बैङ्कको स्वायत्तता (ऐन २०५८) जोगाउनु किन महत्त्वपूर्ण छ, विश्लेषण गर्नुहोस् ।',
      introduction:
        'अल्पकालीन राजनीतिक लोकप्रियताका लागि केन्द्रीय बैङ्कको मौद्रिक निर्णयमा हस्तक्षेप गर्दा महँगी, विदेशी मुद्रा सङ्कट र बैङ्किङ अस्थिरता निम्तिन्छ ।',
      sections: [
        [
          '१. वित्तीय प्रभुत्व र निर्देशित कर्जा दबाबको खतरा',
          'ऐन २०५८ ले मूल्य स्थिरता र शोधनान्तर रक्षाका लागि ५ वर्षे गभर्नर कार्यकाल र सरकारी ओभरड्राफ्ट सीमा तोके पनि बेलाबखत गभर्नर निलम्बन प्रयास, ठुला ऋणीको ब्याजदर दबाब र अत्यधिक निर्देशित कर्जाले नियामकीय विश्वसनीयता कमजोर पार्दछ ।',
        ],
        [
          '२. परिचालन स्वायत्तता र संसदीय जवाफदेहिता सन्तुलन',
          'न्यायिक छानबिनबिना गभर्नर निलम्बन नहुने सुरक्षा कडाइ गर्ने, सरकारी ऋण ओभरड्राफ्ट सीमा पालना गर्ने तथा स्वायत्ततासँगै राष्ट्र बैङ्कले संसदीय अर्थ समितिमा पारदर्शी मौद्रिक प्रतिवेदन पेस गर्ने अभ्यास सुदृढ गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'राजनीतिक दबाबमुक्त परिचालन स्वायत्तता र संसदीय पारदर्शिताले मुद्रास्फीति नियन्त्रण र बैङ्किङ स्थायित्व जोगाउँछ ।',
    },
    rubric: [
      ['Cited NRB Act 2058 tenure/overdraft shields and inflation/FX risks of political rate interference.', 'ऐन २०५८ को कार्यकाल–ओभरड्राफ्ट सीमा र हस्तक्षेपको महँगी जोखिम औँल्याइएको ।'],
      ['Balanced strict statutory independence with Parliamentary Finance Committee briefings.', 'कार्यकाल सुरक्षा र संसदीय अर्थ समिति जवाफदेहिता सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2220',
    subject: 'Capital Market & Insurance Oversight',
    marks: 5,
    sourceTitle: 'Securities Act 2063 (SEBON) & Insurance Act 2079 (NIA)',
    sourcePath: GG_PDF,
    en: {
      title: 'Strengthening Securities Board (SEBON) & Insurance Authority (NIA) Market Surveillance Independence',
      question:
        'Insider trading, circular share-price pumping, and delayed insurance claims undermine millions of Nepali retail investors and policyholders. Propose governance and surveillance reforms for SEBON and the Nepal Insurance Authority (NIA).',
      introduction:
        'Trust in Nepal’s capital and insurance markets collapses when regulators delay licensing probes or fail to prosecute connected market manipulators.',
      sections: [
        [
          '1. Governance & Enforcement Vulnerabilities',
          'Prolonged leadership vacancies inside SEBON stall IPO pipelines, while manual surveillance lets insider leaks around hydropower mergers and artificial low-float stock corners trap small investors; meanwhile, NIA struggles with fake crop/health insurance claims and delayed disaster payouts.',
        ],
        [
          '2. Real-Time Surveillance & Depoliticized Merit Appointments',
          'Mandate strict timeline-bound merit appointments 30 days ahead of SEBON/NIA chair expiry; deploy automated AI/algorithmic NEPSE order-book surveillance flagging abnormal pre-announcement volume spikes with swift disgorgement fines; and enforce NIA digital claims TAT (<30 days) backed by an Insurance Ombudsman.',
        ],
      ],
      conclusion:
        'Automated NEPSE manipulation detection and strict NIA claim turnaround deadlines protect retail savers across Nepal.',
    },
    ne: {
      title: 'नेपाल धितोपत्र बोर्ड (SEBON) र नेपाल बिमा प्राधिकरण (NIA) को स्वतन्त्र बजार निगरानी सुदृढीकरण',
      question:
        'भित्री कारोबार (Insider Trading), सेयर मूल्य कृत्रिम चलखेल र बिमा दाबी भुक्तानी ढिलाइले लाखौँ साना लगानीकर्ता र बीमित पीडित छन् । SEBON र बिमा प्राधिकरणको संस्थागत सुशासन र प्रविधि निगरानी सुधार लेख्नुहोस् ।',
      introduction:
        'पुँजीबजार र बिमा क्षेत्रको विकास नियामकको निष्पक्ष छानबिन क्षमता र समयमै पाउने दाबी सुरक्षामा निर्भर रहन्छ ।',
      sections: [
        [
          '१. नियामकीय रिक्तता र बजार चलखेलका कमजोरी',
          'SEBON अध्यक्ष नियुक्तिमा महिनौँको राजनीतिक अवरोधले पुँजी परिचालन रोकिने, सूचना चुहावट र लो–क्याप सेयर कर्नरिङमा कडा कारबाही नहुने तथा बिमा प्राधिकरणले विपद् र कृषि बिमा दाबी ढिलाइ रोक्न नसकेको समस्या छ ।',
        ],
        [
          '२. स्वचालित निगरानी प्रविधि र समयबद्ध नियुक्ति',
          'पदावधि सकिनु ३० दिनअघि नै योग्यताक्रमबाट अध्यक्ष नियुक्त गर्ने नियम कडाइ गर्ने, NEPSE को शङ्कास्पद कारोबार र भित्री सूचना चुहावट पत्ता लगाउने स्वचालित निगरानी प्रणाली लागू गर्ने र ३० दिनभित्र बिमा दाबी भुक्तानी तथा बिमा लोकपाल (Ombudsman) सक्रिय गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्वचालित बजार निगरानी प्रविधि र समयबद्ध नियुक्तिले साना लगानीकर्ता र बीमितको विश्वास सुदृढ गर्दछ ।',
    },
    rubric: [
      ['Diagnosed leadership vacancies, insider/cornering blind spots, and delayed insurance claims.', 'नियुक्ति ढिलाइ, भित्री कारोबार र बिमा दाबी अवरोध पहिचान गरिएको ।'],
      ['Proposed 30-day pre-expiry appointments, algorithmic NEPSE surveillance, and Insurance Ombudsman.', 'अग्रिम नियुक्ति, स्वचालित निगरानी र बिमा लोकपाल सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2221',
    subject: 'Economic Crime Enforcement',
    marks: 5,
    sourceTitle: 'Revenue Leakage Act 2052 (DRI) & Money Laundering Prevention Act 2064 (DMLI)',
    sourcePath: CORR_PDF,
    en: {
      title: 'Revenue Investigation (DRI) & Anti-Money Laundering (DMLI) Synergy vs Business Harassment Critique',
      question:
        'While Nepal’s Department of Revenue Investigation (DRI) and Department of Money Laundering Investigation (DMLI) battle tax evasion and illicit wealth, private chambers complain that shifting them under OPMCM bred selective political raids. Propose balanced enforcement.',
      introduction:
        'Combating billion-rupee evasion and FATF dirty-money flows requires fearless professionalism—never partisan extortion against business rivals.',
      sections: [
        [
          '1. Risks of Politicized Economic-Crime Raids',
          'Operating DRI and DMLI directly under the Prime Minister’s political wing without transparent case-selection thresholds invites allegations of vindictive raids against uncooperative entrepreneurs while stalling probes against politically sheltered smugglers.',
        ],
        [
          '2. Risk-Engine Targeting, Specialized Cadres & Judicial Oversight',
          'Anchor DRI/DMLI inspections strictly to objective automated customs/IRD/FIU-Nepal risk anomalies (VCTS, VAT gap, suspicious wire flags); build permanent specialized forensic-accounting investigation cadres rather than rapid generalist transfers; and grant entrepreneurs clear pre-seizure administrative hearings and swift Revenue Tribunal remedies.',
        ],
      ],
      conclusion:
        'Algorithmic case triggers and specialized career investigators combat tax evasion credibly without chilling honest enterprise.',
    },
    ne: {
      title: 'राजस्व अनुसन्धान विभाग (DRI) र सम्पत्ति शुद्धीकरण विभाग (DMLI) को व्यावसायिकता बनाम राजनीतिक त्रास',
      question:
        'कर छली र कालोधन नियन्त्रण गर्ने DRI र DMLI प्रधानमन्त्री कार्यालयमातहत रहँदा विपक्षी वा असहयोगी व्यवसायी तर्साउने हतियार बनेको निजी क्षेत्रको गुनासो छ । निष्पक्ष र तथ्य–आधारित आर्थिक अपराध अनुसन्धान कसरी सुनिश्चित गर्ने ?',
      introduction:
        'आर्थिक अपराध नियन्त्रणका निकाय राजनीतिक प्रतिशोधबाट मुक्त भई स्वतन्त्र प्रमाण र वित्तीय विश्लेषणका आधारमा चल्नुपर्दछ ।',
      sections: [
        [
          '१. तजबिजी छापा र राजनीतिक शङ्काको असर',
          'स्पष्ट जोखिम सूचकबिना प्रधानमन्त्री मातहतबाट छानिएका मुद्दामा छापा मार्दा लगानीको मनोबल घट्ने र ठुला पहुँचवाला तस्कर जोगिने आरोप लाग्ने गरेको छ ।',
        ],
        [
          '२. डेटा–आधारित केस छनोट र फरेन्सिक विशेषज्ञ क्याडर',
          'VCTS, भन्सार–मूल्य अन्तर र वित्तीय जानकारी इकाइ (FIU) को स्वचालित जोखिम सूचकका आधारमा मात्र अनुसन्धान थाल्ने नियम बनाउने, छिटो सरुवा नहुने फरेन्सिक लेखा विशेषज्ञ समूह विकास गर्ने तथा व्यवसायीलाई जफतपूर्व स्पष्ट सुनुवाइ र राजस्व न्यायाधिकरणको छिटो उपचार दिइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्वचालित वित्तीय जोखिम सूचक र स्थायी फरेन्सिक अनुसन्धान टोलीले इमानदार व्यवसाय जोगाउँदै कर छलीमा कडा प्रहार गर्दछ ।',
    },
    rubric: [
      ['Addressed the tension between tax/AML enforcement and selective political business raids.', 'कर/सम्पत्ति शुद्धीकरण कारबाही र तजबिजी राजनीतिक छापा तनाव विश्लेषण गरिएको ।'],
      ['Recommended FIU/VCTS risk-triggered probes, forensic cadres, and due-process safeguards.', 'FIU/VCTS जोखिम सूचक, फरेन्सिक क्याडर र सुनुवाइ सुरक्षा सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2222',
    subject: 'Green Public Audit',
    marks: 5,
    sourceTitle: 'Constitution Art. 241, Audit Act 2075 & INTOSAI Environmental Auditing',
    sourcePath: PF_PDF,
    en: {
      title: 'Auditing Climate Finance, Carbon Credits & Green Grants Under OAG Environmental Performance Audits',
      question:
        'As Nepal secures millions from the Green Climate Fund (GCF), REDD+ forest carbon deals, and climate adaptation loans, how should the Office of the Auditor General (OAG) audit beyond basic vouchers into real climate impact?',
      introduction:
        'Greenwashing climate loans into generic concrete retaining walls steals vital protection from vulnerable Himalayan and Terai communities.',
      sections: [
        [
          '1. Risks Inside Climate-Tagged Budgets',
          'Although Nepal pioneers *Climate Budget Coding*, ministries frequently re-label routine rural road digging as "climate adaptation" to attract donor money while carbon-revenue sharing with local community forest user groups (CFUGs) lacks verifiable tracking.',
        ],
        [
          '2. OAG Climate-Performance Audit Framework (INTOSAI WGEA)',
          'Deploy specialized OAG environmental/hydrology audit teams verifying whether GCF and climate-tagged projects actually reduced flood exposure or preserved canopy cover (*3Es + Equity & Ecology*); audit carbon-offset baseline integrity; and trace REDD+ payments straight down to local CFUG bank accounts.',
        ],
      ],
      conclusion:
        'Independent OAG environmental performance audits guard international climate credibility and protect forest communities’ rightful carbon share.',
    },
    ne: {
      title: 'जलवायु वित्त, कार्बन व्यापार र हरित अनुदानको महालेखापरीक्षक (OAG) मार्फत वातावरणीय कार्यमूलक लेखापरीक्षण',
      question:
        'हरित जलवायु कोष (GCF), REDD+ कार्बन सम्झौता र अनुकूलन अनुदान भित्रिँदै गर्दा महालेखापरीक्षकको कार्यालय (OAG) ले सामान्य बिल–भौचरभन्दा माथि उठेर वास्तविक जलवायु प्रभावको लेखापरीक्षण कसरी गर्नुपर्दछ ?',
      introduction:
        'नियमित सडक खन्ने बजेटलाई "जलवायु अनुकूलन" को लेबल लगाएर खर्च गरिने हरित–छल (Greenwashing) रोक्न वैज्ञानिक लेखापरीक्षण अपरिहार्य छ ।',
      sections: [
        [
          '१. जलवायु–ट्याग बजेट र कार्बन बाँडफाँटको जोखिम',
          'जलवायु बजेट कोडिङ भए पनि साधारण डोजर सडक र सामान्य तालिमलाई अनुकूलन खर्चमा जोड्ने तथा सामुदायिक वन उपभोक्ता समूह (CFUG) सम्म पुग्नुपर्ने कार्बन भुक्तानीको पारदर्शी ट्र्याकिङ नपुग्ने समस्या छ ।',
        ],
        [
          '२. OAG को वातावरणीय कार्यमूलक लेखापरीक्षण (WGEA) ढाँचा',
          'महालेखापरीक्षकमा जलवायु र वन विज्ञ सम्मिलित विशेष लेखापरीक्षण टोली बनाई GCF तथा अनुकूलन खर्चले बाढी–पहिरो जोखिम घटेको वा वन जोगिएको वस्तुगत प्रभाव (३E + पारिस्थितिकी) जाँच्ने र कार्बन आम्दानी स्थानीय CFUG खातासम्म पुगे–नपुगेको अनुगमन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'वैज्ञानिक वातावरणीय कार्यमूलक लेखापरीक्षणले अन्तर्राष्ट्रिय जलवायु विश्वास बढाउँदै सामुदायिक वन उपभोक्ताको हक सुरक्षित गर्दछ ।',
    },
    rubric: [
      ['Exposed climate-budget greenwashing and CFUG carbon revenue-tracking gaps.', 'जलवायु बजेट हरित–छल र सामुदायिक वन कार्बन बाँडफाँट जोखिम पहिचान गरिएको ।'],
      ['Applied INTOSAI environmental performance auditing tracing ecological results and CFUG payouts.', 'वातावरणीय कार्यमूलक लेखापरीक्षण र CFUG खाता ट्र्याकिङ सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2223',
    subject: 'Municipal Council Oversight',
    marks: 5,
    sourceTitle: 'Local Government Operation Act 2074 (Sec. 22) & Municipal Assembly Committees',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Strengthening Municipal Standing Thematic Committees (*Bishayagat Samiti*) Oversight Inside Councils',
      question:
        'While Federal Parliament relies on active Thematic and Public Accounts Committees, most of Nepal’s 753 Municipal and Rural Assemblies meet only twice a year to rubber-stamp the Mayor’s budget without active standing scrutiny. Propose institutional reforms.',
      introduction:
        'Without active year-round Assembly oversight panels, local governance risks drifting into unaccountable "one-person Mayoral presidentialism."',
      sections: [
        [
          '1. Dormancy of Local Assembly Committees',
          'Under LGOA, Municipal Assemblies can establish Account (*Lekha*), Legislation (*Bidhayan*), and Good Governance Committees, yet in practice most exist only on paper, deprived of technical secretaries, meeting spaces, or OAG audit reports.',
        ],
        [
          '2. Activating Municipal Public Accounts & Legislation Panels',
          'Mandate forming a non-executive **Municipal Account Committee** chaired preferably by the non-ruling council opposition; obligate the CAO to submit quarterly budget execution and internal-audit reports directly to Assembly committees; and fund dedicated Assembly research/clerical staff independent of the Mayor’s personal office.',
        ],
      ],
      conclusion:
        'Independent Account and Legislation Committees inside all 753 Assemblies restore vital local checks and balances year-round.',
    },
    ne: {
      title: 'नगर तथा गाउँ सभाभित्रका विषयगत तथा लेखा समितिहरूको निगरानी भूमिका सुदृढीकरण',
      question:
        'सङ्घीय संसद्मा लेखा र विषयगत समिति सक्रिय रहे पनि अधिकांश स्थानीय सभा वर्षमा दुई पटक बजेट ताली बजाउन मात्र बस्ने र विषयगत समिति निष्क्रिय रहने अवस्था छ । स्थानीय सभाको निगरानी बलियो बनाउने उपाय लेख्नुहोस् ।',
      introduction:
        'सक्रिय विषयगत समिति नहुँदा स्थानीय तहमा मेयर वा अध्यक्षको एकल निर्णय हाबी भई आन्तरिक नियन्त्रण सन्तुलन कमजोर हुन्छ ।',
      sections: [
        [
          '१. स्थानीय सभाका समितिहरूको निष्क्रियता',
          'ऐनले लेखा, विधायन र सुशासन समितिको परिकल्पना गरे पनि बैठक भत्ता, स्वतन्त्र सचिवालय र महालेखा प्रतिवेदनमा पहुँच नहुँदा अधिकांश समिति कागजमै सीमित छन् ।',
        ],
        [
          '२. सक्रिय स्थानीय लेखा र विधायन समिति मोडल',
          'कार्यपालिकाबाहिरका सदस्य (सकेसम्म अल्पमत/विपक्षी दलका सदस्य) को नेतृत्वमा अनिवार्य स्थानीय लेखा समिति गठन गर्ने, त्रैमासिक खर्च र आन्तरिक लेखापरीक्षण प्रतिवेदन सीधै समितिमा पेस गर्ने तथा मेयर सचिवालयभन्दा स्वतन्त्र सभा–सचिवालय जनशक्ति खटाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्वतन्त्र सचिवालयसहितको सक्रिय स्थानीय लेखा समितिले वर्षैभरि पालिका खर्च र कानुन निर्माणमा आन्तरिक सन्तुलन कायम राख्दछ ।',
    },
    rubric: [
      ['Contrasted Federal PAC scrutiny against dormant 2-session rubber-stamp local Assemblies.', 'वर्षमा दुई पटक मात्र बस्ने सभा र निष्क्रिय स्थानीय समिति आलोचना गरिएको ।'],
      ['Recommended opposition/non-executive Municipal Account Committees and independent assembly staff.', 'गैर–कार्यपालिका नेतृत्वको लेखा समिति र स्वतन्त्र सचिवालय सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2224',
    subject: 'Digital Government Architecture',
    marks: 5,
    sourceTitle: 'Nagarik App Directives & Digital Public Infrastructure Interoperability',
    sourcePath: GG_PDF,
    en: {
      title: 'Evaluating Nepal’s *Nagarik App* Interoperability, API Security & Federal-Municipal Integration',
      question:
        'Nepal’s flagship *Nagarik App* pulls Citizenship, PAN, Academic, and Police Clearance records into citizens’ phones—yet users still carry photocopies to palikas because servers lose sync or wards reject digital IDs. Recommend upgrades for seamless adoption.',
      introduction:
        'A citizen super-app succeeds only when legal recognition, municipal integration, and backend server resilience eliminate physical paper queues altogether.',
      sections: [
        [
          '1. Adoption Friction Inside *Nagarik App*',
          'Mismatched Nepali/English spellings across Home Ministry Citizenship, NID, and SIM-KYC databases reject authentic citizens at login; many ward clerks refuse digital QR cards out of unfamiliarity; and municipal property taxes or building permits remain disconnected.',
        ],
        [
          '2. Fixing Master Data Sync, Legal Equivalence & Palika APIs',
          'Establish a unified **Master Citizen Demographic Correction Window** resolving cross-registry spelling mismatches cleanly; legally mandate every federal, provincial, and municipal desk to accept *Nagarik App* QR-signed documents equal to wet-stamped paper; and onboard all 753 *SuTRA/municipal* tax and vital-event APIs with GIDC disaster-recovery uptime.',
        ],
      ],
      conclusion:
        'Clean cross-registry data sync, mandatory QR legal acceptance, and palika API onboarding make *Nagarik App* a true paperless companion.',
    },
    ne: {
      title: 'नेपालको "नागरिक एप" (Nagarik App) को अन्तरसञ्चालनशीलता, API सुरक्षा र पालिका एकीकरण मूल्याङ्कन',
      question:
        'नागरिक एपमा नागरिकता, प्यान, शैक्षिक प्रमाणपत्र र पुलिस रिपोर्ट जोडिए पनि डेटा नमिलेर लगइन नहुने र वडा कार्यालयले डिजिटल प्रमाण नमान्ने समस्या अझै छ । पूर्ण कागजरहित सेवाका लागि सुधार उपाय लेख्नुहोस् ।',
      introduction:
        'नागरिक एपको सफलता फोटोकपी बोक्ने बाध्यता सधैँका लागि अन्त्य गरी तीनै तहका सर्भरबीच निर्बाध डेटा प्रवाह हुनुमा निहित छ ।',
      sections: [
        [
          '१. नागरिक एप प्रयोगका मुख्य प्राविधिक र प्रशासनिक बाधा',
          'नागरिकता, राष्ट्रिय परिचयपत्र र सिमकार्ड दर्तामा नाम/जन्ममिति अक्षर नमिलेर लगइन अड्किने, कर्मचारीले मोबाइल QR प्रमाणपत्र अस्वीकार गर्ने र ७५३ पालिकाको कर–सिफारिस पूर्ण नजोडिएको अवस्था छ ।',
        ],
        [
          '२. डेटा मिलान सञ्झ्याल, कानुनी मान्यता र पालिका API जोडाई',
          'मन्त्रालयबीचको अक्षर–फरक सच्याउने एकद्वार अनलाइन डेटा मिलान सञ्झ्याल बनाउने, नागरिक एपको QR प्रमाणित कागजलाई सक्कलसरह मान्न सबै सरकारी कार्यालयलाई बाध्यकारी बनाउने र ७५३ वटै पालिकाको कर तथा घटना दर्ता API सँग सुरक्षित जोडाई गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सहज डेटा सच्याउने संयन्त्र, बाध्यकारी QR मान्यता र पालिका API एकीकरणले नागरिक एपलाई वास्तविक डिजिटल राज्यद्वार बनाउँछ ।',
    },
    rubric: [
      ['Identified cross-database spelling mismatches, clerk QR refusal, and missing palika integration.', 'डेटा अक्षर नमिल्ने, QR अस्वीकार र पालिका प्रणाली नजोडिएको समस्या औँल्याइएको ।'],
      ['Proposed demographic sync windows, mandatory QR legal validity, and 753-palika API onboarding.', 'डेटा मिलान सुविधा, अनिवार्य QR मान्यता र पालिका API एकीकरण सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2225',
    subject: 'Legislative Oversight of Rules',
    marks: 5,
    sourceTitle: 'Parliamentary Delegated Legislation Committee & Constitutional Checks',
    sourcePath: CONST_PDF,
    en: {
      title: 'Parliamentary Sub-Committees on Subordinate Legislation: Auditing Executive Rules Beyond Statutory Bounds',
      question:
        'Ministries routinely pack substantive taxes, citizen penalties, or sweeping prohibitions inside Cabinet *Niyamawali* (Regulations) and Departmental *Nirdeshika*—far exceeding the parent Act passed by Parliament. Strengthen Nepal’s Delegated Legislation scrutiny.',
      introduction:
        'Executive rule-making saves legislative time, yet unchecked subordinate regulations quietly usurp Parliament’s constitutional monopoly over taxation and liberty.',
      sections: [
        [
          '1. Silent Executive Overreach via *Niyamawali* and *Nirdeshika*',
          'Although Nepal’s National Assembly maintains a *Delegated Management and Government Assurances Committee*, ministries often omit mandatory laying of rules before Parliament, draft vague "catch-all" powers, or levy fees via non-statutory *Karyabidhi* without Gazette indexing.',
        ],
        [
          '2. Mandatory 30-Day Parliamentary Laying & Fast-Track Annulment',
          'Require every federal/provincial *Niyamawali* and *Nirdeshika* to be laid digitally before the Parliamentary Delegated Legislation Committee within 15 days of publication; outlaw executive imposition of penalties or fees absent clear parent-Act ceilings; and provide fast-track parliamentary resolution mechanisms to strike down *ultra vires* rules immediately.',
        ],
      ],
      conclusion:
        'Mandatory rapid laying and strict parent-Act boundary policing keep subordinate rules loyal to democratic parliamentary intent.',
    },
    ne: {
      title: 'प्रत्यायोजित विधायनमाथि संसदीय समितिको निगरानी: मूल ऐन नाघ्ने नियमावली र निर्देशिका नियन्त्रण',
      question:
        'मन्त्रालयहरूले संसद्बाट पारित मूल ऐनको सीमा नाघेर नियमावली र निर्देशिकामै नयाँ शुल्क, दण्ड वा कठोर प्रतिबन्ध थप्ने गरेका छन् । प्रत्यायोजित विधायनमाथि संसदीय निगरानी बलियो बनाउने उपायहरू लेख्नुहोस् ।',
      introduction:
        'कार्यान्वयन सहजताका लागि कार्यपालिकालाई दिइएको नियम बनाउने अधिकार संसद्को कर लगाउने र स्वतन्त्रता सीमित गर्ने सार्वभौम अधिकार हडप्ने बाटो बन्नुहुँदैन ।',
      sections: [
        [
          '१. नियमावली र कार्यविधिमार्फत कार्यपालिकाको मौन अतिक्रमण',
          'मन्त्रालयहरूले समयमै नियमावली संसद्मा दर्ता नगर्ने, मूल ऐनमा नभएको दण्ड/शुल्क कार्यविधिमै राख्ने र अस्पष्ट "आवश्यक परेमा" जस्ता वाक्यांशबाट असीमित अधिकार लिने प्रवृत्ति छ ।',
        ],
        [
          '२. १५ दिने अनिवार्य संसदीय पेस र खारेजी संयन्त्र',
          'जारी भएका सबै नियमावली र निर्देशिका १५ दिनभित्र राष्ट्रिय सभाको प्रत्यायोजित व्यवस्थापन समितिमा अनिवार्य डिजिटल पेस गर्ने, मूल ऐनको स्पष्ट सीमाबाहिर शुल्क/दण्ड राख्न पूर्ण निषेध गर्ने र सीमा नाघ्ने नियम संसदीय प्रस्तावबाट तुरुन्त बदर गर्ने व्यवस्था गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'अनिवार्य संसदीय दर्ता र मूल ऐनको सीमा कडाइले प्रत्यायोजित नियमहरूलाई लोकतान्त्रिक नियन्त्रणभित्र राख्दछ ।',
    },
    rubric: [
      ['Exposed executive insertion of unauthorized fees/penalties into Niyamawali and Karyabidhi.', 'नियमावली/कार्यविधिमा मूल ऐनबाहिर शुल्क र दण्ड थपिने विकृति औँल्याइएको ।'],
      ['Mandated 15-day committee laying, penalty bans absent statutory caps, and fast annulment.', '१५ दिने संसदीय पेस र सीमा नाघे बदर गर्ने संयन्त्र सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2226',
    subject: 'District Coordination Governance',
    marks: 5,
    sourceTitle: 'Constitution Art. 220 & Federal–District Administrative Balance',
    sourcePath: FED_PDF,
    en: {
      title: 'Institutionalizing District-Level Inter-Agency Coordination Without Reviving Pre-Federal Centralized Control',
      question:
        'With constitutional District Coordination Committees (DCCs) largely sidelined and Chief District Officers (CDOs) controlling peace, citizenship, and disaster hubs, how can Nepal preserve vital district-level operational synergy without undermining autonomous municipalities?',
      introduction:
        'Districts remain indispensable spatial units for emergency coordination, security, and shared infrastructure—provided district officials facilitate rather than boss elected mayors.',
      sections: [
        [
          '1. Dual-Track Tension Between CDO/District Offices & Palikas',
          'Because pre-federal District Development Committees were abolished in favor of autonomous palikas under Art. 56, friction arises whenever CDO-led security/disaster committees or residual district agriculture/water offices bypass Mayor-chaired local planning.',
        ],
        [
          '2. Cooperative District Service & Resilience Platforms',
          'Anchor CDO mandates clearly around Schedule-5 sovereignty domains (citizenship, border, peace-order, civil defense) while legally obligating pre-action coordination with Mayors on curfews or highway closures; deploy DCCs as shared multi-palika *technical resource pools* (shared GIS, engineering lab, intra-district boundary mediation) strictly by invitation rather than command.',
        ],
      ],
      conclusion:
        'Clarifying CDO Schedule-5 boundaries and transforming DCCs into voluntary multi-palika technical hubs achieves district harmony under federalism.',
    },
    ne: {
      title: 'केन्द्रीकृत नियन्त्रण नब्युँताई जिल्लास्तरको अन्तर–निकाय समन्वय संस्थागत गर्ने उपाय',
      question:
        'संवैधानिक जिल्ला समन्वय समिति (DCC) भूमिकाविहीन देखिने र प्रमुख जिल्ला अधिकारी (CDO) मा शान्ति–सुरक्षा तथा विपद्को शक्ति रहँदा पालिकाहरूसँग बेलाबखत तनाव हुन्छ । स्वायत्त स्थानीय तहमाथि हस्तक्षेप नगरी जिल्लास्तरीय समन्वय कसरी बलियो बनाउने ?',
      introduction:
        'जिल्ला एकाइ विपद्, सुरक्षा र साझा पूर्वाधार समन्वयका लागि उपयोगी भूगोल हो तर त्यहाँको प्रशासनिक भूमिका आदेशात्मक होइन, सहजीकरणमुखी हुनुपर्दछ ।',
      sections: [
        [
          '१. जिल्ला कार्यालय र स्वायत्त पालिकाबीचको तनाव',
          'संविधानले स्वायत्त पालिका स्थापित गरे पनि अवशिष्ट जिल्ला इकाइ र CDO नेतृत्वका समितिहरूले कतिपय अवस्थामा मेयर/अध्यक्षसँग पूर्व–सल्लाह नगरी निर्णय गर्दा समन्वय खल्बलिन्छ ।',
        ],
        [
          '२. स्पष्ट अनुसूची–५ सीमा र साझा प्राविधिक सेवा केन्द्र',
          'CDO को भूमिकालाई स्पष्ट रूपमा नागरिकता, सीमा र शान्ति–सुरक्षामा राख्दै कर्फ्यु वा विपद्मा पालिका प्रमुखसँग संयुक्त कमान्ड सहकार्य अनिवार्य गर्ने; तथा DCC लाई आदेश दिने निकाय होइन, पालिकाहरूको साझा इन्जिनियरिङ ल्याब, GIS र अन्तर–पालिका विवाद मध्यस्थता केन्द्रमा रूपान्तरण गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सहजीकरणमुखी CDO समन्वय र प्राविधिक सेवा–केन्द्रका रूपमा DCC को पुनःपरिभाषाले सङ्घीय मर्म नमिची जिल्लागत तालमेल मिलाउँछ ।',
    },
    rubric: [
      ['Balanced district disaster/security synergy against municipal Schedule-8 autonomy.', 'जिल्ला विपद्–सुरक्षा समन्वय र पालिका स्वायत्तताबीच सन्तुलन राखिएको ।'],
      ['Focused CDOs on Schedule-5 security with mayor consultation and DCCs as shared technical hubs.', 'CDO सीमा र DCC लाई साझा प्राविधिक स्रोत केन्द्र बनाउने सुझाव दिइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2227',
    subject: 'Civic Participation & Youth',
    marks: 5,
    sourceTitle: 'National Youth Policy & Civic Nation-Building Frameworks',
    sourcePath: CONST_PDF,
    en: {
      title: 'Youth Volunteerism, National Service Corps & Scouting Institutions in Civic Nation-Building',
      question:
        'Rising youth cynicism and brain drain weaken civic solidarity across Nepal. Assess how structured university-linked *National Civic Service Corps*, Red Cross, and Nepal Scouts fellowships can cultivate public-service ethos and disaster readiness.',
      introduction:
        'Channeling idealistic young energy into rural classrooms, mountain clinics, and trail-erosion resilience turns passive frustration into lifelong civic ownership.',
      sections: [
        [
          '1. Untapped Civic Dividend & Under-Supported Youth Movements',
          'With Nepal’s demographic youth bulge peaking yet disillusioned by partisan campus unions, structured voluntary programs like the historical *National Development Service (NDVS)* have remained dormant while scouting and youth clubs run mostly on sporadic grants.',
        ],
        [
          '2. Designing Merit-Credited Civic Fellowships',
          'Launch a voluntary paid 6-month **Nepal Civic Service Fellowship** for graduates in medicine, IT, agronomy, and teaching—deploying cohorts to rural palikas with stipends, PSC experience credit points, and university degree modules; scale Nepal Scouts and Junior Red Cross disaster-first-aid clubs inside every public high school.',
        ],
      ],
      conclusion:
        'Modest stipends and PSC/academic credits revive structured youth service as a proud bridge between campus talent and rural Nepal.',
    },
    ne: {
      title: 'नागरिक राष्ट्रनिर्माणमा युवा स्वयंसेवा, राष्ट्रिय सेवा दल र स्काउटिङ संस्थाको भूमिका',
      question:
        'बढ्दो युवा निराशा र विदेश पलायनबीच विश्वविद्यालय–आबद्ध "राष्ट्रिय नागरिक सेवा स्वयंसेवा", नेपाल स्काउट र रेडक्रस अभियानले युवामा सार्वजनिक सेवाको भावना र विपद् तत्परता कसरी जगाउन सक्दछन्, विश्लेषण गर्नुहोस् ।',
      introduction:
        'दलीय विद्यार्थी राजनीतिको साटो युवा ऊर्जालाई ग्रामीण शिक्षा, स्वास्थ्य र विपद् सेवामा जोड्दा राष्ट्रनिर्माणको बलियो नागरिक आधार तयार हुन्छ ।',
      sections: [
        [
          '१. उपयोग नभएको युवा लाभांश र स्वयंसेवा रिक्तता',
          'ऐतिहासिक राष्ट्रिय विकास सेवा (राविसे) जस्ता प्रभावकारी कार्यक्रम बन्द रहनु र विद्यालयस्तरमा स्काउटिङ तथा युवा क्लबमा पर्याप्त संस्थागत प्रोत्साहन नहुनुले युवा सीप गाउँमा जोडिन सकेको छैन ।',
        ],
        [
          '२. शैक्षिक र वृत्ति–क्रेडिटसहितको नागरिक सेवा फेलोसिप',
          'स्नातक चिकित्सा, कृषि, आइटी र शिक्षा जनशक्तिलाई निर्वाह भत्ता, विश्वविद्यालय क्रेडिट र लोक सेवा अनुभव–अङ्कसहित ६ महिने "नेपाल नागरिक सेवा फेलोसिप" मार्फत ग्रामीण पालिकामा खटाउने तथा सबै माध्यमिक विद्यालयमा नेपाल स्काउट र जुनियर रेडक्रस विपद् टोली विस्तार गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'शैक्षिक र लोक सेवा प्रोत्साहनयुक्त युवा सेवा फेलोसिपले सहरको युवा ज्ञानलाई ग्रामीण राष्ट्रनिर्माणसँग जोड्दछ ।',
    },
    rubric: [
      ['Linked youth disillusionment and dormant NDVS-style civic channels to untapped potential.', 'युवा पलायन र राविसेजस्ता स्वयंसेवा रिक्तता औँल्याइएको ।'],
      ['Proposed paid 6-month graduate fellowships with academic/PSC credit plus school Scouts.', 'भत्ता र अनुभव–अङ्कसहितको ६ महिने फेलोसिप र विद्यालय स्काउट सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2228',
    subject: 'Civic Knowledge Institutions',
    marks: 5,
    sourceTitle: 'Local Government Operation Act 2074 (Libraries & Archives) & RTI Act',
    sourcePath: RTI_PDF,
    en: {
      title: 'Public Library, Community Reading Room & Local Archive Governance Under Municipal Mandates',
      question:
        'Amid smartphone distraction and declining public reading habits, Nepal’s historic community libraries and local administrative records rot inside damp storerooms. Outline municipal governance reforms to turn ward libraries into vibrant digital-civic hubs.',
      introduction:
        'Strong democracies safeguard collective historical memory and equal free access to books, broadband, and municipal public records.',
      sections: [
        [
          '1. Neglect of Community Libraries & Municipal Archives',
          'Despite municipal mandates under LGOA Sec. 11, budgets ignore public reading rooms; donated books lock inside dusty cupboards without trained librarians; and historic palika decisions, maps, and oral histories perish without archival digitization.',
        ],
        [
          '2. Transforming Ward Reading Rooms Into Civic Knowledge Hubs',
          'Mandate at least one accessible **Municipal Knowledge & Archive Center** per palika pooling free textbooks/PSC prep, rural broadband workstations, audiobooks for visually impaired readers, and an open digital *Local History & Gazette Archive*—co-managed sustainably with local youth/retiree trusts.',
        ],
      ],
      conclusion:
        'Investing modestly in modern municipal library-archive hubs preserves heritage while equalizing exam and learning opportunity.',
    },
    ne: {
      title: 'स्थानीय तहमा सार्वजनिक पुस्तकालय, सामुदायिक वाचनालय र स्थानीय अभिलेखालय सुशासन',
      question:
        'डिजिटल लत र पठन संस्कृतिको ह्रासबीच नेपालका सामुदायिक पुस्तकालय र स्थानीय निकायका ऐतिहासिक अभिलेख ओसिला कोठामा सड्दै गएका छन् । तिनलाई जीवन्त ज्ञान केन्द्र बनाउने पालिकास्तरीय सुधार लेख्नुहोस् ।',
      introduction:
        'सार्वजनिक पुस्तकालय र सुरक्षित स्थानीय अभिलेखालय लोकतान्त्रिक स्मृति तथा गरिब विद्यार्थीका लागि निःशुल्क समान अवसरका आधार हुन् ।',
      sections: [
        [
          '१. पुस्तकालय र स्थानीय अभिलेखको उपेक्षा',
          'स्थानीय शासन ऐनमा दायित्व रहे पनि बजेट नछुट्टिँदा पुस्तकालय धुलोमै सीमित हुनु, दक्ष पुस्तकालयाध्यक्ष नहुनु र पालिकाका ऐतिहासिक नक्सा, निर्णय तथा मौखिक इतिहास डिजिटाइज नगरी नष्ट हुनु मुख्य समस्या हुन् ।',
        ],
        [
          '२. आधुनिक नागरिक ज्ञान तथा अभिलेख केन्द्र मोडल',
          'प्रत्येक पालिकामा कम्तीमा एक सुविधायुक्त "नागरिक ज्ञान तथा डिजिटल अभिलेख केन्द्र" खोली लोक सेवा/पाठ्यपुस्तक, निःशुल्क इन्टरनेट, दृष्टिविहीनका लागि अडियो सामग्री र स्थानीय इतिहास–राजपत्र अभिलेखलाई समुदाय–युवा साझेदारीमा सञ्चालन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सामुदायिक साझेदारीमा आधारित डिजिटल पुस्तकालय र अभिलेखालयले स्थानीय इतिहास जोगाउँदै पठन संस्कृति पुनर्जीवित गर्दछ ।',
    },
    rubric: [
      ['Identified decaying local historical archives and neglected, librarian-less municipal libraries.', 'अभिलेख नष्ट हुने र पुस्तकालय धुलोमा सीमित भएको समस्या औँल्याइएको ।'],
      ['Proposed accessible Municipal Knowledge & Digital Archive Centers with youth/trust co-management.', 'डिजिटल ज्ञान–अभिलेख केन्द्र र सामुदायिक साझेदारी सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2229',
    subject: 'Heritage & Trust Governance',
    marks: 5,
    sourceTitle: 'Ancient Monument Preservation Act 2013 & Temple Trust Transparency',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Religious Trust (*Dharma Guthi*), Temple *Bheti* Transparency & Heritage Site Crowd Governance',
      question:
        'Major pilgrimage shrines like Pashupatinath, Janaki Mandir, Pathibhara, and Manakamana attract millions of devotees and millions in cash offerings (*Bheti*), yet opaque trust accounting and chaotic festival crowds spark disputes. Design transparent heritage-trust governance.',
      introduction:
        'Devotees’ sacred offerings merit spotless financial stewardship, respectful crowd safety, and heritage-sensitive maintenance.',
      sections: [
        [
          '1. Governance Gaps in Shrine Finances & Crowd Safety',
          'Cash-box *Bheti* counting without dual-custody audits fuels embezzlement rumors and trust-vs-priest turf conflicts, while narrow unmonitored pathways and unplanned concrete shops endanger pilgrim safety and historic stone architecture.',
        ],
        [
          '2. Transparent Digital *Bheti*, Audited Heritage Trusts & Crowd SOPs',
          'Mandate CCTV-monitored multi-party counting paired with instant bank-deposit QR offerings and monthly public portal income/expense statements; empower professional heritage architects inside Area Development Trusts blocking concrete tampering around UNESCO/national monuments; and enforce timed e-queue passes and medical triage routes during mega-festivals.',
        ],
      ],
      conclusion:
        'Publicly audited digital offerings and conservation-led crowd engineering protect both sacred trust and ancient stone heritage.',
    },
    ne: {
      title: 'धार्मिक गुठी, मन्दिर भेटी पारदर्शिता र सम्पदा स्थलको भिड व्यवस्थापन सुशासन',
      question:
        'पशुपतिनाथ, जानकी मन्दिर, पाथीभरा र मनकामनाजस्ता प्रमुख तीर्थस्थलमा करोडौँको भेटी आम्दानी अपारदर्शी रहने र मेला–पर्वमा अव्यवस्थित भिड तथा कंक्रिट अतिक्रमणले सम्पदा जोखिममा पर्ने गरेको छ । पारदर्शी सम्पदा ट्रस्ट सुशासन उपाय लेख्नुहोस् ।',
      introduction:
        'भक्तजनले चढाएको पवित्र भेटीको पारदर्शी हिसाब र प्राचीन कला–सम्पदाको सुरक्षित संरक्षण धार्मिक ट्रस्टको प्राथमिक नैतिक कर्तव्य हो ।',
      sections: [
        [
          '१. भेटी पारदर्शिता र सम्पदा सुरक्षाका कमजोरी',
          'नगद दानपेटिका गणना अपारदर्शी हुँदा पुजारी–समिति विवाद र हिनामिनाको आशङ्का बढ्नु, अनियन्त्रित कंक्रिट पसलले पुरातात्त्विक स्वरूप बिगार्नु तथा मुख्य पर्वमा भगदड र सुरक्षा जोखिम निम्तिनु मुख्य समस्या हुन् ।',
        ],
        [
          '२. डिजिटल भेटी, खुला लेखापरीक्षण र संरक्षणमुखी भिड SOP',
          'CCTV निगरानीमा बहु–पक्षीय भेटी गणना र QR बैङ्क दाखिलासँगै मासिक आय–व्यय वेबसाइटमा सार्वजनिक गर्ने, विकास कोषमा पुरातत्त्व विज्ञको भिटो राखी कंक्रिट अतिक्रमण रोक्ने र चाडबाडमा समयबद्ध पास तथा आकस्मिक स्वास्थ्य मार्ग अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'डिजिटल भेटी पारदर्शिता र पुरातत्त्व–मैत्री भिड व्यवस्थापनले धार्मिक आस्था र ऐतिहासिक सम्पदा दुवैको गरिमा बचाउँछ ।',
    },
    rubric: [
      ['Critiqued opaque cash Bheti counting, concrete tampering, and festival stampede risks.', 'अपारदर्शी भेटी, कंक्रिट अतिक्रमण र भिड जोखिम पहिचान गरिएको ।'],
      ['Proposed CCTV/QR transparent accounting, archaeologist veto power, and festival e-queues.', 'CCTV/QR भेटी पारदर्शिता, पुरातत्त्व भिटो र भिड SOP सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2230',
    subject: 'Transnational Legal Cooperation',
    marks: 5,
    sourceTitle: 'Extradition Act 2070 & Mutual Legal Assistance Act 2070',
    sourcePath: GG_PDF,
    en: {
      title: 'Cross-Border Crime Extradition Treaties & Mutual Legal Assistance (MLAT) Gaps in Nepal',
      question:
        'Cooperative fraudsters, cyber-scammers, and organized gold smugglers routinely flee across borders while Nepal struggles under sparse formal Extradition Treaties and slow Mutual Legal Assistance (MLAT) execution. Suggest pragmatic legal-diplomatic reforms.',
      introduction:
        'Modern organized criminals operate seamlessly across borders; slow 1950s paper diplomacy leaves justice trapped inside national boundaries.',
      sections: [
        [
          '1. Why Fugitive Criminals & Illicit Assets Escape Recovery',
          'Nepal maintains an outdated 1953 Extradition Treaty with India and virtually no modern bilateral treaties with top Gulf/Asian hubs; under the 2070 Mutual Legal Assistance Act, sluggish diplomatic-pouch translation delays allow suspects to liquidate foreign bank accounts long before foreign courts receive evidence.',
        ],
        [
          '2. Modernizing Extradition Protocols & Fast Digital MLAT Desks',
          'Negotiate updated bilateral Extradition and **Mutual Legal Assistance Treaties (MLATs)** covering cyber-crime, AML, and cooperative fraud with major migration/trade partner nations while upholding strict *non-extradition for political offenses or death-penalty risks*; establish a 24/7 digital Interpol/Central Authority MLAT unit under Law & Home Ministries expediting emergency asset-freeze requests.',
        ],
      ],
      conclusion:
        'Targeted MLAT treaties and digital Central Authority coordination deny cross-border fugitives safe financial havens.',
    },
    ne: {
      title: 'अन्तरदेशीय अपराधमा सुपुर्दगी सन्धि (Extradition) र पारस्परिक कानुनी सहायता (MLAT) सुधार',
      question:
        'सहकारी ठग, साइबर अपराधी र सुन तस्करहरू अपराधपछि विदेश भाग्ने तर नेपालसँग आधुनिक सुपुर्दगी सन्धि र द्रुत पारस्परिक कानुनी सहायता (MLAT) अभाव हुँदा पक्राउ तथा सम्पत्ति रोक्का हुन नसक्ने समस्या समाधानका उपाय लेख्नुहोस् ।',
      introduction:
        'अपराध विश्वव्यापी र डिजिटल भइसकेको युगमा पुरानो कागजी कूटनीतिक प्रक्रियाले अपराधी र कालोधनलाई सहजै उन्मुक्ति दिन्छ ।',
      sections: [
        [
          '१. सुपुर्दगी र MLAT कार्यान्वयनका खाडल',
          'भारतसँगको पुरानो १९५३ को सन्धि अद्यावधिक नहुनु, खाडी तथा एसियाली मुख्य गन्तव्यसँग द्विपक्षीय सुपुर्दगी/MLAT सन्धि नहुनु र पारस्परिक कानुनी सहायता ऐन २०७० को कूटनीतिक थैली प्रक्रिया सुस्त हुँदा विदेशको सम्पत्ति रोक्का हुनुअघि नै गायब हुने गरेको छ ।',
        ],
        [
          '२. आधुनिक सन्धि विस्तार र डिजिटल केन्द्रीय प्राधिकरण डेस्क',
          'राजनीतिक कसुर र मृत्युदण्ड अपवाद सुरक्षित राख्दै प्रमुख व्यापार–श्रम गन्तव्य मुलुकसँग साइबर र वित्तीय अपराध समेट्ने आधुनिक सुपुर्दगी तथा MLAT सन्धि गर्ने र कानुन तथा गृह मन्त्रालयमातहत २४सै घण्टा सक्रिय डिजिटल इन्टरपोल/MLAT समन्वय इकाइ सञ्चालन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्रमुख साझेदार देशसँग आधुनिक MLAT सन्धि र डिजिटल केन्द्रीय डेस्कले विदेश भाग्ने आर्थिक अपराधीको बाटो बन्द गर्दछ ।',
    },
    rubric: [
      ['Identified outdated 1953 extradition framework, missing hub treaties, and slow MLAT routing.', 'पुरानो सुपुर्दगी सन्धि, साझेदार सन्धि अभाव र सुस्त MLAT औँल्याइएको ।'],
      ['Recommended rights-safe modern MLATs and a 24/7 digital Central Authority/Interpol desk.', 'आधुनिक MLAT सन्धि र २४/७ डिजिटल इन्टरपोल डेस्क सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2231',
    subject: 'Fiscal Oversight Institutions',
    marks: 5,
    sourceTitle: 'OECD Parliamentary Budget Office Standards & Fiscal Transparency',
    sourcePath: PF_PDF,
    en: {
      title: 'Independent Parliamentary Budget Office (PBO) to Audit Pre-Election Budget Assumptions',
      question:
        'Nepal’s Finance Ministry routinely presents over-optimistic 25% revenue growth forecasts in Jestha budgets only to slash projections 30% downward at mid-year reviews. Explain how an independent *Parliamentary Budget Office (PBO)* strengthens fiscal credibility.',
      introduction:
        'When legislators depend solely on the Executive’s own Treasury math, budget oversight degrades into blind partisan theater.',
      sections: [
        [
          '1. Executive Information Monopoly Over National Budgets',
          'Both House Finance Committee MPs and citizens lack independent econometric models to challenge inflated election-year revenue projections, hidden off-budget commitments, or rosy GDP-growth assumptions inside the annual Red Book.',
        ],
        [
          '2. Designing a Lean Non-Partisan Nepali PBO',
          'Establish a non-partisan **Parliamentary Budget Office (PBO)** staffed by 12–15 career economists and actuaries inside the Federal Parliament Secretariat: publish independent baseline macro-fiscal forecasts ahead of Pre-Budget debates, score multi-year fiscal costs of major party manifesto promises/bills transparently, and flag unbudgeted mid-year *Rakamantar* shifts.',
        ],
      ],
      conclusion:
        'An objective Parliamentary Budget Office empowers MPs with credible numbers to curb wishful Treasury budgeting.',
    },
    ne: {
      title: 'बजेट प्रक्षेपणको विश्वसनीयताका लागि स्वतन्त्र "संसदीय बजेट कार्यालय" (PBO) को आवश्यकता',
      question:
        'जेठ १५ को बजेटमा अर्थ मन्त्रालयले अति–महत्त्वाकाङ्क्षी २५% राजस्व वृद्धि देखाउने तर मध्यावधि समीक्षामै ३०% सम्म घटाउनुपर्ने प्रवृत्ति दोहोरिन्छ । स्वतन्त्र "संसदीय बजेट कार्यालय" (PBO) ले वित्तीय अनुशासन र संसदीय निगरानी कसरी बलियो बनाउँछ ?',
      introduction:
        'कार्यपालिकाकै तथ्याङ्कमा मात्र भर पर्दा सांसदहरूले बजेटको यथार्थपरक जाँच र नीतिगत लागत परीक्षण गर्न सक्दैनन् ।',
      sections: [
        [
          '१. बजेट तथ्याङ्कमा कार्यपालिकाको एकाधिकार',
          'हावामा आधारित राजस्व लक्ष्य, चुनावी लोकप्रिय कार्यक्रमको दीर्घकालीन लागत र अपारदर्शी रकमान्तर जाँच्न संसद्सँग आफ्नै स्वतन्त्र आर्थिक विश्लेषक संयन्त्र छैन ।',
        ],
        [
          '२. छरितो गैरदलीय संसदीय बजेट कार्यालय (PBO) मोडल',
          'सङ्घीय संसद् सचिवालयभित्र १२–१५ विज्ञ अर्थशास्त्री सम्मिलित स्वतन्त्र PBO स्थापना गरी पूर्व–बजेट छलफलअघि नै तटस्थ राजस्व/ऋण प्रक्षेपण प्रकाशित गर्ने, ठुला विधेयक र सामाजिक सुरक्षा घोषणाको ५ वर्षे वित्तीय भार हिसाब निकाल्ने र मध्यावधि विचलन औँल्याउने गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'तथ्यनिष्ठ संसदीय बजेट कार्यालयले सांसदलाई यथार्थपरक वित्तीय बहस गर्ने बौद्धिक हतियार दिन्छ ।',
    },
    rubric: [
      ['Critiqued inflated Jestha revenue projections and MPs’ lack of independent fiscal modeling.', 'अवास्तविक राजस्व प्रक्षेपण र संसद्को विश्लेषक अभाव पहिचान गरिएको ।'],
      ['Proposed a lean non-partisan PBO publishing baseline forecasts and costing major bills.', 'स्वतन्त्र PBO र विधेयकको बहुवर्षीय लागत विश्लेषण सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2232',
    subject: 'Civil Service Transfer Integrity',
    marks: 5,
    sourceTitle: 'Civil Service Act 2049 (Sec. 18) & Election Code of Conduct',
    sourcePath: CS_PDF,
    en: {
      title: 'Civil Service Transfer Integrity: Stopping "Acting/Kaj" Loopholes & Pre-Election En-Masse Transfers',
      question:
        'Although Civil Service Act Section 18 mandates 2-year minimum post tenure, ministries abuse indefinite *Kaj* (deputation), "Acting" (*Nimitta*) junior placements, and midnight pre-election transfers to bypass merit stability. Recommend enforceable fixes.',
      introduction:
        'Arbitrary transfer instability reduces senior officers into compliant pawns who avoid hard enforcement out of fear of punishment postings within weeks.',
      sections: [
        [
          '1. Loopholes Subverting Statutory Tenure Stability',
          'By slapping a "temporary *Kaj*" label or dropping an inconvenient CAO into the ministry "Extra Group" (*Atirikta Samuha*) while installing a pliant junior *Nimitta*, political patrons legally evade Section 18’s 2-year transfer window—spiking every cabinet shuffle or pre-election week.',
        ],
        [
          '2. Hard Digital Locks on *Kaj*, *Nimitta* & Tenure Security',
          'Cap *Kaj* deputations strictly at 30 non-renewable days per year via automated Treasury/PIS payroll cutoffs; legally ban keeping junior officers as *Nimitta* heads for over 21 days when eligible cadre seniors exist; freeze all non-disaster transfers 90 days pre-election automatically; and give prematurely transferred officers fast Administrative Court stays.',
        ],
      ],
      conclusion:
        'Hard PIS-Treasury payroll locks against open-ended *Kaj* and *Nimitta* games restore predictable 2-year administrative stability.',
    },
    ne: {
      title: 'कर्मचारी सरुवा सुशासन: अनन्त "काज", "निमित्त" र चुनावअघिको थोक सरुवा विकृति अन्त्य',
      question:
        'निजामती सेवा ऐन दफा १८ ले २ वर्षे सरुवा अवधि तोके पनि अनिश्चितकालीन "काज", कनिष्ठलाई "निमित्त" प्रमुख र सत्ता/चुनावअघि रातारात सरुवा गर्ने प्रवृत्तिले प्रशासनिक स्थायित्व ध्वस्त पारेको छ । कडा कानुनी तथा डिजिटल समाधान लेख्नुहोस् ।',
      introduction:
        'छिनछिनमा हुने सरुवाको त्रासले इमानदार अधिकृतलाई दीर्घकालीन सुधार र कडा कानुन कार्यान्वयन गर्नबाट निरुत्साहित गर्दछ ।',
      sections: [
        [
          '१. दफा १८ छल्ने काज, अतिरिक्त समूह र निमित्त छिद्रहरू',
          'सरुवाको साटो "काज" लेखेर महिनौँ खटाउने, अडान राख्ने अधिकृतलाई अतिरिक्त समूहमा थन्क्याउने र अनुकूल कनिष्ठलाई "निमित्त" दिएर कार्यालय चलाउने विकृति व्याप्त छ ।',
        ],
        [
          '२. PIS–कोष तथा लेखा प्रणालीमा स्वचालित डिजिटल तालाबन्दी',
          'काज खटन वर्षमा अधिकतम ३० दिनमा सीमित गरी सोभन्दा बढीमा तलब प्रणालीबाटै स्वतः रोक्का गर्ने; योग्य वरिष्ठ हुँदाहुँदै २१ दिनभन्दा बढी निमित्त राख्न निषेध गर्ने; चुनावको ९० दिनअघि सरुवा स्वतः लक गर्ने र अवधि नपुगी सरुवा भएमा प्रशासनिक अदालतबाट तुरुन्त अन्तरिम आदेश पाउने व्यवस्था गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'तलबी प्रणालीमा डिजिटल काज–तालाबन्दी र निमित्त सीमा कडाइले मात्र २ वर्षे सेवा स्थायित्व वास्तविक रूपमा लागू हुन्छ ।',
    },
    rubric: [
      ['Exposed open-ended Kaj, Atirikta Samuha dumping, and pliant junior Nimitta loopholes.', 'अनन्त काज, अतिरिक्त समूह र निमित्त छिद्रहरू पहिचान गरिएको ।'],
      ['Recommended 30-day Kaj payroll cutoffs, 21-day Nimitta caps, and 90-day pre-poll freezes.', 'डिजिटल तलबी तालाबन्दी र ९० दिने सरुवा रोक्का सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2233',
    subject: 'Criminal Constitutionalism',
    marks: 5,
    sourceTitle: 'Constitution Art. 20(4)-(5) & Fair Trial Standards',
    sourcePath: CONST_PDF,
    en: {
      title: 'Constitutional Protection Against Retroactive Criminal Penalties & Presumption of Innocence in Media Trials (Art. 20)',
      question:
        'Under Article 20(4) and 20(5), no citizen may be punished under an *ex post facto* criminal law and every accused enjoys the Presumption of Innocence until final conviction. Examine how police "parades" and sensational "media trials" endanger fair-trial rights.',
      introduction:
        'Guilt is proven inside impartial courtrooms through tested evidence—not declared at pre-trial police press conferences or viral clickbait thumbnails.',
      sections: [
        [
          '1. Erosion of Presumption of Innocence Before Trial',
          'Handcuffing suspects before television cameras in police stations (*Police Parade*), leaking selective WhatsApp chats during remand, and viral social-media mob verdicts ruin innocent citizens’ careers and bias witness testimony years before acquittal.',
        ],
        [
          '2. Enforcing Sub-Judice Restraints & Non-Retroactivity Rigor',
          'Enforce binding Home/Police directives prohibiting pre-charge media parading of arrested suspects’ unblurred faces except for genuine public-safety alerts on absconders; discipline investigators leaking confidential case files; uphold strict non-retroactivity (*nulla poena sine lege*) in economic/tax prosecutions; and apply *sub judice* ethics inside Press Council guidelines.',
        ],
      ],
      conclusion:
        'Ending pre-trial police suspect parades and safeguarding non-retroactivity protect constitutional liberty without shielding actual guilt at trial.',
    },
    ne: {
      title: 'भूतलक्षी फौजदारी सजायविरुद्ध सुरक्षा र मिडिया ट्रायलमा निर्दोषिताको अनुमान (धारा २०)',
      question:
        'संविधानको धारा २०(४) र (५) ले भूतलक्षी फौजदारी सजाय निषेध र अन्तिम फैसला नभएसम्म निर्दोष मानिने हक सुनिश्चित गरेको छ । पक्राउ पर्नेबित्तिकै प्रहरीले गर्ने पत्रकार सम्मेलन र "मिडिया ट्रायल" ले निष्पक्ष सुनुवाइमा पार्ने असर विश्लेषण गर्नुहोस् ।',
      introduction:
        'दोषी वा निर्दोष ठहर गर्ने अधिकार क्यामेराअघिको प्रहरी विज्ञप्ति वा सामाजिक सञ्जालको भिडलाई होइन, केवल स्वतन्त्र अदालतलाई हुन्छ ।',
      sections: [
        [
          '१. सुनुवाइअघि नै निर्दोषिता अनुमानको हनन',
          'अनुसन्धानकै चरणमा हतकडीसहित अनुहार सार्वजनिक गरिदिने, एकतर्फी गोप्य प्रमाण मिडियामा चुहाउने र भाइरल युट्युब अदालतले व्यक्तिलाई अपराधी घोषित गरिदिँदा पछि सफाइ पाए पनि नागरिकको जीवन र प्रतिष्ठा बर्बाद हुने गरेको छ ।',
        ],
        [
          '२. अनुहार गोपनीयता, सूचना चुहावट दण्ड र भूतलक्षी निषेध कडाइ',
          'फरार खतरनाक अपराधी खोजीबाहेक पक्राउ परेलगत्तै पत्रकार सम्मेलनमा अभियुक्तको पहिचान/अनुहार देखाउन प्रहरी नियमबाट निषेध गर्ने, प्रमाण चुहाउने अधिकारीलाई विभागीय कारबाही गर्ने, आर्थिक/कर कानुनमा समेत भूतलक्षी फौजदारी प्रयोग रोक्ने र प्रेस काउन्सिलबाट विचाराधीन मुद्दा आचारसंहिता कडाइ गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'पक्राउ परेड नियन्त्रण र प्रमाण चुहावटमा दण्डले धारा २० को निष्पक्ष न्याय र मानवीय प्रतिष्ठाको रक्षा गर्दछ ।',
    },
    rubric: [
      ['Critiqued police suspect parades, investigation leaks, and viral trials eroding Art. 20(5).', 'प्रहरी पत्रकार परेड र मिडिया ट्रायलले धारा २०(५) कमजोर पारेको औँल्याइएको ।'],
      ['Proposed barring pre-charge suspect parades, punishing file leaks, and strict non-retroactivity.', 'अनुहार प्रदर्शन निषेध, चुहावट कारबाही र भूतलक्षी सुरक्षा सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2234',
    subject: 'Gender-Responsive Policing',
    marks: 5,
    sourceTitle: 'Domestic Violence Act 2066 & Police Women/Children Directorate Standards',
    sourcePath: GG_PDF,
    en: {
      title: 'Ensuring Survivor-Centered Investigation SOPs Inside Police Women, Children & Senior Citizen Desks',
      question:
        'Despite Nepal Police establishing Women, Children, and Senior Citizen Service Centers across districts, domestic violence and sexual-assault survivors still report victim-blaming questions, forced family compromises, and trauma delays. Recommend concrete SOP reforms.',
      introduction:
        'A traumatized survivor seeking state protection at a police gate must meet empathy, privacy, and rapid forensic care—never patriarchal lecture or compromise pressure.',
      sections: [
        [
          '1. Secondary Victimization at Frontline Police Stations',
          'Understaffed rural chowkis lack private soundproof interview rooms, pressure battered wives to sign "husband apology letters" (*Milapatra*), and delay medical/DNA referrals past crucial 24-hour forensic windows.',
        ],
        [
          '2. Binding Trauma-Informed SOPs & One-Stop Crisis Synergy',
          'Enforce mandatory confidential **Trauma-Informed SOPs**: conduct survivor interviews exclusively by trained female officers inside private rooms connected immediately to hospital *One-Stop Crisis Management Centers (OCMCs)*; strictly prohibit police-forced *Milapatra* in repeat/grave domestic violence; and connect survivors directly to municipal *Safe Houses* and legal-aid advocates.',
        ],
      ],
      conclusion:
        'Private OCMC-linked intake rooms and zero tolerance for forced domestic-violence compromises uphold survivors’ constitutional dignity.',
    },
    ne: {
      title: 'प्रहरी महिला, बालबालिका तथा ज्येष्ठ नागरिक डेस्कमा पीडित–मैत्री र संवेदनशील अनुसन्धान कार्यविधि',
      question:
        'जिल्ला प्रहरीमा महिला तथा बालबालिका सेवा केन्द्र खुले पनि घरेलु र यौन हिंसा पीडितहरूले अझै दोषारोपण, जबरजस्ती मिलापत्र र स्वास्थ्य परीक्षण ढिलाइ भोग्ने गरेका छन् । पीडित–केन्द्रित अनुसन्धान कार्यविधि (SOP) सुधार लेख्नुहोस् ।',
      introduction:
        'प्रहरी चौकीको ढोकामा सुरक्षा माग्न आउने हिंसा पीडितले दोस्रो पीडा र अपमान होइन, गोपनीयता, सहानुभूति र तत्काल चिकित्सकीय सहयोग पाउनुपर्दछ ।',
      sections: [
        [
          '१. चौकीस्तरमै पीडितले भोग्ने दोस्रो पीडा (Secondary Victimization)',
          'ग्रामीण चौकीमा गोप्य कक्ष नहुनु, पटक–पटक कुटिएका महिलालाई "घर मिलाउन" दबाब दिइनु र २४ घण्टाभित्रको फरेन्सिक स्वास्थ्य जाँच ढिलो हुनु गम्भीर त्रुटि हुन् ।',
        ],
        [
          '२. बाध्यकारी आघात–संवेदनशील SOP र OCMC समन्वय',
          'प्रशिक्षित महिला प्रहरीबाटै गोप्य कक्षमा बयान लिई तत्काल अस्पतालको एकद्वार सङ्कट व्यवस्थापन केन्द्र (OCMC) मा जोड्ने, गम्भीर/दोहोरिएको घरेलु हिंसामा प्रहरी मिलापत्र पूर्ण निषेध गर्ने तथा पालिकाको सुरक्षित आवासगृह (Safe House) सँग सिधै जोड्ने SOP अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'गोप्य परामर्श कक्ष, OCMC समन्वय र मिलापत्र निषेधले हिंसा पीडित महिला तथा बालबालिकालाई वास्तविक न्यायको अनुभूति दिलाउँछ ।',
    },
    rubric: [
      ['Diagnosed lack of privacy, forced Milapatra compromises, and forensic timing delays.', 'गोप्य कक्ष अभाव, जबरजस्ती मिलापत्र र फरेन्सिक ढिलाइ औँल्याइएको ।'],
      ['Mandated private female-officer intake, OCMC linkage, safe houses, and banning repeat compromises.', 'OCMC एकीकरण, सेफ हाउस र मिलापत्र निषेध SOP सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2235',
    subject: 'Synthesizing Governance Vision',
    marks: 10,
    sourceTitle: 'Constitution 2072, Good Governance Act 2064 & Administrative Vision 2030',
    sourcePath: CONST_PDF,
    en: {
      title: 'Synthesizing Constitutionalism, Professional Meritocracy & Citizen Trust for Nepal’s 2030 Administrative Vision',
      question:
        'Reflect holistically as a senior public administrator: as Nepal approaches SDG 2030 and graduates beyond Least Developed Country (LDC) status, how do Constitutionalism, Meritocratic Bureaucracy, Cooperative Federalism, and Ethical Digitalization interlock to rebuild deep citizen trust?',
      introduction:
        'Statutes and software portals remain inert hardware unless animated by ethical civil servants, faithful constitutional politics, and palpable daily citizen fairness.',
      sections: [
        [
          '1. Interlocking Pillars of a High-Trust Nepali State',
          'First, **Constitutionalism** binds majorities to independent courts, unrigged anti-graft agencies, and fundamental socio-economic delivery; second, **Meritocratic Stability** protects honest specialists via Federal Civil Service predictability, OCDS procurement, and outcome budgets; third, **Cooperative Federalism** powers 7 provinces and 753 palikas with fair cost-adjusted NNRFC resources rather than partisan micro-controls.',
        ],
        [
          '2. Operational Creed for 2030 Public Servants',
          'Every Section Officer and Chief Administrative Officer bridges citizens and Constitution through three non-negotiables: *Zero-Middleman Digital Dignity* (*Nagarik App* + assisted ward desks), *Fearless Integrity* (evidence-backed written *Tippani*, zero bribe tolerance), and *Compassionate Equity* prioritizing Nepal’s furthest rural Dalit, Himalayan, and senior citizens.',
        ],
      ],
      conclusion:
        'When constitutional restraint, professional merit, federal partnership, and humane digital efficiency converge, citizen cynicism transforms into proud democratic ownership.',
    },
    ne: {
      title: 'संविधानवाद, व्यावसायिक योग्यता प्रणाली र नागरिक विश्वास: नेपालको २०३० प्रशासनिक दृष्टिको संश्लेषण',
      question:
        'दिगो विकास लक्ष्य (SDG 2030) र अतिकम विकसित राष्ट्रबाट स्तरोन्नतिको सँघारमा उभिएको नेपालमा नागरिकको गहिरो विश्वास पुनःस्थापित गर्न संविधानवाद, योग्यतामुखी प्रशासन, सहकारी सङ्घीयता र नैतिक डिजिटलाइजेसन कसरी अन्तरसम्बन्धित भएर अघि बढ्नुपर्दछ ?',
      introduction:
        'ऐनका पाना र सफ्टवेयरका पोर्टल तब मात्र जीवन्त राष्ट्रनिर्माण बन्छन् जब नैतिक कर्मचारीतन्त्र, संवैधानिक राजनीति र नागरिकमैत्री सेवा एकै लयमा चल्दछन् ।',
      sections: [
        [
          '१. उच्च–विश्वासयुक्त नेपाली राज्यका अन्तरसम्बन्धित स्तम्भहरू',
          'प्रथम, **संविधानवाद** ले सत्तालाई स्वतन्त्र न्यायपालिका, बलियो अख्तियार र मौलिक हकको उत्तरदायित्वमा बाँध्दछ; द्वितीय, **व्यावसायिक योग्यता प्रणाली** ले स्थिर सेवा–अवधि, खुला खरिद र प्रतिफलमुखी बजेटमार्फत इमानदार दक्षता जोगाउँछ; तृतीय, **सहकारी सङ्घीयता** ले तीनै तहलाई लागत–न्यायपूर्ण स्रोत र स्वायत्त साझेदारीमा जोड्छ ।',
        ],
        [
          '२. २०३० का राष्ट्रसेवक कर्मचारीको तीन मूलमन्त्र',
          'शाखा अधिकृत र प्रमुख प्रशासकीय अधिकृतले दैनिक सेवामा तीन मन्त्र उतार्नुपर्दछ: *बिचौलियामुक्त डिजिटल मर्यादा* (नागरिक एप र निःशुल्क वडा सहायता डेस्क), *निडर इमानदारी* (विधिको पक्षमा लिखित टिप्पणी र भ्रष्टाचारमा शून्य सहनशीलता), र *करुणामय समता* (सबैभन्दा पछाडि परेका ग्रामीण र सीमान्तकृत नागरिकलाई प्राथमिकता) ।',
        ],
      ],
      conclusion:
        'संवैधानिक मर्यादा, व्यावसायिक दक्षता, सङ्घीय सहकार्य र मानवीय डिजिटल सेवाको सङ्गमले नै समृद्ध र विश्वसनीय नेपालको निर्माण गर्दछ ।',
    },
    rubric: [
      ['Integrated constitutionalism, meritocracy, cooperative federalism, and ethical tech coherently.', 'संविधानवाद, योग्यता, सङ्घीयता र नैतिक प्रविधिको समग्र संश्लेषण गरिएको ।'],
      ['Articulated concrete public-servant duties around dignity, integrity, and equitable inclusion.', 'बिचौलियामुक्त मर्यादा, इमानदारी र करुणामय समता स्पष्ट प्रस्तुत गरिएको ।'],
    ],
  }),
];
