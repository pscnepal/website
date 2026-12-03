import type { QuizQuestion } from '../../types/assessment';

const COMP_TECH_PHASE2_PDF =
  'https://psc.gov.np/site_uploads/course/20231110070338654dd5cad73731.pdf';

export const EXTRA_BATCH24_CURRENT_AFFAIRS_QUESTIONS: QuizQuestion[] = [
  {
    id: 'PSC-CA-901',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba / Environment target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-ENV',
    topic: 'Global Climate & Conservation Campaigns',
    subtopicId: 'CA-ENV-41',
    subtopic: 'Earth Hour (WWF Annual Lights-Off Movement Since 2007 Sydney)',
    question:
      'Launched in **Sydney, Australia in 2007** and coordinated worldwide by the **World Wide Fund for Nature (WWF)** to symbolize collective action on climate change and biodiversity loss, when is **Earth Hour** traditionally observed each year?',
    questionNe:
      'सन् २००७ मा अस्ट्रेलियाको सिड्नीबाट सुरु भई विश्व वन्यजन्तु कोष (**WWF**) द्वारा जलवायु परिवर्तन र जैविक विविधता संरक्षणार्थ हरेक वर्ष आयोजना गरिने **अर्थ आवर (Earth Hour)** सामान्यतया कहिले मनाइन्छ?',
    options: [
      { key: 'A', text: 'Last Saturday (occasionally second-last if Easter coincides) of **March**, switching off non-essential lights from 8:30–9:30 PM local time', textNe: '**मार्च महिनाको अन्तिम शनिबार** बेलुका ८:३० देखि ९:३० बजेसम्म अनावश्यक बत्ती निभाएर' },
      { key: 'B', text: 'First Sunday of January (12:00–1:00 PM)', textNe: 'जनवरीको पहिलो आइतबार दिउँसो १२ बजे' },
      { key: 'C', text: 'June 5 noon worldwide via synchronized solar eclipse', textNe: 'जुन ५ मध्यान्हमा' },
      { key: 'D', text: 'October 24 midnight UTC only', textNe: 'अक्टोबर २४ मध्यरातमा मात्र' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'WWF’s Earth Hour runs annually near the end of March (typically the last Saturday of March, 8:30–9:30 PM local time), uniting citizens, landmarks, and municipalities across 190+ countries.',
    explanationNe:
      'WWF को अगुवाइमा सन् २००७ देखि प्रत्येक वर्ष मार्च महिनाको अन्तिम शनिबार (स्थानीय समय राति ८:३०–९:३०) अनावश्यक बत्ती निभाई अर्थ आवर मनाउने गरिन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'WWF International — Earth Hour Global Campaign',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-902',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba / Inclusion target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-UN',
    topic: 'UN Human Rights & Indigenous Inclusion Dates',
    subtopicId: 'CA-UN-29',
    subtopic: 'International Day of the World’s Indigenous Peoples (August 9 — UNGA Res 49/214)',
    question:
      'Commemorating the first 1982 meeting of the UN Working Group on Indigenous Populations in Geneva, on which annual date is the **International Day of the World’s Indigenous Peoples** (widely celebrated across Nepal’s *Adivasi Janajati* communities) observed?',
    questionNe:
      'सन् १९८२ मा जेनेभामा सम्पन्न आदिवासी जनजाति कार्यसमूहको पहिलो बैठकको सम्झनामा संयुक्त राष्ट्र महासभा प्रस्ताव ४९/२१४ द्वारा घोषित **विश्व आदिवासी दिवस** प्रत्येक वर्ष कहिले मनाइन्छ?',
    options: [
      { key: 'A', text: 'February 21', textNe: 'फेब्रुअरी २१' },
      { key: 'B', text: 'August 9', textNe: 'अगस्ट ९' },
      { key: 'C', text: 'May 22', textNe: 'मे २२' },
      { key: 'D', text: 'December 10', textNe: 'डिसेम्बर १०' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Proclaimed by UNGA Resolution 49/214 in December 1994, August 9 is observed globally as International Day of the World’s Indigenous Peoples alongside UNDRIP (2007) and ILO Convention No. 169 (ratified by Nepal in 2007).',
    explanationNe:
      'संयुक्त राष्ट्र महासभाको प्रस्ताव ४९/२१४ अनुसार सन् १९९५ देखि प्रत्येक वर्ष अगस्ट ९ मा विश्व आदिवासी दिवस मनाइन्छ; नेपालले ILO महासन्धि नं. १६९ अनुमोदन समेत गरिसकेको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'UNGA Resolution 49/214 / UNPFII',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-903',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-LAB',
    topic: 'Global Labour Rights & ILO Heritage',
    subtopicId: 'CA-LAB-02',
    subtopic: 'International Workers’ Day / May Day (May 1 — 8-Hour Workday Heritage & ILO Constitution)',
    question:
      'Commemorating the 1886 Chicago eight-hour-workday struggle adopted by the International Socialist Congress (1889)—and legally recognized as a public holiday in Nepal—**International Workers’ Day (May Day)** falls on May 1; in which year was the **International Labour Organization (ILO)** itself established under the **Treaty of Versailles**?',
    questionNe:
      'सन् १८८६ को सिकागो आठ–घण्टे कार्यदिन आन्दोलनको स्मृतिमा मे १ का दिन **अन्तर्राष्ट्रिय श्रमिक दिवस (मे दिवस)** मनाइन्छ; श्रमिक अधिकारको विश्व संस्था **अन्तर्राष्ट्रिय श्रम सङ्गठन (ILO)** को स्थापना भर्साइ सन्धिअन्तर्गत कुन वर्ष भएको थियो?',
    options: [
      { key: 'A', text: '1905 AD', textNe: 'सन् १९०५' },
      { key: 'B', text: '1948 AD', textNe: 'सन् १९४८' },
      { key: 'C', text: '1919 AD (specialized UN agency since 1946; Nobel Peace Prize 1969)', textNe: 'सन् १९१९ (सन् १९४६ मा UN को विशिष्टीकृत निकाय र सन् १९६९ मा नोबेल शान्ति पुरस्कार)' },
      { key: 'D', text: '1961 AD', textNe: 'सन् १९६१' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Founded in 1919 by Part XIII of the Treaty of Versailles as an autonomous League of Nations body with a unique **tripartite** structure (governments, employers, workers), the ILO became the UN’s first specialized agency in 1946 and won the 1969 Nobel Peace Prize.',
    explanationNe:
      'भर्साइ सन्धिअन्तर्गत सन् १९१९ मा त्रिपक्षीय संरचना (सरकार, रोजगारदाता र श्रमिक) सहित स्थापित ILO सन् १९४६ मा संयुक्त राष्ट्रसङ्घको पहिलो विशिष्टीकृत निकाय बन्यो।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'International Labour Organization (ILO) Charter / Historical Reference',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-904',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Veterinary & Public Health target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-HLT',
    topic: 'Global Zoonotic Disease Control Observances',
    subtopicId: 'CA-HLT-20',
    subtopic: 'World Rabies Day (September 28 — Louis Pasteur Anniversary & "Zero by 30" Dog-Mediated Elimination)',
    question:
      'Aligned with WHO, WOAH, FAO, and GARC’s **"Zero by 30"** global strategy to end human deaths from dog-mediated rabies by 2030, on which annual date (the death anniversary of **Louis Pasteur**) is **World Rabies Day** observed?',
    questionNe:
      'सन् २०३० सम्म कुकुरको टोकाइबाट हुने मानव रेबिज मृत्यु शून्यमा झार्ने **"Zero by 30"** विश्व अभियानअन्तर्गत वैज्ञानिक **लुइस पाश्चर** को स्मृतिमा **विश्व रेबिज दिवस (World Rabies Day)** कहिले मनाइन्छ?',
    options: [
      { key: 'A', text: 'July 6 (First human rabies vaccine 1885)', textNe: 'जुलाई ६' },
      { key: 'B', text: 'November 14', textNe: 'नोभेम्बर १४' },
      { key: 'C', text: 'October 29', textNe: 'अक्टोबर २९' },
      { key: 'D', text: 'September 28', textNe: 'सेप्टेम्बर २८' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'World Rabies Day has been observed every September 28 since 2007, honoring Louis Pasteur (who developed the first effective rabies vaccine and died on September 28, 1895).',
    explanationNe:
      'रेबिजविरुद्धको खोप आविष्कारक लुइस पाश्चरको निधन भएको दिनको स्मरणमा सन् २००७ देखि प्रत्येक वर्ष सेप्टेम्बर २८ मा विश्व रेबिज दिवस मनाइन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'WHO / GARC — World Rabies Day & Zero by 30',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-905',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba / Public Health target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-HLT',
    topic: 'Global Public Health Observances',
    subtopicId: 'CA-HLT-21',
    subtopic: 'World Hemophilia Day (April 17) & World Suicide Prevention Day (September 10)',
    question:
      'Which pair of annual dates marks **World Hemophilia Day** (honoring World Federation of Hemophilia founder Frank Schnabel) and **World Suicide Prevention Day** (co-hosted by IASP and WHO)?',
    questionNe:
      '**विश्व हेमोफिलिया दिवस (World Hemophilia Day)** र WHO को सहकार्यमा मनाइने **विश्व आत्महत्या रोकथाम दिवस (World Suicide Prevention Day)** क्रमशः कुन–कुन मितिमा पर्दछन्?',
    options: [
      { key: 'A', text: 'April 17 (World Hemophilia Day) and September 10 (World Suicide Prevention Day)', textNe: 'अप्रिल १७ (विश्व हेमोफिलिया दिवस) र सेप्टेम्बर १० (विश्व आत्महत्या रोकथाम दिवस)' },
      { key: 'B', text: 'April 7 and October 10', textNe: 'अप्रिल ७ र अक्टोबर १०' },
      { key: 'C', text: 'May 8 and August 19', textNe: 'मे ८ र अगस्ट १९' },
      { key: 'D', text: 'June 19 and November 20', textNe: 'जुन १९ र नोभेम्बर २०' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'April 17 marks World Hemophilia Day (established 1989 on Frank Schnabel’s birthday), while September 10 has marked World Suicide Prevention Day since 2003.',
    explanationNe:
      'अप्रिल १७ मा विश्व हेमोफिलिया दिवस र सन् २००३ देखि प्रत्येक सेप्टेम्बर १० मा विश्व आत्महत्या रोकथाम दिवस मनाइन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'WFH / WHO & IASP Global Observances',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-906',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Ecology & Forestry target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-ENV',
    topic: 'UN Avian Flyway Conservation',
    subtopicId: 'CA-ENV-42',
    subtopic: 'World Migratory Bird Day (Second Saturday of May and October — CMS / AEWA / EAAF)',
    question:
      'Reflecting both spring northward and autumn southward avian flyway migrations (including Central Asian Flyway wetlands like Koshi Tappu and Jagdishpur), when is **World Migratory Bird Day** celebrated twice annually?',
    questionNe:
      'कोशी टप्पु र जगदीशपुर तालजस्ता सिमसारमा आउने फिरन्ते चराहरूको बसन्त र शरद बसाइँसराइको चक्रअनुसार वर्षमा **दुईपटक** मनाइने **विश्व फिरन्ते चरा दिवस (World Migratory Bird Day)** कहिले पर्दछ?',
    options: [
      { key: 'A', text: 'First Monday of March and September', textNe: 'मार्च र सेप्टेम्बरको पहिलो सोमबार' },
      { key: 'B', text: 'Second Saturday of **May** and Second Saturday of **October**', textNe: '**मे महिनाको दोस्रो शनिबार** र **अक्टोबर महिनाको दोस्रो शनिबार**' },
      { key: 'C', text: 'Last Sunday of April and November', textNe: 'अप्रिल र नोभेम्बरको अन्तिम आइतबार' },
      { key: 'D', text: 'June 5 and December 5', textNe: 'जुन ५ र डिसेम्बर ५' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Organized under UNEP/CMS, AEWA, and Environment for the Americas, World Migratory Bird Day peaks twice yearly on the second Saturday of May and the second Saturday of October.',
    explanationNe:
      'विश्व फिरन्ते चरा दिवस प्रत्येक वर्ष वसन्त र शरद बसाइँसराइ याममा **मे र अक्टोबर महिनाको दोस्रो शनिबार** गरी दुईपटक मनाइन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'UNEP Convention on Migratory Species (CMS)',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-907',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Environment & Land Management target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-ENV',
    topic: 'UN Rio Conventions — UNCCD',
    subtopicId: 'CA-ENV-43',
    subtopic: 'World Day to Combat Desertification and Drought (June 17 — UNGA Res 49/115)',
    question:
      'Marking the 1994 Paris adoption of the **UN Convention to Combat Desertification (UNCCD)**—the sole legally binding international treaty linking environment and development to sustainable land management and **Land Degradation Neutrality (LDN)**—when is the **World Day to Combat Desertification and Drought** observed?',
    questionNe:
      'सन् १९९४ मा पेरिसमा **मरुभूमीकरणविरुद्धको संयुक्त राष्ट्रसङ्घीय महासन्धि (UNCCD)** पारित भएको दिनको सम्झनामा दिगो भू–व्यवस्थापनका लागि **विश्व मरुभूमीकरण तथा खडेरीविरुद्धको दिवस** प्रत्येक वर्ष कहिले मनाइन्छ?',
    options: [
      { key: 'A', text: 'April 22', textNe: 'अप्रिल २२' },
      { key: 'B', text: 'September 16', textNe: 'सेप्टेम्बर १६' },
      { key: 'C', text: 'June 17', textNe: 'जुन १७' },
      { key: 'D', text: 'December 5', textNe: 'डिसेम्बर ५' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'UNGA Resolution 49/115 designated June 17 (adoption date of UNCCD in 1994) as the World Day to Combat Desertification and Drought; Nepal is an active Party focusing on Chure/hills degradation.',
    explanationNe:
      'सन् १९९४ जुन १७ मा UNCCD महासन्धि अपनाइएको दिनको सम्मानमा संयुक्त राष्ट्र महासभा प्रस्ताव ४९/११५ अनुसार प्रत्येक वर्ष जुन १७ मा विश्व मरुभूमीकरण तथा खडेरीविरुद्धको दिवस मनाइन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'UNCCD / UNGA Resolution 49/115',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-908',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Ecology & Global Policy target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-ENV',
    topic: 'Convention on Biological Diversity & Global 30×30 Target',
    subtopicId: 'CA-ENV-44',
    subtopic: 'International Day for Biological Diversity (May 22) & Kunming–Montreal GBF "30×30" Target',
    question:
      'Shifted from December 29 to commemorate the May 22, 1992 Nairobi adoption of the **Convention on Biological Diversity (CBD)** text, the **International Day for Biological Diversity** is observed on **May 22**. Under CBD COP15’s historic **Kunming–Montreal Global Biodiversity Framework (GBF)**, Target 3 commits countries by **2030** to:',
    questionNe:
      'सन् १९९२ मे २२ मा नैरोबीमा **जैविक विविधता महासन्धि (CBD)** को पाठ पारित भएको स्मृतिमा मे २२ मा अन्तर्राष्ट्रिय जैविक विविधता दिवस मनाइन्छ। CBD COP15 मा पारित ऐतिहासिक **कुन्मिङ–मोन्ट्रियल विश्व जैविक विविधता ढाँचा (GBF)** को लक्ष्य ३ ("३०×३० लक्ष्य") ले सन् २०३० सम्म के हासिल गर्ने लक्ष्य राखेको छ?',
    options: [
      { key: 'A', text: 'Ban all hydroelectric reservoirs globally by 2030', textNe: 'सबै जलविद्युत् बाँध बन्द गर्ने' },
      { key: 'B', text: 'Eliminate National Biodiversity Strategies and Action Plans (NBSAPs)', textNe: 'राष्ट्रिय जैविक विविधता कार्ययोजना खारेज गर्ने' },
      { key: 'C', text: 'Reduce global protected areas below 10% for urban expansion', textNe: 'संरक्षित क्षेत्र १०% भन्दा तल झार्ने' },
      { key: 'D', text: 'Effectively conserve and manage at least **30% of Earth’s land, inland waters, coastal areas, and oceans** ("30×30" target) alongside restoring ≥30% of degraded ecosystems', textNe: 'सन् २०३० सम्म पृथ्वीको कम्तीमा **३० प्रतिशत स्थल, आन्तरिक जलस्रोत, तटीय र सामुद्रिक क्षेत्र** प्रभावकारी संरक्षणअन्तर्गत ल्याउने ("३०×३० लक्ष्य") र ≥३०% ह्रास भएको पारिस्थितिकी पुनर्स्थापना गर्ने' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Adopted at CBD COP15 in December 2022, the Kunming–Montreal Global Biodiversity Framework centers on **4 Goals and 23 Targets**—flagship **Target 3 ("30×30")** pledging conservation of ≥30% of terrestrial, inland-water, and marine ecosystems by 2030 while respecting Indigenous rights.',
    explanationNe:
      'सन् २०२२ डिसेम्बरमा पारित कुन्मिङ–मोन्ट्रियल GBF (४ लक्ष्य र २३ टार्गेट) को प्रमुख लक्ष्य ३ ले सन् २०३० सम्म विश्वका कम्तीमा ३०% स्थल, आन्तरिक जल र समुद्री क्षेत्र संरक्षण गर्ने लक्ष्य राखेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'CBD Secretariat — Kunming–Montreal GBF (COP15)',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-909',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Climate & Coastal Ecology target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-ENV',
    topic: 'UNESCO Coastal Ecosystem Observances',
    subtopicId: 'CA-ENV-45',
    subtopic: 'International Day for the Conservation of the Mangrove Ecosystem (July 26 — UNESCO)',
    question:
      'Adopted by UNESCO’s General Conference in 2015 to safeguard vital "blue carbon" coastal buffers against storm surges and coastal erosion, when is the **International Day for the Conservation of the Mangrove Ecosystem** observed?',
    questionNe:
      '"ब्लु कार्बन" भण्डारण र समुद्री आँधी–बेहरीबाट तटीय रक्षा गर्ने म्यानग्रोभ पारिस्थितिकी संरक्षणका लागि UNESCO ले सन् २०१५ देखि घोषणा गरेको **अन्तर्राष्ट्रिय म्यानग्रोभ संरक्षण दिवस** प्रत्येक वर्ष कहिले मनाइन्छ?',
    options: [
      { key: 'A', text: 'July 26', textNe: 'जुलाई २६' },
      { key: 'B', text: 'June 8', textNe: 'जुन ८' },
      { key: 'C', text: 'March 3', textNe: 'मार्च ३' },
      { key: 'D', text: 'September 29', textNe: 'सेप्टेम्बर २९' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Proclaimed by the UNESCO General Conference in 2015, July 26 celebrates mangrove forests (honoring activists like Hayhow Daniel Nanoto) for storing up to several times more soil carbon per hectare than terrestrial forests.',
    explanationNe:
      'UNESCO महासम्मेलनले सन् २०१५ मा तटीय म्यानग्रोभ जङ्गल संरक्षणार्थ प्रत्येक वर्ष जुलाई २६ लाई अन्तर्राष्ट्रिय म्यानग्रोभ पारिस्थितिकी संरक्षण दिवसका रूपमा घोषणा गरेको हो।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'UNESCO — International Day for the Conservation of the Mangrove Ecosystem',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-910',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Environment & Urban Health target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-ENV',
    topic: 'UNEP Atmospheric Health Observances',
    subtopicId: 'CA-ENV-46',
    subtopic: 'International Day of Clean Air for blue skies (September 7 — UNGA Res 74/212)',
    question:
      'Especially pertinent to Kathmandu Valley and South Asian winter PM2.5 inversion episodes, UN General Assembly Resolution 74/212 (2019) designated which annual date as the **International Day of Clean Air for blue skies**?',
    questionNe:
      'काठमाडौँ उपत्यका र दक्षिण एसियाको वायु प्रदूषण तथा PM2.5 चुनौतीसँग सान्दर्भिक **अन्तर्राष्ट्रिय स्वच्छ वायु तथा नीलो आकाश दिवस (International Day of Clean Air for blue skies)** संयुक्त राष्ट्र महासभा प्रस्ताव ७४/२१२ अनुसार कहिले मनाइन्छ?',
    options: [
      { key: 'A', text: 'April 22', textNe: 'अप्रिल २२' },
      { key: 'B', text: 'September 7', textNe: 'सेप्टेम्बर ७' },
      { key: 'C', text: 'July 11', textNe: 'जुलाई ११' },
      { key: 'D', text: 'November 12', textNe: 'नोभेम्बर १२' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Led globally by UNEP following the Republic of Korea’s initiative at the 2019 Climate Action Summit, UNGA Resolution 74/212 established September 7 (first celebrated in 2020) as the International Day of Clean Air for blue skies.',
    explanationNe:
      'संयुक्त राष्ट्र महासभाको प्रस्ताव ७४/२१२ अनुसार UNEP को समन्वयमा सन् २०२० देखि प्रत्येक वर्ष सेप्टेम्बर ७ मा अन्तर्राष्ट्रिय स्वच्छ वायु दिवस मनाइँदै आएको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'UNEP / UNGA Resolution 74/212',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-911',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Governance & Political Science target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-UN',
    topic: 'UN Democratic Governance Observances',
    subtopicId: 'CA-UN-30',
    subtopic: 'International Day of Democracy (September 15 — UNGA Res 62/7 / Universal Declaration on Democracy)',
    question:
      'Marking the 1997 adoption of the **Universal Declaration on Democracy** by the **Inter-Parliamentary Union (IPU)**, UN General Assembly Resolution 62/7 (2007) declared which date as the **International Day of Democracy**?',
    questionNe:
      'अन्तर–संसदीय सङ्घ (IPU) ले सन् १९९७ मा लोकतन्त्रसम्बन्धी विश्वव्यापी घोषणापत्र पारित गरेको दिनको सम्मानमा संयुक्त राष्ट्र महासभा प्रस्ताव ६२/७ अनुसार **अन्तर्राष्ट्रिय लोकतन्त्र दिवस** कहिले मनाइन्छ?',
    options: [
      { key: 'A', text: 'May 3 (World Press Freedom Day)', textNe: 'मे ३' },
      { key: 'B', text: 'November 21', textNe: 'नोभेम्बर २१' },
      { key: 'C', text: 'September 15', textNe: 'सेप्टेम्बर १५' },
      { key: 'D', text: 'December 10', textNe: 'डिसेम्बर १०' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Adopted by UNGA Resolution 62/7 in November 2007 (proposed around the IPU’s September 15, 1997 declaration in Cairo), International Day of Democracy is marked every September 15.',
    explanationNe:
      'सन् १९९७ सेप्टेम्बर १५ को IPU लोकतन्त्र घोषणापत्रको सम्झनामा संयुक्त राष्ट्रसङ्घले सन् २००८ देखि प्रत्येक सेप्टेम्बर १५ मा अन्तर्राष्ट्रिय लोकतन्त्र दिवस मनाउने गरेको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'UNGA Resolution 62/7 / Inter-Parliamentary Union',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-912',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / International Law & Diplomacy target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-INT',
    topic: 'International Maritime & Biodiversity Treaties',
    subtopicId: 'CA-INT-18',
    subtopic: 'UN High Seas Treaty (BBNJ Agreement, 2023) Under UNCLOS for Areas Beyond National Jurisdiction',
    question:
      'Formally adopted at the United Nations in **June 2023** after nearly two decades of negotiations as the third implementing agreement under **UNCLOS**, what landmark environmental regime does the **BBNJ Agreement ("High Seas Treaty")** establish?',
    questionNe:
      'करिब दुई दशकको वार्तापछि सन् २०२३ जुनमा संयुक्त राष्ट्रसङ्घीय समुद्री कानुन महासन्धि (**UNCLOS**) अन्तर्गत तेस्रो कार्यान्वयन सम्झौताका रूपमा पारित **"उच्च सागर सन्धि" (BBNJ Agreement)** ले मुख्यतः के व्यवस्था गर्दछ?',
    options: [
      { key: 'A', text: 'Permits coastal states to annex 100% of mid-ocean international seabed trenches unilaterally', textNe: 'तटीय राष्ट्रले मध्य–महासागर एकलौटी कब्जा गर्न पाउने' },
      { key: 'B', text: 'Applies solely to landlocked freshwater Himalayan glacial lakes', textNe: 'केवल भूपरिवेष्टित हिमाली तालहरूमा मात्र लागू हुने' },
      { key: 'C', text: 'Bans commercial shipping through the Suez and Panama Canals permanently', textNe: 'सुएज र पनामा नहरमा व्यावसायिक पानीजहाज पूर्णतः रोक्ने' },
      { key: 'D', text: 'Establishes a legally binding framework to conserve and sustainably use **marine biological diversity in Areas Beyond National Jurisdiction (ABNJ — ~two-thirds of the ocean)**, including Marine Protected Areas, environmental impact assessments, and fair **marine genetic resource** benefit sharing', textNe: 'राष्ट्रिय क्षेत्राधिकारभन्दा बाहिरका महासागर (**ABNJ — विश्व महासागरको झन्डै दुई–तिहाइ भाग**) मा समुद्री जैविक विविधताको संरक्षण, सामुद्रिक संरक्षित क्षेत्र, वातावरणीय प्रभाव मूल्याङ्कन र **समुद्री आनुवंशिक स्रोत** को समतामूलक लाभ बाँडफाँड गर्ने बाध्यकारी कानुनी ढाँचा' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Covering the nearly 64% of global ocean surface lying beyond national 200-nautical-mile EEZs, the **BBNJ Agreement** (Biodiversity Beyond National Jurisdiction) creates mechanisms for High Seas Marine Protected Areas (supporting the 30×30 goal), EIAs, capacity building, and equitable sharing of marine genetic resources—with landlocked countries like Nepal also eligible to participate under UNCLOS Part X–XI solidarity.',
    explanationNe:
      'BBNJ ("High Seas Treaty", जुन २०२३) ले तटीय राष्ट्रको २०० नटिकल माइल EEZ बाहिरको खुला महासागरमा समुद्री संरक्षित क्षेत्र स्थापना, EIA र समुद्री आनुवंशिक स्रोतको लाभ बाँडफाँड नियमन गर्दछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'United Nations — BBNJ Agreement (UNCLOS 2023)',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-913',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / International Trade & Climate Economics target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-ECON',
    topic: 'Global Carbon Border Policy — EU CBAM',
    subtopicId: 'CA-ECON-14',
    subtopic: 'EU Carbon Border Adjustment Mechanism (CBAM) Targeting Carbon Leakage in 6 Energy-Intensive Sectors',
    question:
      'Entering its transitional reporting phase in October 2023 ahead of full financial certificate enforcement from **January 2026**, what is the primary economic objective and sectoral scope of the European Union’s **Carbon Border Adjustment Mechanism (CBAM)**?',
    questionNe:
      'सन् २०२३ अक्टोबरदेखि सङ्क्रमणकालीन रिपोर्टिङ सुरु भई **२०२६ जनवरी** देखि पूर्ण वित्तीय शुल्क लागू हुने युरोपेली सङ्घको **कार्बन सीमा समायोजन संयन्त्र (EU CBAM)** को मुख्य उद्देश्य र समेटिएका क्षेत्रहरू के–के हुन्?',
    options: [
      { key: 'A', text: 'Prevents **"carbon leakage"** by equalizing embedded carbon pricing between EU domestic producers (EU ETS) and non-EU imports across **6 carbon-intensive goods: cement, iron & steel, aluminum, fertilizers, electricity, and hydrogen**', textNe: 'EU आन्तरिक उत्पादक र आयातित वस्तुबीच कार्बन मूल्य बराबरी गरी **"कार्बन लिकेज" रोक्न सिमेन्ट, फलाम तथा स्टिल, आल्मुनियम, रासायनिक मल, विद्युत् र हाइड्रोजन** गरी ६ क्षेत्रका आयातमा कार्बन शुल्क समायोजन गर्ने' },
      { key: 'B', text: 'Subsidizes imported fossil coal inside European power plants indefinitely', textNe: 'युरोपमा कोइला आयातलाई अनन्त अनुदान दिने' },
      { key: 'C', text: 'Eliminates all VAT taxes on European luxury automobiles exclusively', textNe: 'युरोपेली विलासी गाडीको भ्याट हटाउने मात्र' },
      { key: 'D', text: 'Replaces WTO customs valuation rules for agricultural tea and cardamom only', textNe: 'केवल चिया र अलैँचीको भन्सार मूल्याङ्कन बदल्ने' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Regulation (EU) 2023/956 (CBAM) addresses "carbon leakage" (firms relocating heavy production to countries with looser climate pricing) as free EU ETS allowances phase out over 2026–2034, initially pricing embedded emissions on **cement, iron/steel, aluminum, fertilizers, electricity, and hydrogen**.',
    explanationNe:
      'EU CBAM (Regulation 2023/956) ले युरोप बाहिरबाट आयात हुने सिमेन्ट, स्टिल/फलाम, आल्मुनियम, मल, विद्युत् र हाइड्रोजनमा निहित कार्बन उत्सर्जन बराबर शुल्क लगाएर "कार्बन लिकेज" रोक्दछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'European Commission — CBAM Regulation (EU) 2023/956',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-914',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Infrastructure & Energy target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-INF',
    topic: 'Nepal Storage Hydropower Projects',
    subtopicId: 'CA-INF-12',
    subtopic: 'Tanahu Hydropower Project (140 MW Storage on Seti River, Concrete-Faced Gravity Dam & ADB/JICA/EIB)',
    question:
      'Under construction along the **Seti River** near Damauli in Tanahu District as one of Nepal’s rare **peaking/storage reservoir** plants after Kulekhani—co-financed by **ADB, JICA, EIB**, and the Government of Nepal/NEA—what is the installed generating capacity of the **Tanahu Hydropower Project**?',
    questionNe:
      'कुलेखानीपछिको नेपालको दुर्लभ **जलाशययुक्त (Storage/Reservoir)** आयोजनाका रूपमा तनहुँको **सेती नदी** मा नेपाल सरकार/NEA सँगै **ADB, JICA र EIB** को सहुलियत ऋण सहयोगमा निर्माणाधीन **तनहुँ जलविद्युत् आयोजना** को जडित क्षमता कति मेगावाट हो?',
    options: [
      { key: 'A', text: '82 MW', textNe: '८२ मेगावाट' },
      { key: 'B', text: '140 MW', textNe: '१४० मेगावाट' },
      { key: 'C', text: '216 MW', textNe: '२१६ मेगावाट' },
      { key: 'D', text: '456 MW', textNe: '४५६ मेगावाट' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Executed by Tanahu Hydropower Limited (an NEA subsidiary), the **140 MW** Tanahu Storage Hydropower Project features a 140-meter-high concrete gravity dam on the Seti River (paired downstream with the planned 126 MW Lower Seti project) to supply dry-season winter peaking power.',
    explanationNe:
      'नेपाल विद्युत् प्राधिकरणको सहायक कम्पनी तनहुँ हाइड्रोपावर लिमिटेडद्वारा सेती नदीमा १४० मिटर अग्लो बाँधसहित निर्माणाधीन **१४० मेगावाट** को जलाशययुक्त आयोजनाले हिउँदयामको पिक लोड सन्तुलनमा महत्त्वपूर्ण योगदान दिनेछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Nepal Electricity Authority / Tanahu Hydropower Limited Profile',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-915',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Trade & Logistics target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-INF',
    topic: 'Cross-Border Customs & Dry Ports of Nepal',
    subtopicId: 'CA-INF-13',
    subtopic: 'Birgunj–Biratnagar–Nepalgunj–Bhairahawa Integrated Check Posts (ICPs) & Sirsiya Rail-Linked Dry Port',
    question:
      'Administered under the **Nepal Intermodal Transport Development Board (NITDB)** to streamline customs, immigration, and cargo clearance along the Indian border, which facility is Nepal’s **only broad-gauge railway-connected Inland Clearance Depot (Dry Port)**—distinct from road-based **ICPs** operationalized in **Birgunj, Biratnagar, Nepalgunj**, and under development at **Bhairahawa / Dodhara–Chandani**?',
    questionNe:
      'नेपाल इन्टरमोडल यातायात विकास समिति (**NITDB**) अन्तर्गत सञ्चालित सीमापार व्यापार पूर्वाधारहरूमध्ये नेपालको **एकमात्र ब्रोडगेज रेलमार्गसँग जोडिएको सुक्खा बन्दरगाह (ICD)** कुन हो (जुन वीरगन्ज, विराटनगर र नेपालगन्जका सडक–आधारित एकीकृत जाँच चौकी ICP भन्दा फरक छ)?',
    options: [
      { key: 'A', text: 'Tatopani Dry Port (Sindhupalchok)', textNe: 'तातोपानी सुक्खा बन्दरगाह' },
      { key: 'B', text: 'Chobhar Dry Port (Kathmandu)', textNe: 'चोभार सुक्खा बन्दरगाह (काठमाडौँ)' },
      { key: 'C', text: 'Sirsiya Inland Clearance Depot (ICD), Birgunj (connected to Indian Railways via Raxaul)', textNe: 'सिर्सिया सुक्खा बन्दरगाह (ICD), वीरगन्ज (रक्सौल हुँदै भारतीय रेल सञ्जालमा आबद्ध)' },
      { key: 'D', text: 'Kakarbhitta ICD (Jhapa)', textNe: 'काँकडभिट्टा सुक्खा बन्दरगाह' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Built with World Bank assistance (operational since 2004), **Sirsiya ICD (Birgunj)** remains Nepal’s sole rail-linked dry port receiving containerized Indian Railways freight from Kolkata/Haldia/Visakhapatnam ports, complementing the modern Indian-assisted **ICPs** at Birgunj, Biratnagar, Nepalgunj (inaugurated 2023), and Bhairahawa/Dodhara–Chandani.',
    explanationNe:
      'सन् २००४ देखि सञ्चालित वीरगन्जको **सिर्सिया सुक्खा बन्दरगाह (ICD)** भारतीय ब्रोडगेज रेल सञ्जालसँग जोडिएको नेपालको एकमात्र रेलयुक्त सुक्खा बन्दरगाह हो; उता वीरगन्ज, विराटनगर र नेपालगन्जमा आधुनिक एकीकृत जाँच चौकी (ICP) सञ्चालनमा छन्।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Nepal Intermodal Transport Development Board (NITDB)',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-916',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Infrastructure & Energy Diplomacy target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-INF',
    topic: 'Cross-Border Petroleum Pipeline Network',
    subtopicId: 'CA-INF-14',
    subtopic: 'Siliguri–Jhapa (Charali) Petroleum Pipeline & Amlekhgunj–Lothar (Chitwan) Extension Agreement',
    question:
      'Building on South Asia’s first cross-border petroleum pipeline (Motihari–Amlekhgunj, 69 km inaugurated in 2019), which **two major new cross-border/domestic petroleum pipeline projects** did **Nepal Oil Corporation (NOC)** and **Indian Oil Corporation (IOC)** agree to build under joint G2G/B2B frameworks (signed Oct 2024)?',
    questionNe:
      'दक्षिण एसियाकै पहिलो सीमापार पेट्रोलियम पाइपलाइन (मोतिहारी–अमलेखगन्ज) को सफलतापछि नेपाल आयल निगम (**NOC**) र इन्डियन आयल कर्पोरेसन (**IOC**) बीच सन् २०२४ अक्टोबरमा निर्माण सम्झौता भएका **दुई प्रमुख नयाँ पाइपलाइन परियोजना** कुन–कुन हुन्?',
    options: [
      { key: 'A', text: 'Dhangadhi–Dadeldhura and Mustang–Korala pipelines', textNe: 'धनगढी–डडेल्धुरा र मुस्ताङ–कोरला पाइपलाइन' },
      { key: 'B', text: 'Pokhara–Humla LPG pipeline exclusively', textNe: 'पोखरा–हुम्ला एलपीजी पाइपलाइन मात्र' },
      { key: 'C', text: 'Kerung–Lukla and Janakpur–Everest aviation fuel pipelines', textNe: 'केरुङ–लुक्ला र जनकपुर–सगरमाथा पाइपलाइन' },
      { key: 'D', text: '**Siliguri (India)–Jhapa (Charali)** ~50 km cross-border pipeline AND **Amlekhgunj–Lothar (Chitwan)** ~62 km extension (plus greenfield storage terminals)', textNe: '**सिलिगुडी (भारत)–झापा (चारआली)** ~५० कि.मि. सीमापार पाइपलाइन र **अमलेखगन्ज–लोथर (चितवन)** ~६२ कि.मि. विस्तार पाइपलाइन (भण्डारण टर्मिनलसहित)' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'On October 3, 2024, NOC and IOC signed the B2B implementation agreement to construct the **Siliguri–Charali (Jhapa)** cross-border pipeline (supplying eastern Nepal) and extend the **Amlekhgunj line to Lothar (Chitwan)** (62 km) with modern storage depots.',
    explanationNe:
      'सन् २०२४ अक्टोबर ३ मा NOC र IOC बीच पूर्वी नेपाल लक्षित **सिलिगुडी–चारआली (झापा)** पाइपलाइन तथा **अमलेखगन्ज–लोथर (चितवन)** विस्तार पाइपलाइन र भण्डारण टर्मिनल निर्माण गर्ने सम्झौता भएको हो।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Nepal Oil Corporation (NOC) / MoICS Bilateral Energy Briefs',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-917',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Environment & Biotechnology Law target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-ENV',
    topic: 'CBD Supplementary Protocols — Nagoya & Cartagena',
    subtopicId: 'CA-ENV-47',
    subtopic: 'Cartagena Protocol on Biosafety (LMOs, 2000/2003) & Nagoya Protocol on Access & Benefit Sharing (2010/2014)',
    question:
      'Operating as the two legally binding supplementary protocols under the **Convention on Biological Diversity (CBD)**, what distinct subjects do the **Cartagena Protocol (2000)** and the **Nagoya Protocol (2010)** respectively govern?',
    questionNe:
      'जैविक विविधता महासन्धि (**CBD**) अन्तर्गतका दुई बाध्यकारी पूरक प्रोटोकलहरू **कार्टाजेना प्रोटोकल (२०००)** र **नागोया प्रोटोकल (२०१०)** ले क्रमशः कुन विषय नियमन गर्दछन्?',
    options: [
      {
        key: 'A',
        text: '**Cartagena Protocol on Biosafety** governs safe transboundary movement/handling of **Living Modified Organisms (LMOs / GMOs)** via the Precautionary Principle & Advance Informed Agreement; **Nagoya Protocol on ABS** guarantees fair **Access and Benefit-Sharing** from genetic resources & traditional knowledge',
        textNe: '**कार्टाजेना प्रोटोकल** ले जैविक सुरक्षा (आनुवंशिक रूपमा परिवर्तित जीव **LMOs/GMOs** को सुरक्षित सीमापार ओसारपसार) र **नागोया प्रोटोकल** ले आनुवंशिक स्रोत तथा परम्परागत ज्ञानको पहुँच र न्यायपूर्ण लाभ बाँडफाँड (**ABS**) नियमन गर्दछन्',
      },
      {
        key: 'B',
        text: 'Cartagena regulates greenhouse HFC refrigerants; Nagoya governs deep-sea oil rigs',
        textNe: 'कार्टाजेनाले HFC ग्यास र नागोयाले समुद्री तेल खानी नियमन गर्छ',
      },
      {
        key: 'C',
        text: 'Both regulate exclusively migratory Arctic polar bears',
        textNe: 'दुवैले केवल ध्रुवीय भालु संरक्षण मात्र समेट्छन्',
      },
      {
        key: 'D',
        text: 'Cartagena bans all botanical gardens while Nagoya sets nuclear disarmament caps',
        textNe: 'कार्टाजेनाले वनस्पति उद्यान र नागोयाले आणविक हतियार नियमन गर्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Adopted in 2000 (force 2003), the **Cartagena Protocol on Biosafety** safeguards biodiversity from biotechnology Living Modified Organisms (LMOs). Adopted in 2010 (force 2014; Nepal acceded in 2018), the **Nagoya Protocol on Access and Benefit-Sharing (ABS)** combats biopiracy by ensuring equitable returns to biodiversity-rich communities.',
    explanationNe:
      'सन् २००० को **कार्टाजेना प्रोटोकल** ले LMO/GMO बाट जैविक सुरक्षा र सन् २०१० को **नागोया प्रोटोकल** (नेपाल सन् २०१८ मा पक्ष राष्ट्र) ले आनुवंशिक स्रोत तथा परम्परागत ज्ञानको न्यायपूर्ण लाभ बाँडफाँड (ABS) सुनिश्चित गर्दछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'UNEP CBD Secretariat — Cartagena & Nagoya Protocols',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-918',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Finance, Culture & General Knowledge target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-NAT',
    topic: 'Nepal Digital Payment, Mountaineering & Heritage Governance (Multi-Select)',
    subtopicId: 'CA-NAT-20',
    subtopic: 'RTGS Nepal (NRB), Kami Rita Sherpa Record & Pashupati Area Development Trust (PADT)',
    question:
      '**[Multi-Select]** Select all **THREE** statements that are factually true about Nepal’s financial infrastructure, Himalayan mountaineering milestones, and heritage administration.',
    questionNe:
      '**[बहु–छनोट]** नेपालको वित्तीय भुक्तानी प्रणाली, हिमाल आरोहण कीर्तिमान र सम्पदा व्यवस्थापनसम्बन्धी निम्नमध्ये कुन **तीन** कथनहरू तथ्यगत रूपमा सही छन्?',
    options: [
      {
        key: 'A',
        text: 'Operated by **Nepal Rastra Bank (NRB)** since Bhadra 2076 BS (September 2019), **RTGS Nepal (Real Time Gross Settlement)** settles high-value urgent interbank transactions individually and irrevocably in real time',
        textNe: 'वि.सं. २०७६ भदौदेखि **नेपाल राष्ट्र बैंक** द्वारा सञ्चालित **RTGS प्रणाली** ले उच्च मूल्यका अन्तर–बैंक भुक्तानीहरू वास्तविक समयमा एक–एक गरी तत्काल फस्र्यौट गर्दछ',
      },
      {
        key: 'B',
        text: 'Mountaineer **Kami Rita Sherpa** holds the all-time Guinness World Record for the most **Mount Everest (8,848.86 m)** summits (surpassing 30 career ascents by May 2024)',
        textNe: 'पर्वतारोही **कामी रिता शेर्पा** ले सन् २०२४ मे सम्ममा ३० पटक सगरमाथा आरोहण पार गर्दै सर्वाधिक पटक **सगरमाथा** चुम्ने विश्व कीर्तिमान कायम राखेका छन्',
      },
      {
        key: 'C',
        text: 'The **Pashupati Area Development Trust (PADT / पशुपति क्षेत्र विकास कोष)** manages and conserves Nepal’s UNESCO-listed Pashupatinath sacred heritage zone under statutory law (2044 BS Act)',
        textNe: '**पशुपति क्षेत्र विकास कोष** (ऐन २०४४) ले UNESCO विश्व सम्पदा सूचीकृत पशुपति क्षेत्रको संरक्षण, विकास र व्यवस्थापन गर्दछ',
      },
      {
        key: 'D',
        text: '**Pokhara Regional International Airport** and **Gautam Buddha International Airport** were both inaugurated before 1995 AD alongside Tribhuvan International Airport',
        textNe: 'पोखरा अन्तर्राष्ट्रिय विमानस्थल र गौतम बुद्ध अन्तर्राष्ट्रिय विमानस्थल दुवै सन् १९९५ अगावै सञ्चालनमा आइसकेका थिए',
      },
    ],
    correct_options: ['A', 'B', 'C'],
    is_multi_select: true,
    explanation:
      'Statements A (NRB RTGS since 2076 BS), B (Kami Rita Sherpa surpassing 30 Everest summits), and C (PADT statutory heritage conservation) are accurate. Option D is false: Gautam Buddha International Airport (Bhairahawa) opened in May 2022 (Jestha 2079 BS) and Pokhara International Airport opened on January 1, 2023 (Poush 17, 2079 BS).',
    explanationNe:
      'कथन A (राष्ट्र बैंकको RTGS), B (कामी रिता शेर्पाको ३०+ सगरमाथा आरोहण कीर्तिमान) र C (पशुपति क्षेत्र विकास कोष) सही हुन्; भैरहवा र पोखरा अन्तर्राष्ट्रिय विमानस्थल क्रमशः २०७९ जेठ र २०७९ पुस १७ मा मात्र उद्घाटन भएकाले D गलत छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Nepal Rastra Bank / Ministry of Culture, Tourism & Civil Aviation',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
];

export const EXTRA_BATCH24_NTC_QUESTIONS: QuizQuestion[] = [
  {
    id: 'NTC-L7-411',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Core IP Routing Architecture',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'NET-RTR',
    topic: 'Large-Scale iBGP Scaling — BGP Confederations (RFC 5065)',
    subtopicId: 'NET-RTR-10',
    subtopic: 'Member-AS Sub-AS Division, AS_CONFED_SEQUENCE Stripping & Comparison With Route Reflectors',
    question:
      'As an alternative to Route Reflectors (RFC 4456) for eliminating the $O(n^2)$ iBGP full-mesh requirement across a large carrier Autonomous System, how do **BGP Confederations (RFC 5065)** operate?',
    questionNe:
      'ठूला टेलिकम नेटवर्कमा $O(n^2)$ iBGP फुल–मेश हटाउन राउट रिफ्लेक्टरको विकल्पका रूपमा प्रयोग गरिने **BGP कन्फेडेरेसन (RFC 5065)** ले कसरी कार्य गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'Exposes all internal private sub-ASNs permanently to external Internet peers inside `AS_PATH`',
        textNe: 'आन्तरिक निजी sub-ASN हरू बाह्य इन्टरनेट पियरलाई सधैँ देखिने गरी `AS_PATH` मा पठाउँछ',
      },
      {
        key: 'B',
        text: 'Divides one public AS into smaller internal **Member-ASes** (using private ASNs 64512–65534); routers run full-mesh iBGP *only* inside their Member-AS and use **confederation eBGP** between Member-ASes while **preserving `NEXT_HOP`, `LOCAL_PREF`, and `MED`**—and stripping `AS_CONFED_SEQUENCE` before exiting to true external eBGP peers',
        textNe: 'एउटा ठूलो पब्लिक AS लाई साना आन्तरिक **Member-AS** हरूमा विभाजन गरी भित्र मात्र iBGP फुल–मेश चलाउँछ; Member-AS हरूबीच **कन्फेडेरेसन eBGP** बाट `LOCAL_PREF`, `MED` र `NEXT_HOP` सुरक्षित राखी बाह्य eBGP मा पठाउँदा आन्तरिक कन्फेडेरेसन खण्ड हटाइन्छ',
      },
      {
        key: 'C',
        text: 'Replaces BGP TCP port 179 with RIPv2 UDP broadcasts across AS boundaries',
        textNe: 'BGP TCP पोर्ट १७९ लाई RIPv2 UDP ब्रोडकास्टले विस्थापित गर्छ',
      },
      {
        key: 'D',
        text: 'Prevents running OSPF or IS-IS inside each Member-AS',
        textNe: 'प्रत्येक Member-AS भित्र OSPF वा IS-IS चलाउन दिँदैन',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'BGP Confederations (RFC 5065) break a massive AS into smaller Member-ASes running separate IGPs or full-mesh iBGP. Inter-member-AS sessions behave like eBGP for loop detection (`AS_CONFED_SEQUENCE`) yet preserve internal `NEXT_HOP`, `LOCAL_PREF`, and `MED`, while true external eBGP speakers see only the single Confederation Identifier ASN.',
    explanationNe:
      'BGP कन्फेडेरेसनले ठूलो AS लाई भित्र साना Member-AS मा बाँडेर iBGP मेश घटाउँछ, भित्र `LOCAL_PREF`/`MED`/`NEXT_HOP` जोगाउँछ र बाह्य संसारमा एउटै सार्वजनिक AS मात्र देखाउँछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'IETF RFC 5065 — Autonomous System Confederations for BGP',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-412',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Core IP & BGP Operational Stability',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'NET-RTR',
    topic: 'BGP Route Flap Dampening (RFC 2439 / RFC 7196)',
    subtopicId: 'NET-RTR-11',
    subtopic: 'Penalty Accumulation, Suppress/Reuse Thresholds & Why Modern Operators Tune or Avoid Aggressive RFD',
    question:
      'What mechanism does **BGP Route Flap Dampening (RFD, RFC 2439)** use to shield global DFZ routers from unstable oscillating prefixes—and why did later operational best practices (RIPE-378 / RFC 7196) warn against enabling default RFD thresholds aggressively?',
    questionNe:
      'बारम्बार आउने–जाने (Flapping) अस्थिर मार्गबाट BGP राउटरको CPU जोगाउन **BGP Route Flap Dampening (RFD)** ले कसरी काम गर्छ र आधुनिक नेटवर्कमा पुराना कडा थ्रेसहोल्डहरू किन खतरनाक मानिन्छन्?',
    options: [
      {
        key: 'A',
        text: 'RFD accelerates route convergence down to 1 millisecond by flooding duplicate withdrawals',
        textNe: 'RFD ले डुप्लिकेट सन्देश फैलाएर १ मिलिसेकेन्डमै कन्भर्जेन्स गराउँछ',
      },
      {
        key: 'B',
        text: 'RFD permanently deletes all IPv6 prefixes from BGP RIBs after 1 packet drop',
        textNe: 'RFD ले १ प्याकेट खस्नासाथ सबै IPv6 प्रिफिक्स सधैँका लागि मेटाउँछ',
      },
      {
        key: 'C',
        text: 'It assigns a **penalty** (+1000 per withdrawal) that decays exponentially by a **half-life**; once crossing a **Suppress Limit**, the route is hidden until penalty drops below a **Reuse Limit**. Yet default RFD was found harmful because normal **BGP path-hunting** triggers false penalties on stable prefixes during single distant outages',
        textNe: 'प्रत्येक रुट फिर्तामा **पेनाल्टी** थपिन्छ र **हाफ–लाइफ** अनुसार घट्छ; **Suppress Limit** नाघेमा मार्ग लुकाइन्छ र **Reuse Limit** तल झरेपछि मात्र पुनः खुलाइन्छ। तर सामान्य **BGP Path-Hunting** का कारण स्थिर प्रिफिक्ससमेत लामो समय ब्लक हुने भएकाले पुराना कडा मानहरू हानिकारक साबित भए',
      },
      {
        key: 'D',
        text: 'RFD operates strictly on Ethernet switches to shut down Spanning Tree ports',
        textNe: 'RFD केवल इथरनेट स्विचमा STP पोर्ट बन्द गर्न प्रयोग हुन्छ',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'In RFD, flapping updates accumulate penalty points (+1000 withdrawal, +500 attribute change) decaying exponentially over `half-life` (15 min default), suppressing advertisement beyond `suppress` (2000) until dropping below `reuse` (750) up to `max-suppress` (60 min). Research (Mao et al. / RIPE) showed single legitimate upstream failures spark cascading AS_PATH hunting updates that trigger unfair hour-long blackholing—prompting RFC 7196’s raised thresholds or disabling RFD.',
    explanationNe:
      'RFD ले बारम्बार फ्ल्याप हुने मार्गलाई पेनाल्टी र Suppress/Reuse सीमाले दमन गर्छ। तर सामान्य BGP Path-Hunting कै कारण वैध मार्गहरूसमेत अनावश्यक ब्ल्याकहोल हुने देखिएकाले RFC 7196 ले उच्च थ्रेसहोल्ड वा सावधानी सिफारिस गर्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'IETF RFC 2439 & RFC 7196 (RFD Best Current Practices)',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-413',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Carrier Security & DDoS Mitigation',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'NET-SEC',
    topic: 'Dynamic BGP Edge Filtering — BGP Flowspec (RFC 8955 / 8956)',
    subtopicId: 'NET-SEC-04',
    subtopic: 'MP-BGP Flow Specification NLRI (L3/L4 Tuple Rules) & Extended Community Traffic Actions',
    question:
      'Instead of null-routing an entire victim IP prefix (RTBH blackholing, which takes down legitimate customer traffic too), how does **BGP Flowspec (RFC 8955/8956)** mitigate volumetric L3/L4 DDoS floods across a carrier backbone?',
    questionNe:
      'सम्पूर्ण ट्राफिक नै बन्द गर्ने पुरानो RTBH को सट्टा टेलिकम कोर नेटवर्कमा लक्षित L3/L4 DDoS आक्रमण मात्र छान्न **BGP Flowspec (RFC 8955/8956)** ले कसरी काम गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'Forces all DDoS packets inside unencrypted GRE tunnels directly to customer smartphones',
        textNe: 'सबै DDoS प्याकेट ग्राहकको फोनमा सिधै पठाउँछ',
      },
      {
        key: 'B',
        text: 'Replaces DNSSEC inside recursive resolvers',
        textNe: 'DNS रिजल्भरभित्र DNSSEC को काम गर्छ',
      },
      {
        key: 'C',
        text: 'Operates strictly at OSI Layer 1 by physically shutting down DWDM optical transceivers',
        textNe: 'अप्टिकल ट्रान्ससिभर भौतिक रूपमै बन्द गर्छ',
      },
      {
        key: 'D',
        text: 'Uses **MP-BGP AFI/SAFI (1/133 or 2/133)** to dynamically push multi-field **L3/L4 match filters** (dst/src prefix, protocol, UDP/TCP ports, packet length, DSCP) paired with **Extended Community actions** (`drop`, `rate-limit`, `redirect-to-VRF`) directly into border routers’ hardware TCAM ACLs',
        textNe: '**MP-BGP (SAFI 133)** मार्फत किनाराका राउटरहरूको हार्डवेयर TCAM मा बहु–फिल्ड **L3/L4 फिल्टर** (जस्तै स्रोत/गन्तव्य IP, UDP पोर्ट १२३/५३, प्याकेट लम्बाइ) र **Extended Community कारबाही** (`drop`, `rate-limit`, वा स्क्रबिङ VRF मा `redirect`) तुरुन्त वितरण गर्दछ',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'BGP Flowspec turns BGP into a high-speed distributed firewall/ACL orchestrator (SAFI 133). A central DDoS detector injects granular flow NLRIs (e.g., `dst=victim/32, proto=UDP, src-port=123`) with extended-community actions (`traffic-rate=0` to drop, police kbps, or `redirect-VRF` to a scrubbing center) pushed to all peering edge routers in seconds.',
    explanationNe:
      'BGP Flowspec (SAFI 133) ले DDoS आक्रमणको ठ्याक्कै L3/L4 विशेषता (जस्तै UDP पोर्ट वा प्याकेट लम्बाइ) अनुसार बोर्डर राउटरमै `drop`, `rate-limit` वा स्क्रबरमा `redirect` गर्ने नियम पठाई वैध ट्राफिक बचाउँछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'IETF RFC 8955 & RFC 8956 — BGP Flow Specification',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-414',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Next-Generation Carrier Transport',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'NET-SR',
    topic: 'Segment Routing over IPv6 — SRv6 (RFC 8986)',
    subtopicId: 'NET-SR-02',
    subtopic: 'Locator:Function:Arguments 128-bit SIDs & IPv6 Segment Routing Header (SRH) Eliminating MPLS State',
    question:
      'Bringing programmable source routing directly into native IPv6 without requiring LDP or RSVP-TE label distribution, how does **SRv6 Network Programming (RFC 8754 / RFC 8986)** encode forwarding and service instructions?',
    questionNe:
      'LDP वा RSVP-TE लेबल वितरण बिना नै सिधै IPv6 नेटवर्कमा प्रोग्रामेबल सोर्स–राउटिङ सञ्चालन गर्ने **SRv6 (Segment Routing over IPv6)** ले मार्ग र सेवा निर्देशन कसरी कोडिङ गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'Encodes each segment as a **128-bit IPv6 SID** formatted **`Locator : Function : Arguments`** carried inside an IPv6 **Segment Routing Header (SRH, Routing Type 4)**; transit nodes route natively on the Locator via plain IPv6 while endpoint nodes execute the Function (`End`, `End.DT4`, `End.X`)',
        textNe: 'प्रत्येक सेगमेन्टलाई १२८–बिटको **`Locator : Function : Arguments`** ढाँचामा IPv6 **SRH (Routing Type 4)** भित्र राखिन्छ; मध्य राउटरहरूले साधारण IPv6 बाट Locator हुँदै पठाउँछन् र गन्तव्य विन्दुले Function (`End`, `End.DT4` आदि) कार्यान्वयन गर्दछ',
      },
      {
        key: 'B',
        text: 'Stuffs twenty 32-bit IPv4 headers consecutively behind every Ethernet frame',
        textNe: 'प्रत्येक इथरनेट फ्रेमपछि बीसवटा ३२–बिट IPv4 हेडर थप्छ',
      },
      {
        key: 'C',
        text: 'Requires every intermediate P-router to keep per-flow RSVP-TE soft state in DRAM',
        textNe: 'प्रत्येक मध्य राउटरमा प्रति–प्रवाह RSVP-TE स्टेट राख्नैपर्छ',
      },
      {
        key: 'D',
        text: 'Works exclusively over IPv4 ARP encapsulation with zero IPv6 support',
        textNe: 'केवल IPv4 ARP भित्र मात्र चल्दछ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'SRv6 turns a 128-bit IPv6 address into an instruction (`Locator` routed via plain IPv6 IGP/BGP, `Function` specifying action such as L3VPN lookup `End.DT4` or strict adjacency `End.X`, plus optional `Args`). The ingress SR node places the segment list inside an IPv6 SRH (`Routing Type 4`) and decrements `Segments Left` as the packet steps through waypoints—with uSID compression cutting header overhead.',
    explanationNe:
      'SRv6 मा १२८–बिट IPv6 ठेगाना नै **`Locator:Function:Arguments`** निर्देशन बन्छ र IPv6 SRH भित्र मार्ग सूची राखिन्छ, जसले गर्दा MPLS लेबल वा मध्य–राउटर स्टेट बिना नै VPN, TE र सर्भिस चेनिङ सम्भव हुन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'IETF RFC 8754 (SRH) & RFC 8986 (SRv6 Network Programming)',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-415',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Carrier High Availability & Fast Convergence',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'NET-SR',
    topic: 'Sub-50ms IP/MPLS Protection — TI-LFA vs Classic LFA / MPLS FRR',
    subtopicId: 'NET-SR-03',
    subtopic: 'Topology-Independent Loop-Free Alternate Using P/Q-Space Segment Routing for 100% Post-Convergence Coverage',
    question:
      'Classic IP **LFA (Loop-Free Alternate)** and **RLFA** fail to protect certain ring/mesh link topologies without micro-loops. How does **TI-LFA (Topology-Independent LFA)** with Segment Routing achieve **100% single-failure protection** in under 50 ms?',
    questionNe:
      'सामान्य LFA र RLFA ले सबै नेटवर्क टोपोलोजीमा लुप–रहित वैकल्पिक मार्ग दिन नसक्ने सीमा तोड्दै सेगमेन्ट राउटिङमा आधारित **TI-LFA** ले **१००% टोपोलोजी–स्वतन्त्र <50 ms सुरक्षा** कसरी प्रदान गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'Waits 30 seconds for OSPF SPF dead-interval timers to expire before touching FIB entries',
        textNe: 'OSPF डेड टाइमर ३० सेकेन्ड नकुरी केही गर्दैन',
      },
      {
        key: 'B',
        text: 'Pre-computes the exact **post-convergence shortest path** and pushes a minimal Segment Routing repair list (**P-space / Q-space** node+adjacency SIDs) upon detecting local link/node failure—guaranteeing zero post-repair micro-loops regardless of asymmetric graph topology',
        textNe: 'सङ्क्रमणपछिको वास्तविक **पोस्ट–कन्भर्जेन्स छोटो मार्ग** अगावै गणना गरी त्यसमा पुग्ने न्यूनतम Segment Routing रिपेयर लेबल (**P-space / Q-space** Node+Adj SIDs) थपी स्थानीय लिङ्क फेल हुँदा लुप–रहित बाटोमा तत्काल पठाउँछ',
      },
      {
        key: 'C',
        text: 'Floods Spanning Tree TCN frames across MPLS Label Switched Paths',
        textNe: 'MPLS मा STP TCN फ्रेम बाढीझैँ पठाउँछ',
      },
      {
        key: 'D',
        text: 'Requires full-mesh pre-provisioned RSVP-TE bypass LSPs between every adjacent router pair manually',
        textNe: 'प्रत्येक जोडीबीच म्यानुअल RSVP-TE बाइपास LSP अनिवार्य गर्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Standard LFA only works when a neighbor strictly satisfies the loop-free inequality (often failing in symmetrical/asymmetric rings). TI-LFA solves for the exact post-failure SPF path ahead of time and uses up to 1–2 Segment Routing SIDs (bridging P-space to Q-space via an Adjacency SID if needed) so traffic immediately follows the post-convergence path—preventing congestion spikes and dual-hop transient loops.',
    explanationNe:
      'TI-LFA ले फेल भएपछिको वास्तविक पोस्ट–कन्भर्जेन्स SPF पथ अगावै हिसाब गरी P-space र Q-space जोड्ने न्यूनतम Segment Routing रिपेयर लेबल सूची प्रयोग गर्ने हुँदा कुनै पनि टोपोलोजीमा १००% लुप–रहित <50 ms सुरक्षा मिल्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'IETF TI-LFA (draft-ietf-rtgwg-segment-routing-ti-lfa) / Carrier IP',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-416',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Modern Cloud Data Center Fabrics',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'NET-DC',
    topic: 'Spine–Leaf Overlay Fabrics — MP-BGP EVPN over VXLAN',
    subtopicId: 'NET-DC-02',
    subtopic: 'EVPN Route Types (Type-2 MAC/IP, Type-3 IMET, Type-5 Prefix), UDP 4789 Encapsulation & Anycast Gateway',
    question:
      'Why have telco cloud datacenters (NFVI / OpenStack / Kubernetes bare-metal) standardized on **MP-BGP EVPN with VXLAN** over spine–leaf Clos fabrics instead of legacy STP + flood-and-learn VXLAN?',
    questionNe:
      'टेलिकम क्लाउड डेटा सेन्टर (NFVI) को स्पाइन–लिफ नेटवर्कमा पुरानो STP वा Flood-and-Learn VXLAN को सट्टा **MP-BGP EVPN over VXLAN** किन मानक बनेको छ?',
    options: [
      {
        key: 'A',
        text: 'MP-BGP EVPN forces half of all spine–leaf uplinks into STP Blocking mode',
        textNe: 'EVPN ले आधा स्पाइन–लिफ लिङ्क STP बाट ब्लक गराउँछ',
      },
      {
        key: 'B',
        text: 'VXLAN limits tenant isolation to only 12 bits (4,096 segments total)',
        textNe: 'VXLAN मा १२–बिट अर्थात् जम्मा ४,०९६ टेनेन्ट मात्र अट्छन्',
      },
      {
        key: 'C',
        text: 'Moves MAC/IP host learning from data-plane flooding into the **MP-BGP control plane** (**Type-2** MAC/IP advertisements + ARP suppression, **Type-3** BUM IMET tunnels, **Type-5** IP subnet prefixes) over ECMP **VXLAN (UDP 4789, 24-bit VNI)**—enabling active-active **ESI** multihoming and **Distributed Anycast Gateways** across every leaf',
        textNe: 'MAC/IP सिकाइ डेटा–प्लेनको ब्रोडकास्टको सट्टा **MP-BGP कन्ट्रोल–प्लेन** (Type-2 MAC/IP र ARP सप्रेशन, Type-3 BUM, Type-5 प्रिफिक्स) मार्फत **VXLAN (UDP 4789, २४–बिट VNI)** मा चलाउँदा सबै लिङ्क ECMP सक्रिय रहन्छन् र प्रत्येक लिफमा **Distributed Anycast Gateway** तथा सक्रिय–सक्रिय **ESI** मल्टिहोमिङ चल्छ',
      },
      {
        key: 'D',
        text: 'Requires dedicated ATM PVC circuits inside every Top-of-Rack leaf switch',
        textNe: 'प्रत्येक लिफ स्विचमा ATM PVC आवश्यक पर्छ',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'With **24-bit VXLAN VNIs (~16.7 million segments)** over an IP ECMP spine–leaf underlay, MP-BGP EVPN (RFC 7432 / 8365) eliminates STP completely, supports active-active Ethernet Segment (`ESI` Type-1/4) multihoming, suppresses noisy ARP broadcasts using Type-2 MAC/IP tables, and gives every leaf identical virtual IP/MAC Anycast Gateways for optimal East–West routing and VM live migration.',
    explanationNe:
      'EVPN–VXLAN ले २४–बिट VNI (~१.६७ करोड सेगमेन्ट), IP ECMP स्पाइन–लिफ, MP-BGP Type-2/3/5 बाट ARP न्यूनीकरण, सक्रिय–सक्रिय ESI र Distributed Anycast Gateway प्रदान गरी STP र ट्राफिक बोटलनेक हटाउँछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'IETF RFC 7432 / RFC 8365 (EVPN-VXLAN)',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-417',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: IPv4/IPv6 Coexistence & Carrier Tunneling',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'NET-IPV6',
    topic: 'IPv4–IPv6 Transition & Overlay Encapsulation — NAT64/DNS64, DS-Lite & Geneve',
    subtopicId: 'NET-IPV6-05',
    subtopic: 'Stateless/Stateful NAT64 + DNS64 Synthesis, Dual-Stack Lite (AFTR) & Geneve Extensible TLV Overlay',
    question:
      'In telecom ISP migration toward IPv6-only mobile/broadband cores, how do **NAT64 + DNS64** and **DS-Lite (Dual-Stack Lite)** differ in preserving IPv4 reachability, and why did OVN/Kubernetes adopt **Geneve (RFC 8926)**?',
    questionNe:
      'IPv6–केन्द्रित मोबाइल/ब्रोडब्यान्ड नेटवर्कमा IPv4 सेवा जोगाउन प्रयोग हुने **NAT64 + DNS64** र **DS-Lite** कसरी फरक पर्दछन्, र आधुनिक भर्चुअल नेटवर्कले **Geneve (RFC 8926)** किन अपनाए?',
    options: [
      {
        key: 'A',
        text: 'Geneve strips all security/metadata fields so zero options can ever be attached',
        textNe: 'Geneve ले हेडरमा कुनै विकल्प वा मेटाडेटा थप्न नदिने कडा प्रतिबन्ध लगाउँछ',
      },
      {
        key: 'B',
        text: 'NAT64 converts Ethernet frames directly into analog PSTN tones',
        textNe: 'NAT64 ले इथरनेट फ्रेमलाई एनालग PSTN टोनमा बदल्छ',
      },
      {
        key: 'C',
        text: 'DS-Lite assigns globally unique public IPv4 /24 blocks to every smartphone',
        textNe: 'DS-Lite ले हरेक फोनलाई सार्वजनिक IPv4 /24 ब्लक बाँड्छ',
      },
      {
        key: 'D',
        text: '**NAT64 + DNS64** lets **IPv6-only** clients reach IPv4 servers (DNS64 synthesizes an `AAAA` record using prefix `64:ff9b::/96` translated by a NAT64 gateway); **DS-Lite** lets legacy **IPv4 LANs** traverse an **IPv6-only ISP access network** by IPv4-in-IPv6 tunneling (`B4` → carrier `AFTR` CGNAT); **Geneve** provides UDP port **6081** variable-length **TLV metadata** extensions beyond fixed VXLAN headers',
        textNe: '**NAT64 + DNS64** ले **IPv6–मात्र** क्लाइन्टलाई `64:ff9b::/96` संश्लेषणमार्फत IPv4 सर्भरसँग जोड्छ; **DS-Lite** ले पुरानो **IPv4 घर/कार्यालय LAN** लाई IPv6 ISP भित्र टनेल (`B4` → `AFTR` CGNAT) गरी पार गराउँछ; **Geneve** (UDP 6081) ले VXLAN भन्दा लचिलो परिवर्तनशील **TLV मेटाडेटा** क्षमता दिन्छ',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'DNS64 (RFC 6147) + NAT64 (RFC 6146) serves IPv6-only mobile subscribers reaching IPv4-only hosts (complemented by **464XLAT** for literal IPv4 apps). **DS-Lite (RFC 6333)** keeps private IPv4 at home (`B4`) encapsulated over an IPv6 ISP core to an `AFTR` CGNAT. **Geneve (RFC 8926)** on UDP 6081 adds variable-length TLVs for service telemetry/SFC unlike fixed VXLAN.',
    explanationNe:
      'NAT64+DNS64 ले IPv6–मात्र मोबाइल ग्राहकलाई IPv4 सर्भरमा जोड्छ; DS-Lite ले IPv4 घर–नेटवर्कलाई IPv6 ISP कोर हुँदै AFTR CGNAT मा पुर्‍याउँछ; र Geneve (UDP 6081) ले लचिलो TLV मेटाडेटा बोक्दछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'IETF RFC 6146 / RFC 6333 (DS-Lite) / RFC 8926 (Geneve)',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-418',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Transport Layer & 5G Convergence',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'NET-TRP',
    topic: 'Multi-Path Transport — Multipath TCP (MPTCP, RFC 8684)',
    subtopicId: 'NET-TRP-06',
    subtopic: 'MP_CAPABLE / MP_JOIN Subflows, Data Sequence Mapping & Wi-Fi/5G Bandwidth Aggregation',
    question:
      'Deployed by mobile OS vendors (e.g., Siri) and 3GPP **ATSSS** (5G + Wi-Fi convergence) to keep sessions alive across handoffs and aggregate links, how does **Multipath TCP (MPTCP, RFC 8684)** operate transparently atop existing socket applications?',
    questionNe:
      '5G र Wi-Fi जस्ता बहु–सञ्जाल एकसाथ जोडी गति बढाउन र नेटवर्क बदल्दा सत्र नटुट्ने बनाउन प्रयोग हुने **Multipath TCP (MPTCP)** ले कसरी कार्य गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'Negotiates `MP_CAPABLE` on the initial SYN and adds secondary TCP **subflows** (`MP_JOIN`) over distinct IPs/interfaces (e.g., LTE/5G + Wi-Fi), striping byte ranges via **Data Sequence Numbers (DSN)** and coupled congestion control while presenting **one unified socket** to apps',
        textNe: 'प्रारम्भिक SYN मा `MP_CAPABLE` र थप इन्टरफेसबाट `MP_JOIN` द्वारा अलग–अलग **TCP Subflows** बनाई **Data Sequence Number (DSN)** बाट डेटा क्रम मिलाउँदै एप्लिकेसनलाई एउटै सामान्य सकेटझैँ सेवा दिन्छ',
      },
      {
        key: 'B',
        text: 'Requires modifying every web server HTML file into custom UDP datagrams manually',
        textNe: 'प्रत्येक HTML फाइल म्यानुअल रूपमा UDP मा बदल्नुपर्छ',
      },
      {
        key: 'C',
        text: 'Tears down the entire connection whenever Wi-Fi disconnects even if 5G remains active',
        textNe: 'Wi-Fi टुट्नासाथ 5G चलिरहे पनि पूरै कनेक्सन काट्छ',
      },
      {
        key: 'D',
        text: 'Runs exclusively over Layer-2 MAC bonding without any IP routing',
        textNe: 'IP राउटिङ बिना केवल Layer-2 MAC बन्डिङमा मात्र चल्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'MPTCP breaks one logical connection into multiple standard TCP subflows (`MP_CAPABLE`, `MP_JOIN`), using TCP options (`DSS` Data Sequence Signal) so bytes arrive in order across heterogeneous interfaces without breaking NATs/middleboxes or application POSIX `socket()` APIs—plus **coupled congestion control** (LIA/OLIA) to remain fair on shared bottlenecks.',
    explanationNe:
      'MPTCP ले एउटै सकेटमुनि Wi-Fi र 5G जस्ता फरक IP पथहरूमा `MP_CAPABLE`/`MP_JOIN` सब–फ्लो खोली Data Sequence Signal मार्फत बाइट क्रम मिलाउँदै निर्बाध ह्यान्डओभर र ब्यान्डविथ एकीकरण दिन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'IETF RFC 8684 (MPTCP v1) / 3GPP ATSSS',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-419',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Transport Congestion Control',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'NET-TRP',
    topic: 'Model-Based Congestion Control — BBR vs Loss-Based CUBIC',
    subtopicId: 'NET-TRP-07',
    subtopic: 'Bottleneck Bandwidth (BtlBw) & Min RTT (RTprop) Pacing Operating at Kleinrock’s Optimal Point',
    question:
      'How does Google’s **TCP BBR (Bottleneck Bandwidth and Round-trip propagation time)** congestion control avoid the **bufferbloat** queuing spikes caused by classic loss-based **CUBIC / Reno** algorithms on deep-buffered carrier links?',
    questionNe:
      'परम्परागत प्याकेट–ड्रपमा आधारित **CUBIC / Reno** ले राउटर बफर भरेर निम्त्याउने **Bufferbloat** ढिलाइ घटाउन **TCP BBR** ले कस्तो मोडल–आधारित नियन्त्रण अपनाउँछ?',
    options: [
      {
        key: 'A',
        text: 'BBR expands `cwnd` blindly until router tail-drop destroys 50% of queued packets',
        textNe: 'राउटर बफर भरिएर ५०% प्याकेट नखसुन्जेल `cwnd` अन्धाधुन्ध बढाइरहन्छ',
      },
      {
        key: 'B',
        text: 'Instead of treating packet loss as the congestion signal, BBR continuously estimates the path’s **max delivery rate (`BtlBw`)** and **min propagation RTT (`RTprop`)**, using **packet pacing** to send at `BtlBw` while capping inflight bytes near **$1 \\times \\text{BDP}$** (operating at Kleinrock’s optimal knee without stuffing deep buffers)',
        textNe: 'प्याकेट हानिलाई सङ्केत नमानी BBR ले मार्गको **अधिकतम डेलिभरी दर (`BtlBw`)** र **न्यूनतम RTT (`RTprop`)** अनुमान गरी **प्याकेट पेसिङ (Pacing)** मार्फत ट्रान्जिट डेटा करिब **$1 \\times \\text{BDP}$** नजिक सीमित राख्छ, जसले गहिरा बफर नभरिएरै उच्च थ्रुपुट र न्यून विलम्ब दिन्छ',
      },
      {
        key: 'C',
        text: 'BBR disables TCP acknowledgments completely after the 3-way handshake',
        textNe: '३–वे ह्यान्डशेकपछि TCP ACK नै पठाउँदैन',
      },
      {
        key: 'D',
        text: 'BBR forces every link down to a fixed 1-packet stop-and-wait window',
        textNe: 'प्रत्येक लिङ्कलाई १ प्याकेटको Stop-and-Wait मा झार्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Loss-based TCP (Reno/CUBIC) keeps growing `cwnd` until a deep router buffer overflows and drops a packet—driving latency up dramatically (bufferbloat)—and shrinks steeply on tiny wireless random losses. BBR estimates `BtlBw` and `RTprop`, pacing transmission smoothly to keep the pipe full (`inflight ≈ BtlBw × RTprop`) with near-zero standing queue.',
    explanationNe:
      'CUBIC/Reno ले बफर नभरिएसम्म गति बढाइरहेर विलम्ब (Bufferbloat) बढाउँछन्; BBR ले वास्तविक `BtlBw` र `RTprop` मापन गरी पेसिङद्वारा $1 \\times \\text{BDP}$ डेटा मात्र पठाउँदै बफर नभरिएरै पूर्ण ब्यान्डविथ उपयोग गर्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Cardwell et al. (ACM Queue / Google BBR) & RFC 9438 (CUBIC)',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-420',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Queue Management & Latency Control',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'NET-QOS',
    topic: 'Active Queue Management — RED, CoDel, FQ-CoDel & ECN (RFC 3168)',
    subtopicId: 'NET-QOS-03',
    subtopic: 'Sojourn-Time Queue Control (CoDel) + Per-Flow DRR Isolation (FQ-CoDel) & ECN Marking',
    question:
      'Why did **CoDel (RFC 8289)** and **FQ-CoDel (RFC 8290)** supersede static parameter-sensitive **RED**, and what role does **ECN (Explicit Congestion Notification)** play alongside AQM?',
    questionNe:
      'जटिल थ्रेसहोल्ड मिलाउनुपर्ने पुरानो **RED** को सट्टा **CoDel / FQ-CoDel** किन सफल भए, र यसमा **ECN (Explicit Congestion Notification)** को भूमिका के हुन्छ?',
    options: [
      {
        key: 'A',
        text: 'ECN doubles router queue sizes permanently whenever congestion appears',
        textNe: 'कन्जेसन हुँदा ECN ले राउटर क्यु दोब्बर पार्छ',
      },
      {
        key: 'B',
        text: 'FQ-CoDel queues all bulk FTP and low-latency VoIP packets inside one blind FIFO tail-drop buffer',
        textNe: 'FQ-CoDel ले सबै डेटा र VoIP लाई एउटै साधारण FIFO क्युमा मिसाउँछ',
      },
      {
        key: 'C',
        text: '**CoDel** tracks per-packet **queue sojourn time** against a fixed delay target (e.g., 5 ms over 100 ms interval—zero bandwidth tuning required); **FQ-CoDel** adds per-flow hashing + **DRR scheduling** so tiny VoIP/DNS packets bypass bulk flows; and **ECN** sets IP `CE (11)` bits instead of dropping packets so endpoints slow down **with zero packet loss**',
        textNe: '**CoDel** ले प्याकेट क्युमा बिताउने समय (**Sojourn Time**) नापी ब्यान्डविथ नतोकीकनै अनावश्यक क्यु घटाउँछ; **FQ-CoDel** ले प्रति–प्रवाह **DRR** जोडी साना VoIP/DNS प्याकेटलाई प्राथमिकता दिन्छ; र **ECN** ले प्याकेट नखसालीकनै IP हेडरमा `CE (11)` सङ्केत चिह्न लगाई गति नियन्त्रण गराउँछ',
      },
      {
        key: 'D',
        text: 'RED requires zero configuration parameters and never depends on link speed',
        textNe: 'RED लाई कुनै प्यारामिटर वा लिङ्क गतिको हिसाब चाहिँदैन',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Legacy RED used byte/packet queue thresholds requiring delicate manual retuning per link rate. CoDel (Controlled Delay) measures actual standing delay (*sojourn time*), distinguishing harmless transient bursts from persistent bufferbloat. **FQ-CoDel** isolates sparse interactive/gaming/DNS packets via stochastic flow queues, and **ECN** (`ECT`→`CE` + TCP `ECE`/`CWR`) signals congestion losslessly.',
    explanationNe:
      'CoDel ले क्यु लम्बाइ होइन बसाइँ समय (Sojourn Time) नाप्छ; FQ-CoDel ले अलग–अलग प्रवाह छुट्याएर साना प्याकेटलाई छिटो पठाउँछ; र ECN ले प्याकेट खसाल्नुको सट्टा `CE` चिह्नमार्फत बिना हानि गति घटाउन सूचित गर्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'IETF RFC 8289 (CoDel), RFC 8290 (FQ-CoDel) & RFC 3168 (ECN)',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-421',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Quality of Service (QoS) Architecture',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'NET-QOS',
    topic: 'Packet Scheduling — WFQ, CBWFQ & Low Latency Queuing (LLQ)',
    subtopicId: 'NET-QOS-04',
    subtopic: 'Strict Priority Queue With Mandatory Rate Policier Preventing Lower-Class Starvation',
    question:
      'When configuring carrier edge router **QoS scheduling** for voice (`EF`), video/signaling (`AF41`), and bulk data (`BE`), how does **LLQ (Low Latency Queuing)** improve upon pure **CBWFQ**—and why MUST the LLQ priority class always be coupled with a **policer**?',
    questionNe:
      'राउटर QoS मा भ्वाइस, भिडियो र सामान्य डेटा मिलाउँदा **LLQ (Low Latency Queuing)** ले शुद्ध **CBWFQ** भन्दा के सुधार दिन्छ र LLQ को Priority क्युमा **Policer** राख्नु किन अनिवार्य हुन्छ?',
    options: [
      {
        key: 'A',
        text: 'LLQ drops all voice packets first during peak hours so FTP reaches 100% throughput',
        textNe: 'व्यस्त समयमा FTP बचाउन भ्वाइस प्याकेट पहिले खसालिन्छ',
      },
      {
        key: 'B',
        text: 'Token bucket shaping drops packets aggressively instead of buffering bursts',
        textNe: 'टोकन बकेट शेपिङले बफर नगरी प्याकेट खसाल्छ',
      },
      {
        key: 'C',
        text: 'WFQ uses fixed unweighted round-robin so 1500-byte packets always get 10× more bandwidth than 150-byte flows',
        textNe: 'WFQ ले प्याकेट साइज नहेरी ठूला प्याकेटलाई १० गुणा बढी गति दिन्छ',
      },
      {
        key: 'D',
        text: '**CBWFQ** gives every class weighted fair bandwidth guarantees yet can still inflict queuing delay on jitter-sensitive voice; **LLQ** adds a **strict-priority queue** (`PQ`) serviced ahead of all CBWFQ classes—requiring a **strict rate policier** during congestion so bursty priority traffic cannot **starve** all other queues',
        textNe: '**CBWFQ** ले प्रत्येक वर्गलाई भारित ब्यान्डविथ दिए पनि भ्वाइसमा जिटर आउन सक्छ; **LLQ** ले एउटा **Strict-Priority Queue (`PQ`)** थपी भ्वाइसलाई तुरुन्तै पठाउँछ, र कन्जेसनमा सोही प्राथमिकता ट्राफिकले अन्य क्युहरूलाई **भोकमरी (Starvation)** मा नपारोस् भनी **Policer** बाट उच्च सीमा तोक्नु अनिवार्य हुन्छ',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'CBWFQ serves WFQ/WRR weights across user classes, leaving real-time voice waiting behind full MTUs of lower classes. LLQ (PQ + CBWFQ) grants strict immediate precedence to voice/control frames (`PQ`), with a built-in conditional **policer** capping `PQ` during congestion so remaining bandwidth weights reach `AF`/`BE` classes without starvation.',
    explanationNe:
      'LLQ ले CBWFQ सँगै एउटा Strict Priority Queue (PQ) जोडेर भ्वाइस जिटर हटाउँछ, तर कन्जेसनमा PQ ले सम्पूर्ण लिङ्क नखाइदेओस् भनेर पोलिसरमार्फत अधिकतम सीमा बाँध्नु आवश्यक हुन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Enterprise & Carrier QoS Engineering / Szigeti & Hattingh',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-422',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Layer-2 Access Security & STP Hardening',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'NET-L2',
    topic: 'Switch Security — BPDU Guard, Root Guard, Loop Guard & IP Source Guard',
    subtopicId: 'NET-L2-12',
    subtopic: 'Mitigating Rogue Root Bridges, Unidirectional Fiber Loops & Spoofed DHCP/IP Bindings',
    question:
      'In a hardened campus/enterprise Ethernet distribution-access switch design, which pairing accurately maps **Layer-2 control-plane safeguards** to the exact threat each blocks?',
    questionNe:
      'इथरनेट स्विचिङ नेटवर्कमा Layer-2 सुरक्षा र टोपोलोजी स्थिरताका लागि प्रयोग गरिने सुरक्षा फिचरहरूमध्ये निम्नमध्ये कुन जोडी ठिकसँग मिलाइएको छ?',
    options: [
      {
        key: 'A',
        text: '**BPDU Guard** stops rogue switches plugged into `PortFast` edge ports (err-disabling on any incoming BPDU); **Root Guard** prevents an unwanted switch on a designated port from seizing the Root Bridge role (`root-inconsistent`); **Loop Guard** blocks unidirectional link loss of BPDUs from turning blocked ports into loops; **IP Source Guard** enforces DHCP Snooping binding tables to block IP/MAC spoofing',
        textNe: '**BPDU Guard**: `PortFast` युजर पोर्टमा अनधिकृत स्विच रोक्न (`err-disable`); **Root Guard**: डिस्ट्रिब्युसन पोर्टबाट बाह्य स्विच Root Bridge बन्न नदिन; **Loop Guard**: एकतर्फी फाइबर काटिएर BPDU नआउँदा ब्लक पोर्ट फर्वार्डिङ लुपमा जान नदिन; **IP Source Guard**: DHCP Snooping तालिकाबाट नक्कली IP/MAC स्पुफिङ रोक्न',
      },
      {
        key: 'B',
        text: 'BPDU Guard elects unauthorized laptops as the global Spanning Tree Root Bridge automatically',
        textNe: 'BPDU Guard ले ल्यापटपलाई स्वतः STP Root Bridge बनाउँछ',
      },
      {
        key: 'C',
        text: 'Root Guard encrypts HTTPS sessions with TLS 1.3 between browsers and servers',
        textNe: 'Root Guard ले ब्राउजरमा HTTPS TLS 1.3 इन्क्रिप्सन गर्छ',
      },
      {
        key: 'D',
        text: 'DHCP Snooping allows untrusted user ports to act as rogue DHCP servers freely',
        textNe: 'DHCP Snooping ले अनट्रस्टेड पोर्टलाई स्वतन्त्र DHCP सर्भर बन्न दिन्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Defense-in-depth at Layer 2 relies on: **BPDU Guard** on host access ports (`PortFast`), **Root Guard** on boundaries facing external/downstream switches, **Loop Guard** (or UDLD) on fiber trunks/non-designated ports against unidirectional link failure, and **DHCP Snooping + Dynamic ARP Inspection (DAI) + IP Source Guard** binding authentic IP–MAC–Port leases.',
    explanationNe:
      'Layer-2 सुरक्षामा BPDU Guard (एज पोर्ट रक्षा), Root Guard (Root अपहरण रोकथाम), Loop Guard (एकतर्फी लिङ्क लुप रोकथाम) र DHCP Snooping + DAI + IP Source Guard (स्पुफिङ रोकथाम) सँगै प्रयोग गरिन्छन्।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'IEEE 802.1w/802.1D Switch Hardening & Campus LAN Security',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-423',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Metro & Carrier Ethernet Architecture',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'NET-L2',
    topic: 'Carrier Ethernet Scaling — IEEE 802.1ad (Q-in-Q) & IEEE 802.1ah (PBB)',
    subtopicId: 'NET-L2-13',
    subtopic: 'S-TAG/C-TAG Double Tagging (0x88A8) vs Backbone MAC-in-MAC Encapsulation',
    question:
      'How do **IEEE 802.1ad Provider Bridges (Q-in-Q)** and **IEEE 802.1ah Provider Backbone Bridges (PBB / MAC-in-MAC)** progressively solve VLAN exhaustion and customer MAC-table explosion across multi-tenant Metro Ethernet cores?',
    questionNe:
      'धेरै ग्राहकहरूको ट्राफिक एउटै मेट्रो इथरनेट कोरबाट पठाउँदा हुने ४,०९६ VLAN सीमा र ग्राहक MAC तालिका विस्फोटको समस्या **IEEE 802.1ad (Q-in-Q)** र **IEEE 802.1ah (PBB)** ले कसरी समाधान गर्दछन्?',
    options: [
      {
        key: 'A',
        text: '802.1ad strips all VLAN tags completely and forwards everything inside VLAN 1',
        textNe: '802.1ad ले सबै VLAN ट्याग हटाई केवल VLAN 1 मा पठाउँछ',
      },
      {
        key: 'B',
        text: '**802.1ad (Q-in-Q)** prepends an outer **Service VLAN tag (`S-TAG`, TPID `0x88A8`)** outside the customer’s inner `C-TAG` (`0x8100`) so thousands of enterprise VLANs stay isolated; **802.1ah (PBB / MAC-in-MAC)** goes further by wrapping the entire customer Ethernet frame inside **Backbone Source/Destination MACs (`B-SA`/`B-DA`)**, `B-TAG`, and a **24-bit `I-SID`**, hiding customer MACs from core P-bridges completely',
        textNe: '**802.1ad (Q-in-Q)** ले ग्राहकको `C-TAG` बाहिर **सेवा प्रदायक `S-TAG` (`0x88A8`)** थपेर VLAN अलग राख्छ; **802.1ah (PBB)** ले ग्राहकको सम्पूर्ण फ्रेमलाई बाहिरी **ब्याकबोन MAC (`B-SA`/`B-DA`)** र **२४–बिट `I-SID`** भित्र बेरी कोर स्विचलाई ग्राहक MAC सिक्नै नपर्ने बनाउँछ',
      },
      {
        key: 'C',
        text: '802.1ah eliminates source and destination MAC addresses from Ethernet entirely',
        textNe: '802.1ah ले इथरनेटबाट स्रोत र गन्तव्य MAC ठेगाना नै हटाउँछ',
      },
      {
        key: 'D',
        text: 'Both operate strictly inside TCP port 80 HTTP payloads',
        textNe: 'दुवै केवल TCP पोर्ट ८० HTTP पेलोडभित्र मात्र चल्दछन्',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      '802.1ad (Q-in-Q) cleanly isolates customer `C-VLANs` inside ISP `S-VLANs` (TPID `0x88A8`), yet core switches still learn every enterprise workstation MAC. **802.1ah (PBB / MAC-in-MAC)** resolves MAC scaling via outer `B-MAC`/`B-VID` and 24-bit `I-SID` (16M service instances), which later combined with EVPN (`PBB-EVPN`).',
    explanationNe:
      'Q-in-Q (802.1ad) ले दोहोरो VLAN ट्याग (`S-TAG` + `C-TAG`) दिन्छ भने MAC-in-MAC (802.1ah) ले बाहिरी ब्याकबोन MAC र २४–बिट `I-SID` प्रयोग गरी ग्राहकका लाखौँ MAC ठेगाना कोरबाट पूर्णतः लुकाउँछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'IEEE 802.1ad & IEEE 802.1ah / Metro Ethernet Forum (MEF)',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-424',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: 5G NR Radio & Antenna Signal Processing',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'TEL-RAD',
    topic: 'Spatial Multiplexing — Massive MIMO & MU-MIMO Precoding',
    subtopicId: 'TEL-RAD-08',
    subtopic: 'TDD Uplink SRS Channel Reciprocity, Zero-Forcing / MMSE Precoding & Co-Channel User Separation',
    question:
      'In 5G mid-band (e.g., 3.5 GHz n78 TDD) active antenna units (**AAUs**) equipped with 64T64R elements, how does **Massive MIMO (MU-MIMO)** multiply sector capacity on the exact same frequency and time slot?',
    questionNe:
      '३.५ GHz जस्ता 5G TDD एन्टेना (64T64R AAU) मा **Massive MIMO / MU-MIMO** ले एउटै समय र फ्रिक्वेन्सी स्लटमा धेरै ग्राहकलाई सँगै सेवा दिएर सेक्टर क्षमता कैयौँ गुणा कसरी बढाउँछ?',
    options: [
      {
        key: 'A',
        text: 'By transmitting omnidirectionally with 1 single antenna element across 360° identically',
        textNe: 'एउटै एन्टेनाबाट ३६०° सबैतिर बराबर प्रसारण गरेर',
      },
      {
        key: 'B',
        text: 'By enforcing strict TDMA round-robin so only 1 user may receive any PRB per 10-second frame',
        textNe: '१० सेकेन्डमा एक जनालाई मात्र PRB दिएर',
      },
      {
        key: 'C',
        text: 'Exploiting **TDD channel reciprocity** (estimating CSI from UE uplink Sounding Reference Signals `SRS`), the gNodeB applies **spatial precoding** (e.g., **Zero-Forcing or MMSE** beamforming weights) to aim narrow constructive beams at separate UEs while steering **interference nulls** toward co-scheduled users sharing identical PRBs',
        textNe: '**TDD च्यानल रेसिप्रोसिटी** (UE बाट प्राप्त अपलिङ्क `SRS` बाट च्यानल अवस्था नाप्दै) प्रयोग गरी gNodeB ले **Zero-Forcing वा MMSE प्रिकोडिङ** मार्फत अलग–अलग ग्राहकतिर तिखो बीम फोकस गर्दै अन्य सह–प्रयोगकर्तामाथि शून्य हस्तक्षेप (Nulling) पार्ने हुँदा एउटै PRB पुनःप्रयोग सम्भव हुन्छ',
      },
      {
        key: 'D',
        text: 'By turning off OFDM subcarriers and running baseband 2G GMSK exclusively',
        textNe: 'OFDM बन्द गरी केवल 2G GMSK चलाएर',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'With $M \\gg K$ base-station antennas serving $K$ single/few-antenna devices, TDD downlink and uplink share the exact same carrier frequency—letting gNodeB measure uplink `SRS` pilots and immediately compute downlink precoding matrices (**MRT**, **Zero-Forcing**, or **MMSE**) that achieve huge spatial multiplexing gains and array SNR gain.',
    explanationNe:
      'TDD मा अपलिङ्क र डाउनलिङ्क एउटै फ्रिक्वेन्सीमा हुने (Channel Reciprocity) फाइदा उठाउँदै `SRS` पाइलटबाट च्यानल नापी Zero-Forcing/MMSE प्रिकोडिङमार्फत धेरै प्रयोगकर्तालाई एउटै स्पेक्ट्रममा अलग बीम दिइन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Marzetta / 3GPP TS 38.211 Massive MIMO',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-425',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: 5G Core Network Architecture',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'TEL-5G',
    topic: '5G Service-Based Architecture (SBA) & Network Slicing',
    subtopicId: 'TEL-5G-02',
    subtopic: 'CUPS Separation, HTTP/2 JSON REST APIs, NF Roles (AMF/SMF/UPF/NRF/PCF) & S-NSSAI',
    question:
      'Compared with point-to-point Diameter/GTP interfaces in 4G EPC, which structural components define the **5G Standalone Core Service-Based Architecture (5GC SBA — 3GPP TS 23.501)**?',
    questionNe:
      '4G EPC को परम्परागत पोइन्ट–टु–पोइन्ट संरचनाभन्दा भिन्न **5G Standalone Core SBA (3GPP TS 23.501)** का प्रमुख नेटवर्क कार्यहरू र **Network Slicing** कसरी संरचित छन्?',
    options: [
      {
        key: 'A',
        text: 'UPF manages SIM authentication while AUSF routes high-throughput user video packets',
        textNe: 'UPF ले SIM प्रमाणीकरण गर्छ र AUSF ले ग्राहकको भिडियो प्याकेट पठाउँछ',
      },
      {
        key: 'B',
        text: 'Merges MME mobility and high-speed SGW/PGW user-plane forwarding permanently inside one hardware router',
        textNe: 'कन्ट्रोल र युजर प्लेन दुवै एउटै हार्डवेयरमा कसिलो गरी गाभिन्छन्',
      },
      {
        key: 'C',
        text: '5GC eliminates IP completely and relies exclusively on SS7 MAP over E1 TDM trunks',
        textNe: '5GC ले IP हटाएर केवल E1 मा SS7 MAP चलाउँछ',
      },
      {
        key: 'D',
        text: 'Network Functions communicate via **HTTP/2 + JSON REST** SBI APIs registered in **NRF**; Control/User Plane Separation (**CUPS**) splits **AMF** (registration/mobility), **SMF** (PDU sessions), **UDM/AUSF** (subscriber data/auth), and **PCF** (policy) from fast packet-forwarding **UPF**; while **S-NSSAI (`SST + SD`)** selects isolated eMBB/URLLC/mMTC **Network Slices**',
        textNe: 'नेटवर्क फंक्सनहरू **NRF** मा दर्ता भई **HTTP/2 + JSON** SBI मार्फत संवाद गर्दछन्; **CUPS** द्वारा **AMF** (मोबिलिटी), **SMF** (सत्र), **UDM/AUSF** (डेटा/प्रमाणीकरण) र **PCF** (नीति) लाई उच्च–गतिको **UPF** बाट अलग्याइन्छ र **S-NSSAI (`SST + SD`)** बाट eMBB/URLLC/mMTC स्लाइस छुट्टिन्छन्',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      '5GC SBA cloud-natively decomposes MME into **AMF** + **SMF** (plus **UDM/AUSF/PCF/NRF/NEF**), decouples user-plane **UPF** (ideal for MEC local breakout), adopts HTTP/2 + TLS + JSON Service-Based Interfaces (`SBI`), and uses **S-NSSAI** (`8-bit SST` such as `1=eMBB, 2=URLLC, 3=MIoT` + optional 24-bit `SD`) for end-to-end Network Slicing.',
    explanationNe:
      '5GC SBA ले HTTP/2+JSON र NRF डिस्कभरी, पूर्ण कन्ट्रोल/युजर प्लेन पृथकीकरण (AMF, SMF, UDM, AUSF, PCF बनाम UPF) र `S-NSSAI (SST + SD)` मार्फत नेटवर्क स्लाइसिङ सक्षम पार्दछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: '3GPP TS 23.501 — 5G System Architecture',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-426',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Real-Time Media & WebRTC',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'TEL-VOIP',
    topic: 'Peer-to-Peer Real-Time Media — WebRTC, ICE/STUN/TURN & SRTP',
    subtopicId: 'TEL-VOIP-03',
    subtopic: 'NAT Traversal Candidate Priority (Host → STUN Server-Reflexive → TURN Relay) & Mandatory DTLS-SRTP',
    question:
      'When establishing a browser-to-browser **WebRTC** voice/video session across residential Carrier-Grade NATs and firewalls, how do **ICE, STUN, TURN, and DTLS-SRTP** collaborate?',
    questionNe:
      'NAT र फायरवाल पछाडि रहेका ब्राउजरहरूबीच प्रत्यक्ष अडियो/भिडियो संवाद गर्न **WebRTC** मा **ICE, STUN, TURN र DTLS-SRTP** ले कसरी सहकार्य गर्दछन्?',
    options: [
      {
        key: 'A',
        text: '**ICE** orchestrates connectivity checks across gathered candidates in priority order (**Host** → **STUN** server-reflexive public IP/port discovery → **TURN** relay fallback when symmetric NATs block direct P2P); **DTLS** exchanges session keys to encrypt/authenticate all audio/video via **SRTP** (and SCTP DataChannels)',
        textNe: '**ICE** ले प्राथमिकता क्रममा (**Host** → **STUN** सार्वजनिक IP पत्ता लगाउने → पियर–टु–पियर नचल्ने सिमेट्रिक NAT मा **TURN** रिले) जाँच गरी पथ छान्छ; र **DTLS** बाट साँचो साटी सबै मिडिया **SRTP** बाट अनिवार्य रूपमा इन्क्रिप्ट गरिन्छ',
      },
      {
        key: 'B',
        text: 'WebRTC streams unencrypted raw RTP over TCP port 21 FTP sockets',
        textNe: 'WebRTC ले पोर्ट २१ मा अनइन्क्रिप्टेड RTP पठाउँछ',
      },
      {
        key: 'C',
        text: 'STUN relays 100% of user video traffic permanently even on direct LAN connections',
        textNe: 'एउटै LAN भित्र पनि STUN सर्भरले १००% भिडियो डेटा रिले गर्छ',
      },
      {
        key: 'D',
        text: 'TURN disables NAT traversal completely unless both endpoints possess IPv4 static /24 blocks',
        textNe: 'दुवैतर्फ स्थिर IPv4 /24 नभए TURN ले काम गर्दैन',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'WebRTC requires **mandatory encryption** (`DTLS-SRTP` for media + `DTLS/SCTP` for data channels). **ICE** tests local Host addresses, **STUN**-discovered public NAT mappings (UDP hole punching), and falls back cleanly to **TURN** media relays when strict corporate firewalls or Symmetric NATs prevent direct peer-to-peer UDP flows.',
    explanationNe:
      'WebRTC मा **ICE** ले स्थानीय (Host), **STUN** (सार्वजनिक NAT म्यापिङ) र कडा सिमेट्रिक NAT मा **TURN** रिले उम्मेदवार परीक्षण गरी जडान स्थापित गर्छ र **DTLS–SRTP** द्वारा मिडिया सुरक्षित राख्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'IETF RFC 8445 (ICE), RFC 5766 (TURN) & RFC 8827 (WebRTC Security)',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-427',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Optical, RF & Coding Engineering (Multi-Select)',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'TEL-PHY',
    topic: 'FEC Coding, Coherent Optics & Microwave Fresnel Clearance (Multi-Select)',
    subtopicId: 'TEL-PHY-06',
    subtopic: 'Reed–Solomon / LDPC Burst vs Random FEC, DP-QPSK OSNR & 60% First Fresnel Zone Clearance',
    question:
      '**[Multi-Select]** Which **THREE** fundamental principles across error-control coding, coherent DWDM optics, and terrestrial microwave backhaul planning are scientifically accurate?',
    questionNe:
      '**[बहु–छनोट]** त्रुटि नियन्त्रण कोडिङ, कोहेरेन्ट अप्टिकल र माइक्रोवेभ ब्याकहल योजनाबारे निम्नमध्ये कुन **तीन** कथनहरू वैज्ञानिक रूपमा सही छन्?',
    options: [
      {
        key: 'A',
        text: '**Reed–Solomon (`RS(n, k)`)** over $GF(2^m)$ excels at correcting **burst symbol errors** (used in optical/CD/DVB/storage systems), whereas **LDPC** and **5G Polar codes** use soft-decision iterative/belief-propagation or successive-cancellation list decoding approaching the Shannon limit',
        textNe: '**Reed–Solomon** कोडिङ **बर्स्ट (समूह) त्रुटि** सुधार्न अत्यन्त उत्कृष्ट छ भने **LDPC** र **Polar Code** सफ्ट–डिसिजन डिकोडिङमार्फत शान्नोन क्षमता सीमाको अत्यन्त नजिक पुग्दछन्',
      },
      {
        key: 'B',
        text: 'Long-haul 100G/400G **coherent optical transceivers** (e.g., **DP-QPSK / DP-16QAM**) modulate both amplitude/phase and **orthogonal X/Y polarizations**, relying on high **OSNR** and digital DSP chromatic/PMD equalization',
        textNe: '१००G/४००G **कोहेरेन्ट अप्टिकल** प्रणाली (**DP-QPSK/16QAM**) ले एम्प्लिच्युड/फेज र **दुवै X/Y पोलराइजेसन** एकसाथ मोडुलेट गरी उच्च **OSNR** र DSP इक्वलाइजेसन प्रयोग गर्दछन्',
      },
      {
        key: 'C',
        text: 'In line-of-sight microwave backhaul link budgets (e.g., NTC hilly repeater hops), keeping **at least 60% of the First Fresnel Zone radius ($r_1 \\approx 17.3\\sqrt{\\frac{d_1 d_2}{f\\cdot d}}$)** free of terrain/foliage obstacles avoids destructive diffraction attenuation',
        textNe: 'पहाडी माइक्रोवेभ लिङ्क डिजाइनमा विनाशकारी विवर्तन (Diffraction) हानिबाट बच्न **प्रथम फ्रेस्नेल क्षेत्र (First Fresnel Zone) को कम्तीमा ६०% भाग** अवरोधमुक्त राख्नुपर्दछ',
      },
      {
        key: 'D',
        text: 'In the **Friis free-space path loss** equation, doubling the carrier frequency $f$ **reduces** free-space path loss by 6 dB for fixed isotropic antennas',
        textNe: 'Friis मुक्त–आकाश पथ हानि सूत्रमा आवृत्ति $f$ दोब्बर पार्दा हानि ६ dB ले **घट्दछ**',
      },
    ],
    correct_options: ['A', 'B', 'C'],
    is_multi_select: true,
    explanation:
      'Statements A (RS burst recovery + soft-decision LDPC/Polar), B (Dual-Polarization coherent QPSK/16QAM + OSNR + DSP), and C (≥60% 1st Fresnel Zone clearance) are textbook telecom engineering. Statement D reverses Friis FSPL ($20\\log_{10}(4\\pi d f / c)$): doubling frequency **increases** isotropic path loss by **+6 dB** (shrinks effective isotropic capture area $\\lambda^2 / 4\\pi$).',
    explanationNe:
      'कथन A (Reed–Solomon र LDPC/Polar), B (DP-QPSK कोहेरेन्ट अप्टिक्स) र C (६०% प्रथम फ्रेस्नेल क्लियरेन्स) सही हुन्; Friis सूत्रमा आवृत्ति दोब्बर हुँदा पथ हानि ६ dB ले **बढ्छ** (घट्दैन) भएकाले D गलत छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'ITU-R P.526 / Proakis / Optical Fiber & Microwave Backhaul Design',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
];
