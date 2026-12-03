import type { QuizQuestion } from '../../types/assessment';

export const EXTRA_BATCH22_LAWS_QUESTIONS: QuizQuestion[] = [
  {
    id: 'PSC-LAW-599',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Procurement & Governance',
    post: 'Section Officer / Procurement Officer target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-PRO',
    topic: 'Public Procurement Governance — Public Procurement Act, 2063 BS',
    subtopicId: 'LAW-PRO-03',
    subtopic: 'Procurement Methods, Bid Security/Performance Bond & Independent Review Committee (PPMO)',
    question:
      'Under the **Public Procurement Act, 2063 BS (सार्वजनिक खरिद ऐन, २०६३)** and its Regulations (monitored by **PPMO**), what is the standard statutory bid-security and review-petition hierarchy for open competitive tenders?',
    questionNe:
      '**सार्वजनिक खरिद ऐन, २०६३** तथा नियमावलीबमोजिम खुला बोलपत्र खरिद प्रक्रियामा बोलपत्र जमानत, कार्यसम्पादन जमानत र पुनरावलोकन समितिको कानुनी ढाँचा कस्तो हुन्छ?',
    options: [
      {
        key: 'A',
        text: 'Sealed quotations apply to unlimited billion-rupee dams without public notice',
        textNe: 'सार्वजनिक सूचना बिना अर्बौँ रुपैयाँका बाँध शिलबन्दी दरभाउपत्रबाट खरिद गर्न पाइने',
      },
      {
        key: 'B',
        text: 'Dissatisfied bidders may appeal exclusively to the local Ward Office after 1 year',
        textNe: 'असन्तुष्ट बोलपत्रदाताले १ वर्षपछि स्थानीय वडा कार्यालयमा मात्र पुनरावेदन दिन पाउने',
      },
      {
        key: 'C',
        text: 'Open competitive bidding is the default rule; bidders furnish 2%–3% Bid Security (minimum 30 days beyond bid validity), the selected contractor furnishes a 5%+ Performance Security (higher if abnormally low bid under threshold), and grievances go first to the Chief of Public Entity within 7 days and thereafter to the independent Public Procurement Review Committee within 7 days',
        textNe: 'खुला बोलपत्र मूल विधि हो; बोलपत्रदाताले २%–३% बोलपत्र जमानत (मान्य अवधिभन्दा कम्तीमा ३० दिन बढी), छनोट भएको आपूर्तिकर्ताले ५% वा सोभन्दा बढी कार्यसम्पादन जमानत राख्नुपर्ने, र उजुरी पहिले सार्वजनिक निकाय प्रमुखसमक्ष ७ दिनभित्र र त्यसपछि ७ दिनभित्र स्वतन्त्र सार्वजनिक खरिद पुनरावलोकन समितिमा दिन सकिने',
      },
      {
        key: 'D',
        text: 'Consultancy services must always select solely the cheapest fee irrespective of technical quality',
        textNe: 'परामर्श सेवामा प्राविधिक गुणस्तर नहेरी सधैँ सस्तो मूल्य मात्र छान्नुपर्ने',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Sections 11, 27, 47, and 49–50 of the Public Procurement Act, 2063 (and Rules) enforce competitive transparency: 2%–3% bid bond (valid +30 days past bid validity), ≥5% performance bond, QCBS for technical consultancy, and a two-tier administrative remedy (Public Entity Head → independent Public Procurement Review Committee).',
    explanationNe:
      'सार्वजनिक खरिद ऐन, २०६३ ले खुला प्रतिस्पर्धालाई मूल आधार मानी २%–३% बोलपत्र जमानत, कम्तीमा ५% कार्यसम्पादन जमानत र दुई तहको पुनरावलोकन (कार्यालय प्रमुख र स्वतन्त्र पुनरावलोकन समिति) को व्यवस्था गरेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Public Procurement Act, 2063 BS & Rules, 2064 (PPMO)',
    sourcePath: '/materials/public-procurement-act-2063.pdf',
  },
  {
    id: 'PSC-LAW-600',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-GOV',
    topic: 'Administrative Accountability — Good Governance Act, 2064 BS',
    subtopicId: 'LAW-GOV-01',
    subtopic: 'Citizen Charter, Public Hearing, Nodal Officer, Spokesperson & Conflict of Interest Recusal',
    question:
      'Which core accountability instruments are legally mandated across every government office by Nepal’s **Good Governance (Management and Operation) Act, 2064 BS (सुशासन ऐन, २०६४)**?',
    questionNe:
      '**सुशासन (व्यवस्थापन तथा सञ्चालन) ऐन, २०६४** ले प्रत्येक सरकारी कार्यालयमा पारदर्शिता र उत्तरदायित्वका लागि कुन कानुनी संयन्त्रहरू अनिवार्य गरेको छ?',
    options: [
      {
        key: 'A',
        text: 'Confidential service fees negotiated orally by clerks without fixed timelines',
        textNe: 'समयसीमा बिना नै कर्मचारीले मौखिक रूपमा सेवा शुल्क तय गर्ने',
      },
      {
        key: 'B',
        text: 'Allowing deciding officers to adjudicate tenders submitted by their own spouses or siblings',
        textNe: 'निर्णयकर्ता अधिकारीले आफ्नै एकाघरका परिवार वा नातेदारको बोलपत्रमा स्वयं निर्णय गर्न पाउने',
      },
      {
        key: 'C',
        text: 'Exclusively annual secret briefings without public disclosure of service requirements',
        textNe: 'सेवा प्रक्रिया सार्वजनिक नगरी केवल गोप्य वार्षिक ब्रिफिङ मात्र गर्ने',
      },
      {
        key: 'D',
        text: 'Visible Citizen Charter (नागरिक बडापत्र) displaying required documents/fees/timeframes & responsible officer, designation of a Spokesperson & Monitoring/Evaluation Nodal Officer, mandatory Public Hearings (सार्वजनिक सुनुवाइ), Social Audits, and strict Conflict-of-Interest recusal (Sec. 18)',
        textNe: 'लाग्ने दस्तुर, कागजात, समय र जिम्मेवार अधिकारी खुलाइएको नागरिक बडापत्र, प्रवक्ता र अनुगमन/मूल्याङ्कन अधिकारी तोक्ने, नियमित सार्वजनिक सुनुवाइ र सामाजिक परीक्षण गर्ने, तथा दफा १८ बमोजिम स्वार्थको द्वन्द्व (Conflict of Interest) भएमा निर्णयबाट अलग हुनुपर्ने व्यवस्था',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Enacted in Magh 2064 BS, the Good Governance Act operationalizes transparent, citizen-centric administration through Citizen Charters (Sec. 25), Conflict-of-Interest disqualification (Sec. 18), Spokespersons (Sec. 31), Public Hearings (Sec. 30), and Grievance Management (Sec. 32).',
    explanationNe:
      'सुशासन ऐन, २०६४ ले नागरिक बडापत्र, प्रवक्ता, सार्वजनिक सुनुवाइ, गुनासो सुनुवाइ तथा दफा १८ बमोजिम स्वार्थको द्वन्द्व हुने विषयमा अधिकारी स्वयं निर्णय प्रक्रियाबाट अलग रहनुपर्ने व्यवस्था अनिवार्य गरेको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Good Governance (Management and Operation) Act, 2064 BS',
    sourcePath: '/materials/good-governance-act-2064.pdf',
  },
  {
    id: 'PSC-LAW-601',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-RTI',
    topic: 'Transparency Law — Right to Information Act, 2064 BS',
    subtopicId: 'LAW-RTI-01',
    subtopic: '15-Day / 24-Hour Disclosure Deadlines, Information Officer & 5 Statutory Exceptions',
    question:
      'Under the **Right to Information Act, 2064 BS (सूचनाको हकसम्बन्धी ऐन, २०६४)** (implementing Constitutional Article 27), what deadlines govern an Information Officer’s response to a citizen’s request, and when may disclosure be denied under **Section 3(3)**?',
    questionNe:
      '**सूचनाको हकसम्बन्धी ऐन, २०६४** बमोजिम सूचना अधिकारीले नागरिकको निवेदनमा कति समयभित्र सूचना उपलब्ध गराउनुपर्छ र ऐनको **दफा ३(३)** अनुसार कुन अवस्थामा सूचना प्रवाह गर्न नपर्ने व्यवस्था छ?',
    options: [
      {
        key: 'A',
        text: '60 days standard reply; information may be refused whenever it embarrasses a ruling minister',
        textNe: 'सामान्य ६० दिन; मन्त्रीको आलोचना हुने जस्तोसुकै सूचना रोक्न सकिने',
      },
      {
        key: 'B',
        text: 'Immediately if available or within 15 days of application (and within 24 hours if the information concerns the protection of a person’s life or liberty); disclosure is barred ONLY under five narrow exemptions in Sec. 3(3) (sovereignty/national security, criminal investigation integrity, IPR/commercial secrets, ethnic/communal harmony, and individual privacy/life safety)',
        textNe: 'उपलब्ध भएसम्म तत्काल र नत्र निवेदन प्राप्त भएको मितिले १५ दिनभित्र (व्यक्तिको जीउ ज्यानको सुरक्षासँग सम्बन्धित भए २४ घण्टाभित्र) दिनुपर्ने; तथा दफा ३(३) का ५ सीमाभित्र (सार्वभौमसत्ता/राष्ट्रिय सुरक्षा, अपराध अनुसन्धानमा असर, बौद्धिक सम्पत्ति/व्यापारिक गोपनीयता, सामाजिक सद्भाव र व्यक्तिगत गोपनीयता/सुरक्षा) मात्र रोक्न सकिने',
      },
      {
        key: 'C',
        text: 'Within 90 days exclusively in person; no National Information Commission exists for appeals',
        textNe: '९० दिनभित्र मात्र र राष्ट्रिय सूचना आयोगमा पुनरावेदन नलाग्ने',
      },
      {
        key: 'D',
        text: 'Foreign NGOs alone enjoy RTI access while Nepali citizens require court clearance first',
        textNe: 'केवल विदेशी संस्थालाई मात्र अधिकार रहने, नेपाली नागरिकले अदालतको अनुमति लिनुपर्ने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Section 7 mandates immediate release or delivery within 15 days (24 hours for life/security urgency), subject to proactive classification/publication (Sec. 5) and first appeal to Office Chief (7 days) followed by second appeal to the independent National Information Commission (35 days).',
    explanationNe:
      'सूचनाको हकसम्बन्धी ऐन, २०६४ को दफा ७ अनुसार सामान्यतया १५ दिनभित्र र जीउ ज्यानसम्बन्धी भए २४ घण्टाभित्र सूचना दिनुपर्छ; दफा ३(३) का पाँच विशेष क्षेत्रबाहेकका सार्वजनिक सूचना रोक्न पाइँदैन।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Right to Information Act, 2064 BS',
    sourcePath: '/materials/rti-act-2064.pdf',
  },
  {
    id: 'PSC-LAW-602',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Anti-Corruption',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-CORR',
    topic: 'Anti-Graft Legislation — Prevention of Corruption Act, 2059 BS',
    subtopicId: 'LAW-CORR-01',
    subtopic: 'Disproportionate Assets (Sec. 20), 60-Day Asset Declaration (Sec. 50) & Special Court Trial',
    question:
      'Under Nepal’s **Prevention of Corruption Act, 2059 BS (भ्रष्टाचार निवारण ऐन, २०५९)**, within how many days of assuming office (and annually thereafter) must public officials submit **Asset Statements (सम्पत्ति विवरण)**, and what reverses the evidentiary burden under **Section 20 (Disproportionate Assets / अकुत सम्पत्ति)**?',
    questionNe:
      '**भ्रष्टाचार निवारण ऐन, २०५९** बमोजिम सार्वजनिक पद धारण गरेको व्यक्तिले कति दिनभित्र र त्यसपछि वार्षिक रूपमा **सम्पत्ति विवरण** बुझाउनुपर्छ, र ऐनको **दफा २०** (गैरकानुनी सम्पत्ति आर्जन) मा प्रमाणको भार कसरी लागू हुन्छ?',
    options: [
      {
        key: 'A',
        text: 'Once every 5 years; CIAA must prove exact bank withdrawal receipts for every rupee spent',
        textNe: 'प्रत्येक ५ वर्षमा एकपटक र सबै खर्चको रसिद अख्तियारले नै प्रमाणित गर्नुपर्ने',
      },
      {
        key: 'B',
        text: 'Within 180 days; asset statements apply solely to private contractors, not civil servants',
        textNe: '१८० दिनभित्र र यो व्यवस्था निजी ठेकेदारलाई मात्र लागू हुने',
      },
      {
        key: 'C',
        text: 'Within 60 days of assumption of office AND within 60 days after end of each fiscal year (Section 50); under Section 20, if a public servant’s assets or lifestyle appear disproportionate to known legitimate sources of income, the burden of proving lawful source shifts onto the accused (failure triggers confiscation, matching fine, and imprisonment up to 2 years before the Special Court)',
        textNe: 'दफा ५० बमोजिम पद धारण गरेको र प्रत्येक आर्थिक वर्ष समाप्त भएको मितिले ६० दिनभित्र सम्पत्ति विवरण पेस गर्नुपर्ने; र दफा २० बमोजिम वैध आयस्रोतको तुलनामा अमिल्दो र अस्वाभाविक सम्पत्ति वा जीवनस्तर देखिएमा सोको वैध स्रोत प्रमाणित गर्ने भार आरोपित स्वयंमा रहने (प्रमाणित नभए विशेष अदालतबाट सम्पत्ति जफत, बिगोबमोजिम जरिवाना र २ वर्षसम्म कैद हुने)',
      },
      {
        key: 'D',
        text: 'Within 7 days; District Assemblies adjudicate all corruption charges directly',
        textNe: '७ दिनभित्र र सबै भ्रष्टाचार मुद्दा जिल्ला सभाले फैसला गर्ने',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Section 50 enforces the 60-day initial and annual fiscal-year-end asset declaration rule (failure draws a NPR 5,000 fine and investigation trigger). Section 20 creates the statutory presumption of illicit enrichment unless the public servant demonstrates legitimate income sources.',
    explanationNe:
      'भ्रष्टाचार निवारण ऐन, २०५९ को दफा ५० अनुसार ६० दिनभित्र सम्पत्ति विवरण बुझाउनुपर्छ भने दफा २० अनुसार अमिल्दो अकुत सम्पत्ति देखिएको अवस्थामा वैध स्रोत पुष्टि गर्ने प्रमाणको भार आरोपित सार्वजनिक पदाधिकारीमा सर्दछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Prevention of Corruption Act, 2059 BS — Sections 20 & 50',
    sourcePath: '/materials/prevention-of-corruption-act-2059.pdf',
  },
  {
    id: 'PSC-LAW-603',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Constitutional Law',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-CONST',
    topic: 'Impeachment & Removal of Constitutional Officeholders — Art. 101 & Part 21–25',
    subtopicId: 'LAW-CONST-101',
    subtopic: 'Two-Thirds Impeachment Threshold, Constitutional Council Appointment & Age/Tenure Caps',
    question:
      'Under **Article 101(2)** and **Parts 21–25 of the Constitution of Nepal**, how are Chiefs/Members of Constitutional Bodies (CIAA, Auditor General, PSC, Election Commission, NHRC) removed for grave misconduct or incompetence?',
    questionNe:
      'नेपालको संविधानको **धारा १०१(२)** बमोजिम संवैधानिक निकायका प्रमुख वा पदाधिकारीहरू (अख्तियार, महालेखापरीक्षक, लोक सेवा, निर्वाचन आयोग, मानव अधिकार आयोग) लाई गम्भीर आचरण उल्लङ्घन वा कार्यक्षमता अभावमा कसरी पदमुक्त गर्न सकिन्छ?',
    options: [
      {
        key: 'A',
        text: 'By simple Cabinet resolution signed by the Prime Minister alone',
        textNe: 'प्रधानमन्त्रीको सिफारिसमा मन्त्रिपरिषद्को सामान्य निर्णयबाट मात्र',
      },
      {
        key: 'B',
        text: 'By an executive directive issued jointly by Provincial Chief Ministers',
        textNe: 'प्रदेश मुख्यमन्त्रीहरूको संयुक्त कार्यकारी आदेशबाट',
      },
      {
        key: 'C',
        text: 'Through an inquiry conducted solely by the National Assembly Chairperson with 51% vote',
        textNe: 'राष्ट्रियसभा अध्यक्षको एकल जाँचबुझ र ५१% मतबाट',
      },
      {
        key: 'D',
        text: 'An Impeachment Motion filed by at least one-fourth of the total current members of the House of Representatives, investigated by the 11-member Impeachment Recommendation Committee, and passed by at least a TWO-THIRDS majority of total current HoR members (causing immediate suspension upon registration/referral)',
        textNe: 'प्रतिनिधिसभाका तत्काल कायम रहेका सम्पूर्ण सदस्य सङ्ख्याको कम्तीमा एक–चौथाइ सदस्यले महाभियोग प्रस्ताव पेस गरी ११ सदस्यीय महाभियोग सिफारिस समितिले छानबिन गरेपश्चात् प्रतिनिधिसभाको तत्काल कायम रहेका सम्पूर्ण सदस्य सङ्ख्याको कम्तीमा दुई–तिहाइ बहुमतबाट पारित भई',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Article 101(2)–(6) sets the identical high constitutional bar for SC Judges, Judicial Council members, and Constitutional Commission heads/officials: initiation by ≥1/4 HoR members (which suspends the official pending outcome), 11-member Recommendation Committee investigation, and passage by ≥2/3 of total current HoR members.',
    explanationNe:
      'संविधानको धारा १०१ अनुसार संवैधानिक निकायका पदाधिकारीविरुद्ध कम्तीमा १/४ प्रतिनिधिसभा सदस्यले महाभियोग प्रस्ताव दर्ता गर्न सक्छन् (जसबाट कार्यसम्पादन रोक्का हुन्छ), ११ सदस्यीय सिफारिस समितिको छानबिन र प्रतिनिधिसभाको दुई–तिहाइ बहुमतबाट पारित भएमा पदमुक्त हुन्छन्।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Constitution of Nepal — Article 101',
    sourcePath: '/materials/constitution-art101.pdf',
  },
  {
    id: 'PSC-LAW-604',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Constitutional Law',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-CONST',
    topic: 'Constitutional Amendment (Art. 274) & Presidential Pardon (Art. 276)',
    subtopicId: 'LAW-CONST-274',
    subtopic: 'Unamendable Basic Clauses (Art. 274(1)), Provincial Consent Proviso & Two-Thirds Passage',
    question:
      'Which core constitutional constraints govern amending the Constitution under **Article 274** and granting pardons under **Article 276**?',
    questionNe:
      'नेपालको संविधानको **धारा २७४ (संविधान संशोधन)** र **धारा २७६ (माफी)** सम्बन्धी मुख्य संवैधानिक बन्देज तथा प्रक्रिया कुन हो?',
    options: [
      {
        key: 'A',
        text: 'Any constitutional provision—including Nepal’s sovereignty and territorial integrity—may be repealed by simple Cabinet ordinance',
        textNe: 'नेपालको सार्वभौमिकता र भौगोलिक अखण्डतासमेत सामान्य अध्यादेशबाट खारेज गर्न सकिने',
      },
      {
        key: 'B',
        text: 'Article 274(1) prohibits any amendment violating Nepal’s sovereignty, territorial integrity, independence, or people-vested sovereignty; amendments affecting provincial borders or Schedule 6 powers require majority consent from the majority of Provincial Assemblies; and final passage demands a TWO-THIRDS majority of total current members in BOTH Federal Houses (while Art. 276 allows Presidential pardon/remission strictly on Council of Ministers’ recommendation)',
        textNe: 'धारा २७४(१) ले सार्वभौमिकता, भौगोलिक अखण्डता, स्वाधीनता र जनतामा निहित सार्वभौमसत्ता प्रतिकूल संशोधन निषेध गरेको छ; प्रदेशको सिमाना वा अनुसूची–६ का अधिकार हेरफेरमा बहुसङ्ख्यक प्रदेशसभाको स्वीकृति चाहिन्छ; र सङ्घीय संसद्का दुवै सदनको कम्तीमा दुई–तिहाइ बहुमतबाट पारित हुनुपर्छ (र धारा २७६ मा मन्त्रिपरिषद्को सिफारिसमा राष्ट्रपतिबाट माफी/मुल्तवी हुने)',
      },
      {
        key: 'C',
        text: 'The President may grant judicial pardons unilaterally at personal discretion without Cabinet recommendation',
        textNe: 'राष्ट्रपतिले मन्त्रिपरिषद्को सिफारिसबिनै स्वविवेकले माफी दिन सक्ने',
      },
      {
        key: 'D',
        text: 'Constitutional amendments require only 50%+1 vote in a Joint Session chaired by the Prime Minister',
        textNe: 'सङ्घीय संसद्को संयुक्त बैठकको साधारण बहुमत (५०%+१) मात्रबाट संविधान संशोधन हुने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Article 274 protects Nepal’s eternal core clauses (sovereignty, territorial integrity, independence, popular sovereignty), integrates federal consent for Schedule-6/border shifts (30-day Provincial Assembly window), requires separate ≥2/3 votes in both HoR and National Assembly, and Art. 276 requires Cabinet recommendation (Art. 66(2)).',
    explanationNe:
      'धारा २७४ अनुसार अपरिवर्तनीय मूल आधारबाहेक अन्य विषय संशोधन गर्न दुवै सदनको दुई–तिहाइ बहुमत (र प्रदेश सीमा/अनुसूची–६ मा बहुमत प्रदेशसभाको सहमति) आवश्यक पर्दछ भने धारा २७६ अनुसार माफी मन्त्रिपरिषद्को सिफारिसमा मात्र राष्ट्रपतिले दिन सक्छन्।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Constitution of Nepal — Articles 274 & 276',
    sourcePath: '/materials/constitution-part31.pdf',
  },
  {
    id: 'PSC-LAW-605',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Foreign Policy & Treaties',
    post: 'Section Officer / Foreign Service target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-CONST',
    topic: 'Diplomatic Appointments & Treaty Ratification — Articles 279, 282 & 292',
    subtopicId: 'LAW-CONST-279',
    subtopic: 'Two-Thirds Treaty Categories (Peace, Defence, Borders, Natural Resources) & Parliamentary Hearing',
    question:
      'Under **Article 279** and **Articles 282/292** of the Constitution of Nepal, which treaties require ratification by a **two-thirds majority of a Joint Session** of Federal Parliament, and what confirmation applies to Nepali Ambassadors?',
    questionNe:
      'नेपालको संविधानको **धारा २७९, २८२ र २९२** बमोजिम कुन विषयका सन्धि/सम्झौताहरू सङ्घीय संसद्का दुवै सदनको **दुई–तिहाइ बहुमत** बाट अनुमोदन हुनुपर्छ र राजदूत नियुक्तिको प्रक्रिया के छ?',
    options: [
      {
        key: 'A',
        text: 'Every routine MoU requires a two-thirds vote, whereas border treaties need only ministerial sign-off',
        textNe: 'सामान्य समझदारीपत्रमा दुई–तिहाइ चाहिने तर सीमा सन्धि मन्त्रीको हस्ताक्षरमात्रले पुग्ने',
      },
      {
        key: 'B',
        text: 'Ambassadors are appointed solely by the Ministry of Foreign Affairs without Presidential warrant or Parliamentary Hearing',
        textNe: 'राजदूत नियुक्तिमा राष्ट्रपति र संसदीय सुनुवाइ दुवै नचाहिने',
      },
      {
        key: 'C',
        text: 'Treaties concerning (a) Peace and Friendship, (b) Defence and Strategic Alliance, (c) Boundaries of the State of Nepal, and (d) Natural Resources and distribution of their uses generally require a TWO-THIRDS majority of total members of both Houses in Joint Sitting (unless simple HoR majority suffices for non-pervasive/ordinary bilateral impacts under Art. 279(2) proviso); Ambassadors are appointed by the President on Council of Ministers’ recommendation after mandatory Parliamentary Hearing (Art. 292)',
        textNe: 'शान्ति तथा मैत्री, सुरक्षा तथा सामरिक सम्बन्ध, नेपाल राज्यको सिमाना, र प्राकृतिक स्रोत तथा त्यसको उपयोगको बाँडफाँटसम्बन्धी सन्धि अनुमोदन गर्न दुवै सदनको दुई–तिहाइ बहुमत आवश्यक पर्दछ (राष्ट्रमा व्यापक/गम्भीर असर नपर्ने साधारण प्रकृतिकामा धारा २७९(२) प्रतिबन्धात्मक वाक्यांशबाहेक); र राजदूत मन्त्रिपरिषद्को सिफारिसमा संसदीय सुनुवाइ (धारा २९२) पछि राष्ट्रपतिबाट नियुक्त हुन्छन्',
      },
      {
        key: 'D',
        text: 'Provincial Governors unilaterally ratify bilateral boundary treaties with neighboring countries',
        textNe: 'प्रदेश प्रमुखहरूले छिमेकी देशसँग सिमाना सन्धि अनुमोदन गर्न पाउँछन्',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Article 279 classifies four critical treaty subjects requiring 2/3 joint parliamentary ratification (with the Art. 279(2) proviso allowing simple HoR majority for Peace/Friendship or Natural Resources agreements that do NOT have widespread, grave, or long-term national impact). Art. 282 & 292 mandate inclusive Cabinet recommendation + 15-member Parliamentary Hearing Committee review before Presidential appointment of Ambassadors.',
    explanationNe:
      'धारा २७९ अनुसार शान्ति/मैत्री, सुरक्षा/सामरिक, सिमाना र प्राकृतिक स्रोतसम्बन्धी सन्धि दुवै सदनको दुई–तिहाइबाट अनुमोदन हुनुपर्छ (अति गम्भीर/दीर्घकालीन असर नपर्नेमा प्रतिनिधिसभाको साधारण बहुमतको अपवादबाहेक)। धारा २८२/२९२ अनुसार राजदूत नियुक्तिमा संसदीय सुनुवाइ अनिवार्य छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Constitution of Nepal — Articles 279, 282 & 292',
    sourcePath: '/materials/constitution-treaties.pdf',
  },
  {
    id: 'PSC-LAW-606',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Fiscal Federalism',
    post: 'Section Officer / Accounts & Revenue target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-FED',
    topic: 'Fiscal Federalism — Intergovernmental Fiscal Management Act, 2074 BS',
    subtopicId: 'LAW-FED-04',
    subtopic: 'Revenue Sharing (70:15:15 VAT/Excise, 50:25:25 Royalties) & Four Federal Grant Types',
    question:
      'Under Nepal’s **Intergovernmental Fiscal Management Act, 2074 BS (अन्तर–सरकारी वित्त व्यवस्थापन ऐन, २०७४)**, how are **VAT + Domestic Excise** and **Natural Resource Royalties** shared across the three tiers of government, and what four federal grants are recognized?',
    questionNe:
      '**अन्तर–सरकारी वित्त व्यवस्थापन ऐन, २०७४** बमोजिम तीन तहका सरकारबीच **मु.अ.कर (VAT) र आन्तरिक अन्तःशुल्क**, **प्राकृतिक स्रोत रोयल्टी** को बाँडफाँट अनुपात र चार प्रकारका सङ्घीय अनुदानहरू कुन हुन्?',
    options: [
      {
        key: 'A',
        text: 'VAT & Excise: 50% Federal, 30% Province, 20% Local; Royalties: 100% Federal only',
        textNe: 'VAT र अन्तःशुल्क ५०:३०:२०; रोयल्टी शतप्रतिशत सङ्घमा मात्र',
      },
      {
        key: 'B',
        text: 'VAT & Excise: 33.3% equally; Grants: Emergency, Diplomatic, Corporate, and Bonus',
        textNe: 'VAT र अन्तःशुल्क तीनै तहमा बराबर ३३.३% बाँडिने',
      },
      {
        key: 'C',
        text: 'Local governments receive 70% of national customs duty directly at entry borders',
        textNe: 'सीमा नाकाको ७०% भन्सार राजस्व सिधै स्थानीय तहले राख्ने',
      },
      {
        key: 'D',
        text: 'VAT & Domestic Excise: 70% Federal, 15% Provincial, 15% Local; Natural Resource Royalties (mountaineering, electricity, forest, mines, water): 50% Federal, 25% Affected Province, 25% Affected Local Level; Four Grants: Fiscal Equalization, Conditional, Complementary (Matching/समपूरक), and Special (विशेष) Grants',
        textNe: 'VAT र आन्तरिक अन्तःशुल्क: ७०% सङ्घ, १५% प्रदेश, १५% स्थानीय; प्राकृतिक स्रोत रोयल्टी: ५०% सङ्घ, २५% सम्बन्धित प्रदेश, २५% सम्बन्धित स्थानीय तह; र चार अनुदान: वित्तीय समानीकरण, सशर्त, समपूरक र विशेष अनुदान',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'This exact fiscal federalism matrix is a top PSC favorite: 70:15:15 applies to divisible VAT and internal excise duties; 50:25:25 applies to natural resource royalties; and Articles 60 & 251 plus Sections 8–11 define Fiscal Equalization, Conditional, Complementary (Matching), and Special Grants.',
    explanationNe:
      'अन्तर–सरकारी वित्त व्यवस्थापन ऐन, २०७४ अनुसार VAT र आन्तरिक अन्तःशुल्क ७०:१५:१५ अनुपातमा र प्राकृतिक स्रोत रोयल्टी ५०:२५:२५ अनुपातमा बाँडिन्छन्; तथा वित्तीय समानीकरण, सशर्त, समपूरक र विशेष गरी चार प्रकारका अनुदान प्रदान गरिन्छन्।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Intergovernmental Fiscal Management Act, 2074 BS',
    sourcePath: '/materials/fiscal-federalism-act-2074.pdf',
  },
  {
    id: 'PSC-LAW-607',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Fiscal Federalism',
    post: 'Section Officer / Economist & Planning target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-FED',
    topic: 'Constitutional Fiscal Arbiter — National Natural Resources and Fiscal Commission (NNRFC)',
    subtopicId: 'LAW-FED-05',
    subtopic: 'Articles 250–251 — Formula-Driven Equalization Grants & Borrowing Ceilings',
    question:
      'Established under **Articles 250–251 of the Constitution** and the **NNRFC Act, 2074 BS**, which core functions belong exclusively to the **National Natural Resources and Fiscal Commission (राष्ट्रिय प्राकृतिक स्रोत तथा वित्त आयोग)**?',
    questionNe:
      'संविधानको **धारा २५०–२५१** र **राष्ट्रिय प्राकृतिक स्रोत तथा वित्त आयोग ऐन, २०७४** बमोजिम आयोगको मुख्य संवैधानिक कार्यक्षेत्र कुन हो?',
    options: [
      {
        key: 'A',
        text: 'Collecting direct income tax from private factories and prosecuting tax evasion cases',
        textNe: 'निजी कारखानाबाट प्रत्यक्ष आयकर उठाउने र कर छली मुद्दा चलाउने',
      },
      {
        key: 'B',
        text: 'Determining transparent formulas and parameters for sharing revenue from the Federal Consolidated Fund and allocating Fiscal Equalization Grants across provinces/local levels, recommending internal borrowing limits across all three tiers, setting investment/royalty-sharing criteria for natural resources, and advising on intergovernmental resource disputes',
        textNe: 'सङ्घीय सञ्चित कोषबाट प्रदेश र स्थानीय तहमा राजस्व बाँडफाँट र वित्तीय समानीकरण अनुदान वितरणको सूत्र/आधार निर्धारण गर्ने, तीनै तहको आन्तरिक ऋणको सीमा सिफारिस गर्ने, प्राकृतिक स्रोतको प्रतिफल बाँडफाँट र विवाद निरूपणमा सुझाव दिने',
      },
      {
        key: 'C',
        text: 'Issuing Nepal Rastra Bank currency notes and fixing daily commercial bank repo rates',
        textNe: 'नोट निष्कासन गर्ने र वाणिज्य बैंकको दैनिक रिपो ब्याजदर तोक्ने',
      },
      {
        key: 'D',
        text: 'Conducting civil service competitive recruitment examinations across provinces',
        textNe: 'प्रदेशस्तरमा निजामती सेवाको प्रतिस्पर्धात्मक परीक्षा सञ्चालन गर्ने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Article 251 empowers NNRFC (chaired + up to 4 members, 6-year term) to act as Nepal’s neutral fiscal federalism referee: crafting need/revenue-capacity indicators for revenue/equalization transfers, setting subnational internal debt caps, and assessing environmental/community benefits in natural resource exploitation.',
    explanationNe:
      'संविधानको धारा २५१ अनुसार राष्ट्रिय प्राकृतिक स्रोत तथा वित्त आयोगले खर्च आवश्यकता र राजस्व क्षमताका आधारमा तीन तहबीच राजस्व बाँडफाँट/वित्तीय समानीकरण अनुदान सूत्र बनाउने, आन्तरिक ऋण सीमा तोक्ने र प्राकृतिक स्रोतसम्बन्धी रोयल्टी/विवादमा सिफारिस गर्ने गर्दछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Constitution Art. 250–251 & NNRFC Act, 2074 BS',
    sourcePath: '/materials/nnrfc-act-2074.pdf',
  },
  {
    id: 'PSC-LAW-608',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Local Governance',
    post: 'Section Officer / Local Service Officer target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-LOC',
    topic: 'Local Dispute Resolution — Judicial Committee (न्यायिक समिति)',
    subtopicId: 'LAW-LOC-04',
    subtopic: 'Constitution Art. 217 & Local Govt Operation Act, 2074 Sec. 47 (Decision vs Mediation)',
    question:
      'Under **Article 217 of the Constitution** and **Sections 46–53 of the Local Government Operation Act, 2074 BS (स्थानीय सरकार सञ्चालन ऐन, २०७४)**, how is every Rural Municipality / Municipality’s **Judicial Committee (न्यायिक समिति)** composed and how do its powers under **Sec. 47(1)** and **Sec. 47(2)** differ?',
    questionNe:
      'संविधानको **धारा २१७** र **स्थानीय सरकार सञ्चालन ऐन, २०७४ (दफा ४६–५३)** बमोजिम स्थानीय तहको **न्यायिक समिति** को संरचना कस्तो हुन्छ र **दफा ४७(१)** तथा **दफा ४७(२)** को अधिकारक्षेत्रमा के भिन्नता छ?',
    options: [
      {
        key: 'A',
        text: 'Chaired by the Chief Administrative Officer; imposes 10-year criminal imprisonment for felony offences',
        textNe: 'प्रमुख प्रशासकीय अधिकृतको संयोजकत्वमा रहने र १० वर्षसम्म फौजदारी कैद सजाय तोक्ने',
      },
      {
        key: 'B',
        text: 'Chaired by the Mayor/Chairperson; exercises unlimited constitutional writ jurisdiction above District Courts',
        textNe: 'नगर/गाउँपालिका प्रमुखको संयोजकत्वमा रहने र जिल्ला अदालतभन्दा माथि रिट जारी गर्ने',
      },
      {
        key: 'C',
        text: 'A 3-member committee coordinated by the Deputy Mayor (or Rural Municipality Vice-Chair) with 2 Assembly-elected members; under Section 47(1) the Committee exercises binding quasi-judicial DECISION power (e.g., boundary/irrigation disputes, senior citizen maintenance, wage arrears, up to 1-year civil/minor matters) appealable to the District Court within 35 days, whereas under Section 47(2) (e.g., land encroachment, spousal cruelty/divorce-related, ≤1 yr jail assault) it resolves disputes SOLELY through voluntary Mediation (मेलमिलाप)',
        textNe: 'उपाध्यक्ष/उपप्रमुखको संयोजकत्वमा सभाबाट निर्वाचित २ सदस्यसहित ३ सदस्यीय समिति; दफा ४७(१) का विषय (आलीधुर/साँधसिमाना, कुलो/पानी, ज्येष्ठ नागरिक पालनपोषण, ज्याला आदि) मा निर्णय/निरूपण गर्ने (जिल्ला अदालतमा ३५ दिनभित्र पुनरावेदन लाग्ने) र दफा ४७(२) का विषयमा केवल मेलमिलापको माध्यमबाट मात्र विवाद निरूपण गर्ने अधिकार रहने',
      },
      {
        key: 'D',
        text: 'Members are appointed directly by the High Court Bar Association without local elected officials',
        textNe: 'निर्वाचित जनप्रतिनिधिबिना नै उच्च अदालत बारले सदस्य नियुक्त गर्ने',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Article 217 establishes a 3-member Judicial Committee led by the Vice-Chair / Deputy Mayor. Section 47(1) lists 13 categories where the committee decides disputes directly (appealable within 35 days to District Court under Sec. 51), whereas Section 47(2) lists 11 categories handled strictly via registered Community Mediators (*मेलमिलापकर्ता*).',
    explanationNe:
      'धारा २१७ र स्थानीय सरकार सञ्चालन ऐन, २०७४ को दफा ४७ अनुसार उपाध्यक्ष/उपप्रमुख संयोजक र २ सभा सदस्य रहने ३ सदस्यीय न्यायिक समितिले दफा ४७(१) का १३ विषयमा निर्णय (जिल्ला अदालतमा ३५ दिने पुनरावेदनसहित) र दफा ४७(२) का ११ विषयमा मेलमिलापबाट मात्र विवाद समाधान गर्दछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Constitution Art. 217 & Local Government Operation Act, 2074 BS',
    sourcePath: '/materials/lgoa-2074.pdf',
  },
  {
    id: 'PSC-LAW-609',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Civil Service Law',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-CIVS',
    topic: 'Civil Service Act, 2049 BS — Inclusion Quota, Probation & Retirement',
    subtopicId: 'LAW-CIVS-01',
    subtopic: '45% Inclusive Reservation Sub-Quotas, 58-Year Retirement & Probation Rule (Sec. 7/16/17)',
    question:
      'Under **Section 7(7), Section 16, and Section 17 of Nepal’s Civil Service Act, 2049 BS (निजामती सेवा ऐन, २०४९)**, which inclusion percentages, probation durations, and mandatory retirement age accurately apply?',
    questionNe:
      '**निजामती सेवा ऐन, २०४९** (दफा ७(७), १६ र १७) बमोजिम निजामती सेवामा **समावेशी आरक्षण प्रतिशत**, **परीक्षणकाल (Probation)** र **अनिवार्य अवकाश उमेर** सम्बन्धी सही व्यवस्था कुन हो?',
    options: [
      {
        key: 'A',
        text: '55% inclusive quota (Women 50%, Dalit 20%); 3-year probation; 65 years standard retirement',
        textNe: '५५% आरक्षण; ३ वर्ष परीक्षणकाल; ६५ वर्ष अनिवार्य अवकाश',
      },
      {
        key: 'B',
        text: '33% total inclusive quota divided equally; zero probation; 55 years retirement across all services',
        textNe: '३३% आरक्षण; परीक्षणकाल नभएको; ५५ वर्ष अवकाश',
      },
      {
        key: 'C',
        text: '45% inclusive quota split 25% each across four groups; 2 years probation for all employees',
        textNe: '४५% आरक्षण चार समूहमा बराबर २५%; सबैलाई २ वर्ष परीक्षणकाल',
      },
      {
        key: 'D',
        text: '45% of open vacancies are reserved for inclusion, treating that 45% as 100%: Women 33%, Adibasi Janajati 27%, Madhesi 22%, Dalit 9%, Persons with Disability 5%, Backward Region 4%; Probation is 6 months for female civil servants and 1 year for male civil servants; Standard compulsory retirement age is 58 years (except specific statutory exceptions such as Health Service 60)',
        textNe: 'खुलातर्फका ४५% पद समावेशीका लागि छुट्याई सो ४५% लाई १००% मानी महिला ३३%, आदिवासी जनजाति २७%, मधेसी २२%, दलित ९%, अपाङ्गता ५% र पिछडिएको क्षेत्र ४%; परीक्षणकाल महिला कर्मचारीका लागि ६ महिना र पुरुषका लागि १ वर्ष; तथा सामान्य अनिवार्य अवकाश उमेर ५८ वर्ष',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Every civil-service examinee must master Section 7(7): 55% Open + 45% Inclusive (split 33% Women, 27% Janajati, 22% Madhesi, 9% Dalit, 5% Disability, 4% Backward Area — note 33+27+22+9+5+4 = 100%), Section 16 (6-month women / 1-year men probation), and Section 17 (58-year standard compulsory retirement).',
    explanationNe:
      'निजामती सेवा ऐन, २०४९ को दफा ७(७) अनुसार ४५% समावेशी कोटालाई १००% मानी महिला ३३%, जनजाति २७%, मधेसी २२%, दलित ९%, अपाङ्ग ५% र पिछडिएको क्षेत्र ४% छुट्याइन्छ; परीक्षणकाल महिलाको ६ महिना र पुरुषको १ वर्ष तथा अनिवार्य अवकाश उमेर ५८ वर्ष तोकिएको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Civil Service Act, 2049 BS — Sections 7, 16 & 17',
    sourcePath: '/materials/civil-service-act-2049.pdf',
  },
  {
    id: 'PSC-LAW-610',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Civil Service Law',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-CIVS',
    topic: 'Civil Service Discipline & Leave Rules — Civil Service Act, 2049 BS',
    subtopicId: 'LAW-CIVS-02',
    subtopic: 'Ordinary vs Special Departmental Punishments (Sec. 59) & Maternity/Home/Sick Leave',
    question:
      'Under **Section 59 of the Civil Service Act, 2049 BS**, how are departmental disciplinary punishments classified between **Ordinary (*Samanya*)** and **Special (*Vishesh*)** penalties?',
    questionNe:
      '**निजामती सेवा ऐन, २०४९ को दफा ५९** बमोजिम निजामती कर्मचारीलाई दिइने विभागीय सजायलाई **सामान्य (Ordinary)** र **विशेष (Special)** सजायमा कसरी वर्गीकरण गरिएको छ?',
    options: [
      {
        key: 'A',
        text: 'Salary increment freeze for 5 years is Ordinary, whereas Censure (नसिहत) is Special punishment',
        textNe: '५ वर्ष तलब वृद्धि रोक्का सामान्य सजाय र नसिहत विशेष सजाय हो',
      },
      {
        key: 'B',
        text: 'Ordinary punishments (Sec. 59(a)): Censure (नसिहत), withholding promotion up to 2 yrs or ≤2 salary increments, or withholding promotion/increments for 2 to 5 yrs (note: 2–5 yrs falls under 59(a)(3)); Special punishments (Sec. 59(b)): Removal from service WITHOUT disqualification for future government service, OR Dismissal from service WITH disqualification for future government service',
        textNe: 'सामान्य सजाय (दफा ५९(क)): नसिहत दिनु, २ वर्षसम्म बढुवा रोक्का वा बढीमा २ तलब वृद्धि रोक्का गर्नु, वा २ देखि ५ वर्षसम्म बढुवा/तलब वृद्धि रोक्का गर्नु; तथा विशेष सजाय (दफा ५९(ख)): भविष्यमा सरकारी सेवाको निमित्त अयोग्य नठहरिने गरी सेवाबाट हटाउनु, वा भविष्यमा सरकारी सेवाको निमित्त अयोग्य ठहरिने गरी सेवाबाट बर्खास्त गर्नु',
      },
      {
        key: 'C',
        text: 'Special punishments include compulsory imprisonment in Central Jail ordered by the Office Chief',
        textNe: 'विशेष सजायमा कार्यालय प्रमुखले सिधै केन्द्रीय कारागारमा कैद सजाय तोक्न सक्ने',
      },
      {
        key: 'D',
        text: 'Every disciplinary removal automatically bars the person from private-sector employment forever',
        textNe: 'सेवाबाट हटाउँदा सधैँ निजी क्षेत्रमा समेत काम गर्न प्रतिबन्ध लाग्ने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Section 59 distinguishes Ordinary penalties (warning/censure; up to 2 increments/2-yr promotion freeze; 2–5 yr promotion or up to 5 increments freeze) from the two Special penalties terminating employment (Removal *सेवाबाट हटाउने* without future bar vs Dismissal *बर्खास्त गर्ने* with perpetual bar on government service, requiring PSC consultation under Sec. 60/Art. 243).',
    explanationNe:
      'निजामती सेवा ऐन दफा ५९(क) मा नसिहत र तलब वृद्धि/बढुवा रोक्का सामान्य सजाय हुन् भने दफा ५९(ख) मा भविष्यमा सरकारी सेवाका लागि अयोग्य नठहरिने गरी "सेवाबाट हटाउनु" र अयोग्य ठहरिने गरी "बर्खास्त गर्नु" विशेष सजाय हुन्।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Civil Service Act, 2049 BS — Sections 59–61',
    sourcePath: '/materials/civil-service-act-2049.pdf',
  },
  {
    id: 'PSC-LAW-611',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Public Debt & Finance',
    post: 'Section Officer / Treasury & NRB target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-FIN',
    topic: 'Sovereign Borrowing Governance — Public Debt Management Act, 2079 BS',
    subtopicId: 'LAW-FIN-03',
    subtopic: 'Public Debt Management Office (PDMO), Sovereign Bonds & Subnational Debt Approval',
    question:
      'Enacted in **Ashwin 2079 BS** to unify sovereign debt issuance and oversight previously split across agencies, what key reforms does Nepal’s **Public Debt Management Act, 2079 BS (सार्वजनिक ऋण व्यवस्थापन ऐन, २०७९)** establish?',
    questionNe:
      'विसं २०७९ असोजमा जारी गरिएको **सार्वजनिक ऋण व्यवस्थापन ऐन, २०७९** ले नेपालको आन्तरिक र वैदेशिक ऋण व्यवस्थापनमा कुन प्रमुख संस्थागत तथा कानुनी सुधार गरेको छ?',
    options: [
      {
        key: 'A',
        text: 'Eliminates Parliamentary budget ceilings on government borrowing completely',
        textNe: 'सरकारी ऋण लिँदा संसदीय बजेट सीमा पूरै खारेज गरेको',
      },
      {
        key: 'B',
        text: 'Transfers all foreign loan negotiations directly to commercial microfinance companies',
        textNe: 'वैदेशिक ऋण सम्झौताको अधिकार लघुवित्त संस्थाहरूलाई हस्तान्तरण गरेको',
      },
      {
        key: 'C',
        text: 'Operationalizes the Public Debt Management Office (PDMO — सार्वजनिक ऋण व्यवस्थापन कार्यालय) under Ministry of Finance to issue Treasury Bills, Development Bonds, Citizen/Foreign-Employment Saving Bonds, manage external/internal debt records & debt sustainability analysis, and require Federal Government consent for any Provincial or Local Government internal borrowing within statutory ceilings',
        textNe: 'अर्थ मन्त्रालयअन्तर्गत **सार्वजनिक ऋण व्यवस्थापन कार्यालय (PDMO)** मार्फत ट्रेजरी बिल, विकास ऋणपत्र, नागरिक र वैदेशिक रोजगार बचतपत्र निष्कासन तथा अभिलेख र ऋण दिगोपना विश्लेषण गर्ने, र प्रदेश वा स्थानीय तहले आन्तरिक ऋण लिँदा सङ्घीय सरकारको पूर्वस्वीकृति तथा कानुनी सीमा पालना गर्नुपर्ने व्यवस्था',
      },
      {
        key: 'D',
        text: 'Bans Nepal Rastra Bank from acting as banker/fiscal agent during bond auctions',
        textNe: 'नेपाल राष्ट्र बैंकलाई सरकारी ऋणपत्र लिलाममा भूमिका खेल्न निषेध गरेको',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'The Public Debt Management Act, 2079 BS consolidates domestic debt instruments (historically run by NRB’s Public Debt Management Department) and external aid loans (FCGO/MoF) into the specialized PDMO under MoF, subject to annual Parliament ceilings and Article 251/NNRFC subnational debt limits.',
    explanationNe:
      'सार्वजनिक ऋण व्यवस्थापन ऐन, २०७९ ले आन्तरिक र बाह्य सार्वजनिक ऋणको एकीकृत व्यवस्थापनका लागि सार्वजनिक ऋण व्यवस्थापन कार्यालय (PDMO) लाई सशक्त बनाउँदै ऋणपत्र निष्कासन, ऋण दिगोपना विश्लेषण र प्रदेश/स्थानीय तहको ऋणमा सङ्घीय स्वीकृति र सीमाको नियम बनाएको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Public Debt Management Act, 2079 BS (MoF / PDMO)',
    sourcePath: '/materials/public-debt-act-2079.pdf',
  },
  {
    id: 'PSC-LAW-612',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Criminal Justice',
    post: 'Section Officer / Police & Judicial target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-CRM',
    topic: 'Drug Enforcement — Narcotic Drugs (Control) Act, 2033 BS',
    subtopicId: 'LAW-CRM-03',
    subtopic: 'Strict Liability Exceptions, 90-Day Investigative Detention Cap & Quantity-Tiered Penalties',
    question:
      'Under Nepal’s **Narcotic Drugs (Control) Act, 2033 BS (लागुऔषध (नियन्त्रण) ऐन, २०३३)**, what special procedural rules distinguish narcotics prosecutions from ordinary Criminal Code offences?',
    questionNe:
      '**लागुऔषध (नियन्त्रण) ऐन, २०३३** बमोजिम लागुऔषधसम्बन्धी मुद्दाको अनुसन्धान र पुर्पक्षलाई सामान्य फौजदारी मुद्दाभन्दा अलग बनाउने विशेष कानुनी प्रावधानहरू कुन हुन्?',
    options: [
      {
        key: 'A',
        text: 'Maximum 5-day police custody regardless of international trafficking cartels',
        textNe: 'अन्तर्राष्ट्रिय तस्करीमा पनि अधिकतम ५ दिनमात्र हिरासत म्याद',
      },
      {
        key: 'B',
        text: 'Cultivation of opium poppy or cannabis for personal sale requires only a municipal fee',
        textNe: 'अफिम वा गाँजा खेती गर्न नगरपालिकाको सामान्य शुल्क मात्र लाग्ने',
      },
      {
        key: 'C',
        text: 'Burden of proof regarding lawful possession never rests upon a suspect caught with contraband',
        textNe: 'अवैध लागुऔषधसहित पक्राउ परेको व्यक्तिले वैध स्वामित्व प्रमाणित गर्नु नपर्ने',
      },
      {
        key: 'D',
        text: 'Reverse evidentiary burden regarding lawful authorization when found in possession (Sec. 12), extended judicial investigative custody up to 90 days (3 months, Sec. 19), graduated imprisonment & fines scaling sharply by substance type (cannabis vs opium/heroin/cocaine) and weight tier, and court authority to mandate treatment/rehabilitation for minor personal users',
        textNe: 'कब्जामा भेटिएको लागुऔषध वैध हो भन्ने प्रमाणित गर्ने भार अभियुक्तमा रहने (दफा १२), अनुसन्धानका लागि अदालतको अनुमतिमा ९० दिन (३ महिना) सम्म थुनामा राख्न सकिने (दफा १९), पदार्थ र तौलअनुसार कडा कैद/जरिवाना तथा सेवनकर्तालाई उपचार/सुधार केन्द्रमा पठाउन सक्ने व्यवस्था',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Sections 12, 14, 18B, and 19 of the Narcotic Drugs (Control) Act, 2033 BS create specialized drug-control mechanics: reversal of burden of proof on possession without license, up to 90-day investigation remand with court leave, severe tiered sentences for commercial opium/heroin/cocaine (>100g reaching 15 yrs to life), and treatment diversion for dependent users.',
    explanationNe:
      'लागुऔषध (नियन्त्रण) ऐन, २०३३ ले वैध इजाजतको प्रमाणको भार प्रतिवादीमा राख्ने (दफा १२), ९० दिनसम्म हिरासत म्याद थप्न सकिने (दफा १९), तौल र किसिमअनुसार कडा सजाय तथा सेवनकर्ताको उपचारको विशेष व्यवस्था गरेको छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Narcotic Drugs (Control) Act, 2033 BS',
    sourcePath: '/materials/narcotic-drugs-act-2033.pdf',
  },
  {
    id: 'PSC-LAW-613',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Human Rights Law',
    post: 'Section Officer / Judicial & Home Affairs target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-HR',
    topic: 'Anti-Trafficking Protection — Human Trafficking & Transportation (Control) Act, 2064 BS',
    subtopicId: 'LAW-HR-04',
    subtopic: 'Extraterritoriality, In-Camera Hearing, Victim Compensation (≥50% of Fine) & Sec. 9 Burden',
    question:
      'Which victim-centered safeguards are enshrined in Nepal’s **Human Trafficking and Transportation (Control) Act, 2064 BS (मानव बेचबिखन तथा ओसारपसार (नियन्त्रण) ऐन, २०६४)**?',
    questionNe:
      '**मानव बेचबिखन तथा ओसारपसार (नियन्त्रण) ऐन, २०६४** ले पीडितको न्याय, सुरक्षा र क्षतिपूर्तिका लागि कुन विशेष कानुनी प्रबन्धहरू गरेको छ?',
    options: [
      {
        key: 'A',
        text: 'Cases are heard strictly in open public broadcasts with full publication of victim photographs',
        textNe: 'पीडितको तस्बिर र नाम सार्वजनिक गरी खुला प्रसारणबाट सुनुवाइ गरिने',
      },
      {
        key: 'B',
        text: 'Extraterritorial jurisdiction over offences committed abroad against or by Nepali citizens (Sec. 1(3)), mandatory in-camera (बन्द इजलास) court hearings protecting victim privacy (Sec. 27), minimum victim compensation of at least HALF (50%) of the fine imposed on the offender alongside rehabilitation centers/funds (Sec. 17), and reverse burden of proof in certain Section 9 circumstances',
        textNe: 'नेपाली नागरिकमाथि वा नेपालीद्वारा विदेशमा गरिएको कसुरमा समेत बहिर्देशीय क्षेत्राधिकार (दफा १(३)), पीडितको गोपनीयता रक्षार्थ अनिवार्य बन्द इजलास (In-camera, दफा २७), कसुरदारलाई भएको जरिवानाको कम्तीमा आधा (५०%) रकम पीडितलाई क्षतिपूर्ति (दफा १७), तथा पुनस्र्थापना कोष र केन्द्रको व्यवस्था',
      },
      {
        key: 'C',
        text: 'Applies only when victims cross international airports, excluding internal trafficking',
        textNe: 'अन्तर्राष्ट्रिय विमानस्थल पार गर्दा मात्र लागू हुने, आन्तरिक ओसारपसार नसमेटिने',
      },
      {
        key: 'D',
        text: 'Allows defendants to settle trafficking crimes permanently through a small municipal compromise fee',
        textNe: 'नगरपालिकामा सानो शुल्क तिरी मिलापत्रबाट मुद्दा टुङ्ग्याउन पाइने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Replacing the 2043 Act, the 2064 Act covers both *trafficking* (*बेचबिखन* — sale/exploitation/organ removal) and *transportation* (*ओसारपसार* — domestic or cross-border), applies extraterritorially, guarantees in-camera proceedings, victim anonymity, rehabilitation funds, and Sec. 17 compensation equal to at least 50% of the fine.',
    explanationNe:
      'मानव बेचबिखन तथा ओसारपसार (नियन्त्रण) ऐन, २०६४ ले बहिर्देशीय लागू हुने क्षेत्राधिकार, अनिवार्य बन्द इजलास, पीडितको परिचय गोप्यता, पुनस्र्थापना कोष र जरिवानाको कम्तीमा आधा रकम पीडितलाई क्षतिपूर्ति दिने व्यवस्था गरेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Human Trafficking and Transportation (Control) Act, 2064 BS',
    sourcePath: '/materials/human-trafficking-act-2064.pdf',
  },
  {
    id: 'PSC-LAW-614',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Constitutional Law',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-CONST',
    topic: 'State of Emergency Safeguards — Article 273',
    subtopicId: 'LAW-CONST-273',
    subtopic: '1-Month Parliamentary Ratification (Two-Thirds Both Houses) & Non-Suspendable Core Rights',
    question:
      'Regarding a proclamation of a **State of Emergency (सङ्कटकालीन अवस्था)** under **Article 273 of the Constitution of Nepal**, which constitutional rules are **CORRECT**? *(Select all that apply)*',
    questionNe:
      'नेपालको संविधानको **धारा २७३** बमोजिम **सङ्कटकालीन अवस्था** को घोषणा र सो अवधिमा मौलिक हक निलम्बनका सम्बन्धमा कुन कथनहरू **सही** छन्? *(मिल्ने सबै छान्नुहोस्)*',
    options: [
      {
        key: 'A',
        text: 'Declared by the President on recommendation of the Council of Ministers during grave threat to sovereignty, territorial integrity, or security (war, external aggression, armed rebellion, extreme economic disarray, natural disaster, or epidemic), and must be ratified by a TWO-THIRDS majority of total current members in BOTH Houses of Federal Parliament within 1 month',
        textNe: 'सार्वभौमसत्ता, भौगोलिक अखण्डता वा सुरक्षामा गम्भीर सङ्कट (युद्ध, बाह्य आक्रमण, सशस्त्र विद्रोह, चरम आर्थिक विशृङ्खलता वा विपद्/महामारी) आएमा मन्त्रिपरिषद्को सिफारिसमा राष्ट्रपतिबाट घोषणा भई १ महिनाभित्र सङ्घीय संसद्का दुवै सदनको कम्तीमा दुई–तिहाइ बहुमतबाट अनुमोदन हुनुपर्छ',
      },
      {
        key: 'B',
        text: 'Once ratified, the proclamation remains effective for 3 months from initial declaration (extendable once for another 3 months by two-thirds vote of both Houses; if HoR is dissolved, National Assembly exercises ratification)',
        textNe: 'अनुमोदन भएमा घोषणा भएको मितिले ३ महिनासम्म लागू हुन्छ (र पुनः दुवै सदनको दुई–तिहाइ बहुमतबाट अर्को ३ महिना थप्न सकिन्छ; प्रतिनिधिसभा विघटन भएको अवस्थामा राष्ट्रियसभाबाट अनुमोदन हुन्छ)',
      },
      {
        key: 'C',
        text: 'Even during a State of Emergency, core non-derogable rights CANNOT be suspended—including Right to Live with Dignity (Art. 16), Non-discrimination/Equality clauses (Art. 18), Justice/Torture/Fair Trial protections (Art. 20–22), Constitutional Remedies for Habeas Corpus (Art. 46), and Fundamental Rights under Art. 24, 26(1), 29, 30, 31, 32, 35, 38, 39, 40, 42, 43 as specified in Art. 273(10)',
        textNe: 'सङ्कटकालीन अवस्थामा समेत धारा २७३(१०) ले तोकेका आधारभूत हकहरू जस्तै सम्मानपूर्वक बाँच्न पाउने हक (धारा १६), समानता, यातनाविरुद्ध र न्यायसम्बन्धी हक तथा बन्दीप्रत्यक्षीकरण (धारा ४६) को संवैधानिक उपचार निलम्बन गर्न पाइँदैन',
      },
      {
        key: 'D',
        text: 'During an Emergency, the Prime Minister may suspend Article 46 Habeas Corpus writs across all courts for 2 years',
        textNe: 'सङ्कटकालमा प्रधानमन्त्रीले बन्दीप्रत्यक्षीकरणको रिटसमेत २ वर्षसम्म पूर्ण निलम्बन गर्न पाउँछन्',
      },
    ],
    correct_options: ['A', 'B', 'C'],
    is_multi_select: true,
    explanation:
      'Statements A, B, and C accurately summarize Article 273’s democratic checks: 1-month ratification by 2/3 of both houses (or National Assembly if HoR is dissolved), 3+3 month duration caps, and strict Art. 273(10) non-suspendability of core human dignity, equality, anti-torture, and Habeas Corpus remedies. Statement D is false.',
    explanationNe:
      'कथन A, B र C सही छन्। कथन D गलत छ किनकि सङ्कटकालीन अवस्थामा समेत धारा २७३(१०) बमोजिम सम्मानपूर्वक बाँच्न पाउने हक, यातनाविरुद्धको हक र बन्दीप्रत्यक्षीकरण (Habeas Corpus) जस्ता आधारभूत उपचार निलम्बन गर्न पाइँदैन।',
    difficulty: 'Hard',
    marks: 2,
    sourceTitle: 'Constitution of Nepal — Article 273 (Emergency Power)',
    sourcePath: '/materials/constitution-art273.pdf',
  },
];

export const EXTRA_BATCH22_PLANNING_AND_IQ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'PSC-PLN-682',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & Quantitative Aptitude',
    post: 'Section Officer / Economist / Central Bank target',
    paper: 'Paper I & III: Development Economics & Governance',
    subject: 'Development Planning & Economics',
    topicId: 'PLN-MAC',
    topic: 'Hicks–Hansen IS–LM Macroeconomic Policy Synthesis',
    subtopicId: 'PLN-MAC-21',
    subtopic: 'Slope of LM Curve — Liquidity Trap (Fiscal Potent) vs Classical Vertical LM (Monetary Potent)',
    question:
      'Within the **Hicks–Hansen IS–LM framework**, when is **Fiscal Policy** maximally effective (with zero Crowding Out) versus when is **Monetary Policy** maximally effective at boosting equilibrium real output `Y`?',
    questionNe:
      'हिक्स–ह्यान्सनको **IS–LM समष्टिगत मोडेल** मा **वित्तीय नीति (Fiscal Policy)** कस्तो अवस्थामा सर्वाधिक प्रभावकारी (शून्य Crowding Out) हुन्छ र **मौद्रिक नीति (Monetary Policy)** कस्तो अवस्थामा सर्वाधिक प्रभावकारी हुन्छ?',
    options: [
      {
        key: 'A',
        text: 'Fiscal policy is maximally effective when LM is vertical, and Monetary policy is maximally effective inside a flat Liquidity Trap',
        textNe: 'LM ठाडो हुँदा वित्तीय नीति सर्वाधिक प्रभावकारी र तरलता पासोमा मौद्रिक नीति प्रभावकारी हुन्छ',
      },
      {
        key: 'B',
        text: 'Both policies have zero effect whenever investment responds to real interest rates',
        textNe: 'लगानी ब्याजदरप्रति संवेदनशील हुँदा दुवै नीति पूर्णतः निष्क्रिय हुन्छन्',
      },
      {
        key: 'C',
        text: 'Fiscal policy achieves full multiplier potency (zero crowding out) in the flat horizontal "Liquidity Trap" region of the LM curve (where bond expansion does not push interest rates up); conversely, Monetary policy has maximum output leverage along the steep/vertical Classical region of the LM curve (where money expansion directly relieves interest-rate bottlenecks)',
        textNe: 'LM वक्र तेर्सो हुने **तरलता पासो (Liquidity Trap)** मा सरकारी खर्च बढाउँदा ब्याजदर नबढ्ने भएकाले वित्तीय नीति पूर्ण प्रभावकारी (शून्य Crowding Out) हुन्छ; विपरीत रूपमा LM वक्र ठाडो (Classical क्षेत्र) हुँदा मौद्रिक नीति अधिकतम प्रभावकारी हुन्छ',
      },
      {
        key: 'D',
        text: 'Fiscal policy shifts the LM curve vertically while Monetary policy shifts government tax brackets directly',
        textNe: 'वित्तीय नीतिले LM सार्छ र मौद्रिक नीतिले कर दर सार्छ',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'In the Keynesian Liquidity Trap (horizontal LM at near-zero interest rate), printing money is absorbed in idle cash balances (monetary policy is impotent), whereas deficit fiscal expansion shifts IS right without raising r (zero crowding out). At high money-demand interest-inelasticity (vertical Classical LM), fiscal deficits 100% crowd out private investment, while money expansion maximizes ΔY.',
    explanationNe:
      'तरलता पासो (तेर्सो LM) मा ब्याजदर नबढ्ने हुँदा वित्तीय नीति अधिकतम प्रभावकारी हुन्छ र मौद्रिक नीति निष्प्रभावी हुन्छ। क्लासिकल ठाडो LM क्षेत्रमा सरकारी खर्चले निजी लगानी विस्थापित (Crowding Out) गर्ने हुँदा मौद्रिक नीति नै सर्वाधिक बलियो हुन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Macroeconomics — IS–LM Policy Effectiveness',
    sourcePath: '/materials/development-planning-16th-plan.pdf',
  },
  {
    id: 'PSC-PLN-683',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & Quantitative Aptitude',
    post: 'Section Officer / Economist target',
    paper: 'Paper I & III: Development Economics & Governance',
    subject: 'Development Planning & Economics',
    topicId: 'PLN-MAC',
    topic: 'Classical vs Keynesian Aggregate Equilibrium',
    subtopicId: 'PLN-MAC-22',
    subtopic: 'Say’s Law of Markets ("Supply Creates Its Own Demand") & Keynes’ Effective Demand Critique',
    question:
      'What classical proposition does **Say’s Law of Markets** assert, and how did **John Maynard Keynes** dismantle it during the Great Depression?',
    questionNe:
      'क्लासिकल अर्थशास्त्रको **सेको बजार नियम (Say’s Law of Markets)** ले के मान्यता राख्छ र महामन्दीका बेला जोन मेनार्ड किन्सले यसलाई कसरी खण्डन गरे?',
    options: [
      {
        key: 'A',
        text: 'Say’s Law asserts government budgets must always run persistent deficits; Keynes argued wages are infinitely flexible',
        textNe: 'सेको नियमले सधैँ बजेट घाटा चलाउनुपर्छ भन्छ र किन्सले ज्याला अत्यन्त लचक हुन्छ भने',
      },
      {
        key: 'B',
        text: 'Say’s Law applies only to central bank gold reserves; Keynes abolished commercial banking',
        textNe: 'सेको नियम केवल सुन मौज्दातमा लागू हुन्छ र किन्सले वाणिज्य बैंक खारेज गरे',
      },
      {
        key: 'C',
        text: 'Say’s Law proves general overproduction gluts are permanent unless tariffs double',
        textNe: 'सेको नियमले स्थायी अति–उत्पादन सङ्कट हुने प्रमाणित गर्छ',
      },
      {
        key: 'D',
        text: 'Say’s Law states "Supply creates its own demand"—factor incomes paid out while producing goods generate equivalent purchasing power, ruling out prolonged general gluts or involuntary unemployment via flexible prices/wages/interest rates; Keynes countered that unspent savings (leakages) need NOT automatically match desired investment, causing aggregate demand deficiency and underemployment equilibrium',
        textNe: 'सेको नियमअनुसार "आपूर्तिले आफ्नै माग सिर्जना गर्छ" (उत्पादन गर्दा बाँडिने ज्याला, ब्याज, भाडा र नाफाले सोही उत्पादन किन्ने क्रयशक्ति बनाउने भएकाले सामान्य अति–उत्पादन र अनैच्छिक बेरोजगारी टिक्दैन); किन्सले बचत र लगानी सधैँ बराबर नहुने तथा ज्याला–मूल्य कठोरताले प्रभावकारी मागको कमी भई न्यून–रोजगार सन्तुलन आउने तर्क गरे',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Jean-Baptiste Say’s classical law assumed money is merely a veil and savings flow seamlessly into investment via flexible interest rates, guaranteeing full employment. Keynes’ *General Theory* (1936) showed precautionary money hoarding, sticky wages, and depressed "animal spirits" can trap economies below full employment—flipping causality to "Demand creates its own supply" in the short run.',
    explanationNe:
      'सेको बजार नियमले उत्पादन प्रक्रियाबाटै समान आय सिर्जना भई सम्पूर्ण वस्तु बिक्ने र पूर्ण रोजगारी कायम रहने दाबी गर्छ। किन्सले बचत स्वतः लगानीमा रूपान्तरण नहुने हुँदा प्रभावकारी मागको कमीले आर्थिक मन्दी र अनैच्छिक बेरोजगारी उत्पन्न हुने प्रमाणित गरे।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'History of Economic Thought — Say & Keynes (1936)',
    sourcePath: '/materials/development-planning-16th-plan.pdf',
  },
  {
    id: 'PSC-PLN-684',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & Quantitative Aptitude',
    post: 'Section Officer / Economist target',
    paper: 'Paper I & III: Development Economics & Governance',
    subject: 'Development Planning & Economics',
    topicId: 'PLN-MIC',
    topic: 'Factor Pricing — Classical Ricardian Theory of Rent',
    subtopicId: 'PLN-MIC-10',
    subtopic: 'Differential Fertility/Location Surplus & "Rent Is Price-Determined, Not Price-Determining"',
    question:
      'In David Ricardo’s **Classical Theory of Rent**, what generates economic land rent and why did Ricardo famously conclude **"Corn is not high because a rent is paid, but a rent is paid because corn is high"**?',
    questionNe:
      'डेभिड रिकार्डोको **शास्त्रीय लगान सिद्धान्त (Ricardian Theory of Rent)** अनुसार भूमि लगान किन उत्पन्न हुन्छ र उनले *"लगान तिरिने भएकाले अन्न महँगो भएको होइन, अन्न महँगो भएकाले लगान तिरिएको हो"* भनी किन निष्कर्ष निकाले?',
    options: [
      {
        key: 'A',
        text: 'Because landlords monopolize tractor factories and directly pass rent onto retail prices as production cost',
        textNe: 'जग्गाधनीले कारखाना लागतमा सिधै लगान जोडेर खुद्रा मूल्य बढाउने भएकाले',
      },
      {
        key: 'B',
        text: 'Land is fixed in supply and differs in fertility/location; as population pushes farming onto poorer "marginal (no-rent) land," higher crop prices cover marginal costs and create a surplus (Differential Rent) on superior intra-marginal plots—meaning Rent is PRICE-DETERMINED (a residual surplus), NOT price-determining',
        textNe: 'भूमिको कुल आपूर्ति स्थिर भई उर्वराशक्ति र स्थितिमा भिन्नता हुने हुँदा जनसङ्ख्या बढ्दै जाँदा सीमान्त (लगान–शून्य) कमसल जग्गामा खेती गर्दा लाग्ने उच्च लागतले अन्नको मूल्य निर्धारण गर्छ र असल जग्गामा बच्ने अतिरिक्त प्रतिफल नै लगान हो—अर्थात् लगान मूल्य-निर्धारक नभई मूल्यद्वारा निर्धारित बचत (Price-determined surplus) हो',
      },
      {
        key: 'C',
        text: 'Even marginal worst-grade land in cultivation earns huge positive differential rent above price',
        textNe: 'खेती गरिएको सबैभन्दा कमसल सीमान्त जग्गाले पनि सधैँ उच्च लगान आर्जन गर्ने भएकाले',
      },
      {
        key: 'D',
        text: 'Because land supply is perfectly elastic in the short run',
        textNe: 'भूमिको आपूर्ति अल्पकालमै पूर्णतः लोचदार हुने भएकाले',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Ricardo’s insight explains why taxing pure economic land rent (later popularized by Henry George’s Land Value Tax) introduces zero deadweight loss: rent is a surplus earned above the supply price of marginal land rather than a marginal production cost pushing up corn prices.',
    explanationNe:
      'रिकार्डोका अनुसार सीमान्त (सबैभन्दा कम उब्जनी हुने) जग्गामा लगान शून्य हुन्छ र त्यही जग्गाको लागतले बजार मूल्य तोक्छ; त्यसभन्दा बढी उब्जाउ जग्गामा देखिने अतिरिक्त नाफा नै लगान भएकाले लगान मूल्यको कारण होइन, परिणाम हो।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Microeconomics — Ricardo (1817) Theory of Economic Rent',
    sourcePath: '/materials/development-planning-16th-plan.pdf',
  },
  {
    id: 'PSC-PLN-685',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & Quantitative Aptitude',
    post: 'Section Officer / Central Bank & Trade target',
    paper: 'Paper I & III: Development Economics & Governance',
    subject: 'Development Planning & Economics',
    topicId: 'PLN-INT',
    topic: 'Long-Run Exchange Rate Parity — Purchasing Power Parity (PPP)',
    subtopicId: 'PLN-INT-08',
    subtopic: 'Law of One Price, Absolute PPP (S = P/P*) & Relative PPP Inflation Differential',
    question:
      'Under the **Relative Purchasing Power Parity (PPP)** hypothesis (Gustav Cassel), if Nepal’s annual inflation rate is `6.5%` while a trading partner’s annual inflation rate is `2.5%`, what exchange-rate adjustment is predicted over the long run (ceteris paribus)?',
    questionNe:
      'गुस्ताभ क्यासेलको **सापेक्ष क्रयशक्ति समता (Relative PPP)** सिद्धान्तअनुसार यदि अन्य अवस्था स्थिर रहँदा नेपालको वार्षिक मुद्रास्फीति `६.५%` र व्यापार साझेदार देशको मुद्रास्फीति `२.५%` छ भने दीर्घकालमा विनिमय दरमा कस्तो समायोजन अपेक्षित हुन्छ?',
    options: [
      {
        key: 'A',
        text: 'The domestic currency appreciates by 4.0% against the partner’s currency',
        textNe: 'स्वदेशी मुद्रा साझेदार देशको मुद्राको तुलनामा ४.०% ले बलियो (Appreciate) हुन्छ',
      },
      {
        key: 'B',
        text: 'The nominal exchange rate remains permanently frozen regardless of inflation gaps',
        textNe: 'मुद्रास्फीति अन्तर जति भए पनि मौद्रिक विनिमय दर सधैँ अपरिवर्तित रहन्छ',
      },
      {
        key: 'C',
        text: 'The domestic currency is expected to DEPRECIATE by approximately 4.0% (`π_dom − π_for = 6.5% − 2.5%`) to keep real purchasing power aligned',
        textNe: 'वास्तविक क्रयशक्ति सन्तुलनमा राख्न स्वदेशी मुद्रा लगभग ४.०% ले अवमूल्यन/कमजोर (Depreciate: `π_dom − π_for = ६.५% − २.५%`) हुने अपेक्षा गरिन्छ',
      },
      {
        key: 'D',
        text: 'Both currencies simultaneously appreciate by 9.0% against gold',
        textNe: 'दुवै मुद्रा एकसाथ सुनको तुलनामा ९.०% ले अधिमूल्यन हुन्छन्',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Absolute PPP generalizes the Law of One Price (S = P / P*). Relative PPP accounts for non-traded goods and transport costs by predicting percentage exchange-rate change: %ΔS ≈ π_domestic − π_foreign. Higher domestic inflation (+4% differential) implies ~4% nominal depreciation of the higher-inflation currency.',
    explanationNe:
      'सापेक्ष क्रयशक्ति समता (Relative PPP) सूत्र %ΔS ≈ π_domestic − π_foreign अनुसार जुन देशमा मुद्रास्फीति दर बढी हुन्छ, दीर्घकालमा त्यस देशको मुद्रा मुद्रास्फीति अन्तर (६.५% − २.५% = ४%) बराबरले अवमूल्यन हुन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'International Finance — Purchasing Power Parity',
    sourcePath: '/materials/development-planning-16th-plan.pdf',
  },
  {
    id: 'PSC-PLN-686',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & Quantitative Aptitude',
    post: 'Section Officer / Central Bank & Trade target',
    paper: 'Paper I & III: Development Economics & Governance',
    subject: 'Development Planning & Economics',
    topicId: 'PLN-INT',
    topic: 'Dynamic Balance-of-Payments Response — The J-Curve Effect',
    subtopicId: 'PLN-INT-09',
    subtopic: 'Why Devaluation Initially Worsens Trade Balance Before Volume Elasticities Improve It',
    question:
      'In international macroeconomics, why does a sudden currency devaluation frequently trace a **J-Curve** trajectory in the country’s current-account / trade balance over time?',
    questionNe:
      'अन्तर्राष्ट्रिय अर्थशास्त्रमा देशले मुद्रा अवमूल्यन गरेलगत्तै व्यापार सन्तुलन किन प्रायः अंग्रेजी अक्षर **J-वक्र (J-Curve Effect)** आकारको पथमा चल्दछ?',
    options: [
      {
        key: 'A',
        text: 'Because central banks confiscate all export earnings for the first two quarters',
        textNe: 'किनकि केन्द्रीय बैंकले सुरुका दुई त्रैमासिकका सबै निर्यात आम्दानी जफत गर्दछ',
      },
      {
        key: 'B',
        text: 'Because devaluation instantaneously triples import quantities while cutting export unit prices to zero',
        textNe: 'किनकि अवमूल्यनले तुरुन्तै आयात परिमाण तेब्बर बनाउँछ',
      },
      {
        key: 'C',
        text: 'Because tourists stop arriving strictly during the winter quarter',
        textNe: 'किनकि जाडो याममा पर्यटक आवागमन रोकिन्छ',
      },
      {
        key: 'D',
        text: 'In the short run, trade contracts and consumption habits are rigid (price elasticities low: |ε_x| + |ε_m| < 1), so higher domestic-currency cost of existing imports ("valuation/price effect") initially WORSENS the trade deficit; over the medium term, buyers/producers substitute and volume adjustments satisfy Marshall–Lerner (>1), pulling the trade balance upward into surplus/improvement',
        textNe: 'अल्पकालमा पूर्व–सम्झौता र उपभोग बानी कठोर भई माग लोच कम हुँदा आयात महँगो पर्ने मूल्य प्रभाव (Valuation Effect) ले व्यापार घाटा पहिले अझ बढाउँछ; मध्यम कालमा निर्यात परिमाण बढ्ने र आयात घट्ने मात्रा प्रभाव (Volume Effect) हावी भई व्यापार सन्तुलन माथि सुधारिन्छ',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'The J-Curve visualizes the time lag inside the Marshall–Lerner mechanism: immediate pass-through inflates import invoices (downward dip of the J) before supply chains reallocate and export competitiveness drives volume growth (long upward stroke of the J).',
    explanationNe:
      'अवमूल्यनपछि अल्पकालमा आयात वस्तु महँगो परी खर्च बढ्ने तर निर्यात/आयात परिमाण तुरुन्त नबदलिने भएकाले व्यापार घाटा पहिले तल झर्छ र पछि मात्रात्मक समायोजनले माथि उक्लन्छ (J-आकार)।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'International Macroeconomics — Magee (1973) J-Curve',
    sourcePath: '/materials/development-planning-16th-plan.pdf',
  },
  {
    id: 'PSC-PLN-687',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & Quantitative Aptitude',
    post: 'Section Officer / Economist & Statistics target',
    paper: 'Paper I & III: Development Economics & Governance',
    subject: 'Development Planning & Economics',
    topicId: 'PLN-MAC',
    topic: 'Price Index Construction — GDP Deflator vs Consumer Price Index (CPI)',
    subtopicId: 'PLN-MAC-23',
    subtopic: 'Paasche Current-Basket Scope (Domestic Production) vs Laspeyres Fixed-Basket Scope (Incl. Imports)',
    question:
      'Comparing how Nepal Rastra Bank tracks **CPI inflation** versus how the National Statistics Office computes the **GDP Deflator**, which methodological distinction is **EXACT**?',
    questionNe:
      'नेपाल राष्ट्र बैंकले प्रकाशन गर्ने **उपभोक्ता मूल्य सूचकाङ्क (CPI)** र राष्ट्रिय तथ्याङ्क कार्यालयले गणना गर्ने **GDP Deflator** बीचको सही प्राविधिक भिन्नता कुन हो?',
    options: [
      {
        key: 'A',
        text: 'CPI excludes imported petroleum and smartphones, whereas GDP Deflator tracks strictly imported luxury cars',
        textNe: 'CPI ले आयातित इन्धन छोड्छ र GDP Deflator ले आयातित विलासिता वस्तु मात्र समेट्छ',
      },
      {
        key: 'B',
        text: 'CPI is a Laspeyres fixed base-year consumer basket INCLUDING imported consumer goods (tending to overstate cost-of-living inflation due to substitution bias), whereas the GDP Deflator (`Nominal GDP / Real GDP × 100`) is a Paasche variable current-output basket covering ALL domestically produced goods/services (including capital goods, EXCLUDING imports)',
        textNe: 'CPI आधार–वर्षको स्थिर उपभोग डालोमा आधारित Laspeyres सूचकाङ्क हो जसमा आयातित उपभोग्य वस्तुसमेत पर्दछन् (Substitution bias ले जीवनयापन लागत केही बढी देखाउन सक्छ); जबकि GDP Deflator (`मौद्रिक GDP / वास्तविक GDP × १००`) चालू वर्षको उत्पादनमा आधारित Paasche सूचकाङ्क हो जसमा देशभित्र उत्पादित सम्पूर्ण पुँजीगत तथा उपभोग्य वस्तु/सेवा मात्र समेटिन्छन् (आयात पर्दैन)',
      },
      {
        key: 'C',
        text: 'Both indices exclude government public services and domestic agriculture completely',
        textNe: 'दुवै सूचकाङ्कले सरकारी सेवा र स्वदेशी कृषिलाई पूर्णतः बाहिर राख्दछन्',
      },
      {
        key: 'D',
        text: 'GDP Deflator uses base-year quantities fixed for 25 years and drops below 10 whenever exports grow',
        textNe: 'GDP Deflator मा २५ वर्षको स्थिर परिमाण प्रयोग हुन्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'This three-point contrast is classic macroeconomics: (1) Scope: CPI = household consumption (incl. imported goods like fuel/rice), GDP Deflator = domestic production (incl. capital/public goods, excl. imports); (2) Weights: CPI = fixed base-year (Laspeyres → slight upward bias), GDP Deflator = current-year output (Paasche → slight downward bias).',
    explanationNe:
      'CPI मा आयातित उपभोग्य वस्तुसमेत समेटिएको आधार–वर्षको स्थिर डालो (Laspeyres) प्रयोग हुन्छ भने GDP Deflator मा आयात बाहेक देशभित्र उत्पादित सबै वस्तु/सेवाको चालू वर्षको परिमाण (Paasche) समेटिन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Mankiw Macroeconomics — Measuring the Cost of Living',
    sourcePath: '/materials/development-planning-16th-plan.pdf',
  },
  {
    id: 'PSC-PLN-688',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & Quantitative Aptitude',
    post: 'Section Officer / Economist & Central Bank target',
    paper: 'Paper I & III: Development Economics & Governance',
    subject: 'Development Planning & Economics',
    topicId: 'PLN-MAC',
    topic: 'Inflation Dynamics — Demand-Pull, Cost-Push & Stagflation',
    subtopicId: 'PLN-MAC-24',
    subtopic: 'AD Rightward Shift vs Negative Supply Shock (SRAS Leftward Shift Causing Stagflation)',
    question:
      'Using the Aggregate Demand–Aggregate Supply (`AD–AS`) model, how does **Stagflation** arise differently from classic **Demand-Pull Inflation**?',
    questionNe:
      'समग्र माग–समग्र आपूर्ति (`AD–AS`) ढाँचामा **मुद्रास्फीतिसहितको मन्दी (Stagflation)** र सामान्य **माग–प्रेरित मुद्रास्फीति (Demand-Pull Inflation)** कसरी फरक रूपमा उत्पन्न हुन्छन्?',
    options: [
      {
        key: 'A',
        text: 'Demand-pull lowers prices while raising unemployment; Stagflation combines deflation with booming GDP',
        textNe: 'माग–प्रेरित मुद्रास्फीतिले मूल्य घटाउँछ र Stagflation मा आर्थिक वृद्धिदर उच्च हुन्छ',
      },
      {
        key: 'B',
        text: 'Both are caused solely by central bank interest rate hikes reducing aggregate demand',
        textNe: 'दुवै केवल केन्द्रीय बैंकले ब्याजदर बढाएर माग घटाउँदा मात्र उत्पन्न हुन्छन्',
      },
      {
        key: 'C',
        text: 'Demand-pull inflation shifts AD rightward (rising price level ACCOMPANIED by higher output / lower unemployment along SRAS); Stagflation stems from an adverse Cost-Push supply shock (e.g., global energy/freight spike shifting SRAS leftward), producing the policy dilemma of SIMULTANEOUS rising prices (inflation) and falling real output / rising unemployment (stagnation)',
        textNe: 'माग–प्रेरित मुद्रास्फीतिमा समग्र माग (AD) दायाँ सर्दा मूल्यसँगै उत्पादन बढ्छ र बेरोजगारी घट्छ; तर तेल/कच्चा पदार्थ मूल्यवृद्धि वा आपूर्ति अवरोधजस्तो लागत–प्रेरित आघातले अल्पकालीन आपूर्ति वक्र (SRAS) बायाँ सर्दा एकैसाथ उच्च मुद्रास्फीति र आर्थिक मन्दी/बेरोजगारी अर्थात् Stagflation उत्पन्न हुन्छ',
      },
      {
        key: 'D',
        text: 'Stagflation can easily be eliminated simultaneously by simply printing double the money supply',
        textNe: 'मुद्रा आपूर्ति दोब्बर छापेर Stagflation र मुद्रास्फीति दुवै एकसाथ सजिलै हटाउन सकिन्छ',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Stagflation (1970s OPEC oil shocks, 2022 global supply-chain shocks) breaks the simple Phillips Curve inverse trade-off: standard demand stimulus fights unemployment at the cost of even worse inflation, whereas monetary tightening cools inflation at the cost of deeper recession.',
    explanationNe:
      'Demand-pull मा मूल्य बढ्दा उत्पादन र रोजगारी पनि बढ्छ तर लागत–प्रेरित आपूर्ति आघात (SRAS बायाँ सर्दा) मूल्य वृद्धि र उत्पादन गिरावट/बेरोजगारी सँगसँगै देखिने जटिल नीतिगत द्विविधा (Stagflation) उत्पन्न हुन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Macroeconomics — AD–AS & Supply Shocks',
    sourcePath: '/materials/development-planning-16th-plan.pdf',
  },
  {
    id: 'PSC-PLN-689',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & Quantitative Aptitude',
    post: 'Section Officer / Economist / Planning Officer target',
    paper: 'Paper I & III: Development Economics & Governance',
    subject: 'Development Planning & Economics',
    topicId: 'PLN-DEV',
    topic: 'Big Push & Poverty Trap Theories',
    subtopicId: 'PLN-DEV-36',
    subtopic: 'Rosenstein–Rodan’s "Big Push" & Ragnar Nurkse’s "Vicious Circle of Poverty"',
    question:
      'How do Paul Rosenstein–Rodan’s **Big Push Theory** (1943) and Ragnar Nurkse’s **Vicious Circle of Poverty** (1953) explain persistent underdevelopment in low-income economies?',
    questionNe:
      'विकास अर्थशास्त्रमा पल रोजेनस्टाइन–रोडानको **"बिग पुस" (Big Push)** र रग्नार नर्कसेको **"गरिबीको दुष्चक्र" (Vicious Circle of Poverty)** सिद्धान्तले अल्पविकासको जडलाई कसरी व्याख्या गर्दछन्?',
    options: [
      {
        key: 'A',
        text: 'Both prescribe isolating a country from all infrastructure spending for 50 years',
        textNe: 'दुवैले ५० वर्षसम्म पूर्वाधार खर्च रोकेर एकान्त अर्थतन्त्र अपनाउन सुझाव दिन्छन्',
      },
      {
        key: 'B',
        text: 'Big Push favors closing all factories except one textile mill; Nurkse claims high savings always cause recessions',
        textNe: 'बिग पुसले एउटै उद्योगमा सीमित रहन र नर्कसेले उच्च बचतले मन्दी ल्याउने बताउँछन्',
      },
      {
        key: 'C',
        text: 'Nurkse argues low income traps solely urban bankers while rural farmers remain immune',
        textNe: 'नर्कसेका अनुसार न्यून आयको दुष्चक्र सहरका बैंकरमा मात्र सीमित हुन्छ',
      },
      {
        key: 'D',
        text: 'Nurkse portrays poverty as self-reinforcing across BOTH Supply (low income → low saving → low capital → low productivity → low income) and Demand (low income → small domestic market → weak inducement to invest → low productivity); Rosenstein–Rodan argues that due to production/demand indivisibilities and economies of scale, piecemeal small projects fail, requiring a coordinated large-scale "Big Push" across complementary industries and social overhead capital',
        textNe: 'नर्कसेले आपूर्ति पक्ष (कम आय → कम बचत → कम पुँजी → कम उत्पादकत्व) र माग पक्ष (कम आय → सानो बजार → कम लगानी प्रोत्साहन) दुवैतिरबाट चल्ने गरिबीको दुष्चक्र देखाउँछन्; र रोजेनस्टाइन–रोडानले सानो–सानो टुक्रे लगानी विभाज्यता (Indivisibilities) र बजार अभावमा असफल हुने हुँदा समन्वित बृहत् स्तरको "बिग पुस" लगानी आवश्यक पर्ने बताउँछन्',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Both pioneers of Balanced Growth highlighted coordination failure: a lone shoe factory fails because its workers do not spend 100% of wages on shoes—whereas simultaneous investment across food, clothing, energy, and transport creates mutual demand externalities and overcomes minimum efficient scale.',
    explanationNe:
      'नर्कसेको "गरिबीको दुष्चक्र" (बचत अभाव र सानो बजार) तोड्न रोजेनस्टाइन–रोडानले आधारभूत पूर्वाधार र अन्तर–सम्बन्धित उद्योगमा एकैसाथ बृहत् समन्वित लगानी ("Big Push") गर्नुपर्ने सन्तुलित विकास रणनीति प्रस्तुत गरेका हुन्।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Todaro & Smith / Rosenstein–Rodan (1943) & Nurkse (1953)',
    sourcePath: '/materials/development-planning-16th-plan.pdf',
  },
  {
    id: 'PSC-PLN-690',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & Quantitative Aptitude',
    post: 'Section Officer / Statistics & Planning target',
    paper: 'Paper I & III: Quantitative Economics & Statistics',
    subject: 'Development Planning & Economics',
    topicId: 'PLN-STA',
    topic: 'Descriptive Skewness & Price Index Axioms',
    subtopicId: 'PLN-STA-02',
    subtopic: 'Bowley’s Quartile Skewness & Fisher’s Ideal Index (Time & Factor Reversal Tests)',
    question:
      'In economic statistics, which statements regarding **Bowley’s Coefficient of Skewness** and **Irving Fisher’s Ideal Index Number** are **TRUE**? *(Select all that apply)*',
    questionNe:
      'आर्थिक तथ्याङ्कशास्त्रमा **बोलेको विषमता गुणांक (Bowley’s Skewness)** र **इर्भिङ फिसरको आदर्श सूचकाङ्क (Fisher’s Ideal Index)** सम्बन्धी कुन कथनहरू **सही** छन्? *(मिल्ने सबै छान्नुहोस्)*',
    options: [
      {
        key: 'A',
        text: 'Bowley’s Quartile Coefficient of Skewness is `Sk_B = (Q₃ + Q₁ − 2·Q₂) / (Q₃ − Q₁)`, bounded strictly within `[−1, +1]` and ideal for open-ended distributions',
        textNe: 'बोलेको विषमता गुणांक `Sk_B = (Q₃ + Q₁ − 2·Q₂) / (Q₃ − Q₁)` हो, जसको मान सधैँ `[−१, +१]` बीच रहन्छ र खुला अन्तराल (Open-end) तालिकामा उपयोगी हुन्छ',
      },
      {
        key: 'B',
        text: 'Fisher’s Ideal Price Index is the geometric mean of Laspeyres and Paasche indices (`√(P_L × P_P)`)',
        textNe: 'फिसरको आदर्श मूल्य सूचकाङ्क लास्पेयर र पास्चे सूचकाङ्कको गुणोत्तर मध्यक (`√(P_L × P_P)`) हो',
      },
      {
        key: 'C',
        text: 'Laspeyres and Paasche indices individually satisfy BOTH the Time Reversal Test (`P₀₁ × P₁₀ = 1`) and Factor Reversal Test (`P₀₁ × Q₀₁ = V₀₁`)',
        textNe: 'लास्पेयर र पास्चे सूचकाङ्क दुवैले एक्लै–एक्लै समय उत्क्रमण (Time Reversal) र तत्व उत्क्रमण (Factor Reversal) दुवै परीक्षण पास गर्दछन्',
      },
      {
        key: 'D',
        text: 'Fisher’s Ideal Index uniquely satisfies BOTH the Time Reversal Test (`P₀₁ × P₁₀ = 1`) and the Factor Reversal Test (`P₀₁ × Q₀₁ = Σp₁q₁ / Σp₀q₀`)',
        textNe: 'फिसरको आदर्श सूचकाङ्कले समय उत्क्रमण (`P₀₁ × P₁₀ = १`) र तत्व उत्क्रमण (`P₀₁ × Q₀₁ = कुल मूल्य अनुपात`) दुवै परीक्षण पूरा गर्दछ',
      },
    ],
    correct_options: ['A', 'B', 'D'],
    is_multi_select: true,
    explanation:
      'Statements A (Bowley’s quartile skewness), B (Fisher’s geometric mean of Laspeyres & Paasche), and D (Fisher passing both Time Reversal and Factor Reversal tests) are exact. Statement C is false: neither Laspeyres nor Paasche passes Time Reversal or Factor Reversal on its own.',
    explanationNe:
      'कथन A, B र D तीनै सही छन्। कथन C गलत छ किनकि लास्पेयर र पास्चे सूचकाङ्कले छुट्टाछुट्टै समय वा तत्व उत्क्रमण परीक्षण पूरा गर्दैनन्; तिनको गुणोत्तर मध्यक (फिसरको आदर्श सूचकाङ्क) ले मात्र दुवै परीक्षण पास गर्दछ।',
    difficulty: 'Hard',
    marks: 2,
    sourceTitle: 'Economic Statistics — Bowley & Fisher Index Numbers',
    sourcePath: '/materials/development-planning-16th-plan.pdf',
  },
  {
    id: 'PSC-PLN-691',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & Quantitative Aptitude',
    post: 'Section Officer / Kharidar / Technical target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'IQ & Numerical Reasoning',
    topicId: 'IQ-PRB',
    topic: 'Probability Without Replacement',
    subtopicId: 'IQ-PRB-02',
    subtopic: 'Drawing 2 Blue Tokens Without Replacement from 5 Red, 4 Blue, 3 Green',
    question:
      'A sealed box holds `5 red`, `4 blue`, and `3 green` tokens (`12 tokens total`). If **2 tokens** are drawn sequentially at random **without replacement**, what is the exact probability that **both** drawn tokens are **blue**?',
    questionNe:
      'एउटा बाकसमा `५ रातो`, `४ नीलो` र `३ हरियो` गरी जम्मा `१२ वटा` टोकन छन्। यदि प्रतिस्थापन नगरी (**Without replacement**) एकपछि अर्को गरी अनियमित रूपमा **२ वटा** टोकन झिकिएमा **दुवै टोकन नीलो** पर्ने सम्भाव्यता कति होला?',
    options: [
      { key: 'A', text: '1 / 9', textNe: '१ / ९' },
      { key: 'B', text: '1 / 6', textNe: '१ / ६' },
      { key: 'C', text: '1 / 11', textNe: '१ / ११' },
      { key: 'D', text: '2 / 11', textNe: '२ / ११' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'P(first blue) = 4/12 = 1/3. Given one blue removed, P(second blue | first blue) = 3/11. Joint probability = (4/12) × (3/11) = 12/132 = 1/11 (equivalently C(4,2)/C(12,2) = 6/66 = 1/11).',
    explanationNe:
      'पहिलो नीलो पर्ने सम्भाव्यता = ४/१२; दोस्रो पनि नीलो पर्ने सम्भाव्यता = ३/११। संयुक्त सम्भाव्यता = (४/१२) × (३/११) = १२/१३२ = १/११ (वा C(४,२)/C(१२,२) = ६/६६ = १/११)।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC IQ & Probability Reasoning Set',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-692',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & Quantitative Aptitude',
    post: 'Section Officer / Kharidar / Technical target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'IQ & Numerical Reasoning',
    topicId: 'IQ-SER',
    topic: 'Second-Order Difference Number Series',
    subtopicId: 'IQ-SER-02',
    subtopic: 'Sequence 3, 8, 18, 35, 61, ? (Differences n² + 1)',
    question:
      'Identify the next missing number (`?`) in the logical numerical series:\n\n`3, 8, 18, 35, 61, ?`',
    questionNe:
      'तलको तार्किक सङ्ख्या शृङ्खलामा प्रश्नवाचक चिन्ह (`?`) को स्थानमा आउने सङ्ख्या पत्ता लगाउनुहोस्:\n\n`३, ८, १८, ३५, ६१, ?`',
    options: [
      { key: 'A', text: '89', textNe: '८९' },
      { key: 'B', text: '94', textNe: '९४' },
      { key: 'C', text: '101', textNe: '१०१' },
      { key: 'D', text: '98', textNe: '९८' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Compute successive differences: 8−3 = 5 (= 2²+1), 18−8 = 10 (= 3²+1), 35−18 = 17 (= 4²+1), 61−35 = 26 (= 5²+1). Notice second differences increase cleanly by +2: 5, 7, 9 → next +11, giving next difference 26 + 11 = 37 (= 6²+1). Hence 61 + 37 = 98.',
    explanationNe:
      'क्रमागत पदहरूबीचको अन्तर हेर्दा: ५, १०, १७, २६ (अर्थात् २²+१, ३²+१, ४²+१, ५²+१ — दोस्रो अन्तर +५, +७, +९ हुँदै +११ ले बढ्ने)। तसर्थ अर्को अन्तर २६ + ११ = ३७ (६²+१) हुन्छ र ६१ + ३७ = ९८ प्राप्त हुन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC Number Series IQ Set',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-693',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & Quantitative Aptitude',
    post: 'Section Officer / Kharidar / Technical target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'IQ & Numerical Reasoning',
    topicId: 'IQ-AVG',
    topic: 'Weighted Average Shift',
    subtopicId: 'IQ-AVG-01',
    subtopic: 'Finding New Member’s Weight When Group Average Increases from 56 kg to 57 kg',
    question:
      'The average weight of `24` trainees in a residential academy is `56 kg`. When the academy warden’s weight is included, the average weight of all `25` people increases to `57 kg`. What is the **warden’s weight**?',
    questionNe:
      'एक आवासीय तालिम केन्द्रका `२४ जना` प्रशिक्षार्थीहरूको औसत तौल `५६ के.जी.` छ। यदि वार्डेनको तौल पनि थप्दा सबै `२५ जना` को औसत तौल `५७ के.जी.` पुग्छ भने **वार्डेनको तौल** कति के.जी. होला?',
    options: [
      { key: 'A', text: '75 kg', textNe: '७५ के.जी.' },
      { key: 'B', text: '81 kg', textNe: '८१ के.जी.' },
      { key: 'C', text: '79 kg', textNe: '७९ के.जी.' },
      { key: 'D', text: '80 kg', textNe: '८० के.जी.' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Total weight of 24 trainees = 24 × 56 = 1,344 kg. Total weight with warden (25 people) = 25 × 57 = 1,425 kg. Warden’s weight = 1,425 − 1,344 = 81 kg (equivalently: 56 + 25×1 = 81 kg).',
    explanationNe:
      '२४ जनाको कुल तौल = २४ × ५६ = १,३४४ के.जी.। वार्डेनसहित २५ जनाको कुल तौल = २५ × ५७ = १,४२५ के.जी.। तसर्थ वार्डेनको तौल = १,४२५ − १,३४४ = ८१ के.जी. (छोटो विधि: ५६ + २५ × १ = ८१ के.जी.)।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC IQ & Quantitative Reasoning Set',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-694',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & Quantitative Aptitude',
    post: 'Section Officer / Kharidar / Technical target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'IQ & Numerical Reasoning',
    topicId: 'IQ-TSD',
    topic: 'Trains Crossing Two Different-Length Structures',
    subtopicId: 'IQ-TSD-05',
    subtopic: 'Computing Train Length and Speed from Two Bridge/Platform Transit Times',
    question:
      'A train moving at uniform speed completely crosses a `120 m` long platform in `15 seconds` and completely crosses a `240 m` long bridge in `21 seconds`. What are the **length** and **speed** of the train?',
    questionNe:
      'एकनासको गतिमा गुडिरहेको एउटा रेलले `१२० मि.` लामो प्लेटफर्म `१५ सेकेन्ड` मा र `२४० मि.` लामो पुल `२१ सेकेन्ड` मा पूर्ण रूपमा पार गर्दछ। उक्त रेलको **लम्बाइ** र **गति** क्रमशः कति हुन्?',
    options: [
      { key: 'A', text: '150 m and 54 km/h', textNe: '१५० मि. र ५४ कि.मि./घण्टा' },
      { key: 'B', text: '160 m and 60 km/h', textNe: '१६० मि. र ६० कि.मि./घण्टा' },
      { key: 'C', text: '180 m and 72 km/h (20 m/s)', textNe: '१८० मि. र ७२ कि.मि./घण्टा (२० मि./से.)' },
      { key: 'D', text: '200 m and 90 km/h', textNe: '२०० मि. र ९० कि.मि./घण्टा' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Difference in distance covered = 240 − 120 = 120 m in extra time 21 − 15 = 6 s ⇒ Train speed = 120 / 6 = 20 m/s (= 20 × 18/5 = 72 km/h). Total distance in 15 s = 20 × 15 = 300 m = L_train + 120 ⇒ Train length = 300 − 120 = 180 m.',
    explanationNe:
      'थप दूरी २४० − १२० = १२० मि. पार गर्न लागेको थप समय = २१ − १५ = ६ सेकेन्ड। तसर्थ रेलको गति = १२०/६ = २० मि./से. (= २० × १८/५ = ७२ कि.मि./घण्टा)। १५ सेकेन्डमा पार गरेको कुल दूरी = २० × १५ = ३०० मि. हुँदा रेलको लम्बाइ = ३०० − १२० = १८० मि.।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC IQ & Quantitative Reasoning Set',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-695',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & Quantitative Aptitude',
    post: 'Section Officer / Kharidar / Banking target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'IQ & Numerical Reasoning',
    topicId: 'IQ-PRT',
    topic: 'Time-Weighted Partnership Profit Sharing',
    subtopicId: 'IQ-PRT-01',
    subtopic: 'Proportional Capital × Time Ratio Among Three Partners P, Q, R',
    question:
      'Partners `P`, `Q`, and `R` enter a joint enterprise: `P` invests **NPR 40,000** for `12 months`, `Q` invests **NPR 60,000** for `8 months`, and `R` invests **NPR 80,000** for `9 months`. Out of a year-end net profit of **NPR 140,000**, what is **`R`’s share**?',
    questionNe:
      'साझेदारहरू `P`, `Q` र `R` ले संयुक्त व्यवसाय सुरु गरे: `P` ले **रु. ४०,०००** `१२ महिना` का लागि, `Q` ले **रु. ६०,०००** `८ महिना` का लागि र `R` ले **रु. ८०,०००** `९ महिना` का लागि लगानी गरे। वर्षको अन्त्यमा भएको कुल खुद नाफा **रु. १,४०,०००** मध्ये **`R` को भाग** कति पर्ला?',
    options: [
      { key: 'A', text: 'NPR 40,000', textNe: 'रु. ४०,०००' },
      { key: 'B', text: 'NPR 50,000', textNe: 'रु. ५०,०००' },
      { key: 'C', text: 'NPR 70,000', textNe: 'रु. ७०,०००' },
      { key: 'D', text: 'NPR 60,000', textNe: 'रु. ६०,०००' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Multiply each investment by active months: P = 40,000 × 12 = 480,000; Q = 60,000 × 8 = 480,000; R = 80,000 × 9 = 720,000. Simplifying P : Q : R = 48 : 48 : 72 = 2 : 2 : 3 (total 7 parts). R’s share = (3 / 7) × 140,000 = NPR 60,000.',
    explanationNe:
      'लगानी × समयको अनुपात: P = ४०,०००×१२ = ४,८०,०००; Q = ६०,०००×८ = ४,८०,०००; R = ८०,०००×९ = ७,२०,०००। सरल अनुपात २ : २ : ३ (कुल ७ भाग) मध्ये R को हिस्सा = (३/७) × १,४०,००० = रु. ६०,०००।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC IQ & Quantitative Reasoning Set',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-696',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & Quantitative Aptitude',
    post: 'Section Officer / Kharidar / Technical target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'IQ & Numerical Reasoning',
    topicId: 'IQ-RNK',
    topic: 'Linear Order & Ranking',
    subtopicId: 'IQ-RNK-01',
    subtopic: 'Counting Students Strictly Between Non-Overlapping Positions in a Row of 50',
    question:
      'In a single row of `50` examinees facing North, **Anil** is ranked `14th from the left end` and **Bina** is ranked `19th from the right end`. How many examinees are seated **strictly between Anil and Bina**?',
    questionNe:
      'उत्तरतर्फ फर्केर बसेका `५० जना` परीक्षार्थीहरूको एउटै पङ्क्तिमा **अनिल** बायाँ छेउबाट `१४औँ` स्थानमा र **बिना** दायाँ छेउबाट `१९औँ` स्थानमा छन् भने **अनिल र बिनाको ठीक बीचमा** कतिजना परीक्षार्थीहरू बसेका छन्?',
    options: [
      { key: 'A', text: '16', textNe: '१६ जना' },
      { key: 'B', text: '17', textNe: '१७ जना' },
      { key: 'C', text: '18', textNe: '१८ जना' },
      { key: 'D', text: '15', textNe: '१५ जना' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Since 14 + 19 = 33 < 50 (no overlap), the number of examinees strictly between Anil and Bina = 50 − (14 + 19) = 50 − 33 = 17 (occupying positions 15 through 31 from the left, since Bina is at 50 − 19 + 1 = 32nd from the left).',
    explanationNe:
      '१४ + १९ = ३३ < ५० भएकाले बीचमा खप्टिने अवस्था छैन। तसर्थ ठीक बीचमा रहेका परीक्षार्थी = ५० − (१४ + १९) = ५० − ३३ = १७ जना (बायाँबाट १५औँ देखि ३१औँ स्थानसम्म)।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC Ranking & Order IQ Set',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-697',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & Quantitative Aptitude',
    post: 'Section Officer / Technical IQ target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'IQ & Numerical Reasoning',
    topicId: 'IQ-DIC',
    topic: 'Standard Cube / Dice Opposite-Face Deduction',
    subtopicId: 'IQ-DIC-01',
    subtopic: 'Determining Opposite Faces from Three Rotated Cube Views',
    question:
      'Three rotated views of the same single `6`-faced cube numbered `1` to `6` are observed:\n- **View 1:** Top = `2`, Front = `1`, Right = `3`\n- **View 2:** Top = `2`, Front = `3`, Right = `5`\n- **View 3:** Top = `3`, Front = `4`, Right = `5`\n\nWhich number lies on the face **opposite to `3`**?',
    questionNe:
      '`१` देखि `६` सम्म अङ्कित एउटै घनाकार पासा (Cube) लाई तीन फरक कोणबाट हेर्दा देहायबमोजिम देखिन्छ:\n- **पहिलो दृश्य:** माथि = `२`, अगाडि = `१`, दायाँ = `३`\n- **दोस्रो दृश्य:** माथि = `२`, अगाडि = `३`, दायाँ = `५`\n- **तेस्रो दृश्य:** माथि = `३`, अगाडि = `४`, दायाँ = `५`\n\nउक्त पासामा **`३` को ठीक विपरीत (Opposite)** सतहमा कुन अङ्क रहेको छ?',
    options: [
      { key: 'A', text: '1', textNe: '१' },
      { key: 'B', text: '4', textNe: '४' },
      { key: 'C', text: '6', textNe: '६' },
      { key: 'D', text: '2', textNe: '२' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Observe every face adjacent to 3 across the three views: View 1 shows 3 touches {1, 2}; View 2 shows 3 touches {2, 5}; View 3 shows 3 touches {4, 5}. Thus 3 is adjacent to all four faces {1, 2, 4, 5}—leaving ONLY 6 as the face opposite to 3 (and 1↔5, 2↔4).',
    explanationNe:
      'तीनवटै दृश्यमा अङ्क ३ सँग जोडिएका (Adjacent) सतहहरू हेर्दा दृश्य १ मा {१, २}, दृश्य २ मा {२, ५} र दृश्य ३ मा {४, ५} देखिन्छन्। अर्थात् ३ का चारै छिमेकी सतहहरू {१, २, ४, ५} भएकाले ३ को ठीक विपरीत सतहमा ६ मात्र बाँकी रहन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC Spatial Dice & Cube IQ Set',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-698',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & Quantitative Aptitude',
    post: 'Section Officer / Technical IQ target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'IQ & Numerical Reasoning',
    topicId: 'IQ-INEQ',
    topic: 'Transitive Order Inequalities',
    subtopicId: 'IQ-INEQ-01',
    subtopic: 'Evaluating Compound Chain Inequality P > Q ≥ R = S < T ≤ U',
    question:
      'Given the relational statement: **`P > Q ≥ R = S < T ≤ U`**\n\nWhich of the following derived conclusions are **DEFINITELY TRUE**? *(Select all that apply)*',
    questionNe:
      'दिइएको सम्बन्ध कथन **`P > Q ≥ R = S < T ≤ U`** का आधारमा तलकामध्ये कुन निष्कर्षहरू **निश्चित रूपमा सत्य** छन्? *(मिल्ने सबै छान्नुहोस्)*',
    options: [
      { key: 'A', text: 'P > R', textNe: 'P > R' },
      { key: 'B', text: 'S < U', textNe: 'S < U' },
      { key: 'C', text: 'Q ≥ S', textNe: 'Q ≥ S' },
      { key: 'D', text: 'P > T', textNe: 'P > T' },
    ],
    correct_options: ['A', 'B', 'C'],
    is_multi_select: true,
    explanation:
      'Chain check: (A) P > Q ≥ R strictly implies P > R (True). (B) S < T ≤ U strictly implies S < U (True). (C) Q ≥ R = S implies Q ≥ S (True). (D) Between P and T the inequality operators reverse (P > ... ≥ S < T), so P > T, P = T, or P < T are all possible—hence D is NOT definitely true.',
    explanationNe:
      'सम्बन्ध शृङ्खलामा: P > Q ≥ R भएकाले P > R सत्य (A); S < T ≤ U भएकाले S < U सत्य (B); तथा Q ≥ R = S भएकाले Q ≥ S सत्य (C) छन्। तर P र T बीच > र < दुवै चिन्ह विपरीत दिशामा फर्केको हुँदा P > T निश्चित गर्न सकिँदैन (D गलत)।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC Coded Inequality Logic Set',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
];
