import type { QuizQuestion } from '../../types/assessment';

const COMP_TECH_PHASE2_PDF =
  'https://psc.gov.np/site_uploads/course/20231110070338654dd5cad73731.pdf';

export const EXTRA_BATCH21_CURRENT_AFFAIRS_QUESTIONS: QuizQuestion[] = [
  {
    id: 'PSC-CA-847',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Environment & Diplomacy target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-ENV',
    topic: 'Cryosphere Protection — UN 2025 Observance',
    subtopicId: 'CA-ENV-37',
    subtopic: '2025 International Year of Glaciers’ Preservation & March 21 World Day for Glaciers',
    question:
      'Directly relevant to Himalayan nations like Nepal, UN General Assembly Resolution 77/158 proclaimed **2025** as which global environmental year—accompanied by the inaugural annual **World Day for Glaciers** on **March 21**?',
    questionNe:
      'नेपालजस्ता हिमाली राष्ट्रहरूका लागि अत्यन्त सान्दर्भिक रहने गरी संयुक्त राष्ट्र महासभाको प्रस्ताव ७७/१५८ ले **सन् २०२५** लाई कुन अन्तर्राष्ट्रिय वर्ष तथा मार्च २१ लाई कुन वार्षिक दिवसका रूपमा घोषणा गरेको हो?',
    options: [
      { key: 'A', text: 'International Year of Deserts and World Sand Day', textNe: 'अन्तर्राष्ट्रिय मरुभूमि वर्ष र विश्व बालुवा दिवस' },
      { key: 'B', text: 'International Year of Coral Reefs and World Atoll Day', textNe: 'अन्तर्राष्ट्रिय प्रवाल भित्ता वर्ष' },
      {
        key: 'C',
        text: 'International Year of Glaciers’ Preservation (2025) and World Day for Glaciers (March 21)',
        textNe: 'अन्तर्राष्ट्रिय हिमनदी संरक्षण वर्ष २०२५ (International Year of Glaciers’ Preservation) र विश्व हिमनदी दिवस (मार्च २१)',
      },
      { key: 'D', text: 'International Year of Geothermal Wells', textNe: 'अन्तर्राष्ट्रिय भू–तापीय वर्ष' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Co-facilitated by UNESCO and WMO under UNGA Resolution 77/158, 2025 was observed as the International Year of Glaciers’ Preservation, launching March 21 each year from 2025 onward as World Day for Glaciers.',
    explanationNe:
      'संयुक्त राष्ट्र महासभाको प्रस्ताव ७७/१५८ अनुसार UNESCO र WMO को सहकार्यमा सन् २०२५ लाई अन्तर्राष्ट्रिय हिमनदी संरक्षण वर्ष तथा २०२५ देखि प्रत्येक वर्ष मार्च २१ लाई विश्व हिमनदी दिवसका रूपमा मनाइएको हो।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'UNGA Resolution 77/158 (UNESCO / WMO)',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-848',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Cooperatives & Development target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-UN',
    topic: 'UN Global Socioeconomic Themes',
    subtopicId: 'CA-UN-22',
    subtopic: '2025 UN International Year of Cooperatives ("Cooperatives Build a Better World")',
    question:
      'Under UN General Assembly Resolution 78/175 (following its earlier 2012 edition), what global theme and designation did the United Nations assign to the year **2025** to spotlight member-owned enterprises?',
    questionNe:
      'संयुक्त राष्ट्र महासभाको प्रस्ताव ७८/१७५ बमोजिम सदस्य–स्वामित्वमा आधारित आर्थिक मोडल प्रवर्द्धन गर्न **सन् २०२५** लाई कुन अन्तर्राष्ट्रिय वर्ष घोषित गरिएको हो?',
    options: [
      { key: 'A', text: 'International Year of Sovereign Wealth Funds', textNe: 'अन्तर्राष्ट्रिय सार्वभौम कोष वर्ष' },
      { key: 'B', text: 'International Year of Multinational Banks', textNe: 'अन्तर्राष्ट्रिय बहुराष्ट्रिय बैंक वर्ष' },
      { key: 'C', text: 'International Year of Cryptocurrency Exchanges', textNe: 'अन्तर्राष्ट्रिय क्रिप्टोकरेन्सी वर्ष' },
      {
        key: 'D',
        text: 'International Year of Cooperatives (IYC 2025 — Theme: "Cooperatives Build a Better World")',
        textNe: 'अन्तर्राष्ट्रिय सहकारी वर्ष २०२५ (International Year of Cooperatives 2025 — नारा: "Cooperatives Build a Better World")',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Proclaimed by UNGA Resolution 78/175, the 2025 International Year of Cooperatives ("Cooperatives Build a Better World") highlights sustainable cooperative governance—a sector constitutionally recognized as one of Nepal’s three economic pillars.',
    explanationNe:
      'संयुक्त राष्ट्र महासभाले सन् २०१२ पछि पुनः सन् २०२५ लाई "Cooperatives Build a Better World" नारासहित दोस्रो अन्तर्राष्ट्रिय सहकारी वर्षका रूपमा घोषणा गरेको हो।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'United Nations — IYC 2025 (UNGA 78/175)',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-849',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-CUL',
    topic: 'UNESCO Cultural & Literary Observances',
    subtopicId: 'CA-CUL-03',
    subtopic: 'World Poetry Day (March 21 — UNESCO 1999)',
    question:
      'Adopted by UNESCO during its 30th General Conference in Paris in 1999 to celebrate linguistic diversity through poetic expression, on which annual date is **World Poetry Day** observed?',
    questionNe:
      'सन् १९९९ मा पेरिसमा सम्पन्न UNESCO को ३०औँ महासम्मेलनद्वारा भाषिक विविधता र काव्य अभिव्यक्ति प्रवर्द्धन गर्न घोषित **विश्व कविता दिवस (World Poetry Day)** प्रत्येक वर्ष कहिले मनाइन्छ?',
    options: [
      { key: 'A', text: 'February 21', textNe: 'फेब्रुअरी २१' },
      { key: 'B', text: 'March 21', textNe: 'मार्च २१' },
      { key: 'C', text: 'April 23', textNe: 'अप्रिल २३' },
      { key: 'D', text: 'September 8', textNe: 'सेप्टेम्बर ८' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'UNESCO celebrates World Poetry Day every March 21 (notably sharing the date with International Day of Forests, World Down Syndrome Day, and International Day for the Elimination of Racial Discrimination).',
    explanationNe:
      'UNESCO ले सन् १९९९ मा घोषणा गरेअनुरूप प्रत्येक वर्ष मार्च २१ का दिन विश्व कविता दिवस मनाइन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'UNESCO — World Poetry Day',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-850',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-CUL',
    topic: 'UNESCO Publishing & Copyright Observances',
    subtopicId: 'CA-CUL-04',
    subtopic: 'World Book and Copyright Day (April 23)',
    question:
      'Chosen by UNESCO in 1995 because it marks the symbolic anniversary in world literature associated with William Shakespeare, Miguel de Cervantes, and Inca Garcilaso de la Vega, on which date is **World Book and Copyright Day** celebrated?',
    questionNe:
      'विलियम शेक्सपियर र मिगेल डे सर्भान्तेसजस्ता विश्व साहित्यकारहरूको स्मृति दिवससँग जोडेर UNESCO ले सन् १९९५ मा तोकेको **विश्व पुस्तक तथा प्रतिलिपि अधिकार दिवस** प्रत्येक वर्ष कुन मितिमा मनाइन्छ?',
    options: [
      { key: 'A', text: 'March 21', textNe: 'मार्च २१' },
      { key: 'B', text: 'May 3', textNe: 'मे ३' },
      { key: 'C', text: 'April 23', textNe: 'अप्रिल २३' },
      { key: 'D', text: 'October 5', textNe: 'अक्टोबर ५' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'UNESCO celebrates World Book and Copyright Day annually on April 23 (and designates a World Book Capital each year).',
    explanationNe:
      'सन् १९९५ देखि UNESCO ले प्रत्येक वर्ष अप्रिल २३ मा विश्व पुस्तक तथा प्रतिलिपि अधिकार दिवस मनाउँदै आएको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'UNESCO — World Book and Copyright Day',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-851',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Cultural & GK target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-CUL',
    topic: 'UNESCO Cultural Diplomacy Days',
    subtopicId: 'CA-CUL-05',
    subtopic: 'International Jazz Day (April 30 — UNESCO 2011)',
    question:
      'Designated by UNESCO in November 2011 (led by Goodwill Ambassador Herbie Hancock) as an annual culmination of Jazz Appreciation Month promoting intercultural dialogue, when is **International Jazz Day** celebrated?',
    questionNe:
      'अन्तर–सांस्कृतिक संवाद र शान्तिका लागि संगीतको भूमिका उजागर गर्न UNESCO ले सन् २०११ मा घोषणा गरेको **अन्तर्राष्ट्रिय ज्याज दिवस (International Jazz Day)** प्रत्येक वर्ष कहिले मनाइन्छ?',
    options: [
      { key: 'A', text: 'April 7', textNe: 'अप्रिल ७' },
      { key: 'B', text: 'June 21', textNe: 'जुन २१' },
      { key: 'C', text: 'October 1', textNe: 'अक्टोबर १' },
      { key: 'D', text: 'April 30', textNe: 'अप्रिल ३०' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'International Jazz Day is observed annually on April 30 worldwide under UNESCO coordination.',
    explanationNe:
      'UNESCO को आह्वानमा सन् २०१२ देखि प्रत्येक वर्ष अप्रिल ३० का दिन अन्तर्राष्ट्रिय ज्याज दिवस मनाइन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'UNESCO — International Jazz Day',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-852',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Health & PSC target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-HLT',
    topic: 'WHO Disease Awareness Campaigns',
    subtopicId: 'CA-HLT-12',
    subtopic: 'World Hepatitis Day (July 28 — Birthday of Nobel Laureate Baruch Blumberg)',
    question:
      'Honoring the birthday of Nobel Laureate Dr. Baruch Blumberg (who discovered the Hepatitis B virus and developed its diagnostic test and vaccine), on which date does WHO observe **World Hepatitis Day**?',
    questionNe:
      'हेपाटाइटिस बी भाइरस पत्ता लगाउने र खोप विकास गर्ने नोबेल पुरस्कार विजेता डा. बारुख ब्लुमबर्गको जन्मदिनको स्मरणमा विश्व स्वास्थ्य सङ्गठन (WHO) ले **विश्व हेपाटाइटिस दिवस** प्रत्येक वर्ष कहिले मनाउँछ?',
    options: [
      { key: 'A', text: 'May 19', textNe: 'मे १९' },
      { key: 'B', text: 'July 28', textNe: 'जुलाई २८' },
      { key: 'C', text: 'August 12', textNe: 'अगस्ट १२' },
      { key: 'D', text: 'November 14', textNe: 'नोभेम्बर १४' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'WHO marks World Hepatitis Day on July 28 every year to accelerate global elimination of viral hepatitis (types A through E).',
    explanationNe:
      'डा. बारुख ब्लुमबर्गको जन्मदिन जुलाई २८ का दिन प्रत्येक वर्ष WHO द्वारा विश्व हेपाटाइटिस दिवस मनाइन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'World Health Organization — World Hepatitis Day',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-853',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Health & PSC target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-HLT',
    topic: 'WHO Vaccine-Preventable Disease Eradication',
    subtopicId: 'CA-HLT-13',
    subtopic: 'World Polio Day (October 24 — Jonas Salk Birth Month & UN Day Overlap)',
    question:
      'Established by Rotary International over a decade ago to commemorate the birth of Jonas Salk (leader of the first inactivated polio vaccine team), on which date—coinciding with United Nations Day—is **World Polio Day** observed?',
    questionNe:
      'पोलियोविरुद्धको पहिलो खोप विकास गर्ने वैज्ञानिक जोनास साल्कको जन्म महिनाको सम्मानमा र संयुक्त राष्ट्रसङ्घ दिवसकै दिन पारेर प्रत्येक वर्ष कुन मितिमा **विश्व पोलियो दिवस** मनाइन्छ?',
    options: [
      { key: 'A', text: 'March 24', textNe: 'मार्च २४' },
      { key: 'B', text: 'April 7', textNe: 'अप्रिल ७' },
      { key: 'C', text: 'October 24', textNe: 'अक्टोबर २४' },
      { key: 'D', text: 'December 1', textNe: 'डिसेम्बर १' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'World Polio Day falls every October 24 (the same calendar date as UN Day), spotlighting the Global Polio Eradication Initiative led by WHO, UNICEF, Rotary, and CDC.',
    explanationNe:
      'प्रत्येक वर्ष अक्टोबर २४ (संयुक्त राष्ट्रसङ्घ दिवसकै दिन) मा विश्व पोलियो दिवस मनाइन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'WHO / Global Polio Eradication Initiative',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-854',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Health & PSC target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-HLT',
    topic: 'Global Child Survival & Respiratory Health',
    subtopicId: 'CA-HLT-14',
    subtopic: 'World Pneumonia Day (November 12 — Established 2009)',
    question:
      'Inaugurated in 2009 by the Global Coalition against Child Pneumonia to combat the leading infectious cause of death in children under five, on which annual date is **World Pneumonia Day** observed?',
    questionNe:
      'पाँच वर्षमुनिका बालबालिकामा हुने प्रमुख संक्रामक श्वासप्रश्वास रोग निमोनियाविरुद्ध जनचेतना फैलाउन सन् २००९ देखि प्रत्येक वर्ष कुन मितिमा **विश्व निमोनिया दिवस (World Pneumonia Day)** मनाइन्छ?',
    options: [
      { key: 'A', text: 'September 28', textNe: 'सेप्टेम्बर २८' },
      { key: 'B', text: 'October 15', textNe: 'अक्टोबर १५' },
      { key: 'C', text: 'December 12', textNe: 'डिसेम्बर १२' },
      { key: 'D', text: 'November 12', textNe: 'नोभेम्बर १२' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'World Pneumonia Day is observed annually on November 12 (Nepal notably rolls out PCV pneumococcal vaccination through its National Immunization Schedule).',
    explanationNe:
      'सन् २००९ देखि प्रत्येक वर्ष नोभेम्बर १२ का दिन विश्व निमोनिया दिवस मनाइन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Stop Pneumonia Initiative / WHO & UNICEF',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-855',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-UN',
    topic: 'UN Pluralism & Civic Coexistence Days',
    subtopicId: 'CA-UN-23',
    subtopic: 'International Day for Tolerance (November 16 — 1995 UNESCO Declaration)',
    question:
      'Following the 1995 UN Year for Tolerance and UNESCO’s **Declaration of Principles on Tolerance**, on which annual date did UNGA Resolution 51/95 invite member states to observe the **International Day for Tolerance**?',
    questionNe:
      'सन् १९९५ मा UNESCO ले सहिष्णुताको सिद्धान्तसम्बन्धी घोषणापत्र पारित गरेको दिनको स्मरणमा संयुक्त राष्ट्र महासभाको प्रस्ताव ५१/९५ बमोजिम **अन्तर्राष्ट्रिय सहिष्णुता दिवस** प्रत्येक वर्ष कहिले मनाइन्छ?',
    options: [
      { key: 'A', text: 'October 2', textNe: 'अक्टोबर २' },
      { key: 'B', text: 'November 16', textNe: 'नोभेम्बर १६' },
      { key: 'C', text: 'December 10', textNe: 'डिसेम्बर १०' },
      { key: 'D', text: 'January 24', textNe: 'जनवरी २४' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'UNESCO adopted the Declaration of Principles on Tolerance on November 16, 1995 (its 50th anniversary), and the UN General Assembly subsequently proclaimed November 16 as the International Day for Tolerance.',
    explanationNe:
      'सन् १९९५ नोभेम्बर १६ मा UNESCO ले सहिष्णुतासम्बन्धी घोषणापत्र जारी गरेको अवसर पारेर प्रत्येक वर्ष नोभेम्बर १६ मा अन्तर्राष्ट्रिय सहिष्णुता दिवस मनाइन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'UNESCO / UNGA Resolution 51/95',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-856',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-UN',
    topic: 'UN Child Rights Milestones',
    subtopicId: 'CA-UN-24',
    subtopic: 'World Children’s Day (November 20 — 1959 Declaration & 1989 UNCRC)',
    question:
      'Marking the dual dates in 1959 (UN Declaration of the Rights of the Child) and 1989 (adoption of the **UN Convention on the Rights of the Child — CRC**), on which annual date is **World Children’s Day** celebrated?',
    questionNe:
      'सन् १९५९ को बालअधिकार घोषणापत्र र सन् १९८९ को **संयुक्त राष्ट्र बालअधिकार महासन्धि (UNCRC)** पारित भएको ऐतिहासिक दिनको स्मरणमा **विश्व बालबालिका दिवस (World Children’s Day)** प्रत्येक वर्ष कहिले मनाइन्छ?',
    options: [
      { key: 'A', text: 'June 12', textNe: 'जुन १२' },
      { key: 'B', text: 'October 11', textNe: 'अक्टोबर ११' },
      { key: 'C', text: 'November 20', textNe: 'नोभेम्बर २०' },
      { key: 'D', text: 'December 20', textNe: 'डिसेम्बर २०' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'World Children’s Day is celebrated annually on November 20 globally (distinct from Nepal’s National Children’s Day, observed on Bhadra 29—the date Nepal ratified the UNCRC in 2047 BS / 1990).',
    explanationNe:
      'प्रत्येक वर्ष नोभेम्बर २० मा विश्व बालबालिका दिवस मनाइन्छ (नेपालले विसं २०४७ भदौ २९ मा बालअधिकार महासन्धि अनुमोदन गरेको दिनको स्मरणमा भदौ २९ लाई राष्ट्रिय बाल दिवस मनाइन्छ)।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'UNICEF — World Children’s Day',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-857',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Environment & Water Resources target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-ENV',
    topic: 'Citizen Hydrology & Freshwater Quality',
    subtopicId: 'CA-ENV-38',
    subtopic: 'World Water Monitoring Day (September 18)',
    question:
      'Coordinated internationally (originally by America’s Clean Water Foundation and the EarthEcho Water Challenge) to engage communities in testing local rivers, lakes, and streams for pH, dissolved oxygen, temperature, and turbidity, on which date is **World Water Monitoring Day** observed?',
    questionNe:
      'स्थानीय नदी, ताल र जलस्रोतको pH, घुलित अक्सिजन र धमिलोपनजस्ता गुणस्तर परीक्षणमा जनसहभागिता बढाउन प्रत्येक वर्ष कुन मितिमा **विश्व जल अनुगमन दिवस (World Water Monitoring Day)** मनाइन्छ?',
    options: [
      { key: 'A', text: 'February 2', textNe: 'फेब्रुअरी २' },
      { key: 'B', text: 'March 22', textNe: 'मार्च २२' },
      { key: 'C', text: 'June 8', textNe: 'जुन ८' },
      { key: 'D', text: 'September 18', textNe: 'सेप्टेम्बर १८' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Observed every September 18 since 2003, World Water Monitoring Day (alongside World Bamboo Day on the same date) encourages grassroots water-quality testing.',
    explanationNe:
      'सन् २००३ देखि प्रत्येक वर्ष सेप्टेम्बर १८ का दिन विश्व जल अनुगमन दिवस मनाइन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'EarthEcho Water Challenge / Freshwater Governance',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-858',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Cultural & GK target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-CUL',
    topic: 'Global Performing Arts Observances',
    subtopicId: 'CA-CUL-06',
    subtopic: 'World Theatre Day (March 27 — International Theatre Institute since 1962)',
    question:
      'Initiated in 1961 by the **International Theatre Institute (ITI)** and first marked on the opening day of the 1962 *Theatre of Nations* season in Paris (with Jean Cocteau delivering the first message), on which date is **World Theatre Day** celebrated globally?',
    questionNe:
      'अन्तर्राष्ट्रिय रङ्गमञ्च संस्थान (ITI) को पहलमा सन् १९६२ देखि पेरिसबाट सुरु भई विश्वभर नाटक र रङ्गमञ्च कलाको प्रवर्द्धन गर्न प्रत्येक वर्ष कुन मितिमा **विश्व रङ्गमञ्च दिवस (World Theatre Day)** मनाइन्छ?',
    options: [
      { key: 'A', text: 'March 8', textNe: 'मार्च ८' },
      { key: 'B', text: 'March 27', textNe: 'मार्च २७' },
      { key: 'C', text: 'April 29', textNe: 'अप्रिल २९' },
      { key: 'D', text: 'May 18', textNe: 'मे १८' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'World Theatre Day is celebrated annually on March 27 by theatre communities across Nepal and the world (note: April 29 is International Dance Day, May 18 is International Museum Day).',
    explanationNe:
      'सन् १९६२ देखि प्रत्येक वर्ष मार्च २७ का दिन विश्व रङ्गमञ्च दिवस मनाइन्छ (अप्रिल २९ अन्तर्राष्ट्रिय नृत्य दिवस र मे १८ अन्तर्राष्ट्रिय सङ्ग्रहालय दिवस हुन्)।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'International Theatre Institute (ITI / UNESCO)',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-859',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-UN',
    topic: 'Global Anti-Apartheid & Justice Heritage',
    subtopicId: 'CA-UN-25',
    subtopic: 'Nelson Mandela International Day (July 18 — UNGA 64/13)',
    question:
      'Proclaimed by UN General Assembly Resolution 64/13 in 2009 on the anti-apartheid icon’s birth date, calling on global citizens to devote `67 minutes` to community service, when is **Nelson Mandela International Day** observed?',
    questionNe:
      'संयुक्त राष्ट्र महासभाको प्रस्ताव ६४/१३ द्वारा सन् २००९ मा घोषित, रङभेदविरुद्धका महानायक नेल्सन मण्डेलाको जन्मदिनमा `६७ मिनेट` सामुदायिक सेवा गर्न प्रेरित गर्ने **अन्तर्राष्ट्रिय नेल्सन मण्डेला दिवस** कहिले मनाइन्छ?',
    options: [
      { key: 'A', text: 'June 16', textNe: 'जुन १६' },
      { key: 'B', text: 'August 9', textNe: 'अगस्ट ९' },
      { key: 'C', text: 'July 18', textNe: 'जुलाई १८' },
      { key: 'D', text: 'December 5', textNe: 'डिसेम्बर ५' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Observed on July 18 since 2010, Nelson Mandela International Day symbolizes the 67 years Mandela dedicated to fighting for human rights and social justice.',
    explanationNe:
      'नेल्सन मण्डेलाको जन्मदिन जुलाई १८ लाई संयुक्त राष्ट्रसङ्घले सन् २०१० देखि अन्तर्राष्ट्रिय नेल्सन मण्डेला दिवसका रूपमा मनाउँदै आएको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'United Nations — UNGA Resolution 64/13',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-860',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Social Development target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-SOC',
    topic: 'UN Gender Empowerment Observances',
    subtopicId: 'CA-SOC-09',
    subtopic: 'International Day of the Girl Child (October 11 — UNGA 66/170)',
    question:
      'Established by UN General Assembly Resolution 66/170 in December 2011 to spotlight girls’ education, health, and protection from child marriage and gender discrimination, when is the **International Day of the Girl Child** observed?',
    questionNe:
      'बालिका शिक्षा, स्वास्थ्य, बालविवाह अन्त्य र लैङ्गिक समानता प्रवर्द्धनका लागि संयुक्त राष्ट्र महासभाको प्रस्ताव ६६/१७० द्वारा घोषित **अन्तर्राष्ट्रिय बालिका दिवस (International Day of the Girl Child)** प्रत्येक वर्ष कहिले मनाइन्छ?',
    options: [
      { key: 'A', text: 'February 11', textNe: 'फेब्रुअरी ११' },
      { key: 'B', text: 'March 8', textNe: 'मार्च ८' },
      { key: 'C', text: 'September 11', textNe: 'सेप्टेम्बर ११' },
      { key: 'D', text: 'October 11', textNe: 'अक्टोबर ११' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'First observed on October 11, 2012 ("Ending Child Marriage"), the International Day of the Girl Child is marked annually every October 11 worldwide.',
    explanationNe:
      'सन् २०१२ अक्टोबर ११ देखि संयुक्त राष्ट्रसङ्घको आह्वानमा प्रत्येक वर्ष अक्टोबर ११ मा अन्तर्राष्ट्रिय बालिका दिवस मनाइन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'UNICEF / UNGA Resolution 66/170',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-861',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Engineering & Infrastructure target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-INF',
    topic: 'Nepal’s Landmark Highway Tunnel Engineering',
    subtopicId: 'CA-INF-10',
    subtopic: 'Nagdhunga–Sisnekhola Tunnel Project (First Modern Motorable Highway Tunnel in Nepal)',
    question:
      'Connecting **Totipakha (Thankot, Kathmandu)** and **Sisnekhola (Dhading)** along the Tribhuvan Highway with a `~2.688 km` main motorable tunnel (plus a `2.557 km` evacuation tunnel) built with JICA concessional loan assistance and breaking through in Baisakh 2081 BS, which infrastructure milestone is this?',
    questionNe:
      'जापानी सहयोग नियोग (JICA) को सहुलियतपूर्ण ऋण सहायतामा काठमाडौँको थानकोट (तोतीपाखा) र धादिङको सिस्नेखोला जोड्ने गरी २०८१ वैशाखमा मुख्य सुरुङ (`~२.६८८ कि.मि.`) ब्रेकथ्रु भएको नेपालको पहिलो आधुनिक **सवारी गुड्ने राजमार्ग सुरुङमार्ग** कुन हो?',
    options: [
      { key: 'A', text: 'Siddhababa Tunnel Project', textNe: 'सिद्धबाबा सुरुङमार्ग' },
      { key: 'B', text: 'Chure–Hetauda Tunnelway', textNe: 'चुरे–हेटौँडा सुरुङमार्ग' },
      { key: 'C', text: 'Nagdhunga–Sisnekhola Tunnel Project', textNe: 'नागढुङ्गा–सिस्नेखोला सुरुङमार्ग' },
      { key: 'D', text: 'Sunkoshi–Kamala Highway Tunnel', textNe: 'सुनकोसी–कमला राजमार्ग सुरुङ' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'The Nagdhunga–Sisnekhola Tunnel Project (executed by Hazama Ando Corporation under Department of Roads with JICA ODA funding) achieved main-tunnel breakthrough on Baisakh 3, 2081 BS (April 15, 2024), bypassing steep Nagdhunga switchbacks.',
    explanationNe:
      'नागढुङ्गा–सिस्नेखोला सुरुङमार्ग (मुख्य सुरुङ २.६८८ कि.मि. र आपत्कालीन उद्धार सुरुङ २.५५७ कि.मि.) को मुख्य सुरुङ २०८१ वैशाख ३ मा ब्रेकथ्रु भई नेपालको यातायात इतिहासमा पहिलो आधुनिक सवारी सुरुङमार्ग बनेको हो।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Department of Roads / JICA Nepal',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-862',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Engineering & National Pride target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-INF',
    topic: 'National Pride Expressway — Bagmati–Madhesh Link',
    subtopicId: 'CA-INF-11',
    subtopic: 'Kathmandu–Terai/Madhesh Fast Track (~70.977 km Managed by Nepal Army)',
    question:
      'Linking **Khokana (Lalitpur)** to **Nijgadh (Bara)** along the Bagmati corridor (`~70.977 km` revised length) featuring high-pier viaducts and dual-tube highway tunnels, which strategic National Pride Project has been entrusted to the **Nepal Army** for engineering construction management?',
    questionNe:
      'ललितपुरको खोकनादेखि बाराको निजगढसम्म बागमती कोरिडोर हुँदै निर्माण भइरहेको (परिमार्जित लम्बाइ ~७०.९७७ कि.मि.) र **नेपाली सेना** लाई निर्माण व्यवस्थापनको जिम्मेवारी दिइएको राष्ट्रिय गौरवको द्रुतमार्ग आयोजना कुन हो?',
    options: [
      { key: 'A', text: 'Postal (Hulaki) Highway', textNe: 'हुलाकी राजमार्ग' },
      { key: 'B', text: 'Kathmandu–Terai/Madhesh Fast Track (Expressway)', textNe: 'काठमाडौँ–तराई/मधेस द्रुतमार्ग (Fast Track)' },
      { key: 'C', text: 'Kaligandaki Corridor Highway', textNe: 'कालीगण्डकी कोरिडोर राजमार्ग' },
      { key: 'D', text: 'Madan Bhandari Inner-Terai Highway', textNe: 'मदन भण्डारी राजमार्ग' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Assigned to the Nepal Army in Baisakh 2074 BS, the 4-lane Asian Highway Class-I Kathmandu–Terai/Madhesh Fast Track (~70.977 km) will slash capital-to-East–West Highway travel time to roughly 1 hour once completed.',
    explanationNe:
      'विसं २०७४ वैशाखमा नेपाली सेनालाई निर्माण व्यवस्थापन दिइएको काठमाडौँ–तराई/मधेस द्रुतमार्ग (~७०.९७७ कि.मि.) ले काठमाडौँ उपत्यकालाई पूर्व–पश्चिम राजमार्ग (निजगढ) सँग द्रुत मार्गबाट जोड्दछ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'National Planning Commission / Nepal Army Fast Track Project',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-863',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Transport & Regional Connectivity target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-INF',
    topic: 'Cross-Border Broad-Gauge Rail Revival',
    subtopicId: 'CA-INF-12',
    subtopic: 'Janakpur (Kurtha)–Jayanagar Broad-Gauge Railway Extended Toward Bijalpura/Bardibas',
    question:
      'Upgraded from its historic 1937 narrow-gauge line to standard Indian **broad gauge (`1,676 mm`)** with modern DEMU passenger trains operated by **Nepal Railway Company Ltd.**, which operational cross-border passenger rail corridor links Bihar’s **Jayanagar** through **Janakpur/Kurtha** toward **Bhangaha/Bijalpura**?',
    questionNe:
      'सन् १९३७ को पुरानो न्यारो–गेजलाई स्तरोन्नति गरी आधुनिक ब्रोडगेज (`१,६७६ मि.मि.`) मा नेपाल रेल्वे कम्पनी लिमिटेडद्वारा DEMU रेल सञ्चालन गरिएको **जयनगर–जनकपुर (कुर्था)–भङ्गाहा/बिजलपुरा** अन्तरदेशीय रेलमार्ग कुन हो?',
    options: [
      { key: 'A', text: 'Raxaul–Kathmandu Electrified Standard Gauge', textNe: 'रक्सौल–काठमाडौँ विद्युतीय रेलमार्ग' },
      { key: 'B', text: 'Kerung–Pokhara High-Speed Line', textNe: 'केरुङ–पोखरा उच्च-गति रेलमार्ग' },
      { key: 'C', text: 'Mechi–Mahakali Electrified Trunk Rail', textNe: 'मेची–महाकाली विद्युतीय रेलमार्ग' },
      { key: 'D', text: 'Jayanagar–Janakpur–Kurtha–Bardibas Cross-Border Broad-Gauge Railway', textNe: 'जयनगर–जनकपुर–कुर्था–बर्दिबास अन्तरदेशीय ब्रोडगेज रेलमार्ग' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Constructed with Indian grant assistance and inaugurated for commercial service in April 2022 (Kurtha–Jayanagar ~35 km, subsequently extended to Bhangaha/Bijalpura in 2023 toward Bardibas), it represents Nepal’s only active operational broad-gauge passenger railway.',
    explanationNe:
      'भारत सरकारको अनुदान सहयोगमा निर्मित जयनगर–जनकपुर–कुर्था–बर्दिबास ब्रोडगेज रेलमार्ग अन्तर्गत जयनगर–कुर्था (~३५ कि.मि.) हुँदै भङ्गाहा/बिजलपुरासम्म आधुनिक DEMU यात्रुबाहक रेल सेवा सञ्चालनमा रहेको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Department of Railways / Nepal Railway Company',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-864',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / International Relations target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-INT',
    topic: 'Global Economic Governance — G20 Troika & Expansion',
    subtopicId: 'CA-INT-22',
    subtopic: 'G20 New Delhi (2023), Rio de Janeiro (2024), Johannesburg (2025) & African Union Membership',
    question:
      'Regarding recent **G20 Summits** and membership expansion across 2023–2025, which statements are **CORRECT**? *(Select all that apply)*',
    questionNe:
      'सन् २०२३–२०२५ बीचका **जी–२० (G20) शिखर सम्मेलन** र सदस्यता विस्तारका सम्बन्धमा कुन कथनहरू **सही** छन्? *(मिल्ने सबै छान्नुहोस्)*',
    options: [
      {
        key: 'A',
        text: 'At the 2023 G20 New Delhi Summit (India), the 55-member African Union (AU) was formally admitted as a permanent G20 member alongside the European Union',
        textNe: 'सन् २०२३ को भारत (नयाँ दिल्ली) G20 शिखर सम्मेलनमा ५५ सदस्यीय अफ्रिकन युनियन (AU) लाई युरोपेली सङ्घजस्तै स्थायी सदस्यका रूपमा आबद्ध गरियो',
      },
      {
        key: 'B',
        text: 'Brazil hosted the 2024 G20 Summit in Rio de Janeiro ("Building a Just World and a Sustainable Planet"), launching the Global Alliance Against Hunger and Poverty',
        textNe: 'ब्राजिलको रियो दि जेनेरियोमा सम्पन्न सन् २०२४ को G20 सम्मेलनले भोकमरी र गरिबीविरुद्धको विश्वव्यापी गठबन्धन घोषणा गर्‍यो',
      },
      {
        key: 'C',
        text: 'South Africa assumed the 2025 G20 Presidency culminating in the Johannesburg Summit ("Solidarity, Equality, Sustainability"), marking the first G20 summit hosted on the African continent',
        textNe: 'दक्षिण अफ्रिकाले सन् २०२५ को G20 अध्यक्षता गर्दै जोहानेसबर्गमा अफ्रिकी महादेशमै पहिलोपटक G20 शिखर सम्मेलन आयोजना गर्‍यो',
      },
      {
        key: 'D',
        text: 'Nepal joined the G20 as its 21st permanent sovereign member during the 2024 Rio Summit',
        textNe: 'सन् २०२४ को रियो सम्मेलनमा नेपाल २१औँ स्थायी सदस्य राष्ट्रका रूपमा G20 मा आबद्ध भयो',
      },
    ],
    correct_options: ['A', 'B', 'C'],
    is_multi_select: true,
    explanation:
      'India (2023), Brazil (2024), and South Africa (2025) formed an unprecedented Global South G20 Troika: New Delhi admitted the African Union as permanent member; Rio launched the Global Alliance Against Hunger & Poverty; Johannesburg hosted Africa’s historic first G20 summit. Nepal is NOT a G20 member.',
    explanationNe:
      'कथन A (२०२३ नयाँ दिल्ली सम्मेलनमा अफ्रिकन युनियनको स्थायी सदस्यता), कथन B (२०२४ रियो सम्मेलन) र कथन C (२०२५ जोहानेसबर्गमा अफ्रिकाको पहिलो G20 सम्मेलन) तीनै सही छन्। नेपाल G20 को सदस्य होइन (D गलत)।',
    difficulty: 'Medium',
    marks: 2,
    sourceTitle: 'G20 Official Summit Declarations (2023–2025)',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
];

export const EXTRA_BATCH21_NTC_QUESTIONS: QuizQuestion[] = [
  {
    id: 'NTC-L7-360',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Enterprise Switching & Campus Networks',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'NET-L2',
    topic: 'Layer 2 Trunking & VLAN Propagation Risks',
    subtopicId: 'NET-L2-12',
    subtopic: 'VTP Server/Client Revision-Number Hazard & DTP Trunk Hardening',
    question:
      'In campus switching networks running Cisco **VTP (VLAN Trunking Protocol)** and **DTP (Dynamic Trunking Protocol)**, why do network security audits recommend setting VTP mode to `Transparent` (or `Off`) and configuring `switchport nonegotiate` on trunk/access links?',
    questionNe:
      'क्याम्पस स्विचिङ नेटवर्कमा **VTP** र **DTP** प्रोटोकल प्रयोग गर्दा सुरक्षा अडिटहरूले प्रायः VTP लाई `Transparent/Off` मोडमा राख्न र पोर्टमा `nonegotiate` कन्फिगर गर्न किन सिफारिस गर्दछन्?',
    options: [
      {
        key: 'A',
        text: 'Because VTP Transparent mode encrypts every Ethernet payload with AES-256 while DTP acts as BGP peer authentication',
        textNe: 'किनकि VTP Transparent ले प्रत्येक फ्रेमलाई AES-256 ले इन्क्रिप्ट गर्छ र DTP ले BGP प्रमाणीकरण गर्छ',
      },
      {
        key: 'B',
        text: 'Because VTP Server mode blocks all IEEE 802.1Q VLAN tags above VLAN 10',
        textNe: 'किनकि VTP Server ले VLAN १० भन्दा माथिका सबै ट्यागहरू बन्द गर्छ',
      },
      {
        key: 'C',
        text: 'Connecting a wiped/lab switch in VTP Server/Client mode with a HIGHER Configuration Revision Number within the same domain can instantly overwrite and wipe VLAN databases across the entire switching domain; meanwhile disabling DTP (`nonegotiate`) stops rogue hosts from dynamically negotiating an 802.1Q trunk to perform VLAN hopping',
        textNe: 'एउटै VTP डोमेनमा उच्च Configuration Revision Number भएको स्विच जोड्दा पूरै नेटवर्कको VLAN डाटाबेस मेटिन सक्ने जोखिम हुन्छ; र DTP बन्द (`nonegotiate`) गर्दा अनाधिकृत होस्टले डाइनामिक रूपमा ट्रङ्क बनाएर VLAN Hopping आक्रमण गर्न पाउँदैन',
      },
      {
        key: 'D',
        text: 'Because DTP automatically increases link MTU to 9,216 jumbo frames on copper ports',
        textNe: 'किनकि DTP ले स्वतः कपर पोर्टमा MTU ९,२१६ बाइट बनाउँछ',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'VTP synchronizes VLAN tables purely toward whichever switch carries the highest Configuration Revision Number—a classic outage vector when reintroducing old lab switches. Disabling DTP (`switchport nonegotiate` alongside explicit `mode access` or `mode trunk`) hardens Layer 2 switches against switch-spoofing VLAN hopping attacks.',
    explanationNe:
      'VTP मा सबैभन्दा बढी Revision Number भएको स्विचको VLAN तालिका अरू स्विचमा हावी हुने भएकाले त्रुटिवश पूरै VLAN मेटिन सक्छ। त्यस्तै DTP बन्द गरी `nonegotiate` राख्दा VLAN Hopping आक्रमण रोकिन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Enterprise Campus L2 Switching Security Best Practices',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-361',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Interior Gateway Protocols',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'NET-RTG',
    topic: 'OSPFv2 Link-State Advertisement (LSA) Architecture',
    subtopicId: 'NET-RTG-10',
    subtopic: 'Flooding Scopes & Roles of LSA Types 1, 2, 3, 4, 5, and 7 (NSSA)',
    question:
      'Within an OSPFv2 multi-area autonomous system featuring a **Not-So-Stubby Area (NSSA)**, which mapping accurately traces **OSPF LSA Types 1, 2, 3, 4, 5, and 7**?',
    questionNe:
      'Not-So-Stubby Area (**NSSA**) समेत रहेको बहु–एरिया OSPFv2 नेटवर्कमा **LSA Type १, २, ३, ४, ५ र ७** को उत्पत्ति र प्रसारण दायराको सही वर्णन कुन हो?',
    options: [
      {
        key: 'A',
        text: 'Type 1 originates solely at ASBRs while Type 5 stays strictly within the originating area',
        textNe: 'Type १ केवल ASBR ले पठाउँछ र Type ५ एउटै एरियाभित्र मात्र सीमित रहन्छ',
      },
      {
        key: 'B',
        text: 'Type 2 describes inter-area external BGP summaries generated by every access switch',
        textNe: 'Type २ ले प्रत्येक स्विचबाट पठाइने बाह्य BGP सारांश जनाउँछ',
      },
      {
        key: 'C',
        text: 'Type 7 is flooded directly into Backbone Area 0 without translation to suppress Type 3 summaries',
        textNe: 'Type ७ रूपान्तरणबिना नै सिधै Area ० मा पठाइन्छ',
      },
      {
        key: 'D',
        text: 'Type 1 (Router LSA) & Type 2 (Network LSA from DR) flood within an area; Type 3 (Summary LSA) & Type 4 (ASBR Summary) are generated by ABRs across areas; Type 5 (AS External) is originated by ASBRs and flooded AS-wide (blocked in Stub/NSSA); Type 7 originates from an NSSA ASBR inside the NSSA and is translated back to Type 5 by the NSSA ABR for Backbone Area 0',
        textNe: 'Type १ (Router) र Type २ (DR बाट Network) एरियाभित्रै रहन्छन्; Type ३ (Summary) र Type ४ (ASBR Summary) ABR ले एरियाबीच पठाउँछन्; Type ५ (AS External) ASBR ले पूरै AS मा पठाउँछ (Stub/NSSA मा रोकिन्छ); र Type ७ NSSA भित्रका ASBR बाट निस्केर NSSA ABR द्वारा Area ० मा पठाउँदा Type ५ मा रूपान्तरण हुन्छ',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'OSPFv2 LSA types enforce hierarchical scalability: intra-area (Type 1 all routers, Type 2 DR on multi-access segments), inter-area (Type 3 prefixes and Type 4 ASBR reachability via ABRs), AS-wide external routes (Type 5), and NSSA external routes (Type 7 converted to Type 5 by the highest Router-ID NSSA ABR).',
    explanationNe:
      'OSPFv2 मा Type १/२ एरियाभित्रै सीमित हुन्छन्, Type ३/४ ABR ले अन्तर–एरिया सारांशका लागि पठाउँछन्, Type ५ बाह्य रुट पूरै AS मा जान्छ र NSSA एरियाभित्रको बाह्य रुट Type ७ को रूपमा आई ABR मार्फत Type ५ मा बदलिन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'RFC 2328 (OSPFv2) & RFC 3101 (OSPF NSSA Option)',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-362',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Optical Fiber Transport Systems',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'PHY-OPT',
    topic: 'Long-Haul Optical Amplification & Dispersion Impairments',
    subtopicId: 'PHY-OPT-02',
    subtopic: 'EDFA (1550 nm C-Band, 980/1480 nm Pump) & Chromatic vs Polarization Mode Dispersion',
    question:
      'In long-haul DWDM fiber transmission links, why are **Erbium-Doped Fiber Amplifiers (EDFAs)** preferred over O-E-O repeaters, and how do **Chromatic Dispersion (CD)** and **Polarization Mode Dispersion (PMD)** degrade pulses?',
    questionNe:
      'लामो दूरीको अप्टिकल फाइबर लिङ्कमा O-E-O रिपिटरको सट्टा **EDFA** किन रोजिन्छ, तथा **Chromatic Dispersion (CD)** र **Polarization Mode Dispersion (PMD)** ले पल्सलाई कसरी विकृत गर्दछन्?',
    options: [
      {
        key: 'A',
        text: 'EDFA converts optical photons into RF microwaves and amplifies exclusively 850 nm multimode LEDs',
        textNe: 'EDFA ले प्रकाशलाई माइक्रोवेभमा बदलेर ८५० nm मल्टिमोड LED मात्र प्रवर्धन गर्छ',
      },
      {
        key: 'B',
        text: 'EDFA amplifies 1530–1565 nm (C-band) WDM channels simultaneously IN THE OPTICAL DOMAIN via stimulated emission driven by 980 nm or 1480 nm pump lasers (eliminating bit-rate-dependent O-E-O conversion); CD spreads pulses linearly with distance L due to wavelength-dependent velocity (material + waveguide), whereas PMD grows as √L from birefringence splitting orthogonal polarization modes',
        textNe: 'EDFA ले ९८० nm वा १४८० nm पम्प लेजरको सहायतामा O-E-O रूपान्तरण बिना नै सिधै अप्टिकल डोमेनमा C-band (१५३०–१५६५ nm) का सबै च्यानल एकसाथ प्रवर्धन गर्छ; CD ले तरङ्गदैर्ध्यअनुसार गति फरक भई दूरी L सँगै र PMD ले बायरेफ्रिन्जेन्सका कारण √L अनुपातमा पल्स फैलाउँछन्',
      },
      {
        key: 'C',
        text: 'Chromatic Dispersion vanishes completely at 1550 nm in standard G.652 single-mode fiber while PMD is fixed purely by lowering laser power',
        textNe: 'मानक G.652 फाइबरमा १५५० nm मा Chromatic Dispersion शून्य हुन्छ र PMD लेजर पावर घटाएर हट्छ',
      },
      {
        key: 'D',
        text: 'EDFA requires individual electronic clock recovery per wavelength channel before amplification',
        textNe: 'EDFA ले प्रवर्धनअघि प्रत्येक वेभलेन्थ च्यानलका लागि अलग क्लक रिकभरी माग्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'EDFAs match silica fiber’s lowest-loss 1550 nm C-band (~0.2 dB/km), amplifying dozens of DWDM lambdas together all-optically via Er³⁺ ions pumped at 980/1480 nm. In standard G.652 fiber, zero CD lies near 1310 nm (so 1550 nm experiences ~17 ps/nm·km CD, compensated optically/DSP), while random fiber birefringence causes PMD scaling with √L.',
    explanationNe:
      'EDFA ले १५५० nm C-band मा ९८०/१४८० nm पम्प लेजरबाट एकैपटक सम्पूर्ण WDM च्यानललाई अप्टिकल रूपमै बलियो बनाउँछ। G.652 फाइबरमा CD दूरी L अनुसार र अनियमित फाइबर असमानताबाट हुने PMD √L अनुसार बढ्दछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'ITU-T G.652 / Optical Fiber Communication (Keiser / Agrawal)',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-363',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Broadband Access Technologies',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'NET-ACC',
    topic: 'Hybrid Fiber-Coaxial Broadband — DOCSIS',
    subtopicId: 'NET-ACC-04',
    subtopic: 'DOCSIS CMTS–Cable Modem Architecture & DOCSIS 3.1/4.0 OFDMA + LDPC Advances',
    question:
      'What architectural principles govern **DOCSIS (Data Over Cable Service Interface Specification)** broadband over Hybrid Fiber-Coaxial (HFC) plants, and how did **DOCSIS 3.1 / 4.0** leap past legacy DOCSIS 3.0 speeds?',
    questionNe:
      'हाइब्रिड फाइबर–कोएक्सियल (HFC) नेटवर्कमा आधारित **DOCSIS** ब्रोडब्यान्ड प्रणालीको संरचना कस्तो हुन्छ र **DOCSIS 3.1 / 4.0** ले परम्परागत DOCSIS 3.0 भन्दा उच्च गति कसरी हासिल गरे?',
    options: [
      {
        key: 'A',
        text: 'DOCSIS operates strictly over twisted-pair DSL lines using PPPoA exclusively',
        textNe: 'DOCSIS केवल ट्विस्टेड–पेयर DSL तारमा PPPoA प्रयोग गरी चल्दछ',
      },
      {
        key: 'B',
        text: 'Cable modems communicate peer-to-peer across coaxial taps without any headend CMTS',
        textNe: 'केबल मोडेमहरूले हेडएन्ड CMTS बिना नै आपसमा सिधै संवाद गर्दछन्',
      },
      {
        key: 'C',
        text: 'A headend CMTS (Cable Modem Termination System) arbitrates shared upstream TDMA/OFDMA minislots and broadcasts downstream frames to subscriber Cable Modems; DOCSIS 3.1/4.0 replace bonded 6/8 MHz single-carrier QAM channels with wide OFDM/OFDMA subcarriers (up to 4096-QAM / 16K-QAM capability), LDPC FEC, and expanded 1.2–1.8 GHz full-duplex spectrum for multi-Gbps symmetrical speeds',
        textNe: 'हेडएन्डमा रहेको CMTS ले सेयर गरिएको अपस्ट्रिम टाइम/फ्रिक्वेन्सी स्लट र डाउनस्ट्रिम प्रसारण नियन्त्रण गर्छ; DOCSIS 3.1/4.0 ले साँघुरा QAM च्यानलको सट्टा फराकिलो OFDM/OFDMA, उच्चतर QAM, LDPC त्रुटि सुधार र १.२–१.८ GHz स्पेक्ट्रम विस्तारमार्फत बहु–गिगाबिट सममित गति दिन्छन्',
      },
      {
        key: 'D',
        text: 'DOCSIS 4.0 eliminates modulation completely and sends baseband 100BASE-TX Ethernet voltages directly over CATV trunks',
        textNe: 'DOCSIS 4.0 ले मोडुलेसन पूरै हटाएर सिधै 100BASE-TX भोल्टेज पठाउँछ',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'In HFC access networks, fiber feeds optical nodes serving coaxial last-mile distribution. The CMTS acts like the GPON OLT equivalent, managing TDMA/ATDMA (DOCSIS 2.0/3.0) or wideband OFDM/OFDMA + LDPC FEC + Full-Duplex/ESD (DOCSIS 3.1/4.0) to unlock 10 Gbps downstream / multi-Gbps upstream.',
    explanationNe:
      'HFC केबल ब्रोडब्यान्डमा CMTS ले केबल मोडेमहरूको अपस्ट्रिम/डाउनस्ट्रिम स्लट नियन्त्रण गर्छ। DOCSIS 3.1/4.0 ले OFDM/OFDMA र LDPC त्रुटि सुधार प्रयोग गरी १० Gbps सम्मको क्षमता दिन्छन्।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'CableLabs DOCSIS 3.1 / 4.0 Physical & MAC Layer Specs',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-364',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Advanced Data Structures',
    subject: 'Algorithms & Data Structures',
    topicId: 'DSA-TRE',
    topic: 'Integer Priority Structures — Van Emde Boas (vEB) Tree',
    subtopicId: 'DSA-TRE-08',
    subtopic: 'O(log log U) Successor/Predecessor/Insert via √U Cluster Decomposition',
    question:
      'Maintaining an ordered dynamic set of integers drawn from a bounded universe `{0, 1, ..., U − 1}`, how does a **Van Emde Boas (vEB) Tree** break the comparison-based `O(log n)` barrier to support `insert`, `delete`, `successor`, and `predecessor` in **`O(log log U)`** worst-case time?',
    questionNe:
      'सीमित पूर्णांक दायरा `{0, 1, ..., U − 1}` भित्र गतिशील सेट व्यवस्थित गर्दा **भ्यान एम्डे बोआस ट्री (Van Emde Boas Tree)** ले सामान्य `O(log n)` तुलना सीमा तोडेर **`O(log log U)`** समयमै `insert`, `delete` र `successor` कसरी गर्छ?',
    options: [
      {
        key: 'A',
        text: 'By building an open-addressed hash table that stores unsorted integers and sorts on every query',
        textNe: 'ह्यास तालिकामा क्रमहीन राखेर प्रत्येक क्वेरीमा Sort गर्दै',
      },
      {
        key: 'B',
        text: 'By performing binary search on a static 2D prefix array in O(U²)',
        textNe: 'O(U²) स्थिर एरेमा बाइनरी खोज गरेर',
      },
      {
        key: 'C',
        text: 'By restricting tree height to balanced rotations with Fibonacci potential functions',
        textNe: 'फिबोनाची पोटेन्सियलसहित AVL रोटेसन गरेर',
      },
      {
        key: 'D',
        text: 'By recursively splitting universe size U into √U clusters of size √U plus one √U-sized `summary` vEB tree, storing `min` lazily (not inside clusters) and `max` so each operation makes AT MOST ONE recursive call of size √U (`T(U) = T(√U) + O(1) = O(log log U)`)',
        textNe: 'दायरा U लाई पुनरावृत्ति रूपमा √U आकारका √U क्लस्टर र एक √U आकारको `summary` vEB ट्रीमा विभाजन गरी `min` मानलाई क्लस्टरबाहिर लेजी रूपमा राख्नाले प्रत्येक कार्यमा अधिकतम एउटा मात्र √U आकारको रिकर्सिभ कल (`T(U) = T(√U) + O(1) = O(log log U)`) लाग्ने भएकाले',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Storing `min` directly in each vEB node (and NOT inside its child clusters) ensures inserting into an empty cluster takes O(1) time without dual recursion, yielding T(u) ≤ T(√u) + O(1). Letting u = 2^{2^k}, the universe exponent halves at every level, giving O(log log U) time.',
    explanationNe:
      'vEB ट्रीले दायरा U लाई √U उप–संरचनामा बाँडी `min` र `max` भण्डारण गर्छ, जसले गर्दा एउटा मात्र रिकर्सिभ कलमा (T(U) = T(√U) + O(1)) कार्य पूरा भई समय जटिलता O(log log U) प्राप्त हुन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'CLRS Chapter 20 — van Emde Boas Trees',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-365',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: String Automata & Indexing',
    subject: 'Algorithms & Data Structures',
    topicId: 'DSA-STR',
    topic: 'Suffix Automaton (DAWG) Linear Complexity & Endpos Equivalence',
    subtopicId: 'DSA-STR-05',
    subtopic: 'O(n) Online Construction via Endpos Equivalence Classes & Suffix Links',
    question:
      'For an input string `S` of length `n`, what makes the **Suffix Automaton (SAM / DAWG)** both space-optimal and remarkably versatile in substring analytics (distinct substring counting, LCS of two strings)?',
    questionNe:
      'लम्बाइ `n` भएको स्ट्रिङ `S` का लागि **सफिक्स अटोमेटन (Suffix Automaton - SAM)** सबस्ट्रिङ विश्लेषण (जस्तै भिन्न सबस्ट्रिङ गणना, LCS) मा किन स्थान-दक्ष र शक्तिशाली मानिन्छ?',
    options: [
      {
        key: 'A',
        text: 'It stores all n(n+1)/2 substrings explicitly inside separate trie leaves taking Θ(n²) memory',
        textNe: 'यसले सबै n(n+1)/2 सबस्ट्रिङ अलग पातमा राखी Θ(n²) मेमोरी लिन्छ',
      },
      {
        key: 'B',
        text: 'It is the minimal DFA recognizing all suffixes of S by merging substrings sharing identical `endpos` occurrence-set equivalence classes, requiring AT MOST `2n − 1` states and `3n − 4` transitions (`O(n)` space/construction time for constant alphabet)',
        textNe: 'समान `endpos` स्थान–समूह भएका सबस्ट्रिङहरूलाई एउटै अवस्थामा गाभेर बनाइने यो न्यूनतम DFA ले जस्तोसुकै स्ट्रिङमा पनि अधिकतम `2n − 1` अवस्था र `3n − 4` ट्रान्जिसन (`O(n)` स्पेस र निर्माण समय) मात्र लिने भएकाले',
      },
      {
        key: 'C',
        text: 'It requires O(n³) NFA-to-DFA subset powerset expansion at query time',
        textNe: 'यसलाई क्वेरी समयमा O(n³) NFA-देखि-DFA रूपान्तरण चाहिन्छ',
      },
      {
        key: 'D',
        text: 'Each state accepts strictly a single fixed character and cannot represent empty transitions',
        textNe: 'यसको प्रत्येक अवस्थाले केवल एक स्थिर अक्षर मात्र स्वीकार गर्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'By Blumer et al. (1985), grouping substrings into `endpos`-equivalence classes forms a nested laminar tree (the suffix-link tree) bounding states ≤ 2n − 1 (for n ≥ 2) and edges ≤ 3n − 4 (for n ≥ 3). Distinct substrings simply equal Σ (len[v] − len[link[v]]).',
    explanationNe:
      'Suffix Automaton ले समान `endpos` सेट भएका सबस्ट्रिङ समेट्दै अधिकतम 2n−1 अवस्था र 3n−4 एजमा सम्पूर्ण सबस्ट्रिङहरूको प्रतिनिधित्व गर्छ, जसबाट भिन्न सबस्ट्रिङ गणना जस्ता काम O(n) मै हुन्छन्।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'String Algorithms — Blumer et al. Suffix Automaton',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-366',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Graph Matching & Spanning Trees',
    subject: 'Algorithms & Data Structures',
    topicId: 'DSA-GRF',
    topic: 'Hopcroft–Karp Bipartite Matching & Prim’s MST',
    subtopicId: 'DSA-GRF-10',
    subtopic: 'O(E √V) Multi-Augmenting Phase Matching vs Prim’s Priority-Queue Cut Property',
    question:
      'How do **Hopcroft–Karp** (for Maximum Cardinality Bipartite Matching) and **Prim’s Algorithm** (for Minimum Spanning Tree) achieve their respective asymptotic complexities?',
    questionNe:
      'अधिकतम बाइपार्टाइट म्याचिङका लागि **हपक्रफ्ट–कार्प (Hopcroft–Karp)** र न्यूनतम स्प्यानिङ ट्रीका लागि **प्रिमको अल्गोरिदम (Prim’s Algorithm)** ले आ–आफ्ना समय जटिलता कसरी प्राप्त गर्दछन्?',
    options: [
      {
        key: 'A',
        text: 'Hopcroft–Karp uses greedy vertex degrees without augmenting paths in O(V); Prim’s checks all edges randomly in O(E²)',
        textNe: 'हपक्रफ्ट–कार्पले लोभी डिग्री जाँच र प्रिमले अनियमित एज जाँच गर्दछ',
      },
      {
        key: 'B',
        text: 'Prim’s builds disconnected components merged by Union-Find like Kruskal, while Hopcroft–Karp runs Floyd–Warshall first',
        textNe: 'प्रिमले Union-Find प्रयोग गरी असम्बद्ध भाग जोड्छ र हपक्रफ्ट–कार्पले Floyd–Warshall चलाउँछ',
      },
      {
        key: 'C',
        text: 'Hopcroft–Karp partitions shortest augmenting paths via BFS into layered levels and augments a MAXIMAL set of vertex-disjoint shortest paths simultaneously via DFS per phase (requiring ≤ 2√V phases → `O(E √V)` total); Prim’s grows a single connected tree from an arbitrary start vertex by repeatedly adding the minimum-weight cut edge via a priority queue (`O(E log V)` binary heap / `O(E + V log V)` Fibonacci heap)',
        textNe: 'हपक्रफ्ट–कार्पले प्रत्येक चरणमा BFS द्वारा छोटो Augmenting Path तह बनाएर एकैसाथ अधिकतम vertex-disjoint मार्गहरू DFS बाट बढाउँछ (≤ 2√V चरण → `O(E √V)`); प्रिमले एउटै मूल नोडबाट प्रायोरिटी क्युमार्फत न्यूनतम तौलको कट एज जोड्दै MST बनाउँछ (`O(E log V)` वा Fibonacci हीपमा `O(E + V log V)`)',
      },
      {
        key: 'D',
        text: 'Both algorithms only work on directed acyclic graphs (DAGs) with strictly negative edge weights',
        textNe: 'दुवै अल्गोरिदम केवल ऋणात्मक तौल भएका DAG मा मात्र चल्दछन्',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Hopcroft–Karp improves naive O(VE) Kuhn/Ford–Fulkerson bipartite matching by batching all shortest augmenting paths per phase, proving augmenting length strictly increases each phase so at most O(√V) phases occur. Prim’s expands a single tree via Decrease-Key operations (contrasting Kruskal’s global edge-sorting + DSU forest merging).',
    explanationNe:
      'हपक्रफ्ट–कार्पले एउटै चरणमा धेरै असम्बन्धित छोटो मार्ग सँगै जोड्ने हुँदा अधिकतम O(√V) चरणमा O(E √V) समयमै पूर्ण म्याचिङ निकाल्छ। प्रिमले हीप प्रयोग गरी एउटै ट्री विस्तार गर्दै न्यूनतम कट एज छान्दछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'CLRS / Hopcroft & Karp (1973)',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-367',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Graph Algorithms',
    subject: 'Algorithms & Data Structures',
    topicId: 'DSA-GRF',
    topic: 'Sparse All-Pairs Shortest Paths — Johnson’s Algorithm',
    subtopicId: 'DSA-GRF-11',
    subtopic: 'Bellman–Ford Potential Reweighting + V Calls to Dijkstra in O(V² log V + VE)',
    question:
      'Why does **Johnson’s Algorithm** outperform Floyd–Warshall (`O(V³)`) on sparse graphs (`E ≪ V²`) that contain **negative edge weights** (without negative cycles), yet still validly execute `V` runs of Dijkstra?',
    questionNe:
      'ऋणात्मक एज तौल भएका (तर ऋणात्मक साइकल नभएका) **Sparse ग्राफ (`E ≪ V²`)** मा **जोन्सनको अल्गोरिदम (Johnson’s Algorithm)** ले Floyd–Warshall (`O(V³)`) लाई कसरी उछिन्छ र यसले ऋणात्मक एजमा पनि Dijkstra कसरी चलाउन सक्छ?',
    options: [
      {
        key: 'A',
        text: 'It simply adds a huge positive constant C to every edge weight regardless of path hop counts',
        textNe: 'यसले प्रत्येक एजमा एउटै ठूलो स्थिर अङ्क C जोडिदिन्छ',
      },
      {
        key: 'B',
        text: 'It discards all negative edges prior to running BFS from each node',
        textNe: 'यसले सबै ऋणात्मक एज हटाएर प्रत्येक नोडबाट BFS चलाउँछ',
      },
      {
        key: 'C',
        text: 'It converts the directed graph into an undirected minimum spanning tree first',
        textNe: 'यसले ग्राफलाई पहिले अप्रत्यक्ष MST मा बदल्छ',
      },
      {
        key: 'D',
        text: 'It adds a zero-weight dummy source s connected to all vertices, runs Bellman–Ford ONCE to compute vertex potentials h(v), reweights every edge to non-negative `ŵ(u,v) = w(u,v) + h(u) − h(v) ≥ 0` (which telescopes on paths and preserves exact shortest paths), and runs Dijkstra from each vertex (`O(V² log V + VE)` with binary/Fibonacci heap)',
        textNe: 'यसले शून्य तौलको अस्थायी स्रोत s जोडेर एकपटक Bellman–Ford बाट पोटेन्सियल `h(v)` निकाल्छ र प्रत्येक एजलाई गैर–ऋणात्मक `ŵ(u,v) = w(u,v) + h(u) − h(v) ≥ 0` मा रूपान्तरण गर्छ (जसले छोटो मार्ग बदल्दैन), अनि प्रत्येक नोडबाट Dijkstra चलाउँछ (`O(V² log V + VE)`)',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Adding a constant C breaks shortest paths because paths with more edges get penalized more! Johnson’s potential function w(u,v) + h(u) − h(v) telescopes along any u⇝v path to W(p) + h(u) − h(v), shifting every path from u to v by the same constant while making all edge weights ≥ 0 for Dijkstra.',
    explanationNe:
      'प्रत्येक एजमा स्थिर अङ्क जोड्दा धेरै हप भएको बाटो अस्वाभाविक महँगो भई गलत नतिजा आउँछ। जोन्सनले Bellman–Ford बाट पोटेन्सियल h(v) निकाली टेलिस्कोपिङ विधिबाट सबै एजलाई ≥ ० बनाएर Dijkstra चलाउने हुँदा Sparse ग्राफमा O(V² log V + VE) समयमै सही नतिजा आउँछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'CLRS Chapter 25.3 — Johnson’s Algorithm',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-368',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Dynamic Programming Optimization',
    subject: 'Algorithms & Data Structures',
    topicId: 'DSA-DP',
    topic: 'Optimal Parenthesization — Matrix Chain Multiplication',
    subtopicId: 'DSA-DP-06',
    subtopic: 'Computing Minimum Scalar Multiplications Across Matrix Chain (e.g., 10×30, 30×5, 5×60)',
    question:
      'Given three matrices with dimensions `A₁ (10 × 30)`, `A₂ (30 × 5)`, and `A₃ (5 × 60)`, what is the **minimum number of scalar multiplications** required to compute `A₁ · A₂ · A₃` via optimal **Matrix Chain Multiplication** parenthesization?',
    questionNe:
      'क्रमशः `A₁ (10 × 30)`, `A₂ (30 × 5)` र `A₃ (5 × 60)` आयाम भएका तीनवटा म्याट्रिक्स गुणन `A₁ · A₂ · A₃` गर्दा उपयुक्त कोष्ठक (Matrix Chain Multiplication) छनोटमार्फत लाग्ने **न्यूनतम स्केलर गुणन सङ्ख्या** कति होला?',
    options: [
      { key: 'A', text: '27,000 scalar multiplications', textNe: '२७,००० स्केलर गुणन' },
      { key: 'B', text: '4,500 scalar multiplications via ((A₁ · A₂) · A₃)', textNe: '४,५०० स्केलर गुणन [((A₁ · A₂) · A₃) क्रमबाट]' },
      { key: 'C', text: '9,000 scalar multiplications', textNe: '९,००० स्केलर गुणन' },
      { key: 'D', text: '1,500 scalar multiplications', textNe: '१,५०० स्केलर गुणन' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Option 1 ((A₁·A₂)·A₃): A₁·A₂ costs 10×30×5 = 1,500 (producing 10×5), then multiplying by A₃ (5×60) costs 10×5×60 = 3,000 → Total = 4,500! Option 2 (A₁·(A₂·A₃)): A₂·A₃ costs 30×5×60 = 9,000 (producing 30×60), then A₁×(A₂A₃) costs 10×30×60 = 18,000 → Total = 27,000 (6× worse!).',
    explanationNe:
      '((A₁·A₂)·A₃) गर्दा (१०×३०×५) + (१०×५×६०) = १,५०० + ३,००० = ४,५०० गुणन मात्र लाग्छ; जबकि (A₁·(A₂·A₃)) गर्दा ९,००० + १८,००० = २७,००० लाग्छ। तसर्थ न्यूनतम = ४,५००।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'CLRS Chapter 15.2 — Matrix-Chain Multiplication',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-369',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Database Concurrency Internals',
    subject: 'Databases & Distributed Systems',
    topicId: 'DB-IDX',
    topic: 'Concurrent Index Access — B+ Tree Latch Crabbing',
    subtopicId: 'DB-IDX-05',
    subtopic: 'Logical Locks vs Physical Latches & Latch Coupling (Safe-Node Early Release)',
    question:
      'In multi-threaded DBMS storage engines, how do **Latches** differ from **Locks**, and how does **Latch Crabbing (Latch Coupling)** allow concurrent B+ Tree inserts/deletes without global tree freezes?',
    questionNe:
      'मल्टि–थ्रेडेड DBMS स्टोरेज इन्जिनमा **Latch** र **Lock** बीच के भिन्नता छ र **Latch Crabbing (Coupling)** ले पूरै ट्री ब्लक नगरी समानान्तर B+ Tree परिचालन कसरी सम्भव बनाउँछ?',
    options: [
      {
        key: 'A',
        text: 'Latches protect full SQL transactions with deadlock detection waits-for graphs, while Locks protect raw CPU cache lines',
        textNe: 'Latch ले पूरै SQL ट्रान्जेक्सन बचाउँछ र Lock ले CPU क्यास लाइन बचाउँछ',
      },
      {
        key: 'B',
        text: 'Latch Crabbing locks the root page exclusively for the entire duration of a disk write and never releases parent latches until commit',
        textNe: 'Latch Crabbing ले कमिट नभएसम्म रुट पेजमा एक्सक्लुसिभ लच समातिरहन्छ',
      },
      {
        key: 'C',
        text: 'Locks safeguard logical database objects (tuples/tables) for transaction duration with rollback/deadlock handling, whereas Latches are lightweight short-duration OS mutexes/rwlocks guarding in-memory B+ Tree pages; in Latch Crabbing, a thread acquires the child latch BEFORE releasing the parent latch—and immediately releases ancestor latches once a child node is deemed "safe" (will not split on insert or merge on delete)',
        textNe: 'Lock ले ट्रान्जेक्सन अवधिभर तार्किक डेटा (पंक्ति/तालिका) जोगाउँछ भने Latch ले छोटो अवधिका लागि मेमोरीस्थित B+ Tree पेज सुरक्षित राख्छ; Latch Crabbing मा चाइल्ड लच लिएपछि मात्र प्यारेन्ट लच छोडिन्छ र चाइल्ड नोड "Safe" (फुट्ने वा गाभिने अवस्था नभएको) भएमा माथिल्ला सबै लच तुरुन्त मुक्त गरिन्छन्',
      },
      {
        key: 'D',
        text: 'B+ Trees avoid latching altogether by forcing every query through single-core execution',
        textNe: 'B+ Tree ले एकल कोरमा मात्र चल्ने गरी लचिङ हटाउँछ',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Locks vs Latches is foundational DBMS engineering: transactions hold locks for logical isolation/rollback, while threads hold latches across nanoseconds/microseconds to keep B+ Tree splits/merges physically consistent. Safe-child latch coupling prevents root bottlenecks (and optimistic B-link trees like Lehman–Yao optimize further).',
    explanationNe:
      'DBMS मा Lock तार्किक ट्रान्जेक्सन आइसोलेसनका लागि हो भने Latch मेमोरी पेज सुरक्षाका लागि अल्पकालीन प्रिमिटिभ हो। Latch Crabbing मा चाइल्ड नोड Safe भेटिएपछि माथिल्ला प्यारेन्ट लचहरू छोडिँदा उच्च समानान्तरता प्राप्त हुन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Database Internals — Graefe / CMU 15-445 Latch Coupling',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-370',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Distributed Transaction Protocols',
    subject: 'Databases & Distributed Systems',
    topicId: 'DB-DST',
    topic: 'Atomic Commitment — 2PC vs Three-Phase Commit (3PC)',
    subtopicId: 'DB-DST-07',
    subtopic: 'Why 3PC Adds PreCommit to Avoid Coordinator-Crash Blocking (Yet Remains Unsafe Under Partitions)',
    question:
      'How does the **Three-Phase Commit (3PC)** protocol attempt to cure Two-Phase Commit (2PC)’s blocking vulnerability, and under what real-world network condition does 3PC STILL fail safety?',
    questionNe:
      '**थ्री-फेज कमिट (3PC)** प्रोटोकलले टू-फेज कमिट (2PC) को ब्लकिङ समस्या कसरी समाधान गर्ने प्रयास गर्छ र कस्तो वास्तविक नेटवर्क अवस्थामा 3PC ले समेत सुरक्षा (Safety) गुमाउन सक्छ?',
    options: [
      {
        key: 'A',
        text: '3PC omits the Prepare vote entirely and commits immediately even if participants crash',
        textNe: '3PC ले Prepare चरण हटाएर सहभागी क्र्यास भए पनि तुरुन्त कमिट गर्छ',
      },
      {
        key: 'B',
        text: '3PC splits 2PC into synchronous Paxos majority rounds guaranteeing safety across unbounded asynchronous partitions',
        textNe: '3PC ले अनबाउन्डेड असिङ्क्रोनस नेटवर्क पार्टिसनमा समेत शतप्रतिशत सुरक्षा ग्यारेन्टी दिन्छ',
      },
      {
        key: 'C',
        text: '3PC stores commit decisions inside client browser cookies rather than coordinator write-ahead logs',
        textNe: '3PC ले कोअर्डिनेटर लगको सट्टा ब्राउजर कुकीमा कमिट निर्णय राख्छ',
      },
      {
        key: 'D',
        text: '3PC splits 2PC’s commit step into CanCommit → PreCommit → DoCommit so cohorts never move to Commit until all alive nodes know everyone voted Yes (allowing fail-stop timeout recovery without blocking if the coordinator crashes); HOWEVER, in asynchronous networks with arbitrary Network Partitions, split-brain timeouts can cause one partition to Commit while the other Aborts',
        textNe: '3PC ले CanCommit → PreCommit → DoCommit गरी तीन चरण राख्दा कोअर्डिनेटर क्र्यास भएमा पनि सहभागीहरूले PreCommit अवस्थाको आधारमा बिना ब्लकिङ निर्णय गर्न सक्छन्; तर असिङ्क्रोनस नेटवर्कमा नेटवर्क पार्टिसन (Split-brain) हुँदा एक खण्डले Commit र अर्कोले Abort गर्ने जोखिम कायमै रहन्छ',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Skeen (1981) designed 3PC to eliminate 2PC’s single-point blocking under fail-stop (crash without partition) assumptions using bounded timeouts and the PreCommit phase. Yet under general asynchronous network partitions, 3PC cannot guarantee atomicity—which is why modern distributed databases (Spanner, CockroachDB) combine 2PC WITH Raft/Paxos replicated coordinators instead of 3PC.',
    explanationNe:
      '3PC ले PreCommit चरण थपेर सामान्य क्र्यासमा ब्लकिङ हटाउँछ तर नेटवर्क पार्टिसन हुँदा Split-Brain सुरक्षा दिन नसक्ने भएकाले आधुनिक प्रणालीहरूले कोअर्डिनेटरलाई नै Raft/Paxos बाट रिप्लिकेट गरी 2PC चलाउँछन्।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Distributed Systems — Skeen (1981) & Kleppmann DDIA',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-371',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Computer Arithmetic Hardware',
    subject: 'Digital Logic & Computer Architecture',
    topicId: 'DIG-AR',
    topic: 'High-Speed Parallel Multi-Operand Addition & Multipliers',
    subtopicId: 'DIG-AR-03',
    subtopic: 'Carry-Save Adder (3:2 Compressor) & Wallace Tree Multiplier O(log n) Reduction',
    question:
      'Why do high-speed ALU hardware multipliers combine **Carry-Save Adders (CSAs)** into a **Wallace Tree** rather than chaining conventional Ripple-Carry Adders row by row?',
    questionNe:
      'उच्च-गतिको हार्डवेयर गुणक (Hardware Multiplier) मा सामान्य Ripple-Carry Adder पङ्क्तिबद्ध जोड्नुको सट्टा **Carry-Save Adder (CSA)** हरूलाई **Wallace Tree** मा किन संयोजन गरिन्छ?',
    options: [
      {
        key: 'A',
        text: 'A Carry-Save Adder propagates carries sequentially across all 64 bits inside every single partial-product row',
        textNe: 'Carry-Save Adder ले प्रत्येक आंशिक पङ्क्तिभित्र सबै ६४ बिटमा क्रमिक क्यारी पठाउँछ',
      },
      {
        key: 'B',
        text: 'Each CSA acts as a carry-free 3-to-2 compressor (reducing three n-bit numbers into independent Sum and shifted-Carry vectors in O(1) one-full-adder delay without horizontal carry ripple); arranging CSAs in a logarithmic Wallace Tree shrinks n partial products down to 2 vectors in `O(log n)` gate levels, leaving only ONE final Carry-Lookahead/fast CPA addition',
        textNe: 'प्रत्येक CSA ले तेर्सो क्यारी प्रसारण नगरी एक फुल–एडर ढिलाइ (`O(1)`) मै तीनवटा n–बिट सङ्ख्यालाई Sum र Carry दुई भेक्टरमा झार्ने 3-to-2 कम्प्रेसरको काम गर्छ; इनको लघुगणकीय Wallace Tree ले n आंशिक गुणनफललाई `O(log n)` तहमा २ भेक्टरमा घटाई अन्त्यमा एकपटक मात्र छिटो CPA जोड चलाउँछ',
      },
      {
        key: 'C',
        text: 'Wallace Trees perform strictly serial bit-by-bit multiplication taking n² clock cycles',
        textNe: 'Wallace Tree ले n² क्लक साइकलमा क्रमिक बिट–बाइ–बिट गुणन मात्र गर्दछ',
      },
      {
        key: 'D',
        text: 'CSA outputs IEEE-754 floating point without requiring any final carry-propagating adder',
        textNe: 'CSA ले अन्तिम Carry-Propagating Adder बिना नै सिधै IEEE-754 फ्लोटिङ पोइन्ट नतिजा दिन्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'In multi-operand addition, horizontal carry propagation is expensive—so CSAs save carries diagonally into a separate carry vector in O(1) gate delay. Wallace (and Dadda) trees reduce N partial products by factors of ~3/2 per level in O(log_{3/2} N) time before one final fast CPA/Kogge–Stone adder resolves remaining carries.',
    explanationNe:
      'CSA ले क्यारीलाई तेर्सो पठाई समय खेर नफाली छुट्टै Carry भेक्टरमा सञ्चित गर्छ। Wallace Tree ले हरेक तहमा पङ्क्ति सङ्ख्या ३/२ गुणाले घटाउँदै O(log n) ढिलाइमा दुई भेक्टर तयार पार्छ र अन्त्यमा एउटै मात्र छिटो एडर प्रयोग गर्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Computer Arithmetic — Wallace (1964) & Hennessy/Patterson',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-372',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Processor Microarchitecture & SMP',
    subject: 'Digital Logic & Computer Architecture',
    topicId: 'ARC-ILP',
    topic: 'Dynamic Scheduling & Multiprocessor Cache Coherence',
    subtopicId: 'ARC-ILP-04',
    subtopic: 'CDC 6600 Scoreboarding (No Register Renaming) & MOESI Owned State',
    question:
      'How do **CDC 6600 Scoreboarding** (for dynamic out-of-order execution) and the **MOESI cache coherence protocol** (used in AMD multiprocessors) operate?',
    questionNe:
      'डाइनामिक आउट–अफ–अर्डर कार्यान्वयनको **CDC 6600 Scoreboarding** र मल्टिप्रोसेसर क्यास समन्वयको **MOESI प्रोटोकल** ले क्रमशः कसरी काम गर्दछन्?',
    options: [
      {
        key: 'A',
        text: 'Scoreboarding performs full hardware register renaming with reservation stations; MOESI writes dirty blocks to DRAM on every single read share',
        textNe: 'Scoreboarding ले रिजर्भेसन स्टेसनसहित रजिस्टर रिनेमिङ गर्छ र MOESI ले हरेक रिड सेयरमा DRAM मा लेख्छ',
      },
      {
        key: 'B',
        text: 'Scoreboarding enforces strict in-order execution and completion; MOESI drops Shared state entirely',
        textNe: 'Scoreboarding ले कडा इन–अर्डर कार्यान्वयन गर्छ र MOESI मा Shared अवस्था हुँदैन',
      },
      {
        key: 'C',
        text: 'Scoreboarding centrally tracks instruction/functional-unit/register status in 4 stages (Issue, Read Operands, Execution, Write Result), stalling Issue on structural/WAW hazards and stalling Write Result on WAR hazards (WITHOUT register renaming); MOESI extends MESI with an `Owned (O)` state letting a dirty cache share data cache-to-cache with other `Shared (S)` caches while deferring slow DRAM write-back',
        textNe: 'Scoreboarding ले केन्द्रीय तालिकामार्फत Issue/Read/Exec/Write चार चरण ट्र्याक गर्दै रजिस्टर रिनेमिङ बिना नै WAW (Issue मा) र WAR (Write मा) रोक्छ; जबकि MOESI ले MESI मा `Owned (O)` अवस्था थपी फोहोर (Dirty) लाइन DRAM मा नलेखी सिधै अन्य कोरमा `Shared (S)` रूपमा सेयर गर्न दिन्छ',
      },
      {
        key: 'D',
        text: 'MOESI applies only to single-core uniprocessors with write-through L1 caches',
        textNe: 'MOESI केवल एकल–कोर प्रणालीको Write-Through L1 क्यासमा मात्र प्रयोग हुन्छ',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Unlike Tomasulo’s algorithm (which eliminates WAR/WAW via register renaming into Reservation Stations), Thornton’s CDC 6600 Scoreboard stalls on WAW at Issue and WAR at Write-Back. Separately, MOESI’s Owned state avoids expensive DRAM traffic when a modified line is read by another core (keeping one Owner responsible for eventual write-back).',
    explanationNe:
      'Scoreboarding मा रजिस्टर रिनेमिङ नहुने भएकाले WAW र WAR दुवैमा स्टल हुन्छ (Tomasulo मा भने रिनेमिङले यी हटाउँछ)। MOESI मा `Owned (O)` अवस्थाले Modified डेटा DRAM मा नपठाई सिधै अर्को कोरको क्यासमा सेयर गर्ने सुविधा दिन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Hennessy & Patterson — Computer Architecture (ILP & Coherence)',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-373',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Digital Signal Processing',
    subject: 'Signal Processing & Embedded Communications',
    topicId: 'DSP-TF',
    topic: 'Fast Fourier Transform & Discrete-Time LTI Stability',
    subtopicId: 'DSP-TF-01',
    subtopic: 'Cooley–Tukey Radix-2 FFT Butterfly O(N log N) & Z-Transform Unit-Circle Stability',
    question:
      'In telecom OFDM/DSP receivers, how does the **Cooley–Tukey Radix-2 FFT butterfly** reduce DFT complexity, and what **Z-transform** Region of Convergence (ROC) condition guarantees a **causal LTI discrete system** is BIBO-stable?',
    questionNe:
      'टेलिकम OFDM/DSP रिसिभरमा **Cooley–Tukey Radix-2 FFT Butterfly** ले DFT जटिलता कसरी घटाउँछ, र **Causal LTI डिस्क्रीट प्रणाली** BIBO–स्थिर हुन Z–ट्रान्सफर्मको ROC र पोलको सर्त के हुनुपर्छ?',
    options: [
      {
        key: 'A',
        text: 'FFT removes twiddle factors to compute DFT in O(N² log N); causal stability requires all poles strictly outside |z| > 1',
        textNe: 'FFT ले ट्विडल फ्याक्टर हटाएर O(N² log N) समय लिन्छ र स्थिरताका लागि सबै पोल |z| > 1 बाहिर हुनुपर्छ',
      },
      {
        key: 'B',
        text: 'FFT converts continuous Laplace poles directly into binary Manchester line codes',
        textNe: 'FFT ले Laplace पोललाई सिधै म्यानचेस्टर लाइन कोडमा बदल्छ',
      },
      {
        key: 'C',
        text: 'A causal system is BIBO-stable if and only if it has poles placed directly on the unit circle |z| = 1',
        textNe: 'सबै पोल ठीक युनिट सर्कल |z| = 1 माथि हुँदा मात्र Causal प्रणाली स्थिर हुन्छ',
      },
      {
        key: 'D',
        text: 'Radix-2 Cooley–Tukey exploits twiddle-factor `W_N^k = e^{-j2πk/N}` periodicity and symmetry to split an N-point DFT recursively into even/odd sub-DFTs via `log₂ N` butterfly stages in `O(N log₂ N)` operations; a causal rational LTI system (`ROC: |z| > r_max`) is BIBO-stable iff its ROC includes the unit circle `|z| = 1`, meaning ALL poles lie strictly INSIDE the unit circle (`|p_k| < 1`)',
        textNe: 'Radix-2 Cooley–Tukey ले ट्विडल फ्याक्टर `W_N^k` को आवृत्ति र सममितता प्रयोग गरी N–बिन्दु DFT लाई सम/विषम बटरफ्लाइ चरणबाट `O(N log₂ N)` मा गणना गर्छ; र Causal LTI प्रणाली (`ROC: |z| > r_max`) स्थिर हुन ROC मा युनिट सर्कल `|z| = 1` पर्नुपर्ने अर्थात् सबै पोलहरू युनिट सर्कलभित्र (`|p_k| < 1`) रहनुपर्छ',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Direct N-point DFT demands N² complex multiply-adds; Cooley–Tukey cuts this to (N/2) log₂ N butterflies (e.g., 1024-point OFDM drops from >1 million ops to ~5,120 butterflies). For discrete-time LTI BIBO stability, ROC must contain |z| = 1; coupled with causality (ROC exterior to outermost pole), every pole must satisfy |p_k| < 1.',
    explanationNe:
      'Cooley–Tukey Radix-2 FFT ले N² को सट्टा O(N log₂ N) बटरफ्लाइ चरणमा DFT निकाल्छ। यस्तै Causal प्रणालीमा ROC बाहिरी पोलभन्दा बाहिर हुने भएकाले ROC भित्र युनिट सर्कल |z| = 1 अटाउन सबै पोल |z| < 1 भित्रै हुनुपर्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Oppenheim & Schafer — Discrete-Time Signal Processing',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-374',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Analog & RF Filter Design',
    subject: 'Signal Processing & Embedded Communications',
    topicId: 'DSP-FIL',
    topic: 'Classical IIR / Analog Filter Approximations',
    subtopicId: 'DSP-FIL-01',
    subtopic: 'Butterworth, Chebyshev (Type I/II), Bessel & Elliptic (Cauer) Magnitude/Phase Trade-Offs',
    question:
      'Comparing classical analog/IIR filter approximations, which characterizations are **TRUE**? *(Select all that apply)*',
    questionNe:
      'परम्परागत एनालग/IIR फिल्टरहरू (**Butterworth, Chebyshev, Bessel, Elliptic**) बीचको तुलनामा कुन कथनहरू **सही** छन्? *(मिल्ने सबै छान्नुहोस्)*',
    options: [
      {
        key: 'A',
        text: 'Butterworth filters deliver a maximally flat magnitude response across the passband with monotonic roll-off and zero ripple, at the cost of a wider transition band for a given filter order',
        textNe: 'Butterworth फिल्टरले पासब्यान्डमा बिना तरङ्ग (Zero ripple) अधिकतम समतल म्याग्निच्युड र एकनास घट्दो प्रतिक्रिया दिन्छ, यद्यपि ट्रान्जिसन ब्यान्ड अलि फराकिलो हुन्छ',
      },
      {
        key: 'B',
        text: 'Bessel (Bessel–Thomson) filters optimize maximally flat GROUP DELAY (near-linear phase across passband) to preserve pulse waveform shape with minimal overshoot/ringing',
        textNe: 'Bessel फिल्टरले न्यूनतम पल्स विकृतिका लागि अधिकतम समतल ग्रुप डिले (Linear phase) प्रदान गर्दछ',
      },
      {
        key: 'C',
        text: 'Chebyshev Type I filters have ripples strictly inside the stopband while maintaining a completely monotonic flat passband and gentler roll-off than Butterworth',
        textNe: 'Chebyshev Type I फिल्टरको पासब्यान्ड पूर्ण समतल भई स्टपब्यान्डमा मात्र तरङ्ग हुन्छ र रोल–अफ Butterworth भन्दा सुस्त हुन्छ',
      },
      {
        key: 'D',
        text: 'Elliptic (Cauer) filters permit equiripple in BOTH passband and stopband to achieve the STEEPEST possible transition-band cutoff for any given filter order',
        textNe: 'Elliptic (Cauer) फिल्टरले पासब्यान्ड र स्टपब्यान्ड दुवैमा समान तरङ्ग (Equiripple) अनुमति दिएर समान क्रममा सबैभन्दा तिखो कटअफ दिन्छ',
      },
    ],
    correct_options: ['A', 'B', 'D'],
    is_multi_select: true,
    explanation:
      'Statements A (Butterworth maximally flat magnitude), B (Bessel maximally flat group delay), and D (Elliptic steepest transition via passband+stopband ripples) are exact. Statement C is false: Chebyshev Type I has passband ripple + steeper roll-off than Butterworth (Type II / Inverse Chebyshev has flat passband + stopband ripple).',
    explanationNe:
      'कथन A, B र D सही छन्। कथन C गलत छ किनकि Chebyshev Type I मा पासब्यान्डमा तरङ्ग (Ripple) हुन्छ र यसको रोल–अफ Butterworth भन्दा तिखो हुन्छ (Type II मा मात्र स्टपब्यान्डमा तरङ्ग र पासब्यान्ड समतल हुन्छ)।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Analog/DSP Filter Theory — Butterworth, Chebyshev, Bessel, Elliptic',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-375',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: VLSI Timing, Sizing & DFT',
    subject: 'Digital Logic & Computer Architecture',
    topicId: 'DIG-TIM',
    topic: 'Interconnect RC Delay, Transistor Sizing & Scan-Chain Testing',
    subtopicId: 'DIG-TIM-02',
    subtopic: 'Elmore Delay Model, Logical Effort (d = gh + p) & Full-Scan DFF ATPG',
    question:
      'In modern CMOS ASIC engineering, how do **Elmore Delay**, **Logical Effort**, and **Scan-Chain DFT** streamline timing closure and manufacturing fault testability?',
    questionNe:
      'आधुनिक CMOS ASIC डिजाइनमा **Elmore Delay**, **Logical Effort** र **Scan-Chain DFT** ले क्रमशः समय विश्लेषण, गेट साइजिङ र उत्पादन परीक्षणमा के योगदान पुर्‍याउँछन्?',
    options: [
      {
        key: 'A',
        text: 'Elmore Delay equals L·I exclusively; Scan chains remove every flip-flop from the chip permanently',
        textNe: 'Elmore Delay केवल L·I हो र Scan Chain ले सबै फ्लिप-फ्लप हटाउँछ',
      },
      {
        key: 'B',
        text: 'Logical Effort applies only to analog PLL inductors while DFT skips combinational stuck-at faults',
        textNe: 'Logical Effort एनालग इन्डक्टरमा मात्र चल्छ र DFT ले Stuck-at फल्ट जाँच्दैन',
      },
      {
        key: 'C',
        text: 'Elmore Delay estimates RC interconnect/tree 50% delay linearly in `O(nodes)` by summing `R_shared · C_downstream`; Logical Effort models normalized gate delay `d = g·h + p` (intrinsic effort × electrical fanout + parasitic) to equalize stage efforts across paths; Scan-Chain DFT adds a mux to every DFF so all sequential registers thread into serial shift chains during `Scan_Enable`, enabling deterministic ATPG testing of internal stuck-at/transition faults',
        textNe: 'Elmore Delay ले RC नेटवर्कको ढिलाइलाई `Σ R_shared · C_downstream` बाट छिटो `O(nodes)` मा अनुमान गर्छ; Logical Effort ले गेट ढिलाइ `d = g·h + p` मार्फत प्रत्येक चरणको प्रयास सन्तुलित पार्छ; र Scan-Chain DFT ले DFF मा मक्स जोडी `Scan_Enable` बाट सबै फ्लिप–फ्लपलाई सिरियल शिफ्ट रजिस्टरमा बदलेर ATPG परीक्षण सहज बनाउँछ',
      },
      {
        key: 'D',
        text: 'Scan-chain testing increases chip clock speed by removing clock trees completely',
        textNe: 'Scan-chain परीक्षणले क्लक ट्री हटाएर क्लक गति बढाउँछ',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Elmore’s first-order RC tree approximation guides physical routing/repeater insertion without full SPICE simulation; Sutherland–Sproull Logical Effort optimizes transistor stage sizing across multi-stage logic; Full-Scan DFT solves sequential controllability/observability for high stuck-at fault coverage.',
    explanationNe:
      'Elmore Delay ले इन्टरकनेक्ट RC ढिलाइको द्रुत आकलन, Logical Effort ले गेट साइजिङ अनुकूलन र Scan-Chain DFT ले जटिल अनुक्रमिक सर्किटलाई शिफ्ट रजिस्टरमा बदलेर आन्तरिक फल्ट परीक्षण सम्भव बनाउँछन्।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Weste & Harris — CMOS VLSI Design (Elmore, Logical Effort, DFT)',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-376',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Classical Machine Learning Foundations',
    subject: 'Information Security & Modern Computing',
    topicId: 'AI-ML',
    topic: 'SVMs, Clustering Initialization/Density & Matrix Factorization',
    subtopicId: 'AI-ML-06',
    subtopic: 'Mercer Kernel Trick, K-Means++ Seeding, DBSCAN Density & SVD-Based PCA',
    question:
      'Regarding core classical Machine Learning techniques—**SVM Kernel Trick**, **K-Means++**, **DBSCAN**, and **PCA via SVD**—which technical statements are **CORRECT**? *(Select all that apply)*',
    questionNe:
      'क्लासिकल मेसिन लर्निङका **SVM Kernel Trick**, **K-Means++**, **DBSCAN** र **SVD-आधारित PCA** सम्बन्धी कुन प्राविधिक कथनहरू **सही** छन्? *(मिल्ने सबै छान्नुहोस्)*',
    options: [
      {
        key: 'A',
        text: 'A positive-semidefinite Mercer kernel (such as RBF `K(x,z) = exp(−γ||x−z||²)`) computes inner products `⟨φ(x), φ(z)⟩` in a high/infinite-dimensional feature space WITHOUT explicitly materializing `φ(x)` coordinates',
        textNe: 'Mercer कंडीसन पूरा गर्ने कर्नेल (जस्तै RBF) ले उच्च–आयामिक `φ(x)` भेक्टर स्पष्ट रूपमा निर्माण नगरीकनै उक्त स्पेसको डट गुणनफल `⟨φ(x), φ(z)⟩` गणना गर्छ',
      },
      {
        key: 'B',
        text: 'K-Means++ improves Lloyd’s algorithm by sequentially sampling new initial centroids with probability proportional to `D(x)²` (squared distance to nearest existing center), achieving `O(log k)`-competitive approximation guarantees',
        textNe: 'K-Means++ ले अघिल्ला केन्द्रहरूसँगको दूरीको वर्ग `D(x)²` को समानुपातिक सम्भाव्यतामा प्रारम्भिक सेन्ट्रोइड छनोट गरी स्थानीय न्यूनतम फस्ने जोखिम घटाउँछ',
      },
      {
        key: 'C',
        text: 'DBSCAN groups points using `(ε, MinPts)` density-reachability, discovering arbitrary non-convex cluster shapes and tagging low-density outliers as noise WITHOUT needing `k` upfront; meanwhile computing PCA via SVD of centered matrix `X` avoids squaring the condition number in `XᵀX`',
        textNe: 'DBSCAN ले `(ε, MinPts)` घनत्व पहुँच प्रयोग गरी पहिले नै `k` नतोकी अनियमित आकारका क्लस्टर र Outlier पत्ता लगाउँछ; र केन्द्रीकृत `X` को SVD बाट PCA निकाल्दा `XᵀX` नबनाई संख्यात्मक शुद्धता सुरक्षित रहन्छ',
      },
      {
        key: 'D',
        text: 'K-Means always detects non-convex crescent clusters accurately without kernels, while PCA requires labeled class targets',
        textNe: 'K-Means ले सधैँ अर्धचन्द्राकार (Non-convex) क्लस्टर ठीक छुट्याउँछ र PCA लाई लेबल गरिएको टार्गेट अनिवार्य चाहिन्छ',
      },
    ],
    correct_options: ['A', 'B', 'C'],
    is_multi_select: true,
    explanation:
      'Statements A, B, and C accurately capture Mercer kernels, K-Means++ probabilistic seeding (Arthur & Vassilvitskii), DBSCAN’s density connectivity, and numerical superiority of SVD over explicit covariance eigendecomposition. Statement D is false: standard K-Means creates spherical Voronoi cells and PCA is strictly unsupervised.',
    explanationNe:
      'कथन A, B र C तीनै सही छन्। कथन D गलत छ किनकि K-Means ले गोलाकार Voronoi क्लस्टर मात्र बनाउँछ र PCA अनसुपरभाइज्ड (लेबलरहित) विधि हो।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Pattern Recognition & ML (Bishop / Hastie-Tibshirani)',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
];
