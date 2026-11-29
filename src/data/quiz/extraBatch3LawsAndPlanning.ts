import type { QuizQuestion } from '../../types/assessment';

export const EXTRA_BATCH3_LAWS_QUESTIONS: QuizQuestion[] = [
  {
    id: 'PSC-LAW-261',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Administration / Constitutional Law',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Constitution & Governance',
    topicId: 'CON-STR',
    topic: 'Constitution of Nepal',
    subtopicId: 'CON-STR-05',
    subtopic: 'Citizenship with Gender Identity (Art. 12)',
    question:
      'Under Article 12 of the Constitution of Nepal (2072), a person acquiring citizenship of Nepal by descent has the constitutional right to obtain a citizenship certificate with:',
    questionNe:
      'नेपालको संविधानको धारा १२ बमोजिम वंशजको आधारमा नेपालको नागरिकता प्राप्त गर्ने व्यक्तिले कसको नामबाट र कस्तो पहिचानसहित नागरिकताको प्रमाणपत्र प्राप्त गर्न सक्ने व्यवस्था छ?',
    options: [
      {
        key: 'A',
        text: 'Either mother’s or father’s name, along with gender identity (लैङ्गिक पहिचान)',
        textNe: 'आमा वा बाबुको नामबाट लैङ्गिक पहिचानसहितको नागरिकता',
      },
      {
        key: 'B',
        text: 'Only father’s name without gender identity choice',
        textNe: 'बाबुको नामबाट मात्र र लैङ्गिक पहिचानबिना',
      },
      {
        key: 'C',
        text: 'Only provincial governor’s recommendation',
        textNe: 'प्रदेश प्रमुखको सिफारिसमा मात्र',
      },
      {
        key: 'D',
        text: 'Neither parent’s name if born in urban municipalities',
        textNe: 'सहरी क्षेत्रमा जन्मिएमा बाबुआमाको नाम नराखी',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Article 12 guarantees that a person acquiring citizenship by descent may obtain a citizenship certificate in the name of either the mother or father along with gender identity.',
    explanationNe:
      'संविधानको धारा १२ ले वंशजका आधारमा नागरिकता पाउने व्यक्तिले आमा वा बाबुमध्ये कुनै एकको नामबाट लैङ्गिक पहिचानसहितको नागरिकता प्रमाणपत्र लिन पाउने हक सुनिश्चित गरेको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072) — Core Articles & Rights',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
  },
  {
    id: 'PSC-LAW-262',
    level: 'Gazetted Third Class',
    service: 'Federal Civil Service preparation',
    group: 'Administration / Constitutional Law',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Constitution & Governance',
    topicId: 'CON-STR',
    topic: 'Constitution of Nepal',
    subtopicId: 'CON-STR-02',
    subtopic: 'Double Jeopardy & Ex-Post-Facto Prohibition',
    question:
      'Which procedural safeguards are explicitly guaranteed under Article 20 (Right relating to Justice) of the Constitution of Nepal? (Select all correct options)',
    questionNe:
      'नेपालको संविधानको धारा २० (न्यायसम्बन्धी हक) अन्तर्गत तलकामध्ये कुन-कुन संवैधानिक प्रत्याभूतिहरू समावेश छन्? (सही विकल्पहरू छान्नुहोस्)',
    options: [
      {
        key: 'A',
        text: 'No person shall be punished for an act which was not punishable by law at the time it was committed (prohibition of ex-post-facto criminal punishment)',
        textNe: 'तत्काल प्रचलित कानूनले सजाय नहुने काम गरेबापत सजाय नदिइने (पूर्वप्रभावी दण्ड निषेध)',
      },
      {
        key: 'B',
        text: 'No person shall be prosecuted and punished for the same offense in a court more than once (protection against double jeopardy)',
        textNe: 'कुनै व्यक्ति विरुद्ध अदालतमा एकै कसूरमा एक पटकभन्दा बढी मुद्दा नचलाइने र सजाय नदिइने',
      },
      {
        key: 'C',
        text: 'Every person accused of an offense is presumed innocent until proved guilty',
        textNe: 'कसुर प्रमाणित नभएसम्म कसुरदार नमानिने (निर्दोषिताको अनुमान)',
      },
      {
        key: 'D',
        text: 'A person accused of an offense may be forced to testify against themselves',
        textNe: 'अभियोग लागेको व्यक्तिलाई आफ्नै विरुद्ध साक्षी बन्न बाध्य पार्न सकिने',
      },
    ],
    correct_options: ['A', 'B', 'C'],
    is_multi_select: true,
    explanation:
      'Article 20 prohibits ex-post-facto criminal penalties (Art. 20(4)), guarantees presumption of innocence (Art. 20(5)), forbids double jeopardy (Art. 20(6)), and strictly bars compelling an accused to testify against themselves (Art. 20(7)).',
    explanationNe:
      'धारा २० ले पूर्वप्रभावी फौजदारी सजाय निषेध, निर्दोषिताको अनुमान, दोहोरो सजाय विरुद्धको हक र आफ्नै विरुद्ध साक्षी बन्न बाध्य नपारिने प्रत्याभूति दिएको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072) — Core Articles & Rights',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
  },
  {
    id: 'PSC-LAW-263',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Administration / Constitutional Law',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Constitution & Governance',
    topicId: 'CON-STR',
    topic: 'Constitution of Nepal',
    subtopicId: 'CON-STR-06',
    subtopic: 'Non-Justiciability of Directive Principles (Art. 55)',
    question:
      'Under Article 55 of Part 4 (Directive Principles, Policies and Obligations of the State) of the Constitution of Nepal, what is the legal enforceability status of Directive Principles and State Policies?',
    questionNe:
      'नेपालको संविधानको भाग ४ अन्तर्गत धारा ५५ बमोजिम राज्यका निर्देशक सिद्धान्त, नीति तथा दायित्वको न्यायिक प्रवर्तनीयतासम्बन्धी संवैधानिक व्यवस्था के हो?',
    options: [
      {
        key: 'A',
        text: 'They are NOT enforceable through any court of law, though the State must submit an annual implementation report to the Federal Parliament (Art. 53)',
        textNe: 'यिनीहरू कुनै अदालतमा प्रश्न उठाउन (प्रवर्तन गराउन) सकिँदैनन्, तर सरकारले वार्षिक प्रतिवेदन सङ्घीय संसद्मा पेस गर्नुपर्छ',
      },
      {
        key: 'B',
        text: 'Every policy in Article 51 can be directly enforced by a District Court writ within 7 days',
        textNe: 'धारा ५१ का हरेक नीति ७ दिनभित्र जिल्ला अदालतको रिटबाट प्रवर्तन गर्न सकिन्छ',
      },
      {
        key: 'C',
        text: 'They are binding only on Local Levels and not on the Federal Government',
        textNe: 'यी केवल स्थानीय तहमा मात्र लागू हुन्छन्, सङ्घमा हुँदैनन्',
      },
      {
        key: 'D',
        text: 'The Election Commission adjudicates violations of Article 50',
        textNe: 'धारा ५० उल्लङ्घन भएमा निर्वाचन आयोगले फैसला गर्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Article 55 expressly bars raising questions in any court as to whether matters in Part 4 have been implemented; however, Article 53 obligates the Government of Nepal to submit an annual implementation report to the Federal Parliament.',
    explanationNe:
      'धारा ५५ अनुसार भाग ४ का विषय लागू भए/नभएको भनी अदालतमा प्रश्न उठाउन सकिँदैन, तर धारा ५३ अनुसार सरकारले वार्षिक प्रगति प्रतिवेदन सङ्घीय संसद्मा पेस गर्नुपर्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072) — Core Articles & Rights',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
  },
  {
    id: 'PSC-LAW-264',
    level: 'Gazetted Third Class',
    service: 'Federal Civil Service preparation',
    group: 'Administration / Constitutional Law',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Constitution & Governance',
    topicId: 'CON-ORG',
    topic: 'State Organs & Commissions',
    subtopicId: 'CON-ORG-02',
    subtopic: 'Vote of No Confidence (Art. 100)',
    question:
      'Under Article 100(4)–(5) of the Constitution of Nepal, what twin constitutional safeguards restrict a Vote of No Confidence (अविश्वासको प्रस्ताव) against the Prime Minister?',
    questionNe:
      'नेपालको संविधानको धारा १००(४)–(५) बमोजिम प्रधानमन्त्री विरुद्ध प्रतिनिधिसभामा अविश्वासको प्रस्ताव पेस गर्दा के-के संवैधानिक सर्तहरू पूरा गर्नुपर्दछ?',
    options: [
      {
        key: 'A',
        text: 'It cannot be tabled during the first 2 years after PM’s appointment (nor within 1 year after a failed motion), and must propose an alternative PM candidate',
        textNe: 'प्रधानमन्त्री नियुक्त भएको पहिलो २ वर्षसम्म (र असफल प्रस्तावको १ वर्षभित्र) पेस गर्न नपाइने तथा प्रस्तावमा वैकल्पिक प्रधानमन्त्रीको नाम उल्लेख गर्नुपर्ने',
      },
      {
        key: 'B',
        text: 'It can be filed monthly by the National Assembly without proposing a successor',
        textNe: 'राष्ट्रियसभाले हरेक महिना उत्तराधिकारीको नाम बिना नै पेस गर्न सक्ने',
      },
      {
        key: 'C',
        text: 'It requires unanimous approval of all 7 Chief Ministers',
        textNe: 'सबै ७ मुख्यमन्त्रीको सर्वसम्मत स्वीकृति आवश्यक पर्ने',
      },
      {
        key: 'D',
        text: 'It may only be moved by the Attorney General',
        textNe: 'महान्यायाधिवक्ताले मात्र पेस गर्न पाउने',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'To stabilize federal governments, Article 100(4) imposes a 2-year cooling period from appointment and 1-year gap after a defeated motion, while Article 100(5) mandates a constructive no-confidence motion naming the proposed next Prime Minister.',
    explanationNe:
      'सरकारको स्थायित्वका लागि धारा १००(४) ले नियुक्ति भएको २ वर्षसम्म र प्रस्ताव असफल भएको १ वर्षभित्र अविश्वासको प्रस्ताव ल्याउन नपाइने र धारा १००(५) ले वैकल्पिक प्रधानमन्त्रीको नाम प्रस्ताव गर्नुपर्ने व्यवस्था गरेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072) — Core Articles & Rights',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
  },
  {
    id: 'PSC-LAW-265',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Administration / Constitutional Law',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Constitution & Governance',
    topicId: 'CON-ORG',
    topic: 'State Organs & Commissions',
    subtopicId: 'CON-ORG-01',
    subtopic: 'Ordinance Validity Timeline (Art. 114)',
    question:
      'Under Article 114 of the Constitution of Nepal, if an Ordinance (अध्यादेश) promulgated by the President when Parliament is not in session is NOT repealed earlier, within how many days after the commencement of both Houses’ session does it ipso facto cease to operate if not accepted?',
    questionNe:
      'नेपालको संविधानको धारा ११४ बमोजिम सङ्घीय संसद्को अधिवेशन नचलेको अवस्थामा राष्ट्रपतिबाट जारी भएको अध्यादेश दुवै सदनको बैठक बसेको कति दिनभित्र स्वीकृत नभएमा स्वतः निष्क्रिय हुन्छ?',
    options: [
      { key: 'A', text: '15 days', textNe: '१५ दिन' },
      { key: 'B', text: '30 days', textNe: '३० दिन' },
      { key: 'C', text: '60 days', textNe: '६० दिन' },
      { key: 'D', text: '90 days', textNe: '९० दिन' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Under Article 114(2)(c), an Ordinance must be tabled at the next session of both Houses and automatically ceases to have effect upon expiry of 60 days after the commencement of that session unless accepted by both Houses.',
    explanationNe:
      'धारा ११४(२)(ग) बमोजिम अध्यादेश दुवै सदनमा पेस भई स्वीकृत नभएमा दुवै सदनको बैठक बसेको ६० दिनपछि स्वतः निष्क्रिय हुने व्यवस्था छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072) — Core Articles & Rights',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
  },
  {
    id: 'PSC-LAW-266',
    level: 'Gazetted Third Class',
    service: 'Federal Civil Service preparation',
    group: 'Administration / Constitutional Law',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Constitution & Governance',
    topicId: 'CON-ORG',
    topic: 'State Organs & Commissions',
    subtopicId: 'CON-ORG-03',
    subtopic: 'Impeachment Motion Thresholds (Art. 101)',
    question:
      'Under Article 101(2) of the Constitution of Nepal, what proportion of the total members of the House of Representatives must move an impeachment motion against the Chief Justice or a Constitutional Commission Chief, and what majority is required to pass it?',
    questionNe:
      'नेपालको संविधानको धारा १०१(२) बमोजिम प्रधानन्यायाधीश वा संवैधानिक निकायका प्रमुख विरुद्ध महाभियोग प्रस्ताव दर्ता गर्न र पारित गर्न प्रतिनिधिसभाका तत्काल कायम रहेका सदस्य सङ्ख्याको कति बहुमत आवश्यक पर्दछ?',
    options: [
      {
        key: 'A',
        text: 'One-fourth (1/4) to move the motion; Two-thirds (2/3) majority to pass',
        textNe: 'एक-चौथाइ (१/४) सदस्यले प्रस्ताव पेस गर्ने र दुई-तिहाइ (२/३) बहुमतले पारित गर्ने',
      },
      {
        key: 'B',
        text: 'One-third (1/3) to move; Simple majority (50%+1) to pass',
        textNe: 'एक-तिहाइ (१/३) ले पेस गर्ने र साधारण बहुमतले पारित गर्ने',
      },
      {
        key: 'C',
        text: '10 members to move; 3/4th majority to pass',
        textNe: '१० जनाले पेस गर्ने र तीन-चौथाइ बहुमतले पारित गर्ने',
      },
      {
        key: 'D',
        text: 'Simple majority to move; Unanimous consent to pass',
        textNe: 'साधारण बहुमतले पेस गर्ने र सर्वसम्मतिले पारित गर्ने',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Article 101(2) empowers at least one-fourth (1/4) of the total current HoR members to move an impeachment motion on grounds of serious constitutional violation, incompetence, or misconduct, requiring a two-thirds (2/3) HoR majority to adopt.',
    explanationNe:
      'धारा १०१(२) अनुसार प्रतिनिधिसभामा तत्काल कायम रहेका सम्पूर्ण सदस्य सङ्ख्याको एक-चौथाइ सदस्यले महाभियोग प्रस्ताव पेस गर्न र दुई-तिहाइ बहुमतले पारित गर्न सक्ने प्रावधान छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072) — Core Articles & Rights',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
  },
  {
    id: 'PSC-LAW-267',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Administration / Constitutional Law',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Constitution & Governance',
    topicId: 'CON-ORG',
    topic: 'State Organs & Commissions',
    subtopicId: 'CON-ORG-04',
    subtopic: 'Judicial Council Composition (Art. 153)',
    question:
      'Who chairs the 5-member Judicial Council (न्याय परिषद्) constituted under Article 153 of the Constitution of Nepal to recommend judicial appointments and discipline judges?',
    questionNe:
      'नेपालको संविधानको धारा १५३ बमोजिम न्यायाधीशको नियुक्ति, सरुवा र अनुशासनसम्बन्धी सिफारिस गर्ने ५ सदस्यीय न्याय परिषद्को अध्यक्षता कसले गर्दछन्?',
    options: [
      { key: 'A', text: 'Prime Minister', textNe: 'प्रधानमन्त्री' },
      { key: 'B', text: 'Minister for Law, Justice and Parliamentary Affairs', textNe: 'कानून, न्याय तथा संसदीय मामिला मन्त्री' },
      { key: 'C', text: 'Chief Justice of the Supreme Court', textNe: 'सर्वोच्च अदालतका प्रधानन्यायाधीश' },
      { key: 'D', text: 'Attorney General of Nepal', textNe: 'नेपालका महान्यायाधिवक्ता' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Under Article 153, the 5-member Judicial Council is chaired by the Chief Justice and includes the Federal Law Minister, the senior-most Supreme Court Justice, one jurist appointed on PM’s recommendation, and one senior advocate/jurist on Nepal Bar Association’s recommendation.',
    explanationNe:
      'धारा १५३ अनुसार न्याय परिषद्को अध्यक्ष सर्वोच्च अदालतका प्रधानन्यायाधीश रहन्छन् भने कानून मन्त्री, वरिष्ठतम न्यायाधीश र दुई जना विज्ञ/वरिष्ठ अधिवक्ता सदस्य रहन्छन्।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072) — Core Articles & Rights',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
  },
  {
    id: 'PSC-LAW-268',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Administration / Constitutional Law',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Constitution & Governance',
    topicId: 'CON-ORG',
    topic: 'State Organs & Commissions',
    subtopicId: 'CON-ORG-05',
    subtopic: 'Attorney General Role (Art. 157–158)',
    question:
      'Which statement accurately reflects the constitutional status and powers of the Attorney General of Nepal under Articles 157 and 158 of the Constitution?',
    questionNe:
      'नेपालको संविधानको धारा १५७ र १५८ बमोजिम नेपालका महान्यायाधिवक्ताको संवैधानिक हैसियत र अधिकार कुन हो?',
    options: [
      {
        key: 'A',
        text: 'Chief legal advisor to the Government of Nepal, holding the final authority to decide whether to initiate criminal cases on behalf of the Government and to speak in Parliament without voting rights',
        textNe: 'नेपाल सरकारको मुख्य कानूनी सल्लाहकार; सरकारवादी फौजदारी मुद्दा चलाउने/नचलाउने अन्तिम निर्णयकर्ता तथा संसद्मा मत नदिई राय व्यक्त गर्ने अधिकारप्राप्त',
      },
      {
        key: 'B',
        text: 'Head of the Judicial Council with voting rights in the National Assembly',
        textNe: 'न्याय परिषद्को अध्यक्ष र राष्ट्रियसभामा मताधिकार भएको पदाधिकारी',
      },
      {
        key: 'C',
        text: 'Appointed for a fixed 6-year term by the Constitutional Council',
        textNe: 'संवैधानिक परिषद्बाट ६ वर्षको निश्चित पदावधिका लागि नियुक्त हुने',
      },
      {
        key: 'D',
        text: 'Barred from appearing before the Supreme Court',
        textNe: 'सर्वोच्च अदालतमा बहस पैरवी गर्न नपाउने',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Appointed by the President on the PM’s recommendation (holding office at the PM’s pleasure), the Attorney General is the Government’s chief legal advisor, determines whether to prosecute state criminal cases (Art. 158(2)), and may address Parliament without voting (Art. 158(5)).',
    explanationNe:
      'महान्यायाधिवक्ता नेपाल सरकारको मुख्य कानूनी सल्लाहकार हुन्; धारा १५८ ले उनलाई नेपाल सरकारका तर्फबाट मुद्दा चलाउने वा नचलाउने अन्तिम निर्णय गर्ने र संसद्मा मताधिकारबिना विचार राख्ने अधिकार दिएको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072) — Core Articles & Rights',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
  },
  {
    id: 'PSC-LAW-269',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Administration / Constitutional Law',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Constitution & Governance',
    topicId: 'CON-FED',
    topic: 'Federalism & Fiscal Transfers',
    subtopicId: 'CON-FED-03',
    subtopic: 'Provincial Assembly & Cabinet Ceiling',
    question:
      'Under Articles 168(9) and 176 of the Constitution of Nepal, what is the electoral seat mix of each Provincial Assembly and the maximum constitutional ceiling on a Provincial Council of Ministers?',
    questionNe:
      'नेपालको संविधानको धारा १६८(९) र धारा १७६ बमोजिम प्रदेश सभाको निर्वाचन प्रणाली अनुपात र प्रदेश मन्त्रिपरिषद्को अधिकतम आकार कति तोकिएको छ?',
    options: [
      {
        key: 'A',
        text: '60% FPTP + 40% Proportional Representation; Provincial Cabinet capped at 20% of total Provincial Assembly members',
        textNe: '६०% प्रत्यक्ष (FPTP) र ४०% समानुपातिक; प्रदेश मन्त्रिपरिषद् प्रदेश सभाका कुल सदस्यको २०% नबढ्ने गरी',
      },
      {
        key: 'B',
        text: '50% FPTP + 50% PR; Provincial Cabinet capped at 25 ministers uniformly',
        textNe: '५०% प्रत्यक्ष र ५०% समानुपातिक; सबै प्रदेशमा अधिकतम २५ मन्त्री',
      },
      {
        key: 'C',
        text: '70% FPTP + 30% PR; Provincial Cabinet capped at 10% of members',
        textNe: '७०% प्रत्यक्ष र ३०% समानुपातिक; अधिकतम १०% मन्त्री',
      },
      {
        key: 'D',
        text: '100% FPTP; no constitutional ceiling on cabinet size',
        textNe: 'शतप्रतिशत प्रत्यक्ष; मन्त्रिपरिषद् सङ्ख्यामा कुनै सीमा नरहेको',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Article 176 mirrors the federal 60:40 (FPTP:PR) split for Provincial Assemblies, and Article 168(9) caps the Provincial Council of Ministers (including Chief Minister) at no more than 20% of total Provincial Assembly strength.',
    explanationNe:
      'धारा १७६ बमोजिम प्रदेश सभामा ६०% प्रत्यक्ष र ४०% समानुपातिक सदस्य रहन्छन् भने धारा १६८(९) ले प्रदेश मन्त्रिपरिषद् कुल प्रदेश सभा सदस्य सङ्ख्याको २० प्रतिशतभन्दा बढी नहुने सीमा तोकेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072) — Core Articles & Rights',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
  },
  {
    id: 'PSC-LAW-270',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Administration / Constitutional Law',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Constitution & Governance',
    topicId: 'CON-ORG',
    topic: 'State Organs & Commissions',
    subtopicId: 'CON-ORG-06',
    subtopic: 'Constitutional Body Part Matching',
    question:
      'Which Parts of the Constitution of Nepal (2072) establish respectively (i) the Commission for the Investigation of Abuse of Authority (CIAA), (ii) the Office of the Auditor General, and (iii) the National Human Rights Commission?',
    questionNe:
      'नेपालको संविधानको कुन-कुन भागमा क्रमशः (i) अख्तियार दुरुपयोग अनुसन्धान आयोग, (ii) महालेखापरीक्षक र (iii) राष्ट्रिय मानव अधिकार आयोगको व्यवस्था गरिएको छ?',
    options: [
      {
        key: 'A',
        text: 'Part 21 (CIAA), Part 22 (Auditor General), and Part 25 (National Human Rights Commission)',
        textNe: 'भाग २१ (अख्तियार), भाग २२ (महालेखापरीक्षक) र भाग २५ (राष्ट्रिय मानव अधिकार आयोग)',
      },
      {
        key: 'B',
        text: 'Part 20, Part 23, and Part 27',
        textNe: 'भाग २०, भाग २३ र भाग २७',
      },
      {
        key: 'C',
        text: 'Part 19, Part 21, and Part 24',
        textNe: 'भाग १९, भाग २१ र भाग २४',
      },
      {
        key: 'D',
        text: 'Part 23, Part 24, and Part 26',
        textNe: 'भाग २३, भाग २४ र भाग २६',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Part 21 establishes CIAA (Art. 238–239), Part 22 Auditor General (Art. 240–241), Part 23 PSC (Art. 242–244), Part 24 Election Commission (Art. 245–247), and Part 25 National Human Rights Commission (Art. 248–249).',
    explanationNe:
      'संविधानको भाग २१ मा अख्तियार दुरुपयोग अनुसन्धान आयोग, भाग २२ मा महालेखापरीक्षक र भाग २५ मा राष्ट्रिय मानव अधिकार आयोगको व्यवस्था रहेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072) — Core Articles & Rights',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
  },
  {
    id: 'PSC-LAW-271',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Administration / Constitutional Law',
    post: 'Nayab Subba / Section Officer / Kharidar target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Administration & Law',
    topicId: 'LAW-CSA',
    topic: 'Civil Service Act, 2049',
    subtopicId: 'LAW-CSA-04',
    subtopic: 'Minimum & Maximum Age Limits (Sec. 10)',
    question:
      'Under Section 10 of the Civil Service Act, 2049, what are the minimum entry age for Non-Gazetted vs Gazetted posts and the upper age limit for Men vs Women/Persons with Disabilities?',
    questionNe:
      'निजामती सेवा ऐन, २०४९ को दफा १० बमोजिम राजपत्र अनङ्कित र राजपत्राङ्कित पदका लागि न्यूनतम उमेर तथा पुरुष र महिला/अपाङ्गता भएका व्यक्तिका लागि अधिकतम उमेरको हद कति तोकिएको छ?',
    options: [
      {
        key: 'A',
        text: 'Min: 18 yrs (Non-Gazetted), 21 yrs (Gazetted); Max: 35 yrs (Men), 40 yrs (Women & Persons with Disabilities)',
        textNe: 'न्यूनतम: १८ वर्ष (रा.अनं.), २१ वर्ष (रा.प.); अधिकतम: ३५ वर्ष (पुरुष), ४० वर्ष (महिला तथा अपाङ्गता भएका)',
      },
      {
        key: 'B',
        text: 'Min: 20 yrs across all posts; Max: 30 yrs (Men), 35 yrs (Women)',
        textNe: 'न्यूनतम: सबैमा २० वर्ष; अधिकतम: ३० वर्ष (पुरुष), ३५ वर्ष (महिला)',
      },
      {
        key: 'C',
        text: 'Min: 16 yrs (Non-Gazetted), 25 yrs (Gazetted); Max: 45 yrs uniformly',
        textNe: 'न्यूनतम: १६ र २५ वर्ष; अधिकतम: सबैमा ४५ वर्ष',
      },
      {
        key: 'D',
        text: 'Min: 21 yrs across all posts; Max: 32 yrs (Men), 38 yrs (Women)',
        textNe: 'न्यूनतम: २१ वर्ष; अधिकतम: ३२ वर्ष (पुरुष), ३८ वर्ष (महिला)',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Section 10 fixes minimum age at 18 for Non-Gazetted and 21 for Gazetted posts, while capping maximum entry age at 35 for male candidates and 40 for women and persons with disabilities (permanent civil servants have no upper age cap).',
    explanationNe:
      'दफा १० ले राजपत्र अनङ्कितका लागि १८ वर्ष र राजपत्राङ्कितका लागि २१ वर्ष न्यूनतम उमेर तथा पुरुषका लागि ३५ वर्ष र महिला/अपाङ्गता भएका उम्मेदवारका लागि ४० वर्ष अधिकतम उमेर हद तोकेको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Civil Service Act, 2049 — Nepal Law Commission',
    sourcePath: '/materials/civil-service-act-2049.pdf',
  },
  {
    id: 'PSC-LAW-272',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Administration / Constitutional Law',
    post: 'Nayab Subba / Section Officer target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Administration & Law',
    topicId: 'LAW-CSA',
    topic: 'Civil Service Act, 2049',
    subtopicId: 'LAW-CSA-05',
    subtopic: 'Maternity, Paternity & Obsequies Leave',
    question:
      'Under the Civil Service Rules, 2050, how many days of paid Maternity Leave (प्रसूति बिदा), Maternity Care / Paternity Leave (प्रसूति स्याहार बिदा), and Obsequies Leave (किरिया बिदा) are granted respectively?',
    questionNe:
      'निजामती सेवा नियमावली, २०५० बमोजिम निजामती कर्मचारीले प्रसूति बिदा, प्रसूति स्याहार बिदा र किरिया बिदा क्रमशः कति-कति दिन पाउने व्यवस्था छ?',
    options: [
      {
        key: 'A',
        text: '98 days Maternity Leave, 15 days Maternity Care (Paternity) Leave, and 15 days Obsequies Leave',
        textNe: '९८ दिन प्रसूति बिदा, १५ दिन प्रसूति स्याहार बिदा र १५ दिन किरिया बिदा',
      },
      {
        key: 'B',
        text: '60 days Maternity Leave, 7 days Paternity Leave, and 13 days Obsequies Leave',
        textNe: '६० दिन प्रसूति, ७ दिन प्रसूति स्याहार र १३ दिन किरिया बिदा',
      },
      {
        key: 'C',
        text: '120 days Maternity Leave, 30 days Paternity Leave, and 10 days Obsequies Leave',
        textNe: '१२० दिन प्रसूति, ३० दिन प्रसूति स्याहार र १० दिन किरिया बिदा',
      },
      {
        key: 'D',
        text: '45 days Maternity Leave, 15 days Paternity Leave, and 21 days Obsequies Leave',
        textNe: '४५ दिन प्रसूति, १५ दिन प्रसूति स्याहार र २१ दिन किरिया बिदा',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Civil Service Rules, 2050 grant 98 days of paid Maternity Leave (aligned with Safe Motherhood Act), 15 days of Maternity Care Leave to male employees upon spouse’s childbirth (up to two occasions), and 15 days of Obsequies Leave.',
    explanationNe:
      'निजामती सेवा नियमावली, २०५० अनुसार महिलालाई ९८ दिन प्रसूति बिदा, पुरुष कर्मचारीलाई १५ दिन प्रसूति स्याहार बिदा र १५ दिन किरिया बिदा पाइन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Civil Service Act, 2049 & Rules, 2050',
    sourcePath: '/materials/civil-service-act-2049.pdf',
  },
  {
    id: 'PSC-LAW-273',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Administration / Constitutional Law',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Administration & Law',
    topicId: 'LAW-CSA',
    topic: 'Civil Service Act, 2049',
    subtopicId: 'LAW-CSA-06',
    subtopic: 'Geographical Transfer & Minimum Stay (Sec. 18)',
    question:
      'Under Section 18 of the Civil Service Act, 2049, what is the standard minimum service duration in a designated geographical region before a civil servant is ordinarily transferred elsewhere, and which central ministry executes inter-ministry transfers?',
    questionNe:
      'निजामती सेवा ऐन, २०४९ को दफा १८ बमोजिम सामान्यतया कति अवधि सेवा नपुगी कर्मचारीको सरुवा गरिँदैन र अन्तर-मन्त्रालय सरुवा गर्ने मुख्य निकाय कुन हो?',
    options: [
      {
        key: 'A',
        text: '2 years (in general postings, or 1.5–2 yrs by region class); Ministry of Federal Affairs and General Administration (MoFAGA)',
        textNe: 'सामान्यतया २ वर्ष (क्षेत्रगत वर्गीकरणअनुसार); सङ्घीय मामिला तथा सामान्य प्रशासन मन्त्रालय',
      },
      {
        key: 'B',
        text: '6 months; Public Service Commission',
        textNe: '६ महिना; लोक सेवा आयोग',
      },
      {
        key: 'C',
        text: '5 years; Office of the Auditor General',
        textNe: '५ वर्ष; महालेखापरीक्षकको कार्यालय',
      },
      {
        key: 'D',
        text: '3 months; Ministry of Finance',
        textNe: '३ महिना; अर्थ मन्त्रालय',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Section 18 establishes stability of tenure by requiring a minimum stay (generally 2 years, or prescribed period in remote Class A/B areas) before routine transfer, with MoFAGA acting as the central personnel transfer authority across ministries.',
    explanationNe:
      'दफा १८ अनुसार कर्मचारीलाई सामान्यतया २ वर्ष सेवा अवधि नपुगी सरुवा गरिँदैन र विभिन्न मन्त्रालयबीच सरुवा गर्ने केन्द्रीय निकाय सङ्घीय मामिला तथा सामान्य प्रशासन मन्त्रालय हो।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Civil Service Act, 2049 — Nepal Law Commission',
    sourcePath: '/materials/civil-service-act-2049.pdf',
  },
  {
    id: 'PSC-LAW-274',
    level: 'Gazetted Third Class',
    service: 'Federal Civil Service preparation',
    group: 'Administration / Constitutional Law',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Administration & Law',
    topicId: 'LAW-CSA',
    topic: 'Civil Service Act, 2049',
    subtopicId: 'LAW-CSA-07',
    subtopic: 'Political Neutrality & Trade Union Rights',
    question:
      'Under Section 44 and Section 53 of the Civil Service Act, 2049, which conduct rules apply to civil servants regarding political activity and trade union membership?',
    questionNe:
      'निजामती सेवा ऐन, २०४९ को दफा ४४ र ५३ बमोजिम निजामती कर्मचारीको राजनीतिक तटस्थता र ट्रेड युनियन अधिकारसम्बन्धी सही व्यवस्था कुन हो?',
    options: [
      {
        key: 'A',
        text: 'Civil servants cannot take part in politics or contest elections; Gazetted Third Class & below employees (other than Office Chiefs) may join an authorized civil service trade union',
        textNe: 'राजनीतिमा भाग लिन र चुनाव लड्न नपाइने; कार्यालय प्रमुख बाहेक राजपत्राङ्कित तृतीय श्रेणी वा सोमुनिका कर्मचारीले ट्रेड युनियन सदस्य बन्न पाउने',
      },
      {
        key: 'B',
        text: 'Gazetted Special Class Secretaries head national civil service trade unions',
        textNe: 'विशिष्ट श्रेणीका सचिवहरूले राष्ट्रिय ट्रेड युनियनको नेतृत्व गर्ने',
      },
      {
        key: 'C',
        text: 'Civil servants may campaign openly for political parties during office hours',
        textNe: 'कर्मचारीले कार्यालय समयमै राजनीतिक दलको प्रचार गर्न पाउने',
      },
      {
        key: 'D',
        text: 'All trade unions are constitutionally banned across public service',
        textNe: 'सार्वजनिक सेवामा सबै प्रकारका ट्रेड युनियन पूर्ण प्रतिबन्धित छन्',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Section 44 strictly bars political participation, while Section 53 allows Gazetted Third Class and below civil servants (excluding Office Heads) to form and join an Official Civil Service Trade Union for professional welfare.',
    explanationNe:
      'दफा ४४ ले राजनीतिक गतिविधिमा संलग्न हुन निषेध गरेको छ भने दफा ५३ ले कार्यालय प्रमुख बाहेक रा.प. तृतीय श्रेणी र सोमुनिका कर्मचारीलाई व्यावसायिक ट्रेड युनियन गठन/सदस्यता अधिकार दिएको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Civil Service Act, 2049 — Nepal Law Commission',
    sourcePath: '/materials/civil-service-act-2049.pdf',
  },
  {
    id: 'PSC-LAW-275',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Administration / Constitutional Law',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Administration & Law',
    topicId: 'LAW-GOV',
    topic: 'Good Governance Act, 2064',
    subtopicId: 'LAW-GOV-04',
    subtopic: 'Conflict of Interest Recusal (Sec. 18)',
    question:
      'Under Section 18 of the Good Governance (Management and Operation) Act, 2064, what must an authorized official do when deciding an administrative matter in which they or their close relatives have a personal or financial interest?',
    questionNe:
      'सुशासन (व्यवस्थापन तथा सञ्चालन) ऐन, २०६४ को दफा १८ बमोजिम कुनै निर्णय प्रक्रियामा निर्णयकर्ता वा निजको नजिकको नातेदारको व्यक्तिगत वा आर्थिक स्वार्थ (स्वार्थको द्वन्द्व) गाँसिएमा के गर्नुपर्दछ?',
    options: [
      {
        key: 'A',
        text: 'Disclose the conflict of interest and recuse themselves from making the decision, referring it to another designated official',
        textNe: 'स्वार्थ बाझिएको जानकारी गराई सो विषयमा निर्णय नगरी अलग्गिने (अन्य पदाधिकारीबाट निर्णय गराउने)',
      },
      {
        key: 'B',
        text: 'Expedite the decision quietly within 12 hours without disclosure',
        textNe: 'गोप्य रूपमा १२ घण्टाभित्रै आफैँले निर्णय टुङ्ग्याउने',
      },
      {
        key: 'C',
        text: 'Charge double service fee to the relative and decide it personally',
        textNe: 'दोब्बर दस्तुर लिएर आफैँले निर्णय गर्ने',
      },
      {
        key: 'D',
        text: 'Keep the file pending indefinitely until retirement',
        textNe: 'अवकाश नभएसम्म फाइल अनिश्चितकाल थन्क्याउने',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Section 18 ("No decision to be made in matters involving personal interest / Conflict of Interest") forbids officials from adjudicating matters involving self or close relatives and mandates recusal to uphold administrative impartiality.',
    explanationNe:
      'सुशासन ऐनको दफा १८ ले आफ्नो वा नजिकको नातेदारको सरोकार वा स्वार्थ जोडिएको विषयमा निर्णय गर्न रोक लगाउँदै स्वार्थ बाझिएमा निर्णय प्रक्रियाबाट अलग रहनुपर्ने व्यवस्था गरेको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Good Governance (Management and Operation) Act, 2064',
    sourcePath: '/materials/good-governance-act-2064.pdf',
  },
  {
    id: 'PSC-LAW-276',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Administration / Constitutional Law',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Administration & Law',
    topicId: 'LAW-RTI',
    topic: 'Right to Information Act, 2064',
    subtopicId: 'LAW-RTI-04',
    subtopic: 'Penalties for Withholding Information (Sec. 32)',
    question:
      'Under Section 32(1) of the Right to Information Act, 2064, what monetary fine may the National Information Commission impose upon an Office Chief or Information Officer who willfully refuses to provide or destroys requested public information without reasonable grounds?',
    questionNe:
      'सूचनाको हकसम्बन्धी ऐन, २०६४ को दफा ३२(१) बमोजिम मनासिब कारणबिना जानीजानी सूचना नदिने वा सूचना नष्ट गर्ने कार्यालय प्रमुख वा सूचना अधिकारीलाई राष्ट्रिय सूचना आयोगले कति जरिवाना गर्न सक्दछ?',
    options: [
      { key: 'A', text: 'NPR 1,000 to NPR 25,000 (plus departmental action)', textNe: 'रु. १,००० देखि रु. २५,००० सम्म जरिवाना (र विभागीय कारबाही)' },
      { key: 'B', text: 'NPR 100 flat fine only', textNe: 'रु. १०० मात्र' },
      { key: 'C', text: 'NPR 500,000 minimum fine', textNe: 'न्यूनतम रु. ५,००,००० जरिवाना' },
      { key: 'D', text: 'Only a verbal warning with no statutory penalty', textNe: 'मौखिक चेतावनी मात्र, कुनै जरिवाना नहुने' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Under Section 32(1), the National Information Commission can fine an offending Office Chief or Information Officer between NPR 1,000 and NPR 25,000 and write to the concerned body for departmental punishment (and up to NPR 5,000–50,000 for misuse/damage compensation under later subsections).',
    explanationNe:
      'सूचनाको हक ऐन, २०६४ को दफा ३२(१) अनुसार बिनाकारण सूचना नदिने वा नष्ट गर्ने पदाधिकारीलाई आयोगले रु. १,००० देखि रु. २५,००० सम्म जरिवाना र विभागीय कारबाहीका लागि लेखी पठाउन सक्दछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Right to Information Act, 2064 — Nepal Law Commission',
    sourcePath: '/materials/rti-act-2064.pdf',
  },
  {
    id: 'PSC-LAW-277',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Administration / Constitutional Law',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Administration & Law',
    topicId: 'LAW-LGOA',
    topic: 'Local Government Operation Act, 2074',
    subtopicId: 'LAW-LGOA-04',
    subtopic: 'Executive & Assembly Meeting Frequency',
    question:
      'Under Sections 17 and 19 of the Local Government Operation Act, 2074, how frequently must a Rural/Municipal Executive (कार्यपालिका) and a Rural/Municipal Assembly (सभा) convene respectively?',
    questionNe:
      'स्थानीय सरकार सञ्चालन ऐन, २०७४ को दफा १७ र १९ बमोजिम गाउँ/नगर कार्यपालिका र गाउँ/नगर सभाको बैठक कम्तीमा कति पटक बस्नुपर्ने व्यवस्था छ?',
    options: [
      {
        key: 'A',
        text: 'Executive: at least once a month; Assembly: at least twice a year (and 50%+ presence constitutes quorum)',
        textNe: 'कार्यपालिका: महिनामा कम्तीमा १ पटक; सभा: वर्षमा कम्तीमा २ पटक (गणपूरक सङ्ख्या: ५०%+)',
      },
      {
        key: 'B',
        text: 'Executive: once a year; Assembly: once every 5 years',
        textNe: 'कार्यपालिका: वर्षमा १ पटक; सभा: ५ वर्षमा १ पटक',
      },
      {
        key: 'C',
        text: 'Executive: weekly; Assembly: monthly',
        textNe: 'कार्यपालिका: साप्ताहिक; सभा: मासिक',
      },
      {
        key: 'D',
        text: 'Executive: quarterly; Assembly: once a year',
        textNe: 'कार्यपालिका: त्रैमासिक; सभा: वर्षमा १ पटक',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Under LGOA 2074, the Local Executive meets at least once every month while the Local Assembly (Gaun/Nagar Sabha) normally convenes at least twice a year (usually winter and monsoon/budget sessions) with >50% quorum.',
    explanationNe:
      'स्थानीय सरकार सञ्चालन ऐन, २०७४ अनुसार गाउँ/नगर कार्यपालिकाको बैठक महिनामा कम्तीमा एक पटक र गाउँ/नगर सभाको बैठक वर्षमा कम्तीमा दुई पटक बस्नुपर्दछ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Local Government Operation Act, 2074',
    sourcePath: '/materials/lgoa-2074.pdf',
  },
  {
    id: 'PSC-LAW-278',
    level: 'Gazetted Third Class',
    service: 'Federal Civil Service preparation',
    group: 'Administration / Constitutional Law',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Administration & Law',
    topicId: 'LAW-PROC',
    topic: 'Public Procurement & Fiscal Laws',
    subtopicId: 'LAW-PROC-03',
    subtopic: 'Contract Variation Authority (Sec. 54)',
    question:
      'Under Section 54 of the Public Procurement Act, 2063, when a construction contract requires a Variation Order (भेरिएसन आदेश), which approval tier applies as the cumulative variation percentage rises beyond 15% and 25%?',
    questionNe:
      'सार्वजनिक खरिद ऐन, २०६३ को दफा ५४ बमोजिम निर्माण कार्यमा भेरिएसन आदेश जारी गर्दा १५% भन्दा बढी र २५% भन्दा बढी भेरिएसन स्वीकृत गर्ने अधिकार क्रमशः कसलाई हुन्छ?',
    options: [
      {
        key: 'A',
        text: '15% to 25%: Departmental Head (विभागीय प्रमुख); above 25%: Government of Nepal, Council of Ministers (नेपाल सरकार, मन्त्रिपरिषद्)',
        textNe: '१५% देखि २५% सम्म: विभागीय प्रमुख; २५% भन्दा माथि: नेपाल सरकार (मन्त्रिपरिषद्)',
      },
      {
        key: 'B',
        text: 'Up to 50%: Storekeeper; above 50%: Office Chief',
        textNe: '५०% सम्म स्टोरकिपर र सोभन्दा माथि कार्यालय प्रमुख',
      },
      {
        key: 'C',
        text: 'All variations are automatically approved by the contractor without written sanction',
        textNe: 'लिखित स्वीकृतिबिना निर्माण व्यवसायी आफैँले स्वीकृत गर्न सक्ने',
      },
      {
        key: 'D',
        text: 'Every variation above 1% requires Supreme Court approval',
        textNe: '१% भन्दा माथिको भेरिएसनका लागि सर्वोच्च अदालतको अनुमति चाहिने',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Section 54 tiers variation approvals by percentage threshold: Office Chief up to 5% (or Gazetted Class I Chief up to 15%), Departmental Head from 15% to 25% (Secretary up to 25% in certain ministries), and the Council of Ministers above 25%.',
    explanationNe:
      'सार्वजनिक खरिद ऐनको दफा ५४ अनुसार १५% सम्मको भेरिएसन राजपत्राङ्कित प्रथम श्रेणी/कार्यालय प्रमुख स्तरबाट, १५% देखि २५% सम्म विभागीय प्रमुख/सचिव र २५% भन्दा बढी भएमा मन्त्रिपरिषद्बाट स्वीकृत हुनुपर्दछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Public Procurement Act, 2063 & Rules, 2064',
    sourcePath: '/materials/public-procurement-act-2063.pdf',
  },
  {
    id: 'PSC-LAW-279',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Administration / Constitutional Law',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Administration & Law',
    topicId: 'LAW-PROC',
    topic: 'Public Procurement & Fiscal Laws',
    subtopicId: 'LAW-LAB-01',
    subtopic: 'Labour Act 2074 Working Hours & Overtime',
    question:
      'Under Sections 28–31 of Nepal’s Labour Act, 2074 (2017), what are the standard maximum regular working hours per day/week and the overtime remuneration rate?',
    questionNe:
      'श्रम ऐन, २०७४ को दफा २८–३१ बमोजिम श्रमिकको नियमित काम गर्ने अधिकतम समय र अतिरिक्त समय (Overtime) काम गरेबापत पाउने पारिश्रमिक दर कति हो?',
    options: [
      {
        key: 'A',
        text: '8 hours/day and 48 hours/week; overtime capped at 4 hours/day (24 hours/week) paid at 1.5 times basic remuneration',
        textNe: 'दैनिक ८ घण्टा र साप्ताहिक ४८ घण्टा; अतिरिक्त समय दैनिक ४ घण्टा (साप्ताहिक २४ घण्टा) नबढ्ने गरी आधारभूत पारिश्रमिकको १.५ गुणा',
      },
      {
        key: 'B',
        text: '12 hours/day and 72 hours/week; overtime paid at 1.1 times',
        textNe: 'दैनिक १२ घण्टा र साप्ताहिक ७२ घण्टा; १.१ गुणा भत्ता',
      },
      {
        key: 'C',
        text: '6 hours/day and 30 hours/week; no overtime allowed in law',
        textNe: 'दैनिक ६ घण्टा र साप्ताहिक ३० घण्टा; अतिरिक्त समय निषेध',
      },
      {
        key: 'D',
        text: '10 hours/day and 60 hours/week; overtime paid at double gross salary',
        textNe: 'दैनिक १० घण्टा र साप्ताहिक ६० घण्टा; दोब्बर कुल तलब',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Labour Act, 2074 sets regular working hours at 8 hours/day and 48 hours/week, allows voluntary overtime up to 4 hours/day (24 hours/week), and mandates 1.5x basic pay for overtime work.',
    explanationNe:
      'श्रम ऐन, २०७४ अनुसार नियमित कार्यसमय दैनिक ८ र साप्ताहिक ४८ घण्टा हो भने अतिरिक्त समय (अधिकतम ४ घण्टा/दिन र २४ घण्टा/हप्ता) को पारिश्रमिक आधारभूत तलबको १.५ गुणा हुन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Labour Act, 2074 — Nepal Law Commission',
    sourcePath: '/materials/labour-act-2074.pdf',
  },
  {
    id: 'PSC-LAW-280',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Administration / Constitutional Law',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Administration & Law',
    topicId: 'LAW-PROC',
    topic: 'Public Procurement & Fiscal Laws',
    subtopicId: 'LAW-COD-01',
    subtopic: 'Muluki Civil & Criminal Codes (1 Bhadra 2075)',
    question:
      'On which historic date did the modern Muluki Civil Code (मुलुकी देवानी संहिता) and Muluki Criminal Code (मुलुकी अपराध संहिता), 2074 come into effect across Nepal, formally replacing the Muluki Ain, 2020 BS?',
    questionNe:
      'मुलुकी ऐन, २०२० लाई प्रतिस्थापन गर्दै आधुनिक मुलुकी देवानी संहिता र मुलुकी अपराध संहिता, २०७४ नेपालभर कहिलेदेखि लागू भएका हुन्?',
    options: [
      { key: 'A', text: '1 Bhadra 2075 BS (August 17, 2018)', textNe: '२०७५ भदौ १ गते' },
      { key: 'B', text: '3 Ashoj 2072 BS (September 20, 2015)', textNe: '२०७२ असोज ३ गते' },
      { key: 'C', text: '1 Baisakh 2074 BS (April 14, 2017)', textNe: '२०७४ वैशाख १ गते' },
      { key: 'D', text: '15 Jestha 2076 BS (May 29, 2019)', textNe: '२०७६ जेठ १५ गते' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Enacted in Ashoj 2074 BS with a one-year transition window, the Muluki Civil Code, Muluki Civil Procedure Code, Muluki Criminal Code, Muluki Criminal Procedure Code, and Sentencing Act, 2074 entered into force on 1 Bhadra 2075 BS.',
    explanationNe:
      'मुलुकी ऐन, २०२० लाई विस्थापित गर्दै आधुनिक देवानी तथा फौजदारी संहिताहरू एक वर्षको तयारी अवधिपछि वि.सं. २०७५ भदौ १ गतेदेखि कार्यान्वयनमा आएका हुन्।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'National Civil & Criminal Codes, 2074 — Nepal Law Commission',
    sourcePath: '/materials/muluki-codes-2074.pdf',
  },
];

export const EXTRA_BATCH3_PLANNING_AND_IQ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'PSC-PLN-351',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Development Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II / Paper I: Planning & Economic Affairs',
    subject: 'Development Planning',
    topicId: 'PLN-16',
    topic: 'Sixteenth Periodic Plan',
    subtopicId: 'PLN-16-05',
    subtopic: 'Long-Term 2100 BS Perspective Vision',
    question:
      'Under Nepal’s 25-year Long-Term Perspective Vision (दीर्घकालीन सोच २१००, covering FY 2076/77–2100/01), what national economic status and per capita income target is envisioned by 2100 BS (2043/44 AD)?',
    questionNe:
      'नेपालको २५ वर्षे दीर्घकालीन सोच २१०० (आ.व. २०७६/७७–२१००/०१) ले वि.सं. २१०० सम्म नेपाललाई कुन स्तरको अर्थतन्त्रमा पुऱ्याउने र प्रतिव्यक्ति आय कति पुऱ्याउने लक्ष्य राखेको छ?',
    options: [
      {
        key: 'A',
        text: 'High-Income Developed Nation with per capita income of USD 12,100 ("Prosperous Nepal, Happy Nepali")',
        textNe: 'उच्च आय भएको समुन्नत राष्ट्र — प्रतिव्यक्ति आय १२,१०० अमेरिकी डलर',
      },
      {
        key: 'B',
        text: 'Lower-Middle Income country with USD 1,400 per capita income',
        textNe: 'निम्न-मध्यम आय भएको राष्ट्र — १,४०० अमेरिकी डलर',
      },
      {
        key: 'C',
        text: 'Least Developed Country status indefinitely with USD 900 per capita income',
        textNe: 'अति कम विकसित राष्ट्रमै यथावत् — ९०० अमेरिकी डलर',
      },
      {
        key: 'D',
        text: 'Per capita income of USD 45,000 by 2085 BS',
        textNe: '२०८५ सम्ममा ४५,००० अमेरिकी डलर',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Formulated alongside the 15th Plan by NPC, the 25-year Perspective Vision 2100 aims to transition Nepal to an upper-middle-income economy by 2087 BS and a High-Income Developed Nation (USD 12,100 per capita GNI) by 2100 BS.',
    explanationNe:
      'राष्ट्रिय योजना आयोगको दीर्घकालीन सोच २१०० ले वि.सं. २१०० सम्ममा प्रतिव्यक्ति आय १२,१०० अमेरिकी डलर पुऱ्याई उच्च आय भएको समुन्नत राष्ट्र निर्माण गर्ने लक्ष्य लिएको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'National Planning Commission (NPC) — 25-Year Perspective Vision 2100',
    sourcePath: '/materials/npc-16th-plan-summary.pdf',
  },
  {
    id: 'PSC-PLN-352',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Development Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II / Paper I: Planning & Economic Affairs',
    subject: 'Development Planning',
    topicId: 'PLN-16',
    topic: 'Sixteenth Periodic Plan',
    subtopicId: 'PLN-16-04',
    subtopic: 'Three-Year Interim Plans vs Five-Year Cycle',
    question:
      'Which numbered Periodic Plans in Nepal’s planning history were formulated as THREE-YEAR plans (तीन वर्षे योजना) rather than Five-Year plans due to political transition and constitution-making?',
    questionNe:
      'नेपालको आवधिक योजनाको इतिहासमा राजनीतिक सङ्क्रमण र संविधान निर्माणको चरणका कारण कुन-कुन क्रमाङ्कका योजनाहरू पाँच वर्षको सट्टा तीन वर्षे आवधिक योजनाका रूपमा लागू गरिएका थिए?',
    options: [
      {
        key: 'A',
        text: '11th, 12th, 13th, and 14th Plans (and earlier the 2nd Plan 2019–2022 BS)',
        textNe: 'एघारौँ, बाह्रौँ, तेह्रौँ र चौधौँ योजना (तथा विगतमा दोस्रो योजना २०१९–२०२२)',
      },
      {
        key: 'B',
        text: '1st, 5th, 10th, and 15th Plans',
        textNe: 'पहिलो, पाँचौँ, दशौँ र पन्ध्रौँ योजना',
      },
      {
        key: 'C',
        text: 'Only the 16th Plan',
        textNe: 'सोह्रौँ योजना मात्र',
      },
      {
        key: 'D',
        text: '6th, 7th, 8th, and 9th Plans',
        textNe: 'छैटौँ, सातौँ, आठौँ र नवौँ योजना',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Besides the Second Plan (2019–2022 BS, 3 years), Nepal ran four consecutive Three-Year Plans—11th (2064/65–2066/67), 12th (2067/68–2069/70), 13th (2070/71–2072/73), and 14th (2073/74–2075/76)—before resuming Five-Year Plans in the 15th & 16th Plans.',
    explanationNe:
      'दोस्रो योजना (२०१९–२०२२) पछि सङ्क्रमणकालीन अवस्थामा एघारौँदेखि चौधौँ योजनासम्म लगातार चारवटा तीन वर्षे योजना लागू भएर पन्ध्रौँ योजनादेखि पुनः पञ्चवर्षीय चक्रमा फर्किएको हो।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'National Planning Commission (NPC) — Periodic Planning History',
    sourcePath: '/materials/npc-16th-plan-summary.pdf',
  },
  {
    id: 'PSC-PLN-353',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Development Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II / Paper I: Planning & Economic Affairs',
    subject: 'Development Planning',
    topicId: 'PLN-16',
    topic: 'Sixteenth Periodic Plan',
    subtopicId: 'PLN-16-06',
    subtopic: 'PPP Concessions (BOOT Model)',
    question:
      'In Public-Private Partnership (PPP) infrastructure procurement under Nepal’s PPPIA 2075 (such as large hydropower concessions), what does the widely used acronym "BOOT" stand for?',
    questionNe:
      'सार्वजनिक–निजी साझेदारी तथा लगानी ऐन, २०७५ अन्तर्गत ठूला पूर्वाधार तथा जलविद्युत् आयोजनामा प्रचलित "BOOT" मोडेलको पूरा रूप के हो?',
    options: [
      { key: 'A', text: 'Build, Own, Operate, and Transfer', textNe: 'निर्माण, स्वामित्व, सञ्चालन र हस्तान्तरण (Build, Own, Operate, Transfer)' },
      { key: 'B', text: 'Borrow, Outsource, Organize, and Terminate', textNe: 'उधारो, बाह्यस्रोत, सङ्गठन र अन्त्य' },
      { key: 'C', text: 'Budget, Oversee, Optimize, and Tax', textNe: 'बजेट, अनुगमन, अनुकूलन र कर' },
      { key: 'D', text: 'Bank, Offer, Operate, and Trade', textNe: 'बैंक, प्रस्ताव, सञ्चालन र व्यापार' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Under BOOT (Build-Own-Operate-Transfer), the private concessionaire finances, constructs, owns, and operates the facility for a contracted concession period (e.g., 30–35 years) before transferring ownership back to the Government at zero cost.',
    explanationNe:
      'BOOT (Build, Own, Operate, Transfer) मोडेलमा निजी लगानीकर्ताले निश्चित अवधिसम्म आयोजना निर्माण, स्वामित्व ग्रहण र सञ्चालन गरी सम्झौता अवधि सकिएपछि सरकारलाई निःशुल्क हस्तान्तरण गर्दछ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Public-Private Partnership and Investment Act (PPPIA), 2075',
    sourcePath: '/materials/pppia-2075.pdf',
  },
  {
    id: 'PSC-PLN-354',
    level: 'Gazetted Third Class',
    service: 'Federal Civil Service preparation',
    group: 'Development Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II / Paper I: Planning & Economic Affairs',
    subject: 'Development Planning',
    topicId: 'PLN-16',
    topic: 'Sixteenth Periodic Plan',
    subtopicId: 'PLN-16-07',
    subtopic: 'Natural Resource Royalty Sharing (NNRFC)',
    question:
      'According to the Intergovernmental Fiscal Arrangement Act, 2074 (guided by the National Natural Resources and Fiscal Commission under Art. 251), in what proportion is Royalty earned from natural resources (hydropower, mines, forests) shared among Federal, Provincial, and Local levels?',
    questionNe:
      'अन्तर–सरकारी वित्त व्यवस्थापन ऐन, २०७४ बमोजिम प्राकृतिक स्रोत (जलविद्युत्, खानी, वन आदि) बाट प्राप्त हुने रोयल्टी सङ्घ, प्रदेश र स्थानीय तहबीच कुन अनुपातमा बाँडफाँट गरिन्छ?',
    options: [
      {
        key: 'A',
        text: '50% Federal, 25% Concerned Province, and 25% Concerned Local Levels',
        textNe: '५०% नेपाल सरकार (सङ्घ), २५% सम्बन्धित प्रदेश र २५% सम्बन्धित स्थानीय तह',
      },
      {
        key: 'B',
        text: '70% Federal, 15% Province, and 15% Local Levels',
        textNe: '७०% सङ्घ, १५% प्रदेश र १५% स्थानीय तह',
      },
      {
        key: 'C',
        text: '33.3% equally among all three tiers',
        textNe: 'तीनै तहमा ३३.३% बराबर',
      },
      {
        key: 'D',
        text: '80% Federal, 10% Province, and 10% Local Levels',
        textNe: '८०% सङ्घ, १०% प्रदेश र १०% स्थानीय तह',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Schedule 4 of the Intergovernmental Fiscal Arrangement Act, 2074 specifies that royalties from mountaineering, electricity, forests, and mines/minerals are divided 50% to the Federal Government, 25% to the affected Province, and 25% to affected Local Levels.',
    explanationNe:
      'अन्तर–सरकारी वित्त व्यवस्थापन ऐन, २०७४ को अनुसूची–४ अनुसार प्राकृतिक स्रोतको रोयल्टी ५०% सङ्घ, २५% सम्बन्धित प्रदेश र २५% प्रभावित स्थानीय तहमा बाँडफाँट हुन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Intergovernmental Fiscal Arrangement Act, 2074 & NNRFC',
    sourcePath: '/materials/nnrfc-fiscal-framework.pdf',
  },
  {
    id: 'PSC-PLN-355',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Development Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II / Paper I: Planning & Economic Affairs',
    subject: 'Development Planning',
    topicId: 'PLN-16',
    topic: 'Sixteenth Periodic Plan',
    subtopicId: 'PLN-16-08',
    subtopic: 'Direct vs Indirect Tax Revenue',
    question:
      'Which taxes in Nepal’s federal revenue system are classified as INDIRECT TAXES (अप्रत्यक्ष कर) whose tax incidence is shifted onto final consumers? (Select all correct options)',
    questionNe:
      'नेपालको राजस्व प्रणालीमा करको भार अन्तिम उपभोक्तामा सर्ने "अप्रत्यक्ष कर" (Indirect Tax) अन्तर्गत तलकामध्ये कुन-कुन कर पर्दछन्? (सही विकल्पहरू छान्नुहोस्)',
    options: [
      { key: 'A', text: 'Value Added Tax (VAT — 13% standard rate)', textNe: 'मूल्य अभिवृद्धि कर (VAT)' },
      { key: 'B', text: 'Excise Duty (अन्तःशुल्क)', textNe: 'अन्तःशुल्क (Excise Duty)' },
      { key: 'C', text: 'Customs Duty (भन्सार महसुल)', textNe: 'भन्सार महसुल (Customs Duty)' },
      { key: 'D', text: 'Corporate and Individual Income Tax (आयकर)', textNe: 'संस्थागत तथा व्यक्तिगत आयकर' },
    ],
    correct_options: ['A', 'B', 'C'],
    is_multi_select: true,
    explanation:
      'VAT, Excise Duty, and Customs Duty are indirect consumption/trade taxes passed onto end buyers, whereas Income Tax (and Capital Gains / Property Tax) is a Direct Tax whose impact and incidence remain on the taxpayer.',
    explanationNe:
      'मूल्य अभिवृद्धि कर (VAT), अन्तःशुल्क र भन्सार महसुल उपभोक्तामा सर्ने अप्रत्यक्ष कर हुन् भने आयकर प्रत्यक्ष कर हो।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Ministry of Finance — Economic Survey & Revenue Framework',
    sourcePath: '/materials/mof-economic-survey.pdf',
  },
  {
    id: 'PSC-PLN-356',
    level: 'Gazetted Third Class',
    service: 'Federal Civil Service preparation',
    group: 'Development Planning & IQ',
    post: 'Section Officer target',
    paper: 'Paper II / Paper I: Planning & Economic Affairs',
    subject: 'Development Planning',
    topicId: 'PLN-16',
    topic: 'Sixteenth Periodic Plan',
    subtopicId: 'PLN-16-09',
    subtopic: 'Development Cooperation Policy (Aid Modalities)',
    question:
      'Under Nepal’s International Development Cooperation Policy, 2076 (अन्तर्राष्ट्रिय विकास सहायता नीति), which foreign aid modality is ranked as the HIGHEST national preference because it aligns seamlessly with Nepal’s treasury and public financial management systems?',
    questionNe:
      'अन्तर्राष्ट्रिय विकास सहायता नीति, २०७६ अनुसार नेपालको आफ्नै सञ्चित कोष र सार्वजनिक वित्तीय व्यवस्थापन प्रणालीमार्फत परिचालन हुने भएकाले कुन वैदेशिक सहायता स्वरूपलाई उच्च प्राथमिकता दिइन्छ?',
    options: [
      { key: 'A', text: 'Budgetary Support (बजेटरी सहायता) routed On-Budget and On-Treasury', textNe: 'बजेटरी सहायता (On-Budget & On-Treasury)' },
      { key: 'B', text: 'Off-Budget and Off-Treasury direct NGO grants', textNe: 'अफ-बजेट तथा अफ-ट्रेजरी गैरसरकारी अनुदान' },
      { key: 'C', text: 'Tied bilateral technical consultants only', textNe: 'सर्तबद्ध प्राविधिक परामर्श मात्र' },
      { key: 'D', text: 'High-interest commercial short-term bonds', textNe: 'उच्च ब्याजदरका अल्पकालीन व्यावसायिक ऋणपत्र' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Nepal’s Development Cooperation Policy prioritizes Budgetary Support (and Sector-Wide Approaches routed On-Budget/On-Treasury) to strengthen national ownership, predictability, and parliamentary oversight while discouraging off-budget fragmentation.',
    explanationNe:
      'विकास सहायता नीति, २०७६ ले राष्ट्रिय स्वामित्व, पारदर्शिता र संसदीय निगरानी बलियो बनाउन "बजेटरी सहायता" (On-Budget र On-Treasury) लाई सर्वोच्च प्राथमिकता दिन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'International Development Cooperation Policy, 2076 — MoF',
    sourcePath: '/materials/mof-development-cooperation-policy.pdf',
  },
  {
    id: 'PSC-PLN-357',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Development Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II / Paper I: Planning & Economic Affairs',
    subject: 'Development Planning',
    topicId: 'PLN-16',
    topic: 'Sixteenth Periodic Plan',
    subtopicId: 'PLN-16-10',
    subtopic: 'Gini Coefficient & Income Inequality',
    question:
      'In development economics and Nepal’s NLSS inequality reporting, what do Gini Coefficient values of 0 and 1 represent respectively?',
    questionNe:
      'विकास अर्थशास्त्र र नेपालको जीवनस्तर सर्वेक्षणमा आय असमानता नाप्ने "गिनी गुणांक" (Gini Coefficient) को मान ० र १ ले क्रमशः के सङ्केत गर्दछन्?',
    options: [
      {
        key: 'A',
        text: '0 = Perfect income equality (everyone has identical income); 1 = Complete inequality (one individual holds all income)',
        textNe: '० = पूर्ण समानता (सबैको समान आय); १ = पूर्ण असमानता (सम्पूर्ण आय एकै व्यक्तिमा केन्द्रित)',
      },
      {
        key: 'B',
        text: '0 = Extreme poverty; 1 = Zero inflation',
        textNe: '० = चरम गरिबी; १ = शून्य मुद्रास्फीति',
      },
      {
        key: 'C',
        text: '0 = Total inequality; 1 = Perfect equality',
        textNe: '० = पूर्ण असमानता; १ = पूर्ण समानता',
      },
      {
        key: 'D',
        text: '0 = Trade surplus; 1 = Fiscal deficit',
        textNe: '० = व्यापार बचत; १ = बजेट घाटा',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Derived from the Lorenz curve, the Gini Coefficient ranges from 0 (perfect income equality) to 1 (or 100%, maximum inequality). Nepal’s Gini stands around ~0.30 in recent NLSS-IV estimates.',
    explanationNe:
      'लोरेन्ज वक्रबाट निकालिने गिनी गुणांक ० हुँदा पूर्ण आय समानता र १ (वा १००) हुँदा पूर्ण असमानता बुझिन्छ; हाल नेपालको गिनी सूचकाङ्क करिब ०.३० आसपास छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'National Statistics Office — NLSS-IV & Economics Reference',
    sourcePath: '/materials/nso-nlss-iv-report.pdf',
  },
  {
    id: 'PSC-PLN-358',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Development Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'General Mental Ability (IQ)',
    topicId: 'IQ-QUANT',
    topic: 'Quantitative & Numerical Reasoning',
    subtopicId: 'IQ-QUANT-07',
    subtopic: 'Pipes & Cisterns',
    question:
      'An inlet Pipe A can fill an office overhead tank in 20 hours, while an outlet Pipe B can empty the full tank in 30 hours. If both pipes are accidentally opened together on an empty tank, in how many hours will the tank fill completely?',
    questionNe:
      'एउटा भर्ने पाइप A ले खाली ट्याङ्की २० घण्टामा भर्दछ र अर्को निकास पाइप B ले भरिएको ट्याङ्की ३० घण्टामा खाली गर्दछ। दुवै पाइप एकैसाथ खोलिएमा खाली ट्याङ्की कति घण्टामा भरिनेछ?',
    options: [
      { key: 'A', text: '12 hours', textNe: '१२ घण्टा' },
      { key: 'B', text: '50 hours', textNe: '५० घण्टा' },
      { key: 'C', text: '60 hours', textNe: '६० घण्टा' },
      { key: 'D', text: '10 hours', textNe: '१० घण्टा' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Net part filled per hour = 1/20 − 1/30 = (3 − 2)/60 = 1/60 of the tank per hour. Hence, the tank takes 60 hours to fill completely.',
    explanationNe:
      'प्रतिघण्टा भरिने भाग = १/२० − १/३० = (३−२)/६० = १/६० भाग। तसर्थ पूरै ट्याङ्की भरिन ६० घण्टा लाग्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC General Mental Ability (IQ) Question Bank',
    sourcePath: '/materials/psc-section-officer-syllabus.pdf',
  },
  {
    id: 'PSC-PLN-359',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Development Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'General Mental Ability (IQ)',
    topicId: 'IQ-QUANT',
    topic: 'Quantitative & Numerical Reasoning',
    subtopicId: 'IQ-QUANT-08',
    subtopic: 'Boats & Streams',
    question:
      'A rescue boat travels at 15 km/h in still water and the river current flows at 3 km/h. How long will the boat take to travel 54 km downstream (with the current)?',
    questionNe:
      'स्थिर पानीमा एउटा डुङ्गाको गति १५ कि.मि./घण्टा र नदीको बहाव गति ३ कि.मि./घण्टा छ। बहावसँगै (Downstream) ५४ कि.मि. दूरी पार गर्न उक्त डुङ्गालाई कति समय लाग्छ?',
    options: [
      { key: 'A', text: '3 hours', textNe: '३ घण्टा' },
      { key: 'B', text: '4.5 hours', textNe: '४.५ घण्टा' },
      { key: 'C', text: '3.6 hours', textNe: '३.६ घण्टा' },
      { key: 'D', text: '2.5 hours', textNe: '२.५ घण्टा' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Downstream speed = Still water speed + Stream speed = 15 + 3 = 18 km/h. Time = Distance / Speed = 54 / 18 = 3 hours.',
    explanationNe:
      'बहावसँगैको गति = १५ + ३ = १८ कि.मि./घण्टा। लाग्ने समय = ५४ / १८ = ३ घण्टा।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC General Mental Ability (IQ) Question Bank',
    sourcePath: '/materials/psc-section-officer-syllabus.pdf',
  },
  {
    id: 'PSC-PLN-360',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Development Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'General Mental Ability (IQ)',
    topicId: 'IQ-QUANT',
    topic: 'Quantitative & Numerical Reasoning',
    subtopicId: 'IQ-QUANT-09',
    subtopic: 'Prime Square Series',
    question:
      'Identify the missing next term in the number sequence: 4, 9, 25, 49, 121, ?',
    questionNe:
      'तल दिइएको सङ्ख्या शृङ्खलामा प्रश्नवाचक चिह्न (?) को स्थानमा आउने अर्को सङ्ख्या पत्ता लगाउनुहोस्: 4, 9, 25, 49, 121, ?',
    options: [
      { key: 'A', text: '144', textNe: '१४४' },
      { key: 'B', text: '169', textNe: '१६९' },
      { key: 'C', text: '196', textNe: '१९६' },
      { key: 'D', text: '225', textNe: '२२५' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'The terms are squares of consecutive prime numbers: 2² = 4, 3² = 9, 5² = 25, 7² = 49, 11² = 121, so the next term is 13² = 169.',
    explanationNe:
      'यी क्रमशः रूढ सङ्ख्या (Prime numbers) का वर्ग हुन्: २²=४, ३²=९, ५²=२५, ७²=४९, ११²=१२१; अतः अर्को सङ्ख्या १३² = १६९ हुन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC General Mental Ability (IQ) Question Bank',
    sourcePath: '/materials/psc-section-officer-syllabus.pdf',
  },
  {
    id: 'PSC-PLN-361',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Development Planning & IQ',
    post: 'Nayab Subba / Section Officer target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'General Mental Ability (IQ)',
    topicId: 'IQ-VERB',
    topic: 'Verbal & Spatial Reasoning',
    subtopicId: 'IQ-VERB-06',
    subtopic: 'Clock Mirror Reflection',
    question:
      'If an analog wall clock actually shows the time 08:20, what time will appear in its reflection placed in front of a vertical plane mirror?',
    questionNe:
      'एउटा घडीमा वास्तविक समय ०८:२० बजेको छ भने ठाडो समतल ऐनामा हेर्दा उक्त घडीको प्रतिबिम्बमा कति बजेको देखिन्छ?',
    options: [
      { key: 'A', text: '03:40', textNe: '०३:४०' },
      { key: 'B', text: '04:40', textNe: '०४:४०' },
      { key: 'C', text: '03:20', textNe: '०३:२०' },
      { key: 'D', text: '04:20', textNe: '०४:२०' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Mirror time = 11:60 − Actual time = 11:60 − 08:20 = 03:40.',
    explanationNe:
      'ऐनाको प्रतिबिम्ब समय = ११:६० − वास्तविक समय = ११:६० − ०८:२० = ०३:४०।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC General Mental Ability (IQ) Question Bank',
    sourcePath: '/materials/psc-section-officer-syllabus.pdf',
  },
  {
    id: 'PSC-PLN-362',
    level: 'Gazetted Third Class',
    service: 'Federal Civil Service preparation',
    group: 'Development Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'General Mental Ability (IQ)',
    topicId: 'IQ-VERB',
    topic: 'Verbal & Spatial Reasoning',
    subtopicId: 'IQ-VERB-07',
    subtopic: 'Painted Cube Dissection',
    question:
      'A solid wooden cube is painted blue on all six outer faces and then sliced evenly into 64 identical smaller cubes (4 × 4 × 4). How many small cubes have ZERO faces painted?',
    questionNe:
      'सबै ६ वटै सतहमा निलो रङ लगाइएको एउटा ठोस घनलाई बराबर काटेर ६४ वटा साना घन (४ × ४ × ४) बनाइयो भने कुनै पनि सतहमा रङ नलागेका साना घन कतिवटा होलान्?',
    options: [
      { key: 'A', text: '4', textNe: '४ वटा' },
      { key: 'B', text: '8', textNe: '८ वटा' },
      { key: 'C', text: '16', textNe: '१६ वटा' },
      { key: 'D', text: '24', textNe: '२४ वटा' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'For an n × n × n dissected cube (here n = 4), the number of unpainted inner cubes is (n − 2)³ = (4 − 2)³ = 2³ = 8.',
    explanationNe:
      'n × n × n घन काट्दा रङ नलागेका भित्री घनको सङ्ख्या (n − २)³ हुन्छ; यहाँ n = ४ भएकाले (४ − २)³ = ८ वटा घनमा रङ लाग्दैन।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC General Mental Ability (IQ) Question Bank',
    sourcePath: '/materials/psc-section-officer-syllabus.pdf',
  },
  {
    id: 'PSC-PLN-363',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Development Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'General Mental Ability (IQ)',
    topicId: 'IQ-QUANT',
    topic: 'Quantitative & Numerical Reasoning',
    subtopicId: 'IQ-QUANT-10',
    subtopic: 'Age Ratio Equations',
    question:
      'The current ratio of the ages of Ram and Shyam is 4 : 5. Six years from now, the ratio of their ages will become 5 : 6. What is Shyam’s present age?',
    questionNe:
      'राम र श्यामको हालको उमेरको अनुपात ४ : ५ छ। ६ वर्षपछि उनीहरूको उमेरको अनुपात ५ : ६ हुन्छ भने श्यामको हालको उमेर कति वर्ष हो?',
    options: [
      { key: 'A', text: '24 years', textNe: '२४ वर्ष' },
      { key: 'B', text: '30 years', textNe: '३० वर्ष' },
      { key: 'C', text: '35 years', textNe: '३५ वर्ष' },
      { key: 'D', text: '20 years', textNe: '२० वर्ष' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Let current ages be 4x and 5x. After 6 years: (4x + 6)/(5x + 6) = 5/6 => 24x + 36 = 25x + 30 => x = 6. Shyam’s present age = 5 × 6 = 30 years.',
    explanationNe:
      'उमेर ४x र ५x मान्दा (४x+६)/(५x+६) = ५/६ ⇒ २४x + ३६ = २५x + ३० ⇒ x = ६। अतः श्यामको उमेर = ५ × ६ = ३० वर्ष।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC General Mental Ability (IQ) Question Bank',
    sourcePath: '/materials/psc-section-officer-syllabus.pdf',
  },
  {
    id: 'PSC-PLN-364',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Development Planning & IQ',
    post: 'Nayab Subba / Kharidar target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'General Mental Ability (IQ)',
    topicId: 'IQ-VERB',
    topic: 'Verbal & Spatial Reasoning',
    subtopicId: 'IQ-VERB-08',
    subtopic: 'Verbal Instrument Analogy',
    question:
      'Complete the logical verbal analogy: Anemometer : Wind Speed :: Hygrometer : ?',
    questionNe:
      'तार्किक समरूपता (Analogy) पूरा गर्नुहोस्: Anemometer (एनिमोमिटर) : हावाको गति :: Hygrometer (हाइग्रोमिटर) : ?',
    options: [
      { key: 'A', text: 'Atmospheric Pressure', textNe: 'वायुमण्डलीय चाप' },
      { key: 'B', text: 'Relative Humidity', textNe: 'सापेक्षिक आर्द्रता (ओस/चिस्यान)' },
      { key: 'C', text: 'Earthquake Magnitude', textNe: 'भूकम्पको तीव्रता' },
      { key: 'D', text: 'Electric Current', textNe: 'विद्युत् धारा' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'An anemometer measures wind speed; similarly, a hygrometer measures atmospheric moisture / relative humidity (whereas a barometer measures pressure and a seismograph measures earthquakes).',
    explanationNe:
      'एनिमोमिटरले हावाको गति नापेजस्तै हाइग्रोमिटरले वायुमण्डलको सापेक्षिक आर्द्रता (Humidity) नाप्दछ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC General Mental Ability (IQ) Question Bank',
    sourcePath: '/materials/psc-section-officer-syllabus.pdf',
  },
  {
    id: 'PSC-PLN-365',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Development Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'General Mental Ability (IQ)',
    topicId: 'IQ-QUANT',
    topic: 'Quantitative & Numerical Reasoning',
    subtopicId: 'IQ-QUANT-11',
    subtopic: 'Combinatorics & Handshakes',
    question:
      'At an inter-ministerial coordination seminar attended by 12 officials, each official shakes hands exactly once with every other official. How many total handshakes take place?',
    questionNe:
      '१२ जना अधिकारीहरू सहभागी एउटा अन्तर–मन्त्रालय समन्वय गोष्ठीमा प्रत्येक व्यक्तिले अरू सबैसँग एक–एक पटक हात मिलाउँदा जम्मा कति पटक हात मिलाइन्छ?',
    options: [
      { key: 'A', text: '66', textNe: '६६ पटक' },
      { key: 'B', text: '132', textNe: '१३२ पटक' },
      { key: 'C', text: '144', textNe: '१४४ पटक' },
      { key: 'D', text: '55', textNe: '५५ पटक' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Total unique pairwise handshakes = n(n − 1) / 2 = 12 × 11 / 2 = 66.',
    explanationNe:
      'जम्मा हात मिलाउने सङ्ख्या = n(n−१)/२ = १२ × ११ / २ = ६६ पटक।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC General Mental Ability (IQ) Question Bank',
    sourcePath: '/materials/psc-section-officer-syllabus.pdf',
  },
];
