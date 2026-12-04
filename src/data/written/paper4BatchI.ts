import { p4Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const FIN_PDF = '/materials/public-procurement-fiscal-act.pdf';
const GG_PDF = '/materials/good-governance-act-2064.pdf';
const CORR_PDF = '/materials/corruption-prevention-act-2059.pdf';
const LGOA_PDF = '/materials/local-government-operation-act-2074.pdf';
const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';
const FED_PDF = '/materials/nepal-parichaya-federal-structure.pdf';
const SO_PDF = '/materials/psc-section-officer-syllabus.pdf';

export const PAPER_4_BATCH_I_QUESTIONS: WrittenQuestion[] = [
  p4Q({
    id: 'PSC-WR-4216',
    subject: 'Treasury & Cashflow Management',
    marks: 10,
    sourceTitle: 'Financial Procedures & Fiscal Accountability Act 2076 — Cash Planning',
    sourcePath: FIN_PDF,
    en: {
      title: 'Cashflow Forecasting & Weekly Treasury Commitment Ceilings to End Contractor Arrears',
      question:
        'Spending agencies frequently sign multi-crore contracts without verifying actual monthly cash availability in the Consolidated Fund, leaving verified contractor bills unpaid for months. Design a weekly cash-forecasting and commitment-control system.',
      introduction:
        'Unauthorized payment arrears erode private-sector liquidity, inflate future bid markups, and force emergency treasury borrowing.',
      sections: [
        [
          '1. Causes of Payment Arrears',
          '**Budget Authority vs Real Cash**: Line ministries confuse parliamentary *appropriation limits* in LMBIS with actual real-time tax collections inside TSA, issuing IPC work orders during revenue shortfalls.',
        ],
        [
          '2. Commitment-Control & Cash-Forecasting SOP',
          'Mandate rolling **13-Week Weekly Cashflow Forecasts** jointly updated by FCGO, NRB, and Inland Revenue/Customs departments to set realistic quarterly cash-release ceilings.',
          'Require **Electronic Commitment Recording inside CGAS/SuTRA** before signing any contract or purchase order—blocking commitments whenever unencumbered cash quotas fall short.',
          'Enforce automated **First-In-First-Out (FIFO) Bill Queues** inside DTCOs so verified contractor invoices clear within 15 working days without bribery.',
        ],
      ],
      conclusion:
        'Binding CGAS commitment controls paired with rolling 13-week cash forecasts and FIFO bill queues eliminate arbitrary payment arrears.',
    },
    ne: {
      title: 'नगद प्रवाह पूर्वानुमान र साप्ताहिक प्रतिबद्धता सीमा: निर्माण व्यवसायीको बक्यौता अन्त्य गर्ने प्रणाली',
      question:
        'सञ्चित कोषको वास्तविक नगद अवस्था नहेरी बहुकरोड ठेक्का लगाउँदा काम सकिएर प्रमाणित भएका बिलसमेत महिनौँ भुक्तानी नहुने समस्या छ । साप्ताहिक नगद पूर्वानुमान र प्रतिबद्धता नियन्त्रण प्रणालीको ढाँचा बनाउनुहोस् ।',
      introduction:
        'भुक्तानी बक्यौता थुप्रिँदा निजी क्षेत्रको तरलता सुक्ने, ठेकेदारले आगामी बोलपत्रमा महँगो दर हाल्ने र वित्तीय अनुशासन भत्कने खतरा हुन्छ ।',
      sections: [
        [
          '१. भुक्तानी बक्यौता थुप्रिनुका कारण',
          '**बजेट सिलिङ र वास्तविक नगदको फरक**: खर्च निकायहरूले LMBIS को वार्षिक विनियोजनलाई नै हातमा नगद ठानेर राजस्व संकलन कम भएको बेला पनि दायित्व सिर्जना गर्छन् ।',
        ],
        [
          '२. प्रतिबद्धता नियन्त्रण र नगद कार्यविधि',
          'महालेखा नियन्त्रक (FCGO), राष्ट्र बैंक र राजस्व विभागको समन्वयमा **१३ हप्ते घुम्ती नगद प्रवाह पूर्वानुमान** तयार गरी त्रैमासिक निकासा सीमा तोक्नुपर्छ ।',
          'कुनै पनि ठेक्का वा खरिद आदेशअघि **CGAS/SuTRA मा विद्युतीय प्रतिबद्धता (Commitment) अभिलेख** अनिवार्य गरी कोष अपुग भए प्रणालीबाटै रोक्नुपर्छ ।',
          'कोष तथा लेखा नियन्त्रक कार्यालय (DTCO) मा प्रमाणित बिल **‘पहिलो आउने पहिलो भुक्तानी’ (FIFO)** कतारबाट १५ कार्यदिनभित्र तिर्ने नियम लागू गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'सिगास–सूत्र प्रतिबद्धता नियन्त्रण र साप्ताहिक नगद पूर्वानुमानले अवाञ्छित भुक्तानी बक्यौता र बिल पासको मोलमोलाइ अन्त्य गर्छ ।',
    },
    rubric: [
      ['Distinguishes LMBIS appropriation ceilings from live TSA tax cashflows', 'बजेट विनियोजन र वास्तविक सञ्चित कोष नगदबीचको अन्तर देखाएको'],
      ['Proposes 13-week rolling forecasts, CGAS pre-commitment blocks & FIFO queues', '१३ हप्ते पूर्वानुमान, CGAS प्रतिबद्धता र FIFO बिल कतार सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4217',
    subject: 'Equity-Focused Budgeting',
    marks: 5,
    sourceTitle: 'Gender-Responsive & Child-Friendly Municipal Budgeting',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Making Gender-Responsive & Child-Friendly Budget Audits Genuine Beyond Tick-Box Tags',
      question:
        'Federal and municipal budgets routinely tag generic paved roads and concrete walls as "Directly Gender-Responsive" just to hit scorecard percentages. How should accounts and planning officers audit real equity impact?',
      introduction:
        'Cosmetic budget-coding inside LMBIS or SuTRA creates illusionary 40% gender scores while women’s time poverty and child stunting budgets stay stagnant.',
      sections: [
        [
          '1. Flaws of Mechanical Coding',
          '**Self-Declared Bias**: Spending clerks tag general ward graveling under gender/child codes simply by ticking automated software dropdowns without checking beneficiary outcomes.',
        ],
        [
          '2. Outcome-Verified Equity Auditing',
          'Publish standardized **Benefit-Incidence Verification Rules**: roads count as gender-responsive *only* if paired with street-lighting, safe footpaths, or maternal access; childcare, water-tap proximity, and nutrition grants earn full weight.',
          'Require **Post-Spend Gender & Child Social Audits** attached to *SuTRA* annual financial statements reviewed by Municipal *Nyayik/Social* Committees.',
        ],
      ],
      conclusion:
        'Strict scoring rubrics plus post-spend beneficiary audits turn cosmetic equity tags into measurable women’s and children’s outcomes.',
    },
    ne: {
      title: 'लैङ्गिक उत्तरदायी र बालमैत्री बजेटको वास्तविक परीक्षण: कागजी सङ्केतभन्दा पर नतिजा अडिट',
      question:
        'सामान्य सडक र कङ्क्रिट पर्खाललाई समेत सफ्टवेयरमा ‘प्रत्यक्ष लैङ्गिक उत्तरदायी’ टिक लगाएर प्रतिशत पुर्‍याउने प्रवृत्ति छ । लेखा र योजना अधिकृतले वास्तविक समता प्रभाव कसरी परीक्षण गर्नुपर्छ ?',
      introduction:
        'औपचारिक स्कोरकार्ड पुर्‍याउन गरिने यान्त्रिक बजेट कोडिङले महिला र बालबालिकाको वास्तविक पोषण, सुरक्षा र समय बचतमा योगदान पुर्‍याउँदैन ।',
      sections: [
        [
          '१. यान्त्रिक कोडिङका विकृति',
          '**स्व–घोषित छली**: कर्मचारीले सामान्य ग्राभेल ठेक्कालाई समेत सफ्टवेयरको ड्रपडाउनमा लैङ्गिक वा बालमैत्री कोड छान्ने तर वास्तविक लाभ विश्लेषण नगर्ने प्रवृत्ति छ ।',
        ],
        [
          '२. नतिजा–प्रमाणित समता लेखापरीक्षण',
          '**स्पष्ट लाभ–परीक्षण मापदण्ड** तोक्नुपर्छ: सडकमा बत्ती र सुरक्षित फुटपाथ, खानेपानी धारा, शिशु स्याहार र पोषण कार्यक्रमले मात्र पूर्ण अङ्क पाउने नियम राख्नुपर्छ ।',
          'वार्षिक वित्तीय विवरणसँग **खर्चपछिको लैङ्गिक तथा बाल सामाजिक परीक्षण** जोडी पालिका सामाजिक समितिबाट समीक्षा गराउनुपर्छ ।',
        ],
      ],
      conclusion:
        'स्पष्ट लाभ मापदण्ड र खर्चपछिको सामाजिक परीक्षणले बजेटको लैङ्गिक र बालमैत्री कोडिङलाई कागजी औपचारिकताबाट वास्तविक न्यायमा बदल्छ ।',
    },
    rubric: [
      ['Critiques mechanical LMBIS/SuTRA dropdown tick-boxes on generic roads', 'सामान्य सडकमा यान्त्रिक लैङ्गिक टिक लगाउने विकृति औँल्याएको'],
      ['Proposes strict benefit-incidence rubrics and post-spend social audits', 'स्पष्ट लाभ–परीक्षण मापदण्ड र खर्चपछिको सामाजिक अडिट सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4218',
    subject: 'Intergovernmental Escrows',
    marks: 5,
    sourceTitle: 'Matching Grants (*Samapurak Kosh*) Operational Guidelines',
    sourcePath: FED_PDF,
    en: {
      title: 'Managing Federal–Provincial–Local Co-Financed Infrastructure Escrows (*Samapurak Kosh*)',
      question:
        'Joint matching-grant projects (*Samapurak Anudan*) often stall mid-way when one government tier delays transferring its 50% counterpart share after tenders are already awarded. Propose clean escrow rules.',
      introduction:
        'Asymmetric counter-funding defaults strand partially built municipal hospitals, cold storages, and rural bridges across Nepal.',
      sections: [
        [
          '1. Counterpart Default Friction',
          '**Split-Tier Delays**: A municipality wins a 50:50 federal matching grant, hires a contractor, yet fails to deposit its local share by fiscal mid-year—triggering contractor claims and *Beruju*.',
        ],
        [
          '2. Pre-Tender Escrow Ring-Fencing',
          'Require the host tier to **Lock 100% of Year-1 Counterpart Funds inside a Dedicated TSA/SuTRA Escrow Sub-Account** *prior* to tender publication.',
          'Configure **Automated Pro-Rata IPC Disbursement** inside *SuTRA* so each contractor invoice draws automatically 50:50 without waiting for dual political sign-offs.',
        ],
      ],
      conclusion:
        'Pre-locked counterpart escrows and pro-rata automated invoicing stop co-financed matching projects from stalling mid-construction.',
    },
    ne: {
      title: 'सङ्घ–प्रदेश–स्थानीय समपूरक अनुदान (Matching Grant) को एस्क्रो व्यवस्थापन र ढिलाइ अन्त्य',
      question:
        'समपूरक कोषबाट सुरु गरिएका संयुक्त आयोजनाहरू ठेक्का लागिसकेपछि कुनै एक तहको सरकारले आफ्नो ५०% हिस्सा समयमा नपठाउँदा बीचैमा अलपत्र पर्छन् । एस्क्रो र भुक्तानी सुधार कसरी गर्ने ?',
      introduction:
        'साझा लगानीका अस्पताल, कोल्डस्टोर र पुलहरूमा सह–लगानी समयमा नआउँदा ठेकेदारले दाबी गर्ने र बेरुजु थुप्रिने समस्या देखिएको छ ।',
      sections: [
        [
          '१. सह–लगानी चुहावट र ढिलाइ',
          '**तहगत बेमेल**: पालिकाले सङ्घीय समपूरक अनुदान पाएर ठेक्का लगाए पनि आर्थिक वर्षको बीचमा आफ्नो हिस्सा रकम जुटाउन नसक्दा काम रोकिन्छ ।',
        ],
        [
          '२. ठेक्काअघिको एस्क्रो र समानुपातिक निकासा',
          'बोलपत्र निकाल्नुअघि नै सम्बन्धित तहले प्रथम वर्षको **आफ्नो हिस्सा रकम छुट्टै TSA/SuTRA एस्क्रो उप–खातामा रोक्का (Lock)** गर्नुपर्ने नियम लागू गर्नुपर्छ ।',
          'ठेकेदारको रनिङ बिल पेस हुँदा प्रणालीबाटै **स्वचालित ५०:५० समानुपातिक भुक्तानी** हुने व्यवस्था मिलाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'ठेक्काअघिको अनिवार्य एस्क्रो लक र स्वचालित समानुपातिक भुक्तानीले समपूरक अनुदानका संयुक्त आयोजना समयमै सम्पन्न गराउँछ ।',
    },
    rubric: [
      ['Diagnoses mid-contract stalls from delayed municipal/provincial shares', 'ठेक्कापछि एक तहको हिस्सा ढिलो हुँदा आयोजना अड्किने समस्या देखाएको'],
      ['Mandates pre-tender counterpart escrow locking + automated pro-rata IPC draws', 'ठेक्काअघिको एस्क्रो लक र स्वचालित समानुपातिक बिल भुक्तानी सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4219',
    subject: 'Internal Audit Independence',
    marks: 10,
    sourceTitle: 'Financial Procedures & Fiscal Accountability Act — Internal Audit',
    sourcePath: FIN_PDF,
    en: {
      title: 'Insulating Internal Auditors From Spending Chief Pressure Inside Ministries & Municipalities',
      question:
        'In many Nepali municipalities and district spending offices, the internal auditor sits administratively beneath the Mayor or Chief Administrative Officer whose bills they audit—turning internal audit into a silent rubber-stamp. Propose structural safeguards.',
      introduction:
        'An internal auditor fearing transfer, withheld perks, or hostile evaluation from the very spending officer they audit cannot flag early irregularities.',
      sections: [
        [
          '1. Structural Conflict of Interest',
          '**Dual Subordination Trap**: When a municipal internal auditor’s leave, office desk, and performance evaluation (*KaSaMu*) sit in the CAO’s hands, risky advances and split-bill procurements get quietly ignored until final OAG *Beruju* strikes years later.',
        ],
        [
          '2. Functional Independence Safeguards',
          'Establish a **Centralized Internal Audit Cadre / Functional Reporting Line**—in federal agencies under FCGO, and in provinces/municipalities reporting functionally straight to an independent **Audit Committee & Provincial Comptroller** rather than the CAO/Mayor.',
          'Ban assigning routine **Accounting or Procurement Committee Duties** to internal auditors—preserving strict incompatibility of functions.',
          'Publish quarterly **Internal Audit Red-Flag Trackers** directly to municipal assemblies before year-end *Ashadh* closing.',
        ],
      ],
      conclusion:
        'Removing internal auditors from spending chiefs’ *KaSaMu* control and routing reports straight to Audit Committees catches irregularities months before OAG audits.',
    },
    ne: {
      title: 'आन्तरिक लेखापरीक्षकको स्वतन्त्रता: खर्च गर्ने हाकिमको दबाबबाट जोगाउने संरचनागत सुरक्षा',
      question:
        'मन्त्रालय र नगरपालिकामा आन्तरिक लेखापरीक्षक प्रशासनिक रूपमा त्यही प्रमुख प्रशासकीय अधिकृत वा मेयर मातहत रहँदा तिनकै बिल–भर्पाइको स्वतन्त्र जाँच हुन नसक्ने समस्या छ । संस्थागत स्वतन्त्रताका उपाय लेख्नुहोस् ।',
      introduction:
        'जसको खर्च र खरिद जाँच्नुपर्ने हो, उसैले सरुवा र कार्यसम्पादन मूल्याङ्कन (कासमू) गर्ने व्यवस्थाले आन्तरिक लेखापरीक्षणलाई कमजोर औपचारिकतामा सीमित पार्छ ।',
      sections: [
        [
          '१. स्वार्थको संरचनागत द्वन्द्व',
          '**दोहोरो अधीनताको पासो**: आन्तरिक लेखापरीक्षकको कासमू र बिदा खर्च गर्ने हाकिमकै हातमा हुँदा सुरुवाती अनियमितता लुकाइने र वर्षौँपछि महालेखाले मात्र बेरुजु निकाल्ने गर्छ ।',
        ],
        [
          '२. कार्यात्मक स्वतन्त्रता र सुरक्षा',
          'आन्तरिक लेखापरीक्षकको **कासमू र प्रतिवेदन रेखालेखाप्रमुख/FCGO वा स्वतन्त्र लेखापरीक्षण समितिमा** मात्र रहने गरी खर्च गर्ने हाकिमबाट अलग गर्नुपर्छ ।',
          'आन्तरिक लेखापरीक्षकलाई दैनिक लेखा वा खरिद मूल्याङ्कन समितिमा राख्ने **कार्य–असंगति पूर्ण प्रतिबन्ध** लागू गर्नुपर्छ ।',
          'असार मसान्तअघि नै **त्रैमासिक आन्तरिक रातो–झण्डा प्रतिवेदन** सिधै नगर सभा वा संसदीय समितिमा पेस गर्ने नियम बनाइनुपर्छ ।',
        ],
      ],
      conclusion:
        'खर्च गर्ने प्रमुखबाट कासमू अलग गरी स्वतन्त्र लेखापरीक्षण समितिमा प्रतिवेदन पठाउने व्यवस्थाले बेरुजु जन्मनुअघि नै त्रुटि सच्याउँछ ।',
    },
    rubric: [
      ['Identifies KaSaMu subordination conflict neutralizing internal audit early', 'खर्च प्रमुखकै मातहत कासमू रहँदा आन्तरिक अडिट कमजोर हुने देखाएको'],
      ['Proposes FCGO/Audit-Committee reporting lines + strict procurement exclusion', 'स्वतन्त्र समिति प्रतिवेदन रेखा र खरिद समिति निषेध सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4220',
    subject: 'Diplomatic Mission Accounting',
    marks: 5,
    sourceTitle: 'Foreign Mission Financial & Consular Revenue Rules',
    sourcePath: FIN_PDF,
    en: {
      title: 'Reconciling Multi-Currency Embassy Accounts, Visa Cash Fees & FX Gains/Losses',
      question:
        'Nepali embassies and consulates abroad collect consular fees in USD, Euros, Riyals, and Ringgit while incurring rent and payroll in local currencies—creating chronic foreign-exchange translation *Beruju*. How should diplomatic accounting be standardized?',
      introduction:
        'Manual spreadsheet ledgers across 30+ overseas missions lag real-time NRB exchange updates, inviting consular fee custody risks and reconciliation discrepancies.',
      sections: [
        [
          '1. Foreign Mission Accounting Pain Points',
          '**Cash Visa Risks & FX Drift**: Collecting physical cash consular fees in unlinked local accounts creates reconciliation gaps against NPR central treasury appropriations.',
        ],
        [
          '2. Cloud CGAS & Cashless Mission Controls',
          'Integrate every overseas embassy onto centralized **Online Cloud CGAS + e-Consular Payment Gateways** eliminating manual cash drawers in favor of POS/online bank settlements.',
          'Apply standardized **NPSAS IPSAS-4 Foreign Currency Translation Rules**, sweeping surplus consular receipts electronically to NRB Treasury accounts quarterly.',
        ],
      ],
      conclusion:
        'Cashless e-consular gateways integrated into Cloud CGAS with IPSAS-4 exchange rules eliminate mission reconciliation *Beruju*.',
    },
    ne: {
      title: 'विदेशस्थित नेपाली नियोगहरूको बहु–मुद्रा लेखा, कन्सुलर शुल्क र सटही फरक मिलान',
      question:
        'नेपाली दूतावास र महावाणिज्यदूतावासले डलर, युरो, रियाल वा रिङ्गेटमा कन्सुलर दस्तुर उठाउने र खर्च स्थानीय मुद्रामा गर्दा विनिमय दर फरक तथा लेखा बेरुजु देखिने गरेको छ । कूटनीतिक लेखा प्रणाली कसरी मानकीकृत गर्ने ?',
      introduction:
        'विदेशस्थित नियोगहरूमा नगद शुल्क र एक्सेल सिट लेखा राख्दा केन्द्रीय सञ्चित कोषसँग समयमै हिसाब मिलान हुन नसकी बर्सेनि बेरुजु देखिने गर्छ ।',
      sections: [
        [
          '१. नियोग लेखाका चुनौती',
          '**नगद दस्तुर र सटही अन्तर**: अनलाइन पेमेन्ट नजोडिएको स्थानीय बैंक खातामा नगद जम्मा हुँदा र राष्ट्र बैंकको विनिमय दरसँग समयमै मिलान नहुँदा त्रुटि आउँछ ।',
        ],
        [
          '२. क्लाउड CGAS र नगदरहित कन्सुलर सुधार',
          'सबै दूतावासलाई सिधै केन्द्रीय **क्लाउड CGAS र ई–कन्सुलर कार्ड/अनलाइन भुक्तानी गेटवे** मा आबद्ध गरी हातमा नगद लिने चलन बन्द गर्नुपर्छ ।',
          '**NPSAS/IPSAS-4 बहु–मुद्रा विनिमय लेखा मापदण्ड** लागू गरी अतिरिक्त कन्सुलर राजस्व त्रैमासिक रूपमा राष्ट्र बैंक खातामा सार्नुपर्छ ।',
        ],
      ],
      conclusion:
        'क्लाउड CGAS सँग जोडिएको नगदरहित ई–कन्सुलर भुक्तानी र मानक सटही लेखाले वैदेशिक नियोगको बेरुजु समाप्त पार्छ ।',
    },
    rubric: [
      ['Links physical visa cash drawers and manual exchange sheets to mission Beruju', 'नगद दस्तुर र म्यानुअल सटही हिसाबले नियोग बेरुजु बढाएको देखाएको'],
      ['Proposes Cloud CGAS + e-consular card gateways + IPSAS-4 FX standards', 'क्लाउड CGAS, नगदरहित कन्सुलर गेटवे र IPSAS-4 सटही नियम सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4221',
    subject: 'Education Grant Auditing',
    marks: 5,
    sourceTitle: 'School Midday Meal (*Diwa Khaja*) Grant Verification SOP',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Preventing Ghost Students & Double Claims Across Municipal *Diwa Khaja* (Midday Meal) Grants',
      question:
        'Schools receive billions in federal conditional *Diwa Khaja* grants based on enrolled headcounts, yet internal audits frequently uncover inflated class registers and unhygienic packaged snacks. Design an audit-ready verification SOP.',
      introduction:
        'Ghost student padding drains school meal funds meant for stunted children while lowering accountability toward local nutritious cooking.',
      sections: [
        [
          '1. Fraud & Leakage Points',
          '**Paper Enrolment vs Daily Attendance**: Schools claim grants for 200 registered names when barely 120 attend regularly, or hand out cheap factory biscuits.',
        ],
        [
          '2. Digital Attendance & Nutrition Audits',
          'Tie monthly *SuTRA* school meal disbursements strictly to **EMIS-Linked Daily Biometric/Photo Attendance Averages** verified by Parent-Teacher Associations (PTAs).',
          'Mandate **Local Fresh-Cooked Menu Receipts & Zero-Junk-Food Vouchers** co-audited monthly against local mothers’ cooperative kitchen invoices.',
        ],
      ],
      conclusion:
        'EMIS attendance-linked *SuTRA* payouts and PTA kitchen audits ensure every rupee buys warm local food for actual attending pupils.',
    },
    ne: {
      title: 'विद्यालय दिवा खाजा (Diwa Khaja) अनुदानमा नक्कली विद्यार्थी संख्या र दोहोरो दाबी नियन्त्रण',
      question:
        'भर्ना संख्याका आधारमा अर्बौँको दिवा खाजा अनुदान जाँदा विद्यालयमा नक्कली हाजिरी बढाउने र जङ्क फुड बाँड्ने अनियमितता भेटिएको छ । चुहावट र बेरुजु रोक्ने लेखापरीक्षण कार्यविधि (SOP) लेख्नुहोस् ।',
      introduction:
        'कागजी भर्ना र वास्तविक दैनिक उपस्थितिको अन्तरमा हुने चुहावटले लक्षित बालबालिकाको पोषण र सार्वजनिक कोष दुवैमा क्षति पुर्‍याएको छ ।',
      sections: [
        [
          '१. चुहावटका बिन्दु',
          '**भर्ना बनाम उपस्थिति फरक**: रजिस्टरमा २०० नाम देखाएर १२० मात्र आउने तर पूरैको पैसा दाबी गर्ने तथा स्थानीय पकाएको खाजाको सट्टा प्याकेट बिस्कुट बाँड्ने समस्या छ ।',
        ],
        [
          '२. डिजिटल हाजिरी र पोषण अडिट SOP',
          'मासिक *SuTRA* निकासालाई **EMIS सँग जोडिएको दैनिक वास्तविक उपस्थिति औसत** र अभिभावक संघको प्रमाणीकरणसँग आबद्ध गर्नुपर्छ ।',
          'स्थानीय आमा समूह वा सहकारी भान्साको ताजा मेनु बिलबाहेक तयारी जङ्क फुडको बिलमा भुक्तानी **अस्वीकार** गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'वास्तविक हाजिरीमा आधारित *SuTRA* निकासा र आमा समूहको स्थानीय भान्सा बिल जाँचले दिवा खाजा अनुदानलाई पारदर्शी र पोषणयुक्त बनाउँछ ।',
    },
    rubric: [
      ['Exposes enrolled-vs-attending headcount padding and cheap biscuit swap', 'कागजी भर्ना बनाम वास्तविक उपस्थिति र जङ्क फुड दुरुपयोग देखाएको'],
      ['Links SuTRA payouts to EMIS daily attendance + PTA fresh-menu invoices', 'EMIS दैनिक उपस्थिति र अभिभावक–सहकारी ताजा मेनु बिल सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4222',
    subject: 'Hospital Financial Controls',
    marks: 5,
    sourceTitle: 'Public Hospital Pharmacy Revolving Fund & Stock Controls',
    sourcePath: GG_PDF,
    en: {
      title: 'Auditing Public Hospital Pharmacy Revolving Funds & Stopping Free-Drug Stockouts',
      question:
        'Public hospitals operate dedicated pharmacy revolving funds, yet patients constantly face "out of stock" signs at government pharmacy windows while identical brands sit stocked at private shops outside the hospital gate. Propose strict store and financial controls.',
      introduction:
        'Collusion between hospital pharmacy clerks and private outside chemists diverts subsidized generic drugs and erodes public trust in Health Insurance.',
      sections: [
        [
          '1. Causes of Artificial Hospital Stockouts',
          '**Late Reordering & Batch Leakage**: Manual *Jinsi* ledgers fail to trigger timely reorders while expiring slow-moving packs go unwritten-off and fast-moving insulin/antibiotics vanish.',
        ],
        [
          '2. Real-Time Hospital Pharmacy Controls',
          'Mandate **Real-Time Barcode Inventory Linked to Hospital Billing & Public Lobby Stock Screens** showing exact daily unit balances of essential free drugs.',
          'Audit revolving-fund **Gross Margin & Cash Reconciliation Weekly** alongside mandatory automatic minimum-stock reorder alerts in *PAMS*.',
        ],
      ],
      conclusion:
        'Lobby stock-display boards and barcoded billing-to-store linkages lock hospital pharmacy funds transparently and keep free medicines on shelves.',
    },
    ne: {
      title: 'सरकारी अस्पताल फार्मेसी घुम्ती कोषको लेखापरीक्षण र निःशुल्क औषधि अभाव नियन्त्रण',
      question:
        'सरकारी अस्पतालभित्रको फार्मेसीमा औषधि ‘स्टक सकियो’ भनिने तर गेटबाहिरका निजी पसलमा त्यही औषधि तुरुन्तै पाइने गुनासो व्याप्त छ । भण्डारण र घुम्ती कोष नियन्त्रणका कडा उपाय लेख्नुहोस् ।',
      introduction:
        'फार्मेसी कर्मचारी र बाहिरका निजी औषधि पसलेबीचको मिलेमतो तथा कमजोर जिन्सी नियन्त्रणले स्वास्थ्य बीमा र निःशुल्क औषधि कार्यक्रम बदनाम बनाएको छ ।',
      sections: [
        [
          '१. कृत्रिम अभावका कारण',
          '**अस्पष्ट जिन्सी र ढिलो खरिद**: म्यानुअल अभिलेखमा समयमै रि–अर्डर नहुने तथा धेरै चल्ने औषधि गोप्य रूपमा चुहिने वा म्याद गुज्रने समस्या छ ।',
        ],
        [
          '२. वास्तविक–समय फार्मेसी नियन्त्रण',
          'अस्पताल फार्मेसीमा **बिलिङसँग जोडिएको बारकोड सफ्टवेयर र प्रतीक्षालयमा दैनिक मौज्दात देखिने डिजिटल स्क्रिन** अनिवार्य गर्नुपर्छ ।',
          'घुम्ती कोषको **साप्ताहिक नगद–मौज्दात मिलान** र न्यूनतम तह पुग्नासाथ स्वचालित खरिद आदेश (Reorder Trigger) लागू गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'बारकोड जिन्सी–बिलिङ आबद्धता र सार्वजनिक मौज्दात स्क्रिनले अस्पताल फार्मेसीको कृत्रिम अभाव र घुम्ती कोष हिनामिना समाप्त पार्छ ।',
    },
    rubric: [
      ['Highlights inside stockouts next to full gate-side private chemists', 'भित्र अभाव र गेटबाहिर उपलब्ध हुने मिलेमतो र ढिलो खरिद देखाएको'],
      ['Proposes barcoded billing-inventory sync + public lobby stock screens', 'बारकोड सफ्टवेयर मिलान र प्रतीक्षालय मौज्दात स्क्रिन सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4223',
    subject: 'Administrative Expenditure Control',
    marks: 5,
    sourceTitle: 'Public Expenditure Austerity Guidelines — Allowances & Per Diems',
    sourcePath: FIN_PDF,
    en: {
      title: 'Curbing Meeting Allowance (*Baithak Bhatta*) & Per-Diem (*Bhraman Bhatta*) Abuse',
      question:
        'A recurring audit observation across federal boards and municipalities involves officials scheduling routine desk meetings as "allowance-bearing committee sittings" and splitting field trips to maximize per-diem claims. Recommend strict controls.',
      introduction:
        'Allowing salaried officials to collect extra meeting fees for core daytime duties normalizes rent-seeking inside public budgets.',
      sections: [
        [
          '1. Common Allowance Leaks',
          '**Routine Work Double-Dipping**: Splitting one two-hour agenda into three sub-committee meetings during 10 AM–5 PM office hours or claiming *Bhraman Bhatta* on holidays without biometric field proofs.',
        ],
        [
          '2. Hard Expenditure Controls',
          'Prohibit **Meeting Allowances Completely During Regular Office Hours (10 AM–5 PM)**—restricting allowances strictly to non-official external experts or statutory off-hour boards.',
          'Enforce **Geo-Tagged Field Check-Ins & Single-Window *Bhraman* Logs** tied to *PIS* so overlapping travel claims reject automatically.',
        ],
      ],
      conclusion:
        'Banning office-hour meeting fees and linking per diems to geo-verified trip logs eliminates routine allowance padding.',
    },
    ne: {
      title: 'बैठक भत्ता र दैनिक भ्रमण भत्ता (TADA) दुरुपयोग नियन्त्रणका व्यावहारिक मापदण्ड',
      question:
        'नियमित कार्यालय समयकै कामलाई ‘समिति बैठक’ देखाएर भत्ता खाने र भ्रमण काज लम्ब्याएर दैनिक भ्रमण भत्ता असुल्ने बेरुजु बारम्बार दोहोरिन्छ । खर्च नियन्त्रणका कडा नियम प्रस्तुत गर्नुहोस् ।',
      introduction:
        'तलब खाइरहेको नियमित समयमै गरिने पदीय दायित्वका काममा अतिरिक्त बैठक भत्ता लिनु वित्तीय आचरणविपरीतको खर्च अपव्यय हो ।',
      sections: [
        [
          '१. भत्ता चुहावटका तरिका',
          '**एउटै काममा दोहोरो दाबी**: बिहान १०–५ बजेकै कार्यअवधिमा एउटै विषयलाई तीन उपसमितिमा बाँडेर भत्ता लेख्ने र प्रमाणबिना भ्रमण काज देखाउने प्रवृत्ति छ ।',
        ],
        [
          '२. कडा खर्च नियन्त्रण उपाय',
          '**कार्यालय समय (१०–५) भित्र हुने कुनै पनि आन्तरिक बैठकमा भत्ता पूर्ण प्रतिबन्ध** लगाई बाह्य स्वतन्त्र विज्ञलाई मात्र भत्ता सीमित गर्नुपर्छ ।',
          'भ्रमण आदेश र भुक्तानीमा **जीपीएस–ट्याग्ड स्थलगत हाजिरी र PIS दोहोरो जाँच** अनिवार्य गरी नक्कली र दोहोरिएको भत्ता प्रणालीबाटै रोक्नुपर्छ ।',
        ],
      ],
      conclusion:
        'कार्यालय समयको बैठक भत्ता खारेजी र जीपीएस–प्रमाणित भ्रमण लगले अनावश्यक चालु खर्च जोगाई वित्तीय मितव्ययिता कायम गर्छ ।',
    },
    rubric: [
      ['Exposes 10-5 office-hour committee splits and unverified per-diem extensions', '१०–५ कार्यसमयकै बैठक बाँड्ने र प्रमाणहीन भ्रमण भत्ता देखाएको'],
      ['Bans 10-5 employee meeting fees + mandates geo-tagged trip verification', 'कार्यालय समय भत्ता प्रतिबन्ध र जीपीएस भ्रमण प्रमाणीकरण सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4224',
    subject: 'Public Sector Accounting Standards',
    marks: 5,
    sourceTitle: 'Nepal Public Sector Accounting Standards (NPSAS) — Infrastructure Assets',
    sourcePath: FIN_PDF,
    en: {
      title: 'Accrual Valuation of Municipal Bridges, Roads & Water Mains Under Full NPSAS Adoption',
      question:
        'Nepal’s municipalities record road grants purely as cash expenses and discard asset visibility the moment contractors finish—ignoring asset depreciation and maintenance liabilities. Explain how NPSAS fixed-asset registers close this gap.',
      introduction:
        'Without knowing the replacement value and remaining useful life of public roads and water pipes, cities sleepwalk into massive deferred maintenance crises.',
      sections: [
        [
          '1. Blind Spot of Pure Cash Accounting',
          '**Disappearing Infrastructure**: Once cash leaves *SuTRA*, a NPR 50-million bridge disappears off municipal balance sheets—receiving zero scheduled lifecycle maintenance accruals.',
        ],
        [
          '2. Practical Asset Recognition Roadmap',
          'Tag every newly completed road, bridge, and pipe segment via **GIS Asset IDs inside PAMS–SuTRA** at Fair Replacement Cost with standardized **Useful-Life Depreciation Schedules**.',
          'Calculate and disclose an annual **Infrastructure Maintenance Backlog Note** alongside municipal budgets so assemblies prioritize upkeep before ribbon-cutting new tracks.',
        ],
      ],
      conclusion:
        'Linking GIS fixed-asset registers in PAMS to NPSAS depreciation notes forces cities to budget timely upkeep for existing public wealth.',
    },
    ne: {
      title: 'पूर्ण NPSAS अन्तर्गत नगरपालिकाका सडक, पुल र खानेपानी संरचनाको प्रोद्भावी सम्पत्ति मूल्याङ्कन',
      question:
        'नगद–आधारित लेखामा पुल र सडक बनिसकेपछि खर्च मात्र देखिने तर राज्यको कुल सम्पत्तिको मूल्य, ह्रासकट्टी र मर्मत दायित्व नदेखिने कमजोरी छ । NPSAS स्थिर सम्पत्ति अभिलेखले यो खाडल कसरी पुर्छ ?',
      introduction:
        'सार्वजनिक पूर्वाधारको वास्तविक मूल्य र बाँकी आयुको हिसाब नराख्दा मर्मत नपाएर अर्बौँको सम्पत्ति चाँडै जीर्ण हुने जोखिम रहन्छ ।',
      sections: [
        [
          '१. नगद लेखाको कमजोरी',
          '**सम्पत्तिको अदृश्यता**: भुक्तानी भएपछि खर्च सकिने तर ५० करोडको पुल वा खानेपानी प्रणाली नगरको वासलात र मर्मत योजनाबाटै हराउने समस्या छ ।',
        ],
        [
          '२. व्यावहारिक सम्पत्ति अभिलेख ढाँचा',
          'निर्माण सम्पन्न प्रत्येक सडक, पुल र पाइपलाइनलाई **PAMS–SuTRA मा जीआईएस आईडीसहित लागत मूल्याङ्कन र उपयोगी आयु ह्रास तालिका** मा प्रविष्ट गर्नुपर्छ ।',
          'बजेटसँगै वार्षिक **पूर्वाधार मर्मत दायित्व अनुसूची** प्रकाशन गरी नयाँ ट्र्याक खोल्नुअघि पुराना सम्पत्तिको संरक्षण बजेट सुनिश्चित गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'PAMS र जीआईएसमा आधारित सम्पत्ति मूल्याङ्कनले नगरसभालाई नयाँ निर्माणसँगै विद्यमान पूर्वाधार मर्मतमा उत्तरदायी बनाउँछ ।',
    },
    rubric: [
      ['Notes cash-basis blind spot erasing completed bridges from balance sheets', 'नगद लेखामा बनेका पुल–सडक वासलातबाट हराउने कमजोरी देखाएको'],
      ['Proposes GIS-linked PAMS asset depreciation + maintenance backlog disclosures', 'जीआईएस–सम्बद्ध PAMS ह्रास तालिका र मर्मत दायित्व अनुसूची सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4225',
    subject: 'Subnational Fiscal Risk',
    marks: 5,
    sourceTitle: 'Provincial/Municipal Cooperative Crisis & Guarantee Oversight',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Financial Risk Monitoring of Local Cooperatives & Municipal Credit-Guarantee Schemes',
      question:
        'Following widespread failures of poorly supervised savings-and-credit cooperatives, provincial and municipal governments face intense citizen pressure for bailouts alongside risky local subsidized loan guarantees. How should PFM officers manage contingent fiscal risks?',
      introduction:
        'Issuing off-budget provincial loan guarantees or bailout promises without actuarial reserves threatens subnational fiscal solvency.',
      sections: [
        [
          '1. Hidden Subnational Liabilities',
          '**Unmonitored Guarantees & Bailout Pressure**: Local interest-subvention guarantees rarely record contingent risk exposure in *SuTRA*, while weak cooperative audits let insolvent boards collapse overnight.',
        ],
        [
          '2. Fiscal Risk & Supervision Controls',
          'Mandate a **Contingent Liability Register & 10% Cash Risk-Reserve** inside provincial/municipal budgets before signing any credit-guarantee MoU.',
          'Restrict *Palika* cooperative oversight strictly to **Standardized PEARLS Financial Ratios & Off-Site Monthly Digital Reporting**, transferring mega-cooperatives smoothly to national specialist regulators.',
        ],
      ],
      conclusion:
        'Capping subnational guarantees behind cash risk-reserves and strict PEARLS off-site ratios shields local treasuries from surprise cooperative bailouts.',
    },
    ne: {
      title: 'सहकारी सङ्कट र स्थानीय कर्जा जमानत योजनाको वित्तीय जोखिम अनुगमन',
      question:
        'सहकारी संस्थाहरू धराशायी भएपछि प्रदेश र स्थानीय तहमाथि राहत/बेलआउटको दबाब बढेको छ भने सहुलियत कर्जा जमानतले आकस्मिक वित्तीय दायित्व थपेको छ । वित्त अधिकारीले आकस्मिक जोखिम कसरी व्यवस्थापन गर्नुपर्छ ?',
      introduction:
        'जोखिम जगेडा कोष नराखी दिइने ब्याज अनुदान र कर्जा जमानतले भविष्यमा प्रदेश र पालिकाको सञ्चित कोषलाई टाट पल्टाउन सक्छ ।',
      sections: [
        [
          '१. लुकेको आकस्मिक दायित्व',
          '**अभिलेखविहीन जमानत र कमजोर नियमन**: सहुलियत कर्जा जमानत *SuTRA* को आकस्मिक दायित्वमा नचढ्ने र सहकारीको नियमित वित्तीय सूचकाङ्क जाँच नहुने कमजोरी छ ।',
        ],
        [
          '२. वित्तीय जोखिम नियन्त्रण उपाय',
          'कुनै पनि कर्जा जमानत सम्झौताअघि बजेटमा **आकस्मिक दायित्व अभिलेख र कम्तीमा १०% नगद जोखिम जगेडा** अनिवार्य छुट्याउनुपर्छ ।',
          'पालिका मातहतका सहकारीमा **PEARLS वित्तीय अनुपात र मासिक डिजिटल रिपोर्टिङ** कडाइ गरी ठूला सहकारीलाई विशिष्टीकृत राष्ट्रिय नियामकमा पठाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'नगद जोखिम जगेडा र कडा PEARLS अनुगमनले स्थानीय कोषलाई अनियन्त्रित सहकारी बेलआउट जोखिमबाट सुरक्षित राख्छ ।',
    },
    rubric: [
      ['Warns unrecorded municipal loan guarantees create hidden bailout exposure', 'अभिलेखविहीन जमानत र बेलआउट दबाबले कोषमा जोखिम थपेको देखाएको'],
      ['Mandates 10% risk-reserves + PEARLS cooperative ratio reporting', '१०% जोखिम जगेडा र PEARLS वित्तीय अनुपात रिपोर्टिङ सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4226',
    subject: 'Disaster Relief PFM',
    marks: 5,
    sourceTitle: 'Post-Disaster Reconstruction Tranche Audit Protocol',
    sourcePath: FIN_PDF,
    en: {
      title: 'Pre-Audit Controls for Direct Cash Transfers (G2P) to Quake & Flood Reconstruction Victims',
      question:
        'Following Jajarkot/Bajhang earthquakes and monsoon floods, rushed manual cash-in-envelope relief and housing reconstruction tranches sparked ineligible claims and duplicate *Lalpurja* splits. Design an agile yet audit-proof G2P verification protocol.',
      introduction:
        'Disaster cash must reach grieving families within days—not months—yet sloppy verification breeds bitter political disputes and massive *Beruju*.',
      sections: [
        [
          '1. Speed vs Integrity Tension',
          '**Artificial Household Splitting**: After earthquakes, extended families split kitchens on paper overnight to claim multiple NPR 50,000/400,000 housing tranches.',
        ],
        [
          '2. Agile G2P Pre-Audit Protocol',
          'Freeze household baselines against **Pre-Disaster National Census / Vital Registry & Geo-Tagged Damaged House Photos** before issuing first survival tranches.',
          'Disburse reconstruction installments strictly via **A/C-Payee Bank Accounts Linked to National ID (NIN)**, unlocking Tranche-2 only upon engineer geo-stamped plinth inspection.',
        ],
      ],
      conclusion:
        'Geo-tagged photo damage records paired with NIN-linked bank tranches deliver rapid humanitarian cash with zero paper-splitting fraud.',
    },
    ne: {
      title: 'भूकम्प र बाढी पीडितको प्रत्यक्ष नगद सहायता (G2P) मा पूर्व–लेखापरीक्षण र दोहोरोपन नियन्त्रण',
      question:
        'जाजरकोट र बझाङ भूकम्प वा बाढीपछि हतारमा दिइने राहत र पुनर्निर्माण किस्तामा एउटै परिवार टुक्र्याएर दोहोरो लाभ लिने तथा अपात्रले पाउने बेरुजु देखिने गरेको छ । छिटो तर बेरुजुरहित G2P जाँच कार्यविधि बनाउनुहोस् ।',
      introduction:
        'विपद्मा राहत छिटो पुग्नुपर्छ, तर पञ्जीकरण र प्राविधिक प्रमाणबिना बाँडिने नगदले वास्तविक पीडित छुट्ने र नक्कली दाबी बढ्ने समस्या ल्याउँछ ।',
      sections: [
        [
          '१. गति र शुद्धताबीचको द्वन्द्व',
          '**कागजी परिवार विभाजन**: अनुदान पाउने लोभमा भूकम्पलगत्तै रातारात एउटै घरका सदस्य छुट्टै चुल्हो देखाएर दोहोरो किस्ता दाबी गर्ने प्रवृत्ति छ ।',
        ],
        [
          '२. छिटो तर सुरक्षित G2P प्रमाणीकरण',
          'विपद्अघिको **राष्ट्रिय पञ्जीकरण अभिलेख र क्षतिग्रस्त घरको जीपीएस–ट्याग्ड फोटो** सँग भिडाएर मात्र प्रथम किस्ता स्वीकृत गर्नुपर्छ ।',
          'सबै किस्ता **राष्ट्रिय परिचयपत्रसम्बद्ध बैंक खाता** बाट पठाउने र दोस्रो किस्ता प्राविधिकको जीपीएस–प्रमाणित जग निरीक्षणपछि मात्र निकासा गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'विपद्पूर्वको परिवार अभिलेख र जीपीएस फोटो प्रमाणमा आधारित बैंक किस्ताले राहतको गति नरोकी नक्कली दाबी समाप्त पार्छ ।',
    },
    rubric: [
      ['Exposes post-disaster artificial kitchen splitting inflating housing claims', 'विपद्पछि अनुदानका लागि कागजी परिवार टुक्र्याउने समस्या देखाएको'],
      ['Pairs pre-disaster vital baselines + geo-tagged photos + NIN bank tranches', 'विपद्पूर्व अभिलेख, जीपीएस फोटो र परिचयपत्रसम्बद्ध बैंक किस्ता सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4227',
    subject: 'Public Enterprise Oversight',
    marks: 10,
    sourceTitle: 'Annual Review of Public Enterprises (PEs) & Subsidy Controls',
    sourcePath: FIN_PDF,
    en: {
      title: 'Auditing State-Owned Enterprise (SOE) Executive Perks, Fleet Abuse & Hidden Subsidies',
      question:
        'Many loss-making Nepali Public Enterprises survive purely on annual federal loans/equity injections while granting generous staff bonuses, luxury board vehicles, and bloated idle payrolls. Design a tough Ministry of Finance fiscal-discipline regime for SOEs.',
      introduction:
        'Soft budget constraints turn public utilities and corporations into political employment garages draining taxpayers yearly.',
      sections: [
        [
          '1. Moral Hazard in Chronic Loss-Makers',
          '**Privatized Perks, Socialized Losses**: Unprofitable SOEs book inflated asset revaluations or treat Treasury bailout loans as free grants while avoiding statutory AG audits for 3–5 years.',
        ],
        [
          '2. Binding MoF Performance & Austerity Regime',
          'Prohibit **All Staff Bonuses, Incentive Allowances & New Non-Utility SUV Purchases** in any SOE carrying negative retained earnings or >1 year overdue statutory audits.',
          'Tie Treasury equity/loan injections strictly to **Public Service Obligation (PSO) Transparent Contracts** separating social rural subsidies from commercial inefficiency.',
          'Mandate quarterly **NFRS Financial & Contingent-Liability Reporting** into MoF’s Public Enterprise Dashboard with automatic board removal on missed audit deadlines.',
        ],
      ],
      conclusion:
        'Enforcing hard budget constraints, timely NFRS audits, and strict austerity on loss-making boards halts quiet taxpayer bleeding across Nepal’s SOEs.',
    },
    ne: {
      title: 'घाटामा गएका सार्वजनिक संस्थान (SOEs) को कार्यकारी सुविधा, सवारी अपव्यय र अनुदान नियमन',
      question:
        'सञ्चालन घाटामा रही राज्यकोषको ऋण र पुँजीमा टिकेका धेरै सार्वजनिक संस्थानले कर्मचारी बोनस, विलासी गाडी र अनावश्यक दरबन्दी बढाउँदै वर्षौँसम्म लेखापरीक्षण नगराउने प्रवृत्ति छ । अर्थ मन्त्रालयको कडा वित्तीय अनुशासन ढाँचा प्रस्तुत गर्नुहोस् ।',
      introduction:
        'घाटा भए पनि सरकारबाट सजिलै अनुदान पाइने ‘सफ्ट बजेट कन्स्ट्रेन्ट’ ले संस्थानहरूलाई राजनीतिक भर्ती केन्द्र र सुविधाभोगी थलो बनाएको छ ।',
      sections: [
        [
          '१. घाटामा जाने संस्थानको नैतिक जोखिम',
          '**सुविधा निजी, घाटा सरकारी**: सञ्चित नोक्सानीमा हुँदाहुँदै बोनस बाँड्ने, सवारी साधन किन्ने र ३–५ वर्षसम्म वार्षिक साधारणसभा तथा लेखापरीक्षण रोक्ने बेथिति छ ।',
        ],
        [
          '२. बाध्यकारी कार्यसम्पादन र मितव्ययिता नियम',
          'सञ्चित घाटा वा १ वर्षभन्दा बढी लेखापरीक्षण बाँकी रहेका संस्थानमा **सबै बोनस, प्रोत्साहन भत्ता र नयाँ सवारी खरिद स्वतः प्रतिबन्ध** लगाउनुपर्छ ।',
          'सरकारी पुँजी वा ऋणलाई **स्पष्ट ‘सार्वजनिक सेवा दायित्व (PSO) करार’** सँग मात्र जोडी व्यावसायिक असफलतामा बेलआउट रोक्नुपर्छ ।',
          'त्रैमासिक **NFRS वित्तीय प्रतिवेदन** अनिवार्य गरी समयमा अडिट नगराउने सञ्चालक समिति स्वतः बर्खास्त हुने नियम राख्नुपर्छ ।',
        ],
      ],
      conclusion:
        'घाटामा बोनस/सवारी निषेध, PSO करार स्पष्टता र समयबद्ध NFRS लेखापरीक्षणले सार्वजनिक संस्थानमाथिको करदाता बोझ नियन्त्रण गर्छ ।',
    },
    rubric: [
      ['Links soft budget bailouts and overdue 3-5 yr audits to perk abuse', 'सजिलो बेलआउट र ढिलो लेखापरीक्षणले बोनस–सुविधा दुरुपयोग भएको देखाएको'],
      ['Proposes automatic bonus/SUV bans on loss-makers + PSO contracts + NFRS KPIs', 'घाटामा बोनस/गाडी निषेध, PSO करार र NFRS समयसीमा सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4228',
    subject: 'Institutional Cost Accounting',
    marks: 5,
    sourceTitle: 'Costing Public Higher Education & Autonomous Boards',
    sourcePath: SO_PDF,
    en: {
      title: 'Implementing Activity-Based Costing (ABC) Across Public Universities & Autonomous Boards',
      question:
        'Public universities, hospitals, and statutory boards lobby ministries annually for bigger lump-sum block grants without knowing the true per-student or per-patient unit cost of their programs. Explain how Activity-Based Costing (ABC) reforms grant allocation.',
      introduction:
        'Lump-sum incremental block grants reward bloated administrative overheads rather than teaching hours, lab quality, or clinical throughput.',
      sections: [
        [
          '1. Blindness of Historical Block Grants',
          '**Hidden Overhead Cross-Subsidies**: Engineering tuition and hospital diagnostics often cross-subsidize idle non-teaching staff payrolls while starving laboratory consumables.',
        ],
        [
          '2. Unit-Costing & Formula Grants',
          'Require public universities (UGC) and autonomous hospital boards to adopt **Activity-Based Costing (ABC)** tracking actual cost drivers (faculty contact hours, lab reagents, facility depreciation per graduate/patient).',
          'Transition UGC grants toward **Normative Per-Student Unit-Cost Funding** weighted by laboratory intensity and graduation timeliness.',
        ],
      ],
      conclusion:
        'Activity-Based Costing exposes bloated administrative overhead and shifts autonomous grants toward measurable teaching and clinical output.',
    },
    ne: {
      title: 'सार्वजनिक विश्वविद्यालय र स्वायत्त निकायमा गतिविधि–आधारित लागत लेखा (Activity-Based Costing)',
      question:
        'सरकारी विश्वविद्यालय र स्वायत्त बोर्डहरूले प्रति–विद्यार्थी वा प्रति–बिरामी वास्तविक एकाइ लागत ननिकाली बर्सेनि एकमुष्ट अनुदान माग्ने गर्छन् । गतिविधि–आधारित लागत लेखा (ABC) ले अनुदान बाँडफाँड कसरी वैज्ञानिक बनाउँछ ?',
      introduction:
        'विगतको खर्चमा निश्चित प्रतिशत बढाएर दिइने एकमुष्ट अनुदानले प्रशासनिक बोझ लुकाउने र वास्तविक पठनपाठन वा प्रयोगशाला गुणस्तर उपेक्षा गर्ने गर्छ ।',
      sections: [
        [
          '१. एकमुष्ट अनुदानको कमजोरी',
          '**अदृश्य प्रशासनिक बोझ**: प्राविधिक शुल्क वा अस्पताल आम्दानीले अनावश्यक गैर–प्राज्ञिक/प्रशासनिक तलब धान्ने तर प्रयोगशाला र सामग्रीमा बजेट नपुग्ने अवस्था छ ।',
        ],
        [
          '२. एकाइ लागत र सूत्र–आधारित अनुदान',
          'विश्वविद्यालय अनुदान आयोग र स्वायत्त अस्पतालमा **गतिविधि–आधारित लागत लेखा (ABC)** लागू गरी कक्षा घण्टा, ल्याब सामग्री र मर्मतका आधारमा प्रति–विद्यार्थी वास्तविक लागत निकाल्नुपर्छ ।',
          'तदनुसार उत्तीर्ण दर र प्राविधिक भारका आधारमा **मानक प्रति–विद्यार्थी सूत्र अनुदान** वितरण गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'गतिविधि–आधारित लागत लेखाले प्रशासनिक अपव्यय छर्लङ्ग पार्दै स्वायत्त निकायको बजेटलाई प्रत्यक्ष सेवा र शैक्षिक नतिजासँग जोड्छ ।',
    },
    rubric: [
      ['Critiques incremental lump-sum grants hiding bloated non-teaching payrolls', 'एकमुष्ट अनुदानले प्रशासनिक तलब बोझ लुकाउने कमजोरी देखाएको'],
      ['Proposes ABC unit-costing driving normative per-student/patient UGC grants', 'ABC एकाइ लागत लेखा र सूत्र–आधारित अनुदान वितरण सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4229',
    subject: 'Digital Treasury Security',
    marks: 5,
    sourceTitle: 'TSA / CGAS / SuTRA Internal Control & e-Token Integrity',
    sourcePath: GG_PDF,
    en: {
      title: 'Stopping Digital Token (*Dongle*) & Password Sharing in TSA, CGAS & SuTRA Payments',
      question:
        'In many busy district and municipal offices, the Head of Office or Accounts Chief hands their hardware Digital Signature *Dongle* and password to a junior computer operator to batch-approve *SuTRA* cheques. Diagnose the legal and fraud risks and enforce maker-checker integrity.',
      introduction:
        'Sharing cryptographic payment tokens recreates physical blank-check signing inside modern e-treasury systems—nullifying dual authorization.',
      sections: [
        [
          '1. Fatal Governance & Legal Risks',
          '**Bypassed Maker–Checker**: One operator armed with both tokens can divert vendor EFTs to ghost bank accounts—and under the Electronic Transactions Act, the token owner bears full personal criminal and *Beruju* liability.',
        ],
        [
          '2. Enforcing Non-Delegable Digital Custody',
          'Require **Biometric / Mobile Out-of-Band OTP Two-Factor Confirmation** on top of USB e-tokens inside CGAS and SuTRA for every EFT batch release.',
          'Audit **IP-Log Timestamp Proximity** (flagging maker and checker approvals fired from the same PC within 30 seconds) and penalize token delegation strictly as misconduct.',
        ],
      ],
      conclusion:
        'Mobile OTP co-confirmation and same-PC timestamp audits restore true two-person security over electronic public treasuries.',
    },
    ne: {
      title: 'TSA, CGAS र SuTRA भुक्तानीमा डिजिटल टोकन (Dongle) र पासवर्ड साझेदारीको जोखिम नियन्त्रण',
      question:
        'कार्यालय प्रमुख र लेखाप्रमुखले कार्यव्यस्तताको बहानामा आफ्नो डिजिटल हस्ताक्षर डङ्गल र पासवर्ड सहायक अपरेटरलाई नै बुझाएर भुक्तानी स्वीकृत गराउने जोखिमपूर्ण अभ्यास देखिएको छ । यसका कानुनी जोखिम र नियन्त्रण उपाय लेख्नुहोस् ।',
      introduction:
        'डिजिटल टोकन अरूलाई दिनु भनेको खाली चेकमा सही गरेर छोड्नु जस्तै हो, जसले आधुनिक विद्युतीय कोष प्रणालीको दोहोरो जाँच (Maker-Checker) ध्वस्त पार्छ ।',
      sections: [
        [
          '१. गम्भीर वित्तीय र कानुनी जोखिम',
          '**नक्कली भुक्तानी र व्यक्तिगत दायित्व**: एउटै व्यक्तिले दुवै टोकन चलाउँदा नक्कली खातामा पैसा सार्न सकिन्छ र विद्युतीय कारोबार ऐनअनुसार टोकनधनी नै व्यक्तिगत रूपमा दोषी ठहरिन्छ ।',
        ],
        [
          '२. टोकन सुरक्षा र प्रणालीगत नियन्त्रण',
          'CGAS र SuTRA मा यूएसबी टोकनका अतिरिक्त सम्बन्धित अधिकारीको निजी मोबाइलमा **बायोमेट्रिक/ओटीपी दोहोरो प्रमाणीकरण** अनिवार्य गर्नुपर्छ ।',
          'एउटै कम्प्युटर र आईपीबाट ३० सेकेन्डभित्रै मेकर–चेकर स्वीकृति भए **प्रणालीगत अलर्ट र विभागीय कारबाही** हुने व्यवस्था गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'मोबाइल ओटीपी सह–प्रमाणीकरण र एउटै आईपी टाइमस्ट्याम्प निगरानीले विद्युतीय भुक्तानीमा दोहोरो नियन्त्रणको मर्म जोगाउँछ ।',
    },
    rubric: [
      ['Equates token sharing to blank-check signing breaking Maker-Checker security', 'टोकन साझेदारीले मेकर–चेकर सुरक्षा भत्काउने र टोकनधनी फस्ने देखाएको'],
      ['Proposes out-of-band mobile OTP + same-PC IP/timestamp anomaly alerts', 'मोबाइल ओटीपी र एउटै पीसी/आईपी टाइमस्ट्याम्प अलर्ट सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4230',
    subject: 'Deposit & Escrow Management',
    marks: 5,
    sourceTitle: 'Financial Procedures Act — Unclaimed *Dharauti* (Deposits)',
    sourcePath: FIN_PDF,
    en: {
      title: 'Clearing Aged Judicial, Police & Customs Security Deposits (*Dharauti*) Past Statutory Limits',
      question:
        'Billions sit stagnant inside fragmented *Dharauti* deposit accounts across courts, CDO offices, and customs checkpoints long after cases ended or statutory forfeiture deadlines expired. Outline a systematic clearance SOP.',
      introduction:
        'Untracked decade-old bail and procurement *Dharauti* balances distort true public liabilities and tempt accounting misappropriation.',
      sections: [
        [
          '1. Causes of Deposit Stagnation',
          '**Disconnected Case Records**: Courts close verdicts or contractors abandon works without notifying *Dharauti* ledger clerks to refund or sweep deposits to *Sanchit Kosh*.',
        ],
        [
          '2. Automated Aging & Sweep SOP',
          'Tag every *Dharauti* receipt inside CGAS/SuTRA with its **Case/Contract ID & Statutory Expiry Date**, generating automatic 6-month aging alerts.',
          'Publish annual **Public Unclaimed Deposit Notices** giving 35 days for lawful claims before automatically sweeping lapsed balances into Consolidated Revenue (*Rajaswa*).',
        ],
      ],
      conclusion:
        'Case-linked *Dharauti* expiry tagging and automated revenue sweeps clear stagnant deposits cleanly within statutory law.',
    },
    ne: {
      title: 'म्याद नाघेका अदालत, प्रशासन र भन्सार धरौटी (Dharauti) हिसाब सफाइ र राजस्व दाखिला कार्यविधि',
      question:
        'मुद्दा फैसला भइसक्दा वा कानुनी म्याद नाघ्दा पनि अदालत, प्रशासन र भन्सारका धरौटी खातामा अर्बौँ रकम वर्षौँदेखि थन्किएर बसेको छ । व्यवस्थित फर्छ्यौट र राजस्व सार्ने कार्यविधि लेख्नुहोस् ।',
      introduction:
        'पुराना धरौटी अभिलेख अद्यावधिक नहुँदा राज्यको वास्तविक दायित्व नखुल्ने र निष्क्रिय रकममा अनियमितताको जोखिम रहने गरेको छ ।',
      sections: [
        [
          '१. धरौटी थुप्रिनुका कारण',
          '**मुद्दा र लेखाबीच विच्छेद**: फैसला वा ठेक्का टुङ्गिए पनि सम्बन्धित फाँटले लेखा शाखालाई सूचना नदिँदा धरौटी फिर्ता वा सदर स्याहा हुँदैन ।',
        ],
        [
          '२. उमेर वर्गीकरण र राजस्व दाखिला SOP',
          'CGAS र SuTRA मा प्रत्येक धरौटी रसिदलाई **मुद्दा/ठेक्का नम्बर र कानुनी म्याद मिति** सँग जोडी ६ महिने अलर्ट प्रणाली राख्नुपर्छ ।',
          'म्याद नाघेका धरौटीमा ३५ दिने सार्वजनिक सूचना निकाली दाबी नआएमा नियमअनुसार **सञ्चित कोष (राजस्व) मा स्वतः सार्ने** अभियान चलाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'मुद्दा नम्बरसम्बद्ध म्याद ट्र्याकिङ र आवधिक सार्वजनिक सूचनामार्फत राजस्व दाखिले पुराना धरौटी बेरुजु शून्य पार्छ ।',
    },
    rubric: [
      ['Links disconnected court/contract records to idle aged Dharauti risk', 'फैसला र लेखा विच्छेदले पुराना धरौटी थुप्रने जोखिम देखाएको'],
      ['Proposes CGAS expiry-tagging + 35-day notices + statutory revenue sweeps', 'CGAS म्याद ट्यागिङ, ३५ दिने सूचना र राजस्व दाखिला सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4231',
    subject: 'PPP Fiscal Risk',
    marks: 5,
    sourceTitle: 'Public-Private Partnership and Investment Act 2075',
    sourcePath: FIN_PDF,
    en: {
      title: 'Assessing Hidden Fiscal Risks in Provincial & Municipal PPP Minimum-Revenue Guarantees',
      question:
        'Eager to cut ribbon on cable cars, waste-to-energy plants, and bus terminals, provincial and municipal bodies sign PPP concessions promising Minimum Traffic Guarantees or free land without modeling fiscal risk. How should MoF/PDMO vet subnational PPPs?',
      introduction:
        'Off-budget PPP demand guarantees behave like invisible sovereign debt—triggered abruptly during recessions or tourist downturns.',
      sections: [
        [
          '1. Subnational PPP Traps',
          '**Optimism Bias**: Over-optimistic ridership projections leave cities paying heavy annual cash shortfalls to private concessionaires for 20 years.',
        ],
        [
          '2. Mandatory Fiscal Risk Vetting',
          'Require **Independent Value-for-Money (VfM) & Stress-Tested Contingent Liability Appraisal** vetted by MoF’s PPP Unit / PDMO before any provincial or local body signs minimum-revenue or viability-gap guarantees.',
          'Disclose maximum aggregate annual PPP guarantee payouts inside **Fiscal Strategy Papers** capped safely within municipal debt limits.',
        ],
      ],
      conclusion:
        'Mandatory Value-for-Money screening and capped contingent liability disclosures prevent ill-designed PPPs from bankrupting future mayors.',
    },
    ne: {
      title: 'प्रदेश र पालिकाका पीपीपी (PPP) आयोजनामा लुकेको न्यूनतम–आम्दानी जमानत जोखिम मूल्याङ्कन',
      question:
        'बसपार्क, केबलकार वा फोहोर प्रशोधनका पीपीपी सम्झौता गर्दा प्रदेश र स्थानीय तहले जोखिम विश्लेषणबिनै न्यूनतम यात्रु/आम्दानी ग्यारेन्टी दिँदा भविष्यमा ठूलो वित्तीय भार पर्ने खतरा छ । अर्थ मन्त्रालय/PDMO ले कसरी परीक्षण गर्नुपर्छ ?',
      introduction:
        'बजेटबाहिर दिइने पीपीपी जमानतहरू अदृश्य ऋण जस्तै हुन्, जसले अनुमानित प्रयोगकर्ता नपुग्दा पालिकाको कोषबाट वर्षौँसम्म क्षतिपूर्ति तिर्न बाध्य पार्छ ।',
      sections: [
        [
          '१. स्थानीय पीपीपीका पासो',
          '**अति–आशावादी अनुमान**: वास्तविक अध्ययनबिनै उच्च यात्रु संख्या मानेर ठेक्का दिँदा पछि २० वर्षसम्म निजी कम्पनीलाई घाटा पूर्ति तिर्नुपर्ने जोखिम रहन्छ ।',
        ],
        [
          '२. अनिवार्य वित्तीय जोखिम परीक्षण',
          'कुनै पनि प्रदेश वा पालिकाले न्यूनतम आम्दानी ग्यारेन्टी दिनुअघि **स्वतन्त्र Value-for-Money (VfM) र स्ट्रेस–टेस्ट परीक्षण** अर्थ मन्त्रालय/PDMO बाट स्वीकृत गराउनुपर्छ ।',
          'पीपीपीको कुल सम्भावित दायित्वलाई वार्षिक वित्तीय रणनीति पत्रमा खुलाई स्थानीय ऋण सीमाभित्र कडा नियन्त्रण राख्नुपर्छ ।',
        ],
      ],
      conclusion:
        'स्वतन्त्र VfM परीक्षण र आकस्मिक दायित्वको पारदर्शी सीमाले हचुवा पीपीपी सम्झौताबाट भावी स्थानीय सरकारलाई जोगाउँछ ।',
    },
    rubric: [
      ['Equates unvetted ridership guarantees to hidden multi-decade off-budget debt', 'अति–आशावादी न्यूनतम ग्यारेन्टीलाई अदृश्य ऋण भारसँग तुलना गरेको'],
      ['Mandates PDMO/MoF stress-tested VfM appraisal + capped fiscal disclosures', 'स्वतन्त्र VfM स्ट्रेस–टेस्ट र आकस्मिक दायित्व सीमा सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4232',
    subject: 'Treasury Rationalization',
    marks: 5,
    sourceTitle: 'Dissolved Agencies & Dormant Bank Account Consolidation',
    sourcePath: FIN_PDF,
    en: {
      title: 'Closing Dormant Bank Accounts of Dissolved DDCs, Committees & Legacy Project Boards',
      question:
        'Years after the transition to federalism dissolved District Development Committees (DDCs) and various temporary boards, hundreds of dormant commercial bank accounts still hold untracked balances. Outline a statutory closure audit.',
      introduction:
        'Orphaned legacy bank accounts outside Treasury Single Account oversight invite silent bank-charge erosion, unrecorded interest, and unauthorized withdrawals.',
      sections: [
        [
          '1. Orphaned Cash Pools',
          '**Unreconciled Transition Tails**: Merging offices frequently forget closing small project-specific commercial accounts opened decades ago under defunct district committees.',
        ],
        [
          '2. NRB–FCGO Account Sweep Protocol',
          'Direct Nepal Rastra Bank to run a **TIN/PAN-Wide Commercial Bank Sweep** matching every account bearing government/DDC/committee titles without active TSA authorization.',
          'Freeze dormant accounts automatically, transfer residual cash to the lawful successor tier’s Consolidated Fund, and publish a closed-account *Barabujharath* register.',
        ],
      ],
      conclusion:
        'An NRB-led commercial bank scan and forced TSA consolidation closes legacy dormant accounts permanently.',
    },
    ne: {
      title: 'खारेज भएका जिविस र पुराना समितिका निष्क्रिय बैंक खाता बन्द गरी कोष एकीकरण गर्ने कार्यविधि',
      question:
        'सङ्घीयतापछि जिल्ला विकास समिति र अस्थायी बोर्डहरू खारेज भएको वर्षौँ बित्दा पनि तिनका नाममा रहेका सयौँ वाणिज्य बैंक खाता र मौज्दात अझै बन्द भएका छैनन् । कानुनी बन्द लेखापरीक्षण कार्यविधि लेख्नुहोस् ।',
      introduction:
        'एकल कोष प्रणालीबाहिर छरिएका पुराना निष्क्रिय खाताहरूमा बैंक शुल्क काटिने, ब्याज हिसाब नआउने र अनधिकृत निकासा हुने जोखिम कायम रहन्छ ।',
      sections: [
        [
          '१. अलपत्र कोषको जोखिम',
          '**हस्तान्तरणका छुटेका पुच्छर**: गाभिएका वा खारेज भएका कार्यालयका पुराना आयोजना खाता समयमा बन्द नगरी छोड्ने लापरबाही देखिन्छ ।',
        ],
        [
          '२. राष्ट्र बैंक–महालेखा कोष एकीकरण कार्यविधि',
          'नेपाल राष्ट्र बैंकमार्फत सरकारी/जिविस नाम र प्यान जोडिएका सबै **वाणिज्य बैंक खाताको एकीकृत स्क्यान (Sweep)** गर्नुपर्छ ।',
          'सञ्चित कोषबाहिरका निष्क्रिय खाता स्वतः रोक्का गरी मौज्दात उत्तराधिकारी तहको कोषमा सारेर बन्द प्रमाणपत्र अभिलेख राख्नुपर्छ ।',
        ],
      ],
      conclusion:
        'राष्ट्र बैंकको व्यापक खाता स्क्यान र सञ्चित कोषमा अनिवार्य स्थानान्तरणले पुराना अलपत्र सरकारी खाताको जोखिम सधैँका लागि मेटाउँछ ।',
    },
    rubric: [
      ['Notes post-federalism orphaned DDC/project commercial bank accounts outside TSA', 'जिविस र पुराना समितिका टीएसएबाहिरका निष्क्रिय खाताको जोखिम देखाएको'],
      ['Proposes NRB TIN/PAN bank-wide scan + freeze & successor TSA sweep', 'राष्ट्र बैंक खाता स्क्यान र उत्तराधिकारी कोषमा स्थानान्तरण सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4233',
    subject: 'Welfare Grant Auditing',
    marks: 5,
    sourceTitle: 'Social Welfare Grants & Institutional Care Home Audits',
    sourcePath: CONST_PDF,
    en: {
      title: 'Auditing Grants to Senior Homes, Orphanages & Shelter NGOs Without Overhead Abuse',
      question:
        'Federal and municipal governments disburse grants to private old-age homes, children’s shelters, and disability NGOs—some inflating resident counts or charging up to 40% administrative overheads. How should grant audits ensure resident dignity?',
      introduction:
        'Vulnerable residents inside poorly audited private shelters face exploitation if public subsidies flow unverified to board organizers.',
      sections: [
        [
          '1. Fraud Risks in Care-Home Grants',
          '**Ghost Inmates & Overhead Skimming**: Some shelters pad bed counts ahead of inspection visits or divert food budgets into organizer salaries and vehicles.',
        ],
        [
          '2. Resident-First Grant Conditions',
          'Link grants strictly to **Biometric/Civil-Registered Resident Counts, Minimum Nutrition/Caregiver Standards & Max 12% Admin Overhead Caps**.',
          'Conduct unannounced quarterly **Combined Financial + Physical Welfare Inspections** checking actual pantry stocks, medical logs, and resident bank accounts.',
        ],
      ],
      conclusion:
        'Surprise pantry/medical inspections paired with 12% overhead caps protect both public grant money and vulnerable shelter residents.',
    },
    ne: {
      title: 'वृद्धाश्रम, बालगृह र आश्रय गैरसरकारी संस्थाका अनुदानको लेखापरीक्षण र प्रशासनिक खर्च नियन्त्रण',
      question:
        'सरकारी तथा स्थानीय निकायले वृद्धाश्रम, बालगृह र आश्रय संस्थालाई दिने अनुदानमा आश्रितको संख्या बढाएर देखाउने र ४०% सम्म प्रशासनिक खर्च काट्ने अनियमितता रोक्न कस्तो लेखापरीक्षण मापदण्ड चाहिन्छ ?',
      introduction:
        'असहाय बालबालिका र ज्येष्ठ नागरिकका नाममा आउने अनुदानको दुरुपयोग रोक्न कागजी बिल मात्र होइन, वास्तविक सेवा र पोषणको निरीक्षण अनिवार्य हुन्छ ।',
      sections: [
        [
          '१. आश्रय अनुदानका अनियमितता',
          '**नक्कली आश्रित र प्रशासनिक अपव्यय**: अनुगमन आउने बेलामा मात्र मान्छे जम्मा पारेर संख्या देखाउने र खाद्यान्नको बजेट तलब–गाडीमा खर्च गर्ने प्रवृत्ति छ ।',
        ],
        [
          '२. आश्रित–प्रथम अनुदान र छड्के जाँच',
          'अनुदानलाई **पञ्जीकृत वास्तविक आश्रित संख्या, न्यूनतम पोषण/हेराचाह मापदण्ड र अधिकतम १२% प्रशासनिक खर्च सीमा** मा बाँध्नुपर्छ ।',
          'त्रैमासिक रूपमा **अघोषित छड्के भौतिक र वित्तीय निरीक्षण** गरी भान्साको मौज्दात, स्वास्थ्य अभिलेख र आश्रितको अवस्था जाँच्नुपर्छ ।',
        ],
      ],
      conclusion:
        '१२% प्रशासनिक सीमा र अघोषित भौतिक–भान्सा निरीक्षणले सरकारी अनुदानको सदुपयोगसँगै आश्रितहरूको सम्मानजनक हेरचाह सुनिश्चित गर्छ ।',
    },
    rubric: [
      ['Exposes resident-headcount padding and 40% admin skimming in shelter grants', 'नक्कली आश्रित संख्या र उच्च प्रशासनिक कटौतीको दुरुपयोग देखाएको'],
      ['Mandates 12% overhead caps + surprise physical pantry/medical inspections', '१२% प्रशासनिक सीमा र छड्के भौतिक/भान्सा निरीक्षण सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4234',
    subject: 'Budget–Execution Alignment',
    marks: 5,
    sourceTitle: 'LMBIS Financial vs Physical Progress Reconciliation',
    sourcePath: FIN_PDF,
    en: {
      title: 'Preventing "90% Money Spent, 35% Work Done": Reconciling Financial & Physical Progress in LMBIS',
      question:
        'Spending offices routinely report 95% financial utilization by releasing heavy mobilization advances and buying stockpiled pipes while physical construction stands barely 40% done. How should quarterly LMBIS reviews enforce alignment?',
      introduction:
        'Treating mobilization advances and stockpiled un-laid materials as "development progress" deceives Parliament and masks stalled projects.',
      sections: [
        [
          '1. Optical Illusion of Advance-Driven Spending',
          '**Advance-Heavy Financial Reporting**: Releasing 20% mobilization advances in May inflates financial spend rates overnight while zero earthwork moves on site.',
        ],
        [
          '2. Milestone-Linked Reconciliation Rules',
          'Separate **Mobilization Advances (*Peski*) & Material Inventory** strictly from **Net Measured Work-In-Place (*Naapi*)** inside LMBIS progress dashboards.',
          'Gate Q3/Q4 treasury releases on **Geo-Tagged Site Verification Photos** confirming physical–financial divergence stays below 15%.',
        ],
      ],
      conclusion:
        'Excluding unadjusted advances from progress scores and gating releases behind geo-tagged site verification ends optical budget padding.',
    },
    ne: {
      title: '‘वित्तीय खर्च ९०%, भौतिक प्रगति ३५%’ विसङ्गति अन्त्य: LMBIS मा वित्तीय–भौतिक प्रगति मिलान',
      question:
        'ठेकेदारलाई ठूला पेस्की र सामग्री खरिदमै बजेट खर्च देखाएर कागजमा ९५% वित्तीय प्रगति पुर्‍याउने तर फिल्डमा ४०% पनि काम नहुने विसङ्गति कसरी रोक्ने ?',
      introduction:
        'पेश्की निकासा र थन्किएको सामग्रीलाई नै विकास प्रगति मान्ने लेखा–प्रतिवेदन शैलीले संसद र नागरिकलाई भ्रमित पार्दै आयोजना अलपत्र पार्छ ।',
      sections: [
        [
          '१. पेस्की–आधारित भ्रामक प्रगति',
          '**नापीबिनाको खर्च अंक**: वैशाख–जेठमा २०% मोबिलाइजेसन पेस्की दिएर कागजी खर्च बढे पनि साइटमा काम नहुने समस्या छ ।',
        ],
        [
          '२. माइलस्टोन–सम्बद्ध मिलान नियम',
          'LMBIS ड्यासबोर्डमा **असमायोजित पेस्की र सामग्री मौज्दातलाई वास्तविक नापी–प्रमाणित भौतिक कार्य (Work-in-Place) बाट अलग** राख्नुपर्छ ।',
          'तेस्रो र चौथो त्रैमासिक निकासाअघि **जीपीएस–ट्याग्ड स्थलगत फोटो** भिडाई वित्तीय र भौतिक प्रगति अन्तर १५% भन्दा कम हुनुपर्ने नियम लगाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'असमायोजित पेस्कीलाई प्रगतिबाट हटाउने र जीपीएस–फोटो प्रमाणीकरण जोड्नाले कागजी वित्तीय प्रगतिको भ्रम समाप्त हुन्छ ।',
    },
    rubric: [
      ['Distinguishes Peski mobilization advances from measured physical work-in-place', 'पेस्की र वास्तविक नापी कार्यबीचको भ्रामक अन्तर स्पष्ट पारेको'],
      ['Proposes LMBIS exclusion of unadjusted advances + geo-tagged Q3/Q4 gates', 'असमायोजित पेस्की अलग राख्ने र जीपीएस फोटो निकासा सर्त सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4235',
    subject: 'Public Debt Operations',
    marks: 5,
    sourceTitle: 'Public Debt Management Act 2079 — Retail Citizen Bonds',
    sourcePath: FIN_PDF,
    en: {
      title: 'Digitizing Retail Citizen Savings Bonds (*Nagarik Bachatpatra*) via PDMO & MeroShare Rails',
      question:
        'Although domestic public debt has expanded rapidly, Nepal’s sovereign bonds sit largely in commercial banks while ordinary citizens and migrants miss safe high-yield *Nagarik Bachatpatra* due to archaic paper forms. How can PDMO democratize retail bonds?',
      introduction:
        'Digital dematerialized citizen savings bonds channel remittance and household savings safely out of speculative land plots into sovereign infrastructure.',
      sections: [
        [
          '1. Paper Friction in Retail Debt',
          '**Bank Queue Barriers**: Printing physical paper bond certificates at NRB branches shuts out rural savers and overseas workers who buy IPO shares seamlessly via *MeroShare* in 10 seconds.',
        ],
        [
          '2. Dematerialized Retail Bond Platform',
          'Integrate PDMO’s **Domestic Debt Portal directly with CDSC/MeroShare & ConnectIPS**, letting any Nepali buy dematerialized *Nagarik/Vaideshik Rojgar Bachatpatra* starting NPR 5,000 online.',
          'Enable instant secondary liquidity pledges so retail holders can borrow against sovereign bonds digitally without breaking maturity.',
        ],
      ],
      conclusion:
        'Integrating *Nagarik Bachatpatra* onto *MeroShare* digital rails turns ordinary household and migrant savings into low-cost sovereign development capital.',
    },
    ne: {
      title: 'नागरिक बचतपत्र र वैदेशिक रोजगार बचतपत्रको डिजिटलाइजेसन: PDMO र मेरोसेयर आबद्धता',
      question:
        'आन्तरिक ऋण मुख्यतः वाणिज्य बैंकमा सीमित रहँदा सर्वसाधारण र प्रवासी श्रमिक कागजी झन्झटका कारण सुरक्षित सरकारी बचतपत्रबाट वञ्चित छन् । PDMO ले खुद्रा सरकारी ऋणपत्र कसरी सर्वसुलभ बनाउने ?',
      introduction:
        'मेरोसेयरबाट १० सेकेन्डमा आईपीओ भर्न बानी परेका नेपालीलाई कागजी फाराम भरेर राष्ट्र बैंकको लाइनमा उभ्याउँदा नागरिक बचतपत्र लोकप्रिय हुन सकेको छैन ।',
      sections: [
        [
          '१. कागजी प्रणालीका अवरोध',
          '**शाखा र प्रमाणपत्रको झन्झट**: भौतिक प्रमाणपत्र र सीमित बैंक काउन्टरका कारण ग्रामीण बचतकर्ता तथा विदेशका श्रमिकले सहजै सरकारी ऋणपत्र किन्न पाउँदैनन् ।',
        ],
        [
          '२. अभौतिक (Dematerialized) खुद्रा ऋणपत्र मोडल',
          'सार्वजनिक ऋण व्यवस्थापन कार्यालय (PDMO) लाई **CDSC/मेरोसेयर र कनेक्ट–आइपिएस** सँग जोडी ५ हजारदेखि अनलाइनमै अभौतिक बचतपत्र किन्ने व्यवस्था गर्नुपर्छ ।',
          'बचतपत्रलाई डिजिटल धितो राखी आवश्यकता पर्दा सस्तो ब्याजमा तरलता निकाल्न मिल्ने सुविधा दिनुपर्छ ।',
        ],
      ],
      conclusion:
        'मेरोसेयर र डिजिटल वालेटमा नागरिक बचतपत्र जोड्दा घरपरिवार र रेमिट्यान्सको बचत सस्तो र सुरक्षित राष्ट्रिय विकास पुँजीमा परिणत हुन्छ ।',
    },
    rubric: [
      ['Contrasts instant MeroShare IPO ease against archaic paper Bachatpatra forms', 'मेरोसेयर सहजता बनाम कागजी बचतपत्र फारामको असुविधा देखाएको'],
      ['Proposes PDMO–CDSC/MeroShare integration + digital bond-collateral liquidity', 'PDMO–मेरोसेयर आबद्धता र डिजिटल धितो तरलता सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4236',
    subject: 'In-Kind Aid Accounting',
    marks: 5,
    sourceTitle: 'Accounting for Non-Monetary Foreign & Disaster Donations',
    sourcePath: FIN_PDF,
    en: {
      title: 'Recording & Auditing Donated In-Kind Medical Equipment & Relief Goods Without *Beruju*',
      question:
        'During pandemics or earthquakes, donors and diaspora groups hand over millions in ventilators, ambulances, and relief tents directly to hospitals or *Palikas*—bypassing cash treasuries and creating severe *Jinsi* and audit gaps. Outline proper accounting SOPs.',
      introduction:
        'Unrecorded donated assets invite stealth misappropriation, missed customs exemptions, and unbudgeted repair liabilities.',
      sections: [
        [
          '1. In-Kind Accounting Blind Spots',
          '**Missing *Dakhila* & Valuation**: Receiving hospital directors accept equipment informally on stage without entering PAMS asset ledgers or recording fair market values.',
        ],
        [
          '2. Mandatory Valuation & Disclosure SOP',
          'Require **48-Hour Mandatory *Jinsi Dakhila* Entry inside PAMS** for every donated good using invoice value or 3-member valuation committee estimates.',
          'Disclose all **Non-Cash In-Kind Grants** separately in NPSAS financial statement notes alongside lifecycle maintenance budgets before accepting complex medical hardware.',
        ],
      ],
      conclusion:
        'Mandatory 48-hour *PAMS* valuation entries turn informal stage donations into accountable public assets.',
    },
    ne: {
      title: 'वस्तुगत वैदेशिक तथा दातृ सहयोग (In-Kind Donations) को जिन्सी मूल्याङ्कन र बेरुजुरहित लेखा',
      question:
        'महामारी वा विपद्का बेला दाता र प्रवासी संघसंस्थाले सिधै अस्पताल वा पालिकालाई भेन्टिलेटर, एम्बुलेन्स र राहत सामग्री दिँदा कोष तथा जिन्सी अभिलेखमा नचढी बेरुजु आउने गर्छ । उचित लेखा कार्यविधि लेख्नुहोस् ।',
      introduction:
        'मञ्चबाट औपचारिक हस्तान्तरण मात्र गरी जिन्सी खातामा नचढाउँदा दानमा आएका सामग्री हराउने, भन्सार नमिल्ने र मर्मत बजेट नछुटिने समस्या आउँछ ।',
      sections: [
        [
          '१. वस्तुगत सहयोग लेखाका कमजोरी',
          '**दाखिला र मूल्य अभाव**: बिलबिना आएका सामग्रीको अनुमानित बजार मूल्य नतोकी सिधै प्रयोगमा ल्याउँदा सम्पत्ति अभिलेख अपुरो रहन्छ ।',
        ],
        [
          '२. अनिवार्य मूल्याङ्कन र दाखिला SOP',
          'प्राप्त सबै वस्तुगत सामग्री **४८ घण्टाभित्र ३ सदस्यीय मूल्याङ्कन समितिको दरबाट PAMS जिन्सी दाखिला** गर्नुपर्ने अनिवार्य नियम लागू गर्नुपर्छ ।',
          'NPSAS वित्तीय विवरणको अनुसूचीमा गैर–नगद अनुदान स्पष्ट खुलाउँदै जटिल उपकरण स्वीकार्नुअघि मर्मत दायित्व यकिन गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        '४८ घण्टे PAMS दाखिला र मूल्याङ्कन अभिलेखले दाताबाट प्राप्त सामग्रीलाई पूर्ण पारदर्शी सार्वजनिक सम्पत्तिमा आबद्ध गर्छ ।',
    },
    rubric: [
      ['Identifies missing PAMS Dakhila and unbudgeted maintenance traps', 'PAMS दाखिला छुट्ने र मर्मत भार नहेरिने कमजोरी औँल्याएको'],
      ['Proposes 48-hr 3-member fair valuation + NPSAS non-cash schedule notes', '४८ घण्टे मूल्याङ्कन दाखिला र गैर–नगद अनुसूची खुलासा सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4237',
    subject: 'Subsidy Audit Controls',
    marks: 5,
    sourceTitle: 'OAG Findings on Agricultural & Export Grants',
    sourcePath: CORR_PDF,
    en: {
      title: 'Auditing Agricultural Grants (Cold Stores, Livestock & Seed Rebates) Against Paper Farms',
      question:
        'Auditor General reports consistently expose provincial and municipal agriculture grants flowing to fake "briefcase cooperatives" (*Jhole Sahakari*) showcasing borrowed cows during field inspections. How must grant verification evolve?',
      introduction:
        'One-day pre-announced site inspections let crooked middlemen stage rented equipment and cattle purely to unlock 50% capital subsidies.',
      sections: [
        [
          '1. Staging & Grant Capture Tactics',
          '**Borrowed Cows & Unclaimed Invoices**: Fake groups submit inflated vendor bills and borrow neighboring livestock for the inspector’s single photo session.',
        ],
        [
          '2. Output-Linked & Digital Audit Safeguards',
          'Shift from upfront asset grants to **Output-Verified Subsidies** paid only after verified milk-liter deliveries, tax-invoiced crop sales, or geo-tagged 3-year operational runs.',
          'Tag subsidized dairy cattle with **RFID Ear-Tags + Multi-Date Random Geo-Photos**, auditing actual bank VAT invoices directly against IRD e-billing records.',
        ],
      ],
      conclusion:
        'Matching subsidy payouts strictly to IRD e-invoices, RFID tags, and sales output eliminates briefcase-cooperative rent-seeking.',
    },
    ne: {
      title: 'कृषि अनुदानमा झोले सहकारी र ‘भाडाका गाई’ छली रोक्ने नतिजा–आधारित लेखापरीक्षण',
      question:
        'प्रदेश र स्थानीय तहका कृषि अनुदानमा अनुगमन आउने दिन छिमेकीको गाई र उपकरण देखाएर ५०% अनुदान पचाउने ‘झोले समूह’ बारे महालेखाले बारम्बार प्रश्न उठाएको छ । अनुदान प्रमाणीकरण कसरी सुधार गर्ने ?',
      introduction:
        'अग्रिम जानकारी दिएर गरिने एकदिने स्थलगत निरीक्षण र कागजी बिलको भर पर्दा वास्तविक किसान वञ्चित भई बिचौलिया मोटाएका छन् ।',
      sections: [
        [
          '१. अनुदान दुरुपयोगका तरिका',
          '**भाडाको प्रदर्शन र नक्कली बिल**: बढाइएको भ्याट बिल बनाउने र अनुगमन टोली फर्किएपछि देखाएको गाई वा मेसिन फिर्ता पठाउने ठगी हुने गरेको छ ।',
        ],
        [
          '२. नतिजा र डिजिटल कर मिलान सुरक्षा',
          'अग्रिम खरिद अनुदानको सट्टा **डेरीमा बेचेको दूधको परिमाण वा प्रमाणित बाली बिक्रीपछिको नतिजा–आधारित प्रतिफल अनुदान** मा सार्नुपर्छ ।',
          'अनुदानको पशुमा **आरएफआईडी ट्याग, फरक मितिको जीपीएस फोटो र आन्तरिक राजस्व विभाग (IRD) को ई–बिलिङ** सँग सिधै बिल भिडान गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'बिक्री नतिजा, आरएफआईडी ट्याग र ई–बिलिङ कर मिलानले कृषि अनुदानको कागजी छली अन्त्य गरी वास्तविक किसानलाई मात्र लाभ दिलाउँछ ।',
    },
    rubric: [
      ['Exposes staged rented livestock and inflated bills during announced visits', 'अग्रिम सूचनाको निरीक्षणमा भाडाका गाई र नक्कली बिल देखाइने छली उजागर गरेको'],
      ['Proposes post-sales output grants + RFID ear-tags + IRD e-bill cross-checks', 'बिक्री नतिजा अनुदान, आरएफआईडी र IRD ई–बिल मिलान सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4238',
    subject: 'Fiscal Window-Dressing',
    marks: 5,
    sourceTitle: 'Financial Procedures Rules — Year-End Parking of Funds',
    sourcePath: FIN_PDF,
    en: {
      title: 'Stopping Year-End Parking of Unspent Funds Inside "Buffer Boards" & Public Accounts',
      question:
        'Every Ashadh, ministries transfer billions of unspent capital budgets cleanly into autonomous boards, foundations, or municipal bank accounts just to claim 99% budget execution on paper before parking cash idle. Diagnose and block this fiscal malpractice.',
      introduction:
        'Parking unspent Treasury cash inside external autonomous bank accounts violates parliamentary lapse rules (*Bachat Phirta*) and hides idle inefficiencies.',
      sections: [
        [
          '1. Window-Dressing Mechanics',
          '**Bypassing Statutory Lapse**: Under the Financial Procedures Act, unspent appropriations must lapse back into the Consolidated Fund on Ashadh 31—yet ministries dump checks to subsidiary committees on Ashadh 28 to evade surrender.',
        ],
        [
          '2. Hard Treasury-Sweep Safeguards',
          'Enforce **Zero-Exemption Ashadh-31 TSA Auto-Sweep** on all autonomous boards and university project sub-accounts funded via annual fiscal grants—except legally authorized statutory endowment trusts.',
          'Ban June/Ashadh lump-sum block transfers without signed work-progress milestones, treating improper parking strictly as recoverable *Beruju*.',
        ],
      ],
      conclusion:
        'Bringing autonomous project accounts inside TSA auto-sweeps stops artificial June fund-parking dead in its tracks.',
    },
    ne: {
      title: 'असार मसान्तमा स्वायत्त बोर्ड र कोषमा रकम ‘पार्क’ गरी ९९% खर्च देखाउने वित्तीय विकृति रोकथाम',
      question:
        'असार ३१ मा खर्च नभएको बजेट सञ्चित कोषमा फ्रिज हुनुअघि नै मन्त्रालयहरूले प्रतिष्ठान, समिति वा बोर्डका खातामा सारेर शतप्रतिशत खर्च देखाउने प्रवृत्ति कसरी रोक्ने ?',
      introduction:
        'आर्थिक वर्ष सकिँदा खर्च नभएको रकम सञ्चित कोषमा फिर्ता हुनुपर्ने संवैधानिक नियम छल्न बाहिरका खातामा पैसा थुपार्नु गम्भीर वित्तीय छली हो ।',
      sections: [
        [
          '१. बजेट फ्रिज छल्ने तरिका',
          '**असार २८ को एकमुष्ट निकासा**: काम नै नभएको योजनाको पैसा मातहतका विकास समिति वा स्थानीय कोषमा सारेर कागजी खर्च पूरा देखाउने गरिन्छ ।',
        ],
        [
          '२. कडा टीएसए अटो–स्विप सुरक्षा',
          'कानुनी अक्षय कोषबाहेक वार्षिक अनुदान पाउने सबै स्वायत्त बोर्ड र समितिका खातालाई **टीएसएभित्रै राखी असार ३१ मा स्वतः फिर्ता (Auto-Sweep)** हुने बनाइनुपर्छ ।',
          'असारमा प्रगतिबिना एकमुष्ट रकम सार्न प्रतिबन्ध लगाई त्यस्तो पार्क गरिएको रकमलाई **असुलउपर बेरुजु** सरह कारबाही गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'सबै अनुदानप्राप्त समितिका खाता टीएसए अटो–स्विपमा ल्याई असारे रकमान्तर निषेध गर्दा वास्तविक बजेट अनुशासन कायम हुन्छ ।',
    },
    rubric: [
      ['Explains Ashadh-28 board transfers evading statutory Ashadh-31 lapse rules', 'असार ३१ को फ्रिज छल्न समिति खातामा पैसा सार्ने विकृति देखाएको'],
      ['Proposes bringing autonomous grant accounts under TSA Ashadh-31 auto-sweeps', 'स्वायत्त समिति खाता टीएसए अटो–स्विपमा ल्याउने र बेरुजु मान्ने सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4239',
    subject: 'Audit Committee Governance',
    marks: 5,
    sourceTitle: 'Local Government Audit Committees & PAC Oversight',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Operationalizing Active Audit Committees (*Lekha Samiti*) Inside Ministries & 753 Municipalities',
      question:
        'While federal Parliament’s Public Accounts Committee grabs headlines, provincial and municipal *Lekha Samitis* rarely meet, lack independent financial experts, and ignore *Beruju* follow-up for years. How can subnational Audit Committees work effectively?',
      introduction:
        'Without active local Audit Committees led by non-ruling councilors, OAG reports pile unread in municipal closets between elections.',
      sections: [
        [
          '1. Why Subnational *Lekha Samitis* Sleep',
          '**Partisan Capture & Skill Deficit**: Ruling mayors delay constituting *Lekha Samitis* under opposition chairs and withhold secretarial budgets or technical audit advisors.',
        ],
        [
          '2. Statutory Activation Rules',
          'Enforce **Mandatory Opposition-Chaired *Lekha Samitis*** meeting quarterly across all 753 municipalities—assisted by hired **Chartered Accountant / Retd. OAG Observers**.',
          'Tie **Fiscal Commission Governance Grant Scores** directly to documented quarterly *Lekha Samiti* hearings and *Beruju* clearance percentages.',
        ],
      ],
      conclusion:
        'Opposition-chaired municipal *Lekha Samitis* backed by technical CA advisors and fiscal-grant KPIs make local financial oversight real.',
    },
    ne: {
      title: 'मन्त्रालय र ७५३ स्थानीय तहमा लेखा समिति (Audit Committee) लाई सक्रिय र प्रभावकारी बनाउने उपाय',
      question:
        'सङ्घीय संसदको सार्वजनिक लेखा समिति सक्रिय देखिए पनि प्रदेश र ७५३ पालिकाका लेखा समिति गठन नै नहुने, बैठक नबस्ने र बेरुजु वर्षौँ थन्किने गरेका छन् । स्थानीय लेखा समिति कसरी प्रभावकारी बनाउने ?',
      introduction:
        'प्रतिपक्षी दलको नेतृत्वमा सक्रिय स्थानीय लेखा समिति नभएसम्म महालेखाको प्रतिवेदन पालिकाको दराजमै थन्किएर वित्तीय जवाफदेहिता कमजोर बन्छ ।',
      sections: [
        [
          '१. स्थानीय लेखा समिति निष्क्रिय हुनुका कारण',
          '**सत्ताको अनिच्छा र प्राविधिक कमी**: मेयर/अध्यक्षले प्रतिपक्षीलाई लेखा समिति सभापति दिन आनाकानी गर्ने र समितिसँग लेखापरीक्षण विज्ञ नहुने समस्या छ ।',
        ],
        [
          '२. बाध्यकारी सक्रियताका उपाय',
          'सबै पालिकामा **अनिवार्य प्रतिपक्षी नेतृत्वमा त्रैमासिक बैठक बस्ने लेखा समिति** गठन गरी स्वतन्त्र चार्टर्ड एकाउन्टेन्ट/पूर्व–लेखापरीक्षक विज्ञ सल्लाहकार राख्नुपर्छ ।',
          'वित्त आयोगको **कार्यसम्पादन अनुदान अङ्क** सिधै लेखा समितिको बैठक, सुनुवाइ र बेरुजु फर्स्यौट दरसँग जोड्नुपर्छ ।',
        ],
      ],
      conclusion:
        'प्रतिपक्षी नेतृत्व, विज्ञ सल्लाहकार र वित्त आयोगको अनुदान आबद्धताले स्थानीय लेखा समितिलाई सशक्त पहरेदार बनाउँछ ।',
    },
    rubric: [
      ['Critiques delayed subnational committee formation and missing technical expertise', 'समिति गठन ढिलाइ र प्राविधिक विज्ञ अभाव औँल्याएको'],
      ['Proposes mandatory opposition chairs + CA advisors + NNRFC grant KPI links', 'प्रतिपक्षी सभापति, विज्ञ सल्लाहकार र वित्त आयोग अङ्क आबद्धता सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4240',
    subject: 'Subnational Borrowing Readiness',
    marks: 5,
    sourceTitle: 'Inter-Governmental Fiscal Management Act 2074 — Municipal Borrowing',
    sourcePath: FIN_PDF,
    en: {
      title: 'Municipal Debt Ceilings & Creditworthiness Audits Before Issuing Subnational Bonds',
      question:
        'Large metropolitan cities (Kathmandu, Pokhara, Lalitpur) express interest in floating municipal bonds for green buses and waste-to-energy projects. What strict debt-ceiling and PFM readiness tests must come first?',
      introduction:
        'Allowing fiscally undisciplined municipalities to borrow recklessly creates moral hazard expecting federal Treasury bailouts upon default.',
      sections: [
        [
          '1. Pre-Conditions Missing Today',
          '**Weak OSR & Unsettled *Beruju***: Even rich cities struggle with property-tax collection rates, delayed annual audits, and zero credit ratings.',
        ],
        [
          '2. Four Gateways Before Municipal Bonds',
          'Require **Three Consecutive Clean/Low-*Beruju* NPSAS Audits**, ≥30% Own-Source Revenue growth, and strict **Debt-Service Coverage Ratios (<15% of OSR)** enforced under NNRFC/PDMO limits.',
          'Restrict bond proceeds strictly to **Revenue-Generating Capital Assets** backed by ring-fenced escrow user fees under an explicit **Federal No-Bailout Clause**.',
        ],
      ],
      conclusion:
        'Clean consecutive NPSAS audits, strict 15% debt-service caps, and no-bailout escrows ensure municipal bonds fund real assets without fiscal contagion.',
    },
    ne: {
      title: 'महानगर/नगर ऋणपत्र (Municipal Bonds) जारी गर्नुअघि ऋण सीमा र वित्तीय योग्यता लेखापरीक्षण',
      question:
        'काठमाडौँ र पोखरा जस्ता ठूला सहरले हरित बस र फोहोर प्रशोधनका लागि नगर ऋणपत्र (Municipal Bond) निकाल्ने चर्चा गरिरहँदा सङ्घीय जोखिम नआओस् भनी कस्ता कडा वित्तीय पूर्व–योग्यता र ऋण सीमा चाहिन्छन् ?',
      introduction:
        'वित्तीय अनुशासन नपुगेका नगरपालिकालाई जथाभावी ऋण उठाउन दिँदा पछि तिर्न नसकी सङ्घीय ढुकुटीमै भार पर्ने नैतिक जोखिम रहन्छ ।',
      sections: [
        [
          '१. हालका अपर्याप्त आधार',
          '**कम आन्तरिक राजस्व र उच्च बेरुजु**: ठूला नगरमा समेत सम्पत्ति कर संकलन कमजोर र पुराना बेरुजु थुप्रिएकाले क्रेडिट रेटिङ नै हुन सकेको छैन ।',
        ],
        [
          '२. नगर ऋणपत्रअघिका चार मापदण्ड',
          'लगातार **३ वर्षको स्वच्छ NPSAS लेखापरीक्षण, न्यून बेरुजु र आन्तरिक राजस्वको १५% मुनि ऋण साँवा–ब्याज भुक्तानी सीमा** अनिवार्य गर्नुपर्छ ।',
          'ऋणपत्र केवल **आफैँ आम्दानी गर्ने पुँजीगत आयोजना** मा मात्र प्रयोग गरी प्रयोगकर्ता शुल्क एस्क्रो र ‘सङ्घीय बेलआउट नहुने’ स्पष्ट सर्त राख्नुपर्छ ।',
        ],
      ],
      conclusion:
        'स्वच्छ लेखापरीक्षण इतिहास, १५% ऋण सेवा सीमा र एस्क्रो सुरक्षाबिना स्थानीय ऋणपत्र अनुमति नदिँदा उप–राष्ट्रिय वित्तीय स्थिरता सुरक्षित रहन्छ ।',
    },
    rubric: [
      ['Identifies bailout moral hazard if weak-OSR cities borrow prematurely', 'कमजोर आन्तरिक राजस्व र बेलआउट जोखिम औँल्याएको'],
      ['Sets 3 clean audits, <15% debt-service cap, escrow fees, and no-bailout clause', '३ स्वच्छ अडिट, १५% सीमा, एस्क्रो र नो–बेलआउट सर्त सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4241',
    subject: 'Ward Grant Controls',
    marks: 5,
    sourceTitle: 'Local Government Operation Act — Ward Maintenance Grants',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Auditing Ward-Level Minor Works & User-Committee Sign-Offs Without Political Capture',
      question:
        'Hundreds of NPR 3–5 lakh ward schemes (*Kulo* repairs, trail steps, culvert cleans) escape competitive bidding via User Committees (*Upabhokta Samiti*) dominated by ward insiders. Propose crisp micro-project verification rules.',
      introduction:
        'Micro-grants below procurement thresholds multiply into billions nationwide—often vanishing into shoddy dry-walling photographed from clever angles.',
      sections: [
        [
          '1. Micro-Scheme Leaks',
          '**Phantom Mustering & Insider Sign-Offs**: Political ward allies chair User Committees, falsify labor muster rolls, and pressure junior sub-engineers into signing inflated *Naapi* measurement books.',
        ],
        [
          '2. Geo-Verified Micro-Controls',
          'Mandate **Before–During–After Geo-Tagged Open Photos** posted publicly on municipal *Gunaso* portals plus **Direct Bank Transfers to Daily-Wage Workers**—zero lump-sum cash checks to committee chairs.',
          'Prohibit immediate relatives of elected ward reps from chairing User Committees under strict conflict-of-interest declarations.',
        ],
      ],
      conclusion:
        'Public before-after photos and direct worker bank wages squeeze middleman skimming out of ward-level maintenance grants.',
    },
    ne: {
      title: 'वडास्तरीय साना मर्मत योजना र उपभोक्ता समितिको राजनीतिक कब्जा रोक्ने लेखापरीक्षण उपाय',
      question:
        'वडामा बाँडिने ३–५ लाखका साना योजना उपभोक्ता समितिमार्फत जाँदा वडाध्यक्ष निकटकाले कमसल काम गरी प्राविधिकलाई नापी पास गर्न दबाब दिने प्रवृत्ति छ । साना योजनाको पारदर्शी जाँच नियम लेख्नुहोस् ।',
      introduction:
        'साना रकमका हजारौँ योजना जोड्दा अर्बौँ बजेट बन्ने र ती अधिकांश निगरानीबाहिर रहँदा स्थानीय तहमा बेरुजु र गुनासो चुलिएको छ ।',
      sections: [
        [
          '१. साना योजनाका चुहावट',
          '**नक्कली ज्याला र मिलेमतो नापी**: नजिकका कार्यकर्ता उपभोक्ता समितिमा बसी नक्कली कामदार हाजिरी देखाएर एकमुष्ट रकम बुझ्ने प्रवृत्ति छ ।',
        ],
        [
          '२. जीपीएस र प्रत्यक्ष भुक्तानी नियन्त्रण',
          'कामअघि, चल्दै गर्दा र सकिएपछिको **जीपीएस–ट्याग्ड फोटो सार्वजनिक पोर्टलमा** राख्नुपर्ने र ज्याला रकम समितिका अध्यक्षलाई नभई **सिधै श्रमिकको बैंक खातामा** पठाउनुपर्छ ।',
          'जनप्रतिनिधिका नातेदार र दलका पदाधिकारी उपभोक्ता समितिमा बस्न नपाउने स्वार्थ–द्वन्द्व निषेध कडाइ गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'सार्वजनिक जीपीएस फोटो र श्रमिकको खातामा सिधै ज्याला भुक्तानीले वडास्तरीय साना योजनामा हुने राजनीतिक कमिसन समाप्त पार्छ ।',
    },
    rubric: [
      ['Exposes insider committees padding muster rolls & pressuring sub-engineers', 'नक्कली हाजिरी र सब–इन्जिनियरमाथिको नापी दबाब देखाएको'],
      ['Mandates before/during/after geo-photos + direct worker bank wages', 'जीपीएस फोटो र सिधै श्रमिक खातामा ज्याला भुक्तानी सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4242',
    subject: 'Operational Cost Containment',
    marks: 5,
    sourceTitle: 'Austerity Standards Across Autonomous Commissions & Secretariats',
    sourcePath: GG_PDF,
    en: {
      title: 'Controlling Printing, Fuel & Hospitality Overruns Across Constitutional Commissions & Boards',
      question:
        'While cutting frontline healthcare supplies over budget shortfalls, numerous central secretariats and commissions overspend on glossy annual reports, VIP tea/hospitality, and dual fuel quotas. Design standardized administrative austerity norms.',
      introduction:
        'Symbolic discretionary leaks inside central secretariats destroy moral authority when asking districts and *Palikas* to practice fiscal austerity.',
      sections: [
        [
          '1. Soft Recurrent Bloat',
          '**Glossy Prints & Dual Fueling**: Printing 2,000 expensive color coffee-table reports nobody reads and fueling private cars alongside pooled SUVs bleed recurring budgets quietly.',
        ],
        [
          '2. Binding Overhead Caps',
          'Mandate **Digital-First Parliamentary/Annual Reports** (limiting hard copies strictly to statutory 50 archive prints) and enforce **Fuel-Card Fleet Caps** per rank.',
          'Benchmark per-employee stationery, hospitality, and electricity intensities publicly on FCGO dashboards across all agencies.',
        ],
      ],
      conclusion:
        'Digital annual reports, rank-linked fuel cards, and published per-staff overhead benchmarks enforce quiet, consistent administrative austerity.',
    },
    ne: {
      title: 'संवैधानिक आयोग र सचिवालयमा छपाइ, इन्धन र अतिथि सत्कार खर्च नियन्त्रण मापदण्ड',
      question:
        'अत्यावश्यक सेवामा बजेट अभाव हुँदा पनि केन्द्रीय सचिवालय र आयोगहरूमा महँगा रङ्गीन वार्षिक प्रतिवेदन छपाइ, चिया–खाजा र दोहोरो इन्धन कोटामा अधिक खर्च हुने गरेको छ । मानक मितव्ययिता मापदण्ड बनाउनुहोस् ।',
      introduction:
        'माथिल्ला निकायले छपाइ, इन्धन र सत्कार खर्चमा मितव्ययिता नदेखाएसम्म तल्ला तहलाई वित्तीय अनुशासन सिकाउने नैतिक बल कमजोर हुन्छ ।',
      sections: [
        [
          '१. चालु खर्चको अनावश्यक फुक्कापन',
          '**रङ्गीन पुस्तक र इन्धन दुरुपयोग**: कसैले नपढ्ने २,००० थान महँगो प्रतिवेदन छाप्ने र गाडी तथा मोटरसाइकल दुवैमा इन्धन सुविधा लिने प्रवृत्ति छ ।',
        ],
        [
          '२. बाध्यकारी प्रशासनिक खर्च सीमा',
          'वार्षिक प्रतिवेदन **डिजिटल–प्रथम** बनाई कानुनी अभिलेखका लागि मात्र ५० थान छाप्ने तथा डिजिटल फ्युल–कार्डमार्फत मासिक इन्धन सीमा तोक्नुपर्छ ।',
          'प्रत्येक निकायको प्रति–कर्मचारी मसलन्द, बिजुली र सत्कार खर्च महालेखा नियन्त्रकको ड्यासबोर्डमा तुलनात्मक रूपमा सार्वजनिक गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'डिजिटल प्रतिवेदन, फ्युल–कार्ड कोटा र प्रति–कर्मचारी खर्च तुलनाले उच्च प्रशासनिक निकायमा वास्तविक मितव्ययिता स्थापित गर्छ ।',
    },
    rubric: [
      ['Targets glossy report printing, VIP hospitality, and dual-vehicle fuel perks', 'रङ्गीन छपाइ, सत्कार र दोहोरो इन्धन दुरुपयोग औँल्याएको'],
      ['Proposes 50-print digital-first rule, fuel cards, and per-staff FCGO benchmarks', 'डिजिटल प्रतिवेदन, फ्युल–कार्ड र प्रति–कर्मचारी खर्च मापदण्ड सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4243',
    subject: 'NGO Grant Accountability',
    marks: 5,
    sourceTitle: 'Social Welfare Council & Municipal NGO Sub-Contracting Rules',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Financial Control Over NGOs & Community Organizations Sub-Contracted by *Palikas*',
      question:
        'Municipalities increasingly sub-contract literacy, sanitation, and training drives to local NGOs—yet frequently face duplicate donor-and-municipal double billing on identical training events. How should municipal finance officers prevent NGO double-dipping?',
      introduction:
        'Lack of cross-registry visibility between Social Welfare Council donor projects and *Palika* budgets lets clever NGOs invoice two funders for one workshop.',
      sections: [
        [
          '1. Double-Billing Blind Spot',
          '**One Workshop, Two Receipts**: Local NGOs obtain foreign donor project funds for a ward sanitation training while billing the *Palika* separately for the same participants and hall snacks.',
        ],
        [
          '2. Inter-Funder Audit Controls',
          'Mandate **Unified Municipal–SWC Project Registry Cross-Checks** plus mandatory **Original Participant National-ID Attendance & Vendor TDS Invoices** before clearing NGO tranches.',
          'Require non-profit grantees to upload **Publicly Viewable Activity Budgets** inside municipal *SuTRA* transparency tabs.',
        ],
      ],
      conclusion:
        'Cross-checking Social Welfare Council donor logs against participant NID attendance eliminates NGO double-billing.',
    },
    ne: {
      title: 'स्थानीय तहबाट परिचालित गैरसरकारी संस्था (NGO) मा दोहोरो बिलिङ र वित्तीय नियन्त्रण',
      question:
        'पालिकाहरूले तालिम र सचेतनाका काम स्थानीय एनजिओलाई दिँदा एउटै कार्यक्रमको बिल एकातिर दातृ निकाय र अर्कोतिर पालिकामा पेस गरी दोहोरो भुक्तानी लिने जोखिम देखिएको छ । लेखा अधिकृतले कसरी रोक्ने ?',
      introduction:
        'समाज कल्याण परिषद्‌मा स्वीकृत दातृ परियोजना र पालिकाको अनुदान अभिलेख आपसमा नजोडिँदा एउटै तालिमबाट दोहोरो भुक्तानी हुने छिद्र बनेको छ ।',
      sections: [
        [
          '१. दोहोरो बिलिङको कमजोरी',
          '**एउटै तालिम, दुई रसिद**: सहभागीको हाजिरी र हल खर्च एउटै देखाएर विदेशी दाता र नगरपालिका दुवैबाट पैसा असुल्ने जोखिम रहन्छ ।',
        ],
        [
          '२. अन्तर–दाता अभिलेख नियन्त्रण',
          'पालिका र समाज कल्याण परिषद्‌को **एकीकृत परियोजना दर्ता मिलान** तथा सहभागीको परिचयपत्र नम्बरसहितको मूल हाजिरी र टीडीएस (TDS) बिल अनिवार्य गर्नुपर्छ ।',
          'अनुदान पाउने सबै एनजिओको क्रियाकलाप र बजेट स्थानीय तहको सार्वजनिक पोर्टलमा अनिवार्य प्रकाशन गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'समाज कल्याण परिषद् र पालिका परियोजना मिलान तथा परिचयपत्रयुक्त हाजिरी जाँचले एनजिओको दोहोरो बिलिङ पूर्ण रोक्छ ।',
    },
    rubric: [
      ['Exposes double-billing identical workshops to both INGO donors and Palikas', 'एउटै तालिम दाता र पालिका दुवैमा बिल पेस गर्ने दोहोरो ठगी देखाएको'],
      ['Proposes SWC–Palika registry cross-checks + NID attendance + TDS invoices', 'परिषद्–पालिका मिलान र परिचयपत्र हाजिरी/टीडीएस बिल सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4244',
    subject: 'Municipal Payroll Integrity',
    marks: 5,
    sourceTitle: 'Local Government Operation Act — Contract & Daily-Wage Controls',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Curbing Unapproved Contract (*Karar*) & Daily-Wage (*Jyala-Dari*) Payroll Padding in *Palikas*',
      question:
        'Beyond O&M sanctioned positions, newly elected municipal leaders routinely hire hundreds of party loyalists on informal *Karar* or *Jyala-Dari* muster rolls—eating up development funds. How must Chief Administrative Officers and Accounts Chiefs stop illegal payroll bloat?',
      introduction:
        'Unbudgeted political *Karar* hiring drains municipal capital budgets and creates recurring OAG *Beruju* personally recoverable from signing CAOs.',
      sections: [
        [
          '1. Patronage Payroll Bleed',
          '**Bypassing O&M Sanctions**: Mayors issue verbal hiring notes for ward office "messengers and advisors" exceeding approved Organization & Management (O&M) ceilings without PSC/Province PSC consent.',
        ],
        [
          '2. Hard System Controls Inside *SuTRA*',
          'Lock municipal payroll generation inside *SuTRA* strictly against **Ministry-Verified O&M Sanctioned Position Codes (PIS/Darbandi)**—rejecting un-sanctioned *Karar* salary runs automatically.',
          'Require **Biometric Daily Attendance Exports** for genuine essential daily-wage sweepers and field laborers before monthly disbursement.',
        ],
      ],
      conclusion:
        'Binding *SuTRA* payrolls strictly to approved O&M position IDs shields municipal development funds and protects CAOs from *Beruju*.',
    },
    ne: {
      title: 'स्थानीय तहमा अवैध करार (Karar) र ज्यालादारी कर्मचारी भर्ती र तलब अपव्यय नियन्त्रण',
      question:
        'दरबन्दी (O&M) स्वीकृतिबिनै स्थानीय जनप्रतिनिधिले दलीय कार्यकर्तालाई करार र ज्यालादारीमा राख्दा विकास बजेट सकिने र प्रमुख प्रशासकीय अधिकृतको नाममा बेरुजु निस्कने गरेको छ । लेखा र प्रशासनले कसरी रोक्ने ?',
      introduction:
        'स्वीकृत संगठन तथा व्यवस्थापन (O&M) सर्वेक्षणबाहिर राजनीतिक दबाबमा राखिने करार कर्मचारीले पालिकाको पुँजीगत बजेट खाएर बेरुजु थुपारिरहेका छन् ।',
      sections: [
        [
          '१. राजनीतिक भर्तीको वित्तीय क्षति',
          '**दरबन्दी बाहिरको तोकआदेश**: वडा र नगरमा सल्लाहकार, सहयोगी र प्राविधिकको नाममा अनियन्त्रित नियुक्ति गरी विकास शीर्षकबाट तलब खुवाउने विकृति छ ।',
        ],
        [
          '२. *SuTRA* भित्र कडा प्रणालीगत ताला',
          'स्थानीय तहको तलब भुक्तानी **SuTRA मा स्वीकृत O&M दरबन्दी र PIS कोड** सँग मात्र जोडिने गरी दरबन्दीबाहिरको करार तलब प्रणालीबाटै बन्द गर्नुपर्छ ।',
          'अत्यावश्यक सरसफाइ र क्षेत्र मजदुरको हकमा **बायोमेट्रिक दैनिक हाजिरी** प्रमाणीकरणपछि मात्र भुक्तानी गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'स्वीकृत दरबन्दी कोडमा SuTRA तलब ताला लगाउनाले अनावश्यक राजनीतिक भर्ती रोकिएर विकास बजेट र प्रशासकीय अधिकृतको बेरुजु दुवै जोगिन्छ ।',
    },
    rubric: [
      ['Links partisan Karar/Jyala-Dari beyond O&M to capex drain & CAO Beruju', 'स्वीकृत दरबन्दीबाहिरको राजनीतिक भर्तीले विकास बजेट र बेरुजु बढाएको देखाएको'],
      ['Proposes hard SuTRA O&M/PIS position locks + biometric muster checks', 'SuTRA मा स्वीकृत दरबन्दी कोड ताला र बायोमेट्रिक हाजिरी सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4245',
    subject: 'Fiscal Federalism & Royalties',
    marks: 5,
    sourceTitle: 'NNRFC Natural Resource Royalty Reconciliation (50:25:25)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Auditing & Reconciling 50:25:25 Natural Resource Royalties (Hydro, Forest & Mountaineering)',
      question:
        'Under the Fiscal Management Act, hydropower, forest, mining, and mountaineering royalties split 50% Federal : 25% Province : 25% Host Local Governments via NNRFC formulas. Why do host *Palikas* allege delays and under-remittances, and how must reconciliation improve?',
      introduction:
        'Delayed or opaque royalty transfers breed intense suspicion between resource-rich mountain *Palikas* and federal finance ministries.',
      sections: [
        [
          '1. Causes of Royalty Friction',
          '**Opaque Collection-to-Distribution Lags**: Ministries collect climbing permits and hydro kWh royalties throughout the year yet disburse local 25% shares late in bulk without project-by-project computation sheets.',
        ],
        [
          '2. Real-Time Royalty Transparency',
          'Establish an **Open Automated NNRFC Royalty Ledger** tracking every rupee collected at Department of Electricity Development, DoT (Everest permits), and Division Forests directly down to affected *Palika* shares.',
          'Automate **Quarterly Direct TSA-to-Local Sweeps** accompanied by clear formula breakdown memos.',
        ],
      ],
      conclusion:
        'Automated quarterly transfers backed by transparent project-wise collection sheets build fiscal trust across resource-rich mountain regions.',
    },
    ne: {
      title: 'प्राकृतिक स्रोत रोयल्टी (५०:२५:२५) बाँडफाँडको पारदर्शी मिलान र समयबद्ध हस्तान्तरण',
      question:
        'जलविद्युत्, वन, खानी र पर्वतारोहण रोयल्टी सङ्घ ५०%, प्रदेश २५% र स्थानीय २५% बाँडिने कानुनी व्यवस्था हुँदाहुँदै प्रभावित पालिकाले समयमा र पूरा हिस्सा नपाएको गुनासो गर्छन् । हिसाब मिलान र पारदर्शिता कसरी सुधार्ने ?',
      introduction:
        'संकलन र वितरणबीचको अपारदर्शिता तथा ढिलासुस्तीले स्रोत–सम्पन्न हिमाली तथा पहाडी स्थानीय तह र सङ्घबीच वित्तीय अविश्वास पैदा गरेको छ ।',
      sections: [
        [
          '१. रोयल्टी विवादका कारण',
          '**अस्पष्ट गणना र ढिलो निकासा**: वर्षभरि उठेको पर्वतारोहण र जलविद्युत् रोयल्टीको आयोजनागत विवरण नदेखाई ढिलो एकमुष्ट पठाउने कमजोरी छ ।',
        ],
        [
          '२. वास्तविक–समय रोयल्टी लेजर सुधार',
          'वित्त आयोग र महालेखाले विद्युत् विकास, पर्यटन र वन विभागबाट उठेको रकमको **आयोजनागत खुला डिजिटल रोयल्टी लेजर** सार्वजनिक गर्नुपर्छ ।',
          'निर्धारित सूत्रअनुसार हरेक त्रैमासिकमा **स्वचालित TSA बाट स्थानीय सञ्चित कोषमा सिधै निकासा** र गणना विवरण पठाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'आयोजनागत खुला रोयल्टी विवरण र स्वचालित त्रैमासिक निकासाले प्राकृतिक स्रोतको संवैधानिक लाभ तीनै तहमा समयमै सुनिश्चित गर्छ ।',
    },
    rubric: [
      ['Notes collection-to-disbursement lags and missing project-wise calculation sheets', 'ढिलो निकासा र आयोजनागत गणना विवरण नखुल्ने समस्या देखाएको'],
      ['Proposes open NNRFC collection ledgers + automated quarterly TSA transfers', 'खुला डिजिटल रोयल्टी लेजर र त्रैमासिक स्वचालित निकासा सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4246',
    subject: 'Fiscal Transparency',
    marks: 5,
    sourceTitle: 'Citizen Budgets & Ward Assembly Participatory Accountability',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Designing Citizen-Readable "Budget in Brief" Visualizations for Ward & Municipal Assemblies',
      question:
        'Municipal *Rato Kitabs* (Red Books) dump hundreds of cryptic accounting codes that even ward councilors struggle to decode, muting citizen oversight. How should finance officers produce accessible Citizen Budgets?',
      introduction:
        'True fiscal transparency requires translating complex 7-digit COFOG budget tables into plain-language local deliverables citizens actually recognize.',
      sections: [
        [
          '1. Code-Induced Opacity',
          '**Jargon Barrier**: Hiding consultancy pads and luxury vehicle repairs inside cryptic 22522/31159 line codes blinds ordinary taxpayers during public hearings.',
        ],
        [
          '2. Plain-Language Citizen Budget Standard',
          'Publish a 4-page **Nepali/Local-Language Infographic "Citizen Budget" & Ward Project Poster** alongside every municipal budget—showing Ward-by-Ward allocation, top 10 capital projects, OSR tax sources, and prior-year *Beruju* status.',
          'Auto-generate readable visual dashboards straight out of **SuTRA** so small rural *Palikas* incur zero extra graphic costs.',
        ],
      ],
      conclusion:
        'Auto-generated plain-language Citizen Budgets from *SuTRA* empower ordinary ward residents to spot skewed allocations on Budget Day.',
    },
    ne: {
      title: 'नागरिकमैत्री ‘संक्षिप्त बजेट’ (Citizen Budget) र वडास्तरीय वित्तीय पारदर्शिता',
      question:
        'पालिकाका रातो किताब जटिल लेखा सङ्केत नम्बरले भरिएर वडा सदस्य र आम नागरिकले नबुझ्ने हुँदा बजेटमाथि जननिगरानी कमजोर छ । वित्त अधिकृतले सरल नागरिक बजेट कसरी तयार पार्नुपर्छ ?',
      introduction:
        'जटिल ५–७ अङ्कको खर्च शीर्षकमा लुकाइएको बजेटलाई सरल भाषा र स्थानीय परियोजनाका रूपमा प्रस्तुत गर्दा मात्र वास्तविक जनजवाफदेहिता बन्छ ।',
      sections: [
        [
          '१. जटिल कोडको अपारदर्शिता',
          '**प्राविधिक भाषिक पर्खाल**: २२५२२ वा ३११५९ जस्ता कोडमा परामर्श, सवारी मर्मत वा तालिम खर्च लुक्दा सामान्य करदाताले प्रश्न उठाउन सक्दैनन् ।',
        ],
        [
          '२. सरल नागरिक बजेट मापदण्ड',
          'बजेटसँगै ४ पाने **सरल नेपाली/मातृभाषा इन्फोग्राफिक ‘नागरिक बजेट’** प्रकाशन गरी वडागत बजेट, मुख्य १० योजना, कर स्रोत र अघिल्लो वर्षको बेरुजु स्पष्ट देखाउनुपर्छ ।',
          '*SuTRA* प्रणालीबाटै स्वतः सरल दृश्य–ड्यासबोर्ड बन्ने सुविधा राख्दा ग्रामीण पालिकालाई अतिरिक्त खर्च लाग्दैन ।',
        ],
      ],
      conclusion:
        'सफ्टवेयरबाट स्वतः तयार हुने सरल भाषाको नागरिक बजेटले वडासभालाई वास्तविक जन–लेखापरीक्षणको मञ्च बनाउँछ ।',
    },
    rubric: [
      ['Critiques cryptic COFOG/accounting codes blinding ward citizens on Budget Day', 'जटिल लेखा कोडले नागरिक र वडा सदस्यलाई बजेट बुझ्न कठिन हुने देखाएको'],
      ['Proposes 4-page SuTRA auto-generated Citizen Budget & ward project posters', 'SuTRA बाट बन्ने ४ पाने सरल नागरिक बजेट र वडा पोस्टर सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4247',
    subject: 'Education Logistics & Audit',
    marks: 5,
    sourceTitle: 'Janak Siksha Textbook Printing & Municipal Distribution Audits',
    sourcePath: GG_PDF,
    en: {
      title: 'Auditing Free Public School Textbook Printing & Distribution Against Ghost Enrollments',
      question:
        'Nepal faces recurring Baisakh textbook shortages in remote mountains alongside audit findings of leftover surplus textbooks rotting in city warehouses paid against inflated student lists. How can procurement and distribution audits fix this?',
      introduction:
        'Opaque municipal textbook reimbursements rely on unverified headcounts while poor logistics leave Jumla classrooms empty on Day 1.',
      sections: [
        [
          '1. Inventory & Billing Friction',
          '**Blind Print Quotas & Book-Bank Neglect**: Schools claim full fresh textbook budgets yearly without logging returned reusable copies or verifying live EMIS enrollments.',
        ],
        [
          '2. Tracked Distribution & Book-Bank Controls',
          'Base print orders strictly on **EMIS-Audited Previous-Year Retention + QR-Tracked Pallet Dispatch** from Janak Siksha/private printers straight to district hubs by March 15 (Chaitra 1).',
          'Audit **Municipal Free-Textbook Reimbursements** against signed Student Receipt Registers and incentivize durable hardcover **School Book-Banks** for Grades 6–10.',
        ],
      ],
      conclusion:
        'EMIS-linked March print dispatches and student-signed book-bank ledgers get texts into remote hands on Day 1 while stopping surplus waste.',
    },
    ne: {
      title: 'निःशुल्क विद्यालय पाठ्यपुस्तक छपाइ र वितरणको लेखापरीक्षण: नक्कली भर्ना र समयमै नपुग्ने समस्या समाधान',
      question:
        'वैशाखमा दुर्गम पहाडमा पाठ्यपुस्तक अभाव हुने तर अर्कोतर्फ सहरका गोदाममा बढी छापिएका किताब थन्किने र बढाइएको विद्यार्थी संख्यामा भुक्तानी हुने समस्या छ । खरिद र वितरण लेखापरीक्षण कसरी सुधार्ने ?',
      introduction:
        'वास्तविक विद्यार्थी संख्या यकिन नगरी छापिने र पुनःप्रयोगयोग्य किताबको हिसाब नराख्ने चलनले हरेक शैक्षिक सत्रमा ढिलाइ र वित्तीय अपव्यय निम्त्याएको छ ।',
      sections: [
        [
          '१. छपाइ र बिलिङ कमजोरी',
          '**अनुमानको अर्डर र बुक–बैंक उपेक्षा**: अघिल्लो वर्षका सद्दे किताब फिर्ता नलिई शतप्रतिशत नयाँ किताबको पैसा दाबी गर्ने र ढुवानी समयतालिका नमान्ने समस्या छ ।',
        ],
        [
          '२. ट्र्याक गरिएको वितरण र बुक–बैंक अडिट',
          'जनक शिक्षा र निजी मुद्रकको छपाइ आदेश **EMIS प्रमाणित विद्यार्थी संख्या** मा आधारित गरी चैत १ भित्रै जिल्ला डिपोमा क्यूआर–ट्र्याक पठाउनुपर्छ ।',
          'विद्यालयले विद्यार्थीको हस्ताक्षरसहितको **बुक–बैंक तथा वितरण भरपाइ** पेस गरेपछि मात्र पालिकाले पाठ्यपुस्तक रकम फर्स्यौट गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'EMIS मा आधारित समयबद्ध छपाइ र बुक–बैंक भरपाइ अडिटले वैशाख १ मै विद्यार्थीको हातमा किताब पुर्‍याउँदै अनावश्यक खर्च रोक्छ ।',
    },
    rubric: [
      ['Links unverified enrollments & absent book-banks to simultaneous shortages/waste', 'गलत विद्यार्थी संख्या र बुक–बैंक अभावले अभाव/अपव्यय दुवै निम्त्याएको देखाएको'],
      ['Proposes EMIS print caps + Chaitra-1 QR dispatch + student receipt audits', 'EMIS आधारित अर्डर, चैत १ क्यूआर ढुवानी र विद्यार्थी भरपाइ अडिट सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4248',
    subject: 'Public Liability & Finance',
    marks: 5,
    sourceTitle: 'Procurement Act — Delayed Payment Interest & Court Garnishments',
    sourcePath: FIN_PDF,
    en: {
      title: 'Managing Statutory Interest Penalties on Delayed Contractor Bills & Court-Ordered Garnishments',
      question:
        'When spending offices sit negligently on undisputed contractor bills or defy labor/compensation verdicts, courts impose statutory interest penalties and freeze municipal accounts. How should PFM officers prevent avoidable legal interest losses?',
      introduction:
        'Deliberately stalling clean contractor invoices to extract favors shifts massive penalty interest onto public taxpayers when contractors win arbitration.',
      sections: [
        [
          '1. Causes of Penalty Interest & Account Freezes',
          '**File Hoarding**: Clerks and engineers sit months on verified IPC bills past PPA 30-day payment clauses, creating guaranteed arbitration interest awards.',
        ],
        [
          '2. Personal Liability & Arbitration Escrows',
          'Enforce **Automatic PPA Timestamp Alerts at Day 20** inside CGAS/SuTRA—requiring written justification if an undisputed bill waits past 30 days, and recovering statutory interest penalties personally from negligent officials as *Beruju*.',
          'Record active **Arbitration & Judgment Contingent Schedules** cleanly in quarterly accounts to honor final writs promptly without bank garnishments.',
        ],
      ],
      conclusion:
        'Charging avoidable delay interest personally to negligent file-hoarders stops extortionate bill stalling.',
    },
    ne: {
      title: 'ढिलो बिल भुक्तानीको वैधानिक ब्याज जरिवाना र अदालतको खाता रोक्का (Garnishment) व्यवस्थापन',
      question:
        'विवादरहित निर्माण बिल वा अदालतको क्षतिपूर्ति फैसला कार्यान्वयनमा जानाजानी ढिलाइ गर्दा राज्यकोषले भारी ब्याज जरिवाना र बैंक खाता रोक्का भोग्नुपरेको छ । यो क्षति रोक्ने वित्तीय नियन्त्रण उपाय लेख्नुहोस् ।',
      introduction:
        'अनुचित लाभका लागि समयमै बिल भुक्तानी नगरी फाइल अड्काउँदा मध्यस्थता र अदालतबाट राज्यले अनावश्यक ब्याज तिर्नुपरिरहेको छ ।',
      sections: [
        [
          '१. ब्याज जरिवाना र खाता रोक्काका कारण',
          '**फाइल अड्काउने प्रवृत्ति**: खरिद ऐनको ३० दिने भुक्तानी म्याद नाघ्दासमेत प्रमाणित बिल रोक्दा ठेकेदारले मध्यस्थतामा सहजै ब्याजसहित जित्छन् ।',
        ],
        [
          '२. व्यक्तिगत दायित्व र आकस्मिक व्यवस्था',
          'CGAS/SuTRA मा **२०औँ दिनमा स्वचालित अलर्ट** राखी ३० दिन नाघेमा कारण खुलाउनुपर्ने तथा लापरबाहीले लागेको ब्याज दोषी कर्मचारीबाटै **व्यक्तिगत बेरुजु** असुल गर्नुपर्छ ।',
          'अदालत तथा मध्यस्थताको सम्भावित दायित्व त्रैमासिक लेखामा अभिलेख राखी खाता रोक्का नहुँदै समयमा फैसला भुक्तानी गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'लापरबाहीले लाग्ने ब्याज दोषी अधिकारीबाटै असुल गर्ने नियमले फाइल अड्काउने बदनियत रोकेर सार्वजनिक ढुकुटी जोगाउँछ ।',
    },
    rubric: [
      ['Links deliberate IPC file stalling past 30 days to arbitration interest loss', '३० दिने म्याद नाघेर फाइल अड्काउँदा मध्यस्थता ब्याज क्षति हुने देखाएको'],
      ['Proposes 20-day CGAS alerts + personal Beruju recovery for negligent interest', '२० दिने अलर्ट र दोषी कर्मचारीबाट ब्याज बेरुजु असुल गर्ने सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4249',
    subject: 'Export Subsidy Auditing',
    marks: 5,
    sourceTitle: 'Export Cash Incentive Working Procedure Verification',
    sourcePath: FIN_PDF,
    en: {
      title: 'Pre-Disbursement Risk Verification for Export Cash-Incentive Subsidies',
      question:
        'Nepal disburses 4%–8% cash export incentives via commercial banks on qualifying industrial exports, yet audits uncover circular "re-labeled import" claims and inflated export invoicing. Design a clean pre-disbursement audit filter.',
      introduction:
        'Cash incentives meant for genuine Nepali domestic value addition fail if shell traders round-trip imported third-country oils or metals across borders.',
      sections: [
        [
          '1. Round-Tripping & Value-Addition Fraud',
          '**Zero Domestic Value Addition**: Fraudulent firms declare 30%+ domestic value addition on paper while repackaging imported palm oil, steel coils, or yarn.',
        ],
        [
          '2. Automated Pre-Disbursement Checks',
          'Integrate **ASYCUDA Export Exit Confirmations, NRB Foreign Exchange Realization Certificates (PRC) & IRD VAT Input–Output Ratios** before banks unlock cash subsidies.',
          'Mandate verifiable **Domestic Utility Electricity / Factory Payroll Cross-Checks** proving real manufacturing took place inside Nepal.',
        ],
      ],
      conclusion:
        'Cross-checking customs exit logs against NRB FX realization and factory electricity bills ensures export subsidies reward genuine producers.',
    },
    ne: {
      title: 'निर्यात नगद प्रोत्साहन अनुदान (Export Cash Incentive) मा पूर्व–वितरण जोखिम परीक्षण',
      question:
        'नेपालले तोकिएका वस्तुको निर्यातमा ४–८% नगद अनुदान दिँदै आए पनि आयातित सामग्री नै प्याकेजिङ बदलेर निर्यात गरी अनुदान लिने र मूल्य बढाएर देखाउने छली भेटिन्छ । निकासापूर्वको कडा जाँच प्रणाली लेख्नुहोस् ।',
      introduction:
        'स्वदेशी मूल्य अभिवृद्धि बढाउन दिइएको नगद अनुदान बाह्य सामान ‘रि–लेबलिङ’ गर्ने बिचौलियाको हातमा जाँदा सरकारी कोषको दोहोरो दुरुपयोग हुन्छ ।',
      sections: [
        [
          '१. नक्कली मूल्य अभिवृद्धि छली',
          '**भ्रमणशील पुनर्निकासी**: तेल, धागो वा धातु आयात गरी सामान्य प्याकिङ बदलेर कागजमा ३०% स्वदेशी मूल्य अभिवृद्धि देखाउने जोखिम छ ।',
        ],
        [
          '२. स्वचालित पूर्व–निकासा मिलान',
          'अनुदान निकासा गर्नुअघि बैंकले **आसिकुडा निर्यात पुष्टि, राष्ट्र बैंकको विदेशी मुद्रा भित्रिएको प्रमाण (PRC) र आन्तरिक राजस्वको खरिद–बिक्री भ्याट अनुपात** भिडाउनुपर्छ ।',
          'वास्तविक उत्पादन भएको पुष्टि गर्न कारखानाको **विद्युत् खपत र कर्मचारी पेरोल अभिलेख** समेत स्वचालित जाँच गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'भन्सार बहिर्गमन, विदेशी मुद्रा प्राप्ति र कारखानाको बिजुली खपत भिडाएपछि मात्र निर्यात अनुदान वास्तविक उत्पादकले मात्र पाउँछन् ।',
    },
    rubric: [
      ['Targets re-packaged round-trip imports claiming fake 30%+ domestic value', 'आयातित सामान रि–लेबल गरी नक्कली मूल्य अभिवृद्धि दाबी गर्ने छली देखाएको'],
      ['Links subsidy unlock to ASYCUDA exit + NRB PRC + IRD VAT + utility bills', 'आसिकुडा, राष्ट्र बैंक PRC, भ्याट र बिजुली बिल मिलान सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4250',
    subject: 'Legacy Arrears Settlement',
    marks: 10,
    sourceTitle: 'OAG–PAC *Beruju* Follow-Up & Settlement Dashboard',
    sourcePath: CORR_PDF,
    en: {
      title: 'Clearing Nepal’s Mountain of Aged >5-Year *Beruju*: OAG–PAC Follow-Up Dashboards',
      question:
        'Nepal’s cumulative unsettled *Beruju* (including reimbursable arrears and advances) has ballooned past NPR 1 trillion, with decades-old entries sitting unresolved across dissolved project offices. Propose a structured clearance mechanism.',
      introduction:
        'Uncollected *Beruju* accumulating past five years turns into administrative folklore—obscuring urgent live corruption inside bloated historical totals.',
      sections: [
        [
          '1. Why Aged *Beruju* Never Clears',
          '**Lost Files & Zero Personal Stakes**: Retired accounting officers and dissolved project boards leave zero custodians chasing old missing vouchers, while Accounting Officers face few real career consequences.',
        ],
        [
          '2. Tiered Triage & Accountability Dashboard',
          'Launch a live public **OAG–FCGO–PAC *Beruju* Tracking Portal** segmenting arrears cleanly into: **(a) Active Recoverable Cash, (b) Regularizable Paper Gaps & (c) Statutory Irrecoverable Legacy (>15 yrs) for Parliamentary Write-Off Scrutiny**.',
          'Tie **Chief Administrative Officer / Secretary *KaSaMu* & Pension Clearance** strictly to settling annual targets (>40% clearance/year) alongside automated **Treasury Tax/Pension Offsets** against defaulting individuals and contractors.',
          'Empower dedicated **District *Beruju* Clearance Cells (*Pharsyaut Kosh*)** during off-peak autumn months rather than waiting for June rush.',
        ],
      ],
      conclusion:
        'Triaging recoverable vs legacy *Beruju*, attaching pension/tax offsets, and linking officer promotions to annual clearance targets breaks the trillion-rupee backlog.',
    },
    ne: {
      title: 'पाँच वर्षभन्दा पुराना थुप्रिएका खर्बौँ बेरुजु (Beruju) फर्स्यौट: महालेखा–संसदीय समिति ड्यासबोर्ड र कार्ययोजना',
      question:
        'नेपालको अद्यावधिक बेरुजु र बक्यौता एक खर्बौं नाघिसक्दा दशकौँ पुराना र खारेज भइसकेका आयोजनाका बेरुजु वर्षौँदेखि सरेका छन् । पुरानो बेरुजु फर्स्यौट र नयाँ नियन्त्रणको संरचनागत संयन्त्र बनाउनुहोस् ।',
      introduction:
        'पुरानो र नयाँ बेरुजु एउटै थुप्रोमा राख्दा हालको ताजा भ्रष्टाचार ओझेल पर्ने र लेखापरीक्षणको नैतिक प्रभावकारिता कमजोर हुने गरेको छ ।',
      sections: [
        [
          '१. पुरानो बेरुजु नटुङ्गिनुका कारण',
          '**हराएका कागजात र कमजोर दायित्व**: पुराना कर्मचारी निवृत्त भइसकेका र खारेज भएका आयोजनाको फाइल पछ्याउने अभिभावक नहुँदा बेरुजु थुप्रिरहन्छ ।',
        ],
        [
          '२. तहगत वर्गीकरण र फर्स्यौट ड्यासबोर्ड',
          'महालेखा–FCGO–लेखा समितिको **एकीकृत लाइभ बेरुजु ड्यासबोर्ड** बनाई बेरुजुलाई **(क) असुलउपर नगद, (ख) नियमित गर्ने कागजी र (ग) १५ वर्ष नाघेका संसदीय उपसमितिबाट छिनोफानो गर्ने** गरी तीन भागमा वर्गीकरण गर्नुपर्छ ।',
          'लेखाउत्तरदायी अधिकृतको **पदोन्नति (कासमू) र निवृत्तिभरण फुकुवा** लाई वार्षिक कम्तीमा ४०% बेरुजु फर्स्यौट लक्ष्यसँग जोड्नुपर्छ ।',
          'असुलउपर बेरुजु नतिर्ने व्यक्ति वा ठेकेदारको कर, पेन्सन वा अन्य सरकारी भुक्तानीबाट **स्वचालित कट्टा (Offset)** गर्ने प्रणाली चलाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'बेरुजुको स्पष्ट वर्गीकरण, पेन्सन–करबाट स्वचालित असुली र अधिकारीको पदोन्नतिसँग आबद्धताले थुप्रिएको बेरुजु पहाड पगाल्छ ।',
    },
    rubric: [
      ['Separates active recoverable fraud from decade-old dissolved project paper tails', 'ताजा असुलउपर र पुराना खारेज आयोजनाका कागजी बेरुजु वर्गीकरण गरेको'],
      ['Proposes live OAG-FCGO-PAC portal, >40% annual promotion targets, and pension/tax offsets', 'एकीकृत पोर्टल, कासमू लक्ष्य र पेन्सन/कर कट्टा सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4251',
    subject: 'SOE Restructuring & Liquidation',
    marks: 5,
    sourceTitle: 'Sick Public Enterprises Valuation & Winding-Up Rules',
    sourcePath: FIN_PDF,
    en: {
      title: 'Valuation & Winding-Up Accounting for Chronically Defunct Public Enterprises',
      question:
        'Nepal still pays security guards, caretakers, and skeleton managers across defunct enterprises (Janakpur Cigarette, Birgunj Sugar, National Construction Company) closed for decades while land encroachers circle. Outline clean liquidation or lease accounting.',
      introduction:
        'Leaving closed factories in administrative limbo bleeds salaries indefinitely while rusting machinery loses residual scrap value.',
      sections: [
        [
          '1. Cost of Zombie Enterprises',
          '**Eroding Asset Values**: Decades-old unpaid staff gratuity disputes keep prime urban factory acres locked in weeds instead of generating industrial leases.',
        ],
        [
          '2. Clean Liquidation & Asset Transfer',
          'Conduct independent **NFRS Fair-Value Land & Scrap Audits**, settle verified worker gratuity arrears cleanly from scrap auctions, and transfer prime real estate strictly to a sovereign **Industrial Land Bank**—forbidding piecemeal political land sales.',
          'Strike defunct shell corporations cleanly off Companies Registrar and MoF equity ledgers once liabilities close.',
        ],
      ],
      conclusion:
        'Fair-value liquidation settles worker dues cleanly while transferring idle zombie factory land into productive public industrial estates.',
    },
    ne: {
      title: 'दशकौँदेखि बन्द सार्वजनिक संस्थानको सम्पत्ति मूल्याङ्कन र खारेजी (Liquidation) लेखा व्यवस्थापन',
      question:
        'जनकपुर चुरोट, वीरगञ्ज चिनी र नेसनल कन्स्ट्रक्सन जस्ता दशकौँदेखि बन्द संस्थानमा अझै पाले–व्यवस्थापकलाई तलब ख्वाउने र बहुमूल्य जग्गा अतिक्रमणमा पर्ने अवस्था छ । स्वच्छ खारेजी वा भाडा लेखा विधि लेख्नुहोस् ।',
      introduction:
        'बन्द कारखानालाई कानुनी रूपमा नचलाउने र खारेज पनि नगर्ने अनिर्णयले मेसिन खिया लाग्ने र जग्गा हडपिने दोहोरो क्षति भइरहेको छ ।',
      sections: [
        [
          '१. ‘जम्बी’ संस्थानको आर्थिक बोझ',
          '**अतिक्रमण र बक्यौता अलमल**: पुराना श्रमिकको उपदान हिसाब नटुङ्गिँदा बहुमूल्य औद्योगिक जग्गा वर्षौँदेखि बेकामे भएर बसेको छ ।',
        ],
        [
          '२. स्वच्छ खारेजी र जग्गा बैंक स्थानान्तरण',
          'स्वतन्त्र **NFRS बजार मूल्याङ्कन** गरी खिया लागेका मेसिन–स्क्र्याप लिलामबाट मजदुरको बाँकी उपदान र दायित्व फर्स्यौट गर्नुपर्छ ।',
          'ती कारखानाका जग्गा बिक्री नगरी **सरकारी ‘औद्योगिक भूमि बैंक’** मा हस्तान्तरण गरी नयाँ हरित उद्योगलाई दीर्घकालीन लिजमा दिनुपर्छ र खारेज कम्पनीको स्रेस्ता बन्द गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'पारदर्शी मूल्याङ्कन र श्रमिक दायित्व फर्स्यौटपछि बन्द संस्थानको जग्गा औद्योगिक भूमि बैंकमा सार्दा मृत सम्पत्ति उत्पादनशील बन्छ ।',
    },
    rubric: [
      ['Critiques paying indefinite caretakers while machines rust and land encroaches', 'बन्द संस्थानमा पाले–खर्च र जग्गा अतिक्रमणको क्षति देखाएको'],
      ['Proposes NFRS scrap settlement of worker dues + Industrial Land Bank transfer', 'स्क्र्याप लिलामबाट उपदान फर्स्यौट र औद्योगिक भूमि बैंक स्थानान्तरण सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4252',
    subject: 'Emergency Procurement Audit',
    marks: 5,
    sourceTitle: 'PPA Sec. 66 Special Circumstances & Relief Audits',
    sourcePath: FIN_PDF,
    en: {
      title: 'Auditing Emergency Disaster Relief Purchases (Tarps, Grain & Kits) Under PPA Sec. 66',
      question:
        'During sudden flood and earthquake emergencies, offices invoke Public Procurement Act Sec. 66 "special circumstances" to bypass competitive bidding—repeatedly resulting in overpriced tarpaulins and expired rations. How must post-crisis audits balance urgency with price integrity?',
      introduction:
        'Emergency speed is vital to save lives—yet Sec. 66 must never become a blank check to buy NPR 400 tarpaulins for NPR 2,200.',
      sections: [
        [
          '1. Misuse of Special-Circumstance Procurement',
          '**Manufactured Urgency & Rate Spikes**: Agencies neglect pre-monsoon framework rate contracts in April so they can buy crisis kits from favored suppliers at 3x rates in August.',
        ],
        [
          '2. Guardrails on Sec. 66 Emergency Audits',
          'Pre-sign annual **Provincial Multi-Vendor Framework Rate Contracts** for tarps, blankets, and dry rations every spring—limiting true Sec. 66 direct buys only to unforeseen gaps.',
          'Audit every Sec. 66 purchase against **Reference Market Price Indices (+15% Emergency Cap)** and require immediate 15-day public disclosure of vendor, quantity, and unit rate.',
        ],
      ],
      conclusion:
        'Springtime pre-signed framework contracts plus +15% market-rate audit caps keep emergency relief fast without disaster profiteering.',
    },
    ne: {
      title: 'विपद् विशेष परिस्थिति खरिद (ऐन दफा ६६) को लेखापरीक्षण: द्रुत राहत र मूल्य पारदर्शिताबीच सन्तुलन',
      question:
        'बाढी र भूकम्पको विशेष परिस्थिति (खरिद ऐन दफा ६६) देखाएर प्रतिस्पर्धा छली अत्यधिक महँगो त्रिपाल र कमसल खाद्यान्न किन्ने बेरुजु दोहोरिन्छ । विपद् खरिदमा गति र मूल्य शुद्धता कसरी सन्तुलित गर्ने ?',
      introduction:
        'ज्यान बचाउन विपद् खरिद छिटो हुनुपर्छ, तर पूर्वतयारी नगरेर दफा ६६ लाई महँगो कमिसन खाने लाइसेन्स बनाउनु गम्भीर अनियमितता हो ।',
      sections: [
        [
          '१. विशेष परिस्थिति प्रावधानको दुरुपयोग',
          '**कृत्रिम आकस्मिकता**: चैत–वैशाखमै फ्रेमवर्क दररेट सम्झौता नगरी साउनमा बाढी आएपछि ४०० को त्रिपाल २,२०० मा किन्ने प्रवृत्ति देखिन्छ ।',
        ],
        [
          '२. दफा ६६ नियन्त्रण र अडिट उपाय',
          'विपद्अघि नै बर्सेनि त्रिपाल, कम्बल र खाद्यान्नको **प्रादेशिक फ्रेमवर्क दररेट सम्झौता** गरी साँच्चै अपुग परिस्थितिमा मात्र दफा ६६ लागू गर्नुपर्छ ।',
          'दफा ६६ को हरेक खरिदमा **प्रचलित बजार मूल्यभन्दा १५% अधिकतम सीमा** र १५ दिनभित्र विक्रेता तथा एकाइ दर सार्वजनिक गर्ने अनिवार्य नियम राख्नुपर्छ ।',
        ],
      ],
      conclusion:
        'विपद्पूर्वको फ्रेमवर्क सम्झौता र बजार दरको १५% अधिकतम सीमाले आपत्कालीन राहतलाई छिटो र विपद्–लुटमुक्त बनाउँछ ।',
    },
    rubric: [
      ['Exposes neglected pre-monsoon rate contracts used to justify 3x Sec. 66 buys', 'पूर्व–सम्झौता नगरी दफा ६६ मा तेब्बर मूल्य हाल्ने विकृति देखाएको'],
      ['Proposes spring framework rate agreements + 15% market-price caps + 15-day disclosure', 'वसन्त फ्रेमवर्क सम्झौता, १५% मूल्य सीमा र १५ दिने सार्वजनिकीकरण सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4253',
    subject: 'Travel Allowance Integrity',
    marks: 5,
    sourceTitle: 'Foreign Travel Directives & Donor-Funded Per-Diem Overlaps',
    sourcePath: CORR_PDF,
    en: {
      title: 'Preventing Foreign Trip Per-Diem Double-Dipping (*Bhraman Peski* vs Donor DSA)',
      question:
        'Civil servants attending foreign donor conferences frequently collect full host-sponsored Daily Subsistence Allowances (DSA) and hotel stays while drawing matching government travel advances back home. How should treasury desks stop double-dipping?',
      introduction:
        'Collecting double public and donor per diems for the exact same overseas workshop constitutes textbook *Beruju* and corruption.',
      sections: [
        [
          '1. Information Asymmetry on Foreign Trips',
          '**Hidden Donor Sponsorships**: Accounts sections process domestic travel budgets blindly without seeing donor invitation letters specifying fully paid airfare, meals, and pocket stipends.',
        ],
        [
          '2. Mandatory Disclosure & Cross-Audit Controls',
          'Require **Original Donor Invitation & Cost-Coverage Declarations** uploaded into the centralized **Foreign Travel Portal** before any travel advance (*Peski*) releases.',
          'Restrict government top-ups strictly to **Proportional Uncovered Gaps** alongside automatic 15-day boarding-pass settlement audits.',
        ],
      ],
      conclusion:
        'Centralized donor-invitation uploads prior to travel advance release end double-dipped overseas per diems.',
    },
    ne: {
      title: 'वैदेशिक भ्रमणमा दाता भत्ता (DSA) र सरकारी भ्रमण पेस्कीबीचको दोहोरो भुक्तानी नियन्त्रण',
      question:
        'विदेशी दाताको पूर्ण खर्च र दैनिक भत्ता (DSA) पाइने सम्मेलनमा जाँदासमेत कर्मचारीले कार्यालयबाट दोहोरो भ्रमण पेस्की र भत्ता लिने बेरुजु भेटिने गरेको छ । कोष र लेखा शाखाले कसरी रोक्ने ?',
      introduction:
        'एउटै विदेश भ्रमणका लागि आयोजक र नेपाल सरकार दुवैतर्फबाट हवाई टिकट र दैनिक भत्ता लिनु स्पष्ट भ्रष्टाचार र असुलउपर हुने बेरुजु हो ।',
      sections: [
        [
          '१. दोहोरो सुविधाको सूचना खाडल',
          '**निमन्त्रणा सर्त लुकाउनु**: लेखा शाखामा दाताको मूल निमन्त्रणा र खर्च व्यहोर्ने पत्र नदेखाई सिधै सरकारी भ्रमण आदेश पेस गर्ने प्रवृत्ति छ ।',
        ],
        [
          '२. अनिवार्य खुलासा र पेस्की नियन्त्रण',
          'कुनै पनि वैदेशिक भ्रमण पेस्की निकासाअघि **दाताको मूल निमन्त्रणा र खर्च स्व–घोषणा** केन्द्रीय वैदेशिक भ्रमण पोर्टलमा अपलोड अनिवार्य गर्नुपर्छ ।',
          'दाताले नव्यहोरेको **आंशिक अन्तर (Top-up) मात्र** सरकारी कोषबाट पाइने र फर्किएको १५ दिनभित्र बोर्डिङ पाससहित फर्स्यौट गर्ने नियम कडा पार्नुपर्छ ।',
        ],
      ],
      conclusion:
        'मूल निमन्त्रणा पोर्टलमा अपलोड र आंशिक अन्तर मात्र भुक्तानी गर्ने नियमले वैदेशिक भ्रमणको दोहोरो भत्ता पूर्ण रोक्छ ।',
    },
    rubric: [
      ['Identifies hiding full donor DSA coverage letters when claiming govt Peski', 'दाताको खर्च पत्र लुकाएर सरकारी पेस्की लिने दोहोरोपन देखाएको'],
      ['Mandates central portal upload of donor letters + strict uncovered top-ups only', 'मूल निमन्त्रणा अपलोड र अपुग अन्तर मात्र भुक्तानी सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4254',
    subject: 'University Fiscal Sustainability',
    marks: 5,
    sourceTitle: 'Higher Education Pension Liability & Escrow Management',
    sourcePath: FIN_PDF,
    en: {
      title: 'Reforming Public University Tuition Escrows & Unfunded Pension Liabilities Without Bailouts',
      question:
        'Tribhuvan University and other public universities face looming bankruptcy from massive unfunded defined-benefit staff pensions alongside idle affiliated-college fee escrows. How must higher-education PFM reform?',
      introduction:
        'Unfunded university pensions threaten to swallow the entire higher-education grant budget, leaving zero funds for labs or libraries.',
      sections: [
        [
          '1. Looming University Solvency Trap',
          '**Defined-Benefit Overhang**: Continuing non-contributory lifetime pensions for ever-expanding faculty cadres while tuition stagnates forces annual emergency Treasury bailouts.',
        ],
        [
          '2. Contributory Escrow & Liability Reform',
          'Shift all new university hires strictly into **Funded Contributory Pension Accounts (SSF/CIT)** backed by dedicated tuition escrow contributions—ring-fencing legacy retiree liabilities into a separate MoF amortization schedule.',
          'Audit affiliated-college deposits transparently and grant universities predictable multi-year **Performance Fee-Indexation Formulas**.',
        ],
      ],
      conclusion:
        'Ring-fencing legacy pensions while moving new faculty onto funded contributory accounts saves public universities from perpetual bailouts.',
    },
    ne: {
      title: 'सार्वजनिक विश्वविद्यालयको पेन्सन दायित्व, शुल्क एस्क्रो र वित्तीय दिगोपन सुधार',
      question:
        'त्रिभुवन लगायत सार्वजनिक विश्वविद्यालयहरूमा योगदानरहित पेन्सन भारले समग्र अनुदान बजेट निल्ने र सम्बन्धन शुल्क एस्क्रो अस्पष्ट रहने समस्या छ । विश्वविद्यालयको वित्तीय सुधार उपाय लेख्नुहोस् ।',
      introduction:
        'बढ्दो निवृत्त प्राध्यापक–कर्मचारीको पेन्सन दायित्व र स्थिर शुल्कबीचको असन्तुलनले विश्वविद्यालयलाई अनुसन्धानको साटो पेन्सन बाड्ने निकाय बनाउँदै छ ।',
      sections: [
        [
          '१. विश्वविद्यालय टाट पल्टने जोखिम',
          '**अकोषित पेन्सन भार**: छुट्टै पेन्सन कोष नबनाई चालु अनुदानबाटै आजीवन पेन्सन दिँदा प्रयोगशाला र पुस्तकालय बजेट सुक्दै गएको छ ।',
        ],
        [
          '२. योगदान कोष र दायित्व पृथकीकरण',
          'नयाँ सबै प्राध्यापक–कर्मचारीलाई **कोषित योगदान–आधारित पेन्सन (SSF/नागरिक लगानी कोष)** मा सार्ने र पुराना पेन्सन दायित्वलाई छुट्टै कोषबाट चरणबद्ध फर्स्यौट गर्नुपर्छ ।',
          'सम्बन्धन तथा शुल्क एस्क्रो खाताको नियमित लेखापरीक्षण र कार्यसम्पादन–सम्बद्ध पारदर्शी शुल्क सूत्र लागू गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'नयाँ नियुक्तिमा योगदान–आधारित पेन्सन र पुराना दायित्वको अलग व्यवस्थापनले विश्वविद्यालयलाई टाट पल्टनबाट जोगाउँछ ।',
    },
    rubric: [
      ['Warns unfunded defined-benefit pensions devouring university lab/research grants', 'अकोषित पेन्सनले अनुसन्धान/ल्याब बजेट निल्ने जोखिम देखाएको'],
      ['Proposes funded contributory SSF/CIT for new hires + legacy ring-fencing', 'नयाँमा योगदान कोष र पुरानो दायित्व पृथकीकरण सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4255',
    subject: 'Open Contracting PFM',
    marks: 10,
    sourceTitle: 'Open Contracting Data Standard (OCDS) & Treasury Integration',
    sourcePath: GG_PDF,
    en: {
      title: 'Integrating Open Contracting Data Standards (OCDS) Across PPMO e-GP & Treasury Payments',
      question:
        'Currently, PPMO’s e-GP portal publishes who won a bid, yet fails to connect contracts onward to actual variation orders, time extensions, IPC invoices, and final *Beruju* outcomes inside CGAS/SuTRA. Explain how full end-to-end OCDS integration transforms public accountability.',
      introduction:
        'A clean tender award means little if hidden post-award variations double contract prices silently behind closed doors.',
      sections: [
        [
          '1. The "Award-to-Payment" Transparency Gap',
          '**Broken Data Trail**: Citizens and oversight journalists can see initial tender notices on Bolpatra (`e-GP`), yet cannot track whether the winning bidder delivered on time, collected 45% variations, or abandoned the bridge.',
        ],
        [
          '2. End-to-End OCDS–Treasury Integration',
          'Mandate **Open Contracting Data Standards (OCDS)** assigning every project one **Permanent Unique Contract ID** flowing seamlessly from NPC Project Bank → PPMO `e-GP` → CGAS/SuTRA EFT Payments → OAG Audit Results.',
          'Expose machine-readable **Red-Flag Dashboards** automatically spotlighting single-bid awards, >15% variation spikes, beneficial ownership links, and chronic delay contractors across all 753 municipalities.',
          'Require contractors to disclose **Beneficial Owners** upfront inside OCDS feeds to expose shell-company bidding rings.',
        ],
      ],
      conclusion:
        'Linking a single OCDS Contract ID from tender notice all the way to final treasury check and OAG audit makes post-award corruption visibly traceable.',
    },
    ne: {
      title: 'सार्वजनिक खरिद (e-GP) र कोष भुक्तानी (CGAS/SuTRA) बीच खुला ठेक्का मानक (OCDS) एकीकरण',
      question:
        'अहिले बोलपत्र पोर्टलमा कसले ठेक्का पायो भन्ने मात्र देखिन्छ, तर ठेक्का लागेपछिको भेरिएसन, म्याद थप, भुक्तानी र बेरुजु कोष प्रणालीसँग जोडिँदैन । सुरुदेखि अन्त्यसम्म खुला ठेक्का मानक (OCDS) एकीकरणले सुशासन कसरी बदल्छ ?',
      introduction:
        'ठेक्का प्रक्रिया स्वच्छ देखिए पनि ठेक्का लागिसकेपछि गोप्य रूपमा मूल्य दोब्बर पारिने भेरिएसन र म्याद थप नै नेपालको ठूलो भ्रष्टाचार क्षेत्र हो ।',
      sections: [
        [
          '१. ठेक्का र भुक्तानी बीचको सूचना खाडल',
          '**टुटेको डेटा शृङ्खला**: नागरिकले e-GP मा ठेक्का सूचना देखे पनि सो ठेक्कामा पछि ४५% भेरिएसन थपियो वा अलपत्र पर्‍यो भन्ने CGAS/SuTRA सँग जोडेर हेर्न सक्दैनन् ।',
        ],
        [
          '२. अन्त्य–सम्म OCDS–कोष एकीकरण',
          'आयोजना बैंक → `e-GP` → CGAS/SuTRA भुक्तानी → महालेखा नतिजासम्म चल्ने एउटै **स्थायी युनिक ठेक्का आईडी (OCDS Standard)** अनिवार्य गर्नुपर्छ ।',
          'एकल बोलपत्र, १५% भन्दा बढी भेरिएसन, ढिलासुस्ती र **वास्तविक लाभग्राही स्वामित्व (Beneficial Ownership)** देखाउने स्वचालित रातो–झण्डा ड्यासबोर्ड सार्वजनिक गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'बोलपत्रदेखि अन्तिम चेक र बेरुजुसम्म एउटै OCDS ठेक्का आईडी जोड्दा ठेक्कापछिको गोप्य भेरिएसन र सेटिङ स्वतः उजागर हुन्छ ।',
    },
    rubric: [
      ['Identifies missing post-award link between e-GP bids and CGAS/SuTRA variations', 'e-GP ठेक्का र CGAS/SuTRA को भेरिएसन–भुक्तानी बीचको विच्छेद देखाएको'],
      ['Proposes unique OCDS ID end-to-end + beneficial ownership + red-flag dashboards', 'स्थायी OCDS आईडी, वास्तविक मालिक खुलासा र रातो–झण्डा ड्यासबोर्ड सुझाएको'],
    ],
  }),
];
