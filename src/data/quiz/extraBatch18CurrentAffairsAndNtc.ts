import type { QuizQuestion } from '../../types/assessment';

const COMP_TECH_PHASE2_PDF =
  'https://psc.gov.np/site_uploads/course/20231110070338654dd5cad73731.pdf';

export const EXTRA_BATCH18_CURRENT_AFFAIRS_QUESTIONS: QuizQuestion[] = [
  {
    id: 'PSC-CA-791',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-UN',
    topic: 'Global Environmental & Circular Economy Observances',
    subtopicId: 'CA-UN-51',
    subtopic: 'International Day of Zero Waste (March 30 — UNGA Resolution 77/161)',
    question:
      'Jointly facilitated by UNEP and UN-Habitat under UN General Assembly Resolution 77/161, on which annual date is the **International Day of Zero Waste** observed globally?',
    questionNe:
      'संयुक्त राष्ट्र महासभाको प्रस्ताव ७७/१६१ अन्तर्गत UNEP र UN-Habitat को संयुक्त समन्वयमा विश्वभर **अन्तर्राष्ट्रिय शून्य फोहोर दिवस (International Day of Zero Waste)** वार्षिक रूपमा कुन मितिमा मनाइन्छ?',
    options: [
      { key: 'A', text: 'February 18', textNe: 'फेब्रुअरी १८' },
      { key: 'B', text: 'March 30', textNe: 'मार्च ३०' },
      { key: 'C', text: 'August 12', textNe: 'अगस्ट १२' },
      { key: 'D', text: 'November 5', textNe: 'नोभेम्बर ५' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Observed annually on March 30 since 2023 under UNGA Resolution 77/161, the International Day of Zero Waste promotes sustainable consumption, circular production, and environmentally sound municipal waste management.',
    explanationNe:
      'संयुक्त राष्ट्र महासभाको प्रस्ताव ७७/१६१ बमोजिम सन् २०२३ देखि प्रत्येक वर्ष मार्च ३० मा दिगो उपभोग र चक्रीय अर्थतन्त्र प्रवर्द्धन गर्न अन्तर्राष्ट्रिय शून्य फोहोर दिवस मनाइन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'UN General Assembly Resolution 77/161 — UNEP / UN-Habitat',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-792',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-INTL',
    topic: 'Global Public Health Campaigns',
    subtopicId: 'CA-INTL-31',
    subtopic: 'World Malaria Day (April 25 — WHO Global Campaign)',
    question:
      'Instituted by World Health Assembly member states to mobilize vector-control and disease-elimination efforts, on which date is **World Malaria Day (विश्व औलो दिवस)** observed every year?',
    questionNe:
      'विश्व स्वास्थ्य सभाका सदस्य राष्ट्रहरूद्वारा औलो रोग नियन्त्रण र निवारण अभियानलाई सशक्त बनाउन प्रत्येक वर्ष **विश्व औलो दिवस (World Malaria Day)** कुन मितिमा मनाइन्छ?',
    options: [
      { key: 'A', text: 'January 30', textNe: 'जनवरी ३०' },
      { key: 'B', text: 'March 12', textNe: 'मार्च १२' },
      { key: 'C', text: 'April 25', textNe: 'अप्रिल २५' },
      { key: 'D', text: 'July 28', textNe: 'जुलाई २८' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'World Malaria Day is observed annually on April 25 (instituted by the 60th World Health Assembly in 2007), supporting WHO’s Global Technical Strategy and Nepal’s national malaria elimination target.',
    explanationNe:
      'विश्व स्वास्थ्य सङ्गठन (WHO) को ६०औँ विश्व स्वास्थ्य सभाको निर्णयअनुसार प्रत्येक वर्ष अप्रिल २५ मा विश्व औलो दिवस मनाइन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'World Health Organization (WHO) — Global Health Days',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-793',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Statistical Officer target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-UN',
    topic: 'Official Data & Evidence-Based Governance',
    subtopicId: 'CA-UN-52',
    subtopic: 'World Statistics Day (October 20 — Quinquennial UN Observance Since 2010)',
    question:
      'Designated by the UN Statistical Commission and observed every five years (2010, 2015, 2020, 2025) to celebrate trustworthy official data, on which date does **World Statistics Day** fall?',
    questionNe:
      'संयुक्त राष्ट्रसङ्घीय तथ्याङ्क आयोगद्वारा घोषित भई प्रत्येक पाँच वर्षको अन्तरालमा (२०१०, २०१५, २०२०, २०२५) मनाइने **विश्व तथ्याङ्क दिवस (World Statistics Day)** कुन मितिमा पर्दछ?',
    options: [
      { key: 'A', text: 'September 8', textNe: 'सेप्टेम्बर ८' },
      { key: 'B', text: 'October 20', textNe: 'अक्टोबर २०' },
      { key: 'C', text: 'November 19', textNe: 'नोभेम्बर १९' },
      { key: 'D', text: 'December 3', textNe: 'डिसेम्बर ३' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'World Statistics Day is celebrated every five years on October 20 (since October 20, 2010 under UNGA Resolution 64/267) to highlight the core values of service, professionalism, and integrity in official statistics.',
    explanationNe:
      'संयुक्त राष्ट्र महासभाको प्रस्ताव ६४/२६७ अनुसार सन् २०१० देखि प्रत्येक ५ वर्षमा अक्टोबर २० का दिन विश्व तथ्याङ्क दिवस मनाइन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'United Nations Statistics Division — World Statistics Day',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-794',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-UN',
    topic: 'Human Well-Being & UN Resolutions',
    subtopicId: 'CA-UN-53',
    subtopic: 'International Day of Happiness (March 20 — UNGA Resolution 66/281)',
    question:
      'Recognizing holistic well-being beyond GDP growth under UN General Assembly Resolution 66/281, on which date is the **International Day of Happiness** marked annually alongside publication of the World Happiness Report?',
    questionNe:
      'कुल गार्हस्थ्य उत्पादनभन्दा माथि उठेर मानव कल्याण र खुसीलाई प्राथमिकता दिन संयुक्त राष्ट्र महासभाको प्रस्ताव ६६/२८१ द्वारा घोषित **अन्तर्राष्ट्रिय खुसी दिवस (International Day of Happiness)** वार्षिक रूपमा कुन मितिमा मनाइन्छ?',
    options: [
      { key: 'A', text: 'February 20', textNe: 'फेब्रुअरी २०' },
      { key: 'B', text: 'March 20', textNe: 'मार्च २०' },
      { key: 'C', text: 'May 22', textNe: 'मे २२' },
      { key: 'D', text: 'August 9', textNe: 'अगस्ट ९' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Adopted by the UN General Assembly in July 2012 (Resolution 66/281), the International Day of Happiness has been celebrated every year on March 20 since 2013.',
    explanationNe:
      'सन् २०१२ मा संयुक्त राष्ट्र महासभाले पारित गरेको प्रस्ताव ६६/२८१ अनुसार सन् २०१३ देखि प्रत्येक वर्ष मार्च २० मा अन्तर्राष्ट्रिय खुसी दिवस मनाइन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'United Nations — International Day of Happiness',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-795',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-UN',
    topic: 'Human Rights & Anti-Apartheid Legacy',
    subtopicId: 'CA-UN-54',
    subtopic: 'Nelson Mandela International Day (July 18)',
    question:
      'Honoring the South African anti-apartheid icon’s lifelong commitment to human dignity and reconciliation, on which date is **Nelson Mandela International Day** observed each year by the United Nations?',
    questionNe:
      'दक्षिण अफ्रिकी रङ्गभेद विरोधी नेता नेल्सन मण्डेलाको मानव मर्यादा र मेलमिलापप्रतिको योगदानको सम्मानमा संयुक्त राष्ट्रसङ्घले प्रत्येक वर्ष **नेल्सन मण्डेला अन्तर्राष्ट्रिय दिवस** कुन मितिमा मनाउँछ?',
    options: [
      { key: 'A', text: 'June 16', textNe: 'जुन १६' },
      { key: 'B', text: 'July 18', textNe: 'जुलाई १८' },
      { key: 'C', text: 'September 10', textNe: 'सेप्टेम्बर १०' },
      { key: 'D', text: 'November 14', textNe: 'नोभेम्बर १४' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Designated by UNGA Resolution 64/13 in November 2009, Nelson Mandela International Day is observed annually on July 18 (his birthday), encouraging citizens worldwide to devote 67 minutes to community service.',
    explanationNe:
      'नेल्सन मण्डेलाको जन्मदिनको अवसर पारेर संयुक्त राष्ट्र महासभाको प्रस्ताव ६४/१३ अनुसार प्रत्येक वर्ष जुलाई १८ मा नेल्सन मण्डेला अन्तर्राष्ट्रिय दिवस मनाइन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'United Nations — Nelson Mandela International Day',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-796',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Urban Planning target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-UN',
    topic: 'Sustainable Urbanization & SDG-11',
    subtopicId: 'CA-UN-55',
    subtopic: 'World Cities Day (October 31 — UN-Habitat)',
    question:
      'Concluding "Urban October" under UN-Habitat with the enduring general theme **"Better City, Better Life"**, on which date is **World Cities Day** observed annually?',
    questionNe:
      'UN-Habitat द्वारा **"Better City, Better Life"** भन्ने मूल नारासहित "Urban October" को समापनका रूपमा प्रत्येक वर्ष **विश्व सहर दिवस (World Cities Day)** कुन मितिमा मनाइन्छ?',
    options: [
      { key: 'A', text: 'October 2', textNe: 'अक्टोबर २' },
      { key: 'B', text: 'October 14', textNe: 'अक्टोबर १४' },
      { key: 'C', text: 'October 31', textNe: 'अक्टोबर ३१' },
      { key: 'D', text: 'December 11', textNe: 'डिसेम्बर ११' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Established by UNGA Resolution 68/239, World Cities Day has been celebrated every October 31 since 2014 to advance sustainable urban governance and SDG-11.',
    explanationNe:
      'संयुक्त राष्ट्र महासभाको प्रस्ताव ६८/२३९ बमोजिम सन् २०१४ देखि प्रत्येक वर्ष अक्टोबर ३१ मा दिगो सहरी विकास (SDG-11) प्रवर्द्धन गर्न विश्व सहर दिवस मनाइन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'UN-Habitat — World Cities Day',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-797',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-INTL',
    topic: 'Public Broadcasting & Mass Media History',
    subtopicId: 'CA-INTL-32',
    subtopic: 'World Radio Day (February 13 — UNESCO / 1946 UN Radio Launch)',
    question:
      'Proclaimed by UNESCO in 2011 and adopted by the UN General Assembly in 2012 to commemorate the 1946 establishment of United Nations Radio, on which date is **World Radio Day** celebrated?',
    questionNe:
      'सन् १९४६ मा संयुक्त राष्ट्रसङ्घीय रेडियो स्थापना भएको दिनको सम्झनामा UNESCO द्वारा सन् २०११ मा घोषित **विश्व रेडियो दिवस (World Radio Day)** प्रत्येक वर्ष कुन मितिमा मनाइन्छ?',
    options: [
      { key: 'A', text: 'January 26', textNe: 'जनवरी २६' },
      { key: 'B', text: 'February 13', textNe: 'फेब्रुअरी १३' },
      { key: 'C', text: 'April 7', textNe: 'अप्रिल ७' },
      { key: 'D', text: 'November 16', textNe: 'नोभेम्बर १६' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'World Radio Day falls on February 13 every year, marking the anniversary of United Nations Radio’s creation on February 13, 1946.',
    explanationNe:
      'सन् १९४६ फेब्रुअरी १३ मा संयुक्त राष्ट्र रेडियो स्थापना भएको दिनको स्मरणमा प्रत्येक वर्ष फेब्रुअरी १३ मा विश्व रेडियो दिवस मनाइन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'UNESCO — World Radio Day Observance',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-798',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Food & Consumer Affairs target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-UN',
    topic: 'Global Food Quality & Public Health Standards',
    subtopicId: 'CA-UN-56',
    subtopic: 'World Food Safety Day (June 7 — Jointly Facilitated by FAO & WHO)',
    question:
      'Co-facilitated by FAO and WHO under a 2018 UN General Assembly resolution to prevent foodborne illness from farm to table, on which date is **World Food Safety Day** observed?',
    questionNe:
      'खेतदेखि थालीसम्म सुरक्षित खाद्य शृङ्खला सुनिश्चित गर्न FAO र WHO को सह–समन्वयमा प्रत्येक वर्ष **विश्व खाद्य स्वच्छता दिवस (World Food Safety Day)** कुन मितिमा मनाइन्छ?',
    options: [
      { key: 'A', text: 'March 15', textNe: 'मार्च १५' },
      { key: 'B', text: 'May 20', textNe: 'मे २०' },
      { key: 'C', text: 'June 7', textNe: 'जुन ७' },
      { key: 'D', text: 'October 16', textNe: 'अक्टोबर १६' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'World Food Safety Day has been observed every June 7 since 2019 (whereas World Food Day falls on October 16, marking FAO’s 1945 founding).',
    explanationNe:
      'संयुक्त राष्ट्र महासभाको २०१८ को निर्णयअनुसार सन् २०१९ देखि प्रत्येक वर्ष जुन ७ मा विश्व खाद्य स्वच्छता दिवस (World Food Safety Day) मनाइन्छ (विश्व खाद्य दिवस अक्टोबर १६ मा पर्दछ)।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'FAO & WHO — World Food Safety Day',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-799',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Environment & Forestry target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-ENV',
    topic: 'Land Degradation Neutrality & UNCCD',
    subtopicId: 'CA-ENV-21',
    subtopic: 'World Day to Combat Desertification and Drought (June 17)',
    question:
      'Commemorating the adoption of the UN Convention to Combat Desertification (UNCCD) in Paris in 1994, on which date is **Desertification and Drought Day** marked globally?',
    questionNe:
      'सन् १९९४ मा पेरिसमा मरुभूमीकरण विरुद्धको संयुक्त राष्ट्रसङ्घीय महासन्धि (UNCCD) पारित भएको दिनको सम्झनामा **विश्व मरुभूमीकरण तथा खडेरी विरुद्धको दिवस** कुन मितिमा मनाइन्छ?',
    options: [
      { key: 'A', text: 'April 22', textNe: 'अप्रिल २२' },
      { key: 'B', text: 'June 17', textNe: 'जुन १७' },
      { key: 'C', text: 'September 16', textNe: 'सेप्टेम्बर १६' },
      { key: 'D', text: 'December 5', textNe: 'डिसेम्बर ५' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Desertification and Drought Day has been observed annually on June 17 since 1995 (marking the June 17, 1994 adoption of UNCCD) to promote land restoration and drought resilience.',
    explanationNe:
      'सन् १९९४ जुन १७ मा UNCCD महासन्धि पारित भएको अवसर पारेर सन् १९९५ देखि प्रत्येक वर्ष जुन १७ मा विश्व मरुभूमीकरण तथा खडेरी विरुद्धको दिवस मनाइन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'UNCCD — Desertification and Drought Day',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-800',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Foreign Employment & Labor target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-UN',
    topic: 'Migration Governance & Remittance Labor Rights',
    subtopicId: 'CA-UN-57',
    subtopic: 'International Migrants Day (December 18 — 1990 UN Convention)',
    question:
      'Commemorating the 1990 adoption of the International Convention on the Protection of the Rights of All Migrant Workers and Members of Their Families, on which date is **International Migrants Day** observed?',
    questionNe:
      'सन् १९९० मा आप्रवासी कामदार र तिनका परिवारको अधिकार संरक्षणसम्बन्धी अन्तर्राष्ट्रिय महासन्धि पारित भएको दिनको सम्झनामा **अन्तर्राष्ट्रिय आप्रवासी दिवस (International Migrants Day)** कहिले मनाइन्छ?',
    options: [
      { key: 'A', text: 'May 1', textNe: 'मे १' },
      { key: 'B', text: 'June 20', textNe: 'जुन २०' },
      { key: 'C', text: 'October 15', textNe: 'अक्टोबर १५' },
      { key: 'D', text: 'December 18', textNe: 'डिसेम्बर १८' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Proclaimed by the UN General Assembly in December 2000 (Resolution 55/93), International Migrants Day is observed annually on December 18 — especially significant for remittance-receiving countries like Nepal.',
    explanationNe:
      'संयुक्त राष्ट्र महासभाको प्रस्ताव ५५/९३ अनुसार सन् २००० देखि प्रत्येक वर्ष डिसेम्बर १८ मा अन्तर्राष्ट्रिय आप्रवासी दिवस मनाइन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'IOM / United Nations — International Migrants Day',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-801',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-UN',
    topic: 'STEM Inclusion & Gender Equality',
    subtopicId: 'CA-UN-58',
    subtopic: 'International Day of Women and Girls in Science (February 11 — UNESCO & UN-Women)',
    question:
      'Implemented jointly by UNESCO and UN-Women to promote equitable participation in STEM research and leadership, on which date is the **International Day of Women and Girls in Science** observed?',
    questionNe:
      'विज्ञान, प्रविधि, इन्जिनियरिङ र गणित (STEM) क्षेत्रमा महिला र बालिकाको समान सहभागिता प्रवर्द्धन गर्न UNESCO र UN-Women द्वारा **विज्ञानमा महिला तथा बालिकाको अन्तर्राष्ट्रिय दिवस** वार्षिक रूपमा कुन मितिमा मनाइन्छ?',
    options: [
      { key: 'A', text: 'February 11', textNe: 'फेब्रुअरी ११' },
      { key: 'B', text: 'March 8', textNe: 'मार्च ८' },
      { key: 'C', text: 'May 17', textNe: 'मे १७' },
      { key: 'D', text: 'November 10', textNe: 'नोभेम्बर १०' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Established by UNGA Resolution 70/212 in December 2015, the International Day of Women and Girls in Science is observed every year on February 11.',
    explanationNe:
      'संयुक्त राष्ट्र महासभाको प्रस्ताव ७०/२१२ बमोजिम सन् २०१६ देखि प्रत्येक वर्ष फेब्रुअरी ११ मा विज्ञानमा महिला तथा बालिकाको अन्तर्राष्ट्रिय दिवस मनाइन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'UNESCO & UN-Women — STEM Inclusion Observance',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-802',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-UN',
    topic: 'Global Health & Cultural Diplomacy',
    subtopicId: 'CA-UN-59',
    subtopic: 'International Day of Yoga (June 21 — Summer Solstice)',
    question:
      'Proclaimed by UN General Assembly Resolution 69/131 in 2014 on the Northern Hemisphere’s longest day (Summer Solstice), on which date is the **International Day of Yoga** celebrated globally?',
    questionNe:
      'उत्तरी गोलार्द्धको सबैभन्दा लामो दिन (गृष्म संक्रान्ति) को अवसर पारेर संयुक्त राष्ट्र महासभाको प्रस्ताव ६९/१३१ द्वारा घोषित **अन्तर्राष्ट्रिय योग दिवस (International Day of Yoga)** कहिले मनाइन्छ?',
    options: [
      { key: 'A', text: 'January 15', textNe: 'जनवरी १५' },
      { key: 'B', text: 'April 7', textNe: 'अप्रिल ७' },
      { key: 'C', text: 'June 21', textNe: 'जुन २१' },
      { key: 'D', text: 'September 21', textNe: 'सेप्टेम्बर २१' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Adopted with record co-sponsorship under UNGA Resolution 69/131 on December 11, 2014, the International Day of Yoga has been observed worldwide on June 21 every year since 2015.',
    explanationNe:
      'सन् २०१४ मा संयुक्त राष्ट्र महासभाले प्रस्ताव ६९/१३१ पारित गरेपछि सन् २०१५ देखि प्रत्येक वर्ष जुन २१ मा विश्वभर अन्तर्राष्ट्रिय योग दिवस मनाइन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'United Nations — International Day of Yoga',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-803',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-INTL',
    topic: 'Non-Communicable Disease Awareness',
    subtopicId: 'CA-INTL-33',
    subtopic: 'World Cancer Day (February 4 — UICC Paris Charter)',
    question:
      'Led by the Union for International Cancer Control (UICC) to commemorate the 2000 World Summit Against Cancer Paris Charter, on which annual date is **World Cancer Day** observed?',
    questionNe:
      'सन् २००० को पेरिस बडापत्रको सम्झनामा अन्तर्राष्ट्रिय क्यान्सर नियन्त्रण सङ्घ (UICC) को अगुवाइमा **विश्व क्यान्सर दिवस (World Cancer Day)** प्रत्येक वर्ष कुन मितिमा मनाइन्छ?',
    options: [
      { key: 'A', text: 'February 4', textNe: 'फेब्रुअरी ४' },
      { key: 'B', text: 'March 24', textNe: 'मार्च २४' },
      { key: 'C', text: 'May 31', textNe: 'मे ३१' },
      { key: 'D', text: 'December 1', textNe: 'डिसेम्बर १' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'World Cancer Day is observed every February 4 (since the Charter of Paris signed on February 4, 2000) to expand early screening, HPV/HBV vaccination, and equitable oncology care.',
    explanationNe:
      'सन् २००० फेब्रुअरी ४ मा पेरिस बडापत्रमा हस्ताक्षर भएको दिनको सम्झनामा प्रत्येक वर्ष फेब्रुअरी ४ मा विश्व क्यान्सर दिवस मनाइन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Union for International Cancer Control (UICC)',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-804',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-INTL',
    topic: 'Cardiovascular Health Observance',
    subtopicId: 'CA-INTL-34',
    subtopic: 'World Heart Day (September 29 — World Heart Federation)',
    question:
      'Campaigning globally against cardiovascular disease — the leading non-communicable cause of mortality — on which fixed date is **World Heart Day** marked each year by the World Heart Federation?',
    questionNe:
      'विश्वभरि मुटुरोग तथा रक्तनलीजन्य समस्याविरुद्ध जनचेतना फैलाउन वर्ल्ड हार्ट फेडेरेसनद्वारा प्रत्येक वर्ष **विश्व मुटु दिवस (World Heart Day)** कुन निश्चित मितिमा मनाइन्छ?',
    options: [
      { key: 'A', text: 'April 17', textNe: 'अप्रिल १७' },
      { key: 'B', text: 'August 19', textNe: 'अगस्ट १९' },
      { key: 'C', text: 'September 29', textNe: 'सेप्टेम्बर २९' },
      { key: 'D', text: 'November 14', textNe: 'नोभेम्बर १४' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Since 2012, the World Heart Federation has designated September 29 every year as World Heart Day (originally celebrated on the last Sunday of September from 2000 to 2011).',
    explanationNe:
      'सन् २०१२ देखि वर्ल्ड हार्ट फेडेरेसनले प्रत्येक वर्ष सेप्टेम्बर २९ लाई स्थायी रूपमा विश्व मुटु दिवसका रूपमा मनाउँदै आएको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'World Heart Federation — Global Advocacy Calendar',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-805',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / TVET & Youth Affairs target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-UN',
    topic: 'TVET & Demographic Dividend Observances',
    subtopicId: 'CA-UN-60',
    subtopic: 'World Youth Skills Day (July 15 — UNGA Resolution 69/145)',
    question:
      'Declared by the UN General Assembly in 2014 to spotlight vocational training, entrepreneurship, and decent work for young people, on which date is **World Youth Skills Day** celebrated?',
    questionNe:
      'युवाहरूको प्राविधिक तथा व्यावसायिक सीप विकास, उद्यमशीलता र मर्यादित रोजगारी प्रवर्द्धन गर्न संयुक्त राष्ट्र महासभाले सन् २०१४ मा घोषणा गरेको **विश्व युवा सीप दिवस (World Youth Skills Day)** कहिले मनाइन्छ?',
    options: [
      { key: 'A', text: 'May 15', textNe: 'मे १५' },
      { key: 'B', text: 'July 15', textNe: 'जुलाई १५' },
      { key: 'C', text: 'August 12', textNe: 'अगस्ट १२' },
      { key: 'D', text: 'November 20', textNe: 'नोभेम्बर २०' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'World Youth Skills Day has been observed every July 15 since 2015 under UNGA Resolution 69/145 (note: August 12 is International Youth Day).',
    explanationNe:
      'संयुक्त राष्ट्र महासभाको प्रस्ताव ६९/१४५ बमोजिम सन् २०१५ देखि प्रत्येक वर्ष जुलाई १५ मा विश्व युवा सीप दिवस मनाइन्छ (अन्तर्राष्ट्रिय युवा दिवस अगस्ट १२ मा पर्दछ)।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'UNESCO-UNEVOC / United Nations — World Youth Skills Day',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-806',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Foreign Service target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-UN',
    topic: 'Founding of the United Nations Organization',
    subtopicId: 'CA-UN-61',
    subtopic: 'United Nations Day (October 24 — UN Charter Entry Into Force in 1945)',
    question:
      'Marking the anniversary of the entry into force of the **UN Charter in 1945** after ratification by a majority of signatories including the five permanent Security Council members, on which date is **United Nations Day** celebrated worldwide?',
    questionNe:
      'सन् १९४५ मा सुरक्षा परिषद्का पाँच स्थायी सदस्यसहित बहुमत हस्ताक्षरकर्ता राष्ट्रबाट अनुमोदन भई **संयुक्त राष्ट्रसङ्घको बडापत्र (UN Charter)** लागू भएको ऐतिहासिक दिनको सम्झनामा विश्वभर **संयुक्त राष्ट्रसङ्घ दिवस** कहिले मनाइन्छ?',
    options: [
      { key: 'A', text: 'June 26', textNe: 'जुन २६' },
      { key: 'B', text: 'September 18', textNe: 'सेप्टेम्बर १८' },
      { key: 'C', text: 'October 24', textNe: 'अक्टोबर २४' },
      { key: 'D', text: 'December 14', textNe: 'डिसेम्बर १४' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'The UN Charter was signed in San Francisco on June 26, 1945 and entered into force on October 24, 1945, making October 24 United Nations Day (celebrated since 1948; Nepal joined the UN on December 14, 1955).',
    explanationNe:
      'सन् १९४५ जुन २६ मा हस्ताक्षरित संयुक्त राष्ट्रसङ्घको बडापत्र १९४५ अक्टोबर २४ बाट औपचारिक रूपमा लागू भएकाले अक्टोबर २४ लाई संयुक्त राष्ट्रसङ्घ दिवसका रूपमा मनाइन्छ (नेपाल सन् १९५५ डिसेम्बर १४ मा सदस्य बनेको हो)।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'United Nations Charter & UN Day History',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-807',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Infrastructure & Irrigation target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-INF',
    topic: 'National Pride Inter-Basin Irrigation & Hydropower Projects',
    subtopicId: 'CA-INF-09',
    subtopic: 'Sunkoshi–Marin Diversion Multipurpose Project (SMDMP — 13.3 km Tunnel)',
    question:
      'Which National Pride Project diverts water from the **Sunkoshi River** via a **13.3 km** TBM-bored tunnel at the Sindhuli–Ramechhap border into the **Marin Khola** (Bagmati basin) to irrigate ~122,000 hectares of Madhesh Province Terai and generate **31.07 MW** of hydroelectricity?',
    questionNe:
      'सिन्धुली–रामेछाप सिमाना नजिक **सुनकोशी नदी** को पानी **१३.३ कि.मि.** सुरुङमार्फत मरिण खोला (बागमती जलाधार) मा खसालेर मधेश प्रदेशको करिब १,२२,००० हेक्टर जमिनमा सिँचाइ र **३१.०७ मेगावाट** विद्युत् उत्पादन गर्ने राष्ट्रिय गौरवको आयोजना कुन हो?',
    options: [
      { key: 'A', text: 'Sikta Irrigation Project', textNe: 'सिक्टा सिँचाइ आयोजना' },
      { key: 'B', text: 'Rani Jamara Kulariya Project', textNe: 'रानी जमरा कुलरिया सिँचाइ आयोजना' },
      { key: 'C', text: 'Sunkoshi–Marin Diversion Multipurpose Project', textNe: 'सुनकोशी–मरिण डाइभर्सन बहुउद्देश्यीय आयोजना' },
      { key: 'D', text: 'Mahakali Irrigation Project Phase III', textNe: 'महाकाली सिँचाइ आयोजना तेस्रो चरण' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'The Sunkoshi–Marin Diversion Multipurpose Project (whose 13.3 km TBM tunnel achieved breakthrough in Baisakh 2081 BS) augments the Bagmati Irrigation System to provide year-round irrigation to 122,000 ha across Rautahat, Sarlahi, Mahottari, Dhanusha, and Bara alongside 31.07 MW power.',
    explanationNe:
      'सुनकोशी–मरिण डाइभर्सन बहुउद्देश्यीय आयोजनाको १३.३ कि.मि. सुरुङ वि.सं. २०८१ वैशाखमा ब्रेकथ्रु भएको थियो, जसले रौतहट, सर्लाही, महोत्तरी, धनुषा र बाराको १,२२,००० हेक्टर जमिनमा सिँचाइ र ३१.०७ मेगावाट विद्युत् उत्पादन लक्ष्य राखेको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'National Planning Commission — National Pride Projects Review',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-808',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Infrastructure & Irrigation target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-INF',
    topic: 'Inter-Basin Transfer Milestone — First TBM Tunnel in Nepal',
    subtopicId: 'CA-INF-10',
    subtopic: 'Bheri–Babai Diversion Multipurpose Project (BBDMP — 12.2 km Tunnel & 46.8 MW)',
    question:
      'Which National Pride Project pioneered the use of a **Tunnel Boring Machine (TBM)** in Nepal via a **12.2 km** headrace tunnel in Surkhet to transfer water from the **Bheri River** into the **Babai River** for irrigating ~51,000 ha in Banke and Bardiya plus **46.8 MW** power generation?',
    questionNe:
      'नेपालमै पहिलो पटक **टनेल बोरिङ मेसिन (TBM)** प्रयोग गरी सुर्खेतमा **१२.२ कि.मि.** सुरुङमार्फत **भेरी नदी** को पानी बबई नदीमा खसाली बाँके–बर्दियाको करिब ५१,००० हेक्टर सिँचाइ र **४६.८ मेगावाट** विद्युत् उत्पादन गर्ने राष्ट्रिय गौरवको आयोजना कुन हो?',
    options: [
      { key: 'A', text: 'Babai Irrigation Project', textNe: 'बबई सिँचाइ आयोजना' },
      { key: 'B', text: 'Bheri–Babai Diversion Multipurpose Project', textNe: 'भेरी–बबई डाइभर्सन बहुउद्देश्यीय आयोजना' },
      { key: 'C', text: 'Kaligandaki–Tinau Diversion', textNe: 'कालीगण्डकी–तिनाउ डाइभर्सन' },
      { key: 'D', text: 'Kankai Multipurpose Project', textNe: 'कन्काई बहुउद्देश्यीय आयोजना' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Bheri–Babai Diversion Multipurpose Project (BBDMP) achieved a historic engineering milestone when its 12.2 km tunnel became the first TBM-excavated tunnel in Nepal (breakthrough Chaitra 2076 / April 2019), supporting 51,000 ha irrigation and a 46.8 MW powerhouse.',
    explanationNe:
      'भेरी–बबई डाइभर्सन बहुउद्देश्यीय आयोजना नेपालमा पहिलो पटक TBM प्रविधिबाट १२.२ कि.मि. सुरुङ निर्माण सम्पन्न भएको ऐतिहासिक आयोजना हो, जसले बाँके र बर्दियामा सिँचाइ तथा ४६.८ मेगावाट विद्युत् उत्पादन गर्दछ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Department of Water Resources and Irrigation / NPC Pride Projects',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-809',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Energy & Infrastructure target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-INF',
    topic: 'Major Peaking Run-of-River Hydropower Projects',
    subtopicId: 'CA-INF-11',
    subtopic: 'Arun III Hydroelectric Project (900 MW, Sankhuwasabha District)',
    question:
      'In which district and province of Nepal is the **900 MW Arun III Hydroelectric Project** — developed under a Project Development Agreement (PDA) on the Arun River — located?',
    questionNe:
      'परियोजना विकास सम्झौता (PDA) अन्तर्गत अरुण नदीमा निर्माणाधीन **९०० मेगावाट** क्षमताको **अरुण तेस्रो जलविद्युत् आयोजना** नेपालको कुन जिल्ला र प्रदेशमा अवस्थित छ?',
    options: [
      { key: 'A', text: 'Taplejung District, Koshi Province', textNe: 'ताप्लेजुङ जिल्ला, कोशी प्रदेश' },
      { key: 'B', text: 'Sankhuwasabha District, Koshi Province', textNe: 'सङ्खुवासभा जिल्ला, कोशी प्रदेश' },
      { key: 'C', text: 'Dolakha District, Bagmati Province', textNe: 'दोलखा जिल्ला, बागमती प्रदेश' },
      { key: 'D', text: 'Achham District, Sudurpashchim Province', textNe: 'अछाम जिल्ला, सुदूरपश्चिम प्रदेश' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'The 900 MW Arun III peaking run-of-river project (developed by SJVN Arun-3 Power Development Company with 21.9% free energy royalty/share to Nepal under the PDA) is located in Sankhuwasabha District of Koshi Province.',
    explanationNe:
      '९०० मेगावाट क्षमताको अरुण तेस्रो जलविद्युत् आयोजना कोशी प्रदेशको सङ्खुवासभा जिल्लामा अवस्थित छ (जसमा PDA बमोजिम नेपालले २१.९% निःशुल्क विद्युत् प्राप्त गर्ने व्यवस्था छ)।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Investment Board Nepal (IBN) — Energy Portfolio',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-810',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-UN',
    topic: 'Global Observance Dates Accuracy Check',
    subtopicId: 'CA-UN-62',
    subtopic: 'International Day of Cooperatives, World Chess Day & World Autism Awareness Day (Multi-Select)',
    question:
      'Which of the following international observances are accurately paired with their officially designated dates? (Select all correct options)',
    questionNe:
      'तल दिइएका अन्तर्राष्ट्रिय दिवस र तिनका आधिकारिक मितिहरूको सही जोडी कुन–कुन हुन्? (सही सबै विकल्प छान्नुहोस्)',
    options: [
      {
        key: 'A',
        text: 'International Day of Cooperatives — First Saturday of July annually (UNGA / ICA)',
        textNe: 'अन्तर्राष्ट्रिय सहकारी दिवस — प्रत्येक वर्ष जुलाई महिनाको पहिलो शनिबार',
      },
      {
        key: 'B',
        text: 'World Chess Day — July 20 (commemorating FIDE’s founding in Paris in 1924)',
        textNe: 'विश्व चेस (बुद्धिचाल) दिवस — जुलाई २० (सन् १९२४ मा पेरिसमा FIDE स्थापनाको स्मरणमा)',
      },
      {
        key: 'C',
        text: 'World Autism Awareness Day — April 2 (UNGA Resolution 62/139)',
        textNe: 'विश्व अटिज्म सचेतना दिवस — अप्रिल २ (संयुक्त राष्ट्र महासभा प्रस्ताव ६२/१३९)',
      },
      {
        key: 'D',
        text: 'International Civil Aviation Day — Fixed annually on May 1',
        textNe: 'अन्तर्राष्ट्रिय नागरिक उड्डयन दिवस — प्रत्येक वर्ष मे १ मा',
      },
    ],
    correct_options: ['A', 'B', 'C'],
    is_multi_select: true,
    explanation:
      'The International Day of Cooperatives is observed on the first Saturday of July (A), World Chess Day is July 20 honoring FIDE’s 1924 founding (B), and World Autism Awareness Day is April 2 (C). International Civil Aviation Day is observed on December 7 (1944 Chicago Convention), not May 1 (D is false).',
    explanationNe:
      'अन्तर्राष्ट्रिय सहकारी दिवस जुलाईको पहिलो शनिबार (A), विश्व चेस दिवस जुलाई २० (B) र विश्व अटिज्म सचेतना दिवस अप्रिल २ (C) सही छन्। अन्तर्राष्ट्रिय नागरिक उड्डयन दिवस मे १ नभई डिसेम्बर ७ मा मनाइन्छ (D गलत)।',
    difficulty: 'Hard',
    marks: 2,
    sourceTitle: 'United Nations Observances & FIDE / ICAO Official Calendars',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
];

export const EXTRA_BATCH18_NTC_QUESTIONS: QuizQuestion[] = [
  {
    id: 'NTC-L7-306',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering',
    topicId: 'NTC-NET',
    topic: 'IPv6 Packet Processing & Extension Headers',
    subtopicId: 'NTC-NET-29',
    subtopic: 'RFC 8200 IPv6 Extension Header Ordering & Intermediate Router Inspection',
    question:
      'Under **RFC 8200 (IPv6 Specification)**, how do intermediate transit routers process IPv6 Extension Headers, and which extension header is strictly mandated to appear **immediately after** the fixed 40-byte IPv6 base header whenever present?',
    questionNe:
      '**RFC 8200 (IPv6 Specification)** अन्तर्गत मध्यवर्ती ट्रान्जिट राउटरहरूले IPv6 एक्स्टेन्सन हेडर कसरी प्रशोधन गर्दछन् र उपस्थित भएमा ४०-बाइट आधार हेडरको **तुरुन्त पछाडि** अनिवार्य रूपमा कुन हेडर आउनुपर्छ?',
    options: [
      {
        key: 'A',
        text: 'Intermediate routers inspect Fragment and ESP headers at every hop; Destination Options must always come first',
        textNe: 'मध्यवर्ती राउटरले प्रत्येक हपमा Fragment र ESP हेडर जाँच गर्छ; Destination Options सधैँ पहिलो हुन्छ',
      },
      {
        key: 'B',
        text: 'Transit routers do NOT examine or parse full extension header chains except the Hop-by-Hop Options header (which must immediately follow the 40-byte base header when used) and Routing headers addressed to them',
        textNe: 'ट्रान्जिट राउटरहरूले प्रयोग भएको खण्डमा ४०-बाइट आधार हेडरको ठीक पछाडि आउनुपर्ने Hop-by-Hop Options हेडर (र आफूमा लक्षित Routing हेडर) बाहेक अन्य एक्स्टेन्सन हेडर प्रशोधन गर्दैनन्',
      },
      {
        key: 'C',
        text: 'IPv6 routers dynamically fragment packets in transit using the Fragment header like IPv4',
        textNe: 'IPv6 राउटरहरूले IPv4 जस्तै मार्गमा Fragment हेडर प्रयोग गरी प्याकेट खण्डीकरण गर्दछन्',
      },
      {
        key: 'D',
        text: 'Extension headers may be inserted in arbitrary shuffled order before Next Header chaining',
        textNe: 'एक्स्टेन्सन हेडरहरू Next Header चेनिङ अघि जुनसुकै अनियमित क्रममा राख्न सकिन्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Unlike IPv4’s variable-length options checked at every hop, RFC 8200 requires intermediate routers to inspect only the Hop-by-Hop Options header (Next Header = 0, placed immediately after the 40-byte base header) while skipping Routing/Fragment/ESP/Destination Options until the destination (or named hop).',
    explanationNe:
      'IPv4 भन्दा फरक, RFC 8200 अनुसार मध्यवर्ती राउटरले ४०-बाइट आधार हेडरको ठीक पछाडि आउने Hop-by-Hop Options हेडर (र लक्षित Routing हेडर) मात्र हेर्दछ, अन्य हेडर गन्तव्य नोडले मात्र प्रशोधन गर्दछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'NTC Level 7 Computer Engineering Syllabus — IPv6 & RFC 8200',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-307',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering',
    topicId: 'NTC-NET',
    topic: 'IPv6 Address Autoconfiguration Privacy',
    subtopicId: 'NTC-NET-30',
    subtopic: 'SLAAC Privacy Extensions (RFC 8981) vs Static EUI-64 Tracking',
    question:
      'Why do modern OS network stacks enable **IPv6 SLAAC Privacy Extensions (RFC 8981)** alongside stable opaque interface identifiers (RFC 7217) instead of relying solely on IEEE EUI-64 derived Interface IDs?',
    questionNe:
      'आधुनिक अपरेटिङ सिस्टम नेटवर्क स्ट्याकहरूले IEEE EUI-64 मात्र प्रयोग नगरी **IPv6 SLAAC गोपनीयता विस्तार (RFC 8981)** किन सक्रिय गर्दछन्?',
    options: [
      {
        key: 'A',
        text: 'Because EUI-64 embeds a constant device MAC address across every visited prefix, enabling passive cross-network tracking; RFC 8981 periodically generates randomized temporary addresses for outbound client connections',
        textNe: 'EUI-64 ले प्रत्येक नेटवर्क प्रिफिक्समा स्थायी MAC ठेगाना खुला राखी डिभाइस ट्र्याक गर्न सजिलो बनाउने भएकाले RFC 8981 ले बाह्य जडानका लागि समय–समयमा परिवर्तन हुने अनियमित अस्थायी ठेगाना सिर्जना गर्दछ',
      },
      {
        key: 'B',
        text: 'To compress 128-bit IPv6 addresses down to 32 bits for legacy NAT44',
        textNe: '१२८-बिट IPv6 ठेगानालाई ३२-बिट NAT44 मा सङ्कुचन गर्न',
      },
      {
        key: 'C',
        text: 'To replace Neighbor Discovery Protocol (NDP) with IPv4 ARP broadcasts',
        textNe: 'Neighbor Discovery Protocol (NDP) लाई IPv4 ARP ब्रोडकास्टले विस्थापित गर्न',
      },
      {
        key: 'D',
        text: 'To disable duplicate address detection (DAD) on Ethernet LANs',
        textNe: 'इथरनेट LAN मा Duplicate Address Detection (DAD) बन्द गर्न',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Embedding a hardware MAC via Modified EUI-64 exposes a globally unique, static 64-bit host fingerprint across Wi-Fi/cellular roaming. RFC 8981 mitigates tracking by rotating randomized temporary SLAAC addresses for outbound connections while keeping stable RFC 7217 addresses for inbound services.',
    explanationNe:
      'EUI-64 मा MAC ठेगाना स्थायी रहँदा रोमिङ गर्दा डिभाइस सजिलै ट्र्याक हुन्छ। RFC 8981 ले आउटबाउन्ड ट्राफिकका लागि आवधिक रूपमा बदलिने अनियमित अस्थायी IPv6 ठेगाना बनाएर गोपनीयता सुरक्षित गर्दछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'NTC Level 7 Computer Engineering Syllabus — IPv6 Security & Privacy',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-308',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering',
    topicId: 'NTC-NET',
    topic: 'IPv6 Host Configuration Control',
    subtopicId: 'NTC-NET-31',
    subtopic: 'Stateful vs Stateless DHCPv6 Driven by ICMPv6 RA M and O Flags',
    question:
      'When an IPv6 router transmits an ICMPv6 Router Advertisement (RA) carrying **`M = 0` (Managed Address Configuration)** and **`O = 1` (Other Configuration)** alongside an Autonomous (`A = 1`) prefix, how does an RFC-compliant client obtain its IPv6 address and DNS resolver settings?',
    questionNe:
      'कुनै IPv6 राउटरले Autonomous (`A = 1`) प्रिफिक्ससहित **`M = 0`** र **`O = 1`** फ्ल्याग भएको ICMPv6 Router Advertisement (RA) पठाउँदा क्लाइन्टले आफ्नो IPv6 ठेगाना र DNS सेटिङ कसरी प्राप्त गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'Client uses Stateful DHCPv6 for both its global IPv6 address and DNS options',
        textNe: 'क्लाइन्टले ठेगाना र DNS दुवैका लागि Stateful DHCPv6 प्रयोग गर्दछ',
      },
      {
        key: 'B',
        text: 'Client ignores the RA prefix completely and falls back to APIPA link-local only',
        textNe: 'क्लाइन्टले RA प्रिफिक्स बेवास्ता गरी लिंक–लोकल ठेगाना मात्र राख्छ',
      },
      {
        key: 'C',
        text: 'Client self-configures its IPv6 address via SLAAC (since A=1, M=0) and queries Stateless DHCPv6 (triggered by O=1) solely for non-address parameters such as DNS servers or NTP options',
        textNe: 'क्लाइन्टले A=1 र M=0 का आधारमा SLAAC बाट ठेगाना स्वतः बनाउँछ र O=1 का कारण DNS/NTP जस्ता अन्य विकल्पका लागि मात्र Stateless DHCPv6 प्रयोग गर्दछ',
      },
      {
        key: 'D',
        text: 'Client sends an IPv4 DHCPDISCOVER broadcast on UDP port 67',
        textNe: 'क्लाइन्टले UDP पोर्ट ६७ मा IPv4 DHCPDISCOVER पठाउँछ',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'In ICMPv6 RA (RFC 4861 / RFC 8415), `M=1` mandates stateful DHCPv6 for IPv6 addresses, whereas `M=0, O=1` combined with `A=1` instructs hosts to generate addresses via SLAAC and fetch extra configuration (RDNSS/DNSSL/NTP) via stateless DHCPv6 Information-Request.',
    explanationNe:
      'ICMPv6 RA मा `M=0, O=1` र `A=1` हुँदा होस्टले SLAAC मार्फत IPv6 ठेगाना बनाउँछ र ठेगानाबाहेकका DNS/NTP जस्ता सेटिङ लिन Stateless DHCPv6 Information-Request पठाउँछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'NTC Level 7 Computer Engineering Syllabus — Enterprise IPv6 Services',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-309',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering',
    topicId: 'NTC-NET',
    topic: 'Internet Routing Security',
    subtopicId: 'NTC-NET-32',
    subtopic: 'BGP RPKI & Route Origin Authorizations (ROAs) Against Prefix Hijacking',
    question:
      'How do ISP border routers deploy **RPKI (Resource Public Key Infrastructure)** with **Route Origin Authorizations (ROAs)** to stop accidental or malicious **BGP prefix hijacking**?',
    questionNe:
      'ISP बोर्डर राउटरहरूले आकस्मिक वा दुर्भावनापूर्ण **BGP प्रिफिक्स हाइज्याकिङ** रोक्न **RPKI र Route Origin Authorization (ROA)** कसरी प्रयोग गर्दछन्?',
    options: [
      {
        key: 'A',
        text: 'ROAs encrypt every BGP TCP payload end-to-end across transit ASes',
        textNe: 'ROA ले ट्रान्जिट AS भरि प्रत्येक BGP TCP पेलोड इन्क्रिप्ट गर्दछ',
      },
      {
        key: 'B',
        text: 'RIR-signed ROAs cryptographically bind an IP prefix (and maxLength) to authorized origin ASNs; routers validate incoming eBGP updates via an RPKI cache and reject "Invalid" origin announcements',
        textNe: 'RIR-हस्ताक्षरित ROA ले IP प्रिफिक्स (र maxLength) लाई आधिकारिक Origin ASN सँग क्रिप्टोग्राफिक रूपमा बाँध्दछ; राउटरले RPKI क्यासबाट जाँच गरी "Invalid" ठहरिएका घोषणा अस्वीकार गर्दछ',
      },
      {
        key: 'C',
        text: 'ROAs replace OSPF Area 0 LSAs inside campus LANs',
        textNe: 'ROA ले क्याम्पस LAN भित्र OSPF Area 0 LSA लाई प्रतिस्थापन गर्दछ',
      },
      {
        key: 'D',
        text: 'RPKI assigns public DNS A records directly inside ARP tables',
        textNe: 'RPKI ले ARP तालिकाभित्र सिधै सार्वजनिक DNS A रेकर्ड भण्डारण गर्दछ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'RPKI (RFC 6480 / RFC 6811) lets IP resource holders publish signed ROAs specifying which ASN may originate a prefix up to `maxLength`. BGP routers synchronize validated ROA payloads (via RTR protocol) and classify routes as Valid, Invalid (dropped by ROV policy), or NotFound.',
    explanationNe:
      'RPKI अन्तर्गत IP ब्लक धनीले कुन ASN ले कुन प्रिफिक्स (`maxLength` सहित) घोषणा गर्न पाउने भनी डिजिटल हस्ताक्षरित ROA प्रकाशित गर्दछन्; राउटरले "Invalid" घोषणा अस्वीकार (Drop) गरी हाइज्याकिङ रोक्दछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'NTC Level 7 Computer Engineering Syllabus — ISP Routing Security',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-310',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering',
    topicId: 'NTC-NET',
    topic: 'Carrier Core MPLS VPN Architecture',
    subtopicId: 'NTC-NET-33',
    subtopic: 'Distinguishing Route Distinguisher (RD) vs Route Target (RT) in MPLS L3VPN',
    question:
      'In a service provider **MPLS L3VPN** backbone (RFC 4364) running **MP-BGP** across Provider Edge (PE) routers, what exact architectural distinction separates a **Route Distinguisher (RD)** from a **Route Target (RT)**?',
    questionNe:
      'PE राउटरहरूमा MP-BGP चलाउने सेवा प्रदायक **MPLS L3VPN (RFC 4364)** नेटवर्कमा **Route Distinguisher (RD)** र **Route Target (RT)** बीचको ठीक प्राविधिक भिन्नता के हो?',
    options: [
      {
        key: 'A',
        text: 'RD is an 8-byte prefix prepended to an IPv4 customer prefix to make overlapping private VPNv4 addresses globally unique in MP-BGP, whereas RT is an extended BGP community controlling which VRFs import/export those routes',
        textNe: 'RD ८-बाइटको मान हो जसले दोहोरिने निजी ग्राहक IPv4 ठेगानालाई MP-BGP मा अद्वितीय VPNv4 मार्ग बनाउँछ, जबकि RT एक्सटेन्डेड BGP कम्युनिटी हो जसले कुन VRF मा मार्ग आयात/निर्यात (Import/Export) गर्ने भनी नीति निर्धारण गर्दछ',
      },
      {
        key: 'B',
        text: 'RD controls hub-and-spoke import policy while RT swaps MPLS transport labels on P routers',
        textNe: 'RD ले हब–एन्ड–स्पोक आयात नीति नियन्त्रण गर्छ भने RT ले P राउटरमा MPLS लेबल साटासाट गर्छ',
      },
      {
        key: 'C',
        text: 'RD and RT are identical fields stored in the Ethernet VLAN 802.1Q tag',
        textNe: 'RD र RT इथरनेट VLAN 802.1Q ट्यागमा रहने एउटै क्षेत्र हुन्',
      },
      {
        key: 'D',
        text: 'RT converts IPv6 packets into ATM cells while RD calculates OSPF Dijkstra SPF trees',
        textNe: 'RT ले IPv6 प्याकेटलाई ATM सेलमा बदल्छ भने RD ले OSPF SPF गणना गर्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Two enterprise customers can both use `10.1.0.0/16` safely inside separate VRFs because PE routers prepend each VRF’s 64-bit `RD` to form unique 96-bit `VPNv4` NLRIs. Meanwhile, `RT` extended communities govern actual VPN membership, extranets, and hub-and-spoke import/export policies.',
    explanationNe:
      'दुई ग्राहकले एउटै `10.1.0.0/16` प्रयोग गर्दा पनि फरक RD जोडिँदा MP-BGP मा मार्ग अद्वितीय (VPNv4) बन्छन्; अनि RT (Route Target) ले ती मार्ग कुन VRF ले निर्यात वा आयात गर्ने भन्ने VPN टोपोलोजी नियन्त्रण गर्दछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'NTC Level 7 Computer Engineering Syllabus — Telecom Core MPLS VPNs',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-311',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering',
    topicId: 'NTC-TEL',
    topic: 'Next-Generation Wireless LAN Standards',
    subtopicId: 'NTC-TEL-15',
    subtopic: 'Wi-Fi 7 (IEEE 802.11be EHT) — MLO, 320 MHz Channels & 4096-QAM',
    question:
      'Which trio of headline physical and MAC-layer enhancements distinguishes **Wi-Fi 7 (IEEE 802.11be — Extremely High Throughput)** from Wi-Fi 6/6E (IEEE 802.11ax)?',
    questionNe:
      'Wi-Fi 6/6E (IEEE 802.11ax) को तुलनामा **Wi-Fi 7 (IEEE 802.11be — Extremely High Throughput)** लाई विशिष्ट बनाउने प्रमुख तीन भौतिक र MAC-तहका सुधारहरू कुन–कुन हुन्?',
    options: [
      {
        key: 'A',
        text: '20 MHz single-band channels, BPSK modulation, and CSMA/CD collision detection',
        textNe: '२० मेगाहर्ज सिंगल–ब्यान्ड च्यानल, BPSK मोडुलेसन र CSMA/CD',
      },
      {
        key: 'B',
        text: '320 MHz ultra-wide channels in 6 GHz, 4096-QAM (12 bits/symbol), and Multi-Link Operation (MLO) aggregating or seamlessly steering traffic across 2.4/5/6 GHz bands',
        textNe: '६ गिगाहर्जमा ३२० मेगाहर्ज चौडा च्यानल, ४०९६-QAM (१२ बिट/प्रतीक) र २.४/५/६ गिगाहर्ज ब्यान्डहरू एकसाथ प्रयोग वा स्विच गर्ने Multi-Link Operation (MLO)',
      },
      {
        key: 'C',
        text: 'DSSS barker-code spreading capped at 11 Mbps on 2.4 GHz exclusively',
        textNe: 'केवल २.४ गिगाहर्जमा ११ Mbps सीमित DSSS बार्कर–कोड',
      },
      {
        key: 'D',
        text: 'Token Ring passing over 900 MHz sub-GHz ISM frames without OFDMA',
        textNe: 'OFDMA बिना ९०० मेगाहर्जमा टोकन रिङ प्रविधि',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'IEEE 802.11be (Wi-Fi 7) doubles maximum channel width to 320 MHz (vs 160 MHz in Wi-Fi 6E), upgrades constellation density to 4096-QAM (12 bits/symbol vs 1024-QAM’s 10 bits), and introduces Multi-Link Operation (MLO) + preamble puncturing for multi-gigabit, ultra-low-latency links.',
    explanationNe:
      'Wi-Fi 7 (802.11be) ले ६ गिगाहर्ज ब्यान्डमा ३२० मेगाहर्ज च्यानल, ४०९६-QAM मोडुलेसन र बहु–ब्यान्डमा एकैसाथ डाटा पठाई विलम्बता घटाउने Multi-Link Operation (MLO) भित्र्याएको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'NTC Level 7 Computer Engineering Syllabus — Broadband Wireless Systems',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-312',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering',
    topicId: 'NTC-ALG',
    topic: 'Linear-Time Window & Boundary Queries',
    subtopicId: 'NTC-ALG-21',
    subtopic: 'Monotonic Stack & Monotonic Deque (Sliding Window Maximum in O(n))',
    question:
      'Why does computing the **Sliding Window Maximum** over an array of length $n$ (window size $k$) using a **Monotonic Decreasing Deque** achieve **$O(n)$ total worst-case time** instead of $O(nk)$ or $O(n \\log k)$?',
    questionNe:
      'लम्बाइ $n$ र विन्डो आकार $k$ भएको एरेमा **Sliding Window Maximum** निकाल्न **Monotonic Decreasing Deque** प्रयोग गर्दा समय जटिलता $O(nk)$ वा $O(n \\log k)$ नभई समग्रमा **$O(n)$** कसरी प्राप्त हुन्छ?',
    options: [
      {
        key: 'A',
        text: 'Because the deque internally executes randomized QuickSort after every single window shift',
        textNe: 'प्रत्येक विन्डो सर्दा Deque ले आन्तरिक रूपमा QuickSort चलाउने भएकाले',
      },
      {
        key: 'B',
        text: 'Because each element index is pushed onto the deque at most once and popped (either from the back when dominated by a larger incoming value or from the front when out of window bounds) at most once — yielding ≤ 2n deque operations total',
        textNe: 'प्रत्येक तत्त्वको इन्डेक्स Deque मा बढीमा १ पटक थपिन्छ र बढीमा १ पटक मात्र निकालिन्छ (पछाडिबाट सानो मान हट्दा वा अगाडिबाट विन्डो बाहिर जाँदा) — जसले जम्मा ≤ 2n अपरेसनमा कार्य सम्पन्न गर्दछ',
      },
      {
        key: 'C',
        text: 'Because it assumes all array integers are strictly sorted in ascending order beforehand',
        textNe: 'एरेका सबै सङ्ख्याहरू पहिले नै बढ्दो क्रममा क्रमबद्ध भएको मानिने भएकाले',
      },
      {
        key: 'D',
        text: 'Because it builds a Segment Tree of height O(n) at every step',
        textNe: 'प्रत्येक चरणमा O(n) उचाइको सेगमेन्ट ट्री निर्माण गर्ने भएकाले',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'By amortized accounting, each index enters the back of the monotonic deque once and can be removed at most once (either popped from the back to preserve decreasing order or expired from the front once outside $[i-k+1, i]$), guaranteeing strict $O(n)$ worst-case time and $O(k)$ space.',
    explanationNe:
      'एमोर्टाइज्ड विश्लेषणअनुसार एरेको प्रत्येक इन्डेक्स Deque मा एक पटक मात्र पस्छ र बढीमा एक पटक मात्र बाहिर निस्कन्छ; तसर्थ कुल कार्य जम्मा $O(n)$ समय र $O(k)$ स्पेसमा पूरा हुन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'NTC Level 7 Computer Engineering Syllabus — Data Structures & Algorithms',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-313',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering',
    topicId: 'NTC-ALG',
    topic: 'Network Flow Optimization Algorithms',
    subtopicId: 'NTC-ALG-22',
    subtopic: 'Min-Cost Max-Flow Using Johnson Potentials & Dijkstra',
    question:
      'In the **Successive Shortest Path** algorithm for **Min-Cost Max-Flow (MCMF)**, why do implementations maintain **Johnson vertex potentials** $\\pi(v)$ across augmenting iterations even after reverse residual edges introduce negative edge costs?',
    questionNe:
      '**Min-Cost Max-Flow (MCMF)** को **Successive Shortest Path** एल्गोरिदममा रिभर्स रेसिडुअल धारहरूले ऋणात्मक लागत ल्याए तापनि प्रत्येक चरणमा **जोनसन भर्टेक्स पोटेन्सियल (Johnson potentials)** $\\pi(v)$ किन अद्यावधिक गरिन्छ?',
    options: [
      {
        key: 'A',
        text: 'So the reduced residual cost c_π(u, v) = c(u, v) + π(u) − π(v) stays ≥ 0 on all residual edges, allowing fast O((V + E) log V) Dijkstra instead of O(VE) Bellman-Ford/SPFA at each augmentation step',
        textNe: 'सबै रेसिडुअल धारमा रूपान्तरित लागत c_π(u, v) = c(u, v) + π(u) − π(v) ≥ 0 बनाइराख्न, जसले प्रत्येक चरणमा ढिलो O(VE) बेलम्यान–फोर्डको सट्टा छिटो O((V+E) log V) डाइक्स्ट्रा एल्गोरिदम चलाउन सम्भव बनाउँछ',
      },
      {
        key: 'B',
        text: 'To convert directed graphs into planar bipartite trees automatically',
        textNe: 'निर्देशित ग्राफलाई स्वतः समतल द्विदलीय रूखमा रूपान्तरण गर्न',
      },
      {
        key: 'C',
        text: 'To force all residual flow capacities down to zero after the first path',
        textNe: 'पहिलो पथपछि सबै रेसिडुअल क्षमता शून्य बनाउन',
      },
      {
        key: 'D',
        text: 'To allow Dijkstra to run on negative-weight cycles without divergence',
        textNe: 'ऋणात्मक तौल चक्रमा पनि डाइक्स्ट्रा चलाउन',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Setting initial potentials $\\pi$ (via one Bellman–Ford if initial costs can be negative) and updating $\\pi(v) \\leftarrow \\pi(v) + d(v)$ after each shortest-path search keeps all reduced edge costs non-negative ($\\ge 0$) on the residual graph, permitting fast Dijkstra in every augmentation round.',
    explanationNe:
      'भर्टेक्स पोटेन्सियल $\\pi(v)$ अद्यावधिक गर्दा रेसिडुअल ग्राफका सबै धारहरूको रूपान्तरित लागत सधैँ गैर–ऋणात्मक ($\\ge 0$) रहन्छ, जसले प्रत्येक वृद्धि चरणमा छिटो Dijkstra प्रयोग गर्न दिन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'NTC Level 7 Computer Engineering Syllabus — Graph & Flow Algorithms',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-314',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering',
    topicId: 'NTC-ALG',
    topic: 'Randomized Balanced Search Trees',
    subtopicId: 'NTC-ALG-23',
    subtopic: 'Treap Invariants — BST Key Order + Min/Max-Heap Priority Order',
    question:
      'How does a **Treap (Tree + Heap)** guarantee expected $O(\\log n)$ search, insertion, deletion, and split/merge complexity without storing explicit AVL height or Red-Black color balance bits?',
    questionNe:
      '**ट्रिप (Treap = Tree + Heap)** डेटा संरचनाले AVL उचाइ वा Red-Black रङ बिट बिना नै औसत $O(\\log n)$ खोज, थप र विभाजन/विलय (Split/Merge) समय कसरी सुनिश्चित गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'By hashing keys into a fixed linear open-addressing probe table',
        textNe: 'कुञ्जीहरूलाई स्थिर लिनियर ह्यास तालिकामा राखेर',
      },
      {
        key: 'B',
        text: 'Each node stores an ordered search key (satisfying BST inorder property) and an independent uniformly random priority (satisfying Heap property via left/right tree rotations), matching the balanced shape of a randomly built BST',
        textNe: 'प्रत्येक नोडमा BST क्रम पालना गर्ने कुञ्जी (Key) र बायाँ/दायाँ रोटेसनद्वारा Heap गुण कायम राख्ने स्वतन्त्र अनियमित प्राथमिकता (Random priority) राखिन्छ, जसले अनियमित रूपमा निर्मित BST सरह सन्तुलित आकार दिन्छ',
      },
      {
        key: 'C',
        text: 'By enforcing every non-leaf node to have exactly 64 child pointers like a B+ tree',
        textNe: 'प्रत्येक गैर–पात नोडमा B+ ट्री जस्तै ६४ पोइन्टर राखेर',
      },
      {
        key: 'D',
        text: 'By forbidding node deletions completely once keys are inserted',
        textNe: 'एकपटक राखेपछि नोड हटाउन पूर्ण निषेध गरेर',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'A Treap uniquely defines the exact topology of a Binary Search Tree formed if keys had been inserted in decreasing (max-heap) or increasing (min-heap) order of their random priorities — yielding $O(\\log n)$ expected depth with trivial `split` and `merge` primitives.',
    explanationNe:
      'Treap मा कुञ्जीअनुसार BST र अनियमित प्राथमिकताअनुसार Heap गुण (रोटेसनमार्फत) एकसाथ कायम गरिने हुँदा यसको उचाइ औसतमा $O(\\log n)$ रहन्छ र `split`/`merge` अपरेसन अत्यन्त सरल हुन्छन्।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'NTC Level 7 Computer Engineering Syllabus — Randomized Data Structures',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-315',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering',
    topicId: 'NTC-ARCH',
    topic: 'Multithreaded Processor Microarchitecture',
    subtopicId: 'NTC-ARCH-15',
    subtopic: 'Simultaneous Multithreading (SMT / Hyper-Threading) Resource Duplication vs Sharing',
    question:
      'Inside a single physical CPU core implementing **2-way Simultaneous Multithreading (SMT / Hyper-Threading)**, which hardware structures are **duplicated per logical hardware thread** versus **shared across both threads**?',
    questionNe:
      '**२-वे साइमल्टेनियस मल्टीथ्रेडिङ (SMT / Hyper-Threading)** लागू भएको एउटै भौतिक CPU कोरभित्र कुन हार्डवेयर संरचना प्रत्येक लजिकल थ्रेडका लागि **दोहोरो (Duplicated)** बनाइन्छ र कुन स्रोत **साझा (Shared)** रहन्छन्?',
    options: [
      {
        key: 'A',
        text: 'Duplicated: entire ALU bank and L3 cache per thread; Shared: instruction pointer only',
        textNe: 'दोहोरो: सम्पूर्ण ALU र L3 क्यास; साझा: केवल इन्स्ट्रक्सन पोइन्टर',
      },
      {
        key: 'B',
        text: 'Duplicated: architectural state (PC, architectural registers, interrupt APIC/controller state, register-rename mapping per thread); Shared: functional execution units (ALUs, FPUs, SIMD), L1/L2 caches, and issue/dispatch pipeline bandwidth',
        textNe: 'दोहोरो: थ्रेडको वास्तुकला अवस्था (PC, आर्किटेक्चरल रजिस्टर, इन्टरप्ट अवस्था र रजिस्टर–रिनेम नक्सा); साझा: कार्यान्वयन एकाइ (ALU/FPU), L1/L2 क्यास र पाइपलाइन डिस्प्याच स्रोतहरू',
      },
      {
        key: 'C',
        text: 'Nothing is shared; SMT simply means placing two independent dies on separate motherboard sockets',
        textNe: 'केही पनि साझा हुँदैन; SMT भन्नाले दुई छुट्टाछुट्टै सकेटमा राखिएका प्रोसेसर हुन्',
      },
      {
        key: 'D',
        text: 'SMT executes Thread B only when Thread A triggers a kernel panic',
        textNe: 'थ्रेड A मा कर्नेल प्यानिक आएमा मात्र SMT ले थ्रेड B चलाउँछ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'SMT exposes two OS-visible logical processors by duplicating per-thread architectural context (PC, flags, register map, APIC) while sharing wide superscalar ALUs, FPUs, and caches — filling pipeline bubbles caused by L2/DRAM cache misses or branch stalls.',
    explanationNe:
      'SMT मा प्रत्येक लजिकल थ्रेडका लागि PC र आर्किटेक्चरल रजिस्टर अवस्था छुट्टै राखिन्छ भने ALU, FPU र L1/L2 क्यास जस्ता कार्यान्वयन स्रोत साझा गरी मेमोरी स्टल हुँदाको खाली चक्र उपयोग गरिन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'NTC Level 7 Computer Engineering Syllabus — Computer Architecture',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-316',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering',
    topicId: 'NTC-ARCH',
    topic: 'Instruction-Level Parallelism Paradigms',
    subtopicId: 'NTC-ARCH-16',
    subtopic: 'VLIW Static Compiler Scheduling vs Dynamic Out-of-Order Superscalar',
    question:
      'How does a **VLIW (Very Long Instruction Word)** DSP/processor extract Instruction-Level Parallelism (ILP) differently from a conventional **dynamic out-of-order superscalar** CPU?',
    questionNe:
      '**VLIW (Very Long Instruction Word)** प्रोसेसरले परम्परागत **डाइनामिक आउट–अफ–अर्डर सुपरस्केलर** CPU भन्दा फरक तरिकाले Instruction-Level Parallelism (ILP) कसरी निकाल्दछ?',
    options: [
      {
        key: 'A',
        text: 'VLIW packs multiple independent operations into a single wide instruction bundle scheduled statically by the compiler, eliminating complex runtime hardware dependency-checking and reorder buffers',
        textNe: 'VLIW ले कम्पाइलरद्वारा स्ट्याटिक रूपमै समानान्तर स्वतन्त्र कार्यहरू एउटै चौडा इन्स्ट्रक्सन बन्डलमा पठाउँछ, जसले रनटाइम हार्डवेयर निर्भरता–जाँच र रिअर्डर बफरको जटिलता हटाउँछ',
      },
      {
        key: 'B',
        text: 'VLIW executes at most one micro-operation every four clock cycles using a serial accumulator',
        textNe: 'VLIW ले सिरियल एक्युमुलेटर प्रयोग गरी प्रत्येक ४ घडी चक्रमा बढीमा १ अपरेसन मात्र चलाउँछ',
      },
      {
        key: 'C',
        text: 'VLIW dynamically renames registers inside hardware reservation stations at runtime only',
        textNe: 'VLIW ले रनटाइममा हार्डवेयर रिजर्भेसन स्टेसनभित्र मात्र रजिस्टर रिनेम गर्छ',
      },
      {
        key: 'D',
        text: 'VLIW forbids compilers from performing loop unrolling or software pipelining',
        textNe: 'VLIW ले कम्पाइलरलाई लुप अनरोलिङ वा सफ्टवेयर पाइपलाइनिङ गर्न निषेध गर्दछ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Dynamic superscalar processors spend significant silicon/power on hardware dependency checking, Tomasulo reservation stations, and reorder buffers. VLIW shifts scheduling burden to the compiler (via software pipelining, loop unrolling, predication) to feed fixed multi-slot execution lanes directly.',
    explanationNe:
      'डाइनामिक सुपरस्केलरमा हार्डवेयरले रनटाइममा निर्भरता खोज्छ भने VLIW मा कम्पाइलरले नै स्वतन्त्र कार्य पहिचान गरी एउटै लामो शब्द (Bundle) मा पठाउने हुँदा हार्डवेयर सरल र ऊर्जा–दक्ष बन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'NTC Level 7 Computer Engineering Syllabus — Advanced Processor Design',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-317',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering',
    topicId: 'NTC-DSP',
    topic: 'Carrier Synchronization & Feedback Control',
    subtopicId: 'NTC-DSP-13',
    subtopic: 'Phase-Locked Loop (PLL) & Costas Loop for Suppressed-Carrier PSK Recovery',
    question:
      'In coherent digital communications, why is a **Costas Loop** preferred over a standard basic Phase-Locked Loop (PLL) for carrier phase recovery of a **suppressed-carrier BPSK** signal?',
    questionNe:
      'कोहेरेन्ट डिजिटल सञ्चार प्रणालीमा **सप्रेस्ड–क्यारियर BPSK** सङ्केतको क्यारियर फेज पुनःप्राप्ति (Carrier Recovery) का लागि सामान्य PLL भन्दा **कोस्टास लुप (Costas Loop)** किन प्रयोग गरिन्छ?',
    options: [
      {
        key: 'A',
        text: 'Because a Costas Loop amplifies 60 Hz powerline hum into an AM broadcast signal',
        textNe: 'कोस्टास लुपले ६० हर्ज पावरलाइन ध्वनिलाई AM प्रसारणमा बदल्ने भएकाले',
      },
      {
        key: 'B',
        text: 'Because BPSK with balanced ±1 symbols has zero discrete spectral power at the carrier frequency f_c; a Costas Loop multiplies In-phase (I) and Quadrature (Q) demodulator arms to strip data polarity signs and produce a clean phase-error control signal (∝ sin 2θ_e)',
        textNe: 'सन्तुलित ±१ प्रतीक भएको BPSK मा क्यारियर आवृत्ति f_c मा शून्य सिधा ऊर्जा हुने भएकाले कोस्टास लुपले I र Q शाखाको गुणनफलबाट डाटाको चिन्ह हटाई शुद्ध फेज–त्रुटि नियन्त्रण सङ्केत (∝ sin 2θ_e) उत्पन्न गर्दछ',
      },
      {
        key: 'C',
        text: 'Because a Costas Loop eliminates the Voltage-Controlled Oscillator (VCO/NCO) entirely',
        textNe: 'कोस्टास लुपले VCO/NCO पूर्ण रूपमा हटाउने भएकाले',
      },
      {
        key: 'D',
        text: 'Because Costas Loops work solely on unmodulated analog FM audio',
        textNe: 'कोस्टास लुप अनमडुलेटेड एनालग FM अडियोमा मात्र चल्ने भएकाले',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'A suppressed-carrier BPSK signal $m(t)\\cos(\\omega_c t)$ has no continuous carrier tone for a plain PLL to lock onto (since random $\\pm 1$ flips average to zero). A Costas Loop multiplies low-pass-filtered $I$ and $Q$ branches so $m^2(t) = 1$, locking VCO phase modulo $\\pi$.',
    explanationNe:
      'सप्रेस्ड–क्यारियर BPSK मा ±१ डाटाका कारण औसत क्यारियर टोन शून्य हुन्छ। कोस्टास लुपले I र Q शाखा गुणन गर्दा $m^2(t) = 1$ भई डाटा प्रभाव हट्छ र VCO ले क्यारियर फेज ठीक ट्र्याक गर्दछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'NTC Level 7 Computer Engineering Syllabus — Digital Communications & DSP',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-318',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering',
    topicId: 'NTC-TEL',
    topic: 'High-Speed Serial & Optical Signal Integrity',
    subtopicId: 'NTC-TEL-16',
    subtopic: 'Eye Diagram Interpretation — Vertical Opening, Horizontal Width & Zero-Crossing Jitter',
    question:
      'When inspecting a high-speed fiber or SerDes **Eye Diagram** on a sampling oscilloscope, what physical impairments do (1) reduced **vertical eye height**, (2) horizontal **smearing at the zero-crossing crossover**, and (3) severe asymmetric **eye closure** primarily diagnose?',
    questionNe:
      'उच्च–गतिको फाइबर वा SerDes लिङ्कमा **आँखा आरेख (Eye Diagram)** परीक्षण गर्दा (१) **ठाडो आँखा उचाइ घट्नु**, (२) **शून्य–क्रसिङ बिन्दुमा तेर्सो चौडाइ फैलिनु**, र (३) **आँखा बन्द हुँदै जानु** ले क्रमशः कुन प्राविधिक समस्या देखाउँछन्?',
    options: [
      {
        key: 'A',
        text: '(1) Excessive optical gain; (2) TCP window scaling; (3) ARP cache expiry',
        textNe: '(१) अत्यधिक अप्टिकल गेन; (२) TCP विन्डो स्केलिङ; (३) ARP क्यास समाप्ति',
      },
      {
        key: 'B',
        text: '(1) Narrowed noise margin / higher Bit Error Risk from attenuation or additive noise; (2) Peak-to-peak timing jitter; (3) Inter-Symbol Interference (ISI) caused by dispersion or bandwidth limitation',
        textNe: '(१) सिग्नल क्षीणता वा आवाज (Noise) का कारण घटेको नोइज मार्जिन; (२) समय जिटर (Timing Jitter); (३) डिस्पर्सन वा ब्यान्डविड्थ सीमाबाट उत्पन्न Inter-Symbol Interference (ISI)',
      },
      {
        key: 'C',
        text: '(1) DNS TTL expiration; (2) BGP route flapping; (3) VLAN trunk mismatch',
        textNe: '(१) DNS TTL समाप्ति; (२) BGP राउट फ्ल्यापिङ; (३) VLAN ट्रङ्क नमिलेको',
      },
      {
        key: 'D',
        text: 'An ideal, zero-dispersion, noiseless transmission channel',
        textNe: 'शून्य डिस्पर्सन र आवाज–रहित आदर्श प्रसारण च्यानल',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'In an Eye Diagram formed by superimposing symbol intervals, vertical eye height measures noise immunity/SNR margin, horizontal crossover spread quantifies timing jitter (closing sampling window), and multi-trace smear closing the eye center reveals Inter-Symbol Interference (ISI).',
    explanationNe:
      'आँखा आरेखमा ठाडो उचाइले नोइज मार्जिन, क्रसिङ बिन्दुको फैलावटले टाइम जिटर र आँखा बीचको भाग बन्द हुनुले च्यानल डिस्पर्सन/ब्यान्डविड्थ कमीबाट उत्पन्न ISI लाई जनाउँछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'NTC Level 7 Computer Engineering Syllabus — Optical & High-Speed Links',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-319',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering',
    topicId: 'NTC-DSP',
    topic: 'Optimal Digital Filter Synthesis',
    subtopicId: 'NTC-DSP-14',
    subtopic: 'Parks–McClellan (Remez Exchange) Equiripple Linear-Phase FIR Design',
    question:
      'Why does the **Parks–McClellan algorithm** (based on the **Remez exchange** iterative optimization) often yield shorter filter tap lengths than basic Hamming/Blackman windowing for a given passband/stopband attenuation specification?',
    questionNe:
      'निश्चित पासब्यान्ड र स्टपब्यान्ड एटेन्युएसन मापदण्ड पूरा गर्न साधारण Hamming/Blackman विन्डो विधिको तुलनामा **पार्क्स–म्याकक्लेलन (Parks–McClellan / Remez Exchange)** विधिले किन प्रायः कम फिल्टर ट्याप (Tap length) मै लक्ष्य हासिल गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'Because it converts an FIR filter into an unstable IIR pole-zero network',
        textNe: 'यसले FIR फिल्टरलाई अस्थिर IIR पोल–जिरो नेटवर्कमा बदल्ने भएकाले',
      },
      {
        key: 'B',
        text: 'Because it solves the minimax Chebyshev optimization problem — distributing approximation error uniformly across passband and stopband as equiripple peaks rather than wasting attenuation away from transition edges',
        textNe: 'यसले मिनिम्याक्स चेबिशेभ (Minimax Chebyshev) अनुकूलन हल गरी पासब्यान्ड र स्टपब्यान्डभरि समान तरङ्ग (Equiripple) त्रुटि वितरण गर्दछ, जसले ट्रान्जिसन किनाराबाट टाढा अनावश्यक मार्जिन खेर फाल्दैन',
      },
      {
        key: 'C',
        text: 'Because it discards linear-phase symmetry completely',
        textNe: 'यसले लिनियर–फेज समरूपता पूर्ण रूपमा त्याग्ने भएकाले',
      },
      {
        key: 'D',
        text: 'Because it restricts all filter coefficients strictly to powers of two',
        textNe: 'यसले सबै फिल्टर गुणांकलाई २ को घातमा मात्र सीमित राख्ने भएकाले',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Windowing methods exhibit decaying ripples concentrated near band edges (Gibbs phenomenon) and over-attenuate far from cutoffs. Parks–McClellan uses Chebyshev alternation and the Remez exchange algorithm to minimize maximum weighted error, producing an optimal equiripple linear-phase FIR filter.',
    explanationNe:
      'विन्डो विधिमा त्रुटि किनारा नजिक केन्द्रित हुन्छ र टाढा अनावश्यक बढी एटेन्युएसन खेर जान्छ; Parks–McClellan ले Minimax Chebyshev सिद्धान्तअनुसार समग्र ब्यान्डमा समान तरङ्ग (Equiripple) त्रुटि मिलाएर न्यूनतम ट्यापमै इष्टतम FIR फिल्टर तयार गर्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'NTC Level 7 Computer Engineering Syllabus — Digital Signal Processing',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-320',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering',
    topicId: 'NTC-SEC',
    topic: 'Modern Elliptic Curve Cryptography',
    subtopicId: 'NTC-SEC-15',
    subtopic: 'Ed25519 (EdDSA) Deterministic Nonce vs ECDSA Random-k Key Recovery Vulnerability',
    question:
      'What critical implementation vulnerability in **ECDSA** prompted widespread adoption of **Ed25519 (EdDSA on Curve25519)** in SSH, TLS, WireGuard, and modern PKI?',
    questionNe:
      'SSH, TLS र आधुनिक PKI मा **ECDSA** को सट्टा **Ed25519 (EdDSA)** व्यापक रूपमा अपनाउनुको पछाडि रहेको कुन गम्भीर कार्यान्वयन कमजोरी (Vulnerability) मुख्य कारण हो?',
    options: [
      {
        key: 'A',
        text: 'ECDSA signatures are 4 KB long whereas Ed25519 uses RSA-4096 moduli',
        textNe: 'ECDSA हस्ताक्षर ४ KB लामो हुने र Ed25519 ले RSA-4096 प्रयोग गर्ने भएकाले',
      },
      {
        key: 'B',
        text: 'ECDSA requires a fresh unpredictable per-signature random scalar k — reusing or biasing k across just two signatures algebraically leaks the long-term private key — whereas Ed25519 derives its nonce deterministically via SHA-512 over the secret key prefix and message',
        textNe: 'ECDSA मा प्रत्येक हस्ताक्षरमा पूर्ण अनियमित k आवश्यक पर्छ र २ वटा हस्ताक्षरमा एउटै वा कमजोर k दोहोरिएमा निजी कुञ्जी (Private Key) गणितीय रूपमै खुल्छ; तर Ed25519 ले गोप्य कुञ्जी र सन्देशको SHA-512 बाट निश्चित (Deterministic) नोन्स निकाली यो जोखिम अन्त्य गर्दछ',
      },
      {
        key: 'C',
        text: 'ECDSA cannot verify signatures without sharing the signer’s private key publicly',
        textNe: 'ECDSA ले हस्ताक्षरकर्ताको निजी कुञ्जी सार्वजनिक नगरी प्रमाणित गर्न नसक्ने भएकाले',
      },
      {
        key: 'D',
        text: 'Ed25519 provides post-quantum resistance against Shor’s algorithm on lattice rings',
        textNe: 'Ed25519 ले सोरको (Shor) क्वान्टम एल्गोरिदमविरुद्ध पूर्ण सुरक्षा दिने भएकाले',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'In ECDSA, if two messages share the same random nonce $k$ (famous PlayStation 3 / Android RNG flaws), $k = (z_1 - z_2)/(s_1 - s_2) \\pmod n$ immediately reveals the private key $d$. Ed25519 eliminates RNG-failure exposure via deterministic RFC 8032 hashing plus Twisted Edwards fast constant-time arithmetic.',
    explanationNe:
      'ECDSA मा कमजोर RNG का कारण दुई फरक सन्देशमा एउटै अनियमित सङ्ख्या $k$ प्रयोग भएमा निजी कुञ्जी तुरुन्त पत्ता लाग्छ। Ed25519 ले सन्देश र गोप्य सिडको SHA-512 बाट निश्चित नोन्स बनाएर तथा कन्स्ट्यान्ट–टाइम गणित प्रयोग गरेर यो कमजोरी हटाउँछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'NTC Level 7 Computer Engineering Syllabus — Applied Cryptography',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-321',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering',
    topicId: 'NTC-CLD',
    topic: 'High-Availability Container Orchestration',
    subtopicId: 'NTC-CLD-11',
    subtopic: 'Kubernetes PodDisruptionBudget (PDB) — Voluntary vs Involuntary Evictions',
    question:
      'When operating stateful microservices on Kubernetes, what exact protection does a **`PodDisruptionBudget` (PDB)** enforce, and which class of node events can it **not** stop?',
    questionNe:
      'कुबर्नेटिस (Kubernetes) मा उच्च उपलब्धताका लागि **`PodDisruptionBudget` (PDB)** ले ठीक कुन सुरक्षा लागू गर्दछ र कुन प्रकारको नोड घटनालाई यसले रोक्न **सक्दैन**?',
    options: [
      {
        key: 'A',
        text: 'PDB guarantees minAvailable/maxUnavailable pod replicas during voluntary disruptions (kubectl drain, cluster upgrades, autoscaler scale-down), but cannot prevent involuntary disruptions such as hardware failure, kernel panic, or cloud VM termination',
        textNe: 'PDB ले स्वैच्छिक विच्छेदन (kubectl drain, क्लस्टर अपग्रेड, अटोस्केलर डाउन) का बेला न्यूनतम उपलब्ध पोड संख्या सुरक्षित गर्छ, तर हार्डवेयर खराबी, कर्नेल प्यानिक वा VM क्र्यास जस्ता अनैच्छिक अवरोध रोक्न सक्दैन',
      },
      {
        key: 'B',
        text: 'PDB physically prevents hypervisor power loss and fiber cuts across data centers',
        textNe: 'PDB ले डेटा सेन्टरमा पावर कट र फाइबर टुट्ने भौतिक घटना रोक्छ',
      },
      {
        key: 'C',
        text: 'PDB encrypts etcd snapshots using AES-GCM keys stored inside Pod env vars',
        textNe: 'PDB ले पोड env भेरिएबलमार्फत etcd स्न्यापसट इन्क्रिप्ट गर्दछ',
      },
      {
        key: 'D',
        text: 'PDB limits container CPU throttling inside cgroups v1 exclusively',
        textNe: 'PDB ले केवल cgroups v1 भित्र CPU थ्रोटलिङ सीमित गर्दछ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Kubernetes Eviction API honors `minAvailable` or `maxUnavailable` in a PDB during *voluntary* disruptions (node maintenance drains, cluster upgrades, Cluster Autoscaler consolidation). *Involuntary* disruptions (node hardware faults, OOM kills, network partition) happen outside the Eviction API.',
    explanationNe:
      'PDB ले `kubectl drain` वा क्लस्टर अपग्रेड जस्ता स्वैच्छिक अवरोधमा एकैपटक तोकिएको सीमाभन्दा बढी पोड हट्न नदिई सेवा निरन्तरता जोगाउँछ; तर अनैच्छिक भौतिक वा कर्नेल क्र्यास रोक्न सक्दैन।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'NTC Level 7 Computer Engineering Syllabus — Cloud Native Systems',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-322',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering',
    topicId: 'NTC-AI',
    topic: 'Enterprise LLM Grounding & Hybrid Vector Search',
    subtopicId: 'NTC-AI-12',
    subtopic: 'Retrieval-Augmented Generation (RAG) With BM25 + HNSW Vector Index',
    question:
      'In production enterprise **Retrieval-Augmented Generation (RAG)** pipelines, why do engineers combine sparse lexical scoring (**BM25**) with an **HNSW (Hierarchical Navigable Small World)** dense vector database index before LLM synthesis?',
    questionNe:
      'प्रोडक्सन **Retrieval-Augmented Generation (RAG)** प्रणालीमा LLM उत्तर उत्पन्न गर्नुअघि **BM25** लेक्सिकल खोजीलाई **HNSW (Hierarchical Navigable Small World)** डेन्स भेक्टर इन्डेक्ससँग किन संयोजन गरिन्छ?',
    options: [
      {
        key: 'A',
        text: 'To replace transformer attention layers inside the LLM with SQL LIKE queries',
        textNe: 'LLM भित्रका ट्रान्सफर्मर अटेन्सन तहलाई SQL LIKE क्वेरीले हटाउन',
      },
      {
        key: 'B',
        text: 'BM25 excels at exact keyword, statute-number, and acronym matching while HNSW enables sub-linear approximate nearest-neighbor semantic retrieval — grounding answers in up-to-date citations with sharply reduced hallucinations without retraining model weights',
        textNe: 'BM25 ले सटिक शब्द, दफा नम्बर र संक्षिप्त नाम खोज्न उत्कृष्ट काम गर्छ भने HNSW ले द्रुत सिमान्तिक समानता खोजी गर्दछ — जसले मोडेल पुनः तालिम नगरीकन अद्यावधिक तथ्यमा आधारित र न्यून हलुसिनेसन भएको उत्तर दिन्छ',
      },
      {
        key: 'C',
        text: 'Because HNSW compresses 100-billion-parameter LLMs into 4-bit integers during inference',
        textNe: 'HNSW ले १०० अर्ब प्यारामिटरको LLM लाई ४-बिट इन्टिजरमा सङ्कुचन गर्ने भएकाले',
      },
      {
        key: 'D',
        text: 'To bypass chunking and feed multi-gigabyte raw PDFs directly inside a single HTTP GET query string',
        textNe: 'चङ्किङ नगरी गिगाबाइटका PDF सिधै एकल HTTP GET क्वेरी स्ट्रिङमा पठाउन',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Hybrid retrieval merges exact lexical recall (BM25 for identifiers, error codes, legal sections) and dense semantic recall (HNSW multi-layer proximity graph for sublinear ANN search, often fused via Reciprocal Rank Fusion), anchoring LLM generation in verifiable enterprise context.',
    explanationNe:
      'हाइब्रिड RAG मा BM25 ले कानुनी दफा/कोड जस्ता ठ्याक्कै मिल्ने शब्द र HNSW भेक्टर इन्डेक्सले अर्थगत समानता (Semantic ANN) तान्दछ, जसले LLM को हलुसिनेसन घटाई अद्यावधिक प्रमाणित उत्तर प्रदान गर्दछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'NTC Level 7 Computer Engineering Syllabus — Applied AI & Information Retrieval',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-323',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering',
    topicId: 'NTC-AI',
    topic: 'Efficient Large-Model Inference Architectures',
    subtopicId: 'NTC-AI-13',
    subtopic: 'Sparse Mixture of Experts (MoE) Routing & Lossless Speculative Decoding',
    question:
      'How do **Sparse Mixture of Experts (MoE)** layers and **Speculative Decoding** accelerate Large Language Model inference while preserving high quality or exact mathematical distribution?',
    questionNe:
      '**Sparse Mixture of Experts (MoE)** तहहरू र **Speculative Decoding** ले गुणस्तर वा सटिक गणितीय वितरण जोगाएर Large Language Model (LLM) को इन्फरेन्स गति कसरी बढाउँछन्?',
    options: [
      {
        key: 'A',
        text: 'MoE activates only top-k FFN experts per token via a learned router (decoupling total knowledge capacity from per-token FLOPs), while Speculative Decoding drafts several tokens with a lightweight model and verifies all in one parallel target-model forward pass using exact rejection sampling',
        textNe: 'MoE मा राउटरले प्रति–टोकन केवल शीर्ष-k FFN एक्सपर्ट मात्र सक्रिय गरी FLOPs घटाउँछ; अनि Speculative Decoding मा सानो ड्राफ्ट मोडेलले बनाएका बहु–टोकनलाई मुख्य मोडेलले एउटै समानान्तर फर्वार्ड पासमा सटिक रिजेक्सन स्याम्प्लिङद्वारा प्रमाणित गर्दछ',
      },
      {
        key: 'B',
        text: 'Speculative Decoding permanently deletes 90% of target-model vocabulary tokens before decoding',
        textNe: 'Speculative Decoding ले डिकोडिङअघि मुख्य मोडेलको ९०% शब्दकोश स्थायी रूपमा मेटाउँछ',
      },
      {
        key: 'C',
        text: 'MoE runs every single expert simultaneously on every token to quadruple compute per token',
        textNe: 'MoE ले प्रत्येक टोकनमा सबै एक्सपर्ट एकैसाथ चलाएर गणना लागत चार गुणा बढाउँछ',
      },
      {
        key: 'D',
        text: 'Both techniques require retraining from scratch after every user prompt',
        textNe: 'यी दुवै प्रविधिमा प्रत्येक प्रयोगकर्ता प्रम्प्टपछि मोडेल सुरुबाट तालिम दिनुपर्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Sparse MoE scales parameter capacity without proportional per-token FLOPs by gating only $k \\ll E$ FFN experts per token. Speculative Decoding overcomes autoregressive memory-bandwidth bottlenecks by verifying $m$ draft tokens in a single batched target-model pass with rejection sampling that preserves the target distribution identically.',
    explanationNe:
      'Sparse MoE ले प्रति–टोकन थोरै ($k$) एक्सपर्ट मात्र चलाएर गणना बचत गर्छ भने Speculative Decoding ले ड्राफ्ट टोकनहरू एउटै प्यारलल पासमा जाँच गरी गणितीय रूपमा ठ्याक्कै उही नमुना वितरण दिँदै गति बढाउँछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'NTC Level 7 Computer Engineering Syllabus — Machine Learning Systems',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-324',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering',
    topicId: 'NTC-OS',
    topic: 'Modern Linux Kernel I/O & Cryptographic Tunnels',
    subtopicId: 'NTC-OS-21',
    subtopic: 'Linux io_uring Ring Buffers & WireGuard Noise Protocol Design',
    question:
      'Which performance-and-security architectural principle accurately characterizes Linux **`io_uring`** and the **WireGuard** VPN protocol?',
    questionNe:
      'लिनक्सको **`io_uring`** I/O प्रणाली र **WireGuard** VPN प्रोटोकलको कार्यक्षमता तथा सुरक्षासम्बन्धी सही प्राविधिक विशेषता कुन हो?',
    options: [
      {
        key: 'A',
        text: 'io_uring spawns one POSIX thread per socket read, while WireGuard runs an XML SOAP state machine inside user space',
        textNe: 'io_uring ले प्रत्येक सकेटका लागि छुट्टै थ्रेड बनाउँछ भने WireGuard युजर–स्पेसमा XML SOAP मार्फत चल्छ',
      },
      {
        key: 'B',
        text: 'io_uring shares lockless memory-mapped Submission Queue (SQ) and Completion Queue (CQ) ring buffers between user space and kernel to batch async I/O with near-zero syscall overhead, while WireGuard implements a compact kernel-space UDP tunnel using the Noise protocol (Curve25519, ChaCha20-Poly1305, BLAKE2s) with Cryptokey Routing',
        textNe: 'io_uring ले युजर–स्पेस र कर्नेलबीच साझा मेमोरी–म्याप्ड SQ र CQ रिङ बफर प्रयोग गरी नगण्य सिस्कल ओभरहेडमा एसिन्क्रोनस I/O चलाउँछ, र WireGuard ले कर्नेल–स्पेसमै Noise प्रोटोकल (Curve25519, ChaCha20-Poly1305, BLAKE2s) र Cryptokey Routing प्रयोग गरी सानो कोडबेसको उच्च–गतिको UDP टनेल प्रदान गर्दछ',
      },
      {
        key: 'C',
        text: 'io_uring works only on FAT32 USB drives, and WireGuard depends on IKEv1/RSA-1024 certificates',
        textNe: 'io_uring FAT32 USB मा मात्र चल्छ र WireGuard ले IKEv1/RSA-1024 प्रमाणपत्र प्रयोग गर्छ',
      },
      {
        key: 'D',
        text: 'Both subsystems bypass all OS access controls and disable hardware interrupts',
        textNe: 'यी दुवैले OS पहुँच नियन्त्रण र हार्डवेयर इन्टरप्ट पूर्ण रूपमा बन्द गर्दछन्',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      '`io_uring` eliminates repeated `read`/`write`/`epoll` syscall transitions via kernel-user shared SQ/CQ ring buffers (optionally with `SQPOLL`), while WireGuard cuts attack surface to ~4,000 LOC inside kernel space using fixed modern Noise_IKpsk2 primitives and Cryptokey Routing (`AllowedIPs`).',
    explanationNe:
      '`io_uring` ले साझा SQ/CQ रिङ बफरबाट बारम्बार हुने सिस्कल खर्च घटाउँछ भने WireGuard ले करिब ४,००० हरफको सानो कर्नेल कोडमा आधुनिक Noise प्रोटोकल (ChaCha20-Poly1305, Curve25519) र Cryptokey Routing बाट छिटो VPN टनेल दिन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'NTC Level 7 Computer Engineering Syllabus — Linux Kernel & Network Security',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-325',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering',
    topicId: 'NTC-TEL',
    topic: '5G Physical Layer, Massive MIMO & Low-Power VLSI Integration',
    subtopicId: 'NTC-TEL-17',
    subtopic: 'Polar Codes, LDPC, Massive MIMO Beamforming, OFDM PAPR & Clock Gating / GAAFET (Multi-Select)',
    question:
      'Which of the following engineering principles regarding **5G NR physical-layer coding/RF** and **low-power VLSI design** are technically accurate? (Select all correct options)',
    questionNe:
      '**5G NR भौतिक तहको कोडिङ/RF** र **न्यून–ऊर्जा VLSI डिजाइन** सम्बन्धी तलका कुन–कुन प्राविधिक कथनहरू सही छन्? (सही सबै विकल्प छान्नुहोस्)',
    options: [
      {
        key: 'A',
        text: '3GPP 5G NR uses Polar Codes for control channels (PDCCH/PUCCH/PBCH) and Quasi-Cyclic LDPC codes for high-throughput eMBB data channels (PDSCH/PUSCH)',
        textNe: '3GPP 5G NR ले कन्ट्रोल च्यानलका लागि Polar Codes र उच्च–थ्रुपुट eMBB डाटा च्यानलका लागि LDPC कोड प्रयोग गर्दछ',
      },
      {
        key: 'B',
        text: 'Massive MIMO arrays focus directional RF energy toward active UEs via coherent beamforming, raising SINR and enabling multi-user spatial multiplexing',
        textNe: 'Massive MIMO एरेले कोहेरेन्ट बिमफर्मिङ (Beamforming) मार्फत सक्रिय UE तर्फ ऊर्जा केन्द्रित गरी SINR र बहु–प्रयोगकर्ता स्प्याटियल मल्टिप्लेक्सिङ बढाउँछ',
      },
      {
        key: 'C',
        text: 'Dynamic Clock Gating cuts dynamic switching power (P_dyn = α C V² f) in idle synchronous registers, while Gate-All-Around (GAAFET) nanosheets improve electrostatic channel control over FinFET at sub-3nm nodes',
        textNe: 'Clock Gating ले निष्क्रिय रजिस्टरमा डाइनामिक पावर (α C V² f) घटाउँछ भने GAAFET न्यानोसिट संरचनाले FinFET भन्दा उत्कृष्ट इलेक्ट्रोस्ट्याटिक च्यानल नियन्त्रण प्रदान गर्दछ',
      },
      {
        key: 'D',
        text: 'Multicarrier OFDM inherently achieves a constant-envelope Peak-to-Average Power Ratio (PAPR) of 0 dB, eliminating RF power-amplifier linearity requirements',
        textNe: 'बहु–क्यारियर OFDM मा स्वाभाविक रूपमै शून्य (0 dB) PAPR हुने भएकाले RF पावर एम्प्लिफायरमा लिनियारिटी आवश्यक पर्दैन',
      },
    ],
    correct_options: ['A', 'B', 'C'],
    is_multi_select: true,
    explanation:
      '5G NR adopts Polar codes for short control blocks and LDPC for high-speed data (A), Massive MIMO beamforming focuses spatial energy and multiplies spectral efficiency (B), and Clock Gating + GAAFET nanosheets curb dynamic and leakage power in modern silicon (C). Conversely, OFDM exhibits *high* PAPR due to constructive subcarrier summation, requiring PA backoff or DFT-s-OFDM on uplink (D is false).',
    explanationNe:
      '5G NR मा कन्ट्रोलमा Polar र डाटामा LDPC कोड (A), Massive MIMO बिमफर्मिङ (B) र VLSI मा Clock Gating/GAAFET (C) सही छन्। OFDM मा बहु–क्यारियर जोडिँदा PAPR उच्च हुने भएकाले एम्प्लिफायर लिनियारिटी अत्यावश्यक हुन्छ (D गलत)।',
    difficulty: 'Hard',
    marks: 2,
    sourceTitle: 'NTC Level 7 Computer Engineering Syllabus — 5G NR & VLSI Systems',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
];
