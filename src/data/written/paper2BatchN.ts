import { p2Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const GG_PDF = '/materials/good-governance-act-2064.pdf';
const CS_PDF = '/materials/civil-service-act-2049.pdf';
const CORR_PDF = '/materials/corruption-prevention-act-2059.pdf';
const FIN_PDF = '/materials/public-procurement-fiscal-act.pdf';
const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';
const HIST_PDF = '/materials/nepal-parichaya-history.pdf';
const LGOA_PDF = '/materials/local-government-operation-act-2074.pdf';
const SO_PDF = '/materials/psc-section-officer-syllabus.pdf';

export const PAPER_2_BATCH_N_QUESTIONS: WrittenQuestion[] = [
  p2Q({
    id: 'PSC-WR-2436',
    subject: 'Administrative Theory & Public Ethics',
    marks: 10,
    sourceTitle: 'Luther Gulick POSDCORB & Network Governance in Modern Ministries',
    sourcePath: SO_PDF,
    en: {
      title: 'Evaluating Luther Gulick’s POSDCORB Against Cross-Sector Network Governance',
      question:
        'Luther Gulick’s classic *POSDCORB* (Planning, Organizing, Staffing, Directing, Coordinating, Reporting, Budgeting) still shapes civil-service textbooks, yet complex problems like air pollution or malnutrition cut across five ministries. Assess POSDCORB’s relevance and limits.',
      introduction:
        'Coined in 1937 for executive command structures, POSDCORB captures universal managerial functions inside a single hierarchy.',
      sections: [
        [
          '1. Enduring Strengths Inside Single Agencies',
          'Clear staffing, vertical reporting, and line-item budgeting remain indispensable for core disciplined services like Customs, Taxation, and Policing.',
        ],
        [
          '2. Blind Spots & Network Adaptation',
          'POSDCORB ignores **policy substance**, citizen co-creation, and **horizontal multi-tier bargaining** across federal, provincial, and municipal actors.',
          'Nepali ministries must supplement POSDCORB with **Cross-Ministry Outcome Taskforces**, shared SDG budgets, and citizen-feedback loops.',
        ],
      ],
      conclusion:
        'POSDCORB remains the indispensable managerial skeleton—requiring network coordination flesh to solve Nepal’s cross-cutting public problems.',
    },
    ne: {
      title: 'लुथर गुलिकको POSDCORB सिद्धान्त र आधुनिक नेटवर्क शासनबीच तुलनात्मक मूल्याङ्कन',
      question:
        'प्रशासनिक व्यवस्थापनको शास्त्रीय सूत्र POSDCORB (योजना, सङ्गठन, कर्मचारी, निर्देशन, समन्वय, प्रतिवेदन, बजेट) बहु–मन्त्रालय जोडिने जटिल समस्या समाधानमा कति सान्दर्भिक र अपूर्ण छ ? विवेचना गर्नुहोस् ।',
      introduction:
        'सन् १९३७ मा प्रतिपादित POSDCORB ले एकल सङ्गठनभित्रको आन्तरिक व्यवस्थापनका सात आधारभूत कार्यलाई सूत्रबद्ध गर्दछ ।',
      sections: [
        [
          '१. एकल निकायमा निरन्तर सान्दर्भिकता',
          'भन्सार, कर र सुरक्षा जस्ता पदानुक्रमिक निकायमा स्पष्ट दरबन्दी, निर्देशन र बजेट अनुशासनका लागि POSDCORB आज पनि आधारभूत औजार हो ।',
        ],
        [
          '२. सीमा र नेटवर्क रूपान्तरण',
          'यसले नीतिगत विषयवस्तु, नागरिक सह–निर्माण र तीन तहका सरकारबीचको **क्षितिजीय समन्वय (Horizontal Coordination)** समेट्दैन ।',
          'अतः नेपाली मन्त्रालयले POSDCORB सँगै साझा नतिजामुखी अन्तर–मन्त्रालय कार्यदल र नागरिक पृष्ठपोषण प्रणाली जोड्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'POSDCORB भित्री मेरुदण्ड भए पनि जटिल सार्वजनिक समस्या समाधान गर्न आधुनिक नेटवर्क शासनको संयोजन अनिवार्य छ ।',
    },
    rubric: [
      ['Unpacked POSDCORB internal functions and noted policy/network blind spots.', 'POSDCORB को आन्तरिक उपयोग र नीति/नेटवर्क सीमा देखाइएको ।'],
      ['Recommended blending POSDCORB with horizontal outcome taskforces.', 'क्षितिजीय कार्यदल र नागरिक सहकार्य संयोजन सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2437',
    subject: 'Administrative Theory & Public Ethics',
    marks: 5,
    sourceTitle: 'Mary Parker Follett — Constructive Conflict & Integration',
    sourcePath: SO_PDF,
    en: {
      title: 'Applying Mary Parker Follett’s *Integration* to Resolve Inter-Ministerial Deadlocks',
      question:
        'When Energy and Forest ministries clash over transmission lines, Nepali bureaucracy either forces top-down Cabinet *Domination* or stalls in watered-down *Compromise*. Apply Follett’s *Constructive Conflict & Integration* method.',
      introduction:
        'Management pioneer Mary Parker Follett viewed conflict not as bureaucratic warfare to suppress, but as creative energy revealing unmet systemic needs.',
      sections: [
        [
          '1. Domination vs Compromise vs Integration',
          '**Domination** leaves losing ministries resentfully sabotaging implementation; **Compromise** forces both sides to sacrifice core standards; **Integration** invents a third path satisfying both.',
        ],
        [
          '2. Practical Integration in Infrastructure–Forestry Disputes',
          'Instead of cutting swathes of habitat or halting hydro power, **tall monopole towers elevating cables above canopy height + underground corridor cables** integrate energy flow with biodiversity preservation.',
        ],
      ],
      conclusion:
        'Joint technical brainstorming replaces sterile ministerial turf vetoes with integrative engineering breakthroughs.',
    },
    ne: {
      title: 'मेरी पार्कर फोलेटको सिर्जनात्मक द्वन्द्व र ‘एकीकरण’ (Integration) सिद्धान्तको प्रयोग',
      question:
        'वन र ऊर्जा मन्त्रालयबीच प्रसारण लाइन विवाद आउँदा आदेश (Domination) वा कमजोर सम्झौताको सट्टा फोलेटको ‘एकीकरण’ विधि कसरी लागू गर्न सकिन्छ ? लेख्नुहोस् ।',
      introduction:
        'मेरी पार्कर फोलेटले सङ्गठनात्मक द्वन्द्वलाई विनाशकारी होइन, दुवै पक्षका वास्तविक आवश्यकता जोड्ने सिर्जनात्मक ऊर्जाको रूपमा व्याख्या गरिन् ।',
      sections: [
        [
          '१. प्रभुत्व, सम्झौता र एकीकरणको भेद',
          'माथिल्लो आदेश (**प्रभुत्व**) ले असहयोग जन्माउँछ र **सम्झौता** ले दुवैको गुणस्तर घटाउँछ; तर **एकीकरण (Integration)** ले दुवै लक्ष्य पूरा गर्ने तेस्रो नवीन उपाय खोज्छ ।',
        ],
        [
          '२. वन–ऊर्जा विवादमा उदाहरण',
          'रुख मास्ने वा आयोजना रोक्ने सट्टा **रुखको टुप्पोमाथि अग्लो मोनोपोल टावर वा संवेदनशील खण्डमा भूमिगत केबुल** राख्ने उपाय नै दुवैको हित जोड्ने एकीकरण हो ।',
        ],
      ],
      conclusion:
        'संयुक्त प्राविधिक चिन्तनबाट निस्कने एकीकरणले अन्तर–मन्त्रालय अवरोधलाई दिगो विन–विन समाधानमा रूपान्तरण गर्दछ ।',
    },
    rubric: [
      ['Distinguished Follett’s domination, compromise, and third-way integration cleanly.', 'प्रभुत्व, सम्झौता र एकीकरणको भिन्नता स्पष्ट पारिएको ।'],
      ['Illustrated integration with a concrete Forest vs Energy infrastructure solution.', 'वन–ऊर्जा विवादमा ठोस एकीकरण उदाहरण दिइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2438',
    subject: 'Administrative Theory & Public Ethics',
    marks: 5,
    sourceTitle: 'Douglas McGregor Theory X vs Theory Y — Bureaucratic Supervision',
    sourcePath: CS_PDF,
    en: {
      title: 'Moving Beyond Theory X Micromanagement & *Chakari* Inside Nepali Offices',
      question:
        'Many senior office chiefs manage clerical staff assuming laziness and deceit (*Theory X*), trapping offices in fear-driven *Chakari* and stamp-hoarding. How can balanced Theory Y autonomy boost productivity?',
      introduction:
        'Douglas McGregor argued that managers’ assumptions about human nature become self-fulfilling prophecies inside workplaces.',
      sections: [
        [
          '1. How Theory X Fuels Bureaucratic Stagnation',
          'Assuming subordinates will shirk unless threatened with transfers drives clerks to hide behind petty rules and perform blind deference (*Chakari*) instead of exercising initiative.',
        ],
        [
          '2. Calibrated Theory Y Empowerment',
          'Grant **clear delegated signing authority** for routine files (*Theory Y trust*), reward creative process simplification publicly, while pairing autonomy with **objective digital output tracking** against genuine slackers.',
        ],
      ],
      conclusion:
        'Pairing Theory Y professional trust with transparent SLA metrics unlocks frontline civil-service creativity without tolerating absenteeism.',
    },
    ne: {
      title: 'डगलस म्याकग्रेगरको थ्योरी X र थ्योरी Y: प्रशासनमा डर र चाकरी संस्कृति अन्त्य',
      question:
        'अधीनस्थ कर्मचारी अल्छी र कामचोर हुन्छन् भन्ने थ्योरी X सोचले नेपाली कार्यालयमा डर, नियम–अड्काउ र चाकरी बढाएको छ । सन्तुलित थ्योरी Y व्यवस्थापन कसरी लागू गर्ने ?',
      introduction:
        'प्रमुखको कर्मचारीप्रतिको धारणाले नै सङ्गठनको कार्यसंस्कृति निर्माण गर्दछ भन्ने म्याकग्रेगरको मान्यता नेपाली प्रशासनमा प्रत्यक्ष लागू हुन्छ ।',
      sections: [
        [
          '१. थ्योरी X को नकारात्मक चक्र',
          'अविश्वास र सरुवाको डर देखाउँदा कर्मचारीले जोखिम नलिने, साना फाइलसमेत हाकिमको मुख ताक्ने र चाकरी गर्ने प्रवृत्ति बढ्दछ ।',
        ],
        [
          '२. उत्तरदायी थ्योरी Y सशक्तीकरण',
          'नियमित सेवामा **स्पष्ट अधिकार प्रत्यायोजन**, प्रक्रिया सरलीकरण गर्ने कर्मचारीको सम्मान र साथमा **वस्तुनिष्ठ डिजिटल कार्यसम्पादन मापन** सन्तुलित रूपले लागू गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'विश्वासयुक्त अधिकार प्रत्यायोजन र पारदर्शी नतिजा अनुगमनले कर्मचारीमा स्वामित्व र सिर्जनशीलता जगाउँछ ।',
    },
    rubric: [
      ['Linked Theory X distrust to rule-hiding, dependency, and Chakari sycophancy.', 'थ्योरी X अविश्वासले चाकरी र फाइल अड्काउ बढाएको देखाइएको ।'],
      ['Balanced Theory Y delegated authority with objective SLA output checks.', 'अधिकार प्रत्यायोजन र वस्तुनिष्ठ डिजिटल मापन सन्तुलन सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2439',
    subject: 'Administrative Theory & Public Ethics',
    marks: 10,
    sourceTitle: 'Expectancy Theory (Vroom) & Equity Theory (Adams) — Incentive Reform',
    sourcePath: CS_PDF,
    en: {
      title: 'Fixing Civil-Service Morale Using Vroom’s Expectancy & Adams’ Equity Theories',
      question:
        'Identical civil servants in non-revenue ministries earn bare statutory pay while peers in Customs, Taxation, or donor-funded offices enjoy 50%–100% extra allowances—crippling cross-ministry motivation. Analyze this using Vroom and Adams.',
      introduction:
        'Public pay distortions trigger quiet disengagement far faster than modest base salaries when rewards appear arbitrary or rigged.',
      sections: [
        [
          '1. Expectancy & Equity Breakdowns',
          'Under **Vroom’s Expectancy Theory** (*Motivation = Expectancy × Instrumentality × Valence*), zero link between hard work and promotion breaks *Instrumentality*—hard work yields no extra reward.',
          'Under **Adams’ Equity Theory**, comparing identical grade effort against peers collecting 100% *Protsahan Bhatta* triggers perceived unfairness, driving absenteeism and transfer lobbying.',
        ],
        [
          '2. Motivating & Fair Compensation Redesign',
          'Phase out discriminatory agency-based *Protsahan Bhattas* in favor of **Base-Pay Living Indexation** plus **Verified Team-KPI Performance Bonuses** open equally to Health, Education, and Revenue cadres.',
          'Publish objective **KaSaMu promotion weightings** tying effort directly to career velocity (*restoring Instrumentality*).',
        ],
      ],
      conclusion:
        'Closing arbitrary allowance gaps and restoring merit-based promotion expectations turn cynical transfers into steady institutional commitment.',
    },
    ne: {
      title: 'भ्रुमको प्रत्याशा र एडम्सको समता सिद्धान्तका आधारमा निजामती सेवाको भत्ता विसङ्गति सुधार',
      question:
        'समान तहका कर्मचारीमा कर/भन्सार वा परियोजनामा अतिरिक्त भत्ता र सामान्य मन्त्रालयमा आधारभूत तलब मात्र हुँदा मनोबल खस्किएको छ । भ्रुम र एडम्सका सिद्धान्तबाट विश्लेषण र समाधान दिनुहोस् ।',
      introduction:
        'निजामती सेवामा असमान प्रोत्साहन भत्ता र अस्पष्ट बढुवा मार्गले इमानदार कर्मचारीको कार्यउत्साहमा गहिरो चोट पुर्याएको छ ।',
      sections: [
        [
          '१. प्रत्याशा र समता भङ्ग हुनुको असर',
          '**भ्रुमको प्रत्याशा सिद्धान्त** अनुसार कडा परिश्रमले राम्रो मूल्याङ्कन र बढुवा दिलाउँछ भन्ने विश्वास (*Instrumentality*) टुट्दा काम गर्ने जाँगर मर्दछ ।',
          '**एडम्सको समता सिद्धान्त** अनुसार समान योग्यता र श्रम गर्दा पनि निकाय अनुसार ५०%–१००% भत्ता अन्तर देखिँदा कर्मचारीमा अन्यायबोध र आकर्षक अड्डा सरुवाको दौड चल्दछ ।',
        ],
        [
          '२. न्यायपूर्ण तलब–भत्ता पुनर्संरचना',
          'निकायगत विभेदकारी प्रोत्साहन भत्ता क्रमशः हटाई **जीवनयापन सूचकाङ्क अनुसार आधारभूत तलब वृद्धि** र सबै सेवामा लागू हुने **मापनयोग्य समूह–कार्यसम्पादन पुरस्कार** व्यवस्था गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'समान कामको समान सम्मान र पारदर्शी बढुवा सूत्रले मात्र सम्पूर्ण निजामती सेवामा समता र उच्च मनोबल कायम गर्दछ ।',
    },
    rubric: [
      ['Applied Vroom’s Effort-Performance-Reward chain and Adams’ peer comparison cleanly.', 'भ्रुमको प्रत्याशा शृङ्खला र एडम्सको तुलनात्मक समता स्पष्ट पारिएको ।'],
      ['Recommended phasing out discriminatory agency allowances for living pay and open KPIs.', 'निकायगत भत्ता विभेद हटाई आधारभूत तलब र खुला KPI सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2440',
    subject: 'Administrative Theory & Public Ethics',
    marks: 5,
    sourceTitle: 'Transformational vs Servant Leadership in District Administration',
    sourcePath: GG_PDF,
    en: {
      title: 'Servant vs Transformational Leadership Styles for Chief District Officers (CDOs)',
      question:
        'Traditionally, Chief District Officers (*Prasasan Hakim*) projected imperial authority (*Raja-Maharaja* aura). Compare how Transformational and Servant Leadership better equip modern Nepali CDOs during disasters and citizenship service.',
      introduction:
        'Constitutional democracy shifts District Administration from colonial peace-keeping control to citizen-centric human security.',
      sections: [
        [
          '1. Transformational vs Servant Complementary Fit',
          '**Transformational Leadership** inspires police, municipalities, and youths around bold visions—vital for digital district portals or disaster resilience.',
          '**Servant Leadership** (Greenleaf) prioritizes listening first to marginalized elders, disaster victims, and Dalit applicants at citizenship desks.',
        ],
        [
          '2. Blended District Action',
          'A modern CDO uses **Servant empathy** at public counters (*removing gatekeeping bottlenecks*) and **Transformational drive** across multi-agency monsoon command rooms.',
        ],
      ],
      conclusion:
        'Blending servant humility toward vulnerable citizens with transformational coordination transforms CDO offices from intimidating fortresses into trusted civic hubs.',
    },
    ne: {
      title: 'जिल्ला प्रशासन (प्रजिअ) मा रूपान्तरणकारी र सेवक नेतृत्व (Servant Leadership) शैली',
      question:
        'परम्परागत ‘हाकिमी रवाफ’ बाट माथि उठी आधुनिक प्रमुख जिल्ला अधिकारीले नागरिक सेवा र विपद् व्यवस्थापनमा रूपान्तरणकारी र सेवक नेतृत्व कसरी सन्तुलन गर्नुपर्दछ ? लेख्नुहोस् ।',
      introduction:
        'लोकतान्त्रिक संविधानमा जिल्ला प्रशासन कार्यालय शान्ति सुरक्षाको कमान्डर मात्र नभई नागरिकको सहजकर्ता र विपद् उद्धारक हो ।',
      sections: [
        [
          '१. दुई नेतृत्व शैलीको भूमिका',
          '**सेवक नेतृत्व (Servant)** ले नागरिकता काउन्टरमा पीडित, वृद्ध र सीमान्तकृत नागरिकको कुरा सुनेर सेवा अवरोध हटाउन मद्दत गर्छ ।',
          '**रूपान्तरणकारी नेतृत्व** ले सुरक्षा निकाय, पालिका र सामाजिक संस्थालाई साझा लक्ष्यमा परिचालित गरी नवीन सुधार ल्याउँछ ।',
        ],
        [
          '२. जिल्ला तहमा व्यवहारिक प्रयोग',
          'फ्रन्ट–डेस्क सेवामा विनम्र सेवाग्राही–मैत्री व्यवहार र विपद् तथा विकास समन्वयमा दूरदर्शी रूपान्तरणकारी पहल सँगै लैजानुपर्छ ।',
        ],
      ],
      conclusion:
        'सेवक विनम्रता र रूपान्तरणकारी समन्वयको संगमले जिल्ला प्रशासनलाई त्रासको केन्द्रबाट जनविश्वासको थलो बनाउँछ ।',
    },
    rubric: [
      ['Distinguished Transformational coordination from Servant frontline empathy accurately.', 'रूपान्तरणकारी र सेवक नेतृत्वको फरक भूमिका स्पष्ट पारिएको ।'],
      ['Applied both to CDO counter service and multi-agency disaster coordination.', 'काउन्टर सेवा र विपद् समन्वयमा व्यावहारिक प्रयोग देखाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2441',
    subject: 'Administrative Theory & Public Ethics',
    marks: 5,
    sourceTitle: 'Max Weber’s Iron Cage vs Agile Crisis Governance',
    sourcePath: GG_PDF,
    en: {
      title: 'Escaping Max Weber’s *Iron Cage* During Sudden Emergencies & Digital Innovation',
      question:
        'Weberian rule-bound bureaucracy ensures equal treatment, yet during earthquakes or software rollouts rigid *file-movement* turns into an paralyzing *Iron Cage*. How can Nepali offices protect legality while practicing Agile Governance?',
      introduction:
        'Max Weber warned that hyper-rationalized rules could trap officials into worshiping procedure over human purpose.',
      sections: [
        [
          '1. Weber’s Paradox in Crisis & Tech',
          'Requiring 12 sequential signatures to purchase emergency solar lamps after an earthquake or forcing rigid fixed specs on rapidly evolving GovTech software kills effectiveness.',
        ],
        [
          '2. Dual-Speed Statutory Agendas',
          'Keep strict **Weberian legality** for tax assessments and pensions, while empowering **Pre-Authorized Agile Sandboxes** and **Time-Limited Disaster Fast-Tracks** governed by post-hoc public audits rather than pre-clearance bottlenecks.',
        ],
      ],
      conclusion:
        'Regulatory sandboxes and fast-track emergency protocols preserve rule-of-law integrity without freezing urgent innovation or relief.',
    },
    ne: {
      title: 'म्याक्स वेबरको ‘फलामे पिँजडा’ (Iron Cage) र विपद्–नवप्रवर्तनमा एजाइल शासन (Agile Governance)',
      question:
        'नियम र प्रक्रियाको कडाइले समानता सुनिश्चित गरे पनि भूकम्प उद्धार र डिजिटल नवप्रवर्तनमा यही नियम ‘फलामे पिँजडा’ बन्ने गरेको छ । वैधानिकता जोगाउँदै एजाइल शासन कसरी अपनाउने ?',
      introduction:
        'वेबरले अत्यधिक नियम–कठोरताले कर्मचारीलाई लक्ष्यभन्दा प्रक्रियाको दास बनाउने खतरा औँल्याएका थिए ।',
      sections: [
        [
          '१. सङ्कटमा प्रक्रियागत जडता',
          'भूकम्पपछि राहत किन्न महिनौँ लाग्ने फाइल–चक्र वा प्रविधि खरिदको स्थिर स्पेसिफिकेसनले जनहित र समय दुवै गुमाउँछ ।',
        ],
        [
          '२. दोहोरो गतिको एजाइल समाधान',
          'नियमित कर र न्यायमा **वेबरियन कडाइ** कायम राखी प्रविधि नवप्रवर्तनमा **नियामकीय स्यान्डबक्स (Sandbox)** र विपद्मा **पूर्व–स्वीकृत द्रुत खरिद मार्ग** (पश्चात्–अडिट सहित) लागू गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'स्यान्डबक्स र पश्चात्–अडिटसहितको द्रुत कार्यविधिले कानुनी शुद्धता नगुमाई प्रशासनलाई चुस्त र नतिजामुखी बनाउँछ ।',
    },
    rubric: [
      ['Explained Weber’s Iron Cage trade-off in emergencies and IT procurement.', 'विपद् र IT खरिदमा फलामे पिँजडाको अवरोध स्पष्ट पारिएको ।'],
      ['Proposed dual-speed governance with regulatory sandboxes and ex-post disaster audits.', 'नियामकीय स्यान्डबक्स र विपद् द्रुत मार्ग सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2442',
    subject: 'Administrative Theory & Public Ethics',
    marks: 10,
    sourceTitle: 'The Peter Principle & Dual Career Ladders in Nepal Civil Service',
    sourcePath: CS_PDF,
    en: {
      title: 'Overcoming the Peter Principle: Dual Specialist–Managerial Career Tracks in Technical Services',
      question:
        'Under Laurence Peter’s famous *Peter Principle*, skilled civil engineers, doctors, or agricultural scientists are promoted purely into administrative director seats where they perform poorly as paper-pushing managers. Design a dual-ladder solution.',
      introduction:
        'Forcing brilliant heart surgeons or hydro-engineers to quit labs and manage ministry stationery just to earn higher Gazetted pay wastes scarce national talent.',
      sections: [
        [
          '1. Cost of Single-Ladder Promotion in Nepal',
          'Nepal’s senior *Sahasachiv/Sachiv* promotion system rewards generalist file-shuffling over deep engineering or clinical mastery, leaving technical specialists either stagnant or misallocated as reluctant administrators.',
        ],
        [
          '2. Dual-Ladder Technical–Executive Architecture',
          'Create parallel **Senior Technical Fellow Tracks** matching Gazetted First/Special Class salaries and perks *without* requiring administrative management duties.',
          'Require mandatory **NASC Executive Management Certification** for technical directors who genuinely opt into the **Administrative Leadership Ladder**.',
          'Recruit cross-cutting departmental heads via competitive **Senior Executive Pool** merit assessments.',
        ],
      ],
      conclusion:
        'Dual pay-equal technical and managerial tracks let Nepal’s top scientists keep innovating while trained leaders steer ministries.',
    },
    ne: {
      title: 'पिटर सिद्धान्त (Peter Principle) र प्राविधिक सेवामा दोहोरो वृत्ति मार्ग (Dual Career Ladder)',
      question:
        'दक्ष इन्जिनियर, डाक्टर वा कृषि वैज्ञानिकलाई तलब–बढुवाका लागि प्रशासनिक प्रमुख बनाइँदा प्राविधिक सिप खेर जाने र व्यवस्थापन कमजोर हुने ‘पिटर सिद्धान्त’ को समस्या हल गर्ने दोहोरो वृत्ति मार्ग लेख्नुहोस् ।',
      introduction:
        'प्राविधिक विशेषज्ञलाई माथिल्लो श्रेणीको सम्मान र सुविधा दिन प्रशासकीय फाइल टिप्पणी चलाउने पदमै सार्नुपर्ने बाध्यता आधुनिक जनशक्ति नीतिको कमजोरी हो ।',
      sections: [
        [
          '१. एकल बढुवा भर्याङको क्षति',
          'सहसचिव/सचिव सरहको सुविधाका लागि उत्कृष्ट सर्जन वा हाइड्रो–इन्जिनियर अस्पताल/आयोजना छोडेर मन्त्रालयको प्रशासनिक फाइलमा अल्झिन बाध्य छन् ।',
        ],
        [
          '२. समानान्तर प्राविधिक र व्यवस्थापकीय मार्ग',
          'प्रशासनिक झमेला नलगाई राजपत्राङ्कित प्रथम/विशिष्ट श्रेणी सरहको तलब–प्रतिष्ठा दिने **वरिष्ठ प्राविधिक विशेषज्ञ (Technical Fellow) ट्र्याक** सिर्जना गरिनुपर्छ ।',
          'प्रशासनिक नेतृत्व रोज्ने प्राविधिकका लागि मात्र **NASC कार्यकारी व्यवस्थापन तालिम** अनिवार्य गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'समान सम्मानयुक्त दोहोरो वृत्ति मार्गले उत्कृष्ट प्राविधिकको सिप जोगाउँदै व्यवस्थापकीय नेतृत्वसमेत दक्ष बनाउँछ ।',
    },
    rubric: [
      ['Applied Peter Principle accurately to Nepal’s technical-to-managerial promotion trap.', 'पिटर सिद्धान्तलाई प्राविधिक सेवाको बढुवा पासोमा लागू गरिएको ।'],
      ['Designed Senior Technical Fellow parity tracks plus mandatory executive certification.', 'वरिष्ठ प्राविधिक ट्र्याक र व्यवस्थापकीय तालिम सर्त सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2443',
    subject: 'Administrative Theory & Public Ethics',
    marks: 5,
    sourceTitle: 'Parkinson’s Law & O&M Survey Discipline (*Darbandi Milan*)',
    sourcePath: CS_PDF,
    en: {
      title: 'Curbing Parkinson’s Law & Bureaucratic Post Inflation in Nepal’s O&M Surveys',
      question:
        'C. Northcote Parkinson famously observed that *"work expands so as to fill the time available for its completion"* and bureaucracies multiply subordinates regardless of output. Diagnose post inflation in Nepal’s O&M (*Sangathan tatha Byabasthapan*) surveys.',
      introduction:
        'Even as e-governance automates records and federalism transfers tasks to palikas, central ministry and commission *Darbandi* positions continue expanding.',
      sections: [
        [
          '1. Symptoms of Bureaucratic Post Inflation',
          'Ministries invent redundant Directorates, Committees, and Gazetted I seats via friendly internal O&M committees to clear promotion bottlenecks rather than match citizen workload.',
        ],
        [
          '2. Independent Workload-Audited O&M Rules',
          'Transfer O&M verification from self-serving line ministries to an **Independent Efficiency & O&M Commission**, enforcing a strict **"One-In, Two-Out" post ceiling** as paper registries digitize.',
        ],
      ],
      conclusion:
        'Independent workload audits stop ministries from manufacturing upper-tier posts merely to satisfy internal promotion queues.',
    },
    ne: {
      title: 'पार्किन्सनको नियम (Parkinson’s Law) र सङ्गठन तथा व्यवस्थापन (O&M) सर्वेक्षणमा दरबन्दी विस्तार',
      question:
        'कामको बोझ नबढे पनि वा डिजिटल भए पनि प्रशासनिक दरबन्दी र माथिल्ला पदहरू थपिँदै जाने पार्किन्सन प्रवृत्तिको सन्दर्भमा नेपालको O&M सर्वेक्षण सुधार्ने उपाय लेख्नुहोस् ।',
      introduction:
        'अधिकार प्रदेश–स्थानीय तहमा सरेपछि र प्रविधि भित्रिएपछि पनि केन्द्रीय दरबन्दी घट्नुको साटो बढुवा मिलाउन पद सिर्जना भइरहेका छन् ।',
      sections: [
        [
          '१. दरबन्दी स्फीतिका लक्षण',
          'आन्तरिक बढुवाको जाम खुलाउन आवश्यकता र कार्यबोझबिना नै अनावश्यक विभाग, निर्देशनालय र विशिष्ट श्रेणीका पद थप्ने प्रवृत्ति देखिएको छ ।',
        ],
        [
          '२. स्वतन्त्र कार्यबोझ परीक्षण र ‘एक थप्दा दुई घटाउने’ नियम',
          'मन्त्रालयको आन्तरिक स्वार्थको सट्टा **स्वतन्त्र प्रशासनिक दक्षता एकाइ** बाट वैज्ञानिक कार्यबोझ मापन गरी डिजिटलकरणसँगै **अनावश्यक दरबन्दी स्वतः कटौती (Sunset)** गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'स्वतन्त्र कार्यबोझ परीक्षणले निजामती दरबन्दीलाई बढुवा व्यवस्थापनबाट नागरिक सेवाको वास्तविक आवश्यकतामा केन्द्रित गर्दछ ।',
    },
    rubric: [
      ['Linked Parkinson’s Law to promotion-driven central Darbandi bloat post-federalism.', 'पार्किन्सन नियमलाई बढुवाकेन्द्रित दरबन्दी वृद्धिमा जोडिएको ।'],
      ['Proposed independent O&M workload verification and digital post-sunset rules.', 'स्वतन्त्र कार्यबोझ मापन र डिजिटल दरबन्दी कटौती सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2444',
    subject: 'Administrative Theory & Public Ethics',
    marks: 5,
    sourceTitle: 'Irving Janis Groupthink & Institutionalized Devil’s Advocacy',
    sourcePath: GG_PDF,
    en: {
      title: 'Preventing *Groupthink* in Cabinet & Crisis Taskforces Through Institutionalized Dissent',
      question:
        'Irving Janis showed how cohesive leadership groups suppress critical warnings to preserve harmony—causing policy fiascos like sudden bans or flawed mega-projects. How can Nepali secretaries foster safe dissent?',
      introduction:
        'When junior analysts fear contradicting a powerful Minister or Secretary in meetings, bad decisions sail through unchallenged.',
      sections: [
        [
          '1. Symptoms of Bureaucratic *Groupthink*',
          'Self-censorship (*Jee-Hazoori*), illusion of cabinet consensus, and stereotyping outside critics blind leaders to fatal fiscal or legal flaws.',
        ],
        [
          '2. Institutionalized Red-Teaming',
          'Mandate **Anonymous Written Pre-Meeting Risk Memos**, appoint a rotating **Official Devil’s Advocate ("Red Team")** on every high-stakes committee, and require **independent legal/fiscal dissent notes** attached to Cabinet files.',
        ],
      ],
      conclusion:
        'Protected Red-Team roles convert polite sycophancy into rigorous pre-mortem stress-testing before costly decrees ship.',
    },
    ne: {
      title: 'मन्त्रिपरिषद् र समितिमा ‘समूह–सोच’ (Groupthink) रोक्न संस्थागत असहमतिको अभ्यास',
      question:
        'प्रभावशाली नेतृत्वको चित्त नदुखाउन मातहतका अधिकारीले जोखिम लुकाउने ‘समूह–सोच’ प्रवृत्तिका कारण गलत निर्णय हुने जोखिम रोक्न नेपाली प्रशासनमा के कस्ता उपाय अपनाउन सकिन्छ ? लेख्नुहोस् ।',
      introduction:
        '‘जी–हजुरी’ र कृत्रिम सहमतिले नीतिगत निर्णयका गम्भीर कानुनी तथा वित्तीय त्रुटिहरू समयमै बाहिर आउन दिँदैन ।',
      sections: [
        [
          '१. प्रशासनिक समूह–सोचका लक्षण',
          'बैठकमा वरिष्ठको मतविरुद्ध बोल्दा असहयोगी ठहरिने डरले स्व–सेन्सरसिप गर्नु र बाह्य विज्ञको चेतावनी बेवास्ता गर्नु मुख्य जोखिम हुन् ।',
        ],
        [
          '२. संस्थागत ‘रेड–टिम’ (Devil’s Advocate) अभ्यास',
          'ठूला नीतिगत समितिमा एक जना **आधिकारिक आलोचक (Devil’s Advocate / Red Team)** तोकी बैठकअघि **गोप्य लिखित जोखिम टिप्पणी** र फरक कानुनी राय फाइलमै संलग्न गर्ने संस्कार बसालिनुपर्छ ।',
        ],
      ],
      conclusion:
        'सुरक्षित असहमति र रेड–टिम परीक्षणले महँगा नीतिगत दुर्घटना हुनुपूर्व नै त्रुटि सच्याउने अवसर प्रदान गर्दछ ।',
    },
    rubric: [
      ['Defined Janis Groupthink and self-censorship (*Jee-Hazoori*) inside hierarchies.', 'समूह–सोच र स्व–सेन्सरसिपको जोखिम स्पष्ट पारिएको ।'],
      ['Recommended anonymous pre-meeting memos and rotating Red-Team Devil’s Advocates.', 'गोप्य जोखिम टिप्पणी र घुम्ती रेड–टिम अभ्यास सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2445',
    subject: 'Administrative Theory & Public Ethics',
    marks: 10,
    sourceTitle: 'Principal–Agent Theory & OECD SOE Guidelines — Public Enterprises',
    sourcePath: FIN_PDF,
    en: {
      title: 'Solving the Principal–Agent Dilemma in Nepal’s Public Enterprises (SOEs)',
      question:
        'Loss-making Nepali State-Owned Enterprises (like Nepal Airlines, Udayapur Cement, and Food Management companies) illustrate classic Principal–Agent breakdowns where political appointees and unions extract rents at taxpayers’ expense. Propose OECD-aligned SOE governance reforms.',
      introduction:
        'When citizens (*Principals*) lack clear ownership control across layered ministries and partisan boards (*Agents*), public enterprises bleed fiscal subsidies endlessly.',
      sections: [
        [
          '1. Principal–Agent Breakdowns in Nepal’s SOEs',
          'Multiple conflicting masters (*Line Ministry vs MoF*) issue vague directives while partisan MDs hire surplus political staff.',
          'Without hard budget constraints or audited balance sheets, loss-making SOEs count on endless treasury bailouts.',
        ],
        [
          '2. Centralized Ownership & Performance Contracts',
          'Consolidate scattered SOE shareholding oversight under a single **Professional Sovereign Ownership Holding Unit** separating state *shareholder* duties from sectoral *regulators*.',
          'Appoint independent private-sector **Competency-Screened Boards** via competitive executive search—banning political losers.',
          'Sign enforceable **Annual SOE Performance Contracts** rewarding profitability, mandating **OAG/IFRS timely audits**, and liquidating chronically unviable shell corporations.',
        ],
      ],
      conclusion:
        'Unified ownership holding, merit boards, and hard budget constraints turn taxpayer-draining public corporations into disciplined commercial utilities.',
    },
    ne: {
      title: 'नेपालका सार्वजनिक संस्थानमा प्रिन्सिपल–एजेन्ट समस्या र OECD मापदण्डअनुरूप सुधार',
      question:
        'नेपाल वायुसेवा निगम र उदयपुर सिमेन्ट जस्ता सार्वजनिक संस्थानमा करदाताको अर्बौँ नोक्सानी भइरहँदा ‘प्रिन्सिपल–एजेन्ट’ सिद्धान्त र OECD कर्पोरेट सुशासनका आधारमा सुधार ढाँचा प्रस्तुत गर्नुहोस् ।',
      introduction:
        'नागरिक (Principal) र संस्थान सञ्चालक (Agent) बीचको उत्तरदायित्व टुट्दा सार्वजनिक संस्थानहरू राजनीतिक भर्ती र सधैँको सरकारी अनुदानमा बाँच्ने थलो बनेका छन् ।',
      sections: [
        [
          '१. संस्थानमा प्रिन्सिपल–एजेन्ट समस्या',
          'अर्थ र विषयगत मन्त्रालयबीच दोहोरो नियन्त्रण, दलीय भागबण्डाको नेतृत्व र घाटा भए पनि राज्यले उद्धार गरिहाल्छ भन्ने नैतिक जोखिम (*Soft Budget Constraint*) मुख्य समस्या हुन् ।',
        ],
        [
          '२. एकीकृत स्वामित्व र कार्यसम्पादन करार',
          'सबै संस्थानको स्वामित्व व्यवस्थापन **व्यावसायिक होल्डिङ एकाइ** अन्तर्गत राखी नियामक र मालिकको भूमिका अलग्याइनुपर्छ ।',
          'खुला प्रतिस्पर्धाबाट विज्ञ सञ्चालक नियुक्ति, अनिवार्य **IFRS समयबद्ध लेखापरीक्षण** र चल्नै नसक्ने रुग्ण संस्थानको खारेजी वा रणनीतिक साझेदारी गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'व्यावसायिक बोर्ड, कडा वित्तीय अनुशासन र नियामक पृथकीकरणले सार्वजनिक संस्थानलाई करदाताको बोझबाट लाभांश प्रदायक बनाउँछ ।',
    },
    rubric: [
      ['Framed SOE losses through dual ministerial principals and soft budget constraints.', 'दोहोरो स्वामित्व र अनुदान निर्भरताको प्रिन्सिपल–एजेन्ट विश्लेषण गरिएको ।'],
      ['Proposed centralized ownership unit, merit boards, IFRS audits, and exit rules.', 'एकीकृत स्वामित्व एकाइ, विज्ञ बोर्ड र खारेजी/साझेदारी विकल्प सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2446',
    subject: 'Administrative Theory & Public Ethics',
    marks: 5,
    sourceTitle: 'Nepal’s Administrative Reform Commissions (2013–2070) Comparative Lessons',
    sourcePath: HIST_PDF,
    en: {
      title: 'Why Nepal’s Administrative Reform Reports (2013, 2032, 2048, 2070) Gather Dust',
      question:
        'From the 2013 Acharya Commission and 2032 Bhekh Bahadur Thapa Commission to 2048 Girija Prasad Koirala and 2070 Kashi Raj Dahal commissions, Nepal diagnosed identical bureaucratic ills repeatedly. Why did implementation stall?',
      introduction:
        'Nepal suffers not from a shortage of reform blueprints, but from recurring failure to implement its own expert recommendations.',
      sections: [
        [
          '1. Four Recurring Implementation Blockers',
          'Reforms threatened entrenched ministry budgets and union patronage, cabinets changed before drafting statutory bills, and zero independent Reform Implementation Unit tracked compliance past Day 100.',
        ],
        [
          '2. Breaking the Shelf-Report Curse',
          'Bind new reform commissions to **Draft-Bill Deliverables** rather than essays, empower a statutory **Multi-Year Administrative Transformation Unit** under OPMCM reporting quarterly to Parliament’s State Affairs Committee.',
        ],
      ],
      conclusion:
        'Turning thick essay reports into pre-drafted amendment bills with quarterly parliamentary tracking finally moves reform from shelves to offices.',
    },
    ne: {
      title: 'प्रशासन सुधार आयोगका प्रतिवेदन (२०१३–२०७०) किन कार्यान्वयन हुँदैनन् ?',
      question:
        '२०१३ को टङ्कप्रसाद, २०३२ को भेषबहादुर, २०४८ को कोइराला र २०७० को काशीराज दाहाल आयोगहरूले उही समस्या औँल्याए पनि कार्यान्वयन शून्यप्रायः हुनुका कारण र समाधान लेख्नुहोस् ।',
      introduction:
        'नेपाली प्रशासन सुधारको इतिहासमा अध्ययन र प्रतिवेदनको अभाव कहिल्यै रहेन, केवल कार्यान्वयन इच्छाशक्ति र संस्थागत अनुगमनको खडेरी रह्यो ।',
      sections: [
        [
          '१. प्रतिवेदन थन्किनुका कारण',
          'मन्त्रालय र युनियनको निहित स्वार्थ, छिटो सरकार परिवर्तन र प्रतिवेदनलाई कानुनी मस्यौदामा रूपान्तरण गर्ने स्थायी कार्यान्वयन एकाइको अभाव मुख्य बाधक हुन् ।',
        ],
        [
          '२. कार्यान्वयन ग्यारेन्टी उपाय',
          'आयोगले निबन्ध होइन **सिधै ऐन संशोधन मस्यौदा** बुझाउने र राज्यव्यवस्था समितिमा त्रैमासिक प्रगति पेस गर्ने स्थायी **प्रशासनिक रूपान्तरण एकाइ** खडा गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'मस्यौदा–केन्द्रित प्रतिवेदन र संसदीय अनुगमनले मात्र आधा शताब्दीदेखिको प्रशासन सुधारको पर्खाइ अन्त्य गर्दछ ।',
    },
    rubric: [
      ['Referenced historical commissions accurately and pinpointed interest/turnover blocks.', 'ऐतिहासिक आयोगहरू र कार्यान्वयन अवरोधका कारण स्पष्ट पारिएको ।'],
      ['Proposed draft-bill deliverables plus Parliament-monitored Transformation Unit.', 'ऐन मस्यौदा र संसदीय अनुगमनसहित रूपान्तरण एकाइ सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2447',
    subject: 'Administrative Theory & Public Ethics',
    marks: 5,
    sourceTitle: 'Ethical Reasoning Frameworks — Utilitarian, Deontological & Virtue Ethics',
    sourcePath: GG_PDF,
    en: {
      title: 'Applying Utilitarian, Deontological & Virtue Ethics in Hard Discretionary Decisions',
      question:
        'During an emergency flood, a Municipal CAO must decide whether to breach strict tender timelines to deliver tarps instantly, or obey textbook rules slowly. Contrast Utilitarian, Deontological, and Virtue ethics in guiding civil servants.',
      introduction:
        'Ethical competence requires balancing compassion, rule fidelity, and moral character when statutes clash under crisis pressure.',
      sections: [
        [
          '1. Three Ethical Lenses',
          '**Deontology (Kant)**: Respect statutory due-process duties—never forge fake competitive bids. **Utilitarianism (Mill)**: Maximize lives saved—activate lawful emergency procurement clauses rapidly rather than stalling. **Virtue Ethics (Aristotle)**: Cultivate courageous integrity (*Nishtha*) transparently.',
        ],
        [
          '2. Lawful Synthesis',
          'A virtuous officer uses lawful **Public Procurement Act Section 66 Emergency Provisions**, records transparent price reasoning publicly, and invites immediate OAG audit—uniting rule integrity with humanitarian outcomes.',
        ],
      ],
      conclusion:
        'Lawful emergency exceptions combined with radical documentation harmonize ethical compassion and constitutional rule-of-law.',
    },
    ne: {
      title: 'प्रशासनिक विवेकाधिकारमा उपयोगितावाद, कर्तव्यवाद र सद्गुण नैतिकताको प्रयोग',
      question:
        'बाढीको आपत्कालीन अवस्थामा तुरुन्त राहत किन्ने कि नियमित ठेक्का प्रक्रिया कुर्ने भन्ने नैतिक दोधारमा उपयोगितावाद, कर्तव्यवाद (Deontology) र सद्गुण नैतिकताको सन्तुलित प्रयोग कसरी गर्ने ? लेख्नुहोस् ।',
      introduction:
        'सङ्कटको घडीमा कठोर नियम र मानवीय जीवनरक्षाबीच सन्तुलन मिलाउन बहु–आयामिक नैतिक विवेक आवश्यक पर्दछ ।',
      sections: [
        [
          '१. तीन नैतिक दृष्टिकोण',
          '**कर्तव्यवाद** ले नक्कली कागज नबनाउने शुद्ध नियम पालनामा जोड दिन्छ; **उपयोगितावाद** ले अधिकतम मानवीय जीवन बचाउने परिणाम हेर्छ; **सद्गुण नैतिकता** ले प्रशासकको निडर इमानदारी र विवेक खोज्छ ।',
        ],
        [
          '२. कानुनी–नैतिक समन्वय',
          'अवैध बाटो होइन, सार्वजनिक खरिद ऐन दफा ६६ को **कानुनी विशेष परिस्थिति प्रावधान** प्रयोग गरी बजार मूल्य अभिलेख र खुला सार्वजनिक विवरणसहित तुरुन्त राहत खरिद गर्नु तीनै नैतिकताको संगम हो ।',
        ],
      ],
      conclusion:
        'कानुनी आपत्कालीन अपवाद र पूर्ण पारदर्शी अभिलेखनले जीवनरक्षा र विधिको शासन एकसाथ जोगाउँछ ।',
    },
    rubric: [
      ['Distinguished Deontology, Utilitarianism, and Virtue ethics in administrative dilemmas.', 'तीन नैतिक सिद्धान्तको भेद स्पष्ट पारिएको ।'],
      ['Synthesized all three via lawful PPA Sec. 66 emergency clauses and open records.', 'खरिद ऐन दफा ६६ र पारदर्शी अभिलेखबाट समन्वय देखाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2448',
    subject: 'Administrative Theory & Public Ethics',
    marks: 10,
    sourceTitle: 'Michael Lipsky Street-Level Bureaucracy — Ward, Malpot & Hospital Frontlines',
    sourcePath: GG_PDF,
    en: {
      title: 'Applying Lipsky’s *Street-Level Bureaucracy* to Transform Nepal’s Service Counters',
      question:
        'Michael Lipsky argued that citizens experience government policy not through Parliament’s acts, but through front-line clerks, ward secretaries, nurses, and traffic cops exercising daily discretion. Analyze Nepali service counters through Lipsky’s lens.',
      introduction:
        'Whether a widow receives social security or a patient receives timely medicine depends heavily on front-line discretion under immense caseload pressure.',
      sections: [
        [
          '1. Street-Level Coping Mechanisms in Nepal',
          'Understaffed Malpot, Passport, and Ward counters face endless queues, prompting staff to **ration access via arbitrary lunch closures**, prioritize familiar brokers (*Chinya-Janya*), or stereotype rural applicants.',
          'Without clear digital protocols, frontline clerks become de facto lawmakers denying constitutional benefits informally.',
        ],
        [
          '2. Empowering & Disciplining Street-Level Officials',
          'Remove discretionary paper-hoarding via **Self-Service Citizen Kiosks & Pre-Validated Digital Checklists**.',
          'Rotate and protect frontline staff with **adequate staffing ratios, ergonomic seating, and shift breaks** so burnout no longer breeds hostility.',
          'Tie counter performance to **Instant QR Citizen Satisfaction Ratings** displayed live to senior supervisors.',
        ],
      ],
      conclusion:
        'Simplifying frontline workflows, automating eligibility checks, and rotating well-supported counter staff turns lipsky-style coping into courteous service.',
    },
    ne: {
      title: 'माइकल लिप्स्कीको ‘स्ट्रिट–लेभल ब्युरोक्रेसी’ र नेपालका मालपोत–वडा सेवा काउन्टर सुधार',
      question:
        'नागरिकले राज्यको नीति संसद्को किताबमा होइन, वडा, मालपोत, अस्पताल र ट्राफिक काउन्टरको व्यवहारमा अनुभव गर्दछन् भन्ने लिप्स्कीको सिद्धान्तबाट नेपाली अग्रपङ्क्ति सेवा सुधार्ने उपाय विवेचना गर्नुहोस् ।',
      introduction:
        'अग्रपङ्क्तिमा खटिने कर्मचारीको दैनिक तजबिजी व्यवहार र कार्यचापले नै नागरिकको नजरमा सरकारको छवि निर्माण गर्दछ ।',
      sections: [
        [
          '१. नेपाली काउन्टरमा ‘कोपिङ’ विकृति',
          'अत्यधिक भीड र कम जनशक्तिबीच कर्मचारीले चिनेजानेको वा बिचौलियालाई प्राथमिकता दिने, खाजाको बहानामा लामो समय काउन्टर छोड्ने र कागज नपुगेको भनी फर्काउने व्यवहार देखिन्छ ।',
        ],
        [
          '२. अग्रपङ्क्ति सशक्तीकरण र अनुगमन',
          'डिजिटल चेकलिस्ट र स्वचालित टोकनमार्फत अनावश्यक तजबिजी हटाई काउन्टर कर्मचारीलाई **पर्याप्त दरबन्दी, चक्रीय सरुवा र विश्राम व्यवस्था** दिइनुपर्छ ।',
          'हरेक काउन्टरमा नागरिकले स्क्यान गर्ने **तत्काल QR सन्तुष्टि मूल्याङ्कन** वरिष्ठ अधिकृतको ड्यासबोर्डसँग जोडिनुपर्छ ।',
        ],
      ],
      conclusion:
        'सरल डिजिटल प्रक्रिया र कर्मचारी–मैत्री काउन्टर व्यवस्थापनले अग्रपङ्क्ति सेवालाई सहज र सम्मानजनक बनाउँछ ।',
    },
    rubric: [
      ['Applied Lipsky’s rationing, discretion, and burnout coping concepts accurately.', 'लिप्स्कीको तजबिजी, रासनिङ र चाप व्यवहार स्पष्ट पारिएको ।'],
      ['Proposed digital checklists, ergonomic staffing rotation, and live QR citizen ratings.', 'डिजिटल चेकलिस्ट, चक्रीय खटाइ र QR मूल्याङ्कन सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2449',
    subject: 'Administrative Theory & Public Ethics',
    marks: 5,
    sourceTitle: 'Whistleblower Protection — Identity Encryption & False-Claim Screening',
    sourcePath: CORR_PDF,
    en: {
      title: 'Building Secure Encrypted Whistleblower Channels Without Inviting Malicious Harassment',
      question:
        'Honest clerks inside procurement and revenue offices fear retaliatory transfers if they expose corruption, while unverified anonymous letters (*Benami Ujuri*) paralyze honest officers. Design a balanced whistleblower safeguard.',
      introduction:
        'Effective anti-corruption channels must shield genuine insiders fiercely while filtering out vindictive blackmail.',
      sections: [
        [
          '1. Dual Failure',
          'Leaked whistleblower identities destroy loyal staff careers, whereas blank *Benami* complaints used as character-assassination weapons terrorize decision-makers.',
        ],
        [
          '2. Two-Way Encrypted Portal & Evidentiary Triage',
          'Operate an **End-to-End Encrypted CIAA/NVC Whistleblower Drop-Box** allowing anonymous two-way follow-up without exposing identities, enforce **statutory 5-year anti-retaliation transfer locks**, and summarily discard unsubstantiated complaints lacking documentary evidence (*screening out character smears*).',
        ],
      ],
      conclusion:
        'Encrypted two-way channels backed by evidentiary triage protect truth-tellers while shielding honest officers from smear campaigns.',
    },
    ne: {
      title: 'सूचक संरक्षण (Whistleblower Protection) र बेनामी उजुरीको दुरुपयोग नियन्त्रण',
      question:
        'भ्रष्टाचारको सूचना दिने इमानदार कर्मचारी प्रतिशोधको सिकार नहोऊन् र बदला लिने नियतको बेनामी उजुरीले इमानदार हाकिम नतर्सिऊन् भन्नका लागि सन्तुलित प्रणाली कसरी बनाउने ? लेख्नुहोस् ।',
      introduction:
        'सूचकको परिचय गोप्य नहुँदा भित्री भ्रष्टाचार बाहिर आउँदैन, तर प्रमाणरहित बेनामी उजुरीले निर्णय प्रक्रिया जाम गर्दछ ।',
      sections: [
        [
          '१. दोहोरो समस्या',
          'उजुरीकर्ताको नाम चुहावट हुँदा सरुवा–बदलाको डर र झुटा बेनामी उजुरीबाट इमानदार अधिकृतमा त्रास सिर्जना हुने समस्या छ ।',
        ],
        [
          '२. इन्क्रिप्टेड पोर्टल र प्रमाण–आधारित छानबिन',
          'अख्तियार/सतर्कता केन्द्रमा **दुई–तर्फी इन्क्रिप्टेड गोप्य पोर्टल** र सूचकमाथि ५ वर्षे प्रतिशोधी सरुवा निषेध गरिनुपर्छ; साथै प्रारम्भिक कागजी प्रमाण नभएको नितान्त चरित्रहत्या गर्ने उजुरी **तत्काल तामेली** गर्ने नियम राखिनुपर्छ ।',
        ],
      ],
      conclusion:
        'गोप्य इन्क्रिप्टेड प्रविधि र प्रारम्भिक प्रमाण छानबिनले इमानदार सूचक र इमानदार प्रशासक दुवैको रक्षा गर्दछ ।',
    },
    rubric: [
      ['Balanced whistleblower retaliation risks against malicious Benami smear campaigns.', 'प्रतिशोधी सरुवा र झुटा बेनामी उजुरीबीच सन्तुलन देखाइएको ।'],
      ['Proposed encrypted two-way drop-box, transfer protection, and evidentiary screening.', 'इन्क्रिप्टेड पोर्टल, सरुवा सुरक्षा र प्रमाण छानबिन सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2450',
    subject: 'Administrative Theory & Public Ethics',
    marks: 10,
    sourceTitle: 'New Public Service (Denhardt & Denhardt) — *"Serve, Rather Than Steer"*',
    sourcePath: GG_PDF,
    en: {
      title: 'Adapting Denhardt’s *New Public Service* ("Serve, Rather Than Steer") to Nepal’s Federal Democracy',
      question:
        'While New Public Management (NPM) treated citizens purely as commercial *customers*, Robert and Janet Denhardt’s *New Public Service (NPS)* insists bureaucrats must **serve empowered democratic citizens, not merely steer markets**. Contrast and apply NPS to Nepal.',
      introduction:
        'Public agencies cannot treat a flood victim or Dalit widow strictly like paying shoppers at a supermarket checkout.',
      sections: [
        [
          '1. Old Public Admin vs NPM vs New Public Service',
          '**Old PA** worshiped closed hierarchical control; **NPM** prized privatization and market efficiency (*Osborne & Gaebler*); **NPS** centers constitutional citizenship, shared public dialogue, and civic equity.',
        ],
        [
          '2. Operationalizing NPS in Nepal',
          'Embed **Deliberative Citizen Assemblies** in ward planning rather than closed-door consultant blueprints.',
          'Measure municipal success by **equitable human dignity indicators** (safe clean water in marginalized settlements) rather than purely profit margins or fee collection.',
          'Train civil servants in **collaborative public listening** so state authority derives from civic partnership.',
        ],
      ],
      conclusion:
        'Combining NPM digital efficiency tools with New Public Service democratic citizenship keeps Nepal’s bureaucracy both fast and profoundly humane.',
    },
    ne: {
      title: 'डेनहार्टको ‘नयाँ सार्वजनिक सेवा’ (New Public Service) र नेपालको लोकतान्त्रिक प्रशासन',
      question:
        'नयाँ सार्वजनिक व्यवस्थापन (NPM) ले नागरिकलाई केवल ‘ग्राहक’ मान्दा छुटेका संवैधानिक मूल्यहरूलाई डेनहार्टको ‘नयाँ सार्वजनिक सेवा’ (Serve, Rather Than Steer) ले कसरी पुनःस्थापित गर्दछ ? विश्लेषण गर्नुहोस् ।',
      introduction:
        'विपन्न, अपाङ्गता भएका वा सीमान्तकृत नागरिक राज्यका सेयरधनी नागरिक हुन्—बजारको क्रयशक्ति भएका सामान्य ग्राहक मात्र होइनन् ।',
      sections: [
        [
          '१. परम्परागत, NPM र NPS को तुलना',
          'परम्परागत प्रशासनले आदेशमा, NPM ले बजार र नाफामुखी दक्षतामा जोड दियो भने **नयाँ सार्वजनिक सेवा (NPS)** ले लोकतान्त्रिक नागरिकता, संवाद र सार्वजनिक हितलाई केन्द्रमा राख्दछ ।',
        ],
        [
          '२. नेपालमा NPS को प्रयोग',
          'परामर्शदाताको बन्द कोठाको योजनाभन्दा **नागरिक–संवादमा आधारित वडा योजना**, राजस्व नाफामात्र होइन **सीमान्तकृत बस्तीको सेवा पहुँच** मापन र सहकार्यशील जनमैत्री प्रशासनिक संस्कार विकास गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'NPM को कार्यदक्षता र NPS को लोकतान्त्रिक नागरिक संवेदनशीलताको समायोजन नै आधुनिक नेपाली प्रशासनको आदर्श मार्ग हो ।',
    },
    rubric: [
      ['Contrasted Old PA, NPM market-customer framing, and NPS citizen-democratic core.', 'परम्परागत, NPM र NPS बीचको दार्शनिक अन्तर स्पष्ट पारिएको ।'],
      ['Applied NPS to ward deliberative planning and equity-centered success metrics.', 'वडा संवाद र समतामूलक नतिजा सूचकमा प्रयोग देखाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2451',
    subject: 'Administrative Theory & Public Ethics',
    marks: 5,
    sourceTitle: 'Herbert Simon — Bounded Rationality & Satisficing in Budget Decisions',
    sourcePath: FIN_PDF,
    en: {
      title: 'Using Herbert Simon’s *Bounded Rationality* to Improve Ministry Budget Choices (LMBIS)',
      question:
        'Policymakers never possess infinite time or perfect data to pick mathematically optimal solutions (*Economic Man*). Explain Herbert Simon’s *Bounded Rationality* and how decision aids upgrade ministry LMBIS budgeting.',
      introduction:
        'Simon won the Nobel Prize by showing real administrators *satisfice*—picking good-enough choices inside cognitive, political, and time constraints.',
      sections: [
        [
          '1. Bounded Rationality in Jestha Budget Crunch',
          'Under intense Jestha deadlines, ministry planners recycle last year’s incremental budget lines (*satisficing*) rather than testing cost-benefit alternatives.',
        ],
        [
          '2. Expanding Rational Bounds via Decision Tools',
          'Pre-screen projects year-round inside the **National Project Bank**, integrate automated **unit-cost GIS benchmarks in LMBIS**, and separate strategic goal-setting from algorithmic feasibility screening.',
        ],
      ],
      conclusion:
        'Year-round Project Bank cost screening widens bounded cognitive horizons before Jestha budget compression hits.',
    },
    ne: {
      title: 'हर्बर्ट साइमनको ‘सीमित विवेकशीलता’ (Bounded Rationality) र मन्त्रालयको बजेट निर्णय सुधार',
      question:
        'प्रशासकसँग पूर्ण सूचना र अनन्त समय नहुने भएकाले उत्तमको सट्टा ‘सन्तोषजनक’ (Satisficing) विकल्प रोज्ने साइमनको सिद्धान्तअनुसार नेपालको LMBIS बजेट निर्णय कसरी सुधार्ने ? लेख्नुहोस् ।',
      introduction:
        'समय, तथ्याङ्क र राजनीतिक दबाबका सीमाभित्र निर्णय गर्नुपर्ने बाध्यतालाई हर्बर्ट साइमनले सीमित विवेकशीलता (Bounded Rationality) भनी व्याख्या गरे ।',
      sections: [
        [
          '१. बजेट निर्माणमा सीमित विवेकशीलता',
          'जेठको हतारोमा विकल्प तुलना गर्ने समय नपुग्दा मन्त्रालयले पोहोरकै बजेटमा अङ्क थपघट गरी कामचलाउ निर्णय (*Satisficing*) गर्ने गरेका छन् ।',
        ],
        [
          '२. विवेकशीलताको दायरा विस्तार',
          'बजेट समयअघि नै **राष्ट्रिय प्रोजेक्ट बैंक** बाट वर्षभरि प्राविधिक परीक्षण गरी **LMBIS प्रणालीमा मानक इकाइ लागत** जडान गरिँदा निर्णयको गुणस्तर उच्च बन्दछ ।',
        ],
      ],
      conclusion:
        'वर्षभरिको पूर्व–परीक्षण र डिजिटल लागत सन्दर्भले हतारो बजेट निर्माणको सीमिततालाई वैज्ञानिक निर्णयमा बदल्दछ ।',
    },
    rubric: [
      ['Defined Bounded Rationality and satisficing accurately during budget crunches.', 'सीमित विवेकशीलता र कामचलाउ निर्णय स्पष्ट पारिएको ।'],
      ['Proposed year-round Project Bank pre-screening and LMBIS unit-cost benchmarks.', 'वर्षभरि प्रोजेक्ट बैंक परीक्षण र LMBIS मानक लागत सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2452',
    subject: 'Administrative Theory & Public Ethics',
    marks: 5,
    sourceTitle: 'Thaler & Sunstein Nudge Theory — Behavioral Public Policy',
    sourcePath: GG_PDF,
    en: {
      title: 'Applying Behavioral *Nudge Theory* to Boost Tax Compliance & Road Safety in Nepal',
      question:
        'Coercive fines and threats often fail to change citizen behavior on littering, tax filing, or helmet use. Illustrate three low-cost *Nudges* (Thaler & Sunstein) Nepali public offices can deploy.',
      introduction:
        'Behavioral economics demonstrates that subtle choice architecture shapes compliance at a fraction of policing costs.',
      sections: [
        [
          '1. Three High-Impact Nepali Nudges',
          '**Social-Norm Tax Reminders**: SMS notices stating *"92% of taxpayers in your ward filed on time"* boost on-time IRD filings cheaply.',
          '**Pre-Filled Default Tax/SSF Forms**: Simplifying mobile one-click confirmation raises compliance.',
          '**Visual Road & Queue Nudges**: 3D crosswalk illusions near schools and color-coded painted floor lines at Malpot counters guide order intuitively.',
        ],
        [
          '2. Ethical Guardrails',
          'Nudges must preserve transparent opt-out freedom and never disguise coercive manipulation.',
        ],
      ],
      conclusion:
        'Behavioral SMS defaults and intuitive visual cues save enforcement manpower while raising voluntary civic compliance.',
    },
    ne: {
      title: 'थेलर र सनस्टिनको ‘नज सिद्धान्त’ (Nudge Theory) को कर र ट्राफिक सचेतनामा प्रयोग',
      question:
        'दण्ड–जरिवानाबाहेक नागरिकको व्यवहार सुधार्न प्रयोग गरिने ‘नज सिद्धान्त’ का तीन सस्ता र व्यावहारिक उदाहरण नेपालको कर र सडक सुरक्षा प्रशासनका लागि लेख्नुहोस् ।',
      introduction:
        'बाध्यता नलादी छनोटको ढाँचामा सूक्ष्म सुधार गरी नागरिकलाई सही निर्णयतर्फ प्रेरित गर्नु नै व्यवहारिक नज नीति हो ।',
      sections: [
        [
          '१. नेपालमा तीन व्यावहारिक नज उपाय',
          '**सामाजिक मान्यता SMS**: “तपाईँको वडाका ९२% करदाताले समयमै कर बुझाए” भन्ने सन्देशले स्वेच्छिक कर भुक्तानी बढाउँछ ।',
          '**प्रि–फिल्ड डिफल्ट फारम**: एक–क्लिक मोबाइल कर वा SSF नवीकरण र अस्पताल–काउन्टरमा **रङ्गीन भुइँ दिशा–रेखा तथा ३D जेब्राक्रस** ले बिना प्रहरी अनुशासन कायम गर्दछ ।',
        ],
        [
          '२. नैतिक सीमा',
          'नज नीति पारदर्शी र नागरिकको स्वतन्त्र छनोट हक नखोस्ने हुनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सस्तो व्यवहारिक सन्देश र सहज डिफल्ट डिजाइनले प्रहरी र जरिवानाको लागत घटाउँदै स्वैच्छिक अनुशासन बढाउँछ ।',
    },
    rubric: [
      ['Applied choice architecture without coercion via three concrete Nepal examples.', 'तीन व्यावहारिक नज उदाहरण स्पष्ट प्रस्तुत गरिएको ।'],
      ['Noted ethical transparency and freedom-preserving opt-out safeguards.', 'पारदर्शिता र छनोट स्वतन्त्रताको नैतिक सीमा उल्लेख गरिएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2453',
    subject: 'Administrative Theory & Public Ethics',
    marks: 10,
    sourceTitle: 'Zero-Based Budgeting (ZBB) vs Incremental Inertia in Ministry Red Books',
    sourcePath: FIN_PDF,
    en: {
      title: 'Breaking Incremental Red-Book Inertia With Periodic Zero-Based Budgeting (ZBB)',
      question:
        'Every fiscal year, ministries automatically carry forward obsolete committees, fuel quotas, and duplicate training line-items merely by adding 5%–10% to last year’s baseline. Examine how Zero-Based Budgeting (ZBB) cures this inertia.',
      introduction:
        'Incremental budgeting protects dying bureaucratic pet programs while starving emerging climate, health, and AI investments.',
      sections: [
        [
          '1. Pathology of Incremental Budgeting',
          'Program directors defend outdated budget headings reflexively because unspent savings get cut next year—driving wasteful Ashadh spending sprees.',
        ],
        [
          '2. Rotating 3-Year ZBB Review Protocol',
          'Full annual ZBB for all agencies creates heavy paperwork; instead adopt **Rolling 3-Year Sectoral ZBB Reviews** where each ministry justifies every program from zero (*status quo vs 20% cut vs expansion*) once every three years.',
          'Reward agencies that surrender redundant non-performing lines with **retained 25% modernization flex-grants** for IT or training upgrades.',
        ],
      ],
      conclusion:
        'Rolling three-year Zero-Based reviews paired with efficiency retention rewards trim zombie programs without overwhelming Jestha clerks.',
    },
    ne: {
      title: 'परम्परागत वृद्धिशील बजेट जडता तोड्न आवधिक शून्य–आधारित बजेट (ZBB)',
      question:
        'प्रत्येक वर्ष अघिल्लो सालको बजेटमा ५%–१०% थपेर औचित्य सकिएका समिति र खर्च निरन्तरता दिने प्रवृत्ति अन्त्य गर्न शून्य–आधारित बजेट (ZBB) कसरी उपयोगी हुन्छ ? विश्लेषण गर्नुहोस् ।',
      introduction:
        'पोहोरको बजेटलाई स्वतः आधार मान्ने वृद्धिशील पद्धतिले पुराना अनुत्पादक खर्च बचाएर नयाँ प्राथमिकताको स्रोत रोक्ने गर्दछ ।',
      sections: [
        [
          '१. वृद्धिशील बजेटको रोग',
          'बजेट बचत गरे अर्को साल काटिन्छ भन्ने डरले औचित्य सकिएका शीर्षकसमेत असारमा जसरी तसरी सिध्याउने विकृति बढेको छ ।',
        ],
        [
          '२. चक्रीय ३–वर्षे ZBB प्रणाली',
          'हरेक वर्ष सबैमा होइन, **चक्रीय ३–वर्षे विषयगत ZBB पुनरावलोकन** मार्फत प्रत्येक कार्यक्रमको आवश्यकता शून्यबाट प्रमाणित गरिनुपर्छ ।',
          'अनावश्यक खर्च कटौती गरी बचत देखाउने कार्यालयलाई **२५% रकम प्रविधि र क्षमता अभिवृद्धि कोष** मा उपयोग गर्न दिने प्रोत्साहन दिइनुपर्छ ।',
        ],
      ],
      conclusion:
        'चक्रीय ZBB परीक्षण र बचत प्रोत्साहनले अनुत्पादक खर्च कटौती गर्दै वास्तविक प्राथमिकतामा पुँजी रकमान्तर सम्भव बनाउँछ ।',
    },
    rubric: [
      ['Critiqued incremental baseline entitlement and waste-encouraging budget cuts.', 'वृद्धिशील जडता र खर्च सिध्याउने मनोवृत्तिको आलोचना गरिएको ।'],
      ['Proposed rolling 3-year ZBB reviews plus 25% efficiency retention rewards.', 'चक्रीय ३–वर्षे ZBB र २५% बचत प्रोत्साहन सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2454',
    subject: 'Administrative Theory & Public Ethics',
    marks: 5,
    sourceTitle: 'Dwight Waldo — Democratic Administration vs Neutral Technocracy',
    sourcePath: SO_PDF,
    en: {
      title: 'Dwight Waldo’s Challenge: Reconciling Bureaucratic Efficiency with Democratic Justice',
      question:
        'Dwight Waldo challenged classical theorists by arguing public administration is inherently political and moral—not value-neutral engineering. How should Nepali civil servants reconcile efficiency with constitutional inclusion?',
      introduction:
        'Pure efficiency devoid of constitutional equity might build highways quickly over indigenous burial sites or ignore remote Karnali clinics.',
      sections: [
        [
          '1. Myth of Value-Free Neutrality',
          'When deciding which rural clinic receives medicines first or how inclusive quotas operate, administrators inevitably allocate social values.',
        ],
        [
          '2. Democratic–Constitutional Balance',
          'Practice **partisan neutrality** (never serving political parties) alongside fierce **constitutional commitment** to Article 42 social justice, human dignity, and participatory transparency.',
        ],
      ],
      conclusion:
        'True professionalism serves democratic constitutional values without ever bending to partisan electioneering.',
    },
    ne: {
      title: 'ड्वाइट वाल्डोको लोकतान्त्रिक प्रशासन: कार्यदक्षता र संवैधानिक सामाजिक न्यायबीच सन्तुलन',
      question:
        'सार्वजनिक प्रशासन मूल्य–निरपेक्ष यान्त्रिक विज्ञान मात्र होइन, यो लोकतान्त्रिक मूल्यसँग अभिन्न हुन्छ भन्ने वाल्डोको विचारअनुसार नेपाली कर्मचारीले दक्षता र समावेशीकरण कसरी जोड्ने ? लेख्नुहोस् ।',
      introduction:
        'नाफा र गतिको नाममा संविधानको सामाजिक न्याय र पिछडिएका क्षेत्रको अधिकार छुटाउने प्रशासन लोकतान्त्रिक बन्न सक्दैन ।',
      sections: [
        [
          '१. मूल्य–निरपेक्षताको भ्रम',
          'कुन बस्तीमा पहिले बाटो वा औषधि पुर्याउने भन्ने निर्णयमै सामाजिक प्राथमिकता र नैतिक मूल्य निहित हुन्छन् ।',
        ],
        [
          '२. दलीय तटस्थता तर संवैधानिक प्रतिबद्धता',
          'कर्मचारी **दलीय राजनीतिप्रति पूर्ण तटस्थ** रहँदै संविधानको **समावेशी न्याय (धारा ४२), मानव मर्यादा र जनसहभागिताप्रति सक्रिय प्रतिबद्ध** हुनुपर्दछ ।',
        ],
      ],
      conclusion:
        'दलीय पक्षपातबिनाको संवैधानिक संवेदनशीलताले प्रशासनलाई छिटो र न्यायपूर्ण दुवै बनाउँछ ।',
    },
    rubric: [
      ['Distinguished partisan neutrality from constitutional value neutrality per Waldo.', 'दलीय तटस्थता र संवैधानिक मूल्यबीचको भिन्नता देखाइएको ।'],
      ['Integrated efficiency metrics with Article 42 inclusion and democratic dialogue.', 'कार्यदक्षता र धारा ४२ समावेशीकरणको समन्वय सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2455',
    subject: 'Administrative Theory & Public Ethics',
    marks: 5,
    sourceTitle: 'Herzberg Two-Factor Theory — Remote Hill Retention of Subbas & Officers',
    sourcePath: CS_PDF,
    en: {
      title: 'Retaining Civil Servants in Karnali & Rural Palikas Using Herzberg’s Two-Factor Theory',
      question:
        'Cash hardship allowances alone fail to keep Section Officers and doctors stationed in remote mountain districts. Explain why using Frederick Herzberg’s *Hygiene vs Motivator* theory.',
      introduction:
        'Herzberg demonstrated that fixing basic discomfort prevents dissatisfaction (*Hygiene*), yet genuine commitment stems from growth and recognition (*Motivators*).',
      sections: [
        [
          '1. Hygiene Failures in Remote Districts',
          'Leaking staff quarters, absent internet, weak spousal/school facilities, and unreliable health evacuation destroy baseline *Hygiene*—driving instant transfer lobbying regardless of remote *Bhatta*.',
        ],
        [
          '2. Combining Hygiene Basics with Career Motivators',
          'Secure **solar-heated safe staff housing & family schooling stipends** (*Hygiene*), then unlock **guaranteed fast-track foreign scholarships, research grants, and rapid promotion marks** (*Motivators*) upon completing full 2-year hardship service.',
        ],
      ],
      conclusion:
        'Pairing decent staff quarters with prestigious scholarship and promotion motivators turns hardship postings into sought-after leadership rungs.',
    },
    ne: {
      title: 'हर्जबर्गको दुई–तत्त्व सिद्धान्तअनुसार दुर्गममा कर्मचारी टिकाउने रणनीति',
      question:
        'दुर्गम भत्ता थप्दा पनि कर्णाली र हिमाली पालिकामा अधिकृत तथा चिकित्सक नटिक्नुको कारण हर्जबर्गको ‘आधारभूत (Hygiene) र उत्प्रेरक (Motivator) तत्त्व’ का आधारमा विश्लेषण गर्नुहोस् ।',
      introduction:
        'नगद भत्ताले असुरक्षित आवास र वृत्ति अनिश्चितताको क्षतिपूर्ति गर्न नसक्दा दुर्गम खटाइ सधैँ सरुवाको दौडमा बदलिन्छ ।',
      sections: [
        [
          '१. दुर्गममा आधारभूत (Hygiene) कमजोरी',
          'सुरक्षित आवास, इन्टरनेट, बालबच्चाको शिक्षा र स्वास्थ्य सुरक्षा नहुँदा भत्ताले मात्र असन्तुष्टि रोक्न सक्दैन ।',
        ],
        [
          '२. आवास सुरक्षा र वृत्ति उत्प्रेरकको संयोजन',
          'पहिलो चरणमा **सुरक्षित कर्मचारी आवास र पारिवारिक शिक्षा भत्ता** (Hygiene) सुनिश्चित गरी २ वर्षे दुर्गम सेवापछि **निश्चित वैदेशिक छात्रवृत्ति र बढुवा प्राथमिकता** (Motivator) दिइनुपर्छ ।',
        ],
      ],
      conclusion:
        'सुरक्षित आवास र निश्चित वृत्ति उत्प्रेरणा जोडिँदा दुर्गम सेवा सजाय होइन आकर्षक अवसर बन्दछ ।',
    },
    rubric: [
      ['Separated Hygiene (housing/schools) from Motivators (growth/scholarships) cleanly.', 'हाइजिन र उत्प्रेरक तत्त्व स्पष्ट छुट्याइएको ।'],
      ['Recommended safe housing plus guaranteed scholarships/promotion credits after 2 years.', 'सुरक्षित आवास र २ वर्षे दुर्गम सेवापछिको छात्रवृत्ति/बढुवा सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2456',
    subject: 'Administrative Theory & Public Ethics',
    marks: 10,
    sourceTitle: 'Mark Moore Strategic Triangle — Creating Public Value in Utilities & Palikas',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Applying Mark Moore’s *Public Value Strategic Triangle* to Nepali Municipal & Utility Management',
      question:
        'Public managers often focus purely on budget absorption while missing whether citizens actually value the outcome. Explain Harvard scholar Mark Moore’s *Strategic Triangle* and apply it to turning around a Nepali public service.',
      introduction:
        'Mark Moore reframed public managers from passive rule-clerks into active creators of measurable *Public Value*.',
      sections: [
        [
          '1. Three Vertices of the Strategic Triangle',
          '**Public Value**: Defining genuine citizen benefit (e.g., 24/7 safe municipal water or fast reliable NEA power).',
          '**Authorizing Environment**: Sustaining democratic legitimacy across mayors, municipal councils, media, and regulators.',
          '**Operational Capacity**: Building the staff, IT systems, and budget reserves needed to actually deliver on promises.',
        ],
        [
          '2. Applying the Triangle (NEA / Municipal Example)',
          'During NEA’s load-shedding turnaround, management aligned all three vertices: cutting 18-hour blackouts (**Public Value**), earning Cabinet/citizen backing against industrial defaulters (**Authorizing Environment**), and tightening feeder discipline & leakage raids (**Operational Capacity**).',
        ],
      ],
      conclusion:
        'Requiring every ministry program to align clear Public Value, political-civic Authorization, and Operational Capacity ends hollow vanity projects.',
    },
    ne: {
      title: 'मार्क मूरको ‘सार्वजनिक मूल्य रणनीतिक त्रिकोण’ र नेपाली सार्वजनिक सेवा रूपान्तरण',
      question:
        'बजेट खर्च प्रतिशतभन्दा नागरिकको वास्तविक जीवनमा थपिने मूल्य मापन गर्ने मार्क मूरको रणनीतिक त्रिकोण (Public Value, Authorizing Environment, Operational Capacity) नेपालको सार्वजनिक निकाय सुधारमा कसरी लागू हुन्छ ?',
      introduction:
        'मार्क मूरले सार्वजनिक प्रशासकलाई नियमको रक्षक मात्र नभई नागरिकका लागि ठोस ‘सार्वजनिक मूल्य’ सिर्जना गर्ने उद्यमीका रूपमा परिभाषित गरेका छन् ।',
      sections: [
        [
          '१. रणनीतिक त्रिकोणका तीन कुना',
          '**सार्वजनिक मूल्य**: नागरिकले पाउने वास्तविक लाभ (जस्तै नियमित बिजुली वा सफा खानेपानी); **अनुमति वातावरण (Authorizing Environment)**: संसद्, मेयर, नागरिक र नियामकको समर्थन; **सञ्चालन क्षमता**: दक्ष कर्मचारी, प्रविधि र वित्तीय स्रोत ।',
        ],
        [
          '२. नेपालमा व्यावहारिक प्रयोग',
          'लोडसेडिङ अन्त्यमा १८ घण्टा अँध्यारो हटाउनु (सार्वजनिक मूल्य), सरकार र जनताको भरोसा जुटाउनु (अनुमति वातावरण) र चुहावट नियन्त्रण तथा ग्रिड अनुशासन कडा पार्नु (सञ्चालन क्षमता) तीनै कुनाको सन्तुलनको सफल उदाहरण हो ।',
        ],
      ],
      conclusion:
        'यी तीनै कुनाको सन्तुलन जाँचेर मात्र आयोजना स्वीकृत गर्दा अनुत्पादक देखावटी खर्च रोकिन्छ ।',
    },
    rubric: [
      ['Defined all three vertices of Moore’s Strategic Triangle accurately.', 'रणनीतिक त्रिकोणका तीनै कुना स्पष्ट परिभाषित गरिएको ।'],
      ['Applied all three concretely to a Nepali utility turnaround such as NEA/water.', 'लोडसेडिङ अन्त्य वा खानेपानी सुधारमा तीनै कुना लागू गरिएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2457',
    subject: 'Administrative Theory & Public Ethics',
    marks: 5,
    sourceTitle: 'Regulatory Capture (George Stigler) — Protecting Regulators from Lobbyists',
    sourcePath: CORR_PDF,
    en: {
      title: 'Diagnosing & Preventing *Regulatory Capture* in Nepal’s Economic Ministries',
      question:
        'Nobel laureate George Stigler warned that regulators often end up serving the very cartels they were created to police (*Regulatory Capture*). Cite Nepali symptoms and structural defenses.',
      introduction:
        'When sugar importers, transport syndicates, or telecom giants write ministry tariffs behind closed doors, citizens pay hidden cartel rents.',
      sections: [
        [
          '1. Channels of Capture in Nepal',
          'Concentrated industry associations lobby poorly staffed ministry desks continuously, offer post-retirement advisory seats (*revolving door*), and bury pro-consumer reports.',
        ],
        [
          '2. Anti-Capture Safeguards',
          'Enforce **2-Year Post-Retirement Lobbying Cooling-Off**, publish **mandatory Stakeholder Meeting Logs**, fund independent **Consumer–Academic Technical Advisors** on tariff boards, and rotate regulatory inspectors unpredictably.',
        ],
      ],
      conclusion:
        'Cooling-off rules, open meeting logs, and funded consumer voices keep Nepal’s regulators serving households rather than cartels.',
    },
    ne: {
      title: 'जर्ज स्टिग्लरको ‘नियामकीय कब्जा’ (Regulatory Capture) र आर्थिक मन्त्रालयमा सुरक्षा कवच',
      question:
        'नियामक निकायहरू बिस्तारै तिनै उद्योग वा सिन्डिकेटको हित रक्षक बन्ने ‘नियामकीय कब्जा’ को समस्या नेपाली प्रशासनमा कसरी देखिन्छ र यसबाट जोगिने उपाय के हुन् ? लेख्नुहोस् ।',
      introduction:
        'संगठित व्यापारिक स्वार्थसमूहको निरन्तर दबाबले छरिएका आम उपभोक्ताको आवाज थिचिँदा नियामक निकाय कार्टेलको रक्षक बन्न पुग्छन् ।',
      sections: [
        [
          '१. नेपालमा कब्जाका लक्षण',
          'भन्सार, यातायात, चिनी वा बैंक नियमनका निर्णयमा स्वार्थसमूहको पहुँच, अवकाशपछि तिनै संस्थामा सल्लाहकार जाने (*Revolving Door*) र उपभोक्ता अध्ययन लुकाइनु मुख्य लक्षण हुन् ।',
        ],
        [
          '२. प्रतिरोधी कवचहरू',
          'अवकाशपछि **२ वर्षे स्वार्थसमूह नियुक्ति बन्देज**, स्वार्थसमूहसँगको **बैठक विवरण सार्वजनिक लग**, महसुल बोर्डमा **विज्ञ उपभोक्ता प्रतिनिधि** र निरीक्षकको अनपेक्षित चक्रीय सरुवा लागू गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'कुलिङ–अफ अवधि र खुला बैठक अभिलेखले नियामकहरूलाई स्वार्थसमूहको प्रभावबाट स्वतन्त्र राख्दछ ।',
    },
    rubric: [
      ['Applied Stigler’s Regulatory Capture and revolving-door dynamics cleanly.', 'नियामकीय कब्जा र रिभल्भिङ डोर गतिशीलता देखाइएको ।'],
      ['Proposed 2-yr cooling-off, open lobbyist meeting logs, and consumer seats.', '२ वर्षे कुलिंग–अफ, बैठक लग र उपभोक्ता प्रतिनिधित्व सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2458',
    subject: 'Administrative Theory & Public Ethics',
    marks: 10,
    sourceTitle: 'Design Thinking & Citizen Journey-Mapping for Zero-Broker Bureaucracy',
    sourcePath: GG_PDF,
    en: {
      title: 'Using *Design Thinking* & Citizen Journey-Mapping to Dismantle Paper Red Tape',
      question:
        'Opening a small cottage clinic or securing a duplicate land certificate still forces citizens across seven scattered counters and *Bichauliya* stalls. Explain how public administrators can use Design Thinking to redesign service workflows.',
      introduction:
        'Public procedures fail because clerks design forms around internal registry ledgers rather than walking through the citizen’s actual five-day ordeal.',
      sections: [
        [
          '1. Inside-Out vs Citizen-Out Design',
          'Traditional ministries slap online PDFs atop broken offline stamps without removing redundant signatures or middlemen.',
        ],
        [
          '2. Five-Step Administrative Design Thinking',
          '**Empathize & Shadow**: Secretaries anonymously walk or shadow elderly villagers through Malpot/DoTM lines to spot humiliating hurdles.',
          '**Journey-Map & Prune**: Delete duplicate notarizations, stamp fees, and inter-office paper forwarding using existing NID APIs.',
          '**Prototype & Test**: Pilot unified single-counter hubs in two wards for 30 days, refine UX based on illiterate users’ feedback, then scale nationwide.',
        ],
      ],
      conclusion:
        'Shadowing real citizens and pruning dead steps before writing software eliminates *Bichauliya* middlemen permanently.',
    },
    ne: {
      title: 'बिचौलियामुक्त प्रशासनका लागि ‘डिजाइन थिङ्किङ’ र नागरिक यात्रा–नक्साङ्कन (Journey-Mapping)',
      question:
        'कागजी झन्झट र सातवटा फाँट घुम्नुपर्ने बाध्यता नघटाई केवल अनलाइन फारम थप्दैमा सेवा सहज हुँदैन । सेवा प्रवाह पुनर्संरचना गर्न ‘डिजाइन थिङ्किङ’ कसरी प्रयोग गर्ने ? व्याख्या गर्नुहोस् ।',
      introduction:
        'आन्तरिक दर्ता–चलानीको सुविधाका लागि बनाइएका प्रक्रियालाई नागरिकको आँखाबाट पुनःडिजाइन गर्नु नै डिजाइन थिङ्किङको सार हो ।',
      sections: [
        [
          '१. भित्री–मुखी र नागरिक–मुखी प्रक्रियाको भेद',
          'पुराना अनावश्यक सही, छाप र सिफारिस नकाटी सफ्टवेयर बनाउँदा डिजिटल झन्झट झन् बढ्न सक्छ ।',
        ],
        [
          '२. प्रशासनिक डिजाइन थिङ्किङका चरण',
          '**सहानुभूति र स्थलगत अवलोकन**: वरिष्ठ अधिकारीले सामान्य सेवाग्राही बनेर लाइनको सास्ती अनुभव गर्ने; **यात्रा नक्साङ्कन**: दोहोरिने नोटरी र कागज हटाउने; **पाइलट परीक्षण**: दुई वडामा एकद्वार डेस्कको ३० दिने परीक्षण गरी देशभर विस्तार गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'सफ्टवेयर बनाउनुअगावै अनावश्यक पाइला काट्ने डिजाइन थिङ्किङले सेवा काउन्टरलाई साँच्चै सरल र बिचौलियामुक्त बनाउँछ ।',
    },
    rubric: [
      ['Critiqued slapping digital forms onto unpruned redundant paper workflows.', 'अनावश्यक चरण नघटाई डिजिटल मात्र थप्ने कमजोरी देखाइएको ।'],
      ['Detailed Empathize-Shadow, Journey-Map pruning, and 30-day ward prototyping.', 'अवलोकन, यात्रा–नक्साङ्कन र पाइलट परीक्षण चरण दिइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2459',
    subject: 'Administrative Theory & Public Ethics',
    marks: 5,
    sourceTitle: 'Kurt Lewin’s Unfreeze–Change–Refreeze Model — Paperless Transition',
    sourcePath: GG_PDF,
    en: {
      title: 'Managing Staff Resistance to Digital E-Office Migration Using Kurt Lewin’s 3-Step Model',
      question:
        'Even after ministries buy GIOMS e-office software, clerks silently print emails back onto physical files out of habit and fear. Apply Kurt Lewin’s *Unfreeze–Change–Refreeze* framework to lock digital habits.',
      introduction:
        'Buying computers fails if organizational psychology remains anchored in paper-register prestige.',
      sections: [
        [
          '1. Why Old Habits Snap Back',
          'Senior staff worry digital trails expose slow desks, while mid-career clerks fear embarrassing tech typos.',
        ],
        [
          '2. Lewin’s Three Behavioral Phases',
          '**Unfreeze**: Explain transparently how e-files protect honest clerks from lost-file blame; **Change**: Deploy peer "Digital Buddies" and dual run for 60 days; **Refreeze**: Legally disable physical *Tippani* registries and reward 100%-paperless divisions.',
        ],
      ],
      conclusion:
        'Structured psychological unfreezing plus hard paper-register retirement makes e-office adoption irreversible.',
    },
    ne: {
      title: 'कर्ट लेविनको ‘अनफ्रिज–चेन्ज–रिफ्रिज’ मोडल र पेपरलेस ई–अफिस रूपान्तरण',
      question:
        'सरकारी कार्यालयमा ई–अफिस सफ्टवेयर जडान भए पनि कर्मचारीले इमेल प्रिन्ट गरेर पुरानै कागजी फाइल चलाउने प्रवृत्ति बदल्न लेविनको ३–चरणीय परिवर्तन मोडल कसरी लागू गर्ने ? लेख्नुहोस् ।',
      introduction:
        'प्रविधि खरिद मात्रैले कार्यसंस्कृति बदलिँदैन; कर्मचारीको डर र पुरानो बानी बदल्न मनोवैज्ञानिक परिवर्तन व्यवस्थापन जरुरी हुन्छ ।',
      sections: [
        [
          '१. पुरानै बानीमा फर्कने कारण',
          'डिजिटल लगमा ढिलासुस्ती देखिने डर र प्राविधिक त्रुटिको लाजले कर्मचारी कागजी ढड्डामै रमाउने गर्दछन् ।',
        ],
        [
          '२. लेविनका तीन चरण',
          '**अनफ्रिज**: ई–फाइलले इमानदार कर्मचारीलाई फाइल हराउने दोषबाट बचाउँछ भनी बुझाउने; **चेन्ज**: ६० दिन सहकर्मी ‘डिजिटल साथी’ तालिम दिने; **रिफ्रिज**: भौतिक दर्ता–चलानी बन्द गरी पूर्ण पेपरलेस शाखालाई पुरस्कृत गर्ने ।',
        ],
      ],
      conclusion:
        'सकारात्मक सहकर्मी सिकाइ र कागजी दर्ताको औपचारिक अन्त्यले ई–अफिस रूपान्तरणलाई स्थायी बनाउँछ ।',
    },
    rubric: [
      ['Identified psychological fear behind re-printing digital files back onto paper.', 'ई–फाइल पुनः प्रिन्ट गर्ने मनोवैज्ञानिक डर देखाइएको ।'],
      ['Applied Unfreeze, peer-buddy Change, and paper-disablement Refreeze cleanly.', 'अनफ्रिज, डिजिटल साथी र भौतिक दर्ता बन्द रिफ्रिज सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2460',
    subject: 'Administrative Theory & Public Ethics',
    marks: 5,
    sourceTitle: 'Edgar Schein Organizational Culture — Dismantling *Bholi-Bad* (Procrastination)',
    sourcePath: GG_PDF,
    en: {
      title: 'Diagnosing & Shifting Nepal’s *Bholi-Bad* Culture via Edgar Schein’s Culture Model',
      question:
        'Edgar Schein categorized organizational culture into visible *Artifacts*, *Espoused Values*, and deep *Underlying Assumptions*. Use Schein’s triad to explain why slogans against *Bholi-Bad* ("Come Tomorrow") fail.',
      introduction:
        'Citizens encounter framed integrity posters on office walls (*Espoused Values*) right above clocks watching staff ignore waiting queues (*Underlying Assumptions*).',
      sections: [
        [
          '1. Culture Disconnect Across Schein’s Triad',
          '**Artifacts**: Crowded benches, dusty files; **Espoused Values**: Citizen Charter slogans; **Deep Assumptions**: *"Delay demonstrates power; quick files invite bribe suspicion."* That hidden assumption nullifies posters.',
        ],
        [
          '2. Rewiring Deep Assumptions',
          'Reward **Fastest Lawful Clearance Heroes** openly at Civil Service Day, tie leaders’ promotion to queue-time reduction, and replace intimidating office counters with open glass desks.',
        ],
      ],
      conclusion:
        'Rewiring hidden status assumptions—not hanging fresh motto boards—uproots *Bholi-Bad* procrastination.',
    },
    ne: {
      title: 'एड्गर साइनको सङ्गठनात्मक संस्कृति तह र प्रशासनमा ‘भोलिवाद’ अन्त्य',
      question:
        'भित्तामा ‘आजको काम आजै’ लेखिए पनि व्यवहारमा ‘भोलि आउनुस्’ चल्ने विरोधाभासलाई एड्गर साइनको तीन–तह संस्कृति (Artifacts, Espoused Values, Underlying Assumptions) बाट विश्लेषण गर्नुहोस् ।',
      introduction:
        'सङ्गठनको देखिने नारा होइन, भित्र जरा गाडेको अघोषित मान्यताले नै कर्मचारीको वास्तविक व्यवहार तय गर्दछ ।',
      sections: [
        [
          '१. तीन तहको विरोधाभास',
          '**दृश्य (Artifacts)**: थुप्रिएका फाइल र भीड; **घोषित मूल्य (Espoused)**: बडापत्रका नारा; **भित्री गहिरो मान्यता**: “छिटो काम गरे शङ्का हुन्छ, झुलाए शक्ति देखिन्छ” भन्ने गलत सोचाइ मुख्य बाधक हो ।',
        ],
        [
          '२. गहिरो मान्यता परिवर्तन',
          'निजामती दिवसमा **छिटो कानुनी फर्स्योट गर्ने नायक** लाई सम्मान गर्ने, खुला पारदर्शी सिसा काउन्टर राख्ने र सेवा समय घटेको आधारमा पदोन्नति अङ्क दिइनुपर्छ ।',
        ],
      ],
      conclusion:
        'अघोषित शक्ति–मनोविज्ञान बदलेर गतिशील कार्यसम्पादनलाई पुरस्कृत गर्दा मात्र भोलिवाद जरैदेखि उखेलिन्छ ।',
    },
    rubric: [
      ['Mapped Schein’s Artifacts, Espoused Values, and hidden Assumptions accurately.', 'साइनका तीन सांस्कृतिक तह स्पष्ट पारिएको ।'],
      ['Targeted underlying fear/power assumptions with open counters and speed incentives.', 'भित्री मान्यता बदल्ने खुला काउन्टर र गति पुरस्कार सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2461',
    subject: 'Administrative Theory & Public Ethics',
    marks: 5,
    sourceTitle: 'Evidence-Based Policymaking (EBPM) — Pilot Before National Rollout',
    sourcePath: SO_PDF,
    en: {
      title: 'Embedding Evidence-Based Policymaking (EBPM) & Randomized Pilots Before Nationwide Laws',
      question:
        'Nepal repeatedly announces nationwide cash grants, curriculum shifts, or agro-subsidies overnight without pilot testing—wasting billions on unworkable designs. Explain how EBPM pilots fix policy design.',
      introduction:
        'Testing new public programs on 10 representative municipalities before spending across all 753 units turns costly national blunders into cheap fast lessons.',
      sections: [
        [
          '1. Cost of Unpiloted Megaprojects',
          'Untested school reforms or uncalibrated input subsidies crash against hill logistics only after Rs. 10 billion is committed.',
        ],
        [
          '2. Nepal Evidence & Evaluation Lab',
          'Mandate **3–6 Month Randomized Control / Pilot Trials** evaluated jointly with TU/KU policy researchers on major new welfare or agro programs, publishing raw failure lessons before national scale-up.',
        ],
      ],
      conclusion:
        'Small empirical pilots paired with honest failure reviews save billions while ensuring scaled laws actually work in Tarai and Himalayan wards.',
    },
    ne: {
      title: 'प्रमाण–आधारित नीतिनिर्माण (EBPM) र देशव्यापी विस्तारअघि पाइलट परीक्षण',
      question:
        'कुनै पाइलट परीक्षणबिना नै देशभर एकैचोटि ठूला अनुदान र पाठ्यक्रम लागू गर्दा अर्बौँ खेर जाने प्रवृत्ति रोक्न प्रमाण–आधारित नीतिनिर्माण (EBPM) र नमुना परीक्षण कसरी अनिवार्य गर्ने ? लेख्नुहोस् ।',
      introduction:
        '७५३ स्थानीय तहमा एकैपटक लागू गरेर असफल हुनुभन्दा १०–१५ पालिकामा वैज्ञानिक परीक्षण गरी कमजोरी सच्याउनु बुद्धिमानी शासन हो ।',
      sections: [
        [
          '१. अपरिपक्व विस्तारको लागत',
          'पहाड–तराईको भौगोलिक र व्यावहारिक असर नजाँची घोषणा गरिने कार्यक्रम कार्यान्वयन चरणमै अलपत्र पर्ने गरेका छन् ।',
        ],
        [
          '२. पाइलट परीक्षण र विश्वविद्यालय सहकार्य',
          'सबै नयाँ कल्याणकारी वा कृषि कार्यक्रम देशभर लैजानुअघि विश्वविद्यालय अनुसन्धानकर्तासँग मिलेर **३–६ महिने नियन्त्रित पाइलट परीक्षण (RCT/Pilot)** गरी प्रमाणित नतिजापछि मात्र विस्तार गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'वैज्ञानिक पाइलट परीक्षण र खुला नतिजा समीक्षाले नीतिको असफलता लागत घटाएर वास्तविक प्रभाव बढाउँछ ।',
    },
    rubric: [
      ['Critiqued overnight 753-unit policy rollouts without regional validation.', 'पाइलटबिना देशव्यापी विस्तारको जोखिम देखाइएको ।'],
      ['Proposed 3-6 month university-evaluated pilots before national appropriations.', 'विश्वविद्यालय–सहकार्य पाइलट परीक्षण सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2462',
    subject: 'Administrative Theory & Public Ethics',
    marks: 10,
    sourceTitle: 'Elinor Ostrom — Tragedy of the Commons vs Self-Governing Communities',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Preventing the *Tragedy of the Commons* in Nepal’s Irrigation Canals & Highland Pastures',
      question:
        'Garrett Hardin argued shared resources inevitably collapse without state nationalization or privatization (*Tragedy of the Commons*), yet Elinor Ostrom proved rural Nepalis govern *Kulo* canals and pastures sustainably. Extract Ostrom’s design rules for municipal commons.',
      introduction:
        'Nepal’s farmer-managed irrigation systems (FMIS) inspired Nobel laureate Elinor Ostrom’s landmark refutation of top-down state control.',
      sections: [
        [
          '1. Why State Takeover Often Backfires',
          'Replacing local *Chheralo* canal guards with distant government overseers destroys mutual trust, letting upstream irrigators hoard water shamelessly (*free-riding*).',
        ],
        [
          '2. Applying Ostrom’s Rules to Modern Commons',
          'Guarantee **Clear Boundary & Membership Rules** for pastures, forests, and community Wi-Fi/parks.',
          'Preserve **Graduated Local Sanctions & Proportional Cost-Benefit Rules**—never subsidizing free concrete fixes without member labor contribution.',
          'Protect **Nested Self-Governance Rights** in municipal bylaws so mayors back rather than override indigenous *Badghar, Mukhiya, and Guthi* assemblies.',
        ],
      ],
      conclusion:
        'Respecting Ostrom’s community self-governance inside local bylaws keeps shared pastures, forests, and canals thriving sustainably.',
    },
    ne: {
      title: '‘साझा सम्पत्तिको त्रासदी’ र एलिनोर ओस्ट्रोमको स्व–शासित सामुदायिक मोडल (नेपाली कुलो र चरिचरन)',
      question:
        'साझा स्रोत कि त निजीकरण कि सरकारीकरण गर्नुपर्छ भन्ने हार्डिनको तर्कलाई नेपालकै किसान–सञ्चालित कुलो प्रणालीबाट चुनौती दिएकी एलिनोर ओस्ट्रोमका सिद्धान्त स्थानीय स्रोत संरक्षणमा कसरी प्रयोग गर्ने ?',
      introduction:
        'नेपालको परम्परागत राजकुलो र सामुदायिक वन प्रणालीले सामुदायिक स्व–शासन राज्य वा बजारभन्दा दिगो हुन सक्छ भन्ने विश्वव्यापी प्रमाण प्रस्तुत गरेको छ ।',
      sections: [
        [
          '१. सरकारी हस्तक्षेप किन असफल हुन्छ ?',
          'स्थानीय कुरुवा र सामाजिक नियम हटाएर सरकारी कर्मचारी मात्र राख्दा माथिल्लो टोलले पानी थुन्ने (*Free-Riding*) प्रवृत्ति बढ्दछ ।',
        ],
        [
          '२. ओस्ट्रोमका नियमको स्थानीय प्रयोग',
          'सामुदायिक चरिचरन, कुलो र वनमा **स्पष्ट उपभोक्ता सीमा, क्रमानुगत सामुदायिक दण्ड, श्रम–योगदान अनुपातमा लाभ** र **बडघर/मुखिया जस्ता मौलिक प्रथाको कानुनी मान्यता** जोगाइनुपर्छ ।',
        ],
      ],
      conclusion:
        'सामुदायिक स्व–शासनमा अनावश्यक हस्तक्षेप नगरी स्थानीय नीतिले आड दिँदा साझा प्राकृतिक स्रोत दिगो रहन्छन् ।',
    },
    rubric: [
      ['Contrasted Hardin’s privatization/state dichotomy against Ostrom’s Nepal FMIS proof.', 'हार्डिन र ओस्ट्रोमको नेपाली कुलो उदाहरण स्पष्ट पारिएको ।'],
      ['Applied boundaries, graduated sanctions, proportionality, and nested recognition.', 'सीमा, क्रमानुगत दण्ड र मौलिक संस्था मान्यता सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2463',
    subject: 'Administrative Theory & Public Ethics',
    marks: 5,
    sourceTitle: 'Reforming *Tippani* Culture Into Crisp Executive Decision-Briefs',
    sourcePath: GG_PDF,
    en: {
      title: 'Modernizing *Tippani* Drafting: From Endless Law-Quoting Scrolls to Crisp Decision Memos',
      question:
        'Traditional Nepali *Tippani* notes recite pages of procedural history only to conclude vaguely *"Niyamanusar Garnu Huna"* ("Act as per rules"), pushing accountability downward or upward endlessly. Redesign the *Tippani* template.',
      introduction:
        'Verbose passive-voice *Tippani* writing hides decision avoidance behind ritualistic legal phrasing.',
      sections: [
        [
          '1. Pathology of Ambiguous *Tippani*',
          'Section officers fear naming concrete options lest CIAA queries later, resulting in 10-layer upward forwarding without clear recommendations.',
        ],
        [
          '2. Two-Page Structured Decision Memo',
          'Mandate a **2-Page Digital Decision Brief** containing: (1) Problem Statement; (2) Statutory Authority & Fiscal Cost; (3) **Two Concrete Options + Risks**; and (4) **Explicit Unambiguous Recommendation** signed within 3 working days.',
        ],
      ],
      conclusion:
        'Standardized two-page option-memos accelerate file velocity while separating honest technical advice from final political choice.',
    },
    ne: {
      title: 'परम्परागत लामो ‘टिप्पणी’ लेखनलाई स्पष्ट र छरितो निर्णय–संक्षेप (Decision Brief) मा रूपान्तरण',
      question:
        'पानाभरि इतिहास लेखेर अन्त्यमा ‘नियमानुसार निर्णयार्थ पेस’ मात्र लेख्ने टिप्पणी संस्कृतिले निर्णय पन्छाउने प्रवृत्ति बढाएको छ । आधुनिक २–पृष्ठीय निर्णय–संक्षेप ढाँचा प्रस्तुत गर्नुहोस् ।',
      introduction:
        'अस्पष्ट भाषा र जिम्मेवारी पन्छाउने टिप्पणी लेखन नेपाली प्रशासनिक ढिलासुस्तीको प्रमुख आन्तरिक कारण हो ।',
      sections: [
        [
          '१. अमूर्त टिप्पणीको कमजोरी',
          'अख्तियारको डरले स्पष्ट राय नदिई फाइल माथि पठाउने प्रवृत्तिले एउटै काममा दर्जनौँ तहको हस्ताक्षर र महिनाौँ समय खेर जान्छ ।',
        ],
        [
          '२. छरितो डिजिटल निर्णय–संक्षेप ढाँचा',
          'अधिकतम **२ पृष्ठको मानक ढाँचा** मा (क) समस्या, (ख) कानुनी तथा वित्तीय आधार, (ग) **जोखिमसहितका दुई ठोस विकल्प** र (घ) **स्पष्ट सिफारिस** ३ कार्यदिनभित्र पेस गर्ने नियम बनाइनुपर्छ ।',
        ],
      ],
      conclusion:
        'विकल्प र जोखिमसहितको २–पृष्ठीय टिप्पणी ढाँचाले निर्णय गति बढाउँदै उत्तरदायित्वलाई पारदर्शी बनाउँछ ।',
    },
    rubric: [
      ['Critiqued vague "Niyamanusar" buck-passing inside lengthy paper Tippani scrolls.', '‘नियमानुसार’ भनी जिम्मेवारी पन्छाउने टिप्पणीको आलोचना गरिएको ।'],
      ['Designed crisp 2-page memo with options, risks, and explicit 3-day sign-offs.', 'विकल्प, जोखिम र ३ दिने स्पष्ट सिफारिस ढाँचा सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2464',
    subject: 'Administrative Theory & Public Ethics',
    marks: 5,
    sourceTitle: 'Abraham Maslow Hierarchy & Mid-Career Sabbaticals in Civil Service',
    sourcePath: CS_PDF,
    en: {
      title: 'Preventing Mid-Career Civil Service Stagnation Using Maslow’s Self-Actualization Lens',
      question:
        'By age 45, thousands of mid-level *Nayab Subbas* and *Section Officers* face decades without promotion, drifting into cynical routine. Use Maslow’s hierarchy to design motivational renewal programs.',
      introduction:
        'When financial security (*lower rungs*) no longer inspires pride, denying growth and autonomy traps seasoned officers in quiet retirement-on-the-job.',
      sections: [
        [
          '1. Mid-Career Plateau Crisis',
          'Blocked promotion bottlenecks kill *Esteem* and *Self-Actualization* needs even among top exam rankers.',
        ],
        [
          '2. Innovation Fellowships & Sabbatical Renewals',
          'Introduce **Competitive 6-Month Domestic Policy Sabbaticals** at Nepali universities/provincial labs, **Honorary Senior Specialist Badges**, and cross-sectoral **Innovation Challenge Grants** letting veterans redesign local clinics or schools.',
        ],
      ],
      conclusion:
        'Structured sabbaticals and autonomy grants turn stalled mid-career veterans into energized institutional mentors.',
    },
    ne: {
      title: 'मास्लोको आत्म–साक्षात्कार आवश्यकता र निजामती सेवाको मध्य–वृत्ति शिथिलता अन्त्य',
      question:
        'लामो समय एउटै पदमा रोकिएका नासु र शाखा अधिकृतहरूमा देखिने मध्य–वृत्ति निराशा हटाउन मास्लोको आवश्यकता श्रेणीको माथिल्लो तह कसरी परिचालन गर्ने ? लेख्नुहोस् ।',
      introduction:
        'आधारभूत तलब सुरक्षा भए पनि सम्मान र सिर्जनात्मक आत्म–सन्तुष्टि नहुँदा अनुभवी कर्मचारीहरू निस्क्रिय र निराश बन्न पुग्दछन् ।',
      sections: [
        [
          '१. वृत्ति–ठहरावको समस्या',
          'बढुवाको जामले ४५–५० वर्षमै अनुभवी कर्मचारीमा ऊर्जा र नवीन सोच हराउँदै जाने जोखिम उच्च छ ।',
        ],
        [
          '२. सबाटिकल र नवप्रवर्तन अनुदान',
          'अनुभवी कर्मचारीलाई विश्वविद्यालय वा प्रदेशमा **६ महिने नीति अनुसन्धान सबाटिकल बिदा**, सेवा सुधार **नवप्रवर्तन च्यालेन्ज फन्ड** र मानार्थ विशेषज्ञ सम्मान प्रदान गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'नीति सबाटिकल र स्वायत्त नवप्रवर्तन अवसरले थकित मध्य–वृत्ति जनशक्तिलाई पुनः ऊर्जावान् मार्गदर्शक बनाउँछ ।',
    },
    rubric: [
      ['Linked blocked mid-career promotions to Maslow Esteem/Self-Actualization gaps.', 'बढुवा जामलाई मास्लोको सम्मान र आत्म–साक्षात्कार कमीसँग जोडिएको ।'],
      ['Proposed 6-month domestic policy sabbaticals and frontline innovation grants.', '६ महिने सबाटिकल बिदा र नवप्रवर्तन अनुदान सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2465',
    subject: 'Administrative Theory & Public Ethics',
    marks: 10,
    sourceTitle: 'ICS Incident Command System & Crisis Leadership in Federal Emergencies',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Institutionalizing the Incident Command System (ICS) for Coherent Disaster Response',
      question:
        'During Jajarkot’s earthquake and Roshi/Kathmandu monsoon floods, multiple ministries, police forces, mayors, and INGOs issued conflicting orders and flooded the same roadside camps while remote ridges waited days. Design a unified Incident Command System (ICS).',
      introduction:
        'Goodwill without unified command produces traffic jams of duplicate relief trucks alongside forgotten remote settlements.',
      sections: [
        [
          '1. Chaos of Parallel Commands',
          'Uncoordinated VIP helicopter visits divert rescue sorties, while NDRRMA, Home Ministry, Army, and Mayors run separate unlinked relief rosters.',
        ],
        [
          '2. Single-Commander ICS Architecture',
          'Legally trigger an **Automated Incident Command System (ICS)** designating **One Incident Commander** per scale (Mayor for ward floods, CDO for district crises, NDRRMA Chief for multi-district disasters)—freezing parallel ministry orders.',
          'Divide every emergency cell into standardized **Operations, Planning, Logistics, and Finance/Relief Sections** sharing one live GIS Need-Map.',
          'Channel all NGO/charity donations through mandatory **District One-Door ICS Logistics Tracking** to eliminate duplicate deliveries.',
        ],
      ],
      conclusion:
        'Unambiguous single-commander ICS discipline paired with GIS relief tracking turns chaotic generosity into rapid, equitable life-saving.',
    },
    ne: {
      title: 'विपद्मा दोहोरो कमान्ड र राहत भद्रगोल रोक्न एकीकृत कमान्ड प्रणाली (ICS)',
      question:
        'जाजरकोट भूकम्प र रोशी बाढीमा धेरै निकाय र गैरसरकारी संस्थाले एउटै ठाउँमा राहत थुपार्ने तर दुर्गम बस्ती छुट्ने समस्या हल गर्न एकीकृत कमान्ड प्रणाली (ICS) को ढाँचा प्रस्तुत गर्नुहोस् ।',
      introduction:
        'विपद्को बेला सद्भाव मात्र पर्याप्त हुँदैन; एकल कमान्ड र मानक कार्यविभाजनबिना उद्धार र राहत असन्तुलित हुन्छ ।',
      sections: [
        [
          '१. समानान्तर कमान्डको भद्रगोल',
          'गृह, NDRRMA, सेना, पालिका र दातृ संस्थाबीच साझा नक्सा नहुँदा हेलिकप्टर र राहत ट्रक सडकछेउमै थुप्रिने गर्दछन् ।',
        ],
        [
          '२. एकल कमान्डर ICS संरचना',
          'विपद्को आकार अनुसार **एक मात्र इन्सिडेन्ट कमान्डर** (पालिका–जिल्ला–राष्ट्रिय) तोकी समानान्तर आदेश रोक्नुपर्छ र कार्यदललाई **सञ्चालन, योजना, लजिस्टिक र वित्त** एकाइमा बाँडिनुपर्छ ।',
          'सबै गैरसरकारी राहतलाई **जिल्ला एकद्वार GIS आवश्यकता–नक्सा** मार्फत पठाई छुटेका बस्ती प्राथमिकतामा राखिनुपर्छ ।',
        ],
      ],
      conclusion:
        'एकल कमान्ड र साझा GIS राहत नक्साले विपद् प्रतिकार्यलाई सन्तुलित, छिटो र जीवनरक्षक बनाउँछ ।',
    },
    rubric: [
      ['Identified duplicate roadside relief and conflicting agency commands.', 'दोहोरो राहत र समानान्तर कमान्डको समस्या स्पष्ट पारिएको ।'],
      ['Structured single-commander ICS with Ops/Planning/Logistics/Finance and GIS routing.', 'एकल कमान्डर ICS, चार खण्ड र GIS एकद्वार राहत सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2466',
    subject: 'Administrative Theory & Public Ethics',
    marks: 5,
    sourceTitle: 'Post-Election 100-Day Transition & Civil Service Neutrality Playbooks',
    sourcePath: CONST_PDF,
    en: {
      title: 'Standardizing Non-Partisan Ministerial Transition Briefings After Elections',
      question:
        'Whenever a coalition falls or fresh elections bring a new Cabinet in Nepal, weeks are lost on mass secretary transfers and partisan suspicion instead of orderly policy handovers. Propose an institutional Transition Playbook.',
      introduction:
        'Mature Westminster democracies maintain permanent civil-service transition briefs ensuring incoming ministers govern effectively from Day One.',
      sections: [
        [
          '1. Chaotic Handover Costs',
          'Incoming ministers inherit zero fiscal liability briefs and start by transferring every perceived "previous-regime" secretary blindly.',
        ],
        [
          '2. Mandatory Red-Blue Transition Binders',
          'Require OPMCM and ministries to prepare impartial **State-of-Ministry Transition Dossiers** ahead of elections covering active procurement risks, pending bills, and cash liabilities—paired with a **60-Day Post-Appointment Transfer Freeze** protecting continuity.',
        ],
      ],
      conclusion:
        'Standardized non-partisan briefing dossiers and 60-day transfer freezes stabilize governance across coalition transitions.',
    },
    ne: {
      title: 'सरकार परिवर्तनपछि नीतिगत निरन्तरताका लागि गैर–दलीय ‘सङ्क्रमणकालीन हस्तान्तरण पुस्तिका’',
      question:
        'निर्वाचन वा सत्ता समीकरण फेरिएपिच्छे सचिव सरुवामा महिनाौँ समय खेर जाने र अघिल्ला दायित्व नबुझिने समस्या रोक्न व्यवस्थित प्रशासनिक सत्ता हस्तान्तरण कार्यविधि लेख्नुहोस् ।',
      introduction:
        'परिपक्व लोकतन्त्रमा राजनीतिक नेतृत्व बदलिँदा स्थायी निजामती प्रशासनले पहिल्याउनै दिनदेखि तथ्यगत मार्गचित्र प्रस्तुत गर्दछ ।',
      sections: [
        [
          '१. अव्यवस्थित हस्तान्तरणको क्षति',
          'नयाँ मन्त्रीले चलिरहेका ठेक्का र दायित्व नबुझी पहिले सचिव हटाउन थाल्दा विकास बजेट फ्रिज हुने गर्दछ ।',
        ],
        [
          '२. मानक हस्तान्तरण डोजियर र ६० दिने सरुवा रोक',
          'मन्त्रालयले निर्वाचनअघि नै निष्पक्ष **सङ्क्रमणकालीन स्थिति–पुस्तिका** (बाँकी विधेयक, ठेक्का जोखिम, वित्तीय दायित्व) तयार गरी नयाँ मन्त्री आएको **६० दिनसम्म उच्च सरुवा रोक्ने** प्रचलन बसालिनुपर्छ ।',
        ],
      ],
      conclusion:
        'तथ्यगत हस्तान्तरण पुस्तिका र ६० दिने स्थायित्वले राजनीतिक परिवर्तनका बीच प्रशासनिक गति अवरुद्ध हुन दिँदैन ।',
    },
    rubric: [
      ['Pinpointed blind retaliatory secretary purges wasting transition months.', 'अन्धधुन्ध सरुवाले कार्यकालको सुरुवाती समय खेर जाने देखाइएको ।'],
      ['Proposed standardized Transition Dossiers plus 60-day continuity freeze.', 'मानक हस्तान्तरण पुस्तिका र ६० दिने स्थायित्व सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2467',
    subject: 'Administrative Theory & Public Ethics',
    marks: 5,
    sourceTitle: 'Inter-Generational Integration — Gen-Z Tech Talent vs Senior Bureaucrats',
    sourcePath: CS_PDF,
    en: {
      title: 'Bridging the Inter-Generational Clash Between Young Digital Officers & Legacy Bosses',
      question:
        'Newly recruited PSC officers fluent in Python, GIS, and AI frequently clash with senior officials wedded to cursive red-ink notes and deference. How can offices turn generational friction into synergy?',
      introduction:
        'Every civil-service cohort holds vital strengths: institutional legal wisdom among seniors and agile digital fluency among youth.',
      sections: [
        [
          '1. Causes of Mutual Alienation',
          'Seniors misread youth impatience with archaic forms as arrogance, while junior officers feel stifled when bold software ideas die under seniority vetoes.',
        ],
        [
          '2. Reverse Mentoring & Cross-Rank Labs',
          'Launch **Reverse Mentoring Pairs** where junior officers coach senior Directors on e-dashboards while absorbing institutional prudence, alongside **Cross-Rank Innovation Sprints** crediting young initiators publicly.',
        ],
      ],
      conclusion:
        'Reverse mentoring blends seasoned statutory judgment with Gen-Z digital speed inside Nepali offices.',
    },
    ne: {
      title: 'प्रशासनमा अन्तर–पुस्ता समन्वय: युवा प्रविधि–मैत्री अधिकृत र अनुभवी वरिष्ठबीच सहकार्य',
      question:
        'नवप्रवेशी डिजिटल–दक्ष अधिकृत र परम्परागत कार्यशैलीका वरिष्ठ अधिकारीबीच देखिने कार्यगत टकरावलाई सङ्गठनात्मक शक्तिमा रूपान्तरण गर्ने उपाय लेख्नुहोस् ।',
      introduction:
        'वरिष्ठको कानुनी परिपक्वता र युवा अधिकृतको प्रविधि गति आपसमा भिड्नुको साटो मिसिँदा प्रशासन सर्वाधिक प्रभावकारी हुन्छ ।',
      sections: [
        [
          '१. पुस्तागत असन्तुष्टिका कारण',
          'वरिष्ठले युवाको छरितोपनलाई अहङ्कार ठान्ने र युवाले पुराना नियमलाई जडता मानी निराश हुने समस्या देखिन्छ ।',
        ],
        [
          '२. रिभर्स मेन्टरिङ र संयुक्त नवप्रवर्तन',
          'युवा अधिकृतले वरिष्ठलाई डिजिटल ड्यासबोर्ड सिकाउने र वरिष्ठले युवालाई कानुनी विवेक सिकाउने **दोहोरो (Reverse) मेन्टरिङ** तथा कनिष्ठको नवीन विचारलाई सार्वजनिक श्रेय दिने पद्धति बसालिनुपर्छ ।',
        ],
      ],
      conclusion:
        'रिभर्स मेन्टरिङले अनुभवी परिपक्वता र आधुनिक प्रविधि कौशललाई एउटै उद्देश्यमा जोड्दछ ।',
    },
    rubric: [
      ['Identified mutual misperceptions across digital youth and senior hierarchies.', 'युवा र वरिष्ठबीचको पारस्परिक बुझाइ अन्तर देखाइएको ।'],
      ['Recommended reverse mentoring pairs and cross-rank innovation credit.', 'रिभर्स मेन्टरिङ र नवप्रवर्तन श्रेय सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2468',
    subject: 'Administrative Theory & Public Ethics',
    marks: 10,
    sourceTitle: 'Participatory GIS Budgeting & Civic Tech in Urban Municipal Wards',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Using Civic Tech & Participatory GIS Budgeting to Curb Ward Pork-Barrel Spending',
      question:
        'Urban residents ignore crowded ward *Basti* meetings held on weekday mornings, leaving local capital plans to ward insiders. Design a Civic-Tech Participatory Budgeting model accessible by smartphone and ward kiosks.',
      introduction:
        'Porto Alegre proved decades ago that participatory budgeting raises tax compliance and halves maintenance scandals; smartphone Civic Tech adapts this for busy Nepali towns.',
      sections: [
        [
          '1. Participation Exclusion in Weekday *Basti* Hall Meetings',
          'Working parents, salaried youth, and women rarely attend 11 AM Tuesday halls dominated by local party committees.',
        ],
        [
          '2. Hybrid Participatory GIS (PGIS) Budgeting Architecture',
          'Ring-fence **15%–20% of Ward Capital Budgets** explicitly for open citizen proposals plotted directly onto a **Ward Map Dashboard (*Mero Wada, Mero Yojana*)**.',
          'Allow **7-day Mobile/Kiosk Ranked-Choice Voting** verified via ward voter/NID tokens, publishing winning projects with geo-pinned contractor timelines.',
          'Pair digital voting with **facilitated evening community circles** inside marginalized Dalit/slum pockets so digital tools broaden—rather than skew—equity.',
        ],
      ],
      conclusion:
        'Combining mobile GIS voting with marginalized-pocket outreach turns invisible ward priorities into trusted public investments.',
    },
    ne: {
      title: 'सहरी वडामा सिभिक–टेक र सहभागितामूलक GIS बजेटिङ (Participatory Budgeting)',
      question:
        'कार्यालय समयको बस्ती भेलामा आम कामकाजी नागरिक र युवा सहभागी हुन नसक्दा सीमित व्यक्तिले वडा योजना छान्ने समस्या हटाउन सिभिक–टेक सहभागितामूलक GIS बजेटिङ मोडल लेख्नुहोस् ।',
      introduction:
        'स्मार्टफोन र वडा किओस्कको संयोजनले व्यस्त नागरिकलाई समेत आफ्नो टोलको बजेट प्राथमिकता तय गर्न प्रत्यक्ष सहभागी गराउन सक्दछ ।',
      sections: [
        [
          '१. परम्परागत भेलाको बहिष्करण',
          'दिउँसो ११ बजेका औपचारिक बैठकमा जागिरे, महिला र युवा नअटाउँदा दलीय कार्यकर्ताकेन्द्रित योजना पास हुने गरेका छन् ।',
        ],
        [
          '२. हाइब्रिड सहभागितामूलक GIS मोडल',
          'वडा पुँजीगत बजेटको **१५%–२०% हिस्सा** ‘मेरो वडा, मेरो योजना’ डिजिटल नक्सामा नागरिक प्रस्तावका लागि छुट्ट्याई **७ दिने मोबाइल/किओस्क मतदान** बाट छनोट गरिनुपर्छ ।',
          'डिजिटल पहुँच कम भएका दलित र पिछडिएका टोलमा **साँझपख प्रत्यक्ष सहजीकरण सभा** समेत जोडी समता सुनिश्चित गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'GIS नक्सा आधारित मतदान र टोल सहजीकरणको समायोजनले वडा बजेटमा आम नागरिकको अपनत्व र कर तिर्ने उत्साह बढाउँछ ।',
    },
    rubric: [
      ['Identified weekday-meeting exclusion skewing urban ward projects toward insiders.', 'दिउँसो बैठकले कामकाजी र युवा छुटेको समस्या देखाइएको ।'],
      ['Designed 15-20% PGIS mobile/kiosk voting plus evening marginalized outreach.', '१५–२०% GIS मतदान र सीमान्तकृत साँझ सभा सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2469',
    subject: 'Administrative Theory & Public Ethics',
    marks: 5,
    sourceTitle: 'Institutional Memory & Structured Handover Upon Senior Retirement',
    sourcePath: CS_PDF,
    en: {
      title: 'Preventing Institutional Amnesia When Senior Experts Retire at Age 58',
      question:
        'Under Nepal’s mandatory retirement at age 58, decades of unwritten treaty negotiation history, hydro hydrology caveats, and case precedents vanish overnight. Design a Knowledge Management handover system.',
      introduction:
        'Public agencies waste years repeating defeated legal arguments simply because departing specialists exit with zero structured debriefing.',
      sections: [
        [
          '1. Loss of Tacit Institutional Memory',
          'Retirees hand over physical keys and furniture inventory (*Bar-Bujharath*) without ever recording lessons on recurring project traps.',
        ],
        [
          '2. Mandatory 60-Day Exit Knowledge Brief & Mentorship',
          'Make **Exit Knowledge Dossiers & Video Briefings** mandatory alongside pension clearance 60 days prior to retirement, and retain proven top retirees on **non-executive 1-year Advisory Panels** to mentor incoming cadres.',
        ],
      ],
      conclusion:
        'Converting furniture-only *Bar-Bujharath* into documented Exit Knowledge Briefs preserves vital national memory across generational exits.',
    },
    ne: {
      title: '५८ वर्षे अनिवार्य अवकाशसँगै ज्ञान लोप (Institutional Amnesia) हुन नदिने प्रणाली',
      question:
        'अनुभवी प्रशासक र प्राविधिक अवकाश हुँदा फर्निचरको बरबुझारथ त हुन्छ तर दशकौँको कूटनीतिक र प्राविधिक अनुभव सँगसँगै बाहिरिन्छ । संस्थागत ज्ञान हस्तान्तरण प्रणाली लेख्नुहोस् ।',
      introduction:
        'अलिखित अनुभव अभिलेखन नहुँदा नयाँ पुस्ताले उही पुराने गल्ती र कानुनी पासोहरू दोहोर्याउनुपर्ने अवस्था आउँछ ।',
      sections: [
        [
          '१. मौन ज्ञान क्षयको समस्या',
          'परम्परागत बरबुझारथले दराजको साँचो र जिन्सी सामान मात्र बुझाउँछ, फाइलको पृष्ठभूमि र विगतका सिकाइ समेट्दैन ।',
        ],
        [
          '२. अवकाशपूर्व ज्ञान–डोजियर र मेन्टरसिप',
          'अवकाशको ६० दिनअघि पेन्सन स्वीकृतिसँगै **लिखित तथा भिडियो ज्ञान–हस्तान्तरण डोजियर** अनिवार्य गरी उत्कृष्ट विशेषज्ञलाई १ वर्षे **सल्लाहकार मेन्टर** का रूपमा उपयोग गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'ज्ञान–केन्द्रित बरबुझारथले एक पुस्ताको बहुमूल्य अनुभवलाई अर्को पुस्ताको संस्थागत पुँजीमा रूपान्तरण गर्दछ ।',
    },
    rubric: [
      ['Contrasted physical-asset Bar-Bujharath against unrecorded tacit policy memory.', 'भौतिक बरबुझारथमा सीमित भई अनुभव हराउने समस्या देखाइएको ।'],
      ['Proposed 60-day exit knowledge dossiers linked to pension plus mentor panels.', '६० दिने ज्ञान–डोजियर र मेन्टरसिप प्यानल सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2470',
    subject: 'Administrative Theory & Public Ethics',
    marks: 10,
    sourceTitle: 'Policy Coherence Across SDGs — Ending Ministerial Target Clashes',
    sourcePath: GG_PDF,
    en: {
      title: 'Achieving Policy Coherence Across SDGs When Ministerial Targets Collide',
      question:
        'Agriculture promotes chemical fertilizer subsidies while Environment fights river eutrophication; Transport builds dusty gravel cuts while Tourism markets pristine trails. Explain how Nepal can enforce whole-of-government Policy Coherence.',
      introduction:
        'Nepal leads early SDG localization on paper, yet isolated ministry KPIs routinely cancel each other out on the ground.',
      sections: [
        [
          '1. Silo-Driven Contradictions',
          'Ministries earn budget applause purely for narrow departmental output (*tons imported, kilometers dug*) regardless of cross-sector external damage.',
        ],
        [
          '2. Whole-of-Government Coherence Mechanisms',
          'Mandate **Cross-Sector SDG Screening** inside NPC’s Project Bank so highway cuts without bio-engineering fail approval.',
          'Tie **Joint Inter-Ministerial Outcomes** (e.g., Nutrition = Agriculture + Health + Water) into Secretaries’ *Karyasampadan Samjhauta* rather than isolated ministry silos.',
          'Institutionalize **Cabinet Inter-Sectoral Policy Labs** harmonizing tariffs (e.g., aligning EV customs, grid expansion, and petroleum taxation coherently).',
        ],
      ],
      conclusion:
        'Joint outcome contracts and cross-sector Project Bank screens align ministerial budgets toward shared sustainable development rather than self-defeating silos.',
    },
    ne: {
      title: 'दिगो विकास लक्ष्य (SDG) मा नीतिगत सामञ्जस्यता र अन्तर–मन्त्रालय विरोधाभास अन्त्य',
      question:
        'एउटा मन्त्रालयले रासायनिक मल प्रवर्द्धन गर्दा अर्कोले नदी प्रदूषण भोग्ने र सडक खन्दा पर्यटन तथा वन क्षति हुने नीतिगत विरोधाभास कसरी अन्त्य गर्ने ? नीतिगत सामञ्जस्यता (Policy Coherence) का उपाय लेख्नुहोस् ।',
      introduction:
        'मन्त्रालयहरूले आ–आफ्नो साँघुरो लक्ष्य मात्र हेर्दा राज्यको समग्र विकास नतिजा आपसमा बाझिएर कमजोर हुने गर्दछ ।',
      sections: [
        [
          '१. विभागमुखी सोचका विरोधाभास',
          'किलोमिटर वा टनमा सीमित विभागीय प्रगति सूचकले वातावरणीय वा जनस्वास्थ्यमा पर्ने बाह्य असर (*Externalities*) बेवास्ता गर्दछन् ।',
        ],
        [
          '२. समग्र–सरकारी सामञ्जस्यता संयन्त्र',
          'प्रोजेक्ट बैंकमा **अन्तर–क्षेत्रीय SDG प्रभाव जाँच** अनिवार्य गरी बायो–इन्जिनियरिङबिनाका सडक रोकिनुपर्छ ।',
          'सचिवहरूको कार्यसम्पादन सम्झौतामा **साझा अन्तर–मन्त्रालय नतिजा** (जस्तै पोषण = कृषि+स्वास्थ्य+खानेपानी) र भन्सार–ऊर्जा नीतिको सामञ्जस्यता जाँच्ने प्रयोगशाला चलाइनुपर्छ ।',
        ],
      ],
      conclusion:
        'साझा नतिजा सम्झौता र अन्तर–क्षेत्रीय परियोजना परीक्षणले मन्त्रालयबीचको विरोधाभासलाई सहकार्यमा रूपान्तरण गर्दछ ।',
    },
    rubric: [
      ['Gave concrete Nepali cross-ministry policy clashes (Agro/Env, Roads/Tourism).', 'कृषि–वातावरण र सडक–पर्यटन नीति विरोधाभास देखाइएको ।'],
      ['Recommended Project Bank cross-screens, shared Secretary KPIs, and Policy Labs.', 'अन्तर–क्षेत्रीय परीक्षण, साझा सचिव KPI र नीति प्रयोगशाला सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2471',
    subject: 'Administrative Theory & Public Ethics',
    marks: 5,
    sourceTitle: 'Hawthorne Effect & Workplace Psychological Safety in Public Offices',
    sourcePath: GG_PDF,
    en: {
      title: 'Applying Hawthorne Findings & Psychological Safety to Boost Frontline Office Morale',
      question:
        'Elton Mayo’s famous Hawthorne studies revealed that worker productivity rises when supervisors genuinely listen and care—not merely when lighting or wages change. Apply this alongside Amy Edmondson’s *Psychological Safety* to Nepali offices.',
      introduction:
        'Toxic shouting and public humiliation by office chiefs breed silent compliance during inspections and sabotage afterward.',
      sections: [
        [
          '1. Fear-Silenced Feedback',
          'Clerks who fear humiliation never report emerging software bugs or faulty procurement specs early.',
        ],
        [
          '2. Caring Supervision & Blameless Post-Mortems',
          'Hold **15-minute Monday listening huddles** empowering junior *Kharidars* to flag counter bottlenecks safely, and adopt **blameless post-mortems** for honest tech errors (*reserving discipline strictly for corruption or malice*).',
        ],
      ],
      conclusion:
        'Respectful listening and blameless learning catch costly administrative glitches early while lifting workplace pride.',
    },
    ne: {
      title: 'हाथोर्न प्रभाव (Hawthorne Effect) र प्रशासनिक कार्यस्थलमा मनोवैज्ञानिक सुरक्षा',
      question:
        'कर्मचारीको उत्पादकत्व भौतिक सुविधाभन्दा हाकिमको आत्मीय सुनुवाइ र सम्मानमा निर्भर हुन्छ भन्ने हाथोर्न अध्ययन र ‘मनोवैज्ञानिक सुरक्षा’ सिद्धान्त नेपाली कार्यालयमा कसरी लागू गर्ने ? लेख्नुहोस् ।',
      introduction:
        'सार्वजनिक अपमान र गालीको संस्कृतिले कनिष्ठ कर्मचारीलाई त्रुटि समयमै बताउनबाट डराउने बनाउँछ ।',
      sections: [
        [
          '१. डरले दबाइएको पृष्ठपोषण',
          'हप्काइको डरले खरिदार र सुब्बाले सफ्टवेयर वा ठेक्का कागजमा देखिएको गल्ती सुरुमै भन्न हिचकिचाउँछन् ।',
        ],
        [
          '२. आत्मीय सुनुवाइ र दोषरहित समीक्षा',
          'साप्ताहिक **१५ मिनेट खुला संवाद बैठक** मार्फत तल्लो तहको सुझाव सुन्ने र सद्भावपूर्ण गल्तीमा गालीको साटो **दोषरहित सिकाइ समीक्षा** (भ्रष्टाचारमा बाहेक) बसालिनुपर्छ ।',
        ],
      ],
      conclusion:
        'सम्मानजनक सुनुवाइ र मनोवैज्ञानिक सुरक्षाले कर्मचारीको स्वामित्व भाव र कार्यक्षमता दुवै बढाउँछ ।',
    },
    rubric: [
      ['Connected Hawthorne attention/respect to Edmondson’s safe error-reporting culture.', 'हाथोर्न सुनुवाइ र त्रुटि–स्वीकार्य मनोवैज्ञानिक सुरक्षा जोडिएको ।'],
      ['Suggested weekly listening huddles and blameless error post-mortems.', 'साप्ताहिक संवाद र दोषरहित सिकाइ समीक्षा सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2472',
    subject: 'Administrative Theory & Public Ethics',
    marks: 5,
    sourceTitle: 'Emotional Intelligence (Goleman) — Handling Protests & Public Hearings',
    sourcePath: GG_PDF,
    en: {
      title: 'Emotional Intelligence (EQ) for CDOs & Municipal Chiefs During Angry Crowd Mediation',
      question:
        'Technical legal IQ alone cannot calm grieving road-accident crowds or angry flood protesters outside a municipality. Explain how Daniel Goleman’s five EQ pillars guide de-escalation without panic.',
      introduction:
        'An impatient snap from an exhausted administrator can ignite a peaceful sit-in into stone-throwing chaos within seconds.',
      sections: [
        [
          '1. Five EQ Pillars Under Crowd Pressure',
          '**Self-Awareness & Self-Regulation**: Checking rising anger before speaking; **Empathy**: Validating grieving citizens’ pain first; **Motivation**: Staying focused on lawful repair; **Social Skill**: Inviting credible community elders inside calmly.',
        ],
        [
          '2. Integrating EQ Into NASC Induction',
          'Train field officers via **role-played hostage, road-block, and mourning-crowd simulations** alongside statutory law exams.',
        ],
      ],
      conclusion:
        'Measured calm and authentic empathy de-escalate volatile protests while upholding lawful public order.',
    },
    ne: {
      title: 'भीड वार्ता र सार्वजनिक सुनुवाइमा प्रशासकको भावनात्मक बुद्धिमत्ता (EQ) को भूमिका',
      question:
        'दुर्घटना वा बाढीको आक्रोशित भीड शान्त पार्न कानुनी ज्ञान मात्र पर्याप्त हुँदैन । डेनियल गोलम्यानको भावनात्मक बुद्धिमत्ता (EQ) का पाँच आयाम क्षेत्रीय प्रशासकका लागि कसरी उपयोगी हुन्छन् ?',
      introduction:
        'उत्तेजित नागरिकसामु हाकिमको एक झोँकी शब्दले शान्तिपूर्ण धर्नालाई हिंसात्मक झडपमा बदल्न सक्छ ।',
      sections: [
        [
          '१. सङ्कटमा EQ का पाँच पक्ष',
          '**आत्म–चेतना र आत्म–नियन्त्रण** ले रिस थाम्छ; **समानुभूति (Empathy)** ले पीडितको पीडा बुझ्छ; **उत्प्रेरणा र सामाजिक कौशल** ले समुदायका अगुवासँग शान्तिपूर्ण वार्ता सम्भव बनाउँछ ।',
        ],
        [
          '२. तालिममा व्यावहारिक अभ्यास',
          'NASC र प्रहरी प्रतिष्ठानमा प्रजिअ तथा प्रशासकीय अधिकृतलाई **कृत्रिम भीड–वार्ता सिमुलेसन** बाट EQ अभ्यास गराइनुपर्छ ।',
        ],
      ],
      conclusion:
        'भावनात्मक संयम र समानुभूतिले कानुनी अडान नछोडीकनै आक्रोशित भीडलाई रचनात्मक संवादमा ल्याउँछ ।',
    },
    rubric: [
      ['Applied Goleman’s five EQ domains specifically to tense crowd mediation.', 'गोलम्यानका पाँच EQ आयाम भीड वार्तामा लागू गरिएको ।'],
      ['Recommended role-play de-escalation labs inside NASC officer training.', 'NASC मा कृत्रिम भीड–वार्ता अभ्यास सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2473',
    subject: 'Administrative Theory & Public Ethics',
    marks: 5,
    sourceTitle: 'Civil Service Burnout & Right to Disconnect in WhatsApp Governance',
    sourcePath: CS_PDF,
    en: {
      title: 'Addressing Civil-Service Burnout & *24/7 WhatsApp Directives* via Right to Disconnect',
      question:
        'Late-night Viber/WhatsApp voice instructions from superiors and endless weekend *meetings* drive chronic fatigue among field officers—fueling poor judgment and family strain. Should Nepal adopt a civil-service *Right to Disconnect*?',
      introduction:
        'Smartphones dissolved the boundary between public duty and private rest, creating performative busyness rather than sharper judgment.',
      sections: [
        [
          '1. Hidden Costs of Always-On Bureaucracy',
          'Sending non-urgent midnight spreadsheets signals disorganized planning—not dedication—while forcing subordinates to stay anxious.',
        ],
        [
          '2. Calibrated Off-Hours Boundary',
          'Legally reserve after-hours directives (7 PM–8 AM & holidays) strictly for **Disaster, Security & Medical Emergencies**, using scheduled email delivery for routine tasks and granting mandatory compensatory rest after emergency shifts.',
        ],
      ],
      conclusion:
        'Protecting non-emergency evening rest restores mental clarity, sharper ethical judgment, and joyful workplace longevity.',
    },
    ne: {
      title: '२४ घण्टे ह्वाट्सएप आदेश संस्कृति र निजामती सेवामा ‘विच्छेदको अधिकार’ (Right to Disconnect)',
      question:
        'राति अबेर आउने फोन/भाइबर निर्देशन र बिदाका दिनको अनावश्यक बैठकले कर्मचारीमा थकान र निर्णय कमजोरी बढाएको छ । आकस्मिक सेवाबाहेकमा ‘विच्छेदको अधिकार’ नीति कति उचित छ ? लेख्नुहोस् ।',
      introduction:
        'डिजिटल सञ्जालले कार्यसमय र पारिवारिक विश्रामबीचको रेखा मेटिदिँदा कर्मचारीको मानसिक स्वास्थ्य र कार्यक्षमता क्षय हुँदै गएको छ ।',
      sections: [
        [
          '१. चौबिसै घण्टे दबाबको हानि',
          'राति पठाइने गैर–आकस्मिक निर्देशनले व्यवस्थापकीय अस्तव्यस्तता झल्काउँछ र कर्मचारीमा निरन्तर मानसिक तनाव थोपर्दछ ।',
        ],
        [
          '२. सन्तुलित कार्यसमय सीमा',
          '**विपद्, सुरक्षा र आकस्मिक स्वास्थ्य** बाहेक साँझ ७ देखि बिहान ८ बजेसम्म तथा बिदामा सामान्य निर्देशन नपठाउने नीति र आकस्मिक खटाइमा अनिवार्य सट्टा–बिदा दिनुपर्छ ।',
        ],
      ],
      conclusion:
        'नियमित विश्रामको सम्मानले कर्मचारीलाई भोलिपल्ट ताजा, संयमित र उच्च उत्पादकत्वका साथ सेवामा फर्काउँछ ।',
    },
    rubric: [
      ['Distinguished performative midnight messaging from true emergency standby.', 'देखावटी रात्रि सन्देश र वास्तविक आकस्मिक ड्युटी छुट्याइएको ।'],
      ['Proposed emergency-only off-hours carve-out plus scheduled email norms.', 'आकस्मिक अपवाद र निर्धारित समयको सन्देश नियम सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2474',
    subject: 'Administrative Theory & Public Ethics',
    marks: 5,
    sourceTitle: 'Good Governance Act — Public Service Delivery Cost-Benefit & Redundant Committee Pruning',
    sourcePath: GG_PDF,
    en: {
      title: 'Pruning Overlapping Inter-Agency Taskforces & Meeting Culture (*Baithak Sanskriti*)',
      question:
        'Senior Joint Secretaries spend half their workweek hopping between overlapping steering committees that duplicate statutory ministerial roles. Propose strict governance rules to curb unproductive *Baithak Sanskriti*.',
      introduction:
        'Creating a new steering committee has become Nepali bureaucracy’s favorite substitute for actually fixing broken workflows.',
      sections: [
        [
          '1. Meeting Inflation Trap',
          'Committees meet repeatedly just to draw *Baithak Bhatta* and appoint sub-committees—diluting personal accountability.',
        ],
        [
          '2. Meeting Budget & Accountability Caps',
          'Cap senior officials at **maximum 4 active committee memberships**, ban allowances for meetings inside office hours entirely, mandate **1-page Action Matrices with named deadlines** within 24 hours, and sunset redundant boards annually.',
        ],
      ],
      conclusion:
        'Eliminating in-hours meeting allowances and capping committee seats returns senior directors to their actual desks.',
    },
    ne: {
      title: 'दोहोरो कार्यदल र ‘बैठक संस्कृति’ घटाई निर्णयमुखी कार्यशैली विकास',
      question:
        'वरिष्ठ सहसचिवहरूको आधा हप्ता दोहोरिने बैठक र भत्तामा बित्ने ‘बैठक संस्कृति’ अन्त्य गरी ठोस कार्यान्वयनमा फर्काउने प्रशासनिक नियम लेख्नुहोस् ।',
      introduction:
        'नयाँ समस्या आउनेबित्तिकै अर्को निर्देशक समिति बनाउने बानीले व्यक्तिगत उत्तरदायित्वलाई सामूहिक अलमलमा छोप्ने गरेको छ ।',
      sections: [
        [
          '१. बैठक स्फीतिको विकृति',
          'उपसमितिमाथि उपसमिति बनाउने, भत्ताका लागि कार्यसूची तन्काउने र ठोस जिम्मेवारी नतोक्ने प्रवृत्तिले निर्णय ढिलाइ गर्दछ ।',
        ],
        [
          '२. कडा बैठक अनुशासन',
          'एक अधिकारीलाई **अधिकतम ४ समितिमा सीमित**, कार्यालय समयभित्रको बैठक भत्ता पूर्ण खारेज, २४ घण्टाभित्र **नाम र मिति सहितको १–पृष्ठीय कार्यतालिका** र वार्षिक निष्क्रिय समिति खारेजी लागू गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'भत्ता खारेजी र समिति सदस्यता सीमाले वरिष्ठ अधिकारीको बहुमूल्य समय प्रत्यक्ष सेवा र नीति अनुगमनमा फर्काउँछ ।',
    },
    rubric: [
      ['Exposed committee proliferation diluting personal executive accountability.', 'समिति बहुलताले व्यक्तिगत उत्तरदायित्व कमजोर पारेको देखाइएको ।'],
      ['Proposed 4-committee cap, zero in-hours allowances, and 1-page action matrices.', '४ समिति सीमा, भत्ता खारेजी र कार्यतालिका नियम सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2475',
    subject: 'Administrative Theory & Public Ethics',
    marks: 10,
    sourceTitle: 'Civil Service Neutrality & Moral Courage (*Satya-Nishtha*) Under Unlawful Orders',
    sourcePath: CS_PDF,
    en: {
      title: 'Exercising Moral Courage (*Satya-Nishtha*) When Political Pressure Clashes with Statutes',
      question:
        'When a Minister pressures a Secretary or Chief Administrative Officer verbally to release disputed contractor arrears or hire partisan cadres unlawfully, where does administrative obedience stop and constitutional duty begin?',
      introduction:
        'Civil servants serve the Constitution and the elected government of the day—yet obedience never extends to illegal acts or embezzlement.',
      sections: [
        [
          '1. Statutory Limits of Obedience',
          'Under the Civil Service Act 2049 and Good Governance Act 2064, an official cannot shift criminal liability onto a superior’s verbal command (*"Hakim le bhaneko"* is zero defense before CIAA).',
        ],
        [
          '2. Four-Step Lawful Dissent Protocol',
          '**1. Courteous Counsel**: Explain statutory prohibitions respectfully in private, proposing lawful alternatives that achieve policy goals cleanly.',
          '**2. Request Written Direction**: Under Good Governance norms, politely ask for signed written ministerial direction if disagreement persists—deterring illegal pressure immediately.',
          '**3. File Recorded Dissent (*Ray-Kitab*)**: Enter unambiguous written statutory dissent on the official file.',
          '**4. Refuse & Report Manifest Illegality**: Flatly refuse blatantly criminal orders, accepting transfer with dignity while alerting constitutional watchdogs if coerced.',
        ],
      ],
      conclusion:
        'Courteous legal counsel paired with written file dissent shields both democratic supremacy and personal moral integrity (*Satya-Nishtha*).',
    },
    ne: {
      title: 'राजनीतिक दबाब र कानुनी मर्यादा बाझिँदा प्रशासकको नैतिक साहस (*सत्यनिष्ठा*)',
      question:
        'मन्त्री वा निर्वाचित प्रमुखबाट विवादित ठेक्का भुक्तानी वा अनियमित भर्तीका लागि मौखिक दबाब आउँदा निजामती प्रशासकले संविधान, कानुन र नैतिक साहसका आधारमा कसरी व्यवहार गर्नुपर्दछ ? लेख्नुहोस् ।',
      introduction:
        'निर्वाचित सरकारको नीति कार्यान्वयन गर्नु निजामती सेवाको धर्म हो तर गैरकानुनी आदेश मान्नु व्यक्तिगत फौजदारी दायित्व निम्त्याउने अपराध हो ।',
      sections: [
        [
          '१. आज्ञापालनको कानुनी सीमा',
          'अख्तियार वा अदालतसामु “माथिको मौखिक आदेश” ले कहिल्यै बचाउ गर्दैन; कानुन विपरीतको हस्ताक्षरमा अधिकृत स्वयं जिम्मेवार ठहरिन्छ ।',
        ],
        [
          '२. चार–चरणीय नैतिक तथा कानुनी कार्यविधि',
          '**१. शालीन कानुनी परामर्श**: एकान्तमा कानुनी अड्चन र वैध विकल्प प्रस्तुत गर्ने; **२. लिखित आदेशको अनुरोध**: सुशासन ऐनबमोजिम लिखित निर्देशन माग्ने; **३. फाइलमा स्पष्ट राय अभिलेखन**; र **४. स्पष्ट अवैध आदेश अस्वीकार** गरी सरुवा सहने नैतिक साहस राख्ने ।',
        ],
      ],
      conclusion:
        'शालीन परामर्श, लिखित अभिलेखन र अवैध आदेशमा निर्भीक अस्वीकार नै असल निजामती प्रशासकको सर्वोच्च सत्यनिष्ठा हो ।',
    },
    rubric: [
      ['Clarified that verbal superior pressure offers zero immunity before CIAA/courts.', 'मौखिक आदेशले कानुनी उन्मुक्ति नदिने स्पष्ट पारिएको ।'],
      ['Detailed 4-step protocol: counsel, written order request, dissent note, refusal.', 'परामर्श, लिखित आदेश, फरक राय र अस्वीकारका चार चरण दिइएको ।'],
    ],
  }),
];
