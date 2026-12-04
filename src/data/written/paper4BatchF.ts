import { p4Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const PF_PDF = '/materials/public-procurement-fiscal-act.pdf';
const GG_PDF = '/materials/good-governance-act-2064.pdf';
const LGOA_PDF = '/materials/local-government-operation-act-2074.pdf';
const CS_PDF = '/materials/civil-service-act-2049.pdf';
const CORR_PDF = '/materials/corruption-prevention-act-2059.pdf';

export const PAPER_4_BATCH_F_QUESTIONS: WrittenQuestion[] = [
  p4Q({
    id: 'PSC-WR-4136',
    subject: 'Treasury & Revenue Administration',
    marks: 5,
    sourceTitle: 'Financial Procedures & Fiscal Accountability Act 2076 & FCGO Rules',
    sourcePath: PF_PDF,
    en: {
      title: 'Government Revenue Bank Accounts (*Rajaswa Khata*) & Eliminating Daily *Sanchit Kosh* Sweep Delays',
      question:
        'Commercial banks collecting government revenues at remote customs, Malpot, and municipal desks occasionally sit on collected deposits for days—profiting from float interest while delaying Consolidated Fund (*Sanchit Kosh*) visibility. Detail strict daily revenue-sweep controls.',
      introduction:
        'Public revenue belongs instantly inside the Treasury Single Account (TSA), never lingering unmonitored in intermediary commercial-bank suspense pools.',
      sections: [
        [
          '1. Cash-Float Leakage & Scroll-Mismatch Risks',
          'Late manual bank scroll submissions, unverified cash-deposit slips forged at busy counters, and manual batch settlements allow bank float abuse and misclassified tax-head codes across revenue offices.',
        ],
        [
          '2. Enforcing T+0 Automated Sweeps & Bank Scroll Reconciliation',
          'Mandate real-time **E-Payment / API Voucher Verification** replacing easily forged paper bank slips across Malpot, Passport, and Customs desks; enforce automated **End-of-Day (T+0) Zero-Balance Sweeps** draining commercial collection accounts straight into NRB’s *Sanchit Kosh* with automatic penalty interest on delayed bank transfers; and run daily DTCO electronic scroll-to-RMIS reconciliation.',
        ],
      ],
      conclusion:
        'Real-time API e-vouchers and automated T+0 zero-balance sweeps close float leakage and keep *Sanchit Kosh* books current daily.',
    },
    ne: {
      title: 'सरकारी राजस्व खाता व्यवस्थापन र दैनिक सञ्चित कोष (Sanchit Kosh) दाखिला ढिलाइ नियन्त्रण',
      question:
        'भन्सार, मालपोत र पालिकाका राजस्व सङ्कलन गर्ने वाणिज्य बैङ्कहरूले रकम दिनौँसम्म अस्थायी खातामा अड्काएर ब्याज लाभ लिने र राजस्व स्रेस्ता नमिल्ने समस्या छ । टी+० (T+0) स्वचालित दाखिला र स्रेस्ता मिलान सुधार लेख्नुहोस् ।',
      introduction:
        'नागरिकबाट उठेको एक–एक रुपैयाँ राजस्व तुरुन्तै राज्यको सञ्चित कोषमा देखिनुपर्दछ; बैङ्कको अस्थायी खातामा अड्किनु वित्तीय अनुशासनहीनता हो ।',
      sections: [
        [
          '१. नक्कली बैङ्क भौचर र फ्लोट (Float) ढिलाइ जोखिम',
          'कागजी बैङ्क भौचर स्क्यान वा कीर्ते हुने जोखिम, ढिलो बैङ्क स्क्रोल पेस गरिनु र सङ्कलित रकम बैङ्कमै रोकेर राख्दा सञ्चित कोषको दैनिक यथार्थ नगद स्थिति बिग्रिन्छ ।',
        ],
        [
          '२. वास्तविक–समय API भौचर र T+0 जिरो–ब्यालेन्स स्विप कडाइ',
          'कागजी भौचर हटाई अनिवार्य ई–भुक्तानी/API भाउचर प्रमाणीकरण लागू गर्ने, दिनको अन्त्यमा (T+0) वाणिज्य बैङ्कको सङ्कलन खाता स्वतः शून्य भई राष्ट्र बैङ्कको सञ्चित कोषमा जम्मा हुने र ढिलाइमा स्वचालित हर्जाना ब्याज लाग्ने व्यवस्था तथा दैनिक RMIS–DTCO मिलान गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'API भाउचर प्रमाणीकरण र T+0 स्वचालित कोष स्थानान्तरणले राजस्व चुहावट र स्रेस्ता अन्तर दुवै समाप्त गर्दछ ।',
    },
    rubric: [
      ['Identified float-interest delays, fake paper deposit slips, and RMIS-scroll mismatches.', 'बैङ्क फ्लोट ढिलाइ, कागजी भौचर कीर्ते र स्रेस्ता अन्तर औँल्याइएको ।'],
      ['Proposed real-time API vouchers, automated T+0 zero-balance sweeps, and late penalties.', 'API भौचर प्रमाणीकरण र T+0 स्वचालित स्विप सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4137',
    subject: 'Donor-Aided Project Accounting',
    marks: 5,
    sourceTitle: 'FCGO Foreign Aid Accounting Guidelines & OAG Audit Rules',
    sourcePath: PF_PDF,
    en: {
      title: 'Accounting & Auditing Direct-Payment and Reimbursable Foreign-Aided Projects Without Unsettled *Beruju*',
      question:
        'Billions in OAG *Beruju* arise because project managers spend donor funds directly via **Direct Payment** or **Commodity Grants** abroad without recording vouchers inside Nepal’s CGAS/LMBIS Treasury ledger on time. Detail compliant accounting workflows.',
      introduction:
        'Foreign loans and grants spend taxpayers’ credit just as much as domestic taxes—every direct vendor payment abroad must appear accurately inside Nepal’s Treasury accounts.',
      sections: [
        [
          '1. Why Direct Payments & Reimbursements Trigger Heavy *Beruju*',
          'Because multilateral lenders pay foreign turbine contractors directly offshore, line project units frequently omit collecting invoice copies (*Withdrawal Applications*), delay documenting **Imprest Replenishments**, or miss reimbursable claim deadlines leaving Nepal’s Treasury out-of-pocket.',
        ],
        [
          '2. Mandatory Real-Time CGAS Recording & Monthly Reimbursement Sprints',
          'Mandate filing verified Withdrawal Application schedules inside CGAS/FCGO within 7 days of donor wire-transfer confirmation to eliminate unrecorded direct-payment *Beruju*; link project chiefs’ *KaSaMu* evaluations directly to zero overdue foreign reimbursement claims; and run monthly tripartite reconciliation across Line Project, MoF Aid Division, and DTCO.',
        ],
      ],
      conclusion:
        'Seven-day CGAS recording of direct donor wires and monthly tripartite reconciliation keep foreign-aid projects audit-clean.',
    },
    ne: {
      title: 'वैदेशिक सहायता (सोझै भुक्तानी र शोधभर्ना) आयोजनाको स्रेस्ता लेखाङ्कन र बेरुजु नियन्त्रण',
      question:
        'वैदेशिक दाताबाट सोझै भुक्तानी (Direct Payment) वा वस्तुगत सहायतामा खर्च भएको रकम समयमै नेपालको सरकारी लेखा (CGAS) मा नचढ्दा र शोधभर्ना दाबी ढिलो हुँदा अर्बौँको बेरुजु निस्किने गरेको छ । शुद्ध लेखाङ्कन कार्यविधि लेख्नुहोस् ।',
      introduction:
        'वैदेशिक ऋण वा अनुदानबाट दाताले सिधै विदेशी ठेकेदारलाई तिरे पनि त्यसको भार नेपाली करदातामै पर्ने भएकाले पूर्ण सरकारी लेखामा अभिलेख अनिवार्य छ ।',
      sections: [
        [
          '१. सोझै भुक्तानी र शोधभर्नामा बेरुजु बढ्नुको कारण',
          'दाताले सोझै भुक्तानी गरेको भौचर र निकासा निवेदन (Withdrawal Application) आयोजनाले समयमै CGAS मा नचढाउनु, इम्प्रेस्ट खाता फर्छ्योट ढिलाइ र शोधभर्ना दाबी समयमा नपठाउँदा महालेखाले बेरुजु लेख्ने गर्दछ ।',
        ],
        [
          '२. ७ दिने CGAS अभिलेख र मासिक त्रिपक्षीय हिसाब मिलान',
          'दाताबाट सोझै भुक्तानी पुष्टि भएको ७ दिनभित्र अनिवार्य CGAS मा आम्दानी–खर्च अभिलेख प्रविष्ट गर्ने, शोधभर्ना दाबी प्रगतिको आधारमा आयोजना प्रमुखको कार्यसम्पादन जोड्ने तथा आयोजना–अर्थ मन्त्रालय–कोलेनिकाबीच मासिक त्रिपक्षीय मिलान गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        '७ दिने CGAS प्रविष्टि र मासिक त्रिपक्षीय स्रेस्ता मिलानले वैदेशिक सहायताका आयोजनालाई बेरुजुमुक्त बनाउँछ ।',
    },
    rubric: [
      ['Diagnosed unrecorded offshore Direct Payments and delayed reimbursement claims triggering Beruju.', 'सोझै भुक्तानी CGAS मा नचढ्ने र शोधभर्ना ढिलाइ बेरुजु पहिचान गरिएको ।'],
      ['Mandated 7-day CGAS posting, reimbursement KPI links, and monthly tripartite reconciliation.', '७ दिने CGAS प्रविष्टि र मासिक त्रिपक्षीय मिलान सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4138',
    subject: 'Public Asset Governance',
    marks: 5,
    sourceTitle: 'Public Asset Management System (PAMS) & Financial Procedures Rules 2077',
    sourcePath: PF_PDF,
    en: {
      title: 'Asset Depreciation, Revaluation, Damage Write-Off & Surplus Auction Procedures Under PAMS',
      question:
        'Walk into virtually any district office or municipality courtyard and rusted vehicles, obsolete printers, and broken desks rot in the rain for years because officers fear audit blame if writing off or auctioning junk. Explain lawful PAMS write-off and *Lilaam* auction procedures.',
      introduction:
        'Hoarding rusting scrap out of signature paranoia destroys public courtyard space and forfeits residual salvage revenue.',
      sections: [
        [
          '1. Why Unusable Junk Accumulates in Office Compounds',
          'Lacking standardized depreciation schedules and clear write-off (*Minaha*) courage, storekeepers (*Jinsi*) keep broken 2005 laptops on asset books out of fear CIAA/OAG might allege premature disposal.',
        ],
        [
          '2. Lawful PAMS Categorization, Technical Inspection & Open E-Auctions',
          'Update **PAMS (Public Asset Management System)** annually tracking purchase cost, accumulated depreciation, and functional status; convene the statutory **Physical Verification & Technical Assessment Committee** every Jestha to certify unrepairable/uneconomic assets formally; remove condemned items via transparent sealed/electronic public *Lilaam* auctions crediting proceeds straight to *Sanchit Kosh*—cleaning store books lawfully.',
        ],
      ],
      conclusion:
        'Annual Jestha technical boards backed by clean PAMS depreciation trails enable fearless, transparent disposal of rusted public scrap.',
    },
    ne: {
      title: 'सार्वजनिक सम्पत्ति व्यवस्थापन प्रणाली (PAMS) अन्तर्गत ह्रासकट्टी, मिनाहा र लिलामी प्रक्रिया',
      question:
        'प्रायः सरकारी कार्यालय र पालिकाको प्राङ्गणमा थोत्रा गाडी, बिग्रेका कम्प्युटर र फर्निचर वर्षौँ घामपानीमा सडिरहने तर बेरुजुको डरले मिनाहा/लिलाम नगरिने प्रवृत्ति छ । PAMS अन्तर्गत कानुनी लिलामी र अपलेखन कार्यविधि लेख्नुहोस् ।',
      introduction:
        'मर्मत गर्न नसकिने थोत्रा जिन्सी सामग्री वर्षौँ थुपारेर राख्नु सवारी साधनको मूल्य शून्य पार्नु र कार्यालय परिसर कुरूप बनाउनु मात्र हो ।',
      sections: [
        [
          '१. काम नलाग्ने जिन्सी नहटाइनुको मनोवैज्ञानिक बाधा',
          'स्पष्ट ह्रासकट्टी मूल्याङ्कन र प्राविधिक निरीक्षण प्रतिवेदनबिनै लिलाम गर्दा अख्तियार वा महालेखाले प्रश्न उठाउने डरले स्टोरकिपरले पुराना सामग्री स्रेस्तामै राखिरहने गर्दछन् ।',
        ],
        [
          '२. वार्षिक प्राविधिक मूल्याङ्कन, PAMS अद्यावधिक र खुला ई–लिलामी',
          'प्रत्येक वर्ष PAMS मा सम्पत्तिको अवस्था र ह्रासकट्टी अद्यावधिक गर्ने; जेठभित्र प्राविधिक निरीक्षण समितिबाट मर्मत अयोग्य ठहर गरी न्यूनतम मूल्याङ्कन तोक्ने र पारदर्शी खुला/विद्युतीय लिलाम बिक्री गरी प्राप्त रकम सञ्चित कोषमा दाखिला गर्दै स्रेस्ताबाट विधिवत् कट्टा गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्राविधिक निरीक्षण प्रतिवेदन र पारदर्शी ई–लिलाम प्रक्रियाले कार्यालय परिसर सफा राख्दै राज्यलाई बाँकी आम्दानी दिलाउँछ ।',
    },
    rubric: [
      ['Diagnosed audit-fear hoarding of rusted vehicles/IT scrap on store books.', 'स्रेस्ता र कारबाही डरले थोत्रा सामान नहटाउने समस्या औँल्याइएको ।'],
      ['Outlined annual PAMS updates, Jestha technical inspection boards, and open e-Lilaam.', 'PAMS ह्रासकट्टी, प्राविधिक निरीक्षण र खुला ई–लिलाम प्रक्रिया सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4139',
    subject: 'Customs & Enforcement Store Ops',
    marks: 5,
    sourceTitle: 'Customs Act 2064 (Auction Rules), Forest Act & Seized Goods Custody',
    sourcePath: CORR_PDF,
    en: {
      title: 'Custody, Valuation & Timely Auction of Seized Contraband Goods (Customs, Forest & Police Stores)',
      question:
        'Thousands of seized motorcycles, clothes, *Sal* timber logs, and electronic gadgets sit rotting in police, customs, and forest yards until sub-judicial cases finish years later—loosing 90% of market value. Propose lawful fast-track custody and interim auction rules.',
      introduction:
        'Letting confiscated vehicles and timber decay into rust and sawdust during five-year appeals punishes both the state Treasury and the eventual winner.',
      sections: [
        [
          '1. Value Destruction Inside Seized Evidence (*Dashi*) Yards',
          'Fear of violating pending appellate rights keeps customs chiefs and forest officers holding perishable textiles, seized motorbikes, and felled timber uncovered outdoors for years while unscrupulous guards occasionally swap quality parts.',
        ],
        [
          '2. Pre-Verdict Escrow Auctions & Digital *Dashi* Chains of Custody',
          'Enforce statutory **Pre-Verdict Escrow Auction** provisions under Customs Act 2064 & Criminal Procedure Code for depreciating vehicles, electronics, and perishables once court verification + photographic/barcoded valuation completes within 60 days: auction publicly immediately, holding cash safely inside interest-bearing *Dharauti Escrow* pending final judgment; seal tamper-proof digital barcodes on retained evidence (*gold/weapons*).',
        ],
      ],
      conclusion:
        '60-day barcoded valuation followed by escrow-backed interim auctions preserves value safely while safeguarding appellants’ full cash restitution rights.',
    },
    ne: {
      title: 'भन्सार, वन र प्रहरीद्वारा जफत गरिएका मालवस्तु (दसी) को सुरक्षा, मूल्याङ्कन र समयमै लिलामी व्यवस्थापन',
      question:
        'भन्सार, प्रहरी र वन कार्यालयको चौरमा जफत गरिएका हजारौँ मोटरसाइकल, कपडा र सालका काठ मुद्दा फैसला कुर्ने नाममा घामपानीले सडेर मूल्यहीन बन्ने गरेका छन् । कानुनी सुरक्षासहितको द्रुत लिलामी र एस्क्रो कार्यविधि लेख्नुहोस् ।',
      introduction:
        'पाँच वर्षपछि मुद्दा टुङ्गिँदा कबाडी बनेको मोटरसाइकल वा सडेको काठ राज्यले पाए पनि वा सफाइ पाउने मालिकले पाए पनि दुवैको ठुलो क्षति हुन्छ ।',
      sections: [
        [
          '१. दसी–प्रमाण भण्डारणमा हुने मूल्य विनाश र जोखिम',
          'पुनरावेदन विचाराधीन रहेसम्म लिलाम गर्न हिचकिचाउँदा गाडी–काठ खुला आकाशमुनि सड्ने तथा गोदामबाट पार्टपुर्जा साटिने जोखिम उच्च रहन्छ ।',
        ],
        [
          '२. डिजिटल बारकोड दसी र फैसलापूर्व नै "नगद धरौटी एस्क्रो लिलाम"',
          'भन्सार ऐन २०६४ र फौजदारी कार्यविधिअनुसार ६० दिनभित्र फोटोग्राफिक–डिजिटल प्रमाण र मूल्याङ्कन सुरक्षित गरी सड्ने वा मूल्य घट्ने सवारी/सामान तत्काल खुला लिलाम गरी सो रकम ब्याज आउने **धरौटी एस्क्रो खाता** मा राख्ने; र सुन/हतियारजस्ता मुख्य दसीमा डिजिटल बारकोड सिल कडाइ गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'समयबद्ध डिजिटल मूल्याङ्कनपछि एस्क्रो धरौटी लिलाम गर्नाले मुद्दाको न्याय नखलबली सम्पत्तिको वास्तविक मूल्य जोगिन्छ ।',
    },
    rubric: [
      ['Exposed 90% value destruction and parts-swapping across multi-year seized yards.', 'मुद्दा कुर्ने क्रममा सवारी–काठ सड्ने र पार्टपुर्जा हराउने समस्या औँल्याइएको ।'],
      ['Applied 60-day barcoded valuation + Pre-Verdict Escrow Auctions securing cash pending appeals.', 'डिजिटल बारकोड र एस्क्रो धरौटी लिलाम प्रक्रिया सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4140',
    subject: 'Civil Service Personnel Accounting',
    marks: 5,
    sourceTitle: 'Civil Service Act 2049 & Pension Management Office (PMO) Procedures',
    sourcePath: CS_PDF,
    en: {
      title: 'Calculating Accurate Civil Service Pension, Gratuity (*Upadan*) & Accumulated Leave Encashment Without Error',
      question:
        'Retiring civil servants and teachers frequently endure months chasing District Treasury, Personnel Records (*Nijamati Kitabkhana*), and Pension Office over broken service histories, wrong *Upadan* formulas, and leave calculations. Standardize error-free retirement settlement.',
      introduction:
        'Officers who dedicate 30 years serving citizens deserve dignified, prompt Pension Rights Books (*Pattas*) on their very final working day.',
      sections: [
        [
          '1. Common Mistakes Delaying Retirement Settlements',
          'Missing old *Kaj* / unpaid study-leave records in *Kitabkhana*, misapplying pre-2075 pension vs post-2075 contributory pension rules, miscalculating accumulated home-leave (max 180 days) and sick-leave encashment against last drawn scale, and delayed *Barabujharath* clearance stall pensions for 4–8 months.',
        ],
        [
          '2. Automated 6-Month Pre-Retirement Audit & Single-Click *Patta*',
          'Trigger automated **T-180 Days Pre-Retirement Verification** inside PIS/*Kitabkhana* flagging missing *KaSaMu* or service breaks 6 months ahead; compute statutory pension (`(Service Years × Last Pay) / 50`), *Upadan* (for <20 yr service: 0.5/1/1.5 months pay per year tiered), and capped leave encashment digitally from verified TSA payroll records; and hand over e-Pension *Patta* during farewell.',
        ],
      ],
      conclusion:
        'Digital 180-day pre-retirement PIS checks and automated TSA computation convert humiliating retirement queues into respectful same-day handovers.',
    },
    ne: {
      title: 'निजामती सेवा पेन्सन, उपदान र सञ्चित बिदा रकमको त्रुटिरहित गणना र समयमै भुक्तानी कार्यविधि',
      question:
        '३० वर्ष सेवा गरेर अवकाश लिने कर्मचारी र शिक्षकले निजामती किताबखाना, कार्यालय र कोलेनिका धाउँदा महिनाँै पेन्सन–पट्टा र सञ्चित बिदा रकम नपाउने पीडा छ । त्रुटिरहित अवकाश हिसाब मिलान कार्यविधि लेख्नुहोस् ।',
      introduction:
        'राज्यको सेवामा जीवन समर्पण गरेका कर्मचारीलाई अवकाशकै दिन सम्मानजनक रूपमा पेन्सन पट्टा र बिदा रकम हस्तान्तरण हुनु सुशासनको न्यूनतम कसी हो ।',
      sections: [
        [
          '१. अवकाश हिसाबमा हुने सामान्य त्रुटि र ढिलाइका कारण',
          'पुरानो बेतलबी अध्ययन बिदा वा सरुवा अभिलेख किताबखानामा अद्यावधिक नहुनु, सञ्चित घरबिदा (अधिकतम १८० दिन) र बिरामी बिदा गणना त्रुटि तथा बरबुझारथ ढिलाइले महिनौँ पेन्सन अड्किन्छ ।',
        ],
        [
          '२. अवकाशको ६ महिनाअगावै स्वचालित परीक्षण र बिदाइकै दिन पट्टा',
          'PIS प्रणालीबाट अवकाश मितिको १८० दिनअघि नै स्वचालित चेतावनी जारी गरी अपुग अभिलेख मिलाउने; कोलेनिकाको तलब प्रणालीबाटै पेन्सन सूत्र `(सेवा वर्ष × अन्तिम तलब)/५०`, २० वर्षमुनिको उपदान र बिदा रकम डिजिटल गणना गरी अवकाश बिदाइकै दिन ई–पट्टा हस्तान्तरण गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        '१८० दिनअघिको स्वचालित अभिलेख जाँच र डिजिटल पेन्सन गणनाले अवकाशपछिको झन्झटिलो कार्यालय दौडधुप सधैँका लागि अन्त्य गर्दछ ।',
    },
    rubric: [
      ['Detailed common service-gap, leave-cap (180 days), and formula errors delaying Pattas.', 'अभिलेख अपूर्णता, १८० दिने बिदा सीमा र गणना त्रुटि स्पष्ट गरिएको ।'],
      ['Proposed T-180 day automated PIS pre-audit and TSA-verified farewell day Patta.', '१८० दिनअघिको स्वचालित जाँच र बिदाइकै दिन ई–पट्टा सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4141',
    subject: 'Payroll & HR Audit Controls',
    marks: 5,
    sourceTitle: 'FCGO Treasury Single Account, PIS Integration & Public Payroll Controls',
    sourcePath: CS_PDF,
    en: {
      title: 'Preventing Ghost Payrolls & Double Salary Claims Through PIS-to-TSA Biometric Verification',
      question:
        'OAG audits repeatedly catch ghost teachers, retired/resigned contract workers still drawing monthly salaries, and officers claiming overlapping travel allowances (*TADA*) across two offices. Design an airtight PIS-to-TSA payroll control architecture.',
      introduction:
        'When personnel databases (*PIS*) sit disconnected from payment systems (*TSA/SuTRA*), dead or transferred names quietly keep draining public salaries.',
      sections: [
        [
          '1. Disconnected HR & Treasury Silos Enabling Payroll Fraud',
          'Because many palikas, schools, and development boards prepare monthly spreadsheets manually without live *PIS / Kitaabkhana* validation, deceased retirees, suspended staff, or double-posted *Karar* workers continue collecting deposits.',
        ],
        [
          '2. Hard API Payroll Interlock & Biometric *Life/Attendance* Sync',
          'Enforce an **Absolute "No Valid PIS/NID ID, No TSA/SuTRA Salary Release" Interlock** across federal ministries, community schools, and local offices; tie biometric attendance logs directly to monthly payroll cutoff generation; cross-check citizen bank PAN/NID preventing duplicate concurrent *TADA* or dual-employer salaries automatically.',
        ],
      ],
      conclusion:
        'Live PIS–NID–TSA payroll interlocks and biometric attendance cutoffs stamp out ghost workers and double billing immediately.',
    },
    ne: {
      title: 'PIS र TSA बायोमेट्रिक प्रमाणीकरणमार्फत भूतपूर्व/नक्कली तलब (Ghost Payroll) र दोहोरो भत्ता नियन्त्रण',
      question:
        'अवकाश भइसकेका, राजीनामा दिएका वा हुँदै नभएका नक्कली कर्मचारी र शिक्षकका नाममा तलब गइरहने तथा दोहोरो कार्यालयबाट भ्रमण भत्ता (TADA) लिने अनियमितता महालेखाले औँल्याउने गरेको छ । पूर्ण सुरक्षित तलबी नियन्त्रण प्रणाली लेख्नुहोस् ।',
      introduction:
        'कर्मचारी अभिलेख (PIS) र भुक्तानी प्रणाली (TSA/SuTRA) एकअर्कामा नजोडिँदा नै नक्कली तलब र दोहोरो भुक्तानीको छिद्र खुल्दछ ।',
      sections: [
        [
          '१. असम्बद्ध HR र कोष प्रणालीका कारण हुने तलबी ठगी',
          'म्यानुअल एक्सेल सिटबाट तलब पठाउँदा अवकाश वा निलम्बनको अद्यावधिक छुट्ने, काज र करारमा दोहोरो नाम चढ्ने तथा दुई निकायबाट एकै दिनको भत्ता दाबी हुने गरेको छ ।',
        ],
        [
          '२. कडा PIS–NID–TSA इन्टरलक र बायोमेट्रिक हाजिरी आबद्धता',
          'सक्रिय PIS तथा राष्ट्रिय परिचयपत्र नम्बर प्रमाणीकरणबिना TSA/SuTRA बाट तलब निकासा नै नहुने कडा डिजिटल ताल्चा (Interlock) लगाउने; बायोमेट्रिक हाजिरी र बिदा प्रणालीलाई सिधै तलब पाकिसँग जोड्ने र PAN मार्फत दोहोरो TADA/तलब स्वतः रोकिने गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'PIS–NID–TSA डिजिटल तालाबन्दी र बायोमेट्रिक हाजिरी एकीकरणले नक्कली तलब र दोहोरो भत्ता पूर्णतः बन्द गर्दछ ।',
    },
    rubric: [
      ['Exposed manual spreadsheet payrolls ignoring PIS status allowing ghost/dual payouts.', 'म्यानुअल एक्सेल तलबले नक्कली/दोहोरो भुक्तानी निम्त्याएको पहिचान गरिएको ।'],
      ['Mandated strict PIS/NID-to-TSA salary interlocks, biometric attendance sync, and PAN cross-checks.', 'PIS–NID–TSA इन्टरलक, बायोमेट्रिक हाजिरी र PAN क्रस–जाँच सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4142',
    subject: 'Tax Administration & Quasi-Judicial Ops',
    marks: 10,
    sourceTitle: 'Income Tax Act 2058 (Sec. 101–102) & VAT Act 2052 Assessment Procedures',
    sourcePath: PF_PDF,
    en: {
      title: 'Drafting Reasoned Amended Tax Assessment Orders (*Dafa 101/102*) Surviving Revenue Tribunal Appeals',
      question:
        'Large Inland Revenue assessments frequently collapse at IRD Administrative Review or the Revenue Tribunal because tax officers issue arbitrary lump-sum additions without complying strictly with Section 101/102 notice timelines, cross-evidence matching, and reasoned calculation sheets. Outline defensible tax-assessment SOPs.',
      introduction:
        'Unreasoned arbitrary tax demands lose in appellate courts—forfeiting billions in state revenue while traumatizing compliant taxpayers with years of costly litigation.',
      sections: [
        [
          '1. Procedural & Evidentiary Defects Losing Tax Appeals',
          'Officers sometimes rush bulk *Dafa 101* amended assessments right before 4-year limitation expiry without issuing detailed **15-Day Notice of Proposed Assessment (Sec. 101(6))**, omit taxpayers’ itemized invoice rebuttals, or fail to link *ASYCUDA/VAT/VCTS* mismatch logs concretely to accounting ledgers.',
        ],
        [
          '2. Five-Step Bulletproof Tax Assessment SOP',
          'First, audit within early years preserving ample window well ahead of statutory time-bars; second, build documented forensic worksheets tying IRD CBMS invoices, bank deposits, and customs HS filings; third, serve crystal-clear **Section 101(6) Draft Findings** granting fair 15-day hearing rights; fourth, analyze every taxpayer document point-by-point in the final **Reasoned Order** distinguishing disallowed deductions cleanly from Section 120 negligence/fraud penalties; and fifth, undergo mandatory senior peer-review before dispatch.',
        ],
      ],
      conclusion:
        'Strict adherence to Sec. 101(6) natural justice and invoice-linked reasoned worksheets wins Revenue Tribunal appeals consistently.',
    },
    ne: {
      title: 'राजस्व न्यायाधिकरणमा टिक्ने तर्कसङ्गत संशोधित कर निर्धारण आदेश (आयकर ऐन दफा १०१/१०२) लेखन',
      question:
        'ठुला कर निर्धारण आदेशहरू आन्तरिक राजस्व विभागको प्रशासकीय पुनरावलोकन वा राजस्व न्यायाधिकरणमा बदर हुने क्रम उच्च छ । दफा १०१/१०२ को कार्यविधि, १५ दिने सूचना र प्रमाण–आधारित तर्कसङ्गत कर आदेश तयार पार्ने SOP लेख्नुहोस् ।',
      introduction:
        'प्रमाणबिनाको एकमुष्ट मनोगत कर निर्धारण अदालतमा बदर हुँदा राज्यको अर्बौँ राजस्व गुम्ने र इमानदार करदाताले अनावश्यक सास्ती भोग्ने अवस्था आउँछ ।',
      sections: [
        [
          '१. पुनरावेदनमा कर आदेश हार्नुका मुख्य कानुनी र प्रमाणिक त्रुटि',
          '४ वर्षे हदम्याद सकिने अन्तिम हप्तामा हतारिएर दफा १०१(६) को स्पष्ट आधारसहित १५ दिने सफाइ मौका नदिई आदेश जारी गर्नु, करदाताका प्रमाणको खण्डन नलेख्नु र भन्सार/VAT/बैंक विवरणको ठोस मिलान नदेखाउनु मुख्य कारण हुन् ।',
        ],
        [
          '२. कानुनी रूपमा सुदृढ कर निर्धारण ५–चरण कार्यविधि (SOP)',
          'प्रथम, हदम्यादको सुरुवाती वर्षमै परीक्षण थाल्ने; द्वितीय, बैङ्क स्टेटमेन्ट, भन्सार र CBMS बीजकको ठोस हिसाब कार्यपत्र (Worksheet) बनाउने; तृतीय, दफा १०१(६) अनुसार स्पष्ट प्रारम्भिक निष्कर्ष र १५ दिने सुनुवाइ मौका दिने; चतुर्थ, करदाताको प्रत्येक जिकिरमा दफा र प्रमाणसहित कारणयुक्त निर्णय लेख्दै दफा १२० को जरिवाना छुट्टै प्रमाणित गर्ने; पञ्चम, आदेश जारीपूर्व सहकर्मी/वरिष्ठ समीक्षा गराउने गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्राकृतिक न्याय (दफा १०१(६)), ठोस लेखा मिलान र बुँदागत तर्कले कर निर्धारण आदेशलाई न्यायाधिकरणमा अजेय बनाउँछ ।',
    },
    rubric: [
      ['Identified Sec. 101(6) notice omissions, 4-year last-minute rushes, and unlinked lump-sums.', 'दफा १०१(६) सूचना त्रुटि, हदम्याद हतार र प्रमाणरहित एकमुष्ट कर औँल्याइएको ।'],
      ['Detailed a 5-step SOP covering audit trails, 15-day hearings, itemized rebuttals, and peer review.', 'कार्यपत्र प्रमाण, १५ दिने सुनुवाइ, बुँदागत खण्डन र वरिष्ठ समीक्षा सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4143',
    subject: 'Small-Taxpayer Compliance',
    marks: 5,
    sourceTitle: 'Income Tax Act 2058 (Sec. 4 Presumptive/Turnover Tax) & IRD Simplification',
    sourcePath: PF_PDF,
    en: {
      title: 'Enforcing Presumptive (*De-Minimizing*) vs Turnover Small-Taxpayer Compliance Fairness Under Income Tax Act',
      question:
        'Millions of small *Kirana* grocers, tailors, and tea-shops fear tax registration due to complex double-entry audits and consultant fees, while large profitable firms illegally split receipts to abuse simplified Presumptive (*Dafa 4(4)*) brackets. Balance simplicity and abuse controls.',
      introduction:
        'Small traders gladly enter the formal tax net when filings take three mobile taps—while tough cross-checks stop mid-size tycoons from hiding inside tiny presumptive tiers.',
      sections: [
        [
          '1. Two-Sided Failure: Fear of Compliance vs Turnover Splitting',
          'Under Income Tax Act Sec. 4(4) and 4(4Ka), small businesses (under Rs. 30 lakh turnover / Rs. 3 lakh profit, and up to Rs. 1 crore turnover tiers) enjoy simplified flat/percentage taxes—yet legitimate micro-vendors worry over petty fine traps while wealthy distributors split turnover across three family PANs to stay under simplified thresholds.',
        ],
        [
          '2. Mobile 1-Minute *D-01/D-02* Filing & QR Wholesale Cross-Matching',
          'Preserve frictionless 60-second **IRD App / Nagarik App** filing with zero mandatory CA audit costs for micro-shops; simultaneously cross-match wholesale distributor VAT sales, merchant QR bank inflows, and shop rental TDS automatically so hidden Rs. 2-crore wholesalers masquerading inside Rs. 30-lakh presumptive brackets get upgraded transparently.',
        ],
      ],
      conclusion:
        'Instant mobile tax filing for genuine small shops coupled with bank-QR wholesale matching grows compliance fairly without harassing tiny livelihoods.',
    },
    ne: {
      title: 'आयकर ऐन अन्तर्गत सानो र कारोबार–आधारित (Presumptive / Turnover) करदाता सहजीकरण र दुरुपयोग नियन्त्रण',
      question:
        'साना किराना र सिलाइ व्यवसायीहरू जटिल लेखा र जरिवानाको डरले कर प्रणालीमा आउन हिचकिचाउँछन् भने ठुला कारोबारीले परिवारका फरक PAN मा कारोबार टुक्र्याएर सानो "डे–०१/कारोबार कर" छुटको दुरुपयोग गर्दछन् । सरलता र निष्पक्षताको सन्तुलन लेख्नुहोस् ।',
      introduction:
        'इमानदार साना व्यवसायीलाई ३ मिनेटको मोबाइल कर सुविधा र ठुला करछली गर्नेलाई प्रविधिगत क्रस–जाँच नै न्यायपूर्ण कर प्रशासनको सूत्र हो ।',
      sections: [
        [
          '१. करदाता त्रास बनाम कारोबार टुक्र्याइ (Turnover Splitting)',
          'आयकर ऐन दफा ४(४) र ४(४क) को सहुलियत दर साना व्यवसायीका लागि भए पनि जरिवाना त्रासले साना पसल डराउने र ठुला थोक व्यापारीले ३–४ जना आफन्तको नाममा बिल बाँडेर छुट लिने विकृति छ ।',
        ],
        [
          '२. मोबाइल १–मिनेट कर दाखिला र थोक/QR क्रस–म्याचिङ',
          'साना व्यवसायीका लागि अडिट र वकिल नचाहिने सरल **नागरिक एप/IRD मोबाइल रिटर्न** विस्तार गर्ने; तर थोक बिक्रेताको VAT खरिद र व्यापारीको बैङ्क QR आम्दानी स्वचालित मिलान गरी लुकेको ठुलो कारोबार पत्ता लगाई वास्तविक कर दायरामा ल्याइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'साना पसललाई सहज मोबाइल कर दाखिला र बैङ्क QR–थोक क्रस–जाँचले कर आधार बढाउँदै स्वच्छ व्यापारिक प्रतिस्पर्धा कायम गर्दछ ।',
    },
    rubric: [
      ['Identified genuine SME filing fears alongside distributor turnover-splitting abuse of Sec. 4.', 'साना करदाताको डर र ठुला व्यापारीको कारोबार टुक्र्याइ दुरुपयोग औँल्याइएको ।'],
      ['Recommended 1-minute mobile filing for true small shops and QR/VAT purchase cross-checks.', 'मोबाइल कर दाखिला र थोक/QR क्रस–म्याचिङ सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4144',
    subject: 'Customs Post-Clearance Audit',
    marks: 5,
    sourceTitle: 'Customs Act 2064 (Sec. 34) & WTO Trade Facilitation PCA Standards',
    sourcePath: PF_PDF,
    en: {
      title: 'Managing Customs Post-Clearance Audits (PCA): Desk-to-Field Selection & Preventing Selective Harassment',
      question:
        'To clear legitimate imports quickly via Green Lanes at Birgunj or TIA instead of unloading every box on the tarmac, Nepal relies on Post-Clearance Audits (PCA) under Customs Act Section 34—yet slow PCA backlogs and selective harassment draw criticism. Reform PCA operations.',
      introduction:
        'Modern customs trust Green-Lane cargo speed upfront *only* because rigorous, unbiased Post-Clearance Audits catch misdeclarations calmly at company warehouses later.',
      sections: [
        [
          '1. Deficits Inside Current PCA Execution',
          'Over-cautious border appraisers still route 60%+ cargo into physical Red/Yellow lanes causing week-long port congestion because PCA office staffing stays tiny, audit selection smells discretionary, and PCA demands duplicate local IRD VAT audits.',
        ],
        [
          '2. Risk-Engine Selection & Joint Customs–IRD Coordinated Audits',
          'Route 70%–80% compliant AEO (Authorized Economic Operator) imports smoothly via Green/Yellow lanes using automated **ASYCUDA Selectivity Risk Engines**; publish objective algorithmic triggers for PCA office reviews (HS duty arbitrage anomalies, sharp unit-value drops); and run **Joint Customs PCA + IRD Tax Audits** sharing bank LC/TT forex trails once rather than raiding firms separately twice.',
        ],
      ],
      conclusion:
        'Risk-scored *ASYCUDA* green lanes backed by joint Customs–IRD forex audits slash port demurrage while tightening real evasion enforcement.',
    },
    ne: {
      title: 'भन्सार जाँचपासपछिको परीक्षण (Post-Clearance Audit - PCA) सुधार: छिटो नाका पार र निष्पक्ष छनोट',
      question:
        'भन्सार नाकामा हरियो लेनबाट छिटो माल छुटाएर पछि व्यवसायीको खातापाता जाँच्ने जाँचपासपछिको परीक्षण (PCA, दफा ३४) कमजोर हुँदा नाकामा भौतिक भिडभाड र पछि छानीछानी तर्साउने गुनासो छ । प्रभावकारी PCA कार्यविधि लेख्नुहोस् ।',
      introduction:
        'भन्सार नाकामा कन्टेनर खोलेर हप्तौँ रोक्नुको सट्टा वैज्ञानिक जोखिम प्रणालीबाट पछि खातापाता परीक्षण गर्नु आधुनिक व्यापार सहजीकरणको आधार हो ।',
      sections: [
        [
          '१. हालको PCA र नाका जाँचपासका कमजोरी',
          'भन्सार अधिकृतमा कारबाहीको डरले हरियो लेन कम चल्नु, PCA कार्यालयमा फरेन्सिक जनशक्ति कम हुनु, छनोट प्रणाली पारदर्शी नहुनु र एउटै फर्ममा भन्सार र आन्तरिक राजस्वले छुट्टाछुट्टै दोहोरो छापा मार्नु मुख्य समस्या हुन् ।',
        ],
        [
          '२. ASYCUDA जोखिम–छनोट र संयुक्त भन्सार–राजस्व परीक्षण',
          'इमानदार आयातकर्ता (AEO) का ७०%–८०% माल हरियो/पहेंलो लेनबाट छिटो पठाई ASYCUDA जोखिम इन्जिनका वस्तुगत सूचक (मूल्य विचलन, HS कोड फेरबदल) बाट मात्र PCA छनोट गर्ने; र बैङ्क LC/TT विवरणसहित **संयुक्त भन्सार PCA र आन्तरिक राजस्व परीक्षण** गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'जोखिम–आधारित हरियो लेन र संयुक्त भन्सार–राजस्व परीक्षणले भन्सार ढिलाइ घटाउँदै वास्तविक कर छलीमा कडाइ गर्दछ ।',
    },
    rubric: [
      ['Linked weak PCA staffing and uncoordinated IRD/Customs audits to clogged Red/Yellow borders.', 'कमजोर PCA ले हरियो लेन रोकेको र दोहोरो परीक्षण झन्झट औँल्याइएको ।'],
      ['Proposed ASYCUDA algorithmic PCA triggers, expanded AEO lanes, and Joint Customs-IRD audits.', 'ASYCUDA जोखिम इन्जिन, AEO लेन र संयुक्त भन्सार–राजस्व परीक्षण सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4145',
    subject: 'Inter-Governmental Financial Ops',
    marks: 5,
    sourceTitle: 'Inter-Governmental Fiscal Management Act 2074 & Shrawan Closing Rules',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Managing Inter-Governmental Conditional Unspent Grant Refunds (*Bachat Phirta*) Before Shrawan Closing',
      question:
        'Millions in unspent federal Conditional Grants (*Sasharta Anudan*) sit unrefunded inside municipal/provincial *Ga/Kha* bank accounts past year-end closing—triggering OAG audit *Beruju* and distorted national deficit reporting. Outline clean *Bachat Phirta* closing SOPs.',
      introduction:
        'Unspent conditional transfers legally belong back inside the donor tier’s Consolidated Fund cleanly before new fiscal-year appropriations open.',
      sections: [
        [
          '1. Causes of Chronic Grant Refund Delays',
          'Municipal accounts chiefs hold leftover *Sasharta* cash assuming carryover flexibility, miss late Ashadh cheque-clearance reconciliations inside *SuTRA*, or fail to distinguish non-refundable *Equalization* balances from refundable *Conditional/Special* balances.',
        ],
        [
          '2. Automated *SuTRA–TSA* Year-End Sweep & Pre-Closing Cutoff Calendar',
          'Distinguish clearly inside **SuTRA Fund Ledgers** between unspent *Samanikaran* (which stays lawfully in Local Consolidated Fund *Ga-1* as cash reserve) and unspent *Sasharta/Samapurak* balances (legally refundable under IGFM Act Sec. 13); freeze local payment orders by Ashadh 24; and deploy automated **Shrawan 15 SuTRA-to-TSA Unspent Conditional Refund Sweeps** freeing palikas from tedious manual bank drafts and avoiding *Beruju*.',
        ],
      ],
      conclusion:
        'Strict ledger tagging inside *SuTRA* and automated Shrawan-15 conditional sweeps prevent multi-crore inter-tier reconciliation *Beruju*.',
    },
    ne: {
      title: 'आर्थिक वर्ष अन्त्यमा खर्च नभएको सशर्त अनुदान फिर्ता (Bachat Phirta) स्रेस्ता मिलान कार्यविधि',
      question:
        'आर्थिक वर्ष सकिँदा पनि खर्च नभएको सङ्घीय सशर्त अनुदान प्रदेश र पालिकाको खातामै अड्किँदा र समानीकरणसँग मिसिँदा महालेखाले ठुलो बेरुजु लेख्ने गरेको छ । साउन मसान्तअघिको त्रुटिरहित बचत फिर्ता कार्यविधि लेख्नुहोस् ।',
      introduction:
        'सशर्त अनुदानको खर्च नभएको रकम कानुनबमोजिम समयमै माथिल्लो तहको सञ्चित कोषमा फिर्ता नभए तीनै तहको एकीकृत वित्तीय विवरण असन्तुलित हुन्छ ।',
      sections: [
        [
          '१. बचत फिर्ता ढिलाइ र लेखा अलमलका कारण',
          'समानीकरण (स्थानीय कोषमै रहने) र सशर्त/विशेष (फिर्ता गर्नुपर्ने) मौज्दात स्पष्ट नछुट्याइनु, असार अन्तिमको चेक क्लियरिङ नमिल्नु र म्यानुअल भौचर बनाएर पठाउन ढिलाइ हुनु मुख्य समस्या हुन् ।',
        ],
        [
          '२. SuTRA मा स्पष्ट कोष वर्गीकरण र स्वचालित फिर्ता समय–तालिका',
          'SuTRA प्रणालीमा स्रोतअनुसार स्वतः छुट्याइने कोष ट्याग राख्ने, असार २४ भित्र भुक्तानी बन्द गरी चेक सफाइ सक्ने र साउन १५ भित्र SuTRA बाट TSA मा खर्च नभएको सशर्त रकम **स्वचालित इलेक्ट्रोनिक फिर्ता (Auto-Sweep)** भई कोलेनिकामा स्रेस्ता मिलान हुने व्यवस्था गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'SuTRA को स्पष्ट स्रोत ट्यागिङ र साउन १५ को स्वचालित फिर्ता प्रणालीले अन्तर–तह लेखा बेरुजु शून्यमा झार्दछ ।',
    },
    rubric: [
      ['Distinguished non-refundable Equalization reserves from refundable Conditional/Special cash.', 'समानीकरण मौज्दात र फिर्ता गर्नुपर्ने सशर्त/विशेष अनुदान स्पष्ट छुट्याइएको ।'],
      ['Recommended Ashadh 24 payment cutoffs and Shrawan 15 automated SuTRA-to-TSA sweeps.', 'असार २४ भुक्तानी रोक्का र साउन १५ स्वचालित SuTRA–TSA फिर्ता सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4146',
    subject: 'Contract Management & Remedies',
    marks: 10,
    sourceTitle: 'Public Procurement Act 2063 (Sec. 59) & Termination/Bond Execution',
    sourcePath: PF_PDF,
    en: {
      title: 'Contractor Bankruptcy / Abandonment Mid-Project: Terminating Contracts, Encashing Performance Bonds & Re-Tendering',
      question:
        'Scores of roads, irrigation canals, and municipal hospitals across Nepal stand half-built and abandoned (*Rugna Ayojana*) for 5–8 years while contractors dodge site engineers. Walk through the exact lawful steps under PPA Sec. 59 to terminate contracts, forfeit securities, and complete works without litigation reversals.',
      introduction:
        'Cowardly administrators renew useless extensions indefinitely out of litigation fear; decisive Section 59 termination protects taxpayers when lawful notice discipline is airtight.',
      sections: [
        [
          '1. Why Half-Built Sick Projects (*Rugna*) Drag for Years',
          'Fear of court injunctions or personal audit queries pushes engineers to sign endless time extensions (*Myad Thap*), while expired **Performance Bonds and Advance Payment Bank Guarantees** silently lapse before offices send encashment letters.',
        ],
        [
          '2. Airtight Five-Step Section 59 Termination & Risk-Cost Recovery SOP',
          'First, maintain watertight **Site Instruction Logs, Milestone Default Warnings & Joint Measurement Sheets** proving continuous contractor breach; second, serve formal **15-Day Notice of Intention to Terminate** under PPA Sec. 59 allowing cure opportunity per Natural Justice; third, *before* expiry, immediately notify banks encashing both **Performance Security & Unsettled Advance Guarantees** unconditionally; fourth, execute formal unilateral Termination Order recording remaining works jointly and barring recovery; fifth, recommend PPMO **Blacklisting (Sec. 63)** while procuring replacement completion via fast-track tender charging incremental **Extra Risk-and-Cost** straight onto the defaulted contractor’s dues/assets.',
        ],
      ],
      conclusion:
        'Maintaining airtight default warnings and encashing guarantees *prior* to bank expiry turns Section 59 terminations into court-proof completions.',
    },
    ne: {
      title: 'ठेकेदार टाट पल्टिँदा वा काम अलपत्र छाड्दा: ठेक्का तोड्ने, जमानत जफत र बाँकी काम पूरा गर्ने कानुनी कार्यविधि',
      question:
        'नेपालभर सडक, पुल र अस्पतालका दर्जनौँ ठेक्का वर्षौँ अलपत्र (रुग्ण) हुँदा पनि मुद्दा वा विवादको डरले म्याद थप्दै जाने प्रवृत्ति छ । सार्वजनिक खरिद ऐन दफा ५९ अनुसार अदालतमा नहार्ने गरी ठेक्का तोड्ने, कार्यसम्पादन जमानत जफत गर्ने र बाँकी काम गराउने चरणबद्ध कार्यविधि लेख्नुहोस् ।',
      introduction:
        'अप्रमाणित हचुवा ठेक्का तोडाइ अदालतमा बदर हुन्छ भने समयमै प्रमाण जुटाई दफा ५९ अनुसार गरिएको कानुनी कारबाहीले राज्यकोष जोगाउँछ ।',
      sections: [
        [
          '१. रुग्ण आयोजना वर्षौँ तन्किनु र जमानत गुम्नुका कारण',
          'स्टे–अर्डरको डरले काम नगर्ने ठेकेदारलाई बारम्बार म्याद थपिरहनु र कार्यसम्पादन तथा पेस्की बैङ्क जमानतको म्याद सकिनुअघि नै बैङ्कमा दाबी नपठाउँदा जमानत र पेस्की दुवै डुब्ने गरेको छ ।',
        ],
        [
          '२. अदालतमा नहार्ने दफा ५९ को ५–चरण कानुनी कार्यविधि',
          'प्रथम, साइट लगबुक, कार्यतालिका विचलन चेतावनी र संयुक्त नापजाँचको ठोस प्रमाण तयार पार्ने; द्वितीय, प्राकृतिक न्यायअनुसार सुधारको मौका दिँदै दफा ५९ को स्पष्ट **१५ दिने ठेक्का तोड्ने पूर्वसूचना** पठाउने; तृतीय, जमानत म्याद नसकिँदै बैङ्कबाट **कार्यसम्पादन र बाँकी पेस्की जमानत तुरुन्त जफत** गर्ने; चतुर्थ, एकतर्फी ठेक्का अन्त्य गरी बाँकी कामको मूल्याङ्कन प्रमाणित गर्ने; पञ्चम, PPMO मा कालोसूची (दफा ६३) सिफारिस गर्दै नयाँ बोलपत्रबाट हुने **थप लागत फरक (Risk and Cost)** पुरानो ठेकेदारबाट असुली प्रक्रिया अघि बढाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'ठोस साइट चेतावनी प्रमाण, म्यादअगावै बैङ्क जमानत जफत र १५ दिने नोटिस अनुशासनले ठेक्का तोडाइलाई कानुनी रूपमा अजेय बनाउँछ ।',
    },
    rubric: [
      ['Exposed indefinite Myad Thap drift and lapsed bank guarantees before claim letters.', 'अन्तिम म्याद थपिरहने र बैङ्क जमानत म्याद गुज्रिने त्रुटि औँल्याइएको ।'],
      ['Laid out all 5 airtight PPA Sec. 59 steps: evidence logs, 15-day notice, bond encashment, Sec. 63 blacklist, risk-cost recovery.', 'दफा ५९ का पाँचै चरण (प्रमाण, १५ दिने सूचना, जमानत जफत, कालोसूची र थप खर्च असुली) स्पष्ट गरिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4147',
    subject: 'Local Infrastructure Controls',
    marks: 5,
    sourceTitle: 'PPA Sec. 44, LGOA Directives & User Committee Safeguards',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Enforcing *Upabhokta Samiti* (User Committee) Financial Safeguards & Preventing Illegal Heavy-Machinery Sub-Contracting',
      question:
        'User Committees (*Upabhokta Samitis*) were envisioned for voluntary local labor stewardship on small trails and irrigation canals—yet in practice fake *Samitis* rent heavy excavators and hand cash secretly to third-party contractors bypassing competitive e-bidding. Propose strict controls.',
      introduction:
        'When ward chairs hand Rs. 1-crore blacktop and excavator contracts to party-cadre User Committees, participatory intent turns into unbid corruption.',
      sections: [
        [
          '1. Subverting the Non-Commercial Spirit of *Upabhokta Samitis*',
          'Fake local meetings pack committees with cousins of local brokers who violate PPR Rule 97 prohibitions against commercial subcontracting and heavy machinery use while submitting forged muster rolls for phantom labor wages.',
        ],
        [
          '2. Hard Monetary Caps, Direct Worker Payments & Machinery Bans',
          'Cap *Upabhokta Samiti* execution strictly to **Labor-Intensive Works under Rs. 20–30 Lakh** banning excavators/bitumen plants entirely (forcing machine-based roads into open e-GP bidding); mandate **Direct Bank/e-Wallet Transfers** straight into verified local beneficiaries’ accounts replacing lump-sum cash to Samiti chairs; and compel geo-tagged before/after photos plus live **Public Expenditure Hoarding Boards** before releasing final tranche bills.',
        ],
      ],
      conclusion:
        'Banning heavy machinery and shifting worker wages onto direct bank transfers preserves *Upabhokta Samitis* for authentic labor-intensive village assets.',
    },
    ne: {
      title: 'उपभोक्ता समिति (Upabhokta Samiti) को वित्तीय कडाइ र अवैध डोजर/तेस्रो–पक्ष ठेक्का रोकथाम',
      question:
        'सामुदायिक श्रमदान र अपनत्वका लागि परिकल्पना गरिएका उपभोक्ता समितिहरू व्यवहारमा डोजर चलाउने र भित्रभित्रै ठेकेदारलाई काम बेच्ने (Sub-Contracting) बिचौलिया बनेका छन् । खरिद नियमावली नियम ९७ अनुसार कडा नियन्त्रण उपाय लेख्नुहोस् ।',
      introduction:
        'जनसहभागिताको आवरणमा प्रतिस्पर्धा छलेर भारी मेसिन चलाउने काम उपभोक्ता समितिलाई दिँदा स्थानीय विकासमा ठुलो भ्रष्टाचार मौलाउँछ ।',
      sections: [
        [
          '१. उपभोक्ता समिति मर्मको दुरुपयोग',
          'कागजी भेलाबाट आफन्त राखेर समिति बनाई नियम ९७ विपरीत डोजर प्रयोग गर्ने, कमिसन खाएर ठेकेदारलाई जिम्मा लगाउने र नक्कली हाजिरी डोरहाजिरीबाट नगद झिक्ने विकृति व्यापक छ ।',
        ],
        [
          '२. श्रम–केन्द्रित सीमा, डोजर निषेध र श्रमिक खातामा सोझो भुक्तानी',
          'उपभोक्ता समितिलाई अधिकतम रु. २०–३० लाखमुनिको **पूर्णतः श्रम–केन्द्रित काममा मात्र सीमित** गरी भारी डोजर र कालोपत्रे ठेक्का अनिवार्य ई–बिडिङमा पठाउने; श्रमिकको ज्याला समितिको अध्यक्षको हातमा नगद नदिई सिधै कामदारको बैङ्क/वालेटमा पठाउने र जिओ–ट्याग तस्बिर तथा सार्वजनिक सूचना बोर्डबिना अन्तिम भुक्तानी रोक्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'भारी मेसिन निषेध र श्रमिक खातामा सिधा भुक्तानीले उपभोक्ता समितिलाई नक्कली ठेकेदारीबाट जोगाएर वास्तविक सामुदायिक श्रममा फर्काउँछ ।',
    },
    rubric: [
      ['Exposed fake-muster rolls, heavy-machinery misuse, and PPR Rule 97 subcontracting breaches.', 'नियम ९७ उल्लङ्घन गरी डोजर/ठेकेदारलाई काम बेच्ने र नक्कली डोरहाजिरी औँल्याइएको ।'],
      ['Proposed labor-only Rs. 20-30L cap, banning excavators, direct worker bank pay, and geo-tagged boards.', 'श्रम–मात्र सीमा, डोजर निषेध र सिधा श्रमिक खाता भुक्तानी सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4148',
    subject: 'Public Expenditure Efficiency',
    marks: 5,
    sourceTitle: 'Government Fleet & Office Space Financial Analysis Standards',
    sourcePath: PF_PDF,
    en: {
      title: 'Financial Lease-vs-Buy Evaluation for Official Vehicles, Copiers & Office Premises in Spending Units',
      question:
        'Offices spend vast capital budgets purchasing luxury SUVs with chronic maintenance leaks, dedicated drivers, and costly private building rentals—often leaving cars idling weekends. Outline disciplined *Lease-vs-Buy* financial appraisal.',
      introduction:
        'Capital money spent upfront buying fast-depreciating vehicles and copy machines often drains far more lifecycle cash than performance-managed service leases.',
      sections: [
        [
          '1. Hidden Lifecycle Drain of Reflexive Asset Ownership',
          'When ministries buy Rs. 1.5-crore SUVs and high-speed office printers outright, hidden costs explode across 10 years: permanent driver pensions, inflated spare-part bills, fuel pilferage, and dead scrap resale.',
        ],
        [
          '2. Applying *Total Cost of Ownership (TCO)* & Lifecycle Lease Options',
          'Before procurement, require a transparent **NPV / Total Cost of Ownership (TCO)** comparison modeling capex, depreciation, insurance, fuel, and driver overheads over 7 years; adopt **Pay-Per-Copy Managed Print Services** eliminating toner/repair padding; pilot pooled electric-ride/leased-vehicle mobility for routine city official travel alongside **Unified Provincial Administrative Complexes** replacing exorbitant rented residential houses.',
        ],
      ],
      conclusion:
        'Rigorous *TCO* appraisals shifting routine printing and city transport toward managed leases slash recurrent waste sharply.',
    },
    ne: {
      title: 'सरकारी कार्यालयमा सवारी साधन, फोटोकपी मेसिन र भवनका लागि "लिज बनाम खरिद" (Lease-vs-Buy) वित्तीय मूल्याङ्कन',
      question:
        'सरकारी कार्यालय र पालिकाहरूले ठुलो पुँजी खर्चेर महँगा सवारी र प्रिन्टर किन्दा मर्मत, चालक पेन्सन र इन्धन चुहावट बढ्ने तथा निजी घर भाडामा अर्बौँ खर्च हुने गरेको छ । मितव्ययी "लिज बनाम खरिद" वित्तीय विश्लेषण ढाँचा लेख्नुहोस् ।',
      introduction:
        'सम्पत्ति किन्नु सधैँ सस्तो हुँदैन; कुल जीवनचक्र लागत (Total Cost of Ownership) हिसाब गरेर मात्र किन्ने वा सेवा–लिजमा लिने निर्णय गर्नुपर्दछ ।',
      sections: [
        [
          '१. स्वामित्व खरिदको अदृश्य दीर्घकालीन भार',
          'सवारी साधन किन्दा खरिद मूल्यभन्दा ७–१० वर्षको चालक तलब–भत्ता, नक्कली मर्मत बिल, इन्धन चुहावट र ह्रासकट्टी लागत कैयौँ गुणा महँगो पर्ने गरेको छ ।',
        ],
        [
          '२. कुल जीवनचक्र लागत (TCO) परीक्षण र सेवा–आधारित लिज',
          'खरिदपूर्व अनिवार्य ७ वर्षे **NPV र जीवनचक्र लागत (TCO)** तुलना गर्ने; कार्यालय प्रिन्टिङमा मेसिन नकिनी प्रति–पृष्ठ शुल्कमा मर्मतसहितको *Managed Print Lease* अपनाउने; सहरभित्रको सरकारी यात्रामा विद्युतीय सवारी पुल/भाडा प्रणाली चलाउने र महँगो घर भाडा घटाउन एकीकृत प्रशासनिक भवन निर्माण गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'जीवनचक्र लागत (TCO) मूल्याङ्कन र सेवा–लिज मोडलले अनावश्यक सवारी, टोनर र घर भाडा खर्चमा ठुलो बचत गराउँछ ।',
    },
    rubric: [
      ['Exposed hidden lifecycle vehicle/driver/maintenance costs vs blind upfront purchases.', 'सवारी–मेसिनको अदृश्य जीवनचक्र मर्मत/इन्धन/चालक लागत औँल्याइएको ।'],
      ['Applied 7-yr NPV/TCO analysis supporting managed print leases and pooled EV transit.', 'NPV/TCO तुलना, प्रति–पृष्ठ प्रिन्ट लिज र विद्युतीय सवारी पुल सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4149',
    subject: 'Audit Resolution & Governance',
    marks: 5,
    sourceTitle: 'Audit Act 2075, Financial Procedures Act 2076 & PAC Directives',
    sourcePath: PF_PDF,
    en: {
      title: 'Settling Accumulated *Beruju* Through Cash Recovery (*Asul Upar*) vs Parliamentary PAC Regularization (*Samparikshan*)',
      question:
        'With Nepal’s cumulative unresolved *Beruju* surpassing Rs. 1.1 trillion, junior officers frequently confuse which irregular expenditures must be recovered in cash (*Asul Upar*) versus regularized with evidence (*Niyamit/Samparikshan*). Clarify the exact statutory settlement paths.',
      introduction:
        'Clearing *Beruju* requires strict distinction: genuine embezzlement and overpayments demand relentless cash recovery, whereas harmless missing-receipt lapses merit documented regularization.',
      sections: [
        [
          '1. Three Legal Categories Requiring Tailored Disposal',
          'OAG classifies audit arrears strictly as: **(a) Recoverable (*Asul Garne*)**—overpaid contractor bills, unauthorized allowances, or short tax assessments demanding mandatory cash recovery plus interest from recipients/signatories; **(b) Regularizable (*Niyamit Garne*)**—spending within genuine public purpose lacking minor approval signatures or missing vouchers requiring post-facto competent-authority endorsement + document attachment; and **(c) Advance (*Peski*)**—cleared by submitting final bills or cash refund.',
        ],
        [
          '2. Accelerating PAC *Samparikshan* & Automated *Asul Upar* Deductions',
          'Link every Accounting Officer’s promotion and transfer clearance directly to verified annual *Beruju* reduction targets; deduct proven recoverable *Asul Upar* amounts directly from staff payroll/pension or contractor bills/securities (PPA/FPA rules); and submit complete evidence bundles monthly via OAG’s digital **NAMS** portal for swift clearance (*Samparikshan*).',
        ],
      ],
      conclusion:
        'Enforcing automated *Asul Upar* payroll/security deductions alongside digital NAMS evidence verification steadily shrinks Nepal’s trillion-rupee *Beruju* backlog.',
    },
    ne: {
      title: 'बेरुजु फस्र्योट प्रक्रिया: असुलउपर (Cash Recovery) बनाम नियमित/सम्परीक्षण (PAC Regularization)',
      question:
        'नेपालको कुल अद्यावधिक बेरुजु ११ खर्ब नाघिरहँदा कुन बेरुजु नगदै असुल गर्नुपर्दछ र कुन प्रमाण जुटाएर नियमित वा सम्परीक्षण गराइन्छ भन्नेमा धेरै कार्यालय अल्मलिन्छन् । बेरुजुको वर्गीकरण र कानुनी फस्र्योट कार्यविधि स्पष्ट पार्नुहोस् ।',
      introduction:
        'बेरुजु फस्र्योटमा हेलचेक्र्याइँ र भ्रष्टाचारबीच फरक छुट्याउँदै राज्यको नोक्सानी नगदै असुल गर्ने र प्रक्रियागत त्रुटि प्रमाणबाट नियमित गर्ने स्पष्ट कार्यविधि अपनाउनुपर्दछ ।',
      sections: [
        [
          '१. तीन प्रकृतिका बेरुजु र तिनको फरक उपचार',
          'महालेखाले बेरुजुलाई तीन भागमा बाँड्दछ: **(क) असुल गर्नुपर्ने**—बढी भुक्तानी, अवैध भत्ता वा कम राजस्व असुली जुन ब्याजसहित नगदै फिर्ता असुल हुनैपर्दछ; **(ख) नियमित गर्नुपर्ने**—सार्वजनिक हितमा खर्च भएको तर प्रक्रिया/कागज नपुगेको जुन सक्षम अधिकारीबाट प्रमाणसहित समर्थन गराइन्छ; र **(ग) पेस्की**—बिल वा नगद फिर्ताबाट फस्र्योट गरिन्छ ।',
        ],
        [
          '२. स्वचालित असुलउपर कट्टी र डिजिटल NAMS सम्परीक्षण',
          'लेखा उत्तरदायी अधिकृतको बढुवा–सरुवामा बेरुजु फस्र्योट प्रतिशत अनिवार्य जोड्ने; प्रमाणित असुलउपर रकम कर्मचारीको तलब/पेन्सन वा ठेकेदारको रनिङ बिल/धरौटीबाट सिधै कट्टा गर्ने; र प्रमाण कागजात **NAMS प्रणाली** मार्फत मासिक रूपमा महालेखा र संसदीय लेखा समितिमा सम्परीक्षणका लागि पेस गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'असुलउपर बेरुजुमा सिधै कट्टी कडाइ र NAMS मार्फत नियमित/सम्परीक्षण गतिले खर्बौँको बेरुजु चाङ घटाउँदै लैजान्छ ।',
    },
    rubric: [
      ['Accurately contrasted Recoverable (Asul), Regularizable (Niyamit), and Advance (Peski) Beruju.', 'असुलउपर, नियमित र पेस्की बेरुजुको कानुनी वर्गीकरण स्पष्ट पारिएको ।'],
      ['Detailed payroll/bond recovery offsets plus monthly digital NAMS clearance submissions.', 'तलब/धरौटी कट्टी र डिजिटल NAMS सम्परीक्षण प्रक्रिया सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4150',
    subject: 'Tax Technology & Compliance',
    marks: 5,
    sourceTitle: 'IRD Electronic Billing Directives & Central Billing Monitoring System (CBMS)',
    sourcePath: PF_PDF,
    en: {
      title: 'Enforcing Central Billing Monitoring System (CBMS) Electronic Invoicing Across Hospitality, Clinics & Retail',
      question:
        'Hotels, private hospitals, and luxury retail outlets routinely print "Estimate Slips" or use dual offline billing machines hiding 50% of actual daily cash/QR sales from IRD VAT collectors. Explain how full CBMS real-time e-invoicing closes cash-economy leakage.',
      introduction:
        'When consumers walk away holding non-tax "Estimate Receipts," collected 13% VAT lines private pockets instead of funding public schools and roads.',
      sections: [
        [
          '1. Tricks Evading Traditional Electronic Billing',
          'High-margin restaurants, diagnostic centers, and liquor stores print deceptive "Pro-forma / Estimate" bills bypassing tax printers, switch off CBMS syncs claiming "internet downtime," or under-report real sales outside VAT audits.',
        ],
        [
          '2. Instant Citizen VAT Lottery & Real-Time CBMS-POS Interlocks',
          'Expand mandatory real-time **CBMS API connectivity** across all VAT-registered hospitality, clinics, private schools, and wholesalers over tiered turnover thresholds—requiring QR-signed IRD tax codes printed on every invoice; make issuing unnumbered "Estimate Slips" an automatic summary non-compoundable penalty; and run citizen-powered **Digital QR Invoice Cashback Lotteries** incentivizing buyers to demand genuine VAT bills.',
        ],
      ],
      conclusion:
        'Mandating IRD QR-signed CBMS invoices coupled with citizen receipt-lottery rewards turns every smartphone shopper into a tax integrity partner.',
    },
    ne: {
      title: 'होटेल, क्लिनिक र खुद्रा व्यापारमा केन्द्रीय बीजक अनुगमन प्रणाली (CBMS) र ई–बिलिङ कडाइ',
      question:
        'होटेल, निजी अस्पताल र ठुला पसलहरूले वास्तविक कर बिल नकाटी "अनुमानित बिल" (Estimate Slip) वा दोहोरो सफ्टवेयर चलाएर ५०% सम्म बिक्री र १३% भ्याट छल्ने गरेका छन् । CBMS रियल–टाइम ई–बिलिङ कडाइ गर्ने उपाय लेख्नुहोस् ।',
      introduction:
        'उपभोक्ताबाट १३% भ्याट असुलेर राज्यलाई नबुझाई नक्कली अनुमानित बिल थमाउने प्रवृत्ति नै आन्तरिक राजस्व चुहावटको ठुलो छिद्र हो ।',
      sections: [
        [
          '१. भ्याट र बिलिङ छलीका प्रचलित तरिका',
          'रेस्टुरेन्ट र ल्याबहरूले "स्टिमेट/मेमो स्लिप" प्रिन्ट गर्ने, इन्टरनेट गयो भन्दै अफलाइन बिल काटेर पछि मेटाउने र डिजिटल QR भुक्तानीसँग बिल नजोड्ने गर्दछन् ।',
        ],
        [
          '२. रियल–टाइम QR ई–बिल र उपभोक्ता बिल–लटरी प्रोत्साहन',
          'सबै भ्याट दर्ता होटेल, क्लिनिक र थोक पसललाई अनिवार्य **CBMS रियल–टाइम API** मा जोडी प्रत्येक बिलमा IRD प्रमाणित QR कोड छाप्न बाध्य पार्ने; "स्टिमेट बिल" दिनुलाई सिधै भारी जरिवाना लाग्ने कसुर बनाउने र उपभोक्ताले असली भ्याट बिल स्क्यान गर्दा पुरस्कार पाउने **डिजिटल बिल लटरी** कार्यक्रम चलाइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'IRD QR युक्त CBMS ई–बिल र उपभोक्ता बिल–लटरी प्रोत्साहनले होटेल–क्लिनिक क्षेत्रको लुकेको भ्याट चुहावट तुरुन्त रोक्दछ ।',
    },
    rubric: [
      ['Exposed deceptive Estimate Slips and dual-POS offline software dodging VAT collection.', 'स्टिमेट स्लिप र अफलाइन दोहोरो बिलिङबाट हुने भ्याट छली औँल्याइएको ।'],
      ['Proposed real-time QR-signed CBMS invoices, banning estimate slips, and citizen bill lotteries.', 'QR प्रमाणित CBMS बिल, स्टिमेट बिल निषेध र बिल लटरी सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4151',
    subject: 'Border & Customs Operations',
    marks: 5,
    sourceTitle: 'TIA Customs Passenger Baggage Rules 2077 & Migrant Dignity',
    sourcePath: GG_PDF,
    en: {
      title: 'Managing Airport/Land-Border Passenger Baggage & Duty-Free Allowance Disputes Professionally Under Baggage Rules',
      question:
        'Returning Gulf/Malaysia migrant workers saving years to buy a 2nd phone, 50g gold bangle, or TV routinely face tearful clashes with TIA Customs inspectors—even as commercial "gold-mule" smugglers exploit poor workers’ quotas. Balance migrant dignity with anti-smuggling.',
      introduction:
        'Airport customs enforcement must distinguish warmly between a weary worker bringing two family phones versus organized bullion smugglers paying migrant mules Rs. 10,000.',
      sections: [
        [
          '1. Friction Points at Airport & Land-Border Baggage Desks',
          'Sudden changes in **Baggage Notice Rules** (phones, laptops, gold jewelry grams, liquor) poorly communicated before boarding spark chaotic airport queues, while strict confiscations of gifts intended for mothers/spouses anger returning workers.',
        ],
        [
          '2. Clear Embarkation Disclosures, Instant QR Duty Payments & Anti-Syndicate Profiling',
          'Send clear multilingual SMS/App baggage-allowance summaries to migrant workers’ *Shram* permits prior to return flights; separate small personal gift allowances clearly from commercial bulk imports (allowing fast mobile QR flat-duty clearance on a 2nd used gift phone/watch without confiscation); and target customs intelligence onto repeat multi-trip *gold-carrier mules* and handler rings via automated travel-frequency profiling.',
        ],
      ],
      conclusion:
        'Pre-flight baggage SMS clarity and instant QR duty payment protect migrant workers’ dignity while targeting repeat commercial carrier rings.',
    },
    ne: {
      title: 'विमानस्थल र स्थल भन्सारमा यात्रु झिटिगुन्टा (Baggage Rules) विवादको व्यावसायिक व्यवस्थापन',
      question:
        'खाडी र मलेसियाबाट वर्षौँ पसिना बगाएर फर्किने श्रमिकले परिवारका लागि ल्याएको दोस्रो मोबाइल वा सानो सुनको गहना विमानस्थल भन्सारमा जफत हुँदा रुवाबासी चल्ने तर तस्करी गिरोहले श्रमिकलाई "भरिया" बनाउने समस्या छ । श्रमिक सम्मान र तस्करी नियन्त्रण सन्तुलन लेख्नुहोस् ।',
      introduction:
        'विमानस्थल भन्सारले वर्षौँपछि उपहार बोकेर आउने इमानदार श्रमिक र पटक–पटक सुन बोक्ने व्यावसायिक भरिया गिरोहबीच विवेकपूर्ण भिन्नता छुट्याउनुपर्दछ ।',
      sections: [
        [
          '१. झिटिगुन्टा नियममा आउने तनाव र सूचना अभाव',
          'आकस्मिक नियम परिवर्तनको जानकारी श्रमिकले विदेशमै नपाउँदा विमानस्थलमा जफत र विवाद हुने तथा गिरोहले गरिब कामदारलाई भाडामा सुन–रक्सी बोकाउने प्रवृत्ति छ ।',
        ],
        [
          '२. उडानपूर्व स्पष्ट सूचना, सरल QR भन्सार र आवृत्ति–आधारित निगरानी',
          'श्रम स्वीकृति र टिकेटिङमै स्पष्ट नेपाली भाषामा झिटिगुन्टा सीमा SMS पठाउने; व्यक्तिगत प्रयोग/उपहारको दोस्रो फोन जफत नगरी काउन्टरमै सस्तो र सरल मोबाइल QR भन्सार तिरेर लैजान मिल्ने बनाउने र एकै वर्षमा बारम्बार आउजाउ गर्ने शङ्कास्पद भरियामाथि स्वचालित यात्रा–आवृत्ति निगरानी केन्द्रीत गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'विदेशमै स्पष्ट नियम जानकारी, सरल QR शुल्क विकल्प र व्यावसायिक भरिया प्रोफाइलिङले श्रमिकको आँसु पुछ्दै तस्करी रोक्दछ ।',
    },
    rubric: [
      ['Balanced returning migrant dignity against commercial bullion-mule carrier syndicates.', 'इमानदार श्रमिक सम्मान र व्यावसायिक भरिया गिरोहबीच सन्तुलन राखिएको ।'],
      ['Proposed pre-flight SMS notices, instant QR flat-duty clearance, and travel-frequency profiling.', 'उडानपूर्व SMS, सरल QR शुल्क र आवृत्ति निगरानी सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4152',
    subject: 'Public Audit Response Ops',
    marks: 5,
    sourceTitle: 'Audit Act 2075 & OAG Exit-Conference Standards',
    sourcePath: PF_PDF,
    en: {
      title: 'Preparing Evidence-Backed Audit Exit-Conference Responses (*Pratigya/Pratikriya*) to OAG Preliminary Observations',
      question:
        'Roughly 40% of preliminary OAG *Beruju* drafts harden into final Parliamentary Annual Report citations simply because offices ignore the 35-day statutory Exit-Conference & *Pratikriya* (response) deadline or send defensive excuses lacking documentary exhibits. Outline an effective audit-response SOP.',
      introduction:
        'The 35-day preliminary audit response window is an Accounting Officer’s golden shield to clear misunderstandings before errors become permanent national *Beruju* statistics.',
      sections: [
        [
          '1. Why Preliminary Audit Queries Turn Into Permanent *Beruju*',
          'Busy CAOs and project chiefs brush off OAG field audit memos (*Prarambhik Pratibedan*), miss the 35-day legal response window under Audit Act 2075, or reply with vague paragraphs claiming "done as per order" without enclosing signed measurement books or VAT receipts.',
        ],
        [
          '2. Disciplined 35-Day Exit-Conference & Indexed Evidence Dossier SOP',
          'Treat the formal **Audit Exit Conference** seriously by convening Accounts, Store, Procurement, and Technical Engineers together before field teams depart; within 15 days, map every preliminary query onto an **Evidence Matrix** attaching indexed copies of missing approvals, bank deposit receipts, lab certificates, or instant *Asul Upar* recovery slips; and upload verified responses cleanly inside **NAMS** well ahead of Day 35.',
        ],
      ],
      conclusion:
        'Evidence-indexed 15-day response dossiers at Exit Conferences resolve half of audit queries cleanly before OAG’s Annual Report goes to print.',
    },
    ne: {
      title: 'महालेखाको प्रारम्भिक प्रतिवेदन र समापन बैठक (Exit Conference) मा प्रमाण–आधारित प्रतिक्रिया लेखन',
      question:
        'महालेखापरीक्षकको प्रारम्भिक प्रतिवेदनमा औँल्याइएका झन्डै ४०% कैफियतहरू कार्यालयले ३५ दिने म्याद गुजार्दा वा प्रमाण नजोडी टालटुले जवाफ लेख्दा पक्का बेरुजु बन्ने गर्दछन् । प्रभावकारी समापन बैठक र प्रतिक्रिया कार्यविधि लेख्नुहोस् ।',
      introduction:
        'प्रारम्भिक प्रतिवेदन प्राप्त भएपछिको ३५ दिने प्रतिक्रिया अवधि कागजात र तथ्यबाट अन्योल हटाउने लेखा उत्तरदायी अधिकृतको सबैभन्दा महत्त्वपूर्ण अवसर हो ।',
      sections: [
        [
          '१. प्रारम्भिक कैफियत पक्का बेरुजु बन्नुका कारण',
          'लेखापरीक्षण टोली जाँदा समापन बैठकमा गम्भीरता नदेखाउनु, ३५ दिने कानुनी म्याद बेवास्ता गर्नु तथा "आदेशानुसार गरिएको" जस्तो अमूर्त पत्र मात्र पठाई नापजाँच किताब, बिल वा दाखिला रसिद संलग्न नगर्नु मुख्य गल्ती हुन् ।',
        ],
        [
          '२. अनुक्रमणिकासहितको प्रमाण फाइल र १५–दिने आन्तरिक तयारी SOP',
          'टोली फर्किनुअघि नै प्राविधिक, खरिद, जिन्सी र लेखा प्रमुखसहित समापन बैठकमा स्पष्ट विवरण राख्ने; १५ दिनभित्रै प्रत्येक बुँदाको **प्रमाण तालिका (Evidence Matrix)** बनाई छुटेका स्वीकृति, ल्याब रिपोर्ट र असुलउपर भौचर संलग्न गरी ३५ दिनअगावै NAMS प्रणालीमा प्रमाणित प्रतिक्रिया पठाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सक्रिय समापन बैठक र अनुक्रमणिकासहितको ठोस प्रमाण प्रतिक्रियाले महालेखाको वार्षिक प्रतिवेदन छापिनुअघि नै ठुलो बेरुजु रोक्दछ ।',
    },
    rubric: [
      ['Identified missed 35-day Audit Act deadlines and vague excuse letters lacking exhibits.', '३५ दिने म्याद बेवास्ता र प्रमाणबिनाको अमूर्त जवाफ त्रुटि औँल्याइएको ।'],
      ['Detailed joint Exit Conferences, 15-day indexed Evidence Matrices, and NAMS pre-deadline filing.', 'संयुक्त समापन बैठक, प्रमाण तालिका र समयपूर्व NAMS प्रतिक्रिया सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4153',
    subject: 'Diplomatic & Aid Customs',
    marks: 5,
    sourceTitle: 'Customs Act 2064 Diplomatic & NGO Duty-Exemption Controls',
    sourcePath: PF_PDF,
    en: {
      title: 'Reconciling Diplomatic, UN & Humanitarian Customs Duty Exemptions Without Leakage Into Open Markets',
      question:
        'Duty-free luxury SUVs, liquor quotas, and disaster medical/relief shipments imported under diplomatic missions or INGO project exemptions occasionally leak into domestic commercial markets years later evading crores in tariffs. Outline tight exemption controls.',
      introduction:
        'Respecting Vienna Convention diplomatic privileges and disaster relief speed never excuses blind exemptions allowing tax-free cars and goods onto retail streets.',
      sections: [
        [
          '1. Loopholes Across Tax-Free Diplomatic & INGO Imports',
          'Lack of unified Customs–MoFA–Transport digital tracking lets duty-free diplomatic vehicles get sold quietly after mission departures without paying residual customs depreciation duty, while bloated NGO relief lists occasionally mask consumer gadgets.',
        ],
        [
          '2. Digital Quota Ledgers & Title-Lock Vehicle Clearances',
          'Maintain a unified automated **MoFA–Customs Exemption Quota Portal** enforcing reasonable annual diplomat liquor/fuel ceilings aligned with Vienna Convention reciprocity; place an electronic **Customs Title Lock** inside Department of Transport (DoTM) Bluebook registries blocking ownership transfer of diplomatic/INGO duty-free vehicles until MoF residual duty receipts clear; and mandate post-project asset handover reconciliation under SWC agreements.',
        ],
      ],
      conclusion:
        'Linking DoTM vehicle title locks directly to Customs residual-duty clearance shuts down diplomatic/INGO tax-exemption abuse cleanly.',
    },
    ne: {
      title: 'कूटनीतिक, संयुक्त राष्ट्रसङ्घ र मानवीय सहायता भन्सार छुटको स्रेस्ता मिलान र खुला बजार चुहावट नियन्त्रण',
      question:
        'कूटनीतिक नियोग, UN र INGO का लागि भन्सार छुटमा भित्रिएका महँगा सवारी साधन, मदिरा कोटा र राहत सामग्री पछि कर नतिरी खुला नेपाली बजारमा बिक्री हुने जोखिम रहन्छ । कूटनीतिक मर्यादा कायम राख्दै छुट चुहावट रोक्ने कार्यविधि लेख्नुहोस् ।',
      introduction:
        'भियना महासन्धिअनुसारको कूटनीतिक भन्सार सुविधाको सम्मानसँगै छुटमा भित्रिएका सामग्रीको अन्तिम स्वामित्व र पुनःबिक्रीमा कडा प्रविधिगत नियन्त्रण आवश्यक छ ।',
      sections: [
        [
          '१. भन्सार छुट दुरुपयोगका मुख्य छिद्रहरू',
          'परराष्ट्र, भन्सार र यातायात व्यवस्था कार्यालयबीच एकीकृत अभिलेख नहुँदा कूटनीतिक गाडी अवधि सकिएपछि कर नतिरी निजी नामसारी हुने वा मदिरा–सहायता सामग्री कोटाबाहिर जाने जोखिम रहन्छ ।',
        ],
        [
          '२. डिजिटल कोटा पोर्टल र यातायात ब्लुबुक "कस्टम लक"',
          'परराष्ट्र–भन्सार एकीकृत पोर्टलमा भियना पारस्परिकताअनुसार कोटा अनुगमन गर्ने; छुटमा भित्रिएका सबै सवारीको यातायात प्रणाली (DoTM) मा **भन्सार लक (Title Lock)** राखी अर्थ मन्त्रालयको बाँकी भन्सार रसिदबिना निजी नामसारी असम्भव बनाउने र INGO परियोजनापछि सम्पत्ति हस्तान्तरण मिलान अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'यातायात ब्लुबुकमा डिजिटल भन्सार लक र एकीकृत कोटा पोर्टलले कूटनीतिक मर्यादा नखलबली भन्सार छुट चुहावट रोक्दछ ।',
    },
    rubric: [
      ['Exposed post-mission luxury SUV tax-free resales and disconnected Customs-DoTM records.', 'कूटनीतिक/NGO गाडी कर नतिरी नामसारी हुने र अभिलेख विच्छेद औँल्याइएको ।'],
      ['Proposed MoFA-Customs quota portal and DoTM digital Bluebook Customs Title Locks.', 'एकीकृत कोटा पोर्टल र यातायात ब्लुबुक भन्सार लक सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4154',
    subject: 'Municipal Fleet & Asset Ops',
    marks: 5,
    sourceTitle: 'Municipal Equipment Operation & Public Audit Controls',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Controlling Fuel, Lubricants & Spare-Part Leaks Inside Municipal Earthmoving (*Dozer/Tipper*) Fleet Operations',
      question:
        'Municipalities buying heavy excavators, graders, and garbage tippers routinely report staggering diesel bills—burning 40 liters/hour even on parked days—and dubious engine overhauls every six months. Establish tamper-proof fleet controls.',
      introduction:
        'Without telemetry verification, municipal heavy excavators drain more taxpayer money through phantom fuel logs than private contractor leasing.',
      sections: [
        [
          '1. Classic Fuel-and-Repair Leakage Patterns',
          'Broken hour-meters allow operators to bill "10 hours of excavation" while renting palika machines privately or siphoning diesel drums into resale tankers, while friendly garage owners bill new-part replacements for recycled scrap spares.',
        ],
        [
          '2. GPS-Engine-Hour Telemetry, Digital Fuel Cards & Old-Part Surrender',
          'Retrofit every municipal JCB, grader, and waste truck with dual **GPS + Engine-Hour / Hydraulic-Load Telemetry** cross-checked automatically against ward work-orders before approving diesel coupons; switch from cash fuel chits to vehicle-specific **RFID Fuel Cards**; and mandate surrendering tagged defective old parts to the Storekeeper (*Jinsi*) prior to clearing garage repair invoices.',
        ],
      ],
      conclusion:
        'Engine-hour telemetry paired with RFID fuel cards and mandatory old-part store surrender cuts municipal fleet expenses by 30%–40%.',
    },
    ne: {
      title: 'पालिकाका डोजर, टिपर र फोहोर गाडीमा हुने इन्धन, लुब्रिकेन्ट तथा पार्टपुर्जा चुहावट नियन्त्रण',
      question:
        'आफ्नै डोजर, ग्रेडर र टिपर किनेका पालिकाहरूमा गाडी थन्किएको दिनमा समेत भारी डिजेल बिल आउने र ६–६ महिनामा महँगो मर्मत खर्च चढ्ने समस्या व्यापक छ । चुहावटरहित फ्लीट नियन्त्रण प्रणाली लेख्नुहोस् ।',
      introduction:
        'प्राविधिक मापन र इन्धन कार्डबिना चलाइने पालिकाका भारी मेसिनहरू जनताको सुविधाभन्दा इन्धन र मर्मत चुहावटको केन्द्र बन्न पुग्दछन् ।',
      sections: [
        [
          '१. भारी सवारी सञ्चालनका सामान्य अनियमितता',
          'घण्टा–मिटर बिगारेर काम नभएको दिनको समेत डिजेल काट्ने, सरकारी डोजर गुपचुप निजी काममा भाडामा लगाउने र ग्यारेजसँग मिलेर नफेरेका पार्टपुर्जाको नक्कली बिल बनाउने विकृति छ ।',
        ],
        [
          '२. GPS इन्जिन–घण्टा टेलिमेट्री, RFID कार्ड र पुरानो पार्टपुर्जा दाखिला',
          'सबै डोजर–टिपरमा **GPS र इन्जिन चल्ने घण्टा मापन गर्ने टेलिमेट्री** जोडी वडा कार्यआदेशसँग मिलान गरेर मात्र इन्धन स्वीकृत गर्ने; नगद कुपन हटाई गाडी नम्बर–आधारित डिजिटल इन्धन कार्ड चलाउने र मर्मत बिल पास गर्नुअघि पुरानो बिग्रेको पार्टपुर्जा जिन्सी स्टोरमा बुझाउने नियम अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'GPS–घण्टा टेलिमेट्री, डिजिटल इन्धन कार्ड र पुरानो पार्टपुर्जा जिन्सी दाखिलाले पालिकाको यान्त्रिक खर्च ३०%–४०% सम्म बचाउँछ ।',
    },
    rubric: [
      ['Exposed phantom parking-day fuel logs, illicit private JCB rentals, and fake part swaps.', 'थन्किएको दिनको डिजेल बिल र नक्कली मर्मत पार्टपुर्जा चुहावट औँल्याइएको ।'],
      ['Proposed GPS engine-hour sensors, vehicle RFID fuel cards, and mandatory old-part surrender.', 'GPS टेलिमेट्री, इन्धन कार्ड र पुरानो पार्टपुर्जा दाखिला सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4155',
    subject: 'Withholding Tax Compliance',
    marks: 5,
    sourceTitle: 'Income Tax Act 2058 (Sec. 87–90) E-TDS Rules Across Palikas & NGOs',
    sourcePath: PF_PDF,
    en: {
      title: 'Enforcing Tax Deduction at Source (TDS) Compliance Across NGOs, Schools & Municipal Sub-Contractors',
      question:
        'Thousands of community schools, NGOs, and rural municipalities deduct 1.5%–15% Tax Deduction at Source (TDS) from contractor, trainer, and landlord payments—yet fail to file electronic **E-TDS** returns or remit cash to IRD on time, causing massive double penalties. Streamline subnational TDS workflows.',
      introduction:
        'Withholding tax from a teacher’s workshop stipend or village landlord without posting their PAN on IRD’s E-TDS portal traps both payee and office in tax arrears.',
      sections: [
        [
          '1. Why Local Spending Units Struggle With E-TDS',
          'Remote school principals and NGO clerks frequently deduct 15% meeting/rent tax in cash, omit capturing payees’ PAN numbers, deposit pooled money late past the **25th of next Nepali month**, or forget electronic *E-TDS* verification leaving compliant consultants blocked from Tax Clearance Certificates.',
        ],
        [
          '2. Integrated *SuTRA* Auto-E-TDS Remittance & PAN Gatekeeping',
          'Embed automated **E-TDS Generation & Direct IRD Remittance** inside every *SuTRA* and *CGAS* payment run so contractor (1.5%), consultant (1.5%/15%), and rent (10%) withholdings transmit real-time with payee PAN directly onto IRD ledgers simultaneously on payment day; mandate a valid PAN before generating any check; and run quarterly DTCO/IRD workshops for community-school accountants.',
        ],
      ],
      conclusion:
        'Automating PAN-locked *SuTRA–IRD* E-TDS remittance eliminates both 25th-day late fines and orphaned taxpayer credits.',
    },
    ne: {
      title: 'विद्यालय, गैरसरकारी संस्था र पालिका उप–ठेकेदारमा स्रोतमा कर कट्टी (E-TDS) अनुपालन सुदृढीकरण',
      question:
        'हजारौँ सामुदायिक विद्यालय, गैरसरकारी संस्था र ग्रामीण पालिकाले ठेकेदार, घरभाडा र प्रशिक्षकबाट कर कट्टी (TDS) गरे पनि अर्को महिनाको २५ गतेभित्र IRD मा दाखिला र E-TDS भेरिफाइ नगर्दा भारी जरिवाना र करदाताको कर चुक्ता अड्किने गर्दछ । कार्यविधि सुधार लेख्नुहोस् ।',
      introduction:
        'कर कट्टी गर्नु मात्र पर्याप्त हुँदैन; सम्बन्धित व्यक्तिको PAN नम्बरमा अर्को महिनाको २५ भित्र विद्युतीय दाखिला र प्रमाणित नभए कर प्रशासन अपूर्ण हुन्छ ।',
      sections: [
        [
          '१. स्थानीय स्तरमा E-TDS असफल हुनुका कारण',
          'विद्यालय र एनजीओ लेखापालले भुक्तानी गर्दा PAN नलिनु, २५ गतेको समयसीमा बिर्सनु र बैंकमा एकमुष्ट जम्मा गरे पनि अनलाइन E-TDS विवरण प्रमाणित नगर्दा ठेकेदार र प्रशिक्षकको कर चुक्ता रोकिनु मुख्य समस्या हुन् ।',
        ],
        [
          '२. SuTRA/CGAS बाटै स्वचालित E-TDS र भुक्तानीअघि अनिवार्य PAN',
          'भुक्तानी आदेश बनाउँदा नै सम्बन्धित पक्षको PAN अनिवार्य प्रविष्ट हुने बनाउने र **SuTRA तथा CGAS प्रणालीमै स्वचालित E-TDS दाखिला र भेरिफाइ** जोडी भुक्तानी भएकै दिन कर सिधै राजस्व र करदाताको खातामा देखिने बनाउने तथा विद्यालय लेखापाललाई कोलेनिकाबाट नियमित तालिम दिइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'PAN–तालाबन्दीसहितको स्वचालित SuTRA–IRD E-TDS जडानले ढिलो दाखिला जरिवाना र करदाताको प्रमाणपत्र अवरोध एकसाथ अन्त्य गर्दछ ।',
    },
    rubric: [
      ['Cited 25th-of-month E-TDS failures blocking payees’ tax clearances and incurring interest fines.', '२५ गतेको म्याद, PAN छुट्ने र कर चुक्ता रोकिने समस्या पहिचान गरिएको ।'],
      ['Proposed PAN-mandatory payment gates with automated SuTRA/CGAS E-TDS IRD syncing.', 'भुक्तानीमा PAN अनिवार्यता र स्वचालित SuTRA–E-TDS सिङ्क सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4156',
    subject: 'Emergency Procurement & Relief Audit',
    marks: 5,
    sourceTitle: 'Public Procurement Act Sec. 66 (Special Circumstances) & Disaster Audit Standards',
    sourcePath: GG_PDF,
    en: {
      title: 'Auditing Disaster Cash Relief (*Prakop Rahat*) & Blanket/Ration Distributions Under Post-Disaster Fast-Track Rules',
      question:
        'During emergency earthquakes and floods under PPA Section 66 (Special Circumstances), officers must rescue victims fast without normal 30-day tenders—yet post-crisis OAG audits frequently slap *Beruju* over overpriced tarpaulins and duplicate family distributions. Ensure speed *and* audit defensibility.',
      introduction:
        'Humanitarian urgency justifies waiving 30-day bid clocks—it never excuses paying triple market price for blankets or failing to log who received relief.',
      sections: [
        [
          '1. Tension Between Life-Saving Speed & Post-Crisis Audit Scrutiny',
          'Officers hesitating over Section 66 documentation starve flood shelters, while opportunistic dealers inflate bottled-water and tarpaulin bills overnight or double-distribute kits across overlapping NGO and municipal lists.',
        ],
        [
          '2. Pre-Season Emergency Rate Contracts & Biometric-Linked Relief Logs',
          'Sign annual **Pre-Season Emergency Framework Rate Contracts** every Jestha (locking fixed ceiling prices for tarpaulins, blankets, dal-rice, and solar lights *ahead* of monsoon/winter crises); enforce Section 66 written *Disaster Justification Memos* citing actual market survey quotes within 48 hours; and capture digital **Citizen ID / Thumbprint + Phone OTP Logs** preventing duplicate kit diversion while ensuring single-agency ward coordination.',
        ],
      ],
      conclusion:
        'Pre-monsoon standby Framework Agreements paired with digital beneficiary ID logs guarantee rapid, scandal-free disaster relief.',
    },
    ne: {
      title: 'विपद्‌मा द्रुत राहत (प्रकोप कोष) खरिद तथा वितरणको दफा ६६ अनुसार लेखापरीक्षण सुरक्षा',
      question:
        'बाढी–भूकम्पजस्तो आपत्‌मा सार्वजनिक खरिद ऐन दफा ६६ (विशेष परिस्थिति) प्रयोग गरी छिटो त्रिपाल र खाद्यान्न किन्नुपर्ने तर पछि महालेखाले चर्को मूल्य र दोहोरो वितरणमा बेरुजु लेख्ने दुविधा कसरी हल गर्ने, कार्यविधि लेख्नुहोस् ।',
      introduction:
        'विपद्को तात्कालिक उद्धारमा ३० दिने बोलपत्र कुर्न सकिँदैन तर पूर्व–तयारी दर सम्झौता र डिजिटल लाभग्राही प्रमाणले गति र पारदर्शिता दुवै जोगाउँछ ।',
      sections: [
        [
          '१. आपत्कालीन गति र पछिल्लो लेखापरीक्षणबीचको तनाव',
          'विपद् परेका बेला मूल्य आकासिने, एनजीओ र पालिकाले एउटै परिवारलाई दोहोरो राहत बाँड्ने तर वास्तविक पीडित छुट्ने तथा दफा ६६ को औचित्य अभिलेख अधुरो रहँदा पछि कर्मचारी बेरुजुमा फस्ने डर रहन्छ ।',
        ],
        [
          '२. विपद्पूर्वको फ्रेमवर्क दर सम्झौता र डिजिटल लाभग्राही लग',
          'विपद् आउनुअघि नै जेठ महिनामा त्रिपाल, कम्बल र खाद्यान्नको **वार्षिक फ्रेमवर्क दर सम्झौता (Framework Contract)** गरी राख्ने; दफा ६६ प्रयोग गर्दा ४८ घण्टाभित्र बजार दर सर्भेसहितको औचित्य टिप्पणी अभिलेख राख्ने र दोहोरो वितरण रोक्न नागरिकता/मोबाइल OTP बाट एकद्वार डिजिटल राहत कार्ड प्रणाली चलाइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'बर्खाअगावै फ्रेमवर्क दर सम्झौता र डिजिटल राहत वितरण लगले विपद्‌मा छिटो सेवा र शून्य बेरुजु सुनिश्चित गर्दछ ।',
    },
    rubric: [
      ['Balanced rapid Sec. 66 disaster relief urgency against price gouging and duplicate kit audits.', 'दफा ६६ को आकस्मिक गति र मूल्यवृद्धि/दोहोरो वितरण जोखिम सन्तुलित गरिएको ।'],
      ['Proposed pre-season Framework Rate Contracts, 48h justification memos, and ID/OTP relief logs.', 'विपद्पूर्व फ्रेमवर्क सम्झौता, ४८ घण्टे टिप्पणी र डिजिटल लाभग्राही लग सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4157',
    subject: 'Anti-Collusion Procurement Audit',
    marks: 5,
    sourceTitle: 'Public Procurement Act 2063 (Sec. 23, 30) & Joint Venture Integrity',
    sourcePath: PF_PDF,
    en: {
      title: 'Preventing Bid-Rigging via Collusive Joint-Venture (JV) Agreements & Phantom Sub-Contractors Under PPA Sec. 30',
      question:
        'Major Nepalese bridge and building tenders are routinely cornered by "rented Joint Ventures (JVs)" where experienced Class-A firms lend paper credentials for a 3% commission to unqualified brokers who then dump actual execution onto unauthorized sub-contractors. Spot and stop JV fronting.',
      introduction:
        'Paper Joint-Venture fronting lets unqualified political contractors capture multi-crore public works using rented corporate resumes—driving chronic bridge collapses.',
      sections: [
        [
          '1. Anatomy of Paper JV Fronting & Illegal Subcontracting',
          'Although PPA Sec. 30 permits genuine JVs pooling complementary skills, brokers pay dormant Class-A partners a flat fee solely to pass technical turnover eligibility—never putting a single senior engineer of the lead partner on site.',
        ],
        [
          '2. Active Resource-Locking, Key-Staff Biometrics & Subcontractor Transparency',
          'Enforce PPA/PPR rules requiring every JV lead partner (>40%–51% share) to deploy salaried, verifiable **Senior Key Personnel & Owned Machinery Logs** verified via biometric site attendance; require upfront naming of any permitted specialist subcontractors (<25% limit) inside the original bid; and hold *every* JV partner jointly and strictly liable under Sec. 63 Blacklisting if site execution gets secretly sold.',
        ],
      ],
      conclusion:
        'Enforcing active lead-partner site biometrics and blacklisting "rent-a-resume" Class-A accomplices stops bogus JV subcontracting.',
    },
    ne: {
      title: 'संयुक्त उपक्रम (JV) र नक्कली उप–ठेकेदारमार्फत हुने बोलपत्र मिलेमतो (दफा ३०) रोकथाम',
      question:
        'ठुला पुल र भवन ठेक्कामा "क" वर्गको ठेकेदारले ३%–५% कमिसन खाएर आफ्नो अनुभव प्रमाणपत्र भाडामा दिई नक्कली संयुक्त उपक्रम (JV) बनाउने र काम अयोग्य बिचौलियालाई सुम्पिने विकृतिले संरचना अलपत्र र कमजोर बनेका छन् । कडा नियन्त्रण उपाय लेख्नुहोस् ।',
      introduction:
        'प्राविधिक अनुभव भाडामा बेच्ने कागजी JV प्रथा सार्वजनिक निर्माणको गुणस्तर र समयबद्धता समाप्त पार्ने प्रमुख रोग हो ।',
      sections: [
        [
          '१. कागजी JV र लुकेको उप–ठेक्का विकृति',
          'दफा ३० को मर्मविपरीत मुख्य साझेदार एक दिन पनि साइटमा नखटी कमिसन लिएर बाहिरिने र कमसल स्थानीय पेटी ठेकेदारले काम गर्दा पुल भाँचिने र आयोजना रुग्ण हुने गरेका छन् ।',
        ],
        [
          '२. साझेदारको सक्रिय उपस्थिति, बायोमेट्रिक र संयुक्त कालोसूची कडाइ',
          'JV को मुख्य साझेदारको तलब खाने वरिष्ठ इन्जिनियर र स्वामित्वको उपकरण साइटमा अनिवार्य र बायोमेट्रिक हाजिरीबाट प्रमाणित हुने व्यवस्था गर्ने; बोलपत्रमै सीमित (<२५%) विशेषज्ञ उप–ठेकेदारको नाम खुलाउनुपर्ने र कागजी प्रमाणपत्र भाडामा दिने "क" वर्गका साझेदारलाई समेत दफा ६३ बमोजिम कालोसूचीमा राख्ने कडाइ गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'साइटमा मुख्य साझेदार इन्जिनियरको बायोमेट्रिक उपस्थिति र कागजी साझेदारमाथिको कालोसूची कारबाहीले भाडाको JV प्रथा अन्त्य गर्दछ ।',
    },
    rubric: [
      ['Exposed 3% commission "rent-a-resume" JVs dumping construction onto unauthorized subcontractors.', 'अनुभव भाडामा दिने कागजी JV र अवैध उप–ठेक्का विकृति औँल्याइएको ।'],
      ['Proposed lead-partner key-staff site biometrics, pre-bid sub naming, and joint Sec. 63 blacklisting.', 'मुख्य साझेदारको साइट बायोमेट्रिक र संयुक्त कालोसूची कारबाही सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4158',
    subject: 'Engineering Audit & Handover',
    marks: 10,
    sourceTitle: 'Public Procurement Rules (Sec. 117–125) & Defect Liability Period Controls',
    sourcePath: PF_PDF,
    en: {
      title: 'Evaluating Public Works Final Completion Certificates (*Karya Sampanna Pratibedan*) & Defect Liability Period Retentions',
      question:
        'Newly blacktopped municipal and provincial roads frequently wash away in the very first monsoon—days after project offices sign Final Completion Certificates and release 5% Retention Money prematurely. Design strict engineering inspection and Defect Liability Period (DLP) protocols.',
      introduction:
        'Signing clean completion certificates over thin asphalt that crumbles before October represents both engineering negligence and severe Treasury waste.',
      sections: [
        [
          '1. Why Defective Roads Pass Inspection Unchallenged',
          'Rushed **Ashadh 25** rain-day paving escapes core-drilling compaction and bitumen-grade lab testing; compliance sheets depend solely on visual drives by contractor-hosted engineers; and 5% Retention Money (*Dharauti*) gets refunded via friendly bank letters before the mandatory **12-to-36 Month Defect Liability Period (DLP)** passes safely through two full monsoons.',
        ],
        [
          '2. Independent Core-Lab Verification & Monsoon-Tested Retention Releases',
          'Ban releasing final IPC bills without geo-tagged **Independent Lab Core-Drilling, CBR & Concrete Cube Crushing Tests** verified by third-party quality auditors; issue strictly a *Provisional* Taking-Over Certificate upon works end, holding full **5% Retention + Performance Security** cleanly through a mandatory **24-to-36 Month Defect Liability Period (DLP)** spanning two monsoons; and automatically deduct repair costs from retentions/blacklists whenever potholes or cracks go unrepaired within 15 days of written defect notice.',
        ],
      ],
      conclusion:
        'Mandating third-party core-lab tests and holding retentions through two monsoons stops flimsy Ashadh asphalt from vanishing overnight.',
    },
    ne: {
      title: 'सार्वजनिक निर्माणको कार्यसम्पन्न प्रतिवेदन र मर्मत–सम्भार दायित्व अवधि (DLP) धरौटी सुरक्षा',
      question:
        'कार्यसम्पन्न प्रतिवेदन (Completion Certificate) स्वीकृत भई धरौटी फिर्ता लगत्तै पहिलो बर्खामै कालोपत्रे सडक उप्किने र भत्किने समस्या देशभर छ । कडा प्राविधिक ल्याब परीक्षण र मर्मत दायित्व अवधि (DLP) धरौटी नियन्त्रण कार्यविधि लेख्नुहोस् ।',
      introduction:
        'असारको झरीमा हतारमा हालिने पातलो अलकत्रामाथि आँखा चिम्लेर हस्ताक्षर गर्ने र धरौटी फिर्ता दिने प्रवृत्तिको अन्त्यबिना दिगो सडक बन्दैन ।',
      sections: [
        [
          '१. गुणस्तरहीन निर्माण पास हुनुका मुख्य छिद्र',
          'असार २५ तिरको हतारमा कोर–ड्रिलिङ र बिटुमिन ल्याब टेस्ट नगरी ठेकेदारकै भरमा आँखाले हेरेर बिल पास गरिनु तथा कम्तीमा दुई बर्खा नकाटी ५% रिटेन्सन धरौटी र पर्फर्मेन्स बन्ड फिर्ता दिनु गम्भीर त्रुटि हुन् ।',
        ],
        [
          '२. तेस्रो–पक्ष कोर–ल्याब परीक्षण र दुई–वर्षे DLP धरौटी तालाबन्दी',
          'स्वतन्त्र प्रयोगशालाबाट जिओ–ट्याग **कोर–ड्रिलिङ र कंक्रीट क्युब परीक्षण** पास नभई अन्तिम बिल रोक्ने; सुरुमा अस्थायी हस्तान्तरण मात्र दिई कम्तीमा **२४–३६ महिना (दुई बर्खा)** को कडा DLP अवधिमा ५% रिटेन्सन धरौटी रोक्का राख्ने र १५ दिनभित्र त्रुटि नटाले सोही धरौटीबाट मर्मत गरी कालोसूची कारबाही थालिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'तेस्रो–पक्ष कोर–ल्याब परीक्षण र दुई बर्खा नाघ्ने ३६–महिने DLP धरौटी सुरक्षाले सार्वजनिक निर्माणमा गुणस्तर र उत्तरदायित्व स्थापित गर्दछ ।',
    },
    rubric: [
      ['Critiqued rain-day Ashadh paving bypassing core-drills and premature 5% retention refunds.', 'असार झरी कालोपत्रे, ल्याब टेस्ट अभाव र हतारको धरौटी फिर्ता औँल्याइएको ।'],
      ['Mandated third-party core/cube lab tests plus 24-36 month two-monsoon DLP holds.', 'तेस्रो–पक्ष कोर–ल्याब परीक्षण र दुई बर्खे २४–३६ महिने DLP सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4159',
    subject: 'Subnational Financial Reporting',
    marks: 5,
    sourceTitle: 'NPSAS Implementation & Financial Procedures Act 2076',
    sourcePath: PF_PDF,
    en: {
      title: 'Implementing Accrual-Ready Modified Cash Financial Disclosures & Contingent-Liability Schedules in Municipalities',
      question:
        'Pure cash-basis municipal books make a Mayor look "surplus rich" by simply postponing contractor invoices, court compensation decrees, and *Karar* terminal gratuities past Ashadh 32. Explain how NPSAS-aligned modified cash disclosures expose hidden liabilities.',
      introduction:
        'Cash receipts minus cash paid hides tomorrow’s unpaid contractor bills; transparent governance demands disclosing unpaid payables and pending court claims alongside bank cash.',
      sections: [
        [
          '1. Optical Distortion of Pure Cash Accounting in Local Governments',
          'Because most palikas report purely cash-outflows, officials routinely freeze approved contractor IPCs inside drawer files on Ashadh 28—reporting shiny zero-deficit *SuTRA* books while saddling incoming budgets with hidden multi-crore **Unpaid Liability (*Bhuktani Dina Baki*)**.',
        ],
        [
          '2. Enforcing NPSAS Schedule Notes for Payables, Commitments & Guarantees',
          'Operationalize full **Nepal Public Sector Accounting Standards (NPSAS)** disclosure schedules inside *SuTRA*: compel every spending unit to attach audited **Schedules of Unpaid Invoices (*Daitwo*), Multi-Year *Srot Sunishchitata* Commitments, Pending Court Tort Claims, and Loan Guarantees** to annual financial statements before OAG sign-off.',
        ],
      ],
      conclusion:
        'Mandatory NPSAS payables and commitment schedules inside *SuTRA* expose hidden unpaid arrears and restore honest subnational budgets.',
    },
    ne: {
      title: 'स्थानीय तहमा NPSAS अनुरूप परिमार्जित नगद वित्तीय विवरण र लुकेको भुक्तानी दायित्व (Contingent Liabilities) प्रकाशन',
      question:
        'शुद्ध नगद लेखा प्रणालीमा असारमा ठेकेदारको बिल दराजमा थन्क्याएर भुक्तानी नगर्दा पालिकाको बजेट "बचतमा" देखिने तर आगामी वर्षमा करोडौँको भुक्तानी दायित्व थुप्रिने गर्दछ । NPSAS र दायित्व अनुसूचीले पारदर्शिता कसरी ल्याउँछ ?',
      introduction:
        'केवल नगद खाताको मौज्दातले स्थानीय सरकारको वास्तविक वित्तीय स्वास्थ्य देखाउँदैन; तिर्न बाँकी बिल र अदालती दायित्वसमेत स्पष्ट देखिनुपर्दछ ।',
      sections: [
        [
          '१. शुद्ध नगद लेखाले लुकाउने वित्तीय यथार्थ',
          'असार मसान्तमा स्वीकृत रनिङ बिल चेक नकाटी रोकिदिँदा SuTRA मा बचत देखिए पनि वास्तवमा "भुक्तानी दिन बाँकी दायित्व" र बहुवर्षीय प्रतिबद्धताको पहाड थुप्रिने गर्दछ ।',
        ],
        [
          '२. SuTRA मा अनिवार्य NPSAS अनुसूची र दायित्व अभिलेख',
          'नेपाल सार्वजनिक क्षेत्र लेखा मान (NPSAS) अनुरूप SuTRA को वार्षिक वित्तीय विवरणमा **भुक्तानी दिन बाँकी बिल (Payables), बहुवर्षीय स्रोत सहमति प्रतिबद्धता, अदालती क्षतिपूर्ति दाबी र जमानी दायित्व** का अनुसूची अनिवार्य संलग्न गरेपछि मात्र महालेखाबाट प्रमाणित गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'NPSAS का भुक्तानी–बाँकी र प्रतिबद्धता अनुसूचीले लुकेको वित्तीय बोझ उजागर गरी यथार्थपरक पालिका बजेट निर्माणमा मद्दत गर्दछ ।',
    },
    rubric: [
      ['Exposed how Ashadh invoice shelving makes cash-basis SuTRA books appear falsely surplus.', 'असारमा बिल थन्क्याएर नगद लेखामा झुटो बचत देखिने त्रुटि पहिचान गरिएको ।'],
      ['Mandated NPSAS disclosure schedules for payables, multi-year commitments, and guarantees.', 'भुक्तानी बाँकी, बहुवर्षीय प्रतिबद्धता र जमानी अनुसूची सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4160',
    subject: 'Education Grant Controls',
    marks: 5,
    sourceTitle: 'Scholarship Directives & Public Subsidy Audit Standards',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Managing Government Scholarship & Fellowship Escrow Disbursements Without Academic Drop-Out Waste',
      question:
        'Federal and municipal Dalit, girls’, disabled, and merit higher-education scholarships routinely suffer ghost-student claims by private colleges or mid-semester dropouts keeping cash stipends while failing to attend. Design tight escrow disbursement controls.',
      introduction:
        'Public scholarship money must travel reliably straight to deserving underprivileged learners’ bank accounts tied to genuine classroom continuity.',
      sections: [
        [
          '1. Ghost Claims & Middle-Tier Diversion in Scholarships',
          'Lump-sum municipal/ministry grants transferred to school accounts sometimes pad enrollment counts at academic start (*Shrawan*) or sit undistributed past year-end while genuine Dalit/disabled pupils pay cash out-of-pocket.',
        ],
        [
          '2. Direct-to-Student *IEMIS/NID* DBT & Semester Attendance Gates',
          'Link every student scholarship strictly to unique verified **IEMIS + National ID / Birth Registration numbers** eliminating cross-school duplicate student names; disburse cash transparently via **Direct Benefit Transfer (DBT)** straight to joint parent/student bank accounts rather than middlemen; and gate second-tranche stipends cleanly upon verified >75% semester attendance.',
        ],
      ],
      conclusion:
        'Unique IEMIS-linked Direct Benefit Transfers paired with >75% attendance gates wipe out phantom scholarship claims cleanly.',
    },
    ne: {
      title: 'सरकारी छात्रवृत्ति र फेलोसिप रकमको एस्क्रो वितरण तथा फर्जी विद्यार्थी भुक्तानी नियन्त्रण',
      question:
        'दलित, छात्रा, अपाङ्गता र उच्च शिक्षा छात्रवृत्तिमा कतिपय विद्यालय/कलेजले फर्जी भर्ना सङ्ख्या देखाई रकम लिने वा वास्तविक विद्यार्थीको हातमा नपुग्ने समस्या छ । दुरुपयोगरहित छात्रवृत्ति वितरण कार्यविधि लेख्नुहोस् ।',
      introduction:
        'राज्यले विपन्न र लक्षित विद्यार्थीका लागि छुट्याएको छात्रवृत्ति एक रुपैयाँ पनि बिचमा नअड्की वास्तविक छात्र–छात्राको खातामा पुग्नुपर्दछ ।',
      sections: [
        [
          '१. छात्रवृत्ति वितरणमा देखिने फर्जी नाम र ढिलाइ',
          'सत्रको सुरुमा दोहोरो–तेहोरो नाम चढाएर एकमुष्ट रकम विद्यालय खातामा तान्ने तर वर्ष सकिँदासम्म वास्तविक विद्यार्थीलाई नबाँड्ने वा कक्षा छोडेकाले पनि भत्ता लिइरहने त्रुटि देखिन्छ ।',
        ],
        [
          '२. IEMIS–जन्मदर्ता आबद्ध सिधा बैङ्क खाता (DBT) र हाजिरी सर्त',
          'प्रत्येक विद्यार्थीलाई दोहोरिन नसक्ने **IEMIS र जन्मदर्ता/NID कोड** मा बाँधी विद्यालय खाताको साटो सिधै विद्यार्थी/अभिभावकको बैङ्क खातामा (DBT) किस्ता पठाउने र दोस्रो किस्ता न्यूनतम ७५% हाजिरी प्रमाणित भएपछि मात्र निकासा गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'अद्वितीय IEMIS कोडसहित सिधा खाता भुक्तानी (DBT) र ७५% हाजिरी सर्तले फर्जी छात्रवृत्ति दाबी अन्त्य गर्दछ ।',
    },
    rubric: [
      ['Exposed ghost enrollment inflation and school-level sitting on lump-sum scholarship transfers.', 'फर्जी विद्यार्थी सङ्ख्या र विद्यालय खातामै रकम थन्किने कमजोरी औँल्याइएको ।'],
      ['Proposed unique IEMIS/NID codes, direct student-parent DBT, and >75% attendance tranches.', 'IEMIS/NID सिधा खाता भुक्तानी र ७५% हाजिरी किस्ता सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4161',
    subject: 'Procurement Compliance Controls',
    marks: 5,
    sourceTitle: 'Public Procurement Act Sec. 8(2) & Rule 85 (Splitting Prohibition)',
    sourcePath: PF_PDF,
    en: {
      title: 'Enforcing Anti-Splitting Procurement Controls on Annual Stationery, IT Consumables & Training Food Bills',
      question:
        'Administrative sections routinely split Rs. 35 lakh of yearly stationery, printer toners, office furniture, and workshop snacks into eight Rs. 4.8-lakh "direct purchases" to favorite shops—evading Sealed Quotations/NCB cleanly under PPA Sec. 8(2). Enforce automated anti-splitting.',
      introduction:
        'Slice-and-dice "Rs. 4.9-lakh bills" represent Nepal’s most widespread petty procurement evasion—enriching friendly office suppliers at inflated retail markups.',
      sections: [
        [
          '1. Anatomy of Threshold Splitting (*Tukryaune*) Under Direct Purchase',
          'Rather than aggregating yearly consumables in the Annual Procurement Plan (APP), store clerks split A4 paper, toners, and catering across identical vendors every six weeks just below Rs. 5 lakh / Rs. 10 lakh direct-purchase thresholds.',
        ],
        [
          '2. Automated SuTRA/CGAS Vendor-Code Velocity Alerts & Consolidated Framework Orders',
          'Consolidate routine stationery, IT toners, and catering strictly inside annual **Framework Rate Contracts** or single annual Sealed-Quotation/e-GP tenders; configure **CGAS / SuTRA Accounting Locks** blocking cumulative payments to the same vendor PAN/category exceeding annual direct-purchase ceilings automatically; and trigger mandatory OAG/Vigilance flags whenever repeated just-below-threshold vouchers appear.',
        ],
      ],
      conclusion:
        'Annual Framework Rate Contracts backed by automated vendor-PAN cumulative locks stop split-bill direct-purchase evasion dead.',
    },
    ne: {
      title: 'मसलन्द, आइटी सामग्री र तालिम खाजा खरिदमा खरिद टुक्र्याउने (Splitting) प्रवृत्ति नियन्त्रण',
      question:
        'कार्यालयहरूले वार्षिक ३५–४० लाखको कागज, टोनर र खाजा खर्चलाई बोलपत्र छल्न रु. ४.८ लाखका ७–८ वटा टुक्रा पारी मनपरेको पसलबाट सोझै किन्ने (खरिद ऐन दफा ८(२) विपरीत) विकृति व्यापक छ । प्रविधिगत र खरिद सुधार लेख्नुहोस् ।',
      introduction:
        'सीमाभन्दा ठीक मुनि बिल टुक्र्याएर खरिद गर्नु नै सरकारी कार्यालयहरूमा दैनिक रूपमा हुने सबैभन्दा प्रचलित खरिद कानुन छली हो ।',
      sections: [
        [
          '१. सोझै खरिद सीमामुनि बिल टुक्र्याउने तरिका',
          'वार्षिक खरिद योजना (APP) मा एकमुष्ट नराखी एउटै पसल वा नातेदारको फर्मलाई हरेक महिना ५/१० लाखमुनिको बिल काटी खुद्रा महँगो दरमा सामान लिने गरिन्छ ।',
        ],
        [
          '२. वार्षिक फ्रेमवर्क दर सम्झौता र CGAS/SuTRA PAN सीमा तालाबन्दी',
          'मसलन्द, टोनर र तालिम खाजाका लागि वर्षको सुरुमै एकमुष्ट **फ्रेमवर्क दर सम्झौता वा सिलबन्दी दरभाउपत्र** अनिवार्य गर्ने; तथा CGAS/SuTRA प्रणालीमै एउटै श्रेणी र एउटै फर्म (PAN) मा वार्षिक सोझै खरिद सीमा नाघे स्वतः भुक्तानी रोकिने **क्युमुलेटिभ PAN लक** जडान गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'वार्षिक फ्रेमवर्क सम्झौता र सफ्टवेयरमै एउटै PAN को वार्षिक सीमा तालाबन्दीले खरिद टुक्र्याउने विकृति सधैँका लागि रोक्दछ ।',
    },
    rubric: [
      ['Diagnosed intentional below-Rs.-5L/10L splitting dodging PPA Sec. 8(2) tenders.', 'दफा ८(२) छल्न सीमामुनि बिल टुक्र्याउने तरिका स्पष्ट पहिचान गरिएको ।'],
      ['Proposed annual Framework Rate Contracts and cumulative vendor-PAN CGAS/SuTRA locks.', 'फ्रेमवर्क दर सम्झौता र सफ्टवेयरमै क्युमुलेटिभ PAN लक सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4162',
    subject: 'Community Grant Auditing',
    marks: 5,
    sourceTitle: 'Local Grant Transfers to SMCs & Health Facility Management Committees',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Auditing Capital-Grant Transfers to Community Schools & Health Facility Management Committees (HFOMCs)',
      question:
        'Municipalities transfer millions in classroom construction, lab, and birthing-center grants to School Management Committees (SMCs) and Health Facility Operation Committees (HFOMCs)—often treated as "final expenditure" upon cheque handover while unspent funds sit unaccounted inside committee accounts. Fix grant-to-expenditure controls.',
      introduction:
        'Transferring money out of a municipal bank account into a school committee’s bank account is merely advancing cash—not completed audited development.',
      sections: [
        [
          '1. Confusion Between Grant Release (*Nikasa*) and Actual Audited Spending',
          'Once a palika cuts a grant cheque to a school principal/SMC chair, local accounts record "100% expenditure" immediately—ignoring whether the classroom slab was actually poured, TDS remitted, or balance refunded.',
        ],
        [
          '2. Treated-as-Advance Accounting, Joint Technical Bills & Public Audits',
          'Record municipal capital transfers to SMCs and HFOMCs initially as **Trackable Conditional Advances (*Peski/Nikasa Verification*)** rather than final closed expense until certified Measurement Books, school social-audit minutes, and TDS proofs clear; mandate simple unified accounting templates for Headmasters/HFOMC treasurers; and post grant utilization boards publicly at school/clinic gates.',
        ],
      ],
      conclusion:
        'Treating committee capital releases as trackable conditional advances until technical bills clear shuts down off-ledger grant leakage.',
    },
    ne: {
      title: 'सामुदायिक विद्यालय र स्वास्थ्य चौकी व्यवस्थापन समिति (SMC/HFOMC) मा जाने पुँजीगत अनुदान लेखापरीक्षण',
      question:
        'पालिकाले विद्यालय भवन र बर्थिङ सेन्टरका लागि SMC/HFOMC खातामा पठाएको अनुदान चेक काट्नेबित्तिकै "खर्च भयो" भनी देखाउने तर समितिमा काम अधुरै रहने र बिल–भौचर अडिट नहुने समस्या छ । यथार्थपरक अनुदान–लेखा नियन्त्रण लेख्नुहोस् ।',
      introduction:
        'पालिकाको खाताबाट विद्यालय वा स्वास्थ्य समितिको खातामा पैसा पठाउनु केवल निकासा हस्तान्तरण मात्र हो, वास्तविक निर्माण सम्पन्न खर्च होइन ।',
      sections: [
        [
          '१. अनुदान निकासा र वास्तविक खर्चबीचको लेखा भ्रम',
          'निकासाकै भरमा १००% प्रगति देखाउँदा कक्षाकोठा बन्यो कि बनेन, कर कट्टी भयो कि भएन र बचत फिर्ता आयो कि आएन भन्ने पाटो लेखाबाटै ओझेल पर्दछ ।',
        ],
        [
          '२. ट्र्याक गर्न मिल्ने निकासा पेस्की, प्राविधिक नापजाँच र सामाजिक परीक्षण',
          'SMC/HFOMC लाई जाने पुँजीगत अनुदान प्राविधिक नापजाँच किताब, TDS प्रमाण र विद्यालय सामाजिक परीक्षण प्रतिवेदन पेश नभएसम्म निगरानीयोग्य **सशर्त निकासा/पेस्की** का रूपमा राख्ने, प्रधानाध्यापकका लागि सरल एकरूप खाता लागू गर्ने र विद्यालय गेटमै खर्च बोर्ड टाँस्नु अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'नापजाँच र कर प्रमाणपछि मात्र अन्तिम खर्च मान्ने प्रणालीले सामुदायिक विद्यालय–स्वास्थ्य समितिको अनुदानलाई पारदर्शी र गुणस्तरीय बनाउँछ ।',
    },
    rubric: [
      ['Exposed premature 100% expenditure booking upon bank transfer to SMC/HFOMC accounts.', 'चेक हस्तान्तरणमै १००% खर्च मानिने लेखा त्रुटि औँल्याइएको ।'],
      ['Recommended trackable conditional advance ledgers, MB/TDS clearance, and gate display boards.', 'सशर्त निकासा ट्र्याकिङ, नापजाँच–TDS मिलान र गेट खर्च बोर्ड सुझाइएको ।'],
    ],
  }),
];
