import { p2Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';
const FED_PDF = '/materials/nepal-parichaya-federal-structure.pdf';
const GG_PDF = '/materials/good-governance-act-2064.pdf';
const CS_PDF = '/materials/civil-service-act-2049.pdf';
const LGOA_PDF = '/materials/local-government-operation-act-2074.pdf';
const PF_PDF = '/materials/public-procurement-fiscal-act.pdf';

export const PAPER_2_BATCH_G_QUESTIONS: WrittenQuestion[] = [
  p2Q({
    id: 'PSC-WR-2176',
    subject: 'Public Policy Theory',
    marks: 5,
    sourceTitle: 'Public Policy Analysis Frameworks (Simon & Lindblom)',
    sourcePath: GG_PDF,
    en: {
      title: 'Bounded Rationality (Herbert Simon) & Incrementalism (Charles Lindblom) in Nepalese Policy Formulation',
      question:
        'Why do Nepal’s ministries rarely achieve "comprehensive rational" policymaking, instead relying on *incremental muddling through*? Contrast Herbert Simon’s Bounded Rationality with Lindblom’s Incrementalism using Nepalese budget examples.',
      introduction:
        'Real-world public administrators make decisions under severe time, data, and political constraints rather than omniscient textbook perfection.',
      sections: [
        [
          '1. Bounded Rationality & Incremental Reality in Singha Durbar',
          'According to Herbert Simon, policymakers are *boundedly rational*—limited by incomplete census/tax statistics, cognitive bandwidth, and short deadlines, leading them to *satisfice* rather than optimize. Charles Lindblom’s *Incrementalism* explains why Nepal’s annual budget repeatedly adds 5%–10% to last year’s ministry ceilings rather than zero-based redesign.',
        ],
        [
          '2. Preventing Pathological Drift While Retaining Practical Agility',
          'While incremental steps preserve coalition peace, blind continuation locks in obsolete subsidies and zombie projects. Combine Lindblom’s pragmatic consensus with Simon’s structured decision support: require *sunset clauses* on tax/grant programs and periodic zero-based expenditure reviews.',
        ],
      ],
      conclusion:
        'Pairing pragmatic incremental Consensus with periodic zero-based sunset audits avoids both utopian paralysis and budget stagnation.',
    },
    ne: {
      title: 'नेपालको नीति निर्माणमा सीमित तर्कसङ्गतता (Herbert Simon) र क्रमिकतावाद (Lindblom)',
      question:
        'नेपालका मन्त्रालयहरूले किन पूर्ण तर्कसङ्गत (Comprehensive Rational) नीति बनाउन नसकी प्रायः पुरानै बजेटमा थोरै हेरफेर गर्ने "क्रमिकतावाद" अपनाउँछन् ? हर्बर्ट साइमन र चार्ल्स लिन्डब्लोमका सिद्धान्त नेपालको बजेट अभ्याससहित तुलना गर्नुहोस् ।',
      introduction:
        'प्रशासनिक निर्णयहरू आदर्श प्रयोगशालामा होइन, सीमित तथ्याङ्क, समय र राजनीतिक दबाबको यथार्थभित्र लिनुपर्दछ ।',
      sections: [
        [
          '१. सीमित तर्कसङ्गतता (Satisficing) र क्रमिक बजेट अभ्यास',
          'हर्बर्ट साइमनका अनुसार अपूर्ण तथ्याङ्क र समयसीमाका कारण प्रशासकहरू सर्वोत्तम (Optimal) होइन, सन्तोषजनक (Satisficing) विकल्प रोज्दछन् । लिन्डब्लोमको क्रमिकतावाद (Incrementalism) नेपालको वार्षिक बजेटमा गत वर्षकै सिलिङमा ५%–१०% थपघट गर्ने अभ्यासमा प्रस्ट देखिन्छ ।',
        ],
        [
          '२. जडता रोक्न शून्य–आधारित (Zero-Based) सुधारको मिश्रण',
          'अत्यधिक क्रमिकतावादले अनुत्पादक अनुदान र रुग्ण आयोजना वर्षौँ तन्काउने हुँदा व्यावहारिक सहमतिसँगै प्रत्येक ३–५ वर्षमा शून्य–आधारित खर्च समीक्षा र अनुदानमा "सनसेट क्लज" (Sunset Clause) राख्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'व्यावहारिक क्रमिक समन्वय र आवधिक शून्य–आधारित समीक्षाले नीतिगत अवास्तविकता र बजेट जडता दुवै रोक्दछ ।',
    },
    rubric: [
      ['Accurately applied Simon’s satisficing and Lindblom’s incrementalism to Nepali budgeting.', 'साइमनको सीमित तर्कसङ्गतता र लिन्डब्लोमको क्रमिकतावाद नेपाली बजेटमा जोडिएको ।'],
      ['Balanced incremental realism with sunset clauses and periodic zero-based reviews.', 'सनसेट क्लज र शून्य–आधारित खर्च समीक्षा सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2177',
    subject: 'Administrative Behavior',
    marks: 10,
    sourceTitle: 'Street-Level Bureaucracy (Lipsky) & Good Governance Act 2064',
    sourcePath: GG_PDF,
    en: {
      title: 'Street-Level Bureaucracy (Michael Lipsky): Managing Frontline Discretion at Malpot, Ward & Traffic Desks',
      question:
        'Michael Lipsky argued that frontline workers—rather than Cabinet ministers—ultimately "make" public policy through daily discretion under heavy crowds. Apply Street-Level Bureaucracy theory to Malpot, Ward, and Transport desks in Nepal and recommend management reforms.',
      introduction:
        'For ordinary citizens, the state is not a constitutional text in Singha Durbar—it is the tone, speed, and fairness of the counter clerk handling their citizenship or land deed.',
      sections: [
        [
          '1. Lipsky’s Frontline Pressures Inside Nepalese Counters',
          'Overloaded Malpot, Transport (DoTM), and Ward clerks face chronic queues, vague verification rules, and broken printers; under Lipsky’s *coping mechanisms*, clerks selectively ration attention, create arbitrary informal document checklists, defer difficult cases ("come tomorrow"), or lean on *Bichauliya* middlemen to clear workloads.',
        ],
        [
          '2. Structuring Healthy Discretion & Supporting Frontline Staff',
          'Reduce arbitrary rationing by standardizing minimal *single-screen mandatory document checklists* across websites and Citizen Charters; automate predictable queue-token and time-slot bookings; empower clerks with clear statutory safe-harbors when relying on verified NID digital records; and shift supervisory metrics from clerical fault-finding to average citizen turnaround time and courtesy.',
        ],
      ],
      conclusion:
        'Simplifying checklists, automating token queues, and protecting well-intentioned counter clerks align frontline reality with citizen dignity.',
    },
    ne: {
      title: 'अग्रपङ्क्तिको कर्मचारीतन्त्र (Street-Level Bureaucracy): मालपोत, वडा र यातायात काउन्टरको स्वविवेक व्यवस्थापन',
      question:
        'माइकल लिप्स्कीले अग्रपङ्क्तिका कर्मचारीले दैनिक भिड र स्वविवेकका आधारमा वास्तविक नीति निर्माण गर्दछन् भनी व्याख्या गरेका छन् । नेपालका मालपोत, वडा र यातायात कार्यालयको सन्दर्भमा यो सिद्धान्त विश्लेषण गर्दै सुधारका उपाय लेख्नुहोस् ।',
      introduction:
        'साधारण नागरिकका लागि सरकार भनेको सिंहदरबारको ऐन होइन, मालपोत वा वडा काउन्टरमा बस्ने कर्मचारीको व्यवहार र सेवाको गति हो ।',
      sections: [
        [
          '१. अग्रपङ्क्ति डेस्कमा लिप्स्कीको दबाब र विकृति',
          'अत्यधिक भिड, अस्पष्ट कागजात नियम र सुस्त सर्भरको चापमा परेका कर्मचारीहरूले कार्यबोझ पन्छाउन "भोलि आउनुस्" भनी टार्ने, अनावश्यक सिफारिस थप्ने वा बिचौलियामार्फत छिटो काम गर्ने अनौपचारिक स्वविवेक प्रयोग गर्दछन् ।',
        ],
        [
          '२. पारदर्शी स्वविवेक नियन्त्रण र काउन्टर सशक्तीकरण',
          'वेबसाइट र वडापाटीमा एउटै स्पष्ट न्यूनतम कागजात सूची राख्ने, अनलाइन टोकन र समय–स्लट अनिवार्य गर्ने, राष्ट्रिय परिचयपत्रको डिजिटल प्रमाणमा भर पर्ने असल कर्मचारीलाई कानुनी संरक्षण दिने तथा सेवा अवधिका आधारमा मूल्याङ्कन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सरल कागजात सूची, अनलाइन टोकन र इमानदार काउन्टर कर्मचारीको संरक्षणले अग्रपङ्क्तिको स्वविवेकलाई जनमुखी बनाउँछ ।',
    },
    rubric: [
      ['Applied Lipsky’s coping mechanisms (rationing, deferral, middlemen) to Nepali counters.', 'लिप्स्कीको अग्रपङ्क्ति दबाब र टार्ने/बिचौलिया प्रवृत्ति विश्लेषण गरिएको ।'],
      ['Proposed single-screen checklists, token slots, NID safe-harbors, and turnaround KPIs.', 'सरल कागजात सूची, अनलाइन टोकन र कर्मचारी संरक्षण सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2178',
    subject: 'Governance Economics',
    marks: 5,
    sourceTitle: 'Principal–Agent Theory & Public Sector Accountability',
    sourcePath: PF_PDF,
    en: {
      title: 'Principal–Agent Problem & Moral Hazard in Civil Service Supervision and SOE Monitoring',
      question:
        'Use Principal–Agent Theory to explain why citizens (Principals) and Parliament struggle to control self-interested bureaucratic delays, hidden procurement markups, and risky SOE management (Agents) in Nepal.',
      introduction:
        'Whenever voters delegate authority to elected politicians who delegate execution to technical bureaucrats and SOE managers, information asymmetry invites agency drift.',
      sections: [
        [
          '1. Information Asymmetry, Hidden Action & Moral Hazard',
          'Agents (engineers, procurement units, SOE chiefs) possess far richer technical data than ministerial or citizen Principals—enabling *adverse selection* (exaggerated cost estimates), *hidden action* (substandard concrete behind walls), and *moral hazard* (SOEs taking reckless debt assuming Treasury bailouts).',
        ],
        [
          '2. Aligning Agent Incentives & Closing Information Gaps',
          'Narrow asymmetry via open geo-tagged progress photos, independent third-party engineering lab tests, hard no-bailout budget constraints on commercial SOEs, and incentive contracts rewarding verified lifecycle savings.',
        ],
      ],
      conclusion:
        'Open monitoring data and hard SOE budget limits turn self-serving agency slack into verifiable public value.',
    },
    ne: {
      title: 'प्रमुख–अभिकर्ता समस्या (Principal–Agent Problem) र सार्वजनिक प्रशासनमा नैतिक जोखिम (Moral Hazard)',
      question:
        'प्रमुख–अभिकर्ता सिद्धान्तका आधारमा नागरिक र संसद्ले कर्मचारीतन्त्र तथा सार्वजनिक संस्थान (अभिकर्ता) का लुकेका लागत वृद्धि, गुणस्तरहीन काम र वित्तीय जोखिम नियन्त्रण गर्न किन कठिनाइ भोग्दछन्, सुधारसहित लेख्नुहोस् ।',
      introduction:
        'शक्ति र स्रोत हस्तान्तरण भएका निकायसँग प्राविधिक सूचनाको एकाधिकार हुँदा अभिकर्ताले मालिक (नागरिक) को साटो निजी वा संस्थागत स्वार्थ साध्ने जोखिम रहन्छ ।',
      sections: [
        [
          '१. सूचना विषमता र नैतिक जोखिमका रूपहरू',
          'प्राविधिक ज्ञान र कार्यस्थल सूचना अभिकर्तासँग हुँदा लागत इस्टिमेट बढाउने, अदृश्य गुणस्तर घटाउने (Hidden Action) तथा घाटा भए राज्यले तिरिहाल्छ भनी संस्थानले जथाभाबी खर्च गर्ने नैतिक जोखिम (Moral Hazard) देखा पर्दछ ।',
        ],
        [
          '२. सूचना खाडल पुर्ने र प्रोत्साहन मिलान उपाय',
          'निर्माण कार्यको जिओ–ट्याग तस्बिर सार्वजनिक गर्ने, स्वतन्त्र तेस्रो–पक्ष प्रयोगशाला परीक्षण अनिवार्य गर्ने, संस्थानलाई स्वतः बेलआउट नदिने कडा बजेट अनुशासन र बचतमा आधारित प्रोत्साहन करार लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'पारदर्शी तेस्रो–पक्ष अनुगमन र कडा वित्तीय अनुशासनले प्रमुख–अभिकर्ता बीचको सूचना विषमता घटाउँछ ।',
    },
    rubric: [
      ['Linked information asymmetry, hidden action, and bailout moral hazard to Nepali governance.', 'सूचना विषमता, लुकेको कार्य र बेलआउट नैतिक जोखिम स्पष्ट पारिएको ।'],
      ['Proposed geo-tagged disclosures, independent labs, and hard SOE budget constraints.', 'जिओ–ट्याग पारदर्शिता, स्वतन्त्र ल्याब र कडा संस्थान बजेट सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2179',
    subject: 'Governance Economics',
    marks: 5,
    sourceTitle: 'Public Choice Theory & Regulatory Reform in Nepal',
    sourcePath: GG_PDF,
    en: {
      title: 'Public Choice Theory & Rent-Seeking Checkpoints in Business Licensing and Approvals',
      question:
        'Public Choice theorists view regulators not as selfless angels but rational actors maximizing bureau budgets, turf, and discretionary rents. Diagnose "permission checkpoints" in Nepalese trade and licensing through Public Choice lenses.',
      introduction:
        'Excessive prior-approval stamps rarely protect public safety—instead they manufacture artificial tollgates extracting bribes and strangling entrepreneurship.',
      sections: [
        [
          '1. Bureaucratic Budget-Maximization & Rent-Seeking Tollgates',
          'Drawn from Niskanen and Tullock, overlapping environmental, cottage-industry, municipal, and tax clearances create veto points where officials delay approvals to preserve agency importance and illicit speed fees (*Dastur*).',
        ],
        [
          '2. Replacing Ex-Ante Checkpoints With Ex-Post Risk Audits',
          'Cut licensing choke-points through unified digital **Self-Declaration Registration** for low-risk SMEs, mandatory *Negative Lists* limiting prior permits strictly to health/environment/security risks, and randomized post-registration compliance audits.',
        ],
      ],
      conclusion:
        'Dismantling redundant prior permits shifts administrative energy from toll-collecting to genuine public safety supervision.',
    },
    ne: {
      title: 'सार्वजनिक छनोट सिद्धान्त (Public Choice Theory) र इजाजत प्रणालीमा भाडा–खोजी (Rent-Seeking) अवरोध',
      question:
        'सार्वजनिक छनोट सिद्धान्तले प्रशासकहरूलाई पनि स्वार्थ–सचेत निर्णयकर्ताका रूपमा हेर्दछ । नेपालको उद्योग–व्यापार दर्ता र स्वीकृति प्रक्रियाका अनावश्यक "चेकपोइन्ट" हरूको विश्लेषण गर्दै सुधार उपाय प्रस्तुत गर्नुहोस् ।',
      introduction:
        'अनावश्यक पूर्व–स्वीकृतिका तगाराहरूले जनसुरक्षा होइन, बरु घुस र ढिलासुस्तीका कृत्रिम नाकाहरू जन्माउँछन् ।',
      sections: [
        [
          '१. अधिकार विस्तार र भाडा–खोजी (Rent-Seeking) प्रवृत्ति',
          'विभाग वा पालिकापिच्छे थपिने दोहोरा सिफारिस, इजाजत र नवीकरण तगाराले कार्यालयको बजेट–शक्ति र अनौपचारिक अतिरिक्त लाभ (Rent) जोगाउने प्रवृत्ति बढाएको छ ।',
        ],
        [
          '२. पूर्व–इजाजत घटाई जोखिम–आधारित उत्तर–अनुगमन',
          'साना–मझौला व्यवसायमा डिजिटल स्व–घोषणामा तत्काल दर्ता हुने प्रणाली लागू गर्ने, स्वास्थ्य–वातावरण–सुरक्षाजस्ता उच्च जोखिम क्षेत्रमा मात्र पूर्व–अनुमति राख्ने र दर्तापछि आकस्मिक अनुगमन गर्ने नीति अपनाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'अनावश्यक पूर्व–इजाजत हटाई डिजिटल स्व–घोषणा र उत्तर–अनुगमन अपनाउँदा भाडा–खोजी प्रवृत्ति समाप्त हुन्छ ।',
    },
    rubric: [
      ['Applied Niskanen/Tullock rent-seeking insights to overlapping Nepali permit checkpoints.', 'दोहोरा स्वीकृति र भाडा–खोजी तगाराको सटिक विश्लेषण गरिएको ।'],
      ['Recommended self-declaration SME registration, negative lists, and risk-based post-audits.', 'डिजिटल स्व–घोषणा, नकारात्मक सूची र उत्तर–अनुगमन सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2180',
    subject: 'Civil Service & Social Equity',
    marks: 5,
    sourceTitle: 'Representative Bureaucracy Theory & Constitution Art. 42',
    sourcePath: CS_PDF,
    en: {
      title: 'Representative Bureaucracy (Kingsley/Mosher): Bridging Passive Quotas to Active Citizen Empathy in Nepal',
      question:
        'Distinguish between *Passive Representation* (demographic headcount) and *Active Representation* (championing equitable policy delivery) under Representative Bureaucracy theory. Why do numerical quotas alone often leave rural Dalit and Madhesi women underserved?',
      introduction:
        'Mirroring Nepal’s diversity on government payrolls accomplishes little if institutional conformity pressures diverse recruits into replicating aloof elitism.',
      sections: [
        [
          '1. From Passive Numbers to Active Empathy',
          '*Passive representation* tracks statistical mirrors across PSC’s 45% inclusion seats; *active representation* occurs when officers translate lived insights into accessible citizen clinics, bias-free policing, and maternal-health outreach—yet rigid patronage rules and bureaucratic socialization often suppress active advocacy.',
        ],
        [
          '2. Cultivating Authentic Active Representation',
          'Pair inclusive recruitment with service-oriented leadership mentoring, preserve merit neutrality (acting fairly for *all* citizens rather than partisan/kin favoritism), deploy local-language community liaison units, and track equity outcomes inside ministry performance contracts.',
        ],
      ],
      conclusion:
        'Channeling diverse lived understanding into fair, bilingual, bias-free service converts numerical diversity into genuine social justice.',
    },
    ne: {
      title: 'प्रतिनिधित्वमूलक कर्मचारीतन्त्र: निष्क्रिय कोटा सङ्ख्याबाट सक्रिय नागरिक संवेदनशीलतातर्फ',
      question:
        'प्रतिनिधित्वमूलक कर्मचारीतन्त्र सिद्धान्तमा "निष्क्रिय प्रतिनिधित्व" (Passive) र "सक्रिय प्रतिनिधित्व" (Active) बीचको भिन्नता स्पष्ट पार्दै संख्यात्मक आरक्षण मात्रैले सीमान्तकृत नागरिकको सेवामा किन स्वतः सुधार आउँदैन, व्याख्या गर्नुहोस् ।',
      introduction:
        'प्रशासनमा विविध समुदायको उपस्थिति तब मात्र सार्थक हुन्छ जब त्यहाँको कार्यशैली र संवेदनशीलता आम सीमान्तकृत नागरिकको पक्षमा रूपान्तरण हुन्छ ।',
      sections: [
        [
          '१. निष्क्रिय उपस्थिति बनाम सक्रिय नीतिगत संवेदनशीलता',
          'आरक्षण कोटाबाट पदपूर्ति हुनु निष्क्रिय प्रतिनिधित्व हो भने समावेशी अनुभवलाई मातृभाषा सेवा, विभेदरहित व्यवहार र समतामूलक कार्यक्रममा ढाल्नु सक्रिय प्रतिनिधित्व हो; तर पुरानो "हाकिमी" सिकाइले नयाँ कर्मचारीलाई पनि परम्परागत ढर्रामै ढाल्ने गर्दछ ।',
        ],
        [
          '२. निष्पक्षता र सक्रिय समता संस्कृति निर्माण',
          'सक्रिय प्रतिनिधित्वलाई नातावादमा होइन, सबै नागरिकप्रति निष्पक्ष संवेदनशीलतामा जोड्न नेतृत्व तालिम, स्थानीय भाषा सहायता डेस्क र सेवा पहुँचको समता सूचकलाई कार्यसम्पादन करारमा समेटिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'निष्पक्षतामा आधारित सक्रिय संवेदनशीलताले संख्यात्मक समावेशीकरणलाई वास्तविक सामाजिक न्यायमा बदल्दछ ।',
    },
    rubric: [
      ['Distinguished demographic Passive quotas from empathetic, fair Active policy representation.', 'निष्क्रिय कोटा र सक्रिय नीतिगत संवेदनशीलता स्पष्ट छुट्याइएको ।'],
      ['Balanced active empathy against kinship bias via equity KPIs and language outreach.', 'निष्पक्षता कायम राख्दै समता सूचक र मातृभाषा सेवा सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2181',
    subject: 'Organizational Behavior',
    marks: 10,
    sourceTitle: 'Edgar Schein Organizational Culture Model & Civil Service Ethics',
    sourcePath: GG_PDF,
    en: {
      title: 'Organizational Culture Reform (Edgar Schein Model): Shifting Artifacts, Espoused Values & Deep Assumptions in Ministries',
      question:
        'Why do shiny Citizen Charters and digital portals fail to change behavior inside Nepal’s bureaucracy? Apply Edgar Schein’s three-level Organizational Culture model (Artifacts, Espoused Values, Underlying Assumptions) to transform administrative culture.',
      introduction:
        'Culture eats administrative reform decrees for breakfast whenever deep unspoken mental habits contradict glossy mission posters on lobby walls.',
      sections: [
        [
          '1. Diagnosing Singha Durbar Through Schein’s Three Layers',
          'At the *Artifacts* level sit red-taped folders, guarded corner suites, and "Citizen First" wall plaques; *Espoused Values* preach integrity and speed in Strategic Plans; yet *Basic Underlying Assumptions* often idolize risk-aversion ("no signature, no audit trouble"), *Chakari* loyalty upward, and viewing citizens as petitioners rather than sovereign clients.',
        ],
        [
          '2. Transforming Deep Assumptions Through Behavioral Interventions',
          'Rewrite rewards and rituals directly targeting level-3 assumptions: protect officers who take documented good-faith initiative against frivolous audit harassment; strip hierarchical tea-peon/gatekeeper barriers via open-plan service halls; role-model punctual, file-clearing leadership from Joint Secretaries downward; and co-review peer integrity norms weekly.',
        ],
      ],
      conclusion:
        'Aligning promotions, protection of honest initiative, and open office rituals gradually rewires deep bureaucratic assumptions.',
    },
    ne: {
      title: 'सङ्गठनात्मक संस्कृति रूपान्तरण (Edgar Schein मोडल): मन्त्रालयभित्रको आवरण, घोषित मूल्य र गहिरो मानसिकता सुधार',
      question:
        'चमकदार नागरिक वडापत्र र ई–पोर्टल राख्दा पनि सरकारी कार्यालयको व्यवहार किन बदलिँदैन ? एडगर साइन (Edgar Schein) को तीन तहको सङ्गठनात्मक संस्कृति मोडल नेपालको प्रशासनमा लागू गरी रूपान्तरणको मार्गचित्र लेख्नुहोस् ।',
      introduction:
        'भित्तामा लेखिएका आदर्श वाक्यभन्दा सङ्गठनभित्रका अघोषित मान्यता र डरले कर्मचारीको वास्तविक व्यवहार निर्देशित गर्दछ ।',
      sections: [
        [
          '१. साइनको तीन तहमा नेपाली प्रशासनको विश्लेषण',
          'बाहिरी प्रतीक (Artifacts) मा भव्य बडापत्र र वेबपोर्टल छन्; घोषित मूल्य (Espoused Values) मा निष्पक्षता र गति छ; तर गहिरो अघोषित मान्यता (Underlying Assumptions) मा "निर्णय नगरे अख्तियार/बेरुजुबाट जोगिन्छ", माथिल्लो चाकरी र नागरिकलाई याचक ठान्ने मानसिकता गढेको छ ।',
        ],
        [
          '२. गहिरो मान्यता बदल्ने व्यावहारिक हस्तक्षेप',
          'असल नियतले लिएको जोखिमपूर्ण निर्णयलाई कानुनी संरक्षण दिने, खुला कार्यकक्ष र डिजिटल लाइनमार्फत श्रेणीगत पर्खाल भत्काउने, उच्च अधिकृतबाटै समयपालन र फाइल छिनोफानोको नमुना प्रस्तुत गर्ने तथा नतिजामा आधारित पुरस्कार प्रणाली लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'असल पहलको संरक्षण र खुला नेतृत्व आचरणले मात्र प्रशासनको भित्री अघोषित संस्कृतिमा दिगो सुधार ल्याउँछ ।',
    },
    rubric: [
      ['Mapped Schein’s Artifacts, Espoused Values, and Deep Assumptions onto Nepali bureaucracy.', 'साइनका तीनै तह नेपाली प्रशासनको यथार्थसँग सटिक जोडिएको ।'],
      ['Targeted deep assumptions via good-faith decision protection, open halls, and role-modeling.', 'गहिरो मानसिकता बदल्ने निर्णय–संरक्षण र खुला कार्यसंस्कृति सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2182',
    subject: 'Public Management Strategy',
    marks: 5,
    sourceTitle: 'Mark Moore Strategic Triangle & Public Sector Leadership',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Mark Moore’s Strategic Triangle (Public Value Theory) for Nepali Municipal & SOE Executives',
      question:
        'Explain Mark Moore’s "Strategic Triangle" (Public Value, Legitimacy & Support, Operational Capability) and apply it to help a Chief Administrative Officer (CAO) launch a municipal source-segregated waste enterprise.',
      introduction:
        'Public leaders cannot imitate private profit-maximizers; lasting innovation demands aligning civic value, political authorization, and execution capacity simultaneously.',
      sections: [
        [
          '1. Three Corners of the Strategic Triangle',
          '*Public Value* asks whether an initiative genuinely improves citizen lives (cleaner streets, compost income, landfill savings); *Legitimacy & Support* secures Mayor/Assembly backing, citizen co-compliance, and media goodwill; *Operational Capability* ensures collection fleet logistics, segregation yards, and trained workers exist.',
        ],
        [
          '2. Applying the Triangle to Municipal Waste Reform',
          'Before buying expensive compactor trucks, a CAO builds assembly/ward coalition support via visible ward-1 pilots (*Legitimacy*), trains *Tol* households and establishes compost off-take partnerships (*Capability*), and publishes verifiable landfill tipping-fee savings (*Public Value*).',
        ],
      ],
      conclusion:
        'Balancing value creation, political legitimacy, and real capability prevents ambitious municipal plans from collapsing after launch.',
    },
    ne: {
      title: 'मार्क मुरको रणनीतिक त्रिभुज (Public Value Theory) र पालिका तथा संस्थान नेतृत्व',
      question:
        'मार्क मुरको "रणनीतिक त्रिभुज" (सार्वजनिक मूल्य, वैधता तथा समर्थन, र परिचालन क्षमता) व्याख्या गर्दै प्रमुख प्रशासकीय अधिकृत (CAO) ले स्रोतबाटै फोहोर वर्गीकरण उद्यम सुरु गर्दा यसको प्रयोग कसरी गर्दछन्, लेख्नुहोस् ।',
      introduction:
        'सार्वजनिक क्षेत्रको नवप्रवर्तन नाफामा मात्र होइन, नागरिक मूल्य, राजनीतिक सहमति र कार्यान्वयन क्षमताको सन्तुलनमा टिक्दछ ।',
      sections: [
        [
          '१. रणनीतिक त्रिभुजका तीन आधारस्तम्भ',
          '*सार्वजनिक मूल्य* ले वास्तविक जनहित र वातावरणीय लाभ जाँच्छ; *वैधता र समर्थन* ले मेयर, सभा र समुदायको अपनत्व जुटाउँछ भने *परिचालन क्षमता* ले गाडी, वर्गीकरण केन्द्र र जनशक्तिको यथार्थ सुनिश्चित गर्दछ ।',
        ],
        [
          '२. पालिकाको फोहोर व्यवस्थापनमा व्यावहारिक प्रयोग',
          'सुरुमै महँगा गाडी किन्नुअघि CAO ले एक वडाबाट सफल नमुना देखाई सभा–टोलको विश्वास जित्ने (वैधता), कम्पोस्ट मल खरिदकर्ता र तालिमप्राप्त टोली तयार पार्ने (क्षमता) तथा डम्पिङ खर्च बचत प्रमाणित गर्ने (सार्वजनिक मूल्य) गर्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'सार्वजनिक मूल्य, राजनीतिक समर्थन र आन्तरिक क्षमताको त्रिकोणीय सन्तुलनले स्थानीय सुधारलाई दिगो बनाउँछ ।',
    },
    rubric: [
      ['Defined Public Value, Legitimacy/Support, and Operational Capability clearly.', 'रणनीतिक त्रिभुजका तीनै पक्ष स्पष्ट व्याख्या गरिएको ।'],
      ['Applied all three corners practically to municipal source-segregated waste operations.', 'पालिका फोहोर व्यवस्थापन उदाहरणमा त्रिभुज लागू गरिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2183',
    subject: 'Administrative Thought',
    marks: 5,
    sourceTitle: 'Dwight Waldo & New Public Administration (Minnowbrook Heritage)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Dwight Waldo & New Public Administration (NPA): Centering Social Equity Over Narrow Cost-Efficiency',
      question:
        'How did Dwight Waldo and the Minnowbrook movement challenge value-neutral "efficiency" in classical administration, and why does centering *Social Equity* matter urgently for resource allocation in remote Nepalese districts?',
      introduction:
        'Cost-per-beneficiary efficiency formulas routinely starve sparsely populated Karnali valleys if equity is excluded from administrative ethics.',
      sections: [
        [
          '1. Waldo’s Critique of Value-Neutral Efficiency',
          'Against Woodrow Wilson and Taylor’s mechanical efficiency, Dwight Waldo and *New Public Administration* argued administrators are never morally neutral machines: saving pennies by closing low-volume rural clinics deepens injustice—requiring *Social Equity* as administration’s third core pillar alongside economy and efficiency.',
        ],
        [
          '2. Applying NPA Social Equity in Nepalese Governance',
          'Nepalese officers apply NPA equity when fighting to preserve remote single-teacher hill schools, maintaining subsidized air/salt corridors in Humla–Dolpa despite higher unit costs, and proactively assisting illiterate elderly applicants rather than applying rigid desk rules mechanically.',
        ],
      ],
      conclusion:
        'Embedding social equity into bureaucratic discretion ensures efficiency serves human fairness rather than abandoning the furthest behind.',
    },
    ne: {
      title: 'ड्वाइट वाल्डो र नवीन सार्वजनिक प्रशासन (NPA): साँघुरो कार्यदक्षताभन्दा सामाजिक समताको प्राथमिकता',
      question:
        'ड्वाइट वाल्डो र मिनोब्रुक सम्मेलनको नवीन सार्वजनिक प्रशासन (NPA) ले मूल्य–निरपेक्ष "दक्षता" लाई कसरी चुनौती दियो ? नेपालका दुर्गम जिल्लामा स्रोत बाँडफाँट र सेवा प्रवाहमा सामाजिक समता किन निर्णायक हुन्छ ?',
      introduction:
        'केवल प्रति–व्यक्ति लागत हेर्ने यान्त्रिक दक्षताले दुर्गम हिमाली र सीमान्तकृत बस्तीलाई सधैँ सेवाबाट वञ्चित गरिदिन्छ ।',
      sections: [
        [
          '१. वाल्डोको आलोचना र सामाजिक समता (Social Equity)',
          'वाल्डोले कर्मचारीतन्त्र मूल्य–निरपेक्ष यन्त्र नभएको भन्दै परम्परागत मितव्ययिता र दक्षताको पङ्क्तिमा "सामाजिक समता" लाई तेस्रो मुख्य स्तम्भ स्थापित गरे; थोरै जनसङ्ख्या भएकै कारण ग्रामीण स्वास्थ्य वा विद्यालय बन्द गर्नु अन्याय हो भन्ने NPA को मर्म हो ।',
        ],
        [
          '२. नेपालको दुर्गम सेवा प्रवाहमा समताको सान्दर्भिकता',
          'हुम्ला–डोल्पामा महँगो एकाइ लागतका बाबजुद स्वास्थ्य–खाद्यान्न ढुवानी कायम राख्नु, दुर्गम विद्यालय जोगाउनु र निरक्षर वृद्ध सेवाग्राहीलाई डेस्कबाटै सहानुभूतिपूर्वक सघाउनु NPA को व्यावहारिक रूप हो ।',
        ],
      ],
      conclusion:
        'सामाजिक समतामा आधारित प्रशासनले मात्र लागत–दक्षता र मानवीय न्यायबीच सन्तुलन कायम राख्दछ ।',
    },
    rubric: [
      ['Explained Waldo/Minnowbrook critique adding Social Equity beside economy and efficiency.', 'वाल्डोको सामाजिक समता स्तम्भ स्पष्ट व्याख्या गरिएको ।'],
      ['Connected NPA equity directly to remote Nepali service costs and proactive citizen help.', 'दुर्गम सेवा लागत र सीमान्तकृत सहजीकरणसँग जोडिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2184',
    subject: 'Regulatory Governance',
    marks: 5,
    sourceTitle: 'OECD Regulatory Policy & Legislative Impact Assessment',
    sourcePath: GG_PDF,
    en: {
      title: 'Regulatory Impact Assessment (RIA) Mandatory Gatekeeping Before Enacting Ministry Directives',
      question:
        'Ministries and departments frequently issue abrupt *Nirdeshika* (Directives) and *Karyabidhi* overnight—imposing sudden fees or compliance burdens on SMEs without studying costs. Explain how Regulatory Impact Assessment (RIA) fixes reactive rule-making.',
      introduction:
        'Unexamined executive directives can destroy thousands of small livelihoods faster than bad statutes ever enacted by Parliament.',
      sections: [
        [
          '1. Problem of Knee-Jerk Administrative Directives',
          'Executive *Karyabidhi* rules avoid parliamentary debate, often ignoring compliance costs on small farmers, transporters, or tech startups, creating contradictory requirements across ministries that later trigger embarrassing Cabinet U-turns.',
        ],
        [
          '2. Institutionalizing Proportionate RIA Gates',
          'Before OPMCM or Cabinet approves any economic/licensing regulation, mandate publishing a concise 30-day online **RIA Dossier** specifying: problem definition, non-regulatory alternatives, quantified SME compliance costs vs safety benefits, and stakeholder feedback summaries.',
        ],
      ],
      conclusion:
        'Subjecting directives to mandatory cost-benefit RIA screening replaces hasty knee-jerk rules with durable, investment-friendly governance.',
    },
    ne: {
      title: 'मन्त्रालयका निर्देशिका जारी गर्नुअघि अनिवार्य नियामकीय प्रभाव मूल्याङ्कन (RIA) प्रणाली',
      question:
        'मन्त्रालय र विभागहरूले रातारात जारी गर्ने निर्देशिका र कार्यविधिले साना व्यवसायी तथा नागरिकमाथि अनपेक्षित लागत र झन्झट थोपरेर पछि फिर्ता लिनुपर्ने अवस्था आउँछ । नियामकीय प्रभाव मूल्याङ्कन (RIA) ले हचुवा नियम निर्माण कसरी रोक्दछ ?',
      introduction:
        'संसदीय बहस छलेर जारी गरिने अव्यवहारिक निर्देशिकाले साना उद्यम र सेवाप्रवाहमा गम्भीर क्षति पुर्‍याउन सक्दछन् ।',
      sections: [
        [
          '१. हतारमा बन्ने कार्यविधि र निर्देशिकाको समस्या',
          'लागत–लाभ र सरोकारवालाको क्षमता अध्ययन नगरी बन्ने निर्देशिकाले दोहोरोपन, अनावश्यक शुल्क र केही दिनमै सरकार आफैँले निर्णय उल्ट्याउनुपर्ने लज्जास्पद स्थिति सिर्जना गर्दछन् ।',
        ],
        [
          '२. बाध्यकारी RIA द्वार र ३० दिने परामर्श सुधार',
          'मन्त्रिपरिषद् वा मन्त्रालयले आर्थिक/इजाजत असर पार्ने नियम पारित गर्नुअघि नै समस्याको पहिचान, वैकल्पिक उपाय, साना व्यवसायमा पर्ने अनुपालन लागत र ३० दिने सार्वजनिक परामर्श समेटिएको RIA प्रतिवेदन अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'अनिवार्य RIA परीक्षण र पूर्व–परामर्शले हचुवा कार्यविधि रोकी नीतिगत स्थिरता र लगानीमैत्री वातावरण बनाउँछ ।',
    },
    rubric: [
      ['Critiqued unvetted executive directives causing compliance shocks and rapid policy U-turns.', 'हचुवा कार्यविधिबाट उत्पन्न अनपेक्षित लागत र नीतिगत अस्थिरता औँल्याइएको ।'],
      ['Proposed mandatory pre-approval RIA dossiers assessing SME costs, alternatives, and 30-day notice.', 'लागत–लाभ RIA र ३० दिने परामर्श सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2185',
    subject: 'Evidence-Based Governance',
    marks: 5,
    sourceTitle: 'Experimental Public Policy & Policy Evaluation Frameworks',
    sourcePath: GG_PDF,
    en: {
      title: 'Randomized Policy Pilots & Experimental Governance Before Nationwide Subsidies or Grants',
      question:
        'Nepal spends billions launching untested nationwide programs—from youth interest subsidies to fertilizer coupons—only to discover leakages years later. Advocate for small-scale controlled pilots before full rollout.',
      introduction:
        'Testing bold welfare and agricultural ideas cleanly in 15 representative palikas prevents billion-rupee national policy blunders.',
      sections: [
        [
          '1. Risks of Premature "Big-Bang" Nationwide Rollouts',
          'Launching uniform national schemes without empirical piloting locks in faulty targeting criteria, software crashes, and elite subsidy capture—while political sunk costs prevent ministers from admitting errors.',
        ],
        [
          '2. Designing Ethical Controlled Pilots & Scale-Up Gates',
          'Mandate 6–12 month comparative pilots (e.g., cash vs input vouchers, SMS reminders vs agent outreach) co-evaluated independently with Nepali universities/NPC; publish transparent impact metrics and only unlock full Treasury scale-up once leakage falls below pre-set thresholds.',
        ],
      ],
      conclusion:
        'Disciplined pre-scale pilots turn taxpayers’ resources from costly ideological gambles into proven public impact.',
    },
    ne: {
      title: 'राष्ट्रव्यापी अनुदान र कार्यक्रमअघि नियन्त्रित नमुना परीक्षण (Randomized Policy Pilots) को महत्त्व',
      question:
        'नेपालमा सहुलियत कर्जा, मल अनुदान वा रोजगारी कार्यक्रम पर्याप्त परीक्षणबिना एकैचोटि देशभर लागू गर्दा अर्बौँ खर्च र चुहावट हुने गरेको छ । राष्ट्रिय विस्तारअघि वैज्ञानिक नमुना परीक्षण (Pilot Testing) किन आवश्यक छ ?',
      introduction:
        'कुनै पनि नयाँ नीति पहिले सीमित पालिकामा नमुना परीक्षण गरी त्रुटि सुधार्दा ठुलो आर्थिक नोक्सानीबाट जोगिन सकिन्छ ।',
      sections: [
        [
          '१. एकमुष्ट राष्ट्रव्यापी विस्तारको जोखिम',
          'पूर्व–परीक्षणबिना देशभरि कार्यक्रम चलाउँदा लक्षित वर्ग छनोट त्रुटि, सफ्टवेयर अवरोध र टाठाबाठाबाट अनुदान दुरुपयोग सुरुमै संस्थागत भई पछि सच्याउन असम्भव हुन्छ ।',
        ],
        [
          '२. नैतिक नमुना परीक्षण र विस्तार–अनुमति मापदण्ड',
          'योजना आयोग र विश्वविद्यालयको सहकार्यमा ६–१२ महिना १५–२० पालिकामा तुलनात्मक पाइलट (जस्तै नगद भौचर बनाम वस्तु अनुदान) गरी चुहावट र प्रतिफल मापन भएपछि मात्र देशव्यापी बजेट निकासा गर्ने नियम बसालिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'तथ्य–आधारित नमुना परीक्षणले सरकारी बजेटलाई अन्धाधुन्ध खर्चबाट प्रमाणित प्रतिफलतर्फ डोर्‍याउँछ ।',
    },
    rubric: [
      ['Diagnosed sunk-cost failure and elite leakage from unpiloted national subsidies.', 'परीक्षणबिनाका अनुदानमा हुने चुहावट र खर्च जोखिम पहिचान गरिएको ।'],
      ['Proposed 6-12 month university-evaluated pilots gating national Treasury scale-up.', '६–१२ महिने तुलनात्मक नमुना परीक्षण र नतिजा–आधारित विस्तार सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2186',
    subject: 'Deliberative Democracy',
    marks: 5,
    sourceTitle: 'Participatory Governance & Deliberative Mini-Publics',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Deliberative Mini-Publics & Citizen Assemblies in Breaking Polarized Local Infrastructure Deadlocks',
      question:
        'Major local decisions—such as municipal landfill siting, bus-park relocation, or heritage plaza pedestrianization—often trigger street protests despite elected council votes. Explain how sortition-based *Citizen Assemblies* resolve deadlocks.',
      introduction:
        'Between partisan councils and vocal protest syndicates sits the silent majority of everyday residents willing to weigh trade-offs calmly when given neutral facts.',
      sections: [
        [
          '1. Limits of Both Majoritarian Votes & Loud Town Halls',
          'Conventional public hearings get hijacked by organized party cadres or real-estate lobbies, while purely partisan assembly votes trigger NIMBY ("Not In My Backyard") street strikes.',
        ],
        [
          '2. Running Lottery-Selected *Citizen Assemblies* (Mini-Publics)',
          'Select 40–60 stratified lottery-drawn (*sortition*) ordinary citizens mirroring ward gender, caste, youth, and neighborhood diversity; provide neutral technical briefings from hydrologists/urban planners over two weekends, and let them craft consensus recommendations (with environmental offsets for host wards) that council must adopt or explain publicly.',
        ],
      ],
      conclusion:
        'Demographically representative Citizen Assemblies defuse NIMBY protests and hand mayors trusted non-partisan consensus.',
    },
    ne: {
      title: 'स्थानीय पूर्वाधार विवाद सुल्झाउन विमर्शमूलक नागरिक सभा (Citizen Assemblies / Mini-Publics)',
      question:
        'डम्पिङ साइट, बसपार्क वा सम्पदा क्षेत्र सवारीमुक्त बनाउने निर्णयमा निर्वाचित परिषद् हुँदाहुँदै पनि सडक आन्दोलन र तालाबन्दी हुने गर्दछ । गोलाप्रथामा आधारित विमर्शमूलक "नागरिक सभा" ले यस्ता गतिरोध कसरी फुकाउन सक्छ ?',
      introduction:
        'दलीय ध्रुवीकरण र स्वार्थ समूहको नाराबाजीबीच सामान्य नागरिकले निष्पक्ष तथ्य सुनेर निकाल्ने सहमतिमा उच्च सामाजिक वैधता हुन्छ ।',
      sections: [
        [
          '१. परम्परागत सार्वजनिक सुनुवाइ र बहुमतीय निर्णयको सीमा',
          'सामान्य सार्वजनिक सुनुवाइमा दलीय कार्यकर्ता वा जग्गा कारोबारी हाबी हुन्छन् भने केवल बहुमतको निर्णयले प्रभावित क्षेत्रको प्रतिरोध (NIMBY) र बन्द–हडताल निम्त्याउँछ ।',
        ],
        [
          '२. समावेशी गोलाप्रथा नागरिक सभा मोडल',
          'वडाको जनसाङ्ख्यिक विविधता झल्किने गरी गोलाप्रथाबाट ४०–६० साधारण नागरिक छनोट गरी विज्ञबाट तटस्थ तथ्य प्रस्तुत गराउने र प्रभावित वडालाई क्षतिपूर्ति–सुविधासहितको साझा सिफारिस निकाल्ने अभ्यास पालिकाले अपनाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'समावेशी गोलाप्रथा नागरिक सभाले पूर्वाधार अवरोधलाई विमर्शमूलक जनसहमतिमा बदल्दछ ।',
    },
    rubric: [
      ['Critiqued partisan capture of standard town halls and NIMBY infrastructure stalemates.', 'दलीय कब्जा र प्रभावित क्षेत्र प्रतिरोधको सीमा औँल्याइएको ।'],
      ['Outlined sortition-selected balanced Citizen Assemblies briefed by neutral experts.', 'गोलाप्रथामा आधारित समावेशी नागरिक सभा र विज्ञ परामर्श प्रक्रिया सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2187',
    subject: 'Performance Management',
    marks: 10,
    sourceTitle: 'Results-Based Management (RBM) & Nepal Monitoring Frameworks',
    sourcePath: GG_PDF,
    en: {
      title: 'Results-Based Management (RBM) Logframes vs Paper Compliance Checklists Inside Ministries',
      question:
        'Nepalese offices diligently report 100% "physical progress" by counting training workshops held and vehicles bought—yet learning scores fall and river pollution worsens. Differentiate *Outputs* from *Outcomes* under Results-Based Management (RBM).',
      introduction:
        'Confusing busy administrative spending (*activities/outputs*) with real citizen change (*outcomes/impact*) explains why high budget burn often leaves development stagnant.',
      sections: [
        [
          '1. Activity/Output Fallacy vs True RBM Chain',
          'Under RBM’s Logical Framework chain (*Inputs → Activities → Outputs → Outcomes → Impact*), counting "120 agricultural trainings organized" (*Output*) masks whether farmers actually adopted resilient seeds and grew 25% higher yields (*Outcome*), turning ministerial quarterly reviews (*Chautramasik Samiksha*) into celebratory spending tallies.',
        ],
        [
          '2. Embedding Outcome Metrics Into MTEF & Performance Contracts',
          'Redesign MoF and NPC LMBIS/PMAS software so every project ties capital release to verified *Outcome Indicators* (e.g., Grade-3 reading fluency, irrigation water reaching tail-end farmers, hospital maternal mortality drops); appoint independent NPC evaluation teams to verify self-reported claims before top-down Cabinet scorecards.',
        ],
      ],
      conclusion:
        'Anchoring budget releases and executive scorecards to audited citizen outcomes cures Nepal’s output-obsession.',
    },
    ne: {
      title: 'मन्त्रालयभित्र कागजी प्रक्रिया बनाम नतिजा–आधारित व्यवस्थापन (RBM) र प्रतिफल मापन',
      question:
        'सरकारी निकायले तालिम र खरिद सङ्ख्या गनेर शतप्रतिशत "भौतिक प्रगति" देखाए पनि सिकाइ स्तर खस्किने र समस्या जस्ताको तस्तै रहने गर्दछ । नतिजा–आधारित व्यवस्थापन (RBM) अन्तर्गत उत्पादन (Output) र प्रतिफल (Outcome) बीचको भिन्नता स्पष्ट पार्दै सुधार लेख्नुहोस् ।',
      introduction:
        'खर्च र गतिविधिको सङ्ख्यालाई नै विकास मान्ने त्रुटिपूर्ण सोचले प्रशासनलाई नतिजामुखी बन्नबाट रोकिरहेको छ ।',
      sections: [
        [
          '१. गतिविधि/उत्पादन भ्रम र RBM तार्किक शृङ्खला',
          'लगानी → गतिविधि → उत्पादन (Output) → प्रतिफल (Outcome) → प्रभाव (Impact) शृङ्खलामा "१२० तालिम सम्पन्न" हुनु उत्पादन मात्र हो; किसानको उत्पादन २५% बढ्नु वास्तविक प्रतिफल हो । हालको चौमासिक समीक्षा केवल खर्च र तालिम सङ्ख्या गन्ने औपचारिकतामा सीमित छ ।',
        ],
        [
          '२. LMBIS बजेट र कार्यसम्पादन करारमा प्रतिफल सूचक',
          'अर्थ मन्त्रालय र योजना आयोगको प्रणालीमा प्रत्येक कार्यक्रमलाई मापनयोग्य प्रतिफल (जस्तै कक्षा ३ को पठन सीप, पुछारका किसानको खेतमा सिँचाइ पानी) सँग जोडी बजेट निकासा र सचिवको कार्यसम्पादन करार स्वतन्त्र परीक्षणसँग आबद्ध गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'कागजी खर्चको सट्टा स्वतन्त्र प्रमाणित नागरिक प्रतिफलमा आधारित मूल्याङ्कनले प्रशासनलाई वास्तविक परिणाममुखी बनाउँछ ।',
    },
    rubric: [
      ['Distinguished Inputs/Outputs from Outcomes/Impact using RBM logframes and ministry reviews.', 'Output र Outcome बीचको भिन्नता नेपाली समीक्षा अभ्याससहित स्पष्ट पारिएको ।'],
      ['Proposed outcome-linked LMBIS funding gates and independent NPC outcome audits.', 'प्रतिफल–आधारित बजेट निकासा र स्वतन्त्र परीक्षण सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2188',
    subject: 'Administrative Delegation',
    marks: 5,
    sourceTitle: 'Good Governance Act 2064 (Sec. 22) & Administrative Efficiency',
    sourcePath: GG_PDF,
    en: {
      title: 'Delegation of Authority (*Adhikar Pratyayojan*) Fear Among Secretaries & Remedies Under Good Governance Act Sec. 22',
      question:
        'Even routine travel approvals, vehicle repairs, and Rs. 50,000 grants stack up on Secretaries’ and Mayors’ desks because superiors hoard signature power out of distrust or audit fear. Propose effective Delegation of Authority (*Adhikar Pratyayojan*) mechanisms.',
      introduction:
        'When top executives drown in petty routine approvals, strategic policy supervision collapses and junior officers never mature into decisive leaders.',
      sections: [
        [
          '1. Why Superiors Hoard Authority Despite GG Act Sec. 22',
          'Although Good Governance Act Sec. 22 authorizes delegation (*Adhikar Pratyayojan*), Ministers and Secretaries hoard routine files to preserve patronage favors, shield against subordinate errors under unclear CIAA audit accountability, or distrust junior capacity.',
        ],
        [
          '2. Mandatory Functional Delegation Matrices & Exception Auditing',
          'Publish mandatory statutory *Delegation Matrices* pushing routine HR, field allowances, and procurement below threshold ceilings cleanly down to Under-Secretaries and Unit Chiefs; protect delegating chiefs via clear written accountability trails ("delegatee bears primary operational liability for delegated acts unless systemic supervision failed"), freeing Secretaries for policy and review.',
        ],
      ],
      conclusion:
        'Clear liability boundaries paired with published delegation schedules unclog executive bottlenecks and build confident middle management.',
    },
    ne: {
      title: 'अधिकार प्रत्यायोजन (सुशासन ऐन दफा २२): उच्च पदाधिकारीमा रहेको हस्ताक्षर केन्द्रीकरण र समाधान',
      question:
        'सामान्य बिदा, सवारी मर्मत र साना खर्चसमेत सचिव वा मेयरको टेबुलमा थुप्रिने गर्दछन् । सुशासन ऐन २०६४ दफा २२ का बाबजुद अधिकार प्रत्यायोजन (Adhikar Pratyayojan) किन कमजोर छ र यसलाई कसरी प्रभावकारी बनाउने ?',
      introduction:
        'उच्च नेतृत्व खुद्रे फाइलमा अल्झिँदा रणनीतिक नीति निर्माण ओझेलमा पर्दछ र मध्यम तहका कर्मचारीमा निर्णय क्षमता विकास हुँदैन ।',
      sections: [
        [
          '१. अधिकार केन्द्रीकरणका मनोवैज्ञानिक र कानुनी कारण',
          'दफा २२ ले प्रत्यायोजनको बाटो खोले पनि अख्तियार वा महालेखाको झन्झटबाट डराउने, मातहतमाथि अविश्वास गर्ने र सानोतिनो लाभ/प्रभाव आफ्नै हातमा राख्ने प्रवृत्तिले अधिकार तल सर्न सकेको छैन ।',
        ],
        [
          '२. बाध्यकारी प्रत्यायोजन तालिका र स्पष्ट दायित्व सिमाना',
          'तहगत आर्थिक तथा प्रशासनिक अधिकार स्पष्ट तोक्ने अनिवार्य प्रत्यायोजन तालिका लागू गर्ने, प्रत्यायोजित अधिकारमा प्राथमिक जवाफदेहिता प्रयोगकर्ताकै हुने स्पष्ट कानुनी संरक्षण दिने तथा सचिव/प्रमुखलाई नीतिगत र अपवाद निगरानीमा केन्द्रित गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्रत्यायोजन तालिका र स्पष्ट दायित्व सुरक्षाको संयोजनले प्रशासनिक जाम फुकाएर मध्यम नेतृत्व सशक्त बनाउँछ ।',
    },
    rubric: [
      ['Diagnosed audit-fear, distrust, and patronage hoarding blocking GG Act Sec. 22 delegation.', 'दफा २२ कार्यान्वयन रोक्ने डर, अविश्वास र केन्द्रीकरण मोह औँल्याइएको ।'],
      ['Recommended published delegation schedules and clear delegatee operational liability.', 'बाध्यकारी प्रत्यायोजन तालिका र स्पष्ट दायित्व संरक्षण सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2189',
    subject: 'Administrative Organization',
    marks: 5,
    sourceTitle: 'Organizational Design: Matrix Management & Inter-Agency SPVs',
    sourcePath: PF_PDF,
    en: {
      title: 'Matrix Organizations & Special Purpose Vehicles (SPVs) for Mega Cross-Ministry Corridor Projects',
      question:
        'Major Nepalese projects like Upper Arun or East–West Highway upgrades stall for years waiting for separate approvals across Forests (tree cutting), NEA (transmission), Roads, and Land Revenue. Evaluate Matrix teams and Special Purpose Vehicles (SPVs) to break ministerial deadlock.',
      introduction:
        'Vertical bureaucratic hierarchies handle routine permits well—but complex linear infrastructure crossing forests, power lines, and district boundaries requires unified cross-functional command.',
      sections: [
        [
          '1. Vertical Silo Friction vs Matrix/SPV Advantages',
          'Because Forest officers answer only to Forest Ministry and Road engineers only to Physical Infrastructure, neither bears responsibility for total corridor delay. A *Matrix* or time-bound *Special Purpose Vehicle (SPV)* embeds seconded forest, land-acquisition, utility, and finance officers under one empowered Project Director.',
        ],
        [
          '2. Preventing Accountability Confusion in Nepal’s Context',
          'To avoid dual-boss friction (*Matrix* weakness), enact clear *Single-Window Project Charters* freezing seconded officers’ tenure for 3 years, give the SPV direct delegated clearance deadlines (e.g., 45-day tree marking), and hold one Project CEO accountable against milestone Gantt charts.',
        ],
      ],
      conclusion:
        'Dedicated cross-ministry SPVs with co-located clearance officers slash multi-year corridor bottlenecks.',
    },
    ne: {
      title: 'अन्तर–मन्त्रालय मेगा आयोजनाका लागि म्याट्रिक्स सङ्गठन र विशेष प्रयोजन निकाय (SPV)',
      question:
        'वन (रुख कटान), मालपोत (जग्गा अधिग्रहण), विद्युत् प्राधिकरण र सडक विभागको अलग–अलग समन्वय नहुँदा ठुला राजमार्ग र जलविद्युत् आयोजना वर्षौँ अड्किन्छन् । यो गतिरोध तोड्न म्याट्रिक्स ढाँचा र विशेष प्रयोजन निकाय (SPV) को उपयोगिता लेख्नुहोस् ।',
      introduction:
        'ठाडो (Vertical) विभागीय संरचनाले दैनिक काम धाने पनि बहु–निकाय जोडिने ठुला पूर्वाधारका लागि एकीकृत क्रस–फङ्क्सनल कमान्ड आवश्यक हुन्छ ।',
      sections: [
        [
          '१. विभागीय एक्लोपन बनाम म्याट्रिक्स र SPV मोडल',
          'हाल वन र सडक निकाय आ–आफ्नै मन्त्रालयप्रति मात्र उत्तरदायी हुँदा समग्र आयोजना ढिलाइको जिम्मा कसैले लिँदैन; म्याट्रिक्स वा SPV मोडलमा वन, नापी, मालपोत र इन्जिनियरिङका काज कर्मचारी एउटै अधिकारसम्पन्न आयोजना निर्देशकमातहत जोडिन्छन् ।',
        ],
        [
          '२. दोहोरो कमान्ड द्वन्द्व रोक्ने सुरक्षा उपाय',
          'म्याट्रिक्स संरचनामा दोहोरो हाकिमको अलमल नआउन ३ वर्षे निश्चित काज अवधि, आयोजना चार्टरमार्फत ४५ दिने एकल–द्वार अनुमति समयसीमा र एउटै आयोजना प्रमुखको माइलस्टोन जवाफदेहिता तोकिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सशक्त SPV र निश्चित अवधिका अन्तर–विभागीय अधिकारीको सहकार्यले ठुला पूर्वाधारको वर्षौँ लामो अवरोध हटाउँछ ।',
    },
    rubric: [
      ['Showed how Forest-Road-Land silos delay mega corridors and how Matrix/SPVs unify teams.', 'वन–सडक–मालपोत एक्लोपन र SPV/म्याट्रिक्स समन्वय स्पष्ट गरिएको ।'],
      ['Addressed dual-boss risk via 3-year fixed secondments and milestone charters.', 'दोहोरो कमान्ड रोक्न ३ वर्षे काज र समयबद्ध चार्टर सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2190',
    subject: 'Disaster & Crisis Governance',
    marks: 10,
    sourceTitle: 'DRRM Act 2074 & Post-2015 Reconstruction Institutional Lessons',
    sourcePath: FED_PDF,
    en: {
      title: 'Post-Disaster Reconstruction Governance: Institutionalizing NRA’s Owner-Driven Model Inside Permanent NDRRMA',
      question:
        'Following the 2015 Gorkha Earthquake, the National Reconstruction Authority (NRA) pioneered large-scale *owner-driven* bank-tranche housing and heritage rebuilding, yet subsequent Jajarkot/Doti quakes and Roshi floods exposed slow recovery under regular administration. How should NDRRMA institutionalize NRA’s best practices?',
      introduction:
        'Creating ad-hoc temporary authorities after every mega-disaster forfeits institutional memory; resilience requires embedding agile recovery rules inside permanent national disaster machinery.',
      sections: [
        [
          '1. Key Institutional Strengths & Weaknesses of the NRA Experience',
          'NRA’s success rested on unified fast-track engineering standards, geo-tagged inspection–tranche software, deployment of 3,000+ field engineers to wards, and direct bank DBT payouts; its flaws included late vulnerable-household inclusion, multi-story urban retrofit stalemates, and weak municipal capacity handover upon sunset.',
        ],
        [
          '2. Transforming NDRRMA From Advisory Secretariat to Empowered Recovery Hub',
          'Amend DRRM Act 2074 to grant permanent NDRRMA pre-approved *Emergency Fast-Track Procurement Schedules* and standby engineer rosters; pre-register seismic-compliant vernacular hill/Terai designs in municipal portals; fund Local Disaster Funds with parametric pre-triggered Treasury releases within 72 hours; and unify multi-hazard flood, landslide, and fire reconstruction under one owner-driven digital platform.',
        ],
      ],
      conclusion:
        'Hardwiring NRA’s agile owner-driven digital tranche engine into permanent NDRRMA ensures swift, dignified rebuilding after any calamity.',
    },
    ne: {
      title: 'विपद्‌पछिको पुनर्निर्माण सुशासन: NRA को घरधनी–नेतृत्व मोडल स्थायी NDRRMA मा संस्थागत गर्ने उपाय',
      question:
        '२०७२ को भूकम्पपछि राष्ट्रिय पुनर्निर्माण प्राधिकरण (NRA) ले घरधनी–सञ्चालित किस्ता र सम्पदा पुनर्निर्माणमा ठुलो अनुभव सङ्गाल्यो, तर पछिल्ला जाजरकोट भूकम्प र बाढी–पहिरोमा नियमित प्रशासन सुस्त देखियो । स्थायी NDRRMA ले NRA का असल अभ्यास कसरी आत्मसात् गर्नुपर्दछ ?',
      introduction:
        'हरेक विपद्पछि नयाँ अस्थायी प्राधिकरण बनाइरहनुभन्दा विगतको संस्थागत अनुभवलाई स्थायी विपद् संयन्त्रमै स्वचालित बनाउनु बुद्धिमानी हुन्छ ।',
      sections: [
        [
          '१. NRA अनुभवका सबल र कमजोर पक्ष',
          'जियो–ट्याग इन्जिनियरिङ जाँचपछि बैङ्क खातामै किस्ता जाने घरधनी–नेतृत्व मोडल र वडास्तरमा प्राविधिक परिचालन NRA का ठुला सफलता थिए; तर जोखिममा परेका भूमिहीन छुटेको, सहरी प्रबलीकरण ढिलो भएको र विघटनपछि पालिकामा क्षमता हस्तान्तरण अधुरो रहेको कमजोरी देखियो ।',
        ],
        [
          '२. स्थायी NDRRMA सशक्तीकरण कार्ययोजना',
          'विपद् ऐन २०७४ संशोधन गरी NDRRMA लाई पूर्व–स्वीकृत द्रुत खरिद मापदण्ड र स्ट्यान्डबाइ इन्जिनियर रोस्टर दिने, पहाडी–तराईका सुरक्षित स्थानीय घर नक्सा पोर्टलमा राख्ने, ७२ घण्टाभित्र स्थानीय विपद् कोषमा स्वचालित निकासा र एकीकृत डिजिटल पुनर्निर्माण पोर्टल सञ्चालन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'NRA को डिजिटल किस्ता प्रणाली र द्रुत खरिद नियम स्थायी NDRRMA मा आबद्ध गर्दा विपद् पुनरुत्थान छरितो र मर्यादित हुन्छ ।',
    },
    rubric: [
      ['Evaluated NRA’s bank-tranche owner-driven strengths alongside retrofit and handover gaps.', 'NRA का घरधनी किस्ता सफलता र सहरी/हस्तान्तरण कमजोरी विश्लेषण गरिएको ।'],
      ['Proposed DRRM Act 2074 fast-track rules, standby rosters, 72h fund triggers, and unified portal.', 'विपद् ऐन सुधार, स्ट्यान्डबाइ रोस्टर र ७२ घण्टे निकासा सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2191',
    subject: 'Local Economic Governance',
    marks: 10,
    sourceTitle: 'Local Government Operation Act 2074 & Local Economic Development (LED)',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Local Economic Development (LED) Role of Municipalities: Moving Beyond Road-Graveling to Productive Enterprise',
      question:
        'Most rural and urban municipalities exhaust up to 70% of capital budgets on earthen dozer roads while youth out-migrate daily for lack of local income. How can palikas shift toward catalytic Local Economic Development (LED)?',
      introduction:
        'Dozer-cut dirt tracks that wash away each monsoon generate neither sustainable jobs nor municipal tax bases unless paired with productive enterprise ecosystems.',
      sections: [
        [
          '1. Why Dozer Politics Crowds Out Local Enterprise Support',
          'Fragmented ward *Bhagbanda* pressure favors short-term earthwork machines owned by local contractors, starving cold storage, milk-chilling centers, agro-processing clusters, and local skill certification under LGOA Sec. 11 economic mandates.',
        ],
        [
          '2. Practical Municipal LED Architecture (*One Palika, Competitive Clusters*)',
          'Ring-fence at least 25% of municipal capital funds for productive infrastructure: shared solar cold storages, municipal market yards, and industrial village water/power; deploy interest-subvention guarantees with local cooperatives/BFIs for youth start-ups tied to local comparative advantages (cardamom, dairy, woodwork, eco-homestays); procure local uniforms/midday-meal grains from local farmer groups under public-procurement preference.',
        ],
      ],
      conclusion:
        'Redirecting capital budgets from landslide-prone dozers toward value-chain infrastructure turns municipalities into engines of dignified local employment.',
    },
    ne: {
      title: 'स्थानीय आर्थिक विकास (LED) मा पालिकाको भूमिका: डोजर–सडकबाट उत्पादक उद्यमशीलतातर्फ',
      question:
        'अधिकांश स्थानीय तहले पुँजीगत बजेटको ठुलो हिस्सा कच्ची डोजर सडकमा खर्च गर्दा स्थानीय रोजगारी र कर आधार नबढी युवा पलायन तीव्र छ । पालिकाहरूले स्थानीय आर्थिक विकास (LED) मा कसरी नेतृत्व लिन सक्दछन् ?',
      introduction:
        'बर्खामा बग्ने कच्ची ट्र्याकभन्दा मूल्य–शृङ्खला जोड्ने उत्पादन पूर्वाधार र स्थानीय उद्यम प्रवर्द्धनले मात्र पालिकालाई आत्मनिर्भर बनाउँछ ।',
      sections: [
        [
          '१. डोजर राजनीतिको प्रभुत्व र उद्यम उपेक्षा',
          'वडास्तरीय टुक्रे भागबन्डा र स्थानीय ठेकेदारको दबाबले चिस्यान केन्द्र, कृषि प्रशोधन, डेरी चिलिङ र सीपमूलक उद्यमजस्ता स्थानीय शासन ऐन दफा ११ का आर्थिक कार्यहरू ओझेलमा परेका छन् ।',
        ],
        [
          '२. व्यावहारिक पालिका आर्थिक विकास (LED) ढाँचा',
          'कम्तीमा २५% पुँजीगत बजेट उत्पादन पूर्वाधार (कोल्ड स्टोर, हाटबजार, औद्योगिक ग्राम) मा सुरक्षित गर्ने, स्थानीय सहकारी/बैङ्कसँग युवा उद्यममा ब्याज अनुदान साझेदारी गर्ने तथा विद्यालय दिवा खाजा र पोसाक स्थानीय किसान–उद्यमीबाट खरिद गर्ने नीति लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'उत्पादन पूर्वाधार र स्थानीय खरिद–सहजीकरणले पालिकालाई अनुदान–निर्भर इकाइबाट स्थानीय रोजगारी र राजस्वको केन्द्रमा रूपान्तरण गर्दछ ।',
    },
    rubric: [
      ['Critiqued ward Bhagbanda dozer spending crowding out LGOA economic development mandates.', 'डोजर भागबन्डा र उत्पादन क्षेत्रको न्यून बजेट औँल्याइएको ।'],
      ['Proposed 25% capital ring-fencing for agro/enterprise infrastructure, interest guarantees, and local procurement.', '२५% उत्पादन बजेट, ब्याज साझेदारी र स्थानीय खरिद प्राथमिकता सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2192',
    subject: 'Urban Governance',
    marks: 5,
    sourceTitle: 'National Urban Development Strategy & Inclusive City Standards',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Smart City Hype vs Liveable, Disability-Friendly & Walkable Inclusive Cities in Nepal',
      question:
        'Dozens of Nepalese municipalities proclaim "Smart City" slogans centered on CCTV cameras and LED boards while pedestrians dodge encroached footpaths, unlit alleys, and wheelchair-inaccessible offices. Contrast tech-gadget hype with inclusive urban governance.',
      introduction:
        'A city earns the "Smart" title not by buying decorative LED screens, but when children, seniors, and persons with disabilities navigate streets safely with clean air and reliable water.',
      sections: [
        [
          '1. Critiquing Gadget-First "Smart City" Vendors',
          'Without underground utility conduits or spatial zoning, expensive smart-pole pilots turn into broken eyesores while concrete footpath gaps, missing public toilets, and toxic open waste burning degrade urban quality of life daily.',
        ],
        [
          '2. Citizen-Centric Liveable & Universal-Design City Priorities',
          'Mandate strict **Universal Accessibility Audits** (tactile paving, sloped curb ramps, public-building elevators) across all municipal tenders; reclaim continuous shaded footpaths and dedicated cycling lanes; restore urban *Pokhari* ponds/parks for flood-sponge cooling; and deploy simple smart sensors where they genuinely improve life—like smart street-lighting, leak-detecting water grids, and open bus arrival times.',
        ],
      ],
      conclusion:
        'Putting walkable universal design and green public spaces ahead of flashy IT gadgets creates truly smart, humane Nepalese cities.',
    },
    ne: {
      title: 'स्मार्ट सिटीको प्रचार बनाम हिँडडुलयोग्य, अपाङ्गमैत्री र समावेशी बस्नलायक सहर (Liveable City)',
      question:
        'नेपालका थुप्रै नगरपालिकाले CCTV र LED बोर्ड जडानलाई नै "स्मार्ट सिटी" भनी प्रचार गरिरहँदा फुटपाथ अतिक्रमण, ह्वीलचेयर अवरोध र खुला फोहोर कायमै छ । प्रविधि आवरण र समावेशी बस्नलायक सहरी सुशासनबीच तुलना गर्नुहोस् ।',
      introduction:
        'महँगा डिजिटल स्क्रिनले होइन, बालबालिका, ज्येष्ठ नागरिक र अपाङ्गता भएका व्यक्ति सुरक्षित र मर्यादित रूपमा हिँड्न सक्ने वातावरणले सहरलाई साँच्चिकै स्मार्ट बनाउँछ ।',
      sections: [
        [
          '१. उपकरण–केन्द्रित स्मार्ट सिटी भ्रमको आलोचना',
          'भूमिगत युटिलिटी र भू–उपयोग नक्साबिना जडान गरिएका स्मार्ट खम्बा छिट्टै बिग्रिने तर भत्किएका फुटपाथ, सार्वजनिक शौचालय अभाव र धुवाँ–धुलोले सहरी जीवन कष्टकर बनाउने विरोधाभास छ ।',
        ],
        [
          '२. सार्वभौम पहुँच (Universal Design) र हरित प्राथमिकता',
          'सबै नगर निर्माणमा ब्रेल/स्पर्श टायल, ह्वीलचेयर र्‍याम्प र लिफ्ट अनिवार्य गर्ने; अविच्छिन्न फुटपाथ र साइकल लेन पुनःस्थापना गर्ने; पुराना पोखरी–पार्क जोगाउँदै पानी चुहावट पहिचान र भरपर्दो बस समयजस्ता जनोपयोगी प्रविधि मात्र अपनाइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'पहुँचयोग्य फुटपाथ, हरित सार्वजनिक स्थल र जनहितकारी प्रविधिको संयोजन नै दिगो स्मार्ट सहरीकरण हो ।',
    },
    rubric: [
      ['Contrasted vendor-driven gadget hype against footpath encroachment and accessibility barriers.', 'उपकरण प्रचार र फुटपाथ/अपाङ्गता अवरोधबीच सटिक तुलना गरिएको ।'],
      ['Prioritized Universal Design audits, pedestrian/pond reclamation, and problem-solving civic tech.', 'सार्वभौम पहुँच, हरित खुला स्थान र उपयोगी प्रविधि सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2193',
    subject: 'Digital Public Governance',
    marks: 5,
    sourceTitle: 'Digital Nepal Framework & Inclusive E-Governance Principles',
    sourcePath: GG_PDF,
    en: {
      title: 'Bridging the Digital Divide: Guaranteeing Analog Fallback Counters Alongside Mandatory E-Governance',
      question:
        'Mandatory online-only portals for driving licenses, NID pre-enrollment, passport appointments, and land records often lock out rural elderly, non-smartphone users, and visually impaired citizens—driving them straight to predatory cyber-cafe *Bichauliya*. How should e-governance stay inclusive?',
      introduction:
        'Digital transformation should widen administrative convenience—never construct an invisible electronic wall excluding Nepal’s offline third.',
      sections: [
        [
          '1. Exclusion Paradox of "Digital-Only" Mandates',
          'Abruptly shuttering walk-in forms before universal connectivity, Nepali/local-language screen-reader accessibility, and user-friendly UX turns Rs. 500 cyber-cafe middlemen into mandatory gatekeepers for rural families.',
        ],
        [
          '2. "Digital-First, Assisted-Always" Safeguards',
          'Maintain free assisted *Citizen Help-Desks* inside every Ward and DAO office where staff fill digital forms on behalf of walk-in citizens at zero extra cost; enforce WCAG screen-reader compliance and Nepali-Unicode simplicity across all government websites; and preserve legally valid offline/SMS queuing tracks in connectivity dead-zones.',
        ],
      ],
      conclusion:
        'Pairing fast digital portals with zero-fee assisted ward counters leaves neither tech-savvy youth nor rural elders behind.',
    },
    ne: {
      title: 'डिजिटल खाडल पुर्ने उपाय: अनिवार्य ई–गभर्नेन्ससँगै निःशुल्क सहायता डेस्क र अफलाइन विकल्प',
      question:
        'सवारी चालक अनुमतिपत्र, राहदानी र राष्ट्रिय परिचयपत्रमा अनिवार्य अनलाइन प्रणाली लागू हुँदा स्मार्टफोन नचलाउने ग्रामीण वृद्ध र दृष्टिविहीन नागरिक महँगो साइबर बिचौलियाको शरणमा पर्न बाध्य छन् । समावेशी ई–गभर्नेन्स कसरी सुनिश्चित गर्ने ?',
      introduction:
        'डिजिटल प्रशासनको उद्देश्य नागरिकको सुविधा बढाउनु हो, इन्टरनेट र प्रविधि पहुँच नभएका नागरिकका लागि अदृश्य तगारो खडा गर्नु होइन ।',
      sections: [
        [
          '१. "अनलाइन मात्र" नीतिको बहिष्करण विरोधाभास',
          'ग्रामीण इन्टरनेट, अपाङ्गमैत्री स्क्रिन–रिडर र सरल नेपाली इन्टरफेस बिना भौतिक फाराम बन्द गर्दा साइबर पसलका बिचौलियालाई अतिरिक्त शुल्क तिर्ने बाध्यता बढेको छ ।',
        ],
        [
          '२. "डिजिटल–पहिलो, सहयोग–सधैँ" सुरक्षा कवच',
          'प्रत्येक वडा र प्रशासन कार्यालयमा कर्मचारीले नै निःशुल्क अनलाइन फाराम भरिदिने "नागरिक सहायता डेस्क" अनिवार्य गर्ने, सबै सरकारी पोर्टल WCAG अपाङ्गमैत्री बनाउने र इन्टरनेट नचल्ने दुर्गममा SMS/काउन्टर टोकन कायम राखिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'छिटो डिजिटल पोर्टल र निःशुल्क वडा सहायता डेस्कको सहअस्तित्वले कोही नागरिक पछाडि नपर्ने समावेशी सुशासन दिलाउँछ ।',
    },
    rubric: [
      ['Exposed cyber-cafe gatekeeping caused by abrupt digital-only mandates and inaccessible UIs.', 'अनलाइन मात्र प्रणालीले साइबर बिचौलिया र बहिष्करण बढाएको औँल्याइएको ।'],
      ['Proposed zero-fee Ward assisted-digital desks, WCAG accessibility, and offline/SMS fallback.', 'निःशुल्क वडा सहायता डेस्क, WCAG मापदण्ड र अफलाइन विकल्प सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2194',
    subject: 'Anti-Corruption & Procurement Tech',
    marks: 5,
    sourceTitle: 'Public Procurement Act 2063 & Open Contracting Data Standard (OCDS)',
    sourcePath: PF_PDF,
    en: {
      title: 'Open Contracting Data Standard (OCDS) & Algorithmic Red-Flagging in Public Procurement',
      question:
        'While PPMO’s *Bolpatra* e-GP portal moved bidding online, bid-rigging—single bidders, last-minute tailormade specs, and split below-threshold direct purchases—still thrives. Explain how Open Contracting Data Standard (OCDS) and red-flag analytics detect cartelization.',
      introduction:
        'Scanned PDF tenders hide collusion patterns well; publishing machine-readable structured OCDS data turns journalists, CIAA, and citizens into real-time procurement auditors.',
      sections: [
        [
          '1. Collusion Blind Spots Inside PDF-Based E-Procurement',
          'Even online portals fail to expose recurring shell-firm consortia, artificial package splitting just under Rs. 20 lakh direct thresholds, or systematic 200% variation-order blowups when tender milestones sit trapped inside non-searchable scanned PDFs.',
        ],
        [
          '2. Deploying OCDS Machine-Readable Data & Automated Red Flags',
          'Upgrade PPMO *Bolpatra* across all 753 palikas to publish full lifecycle Open Contracting JSON data (planning, award, subcontracting, variation payments, beneficial owners); run automated red-flag algorithms alerting OAG and CIAA whenever single-bidder frequency exceeds 30%, bid prices cluster within 0.1% of cost estimates, or repeated sub-threshold splits occur.',
        ],
      ],
      conclusion:
        'Machine-readable OCDS openness paired with automated red-flag alerts makes tender cartels statistically unmistakable before funds leave Treasury.',
    },
    ne: {
      title: 'सार्वजनिक खरिदमा खुला ठेक्का डाटा मापदण्ड (OCDS) र एल्गोरिदमिक रेड–फ्ल्याग (Red-Flag) निगरानी',
      question:
        'PPMO को विद्युतीय खरिद (Bolpatra) पोर्टल हुँदाहुँदै पनि मिलेमतोमा एकल बोलपत्र, अनुकूल स्पेक र सीमाभन्दा मुनि टुक्र्याएर खरिद गर्ने क्रम रोकिएको छैन । खुला ठेक्का डाटा मापदण्ड (OCDS) र स्वचालित रेड–फ्ल्याग प्रणालीले यो मिलेमतो कसरी पत्ता लगाउँछ ?',
      introduction:
        'स्क्यान गरिएका PDF फाइलभित्र लुक्ने ठेक्का मिलेमतो मेसिनले पढ्न सक्ने खुला डाटाबेस र तथ्याङ्कीय सचेत सूचकमार्फत तुरुन्तै पर्दाफास गर्न सकिन्छ ।',
      sections: [
        [
          '१. PDF आधारित ई–खरिदका लुकेका छिद्रहरू',
          'कागजात अनलाइन राखिए पनि एउटै समूहका कम्पनी घुमाएर हालिने बोली, २० लाख सीमामुनि टुक्रे कोटेसन र ठेक्कापछिको भेरिएसन वृद्धि खोज्न हालको प्रणालीमा कठिन छ ।',
        ],
        [
          '२. पूर्ण OCDS खुला डाटा र स्वचालित रेड–फ्ल्याग इन्जिन',
          '७५३ वटै पालिका जोडी खरिदको योजना, लाभग्राही मालिक, मूल्याङ्कन र भुक्तानीसम्मको डाटा OCDS (JSON) ढाँचामा सार्वजनिक गर्ने; एकल बोलपत्र ३०% नाघेमा, लागत अनुमानको ०.१% भित्रै बारम्बार बिड परेमा वा टुक्रे खरिद दोहोरिएमा महालेखा र अख्तियारलाई स्वतः रेड–फ्ल्याग चेतावनी पठाउने प्रणाली जडान गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'पूर्ण चक्रको OCDS खुला डाटा र स्वचालित रेड–फ्ल्याग प्रविधिले ठेक्का कार्टेलिङलाई भुक्तानी हुनुअघि नै रोक्दछ ।',
    },
    rubric: [
      ['Diagnosed single-bidder, spec-tailoring, and split-quote loopholes hidden in scanned PDFs.', 'स्क्यान PDF भित्र लुक्ने एकल बिड र टुक्रे खरिद छिद्र पहिचान गरिएको ।'],
      ['Detailed OCDS beneficial-owner data plus automated algorithmic red-flag thresholds.', 'OCDS खुला डाटा, वास्तविक मालिक विवरण र स्वचालित रेड–फ्ल्याग सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2195',
    subject: 'Political–Administrative Ethics',
    marks: 5,
    sourceTitle: 'Good Governance Act 2064 & Ministerial Secretariat Reform',
    sourcePath: GG_PDF,
    en: {
      title: 'Merit Screening & Ethical Boundaries for Ministers’ Personal Secretariats (*Swakiya Sachivalaya*) and Advisors',
      question:
        'Unelected Personal Assistants (*PA*), party advisors, and ministerial kitchen cabinets routinely bypass Permanent Secretaries to issue transfer demands and interfere in procurement. Design accountability rules for Ministers’ Personal Secretariats.',
      introduction:
        'Elected ministers legitimately need small political liaison aides—yet unchecked partisan personal secretariats subvert administrative neutrality and become corruption conduits.',
      sections: [
        [
          '1. Parallel Shadow-Authority of *Swakiya Sachivalaya*',
          'Because ministerial personal appointees require zero statutory qualifications or asset disclosures, they frequently bully civil servants verbally, access confidential tender files, and broker transfers without leaving signed paper trails.',
        ],
        [
          '2. Enforcing Clear Firewall & Disclosure Standards',
          'Mandate minimum academic/ethical clearance and CIAA asset declaration for every tax-funded Advisor/PA; enact strict administrative firewalls barring PAs from issuing directives to line officials or touching tender/transfer files; and enforce the mandatory *Written Directive Rule* (Good Governance Act) for any policy communication.',
        ],
      ],
      conclusion:
        'Tight asset transparency and strict file-access firewalls keep political advisors focused on political liaison rather than illegal administration.',
    },
    ne: {
      title: 'मन्त्रीहरूको स्वकीय सचिवालय र सल्लाहकार नियुक्तिको योग्यता, पारदर्शिता र नैतिक सीमा',
      question:
        'निर्वाचित मन्त्रीका स्वकीय सचिव (PA) र राजनीतिक सल्लाहकारले सचिव तथा स्थायी कर्मचारीलाई छलेर सरुवा र ठेक्कामा दबाब दिने प्रवृत्ति प्रशासनिक विकृतिको प्रमुख स्रोत बनेको छ । स्वकीय सचिवालय व्यवस्थापनका स्पष्ट मापदण्ड प्रस्तुत गर्नुहोस् ।',
      introduction:
        'मन्त्रीलाई राजनीतिक समन्वयका लागि सानो सहयोगी टिम आवश्यक भए पनि अनियन्त्रित स्वकीय सचिवालय समानान्तर शक्तिकेन्द्र बन्नुहुँदैन ।',
      sections: [
        [
          '१. स्वकीय सचिवालयको समानान्तर हस्तक्षेप',
          'न्यूनतम योग्यता, सुरक्षा जाँच र सम्पत्ति विवरणबिना राखिने कतिपय सल्लाहकार र PA ले लिखित प्रमाण नछोडी मौखिक दबाबबाट सरुवा, नियुक्ति र गोप्य खरिद फाइलमा हस्तक्षेप गर्ने समस्या छ ।',
        ],
        [
          '२. स्पष्ट योग्यता, सम्पत्ति विवरण र फाइल–निषेध सीमा',
          'सरकारी कोषबाट तलब खाने सल्लाहकार/PA का लागि न्यूनतम योग्यता र अनिवार्य सम्पत्ति विवरण लागू गर्ने, खरिद वा सरुवा फाइलमा प्रवेश निषेध गर्ने तथा नीतिगत विषय मन्त्री स्वयंबाट लिखित रूपमा मात्र जाने स्पष्ट लक्ष्मणरेखा तोकिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सम्पत्ति पारदर्शिता र प्रशासनिक फाइलबाट स्पष्ट दूरीले स्वकीय सचिवालयलाई स्वच्छ राजनीतिक समन्वयमै सीमित राख्दछ ।',
    },
    rubric: [
      ['Exposed informal PA/advisor interference in transfers and tenders without paper trails.', 'PA र सल्लाहकारको मौखिक सरुवा–खरिद हस्तक्षेप औँल्याइएको ।'],
      ['Recommended merit floors, asset disclosures, and strict file/directive firewalls.', 'न्यूनतम योग्यता, सम्पत्ति विवरण र फाइल–पहुँच निषेध सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2196',
    subject: 'Service Delivery Decentralization',
    marks: 5,
    sourceTitle: 'Interoperable Service Hubs & Citizen Access Standards',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Decentralizing Passport, Driving License & Tax Counters to Municipal Service Hubs via Integrated Kiosks',
      question:
        'Mountain and Terai citizens still travel days and spend thousands on lodging in district headquarters or Kathmandu merely for passport renewals, smart driving licenses, or PAN certificates. Design a municipal *One-Stop Kiosk* decentralization model.',
      introduction:
        'Citizens should only visit their nearest municipal hub while government back-ends route digital clearances invisibly across federal and provincial servers.',
      sections: [
        [
          '1. Geographic & Financial Burden of Centralized Counters',
          'Maintaining segregated physical capture stations in District Headquarters (DAOs for passports, crowded DoTM offices for licenses, IRD for PAN) imposes regressive travel and lodging burdens exceeding Rs. 10,000 per routine application on rural villagers.',
        ],
        [
          '2. Integrated *Palika Nagrik Sewa Kendra* Architecture',
          'Establish shared multi-agency citizen kiosks at all 753 Municipal Centers using a single biometric station integrated via secure API with Department of Passports, DoTM, IRD, and NID: citizens submit biometrics once locally, receive digital/SMS tracking, and collect printed documents via postal/ward courier.',
        ],
      ],
      conclusion:
        'Letting data travel across APIs instead of forcing rural citizens onto buses transforms decentralization into real pocketbook savings.',
    },
    ne: {
      title: 'राहदानी, सवारी अनुमतिपत्र र कर सेवाको एकीकृत पालिका किओस्कमार्फत विकेन्द्रीकरण',
      question:
        'राहदानी नवीकरण, सवारी लाइसेन्स बायोमेट्रिक वा प्यान (PAN) का लागि ग्रामीण नागरिकले अझै हजारौँ खर्च गरी सदरमुकाम वा काठमाडौँ धाउनुपर्ने बाध्यता छ । एकीकृत "पालिका नागरिक सेवा केन्द्र" मोडल प्रस्तुत गर्नुहोस् ।',
      introduction:
        'डिजिटल युगमा कागजात र फाइल सर्भरमार्फत यात्रा गर्नुपर्दछ, न कि सामान्य सेवाका लागि नागरिक दिनभर बसमा घचेटिनुपर्दछ ।',
      sections: [
        [
          '१. केन्द्रीकृत काउन्टरको आर्थिक र समय लागत',
          'जिल्ला प्रशासन, यातायात र कर कार्यालय सदरमुकाम वा सहरमा मात्र थुप्रिँदा दुर्गम गाउँका नागरिकलाई एउटा सामान्य बायोमेट्रिक वा नवीकरणमै रु. ५–१५ हजार यातायात–बास खर्च लाग्ने गरेको छ ।',
        ],
        [
          '२. ७५३ पालिका केन्द्रमा बहु–सेवा किओस्क (API एकीकरण)',
          'सबै पालिका केन्द्रमा राहदानी विभाग, यातायात, आन्तरिक राजस्व र राष्ट्रिय परिचयपत्रसँग सुरक्षित API मार्फत जोडिएको एउटै बायोमेट्रिक "नागरिक सेवा केन्द्र" राखी एकपटकको बायोमेट्रिकबाट आवेदन लिने र तयार कागजात वडा हुलाकबाट वितरण गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'पालिकामै एकीकृत बायोमेट्रिक किओस्क र API अन्तरसञ्चालनशीलताले ग्रामीण नागरिकको ठुलो खर्च र सास्ती बचाउँछ ।',
    },
    rubric: [
      ['Quantified regressive travel/lodging costs of segregated HQ passport/DoTM/tax offices.', 'सदरमुकाम धाउँदा लाग्ने अनावश्यक यातायात र बास खर्च औँल्याइएको ।'],
      ['Designed a 753-palika multi-agency API kiosk with unified biometrics and ward delivery.', 'पालिका बायोमेट्रिक किओस्क र API एकीकरण सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2197',
    subject: 'Capacity Building Federalism',
    marks: 5,
    sourceTitle: 'Provincial Training Centers (PTCs) & NASC / LDTA Alignment',
    sourcePath: FED_PDF,
    en: {
      title: 'Strengthening Provincial Administrative Training Centers (PTCs) for Newly Elected Local Leaders & Clerks',
      question:
        'Thousands of freshly elected Ward Chairs, Judicial Committee members, and PPSC-recruited local staff enter office without prior grounding in procurement law, LMBIS budgeting, or mediation ethics. How should Provincial Training Centers (PTCs) close this capacity chasm?',
      introduction:
        'Devolving powers without continuous practical training guarantees high *Beruju* and hesitant local service delivery.',
      sections: [
        [
          '1. Under-Resourced & Hotel-Workshop Training Culture',
          'Many Provincial Training Centers (*Pradesh Prashasanik Prashikshan Pratisthan*) suffer faculty shortages, depend on generic lecture slides disconnected from rural palika software (*SuTRA*), and spend funds on passive 2-day hotel seminars.',
        ],
        [
          '2. Practice-Simulated Curriculum & Peer-Mentoring Hubs',
          'Partner PTCs formally with NASC to run mandatory 30-day hands-on *SuTRA/e-GP* lab simulations for new clerks and interactive mock-mediation clinics for Deputy Mayors; certify Master Trainers from high-performing CAOs, and track 6-month post-training *Beruju* reduction scores.',
        ],
      ],
      conclusion:
        'Hands-on software labs and peer-mentoring turn PTCs into engines of competent grassroots governance.',
    },
    ne: {
      title: 'नवनिर्वाचित स्थानीय जनप्रतिनिधि र कर्मचारीको क्षमता विकासमा प्रदेश प्रशिक्षण प्रतिष्ठान (PTC) को सुदृढीकरण',
      question:
        'खरिद ऐन, SuTRA बजेट प्रणाली र न्यायिक समिति कार्यविधिको आधारभूत ज्ञानबिनै हजारौँ वडाध्यक्ष, उपप्रमुख र प्रदेश लोक सेवाबाट छानिएका कर्मचारी काममा खटिन्छन् । प्रदेश प्रशिक्षण प्रतिष्ठानहरू (PTC) लाई प्रभावकारी बनाउने सुधार उपाय लेख्नुहोस् ।',
      introduction:
        'संवैधानिक अधिकार तल पुर्‍याएसँगै व्यावहारिक प्राविधिक प्रशिक्षण नदिए स्थानीय तहमा बेरुजु र कार्यगत अन्योल बढ्नु स्वाभाविक हुन्छ ।',
      sections: [
        [
          '१. निष्क्रिय होटल–सेमिनार र स्रोतसाधन अभाव',
          'धेरै प्रदेश प्रशिक्षण प्रतिष्ठानमा स्थायी विज्ञ प्रशिक्षक अभाव हुनु, SuTRA वा ई–खरिद सफ्टवेयरको प्रयोगात्मक ल्याब नहुनु र केवल २ दिने सैद्धान्तिक स्लाइड गोष्ठीमा बजेट सकिनु मुख्य समस्या हुन् ।',
        ],
        [
          '२. प्रयोगात्मक प्रयोगशाला तालिम र मेन्टरिङ सुधार',
          'NASC सँगको प्राविधिक सहकार्यमा SuTRA/Bolpatra प्रयोगात्मक ल्याब अभ्यास र न्यायिक समितिलाई नमुना इजलास प्रशिक्षण अनिवार्य गर्ने, सफल पूर्व–CAO हरूलाई मेन्टर प्रशिक्षक बनाउने तथा तालिमको ६ महिनापछिको बेरुजु घट्दो प्रभाव मापन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सफ्टवेयर प्रयोगशाला अभ्यास र अनुभवी मेन्टरिङले प्रदेश प्रशिक्षण प्रतिष्ठानलाई स्थानीय क्षमता निर्माणको मेरुदण्ड बनाउँछ ।',
    },
    rubric: [
      ['Critiqued passive hotel seminars lacking SuTRA/e-GP labs and practical mediation clinics.', 'सैद्धान्तिक गोष्ठी र SuTRA/खरिद अभ्यास अभाव औँल्याइएको ।'],
      ['Proposed NASC-linked hands-on labs, mock hearings, CAO mentors, and post-training Beruju audits.', 'प्रयोगात्मक ल्याब, नमुना इजलास र मेन्टरिङ सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2198',
    subject: 'Knowledge-Driven Governance',
    marks: 5,
    sourceTitle: 'Policy Research Institute (PRI) & Evidence Ecosystem',
    sourcePath: GG_PDF,
    en: {
      title: 'Role of Policy Think Tanks, Universities & Independent Evidence Brokers in Lawmaking',
      question:
        'Draft laws and economic strategies in Nepal are often rushed through internal committees or copied verbatim from donor drafts without domestic empirical research. How can the Policy Research Institute (PRI) and universities institutionalize policy evidence?',
      introduction:
        'Durable legislation requires deep domestic socioeconomic research rather than hastily translated foreign templates.',
      sections: [
        [
          '1. Disconnect Between Academia & Singha Durbar',
          'Universities (TU/KU/PU) hold hundreds of unutilized agricultural, economic, and legal theses while ministries hire high-cost ad-hoc consultants or lean on unverified donor pitches—leaving the statutory *Policy Research Institute (PRI)* under-integrated into actual Cabinet bill vetting.',
        ],
        [
          '2. Institutionalizing Evidence Clearinghouses & Research Fellowships',
          'Require ministerial legislative proposals to attach independent PRI or consortium-university research briefs; fund competitive policy-fellowship sabbaticals placing academic economists/engineers inside ministries for 1 year; and open anonymized administrative micro-data (customs, school, health) to peer-reviewed Nepali scholars.',
        ],
      ],
      conclusion:
        'Opening government micro-data and embedding PRI-university fellowships bridge Nepal’s tragic ivory-tower versus bureaucracy divide.',
    },
    ne: {
      title: 'कानुन तथा नीति निर्माणमा नीति अनुसन्धान प्रतिष्ठान (PRI), विश्वविद्यालय र स्वतन्त्र थिङ्क–ट्याङ्कको भूमिका',
      question:
        'नेपालमा कतिपय विधेयक र आर्थिक नीति आन्तरिक शोधबिनै दाताको मस्यौदा वा विदेशी नक्कलका आधारमा हतारमा ल्याइन्छन् । नीति अनुसन्धान प्रतिष्ठान (PRI) र विश्वविद्यालयलाई नीति निर्माणसँग संस्थागत रूपमा कसरी जोड्ने ?',
      introduction:
        'नेपाली समाज र भूगोलसुहाउँदो दिगो कानुन बनाउन प्राज्ञिक शोध र प्रशासनिक अनुभवबीचको सेतु बलियो हुनैपर्दछ ।',
      sections: [
        [
          '१. विश्वविद्यालय र सिंहदरबारबीचको संवादहीनता',
          'विश्वविद्यालयका सैकडौँ शोधग्रन्थ दराजमा थन्किने तर मन्त्रालयले महँगा अस्थायी परामर्शदाता वा दाताका मस्यौदामा भर पर्ने तथा PRI को अध्ययन विधेयक निर्माणको अनिवार्य चरण बन्न नसकेको अवस्था छ ।',
        ],
        [
          '२. खुला तथ्याङ्क पहुँच र प्राज्ञिक नीति फेलोसिप',
          'मन्त्रालयका महत्त्वपूर्ण विधेयकमा PRI वा विश्वविद्यालय कन्सोर्टियमको स्वतन्त्र शोध सारांश संलग्न गर्नुपर्ने नियम बनाउने, प्राध्यापकलाई १ वर्षे नीति फेलोका रूपमा मन्त्रालयमा जोड्ने तथा भन्सार, स्वास्थ्य र शिक्षाका अनाम सूक्ष्म तथ्याङ्क शोधकर्ताका लागि खुला गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'खुला प्रशासनिक तथ्याङ्क र PRI–विश्वविद्यालय फेलोसिपले नीति निर्माणलाई अनुमानबाट प्रमाण–आधारित बनाउँछ ।',
    },
    rubric: [
      ['Identified donor-template reliance and isolation of universities/PRI from bill drafting.', 'दाता–निर्भरता र विश्वविद्यालय–मन्त्रालय विच्छेद औँल्याइएको ।'],
      ['Proposed mandatory PRI/academic briefs on bills, fellowships, and open micro-data access.', 'विधेयकमा शोध सारांश, नीति फेलोसिप र खुला तथ्याङ्क सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2199',
    subject: 'Administrative Ethics',
    marks: 5,
    sourceTitle: 'Civil Service Act 2049, Good Governance Act & Moral Courage',
    sourcePath: CS_PDF,
    en: {
      title: 'Ethics of Bureaucratic Dissent vs Rule Obedience: Speaking Truth to Power on Unlawful Verbal Orders',
      question:
        'How should an upright Section Officer respond when a Minister or Mayor verbally orders releasing an illegal payment or bypassing tender law? Analyze the ethical tension between administrative hierarchy and constitutional conscience.',
      introduction:
        'Blind "following orders" (*Eichmann syndrome*) destroys public integrity; true civil service loyalty belongs to the Constitution and statute—never transient officeholders’ unlawful whims.',
      sections: [
        [
          '1. Moral & Legal Duty Beyond Blind Obedience',
          'Under Civil Service Act conduct rules and Financial Procedures Act 2076, unlawful orders confer zero legal immunity—an officer signing illegal payments faces personal *Beruju* and CIAA criminal liability long after the Minister leaves office.',
        ],
        [
          '2. Constructive Dissent Protocol (*Note of Dissent / Tippani*)',
          'Politely record objective legal bars in a factual, respectful written *Tippani* citing exact statutory clauses; request written formal endorsement (*Good Governance Act Sec. 18/21*) if a superior insists within grey discretion, while firmly refusing manifestly illegal acts and reporting persistent coercion via confidential Vigilance/PSC channels.',
        ],
      ],
      conclusion:
        'Respectful, statutory-grounded written *Tippani* dissent preserves both administrative civility and personal legal integrity.',
    },
    ne: {
      title: 'प्रशासनिक नैतिकता: आज्ञापालन बनाम गैरकानुनी मौखिक आदेशमा विधिको पक्षमा असहमति (Speaking Truth to Power)',
      question:
        'कुनै मन्त्री वा मेयरले खरिद नियम छलेर वा गैरकानुनी भुक्तानी दिन मौखिक दबाब दिएमा इमानदार शाखा अधिकृतले के गर्नुपर्दछ ? प्रशासनिक पदसोपान र संवैधानिक नैतिकताबीचको द्वन्द्व विश्लेषण गर्नुहोस् ।',
      introduction:
        'निजामती कर्मचारीको निष्ठा क्षणिक सत्ताधारीको अवैध इच्छाप्रति होइन, संविधान र प्रचलित कानुनप्रति समर्पित हुनुपर्दछ ।',
      sections: [
        [
          '१. अन्धो आज्ञापालनको कानुनी र नैतिक सीमा',
          'आर्थिक कार्यविधि तथा वित्तीय उत्तरदायित्व ऐन २०७६ अनुसार हाकिमको मौखिक आदेशले गलत हस्ताक्षर गर्ने कर्मचारीलाई बेरुजु वा अख्तियारको फौजदारी मुद्दाबाट बचाउँदैन ।',
        ],
        [
          '२. मर्यादित लिखित टिप्पणी र असहमति कार्यविधि',
          'दबाब आएमा स्पष्ट कानुनी दफा उद्धृत गर्दै शिष्ट र तथ्यपूर्ण लिखित टिप्पणी उठाई असहमति अभिलेखबद्ध गर्ने; विवेकाधीन विषयमा माथिल्लो लिखित आदेश माग्ने तर स्पष्ट गैरकानुनी काम ठाडै अस्वीकार गरी आवश्यक परे सतर्कता केन्द्रमा गोप्य सूचना दिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'कानुनी दफासहितको शालीन लिखित टिप्पणीले प्रशासनिक अनुशासन र व्यक्तिगत नैतिक इमानदारी दुवैको रक्षा गर्दछ ।',
    },
    rubric: [
      ['Clarified that verbal superior orders provide zero immunity against Beruju or CIAA prosecution.', 'मौखिक आदेशले बेरुजु वा अख्तियारबाट नबचाउने स्पष्ट पारिएको ।'],
      ['Detailed polite statutory-cited written Tippani dissent and refusal of manifestly illegal acts.', 'दफासहितको लिखित टिप्पणी असहमति र गैरकानुनी कार्य अस्वीकार सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2200',
    subject: 'Behavioral Public Administration',
    marks: 5,
    sourceTitle: 'Behavioral Insights ("Nudge" Theory) & Citizen Compliance',
    sourcePath: GG_PDF,
    en: {
      title: 'Behavioral Public Policy ("Nudge" Units) for Tax Compliance, Waste Segregation & Road Safety',
      question:
        'Traditional Nepalese rules rely heavily on ignored threats of fines. Explain how Behavioral Economics ("Nudge" theory) improves municipal tax payment, waste segregation, and helmet compliance at low fiscal cost.',
      introduction:
        'Subtle changes in choice architecture, social-norm framing, and timely defaults often outperform aggressive policing while respecting citizen freedom.',
      sections: [
        [
          '1. Limits of Punitive Fine-Only Enforcement',
          'Heavy paper fines without adequate enforcement officers breed selective bribery and citizen defiance—whether over overdue property taxes or mixed household garbage.',
        ],
        [
          '2. Designing Low-Cost Behavioral Nudges in Nepal',
          'Print peer-norm comparisons on tax notices ("9 out of 10 neighbors in Ward 4 already paid online"); pre-enroll small traders in instant QR reminders 5 days pre-deadline (*timely salience*); color-code two municipal collection trucks/music jingles for wet vs dry waste (*friction reduction*); and add humorous local-idiom highway signage ahead of sharp hill bends.',
        ],
      ],
      conclusion:
        'Evidence-tested behavioral nudges complement statutory rules by making the lawful citizen choice effortless and socially proud.',
    },
    ne: {
      title: 'व्यवहारिक सार्वजनिक नीति (Nudge Theory): कर अनुपालन, फोहोर वर्गीकरण र सडक सुरक्षामा प्रयोग',
      question:
        'नेपालमा कडा जरिवाना र निषेधका सूचना मात्र टाँस्दा पनि कर तिर्न ढिलाइ र जथाभाबी फोहोर फाल्ने बानी हट्दैन । कम लागतमा नागरिक व्यवहार बदल्ने "नज सिद्धान्त" (Nudge Theory) को व्यावहारिक उपयोगिता लेख्नुहोस् ।',
      introduction:
        'बाध्यकारी दण्डमात्रै होइन, विकल्पको सहज बनावट, सामाजिक मान्यताको सन्देश र समयमै दिइने स्मरणले नागरिक व्यवहारमा आश्चर्यजनक सुधार ल्याउँछ ।',
      sections: [
        [
          '१. दण्ड–केन्द्रित नियमको सीमितता',
          'अनुगमन जनशक्ति कम भएको अवस्थामा केवल भारी जरिवानाको डरले अनुपालनभन्दा छल्ने वा मिलापत्र गर्ने प्रवृत्ति बढाउँछ ।',
        ],
        [
          '२. नेपालसुहाउँदा कम लागती "नज" उपायहरू',
          'कर पत्रमा "तपाईँको टोलका ९०% छिमेकीले अनलाइन कर तिरिसके" भन्ने सामाजिक तुलना लेख्ने, म्यादको ५ दिनअघि सरल QR भुक्तानी SMS पठाउने, कुहिने/नकुहिने फोहोरका लागि फरक रङ र धुन भएका गाडी तोक्ने तथा पहाडी घुम्तीमा सचेत सन्देश राख्ने गर्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'साना व्यवहारिक सहजीकरण (Nudges) ले कानुन पालनालाई झन्झट होइन, सहज र गौरवपूर्ण नागरिक बानीमा रूपान्तरण गर्दछ ।',
    },
    rubric: [
      ['Explained why heavy fines alone underperform with weak street inspection.', 'कमजोर अनुगमनमा दण्डमात्रै पर्याप्त नहुने औँल्याइएको ।'],
      ['Proposed concrete peer-norm tax notices, QR reminders, color-coded waste trucks, and defaults.', 'सामाजिक तुलना सन्देश, QR रिमाइन्डर र रङ–कोडेड फोहोर गाडी सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2201',
    subject: 'Local Civil Service Integrity',
    marks: 5,
    sourceTitle: 'Local Government Operation Act 2074 (Sec. 83–87) & Staffing Discipline',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Curbing Ad-Hoc Political Contract (*Karar*) Hiring in Municipalities & Development Boards',
      question:
        'Despite LGOA Section 83 restricting local administrative positions to permanent PSC/PPSC-recommended cadres, numerous mayors and rural chairs pack offices with unqualified political party workers on open-ended *Karar* contracts. Propose durable controls.',
      introduction:
        'Backdoor *Karar* recruitment turns local development treasuries into bloated partisan payrolls while sabotaging impartial service delivery.',
      sections: [
        [
          '1. Fiscal & Merit Damage of Unregulated *Karar* Patronage',
          'Repeatedly renewing election campaigners as municipal "office helpers, drivers, or project coordinators" consumes up to 40% of discretionary ward budgets, sparks fierce layoffs whenever parties change every 5 years, and blocks transparent PPSC merit entry.',
        ],
        [
          '2. Hard O&M Payroll Caps & PPSC Roster Rules',
          'Enforce OAG automatic audit disallowance (*Asul Upar Beruju*) on salaries paid to non-O&M-approved permanent administrative posts; restrict genuine project-specific technical *Karar* strictly to open competitive selection off PPSC waitlists with hard expiry tied to project closure; and lock recurrent admin-to-total spending ceilings via NNRFC grant conditionality.',
        ],
      ],
      conclusion:
        'Tying Treasury grants to O&M-verified staffing and PPSC waitlist hiring shuts down municipal *Karar* patronage permanently.',
    },
    ne: {
      title: 'पालिका र विकास समितिमा हुने जथाभाबी राजनीतिक करार (Karar) भर्ती नियन्त्रण',
      question:
        'स्थानीय सरकार सञ्चालन ऐन दफा ८३ ले स्थायी प्रशासनिक दरबन्दी लोक सेवाबाट मात्र पदपूर्ति गर्ने भने पनि थुप्रै पालिका र विकास समितिमा कार्यकर्तालाई करारमा भर्ना गरी तलब खुवाउने विकृति छ । यसको कडा नियन्त्रण उपाय लेख्नुहोस् ।',
      introduction:
        'पछाडिको ढोकाबाट हुने राजनीतिक करार भर्तीले विकास बजेट तलबमा सिध्याउँछ र योग्य युवाको निष्पक्ष प्रतिस्पर्धा अधिकार खोस्दछ ।',
      sections: [
        [
          '१. अनियन्त्रित करार भर्तीको वित्तीय र प्रशासनिक क्षति',
          'निर्वाचनका कार्यकर्तालाई सहयोगी वा संयोजकका नाममा राख्दा पालिकाको आन्तरिक स्रोत तलबमै सकिने, सत्ता फेरिँदा पुराना हटाएर विवाद चल्ने र प्रदेश लोक सेवाको निष्पक्ष प्रणाली कमजोर हुने समस्या छ ।',
        ],
        [
          '२. कडा O&M सीमा र लोक सेवा वैकल्पिक सूची नियम',
          'O&M स्वीकृत दरबन्दीबाहिर राखिएका प्रशासनिक करार तलबलाई महालेखाबाट सिधै असुलउपर बेरुजु मान्ने, अत्यावश्यक प्राविधिक करारसमेत प्रदेश लोक सेवाको वैकल्पिक/खुला प्रतिस्पर्धाबाट मात्र निश्चित अवधिका लागि लिने तथा अनुदानमा प्रशासनिक खर्च सीमा बाँधिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'अस्वीकृत करार तलबमा असुलउपर बेरुजु र लोक सेवा वैकल्पिक सूचीबाट मात्र छनोट गर्ने नियमले करार विकृति रोक्दछ ।',
    },
    rubric: [
      ['Linked backdoor Karar patronage to bloated municipal payrolls and PPSC merit erosion.', 'करार भर्तीले विकास बजेट सिध्याएको र योग्यता प्रणाली मिचिएको औँल्याइएको ।'],
      ['Proposed OAG Asul-Upar disallowance, PPSC waitlist hiring, and grant admin caps.', 'असुलउपर बेरुजु, लोक सेवा सूची र अनुदान सर्त सीमा सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2202',
    subject: 'Civil Service Reform & Pensions',
    marks: 5,
    sourceTitle: 'Civil Service Act 2049 & Pension Fund Sustainability',
    sourcePath: CS_PDF,
    en: {
      title: 'Civil Service Retirement Age Debate (58 vs 60 Years), Pension Sustainability & Knowledge Retention',
      question:
        'With Nepali life expectancy exceeding 71 years and non-contributory pension outlays crowding out capital spending, evaluate the proposed shift in Civil Service mandatory retirement age from 58 to 60 years alongside contributory pension reform.',
      introduction:
        'Retiring experienced technical and administrative specialists at 58 while taxpayers fund rising pension bills wastes peak human capital.',
      sections: [
        [
          '1. Weighing Arguments Around Raising Retirement From 58 to 60',
          'Supporting 60 years aligns civil servants with judiciary/university tiers, retains high-value policy maturity, and delays 2 years of pension payouts easing acute Treasury stress; critics warn it slows youth intake and could prolong sluggish incumbents if promotional freezes aren’t managed via phased 58→59→60 transition.',
        ],
        [
          '2. Pairing Age Reform With Contributory Pension & Performance Exit',
          'Adopt a phased 6-month-per-year glide path from 58 to 60 avoiding recruitment droughts; fully operationalize the post-2075 *Contributory Pension Fund (Nivrittibharan Kosh)* for all tiers; and introduce rigorous 55-year fitness/performance reviews allowing early golden-handshake exit for chronic underperformers.',
        ],
      ],
      conclusion:
        'Phased elevation to 60 combined with contributory pension investments balances youth entry, fiscal relief, and institutional memory.',
    },
    ne: {
      title: 'निजामती सेवा अवकाश उमेर बहस (५८ बनाम ६० वर्ष), पेन्सन दिगोपन र संस्थागत ज्ञान संरक्षण',
      question:
        'नेपालीको औसत आयु ७१ वर्ष नाघ्दै जाँदा र पेन्सन खर्चले पुँजीगत बजेट च्याप्दै जाँदा निजामती अवकाश उमेर ५८ बाट ६० वर्ष पुर्‍याउने प्रस्ताव र योगदानमूलक पेन्सन सुधारको सन्तुलित मूल्याङ्कन गर्नुहोस् ।',
      introduction:
        'अनुभवी विज्ञलाई ५८ वर्षमै घर पठाएर अर्कोतर्फ बढ्दो पेन्सन भार राज्यले धान्न नसक्ने स्थिति सिर्जना भएको छ ।',
      sections: [
        [
          '१. ६० वर्ष उमेरको पक्ष र युवा प्रवेश चिन्ता',
          '६० वर्ष पुर्‍याउँदा न्याय–विश्वविद्यालयसँग एकरूपता आउने, परिपक्व विज्ञता जोगिने र २ वर्ष पेन्सन दायित्व घट्ने फाइदा छ; यद्यपि एकैचोटि लागू गर्दा २ वर्ष लोक सेवा विज्ञापन रोकिने र युवा वृत्ति अवरुद्ध हुने चिन्ता रहन्छ ।',
        ],
        [
          '२. चरणबद्ध संक्रमण र योगदानमूलक पेन्सन सुदृढीकरण',
          'युवा प्रवेश नरोक्न ५८ बाट ५९ हुँदै ६० वर्ष पुग्ने चरणबद्ध समय–तालिका अपनाउने, २०७५ पछिको योगदानमूलक निवृत्तिभरण कोषलाई प्रतिफलमुखी लगानीमा जोड्ने र ५५ वर्षपछि कार्यदक्षता कमजोर भएकालाई स्वैच्छिक अवकाश (Golden Handshake) विकल्प दिइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'चरणबद्ध ६० वर्षे संक्रमण र योगदानमूलक पेन्सन कोषको सुदृढीकरणले राज्यकोष, युवा अवसर र प्रशासनिक अनुभव तीनै जोगाउँछ ।',
    },
    rubric: [
      ['Balanced pension savings and expertise retention against temporary youth recruitment pauses.', 'पेन्सन बचत–अनुभव संरक्षण र युवा भर्ती अवरोध जोखिम तौलिएको ।'],
      ['Recommended phased 58-59-60 rollout, contributory pension investment, and performance exits.', 'चरणबद्ध ५८–५९–६० तालिका र योगदानमूलक पेन्सन सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2203',
    subject: 'Administrative Integrity',
    marks: 5,
    sourceTitle: 'Foreign Visit Management Directives & Fiscal Austerity Standards',
    sourcePath: PF_PDF,
    en: {
      title: 'Administrative Transparency in Foreign Scholarship Nominations & Official Foreign Junkets (*Bidesh Bhraman*)',
      question:
        'Donor-funded study tours (*Bidesh Bhraman*) and bilateral training slots routinely go to senior ministry favorites and ministers’ circles rather than frontline implementers, eroding merit morale. Design fair allocation rules.',
      introduction:
        'Taxpayer- and donor-sponsored foreign exposure is an institutional capability tool—not a perquisite reserved for well-connected Singha Durbar insiders.',
      sections: [
        [
          '1. Junket Patronage & Mismatched Nominations',
          'Inspectors or secretaries weeks from retirement frequently join technical hydropower or forestry workshops abroad while junior field engineers doing actual work stay home—and bloated delegations drain Treasury DSA allowances.',
        ],
        [
          '2. Merit-Scored Public Rosters & Mandatory Knowledge Transfer',
          'Require publishing every foreign seminar/scholarship invitation openly on ministry portals 15 days ahead with objective selection scoring favoring directly relevant frontline staff under 53 years old; cap delegations strictly to essential domain participants; and mandate a public written reform-action memo and peer seminar within 14 days of return.',
        ],
      ],
      conclusion:
        'Transparent nomination portals and mandatory post-return application convert foreign junkets into genuine public capability.',
    },
    ne: {
      title: 'विदेश भ्रमण (Bidesh Bhraman) र वैदेशिक छात्रवृत्ति मनोनयनमा पारदर्शिता र औचित्य सुधार',
      question:
        'दाता र राज्यकोषबाट हुने वैदेशिक तालिम र अध्ययन भ्रमण काम गर्ने प्राविधिक र अग्रपङ्क्तिका कर्मचारीभन्दा सिंहदरबारनिकट र अवकाशको मुखमा पुगेका पदाधिकारीले पाउने विकृति रोक्न पारदर्शी मापदण्ड लेख्नुहोस् ।',
      introduction:
        'विदेश अध्ययन र भ्रमण प्रशासनिक दक्षता भित्र्याउने माध्यम हो, पहुँचवाला कर्मचारीलाई दिइने निजी पुरस्कार होइन ।',
      sections: [
        [
          '१. असम्बन्धित मनोनयन र भत्ता मोह विकृति',
          'अवकाश हुन लागेका अधिकारी प्राविधिक तालिममा जाने, अनावश्यक जम्बो टोली बनाएर दैनिक भ्रमण भत्ता (DSA) खर्च गर्ने र फर्केपछि सिकेको सिप कार्यालयमा लागू नगर्ने समस्या छ ।',
        ],
        [
          '२. खुला पोर्टल मनोनयन र सिकेको ज्ञान हस्तान्तरण नियम',
          'सबै वैदेशिक तालिम/छात्रवृत्ति सूचना १५ दिनअघि नै आन्तरिक पोर्टलमा सार्वजनिक गरी कार्यक्षेत्र र उमेर (५३ वर्षमुनि प्राथमिकता) आधारित वस्तुगत अङ्कभारबाट छनोट गर्ने, अनावश्यक प्रतिनिधि कटौती गर्ने र फर्केको १४ दिनभित्र लिखित सुधार प्रतिवेदन तथा सहकर्मी प्रस्तुति अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'खुला प्रतिस्पर्धी मनोनयन र फर्किएपछिको अनिवार्य ज्ञान हस्तान्तरणले विदेश भ्रमणलाई औचित्यपूर्ण र नतिजामुखी बनाउँछ ।',
    },
    rubric: [
      ['Critiqued insider favoritism, near-retirement nominations, and bloated DSA junkets.', 'पहुँचवाद, अवकाशमुखी छनोट र जम्बो टोली DSA खर्च औँल्याइएको ।'],
      ['Proposed 15-day open portal scoring, direct-role criteria, and 14-day return reform memos.', 'खुला पोर्टल छनोट, कार्यक्षेत्र मेल र १४ दिने सुधार प्रतिवेदन सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2204',
    subject: 'Local Executive Leadership',
    marks: 5,
    sourceTitle: 'Local Government Operation Act 2074 & Coalition Executive Dynamics',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Conflict Management & Win-Win Negotiation Inside Multi-Party Local Municipal Executives',
      question:
        'When a Municipal Mayor belongs to one party while the Deputy Mayor and majority Ward Chairs belong to rival parties, budgets stall past Ashadh 10 deadlines and ward funds freeze. How should a neutral CAO mediate win-win consensus?',
      introduction:
        'Divided local executives mirror coalition reality across dozens of Nepalese palikas—demanding calm procedural neutrality rather than partisan brinkmanship.',
      sections: [
        [
          '1. Causes of Divided Municipal Executive Paralyzation',
          'Since LGOA grants no formal "no-confidence" removal of an elected Mayor, majority opposition Ward Chairs boycott executive meetings or reject Assembly budgets unless ward-level ceiling splits (*Bhagbanda*) meet demands.',
        ],
        [
          '2. Interest-Based Mediation & Formula-Driven Resource Rules',
          'The CAO must maintain visible non-partisan equidistance: anchor ward allocations to pre-agreed objective formulas (population + poverty + area + revenue collected) rather than secret discretion; convene pre-Assembly all-party *Resource Estimation Committee* retreats focusing on shared citizen needs (drinking water, schools); and strictly enforce statutory Ashadh 10 budget timelines tied to NNRFC performance scores.',
        ],
      ],
      conclusion:
        'Formula-based ward ceilings and calm non-partisan CAO facilitation transform partisan gridlock into functional local delivery.',
    },
    ne: {
      title: 'बहुदलीय स्थानीय कार्यपालिकाभित्रको द्वन्द्व व्यवस्थापन र सहमति निर्माणमा प्रमुख प्रशासकीय अधिकृतको भूमिका',
      question:
        'नगरप्रमुख एक दलको र उपप्रमुखसहित बहुमत वडाध्यक्ष अर्को दलको हुँदा असार १० को बजेट अड्किने र कार्यपालिका बैठक बहिष्कार हुने समस्या धेरै पालिकामा छ । तटस्थ प्रमुख प्रशासकीय अधिकृत (CAO) ले सहमतिको सेतु कसरी निर्माण गर्नुपर्दछ ?',
      introduction:
        'स्थानीय तहमा अविश्वास प्रस्ताव नहुने र बहुमतीय कार्यपालिका रहने संवैधानिक बनोटमा संवाद र सूत्रबद्ध बजेट नै निकासको आधार हो ।',
      sections: [
        [
          '१. विभाजित कार्यपालिकामा गतिरोधका कारण',
          'वडास्तरीय बजेट बाँडफाँटमा असमानता महसुस हुँदा बहुमत वडाध्यक्षले बैठक बहिष्कार गर्ने र नगर सभा नै अवरुद्ध पार्ने अवस्था सिर्जना हुन्छ ।',
        ],
        [
          '२. तटस्थ मध्यस्थता र सूत्र–आधारित वडा सिलिङ',
          'CAO ले कुनै पक्ष नलिई जनसङ्ख्या, क्षेत्रफल, गरिबी र राजस्व सङ्कलनमा आधारित वस्तुगत सूत्रबाट वडा बजेट सिलिङ तोक्ने प्रस्ताव राख्ने, असार १० अघि नै स्रोत अनुमान तथा बजेट सीमा समितिमा साझा जनसरोकार (खानेपानी, विद्यालय) मा सहजीकरण गरी कार्यसम्पादन अनुदान गुम्ने जोखिमबारे सबैलाई सचेत गराउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'तटस्थ प्रशासनिक सहजीकरण र सूत्रबद्ध बजेट वितरणले बहुदलीय स्थानीय कार्यपालिकाको द्वन्द्वलाई सहकार्यमा बदल्दछ ।',
    },
    rubric: [
      ['Identified divided Mayor-vs-Ward-majority deadlock risking Ashadh 10 budget failure.', 'मेयर–वडाध्यक्ष बहुमत द्वन्द्व र असार १० बजेट अवरोध पहिचान गरिएको ।'],
      ['Advised objective ward formulas, all-party pre-budget retreats, and non-partisan CAO posture.', 'वस्तुगत वडा सूत्र, साझा प्राथमिकता र तटस्थ CAO भूमिका सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2205',
    subject: 'Administrative Innovation',
    marks: 10,
    sourceTitle: 'OECD Public Sector Innovation & Regulatory Sandbox Models',
    sourcePath: GG_PDF,
    en: {
      title: 'Institutionalizing Public Sector Innovation Labs & Safe-to-Fail Regulatory Sandboxes',
      question:
        'Fear of audit *Beruju* and rigid financial rules stifle creative administrative problem-solving across Nepal’s ministries and palikas. Design *Public Sector Innovation Labs* and *Regulatory Sandboxes* that allow safe-to-fail digital and service experiments.',
      introduction:
        'Without protected spaces to test new civic tools safely, risk-averse bureaucrats rationally repeat obsolete 1970s paper routines forever.',
      sections: [
        [
          '1. Why Bureaucracy Punishes Experimentation Today',
          'Under punitive audit interpretations, a clerk buying standardized paper never gets questioned, whereas an officer piloting AI crop alerts or mobile telemedicine risks *Asul Upar* queries if a prototype fails—driving talent toward safe stagnation.',
        ],
        [
          '2. Building Safe-to-Fail Innovation Labs & NRB/Tech Sandboxes',
          'Create an OPMCM-backed **Nepal GovLab** funding small Rs. 10–30 lakh agile civic sprints co-built with local universities and startups under pre-approved *Safe-to-Fail Experiment Charters* (requiring transparent failure learnings rather than guaranteed zero loss); expand NRB/NTA *Regulatory Sandboxes* allowing fintech, drone-medicine, and civic-tech pilots to operate safely for 12 months under close monitoring before writing permanent laws.',
        ],
      ],
      conclusion:
        'Statutory safe-to-fail innovation sandboxes shift Nepal’s public administration from defensive compliance to citizen-centered problem solving.',
    },
    ne: {
      title: 'सार्वजनिक क्षेत्र नवप्रवर्तन प्रयोगशाला (GovLab) र सुरक्षित नियामकीय स्यान्डबक्स (Regulatory Sandbox)',
      question:
        'बेरुजु र अख्तियारको डरले नेपालको प्रशासनमा नयाँ प्रविधि वा सेवा प्रयोग गर्ने साहस हराएको छ । असफल भए पनि सिक्न पाइने "सार्वजनिक नवप्रवर्तन प्रयोगशाला" र "नियामकीय स्यान्डबक्स" को संस्थागत ढाँचा प्रस्ताव गर्नुहोस् ।',
      introduction:
        'परीक्षण र सिकाइका लागि सुरक्षित कानुनी स्थान नहुँदासम्म कर्मचारीतन्त्र पुरानै ढर्रामा अल्झिरहन्छ र आधुनिक सेवा जन्मिन सक्दैन ।',
      sections: [
        [
          '१. नवप्रवर्तनमाथि प्रशासनिक दण्ड–भयको अवरोध',
          'परम्परागत कागजी खरिदमा कोही नडराउने तर टेलिमेडिसिन, एआई कृषि अलर्ट वा नयाँ डिजिटल नमुना असफल भएमा बेरुजु ठहरिने डरले कर्मचारीहरू सुरक्षित निष्क्रियता रोज्दछन् ।',
        ],
        [
          '२. सुरक्षित सिकाइ चार्टर र नियामकीय स्यान्डबक्स ढाँचा',
          'प्रधानमन्त्री कार्यालयमातहत "नेपाल गभ–ल्याब" खडा गरी पूर्व–स्वीकृत परीक्षण चार्टरअन्तर्गत १०–३० लाखका साना नागरिक–सेवा प्रयोगलाई असफलताको इमानदार सिकाइमा बेरुजु नलाग्ने सुरक्षा दिने; साथै फिनटेक, ड्रोन–औषधि ढुवानी र सिभिक–टेकका लागि १२ महिने राष्ट्र बैङ्क/दूरसञ्चार "नियामकीय स्यान्डबक्स" विस्तार गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'संरक्षित नवप्रवर्तन स्यान्डबक्सले प्रशासनलाई जोखिम–भीरु नियमपालकबाट समस्या–समाधानकर्तामा रूपान्तरण गर्दछ ।',
    },
    rubric: [
      ['Diagnosed audit/Beruju fear locking civil servants into outdated risk-averse routines.', 'बेरुजु भयले नयाँ प्रयोग रोकेको यथार्थ विश्लेषण गरिएको ।'],
      ['Designed safe-to-fail GovLab experiment charters and 12-month fintech/drone regulatory sandboxes.', 'GovLab सिकाइ चार्टर र १२ महिने नियामकीय स्यान्डबक्स सुझाइएको ।'],
    ],
  }),
];
