import type { QuizQuestion } from '../../types/assessment';

const COMP_TECH_PHASE2_PDF =
  'https://psc.gov.np/site_uploads/course/20231110070338654dd5cad73731.pdf';

export const EXTRA_BATCH2_CURRENT_AFFAIRS_QUESTIONS: QuizQuestion[] = [
  {
    id: 'PSC-CA-532',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-NAT',
    topic: 'Poverty & Living Standards',
    subtopicId: 'CA-NAT-02',
    subtopic: 'NLSS-IV Rural vs Urban Poverty & MPI',
    question:
      'In NSO’s NLSS-IV Report, how do Rural and Urban poverty rates compare around the 20.27% national average, and what is Nepal’s baseline Multidimensional Poverty Index (MPI) incidence?',
    questionNe:
      'राष्ट्रिय तथ्याङ्क कार्यालयको NLSS-IV प्रतिवेदनअनुसार २०.२७% राष्ट्रिय गरिबी दरमध्ये ग्रामीण र सहरी गरिबी दर कति-कति रहेको छ र नेपालको बहुआयामिक गरिबी (MPI) को आधारदर कति छ?',
    options: [
      {
        key: 'A',
        text: 'Rural poverty 24.66%, Urban poverty 18.34%, and MPI baseline 17.4%',
        textNe: 'ग्रामीण २४.६६%, सहरी १८.३४% र बहुआयामिक गरिबी (MPI) १७.४%',
      },
      {
        key: 'B',
        text: 'Rural poverty 10.2%, Urban poverty 28.5%, and MPI baseline 5.0%',
        textNe: 'ग्रामीण १०.२%, सहरी २८.५% र MPI ५.०%',
      },
      {
        key: 'C',
        text: 'Rural poverty 45.0%, Urban poverty 4.0%, and MPI baseline 32.0%',
        textNe: 'ग्रामीण ४५.०%, सहरी ४.०% र MPI ३२.०%',
      },
      {
        key: 'D',
        text: 'Rural and Urban poverty are identical at 20.27% and MPI is 25.0%',
        textNe: 'ग्रामीण र सहरी दुवै २०.२७% र MPI २५.०%',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'NLSS-IV highlights persistent spatial disparity: rural poverty (24.66%) remains significantly above urban poverty (18.34%), while Nepal’s Multidimensional Poverty Index (MPI) stands at 17.4% (targeted to fall toward 11.5% in the 16th Plan).',
    explanationNe:
      'NLSS-IV ले ग्रामीण क्षेत्रमा २४.६६% र सहरी क्षेत्रमा १८.३४% गरिबी रहेको तथा नेपालको बहुआयामिक गरिबी दर १७.४% रहेको देखाएको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Nepal Living Standards Survey IV (NLSS-IV 2022/23)',
    sourcePath: '/materials/nso-nlss-iv-report.pdf',
  },
  {
    id: 'PSC-CA-533',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-ECON',
    topic: 'Monetary Policy & Central Banking',
    subtopicId: 'CA-ECON-02',
    subtopic: 'External Reserve Adequacy',
    question:
      'Under NRB Monetary Policy FY 2083/84 external-sector stability benchmarks, what minimum floor of prospective merchandise and service imports is Nepal Rastra Bank committed to maintaining in gross foreign exchange reserves?',
    questionNe:
      'नेपाल राष्ट्र बैंकको आ.व. २०८३/८४ को मौद्रिक नीतिले बाह्य क्षेत्र स्थायित्व कायम राख्न कम्तीमा कति महिनाको वस्तु तथा सेवा आयात धान्न पुग्ने विदेशी विनिमय सञ्चिति कायम राख्ने लक्ष्य लिएको छ?',
    options: [
      { key: 'A', text: 'At least 3 months', textNe: 'कम्तीमा ३ महिना' },
      { key: 'B', text: 'At least 7 months', textNe: 'कम्तीमा ७ महिना' },
      { key: 'C', text: 'At least 18 months', textNe: 'कम्तीमा १८ महिना' },
      { key: 'D', text: 'At least 24 months', textNe: 'कम्तीमा २४ महिना' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'NRB Monetary Policy anchors external-sector resilience by maintaining gross foreign exchange reserves sufficient to cover at least 7 months of prospective merchandise and services imports.',
    explanationNe:
      'नेपाल राष्ट्र बैंकले बाह्य क्षेत्र सन्तुलनका लागि कम्तीमा ७ महिनाको वस्तु तथा सेवा आयात धान्न पर्याप्त विदेशी विनिमय सञ्चिति कायम राख्ने नीतिगत लक्ष्य राख्दछ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'NRB Monetary Policy FY 2083/84 — Nepal Rastra Bank',
    sourcePath: '/materials/nrb-monetary-policy-2083-84.pdf',
  },
  {
    id: 'PSC-CA-534',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-ECON',
    topic: 'Federal Budget & Economic Survey',
    subtopicId: 'CA-ECON-01',
    subtopic: 'Appropriation Act vs Economic Act',
    question:
      'Among Nepal’s annual parliamentary budget bills, which statute specifically authorizes changes to income tax brackets, VAT exemptions, and customs tariffs for the fiscal year?',
    questionNe:
      'नेपालको वार्षिक बजेट प्रक्रियामा आयकरका दर, मूल्य अभिवृद्धि कर (VAT) छुट र भन्सार महसुलका दरहरू निर्धारण तथा संशोधन गर्ने मुख्य ऐन कुन हो?',
    options: [
      { key: 'A', text: 'Economic/Finance Act (आर्थिक ऐन)', textNe: 'आर्थिक ऐन (Finance Act)' },
      { key: 'B', text: 'Appropriation Act (विनियोजन ऐन)', textNe: 'विनियोजन ऐन (Appropriation Act)' },
      { key: 'C', text: 'Audit Act, 2075', textNe: 'लेखापरीक्षण ऐन, २०७५' },
      { key: 'D', text: 'Public Procurement Act, 2063', textNe: 'सार्वजनिक खरिद ऐन, २०६३' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'In Nepal’s annual budget cycle, the Economic/Finance Act (आर्थिक ऐन) sets taxation, fee, and customs policies, whereas the Appropriation Act (विनियोजन ऐन) authorizes public expenditures from the Federal Consolidated Fund.',
    explanationNe:
      'बजेटसँगै पारित हुने आर्थिक ऐनले कर तथा राजस्वका दरहरू निर्धारण गर्दछ भने विनियोजन ऐनले सङ्घीय सञ्चित कोषबाट खर्च गर्ने अख्तियारी दिन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Federal Budget & Economic Act FY 2083/84 — MoF',
    sourcePath: '/materials/budget-speech-2083-84.pdf',
  },
  {
    id: 'PSC-CA-535',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-GOV',
    topic: 'Integrity, AML & Governance',
    subtopicId: 'CA-GOV-07',
    subtopic: 'FIU-Nepal & AML Act 2064',
    question:
      'Which autonomous intelligence unit housed within Nepal Rastra Bank receives Suspicious Transaction Reports (STRs) and Threshold Transaction Reports (TTRs) under the Money Laundering Prevention Act, 2064?',
    questionNe:
      'सम्पत्ति शुद्धीकरण निवारण ऐन, २०६४ बमोजिम शङ्कास्पद वित्तीय कारोबार (STR) र सीमा कारोबार (TTR) को विवरण सङ्कलन तथा विश्लेषण गर्ने नेपाल राष्ट्र बैंकभित्रको स्वायत्त एकाइ कुन हो?',
    options: [
      { key: 'A', text: 'Financial Information Unit (FIU-Nepal)', textNe: 'वित्तीय जानकारी इकाइ (FIU-Nepal)' },
      { key: 'B', text: 'Department of Customs', textNe: 'भन्सार विभाग' },
      { key: 'C', text: 'Public Debt Management Office', textNe: 'सार्वजनिक ऋण व्यवस्थापन कार्यालय' },
      { key: 'D', text: 'Company Registrar Office', textNe: 'कम्पनी रजिष्ट्रारको कार्यालय' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'FIU-Nepal, established under Section 9 of the Asset (Money) Laundering Prevention Act, 2064, serves as Nepal’s national agency for collecting and analyzing STRs/TTRs from banks, cooperatives, insurers, and real estate/precious-metal reporting entities.',
    explanationNe:
      'सम्पत्ति शुद्धीकरण निवारण ऐन, २०६४ को दफा ९ अन्तर्गत गठित वित्तीय जानकारी इकाइ (FIU-Nepal) ले शङ्कास्पद कारोबारको वित्तीय गुप्तचरी विश्लेषण गरी अनुसन्धान निकायलाई पठाउँछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'CIAA 35th Report & Asset Laundering Prevention Act 2064',
    sourcePath: '/materials/ciaa-35th-report.pdf',
  },
  {
    id: 'PSC-CA-536',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-GOV',
    topic: 'Integrity & CIAA',
    subtopicId: 'CA-GOV-02',
    subtopic: 'CIAA Three-Pronged Strategy',
    question:
      'Which three complementary strategic pillars guide the Commission for the Investigation of Abuse of Authority (CIAA) in combating public-sector corruption in Nepal?',
    questionNe:
      'अख्तियार दुरुपयोग अनुसन्धान आयोग (CIAA) ले भ्रष्टाचार नियन्त्रणका लागि अवलम्बन गरेको त्रिपक्षीय (तीनखम्बे) रणनीति कुन-कुन हुन्?',
    options: [
      {
        key: 'A',
        text: 'Curative (दण्डात्मक), Preventive (निरोधात्मक), and Promotional (प्रवर्द्धनात्मक)',
        textNe: 'दण्डात्मक, निरोधात्मक र प्रवर्द्धनात्मक रणनीति',
      },
      {
        key: 'B',
        text: 'Monetary, Fiscal, and Customs',
        textNe: 'मौद्रिक, वित्तीय र भन्सार',
      },
      {
        key: 'C',
        text: 'Legislative, Judicial, and Military',
        textNe: 'विधायिकी, न्यायिक र सैन्य',
      },
      {
        key: 'D',
        text: 'Privatization, Deregulation, and Subsidy',
        textNe: 'निजीकरण, अविनियमन र अनुदान',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'CIAA operates a three-pronged institutional strategy combining Curative (investigation & Special Court prosecution), Preventive (policy advisories & e-GP/procurement alerts), and Promotional (civic integrity education & citizen outreach).',
    explanationNe:
      'अख्तियार दुरुपयोग अनुसन्धान आयोगले दण्डात्मक (अनुसन्धान र अभियोजन), निरोधात्मक (नीतिगत सुझाव र सुधार) र प्रवर्द्धनात्मक (सचेतना र नैतिक शिक्षा) तीनखम्बे रणनीति लागू गर्दै आएको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: '35th Annual Report of CIAA Nepal',
    sourcePath: '/materials/ciaa-35th-report.pdf',
  },
  {
    id: 'PSC-CA-537',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-INTL',
    topic: 'LDC Graduation & Trade Diplomacy',
    subtopicId: 'CA-INTL-05',
    subtopic: 'WTO TRIPS & LDC Exit',
    question:
      'Which intellectual property transition challenge does Nepal face upon graduating from Least Developed Country (LDC) status on November 24, 2026 under WTO rules?',
    questionNe:
      'सन् २०२६ नोभेम्बर २४ मा अतिकम विकसित मुलुक (LDC) बाट स्तरोन्नति भएसँगै विश्व व्यापार सङ्गठन (WTO) को नियमअन्तर्गत नेपालले बौद्धिक सम्पत्ति क्षेत्रमा कुन प्रमुख संक्रमणकालीन चुनौती सामना गर्नुपर्दछ?',
    options: [
      {
        key: 'A',
        text: 'Phase-out of the LDC-specific TRIPS pharmaceutical patent transition exemption',
        textNe: 'औषधिजन्य प्याटेन्टमा LDC हरूले पाइरहेको TRIPS छुट अवधि समाप्त भई पेटेन्ट दायित्व सुरु हुनु',
      },
      {
        key: 'B',
        text: 'Loss of membership in the United Nations Security Council',
        textNe: 'संयुक्त राष्ट्रसंघीय सुरक्षा परिषद्को स्थायी सदस्यता गुम्नु',
      },
      {
        key: 'C',
        text: 'Mandatory currency replacement of the Nepalese Rupee',
        textNe: 'नेपाली रुपैयाँ अनिवार्य विस्थापन गरिनु',
      },
      {
        key: 'D',
        text: 'Closure of international air corridors',
        textNe: 'अन्तर्राष्ट्रिय हवाई मार्ग बन्द गरिनु',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Under WTO TRIPS Article 66.1, LDCs enjoy an extended pharmaceutical patent transition waiver (until 2033 while LDC). Graduating removes automatic LDC eligibility, prompting Nepal’s Smooth Transition Strategy to support domestic pharma competitiveness and Compulsory Licensing safeguards.',
    explanationNe:
      'LDC स्तरोन्नतिपछि WTO TRIPS अन्तर्गत औषधि उत्पादनमा पाइरहेको पेटेन्ट छुट सुविधा समाप्त हुने हुँदा स्वदेशी औषधि उद्योगको प्रतिस्पर्धी क्षमता र कानुनी सुरक्षा तयारी आवश्यक मानिएको छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Smooth Transition Strategy (STS) — NPC & MoICS',
    sourcePath: '/materials/sixteenth-plan-2081-86.pdf',
  },
  {
    id: 'PSC-CA-538',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-NAT',
    topic: 'Pride Projects & Aviation',
    subtopicId: 'CA-NAT-05',
    subtopic: 'International Airports & Hydropower',
    question:
      'Which two newly operational international airports outside Kathmandu Valley were constructed under Nepal’s National Pride Projects alongside Tribhuvan International Airport?',
    questionNe:
      'त्रिभुवन अन्तर्राष्ट्रिय विमानस्थल बाहेक नेपालका राष्ट्रिय गौरवका आयोजनाअन्तर्गत निर्माण भई सञ्चालनमा आएका दुई क्षेत्रीय अन्तर्राष्ट्रिय विमानस्थल कुन-कुन हुन्?',
    options: [
      {
        key: 'A',
        text: 'Gautam Buddha International Airport (Bhairahawa) and Pokhara Regional International Airport (Pokhara)',
        textNe: 'गौतमबुद्ध अन्तर्राष्ट्रिय विमानस्थल (भैरहवा) र पोखरा क्षेत्रीय अन्तर्राष्ट्रिय विमानस्थल (पोखरा)',
      },
      {
        key: 'B',
        text: 'Biratnagar Airport and Janakpur Airport',
        textNe: 'विराटनगर र जनकपुर विमानस्थल',
      },
      {
        key: 'C',
        text: 'Nepalgunj Airport and Dhangadhi Airport',
        textNe: 'नेपालगन्ज र धनगढी विमानस्थल',
      },
      {
        key: 'D',
        text: 'Lukla Airport and Simikot Airport',
        textNe: 'लुक्ला र सिमिकोट विमानस्थल',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Gautam Buddha International Airport (Bhairahawa, Rupandehi) and Pokhara International Airport (Kaski) expanded Nepal’s international aviation gateways alongside TIA.',
    explanationNe:
      'भैरहवास्थित गौतमबुद्ध अन्तर्राष्ट्रिय विमानस्थल र कास्कीस्थित पोखरा क्षेत्रीय अन्तर्राष्ट्रिय विमानस्थल राष्ट्रिय गौरवका आयोजनाअन्तर्गत निर्मित अन्तर्राष्ट्रिय विमानस्थल हुन्।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Nepal Parichaya 14th Edition (2083 BS) — DoIB',
    sourcePath: '/materials/nepal-parichaya-2083.pdf',
  },
  {
    id: 'PSC-CA-539',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-NAT',
    topic: 'Demography & National Accounts',
    subtopicId: 'CA-NAT-06',
    subtopic: 'Census 2078 TFR & Urbanization',
    question:
      'According to National Census 2078 analytical monographs, what milestone did Nepal’s Total Fertility Rate (TFR) and municipal urban population share reach?',
    questionNe:
      'राष्ट्रिय जनगणना २०७८ को जनसांख्यिक विश्लेषणअनुसार नेपालको कुल प्रजनन दर (TFR) र नगरपालिकामा बसोबास गर्ने सहरी जनसङ्ख्याको अनुपात कति पुगेको छ?',
    options: [
      {
        key: 'A',
        text: 'Total Fertility Rate dropped to 1.94 (below 2.1 replacement); urban municipal population share reached ~66.2%',
        textNe: 'कुल प्रजनन दर (TFR) घटेर १.९४ र सहरी (नगरपालिका) जनसङ्ख्या करिब ६६.२% पुगेको',
      },
      {
        key: 'B',
        text: 'TFR rose to 4.5 and urban population stayed at 17%',
        textNe: 'प्रजनन दर ४.५ र सहरी जनसङ्ख्या १७%',
      },
      {
        key: 'C',
        text: 'TFR at 3.2 and urban population at 35%',
        textNe: 'प्रजनन दर ३.२ र सहरी जनसङ्ख्या ३५%',
      },
      {
        key: 'D',
        text: 'TFR at 1.0 and urban population at 90%',
        textNe: 'प्रजनन दर १.० र सहरी जनसङ्ख्या ९०%',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Census 2078 confirmed Nepal’s demographic transition: TFR dropped to 1.94 children per woman (below replacement rate 2.1), while municipal reclassification pushed nominal urban residence to 66.2%.',
    explanationNe:
      'जनगणना २०७८ ले कुल प्रजनन दर १.९४ मा झरेको (प्रतिस्थापन दर २.१ भन्दा कम) र नगरपालिकामा बसोबास गर्ने जनसङ्ख्या ६६.२% पुगेको तथ्य देखाएको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'National Census 2078 Monograph — NSO',
    sourcePath: '/materials/nso-census-2078.pdf',
  },
  {
    id: 'PSC-CA-540',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-INTL',
    topic: 'Regional & Multilateral Organizations',
    subtopicId: 'CA-INTL-06',
    subtopic: 'UN Membership & Peacekeeping',
    question:
      'In which year was Nepal admitted as a member of the United Nations (UN), and what notable role does Nepal consistently play in UN Peacekeeping (Blue Helmets)?',
    questionNe:
      'नेपाल कुन मितिमा संयुक्त राष्ट्रसंघ (UN) को सदस्य बनेको हो र संयुक्त राष्ट्रसंघीय शान्ति स्थापना कार्यमा नेपालको प्रमुख भूमिका के रहेको छ?',
    options: [
      {
        key: 'A',
        text: 'Admitted on December 14, 1955; consistently ranks among the top 1–2 largest troop and police contributing countries globally',
        textNe: 'सन् १९५५ डिसेम्बर १४ मा सदस्य; विश्वमै सर्वाधिक शान्ति सैनिक र प्रहरी पठाउने अग्रणी राष्ट्र (शीर्ष १–२ भित्र)',
      },
      {
        key: 'B',
        text: 'Admitted in 1945 as a veto-holding P5 member',
        textNe: 'सन् १९४५ मा भिटो शक्ति सहितको संस्थापक सदस्य',
      },
      {
        key: 'C',
        text: 'Admitted in 1975 and prohibited from overseas peacekeeping missions',
        textNe: 'सन् १९७५ मा सदस्य र शान्ति मिसनमा सहभागी नहुने',
      },
      {
        key: 'D',
        text: 'Admitted in 1990 with observer-only status',
        textNe: 'सन् १९९० मा पर्यवेक्षक मात्र',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Nepal joined the United Nations on December 14, 1955 and has served in UN peacekeeping since 1958 (Lebanon), today ranking as the world’s #1 / top-tier troop and police contributor (including strong female peacekeeper participation).',
    explanationNe:
      'नेपाल सन् १९५५ डिसेम्बर १४ मा संयुक्त राष्ट्रसंघको सदस्य बनेको हो र सन् १९५८ देखि शान्ति सेना पठाउँदै हाल विश्वकै प्रमुख शान्ति सैनिक योगदानकर्ता राष्ट्रका रूपमा रहेको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Report on Nepal’s Foreign Affairs — MoFA',
    sourcePath: '/materials/mofa-annual-report.pdf',
  },
  {
    id: 'PSC-CA-541',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-NAT',
    topic: 'Statistics & Legal Frameworks',
    subtopicId: 'CA-NAT-07',
    subtopic: 'Statistics Act 2079 & NSO',
    question:
      'Under the Statistics Act, 2079, the former Central Bureau of Statistics (CBS) was upgraded and renamed to which apex federal statistical authority under the Office of the Prime Minister and Council of Ministers?',
    questionNe:
      'तथ्याङ्क ऐन, २०७९ लागू भएपछि साविकको केन्द्रीय तथ्याङ्क विभाग (CBS) स्तरोन्नति भई प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालयअन्तर्गत कुन निकायमा रूपान्तरण भएको छ?',
    options: [
      { key: 'A', text: 'National Statistics Office (NSO / राष्ट्रिय तथ्याङ्क कार्यालय)', textNe: 'राष्ट्रिय तथ्याङ्क कार्यालय (NSO)' },
      { key: 'B', text: 'National Fiscal Bureau', textNe: 'राष्ट्रिय वित्तीय ब्युरो' },
      { key: 'C', text: 'Central Census Authority of Home Ministry', textNe: 'गृह जनगणना विभाग' },
      { key: 'D', text: 'Department of National Accounts under NRB', textNe: 'राष्ट्र बैंक लेखा विभाग' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'The Statistics Act, 2079 (effective Kartik 2079 BS) replaced the Statistics Act, 2015 and transformed CBS into the National Statistics Office (NSO) headed by the Chief Statistician.',
    explanationNe:
      'तथ्याङ्क ऐन, २०७९ ले साविकको केन्द्रीय तथ्याङ्क विभागलाई प्रमुख तथ्याङ्क अधिकारी नेतृत्वको "राष्ट्रिय तथ्याङ्क कार्यालय (NSO)" मा रूपान्तरण गरेको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'National Statistics Office (NSO) — Official Brief',
    sourcePath: '/materials/nso-nepal-in-figures-2082.pdf',
  },
  {
    id: 'PSC-CA-542',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-ECON',
    topic: 'Monitoring, Evaluation & Planning',
    subtopicId: 'CA-ECON-04',
    subtopic: 'M&E Act 2080 & NPC PDNA',
    question:
      'What landmark statutory law enacted in 2080 BS institutionalizes outcome-based tracking of national plans, National Pride Projects, and public policies across Nepal’s planning system?',
    questionNe:
      'नेपालका आवधिक योजना, राष्ट्रिय गौरवका आयोजना र सार्वजनिक नीतिहरूको नतिजामुखी अनुगमन तथा मूल्याङ्कनलाई कानुनी रूपमा संस्थागत गर्न वि.सं. २०८० मा जारी गरिएको ऐन कुन हो?',
    options: [
      { key: 'A', text: 'Monitoring and Evaluation Act, 2080 (अनुगमन तथा मूल्याङ्कन ऐन, २०८०)', textNe: 'अनुगमन तथा मूल्याङ्कन ऐन, २०८०' },
      { key: 'B', text: 'Civil Code, 2074', textNe: 'मुलुकी देवानी संहिता, २०७४' },
      { key: 'C', text: 'Labour Act, 2074', textNe: 'श्रम ऐन, २०७४' },
      { key: 'D', text: 'Electronic Transactions Act, 2063', textNe: 'विद्युतीय कारोबार ऐन, २०६३' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'The Monitoring and Evaluation Act, 2080 mandates structured baseline, output, outcome, and impact evaluations across federal development programs, empowering NPC and ministerial M&E units.',
    explanationNe:
      'अनुगमन तथा मूल्याङ्कन ऐन, २०८० ले विकास आयोजना तथा सार्वजनिक नीतिको नतिजा र प्रभाव मूल्याङ्कनलाई बाध्यकारी कानुनी स्वरूप प्रदान गरेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'MTEF & NPC Governance Brief',
    sourcePath: '/materials/sixteenth-plan-2081-86.pdf',
  },
  {
    id: 'PSC-CA-543',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-NAT',
    topic: 'Disaster Resilience & Reconstruction',
    subtopicId: 'CA-NAT-08',
    subtopic: 'PDNA & Build Back Better',
    question:
      'What does the acronym PDNA stand for in disaster risk reduction and post-disaster recovery frameworks prepared by Nepal’s National Planning Commission (NPC)?',
    questionNe:
      'विपद्पछिको पुनर्निर्माण तथा आर्थिक क्षतिको आकलन गर्न राष्ट्रिय योजना आयोगले तयार पार्ने "PDNA" को पूरा रूप के हो?',
    options: [
      { key: 'A', text: 'Post-Disaster Needs Assessment', textNe: 'Post-Disaster Needs Assessment (विपद्पश्चात्‌को आवश्यकता आकलन)' },
      { key: 'B', text: 'Public Debt Net Allocation', textNe: 'Public Debt Net Allocation' },
      { key: 'C', text: 'Provincial Digital Network Architecture', textNe: 'Provincial Digital Network Architecture' },
      { key: 'D', text: 'Primary Development National Account', textNe: 'Primary Development National Account' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'PDNA (Post-Disaster Needs Assessment) quantifies physical damage, economic losses, and "Build Back Better" recovery financing needs across housing, infrastructure, agriculture, and social sectors.',
    explanationNe:
      'PDNA (Post-Disaster Needs Assessment) ले विपद्पछिको भौतिक क्षति, आर्थिक नोक्सानी र "Build Back Better" पुनर्निर्माण लागत आकलन गर्दछ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'NPC PDNA Summary Framework',
    sourcePath: '/materials/npc-pdna-summary.pdf',
  },
  {
    id: 'PSC-CA-544',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-AWD',
    topic: 'Honors, Sports & Literature GK',
    subtopicId: 'CA-AWD-02',
    subtopic: 'SAARC & Regional Milestones',
    question:
      'Where is the Permanent Secretariat of SAARC located, and which country joined as its 8th and newest member at the 14th SAARC Summit (2007)?',
    questionNe:
      'सार्क (SAARC) को स्थायी सचिवालय कहाँ रहेको छ र १४ औँ सार्क शिखर सम्मेलन (२००७) बाट सार्कको आठौँ तथा कान्छो सदस्यका रूपमा कुन देश आबद्ध भएको हो?',
    options: [
      {
        key: 'A',
        text: 'Kathmandu (Nepal); Afghanistan joined as the 8th member',
        textNe: 'काठमाडौँ (नेपाल); अफगानिस्तान आठौँ सदस्य राष्ट्र',
      },
      {
        key: 'B',
        text: 'Dhaka (Bangladesh); Myanmar joined as the 8th member',
        textNe: 'ढाका (बङ्गलादेश); म्यानमार आठौँ सदस्य',
      },
      {
        key: 'C',
        text: 'Colombo (Sri Lanka); Maldives joined as the 8th member',
        textNe: 'कोलम्बो (श्रीलङ्का); माल्दिभ्स आठौँ सदस्य',
      },
      {
        key: 'D',
        text: 'New Delhi (India); Bhutan joined as the 8th member',
        textNe: 'नयाँ दिल्ली (भारत); भुटान आठौँ सदस्य',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Founded on December 8, 1985 in Dhaka with 7 members, SAARC established its Permanent Secretariat in Kathmandu (inaugurated Jan 16, 1987) and admitted Afghanistan as its 8th member in April 2007.',
    explanationNe:
      'सन् १९८५ डिसेम्बर ८ मा स्थापित सार्कको स्थायी सचिवालय काठमाडौँमा छ र सन् २००७ मा अफगानिस्तान आठौँ सदस्यका रूपमा जोडिएको हो।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Nepal Parichaya 14th Edition & MoFA Foreign Affairs Report',
    sourcePath: '/materials/mofa-annual-report.pdf',
  },
  {
    id: 'PSC-CA-545',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-NAT',
    topic: 'Clean Energy & Hydropower Milestones',
    subtopicId: 'CA-NAT-09',
    subtopic: 'Upper Tamakoshi & Power Grid',
    question:
      'With an installed capacity of 456 MW in Dolakha district funded completely through domestic Nepali capital, which hydropower plant stands as Nepal’s largest domestically financed hydroelectric project?',
    questionNe:
      'दोलखा जिल्लामा पूर्णतः स्वदेशी पुँजीमा निर्माण भएको ४५६ मेगावाट क्षमताको नेपालको सबैभन्दा ठुलो स्वदेशी लगानीको जलविद्युत् आयोजना कुन हो?',
    options: [
      { key: 'A', text: 'Upper Tamakoshi Hydropower Project (माथिल्लो तामाकोशी)', textNe: 'माथिल्लो तामाकोशी जलविद्युत् आयोजना (४५६ मेगावाट)' },
      { key: 'B', text: 'Kali Gandaki A (144 MW)', textNe: 'कालीगण्डकी ए (१४४ मेगावाट)' },
      { key: 'C', text: 'Middle Marsyangdi (70 MW)', textNe: 'मध्य मर्स्याङ्दी (७० मेगावाट)' },
      { key: 'D', text: 'Kulekhani I (60 MW)', textNe: 'कुलेखानी प्रथम (६० मेगावाट)' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Upper Tamakoshi (456 MW, Dolakha)—financed entirely by Nepali institutions (NEA, EPF, Citizen Investment Trust, NTC, Rastriya Beema) and citizens—is a National Pride Project and milestone for Nepal’s energy self-reliance.',
    explanationNe:
      'दोलखास्थित ४५६ मेगावाटको माथिल्लो तामाकोशी जलविद्युत् आयोजना पूर्ण स्वदेशी लगानीमा निर्मित राष्ट्रिय गौरवको प्रमुख ऊर्जा आयोजना हो।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Nepal Parichaya 14th Edition (2083 BS) — DoIB',
    sourcePath: '/materials/nepal-parichaya-2083.pdf',
  },
  {
    id: 'PSC-CA-546',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-GOV',
    topic: 'Digital Public Infrastructure',
    subtopicId: 'CA-GOV-08',
    subtopic: 'Retail Digital Payments & National ID',
    question:
      'Which transformative digital infrastructure initiatives in Nepal directly advance financial inclusion and paperless identity verification? (Select all correct options)',
    questionNe:
      'नेपालमा वित्तीय समावेशीकरण तथा कागजरहित डिजिटल पहिचान प्रमाणीकरणलाई अघि बढाउने प्रमुख डिजिटल सार्वजनिक पूर्वाधार पहलहरू कुन-कुन हुन्? (सही सबै विकल्प छान्नुहोस्)',
    options: [
      {
        key: 'A',
        text: 'National Identity Card (राष्ट्रिय परिचयपत्र) biometric registry linked to civil and social-security records',
        textNe: 'बायोमेट्रिक प्रणालीमा आधारित राष्ट्रिय परिचयपत्र (National ID)',
      },
      {
        key: 'B',
        text: 'NepalPAY QR / National Payment Switch (NPS) interoperability regulated by Nepal Rastra Bank',
        textNe: 'नेपाल राष्ट्र बैंकको नियमनमा National Payment Switch र अन्तरसञ्चालनयोग्य QR भुक्तानी',
      },
      {
        key: 'C',
        text: 'Nagarik App single-window access connecting PAN, Passport, Driving License, and Citizenship records',
        textNe: 'प्यान, राहदानी, सवारी चालक अनुमतिपत्र र नागरिकता जोड्ने नागरिक एप (Nagarik App)',
      },
      {
        key: 'D',
        text: 'Prohibiting interbank electronic fund transfers under NRB directives',
        textNe: 'अन्तरबैंक विद्युतीय रकमान्तरमा राष्ट्र बैंकद्वारा पूर्ण प्रतिबन्ध',
      },
    ],
    correct_options: ['A', 'B', 'C'],
    is_multi_select: true,
    explanation:
      'National ID, National Payment Switch/QR interoperability, and Nagarik App (A, B, C) are core pillars of Nepal’s Digital Public Infrastructure; NRB actively promotes, not prohibits, electronic fund transfers (D).',
    explanationNe:
      'राष्ट्रिय परिचयपत्र, National Payment Switch/QR र नागरिक एप नेपालका प्रमुख डिजिटल सार्वजनिक पूर्वाधार हुन्; राष्ट्र बैंकले विद्युतीय भुक्तानीलाई प्रवर्द्धन गर्दछ।',
    difficulty: 'Easy',
    marks: 2,
    sourceTitle: 'NRB Payment Systems & Digital Nepal Brief',
    sourcePath: '/materials/nrb-monetary-policy-2083-84.pdf',
  },
];

export const EXTRA_BATCH2_NTC_TECH_QUESTIONS: QuizQuestion[] = [
  {
    id: 'NTC-L7-031',
    level: 'Officer Level 7 · Technical',
    service: 'Nepal Telecom (NDCL)',
    group: 'Technical (Computer Engineering)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Networking & Protocols',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-NET',
    topic: 'IPv6 & Domain Name System',
    subtopicId: 'NTC-NET-04',
    subtopic: 'IPv6 Header, SLAAC & DNS Ports',
    question:
      'What is the fixed base header length of an IPv6 packet, and which transport protocol + port does standard DNS use for regular queries versus large zone transfers (AXFR)?',
    questionNe:
      'IPv6 प्याकेटको स्थिर बेस हेडर साइज (Fixed Base Header) कति बाइटको हुन्छ, र मानक DNS ले सामान्य क्वेरी तथा ठुला Zone Transfer (AXFR) का लागि कुन-कुन प्रोटोकल र पोर्ट प्रयोग गर्दछ?',
    options: [
      {
        key: 'A',
        text: '40-byte fixed IPv6 header; DNS uses UDP port 53 for standard queries and TCP port 53 for zone transfers / oversized responses (>512 B without EDNS0)',
        textNe: '४०–बाइट स्थिर IPv6 हेडर; DNS ले सामान्य क्वेरीमा UDP ५३ र Zone Transfer मा TCP पोर्ट ५३ प्रयोग गर्छ',
      },
      {
        key: 'B',
        text: '20-byte IPv6 header; DNS uses TCP port 25 exclusively',
        textNe: '२०–बाइट IPv6 हेडर र DNS ले TCP २५ मात्र प्रयोग गर्छ',
      },
      {
        key: 'C',
        text: '64-byte variable IPv6 header; DNS uses UDP port 67',
        textNe: '६४–बाइट हेडर र DNS ले UDP ६७ प्रयोग गर्छ',
      },
      {
        key: 'D',
        text: '32-byte IPv6 header; DNS uses ICMP Type 8',
        textNe: '३२–बाइट हेडर र DNS ले ICMP Type 8 प्रयोग गर्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'IPv6 simplifies router forwarding with a fixed 40-byte base header (eliminating header checksum and intermediate fragmentation), while DNS uses UDP/53 for fast single-packet lookups and TCP/53 for reliable AXFR zone transfers or large DNSSEC/EDNS responses.',
    explanationNe:
      'IPv6 मा राउटर प्रशोधन छिटो बनाउन ४० बाइटको स्थिर हेडर हुन्छ (चेकसम हटाइएको) र DNS ले सामान्य क्वेरीमा UDP/५३ तथा Zone Transfer मा TCP/५३ चलाउँछ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'NTC Level 7 Technical Reference Syllabus — Computer Networks',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-032',
    level: 'Officer Level 7 · Technical',
    service: 'Nepal Telecom (NDCL)',
    group: 'Technical (Computer Engineering)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Telecom & Wireless Systems',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-TEL',
    topic: 'Information Theory & Shannon Capacity',
    subtopicId: 'NTC-TEL-03',
    subtopic: 'Shannon–Hartley Channel Capacity',
    question:
      'A telecom radio channel has a bandwidth of 10 MHz and an average Signal-to-Noise Ratio (SNR) of 7 (linear scale, ~8.45 dB). According to the Shannon–Hartley theorem C = B · log2(1 + SNR), what is the theoretical maximum error-free channel capacity?',
    questionNe:
      'एउटा टेलिकम रेडियो च्यानलको ब्यान्डविथ १० MHz र सिग्नल–टु–नोइज अनुपात SNR (Linear) = ७ छ भने Shannon–Hartley प्रमेय C = B · log2(1 + SNR) अनुसार अधिकतम च्यानल क्षमता कति हुन्छ?',
    options: [
      { key: 'A', text: '20 Mbps', textNe: '२० Mbps' },
      { key: 'B', text: '30 Mbps', textNe: '३० Mbps' },
      { key: 'C', text: '70 Mbps', textNe: '७० Mbps' },
      { key: 'D', text: '80 Mbps', textNe: '८० Mbps' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'C = B · log2(1 + SNR) = 10 MHz × log2(1 + 7) = 10 MHz × log2(8) = 10 × 3 = 30 Mbps.',
    explanationNe:
      'C = १० MHz × log2(१ + ७) = १० MHz × log2(८) = १० × ३ = ३० Mbps।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'NTC Level 7 Technical Reference Syllabus — Communication Systems',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-033',
    level: 'Officer Level 7 · Technical',
    service: 'Nepal Telecom (NDCL)',
    group: 'Technical (Computer Engineering)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: Core Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-OS',
    topic: 'Memory Management & Paging',
    subtopicId: 'NTC-OS-03',
    subtopic: 'Belady Anomaly & Thrashing',
    question:
      'Which page replacement phenomenon occurs when allocating MORE physical RAM page frames to a process unexpectedly INCREASES the total number of page faults, and which replacement algorithm exhibits it?',
    questionNe:
      'प्रक्रियालाई बढी भौतिक RAM पेज फ्रेम उपलब्ध गराउँदा पनि Page Fault को सङ्ख्या घट्नुको साटो उल्टै बढ्ने विसङ्गतिलाई के भनिन्छ र यो कुन अल्गोरिदममा देखिन्छ?',
    options: [
      {
        key: 'A',
        text: 'Belady’s Anomaly; occurs in FIFO (First-In First-Out), never in stack-based LRU or Optimal',
        textNe: 'Belady’s Anomaly; यो FIFO मा देखिन्छ तर LRU वा Optimal मा कहिल्यै देखिँदैन',
      },
      {
        key: 'B',
        text: 'Banker’s Anomaly; occurs in LRU only',
        textNe: 'Banker’s Anomaly; LRU मा मात्र देखिन्छ',
      },
      {
        key: 'C',
        text: 'Internal Fragmentation; occurs in Optimal replacement',
        textNe: 'Internal Fragmentation; Optimal मा देखिन्छ',
      },
      {
        key: 'D',
        text: 'Starvation; occurs exclusively in Shortest Job First',
        textNe: 'Starvation; SJF मा मात्र देखिन्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Belady’s Anomaly violates the inclusion property in non-stack algorithms like FIFO (1969), whereas stack-based algorithms (LRU and Optimal/Belady’s MIN) satisfy the inclusion property and guarantee page faults never rise with extra frames.',
    explanationNe:
      'FIFO जस्तो non-stack अल्गोरिदममा फ्रेम सङ्ख्या बढाउँदा Page Fault बढ्न सक्ने अवस्थालाई Belady’s Anomaly भनिन्छ; LRU र Optimal मा यो समस्या हुँदैन।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'NTC Level 7 Technical Reference Syllabus — Operating Systems',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-034',
    level: 'Officer Level 7 · Technical',
    service: 'Nepal Telecom (NDCL)',
    group: 'Technical (Computer Engineering)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: Core Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-DBMS',
    topic: 'Transactions, ACID & Recovery',
    subtopicId: 'NTC-DBMS-03',
    subtopic: 'Strict 2PL & Write-Ahead Logging',
    question:
      'In database transaction concurrency control, how does Strict Two-Phase Locking (Strict 2PL) improve upon basic 2PL?',
    questionNe:
      'डाटाबेस ट्रान्जेक्सन कन्करेन्सी नियन्त्रणमा Strict Two-Phase Locking (Strict 2PL) ले आधारभूत 2PL को तुलनामा कुन प्रमुख समस्या समाधान गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'Holds all exclusive (write) locks until the transaction commits or aborts, guaranteeing cascadeless/strict schedules and preventing dirty reads',
        textNe: 'सबै Exclusive (Write) लकहरू ट्रान्जेक्सन Commit वा Abort नभएसम्म कायम राखी Dirty Read र Cascading Abort रोक्दछ',
      },
      {
        key: 'B',
        text: 'Releases all locks immediately after reading a row to allow dirty writes',
        textNe: 'पढ्नेबित्तिकै सबै लक तुरुन्त खोलेर Dirty Write अनुमति दिन्छ',
      },
      {
        key: 'C',
        text: 'Eliminates all possibility of transaction deadlocks without detection',
        textNe: 'कुनै जाँच बिना नै सबै डेडलक पूर्णतः समाप्त गर्दछ',
      },
      {
        key: 'D',
        text: 'Disables ACID Durability during power failure',
        textNe: 'विद्युत् अवरोध हुँदा Durability गुण निष्क्रिय बनाउँछ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Basic 2PL guarantees conflict serializability via a growing and shrinking phase, but early release of X-locks can cause cascading aborts. Strict 2PL retains all exclusive locks until commit/abort, preventing uncommitted writes from being read.',
    explanationNe:
      'Strict 2PL मा Exclusive लकहरू ट्रान्जेक्सन Commit वा Rollback नभएसम्म नखोलिने हुँदा अरू ट्रान्जेक्सनले Dirty Data पढ्दैनन् र Cascading Rollback रोकिन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'NTC Level 7 Technical Reference Syllabus — DBMS',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-035',
    level: 'Officer Level 7 · Technical',
    service: 'Nepal Telecom (NDCL)',
    group: 'Technical (Computer Engineering)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: Core Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-DSA',
    topic: 'Graph & Dynamic Programming Algorithms',
    subtopicId: 'NTC-DSA-03',
    subtopic: 'Dijkstra vs Bellman-Ford',
    question:
      'Why does Dijkstra’s single-source shortest path algorithm fail on graphs with negative-weight edges, and which classic algorithm handles negative edge weights (and detects negative-weight cycles)?',
    questionNe:
      'ऋणात्मक तौल (Negative-weight edges) भएको ग्राफमा Dijkstra को अल्गोरिदम किन असफल हुन सक्छ र ऋणात्मक तौल तथा नेगेटिभ साइकल पत्ता लगाउन कुन अल्गोरिदम प्रयोग गरिन्छ?',
    options: [
      {
        key: 'A',
        text: 'Dijkstra assumes path costs never decrease upon adding edges (greedy finalization); Bellman-Ford relaxes all edges |V|−1 times to handle negative weights and detect negative cycles',
        textNe: 'Dijkstra ले बाटो थप्दा लागत नघट्ने अनुमान गर्छ; Bellman-Ford ले |V|−१ पटक सबै किनारा Relax गरी ऋणात्मक तौल र नेगेटिभ साइकल पत्ता लगाउँछ',
      },
      {
        key: 'B',
        text: 'Prim’s algorithm computes shortest paths with negative cycles automatically',
        textNe: 'Prim को अल्गोरिदमले नेगेटिभ साइकल सहित छोटो बाटो निकाल्छ',
      },
      {
        key: 'C',
        text: 'Breadth-First Search (BFS) computes shortest weighted paths for arbitrary negative weights',
        textNe: 'BFS ले सबै ऋणात्मक तौल भएका ग्राफमा सही छोटो बाटो निकाल्छ',
      },
      {
        key: 'D',
        text: 'Kruskal’s algorithm finds single-source shortest paths in O(V)',
        textNe: 'Kruskal ले O(V) मा छोटो बाटो निकाल्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Dijkstra greedily locks a vertex distance once popped from the min-priority queue, which fails if a later negative edge lowers the cost. Bellman-Ford runs |V|−1 full edge-relaxation passes (O(VE)) and verifies negative cycles on the |V|-th pass.',
    explanationNe:
      'Dijkstra ले एकपटक पक्का गरेको नोडको दूरी पछि ऋणात्मक किनाराबाट घट्न सक्ने हुँदा गल्ती हुन्छ; Bellman-Ford (O(VE)) ले |V|−१ पटक edge relaxation गरी नेगेटिभ साइकल समेत पत्ता लगाउँछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'NTC Level 7 Technical Reference Syllabus — Algorithms',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-036',
    level: 'Officer Level 7 · Technical',
    service: 'Nepal Telecom (NDCL)',
    group: 'Technical (Computer Engineering)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: Core Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-ARCH',
    topic: 'Pipelining & Memory Hierarchy',
    subtopicId: 'NTC-ARCH-03',
    subtopic: 'Pipeline Hazards & TLB',
    question:
      'In a 5-stage RISC processor pipeline (IF, ID, EX, MEM, WB), what hardware technique mitigates Read-After-Write (RAW) data hazards without stalling the pipeline for ALU-to-ALU dependencies?',
    questionNe:
      '५–चरणको RISC प्रोसेसर पाइपलाइनमा ALU बाट ALU निर्भरताका कारण आउने Read-After-Write (RAW) डेटा हजार्डलाई स्टल नगरी समाधान गर्ने हार्डवेयर प्रविधि कुन हो?',
    options: [
      { key: 'A', text: 'Data Forwarding / Bypassing from EX/MEM or MEM/WB latch back to ALU inputs', textNe: 'Data Forwarding / Bypassing (नतिजा सिधै ALU इनपुटमा फर्काउने)' },
      { key: 'B', text: 'Disabling L1 Instruction Cache completely', textNe: 'L1 Instruction Cache पूर्णतः बन्द गर्ने' },
      { key: 'C', text: 'Converting the CPU to Little-Endian addressing', textNe: 'Little-Endian ठेगाना प्रणाली अपनाउने' },
      { key: 'D', text: 'Removing the Program Counter (PC) register', textNe: 'Program Counter रजिस्टर हटाउने' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Operand Forwarding (Bypassing) routes computed ALU results directly from pipeline registers (EX/MEM or MEM/WB) to subsequent EX stage inputs without waiting for the Write-Back stage.',
    explanationNe:
      'Operand Forwarding (Bypassing) ले Write-Back चरण पर्खनुको सट्टा EX/MEM पाइपलाइन रजिस्टरबाट सिधै अर्को इन्स्ट्रक्सनको ALU इनपुटमा नतिजा पठाएर स्टल रोक्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'NTC Level 7 Technical Reference Syllabus — Computer Architecture',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-037',
    level: 'Officer Level 7 · Technical',
    service: 'Nepal Telecom (NDCL)',
    group: 'Technical (Computer Engineering)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Networking & MPLS Core',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-NET',
    topic: 'MPLS & Carrier Transport',
    subtopicId: 'NTC-NET-05',
    subtopic: 'MPLS Label Switching',
    question:
      'In a telecom Multiprotocol Label Switching (MPLS) backbone, which routers push/pop the 32-bit MPLS shim header at network edges, and which routers swap labels strictly inside the core?',
    questionNe:
      'टेलिकम MPLS ब्याकबोन नेटवर्कको सिमानामा ३२–बिट MPLS लेबल थप्ने/हटाउने (Push/Pop) राउटर र कोरभित्र लेबल साटासाट (Swap) मात्र गर्ने राउटर क्रमशः कुन-कुन हुन्?',
    options: [
      {
        key: 'A',
        text: 'Label Edge Routers (LER / PE) push/pop at ingress/egress; Label Switch Routers (LSR / P) swap labels in the core',
        textNe: 'किनारामा Label Edge Router (LER) ले Push/Pop गर्छ र कोरभित्र Label Switch Router (LSR) ले Swap गर्छ',
      },
      {
        key: 'B',
        text: 'ARP Proxies push labels and Hub Repeaters swap them',
        textNe: 'ARP Proxy ले लेबल हाल्छ र Hub ले Swap गर्छ',
      },
      {
        key: 'C',
        text: 'DNS Resolvers assign MPLS labels per HTTP cookie',
        textNe: 'DNS Resolver ले HTTP कुकीअनुसार लेबल तोक्छ',
      },
      {
        key: 'D',
        text: 'NAT Firewalls decrypt MPLS frames into Ethernet Token Ring',
        textNe: 'NAT फायरवालले Token Ring मा बदल्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'MPLS operates between Layer 2 and Layer 3 ("Layer 2.5"): Ingress LER classifies FEC and pushes the label, core LSRs switch labels at line rate without full IP table lookups, and Egress LER pops the label.',
    explanationNe:
      'MPLS मा नेटवर्कको प्रवेश र निकासमा रहने LER (Label Edge Router) ले Push/Pop गर्छ र भित्री कोर राउटर LSR ले केवल Label Swap गरी तीव्र फरवार्डिङ गर्दछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'NTC Level 7 Technical Reference Syllabus — Telecom Networks',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-038',
    level: 'Officer Level 7 · Technical',
    service: 'Nepal Telecom (NDCL)',
    group: 'Technical (Computer Engineering)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Wireless & Cellular Access',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-TEL',
    topic: '4G LTE & 5G Multiple Access',
    subtopicId: 'NTC-TEL-04',
    subtopic: 'OFDMA vs SC-FDMA & 5G Use Cases',
    question:
      'Which three canonical service triangles/use-case families define IMT-2020 (5G) capabilities in ITU and 3GPP specifications? (Select all correct options)',
    questionNe:
      'ITU तथा 3GPP मानकमा 5G (IMT-2020) का तीन प्रमुख सेवा वर्गहरू (Use-Case Families) कुन-कुन हुन्? (सही सबै विकल्प छान्नुहोस्)',
    options: [
      { key: 'A', text: 'eMBB (Enhanced Mobile Broadband — multi-Gbps peak throughput)', textNe: 'eMBB (Enhanced Mobile Broadband)' },
      { key: 'B', text: 'URLLC (Ultra-Reliable Low-Latency Communications — ~1 ms air-interface latency)', textNe: 'URLLC (Ultra-Reliable Low-Latency Communications)' },
      { key: 'C', text: 'mMTC (Massive Machine-Type Communications — ~1M IoT devices/km²)', textNe: 'mMTC (Massive Machine-Type Communications)' },
      { key: 'D', text: 'AMPS (Analog Advanced Mobile Phone Service)', textNe: 'AMPS (1G एनालग सेवा)' },
    ],
    correct_options: ['A', 'B', 'C'],
    is_multi_select: true,
    explanation:
      '5G IMT-2020 targets three pillars: eMBB (high data rates), URLLC (mission-critical sub-millisecond/1ms reliability), and mMTC (dense low-power IoT); AMPS was 1G analog cellular.',
    explanationNe:
      '5G का तीन मुख्य स्तम्भ eMBB (उच्च ब्यान्डविथ), URLLC (अति न्यून विलम्बता र विश्वसनीयता) र mMTC (विशाल IoT जडान) हुन्; AMPS प्रथम पुस्ता (1G) प्रविधि हो।',
    difficulty: 'Easy',
    marks: 2,
    sourceTitle: 'NTC Level 7 Technical Reference Syllabus — Wireless Communication',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-039',
    level: 'Officer Level 7 · Technical',
    service: 'Nepal Telecom (NDCL)',
    group: 'Technical (Computer Engineering)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Cryptography & Network Security',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-SEC',
    topic: 'Web & Database Security',
    subtopicId: 'NTC-SEC-03',
    subtopic: 'SQL Injection & SYN Floods',
    question:
      'What is the definitive coding defense against SQL Injection (SQLi) vulnerabilities in backend billing and self-care web applications?',
    questionNe:
      'वेब तथा बिलिङ एप्लिकेसनहरूमा SQL Injection (SQLi) आक्रमण पूर्ण रूपमा रोक्ने सबैभन्दा प्रभावकारी प्रोग्रामिङ उपाय कुन हो?',
    options: [
      {
        key: 'A',
        text: 'Using Parameterized Queries / Prepared Statements (separating SQL code from bound user parameters)',
        textNe: 'Parameterized Queries / Prepared Statements प्रयोग गरी SQL कमान्ड र प्रयोगकर्ता डेटा अलग राख्ने',
      },
      {
        key: 'B',
        text: 'Renaming SQL table names alphabetically every week',
        textNe: 'हरेक हप्ता टेबलको नाम फेर्ने',
      },
      {
        key: 'C',
        text: 'Running validation exclusively inside client-side HTML forms',
        textNe: 'क्लाइन्ट ब्राउजरमा मात्र जाँच राख्ने',
      },
      {
        key: 'D',
        text: 'Disabling HTTPS TLS certificates on login pages',
        textNe: 'लगइन पेजमा HTTPS बन्द गर्ने',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Prepared Statements / Parameterized Queries force the database engine to compile the SQL AST first and treat user input strictly as literal data values, neutralizing SQL syntax injection.',
    explanationNe:
      'Prepared Statements (Parameterized Queries) ले SQL संरचनालाई पहिले नै कम्पाइल गरी युजर इनपुटलाई केवल डेटाको रूपमा मात्र बाइन्ड गर्ने हुँदा SQL Injection असम्भव हुन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'NTC Level 7 Technical Reference Syllabus — Cybersecurity',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-040',
    level: 'Officer Level 7 · Technical',
    service: 'Nepal Telecom (NDCL)',
    group: 'Technical (Computer Engineering)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: Embedded Systems & Microprocessors',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-ARCH',
    topic: 'Microprocessors & Serial Buses',
    subtopicId: 'NTC-ARCH-04',
    subtopic: 'UART, SPI & I2C Comparison',
    question:
      'Among embedded serial communication buses (UART, I2C, SPI), which protocol is synchronous, full-duplex, uses 4 signals (MOSI, MISO, SCLK, SS/CS), and achieves the highest short-board clock throughput?',
    questionNe:
      'एम्बेडेड सिस्टमका सिरियल बस (UART, I2C, SPI) मध्ये सिङ्क्रोनस, Full-Duplex, ४–तार (MOSI, MISO, SCLK, CS) प्रयोग गर्ने र उच्चतम गति दिने प्रोटोकल कुन हो?',
    options: [
      { key: 'A', text: 'SPI (Serial Peripheral Interface)', textNe: 'SPI (Serial Peripheral Interface)' },
      { key: 'B', text: 'I2C (2-wire SDA/SCL)', textNe: 'I2C (२–तार)' },
      { key: 'C', text: 'UART (Asynchronous TX/RX)', textNe: 'UART (असिङ्क्रोनस)' },
      { key: 'D', text: 'RS-485 half-duplex', textNe: 'RS-485 हाफ–डुप्लेक्स' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'SPI is a 4-wire synchronous full-duplex bus (MOSI, MISO, SCLK, CS) without start/stop framing overhead or address ACK cycles, delivering much higher throughput than 2-wire half-duplex I2C or asynchronous UART.',
    explanationNe:
      'SPI ४–तारको सिङ्क्रोनस र Full-Duplex बस भएकाले यसमा ठेगाना/स्टार्ट–स्टप ओभरहेड कम भई I2C र UART भन्दा उच्च गतिमा डेटा आदानप्रदान हुन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'NTC Level 7 Technical Reference Syllabus — Microprocessors & Embedded Systems',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-041',
    level: 'Officer Level 7 · Technical',
    service: 'Nepal Telecom (NDCL)',
    group: 'Technical (Computer Engineering)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: Software Engineering & Architecture',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-SE',
    topic: 'Testing & Agile Engineering',
    subtopicId: 'NTC-SE-03',
    subtopic: 'Cyclomatic Complexity & Testing Levels',
    question:
      'Using McCabe’s Cyclomatic Complexity metric V(G) = E − N + 2P on a connected control-flow graph (P = 1) containing 14 edges and 11 nodes, what is the minimum number of linearly independent test paths required for branch coverage?',
    questionNe:
      '१४ वटा Edges र ११ वटा Nodes भएको एकल सफ्टवेयर कन्ट्रोल–फ्लो ग्राफ (P = १) का लागि McCabe को Cyclomatic Complexity सूत्र V(G) = E − N + 2P अनुसार कम्तीमा कति वटा स्वतन्त्र परीक्षण पथ (Independent Test Paths) आवश्यक पर्दछन्?',
    options: [
      { key: 'A', text: '3', textNe: '३' },
      { key: 'B', text: '5', textNe: '५' },
      { key: 'C', text: '7', textNe: '७' },
      { key: 'D', text: '11', textNe: '११' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'V(G) = E − N + 2P = 14 − 11 + 2(1) = 3 + 2 = 5 linearly independent basis paths.',
    explanationNe:
      'V(G) = १४ − ११ + २(१) = ५ वटा स्वतन्त्र परीक्षण पथ आवश्यक पर्दछन्।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'NTC Level 7 Technical Reference Syllabus — Software Engineering',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-042',
    level: 'Officer Level 7 · Technical',
    service: 'Nepal Telecom (NDCL)',
    group: 'Technical (Computer Engineering)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: Core Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-OS',
    topic: 'Concurrency & Synchronization',
    subtopicId: 'NTC-OS-04',
    subtopic: 'Mutex vs Counting Semaphore',
    question:
      'What key semantic distinction separates a Mutex from a Counting Semaphore in multithreaded OS kernels?',
    questionNe:
      'मल्टिथ्रेडेड अपरेटिङ सिस्टम कर्नेलमा Mutex र Counting Semaphore बिचको मुख्य प्राविधिक भिन्नता के हो?',
    options: [
      {
        key: 'A',
        text: 'A Mutex enforces strict ownership (only the locking thread may unlock it); a Semaphore is a signaling mechanism that any thread can increment (signal) to manage N identical resources',
        textNe: 'Mutex मा स्वामित्व (Ownership) हुन्छ—जसले Lock गर्छ उसैले मात्र Unlock गर्नुपर्छ; Semaphore सिग्नलिङ र N स्रोत गन्न प्रयोग हुन्छ जसलाई अर्को थ्रेडले समेत Signal गर्न सक्छ',
      },
      {
        key: 'B',
        text: 'A Mutex counts negative integers up to -100',
        textNe: 'Mutex ले ऋणात्मक पूर्णांक -१०० सम्म गन्दछ',
      },
      {
        key: 'C',
        text: 'Semaphores operate exclusively in user-space JavaScript without kernel traps',
        textNe: 'Semaphore केवल ब्राउजर JavaScript मा मात्र चल्दछ',
      },
      {
        key: 'D',
        text: 'Mutexes cannot block waiting threads',
        textNe: 'Mutex ले प्रतीक्षारत थ्रेडलाई ब्लक गर्न सक्दैन',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Mutexes represent exclusive lock ownership (enabling priority inheritance to mitigate priority inversion), whereas semaphores act as resource counters and producer-consumer signals without lock ownership.',
    explanationNe:
      'Mutex स्वामित्वमा आधारित Mutual Exclusion लक हो (जसले Priority Inheritance लाई सहयोग गर्छ), जबकि Semaphore स्रोत गन्ती तथा थ्रेड सिग्नलिङका लागि प्रयोग हुन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'NTC Level 7 Technical Reference Syllabus — Operating Systems',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-043',
    level: 'Officer Level 7 · Technical',
    service: 'Nepal Telecom (NDCL)',
    group: 'Technical (Computer Engineering)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Signals, DSP & FFT',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-DSP',
    topic: 'Fast Fourier Transform (FFT)',
    subtopicId: 'NTC-DSP-03',
    subtopic: 'DFT vs FFT Complexity',
    question:
      'What is the asymptotic arithmetic complexity improvement gained by computing an N-point Discrete Fourier Transform using the Radix-2 Cooley–Tukey FFT algorithm instead of direct DFT evaluation?',
    questionNe:
      'N–बिन्दुको Discrete Fourier Transform (DFT) प्रत्यक्ष गणना गर्नुको सट्टा Radix-2 Cooley–Tukey FFT अल्गोरिदम प्रयोग गर्दा गणनात्मक जटिलता (Complexity) कसरी घट्दछ?',
    options: [
      { key: 'A', text: 'Improves from O(N²) down to O(N log2 N)', textNe: 'O(N²) बाट घटेर O(N log2 N) मा झर्दछ' },
      { key: 'B', text: 'Improves from O(2^N) down to O(N²)', textNe: 'O(2^N) बाट O(N²) मा झर्दछ' },
      { key: 'C', text: 'Remains unchanged at O(N²)', textNe: 'O(N²) नै रहन्छ' },
      { key: 'D', text: 'Improves to O(1) constant time', textNe: 'O(१) स्थिर समयमा झर्दछ' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Direct DFT requires N² complex multiplications/additions, whereas divide-and-conquer Radix-2 FFT exploits periodicity and symmetry of twiddle factors to reduce complexity to O(N log2 N) (making OFDM in 4G/5G feasible in real time).',
    explanationNe:
      'प्रत्यक्ष DFT मा O(N²) जटिलता लाग्दछ भने FFT ले Divide-and-Conquer प्रविधिबाट जटिलतालाई O(N log2 N) मा झार्ने हुँदा 4G/5G को OFDM प्रविधि वास्तविक समयमा सम्भव भएको हो।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'NTC Level 7 Technical Reference Syllabus — Digital Signal Processing',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-044',
    level: 'Officer Level 7 · Technical',
    service: 'Nepal Telecom (NDCL)',
    group: 'Technical (Computer Engineering)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Section — Telecom Regulation',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-LAW',
    topic: 'Telecom Regulatory Governance',
    subtopicId: 'NTC-LAW-03',
    subtopic: 'Telecom Act 2053 & NTA Mandate',
    question:
      'Under the Telecommunications Act, 2053 (1997), what are the core statutory powers and functions of the Nepal Telecommunications Authority (NTA / नेपाल दूरसञ्चार प्राधिकरण)? (Select all correct options)',
    questionNe:
      'दूरसञ्चार ऐन, २०५३ बमोजिम नेपाल दूरसञ्चार प्राधिकरण (NTA) का मुख्य वैधानिक काम, कर्तव्य र अधिकारहरू कुन-कुन हुन्? (सही सबै विकल्प छान्नुहोस्)',
    options: [
      {
        key: 'A',
        text: 'Issue, renew, amend, and monitor telecommunications service licenses (Sec. 23–28)',
        textNe: 'दूरसञ्चार सेवाको अनुमतिपत्र जारी, नवीकरण र अनुगमन गर्ने',
      },
      {
        key: 'B',
        text: 'Approve telecom service tariffs/rates and enforce interconnection and Quality of Service (QoS) standards',
        textNe: 'सेवा शुल्क स्वीकृत गर्ने तथा अन्तर–आबद्धता (Interconnection) र गुणस्तर मापदण्ड लागू गर्ने',
      },
      {
        key: 'C',
        text: 'Manage the Rural Telecommunications Development Fund (RTDF) to expand broadband into underserved districts',
        textNe: 'ग्रामीण दूरसञ्चार विकास कोष (RTDF) परिचालन गरी दुर्गम क्षेत्रमा सेवा विस्तार गर्ने',
      },
      {
        key: 'D',
        text: 'Adjudicate federal criminal murder trials nationwide',
        textNe: 'देशभरका फौजदारी ज्यान मुद्दाको फैसला गर्ने',
      },
    ],
    correct_options: ['A', 'B', 'C'],
    is_multi_select: true,
    explanation:
      'NTA serves as Nepal’s autonomous telecom regulator under the Telecommunications Act, 2053—handling licensing, tariff oversight, interconnection/QoS rules, type-approval, and RTDF projects.',
    explanationNe:
      'नेपाल दूरसञ्चार प्राधिकरणले अनुमतिपत्र नियमन, शुल्क स्वीकृति, अन्तर–आबद्धता/QoS मापदण्ड र RTDF परिचालनको कार्य गर्दछ।',
    difficulty: 'Easy',
    marks: 2,
    sourceTitle: 'Telecommunications Act, 2053 (दूरसञ्चार ऐन, २०५३)',
    sourcePath: '/materials/telecommunications-act-2053.pdf',
  },
  {
    id: 'NTC-L7-045',
    level: 'Officer Level 7 · Technical',
    service: 'Nepal Telecom (NDCL)',
    group: 'Technical (Computer Engineering)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: Core Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-DBMS',
    topic: 'Normalization & Relational Design',
    subtopicId: 'NTC-DBMS-04',
    subtopic: '3NF vs BCNF',
    question:
      'Which precise condition separates Boyce–Codd Normal Form (BCNF) from Third Normal Form (3NF) for every non-trivial functional dependency X → Y in a relation schema?',
    questionNe:
      'रिलेसनल डाटाबेस डिजाइनमा प्रत्येक Non-trivial Functional Dependency (X → Y) का लागि Third Normal Form (3NF) र Boyce–Codd Normal Form (BCNF) लाई छुट्याउने ठीक सर्त कुन हो?',
    options: [
      {
        key: 'A',
        text: 'BCNF strictly requires X to be a Superkey for EVERY non-trivial X → Y, whereas 3NF also permits Y to be a prime attribute',
        textNe: 'BCNF ले प्रत्येक X → Y मा X अनिवार्यतः Superkey हुनुपर्ने सर्त राख्छ, जबकि 3NF ले Y प्राइम एट्रिब्युट भए पनि अनुमति दिन्छ',
      },
      {
        key: 'B',
        text: '3NF prohibits all composite primary keys',
        textNe: '3NF ले सबै संयुक्त प्राइमरी कीलाई निषेध गर्दछ',
      },
      {
        key: 'C',
        text: 'BCNF allows transitive dependencies among non-prime attributes',
        textNe: 'BCNF ले नन–प्राइम एट्रिब्युटबिच Transitive Dependency अनुमति दिन्छ',
      },
      {
        key: 'D',
        text: 'BCNF applies only to NoSQL key-value stores',
        textNe: 'BCNF केवल NoSQL डाटाबेसमा मात्र लागू हुन्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Every BCNF schema is in 3NF, but a 3NF table fails BCNF if a non-superkey determines a prime attribute (overlap of candidate keys). BCNF removes even prime-attribute redundancy by demanding X be a superkey for all non-trivial X → Y.',
    explanationNe:
      'प्रत्येक BCNF सम्बन्ध 3NF मा हुन्छ, तर ३NF ले Y प्राइम एट्रिब्युट हुँदा X सुपरकी नभए पनि छुट दिन्छ; BCNF मा भने हरेक X → Y का लागि X अनिवार्य Superkey हुनैपर्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'NTC Level 7 Technical Reference Syllabus — DBMS',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
];
