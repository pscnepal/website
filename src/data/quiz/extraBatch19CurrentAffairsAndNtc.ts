import type { QuizQuestion } from '../../types/assessment';

const COMP_TECH_PHASE2_PDF =
  'https://psc.gov.np/site_uploads/course/20231110070338654dd5cad73731.pdf';

export const EXTRA_BATCH19_CURRENT_AFFAIRS_QUESTIONS: QuizQuestion[] = [
  {
    id: 'PSC-CA-811',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba / Forestry target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-ENV',
    topic: 'Global Forest Conservation Observances',
    subtopicId: 'CA-ENV-22',
    subtopic: 'International Day of Forests (March 21 — UNGA Resolution 67/200)',
    question:
      'Proclaimed by the UN General Assembly in 2012 (Resolution 67/200) to highlight sustainable forest stewardship and community forestry models worldwide, on which annual date is the **International Day of Forests** observed?',
    questionNe:
      'दिगो वन व्यवस्थापन र सामुदायिक वनको महत्त्व प्रवर्द्धन गर्न संयुक्त राष्ट्र महासभाले सन् २०१२ (प्रस्ताव ६७/२००) मा घोषणा गरेको **अन्तर्राष्ट्रिय वन दिवस (International Day of Forests)** वार्षिक रूपमा कुन मितिमा मनाइन्छ?',
    options: [
      { key: 'A', text: 'February 2', textNe: 'फेब्रुअरी २' },
      { key: 'B', text: 'March 21', textNe: 'मार्च २१' },
      { key: 'C', text: 'June 5', textNe: 'जुन ५' },
      { key: 'D', text: 'September 16', textNe: 'सेप्टेम्बर १६' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'March 21 is observed annually as the International Day of Forests (first observed in 2013; supported globally by the UN Forum on Forests and FAO).',
    explanationNe:
      'संयुक्त राष्ट्र महासभाको प्रस्ताव ६७/२०० अनुसार सन् २०१३ देखि प्रत्येक वर्ष मार्च २१ मा अन्तर्राष्ट्रिय वन दिवस मनाइन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'FAO / United Nations Forum on Forests',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-812',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-ENV',
    topic: 'Planetary Stewardship & Climate Action',
    subtopicId: 'CA-ENV-23',
    subtopic: 'International Mother Earth Day / Earth Day (April 22)',
    question:
      'Rooted in the historic 1970 environmental mobilization and formally designated by UN General Assembly Resolution 63/278, on which date is **International Mother Earth Day (विश्व पृथ्वी दिवस)** celebrated annually?',
    questionNe:
      'सन् १९७० को ऐतिहासिक वातावरण अभियानबाट सुरु भई संयुक्त राष्ट्र महासभाको प्रस्ताव ६३/२७८ द्वारा औपचारिक मान्यता प्राप्त **अन्तर्राष्ट्रिय पृथ्वी दिवस (Earth Day)** प्रत्येक वर्ष कुन मितिमा मनाइन्छ?',
    options: [
      { key: 'A', text: 'March 22', textNe: 'मार्च २२' },
      { key: 'B', text: 'April 22', textNe: 'अप्रिल २२' },
      { key: 'C', text: 'May 22', textNe: 'मे २२' },
      { key: 'D', text: 'December 5', textNe: 'डिसेम्बर ५' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Earth Day (International Mother Earth Day under UNGA 2009 resolution) is observed every April 22 (note the "22nd sequence": March 22 = Water, April 22 = Earth, May 22 = Biodiversity).',
    explanationNe:
      'प्रत्येक वर्ष अप्रिल २२ मा विश्व पृथ्वी दिवस मनाइन्छ (मार्च २२ विश्व पानी दिवस, अप्रिल २२ पृथ्वी दिवस र मे २२ जैविक विविधता दिवस पर्दछन्)।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'United Nations — International Mother Earth Day',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-813',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Environment & Conservation target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-ENV',
    topic: 'Convention on Biological Diversity (CBD)',
    subtopicId: 'CA-ENV-24',
    subtopic: 'International Day for Biological Diversity (May 22 — 1992 Nairobi Text)',
    question:
      'Commemorating the May 22, 1992 adoption of the agreed text of the **Convention on Biological Diversity (CBD)** at Nairobi prior to the Rio Earth Summit, on which date is the **International Day for Biological Diversity** observed?',
    questionNe:
      'सन् १९९२ रियो पृथ्वी शिखर सम्मेलनअघि नैरोबीमा **जैविक विविधता महासन्धि (CBD)** को पाठ पारित भएको मितिको सम्झनामा **अन्तर्राष्ट्रिय जैविक विविधता दिवस** प्रत्येक वर्ष कुन मितिमा मनाइन्छ?',
    options: [
      { key: 'A', text: 'March 3', textNe: 'मार्च ३' },
      { key: 'B', text: 'April 22', textNe: 'अप्रिल २२' },
      { key: 'C', text: 'May 22', textNe: 'मे २२' },
      { key: 'D', text: 'June 17', textNe: 'जुन १७' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Originally set on December 29 when CBD entered into force, the UN General Assembly shifted the International Day for Biological Diversity in 2000 to **May 22** to commemorate the May 22, 1992 Nairobi Final Act.',
    explanationNe:
      'सन् १९९२ मे २२ मा नैरोबीमा जैविक विविधता महासन्धिको पाठ अनुमोदन भएको दिनको सम्झनामा सन् २००० पछि प्रत्येक वर्ष मे २२ मा अन्तर्राष्ट्रिय जैविक विविधता दिवस मनाइन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Convention on Biological Diversity (CBD) Secretariat',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-814',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Environmental Policy target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-ENV',
    topic: 'Global Biodiversity Governance Targets',
    subtopicId: 'CA-ENV-25',
    subtopic: 'Kunming–Montreal Global Biodiversity Framework (COP15 — "30×30" Target)',
    question:
      'Adopted at **COP15** in December 2022 under the Convention on Biological Diversity, what headline conservation benchmark is known as the **"30×30" Target** of the **Kunming–Montreal Global Biodiversity Framework (GBF)**?',
    questionNe:
      'जैविक विविधता महासन्धि (CBD) को **COP15 (डिसेम्बर २०२२)** बाट पारित **कुन्मिङ–मोन्ट्रियल विश्वव्यापी जैविक विविधता ढाँचा (GBF)** को प्रसिद्ध **"३०×३०" लक्ष्य** ले के निर्धारण गरेको छ?',
    options: [
      {
        key: 'A',
        text: 'Halving global hydroelectric output by 2030',
        textNe: 'सन् २०३० सम्म विश्व जलविद्युत् उत्पादन आधा घटाउने',
      },
      {
        key: 'B',
        text: 'Effectively conserving and managing at least 30% of the world’s terrestrial, inland water, coastal, and marine areas by 2030 (Target 3), alongside restoring 30% of degraded ecosystems (Target 2)',
        textNe: 'सन् २०३० सम्म विश्वको कम्तीमा ३०% स्थलीय, आन्तरिक जलस्रोत, तटीय तथा सामुद्रिक क्षेत्रको प्रभावकारी संरक्षण/व्यवस्थापन (लक्ष्य ३) र ३०% क्षयित पारिस्थितिक प्रणाली पुनःस्थापना (लक्ष्य २) गर्ने',
      },
      {
        key: 'C',
        text: 'Exporting 30% of tropical timber duty-free by 2030',
        textNe: 'सन् २०३० सम्म ३०% काठ भन्सारमुक्त निर्यात गर्ने',
      },
      {
        key: 'D',
        text: 'Eliminating all national parks worldwide by 2030',
        textNe: 'सन् २०३० सम्म विश्वका सबै राष्ट्रिय निकुञ्ज खारेज गर्ने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'The Kunming–Montreal Global Biodiversity Framework features 4 long-term 2050 goals and 23 action-oriented 2030 targets, led by Target 3 ("30×30": conserving ≥30% of land, freshwater, and oceans via protected areas and OECMs) and Target 2 (restoring ≥30% of degraded ecosystems).',
    explanationNe:
      'कुन्मिङ–मोन्ट्रियल ढाँचाले सन् २०३० भित्र पृथ्वीको कम्तीमा ३०% भू–भाग तथा जल/सामुद्रिक क्षेत्र संरक्षण गर्ने (Target 3) र ३०% क्षयित पारिस्थितिक प्रणाली पुनःस्थापना गर्ने (Target 2) विश्वव्यापी लक्ष्य तोकेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'UNEP / CBD COP15 — Kunming–Montreal GBF (2022)',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-815',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-ENV',
    topic: 'Nepal Wildlife Conservation Success',
    subtopicId: 'CA-ENV-26',
    subtopic: 'International Tiger Day (July 29 — St. Petersburg TX2 Summit & Nepal’s 355 Tigers)',
    question:
      'Established at the 2010 **St. Petersburg Tiger Summit** (where Nepal pledged and later exceeded the "TX2" target to reach 355 Bengal tigers in the 2022 census), on which date is **International Tiger Day** observed annually?',
    questionNe:
      'सन् २०१० को **सेन्ट पिटर्सबर्ग बाघ शिखर सम्मेलन** बाट सुरु भएको (जसमा नेपालले दोब्बर लक्ष्य पार गरी २०२२ को गणनामा ३५५ बाघ पुर्‍याएको) **अन्तर्राष्ट्रिय बाघ दिवस (International Tiger Day)** कहिले मनाइन्छ?',
    options: [
      { key: 'A', text: 'March 3', textNe: 'मार्च ३' },
      { key: 'B', text: 'July 29', textNe: 'जुलाई २९' },
      { key: 'C', text: 'August 12', textNe: 'अगस्ट १२' },
      { key: 'D', text: 'September 22', textNe: 'सेप्टेम्बर २२' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'International Tiger Day is celebrated every July 29 (originating at the 2010 St. Petersburg Tiger Summit). Nepal became the first tiger-range nation to nearly triple its 2009 baseline (121 → 355 tigers in the 2022 national survey).',
    explanationNe:
      'सन् २०१० को सेन्ट पिटर्सबर्ग सम्मेलनपछि प्रत्येक वर्ष जुलाई २९ मा अन्तर्राष्ट्रिय बाघ दिवस मनाइन्छ; नेपालले बाघको सङ्ख्या सन् २००९ को १२१ बाट २०२२ मा ३५५ पुर्‍याई कीर्तिमान कायम गरेको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'DNPWC Nepal National Tiger Census / WWF TX2',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-816',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-ENV',
    topic: 'Mega-Fauna Corridor Protection',
    subtopicId: 'CA-ENV-27',
    subtopic: 'World Elephant Day (August 12)',
    question:
      'Coinciding on the same calendar date as UN International Youth Day to mobilize protection for endangered Asian and African elephants, on which annual date is **World Elephant Day** observed?',
    questionNe:
      'एसियाली तथा अफ्रिकी हात्तीहरूको बासस्थान र करिडोर संरक्षणमा जनचेतना जगाउन अन्तर्राष्ट्रिय युवा दिवसकै मितिमा प्रत्येक वर्ष **विश्व हात्ती दिवस (World Elephant Day)** कुन दिन मनाइन्छ?',
    options: [
      { key: 'A', text: 'June 5', textNe: 'जुन ५' },
      { key: 'B', text: 'August 10', textNe: 'अगस्ट १०' },
      { key: 'C', text: 'August 12', textNe: 'अगस्ट १२' },
      { key: 'D', text: 'October 4', textNe: 'अक्टोबर ४' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Launched on August 12, 2012, World Elephant Day is marked annually on August 12 (the same date as International Youth Day) to combat ivory poaching and human-elephant conflict.',
    explanationNe:
      'सन् २०१२ अगस्ट १२ देखि प्रत्येक वर्ष अगस्ट १२ का दिन विश्व हात्ती दिवस मनाइन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Global Wildlife Conservation Calendar / DNPWC Nepal',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-817',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-ENV',
    topic: 'Greater One-Horned Rhino Conservation',
    subtopicId: 'CA-ENV-28',
    subtopic: 'World Rhino Day (September 22 — Nepal’s 752 Rhinos in 2021 Count)',
    question:
      'Celebrating conservation of all five rhinoceros species globally — especially Nepal’s flagship Greater One-Horned Rhinoceros (counting 752 individuals in Chitwan, Bardiya, Shuklaphanta, and Parsa in the 2021 national census) — on which date is **World Rhino Day** marked?',
    questionNe:
      'विश्वका पाँचै प्रजातिका गैंडाको संरक्षण प्रवर्द्धन गर्न (र नेपालमा २०२१ को गणनामा ७५२ एकसिङ्गे गैंडा अभिलेख भएको सन्दर्भमा) प्रत्येक वर्ष **विश्व गैंडा दिवस (World Rhino Day)** कहिले मनाइन्छ?',
    options: [
      { key: 'A', text: 'July 29', textNe: 'जुलाई २९' },
      { key: 'B', text: 'August 12', textNe: 'अगस्ट १२' },
      { key: 'C', text: 'September 22', textNe: 'सेप्टेम्बर २२' },
      { key: 'D', text: 'November 19', textNe: 'नोभेम्बर १९' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'First announced by WWF-South Africa in 2010 and observed globally since 2011, World Rhino Day falls every **September 22**.',
    explanationNe:
      'प्रत्येक वर्ष सेप्टेम्बर २२ का दिन विश्व गैंडा दिवस मनाइन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'DNPWC National Rhino Count & WWF Global Observances',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-818',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-INTL',
    topic: 'Global NCD & Insulin Discovery Legacy',
    subtopicId: 'CA-INTL-35',
    subtopic: 'World Diabetes Day (November 14 — Sir Frederick Banting’s Birthday)',
    question:
      'Designated as an official UN Day in 2006 (Resolution 61/225) on the birthday of insulin co-discoverer **Sir Frederick Banting**, on which date is **World Diabetes Day** observed?',
    questionNe:
      'इन्सुलिनका सह–आविष्कारक **सर फ्रेडरिक ब्यान्टिङ** को जन्मजयन्तीका अवसरमा संयुक्त राष्ट्र महासभाको प्रस्ताव ६१/२२५ द्वारा घोषित **विश्व मधुमेह दिवस (World Diabetes Day)** कहिले मनाइन्छ?',
    options: [
      { key: 'A', text: 'February 4', textNe: 'फेब्रुअरी ४' },
      { key: 'B', text: 'May 12', textNe: 'मे १२' },
      { key: 'C', text: 'September 29', textNe: 'सेप्टेम्बर २९' },
      { key: 'D', text: 'November 14', textNe: 'नोभेम्बर १४' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Created by IDF and WHO in 1991 and adopted by UNGA Resolution 61/225 in 2006, World Diabetes Day is observed every **November 14** (Sir Frederick Banting’s birthday).',
    explanationNe:
      'प्रत्येक वर्ष नोभेम्बर १४ (सर फ्रेडरिक ब्यान्टिङको जन्मदिन) मा विश्व मधुमेह दिवस मनाइन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'WHO / International Diabetes Federation (IDF)',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-819',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Transport & Multilateral Affairs target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-UN',
    topic: 'Specialized UN Agency Observances (IMO)',
    subtopicId: 'CA-UN-63',
    subtopic: 'World Maritime Day (Last Thursday of September — IMO London HQ)',
    question:
      'Celebrated by the London-headquartered **International Maritime Organization (IMO)** to promote safe, decarbonized international shipping, when does **World Maritime Day** traditionally fall each year?',
    questionNe:
      'लन्डनमा मुख्यालय रहेको **अन्तर्राष्ट्रिय सामुद्रिक सङ्गठन (IMO)** द्वारा सुरक्षित तथा हरित सामुद्रिक परिवहन प्रवर्द्धन गर्न **विश्व सामुद्रिक दिवस (World Maritime Day)** परम्परागत रूपमा कहिले मनाइन्छ?',
    options: [
      { key: 'A', text: 'Fixed date of January 1', textNe: 'जनवरी १ (स्थिर मिति)' },
      { key: 'B', text: 'Last Thursday of September (during the final week of September)', textNe: 'सेप्टेम्बर महिनाको अन्तिम बिहीबार' },
      { key: 'C', text: 'First Monday of May', textNe: 'मे महिनाको पहिलो सोमबार' },
      { key: 'D', text: 'December 25', textNe: 'डिसेम्बर २५' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'World Maritime Day is set by IMO during the last week of September — traditionally observed globally on the **last Thursday of September**.',
    explanationNe:
      'अन्तर्राष्ट्रिय सामुद्रिक सङ्गठन (IMO) ले प्रत्येक वर्ष सेप्टेम्बर महिनाको अन्तिम हप्ता (विशेषतः अन्तिम बिहीबार) विश्व सामुद्रिक दिवस मनाउँछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'International Maritime Organization (IMO) — Official Calendar',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-820',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-UN',
    topic: 'Global Postal Connectivity (UPU)',
    subtopicId: 'CA-UN-64',
    subtopic: 'World Post Day (October 9 — 1874 Treaty of Bern Founding UPU)',
    question:
      'Marking the anniversary of the **1874 Treaty of Bern** that established the **Universal Postal Union (UPU)** in Switzerland, on which date is **World Post Day (विश्व हुलाक दिवस)** observed worldwide?',
    questionNe:
      'सन् १८७४ मा स्विट्जरल्यान्डको बर्न सहरमा **विश्वव्यापी हुलाक सङ्घ (UPU)** स्थापना गर्ने बर्न सन्धिको सम्झनामा प्रत्येक वर्ष **विश्व हुलाक दिवस** कुन मितिमा मनाइन्छ?',
    options: [
      { key: 'A', text: 'May 17', textNe: 'मे १७' },
      { key: 'B', text: 'October 9', textNe: 'अक्टोबर ९' },
      { key: 'C', text: 'November 1', textNe: 'नोभेम्बर १' },
      { key: 'D', text: 'December 7', textNe: 'डिसेम्बर ७' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'World Post Day is celebrated every **October 9**, commemorating the signing of the Treaty of Bern on October 9, 1874 creating UPU (now a UN specialized agency headquartered in Bern; Nepal joined UPU in 1956).',
    explanationNe:
      'सन् १८७४ अक्टोबर ९ मा बर्न सन्धिमार्फत UPU स्थापना भएको दिनको सम्झनामा विश्वभर अक्टोबर ९ मा विश्व हुलाक दिवस मनाइन्छ (नेपाल सन् १९५६ मा UPU सदस्य बनेको हो)।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Universal Postal Union (UPU) / Postal Services Department Nepal',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-821',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-UN',
    topic: 'UNESCO Critical Inquiry Observance',
    subtopicId: 'CA-UN-65',
    subtopic: 'World Philosophy Day (Third Thursday of November — UNESCO)',
    question:
      'Proclaimed by UNESCO in 2005 to foster critical reasoning, ethical reflection, and intercultural dialogue, when is **World Philosophy Day** observed every year?',
    questionNe:
      'तार्किक चिन्तन, नैतिक विमर्श र अन्तरसांस्कृतिक संवाद प्रवर्द्धन गर्न UNESCO द्वारा सन् २००५ मा घोषित **विश्व दर्शन दिवस (World Philosophy Day)** प्रत्येक वर्ष कहिले मनाइन्छ?',
    options: [
      { key: 'A', text: 'Second Monday of February', textNe: 'फेब्रुअरीको दोस्रो सोमबार' },
      { key: 'B', text: 'First Tuesday of June', textNe: 'जुनको पहिलो मङ्गलबार' },
      { key: 'C', text: 'Third Thursday of November', textNe: 'नोभेम्बर महिनाको तेस्रो बिहीबार' },
      { key: 'D', text: 'Last Sunday of December', textNe: 'डिसेम्बरको अन्तिम आइतबार' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Introduced by UNESCO in 2002 and formalized by UNESCO’s General Conference in 2005, World Philosophy Day is celebrated annually on the **third Thursday of November**.',
    explanationNe:
      'UNESCO ले प्रत्येक वर्ष नोभेम्बर महिनाको तेस्रो बिहीबारलाई विश्व दर्शन दिवसका रूपमा मनाउने गर्दछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'UNESCO — World Philosophy Day',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-822',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-UN',
    topic: 'Science Diplomacy & Public Engagement',
    subtopicId: 'CA-UN-66',
    subtopic: 'World Science Day for Peace and Development (November 10 — UNESCO)',
    question:
      'Established by UNESCO in 2001 as a follow-up to the 1999 Budapest World Conference on Science, on which annual date is **World Science Day for Peace and Development** celebrated?',
    questionNe:
      'सन् १९९९ को बुडापेस्ट विश्व विज्ञान सम्मेलनको निष्कर्षस्वरूप UNESCO ले सन् २००१ मा स्थापना गरेको **शान्ति र विकासका लागि विश्व विज्ञान दिवस** प्रत्येक वर्ष कुन मितिमा मनाइन्छ?',
    options: [
      { key: 'A', text: 'February 11', textNe: 'फेब्रुअरी ११' },
      { key: 'B', text: 'September 17', textNe: 'सेप्टेम्बर १७' },
      { key: 'C', text: 'November 10', textNe: 'नोभेम्बर १०' },
      { key: 'D', text: 'December 2', textNe: 'डिसेम्बर २' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'UNESCO celebrates **World Science Day for Peace and Development** every **November 10** (distinct from Nepal’s National Science Day on Ashwin 1 and International Day of Women and Girls in Science on February 11).',
    explanationNe:
      'UNESCO द्वारा सन् २००२ देखि प्रत्येक वर्ष नोभेम्बर १० मा शान्ति र विकासका लागि विश्व विज्ञान दिवस मनाइन्छ (नेपालको राष्ट्रिय विज्ञान दिवस असोज १ मा पर्दछ)।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'UNESCO — World Science Day for Peace and Development',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-823',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / DRR & Sendai Framework target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-UN',
    topic: 'Coastal Hazard Early Warning Awareness',
    subtopicId: 'CA-UN-67',
    subtopic: 'World Tsunami Awareness Day (November 5 — Japanese "Inamura-no-Hi" Heritage)',
    question:
      'Designated by UN General Assembly Resolution 70/203 in 2015 after Japan’s historic *"Inamura-no-Hi"* (1854 rice-sheaf fire early-warning story), on which date is **World Tsunami Awareness Day** observed?',
    questionNe:
      'सन् १८५४ को जापानको ऐतिहासिक *"इनामुरा–नो–ही"* पूर्वचेतावनी घटनाको स्मरणमा संयुक्त राष्ट्र महासभाको प्रस्ताव ७०/२०३ द्वारा घोषित **विश्व सुनामी सचेतना दिवस** कुन मितिमा मनाइन्छ?',
    options: [
      { key: 'A', text: 'March 11', textNe: 'मार्च ११' },
      { key: 'B', text: 'October 13', textNe: 'अक्टोबर १३' },
      { key: 'C', text: 'November 5', textNe: 'नोभेम्बर ५' },
      { key: 'D', text: 'December 26', textNe: 'डिसेम्बर २६' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Proposed by Japan and adopted by UNGA Resolution 70/203, World Tsunami Awareness Day is marked annually on **November 5** (recall that on November 5, 1854, Hamaguchi Goryo set fire to harvested rice sheaves on a hillside to guide villagers away from an incoming tsunami).',
    explanationNe:
      'सन् १८५४ नोभेम्बर ५ मा जापानमा धानको कुन्युमा आगो लगाई गाउँलेलाई सुनामीबाट बचाएको ऐतिहासिक दृष्टान्तमा आधारित भई संयुक्त राष्ट्र महासभाले नोभेम्बर ५ लाई विश्व सुनामी सचेतना दिवस घोषणा गरेको हो।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'UNDRR — World Tsunami Awareness Day',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-824',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Green Economy & Agro-Forestry target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-ENV',
    topic: 'Sustainable Bamboo Agro-Forestry & Artisan Industry',
    subtopicId: 'CA-ENV-29',
    subtopic: 'World Bamboo Day (September 18 — World Bamboo Organization)',
    question:
      'Officially declared by the **World Bamboo Organization** at the 8th World Bamboo Congress in Bangkok (2009) to advance climate-resilient agro-forestry and bamboo enterprise, on which date is **World Bamboo Day** marked?',
    questionNe:
      'सन् २००९ मा बैंककमा सम्पन्न आठौँ विश्व बाँस सम्मेलनबाट **विश्व बाँस सङ्गठन (WBO)** द्वारा घोषित **विश्व बाँस दिवस (World Bamboo Day)** प्रत्येक वर्ष कुन मितिमा मनाइन्छ?',
    options: [
      { key: 'A', text: 'July 11', textNe: 'जुलाई ११' },
      { key: 'B', text: 'September 18', textNe: 'सेप्टेम्बर १८' },
      { key: 'C', text: 'October 2', textNe: 'अक्टोबर २' },
      { key: 'D', text: 'November 21', textNe: 'नोभेम्बर २१' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'World Bamboo Day is observed annually on **September 18** (celebrated notably in Nepal’s eastern hill districts such as Khotang/Diktel–Ilam supporting green construction and local crafts).',
    explanationNe:
      'सन् २००९ देखि प्रत्येक वर्ष सेप्टेम्बर १८ मा विश्व बाँस दिवस मनाइन्छ (नेपालमा पनि खोटाङको दिक्तेल लगायत विभिन्न स्थानमा बाँस सम्मेलन तथा दिवस मनाइन्छ)।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'World Bamboo Organization / Agro-Forestry Observances',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-825',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-ENV',
    topic: 'Blue Economy & BBNJ Marine Treaty Context',
    subtopicId: 'CA-ENV-30',
    subtopic: 'World Oceans Day (June 8 — UNGA Resolution 63/111)',
    question:
      'Recognized under UN General Assembly Resolution 63/111 (2008) to safeguard marine ecosystems, combat plastic pollution, and support blue-economy governance, on which date is **World Oceans Day** observed annually?',
    questionNe:
      'सामुद्रिक पारिस्थितिक प्रणाली संरक्षण र निलो अर्थतन्त्र प्रवर्द्धन गर्न संयुक्त राष्ट्र महासभाको प्रस्ताव ६३/१११ (२००८) द्वारा मान्यता प्राप्त **विश्व महासागर दिवस (World Oceans Day)** कुन मितिमा मनाइन्छ?',
    options: [
      { key: 'A', text: 'May 20', textNe: 'मे २०' },
      { key: 'B', text: 'June 8', textNe: 'जुन ८' },
      { key: 'C', text: 'August 19', textNe: 'अगस्ट १९' },
      { key: 'D', text: 'October 31', textNe: 'अक्टोबर ३१' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'World Oceans Day falls on **June 8** every year (following its initial 1992 Rio Earth Summit proposal and formal 2008 UNGA designation).',
    explanationNe:
      'संयुक्त राष्ट्र महासभाको प्रस्ताव ६३/१११ अनुसार सन् २००९ देखि प्रत्येक वर्ष जुन ८ मा विश्व महासागर दिवस मनाइन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'United Nations Division for Ocean Affairs and the Law of the Sea',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-826',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-ENV',
    topic: 'Global Big-Cat Awareness Calendar',
    subtopicId: 'CA-ENV-31',
    subtopic: 'World Lion Day (August 10)',
    question:
      'Just two days ahead of World Elephant Day in mid-August, on which annual date is **World Lion Day** observed globally to raise awareness of dwindling African and Asiatic lion populations?',
    questionNe:
      'अफ्रिकी तथा एसियाली सिंहहरूको घट्दो सङ्ख्याबारे सचेतना फैलाउन विश्व हात्ती दिवसभन्दा ठीक दुई दिनअघि प्रत्येक वर्ष **विश्व सिंह दिवस (World Lion Day)** कुन मितिमा मनाइन्छ?',
    options: [
      { key: 'A', text: 'July 29', textNe: 'जुलाई २९' },
      { key: 'B', text: 'August 10', textNe: 'अगस्ट १०' },
      { key: 'C', text: 'September 22', textNe: 'सेप्टेम्बर २२' },
      { key: 'D', text: 'October 4', textNe: 'अक्टोबर ४' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'World Lion Day has been observed every **August 10** since 2013 (two days prior to World Elephant Day on August 12).',
    explanationNe:
      'सन् २०१३ देखि प्रत्येक वर्ष अगस्ट १० (विश्व हात्ती दिवस अगस्ट १२ भन्दा २ दिनअघि) मा विश्व सिंह दिवस मनाइन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Global Wildlife Conservation Calendar',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-827',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / NTC & ICT Governance target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-GOV',
    topic: 'National Regulatory Authorities of Nepal',
    subtopicId: 'CA-GOV-22',
    subtopic: 'Nepal Telecommunications Authority (NTA) — Establishment (2054 BS) & RTDF Mandate',
    question:
      'Established on **Falgun 20, 2054 BS (March 4, 1998)** under the **Telecommunications Act, 2053 BS**, which statutory autonomous regulator oversees telecom licensing, tariff approval, spectrum coordination, and the **Rural Telecommunications Development Fund (RTDF)** in Nepal?',
    questionNe:
      '**दूरसञ्चार ऐन, २०५३** अन्तर्गत वि.सं. **२०५४ फागुन २०** मा स्थापना भएको कुन स्वायत्त नियामक निकायले नेपालमा दूरसञ्चार अनुमतिपत्र, महसुल स्वीकृति, फ्रिक्वेन्सी समन्वय र **ग्रामीण दूरसञ्चार विकास कोष (RTDF)** व्यवस्थापन गर्दछ?',
    options: [
      { key: 'A', text: 'Securities Board of Nepal (SEBON)', textNe: 'नेपाल धितोपत्र बोर्ड' },
      { key: 'B', text: 'Nepal Telecommunications Authority (NTA / नेपाल दूरसञ्चार प्राधिकरण)', textNe: 'नेपाल दूरसञ्चार प्राधिकरण (NTA)' },
      { key: 'C', text: 'Civil Aviation Authority of Nepal (CAAN)', textNe: 'नेपाल नागरिक उड्डयन प्राधिकरण' },
      { key: 'D', text: 'Electricity Regulatory Commission (ERC)', textNe: 'विद्युत् नियमन आयोग' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'The **Nepal Telecommunications Authority (NTA)** was established on March 4, 1998 (Falgun 20, 2054 BS) under Section 3 of the Telecommunications Act, 2053 as the autonomous sector regulator administering operator licenses, QoS compliance, interconnection, and the 2% revenue-based RTDF for broadband rollout.',
    explanationNe:
      'नेपाल दूरसञ्चार प्राधिकरण (NTA) दूरसञ्चार ऐन, २०५३ बमोजिम वि.सं. २०५४ फागुन २० मा स्थापित स्वायत्त नियामक हो, जसले इजाजतपत्र, गुणस्तर मापदण्ड र ग्रामीण दूरसञ्चार विकास कोष (RTDF) परिचालन गर्दछ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Nepal Telecommunications Authority (NTA) / Telecommunications Act, 2053',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-828',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-GOV',
    topic: 'Federal Institutional Mandates Verification',
    subtopicId: 'CA-GOV-23',
    subtopic: 'Distinguishing NTA, ERC, DHM & NSO Responsibilities (Multi-Select)',
    question:
      'Which of the following statutory regulators and technical departments in Nepal are accurately matched with their core national mandate? (Select all correct options)',
    questionNe:
      'नेपालका नियामक निकाय तथा प्राविधिक विभागहरू र तिनको मुख्य कार्यक्षेत्रको सही जोडी कुन–कुन हुन्? (सही सबै विकल्प छान्नुहोस्)',
    options: [
      {
        key: 'A',
        text: 'National Statistics Office (NSO / राष्ट्रिय तथ्याङ्क कार्यालय, under OPMCM) — conducts the National Population & Housing Census and compiles official GDP/CPI national accounts',
        textNe: 'राष्ट्रिय तथ्याङ्क कार्यालय (NSO) — राष्ट्रिय जनगणना तथा आधिकारिक कुल गार्हस्थ्य उत्पादन र राष्ट्रिय लेखा तथ्याङ्क सङ्कलन',
      },
      {
        key: 'B',
        text: 'Department of Hydrology and Meteorology (DHM / जल तथा मौसम विज्ञान विभाग) — operates flood early-warning river gauges and national weather forecasting',
        textNe: 'जल तथा मौसम विज्ञान विभाग (DHM) — बाढी पूर्वचेतावनी र राष्ट्रिय मौसम पूर्वानुमान सेवा सञ्चालन',
      },
      {
        key: 'C',
        text: 'Electricity Regulatory Commission (ERC / विद्युत् नियमन आयोग) — regulates electricity tariffs, grid access codes, and PPA approvals',
        textNe: 'विद्युत् नियमन आयोग (ERC) — विद्युत् महसुल निर्धारण, ग्रिड कोड र विद्युत् खरिद सम्झौता नियमन',
      },
      {
        key: 'D',
        text: 'Nepal Telecommunications Authority (NTA) — issues commercial banking licenses and sets CRR/SLR monetary reserve ratios',
        textNe: 'नेपाल दूरसञ्चार प्राधिकरण (NTA) — वाणिज्य बैंक इजाजतपत्र जारी र CRR/SLR मौद्रिक दर तोक्ने कार्य',
      },
    ],
    correct_options: ['A', 'B', 'C'],
    is_multi_select: true,
    explanation:
      'NSO compiles the Census and national accounts (A), DHM runs hydrology/flood warning and weather forecasting (B), and ERC regulates power tariffs/grid access (C). Commercial bank licensing and CRR/SLR belong to Nepal Rastra Bank, not NTA (D is false).',
    explanationNe:
      'राष्ट्रिय तथ्याङ्क कार्यालय (A), जल तथा मौसम विज्ञान विभाग (B) र विद्युत् नियमन आयोग (C) को कार्यक्षेत्र सही छ। बैंक इजाजत र CRR/SLR नेपाल राष्ट्र बैंकको कार्यक्षेत्र भएकाले D गलत हो।',
    difficulty: 'Easy',
    marks: 2,
    sourceTitle: 'Government of Nepal — Institutional Mandates Compendium',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
];

export const EXTRA_BATCH19_NTC_QUESTIONS: QuizQuestion[] = [
  {
    id: 'NTC-L7-326',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering',
    topicId: 'NTC-NET',
    topic: 'Layer-2 Switching & Redundancy',
    subtopicId: 'NTC-NET-34',
    subtopic: 'LACP (IEEE 802.3ad / 802.1AX) EtherChannel Modes & Packet-Ordering Hash',
    question:
      'When configuring an **EtherChannel** link aggregation bundle between two core switches using **LACP (IEEE 802.1AX)**, which mode combination establishes an active bundle, and why does hardware load-balancing hash by **flow (src/dst MAC, IP, or L4 port)** instead of pure per-packet round-robin?',
    questionNe:
      'दुई कोर स्विचबीच **LACP (IEEE 802.1AX)** प्रयोग गरी **EtherChannel** लिङ्क बन्डल कन्फिगर गर्दा कुन मोड संयोजनले बन्डल सक्रिय बनाउँछ र प्याकेट–क्रमानुसार समस्या नआओस् भनी प्रति–प्याकेट राउन्ड–रोबिनको सट्टा **फ्लो–आधारित ह्यास (Flow hashing)** किन गरिन्छ?',
    options: [
      {
        key: 'A',
        text: 'Passive–Passive establishes LACP; per-packet round-robin is avoided solely to increase STP BPDU timers',
        textNe: 'Passive–Passive ले LACP बन्डल बनाउँछ; STP टाइमर बढाउन प्रति–प्याकेट रोकिएको हो',
      },
      {
        key: 'B',
        text: 'At least one side must be Active (Active–Active or Active–Passive); flow-based hashing keeps all packets of a single TCP/UDP session on one member link so out-of-order delivery does not trigger spurious TCP fast-retransmits',
        textNe: 'कम्तीमा एकतर्फ Active (Active–Active वा Active–Passive) हुनुपर्छ; फ्लो ह्यासले एउटै TCP/UDP सत्रका सबै प्याकेट एउटै सदस्य लिङ्कबाट पठाउने हुँदा क्रम बिग्रिएर अनावश्यक TCP पुनःप्रसारण हुँदैन',
      },
      {
        key: 'C',
        text: 'LACP bundles links strictly of mismatched speeds (e.g., 1 Gbps + 10 Gbps) without configuration alignment',
        textNe: 'LACP ले १ Gbps र १० Gbps जस्ता असमान गतिको लिङ्क सहजै मिसाएर बन्डल बनाउँछ',
      },
      {
        key: 'D',
        text: 'Passive–Passive actively sends LACPDU probes every 1 second across fiber trunks',
        textNe: 'Passive–Passive दुवैले प्रत्येक १ सेकेन्डमा LACPDU पठाएर बन्डल सुरु गर्दछन्',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'In LACP, `Active` initiates LACPDU negotiation while `Passive` only responds (`Passive–Passive` never forms a channel). Hashing by flow tuple guarantees frames in the same TCP stream traverse the exact same physical link, preserving in-order arrival.',
    explanationNe:
      'LACP मा दुवैतर्फ `Passive` भए बन्डल बन्दैन, कम्तीमा एकतर्फ `Active` चाहिन्छ। फ्लो ह्यास प्रयोग गर्दा एउटै TCP प्रवाह एउटै तारमा सीमित भई प्याकेट क्रम सुरक्षित रहन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'NTC Level 7 Computer Engineering Syllabus — Switched Campus Networks',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-327',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering',
    topicId: 'NTC-NET',
    topic: 'Layer-2 Access Security',
    subtopicId: 'NTC-NET-35',
    subtopic: 'Switch Port Security Violation Modes & IEEE 802.1X EAPOL Access Control',
    question:
      'In enterprise access-switch hardening, how does **Port Security `restrict` mode** differ from `protect` mode on unauthorized MAC addresses, and which protocol does **IEEE 802.1X** use between the Supplicant and Authenticator switch before IP assignment?',
    questionNe:
      'इन्टरप्राइज एक्सेस स्विच सुरक्षामा अनधिकृत MAC ठेगाना आउँदा **Port Security `restrict` र `protect` मोड** बीच के भिन्नता हुन्छ, र **IEEE 802.1X** ले Supplicant र Authenticator स्विचबीच कुन प्रोटोकल प्रयोग गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'Restrict silently drops without logging, while protect shuts down the port into err-disabled; 802.1X uses HTTP/2',
        textNe: 'Restrict ले लग नराखी ड्रप गर्छ र protect ले पोर्ट बन्द गर्छ; 802.1X ले HTTP/2 चलाउँछ',
      },
      {
        key: 'B',
        text: 'Both drop violating frames without err-disabling the port, but restrict increments violation counters and generates syslog/SNMP alerts while protect drops silently; 802.1X encapsulates EAP inside Layer-2 EAPOL frames',
        textNe: 'दुवैले पोर्ट बन्द नगरी अनधिकृत फ्रेम खसाल्छन्, तर restrict ले उल्लङ्घन गणना र syslog/SNMP चेतावनी पठाउँछ जबकि protect मौन रहन्छ; अनि 802.1X ले Layer-2 मा EAPOL फ्रेम प्रयोग गर्दछ',
      },
      {
        key: 'C',
        text: '802.1X permits unauthenticated DHCP and BGP peering before EAP success',
        textNe: '802.1X ले प्रमाणीकरणअघि नै BGP र पूर्ण ट्राफिक खोल्दछ',
      },
      {
        key: 'D',
        text: 'Port security limits maximum TCP connections rather than Layer-2 MAC addresses',
        textNe: 'Port security ले MAC ठेगानाको सट्टा TCP जडान सङ्ख्या सीमित गर्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Port Security violation actions are `shutdown` (err-disable + SNMP/syslog), `restrict` (drop unauthorized frames + log/counter), and `protect` (silent drop). IEEE 802.1X passes EAPOL (*EAP over LAN*, EtherType `0x888E`) on the access link and relays EAP inside RADIUS/Diameter to the backend server.',
    explanationNe:
      '`protect` ले मौन रूपले ड्रप गर्छ भने `restrict` ले ड्रपसँगै सुरक्षा उल्लङ्घन लग/काउन्टर बढाउँछ (`shutdown` ले पोर्ट err-disable गर्छ)। 802.1X मा Supplicant र स्विचबीच `EAPOL` चल्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'NTC Level 7 Computer Engineering Syllabus — Network Access Control',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-328',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering',
    topicId: 'NTC-SEC',
    topic: 'AAA Authentication Architecture',
    subtopicId: 'NTC-SEC-16',
    subtopic: 'RADIUS (UDP 1812/1813) vs TACACS+ (TCP 49) Operational Comparison',
    question:
      'When securing carrier-router CLI management versus broadband subscriber AAA, why is **TACACS+** preferred for network-device administrative command authorization while **RADIUS** dominates ISP subscriber accounting?',
    questionNe:
      'राउटर CLI प्रशासनिक नियन्त्रणमा **TACACS+** र ब्रोडब्यान्ड ग्राहक AAA मा **RADIUS** किन प्राथमिकतामा पर्दछन्?',
    options: [
      {
        key: 'A',
        text: 'TACACS+ runs over TCP port 49, encrypts the entire packet body, and strictly separates Authentication, Authorization (per-command CLI control), and Accounting; RADIUS runs over UDP (1812/1813), encrypts only the password attribute (classic), and combines AuthN + AuthZ',
        textNe: 'TACACS+ TCP पोर्ट ४९ मा चल्छ, सम्पूर्ण पेलोड इन्क्रिप्ट गर्छ र प्रति–कमान्ड CLI नियन्त्रणसहित AuthN, AuthZ र Accounting अलग राख्छ; जबकि RADIUS UDP (१८१२/१८१३) मा चल्छ, पासवर्ड भाग मात्र इन्क्रिप्ट गरी AuthN र AuthZ एकसाथ गर्दछ',
      },
      {
        key: 'B',
        text: 'RADIUS runs over TCP 443 and encrypts every packet header and body using AES-256 natively',
        textNe: 'RADIUS TCP पोर्ट ४४३ मा चल्छ र सम्पूर्ण हेडर/पेलोड इन्क्रिप्ट गर्छ',
      },
      {
        key: 'C',
        text: 'TACACS+ lacks accounting logs completely and runs exclusively over UDP broadcast',
        textNe: 'TACACS+ मा Accounting लग हुँदैन र UDP ब्रोडकास्टमा मात्र चल्छ',
      },
      {
        key: 'D',
        text: 'RADIUS is a Cisco-proprietary protocol unavailable on broadband BRAS/BNG gateways',
        textNe: 'RADIUS सिस्कोको निजी प्रोटोकल भएकाले BNG गेटवेमा चल्दैन',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'TACACS+ uses reliable TCP (port 49), encrypts the full body after the header, and provides fine-grained per-command authorization ideal for router admins. Open-standard RADIUS uses stateless UDP (1812 Auth / 1813 Acct) with extensive carrier accounting attributes for PPPoE/IPoE/Wi-Fi subscribers.',
    explanationNe:
      'TACACS+ ले TCP ४९, पूर्ण पेलोड इन्क्रिप्सन र सूक्ष्म प्रति–कमान्ड CLI अनुमति दिने भएकाले उपकरण प्रशासनमा, र हल्का UDP १८१२/१८१३ मा व्यापक ग्राहक लेखाजोखा (Accounting) हुने RADIUS ब्रोडब्यान्ड ग्राहक सेवामा प्रयोग गरिन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'NTC Level 7 Computer Engineering Syllabus — AAA & Telecom Security',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-329',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering',
    topicId: 'NTC-NET',
    topic: 'First-Hop Redundancy Protocols (FHRP)',
    subtopicId: 'NTC-NET-36',
    subtopic: 'GLBP (Active Virtual Gateway & Multiple Active Virtual Forwarders) vs HSRP/VRRP',
    question:
      'Unlike single-gateway-active **HSRP** or **VRRP** (where backup routers sit idle for a given virtual IP), how does **GLBP (Gateway Load Balancing Protocol)** achieve automatic uplink load-sharing across up to 4 gateway routers for hosts pointing to one default gateway IP?',
    questionNe:
      'कुनै एक भर्चुअल IP का लागि अन्य राउटर निष्क्रिय बस्ने **HSRP/VRRP** भन्दा फरक, **GLBP (Gateway Load Balancing Protocol)** ले एउटै डिफल्ट गेटवे IP प्रयोग गर्ने होस्टहरूको ट्राफिक ४ वटासम्म गेटवे राउटरमा कसरी स्वचालित लोड–ब्यालेन्सिङ गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'By installing BGP full tables on every Windows/Linux desktop endpoint',
        textNe: 'प्रत्येक डेस्कटप होस्टमा पूर्ण BGP तालिका राखेर',
      },
      {
        key: 'B',
        text: 'One elected Active Virtual Gateway (AVG) responds to client ARP requests for the shared Virtual IP by handing out distinct Virtual MAC addresses assigned to different Active Virtual Forwarders (AVFs) in round-robin, weighted, or host-dependent fashion',
        textNe: 'निर्वाचित Active Virtual Gateway (AVG) ले साझा भर्चुअल IP का लागि आउने ARP अनुरोधमा फरक–फरक Active Virtual Forwarders (AVFs) का अलग भर्चुअल MAC ठेगाना वितरण गरी ट्राफिक बाँडफाँट गर्दछ',
      },
      {
        key: 'C',
        text: 'By alternating the Virtual IPv4 address every 3 seconds via DHCP NAKs',
        textNe: 'प्रत्येक ३ सेकेन्डमा भर्चुअल IP ठेगाना बदलेर',
      },
      {
        key: 'D',
        text: 'By disabling ARP entirely and bridging all subnets through NAT444',
        textNe: 'ARP पूर्ण बन्द गरी सबै सबनेट NAT444 मा जोडेर',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'GLBP elects one **AVG** (which hands out up to 4 distinct virtual MACs on ARP queries for the single Virtual IP) and up to 4 **AVFs** that simultaneously forward host packets — utilizing redundant uplink bandwidth without needing multiple HSRP/VRRP groups.',
    explanationNe:
      'GLBP मा एक AVG राउटरले एउटै भर्चुअल IP को ARP जवाफमा ४ वटासम्म AVF राउटरका छुट्टाछुट्टै भर्चुअल MAC प्रदान गर्ने भएकाले एउटै सबनेटको अपलिङ्क ब्यान्डविड्थ सबै सक्रिय गेटवेमा उपयोग हुन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'NTC Level 7 Computer Engineering Syllabus — High Availability Routing',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-330',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering',
    topicId: 'NTC-NET',
    topic: 'Scalable Loop-Free Layer-2 Topologies',
    subtopicId: 'NTC-NET-37',
    subtopic: 'MSTP (IEEE 802.1s) Multi-VLAN Instance Mapping vs Per-VLAN Spanning Tree',
    question:
      'When running 1,000 VLANs over a dual-homed Metro-Ethernet access ring, why does **MSTP (IEEE 802.1s)** scale far better than Per-VLAN Spanning Tree (PVST+) while still permitting dual-uplink load balancing?',
    questionNe:
      '१,००० वटा VLAN भएका मेट्रो–इथरनेट स्विच रिङमा प्रति–VLAN छुट्टै ट्री चलाउने PVST+ को तुलनामा **MSTP (IEEE 802.1s)** किन अत्यधिक स्केलेबल छ र डुअल–अपलिङ्क लोड ब्यालेन्सिङ कसरी सम्भव बनाउँछ?',
    options: [
      {
        key: 'A',
        text: 'MSTP eliminates BPDU messages completely and forwards broadcast storms indefinitely',
        textNe: 'MSTP ले BPDU सन्देश पूर्ण हटाएर ब्रोडकास्ट सधैँ पठाइरहन्छ',
      },
      {
        key: 'B',
        text: 'MSTP maps arbitrary groups of VLANs into a small number of Multiple Spanning Tree Instances (MSTIs — e.g., VLANs 1–500 on MSTI 1 via Link A, 501–1000 on MSTI 2 via Link B), carrying all instance info compactly inside a single RSTP-compatible BPDU',
        textNe: 'MSTP ले धेरै VLAN लाई थोरै संख्याका MSTI समूहमा बाँड्छ (जस्तै VLAN १–५०० MSTI 1 मा र ५०१–१००० MSTI 2 मा) र एउटै RSTP–सङ्गत BPDU भित्र सबै इन्स्ट्यान्सको जानकारी पठाएर CPU/लिङ्क भार घटाउँछ',
      },
      {
        key: 'C',
        text: 'MSTP locks all 1,000 VLANs onto one blocked link with zero failover',
        textNe: 'MSTP ले सबै १,००० VLAN लाई एउटै ब्लक भएको लिङ्कमा सीमित राख्छ',
      },
      {
        key: 'D',
        text: 'MSTP requires switches to run OSPF Area 0 inside every 802.1Q trunk',
        textNe: 'MSTP का लागि प्रत्येक ८०२.१Q ट्रङ्कमा OSPF चलाउनु आवश्यक हुन्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'PVST+ runs 1,000 independent STP instances and sends 1,000 BPDUs every 2 seconds, overloading switch CPUs. IEEE 802.1s MSTP decouples VLANs from spanning-tree instances (e.g., 2–4 MSTIs serving 1,000 VLANs), achieving rapid RSTP convergence plus per-instance root load balancing.',
    explanationNe:
      '१,००० VLAN मा १,००० छुट्टै STP इन्स्ट्यान्स चलाउँदा CPU लोड उच्च हुन्छ; MSTP ले थोरै MSTI इन्स्ट्यान्समा धेरै VLAN समेटी एउटै BPDU बाट द्रुत कन्भर्जेन्स र अपलिङ्क लोड–साझेदारी दिन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'NTC Level 7 Computer Engineering Syllabus — Carrier Ethernet Switching',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-331',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering',
    topicId: 'NTC-ALG',
    topic: 'Self-Adjusting Search Trees',
    subtopicId: 'NTC-ALG-24',
    subtopic: 'Splay Tree — Amortized O(log n) & Working-Set Locality via Zig-Zig / Zig-Zag Rotations',
    question:
      'What unique structural property gives a **Splay Tree** (Tarjan & Sleator) $O(\\log n)$ amortized operation complexity AND makes recently accessed keys significantly faster to look up on subsequent queries without storing balance metadata?',
    questionNe:
      '**स्पले ट्री (Splay Tree)** लाई ब्यालेन्स ट्याग बिना नै $O(\\log n)$ एमोर्टाइज्ड जटिलता प्रदान गर्ने र हालसालै खोजिएका कुञ्जी (Keys) लाई पुनः खोज्दा झन् छिटो बनाउने अद्वितीय गुण कुन हो?',
    options: [
      {
        key: 'A',
        text: 'Every search, insertion, or access "splays" the target node to the root using zig, zig-zig, and zig-zag double rotations, naturally shrinking path lengths for frequently accessed items',
        textNe: 'प्रत्येक खोजी वा पहुँचमा लक्षित नोडलाई zig, zig-zig र zig-zag रोटेसनद्वारा सिधै रूटमा ल्याइन्छ (Splaying), जसले बारम्बार प्रयोग हुने नोडहरू रूट नजिक राखेर टेम्पोरल लोक्यालिटीको लाभ दिन्छ',
      },
      {
        key: 'B',
        text: 'It enforces strict AVL height-balance difference ≤ 1 after every rotation',
        textNe: 'यसले प्रत्येक रोटेसनपछि AVL उचाइ अन्तर ≤ १ अनिवार्य गर्दछ',
      },
      {
        key: 'C',
        text: 'It guarantees O(1) strict worst-case time for every individual search operation',
        textNe: 'यसले प्रत्येक एकल खोजीमा कडा O(1) वर्स्ट–केस समयको ग्यारेन्टी दिन्छ',
      },
      {
        key: 'D',
        text: 'It stores all elements in an unsorted doubly linked list without parent pointers',
        textNe: 'यसले सबै तत्त्वलाई क्रमबद्ध नगरी डबली लिङ्क्ड लिस्टमा राख्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Splay trees maintain no height or color bits; instead, splaying moves accessed nodes to the root via zig-zig / zig-zag steps (which halves depths along the search path!). While a single degenerate search can be $O(n)$, any sequence of $m$ operations takes $O(m \\log n)$ amortized time and satisfies the Working-Set property.',
    explanationNe:
      'Splay Tree ले उचाइ वा रङ भण्डारण नगरी पहुँच गरिएको नोडलाई `zig-zig`/`zig-zag` रोटेसनबाट रूटमा सार्छ; यसले एमोर्टाइज्ड $O(\\log n)$ समय र बारम्बार खोजिने कुञ्जीका लागि द्रुत पहुँच दिन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'NTC Level 7 Computer Engineering Syllabus — Advanced Data Structures',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-332',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering',
    topicId: 'NTC-ALG',
    topic: 'Priority Queues & Graph Shortest-Path Speedups',
    subtopicId: 'NTC-ALG-25',
    subtopic: 'Fibonacci Heap — O(1) Amortized Decrease-Key & O(E + V log V) Dijkstra',
    question:
      'How does replacing a binary min-heap with a **Fibonacci Heap** improve the theoretical asymptotic runtime of **Dijkstra’s single-source shortest path algorithm** on dense graphs ($E = \\Theta(V^2)$)?',
    questionNe:
      'बाइनरी मिन–हिपको सट्टा **फिबोनाची हिप (Fibonacci Heap)** प्रयोग गर्दा बाक्लो ग्राफ ($E = \\Theta(V^2)$) मा **डाइक्स्ट्रा (Dijkstra)** एल्गोरिदमको सैद्धान्तिक समय जटिलता कसरी सुधार हुन्छ?',
    options: [
      {
        key: 'A',
        text: 'Extract-Min improves to O(1) worst-case while Decrease-Key rises to O(V)',
        textNe: 'Extract-Min O(1) र Decrease-Key O(V) हुन्छ',
      },
      {
        key: 'B',
        text: 'Fibonacci Heap performs Insert, Merge, and Decrease-Key (via cascading cuts) in O(1) amortized time while Extract-Min stays O(log V) amortized — lowering Dijkstra from O((V+E) log V) down to O(E + V log V)',
        textNe: 'फिबोनाची हिपमा Insert, Merge र Decrease-Key (Cascading cuts मार्फत) एमोर्टाइज्ड O(1) समयमा र Extract-Min O(log V) मा हुने भएकाले डाइक्स्ट्रा O((V+E) log V) बाट O(E + V log V) मा घट्दछ',
      },
      {
        key: 'C',
        text: 'Fibonacci Heap lets Dijkstra compute shortest paths with negative cycles cleanly',
        textNe: 'फिबोनाची हिपले डाइक्स्ट्रामा ऋणात्मक चक्र पनि सहजै हल गर्दछ',
      },
      {
        key: 'D',
        text: 'Both heaps yield identical O(V³) asymptotic complexity',
        textNe: 'दुवै हिपले समान O(V³) समय जटिलता दिन्छन्',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Dijkstra performs up to $V$ `extract-min` calls and up to $E$ `decrease-key` calls. A Fibonacci Heap reduces `decrease-key` from $O(\\log V)$ to $O(1)$ amortized via lazy tree consolidation and cascading cuts, yielding $O(E + V \\log V)$ total runtime.',
    explanationNe:
      'डाइक्स्ट्रामा $V$ पटक `extract-min` र $E$ पटक `decrease-key` चल्छ। फिबोनाची हिपमा `decrease-key` एमोर्टाइज्ड $O(1)$ हुने हुँदा जम्मा समय $O(E + V \\log V)$ हुन जान्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'NTC Level 7 Computer Engineering Syllabus — Algorithms & Complexity',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-333',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering',
    topicId: 'NTC-ALG',
    topic: 'Hashing-Based Pattern Matching',
    subtopicId: 'NTC-ALG-26',
    subtopic: 'Rabin–Karp Rolling Hash — O(1) Window Slide, Hash Collision Check & Worst-Case O(nm)',
    question:
      'In the **Rabin–Karp** string matching algorithm searching text of length $n$ for a pattern of length $m$, what mechanism updates the window hash in $O(1)$ per character step, and why must a **spurious hit verification** still run upon hash equality?',
    questionNe:
      'लम्बाइ $n$ को पाठमा लम्बाइ $m$ को ढाँचा खोज्ने **राबिन–कार्प (Rabin–Karp)** एल्गोरिदममा प्रत्येक अक्षर सर्दा ह्यास मान $O(1)$ मा कसरी अद्यावधिक हुन्छ, र ह्यास मिलेपछि पनि **प्रत्यक्ष अक्षर तुलना** किन गर्नुपर्छ?',
    options: [
      {
        key: 'A',
        text: 'Polynomial rolling hash modulo a prime subtracts the outgoing leading term and adds the incoming character in O(1); direct character comparison rejects hash collisions (spurious hits) where distinct substrings map to the same hash modulo q',
        textNe: 'रोलिङ पोलिनोमियल ह्यासले पुरानो पहिलो अक्षर घटाई नयाँ अक्षर जोडेर O(1) मा ह्यास निकाल्छ; तर फरक सबस्ट्रिङहरूको मोड्युलो ह्यास संयोगले मिल्न सक्ने (Spurious hit) हुँदा प्रत्यक्ष अक्षर तुलना गरी शुद्धता प्रमाणित गर्नुपर्छ',
      },
      {
        key: 'B',
        text: 'Rolling hash recomputes SHA-256 over all m characters at every index',
        textNe: 'प्रत्येक स्थानमा सम्पूर्ण m अक्षरको SHA-256 पुनः गणना गरिन्छ',
      },
      {
        key: 'C',
        text: 'Modular arithmetic guarantees zero hash collisions for any prime q',
        textNe: 'अभाज्य सङ्ख्या q बाट मोड्युलो गर्दा ह्यास टकराव शून्य हुने ग्यारेन्टी रहन्छ',
      },
      {
        key: 'D',
        text: 'Rabin–Karp achieves deterministic worst-case O(n) even on adversarial collisions without verification',
        textNe: 'प्रत्यक्ष जाँच बिना नै Rabin–Karp ले सधैँ O(n) वर्स्ट–केस दिन्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Rabin–Karp shifts the polynomial rolling hash $H_{s+1} = (d(H_s - T[s+1] d^{m-1}) + T[s+m+1]) \\bmod q$ in $O(1)$ time, achieving $O(n+m)$ expected performance (and shining on multi-pattern/2D searches), while falling back to explicit $O(m)$ comparison on hash matches (making pathological all-collision worst case $O(nm)$).',
    explanationNe:
      'रोलिङ ह्यासले स्लाइडिङ विन्डो ह्यास $O(1)$ मा अद्यावधिक गर्छ, तर ह्यास कोलिजन (Spurious hit) बाट जोगिन ह्यास मिल्दा अक्षर–अक्षर रुजु गर्नैपर्छ (औसत समय $O(n+m)$, वर्स्ट–केस $O(nm)$)।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'NTC Level 7 Computer Engineering Syllabus — String Algorithms',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-334',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering',
    topicId: 'NTC-ALG',
    topic: 'Multi-Pattern Intrusion Detection & Lexical Scanning',
    subtopicId: 'NTC-ALG-27',
    subtopic: 'Aho–Corasick Automaton — Trie + Failure Links + Dictionary Suffix Links in O(n + Σ|P| + z)',
    question:
      'Why do deep-packet inspection (DPI) intrusion-detection engines (like early Snort/Suricata signatures) compile thousands of fixed byte patterns into an **Aho–Corasick Automaton** rather than running KMP separately for each pattern?',
    questionNe:
      'हजारौँ सिग्नेचर ढाँचा एकैसाथ जाँच्ने डीप–प्याकेट इन्स्पेक्सन (DPI) प्रणालीमा प्रत्येक ढाँचाका लागि छुट्टाछुट्टै KMP चलाउनुको सट्टा **अहो–कोरासिक अटोमेटन (Aho–Corasick Automaton)** किन प्रयोग गरिन्छ?',
    options: [
      {
        key: 'A',
        text: 'Because Aho–Corasick compresses k patterns into a single Trie augmented with BFS-computed failure links and output dictionary links, locating ALL z occurrences of ALL patterns in a single linear O(n + Σ|P_i| + z) scan independent of dictionary size k',
        textNe: 'Aho–Corasick ले सबै k ढाँचालाई एउटै Trie मा राखी BFS द्वारा failure link र output link थप्दछ, जसले प्याकेट टेक्स्ट एकैपटक पढ्दा O(n + Σ|P_i| + z) समयमै सबै ढाँचाका मिलान पत्ता लगाउँछ',
      },
      {
        key: 'B',
        text: 'Because Aho–Corasick requires sorting the entire input packet alphabetically before matching',
        textNe: 'यसले मिलानअघि पूरा प्याकेटलाई वर्णानुक्रममा क्रमबद्ध गर्ने भएकाले',
      },
      {
        key: 'C',
        text: 'Because KMP cannot match patterns containing repeated characters',
        textNe: 'KMP ले दोहोरिने अक्षर भएका ढाँचा खोज्न नसक्ने भएकाले',
      },
      {
        key: 'D',
        text: 'Because Aho–Corasick takes O(k · n²) worst-case time per packet',
        textNe: 'यसले प्रति–प्याकेट O(k · n²) समय लिने भएकाले',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Running KMP $k$ times takes $O(k n + \\sum |P_i|)$. Aho–Corasick builds one finite automaton over the dictionary trie with KMP-style failure links (plus output links to report shorter suffix matches), scanning the stream in one pass in $O(n + \\sum |P_i| + z)$ time.',
    explanationNe:
      '$k$ पटक KMP चलाउँदा $O(kn)$ लाग्छ, तर Aho–Corasick ले एउटै Trie + failure links अटोमेटन बनाई एउटै स्क्यानमा ($O(n + \\sum |P_i| + z)$) हजारौँ सिग्नेचर एकसाथ पत्ता लगाउँछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'NTC Level 7 Computer Engineering Syllabus — Automata & DPI Engines',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-335',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering',
    topicId: 'NTC-ALG',
    topic: 'Dynamic Programming Graph Algorithms',
    subtopicId: 'NTC-ALG-28',
    subtopic: 'Floyd–Warshall All-Pairs Shortest Paths (O(V³) & Negative-Cycle Check d[i][i] < 0)',
    question:
      'In the **Floyd–Warshall** all-pairs shortest paths algorithm ($O(V^3)$ time, $O(V^2)$ space), what does the outer loop index $k = 1 \\dots V$ represent in the transition $D[i][j] = \\min(D[i][j],\\; D[i][k] + D[k][j])$, and how does the final matrix immediately reveal a **negative-weight cycle**?',
    questionNe:
      '**फ्लोयड–वार्शल (Floyd–Warshall)** All-Pairs Shortest Paths एल्गोरिदममा $D[i][j] = \\min(D[i][j], D[i][k] + D[k][j])$ को बाहिरी लुप $k$ ले के जनाउँछ र अन्तिम म्याट्रिक्सले **ऋणात्मक–तौल चक्र (Negative Cycle)** कसरी तुरुन्त देखाउँछ?',
    options: [
      {
        key: 'A',
        text: 'k is the maximum edge hop count; negative cycle exists if any off-diagonal D[i][j] is ∞',
        textNe: 'k ले अधिकतम हप सङ्ख्या जनाउँछ; विकर्ण बाहिर ∞ देखिए ऋणात्मक चक्र हुन्छ',
      },
      {
        key: 'B',
        text: 'k restricts allowed intermediate vertices along paths to {1..k}; after completion, a negative-weight cycle exists on some vertex i if and only if any diagonal entry D[i][i] < 0',
        textNe: 'k ले पथमा प्रयोग गर्न पाइने मध्यवर्ती शिखरहरूको सेट {1..k} जनाउँछ; प्रक्रिया पूरा भएपछि कुनै मुख्य विकर्ण मान D[i][i] < 0 भएमा ऋणात्मक चक्र अवस्थित रहेको प्रमाणित हुन्छ',
      },
      {
        key: 'C',
        text: 'Floyd–Warshall works only on unweighted undirected trees without negative edges',
        textNe: 'फ्लोयड–वार्शल तौल नभएको अदिशात्मक ट्रीमा मात्र चल्छ',
      },
      {
        key: 'D',
        text: 'The outer loop k can safely be moved inside the i and j loops without altering correctness',
        textNe: 'k लुपलाई i र j लुपभित्र सार्दा पनि नतिजा सधैँ उही रहन्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Floyd–Warshall incrementally enlarges the allowed intermediate vertex set $\\{1 \\dots k\\}$ (meaning $k$ MUST be the outermost loop!). Negative edges are allowed, and if any vertex can reach itself with strictly negative total cost ($D[i][i] < 0$), a negative-weight cycle exists.',
    explanationNe:
      'Floyd–Warshall मा बाहिरी लुप $k$ ले अनुमति प्राप्त मध्यवर्ती नोडहरू $\\{1..k\\}$ विस्तार गर्छ (तसर्थ $k$ बाहिरै हुनुपर्छ)। अन्त्यमा कुनै पनि $D[i][i] < 0$ देखिए ग्राफमा ऋणात्मक चक्र रहेको बुझिन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'NTC Level 7 Computer Engineering Syllabus — Graph Algorithms',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-336',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering',
    topicId: 'NTC-OS',
    topic: 'Deadlock Avoidance & Resource Allocation',
    subtopicId: 'NTC-OS-22',
    subtopic: 'Banker’s Algorithm — Safe State vs Unsafe State (Need ≤ Work Verification)',
    question:
      'Suppose a multi-resource system running Dijkstra’s **Banker’s Algorithm** evaluates a resource request and determines the resulting allocation is an **unsafe state**. What exact implication follows?',
    questionNe:
      'डाइक्स्ट्राको **ब्याङ्कर एल्गोरिदम (Banker’s Algorithm)** ले कुनै स्रोत अनुरोध जाँच्दा नतिजा **असुरक्षित अवस्था (Unsafe State)** देखिएमा त्यसको ठीक प्राविधिक अर्थ के हुन्छ?',
    options: [
      {
        key: 'A',
        text: 'The system is already guaranteed deadlocked at that exact millisecond',
        textNe: 'प्रणाली त्यही क्षण नै डेडलक भइसकेको निश्चित हुन्छ',
      },
      {
        key: 'B',
        text: 'No safe completion sequence exists for all processes using their declared maximum needs — meaning deadlock MAY occur if processes subsequently request their full remaining Need, so Banker’s Algorithm denies/defers the request',
        textNe: 'सबै प्रक्रियाका अधिकतम आवश्यकता (Need ≤ Work) क्रमशः पूरा गर्ने सुरक्षित क्रम (Safe Sequence) फेला परेन — यदि प्रक्रियाहरूले पछि बाँकी स्रोत मागेमा डेडलक हुन सक्ने जोखिम रहेकाले अनुरोध अस्वीकार वा स्थगित गरिन्छ',
      },
      {
        key: 'C',
        text: 'The OS immediately kills all running processes via SIGKILL',
        textNe: 'OS ले सबै चलिरहेका प्रक्रिया तुरुन्त SIGKILL बाट मार्दछ',
      },
      {
        key: 'D',
        text: 'Unsafe state means available resources exceed maximum demand across every process',
        textNe: 'असुरक्षित अवस्था भन्नाले उपलब्ध स्रोत सबै प्रक्रियाको मागभन्दा धेरै भएको अवस्था हो',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Deadlocked states are a strict subset of Unsafe states: an *unsafe* state is not necessarily deadlocked *yet* (processes might finish without claiming their full `Max`), but the OS cannot guarantee deadlock avoidance, so Banker’s Algorithm blocks transitions into unsafe states.',
    explanationNe:
      'सबै असुरक्षित अवस्था तुरुन्त डेडलक नै भइसकेका हुँदैनन्, तर सुरक्षित क्रम नभएकोले पछि प्रक्रियाले अधिकतम माग गरे डेडलक पर्न सक्ने हुँदा ब्याङ्कर एल्गोरिदमले असुरक्षित अवस्थामा जान दिँदैन।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'NTC Level 7 Computer Engineering Syllabus — Operating Systems Deadlocks',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-337',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering',
    topicId: 'NTC-OS',
    topic: 'Concurrent Synchronization Algorithms',
    subtopicId: 'NTC-OS-23',
    subtopic: 'Peterson’s Two-Process & Lamport’s Bakery Algorithm Under Modern Out-of-Order CPUs',
    question:
      'Although **Peterson’s Algorithm** (`flag[i]=true; turn=j; while(flag[j] && turn==j);`) and **Lamport’s Bakery Algorithm** mathematically guarantee mutual exclusion, progress, and bounded waiting under **sequential consistency**, why can naive C implementations without memory fences fail on modern multicore x86/ARM CPUs?',
    questionNe:
      '**पिटरसन एल्गोरिदम** र **ल्याम्पोर्टको बेकरी एल्गोरिदम** ले सिक्वेन्सियल कन्सिस्टेन्सीमा म्यूचुअल एक्सक्लुजन र बाउन्डेड वेटिङ प्रमाणित गरे तापनि आधुनिक मल्टिकोर x86/ARM प्रोसेसरमा मेमोरी फेन्स बिनाको साधारण C कोड किन असफल हुन सक्छ?',
    options: [
      {
        key: 'A',
        text: 'Because modern CPUs lack cache lines larger than 1 byte',
        textNe: 'आधुनिक CPU मा १ बाइटभन्दा ठूलो क्यास लाइन नहुने भएकाले',
      },
      {
        key: 'B',
        text: 'Because store buffers and out-of-order memory reordering allow a core’s local load of flag[j] to execute speculatively before its own store to flag[i] becomes globally visible — permitting both cores into the critical section unless atomic store/load fences (mfence / seq_cst) enforce ordering',
        textNe: 'स्टोर बफर र आउट–अफ–अर्डर मेमोरी रिअर्डरिङले एक कोरको `flag[i]=true` विश्वव्यापी रूपमा देखिनुअघि नै `flag[j]` पढ्न सक्ने हुँदा मेमोरी फेन्स (mfence / seq_cst) नराखे दुवै कोर क्रिटिकल सेक्सनमा पस्न सक्छन्',
      },
      {
        key: 'C',
        text: 'Because Lamport’s Bakery algorithm works strictly for 1 thread only',
        textNe: 'ल्याम्पोर्टको बेकरी एल्गोरिदम १ थ्रेडका लागि मात्र बनेको भएकाले',
      },
      {
        key: 'D',
        text: 'Because Peterson’s algorithm causes deadlock whenever turn alternates',
        textNe: 'turn बदलिँदा पिटरसन एल्गोरिदम सधैँ डेडलकमा फस्ने भएकाले',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Even on x86 TSO, store-load reordering (`store flag[i]` buffered while `load flag[j]` reads stale `false`) violates the sequential-consistency assumption of Peterson’s and Bakery algorithms. Using C11/C++11 `memory_order_seq_cst` atomics or hardware memory barriers restores correctness.',
    explanationNe:
      'स्टोर बफरका कारण `flag[i]=true` मेमोरीमा पुग्नुअघि नै `flag[j]` पढिँदा दुवै थ्रेडले विपक्षीलाई निष्क्रिय देख्न सक्छन्; तसर्थ `seq_cst` एटोमिक वा मेमोरी ब्यारियर अनिवार्य हुन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'NTC Level 7 Computer Engineering Syllabus — Concurrency & Memory Models',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-338',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering',
    topicId: 'NTC-OS',
    topic: 'Kernel Physical Page Allocation',
    subtopicId: 'NTC-OS-24',
    subtopic: 'Buddy System Power-of-Two Splitting, XOR Coalescing & Internal vs External Fragmentation',
    question:
      'In the Linux kernel’s **Buddy System** physical page-frame allocator, how are adjacent freed blocks coalesced back into larger contiguous chunks, and what trade-off does its power-of-two sizing introduce?',
    questionNe:
      'लिनक्स कर्नेलको **बडी सिस्टम (Buddy System)** भौतिक मेमोरी एलोकेटरमा खाली भएका ब्लकहरू कसरी पुनः ठूला निरन्तर ब्लकमा जोडिन्छन् (Coalesce) र २ को घात (Power-of-two) नियमले कुन व्यापार–विच्छेद (Trade-off) निम्त्याउँछ?',
    options: [
      {
        key: 'A',
        text: 'Blocks of size 2^k coalesce in O(1) when their uniquely paired buddy (computed via address XOR 2^k) is also free, sharply curbing external fragmentation — at the cost of internal fragmentation when requests slightly exceed a power of two',
        textNe: '2^k आकारका खाली ब्लकको ठीक जोडी बडी (ठेगाना XOR 2^k बाट पत्ता लाग्ने) पनि खाली भएमा O(1) मै मिल्दछन् र बाह्य खण्डीकरण घटाउँछन् — तर माग २ को घातभन्दा थोरै बढी हुँदा आन्तरिक खण्डीकरण (Internal fragmentation) हुन सक्छ',
      },
      {
        key: 'B',
        text: 'It eliminates internal fragmentation 100% by allocating odd-prime byte sizes',
        textNe: 'यसले विषम–अभाज्य बाइट आकार बाँडेर आन्तरिक खण्डीकरण शून्य बनाउँछ',
      },
      {
        key: 'C',
        text: 'It stores kernel objects strictly on swap disks rather than RAM frames',
        textNe: 'यसले RAM को सट्टा स्वाप डिस्कमा मात्र कर्नेल अब्जेक्ट राख्छ',
      },
      {
        key: 'D',
        text: 'It takes O(N) linear heap scans to locate any two adjacent buddies',
        textNe: 'बडी ब्लक खोज्न O(N) लिनियर स्क्यान अनिवार्य पर्दछ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'The Buddy Allocator splits and merges blocks of order $k$ ($2^k$ pages). A block’s buddy address is simply `addr ^ (1 << k)` (taking $O(1)$ bit arithmetic to check and merge), keeping contiguous DMA allocations fast while delegating sub-page kernel objects to the **Slab/SLUB allocator** to avoid internal fragmentation.',
    explanationNe:
      'Buddy System मा `addr XOR 2^k` बाट बडी ब्लक $O(1)$ मा भेटिएर जोडिने हुँदा निरन्तर मेमोरी छिटो मिल्छ (बाह्य खण्डीकरण घट्छ), तर २ को घात गोल्याइका कारण आन्तरिक खण्डीकरण हुने भएकाले साना अब्जेक्टका लागि Slab एलोकेटर प्रयोग गरिन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'NTC Level 7 Computer Engineering Syllabus — Kernel Memory Management',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-339',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering',
    topicId: 'NTC-DB',
    topic: 'Higher Relational Normal Forms',
    subtopicId: 'NTC-DB-17',
    subtopic: 'Fourth Normal Form (4NF — Multivalued Dependencies) & Fifth Normal Form (5NF — Join Dependencies)',
    question:
      'Suppose a table `EngineerSkillLang(emp_id, skill, spoken_language)` is already in **BCNF** (because the entire composite tuple `(emp_id, skill, spoken_language)` is an all-key candidate key), yet repeating combinations cause Cartesian explosion whenever an engineer gains a new skill or language. Which normal forms formally resolve **nontrivial multivalued dependencies (MVDs)** and **join dependencies (JDs)** respectively?',
    questionNe:
      'कुनै तालिका `EngineerSkillLang(emp_id, skill, spoken_language)` पहिले नै **BCNF** मा रहे तापनि सीप र भाषाबीच स्वतन्त्र बहु–मान संयोजनले अनावश्यक कार्टेसियन गुणनफल दोहोरिन्छ। **गैर–तुच्छ बहु–मान निर्भरता (MVD)** र **जोइन निर्भरता (Join Dependency)** क्रमशः कुन सामान्य रूप (Normal Forms) ले हल गर्दछन्?',
    options: [
      { key: 'A', text: '1NF (MVDs) and 2NF (JDs)', textNe: '1NF (MVD) र 2NF (JD)' },
      { key: 'B', text: '3NF (MVDs) and BCNF (JDs)', textNe: '3NF (MVD) र BCNF (JD)' },
      { key: 'C', text: '4NF (eliminating nontrivial MVDs X ↠ Y into EngineerSkill & EngineerLang) and 5NF / PJNF (eliminating nontrivial Join Dependencies)', textNe: '4NF (गैर–तुच्छ MVD X ↠ Y हटाई छुट्टाछुट्टै तालिकामा विभाजन) र 5NF / PJNF (गैर–तुच्छ Join Dependency समाधान)' },
      { key: 'D', text: 'Denormalized OLAP Star Schema', textNe: 'डिनर्मलाइज्ड OLAP स्टार स्किमा' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'An all-key relation has no nontrivial functional dependencies (FDs), so it trivially satisfies BCNF, yet suffers MVD redundancy (`emp_id ↠ skill | spoken_language`). **4NF** decomposes into `(emp_id, skill)` and `(emp_id, spoken_language)`; **5NF (Project-Join Normal Form)** eliminates residual 3-way+ cyclic **Join Dependencies**.',
    explanationNe:
      'पूर्ण–कुञ्जी (All-key) तालिका BCNF मा भए पनि स्वतन्त्र बहु–मान निर्भरता (MVD) दोहोरिन्छ जसलाई **4NF** ले छुट्टै तालिकामा तोडेर हटाउँछ; र त्रिकोणात्मक वा बहु–प्रोजेक्सन **Join Dependency** लाई **5NF (PJNF)** ले समाधान गर्दछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'NTC Level 7 Computer Engineering Syllabus — Relational Database Design',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-340',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering',
    topicId: 'NTC-DB',
    topic: 'Timestamp & Deadlock-Prevention Protocols',
    subtopicId: 'NTC-DB-18',
    subtopic: 'Thomas Write Rule (Obsolete Write Ignored) & Wait–Die vs Wound–Wait',
    question:
      'In database concurrency control, what does **Thomas’s Write Rule** do when an older transaction $T_i$ attempts `write(X)` after a younger transaction $T_j$ ($TS(T_j) > TS(T_i)$) has already written $X$, and how do **Wait–Die** vs **Wound–Wait** differ when an older transaction encounters a lock held by a younger transaction?',
    questionNe:
      'डेटाबेस कन्करेन्सी नियन्त्रणमा पुरानो कारोबार $T_i$ ले भन्दा कान्छो कारोबार $T_j$ ले पहिले नै $X$ लेखिसकेको अवस्थामा **थोमस राइट रुल (Thomas’s Write Rule)** ले के गर्दछ, र पुरानो कारोबारले कान्छोको लक भेट्दा **Wait–Die** र **Wound–Wait** बीच के फरक हुन्छ?',
    options: [
      {
        key: 'A',
        text: 'Thomas Write Rule rolls back both transactions; Wait–Die aborts the younger holder',
        textNe: 'Thomas Write Rule ले दुवै रद्द गर्छ; Wait–Die ले कान्छोलाई मार्छ',
      },
      {
        key: 'B',
        text: 'Thomas Write Rule ignores the obsolete write if R-timestamp(X) ≤ TS(T_i) (yielding view-serializable schedules without aborting T_i); Wait–Die lets older T_i wait for younger T_j (younger requesting older dies), whereas Wound–Wait has older T_i preemptively abort/wound younger T_j',
        textNe: 'R-timestamp(X) ≤ TS(T_i) भएमा Thomas Write Rule ले पुरानो लेखन बेवास्ता (Ignore) गरी View-Serializable गतिविधि दिन्छ; अनि पुरानोले कान्छोको लक माग्दा Wait–Die मा पुरानो प्रतीक्षा गर्छ र Wound–Wait मा पुरानोले कान्छोलाई प्रीएम्प्ट (Abort) गर्दछ',
      },
      {
        key: 'C',
        text: 'Wait–Die is preemptive while Wound–Wait is non-preemptive',
        textNe: 'Wait–Die प्रीएम्प्टिभ र Wound–Wait नन–प्रीएम्प्टिभ हो',
      },
      {
        key: 'D',
        text: 'Both protocols permit cyclic deadlocks routinely',
        textNe: 'यी दुवै प्रोटोकलमा चक्रीय डेडलक सामान्य रूपमा हुन्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Thomas’s Write Rule skips an obsolete blind write (`TS(T_i) < W-timestamp(X)` while `TS(T_i) ≥ R-timestamp(X)`), improving concurrency via view serializability. In timestamp-based deadlock prevention: **Wait–Die** (non-preemptive: older waits, younger dies) vs **Wound–Wait** (preemptive: older wounds/aborts younger, younger waits).',
    explanationNe:
      'यदि कोही बीचमा पढेको छैन (`R-TS ≤ TS(T_i)`) भने Thomas Write Rule ले बासी लेखन चुपचाप छोडिदिन्छ। लक पर्खाइमा पुरानोले कान्छो भेट्दा Wait–Die मा पुरानो कुर्छ (Wait) भने Wound–Wait मा पुरानोले कान्छोलाई हटाउँछ (Wound/Abort)।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'NTC Level 7 Computer Engineering Syllabus — Transaction Processing',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-341',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering',
    topicId: 'NTC-DB',
    topic: 'Modern Write-Optimized Storage Engines',
    subtopicId: 'NTC-DB-19',
    subtopic: 'LSM Tree (MemTable + WAL + Sorted SSTable Compaction + Bloom Filters)',
    question:
      'Why do high-ingest NoSQL/NewSQL engines (RocksDB, Cassandra, CockroachDB Pebble) replace in-place B+ Tree random page writes with a **Log-Structured Merge-Tree (LSM Tree)** paired with per-SSTable **Bloom Filters**?',
    questionNe:
      'उच्च दरको डाटा लेखन हुने RocksDB/Cassandra जस्ता आधुनिक इन्जिनहरूले B+ ट्रीको सट्टा **LSM ट्री (Log-Structured Merge-Tree)** र **Bloom Filter** किन प्रयोग गर्दछन्?',
    options: [
      {
        key: 'A',
        text: 'LSM Trees batch writes sequentially into an append-only WAL + sorted in-memory MemTable, flushing immutable sorted SSTables sequentially (avoiding random 4KB disk seeks); background compaction merges levels, and Bloom Filters skip SSTables guaranteed not to contain a queried key',
        textNe: 'LSM ट्रीले लेखनलाई WAL र मेमोरीको क्रमबद्ध MemTable मा जम्मा गरी एकैपटक क्रमशः (Sequential) SSTable फाइलमा फ्लस गर्छ (जसले धीमा Random I/O हटाउँछ); अनि Bloom Filter ले खोजिएको कुञ्जी नभएको SSTable डिस्कमै नपढी छलाउँछ',
      },
      {
        key: 'B',
        text: 'Because LSM Trees forbid range scans and never perform compaction',
        textNe: 'LSM ट्रीमा रेन्ज स्क्यान र कम्प्याक्सन कहिल्यै नहुने भएकाले',
      },
      {
        key: 'C',
        text: 'Because Bloom Filters never yield false positives and require zero RAM',
        textNe: 'ब्लुम फिल्टरले कहिल्यै गलत सकारात्मक (False positive) नदिने र शून्य RAM लिने भएकाले',
      },
      {
        key: 'D',
        text: 'Because LSM Trees execute all queries strictly in O(n²) sequential heap files',
        textNe: 'LSM ट्रीले सबै क्वेरी O(n²) क्रमिक फाइलमा चलाउने भएकाले',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'LSM Trees convert random mutations into sequential append-only WAL + sorted `MemTable` flushes (`SSTables`), maximizing SSD/NVMe write throughput; background leveled/tiered compaction bounds space/read amplification, while in-memory Bloom Filters eliminate unnecessary SSTable disk lookups on point reads.',
    explanationNe:
      'LSM ट्रीले र्‍यान्डम पेज लेखनलाई क्रमिक MemTable→SSTable फ्लसमा बदलेर उच्च Write थ्रुपुट दिन्छ भने Bloom Filter र लेभल कम्प्याक्सनले Read एम्प्लिफिकेसन र अनावश्यक डिस्क I/O नियन्त्रण गर्दछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'NTC Level 7 Computer Engineering Syllabus — Storage & Distributed Databases',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-342',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering',
    topicId: 'NTC-ARCH',
    topic: 'Arithmetic Logic, Cache Geometry & Key Exchange Systems',
    subtopicId: 'NTC-ARCH-17',
    subtopic: 'Booth’s Algorithm, Carry-Lookahead Adder, Set-Associative Cache & Diffie–Hellman (Multi-Select)',
    question:
      'Which of the following statements across computer arithmetic, memory hierarchy, and network cryptography are technically accurate? (Select all correct options)',
    questionNe:
      'कम्प्युटर अङ्कगणित, मेमोरी पदानुक्रम र नेटवर्क क्रिप्टोग्राफीसम्बन्धी तलका कुन–कुन प्राविधिक कथनहरू सही छन्? (सही सबै विकल्प छान्नुहोस्)',
    options: [
      {
        key: 'A',
        text: 'Booth’s multiplication algorithm handles two’s-complement signed operands natively and recodes runs of 1s into a subtraction at the trailing edge and addition past the leading edge to cut partial products',
        textNe: 'बूथको गुणन एल्गोरिदमले Two’s-complement चिन्हयुक्त सङ्ख्यालाई सिधै गुणन गर्छ र लगातार १ हरूको शृङ्खलालाई घटाउने/जोड्ने जोडीमा बदलेर आंशिक गुणनफल घटाउँछ',
      },
      {
        key: 'B',
        text: 'A Carry-Lookahead Adder (CLA) breaks O(n) ripple-carry propagation delay by precomputing bit Generate (Gᵢ = Aᵢ·Bᵢ) and Propagate (Pᵢ = Aᵢ ⊕ Bᵢ) signals in parallel',
        textNe: 'Carry-Lookahead Adder (CLA) ले समानान्तर रूपमा Generate (Gᵢ) र Propagate (Pᵢ) सिग्नल गणना गरी O(n) रिपल–क्यारी ढिलाइ घटाउँछ',
      },
      {
        key: 'C',
        text: 'In a 64 KB 4-way set-associative cache with 64-byte blocks and 32-bit physical addresses, there are 256 sets (8 index bits), 6 block-offset bits, and 18 tag bits',
        textNe: '३२-बिट भौतिक ठेगाना भएको ६४ KB, ४-वे सेट–एसोसिएटिभ क्यास (६४-बाइट ब्लक) मा २५६ सेट (८ इन्डेक्स बिट), ६ ब्लक–अफसेट बिट र १८ ट्याग बिट हुन्छन्',
      },
      {
        key: 'D',
        text: 'Classical unauthenticated Diffie–Hellman (DH) inherently prevents Man-in-the-Middle (MitM) attacks without needing digital signatures or certificates',
        textNe: 'अप्रमाणित क्लासिकल डिफी–हेलम्यान (Diffie–Hellman) ले डिजिटल हस्ताक्षर वा प्रमाणपत्र बिना नै Man-in-the-Middle (MitM) आक्रमण रोक्न सक्छ',
      },
    ],
    correct_options: ['A', 'B', 'C'],
    is_multi_select: true,
    explanation:
      'Statements A (Booth signed recoding), B (CLA `G_i` and `P_i` logic), and C (`64 KB / (4 × 64 B) = 256 sets` → `log2(256)=8` index bits, `log2(64)=6` offset bits, `32 - 8 - 6 = 18` tag bits) are exact! Unauthenticated Diffie–Hellman is famously vulnerable to MitM unless authenticated via RSA/ECDSA/Ed25519 certificates (D is false).',
    explanationNe:
      'बूथको चिन्हयुक्त गुणन (A), CLA को `Gᵢ`/`Pᵢ` तर्क (B) र क्यास एड्रेस विभाजन `18 Tag + 8 Index + 6 Offset = 32 bits` (C) सही छन्। प्रमाणपत्र वा हस्ताक्षर बिनाको क्लासिकल Diffie–Hellman MitM आक्रमणप्रति असुरक्षित हुन्छ (D गलत)।',
    difficulty: 'Hard',
    marks: 2,
    sourceTitle: 'NTC Level 7 Computer Engineering Syllabus — Architecture & Security',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
];
