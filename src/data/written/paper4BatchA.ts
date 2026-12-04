import { p4Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const FISCAL_PDF = '/materials/public-procurement-fiscal-act.pdf';
const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';
const LGOA_PDF = '/materials/local-government-operation-act-2074.pdf';

export const PAPER_4_BATCH_A_QUESTIONS: WrittenQuestion[] = [
  p4Q({
    id: 'PSC-WR-4001',
    subject: 'Budgeting & Fiscal Timetable',
    marks: 10,
    sourceTitle: 'Constitution Art. 119 & Fiscal Procedures Act 2076',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Nepal’s Constitutional Budget Cycle: From Resource Committee Ceilings to Shrawan 1 Execution',
      question:
        'Trace the statutory stages of Nepal’s federal budget formulation and authorization under Article 119 and the Fiscal Procedures and Financial Accountability Act 2076—explaining how moving Budget Day to Jestha 15 aimed to end late spending and why execution bottlenecks still persist.',
      introduction:
        'Moving Budget Day forward by six weeks to Jestha 15 gave spending units ample time to authorize programs before Shrawan 1—yet execution discipline remains uneven.',
      sections: [
        [
          '1. Statutory Formulation & Parliamentary Stages',
          'Resource Committee sets macro ceilings by Magh; NPC/MoF issue Sectoral Budget Guidelines & LMBIS envelopes in Falgun; Ministries enter Project-Bank-vetted MTEF proposals in Chaitra; Pre-budget Principles & Priorities debate occurs in Parliament; and the Finance Minister tables Estimates of Revenue & Expenditure, Finance Bill, and Appropriation Bill on Jestha 15 for passage before Ashadh 31.',
        ],
        [
          '2. Why Shrawan 1 Spending Still Lags & Execution Fixes',
          'Even when Appropriation Act authorization arrives on Shrawan 1, ministries still wait until Kartik/Mangsir to finalize work-procedures (*Karyabidhi*), secure land/EIA clearances, or approve multi-year source consents (*Srot Sunishchitata*). Fixes include drafting all operational *Karyabidhis* before Jestha 15, initiating pre-tendering procurement plans in Shrawan week 1, and enforcing quarterly expenditure benchmarks.',
        ],
      ],
      conclusion:
        'Pairing Jestha 15 constitutional timing with pre-approved *Karyabidhis* and Q1 procurement triggers unlocks steady Shrawan–Ashadh development execution.',
    },
    ne: {
      title: 'नेपालको संवैधानिक बजेट चक्र: सीमा निर्धारणदेखि जेठ १५ प्रस्तुति र साउन १ कार्यान्वयन',
      question:
        'संविधानको धारा ११९ र आर्थिक कार्यविधि तथा वित्तीय उत्तरदायित्व ऐन २०७६ बमोजिम बजेट तर्जुमा र स्वीकृतिका चरणहरू उल्लेख गर्दै जेठ १५ मा बजेट ल्याउँदासमेत साउन १ बाट खर्च नहुने कारण र सुधार लेख्नुहोस् ।',
      introduction:
        'असार मसान्तपछि मात्र बजेट पास हुने पुरानो रोग हटाउन संविधानले जेठ १५ को मिति तोके पनि पूर्वतयारी अभावले साउन–भदौ अझै सुस्त रहन्छ ।',
      sections: [
        [
          '१. बजेट तर्जुमा र संसदीय स्वीकृतिका चरण',
          'माघमा स्रोत समितिबाट सीमा निर्धारण, फागुनमा मार्गदर्शन र LMBIS सिलिङ, चैतमा आयोजना बैङ्क–आबद्ध प्रस्ताव प्रविष्टि, पूर्व–बजेट सिद्धान्त–प्राथमिकता छलफल तथा जेठ १५ मा राजस्व–व्यय अनुमान, आर्थिक र विनियोजन विधेयक पेस भई असारभित्र पारित गरिन्छ ।',
        ],
        [
          '२. साउन १ बाटै खर्च नहुने कारण र सुधार उपाय',
          'विनियोजन अख्तियारी साउन १ मै आए पनि कार्यविधि निर्माण, जग्गा–EIA स्वीकृति र स्रोत सुनिश्चिततामा कात्तिक–मङ्सिर बित्ने गर्दछ; कार्यविधि बजेटअघि नै मस्यौदा गर्ने, साउन पहिलो हप्तामै बोलपत्र आह्वान गर्ने र त्रैमासिक खर्च लक्ष्य कडाइ गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'जेठ १५ को संवैधानिक पात्रोसँगै पूर्व–स्वीकृत कार्यविधि र प्रथम त्रैमासिक खरिद थालनीले वर्षैभरि सन्तुलित बजेट कार्यान्वयन गर्दछ ।',
    },
    rubric: [
      ['Mapped Magh ceilings, Falgun LMBIS guidelines, Jestha 15 tabling, and Shrawan 1 execution.', 'माघ सीमा, फागुन मार्गदर्शन, जेठ १५ प्रस्तुति र साउन १ कार्यान्वयन चरण समेटिएको ।'],
      ['Diagnosed post-Shrawan Karyabidhi/land/EIA delays and proposed Q1 readiness rules.', 'कार्यविधि र पूर्वतयारी ढिलाइ पहिचान गरी प्रथम त्रैमासिक सुधार सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4002',
    subject: 'Budget Execution & Virement Rules',
    marks: 5,
    sourceTitle: 'Fiscal Procedures and Financial Accountability Act 2076 & Rules 2077',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Program Amendment, Virement (*Rakamantar*) & Source Transfer (*Srotantar*) Safeguards',
      question:
        'Under the Financial Accountability Act 2076 and Rules 2077, explain the legal distinction and approval ceilings for Virement (*Rakamantar*) and Source Transfer (*Srotantar*)—and why unrestricted year-end virements undermine parliamentary budget sovereignty.',
      introduction:
        'Parliament authorizes money for specific programs and budget heads; arbitrary ministerial reallocation later defeats legislative control of the purse.',
      sections: [
        [
          '1. Statutory Mechanics of *Rakamantar* & *Srotantar*',
          '*Rakamantar* shifts unspent savings between approved budget sub-heads (subject to strict caps: e.g., never shifting capital money into recurrent salaries/vehicles without statutory MoF authority, and banning transfers out of donor-tied lines arbitrarily), whereas *Srotantar* modifies funding source composition (cash vs foreign loan/grant) via MoF.',
        ],
        [
          '2. Preventing Year-End Ashadh Virement Abuses',
          'Curb late-Jestha/Ashadh parking of unspent project funds into arbitrary "blanket lines" (*Abanda*) or vehicle/furniture purchases by freezing non-emergency *Rakamantar* requests after Jestha 15, prohibiting capital-to-consumable transfers, and publishing every approved virement transparently in LMBIS.',
        ],
      ],
      conclusion:
        'Capping year-end *Rakamantar* and blocking capital-to-recurrent shifts protects parliamentary appropriation integrity.',
    },
    ne: {
      title: 'रकमान्तर, स्रोतान्तर र कार्यक्रम संशोधनका कानुनी सीमा र वित्तीय अनुशासन',
      question:
        'आर्थिक कार्यविधि तथा वित्तीय उत्तरदायित्व ऐन २०७६ र नियमावली २०७७ बमोजिम रकमान्तर (Rakamantar) र स्रोतान्तर (Srotantar) को अधिकार–सीमा स्पष्ट पार्दै आर्थिक वर्षको अन्त्यमा हुने अनियन्त्रित रकमान्तरका विकृति लेख्नुहोस् ।',
      introduction:
        'संसद्ले तोकेको शीर्षकको बजेट कार्यपालिकाले मनपरी अर्को शीर्षकमा सार्दा विधायिकी वित्तीय नियन्त्रण कमजोर हुन्छ ।',
      sections: [
        [
          '१. रकमान्तर र स्रोतान्तरको कानुनी व्यवस्था',
          'रकमान्तरले विनियोजित एक बजेट उपशीर्षक/खर्च शीर्षकबाट अर्कोमा रकम सार्दछ (जसमा पुँजीगतबाट चालु तलब–सवारीमा सार्न कडा निषेध र निश्चित प्रतिशत सीमा छ), भने स्रोतान्तरले अर्थ मन्त्रालयमार्फत खर्चको स्रोत (नगद/वैदेशिक ऋण–अनुदान) परिमार्जन गर्दछ ।',
        ],
        [
          '२. असारे रकमान्तर विकृति रोक्ने उपाय',
          'पुँजीगत आयोजनाको रकम जेठ–असारमा सवारी, फर्निचर वा अबन्डा कोषमा सार्ने प्रवृत्ति रोक्न जेठ १५ पछि आकस्मिक विपद्बाहेक रकमान्तर रोक्का गर्ने, पुँजीगतबाट उपभोग्य चालुमा सार्न पूर्ण निषेध र सबै रकमान्तर LMBIS मा सार्वजनिक गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'जेठ १५ पछिको रकमान्तर रोक्का र पुँजीगत–बाट–चालु प्रतिबन्धले संसदीय बजेट सार्वभौमसत्ता जोगाउँछन् ।',
    },
    rubric: [
      ['Distinguished Rakamantar (line/head shift) from Srotantar (funding-source shift) accurately.', 'रकमान्तर र स्रोतान्तरबीचको कानुनी भिन्नता सही स्पष्ट गरिएको ।'],
      ['Critiqued year-end capital-to-vehicle/recurrent shifts and suggested Jestha 15 freeze.', 'असारे पुँजीगत–चालु रकमान्तर आलोचना गरी जेठ १५ रोक्का सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4003',
    subject: 'Advances & Financial Accountability',
    marks: 5,
    sourceTitle: 'Fiscal Procedures and Financial Accountability Act 2076 (Sec. 28–31)',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Controlling Outstanding Advances (*Peski*): Settlement Deadlines & Recovery Liability',
      question:
        'Overdue Advances (*Peski Beruju*)—cash taken for travel, training, or mobilization advances to contractors without timely bills—form a massive share of Nepal’s accumulated *Beruju*. Explain statutory settlement timelines and enforcement tools.',
      introduction:
        'Unsettled advances function like interest-free unauthorized personal loans from the public Treasury unless recovered aggressively.',
      sections: [
        [
          '1. Statutory *Peski* Settlement Rules (Act 2076 Sec. 28–31)',
          'Employees taking travel/program advances must submit supporting bills within 15–21 days after task completion (mandatory before fiscal year-end), while contractor mobilization advances require valid bank guarantees and proportional running-bill deductions.',
        ],
        [
          '2. Zero-Tolerance Recovery & Automated Salary Locks',
          'Forbid issuing a second advance to any officer or vendor holding overdue *Peski* via hard TSA/CGAS/SuTRA automated blocks; deduct overdue staff advances automatically with statutory 10% interest from monthly payroll or pension clearances; and encash contractor bank guarantees immediately upon milestone default.',
        ],
      ],
      conclusion:
        'Hard TSA system blocks on repeat advances and automated payroll/bank-guarantee recovery curb *Peski Beruju* decisively.',
    },
    ne: {
      title: 'पेश्की (Peski) फर्स्योट समयसीमा, व्यक्तिगत दायित्व र पेश्की बेरुजु नियन्त्रण',
      question:
        'भ्रमण, तालिम र ठेक्का मोबिलाइजेसन पेश्की समयमा फर्स्योट नहुँदा नेपालको कुल बेरुजुमा पेश्की बेरुजुको हिस्सा ठुलो देखिएको छ । ऐन २०७६ बमोजिम पेश्की फर्स्योट म्याद र असुली कडाइका उपाय लेख्नुहोस् ।',
      introduction:
        'तोकिएको समयमा बिल–भरपाई पेस नगरी सरकारी पेश्की राखिराख्नु राज्यकोषको बिनाब्याज निजी उपयोगसरह वित्तीय अनुशासनहीनता हो ।',
      sections: [
        [
          '१. पेश्की फर्स्योटका कानुनी नियम (ऐन २०७६ दफा २८–३१)',
          'कर्मचारी भ्रमण वा कार्यक्रम पेश्की काम सकिएको १५–२१ दिन (र अनिवार्य आर्थिक वर्षभित्र) फर्स्योट गर्नुपर्दछ भने निर्माण पेश्कीमा वैध बैङ्क जमानी र रनिङ बिलबाट कट्टा हुनुपर्दछ ।',
        ],
        [
          '२. दोहोरो पेश्की रोक र स्वचालित असुली उपाय',
          'पुरानो पेश्की बाँकी भएका कर्मचारी वा ठेकेदारलाई TSA/CGAS/SuTRA बाट नयाँ पेश्की प्रणालीगत रूपमा रोक्ने, कर्मचारीको म्याद नाघेको पेश्की १०% ब्याजसहित तलब–निवृत्तिभरणबाट स्वचालित कट्टा गर्ने र ठेक्कामा बैङ्क जमानी तुरुन्त जफत गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्रणालीगत दोहोरो पेश्की रोक र तलब–जमानीबाट स्वचालित असुलीले पेश्की बेरुजु नियन्त्रण गर्दछन् ।',
    },
    rubric: [
      ['Cited employee travel/program deadlines and contractor bank-guarantee mobilization rules.', 'कर्मचारी पेश्की म्याद र ठेक्का बैङ्क जमानी कट्टा नियम समेटिएको ।'],
      ['Proposed TSA/SuTRA repeat-advance locks and automatic payroll/10%-interest or BG recovery.', 'प्रणालीगत रोक र स्वचालित तलब/जमानी असुली सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4004',
    subject: 'Treasury Modernization',
    marks: 5,
    sourceTitle: 'FCGO Treasury Single Account (TSA) & EFT Guidelines',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Operational Mechanics of Treasury Single Account (TSA) & Electronic Fund Transfers (EFT)',
      question:
        'Before TSA, thousands of idle commercial bank accounts parked government cash while MoF borrowed expensive T-bills simultaneously. Explain how FCGO’s Treasury Single Account (TSA) and direct EFT payments enforce real-time cash control and curb check tampering.',
      introduction:
        'TSA consolidated fragmented ministerial bank balances into one unified cash pool at Nepal Rastra Bank managed seamlessly via District Treasury Offices (DTCOs).',
      sections: [
        [
          '1. Cash Management & Check-Fraud Prevention Under TSA + EFT',
          'Under TSA, spending offices hold virtual authorization limits rather than idle commercial bank balances—every vendor invoice approved in CGAS routes through DTCO verification straight into the vendor’s bank via Electronic Fund Transfer (EFT), eliminating paper check delays, forging, and middleman cash cuts.',
        ],
        [
          '2. Closing Remaining TSA Coverage Gaps',
          'Extend strict TSA/zero-balance sweep integration to autonomous boards, project accounts, hospital development committees, and subnational provincial/municipal funds inside SuTRA so no idle off-TSA pockets bypass unified daily cash visibility.',
        ],
      ],
      conclusion:
        'Universal TSA integration paired with paperless EFT direct vendor transfers optimizes cash liquidity and removes payment discretion.',
    },
    ne: {
      title: 'एकल कोष खाता (TSA) र विद्युतीय कोष हस्तान्तरण (EFT) को कार्यप्रणाली र वित्तीय नियन्त्रण',
      question:
        'छरिएका हजारौँ बैङ्क खातामा सरकारी नगद थुप्रिने तर अर्थ मन्त्रालयले ऋण उठाउनुपर्ने विगतको समस्या म.ले.नि.का. को एकल कोष खाता (TSA) र सिधा EFT भुक्तानीले कसरी समाधान गर्‍यो र बाँकी सुधार के हुन्, लेख्नुहोस् ।',
      introduction:
        'TSA र EFT प्रणालीले सरकारी नगद व्यवस्थापनलाई एकीकृत गर्नुका साथै चेक काट्ने, सच्याउने र भुक्तानी रोकेर कमिसन माग्ने विकृति नियन्त्रण गरेको छ ।',
      sections: [
        [
          '१. TSA र EFT बाट नगद नियन्त्रण र चेक–अनियमितता रोक',
          'कार्यालयसँग नगद खाताको सट्टा बजेट अख्तियारी सीमा मात्र रहने र CGAS बाट कोलेनिका (DTCO) हुँदै सिधै आपूर्तिकर्ताको खातामा EFT भुक्तानी जाँदा कागजी चेक हराउने वा बार्गेनिङ गर्ने ठाउँ रहँदैन ।',
        ],
        [
          '२. बाँकी रहेका कोष र समितिलाई TSA दायरामा ल्याउने',
          'विभिन्न विकास समिति, अस्पताल र स्वायत्त कोषका छरिएका खातासमेत TSA को शून्य–मौज्दात (Zero-Balance Sweep) प्रणालीमा जोडी दैनिक एकीकृत नगद दृश्यता सुनिश्चित गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सबै सरकारी समिति–कोषलाई शून्य–मौज्दात TSA र सिधा EFT मा समेट्दा नगद मितव्ययिता र भुक्तानी पारदर्शिता पूर्ण हुन्छ ।',
    },
    rubric: [
      ['Explained consolidation of idle ministry accounts, virtual budgets, and check-free EFT.', 'निष्क्रिय खाता एकीकरण, अख्तियारी सीमा र चेक–मुक्त EFT व्याख्या गरिएको ।'],
      ['Proposed zero-balance sweeps for remaining autonomous boards/committees.', 'बाँकी समिति र कोषलाई शून्य–मौज्दात TSA मा जोड्न सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4005',
    subject: 'Local Public Financial Management',
    marks: 5,
    sourceTitle: 'FCGO Subnational Treasury Regulatory Application (SuTRA)',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Subnational Treasury Application (SuTRA): Strengthening Municipal Financial Discipline & Audit Trails',
      question:
        'Explain how FCGO’s cloud-based SuTRA software enforces standardized budgeting, payment, and accounting across all 753 local governments—and identify lingering manual workarounds (like offline backdated entries or bypasses) that audits must close.',
      introduction:
        'Standardizing accounting across 753 municipalities via one unified web system prevented chaotic divergent ledgers across Nepal’s new local tier.',
      sections: [
        [
          '1. Core Controls Inside SuTRA',
          'Links municipal Assembly-approved Red Books directly to payment vouchers using unified GFS/COFOG budget codes, automatically blocks payments exceeding appropriated line balances, logs tax receipts, and produces uniform financial statements for OAG audits.',
        ],
        [
          '2. Closing Municipal Bypasses & Off-SuTRA Irregularities',
          'Disable late-Ashadh backdating permissions strictly, mandate full *electronic EFT bank integration* inside SuTRA instead of printing manual checks after voucher approval, connect ward cash/QR revenue counters directly to prevent skimming, and automate OAG continuous risk alerts on split procurement bills.',
        ],
      ],
      conclusion:
        'Enforcing real-time EFT integration and locking backdated edits makes SuTRA an ironclad guardian of municipal integrity.',
    },
    ne: {
      title: 'स्थानीय सञ्चित कोष व्यवस्थापन प्रणाली (SuTRA): पालिका वित्तीय अनुशासन र लेखापरीक्षण सुरक्षा',
      question:
        '७५३ वटै स्थानीय तहमा म.ले.नि.का. को SuTRA सफ्टवेयरले बजेट, भुक्तानी र लेखाङ्कनमा ल्याएको एकरूपता स्पष्ट पार्दै अझै देखिने अफलाइन–ब्याकडेट वा चेक बाइपासजस्ता कमजोरी कसरी बन्द गर्ने, लेख्नुहोस् ।',
      introduction:
        'सबै पालिकामा एउटै क्लाउड–आधारित SuTRA प्रणाली लागू हुनु वित्तीय सङ्घीयतामा पारदर्शिता कायम गर्ने ठुलो उपलब्धि हो ।',
      sections: [
        [
          '१. SuTRA प्रणालीका मुख्य आन्तरिक नियन्त्रण',
          'सभाले पास गरेको बजेट कोडबाहिर भुक्तानी रोक्ने, एकीकृत आर्थिक सङ्केत (GFS/COFOG) लागू गर्ने, राजस्व रसिद र महालेखापरीक्षकका लागि एकरूप वित्तीय विवरण तयार पार्ने ।',
        ],
        [
          '२. ब्याकडेट र कागजी चेक बाइपास रोक्ने सुधार',
          'असार मसान्तमा पछाडिको मिति (Backdating) हालेर भुक्तानी गर्ने सुविधा पूर्ण बन्द गर्ने, SuTRA बाटै सिधा बैङ्क EFT भुक्तानी अनिवार्य गर्ने तथा वडाको रसिद र टुक्रिएका खरिद बिलमा स्वचालित जोखिम सङ्केत जोडिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'ब्याकडेट लक र पूर्ण EFT एकीकरणले SuTRA लाई स्थानीय वित्तीय भ्रष्टाचार रोक्ने भरपर्दो प्रविधि कवच बनाउँछ ।',
    },
    rubric: [
      ['Described SuTRA unified GFS coding, appropriation blocks, and OAG audit reporting.', 'SuTRA को एकीकृत कोडिङ, बजेट रोक र OAG प्रतिवेदन समेटिएको ।'],
      ['Targeted disabling Ashadh backdating, enforcing direct SuTRA-EFT, and flagging split bills.', 'ब्याकडेट रोक, सिधा SuTRA-EFT र टुक्रिएको खरिद निगरानी सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4006',
    subject: 'Public Auditing & Beruju Classification',
    marks: 10,
    sourceTitle: 'Audit Act 2075 & OAG Beruju Classification Guidelines',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Classifying *Beruju* (Recoverable, Regularizable, Advance): Tailored Clearance Workflows',
      question:
        'Not all *Beruju* (audit irregularities) flagged by the Office of the Auditor General represent outright theft—yet treating missing receipts the same as cash embezzlement paralyzes clearance. Classify the statutory categories of *Beruju* and design differentiated resolution mechanisms.',
      introduction:
        'Accumulated *Beruju* exceeding hundreds of billions demands distinguishing fraudulent recoverable theft from procedural regularizable lapses.',
      sections: [
        [
          '1. Three Statutory Categories of *Beruju*',
          '1) *Recoverable (Asul Upa Garne)*: Unlawful overpayments, excess mobilization, tax shortfalls, or double billing requiring mandatory cash recovery with interest from culpable officials/contractors; 2) *Regularizable (Niyamit Garne)*: Technical procedural omissions (missing secondary minutes or delayed approvals without financial loss) cleared upon verified post-facto justification (*Sampareekshan*); 3) *Advance Outstanding (Peski Beruju)*: Unsettled travel or contractor advances awaiting final bills.',
        ],
        [
          '2. Differentiated Fast-Track Clearance & Accountability',
          'Prioritize forceful legal recovery on *Recoverable Beruju* via Kumari Chowk Central Tehsil/DTCO garnishment and CIAA/OAG referral; run time-bound Ministry/PAC verification camps clearing genuine procedural *Regularizable* items within 120 days after fixing internal lapses; and tie Secretaries’/CAOs’ annual performance contracts directly to net *Beruju* reduction percentages.',
        ],
      ],
      conclusion:
        'Separating ruthless recovery of *Asul Upa* theft from disciplined 120-day regularization camps prevents massive *Beruju* backlogs.',
    },
    ne: {
      title: 'बेरुजु वर्गीकरण (असुलउपर, नियमित र पेश्की) र वर्गअनुसार छरितो फर्स्योट कार्यविधि',
      question:
        'महालेखापरीक्षकले औँल्याउने सबै बेरुजु भ्रष्टाचार होइनन्; असुलउपर गर्नुपर्ने, नियमित गर्नुपर्ने र पेश्की बेरुजुबीचको कानुनी भिन्नता स्पष्ट पार्दै प्रत्येक वर्गको छरितो फर्स्योट र जवाफदेहिता कार्यविधि लेख्नुहोस् ।',
      introduction:
        'खर्बौँको सञ्चित बेरुजु घटाउन गम्भीर नगद असुली र सामान्य प्रक्रियागत त्रुटि नियमितीकरणलाई एउटै बास्केटमा नराखी अलग–अलग उपचार गर्नुपर्दछ ।',
      sections: [
        [
          '१. बेरुजुका तीन कानुनी वर्गहरू',
          '१) *असुलउपर गर्नुपर्ने*: कानुनविपरीत बढी भुक्तानी, दोहोरो खर्च वा कर चुहावट (ब्याजसहित नगद असुल अनिवार्य); २) *नियमित गर्नुपर्ने*: आर्थिक हानि नभएको तर कार्यविधि/कागजात अपुग (प्रमाणीकरण/सम्परीक्षणबाट फर्स्योट); ३) *पेश्की बेरुजु*: बिल पेस हुन बाँकी भ्रमण वा ठेक्का पेश्की ।',
        ],
        [
          '२. वर्ग–विशिष्ट फर्स्योट र उत्तरदायित्व प्रणाली',
          '*असुलउपर* बेरुजुमा कुमारी चोक र कोलेनिकाबाट तुरुन्त जायजेथा/तलब कट्टा र अख्तियार पठाउने; *नियमित* बेरुजुमा कमजोरी सच्याई १२० दिने सम्परीक्षण शिविर चलाउने तथा सचिव र CAO को कार्यसम्पादन करारमा बेरुजु फर्स्योट प्रतिशत जोड्ने व्यवस्था गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'असुलउपर बेरुजुमा कठोर असुली र नियमित बेरुजुमा समयबद्ध सम्परीक्षणले सञ्चित बेरुजु चाप उल्लेख्य घटाउँछ ।',
    },
    rubric: [
      ['Defined Asul Upa (recoverable), Niyamit (regularizable), and Peski (advance) accurately.', 'असुलउपर, नियमित र पेश्की बेरुजु तीन वर्ग सही छुट्याइएको ।'],
      ['Assigned distinct recovery (Kumari Chowk/CIAA) vs 120-day regularization and KPI links.', 'कठोर असुली, १२० दिने सम्परीक्षण र कार्यसम्पादन करार आबद्धता सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4007',
    subject: 'Public Sector Accounting Standards',
    marks: 5,
    sourceTitle: 'Nepal Public Sector Accounting Standards (NPSAS) & FCGO Reforms',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Cash Basis vs Accrual & Full NPSAS Adoption in Nepal’s Public Financial Reporting',
      question:
        'Nepal currently uses Cash-Basis IPSAS / NPSAS with supplemental disclosures—hiding unpaid contractor bills, accrued civil-service pension liabilities, and asset depreciation. Explain the transition roadmap toward Full Accrual NPSAS.',
      introduction:
        'Cash accounting shows only money that left the bank today, masking billions in unpaid Year-End construction liabilities due tomorrow.',
      sections: [
        [
          '1. Blind Spots of Cash-Basis Accounting',
          'Ministries defer paying verified December–June contractor invoices past Ashadh 31 just to make fiscal deficits look artificially low ("hidden arrears"), while ignoring physical depreciation of buildings/vehicles and exploding future pension obligations.',
        ],
        [
          '2. Phased Transition to Full Accrual NPSAS',
          'Begin with *Modified Accrual* inside CGAS and SuTRA—recording verified unpaid bills (*Accounts Payable*), receivables, fixed asset valuation via PAMS, and actuarial civil-service pension liabilities in annual Balance Sheets—while upskilling government accountants via ICAN/PEFA-aligned training before full Accrual NPSAS.',
        ],
      ],
      conclusion:
        'Moving systematically from Cash Basis through Modified Accrual PAMS/Payables toward Full Accrual NPSAS reveals true public net worth.',
    },
    ne: {
      title: 'नगद आधार बनाम प्रोद्भावी (Accrual) लेखा र पूर्ण NPSAS कार्यान्वयनको मार्गचित्र',
      question:
        'नेपालमा प्रचलित नगद–आधारित सरकारी लेखाले ठेकेदारको भुक्तानी गर्न बाँकी बक्यौता, सरकारी सम्पत्तिको ह्रासकट्टी र भविष्यको पेन्सन दायित्व लुकाउने गरेको छ । पूर्ण प्रोद्भावी NPSAS मा जाने चरणबद्ध सुधार लेख्नुहोस् ।',
      introduction:
        'केवल हातबाट नगद बाहिरिएको मात्र देखाउने नगद लेखाले राज्यको वास्तविक सम्पत्ति र दीर्घकालीन वित्तीय दायित्वको पूर्ण तस्बिर दिँदैन ।',
      sections: [
        [
          '१. नगद–आधारित लेखा प्रणालीका अँध्यारा पक्ष',
          'असार मसान्तमा घाटा कम देखाउन काम भइसकेका ठेक्का बिलको भुक्तानी अर्को वर्ष सार्ने ("लुकेको बक्यौता"), भौतिक सम्पत्तिको मूल्य ह्रास नलेख्ने र भविष्यको पेन्सन दायित्व अभिलेख बाहिरै रहने ।',
        ],
        [
          '२. परिमार्जित प्रोद्भावी हुँदै पूर्ण NPSAS तर्फ संक्रमण',
          'पहिले CGAS/SuTRA मा प्रमाणित भुक्तानी दायित्व (Accounts Payable), असुल पाउनुपर्ने रकम र PAMS मार्फत स्थिर सम्पत्ति मूल्याङ्कन समेट्ने *परिमार्जित प्रोद्भावी* अपनाउने तथा लेखा जनशक्तिलाई ICAN तालिम दिएर पूर्ण Accrual NPSAS मा जानुपर्दछ ।',
        ],
      ],
      conclusion:
        'परिमार्जित प्रोद्भावी लेखा र PAMS सम्पत्ति मूल्याङ्कनले राज्यको वास्तविक वित्तीय स्वास्थ्य र लुकेका दायित्व पारदर्शी बनाउँछन् ।',
    },
    rubric: [
      ['Exposed hidden contractor arrears, missing asset depreciation, and pension liabilities.', 'लुकेको बक्यौता, सम्पत्ति ह्रास र पेन्सन दायित्व बेवास्ता पहिचान गरिएको ।'],
      ['Outlined Modified Accrual intermediate step (Payables/PAMS) leading to Full Accrual NPSAS.', 'परिमार्जित प्रोद्भावी चरण र ICAN तालिमसहित पूर्ण NPSAS मार्गचित्र सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4008',
    subject: 'Intergovernmental Grant Accounting',
    marks: 5,
    sourceTitle: 'Intergovernmental Fiscal Management Act 2074 & FCGO Reconciliation',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Reconciling Conditional, Matching (*Samapurak*) & Special Grants Across Three Tiers',
      question:
        'Unspent conditional grants stranded at fiscal year-end, delayed matching (*Samapurak*) fund transfers, and mismatched federal–municipal grant records create massive reconciliation *Beruju*. Design clean grant-accounting procedures.',
      introduction:
        'Billions transferred vertically across three tiers require synchronized digital tracking so neither MoF nor municipalities misstate unspent balances.',
      sections: [
        [
          '1. Causes of Inter-Tier Grant Friction & *Beruju*',
          'Federal ministries release conditional grants late in Chaitra/Baishakh with impossible spending deadlines, municipalities fail to return unspent conditional balances before Ashadh 31, and matching/special project reimbursements lag across mismatched CGAS and SuTRA codes.',
        ],
        [
          '2. Automated CGAS–SuTRA Grant Synchronization',
          'Require automated electronic grant tagging linking CGAS releases directly to recipient SuTRA sub-codes so unspent conditional balances sweep back automatically at year-end unless multi-year rollover is pre-authorized; release conditional tranches early in Shrawan; and tie matching grant draws to verified physical progress milestones.',
        ],
      ],
      conclusion:
        'Early Shrawan conditional releases paired with automated CGAS–SuTRA code synchronization eliminate inter-tier grant reconciliation *Beruju*.',
    },
    ne: {
      title: 'तीन तहबीच सशर्त, समपूरक र विशेष अनुदानको मिलान तथा लेखा सुशासन',
      question:
        'ढिलो निकासा हुने सशर्त र समपूरक अनुदान वर्षान्तमा खर्च नभई रोकिँदा र सङ्घ–पालिका अभिलेख नमिल्दा ठुलो बेरुजु सिर्जना भएको छ । तीन तहबीच अनुदान लेखा मिलान र निकासा सुधार लेख्नुहोस् ।',
      introduction:
        'सङ्घ, प्रदेश र पालिकाबीच हस्तान्तरण हुने खर्बौँ अनुदानको कोड र फिर्ता प्रक्रिया एउटै डिजिटल प्रणालीमा नमिलेसम्म वित्तीय विवरण विश्वसनीय हुँदैन ।',
      sections: [
        [
          '१. अन्तर–तह अनुदान मिलान र बेरुजुका समस्या',
          'सङ्घीय मन्त्रालयले चैत–वैशाखमा ढिलो सशर्त बजेट पठाउनु, खर्च नभएको सशर्त रकम असारभित्र फिर्ता नहुनु तथा CGAS र SuTRA को अनुदान कोड आपसमा नमिल्नु ।',
        ],
        [
          '२. स्वचालित CGAS–SuTRA कोड आबद्धता र समयबद्ध निकासा',
          'साउनमै सशर्त अनुदान अख्तियारी पठाउने, CGAS निकासा र SuTRA प्राप्तिलाई स्वचालित एकल कोडमा जोडी खर्च नभएको रकम वर्षान्तमा स्वतः फिर्ता वा बहुवर्षीय स्वीकृति अद्यावधिक हुने व्यवस्था गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'साउनमै सशर्त निकासा र CGAS–SuTRA स्वचालित कोड मिलानले अनुदान हिसाब अन्तर र बेरुजु अन्त्य गर्दछन् ।',
    },
    rubric: [
      ['Identified late Chaitra conditional transfers, unreturned balances, and CGAS-SuTRA mismatch.', 'ढिलो निकासा, फिर्ता नहुने सशर्त रकम र कोड बेमेल पहिचान गरिएको ।'],
      ['Proposed Shrawan release, automated CGAS-SuTRA grant tagging, and year-end sweep.', 'साउन निकासा, स्वचालित कोड आबद्धता र वर्षान्त फिर्ता प्रविधि सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4009',
    subject: 'Emergency & Contingency Accounting',
    marks: 5,
    sourceTitle: 'Fiscal Procedures Act 2076 & DRRM Fund Management Rules',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Managing Contingency (*Bhaipari*) & Disaster Funds (*Prakop Kosh*) Without Bypassing Accountability',
      question:
        'Emergency disaster funds (*Prakop Kosh*) and Contingency allocations (*Bhaipari Aaune*) require rapid overnight relief deployment—yet relaxed procurement rules make them magnets for inflated tarpaulin/food billing. How do we combine emergency speed with clean audits?',
      introduction:
        'Disaster victims cannot wait 30 days for e-GP tenders, yet crises never excuse corrupt procurement padding.',
      sections: [
        [
          '1. Tension Between Emergency Speed & Fiduciary Controls',
          'Direct emergency purchasing under PPA Sec. 66 permits rapid single-source buying during floods/quakes; however, vague emergency declarations let offices stretch emergency exemptions months later to buy routine office gear or unverified relief rations.',
        ],
        [
          '2. Framework Pre-Contracts & Fast Digital Relief Audits',
          'Pre-qualify regional prices annually via *Standing Framework Contracts* for tarpaulins, blankets, dry rations, and Bailey bridges before monsoon strikes; pay cash relief directly to victims’ mobile/bank accounts rather than buying overpriced goods; and mandate public 15-day post-emergency itemized expenditure uploads + concurrent OAG real-time audit.',
        ],
      ],
      conclusion:
        'Pre-monsoon Framework Contracts, digital cash transfers, and 15-day public itemized disclosures keep relief fast and corruption-free.',
    },
    ne: {
      title: 'भैपरी आउने र विपद् व्यवस्थापन कोष (*Prakop Kosh*): द्रुत राहत र वित्तीय पारदर्शिता',
      question:
        'विपद्का बेला तत्काल उद्धार–राहतका लागि खरिद प्रक्रिया खुकुलो पारिँदा भैपरी र प्रकोप कोषमा त्रिपाल–खाद्यान्न बिल बढाउने अनियमितता देखिने गरेका छन् । आपत्कालीन गति र स्वच्छ लेखापरीक्षण कसरी सँगै मिलाउने, लेख्नुहोस् ।',
      introduction:
        'विपद् पीडितले ३० दिने बोलपत्र कुर्न सक्दैनन्, तर सङ्कटको नाममा पारदर्शिता र मूल्य परीक्षण छल्ने छुट पनि दिन मिल्दैन ।',
      sections: [
        [
          '१. आपत्कालीन गति र खरिद दुरुपयोगबीचको तनाव',
          'खरिद ऐन दफा ६६ को विशेष परिस्थिति प्रावधानलाई महिनौँसम्म तन्काएर नियमित सामान किन्ने र स्थानीय दरभन्दा दोब्बर बिल बनाउने प्रवृत्ति ।',
        ],
        [
          '२. पूर्व–ढाँचागत सम्झौता (Framework Contract) र समवर्ती लेखापरीक्षण',
          'मनसुनअघि नै त्रिपाल, कम्बल र खाद्यान्नको दररेट तय हुने *पूर्व–स्थायी ढाँचागत सम्झौता* गर्ने, सम्भव भएसम्म वस्तुको साटो पीडितको खातामा सिधा नगद पठाउने तथा खर्चको १५ दिनभित्र अनलाइन विवरण र समवर्ती लेखापरीक्षण गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'पूर्व–सम्झौता दररेट, सिधा डिजिटल नगद र १५–दिने सार्वजनिक विवरणले विपद् कोषलाई छिटो र निष्कलङ्क राख्दछन् ।',
    },
    rubric: [
      ['Flagged misuse of PPA Sec. 66 emergency exemptions past immediate crisis windows.', 'दफा ६६ विशेष खरिद छुटको अनावश्यक विस्तार र अधिक बिलिङ औँल्याइएको ।'],
      ['Proposed pre-monsoon Framework Contracts, cash transfers, and 15-day public disclosures.', 'पूर्व–ढाँचागत सम्झौता, नगद राहत र १५ दिने अनलाइन विवरण सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4010',
    subject: 'Public Debt & Cash Management',
    marks: 5,
    sourceTitle: 'Public Debt Management Act 2079 & PDMO Operations',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Public Debt Management Office (PDMO): Debt Recording, Yield Curves & Rollover Risk',
      question:
        'Following the Public Debt Management Act 2079, Nepal consolidated domestic and external debt administration under the Public Debt Management Office (PDMO). Explain PDMO’s operational tools to lower interest costs, stretch maturity profiles, and curb currency/rollover risks.',
      introduction:
        'As annual debt principal and interest servicing climbs past development spending, professional active debt management protects fiscal space.',
      sections: [
        [
          '1. Mandate & Portfolio Risks Managed by PDMO',
          'Previously fragmented between NRB (domestic T-bills/bonds) and MoF (external concessional loans), PDMO unifies debt issuance, DMFAS/CS-DRMS loan recording, and sovereign guarantees—addressing short-term T-bill rollover bunching and USD/JPY exchange-rate exposure.',
        ],
        [
          '2. Medium-Term Debt Strategy (MTDS) Execution',
          'Publish predictable quarterly domestic auction calendars building reliable benchmark 5-to-15-year sovereign yield curves, gradually shift short 91-day T-bills into longer Development Bonds smoothing annual maturities, match foreign borrowing strictly to foreign-exchange-earning hydro/export projects, and enforce strict PDMO debt-ceiling tracking.',
        ],
      ],
      conclusion:
        'Predictable benchmark bond calendars and MTDS maturity-stretching reduce sovereign borrowing costs and rollover vulnerability.',
    },
    ne: {
      title: 'सार्वजनिक ऋण व्यवस्थापन कार्यालय (PDMO): ऋण अभिलेख, ब्याज वक्र र नवीकरण जोखिम',
      question:
        'सार्वजनिक ऋण व्यवस्थापन ऐन २०७९ अनुसार आन्तरिक र वैदेशिक ऋण एकीकृत गरी गठन भएको PDMO को कार्यक्षेत्र व्याख्या गर्दै ब्याज लागत घटाउन, परिपक्वता अवधि लम्ब्याउन र विनिमय जोखिम रोक्न प्रयोग हुने औजार लेख्नुहोस् ।',
      introduction:
        'सावाँ–ब्याज भुक्तानी पुँजीगत बजेटभन्दा माथि उक्लिरहँदा ऋणको समयावधि र मुद्रा जोखिमको व्यावसायिक व्यवस्थापन अत्यावश्यक भएको छ ।',
      sections: [
        [
          '१. PDMO को एकीकृत दायित्व र जोखिम क्षेत्र',
          'पहिले राष्ट्र बैङ्क र अर्थ मन्त्रालयमा छरिएको आन्तरिक–बाह्य ऋण अभिलेख, सार्वभौम जमानी तथा अल्पकालीन ट्रेजरी बिल एकै वर्ष थुप्रिने (Rollover Risk) र डलर विनिमय जोखिम PDMO ले व्यवस्थापन गर्दछ ।',
        ],
        [
          '२. मध्यमकालीन ऋण रणनीति (MTDS) कार्यान्वयन',
          'निश्चित त्रैमासिक निष्कासन तालिका जारी गरी ५–१५ वर्षे बेन्चमार्क बन्ड ब्याज वक्र निर्माण गर्ने, ९१–दिने अल्पकालीन बिललाई दीर्घकालीन विकास ऋणपत्रमा सार्ने र वैदेशिक ऋण केवल उत्पादनशील तथा डलर–आर्जक आयोजनामा सीमित गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'त्रैमासिक बन्ड पात्रो र दीर्घकालीन परिपक्वता सन्तुलनले सार्वभौम ऋणको ब्याज र नवीकरण चाप नियन्त्रण गर्दछन् ।',
    },
    rubric: [
      ['Noted consolidation of domestic/external debt under Act 2079 PDMO and rollover/FX risks.', 'ऐन २०७९ अन्तर्गत PDMO एकीकरण र नवीकरण/विनिमय जोखिम समेटिएको ।'],
      ['Recommended predictable auction calendars, 5–15 yr benchmark yield curves, and MTDS alignment.', 'त्रैमासिक तालिका, ५–१५ वर्षे ऋणपत्र वक्र र MTDS सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4011',
    subject: 'Fiscal Transparency & Extrabudgetary Funds',
    marks: 5,
    sourceTitle: 'Fiscal Procedures Act 2076 & PEFA Extrabudgetary Standards',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Controlling Extrabudgetary Revolving Funds (*Ghumti Kosh*) & Off-Budget Statutory Boards',
      question:
        'Dozens of federal and provincial funds—such as Rural Telecom Development Fund, Foreign Employment Welfare Fund, and Road Maintenance Funds—hold tens of billions outside annual parliamentary appropriation scrutiny. Evaluate how to bring extrabudgetary funds under fiscal accountability.',
      introduction:
        'Off-budget earmarked funds create hidden idle cash pools prone to political diversion while Parliament debates tight regular budgets.',
      sections: [
        [
          '1. Governance Hazards of Extrabudgetary *Kosh* Silos',
          'Idle cash collects low interest in commercial banks while MoF borrows expensively elsewhere; spending decisions rest inside small ministerial boards rather than Appropriation Act floor debates; and OAG repeatedly flags dormant or misused revolving *Ghumti Kosh* pools.',
        ],
        [
          '2. Consolidating Visibility Without Breaking Statutory Purpose',
          'Subject every revolving and statutory fund to mandatory TSA cash consolidation (preserving ring-fenced sub-ledgers rather than separate commercial accounts), annex comprehensive annual *Extrabudgetary Fund Financial Statements* directly to the Jestha 15 Red Book, and enforce zero-tolerance sunset liquidation of dormant boards.',
        ],
      ],
      conclusion:
        'TSA sub-ledger consolidation and mandatory Red Book annexes bring extrabudgetary funds into full legislative sunlight.',
    },
    ne: {
      title: 'बजेट–बाहिरका कोष र घुम्ती कोष (Extrabudgetary Funds) को वित्तीय नियन्त्रण',
      question:
        'ग्रामीण दूरसञ्चार कोष, वैदेशिक रोजगार कल्याण कोष र विभिन्न घुम्ती कोषहरूमा अर्बौँ रकम संसदीय बजेट विनियोजनबाहिरै परिचालन भइरहेको छ । यिनलाई वित्तीय जवाफदेहिता र पारदर्शिताभित्र ल्याउने उपाय लेख्नुहोस् ।',
      introduction:
        'बजेटबाहिरका स्वायत्त कोषमा रकम निष्क्रिय बस्नु र संसदीय बहसविना खर्च हुनु सार्वजनिक वित्तीय व्यवस्थापन (PEFA) मापदण्ड विपरीत हो ।',
      sections: [
        [
          '१. बजेट–बाहिरका कोष र घुम्ती कोषका जोखिम',
          'संसद्को विनियोजन निगरानी छल्ने, वाणिज्य बैङ्कमा निष्क्रिय नगद थुप्रिने र साना बोर्डको तजबिजमा अनुत्पादक खर्च हुने खतरा रहन्छ ।',
        ],
        [
          '२. TSA उप–खाता एकीकरण र रेडबुक अनुसूची पारदर्शिता',
          'ऐनले तोकेको उद्देश्य सुरक्षित राखी नगद मात्र TSA भित्रको *छुट्टै उप–लेजर (Ring-Fenced Sub-Ledger)* मा एकीकृत गर्ने, जेठ १५ को बजेटसँगै सबै कोषको आय–व्यय अनुसूची संसद्मा पेस गर्ने र काम सकिएका घुम्ती कोष खारेज गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'TSA उप–लेजर एकीकरण र रेडबुक अनुसूचीले स्वायत्त कोषहरूको उद्देश्य नमासी पूर्ण संसदीय पारदर्शिता कायम गर्दछन् ।',
    },
    rubric: [
      ['Diagnosed idle cash, bypassed parliamentary appropriation, and dormant Ghumti Kosh.', 'निष्क्रिय नगद, संसदीय निगरानी छली र घुम्ती कोष जोखिम औँल्याइएको ।'],
      ['Proposed TSA ring-fenced sub-ledgers, Red Book annexes, and dormant sunsetting.', 'TSA उप–लेजर, रेडबुक अनुसूची र निष्क्रिय कोष खारेजी सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4012',
    subject: 'Cash Accounting & Suspense Controls',
    marks: 5,
    sourceTitle: 'FCGO Accounting Manual & Fiscal Rules 2077',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Monthly Bank Reconciliation (*Bank Hisab Milan*) & Preventing Suspense/Deposit (*Dharauti*) Abuse',
      question:
        'Why are timely monthly Bank Reconciliation Statements (*Bank Hisab Milan*) and strict Deposit (*Dharauti*) ledger aging mandatory under FCGO accounting rules? Explain fraud patterns hidden inside unreconciled bank differences and unclaimed *Dharauti* balances.',
      introduction:
        'An unreconciled bank discrepancy or neglected 10-year *Dharauti* deposit account is one of the easiest places for cash skimming and embezzlement to hide.',
      sections: [
        [
          '1. Fraud & Misstatement Risks',
          'Skipping monthly *Bank Hisab Milan* hides unauthorized withdrawals, unrecorded interest, or bounced revenue checks; similarly, leaving expired bid-security/retention deposits (*Dharauti*) sitting un-reconciled for years invites fraudulent fake-refund claims instead of lawful forfeiture into Revenue.',
        ],
        [
          '2. Automated Ledger Hygiene & Statutory Forfeiture Enforcement',
          'Enforce automated daily bank-statement feeds inside CGAS/SuTRA freezing next-month check/EFT approvals if the prior month’s *Bank Hisab Milan* remains unsigned past the 7th; audit *Dharauti* aging quarterly; and transfer unclaimed statutory-expired *Dharauti* balances straight into Consolidated Fund Revenue.',
        ],
      ],
      conclusion:
        'Automated 7th-of-month reconciliation locks and quarterly *Dharauti* aging transfers close silent accounting fraud doors.',
    },
    ne: {
      title: 'मासिक बैङ्क हिसाब मिलान र धरौटी (Dharauti) खाताको समयबद्ध व्यवस्थापन',
      question:
        'सरकारी लेखा प्रणालीमा प्रत्येक महिनाको बैङ्क हिसाब मिलान र धरौटी श्रेस्ताको म्याद अनुगमन किन अनिवार्य गरिन्छ ? मिलान नभएको फरक र वर्षौँ थुप्रिएको धरौटीमा लुक्ने अनियमितता र नियन्त्रण उपाय लेख्नुहोस् ।',
      introduction:
        'बैङ्क स्टेटमेन्ट र सरकारी श्रेस्ता नमिलाउने तथा म्याद नाघेको धरौटी राजस्व दाखिला नगर्ने प्रवृत्तिले नगद हिनामिना लुकाउने जोखिम बढाउँछ ।',
      sections: [
        [
          '१. मिलान र धरौटी उपेक्षामा लुक्ने जोखिम',
          'मासिक मिलान नगर्दा अनधिकृत भुक्तानी, बाउन्स चेक वा बैङ्क ब्याज छुट्ने हुन्छ भने म्याद सकिएको बोलपत्र/कार्यान्वयन धरौटी राजस्व दाखिला नगरी राख्दा नक्कली फिर्ता दाबी हुने जोखिम रहन्छ ।',
        ],
        [
          '२. स्वचालित मिलान र म्याद–आधारित राजस्व दाखिला',
          'अर्को महिनाको ७ गतेभित्र अघिल्लो महिनाको *बैङ्क हिसाब मिलान* प्रणालीमा प्रमाणित नभए भुक्तानी रोक्का हुने व्यवस्था गर्ने र त्रैमासिक धरौटी उमेर विश्लेषण गरी कानुनी म्याद नाघेको धरौटी स्वतः सञ्चित कोषमा सार्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्रणाली–आबद्ध ७ गतेको मिलान कडाइ र म्याद नाघेका धरौटी राजस्व दाखिलाले लेखा हिनामिनाको बाटो बन्द गर्दछन् ।',
    },
    rubric: [
      ['Linked unreconciled differences and aged Dharauti balances to cash skimming/fake refunds.', 'बैङ्क फरक र पुरानो धरौटीबाट हुने हिनामिना/नक्कली फिर्ता जोखिम पहिचान गरिएको ।'],
      ['Proposed automated 7th-day sign-off locks and quarterly Dharauti-to-Revenue sweeps.', '७ गतेको स्वचालित मिलान कडाइ र धरौटी राजस्व दाखिला सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4013',
    subject: 'Year-End Spending & Multi-Year Commitments',
    marks: 10,
    sourceTitle: 'Fiscal Procedures Act 2076 & MoF Source-Consent Guidelines',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Curbing Year-End Ashadh Spending & Enforcing Multi-Year Source-Consent (*Srot Sunishchitata*)',
      question:
        'Over 35%–45% of Nepal’s capital expenditure routinely occurs in the final month of Ashadh alongside billions in unbudgeted multi-year "Source Consents" (*Srot Sunishchitata*) piling up liabilities for future Finance Ministers. Analyze statutory controls fixing both abuses.',
      introduction:
        'Last-minute Ashadh spending wastes money on washed-away monsoon blacktop, while unchecked multi-year source consents mortgage tomorrow’s budgets silently.',
      sections: [
        [
          '1. Twin Distortions: Ashadh Flush vs Unfunded *Srot Sunishchitata*',
          'Rushed June/July bill approvals incentivize substandard rainy-season civil works and fake advance parking; simultaneously, ministries obtain politically pressured MoF *Srot Sunishchitata* commitments far exceeding future MTEF ceilings—creating crushing unpaid contractor arrears (*Bakyauta*) two years later.',
        ],
        [
          '2. Enforcing Quarterly Release Caps & Hard Multi-Year Ceilings',
          'Enforce Fiscal Rules caps limiting Ashadh expenditure strictly to verified ongoing multi-year works while halting fresh civil starts after Chaitra; cap aggregate annual MoF *Srot Sunishchitata* issuance strictly within 30%–40% of projected MTEF capital headroom backed by mandatory LMBIS multi-year commitment accounting; and penalize delayed contractor bill verifications inside Q1–Q3.',
        ],
      ],
      conclusion:
        'Capping aggregate *Srot Sunishchitata* inside MTEF headroom and curbing fresh late-year works restores multi-year fiscal credibility.',
    },
    ne: {
      title: 'असारे खर्च नियन्त्रण र बहुवर्षीय स्रोत सुनिश्चितता (Srot Sunishchitata) को अनुशासन',
      question:
        'पुँजीगत बजेटको ३५–४५% रकम असारमै खर्च हुने र असीमित बहुवर्षीय स्रोत सुनिश्चितताले भावी वर्षको बजेटमा थिचोमिचो पार्ने दोहोरो समस्या विश्लेषण गर्दै नियमावली २०७७ र LMBIS आधारित नियन्त्रण उपाय लेख्नुहोस् ।',
      introduction:
        'बर्खाको झरीमा हतारमा गरिने असारे कालोपत्रे र आयस्रोत नहेरी बाँडिने बहुवर्षीय ठेक्का सहमतिले पुँजीगत खर्चको गुणस्तर र वित्तीय सन्तुलन दुवै बिगारेका छन् ।',
      sections: [
        [
          '१. असारे बाढी र अनियन्त्रित बहुवर्षीय दायित्वको दोहोरो सङ्कट',
          'अन्तिम महिनामा कमसल काम र नक्कली बिल बन्ने गर्दछ भने MTEF क्षमताबाहिरको *स्रोत सुनिश्चितता* ले पछि ठेकेदारलाई भुक्तानी दिन नसकिने बक्यौता सङ्कट सिर्जना गर्दछ ।',
        ],
        [
          '२. त्रैमासिक सीमा र MTEF–आबद्ध बहुवर्षीय सिलिङ',
          'चैतपछि नयाँ निर्माण ठेक्का सुरु गर्न रोक्ने र असारमा निरन्तर बहुवर्षीय कामबाहेक भुक्तानी सीमा तोक्ने; तसेच कुल स्रोत सुनिश्चितता MTEF पुँजीगत सीमाको ३०–४०% भित्र LMBIS मा प्रतिबद्धता लेखाङ्कनसहित मात्र जारी गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'MTEF भित्र बहुवर्षीय स्रोत सुनिश्चितताको कडा सिलिङ र चैतपछिको नयाँ काम रोकले असारे विकृति र बक्यौता समाप्त गर्दछन् ।',
    },
    rubric: [
      ['Linked Ashadh 35–45% spending surges and unchecked Srot Sunishchitata to future arrears.', 'असारे ३५–४५% खर्च र अनियन्त्रित स्रोत सुनिश्चितता बक्यौता पहिचान गरिएको ।'],
      ['Proposed Chaitra new-start cutoffs and MTEF-capped LMBIS commitment accounting.', 'चैतपछिको रोक र MTEF–सीमित LMBIS प्रतिबद्धता लेखा सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4014',
    subject: 'Fiscal Risk & SOE On-Lending',
    marks: 5,
    sourceTitle: 'Public Debt Management Act 2079 & MoF Contingent Liability Rules',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Monitoring On-Lent Loans & Sovereign Guarantees Extended to Public Enterprises',
      question:
        'MoF frequently passes external DFI loans down to Public Enterprises (NEA, Melamchi, NAC, Nepal Telecom) via Subsidiary Loan Agreements (*On-Lending*) or backs aircraft/hydro debt with Sovereign Guarantees—yet defaults turn into silent taxpayer bailouts. Outline risk controls.',
      introduction:
        'A sovereign guarantee looks cost-free on Budget Day, yet becomes sudden real debt if the borrowing state corporation mismanages cashflows.',
      sections: [
        [
          '1. Silent Defaults on Subsidiary On-Lent Debt',
          'Several SOEs (like NAC and water utilities) treat government on-lent foreign loans like soft grants—accumulating billions in unpaid principal and interest arrears without penalty enforcement.',
        ],
        [
          '2. Risk-Based Guarantee Fees & Escrow Cash Sweeps',
          'Require formal PDMO Fiscal Risk & Cashflow Credit Scoring prior to any Sovereign Guarantee or On-Lending agreement; charge risk-weighted annual guarantee fees; institute automated *Revenue Escrow Intercept* clauses on utility/airline receivables if principal payments lag >60 days; and report total guaranteed exposure in annual Fiscal Risk Statements.',
        ],
      ],
      conclusion:
        'Credit-scored guarantee fees and automated revenue-escrow intercepts prevent SOE defaults from draining the Treasury silently.',
    },
    ne: {
      title: 'सार्वजनिक संस्थानलाई दिइने पुनर–ऋण (On-Lending) र सार्वभौम जमानी जोखिम नियन्त्रण',
      question:
        'अर्थ मन्त्रालयले संस्थानहरूलाई वैदेशिक ऋण पुनर–ऋण (Subsidiary Loan) का रूपमा दिँदा वा विमान–ऊर्जा खरिदमा सार्वभौम जमानी बसिदिँदा संस्थानले सावाँ–ब्याज नतिर्ने समस्या छ । वित्तीय जोखिम नियन्त्रण उपाय लेख्नुहोस् ।',
      introduction:
        'बजेटका दिन निःशुल्क देखिने सरकारी जमानी र पुनर–ऋण संस्थानको कमजोर कार्यसम्पादनका कारण करदातामाथिको प्रत्यक्ष ऋण बन्ने जोखिम उच्च हुन्छ ।',
      sections: [
        [
          '१. पुनर–ऋण र जमानीमा देखिने मौन डिफल्ट',
          'कतिपय संस्थान र खानेपानी बोर्डले सरकारी पुनर–ऋणलाई अनुदानसरह ठानी वर्षौँ सावाँ–ब्याज नतिरी अर्बौँ बक्यौता थुपारेका छन् ।',
        ],
        [
          '२. क्रेडिट मूल्याङ्कन, जमानी शुल्क र एस्क्रो कट्टा उपाय',
          'जमानी वा पुनर–ऋणअघि PDMO बाट अनिवार्य जोखिम–नगद प्रवाह मूल्याङ्कन गर्ने, जोखिमअनुसारको वार्षिक जमानी शुल्क लिने, ६० दिन भाखा नाघेमा संस्थानको राजस्व खाताबाट सिधा कट्टा हुने *एस्क्रो सर्त* राख्ने र बजेटमा जमानी जोखिम प्रतिवेदन समेटिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'जोखिम–आधारित जमानी शुल्क र एस्क्रो स्वचालित असुलीले संस्थानको ऋण डिफल्टबाट राज्यकोष जोगाउँछन् ।',
    },
    rubric: [
      ['Exposed SOEs treating MoF on-lent loans like grants and guarantee bailout risk.', 'संस्थानले पुनर–ऋणलाई अनुदान ठान्ने र जमानी जोखिम औँल्याइएको ।'],
      ['Proposed PDMO credit scoring, annual guarantee fees, and 60-day escrow revenue intercept.', 'PDMO मूल्याङ्कन, जमानी शुल्क र एस्क्रो कट्टा उपाय सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4015',
    subject: 'Field Cash & Imprest Controls',
    marks: 5,
    sourceTitle: 'Financial Procedures Rules 2077 (Imprest / Sana Kharcha)',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Petty Cash & Imprest Fund (*Sana Kharcha*) Safeguards in Remote Field & Border Offices',
      question:
        'Even in an era of TSA and EFT, remote border outposts, agricultural stations, and rural offices require small *Imprest/Petty Cash* (*Sana Kharcha*) floats for urgent fuel, postage, or minor repairs. Explain imprest replenishment rules preventing petty-cash leakage.',
      introduction:
        'Uncontrolled open cash floats invite forged tea/stationery bills and permanent IOUs unless governed by strict fixed-imprest replenishment.',
      sections: [
        [
          '1. Imprest System Mechanics (*Fixed Float + Vouched Replenishment*)',
          'Under the Imprest model, an authorized small fixed cash ceiling (e.g., NPR 10,000–25,000) is maintained so *Cash on Hand + Paid Vouchers* always equals the fixed float; cash is replenished strictly against audited receipts via EFT rather than topping up unvouched cash.',
        ],
        [
          '2. Modern Digital Micro-Card & Anti-Splitting Controls',
          'Prevent breaking large NPR 50,000 procurements into five NPR 10,000 petty-cash bills ("split-billing") via quarterly ledger pattern reviews; adopt corporate government prepaid/QR micro-expense cards with real-time photo-receipt uploads inside CGAS; and mandate surprise monthly cash-box counts by the Office Head.',
        ],
      ],
      conclusion:
        'Fixed-imprest audits, surprise cash counts, and QR micro-expense logging eliminate petty-cash tampering in remote field offices.',
    },
    ne: {
      title: 'साना खर्च र इम्प्रेस्ट कोष (Imprest Fund) को आन्तरिक नियन्त्रण सुरक्षा',
      question:
        'TSA र EFT लागू भए पनि दुर्गम र फिल्ड कार्यालयमा तत्काल मर्मत, हुलाक र साना खर्चका लागि इम्प्रेस्ट (साना खर्च) रकम चलाइन्छ । नक्कली चिया–स्टेसनरी बिल र खरिद टुक्र्याउने दुरुपयोग रोक्ने लेखा सुरक्षा नियम लेख्नुहोस् ।',
      introduction:
        'तोकिएको सानो नगद सीमाभित्र कडा भौचर–आधारित शोधभर्ना प्रणाली नअपनाए साना खर्च कोष दुरुपयोगको सजिलो छिद्र बन्दछ ।',
      sections: [
        [
          '१. स्थिर इम्प्रेस्ट प्रणालीको नियम',
          'निश्चित स्थिर सीमा (जस्तै रु. १०–२५ हजार) तोकी *हातमा रहेको नगद + खर्च भएका सक्कल बिल = कुल इम्प्रेस्ट सीमा* सधैँ बराबर रहने र प्रमाणित बिलका आधारमा मात्र EFT बाट शोधभर्ना दिइन्छ ।',
        ],
        [
          '२. बिल टुक्र्याउने रोक र आकस्मिक नगद जाँच',
          'ठुलो खरिदलाई सानो बिलमा टुक्र्याउने प्रवृत्ति रोक्न त्रैमासिक विश्लेषण गर्ने, सरकारी QR/प्रिपेड सूक्ष्म कार्डमार्फत बिलको फोटो सिधै CGAS मा अपलोड गर्ने र कार्यालय प्रमुखबाट मासिक आकस्मिक नगद मिलान गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्थिर इम्प्रेस्ट शोधभर्ना, डिजिटल फोटो–भौचर र आकस्मिक नगद गणनाले फिल्ड कार्यालयको साना खर्च पारदर्शी राख्दछन् ।',
    },
    rubric: [
      ['Defined Fixed Imprest formula (Cash on Hand + Verified Receipts = Authorized Float).', 'स्थिर इम्प्रेस्ट सूत्र (नगद + प्रमाणित बिल = तोकिएको कोष) स्पष्ट गरिएको ।'],
      ['Addressed split-billing, QR photo-receipt uploads, and surprise physical cash counts.', 'बिल टुक्र्याउने रोक, QR अपलोड र आकस्मिक नगद जाँच सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4016',
    subject: 'Budget Classification & Chart of Accounts',
    marks: 5,
    sourceTitle: 'FCGO Harmonized Chart of Accounts (GFS 2014 / COFOG)',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Harmonized Chart of Accounts & GFS/COFOG Coding for Three-Tier Fiscal Consolidation',
      question:
        'Explain why Nepal adopted a unified IMF GFS-aligned Economic and COFOG Functional Chart of Accounts across Federal, Provincial, and 753 Municipal ledgers—and how inaccurate budget coding distorts fiscal policy.',
      introduction:
        'Policymakers cannot compare how much Nepal invests in healthcare vs capital roads across 761 governments unless every tier records expenses under identical codes.',
      sections: [
        [
          '1. Multi-Dimensional Chart of Accounts Structure',
          'Nepal’s Harmonized Chart of Accounts combines Administrative (ministry/municipality), Economic (salaries 21111, capital buildings 31111, grants 26331), Functional (COFOG health/education), Program/Project, and Funding Source dimensions—aligned with IMF GFS 2014.',
        ],
        [
          '2. Correcting Deliberate & Accidental Misclassification',
          'Prevent spending units from hiding routine recurrent vehicles/salaries/allowances inside Capital codes (*31xxx* "disguised recurrent") by tightening CGAS/SuTRA automated program-type locks and enforcing OAG compliance checks on capital vs recurrent classification.',
        ],
      ],
      conclusion:
        'Strict automated coding locks stop disguising recurrent perks inside capital codes while enabling accurate 761-government consolidation.',
    },
    ne: {
      title: 'एकीकृत लेखा तालिका (Chart of Accounts) र GFS/COFOG बजेट वर्गीकरणको महत्त्व',
      question:
        'सङ्घ, ७ प्रदेश र ७५३ पालिका गरी ७६१ सरकारमा एकरूप IMF GFS/COFOG आधारित आर्थिक र कार्यात्मक लेखा तालिका किन लागू गरिएको हो ? गलत शीर्षक वर्गीकरण ("लुकेको चालु खर्च") रोक्ने उपाय लेख्नुहोस् ।',
      introduction:
        'सबै तहका सरकारले एउटै आर्थिक र कार्यात्मक सङ्केत प्रयोग नगरेसम्म देशभरको वास्तविक शिक्षा, स्वास्थ्य र पुँजीगत खर्च एकीकृत विश्लेषण गर्न असम्भव हुन्छ ।',
      sections: [
        [
          '१. बहु–आयामिक एकीकृत लेखा तालिका संरचना',
          'प्रशासनिक, आर्थिक (तलब २११११, पुँजीगत निर्माण ३११११), कार्यात्मक (COFOG), कार्यक्रम र स्रोत कोडको संयोजनले IMF GFS २०१४ अनुरूप तुलनायोग्य वित्तीय डेटा दिन्छ ।',
        ],
        [
          '२. पुँजीगत कोडभित्र चालु खर्च लुकाउने प्रवृत्तिको रोकथाम',
          'तालिम, भत्ता र कार्यालय उपभोग खर्चलाई पुँजीगत निर्माण शीर्षकमा जोड्ने विकृति रोक्न CGAS/SuTRA मा कडा प्रविष्टि–नियम र महालेखापरीक्षणमा वर्गीकरण परीक्षण अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्रणाली–आधारित कोड कडाइले पुँजीगतभित्र चालु खर्च लुकाउने अभ्यास रोकी ७६१ सरकारको यथार्थपरक वित्तीय प्रतिवेदन दिन्छ ।',
    },
    rubric: [
      ['Mapped Administrative, Economic, Functional (COFOG), Program, and Source dimensions.', 'प्रशासनिक, आर्थिक, कार्यात्मक (COFOG), कार्यक्रम र स्रोत कोड समेटिएको ।'],
      ['Targeted disguised recurrent perks inside capital codes via CGAS/SuTRA system locks.', 'पुँजीगत कोडमा चालु खर्च लुकाउने विकृति रोक सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4017',
    subject: 'Treasury Pre-Payment Controls',
    marks: 5,
    sourceTitle: 'Financial Comptroller General Office (FCGO) & DTCO Mandate',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Role of FCGO & District Treasury Offices (DTCOs) in Pre-Payment Expenditure Control',
      question:
        'Explain the constitutional and statutory role of Nepal’s Financial Comptroller General Office (FCGO) and District Treasury Comptroller Offices (DTCOs)—evaluating how pre-payment voucher verification prevents illegal disbursements without causing undue bottlenecks.',
      introduction:
        'Independent treasury gatekeeping stops irregular payments *before* public money leaves the bank—far more effectively than chasing *Beruju* years later.',
      sections: [
        [
          '1. Gatekeeping & Consolidation Mandate of FCGO/DTCO',
          'DTCOs verify budget availability, authorized signatures, tax/TDS withholding deductions, and statutory compliance prior to releasing TSA EFT disbursements—while also conducting district internal audits and consolidating Consolidated Fund accounts for OAG.',
        ],
        [
          '2. Balancing Pre-Audit Rigor With Electronic Speed',
          'Eliminate physical file-carrying ("*File Bokera Kolenika*") by deploying full paperless digital-signature EFT workflows inside CGAS where DTCOs check clear checklists within 24–48 hours—avoiding both rubber-stamping and bribe-seeking payment holds.',
        ],
      ],
      conclusion:
        'Paperless 48-hour CGAS-EFT checklists combine strict DTCO pre-payment gatekeeping with frictionless vendor settlement.',
    },
    ne: {
      title: 'म.ले.नि.का. (FCGO) र कोष तथा लेखा नियन्त्रक कार्यालय (DTCO) को भुक्तानीपूर्व नियन्त्रण भूमिका',
      question:
        'सरकारी खर्च निकासाअघि हुने कोलेनिका (DTCO) को पूर्व–जाँच (Pre-Payment Control) ले अनियमितता रोक्न खेल्ने भूमिका स्पष्ट पार्दै फाइल अड्किने ढिलासुस्ती हटाउने कागजरहित सुधार सुझउनुहोस् ।',
      introduction:
        'पैसा खाताबाट निस्किएपछि वर्षौँ बेरुजु पछ्याउनुभन्दा भुक्तानीअगावै नियमसम्मत जाँच गर्नु सार्वजनिक कोष सुरक्षाको सबैभन्दा प्रभावकारी उपाय हो ।',
      sections: [
        [
          '१. म.ले.नि.का. र कोलेनिकाको पूर्व–नियन्त्रण दायित्व',
          'बजेट मौज्दात, अधिकारप्राप्त हस्ताक्षर, अग्रिम कर कट्टी (TDS) र कानुनी रीत जाँचेर मात्र TSA/EFT निकासा दिनुका साथै आन्तरिक लेखापरीक्षण र एकीकृत वित्तीय विवरण तयार पार्दछन् ।',
        ],
        [
          '२. डिजिटल हस्ताक्षर र ४८–घण्टे कागजरहित जाँच सुधार',
          '"फाइल बोकेर कोलेनिका धाउने" प्रथा अन्त्य गर्न CGAS मा डिजिटल हस्ताक्षरसहितको कागजरहित कार्यप्रवाह चलाउँदै स्पष्ट चेकलिस्टमा २४–४८ घण्टाभित्र EFT स्वीकृति वा लिखित कैफियत अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'कागजरहित CGAS डिजिटल जाँच र ४८–घण्टे समयसीमाले कोलेनिकाको वित्तीय पहरेदारीलाई छिटो र पारदर्शी बनाउँछन् ।',
    },
    rubric: [
      ['Described DTCO pre-payment budget, signature, TDS, and compliance checks before EFT.', 'कोलेनिकाको बजेट, हस्ताक्षर, TDS र रीत पूर्व–जाँच स्पष्ट गरिएको ।'],
      ['Recommended paperless digital-signature CGAS routing with 24–48 hr SLA checklists.', 'कागजरहित डिजिटल CGAS र २४–४८ घण्टे समयसीमा सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4018',
    subject: 'Revenue Accounting & Non-Tax Fees',
    marks: 5,
    sourceTitle: 'FCGO Revenue Accounting System & Non-Tax Fee Rules',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Strengthening Revenue Accounting & Curbing Non-Tax User-Fee Leakage',
      question:
        'While income tax and customs use automated portals, thousands of non-tax departmental fees (passport/license fines, forest royalties, court penalties, municipal park/parking charges) still suffer cash-receipt skimming. Design end-to-end Revenue Accounting controls.',
      introduction:
        'Revenue accounting integrity ensures every rupee paid by citizens reaches the Consolidated Fund on the same day without intermediary skimming.',
      sections: [
        [
          '1. Cash-Receipt Skimming & Delayed Deposits',
          'Paper receipt books (*Rasid*) issued at rural checkposts, hospital counters, and municipal parking booths risk duplicate numbering, understated cash tallies, and week-long personal cash holding before bank deposit.',
        ],
        [
          '2. Cashless QR/RMIS & Real-Time Consolidated Fund Routing',
          'Mandate FCGO Revenue Management Information System (RMIS) electronic voucher codes and instant bank/wallet QR payments eliminating manual cash handling at all public counters; require daily automated bank-to-TSA revenue sweeps; and match sequential pre-numbered receipts digitally where remote offline tickets remain unavoidable.',
        ],
      ],
      conclusion:
        'Universal RMIS QR collection and daily TSA sweeps eliminate cash skimming across non-tax departmental counters.',
    },
    ne: {
      title: 'राजस्व लेखा सुदृढीकरण र गैर–कर सरकारी शुल्क चुहावट नियन्त्रण',
      question:
        'आयकर र भन्सारमा डिजिटल प्रणाली भए पनि दण्ड–जरिवाना, वन रोयल्टी, अदालत शुल्क र स्थानीय पार्किङ–हाटबजारजस्ता गैर–कर शुल्कमा नगद रसिद हिनामिना हुने जोखिम छ । पूर्ण राजस्व लेखा नियन्त्रण प्रणाली लेख्नुहोस् ।',
      introduction:
        'नागरिकले तिरेको हरेक रुपैयाँ बिनाचुहावट सोही दिन राज्यको सञ्चित कोषमा दाखिला हुनु राजस्व प्रशासनको न्यूनतम सुशासन हो ।',
      sections: [
        [
          '१. नगद रसिद र गैर–कर शुल्कका चुहावट',
          'हातले काटिने रसिद ठेलीमा दोहोरो अङ्क, कम रकम लेख्ने, लामो समय कर्मचारीले नगद राखी ढिलो बैङ्क दाखिला गर्ने जोखिम रहन्छ ।',
        ],
        [
          '२. नगदरहित RMIS/QR र दैनिक स्वचालित दाखिला सुधार',
          'सबै कार्यालयका गैर–कर काउन्टरमा म.ले.नि.का. को RMIS भौचर कोड र सिधा बैङ्क/वालेट QR भुक्तानी अनिवार्य गर्ने, सङ्कलित रकम दैनिक स्वतः सञ्चित कोषमा जाने र दुर्गममा मात्र डिजिटल क्रमसङ्ख्या मिलान लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'नगदरहित RMIS–QR सङ्कलन र दैनिक सञ्चित कोष मिलानले गैर–कर राजस्व चुहावट अन्त्य गर्दछन् ।',
    },
    rubric: [
      ['Identified manual paper-receipt skimming and deposit delays in non-tax user fees.', 'गैर–कर शुल्कमा हातले काटिने रसिद हिनामिना र ढिलो दाखिला पहिचान गरिएको ।'],
      ['Mandated FCGO RMIS e-vouchers, QR cashless counters, and daily TSA sweeps.', 'RMIS ई–भौचर, QR भुक्तानी र दैनिक TSA दाखिला सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4019',
    subject: 'Consolidated Fund Discipline',
    marks: 5,
    sourceTitle: 'Constitution Art. 115 & Fiscal Procedures Act 2076',
    sourcePath: CONST_PDF,
    en: {
      title: 'Prohibition of Direct Revenue-to-Expenditure Offsetting (*Aamdani Batai Kharcha*)',
      question:
        'Explain the constitutional "Gross Budgeting" rule under Articles 115–116 prohibiting public offices, hospitals, or municipalities from spending collected fees directly before depositing them into the Consolidated Fund (*Aamdani Batai Kharcha*).',
      introduction:
        'Allowing agencies to spend cash fees directly off the counter destroys budget ceilings, hides real public spending totals, and encourages informal kickbacks.',
      sections: [
        [
          '1. Constitutional Gross Budgeting Principle (Arts. 115–116)',
          'All revenues received by Government must flow gross into the Federal/Provincial/Local Consolidated Fund (*Sanchit Kosh*), and zero rupees may be spent without statutory Appropriation Act authorization—strictly banning *Aamdani Batai Kharcha* (netting receipts directly against expenses).',
        ],
        [
          '2. Enforcing Legal Revenue-Sharing Mechanisms Instead of Netting',
          'Even when municipal clinics or park committees are permitted to retain shares of service user fees, every rupee collected must first enter TSA/SuTRA Consolidated Fund accounts cleanly and be drawn back transparently via authorized budget expenditure lines.',
        ],
      ],
      conclusion:
        'Enforcing strict gross deposit into the Consolidated Fund preserves legislative oversight over every public rupee collected and spent.',
    },
    ne: {
      title: 'आम्दानीबाटै सोझै खर्च (*Aamdani Batai Kharcha*) निषेध र सञ्चित कोष अनुशासन',
      question:
        'संविधानको धारा ११५ र ११६ बमोजिम सरकारी कार्यालय वा पालिकाले उठाएको शुल्क सोझै खर्च नगरी पहिले सञ्चित कोषमा दाखिला गर्नुपर्ने "कुल बजेटिङ" सिद्धान्त र यसको उल्लङ्घनले पार्ने वित्तीय असर स्पष्ट पार्नुहोस् ।',
      introduction:
        'उठाएको राजस्व खातामा जम्मा नगरी सिधै खर्च गर्दा संसद्को बजेट नियन्त्रण र कुल आय–व्ययको पारदर्शिता समाप्त हुन्छ ।',
      sections: [
        [
          '१. कुल बजेटिङ र सञ्चित कोषको संवैधानिक नियम (धारा ११५–११६)',
          'सरकारलाई प्राप्त सबै राजस्व जम्मा रूपमा सञ्चित कोषमा दाखिला हुनुपर्दछ र विनियोजन ऐनको अख्तियारीबिना "आम्दानीबाटै सोझै खर्च" गर्न पूर्णतः निषेध गरिएको छ ।',
        ],
        [
          '२. समिति र स्थानीय काउन्टरमा वैधानिक कार्यान्वयन',
          'अस्पताल वा पार्क समितिले शुल्कको निश्चित प्रतिशत प्रयोग गर्न पाउने अवस्थामा समेत पहिले पूरा रकम RMIS/SuTRA सञ्चित कोषमा दाखिला गरी विनियोजित बजेट शीर्षकबाटै निकासा लिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'शतप्रतिशत राजस्व सञ्चित कोष दाखिला र विनियोजित निकासा नियमले लेखा पारदर्शिता र संसदीय सर्वोच्चता जोगाउँछन् ।',
    },
    rubric: [
      ['Cited Arts. 115–116 gross Consolidated Fund deposit rule and Appropriation mandate.', 'धारा ११५–११६ को कुल सञ्चित कोष दाखिला र विनियोजन नियम समेटिएको ।'],
      ['Clarified that even retained user-fee shares must route via gross deposit + budget line.', 'अस्पताल/समिति शुल्कसमेत पहिले दाखिला भई बजेटबाट निकासा हुनुपर्ने स्पष्ट गरिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4020',
    subject: 'Office Transfer & Accountability Handover',
    marks: 5,
    sourceTitle: 'Fiscal Procedures Rules 2077 (Barabujharath) & Civil Service Rules',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Enforcing *Barabujharath* (Cash, Store & File Handover) During Rapid Officer Transfers',
      question:
        'Frequent transfers without formal *Barabujharath* (handover–takeover of cash ledgers, *Jinsi* inventory, and pending legal/procurement files) leave incoming officers unable to explain missing assets or unanswered *Beruju*. Design enforceable handover controls.',
      introduction:
        'Accountability evaporates between departing and incoming chiefs whenever desks change hands informally without signed asset and file schedules.',
      sections: [
        [
          '1. Statutory Duty & Current Compliance Gaps',
          'Under Fiscal Procedures Rules 2077, outgoing Office Heads, Storekeepers (*Jinsi*), and Accounts Chiefs must execute formal *Barabujharath* certificates within statutory deadlines (typically 15–21 days); yet abrupt transfers lead departing staff to vanish leaving unindexed files and broken equipment.',
        ],
        [
          '2. Digital *Barabujharath* Locked to PIS Payroll Clearance',
          'Mandate digital *Barabujharath* checklists inside PAMS (store items), CGAS/SuTRA (unsettled *Peski*/checks), and e-office (pending case dockets); block releasing *Ramana* (transfer clearance) and final salary/pension clearances in PIS until the incoming officer or supervising ministry signs off.',
        ],
      ],
      conclusion:
        'Tying *Ramana* and PIS payroll clearance to signed digital PAMS/CGAS *Barabujharath* locks personal custody accountability firmly.',
    },
    ne: {
      title: 'सरुवाका बेला अनिवार्य बरबुझारथ (Barabujharath): नगद, जिन्सी र फाइल हस्तान्तरण सुरक्षा',
      question:
        'कार्यालय प्रमुख, लेखा र जिन्सी कर्मचारीको सरुवा हुँदा विधिवत् बरबुझारथ नगरी हिँड्नाले हराएका जिन्सी सामान, अधुरा ठेक्का फाइल र बेरुजुको जिम्मा कसले लिने भन्ने अन्योल बढ्दछ । प्रभावकारी बरबुझारथ नियन्त्रण उपाय लेख्नुहोस् ।',
      introduction:
        'जिम्मेवारी हस्तान्तरणबिना नै पद छोड्ने र बुझ्ने प्रचलनले संस्थागत स्मृति नष्ट गर्नुका साथै सरकारी सम्पत्ति हिनामिना ढाकछोप गर्दछ ।',
      sections: [
        [
          '१. कानुनी दायित्व र विद्यमान कमजोरी',
          'नियमावली २०७७ अनुसार सरुवा हुने कर्मचारीले १५–२१ दिनभित्र नगद, जिन्सी र विचाराधीन फाइलको बरबुझारथ बुझाउनुपर्ने भए पनि हतारको सरुवामा रमाना लिएर हिँड्ने प्रवृत्ति छ ।',
        ],
        [
          '२. रमाना र PIS सँग जोडिएको डिजिटल बरबुझारथ कडाइ',
          'PAMS मा जिन्सी, CGAS/SuTRA मा पेश्की–बैंक र ई–अफिसमा चालु फाइलको डिजिटल बरबुझारथ सूची प्रमाणित नभएसम्म रमाना र PIS तलब–पेन्सन फर्स्योट निकासा नहुने प्रणालीगत लक लगाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'रमाना र तलब रोक्कासँग जोडिएको डिजिटल बरबुझारथले प्रत्येक अधिकारीलाई आफ्नो कार्यकालको पूर्ण उत्तरदायी बनाउँछ ।',
    },
    rubric: [
      ['Explained missing-asset/Beruju confusion caused by skipped handover upon frequent transfers.', 'बरबुझारथ बिनाको सरुवाले जिन्सी र बेरुजु दायित्व अलपत्र पार्ने औँल्याइएको ।'],
      ['Linked digital PAMS/CGAS/e-office Barabujharath sign-off to PIS Ramana/salary release.', 'PAMS/CGAS डिजिटल बरबुझारथ र रमाना–तलब लक सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4021',
    subject: 'Program Budgeting & Policy Tagging',
    marks: 5,
    sourceTitle: 'MoF LMBIS Gender & Climate Budget Coding Guidelines',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Verifying Gender-Responsive (GRB) & Climate-Budget Coding Integrity Inside LMBIS',
      question:
        'Every spending ministry self-tags its programs inside LMBIS as "Directly Gender-Responsive" or "Climate-Relevant" during budget entry—often over-claiming percentages without real field evidence. Propose verification safeguards.',
      introduction:
        'Self-declared budget tags mislead Parliament and international climate/gender partners unless independently audited against real deliverables.',
      sections: [
        [
          '1. Causes of Budget-Tag Inflation inside LMBIS',
          'Desk officers hurriedly click "Indirectly Gender-Responsive" or "Climate-Relevant" radio buttons on standard road-widening or administrative vehicles solely to meet NPC scoring rubrics.',
        ],
        [
          '2. Rule-Based LMBIS Tagging & OAG Performance Audits',
          'Embed mandatory weighted point-verification prompts inside LMBIS requiring documentary proof (e.g., women beneficiary share >50%, clean energy/bio-engineering component) before granting Direct tags; automate NPC/MoF sample spot-audits; and require OAG to verify tagged outcome realization at year-end.',
        ],
      ],
      conclusion:
        'Evidence-gated LMBIS prompts and year-end OAG outcome checks restore credibility to Nepal’s pioneering GRB and climate budgeting.',
    },
    ne: {
      title: 'LMBIS मा लैङ्गिक उत्तरदायी (GRB) र जलवायु बजेट कोडिङको विश्वसनीयता प्रमाणीकरण',
      question:
        'बजेट प्रविष्टिका बेला मन्त्रालयका कर्मचारीले नियमित सडक वा प्रशासनिक खर्चलाई समेत हचुवाका भरमा LMBIS मा "लैङ्गिक उत्तरदायी" वा "जलवायु–सान्दर्भिक" ट्याग लगाउने प्रवृत्ति रोक्ने प्रमाणीकरण उपाय लेख्नुहोस् ।',
      introduction:
        'कागजी ट्यागिङले बजेटको वास्तविक लैङ्गिक र जलवायु प्रभाव बढाएर देखाए पनि लक्षित समुदाय र प्रकृतिमा ठोस रूपान्तरण ल्याउँदैन ।',
      sections: [
        [
          '१. LMBIS स्व–ट्यागिङ अतिरञ्जनाका कारण',
          'NPC को अङ्क पुर्‍याउन हतारमा प्रमाणबिना नै "अप्रत्यक्ष लैङ्गिक" वा "जलवायु–अनुकूल" विकल्प छान्ने औपचारिक अभ्यास ।',
        ],
        [
          '२. प्रमाण–सशर्त कोडिङ र वर्षान्त नतिजा लेखापरीक्षण',
          'LMBIS भित्र प्रत्यक्ष ट्याग पाउन ५०%+ महिला लाभग्राही वा हरित–बायोइन्जिनियरिङ अंशको अनिवार्य प्रमाण खुल्ने प्रणाली राख्ने, योजना आयोग–अर्थबाट नमुना छानबिन र वर्षान्तमा महालेखापरीक्षकबाट वास्तविक नतिजा परीक्षण गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्रमाण–सशर्त LMBIS ट्यागिङ र वर्षान्त नतिजा अडिटले लैङ्गिक तथा जलवायु बजेटलाई यथार्थपरक बनाउँछन् ।',
    },
    rubric: [
      ['Exposed arbitrary LMBIS radio-button self-tagging inflating GRB/climate shares.', 'प्रमाणबिनाको स्व–ट्यागिङ अतिरञ्जना पहिचान गरिएको ।'],
      ['Proposed LMBIS proof-gates, NPC spot-checks, and OAG year-end outcome audits.', 'LMBIS प्रमाण गेट, योजना आयोग जाँच र OAG नतिजा अडिट सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4022',
    subject: 'Internal Controls & Risk Management',
    marks: 5,
    sourceTitle: 'FCGO Internal Control Directives & COSO Framework',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Operationalizing COSO-Aligned Internal Control Systems Inside Public Spending Offices',
      question:
        'Internal control is often misunderstood in Nepalese government offices as merely "post-audit by DTCO." Explain the five COSO pillars (Control Environment, Risk Assessment, Control Activities, Information/Comm, Monitoring) in a Nepali office setting.',
      introduction:
        'Effective internal controls build segregation of duties, ethical tone, and preventive checks into daily office routines before errors occur.',
      sections: [
        [
          '1. Applying Five COSO Components to Nepalese Offices',
          '1) *Control Environment*: ethical tone set by Office Head/CAO; 2) *Risk Assessment*: flagging high-risk cash/fuel/procurement leaks upfront; 3) *Control Activities*: strict *Segregation of Duties* (the clerk raising a purchase order never approves receipt or issues payment); 4) *Information & Communication*: transparent digital Citizen Charter/ledgers; 5) *Monitoring*: continuous supervisory spot-checks and Audit Committee follow-up.',
        ],
        [
          '2. Fixing Weak Segregation in Small Rural Offices',
          'In small understaffed offices where one *Kharidar* handles store, cash, and filing, establish compensating supervisory countersignatures by the Office Head and quarterly DTCO roving checks.',
        ],
      ],
      conclusion:
        'Embedding Segregation of Duties and continuous leadership monitoring makes internal control preventive rather than reactive.',
    },
    ne: {
      title: 'सरकारी कार्यालयमा COSO ढाँचाअनुरूप आन्तरिक नियन्त्रण प्रणालीको कार्यान्वयन',
      question:
        'आन्तरिक नियन्त्रण भनेको केवल कोलेनिकाको लेखापरीक्षण मात्र होइन । COSO का पाँच स्तम्भ (नियन्त्रण वातावरण, जोखिम मूल्याङ्कन, नियन्त्रण गतिविधि, सूचना–सञ्चार र अनुगमन) नेपाली सरकारी कार्यालयको अभ्यासमा स्पष्ट पार्नुहोस् ।',
      introduction:
        'दैनिक कार्यसम्पादनमै गल्ती र अनियमितता रोक्ने पूर्व–सावधानी र कार्यविभाजन नै जीवन्त आन्तरिक नियन्त्रण प्रणाली हो ।',
      sections: [
        [
          '१. नेपाली कार्यालयमा COSO का पाँच अङ्ग',
          '१) *नियन्त्रण वातावरण*: प्रमुखको नैतिक नेतृत्व; २) *जोखिम मूल्याङ्कन*: इन्धन–खरिद जोखिम पहिचान; ३) *नियन्त्रण गतिविधि*: कार्य पृथकीकरण (माग गर्ने, जिन्सी दाखिला गर्ने र भुक्तानी गर्ने व्यक्ति फरक हुनु); ४) *सूचना–सञ्चार*: पारदर्शी अभिलेख; ५) *अनुगमन*: नियमित सुपरिवेक्षण ।',
        ],
        [
          '२. सानो कार्यालयमा कार्य–पृथकीकरण अभावको वैकल्पिक सुरक्षा',
          'कर्मचारी कम भएका सानो कार्यालयमा एउटैले जिन्सी–नगद हेर्नुपरे कार्यालय प्रमुखको दोहोरो जाँच–दस्तखत र कोलेनिकाको त्रैमासिक घुम्ती अनुगमन लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्पष्ट कार्य–पृथकीकरण र नियमित सुपरिवेक्षणले आन्तरिक नियन्त्रणलाई कागजी औपचारिकताबाट सक्रिय सुरक्षा प्रणालीमा बदल्दछन् ।',
    },
    rubric: [
      ['Applied all five COSO components concretely including Segregation of Duties.', 'COSO का पाँचै अङ्ग र कार्य–पृथकीकरण ठोस रूपमा व्याख्या गरिएको ।'],
      ['Addressed staffing constraints in small offices via dual-sign compensatory controls.', 'सानो कार्यालयमा दोहोरो हस्ताक्षर र घुम्ती जाँचको समाधान सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4023',
    subject: 'Statutory Roles & Financial Accountability',
    marks: 5,
    sourceTitle: 'Fiscal Procedures and Financial Accountability Act 2076 (Secs. 2, 19–22)',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Statutory Division Between Accounting Officer (*Lekha Uttaradayi Adhikrit*) & Accounts Chief',
      question:
        'Under the 2076 Financial Accountability Act, explain the distinct legal duties of the Chief Accounting Officer (Secretary/CAO), the Office Head, and the Accounts Chief when an unlawful expenditure order is pressed.',
      introduction:
        'Clear statutory role separation prevents senior officials from blaming junior accountants—or vice versa—when PAC summons a ministry over *Beruju*.',
      sections: [
        [
          '1. Distinct Legal Duties Under Act 2076',
          'The *Accounting Officer* (Ministry Secretary / Provincial Secretary / CAO) holds ultimate systemic accountability for budget execution, internal control, and PAC *Beruju* defense; the *Office Head* holds operational decision authority; and the *Accounts Chief* checks financial legality and raises *written reasoned objections* if any bill violates the Act.',
        ],
        [
          '2. Legal Protection When Resisting Unlawful Orders',
          'If an Office Head or political boss insists in writing upon an unlawful payment despite the Accounts Chief’s documented legal objection under Sec. 22, personal recovery liability shifts squarely onto the overruling superior—requiring automatic reporting to the Accounting Officer/DTCO.',
        ],
      ],
      conclusion:
        'Enforcing written Sec. 22 legal objections protects honest accountants while pinning personal liability squarely on overruling superiors.',
    },
    ne: {
      title: 'लेखाउत्तरदायी अधिकृत, कार्यालय प्रमुख र लेखा प्रमुखको कानुनी दायित्व विभाजन (ऐन २०७६)',
      question:
        'आर्थिक कार्यविधि तथा वित्तीय उत्तरदायित्व ऐन २०७६ बमोजिम लेखाउत्तरदायी अधिकृत (सचिव/CAO), कार्यालय प्रमुख र लेखा प्रमुखको छुट्टाछुट्टै वित्तीय दायित्व तथा गैरकानुनी भुक्तानी दबाब पर्दा अपनाइने कानुनी प्रक्रिया स्पष्ट पार्नुहोस् ।',
      introduction:
        'स्पष्ट कानुनी भूमिका विभाजनले बेरुजु र अनियमितता हुँदा माथिल्लो र तल्लो तहबीच पन्छाउने प्रवृत्तिको अन्त्य गर्दछ ।',
      sections: [
        [
          '१. ऐन २०७६ बमोजिमको भूमिका विभाजन',
          'सचिव/CAO *लेखाउत्तरदायी अधिकृत* का रूपमा समग्र वित्तीय नियन्त्रण र लेखा समिति जवाफदेहितामा उत्तरदायी रहन्छन्; कार्यालय प्रमुख निर्णयकर्ता हुन् भने लेखा प्रमुखले कानुनी रीत जाँची राय लेख्दछन् ।',
        ],
        [
          '२. गैरकानुनी आदेशविरुद्ध लिखित राय र दायित्व हस्तान्तरण',
          'लेखा प्रमुखले दफा २२ बमोजिम कानुनी त्रुटि औँल्याई लिखित असहमति राखेपछि पनि कार्यालय प्रमुखले लिखित आदेश दिएमा आर्थिक दायित्व सोही आदेश दिने अधिकारीमा सर्दछ र माथिल्लो निकाय/कोलेनिकामा जानकारी पठाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'दफा २२ को लिखित असहमति अभ्यासले इमानदार लेखापाललाई जोगाउँदै स्वेच्छाचारी निर्णयकर्तामाथि व्यक्तिगत दायित्व स्थापित गर्दछ ।',
    },
    rubric: [
      ['Distinguished Accounting Officer (Secretary/CAO), Office Head, and Accounts Chief duties.', 'लेखाउत्तरदायी अधिकृत, कार्यालय प्रमुख र लेखा प्रमुखको दायित्व छुट्याइएको ।'],
      ['Cited written legal objection procedure shifting liability onto overruling superior.', 'लिखित असहमति र आदेश दिने माथिल्लो अधिकारीमा दायित्व सर्ने स्पष्ट गरिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4024',
    subject: 'Security Deposits & Contract Bonds',
    marks: 5,
    sourceTitle: 'Public Procurement Act 2063 & Fiscal Rules on Security Deposits',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Managing Security Deposits (*Dharauti*) & Performance Bond Forfeitures in Public Works',
      question:
        'When contractors abandon half-built bridges or fail defect-liability obligations, public offices often let Bank Guarantees expire silently on dusty shelves instead of encashing them. Outline strict *Dharauti* and Bank Guarantee controls.',
      introduction:
        'Allowing a contractor’s performance bond to lapse turns an enforceable financial shield into worthless expired paper.',
      sections: [
        [
          '1. Common Failures in Guarantee & Retention Tracking',
          'Accounts desks lack automated expiry alerts on 5% Performance Guarantees and Advance Payment Guarantees, accept unverified fake bank guarantees from dubious branches, or refund 5% retention money before completing Defect Liability Period (DLP) inspections.',
        ],
        [
          '2. Automated Alerts, Bank Verification & Timely Encashment',
          'Verify every Bank Guarantee directly through NRB-linked issuer confirmation APIs before contract signing; enforce automated CGAS/SuTRA 60-day and 30-day pre-expiry SMS/dashboard alerts to the Office Head and Accounts Chief; and make timely forfeiture/extension mandatory upon contract breach under personal surcharge liability.',
        ],
      ],
      conclusion:
        'Direct bank API verification and 60-day automated expiry locks ensure performance bonds protect public infrastructure reliably.',
    },
    ne: {
      title: 'ठेक्का धरौटी र कार्यसम्पादन जमानी (Performance Bond) म्याद तथा जफत व्यवस्थापन',
      question:
        'ठेकेदारले पुल–सडक अलपत्र पार्दा समेत कार्यालयको लापरबाहीले बैङ्क जमानी (Bank Guarantee) को म्याद सकिने वा नक्कली जमानी पेस हुने घटना दोहोरिएका छन् । धरौटी र जमानी सुरक्षाका कडा लेखा–खरिद नियम लेख्नुहोस् ।',
      introduction:
        'कार्यान्वयन जमानीको म्याद चुपचाप सकिन दिनु भनेको ठेकेदार भाग्दा राज्यले असुल गर्ने नगद सुरक्षा कवच आफैँ खेर फाल्नु हो ।',
      sections: [
        [
          '१. जमानी र धरौटी व्यवस्थापनका कमजोरी',
          '५% कार्यसम्पादन जमानी र मोबिलाइजेसन जमानीको म्याद सकिने स्वचालित सूचना नहुनु, बैङ्कबाट नक्कली–सक्कली पुष्टि नगर्नु र त्रुटि सच्याउने अवधि (DLP) अघिनै रिटेन्सन रकम फिर्ता गर्नु ।',
        ],
        [
          '२. डिजिटल प्रमाणीकरण र म्यादपूर्व अलर्ट सुधार',
          'सम्झौताअघि जारीकर्ता बैङ्कसँग डिजिटल प्रणालीबाट जमानी प्रमाणीकरण गर्ने, CGAS/SuTRA/e-GP मा म्याद सकिन ६० र ३० दिनअघि स्वचालित अलर्ट पठाउने तथा म्याद थप्न वा जफत गर्न चुक्ने अधिकारीमाथि व्यक्तिगत असुली दायित्व तोकिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'डिजिटल बैङ्क प्रमाणीकरण र ६०–दिने पूर्व–अलर्टले कार्यसम्पादन जमानीको म्याद गुज्रिने लापरबाही पूर्णतः रोक्दछन् ।',
    },
    rubric: [
      ['Identified silent BG expiries, unverified fake guarantees, and premature DLP retention refunds.', 'म्याद गुज्रने लापरबाही, नक्कली जमानी र समयअगावै धरौटी फिर्ता पहिचान गरिएको ।'],
      ['Proposed issuer bank API verification, 60/30-day automated alerts, and officer surcharge.', 'बैङ्क प्रमाणीकरण, ६०/३० दिने अलर्ट र अधिकारी दायित्व सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4025',
    subject: 'Welfare Audits & Anti-Leakage',
    marks: 5,
    sourceTitle: 'OAG Performance Audits & Social Security Biometric Integration',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Auditing Subsidies, Relief Cash & Social Security Payments Against Ghost Beneficiaries',
      question:
        'Audit reports repeatedly uncover deceased persons, migrated citizens, and duplicate names remaining on municipal social-security payrolls and disaster relief lists. Design robust biometric and bank-audit controls.',
      introduction:
        'Manual Ward cash envelopes invited inflated beneficiary rolls; shifting fully to audited digital banking and NID verification closes ghost leaks.',
      sections: [
        [
          '1. Channels of Welfare & Relief Payroll Leakage',
          'Delayed death registrations keep deceased elders on quarterly allowance rolls, households double-register across parental and urban residences, and disaster relief sheets pad non-existent victims.',
        ],
        [
          '2. Continuous Biometric NID Cross-Matching & Bank KYC',
          'Require mandatory real-time link between Vital Registration (death/migration events), National ID (NID), and Social Security disbursement lists—automatically suspending payouts upon death/migration entry; enforce bank-only *Account Payee EFT* requiring annual live biometric KYC renewal; and publish Ward-level beneficiary counts (privacy-safe masked IDs) for social audits.',
        ],
      ],
      conclusion:
        'Linking Vital Registration death feeds directly to NID-verified bank transfers eliminates ghost welfare beneficiaries cleanly.',
    },
    ne: {
      title: 'सामाजिक सुरक्षा भत्ता, राहत र अनुदान लेखापरीक्षण: नक्कली/मृतक लाभग्राही नियन्त्रण',
      question:
        'मृतकको नाममा वर्षौँ भत्ता बुझ्ने, दोहोरो स्थानबाट नाम राख्ने र राहत सूचीमा नक्कली नाम थप्ने अनियमितता लेखापरीक्षणमा दोहोरिएको छ । बायोमेट्रिक र बैङ्किङ प्रणालीबाट यस्तो चुहावट रोक्ने उपाय लेख्नुहोस् ।',
      introduction:
        'कागजी भरपाई र हातहातै नगद बाँड्ने प्रचलनको सट्टा पञ्जीकरण, राष्ट्रिय परिचयपत्र र बैङ्किङ KYC जोडेर मात्र सामाजिक सुरक्षा रकम जोगाउन सकिन्छ ।',
      sections: [
        [
          '१. भत्ता र राहतमा हुने चुहावटका स्रोत',
          'मृत्युदर्ता ढिलाइले मृतकको नाम जीवित देखिनु, बसाइँसराइ नकटाई दुई पालिकाबाट भत्ता लिनु र विपद्मा नक्कली पीडित सूची बन्नु ।',
        ],
        [
          '२. पञ्जीकरण–NID आबद्धता र वार्षिक बायोमेट्रिक नवीकरण',
          'व्यक्तिगत घटना दर्ता (मृत्यु/बसाइँसराइ) र राष्ट्रिय परिचयपत्र (NID) लाई भत्ता सफ्टवेयरसँग सिधा जोडी मृत्युदर्ता हुनासाथ खाता स्वतः रोक्का हुने, बैङ्क खातामार्फत मात्र EFT भुक्तानी र वार्षिक जीवित बायोमेट्रिक नवीकरण अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'मृत्युदर्ता–NID स्वचालित आबद्धता र वार्षिक बायोमेट्रिक बैङ्क प्रमाणीकरणले भूत–लाभग्राही (Ghost Beneficiaries) अन्त्य गर्दछन् ।',
    },
    rubric: [
      ['Identified delayed death-registration payouts, dual-ward registration, and padded relief.', 'मृतक भत्ता, दोहोरो दर्ता र नक्कली राहत सूची पहिचान गरिएको ।'],
      ['Connected real-time Vital Registration + NID death lock + annual bank biometric KYC.', 'पञ्जीकरण–NID स्वचालित लक र बैङ्क बायोमेट्रिक नवीकरण सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4026',
    subject: 'Consolidated Government Reporting',
    marks: 5,
    sourceTitle: 'Fiscal Procedures Act 2076 & FCGO Consolidated Statements',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Preparing Consolidated Financial Statements Across Federal, Provincial & 753 Local Governments',
      question:
        'To evaluate Nepal’s overall general-government fiscal deficit and total public health/education expenditure, FCGO must consolidate Federal, 7 Provincial, and 753 Municipal financial statements while eliminating inter-tier double counting. Explain how this works.',
      introduction:
        'If the Federation records an equalization grant as expenditure and a Municipality records spending that same rupee, naive addition counts one rupee twice!',
      sections: [
        [
          '1. The Inter-Tier Double-Counting Problem',
          'Unadjusted summation of all 761 budgets exaggerates national public expenditure by counting vertical fiscal transfers (Equalization, Conditional, Matching, Special Grants, and Revenue Sharing) twice—once as Federal disbursement and again as Subnational capital/recurrent spending.',
        ],
        [
          '2. Standardized Elimination & Real-Time Consolidation Pipeline',
          'Apply harmonized GFS inter-governmental transfer codes (*26331/13311*) across CGAS, PLMBIS/P-CGAS, and SuTRA so FCGO’s consolidation engine automatically *eliminates intra-governmental transfers* upon year-end integration—enforcing strict Kartik/Mangsir submission deadlines before OAG audit.',
        ],
      ],
      conclusion:
        'Automated CGAS–P-CGAS–SuTRA transfer eliminations produce accurate general-government fiscal statistics across all 761 entities.',
    },
    ne: {
      title: 'सङ्घ, प्रदेश र ७५३ स्थानीय तहको एकीकृत वित्तीय विवरण (Consolidated Statements) तयारी',
      question:
        'देशभरको वास्तविक कुल सरकारी खर्च र वित्तीय घाटा निकाल्न ७६१ वटै सरकारको लेखा एकीकृत गर्दा सङ्घले पठाएको अनुदान र पालिकाले गरेको खर्च "दोहोरो गणना" हुने समस्या कसरी हल गरिन्छ, स्पष्ट पार्नुहोस् ।',
      introduction:
        'अन्तर–सरकारी अनुदान हस्तान्तरणलाई मिलान गरी नहटाई तीनै तहको खर्च जोड्दा राष्ट्रिय सार्वजनिक खर्च कृत्रिम रूपमा दोब्बर देखिन्छ ।',
      sections: [
        [
          '१. अन्तर–तह दोहोरो गणनाको समस्या',
          'सङ्घले प्रदेश–पालिकालाई पठाएको समानीकरण/सशर्त अनुदान सङ्घको खर्चमा र पुनः पालिकाले विकास–तलबमा खर्चँदा दोहोरो गनिने प्राविधिक समस्या छ ।',
        ],
        [
          '२. स्वचालित स्थानान्तरण समायोजन र एकीकृत प्रणाली',
          'CGAS, प्रदेश प्रणाली र SuTRA मा एउटै GFS अन्तर–सरकारी हस्तान्तरण कोड (२६३३१/१३३११) प्रयोग गरी म.ले.नि.का. को एकीकृत सफ्टवेयरबाट वर्षान्तमा अन्तर–तह अनुदान स्वतः घटाएर (Elimination) वास्तविक एकीकृत वित्तीय विवरण तयार पारिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'एउटै GFS कोडमा आधारित CGAS–प्रदेश–SuTRA स्वचालित समायोजनले ७६१ सरकारको यथार्थपरक राष्ट्रिय वित्तीय विवरण दिन्छ ।',
    },
    rubric: [
      ['Explained double-counting risk when summing federal grant transfers + local spending.', 'अनुदान हस्तान्तरण र स्थानीय खर्च जोड्दा हुने दोहोरो गणना स्पष्ट गरिएको ।'],
      ['Described GFS transfer-code elimination across CGAS, provincial systems, and SuTRA.', 'CGAS–प्रदेश–SuTRA साझा कोड र स्वचालित समायोजन व्याख्या गरिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4027',
    subject: 'Forensic Auditing & Fraud Detection',
    marks: 5,
    sourceTitle: 'Audit Act 2075 & Forensic Public-Sector Accounting',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Forensic Auditing Tools to Detect Phantom Payrolls, Split Bills & Benami Vendor Rings',
      question:
        'Traditional compliance sampling checks whether three paper quotes are stapled to a file—missing sophisticated fraud like ghost contractual workers, intentional shopping-limit splitting, and shell (*Benami*) bidders sharing bank/IP details. Explain forensic audit red flags.',
      introduction:
        'Paper-complete files often conceal the cleverest fraud; modern forensic data analytics exposes hidden behavioral anomalies across thousands of transactions instantaneously.',
      sections: [
        [
          '1. Three Classic Nepalese Public-Finance Fraud Patterns',
          '1) *Split-Billing*: Dividing a NPR 18-lakh procurement into four NPR 4.5-lakh direct-shopping bills just below the NPR 5-lakh competitive threshold; 2) *Phantom Payrolls*: Unverified *Karar*/muster-roll laborers paid via cash or shared mule bank accounts; 3) *Benami Shell Rings*: Three "competing" firms owned by siblings sharing identical mobile numbers, IP addresses, or sequential VAT invoice numbers.',
        ],
        [
          '2. Computer-Assisted Forensic Audit Techniques (CAATs)',
          'Apply Benford’s Law digit-distribution tests across payment amounts, run automated SQL cross-joins in CGAS/SuTRA/e-GP flagging shared vendor phone/bank/IP ties and sub-threshold clustering, and verify physical construction/asset existence via geo-tagged photos.',
        ],
      ],
      conclusion:
        'Deploying automated SQL cross-joins and Benford’s Law analytics inside OAG and FCGO catches sophisticated paper-compliant fraud.',
    },
    ne: {
      title: 'फरेन्सिक लेखापरीक्षण: नक्कली तलब, बिल टुक्र्याउने र बेनामी खरिद गिरोह पहिचान',
      question:
        'तीनवटा कोटेसन कागजमा पूरा हुँदैमा भ्रष्टाचार नरोकिने भएकाले नक्कली करार श्रमिक तलब, खरिद सीमा छल्ने बिल विभाजन (Split-Billing) र आपसमा मिलेमतो भएका बेनामी कम्पनी पत्ता लगाउने आधुनिक फरेन्सिक लेखापरीक्षण विधि लेख्नुहोस् ।',
      introduction:
        'कागजमा शतप्रतिशत रीत पुर्‍याएर गरिने आधुनिक आर्थिक अनियमितता पत्ता लगाउन परम्परागत स्रेस्ता जाँचभन्दा डेटा–आधारित फरेन्सिक विश्लेषण अनिवार्य छ ।',
      sections: [
        [
          '१. प्रमुख तीन छद्म अनियमितता स्वरूप',
          '१) सीमा छल्न खरिद बिल टुक्र्याउनु (Split-Billing); २) एउटै बैङ्क खाता वा नक्कली हाजिरीमा भूत–करार तलब खानु; ३) प्रतिस्पर्धी भनिएका तीन फर्मको मालिक, फोन, आईपी वा भ्याट बिल क्रमसङ्ख्या एउटै (Benami Ring) हुनु ।',
        ],
        [
          '२. कम्प्युटर–सहायता फरेन्सिक विधि (CAATs)',
          'CGAS, SuTRA र ई–जीपी डेटामा *बेनफोर्ड नियम (Benford’s Law)* परीक्षण गर्ने, साझा फोन–खाता–आईपी क्रस–चेक SQL चलाउने र निर्माण तथा सामानको भू–ट्याग तस्बिर (Geo-Tagged Photo) बाट भौतिक प्रमाण जाँच गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्वचालित SQL क्रस–चेक, बेनफोर्ड परीक्षण र भू–ट्याग भौतिक प्रमाणले कागजी रीतभित्र लुकेको भ्रष्टाचार उजागर गर्दछन् ।',
    },
    rubric: [
      ['Defined split-billing, phantom payrolls, and Benami/shared-contact shell bidders clearly.', 'बिल टुक्र्याइ, नक्कली तलब र बेनामी फर्म तीनै स्वरूप स्पष्ट गरिएको ।'],
      ['Applied CAATs: Benford’s Law, shared phone/IP/bank SQL joins, and geo-tagged checks.', 'बेनफोर्ड नियम, SQL क्रस–चेक र भू–ट्याग जाँच सुझाइएको ।'],
    ],
  }),
];
