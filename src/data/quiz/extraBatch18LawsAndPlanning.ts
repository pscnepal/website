import type { QuizQuestion } from '../../types/assessment';

export const EXTRA_BATCH18_LAWS_QUESTIONS: QuizQuestion[] = [
  {
    id: 'PSC-LAW-536',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Constitution & Governance',
    topicId: 'CON-PRE',
    topic: 'Constitutional Supremacy & Preliminary Provisions',
    subtopicId: 'CON-PRE-01',
    subtopic: 'Article 1 — Constitution as the Fundamental Law of Nepal',
    question:
      'What legal consequence does **Article 1(1)–(2)** of the Constitution of Nepal (2072) attach to any statute or statutory provision that conflicts with the Constitution, and whose duty is it to uphold the Constitution?',
    questionNe:
      'नेपालको संविधान (२०७२) को **धारा १(१)–(२)** अनुसार संविधानसँग बाझिने कानुनको कानुनी हैसियत के हुन्छ र संविधानको पालना गर्नु कसको कर्तव्य मानिएको छ?',
    options: [
      {
        key: 'A',
        text: 'Conflicting laws remain valid until a national referendum; only judges must uphold the Constitution',
        textNe: 'जनमत सङ्ग्रह नभएसम्म बाझिएको कानुन लागू रहन्छ; न्यायाधीशले मात्र संविधान पालना गर्ने',
      },
      {
        key: 'B',
        text: 'Any law inconsistent with the Constitution is void to the extent of such inconsistency (अमान्य), and it is the duty of every person to uphold the Constitution',
        textNe: 'संविधानसँग बाझिने कानुन बाझिएको हदसम्म अमान्य हुने र संविधानको पालना गर्नु प्रत्येक व्यक्तिको कर्तव्य हुने',
      },
      {
        key: 'C',
        text: 'Only local level by-laws can be invalidated, while federal Acts override constitutional clauses',
        textNe: 'स्थानीय कानुन मात्र खारेज हुन सक्ने तर सङ्घीय ऐन संविधानभन्दा माथि रहने',
      },
      {
        key: 'D',
        text: 'Inconsistent laws stay suspended solely for 6 months after Cabinet notification',
        textNe: 'मन्त्रिपरिषद्को सूचनापछि ६ महिनासम्म मात्र निलम्बित रहने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Article 1(1) declares the Constitution to be the fundamental law of Nepal, rendering any inconsistent law void to the extent of inconsistency (*बाझिएको हदसम्म अमान्य*). Article 1(2) imposes the duty to uphold the Constitution on every person (*प्रत्येक व्यक्ति*).',
    explanationNe:
      'संविधानको धारा १(१) ले संविधानलाई नेपालको मूल कानुन मानी यससँग बाझिने कानुन बाझिएको हदसम्म अमान्य हुने व्यवस्था गरेको छ भने धारा १(२) ले यसको पालना गर्नु प्रत्येक व्यक्तिको कर्तव्य हुने उल्लेख गरेको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072) — Article 1',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
  },
  {
    id: 'PSC-LAW-537',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Constitution & Governance',
    topicId: 'CON-PRE',
    topic: 'Nature of the State & Secularism Explanation',
    subtopicId: 'CON-PRE-02',
    subtopic: 'Article 4 — State of Nepal & Constitutional Definition of "Secular"',
    question:
      'In the explanatory clause to **Article 4(1)** of the Constitution of Nepal (2072), how is the constitutional term **"Secular" (धर्मनिरपेक्ष)** explicitly defined for the State of Nepal?',
    questionNe:
      'नेपालको संविधान (२०७२) को **धारा ४(१)** को स्पष्टीकरण खण्डमा नेपाल राज्यको विशेषता **"धर्मनिरपेक्ष"** लाई कसरी परिभाषित गरिएको छ?',
    options: [
      {
        key: 'A',
        text: 'Complete prohibition of all religious rituals in public festivals',
        textNe: 'सार्वजनिक पर्वहरूमा सबै धार्मिक अनुष्ठानमा पूर्ण प्रतिबन्ध',
      },
      {
        key: 'B',
        text: 'Mandatory state funding solely for one designated national sect',
        textNe: 'कुनै एक मात्र तोकिएको सम्प्रदायलाई अनिवार्य राज्य कोष प्रदान गर्ने',
      },
      {
        key: 'C',
        text: 'Religious and cultural freedoms, including protection of religion and culture handed down from time immemorial (सनातनदेखि चलिआएको धर्म संस्कृतिको संरक्षण लगायत धार्मिक, सांस्कृतिक स्वतन्त्रता)',
        textNe: 'सनातनदेखि चलिआएको धर्म संस्कृतिको संरक्षण लगायत धार्मिक, सांस्कृतिक स्वतन्त्रता',
      },
      {
        key: 'D',
        text: 'Abolition of traditional guthi trusts across the three ecological regions',
        textNe: 'तीनवटै भौगोलिक प्रदेशका परम्परागत गुठी ट्रस्टहरूको खारेजी',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Article 4(1) defines Nepal as an independent, indivisible, sovereign, secular, inclusive, democratic, socialism-oriented, federal democratic republican State, and its explanation clarifies "secular" as religious and cultural freedoms including protection of religion and culture handed down from time immemorial (*सनातनदेखि चलिआएको*).',
    explanationNe:
      'संविधानको धारा ४(१) को स्पष्टीकरणले "धर्मनिरपेक्ष" भन्नाले सनातनदेखि चलिआएको धर्म संस्कृतिको संरक्षण लगायत धार्मिक, सांस्कृतिक स्वतन्त्रता सम्झनुपर्छ भनी स्पष्ट पारेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072) — Article 4',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
  },
  {
    id: 'PSC-LAW-538',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Nayab Subba / Kharidar target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Constitution & Governance',
    topicId: 'CON-PRE',
    topic: 'National Symbols & Constitutional Schedules',
    subtopicId: 'CON-PRE-03',
    subtopic: 'Article 9 — National Anthem, Flower, Color, Animal & Bird (Schedules 1–3)',
    question:
      'Which combination accurately matches the national symbols and constitutional schedules enshrined under **Article 9** of the Constitution of Nepal (2072)?',
    questionNe:
      'नेपालको संविधान (२०७२) को **धारा ९** मा व्यवस्था गरिएका राष्ट्रिय चिन्ह र अनुसूचीहरूको सही मेल कुन हो?',
    options: [
      {
        key: 'A',
        text: 'National Flag in Schedule 3; National Color: Blue; National Bird: Peacock',
        textNe: 'राष्ट्रिय झण्डा अनुसूची ३ मा; राष्ट्रिय रङ्ग नीलो; राष्ट्रिय पन्छी मयूर',
      },
      {
        key: 'B',
        text: 'National Flag in Schedule 1, National Anthem in Schedule 2, Coat of Arms in Schedule 3; National Flower: Rhododendron (लालीगुराँस), Color: Crimson (सिम्रिक), Animal: Cow, Bird: Danphe (डाँफे)',
        textNe: 'राष्ट्रिय झण्डा अनुसूची १ मा, राष्ट्रिय गान अनुसूची २ मा, निशान छाप अनुसूची ३ मा; राष्ट्रिय फूल लालीगुराँस, रङ्ग सिम्रिक, जनावर गाई र पन्छी डाँफे',
      },
      {
        key: 'C',
        text: 'National Anthem in Schedule 1; National Animal: One-horned Rhino; National Color: Scarlet Red',
        textNe: 'राष्ट्रिय गान अनुसूची १ मा; राष्ट्रिय जनावर एकसिङ्गे गैंडा; राष्ट्रिय रङ्ग रातो',
      },
      {
        key: 'D',
        text: 'Coat of Arms in Schedule 2; National Flower: Marigold; National Bird: Spiny Babbler',
        textNe: 'निशान छाप अनुसूची २ मा; राष्ट्रिय फूल सयपत्री; राष्ट्रिय पन्छी काँडे भ्याकुर',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Under Article 9, Schedule 1 contains the National Flag, Schedule 2 contains the National Anthem (*सयौँ थुँगा फूलका*), Schedule 3 contains the Coat of Arms, and Art. 9(3) designates Lali Gurans (Rhododendron), Simrik (Crimson), Cow, and Danphe (Lophophorus) as national flower, color, animal, and bird.',
    explanationNe:
      'धारा ९ अनुसार अनुसूची १ मा राष्ट्रिय झण्डा, अनुसूची २ मा राष्ट्रिय गान, अनुसूची ३ मा निशान छाप र धारा ९(३) मा लालीगुराँस, सिम्रिक रङ्ग, गाई र डाँफे क्रमशः राष्ट्रिय फूल, रङ्ग, जनावर र पन्छी तोकिएका छन्।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072) — Article 9 & Schedules 1–3',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
  },
  {
    id: 'PSC-LAW-539',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Constitution & Governance',
    topicId: 'CON-DP',
    topic: 'State Obligations & Parliamentary Oversight of Part 4',
    subtopicId: 'CON-DP-01',
    subtopic: 'Articles 52 & 54 — Obligation of the State & Monitoring Committee',
    question:
      'Under **Article 54** of the Constitution of Nepal (2072), which institution is constitutionally mandated to monitor and evaluate whether the State’s Directive Principles, Policies, and Obligations (Part 4) are being implemented progressively?',
    questionNe:
      'नेपालको संविधान (२०७२) को **धारा ५४** बमोजिम राज्यका निर्देशक सिद्धान्त, नीति तथा दायित्व (भाग ४) को क्रमशः कार्यान्वयन भए–नभएको अनुगमन तथा मूल्याङ्कन गर्ने संवैधानिक व्यवस्था कुन निकायमा गरिएको छ?',
    options: [
      {
        key: 'A',
        text: 'Only the Supreme Court through weekly suo motu trials',
        textNe: 'साप्ताहिक स्वतः मुद्दा सुनुवाइमार्फत सर्वोच्च अदालतले मात्र',
      },
      {
        key: 'B',
        text: 'The Office of the Auditor General exclusively',
        textNe: 'महालेखापरीक्षकको कार्यालयले मात्र',
      },
      {
        key: 'C',
        text: 'A parliamentary committee in the Federal Parliament formed in accordance with law',
        textNe: 'कानुन बमोजिम सङ्घीय संसद्मा रहने एक समिति (राज्यका निर्देशक सिद्धान्त, नीति र दायित्वको कार्यान्वयन अनुगमन तथा मूल्याङ्कन समिति)',
      },
      {
        key: 'D',
        text: 'District Coordination Committees across all 77 districts',
        textNe: '७७ वटै जिल्लाका जिल्ला समन्वय समितिहरूले',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'While Article 52 sets out the Obligation of the State and Article 53 requires an annual report to the President laid before Parliament, Article 54 specifically mandates a committee in the Federal Parliament to monitor and evaluate the progressive implementation of Part 4.',
    explanationNe:
      'धारा ५२ ले राज्यको दायित्व र धारा ५३ ले वार्षिक प्रतिवेदनको व्यवस्था गरेको छ भने धारा ५४ ले भाग ४ मा उल्लिखित निर्देशक सिद्धान्त, नीति तथा दायित्वको कार्यान्वयन अनुगमन र मूल्याङ्कन गर्न सङ्घीय संसद्मा एक समिति रहने व्यवस्था गरेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072) — Articles 52 & 54',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
  },
  {
    id: 'PSC-LAW-540',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Constitution & Governance',
    topicId: 'CON-EX',
    topic: 'Federal Executive — Vice-President Office & Term',
    subtopicId: 'CON-EX-04',
    subtopic: 'Articles 67–69 — Functions, Term (5 Years) & Vacation of Office of Vice-President',
    question:
      'Under **Article 67** of the Constitution of Nepal (2072), when the office of the President falls vacant or the President is temporarily unable to perform functions, who discharges the presidential duties, and what is the regular constitutional term of office of the Vice-President?',
    questionNe:
      'नेपालको संविधान (२०७२) को **धारा ६७** बमोजिम राष्ट्रपतिको पद रिक्त भएमा वा राष्ट्रपति कार्यसम्पादन गर्न असमर्थ रहेमा सो कार्य कसले सम्पादन गर्दछ, र उपराष्ट्रपतिको नियमित पदावधि कति वर्षको हुन्छ?',
    options: [
      {
        key: 'A',
        text: 'The Speaker of the House of Representatives acts permanently; 6-year term',
        textNe: 'प्रतिनिधिसभाको सभामुखले स्थायी रूपमा; ६ वर्षे पदावधि',
      },
      {
        key: 'B',
        text: 'The Prime Minister exercises dual authority; 4-year term',
        textNe: 'प्रधानमन्त्रीले दोहोरो अधिकार प्रयोग गर्ने; ४ वर्षे पदावधि',
      },
      {
        key: 'C',
        text: 'The Chief Justice performs presidential duties for 2 years; 7-year term',
        textNe: 'प्रधानन्यायाधीशले २ वर्ष कार्यवाहक हुने; ७ वर्षे पदावधि',
      },
      {
        key: 'D',
        text: 'The Vice-President performs the functions to be carried out by the President during absence or vacancy (Art. 67(2)); regular term is 5 years from election (Art. 67(3))',
        textNe: 'उपराष्ट्रपतिले राष्ट्रपतिको अनुपस्थिति वा पद रिक्त रहेको अवस्थामा राष्ट्रपतिको कार्य सम्पादन गर्ने (धारा ६७(२)); र उपराष्ट्रपतिको नियमित पदावधि निर्वाचित भएको मितिले ५ वर्षको हुने (धारा ६७(३))',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Under Article 67(2), the Vice-President performs presidential functions during the President’s absence or until another President is elected after vacancy. Under Article 67(3), the Vice-President’s term is 5 years (same as the President).',
    explanationNe:
      'धारा ६७(२) अनुसार राष्ट्रपतिको अनुपस्थिति वा पद रिक्त भएका बेला उपराष्ट्रपतिले राष्ट्रपतिको कार्य सम्पादन गर्दछन् र धारा ६७(३) अनुसार उपराष्ट्रपतिको पदावधि निर्वाचित भएको मितिले ५ वर्षको हुन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072) — Article 67',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
  },
  {
    id: 'PSC-LAW-541',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Constitution & Governance',
    topicId: 'CON-LEG',
    topic: 'Federal Legislature — Term Extension During Emergency',
    subtopicId: 'CON-LEG-06',
    subtopic: 'Article 85 — Normal 5-Year Term of HoR & Maximum 1-Year Emergency Extension',
    question:
      'Under **Article 85(2)** of the Constitution of Nepal (2072), under what extraordinary condition may the 5-year term of the House of Representatives be extended by a Federal Act, and for what maximum period?',
    questionNe:
      'नेपालको संविधान (२०७२) को **धारा ८५(२)** बमोजिम कुन असाधारण परिस्थितिमा सङ्घीय ऐनद्वारा प्रतिनिधिसभाको ५ वर्षे कार्यकाल थप गर्न सकिन्छ र सो थप अवधि बढीमा कति हुन्छ?',
    options: [
      {
        key: 'A',
        text: 'During budget shortfalls, extendable by up to 3 years',
        textNe: 'बजेट अभावमा बढीमा ३ वर्षसम्म',
      },
      {
        key: 'B',
        text: 'While a Proclamation or Order of State of Emergency is in effect, extendable by a period not exceeding 1 year (ipso facto expiring 6 months after the Emergency ends)',
        textNe: 'सङ्कटकालीन अवस्थाको घोषणा वा आदेश लागू रहेको बखत सङ्घीय ऐन बमोजिम एक पटकमा १ वर्षमा नबढ्ने गरी कार्यकाल थप गर्न सकिने (सङ्कटकाल समाप्त भएको ६ महिनापछि स्वतः समाप्त हुने)',
      },
      {
        key: 'C',
        text: 'Upon simple Cabinet resolution during monsoon floods, extendable by 2 years',
        textNe: 'मनसुनी बाढीका बेला मन्त्रिपरिषद् निर्णयबाट २ वर्षसम्म',
      },
      {
        key: 'D',
        text: 'Never under any constitutional circumstance',
        textNe: 'कुनै पनि संवैधानिक परिस्थितिमा थप गर्न नपाइने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Article 85(1) sets the HoR term at 5 years unless dissolved earlier, and Article 85(2) permits a Federal Act to extend the term for a period not exceeding 1 year while a State of Emergency proclamation/order is in force (terminating ipso facto 6 months after the Emergency ceases).',
    explanationNe:
      'धारा ८५(१) ले प्रतिनिधिसभाको कार्यकाल ५ वर्ष तोकेको छ भने धारा ८५(२) ले सङ्कटकालीन अवस्था लागू रहेको बखत सङ्घीय ऐनद्वारा बढीमा १ वर्षसम्म कार्यकाल थप गर्न सकिने र सङ्कटकाल हटेको ६ महिनापछि स्वतः समाप्त हुने व्यवस्था गरेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072) — Article 85',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
  },
  {
    id: 'PSC-LAW-542',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Constitution & Governance',
    topicId: 'CON-LEG',
    topic: 'House Presiding Officers — Election, Gender & Party Rules',
    subtopicId: 'CON-LEG-07',
    subtopic: 'Article 91 — Speaker & Deputy Speaker Election Timeline & Diversity Conditions',
    question:
      'Under **Article 91** of the Constitution of Nepal (2072), within how many days of the first meeting of the House of Representatives must the Speaker and Deputy Speaker be elected, and what dual diversity conditions govern the two offices?',
    questionNe:
      'नेपालको संविधान (२०७२) को **धारा ९१** अनुसार प्रतिनिधिसभाको पहिलो बैठक प्रारम्भ भएको मितिले कति दिनभित्र सभामुख र उपसभामुखको निर्वाचन गरिसक्नुपर्छ, र ती दुई पदमा कुन दोहोरो शर्त लागू हुन्छ?',
    options: [
      {
        key: 'A',
        text: 'Within 45 days; both must belong to the ruling coalition party',
        textNe: '४५ दिनभित्र; दुवैजना सत्तापक्षीय एउटै दलबाट हुनुपर्ने',
      },
      {
        key: 'B',
        text: 'Within 30 days; only age seniority above 60 is required',
        textNe: '३० दिनभित्र; ६० वर्षभन्दा माथिको उमेर मात्र आवश्यक',
      },
      {
        key: 'C',
        text: 'Within 15 days of the first meeting; Speaker and Deputy Speaker must be of different sexes (फरक लिङ्ग) and must belong to different political parties when more than one party is represented',
        textNe: 'पहिलो बैठक प्रारम्भ भएको १५ दिनभित्र; सभामुख र उपसभामुखमध्ये एक जना महिला हुने गरी फरक लिङ्ग र (एकभन्दा बढी दलको प्रतिनिधित्व भएमा) फरक राजनीतिक दलको हुनुपर्ने',
      },
      {
        key: 'D',
        text: 'Within 7 days; Speaker is nominated directly by the Chief Justice',
        textNe: '७ दिनभित्र; सभामुख प्रधानन्यायाधीशले सोझै मनोनीत गर्ने',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Article 91(1)–(2) mandates election within 15 days of the first sitting of the HoR and requires that either the Speaker or Deputy Speaker be a woman (different sexes) and that they come from different political parties if multiple parties hold seats.',
    explanationNe:
      'धारा ९१(१)–(२) बमोजिम प्रतिनिधिसभाको पहिलो बैठक बसेको १५ दिनभित्र सभामुख र उपसभामुखको निर्वाचन गर्नुपर्छ र एकजना महिला सहित फरक लिङ्ग तथा एकभन्दा बढी दलको प्रतिनिधित्व भएमा फरक राजनीतिक दलको हुनुपर्दछ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072) — Article 91',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
  },
  {
    id: 'PSC-LAW-543',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Constitution & Governance',
    topicId: 'CON-LEG',
    topic: 'Parliamentary Procedure — Tie-Breaking Casting Vote',
    subtopicId: 'CON-LEG-08',
    subtopic: 'Article 96 — Voting Rule for the Presiding Officer in Parliament',
    question:
      'Under **Article 96** of the Constitution of Nepal (2072), when may the Speaker, Chairperson, or other person presiding over a sitting of either House or joint sitting of Parliament cast a vote?',
    questionNe:
      'नेपालको संविधान (२०७२) को **धारा ९६** बमोजिम सङ्घीय संसद्को कुनै सदन वा संयुक्त बैठकको अध्यक्षता गर्ने व्यक्तिले कुन अवस्थामा मात्र मत दिन पाउँछन्?',
    options: [
      {
        key: 'A',
        text: 'In every regular division to double their political party’s margin',
        textNe: 'आफ्नो दलको मत बढाउन प्रत्येक मतदानमा',
      },
      {
        key: 'B',
        text: 'Not in the first instance — they exercise a casting vote (निर्णायक मत) ONLY in the event of an equality of votes (tie)',
        textNe: 'सामान्यतया मत दिन नपाउने — मत बराबर (Tie) भएको अवस्थामा मात्र निर्णायक मत (Casting Vote) दिन पाउने',
      },
      {
        key: 'C',
        text: 'Only on constitutional amendment bills during first reading',
        textNe: 'संविधान संशोधन विधेयकको पहिलो वाचनमा मात्र',
      },
      {
        key: 'D',
        text: 'Never under any circumstances, even in a tie',
        textNe: 'मत बराबर भए पनि कहिल्यै मत दिन नपाउने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Article 96 specifies that the person presiding over a House or joint sitting has no initial vote, but exercises a casting vote (*निर्णायक मत*) solely in case of an equality of votes.',
    explanationNe:
      'संविधानको धारा ९६ अनुसार सदन वा संयुक्त बैठकको अध्यक्षता गर्ने व्यक्तिलाई सामान्य अवस्थामा मत दिने अधिकार हुँदैन; मत बराबर भएको अवस्थामा मात्र निजले आफ्नो निर्णायक मत दिन पाउँछ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072) — Article 96',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
  },
  {
    id: 'PSC-LAW-544',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Constitution & Governance',
    topicId: 'CON-FIN',
    topic: 'Legislative Money Bill Certification Authority',
    subtopicId: 'CON-FIN-02',
    subtopic: 'Article 112 — Finality of Certification of a Money Bill (अर्थ विधेयक)',
    question:
      'If a dispute or question arises in Parliament as to whether a legislative bill constitutes a **Money Bill (अर्थ विधेयक)**, whose decision and certificate is final under **Article 112** of the Constitution of Nepal (2072)?',
    questionNe:
      'कुनै विधेयक **अर्थ विधेयक (Money Bill)** हो वा होइन भन्ने प्रश्न उठेमा नेपालको संविधान (२०७२) को **धारा ११२** अनुसार कसको निर्णय तथा प्रमाणपत्र अन्तिम हुन्छ?',
    options: [
      {
        key: 'A',
        text: 'The Finance Minister’s ministerial certification',
        textNe: 'अर्थमन्त्रीको मन्त्रालयगत प्रमाणीकरण',
      },
      {
        key: 'B',
        text: 'The Chairperson of the National Assembly',
        textNe: 'राष्ट्रिय सभाको अध्यक्षको निर्णय',
      },
      {
        key: 'C',
        text: 'The Governor of Nepal Rastra Bank',
        textNe: 'नेपाल राष्ट्र बैंकका गभर्नरको निर्णय',
      },
      {
        key: 'D',
        text: 'The Speaker of the House of Representatives, whose certificate thereon is final',
        textNe: 'प्रतिनिधिसभाको सभामुख — सभामुखको निर्णय र प्रमाणपत्र नै अन्तिम हुने',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Under Article 112(1)–(2), if any question arises whether a Bill is a Money Bill, the decision of the Speaker of the House of Representatives (*प्रतिनिधिसभाको सभामुख*) is final, and the Speaker endorses a certificate on the Bill before transmitting it to the National Assembly or presenting it for presidential assent.',
    explanationNe:
      'धारा ११२ बमोजिम कुनै विधेयक अर्थ विधेयक हो वा होइन भन्ने प्रश्न उठेमा प्रतिनिधिसभाको सभामुखको निर्णय अन्तिम हुन्छ र राष्ट्रिय सभामा पठाउँदा वा प्रमाणीकरणका लागि पेश गर्दा सभामुखले सो व्यहोरा प्रमाणित गर्नुपर्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072) — Article 112',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
  },
  {
    id: 'PSC-LAW-545',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Constitution & Governance',
    topicId: 'CON-JUD',
    topic: 'Judicial Administration & Role of the Chief Justice',
    subtopicId: 'CON-JUD-06',
    subtopic: 'Articles 126 & 136 — Principles of Justice & Chief Justice’s Administrative Responsibility',
    question:
      'Under **Article 136** of the Constitution of Nepal (2072), who bears the ultimate constitutional responsibility for making the administration of justice effective across the Supreme Court, subordinate courts, and judicial bodies?',
    questionNe:
      'नेपालको संविधान (२०७२) को **धारा १३६** बमोजिम सर्वोच्च अदालत र मातहतका अदालत, विशिष्टीकृत अदालत वा अन्य न्यायिक निकायहरूको न्याय प्रशासनलाई प्रभावकारी बनाउने अन्तिम उत्तरदायित्व कसको हुन्छ?',
    options: [
      {
        key: 'A',
        text: 'The Minister for Law, Justice and Parliamentary Affairs',
        textNe: 'कानुन, न्याय तथा संसदीय मामिला मन्त्रीको',
      },
      {
        key: 'B',
        text: 'The Chief Justice of Nepal (नेपालको प्रधानन्यायाधीश)',
        textNe: 'नेपालको प्रधानन्यायाधीशको',
      },
      {
        key: 'C',
        text: 'The Attorney General',
        textNe: 'महान्यायाधिवक्ताको',
      },
      {
        key: 'D',
        text: 'The Secretary of the Federal Parliament Secretariat',
        textNe: 'सङ्घीय संसद् सचिवालयका महासचिवको',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Article 126 declares that judicial power shall be exercised in accordance with the Constitution, laws, and recognized principles of justice, while Article 136 explicitly assigns the Chief Justice of Nepal (*प्रधानन्यायाधीश*) ultimate responsibility for effective administration of justice across all courts and judicial bodies.',
    explanationNe:
      'धारा १२६ ले न्यायसम्बन्धी अधिकार न्यायका मान्य सिद्धान्तअनुसार प्रयोग हुने उल्लेख गरेको छ भने धारा १३६ ले सर्वोच्च अदालत र मातहतका सबै अदालत तथा न्यायिक निकायको न्याय प्रशासनलाई प्रभावकारी बनाउने अन्तिम उत्तरदायित्व प्रधानन्यायाधीशको हुने व्यवस्था गरेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072) — Articles 126 & 136',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
  },
  {
    id: 'PSC-LAW-546',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Constitution & Governance',
    topicId: 'CON-JUD',
    topic: 'Judicial Service Commission Composition',
    subtopicId: 'CON-JUD-07',
    subtopic: 'Article 148 — Five-Member Judicial Service Commission (न्याय सेवा आयोग)',
    question:
      'Under **Article 148** of the Constitution of Nepal (2072), which 5 officeholders constitute the **Judicial Service Commission (न्याय सेवा आयोग)** responsible for recommendations on appointment, transfer, promotion, and departmental action for Gazetted Judicial Service officers?',
    questionNe:
      'नेपालको संविधान (२०७२) को **धारा १४८** बमोजिम सङ्घीय न्याय सेवाको राजपत्रांकित पदमा नियुक्ति, सरुवा, बढुवा वा विभागीय कारबाहीको सिफारिस गर्ने ५ सदस्यीय **न्याय सेवा आयोग** मा को–को रहन्छन्?',
    options: [
      {
        key: 'A',
        text: 'Prime Minister (Chair), Home Minister, Finance Secretary, IGP, and Chief Secretary',
        textNe: 'प्रधानमन्त्री (अध्यक्ष), गृहमन्त्री, अर्थसचिव, प्रहरी महानिरीक्षक र मुख्यसचिव',
      },
      {
        key: 'B',
        text: 'Nepal Bar Association President (Chair) and 4 Senior Advocates',
        textNe: 'नेपाल बार एशोसिएसनका अध्यक्ष (अध्यक्ष) र ४ वरिष्ठ अधिवक्ता',
      },
      {
        key: 'C',
        text: 'Chief Justice (Chair), Federal Minister for Law and Justice, Senior-most Supreme Court Justice, Chairperson of the Public Service Commission, and the Attorney General',
        textNe: 'प्रधानन्यायाधीश (अध्यक्ष), सङ्घीय कानुन तथा न्याय मन्त्री, सर्वोच्च अदालतका वरिष्ठतम न्यायाधीश, लोक सेवा आयोगका अध्यक्ष र महान्यायाधिवक्ता',
      },
      {
        key: 'D',
        text: 'Speaker of HoR (Chair), CIAA Chief, Auditor General, Election Commissioner, and Cabinet Secretary',
        textNe: 'प्रतिनिधिसभाका सभामुख (अध्यक्ष), अख्तियार प्रमुख, महालेखापरीक्षक, निर्वाचन आयुक्त र मन्त्रिपरिषद् सचिव',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Under Article 148(1), the 5-member Judicial Service Commission comprises the Chief Justice (Chairperson), Federal Minister for Law & Justice, senior-most Justice of the Supreme Court, Chairperson of the Public Service Commission, and the Attorney General.',
    explanationNe:
      'धारा १४८(१) अनुसार न्याय सेवा आयोगमा प्रधानन्यायाधीश (अध्यक्ष), सङ्घीय कानुन तथा न्याय मन्त्री, सर्वोच्च अदालतका वरिष्ठतम न्यायाधीश, लोक सेवा आयोगका अध्यक्ष र महान्यायाधिवक्ता सदस्य रहन्छन्।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072) — Article 148',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
  },
  {
    id: 'PSC-LAW-547',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Constitution & Governance',
    topicId: 'CON-LOC',
    topic: 'Local Executive Power & Candidate Age Threshold',
    subtopicId: 'CON-LOC-04',
    subtopic: 'Articles 214 & 215 — Local Executive Vesting & 21-Year Minimum Age Qualification',
    question:
      'Under **Articles 214 and 215** of the Constitution of Nepal (2072), in which body is local executive power vested, and what is the minimum age required for a Nepali citizen to contest election as Chairperson, Vice-Chairperson, Ward Chairperson, or Member of a Village Executive?',
    questionNe:
      'नेपालको संविधान (२०७२) को **धारा २१४ र २१५** अनुसार स्थानीय तहको कार्यकारिणी अधिकार कहाँ निहित हुन्छ र गाउँपालिका अध्यक्ष, उपाध्यक्ष, वडा अध्यक्ष वा सदस्य पदमा उम्मेदवार हुन न्यूनतम कति वर्ष उमेर पूरा भएको हुनुपर्छ?',
    options: [
      {
        key: 'A',
        text: 'Chief District Officer; minimum age 30 years',
        textNe: 'प्रमुख जिल्ला अधिकारी; न्यूनतम उमेर ३० वर्ष',
      },
      {
        key: 'B',
        text: 'Village Executive (गाउँ कार्यपालिका) or Municipal Executive (नगर कार्यपालिका); minimum age 21 years',
        textNe: 'गाउँ कार्यपालिका वा नगर कार्यपालिकामा निहित; न्यूनतम उमेर २१ वर्ष पूरा भएको',
      },
      {
        key: 'C',
        text: 'Provincial Chief Minister’s Secretariat; minimum age 25 years',
        textNe: 'प्रदेश मुख्यमन्त्रीको सचिवालय; न्यूनतम उमेर २५ वर्ष',
      },
      {
        key: 'D',
        text: 'District Coordination Committee; minimum age 35 years',
        textNe: 'जिल्ला समन्वय समिति; न्यूनतम उमेर ३५ वर्ष',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Article 214 vests local executive power in the Village Executive or Municipal Executive. Article 215(5) (and Art. 216(5) for Municipalities) sets the minimum age at 21 years — lower than 25 years for HoR/Provincial Assembly and 35 years for National Assembly/President.',
    explanationNe:
      'धारा २१४ ले स्थानीय तहको कार्यकारिणी अधिकार गाउँ कार्यपालिका वा नगर कार्यपालिकामा निहित रहने र धारा २१५(५) तथा २१६(५) ले स्थानीय तहको निर्वाचनमा उम्मेदवार हुन न्यूनतम २१ वर्ष उमेर पूरा भएको हुनुपर्ने व्यवस्था गरेको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072) — Articles 214 & 215',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
  },
  {
    id: 'PSC-LAW-548',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Constitution & Governance',
    topicId: 'CON-COM',
    topic: 'Part 27 Specialized Constitutional Commissions',
    subtopicId: 'CON-COM-08',
    subtopic: 'Articles 252–264 — Size (1+4 Members) & 6-Year Non-Renewable Term of Seven Thematic Commissions',
    question:
      'What uniform organizational structure and tenure does **Part 27 (Articles 252–264)** of the Constitution of Nepal (2072) prescribe for each of the seven thematic commissions (Women, Dalit, Inclusion, Indigenous Nationalities, Madhesi, Tharu, and Muslim Commissions)?',
    questionNe:
      'नेपालको संविधान (२०७२) को **भाग २७ (धारा २५२–२६४)** अन्तर्गतका सातवटा विषयगत संवैधानिक आयोग (महिला, दलित, समावेशी, आदिवासी जनजाति, मधेशी, थारू र मुस्लिम आयोग) को साझा संरचना र पदावधि के रहेको छ?',
    options: [
      {
        key: 'A',
        text: '1 Chairperson + 2 Members serving a 4-year term renewable twice',
        textNe: '१ अध्यक्ष + २ सदस्य, दुई पटक नवीकरण हुने ४ वर्षे कार्यकाल',
      },
      {
        key: 'B',
        text: '7 Members elected directly by voters for a 5-year term',
        textNe: 'मतदाताबाट प्रत्यक्ष निर्वाचित ७ सदस्य, ५ वर्षे कार्यकाल',
      },
      {
        key: 'C',
        text: '1 Chairperson + up to 6 Secretaries appointed by Cabinet without age limit',
        textNe: 'उमेर हद बिना मन्त्रिपरिषद्बाट नियुक्त १ अध्यक्ष + ६ सचिव',
      },
      {
        key: 'D',
        text: 'Each commission consists of 1 Chairperson and 4 Members, serving a non-renewable 6-year term (with a mandatory retirement age of 65 years and 10 years of domain experience / age 45)',
        textNe: 'प्रत्येक आयोगमा १ अध्यक्ष र ४ अन्य सदस्य गरी ५ सदस्य रहने, पुनः नियुक्ति नहुने ६ वर्षे पदावधि (६५ वर्ष उमेर हद र कम्तीमा ४५ वर्ष उमेर/१० वर्ष सम्बन्धित क्षेत्रको अनुभव)',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'All seven Part 27 commissions — Women (Art. 252), Dalit (Art. 255), Inclusion (Art. 258), Adibasi Janajati (Art. 261), Madhesi (Art. 262), Tharu (Art. 263), and Muslim (Art. 264) — share a 1 Chairperson + 4 Member structure, a 6-year non-renewable term, 45-year minimum age, and 65-year upper age ceiling.',
    explanationNe:
      'संविधानको भाग २७ अन्तर्गतका सातवटै आयोग (महिला–२५२, दलित–२५५, समावेशी–२५८, आदिवासी जनजाति–२६१, मधेशी–२६२, थारू–२६३ र मुस्लिम–२६४) मा १ अध्यक्ष र ४ सदस्य रहने र ६ वर्षे (पुनः नियुक्ति नहुने, ६५ वर्ष उमेर हद) कार्यकाल तोकिएको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072) — Part 27 (Articles 252–264)',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
  },
  {
    id: 'PSC-LAW-549',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-CORP',
    topic: 'Corporate Regulation — Companies Act, 2063 BS',
    subtopicId: 'LAW-CORP-01',
    subtopic: 'Private vs Public Company Rules Under the Companies Act, 2063 (2074 Amendment)',
    question:
      'Under the **Companies Act, 2063 BS** (as amended in 2074 BS), which rule accurately distinguishes a **Private Company** from a **Public Company** registered at the Office of the Company Registrar?',
    questionNe:
      '**कम्पनी ऐन, २०६३** (२०७४ को संशोधनसहित) बमोजिम कम्पनी रजिष्ट्रारको कार्यालयमा दर्ता हुने **प्राइभेट कम्पनी** र **पब्लिक कम्पनी** बीचको सही कानुनी भिन्नता कुन हो?',
    options: [
      {
        key: 'A',
        text: 'A Private Company can issue public IPO shares without SEBON prospectus approval, whereas a Public Company cannot have more than 20 shareholders',
        textNe: 'प्राइभेट कम्पनीले बिना विवरणपत्र सार्वजनिक IPO निष्कासन गर्न पाउने तर पब्लिक कम्पनीमा २० भन्दा बढी शेयरधनी हुन नपाउने',
      },
      {
        key: 'B',
        text: 'A Private Company may have up to 101 shareholders and cannot invite the public to buy its securities, whereas a Public Company requires at least 7 promoters, has no upper shareholder cap, and generally requires minimum NPR 10 million paid-up capital',
        textNe: 'प्राइभेट कम्पनीमा बढीमा १०१ जनासम्म शेयरधनी हुन सक्छन् र सर्वसाधारणमा धितोपत्र निष्कासन गर्न पाइँदैन; पब्लिक कम्पनी स्थापना गर्न कम्तीमा ७ जना संस्थापक चाहिन्छ, शेयरधनीको अधिकतम सीमा हुँदैन र सामान्यतया न्यूनतम रु. १ करोड चुक्ता पुँजी आवश्यक पर्छ',
      },
      {
        key: 'C',
        text: 'Only Private Companies have perpetual succession and separate legal personality',
        textNe: 'प्राइभेट कम्पनीको मात्र अविच्छिन्न उत्तराधिकार र छुट्टै कानुनी व्यक्तित्व हुने',
      },
      {
        key: 'D',
        text: 'Public Companies are exempt from annual financial audits under all circumstances',
        textNe: 'पब्लिक कम्पनीलाई कुनै पनि अवस्थामा वार्षिक लेखापरीक्षण गर्न नपर्ने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'The 2074 BS amendment to the Companies Act 2063 raised the maximum shareholder limit of a Private Company from 50 to 101 while prohibiting public securities solicitation; a Public Company requires at least 7 promoters, has unlimited shareholders, and normally needs NPR 10 million minimum paid-up capital.',
    explanationNe:
      'कम्पनी ऐन, २०६३ (२०७४ को संशोधन) अनुसार प्राइभेट कम्पनीमा शेयरधनीको अधिकतम सङ्ख्या ५० बाट बढाई १०१ पुर्‍याइएको छ र सर्वसाधारणलाई शेयर खरिद गर्न आह्वान गर्न पाउँदैन; पब्लिक कम्पनीका लागि कम्तीमा ७ संस्थापक, असीमित शेयरधनी र सामान्यतया रु. १ करोड न्यूनतम चुक्ता पुँजी आवश्यक हुन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Companies Act, 2063 BS (with 2074 BS Amendment)',
    sourcePath: '/materials/companies-act-2063.pdf',
  },
  {
    id: 'PSC-LAW-550',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Constitution & Governance',
    topicId: 'CON-INT',
    topic: 'Federal Institutional Architecture Verification',
    subtopicId: 'CON-INT-05',
    subtopic: 'Articles 175, 223, 240 & 250 — Provincial Assembly, Local Assembly, OAG & NNRFC',
    question:
      'Which of the following statements regarding Nepal’s constitutional institutions under **Articles 175, 223, 240, and 250** of the Constitution of Nepal (2072) are accurate? (Select all correct options)',
    questionNe:
      'नेपालको संविधान (२०७२) का **धारा १७५, २२३, २४० र २५०** अन्तर्गतका संवैधानिक निकाय तथा व्यवस्थाहरू सम्बन्धी तलका कुन–कुन कथनहरू सही छन्? (सही सबै विकल्प छान्नुहोस्)',
    options: [
      {
        key: 'A',
        text: 'Under Article 175, each Provincial Assembly consists of members elected via 60% FPTP (twice the province’s HoR FPTP seats) plus 40% proportional representation',
        textNe: 'धारा १७५ अनुसार प्रत्येक प्रदेश सभामा ६०% प्रत्यक्ष (सङ्घीय प्रतिनिधिसभा प्रत्यक्ष सिटको दोब्बर) र ४०% समानुपातिक निर्वाचन प्रणालीबाट सदस्य निर्वाचित हुन्छन्',
      },
      {
        key: 'B',
        text: 'Under Article 240, the Auditor General (महालेखापरीक्षक) is appointed by the President on the recommendation of the Constitutional Council for a 6-year term',
        textNe: 'धारा २४० अनुसार संवैधानिक परिषद्को सिफारिसमा राष्ट्रपतिबाट ६ वर्षे पदावधिका लागि महालेखापरीक्षकको नियुक्ति हुन्छ',
      },
      {
        key: 'C',
        text: 'Under Article 250, the National Natural Resources and Fiscal Commission (राष्ट्रिय प्राकृतिक स्रोत तथा वित्त आयोग) consists of a Chairperson and 4 other members (5 total)',
        textNe: 'धारा २५० अनुसार राष्ट्रिय प्राकृतिक स्रोत तथा वित्त आयोगमा अध्यक्ष र अन्य ४ जना सदस्य गरी जम्मा ५ जना रहन्छन्',
      },
      {
        key: 'D',
        text: 'Under Article 223, a Village or Municipal Assembly has a 7-year term and may be dissolved at any time by the Chief District Officer',
        textNe: 'धारा २२३ अनुसार गाउँ सभा वा नगर सभाको कार्यकाल ७ वर्षको हुन्छ र प्रमुख जिल्ला अधिकारीले जुनसुकै बेला विघटन गर्न सक्छन्',
      },
    ],
    correct_options: ['A', 'B', 'C'],
    is_multi_select: true,
    explanation:
      'Articles 175 (60/40 Provincial Assembly composition with FPTP seats = 2× province’s HoR FPTP seats), 240 (Auditor General 6-year term on Constitutional Council recommendation), and 250 (NNRFC 1 Chair + 4 Members = 5) are exact. Under Article 225, a Local Assembly’s term is 5 years and it cannot be arbitrarily dissolved by a CDO (D is false).',
    explanationNe:
      'धारा १७५ (प्रदेश सभाको ६०/४० संरचना), धारा २४० (महालेखापरीक्षकको ६ वर्षे कार्यकाल) र धारा २५० (वित्त आयोगमा १ अध्यक्ष + ४ सदस्य) सही छन्। धारा २२५ अनुसार स्थानीय सभाको कार्यकाल ५ वर्षको हुन्छ र प्रजिअले विघटन गर्न मिल्दैन (D गलत)।',
    difficulty: 'Hard',
    marks: 2,
    sourceTitle: 'Constitution of Nepal (2072) — Articles 175, 225, 240 & 250',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
  },
];

export const EXTRA_BATCH18_PLANNING_AND_IQ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'PSC-PLN-616',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Development & Planning',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II/III: Economic Development & Planning',
    subject: 'Development Planning',
    topicId: 'PLN-ECON',
    topic: 'Inequality Metrics Beyond Gini Coefficient',
    subtopicId: 'PLN-ECON-21',
    subtopic: 'Palma Ratio — Tail Sensitivity (Top 10% vs Bottom 40% Income Share)',
    question:
      'In development planning and household welfare diagnostics (such as evaluating NLSS income distribution), why is the **Palma Ratio** frequently used alongside the Gini coefficient, and how is it computed?',
    questionNe:
      'विकास योजना तथा घरधुरी कल्याण विश्लेषणमा जिनी गुणांकसँगै **पाल्मा अनुपात (Palma Ratio)** किन प्रयोग गरिन्छ र यसको गणना कसरी गरिन्छ?',
    options: [
      {
        key: 'A',
        text: 'Ratio of urban GDP to agricultural GDP; measures sectoral industrialization',
        textNe: 'सहरी कुल गार्हस्थ्य उत्पादन र कृषि उत्पादनको अनुपात; क्षेत्रीय औद्योगिकीकरण मापन गर्न',
      },
      {
        key: 'B',
        text: 'Ratio of the richest 10% of the population’s share of gross national income divided by the poorest 40%’s share — addressing Gini’s relative insensitivity to extreme upper and lower income tails',
        textNe: 'सबैभन्दा धनी १०% जनसङ्ख्याको कुल राष्ट्रिय आयको हिस्सालाई सबैभन्दा गरिब ४०% जनसङ्ख्याको आय हिस्साले भाग गरी निकालिने अनुपात — जसले माथिल्लो र तल्लो आय वर्गको चरम असमानतालाई स्पष्ट देखाउँछ',
      },
      {
        key: 'C',
        text: 'Ratio of total external debt service to annual merchandise exports',
        textNe: 'कुल वैदेशिक ऋण सेवा खर्च र वार्षिक वस्तु निर्यातको अनुपात',
      },
      {
        key: 'D',
        text: 'Ratio of central bank policy rate to commercial bank base rate',
        textNe: 'केन्द्रीय बैंकको नीतिगत दर र वाणिज्य बैंकको आधार दरको अनुपात',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Developed from economist Gabriel Palma’s observation that the middle 50% (deciles 5–9) consistently capture roughly half of national income across countries, the Palma Ratio = (Income share of top 10%) / (Income share of bottom 40%), highlighting polarization at the tails where the Gini coefficient is less responsive.',
    explanationNe:
      'अर्थशास्त्री ग्याब्रियल पाल्माका अनुसार मध्यम ५०% वर्गको आय हिस्सा प्रायः स्थिर रहने भएकाले चरम धनी (माथिल्लो १०%) र गरिब (तल्लो ४०%) बीचको असमानता स्पष्ट देखाउन पाल्मा अनुपात (Top 10% / Bottom 40%) प्रयोग गरिन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Development Economics & Inequality Metrics — UNDP / World Bank Reference',
    sourcePath: '/materials/psc-planning-economics.pdf',
  },
  {
    id: 'PSC-PLN-617',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Development & Planning',
    post: 'Section Officer / Planning Specialist target',
    paper: 'Paper II/III: Economic Development & Planning',
    subject: 'Development Planning',
    topicId: 'PLN-ECON',
    topic: 'Normative Welfare & Inequality Measurement',
    subtopicId: 'PLN-ECON-22',
    subtopic: 'Atkinson Index — Inequality Aversion Parameter (ε) & Equally Distributed Equivalent Income',
    question:
      'What distinctive feature separates the **Atkinson Index** from purely descriptive inequality statistics like variance or the coefficient of variation?',
    questionNe:
      'सामान्य तथ्याङ्कीय असमानता सूचकहरूको तुलनामा **एट्किन्सन सूचकाङ्क (Atkinson Index)** को विशिष्ट विशेषता के हो?',
    options: [
      {
        key: 'A',
        text: 'It measures only nominal exchange rate depreciation across fiscal quarters',
        textNe: 'यसले त्रैमासिक मौद्रिक विनिमय दर ह्रास मात्र मापन गर्छ',
      },
      {
        key: 'B',
        text: 'It excludes all rural households from income aggregation',
        textNe: 'यसले ग्रामीण घरधुरीलाई आय गणनामा समावेश नै गर्दैन',
      },
      {
        key: 'C',
        text: 'It embeds an explicit social inequality-aversion parameter (ε ≥ 0), measuring the fraction of aggregate income society would willingly sacrifice if distributed equally to attain equal social welfare',
        textNe: 'यसमा समाजको असमानता–अरुचि प्राचल (Inequality-aversion parameter ε ≥ 0) समावेश हुन्छ र समान सामाजिक कल्याण हासिल गर्न समान वितरण गरिएमा कति अंश कुल आय त्याग गर्न सकिन्थ्यो भन्ने मापन गर्छ',
      },
      {
        key: 'D',
        text: 'It requires all citizens to earn identical pre-tax salaries before calculation',
        textNe: 'गणनापूर्व सबै नागरिकको करअघिको तलब बराबर हुनु अनिवार्य छ',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Anthony Atkinson (1970) derived an explicit welfare-theoretic index $A_\\varepsilon = 1 - (y_{EDE}/\\mu)$, where higher values of $\\varepsilon$ place greater social weight on transfers to the lowest-income deciles.',
    explanationNe:
      'एन्थोनी एट्किन्सन (१९७०) द्वारा प्रतिपादित एट्किन्सन सूचकाङ्क कल्याणकारी अर्थशास्त्रमा आधारित छ, जहाँ असमानता–अरुचि प्राचल (ε) जति उच्च हुन्छ, न्यून आय वर्गको आय वृद्धिमा त्यति नै बढी सामाजिक भार दिइन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Development Economics & Welfare Planning Reference',
    sourcePath: '/materials/psc-planning-economics.pdf',
  },
  {
    id: 'PSC-PLN-618',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Development & Planning',
    post: 'Section Officer / Federalism & Public Finance target',
    paper: 'Paper II/III: Economic Development & Planning',
    subject: 'Development Planning',
    topicId: 'PLN-FIN',
    topic: 'Local Public Finance & Fiscal Federalism Theory',
    subtopicId: 'PLN-FIN-09',
    subtopic: 'Tiebout Hypothesis ("Voting with One’s Feet") in Decentralized Service Delivery',
    question:
      'In fiscal federalism theory, what does the **Tiebout Hypothesis (1956)** — often summarized as **"voting with one’s feet"** — propose regarding local public goods?',
    questionNe:
      'वित्तीय सङ्घीयताको सिद्धान्तमा **"Voting with One’s Feet" भनिने टायबोट परिकल्पना (Tiebout Hypothesis, 1956)** ले स्थानीय सार्वजनिक वस्तु र सेवाका बारेमा के प्रतिपादन गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'Central ministries must set identical property tax rates across all municipalities',
        textNe: 'केन्द्रीय मन्त्रालयले सबै नगरपालिकामा एउटै सम्पत्ति कर दर तोक्नुपर्छ',
      },
      {
        key: 'B',
        text: 'When citizens are mobile and local governments offer diverse tax-and-service packages, households reveal their true preferences by relocating to the municipality matching their preferred mix — driving efficient decentralized provision',
        textNe: 'नागरिकहरू बसाइँ सर्न स्वतन्त्र हुँदा र स्थानीय तहहरूले फरक–फरक कर तथा सेवा प्याकेज प्रदान गर्दा घरधुरीहरूले आफू अनुकूल सेवा–कर संयोजन भएको स्थानीय तह रोजेर बसाइँ सर्छन्, जसले स्थानीय सेवा वितरणमा दक्षता बढाउँछ',
      },
      {
        key: 'C',
        text: 'Local governments should never levy user fees on water or sanitation',
        textNe: 'स्थानीय सरकारले खानेपानी वा सरसफाइमा कहिल्यै सेवा शुल्क लगाउन हुँदैन',
      },
      {
        key: 'D',
        text: 'National defense should be decentralized down to individual ward committees',
        textNe: 'राष्ट्रिय सुरक्षा व्यवस्था वडा समितिसम्म विकेन्द्रीकृत गरिनुपर्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Charles Tiebout argued that unlike pure national public goods (which suffer from free-riding and preference-revelation failures), local public goods can achieve near-market allocative efficiency if mobile households select jurisdictions whose tax-benefit mix matches their preferences.',
    explanationNe:
      'चार्ल्स टायबोटका अनुसार राष्ट्रिय सार्वजनिक वस्तुमा उपभोक्ताको वास्तविक प्राथमिकता थाहा पाउन कठिन भए पनि स्थानीय स्तरमा कर–सेवाको भिन्न प्याकेज उपलब्ध हुँदा नागरिकले आफू अनुकूल पालिका रोज्ने ("voting with one’s feet") प्रक्रियाबाट दक्षता प्राप्त हुन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Public Finance & Fiscal Federalism Theory',
    sourcePath: '/materials/psc-planning-economics.pdf',
  },
  {
    id: 'PSC-PLN-619',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Development & Planning',
    post: 'Section Officer / Public Economics target',
    paper: 'Paper II/III: Economic Development & Planning',
    subject: 'Development Planning',
    topicId: 'PLN-FIN',
    topic: 'Public Expenditure Growth Dynamics',
    subtopicId: 'PLN-FIN-10',
    subtopic: 'Wagner’s Law of Increasing State Activity',
    question:
      'According to **Wagner’s Law of Increasing State Activity** in public economics, what happens to the **relative size of government expenditure (share of GDP)** as an economy industrializes and per-capita real income grows?',
    questionNe:
      'सार्वजनिक अर्थशास्त्रमा **वाग्नरको राज्य क्रियाकलाप वृद्धिको नियम (Wagner’s Law)** अनुसार अर्थतन्त्र औद्योगिकीकरण हुँदै जाँदा र प्रतिव्यक्ति वास्तविक आय बढ्दै जाँदा कुल गार्हस्थ्य उत्पादनमा **सरकारी खर्चको सापेक्षिक हिस्सा** मा के परिवर्तन आउँछ?',
    options: [
      {
        key: 'A',
        text: 'Government expenditure shrinks steadily toward zero as markets replace all administration',
        textNe: 'सरकारी खर्च क्रमशः शून्यतर्फ घट्दै जान्छ',
      },
      {
        key: 'B',
        text: 'Public spending remains strictly frozen at 5% of base-year GDP forever',
        textNe: 'सार्वजनिक खर्च सधैँ आधार वर्षको कुल गार्हस्थ्य उत्पादनको ५% मै स्थिर रहन्छ',
      },
      {
        key: 'C',
        text: 'Public expenditure grows faster than GDP (income elasticity > 1) because rising urbanization, regulatory complexity, infrastructure needs, and income-elastic demand for education/health/welfare expand state functions',
        textNe: 'सहरीकरण, नियामक जटिलता, पूर्वाधार आवश्यकता र शिक्षा–स्वास्थ्य–कल्याणकारी सेवाको आय–लचकता १ भन्दा बढी हुने भएकाले सरकारी खर्च कुल गार्हस्थ्य उत्पादनभन्दा तीव्र गतिमा बढ्छ',
      },
      {
        key: 'D',
        text: 'Only military payroll expands while all social sectors vanish',
        textNe: 'सबै सामाजिक क्षेत्र समाप्त भई केवल सैनिक तलब मात्र बढ्छ',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'German economist Adolph Wagner observed a long-run secular tendency for public expenditure to rise as a percentage of GDP with economic development due to administrative/legal complexity, urban social friction, natural monopolies, and income-elastic demand for cultural/welfare services.',
    explanationNe:
      'जर्मन अर्थशास्त्री एडोल्फ वाग्नरका अनुसार आर्थिक विकाससँगै प्रशासनिक र कानुनी जटिलता, सहरीकरण, पूर्वाधार विस्तार तथा शिक्षा–स्वास्थ्य जस्ता कल्याणकारी सेवाको माग आयभन्दा तीव्र बढ्ने हुँदा सरकारी खर्चको हिस्सा वृद्धि हुन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Public Finance & Expenditure Theory',
    sourcePath: '/materials/psc-planning-economics.pdf',
  },
  {
    id: 'PSC-PLN-620',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Development & Planning',
    post: 'Section Officer / Macroeconomic Policy target',
    paper: 'Paper II/III: Economic Development & Planning',
    subject: 'Development Planning',
    topicId: 'PLN-ECON',
    topic: 'Tax Policy & Inflation Interaction',
    subtopicId: 'PLN-ECON-23',
    subtopic: 'Fiscal Drag (Bracket Creep) Under Unindexed Progressive Taxation',
    question:
      'In macroeconomic fiscal analysis, what mechanism is meant by **"Fiscal Drag" (or "Bracket Creep")**?',
    questionNe:
      'समष्टिगत वित्तीय विश्लेषणमा **"फिस्कल ड्र्याग" (Fiscal Drag वा Bracket Creep)** ले कुन आर्थिक प्रक्रियालाई जनाउँछ?',
    options: [
      {
        key: 'A',
        text: 'Deliberate elimination of all indirect customs tariffs at border checkpoints',
        textNe: 'सीमा नाकाबाट सबै अप्रत्यक्ष भन्सार महसुल जानीजानी खारेज गर्नु',
      },
      {
        key: 'B',
        text: 'Inflation pushes nominal wages upward into higher progressive income-tax brackets without a matching indexation of tax thresholds, increasing real tax burdens and dampening aggregate demand without explicit tax-rate legislation',
        textNe: 'मुद्रास्फीतिका कारण कर सीमा समायोजन नगरी नै नाममात्र ज्याला वृद्धि हुँदा करदाता माथिल्लो प्रगतिशील कर स्ल्याबमा पुग्छन् र ऐन संशोधन बिना नै वास्तविक कर भार बढेर समग्र मागमा संकुचन आउँछ',
      },
      {
        key: 'C',
        text: 'Delay in printing paper currency notes by the central bank mint',
        textNe: 'केन्द्रीय बैंकको टक्सारबाट कागजी नोट छपाइमा हुने ढिलाइ',
      },
      {
        key: 'D',
        text: 'Zero-interest sovereign bonds issued strictly to commercial farmers',
        textNe: 'व्यावसायिक किसानलाई मात्र जारी गरिने शून्य–ब्याज सरकारी ऋणपत्र',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'When tax brackets are fixed in nominal terms, inflation creates "bracket creep": households pay a higher average tax rate even if real income is unchanged. This extra tax collection drains disposable income ("fiscal drag"), acting as an unlegislated contractionary check during inflationary booms.',
    explanationNe:
      'कर स्ल्याब नाममात्रको मूल्यमा स्थिर रहँदा मुद्रास्फीतिले तलब बढाए पनि वास्तविक आय नबढ्दै करदाता उच्च कर दरको दायरामा पर्छन्; यसबाट सरकारको कर राजस्व बढ्ने र उपभोग माग घट्ने अवस्थालाई फिस्कल ड्र्याग भनिन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Macroeconomic Fiscal Policy & Tax Administration',
    sourcePath: '/materials/psc-planning-economics.pdf',
  },
  {
    id: 'PSC-PLN-621',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Development & Planning',
    post: 'Section Officer / Public Sector Management target',
    paper: 'Paper II/III: Economic Development & Planning',
    subject: 'Development Planning',
    topicId: 'PLN-ECON',
    topic: 'Public Service Cost Escalation',
    subtopicId: 'PLN-ECON-24',
    subtopic: 'Baumol’s Cost Disease in Education, Healthcare & Public Administration',
    question:
      'What structural phenomenon in public-sector budgeting does **Baumol’s Cost Disease** explain?',
    questionNe:
      'सार्वजनिक क्षेत्रको बजेट व्यवस्थापनमा **बाउमोलको लागत रोग (Baumol’s Cost Disease)** ले कुन संरचनात्मक प्रवृत्तिलाई व्याख्या गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'Falling real wages in software engineering due to open-source libraries',
        textNe: 'ओपन–सोर्स पुस्तकालयका कारण सफ्टवेयर इन्जिनियरिङमा घट्दो वास्तविक ज्याला',
      },
      {
        key: 'B',
        text: 'Permanent elimination of hospital costs through generic medicine procurement',
        textNe: 'जेनेरिक औषधि खरिदबाट अस्पतालको खर्च सधैँका लागि समाप्त हुनु',
      },
      {
        key: 'C',
        text: 'Overestimation of hydropower construction schedules during monsoon season',
        textNe: 'वर्षायाममा जलविद्युत् निर्माण तालिकाको अति–अनुमान',
      },
      {
        key: 'D',
        text: 'Rising unit costs in labor-intensive personal services (teaching, healthcare, civil administration, policing) because wages must rise in step with high-productivity manufacturing/tech sectors despite limited scope for labor-saving automation',
        textNe: 'शिक्षण, स्वास्थ्य सेवा, प्रशासन र सुरक्षा जस्ता श्रम–सघन सेवाहरूमा श्रम उत्पादकत्व तीव्र नबढे पनि उच्च उत्पादकत्व भएका उद्योग–प्रविधि क्षेत्रसँग प्रतिस्पर्धा गर्न ज्याला बढाउनै पर्ने भएकाले प्रति–एकाइ लागत निरन्तर बढ्दै जानु',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'William Baumol and William Bowen (1966) showed that sectors with stagnant labor productivity (e.g., classroom teaching, nursing, judiciary) experience steadily rising relative prices ("cost disease") because economy-wide wage growth is pulled up by progressive, capital-intensive sectors.',
    explanationNe:
      'विलियम बाउमोल र विलियम बोवेन (१९६६) का अनुसार उच्च उत्पादकत्व वृद्धि हुने क्षेत्रअनुसार समग्र अर्थतन्त्रमा ज्याला बढ्दा प्रविधिबाट सजिलै प्रतिस्थापन नहुने शिक्षा, स्वास्थ्य र प्रशासनिक सेवाको सापेक्षिक लागत स्वाभाविक रूपले बढ्दै जान्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Public Economics & Budget Management Reference',
    sourcePath: '/materials/psc-planning-economics.pdf',
  },
  {
    id: 'PSC-PLN-622',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Development & Planning',
    post: 'Section Officer / Regulatory Governance target',
    paper: 'Paper II/III: Economic Development & Planning',
    subject: 'Development Planning',
    topicId: 'PLN-ECON',
    topic: 'Information Asymmetry in Credit, Insurance & Public Procurement',
    subtopicId: 'PLN-ECON-25',
    subtopic: 'Distinguishing Adverse Selection vs Moral Hazard (Multi-Select)',
    question:
      'In development finance, social health insurance, and public contracting, which statements accurately distinguish **Adverse Selection** from **Moral Hazard**? (Select all correct options)',
    questionNe:
      'विकास वित्त, सामाजिक स्वास्थ्य बीमा र सार्वजनिक ठेक्कापट्टामा **प्रतिकूल छनोट (Adverse Selection)** र **नैतिक जोखिम (Moral Hazard)** बीचको भिन्नता स्पष्ट पार्ने सही कथनहरू कुन–कुन हुन्? (सही सबै विकल्प छान्नुहोस्)',
    options: [
      {
        key: 'A',
        text: 'Adverse Selection is an ex-ante (pre-contract) hidden-information problem where higher-risk applicants disproportionately enroll or borrow when a uniform price/rate is offered',
        textNe: 'प्रतिकूल छनोट (Adverse Selection) सम्झौतापूर्वको (Ex-ante) लुकेको सूचनाको समस्या हो, जहाँ समान शुल्क वा ब्याजदर तोक्दा उच्च जोखिम भएका पक्षहरू बढी आकर्षित हुन्छन्',
      },
      {
        key: 'B',
        text: 'Moral Hazard is an ex-post (post-contract) hidden-action problem where an insured party, bailed-out bank, or guaranteed contractor takes less care or excessive risk because costs are shifted elsewhere',
        textNe: 'नैतिक जोखिम (Moral Hazard) सम्झौतापछिको (Ex-post) लुकेको कार्यको समस्या हो, जहाँ बीमा सुरक्षा वा सरकारी जमानी पाएपछि सम्बन्धित पक्षले सावधानी घटाई अतिरिक्त जोखिम लिन्छ',
      },
      {
        key: 'C',
        text: 'Co-payments, deductibles, performance bonds, and risk-monitoring audits help mitigate Moral Hazard, whereas screening, credit registries, and mandatory universal pooling mitigate Adverse Selection',
        textNe: 'सह–भुक्तानी (Co-payment), कार्यसम्पादन जमानत र अनुगमनले नैतिक जोखिम घटाउँछन् भने स्क्रिनिङ, कर्जा सूचना र अनिवार्य सर्वव्यापी बीमाले प्रतिकूल छनोट कम गर्छन्',
      },
      {
        key: 'D',
        text: 'Both phenomena occur only in perfectly competitive markets with zero transaction costs and full transparency',
        textNe: 'यी दुवै समस्या शून्य कारोबार लागत र पूर्ण पारदर्शिता भएको पूर्ण प्रतिस्पर्धी बजारमा मात्र देखा पर्दछन्',
      },
    ],
    correct_options: ['A', 'B', 'C'],
    is_multi_select: true,
    explanation:
      'Asymmetric information generates Adverse Selection *before* a contract is signed (hidden type/quality — A) and Moral Hazard *after* signing (hidden effort/risk-taking — B). Deductibles/audits align post-contract incentives while screening/universal mandates address ex-ante selection (C). Perfect information markets exhibit neither (D is false).',
    explanationNe:
      'असममित सूचनाका कारण सम्झौताअघिको छनोट विकृति प्रतिकूल छनोट (A) र सम्झौतापछिको लापरबाही वा अतिरिक्त जोखिम नैतिक जोखिम (B) हो। सह–भुक्तानी र अनिवार्य सर्वव्यापी आबद्धता यसका उपाय हुन् (C); पूर्ण पारदर्शी बजारमा यी समस्या हुँदैनन् (D गलत)।',
    difficulty: 'Hard',
    marks: 2,
    sourceTitle: 'Information Economics & Public Policy Reference',
    sourcePath: '/materials/psc-planning-economics.pdf',
  },
  {
    id: 'PSC-PLN-623',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & IQ',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Mental Ability',
    subject: 'IQ & Aptitude',
    topicId: 'IQ-NUM',
    topic: 'Polynomial Number Series',
    subtopicId: 'IQ-NUM-18',
    subtopic: 'Cubic Plus Quadratic Pattern (n³ + n²)',
    question:
      'Find the missing next number in the following integer sequence: **2, 12, 36, 80, 150, ?**',
    questionNe:
      'तल दिइएको अङ्क शृङ्खलामा प्रश्नवाचक चिन्ह (?) को स्थानमा आउने उपयुक्त सङ्ख्या पत्ता लगाउनुहोस्: **2, 12, 36, 80, 150, ?**',
    options: [
      { key: 'A', text: '240', textNe: '२४०' },
      { key: 'B', text: '248', textNe: '२४८' },
      { key: 'C', text: '252', textNe: '२५२' },
      { key: 'D', text: '264', textNe: '२६४' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Each $n$-th term ($n = 1, 2, 3, 4, 5, 6$) equals $n^3 + n^2$: $1^3+1^2=2$, $2^3+2^2=12$, $3^3+3^2=36$, $4^3+4^2=80$, $5^3+5^2=150$, so the 6th term is $6^3 + 6^2 = 216 + 36 = 252$. (Equivalently, second differences increase linearly: differences are $+10, +24, +44, +70, +102$).',
    explanationNe:
      'शृङ्खलाको प्रत्येक पद $n^3 + n^2$ नियमअनुसार छ: $1^3+1^2=2$, $2^3+2^2=12$, $3^3+3^2=36$, $4^3+4^2=80$, $5^3+5^2=150$। तसर्थ छैटौँ पद $6^3 + 6^2 = 216 + 36 = 252$ हुन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC General Mental Ability Test (GMAT) — Number Reasoning',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-624',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability',
    subject: 'IQ & Aptitude',
    topicId: 'IQ-QNT',
    topic: 'Races & Head-Start Kinematics',
    subtopicId: 'IQ-QNT-19',
    subtopic: 'Linear 1,200 m Race With 150 m Head Start',
    question:
      'In a **1,200 m** track race, Runner `A` runs at a steady **6 m/s** and Runner `B` runs at a steady **5 m/s**. If `A` gives `B` a head start of **150 m** and both start at the same instant, who wins the race and by what distance?',
    questionNe:
      'एक **१,२०० मिटर** दौडमा धावक `A` **६ मि./से.** र धावक `B` **५ मि./से.** को स्थिर गतिमा दौडन्छन्। यदि `A` ले `B` लाई **१५० मिटर** को अग्रता (Head start) दिई दुवै एकैसाथ दौड सुरु गर्दछन् भने दौड कसले कति दूरीले जित्छ?',
    options: [
      { key: 'A', text: 'B wins by 50 meters', textNe: 'B ले ५० मिटरले जित्छ' },
      { key: 'B', text: 'A wins by 50 meters', textNe: 'A ले ५० मिटरले जित्छ' },
      { key: 'C', text: 'A wins by 100 meters', textNe: 'A ले १०० मिटरले जित्छ' },
      { key: 'D', text: 'Both reach the finish line in an exact dead heat', textNe: 'दुवै ठीक एउटै समयमा समाप्ति रेखामा पुग्छन्' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Time taken by `A` to run 1,200 m = $1,200 / 6 = 200$ seconds. In 200 seconds, `B` runs $5 \\times 200 = 1,000$ m. Counting the 150 m head start, `B` has reached only $150 + 1,000 = 1,150$ m when `A` crosses 1,200 m. Hence `A` wins by $1,200 - 1,150 = 50$ meters.',
    explanationNe:
      '`A` लाई १,२०० मिटर पूरा गर्न लाग्ने समय = $१२०० / ६ = २००$ सेकेन्ड। २०० सेकेन्डमा `B` ले $५ \\times २०० = १,०००$ मिटर दौडन्छ र १५० मिटर अग्रता जोड्दा `B` जम्मा $१,१५०$ मिटरमा मात्र पुग्छ। तसर्थ `A` ले ५० मिटरले जित्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC General Mental Ability Test (GMAT) — Speed & Distance',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-625',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability',
    subject: 'IQ & Aptitude',
    topicId: 'IQ-QNT',
    topic: 'Successive Mixture Replacement',
    subtopicId: 'IQ-QNT-20',
    subtopic: 'Repeated Draw-and-Dilute Formula Applied to 40-Liter Cask',
    question:
      'A **40-liter** container is initially filled with pure milk. **8 liters** of milk are drawn out and replaced with water; this exact operation (drawing 8 liters of the mixture and replacing with water) is performed **one more time** (two operations in total). How many liters of pure milk remain in the container?',
    questionNe:
      'शुद्ध दूधले भरिएको **४० लिटर** को भाँडोबाट **८ लिटर** दूध निकाली त्यति नै पानी थपिन्छ। यही प्रक्रिया (मिश्रणबाट ८ लिटर निकाली पानी थप्ने) **थप एक पटक** दोहोर्‍याइन्छ (जम्मा २ पटक)। अब उक्त भाँडोमा कति लिटर शुद्ध दूध बाँकी रहन्छ?',
    options: [
      { key: 'A', text: '24.0 liters', textNe: '२४.० लिटर' },
      { key: 'B', text: '25.0 liters', textNe: '२५.० लिटर' },
      { key: 'C', text: '25.6 liters', textNe: '२५.६ लिटर' },
      { key: 'D', text: '26.4 liters', textNe: '२६.४ लिटर' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'After $n = 2$ replacements of $b = 8$ L from $V = 40$ L, remaining milk $= V(1 - b/V)^n = 40 \\times (1 - 8/40)^2 = 40 \\times (4/5)^2 = 40 \\times 16/25 = 25.6$ liters.',
    explanationNe:
      'सूत्र $V(1 - b/V)^n$ अनुसार $= 40 \\times (1 - 8/40)^2 = 40 \\times (4/5)^2 = 40 \\times 16/25 = 25.6$ लिटर शुद्ध दूध बाँकी रहन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC General Mental Ability Test (GMAT) — Mixtures',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-626',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & IQ',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Mental Ability',
    subject: 'IQ & Aptitude',
    topicId: 'IQ-QNT',
    topic: 'Age Ratio Equations',
    subtopicId: 'IQ-QNT-21',
    subtopic: 'Shifted Two-Point Age Ratio (5 Years Ago vs 5 Years Hence)',
    question:
      '**Five years ago**, the ratio of `A`’s age to `B`’s age was **3 : 2**. **Five years from now**, the ratio of `A`’s age to `B`’s age will become **4 : 3**. What is `A`’s **present age**?',
    questionNe:
      '**५ वर्षअघि** `A` र `B` को उमेरको अनुपात **३ : २** थियो। **अबको ५ वर्षपछि** उनीहरूको उमेरको अनुपात **४ : ३** हुनेछ। हाल `A` को उमेर कति वर्ष हो?',
    options: [
      { key: 'A', text: '25 years', textNe: '२५ वर्ष' },
      { key: 'B', text: '30 years', textNe: '३० वर्ष' },
      { key: 'C', text: '35 years', textNe: '३५ वर्ष' },
      { key: 'D', text: '40 years', textNe: '४० वर्ष' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Let ages 5 years ago be $3k$ and $2k$. After 10 years (i.e., 5 years from now), $(3k + 10)/(2k + 10) = 4/3 \\Rightarrow 9k + 30 = 8k + 40 \\Rightarrow k = 10$. Thus 5 years ago `A` was $3(10) = 30$, making `A`’s present age $30 + 5 = 35$ years (verify: 5 yrs hence $40:30 = 4:3$).',
    explanationNe:
      '५ वर्षअघिको उमेर क्रमशः $3k$ र $2k$ मान्दा १० वर्षको अन्तरपछि $(3k+10)/(2k+10) = 4/3 \\Rightarrow k = 10$ आउँछ। ५ वर्षअघि `A` को उमेर $30$ वर्ष रहेकाले हालको उमेर $30 + 5 = 35$ वर्ष हुन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC General Mental Ability Test (GMAT) — Age Problems',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-627',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & IQ',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Mental Ability',
    subject: 'IQ & Aptitude',
    topicId: 'IQ-SPAT',
    topic: 'Direction Sense & Euclidean Distance',
    subtopicId: 'IQ-SPAT-08',
    subtopic: 'Two-Axis Displacement & Pythagorean Hypotenuse (12–16–20)',
    question:
      'A field surveyor walks **9 km due East** from Base Camp `O`, turns left and walks **12 km due North**, then turns right and walks **7 km due East** to reach Survey Pillar `P`. What is the straight-line distance from Base Camp `O` to Pillar `P`?',
    questionNe:
      'एक सर्भेयर आधार शिविर `O` बाट **९ कि.मि. पूर्व** हिँड्छन्, बायाँ घुमेर **१२ कि.मि. उत्तर** जान्छन् र पुनः दायाँ घुमेर **७ कि.मि. पूर्व** हिँडी सर्भे स्तम्भ `P` मा पुग्छन्। आधार शिविर `O` देखि स्तम्भ `P` बीचको सीधा दूरी कति कि.मि. छ?',
    options: [
      { key: 'A', text: '18 km', textNe: '१८ कि.मि.' },
      { key: 'B', text: '20 km', textNe: '२० कि.मि.' },
      { key: 'C', text: '24 km', textNe: '२४ कि.मि.' },
      { key: 'D', text: '28 km', textNe: '२८ कि.मि.' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Net Eastward displacement $= 9 + 7 = 16$ km; net Northward displacement $= 12$ km. Straight-line distance $= \\sqrt{16^2 + 12^2} = \\sqrt{256 + 144} = \\sqrt{400} = 20$ km.',
    explanationNe:
      'जम्मा पूर्वतर्फको विस्थापन $= ९ + ७ = १६$ कि.मि. र उत्तरतर्फको विस्थापन $= १२$ कि.मि. छ। सीधा दूरी $= \\sqrt{१६^२ + १२^२} = \\sqrt{४००} = २०$ कि.मि. हुन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC General Mental Ability Test (GMAT) — Spatial Orientation',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-628',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability',
    subject: 'IQ & Aptitude',
    topicId: 'IQ-LOG',
    topic: 'Categorical Deduction',
    subtopicId: 'IQ-LOG-11',
    subtopic: 'Three-Premise Quantifier Validity',
    question:
      'Read the three premises carefully and determine which conclusions logically follow:\n**Premises:** (1) All gazetted officers are graduates. (2) No graduate is illiterate. (3) Some engineers are gazetted officers.\n**Conclusions:** I. No gazetted officer is illiterate. II. Some engineers are graduates. III. All graduates are gazetted officers.',
    questionNe:
      'तल दिइएका तीन आधार वाक्यहरू अध्ययन गरी कुन निष्कर्ष(हरू) तार्किक रूपमा निस्कन्छन् छान्नुहोस्:\n**आधार वाक्य:** (१) सबै राजपत्रांकित अधिकृतहरू स्नातक हुन्। (२) कुनै पनि स्नातक निरक्षर छैन। (३) केही इन्जिनियरहरू राजपत्रांकित अधिकृत हुन्।\n**निष्कर्ष:** I. कुनै पनि राजपत्रांकित अधिकृत निरक्षर छैन। II. केही इन्जिनियरहरू स्नातक हुन्। III. सबै स्नातकहरू राजपत्रांकित अधिकृत हुन्।',
    options: [
      { key: 'A', text: 'Only Conclusion I follows', textNe: 'निष्कर्ष I मात्र निस्कन्छ' },
      { key: 'B', text: 'Only Conclusions II and III follow', textNe: 'निष्कर्ष II र III मात्र निस्कन्छन्' },
      { key: 'C', text: 'All Conclusions I, II, and III follow', textNe: 'सबै I, II र III निष्कर्ष निस्कन्छन्' },
      { key: 'D', text: 'Only Conclusions I and II follow', textNe: 'निष्कर्ष I र II मात्र निस्कन्छन्' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Conclusion I follows because Officers $\\subseteq$ Graduates and Graduates $\\cap$ Illiterate $= \\emptyset \\Rightarrow$ Officers $\\cap$ Illiterate $= \\emptyset$. Conclusion II follows because the Engineers who are Officers are inside Graduates. Conclusion III commits the illicit conversion fallacy ($A \\subseteq B \\not\\Rightarrow B \\subseteq A$).',
    explanationNe:
      'सबै अधिकृत स्नातकभित्र पर्ने र कुनै स्नातक निरक्षर नहुने भएकाले निष्कर्ष I सही छ; अधिकृत भएका इन्जिनियरहरू स्वतः स्नातक हुने भएकाले निष्कर्ष II सही छ। तर सबै स्नातक अधिकृत नहुन सक्ने भएकाले निष्कर्ष III गलत छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC General Mental Ability Test (GMAT) — Logical Deduction',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-629',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability',
    subject: 'IQ & Aptitude',
    topicId: 'IQ-COD',
    topic: 'Alphanumeric Hybrid Progression',
    subtopicId: 'IQ-COD-09',
    subtopic: 'Opposite-Letter Mirror With Squared Mid-Number (C4X..L25O)',
    question:
      'Identify the missing alphanumeric term in the series: **C4X, F9U, I16R, L25O, ?**',
    questionNe:
      'तल दिइएको अक्षर–अङ्क शृङ्खलामा प्रश्नवाचक चिन्ह (?) को स्थानमा आउने पद पत्ता लगाउनुहोस्: **C4X, F9U, I16R, L25O, ?**',
    options: [
      { key: 'A', text: 'N36M', textNe: 'N36M' },
      { key: 'B', text: 'O36L', textNe: 'O36L' },
      { key: 'C', text: 'O35K', textNe: 'O35K' },
      { key: 'D', text: 'P49K', textNe: 'P49K' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'First letters step by $+3$: C(3), F(6), I(9), L(12) $\\rightarrow$ **O(15)**. Middle numbers are consecutive squares: $2^2=4, 3^2=9, 4^2=16, 5^2=25 \\rightarrow 6^2 = \\mathbf{36}$. Third letters step by $-3$ (also opposite-alphabet mirrors summing to 27): X(24), U(21), R(18), O(15) $\\rightarrow$ **L(12)**. Result: **O36L**.',
    explanationNe:
      'पहिलो अक्षर $+3$ ले बढ्दा C, F, I, L पछि **O** आउँछ; बीचको सङ्ख्या क्रमशः $2^2, 3^2, 4^2, 5^2$ पछि $6^2 = \\mathbf{36}$ हुन्छ; तेस्रो अक्षर $-3$ ले घट्दा (र पहिलोको उल्टो जोडी बन्दा) X, U, R, O पछि **L** आउँछ। अतः सही उत्तर **O36L** हो।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC General Mental Ability Test (GMAT) — Alphanumeric Coding',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-630',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability',
    subject: 'IQ & Aptitude',
    topicId: 'IQ-CAL',
    topic: 'Modular Calendar Arithmetic',
    subtopicId: 'IQ-CAL-05',
    subtopic: 'Same-Weekday Month Equivalences in a Non-Leap Year (Multi-Select)',
    question:
      'In a standard **non-leap year** (365 days), suppose **April 1** falls on a **Saturday**. Which of the following calendar statements are guaranteed true within that **same year**? (Select all correct options)',
    questionNe:
      'एक सामान्य **अधिक–रहित वर्ष** (३६५ दिन) मा **अप्रिल १** **शनिबार** परेको छ भने सोही वर्षभित्र तलका कुन–कुन कथनहरू गणितीय रूपमा सत्य हुन्छन्? (सही सबै विकल्प छान्नुहोस्)',
    options: [
      { key: 'A', text: 'July 1 also falls on a Saturday', textNe: 'जुलाई १ पनि शनिबार नै पर्दछ' },
      { key: 'B', text: 'March 1 of that same year fell on a Wednesday', textNe: 'सोही वर्षको मार्च १ बुधबार परेको थियो' },
      { key: 'C', text: 'May 15 of that same year falls on a Monday', textNe: 'सोही वर्षको मे १५ सोमबार पर्दछ' },
      { key: 'D', text: 'October 1 of that same year falls on a Tuesday', textNe: 'सोही वर्षको अक्टोबर १ मङ्गलबार पर्दछ' },
    ],
    correct_options: ['A', 'B', 'C'],
    is_multi_select: true,
    explanation:
      'From Apr 1 to Jul 1 = Apr(30) + May(31) + Jun(30) = 91 days ($91 \\equiv 0 \\pmod 7$), so Jul 1 is also Saturday (A true). March has 31 days ($31 \\equiv 3 \\pmod 7$), so Mar 1 = Saturday $- 3 =$ Wednesday (B true). May 1 = Saturday $+ 2 =$ Monday, so May 15 ($+14$) = Monday (C true). From Jul 1 (Sat) to Oct 1 = Jul(31)+Aug(31)+Sep(30) = 92 days ($92 \\equiv 1 \\pmod 7$), making Oct 1 Sunday, not Tuesday (D false).',
    explanationNe:
      'अप्रिल १ बाट जुलाई १ सम्म जम्मा $३०+३१+३० = ९१$ दिन (७ ले पूर्ण भाग जाने) भएकाले जुलाई १ शनिबार हुन्छ (A सही)। मार्चमा ३१ दिन (शेष ३) भएकाले मार्च १ शनिबार $- ३ =$ बुधबार हुन्छ (B सही)। मे १ सोमबार पर्ने भएकाले मे १५ पनि सोमबार हुन्छ (C सही)। जुलाई १ बाट अक्टोबर १ सम्म ९२ दिन (शेष १) हुँदा अक्टोबर १ आइतबार पर्छ (D गलत)।',
    difficulty: 'Hard',
    marks: 2,
    sourceTitle: 'PSC General Mental Ability Test (GMAT) — Calendar Modulo',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
];
