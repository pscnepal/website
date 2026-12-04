import type { QuizQuestion } from '../../types/assessment';

export const EXTRA_BATCH50_LAWS_QUESTIONS: QuizQuestion[] = [
  {
    id: 'PSC-LAW-1136',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Constitutional Law — Judicial Bodies',
    topicId: 'LAW-CON',
    topic: 'Judicial Council (`Art. 153`) & Judicial Service Commission (`Art. 154`) — Composition & Distinct Mandates',
    subtopicId: 'LAW-CON-120',
    subtopic: 'Supreme/High/District Judge Recommendations vs Gazetted Judicial Officer Exam Control',
    question:
      'Under **Articles 153 and 154 of the Constitution of Nepal**, how do the **Judicial Council (`न्याय परिषद्`)** and the **Judicial Service Commission (`न्याय सेवा आयोग`)** differ in **membership and constitutional responsibility**?',
    questionNe:
      'नेपालको संविधानको **धारा १५३ र १५४** बमोजिम **न्याय परिषद्** र **न्याय सेवा आयोग** को गठन तथा कार्यक्षेत्रबीचको मुख्य भेद कुन विकल्पमा **सही** छ?',
    options: [
      {
        key: 'A',
        text: '**Judicial Council (`Art. 153`, `5` members)**: **Chief Justice (Chair)**, **Federal Law Minister**, **Senior-most SC Justice**, plus **two jurists** (*one nominated by PM, one recommended by Nepal Bar Association*)—recommends **SC/High/District Judges’ appointments, transfers, discipline & corruption investigations**; **Judicial Service Commission (`Art. 154`, `5` members)**: **Chief Justice (Chair)**, **Federal Law Minister**, **Senior-most SC Justice**, **PSC Chairperson**, and **Attorney General**—recommends appointments/transfers/promotions & conducts exams (*jointly with PSC principles*) for **gazetted officers of Judicial Service** (*Justice, Law, Govt. Attorney groups*)',
        textNe: '**न्याय परिषद् (`धारा १५३`, `५` सदस्य)**: **प्रधानन्यायाधीश (अध्यक्ष)**, **सङ्घीय कानुनमन्त्री**, **सर्वोच्चका वरिष्ठतम न्यायाधीश**, र **२ कानुनविद्** (*प्रम सिफारिस १ + नेपाल बार सिफारिस १*) — **न्यायाधीशहरूको नियुक्ति, सरुवा, अनुशासन र कारबाही** सिफारिस गर्छ; **न्याय सेवा आयोग (`धारा १५४`, `५` सदस्य)**: **प्रधानन्यायाधीश (अध्यक्ष)**, **कानुनमन्त्री**, **वरिष्ठतम न्यायाधीश**, **लोक सेवा आयोग अध्यक्ष**, र **महान्यायाधिवक्ता** — **न्याय सेवाका राजपत्राङ्कित कर्मचारी** (*न्याय, कानुन, सरकारी वकिल*) को नियुक्ति/बढुवा/विभागीय कारबाही सिफारिस गर्दछ',
      },
      {
        key: 'B',
        text: 'Judicial Service Commission selects the Chief Justice while Judicial Council audits ministry tax ledgers',
        textNe: 'न्याय सेवा आयोगले प्रधानन्यायाधीश सिफारिस गर्छ र न्याय परिषद्ले कर लेखापरीक्षण गर्छ',
      },
      {
        key: 'C',
        text: 'Both bodies exclude the Chief Justice completely and are chaired by the Speaker of HoR',
        textNe: 'दुवै निकायमा प्रधानन्यायाधीश रहँदैनन् र सभामुखले अध्यक्षता गर्दछन्',
      },
      {
        key: 'D',
        text: 'District Court Judges are appointed strictly by Ward Chairs without Judicial Council exams',
        textNe: 'जिल्ला न्यायाधीशहरू वडाध्यक्षको सिफारिसमा न्याय परिषद्बिना नै नियुक्त हुन्छन्',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Compare the two **4th & 5th seats**: Both bodies share **CJ + Law Minister + Senior-most SC Justice** (`seats 1–3`). For **Judges (`Art. 153`)**, seats `4–5` are **PM’s jurist + Bar Association’s jurist**; for **Civil/Judicial Officers (`Art. 154`)**, seats `4–5` are **PSC Chair + Attorney General**! Remember **District Judges (`Art. 149`)** are ALSO filled via Judicial Council open/internal competitive exams (`20%/40%/40%`)!',
    explanationNe:
      'सजिलो तुलना सूत्र: दुवै आयोगमा सुरुका ३ सदस्य (**प्रन्या + कानुनमन्त्री + वरिष्ठतम न्यायाधीश**) समान छन्; चौथो र पाँचौँमा **न्याय परिषद्** मा **२ कानुनविद् (प्रम + बार)** र **न्याय सेवा आयोग** मा **लोक सेवा अध्यक्ष + महान्यायाधिवक्ता** रहन्छन्!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072 BS), Articles 149, 153 & 154',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1137',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Constitutional Law — Election Commission',
    topicId: 'LAW-CON',
    topic: 'Election Commission (`Arts. 245–247`) & Local Executive Qualifications (`Arts. 215–216`, Term `5 Years`)',
    subtopicId: 'LAW-CON-121',
    subtopic: 'Superintendence of Federal/Provincial/Local/Presidential Polls & Non-Extension Past 5-Year Term',
    question:
      'Under **Part 24 (Articles 245–247)** and **Part 17** of the Constitution of Nepal, which rules govern the **Election Commission** and **Local Level elections**?',
    questionNe:
      'नेपालको संविधानको **भाग २४ (`धारा २४५–२४७`)** र **भाग १७** अन्तर्गत **निर्वाचन आयोग** र **स्थानीय तह निर्वाचन** सम्बन्धी कुन व्यवस्था **सही** छ?',
    options: [
      {
        key: 'A',
        text: 'Election Commission supervises ONLY parliamentary elections while local ward polls are run by CDOs independently',
        textNe: 'निर्वाचन आयोगले सङ्घीय निर्वाचन मात्र हेर्छ र स्थानीय चुनाव प्रमुख जिल्ला अधिकारीले मात्र गराउँछन्',
      },
      {
        key: 'B',
        text: '**Election Commission (`Art. 245`)** comprises **Chief Election Commissioner + 4 Commissioners (`5` total, `6-yr term`, age `65`)**, holding plenary mandate to **conduct, supervise, direct & control Presidential, Federal, Provincial, Local & Referendum polls** (`voter threshold: 18 years`); and under **Arts. 215–216**, elected Local Executives hold a **fixed `5-year` term** (*candidates must be `21+` Nepali citizens enrolled in that local voter roll, barred from re-election as Mayor/Chair for **more than two consecutive terms***)',
        textNe: '**निर्वाचन आयोग (`धारा २४५`)** मा **प्रमुख आयुक्त र ४ आयुक्त (`कुल ५`, ६ वर्षे पदावधि, उमेर हद ६५)** रही **राष्ट्रपति, सङ्घीय, प्रादेशिक, स्थानीय र जनमतसङ्ग्रह** सबै निर्वाचनको सञ्चालन, रेखदेख, निर्देशन र नियन्त्रण गर्दछ (**१८ वर्ष उमेरका मतदाता**); र **धारा २१५–२१६** अनुसार स्थानीय जनप्रतिनिधिको **पदावधि `५ वर्ष`** (*उम्मेदवार उमेर **२१ वर्ष**, प्रमुख/अध्यक्ष पदमा **लगातार दुई कार्यकालभन्दा बढी** निर्वाचित हुन नपाइने*) छ',
      },
      {
        key: 'C',
        text: 'Municipal Mayors may serve five consecutive 5-year terms indefinitely under Art. 216(5)',
        textNe: 'नगर प्रमुख लगातार पाँच कार्यकालसम्म निर्वाचित हुन पाउने व्यवस्था धारा २१६ मा छ',
      },
      {
        key: 'D',
        text: 'Minimum voting age under Article 84(5) is 25 years for Federal and 16 years for Local polls',
        textNe: 'सङ्घीय मतदान उमेर २५ वर्ष र स्थानीय मतदान उमेर १६ वर्ष तोकिएको छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Memorize **Age Thresholds Across Tiers cleanly**: Voter = **18** (`Art. 84(5)`); Local Elected Representative = **21** (`Art. 215/216`); HoR & Provincial Assembly MP = **25** (`Art. 87/178`); National Assembly MP = **35** (`Art. 87`); President / Vice-President = **45** (`Art. 64`)!',
    explanationNe:
      'उमेर हद तालिका: मतदाता = **१८**, स्थानीय तह उम्मेदवार = **२१**, प्रतिनिधि/प्रदेश सभा = **२५**, राष्ट्रिय सभा = **३५**, राष्ट्रपति/उपराष्ट्रपति = **४५** वर्ष!',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072 BS), Articles 64, 87, 178, 215–216 & 245–247',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1138',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Constitutional Law — Public Audit',
    topicId: 'LAW-CON',
    topic: 'Auditor General of Nepal (`Arts. 240–241`) — `5` Audit Principles & Three-Tier Jurisdiction',
    subtopicId: 'LAW-CON-122',
    subtopic: 'Regularity, Economy, Efficiency, Effectiveness & Propriety Across 3 Governments + >50% SOEs',
    question:
      'Under **Articles 240–241** of the Constitution and the **Audit Act 2075 BS**, which **five guiding audit criteria (`औचित्य र ५ इ`)** govern the **Auditor General (`महालेखापरीक्षक`)** across all public entities?',
    questionNe:
      'संविधानको **धारा २४०–२४१** र **लेखापरीक्षण ऐन, २०७५** बमोजिम **महालेखापरीक्षक** ले सार्वजनिक निकायको लेखापरीक्षण गर्दा हेर्ने **पाँच मुख्य आधार (`५ सिद्धान्त`)** र क्षेत्राधिकार कुन विकल्पमा **सही** छ?',
    options: [
      {
        key: 'A',
        text: 'Auditor General audits strictly the Federal Finance Ministry only, excluding Provinces, Local Levels, Army & Judiciary',
        textNe: 'महालेखापरीक्षकले सङ्घीय अर्थ मन्त्रालयको मात्र लेखापरीक्षण गर्छ; प्रदेश, स्थानीय तह, सेना र अदालत हेर्दैन',
      },
      {
        key: 'B',
        text: 'Audits accounts of the **Office of President/Vice-President, Supreme Court, Federal Parliament, Provincial Assemblies & Governments, all 753 Local Levels, Constitutional Bodies, Army, Police**, AND corporate entities with **>50% government equity**—assessing **Regularity (`नियमितता`), Economy (`मितव्ययिता`), Efficiency (`कार्यदक्षता`), Effectiveness (`प्रभावकारिता`), and Propriety (`औचित्य`)**, before submitting annual reports to the President (and Governors for provinces) for **Public Accounts Committee (`सार्वजनिक लेखा समिति`)** scrutiny',
        textNe: '**राष्ट्रपति/उपराष्ट्रपति कार्यालय, सर्वोच्च अदालत, सङ्घीय र प्रदेश सरकार/सभा, ७५३ स्थानीय तह, संवैधानिक निकाय, सेना–प्रहरी** तथा **५०% भन्दा बढी सरकारी स्वामित्व भएका संस्था** को लेखापरीक्षण गरी **नियमितता, मितव्ययिता, कार्यदक्षता, प्रभावकारिता र औचित्य** जाँची राष्ट्रपति/प्रदेश प्रमुखमार्फत संसद्‌को **सार्वजनिक लेखा समिति** मा प्रतिवेदन पेस गरिन्छ',
      },
      {
        key: 'C',
        text: 'Auditor General holds Cabinet executive authority to imprison contractors directly without court trial',
        textNe: 'महालेखापरीक्षकले अदालती सुनुवाइबिनै ठेकेदारलाई सिधै जेल हाल्ने न्यायिक सजाय तोक्दछ',
      },
      {
        key: 'D',
        text: 'Private personal family grocery receipts are subject to mandatory Art. 241 OAG performance audits',
        textNe: 'नागरिकको निजी घरायसी किराना पसल खर्चमा समेत धारा २४१ को अनिवार्य लेखापरीक्षण लागु हुन्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Distinguish **Internal Audit (`आन्तरिक लेखापरीक्षण` — Financial Comptroller General Office `FCGO / मलेनिका`)** vs **Final External Audit (`अन्तिम लेखापरीक्षण` — Auditor General `OAG / महालेखापरीक्षक`, Art. 241)**! Note **OAG** is a **single constitutional head** (NOT a multi-member commission!), appointed for **6 years** (max age 65)!',
    explanationNe:
      'संस्थागत भेद: **आन्तरिक लेखापरीक्षण** = **महालेखा नियन्त्रक कार्यालय (`FCGO`)**; र **अन्तिम बाह्य लेखापरीक्षण** = स्वतन्त्र संवैधानिक **महालेखापरीक्षक (`OAG`, एकल प्रमुख, ६ वर्षे पदावधि)**!',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Constitution of Nepal Arts. 240–241 & Audit Act 2075 BS',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1139',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Fiscal Federalism — NNRFC',
    topicId: 'LAW-CON',
    topic: 'National Natural Resources & Fiscal Commission (`Arts. 250–251`) — Four Federal Transfers & Royalty Sharing',
    subtopicId: 'LAW-CON-123',
    subtopic: 'Equalization, Conditional, Matching (`समपूरक`) & Special Grants + Debt Ceilings',
    question:
      'Under **Article 251** of the Constitution and the **Inter-Governmental Fiscal Arrangement Act (`IGFA 2074`)**, what core fiscal federalism roles belong to the **National Natural Resources and Fiscal Commission (`NNRFC`)**?',
    questionNe:
      'संविधानको **धारा २५१** र **अन्तर–सरकारी वित्त व्यवस्थापन ऐन, २०७४** बमोजिम **राष्ट्रिय प्राकृतिक स्रोत तथा वित्त आयोग (`NNRFC`)** का मुख्य कार्यहरू कुन विकल्पमा **सही** छन्?',
    options: [
      {
        key: 'A',
        text: 'Determining exact bases & formulas for **Revenue Sharing** (*e.g., **VAT & Domestic Excise**: `70% Federal + 15% Provincial + 15% Local`; **Natural Resource Royalties** [Hydropower/Forests/Mines/Mountaineering]: `50% Federal + 25% Provincial + 25% Local`*) and **Fiscal Equalization Grants (`वित्तीय समानीकरण अनुदान`)**, advising on **Conditional, Matching (`समपूरक`), and Special Grants**, and setting **macroeconomic internal debt ceilings** for all three tiers',
        textNe: '**राजस्व बाँडफाँटको आधार/ढाँचा** (*जस्तै **VAT र आन्तरिक अन्तःशुल्क**: `७०% सङ्घ, १५% प्रदेश, १५% स्थानीय`; **प्राकृतिक स्रोत रोयल्टी**: `५०% सङ्घ, २५% प्रदेश, २५% स्थानीय`*) तथा **वित्तीय समानीकरण अनुदान** को सूत्र तय गर्ने, **सशर्त, समपूरक र विशेष अनुदान** मा सिफारिस गर्ने, र तीनै तहको **आन्तरिक ऋणको सीमा (`Debt Ceiling`)** निर्धारण गर्ने',
      },
      {
        key: 'B',
        text: 'Distributing 100% of VAT strictly to Kathmandu Metropolitan City without any provincial share',
        textNe: 'सम्पूर्ण भ्याट राजस्व प्रदेश वा अरू स्थानीय तहलाई नदिई काठमाडौँ महानगरलाई मात्र दिने सिफारिस गर्दछ',
      },
      {
        key: 'C',
        text: 'Collecting customs tariffs at Birgunj border and setting NRB overnight repo interest rates',
        textNe: 'वीरगन्ज भन्सार उठाउने र राष्ट्र बैंकको ब्याजदर तोक्ने काम वित्त आयोगले गर्दछ',
      },
      {
        key: 'D',
        text: 'Preventing provinces from ever receiving any hydropower or mountaineering royalty revenue',
        textNe: 'प्रदेश र स्थानीय तहले जलविद्युत् तथा पर्वतारोहण रोयल्टी कहिल्यै नपाउने व्यवस्था गर्दछ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Memorize **both `IGFA 2074` Revenue Splits**: (1) **VAT & Internal Excise (`Schedule 4`)**: **`70%` Federal / `15%` Province / `15%` Local**; (2) **Natural Resources Royalty (`Schedule 4` — Hydro, Mines, Forest, Mountaineering, Water)**: **`50%` Federal / `25%` Province / `25%` Local**! Plus know the **4 Grants (`Art. 60`)**: **Fiscal Equalization (`समानीकरण` — unconditional!), Conditional (`सशर्त`), Matching (`समपूरक`), Special (`विशेष`)**!',
    explanationNe:
      'अनिवार्य कण्ठस्थ अनुपात (**अन्तर–सरकारी वित्त ऐन २०७४**): **VAT/आन्तरिक अन्तःशुल्क** = `७० : १५ : १५`; **प्राकृतिक स्रोत रोयल्टी** = `५० : २५ : २५`; अनि **४ अनुदान** = *समानीकरण, सशर्त, समपूरक, विशेष*!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Constitution of Nepal Arts. 60 & 250–251; IGFA 2074 BS',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1140',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Constitutional Commissions',
    topicId: 'LAW-CON',
    topic: '`NHRC` (`Arts. 248–249`) vs Seven Thematic Inclusion Commissions (`Arts. 252–265`, 10-Year Review Clause)',
    subtopicId: 'LAW-CON-124',
    subtopic: 'Why `Art. 265` Requires Parliamentary Review of Thematic Commissions After 10 Years (While `NHRC` Is Permanent)',
    question:
      'Comparing **Part 25 (`NHRC`)** against **Part 27 (Articles 252–265 — Women, Dalit, Inclusion, Indigenous Nationalities, Madhesi, Tharu & Muslim Commissions)**, which constitutional distinction is **100% accurate**?',
    questionNe:
      'संविधानको **भाग २५ (`राष्ट्रिय मानवअधिकार आयोग`)** र **भाग २७ (`धारा २५२–२६५` — महिला, दलित, समावेशी, आदिवासी जनजाति, मधेसी, थारू र मुस्लिम आयोग)** बीचको कुन संवैधानिक भेद **शतप्रतिशत सही** छ?',
    options: [
      {
        key: 'A',
        text: 'Only the Muslim Commission has permanent A-status Paris Principles accreditation while NHRC expires automatically in 2082 BS',
        textNe: 'राष्ट्रिय मानवअधिकार आयोग १० वर्षमा स्वतः खारेज हुन्छ र मुस्लिम आयोग स्थायी रहन्छ',
      },
      {
        key: 'B',
        text: '**NHRC (`Arts. 248–249`, Chair + 4 members)** requires **former CJ or SC Justice as Chair**, enjoys permanent status with power to investigate human-rights abuses & recommend prosecutions/compensation; whereas the **seven thematic Commissions (`Arts. 252–264`, Chair + up to 4 members)** are subject to **Article 265**, mandating **Federal Parliament review 10 years after Constitution commencement (`after Asoj 2082 BS / 2025`)** to assess their continuation or restructuring',
        textNe: '**राष्ट्रिय मानवअधिकार आयोग (`धारा २४८–२४९`, अध्यक्ष + ४ सदस्य)** स्थायी संवैधानिक निकाय भई अध्यक्षमा पूर्वप्रधानन्यायाधीश वा सर्वोच्चका पूर्वन्यायाधीश रहने र मानवअधिकार उल्लङ्घनमा छानबिन/क्षतिपूर्ति सिफारिस गर्ने अधिकार राख्दछ; जबकि **भाग २७ का ७ आयोगहरू (`महिला, दलित, समावेशी, आदिवासी जनजाति, मधेसी, थारू, मुस्लिम`)** मा **धारा २६५** बमोजिम संविधान प्रारम्भ भएको **१० वर्ष पुगेपछि (`२०८२ असोजपछि`) सङ्घीय संसद्‌ले पुनरावलोकन** गर्ने प्रावधान छ',
      },
      {
        key: 'C',
        text: 'Article 265 automatically abolishes the Auditor General and Election Commission after 10 years',
        textNe: 'धारा २६५ ले १० वर्षपछि महालेखापरीक्षक र निर्वाचन आयोग स्वतः खारेज गर्दछ',
      },
      {
        key: 'D',
        text: 'NHRC is chaired strictly by the sitting Prime Minister and reports only to municipal wards',
        textNe: 'मानवअधिकार आयोगको अध्यक्षता बहालवाला प्रधानमन्त्रीले गर्दछन्',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'High-yield 2082 BS current-constitutional link! Because Nepal’s Constitution took effect **Asoj 3, 2072 BS (`Sept 20, 2015`)**, the **10-year constitutional milestone falls in Asoj 2082 BS (`Sept 2025`)**—triggering **Article 265** parliamentary review of the **7 Commissions in Part 27** (*Women, Dalit, Inclusion, Janajati, Madhesi, Tharu, Muslim*)!',
    explanationNe:
      'समसामयिक संवैधानिक सान्दर्भिकता: संविधान जारी मिति **२०७२ असोज ३** को ठीक १० वर्ष (**२०८२ असोज ३**) सँगै **धारा २६५** अनुसार भाग २७ का **७ आयोगहरूको संसदीय पुनरावलोकन** विषय महत्त्वपूर्ण बन्छ!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072 BS), Parts 25 & 27 (Articles 248–265)',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1141',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Administrative & Procurement Law',
    topicId: 'LAW-ADM',
    topic: 'Public Procurement Act `2063 BS` — Competitive Bidding, Bid/Performance Security & `PPMO` Blacklisting',
    subtopicId: 'LAW-ADM-25',
    subtopic: '`2–3%` Bid Bond, `5%` Performance Bond, Lowest Evaluated Substantially Responsive Bid & `1–3 Yr` Debarment',
    question:
      'Under Nepal’s **Public Procurement Act 2063 BS** and **Public Procurement Rules 2064 BS**, which sequence of **competitive bidding safeguards** protects taxpayer value for money?',
    questionNe:
      '**सार्वजनिक खरिद ऐन, २०६३** र **नियमावली, २०६४** बमोजिम प्रतिस्पर्धात्मक बोलपत्र प्रक्रियामा सार्वजनिक रकम जोगाउन राखिएका प्रमुख मापदण्डहरू कुन विकल्पमा **सही** छन्?',
    options: [
      {
        key: 'A',
        text: 'Default preference for **Open Competitive Bidding** (*with **Bid Security `2–3%`** of estimated cost* & **Performance Security `5%+`** for winning contracts), awarding to the **lowest evaluated substantially responsive bid** (`न्यूनतम मूल्याङ्कित सारभूत रूपमा प्रभावग्राही बोलपत्र` — *never blindly cheapest technically defective bid!*); aggrieved bidders seek Chief Executive review then **Public Procurement Review Committee (`PPRC`)**, while **PPMO** may blacklist defaulting firms for **1 to 3 years**',
        textNe: 'सामान्य नियमका रूपमा **खुला बोलपत्र** (*बोलपत्र जमानत `२–३%`*, कार्यसम्पादन जमानत `५%+`) बाट **न्यूनतम मूल्याङ्कित सारभूत रूपमा प्रभावग्राही (`Lowest Evaluated Substantially Responsive`)** बोलपत्र छान्ने; असन्तुष्ट पक्षले **सार्वजनिक खरिद पुनरावलोकन समिति (`PPRC`)** मा पुनरावलोकन गर्न पाउने; र सम्झौता उल्लङ्घन गर्नेलाई **सार्वजनिक खरिद अनुगमन कार्यालय (`PPMO`)** ले **१ देखि ३ वर्ष कालोसूची (`Blacklisting`)** मा राख्न सक्ने व्यवस्था छ',
      },
      {
        key: 'B',
        text: 'Ministries must always award contracts to the highest-priced bidder without specifications or guarantees',
        textNe: 'मन्त्रालयले प्राविधिक योग्यता नहेरी सधैँ सबैभन्दा महँगो बोलपत्रदातालाई ठेक्का दिनैपर्दछ',
      },
      {
        key: 'C',
        text: 'Single-source direct purchase applies automatically to all billion-rupee hydropower dams without restriction',
        textNe: 'अर्बौँका जलविद्युत् ठेक्कामा बिनासीमा सिधै एकल सोझै खरिद गर्न अनिवार्य छ',
      },
      {
        key: 'D',
        text: 'Blacklisted contractors are rewarded with an automatic 50% advance cash bonus',
        textNe: 'कालोसूचीमा परेका ठेकेदारलाई ५०% थप अग्रिम नगद पुरस्कार दिइन्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Note **Variation Order (`भेरिएसन आदेश`)** & **Sub-contracting limits** frequently asked in PSC: **Up to `5%` variation** = Gazetted 2nd/1st class office/dept authority; **`5–15%`** = Departmental/Ministry Secretary; **`>15–25%`** = Ministerial / Cabinet escalation! Also **e-GP (`Bolpatra.gov.np`)** managed by **PPMO** minimizes collusion and paper tampering.',
    explanationNe:
      'महत्त्वपूर्ण खरिद शब्द: केवल “सस्तो” होइन **`सारभूत रूपमा प्रभावग्राही न्यूनतम मूल्याङ्कित बोलपत्र`** छानिन्छ; र सबै इलेक्ट्रोनिक बोलपत्र **PPMO** को **`e-GP` प्रणाली** बाट हुन्छन्!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Public Procurement Act 2063 BS & Rules 2064 BS',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1142',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Administrative & Governance Law',
    topicId: 'LAW-ADM',
    topic: 'Good Governance (Management and Operation) Act `2064 BS` — Citizen Charter, Accountability & Public Hearings',
    subtopicId: 'LAW-ADM-26',
    subtopic: 'Ministerial Policy Mandate vs Secretary Execution, Mandatory `नागरिक बडापत्र` & Social Audits',
    question:
      'Enacted to institutionalize **rule of law, transparency, and corruption-free administration**, what flagship governance instruments are mandated by Nepal’s **Good Governance Act 2064 BS (`सुशासन ऐन`)**?',
    questionNe:
      '**सुशासन (व्यवस्थापन तथा सञ्चालन) ऐन, २०६४** ले प्रशासनलाई **जनमुखी, पारदर्शी र उत्तरदायी** बनाउन अनिवार्य गरेका प्रमुख कानुनी उपकरणहरू कुन विकल्पमा **सही** छन्?',
    options: [
      {
        key: 'A',
        text: 'Prohibiting ministries from ever displaying service fees or processing timelines to visitors',
        textNe: 'कुनै पनि कार्यालयमा सेवा शुल्क र लाग्ने समय नागरिकलाई देखाउन प्रतिबन्ध लगाएको छ',
      },
      {
        key: 'B',
        text: 'Delineates **Ministers’ policy leadership** vs **Chief Secretary / Secretaries’ administrative & financial execution responsibility**; mandates every public office display a clear **Citizen Charter (`नागरिक बडापत्र`)** (*with **compensation** if service delays occur negligently!*); institutionalizes **Public Hearings (`सार्वजनिक सुनुवाइ`), Social Audits (`सामाजिक परीक्षण`), Nodal Grievance Officers (`गुनासो सुन्ने अधिकारी`)**, and **annual work-performance contracts**',
        textNe: '**मन्त्रीको नीतिगत नेतृत्व** र **मुख्यसचिव/सचिवको प्रशासनिक–आर्थिक कार्यसम्पादन उत्तरदायित्व** अलग स्पष्ट पारेको छ; प्रत्येक सार्वजनिक कार्यालयमा सेवा प्रक्रिया, समय र दस्तुर देखिने **नागरिक बडापत्र** (*लापरबाहीले ढिलाइ भए क्षतिपूर्तिसहित!*), नियमित **सार्वजनिक सुनुवाइ, सामाजिक परीक्षण, गुनासो सुन्ने अधिकारी** र कार्यसम्पादन करार अनिवार्य गरेको छ',
      },
      {
        key: 'C',
        text: 'Eliminates conflict-of-interest recusal rules so officers can decide licensing cases for their own spouses',
        textNe: 'स्वार्थ बाझिने मुद्दामा समेत कर्मचारीले आफ्नै परिवारको इजाजत निर्णय गर्न पाउने छुट दिन्छ',
      },
      {
        key: 'D',
        text: 'Authorizes bureaucrats to ignore citizen applications for 10 years without written justification',
        textNe: 'नागरिकका निवेदनमाथि लिखित कारणबिनै १० वर्षसम्म निर्णय नगरी थन्क्याउन अनुमति दिन्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Watch **Section 18 (`Conflict of Interest`)** & **Section 25 (`Citizen Charter`)**: No public official may handle a matter involving direct personal/kin financial interest; and **Chief District Officers (`CDOs`), Ministries, & Local Bodies** must hold **periodic Public Hearings** with civil society!',
    explanationNe:
      'सूक्ष्म दफा: **दफा १८ (स्वार्थको द्वन्द्व)** ले व्यक्तिगत/पारिवारिक स्वार्थ बाझिने निर्णयबाट अलग हुनुपर्ने र **दफा २५ (नागरिक बडापत्र)** ले समयमै सेवा नपाए **क्षतिपूर्ति** व्यवस्था गरेको छ!',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Good Governance (Management and Operation) Act 2064 BS',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1143',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Information & Transparency Law',
    topicId: 'LAW-ADM',
    topic: 'Right to Information (`RTI`) Act `2064 BS` — Proactive Disclosure, `15-Day` / `24-Hr` Timelines & `5` Exceptions',
    subtopicId: 'LAW-ADM-27',
    subtopic: 'Information Officer, `3-Month` Proactive Updates, Chief Appeal (`7 Days`) & `NIC` (`35 Days`)',
    question:
      'Operationalizing **Article 27 of the Constitution**, which procedural rules and exceptions accurately govern **citizen RTI requests under the Right to Information Act 2064 BS**?',
    questionNe:
      'संविधानको **धारा २७** कार्यान्वयन गर्ने **सूचनाको हक सम्बन्धी ऐन, २०६४** बमोजिम नागरिकले सूचना माग्ने प्रक्रिया, समयसीमा र ५ अपवादहरूबारे कुन विवरण **सही** छ?',
    options: [
      {
        key: 'A',
        text: 'Information Officers have 5 years to respond and citizens must disclose why they want public budget records',
        textNe: 'सूचना अधिकारीले ५ वर्षभित्र जवाफ दिए पुग्छ र नागरिकले सूचना माग्नुको कारण प्रमाणित गर्नैपर्दछ',
      },
      {
        key: 'B',
        text: 'Public bodies must proactively publish updates **every 3 months** and appoint an **Information Officer**; citizens apply **WITHOUT needing to state reasons**, receiving info within **`15 days`** (*or **`24 hours`** if **human life/security is at stake!** *); **only 5 narrowly defined categories** (`sovereignty/national security, active criminal investigation, intellectual/commercial secrecy, ethnic harmony, and personal privacy`) may be withheld—with appeal to **Office Chief (`7 days`)** then **National Information Commission (`NIC`, `35 days`)**',
        textNe: 'सार्वजनिक निकायले **हरेक ३ महिनामा स्वतः अद्यावधिक (`Proactive Disclosure`)** र **सूचना अधिकारी** तोक्नुपर्छ; नागरिकले **कारण नखुलाई** मागेको सूचना सामान्यतः **१५ दिनभित्र** (*मानव जीवन वा सुरक्षासँग सम्बन्धित भए **२४ घण्टाभित्र***) दिनुपर्छ; **५ संवेदनशील विषय** (*सार्वभौमसत्ता/सुरक्षा, चालु अपराध अनुसन्धान, आर्थिक/बौद्धिक गोपनीयता, जातीय सद्भाव र व्यक्तिगत गोपनीयता*) बाहेक सूचना रोक्न पाइन्न—र नदिए **कार्यालय प्रमुख (`७ दिन`)** हुँदै **राष्ट्रिय सूचना आयोग (`३५ दिन`)** मा पुनरावेदन लाग्दछ',
      },
      {
        key: 'C',
        text: 'Every government procurement bill and salary expense is permanently classified top-secret for 100 years',
        textNe: 'सबै सरकारी खरिद बिल र तलब खर्च १०० वर्षसम्म अति–गोप्य वर्गीकरण गरिन्छ',
      },
      {
        key: 'D',
        text: 'Only journalists holding parliamentary press passes may submit RTI applications',
        textNe: 'संसदीय प्रेस पास भएका पत्रकारले मात्र सूचनाको हक प्रयोग गरी निवेदन दिन पाउँछन्',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Two killer RTI PSC numbers: (1) **Whistleblower protection (`Sec. 29`)** protects employees reporting institutional corruption; (2) If only *part* of a document contains exempt secrets (`Sec. 3(4)`), the agency MUST apply **Severability** (`redact the exempt lines and disclose the rest`)—and maximum classification period cannot exceed **30 years** (`Committee review every 10 years`)!',
    explanationNe:
      'सूक्ष्म दफा तथ्य: दफा **३(४)** ले **अंश–विभाजन (`Severability`)** (*गोप्य अंश छोपेर बाँकी दिनुपर्ने*) र दफा **२९** ले **सूचनादाताको संरक्षण (`Whistleblower Protection`)** सुनिश्चित गरेको छ!',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Right to Information Act 2064 BS, Secs. 3–10 & 29',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1144',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Anti-Corruption Law',
    topicId: 'LAW-CRM',
    topic: 'Prevention of Corruption Act `2059 BS` & `CIAA` (`Arts. 238–239`) — Illicit Enrichment & Special Court',
    subtopicId: 'LAW-CRM-26',
    subtopic: 'Disproportionate Assets (`Sec. 20`), Trap/Sting Evidence Limits & Confiscation Remedies',
    question:
      'Under the **Prevention of Corruption Act 2059 BS (`भ्रष्टाचार निवारण ऐन`)** and **Articles 238–239 (`CIAA`)**, how is **unexplained disproportionate wealth (`अकुत सम्पत्ति`, Sec. 20)** prosecuted and tried?',
    questionNe:
      '**भ्रष्टाचार निवारण ऐन, २०५९** र **संविधानको धारा २३८–२३९ (`अख्तियार`)** बमोजिम सार्वजनिक पद धारण गरेका व्यक्तिको **गैरकानुनी सम्पत्ति आर्जन (`दफा २०`)** कसरी अभियोजन र सुनुवाइ गरिन्छ?',
    options: [
      {
        key: 'A',
        text: 'Once a public servant’s **observed property & lifestyle disproportionately exceed legitimate income sources (`Sec. 20`)**, the **burden shifts onto the accused (`Reverse Onus`)** to prove lawful acquisition—prosecuted by the **CIAA** exclusively before the **Special Court (`विशेष अदालत`)**, with conviction triggering **imprisonment, equivalent fine, and confiscation of illicit assets**',
        textNe: 'सार्वजनिक पदमा रहेको व्यक्तिले **वैध आयस्रोतको तुलनामा अमिल्दो र अस्वाभाविक उच्च जीवनस्तर या सम्पत्ति राखेको (`दफा २०`)** देखिएमा **स्रोत प्रमाणित गर्ने भार प्रतिवादी स्वयंमा सरेर** अख्तियारले **विशेष अदालत** मा मुद्दा चलाउँछ र ठहरेमा **कैद, बिगोबराबर जरिवाना र गैरकानुनी सम्पत्ति जफत** हुन्छ',
      },
      {
        key: 'B',
        text: 'CIAA prosecutes sitting Supreme Court Justices and Army Generals exclusively inside Ward Judicial Committees',
        textNe: 'अख्तियारले बहालवाला न्यायाधीश र सेनापतिको मुद्दा वडा न्यायिक समितिमा दायर गर्दछ',
      },
      {
        key: 'C',
        text: 'Bribery under NPR 1 million is automatically legal as an "administrative convenience fee"',
        textNe: '१० लाख रुपैयाँभन्दा कमको घुसलाई प्रशासनिक सेवा शुल्क मानी वैध मानिन्छ',
      },
      {
        key: 'D',
        text: 'Special Court verdicts may never be appealed to the Supreme Court even on pure questions of law',
        textNe: 'विशेष अदालतको फैसलाउपर सर्वोच्च अदालतमा पुनरावेदन कहिल्यै लाग्दैन',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Note **Constitutional Limits on CIAA (`Art. 239`)**: CIAA investigates **improper corruption by public office holders**, **EXCEPT** officials removable via impeachment/special constitutional tracks (*e.g., Judges → Judicial Council; Army → Military Act until retirement; Cabinet collective policy decisions*)—and note the **Supreme Court’s 2078 BS ruling** barring CIAA from *supplying* its own sting cash (`Sting Operation` misuse)!',
    explanationNe:
      'अख्तियारको सीमा: बहालवाला न्यायाधीश (**न्याय परिषद्**), सैनिक (**सैनिक अदालत**) र मन्त्रिपरिषद्का **नीतिगत निर्णय** अख्तियारको प्रत्यक्ष क्षेत्राधिकारबाहिर रहन्छन्; र **सर्वोच्च अदालतले वि.सं. २०७८** मा अख्तियार स्वयंले पैसा दिएर गर्ने *Sting Operation* बदर गरेको थियो!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Constitution Arts. 238–239 & Prevention of Corruption Act 2059 BS',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1145',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Financial Crime & AML/CFT',
    topicId: 'LAW-CRM',
    topic: 'Asset (Money) Laundering Prevention Act `2064 BS` — Placement/Layering/Integration & `FIU-Nepal` (`NRB`)',
    subtopicId: 'LAW-CRM-27',
    subtopic: '`FATF / APG` Compliance, Suspicious Transaction Reports (`STR`), `TTR` & Department of Money Laundering (`DMLI`)',
    question:
      'Operating under **Nepal’s Asset (Money) Laundering Prevention Act 2064 BS** (*including comprehensive 2080/81 BS `FATF`-compliance amendments*), how are dirty proceeds detected and prosecuted across **Placement, Layering, and Integration**?',
    questionNe:
      '**सम्पत्ति शुद्धीकरण निवारण ऐन, २०६४** (*तथा `FATF` अनुकूल २०८०/८१ संशोधन*) बमोजिम कालोधन निर्मलीकरणका तीन चरण र नियमनकारी संयन्त्रबारे कुन विवरण **सही** छ?',
    options: [
      {
        key: 'A',
        text: 'Banks, cooperatives, casinos, realtors, and precious-metal dealers (`Reporting Entities`) enforce **Customer Due Diligence (`CDD/KYC` + Beneficial Ownership)** and submit **Threshold (`TTR`, `NPR 1M+`) & Suspicious Transaction Reports (`STR`)** confidentially (*no tipping-off!*) to the **Financial Information Unit (`FIU-Nepal` inside NRB)**, which feeds intelligence to the **Department of Money Laundering Investigation (`DMLI`)** to prosecute laundering across **Placement → Layering → Integration**',
        textNe: 'बैंक, सहकारी, क्यासिनो, घरजग्गा तथा बहुमूल्य धातु व्यवसायी (**सूचक संस्था**) ले ग्राहक पहिचान (**`CDD/KYC`**) गरी **`१० लाख+` सीमा कारोबार (`TTR`) र शङ्कास्पद कारोबार प्रतिवेदन (`STR`)** गोप्य रूपमा नेपाल राष्ट्र बैंकस्थित **वित्तीय जानकारी इकाइ (`FIU-Nepal`)** मा पठाउँछन्—जसको विश्लेषणका आधारमा **सम्पत्ति शुद्धीकरण अनुसन्धान विभाग (`DMLI`)** ले **Placement → Layering → Integration** चरणको कसुरमा अभियोजन गर्दछ',
      },
      {
        key: 'B',
        text: 'Banks must immediately warn customers whenever they file an STR so suspects can withdraw all cash cleanly',
        textNe: 'शङ्कास्पद रिपोर्ट पठाउँदा बैंकले ग्राहकलाई तुरुन्त फोन गरी पैसा झिक्न सचेत (`Tipping-off`) गराउनुपर्छ',
      },
      {
        key: 'C',
        text: 'Predicate crimes like corruption, human trafficking, and tax evasion are immune from asset confiscation',
        textNe: 'भ्रष्टाचार, मानव बेचबिखन र कर छलीबाट आर्जित सम्पत्ति शुद्धीकरण ऐनअन्तर्गत जफत हुँदैन',
      },
      {
        key: 'D',
        text: 'FIU-Nepal operates as a private tourism travel agency inside Pokhara',
        textNe: 'वित्तीय जानकारी इकाइ (`FIU-Nepal`) पोखरास्थित निजी ट्राभल एजेन्सी हो',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Remember **Tipping-Off Prohibition (`Sec. 10/44`)**: Disclosing an `STR` filing to the suspect is itself a criminal offense! Also know the **3 Stages**: (1) **Placement** (*injecting illegal cash into banks/casinos*); (2) **Layering** (*complex shell transfers hiding audit trails*); (3) **Integration** (*re-entering clean economy via luxury real estate/hotels*).',
    explanationNe:
      'तीन चरण र गोप्यता: **Placement** (प्रवेश) → **Layering** (तह–तह स्थानान्तरण) → **Integration** (वैध अर्थतन्त्रमा मिश्रण); अनि ग्राहकलाई `STR` को सुइँको दिन (**Tipping-off**) दण्डनीय अपराध मानिन्छ!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Asset (Money) Laundering Prevention Act 2064 BS & FIU-Nepal (NRB)',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1146',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Corporate & Business Law',
    topicId: 'LAW-COM',
    topic: 'Companies Act `2063 BS` — Corporate Personality (`Salomon`), Private (`1–101`) vs Public (`≥7`, `NPR 10M`) & Directors’ Duties',
    subtopicId: 'LAW-COM-19',
    subtopic: 'Limited Liability, Lifting the Corporate Veil & Annual General Meeting Accountability',
    question:
      'Under Nepal’s **Companies Act 2063 BS (`कम्पनी ऐन`)**, what structural distinctions separate **Private Companies** from **Public Companies** and define **corporate personality**?',
    questionNe:
      'नेपालको **कम्पनी ऐन, २०६३** बमोजिम **प्राइभेट कम्पनी**, **पब्लिक कम्पनी** र **कम्पनीको छुट्टै कानुनी व्यक्तित्व** सम्बन्धी कुन विवरण **सही** छ?',
    options: [
      {
        key: 'A',
        text: 'A Private Company can freely list shares on NEPSE and have 50,000 individual shareholders',
        textNe: 'प्राइभेट कम्पनीमा ५०,००० सेयरधनी रहन सक्छन् र सिधै नेप्सेमा सेयर बेच्न पाइन्छ',
      },
      {
        key: 'B',
        text: 'Both Private & Public companies gain **perpetual succession & separate legal personality (`Salomon principle`)** upon **OCR (`Office of the Company Registrar`)** incorporation (`shareholder liability capped at unpaid share nominal value`, *barring **fraud lifting of the corporate veil**!*); a **Private Company** allows **`1` to `101` shareholders** and **cannot issue public shares/debentures**, whereas a **Public Company** requires **at least `7` promoters** (*unlimited upper ceiling*) and minimum **NPR `10 million` (`1 crore`) paid-up capital**',
        textNe: 'कम्पनी रजिस्ट्रारको कार्यालय (`OCR`) मा दर्ता हुनासाथ कम्पनीले **अविच्छिन्न उत्तराधिकार र छुट्टै कानुनी व्यक्तित्व** (*सेयरधनीको दायित्व सीमित — कपट भए मात्र पर्दा उघारिने*) प्राप्त गर्छ; **प्राइभेट कम्पनी** मा **`१` देखि अधिकतम `१०१` सेयरधनी** रहन्छन् र सर्वसाधारणलाई सेयर बेच्न पाइन्न, तर **पब्लिक कम्पनी** मा **कम्तीमा `७` संस्थापक** (*अधिकतम सीमा नभएको*) र न्यूनतम **`१ करोड` रुपैयाँ चुक्ता पुँजी** अनिवार्य छ',
      },
      {
        key: 'C',
        text: 'Company directors may siphon corporate cash freely for private vacations without fiduciary liability',
        textNe: 'सञ्चालकहरूले कम्पनीको रकम व्यक्तिगत भ्रमणमा मनपरी खर्च गर्न पूर्ण कानुनी छुट छ',
      },
      {
        key: 'D',
        text: 'Incorporation strips a company of power to sue, own land, or sign contracts in its own name',
        textNe: 'दर्तापछि कम्पनीले आफ्नै नाममा जग्गा किन्न वा मुद्दा दायर गर्न पाउँदैन',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Notice two crucial **2074/2080 amendments** to Companies Act 2063: (1) Private company shareholder cap rose from `50` → **`101`**! (2) **Commercial banks, insurance, telecom & major utilities** exceeding statutory capital/public criteria MUST incorporate as **Public Companies** (*and public companies must hold AGM within **`6 months`** of fiscal year-end!*).',
    explanationNe:
      'संशोधन अद्यावधिक: प्राइभेट कम्पनीको अधिकतम सेयरधनी सीमा ५० बाट **`१०१`** पुर्‍याइएको छ; र पब्लिक कम्पनीले आर्थिक वर्ष समाप्त भएको **६ महिनाभित्र वार्षिक साधारण सभा (`AGM`)** गरिसक्नुपर्छ!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Companies Act 2063 BS (Amended 2074/2080)',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1147',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Investment & Industrial Law',
    topicId: 'LAW-COM',
    topic: '`FITTA 2075 BS` & Industrial Enterprises Act `2076 BS` — Minimum FDI Floor (`NPR 20M`), Negative List & Repatriation',
    subtopicId: 'LAW-COM-20',
    subtopic: 'Statutory Guarantees Against Nationalization, `IT` FDI Floor Relaxation & One-Stop Service Center',
    question:
      'Under the **Foreign Investment and Technology Transfer Act (`FITTA`) 2075 BS** (*with recent 2079–2081 policy adjustments*) and the **Industrial Enterprises Act 2076 BS**, what legal protections attract cross-border investors into Nepal?',
    questionNe:
      '**विदेशी लगानी तथा प्रविधि हस्तान्तरण ऐन (`FITTA`), २०७५** र **औद्योगिक व्यवसाय ऐन, २०७६** ले नेपालमा विदेशी लगानी आकर्षित गर्न दिएका मुख्य कानुनी प्रत्याभूति र सीमाहरू कुन विकल्पमा **सही** छन्?',
    options: [
      {
        key: 'A',
        text: 'Permits foreigners to invest unrestrictedly in retail street vending, cottage crafts, and small poultry farming',
        textNe: 'विदेशीहरूले खुद्रा किराना पसल, घरेलु उद्योग र सानो कुखुरापालनमा समेत शतप्रतिशत लगानी गर्न पाउँछन्',
      },
      {
        key: 'B',
        text: 'Guarantees **non-nationalization** (*and full market compensation if ever requisitioned for public interest*), unconditional **repatriation of dividends, capital sale proceeds & loan interest** in convertible FX, **One-Stop Service Center** approvals (`DoI` up to NPR `6B`, **IBN** above `NPR 6B`), **`NPR 20 million` minimum FDI threshold** (*recently waived/`0` floor for **IT-based industries** via ordinance/reform!*), while reserving cottage, micro, primary agriculture & defense arms on the **Negative List**',
        textNe: 'उद्योग **राष्ट्रियकरण नगरिने** (*सार्वजनिक हितमा लिनैपरे उचित क्षतिपूर्ति*), मुनाफा–लाभांश र पुँजी **परिवर्त्य विदेशी मुद्रामा फिर्ता लैजान (`Repatriation`) पाउने ग्यारेन्टी**, **एकल बिन्दु सेवा केन्द्र**, **`२ करोड` रुपैयाँ न्यूनतम विदेशी लगानी सीमा** (*सूचना प्रविधिमा आधारित उद्योगमा न्यूनतम सीमा हटाइएको सुधारसहित!*), अनि लघु/घरेलु उद्योग, प्राथमिक कृषि र हातहतियारलाई **नकारात्मक सूची** मा सुरक्षित राखिएको छ',
      },
      {
        key: 'C',
        text: 'Prohibits all foreign companies from repatriating any dividend profits out of Nepal forever',
        textNe: 'विदेशी कम्पनीले नेपालमा कमाएको वैध लाभांश विदेश फिर्ता लैजान पूर्ण प्रतिबन्ध छ',
      },
      {
        key: 'D',
        text: 'Requires cabinet permission simply to hire an electrician inside a micro-enterprise',
        textNe: 'लघु उद्योगमा प्राविधिक राख्नसमेत मन्त्रिपरिषद्को पूर्वस्वीकृति लिनुपर्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Remember **Investment Board Nepal (`IBN`) vs Department of Industry (`DoI`) threshold**: **`NPR 6 billion` (`6 Arba`)** (`PPP Act 2075` & `FITTA 2075`) splits regular DoI FDI approvals (`≤6B`, *excluding 200+ MW hydro*) from **IBN (`>6B` mega-projects & >200 MW hydropower)**—and notice the **minimum FDI threshold dropped `NPR 50M → NPR 20M`**, with **IT startups exempted from the NPR 20M floor**!',
    explanationNe:
      'स्वीकृति सीमा: **उद्योग विभाग (`DoI`)** = रु. **६ अर्बसम्म**; **लगानी बोर्ड (`IBN`)** = रु. **६ अर्बमाथि** (*वा २०० MW माथिको जलविद्युत्*); र न्यूनतम FDI सीमा रु. ५ करोडबाट **२ करोड** झारिएको (*IT मा सीमा शून्य*) छ!',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'FITTA 2075 BS (Amended) & Industrial Enterprises Act 2076 BS',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1148',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Environmental Law',
    topicId: 'LAW-ADM',
    topic: 'Environment Protection Act `2076 BS` — Three-Tier Assessment (`BES`, `IEE`, `EIA`), Climate Fund & Polluter Pays',
    subtopicId: 'LAW-ADM-28',
    subtopic: 'Brief Environmental Study (`BES`) Addition, Public Consultation & Mandatory Mitigation Compliance',
    question:
      'Replacing the 2053 BS statute, what three-tier environmental screening system and core legal principles govern projects under Nepal’s **Environment Protection Act 2076 BS**?',
    questionNe:
      'वातावरण संरक्षण ऐन, २०५३ लाई प्रतिस्थापन गरेको **वातावरण संरक्षण ऐन, २०७६** ले विकास आयोजनाहरूमा लागू गरेको **तीन–तह वातावरणीय अध्ययन** र मूल सिद्धान्तहरू कुन विकल्पमा **सही** छन्?',
    options: [
      {
        key: 'A',
        text: 'Introduces a new **three-tier screening framework**—**Brief Environmental Study (`BES` / संक्षिप्त वातावरणीय अध्ययन)** for minor-impact works, **Initial Environmental Examination (`IEE`)** for moderate projects, and **Environmental Impact Assessment (`EIA`)** (*requiring mandatory local public hearings & MoFE approval!*) for high-impact projects—while embedding **Polluter Pays (`प्रदूषकले तिर्ने सिद्धान्त`)**, **Strategic Environmental Assessment (`SEA`)** for national policies, and a **Climate Change Management** chapter',
        textNe: 'साना असर भएका आयोजनामा नयाँ थपिएको **संक्षिप्त वातावरणीय अध्ययन (`BES`)**, मध्यममा **प्रारम्भिक वातावरणीय परीक्षण (`IEE`)**, र ठूला आयोजनामा स्थानीय सार्वजनिक सुनुवाइसहितको **वातावरणीय प्रभाव मूल्याङ्कन (`EIA`)** गरी तीन–तह प्रणाली लागू गरेको छ; साथै **प्रदूषकले तिर्ने सिद्धान्त (`Polluter Pays`)**, नीतिगत **रणनीतिक वातावरणीय मूल्याङ्कन (`SEA`)**, र छुट्टै **जलवायु परिवर्तन** परिच्छेद समेटेको छ',
      },
      {
        key: 'B',
        text: 'Abolished EIAs for 1,000 MW dams and chemical factories to speed up unregulated pollution',
        textNe: 'ठूला बाँध र रासायनिक कारखानामा EIA खारेज गरी प्रदूषणलाई वैधता दियो',
      },
      {
        key: 'C',
        text: 'Requires victims of industrial toxic waste to pay damages directly to the polluting factory owners',
        textNe: 'औद्योगिक प्रदूषणबाट पीडित स्थानीयले नै कारखाना मालिकलाई क्षतिपूर्ति तिर्नुपर्ने नियम राख्यो',
      },
      {
        key: 'D',
        text: 'Prohibits any public notice or local community input during EIA preparation',
        textNe: 'EIA तयार गर्दा स्थानीय समुदाय र सरोकारवालाको राय लिन पूर्ण प्रतिबन्ध लगाउँछ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Highlight the key `2053 → 2076` innovation: Earlier `EPA 2053` only had **`IEE` & `EIA`**, forcing small clinics/roads into disproportionate `IEE` delays or escaping screening altogether—so `EPA 2076` introduced **`BES` (`संक्षिप्त वातावरणीय अध्ययन`)** plus **Environmental Protection Fund** & climate adaptation mandates!',
    explanationNe:
      '२०५३ बाट २०७६ मा मुख्य नवीनता: पहिले `IEE` र `EIA` मात्र हुँदा मझौला–साना योजनामा अड्को पर्थ्यो; त्यसैले २०७६ ले मध्यम मार्ग **संक्षिप्त वातावरणीय अध्ययन (`BES`)** र **जलवायु परिवर्तन** परिच्छेद थपेको हो!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Environment Protection Act 2076 BS & Rules 2077 BS',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1149',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Labor & Social Security Law',
    topicId: 'LAW-ADM',
    topic: 'Labor Act `2074 BS` — Working Hours (`8/48`), `1.5×` Overtime, Leave Entitlements & `100%` Formal Coverage',
    subtopicId: 'LAW-ADM-29',
    subtopic: 'No 10-Worker Threshold, `98-Day` Maternity (`60` Paid), `15-Day` Paternity & Gratuity/`SSF`',
    question:
      'Replacing the old 10-worker factory limitation of 2048 BS, which workplace entitlements apply across **every employer-worker relationship** under Nepal’s **Labor Act 2074 BS (`श्रम ऐन`)**?',
    questionNe:
      'पुरानो १० कामदारको सीमा हटाई **सबै रोजगार सम्बन्धमा लागू भएको श्रम ऐन, २०७४** बमोजिम श्रमिकका कार्यघण्टा, ओभरटाइम र बिदा सुविधाबारे कुन विवरण **सही** छ?',
    options: [
      {
        key: 'A',
        text: 'Employers may compel 18-hour daily shifts 7 days a week without overtime pay or weekly rest',
        textNe: 'रोजगारदाताले साप्ताहिक बिदा र अतिरिक्त भत्ताबिनै दिनको १८ घण्टा लगातार काम लगाउन पाउँछन्',
      },
      {
        key: 'B',
        text: 'Normal hours capped at **8 hrs/day & 48 hrs/week** (*plus max `4 hrs/day` & `24 hrs/week` overtime paid at **`1.5×` basic wage***); **1 day weekly holiday**, **13 public holidays** (*14 for women*), **Home Leave (`1 day per 20 worked days` ~18 days)**, **12 days Sick Leave** (*half-pay*), **98 days Maternity Leave (`60 days` fully paid!)**, **15 days Paid Paternity Leave**, and mandatory **Social Security Fund (`SSF`) / Gratuity (`8.33%`) + PF (`10%`) from Day 1**',
        textNe: 'नियमित कार्यसमय **दैनिक ८ घण्टा र साप्ताहिक ४८ घण्टा** (*अतिरिक्त ओभरटाइम आधारभूत पारिश्रमिकको **`१.५` गुणा (`१५०%`)** सहित अधिकतम `४ घण्टा/दिन` वा `२४ घण्टा/हप्ता`*); साप्ताहिक १ दिन बिदा, **प्रत्येक २० दिन काममा १ दिन घरबिदा**, **१२ दिन बिरामी बिदा**, **९८ दिन प्रसूति बिदा (`६० दिन` तलबसहित)**, **१५ दिन सुत्केरी स्याहार (`Paternity`) बिदा**, र काम सुरु गरेको पहिलो दिनबाटै **सञ्चय कोष (`१०%`) र उपदान (`८.३३%`) / सामाजिक सुरक्षा कोष (`SSF`)** अनिवार्य छ',
      },
      {
        key: 'C',
        text: 'Labor Act 2074 applies strictly to factories employing more than 500 workers and bars trade unions',
        textNe: 'श्रम ऐन २०७४ केवल ५०० भन्दा बढी कामदार भएका कारखानामा मात्र लागू हुन्छ',
      },
      {
        key: 'D',
        text: 'Maternity leave in Nepal was repealed entirely in 2074 BS along with all weekly holidays',
        textNe: 'श्रम ऐन २०७४ ले प्रसूति र साप्ताहिक बिदा दुवै पूर्णतः खारेज गरिदियो',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'High-yield HR/Labor exam numbers: Remember **Contribution-Based Social Security Fund (`SSF`)** contributions = **`11%` deducted from employee’s basic salary** (`10% PF + 1% Social Security`) + **`20%` added by employer** (`10% PF + 8.33% Gratuity + 1.67% Medical/Accident`) = **`31%` total monthly contribution**!',
    explanationNe:
      'योगदानमा आधारित **सामाजिक सुरक्षा कोष (`SSF`)** को ठ्याक्कै दर: **श्रमिकबाट `११%` + रोजगारदाताबाट `२०%` = कुल `३१%`** (*आधारभूत पारिश्रमिकको*)!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Labor Act 2074 BS & Contribution-Based Social Security Act 2074 BS',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1150',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Law of Evidence',
    topicId: 'LAW-PRO',
    topic: 'Evidence Act `2031 BS` (`प्रमाण ऐन`) — Burden of Proof, Res Gestae, Dying Declaration & Estoppel',
    subtopicId: 'LAW-PRO-13',
    subtopic: 'Why Hearsay Is Excluded (`Secs. 10–12` Exceptions), `Sec. 34` Estoppel & Criminal Prosecution Onus',
    question:
      'Under Nepal’s **Evidence Act 2031 BS (`प्रमाण ऐन`)** (*as amended for digital records*), which core evidentiary doctrines govern **admissibility and burden of proof** inside Nepali courts?',
    questionNe:
      'नेपालको **प्रमाण ऐन, २०३१** बमोजिम अदालतमा **प्रमाणको ग्राह्यता (`Admissibility`)** र **प्रमाणको भार (`Burden of Proof`)** सम्बन्धी कुन कानुनी सिद्धान्तहरू **सही** छन्?',
    options: [
      {
        key: 'A',
        text: 'General ban on **Hearsay (`सुनेको प्रमाण ग्राह्य नहुने`)**, with crucial statutory exceptions: **`Res Gestae` (`Sec. 10` — spontaneous statements forming part of the same transaction)** and **Dying Declaration (`मृत्युकालीन घोषणा`, `Sec. 11` — statement by a dying person regarding cause/circumstances of their death)**; **Estoppel (`विबन्धन`, `Sec. 34` — barring someone from contradicting a representation another relied upon to their detriment)**; and **Burden of Proof (`Secs. 25–28` — prosecution bears burden to prove guilt beyond reasonable doubt in criminal trials, barring statutory reverse-burden exceptions like corruption/narcotics)**',
        textNe: 'सामान्यतः **सुनेको प्रमाण (`Hearsay`) ग्राह्य नहुने**, तर **`Res Gestae` (`दफा १०` — सोही घटना–प्रवाहकै तत्काल अभिव्यक्ति)** र **मृत्युकालीन घोषणा (`दफा ११` — मृत्युको कारण/परिस्थितिबारे मर्नुअघि दिएको बयान)** अपवादका रूपमा ग्राह्य हुन्छन्; **विबन्धन (`Estoppel`, दफा ३४)** ले पहिले विश्वास दिलाई गरेको व्यवहारबाट पछि हट्न रोक्दछ; र फौजदारी मुद्दामा **दोष प्रमाणित गर्ने भार वादी (`सरकार`) मा** रहन्छ (*ऐनले तोकेको विशेष अपवादबाहेक*)',
      },
      {
        key: 'B',
        text: 'Every unverified village rumor (`Hearsay`) outweighs forensic DNA and written deeds in criminal trials',
        textNe: 'फौजदारी मुद्दामा लिखित कागज र वैज्ञानिक प्रमाणभन्दा हल्ला–गफ (`Hearsay`) नै सर्वमान्य प्रमाण हुन्छ',
      },
      {
        key: 'C',
        text: 'In standard criminal cases, accused citizens must automatically prove their own innocence before police investigate',
        textNe: 'सामान्य फौजदारी मुद्दामा अभियुक्तले अनुसन्धानअघि नै निर्दोषिता प्रमाणित नगरे सिधै दोषी ठहरिन्छ',
      },
      {
        key: 'D',
        text: 'Digital CCTV footage and bank logs are strictly prohibited as evidence under 2075 BS amendments',
        textNe: 'विद्युतीय प्रमाण (`CCTV / बैंक लग`) प्रमाण ऐनअन्तर्गत पूर्णतः अग्राह्य छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Check key sections of **Evidence Act 2031 BS**: **`Sec. 6`** = Presumptions (e.g., *20-year possession*, *child born during valid marriage* — `Sec. 6(c)`); **`Sec. 10`** = *Res Gestae*; **`Sec. 11`** = *Dying Declaration*; **`Sec. 13A`** (added via 2075/2076 reform) = *Electronic/Audio-Visual Evidence*; **`Sec. 34`** = *Estoppel*; **`Sec. 47`** = *Privileged Communications* (Lawyer–Client, Doctor–Patient, Spouse)!',
    explanationNe:
      'प्रमाण ऐन २०३१ का मुख्य दफा सूत्र: **दफा ६** (*कानुनी अनुमान*), **दफा १०** (*Res Gestae*), **दफा ११** (*मृत्युकालीन घोषणा*), **दफा १३क** (*विद्युतीय प्रमाण*), **दफा ३४** (*विबन्धन*), **दफा ४७** (*विशेषाधिकारयुक्त गोप्य संवाद*)!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Evidence Act 2031 BS (Amended 2075 BS)',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1151',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Law of Torts & Civil Liability',
    topicId: 'LAW-CIV',
    topic: 'Law of Torts (`अपकृत्य`, Civil Code Part 5 Ch. 17) — Negligence, Strict Liability & Vicarious Liability',
    subtopicId: 'LAW-CIV-50',
    subtopic: '`Donoghue v. Stevenson`, `Rylands v. Fletcher`, `Res Ipsa Loquitur` & Statutory Tort Codification in Nepal',
    question:
      'Which matching of **foundational Tort Law doctrines** (*codified inside Nepal’s National Civil Code 2074 BS, Secs. 672–684*) to their **leading common-law principles** is **100% accurate**?',
    questionNe:
      '**मुलुकी देवानी संहिता, २०७४ (`दफा ६७२–६८४`)** मा समेत संहिताकृत गरिएका **अपकृत्य (`Law of Torts`)** का विश्वव्यापी सिद्धान्त र तिनको मर्मबीचको कुन जोडा **शतप्रतिशत सही** छ?',
    options: [
      {
        key: 'A',
        text: '`Strict Liability` requires proving malicious criminal intent before any toxic dam leak compensates victims',
        textNe: '`Strict Liability` मा विषालु बाँध फुटेर क्षति पुग्दा समेत प्रतिवादीको खराब नियत प्रमाणित गर्नैपर्दछ',
      },
      {
        key: 'B',
        text: '**Negligence (`Donoghue v. Stevenson` *Neighbor Principle*)**: Liability arises when **Duty of Care + Breach of Standard + Direct Causation + Foreseeable Harm** coincide; **Strict Liability (`Rylands v. Fletcher`)**: Anyone keeping **hazardous/non-natural substances** (*chemicals, reservoirs, explosives*) is liable **WITHOUT proving fault (`No-Fault`)** if they escape and cause damage; **`Res Ipsa Loquitur`** (*"the thing speaks for itself"* — e.g., surgical scissors left inside abdomen raises presumption of negligence); and **Vicarious Liability (`Respondent Superior`)**: Employer/State answers for torts committed **within course of employment** (`Civil Code Sec. 679`)',
        textNe: '**लापरबाही (`Donoghue v. Stevenson`)**: **कर्तव्य (`Duty of Care`) + उल्लङ्घन + प्रत्यक्ष कारण + क्षति** जुटे दायित्व बन्छ; **कठोर दायित्व (`Strict Liability — Rylands v. Fletcher`)**: जोखिमपूर्ण पदार्थ/संरचना राख्ने व्यक्तिबाट बाहिर चुहिएर हानि भए **गल्ती प्रमाणित नगरीकनै (`No-Fault`)** क्षतिपूर्ति भर्नुपर्छ; **`Res Ipsa Loquitur`** (*घटना आफैँले लापरबाही बोल्ने*); र **प्रतिनिधि दायित्व (`Sec. 679`)**: कर्मचारीले कामको सिलसिलामा गरेको अपकृत्यमा रोजगारदाता/संस्था जिम्मेवार हुन्छ',
      },
      {
        key: 'C',
        text: 'Torts govern solely criminal murder trials punished exclusively by life imprisonment without civil damages',
        textNe: 'अपकृत्य फौजदारी ज्यान मुद्दा मात्र हो जसमा कुनै देवानी क्षतिपूर्ति पाइँदैन',
      },
      {
        key: 'D',
        text: 'Employers can never be sued civilly when their delivery trucks negligently injure pedestrians on duty',
        textNe: 'ड्युटीमा रहेको ड्राइभरले पैदलयात्रुलाई ठक्कर दिएमा रोजगारदातामाथि कहिल्यै देवानी दायित्व लाग्दैन',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Contrast **Civil Code 2074 `Secs. 672–684`**: Nepal explicitly codified **Torts (`अपकृत्य`)** for the first time in 2074 BS (`Secs. 672–684`) PLUS **Defective Product Strict Liability (`Secs. 685–692`)**! Notice the Tort limitation period is typically **6 months (`Sec. 684`)** from knowledge of injury/wrongdoer—watch that short statute of limitations!',
    explanationNe:
      'मुलुकी देवानी संहिताको ऐतिहासिक उपलब्धि: दफा **६७२–६८४ (`अपकृत्य`)** र **६८५–६९२ (`त्रुटिपूर्ण वस्तुको उत्पादन दायित्व`)** पहिलो पटक संहिताकृत भए; यसमा हदम्याद **६ महिना (`दफा ६८४`)** तोकिएको छ!',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'National Civil Code 2074 BS (Part 5 Chs. 17–18) & Winfield/Jolowicz on Tort',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1152',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Public International Law',
    topicId: 'LAW-INT',
    topic: 'Sources & Hierarchy of International Law — `Jus Cogens` (`Art. 53 VCLT`), `Erga Omnes` & `Pacta Sunt Servanda`',
    subtopicId: 'LAW-INT-16',
    subtopic: 'Why Peremptory Norms Void Conflicting Treaties (`Genocide, Torture, Slavery, Aggression`)',
    question:
      'Within **Public International Law** and the **1969 Vienna Convention on the Law of Treaties (`VCLT`)**, what distinguishes **`Jus Cogens`**, **`Erga Omnes` obligations**, and **`Pacta Sunt Servanda`**?',
    questionNe:
      '**अन्तर्राष्ट्रिय सार्वजनिक कानुन** र **भियना सन्धि महासन्धि, १९६९ (`VCLT`)** अन्तर्गत **`Jus Cogens`**, **`Erga Omnes` दायित्व** र **`Pacta Sunt Servanda`** बीचको सही भिन्नता कुन हो?',
    options: [
      {
        key: 'A',
        text: '**`Pacta Sunt Servanda` (`Art. 26 VCLT`)** mandates treaties in force must be performed in **good faith**; **`Jus Cogens` (`Peremptory Norms`, `Art. 53 VCLT`)** are supreme non-derogable rules (*prohibiting **genocide, slavery, torture, piracy, crimes against humanity, unlawful aggression***) that **automatically render any conflicting bilateral/multilateral treaty VOID ab initio**; and **`Erga Omnes` obligations** (`ICJ *Barcelona Traction* 1970`) are **owed to the entire international community as a whole**, giving ALL states legal standing to invoke breach',
        textNe: '**`Pacta Sunt Servanda` (`धारा २६`)** ले मान्य सन्धिलाई इमान्दारीपूर्वक पालना गर्नुपर्ने नियम दिन्छ; **`Jus Cogens` (`धारा ५३`)** भनेको कुनै पनि सन्धिले उल्लङ्घन गर्न नसक्ने सर्वोच्च अपरिवर्तनीय नियम (*नरसंहार, दासत्व, यातना, आक्रमण निषेध*) हो—जससँग बाझिने कुनै पनि सन्धि **स्वतः शून्य (`Void`)** हुन्छ; र **`Erga Omnes`** (*ICJ Barcelona Traction*) भन्नाले सम्पूर्ण अन्तर्राष्ट्रिय समुदायप्रति रहने दायित्व बुझिन्छ',
      },
      {
        key: 'B',
        text: '`Jus Cogens` permits two states to sign a valid treaty agreeing to practice racial genocide mutually',
        textNe: 'दुई देशले आपसमा सहमति गरी नरसंहार गर्न पाउने सन्धि `Jus Cogens` अन्तर्गत पूर्ण वैध हुन्छ',
      },
      {
        key: 'C',
        text: '`Pacta Sunt Servanda` allows any state to invoke internal domestic bylaws to breach UN treaties casually',
        textNe: '`Pacta Sunt Servanda` ले घरेलु नियम देखाएर अन्तर्राष्ट्रिय सन्धि तोड्ने अधिकार दिन्छ',
      },
      {
        key: 'D',
        text: '`Erga Omnes` obligations bind strictly one single private company inside Geneva',
        textNe: '`Erga Omnes` दायित्व केवल जेनेभाको एउटा निजी कम्पनीमा मात्र लागू हुन्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Remember **VCLT `Art. 27`** paired with `Art. 26`: **"A party may not invoke the provisions of its internal law as justification for its failure to perform a treaty"**—whereas under Nepal’s **Treaty Act 2047 BS (`Sec. 9`)**, treaty provisions ratified by Parliament **prevail over conflicting domestic statutes**!',
    explanationNe:
      'नेपाली कानुनसँगको सम्बन्ध: **सन्धि ऐन, २०४७ (दफा ९)** ले नेपाल वा संसद्‌बाट अनुमोदित सन्धिसँग बाझिने घरेलु ऐन बाझिएको हदसम्म अमान्य भई **सन्धिको व्यवस्था सरह लागू हुने** मान्यता राखेको छ!',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Vienna Convention on the Law of Treaties (1969), Arts. 26, 27, 53 & ICJ Barcelona Traction',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1153',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'International Economic & Trade Law',
    topicId: 'LAW-INT',
    topic: '`WTO` Core Legal Principles — `MFN` vs `National Treatment`, Anti-Dumping vs `CVDs` & Appellate Impasse',
    subtopicId: 'LAW-INT-17',
    subtopic: 'Distinguishing Border Equal Treatment (`MFN`) From Post-Border Domestic Parity (`National Treatment`)',
    question:
      'As an LDC member of the **World Trade Organization (`WTO` since `April 23, 2004`)**, how do **`MFN` (`Most-Favoured-Nation`)**, **`National Treatment`**, **Anti-Dumping Duties**, and **Countervailing Duties (`CVDs`)** operate under `GATT 1994`?',
    questionNe:
      'सन् **२००४ अप्रिल २३** देखि **WTO** सदस्य रहेको नेपालको सन्दर्भमा **`MFN` (`सर्वाधिक अनुकूल राष्ट्र`)**, **`National Treatment` (`राष्ट्रिय व्यवहार`)**, **एन्टी–डम्पिङ** र **`CVD` शुल्क** बीचको कानुनी भेद कुन विकल्पमा **सही** छ?',
    options: [
      {
        key: 'A',
        text: '`MFN` forces Nepal to favor one wealthy partner secretly while imposing 500% punitive tariffs on all others',
        textNe: '`MFN` ले कुनै एक धनी देशलाई गोप्य सहुलियत र अरूलाई ५००% भन्सार लगाउन बाध्य पार्छ',
      },
      {
        key: 'B',
        text: '**`MFN` (`GATT Art. I`)** requires granting any tariff/trade favor given to one WTO member **immediately and unconditionally to ALL WTO members** (*except `FTAs`/`GSP` LDC exceptions!*); **`National Treatment` (`Art. III`)** forbids taxing/regulating imported goods **worse than identical domestic products once cleared past customs**; **Anti-Dumping Duties (`AD`)** offset **foreign firms dumping below "normal value"**, whereas **Countervailing Duties (`CVDs`)** offset **unfair foreign government export subsidies**',
        textNe: '**`MFN` (`धारा १`)** ले कुनै एक WTO सदस्यलाई दिइएको व्यापार सहुलियत **बिनासर्त अन्य सबै सदस्यलाई बराबर दिनुपर्ने** (*FTA/LDC छुट बाहेक*) नियम राख्छ; **`National Treatment` (`धारा ३`)** ले भन्सार पार गरिसकेको **आयातित वस्तुलाई स्वदेशी उत्पादनभन्दा विभेदकारी आन्तरिक कर/नियम नलगाउने** भन्दछ; **एन्टी–डम्पिङ (`AD`)** निजी फर्मले लागत/सामान्य मूल्यभन्दा सस्तोमा खन्याउँदा र **`CVD`** विदेशी **सरकारी अनुदान** सन्तुलन गर्न लगाइन्छ',
      },
      {
        key: 'C',
        text: 'National Treatment bans collecting customs import tariffs at border checkpoints completely',
        textNe: '`National Treatment` ले सीमा भन्सार नाकामा समेत आयात महसुल उठाउन पूर्णतः रोक लगाउँछ',
      },
      {
        key: 'D',
        text: 'Anti-Dumping targets domestic minimum wage laws inside Kathmandu',
        textNe: 'एन्टी–डम्पिङ काठमाडौँको आन्तरिक न्यूनतम ज्याला कानुनविरुद्ध लगाइन्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Crucial Nepal trade date & distinction: Nepal became the **147th WTO member (and first LDC to join through full accession negotiations!) on `April 23, 2004`**! Remember: **Tariff discrimination AT the border = violates `MFN`** (*unless covered by a `GATT Art. XXIV` FTA like SAFTA*); **Tax/regulatory discrimination INSIDE the market = violates `National Treatment`**!',
    explanationNe:
      'नेपाल परीक्षा मिति: **नेपाल `२००४ अप्रिल २३` मा WTO को १४७ औँ सदस्य** (*पूर्ण वार्तामार्फत प्रवेश गर्ने पहिलो अतिकम विकसित राष्ट्र `LDC`!*) बनेको हो।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'GATT 1994 (Arts. I, III, VI) & WTO Nepal Accession Protocol (2004)',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1154',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Consumer & Market Regulation',
    topicId: 'LAW-COM',
    topic: 'Consumer Protection Act `2075 BS` (`उपभोक्ता संरक्षण ऐन`) — Nine Statutory Rights, MRP & Consumer Court',
    subtopicId: 'LAW-COM-21',
    subtopic: 'Constitutional Guarantee (`Art. 44`), Prohibition of Cartels/Black-Marketing & Strict Compensation',
    question:
      'Operationalizing **Article 44 (*Right of Consumer*)** of the Constitution, what legal protections and enforcement tools exist under Nepal’s **Consumer Protection Act 2075 BS**?',
    questionNe:
      'संविधानको **धारा ४४ (`उपभोक्ताको हक`)** कार्यान्वयन गर्ने **उपभोक्ता संरक्षण ऐन, २०७५** ले उपभोक्तालाई दिएका अधिकार र बजार नियमन संयन्त्रबारे कुन विवरण **सही** छ?',
    options: [
      {
        key: 'A',
        text: 'Guarantees **9 enumerated consumer rights** (*safe goods, transparent labeling of **MRP, expiry & batch**, fair choice against **syndicates/cartels**, hearing, and **compensation for defective/substandard goods**!*); empowers Market Inspection Officers with on-the-spot fines against hoarding, adulteration & fake labels; and authorizes establishment of a dedicated **Consumer Court (`उपभोक्ता अदालत`)**',
        textNe: 'गुणस्तरीय र सुरक्षित वस्तुमा सहज पहुँच, **अधिकतम खुद्रा मूल्य (`MRP`), म्याद र ब्याच स्पष्ट लेबल**, सिन्डिकेट/कार्टेलिङविरुद्ध स्वच्छ छनोट, सुनुवाइ र **कमसल वस्तुबाट क्षति भए क्षतिपूर्तिसहित ९ उपभोक्ता हक** सुनिश्चित गरेको छ; कालोबजारी र मिसावटमा निरीक्षण अधिकृतले **तत्काल जरिवाना** गर्न र छुट्टै **उपभोक्ता अदालत** मार्फत क्षतिपूर्ति दिलाउन सक्ने व्यवस्था छ',
      },
      {
        key: 'B',
        text: 'Grants monopolies absolute immunity to hoard essential medicines and hide price tags legally',
        textNe: 'व्यापारीलाई अत्यावश्यक औषधि लुकाउने र मूल्य सूची नराख्ने पूर्ण कानुनी छुट दिइएको छ',
      },
      {
        key: 'C',
        text: 'Imposes criminal imprisonment on consumers who ask for an official VAT bill at shops',
        textNe: 'पसलमा औपचारिक बिल माग्ने उपभोक्तालाई नै कैद सजाय हुने व्यवस्था छ',
      },
      {
        key: 'D',
        text: 'Repealed all food safety and expiration-date rules across Nepal in 2075 BS',
        textNe: '२०७५ को ऐनले उपभोग्य वस्तुमा म्याद समाप्त मिति राख्ने नियम पूर्णतः खारेज गर्‍यो',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Note the **recent 2081/2082 institutional step**: Nepal’s Supreme Court ordered and the Government moved to operationalize Nepal’s **Consumer Court (`उपभोक्ता अदालत`, chaired by District Judge)** in Kathmandu Valley to hear consumer injury & unfair-trade compensation claims swiftly under `Sec. 41` of the 2075 Act!',
    explanationNe:
      'अद्यावधिक सन्दर्भ: ऐनको **दफा ४१** बमोजिम सर्वोच्च अदालतको निर्देशनानुसार **उपभोक्ता अदालत (`Consumer Court`)** गठन र सञ्चालन प्रक्रिया अघि बढ्नु उपभोक्ता न्यायमा ठूलो फड्को हो!',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Constitution Art. 44 & Consumer Protection Act 2075 BS',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1155',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Disaster Governance Law',
    topicId: 'LAW-ADM',
    topic: 'Disaster Risk Reduction and Management Act `2074 BS` — 4-Tier Governance & `NDRRMA` Mandate',
    subtopicId: 'LAW-ADM-30',
    subtopic: 'Paradigm Shift From Post-Disaster Relief (`2039 BS`) to Holistic Risk Reduction + Recovery',
    question:
      'Replacing the reactive **Natural Calamity (Relief) Act 2039 BS**, what institutional architecture did Nepal’s **Disaster Risk Reduction and Management Act 2074 BS** establish?',
    questionNe:
      'केवल विपद्पछिको राहतमा सीमित २०३९ सालको ऐन प्रतिस्थापन गर्दै **विपद् जोखिम न्यूनीकरण तथा व्यवस्थापन ऐन, २०७४** ले कस्तो संस्थागत संरचना निर्माण गरेको छ?',
    options: [
      {
        key: 'A',
        text: 'Shifted Nepal from reactive relief to the full **4-phase Disaster Cycle** (*Mitigation, Preparedness, Response, Recovery*) aligned with the **Sendai Framework (`2015–2030`)**; placed a **PM-chaired National Council**, **Home Minister–chaired Executive Committee**, and operational **`NDRRMA` (`राष्ट्रिय विपद् जोखिम न्यूनीकरण तथा व्यवस्थापन प्राधिकरण`)** federally alongside **Provincial, District (`CDO`-chaired), and Local Disaster Committees**',
        textNe: 'केवल राहतको सट्टा **सेन्डाई ढाँचा (`२०१५–२०३०`)** अनुरूप **विपद् पूर्वतयारी, न्यूनीकरण, प्रतिकार्य र पुनर्लाभ (`४ चरण`)** समेट्दै सङ्घमा **प्रधानमन्त्रीको अध्यक्षतामा राष्ट्रिय परिषद्**, **गृहमन्त्रीको अध्यक्षतामा कार्यकारी समिति**, कार्यसञ्चालनका लागि **`NDRRMA` प्राधिकरण**, तथा प्रदेश, जिल्ला (**प्रजिअ**) र **स्थानीय तहमा विपद् व्यवस्थापन समिति** गठन गर्‍यो',
      },
      {
        key: 'B',
        text: 'Banned local municipalities from allocating disaster emergency budgets or maintaining relief warehouses',
        textNe: 'स्थानीय तहलाई विपद् कोष राख्न वा राहत सामग्री भण्डारण गर्न पूर्ण प्रतिबन्ध लगायो',
      },
      {
        key: 'C',
        text: 'Transferred all domestic landslide and flood rescue powers solely to foreign private banks',
        textNe: 'सबै बाढी–पहिरो उद्धार कार्य विदेशी निजी बैंकको जिम्मामा सुम्पिएको छ',
      },
      {
        key: 'D',
        text: 'Eliminated the Chief District Officer (`CDO`) completely from emergency disaster rescue coordination',
        textNe: 'जिल्लास्तरीय विपद् उद्धार समन्वयबाट प्रमुख जिल्ला अधिकारीलाई पूर्ण रूपमा हटाइएको छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Know the **two-tier federal command & operational split cleanly**: **National Council** (*Policy/Apex, chaired by **Prime Minister**; meets semi-annually*); **Executive Committee** (*Coordination, chaired by **Home Minister** + Urban/Health/Federal Affairs Ministers & Secretaries*); **NDRRMA** (*Technical/Operational arm under Home Ministry*)—while **Local Level (`LGOA 2074` + Constitution Schedule 8)** serves as first responder!',
    explanationNe:
      'संस्थागत तह याद राख्नुहोस्: **राष्ट्रिय परिषद्** (अध्यक्ष: *प्रधानमन्त्री*), **कार्यकारी समिति** (अध्यक्ष: *गृहमन्त्री*), **प्राधिकरण (`NDRRMA`)** (प्रमुख कार्यकारी निर्देशक), **जिल्ला समिति** (अध्यक्ष: *प्रजिअ*) र **स्थानीय समिति** (प्रमुख/अध्यक्ष)!',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Disaster Risk Reduction and Management Act 2074 BS',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
];

export const EXTRA_BATCH50_PLANNING_AND_IQ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'PSC-PLN-1226',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'International Trade Economics',
    topicId: 'PLN-ECO',
    topic: 'David Ricardo’s **Comparative Advantage** vs Adam Smith’s **Absolute Advantage** (`Opportunity Cost` Basis)',
    subtopicId: 'PLN-ECO-89',
    subtopic: 'Why Mutually Beneficial Trade Happens Even When One Country Is More Productive in Every Good',
    question:
      'In classical trade theory, suppose Country Alpha produces **both wheat and cloth with fewer labor hours per unit** than Country Beta. Why does **David Ricardo’s Principle of Comparative Advantage** STILL predict mutually beneficial trade?',
    questionNe:
      'अन्तर्राष्ट्रिय व्यापार सिद्धान्तअनुसार यदि देश अल्फाले देश बिटाभन्दा **गहुँ र कपडा दुवै थोरै श्रम घण्टामा** उत्पादन गर्न सक्छ भने पनि **डेभिड रिकार्डोको तुलनात्मक लाभ (`Comparative Advantage`)** ले दुवै देशलाई व्यापारबाट फाइदा कसरी देखाउँछ?',
    options: [
      {
        key: 'A',
        text: 'Because trade depends on **relative Opportunity Costs** (*not absolute productivity!*): as long as internal price ratios differ, Alpha specializes in the good where its **relative margin of superiority is greatest** (`lowest opportunity cost`), while Beta exports the good where its **relative disadvantage is smallest**, pushing BOTH countries **beyond their domestic Production Possibility Frontiers (`PPFs`)**',
        textNe: 'व्यापारको आधार निरपेक्ष उत्पादकत्व होइन **सापेक्षिक अवसर लागत (`Opportunity Cost`)** हो: अल्फाले आफू **सबैभन्दा बढी अगाडि** रहेको (*न्यूनतम अवसर लागत*) वस्तुमा र बिटाले आफू **कम पछाडि** परेको वस्तुमा विशिष्टीकरण गरी साट्दा दुवै देशको उपभोग आ–आफ्नो उत्पादन सम्भावना वक्र (**`PPF`**) भन्दा बाहिर उक्लन्छ',
      },
      {
        key: 'B',
        text: 'Because trade only generates gains when one nation enjoys zero labor cost and runs permanent trade deficits',
        textNe: 'एउटा देशले सधैँ घाटा बेहोरेमा मात्र व्यापारबाट लाभ प्राप्त हुन्छ',
      },
      {
        key: 'C',
        text: 'Because Adam Smith proved high-productivity nations should never trade with developing nations',
        textNe: 'एडम स्मिथले विकसित देशले विकासोन्मुख देशसँग कहिल्यै व्यापार गर्नुहुँदैन भनी सिद्ध गरेका थिए',
      },
      {
        key: 'D',
        text: 'Because tariffs raising domestic consumer prices 200% always maximize global economic output',
        textNe: 'आयातमा २००% भन्सार लगाउँदा सधैँ विश्व आर्थिक कल्याण अधिकतम हुन्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Check **Heckscher–Ohlin (`H-O`)** next step: Whereas Ricardo traces Comparative Advantage to **labor-productivity/technology ratios**, **Heckscher–Ohlin** explains comparative advantage via **relative Factor Endowments** (`labor-abundant countries export labor-intensive goods; capital-abundant countries export capital-intensive goods`—paired with **Stolper–Samuelson** showing trade lifts returns to the abundant factor while hurting the scarce factor!).',
    explanationNe:
      'सिद्धान्तको कडी: **एडम स्मिथ** (*निरपेक्ष लाभ*) → **रिकार्डो** (*सापेक्षिक अवसर लागत / श्रम उत्पादकत्व*) → **हेक्चर–ओहलिन (`H-O`)** (*उत्पादन साधन — श्रम/पुँजी प्रचुरता*)!',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Krugman, Obstfeld & Melitz — International Trade: Theory and Policy',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
  {
    id: 'PSC-PLN-1227',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Development Economics — Inequality',
    topicId: 'PLN-ECO',
    topic: '**Lorenz Curve**, **Gini Coefficient (`0` to `1`)** & Simon Kuznets’ **Inverted-U Hypothesis**',
    subtopicId: 'PLN-ECO-90',
    subtopic: 'Measuring Income Concentration (`Area A / (A + B)`) & Structural Transformation Trade-offs',
    question:
      'In development economics, how do the **Lorenz Curve**, the **Gini Coefficient (`G`)**, and **Simon Kuznets’ Inverted-U Curve** formalize income inequality during economic growth?',
    questionNe:
      'विकास अर्थशास्त्रमा **लरेन्ज वक्र (`Lorenz Curve`)**, **गिनी गुणांक (`Gini Coefficient`)** र **सिमोन कुज्नेत्सको उल्टो U (`Inverted-U`) सिद्धान्त** ले आर्थिक वृद्धि र असमानताको सम्बन्ध कसरी व्याख्या गर्दछन्?',
    options: [
      {
        key: 'A',
        text: 'Gini = `1.0` represents absolute perfect income equality where everyone earns identically',
        textNe: 'गिनी गुणांक `१.०` ले सम्पूर्ण नागरिकको आय पूर्ण बराबर (`Perfect Equality`) भएको अवस्था जनाउँछ',
      },
      {
        key: 'B',
        text: 'The **Lorenz Curve** plots cumulative population share vs cumulative income share (`45° diagonal = Perfect Equality`); **Gini = `Area between diagonal & Lorenz curve / Total triangle area`** (`0` = perfect equality, `1` = one person owns 100%); and **Kuznets’ Inverted-U** posits inequality **first widens** as labor shifts from equal low-wage agriculture into high-wage urban industry, then **narrows** once education, unionization & welfare states mature',
        textNe: '**लरेन्ज वक्र** ले जनसङ्ख्या प्रतिशत र आय प्रतिशतबीचको सञ्जित वितरण देखाउँछ (`४५° रेखा = पूर्ण समानता`); **गिनी गुणांक** (`0` = पूर्ण समानता, `1` = एकै व्यक्तिमा शतप्रतिशत आय) ले वक्रको क्षेत्रफल अनुपात नाप्छ; अनि **कुज्नेत्सको उल्टो `U`** अनुसार विकासको प्रारम्भमा कृषिबाट सहरिया उद्योगमा श्रम सर्दा **असमानता पहिले बढ्छ र पछि शिक्षा/कल्याणकारी नीतिसँगै घट्छ**',
      },
      {
        key: 'C',
        text: 'Lorenz Curve slopes strictly downward from top-left `(0,100)` to bottom-right `(100,0)`',
        textNe: 'लरेन्ज वक्र बायाँ माथिबाट दायाँ तलतिर घट्दो क्रममा झर्दछ',
      },
      {
        key: 'D',
        text: 'Kuznets proved economic growth permanently eliminates all inequality on day one without public policy',
        textNe: 'कुज्नेत्सले नीतिबिना नै पहिलो दिनदेखि आर्थिक वृद्धिले असमानता शून्य पार्छ भनी सिद्ध गरेका थिए',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Important **Nepal empirical context (`NLSS-IV 2022/23`)** & **Piketty’s Critique**: **NLSS-IV** measured Nepal’s **consumption Gini around `0.30`** (*down slightly from `0.328` in NLSS-III!*); meanwhile **Thomas Piketty (`Capital in the 21st Century`)** challenged Kuznets by showing rich-country inequality surged back upward whenever **`r > g`** (*capital return outpacing growth*)!',
    explanationNe:
      'नेपाल तथ्याङ्क (`NLSS-IV`): नेपालको उपभोग **गिनी गुणांक `०.३०`** (*पहिले ०.३२८ बाट सुधार*) रहेको छ; अनि आधुनिक अर्थशास्त्री **थोमस पिकेटी** ले `r > g` हुँदा असमानता पुनः बढ्ने देखाएका छन्!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Todaro & Smith Economic Development; NSO NLSS-IV (2024)',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
  {
    id: 'PSC-PLN-1228',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Welfare & Development Measurement',
    topicId: 'PLN-DEV',
    topic: 'Amartya Sen’s **Capability Approach** (`Functionings` vs `Capabilities`) & Global **`MPI`**',
    subtopicId: 'PLN-DEV-31',
    subtopic: 'Why Income/Commodities Are Mere Means Toward Substantive Human Freedoms (*Development as Freedom*)',
    question:
      'Rejecting narrow income-only GDP and subjective utilitarian metrics, what conceptual framework underpins **Amartya Sen’s Capability Approach** and the **Multidimensional Poverty Index (`MPI`)**?',
    questionNe:
      'केवल प्रतिव्यक्ति आय (`GDP`) वा उपयोगितावादभन्दा माथि उठेर **अमर्त्य सेनको क्षमता दृष्टिकोण (`Capability Approach`)** र **बहुआयामिक गरिबी सूचकाङ्क (`MPI`)** ले विकास र गरिबीलाई कसरी परिभाषित गर्दछन्?',
    options: [
      {
        key: 'A',
        text: 'Sen defines poverty solely as owning fewer than three luxury automobiles per household',
        textNe: 'सेनले गरिबीलाई केवल प्रतिपरिवार तीनवटा विलासी कार नहुनुका रूपमा परिभाषित गरेका छन्',
      },
      {
        key: 'B',
        text: 'Sen distinguishes **Commodities** (*means*) from **Functionings** (*beings and doings actually achieved — being healthy, educated, participating in civic life*) and **Capabilities** (*a person’s **real substantive freedom** to choose valuable lives they have reason to value*); operationalized via **OPHI/UNDP `MPI` (`3 equally weighted dimensions — Health, Education, Living Standards` across `10 indicators`, `k = 1/3` deprivation cutoff**)',
        textNe: 'सेनले साधन (**वस्तु/आय**) भन्दा व्यक्तिले वास्तवमा बाँच्न/गर्न सक्ने अवस्था (**`Functionings`** — स्वस्थ, शिक्षित, मर्यादित सहभागिता) र ती रोज्ने **वास्तविक स्वतन्त्रता (`Capabilities`)** नै विकास हो भनेका छन्; जसको व्यावहारिक मापन **`MPI` ले स्वास्थ्य, शिक्षा र जीवनस्तर (`३ आयाम, १० सूचक, १/३ वञ्चिती सीमा`)** मार्फत गर्दछ',
      },
      {
        key: 'C',
        text: 'MPI measures exclusively daily stock-market capitalization across 10 financial indicators',
        textNe: 'MPI ले केवल सेयर बजार पुँजीकरणका १० वित्तीय सूचकमात्र नाप्दछ',
      },
      {
        key: 'D',
        text: 'Sen argued literacy and preventative healthcare have zero intrinsic relevance to economic development',
        textNe: 'सेनले साक्षरता र स्वास्थ्य विकासका लागि पूर्णतः असान्दर्भिक भएको तर्क गरे',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Memorize **Nepal’s 10 `MPI` Indicators (`3 × 1/3`)**: **Health** (*Nutrition, Child Mortality* — `1/6` each); **Education** (*Years of Schooling, School Attendance* — `1/6` each); **Living Standards** (*Cooking Fuel, Sanitation, Drinking Water, Electricity, Housing, Assets* — `1/18` each)! Nepal’s **2021 MPI** showed multidimensional poverty halved (`~30.1% → 17.4%`)!',
    explanationNe:
      'नेपाल `MPI` नतिजा: ३ आयाम (**स्वास्थ्य `१/३`, शिक्षा `१/३`, जीवनस्तर `१/३`**) भित्र १० सूचक रहन्छन्; नेपालको बहुआयामिक गरिबी झन्डै आधा (**`१७.४%`**) मा झरेको छ!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Amartya Sen (Development as Freedom) & NPC/OPHI Nepal MPI Report',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
  {
    id: 'PSC-PLN-1229',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Public Economics — Market Failures',
    topicId: 'PLN-ECO',
    topic: 'Samuelson **Pure Public Goods** (`Non-Rival + Non-Excludable`) vs **Common-Pool Resources** (`Tragedy of the Commons`)',
    subtopicId: 'PLN-ECO-91',
    subtopic: 'Why Free-Riders Underfund Streetlights While Polycentric Community Forestry Solves CPR Depletion',
    question:
      'In public finance taxonomy (`Rivalry × Excludability`), why do **Pure Public Goods** suffer **market under-provision (`Free-Rider Problem`)**, whereas **Common-Pool Resources (`CPRs`)** face **over-extraction (`Tragedy of the Commons`)** unless governed via **Elinor Ostrom’s institutional design**?',
    questionNe:
      'सार्वजनिक वित्त वर्गीकरणमा **शुद्ध सार्वजनिक वस्तु (`Public Goods`)** बजारबाट कम आपूर्ति हुनु (`Free-Rider`) र **साझा स्रोत (`Common-Pool Resources`)** को अतिदोहन (`Tragedy of the Commons`) हुनुको आर्थिक कारण अनि **एलिनोर ओस्ट्रोम** को समाधान के हो?',
    options: [
      {
        key: 'A',
        text: '**Pure Public Goods** (*national defense, street lighting, flood-control levees*) are **Non-Rival AND Non-Excludable**—making private pricing impossible because **free-riders enjoy benefits without paying** (*solved by tax-financed public provision via **vertical summation of marginal benefits `ΣMB = MC`**!*); **CPRs** (*village pastures, groundwater, forests*) are **Non-Excludable YET Rival** (*one’s catch shrinks another’s!*), causing depletion unless governed via **self-organized user rules, monitoring & graduated sanctions** (**Ostrom’s 8 Principles — famously exemplified by Nepal’s Community Forests!**)',
        textNe: '**शुद्ध सार्वजनिक वस्तु** (*राष्ट्रिय सुरक्षा, सडक बत्ती*) **गैर–प्रतिस्पर्धी र गैर–बहिष्कारयोग्य** हुने हुँदा शुल्क नतिर्ने **Free-Rider** का कारण निजी क्षेत्रले बनाउँदैन (*करबाट राज्यले जुटाउनुपर्ने, **`ΣMB = MC`** *); उता **साझा स्रोत (`CPR` — वन, चरण, भूमिगत जल)** **गैर–बहिष्कारयोग्य तर प्रतिस्पर्धी (`Rival`)** हुने हुँदा अतिदोहन हुन्छ—जसलाई **एलिनोर ओस्ट्रोम** ले सामुदायिक नियम, अनुगमन र दण्ड–पुरस्कार (*नेपालका सामुदायिक वन उपभोक्ता समूह यसको विश्वप्रसिद्ध नमुना!*) बाट दिगो व्यवस्थापन सम्भव हुने प्रमाणित गरिन्',
      },
      {
        key: 'B',
        text: 'Public goods are strictly rivalrous and easily fenced off to exclude non-payers',
        textNe: 'सार्वजनिक वस्तुहरू सधैँ अति–प्रतिस्पर्धी र सहजै बहिष्कार गर्न सकिने हुन्छन्',
      },
      {
        key: 'C',
        text: 'Club goods like toll highways and encrypted cable TV suffer total non-excludability',
        textNe: 'टोल राजमार्ग र केबल टिभीजस्ता क्लब वस्तुमा कसैलाई शुल्क नतिरी रोक्न सकिँदैन',
      },
      {
        key: 'D',
        text: 'Ostrom proved communities can never manage irrigation canals without central armed police control',
        textNe: 'ओस्ट्रोमले स्थानीय समुदायले सिँचाइ वा वन कहिल्यै व्यवस्थापन गर्न नसक्ने प्रमाणित गरिन्',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Complete the **2×2 Goods Matrix** cleanly: (1) **Private Goods** (`Rival + Excludable`: rice, shoes); (2) **Club Goods** (`Non-Rival + Excludable`: toll bridge, Netflix, private parks); (3) **Common-Pool Resources** (`Rival + Non-Excludable`: Nepal farmer-managed irrigation `FMIS` & community forests—Ostrom’s 2009 Nobel research featured **Nepal’s FMIS irrigation systems** explicitly!); (4) **Public Goods** (`Non-Rival + Non-Excludable`: clean air, lighthouse)!',
    explanationNe:
      '२×२ तालिका: **निजी** (प्रतिस्पर्धी + बहिष्कारयोग्य), **क्लब** (गैर–प्रतिस्पर्धी + बहिष्कारयोग्य), **साझा स्रोत `CPR`** (प्रतिस्पर्धी + गैर–बहिष्कारयोग्य — **ओस्ट्रोमको २००९ नोबेल अध्ययनमा नेपालका किसान सिँचाइ प्रणाली `FMIS` समेत परेका थिए!**), र **सार्वजनिक** (दुवै गैर)!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Samuelson (1954), Elinor Ostrom (Governing the Commons) & Rosen Public Finance',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
  {
    id: 'PSC-PLN-1230',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Environmental & Welfare Economics',
    topicId: 'PLN-ECO',
    topic: 'Correcting Externalities — **Arthur Pigou’s Tax/Subsidy** (`SMC = PMC + MEC`) vs **Coase Theorem**',
    subtopicId: 'PLN-ECO-92',
    subtopic: 'Why Polluters Over-Produce Unless External Marginal Damage Is Internalized & Bargaining Limits',
    question:
      'When a cement factory emits dust harming nearby orchards (**Negative Externality**), how do **Pigouvian Corrective Taxes** and the **Coase Theorem** propose restoring allocative efficiency (`SMC = SMB`)?',
    questionNe:
      'कुनै कारखानाको धुलो/प्रदूषणले नजिकको बगैँचामा क्षति पुर्‍याउँदा (**नकारात्मक बाह्यता**), **पिगुको कर (`Pigouvian Tax`)** र **कोस प्रमेय (`Coase Theorem`)** ले आर्थिक दक्षता (`SMC = SMB`) कसरी पुनर्स्थापित गर्दछन्?',
    options: [
      {
        key: 'A',
        text: 'Markets naturally price externalities cleanly by closing all orchards permanently without compensation',
        textNe: 'बजारले बगैँचा सधैँका लागि बन्द गरिदिएर स्वतः बाह्यता हटाउँदछ',
      },
      {
        key: 'B',
        text: 'Because private markets equate only `PMC = PMB` (*ignoring **Marginal External Cost `MEC`*** → **over-production**!), **Pigou** adds a per-unit **tax equal to `MEC` at the socially optimal output** (`so the polluter pays SMC = PMC + MEC`); conversely, **Ronald Coase** showed that **IF property rights are clearly defined AND transaction costs are zero**, private parties bargain directly to the **exact same efficient output regardless of who holds the initial right** (*though large-numbers pollution still requires Pigouvian/cap-and-trade regulation!*)' ,
        textNe: 'निजी बजारले बाह्य क्षति (**`MEC`**) नहेरी **`PMC = PMB`** मा अत्यधिक उत्पादन गर्ने हुँदा **पिगु (`Pigou`)** ले सामाजिक इष्टतम बिन्दुको `MEC` बराबर **प्रति एकाइ कर** लगाएर लागत आन्तरिकीकरण गर्दछन्; उता **रोनाल्ड कोस (`Coase Theorem`)** ले **सम्पत्ति अधिकार स्पष्ट र कारोबार लागत (`Transaction Cost`) शून्य भए** अधिकार जोसँग भए पनि प्रत्यक्ष मोलमोलाइबाट एउटै दक्ष नतिजा निस्कन्छ भन्दछन् (*तर धेरै पीडित हुँदा राज्यको कर/नियमन नै चाहिन्छ*)',
      },
      {
        key: 'C',
        text: 'Pigou recommended paying subsidies to polluting factories to dump twice as much waste into rivers',
        textNe: 'पिगुले नदीमा दोब्बर फोहोर फाल्न कारखानलाई थप अनुदान दिन सुझाएका थिए',
      },
      {
        key: 'D',
        text: 'Coase Theorem states bargaining works best when property ownership is ambiguous and legal fees are infinite',
        textNe: 'कोस प्रमेयअनुसार स्वामित्व अस्पष्ट र कानुनी खर्च अनन्त हुँदा निजी मोलमोलाइ उत्तम काम गर्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Reverse case (**Positive Externality** — e.g., *vaccines, beekeeping beside apple orchards, basic R&D*): Since **`SMB = PMB + MEB > PMB`**, private markets **UNDER-produce** socially valuable goods—corrected via a **Pigouvian Subsidy** equal to Marginal External Benefit (`MEB`)!',
    explanationNe:
      'विपरीत अवस्था (**सकारात्मक बाह्यता** — खोप, शिक्षा, मौरी र स्याउ बगैँचा): निजी बजारले आवश्यकताभन्दा **कम उत्पादन** गर्ने हुँदा **`MEB` बराबर सरकारी अनुदान (`Subsidy`)** दिएर इष्टतम स्तरमा पुर्‍याइन्छ!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Gruber — Public Finance & Public Policy (Externalities, Pigou & Coase)',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
  {
    id: 'PSC-PLN-1231',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Macroeconomics & Debt Sustainability',
    topicId: 'PLN-ECO',
    topic: 'Sovereign Debt Dynamics (`r − g`) & Fiscal–Monetary Policy Mix Under Central Bank Independence',
    subtopicId: 'PLN-ECO-93',
    subtopic: 'Debt-to-GDP Law of Motion `Δd = ((r − g)/(1 + g))d − pb` & Debt-Stabilizing Primary Surplus',
    question:
      'In macroeconomic fiscal policy (`Δd = ((r − g)/(1 + g))·d − pb`, where `r` = real interest rate, `g` = real GDP growth, `d` = debt/GDP, `pb` = primary budget balance), what triggers an explosive **debt-snowball trap**?',
    questionNe:
      'समष्टिगत अर्थशास्त्रको ऋण दिगोपन समीकरण (`Δd = ((r − g)/(1 + g))·d − pb`) अनुसार कहिले देश **ऋणको हिम–डल्लो पासो (`Debt-Snowball Trap`)** मा फस्ने जोखिम उच्च हुन्छ?',
    options: [
      {
        key: 'A',
        text: 'When real interest rate **`r` persistently exceeds real GDP growth `g` (`r > g`)** while running continuous **primary budget deficits (`pb < 0`)**—compounding existing debt-to-GDP faster than economic output expands unless offset by growth-enhancing investment (`raising g`), concessional borrowing (`lowering r`), or **primary fiscal surpluses**; whereas uncoordinated expansionary deficits paired with hyper-tight monetary policy **crowd out private investment** via elevated real interest rates',
        textNe: 'जब **वास्तविक ब्याजदर (`r`)** निरन्तर **वास्तविक आर्थिक वृद्धिदर (`g`) भन्दा माथि (`r > g`)** रहन्छ र सँगै **प्राथमिक बजेट घाटा (`pb < 0`, ब्याजबाहेकको खर्च > राजस्व)** चल्दछ, तब अर्थतन्त्र बढ्नुभन्दा छिटो ऋण/GDP अनुपात थुप्रिँदै जान्छ; यसलाई रोक्न उच्च–प्रतिफलयुक्त पुँजीगत खर्चबाट **`g` बढाउने**, सहुलियतपूर्ण ऋणबाट **`r` घटाउने** वा प्राथमिक बचत कायम गर्ने तथा मौद्रिक–वित्त नीति समन्वय आवश्यक हुन्छ',
      },
      {
        key: 'B',
        text: 'Whenever GDP growth `g = 12%` and concessional real interest `r = -2%` with primary budget surpluses',
        textNe: 'जब आर्थिक वृद्धिदर `१२%` र वास्तविक ब्याजदर `-२%` सँगै प्राथमिक बजेट बचतमा हुन्छ',
      },
      {
        key: 'C',
        text: 'Printing unlimited central-bank money to cover unproductive recurrent consumption permanently eliminates inflation',
        textNe: 'केन्द्रीय बैंकबाट असीमित नोट छापेर चालु खर्च चलाउँदा मुद्रास्फीति सधैँ शून्य रहन्छ',
      },
      {
        key: 'D',
        text: 'Public debt ratios automatically shrink to zero whenever real interest rates jump from 2% to 25%',
        textNe: 'वास्तविक ब्याजदर २% बाट २५% पुग्दा सार्वजनिक ऋण अनुपात स्वतः शून्यमा झर्दछ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Connect cleanly to **Nepal’s Fiscal Reality (`2080/81`)**: Nepal’s **Public Debt-to-GDP** climbed from `~25%` (2073 BS) to **`~42–44%`** recently (`Domestic + External`), while **recurrent expenditure & debt-servicing** crowded out low **capital expenditure execution**—meaning **concessional foreign loans (`low r`) spent on high-return infrastructure (`high g`)** remain sustainable, whereas **high-cost short-term borrowing for recurrent consumption (`r > g` + `pb < 0`)** is dangerous!',
    explanationNe:
      'नेपालको वित्तीय सन्दर्भ: नेपालको **सार्वजनिक ऋण/GDP अनुपात `~४२–४४%`** पुगेको सन्दर्भमा **सस्तो वैदेशिक सहुलियत ऋण (`कम r`)** उत्पादनशील पूर्वाधार (`उच्च g`) मा खर्च भए दिगो हुन्छ, तर चालु खर्चका लागि महँगो ऋण लिँदा जोखिम बढ्दछ!',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'IMF Sovereign Debt Sustainability Framework & Blanchard Macroeconomics',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
  {
    id: 'PSC-PLN-1232',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Public Financial Management — Budgeting',
    topicId: 'PLN-DEV',
    topic: '**Gender Responsive Budgeting (`GRB`)** (`Direct / Indirect / Neutral`) & **Climate/Green Budgeting** in Nepal',
    subtopicId: 'PLN-DEV-32',
    subtopic: 'Three-Band MoF Scoring (`≥50%`, `20–50%`, `<20%`) Under Nepal’s MTEF Program Classification',
    question:
      'Practiced formally by Nepal’s **Ministry of Finance** since **FY 2064/65 BS**, how does **Gender Responsive Budgeting (`GRB` / लैङ्गिक उत्तरदायी बजेट)** score and classify every annual government program?',
    questionNe:
      'वि.सं. **२०६४/६५** देखि नेपालको अर्थ मन्त्रालयले अभ्यास गर्दै आएको **लैङ्गिक उत्तरदायी बजेट (`GRB`)** ले सरकारी कार्यक्रमहरूको वर्गीकरण कसरी गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'Grants separate parallel budgets strictly for women-only ministries while banning male beneficiaries from health clinics',
        textNe: 'स्वास्थ्य र शिक्षामा पुरुष लाभग्राहीलाई निषेध गरी महिलाका लागि मात्र अलग समानान्तर बजेट चलाउँछ',
      },
      {
        key: 'B',
        text: 'Evaluates all programs across **5 gender criteria (`participation, capacity, benefit-sharing, employment/income & time-use relief` — max `100` pts)**: scoring **`≥50` points = Directly Gender-Responsive (`प्रत्यक्ष उत्तरदायी`)**, **`20–49` points = Indirectly Gender-Responsive (`अप्रत्यक्ष उत्तरदायी`)**, and **`<20` points = Neutral (`तटस्थ`)**—complemented alongside Nepal’s **Climate Change Budget Coding (`Highly/Relevant/Neutral`)** inside **LMBIS**',
        textNe: 'सबै विकास कार्यक्रमलाई **५ सूचक (`सहभागिता, क्षमता विकास, लाभ बाँडफाँट, रोजगारी/आय वृद्धि र समय–बोझ न्यूनीकरण`, कुल `१००` अङ्क)** मा मूल्याङ्कन गरी **`५०+` अङ्क = प्रत्यक्ष लैङ्गिक उत्तरदायी**, **`२०–४९` अङ्क = अप्रत्यक्ष उत्तरदायी**, र **`२० भन्दा कम` = तटस्थ** भनी वर्गीकरण गरिन्छ—जस्तैगरी **LMBIS** मा **जलवायु परिवर्तन बजेट कोडिङ** समेत लागू छ',
      },
      {
        key: 'C',
        text: 'Every road and hydropower program scoring under 50 points is automatically illegal and defunded',
        textNe: '५० अङ्कभन्दा कम पाउने सबै सडक र जलविद्युत् आयोजनाको बजेट स्वतः खारेज गरिन्छ',
      },
      {
        key: 'D',
        text: 'GRB uses exclusively alphabetical grades A–Z assigned randomly after fiscal year-end closure',
        textNe: 'आर्थिक वर्ष सकिएपछि अनियमित रूपमा A–Z अक्षर ग्रेड मात्र बाँड्ने गरिन्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'High-yield MoF budgeting detail: Notice the **exact 5 indicators worth `20` points each (`5 × 20 = 100`)** used by Nepal’s **Gender Responsive Budget Committee (`GRBC`)**! Recent federal budgets classify **~40%+ of total budget** as *Directly Gender-Responsive*, embedding equity inside mainstream spending rather than segregating token "women’s pockets".',
    explanationNe:
      'अङ्क विभाजन: ५ वटै सूचक (**सहभागिता, क्षमता, लाभ, रोजगारी/आय, समय–बचत**) बराबर **२०–२० अङ्क** का हुन्छन् (`५ × २० = १००`); **`५०+` = प्रत्यक्ष**, **`२०–४९` = अप्रत्यक्ष**, **`<२०` = तटस्थ**!',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Ministry of Finance Nepal — Gender Responsive & Climate Budget Guidelines',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
  {
    id: 'PSC-PLN-1233',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Project Appraisal & Risk Analysis',
    topicId: 'PLN-DEV',
    topic: '**Shadow Pricing (`Economic Cost-Benefit Analysis`)**, **Sensitivity Analysis** vs **Monte Carlo Risk Simulation**',
    subtopicId: 'PLN-DEV-33',
    subtopic: 'Why Public Projects Replace Distorted Market Wages/Tariffs With True Social Opportunity Costs',
    question:
      'During **Economic Cost–Benefit Analysis (`ECBA`)** of public infrastructure (*unlike private Financial CBA*), why do planners apply **Shadow Prices**, **Sensitivity Analysis**, and **Monte Carlo Simulation**?',
    questionNe:
      'निजी वित्तीय विश्लेषणभन्दा फरक, सार्वजनिक विकास आयोजनाको **आर्थिक लागत–लाभ विश्लेषण (`ECBA`)** गर्दा **छाया मूल्य (`Shadow Pricing`)**, **संवेदनशीलता विश्लेषण (`Sensitivity Analysis`)** र **मोन्टे कार्लो सिमुलेसन** किन प्रयोग गरिन्छ?',
    options: [
      {
        key: 'A',
        text: 'Market prices distorted by taxes, subsidies, import tariffs, monopoly power, or surplus unemployed rural labor misstate true **Social Opportunity Cost**—so **Shadow Prices** adjust financial prices (`e.g., Shadow Wage Rate < statutory minimum wage where underemployment exists; excluding mere transfer taxes/subsidies!`) to measure true national welfare; **Sensitivity Analysis** tests **`NPV/EIRR`** by varying one risky input at a time (`+20% capex`, `-15% demand`), while **Monte Carlo** simulates **thousands of simultaneous probability distributions**',
        textNe: 'कर, अनुदान, भन्सार वा बेरोजगारीले विकृत पारेका बजार मूल्यले वास्तविक **सामाजिक अवसर लागत (`Social Opportunity Cost`)** नदेखाउने भएकाले **छाया मूल्य** प्रयोग गरिन्छ (*जस्तै बेरोजगारी भएको ठाउँमा छाया ज्याला र कर/अनुदान जस्ता हस्तान्तरण भुक्तानी हटाउने*); अनि **संवेदनशीलता विश्लेषण** ले एक–एक जोखिम घटक बदलेर **`NPV/EIRR` जाँच्दछ** भने **मोन्टे कार्लो सिमुलेसन** ले हजारौँ सम्भावित परिदृश्य एकैसाथ परीक्षण गर्दछ',
      },
      {
        key: 'B',
        text: 'Shadow pricing artificially hides corrupt kickbacks by doubling private contractor profits silently',
        textNe: 'छाया मूल्यले ठेकेदारको नाफा दोब्बर लुकाउन गोप्य खाता बनाउने काम गर्दछ',
      },
      {
        key: 'C',
        text: 'Economic CBA includes VAT and excise taxes as pure national economic benefits created out of thin air',
        textNe: 'आर्थिक विश्लेषणमा VAT र करलाई देशको वास्तविक नयाँ सम्पत्ति उत्पादनका रूपमा जोडिन्छ',
      },
      {
        key: 'D',
        text: 'Monte Carlo simulation eliminates all construction risk so bridges never need engineering stress testing',
        textNe: 'मोन्टे कार्लो सिमुलेसन गरेपछि पुलको इन्जिनियरिङ भार परीक्षण गर्नु नै पर्दैन',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Watch **Financial (`FIRR/FNPV`) vs Economic (`EIRR/ENPV`)** distinction: A subsidized municipal bus system or rural health clinic often shows **negative Financial `NPV`** (*user fees below cost*), yet shows strongly **positive Economic `NPV`** once **time savings, reduced carbon/health burdens & shadow benefits** are valued at true **social discount rates (`~10–12%`)**!',
    explanationNe:
      'महत्त्वपूर्ण भेद: ग्रामीण अस्पताल वा सार्वजनिक बस सेवामा **वित्तीय `NPV` ऋणात्मक** देखिए पनि समय–बचत र स्वास्थ्य लाभ जोड्दा **आर्थिक `NPV/EIRR` उच्च धनात्मक** हुने भएकाले राज्यले लगानी गर्दछ!',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'ADB Guidelines for Economic Analysis of Projects & NPC Project Bank Manual',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
  {
    id: 'PSC-PLN-1234',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Public Administration Theory',
    topicId: 'PLN-MGT',
    topic: 'Critiques of **Max Weber’s Ideal Bureaucracy** — **Robert Merton’s `Goal Displacement`** & **Lipsky’s `Street-Level Bureaucracy`**',
    subtopicId: 'PLN-MGT-26',
    subtopic: 'Why Impersonal Rules Become Ritualistic Red Tape & How Frontline Clerks Shape Real Policy',
    question:
      'While **Max Weber** praised **rational-legal bureaucracy** for technical precision and impartiality, what structural dysfunctions and frontline realities did **Robert K. Merton** and **Michael Lipsky** expose?',
    questionNe:
      '**म्याक्स वेबर** ले कर्मचारीतन्त्रको तार्किक दक्षता प्रशंसा गरे तापनि **रोबर्ट के. मर्टन (`Goal Displacement`)** र **माइकल लिप्स्की (`Street-Level Bureaucracy`)** ले कस्ता वास्तविक विकृति र व्यवहार उजागर गरे?',
    options: [
      {
        key: 'A',
        text: '**Merton** demonstrated **“Trained Incapacity” & `Goal Displacement`**—where rigid adherence to procedural rules **turns rules from MEANS into ENDS-in-themselves**, blinding officials to citizens’ real problem (`bureaucratic red tape`!); meanwhile **Lipsky** proved **“Street-Level Bureaucrats”** (*police, ward clerks, teachers, nurses*) **de facto make public policy** through everyday **discretion & coping routines** under heavy caseloads and scarce resources',
        textNe: '**मर्टन** ले **“प्रशिक्षित असक्षमता (`Trained Incapacity`)” र `लक्ष्य विस्थापन (Goal Displacement)`** देखाए—जहाँ कार्यविधि र नियम साधन नभई **साध्य स्वयं बन्छन्** र नागरिकको वास्तविक समस्या ओझेलमा पर्छ (*लालफिताशाही!*); उता **लिप्स्की** ले **फ्रन्टलाइन कर्मचारी** (*प्रहरी, वडा सचिव, शिक्षक, नर्स*) ले सीमित स्रोत र उच्च चापबीच प्रयोग गर्ने **दैनिक स्वविवेकले नै व्यवहारमा वास्तविक सार्वजनिक नीति निर्माण** गर्ने प्रमाणित गरे',
      },
      {
        key: 'B',
        text: 'Merton argued abolishing written files completely creates error-free impartial justice',
        textNe: 'मर्टनले सबै लिखित अभिलेख हटाएमा कर्मचारीतन्त्र पूर्णतः त्रुटिरहित बन्ने तर्क गरे',
      },
      {
        key: 'C',
        text: 'Lipsky claimed frontline hospital nurses and teachers possess zero real-world discretion',
        textNe: 'लिप्स्कीले विद्यालय शिक्षक र वडा कर्मचारीसँग व्यवहारमा कुनै स्वविवेक नहुने दाबी गरे',
      },
      {
        key: 'D',
        text: 'Weber invented charismatic hereditary monarchy as the sole definition of modern bureaucracy',
        textNe: 'वेबरले वंशानुगत राजतन्त्रलाई नै आधुनिक कर्मचारीतन्त्रको एकमात्र रूप मानेका थिए',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Pair cleanly with **Herbert Simon’s `Bounded Rationality` (`Satisficing` instead of omniscient optimization)** and **Parkinson’s Law (*"Work expands to fill the time available"*)**—essential administrative theory tools for PSC Public Management essays!',
    explanationNe:
      'समपूरक सिद्धान्त: **हर्बर्ट साइमन (`सीमित तार्किकता — Satisficing`)** र **पार्किन्सन नियम** समेत वेबरपछिको व्यावहारिक प्रशासन बुझ्न महत्त्वपूर्ण छन्।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Robert Merton (Social Theory and Social Structure) & Michael Lipsky (Street-Level Bureaucracy)',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
  {
    id: 'PSC-PLN-1235',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Management & Organizational Behavior',
    topicId: 'PLN-MGT',
    topic: 'Motivation Theories — **McGregor (`Theory X/Y`)**, **Ouchi (`Theory Z`)**, **Alderfer (`ERG`)** & **McClelland (`nAch`)**',
    subtopicId: 'PLN-MGT-27',
    subtopic: 'Frustration-Regression vs Progressive Satisfaction & Participative Long-Term Commitment',
    question:
      'Which matching across classic **Management Motivation Frameworks** (*beyond Maslow’s 5-tier pyramid*) is **100% accurate**?',
    questionNe:
      'व्यवस्थापन र सङ्गठनात्मक व्यवहारका प्रसिद्ध **उत्प्रेरणा सिद्धान्तहरू** (`McGregor`, `Ouchi`, `Alderfer`, `McClelland`) बीचको कुन विवरण **शतप्रतिशत सही** छ?',
    options: [
      {
        key: 'A',
        text: 'McGregor’s Theory Y assumes workers inherently hate work and respond solely to coercion and threats',
        textNe: 'म्याकग्रेगरको थ्योरी `Y` ले कर्मचारी स्वाभाविक रूपमा कामचोर भई डर–त्रासबाट मात्र काम गर्छन् भन्दछ',
      },
      {
        key: 'B',
        text: '**McGregor’s `Theory X / Y`** (*authoritarian assumption that workers shirk unless coerced vs self-directed creative potential under autonomy*); **William Ouchi’s `Theory Z`** (*Japanese–American hybrid stressing **lifetime/long-term trust, consensus decisions & holistic welfare***); **Alderfer’s `ERG`** (*condenses Maslow into **Existence, Relatedness, Growth**—allowing **simultaneous activation & Frustration-Regression**!*); and **McClelland’s Three Needs** (**`nAch` Achievement**, **`nAff` Affiliation**, **`nPow` Institutional Power**)',
        textNe: '**म्याकग्रेगरको `Theory X / Y`** (*`X`: कडाइ–नियन्त्रण चाहिने, `Y`: स्व–निर्देशित सिर्जनशीलता*); **ओचीको `Theory Z`** (*जापानी–अमेरिकी शैली — दीर्घकालीन विश्वास, सहमति र सामूहिक उत्तरदायित्व*); **एल्डरफरको `ERG`** (*`Existence, Relatedness, Growth` — बहु–आवश्यकता एकैसाथ चल्ने र **`Frustration–Regression`** समेट्ने*); र **म्याक्लेलेन्डका तीन आवश्यकता** (**उपलब्धि `nAch`, आत्मीयता `nAff`, शक्ति `nPow`**)',
      },
      {
        key: 'C',
        text: 'Alderfer’s ERG insists lower survival needs must remain 100% fulfilled permanently before growth needs ever appear',
        textNe: 'एल्डरफरको `ERG` ले तल्लो तह पूर्ण नभई माथिल्लो आवश्यकता कहिल्यै नदेखिने कडा नियम मान्दछ',
      },
      {
        key: 'D',
        text: 'Ouchi’s Theory Z advocates hiring & firing employees daily with zero organizational loyalty',
        textNe: 'ओचीको थ्योरी `Z` ले दैनिक कर्मचारी निष्कासन र शून्य सङ्गठनात्मक विश्वासको वकालत गर्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Watch **McClelland’s leadership insight**: High **`nAch` (*Need for Achievement*)** makes stellar individual contributors/entrepreneurs (*seeking moderate calculated risk & fast feedback*), whereas top public executives actually need high **Socialized/Institutional `nPow`** (*empowering organizations cleanly rather than micromanaging solo tasks*) paired with moderate-low `nAff` (*able to make tough impartial discipline calls!*).',
    explanationNe:
      'नेतृत्व सूक्ष्मता: उत्कृष्ट कार्यकारी व्यवस्थापक बन्न व्यक्तिगत **`nAch`** मात्र होइन **संस्थागत शक्ति चाहना (`Socialized nPow`)** र निष्पक्ष निर्णय लिन सक्ने सन्तुलन आवश्यक मानिन्छ!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Robbins & Judge — Organizational Behavior (Motivation Concepts)',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
  {
    id: 'PSC-PLN-1236',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability & IQ',
    subject: 'IQ — Number Series',
    topicId: 'PLN-IQ',
    topic: 'Doubling-Plus-One Recursive Number Series',
    subtopicId: 'PLN-IQ-131',
    subtopic: 'Pattern `aₙ = 2·aₙ₋₁ + 1` (Equivalently Powers-of-2 Differences)',
    question:
      'Find the missing next term in the number sequence: **`2, 5, 11, 23, 47, 95, ?`**',
    questionNe:
      'सङ्ख्या अनुक्रममा प्रश्नवाचक चिन्ह (`?`) को स्थानमा आउने अर्को सङ्ख्या पत्ता लगाउनुहोस्: **`२, ५, ११, २३, ४७, ९५, ?`**',
    options: [
      { key: 'A', text: '`189`', textNe: '`१८९`' },
      { key: 'B', text: '**`191`**', textNe: '**`१९१`**' },
      { key: 'C', text: '`190`', textNe: '`१९०`' },
      { key: 'D', text: '`193`', textNe: '`१९३`' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Each term follows **`(previous × 2) + 1`**: `2×2+1=5`, `5×2+1=11`, `11×2+1=23`, `23×2+1=47`, `47×2+1=95`, and **`95×2+1 = 191`** (equivalently differences double: `+3, +6, +12, +24, +48, +96` → `95 + 96 = 191`)!',
    explanationNe:
      'नियम **`(अघिल्लो × २) + १`**: `९५ × २ + १ = १९१` (*अन्तरक्रम `+३, +६, +१२, +२४, +४८, +९६` बाट पनि `९५ + ९६ = १९१` आउँछ*)।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC IQ — Recursive Number Sequences',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
  {
    id: 'PSC-PLN-1237',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability & IQ',
    subject: 'IQ — Coding & Decoding',
    topicId: 'PLN-IQ',
    topic: 'Uniform Alphabet Shift Cipher (`+2` Positional Mapping)',
    subtopicId: 'PLN-IQ-132',
    subtopic: 'Mapping `NEPAL → PGRCN` to Decode Target Word `PATAN`',
    question:
      'In a certain code language, **`NEPAL`** is written as **`PGRCN`**. Following the exact same rule, how is **`PATAN`** coded?',
    questionNe:
      'कुनै निश्चित कूट भाषामा **`NEPAL`** लाई **`PGRCN`** लेखिन्छ भने सोही नियमअनुसार **`PATAN`** लाई के लेखिन्छ?',
    options: [
      { key: 'A', text: '`RCUCP`', textNe: '`RCUCP`' },
      { key: 'B', text: '`QBUCO`', textNe: '`QBUCO`' },
      { key: 'C', text: '**`RCVCP`**', textNe: '**`RCVCP`**' },
      { key: 'D', text: '`SCVDP`', textNe: '`SCVDP`' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Check each letter position shift in `NEPAL → PGRCN`: `N(14)+2=P(16)`, `E(5)+2=G(7)`, `P(16)+2=R(18)`, `A(1)+2=C(3)`, `L(12)+2=N(14)`. Applying `+2` to **`PATAN`**: `P(16)+2=R(18)`, `A(1)+2=C(3)`, `T(20)+2=V(22)`, `A(1)+2=C(3)`, `N(14)+2=P(16)` → **`RCVCP`**!',
    explanationNe:
      'नियम प्रत्येक अक्षरमा **`+२`**: `P→R`, `A→C`, `T→V`, `A→C`, `N→P` = **`RCVCP`**!',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC IQ — Letter Coding & Decoding',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
  {
    id: 'PSC-PLN-1238',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability & IQ',
    subject: 'IQ — Percentages & Successive Change',
    topicId: 'PLN-IQ',
    topic: 'Sequential Asymmetric Percentage Adjustments (`+25%` Followed by `−20%`)',
    subtopicId: 'PLN-IQ-133',
    subtopic: 'Why Multiplying `(1.25)(0.80) = 1.00` Returns to Exact Baseline',
    question:
      'The market price of an agricultural commodity **rises by `25%`** in Year 1 and subsequently **falls by `20%`** in Year 2. What is the **net percentage change** over the two years?',
    questionNe:
      'कुनै कृषि उपजको मूल्य पहिलो वर्ष **`२५%` ले बढेर** दोस्रो वर्ष **`२०%` ले घट्यो** भने दुई वर्षमा कुल **खुद प्रतिशत परिवर्तन** कति भयो?',
    options: [
      { key: 'A', text: '`+5%` net increase', textNe: '`+५%` वृद्धि' },
      { key: 'B', text: '`−5%` net decrease', textNe: '`−५%` कमी' },
      { key: 'C', text: '`+1%` net increase', textNe: '`+१%` वृद्धि' },
      { key: 'D', text: '**`0%` (No net change)**', textNe: '**`०%` (कुनै परिवर्तन नभएको)**' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Let baseline price = `100`. After `+25%`: `100 × 1.25 = 125`. After `−20%` on the new base `125`: `125 − (0.20 × 125) = 125 − 25 = 100`. Net change = `(100 − 100) / 100 = 0%`! Or via formula `x + y + xy/100`: `25 − 20 + (25×(−20))/100 = 5 − 5 = 0%`!',
    explanationNe:
      'आधार `१००` मान्दा: `२५%` वृद्धिले **`१२५`**; त्यसपछि `१२५` मा `२०%` (`२५`) घट्दा पुनः **`१००`** नै हुन्छ → **खुद `०%` परिवर्तन**!',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC Quantitative Aptitude — Successive Percentage Formula',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
  {
    id: 'PSC-PLN-1239',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability & IQ',
    subject: 'IQ — Ratio & Mixture',
    topicId: 'PLN-IQ',
    topic: 'Invariant Component Dilution (`3 : 1` → `3 : 2` Milk–Water Mixture)',
    subtopicId: 'PLN-IQ-134',
    subtopic: 'Computing Added Water When Pure Milk Volume Remains Constant',
    question:
      'A **`60-liter`** container holds milk and water in the ratio **`3 : 1`**. How many liters of **water must be added** so that the new ratio of milk to water becomes **`3 : 2`**?',
    questionNe:
      '**`६० लिटर`** दूध र पानीको मिश्रणमा दूध र पानीको अनुपात **`३ : १`** छ। नयाँ अनुपात **`३ : २`** बनाउन कति लिटर **पानी थप्नुपर्दछ**?',
    options: [
      { key: 'A', text: '`10 liters`', textNe: '`१० लिटर`' },
      { key: 'B', text: '**`15 liters`**', textNe: '**`१५ लिटर`**' },
      { key: 'C', text: '`20 liters`', textNe: '`२० लिटर`' },
      { key: 'D', text: '`12 liters`', textNe: '`१२ लिटर`' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Divide `60 L` in `3 : 1` (`4` parts → `15 L/part`): **Milk = `45 L`**, **Water = `15 L`**. Since only water is added, Milk stays `45 L` (`3` parts → `15 L/part`). For `3 : 2`, target Water = `2 × 15 = 30 L`. Additional water needed = `30 − 15 = 15 liters` (`45 : 30 = 3 : 2`)!',
    explanationNe:
      'सुरुमा: दूध `४५ लि.` र पानी `१५ लि.` (`४५:१५ = ३:१`)। दूध `४५ लि.` स्थिर राख्दा `३:२` का लागि पानी `३० लि.` चाहिन्छ → थप्नुपर्ने पानी = **`३० − १५ = १५ लिटर`**!',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC Quantitative IQ — Ratios & Mixtures',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
  {
    id: 'PSC-PLN-1240',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability & IQ',
    subject: 'IQ — Time & Work',
    topicId: 'PLN-IQ',
    topic: 'Joint Work Followed by Single-Worker Completion (`12` Days & `18` Days)',
    subtopicId: 'PLN-IQ-135',
    subtopic: 'Using `LCM = 36` Units Method to Find Remaining Individual Days',
    question:
      'Officer `A` can finish auditing a dossier in **`12 days`** and Officer `B` can finish it alone in **`18 days`**. Both work together for **`4 days`**, after which `A` is transferred. How many **more days** will `B` take alone to complete the remaining work?',
    questionNe:
      'कर्मचारी `A` ले एउटा काम एक्लै **`१२ दिन`** मा र `B` ले **`१८ दिन`** मा पूरा गर्छन्। दुवैले मिलेर **`४ दिन`** काम गरेपछि `A` सरुवा भएर गए; बाँकी काम एक्लै सिध्याउन `B` लाई कति **थप दिन** लाग्छ?',
    options: [
      { key: 'A', text: '`6 days`', textNe: '`६ दिन`' },
      { key: 'B', text: '`10 days`', textNe: '`१० दिन`' },
      { key: 'C', text: '**`8 days`**', textNe: '**`८ दिन`**' },
      { key: 'D', text: '`9 days`', textNe: '`९ दिन`' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Take `LCM(12, 18) = 36` work units. Daily rates: `A = 36/12 = 3 units/day`, `B = 36/18 = 2 units/day`. Together = `5 units/day`. In `4 days`: `4 × 5 = 20 units` completed; remaining = `36 − 20 = 16 units`. Time for `B` alone = `16 ÷ 2 = 8 days`!',
    explanationNe:
      'कुल काम `LCM(१२, १८) = ३६` एकाइ मान्दा `A = ३/दिन`, `B = २/दिन` (संयुक्त `५/दिन`)। ४ दिनमा `२०` एकाइ सकिएपछि बाँकी `१६` एकाइ सक्न `B` लाई **`१६ ÷ २ = ८ दिन`** लाग्दछ!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC Quantitative IQ — Time and Work',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
  {
    id: 'PSC-PLN-1241',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability & IQ',
    subject: 'IQ — Profit, Loss & Discount',
    topicId: 'PLN-IQ',
    topic: 'Marked Price Markup (`+40%`) Combined With Discount (`20%`)',
    subtopicId: 'PLN-IQ-136',
    subtopic: 'Computing Net Profit Margin From Cost Price Base',
    question:
      'A merchant marks a product **`40%` above its Cost Price** and then offers customers a **`20%` discount** on the Marked Price. What is the merchant’s **actual profit percentage**?',
    questionNe:
      'एउटा व्यापारीले सामानको क्रयमूल्यभन्दा **`४०%` बढी अङ्कित मूल्य** तोकेर ग्राहकलाई अङ्कित मूल्यमा **`२०%` छुट** दियो भने उसलाई वास्तविक कति **प्रतिशत नाफा** हुन्छ?',
    options: [
      { key: 'A', text: '`20%` profit', textNe: '`२०%` नाफा' },
      { key: 'B', text: '**`12%` profit**', textNe: '**`१२%` नाफा**' },
      { key: 'C', text: '`15%` profit', textNe: '`१५%` नाफा' },
      { key: 'D', text: '`8%` profit', textNe: '`८%` नाफा' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Set `CP = 100`. Then `MP = 100 + 40 = 140`. A `20%` discount on `140` equals `0.20 × 140 = 28`. Thus `SP = 140 − 28 = 112`. Net profit = `(112 − 100) / 100 = 12%`!',
    explanationNe:
      'क्रयमूल्य `१००` मान्दा अङ्कित मूल्य = **`१४०`**; `१४०` को `२०%` छुट (`२८`) घटाउँदा विक्रयमूल्य = **`११२`** → नाफा = **`१२%`**!',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC Quantitative IQ — Markup, Discount & Profit',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
  {
    id: 'PSC-PLN-1242',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability & IQ',
    subject: 'IQ — Clocks & Angles',
    topicId: 'PLN-IQ',
    topic: 'Exact Angle Between Clock Hands at `3:40` (`|30H − 5.5M|`)',
    subtopicId: 'PLN-IQ-137',
    subtopic: 'Accounting for Continuous `0.5°/min` Hour-Hand Drift Beyond `3`',
    question:
      'What is the **smaller angle** formed between the **hour hand** and the **minute hand** of a standard analog clock at **`3:40`**?',
    questionNe:
      'घडीमा **`३ बजेर ४० मिनेट (`3:40`)`** जाँदा घण्टा सुई र मिनेट सुईबीच बन्ने **सानो कोण** कति डिग्रीको हुन्छ?',
    options: [
      { key: 'A', text: '`150°`', textNe: '`१५०°`' },
      { key: 'B', text: '`120°`', textNe: '`१२०°`' },
      { key: 'C', text: '**`130°`**', textNe: '**`१३०°`**' },
      { key: 'D', text: '`135°`', textNe: '`१३५°`' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Apply `θ = |30H − (11/2)M|`: at `H = 3, M = 40`, `θ = |30(3) − 5.5(40)| = |90° − 220°| = 130°` (*since `130° < 180°`, this IS the smaller angle!*). Intuitively: minute hand is at `240°` (`8`), while hour hand has moved `3×30° + (40/60)×30° = 110°`; difference = `240° − 110° = 130°`!',
    explanationNe:
      'सूत्र **`|30H − 5.5M|`**: `|३०×३ − ५.५×४०| = |९० − २२०| = १३०°` (*घण्टा सुई `११०°` मा र मिनेट सुई `२४०°` मा हुने हुँदा अन्तर **`१३०°`** हुन्छ*)।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC Mental Ability — Clock Geometry Formulas',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
  {
    id: 'PSC-PLN-1243',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability & IQ',
    subject: 'IQ — Direction Sense',
    topicId: 'PLN-IQ',
    topic: '2D Coordinate Path Tracking (`12m N → 5m R → 12m R → 7m L`)',
    subtopicId: 'PLN-IQ-138',
    subtopic: 'Handling Consecutive Right Turns and Final Left Turn Relative to Heading',
    question:
      'Rita walks **`12 m North`**, turns **Right** and walks **`5 m`**, turns **Right** again and walks **`12 m`**, and finally turns **Left** and walks **`7 m`**. How far and in which direction is she from her starting point?',
    questionNe:
      'रिता सुरुको बिन्दुबाट **`१२ मि. उत्तर`** हिँड्छिन्, त्यसपछि **दायाँ** मोडेर **`५ मि.`**, पुनः **दायाँ** मोडेर **`१२ मि.`**, र अन्त्यमा **बायाँ** मोडेर **`७ मि.`** हिँड्छिन् भने उनी सुरुको स्थानबाट कति दूरी र कुन दिशामा छिन्?',
    options: [
      { key: 'A', text: '`12 m` West', textNe: '`१२ मि.` पश्चिम' },
      { key: 'B', text: '`2 m` East', textNe: '`२ मि.` पूर्व' },
      { key: 'C', text: '`13 m` North-East', textNe: '`१३ मि.` उत्तर–पूर्व' },
      { key: 'D', text: '**`12 m` East**', textNe: '**`१२ मि.` पूर्व**' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Track coordinates from `(0, 0)`: `12 m North` → `(0, +12)`; turn Right (East) `5 m` → `(+5, +12)`; turn Right (South) `12 m` → `(+5, 0)` (facing South); turn Left from South (which faces **East**!) `7 m` → `(+12, 0)`. She stands **`12 meters` due East** of the origin!',
    explanationNe:
      'निर्देशाङ्क क्रम: `(०,०) → उत्तर १२ (०,१२) → पूर्व ५ (५,१२) → दक्षिण १२ (५,०) →` दक्षिण फर्केको बेला **बायाँ मोड्दा पूर्व** हुने भएकाले `७ मि. पूर्व` = `(१२, ०)` → सुरुको बिन्दुबाट **`१२ मि. पूर्व`**!',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC Spatial Reasoning — Direction & Distance Sense',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
  {
    id: 'PSC-PLN-1244',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability & IQ',
    subject: 'IQ — Syllogistic Deduction',
    topicId: 'PLN-IQ',
    topic: 'Categorical Logic (`All M are P` + `Some P are E`) — Undistributed Middle Check',
    subtopicId: 'PLN-IQ-139',
    subtopic: 'Why `All A are B` + `Some B are C` Does NOT Guarantee `Some A are C`',
    question:
      '**Statements**: *(I) All ministers are policymakers. (II) Some policymakers are economists.* **Conclusions**: *(1) Some ministers are economists. (2) Some economists are policymakers.* Which conclusion(s) logically follow with 100% certainty?',
    questionNe:
      '**कथन**: *(I) सबै मन्त्रीहरू नीति–निर्माता हुन्। (II) केही नीति–निर्माताहरू अर्थशास्त्री हुन्।* **निष्कर्ष**: *(१) केही मन्त्रीहरू अर्थशास्त्री हुन्। (२) केही अर्थशास्त्रीहरू नीति–निर्माता हुन्।* कुन निष्कर्ष निश्चित रूपमा सही ठहर्छ?',
    options: [
      { key: 'A', text: 'Only Conclusion (1) follows', textNe: 'निष्कर्ष (१) मात्र ठहर्छ' },
      { key: 'B', text: '**Only Conclusion (2) follows**', textNe: '**निष्कर्ष (२) मात्र ठहर्छ**' },
      { key: 'C', text: 'Both Conclusions (1) and (2) follow', textNe: 'दुवै निष्कर्ष (१) र (२) ठहर्छन्' },
      { key: 'D', text: 'Neither Conclusion (1) nor (2) follows', textNe: 'कुनै पनि निष्कर्ष ठहर्दैन' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Draw the Venn sets: `Ministers ⊂ Policymakers`, and `Economists ∩ Policymakers ≠ ∅`. By simple conversion of Statement (II), **`Some Economists are Policymakers` (`Conclusion 2`) is 100% guaranteed**! However, the `Economists` overlapping `Policymakers` could lie entirely *outside* the inner circle `Ministers`—so `(1)` is NOT necessarily true!',
    explanationNe:
      'भेन्–चित्र जाँच: *“केही नीति–निर्माता अर्थशास्त्री हुन्”* बाट **“केही अर्थशास्त्री नीति–निर्माता हुन्” (`निष्कर्ष २`)** शतप्रतिशत सत्य बन्छ; तर अर्थशास्त्रीको घेरो मन्त्रीको भित्री घेराबाहिरै पर्न सक्ने भएकाले `निष्कर्ष १` निश्चित छैन!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC Verbal & Logical Reasoning — Syllogisms',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
  {
    id: 'PSC-PLN-1245',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability & IQ',
    subject: 'IQ — Combinatorics & Handshakes',
    topicId: 'PLN-IQ',
    topic: 'Pairwise Handshakes (`n(n − 1)/2`) Among `10` Meeting Delegates',
    subtopicId: 'PLN-IQ-140',
    subtopic: 'Counting Unique Two-Person Edges in a Complete Graph `K₁₀`',
    question:
      'At the start of an inter-ministerial meeting, **`10` officers** shake hands with every other officer **exactly once**. How many **total handshakes** take place?',
    questionNe:
      'अन्तर–मन्त्रालय बैठकको सुरुमा **`१०` जना अधिकृत** हरूले एक–अर्कासँग **ठीक एक–एक पटक** हात मिलाए भने जम्मा **कति पटक हात मिलाइयो**?',
    options: [
      { key: 'A', text: '`90`', textNe: '`९०`' },
      { key: 'B', text: '`55`', textNe: '`५५`' },
      { key: 'C', text: '`50`', textNe: '`५०`' },
      { key: 'D', text: '**`45`**', textNe: '**`४५`**' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Each of `10` officers shakes `9` other hands, and dividing by `2` avoids double-counting pairs `(A,B)` & `(B,A)`: **`C(10, 2) = 10 × 9 / 2 = 45` handshakes** (*note `9 + 8 + 7 + 6 + 5 + 4 + 3 + 2 + 1 = 45`!*).',
    explanationNe:
      'संयोजन सूत्र **`n(n − 1)/2`**: `१० × ९ / २ = ४५` (*प्रत्येक जोडी एकपटक मात्र गनिने भएकाले २ ले भाग गरिन्छ*)!',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC Analytical IQ — Combinatorial Counting',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
];
