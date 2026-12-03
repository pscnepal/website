import type { QuizQuestion } from '../../types/assessment';

export const EXTRA_BATCH24_LAWS_QUESTIONS: QuizQuestion[] = [
  {
    id: 'PSC-LAW-631',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Constitution & Public Law',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Constitution & Law',
    topicId: 'LAW-CON',
    topic: 'Constitutional Structure — Constitution of Nepal (2072 BS)',
    subtopicId: 'LAW-CON-51',
    subtopic: 'Article 56 — Three Tiers of State Power & Special/Protected Areas',
    question:
      'Under **Article 56** of the Constitution of Nepal (2072 BS), how is the **structure of the State** constitutionally organized across federal tiers?',
    questionNe:
      'नेपालको संविधान (२०७२) को **धारा ५६** अनुसार **राज्यको संरचना** कसरी व्यवस्थित गरिएको छ?',
    options: [
      {
        key: 'A',
        text: 'Three levels: Federation (सङ्घ), Province (प्रदेश), and Local Level (स्थानीय तह), with Rural Municipalities, Municipalities, and District Assemblies at the local level plus provisions for Special, Protected, or Autonomous Regions',
        textNe: 'सङ्घ, प्रदेश र स्थानीय तह गरी तीन तहमा (स्थानीय तहमा गाउँपालिका, नगरपालिका र जिल्ला सभा तथा कानुनबमोजिम सामाजिक, सांस्कृतिक संरक्षण वा आर्थिक विकासका लागि विशेष, संरक्षित वा स्वायत्त क्षेत्र कायम गर्न सकिने)',
      },
      {
        key: 'B',
        text: 'Two levels only: Central Parliament and 77 District Assemblies',
        textNe: 'सङ्घ र ७७ जिल्ला सभा गरी दुई तहमा मात्र',
      },
      {
        key: 'C',
        text: 'Four autonomous levels: Federal, Regional, Zonal, and Village Councils',
        textNe: 'सङ्घ, विकास क्षेत्र, अञ्चल र गाउँ गरी चार तहमा',
      },
      {
        key: 'D',
        text: 'Five tiers subordinated to Provincial Governors’ discretionary ordinances',
        textNe: 'प्रदेश प्रमुखको अध्यादेशअन्तर्गत पाँच तहमा',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Article 56 establishes Nepal’s three-tier state structure (Federation, Province, Local Level), defines local level organs (Rural Municipalities, Municipalities, District Assemblies), and allows federal law to designate Special, Protected, or Autonomous Areas.',
    explanationNe:
      'संविधानको धारा ५६ ले सङ्घ, प्रदेश र स्थानीय तह गरी राज्यको तीन तहको संरचना र स्थानीय तहअन्तर्गत गाउँपालिका, नगरपालिका र जिल्ला सभा तथा विशेष, संरक्षित वा स्वायत्त क्षेत्रको व्यवस्था गरेको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072 BS), Part 5 — Article 56',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
  },
  {
    id: 'PSC-LAW-632',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Constitution & Public Law',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Constitution & Law',
    topicId: 'LAW-CON',
    topic: 'Constitutional Structure — Constitution of Nepal (2072 BS)',
    subtopicId: 'LAW-CON-52',
    subtopic: 'Article 59 — Exercise of Fiscal Power Across Three Tiers',
    question:
      'According to **Article 59** (Use of Fiscal Power) of the Constitution of Nepal, which principle governs **budget deficits, borrowing, and foreign grants/loans** across the three tiers?',
    questionNe:
      'नेपालको संविधानको **धारा ५९** (आर्थिक अधिकारको प्रयोग) अनुसार **बजेट घाटा, ऋण र वैदेशिक सहायता** सम्बन्धी संवैधानिक व्यवस्था कुन हो?',
    options: [
      {
        key: 'A',
        text: 'Any Municipality may independently sign bilateral sovereign loans directly with foreign governments',
        textNe: 'प्रत्येक स्थानीय तहले सीधै विदेशी सरकारसँग सार्वभौम ऋण लिन सक्ने',
      },
      {
        key: 'B',
        text: 'Federation, Provinces, and Local Levels enact laws, prepare annual budgets, and levy taxes within their respective fiscal jurisdictions, while federal law regulates deficit management and **only the Government of Nepal** may obtain foreign aid or loans',
        textNe: 'सङ्घ, प्रदेश र स्थानीय तहले आ–आफ्नो अधिकारक्षेत्रभित्र बजेट बनाउने र कर लगाउने तर बजेट घाटा व्यवस्थापन सङ्घीय कानुनबमोजिम हुने तथा **नेपाल सरकारबाट मात्र** वैदेशिक सहायता वा ऋण लिन सकिने',
      },
      {
        key: 'C',
        text: 'Provinces and Local Levels may impose unrestricted customs duties on inter-provincial goods transit',
        textNe: 'प्रदेश र स्थानीय तहले अन्तरप्रदेश भन्सार शुल्क लगाउन पाउने',
      },
      {
        key: 'D',
        text: 'Provincial budgets require prior approval from the Supreme Court Constitutional Bench',
        textNe: 'प्रदेश बजेट सर्वोच्च अदालतको संवैधानिक इजलासबाट स्वीकृत हुनुपर्ने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Under Article 59(6), only the Government of Nepal may obtain foreign assistance or loans, and Article 59(7) places macro-fiscal discipline and deficit regulation under federal law.',
    explanationNe:
      'धारा ५९(६) अनुसार वैदेशिक सहायता र ऋण लिने अधिकार नेपाल सरकारमा मात्र निहित छ भने धारा ५९(७) ले तीनै तहको बजेट घाटा तथा वित्तीय अनुशासन सङ्घीय कानुनबमोजिम हुने व्यवस्था गरेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072 BS), Part 5 — Article 59',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
  },
  {
    id: 'PSC-LAW-633',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Constitution & Public Law',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Constitution & Law',
    topicId: 'LAW-CON',
    topic: 'Constitutional Organs & Judiciary — Constitution of Nepal (2072 BS)',
    subtopicId: 'LAW-CON-53',
    subtopic: 'Article 157 — Appointment & Qualification of Attorney General',
    question:
      'Pursuant to **Article 157** of the Constitution of Nepal, who appoints the **Attorney General (महान्यायाधिवक्ता)**—the chief legal advisor to the Government of Nepal—and what is their tenure?',
    questionNe:
      'नेपालको संविधानको **धारा १५७** अनुसार नेपाल सरकारको मुख्य कानुनी सल्लाहकार **महान्यायाधिवक्ता** को नियुक्ति कसले गर्दछ र निजको पदावधि कस्तो हुन्छ?',
    options: [
      {
        key: 'A',
        text: 'Appointed by the Chief Justice for a fixed non-renewable 6-year term',
        textNe: 'प्रधानन्यायाधीशबाट ६ वर्षे निश्चित कार्यकालका लागि नियुक्त',
      },
      {
        key: 'B',
        text: 'Elected by majority vote of the Nepal Bar Council',
        textNe: 'नेपाल बार काउन्सिलको निर्वाचनबाट चयन हुने',
      },
      {
        key: 'C',
        text: 'Appointed by the **President** on the recommendation of the **Prime Minister**, and holds office during the pleasure of the Prime Minister (must meet Supreme Court Justice qualifications)',
        textNe: '**प्रधानमन्त्रीको सिफारिसमा राष्ट्रपतिबाट** नियुक्त हुने र प्रधानमन्त्रीले चाहेसम्म आफ्नो पदमा बहाल रहने (सर्वोच्च अदालतको न्यायाधीश हुन योग्य व्यक्ति)',
      },
      {
        key: 'D',
        text: 'Recommended by the Judicial Council for a 5-year fixed term',
        textNe: 'न्याय परिषद्को सिफारिसमा ५ वर्षे कार्यकालका लागि नियुक्त हुने',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Under Article 157, the President appoints the Attorney General on the Prime Minister’s recommendation; the appointee must qualify to be a Supreme Court Judge and serves at the Prime Minister’s pleasure.',
    explanationNe:
      'धारा १५७ बमोजिम सर्वोच्च अदालतको न्यायाधीश हुने योग्यता पुगेको व्यक्तिलाई प्रधानमन्त्रीको सिफारिसमा राष्ट्रपतिले महान्यायाधिवक्ता नियुक्त गर्ने र निज प्रधानमन्त्रीको इच्छाअनुसार पदमा बहाल रहने व्यवस्था छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072 BS), Part 12 — Article 157',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
  },
  {
    id: 'PSC-LAW-634',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Constitution & Public Law',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Constitution & Law',
    topicId: 'LAW-CON',
    topic: 'Federal Relations & Constitutional Commissions',
    subtopicId: 'LAW-CON-54',
    subtopic: 'Article 231 — Legislative Interrelations Between Federation & Provinces',
    question:
      'Under **Article 231** of the Constitution of Nepal (Interrelations between Federation, Provinces and Local Levels), what happens if a **provincial law** conflicts with a valid **federal law** on a matter in the Concurrent List (Schedule 7)?',
    questionNe:
      'नेपालको संविधानको **धारा २३१** अनुसार साझा अधिकार सूचीमा रहेको विषयमा प्रदेश सभाद्वारा निर्मित कानुन सङ्घीय कानुनसँग बाझिएमा के हुन्छ?',
    options: [
      {
        key: 'A',
        text: 'The provincial law automatically repeals the federal statute nationwide',
        textNe: 'प्रदेश कानुनले सङ्घीय कानुन स्वतः खारेज गर्दछ',
      },
      {
        key: 'B',
        text: 'Both laws remain suspended until a national referendum is conducted',
        textNe: 'जनमतसङ्ग्रह नभएसम्म दुवै कानुन निलम्बन हुन्छन्',
      },
      {
        key: 'C',
        text: 'A Provincial Chief may override the federal statute via executive gazette',
        textNe: 'प्रदेश प्रमुखले राजपत्रमार्फत सङ्घीय कानुन खारेज गर्न सक्ने',
      },
      {
        key: 'D',
        text: 'A law made by a Provincial Assembly inconsistent with federal law is **void to the extent of such inconsistency**',
        textNe: 'सङ्घीय कानुनसँग बाझिएको हदसम्म प्रदेश कानुन **अमान्य (बाझिएको हदसम्म बदर)** हुन्छ',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Article 231 and Article 57(6) establish federal supremacy on concurrent powers: any provincial or local law inconsistent with federal law is void to the extent of inconsistency (subject to Article 231(3) enabling provincial assemblies to request federal parliamentary legislation on Schedule 6 matters).',
    explanationNe:
      'संविधानको धारा २३१ र ५७(६) बमोजिम साझा अधिकारका विषयमा सङ्घीय कानुनसँग बाझिएको प्रदेश वा स्थानीय तहको कानुन बाझिएको हदसम्म अमान्य हुन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072 BS), Part 20 — Article 231',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
  },
  {
    id: 'PSC-LAW-635',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Constitution & Public Law',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Constitution & Law',
    topicId: 'LAW-CON',
    topic: 'Constitutional Commissions — Constitution of Nepal (2072 BS)',
    subtopicId: 'LAW-CON-55',
    subtopic: 'Articles 238 & 240 — CIAA vs Auditor General Constitutional Mandate',
    question:
      'Comparing **Article 238** (Commission for the Investigation of Abuse of Authority — CIAA) and **Article 240** (Auditor General), which constitutional distinction is accurate?',
    questionNe:
      'संविधानको **धारा २३८ (अख्तियार दुरुपयोग अनुसन्धान आयोग)** र **धारा २४० (महालेखापरीक्षक)** बिचको सही संवैधानिक भिन्नता कुन हो?',
    options: [
      {
        key: 'A',
        text: 'The CIAA (Art. 238) comprises a Chief Commissioner and 4 other Commissioners investigating abuse of authority/corruption by public officials, while the Auditor General (Art. 240) is a single constitutional head auditing public accounts on propriety, economy, efficiency, and effectiveness',
        textNe: 'अख्तियार (धारा २३८) मा प्रमुख आयुक्त र अन्य ४ आयुक्त रही सार्वजनिक पद धारण गरेका व्यक्तिको भ्रष्टाचार/अख्तियार दुरुपयोग अनुसन्धान गर्दछ भने महालेखापरीक्षक (धारा २४०) एकल संवैधानिक पदाधिकारी भई नियमितता, मितव्ययिता, कार्यदक्षता, प्रभावकारिता र औचित्यका आधारमा लेखापरीक्षण गर्दछन्',
      },
      {
        key: 'B',
        text: 'The CIAA audits all federal ministries annually, whereas the Auditor General prosecutes criminal bribery cases at the Special Court',
        textNe: 'अख्तियारले वार्षिक लेखापरीक्षण गर्ने र महालेखापरीक्षकले विशेष अदालतमा भ्रष्टाचार मुद्दा दायर गर्ने',
      },
      {
        key: 'C',
        text: 'Both institutions are chaired ex officio by the Minister for Finance',
        textNe: 'दुवै निकायको पदेन अध्यक्ष अर्थमन्त्री हुने',
      },
      {
        key: 'D',
        text: 'Neither body submits an annual report to the President of Nepal',
        textNe: 'कुनै पनि निकायले राष्ट्रपतिसमक्ष वार्षिक प्रतिवेदन पेस गर्नु नपर्ने',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Article 238 establishes the 5-member CIAA for anti-corruption investigation/prosecution, while Article 240 establishes the Auditor General (a unitary constitutional office) to audit federal, provincial, local, and state-owned entity accounts.',
    explanationNe:
      'धारा २३८ बमोजिम ५ सदस्यीय अख्तियारले भ्रष्टाचार अनुसन्धान र अभियोजन गर्दछ भने धारा २४० बमोजिम महालेखापरीक्षकले सार्वजनिक निकायको लेखापरीक्षण गरी राष्ट्रपतिसमक्ष प्रतिवेदन पेस गर्दछन्।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072 BS), Parts 21 & 22',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
  },
  {
    id: 'PSC-LAW-636',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Constitution & Public Law',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Constitution & Law',
    topicId: 'LAW-CON',
    topic: 'Constitutional Commissions — Constitution of Nepal (2072 BS)',
    subtopicId: 'LAW-CON-56',
    subtopic: 'Articles 250 & 252 — NNRFC & National Women Commission',
    question:
      'What are the core constitutional mandates assigned under **Article 250** (National Natural Resources and Fiscal Commission) and **Article 252** (National Women Commission) respectively?',
    questionNe:
      'संविधानको **धारा २५० (राष्ट्रिय प्राकृतिक स्रोत तथा वित्त आयोग)** र **धारा २५२ (राष्ट्रिय महिला आयोग)** सँग सम्बन्धित संवैधानिक व्यवस्था कुन हो?',
    options: [
      {
        key: 'A',
        text: 'Art. 250 administers parliamentary elections; Art. 252 manages customs borders',
        textNe: 'धारा २५० ले संसदीय निर्वाचन र धारा २५२ ले भन्सार व्यवस्थापन गर्ने',
      },
      {
        key: 'B',
        text: 'Art. 250 (up to 5 members including Chairperson) determines revenue-sharing & equalization grant formulas and internal borrowing ceilings (Art. 251); Art. 252 establishes the 5-member National Women Commission safeguarding women’s rights and empowerment',
        textNe: 'धारा २५० ले अध्यक्षसहित बढीमा ५ सदस्यीय राष्ट्रिय प्राकृतिक स्रोत तथा वित्त आयोग (राजस्व बाँडफाँट, समानीकरण अनुदान, आन्तरिक ऋणको सीमा सिफारिस) र धारा २५२ ले अध्यक्षसहित ५ सदस्यीय राष्ट्रिय महिला आयोग गठनको व्यवस्था गरेको छ',
      },
      {
        key: 'C',
        text: 'Art. 250 audits the Supreme Court; Art. 252 appoints provincial governors',
        textNe: 'धारा २५० ले सर्वोच्च अदालतको लेखापरीक्षण र धारा २५२ ले प्रदेश प्रमुख नियुक्त गर्ने',
      },
      {
        key: 'D',
        text: 'Both commissions are temporary 2-year ad hoc committees without Constitutional Council recommendation',
        textNe: 'दुवै संवैधानिक परिषद्को सिफारिसबिना २ वर्षका अस्थायी समिति हुन्',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Part 26 (Art. 250–251) constitutes the NNRFC for fiscal federalism and natural resource royalty sharing; Part 27 (Art. 252–254) constitutes the National Women Commission.',
    explanationNe:
      'धारा २५० अनुसार वित्तीय सङ्घीयता र प्राकृतिक स्रोतको लाभ बाँडफाँट गर्ने वित्त आयोग तथा धारा २५२ अनुसार महिलाको हक–हित संरक्षण र सशक्तीकरण गर्ने राष्ट्रिय महिला आयोगको व्यवस्था गरिएको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072 BS), Parts 26 & 27',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
  },
  {
    id: 'PSC-LAW-637',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Financial & Anti-Corruption Laws',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-FIN',
    topic: 'Asset (Money) Laundering Prevention Act, 2064 BS',
    subtopicId: 'LAW-FIN-11',
    subtopic: 'Financial Information Unit (FIU-Nepal) & Customer Due Diligence (CDD)',
    question:
      'Under the **Asset (Money) Laundering Prevention Act, 2064 BS (सम्पत्ति शुद्धीकरण निवारण ऐन, २०६४)**, which specialized intelligence unit inside **Nepal Rastra Bank** receives Suspicious Transaction Reports (STRs) and Threshold Transaction Reports (TTRs)?',
    questionNe:
      '**सम्पत्ति शुद्धीकरण (मनी लाउन्डरिङ) निवारण ऐन, २०६४** बमोजिम सूचक संस्थाहरूबाट शङ्कास्पद कारोबार तथा सीमा कारोबारको विवरण (STR/TTR) प्राप्त गरी विश्लेषण गर्ने नेपाल राष्ट्र बैंकभित्रको विशिष्ट एकाइ कुन हो?',
    options: [
      { key: 'A', text: 'Department of Revenue Investigation (DRI)', textNe: 'राजस्व अनुसन्धान विभाग' },
      { key: 'B', text: 'Special Court Registrar Desk', textNe: 'विशेष अदालत रजिस्ट्रार कक्ष' },
      { key: 'C', text: 'Financial Information Unit (FIU-Nepal / वित्तीय जानकारी एकाइ)', textNe: 'वित्तीय जानकारी एकाइ (FIU-Nepal)' },
      { key: 'D', text: 'Securities Board Clearance Wing', textNe: 'धितोपत्र बोर्ड राफसाफ शाखा' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Section 9 of the Asset (Money) Laundering Prevention Act, 2064 establishes the Financial Information Unit (FIU) within Nepal Rastra Bank to collect, analyze, and disseminate STRs/TTRs to investigation agencies such as the Department of Money Laundering Investigation (DMLI).',
    explanationNe:
      'सम्पत्ति शुद्धीकरण निवारण ऐन, २०६४ को दफा ९ अनुसार नेपाल राष्ट्र बैंकमा वित्तीय जानकारी एकाइ (FIU) रहने र यसले शङ्कास्पद कारोबारको विश्लेषण गरी अनुसन्धान निकायमा पठाउने व्यवस्था छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Asset (Money) Laundering Prevention Act, 2064 BS',
    sourcePath: '/materials/nepal-law-commission-acts.pdf',
  },
  {
    id: 'PSC-LAW-638',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Electoral & Governance Laws',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-ADM',
    topic: 'Commission of Inquiry Act, 2026 BS (जाँचबुझ आयोग ऐन, २०२६)',
    subtopicId: 'LAW-ADM-31',
    subtopic: 'Formation, Powers & Non-Admissibility / Report Submission',
    question:
      'Under the **Commission of Inquiry Act, 2026 BS (जाँचबुझ आयोग ऐन, २०२६)**, who is empowered to constitute an Inquiry Commission on matters of public importance, and what quasi-judicial power does the Commission exercise?',
    questionNe:
      '**जाँचबुझ आयोग ऐन, २०२६** अनुसार सार्वजनिक महत्त्वको कुनै विषयमा छानबिन गर्न जाँचबुझ आयोग कसले गठन गर्न सक्दछ र आयोगले कस्तो अधिकार प्रयोग गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'Constituted by private trade chambers without Gazette notice',
        textNe: 'निजी व्यापार सङ्घहरूले राजपत्र सूचनाबिना गठन गर्ने',
      },
      {
        key: 'B',
        text: 'Constituted solely by the District Police Chief with power to sentence up to 10 years’ imprisonment',
        textNe: 'जिल्ला प्रहरी प्रमुखले गठन गरी १० वर्ष कैद सजाय सुनाउने',
      },
      {
        key: 'C',
        text: 'Constituted by the Election Commission exclusively for municipal taxes',
        textNe: 'निर्वाचन आयोगले स्थानीय कर असुलीका लागि मात्र गठन गर्ने',
      },
      {
        key: 'D',
        text: 'Constituted by the Government of Nepal (published in Nepal Gazette); exercises court-equivalent powers to summon witnesses, examine evidence on oath, and compel document production',
        textNe: 'नेपाल सरकारले नेपाल राजपत्रमा सूचना प्रकाशित गरी गठन गर्ने तथा साक्षी झिकाउने, बकपत्र गराउने र कागजात दाखिल गराउने सम्बन्धमा अदालतसरहको अधिकार प्रयोग गर्ने',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'The Commission of Inquiry Act, 2026 BS empowers the Government of Nepal to form a commission (generally chaired by a sitting/retired Supreme Court Judge or competent persons) vested with court-like evidentiary summons powers.',
    explanationNe:
      'जाँचबुझ आयोग ऐन, २०२६ बमोजिम नेपाल सरकारले सार्वजनिक महत्त्वका विषयमा जाँचबुझ आयोग गठन गर्न सक्ने र आयोगले साक्षी बकाउने तथा लिखत झिकाउने अदालतसरहको अधिकार प्रयोग गर्ने व्यवस्था छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Commission of Inquiry Act, 2026 BS',
    sourcePath: '/materials/nepal-law-commission-acts.pdf',
  },
  {
    id: 'PSC-LAW-639',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Electoral Laws',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-ELC',
    topic: 'Electoral Legislation of Nepal',
    subtopicId: 'LAW-ELC-01',
    subtopic: 'Election Commission Act, 2073 BS & Electoral Roll Act, 2073 BS',
    question:
      'Under the **Electoral Roll Act, 2073 BS (मतदाता नामावली ऐन, २०७३)** and **Election Commission Act, 2073 BS**, when is voter roll updating legally suspended prior to an announced election, and what minimum age qualifies for registration?',
    questionNe:
      '**मतदाता नामावली ऐन, २०७३** तथा **निर्वाचन आयोग ऐन, २०७३** अनुसार निर्वाचनको मिति घोषणा भएपछि मतदाता नामावली सङ्कलन कहिले रोकिन्छ र नामावलीमा नाम दर्ताका लागि न्यूनतम उमेर कति चाहिन्छ?',
    options: [
      {
        key: 'A',
        text: '18 years of age (completed by the cut-off date); once an election date is announced, new registration/updates for that election are halted immediately upon announcement',
        textNe: 'तोकिएको मितिसम्म **१८ वर्ष** उमेर पूरा भएको नेपाली नागरिक; निर्वाचनको मिति घोषणा भएपछि सो निर्वाचनको प्रयोजनका लागि मतदाता नामावली दर्ता कार्य तुरुन्त स्थगित हुने',
      },
      {
        key: 'B',
        text: '21 years of age; updating continues until midnight on polling day',
        textNe: '२१ वर्ष उमेर; मतदानको अघिल्लो मध्यरातसम्म नाम सङ्कलन हुने',
      },
      {
        key: 'C',
        text: '16 years of age; updating stops 6 months before nomination',
        textNe: '१६ वर्ष उमेर; मनोनयनभन्दा ६ महिनाअघि नै रोकिने',
      },
      {
        key: 'D',
        text: '25 years of age; only civil servants may register year-round',
        textNe: '२५ वर्ष उमेर; निजामती कर्मचारीले मात्र नाम दर्ता गर्न पाउने',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Under the Electoral Roll Act, 2073 BS, citizens completing 18 years are eligible for the voter roll, and upon formal announcement of an election date, continuous registration is paused so the roll can be finalized.',
    explanationNe:
      'मतदाता नामावली ऐन, २०७३ बमोजिम १८ वर्ष उमेर पूरा भएका नेपाली नागरिक मतदाता हुने र निर्वाचन मिति घोषणा भएसँगै सो निर्वाचन प्रयोजनका लागि नयाँ दर्ता स्थगन गरिने व्यवस्था छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Election Commission Act & Electoral Roll Act, 2073 BS',
    sourcePath: '/materials/nepal-law-commission-acts.pdf',
  },
  {
    id: 'PSC-LAW-640',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Electoral Laws',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-ELC',
    topic: 'Political Party Act, 2073 BS (राजनीतिक दल सम्बन्धी ऐन, २०७३)',
    subtopicId: 'LAW-ELC-02',
    subtopic: 'National Party Threshold & Defection / Split Rules',
    question:
      'According to **Section 52 of the Political Party Act, 2073 BS (राजनीतिक दल सम्बन्धी ऐन, २०७३)**, what dual electoral threshold must a party clear in House of Representatives elections to earn **National Political Party (राष्ट्रिय दल)** recognition?',
    questionNe:
      '**राजनीतिक दल सम्बन्धी ऐन, २०७३ को दफा ५२** अनुसार कुनै राजनीतिक दलले **राष्ट्रिय दल** को मान्यता प्राप्त गर्न प्रतिनिधिसभाको निर्वाचनमा कति मत र सिट प्राप्त गर्नुपर्दछ?',
    options: [
      {
        key: 'A',
        text: '5% of PR votes and at least 5 FPTP seats',
        textNe: 'समानुपातिकमा ५ प्रतिशत मत र प्रत्यक्षमा कम्तीमा ५ सिट',
      },
      {
        key: 'B',
        text: 'At least **3% of total valid votes** under the Proportional Representation (PR) system **AND at least 1 seat** under the First-Past-The-Post (FPTP) system',
        textNe: 'समानुपातिक निर्वाचन प्रणालीतर्फ **कम्तीमा ३ प्रतिशत** सदर मत **र** पहिलो हुने निर्वाचित हुने (प्रत्यक्ष) प्रणालीतर्फ **कम्तीमा १ सिट** प्राप्त गरेको हुनुपर्ने',
      },
      {
        key: 'C',
        text: '10% of PR votes only without any FPTP requirement',
        textNe: 'प्रत्यक्ष सिटबिना समानुपातिकमा १० प्रतिशत मत मात्र',
      },
      {
        key: 'D',
        text: 'At least 1 seat in every one of the 7 Provinces',
        textNe: 'सातै प्रदेशमा कम्तीमा १/१ सिट जितेको हुनुपर्ने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Section 52 of the Political Party Act, 2073 BS mandates both >= 3% of valid PR votes and >= 1 FPTP seat in the House of Representatives to attain National Party status.',
    explanationNe:
      'राजनीतिक दल सम्बन्धी ऐन, २०७३ को दफा ५२ बमोजिम प्रतिनिधिसभाको समानुपातिकतर्फ कम्तीमा ३ प्रतिशत मत र प्रत्यक्षतर्फ कम्तीमा १ सिट जित्ने दलले राष्ट्रिय दलको मान्यता पाउँदछ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Political Party Act, 2073 BS — Section 52',
    sourcePath: '/materials/nepal-law-commission-acts.pdf',
  },
  {
    id: 'PSC-LAW-641',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Social & Land Laws',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-SOC',
    topic: 'Social Justice & Bonded Labour Abolition Statutes',
    subtopicId: 'LAW-SOC-11',
    subtopic: 'Bonded Labour (Prohibition) Act, 2058 BS — Kamaiya & Haliya Liberation',
    question:
      'Enacted following the historic freedom declarations to eradicate **Kamaiya (कमैया)** and later **Haliya** agricultural debt bondage, what legal effect did the **Bonded Labour (Prohibition) Act, 2058 BS** have on past bonded debts?',
    questionNe:
      '**कमैया श्रम (निषेध गर्ने) ऐन, २०५८** ले कमैया तथा हलियाजस्ता बँधुवा श्रमिकहरूले साहू–महाजनबाट लिएको पुरानो ऋण (सौकी) र करारमाथि कस्तो कानुनी प्रभाव पारेको छ?',
    options: [
      {
        key: 'A',
        text: 'Converted bonded debts into 15% interest bank loans payable over 20 years',
        textNe: 'सौकी ऋणलाई १५ प्रतिशत ब्याजसहित २० वर्षे बैंक कर्जामा रूपान्तरण गरेको',
      },
      {
        key: 'B',
        text: 'Allowed bonded contracts if notarized at Ward Offices',
        textNe: 'वडा कार्यालयमा प्रमाणित गरेमा बँधुवा श्रम जारी राख्न पाउने',
      },
      {
        key: 'C',
        text: 'Prohibited bonded labour outright, **automatically cancelled and voided all *sauki* (bonded debts)** without repayment obligation, and mandated rehabilitation/land grants',
        textNe: 'कमैया श्रम निषेध गरी पुरानो ऋण (**सौकी**) तथा करार **स्वतः खारेज/मिनाहा** भई तिर्नु नपर्ने र मुक्त कमैयाको पुनर्स्थापना गर्ने व्यवस्था गरेको',
      },
      {
        key: 'D',
        text: 'Restricted the prohibition solely to urban factory workers',
        textNe: 'सहरी कारखाना श्रमिकमा मात्र लागू हुने',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'The Bonded Labour (Prohibition) Act, 2058 BS declared Kamaiya labour illegal, cancelled all outstanding *sauki* loans/written bonds, and established Freed Kamaiya Rehabilitation Committees.',
    explanationNe:
      'कमैया श्रम (निषेध गर्ने) ऐन, २०५८ ले कमैया प्रथा निषेध गर्दै सबै सौकी ऋण तथा लिखत स्वतः बदर हुने र मुक्त कमैयाको पुनर्स्थापना गरिने व्यवस्था गरेको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Bonded Labour (Prohibition) Act, 2058 BS',
    sourcePath: '/materials/nepal-law-commission-acts.pdf',
  },
  {
    id: 'PSC-LAW-642',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Land & Property Laws',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-LND',
    topic: 'Land Act, 2021 BS & Guthi Corporation Act, 2033 BS',
    subtopicId: 'LAW-LND-01',
    subtopic: 'Land Ceilings (हामी) & Dual Tenancy (मोही) Abolition Amendments',
    question:
      'Under Nepal’s **Land Act, 2021 BS (भूमि सम्बन्धी ऐन, २०२१)** (including post-4th/7th/8th amendments), what was a central structural reform regarding **registered tenancy (*Mohiyani Haq*)** and **land ceilings (*Hadbandi*)**?',
    questionNe:
      '**भूमि सम्बन्धी ऐन, २०२१** (र यसका संशोधनहरू) अन्तर्गत **मोहियानी हक** र **जग्गाको हदबन्दी** सम्बन्धी मुख्य संरचनात्मक सुधार कुन हो?',
    options: [
      {
        key: 'A',
        text: 'Abolished all private land ownership across Nepal in favor of state collectives',
        textNe: 'सबै निजी जग्गा राष्ट्रियकरण गरी सामूहिक खेतीमा रूपान्तरण गर्ने',
      },
      {
        key: 'B',
        text: 'Transferred all Guthi religious endowments permanently to foreign banks',
        textNe: 'सबै गुठी जग्गा विदेशी बैंकलाई हस्तान्तरण गर्ने',
      },
      {
        key: 'C',
        text: 'Increased maximum personal ceiling in Terai to 500 bighas without restriction',
        textNe: 'तराईमा प्रतिव्यक्ति हदबन्दी ५०० बिघा पुर्‍याउने',
      },
      {
        key: 'D',
        text: 'Imposed land ownership ceilings by ecological zone (Terai/Inner Terai, Kathmandu Valley, Hills) and abolished dual ownership by splitting registered tenanted land **50:50** between landowner and tenant (*Mohi*)',
        textNe: 'भौगोलिक क्षेत्र (तराई/भित्री मधेस, काठमाडौँ उपत्यका, पहाड) अनुसार जग्गाको हदबन्दी तोकी मोही लागेको जग्गा जग्गाधनी र मोहीबिच **आधा–आधा (५०:५०)** बाँडफाँट गरी द्वैध स्वामित्व अन्त्य गर्ने',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'The Land Act, 2021 BS introduced statutory land ceilings across Terai, Kathmandu Valley, and Hills, ended Jimidari/Birta-era holdings, and subsequent amendments provided 50:50 division to end dual *Mohi* ownership.',
    explanationNe:
      'भूमि सम्बन्धी ऐन, २०२१ ले भौगोलिक क्षेत्रअनुसार जग्गाको अधिकतम हदबन्दी कायम गर्नुका साथै जग्गाधनी र मोहीबिच जग्गा ५०:५० बाँडफाँट गरी द्वैध स्वामित्व अन्त्यको व्यवस्था गरेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Land Act, 2021 BS',
    sourcePath: '/materials/nepal-law-commission-acts.pdf',
  },
  {
    id: 'PSC-LAW-643',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Environment & Local Laws',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-ENV',
    topic: 'Solid Waste Management Act, 2068 BS & Soil/Watershed Conservation',
    subtopicId: 'LAW-ENV-11',
    subtopic: 'Polluter-Pays Principle, Source Segregation & Local Level Responsibility',
    question:
      'According to the **Solid Waste Management Act, 2068 BS (फोहरमैला व्यवस्थापन ऐन, २०६८)**, which primary entity is responsible for solid waste collection, segregation at source, transfer stations, and sanitary landfill management?',
    questionNe:
      '**फोहरमैला व्यवस्थापन ऐन, २०६८** बमोजिम फोहरमैलाको वर्गीकरण, सङ्कलन, प्रशोधन तथा ल्यान्डफिल साइट व्यवस्थापन गर्ने प्राथमिक जिम्मेवारी कुन निकायको हो?',
    options: [
      { key: 'A', text: 'The concerned Local Level (Municipality / Rural Municipality), guided by the 3R (Reduce, Reuse, Recycle) and polluter-pays principles', textNe: 'सम्बन्धित **स्थानीय तह (नगरपालिका/गाउँपालिका)** (न्यूनीकरण, पुनःप्रयोग, पुनःचक्रण र प्रदूषकले तिर्ने सिद्धान्तअनुसार)' },
      { key: 'B', text: 'Supreme Court Administration', textNe: 'सर्वोच्च अदालत प्रशासन' },
      { key: 'C', text: 'Ministry of Defence', textNe: 'रक्षा मन्त्रालय' },
      { key: 'D', text: 'Nepal Rastra Bank Branch Offices', textNe: 'नेपाल राष्ट्र बैंकका शाखा कार्यालय' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'The Solid Waste Management Act, 2068 BS assigns primary operational responsibility to Local Levels, mandates source segregation between organic and inorganic waste, and allows PPP/service-fee collection.',
    explanationNe:
      'फोहरमैला व्यवस्थापन ऐन, २०६८ ले स्थानीय तहलाई फोहर सङ्कलन, स्रोतमा नै वर्गीकरण र ल्यान्डफिल व्यवस्थापनको मुख्य जिम्मेवारी सुम्पिएको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Solid Waste Management Act, 2068 BS',
    sourcePath: '/materials/nepal-law-commission-acts.pdf',
  },
  {
    id: 'PSC-LAW-644',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Health & Social Protection Laws',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-SOC',
    topic: 'Public Health, Disability & Anti-Discrimination Legislation',
    subtopicId: 'LAW-SOC-12',
    subtopic: 'Disability Rights Act, 2074 BS (अपाङ्गता भएका व्यक्तिको अधिकार सम्बन्धी ऐन, २०७४)',
    question:
      'Replacing the 1982 Act to align with the UN Convention (UNCRPD), into how many **categories of disability** does the **Act Relating to Rights of Persons with Disabilities, 2074 BS** classify persons with disabilities (alongside 4 severity color-coded ID cards)?',
    questionNe:
      'संयुक्त राष्ट्रसङ्घीय महासन्धि (UNCRPD) अनुरूप जारी **अपाङ्गता भएका व्यक्तिको अधिकार सम्बन्धी ऐन, २०७४** ले अपाङ्गतालाई कति प्रकारमा वर्गीकरण गरी ४ रङ्गका परिचयपत्र दिने व्यवस्था गरेको छ?',
    options: [
      { key: 'A', text: '3 categories only', textNe: '३ प्रकारमा मात्र' },
      { key: 'B', text: '**10 categories** of disability (physical, visual, hearing, deaf-blind, voice/speech, mental/psychosocial, intellectual, hemophilia-associated, autism, and multiple disability) and 4 severity ID cards (Red, Blue, Yellow, White)', textNe: '**१० प्रकारको** अपाङ्गता (शारीरिक, दृष्टि, सुनाइ, श्रवणदृष्टिविहीन, स्वर/बोलाइ, मानसिक/मनोसामाजिक, बौद्धिक, अनुवंशीय रक्तस्राव/हेमोफिलिया, अटिजम र बहुअपाङ्गता) तथा रातो, निलो, पहेँलो र सेतो गरी ४ प्रकारको परिचयपत्र' },
      { key: 'C', text: '5 categories only', textNe: '५ प्रकारमा मात्र' },
      { key: 'D', text: '20 categories without identity cards', textNe: 'परिचयपत्रबिना २० प्रकारमा' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'The Act Relating to Rights of Persons with Disabilities, 2074 BS expands recognition to 10 categories (specifically adding autism, psychosocial, hemophilia, and deaf-blind) and provides Red (profound), Blue (severe), Yellow (moderate), and White (mild) ID cards.',
    explanationNe:
      'अपाङ्गता भएका व्यक्तिको अधिकार सम्बन्धी ऐन, २०७४ ले अपाङ्गतालाई १० प्रकारमा वर्गीकरण गरी गम्भीरताका आधारमा क (रातो), ख (निलो), ग (पहेँलो) र घ (सेतो) वर्गको परिचयपत्र प्रदान गर्ने व्यवस्था गरेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Act Relating to Rights of Persons with Disabilities, 2074 BS',
    sourcePath: '/materials/nepal-law-commission-acts.pdf',
  },
  {
    id: 'PSC-LAW-645',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Criminal & Social Justice Laws',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-CRM',
    topic: 'Caste-Based Discrimination & Acid Attack Criminal Statutes',
    subtopicId: 'LAW-CRM-11',
    subtopic: 'Acid and Other Hazardous Chemical Substances (Regulation) Act & Caste Discrimination Act, 2068',
    question:
      'Which legal provision accurately reflects Nepal’s **Caste-Based Discrimination and Untouchability (Offence and Punishment) Act, 2068 BS**?',
    questionNe:
      'नेपालको **जातीय तथा अन्य सामाजिक छुवाछुत र भेदभाव (कसुर र सजाय) ऐन, २०६८** सम्बन्धी कुन कानुनी व्यवस्था सही छ?',
    options: [
      {
        key: 'A',
        text: 'Treats untouchability as a non-cognizable civil dispute settled purely via monetary apology',
        textNe: 'छुवाछुतलाई माफीनामाबाट मात्र टुङ्ग्याउने देवानी विवाद मान्ने',
      },
      {
        key: 'B',
        text: 'Applies solely inside government secretariats and excludes public tea shops or temples',
        textNe: 'सरकारी कार्यालयमा मात्र लागू हुने तर सार्वजनिक स्थल र मन्दिरमा लागू नहुने',
      },
      {
        key: 'C',
        text: 'Makes caste-based discrimination/untouchability in both public and private spheres a **State-party cognizable criminal offence** with enhanced punishment for public officials and mandatory compensation to victims',
        textNe: 'सार्वजनिक वा निजी स्थानमा गरिने जातीय भेदभाव र छुवाछुतलाई **सरकारवादी फौजदारी कसुर** मानी सार्वजनिक पद धारण गरेका व्यक्तिलाई थप सजाय र पीडितलाई क्षतिपूर्तिको व्यवस्था गरेको',
      },
      {
        key: 'D',
        text: 'Requires victims to file complaints within 24 hours at the Supreme Court',
        textNe: '२४ घण्टाभित्र सर्वोच्च अदालतमा उजुरी गर्नुपर्ने',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'The Caste-Based Discrimination and Untouchability Act, 2068 BS criminalizes untouchability across public and private spheres as a State-prosecuted offence, provides aggravated penalties for public officeholders, and mandates victim compensation.',
    explanationNe:
      'जातीय तथा अन्य सामाजिक छुवाछुत र भेदभाव ऐन, २०६८ ले छुवाछुतलाई सरकारवादी फौजदारी कसुर कायम गरी दोषीलाई कैद/जरिवाना, पीडितलाई क्षतिपूर्ति र सार्वजनिक पदाधिकारीलाई थप सजायको व्यवस्था गरेको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Caste-Based Discrimination and Untouchability Act, 2068 BS',
    sourcePath: '/materials/nepal-law-commission-acts.pdf',
  },
  {
    id: 'PSC-LAW-646',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Civil & Commercial Laws',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-CIV',
    topic: 'Statutory Regulation, Contract & Press Laws (Multi-Select)',
    subtopicId: 'LAW-CIV-11',
    subtopic: 'Matched Purposes of Key Sectoral Statutes in Nepal',
    question:
      'Select **all statutory acts** of Nepal that are **accurately paired** with their core regulatory mandate (**choose all that apply**):',
    questionNe:
      'नेपालका देहायका ऐन र तिनको मुख्य नियमनकारी कार्यक्षेत्रबिचको **सबै सही जोडीहरू छान्नुहोस्** (**मिल्ने जति सबै छान्नुहोस्**):',
    options: [
      { key: 'A', text: 'Press Council Act, 2048 BS — enforces journalistic code of ethics and oversees autonomous media regulation', textNe: 'प्रेस काउन्सिल ऐन, २०४८ — पत्रकार आचारसंहिता र स्वतन्त्र प्रेसको अनुगमन' },
      { key: 'B', text: 'Negotiable Instruments Act, 2034 BS — governs promissory notes, bills of exchange, cheques, and cheque dishonor', textNe: 'विनिमय अधिकारपत्र ऐन, २०३४ — प्रतिज्ञापत्र, विनिमयपत्र र चेक अनादर सम्बन्धी व्यवस्था' },
      { key: 'C', text: 'Food Act, 2023 BS — sets food safety standards and penalizes food adulteration', textNe: 'खाद्य ऐन, २०२३ — खाद्य पदार्थको गुणस्तर मापदण्ड र मिसावट नियन्त्रण' },
      { key: 'D', text: 'Company Act, 2063 BS — regulates municipal solid waste collection tariffs across Rural Municipalities', textNe: 'कम्पनी ऐन, २०६३ — गाउँपालिकाको फोहरमैला कर निर्धारण' },
    ],
    correct_options: ['A', 'B', 'C'],
    is_multi_select: true,
    explanation:
      'Press Council Act, 2048 BS oversees journalistic ethics; Negotiable Instruments Act, 2034 BS governs cheques/promissory notes/bills of exchange; and Food Act, 2023 BS regulates food quality/adulteration. The Company Act, 2063 BS governs corporate incorporation and governance, not municipal waste tariffs.',
    explanationNe:
      'प्रेस काउन्सिल ऐन २०४८, विनिमय अधिकारपत्र ऐन २०३४ र खाद्य ऐन २०२३ का जोडीहरू सही छन्; कम्पनी ऐन २०६३ ले भने कम्पनी दर्ता तथा संस्थागत सुशासन नियमन गर्दछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Nepal Law Commission — Sectoral Statutes',
    sourcePath: '/materials/nepal-law-commission-acts.pdf',
  },
];

export const EXTRA_BATCH24_PLANNING_AND_IQ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'PSC-PLN-716',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Development Planning & Public Economics',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper III: Economics, Planning & Governance',
    subject: 'Economics & Planning',
    topicId: 'PLN-ECO',
    topic: 'Macroeconomic Schools & Monetary Theory',
    subtopicId: 'PLN-ECO-51',
    subtopic: 'Monetarist School (Milton Friedman) & Classical Dichotomy',
    question:
      'In macroeconomic theory, the **Classical Dichotomy** implies monetary neutrality in the long run, whereas Milton Friedman’s **Monetarist School** famously argued that **"inflation is always and everywhere a monetary phenomenon"** and advocated:',
    questionNe:
      'समष्टिगत अर्थशास्त्रमा **क्लासिकल डाइकोटोमी (Classical Dichotomy)** ले दीर्घकालमा मुद्रा तटस्थ हुने मान्दछ भने मिल्टन फ्रिडम्यानको **मुद्रावादी (Monetarist) सम्प्रदाय** ले कुन नीतिगत मार्गमा जोड दिएको छ?',
    options: [
      { key: 'A', text: 'Discretionary fine-tuning through frequent deficit spending spikes', textNe: 'बारम्बार घाटा बजेटमार्फत विवेकाधीन वित्तीय हस्तक्षेप गर्ने' },
      { key: 'B', text: 'Fixed 100% marginal income tax rates during recessions', textNe: 'मन्दीमा शतप्रतिशत आयकर लगाउने' },
      { key: 'C', text: 'Complete abolition of central banks in favor of barter exchange', textNe: 'केन्द्रीय बैंक खारेज गरी वस्तु विनिमय लागू गर्ने' },
      { key: 'D', text: 'A steady, transparent **constant money-supply growth rule (k-percent rule)** rather than discretionary fiscal/monetary fine-tuning', textNe: 'अस्थिर विवेकाधीन नीतिभन्दा स्थिर र पूर्वानुमानयोग्य **नियमित मुद्रा आपूर्ति वृद्धि नियम (k-percent rule)** अवलम्बन गर्ने' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Monetarists emphasize that changes in the money supply drive nominal income and prices in the long run (the Classical Dichotomy separates real and nominal variables) and favor predictable money-growth rules over activist fine-tuning.',
    explanationNe:
      'मुद्रावादीहरूले दीर्घकालमा मुद्रास्फितिलाई मुद्रा परिमाणको परिणाम मान्दै आर्थिक स्थायित्वका लागि स्थिर दरमा मुद्रा आपूर्ति बढाउने नियम (k-percent rule) को वकालत गरेका छन्।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC Macroeconomics & Monetary Theory',
    sourcePath: '/materials/psc-economics-planning.pdf',
  },
  {
    id: 'PSC-PLN-717',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Development Planning & Public Economics',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper III: Economics, Planning & Governance',
    subject: 'Economics & Planning',
    topicId: 'PLN-DEV',
    topic: 'Growth Models & Trade-Development Hypotheses',
    subtopicId: 'PLN-DEV-31',
    subtopic: 'Harrod–Domar Growth Model (Capital–Output Ratio & Savings Rate)',
    question:
      'In the classic **Harrod–Domar growth model**, if a developing economy’s net national **savings rate ($s$)** is **24%** and its **Incremental Capital–Output Ratio (ICOR, $v$)** is **4**, what is its warranted annual GDP growth rate ($g = s / v$)?',
    questionNe:
      '**ह्यारोड–डोमर आर्थिक वृद्धि मोडेल (Harrod–Domar Model)** अनुसार यदि कुनै अर्थतन्त्रको खुद बचत दर ($s$) **२४ प्रतिशत** र पुँजी–उत्पादन अनुपात (**ICOR**, $v$) **४** छ भने अपेक्षित वार्षिक आर्थिक वृद्धिदर ($g = s / v$) कति हुन्छ?',
    options: [
      { key: 'A', text: '6.0%', textNe: '६.० प्रतिशत' },
      { key: 'B', text: '9.6%', textNe: '९.६ प्रतिशत' },
      { key: 'C', text: '4.0%', textNe: '४.० प्रतिशत' },
      { key: 'D', text: '20.0%', textNe: '२०.० प्रतिशत' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'In the Harrod–Domar identity g = s / v, dividing a 24% savings ratio by an ICOR of 4 yields a 6.0% annual GDP growth rate (24% / 4 = 6%).',
    explanationNe:
      'ह्यारोड–डोमर समीकरण g = s / v अनुसार २४% बचत दरलाई ICOR ४ ले भाग गर्दा वार्षिक आर्थिक वृद्धिदर ६.०% प्राप्त हुन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Development Economics & Nepal Periodic Plan Modeling',
    sourcePath: '/materials/psc-economics-planning.pdf',
  },
  {
    id: 'PSC-PLN-718',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Development Planning & Public Economics',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper III: Economics, Planning & Governance',
    subject: 'Economics & Planning',
    topicId: 'PLN-TRD',
    topic: 'International Trade & Open-Economy Macroeconomics',
    subtopicId: 'PLN-TRD-11',
    subtopic: 'Prebisch–Singer Hypothesis & Marshall–Lerner Condition',
    question:
      'What does the **Prebisch–Singer Hypothesis** assert regarding long-run international trade between primary-commodity exporting developing countries and manufactured-goods exporting industrial economies?',
    questionNe:
      'अन्तर्राष्ट्रिय व्यापारमा प्राथमिक वस्तु निर्यात गर्ने विकासशील देशहरू र तयारी वस्तु निर्यात गर्ने औद्योगिक देशहरूबिचको व्यापार सर्तबारे **प्रेबिस–सिङ्गर परिकल्पना (Prebisch–Singer Hypothesis)** को मुख्य निष्कर्ष के हो?',
    options: [
      {
        key: 'A',
        text: 'Unprocessed agricultural exports always gain relative purchasing power indefinitely over technology goods',
        textNe: 'अप्रशोधित कृषि उपजको मूल्य सधैँ प्रविधि वस्तुभन्दा तीव्र दरले बढिरहन्छ',
      },
      {
        key: 'B',
        text: 'Primary commodity exporters experience a **secular (long-run) deterioration in their Net Barter Terms of Trade** because income elasticity of demand for manufactures exceeds that for primary goods',
        textNe: 'प्राथमिक वस्तुको आय–लोच कम हुने हुँदा दीर्घकालमा प्राथमिक वस्तु निर्यातकर्ता देशहरूको **व्यापार सर्त (Terms of Trade) क्रमशः खस्कँदै जान्छ**',
      },
      {
        key: 'C',
        text: 'Currency depreciation worsens trade balances whenever export plus import elasticities exceed 1',
        textNe: 'निर्यात र आयात लोचको योग १ भन्दा बढी भए मुद्रा अवमूल्यनले व्यापार घाटा बढाउँछ',
      },
      {
        key: 'D',
        text: 'Tariffs permanently raise real wages for all factors simultaneously',
        textNe: 'भन्सार दरले सबै उत्पादन साधनको वास्तविक ज्याला स्थायी रूपमा बढाउँछ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Raúl Prebisch and Hans Singer showed that primary commodity prices decline relative to manufactured imports over time (low income elasticity of primary demand), motivating industrial diversification and value addition.',
    explanationNe:
      'राउल प्रेबिस र ह्यान्स सिङ्गरका अनुसार तयारी वस्तुको तुलनामा प्राथमिक वस्तुको मागको आय–लोच कम हुने हुँदा विकासशील देशको व्यापार सर्त दीर्घकालमा प्रतिकूल हुँदै जान्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'International Trade Theory — PSC Economics',
    sourcePath: '/materials/psc-economics-planning.pdf',
  },
  {
    id: 'PSC-PLN-719',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Development Planning & Public Economics',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper III: Economics, Planning & Governance',
    subject: 'Economics & Planning',
    topicId: 'PLN-ECO',
    topic: 'Macroeconomic Models & Open-Economy Policy',
    subtopicId: 'PLN-ECO-52',
    subtopic: 'IS–LM and Mundell–Fleming Model (Impossible Trinity)',
    question:
      'According to the **Mundell–Fleming model** (open-economy IS–LM extension) under **perfect capital mobility**, which policy combination is **most effective** under a **floating (flexible) exchange rate** vs a **fixed exchange rate**?',
    questionNe:
      'पूर्ण पुँजी गतिशीलता भएको खुला अर्थतन्त्रमा **मन्डेल–फ्लेमिङ मोडेल (Mundell–Fleming Model)** अनुसार लचिलो र स्थिर विनिमय दर प्रणालीमा कुन समष्टिगत नीति प्रभावकारी हुन्छ?',
    options: [
      {
        key: 'A',
        text: 'Under floating exchange rates, **fiscal policy** dominates while monetary policy is completely powerless',
        textNe: 'लचिलो विनिमय दरमा वित्तीय नीति मात्र प्रभावकारी भई मौद्रिक नीति निष्प्रभावी हुने',
      },
      {
        key: 'B',
        text: 'A central bank can simultaneously maintain fixed exchange rates, free capital mobility, and fully autonomous monetary policy',
        textNe: 'स्थिर विनिमय दर, स्वतन्त्र पुँजी प्रवाह र स्वायत्त मौद्रिक नीति तीनवटै एकैसाथ कायम राख्न सकिने',
      },
      {
        key: 'C',
        text: 'Under floating exchange rates, **monetary policy** is highly effective (capital outflow depreciates currency, boosting net exports), whereas under fixed exchange rates, **fiscal policy** is effective while independent monetary policy is ineffective',
        textNe: 'लचिलो विनिमय दरमा **मौद्रिक नीति** प्रभावकारी (ब्याजदर घट्दा मुद्रा अवमूल्यन भई निर्यात बढ्ने) र स्थिर विनिमय दरमा **वित्तीय नीति** प्रभावकारी हुने',
      },
      {
        key: 'D',
        text: 'Neither fiscal nor monetary policy can influence nominal GDP in the short run',
        textNe: 'अल्पकालमा वित्तीय र मौद्रिक दुवै नीति पूर्णतः असफल हुने',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'The Mundell–Fleming "Impossible Trinity" demonstrates that monetary expansion works powerfully via exchange depreciation under floating rates, whereas fiscal expansion avoids crowding out under fixed rates via reserve inflows.',
    explanationNe:
      'मन्डेल–फ्लेमिङ मोडेलले लचिलो विनिमय दरमा मौद्रिक नीति र स्थिर विनिमय दरमा वित्तीय नीति बढी प्रभावकारी हुने र तीनै लक्ष्य (Impossible Trinity) एकैसाथ हासिल गर्न नसकिने देखाउँछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Open-Economy Macroeconomics — PSC Economics',
    sourcePath: '/materials/psc-economics-planning.pdf',
  },
  {
    id: 'PSC-PLN-720',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Development Planning & Public Finance',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper III: Economics, Planning & Governance',
    subject: 'Economics & Planning',
    topicId: 'PLN-FIN',
    topic: 'Public Expenditure Growth & Fiscal Stabilizers',
    subtopicId: 'PLN-FIN-21',
    subtopic: 'Wagner’s Law, Wiseman–Peacock Hypothesis & Automatic Stabilizers',
    question:
      'How does the **Wiseman–Peacock Hypothesis** explain the trajectory of public expenditure growth compared with **Wagner’s Law of Increasing State Activity**?',
    questionNe:
      'सार्वजनिक खर्च वृद्धिको प्रवृत्ति व्याख्या गर्ने **वाइजम्यान–पिकक परिकल्पना (Wiseman–Peacock Hypothesis)** ले **वाग्नरको नियम** भन्दा कुन विशिष्ट चरणको व्याख्या गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'Public spending declines continuously as GDP per capita increases',
        textNe: 'प्रतिव्यक्ति आय बढ्दै जाँदा सार्वजनिक खर्च निरन्तर घट्दै जाने',
      },
      {
        key: 'B',
        text: 'Tax rates drop to zero whenever inflation exceeds 3%',
        textNe: 'मुद्रास्फिति ३% नाघे कर दर शून्य हुने',
      },
      {
        key: 'C',
        text: 'Local governments must never receive equalization grants during crises',
        textNe: 'सङ्कटका बेला स्थानीय तहलाई समानीकरण अनुदान दिन नहुने',
      },
      {
        key: 'D',
        text: 'Public expenditure grows in **step-like jerks (displacement, inspection, and concentration effects)** triggered by major crises such as wars or pandemics rather than smoothly',
        textNe: 'सार्वजनिक खर्च समान गतिमा नभई युद्ध, महाव्याधि वा सङ्कटका बेला **भर्‍याङझैँ एकाएक फड्को मार्दै (विस्थापन, निरीक्षण र केन्द्रीकरण प्रभाव)** वृद्धि हुन्छ',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'While Adolph Wagner predicted smooth secular expansion of state spending alongside industrialization, Alan Wiseman and Jack Peacock observed a "stepped" ratchet pattern via Displacement, Inspection, and Concentration effects.',
    explanationNe:
      'वाग्नरले आर्थिक विकाससँगै सरकारी खर्च क्रमिक रूपमा बढ्ने बताए पनि वाइजम्यान र पिककले सङ्कटका बेला विस्थापन, निरीक्षण र केन्द्रीकरण प्रभावका कारण खर्च भर्‍याङको खुड्किलाझैँ एक्कासि बढेर माथिल्लो स्तरमै टिक्ने व्याख्या गरेका छन्।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Public Finance — Musgrave & Wiseman–Peacock',
    sourcePath: '/materials/psc-public-finance.pdf',
  },
  {
    id: 'PSC-PLN-721',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Development Planning & Public Finance',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper III: Economics, Planning & Governance',
    subject: 'Economics & Planning',
    topicId: 'PLN-BUD',
    topic: 'Modern Budgeting & Public Financial Management in Nepal',
    subtopicId: 'PLN-BUD-11',
    subtopic: 'MTEF, SuTRA, CGAS/PAMS & Gender-Responsive / Climate Budget Tagging',
    question:
      'In Nepal’s Public Financial Management (PFM) architecture, what are **MTEF** and **SuTRA** respectively?',
    questionNe:
      'नेपालको सार्वजनिक वित्तीय व्यवस्थापन प्रणालीमा प्रयुक्त **MTEF** र **SuTRA** ले क्रमशः केलाई जनाउँदछन्?',
    options: [
      {
        key: 'A',
        text: '**Medium-Term Expenditure Framework** (three-year rolling budget linking annual budgets to periodic plans) and **Sub-national Treasury Regulatory Application** (accounting/budgeting IT system for Local Levels)',
        textNe: 'आवधिक योजना र वार्षिक बजेट जोड्ने **त्रिवर्षीय मध्यमकालीन खर्च संरचना (MTEF)** तथा स्थानीय तहको बजेट, लेखा र वित्तीय प्रतिवेदनका लागि प्रयुक्त **SuTRA (Sub-national Treasury Regulatory Application)**',
      },
      {
        key: 'B',
        text: 'Monetary Tax Equalization Fund; Customs Tariff Archive',
        textNe: 'मौद्रिक कर समानीकरण कोष; भन्सार महसुल अभिलेख',
      },
      {
        key: 'C',
        text: 'Municipal Trade Exemption Form; Supreme Audit Registry',
        textNe: 'नगर व्यापार छुट फाराम; सर्वोच्च लेखापरीक्षण रजिस्ट्री',
      },
      {
        key: 'D',
        text: 'Micro-Treasury Export Facility; National Debt Auction Portal',
        textNe: 'लघु कोष निर्यात सुविधा; आन्तरिक ऋण लिलामी पोर्टल',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'MTEF aligns multi-year fiscal ceilings and priority projects with the 16th Plan/budget, while SuTRA (developed by FCGO) standardizes budgeting, expenditure control, and reporting across all 753 Local Levels.',
    explanationNe:
      'MTEF (मध्यमकालीन खर्च संरचना) ले योजना र बजेटबिच त्रिवर्षीय तादात्म्य कायम गर्दछ भने महालेखा नियन्त्रक कार्यालयद्वारा सञ्चालित SuTRA प्रणाली ७५३ वटै स्थानीय तहको बजेट र लेखा व्यवस्थापनमा प्रयोग हुन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'FCGO & NPC — Public Financial Management Nepal',
    sourcePath: '/materials/psc-public-finance.pdf',
  },
  {
    id: 'PSC-PLN-722',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Development Planning & Public Economics',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper III: Economics, Planning & Governance',
    subject: 'Economics & Planning',
    topicId: 'PLN-MIC',
    topic: 'Public Choice, Market Failure & Welfare Economics',
    subtopicId: 'PLN-MIC-11',
    subtopic: 'Tragedy of the Commons, Principal–Agent Problem & Rent-Seeking',
    question:
      'In institutional economics, the **"Tragedy of the Commons"** arises specifically because **common-pool resources** (such as open groundwater aquifers or unregulated community pastures) exhibit which pair of economic characteristics?',
    questionNe:
      'संस्थागत अर्थशास्त्रमा साझा स्रोतको अत्यधिक दोहन हुने **"Tragedy of the Commons"** को समस्या मुख्यतया साझा स्रोत (Common-Pool Resources) का कुन दुई आर्थिक विशेषताका कारण उत्पन्न हुन्छ?',
    options: [
      { key: 'A', text: 'Excludable and non-rival in consumption (like encrypted satellite TV)', textNe: 'वर्जनीय तर उपभोगमा अप्रतिस्पर्धी (Excludable and non-rival)' },
      { key: 'B', text: '**Non-excludable** (hard to restrict access) yet **rivalrous** in consumption (one user’s extraction depletes availability for others)', textNe: '**गैर–वर्जनीय (Non-excludable)** तर उपभोगमा **प्रतिस्पर्धी (Rivalrous)** भएकाले' },
      { key: 'C', text: 'Non-excludable and non-rival (pure public goods like national defense)', textNe: 'गैर–वर्जनीय र अप्रतिस्पर्धी (शुद्ध सार्वजनिक वस्तु)' },
      { key: 'D', text: 'Excludable and rival (pure private goods like bottled water)', textNe: 'वर्जनीय र प्रतिस्पर्धी (निजी वस्तु)' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Common-pool resources are non-excludable yet rivalrous: users capture private marginal benefits while imposing depletion externalities on all others unless collective institutions (Elinor Ostrom) govern access.',
    explanationNe:
      'साझा स्रोतहरूमा अरूलाई उपयोगबाट रोक्न कठिन (Non-excludable) तर एक जनाको उपयोगले अरूका लागि उपलब्धता घट्ने (Rivalrous) हुनाले अनियन्त्रित दोहन भई Tragedy of the Commons सिर्जना हुन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Microeconomics & Institutional Governance — PSC',
    sourcePath: '/materials/psc-economics-planning.pdf',
  },
  {
    id: 'PSC-PLN-723',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Development Planning & Public Economics',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper III: Economics, Planning & Governance',
    subject: 'Economics & Planning',
    topicId: 'PLN-MIC',
    topic: 'Production, Cost & Market Structure',
    subtopicId: 'PLN-MIC-12',
    subtopic: 'Oligopoly Models: Cournot, Bertrand, Stackelberg & Kinked Demand Curve',
    question:
      'Under the **Sweezy Kinked Demand Curve** model of oligopoly, why do oligopolistic prices exhibit marked **price rigidity** even under moderate shifts in marginal cost?',
    questionNe:
      'अल्पाधिकार बजार (Oligopoly) को **स्विजीको भाँचिएको माग वक्र (Kinked Demand Curve)** मोडेलमा सीमान्त लागत (MC) थोरै तल–माथि हुँदासमेत वस्तुको **मूल्य किन स्थिर (Price Rigidity)** रहन्छ?',
    options: [
      {
        key: 'A',
        text: 'Because thousands of atomistic firms enter freely every afternoon',
        textNe: 'हजारौँ साना फर्मको स्वतन्त्र प्रवेश हुने भएकाले',
      },
      {
        key: 'B',
        text: 'Because marginal cost is always strictly zero in oligopolies',
        textNe: 'अल्पाधिकारमा सीमान्त लागत सधैँ शून्य हुने भएकाले',
      },
      {
        key: 'C',
        text: 'Rivals match price cuts (making the lower segment inelastic) but ignore price hikes (making the upper segment elastic), creating a **discontinuity (vertical gap) in the Marginal Revenue (MR) curve**',
        textNe: 'प्रतिस्पर्धीहरूले मूल्य घटाउँदा पछ्याउने तर बढाउँदा नपछ्याउने भएकाले सीमान्त आय (**MR**) वक्रको बिचमा ठाडो खाली भाग (Discontinuity) बन्दछ र लागत त्यसैभित्र रहँदा मूल्य परिवर्तन हुँदैन',
      },
      {
        key: 'D',
        text: 'Because total revenue equals fixed cost at every output level',
        textNe: 'कुल आय सधैँ स्थिर लागतबराबर हुने भएकाले',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Paul Sweezy’s kinked demand curve gives an elastic upper segment and inelastic lower segment, producing a discontinuous vertical gap in MR within which MC shifts leave equilibrium price and quantity unchanged.',
    explanationNe:
      'माथिल्लो भाग अधिक लोचदार र तल्लो भाग कम लोचदार हुँदा माग वक्र भाँचिन्छ र सीमान्त आय (MR) वक्रमा ठाडो अन्तराल बन्छ, जसमा MC वक्र सर्दा पनि सन्तुलन मूल्य र परिमाण स्थिर रहन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Microeconomic Theory — Market Structures',
    sourcePath: '/materials/psc-economics-planning.pdf',
  },
  {
    id: 'PSC-PLN-724',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Development Planning & Public Finance',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper III: Economics, Planning & Governance',
    subject: 'Economics & Planning',
    topicId: 'PLN-DEV',
    topic: 'Federal Fiscal Transfers & Nepal’s Long-Term Planning (Multi-Select)',
    subtopicId: 'PLN-DEV-32',
    subtopic: 'Fiscal Federalism Grants, VGF & Long-Term Vision 2100 BS',
    question:
      'Select **all accurate statements** regarding Nepal’s development planning and intergovernmental fiscal instruments (**choose all that apply**):',
    questionNe:
      'नेपालको विकास योजना र अन्तरसरकारी वित्त व्यवस्थापनसम्बन्धी देहायकामध्ये **सबै सही कथनहरू छान्नुहोस्** (**मिल्ने जति सबै छान्नुहोस्**):',
    options: [
      { key: 'A', text: 'Complementary (Matching) Grants co-finance infrastructure projects jointly funded by federal/provincial and lower-tier governments', textNe: 'समपूरक अनुदान (Matching Grant) पूर्वाधार विकास आयोजनामा सङ्घ/प्रदेश र स्थानीय तहको सहलगानीमा प्रदान गरिन्छ' },
      { key: 'B', text: 'Viability Gap Funding (VGF) provides public financial support to make socially desirable but financially marginal PPP infrastructure projects bankable', textNe: 'सम्भाव्यता न्यून परिपूर्ति कोष (VGF) आर्थिक रूपमा उपयोगी तर वित्तीय प्रतिफल कम भएका सार्वजनिक–निजी साझेदारी (PPP) आयोजनालाई व्यावहारिक बनाउन प्रयोग गरिन्छ' },
      { key: 'C', text: 'Nepal’s Long-Term Vision 2100 BS ("Prosperous Nepal, Happy Nepali") aims to elevate Nepal to high-income country status by 2100 BS', textNe: 'दीर्घकालीन सोच २१०० ले "समृद्ध नेपाल, सुखी नेपाली" को राष्ट्रिय आकाङ्क्षासहित वि.सं. २१०० सम्म नेपाललाई उच्च आय भएको मुलुकमा स्तरोन्नति गर्ने लक्ष्य राखेको छ' },
      { key: 'D', text: 'Zero-Based Budgeting (ZBB) automatically increases every ministry’s prior-year expenditure by a flat 25% without justification', textNe: 'शून्यमा आधारित बजेट (ZBB) ले औचित्य परीक्षणबिना नै अघिल्लो वर्षको खर्चमा स्वतः २५ प्रतिशत थप गर्दछ' },
    ],
    correct_options: ['A', 'B', 'C'],
    is_multi_select: true,
    explanation:
      'Matching grants co-finance infrastructure, VGF bridges PPP commercial viability gaps, and Vision 2100 BS targets high-income status by 2100 BS. By contrast, Zero-Based Budgeting (ZBB) requires justifying every expense from a zero base each cycle rather than incrementally inflating prior allocations.',
    explanationNe:
      'समपूरक अनुदान, VGF र दीर्घकालीन सोच २१०० सम्बन्धी कथनहरू सही छन्; तर शून्यमा आधारित बजेट (ZBB) ले अघिल्लो वर्षको खर्च नथपी शून्य आधारबाट हरेक कार्यक्रमको औचित्य पुष्टि गरी बजेट तर्जुमा गर्दछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'NPC Long-Term Vision 2100 & Intergovernmental Fiscal Management Act',
    sourcePath: '/materials/psc-economics-planning.pdf',
  },
  {
    id: 'PSC-PLN-725',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & IQ',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'IQ & Reasoning',
    topicId: 'IQ-NUM',
    topic: 'Number Series & Logical Patterns',
    subtopicId: 'IQ-NUM-31',
    subtopic: 'Cubic Progression with Constant Offset (n³ + 2)',
    question:
      'Find the missing term that completes the following numerical series: **3, 10, 29, 66, 127, ?**',
    questionNe:
      'दिइएको सङ्ख्यात्मक अनुक्रममा प्रश्नवाचक चिह्न (?) को स्थानमा कुन सङ्ख्या आउँछ? **३, १०, २९, ६६, १२७, ?**',
    options: [
      { key: 'A', text: '198', textNe: '१९८' },
      { key: 'B', text: '243', textNe: '२४३' },
      { key: 'C', text: '222', textNe: '२२२' },
      { key: 'D', text: '218', textNe: '२१८' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Each term follows the rule n³ + 2 for n = 1, 2, 3, 4, 5, 6: 1³+2=3, 2³+2=10, 3³+2=29, 4³+2=66, 5³+2=127, so the 6th term is 6³ + 2 = 216 + 2 = 218.',
    explanationNe:
      'प्रत्येक पद n³ + 2 नियमअनुसार छ: 1³+2=3, 2³+2=10, 3³+2=29, 4³+2=66, 5³+2=127; त्यसैले छैटौँ पद 6³ + 2 = 216 + 2 = 218 हुन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC General Mental Ability — Numerical Reasoning',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-726',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & IQ',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'IQ & Reasoning',
    topicId: 'IQ-QNT',
    topic: 'Arithmetic & Speed–Distance Problems',
    subtopicId: 'IQ-QNT-21',
    subtopic: 'Boats and Streams — Still-Water & Current Speeds',
    question:
      'A motorboat covers **42 km downstream in 3 hours** and takes **7 hours** to return the same **42 km upstream**. What are the speed of the boat in still water and the speed of the river current?',
    questionNe:
      'एउटा मोटरबोटले नदीको बहावसँगै **४२ कि.मि. दूरी ३ घण्टामा** पार गर्दछ र सोही **४२ कि.मि. दूरी बहावको विपरीत ७ घण्टामा** फर्कन्छ भने स्थिर पानीमा बोटको गति र नदीको बहाव गति कति–कति होला?',
    options: [
      { key: 'A', text: 'Boat: 10 km/h, Current: 4 km/h', textNe: 'बोट: १० कि.मि./घण्टा, बहाव: ४ कि.मि./घण्टा' },
      { key: 'B', text: 'Boat: 11 km/h, Current: 3 km/h', textNe: 'बोट: ११ कि.मि./घण्टा, बहाव: ३ कि.मि./घण्टा' },
      { key: 'C', text: 'Boat: 12 km/h, Current: 2 km/h', textNe: 'बोट: १२ कि.मि./घण्टा, बहाव: २ कि.मि./घण्टा' },
      { key: 'D', text: 'Boat: 9 km/h, Current: 5 km/h', textNe: 'बोट: ९ कि.मि./घण्टा, बहाव: ५ कि.मि./घण्टा' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Downstream speed = 42/3 = 14 km/h; Upstream speed = 42/7 = 6 km/h. Still-water speed = (14 + 6)/2 = 10 km/h; Current speed = (14 − 6)/2 = 4 km/h.',
    explanationNe:
      'बहाव दिशाको गति = ४२/३ = १४ कि.मि./घण्टा र विपरीत गति = ४२/७ = ६ कि.मि./घण्टा। स्थिर पानीमा बोटको गति = (१४+६)/२ = १० कि.मि./घण्टा तथा नदीको गति = (१४−६)/२ = ४ कि.मि./घण्टा हुन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC Quantitative Aptitude — Motion Problems',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-727',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & IQ',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'IQ & Reasoning',
    topicId: 'IQ-QNT',
    topic: 'Clocks, Calendars & Time Reasoning',
    subtopicId: 'IQ-QNT-22',
    subtopic: 'Angle Between Hour and Minute Hands at 4:20',
    question:
      'What is the **smaller angle** (in degrees) formed between the hour hand and the minute hand of a standard analog clock at **4:20**?',
    questionNe:
      'सामान्य घडीमा ठीक **४ बजेर २० मिनेट (4:20)** हुँदा घण्टा सुई र मिनेट सुईबिच बन्ने **सानो कोण** कति डिग्रीको हुन्छ?',
    options: [
      { key: 'A', text: '0°', textNe: '०°' },
      { key: 'B', text: '10°', textNe: '१०°' },
      { key: 'C', text: '15°', textNe: '१५°' },
      { key: 'D', text: '20°', textNe: '२०°' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Using θ = |30H − 5.5M| with H = 4 and M = 20: θ = |30(4) − 5.5(20)| = |120 − 110| = 10°.',
    explanationNe:
      'सूत्र θ = |30H − 5.5M| प्रयोग गर्दा H = 4 र M = 20 राख्दा θ = |120 − 110| = 10° प्राप्त हुन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC Quantitative Reasoning — Clocks',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-728',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & IQ',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'IQ & Reasoning',
    topicId: 'IQ-QNT',
    topic: 'Clocks, Calendars & Time Reasoning',
    subtopicId: 'IQ-QNT-23',
    subtopic: 'Modular Weekday Calculation Within a Month',
    question:
      'If the **3rd day** of a given month falls on **Tuesday**, which day of the week will fall on the **29th day** of that **same month**?',
    questionNe:
      'कुनै महिनाको **३ गते मङ्गलबार** पर्दछ भने सोही महिनाको **२९ गते** कुन बार पर्दछ?',
    options: [
      { key: 'A', text: 'Friday', textNe: 'शुक्रबार' },
      { key: 'B', text: 'Saturday', textNe: 'शनिबार' },
      { key: 'C', text: 'Sunday', textNe: 'आइतबार' },
      { key: 'D', text: 'Monday', textNe: 'सोमबार' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'From day 3 to day 29 is 26 days (26 = 3 × 7 + 5). Advancing 5 days past Tuesday gives Wed (1), Thu (2), Fri (3), Sat (4), Sunday (5) — matching day 24 = Tuesday plus 5 days = Sunday.',
    explanationNe:
      '३ गते मङ्गलबार भएकाले २४ गते (३ + २१) पनि मङ्गलबार हुन्छ। त्यहाँबाट ५ दिन अगाडि (२५ बुध, २६ बिही, २७ शुक्र, २८ शनि) गणना गर्दा २९ गते आइतबार पर्दछ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC Verbal & Calendar Reasoning',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-729',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & IQ',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'IQ & Reasoning',
    topicId: 'IQ-SET',
    topic: 'Set Theory, Venn Diagrams & Data Interpretation',
    subtopicId: 'IQ-SET-11',
    subtopic: 'Two-Set Inclusion–Exclusion With Non-Passers',
    question:
      'In a PSC mock examination taken by **120 candidates**, **75** passed Paper I, **65** passed Paper II, and **15** failed both papers. How many candidates passed **both** Paper I and Paper II?',
    questionNe:
      '**१२० जना** परीक्षार्थी सहभागी लोक सेवा नमुना परीक्षामा **७५ जना** प्रथम पत्रमा, **६५ जना** द्वितीय पत्रमा उत्तीर्ण भए र **१५ जना** दुवै पत्रमा अनुत्तीर्ण भए भने **दुवै पत्रमा उत्तीर्ण** हुने परीक्षार्थी कति जना थिए?',
    options: [
      { key: 'A', text: '20 candidates', textNe: '२० जना' },
      { key: 'B', text: '30 candidates', textNe: '३० जना' },
      { key: 'C', text: '45 candidates', textNe: '४५ जना' },
      { key: 'D', text: '35 candidates', textNe: '३५ जना' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Candidates passing at least one paper = 120 − 15 = 105. By inclusion–exclusion, Both = 75 + 65 − 105 = 140 − 105 = 35.',
    explanationNe:
      'कम्तीमा एउटा पत्र उत्तीर्ण गर्ने = १२० − १५ = १०५ जना। दुवै पत्र उत्तीर्ण = ७५ + ६५ − १०५ = ३५ जना हुन्छन्।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC Quantitative IQ — Venn Diagrams',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-730',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & IQ',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'IQ & Reasoning',
    topicId: 'IQ-DIR',
    topic: 'Direction Sense & Spatial Displacement',
    subtopicId: 'IQ-DIR-11',
    subtopic: 'Net Displacement & Bearing Using Pythagorean Theorem',
    question:
      'Sita walks **12 m North** from her office gate, turns **East and walks 9 m**, then turns **South and walks 4 m**, and finally turns **West and walks 3 m**. What is her straight-line distance and direction from the starting point?',
    questionNe:
      'सीता आफ्नो कार्यालयको गेटबाट **१२ मि. उत्तर** हिँडी **पूर्वतर्फ ९ मि.** जान्छिन्, त्यसपछि **दक्षिणतर्फ ४ मि.** र अन्त्यमा **पश्चिमतर्फ ३ मि.** हिँड्छिन् भने सुरु बिन्दुबाट उनी कुन दिशामा र कति सोझो दूरीमा छिन्?',
    options: [
      { key: 'A', text: '10 m North-East', textNe: '१० मि. उत्तर–पूर्व' },
      { key: 'B', text: '14 m North-West', textNe: '१४ मि. उत्तर–पश्चिम' },
      { key: 'C', text: '8 m South-East', textNe: '८ मि. दक्षिण–पूर्व' },
      { key: 'D', text: '12 m Due North', textNe: '१२ मि. ठीक उत्तर' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Net Northward displacement = 12 − 4 = 8 m North; Net Eastward displacement = 9 − 3 = 6 m East. Straight-line distance = √(6² + 8²) = √100 = 10 m North-East.',
    explanationNe:
      'कुल उत्तर विस्थापन = १२ − ४ = ८ मि. उत्तर र कुल पूर्व विस्थापन = ९ − ३ = ६ मि. पूर्व। तसर्थ सिधा दूरी = √(६² + ८²) = १० मि. उत्तर–पूर्व दिशामा हुन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC Spatial & Direction Reasoning',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-731',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & IQ',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'IQ & Reasoning',
    topicId: 'IQ-QNT',
    topic: 'Ratios, Mixtures & Alligation',
    subtopicId: 'IQ-QNT-24',
    subtopic: 'Adjusting Milk–Water Ratio by Adding Water',
    question:
      'A **60-litre** mixture of milk and water contains milk and water in the ratio **7 : 5**. How many litres of pure **water** must be added so that the new ratio of milk to water becomes **7 : 8**?',
    questionNe:
      'दूध र पानीको **६० लिटर** मिश्रणमा दूध र पानीको अनुपात **७ : ५** छ। सो मिश्रणमा दूध र पानीको नयाँ अनुपात **७ : ८** बनाउन कति लिटर **पानी** थप्नुपर्दछ?',
    options: [
      { key: 'A', text: '10 litres', textNe: '१० लिटर' },
      { key: 'B', text: '15 litres', textNe: '१५ लिटर' },
      { key: 'C', text: '18 litres', textNe: '१८ लिटर' },
      { key: 'D', text: '12 litres', textNe: '१२ लिटर' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Initially: 12 parts = 60 L ⇒ 1 part = 5 L, so Milk = 35 L and Water = 25 L. Since Milk remains 35 L (= 7 parts in the 7:8 ratio), Water must become 8 × 5 = 40 L; hence 40 − 25 = 15 litres of water must be added.',
    explanationNe:
      'सुरुमा १२ भाग = ६० लि. अर्थात् १ भाग = ५ लि. भएकाले दूध ३५ लि. र पानी २५ लि. छ। नयाँ ७:८ अनुपातमा दूध ३५ लि. नै रहँदा पानी ८ × ५ = ४० लि. हुनुपर्दछ, जसका लागि ४० − २५ = १५ लिटर पानी थप्नुपर्दछ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC Quantitative IQ — Ratios & Mixtures',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-732',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & IQ',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'IQ & Reasoning',
    topicId: 'IQ-VRB',
    topic: 'Syllogisms & Deductive Logic',
    subtopicId: 'IQ-VRB-11',
    subtopic: 'Three-Statement Categorical Syllogism',
    question:
      'Statements: (1) All files are folders. (2) No folder is a virus. (3) Some attachments are files.\nConclusions: **I.** Some attachments are not viruses. **II.** No file is a virus. **III.** All folders are attachments.\nWhich conclusions logically follow?',
    questionNe:
      'कथन: (१) सबै फाइलहरू फोल्डर हुन्। (२) कुनै पनि फोल्डर भाइरस होइन। (३) केही एट्याचमेन्टहरू फाइल हुन्।\nनिष्कर्ष: **I.** केही एट्याचमेन्टहरू भाइरस होइनन्। **II.** कुनै पनि फाइल भाइरस होइन। **III.** सबै फोल्डरहरू एट्याचमेन्ट हुन्।\nकुन निष्कर्ष तार्किक रूपमा सही छन्?',
    options: [
      { key: 'A', text: 'Only Conclusion I follows', textNe: 'निष्कर्ष I मात्र सही छ' },
      { key: 'B', text: 'Only Conclusions II and III follow', textNe: 'निष्कर्ष II र III मात्र सही छन्' },
      { key: 'C', text: 'Only Conclusions I and II follow', textNe: 'निष्कर्ष I र II मात्र सही छन्' },
      { key: 'D', text: 'All three conclusions I, II, and III follow', textNe: 'निष्कर्ष I, II र III तीनवटै सही छन्' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Because Files ⊂ Folders and Folders ∩ Viruses = ∅, no file can be a virus (II follows). Since some attachments are files, those attachments cannot be viruses (I follows). However, only some folders are attachments, so III ("All folders are attachments") does not follow.',
    explanationNe:
      'सबै फाइल फोल्डरभित्र पर्ने र कुनै फोल्डर भाइरस नहुने हुँदा कुनै पनि फाइल भाइरस हुँदैन (II सही)। केही एट्याचमेन्ट फाइल भएकाले ती भाइरस होइनन् (I सही)। तर सबै फोल्डर एट्याचमेन्ट हुन् भन्न मिल्दैन (III गलत)।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC Verbal Logic & Syllogisms',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
];
