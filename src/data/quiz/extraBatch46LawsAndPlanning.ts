import type { QuizQuestion } from '../../types/assessment';

export const EXTRA_BATCH46_LAWS_QUESTIONS: QuizQuestion[] = [
  {
    id: 'PSC-LAW-1056',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Constitutional Law',
    topicId: 'LAW-CON',
    topic: 'Supreme Court Writ Jurisdiction (Article 133) vs Constitutional Bench (Article 137)',
    subtopicId: 'LAW-CON-95',
    subtopic: 'Distinguishing Extraordinary Writ Powers From 5-Justice Constitutional Bench Disputes',
    question:
      'Under the **Constitution of Nepal, 2072**, how is ordinary extraordinary **writ jurisdiction (`Article 133`)** distinguished from the exclusive **Constitutional Bench (`Article 137`)** at the Supreme Court?',
    questionNe:
      '**नेपालको संविधान, २०७२** बमोजिम सर्वोच्च अदालतको असाधारण **रिट क्षेत्राधिकार (`धारा १३३`)** र **संवैधानिक इजलास (`धारा १३७`)** को क्षेत्राधिकार कसरी छुट्टिन्छ?',
    options: [
      {
        key: 'A',
        text: 'Any single High Court judge chairs the Constitutional Bench under Article 137',
        textNe: 'उच्च अदालतको एकल न्यायाधीशले धारा १३७ को संवैधानिक इजलासको अध्यक्षता गर्दछन्',
      },
      {
        key: 'B',
        text: 'Article **133** empowers the Supreme Court (*via Division/Full Benches*) to issue **five writs** (*Habeas Corpus, Mandamus, Certiorari, Prohibition, Quo Warranto*) protecting fundamental/legal rights; Article **137** establishes a **5-justice Constitutional Bench** (*Chief Justice + 4 justices picked on Judicial Council recommendation*) specifically to hear **federal–provincial–local jurisdictional disputes**, **voidability of laws conflicting with the Constitution** (*under Art. 133(1)*), **federal/provincial election qualification disputes**, and **serious constitutional interpretation**',
        textNe: 'धारा **१३३** अन्तर्गत सर्वोच्च अदालतले मौलिक/कानुनी हक रक्षाका लागि **पाँच प्रकारका रिट** (*बन्दीप्रत्यक्षीकरण, परमादेश, उत्प्रेषण, प्रतिषेध, अधिकारपृच्छा*) जारी गर्दछ भने धारा **१३७** ले **प्रधानन्यायाधीशसहित न्याय परिषद्को सिफारिसमा तोकिएका अन्य ४ न्यायाधीश गरी ५ सदस्यीय संवैधानिक इजलास** गठन गरी **सङ्घ–प्रदेश–स्थानीय तहको अधिकार क्षेत्र विवाद**, **संविधानसँग बाझिएको कानुन अमान्य गर्ने विषय**, र **सङ्घीय/प्रदेश निर्वाचनसम्बन्धी विवाद** हेर्दछ',
      },
      {
        key: 'C',
        text: 'Habeas Corpus writs can only be heard by a 5-justice Constitutional Bench once a year',
        textNe: 'बन्दीप्रत्यक्षीकरण रिट वर्षको एकपटक संवैधानिक इजलासले मात्र सुन्छ',
      },
      {
        key: 'D',
        text: 'Article 133 forbids the Supreme Court from declaring any statute ultra vires',
        textNe: 'धारा १३३ ले सर्वोच्च अदालतलाई कुनै पनि कानुन बदर गर्न निषेध गर्दछ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Remember **Judicial Review (`Art. 133(1)`)** + **Federalism disputes (`Art. 137`)**: The **Chief Justice** heads the **Constitutional Bench (`5 justices`)**, where the other 4 justices are designated by the Chief Justice on recommendation of the **Judicial Council** (`न्याय परिषद्`).',
    explanationNe:
      'संवैधानिक इजलास (`धारा १३७`) मा प्रधानन्यायाधीश र न्याय परिषद्को सिफारिसमा प्रधानन्यायाधीशले तोकेका अन्य ४ न्यायाधीश गरी जम्मा **५ न्यायाधीश** रहन्छन्।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072 BS), Articles 133 & 137',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1057',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Electoral & Constitutional Bodies',
    topicId: 'LAW-CON',
    topic: 'Election Commission (Arts. 245–247) & National Party Thresholds',
    subtopicId: 'LAW-CON-96',
    subtopic: 'Mixed Electoral System (`165 FPTP + 110 PR`) & 3% National Party Qualification',
    question:
      'Combining **Articles 84, 245–247 of the Constitution** and federal election statutes, which rule accurately governs Nepal’s **House of Representatives** electoral composition and **National Party status**?',
    questionNe:
      'नेपालको संविधानको **धारा ८४ र २४५–२४७** तथा सङ्घीय निर्वाचन कानुनअनुसार **प्रतिनिधि सभा** को निर्वाचन प्रणाली र **राष्ट्रिय दल** को मान्यतासम्बन्धी कुन व्यवस्था सही छ?',
    options: [
      {
        key: 'A',
        text: 'All 275 House members are elected exclusively via First-Past-The-Post constituencies',
        textNe: 'प्रतिनिधि सभाका सबै २७५ सदस्य प्रत्यक्ष (FPTP) प्रणालीबाट मात्र निर्वाचित हुन्छन्',
      },
      {
        key: 'B',
        text: 'Any party winning 0.5% PR votes automatically gains seats without FPTP requirements',
        textNe: 'समानुपातिकमा ०.५% मत ल्याउने दलले स्वतः सिट पाउँछ',
      },
      {
        key: 'C',
        text: 'The Election Commission consists of **a Chief Election Commissioner and 4 Commissioners** (*6-year term, age bar 65*); the **275-member House** comprises **165 FPTP** + **110 PR** seats; a party qualifies for **PR seat allocation (`3%` threshold)** and **National Party** recognition only by winning **at least 3% of total valid PR votes AND at least 1 FPTP seat**',
        textNe: 'निर्वाचन आयोगमा **प्रमुख आयुक्त र ४ आयुक्त** (*६ वर्षे कार्यकाल, ६५ वर्ष उमेर हद*) रहन्छन्; **२७५ सदस्यीय प्रतिनिधि सभा** मा **१६५ प्रत्यक्ष (FPTP)** र **११० समानुपातिक (PR)** हुन्छन्; समानुपातिक सिट र **राष्ट्रिय दलको मान्यता** पाउन **कुल सदर मतको कम्तीमा ३% समानुपातिक मत र प्रत्यक्षतर्फ कम्तीमा १ सिट** जित्नुपर्दछ',
      },
      {
        key: 'D',
        text: 'Commissioners serve lifetime appointments until age 75 without Parliamentary Hearing',
        textNe: 'निर्वाचन आयुक्तहरूको संसदीय सुनुवाइ हुँदैन र उमेर हद ७५ वर्ष छ',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Watch the two thresholds: **Federal PR threshold = `3%`** (and **1 FPTP seat** for National Party status under Political Parties Act Sec. 52), whereas **Provincial Assembly PR threshold = `1.5%`**! Also **33% overall women representation** in each party’s combined federal parliamentary contingent (`Art. 84(8)`) is mandatory.',
    explanationNe:
      'याद राख्नुहोस्: सङ्घीय समानुपातिक थ्रेसहोल्ड **`३%`** र **प्रत्यक्षमा कम्तीमा १ सिट** (राष्ट्रिय दल), अनि प्रदेश सभा समानुपातिक थ्रेसहोल्ड **`१.५%`** हो।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (Arts. 84, 245–247) & Political Parties Act 2073',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1058',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Constitutional Commissions',
    topicId: 'LAW-CON',
    topic: 'National Human Rights Commission (NHRC) — Articles 248 & 249',
    subtopicId: 'LAW-CON-97',
    subtopic: 'Distinct Qualifications (Former CJ/SC Justice Chairperson) & Investigative/Blacklisting Powers',
    question:
      'Under **Articles 248 and 249 of the Constitution of Nepal**, what special eligibility qualification distinguishes the **Chairperson of the National Human Rights Commission (NHRC)** and what powers does the NHRC exercise?',
    questionNe:
      'नेपालको संविधानको **धारा २४८ र २४९** बमोजिम **राष्ट्रिय मानव अधिकार आयोग** का अध्यक्षको विशेष योग्यता र आयोगको मुख्य अधिकार के हो?',
    options: [
      {
        key: 'A',
        text: 'Any retired local ward secretary with 2 years experience may chair the NHRC',
        textNe: 'दुई वर्ष अनुभव भएको जुनसुकै वडा सचिव आयोगको अध्यक्ष बन्न सक्दछन्',
      },
      {
        key: 'B',
        text: 'NHRC possesses supreme judicial authority to sentence convicts directly to life imprisonment',
        textNe: 'आयोगले अपराधीलाई सोझै आजीवन कारावासको फैसला सुनाउन सक्दछ',
      },
      {
        key: 'C',
        text: 'NHRC investigates only private commercial contract breaches between companies',
        textNe: 'आयोगले केवल कम्पनीबीचको व्यावसायिक करार विवाद मात्र हेर्दछ',
      },
      {
        key: 'D',
        text: 'The Chairperson must be a **retired Chief Justice or retired Justice of the Supreme Court** (*with a distinguished record in human rights, plus 4 members*); NHRC exercises **court-like summons/evidence powers**, inspects prisons/detention centers without prior notice, recommends compensation/prosecution, and may **publicly record/blacklist non-compliant officials as human rights violators**',
        textNe: 'अध्यक्ष पदमा **सर्वोच्च अदालतको अवकाशप्राप्त प्रधानन्यायाधीश वा न्यायाधीश** (*मानव अधिकार क्षेत्रमा विशिष्ट योगदानसहित अन्य ४ सदस्य*) नियुक्त हुन्छन्; आयोगले प्रमाण बुझ्ने/झिकाउने **अदालतसरहको अधिकार**, पूर्वसूचनाबिना कारागार/हिरासत अनुगमन, क्षतिपूर्ति र कारबाही सिफारिस तथा **असहयोग गर्ने अधिकारीलाई मानव अधिकार उल्लङ्घनकर्ताका रूपमा सार्वजनिक अभिलेख राख्ने** अधिकार राख्दछ',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Compare Constitutional Commission Chair qualifications: **NHRC** uniquely requires a **retired Chief Justice or retired Supreme Court Justice** (whereas CIAA, PSC, OAG, and EC do not!). Note also NHRC has **A-Status** accreditation under the **UN Paris Principles**.',
    explanationNe:
      'संवैधानिक आयोगहरूमध्ये **राष्ट्रिय मानव अधिकार आयोग** मा मात्र अध्यक्ष पदका लागि **अवकाशप्राप्त प्रधानन्यायाधीश वा सर्वोच्च अदालतको न्यायाधीश** अनिवार्य योग्यता तोकिएको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072 BS), Articles 248–249',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1059',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Public Finance & Constitutional Audit',
    topicId: 'LAW-CON',
    topic: 'Office of the Auditor General (OAG) — Articles 240 & 241 Constitutional Mandate',
    subtopicId: 'LAW-CON-98',
    subtopic: 'Single Unitary Audit Authority Covering All 3 Tiers & 50%+ State-Owned Entities',
    question:
      'Which statement accurately reflects the constitutional mandate and audit jurisdiction of the **Auditor General of Nepal (`Articles 240–241`)**?',
    questionNe:
      'नेपालको संविधानको **धारा २४० र २४१** बमोजिम **महालेखापरीक्षक** को संवैधानिक क्षेत्राधिकारबारे तलका मध्ये कुन कथन सही छ?',
    options: [
      {
        key: 'A',
        text: 'The Auditor General audits **accounts of all Federal, Provincial, and Local Governments**, all constitutional bodies, courts, security forces, and **corporate bodies in which the Government holds >50% shares/assets**, evaluating **regularity, economy, efficiency, effectiveness, and propriety** (*औचित्य*)',
        textNe: 'महालेखापरीक्षकले **सङ्घ, प्रदेश र स्थानीय तीनै तहका सरकारी कार्यालय**, संवैधानिक निकाय, अदालत, सुरक्षा निकाय तथा **सरकारको ५०% भन्दा बढी स्वामित्व भएका सङ्गठित संस्था** को **नियमितता, मितव्ययिता, कार्यदक्षता, प्रभावकारिता र औचित्य** को आधारमा लेखापरीक्षण गर्दछ',
      },
      {
        key: 'B',
        text: 'Each of the 753 local governments appoints its own independent constitutional Auditor General',
        textNe: '७५३ वटै स्थानीय तहले आ–आफ्नै स्वतन्त्र संवैधानिक महालेखापरीक्षक नियुक्त गर्दछन्',
      },
      {
        key: 'C',
        text: 'Accounts of the Supreme Court and Nepali Army are constitutionally exempt from OAG audit',
        textNe: 'सर्वोच्च अदालत र नेपाली सेनाको हिसाब महालेखापरीक्षकको लेखापरीक्षणबाट पूर्ण मुक्त छन्',
      },
      {
        key: 'D',
        text: 'The Auditor General reports directly to the Ministry of Finance rather than submitting reports to the President/Governors',
        textNe: 'महालेखापरीक्षकले राष्ट्रपति वा प्रदेश प्रमुखलाई नभई सिधै अर्थ मन्त्रालयलाई प्रतिवेदन बुझाउँछ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Memorize the **5 E/R/P Audit Criteria** in `Art. 241(1)`: **Regularity (`नियमितता`), Economy (`मितव्ययिता`), Efficiency (`कार्यदक्षता`), Effectiveness (`प्रभावकारिता`), and Propriety (`औचित्य`)**! And remember OAG submits federal reports to the **President** (laid before Federal Parliament / PAC) and provincial reports to each **Province Chief**.',
    explanationNe:
      'धारा २४१(१) का **५ आधार**: नियमितता, मितव्ययिता, कार्यदक्षता, प्रभावकारिता र औचित्य; प्रतिवेदन सङ्घमा **राष्ट्रपति** र प्रदेशमा **प्रदेश प्रमुख** समक्ष पेश हुन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072 BS), Articles 240–241 & Audit Act 2075',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1060',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Constitutional Law — Citizenship',
    topicId: 'LAW-CON',
    topic: 'Constitutional Citizenship Framework (Part 2, Arts. 10–15) & NRN Citizenship',
    subtopicId: 'LAW-CON-99',
    subtopic: 'Single Federal Citizenship, Mother/Father Descent Equality & Economic/Social/Cultural NRN Rights',
    question:
      'Under **Part 2 (Articles 10–15) of the Constitution of Nepal** (*as operationalized by the Nepal Citizenship Act First Amendment, 2080 BS*), which rule governs **Non-Resident Nepali (NRN) Citizenship (`Art. 14`)** and **descent citizenship**?',
    questionNe:
      'नेपालको संविधानको **भाग २ (धारा १०–१५)** (*तथा नागरिकता ऐन प्रथम संशोधन, २०८०*) बमोजिम **गैरआवासीय नेपाली नागरिकता (`धारा १४`)** र **वंशज नागरिकता** बारे कुन व्यवस्था सही छ?',
    options: [
      {
        key: 'A',
        text: 'NRN citizens gain full voting rights in federal elections and can stand for Prime Minister',
        textNe: 'गैरआवासीय नागरिकले सङ्घीय निर्वाचनमा मतदान गर्न र प्रधानमन्त्री बन्न पाउँछन्',
      },
      {
        key: 'B',
        text: 'A person whose parents are Nepali citizens who acquired foreign citizenship (*except in SAARC countries*) may be granted **NRN Citizenship** conferring **economic, social, and cultural rights** (*excluding political/voting rights and public constitutional offices*), while **descent citizenship (`Art. 11(2)(b)`)** applies if **either father or mother** is a Nepali citizen at birth',
        textNe: 'सार्क (SAARC) मुलुकबाहेक अन्य देशको नागरिकता लिएका नेपाली मूलका व्यक्तिलाई **राजनीतिक र सरकारी पदबाहेक आर्थिक, सामाजिक र सांस्कृतिक अधिकार** मात्र उपभोग गर्ने गरी **गैरआवासीय नेपाली नागरिकता (`धारा १४`)** प्रदान गरिन्छ भने जन्मका बखत **बाबु वा आमा** मध्ये कोही एक नेपाली नागरिक भए सन्तानले **वंशजको नागरिकता** पाउने संवैधानिक व्यवस्था छ',
      },
      {
        key: 'C',
        text: 'NRN citizenship is granted exclusively to citizens of SAARC nations',
        textNe: 'गैरआवासीय नागरिकता सार्क राष्ट्रका नागरिकलाई मात्र दिइन्छ',
      },
      {
        key: 'D',
        text: 'Nepal grants provincial citizenship separately from federal citizenship',
        textNe: 'नेपालमा प्रत्येक प्रदेशले छुट्टाछुट्टै प्रादेशिक नागरिकता प्रदान गर्दछ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Four pillars of Part 2: (1) **Single Federal Citizenship with provincial identity** (`Art. 10(2)`); (2) **Descent** via father *or* mother (`Art. 11(2)(b)`); (3) **NRN Citizenship** = economic, social, cultural rights *outside SAARC* (`Art. 14`); (4) No Nepali citizen shall be deprived of citizenship (`Art. 10(1)`).',
    explanationNe:
      'याद राख्नुहोस्: **सार्क बाहेक** का मुलुकमा बसेकालाई **आर्थिक, सामाजिक र सांस्कृतिक अधिकार** मात्र सहित **NRN नागरिकता** (`धारा १४`) दिइन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (Part 2, Arts. 10–15) & Citizenship (First Amendment) Act 2080',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1061',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Constitutional Emergency Powers',
    topicId: 'LAW-CON',
    topic: 'State of Emergency Safeguards Under Article 273 — Ratification & Non-Suspendable Rights',
    subtopicId: 'LAW-CON-100',
    subtopic: '1-Month Parliamentary Two-Thirds Approval, 3-Month Cap & Core Inviolable Fundamental Rights',
    question:
      'If the President proclaims a **State of Emergency** on Council of Ministers’ recommendation under **Article 273 of the Constitution of Nepal**, which parliamentary check and fundamental-rights protection strictly applies?',
    questionNe:
      'नेपालको संविधानको **धारा २७३** बमोजिम **सङ्कटकालीन अवस्था** घोषणा गरिएमा संसदीय अनुमोदन र मौलिक हक निलम्बनबारे कुन संवैधानिक सीमा अनिवार्य लागू हुन्छ?',
    options: [
      {
        key: 'A',
        text: 'The proclamation requires only a simple majority of the National Assembly within 6 months',
        textNe: 'घोषणा भएको ६ महिनाभित्र राष्ट्रिय सभाको सामान्य बहुमत भए पुग्दछ',
      },
      {
        key: 'B',
        text: 'All fundamental rights including Habeas Corpus and Right to Dignity are suspended completely',
        textNe: 'बन्दीप्रत्यक्षीकरण र सम्मानपूर्वक बाँच्न पाउने हकसहित सबै मौलिक हक निलम्बन हुन्छन्',
      },
      {
        key: 'C',
        text: 'The proclamation must be tabled before **both Federal Houses within 1 month** and approved by a **two-thirds (`2/3`) majority of total members** of both Houses (*valid up to 3 months, extendable once by 3 months*); crucially, rights under **Art. 16 (Dignity), Art. 17(2)(a)–(d), Art. 18 (Equality), Art. 19(2), Art. 20 (Justice), Art. 21, Art. 22 (Torture), Art. 24 (Untouchability), Art. 29 (Exploitation), Art. 30, Art. 32, Art. 35, Art. 36, Art. 38, Art. 39, Art. 40, Art. 43, Art. 46**, and **Habeas Corpus** can **never be suspended**',
        textNe: 'घोषणा **१ महिनाभित्र सङ्घीय संसद्का दुवै सदन** मा पेश भई दुवै सदनको **तत्काल कायम रहेका सम्पूर्ण सदस्य सङ्ख्याको दुई तिहाइ बहुमत** बाट अनुमोदन हुनुपर्छ (*अवधि ३ महिना, एकपटक ३ महिना थप्न सकिने*); साथै **बन्दीप्रत्यक्षीकरणको रिट**, सम्मानपूर्वक बाँच्ने हक, समानता, यातनाविरुद्धको हक, छुवाछूतविरुद्धको हक, न्यायसम्बन्धी हक आदि **मूलभूत मौलिक हक कहिल्यै निलम्बन हुँदैनन्**',
      },
      {
        key: 'D',
        text: 'A Provincial Chief Minister may declare a national State of Emergency unilaterally for 5 years',
        textNe: 'प्रदेश मुख्यमन्त्रीले एक्लै ५ वर्षका लागि राष्ट्रिय सङ्कटकाल घोषणा गर्न सक्दछन्',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'High-yield numbers for **Art. 273**: table & approve within **1 month** by **2/3 majority** of both Houses; max **3 months + 3 months extension** (`6 months` total via Parliament); and **Habeas Corpus (`बन्दीप्रत्यक्षीकरण`)** is constitutionally immune from suspension even during war or emergency!',
    explanationNe:
      'धारा २७३ का प्रमुख अङ्क: **१ महिनाभित्र** दुवै सदनको **२/३ बहुमत** बाट अनुमोदन, अवधि **३ महिना (+३ महिना)**, र **बन्दीप्रत्यक्षीकरण रिट** कहिल्यै निलम्बन हुँदैन।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072 BS), Article 273',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1062',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Administrative Law & Transparency',
    topicId: 'LAW-ADM',
    topic: 'Right to Information Act, 2064 BS — Timelines, Five Exemptions & NIC',
    subtopicId: 'LAW-ADM-55',
    subtopic: '15-Day Standard / 24-Hour Life-Liberty Deadline & Section 3(3) Public Interest Disclosure Limits',
    question:
      'Under the **Right to Information Act, 2064 BS**, what mandatory **response timelines** bind a public body’s **Information Officer**, and what are the statutory grounds under **Section 3(3)** where information need *not* be disclosed?',
    questionNe:
      '**सूचनाको हकसम्बन्धी ऐन, २०६४** बमोजिम सार्वजनिक निकायका **सूचना अधिकारी** ले सूचना दिनुपर्ने अनिवार्य समयसीमा र **दफा ३(३)** अनुसार प्रवाह **गर्न नपर्ने ५ वर्गका सूचना** के–के हुन्?',
    options: [
      {
        key: 'A',
        text: 'Standard information must be provided **immediately if available, or within 15 days** (*and **within 24 hours** if life or personal liberty is at risk*); **Section 3(3)** exempts **only 5 categories**: (1) national sovereignty/security/defense; (2) investigation/prosecution of crime; (3) economic/trade/monetary/intellectual-property interests; (4) communal harmony among castes/religions; and (5) personal privacy/safety of individuals',
        textNe: 'सूचना उपलब्ध भएसम्म **तुरुन्तै वा १५ दिनभित्र** (*तथा कसैको जीउज्यान र सुरक्षासँग सम्बन्धित भए **२४ घण्टाभित्र***) उपलब्ध गराउनुपर्छ; **दफा ३(३)** ले सार्वभौमसत्ता/राष्ट्रिय सुरक्षा, अपराध अनुसन्धान, आर्थिक/बौद्धिक सम्पत्ति हित, सामाजिक/धार्मिक सद्भाव र व्यक्तिगत गोपनीयता/सुरक्षा गरी **५ विषयका सूचना** मात्र प्रवाह गर्न नपर्ने व्यवस्था गरेको छ',
      },
      {
        key: 'B',
        text: 'Public bodies have 180 days to answer all requests and may deny information anytime by citing "internal memo"',
        textNe: 'सार्वजनिक निकायले १८० दिनसम्म समय पाउँछ र आन्तरिक टिप्पणी भन्दै जुनसुकै सूचना रोक्न पाउँछ',
      },
      {
        key: 'C',
        text: 'If a request mentions a single exempt sentence inside a 50-page document, the whole 50-page file must be destroyed',
        textNe: '५० पृष्ठको फाइलमा १ हरफ गोप्य भए पूरा ५० पृष्ठ नै नष्ट गर्नुपर्दछ',
      },
      {
        key: 'D',
        text: 'Proactive disclosure (Section 5) must be updated once every 10 years',
        textNe: 'दफा ५ को स्वतः प्रकाशन १० वर्षमा एकपटक अद्यावधिक गरे पुग्दछ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Also remember **Severability (`Sec. 3(4)`)** (*redact the exempt line and release the rest!*), **Proactive disclosure (`Sec. 5`)** (*updated every **3 months***!), **Office Chief appeal (`7 days`)** → **National Information Commission (`35 days`)**, and retention of public records for **minimum 20 years** (`Rules`) / classified review every 10 years.',
    explanationNe:
      'स्मरण रहोस्: सामान्य सूचना **१५ दिन**, जीउज्यानको सुरक्षासम्बन्धी **२४ घण्टा**, स्वतः प्रकाशन **प्रत्येक ३ महिनामा** र सूचनाको आंशिक भाग गोप्य भए बाँकी भाग छुट्याएर दिनुपर्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Right to Information Act, 2064 BS (Sections 3, 5, 7, 9, 10)',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1063',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Administrative Accountability',
    topicId: 'LAW-ADM',
    topic: 'Good Governance (Management and Operation) Act, 2064 BS Tools',
    subtopicId: 'LAW-ADM-56',
    subtopic: 'Citizen Charter (Sec 25), Public Hearing (Sec 30), Nodal Officer & Hello Sarkar Grievance',
    question:
      'Which combination accurately summarizes the citizen-centric accountability instruments legally mandated by the **Good Governance (Management and Operation) Act, 2064 BS**?',
    questionNe:
      '**सुशासन (व्यवस्थापन तथा सञ्चालन) ऐन, २०६४** ले सार्वजनिक सेवा प्रवाहलाई जनउत्तरदायी बनाउन अनिवार्य गरेका कानुनी औजारहरूको सही समूह कुन हो?',
    options: [
      {
        key: 'A',
        text: 'Secret procurement without public notices and indefinite suspension of office hours',
        textNe: 'सार्वजनिक सूचनाबिनाको खरिद र अनिश्चितकालीन कार्यालय सेवा बन्द',
      },
      {
        key: 'B',
        text: '**Mandatory Citizen Charter (`नागरिक बडापत्र`, Sec. 25)** displaying fees, documents, time & responsible desk; **Public Hearing (`सार्वजनिक सुनुवाइ`, Sec. 30)** by public service offices; **Nodal Officer / Spokesperson (`Sec. 28`)**; **Conflict-of-interest recusal (`Sec. 18`)**; and **Compensation for service denial (`Rules`)** alongside time-bound administrative decisions (`Sec. 19`)',
        textNe: '**अनिवार्य नागरिक बडापत्र (`दफा २५`)** जसमा सेवा शुल्क, कागजात, समय र जिम्मेवार अधिकारी खुलाउनुपर्छ; सेवाप्रदायक कार्यालयमा **सार्वजनिक सुनुवाइ (`दफा ३०`)**; **प्रवक्ता/नोडल अधिकारी (`दफा २८`)**; **स्वार्थ बाझिने विषयमा निर्णयबाट अलग हुनुपर्ने (`दफा १८`)**; र निश्चित समयावधिभित्र निर्णय गर्ने तथा मर्का परेमा क्षतिपूर्ति/गुनासो सुनुवाइ व्यवस्था',
      },
      {
        key: 'C',
        text: 'Allowing Secretaries to retain files indefinitely without recording written reasons',
        textNe: 'सचिवले लिखित कारण नदेखाईकन फाइल अनन्तकालसम्म अड्काउन पाउने अधिकार',
      },
      {
        key: 'D',
        text: 'Applying Good Governance Act solely to private NGOs and exempting all federal ministries',
        textNe: 'सुशासन ऐन निजी गैरसरकारी संस्थामा मात्र लागू भई मन्त्रालयहरूलाई पूर्ण छुट दिइएको छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'The **Good Governance Act, 2064** operationalizes rule of law, transparency, accountability, and predictability inside Nepal’s civil bureaucracy—notice **Section 18** (cannot decide on matters involving relatives/personal interest) and **Section 30** (periodic public hearings).',
    explanationNe:
      'सुशासन ऐन २०६४ ले **नागरिक बडापत्र (`दफा २५`)**, **स्वार्थको द्वन्द्व निषेध (`दफा १८`)**, **प्रवक्ता (`दफा २८`)** र **सार्वजनिक सुनुवाइ (`दफा ३०`)** लाई कानुनी बाध्यता बनाएको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Good Governance (Management and Operation) Act, 2064 BS',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1064',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Public Procurement Law',
    topicId: 'LAW-ADM',
    topic: 'Public Procurement Act, 2063 BS — Bid/Performance Bonds & Blacklisting',
    subtopicId: 'LAW-ADM-57',
    subtopic: 'PPMO Blacklisting (1–3 Years), Review Committee Appeal & Variation/Time-Extension Caps',
    question:
      'Under Nepal’s **Public Procurement Act, 2063 BS** and Rules, which statutory safeguard regulates contractor **performance security**, **dispute review**, and **blacklisting**?',
    questionNe:
      '**सार्वजनिक खरिद ऐन, २०६३** तथा नियमावलीअनुसार ठेकेदारको **कार्यसम्पादन जमानत**, **पुनरावलोकन उजुरी** र **कालोसूची (Blacklisting)** बारे कुन कानुनी व्यवस्था सही छ?',
    options: [
      {
        key: 'A',
        text: 'Any procuring entity’s office chief may arbitrarily blacklist a bidder permanently for 50 years without hearing',
        textNe: 'खरिद गर्ने कार्यालय प्रमुखले सफाइको मौका नदिई ठेकेदारलाई ५० वर्षका लागि कालोसूचीमा राख्न सक्छन्',
      },
      {
        key: 'B',
        text: 'Bidders never deposit bid security or performance security in government contracts above NPR 1 crore',
        textNe: 'रु. १ करोडभन्दा माथिको ठेक्कामा बोलपत्र वा कार्यसम्पादन जमानत राख्नुपर्दैन',
      },
      {
        key: 'C',
        text: 'Only **PPMO (Public Procurement Monitoring Office)** may blacklist a defaulting/fraudulent bidder for **1 to 3 years (`Sec. 63`)** after hearing; **Performance Security (`5%+` formula)** backs contract execution; aggrieved bidders appeal **first to the Public Entity Chief (`5 days`)** and next to the independent **Public Procurement Review Committee (`Sec. 49`)**',
        textNe: 'सफाइको मौका दिई दोषी ठहरिएको बोलपत्रदाता वा आपूर्तिकर्तालाई **सार्वजनिक खरिद अनुगमन कार्यालय (PPMO)** ले मात्र **१ देखि ३ वर्षसम्म कालोसूचीमा (`दफा ६३`)** राख्न सक्दछ; सम्झौता कार्यान्वयनका लागि **कार्यसम्पादन जमानत** राखिन्छ; र खरिद कारबाहीमा मर्का परे पहिले **सार्वजनिक निकाय प्रमुख** र पछि स्वतन्त्र **सार्वजनिक खरिद पुनरावलोकन समिति (`दफा ४९`)** मा निवेदन दिन पाइन्छ',
      },
      {
        key: 'D',
        text: 'Direct negotiation without competition is permitted as the default method for billion-rupee highway tenders',
        textNe: 'अर्बौँको राजमार्ग ठेक्कामा प्रतिस्पर्धा नगरी सोझै वार्ता गर्नु नै सामान्य कानुनी नियम हो',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Remember **PPA 2063** key institutions: **PPMO** (`सरकारी खरिद अनुगमन तथा कालोसूची — १ देखि ३ वर्ष`) vs **Public Procurement Review Committee** (`दफा ४९ — उजुरी सुन्ने स्वतन्त्र अर्धन्यायिक समिति`). Also **Open Bidding (`खुला बोलपत्र`)** is always the default mandatory rule!',
    explanationNe:
      'कालोसूची राख्ने अधिकार सम्बन्धित कार्यालयलाई होइन **PPMO** लाई मात्र (`१–३ वर्ष`) छ, भने पुनरावलोकन सुन्ने निकाय **सार्वजनिक खरिद पुनरावलोकन समिति** हो।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Public Procurement Act, 2063 BS (Sections 27, 47–50, 63)',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1065',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Civil Service & Administrative Law',
    topicId: 'LAW-ADM',
    topic: 'Civil Service Act, 2049 BS — Inclusive Reservation (45%), Promotion Weights & Retirement',
    subtopicId: 'LAW-ADM-58',
    subtopic: 'Section 7(7) Inclusive Quotas & Section 24F 100-Mark Work-Competency Promotion Scale',
    question:
      'Under **Section 7(7)** and **Section 24F** of Nepal’s **Civil Service Act, 2049 BS**, how are the **45% inclusive reservation seats** distributed and how are **100-mark work-competency promotions** scored?',
    questionNe:
      '**निजामती सेवा ऐन, २०४९** को **दफा ७(७)** बमोजिम **४५% समावेशी सिट बाँडफाँट** र **दफा २४च** बमोजिम **कार्यक्षमता मूल्याङ्कन (१०० अङ्क) बढुवा** को अंकभार विभाजन कुन विकल्पमा शुद्ध छ?',
    options: [
      {
        key: 'A',
        text: '55% Open + 45% Inclusive split (treating 45% as 100%: Women 33%, Adivasi/Janajati 27%, Madhesi 22%, Dalit 9%, Disabled 5%, Backward Region 4%); 100-mark promotion: Work Performance 40, Seniority 30, Academic Qualification 12, Geographic Service 16, Training 2',
        textNe: 'खुला ५५% र समावेशी ४५% (४५% लाई शतप्रतिशत मानी महिला ३३%, आदिवासी/जनजाति २७%, मधेसी २२%, दलित ९%, अपाङ्गता भएका व्यक्ति ५% र पिछडिएको क्षेत्र ४%); १०० अङ्क बढुवा: **कार्यसम्पादन मूल्याङ्कन ४०, ज्येष्ठता ३०, शैक्षिक योग्यता १२, भौगोलिक क्षेत्र १६ र तालिम २ अङ्क**',
      },
      {
        key: 'B',
        text: '100-mark promotion allocates 80 marks solely to seniority and 20 marks to political loyalty',
        textNe: 'बढुवामा ८० अङ्क ज्येष्ठता र २० अङ्क राजनीतिक निष्ठाका लागि छुट्याइन्छ',
      },
      {
        key: 'C',
        text: 'Inclusive quota allocates 50% to Dalit and 50% to Backward Region only',
        textNe: 'समावेशी कोटामा दलित ५०% र पिछडिएको क्षेत्र ५०% मात्र राखिएको छ',
      },
      {
        key: 'D',
        text: 'Mandatory retirement age under Civil Service Act, 2049 is 65 years for all civil servants',
        textNe: 'निजामती सेवा ऐन, २०४९ बमोजिम अनिवार्य अवकाश उमेर ६५ वर्ष छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Verify the numbers: **`33 + 27 + 22 + 9 + 5 + 4 = 100%`** of the 45% inclusive pool; **`40 + 30 + 12 + 16 + 2 = 100`** promotion marks! And under the existing **2049 Act**, mandatory retirement age is **58 years** (*though Federal Civil Service Bill debates raising it to 60*).',
    explanationNe:
      'कोटा योगफल: `३३+२७+२२+९+५+४ = १००%` र बढुवा अङ्कभार: **`४० (कासमु) + ३० (ज्येष्ठता) + १२ (शैक्षिक) + १६ (भौगोलिक) + २ (तालिम) = १००`**!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Civil Service Act, 2049 BS (Sections 7, 24F, 33)',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1066',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Anti-Corruption Law',
    topicId: 'LAW-ADM',
    topic: 'Prevention of Corruption Act, 2059 BS — Disproportionate Assets & Reverse Onus',
    subtopicId: 'LAW-ADM-59',
    subtopic: 'Section 20 Illicit Enrichment Presumption, Revenue Leakage & Post-Retirement Liability',
    question:
      'Under **Section 20** and related provisions of Nepal’s **Prevention of Corruption Act, 2059 BS**, how does the law prosecute **disproportionate assets (*अकूत सम्पत्ति*)** held by a public servant?',
    questionNe:
      '**भ्रष्टाचार निवारण ऐन, २०५९** को **दफा २०** बमोजिम राष्ट्रसेवकको **अकूत (गैरकानुनी) सम्पत्ति आर्जन** सम्बन्धी कसुरमा प्रमाणको भार र सजाय व्यवस्था कस्तो छ?',
    options: [
      {
        key: 'A',
        text: 'Once an official retires or resigns, all corruption cases automatically lapse after 6 months',
        textNe: 'कर्मचारीले राजीनामा वा अवकाश पाएपछि ६ महिनाभित्र भ्रष्टाचार मुद्दा स्वतः समाप्त हुन्छ',
      },
      {
        key: 'B',
        text: 'Once CIAA establishes assets **incompatible with known legitimate sources of income**, the **legal burden shifts to the accused public servant** to prove lawful acquisition (`Sec. 20`); failing proof, the disproportionate property is **confiscated**, with **up to 2 years imprisonment + matching fine**, and corruption prosecutions face **no statute of limitations** even post-retirement (`Sec. 45`)',
        textNe: 'सार्वजनिक पद धारण गरेको व्यक्तिसँग वैध आयस्रोतको अनुपातमा **अस्वाभाविक र अमिल्दो सम्पत्ति** देखिएमा त्यसको वैध स्रोत **प्रमाणित गर्ने भार स्वयं अभियुक्तमाथि** रहन्छ (`दफा २०`); स्रोत प्रमाणित गर्न नसके बिगोबमोजिम जरिवाना, २ वर्षसम्म कैद र गैरकानुनी सम्पत्ति **जफत** हुन्छ, तथा अवकाशपछि पनि भ्रष्टाचार मुद्दामा **हदम्याद नलाग्ने (`दफा ४५`)** व्यवस्था छ',
      },
      {
        key: 'C',
        text: 'Family members holding benami assets for the official are legally immune from confiscation',
        textNe: 'परिवारका सदस्यको नाममा लुकाइएको सम्पत्ति जफत गर्न नपाइने कानुनी उन्मुक्ति छ',
      },
      {
        key: 'D',
        text: 'Only cash bribes above NPR 10 crore qualify as corruption under the 2059 Act',
        textNe: 'रु. १० करोडभन्दा माथिको नगद घुस मात्र भ्रष्टाचार मानिन्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Notice the **two extraordinary legal teeth** of the 2059 Act: (1) **Reverse onus of proof (`Sec. 20`)** once incompatibility is shown; (2) **Zero statute of limitations (`Sec. 45`)**—meaning a retired officer can still be prosecuted years after leaving public service (*save specific policy-amendment debates*).',
    explanationNe:
      'दफा २० मा **प्रमाणको उल्टो भार (अभियुक्तले वैध स्रोत प्रमाणित गर्नुपर्ने)** र दफा ४५ मा अवकाशपछि पनि भ्रष्टाचारमा **हदम्याद नलाग्ने** कठोर प्रावधान छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Prevention of Corruption Act, 2059 BS (Sections 3, 20, 45)',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1067',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Financial Crime & AML Law',
    topicId: 'LAW-FIN',
    topic: 'Assets (Money) Laundering Prevention Act, 2064 BS — FIU-Nepal, CDD & Tipping-Off Ban',
    subtopicId: 'LAW-FIN-20',
    subtopic: 'Reporting Threshold/Suspicious Transactions (TTR/STR) & PEP Enhanced Due Diligence',
    question:
      'Under Nepal’s **Assets (Money) Laundering Prevention Act, 2064 BS** (*as strengthened by the 2080 BS amendment*), what strict compliance obligations bind **Reporting Entities** (*banks, insurers, cooperatives, casinos, realtors*) toward **FIU-Nepal**?',
    questionNe:
      '**सम्पत्ति शुद्धीकरण (मनी लाउन्डरिङ) निवारण ऐन, २०६४** (र २०८० को संशोधन) अनुसार सूचक संस्थाहरू (बैंक, सहकारी, बीमा, क्यासिनो आदि) ले **वित्तीय जानकारी इकाइ (FIU-Nepal)** प्रति कस्ता अनिवार्य दायित्व पालना गर्नुपर्दछ?',
    options: [
      {
        key: 'A',
        text: 'Reporting entities must immediately notify the customer by SMS before sending an STR to FIU',
        textNe: 'सूचक संस्थाले FIU मा STR पठाउनुअघि नै ग्राहकलाई SMS बाट जानकारी दिनुपर्दछ',
      },
      {
        key: 'B',
        text: 'Cooperatives and real-estate brokers are permanently exempted from Customer Due Diligence',
        textNe: 'सहकारी र घरजग्गा कारोबारीलाई ग्राहक पहिचान (CDD/KYC) बाट पूर्ण छुट दिइएको छ',
      },
      {
        key: 'C',
        text: 'Conduct **Customer Due Diligence (CDD/KYC)** & **Beneficial Owner** verification, apply **Enhanced Due Diligence (EDD)** to **Politically Exposed Persons (PEPs)**, file **Threshold Transaction Reports (TTR)** within 15 days and **Suspicious Transaction Reports (STR)** promptly (**usually within 3 days**) to **FIU-Nepal**, while **strictly prohibiting "tipping-off"** the suspect',
        textNe: 'ग्राहक पहिचान (**CDD/KYC**) तथा **वास्तविक धनी (Beneficial Owner)** यकिन गर्ने, उच्चपदस्थ व्यक्ति (**PEP**) मा **बृहत् ग्राहक पहिचान (EDD)** गर्ने, **सीमा कारोबार (TTR — १५ दिनभित्र)** तथा **शङ्कास्पद कारोबार (STR — तुरुन्तै/३ दिनभित्र)** **FIU-Nepal** मा पठाउने, र ग्राहकलाई त्यस्तो उजुरीबारे सुइँको (**Tipping-off**) दिन सख्त निषेध गरिएको छ',
      },
      {
        key: 'D',
        text: 'Money laundering applies solely to counterfeit coins and excludes tax evasion or corruption proceeds',
        textNe: 'सम्पत्ति शुद्धीकरण नक्कली सिक्कामा मात्र लागू हुन्छ र भ्रष्टाचार/कर छली यसमा पर्दैन',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Remember **3 stages of Money Laundering**: **Placement** (`छरपस्ट/प्रवेश`) → **Layering** (`तहगत घुमाइ`) → **Integration** (`वैध अर्थतन्त्रमा एकीकरण`). And **FIU-Nepal** operates as a functionally independent unit housed within **Nepal Rastra Bank**!',
    explanationNe:
      'मनी लाउन्डरिङका ३ चरण: **Placement → Layering → Integration**; **FIU-Nepal** नेपाल राष्ट्र बैंकभित्र रहने स्वायत्त वित्तीय जानकारी इकाइ हो र **Tipping-off** दण्डनीय कसुर हो।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Assets (Money) Laundering Prevention Act, 2064 BS & Rules',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1068',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Cyber & IT Law of Nepal',
    topicId: 'LAW-IT',
    topic: 'Electronic Transactions Act (ETA), 2063 BS — PKI Governance & Cyber Offenses',
    subtopicId: 'LAW-IT-22',
    subtopic: 'Controller of Certification, Asymmetric Digital Signatures & IT Tribunal Jurisdiction',
    question:
      'Under Nepal’s **Electronic Transactions Act, 2063 BS**, which institutional and legal framework validates **electronic signatures** and adjudicates **statutory cyber offenses**?',
    questionNe:
      '**विद्युतीय कारोबार ऐन, २०६३** बमोजिम **डिजिटल हस्ताक्षर** को कानुनी मान्यता र **साइबर कसुरको सुनुवाइ** गर्ने निकायसम्बन्धी कुन व्यवस्था सही छ?',
    options: [
      {
        key: 'A',
        text: 'Only handwritten blue-ink signatures carry evidentiary value; PDF/digital records are void',
        textNe: 'डिजिटल अभिलेख र हस्ताक्षरले अदालतमा कुनै कानुनी मान्यता पाउँदैनन्',
      },
      {
        key: 'B',
        text: 'Any private software company may issue national root digital certificates without licensing',
        textNe: 'कुनै पनि सफ्टवेयर कम्पनीले इजाजतबिना नै डिजिटल प्रमाणपत्र जारी गर्न सक्दछ',
      },
      {
        key: 'C',
        text: 'All ETA cybercrime trials are handled exclusively by Ward Committees',
        textNe: 'विद्युतीय कसुरका मुद्दा वडा समितिले मात्र सुनुवाइ गर्दछ',
      },
      {
        key: 'D',
        text: '**Digital Signatures** backed by **Asymmetric Cryptosystems (PKI)** issued by a **Certifying Authority** licensed by the **Controller of Certification (OCC)** carry full legal equivalence (`Sec. 4–5`); hacking, source-code tampering, electronic fraud, and **Section 47 unauthorized/unlawful electronic publication** are tried by the **Information Technology Tribunal** (*and Kathmandu District Court under gazetted designation*)',
        textNe: '**प्रमाणीकरण नियन्त्रक (OCC)** बाट इजाजतप्राप्त **प्रमाणपत्र जारी गर्ने निकाय (CA)** ले **असमान क्रिप्टोप्रणाली (PKI)** मा आधारित भई जारी गरेको **डिजिटल हस्ताक्षर** ले कागजी हस्ताक्षरसरह मान्यता पाउँछ (`दफा ४–५`); कम्प्युटर अनधिकृत पहुँच, स्रोत–कोड क्षति र **दफा ४७ को विद्युतीय कसुर** **सूचना प्रविधि न्यायाधिकरण** (*तोकिएबमोजिम जिल्ला अदालत*) बाट हेरिन्छ',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Also watch **what ETA 2063 excludes**: traditional instruments like **negotiable instruments (cheques/promissory notes unless updated), wills, trusts, and powers of attorney transferring immovable property** were excluded in Sec. 1/Schedules unless covered under newer banking/registry laws!',
    explanationNe:
      'याद राख्नुहोस्: ETA २०६३ ले **PKI डिजिटल हस्ताक्षर** लाई कानुनी मान्यता दिन्छ र नियमन **प्रमाणीकरण नियन्त्रकको कार्यालय (OCC)** ले गर्दछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Electronic Transactions Act, 2063 BS (Sections 4, 13, 44–58, 60)',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1069',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Corporate & Commercial Law',
    topicId: 'LAW-COM',
    topic: 'Companies Act, 2063 BS — Private vs Public Company Rules & Corporate Personality',
    subtopicId: 'LAW-COM-25',
    subtopic: 'Shareholder Caps (1–101 Private vs ≥7 Public), Paid-Up Capital & Corporate Veil',
    question:
      'Under Nepal’s **Companies Act, 2063 BS**, which distinction accurately compares a **Private Limited Company** and a **Public Limited Company**?',
    questionNe:
      '**कम्पनी ऐन, २०६३** बमोजिम **प्राइभेट कम्पनी** र **पब्लिक कम्पनी** बीचको वैधानिक अन्तर कुन विकल्पमा सही छ?',
    options: [
      {
        key: 'A',
        text: 'A **Private Company** has **1 to 101 shareholders** (*cannot invite the general public to subscribe to shares/debentures*); a **Public Company** requires **at least 7 founders/shareholders** (*no upper cap*) and **minimum NPR 10 million (`1 crore`) paid-up capital** (*unless sector law requires higher*), with **3 to 11 Directors** (*at least 1 independent director*)',
        textNe: '**प्राइभेट कम्पनी** मा **१ देखि अधिकतम १०१ जना** सेयरधनी रहन सक्छन् र सर्वसाधारणमा सेयर/ऋणपत्र निष्कासन गर्न पाइँदैन; **पब्लिक कम्पनी** मा **कम्तीमा ७ जना** संस्थापक (अधिकतम सीमा नभएको), **न्यूनतम रु. १ करोड चुक्ता पुँजी** र **३ देखि ११ जना सञ्चालक** (कम्तीमा १ स्वतन्त्र सञ्चालकसहित) रहनुपर्दछ',
      },
      {
        key: 'B',
        text: 'A Private Company can issue an IPO on NEPSE anytime without converting to Public',
        textNe: 'प्राइभेट कम्पनीले पब्लिकमा रूपान्तरण नभई सिधै NEPSE मा IPO जारी गर्न सक्दछ',
      },
      {
        key: 'C',
        text: 'Public Companies are legally barred from having more than 25 shareholders',
        textNe: 'पब्लिक कम्पनीमा २५ जनाभन्दा बढी सेयरधनी राख्न कानुनी निषेध छ',
      },
      {
        key: 'D',
        text: 'Company registration grants zero separate legal personality; directors own assets personally',
        textNe: 'कम्पनी दर्ताले छुट्टै कानुनी व्यक्तित्व दिँदैन र सबै सम्पत्ति सञ्चालकको व्यक्तिगत हुन्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Watch out for older pre-2074 numbers: the **2074 First Amendment** raised the Private Company shareholder ceiling from **50 → 101**! Also remember **Compulsory Public Conversion (`Sec. 12`)**: banks, financial institutions, insurance, telecom (`>NPR 50M` capital), and mutual funds must incorporate as **Public Companies**.',
    explanationNe:
      'संशोधित व्यवस्थाअनुसार प्राइभेट कम्पनीमा सेयरधनी सीमा ५० बाट **१०१** पुर्‍याइएको छ; बैंक, बीमा र ठूला दूरसञ्चार सेवाप्रदायक अनिवार्य **पब्लिक कम्पनी** हुनैपर्दछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Companies Act, 2063 BS (Amended 2074 BS) — Sections 3–12, 86',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1070',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Banking & Financial Regulation',
    topicId: 'LAW-FIN',
    topic: 'BAFIA 2073 BS — Four BFIs Classes (A/B/C/D) & Independent Governance Standards',
    subtopicId: 'LAW-FIN-21',
    subtopic: 'Functional Separation Between Commercial Banks, Development Banks, Finance Companies & Microfinance',
    question:
      'Under the **Banks and Financial Institutions Act (BAFIA), 2073 BS**, how does Nepal Rastra Bank classify **BFIs into Classes A, B, C, and D**, and what governance safeguards limit promoter–borrower conflicts?',
    questionNe:
      '**बैंक तथा वित्तीय संस्थासम्बन्धी ऐन (BAFIA), २०७३** अनुसार बैंकहरूलाई **क, ख, ग र घ वर्ग** मा कसरी वर्गीकरण गरिएको छ र संस्थागत सुशासनका लागि कस्ता सीमा तोकिएका छन्?',
    options: [
      {
        key: 'A',
        text: 'Class D Microfinance banks operate full international Letters of Credit while Class A banks cannot accept deposits',
        textNe: 'घ वर्गका लघुवित्तले अन्तर्राष्ट्रिय प्रतीतपत्र (LC) खोल्छन् र क वर्गले निक्षेप लिन पाउँदैनन्',
      },
      {
        key: 'B',
        text: '**Class A** (*Commercial Banks* — full domestic/international LC & foreign exchange); **Class B** (*Development Banks*); **Class C** (*Finance Companies*); **Class D** (*Microfinance Institutions* — collateral-free group/micro credit without general demand checking accounts); BAFIA enforces **minimum 51% promoter / up to 49% public share rules** (*adjustable after 10 yrs*), **CEO max 2 consecutive 4-year terms**, **ban on lending to own directors/connected promoters**, and **mandatory Independent Director**',
        textNe: '**क वर्ग** (*वाणिज्य बैंक* — पूर्ण वैदेशिक विनिमय/LC कारोबार); **ख वर्ग** (*विकास बैंक*); **ग वर्ग** (*वित्त कम्पनी*); र **घ वर्ग** (*लघुवित्त वित्तीय संस्था*); सुशासनका लागि **संस्थापक र सर्वसाधारण सेयर सन्तुलन**, **CEO अधिकतम लगातार दुई ४-वर्षे कार्यकाल**, **आफ्नै सञ्चालक/सम्बद्ध पक्षलाई कर्जा निषेध** र **स्वतन्त्र सञ्चालक अनिवार्य** गरिएको छ',
      },
      {
        key: 'C',
        text: 'One person may simultaneously serve as CEO of three different Class A Commercial Banks',
        textNe: 'एकै व्यक्ति एकैपटक तीनवटा क वर्गका वाणिज्य बैंकको CEO बन्न सक्दछ',
      },
      {
        key: 'D',
        text: 'Directors may borrow unlimited unsecured loans from their own bank whenever desired',
        textNe: 'सञ्चालकहरूले चाहेको बेला आफ्नै बैंकबाट असीमित बिनाधितो कर्जा लिन पाउँछन्',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Remember **BAFIA 2073** governance benchmarks: **Board size = 5 to 7 directors** (`1` must be Independent); **CEO tenure = 4 yrs, max 2 consecutive terms in the same BFI**; and **related-party lending prohibition** protects depositors against insider looting!',
    explanationNe:
      'BAFIA २०७३ अनुसार सञ्चालक समिति **५–७ सदस्य**, **१ स्वतन्त्र सञ्चालक अनिवार्य**, र एउटै संस्थामा CEO को कार्यकाल **४ वर्ष (लगातार अधिकतम २ पटक)** मात्र हुन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Banks and Financial Institutions Act (BAFIA), 2073 BS',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1071',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Investment & Trade Law',
    topicId: 'LAW-COM',
    topic: 'Foreign Investment and Technology Transfer Act (FITTA), 2075 BS Guarantees & Exclusions',
    subtopicId: 'LAW-COM-26',
    subtopic: 'National Treatment, Profit Repatriation, Approval Authorities & Negative List (Schedule)',
    question:
      'Which combination accurately describes Nepal’s **Foreign Investment and Technology Transfer Act (FITTA), 2075 BS** framework governing foreign direct investors?',
    questionNe:
      '**विदेशी लगानी तथा प्रविधि हस्तान्तरण ऐन (FITTA), २०७५** ले नेपालमा आउने प्रत्यक्ष वैदेशिक लगानी (FDI) बारे कस्ता कानुनी प्रत्याभूति र बन्देज राखेको छ?',
    options: [
      {
        key: 'A',
        text: 'Foreign investors are barred from repatriating dividends and profits out of Nepal',
        textNe: 'विदेशी लगानीकर्ताले मुनाफा वा लाभांश कहिल्यै विदेश लैजान पाउँदैनन्',
      },
      {
        key: 'B',
        text: 'Foreigners may invest unrestrictedly in retail petty trading, poultry farming, and primary agriculture',
        textNe: 'विदेशीले खुद्रा व्यापार, कुखुरापालन र प्राथमिक कृषिमा खुला लगानी गर्न पाउँछन्',
      },
      {
        key: 'C',
        text: 'FITTA guarantees **National Treatment** (`Sec. 32`), protection against **nationalization without fair market compensation** (`Sec. 33`), **repatriation of dividends, principal, royalties, and liquidation proceeds in convertible currency** (`Sec. 20`), splits approval between **Department of Industry** (`≤ NPR 6 billion`) and **Investment Board Nepal** (`> NPR 6 billion`), while barring FDI in **Negative List sectors** (*poultry/fisheries/beekeeping/primary agriculture, micro/cottage enterprises, personal services, real estate purchase, arms/ammunition*)',
        textNe: 'FITTA ले **राष्ट्रिय व्यवहार (`दफा ३२`)**, उचित क्षतिपूर्तिबिना **राष्ट्रियकरण नहुने प्रत्याभूति (`दफा ३३`)**, र परिवर्त्य मुद्रामा **लाभांश, मूल लगानी तथा रोयल्टी फिर्ता लैजाने हक (`दफा २०`)** दिन्छ; स्वीकृति **रु. ६ अर्बसम्म उद्योग विभाग** र सोभन्दा माथि **लगानी बोर्ड** ले गर्छ भने **नकारात्मक सूची** (*पशुपन्छी/माछा/मौरीपालन र प्राथमिक कृषि, लघु/घरेलु उद्योग, व्यक्तिगत सेवा, घरजग्गा खरिद आदि*) मा FDI निषेध छ',
      },
      {
        key: 'D',
        text: 'Minimum FDI threshold in Nepal is USD 500 million for all IT software ventures',
        textNe: 'नेपालमा सबै IT सफ्टवेयर व्यवसायका लागि न्यूनतम FDI सीमा ५० करोड डलर छ',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Also watch **FDI minimum threshold updates**: reduced from NPR 5 crore → **NPR 2 crore** (and **zero minimum floor** specifically for **IT/ICT industries** via recent budget/regulatory reforms to spur tech startups!).',
    explanationNe:
      'न्यूनतम FDI सीमा ५ करोडबाट **२ करोड रुपैयाँ** झारिएको र **सूचना प्रविधि (IT)** क्षेत्रमा न्यूनतम सीमासमेत हटाइएको छ; स्वीकृति सीमा: **६ अर्बसम्म विभाग, ६ अर्बमाथि IBN**।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'FITTA 2075 BS & Public-Private Partnership and Investment Act 2075',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1072',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Consumer & Market Regulation Law',
    topicId: 'LAW-COM',
    topic: 'Consumer Protection Act, 2075 BS — Nine Rights & Strict Product/Service Liability',
    subtopicId: 'LAW-COM-27',
    subtopic: 'Right to Safe Goods, Accurate Labelling, 7-Day Return/Replacement & Consumer Court',
    question:
      'Operationalizing **Article 44 of the Constitution**, what key consumer remedies and seller obligations are enshrined in Nepal’s **Consumer Protection Act, 2075 BS**?',
    questionNe:
      'संविधानको **धारा ४४** कार्यान्वयन गर्न ल्याइएको **उपभोक्ता संरक्षण ऐन, २०७५** ले उपभोक्तालाई कस्ता मुख्य हक र विक्रेतालाई कस्ता दायित्व तोकेको छ?',
    options: [
      {
        key: 'A',
        text: 'Buyers assume all risk under strict "caveat emptor" with zero right to return defective goods',
        textNe: 'खरिदकर्ता स्वयं जिम्मेवार हुने (Caveat Emptor) हुँदा कमसल सामान फिर्ता गर्न पाइँदैन',
      },
      {
        key: 'B',
        text: 'Only wholesale factories—not retail shopkeepers—can be penalized for expired food items',
        textNe: 'म्याद गुज्रिएको सामान बेचेमा खुद्रा पसलेलाई कुनै कारबाही हुँदैन',
      },
      {
        key: 'C',
        text: 'Price lists and MRP labels are legally optional inside supermarkets',
        textNe: 'सुपरमार्केटमा मूल्यसूची र लेबल राख्नु ऐच्छिक मात्र हो',
      },
      {
        key: 'D',
        text: 'Enumerates **9 statutory Consumer Rights** (`Sec. 3` — safety, information, choice, fair price, hearing, compensation, education); mandates **Nepali/English ingredient & MRP labeling**; grants consumers **7-day return/replacement/refund rights** if goods fail quality/specification (`Sec. 14`); punishes hoarding, artificial price hikes & adulteration; and empowers **Consumer Courts** (`Sec. 41`) to award compensation',
        textNe: '**९ वटा उपभोक्ता अधिकार** (`दफा ३` — सुरक्षित वस्तु, सूचना, छनोट, सुनुवाइ, क्षतिपूर्ति आदि) सुनिश्चित; वस्तुमा **लेबल र अधिकतम खुद्रा मूल्य (MRP) अनिवार्य**; गुणस्तर नपुगे वा दोषपूर्ण भए **७ दिनभित्र सामान फिर्ता/साटफेर वा रकम फिर्ता पाउने हक (`दफा १४`)**; कालोबजारी/मिलावटमा दण्ड र क्षतिपूर्तिका लागि **उपभोक्ता अदालत (`दफा ४१`)** को व्यवस्था',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Remember **Section 14 (`7 days`)** return right (if unused and sealed/defective) and **Article 44** constitutional guarantee ("Every consumer shall have the right to obtain quality goods and services, and right to compensation for injury from substandard goods/services").',
    explanationNe:
      'दफा ३ मा **९ उपभोक्ता अधिकार**, दफा १४ मा दोषपूर्ण वस्तु **७ दिनभित्र** फिर्ता/साटफेर र धारा ४४ अनुसार गुणस्तरहीन वस्तुबाट क्षति पुगेमा **क्षतिपूर्तिको मौलिक हक** छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Consumer Protection Act, 2075 BS (Sections 3, 6, 14, 40–41)',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1073',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Civil & Contract Law',
    topicId: 'LAW-CIV',
    topic: 'Muluki Civil Code, 2074 BS (Part 5) — Void vs Voidable Contracts & Frustration',
    subtopicId: 'LAW-CIV-32',
    subtopic: 'Distinguishing Void Ab Initio Contracts (Sec 517) From Coercion/Fraud Voidable Ones (Sec 518)',
    question:
      'Under **Part 5 (Provisions Relating to Contracts)** of Nepal’s **Muluki Civil Code, 2074 BS**, which distinction accurately separates a **Void Contract (`शून्य करार`, Sec. 517)** from a **Voidable Contract (`बदरयोग्य करार`, Sec. 518)**?',
    questionNe:
      '**मुलुकी देवानी संहिता, २०७४** को **भाग ५ (करारसम्बन्धी व्यवस्था)** बमोजिम **शून्य करार (`दफा ५१७`)** र **बदरयोग्य करार (`दफा ५१८`)** बीचको कानुनी भिन्नता कुन हो?',
    options: [
      {
        key: 'A',
        text: 'A **Void Contract (`Sec. 517`)** has **no legal effect from inception** (*e.g., unlawful object/restraint of trade/marriage, contract with incompetent minor/unsound person, impossible performance, or mutual mistake of essential fact*); a **Voidable Contract (`Sec. 518`)** remains **valid unless rescinded by the aggrieved party** whose consent was tainted by **coercion (`करकाप`), undue influence (`अनुचित प्रभाव`), fraud (`जालसाजी`), or misrepresentation (`झुक्यान`)**',
        textNe: '**शून्य करार (`दफा ५१७`)** सुरुदेखि नै **कानुनी प्रभावविहीन** हुन्छ (*जस्तै अवैध उद्देश्य, व्यापार/विवाह रोक्ने करार, असक्षम व्यक्तिसँगको करार, असम्भव विषय वा तथ्यगत दोहोरो भूल*); तर **बदरयोग्य करार (`दफा ५१८`)** मा **करकाप, अनुचित प्रभाव, जालसाजी वा झुक्यान** बाट मर्का परेको पक्षले **बदर नगराएसम्म कानुनी रूपमा कायम रहन्छ**',
      },
      {
        key: 'B',
        text: 'Void contracts can be enforced fully by police even if the subject matter is illegal',
        textNe: 'अवैध उद्देश्यको शून्य करारलाई पनि प्रहरीले जबरजस्ती कार्यान्वयन गराउँछ',
      },
      {
        key: 'C',
        text: 'A person forced at gunpoint to sign a deed has entered an irrevocable valid contract',
        textNe: 'बन्दुक देखाएर करकापमा गराइएको करार कहिल्यै बदर गर्न मिल्दैन',
      },
      {
        key: 'D',
        text: 'Supervening impossibility (Force Majeure) forces parties to pay punitive criminal fines',
        textNe: 'काबुबाहिरको परिस्थिति (Force Majeure) उत्पन्न भएमा स्वतः फौजदारी कैद सजाय हुन्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Notice also **Section 531 (Frustration / Fundamental Change of Circumstances)**: if performance becomes fundamentally impossible due to war, flood, fire, or subsequent statutory prohibition (*without fault of either party*), the contract terminates automatically and pre-paid benefits must be restored!',
    explanationNe:
      'करारका आधारभूत दोष (**दफा ५१७ — शून्य**) सुरुबाटै मरेको हुन्छ भने सहमति दोष (**दफा ५१८ — बदरयोग्य**) पीडित पक्षको इच्छामा रद्द वा कायम रहन्छ; **दफा ५३१** ले काबुबाहिरको परिस्थितिमा करार समाप्त हुने मान्दछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Muluki Civil Code, 2074 BS — Part 5 (Sections 504–531)',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1074',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Criminal Procedure & Fair Trial',
    topicId: 'LAW-CRM',
    topic: 'Muluki Criminal Procedure Code, 2074 BS — Arrest, 24-Hour Production & Investigation Remand',
    subtopicId: 'LAW-CRM-24',
    subtopic: 'Maximum 25-Day Remand Rule (Special Extensions for Narcotics/Organized/Cyber) & Bail',
    question:
      'Under **Article 20(3) of the Constitution** and the **Muluki Criminal Procedure Code, 2074 BS**, what mandatory safeguards govern police custody during criminal investigation?',
    questionNe:
      'नेपालको संविधानको **धारा २०(३)** र **मुलुकी फौजदारी कार्यविधि संहिता, २०७४** बमोजिम अपराध अनुसन्धानका क्रममा पक्राउ र थुनामा राख्ने (**म्याद थप**) सीमाबारे कुन व्यवस्था सही छ?',
    options: [
      {
        key: 'A',
        text: 'Police may detain a suspect indefinitely for 6 months in custody without presenting them to any judge',
        textNe: 'प्रहरीले अदालतमा पेश नगरी ६ महिनासम्म थुनामा राख्न सक्दछ',
      },
      {
        key: 'B',
        text: 'A detainee must be **informed immediately of arrest grounds**, allowed to **consult a lawyer**, and **produced before the judicial authority within 24 hours** (*excluding travel time*); under general Criminal Procedure (`Sec. 14`), **investigation remand (`म्याद थप`)** cannot exceed **25 days** total (*while specific special statutes like Narcotic Drugs or Organized Crime allow extended statutory caps up to 60–90 days*)',
        textNe: 'पक्राउ परेको व्यक्तिलाई **तुरुन्त कारणको सूचना** र **कानुन व्यवसायीसँग परामर्श** को हक हुन्छ तथा बाटाको म्यादबाहेक **२४ घण्टाभित्र मुद्दा हेर्ने अधिकारी समक्ष उपस्थित** गराउनुपर्छ; सामान्य फौजदारी कार्यविधिमा अनुसन्धान थुना (**म्याद थप**) कुल **२५ दिनभन्दा बढी नहुने (`दफा १४`)** सीमा छ (*लागूऔषध वा सङ्गठित अपराधजस्ता विशेष ऐनमा बाहेक*)',
      },
      {
        key: 'C',
        text: 'A confession extracted by police coercion in custody without judicial ratification is conclusive proof of murder',
        textNe: 'प्रहरी हिरासतमा जबर्जस्ती लिइएको बयान नै हत्या प्रमाणित गर्ने अन्तिम आधार हो',
      },
      {
        key: 'D',
        text: 'Arrested suspects are barred from hiring defense counsel until after Supreme Court conviction',
        textNe: 'अभियुक्तले सर्वोच्च अदालतको फैसलाअघि वकिल राख्न पाउँदैनन्',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Memorize **24 hours (`Art. 20(3)`)** + **25 days standard remand cap (`Crim. Proc. Code Sec. 14`)** + **60 days** for **Organized Crime Act, 2070** / **90 days** for **Narcotic Drugs Control Act, 2033**! And involuntary custodial confession is strictly inadmissible (`Art. 20(7)` / Evidence Act Sec. 9).',
    explanationNe:
      '**२४ घण्टा** भित्र अदालतमा हाजिर, सामान्य अपराधमा अधिकतम **२५ दिन** म्याद थप (सङ्गठित अपराधमा ६० र लागूऔषधमा ९० दिन), र यातना/करकापको बयान अमान्य हुन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Constitution Art. 20 & Muluki Criminal Procedure Code, 2074 BS (Sections 9–15)',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1075',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Jurisprudence & Public International Law',
    topicId: 'LAW-JUR',
    topic: 'H.L.A. Hart’s Legal Positivism (Primary/Secondary Rules) & ICJ Statute Article 38(1)',
    subtopicId: 'LAW-JUR-22',
    subtopic: 'Rule of Recognition vs Customary International Law (*Opinio Juris + State Practice*)',
    question:
      'In modern **Jurisprudence** and **Public International Law**, which pairing accurately describes **H.L.A. Hart’s Concept of Law** and **Article 38(1) of the ICJ Statute**?',
    questionNe:
      'आधुनिक **विधिशास्त्र** र **अन्तर्राष्ट्रिय कानुन** अन्तर्गत **H.L.A. Hart को कानुनको अवधारणा** र **अन्तर्राष्ट्रिय न्यायालय (ICJ) विधानको धारा ३८(१)** बारे कुन जोडा सही छ?',
    options: [
      {
        key: 'A',
        text: 'Hart claimed law is strictly nothing more than a Sovereign’s threat backed by hanging, while ICJ Art. 38(1) bars treaties as sources',
        textNe: 'हार्टले कानुन केवल शासकको धम्की हो भने र धारा ३८(१) ले सन्धिलाई स्रोत मान्न अस्वीकार गर्‍यो',
      },
      {
        key: 'B',
        text: 'Customary International Law requires only a UN General Assembly speech without consistent State practice',
        textNe: 'प्रथाजनित अन्तर्राष्ट्रिय कानुन बन्न राज्यको अभ्यासबिनै महासभाको एक भाषण पर्याप्त हुन्छ',
      },
      {
        key: 'C',
        text: '**H.L.A. Hart** defined modern legal systems as the **union of Primary Rules** (*duty-imposing conduct norms*) and **Secondary Rules** (*Rules of **Recognition**, **Change**, and **Adjudication***); **ICJ Statute Art. 38(1)** lists primary international sources: **(a) Treaties**, **(b) International Custom** (*State practice + **opinio juris***), **(c) General Principles of Law**, plus **(d) Judicial decisions & juristic teachings** as subsidiary means',
        textNe: '**H.L.A. Hart** ले कानुनी प्रणालीलाई **प्राथमिक नियम** (*कर्तव्य तोक्ने नियम*) र **द्वितीयक नियम** (*पहिचान — **Rule of Recognition**, परिवर्तन र न्यायनिर्णय नियम*) को संयोजन माने; त्यस्तै **ICJ धारा ३८(१)** ले **(क) सन्धि/अभिसन्धि**, **(ख) अन्तर्राष्ट्रिय प्रथा** (*राज्य अभ्यास + **opinio juris***), **(ग) कानुनका सामान्य सिद्धान्त** र **(घ) न्यायिक निर्णय तथा विद्वान्‌को मत** (सहायक स्रोत) तोकेको छ',
      },
      {
        key: 'D',
        text: 'ICJ Art. 38(1) applies stare decisis making every ICJ judgment binding on all non-party countries worldwide',
        textNe: 'ICJ को हरेक फैसला मुद्दामा पक्ष नरहेका विश्वका सबै देशमा नजिरसरह बाध्यकारी हुन्छ',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Contrast **Austin** (*command of sovereign backed by sanction*) → **Hart** (*union of Primary & Secondary rules cured uncertainty, staticness, and inefficiency!*); and remember **ICJ Art. 59** explicitly states ICJ decisions bind **only the parties** and in respect of that particular case (no formal *stare decisis*).',
    explanationNe:
      'अस्टिनको “दण्डसहितको आदेश” बाट अघि बढेर हार्टले **प्राथमिक + द्वितीयक नियम (Rule of Recognition)** दिए; प्रथाजनित अन्तर्राष्ट्रिय कानुनका २ तत्त्व **State Practice + Opinio Juris** हुन्।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'H.L.A. Hart — The Concept of Law / ICJ Statute Article 38(1) & 59',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
];

export const EXTRA_BATCH46_PLANNING_AND_IQ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'PSC-PLN-1146',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Development Economics & Growth Theory',
    topicId: 'PLN-ECO',
    topic: 'Solow–Swan Growth Model — Capital Deepening Diminishing Returns vs TFP',
    subtopicId: 'PLN-ECO-75',
    subtopic: 'Why Saving Rate Raises Steady-State Level Only While Technology Drives Sustained Per-Capita Growth',
    question:
      'In the neoclassical **Solow–Swan Growth Model** (*assuming diminishing marginal returns to capital and exogenous technology*), what is the long-run steady-state effect of raising a developing country’s **savings/investment rate (`s`)**?',
    questionNe:
      'नव–शास्त्रीय **सोलो–स्वान आर्थिक वृद्धि मोडल (Solow–Swan Model)** अनुसार दीर्घकालमा **बचत/लगानी दर (`s`)** बढाउँदा अर्थतन्त्रको प्रतिव्यक्ति उत्पादन र वृद्धिदरमा कस्तो प्रभाव पर्दछ?',
    options: [
      {
        key: 'A',
        text: 'It permanently accelerates per-capita GDP growth forever even with zero technological innovation',
        textNe: 'प्रविधि सुधार नभए पनि बचत दरले प्रतिव्यक्ति आर्थिक वृद्धिदरलाई अनन्तकालसम्म लगातार बढाइरहन्छ',
      },
      {
        key: 'B',
        text: 'It causes capital-per-worker and GDP per capita to collapse below zero',
        textNe: 'यसले प्रतिव्यक्ति आय र पुँजी अनुपात शून्यभन्दा तल झार्दछ',
      },
      {
        key: 'C',
        text: 'It drives population growth instantaneously to zero',
        textNe: 'यसले जनसङ्ख्या वृद्धिदर तत्काल शून्यमा झार्दछ',
      },
      {
        key: 'D',
        text: 'Higher savings generates **temporary faster growth during transition** and lifts the **steady-state level of income per worker (`y*`)**, **but cannot permanently raise the long-run per-capita growth rate**, because diminishing returns to capital force investment merely to offset depreciation & population dilution (`(δ + n)k`); **sustained long-run per-capita growth depends solely on technological progress / Total Factor Productivity (TFP)**',
        textNe: 'बचत दर बढ्दा सङ्क्रमणकालमा वृद्धिदर छिटो भई **नयाँ उच्च स्थिर स्तर (Steady-State Level `y*`)** मा पुग्दछ, **तर दीर्घकालीन प्रतिव्यक्ति वृद्धिदर स्थायी रूपमा बढ्दैन** किनकि पुँजीको घट्दो सीमान्त प्रतिफलले थप लगानी ह्रास र जनसङ्ख्या वृद्धि (`(δ + n)k`) धान्नमै सीमित हुन्छ; **दीर्घकालीन निरन्तर प्रतिव्यक्ति वृद्धि केवल प्रविधि सुधार (TFP)** बाट मात्र सम्भव हुन्छ',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Classic **Solow distinction**: **Level effect vs Growth effect**! Savings `s` changes the **steady-state income level (`y*`)** (*growth temporarily spikes toward the new steady state*), whereas **technological progress (`g`)** drives perpetual **long-run growth per capita**.',
    explanationNe:
      'सोलो मोडलको सार: बचत दरले आयको **स्तर (Level)** उकास्छ तर **दीर्घकालीन निरन्तर प्रतिव्यक्ति वृद्धिदर (Growth Rate)** केवल **प्रविधि/उत्पादकत्व (TFP)** बाट मात्र आउँछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Romer — Advanced Macroeconomics / Solow (1956) Growth Theory',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
  {
    id: 'PSC-PLN-1147',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Macroeconomics & Inflation',
    topicId: 'PLN-ECO',
    topic: 'Phillips Curve — Short-Run Inflation–Unemployment Tradeoff vs Vertical Long-Run NAIRU',
    subtopicId: 'PLN-ECO-76',
    subtopic: 'Friedman–Phelps Expectations-Augmented Critique & Stagflation Shifts',
    question:
      'According to the **Friedman–Phelps expectations-augmented Phillips Curve**, why do governments fail when they attempt to permanently keep **unemployment below the Natural Rate (NAIRU)** through continuous expansionary money printing?',
    questionNe:
      '**फ्रिडम्यान–फेल्प्स (Friedman–Phelps)** को **अपेक्षित मुद्रास्फीति–सम्बर्द्धित फिलिप्स वक्र** अनुसार लगातार मुद्रा विस्तार गरी **बेरोजगारीलाई प्राकृतिक दर (NAIRU) भन्दा तल** स्थायी रूपमा राख्न खोज्दा नीति किन असफल हुन्छ?',
    options: [
      {
        key: 'A',
        text: 'While surprise inflation temporarily lowers real wages and unemployment in the **short run**, workers and firms soon **revise inflation expectations upward (`π^e`)** and demand higher nominal wages, shifting the short-run Phillips curve up; in the **long run, the Phillips Curve is vertical at NAIRU**, yielding **no lower unemployment—only permanently higher inflation**',
        textNe: '**अल्पकालमा** आकस्मिक मुद्रास्फीतिले वास्तविक ज्याला घटाएर बेरोजगारी अस्थायी रूपमा झारे पनि चाँडै श्रमिक र व्यवसायीले **मुद्रास्फीति अपेक्षा (`π^e`) माथि सार्दै** बढी ज्याला माग्दछन्; फलतः **दीर्घकालमा फिलिप्स वक्र NAIRU मा ठाडो (Vertical)** हुन्छ र बेरोजगारी नघटी **केवल उच्च मुद्रास्फीति मात्र स्थायी** बन्दछ',
      },
      {
        key: 'B',
        text: 'Because higher inflation always pushes unemployment permanently to zero without wage demands',
        textNe: 'उच्च मुद्रास्फीतिले ज्याला माग नबढाई सधैँ बेरोजगारी शून्य राख्ने भएकाले',
      },
      {
        key: 'C',
        text: 'Because the short-run Phillips Curve slopes positively upward even with static expectations',
        textNe: 'अल्पकालीन फिलिप्स वक्र स्थिर अपेक्षामा पनि सधैँ माथितिर ढल्केको हुने भएकाले',
      },
      {
        key: 'D',
        text: 'Because central banks legally control real GDP technology directly via exchange pegs',
        textNe: 'केन्द्रीय बैंकले विनिमय दरबाट सीधै प्रविधि नियन्त्रण गर्ने भएकाले',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Remember **1970s Stagflation**: simultaneous high inflation + high unemployment shattered the naive 1960s stable downward Phillips tradeoff, validating **Friedman–Phelps**: supply shocks and unanchored inflation expectations shift the entire short-run curve **outward**, while the **LRPC stays vertical at NAIRU**.',
    explanationNe:
      '१९७० को दशकको **Stagflation** ले फ्रिडम्यान–फेल्प्स सिद्धान्त पुष्टि गर्‍यो: दीर्घकालमा **फिलिप्स वक्र ठाडो (Vertical at NAIRU)** हुन्छ, त्यसैले मुद्रास्फीतिबाट स्थायी रोजगारी किन्न सकिँदैन।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Mankiw / Blanchard — Macroeconomics (Expectations-Augmented Phillips Curve)',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
  {
    id: 'PSC-PLN-1148',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Open-Economy Macroeconomics',
    topicId: 'PLN-ECO',
    topic: 'Mundell–Fleming Trilemma & Fixed Exchange Rate Policy Assignment (Nepal Peg Context)',
    subtopicId: 'PLN-ECO-77',
    subtopic: 'Why Fiscal Policy Gains Power While Monetary Autonomy Weakens Under a Fixed Peg',
    question:
      'Under the **Mundell–Fleming open-economy model** (*relevant to Nepal’s fixed **1.60 NPR/INR peg** and open capital border with India*), when a small economy operates a **fixed exchange rate** with capital mobility, which macroeconomic policy retains superior effectiveness in boosting output?',
    questionNe:
      'स्थिर विनिमय दर (**नेपालको भारु १.६० स्थिर दर सन्दर्भ**) र खुला पुँजी प्रवाह भएको सानो अर्थतन्त्रमा **मन्डेल–फ्लेमिङ मोडल (Mundell–Fleming Model)** अनुसार उत्पादन बढाउन **वित्तीय नीति** र **मौद्रिक नीति** मध्ये कुन बढी प्रभावकारी हुन्छ?',
    options: [
      {
        key: 'A',
        text: 'Monetary policy is maximally effective while fiscal spending is completely powerless',
        textNe: 'मौद्रिक नीति सर्वाधिक प्रभावकारी र वित्तीय नीति पूर्णतः निष्प्रभावी हुन्छ',
      },
      {
        key: 'B',
        text: '**Fiscal policy is highly effective** (*higher government spending lifts interest rates, attracting capital inflows that force the central bank to expand reserves/money supply to hold the peg, amplifying output*), whereas **independent expansionary monetary policy is largely neutralized** (*lower rates trigger outflows forcing the central bank to defend the peg by selling reserves and shrinking the money supply back*) — reflecting the **Impossible Trinity**',
        textNe: '**वित्तीय नीति अत्यन्त प्रभावकारी हुन्छ** (*सरकारी खर्चले ब्याजदर र पुँजी भित्र्याउँदा विनिमय दर स्थिर राख्न केन्द्रीय बैंकले मुद्रा आपूर्ति थप्ने हुँदा आय झन् बढ्छ*), तर **स्वतन्त्र विस्तारकारी मौद्रिक नीति निष्प्रभावी** हुन्छ (*ब्याज घट्दा पुँजी बाहिरिएर विनिमय दर जोगाउन केन्द्रीय बैंकले विदेशी मुद्रा बेची मुद्रा आपूर्ति पुनः खुम्च्याउन बाध्य हुन्छ — **Impossible Trinity***)',
      },
      {
        key: 'C',
        text: 'A country can simultaneously maintain fixed exchange rates, free capital mobility, and fully independent monetary policy forever',
        textNe: 'देशले स्थिर विनिमय दर, खुला पुँजी प्रवाह र पूर्ण स्वतन्त्र मौद्रिक नीति तीनै कुरा सँगै राख्न सक्दछ',
      },
      {
        key: 'D',
        text: 'Tariffs have zero impact on trade balance under a pegged currency',
        textNe: 'स्थिर विनिमय दरमा भन्सार महसुलले व्यापार सन्तुलनमा कुनै असर गर्दैन',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Memorize **Mundell–Fleming Policy Rules** (with mobile capital): **Fixed Peg** → **Fiscal strong, Monetary weak**; **Floating Rate** → **Monetary strong, Fiscal weak (crowded out by exchange appreciation)**! Nepal partially regains limited monetary room only via **capital account controls** outside India.',
    explanationNe:
      '**स्थिर विनिमय दर** मा **वित्तीय नीति बलियो** र मौद्रिक नीति कमजोर हुन्छ; **लचिलो (Floating) दर** मा ठीक उल्टो **मौद्रिक नीति बलियो** हुन्छ (**Impossible Trinity**)।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Mundell–Fleming Model / Macroeconomics of Nepal’s Currency Peg',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
  {
    id: 'PSC-PLN-1149',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Public Finance & Fiscal Federalism',
    topicId: 'PLN-FIN',
    topic: 'Musgrave’s Three Fiscal Functions & Nepal’s NNRFC Four Grant Pillars',
    subtopicId: 'PLN-FIN-42',
    subtopic: 'Fiscal Equalization, Conditional, Complementary (Matching) & Special Grants Under Art. 60',
    question:
      'Connecting **Musgrave’s theory of fiscal federalism** with **Article 60 of the Constitution of Nepal** and the **National Natural Resources and Fiscal Commission (NNRFC)**, which assignment of public-finance functions and grant types is accurate?',
    questionNe:
      'मस्ग्रेभ (**Musgrave**) को वित्तीय सङ्घीयता सिद्धान्त र नेपालको संविधानको **धारा ६० / राष्ट्रिय प्राकृतिक स्रोत तथा वित्त आयोग (NNRFC)** का **चार अनुदान** बारे कुन कथन सही छ?',
    options: [
      {
        key: 'A',
        text: 'Macroeconomic stabilization and income redistribution should be assigned solely to rural municipalities',
        textNe: 'समष्टिगत आर्थिक स्थिरीकरण र आय पुनर्वितरणको मुख्य जिम्मा गाउँपालिकालाई मात्र दिनुपर्छ',
      },
      {
        key: 'B',
        text: 'Fiscal Equalization Grants are rigidly earmarked line-by-line by federal line ministries',
        textNe: 'वित्तीय समानीकरण अनुदान कुन शीर्षकमा खर्च गर्ने भनी सङ्घीय मन्त्रालयले कडाइका साथ तोक्दछ',
      },
      {
        key: 'C',
        text: '**Macroeconomic stabilization and progressive redistribution** belong primarily to the **Federal center**, while **local allocative services** fit sub-national units (**Oates Decentralization Theorem**); in Nepal, federal transfers comprise **Fiscal Equalization (`वित्तीय समानीकरण` — unconditional formula-based bridging vertical/horizontal gaps)**, **Conditional (`सशर्त`)**, **Complementary/Matching (`समपूरक` — capital projects)**, and **Special (`विशेष`) Grants**',
        textNe: 'मस्ग्रेभअनुसार **आर्थिक स्थिरीकरण र पुनर्वितरण** मुख्यतः **सङ्घीय सरकार** को र **स्थानीय आवश्यकताअनुसार स्रोत बाँडफाँट (Allocation)** प्रदेश/स्थानीय तहको दायित्व हो; नेपालमा **वित्तीय समानीकरण** (*निःशर्त, राजस्व–खर्च खाडल पुर्ने*), **सशर्त**, **समपूरक (लागत साझेदारी)** र **विशेष अनुदान** गरी चार प्रकारका अनुदान प्रचलित छन्',
      },
      {
        key: 'D',
        text: 'NNRFC collects VAT and customs taxes directly instead of the Inland Revenue Department',
        textNe: 'आन्तरिक राजस्व विभागको सट्टा NNRFC ले प्रत्यक्ष भ्याट र भन्सार असुली गर्दछ',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Note the **4 Inter-Governmental Grants** (`Inter-governmental Fiscal Management Act 2074`): **Fiscal Equalization** (unconditional discretion of Province/Local!), **Conditional** (tied to national standards/priorities), **Complementary/Matching** (infrastructure cost-sharing), **Special** (targeted backwardness/disaster/education gaps).',
    explanationNe:
      '४ अनुदान: **वित्तीय समानीकरण** (खर्च गर्ने स्वतन्त्रता भएको निःशर्त अनुदान), **सशर्त**, **समपूरक** (साझेदारी विकास आयोजना) र **विशेष**।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Musgrave Public Finance & Intergovernmental Fiscal Management Act 2074 BS',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
  {
    id: 'PSC-PLN-1150',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Project Appraisal & Planning',
    topicId: 'PLN-PRJ',
    topic: 'Public Investment Appraisal — NPV, IRR, BCR & Social Discount Rate',
    subtopicId: 'PLN-PRJ-28',
    subtopic: 'Why Net Present Value (NPV) Outranks IRR When Selecting Mutually Exclusive Public Projects',
    question:
      'When evaluating two **mutually exclusive public infrastructure projects** (*e.g., two highway alignments*) under Nepal’s National Planning Commission guidelines, why is **Net Present Value (`NPV`)** theoretically superior to **Internal Rate of Return (`IRR`)**?',
    questionNe:
      'परस्पर निषेधी (**Mutually Exclusive**) दुई सार्वजनिक विकास आयोजनामध्ये एक छनोट गर्दा **आन्तरिक प्रतिफल दर (`IRR`)** भन्दा **खुद वर्तमान मूल्य (`NPV`)** सैद्धान्तिक रूपमा किन श्रेष्ठ मानिन्छ?',
    options: [
      {
        key: 'A',
        text: 'IRR assumes cash flows are discounted at 0% while NPV ignores time value of money completely',
        textNe: 'IRR ले शून्य छुट दर मान्छ र NPV ले मुद्राको समय मूल्यलाई पूर्णतः बेवास्ता गर्छ',
      },
      {
        key: 'B',
        text: 'A project with `BCR = 0.75` and `NPV < 0` should always be prioritized over `BCR = 1.6`',
        textNe: '`BCR = 0.75` र ऋणात्मक NPV भएको आयोजना सधैँ प्राथमिकतामा पर्दछ',
      },
      {
        key: 'C',
        text: 'Social Discount Rate increases benefits from distant future generations exponentially',
        textNe: 'सामाजिक छुट दरले भविष्यका पुस्ताको लाभलाई घातांकीय रूपमा बढाउँछ',
      },
      {
        key: 'D',
        text: '**`NPV` directly measures absolute net wealth/welfare added in today’s rupees** at the **Social Discount Rate (`r`)** (*never fooled by scale differences where a tiny project shows 40% IRR yet tiny absolute surplus*), avoids **multiple/non-existent IRRs** on unconventional cash flows, and aligns strictly with **`BCR > 1` (`NPV > 0`)** acceptance criteria',
        textNe: '**`NPV` ले सामाजिक छुट दर (`r`)** मा आयोजनाले आजको मूल्यमा दिने **वास्तविक खुद सामाजिक कल्याण/लाभ रकम** मापन गर्छ (*सानो आयोजनाको IRR ४०% देखिए पनि कुल लाभ कम हुने **परिमाणको भ्रम — Scale Problem** बाट जोगिन्छ*), अनियमित नगद प्रवाहमा आउने **बहु–IRR समस्या** बाट मुक्त हुन्छ र **`BCR > 1`** सँग पूर्ण मेल खान्छ',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Three project appraisal benchmarks: **Accept** if **`NPV > 0`**, **`BCR > 1`**, and **`IRR > Social Discount Rate (hurdle rate)`**; for ranking **mutually exclusive** projects of different sizes, **always choose highest `NPV`**!',
    explanationNe:
      'आयोजना छनोटको नियम: **`NPV > 0`**, **`BCR > 1`**, **`IRR > सामाजिक छुट दर`**; तर आकार फरक भएका दुई परस्पर निषेधी आयोजनामा तुलना गर्दा **उच्च `NPV`** नै निर्णायक हुन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Boardman et al. — Cost-Benefit Analysis / NPC Project Bank Guidelines',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
  {
    id: 'PSC-PLN-1151',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Public Administration Theory',
    topicId: 'PLN-ADM',
    topic: 'Paradigm Shift: Classic Public Administration → New Public Management (NPM) → New Public Service (NPS)',
    subtopicId: 'PLN-ADM-50',
    subtopic: 'Comparing Weberian Bureaucracy, Osborne/Gaebler Market Steering & Denhardt Citizen-Centrism',
    question:
      'In modern Public Administration theory, how do **Weberian Bureaucracy**, **New Public Management (NPM)**, and **Denhardt & Denhardt’s New Public Service (NPS)** fundamentally view the public and role of civil servants?',
    questionNe:
      'सार्वजनिक प्रशासनको विकासक्रममा **वेबरको कर्मचारीतन्त्र (Weberian)**, **नयाँ सार्वजनिक व्यवस्थापन (NPM)** र **नयाँ सार्वजनिक सेवा (NPS)** ले नागरिक र प्रशासकको भूमिकालाई कसरी फरक ढङ्गले परिभाषित गर्दछन्?',
    options: [
      {
        key: 'A',
        text: '**Weberian** emphasizes hierarchy, written rules & legal-rational authority (*citizens as **clients/subjects***); **NPM** (*Hood / Osborne & Gaebler*) imports private-sector competition, outsourcing, performance contracts & **"steering rather than rowing"** (*treating the public as **customers***); **NPS** (*Denhardt & Denhardt*) places democratic citizenship & dialogue first — **"serving rather than steering"** (*treating the public as **citizens/co-creators***)',
        textNe: '**वेबर मोडल** ले पदसोपान, लिखित नियम र कानुनी–तार्किक प्राधिकारमा जोड दिन्छ; **NPM** ले निजी क्षेत्रका प्रतिस्पर्धा, ठेक्का, नतिजामूलक करार र **"खियाउने होइन, दिशा दिने (Steering rather than rowing)"** मार्फत जनतालाई **ग्राहक (Customer)** मान्दछ; र **NPS** ले लोकतान्त्रिक मूल्यसहित **"दिशा होइन, सेवा गर्ने (Serving rather than steering)"** भन्दै जनतालाई **सार्वभौम नागरिक** का रूपमा हेर्दछ',
      },
      {
        key: 'B',
        text: 'Weber advocated abolishing written files and relying purely on hereditary feudal patronage',
        textNe: 'वेबरले लिखित अभिलेख हटाई वंशानुगत जागिरे प्रथाको वकालत गरेका थिए',
      },
      {
        key: 'C',
        text: 'New Public Management seeks to eliminate private contracting and maximize rigid lifetime rules',
        textNe: 'NPM ले निजी क्षेत्रको सहकार्य पूर्ण रोकी कठोर प्रक्रियामुखी नियम मात्र थप्न खोज्दछ',
      },
      {
        key: 'D',
        text: 'New Public Service teaches that citizens are passive buyers of corporate stock only',
        textNe: 'NPS ले नागरिक केवल सेयर बजारका निष्क्रिय खरिदकर्ता मात्र हुन् भन्दछ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Memorable PSC contrast slogans: **Old PA** = *Administer rules*; **NPM (1990s)** = *“Steer, don’t row”* (User = Customer, 3Es); **NPS (2000s, Denhardt & Denhardt)** = *“Serve, don’t steer”* (User = Citizen; values democratic accountability & public interest above narrow market efficiency alone).',
    explanationNe:
      'याद राख्ने सूत्र: **पुरानो प्रशासन** (नियम/पदसोपान) → **NPM** (*Steer, don’t row*, नागरिक = Customer) → **NPS** (*Serve, don’t steer*, नागरिक = Citizen)।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Denhardt & Denhardt (New Public Service) & Christopher Hood (NPM)',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
  {
    id: 'PSC-PLN-1152',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Administrative Decision-Making',
    topicId: 'PLN-ADM',
    topic: 'Herbert Simon — Bounded Rationality, Satisficing & Fact vs Value Premises',
    subtopicId: 'PLN-ADM-51',
    subtopic: 'Why Administrative Man Satisfices Rather Than Maximizes Like Economic Man',
    question:
      'Nobel laureate **Herbert A. Simon** revolutionized administrative science by contrasting **“Economic Man”** with **“Administrative Man”**. What core behavioral insight defines Simon’s **Bounded Rationality**?',
    questionNe:
      'नोबेल पुरस्कार विजेता **हर्बर्ट साइमन (Herbert A. Simon)** ले प्रशासनिक विज्ञानमा **“आर्थिक मानव”** को सट्टा **“प्रशासनिक मानव”** को अवधारणा दिँदै प्रतिपादन गरेको **सीमित तर्कसङ्गतता (Bounded Rationality)** को मुख्य सार के हो?',
    options: [
      {
        key: 'A',
        text: 'Civil servants possess infinite time, perfect foresight, and zero cognitive limits to compute every alternative',
        textNe: 'कर्मचारीसँग हरेक विकल्पको पूर्ण गणना गर्ने असीमित समय र ज्ञान हुन्छ',
      },
      {
        key: 'B',
        text: 'Real-world administrators face **incomplete information, cognitive limits, and time/cost constraints**; rather than **maximizing** across every conceivable option, **Administrative Man “satisfices”** — selecting the **first available alternative that meets acceptable threshold criteria** (*distinguishing verifiable **factual premises** from normative **value premises***)',
        textNe: 'वास्तविक प्रशासकहरू **अपूर्ण सूचना, समय/लागत अभाव र मानवीय संज्ञानात्मक सीमा** भित्र काम गर्ने हुँदा सबै सर्वोत्तम विकल्प खोजेर **अधिकतमीकरण (Maximize)** गर्न सक्दैनन्; बरु न्यूनतम सन्तोषजनक मापदण्ड पूरा गर्ने पहिलो उपयुक्त विकल्प छान्ने **“सन्तुष्टीकरण (Satisficing)”** अपनाउँछन्',
      },
      {
        key: 'C',
        text: 'Programmed decisions apply strictly to sudden national wars while non-programmed decisions cover routine leave forms',
        textNe: 'प्रोग्राम्ड निर्णय युद्धजस्तो आकस्मिक सङ्कटमा र नन्–प्रोग्राम्ड निर्णय दैनिक बिदा स्वीकृतिमा प्रयोग हुन्छ',
      },
      {
        key: 'D',
        text: 'Simon proved value judgments in policy can be replaced completely by pure mathematical equations',
        textNe: 'साइमनले नीति निर्माणमा मूल्यगत निर्णयहरू पूर्णतः गणितबाटै प्रतिस्थापन हुने प्रमाणित गरे',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Also remember Simon’s two decision classes: **Programmed Decisions** (*routine, repetitive, SOP/rules*) vs **Non-Programmed Decisions** (*novel, unstructured, executive judgment*). And notice **Lindblom’s Incrementalism (*Muddling Through*)** later built directly on Simon’s bounded limits!',
    explanationNe:
      '**Maximizing** (आर्थिक मानव) विरुद्ध **Satisficing** (प्रशासनिक मानव); अनि रुटिन कार्यका लागि **Programmed** र नयाँ जटिल समस्याका लागि **Non-Programmed** निर्णय गरिन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Herbert A. Simon — Administrative Behavior (Bounded Rationality)',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
  {
    id: 'PSC-PLN-1153',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Organizational Behavior & HR Management',
    topicId: 'PLN-ADM',
    topic: 'Herzberg Two-Factor Theory & Vroom’s Expectancy Theory (`M = E × I × V`)',
    subtopicId: 'PLN-ADM-52',
    subtopic: 'Why Salary/Conditions Prevent Dissatisfaction Only While Growth & Autonomy Drive Motivation',
    question:
      'In public-sector human resource motivation, how do **Frederick Herzberg’s Two-Factor Theory** and **Victor Vroom’s Expectancy Theory** explain civil servant work drive?',
    questionNe:
      'सार्वजनिक क्षेत्रको मानव संसाधन उत्प्रेरणामा **हर्जबर्ग (Herzberg) को द्वि–तत्त्व सिद्धान्त** र **भ्रुम (Vroom) को अपेक्षा सिद्धान्त** ले कर्मचारीको कार्य–उत्प्रेरणालाई कसरी व्याख्या गर्दछन्?',
    options: [
      {
        key: 'A',
        text: 'Herzberg argued money and clean toilets are intrinsic motivators while meaningful work is a hygiene factor',
        textNe: 'हर्जबर्गले तलब र सरसफाइलाई आन्तरिक उत्प्रेरक र अर्थपूर्ण कामलाई हाइजिन तत्त्व मानेका छन्',
      },
      {
        key: 'B',
        text: 'Vroom’s theory adds Expectancy + Instrumentality + Valence so zero Valence still creates high motivation',
        textNe: 'भ्रुमको सिद्धान्तमा तीन तत्त्व जोडिने हुँदा Valence शून्य हुँदा पनि उच्च उत्प्रेरणा आउँछ',
      },
      {
        key: 'C',
        text: '**Herzberg** separates **Hygiene factors** (*salary, job security, supervision, working conditions — preventing **dissatisfaction** without generating sustained enthusiasm*) from **Motivators** (*achievement, recognition, responsibility, growth — creating true **job satisfaction***); **Vroom** models motivation multiplicatively as **`Expectancy (effort→performance) × Instrumentality (performance→reward) × Valence (reward value)`**, meaning any zero factor collapses motivation to zero',
        textNe: '**हर्जबर्ग** का अनुसार **हाइजिन तत्त्व** (*तलब, सेवा सुरक्षा, कार्यवातावरण*) ले केवल **असन्तुष्टि रोक्दछन्** तर दिगो जाँगर दिँदैनन्, जबकि **उत्प्रेरक तत्त्व** (*उपलब्धि, सम्मान, जिम्मेवारी र वृत्तिविकास*) ले वास्तविक सन्तुष्टि र ऊर्जा दिन्छन्; **भ्रुम** ले उत्प्रेरणालाई **`Expectancy × Instrumentality × Valence`** को गुणनफल मानेका छन् — तीनमध्ये एक शून्य भए समग्र उत्प्रेरणा शून्य हुन्छ',
      },
      {
        key: 'D',
        text: 'Both theories conclude civil servants respond solely to fear of sudden arbitrary dismissal (Theory X)',
        textNe: 'दुवै सिद्धान्तले कर्मचारी केवल बर्खास्तीको डरले मात्र काम गर्दछन् भन्ने निष्कर्ष निकाल्छन्',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Exam insight on **Vroom (`M = E × I × V`)**: Because it is **multiplicative**, if civil servants see promotions as politically rigged (**Instrumentality `I = 0`**, i.e., high performance won’t earn reward), motivation collapses regardless of how desirable (`Valence`) the promotion is!',
    explanationNe:
      'हर्जबर्ग: **Hygiene** (असन्तुष्टि रोक्ने — तलब/सुरक्षा) बनाम **Motivator** (सन्तुष्टि बढाउने — जिम्मेवारी/पहिचान); भ्रुम: **`E × I × V`** (एउटा कडी टुटे पूरै उत्प्रेरणा शून्य)।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Robbins & Judge — Organizational Behavior (Herzberg & Vroom)',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
  {
    id: 'PSC-PLN-1154',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Public Budgeting & Financial Reform',
    topicId: 'PLN-FIN',
    topic: 'Nepal’s MTEF (Medium-Term Expenditure Framework) & Zero-Based vs Line-Item Budgeting',
    subtopicId: 'PLN-FIN-43',
    subtopic: 'Rolling 3-Year Fiscal Discipline Linking Five-Year Periodic Plans to Annual Budgets',
    question:
      'Why does Nepal utilize a **rolling 3-year Medium-Term Expenditure Framework (MTEF)** alongside annual budgets, and how does **Zero-Based Budgeting (ZBB)** differ from **Incremental Line-Item Budgeting**?',
    questionNe:
      'नेपालमा वार्षिक बजेटसँगै ३–वर्षे **मध्यमकालीन खर्च संरचना (MTEF)** किन लागू गरिएको हो, र **शून्य–आधारित बजेट (ZBB)** तथा **वृद्धिशील (Incremental) बजेट** बीचको फरक के हो?',
    options: [
      {
        key: 'A',
        text: 'MTEF freezes government taxes for three decades without legislative annual review',
        textNe: 'MTEF ले ३० वर्षसम्म संसद्को अनुमतिविना कर दर स्थिर राख्दछ',
      },
      {
        key: 'B',
        text: 'Incremental budgeting requires re-justifying every single agency program from NPR 0 every fiscal year',
        textNe: 'वृद्धिशील बजेटमा हरेक वर्ष प्रत्येक कार्यक्रम शून्य रुपैयाँबाट पुनः औचित्य पुष्टि गर्नुपर्छ',
      },
      {
        key: 'C',
        text: 'ZBB forbids allocating any funds to ongoing multi-year infrastructure projects',
        textNe: 'ZBB ले बहुवर्षीय पूर्वाधार आयोजनामा बजेट विनियोजन गर्न निषेध गर्दछ',
      },
      {
        key: 'D',
        text: '**MTEF** bridges multi-year **Periodic Plans** and **annual budgets** by projecting **3-year rolling resource envelopes**, prioritizing P1/P2 projects, and preventing unbudgeted multi-year liabilities; whereas **Incremental budgeting** simply adds a percentage onto last year’s baseline, **ZBB** requires every expenditure decision package to be **justified afresh from zero base** based on cost–benefit priority',
        textNe: '**MTEF** ले ५–वर्षे आवधिक योजना र वार्षिक बजेटबीच पुल बनी **३ वर्षको रोलिङ स्रोत प्रक्षेपण** र P1/P2 आयोजना प्राथमिकीकरणमार्फत बहुवर्षीय वित्तीय अनुशासन कायम गर्छ; परम्परागत **वृद्धिशील बजेट** मा गत वर्षको खर्चमा केही प्रतिशत थपिन्छ भने **ZBB** मा हरेक कार्यक्रम **शून्य आधारबाट पुनः लागत–लाभ औचित्य पुष्टि** गरी विनियोजन गरिन्छ',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'In Nepal, the **3-year MTEF** became mandatory across **all three government tiers** under the **Inter-Governmental Fiscal Management Act, 2074 BS** and Financial Procedure & Fiscal Accountability Act, 2076 BS! **Peter Pyhrr** pioneered **ZBB** (at Texas Instruments / US Govt).',
    explanationNe:
      'नेपालमा आर्थिक कार्यविधि ऐन २०७६ र अन्तरसरकारी वित्त ऐन २०७४ ले **तीनै तहमा ३–वर्षे MTEF** अनिवार्य गरेको छ; **ZBB** का प्रवर्तक **Peter Pyhrr** हुन्।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Financial Procedure and Fiscal Accountability Act 2076 / NPC MTEF Manual',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
  {
    id: 'PSC-PLN-1155',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Public Policy Analysis',
    topicId: 'PLN-ADM',
    topic: 'Regulatory Impact Assessment (RIA) & Policy Evaluation Lifecycle',
    subtopicId: 'PLN-ADM-53',
    subtopic: 'Ex-Ante Evidence Screening of Compliance Costs, Alternatives & Unintended Consequences',
    question:
      'Before promulgating a major economic directive or statutory bill, why do OECD and modern governance reforms require **Regulatory Impact Assessment (RIA)**?',
    questionNe:
      'नयाँ आर्थिक नियमावली वा ऐन जारी गर्नुअघि आधुनिक सुशासनमा **नियामक प्रभाव मूल्याङ्कन (Regulatory Impact Assessment - RIA)** किन आवश्यक मानिन्छ?',
    options: [
      {
        key: 'A',
        text: 'As an **ex-ante evidence-based tool** to quantify compliance burdens, compare non-regulatory alternatives (*including the "do nothing" baseline*), evaluate distributional impacts on SMEs/citizens, and prevent costly unintended distortions *before* enactment',
        textNe: 'कानुन बन्नुअघि नै (**Ex-ante**) सम्भावित **पालना लागत (Compliance Cost)**, नियामकीय तथा गैर–नियामकीय विकल्प (*“केही नगर्ने” आधाररेखासहित*), साना उद्यमी/नागरिकमा पर्ने असर र अनपेक्षित नकारात्मक परिणामको तथ्यपरक मूल्याङ्कन गरी गुणस्तरीय कानुन बनाउन',
      },
      {
        key: 'B',
        text: 'As a ceremonial post-retirement audit conducted 25 years after a law is repealed',
        textNe: 'ऐन खारेज भएको २५ वर्षपछि गरिने औपचारिक अभिलेख सफाइ मात्र हो',
      },
      {
        key: 'C',
        text: 'To replace parliamentary debate completely with automated software decrees',
        textNe: 'संसदीय बहस पूर्णतः हटाई सफ्टवेयरबाट सोझै कानुन लागू गर्न',
      },
      {
        key: 'D',
        text: 'To ensure every new government regulation triples paperwork for rural citizens',
        textNe: 'नयाँ कानुनले ग्रामीण नागरिकको कागजी प्रक्रिया तीन गुणा बढाओस् भनी सुनिश्चित गर्न',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Remember **Policy Evaluation stages**: **Ex-ante** (*before enactment — e.g., **RIA**, EIA, feasibility*), **Formative / Process** (*during implementation — M&E*), and **Ex-post / Summative** (*after implementation — impact evaluation*).',
    explanationNe:
      'नीति मूल्याङ्कनका चरण: लागू हुनुअघि (**Ex-ante: RIA/EIA**), कार्यान्वयनकै क्रममा (**Process M&E**) र समाप्त/लागू भएपछि (**Ex-post Impact Evaluation**)।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'OECD Regulatory Policy Outlook / Policy Cycle Analytical Framework',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
  {
    id: 'PSC-PLN-1156',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'Quantitative Aptitude — Pipes & Cisterns',
    topicId: 'PLN-IQ',
    topic: 'Combined Inlet & Outlet Rates With Mid-Process Valve Closure',
    subtopicId: 'PLN-IQ-135',
    subtopic: 'Computing Remaining Fill Time After 4 Hours of Simultaneous Inflow & Drainage',
    question:
      'Inlet pipe **A** can fill a municipal water tank in **12 hours**, inlet pipe **B** can fill it in **15 hours**, while drain valve **C** can empty the full tank in **20 hours**. All three are opened together for **4 hours**, after which drain valve **C is closed**. How many **additional hours** will pipes A and B take together to fill the remaining empty portion of the tank?',
    questionNe:
      'इनलेट पाइप **A** ले एउटा ट्याङ्की **१२ घण्टामा** र पाइप **B** ले **१५ घण्टामा** भर्दछन् भने निकास पाइप **C** ले भरिएको ट्याङ्की **२० घण्टामा** खाली गर्दछ। तीनवटै पाइप एकसाथ **४ घण्टा** खोलिएपछि निकास पाइप **C बन्द गरियो**। अब ट्याङ्कीको बाँकी भाग भर्न पाइप **A र B लाई थप कति घण्टा** लाग्दछ?',
    options: [
      { key: 'A', text: '3 hours', textNe: '३ घण्टा' },
      { key: 'B', text: '**4 hours**', textNe: '**४ घण्टा**' },
      { key: 'C', text: '5 hours', textNe: '५ घण्टा' },
      { key: 'D', text: '6 hours', textNe: '६ घण्टा' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Take `LCM(12, 15, 20) = 60` total units: A = `+5` units/hr, B = `+4` units/hr, C = `-3` units/hr. Together for `4 hrs`: `4 × (5 + 4 - 3) = 4 × 6 = 24` units filled. Remaining = `60 - 24 = 36` units. With C closed, `A + B = 5 + 4 = 9` units/hr → remaining time = `36 / 9 = 4 hours`.',
    explanationNe:
      'कुल क्षमता `LCM(12,15,20) = 60` एकाइ मान्दा A = `+5`, B = `+4`, C = `-3` प्रतिघण्टा। ४ घण्टामा `4 × (5+4-3) = 24` एकाइ भरिन्छ। बाँकी `60 - 24 = 36` एकाइ A र B (`5+4 = 9/hr`) ले `36 ÷ 9 = 4 घण्टा` मा भर्दछन्।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC General Mental Ability — Work, Pipes & Cisterns',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
  {
    id: 'PSC-PLN-1157',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'Quantitative Aptitude — Interest & Finance',
    topicId: 'PLN-IQ',
    topic: '2-Year Compound Interest vs Simple Interest Difference Formula',
    subtopicId: 'PLN-IQ-136',
    subtopic: 'Determining Principal From CI − SI = P(r/100)²',
    question:
      'The difference between **Compound Interest (compounded annually)** and **Simple Interest** on a certain principal sum for **2 years at 10% per annum** is **NPR 450**. What is the **principal sum**?',
    questionNe:
      'कुनै साँवा रकमको **वार्षिक १०% ब्याजदरमा २ वर्षको चक्रीय ब्याज र साधारण ब्याजबीचको अन्तर रु. ४५०** छ भने उक्त **साँवा रकम** कति होला?',
    options: [
      { key: 'A', text: 'NPR 35,000', textNe: 'रु. ३५,०००' },
      { key: 'B', text: 'NPR 40,000', textNe: 'रु. ४०,०००' },
      { key: 'C', text: '**NPR 45,000**', textNe: '**रु. ४५,०००**' },
      { key: 'D', text: 'NPR 50,000', textNe: 'रु. ५०,०००' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'For **2 years**, `CI − SI = P × (r / 100)²`. Substituting: `450 = P × (10 / 100)² = P × 0.01` → `P = 450 / 0.01 = NPR 45,000`. Verify: SI = `9,000`, CI = `4,500 + 4,950 = 9,450`, difference = `450`.',
    explanationNe:
      '२ वर्षका लागि छोटो सूत्र: `CI − SI = P × (r/100)²` → `450 = P × (0.1)² = 0.01P` → `P = रु. ४५,०००`।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC Quantitative Aptitude — Simple & Compound Interest',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
  {
    id: 'PSC-PLN-1158',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'Logical & Mathematical Reasoning — Clocks',
    topicId: 'PLN-IQ',
    topic: 'Clock Hand Angle Calculation (`|30H − 5.5M|`)',
    subtopicId: 'PLN-IQ-137',
    subtopic: 'Computing Exact Angle Between Hour and Minute Hands at 4:20',
    question:
      'What is the **smaller angle** (in degrees) between the **hour hand** and the **minute hand** of an accurate analog clock at **4:20**?',
    questionNe:
      'घडीमा ठिक **४ बजेर २० मिनेट (`4:20`)** जाँदा घण्टा सूई र मिनेट सूईबीच बन्ने **सानो कोण** कति डिग्रीको हुन्छ?',
    options: [
      { key: 'A', text: '0°', textNe: '०°' },
      { key: 'B', text: '5°', textNe: '५°' },
      { key: 'C', text: '15°', textNe: '१५°' },
      { key: 'D', text: '**10°**', textNe: '**१०°**' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Use `θ = |30H − 5.5M|`: at `H = 4, M = 20`, `θ = |30(4) − 5.5(20)| = |120 − 110| = 10°`. Intuitively, at 4:20 the minute hand points squarely at `4` (`120°`), while the hour hand has crept `20 × 0.5° = 10°` past `4` (`130°`).',
    explanationNe:
      'सूत्र `|30H − 5.5M|` = `|30×4 − 5.5×20| = |120 − 110| = १०°` (मिनेट सूई १२०° मा र घण्टा सूई १३०° मा हुन्छ)।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC Mental Ability — Clock & Angle Problems',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
  {
    id: 'PSC-PLN-1159',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'Logical Reasoning — Calendars',
    topicId: 'PLN-IQ',
    topic: 'Odd-Day Calculation Across Leap & Non-Leap Years',
    subtopicId: 'PLN-IQ-138',
    subtopic: 'Advancing From Leap Year January 1, 2024 (Monday) to January 1, 2026',
    question:
      'Given that **January 1, 2024** (*a leap year*) fell on a **Monday**, what day of the week is **January 1, 2026**?',
    questionNe:
      'यदि अधिक वर्ष (Leap Year) **२०२४ को जनवरी १ सोमबार** परेको थियो भने **२०२६ को जनवरी १** हप्ताको कुन बार पर्दछ?',
    options: [
      { key: 'A', text: '**Thursday**', textNe: '**बिहीबार**' },
      { key: 'B', text: 'Wednesday', textNe: 'बुधबार' },
      { key: 'C', text: 'Friday', textNe: 'शुक्रबार' },
      { key: 'D', text: 'Tuesday', textNe: 'मङ्गलबार' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Year **2024** includes **Feb 29, 2024** (`366` days = `52 weeks + 2 odd days`), moving Jan 1, 2025 to `Monday + 2 = Wednesday`. Year **2025** is ordinary (`365` days = `1 odd day`), moving Jan 1, 2026 to `Wednesday + 1 = Thursday`.',
    explanationNe:
      '२०२४ अधिक वर्ष (फेब्रुअरी २९ समेत) भएकाले `२` अतिरिक्त दिन र २०२५ साधारण वर्ष भएकाले `१` अतिरिक्त दिन थपिँदा कुल `३` दिन सरेर: सोमबार + ३ = **बिहीबार**।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC Mental Ability — Calendar Odd-Days Reasoning',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
  {
    id: 'PSC-PLN-1160',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'Combinatorics & Probability',
    topicId: 'PLN-IQ',
    topic: 'Restricted Committee Selection (`At Least 3 Economists`)',
    subtopicId: 'PLN-IQ-139',
    subtopic: 'Summing Disjoint Combination Cases C(6,k) × C(4,5−k)',
    question:
      'From a pool of **6 economists** and **4 engineers**, a **5-member planning task force** must be formed containing **at least 3 economists**. In how many distinct ways can this committee be chosen?',
    questionNe:
      '**६ जना अर्थशास्त्री** र **४ जना इन्जिनियर** मध्येबाट **कम्तीमा ३ जना अर्थशास्त्री** अनिवार्य रहने गरी **५ सदस्यीय योजना कार्यदल** कति फरक तरिकाले गठन गर्न सकिन्छ?',
    options: [
      { key: 'A', text: '120 ways', textNe: '१२० तरिका' },
      { key: 'B', text: '**186 ways**', textNe: '**१८६ तरिका**' },
      { key: 'C', text: '210 ways', textNe: '२१० तरिका' },
      { key: 'D', text: '252 ways', textNe: '२५२ तरिका' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Sum the three valid splits: (1) `3 Econ + 2 Eng` = `C(6,3)×C(4,2) = 20 × 6 = 120`; (2) `4 Econ + 1 Eng` = `C(6,4)×C(4,1) = 15 × 4 = 60`; (3) `5 Econ + 0 Eng` = `C(6,5)×C(4,0) = 6 × 1 = 6`. Total = `120 + 60 + 6 = 186 ways`.',
    explanationNe:
      'तीन सम्भावना: `(३ अर्थ+२ इन्जि) = २०×६ = १२०` + `(४ अर्थ+१ इन्जि) = १५×४ = ६०` + `(५ अर्थ+० इन्जि) = ६×१ = ६` → जम्मा `१८६ तरिका`।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC Quantitative Aptitude — Permutations & Combinations',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
  {
    id: 'PSC-PLN-1161',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'Verbal & Symbolic Reasoning',
    topicId: 'PLN-IQ',
    topic: 'Alternating Positional Alphabet Shift Coding–Decoding (`+1, +2`)',
    subtopicId: 'PLN-IQ-140',
    subtopic: 'Decoding BUDGET → CWEIFV to Transform POLICY',
    question:
      'In a secret administrative cipher, **`BUDGET`** is coded as **`CWEIFV`**. Following the exact same pattern (*with cyclic wrap-around `Z→A`*), how will **`POLICY`** be coded?',
    questionNe:
      'कुनै गोप्य कोड भाषामा **`BUDGET`** लाई **`CWEIFV`** लेखिन्छ भने सोही नियमअनुसार (*`Z` पछि `A` दोहोरिने गरी*) **`POLICY`** लाई के लेखिन्छ?',
    options: [
      { key: 'A', text: 'QPMJDZ', textNe: 'QPMJDZ' },
      { key: 'B', text: 'QPMLDB', textNe: 'QPMLDB' },
      { key: 'C', text: '**QQMKDA**', textNe: '**QQMKDA**' },
      { key: 'D', text: 'PQMKDA', textNe: 'PQMKDA' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Pattern alternates **`+1, +2, +1, +2, +1, +2`**: `B(+1)=C`, `U(+2)=W`, `D(+1)=E`, `G(+2)=I`, `E(+1)=F`, `T(+2)=V`. Applying to `POLICY`: `P(+1)=Q`, `O(+2)=Q`, `L(+1)=M`, `I(+2)=K`, `C(+1)=D`, `Y(+2)=A` → **`QQMKDA`**.',
    explanationNe:
      'नियम एकातर **`+1, +2, +1, +2, +1, +2`** छ: `P+1=Q`, `O+2=Q`, `L+1=M`, `I+2=K`, `C+1=D`, `Y+2=A` → **`QQMKDA`**।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC Analytical Reasoning — Letter Coding & Cipher Patterns',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
  {
    id: 'PSC-PLN-1162',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'Spatial Reasoning — Direction Sense',
    topicId: 'PLN-IQ',
    topic: '2D Displacement & Pythagorean Distance Calculation',
    subtopicId: 'PLN-IQ-141',
    subtopic: 'Tracing Net North–East Displacement After 3 Orthogonal Turns',
    question:
      'A field surveyor starts at camp **O**, walks **9 km due North**, turns right and walks **8 km due East**, and then turns right again and walks **3 km due South** to reach site **P**. What is the **straight-line distance and direction** of site **P** from camp **O**?',
    questionNe:
      'एक सर्भेक्षक शिविर **O** बाट **९ किमी उत्तर** हिँडी, दायाँ मोडेर **८ किमी पूर्व** र पुनः दायाँ मोडेर **३ किमी दक्षिण** हिँडी बिन्दु **P** मा पुग्दछन्। शिविर **O** बाट बिन्दु **P** कति **सिधा दूरी र कुन दिशामा** छ?',
    options: [
      { key: 'A', text: '12 km, South-East', textNe: '१२ किमी, दक्षिण–पूर्व' },
      { key: 'B', text: '14 km, North-West', textNe: '१४ किमी, उत्तर–पश्चिम' },
      { key: 'C', text: '20 km, East', textNe: '२० किमी, पूर्व' },
      { key: 'D', text: '**10 km, North-East**', textNe: '**१० किमी, उत्तर–पूर्व**' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Net North displacement = `9 − 3 = 6 km` North; net East displacement = `8 km` East. Straight-line distance = `√(8² + 6²) = √(64 + 36) = √100 = 10 km`, in the **North-East** direction.',
    explanationNe:
      'खुद उत्तरी विस्थापन = `9 − 3 = 6 किमी` र पूर्वी विस्थापन = `8 किमी`। सिधा दूरी = `√(8² + 6²) = √100 = १० किमी`, दिशा **उत्तर–पूर्व**।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC Spatial Ability — Direction Sense & Pythagoras',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
  {
    id: 'PSC-PLN-1163',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'Set Theory & Venn Diagrams',
    topicId: 'PLN-IQ',
    topic: 'Two-Set Inclusion–Exclusion Principle With Outside Complement',
    subtopicId: 'PLN-IQ-142',
    subtopic: 'Computing Intersection n(A ∩ B) From Union With 10 Non-Users',
    question:
      'In a ministry training cohort of **120 officers**, **75** are proficient in Nepali Unicode typing, **65** are proficient in Excel Pivot Tables, and **10** know neither skill. How many officers are proficient in **both** skills?',
    questionNe:
      'तालिममा सहभागी **१२० जना अधिकृत** मध्ये **७५ जना** नेपाली युनिकोड टाइपिङमा, **६५ जना** Excel Pivot Table मा दक्ष छन् र **१० जना** दुवै सीपमा दक्ष छैनन्। **दुवै सीपमा दक्ष अधिकृत** कति जना छन्?',
    options: [
      { key: 'A', text: '**30 officers**', textNe: '**३० जना**' },
      { key: 'B', text: '20 officers', textNe: '२० जना' },
      { key: 'C', text: '40 officers', textNe: '४० जना' },
      { key: 'D', text: '15 officers', textNe: '१५ जना' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Officers with at least one skill = `120 − 10 = 110`. By inclusion–exclusion: `n(A ∩ B) = n(A) + n(B) − n(A ∪ B) = 75 + 65 − 110 = 140 − 110 = 30`.',
    explanationNe:
      'कम्तीमा एक सीप भएका = `120 − 10 = 110`। दुवै सीप भएका = `75 + 65 − 110 = ३० जना`।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC Analytical Ability — Venn Diagram & Set Theory',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
  {
    id: 'PSC-PLN-1164',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'Numerical Puzzle — Matrix',
    topicId: 'PLN-IQ',
    topic: 'Row-Wise Quadratic Matrix Relationship (`a² + 2b = c`)',
    subtopicId: 'PLN-IQ-143',
    subtopic: 'Inferring the Missing Third Column Entry From [4,7,30] and [6,5,46]',
    question:
      'Find the missing number replacing `?` in the 3×3 matrix following the consistent row-wise arithmetic rule:\nRow 1: `4 | 7 | 30`\nRow 2: `6 | 5 | 46`\nRow 3: `5 | 9 | ?`',
    questionNe:
      'पङ्क्तिगत (Row-wise) एउटै गणितीय नियमअनुसार तलको तालिकामा `?` चिह्नको स्थानमा आउने सही सङ्ख्या पत्ता लगाउनुहोस्:\nपङ्क्ति १: `4 | 7 | 30`\nपङ्क्ति २: `6 | 5 | 46`\nपङ्क्ति ३: `5 | 9 | ?`',
    options: [
      { key: 'A', text: '38', textNe: '३८' },
      { key: 'B', text: '**43**', textNe: '**४३**' },
      { key: 'C', text: '52', textNe: '५२' },
      { key: 'D', text: '61', textNe: '६१' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Rule across each row `(a, b, c)` is **`c = a² + 2b`**: Row 1: `4² + 2(7) = 16 + 14 = 30`; Row 2: `6² + 2(5) = 36 + 10 = 46`; Row 3: `5² + 2(9) = 25 + 18 = 43`.',
    explanationNe:
      'नियम: **`पहिलो² + २ × दोस्रो = तेस्रो`** → `5² + 2×9 = 25 + 18 = ४३`।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC Numerical Reasoning — Missing Number Matrices',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
  {
    id: 'PSC-PLN-1165',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'Quantitative Aptitude — Time, Speed & Distance',
    topicId: 'PLN-IQ',
    topic: 'Harmonic Mean Average Speed Over Equal Outbound & Return Distances',
    subtopicId: 'PLN-IQ-144',
    subtopic: 'Why Average Speed for 40 km/h Out & 60 km/h Back Equals 48 km/h Instead of 50 km/h',
    question:
      'An inspection vehicle drives from Kathmandu to District Office X at a steady speed of **40 km/h**, and returns along the identical route at **60 km/h**. What is its **average speed** for the entire round trip?',
    questionNe:
      'एउटा अनुगमन गाडी काठमाडौँबाट जिल्ला कार्यालय X सम्म **४० किमी/घण्टा** गतिमा गई उही बाटो भएर **६० किमी/घण्टा** गतिमा फर्कियो। सम्पूर्ण आतेजाते यात्राको **औसत गति** कति होला?',
    options: [
      { key: 'A', text: '50 km/h', textNe: '५० किमी/घण्टा' },
      { key: 'B', text: '45 km/h', textNe: '४५ किमी/घण्टा' },
      { key: 'C', text: '**48 km/h**', textNe: '**४८ किमी/घण्टा**' },
      { key: 'D', text: '52 km/h', textNe: '५२ किमी/घण्टा' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Because the distance each way is equal (`d`), **more time** is spent driving slowly at `40 km/h` than fast at `60 km/h`, so the simple arithmetic mean (`50`) is wrong! Use the **Harmonic Mean**: `2uv / (u + v) = (2 × 40 × 60) / (40 + 60) = 4,800 / 100 = 48 km/h`.',
    explanationNe:
      'बराबर दूरीमा औसत गति निकाल्दा हार्मोनिक मध्यक सूत्र: `2uv / (u+v) = (2×40×60) / 100 = ४८ किमी/घण्टा` (सजिलो अङ्कगणितीय औसत ५० गलत उत्तर हुन्छ)।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC Quantitative Aptitude — Average Speed & Harmonic Mean',
    sourcePath: '/materials/planning-management-iq.pdf',
  },
];
