import type { QuizQuestion } from '../../types/assessment';

export const EXTRA_BATCH19_LAWS_QUESTIONS: QuizQuestion[] = [
  {
    id: 'PSC-LAW-551',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-CIT',
    topic: 'Citizenship & Identity Legislation',
    subtopicId: 'LAW-CIT-01',
    subtopic: 'Nepal Citizenship Act, 2063 (2080 Amendment) — Descent & NRN Rights Scope',
    question:
      'Under the **Nepal Citizenship Act, 2063 BS** (as amended in **2080 BS** to align with Articles 11 and 14 of the Constitution), which principle governs citizenship by descent through either parent and non-resident Nepali (NRN) citizenship?',
    questionNe:
      '**नेपाल नागरिकता ऐन, २०६३** (२०८० को संशोधनसहित) बमोजिम वंशजको नागरिकता र गैरआवासीय नेपाली (NRN) नागरिकतासम्बन्धी सही कानुनी व्यवस्था कुन हो?',
    options: [
      {
        key: 'A',
        text: 'Citizenship by descent passes exclusively through the father; NRN citizens hold full voting and federal MP candidacy rights',
        textNe: 'वंशजको नागरिकता पिताबाट मात्र प्राप्त हुन्छ र NRN नागरिकले सङ्घीय संसद् निर्वाचनमा उम्मेदवार हुन पाउँछन्',
      },
      {
        key: 'B',
        text: 'A person whose father OR mother is a citizen of Nepal at the time of birth qualifies for Nepali citizenship by descent, while NRN citizenship confers economic, social, and cultural rights WITHOUT political/voting rights',
        textNe: 'जन्म हुँदाका बखत बाबु वा आमामध्ये कोही एक नेपाली नागरिक भएमा वंशजको नागरिकता प्राप्त हुन्छ, र गैरआवासीय नेपाली नागरिकताले राजनीतिक अधिकारबाहेक आर्थिक, सामाजिक र सांस्कृतिक अधिकार प्रदान गर्दछ',
      },
      {
        key: 'C',
        text: 'NRN citizenship requires renouncing all ancestral family ties in Nepal',
        textNe: 'NRN नागरिकता लिन नेपालको सबै पैतृक सम्बन्ध त्याग्नुपर्ने',
      },
      {
        key: 'D',
        text: 'Naturalized citizenship grants automatic eligibility for President and Chief Justice immediately',
        textNe: 'अङ्गीकृत नागरिकता प्राप्त हुनासाथ तुरुन्त राष्ट्रपति वा प्रधानन्यायाधीश बन्न पाइने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'The 2080 BS amendment operationalized Constitutional Articles 11 and 14: descent passes through either father or mother (plus statelessness protection for a child born in Nepal to a Nepali mother whose father is unidentified), and NRN citizenship (for former Nepali nationals or descendants holding foreign citizenship outside SAARC) confers economic, social, and cultural rights without political rights.',
    explanationNe:
      'नागरिकता ऐन (२०८० संशोधन) ले बाबु वा आमामध्ये एक नेपाली नागरिक भए सन्तानले वंशजको नागरिकता पाउने (तथा बाबुको पहिचान नखुलेकी नेपाली आमाबाट नेपालमा जन्मेको सन्तानलाई वंशजको नागरिकता दिने) र सार्क बाहेकका विदेशी नागरिकता लिएका गैरआवासीय नेपालीलाई राजनीतिक बाहेकका आर्थिक, सामाजिक र सांस्कृतिक अधिकारसहित NRN नागरिकता दिने व्यवस्था लागू गरेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Nepal Citizenship Act, 2063 (First Amendment, 2080 BS)',
    sourcePath: '/materials/nepal-citizenship-act-2063.pdf',
  },
  {
    id: 'PSC-LAW-552',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-PAS',
    topic: 'Travel Document Administration — Passport Act, 2076 BS',
    subtopicId: 'LAW-PAS-01',
    subtopic: 'Issuing Authority (Department of Passports) & Categories of Nepalese Passports',
    question:
      'Under the **Passport Act, 2076 BS (राहदानी ऐन, २०७६)**, which ministry/department serves as the statutory central issuing authority, and which four main passport categories does Section 3 classify?',
    questionNe:
      '**राहदानी ऐन, २०७६** बमोजिम राहदानी जारी गर्ने प्रमुख निकाय कुन हो र ऐनको दफा ३ ले राहदानीलाई मुख्यतः कुन वर्गहरूमा वर्गीकरण गरेको छ?',
    options: [
      {
        key: 'A',
        text: 'Ministry of Finance; Commercial, Industrial, Student, and Transit Passports',
        textNe: 'अर्थ मन्त्रालय; वाणिज्य, औद्योगिक, विद्यार्थी र पारवहन राहदानी',
      },
      {
        key: 'B',
        text: 'Department of Passports under the Ministry of Foreign Affairs; Diplomatic (कूटनीतिक), Official/Special (विशेष), Service (सर्भिस), and Ordinary (साधारण) Passports (alongside Travel Documents)',
        textNe: 'परराष्ट्र मन्त्रालय अन्तर्गतको राहदानी विभाग; कूटनीतिक (रातो), विशेष (नीलो), सर्भिस र साधारण राहदानी (तथा यात्रा अनुमतिपत्र)',
      },
      {
        key: 'C',
        text: 'Supreme Court Registry; Judicial and Municipal Passports only',
        textNe: 'सर्वोच्च अदालत रजिष्ट्रार; न्यायिक र स्थानीय राहदानी मात्र',
      },
      {
        key: 'D',
        text: 'Each Rural Municipality issues its own diplomatic passport independently',
        textNe: 'प्रत्येक गाउँपालिकाले स्वतन्त्र रूपमा कूटनीतिक राहदानी जारी गर्ने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'The Passport Act, 2076 authorizes the Department of Passports (Ministry of Foreign Affairs — plus Nepali missions abroad and District Administration Offices for ordinary intakes) to issue Diplomatic, Special/Official, Service, and Ordinary passports (e-Passports with biometric chips), alongside Travel Documents.',
    explanationNe:
      'राहदानी ऐन, २०७६ अनुसार परराष्ट्र मन्त्रालय मातहतको राहदानी विभागले कूटनीतिक (Diplomatic), विशेष (Special), सर्भिस (Service) र साधारण (Ordinary) राहदानी तथा यात्रा अनुमतिपत्र जारी गर्दछ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Passport Act, 2076 BS',
    sourcePath: '/materials/passport-act-2076.pdf',
  },
  {
    id: 'PSC-LAW-553',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-IMM',
    topic: 'Border & Foreign National Regulation — Immigration Act, 2049',
    subtopicId: 'LAW-IMM-01',
    subtopic: 'Department of Immigration Mandate, Entry/Exit & Visa Overstay Enforcement',
    question:
      'Under the **Immigration Act, 2049 BS (अध्यागमन ऐन, २०४९)**, which ministry supervises the Department of Immigration, and what core statutory control applies to foreign nationals entering, staying in, or departing Nepal?',
    questionNe:
      '**अध्यागमन ऐन, २०४९** अन्तर्गत अध्यागमन विभाग कुन मन्त्रालय मातहत रहन्छ र नेपाल प्रवेश गर्ने, बसोबास गर्ने वा प्रस्थान गर्ने विदेशी नागरिकमाथि कुन मूल कानुनी नियमन लागू हुन्छ?',
    options: [
      {
        key: 'A',
        text: 'Ministry of Culture, Tourism and Civil Aviation; free indefinite stay without passport',
        textNe: 'संस्कृति, पर्यटन तथा नागरिक उड्डयन मन्त्रालय; राहदानी बिना अनिश्चितकालीन बसाइ',
      },
      {
        key: 'B',
        text: 'Ministry of Home Affairs; foreigners must enter/depart only through notified immigration points with valid passport and visa, cannot engage in unauthorized employment outside visa category, and face fines/deportation for overstay',
        textNe: 'गृह मन्त्रालय; विदेशीले वैध राहदानी र भिसासहित तोकिएको प्रवेश/प्रस्थान बिन्दुबाट मात्र आवागमन गर्नुपर्ने, भिसाको उद्देश्य विपरीत कार्य गर्न नपाउने तथा म्याद नाघेमा जरिवाना र निष्कासन हुन सक्ने',
      },
      {
        key: 'C',
        text: 'Ministry of Defence; all tourist visas are issued exclusively by Nepal Rastra Bank',
        textNe: 'रक्षा मन्त्रालय; सबै पर्यटक भिसा नेपाल राष्ट्र बैंकले जारी गर्ने',
      },
      {
        key: 'D',
        text: 'Ministry of Industry; diplomatic immunity applies automatically to every tourist',
        textNe: 'उद्योग मन्त्रालय; प्रत्येक पर्यटकलाई स्वतः कूटनीतिक उन्मुक्ति प्राप्त हुने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Operating under the Ministry of Home Affairs, the Department of Immigration enforces the Immigration Act, 2049 and Rules, 2051 — restricting entry/departure to designated border/airport checkpoints, categorizing visas (diplomatic, official, tourist, study, non-tourist, business, residential), and punishing visa overstay/forged documents.',
    explanationNe:
      'अध्यागमन ऐन, २०४९ अनुसार गृह मन्त्रालय अन्तर्गतको अध्यागमन विभागले तोकिएको नाकाबाट मात्र प्रवेश–प्रस्थान, भिसा श्रेणीअनुसारको गतिविधि नियमन तथा अवैधानिक बसाइ र कसुरमा जरिवाना/निष्कासनको व्यवस्था गर्दछ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Immigration Act, 2049 BS',
    sourcePath: '/materials/immigration-act-2049.pdf',
  },
  {
    id: 'PSC-LAW-554',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-LND',
    topic: 'Agrarian Reform & Tenancy Rights — Lands Act, 2021 BS',
    subtopicId: 'LAW-LND-01',
    subtopic: 'Landholding Ceilings (हदबन्दी) & 50–50 Mohi Tenancy Division Principle',
    question:
      'What landmark agrarian reform mechanisms were institutionalized by Nepal’s **Lands Act, 2021 BS (भूमि सम्बन्धी ऐन, २०२१)** to curb feudal concentration and safeguard tillers?',
    questionNe:
      'सामन्ती भू–स्वामित्व अन्त्य गरी जोताहा किसानको हक सुरक्षित गर्न **भूमि सम्बन्धी ऐन, २०२१** ले कुन ऐतिहासिक व्यवस्थाहरू लागू गरेको हो?',
    options: [
      {
        key: 'A',
        text: 'Imposition of statutory landholding ceilings (हदबन्दी) per family/individual across Terai, Valley, and Hills, and protection of registered tenants (मोही) entitled to 50% division of tenanted land',
        textNe: 'तराई, काठमाडौँ उपत्यका र पहाडी क्षेत्रमा जग्गाको अधिकतम हदबन्दी तोक्नुका साथै दर्तावाला मोही किसानको हक सुरक्षित गरी आधा (५०–५०) जग्गा बाँडफाँटको व्यवस्था',
      },
      {
        key: 'B',
        text: 'Abolition of all private land registration across urban municipalities',
        textNe: 'सहरी नगरपालिकाभित्रको सबै निजी जग्गा दर्ता खारेजी',
      },
      {
        key: 'C',
        text: 'Mandatory transfer of 100% of farmland to foreign agro-corporations',
        textNe: 'शतप्रतिशत खेतीयोग्य जमिन विदेशी कम्पनीलाई हस्तान्तरण',
      },
      {
        key: 'D',
        text: 'Removal of ceiling limits exclusively for private speculative real estate holdings',
        textNe: 'निजी जग्गा दलालहरूका लागि मात्र हदबन्दी पूर्ण खारेज गर्ने',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'The Lands Act, 2021 BS introduced statutory land ceilings (refined by the Fifth Amendment to 10 bighas + 1 bigha homestead in Terai/Inner Terai, 25 ropanis + 5 ropanis in Kathmandu Valley, 70 ropanis + 5 ropanis in Hills), abolished Jamindari intermediaries, capped rent, and granted registered *Mohi* tenants equal 50% ownership share upon land division.',
    explanationNe:
      'भूमि सम्बन्धी ऐन, २०२१ ले जमिन्दारी प्रथा उन्मूलन गरी क्षेत्रअनुसार जग्गाको हदबन्दी (पाँचौँ संशोधनपछि तराईमा १०+१ बिघा, काठमाडौँ उपत्यकामा २५+५ रोपनी, पहाडमा ७०+५ रोपनी) र मोही–जग्गाधनीबीच ५०–५० प्रतिशत जग्गा बाँडफाँटको हक स्थापित गरेको हो।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Lands Act, 2021 BS (with Amendments)',
    sourcePath: '/materials/lands-act-2021.pdf',
  },
  {
    id: 'PSC-LAW-555',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Financial Regulation target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-FIN',
    topic: 'Financial Crime Statute — Banking Offence and Punishment Act, 2064',
    subtopicId: 'LAW-FIN-05',
    subtopic: 'Dishonored Cheques, Fictitious Loans & High Court Commercial Bench Jurisdiction',
    question:
      'Under the **Banking Offence and Punishment Act, 2064 BS (बैंकिङ्ग कसुर तथा सजाय ऐन, २०६४)**, which acts constitute statutory banking offences, and which court initially hears cases filed under this Act?',
    questionNe:
      '**बैंकिङ्ग कसुर तथा सजाय ऐन, २०६४** अन्तर्गत कुन कार्यहरू बैंकिङ्ग कसुर मानिन्छन् र यस्ता मुद्दाको सुरु कारबाही र किनारा कुन अदालतबाट हुन्छ?',
    options: [
      {
        key: 'A',
        text: 'Only ATM pin-change requests; heard by Ward Mediation Committees',
        textNe: 'ATM पिन परिवर्तन मात्र; वडा मेलमिलाप समितिबाट सुनुवाइ',
      },
      {
        key: 'B',
        text: 'Unauthorized account access/withdrawal, knowingly issuing cheques without sufficient balance (check bounce), fraudulent collateral overvaluation, and misuse of credit; adjudicated by the Commercial Bench of the High Court (उच्च अदालतको वाणिज्य इजलास)',
        textNe: 'अनधिकृत रकम झिक्नु, खातामा पर्याप्त रकम नभएको जानीजानी चेक काटिदिनु, धितोको अस्वाभाविक मूल्याङ्कन र कर्जा दुरुपयोग गर्नु; उच्च अदालतको वाणिज्य इजलासबाट कारबाही हुने',
      },
      {
        key: 'C',
        text: 'Delayed loan repayments by farmers; adjudicated solely by Cooperative Inspectors',
        textNe: 'किसानको ऋण किस्ता ढिलाइ; सहकारी निरीक्षकबाट मात्र फैसला',
      },
      {
        key: 'D',
        text: 'Opening savings accounts by minors; tried directly in the Constitutional Bench',
        textNe: 'नाबालकको बचत खाता खोल्नु; संवैधानिक इजलासमा सिधै सुनुवाइ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'The Banking Offence and Punishment Act, 2064 criminalizes unauthorized account opening/withdrawals, bounced cheques (Section 3(c)), fictitious credit/collateral inflation, and insider abuse; trials fall before the designated Commercial Bench of the High Court (with fines equal to *bigo*, restitution, and graded imprisonment).',
    explanationNe:
      'बैंकिङ्ग कसुर ऐन, २०६४ ले पर्याप्त मौज्दात नभई चेक काट्ने (दफा ३(ग)), नक्कली धितो/कागजातबाट कर्जा लिने–दिने जस्ता कार्यलाई दण्डनीय मानी उच्च अदालत (वाणिज्य इजलास) बाट सुनुवाइ गर्ने व्यवस्था गरेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Banking Offence and Punishment Act, 2064 BS',
    sourcePath: '/materials/banking-offence-act-2064.pdf',
  },
  {
    id: 'PSC-LAW-556',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / AML-CFT Compliance target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-FIN',
    topic: 'AML/CFT Framework — Asset (Money) Laundering Prevention Act, 2064',
    subtopicId: 'LAW-FIN-06',
    subtopic: 'FIU-Nepal (NRB), Suspicious Transaction Reports (STR), TTR & DMLI Investigation',
    question:
      'Under Nepal’s **Asset (Money) Laundering Prevention Act, 2064 BS (सम्पत्ति शुद्धीकरण निवारण ऐन, २०६४)**, which institutional pairing accurately links **Financial Information Unit (FIU-Nepal)** reporting with criminal investigation?',
    questionNe:
      '**सम्पत्ति शुद्धीकरण (मनी लाउन्डरिङ) निवारण ऐन, २०६४** बमोजिम **वित्तीय जानकारी इकाइ (FIU-Nepal)** र अनुसन्धान निकायबीचको सही संस्थागत भूमिका कुन हो?',
    options: [
      {
        key: 'A',
        text: 'FIU-Nepal operates inside the Supreme Court and issues passports to investors',
        textNe: 'FIU-Nepal सर्वोच्च अदालतभित्र रही लगानीकर्तालाई राहदानी जारी गर्दछ',
      },
      {
        key: 'B',
        text: 'FIU-Nepal (inside Nepal Rastra Bank) receives KYC, Threshold Transaction Reports (TTR), and Suspicious Transaction Reports (STR) from reporting entities, analyzes intelligence, and forwards actionable findings to the Department of Money Laundering Investigation (सम्पत्ति शुद्धीकरण अनुसन्धान विभाग) and law enforcement',
        textNe: 'नेपाल राष्ट्र बैंकभित्र रहने FIU-Nepal ले सूचक संस्थाहरूबाट सीमा (TTR) र शङ्कास्पद कारोबार प्रतिवेदन (STR) सङ्कलन तथा विश्लेषण गरी सम्पत्ति शुद्धीकरण अनुसन्धान विभाग (DMLI) लगायत अनुसन्धान निकायमा पठाउँछ',
      },
      {
        key: 'C',
        text: 'Only foreign tourists are exempt from KYC customer due diligence (CDD)',
        textNe: 'विदेशी पर्यटकलाई मात्र ग्राहक पहिचान (CDD/KYC) बाट पूर्ण छुट दिइन्छ',
      },
      {
        key: 'D',
        text: 'All STRs must be published publicly in Gorkhapatra within 24 hours before inquiry',
        textNe: 'सबै शङ्कास्पद कारोबार प्रतिवेदन छानबिनअघि नै २४ घण्टाभित्र गोरखापत्रमा छाप्नुपर्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Under Sections 9–13 of the Asset (Money) Laundering Prevention Act, 2064, **FIU-Nepal** (housed within Nepal Rastra Bank) acts as the national financial intelligence receiver for TTRs (transactions ≥ NPR 1 million/day) and confidential STRs, transmitting intelligence reports to the **Department of Money Laundering Investigation (DMLI)** for prosecution at the Special Court.',
    explanationNe:
      'सम्पत्ति शुद्धीकरण निवारण ऐन, २०६४ अनुसार नेपाल राष्ट्र बैंकभित्र रहेको FIU-Nepal ले सूचक संस्थाबाट प्राप्त TTR (दैनिक रु. १० लाख वा सोभन्दा बढी) र गोप्य STR विश्लेषण गरी थप अनुसन्धानका लागि सम्पत्ति शुद्धीकरण अनुसन्धान विभागमा पठाउँछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Asset (Money) Laundering Prevention Act, 2064 BS',
    sourcePath: '/materials/aml-act-2064.pdf',
  },
  {
    id: 'PSC-LAW-557',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Industrial & IP Administration target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-IP',
    topic: 'Industrial Property Protection — Patent, Design and Trade Mark Act, 2022',
    subtopicId: 'LAW-IP-01',
    subtopic: 'Statutory Validity Terms (Patent 7+7+7, Design 5+5+5, Trade Mark 7 Years Indefinitely Renewable)',
    question:
      'Under Nepal’s **Patent, Design and Trade Mark Act, 2022 BS (पेटेन्ट, डिजाइन र ट्रेडमार्क ऐन, २०२२)** administered by the Department of Industry, what initial validity and renewal ceilings apply respectively to a registered **Patent**, **Industrial Design**, and **Trade Mark**?',
    questionNe:
      'उद्योग विभागद्वारा कार्यान्वयन गरिने **पेटेन्ट, डिजाइन र ट्रेडमार्क ऐन, २०२२** बमोजिम दर्ता भएका **पेटेन्ट**, **डिजाइन** र **ट्रेडमार्क** को प्रारम्भिक अवधि र नवीकरण सीमा क्रमशः कति–कति वर्ष हुन्छ?',
    options: [
      {
        key: 'A',
        text: 'Patent: 20 years non-renewable; Design: 10 years; Trade Mark: 3 years max',
        textNe: 'पेटेन्ट: २० वर्ष (नवीकरण नहुने); डिजाइन: १० वर्ष; ट्रेडमार्क: ३ वर्ष',
      },
      {
        key: 'B',
        text: 'Patent: 7 years (renewable twice for 7 years each, max 21 years); Design: 5 years (renewable twice for 5 years each, max 15 years); Trade Mark: 7 years (renewable indefinitely for 7-year terms)',
        textNe: 'पेटेन्ट: ७ वर्ष (७–७ वर्ष गरी २ पटकसम्म नवीकरण, अधिकतम २१ वर्ष); डिजाइन: ५ वर्ष (५–५ वर्ष गरी २ पटक नवीकरण, अधिकतम १५ वर्ष); ट्रेडमार्क: ७ वर्ष (प्रत्येक ७ वर्षमा जतिपटक पनि नवीकरण हुने)',
      },
      {
        key: 'C',
        text: 'All three expire permanently after 5 years from registration',
        textNe: 'तीनैवटा दर्ता भएको ५ वर्षपछि सधैँका लागि समाप्त हुने',
      },
      {
        key: 'D',
        text: 'Trade Marks are valid for 1 year only and Patents for 50 years',
        textNe: 'ट्रेडमार्क १ वर्ष र पेटेन्ट ५० वर्षका लागि मान्य हुने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Under Sections 8, 14A, and 18D of the Patent, Design and Trade Mark Act, 2022 BS, registered **Patents** last 7 years (renewable twice → 21 years total), **Designs** last 5 years (renewable twice → 15 years total), and **Trade Marks** last 7 years (renewable indefinitely upon fee payment).',
    explanationNe:
      'पेटेन्ट, डिजाइन र ट्रेडमार्क ऐन, २०२२ अनुसार पेटेन्ट ७ वर्ष (अधिकतम २ पटक नवीकरण = २१ वर्ष), डिजाइन ५ वर्ष (२ पटक नवीकरण = १५ वर्ष) र ट्रेडमार्क ७ वर्ष (असीमित पटक नवीकरणयोग्य) अवधिका लागि सुरक्षित हुन्छन्।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Patent, Design and Trade Mark Act, 2022 BS',
    sourcePath: '/materials/patent-design-trademark-act-2022.pdf',
  },
  {
    id: 'PSC-LAW-558',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Public Health & Governance target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-HLT',
    topic: 'Constitutional Health Implementation — Public Health Service Act, 2075',
    subtopicId: 'LAW-HLT-01',
    subtopic: 'Free Basic Health Services & Mandatory Emergency Care Without Pre-Deposit',
    question:
      'Operationalizing Constitutional Article 35, what non-negotiable duties does the **Public Health Service Act, 2075 BS (जनस्वास्थ्य सेवा ऐन, २०७५)** impose on all health institutions regarding **basic health services** and **emergency treatment**?',
    questionNe:
      'संविधानको धारा ३५ लाई कार्यान्वयन गर्ने **जनस्वास्थ्य सेवा ऐन, २०७५** ले **आधारभूत स्वास्थ्य सेवा** र **आकस्मिक स्वास्थ्य सेवा** का सम्बन्धमा स्वास्थ्य संस्थाहरूमाथि कुन अनिवार्य कानुनी दायित्व तोकेको छ?',
    options: [
      {
        key: 'A',
        text: 'Private hospitals may refuse life-saving emergency care unless a cash deposit is paid upfront',
        textNe: 'अग्रिम नगद धरौटी नबुझाए निजी अस्पतालले आकस्मिक उपचार अस्वीकार गर्न पाउने',
      },
      {
        key: 'B',
        text: 'Citizens are entitled to free basic health services from public institutions, and NO health institution (public or private) may deny or delay emergency treatment on grounds of inability to pay or lack of prior police/consent paperwork',
        textNe: 'सरकारी स्वास्थ्य संस्थाबाट निःशुल्क आधारभूत स्वास्थ्य सेवा प्राप्त हुने र कुनै पनि (सरकारी वा निजी) स्वास्थ्य संस्थाले शुल्क नतिरेको वा प्रशासनिक कारण देखाई आकस्मिक उपचारबाट वञ्चित गर्न नपाउने',
      },
      {
        key: 'C',
        text: 'Basic health services are subsidized strictly for federal civil servants only',
        textNe: 'निःशुल्क आधारभूत स्वास्थ्य सेवा केवल सङ्घीय निजामती कर्मचारीमा सीमित रहने',
      },
      {
        key: 'D',
        text: 'Health institutions are banned from issuing medical prescriptions in Nepali or English',
        textNe: 'स्वास्थ्य संस्थाले नेपाली वा अङ्ग्रेजीमा प्रेस्क्रिप्सन दिन नपाउने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Section 3 of the Public Health Service Act, 2075 guarantees free basic health services (immunization, maternal/newborn care, essential medicines, infectious/NCD basics) and Section 4–5 strictly require all health facilities to provide immediate emergency care without pre-payment barriers.',
    explanationNe:
      'जनस्वास्थ्य सेवा ऐन, २०७५ ले खोप, मातृशिशु तथा अत्यावश्यक औषधिसहितको आधारभूत स्वास्थ्य सेवा निःशुल्क र आकस्मिक स्वास्थ्य सेवा कुनै पनि स्वास्थ्य संस्थाले आर्थिक असमर्थता वा कागजी प्रक्रियाका कारण रोक्न नपाइने व्यवस्था गरेको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Public Health Service Act, 2075 BS',
    sourcePath: '/materials/public-health-service-act-2075.pdf',
  },
  {
    id: 'PSC-LAW-559',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-SEC',
    topic: 'Law Enforcement Mandate — Police Act, 2012 BS',
    subtopicId: 'LAW-SEC-01',
    subtopic: 'Command Structure, Crime Investigation & Public Order Duties Under Police Act, 2012',
    question:
      'Under Nepal’s **Police Act, 2012 BS (प्रहरी ऐन, २०१२)**, what is the statutory role of the **Nepal Police** with respect to public safety, crime investigation, and federal executive oversight?',
    questionNe:
      '**प्रहरी ऐन, २०१२** बमोजिम सार्वजनिक शान्ति–सुरक्षा, अपराध अनुसन्धान र कार्यकारी सुपरीवेक्षणका सन्दर्भमा **नेपाल प्रहरी** को वैधानिक दायित्व के हो?',
    options: [
      {
        key: 'A',
        text: 'Police personnel serve solely as municipal tax collectors under the Office of the Auditor General',
        textNe: 'नेपाल प्रहरी महालेखापरीक्षक मातहत रही केवल स्थानीय कर सङ्कलनमा सीमित रहने',
      },
      {
        key: 'B',
        text: 'Police operate under Government control/supervision (Inspector General at the apex) as a disciplined civil law-enforcement body charged with preventing/investigating crime, apprehending suspects lawfully, maintaining law and order, and protecting life and property',
        textNe: 'प्रहरी महानिरीक्षकको नेतृत्व र नेपाल सरकारको नियन्त्रणमा रही अपराध रोकथाम तथा अनुसन्धान गर्ने, शान्ति–सुव्यवस्था कायम राख्ने र नागरिकको जीउधनको सुरक्षा गर्ने अनुशासित सिभिल प्रहरी सेवाका रूपमा कार्य गर्ने',
      },
      {
        key: 'C',
        text: 'Police Act, 2012 empowers police inspectors to adjudicate constitutional writ petitions',
        textNe: 'प्रहरी निरीक्षकले नै संवैधानिक रिट निवेदनको अन्तिम फैसला गर्न पाउने',
      },
      {
        key: 'D',
        text: 'Police officers are exempt from human rights accountability during custodial interrogation',
        textNe: 'हिरासत सोधपुछमा प्रहरी मानवअधिकार जवाफदेहीबाट पूर्ण मुक्त रहने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Enacted in 2012 BS (1955 AD), the Police Act establishes the Nepal Police as a disciplined civil force under the Government of Nepal (Ministry of Home Affairs, led by the Inspector General of Police) tasked with preventing crime, conducting criminal investigation, maintaining public order, and protecting citizens’ rights and property.',
    explanationNe:
      'प्रहरी ऐन, २०१२ ले नेपाल सरकार (गृह मन्त्रालय) को नियन्त्रण र प्रहरी महानिरीक्षकको कमान्डमा रही अपराध अनुसन्धान, शान्ति–सुव्यवस्था र नागरिकको जीउधन सुरक्षा गर्ने अनुशासित सङ्गठनका रूपमा नेपाल प्रहरीलाई परिभाषित गरेको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Police Act, 2012 BS',
    sourcePath: '/materials/police-act-2012.pdf',
  },
  {
    id: 'PSC-LAW-560',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Judicial Service target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-JUD',
    topic: 'Apex Court Procedure — Supreme Court Act, 2048 BS',
    subtopicId: 'LAW-JUD-01',
    subtopic: 'Single, Division, Full & Extended Full Benches Under Supreme Court Rules/Act',
    question:
      'Under the **Supreme Court Act, 2048 BS (सर्वोच्च अदालत ऐन, २०४८)** and Supreme Court Rules, when an existing **Full Bench (पूर्ण इजलास)** ruling requires reconsideration or involves grave constitutional/legal complexity, which highest multi-judge bench is constituted by the Chief Justice?',
    questionNe:
      '**सर्वोच्च अदालत ऐन, २०४८** र नियमावली अनुसार सर्वोच्च अदालतको **पूर्ण इजलास (Full Bench)** ले गरेको व्याख्यामा गम्भीर कानुनी प्रश्न उठेमा वा पुनरावलोकन आवश्यक परेमा प्रधानन्यायाधीशले कुन उच्चतम इजलास गठन गर्दछन्?',
    options: [
      { key: 'A', text: 'Single Bench (एकल इजलास)', textNe: 'एकल इजलास' },
      { key: 'B', text: 'Division Bench (संयुक्त इजलास)', textNe: 'संयुक्त इजलास' },
      { key: 'C', text: 'Extended Full Bench (बृहत् पूर्ण इजलास — five or more odd-numbered Justices)', textNe: 'बृहत् पूर्ण इजलास (५ वा सोभन्दा बढी विषम सङ्ख्याका न्यायाधीश सम्मिलित)' },
      { key: 'D', text: 'District Mediation Bench', textNe: 'जिल्ला मेलमिलाप इजलास' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Besides Single Bench (1 Justice), Division Bench (2 Justices), and Full Bench (3 Justices), the Supreme Court Act/Rules empower the Chief Justice to form an **Extended Full Bench (बृहत् पूर्ण इजलास)** of 5 or more (odd-numbered) Justices to resolve conflicting Full Bench precedents or complex legal questions.',
    explanationNe:
      'सर्वोच्च अदालत ऐन/नियमावली अनुसार एकल (१), संयुक्त (२) र पूर्ण (३) इजलासभन्दा माथि, पूर्ण इजलासको नजिर बाझिएमा वा जटिल कानुनी प्रश्न निरूपण गर्न ५ वा सोभन्दा बढी विषम सङ्ख्याका न्यायाधीशको **बृहत् पूर्ण इजलास** गठन गरिन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Supreme Court Act, 2048 BS & Supreme Court Rules',
    sourcePath: '/materials/supreme-court-act-2048.pdf',
  },
  {
    id: 'PSC-LAW-561',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Judicial Service target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-JUD',
    topic: 'Federal Court Hierarchy — Administration of Justice Act, 2073 BS',
    subtopicId: 'LAW-JUD-02',
    subtopic: 'District Court Original Jurisdiction & High Court Appellate/Writ Tiers',
    question:
      'Aligned with the 2072 Constitution, how does the **Administration of Justice Act, 2073 BS (न्याय प्रशासन ऐन, २०७३)** allocate regular trial and appellate jurisdiction across Nepal’s three court tiers?',
    questionNe:
      'संविधान २०७२ अनुकूल बनाइएको **न्याय प्रशासन ऐन, २०७३** ले नेपालका तीन तहका अदालतहरूबीच सुरु मुद्दा हेर्ने र पुनरावेदन सुन्ने अधिकारक्षेत्र कसरी बाँडफाँट गरेको छ?',
    options: [
      {
        key: 'A',
        text: 'High Courts try all petty theft cases as courts of first instance',
        textNe: 'सबै साना चोरी मुद्दाको सुरु कारबाही उच्च अदालतले नै गर्छ',
      },
      {
        key: 'B',
        text: 'District Courts (one in each of 77 districts) serve as general courts of first instance (सुरु कारबाही र किनारा) and hear appeals from specified local/quasi-judicial bodies; High Courts (7 + extended benches) hear appeals from District Courts and exercise Art. 144 writ powers; Supreme Court sits at the apex',
        textNe: '७७ वटै जिल्लामा रहेका जिल्ला अदालतले सामान्यतया सबै मुद्दाको सुरु कारबाही र किनारा (र स्थानीय न्यायिक समिति/अर्धन्यायिक निकायको पुनरावेदन) गर्छन्; ७ उच्च अदालत (र इजलास) ले जिल्लाको फैसलाउपर पुनरावेदन र धारा १४४ को रिट हेर्छन्; र सर्वोच्च अदालत शीर्षस्थ रहन्छ',
      },
      {
        key: 'C',
        text: 'Appeals from Local Judicial Committees go straight to the Prime Minister’s Office',
        textNe: 'स्थानीय न्यायिक समितिको निर्णयउपरको पुनरावेदन सिधै प्रधानमन्त्री कार्यालयमा जान्छ',
      },
      {
        key: 'D',
        text: 'Supreme Court tries every civil contract suit below NPR 50,000 directly',
        textNe: 'रु. ५० हजारमुनिको सबै देवानी मुद्दा सर्वोच्च अदालतले सिधै सुरु कारबाही गर्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Replacing the 2048 Act, the Administration of Justice Act, 2073 harmonized judicial tiers with the 2072 Constitution: 77 District Courts exercise broad original trial jurisdiction (plus appeals from Local Judicial Committees under LGOA Sec. 51), 7 provincial High Courts hear first appeals/writs, and the Supreme Court serves as final appellate and constitutional court.',
    explanationNe:
      'न्याय प्रशासन ऐन, २०७३ ले ७७ जिल्ला अदालतलाई मुख्य सुरु अदालत (तथा स्थानीय न्यायिक समिति/अर्धन्यायिक निकायको पुनरावेदन सुन्ने), ७ उच्च अदालतलाई पुनरावेदन तथा धारा १४४ रिट अधिकार र सर्वोच्च अदालतलाई अन्तिम अदालतका रूपमा व्यवस्थित गरेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Administration of Justice Act, 2073 BS',
    sourcePath: '/materials/administration-of-justice-act-2073.pdf',
  },
  {
    id: 'PSC-LAW-562',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Commercial & Contract Law target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-ADR',
    topic: 'Alternative Dispute Resolution — Arbitration Act, 2055 BS',
    subtopicId: 'LAW-ADR-01',
    subtopic: 'Arbitral Tribunal Composition (Default 3), Confidentiality & High Court Award Review',
    question:
      'Under Nepal’s **Arbitration Act, 2055 BS (मध्यस्थता ऐन, २०५५)** governing commercial and contract arbitration, what default tribunal composition applies if the parties’ contract specifies arbitration without fixing the number of arbitrators, and which court entertains petitions to invalidate an arbitral award on narrow statutory grounds?',
    questionNe:
      'व्यावसायिक तथा ठेक्का विवाद समाधान गर्ने **मध्यस्थता ऐन, २०५५** अनुसार सम्झौतामा मध्यस्थको सङ्ख्या नतोकिएको अवस्थामा कति सदस्यीय मध्यस्थ ट्रिब्युनल गठन हुन्छ, र मध्यस्थको निर्णय बदर गराउन निवेदन कुन अदालतमा दिनुपर्छ?',
    options: [
      {
        key: 'A',
        text: 'Default 2 arbitrators; District Court reviews merits de novo',
        textNe: '२ मध्यस्थ; जिल्ला अदालतले पुनः प्रमाण जाँच गर्ने',
      },
      {
        key: 'B',
        text: 'Default 3 arbitrators (1 appointed by each party, and the 3rd chief arbitrator appointed by those two); petitions to set aside an award on strict procedural/public-policy grounds lie before the High Court within 35 days',
        textNe: '३ जना मध्यस्थ (दुवै पक्षले १–१ जना र ती दुईले तेस्रो मुख्य मध्यस्थ नियुक्त गर्ने); कार्यविधिगत वा सार्वजनिक नीतिको गम्भीर त्रुटिमा निर्णय बदर गर्न ३५ दिनभित्र उच्च अदालतमा निवेदन दिन सकिने',
      },
      {
        key: 'C',
        text: 'Default 4 arbitrators; reviewed by the Public Service Commission',
        textNe: '४ मध्यस्थ; लोक सेवा आयोगले पुनरावलोकन गर्ने',
      },
      {
        key: 'D',
        text: 'Arbitral awards are purely advisory and never legally enforceable',
        textNe: 'मध्यस्थको निर्णय केवल सल्लाहकारी हुने र कहिल्यै कार्यान्वयन नहुने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Sections 5, 6, and 30 of the Arbitration Act, 2055 establish a default 3-arbitrator panel (1 + 1 + 1 umpire), binding final award enforcement through the District Court, and limited annulment review before the High Court within 35 days solely for jurisdictional excess, natural justice violation, fraud, or public policy contravention.',
    explanationNe:
      'मध्यस्थता ऐन, २०५५ को दफा ५, ६ र ३० बमोजिम सङ्ख्या नतोकिए ३ मध्यस्थ रहने व्यवस्था छ; मध्यस्थको निर्णय बाध्यकारी हुन्छ र गम्भीर प्रक्रियागत वा सार्वजनिक नीति प्रतिकूल भए मात्र ३५ दिनभित्र उच्च अदालतमा बदरको निवेदन दिन सकिन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Arbitration Act, 2055 BS',
    sourcePath: '/materials/arbitration-act-2055.pdf',
  },
  {
    id: 'PSC-LAW-563',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-ADR',
    topic: 'Consensual Dispute Settlement — Mediation Act, 2068 BS',
    subtopicId: 'LAW-ADR-02',
    subtopic: 'Voluntary Participation, Confidentiality & Mediation Council Oversight',
    question:
      'Which foundational principles distinguish dispute resolution under Nepal’s **Mediation Act, 2068 BS (मेलमिलाप ऐन, २०६८)** from adversarial courtroom adjudication?',
    questionNe:
      '**मेलमिलाप ऐन, २०६८** अन्तर्गत हुने विवाद समाधानलाई नियमित अदालती सुनुवाइभन्दा अलग पार्ने आधारभूत कानुनी सिद्धान्तहरू कुन हुन्?',
    options: [
      {
        key: 'A',
        text: 'A mediator imposes a binding punitive sentence on the losing party even without consent',
        textNe: 'मेलमिलापकर्ताले पक्षहरूको मञ्जुरी बिना नै दण्डात्मक फैसला सुनाउने',
      },
      {
        key: 'B',
        text: 'Voluntariness (party consent), strict confidentiality (statements during mediation cannot be used as trial evidence if talks fail), neutral facilitation without imposing a verdict, and oversight by the Mediation Council (मेलमिलाप परिषद्)',
        textNe: 'पक्षहरूको स्वैच्छिक सहभागिता र सहमति, पूर्ण गोपनीयता (वार्ता असफल भएमा सो भनाइ अदालतमा प्रमाण नलाग्ने), तटस्थ सहजीकरण र मेलमिलाप परिषद्को नियमन',
      },
      {
        key: 'C',
        text: 'Mediation applies solely to treason and heinous homicide charges',
        textNe: 'मेलमिलाप राजद्रोह र कर्तव्य ज्यान जस्ता जघन्य अपराधमा मात्र लागू हुने',
      },
      {
        key: 'D',
        text: 'Once agreed in writing, a mediated settlement has no legal validity before a court',
        textNe: 'लिखित सहमति भए पनि अदालतबाट सो सहमतिपत्रको कुनै कानुनी मान्यता नहुने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Under the Mediation Act, 2068, parties participate voluntarily, trained mediators facilitate interest-based dialogue without imposing a binding ruling, admissions made in confidence are inadmissible if mediation fails (Sec. 28), and a signed settlement becomes legally enforceable once authenticated.',
    explanationNe:
      'मेलमिलाप ऐन, २०६८ ले स्वैच्छिक सहभागिता, असफल भएमा छलफलका विषय अदालतमा प्रमाण नलाग्ने गोपनीयता र मेलमिलाप परिषद्को मापदण्डअनुसार सहमतिमा विवाद टुङ्ग्याउने व्यवस्था गरेको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Mediation Act, 2068 BS',
    sourcePath: '/materials/mediation-act-2068.pdf',
  },
  {
    id: 'PSC-LAW-564',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-JUD',
    topic: 'Access to Justice — Legal Aid Act, 2054 BS',
    subtopicId: 'LAW-JUD-03',
    subtopic: 'Free Legal Representation for Indigent Citizens via Central & District Committees',
    question:
      'Giving statutory effect to the constitutional guarantee of free legal aid to indigent persons (now Art. 20(10)), what mechanism does the **Legal Aid Act, 2054 BS (कानुनी सहायता सम्बन्धी ऐन, २०५४)** establish?',
    questionNe:
      'असमर्थ पक्षलाई निःशुल्क कानुनी सहायता पाउने संवैधानिक हक (हाल धारा २०(१०)) लाई कार्यान्वयन गर्न **कानुनी सहायता सम्बन्धी ऐन, २०५४** ले कुन संस्थागत संयन्त्र स्थापना गरेको छ?',
    options: [
      {
        key: 'A',
        text: 'Central and District Legal Aid Committees providing free legal counsel, drafting, and court representation to indigent individuals whose annual income falls below the prescribed threshold (generally NPR 40,000)',
        textNe: 'तोकिएको वार्षिक आय सीमा (सामान्यतया रु. ४० हजारभन्दा कम) भएका असमर्थ नागरिकलाई निःशुल्क कानुनी सल्लाह, लिखत मस्यौदा र बहसपैरवी उपलब्ध गराउन केन्द्रीय तथा जिल्ला कानुनी सहायता समिति',
      },
      {
        key: 'B',
        text: 'Free legal representation exclusively for multinational banks in tax appeals',
        textNe: 'कर पुनरावेदनमा बहुराष्ट्रिय बैंकहरूलाई मात्र निःशुल्क वकिल सेवा',
      },
      {
        key: 'C',
        text: 'Mandatory seizure of half of an indigent applicant’s residential house prior to aid',
        textNe: 'सहायता दिनुअघि निवेदकको आधा घरजग्गा रोक्का राख्ने',
      },
      {
        key: 'D',
        text: 'Abolition of defense lawyers in all criminal trials',
        textNe: 'सबै फौजदारी मुद्दामा प्रतिरक्षा वकिलको व्यवस्था खारेज गर्ने',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'The Legal Aid Act, 2054 and Rules, 2055 operate Central Legal Aid Committee (chaired by Minister for Law & Justice) and District Legal Aid Committees (chaired by District Government Attorney with Bar participation) to deliver pro-bono/state-funded defense and civil aid to indigent litigants.',
    explanationNe:
      'कानुनी सहायता ऐन, २०५४ ले तोकिएको न्यून आय भएका असमर्थ नागरिकलाई निःशुल्क कानुनी परामर्श तथा अदालतमा प्रतिनिधित्व प्रदान गर्न केन्द्रीय र जिल्ला कानुनी सहायता समितिको व्यवस्था गरेको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Legal Aid Act, 2054 BS',
    sourcePath: '/materials/legal-aid-act-2054.pdf',
  },
  {
    id: 'PSC-LAW-565',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-SOC',
    topic: 'Juvenile Justice & Child Protection — Act Relating to Children, 2075 BS',
    subtopicId: 'LAW-SOC-05',
    subtopic: 'Statutory Age of Majority (Under 18) & Minimum Age of Criminal Responsibility (10 Years)',
    question:
      'Under Nepal’s **Act Relating to Children, 2075 BS (बालबालिका सम्बन्धी ऐन, २०७५)** (Section 2(j) & Section 36), up to what age is an individual legally defined as a **"child"**, and below what minimum age can a child **never** be prosecuted or punished in criminal law?',
    questionNe:
      '**बालबालिका सम्बन्धी ऐन, २०७५** (दफा २(ञ) र दफा ३६) बमोजिम कति वर्ष उमेर पूरा नभएको व्यक्तिलाई कानुनी रूपमा **"बालबालिका"** मानिन्छ र कति वर्षमुनिको बालबालिकाले गरेको कार्यलाई दण्डनीय कसुर मानिँदैन?',
    options: [
      {
        key: 'A',
        text: 'Child = under 16 years; criminal responsibility starts at age 7',
        textNe: 'बालबालिका = १६ वर्षमुनि; फौजदारी दायित्व ७ वर्षबाट',
      },
      {
        key: 'B',
        text: 'Child = below 18 years of age; a child under 10 years cannot face criminal prosecution or punishment (with diversion/correction homes instead of adult prison for ages 10–18)',
        textNe: 'बालबालिका = १८ वर्ष उमेर पूरा नभएको व्यक्ति; १० वर्षमुनिको बालबालिकालाई कुनै फौजदारी मुद्दा र सजाय नहुने (तथा १०–१८ वर्षकालाई बालसुधार गृह र सुधारात्मक उपाय लागू हुने)',
      },
      {
        key: 'C',
        text: 'Child = below 21 years; criminal responsibility starts at age 18 with no juvenile bench',
        textNe: 'बालबालिका = २१ वर्षमुनि; १८ वर्षपछि मात्र दायित्व',
      },
      {
        key: 'D',
        text: 'Child = below 14 years; 15-year-olds receive full adult life imprisonment',
        textNe: 'बालबालिका = १४ वर्षमुनि; १५ वर्षकालाई वयस्क सरह जन्मकैद',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Section 2(j) of the Act Relating to Children, 2075 aligns Nepal with the UNCRC by defining every person under **18 years** as a child (up from 16 in the 2048 Act). Section 36 sets full criminal non-liability below **10 years**, admonishment/guardian handover for ages 10–14, half adult sentence for 14–16, and two-thirds for 16–18 served in Child Correction Homes.',
    explanationNe:
      'बालबालिका सम्बन्धी ऐन, २०७५ ले १८ वर्ष ननाघेका व्यक्तिलाई बालबालिका परिभाषित गरेको छ र १० वर्षमुनिका बालबालिकालाई फौजदारी कसुरमा सजाय नहुने तथा १८ वर्षमुनिकालाई वयस्क कारागारको सट्टा बालसुधार गृहमा राख्ने व्यवस्था गरेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Act Relating to Children, 2075 BS',
    sourcePath: '/materials/children-act-2075.pdf',
  },
  {
    id: 'PSC-LAW-566',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-SOC',
    topic: 'Social Dignity & Workplace Protection Legislation',
    subtopicId: 'LAW-SOC-06',
    subtopic: 'Domestic Violence Act 2066, Sexual Harassment at Workplace Act 2071 & Caste Discrimination Act 2068 (Multi-Select)',
    question:
      'Which statements accurately describe Nepal’s specialized human-dignity and workplace protection statutes? (Select all correct options)',
    questionNe:
      'नेपालका मानव मर्यादा, कार्यस्थल सुरक्षा तथा सामाजिक विभेद निवारण सम्बन्धी विशेष ऐनहरूका बारेमा कुन–कुन कथनहरू सही छन्? (सही सबै विकल्प छान्नुहोस्)',
    options: [
      {
        key: 'A',
        text: 'The Domestic Violence (Offence and Punishment) Act, 2066 defines domestic violence broadly across physical, mental, sexual, and economic harm within domestic relationships and authorizes interim protection orders',
        textNe: 'घरेलु हिंसा (कसुर र सजाय) ऐन, २०६६ ले शारीरिक, मानसिक, यौनजन्य र आर्थिक यातनालाई समेट्दै अन्तरिम संरक्षणात्मक आदेशको व्यवस्था गरेको छ',
      },
      {
        key: 'B',
        text: 'The Sexual Harassment at Workplace (Elimination) Act, 2071 obligates employers/managers to maintain complaint mechanisms and empowers Chief District Officers (CDOs) to adjudicate complaints when institutional remedies fail',
        textNe: 'कार्यस्थलमा हुने यौनजन्य दुर्व्यवहार (निवारण) ऐन, २०७१ ले व्यवस्थापकलाई आन्तरिक उजुरी सुनुवाइको दायित्व र सुनुवाइ नभए प्रमुख जिल्ला अधिकारी समक्ष उजुरी लाग्ने व्यवस्था गरेको छ',
      },
      {
        key: 'C',
        text: 'The Caste-Based Discrimination and Untouchability (Offence and Punishment) Act, 2068 treats untouchability and social exclusion in public or private spheres as state-prosecuted cognizable criminal offences',
        textNe: 'जातीय तथा अन्य सामाजिक छुवाछुत र भेदभाव (कसुर र सजाय) ऐन, २०६८ ले सार्वजनिक वा निजी क्षेत्रमा हुने छुवाछुतलाई सरकारवादी फौजदारी कसुर मानेको छ',
      },
      {
        key: 'D',
        text: 'All three Acts explicitly state that complaints are maintainable only if committed inside federal ministry buildings during office hours',
        textNe: 'यी तीनवटै ऐन कार्यालय समयभित्र सङ्घीय मन्त्रालय भवनमा भएका घटनामा मात्र लागू हुन्छन्',
      },
    ],
    correct_options: ['A', 'B', 'C'],
    is_multi_select: true,
    explanation:
      'Statements A (Domestic Violence Act 2066 covering physical/mental/sexual/economic abuse + interim protection orders), B (Workplace Sexual Harassment Act 2071 employer duty & CDO complaint recourse), and C (Untouchability Act 2068 criminalizing discrimination in both public and private spheres as state cases) are accurate. None are restricted to ministry hours (D is false).',
    explanationNe:
      'घरेलु हिंसा ऐन २०६६ (A), कार्यस्थलमा यौनजन्य दुर्व्यवहार निवारण ऐन २०७१ (B) र जातीय छुवाछुत तथा भेदभाव ऐन २०६८ (C) का व्यवस्था सही छन्; यी मन्त्रालय भवन समयमा मात्र सीमित छैनन् (D गलत)।',
    difficulty: 'Medium',
    marks: 2,
    sourceTitle: 'Social Protection & Anti-Discrimination Statutes of Nepal',
    sourcePath: '/materials/nepal-social-laws-compendium.pdf',
  },
];

export const EXTRA_BATCH19_PLANNING_AND_IQ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'PSC-PLN-631',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Development & Planning',
    post: 'Section Officer / Planning Specialist target',
    paper: 'Paper II/III: Economic Development & Planning',
    subject: 'Development Planning',
    topicId: 'PLN-ECON',
    topic: 'Welfare Economics Foundations of Cost–Benefit Analysis',
    subtopicId: 'PLN-ECON-26',
    subtopic: 'Kaldor–Hicks Compensation Principle (Potential Pareto Improvement)',
    question:
      'Why does modern public infrastructure Cost–Benefit Analysis (CBA) rely on the **Kaldor–Hicks Compensation Criterion** rather than requiring strict **Pareto optimality** on every public investment?',
    questionNe:
      'सार्वजनिक पूर्वाधार आयोजनाको लागत–लाभ विश्लेषण (CBA) मा कडा **प्यारेटो इष्टतमता (Pareto Optimality)** को सट्टा **काल्डोर–हिक्स क्षतिपूर्ति सिद्धान्त (Kaldor–Hicks Criterion)** किन आधार मानिन्छ?',
    options: [
      {
        key: 'A',
        text: 'Because strict Pareto requires nobody to lose even a single rupee, paralyzing virtually every highway, dam, or tax reform; Kaldor–Hicks deems a project welfare-improving if total gains exceed total losses so gainers could hypothetically compensate losers and still stay better off',
        textNe: 'कठोर प्यारेटो नियमले कसैलाई एक पैसा पनि नोक्सान हुन नहुने शर्त राख्दा लगभग सबै सडक/बाँध आयोजना रोकिन्छन्; तर काल्डोर–हिक्स अनुसार लाभ पाउने पक्षको कुल लाभ हानि बेहोर्ने पक्षको क्षतिभन्दा बढी भएमा (क्षतिपूर्ति गर्न सकिने सम्भावित प्यारेटो सुधार) आयोजना आर्थिक रूपमा ग्राह्य मानिन्छ',
      },
      {
        key: 'B',
        text: 'Because Kaldor–Hicks forbids environmental impact assessments altogether',
        textNe: 'काल्डोर–हिक्सले वातावरणीय प्रभाव मूल्याङ्कन पूर्ण रूपमा निषेध गर्ने भएकाले',
      },
      {
        key: 'C',
        text: 'Because Kaldor–Hicks measures only short-term commercial bank deposits',
        textNe: 'यसले अल्पकालीन वाणिज्य बैंक निक्षेप मात्र नाप्ने भएकाले',
      },
      {
        key: 'D',
        text: 'Because Kaldor–Hicks requires unanimous consent of every citizen via referendum',
        textNe: 'यसले जनमत सङ्ग्रहबाट शतप्रतिशत नागरिकको सहमति अनिवार्य गर्ने भएकाले',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Almost all real public policies create both winners and losers (e.g., land acquisition vs national connectivity). Nicholas Kaldor and John Hicks formulated the *potential Pareto* criterion: if $\\sum \\text{Benefits} > \\sum \\text{Costs}$, winners could hypothetically compensate losers with a net surplus remaining — underpinning Net Present Value (NPV > 0) in project appraisal.',
    explanationNe:
      'व्यावहारिक सार्वजनिक आयोजनामा कसैलाई विस्थापन/लागत र समग्र समाजलाई लाभ पुग्ने भएकाले कुल लाभ > कुल लागत हुँदा सम्भावित क्षतिपूर्ति सम्भव हुने (Potential Pareto Improvement) काल्डोर–हिक्स सिद्धान्त नै CBA र NPV मूल्याङ्कनको आधार हो।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Welfare Economics & Public Project Appraisal Reference',
    sourcePath: '/materials/psc-planning-economics.pdf',
  },
  {
    id: 'PSC-PLN-632',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Development & Planning',
    post: 'Section Officer / Public Policy target',
    paper: 'Paper II/III: Economic Development & Planning',
    subject: 'Development Planning',
    topicId: 'PLN-ECON',
    topic: 'Social Choice & Collective Decision Theory',
    subtopicId: 'PLN-ECON-27',
    subtopic: 'Arrow’s Impossibility Theorem (Universal Domain, Non-Dictatorship, Pareto & IIA)',
    question:
      'What fundamental limitation of collective voting and multi-criteria project ranking does **Arrow’s Impossibility Theorem (1951)** prove when aggregating individual rankings over **3 or more alternatives**?',
    questionNe:
      '**तीन वा सोभन्दा बढी विकल्प** बीच सामूहिक मतदान वा प्राथमिकता छनोट गर्दा **एरोको असम्भवता प्रमेय (Arrow’s Impossibility Theorem, 1951)** ले कुन आधारभूत सीमा प्रमाणित गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'Simple majority rule never exhibits Condorcet voting cycles under any preferences',
        textNe: 'साधारण बहुमत प्रणालीमा कहिल्यै चक्रीय मतदान विरोधाभास आउँदैन',
      },
      {
        key: 'B',
        text: 'No ordinal social welfare function can simultaneously satisfy Universal Domain (unrestricted preferences), Weak Pareto Efficiency, Independence of Irrelevant Alternatives (IIA), and Non-Dictatorship',
        textNe: 'कुनै पनि क्रमिक (Ordinal) सामूहिक छनोट नियमले एकैसाथ असीमित प्राथमिकता (Universal Domain), प्यारेटो दक्षता, अप्रासंगिक विकल्पबाट स्वतन्त्रता (IIA) र गैर–तानाशाही (Non-Dictatorship) सबै शर्त पूरा गर्न सक्दैन',
      },
      {
        key: 'C',
        text: 'Proportional representation eliminates all fiscal deficits automatically',
        textNe: 'समानुपातिक निर्वाचन प्रणालीले स्वतः सबै बजेट घाटा समाप्त गर्दछ',
      },
      {
        key: 'D',
        text: 'Markets fail whenever marginal cost equals marginal revenue',
        textNe: 'सीमान्त लागत र सीमान्त आय बराबर हुँदा बजार असफल हुन्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Kenneth Arrow proved mathematically that any deterministic social ranking method aggregating individual ordinal rankings across $\\ge 3$ options must violate at least one fairness axiom among Unrestricted Domain, Pareto Efficiency, IIA, or Non-Dictatorship.',
    explanationNe:
      'नोबेल विजेता केनेथ एरोले ३ वा बढी विकल्पमा व्यक्तिगत प्राथमिकतालाई सामूहिक निर्णयमा रूपान्तरण गर्दा प्यारेटो दक्षता, अप्रासंगिक विकल्पबाट स्वतन्त्रता (IIA), असीमित प्राथमिकता र गैर–तानाशाही चारै शर्त एकसाथ पूरा नहुने प्रमाणित गरेका हुन्।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Social Choice Theory & Public Economics Reference',
    sourcePath: '/materials/psc-planning-economics.pdf',
  },
  {
    id: 'PSC-PLN-633',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Development & Planning',
    post: 'Section Officer / Trade & Industry target',
    paper: 'Paper II/III: Economic Development & Planning',
    subject: 'Development Planning',
    topicId: 'PLN-ECON',
    topic: 'International Trade Theory & Factor Endowments',
    subtopicId: 'PLN-ECON-28',
    subtopic: 'Heckscher–Ohlin Factor-Proportions Trade Theorem',
    question:
      'Unlike David Ricardo’s labor-productivity explanation, what does the **Heckscher–Ohlin (H–O) Theorem** identify as the primary determinant of a nation’s comparative advantage and export pattern?',
    questionNe:
      'डेभिड रिकार्डोको श्रम–उत्पादकत्व व्याख्याभन्दा फरक, **हेक्सर–ओलिन (Heckscher–Ohlin) व्यापार प्रमेय** ले कुनै राष्ट्रको तुलनात्मक लाभ र निर्यात ढाँचाको मुख्य निर्धारक केलाई मान्दछ?',
    options: [
      {
        key: 'A',
        text: 'Relative factor endowments — a country exports goods whose production relies intensively on its relatively abundant factors and imports goods intensive in its relatively scarce factors',
        textNe: 'सापेक्षिक उत्पादन साधन सम्पन्नता — राष्ट्रले आफूमा सापेक्षिक रूपमा प्रचुर साधन (जस्तै श्रम वा पुँजी) सघन प्रयोग हुने वस्तु निर्यात गर्छ र दुर्लभ साधन सघन वस्तु आयात गर्छ',
      },
      {
        key: 'B',
        text: 'Permanent gold hoarding through zero imports (mercantilism)',
        textNe: 'आयात शून्य पारी स्वर्ण सञ्चय गर्नु (व्यापारवाद)',
      },
      {
        key: 'C',
        text: 'Identical factor prices and identical endowments across all economies',
        textNe: 'सबै राष्ट्रमा उत्पादन साधनको मूल्य र परिमाण पूर्ण समान हुनु',
      },
      {
        key: 'D',
        text: 'Solely maritime port depth regardless of domestic labor or capital',
        textNe: 'स्वदेशी श्रम वा पुँजीको सट्टा केवल सामुद्रिक बन्दरगाहको गहिराइ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'The Heckscher–Ohlin model assumes identical technology globally and demonstrates that trade flows stem from differences in relative endowments of labor, capital, and land: a labor-abundant country exports labor-intensive goods and imports capital-intensive goods (with Stolper–Samuelson showing trade raises returns to the abundant factor).',
    explanationNe:
      'हेक्सर–ओलिन सिद्धान्तअनुसार श्रम–प्रचुर मुलुकले श्रम–सघन वस्तु र पुँजी–प्रचुर मुलुकले पुँजी–सघन वस्तु निर्यात गर्दा व्यापारबाट तुलनात्मक लाभ मिल्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'International Economics & Trade Policy Reference',
    sourcePath: '/materials/psc-planning-economics.pdf',
  },
  {
    id: 'PSC-PLN-634',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Development & Planning',
    post: 'Section Officer / Central Bank & Macro Policy target',
    paper: 'Paper II/III: Economic Development & Planning',
    subject: 'Development Planning',
    topicId: 'PLN-MON',
    topic: 'Open-Economy Macroeconomics & Exchange Rate Regimes',
    subtopicId: 'PLN-MON-07',
    subtopic: 'Mundell–Fleming Trilemma ("Impossible Trinity")',
    question:
      'Why does the **Mundell–Fleming "Impossible Trinity" (Macroeconomic Policy Trilemma)** explain why a country like Nepal (which maintains a fixed exchange rate peg with the Indian Rupee and retains domestic monetary autonomy via NRB) restricts open capital-account convertibility?',
    questionNe:
      'नेपाल (जसले भारतीय रुपैयाँसँग स्थिर विनिमय दर र नेपाल राष्ट्र बैंकमार्फत स्वतन्त्र मौद्रिक नीति राख्छ) ले पुँजी खाता पूर्ण खुला नगर्नुको सैद्धान्तिक कारण **मुन्डेल–फ्लेमिङको "असम्भव त्रिकोण" (Impossible Trinity)** ले कसरी व्याख्या गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'Because central banks are banned from holding foreign exchange reserves',
        textNe: 'केन्द्रीय बैंकलाई विदेशी विनिमय सञ्चिति राख्न प्रतिबन्ध भएकाले',
      },
      {
        key: 'B',
        text: 'Because an economy can simultaneously sustain at most two of three policy pillars: (1) a Fixed Exchange Rate, (2) Free Capital Mobility, and (3) Independent Monetary Policy',
        textNe: 'खुला अर्थतन्त्रले एकैसाथ (१) स्थिर विनिमय दर, (२) पुँजीको स्वतन्त्र आवागमन र (३) स्वतन्त्र मौद्रिक नीति — यी तीनमध्ये बढीमा दुई मात्र कायम राख्न सक्छ, तीनैएकसाथ असम्भव हुन्छन्',
      },
      {
        key: 'C',
        text: 'Because fiscal deficits always reduce nominal exports to zero',
        textNe: 'बजेट घाटाले सधैँ नाममात्र निर्यात शून्य बनाउने भएकाले',
      },
      {
        key: 'D',
        text: 'Because inflation targeting forces immediate dollarization',
        textNe: 'मुद्रास्फीति लक्षित नीतिले तुरुन्त डलरीकरण अनिवार्य गर्ने भएकाले',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Under the Mundell–Fleming Trilemma, if a country maintains both a fixed peg and completely free capital flows, arbitrage forces domestic interest rates to match the anchor country’s rate — surrendering independent monetary policy. Capital controls preserve monetary autonomy alongside a fixed peg.',
    explanationNe:
      'मुन्डेल–फ्लेमिङको त्रिकोण सिद्धान्तअनुसार स्थिर विनिमय दर र स्वतन्त्र मौद्रिक नीति दुवै जोगाउन पुँजी प्रवाह (Capital Mobility) मा नियमन आवश्यक पर्छ; तीनवटै लक्ष्य एकैसाथ हासिल गर्न सकिँदैन।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Open-Economy Macroeconomics & Monetary Policy Reference',
    sourcePath: '/materials/psc-planning-economics.pdf',
  },
  {
    id: 'PSC-PLN-635',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Development & Planning',
    post: 'Section Officer / Monetary Policy target',
    paper: 'Paper II/III: Economic Development & Planning',
    subject: 'Development Planning',
    topicId: 'PLN-MON',
    topic: 'Rules-Based Central Banking',
    subtopicId: 'PLN-MON-08',
    subtopic: 'Taylor Rule & Taylor Principle (Inflation Response Coefficient > 1)',
    question:
      'In central-bank monetary policy design, what does the **Taylor Rule** (including the **Taylor Principle**) prescribe when actual inflation rises by **+1 percentage point** above the central bank’s target?',
    questionNe:
      'केन्द्रीय बैंकको मौद्रिक नीति तर्जुमामा **टेलर नियम (Taylor Rule)** र **टेलर सिद्धान्त** अनुसार वास्तविक मुद्रास्फीति लक्ष्यभन्दा **+१ प्रतिशत बिन्दु** ले बढ्दा नीतिगत ब्याजदर कसरी समायोजन गर्नुपर्छ?',
    options: [
      {
        key: 'A',
        text: 'Raise the nominal policy interest rate by MORE than +1 percentage point (typically ~1.5%) so the real interest rate rises and cools aggregate demand',
        textNe: 'नाममात्र नीतिगत ब्याजदरलाई +१ प्रतिशत बिन्दुभन्दा **बढी** (जस्तै १.५% ले) बढाउनुपर्छ ताकि वास्तविक ब्याजदर उकालो लागी समग्र माग र मुद्रास्फीति नियन्त्रण होस्',
      },
      {
        key: 'B',
        text: 'Cut the nominal policy rate to 0% immediately',
        textNe: 'नाममात्र नीतिगत दर तुरुन्त ०% मा झार्नुपर्छ',
      },
      {
        key: 'C',
        text: 'Raise the nominal policy rate by exactly +0.25 percentage point so the real rate falls',
        textNe: 'वास्तविक ब्याजदर घट्ने गरी केवल +०.२५% मात्र बढाउनुपर्छ',
      },
      {
        key: 'D',
        text: 'Freeze broad money supply (M2) regardless of GDP output gaps',
        textNe: 'कुल उत्पादन अन्तरको वास्ता नगरी मुद्रा प्रदाय स्थिर राख्नुपर्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'John Taylor’s benchmark rule $i = r^* + \\pi + 0.5(\\pi - \\pi^*) + 0.5(y - y^*)$ obeys the **Taylor Principle**: raising nominal $i$ more than one-for-one ($1 + 0.5 = 1.5$) when $\\pi$ rises ensures the real interest rate ($i - \\pi$) actually increases to anchor inflation expectations.',
    explanationNe:
      'टेलर सिद्धान्तअनुसार मुद्रास्फीति १% ले बढ्दा नाममात्र ब्याजदर १% भन्दा बढी (नियममा १.५%) ले बढाए मात्र वास्तविक ब्याजदर बढेर मूल्यवृद्धि नियन्त्रणमा आउँछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Monetary Economics & Central Bank Frameworks',
    sourcePath: '/materials/psc-planning-economics.pdf',
  },
  {
    id: 'PSC-PLN-636',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Development & Planning',
    post: 'Section Officer / Fiscal Policy target',
    paper: 'Paper II/III: Economic Development & Planning',
    subject: 'Development Planning',
    topicId: 'PLN-FIN',
    topic: 'Public Debt & Intertemporal Household Behavior',
    subtopicId: 'PLN-FIN-11',
    subtopic: 'Ricardian Equivalence Proposition',
    question:
      'Under **Ricardian Equivalence** (restated by Robert Barro), why does substituting **government borrowing (debt)** for current **lump-sum taxes** leave national saving and aggregate consumption unchanged?',
    questionNe:
      '**रिकार्डियन समतुल्यता (Ricardian Equivalence)** सिद्धान्तअनुसार वर्तमान करको सट्टा **सरकारी ऋण (Borrowing)** बाट खर्च व्यहोर्दा कुल राष्ट्रिय बचत र उपभोगमा किन परिवर्तन आउँदैन?',
    options: [
      {
        key: 'A',
        text: 'Because foreign central banks automatically forgive sovereign domestic bonds',
        textNe: 'विदेशी केन्द्रीय बैंकहरूले आन्तरिक सरकारी ऋण स्वतः मिनाहा गरिदिने भएकाले',
      },
      {
        key: 'B',
        text: 'Because forward-looking households recognize that today’s debt-financed tax cut implies higher future taxes (with identical present value) to repay principal and interest, so they save the entire tax cut rather than spending it',
        textNe: 'दूरदर्शी घरधुरीहरूले आज ऋण लिएर दिइएको कर छुट भोलि साँवा–ब्याज तिर्न उच्च करका रूपमा आउँछ भन्ने बुझी उक्त कर छुट खर्च नगरी बचत गर्ने हुनाले (निजी बचत वृद्धिले सरकारी बचत घट्दो बराबर पूर्ति गर्दछ)',
      },
      {
        key: 'C',
        text: 'Because households always spend 150% of any tax rebate immediately on imports',
        textNe: 'घरधुरीहरूले कर छुटको १५०% तुरुन्त आयातमा खर्च गर्ने भएकाले',
      },
      {
        key: 'D',
        text: 'Because central banks print zero-inflation fiat banknotes to cover all deficits',
        textNe: 'केन्द्रीय बैंकले शून्य–मुद्रास्फीति नोट छापेर घाटा टार्ने भएकाले',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Ricardian Equivalence holds that under perfect credit markets, infinite/dynastic horizons, and lump-sum taxation, deficit financing merely shifts the *timing* of taxes without altering lifetime wealth: private saving rises one-for-one as public saving falls.',
    explanationNe:
      'रिकार्डियन समतुल्यता अनुसार कर घटाएर ऋण बढाउँदा भविष्यमा उही वर्तमान मूल्य बराबरको कर तिर्नुपर्ने अपेक्षामा नागरिकले अतिरिक्त आय खर्च नगरी बचत गर्दछन्, जसले गर्दा समग्र माग र राष्ट्रिय बचत यथावत् रहन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Macroeconomics & Public Debt Theory',
    sourcePath: '/materials/psc-planning-economics.pdf',
  },
  {
    id: 'PSC-PLN-637',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Development & Planning',
    post: 'Section Officer / Competition & Telecom Regulation target',
    paper: 'Paper II/III: Economic Development & Planning',
    subject: 'Development Planning',
    topicId: 'PLN-ECON',
    topic: 'Market Concentration & Regulatory Metrics',
    subtopicId: 'PLN-ECON-29',
    subtopic: 'Herfindahl–Hirschman Index (HHI = ∑ sᵢ²) Computation & Thresholds',
    question:
      'Suppose a domestic telecom market consists of three operators holding percentage market shares of **50%**, **30%**, and **20%**. Using percentage shares (`0` to `10,000` scale), what is the **Herfindahl–Hirschman Index (HHI)** of this industry?',
    questionNe:
      'यदि कुनै दूरसञ्चार बजारमा तीन सेवा प्रदायकहरूको बजार हिस्सा क्रमशः **५०%**, **३०%** र **२०%** छ भने प्रतिशत आधार (०–१०,००० स्केल) मा उक्त बजारको **हर्फिन्डाल–हर्शम्यान सूचकाङ्क (HHI)** कति हुन्छ?',
    options: [
      { key: 'A', text: '100', textNe: '१००' },
      { key: 'B', text: '2,500', textNe: '२,५००' },
      { key: 'C', text: '3,800', textNe: '३,८००' },
      { key: 'D', text: '10,000', textNe: '१०,०००' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      '$\\text{HHI} = \\sum_{i=1}^n s_i^2 = 50^2 + 30^2 + 20^2 = 2,500 + 900 + 400 = 3,800$ (indicating a highly concentrated market since standard antitrust thresholds treat HHI $> 2,500$ as highly concentrated).',
    explanationNe:
      'सूत्र $\\text{HHI} = \\sum s_i^2$ अनुसार $५०^२ + ३०^२ + २०^२ = २,५०० + ९०० + ४०० = ३,८००$ हुन्छ (२,५०० भन्दा माथि उच्च केन्द्रीकृत बजार मानिन्छ)।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Industrial Organization & Competition Policy Reference',
    sourcePath: '/materials/psc-planning-economics.pdf',
  },
  {
    id: 'PSC-PLN-638',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Development & Planning',
    post: 'Section Officer / Planning Specialist target',
    paper: 'Paper II/III: Economic Development & Planning',
    subject: 'Development Planning',
    topicId: 'PLN-PRJ',
    topic: 'Capital Budgeting & Public Project Appraisal',
    subtopicId: 'PLN-PRJ-04',
    subtopic: 'Why NPV Dominates IRR & Payback Period in Mutually Exclusive Project Ranking',
    question:
      'When evaluating two **mutually exclusive** public capital projects of different scales or non-conventional cash flows (e.g., mid-life decommissioning outlays), why do NPC and multilateral appraisal guidelines prefer **Net Present Value (NPV)** over **Internal Rate of Return (IRR)** and **Payback Period**?',
    questionNe:
      'फरक आकार वा अनियमित नगद प्रवाह भएका दुई **परस्पर अपवर्जी (Mutually Exclusive)** सार्वजनिक आयोजनामध्ये छनोट गर्दा **खुद वर्तमान मूल्य (NPV)** लाई **IRR** र **Payback Period** भन्दा किन श्रेष्ठ मानिन्छ?',
    options: [
      {
        key: 'A',
        text: 'Because Payback Period ignores both time value of money and cash flows after recovery, while IRR suffers from scale blindness (favoring tiny high-% projects) and multiple mathematical roots on sign-reversing cash flows — whereas NPV measures absolute social wealth added',
        textNe: 'Payback Period ले मुद्राको समय–मूल्य र असुलीपछिको लाभ बेवास्ता गर्छ अनि IRR ले सानो स्केलमा उच्च प्रतिशत देखाउने र चिन्ह परिवर्तन हुँदा बहु–उत्तर दिने समस्या हुन्छ, जबकि NPV ले सिधै थपिएको खुद सामाजिक मूल्य नाप्दछ',
      },
      {
        key: 'B',
        text: 'Because NPV ignores the social discount rate completely',
        textNe: 'NPV ले सामाजिक बट्टादर (Discount Rate) पूर्ण रूपमा बेवास्ता गर्ने भएकाले',
      },
      {
        key: 'C',
        text: 'Because IRR is always negative whenever total undiscounted benefits exceed costs',
        textNe: 'कुल लाभ लागतभन्दा बढी हुँदा IRR सधैँ ऋणात्मक हुने भएकाले',
      },
      {
        key: 'D',
        text: 'Because Payback Period maximizes long-term social welfare over 50-year hydropower lives',
        textNe: 'Payback Period ले ५० वर्षे जलविद्युत् आयोजनाको दीर्घकालीन लाभ अधिकतम बनाउने भएकाले',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Discounted cash flow (DCF) theory establishes NPV as the gold-standard criterion for mutually exclusive choices: it avoids IRR’s reinvestment-rate assumption bias, multiple-sign-change roots, and scale insensitivity, while unlike Payback Period it accounts for all discounted lifetime cash flows.',
    explanationNe:
      'NPV ले आयोजनाको सम्पूर्ण आयुभरको बट्टाकृत खुद नगद प्रवाह जोडेर वास्तविक आर्थिक लाभ देखाउँछ, जबकि Payback Period ले असुलीपछिको लाभ छोड्छ र IRR ले आकार (Scale) तथा बहु–चिनह प्रवाहमा भ्रम सिर्जना गर्न सक्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'National Project Bank & Public Investment Appraisal Manual',
    sourcePath: '/materials/psc-planning-economics.pdf',
  },
  {
    id: 'PSC-PLN-639',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Development & Planning',
    post: 'Section Officer / Microeconomic Policy target',
    paper: 'Paper II/III: Economic Development & Planning',
    subject: 'Development Planning',
    topicId: 'PLN-ECON',
    topic: 'Game Theory & Demand Exceptions',
    subtopicId: 'PLN-ECON-30',
    subtopic: 'Nash Equilibrium, Prisoner’s Dilemma & Giffen vs Veblen Goods (Multi-Select)',
    question:
      'Which statements accurately represent core concepts in strategic game theory and demand analysis? (Select all correct options)',
    questionNe:
      'रणनीतिक खेल सिद्धान्त (Game Theory) र माग विश्लेषणका आधारभूत अवधारणाहरू सम्बन्धी तलका कुन–कुन कथनहरू सही छन्? (सही सबै विकल्प छान्नुहोस्)',
    options: [
      {
        key: 'A',
        text: 'In a Nash Equilibrium, no player can improve their payoff by unilaterally changing their own strategy given the strategies chosen by all other players',
        textNe: 'न्याश सन्तुलन (Nash Equilibrium) मा अन्य खेलाडीको रणनीति स्थिर रहँदा कुनै पनि खेलाडीले एकपक्षीय रूपमा रणनीति बदलेर आफ्नो लाभ बढाउन सक्दैन',
      },
      {
        key: 'B',
        text: 'The Prisoner’s Dilemma illustrates how individually rational dominant strategies can yield a collectively suboptimal (Pareto-dominated) outcome compared to cooperation',
        textNe: 'प्रिजनर्स डिलेमा (Prisoner’s Dilemma) ले व्यक्तिगत रूपमा तार्किक रणनीति अपनाउँदा पनि आपसी सहकार्यको तुलनामा सामूहिक रूपमा कमसल परिणाम आउन सक्ने अवस्था देखाउँछ',
      },
      {
        key: 'C',
        text: 'A Giffen good exhibits an upward-sloping demand curve for low-income staples when a strong negative income effect outweighs the substitution effect, whereas a Veblen good reflects conspicuous status consumption',
        textNe: 'गिफेन वस्तुमा आय प्रभाव (Income Effect) ले प्रतिस्थापन प्रभावलाई उछिन्दा मूल्य बढेसँगै माग बढ्छ भने भेब्लेन वस्तुमा सामाजिक प्रतिष्ठा प्रदर्शन (Conspicuous Consumption) का कारण उच्च मूल्यमा माग बढ्छ',
      },
      {
        key: 'D',
        text: 'Every Nash Equilibrium in every game is guaranteed to be Pareto efficient',
        textNe: 'प्रत्येक खेलको प्रत्येक न्याश सन्तुलन अनिवार्य रूपमा प्यारेटो दक्ष (Pareto Efficient) नै हुन्छ',
      },
    ],
    correct_options: ['A', 'B', 'C'],
    is_multi_select: true,
    explanation:
      'Statements A (Nash equilibrium fixed-point stability), B (Prisoner’s Dilemma showing dominant-strategy defection yields a Pareto-inferior outcome — directly disproving D!), and C (Giffen income-effect dominance vs Veblen snob/status demand) are textbook economic truths.',
    explanationNe:
      'न्याश सन्तुलनको परिभाषा (A), प्रिजनर्स डिलेमाको सामूहिक कमसल नतिजा (B — जसले D गलत प्रमाणित गर्छ) र गिफेन/भेब्लेन वस्तुको भेद (C) तीनवटै सही छन्।',
    difficulty: 'Hard',
    marks: 2,
    sourceTitle: 'Microeconomic Theory & Policy Analysis Reference',
    sourcePath: '/materials/psc-planning-economics.pdf',
  },
  {
    id: 'PSC-PLN-640',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & IQ',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Mental Ability',
    subject: 'IQ & Aptitude',
    topicId: 'IQ-NUM',
    topic: 'Recurrence Number Series',
    subtopicId: 'IQ-NUM-19',
    subtopic: 'Linear Doubling Plus Sequential Offset (×2 + n)',
    question:
      'Find the next term in the integer sequence: **5, 11, 24, 51, 106, ?**',
    questionNe:
      'तल दिइएको अङ्क शृङ्खलामा प्रश्नवाचक चिन्ह (?) को स्थानमा आउने उपयुक्त सङ्ख्या छान्नुहोस्: **5, 11, 24, 51, 106, ?**',
    options: [
      { key: 'A', text: '212', textNe: '२१२' },
      { key: 'B', text: '215', textNe: '२१५' },
      { key: 'C', text: '217', textNe: '२१७' },
      { key: 'D', text: '221', textNe: '२२१' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Rule: $a_{n+1} = 2a_n + n$: $5\\times 2 + 1 = 11$, $11\\times 2 + 2 = 24$, $24\\times 2 + 3 = 51$, $51\\times 2 + 4 = 106$, and $106\\times 2 + 5 = 217$.',
    explanationNe:
      'नियम $a_{n+1} = 2a_n + n$ अनुसार: $5\\times 2+1=11$, $11\\times 2+2=24$, $24\\times 2+3=51$, $51\\times 2+4=106$, तसर्थ अर्को पद $106\\times 2+5 = 217$ हुन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC General Mental Ability Test (GMAT) — Number Series',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-641',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability',
    subject: 'IQ & Aptitude',
    topicId: 'IQ-QNT',
    topic: 'Train & Platform Kinematics',
    subtopicId: 'IQ-QNT-22',
    subtopic: 'Computing Platform Length From Speed (km/h to m/s) and Crossing Time',
    question:
      'A **180 m** long express train running at a uniform speed of **72 km/h** completely crosses a railway platform in **25 seconds**. What is the length of the platform?',
    questionNe:
      '**७२ कि.मि./घण्टा** को एकसमान गतिमा गुडिरहेको **१८० मिटर** लामो रेलले एउटा रेलवे प्लेटफर्म **२५ सेकेन्ड** मा पूर्ण रूपमा पार गर्दछ। उक्त प्लेटफर्मको लम्बाइ कति मिटर छ?',
    options: [
      { key: 'A', text: '280 m', textNe: '२८० मि.' },
      { key: 'B', text: '300 m', textNe: '३०० मि.' },
      { key: 'C', text: '320 m', textNe: '३२० मि.' },
      { key: 'D', text: '360 m', textNe: '३६० मि.' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Convert speed: $72 \\text{ km/h} \\times \\frac{5}{18} = 20 \\text{ m/s}$. Total distance covered in 25 s $= 20 \\times 25 = 500$ m (train length + platform length). Thus platform length $= 500 - 180 = 320$ m.',
    explanationNe:
      'रेलको गति $= ७२ \\times (५/१८) = २०$ मि./से.। २५ सेकेन्डमा पार गरेको जम्मा दूरी $= २० \\times २५ = ५००$ मि. (रेल + प्लेटफर्म)। तसर्थ प्लेटफर्मको लम्बाइ $= ५०० - १८० = ३२०$ मि. हुन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC General Mental Ability Test (GMAT) — Speed & Distance',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-642',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability',
    subject: 'IQ & Aptitude',
    topicId: 'IQ-QNT',
    topic: 'Compound Proportion (Chain Rule)',
    subtopicId: 'IQ-QNT-23',
    subtopic: 'Technicians, Days, Daily Hours & Work Units Equivalence',
    question:
      'If **12 technicians** can calibrate **18 telecom relay racks** in **6 days** working **8 hours per day**, how many days will **16 technicians** working **6 hours per day** take to calibrate **24 identical relay racks**?',
    questionNe:
      'यदि **१२ जना प्राविधिक** ले दैनिक **८ घण्टा** काम गरी **६ दिन** मा **१८ वटा टेलिकम रिले र्‍याक** क्यालिब्रेसन गर्न सक्छन् भने, **१६ जना प्राविधिक** ले दैनिक **६ घण्टा** काम गरी त्यस्तै **२४ वटा र्‍याक** तयार गर्न कति दिन लगाउलान्?',
    options: [
      { key: 'A', text: '6 days', textNe: '६ दिन' },
      { key: 'B', text: '8 days', textNe: '८ दिन' },
      { key: 'C', text: '9 days', textNe: '९ दिन' },
      { key: 'D', text: '10 days', textNe: '१० दिन' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'By the chain rule $\\frac{M_1 D_1 H_1}{W_1} = \\frac{M_2 D_2 H_2}{W_2}$: $\\frac{12 \\times 6 \\times 8}{18} = \\frac{16 \\times D_2 \\times 6}{24} \\Rightarrow 32 = 4 D_2 \\Rightarrow D_2 = 8$ days.',
    explanationNe:
      'सूत्र $\\frac{M_1 D_1 H_1}{W_1} = \\frac{M_2 D_2 H_2}{W_2}$ अनुसार $\\frac{१२ \\times ६ \\times ८}{१८} = \\frac{१६ \\times D_2 \\times ६}{२४} \\Rightarrow ३२ = ४ D_2 \\Rightarrow D_2 = ८$ दिन।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC General Mental Ability Test (GMAT) — Work & Proportion',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-643',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability',
    subject: 'IQ & Aptitude',
    topicId: 'IQ-QNT',
    topic: 'Profit & Loss With False Weight',
    subtopicId: 'IQ-QNT-24',
    subtopic: 'Using 800 g Actual Weight While Billing for 1 kg at Cost Price',
    question:
      'A merchant professes to sell grain strictly at cost price, but uses a tampered digital balance that delivers only **800 grams** while displaying **1 kg (1,000 grams)**. What is the merchant’s actual profit percentage?',
    questionNe:
      'एक व्यापारीले क्रयमूल्यमै अन्न बेच्ने दाबी गर्दछन् तर तौलने काँटामा गडबडी गरी **१ कि.ग्रा. (१,००० ग्राम)** को मूल्य लिई जम्मा **८०० ग्राम** मात्र तौलिन्छन् भने उनको वास्तविक नाफा प्रतिशत कति हुन्छ?',
    options: [
      { key: 'A', text: '20%', textNe: '२०%' },
      { key: 'B', text: '22.5%', textNe: '२२.५%' },
      { key: 'C', text: '25%', textNe: '२५%' },
      { key: 'D', text: '30%', textNe: '३०%' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'For every 800 g of grain actually parted with (cost = 800 units), the merchant collects payment for 1,000 g (revenue = 1,000 units). True profit percentage $= \\frac{1000 - 800}{800} \\times 100\\% = \\frac{200}{800} \\times 100\\% = 25\\%$.',
    explanationNe:
      'वास्तविक लागत ८०० ग्राम बराबरको हुँदा १,००० ग्रामको मूल्य असुलिने भएकाले नाफा प्रतिशत $= \\frac{१००० - ८००}{८००} \\times १००\\% = २५\\%$ हुन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC General Mental Ability Test (GMAT) — Commercial Arithmetic',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-644',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability',
    subject: 'IQ & Aptitude',
    topicId: 'IQ-LOG',
    topic: 'Circular Seating Arrangement Logic',
    subtopicId: 'IQ-LOG-12',
    subtopic: 'Six-Person Center-Facing Round Table Deduction',
    question:
      'Six interviewees `P, Q, R, S, T, U` are seated equally spaced around a circular table facing the center: (1) `P` sits directly opposite `S`; (2) `Q` sits immediately to the right of `P`; (3) `U` sits immediately to the left of `S`; (4) `R` sits immediately to the right of `S`. Who sits **immediately between `R` and `P`** (and directly opposite `U`)?',
    questionNe:
      'छ जना अन्तर्वार्तादाता `P, Q, R, S, T, U` वृत्ताकार टेबलको केन्द्रतिर फर्किएर बराबर दूरीमा बसेका छन्: (१) `P` र `S` ठीक आमनेसामने छन्; (२) `Q`, `P` को ठीक दायाँ बसेका छन्; (३) `U`, `S` को ठीक बायाँ बसेका छन्; (४) `R`, `S` को ठीक दायाँ बसेका छन्। त्यसो भए **`R` र `P` को ठीक बीचमा** (र `U` को ठीक सामुन्ने) को बसेका छन्?',
    options: [
      { key: 'A', text: 'Q', textNe: 'Q' },
      { key: 'B', text: 'R', textNe: 'R' },
      { key: 'C', text: 'U', textNe: 'U' },
      { key: 'D', text: 'T', textNe: 'T' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Facing center, let seats `0..5` run counter-clockwise (so `+1` is immediate right). Put `P=0` $\\Rightarrow S=3$. `Q` is right of `P` $\\Rightarrow Q=1$. `U` is left of `S` $\\Rightarrow U=2$. `R` is right of `S` $\\Rightarrow R=4$. The lone remaining seat `5` belongs to **`T`**, who sits directly between `R(4)` and `P(0)` and directly opposite `U(2)`.',
    explanationNe:
      'केन्द्रतिर फर्किँदा `P=0` माने `S=3` विपरीत हुन्छ। `P` को दायाँ `Q=1`, `S` को बायाँ `U=2` र `S` को दायाँ `R=4` बस्दा बाँकी स्थान `5` मा **`T`** पर्दछन्, जो `R` र `P` को बीचमा तथा `U` को ठीक सामुन्ने हुन्छन्।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC General Mental Ability Test (GMAT) — Analytical Puzzles',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-645',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & IQ',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Mental Ability',
    subject: 'IQ & Aptitude',
    topicId: 'IQ-SET',
    topic: 'Two-Set Inclusion–Exclusion Principle',
    subtopicId: 'IQ-SET-04',
    subtopic: 'Training Cohort Intersection From Union Complement',
    question:
      'In a cohort of **120 officers** at Nepal Administrative Staff College, **75** use spreadsheet macros, **60** write SQL queries, and **15** use neither skill. How many officers use **both** spreadsheet macros and SQL?',
    questionNe:
      'नेपाल प्रशासनिक प्रशिक्षण प्रतिष्ठानको **१२० जना अधिकृत** को समूहमा **७५ जना** ले स्प्रेडसिट म्याक्रो प्रयोग गर्छन्, **६० जना** ले SQL क्वेरी लेख्छन् र **१५ जना** ले दुवै प्रयोग गर्दैनन्। त्यसो भए **दुवै** सीप प्रयोग गर्ने अधिकृत कति जना छन्?',
    options: [
      { key: 'A', text: '20', textNe: '२०' },
      { key: 'B', text: '25', textNe: '२५' },
      { key: 'C', text: '30', textNe: '३०' },
      { key: 'D', text: '35', textNe: '३५' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Officers using at least one skill $= 120 - 15 = 105$. By inclusion–exclusion, $|A \\cap B| = |A| + |B| - |A \\cup B| = 75 + 60 - 105 = 30$.',
    explanationNe:
      'कम्तीमा एक सीप प्रयोग गर्ने सङ्ख्या $= १२० - १५ = १०५$। तसर्थ दुवै सीप प्रयोग गर्ने $= ७५ + ६० - १०५ = ३०$ जना हुन्छन्।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC General Mental Ability Test (GMAT) — Venn Sets',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-646',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & IQ',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Mental Ability',
    subject: 'IQ & Aptitude',
    topicId: 'IQ-COD',
    topic: 'Alphabetical Positional Sum Coding',
    subtopicId: 'IQ-COD-10',
    subtopic: 'Computing Numerical Code for RULE Given LAW = 36 and ACT = 24',
    question:
      'In a numerical substitution scheme where **`LAW = 36`** and **`ACT = 24`**, what number encodes **`RULE`**?',
    questionNe:
      'कुनै साङ्केतिक भाषामा **`LAW = 36`** र **`ACT = 24`** लेखिन्छ भने सोही नियमअनुसार **`RULE`** लाई कति लेखिन्छ?',
    options: [
      { key: 'A', text: '52', textNe: '५२' },
      { key: 'B', text: '54', textNe: '५४' },
      { key: 'C', text: '56', textNe: '५६' },
      { key: 'D', text: '60', textNe: '६०' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Using standard A=1, B=2, …, Z=26 positional values: `LAW` $= 12 + 1 + 23 = 36$; `ACT` $= 1 + 3 + 20 = 24$. Hence `RULE` $= 18 + 21 + 12 + 5 = 56$.',
    explanationNe:
      'अङ्ग्रेजी वर्णमालाको क्रमअनुसार (A=1..Z=26): `LAW` $= १२ + १ + २३ = ३६$, `ACT` $= १ + ३ + २० = २४$। तसर्थ `RULE` $= १८ + २१ + १२ + ५ = ५६$ हुन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC General Mental Ability Test (GMAT) — Letter Coding',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-647',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Mental Ability',
    subject: 'IQ & Aptitude',
    topicId: 'IQ-PRB',
    topic: 'Discrete Probability With Two Fair Dice',
    subtopicId: 'IQ-PRB-05',
    subtopic: 'Sum-7, Sum ≤ 4, Identical Primes & Product-Parity Verification (Multi-Select)',
    question:
      'Two fair six-sided dice are rolled simultaneously (36 equally likely outcomes). Which of the following probability statements are mathematically exact? (Select all correct options)',
    questionNe:
      'दुईवटा निष्पक्ष छ–मुखे पासा एकैसाथ फाल्दा (कुल ३६ समान सम्भावित परिणाममध्ये) तलका कुन–कुन प्रायिकता कथनहरू गणितीय रूपमा सटिक छन्? (सही सबै विकल्प छान्नुहोस्)',
    options: [
      { key: 'A', text: 'P(sum equals 7) = 1/6', textNe: 'योगफल ७ आउने प्रायिकता = १/६' },
      { key: 'B', text: 'P(sum ≤ 4) = 1/6', textNe: 'योगफल ४ वा सोभन्दा कम आउने प्रायिकता = १/६' },
      { key: 'C', text: 'P(both dice show the exact same prime number) = 1/12', textNe: 'दुवै पासामा एउटै अभाज्य अङ्क पर्ने प्रायिकता = १/१२' },
      { key: 'D', text: 'P(product of the two faces is odd) = 1/2', textNe: 'दुवै पासाको अङ्कको गुणनफल बिजोर आउने प्रायिकता = १/२' },
    ],
    correct_options: ['A', 'B', 'C'],
    is_multi_select: true,
    explanation:
      'Sum=7 occurs 6 ways (`1+6..6+1`), giving $6/36 = 1/6$ (A true). Sum $\\le 4$ occurs in $(1,1), (1,2), (2,1), (1,3), (2,2), (3,1) = 6/36 = 1/6$ (B true). Identical primes $(2,2),(3,3),(5,5) = 3/36 = 1/12$ (C true). Product is odd ONLY when both dice are odd ($\\{1,3,5\\} \\times \\{1,3,5\\} = 9/36 = 1/4$), not $1/2$ (D false).',
    explanationNe:
      'योगफल ७ हुने ६ परिणाम ($६/३६ = १/६$, A सही), योगफल $\\le ४$ हुने ६ परिणाम ($६/३६ = १/६$, B सही) र एउटै अभाज्य जोडी $(2,2),(3,3),(5,5)$ ३ परिणाम ($३/३६ = १/१२$, C सही) छन्। तर गुणनफल बिजोर हुन दुवै पासा बिजोर हुनुपर्ने हुँदा प्रायिकता $९/३६ = १/४$ मात्र हुन्छ (D गलत)।',
    difficulty: 'Hard',
    marks: 2,
    sourceTitle: 'PSC General Mental Ability Test (GMAT) — Probability',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
];
