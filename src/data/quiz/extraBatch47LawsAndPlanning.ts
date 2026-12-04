import type { QuizQuestion } from '../../types/assessment';

export const EXTRA_BATCH47_LAWS_QUESTIONS: QuizQuestion[] = [
  {
    id: 'PSC-LAW-1076',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Constitutional Law — Federal Parliament',
    topicId: 'LAW-CON',
    topic: 'National Assembly Composition (Article 86) & Staggered 6-Year Tenure',
    subtopicId: 'LAW-CON-101',
    subtopic: '59 Members (8 Per Province + 3 Presidential Nominees) & Permanent House One-Third Rotation',
    question:
      'Under **Article 86 of the Constitution of Nepal**, which statement accurately describes the **composition, electoral college, and term structure** of the **National Assembly (*राष्ट्रिय सभा*)**?',
    questionNe:
      'नेपालको संविधानको **धारा ८६** बमोजिम सङ्घीय संसद्को माथिल्लो सदन **राष्ट्रिय सभा** को सदस्य सङ्ख्या, निर्वाचक मण्डल र पदावधिसम्बन्धी कुन व्यवस्था सही छ?',
    options: [
      {
        key: 'A',
        text: 'Consists of **59 members**: **56 elected** (*8 from each of the 7 provinces via an electoral college of **Provincial Assembly members and Chair/Vice-Chair of Rural Municipalities & Mayor/Deputy Mayor of Municipalities***, including at least 3 women, 1 Dalit, and 1 disability/minority member per province) plus **3 nominated by the President** on Cabinet recommendation (*at least 1 woman*); it is a **permanent House** with **6-year terms**, **one-third expiring every 2 years**',
        textNe: 'कुल **५९ सदस्य**: **५६ निर्वाचित** (*प्रत्येक प्रदेशबाट कम्तीमा ३ महिला, १ दलित र १ अपाङ्गता/अल्पसङ्ख्यकसहित ८ जनाका दरले — **प्रदेश सभा सदस्य र गाउँपालिकाका अध्यक्ष/उपाध्यक्ष तथा नगरपालिकाका प्रमुख/उपप्रमुखको निर्वाचक मण्डल** बाट*) र मन्त्रिपरिषद्को सिफारिसमा **राष्ट्रपतिबाट मनोनित ३ जना** (कम्तीमा १ महिलासहित); यो **स्थायी सदन** हो जसका सदस्यको पदावधि **६ वर्ष** भई **प्रत्येक दुई वर्षमा एक–तिहाइको पदावधि समाप्त** हुन्छ',
      },
      {
        key: 'B',
        text: 'Consists of 75 directly elected members serving a 5-year term dissolved simultaneously by the Prime Minister',
        textNe: '७५ प्रत्यक्ष निर्वाचित सदस्य ५ वर्षे कार्यकालका लागि र प्रधानमन्त्रीले विघटन गर्न सक्ने सदन हो',
      },
      {
        key: 'C',
        text: 'Only House of Representatives members vote in National Assembly elections under single transferable PR nationwide',
        textNe: 'राष्ट्रिय सभा निर्वाचनमा प्रतिनिधि सभाका सांसदले मात्र मतदान गर्दछन्',
      },
      {
        key: 'D',
        text: 'All 7 provinces send unequal numbers strictly proportional to land area up to 100 members',
        textNe: 'सातै प्रदेशले क्षेत्रफलको आधारमा असमान सङ्ख्यामा कुल १०० सदस्य पठाउँछन्',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Notice the constitutional details: **Permanent House (`स्थायी सदन`)**; minimum age **`35` years** (`Art. 87(1)(b)`) vs **`25`** for House of Representatives; and **Money Bills (`अर्थ विधेयक`)** must originate **only in the House of Representatives**, while ordinary bills can originate in either House (`Art. 110`).',
    explanationNe:
      'राष्ट्रिय सभा **स्थायी सदन** हो, न्यूनतम उमेर **३५ वर्ष** (*प्रतिनिधि सभामा २५ वर्ष*), र अर्थ विधेयक **प्रतिनिधि सभामा मात्र** पेश हुन्छ (`धारा ११०`)।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072 BS), Articles 86, 87 & 110',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1077',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Constitutional Law — Executive Stability',
    topicId: 'LAW-CON',
    topic: 'Vote of Confidence & Constructive No-Confidence Checks (Article 100)',
    subtopicId: 'LAW-CON-102',
    subtopic: '30-Day Withdrawal Trigger, Two-Year No-Confidence Bar & Named Alternative PM Requirement',
    question:
      'Designed to curb frequent government collapses under the 2047 Constitution, what procedural guardrails does **Article 100 of the Constitution of Nepal** impose on **Votes of Confidence (`विश्वासको मत`)** and **Motions of No-Confidence (`अविश्वासको प्रस्ताव`)**?',
    questionNe:
      'राजनीतिक अस्थिरता न्यूनीकरण गर्न नेपालको संविधानको **धारा १००** ले **विश्वासको मत र अविश्वासको प्रस्ताव** मा कस्ता संवैधानिक बन्देजहरू राखेको छ?',
    options: [
      {
        key: 'A',
        text: 'Any single MP may file a no-confidence motion every week without proposing an alternative Prime Minister',
        textNe: 'एकजना मात्र सांसदले वैकल्पिक प्रधानमन्त्री नतोकी हरेक हप्ता अविश्वास प्रस्ताव ल्याउन पाउँछन्',
      },
      {
        key: 'B',
        text: 'At least **one-fourth (`1/4`) of total HoR members** may table a no-confidence motion—**but NOT during the first 2 years** after the PM’s appointment, **not more than once a year** after an unsuccessful motion, AND it **must explicitly propose the name of an alternative Prime Minister (`Art. 100(5)`)**; conversely, if a coalition party withdraws support or splits, the PM **must seek a Vote of Confidence within 30 days (`Art. 100(2)`)**',
        textNe: 'कम्तीमा **प्रतिनिधि सभाको एक–चौथाइ सदस्य** ले अविश्वासको प्रस्ताव पेश गर्न सक्ने भए पनि प्रधानमन्त्री नियुक्त भएको **पहिलो २ वर्षभित्र र एकपटक असफल भएको १ वर्षभित्र** अविश्वास प्रस्ताव राख्न पाइँदैन, साथै प्रस्तावमा **प्रस्तावित प्रधानमन्त्रीको नाम समेत उल्लेख गर्नुपर्ने (`धारा १००(५)`)** बाध्यात्मक छ; अर्कोतर्फ सरकारमा सहभागी दल विभाजन भए वा समर्थन फिर्ता लिएमा प्रधानमन्त्रीले **३० दिनभित्र विश्वासको मत** लिनुपर्दछ',
      },
      {
        key: 'C',
        text: 'The Prime Minister only needs a Vote of Confidence once every 10 years regardless of coalition withdrawals',
        textNe: 'सत्ता साझेदार दलले समर्थन फिर्ता लिए पनि प्रधानमन्त्रीले १० वर्षसम्म विश्वासको मत लिनुपर्दैन',
      },
      {
        key: 'D',
        text: 'Both the House of Representatives and National Assembly vote jointly on a Motion of No-Confidence',
        textNe: 'अविश्वासको प्रस्तावमा प्रतिनिधि सभा र राष्ट्रिय सभा दुवैले संयुक्त मतदान गर्दछन्',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Memorize **Article 100 numbers**: **`1/4`** MPs to initiate no-confidence; **`2-year`** grace window after appointment; **`1-year`** cooldown after failed motion; **Constructive alternative PM naming (`Art. 100(5)`)**; and **`30-day`** mandatory confidence floor vote upon party split/withdrawal (`Art. 100(2)`).',
    explanationNe:
      'धारा १०० का मुख्य अङ्क: प्रस्ताव गर्न **`१/४`** सदस्य, सुरुको **`२ वर्ष`** र असफल भएपछिको **`१ वर्ष`** निषेध, **वैकल्पिक प्रमको नाम अनिवार्य**, र समर्थन फिर्ताको **`३० दिन`** भित्र विश्वास मत!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072 BS), Article 100',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1078',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Constitutional Law — Judiciary',
    topicId: 'LAW-CON',
    topic: 'Judicial Council (`Art. 153`) vs Judicial Service Commission (`Art. 154`)',
    subtopicId: 'LAW-CON-103',
    subtopic: 'Comparing Membership & Mandate Between Judges Governance vs Judicial Civil Service',
    question:
      'In Part 11 of the Constitution of Nepal, how do the **Judicial Council (`न्याय परिषद्`, Art. 153)** and the **Judicial Service Commission (`न्याय सेवा आयोग`, Art. 154)** differ in composition and constitutional mandate?',
    questionNe:
      'नेपालको संविधानको **धारा १५३ (न्याय परिषद्)** र **धारा १५४ (न्याय सेवा आयोग)** को गठन संरचना र कार्यक्षेत्रबीचको मुख्य भिन्नता के हो?',
    options: [
      {
        key: 'A',
        text: 'Judicial Council appoints only district court clerks while Judicial Service Commission appoints Supreme Court Justices',
        textNe: 'न्याय परिषद्ले अदालतका खरिदार र न्याय सेवा आयोगले सर्वोच्चका न्यायाधीश नियुक्त गर्दछन्',
      },
      {
        key: 'B',
        text: 'Both bodies are chaired solely by the Prime Minister with zero judges participating',
        textNe: 'दुवै निकायको अध्यक्षता प्रधानमन्त्रीले गर्छन् र कुनै न्यायाधीश सहभागी हुँदैनन्',
      },
      {
        key: 'C',
        text: '**Judicial Council (`Art. 153` — 5 members**: *CJ as Chair, Law Minister, Senior-most SC Justice, 1 jurist on PM rec, 1 jurist on Nepal Bar Assoc rec*) recommends **appointment, transfer, and disciplinary action against High/District Court Judges and recommends SC Justices**; **Judicial Service Commission (`Art. 154` — 5 members**: *CJ as Chair, Law Minister, Senior-most SC Justice, **PSC Chairperson**, **Attorney General***) recommends **appointment, transfer & promotion of Gazetted Judicial Service officials** (*government attorneys, court registrars*)',
        textNe: '**न्याय परिषद् (`धारा १५३`)** मा *प्रधानन्यायाधीश (अध्यक्ष), कानुनमन्त्री, वरिष्ठतम सर्वोच्च न्यायाधीश, प्रम सिफारिस १ र बार एसोसिएसन सिफारिस १ गरी ५ सदस्य* रही **जिल्ला, उच्च र सर्वोच्च अदालतका न्यायाधीश नियुक्ति/सरुवा/कारबाही** हेर्दछ; तर **न्याय सेवा आयोग (`धारा १५४`)** मा *प्रधानन्यायाधीश (अध्यक्ष), कानुनमन्त्री, वरिष्ठतम न्यायाधीश, **लोकसेवा आयोग अध्यक्ष र महान्यायाधिवक्ता*** रही **राजपत्राङ्कित न्याय सेवा कर्मचारी** (सरकारी वकिल, स्रेस्तेदार/रजिस्ट्रार आदि) को नियुक्ति/सरुवा/बढुवा सिफारिस गर्दछ',
      },
      {
        key: 'D',
        text: 'The Speaker of the House serves as Chairperson of the Judicial Service Commission',
        textNe: 'प्रतिनिधि सभाका सभामुख न्याय सेवा आयोगका पदेन अध्यक्ष हुन्छन्',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Crystal-clear contrast: **Both are 5-member bodies chaired by the Chief Justice** and both include the Law Minister & Senior-most SC Justice—**their last two seats differ!** **Judicial Council** has **2 jurists** (PM + Bar) and governs **Judges**; **Judicial Service Commission** has **PSC Chair + Attorney General** and governs **Judicial Service staff/prosecutors**!',
    explanationNe:
      'सजिलो तुलना: दुवै **प्रधानन्यायाधीशको अध्यक्षतामा ५ सदस्यीय** हुन् — **न्याय परिषद्** मा प्रम र बारका २ कानुनविद् (*न्यायाधीशसम्बन्धी*) अनि **न्याय सेवा आयोग** मा **लोकसेवा अध्यक्ष र महान्यायाधिवक्ता** (*न्याय सेवा कर्मचारीसम्बन्धी*) रहन्छन्!',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072 BS), Articles 153 & 154',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1079',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Constitutional Law — Meritocracy & PSC',
    topicId: 'LAW-CON',
    topic: 'Public Service Commission (Arts. 242–244) — Written Exams for Armed Forces & State Entities',
    subtopicId: 'LAW-CON-104',
    subtopic: '2072 Constitution Expansion of PSC Mandate to Army, Police, Public Corps & Provincial PSCs',
    question:
      'How did the **2072 Constitution (`Article 243`)** significantly expand the constitutional jurisdiction of the **Public Service Commission (*लोक सेवा आयोग*)** compared to Nepal’s earlier constitutions?',
    questionNe:
      'नेपालका अघिल्ला संविधानहरूको तुलनामा **२०७२ को संविधान (`धारा २४३`)** ले **लोक सेवा आयोग** को क्षेत्राधिकारमा कस्तो महत्त्वपूर्ण विस्तार गर्‍यो?',
    options: [
      {
        key: 'A',
        text: 'It removed civil service exams from PSC and restricted PSC solely to municipal temporary hiring',
        textNe: 'निजामती सेवा परीक्षा हटाई स्थानीय अस्थायी भर्नामा मात्र सीमित गर्‍यो',
      },
      {
        key: 'B',
        text: 'It subordinated PSC appointments strictly to the Ministry of Federal Affairs without Constitutional Council nomination',
        textNe: 'लोकसेवा नियुक्तिलाई संवैधानिक परिषद्को सट्टा सामान्य प्रशासन मन्त्रालय मातहत राखियो',
      },
      {
        key: 'C',
        text: 'It abolished Provincial Public Service Commissions under Article 244',
        textNe: 'धारा २४४ अन्तर्गतको प्रदेश लोक सेवा आयोग खारेज गर्‍यो',
      },
      {
        key: 'D',
        text: 'Beyond federal civil service exams & advisory consultation on service laws/promotions/discipline, **`Article 243` uniquely empowered the PSC to conduct all written examinations for filling vacant posts in the Nepali Army, Nepal Police, Armed Police Force, and all federal government services & `>50%` state-owned corporate bodies**, while **`Article 244`** established independent **Provincial PSCs**',
        textNe: 'निजामती सेवा परीक्षा तथा सेवा सर्त/बढुवा/विभागीय कारबाही परामर्शका अतिरिक्त **`धारा २४३` ले नेपाली सेना, नेपाल प्रहरी, सशस्त्र प्रहरी बल लगायत सङ्घीय सरकारी सेवा र ५०% भन्दा बढी सरकारी स्वामित्व भएका सङ्गठित संस्थाको पदपूर्तिका लागि लिइने लिखित परीक्षा समेत लोक सेवा आयोगबाटै सञ्चालन गर्ने** ऐतिहासिक व्यवस्था गर्‍यो तथा **`धारा २४४`** ले प्रदेश लोक सेवा आयोग स्थापना गर्‍यो',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Also note **PSC composition (`Art. 242`)**: **Chairperson + 4 Members** (*total 5; **at least 50%** must have served **20+ years in government service**, with remaining members drawn from science, technology, art, literature, law, public administration, or research*); **6-year term**, age cap **65**, and strict post-retirement bar against any other government service!',
    explanationNe:
      'गठन (`धारा २४२`): **अध्यक्ष + ४ सदस्य = ५ जना**, कम्तीमा **५०% बीस वर्ष सरकारी सेवा अनुभव** भएका र बाँकी विभिन्न विधाका विज्ञ; पदावधि **६ वर्ष**, उमेर हद **६५ वर्ष**।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072 BS), Articles 242–244',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1080',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Local Governance Law',
    topicId: 'LAW-ADM',
    topic: 'Local Government Operation Act, 2074 BS — Judicial Committee (Art. 217) & CAO Role',
    subtopicId: 'LAW-ADM-60',
    subtopic: 'Dispute Settlement Jurisdiction (Sec. 47(1) Adjudication vs Sec. 47(2) Mediation)',
    question:
      'Under **Article 217 of the Constitution** and **Section 47 of the Local Government Operation Act, 2074 BS**, how is the **3-member Municipal/Rural Judicial Committee (`न्यायिक समिति`)** constituted and how are its dispute powers split?',
    questionNe:
      'संविधानको **धारा २१७** र **स्थानीय सरकार सञ्चालन ऐन, २०७४ को दफा ४७** बमोजिम ३–सदस्यीय **न्यायिक समिति** को गठन र विवाद निरूपण क्षेत्राधिकार कसरी विभाजित छ?',
    options: [
      {
        key: 'A',
        text: 'Chaired by the **Deputy Mayor / Vice-Chairperson** (+ 2 Assembly-elected members), it exercises **binding adjudicative power (`दफा ४७(१)`)** over minor local civil/boundary/irrigation/wage/elderly-care disputes AND **mediation-only (`मेलमिलाप मात्र`, दफा ४७(२)`)** jurisdiction over listed family/property/encroachment/minor-assault matters (*appealable to the District Court within 35 days*)',
        textNe: '**उपप्रमुख / उपाध्यक्षको संयोजकत्वमा** (+ सभाले छानेका २ सदस्य) गठित न्यायिक समितिले **दफा ४७(१)** बमोजिम साँध–सीमा, कुलो/पानी, ज्याला, बाटो वा ज्येष्ठ नागरिक पालनपोषण जस्ता विवाद **निरूपण (फैसला)** गर्दछ र **दफा ४७(२)** बमोजिमका घरेलु/पारिवारिक वा एक वर्षसम्म कैद हुने केही विवाद **मेलमिलापका माध्यमबाट मात्र** टुङ्ग्याउँछ (निर्णयविरुद्ध ३५ दिनभित्र जिल्ला अदालतमा पुनरावेदन लाग्छ)',
      },
      {
        key: 'B',
        text: 'Chaired by the Chief Administrative Officer (CAO) with power to impose life imprisonment sentences',
        textNe: 'प्रमुख प्रशासकीय अधिकृतको अध्यक्षतामा आजीवन कैद सजाय सुनाउने अधिकार छ',
      },
      {
        key: 'C',
        text: 'Mayor chairs the Judicial Committee and handles all homicide and Supreme Court writ cases',
        textNe: 'नगर प्रमुखले अध्यक्षता गरी ज्यान मार्ने र संवैधानिक रिट मुद्दा हेर्दछन्',
      },
      {
        key: 'D',
        text: 'Judicial Committee decisions are unappealable and permanently final across Nepal',
        textNe: 'न्यायिक समितिको निर्णयविरुद्ध जिल्ला अदालतमा कुनै पुनरावेदन लाग्दैन',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Memorize **Section 47 split**: **`Sec. 47(1)`** = **13 enumerated matters** the Judicial Committee **can adjudicate (`निरूपण`)**; **`Sec. 47(2)`** = **11 enumerated matters** limited strictly to **mediation (`मेलमिलाप मात्र`)**! And appeal goes to the **concerned District Court within 35 days**.',
    explanationNe:
      'स्थानीय सरकार सञ्चालन ऐन दफा ४७: **दफा ४७(१)** (१३ विषय — निर्णय/फैसला गर्न सक्ने) र **दफा ४७(२)** (११ विषय — मेलमिलाप मात्र गराउन सक्ने); पुनरावेदन **३५ दिनभित्र जिल्ला अदालत**!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Constitution Art. 217 & Local Government Operation Act, 2074 BS (Sections 46–51)',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1081',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Property & Infrastructure Law',
    topicId: 'LAW-ADM',
    topic: 'Land Acquisition Act, 2034 BS — Eminent Domain, Compensation Panel & Reversion',
    subtopicId: 'LAW-ADM-61',
    subtopic: 'CDO-Led Compensation Fixation Committee, Home Ministry Appeal & Returning Unused Land',
    question:
      'Exercising **eminent domain** for roads, hydropower, or public buildings under Nepal’s **Land Acquisition Act, 2034 BS**, which statutory procedure safeguards landowners’ property rights (`Art. 25`)?',
    questionNe:
      '**जग्गा प्राप्ति ऐन, २०३४** बमोजिम सार्वजनिक प्रयोजनका लागि जग्गा अधिग्रहण गर्दा जग्गाधनीको सम्पत्ति हक जोगाउन कस्तो कानुनी प्रक्रिया अपनाइन्छ?',
    options: [
      {
        key: 'A',
        text: 'Contractors may bulldoze private houses without Cabinet notice or paying compensation',
        textNe: 'सूचना वा मुआब्जा नदिई ठेकेदारले सीधै निजी घर भत्काउन पाउँछन्',
      },
      {
        key: 'B',
        text: 'Acquisition requires a statutory **public purpose**; a **Compensation Fixation Committee** (`मुआब्जा निर्धारण समिति` — chaired by the **Chief District Officer**, including Land Revenue Office Chief, Project Chief & District Coordination/local rep) determines fair compensation (`Sec. 13`); aggrieved owners may complain to the **Ministry of Home Affairs within 15 days (`Sec. 18`)**; and if **unused for the stated purpose (`Sec. 34`)**, the former owner has priority right to reclaim it',
        textNe: 'सार्वजनिक कामको यकिन सूचना र प्रारम्भिक कारबाहीपछि **प्रमुख जिल्ला अधिकारीको अध्यक्षतामा** (*मालपोत प्रमुख, आयोजना प्रमुख आदि रहने*) **मुआब्जा निर्धारण समिति (`दफा १३`)** ले न्यायपूर्ण मुआब्जा तोक्दछ; मुआब्जामा चित्त नबुझे **१५ दिनभित्र गृह मन्त्रालयमा उजुरी (`दफा १८`)** गर्न पाइन्छ र जुन प्रयोजनका लागि जग्गा लिइएको हो **त्यो काममा प्रयोग नभए (`दफा ३४`) पूर्वजग्गाधनीले फिर्ता पाउने** प्राथमिकता रहन्छ',
      },
      {
        key: 'C',
        text: 'Compensation is always fixed unilaterally at NPR 100 per ropani by local police',
        textNe: 'प्रहरीले प्रतिरोपनी रु. १०० को दरले एकपक्षीय मुआब्जा तोक्दछ',
      },
      {
        key: 'D',
        text: 'Acquiring land under the Act grants absolute exemption from paying any compensation to farmers',
        textNe: 'यस ऐनअन्तर्गत किसानको जग्गा लिँदा कुनै मुआब्जा दिनुपर्दैन',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Also note **Constitution Article 25(2)–(3)**: the State shall NOT requisition/acquire private property **except for public purpose** and strictly upon **compensation** whose basis and procedure are prescribed by federal law!',
    explanationNe:
      'संविधानको धारा २५(२)/(३) र जग्गा प्राप्ति ऐन २०३४ ले **सार्वजनिक प्रयोजन** र **उचित मुआब्जा (प्रजिअ नेतृत्वको समिति)** बिना निजी सम्पत्ति नखोसिने ग्यारेन्टी गरेका छन्।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Land Acquisition Act, 2034 BS (Sections 3–18, 34)',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1082',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Environmental & Climate Law',
    topicId: 'LAW-ENV',
    topic: 'Environment Protection Act, 2076 BS — BES, IEE, EIA Tiers & Climate Provisions',
    subtopicId: 'LAW-ENV-20',
    subtopic: 'Three-Tier Assessment (Replacing 2053 Act), Polluter Pays & Environment Protection Fund',
    question:
      'Replacing the 2053 Act, what key environmental assessment and climate governance mechanisms were introduced by Nepal’s **Environment Protection Act, 2076 BS**?',
    questionNe:
      'पुरानो २०५३ को ऐनलाई प्रतिस्थापन गर्दै ल्याइएको **वातावरण संरक्षण ऐन, २०७६** ले वातावरणीय मूल्याङ्कन र जलवायु न्यायमा के नयाँ व्यवस्था गरेको छ?',
    options: [
      {
        key: 'A',
        text: 'It abolished Environmental Impact Assessment (EIA) for all mega dams and cement factories',
        textNe: 'यसले ठूला बाँध र सिमेन्ट उद्योगका लागि EIA अनिवार्य प्रावधान खारेज गर्‍यो',
      },
      {
        key: 'B',
        text: 'It barred all provincial and local governments from protecting local forests or wetlands',
        textNe: 'यसले प्रदेश र स्थानीय तहलाई वातावरण संरक्षण नियम बनाउन रोक लगायो',
      },
      {
        key: 'C',
        text: 'It introduced **Brief Environmental Study (`BES` — संक्षिप्त वातावरणीय अध्ययन)** as a streamlined first tier alongside **IEE** and **EIA** (*and **Strategic Environmental Assessment — SEA** for policies/plans*), explicitly codified **Climate Change adaptation/mitigation chapters & carbon trading**, and strengthened the **Polluter Pays Principle** enabling victim compensation & clean-up orders',
        textNe: 'पुराना IEE र EIA सँगै साना आयोजनाका लागि नयाँ प्रथम तह **संक्षिप्त वातावरणीय अध्ययन (`BES`)** तथा नीति/योजनाका लागि **रणनीतिक वातावरणीय मूल्याङ्कन (`SEA`)** थप्यो; **जलवायु परिवर्तन अनुकूलन/न्यूनीकरण तथा कार्बन व्यापार** को छुट्टै परिच्छेद राख्यो; र **प्रदूषकले तिर्नुपर्ने सिद्धान्त (Polluter Pays)** अन्तर्गत पीडितलाई क्षतिपूर्ति भराउने व्यवस्था कडा बनायो',
      },
      {
        key: 'D',
        text: 'Public hearings and local community consultations were outlawed during EIA preparation',
        textNe: 'EIA तयार गर्दा स्थानीय समुदायसँग सार्वजनिक सुनुवाइ गर्न निषेध गरियो',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Memorize **4 Tiers of Environmental Study in the 2076 Act**: **BES** (Brief Environmental Study) → **IEE** (Initial Environmental Examination) → **EIA** (Environmental Impact Assessment), plus **SEA** (Strategic Environmental Assessment) for master plans/policies! Also note **no project proceeds prior to report approval** (*Sec. 3*).',
    explanationNe:
      'वातावरण संरक्षण ऐन २०७६ का चार तह: **BES** (संक्षिप्त), **IEE** (प्रारम्भिक), **EIA** (प्रभाव मूल्याङ्कन) र नीतिगत योजनाका लागि **SEA**; साथै **Polluter Pays** र **जलवायु परिवर्तन/कार्बन व्यापार** थपिएका छन्।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Environment Protection Act, 2076 BS (Sections 3–15, Chapter 4)',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1083',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Labor & Employment Law',
    topicId: 'LAW-LAB',
    topic: 'Labor Act, 2074 BS — Workweek Caps, Employment Types & Gratuity/PF From Day One',
    subtopicId: 'LAW-LAB-15',
    subtopic: '48-Hour Limit, 10% PF + 8.33% Gratuity, Probation Cap & 60% Collective Strike Threshold',
    question:
      'Under Nepal’s **Labor Act, 2074 BS**, which combination accurately states key statutory protections for formal-sector workers?',
    questionNe:
      '**श्रम ऐन, २०७४** बमोजिम श्रमिकहरूको कामको समय, सामाजिक सुरक्षा/सञ्चय कोष र परीक्षणकालसम्बन्धी कुन कानुनी प्रावधान **पूर्णतः सही** छ?',
    options: [
      {
        key: 'A',
        text: 'Employers may force 80-hour workweeks without overtime pay and deny maternity leave',
        textNe: 'रोजगारदाताले अतिरिक्त पारिश्रमिकविना सातामा ८० घण्टा काम लगाउन पाउँछन्',
      },
      {
        key: 'B',
        text: 'Gratuity (उपदान) begins only after completing 15 continuous years with one employer',
        textNe: 'उपदान पाउन एउटै संस्थामा लगातार १५ वर्ष काम गरेकै हुनुपर्छ',
      },
      {
        key: 'C',
        text: 'Workers may go on unannounced spontaneous strike in hospitals without any prior written notice',
        textNe: 'अस्पतालमा बिना पूर्वसूचना तत्काल हडताल गर्न पूर्ण छुट दिइएको छ',
      },
      {
        key: 'D',
        text: 'Caps standard work at **8 hours/day and 48 hours/week** (*overtime paid at **1.5×** basic pay*); limits **probation to 6 months**; mandates **Provident Fund (`10% + 10%`) & Gratuity (`8.33%`) from Day One of employment** (*integrated into SSF where enrolled*); prohibits **no-contract employment**; and requires **60% secret-ballot approval + 30-day notice** for lawful strikes (*banned in essential services*)',
        textNe: 'सामान्य कार्यघण्टा **दैनिक ८ घण्टा / सातामा ४८ घण्टा** (*अतिरिक्त समय **१.५ गुणा** तलब*); **परीक्षणकाल अधिकतम ६ महिना**; **सञ्चय कोष (`१०%+१०%`) र उपदान (`८.३३%`) सेवा प्रवेशको पहिलो दिनदेखि नै अनिवार्य** (*योगदानमा आधारित सामाजिक सुरक्षा कोषमा आबद्ध हुने*); लिखित रोजगार सम्झौता अनिवार्य; र हडतालका लागि **६०% श्रमिक मत + ३० दिनको पूर्वसूचना** (अत्यावश्यक सेवामा निषेध)',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Major shift from the old 2048 Act: previously workers got **zero gratuity** if dismissed before 3–5 years (`240-day permanent trap`)! The **2074 Labor Act** abolished that loophole by making **`8.33%` monthly gratuity + `10%` PF** accrue **from Day 1** alongside flexible regular/task/time/part-time contracts!',
    explanationNe:
      'श्रम ऐन २०७४ को ऐतिहासिक सुधार: पहिले ३–५ वर्ष नपुगी उपदान नपाइने व्यवस्था हटाएर **पहिलो दिनदेखि नै `८.३३%` उपदान र `१०%` सञ्चय कोष** अनिवार्य गरियो (परीक्षणकाल अधिकतम **६ महिना**)।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Labor Act, 2074 BS (Sections 10, 13, 28–31, 52–53, 121)',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1084',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Industrial Policy & Enterprise Law',
    topicId: 'LAW-COM',
    topic: 'Industrial Enterprises Act, 2076 BS — Five Size Categories & One-Stop Service Centre',
    subtopicId: 'LAW-COM-28',
    subtopic: 'Fixed Capital Thresholds (`≤2M Micro`, `≤150M Small`, `150–500M Medium`, `>500M Large`)',
    question:
      'Under Nepal’s **Industrial Enterprises Act, 2076 BS**, which classification accurately defines industrial enterprises by **fixed capital** (*excluding land/building for Micro*) and facilitates registration?',
    questionNe:
      '**औद्योगिक व्यवसाय ऐन, २०७६** बमोजिम स्थिर पुँजीका आधारमा **उद्योगहरूको वर्गीकरण (लघु, घरेलु, साना, मझौला, ठूला)** र **एकल बिन्दु सेवा केन्द्र** सम्बन्धी कुन विवरण सही छ?',
    options: [
      {
        key: 'A',
        text: '**Micro (`लघु`)**: Fixed capital **≤ NPR 20 lakh** (*excl. real estate*), max 9 workers, self-managed; **Cottage (`घरेलु`)**: Traditional skills/art/culture & local raw materials/energy (`≤10–50 kW`); **Small (`साना`)**: Fixed capital **up to NPR 15 crore** (*other than micro/cottage*); **Medium (`मझौला`)**: **> NPR 15 crore up to NPR 50 crore**; **Large (`ठूला`)**: **> NPR 50 crore**; supported by a statutory **One-Stop Service Centre (`एकल बिन्दु सेवा केन्द्र`)**',
        textNe: '**लघु उद्यम**: घरजग्गाबाहेक स्थिर पुँजी **रु. २० लाखसम्म** (स्वयं संलग्न, अधिकतम ९ कामदार); **घरेलु**: परम्परागत सीप, संस्कृति र स्थानीय कच्चा पदार्थ आधारित; **साना**: लघु/घरेलुबाहेक **रु. १५ करोडसम्म**; **मझौला**: **रु. १५ करोडमाथि ५० करोडसम्म**; **ठूला**: **रु. ५० करोडभन्दा माथि** स्थिर पुँजी; र सहजीकरणका लागि **एकल बिन्दु सेवा केन्द्र** को व्यवस्था',
      },
      {
        key: 'B',
        text: 'Any enterprise above NPR 5 lakh fixed capital is automatically classified as a Large Industry',
        textNe: 'रु. ५ लाखभन्दा माथिको सबै उद्योगलाई ठूला उद्योग भनिन्छ',
      },
      {
        key: 'C',
        text: 'Large industries have fixed capital strictly below NPR 1 crore',
        textNe: 'ठूला उद्योगको स्थिर पुँजी रु. १ करोडभन्दा कम हुनुपर्दछ',
      },
      {
        key: 'D',
        text: 'Industries do not require environmental screening before operating',
        textNe: 'उद्योग स्थापना गर्दा वातावरणीय अध्ययनको आवश्यकता कहिल्यै पर्दैन',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Memorize **2076 Act thresholds** (raised significantly from 2049/2073!): **Micro** = `≤20 lakh`; **Small** = `≤15 crore`; **Medium** = `15–50 crore`; **Large** = `>50 crore`! Also remember **Corporate Social Responsibility (`CSR`)**: Medium, Large, and Cottage/Small industries with **annual turnover `> NPR 15 crore`** must allocate **at least 1% of annual net profit** to CSR (`Sec. 54`)!',
    explanationNe:
      'स्थिर पुँजी सीमा: लघु (`≤२० लाख`), साना (`≤१५ करोड`), मझौला (`१५–५० करोड`), ठूला (`>५० करोड`); साथै रु. १५ करोडमाथि वार्षिक कारोबार वा मझौला/ठूला उद्योगले **खुद नाफाको १% CSR** मा खर्च गर्नुपर्दछ (`दफा ५४`)!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Industrial Enterprises Act, 2076 BS (Sections 17, 37, 54)',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1085',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Cooperative Governance Law',
    topicId: 'LAW-FIN',
    topic: 'Cooperatives Act, 2074 BS — Democratic Control, Dual-Membership Ban & Credit Limits',
    subtopicId: 'LAW-FIN-22',
    subtopic: 'One-Member-One-Vote Principle, Natural Person Membership & Core Business Mandate',
    question:
      'Enacted to uphold ICA cooperative values and curb corporate abuse, what core governance rules are established by Nepal’s **Cooperatives Act, 2074 BS**?',
    questionNe:
      '**सहकारी ऐन, २०७४** ले सहकारी मूल्य–मान्यता जोगाउन र बेथिति रोक्न राखेका प्रमुख सुशासन नियमहरू कुन विकल्पमा सही छन्?',
    options: [
      {
        key: 'A',
        text: 'Members receive votes strictly proportional to share capital so one millionaire can outvote 1,000 farmers',
        textNe: 'बढी सेयर किन्ने एकजनाले हजारौँ सदस्यभन्दा बढी मतभार प्रयोग गर्न पाउँछन्',
      },
      {
        key: 'B',
        text: 'Enforces **one-member, one-vote (`एक सदस्य एक मत`)** regardless of shareholdings; limits membership to **natural persons** residing within the working area (**banning dual membership in same-nature cooperatives**); caps individual share ownership (`≤20%`); bans non-member deposits/lending; and establishes **Stabilization Funds & Credit Information linkages**',
        textNe: 'सेयर जतिसुकै भए पनि **“एक सदस्य, एक मत”** सिद्धान्त लागू; एउटै प्रकृतिको एकभन्दा बढी सहकारीमा **दोहोरो सदस्यता निषेध**; कार्यक्षेत्रभित्रका प्राकृतिक व्यक्तिलाई मात्र सदस्यता र एकल सेयर सीमा (`≤२०%`); गैर–सदस्यसँग बचत/ऋण कारोबार निषेध; र **स्थिरीकरण कोष तथा कर्जा सूचना** सम्बन्धी व्यवस्था',
      },
      {
        key: 'C',
        text: 'Savings and Credit Cooperatives can invest 100% of members’ deposits in speculative foreign casinos',
        textNe: 'बचत तथा ऋण सहकारीले सदस्यको शतप्रतिशत बचत सट्टेबाजीमा लगाउन पाउँछन्',
      },
      {
        key: 'D',
        text: 'General Assembly approval is never required to elect the Board or approve annual audits',
        textNe: 'सञ्चालक चयन र वार्षिक लेखापरीक्षणका लागि साधारण सभा बोलाउनुपर्दैन',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Remember the **7 ICA Cooperative Principles** (*Voluntary & Open Membership; Democratic Member Control [1 member 1 vote]; Member Economic Participation; Autonomy & Independence; Education/Training; Cooperation Among Cooperatives; Concern for Community*). Failure to enforce **working-area & natural-person limits** fueled the recent Nepal cooperative crisis!',
    explanationNe:
      'अन्तर्राष्ट्रिय सहकारी महासङ्घ (ICA) का ७ सिद्धान्त र सहकारी ऐन २०७४ को मुख्य मर्म **“एक सदस्य एक मत”, दोहोरो सदस्यता निषेध र कार्यक्षेत्र–आधारित स्वावलम्बन** हो।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Cooperatives Act, 2074 BS (Sections 30–40, 50, 103)',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1086',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Public Financial Accountability Law',
    topicId: 'LAW-FIN',
    topic: 'Financial Procedure and Fiscal Accountability Act, 2076 BS — Accounting Officer & Beruju',
    subtopicId: 'LAW-FIN-23',
    subtopic: 'Secretary as Chief Accounting Officer, Treasury Single Account & 35-Day Beruju Clearance',
    question:
      'Under Nepal’s **Financial Procedure and Fiscal Accountability Act, 2076 BS**, who bears personal statutory responsibility as **Chief Accounting Officer (`लेखा उत्तरदायी अधिकृत`)**, and what constitutes **Beruju (*बेरुजु*)**?',
    questionNe:
      '**आर्थिक कार्यविधि तथा वित्तीय उत्तरदायित्व ऐन, २०७६** बमोजिम मन्त्रालयमा **लेखा उत्तरदायी अधिकृत** को हुन्छ र **बेरुजु (Beruju)** तथा यसको फस्र्योट प्रक्रिया के हो?',
    options: [
      {
        key: 'A',
        text: 'The Minister’s personal political advisor serves as Chief Accounting Officer',
        textNe: 'मन्त्रीको राजनीतिक सल्लाहकार नै लेखा उत्तरदायी अधिकृत हुन्छन्',
      },
      {
        key: 'B',
        text: 'Beruju refers solely to excess tax revenue deposited voluntarily by honest taxpayers',
        textNe: 'करदाताले स्वेच्छाले बढी तिरेको कर रकमलाई नै बेरुजु भनिन्छ',
      },
      {
        key: 'C',
        text: 'The **Secretary** of each federal ministry/agency (*or designated administrative chief*) is the **Chief Accounting Officer** accountable for budget compliance, internal control, asset custody & audit responses; **Beruju** is any financial transaction **failing legal/procedural regularity, lacking documentation, or violating economy/propriety**, divided into **Recoverable (`असुल गर्नुपर्ने`), Regularizable (`नियमित गर्नुपर्ने`), and Unsettled Advances (`पेश्की`)**, which must be cleared within **35 days** of receiving audit reports',
        textNe: 'मन्त्रालय/निकायको **सचिव** (*वा तोकिएको प्रशासकीय प्रमुख*) **लेखा उत्तरदायी अधिकृत** भई बजेट अनुशासन, आन्तरिक नियन्त्रण, सरकारी सम्पत्तिको संरक्षण र लेखापरीक्षण फस्र्योटमा उत्तरदायी हुन्छन्; प्रचलित कानुन र रीत नपुर्‍याई वा अनियमित तबरले खर्च गरिएको रकम **बेरुजु** हो — जसलाई **असुल गर्नुपर्ने, नियमित गर्नुपर्ने र पेश्की बाँकी** मा वर्गीकरण गरी प्रतिवेदन पाएको **३५ दिनभित्र** फस्र्योट वा कारबाही गर्नुपर्दछ',
      },
      {
        key: 'D',
        text: 'Federal funds are kept in private commercial cash boxes rather than the Treasury Single Account (TSA)',
        textNe: 'सरकारी कोष एकल कोष खाता (TSA) को सट्टा निजी खुद्रा बाकसमा राखिन्छ',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Exam favorite **3 Beruju categories**: (1) **असुल गर्नुपर्ने** (*recoverable embezzlement/overpayment*), (2) **नियमित गर्नुपर्ने** (*missing vouchers/procedural lapses — broken into अनियमित, प्रमाण कागजात पेश नभएको, जिम्मेवारी नसारेको, शोधभर्ना नलिएको*), (3) **पेश्की** (*unsettled advances*). And **FCGO** operates the **TSA (एकल कोष खाता)** nationwide!',
    explanationNe:
      'बेरुजुका तीन वर्ग: **असुल गर्नुपर्ने**, **नियमित गर्नुपर्ने** र **पेश्की**; मन्त्रालयको **सचिव लेखा उत्तरदायी अधिकृत** हुन् र महालेखा नियन्त्रक कार्यालय (**FCGO**) ले **एकल कोष खाता (TSA)** सञ्चालन गर्दछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Financial Procedure and Fiscal Accountability Act, 2076 BS',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1087',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Customs & Trade Tax Law',
    topicId: 'LAW-FIN',
    topic: 'Customs Act, 2064 BS — GATT Valuation Hierarchy, PCA & Revenue Tribunal Appeal',
    subtopicId: 'LAW-FIN-24',
    subtopic: 'Section 13 Sequential Valuation Methods Starting With Actual Transaction Value',
    question:
      'Aligned with the **WTO/GATT Valuation Agreement**, how must a Nepali Customs Officer determine the **dutiable customs value** of imported goods under **Section 13 of the Customs Act, 2064 BS**?',
    questionNe:
      '**भन्सार ऐन, २०६४ को दफा १३** (*WTO/GATT भन्सार मूल्याङ्कन सम्झौताअनुरूप*) बमोजिम आयातित मालवस्तुको **भन्सार मूल्य निर्धारण** गर्दा कुन क्रमिक विधि अपनाउनुपर्दछ?',
    options: [
      {
        key: 'A',
        text: 'The officer must start immediately by guessing arbitrary retail market prices in Kathmandu',
        textNe: 'काठमाडौँको खुद्रा बजार मूल्य अनुमान गरेर सोझै मूल्याङ्कन सुरु गरिन्छ',
      },
      {
        key: 'B',
        text: 'Customs officers may double invoice values arbitrarily whenever revenue targets lag',
        textNe: 'राजस्व लक्ष्य नपुगेमा भन्सार अधिकृतले बिल मूल्य दोब्बर तोक्न पाउँछन्',
      },
      {
        key: 'C',
        text: 'Post-Clearance Audit (PCA) is forbidden once a truck exits the dry port gate',
        textNe: 'मालवस्तु भन्सार गेटबाट निस्केपछि पोस्ट–क्लियरेन्स अडिट (PCA) गर्न पाइँदैन',
      },
      {
        key: 'D',
        text: 'Customs must follow a strict **6-step hierarchical cascade**: primarily using the buyer’s **actual Transaction Value (`कारोबार मूल्य`, plus freight/insurance to Nepal border)**; only if rejected on statutory grounds may it step down sequentially to **(2) Identical goods**, **(3) Similar goods**, **(4) Deductive value**, **(5) Computed value**, and **(6) Fall-back method** (*subject to **Post-Clearance Audit [PCA]** up to 4 years and **Revenue Tribunal** appeal*)',
        textNe: 'कडाइका साथ **क्रमिक ६–चरणको मूल्याङ्कन शृङ्खला**: सर्वप्रथम खरिदकर्ताले तिरेको वास्तविक **कारोबार मूल्य (`Transaction Value` — सीमानाकासम्मको भाडा/बीमासहित)** लागू गर्नुपर्छ; वैधानिक कारणले अस्वीकृत भए मात्र क्रमशः **(२) उस्तै मालवस्तु (Identical)**, **(३) मिल्दोजुल्दो (Similar)**, **(४) घटाउ (Deductive)**, **(५) गणना (Computed)** र **(६) लचिलो अन्तिम विधि** मा जान पाइन्छ (*भन्सार जाँचपासपछि ४ वर्षभित्र **PCA** र विवादमा **राजस्व न्यायाधिकरण** मा पुनरावेदन लाग्दछ*)',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Remember **WTO Customs Valuation 6-method order** (can only swap steps `4` and `5` at the *importer’s* request!): **1. Transaction Value → 2. Identical → 3. Similar → 4. Deductive → 5. Computed → 6. Fall-back**. Arbitrary "reference/minimum prices" violate WTO law!',
    explanationNe:
      'भन्सार मूल्याङ्कनको क्रमिक ६ विधि: **१) कारोबार मूल्य → २) उस्तै (Identical) → ३) मिल्दोजुल्दो (Similar) → ४) घटाउ (Deductive) → ५) गणना (Computed) → ६) अन्तिम/लचिलो विधि**!',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Customs Act, 2064 BS (Sections 13, 34 PCA, 62)',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1088',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Tax & Fiscal Law',
    topicId: 'LAW-FIN',
    topic: 'Income Tax Act, 2058 BS — Resident Worldwide Tax Scope, 183-Day Rule & Self-Assessment',
    subtopicId: 'LAW-FIN-25',
    subtopic: 'Residency Test (183 Days / Habitual Abode) vs Territorial Source Rule for Non-Residents',
    question:
      'Under Nepal’s **Income Tax Act, 2058 BS**, how does tax liability differ between a **Resident Person (`बासिन्दा व्यक्ति`)** and a **Non-Resident (`गैर–बासिन्दा`)**, and when is a natural person deemed resident?',
    questionNe:
      '**आयकर ऐन, २०५८** बमोजिम **बासिन्दा व्यक्ति** र **गैर–बासिन्दा व्यक्ति** को कर दायित्वबीचको फरक र प्राकृतिक व्यक्ति बासिन्दा ठहरिने मापदण्ड के हो?',
    options: [
      {
        key: 'A',
        text: 'A natural person is **Resident** if their habitual place of abode is in Nepal OR they are **physically present in Nepal for ≥183 days in any consecutive 365-day period** (*or a Nepal govt official posted abroad*); a **Resident pays tax on global (worldwide) income from all sources**, whereas a **Non-Resident pays tax solely on income having its source in Nepal** — under a **Self-Assessment** system (`स्वयं कर निर्धारण`)',
        textNe: 'कुनै प्राकृतिक व्यक्तिको नेपालमा सामान्य बसोबास स्थान भएमा वा लगातार **३६५ दिनको अवधिमा कम्तीमा १८३ दिन वा सोभन्दा बढी नेपालमा रहेमा** (*वा विदेशमा खटिएको नेपाली सरकारी कर्मचारी*) **बासिन्दा व्यक्ति** मानिन्छ; **बासिन्दाले विश्वभरबाट आर्जित सबै आयमा** कर तिर्नुपर्छ भने **गैर–बासिन्दाले नेपालमा स्रोत भएको आयमा मात्र** कर तिर्दछ — र ऐन **स्वयं कर निर्धारण (`Self-Assessment`)** प्रणालीमा आधारित छ',
      },
      {
        key: 'B',
        text: 'Non-residents must pay Nepali income tax on salaries earned exclusively inside Tokyo from Japanese firms',
        textNe: 'गैर–बासिन्दाले टोकियोमा जापानी कम्पनीबाट कमाएको तलबमा समेत नेपालमा आयकर तिर्नुपर्छ',
      },
      {
        key: 'C',
        text: 'Any tourist staying 10 days in Pokhara becomes a permanent Nepali resident taxpayer for global assets',
        textNe: 'पोखरामा १० दिन घुम्ने पर्यटकको विश्वभरिको सम्पत्तिमा नेपालले कर लगाउँछ',
      },
      {
        key: 'D',
        text: 'Income Tax Act, 2058 abolished self-assessment and requires tax inspectors to manually assess every salary slip',
        textNe: 'आयकर ऐन २०५८ ले स्वयं कर निर्धारण खारेज गरी कर अधिकृतले नै हरहिसाब गर्ने प्रणाली ल्यायो',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Memorize **4 Heads of Income (`Sec. 5`)**: **Business (`व्यवसाय`)**, **Employment (`रोजगारी`)**, **Investment (`लगानी`)**, and **Windfall Gain (`आकस्मिक लाभ`)**! And remember **183 days in 365 consecutive days** (`Sec. 2(ka Nga)`), **self-assessment (`Sec. 99`)**, and **IRD Advance Ruling (`Sec. 76`)**.',
    explanationNe:
      'आयका ४ शीर्षक (`दफा ५`): **व्यवसाय, रोजगारी, लगानी र आकस्मिक लाभ**; बासिन्दा हुन **३६५ दिनमा कम्तीमा १८३ दिन** र **स्वयं कर निर्धारण (`दफा ९९`)**।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Income Tax Act, 2058 BS (Sections 2, 5, 6, 99)',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1089',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Indirect Tax Law — VAT',
    topicId: 'LAW-FIN',
    topic: 'Value Added Tax (VAT) Act, 2052 BS — Zero-Rated (0%) vs Exempt Supplies & Input Credit',
    subtopicId: 'LAW-FIN-26',
    subtopic: 'Why Exporters (Zero-Rated) Recover Input VAT While Exempt Businesses Cannot Claim Input Tax Credit',
    question:
      'Implemented in Nepal in Mangsir 2054 BS at a standard **13%** rate, what is the critical financial difference under the **VAT Act, 2052 BS** between **Zero-Rated (`शून्य दर`, Schedule 2)** and **VAT-Exempt (`कर छुट`, Schedule 1)** goods/services?',
    questionNe:
      'मानक **१३% कर दर** रहेको **मूल्य अभिवृद्धि कर (VAT) ऐन, २०५२** बमोजिम **शून्य दर (`Zero-Rated`, अनुसूची २)** र **कर छुट (`VAT Exempt`, अनुसूची १)** वस्तु तथा सेवाबीच कर कट्टी (Input Tax Credit) को दृष्टिले के मुख्य अन्तर छ?',
    options: [
      {
        key: 'A',
        text: 'VAT-exempt farmers can claim cash refunds from IRD for all input VAT paid on tractors and packaging',
        textNe: 'कर छुट पाएका किसानले खरिदमा तिरेको भ्याट रकम आन्तरिक राजस्वबाट नगद फिर्ता पाउँछन्',
      },
      {
        key: 'B',
        text: '**Zero-Rated supplies (`0%` — notably exports)** charge `0%` output VAT **AND allow the business to claim full Input Tax Credit / refund on VAT paid on purchases** (*completely removing tax from exports!*); conversely, **VAT-Exempt suppliers (`Schedule 1` — basic farm produce, education, health)** charge no VAT **AND CANNOT claim Input Tax Credit** on their own taxable purchases (*absorbing input VAT as cost*)',
        textNe: '**शून्य दर (`0%` — जस्तै वस्तु/सेवा निकासी)** मा बिक्रीमा ०% भ्याट लाग्छ **र खरिद गर्दा तिरेको भ्याट रकम कर कट्टी वा फिर्ता लिन पाइन्छ** (*जसले निर्यातलाई करमुक्त बनाउँछ*); तर **कर छुट (`Schedule 1` — आधारभूत कृषि उपज, शिक्षा, स्वास्थ्य)** मा बिक्रीमा भ्याट नलाग्ने भए पनि **खरिदमा तिरेको भ्याट कट्टी/फिर्ता दाबी गर्न पाइँदैन**',
      },
      {
        key: 'C',
        text: 'Both Zero-Rated and VAT-Exempt mean identical tax-refund eligibility under Schedule 1',
        textNe: 'शून्य दर र कर छुट दुवैको कर फिर्ता अधिकार ठ्याक्कै उस्तै हुन्छ',
      },
      {
        key: 'D',
        text: 'Exports from Nepal are taxed at a punitive 26% output VAT under Schedule 2',
        textNe: 'अनुसूची २ अनुसार नेपालबाट हुने निकासीमा २६% भ्याट लाग्दछ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'A classic fiscal-law trap! Exporters **love Zero-Rating (`0%`)** because their international goods carry **zero cascading VAT cost** (*IRD refunds their input VAT*), whereas **Exempt** businesses sit outside the credit chain and eat input VAT embedded in electricity/machinery/services!',
    explanationNe:
      '**शून्य दर (`अनुसूची २`)** मा इनपुट कर कट्टी/फिर्ता मिल्छ (निकासी प्रवर्द्धन गर्न), तर **कर छुट (`अनुसूची १`)** मा इनपुट कर कट्टी मिल्दैन!',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Value Added Tax Act, 2052 BS (Sections 7, 17, Schedules 1 & 2)',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1090',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Family & Inheritance Law',
    topicId: 'LAW-CIV',
    topic: 'Muluki Civil Code, 2074 BS (Partition / Anshabanda) — Unconditional Gender Equality',
    subtopicId: 'LAW-CIV-33',
    subtopic: 'Equal Coparcenary Rights for Sons & Daughters Regardless of Marital Status (Sec. 205–206)',
    question:
      'Aligning statutory property inheritance with **Article 18 & Article 38 of the Constitution**, what foundational principle does the **Chapter on Partition (*अंशबण्डा*, Secs. 205–206)** of the **Muluki Civil Code, 2074 BS** establish?',
    questionNe:
      'संविधानको **धारा १८ र ३८** को समानता हकअनुरूप **मुलुकी देवानी संहिता, २०७४ को अंशबण्डा महल (`दफा २०५–२०६`)** ले पैतृक सम्पत्तिमा छोराछोरीको अधिकारबारे के मुख्य व्यवस्था गरेको छ?',
    options: [
      {
        key: 'A',
        text: 'Daughters lose all ancestral coparcenary share immediately upon marriage and must return inherited property',
        textNe: 'विवाह भएपछि छोरीको पैतृक अंश हक स्वतः खारेज भई माइतीलाई फिर्ता गर्नुपर्छ',
      },
      {
        key: 'B',
        text: 'Only eldest sons are treated as legal coparceners under primogeniture',
        textNe: 'जेठो छोराले मात्र सम्पूर्ण पैतृक सम्पत्ति पाउने ज्येष्ठाधिकार लागू छ',
      },
      {
        key: 'C',
        text: '**Husband, wife, father, mother, sons, and daughters** are **all equal coparceners (`समान अंशियार`)** by birth (*even an **unborn child in the womb** if born alive receives a share*); **every son and daughter holds an equal right to ancestral partition without any discrimination based on gender or marital status** (*removing old 11th/12th-amendment age/marriage return conditions!*)',
        textNe: 'सगोलको **पति, पत्नी, बाबु, आमा, छोरा र छोरी सबै समान अंशियार** मानिन्छन् (*अंशबण्डा गर्दा गर्भमा रहेको शिशु जीवित जन्मेमा समेत अंश हक सुरक्षित रहन्छ*); **छोरा वा छोरी भएकै कारण वा विवाह भए/नभएकै आधारमा कुनै भेदभाव नगरी पैतृक सम्पत्तिमा समान अंश हक** सुनिश्चित गरिएको छ',
      },
      {
        key: 'D',
        text: 'Spouses cannot claim partition share unless all children unanimously consent in writing',
        textNe: 'सन्तानको लिखित सहमतिबिना पति वा पत्नीले अंश दाबी गर्न पाउँदैनन्',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Trace the historic reform arc: **Old Muluki Ain 2020** (daughters excluded or 35-yr unmarried bar) → **11th Amendment (2058 BS)** (gave unmarried daughter share, but had to return after marriage) → **Gender Equality Amendment 2072 / Muluki Civil Code 2074 BS** (**unconditional equal coparcener regardless of marriage**!).',
    explanationNe:
      'एघारौँ संशोधन (२०५८) मा विवाहपछि फिर्ता गर्नुपर्ने सर्त थियो, तर लैङ्गिक समानता ऐन २०७२ र **मुलुकी देवानी संहिता २०७४** ले **विवाह भए पनि नफर्किने पूर्ण समान अंश हक** दियो।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Muluki Civil Code, 2074 BS — Chapter 10 (Partition / Secs. 205–207)',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1091',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Criminal Law — Penology',
    topicId: 'LAW-CRM',
    topic: 'Muluki Criminal Code, 2074 BS — Non-Derogable Prohibition of Death Penalty & Six Punishments',
    subtopicId: 'LAW-CRM-25',
    subtopic: 'Article 16(2) Ban on Capital Punishment, Life Imprisonment (`25 Yrs` vs Full Natural Life `6 Offenses`)',
    question:
      'Consistent with **Article 16(2) of the Constitution** (*no law providing for the death penalty*), how does Nepal’s **Muluki Criminal Code, 2074 BS (`Section 40–42`)** structure **imprisonment for life** vs **aggravated lifetime imprisonment**?',
    questionNe:
      'मृत्युदण्ड निषेध गर्ने संविधानको **धारा १६(२)** अनुरूप **मुलुकी अपराध संहिता, २०७४ (`दफा ४०–४२`)** ले **जन्मकैद** र **जीवित रहेसम्म कैद (आजीवन कैद)** लाई कसरी विभाजन गरेको छ?',
    options: [
      {
        key: 'A',
        text: 'Capital punishment by hanging remains legal for treason and drug smuggling',
        textNe: 'राजद्रोह र लागूऔषध मुद्दामा फाँसीको सजाय अझै कायम छ',
      },
      {
        key: 'B',
        text: 'Ordinary Life Imprisonment (`जन्मकैद`) equals exactly 5 years with automatic release after 1 year',
        textNe: 'सामान्य जन्मकैद भन्नाले ५ वर्ष कैदलाई मानिन्छ',
      },
      {
        key: 'C',
        text: 'Judges may impose unlimited corporal whipping or confiscation of ancestral family homes as criminal sentences',
        textNe: 'अपराध संहिताले कोर्रा हान्ने र सम्पूर्ण परिवारको घरजग्गा सर्वस्वहरण गर्ने सजाय राखेको छ',
      },
      {
        key: 'D',
        text: 'Lists **6 statutory punishments** (*imprisonment, fine, both, community service/reform home, compensation, probation/suspended sentence*); sets standard **Life Imprisonment (`जन्मकैद`) at 25 years** (`Sec. 42` — raised from old 20 yrs), while reserving **Imprisonment Until Natural Death (`जीवित रहेसम्म कैद`, `Sec. 41`)** strictly for **6 ultra-heinous crimes** (*cruel murder by torture, hijacking causing death, abduction+murder, mass poisoning/beverage fatality, genocide, and rape+murder*)',
        textNe: 'ऐनले ६ प्रकारका सजाय व्यवस्था गरी सामान्य **जन्मकैद (`दफा ४२`) २५ वर्ष** तोकेको छ (पहिले २० वर्ष थियो); अनि **दफा ४१** अन्तर्गत **६ वटा जघन्यतम अपराध** (*क्रूर यातना/निर्मम हत्या, वायुयान अपहरण गरी ज्यान लिएको, अपहरण/शरीरबन्धक गरी हत्या, सर्वसाधारणको पेय/खाद्यमा विष हाली ज्यान लिएको, जातिहत्या, र जबर्जस्ती करणी गरी हत्या*) मा मात्र **कैदी जीवित रहेसम्म कैद (Natural Life)** हुने व्यवस्था छ',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'High-yield penal reform trivia: **Old Muluki Ain** capped *Sarbaswa sahit Janma Kaid* at **20 years**; **Criminal Code 2074** raised standard **`Janma Kaid` (`Sec. 42`) to `25 years`**, abolished *Sarbaswa* (total ancestral confiscation hurting innocent families), and introduced **Natural-Life Imprisonment (`Sec. 41`)** for the **6 gravest offenses**!',
    explanationNe:
      'याद राख्नुहोस्: पुरानो २० वर्षे जन्मकैदलाई संहिता २०७४ ले **२५ वर्ष (`दफा ४२`)** बनायो र **६ जघन्य कसुर (`दफा ४१`)** मा **जीवित रहेसम्म कैद** तोक्यो।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Muluki Criminal Code, 2074 BS (Sections 40, 41, 42)',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1092',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Intellectual Property Law',
    topicId: 'LAW-COM',
    topic: 'Copyright Act, 2059 BS — Automatic Protection, Economic vs Moral Rights & 50-Year Term',
    subtopicId: 'LAW-COM-29',
    subtopic: 'Berne Convention Standards (No Mandatory Registration), Fair Use & Author’s Lifetime + 50 Years',
    question:
      'In conformity with the **Berne Convention** and TRIPS, what protection does Nepal’s **Copyright Act, 2059 BS** grant to literary, artistic, musical, and computer software creations?',
    questionNe:
      '**प्रतिलिपि अधिकार ऐन, २०५९** ले साहित्यिक, कलात्मक, साङ्गीतिक तथा कम्प्युटर सफ्टवेयर सिर्जनालाई कस्तो सुरक्षा र समयसीमा प्रदान गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'Protection exists **automatically upon creation without mandatory government registration** (`Sec. 5`); covers **Economic Rights** (*reproduction, translation, adaptation, distribution — generally protected for the **author’s lifetime plus 50 years** [25 yrs for photography/applied art]*) AND **inalienable Moral Rights** (*attribution & integrity*); while allowing **Fair Use** (*private study, classroom teaching, news reporting, criticism*)',
        textNe: 'सिर्जना सिर्जिएको क्षणदेखि नै **दर्ता नगरी स्वतः प्रतिलिपि अधिकार प्राप्त (`दफा ५`)** हुन्छ; यसले **आर्थिक अधिकार** (*प्रकाशन, अनुवाद, वितरण — सामान्यतया **स्रष्टाको जीवनकाल र मृत्युपछि ५० वर्ष** सम्म*) तथा हस्तान्तरण नहुने **नैतिक अधिकार** (*नाम उल्लेख र विकृति रोक*) दिन्छ भने **अध्ययन, शिक्षण, समाचार र समीक्षा (Fair Use)** मा सीमित छुट दिइएको छ',
      },
      {
        key: 'B',
        text: 'Any poem or software without paid government registration becomes instant public property stolen legally by anyone',
        textNe: 'सरकारी कार्यालयमा शुल्क तिरेर दर्ता नगरेका कविता वा सफ्टवेयर कसैले पनि चोर्न पाउँछ',
      },
      {
        key: 'C',
        text: 'Copyright lasts only 2 years and excludes computer programs completely',
        textNe: 'प्रतिलिपि अधिकार केवल २ वर्ष मात्र रहन्छ र कम्प्युटर सफ्टवेयर यसमा पर्दैन',
      },
      {
        key: 'D',
        text: 'Authors may sell away their moral right of authorship attribution so a buyer can claim to have written the novel',
        textNe: 'लेखकले आफ्नो नैतिक अधिकार बेचेर अरूलाई नै मूल लेखक बन्न दिनुपर्दछ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Contrast **Copyright (`No registration required`, Berne automatic protection, `Life + 50 yrs` in Nepal)** against **Industrial Property (`Patent, Design, Trademark` — registration strictly required to acquire rights!)**. Remember **Section 3(2)** also bars copyright on raw **ideas, concepts, mathematical methods, and official court/statute texts**!',
    explanationNe:
      '**प्रतिलिपि अधिकार दर्ताबिनै स्वतः प्राप्त हुन्छ** (`जीवनकाल + ५० वर्ष`, फोटोग्राफी/व्यावहारिक कलामा २५ वर्ष); तर **प्याटेन्ट, डिजाइन र ट्रेडमार्कमा दर्ता अनिवार्य** हुन्छ!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Copyright Act, 2059 BS (Sections 3–16)',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1093',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Industrial Property Law',
    topicId: 'LAW-COM',
    topic: 'Patent, Design and Trademark Act, 2022 BS — Protection Durations & Territoriality',
    subtopicId: 'LAW-COM-30',
    subtopic: '7-Year Patent (Max 2 Renewals = 21 Yrs), 5-Year Design (15 Yrs) & 7-Year Perpetual Trademark',
    question:
      'Registered at the **Department of Industry**, what statutory initial protection periods and renewal caps currently govern **Patents, Industrial Designs, and Trademarks** under Nepal’s **Patent, Design and Trademark Act, 2022 BS**?',
    questionNe:
      'उद्योग विभागमा दर्ता हुने **प्याटेन्ट, डिजाइन र ट्रेडमार्क ऐन, २०२२** बमोजिम नेपालमा **प्याटेन्ट, डिजाइन र ट्रेडमार्क** को सुरु अवधि र नवीकरण सीमा क्रमशः कति–कति छ?',
    options: [
      {
        key: 'A',
        text: 'Patents last forever while Trademarks expire permanently after 5 years',
        textNe: 'प्याटेन्ट अनन्तकालसम्म र ट्रेडमार्क ५ वर्षमै सधैँका लागि समाप्त हुन्छ',
      },
      {
        key: 'B',
        text: '**Patent**: **7 years** from registration, renewable **at most twice for 7 years each** (**21 years max**); **Industrial Design**: **5 years**, renewable **at most twice for 5 years each** (**15 years max**); **Trademark**: **7 years**, renewable **indefinitely** for successive 7-year periods',
        textNe: '**प्याटेन्ट**: दर्ता मितिले **७ वर्ष** (*अधिकतम २ पटक ७–७ वर्ष थपी **जम्मा २१ वर्ष***); **डिजाइन**: **५ वर्ष** (*अधिकतम २ पटक ५–५ वर्ष थपी **जम्मा १५ वर्ष***); र **ट्रेडमार्क**: **७ वर्ष** (*अनि **असीमित पटक** ७–७ वर्षमा नवीकरण गर्न सकिने*)',
      },
      {
        key: 'C',
        text: 'Design lasts 50 years and Patents cannot be renewed even once',
        textNe: 'डिजाइन ५० वर्ष चल्छ र प्याटेन्ट एकपटक पनि नवीकरण हुँदैन',
      },
      {
        key: 'D',
        text: 'A foreign trademark registered only in London automatically blocks domestic registrations in Nepal without local filing',
        textNe: 'लन्डनमा मात्र दर्ता भएको ट्रेडमार्कले नेपालमा स्थानीय दर्ताबिनै स्वतः एकाधिकार पाउँछ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Classic PSC numerical table: **Patent = `7 + 7 + 7 = 21 yrs`**; **Design = `5 + 5 + 5 = 15 yrs`**; **Trademark = `7 yrs × ∞` (perpetual as long as renewed & used!)**. Note a trademark unused continuously for **1 year** without valid excuse faces cancellation (`Sec. 18C`)!',
    explanationNe:
      'याद राख्नुहोस्: **प्याटेन्ट = `७×३ = २१ वर्ष`**, **डिजाइन = `५×३ = १५ वर्ष`**, **ट्रेडमार्क = `७ वर्ष` (नवीकरण भएसम्म अनन्त)**!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Patent, Design and Trademark Act, 2022 BS (Sections 8, 14, 18)',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1094',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Jurisprudence & Legal Theory',
    topicId: 'LAW-JUR',
    topic: 'Sociological School (Roscoe Pound) vs American Legal Realism (Oliver Wendell Holmes Jr.)',
    subtopicId: 'LAW-JUR-23',
    subtopic: '“Law as Social Engineering” Balancing Competing Interests vs “Prophecies of What Courts Will Do”',
    question:
      'In modern **Jurisprudence**, which pairing accurately distinguishes **Roscoe Pound’s Sociological Jurisprudence** from **Oliver Wendell Holmes Jr.’s American Legal Realism**?',
    questionNe:
      'आधुनिक **विधिशास्त्र** मा **रस्को पाउन्ड (Roscoe Pound) को समाजशास्त्रीय सम्प्रदाय** र **ओलिभर वेन्डेल होम्स (Oliver Wendell Holmes Jr.) को अमेरिकी यथार्थवाद** बीचको सही पहिचान कुन हो?',
    options: [
      {
        key: 'A',
        text: 'Both Pound and Holmes held that law is purely unchanging divine revelation from ancient scripture',
        textNe: 'दुवैले कानुनलाई अपरिवर्तनीय दैवी धर्मशास्त्र मात्र मानेका छन्',
      },
      {
        key: 'B',
        text: 'Holmes defined law strictly as parliamentary statutes without judicial discretion',
        textNe: 'होम्सले कानुन केवल संसदीय ऐन हो, न्यायाधीशको निर्णयमा निर्भर हुँदैन भने',
      },
      {
        key: 'C',
        text: '**Roscoe Pound** viewed law as **“Social Engineering”** — harmonizing competing **Individual, Public, and Social Interests** with minimum friction/waste (*distinguishing “law in books” from “law in action”*); **O.W. Holmes Jr.** launched **American Legal Realism** declaring *"The life of the law has not been logic: it has been experience"* and defining law famously as ***"the prophecies of what the courts will do in fact"*** (*looking through the "Bad Man" lens*)',
        textNe: '**रस्को पाउन्ड** ले कानुनलाई **“सामाजिक इन्जिनियरिङ (Social Engineering)”** मान्दै व्यक्तिगत, सार्वजनिक र सामाजिक हितबीच न्यूनतम घर्षणमा सन्तुलन मिलाउने साधन बताए; तर **O.W. होम्स जुनियर** ले *“कानुनको जीवन तर्क होइन अनुभव हो”* र कानुन भनेको **“वास्तवमा अदालतले के फैसला गर्छ भन्ने भविष्यवाणी मात्र हो”** (*Bad Man Theory*) भनी **यथार्थवादी सम्प्रदाय** को जग बसाले',
      },
      {
        key: 'D',
        text: 'Roscoe Pound founded the Historical School asserting Volksgeist grows silently like language',
        textNe: 'पाउन्डले Volksgeist मा आधारित ऐतिहासिक सम्प्रदाय स्थापना गरे',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Four Schools contrast cheat-sheet: **Analytical/Positivism** (*Austin/Hart/Kelsen* — law as posited rules); **Natural Law** (*Aquinas/Fuller* — law tied to morality); **Historical** (*Savigny — Volksgeist*); **Sociological** (*Pound — Social Engineering*); **Realist** (*Holmes/Llewellyn/Frank — judge-made law in action*).',
    explanationNe:
      'पाँच सम्प्रदाय सार: **प्रत्यक्षवाद** (अस्टिन/हार्ट/केल्सेन), **प्राकृतिक** (फुलर), **ऐतिहासिक** (स्याभिनी — Volksgeist), **समाजशास्त्रीय** (पाउन्ड — Social Engineering), र **यथार्थवादी** (होम्स/फ्र्याङ्क)।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Dias / Lloyd’s Introduction to Jurisprudence — Sociological & Realist Schools',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1095',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'International Humanitarian Law (IHL)',
    topicId: 'LAW-JUR',
    topic: '1949 Geneva Conventions & Core IHL Principles — Distinction, Proportionality & Hors de Combat',
    subtopicId: 'LAW-JUR-24',
    subtopic: 'Protecting Civilians, Wounded/Captured Combatants & Common Article 3 Minimum Rules',
    question:
      'In **International Humanitarian Law (*jus in bello*)** codified across the **Four Geneva Conventions of 1949** (*to which Nepal is a State Party*) and their **1977 Additional Protocols**, what do the cardinal principles of **Distinction**, **Proportionality**, and ***Hors de Combat*** require during armed conflict?',
    questionNe:
      'नेपाल समेत पक्ष राष्ट्र रहेको **१९४९ का चार जेनेभा महासन्धि** र **अन्तर्राष्ट्रिय मानवीय कानुन (IHL)** का तीन आधारभूत सिद्धान्त — **भेद (Distinction), आनुपातिकता (Proportionality) र *Hors de Combat*** — ले सशस्त्र द्वन्द्वमा के अनिवार्य गर्दछन्?',
    options: [
      {
        key: 'A',
        text: 'Any side fighting a "just war" is automatically exempt from all laws protecting civilians or hospitals',
        textNe: '“न्यायोचित युद्ध” लड्ने पक्षलाई अस्पताल र सर्वसाधारणमाथि आक्रमण गर्न छुट हुन्छ',
      },
      {
        key: 'B',
        text: 'Captured soldiers and wounded fighters may be executed immediately without quarter',
        textNe: 'घाइते वा आत्मसमर्पण गरेका लडाकुलाई तुरुन्त मृत्युदण्ड दिन मिल्दछ',
      },
      {
        key: 'C',
        text: 'Common Article 3 applies only to outer-space warfare and never to internal conflicts',
        textNe: 'साझा धारा ३ आन्तरिक सशस्त्र द्वन्द्वमा कहिल्यै लागू हुँदैन',
      },
      {
        key: 'D',
        text: '**Distinction** compels parties **always to distinguish civilians/civilian objects from military combatants/objectives** (*banning indiscriminate attacks*); **Proportionality** forbids attacks expected to cause **excessive incidental civilian harm relative to concrete military advantage**; and ***Hors de Combat*** guarantees humane protection (*no murder, torture, or execution*) for wounded, sick, shipwrecked, or **surrendered/captured persons (`Common Article 3`)**',
        textNe: '**भेद (Distinction)** ले सधैँ **सर्वसाधारण/नागरिक संरचना र सैन्य लक्ष्यबीच स्पष्ट फरक छुट्याउन** बाध्य पार्छ; **आनुपातिकता (Proportionality)** ले प्रत्यक्ष सैन्य लाभको तुलनामा **अत्यधिक नागरिक क्षति हुने आक्रमण निषेध** गर्दछ; र ***Hors de Combat*** (लडाइँबाट बाहिरिएका घाइते, बिरामी, आत्मसमर्पण गरेका वा युद्धबन्दी) लाई **साझा धारा ३** बमोजिम मानवीय व्यवहार सुनिश्चित गर्दछ',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Memorize **Four 1949 Geneva Conventions**: **GC I** (*Wounded & sick land forces*), **GC II** (*Wounded/shipwrecked at sea*), **GC III** (*Prisoners of War — POWs*), **GC IV** (*Protection of Civilians*), linked by **Common Article 3** (*minimum humanitarian baseline even in non-international armed conflicts*!).',
    explanationNe:
      '१९४९ का ४ जेनेभा महासन्धि: **पहिलो** (स्थल घाइते/बिरामी), **दोस्रो** (समुद्री), **तेस्रो** (युद्धबन्दी — POW), **चौथो** (सर्वसाधारण नागरिक सुरक्षा) र **साझा धारा ३** (गैर–अन्तर्राष्ट्रिय द्वन्द्वमा समेत न्यूनतम मानवता)!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'ICRC — Four Geneva Conventions of 1949 & Customary IHL Rules',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
];

export const EXTRA_BATCH47_PLANNING_AND_IQ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'PSC-PLN-1166',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Macroeconomics & Fiscal Policy',
    topicId: 'PLN-ECO',
    topic: 'Keynesian Multipliers — Government Spending (`1/(1−MPC)`), Tax (`−MPC/(1−MPC)`) & Balanced Budget (`= 1`)',
    subtopicId: 'PLN-ECO-78',
    subtopic: 'Computing Net Output Expansion From Equal Increases in Government Purchases and Lump-Sum Taxes',
    question:
      'In a simple closed Keynesian economy with **Marginal Propensity to Consume (`MPC = 0.75`)** and lump-sum taxation, if the government increases public spending **`ΔG` by NPR 100 billion** AND simultaneously raises **lump-sum taxes `ΔT` by NPR 100 billion** (*keeping the budget deficit unchanged*), what is the **net change in equilibrium GDP (`ΔY`)**?',
    questionNe:
      'बन्द केन्सियन अर्थतन्त्रमा **सीमान्त उपभोग प्रवृत्ति (`MPC = 0.75`)** हुँदा सरकारले **सरकारी खर्च (`ΔG`) रु. १०० अर्ब** ले बढाएर सोही बराबर **एकमुष्ट कर (`ΔT`) पनि रु. १०० अर्ब** ले बढाएमा (*सन्तुलित बजेट*) सन्तुलित कुल गार्हस्थ्य उत्पादन (**`ΔY`**) कतिले परिवर्तन हुन्छ?',
    options: [
      {
        key: 'A',
        text: '**Increases by NPR 100 billion** (Balanced Budget Multiplier = `4 + (−3) = 1`)',
        textNe: '**रु. १०० अर्बले वृद्धि हुन्छ** (सन्तुलित बजेट गुणक = `४ + (−३) = १`)',
      },
      {
        key: 'B',
        text: 'Net change is zero (NPR 0) because spending and taxes cancel completely',
        textNe: 'खर्च र कर बराबर भएकाले आयमा परिवर्तन शून्य (०) हुन्छ',
      },
      {
        key: 'C',
        text: 'Increases by NPR 400 billion',
        textNe: 'रु. ४०० अर्बले वृद्धि हुन्छ',
      },
      {
        key: 'D',
        text: 'Decreases by NPR 300 billion',
        textNe: 'रु. ३०० अर्बले घट्दछ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Verify mathematically: Spending Multiplier = `1 / (1 − 0.75) = 4`, adding `+4 × 100 = +400`. Tax Multiplier = `−MPC / (1 − MPC) = −0.75 / 0.25 = −3`, subtracting `−3 × 100 = −300`. Net **`ΔY = +400 − 300 = +NPR 100 billion`**! Why? Because `ΔG` enters GDP 100% in round 1, whereas taxpayers only cut round-1 consumption by `75%` (`25%` came out of saving!).',
    explanationNe:
      'खर्च गुणक = `1/(1−0.75) = 4` (`+४००`) र कर गुणक = `−0.75/0.25 = −3` (`−३००`), त्यसैले खुद वृद्धि = **`+१०० अर्ब`** (सन्तुलित बजेट गुणक सधैँ **`1`** हुन्छ)।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Mankiw / Dornbusch & Fischer — Keynesian Fiscal Multiplier Analysis',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
  {
    id: 'PSC-PLN-1167',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Microeconomics — Consumer Theory',
    topicId: 'PLN-ECO',
    topic: 'Normal, Inferior & Giffen Goods — Income Effect vs Substitution Effect (Slutsky/Hicks)',
    subtopicId: 'PLN-ECO-79',
    subtopic: 'Why All Giffen Goods Are Inferior Goods, Yet Not All Inferior Goods Are Giffen Goods',
    question:
      'Using **Hicksian/Slutsky price decomposition** into **Substitution Effect (`SE`)** and **Income Effect (`IE`)**, which condition strictly produces a rare upward-sloping **Giffen Good** demand curve when its price rises?',
    questionNe:
      'मूल्य परिवर्तनलाई **प्रतिस्थापन प्रभाव (`SE`)** र **आय प्रभाव (`IE`)** मा विभाजन गर्दा कस्तो विशेष अवस्थामा दुर्लभ **गिफेन वस्तु (Giffen Good)** को माग वक्र माथितिर ढल्केको (**मूल्य बढ्दा माग पनि बढ्ने**) हुन्छ?',
    options: [
      {
        key: 'A',
        text: 'Whenever a normal luxury good exhibits a positive substitution effect',
        textNe: 'सामान्य विलासी वस्तुमा धनात्मक प्रतिस्थापन प्रभाव देखिँदा',
      },
      {
        key: 'B',
        text: 'The good must be **strongly inferior** (*negative income effect: falling real income raises staple consumption*) **AND the negative Income Effect must dominate in magnitude over the always-negative Substitution Effect (`|IE| > |SE|`)** — making **every Giffen good an inferior good**, though ordinary inferior goods (`|SE| > |IE|`) still obey the downward Law of Demand',
        textNe: 'वस्तु **अत्यन्त निकृष्ट (Strongly Inferior)** हुनैपर्छ (*मूल्य बढेर वास्तविक आय घट्दा त्यस वस्तुको उपभोग बढ्ने*) र त्यसको **नकारात्मक आय प्रभाव (`IE`) सधैँ नकारात्मक रहने प्रतिस्थापन प्रभाव (`SE`) भन्दा परिमाणमा ठूलो (`|IE| > |SE|`)** हुँदा समग्र माग वक्र धनात्मक बन्दछ — तसर्थ **सबै गिफेन वस्तु निकृष्ट हुन्, तर सबै निकृष्ट वस्तु गिफेन होइनन्**',
      },
      {
        key: 'C',
        text: 'Whenever a status prestige luxury rises in price to signal wealth (Veblen snob effect)',
        textNe: 'केवल धनाढ्यको प्रतिष्ठा देखाउन मूल्य बढ्दा माग बढ्ने Veblen वस्तु हुँदा',
      },
      {
        key: 'D',
        text: 'Whenever Marginal Utility rises infinitely at zero price',
        textNe: 'शून्य मूल्यमा सीमान्त उपयोगिता अनन्त हुँदा',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Sharp microeconomics distinction: **Giffen Good** (*staple food in extreme poverty—income effect overpowers substitution effect!*) vs **Veblen Good** (*snob/prestige luxury—e.g., designer watches/diamonds driven by conspicuous status rather than inferior-good income constraint!*).',
    explanationNe:
      'सूक्ष्म अन्तर: **गिफेन वस्तु** = गरिबी/निकृष्ट वस्तुमा आय प्रभावले प्रतिस्थापन प्रभावलाई जित्नु; **भेब्लेन वस्तु** = उच्च प्रतिष्ठा/विलासिता देखाउने मनोवैज्ञानिक माग!',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Varian — Intermediate Microeconomics (Slutsky Equation & Giffen Goods)',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
  {
    id: 'PSC-PLN-1168',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Information Economics & Market Failure',
    topicId: 'PLN-ECO',
    topic: 'Asymmetric Information — Adverse Selection (Akerlof) vs Moral Hazard (Hidden Action)',
    subtopicId: 'PLN-ECO-80',
    subtopic: 'Pre-Contractual Screening/Signaling vs Post-Contractual Monitoring/Deductibles in Insurance & Banking',
    question:
      'In public health insurance, banking, and procurement tenders, how do **Adverse Selection (*Hidden Characteristics*)** and **Moral Hazard (*Hidden Action*)** differ, and what market/regulatory mechanisms mitigate each?',
    questionNe:
      'स्वास्थ्य बीमा, बैंकिङ कर्जा र खरिद ठेक्कामा देखिने **असमान सूचना (Asymmetric Information)** का दुई समस्या — **प्रतिकूल छनोट (Adverse Selection)** र **नैतिक जोखिम (Moral Hazard)** — बीचको फरक र समाधान उपाय के हुन्?',
    options: [
      {
        key: 'A',
        text: 'Both terms refer solely to natural disasters hitting agricultural crops',
        textNe: 'दुवै शब्द कृषि बालीमा आउने प्राकृतिक प्रकोपका नाम मात्र हुन्',
      },
      {
        key: 'B',
        text: 'Moral Hazard occurs strictly before signing a contract while Adverse Selection happens years after contract expiry',
        textNe: 'नैतिक जोखिम सम्झौता हुनुभन्दा अगाडि र प्रतिकूल छनोट सम्झौता सकिएपछि मात्र आउँछ',
      },
      {
        key: 'C',
        text: '**Adverse Selection** occurs **pre-contract** when hidden risk leads high-risk individuals/bad quality ("Lemons") to crowd out low-risk pools (*mitigated by **universal mandatory insurance, KYC/credit bureaus, & Spence education signaling***); **Moral Hazard** occurs **post-contract** when insulation from loss induces riskier behavior/lower effort (*mitigated by **deductibles, co-payments, collateral, & performance audits***)',
        textNe: '**प्रतिकूल छनोट (Adverse Selection)** सम्झौता हुनु **अगावै** लुकेको जोखिम/गुणस्तरका कारण (*Akerlof को Lemons मोडल*) उच्च जोखिमवालाले मात्र बीमा/बजार ढाक्नु हो (*जसलाई **अनिवार्य सार्वजनिक बीमा, क्रेडिट ब्युरो र सिग्नलिङ** बाट घटाइन्छ*); **नैतिक जोखिम (Moral Hazard)** सम्झौता **भइसकेपछि** जोखिमको भार अरूले बेहोर्ने हुँदा पक्षले लापरबाही गर्नु हो (*जसलाई **को–पेमेन्ट, धितो, डिडक्टिबल र निगरानी** बाट नियन्त्रण गरिन्छ*)',
      },
      {
        key: 'D',
        text: 'Deductibles and collateral eliminate zero risk incentives and encourage reckless borrowing',
        textNe: 'धितो र को–पेमेन्टले लापरबाहीपूर्ण ऋण व्यवहारलाई झन् प्रोत्साहन गर्दछ',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Remember **Nobel 2001 Trio** (**George Akerlof**, **Michael Spence**, **Joseph Stiglitz**): Akerlof (*Market for Lemons* — **Adverse Selection**), Spence (**Market Signaling**), Stiglitz (**Screening**). Timing cheat-code: **Adverse Selection = BEFORE contract**; **Moral Hazard = AFTER contract**!',
    explanationNe:
      'सजिलो सम्झना सूत्र: **Adverse Selection = सम्झौताअघि** (लुकेको गुणस्तर — *Akerlof*); **Moral Hazard = सम्झौतापछि** (लुकेको व्यवहार — बीमा/बैंक बेलआउट पछिको लापरबाही)।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Akerlof, Spence & Stiglitz — Information Economics & Public Policy',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
  {
    id: 'PSC-PLN-1169',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Fiscal Policy & Public Debt',
    topicId: 'PLN-ECO',
    topic: 'Ricardian Equivalence Hypothesis vs Keynesian Deficit Stimulus',
    subtopicId: 'PLN-ECO-81',
    subtopic: 'Why Forward-Looking Households Save Debt-Financed Tax Cuts Expecting Future Tax Hikes',
    question:
      'Under **Robert Barro’s Ricardian Equivalence Hypothesis**, why might a government’s **bond-financed tax cut** (*holding government spending `G` constant*) fail to stimulate private consumption or aggregate demand?',
    questionNe:
      'रोबर्ट ब्यारोको **रिकार्डियन समतुल्यता परिकल्पना (Ricardian Equivalence)** अनुसार सरकारी खर्च स्थिर राखी **ऋणपत्र जारी गरेर कर घटाइँदा** निजी उपभोग र समग्र माग किन नबढ्न सक्दछ?',
    options: [
      {
        key: 'A',
        text: 'Because central banks confiscate all private household savings accounts immediately',
        textNe: 'केन्द्रीय बैंकले सबै घरपरिवारको बचत खाता तत्काल जफत गर्ने भएकाले',
      },
      {
        key: 'B',
        text: 'Because households immediately double luxury imports whenever tax rates fall',
        textNe: 'कर घट्नासाथ घरपरिवारले विलासी आयात दोब्बर बनाउने भएकाले',
      },
      {
        key: 'C',
        text: 'Because bond issuance forces wages to rise instantaneously by 50%',
        textNe: 'ऋणपत्र निष्कासनले ज्याला तुरुन्त ५०% बढाउने भएकाले',
      },
      {
        key: 'D',
        text: 'Forward-looking taxpayers recognize that today’s **debt-financed tax cut merely defers taxation to the future** (*with interest*); therefore, rather than spending the tax windfall, households **save 100% of the tax cut** to pay future tax bills (*leaving national saving and aggregate demand unchanged*)',
        textNe: 'भविष्यदर्शी करदाताले आज ऋण लिएर गरिएको **कर कटौतीको भार भोलि ब्याजसहित उच्च करका रूपमा तिर्नुपर्ने** बुझ्दछन्; तसर्थ अतिरिक्त खर्च गर्नुको सट्टा घरपरिवारले त्यो कर बचत रकम भविष्यको कर तिर्न **शतप्रतिशत बचत** राख्दछन् र समग्र माग तथा राष्ट्रिय बचतमा कुनै वृद्धि हुँदैन',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'In reality, **Ricardian Equivalence fails partially** in developing economies like Nepal because of **liquidity/borrowing constraints** (*credit-constrained households spend tax cuts immediately!*), **myopia**, and **finite horizons**—leaving a real Keynesian short-run boost alongside crowding-out risk.',
    explanationNe:
      'यद्यपि विकासशील देशमा **तरलता/ऋण पहुँच अभाव (Liquidity Constraints)** का कारण जनताले कर छुटको केही अंश तुरुन्त खर्च गर्ने हुँदा व्यवहारमा रिकार्डियन समतुल्यता आंशिक रूपमा मात्र लागू हुन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Barro (1974) / Mankiw Macroeconomics — Public Debt & Ricardian Equivalence',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
  {
    id: 'PSC-PLN-1170',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Development Economics — Inequality Metrics',
    topicId: 'PLN-ECO',
    topic: 'Lorenz Curve, Gini Coefficient (`G = A/(A+B)`) & Palma Ratio',
    subtopicId: 'PLN-ECO-82',
    subtopic: 'Why Gini Fails Tail-Sensitivity & How Palma Ratio Compares Top 10% vs Bottom 40% Shares',
    question:
      'When analyzing income distribution in national development plans, how are the **Lorenz Curve / Gini Coefficient** defined, and what distributional insight does the **Palma Ratio** add?',
    questionNe:
      'विकास योजनामा आय असमानता मापन गर्दा **लोरेन्ज वक्र (Lorenz Curve) / गिनी गुणक (Gini Coefficient)** कसरी नापिन्छ, र **पाल्मा अनुपात (Palma Ratio)** ले कुन अतिरिक्त तथ्य उजागर गर्दछ?',
    options: [
      {
        key: 'A',
        text: '**Gini = `A / (A + B)`** (*area between the `45°` Line of Perfect Equality and Lorenz Curve divided by the total area beneath the `45°` line — ranging from **`0` (perfect equality) to `1` (maximum inequality)**; Nepal ~0.30*); because Gini is oversensitive to middle-class shifts, the **Palma Ratio** directly divides the **income share of the richest 10% by the poorest 40%** to spotlight tail inequality',
        textNe: '**गिनी गुणक = `A / (A + B)`** (*४५° पूर्ण समानता रेखा र लोरेन्ज वक्रबीचको क्षेत्रफल ÷ ४५° रेखामुनि रहेको कुल क्षेत्रफल — मान **`०` (पूर्ण समानता) देखि `१` (पूर्ण असमानता)** सम्म हुन्छ*); गिनी मध्य–वर्गमा बढी संवेदनशील हुने हुँदा **पाल्मा अनुपात (Palma Ratio)** ले **शीर्ष १०% धनाढ्यको आय हिस्सालाई तल्लो ४०% गरिबको आय हिस्साले भाग** गरी चरम असमानता देखाउँछ',
      },
      {
        key: 'B',
        text: 'Gini = 1 represents absolute equality where everyone earns identical wages',
        textNe: 'गिनी गुणक १ हुनु भनेको सबैको आम्दानी बराबर (पूर्ण समानता) हुनु हो',
      },
      {
        key: 'C',
        text: 'Palma Ratio divides total national GDP by total forest cover area',
        textNe: 'पाल्मा अनुपातले कुल गार्हस्थ्य उत्पादनलाई कुल वन क्षेत्रफलले भाग गर्दछ',
      },
      {
        key: 'D',
        text: 'The Lorenz Curve bends above the 45-degree diagonal whenever inequality rises',
        textNe: 'असमानता बढ्दा लोरेन्ज वक्र ४५° रेखाभन्दा माथितिर ढल्कन्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Why does **Palma Ratio (`Top 10% / Bottom 40%`)** work so well empirically? Economist Gabriel Palma showed the **"middle 50%" (deciles 5–9)** remarkably captures `~50%` of gross national income across nearly all countries—so real distributional conflict happens between the **Top 10%** and **Bottom 40%**! (`Palma ≤ 1` in SDG 10 targets!).',
    explanationNe:
      'पाल्मा अनुपात = `शीर्ष १०% को आय ÷ तल्लो ४०% को आय`; मध्यम ५०% वर्गको हिस्सा धेरै देशमा करिब आधा स्थिर रहने हुँदा धनी र गरिबबीचको वास्तविक खाडल पाल्मा अनुपातले छर्लङ्ग देखाउँछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Todaro & Smith — Economic Development / UNDP Inequality Indicators',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
  {
    id: 'PSC-PLN-1171',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Management & Organization Theory',
    topicId: 'PLN-ADM',
    topic: 'Elton Mayo’s Hawthorne Studies & Human Relations Movement vs Taylor Scientific Management',
    subtopicId: 'PLN-ADM-54',
    subtopic: 'Discovery of Informal Group Norms, Social Recognition & Hawthorne Effect in Productivity',
    question:
      'What paradigm shift did **Elton Mayo’s Hawthorne Experiments (`1924–1932`)** trigger against **Frederick W. Taylor’s Scientific Management**?',
    questionNe:
      'फ्रेडरिक टेलरको वैज्ञानिक व्यवस्थापनविरुद्ध **एल्टन मेयो (Elton Mayo) का हर्थोर्न प्रयोगहरू (`१९२४–१९३२`)** ले सङ्गठनात्मक व्यवहारमा कस्तो वैचारिक क्रान्ति ल्याए?',
    options: [
      {
        key: 'A',
        text: 'They proved workers are strictly isolated "economic machines" motivated solely by piece-rate pay and brighter lightbulbs',
        textNe: 'श्रमिक केवल पैसा र बत्तीको उज्यालोले चल्ने यान्त्रिक मानव मात्र हुन् भन्ने प्रमाणित गरे',
      },
      {
        key: 'B',
        text: 'Contrary to Taylor’s purely mechanical time-and-motion incentives, Mayo revealed that **workers are social beings governed by informal group norms, supervisory empathy, recognition, and belonging** — showing productivity jumped even when lighting dimmed simply because **observed groups felt valued and consulted** (*launching the **Human Relations Movement***)',
        textNe: 'टेलरको यान्त्रिक समय–गति र आर्थिक लोभ मात्र मान्ने दृष्टिकोणविपरीत मेयोले श्रमिकहरू **सामाजिक प्राणी** भएकाले **अनौपचारिक समूह मान्यता, पर्यवेक्षकको सहानुभूति, सम्मान र अपनत्व** ले उत्पादकत्वमा निर्णायक असर पार्ने देखाए — बत्ती घटाउँदासमेत ध्यान र परामर्श पाउँदा उत्पादन बढ्यो (**मानव सम्बन्ध आन्दोलन / Hawthorne Effect**)',
      },
      {
        key: 'C',
        text: 'They concluded informal employee peer groups must be outlawed inside factories',
        textNe: 'तिनले कारखानाभित्र अनौपचारिक समूह पूर्ण निषेध गर्नुपर्ने निष्कर्ष निकाले',
      },
      {
        key: 'D',
        text: 'They introduced Zero-Based Budgeting and Gantt Charts as lighting metrics',
        textNe: 'तिनले प्रकाश मापन गर्न ZBB र ग्यान्ट चार्ट प्रविधिको आविष्कार गरे',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Remember **4 Stages of Hawthorne**: **Illumination Experiment** → **Relay Assembly Test Room** → **Mass Interviewing Program** → **Bank Wiring Observation Room** (*where informal group output norms penalized "rate-busters" even when bonus pay offered more money!*).',
    explanationNe:
      'हर्थोर्न प्रयोगका ४ चरण (*विशेष गरी Bank Wiring Room*) ले **अनौपचारिक सङ्गठन र सामाजिक मान्यता** पैसाभन्दा शक्तिशाली हुन सक्ने प्रमाणित गर्दै **Human Relations Theory** जन्मायो।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Koontz & Weihrich — Essentials of Management (Hawthorne Studies)',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
  {
    id: 'PSC-PLN-1172',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Leadership & Management',
    topicId: 'PLN-ADM',
    topic: 'Blake & Mouton’s Managerial Grid — `(9,9)` Team vs `(9,1)` Authority vs `(1,9)` Country Club',
    subtopicId: 'PLN-ADM-55',
    subtopic: 'Two Orthogonal Axes: Concern for Production (1–9) & Concern for People (1–9)',
    question:
      'On **Blake and Mouton’s Managerial (Leadership) Grid** (*rated 1–9 on Concern for People vs Concern for Production*), which style pairing is completely accurate?',
    questionNe:
      '**ब्लेक र माउटन (Blake & Mouton) को व्यवस्थापकीय ग्रिड** मा **उत्पादनप्रतिको चासो (X-अक्ष)** र **मानिसप्रतिको चासो (Y-अक्ष)** का आधारमा कुन नेतृत्व शैलीको जोडा सही छ?',
    options: [
      {
        key: 'A',
        text: '`(1,9)` is Authoritarian Taskmaster; `(9,1)` is Country Club',
        textNe: '`(१,९)` निरङ्कुश कार्य–केन्द्रित र `(९,१)` कन्ट्री क्लब शैली हो',
      },
      {
        key: 'B',
        text: '`(1,1)` is ideal Team Management maximizing both results and morale',
        textNe: '`(१,१)` उच्च नतिजा र मनोबल दुवै दिने आदर्श टोली व्यवस्थापन हो',
      },
      {
        key: 'C',
        text: '**`(1,1)` Impoverished** (*minimum effort on both*); **`(9,1)` Authority–Compliance** (*high task efficiency, minimal people empathy*); **`(1,9)` Country Club** (*cozy harmony, low output push*); **`(5,5)` Middle-of-the-Road** (*mediocre compromise*); **`(9,9)` Team Management** (*peak trust, shared purpose & high productivity*)',
        textNe: '**`(१,१)` कमजोर/निर्धन (Impoverished)** (*दुवैमा न्यूनतम चासो*); **`(९,१)` अधिकार–आज्ञापालन (Authority–Compliance)** (*उत्पादन उच्च, मानव चासो न्यून*); **`(१,९)` कन्ट्री क्लब** (*मित्रवत् वातावरण, नतिजामा कम जोड*); **`(५,५)` मध्यमार्गी (Middle-of-the-Road)**; र **`(९,९)` टोली व्यवस्थापन (Team Management)** (*उच्च विश्वास र उच्च कार्यदक्षता — सर्वोत्कृष्ट मानिने*)',
      },
      {
        key: 'D',
        text: 'The Managerial Grid assumes concern for people and concern for results are permanently mutually exclusive',
        textNe: 'यो ग्रिडले मानिसप्रति चासो र उत्पादनप्रति चासो कहिल्यै एकसाथ रहन नसक्ने मान्दछ',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Notice the **first coordinate `(x, y)`** = **Production (`x`)**, **second** = **People (`y`)**! Unlike situational contingency models (*Fiedler, Hersey–Blanchard*), Blake & Mouton argued **`(9,9)` Team Management** is almost universally optimal.',
    explanationNe:
      'पहिलो अङ्क **उत्पादन (`x`)** र दोस्रो अङ्क **मानिस (`y`)** हो — त्यसैले **`(९,९)` Team Management** सर्वोत्कृष्ट र **`(१,१)` Impoverished** सर्वाधिक कमजोर शैली मानिन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Blake & Mouton — The Managerial Grid / Organizational Leadership',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
  {
    id: 'PSC-PLN-1173',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Quality & Operations Management',
    topicId: 'PLN-ADM',
    topic: 'Deming’s PDCA Cycle & Kaizen Continuous Improvement in Public Service Delivery',
    subtopicId: 'PLN-ADM-56',
    subtopic: 'Shifting From Post-Failure Inspection to Systemic Process Prevention & Citizen-Defined Quality',
    question:
      'When applying **W. Edwards Deming’s Total Quality Management (TQM)** and **PDCA (`Plan–Do–Check–Act`)** alongside Japanese **Kaizen** inside Nepali public offices, what core operational philosophy drives reform?',
    questionNe:
      'नेपालका सरकारी कार्यालयको सेवा प्रवाह सुधार्न **डेमिङ (W. Edwards Deming) को TQM / PDCA चक्र** र जापानी **काइजेन (Kaizen)** लागू गर्दा कुन आधारभूत दर्शन अपनाइन्छ?',
    options: [
      {
        key: 'A',
        text: 'Waiting until audit disasters happen, blaming frontline clerks, and avoiding incremental improvements',
        textNe: 'गल्ती भइसकेपछि तल्ला कर्मचारीलाई मात्र दोष दिएर साना सुधार रोक्ने दर्शन',
      },
      {
        key: 'B',
        text: 'Treating quality purely as inspecting rejected files after citizens have already waited weeks',
        textNe: 'हप्तौँ ढिलाइ भइसकेपछि फाइल छान्नुलाई मात्र गुणस्तर मान्ने',
      },
      {
        key: 'C',
        text: 'Eliminating employee training entirely because Deming opposed worker empowerment',
        textNe: 'कर्मचारी तालिम र सहभागिता पूर्ण रूपमा बन्द गर्ने',
      },
      {
        key: 'D',
        text: 'Building quality **upstream into every workflow (`>85%` defects stem from broken systems, not bad staff)** via continuous **`Plan–Do–Check–Act (PDCA)`** iteration, **Kaizen** (*small, daily, employee-driven workflow improvements like 5S office organization*), and measuring performance strictly by **citizen/user satisfaction**',
        textNe: 'सेवा समाप्त भएपछि होइन **कार्यप्रणालीकै प्रत्येक चरणमा गुणस्तर निर्माण गर्ने** (*८५% भन्दा बढी त्रुटि व्यक्तिको होइन प्रणालीको दोष हुन्छ*), निरन्तर **`Plan–Do–Check–Act (PDCA)`** चक्र, कर्मचारीकै पहलमा दैनिक साना सुधार गर्ने **Kaizen (र 5S कार्यस्थल व्यवस्थापन)** तथा **नागरिक सन्तुष्टि** लाई गुणस्तरको कसी मान्ने दर्शन',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Remember **Deming’s famous 85/15 rule** (systems cause most errors, not frontline workers) and **PDCA** (*also called Shewhart–Deming cycle*). **Kaizen** (*"change for the better"*) + **5S (`Seiri, Seiton, Seiso, Seiketsu, Shitsuke`)** are widely adopted in Nepal’s model Ward/Land Revenue/Hospital service reforms!',
    explanationNe:
      'डेमिङको **८५/१५ नियम** (धेरै त्रुटि प्रणालीगत कमजोरीले हुन्छ), **PDCA चक्र**, र जापानी **Kaizen + 5S** विधिहरू नेपालका नमूना सरकारी कार्यालय सुधारमा लोकप्रिय छन्।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Deming — Out of the Crisis (TQM & PDCA) / Kaizen Institute Public Sector',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
  {
    id: 'PSC-PLN-1174',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Infrastructure Finance & PPPs',
    topicId: 'PLN-PRJ',
    topic: 'Public–Private Partnership (PPP) Models — BOT vs BOOT vs BLT & Optimal Risk Allocation',
    subtopicId: 'PLN-PRJ-29',
    subtopic: 'Assigning Construction/Demand/Force-Majeure Risks to the Party Best Able to Manage Them',
    question:
      'Under Nepal’s **Public–Private Partnership and Investment Act, 2075 BS**, what foundational **risk-allocation rule** governs PPP contracts, and how does **BOOT** differ from **BOT**?',
    questionNe:
      '**सार्वजनिक–निजी साझेदारी तथा लगानी ऐन, २०७५** अन्तर्गत PPP आयोजनामा **जोखिम बाँडफाँटको आधारभूत सिद्धान्त** के हो र **BOT** तथा **BOOT** मोडेलबीच के भिन्नता छ?',
    options: [
      {
        key: 'A',
        text: 'Allocate **each project risk to whichever partner (public or private) can control or absorb it at lowest cost** (*e.g., private handles design/construction/O&M efficiency; government handles land acquisition, political/regulatory/tariff stability*); in **BOT**, the concessionaire builds and operates the asset without necessarily holding formal legal title before hand-back, whereas in **BOOT (`Build–Own–Operate–Transfer`)** the private developer explicitly **retains legal ownership during the concession term** before transferring back to the State',
        textNe: 'प्रत्येक **जोखिमलाई न्यूनतम लागतमा व्यवस्थापन र वहन गर्न सक्षम पक्ष** लाई सुम्पिने (*निर्माण/सञ्चालन दक्षता निजीलाई; जग्गा प्राप्ति/नीतिगत स्थिरता सरकारलाई*); **BOT** मा निजी पक्षले निर्माण गरी सञ्चालन अवधिभर राजस्व उठाएर सरकारलाई बुझाउँछ भने **BOOT (`Build–Own–Operate–Transfer`)** मा रियायत अवधिभर परियोजनाको **कानुनी स्वामित्व (Ownership) समेत निजी विकासकर्तामै** रही अन्त्यमा राज्यलाई हस्तान्तरण गरिन्छ',
      },
      {
        key: 'B',
        text: 'Government absorbs 100% of construction cost overruns and guarantees guaranteed profit regardless of private mismanagement',
        textNe: 'निजी ठेकेदारको लापरबाही भए पनि लागत वृद्धि र नाफाको शतप्रतिशत जोखिम सरकारले बेहोर्छ',
      },
      {
        key: 'C',
        text: 'In BOOT, the State can never regain ownership of a hydropower plant after 35 years',
        textNe: 'BOOT मा ३५ वर्षपछि पनि राज्यले आयोजनाको स्वामित्व कहिल्यै फिर्ता पाउँदैन',
      },
      {
        key: 'D',
        text: 'PPP eliminates private financing completely and relies solely on municipal tax cash',
        textNe: 'PPP ले निजी पुँजी पूर्ण निषेध गरी स्थानीय करबाट मात्र निर्माण गर्दछ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Recall major Nepali hydropower examples (*Electricity Act 2049 & IBN PPPIA 2075*): **Upper Karnali & Arun III** operate on **BOOT** (`25–30 yr` commercial operation after COD, then **free hand-over to Government of Nepal** in healthy running condition!).',
    explanationNe:
      'अरुण तेस्रो र माथिल्लो कर्णाली जस्ता ठूला जलविद्युत् आयोजना **BOOT** मोडेलमा छन् जहाँ निश्चित सञ्चालन अवधिपछि आयोजना **निःशुल्क नेपाल सरकारलाई हस्तान्तरण** हुन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'World Bank PPP Reference Guide / PPPIA 2075 BS Nepal',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
  {
    id: 'PSC-PLN-1175',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Project Planning & M&E',
    topicId: 'PLN-PRJ',
    topic: 'Logical Framework Approach (LFA / Logframe) — Vertical & Horizontal Logic',
    subtopicId: 'PLN-PRJ-30',
    subtopic: 'If-And-Then Causal Chain Across Activities → Outputs → Purpose → Goal With OVIs & Assumptions',
    question:
      'Widely mandated across Nepal’s National Planning Commission and donor-assisted projects, how do **Vertical Logic** and **Horizontal Logic** operate inside a standard **4×4 Logical Framework (Logframe) Matrix**?',
    questionNe:
      'राष्ट्रिय योजना आयोग र विकास आयोजनामा प्रयोग गरिने **४×४ लजिकल फ्रेमवर्क (Logframe)** म्याट्रिक्समा **ठाडो तर्क (Vertical Logic)** र **तेर्सो तर्क (Horizontal Logic)** ले कसरी काम गर्दछन्?',
    options: [
      {
        key: 'A',
        text: 'Vertical logic lists employee salaries while horizontal logic ranks party manifesto slogans',
        textNe: 'ठाडो तर्कले कर्मचारी तलब र तेर्सो तर्कले चुनावी नारा देखाउँछ',
      },
      {
        key: 'B',
        text: '**Vertical Logic** (*bottom-up **`IF–AND–THEN` causal chain***): *IF* **Activities** execute *AND* external **Assumptions** hold → **Outputs** occur → **Purpose (Outcome)** is achieved → contributing to long-term **Goal (Impact)**; **Horizontal Logic** links every row’s objective to **Objectively Verifiable Indicators (OVIs — SMART metrics)** and **Means of Verification (MoVs — data sources)**',
        textNe: '**ठाडो तर्क (`Vertical Logic`)** ले तलबाट माथि **`IF–AND–THEN` कार्यकारण शृङ्खला** जोड्छ (*यदि **Activities** सम्पन्न भए **र** बाह्य **Assumptions** कायम रहे → **Outputs** → **Purpose** → दीर्घकालीन **Goal** हासिल हुन्छ*); **तेर्सो तर्क (`Horizontal Logic`)** ले प्रत्येक तहको लक्ष्यलाई वस्तुनिष्ठ सूचक (**OVI**) र प्रमाण स्रोत (**MoV**) सँग जोड्दछ',
      },
      {
        key: 'C',
        text: 'Assumptions are internal activities directly executed and controlled 100% by the project manager',
        textNe: 'मान्यता (Assumptions) भन्नाले आयोजना प्रमुखले शतप्रतिशत नियन्त्रण गर्ने आन्तरिक क्रियाकलाप हुन्',
      },
      {
        key: 'D',
        text: 'Goal represents short-term daily receipts while Activities represent 25-year national impacts',
        textNe: 'Goal ले दैनिक बिल र Activities ले २५ वर्षे राष्ट्रिय प्रभाव जनाउँछ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Never confuse **Rows (`Goal, Purpose, Outputs, Activities`)** with **Columns (`Narrative Summary, OVIs, MoVs, Assumptions`)**! Remember the golden Logframe rule: **Assumptions live OUTSIDE direct project control** (e.g., *monsoon stability, global fuel price stability*)—if an assumption becomes a "killer assumption", redesign the project!',
    explanationNe:
      'Logframe ४ पङ्क्ति (**Goal, Purpose, Outputs, Activities**) र ४ स्तम्भ (**विवरण, सूचक OVI, स्रोत MoV, बाह्य मान्यता Assumptions**) बाट बनेको हुन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'NPC Results-Based Management & Logframe Project Monitoring Manual',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
  {
    id: 'PSC-PLN-1176',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'Quantitative Aptitude — Mixtures',
    topicId: 'PLN-IQ',
    topic: 'Ratio Inversion by Adding Pure Water (`2:1` to `1:2`)',
    subtopicId: 'PLN-IQ-145',
    subtopic: 'Keeping Milk Constant at 40 L While Scaling Water Volume',
    question:
      'A **60-liter** vessel contains milk and water in the ratio **`2 : 1`**. How many liters of **pure water** must be added so that the resulting ratio of milk to water becomes **`1 : 2`**?',
    questionNe:
      '**६० लिटर** मिश्रणमा दूध र पानीको अनुपात **`२ : १`** छ। दूध र पानीको नयाँ अनुपात **`१ : २`** बनाउन त्यसमा थप **कति लिटर पानी** मिसाउनुपर्दछ?',
    options: [
      { key: 'A', text: '30 liters', textNe: '३० लिटर' },
      { key: 'B', text: '40 liters', textNe: '४० लिटर' },
      { key: 'C', text: '**60 liters**', textNe: '**६० लिटर**' },
      { key: 'D', text: '80 liters', textNe: '८० लिटर' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Initial milk = `60 × (2 / 3) = 40 L`; initial water = `20 L`. Adding `x` liters of water keeps milk fixed at `40 L`: `40 / (20 + x) = 1 / 2` → `20 + x = 80` → **`x = 60 liters`** (`40 : 80 = 1 : 2`).',
    explanationNe:
      'सुरुमा दूध = `४० लि.` र पानी = `२० लि.`। `x` लि. पानी थप्दा `40 / (20 + x) = 1 / 2` → `20 + x = 80` → **`x = ६० लिटर`**।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC Quantitative Aptitude — Ratio, Proportion & Mixtures',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
  {
    id: 'PSC-PLN-1177',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'Quantitative Aptitude — Profit & Loss',
    topicId: 'PLN-IQ',
    topic: 'Markup Followed by Cash Discount (`+40%` Markup, `25%` Discount)',
    subtopicId: 'PLN-IQ-146',
    subtopic: 'Computing Net Selling Price Percentage Over Cost Price',
    question:
      'A merchant marks goods **40% above cost price**, and then grants customers a **25% discount** on the marked price. What is the merchant’s **net profit or loss percentage**?',
    questionNe:
      'एक व्यापारीले वस्तुको लागत मूल्यभन्दा **४०% बढी अङ्कित मूल्य (Marked Price)** तोकेर त्यसमा ग्राहकलाई **२५% छुट** दिन्छन् भने उनलाई खुद **कति प्रतिशत नाफा वा नोक्सान** हुन्छ?',
    options: [
      { key: 'A', text: '15% profit', textNe: '१५% नाफा' },
      { key: 'B', text: '5% loss', textNe: '५% नोक्सान' },
      { key: 'C', text: '10% profit', textNe: '१०% नाफा' },
      { key: 'D', text: '**5% profit**', textNe: '**५% नाफा**' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Set `CP = 100` → `MP = 140`. Discount = `25% of 140 = 35` → `SP = 140 − 35 = 105`. Net gain = `(105 − 100) / 100 = 5% profit`! Shortcut: `a + b + (ab/100) = 40 − 25 − 1000/100 = +5%`.',
    explanationNe:
      '`CP = १००` मान्दा `MP = १४०`, २५% छुट = `३५`, तसर्थ `SP = १४० − ३५ = १०५` → **`५% नाफा`**।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC Quantitative Aptitude — Markup, Discount & Profit',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
  {
    id: 'PSC-PLN-1178',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'Quantitative Aptitude — Time & Work',
    topicId: 'PLN-IQ',
    topic: 'Alternating-Day Work Assignment (`A` in 12 Days, `B` in 18 Days)',
    subtopicId: 'PLN-IQ-147',
    subtopic: 'Computing Exact Completion Day Including Fractional Final Shift',
    question:
      '**A** alone can complete an audit assignment in **12 days**, and **B** alone in **18 days**. If they work on **alternate days starting with A** (*A on Day 1, B on Day 2, A on Day 3, ...*), in how many days will the whole job be finished?',
    questionNe:
      '**A** ले एक्लै एउटा काम **१२ दिनमा** र **B** ले एक्लै सोही काम **१८ दिनमा** सक्छन्। यदि **A बाट सुरु गरी** उनीहरूले एक–एक दिन **बिराएर (पालैपालो)** काम गरेमा पूरै काम कति दिनमा समाप्त हुन्छ?',
    options: [
      { key: 'A', text: '**`14⅓` days (`14 days 8 hours`)**', textNe: '**`१४⅓` दिन (`१४ दिन ८ घण्टा`)**' },
      { key: 'B', text: '`14½` days', textNe: '`१४½` दिन' },
      { key: 'C', text: '15 days', textNe: '१५ दिन' },
      { key: 'D', text: '13⅔ days', textNe: '१३⅔ दिन' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Total work = `LCM(12, 18) = 36` units (`A = 3/day`, `B = 2/day`). Each `2-day` cycle completes `3 + 2 = 5` units. After **`7` cycles (`14 days`)**, `7 × 5 = 35` units are done, leaving `1` unit. On Day 15 (`A`’s turn at `3 units/day`), `1` unit takes `1/3` day → **`14⅓` days** (`43/3` days).',
    explanationNe:
      'कुल काम `LCM(12,18) = ३६` एकाइ (`A = ३`, `B = २`)। २ दिनको एक चक्रमा `५` एकाइ सकिन्छ। ७ चक्र (`१४ दिन`) मा `३५` एकाइ सकिएपछि बाँकी `१` एकाइ A ले `१/३` दिनमा सक्छ → **`१४⅓` दिन**।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC Quantitative Aptitude — Alternating Time & Work',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
  {
    id: 'PSC-PLN-1179',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'Numerical Reasoning — Number Series',
    topicId: 'PLN-IQ',
    topic: 'Geometric-Difference & Recurrence Number Series (`2a + 2`)',
    subtopicId: 'PLN-IQ-148',
    subtopic: 'Extending Sequence 3, 8, 18, 38, 78, ?',
    question:
      'Identify the exact missing term replacing `?` in the number series:\n**`3, 8, 18, 38, 78, ?`**',
    questionNe:
      'तलको सङ्ख्या शृङ्खलामा प्रश्नवाचक चिह्न **`?`** को स्थानमा आउने सही सङ्ख्या कुन हो?\n**`3, 8, 18, 38, 78, ?`**',
    options: [
      { key: 'A', text: '148', textNe: '१४८' },
      { key: 'B', text: '**158**', textNe: '**१५८**' },
      { key: 'C', text: '162', textNe: '१६२' },
      { key: 'D', text: '138', textNe: '१३८' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Consecutive differences double (`+5, +10, +20, +40`), so next difference is `+80` → `78 + 80 = 158`. Equivalently, each term follows **`T_{n+1} = 2T_n + 2`** → `2(78) + 2 = 158`.',
    explanationNe:
      'अन्तर दोब्बर हुँदै गएको छ (`+५, +१०, +२०, +४०, +८०`) वा सूत्र `२ × अघिल्लो + २`: `२×७८ + २ = १५८`।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC Mental Ability — Number Series Patterns',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
  {
    id: 'PSC-PLN-1180',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'Logical Reasoning — Order & Ranking',
    topicId: 'PLN-IQ',
    topic: 'Position Interchange Ranking Formula (`Left_new + Right_old − 1`)',
    subtopicId: 'PLN-IQ-149',
    subtopic: 'Computing Total Row Headcount After Swapping Positions',
    question:
      'In a row of applicants facing North, **Ramesh is 15th from the left** and **Sita is 19th from the right**. When they **interchange positions**, Ramesh becomes **23rd from the left**. How many **total applicants** are standing in the row?',
    questionNe:
      'उत्तर फर्किएको आवेदकहरूको पङ्क्तिमा **रमेश बायाँबाट १५औँ** र **सीता दायाँबाट १९औँ** स्थानमा छन्। आपसमा **स्थान साटासाट गर्दा** रमेश **बायाँबाट २३औँ** बन्न पुग्दछन् भने सो पङ्क्तिमा **जम्मा कति आवेदक** छन्?',
    options: [
      { key: 'A', text: '42', textNe: '४२' },
      { key: 'B', text: '34', textNe: '३४' },
      { key: 'C', text: '**41**', textNe: '**४१**' },
      { key: 'D', text: '33', textNe: '३३' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Ramesh’s *new* spot is Sita’s *original* spot, which is simultaneously **`23rd` from the left** AND **`19th` from the right**. Total = `23 + 19 − 1 = 41` applicants.',
    explanationNe:
      'रमेशको नयाँ स्थान नै सीताको पुरानो स्थान हो, जुन **बायाँबाट २३औँ र दायाँबाट १९औँ** हो → जम्मा = `२३ + १९ − १ = ४१` जना।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC Analytical Reasoning — Ranking & Position Interchange',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
  {
    id: 'PSC-PLN-1181',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'Deductive Logic — Syllogisms',
    topicId: 'PLN-IQ',
    topic: 'Three-Statement Categorical Syllogism Evaluation',
    subtopicId: 'PLN-IQ-150',
    subtopic: 'Distinguishing Necessary Overlap From Undetermined Subsets',
    question:
      'Assuming the statements below are unconditionally true, decide which conclusion(s) **logically follow**:\n**Statements**:\n1. All files are encrypted.\n2. Some encrypted items are backups.\n3. No backup is public.\n**Conclusions**:\nI. Some files are backups.\nII. Some encrypted items are not public.',
    questionNe:
      'तलका कथनहरूलाई सत्य मानी कुन निष्कर्ष तार्किक रूपमा निस्कन्छ छान्नुहोस्:\n**कथनहरू**:\n१. सबै फाइलहरू इन्क्रिप्टेड छन्।\n२. केही इन्क्रिप्टेड वस्तुहरू ब्याकअप हुन्।\n३. कुनै पनि ब्याकअप सार्वजनिक (Public) होइन।\n**निष्कर्षहरू**:\nI. केही फाइलहरू ब्याकअप हुन्।\nII. केही इन्क्रिप्टेड वस्तुहरू सार्वजनिक होइनन्।',
    options: [
      { key: 'A', text: 'Only Conclusion I follows', textNe: 'निष्कर्ष I मात्र निस्कन्छ' },
      { key: 'B', text: 'Both Conclusions I and II follow', textNe: 'निष्कर्ष I र II दुवै निस्कन्छन्' },
      { key: 'C', text: 'Neither Conclusion I nor II follows', textNe: 'I र II कुनै पनि निस्कँदैनन्' },
      { key: 'D', text: '**Only Conclusion II follows**', textNe: '**निष्कर्ष II मात्र निस्कन्छ**' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'From (1) & (2), `Backups` overlaps `Encrypted`, so it may fall completely outside `Files`—thus **I does not necessarily follow**. However, the portion of `Encrypted` items that are `Backups` (*guaranteed non-empty by Statement 2*) cannot be `Public` (*by Statement 3*), making **Conclusion II 100% certain**!',
    explanationNe:
      'ब्याकअप भाग फाइल बाहिरका इन्क्रिप्टेड वस्तुमा पर्न सक्ने हुँदा निष्कर्ष I निश्चित छैन; तर ब्याकअप बनेका **ती केही इन्क्रिप्टेड वस्तु** कथन ३ अनुसार कहिल्यै सार्वजनिक हुन नसक्ने भएकाले **निष्कर्ष II मात्र सत्य** छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC Deductive Logic — Categorical Syllogisms',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
  {
    id: 'PSC-PLN-1182',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'Quantitative Aptitude — Averages',
    topicId: 'PLN-IQ',
    topic: 'Mean Shift Upon Adding One New Observation',
    subtopicId: 'PLN-IQ-151',
    subtopic: 'Computing Director’s Age From +1 Year Cohort Average Lift',
    question:
      'The average age of **24 staff members** in an office is **32 years**. When the **Director’s age** is included, the average age of the group rises by **1 year** (to **33 years**). How old is the **Director**?',
    questionNe:
      'एउटा कार्यालयका **२४ जना कर्मचारी** को औसत उमेर **३२ वर्ष** छ। **निर्देशकको उमेर** समेत जोड्दा समूहको औसत उमेर **१ वर्षले बढेर ३३ वर्ष** पुग्छ भने **निर्देशकको उमेर** कति वर्ष होला?',
    options: [
      { key: 'A', text: '**57 years**', textNe: '**५७ वर्ष**' },
      { key: 'B', text: '55 years', textNe: '५५ वर्ष' },
      { key: 'C', text: '56 years', textNe: '५६ वर्ष' },
      { key: 'D', text: '58 years', textNe: '५८ वर्ष' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Sum of 24 staff = `24 × 32 = 768`. New sum of 25 = `25 × 33 = 825`. Director = `825 − 768 = 57 years`. Mental shortcut: `old_avg + new_count × delta = 32 + 25(1) = 57`!',
    explanationNe:
      'कुल योगफल अन्तर = `(२५ × ३३) − (२४ × ३२) = ८२५ − ७६८ = ५७ वर्ष` (छोटो सूत्र: `३२ + २५×१ = ५७`)।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC Quantitative Aptitude — Averages & Cohort Shifts',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
  {
    id: 'PSC-PLN-1183',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'Mensuration & Geometry',
    topicId: 'PLN-IQ',
    topic: 'Cylinder Volume Invariance Under Inverse Quadratic Scaling (`r/2`, `4h`)',
    subtopicId: 'PLN-IQ-152',
    subtopic: 'Computing Percentage Change in V = πr²h When Radius Halves and Height Quadruples',
    question:
      'If the **base radius** of a solid right circular cylinder is **halved** (`r → r/2`) and its **height is quadrupled** (`h → 4h`), what happens to its **total volume** (`V = πr²h`)?',
    questionNe:
      'एउटा ठोस बेलना (Cylinder) को **आधारको अर्धव्यास आधा** (`r/2`) पारियो र **उचाइ चार गुणा** (`4h`) बनाइयो भने यसको **आयतन** मा कति परिवर्तन हुन्छ?',
    options: [
      { key: 'A', text: 'Doubles (+100%)', textNe: 'दोब्बर हुन्छ (+१००%)' },
      { key: 'B', text: '**Remains unchanged (`0%` change)**', textNe: '**अपरिवर्तित रहन्छ (`०%` परिवर्तन)**' },
      { key: 'C', text: 'Halves (−50%)', textNe: 'आधा घट्दछ (−५०%)' },
      { key: 'D', text: 'Increases by 400%', textNe: '४००% ले बढ्दछ' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      '`V_new = π · (r/2)² · (4h) = π · (r² / 4) · (4h) = πr²h = V_old`! Because volume scales **quadratically** in `r` (`(1/2)² = 1/4`) and **linearly** in `h` (`×4`), the two factors cancel out identically (`0%` change).',
    explanationNe:
      '`V_new = π(r/2)²(4h) = π(r²/4)(4h) = πr²h`, अर्थात् अर्धव्यासको वर्ग (`1/4`) र उचाइको चार गुणा (`×4`) आपसमा कटिएर आयतन **अपरिवर्तित (`०%`)** रहन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC Quantitative Aptitude — Geometry & Mensuration Scaling',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
  {
    id: 'PSC-PLN-1184',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'Probability',
    topicId: 'PLN-IQ',
    topic: 'Sampling Without Replacement (`Both Red` From `5R, 4B, 3G`)',
    subtopicId: 'PLN-IQ-153',
    subtopic: 'Applying C(5,2) / C(12,2) Hypergeometric Probability',
    question:
      'An urn contains **5 red**, **4 blue**, and **3 green** balls (**12 total**). If **two balls** are drawn randomly **without replacement**, what is the probability that **both balls are red**?',
    questionNe:
      'एउटा बाकसमा **५ रातो**, **४ नीलो** र **३ हरियो** (जम्मा **१२**) बल छन्। नराखीकन (Without replacement) एकैपटक **२ वटा बल** तान्दा **दुवै रातो पर्ने सम्भाव्यता (Probability)** कति हुन्छ?',
    options: [
      { key: 'A', text: '25 / 144', textNe: '२५ / १४४' },
      { key: 'B', text: '5 / 12', textNe: '५ / १२' },
      { key: 'C', text: '**5 / 33**', textNe: '**५ / ३३**' },
      { key: 'D', text: '1 / 6', textNe: '१ / ६' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Either multiply sequential odds without replacement: `(5 / 12) × (4 / 11) = 20 / 132 = 5 / 33`, OR divide combinations: `C(5, 2) / C(12, 2) = 10 / 66 = 5 / 33`.',
    explanationNe:
      'पहिलो रातो `(5/12)` × दोस्रो रातो `(4/11) = 20/132 = ५ / ३३` (वा `C(5,2)/C(12,2) = 10/66 = ५/३३`)।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC Quantitative Aptitude — Probability Without Replacement',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
  {
    id: 'PSC-PLN-1185',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'Analytical Puzzle — Circular Arrangement',
    topicId: 'PLN-IQ',
    topic: '6-Seat Circular Table Deduction Facing Center',
    subtopicId: 'PLN-IQ-154',
    subtopic: 'Determining the Person Opposite Q From Relative Neighbor & Exclusion Constraints',
    question:
      'Six officials — **P, Q, R, S, T, U** — sit around a circular conference table facing the center:\n• **P** sits **second to the right of Q**.\n• **R** is an immediate neighbor of both **P** and **T**.\n• **U** does **not** sit next to **P**.\nWho sits **directly opposite to Q**?',
    questionNe:
      '६ जना अधिकृत — **P, Q, R, S, T, U** — गोलाकार टेबलको केन्द्रतिर फर्केर बसेका छन्:\n• **P** चाहिँ **Q को दायाँ दोस्रो** स्थानमा छ।\n• **R** चाहिँ **P र T दुवैको तत्काल छिमेकी** हो।\n• **U** चाहिँ **P सँगै (छेउमा) बसेको छैन**।\nत्यसो भए **Q को ठीक विपरीत (सामुन्ने)** को बसेको छ?',
    options: [
      { key: 'A', text: 'P', textNe: 'P' },
      { key: 'B', text: 'T', textNe: 'T' },
      { key: 'C', text: 'U', textNe: 'U' },
      { key: 'D', text: '**R**', textNe: '**R**' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Number seats `0` to `5` going **counter-clockwise** (so right = `+1` when facing center). Put **`Q = 0`**, making **`P = 2`**. `R` neighbors `P(2)` and `T`: `R` cannot sit at `1` (because `T` would have to be `0=Q` or `2=P`), so **`R = 3`** and **`T = 4`**. Remaining spots `{1, 5}` go to `S` and `U`; since `U` is not next to `P(2)`, **`U = 5`** and **`S = 1`**. Opposite pairs are `(0↔3 = Q↔R)`, `(1↔4 = S↔T)`, `(2↔5 = P↔U)`. Thus **`R`** sits directly opposite **`Q`**!',
    explanationNe:
      'केन्द्रतिर फर्कँदा दायाँ क्रम `Q(0) → S(1) → P(2) → R(3) → T(4) → U(5)` बन्छ (`P` को छेउ `1` मा `U` नहुने भएकाले `U=5, S=1`; `R=1` मा `T` अटाउँदैन)। अतः `Q(0)` को ठीक विपरीत **`R(3)`** बसेको छ!',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'PSC Analytical Reasoning — Circular Seating Arrangements',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
];
