import { p4Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const FISCAL_PDF = '/materials/public-procurement-fiscal-act.pdf';
const LGOA_PDF = '/materials/local-government-operation-act-2074.pdf';

export const PAPER_4_BATCH_B_QUESTIONS: WrittenQuestion[] = [
  p4Q({
    id: 'PSC-WR-4028',
    subject: 'Public Procurement Planning',
    marks: 10,
    sourceTitle: 'Public Procurement Act 2063 (Sec. 6–8) & Rules 2064 (Rule 6–10)',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Annual Procurement Planning & Realistic Cost Estimation Before Tender Float',
      question:
        'Why does Nepal’s Public Procurement Act 2063 mandate Master Procurement Plans (MPP) and Annual Procurement Plans (APP) backed by technical Cost Estimates (*Lagat Anuman*)? Explain how defective Cost Estimates sabotage downstream contracting.',
      introduction:
        'A public contract succeeds or fails at the planning and engineering estimation desk long before a single bid envelope is opened.',
      sections: [
        [
          '1. Statutory Role of APP, MPP & Cost Estimates',
          'Under PPA Sec. 6–8 and PPR Rules 6–10, entities must prepare multi-year MPPs (for projects exceeding threshold durations/budgets) and annual APPs grouped by works, goods, and consultancy—anchoring realistic technical specifications, district-rate/DoR norm-based Cost Estimates (*Lagat Anuman*), packaging logic (avoiding artificial split-tendering), and land/utility readiness prior to Notice publication.',
        ],
        [
          '2. Downstream Failures Caused by Flawed Cost Estimates',
          'Outdated district material rates (*Jilla Dar-Rate*), copy-pasted DPR quantities, or omitted site-geology surveys force bidders to gamble via front-loaded rates, trigger endless Variation Orders (*Bharpai/Karya Thap*), stall contracts under price disputes, or invite CIAA/OAG objections for inflated engineering estimates.',
        ],
      ],
      conclusion:
        'Enforcing field-verified Cost Estimates, zero-split packaging, and mandatory pre-tender site clearance turns procurement from firefighting into predictable execution.',
    },
    ne: {
      title: 'वार्षिक खरिद योजना र यथार्थपरक लागत अनुमान: बोलपत्र पूर्वको आधारशिला',
      question:
        'सार्वजनिक खरिद ऐन २०६३ ले गुरुयोजना, वार्षिक खरिद योजना र प्राविधिक लागत अनुमान (Cost Estimate) किन अनिवार्य गरेको छ? त्रुटिपूर्ण लागत अनुमानले ठेक्का कार्यान्वयनमा निम्त्याउने समस्या लेख्नुहोस् ।',
      introduction:
        'बोलपत्र खुल्नुअघि नै खरिद योजना र लागत अनुमान कमजोर भएमा उत्कृष्ट ठेकेदार छनोट भए पनि आयोजना सफल हुँदैन ।',
      sections: [
        [
          '१. गुरुयोजना, वार्षिक खरिद योजना र लागत अनुमानको व्यवस्था',
          'दफा ६–८ र नियमावली ६–१० बमोजिम बहुवर्षीय खरिद गुरुयोजना र वार्षिक खरिद योजना बनाई निर्माण, मालसामान र परामर्श प्याकेजिङ गर्नुपर्दछ; जिल्ला दररेट र नर्म्समा आधारित यथार्थ लागत अनुमान, स्पष्ट स्पेसिफिकेसन र जग्गा–साइट क्लियरेन्स बोलपत्रअघि नै टुङ्ग्याउनुपर्दछ ।',
        ],
        [
          '२. त्रुटिपूर्ण लागत अनुमानका दुष्परिणाम',
          'स्थलगत भौगर्भिक अध्ययनबिना DPR नक्कल गर्दा अस्वाभाविक दर (Front-loading), अनन्त भेरिएसन आदेश, म्याद थप विवाद, गुणस्तर ह्रास र अख्तियार/महालेखाबाट ‘बदनियतपूर्वक लागत बढाइएको’ बेरुजु उत्पन्न हुन्छ ।',
        ],
      ],
      conclusion:
        'स्थलगत नापजाँचमा आधारित लागत अनुमान र टुक्र्याउने प्रवृत्ति (Split-tendering) रोक्दा खरिद चक्र स्वच्छ र समयबद्ध बन्दछ ।',
    },
    rubric: [
      ['Cited PPA Sec. 6–8 MPP/APP rules and realistic Lagat Anuman norms.', 'ऐनको दफा ६–८ बमोजिम गुरुयोजना, वार्षिक खरिद योजना र दररेट–नर्म्स व्याख्या गरिएको ।'],
      ['Linked flawed DPR/estimates to front-loading, variations, and audit objections.', 'कमजोर लागत अनुमानले भेरिएसन र बेरुजु निम्त्याउने पक्ष स्पष्ट गरिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4029',
    subject: 'Procurement Methods & Thresholds',
    marks: 5,
    sourceTitle: 'Public Procurement Act 2063 (Sec. 8) & Rules 2064 (Rule 31–85)',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Choosing Procurement Methods: ICB, NCB, Sealed Quotation & Direct Purchase Guards',
      question:
        'Explain the statutory rationale and anti-fragmentation safeguards governing International Competitive Bidding (ICB), National Competitive Bidding (NCB), Sealed Quotation (*Silbandi Darbhau*), and Direct Purchase (*Sojhai Kharid*).',
      introduction:
        'Procurement methods balance competitive breadth against administrative transaction cost—provided thresholds are never evaded through artificial splitting.',
      sections: [
        [
          '1. Method Selection Hierarchy & Purpose',
          'Open competitive bidding (NCB with 30-day notice, or ICB with 45-day notice when domestic capacity/value thresholds warrant foreign competition) is the statutory default; Sealed Quotations (15-day notice) handle moderate-value routine purchases; Direct Purchase handles micro-spends, proprietary spare parts, or certified emergencies—while shopping/catalog systems serve standardized consumables.',
        ],
        [
          '2. Anti-Splitting & Transparency Safeguards',
          'PPR strictly prohibits splitting one cohesive requirement into smaller lots to drop below NCB/Sealed Quotation thresholds; all methods above micro-limits must route through PPMO’s e-GP (Bolpatra) portal with recorded market-rate comparative charts.',
        ],
      ],
      conclusion:
        'Respecting statutory thresholds and eliminating artificial package splitting keeps competition genuine across every expenditure rupee.',
    },
    ne: {
      title: 'खरिद विधिका आधारहरू: ICB, NCB, सिलबन्दी दरभाउ र सोझै खरिदको सीमा',
      question:
        'सार्वजनिक खरिद कानुनबमोजिम अन्तर्राष्ट्रिय/राष्ट्रिय बोलपत्र (ICB/NCB), सिलबन्दी दरभाउपत्र र सोझै खरिद छनोट गर्ने आधार र खरिद टुक्र्याउन नपाइने (Anti-splitting) सुरक्षा प्रबन्ध लेख्नुहोस् ।',
      introduction:
        'खरिदको लागत, बजार क्षमता र समय सन्तुलन गर्न कानुनले विभिन्न खरिद विधि तोकेको भए पनि तिनको दुरुपयोग रोक्न सीमा आवश्यक हुन्छ ।',
      sections: [
        [
          '१. खरिद विधिहरूको वर्गीकरण र औचित्य',
          'खुला बोलपत्र (NCB ३० दिन र प्राविधिक/सीमा नाघेमा ICB ४५ दिन) मुख्य विधि हो; मध्यम सीमाका नियमित खरिदमा १५ दिने सिलबन्दी दरभाउपत्र, र अति न्यून रकम, एकाधिकार पार्टपुर्जा वा आकस्मिक विपद्मा मात्र सोझै खरिद/क्याटलग विधि प्रयोग गरिन्छ ।',
        ],
        [
          '२. खरिद टुक्र्याउने (Splitting) विरुद्धका सुरक्षा उपाय',
          'एउटै प्रकृतिको खरिदलाई स–साना लटमा टुक्र्याएर बोलपत्र छल्नु गैरकानुनी हुन्छ; बजार दर तुलनात्मक तालिका (Comparative Statement) राख्ने र सीमामाथिका सबै खरिद e-GP (Bolpatra) बाट अनिवार्य गर्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'खरिद सीमाको इमानदार पालना र e-GP पारदर्शिताले प्रतिस्पर्धात्मक मूल्य र सार्वजनिक विश्वास सुनिश्चित गर्दछ ।',
    },
    rubric: [
      ['Distinguished ICB/NCB, Sealed Quotation, and Direct Purchase statutory triggers.', 'ICB/NCB, सिलबन्दी दरभाउ र सोझै खरिदका अवस्था र म्याद सही छुट्याइएको ।'],
      ['Emphasized anti-splitting ban and mandatory e-GP/comparative chart controls.', 'खरिद टुक्र्याउन नपाइने नियम र e-GP पारदर्शिता उल्लेख गरिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4030',
    subject: 'Bid Evaluation & Abnormally Low Tenders',
    marks: 10,
    sourceTitle: 'Public Procurement Act 2063 (Sec. 23–27) & PPR (Rule 59–65)',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Vetting Lowest Evaluated Bids & Combating Abnormally Low Tenders (ALTs)',
      question:
        'Nepal’s lowest-bid award culture often produces "40%-below-estimate" contracts that stall halfway through construction. Explain the statutory bid evaluation sequence and legal tools available to reject or safeguard Abnormally Low Tenders (ALTs).',
      introduction:
        'Lowest responsive price does not mean blind acceptance of reckless predatory bids that collapse mid-project.',
      sections: [
        [
          '1. Three-Stage Bid Evaluation Sequence',
          'Evaluation Committees must sequentially test: (a) Completeness & Eligibility (valid bid security, tax clearance, non-debarment, signed bid letter); (b) Technical & Qualification Responsiveness (average annual turnover, specific experience, key equipment/personnel); and (c) Financial Correction & Comparison (arithmetic correction, omission loading, and front-loading checks).',
        ],
        [
          '2. Tackling Abnormally Low Tenders Under PPA/PPR',
          'Where a bid falls substantially below the Cost Estimate (e.g., >15% below estimate), the Evaluation Committee must demand written rate-analysis justifications (material sourcing, methodology, haulage assumptions) and enforce escalated Additional Performance Security (e.g., extra 50% of the shortfall below the 85% threshold) or reject unsubstantiated predatory bids under PPA Sec. 23/27.',
        ],
      ],
      conclusion:
        'Rigorous rate-analysis scrutiny plus Additional Performance Security deters reckless low-bidding without sacrificing price competition.',
    },
    ne: {
      title: 'बोलपत्र मूल्याङ्कन प्रक्रिया र अस्वाभाविक न्यून दर (Abnormally Low Bid) नियन्त्रण',
      question:
        'लागत अनुमानभन्दा ३५–४० प्रतिशत कम कबोल गर्ने ठेकेदारले काम अलपत्र पार्ने समस्या नेपालमा व्याप्त छ । बोलपत्र मूल्याङ्कनका चरण उल्लेख गर्दै अस्वाभाविक न्यून दर (ALT) नियन्त्रण गर्ने कानुनी उपाय लेख्नुहोस् ।',
      introduction:
        'न्यूनतम मूल्याङ्कित सारभूत प्रभावग्राही बोलपत्र छनोट गर्नुको अर्थ असम्भव दररेट बोकेको ‘लटरी ठेकेदार’ लाई आँखा चिम्लेर ठेक्का दिनु होइन ।',
      sections: [
        [
          '१. बोलपत्र मूल्याङ्कनका तीन क्रमबद्ध चरण',
          'मूल्याङ्कन समितिले क्रमशः (क) रीत/पात्रता जाँच (धरौटी, कर चुक्ता, कालोसूची नरहेको), (ख) प्राविधिक तथा योग्यता जाँच (औसत कारोबार, समान कार्य अनुभव, जनशक्ति–उपकरण), र (ग) आर्थिक परीक्षण (अङ्कगणितीय त्रुटि सच्याउने र फ्रन्ट–लोडिङ जाँच) गर्नुपर्दछ ।',
        ],
        [
          '२. अस्वाभाविक न्यून दर (ALT) नियन्त्रण गर्ने कानुनी हतियार',
          'लागत अनुमानभन्दा १५ प्रतिशतभन्दा बढी कम दर पेस भएमा लिखित दर विश्लेषण (Rate Analysis) र कार्यविधि स्पष्टीकरण माग्नुपर्दछ; अपुष्ट भए अस्वीकार गर्ने र स्वीकारेमा ८५ प्रतिशतभन्दा कम भएको फरकको ५० प्रतिशत थप कार्यसम्पादन जमानत (Additional Performance Security) अनिवार्य असुल गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'दर विश्लेषणको कठोर जाँच र थप कार्यसम्पादन जमानतले अधुरा र कमसल ‘लो–बिड’ ठेक्काको रोग घटाउँछ ।',
    },
    rubric: [
      ['Outlined sequential completeness, technical/qualification, and financial evaluation.', 'रित, प्राविधिक योग्यता र आर्थिक मूल्याङ्कन क्रमबद्ध रूपमा लेखिएको ।'],
      ['Explained >15% ALT rate-analysis verification and additional performance security.', '१५% भन्दा कम दरमा दर विश्लेषण र थप कार्यसम्पादन जमानत उपाय प्रस्तुत गरिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4031',
    subject: 'Consultancy Procurement',
    marks: 5,
    sourceTitle: 'Public Procurement Act 2063 (Sec. 29–39) & PPR (Rule 69–82)',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Selecting Consultants: QCBS, QBS, LCS & CQS Method Selection Logic',
      question:
        'Differentiate Quality and Cost-Based Selection (QCBS), Quality-Based Selection (QBS), Least-Cost Selection (LCS), and Consultants’ Qualifications Selection (CQS)—identifying when each is appropriate in Nepalese public projects.',
      introduction:
        'Buying intellectual advisory services purely on lowest price yields cut-and-paste DPRs; procurement law therefore privileges technical merit.',
      sections: [
        [
          '1. Core Consultancy Selection Methods',
          'QCBS (default, typically 80:20 or 70:30 technical-to-financial weight) balances expert team caliber with competitive fee; QBS ignores price initially and negotiates solely with the top-ranked firm for ultra-complex designs (e.g., tunnel hydropower, master policy reforms); LCS awards the lowest financial bid among those clearing a strict technical pass mark (e.g., standard statutory audits/testing); CQS selects one qualified firm directly for small niche assignments.',
        ],
        [
          '2. Integrity Checks Against CV Fabrication',
          'Verify signed exclusivity/availability declarations of proposed Key Experts, cap substitution post-award to equivalent/higher credentials, and bar firms with upstream-downstream conflicts of interest.',
        ],
      ],
      conclusion:
        'Matching QCBS/QBS/LCS/CQS to intellectual complexity while policing CV authenticity upgrades DPR and policy quality.',
    },
    ne: {
      title: 'परामर्श सेवा खरिद विधि: QCBS, QBS, LCS र CQS छनोटको व्यावहारिक आधार',
      question:
        'सार्वजनिक खरिद ऐनबमोजिम परामर्शदाता छनोटका QCBS, QBS, LCS र CQS विधिको भिन्नता स्पष्ट पार्दै कुन प्रकृतिको काममा कुन विधि उपयुक्त हुन्छ लेख्नुहोस् ।',
      introduction:
        'बौद्धिक तथा प्राविधिक परामर्श सेवा सस्तो मूल्यकै भरमा किन्दा गुणस्तरहीन DPR र गलत नीति बन्ने जोखिम रहन्छ ।',
      sections: [
        [
          '१. चार प्रमुख परामर्श छनोट विधिको प्रयोग',
          'QCBS (सामान्यतया ८०:२० वा ७०:३० भार) ले गुणस्तर र लागत सन्तुलन गर्दछ; QBS जटिल तथा बहुआयामिक कार्य (जस्तै सुरुङ, मेगा जलविद्युत् डिजाइन) मा उच्चतम प्राविधिक अङ्क ल्याउनेसँग मात्र शुल्क वार्ता गर्न प्रयोग हुन्छ; LCS न्यूनतम प्राविधिक मापदण्ड पूरा गरेकामध्ये कम मूल्यको छनोट गर्न (लेखापरीक्षण/जाँच); र CQS सानो विशेष कार्यमा योग्य फर्म छान्न प्रयोग हुन्छ ।',
        ],
        [
          '२. नक्कली CV र स्वार्थ बाझिने समस्या रोकथाम',
          'प्रस्तावित मुख्य विशेषज्ञको मञ्जुरीनामा प्रमाणीकरण, ठेक्कापछि उही स्तरको विकल्पविना विज्ञ फेर्न नपाइने सर्त र डिजाइन–निर्माण स्वार्थ बाझिने (Conflict of Interest) फर्मलाई अयोग्य ठहर गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'कामको जटिलताअनुसार उपयुक्त विधि र विज्ञ प्रमाणीकरण अपनाउँदा परामर्श सेवाको गुणस्तर र विश्वसनीयता बढ्दछ ।',
    },
    rubric: [
      ['Accurately contrasted QCBS, QBS, LCS, and CQS technical/cost mechanics.', 'QCBS, QBS, LCS र CQS को प्राविधिक–आर्थिक भार र प्रयोग क्षेत्र सही छुट्याइएको ।'],
      ['Added anti-CV-fraud and conflict-of-interest integrity controls.', 'नक्कली CV र स्वार्थको द्वन्द्व नियन्त्रण उपाय समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4032',
    subject: 'EoI & Shortlisting Governance',
    marks: 5,
    sourceTitle: 'Public Procurement Rules 2064 (Rule 70–74)',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Expression of Interest (EoI) & Shortlisting: Preventing Tailor-Made Exclusion',
      question:
        'Explain the statutory rules for inviting Expressions of Interest (EoI) and compiling a 3-to-6-firm shortlist for consultancy RFPs—highlighting safeguards against "tailor-made" criteria that lock out genuine competition.',
      introduction:
        'Shortlisting narrows high transaction-cost RFP evaluations, yet biased EoI scoring can pre-determine winners before proposals are even written.',
      sections: [
        [
          '1. Statutory EoI & Shortlist Rules',
          'Entities publish an open EoI notice (minimum 15 days) specifying objective weights for experience, general/specific assignments, financial capacity, and organizational infrastructure; scoring top-ranked firms onto a shortlist of 3 to 6 (excluding sister/cross-owned entities from dominating the same shortlist) before issuing the Request for Proposals (RFP).',
        ],
        [
          '2. Guarding Against Tailor-Made Criteria',
          'Ban arbitrary geography-narrow requirements (e.g., "experience solely inside District X in last 18 months"), require pre-disclosure of full EoI sub-criteria weights in the EoI document itself, and publish shortlisting score justifications on e-GP.',
        ],
      ],
      conclusion:
        'Transparent, proportional EoI weighting protects fair market entry while giving agencies a genuinely comparable RFP pool.',
    },
    ne: {
      title: 'आशयपत्र (EoI) र संक्षिप्त सूची (Shortlisting): मिलोमतो र कृत्रिम बन्देजको रोकथाम',
      question:
        'परामर्श सेवाका लागि आशयपत्र (EoI) माग गरी ३ देखि ६ फर्मको संक्षिप्त सूची तयार पार्ने कानुनी प्रक्रिया उल्लेख गर्दै ‘अनुकूलित मापदण्ड’ (Tailor-made criteria) बाट हुने प्रतिस्पर्धा निषेध कसरी रोक्ने लेख्नुहोस् ।',
      introduction:
        'संक्षिप्त सूची निर्माण प्रक्रिया निष्पक्ष नभएमा RFP जारी हुनुअघि नै निश्चित फर्मलाई जिताउने ‘म्याच फिक्सिङ’ को जोखिम हुन्छ ।',
      sections: [
        [
          '१. EoI र संक्षिप्त सूचीको कानुनी व्यवस्था',
          'कम्तीमा १५ दिने सूचनामार्फत फर्मको सामान्य/विशिष्ट अनुभव, वित्तीय क्षमता र संस्थागत संरचनाको वस्तुपरक मूल्याङ्कन गरी ३ देखि ६ फर्मको संक्षिप्त सूची तयार गरी मात्र RFP जारी गर्नुपर्दछ (एउटै स्वार्थ समूहका भगिनी फर्महरूको वर्चस्व रोकी) ।',
        ],
        [
          '२. अनुकूलित मापदण्ड र मिलोमतो रोक्ने उपाय',
          'निश्चित जिल्ला/कार्यालयमै काम गरेको वा असान्दर्भिक विशिष्ट सर्त राख्ने प्रवृत्ति निषेध गर्ने, EoI कागजातमै उप–सूचक भार पूर्वघोषणा गर्ने र संक्षिप्त सूची नतिजाको प्राप्ताङ्क e-GP मा पारदर्शी प्रकाशन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'समानुपातिक र पूर्वघोषित EoI मापदण्डले योग्य परामर्शदाताको निष्पक्ष प्रतिस्पर्धा सुनिश्चित गर्दछ ।',
    },
    rubric: [
      ['Described 15-day EoI, objective capability scoring, and 3–6 firm shortlist cap.', '१५ दिने सूचना, वस्तुपरक मूल्याङ्कन र ३–६ फर्मको संक्षिप्त सूची नियम उल्लेख गरिएको ।'],
      ['Addressed tailor-made specification bias and e-GP score transparency.', 'अनुकूलित सर्त निषेध र प्राप्ताङ्क पारदर्शिता समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4033',
    subject: 'Contract Management & Price Adjustment',
    marks: 5,
    sourceTitle: 'Public Procurement Act 2063 (Sec. 55) & PPR (Rule 119)',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Price Adjustment Formulas in Multi-Year Works: Balancing Inflation Risk & Abuse',
      question:
        'Under PPA Sec. 55 and PPR Rule 119, explain when and how standard Price Adjustment formulas apply in multi-year construction contracts—and how to prevent contractors from exploiting index swings during self-caused delays.',
      introduction:
        'Without inflation indexing on multi-year works, contractors either price catastrophic buffers upfront or abandon sites when bitumen and steel spike.',
      sections: [
        [
          '1. Statutory Formula & Eligibility Rules',
          'Price Adjustment applies to works contracts exceeding 12 months (unless fixed-price expressly applies) using weighted NRB/CBS commodity price indices ($P_n = a + b \\frac{L_n}{L_o} + c \\frac{M_n}{M_o} + \\dots$) capped by statutory ceiling rules, adjusting symmetrically both upward and downward.',
        ],
        [
          '2. Blocking Abuse During Contractor-Caused Delays',
          'Crucially, never grant upward Price Adjustment on work executed during contractor-attributable delay periods (freeze indices at the original intended completion date or use whichever index is lower), and verify certified base-date vs billing-date indices strictly.',
        ],
      ],
      conclusion:
        'Freezing indices after contractor-caused defaults turns Price Adjustment into a fair risk-sharing shield rather than a delay bonus.',
    },
    ne: {
      title: 'बहुवर्षीय निर्माण ठेक्कामा मूल्य समायोजन सूत्र र ढिलाइमा दुरुपयोग रोकथाम',
      question:
        'सार्वजनिक खरिद ऐन दफा ५५ र नियमावली ११९ बमोजिम मूल्य समायोजन (Price Adjustment) लागु हुने सर्त र सूत्र स्पष्ट पार्दै ठेकेदारकै ढिलाइ भएको अवधिमा मूल्यवृद्धि दाबी गर्ने विकृति कसरी रोक्ने लेख्नुहोस् ।',
      introduction:
        'बहुवर्षीय आयोजनामा बजार मूल्यवृद्धिको जोखिम सन्तुलन गर्न मूल्य समायोजन आवश्यक भए पनि ढिलो काम गरी अतिरिक्त लाभ लिने प्रवृत्ति रोक्नुपर्दछ ।',
      sections: [
        [
          '१. मूल्य समायोजन लागु हुने कानुनी अवस्था र सूत्र',
          'सामान्यतया १२ महिनाभन्दा बढी अवधिको निर्माण ठेक्कामा राष्ट्र बैङ्क/तथ्याङ्क कार्यालयको सूचकाङ्कमा आधारित भारित सूत्र प्रयोग गरी घट्दो र बढ्दो दुवै दिशामा कानुनी अधिकतम सीमाभित्र रही मूल्य समायोजन गरिन्छ ।',
        ],
        [
          '२. ठेकेदारको ढिलाइमा अनुचित लाभ रोक्ने नियम',
          'ठेकेदारकै कमजोरीले म्याद गुज्रेपछिको अवधिमा काम गर्दा बढेको सूचकाङ्क दिनु हुँदैन—निर्धारित सम्पन्न मिति र वास्तविक बिल मितिमध्ये जुन सूचकाङ्क कम छ सोही मात्र लागु गरी ढिलाइलाई पुरस्कृत गर्ने प्रवृत्ति रोकिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'जिम्मेवार पक्षअनुसार सूचकाङ्क स्थिरीकरण (Index Freeze) ले इमानदार जोखिम बाँडफाँड कायम राख्दछ ।',
    },
    rubric: [
      ['Explained >12-month eligibility, NRB/CBS index weighting, and two-way symmetry.', '१२ महिनाभन्दा बढी अवधि, सूचकाङ्क सूत्र र घटबढ दुवै समायोजन स्पष्ट गरिएको ।'],
      ['Specified freezing indices at scheduled completion during contractor delays.', 'ठेकेदारको ढिलाइमा म्यादभित्रको न्यून सूचकाङ्क मात्र लागु हुने सुरक्षा उल्लेख गरिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4034',
    subject: 'Contract Variations & Scope Creep',
    marks: 10,
    sourceTitle: 'Public Procurement Act 2063 (Sec. 54) & PPR (Rule 118)',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Variation Orders Under PPA Sec. 54: Statutory Approval Hierarchies & Scope-Creep Control',
      question:
        'Variation Orders (*Karya Thap / Bharpai*) frequently inflate road and building contract costs by 30–50% without fresh competition. Detail the statutory approval tiers under PPA Sec. 54 and operational controls to stop artificial Variation abuses.',
      introduction:
        'Legitimate unforeseen site geology warrants variations; using variations to smuggle unbid luxury items or rescue low-bidders undermines public law.',
      sections: [
        [
          '1. Statutory Variation Thresholds & Approval Tiers',
          'Under PPA Sec. 54 and PPR Rule 118, variations require recorded technical necessity and budget source verification, escalating strictly by cumulative percentage: Departmental Chief/Accounting Officer up to 10%, Secretary/Ministry level up to 15%, Cabinet approval above 15–25% (and strict prohibition against altering basic contract scope or shifting rates arbitrarily outside existing BoQ item analogies).',
        ],
        [
          '2. Operational Controls Against Variation Abuse',
          'Mandate independent third-party engineer verification for quantity spikes, bar "negative variations" on low-quoted BoQ items paired with "positive variations" on high-quoted items (rate-rigging), require pre-execution Variation approval (ending ex-post *Ghatana Pachi* regularization), and trigger CIAA/OAG mandatory review whenever variations cross 15%.',
        ],
      ],
      conclusion:
        'Prior technical approval, zero ex-post regularization, and anti-rate-switching audits close Nepal’s biggest post-award leakage channel.',
    },
    ne: {
      title: 'भेरिएसन आदेश (दफा ५४): स्वीकृति अधिकार तह र अनियन्त्रित लागत वृद्धि नियन्त्रण',
      question:
        'ठेक्का लागिसकेपछि भेरिएसन आदेशमार्फत लागत ३०–५० प्रतिशत बढाउने प्रवृत्ति रोकिएको छैन । दफा ५४ बमोजिमका स्वीकृति तह उल्लेख गर्दै भेरिएसन दुरुपयोग रोक्ने व्यावहारिक उपाय लेख्नुहोस् ।',
      introduction:
        'अकल्पनीय भौगर्भिक परिस्थितिका लागि बनेको भेरिएसन प्रावधानलाई लो–बिड क्षतिपूर्ति गर्ने र बिनाप्रतिस्पर्धा काम थप्ने हतियार बनाइनु हुँदैन ।',
      sections: [
        [
          '१. भेरिएसन आदेशका कानुनी सीमा र स्वीकृति तह',
          'दफा ५४ र नियमावली ११८ अनुसार प्राविधिक औचित्य र बजेट सुनिश्चिततासहित १०% सम्म विभागीय प्रमुख/लेखाउत्तरदायी अधिकृत, १५% सम्म मन्त्रालय/सचिव र १५–२५% माथि मन्त्रिपरिषद् स्वीकृति अनिवार्य छ; ठेक्काको आधारभूत प्रकृति बदल्न पाइँदैन ।',
        ],
        [
          '२. भेरिएसन दुरुपयोग रोक्ने कडा उपाय',
          'कम दर हालेका आइटम घटाएर (Negative variation) बढी दर हालेका आइटम थप्ने चलखेल रोक्ने, काम हुनुअगावै पूर्व–स्वीकृति अनिवार्य गरी ‘घट्यो–पछिको अनुमोदन’ बन्द गर्ने र १५% नाघेमा स्वतन्त्र प्राविधिक परीक्षण अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'पूर्व–स्वीकृति कडाइ र दर–सन्तुलन परीक्षणले ठेक्कापछिको अनियन्त्रित लागत चुहावट बन्द गर्दछ ।',
    },
    rubric: [
      ['Listed accurate PPA Sec. 54 hierarchical thresholds (10% / 15% / >15% Cabinet).', 'दफा ५४ का १०%, १५% र सोभन्दा माथिका स्वीकृति तह सही लेखिएको ।'],
      ['Diagnosed BoQ rate-switching (negative/positive variation games) and ex-post bans.', 'कम–बढी दर आइटम अदलबदल र कामपछिको अनुमोदन रोक्ने उपाय स्पष्ट गरिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4035',
    subject: 'Time Extensions & Liquidated Damages',
    marks: 5,
    sourceTitle: 'Public Procurement Act 2063 (Sec. 56 & 59) & PPR (Rule 120–121)',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Time Extensions vs Liquidated Damages (LD): Ending Perpetual Contract Drift',
      question:
        'Nepal’s 12th/13th PPR amendments sparked debate over blanket contract extensions vs strict penalties. Explain the statutory test distinguishing justified Time Extension (*Myad Thap*) from mandatory Liquidated Damages (*Purbadharita Kshatipurti*) and termination.',
      introduction:
        'Rewarding chronic contractor defaults with cost-free extensions destroys accountability; penalizing government-caused delays collapses due process.',
      sections: [
        [
          '1. Fault-Based Extension vs Mandatory LD',
          'Under PPA Sec. 56, extensions without penalty are lawful ONLY for employer-caused impediments (unacquired site, late drawings, unpaid IPCs) or verified *Force Majeure*; conversely, contractor-attributable slippage triggers daily Liquidated Damages (0.05% of contract price per day, capped at 10% over 200 days) under PPR Rule 121.',
        ],
        [
          '2. Ending Perpetual Drift Beyond the 10% LD Cap',
          'Enforce critical-path delay attribution logs monthly, prohibit blanket grace extensions to firms failing revised milestone schedules backed by valid bank guarantees, and initiate decisive termination plus forfeiture of Performance Security once the 10% LD ceiling is breached.',
        ],
      ],
      conclusion:
        'Separating employer delays from contractor defaults cleanly makes extensions fair and 10% LD termination credible.',
    },
    ne: {
      title: 'ठेक्का म्याद थप र पूर्वनिर्धारित क्षतिपूर्ति (LD): अनन्त ठेक्का लम्ब्याउने प्रवृत्ति अन्त्य',
      question:
        'निर्माण ठेक्कामा पटक–पटक म्याद थप गर्दा समयमै आयोजना सम्पन्न नहुने समस्या देखिएको छ । कानुनबमोजिम जायज म्याद थप र पूर्वनिर्धारित क्षतिपूर्ति (Liquidated Damages) लागु गर्ने आधार लेख्नुहोस् ।',
      introduction:
        'कार्यालयको गल्तीमा जरिवाना लगाउनु अन्याय हो भने ठेकेदारको लापरबाहीमा निःशुल्क म्याद थप्दै जानु सुशासनविपरीत हो ।',
      sections: [
        [
          '१. जायज म्याद थप र पूर्वनिर्धारित क्षतिपूर्ति (LD) को आधार',
          'दफा ५६ बमोजिम साइट हस्तान्तरण नहुनु, नक्सा–भुक्तानी ढिलाइ वा प्रमाणित काबुबाहिरको परिस्थिति (Force Majeure) मा मात्र बिनाजरिवाना म्याद थपिन्छ; ठेकेदारको ढिलाइमा प्रतिदिन ठेक्का रकमको ०.०५% (अधिकतम १०% वा २०० दिन) पूर्वनिर्धारित क्षतिपूर्ति असुल गरिन्छ ।',
        ],
        [
          '२. १०% सीमा नाघेपछिको निर्णायक कारबाही',
          'मासिक क्रिटिकल–पाथ ढिलाइ अभिलेख राख्ने, परिमार्जित कार्यतालिका र मान्य बैङ्क जमानतबिना थोक म्याद थप बन्द गर्ने र १०% LD सीमा नाघ्नासाथ जमानत जफत गरी ठेक्का तोड्ने प्रक्रिया थालिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'मासिक ढिलाइ लेखाजोखा र १०% LD पछिको निर्णायक ठेक्का रद्धले ‘खोलामा पुल अधुरो’ राख्ने संस्कार अन्त्य गर्दछ ।',
    },
    rubric: [
      ['Distinguished employer/force-majeure grounds from contractor default triggering 0.05%/day LD.', 'कार्यालय/काबुबाहिर कारण र ठेकेदार ढिलाइमा ०.०५% (अधिकतम १०%) LD नियम स्पष्ट गरिएको ।'],
      ['Advocated critical-path logs, valid BGs, and termination past 10% LD cap.', 'मासिक प्रगति ट्र्याकिङ र १०% नाघे ठेक्का तोड्ने कारबाही सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4036',
    subject: 'Procurement Dispute Resolution',
    marks: 5,
    sourceTitle: 'Public Procurement Act 2063 (Sec. 47–51)',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Two-Tier Bid Challenge Review: Head of Entity & Public Procurement Review Committee (PPRC)',
      question:
        'Outline Nepal’s two-tier statutory grievance mechanism for aggrieved bidders under PPA Sec. 47–51—highlighting freeze windows, review deposits, and lessons to keep projects moving without sacrificing due process.',
      introduction:
        'Bidders need fast, impartial redress against biased evaluations without turning frivolous petitions into infinite project stalls.',
      sections: [
        [
          '1. Two-Tier Statutory Review Workflow',
          'Tier 1: Within 7 days of Intent-to-Award (*Aashaya Patra*) notice, an aggrieved bidder files a complaint before the Procuring Entity Chief, who must issue a reasoned decision within 5 days. Tier 2: Unsatisfied bidders above statutory value thresholds appeal within 7 days to the independent Public Procurement Review Committee (PPRC) with a refundable 1% security deposit; PPRC must decide within 30 days.',
        ],
        [
          '2. Balancing Speed & Integrity',
          'Mandate itemized technical disqualification disclosures in the initial Notice so losing bidders see objective gaps immediately, penalize vexatious repeat filings via deposit forfeiture, and publish PPRC precedent rulings as training guides for entity Evaluation Committees.',
        ],
      ],
      conclusion:
        'Clear disqualification reasons upfront plus strict 5-day/30-day adjudication keeps PPRC review swift and credible.',
    },
    ne: {
      title: 'खरिद पुनरावलोकन संयन्त्र: कार्यालय प्रमुख र सार्वजनिक खरिद पुनरावलोकन समिति (PPRC)',
      question:
        'सार्वजनिक खरिद ऐन दफा ४७–५१ बमोजिम बोलपत्रदाताको उजुरी सुन्ने दुई–तह पुनरावलोकन प्रणालीको प्रक्रिया र खरिद कार्य नरोकी न्याय दिने सुधार उपाय लेख्नुहोस् ।',
      introduction:
        'असन्तुष्ट बोलपत्रदाताले छिटो न्याय पाउनुपर्दछ तर झुटो उजुरीले विकास आयोजना वर्षौँ रोकिनु हुँदैन ।',
      sections: [
        [
          '१. दुई–तहको कानुनी पुनरावलोकन प्रक्रिया',
          'तह १: आशयपत्र सूचनाको ७ दिनभित्र खरिद अधिकारीसमक्ष निवेदन दिई ५ दिनभित्र सकारण निर्णय पाउने; तह २: चित्त नबुझेमा ७ दिनभित्र १% धरौटीसहित स्वतन्त्र सार्वजनिक खरिद पुनरावलोकन समिति (PPRC) मा पुनरावेदन गर्न सकिने र समितिले ३० दिनभित्र निर्णय दिनुपर्ने व्यवस्था छ ।',
        ],
        [
          '२. पारदर्शिता र अनावश्यक ढिलाइ नियन्त्रण',
          'आशयपत्रमै असफल हुनाको ठोस प्राविधिक कारण खुलाउने, बदनियतपूर्ण झुटो उजुरीमा धरौटी जफत कडाइ गर्ने र PPRC का नजिरहरू सार्वजनिक गरी मूल्याङ्कन समितिलाई तालिम दिइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'निष्पक्ष पूर्वसूचना र समयबद्ध ५/३० दिने निर्णयले उजुरी न्यूनीकरण र द्रुत खरिद दुवै सघाउँछ ।',
    },
    rubric: [
      ['Stated exact 7-day/5-day Entity Chief and 7-day/1%-deposit/30-day PPRC timelines.', '७ दिन/५ दिन र PPRC मा १% धरौटी/३० दिने निर्णय म्याद सही लेखिएको ।'],
      ['Proposed upfront disqualification reasoning and frivolous-claim deposit forfeiture.', 'असफल कारण पूर्वप्रकाशन र झुटो उजुरीमा धरौटी जफत सुधार सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4037',
    subject: 'Framework & Multi-Year Contracts',
    marks: 5,
    sourceTitle: 'Public Procurement Rules 2064 (Rule 15 & 85Ka)',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Framework Agreements & Rate Contracts for Standardized Recurring Public Supplies',
      question:
        'Why do Nepalese ministries and hospitals waste weeks re-tendering routine items like stationery, diagnostics, and IT spares annually? Explain how Framework Agreements streamline recurring procurement while preserving competition.',
      introduction:
        'Running repetitive 30-day NCB tenders for identical office supplies drains staff hours and produces emergency stockouts.',
      sections: [
        [
          '1. Mechanics of Framework Agreements',
          'A procuring agency (or central aggregator like PPMO/Department of Health) conducts one competitive tender to pre-lock unit prices, technical SLAs, and delivery terms with one or multiple qualified suppliers for 1–2 years—enabling instant Call-Off Purchase Orders whenever stock drops without re-tendering.',
        ],
        [
          '2. Integrity & Market-Alignment Controls',
          'Include semi-annual e-catalog price-cap benchmarks against open market rates, use secondary mini-competitions among panel vendors for large call-offs, and avoid exclusive lock-in by maintaining at least 2–3 ranked panel vendors to prevent supply blackouts.',
        ],
      ],
      conclusion:
        'Multi-vendor Framework Agreements compress routine procurement lead times from months to days while maintaining competitive rates.',
    },
    ne: {
      title: 'फ्रेमवर्क सम्झौता र दररेट ठेक्का: नियमित सरकारी आपूर्तिमा समय र लागत बचत',
      question:
        'अस्पतालको औषधि, मसलन्द र IT सामग्री प्रत्येक पटक छुट्टाछुट्टै बोलपत्र गर्दा समय खेर गइरहेको छ । फ्रेमवर्क सम्झौता (Framework Agreement) को अवधारणा र प्रतिस्पर्धा जोगाउने उपाय लेख्नुहोस् ।',
      introduction:
        'नियमित र मानकीकृत वस्तुका लागि वर्षमा दर्जनौँ पटक ३० दिने बोलपत्र गर्दा प्रशासनिक भार र सामग्री अभाव दुवै बढ्दछ ।',
      sections: [
        [
          '१. फ्रेमवर्क सम्झौताको कार्यप्रणाली',
          'केन्द्रीय वा विभागीय निकायले एकपटक खुला प्रतिस्पर्धाबाट १–२ वर्षका लागि एकाइ दर, गुणस्तर मापदण्ड र आपूर्ति सर्त तय गरी एक वा बहु–आपूर्तिकर्तासँग सम्झौता गर्दछ; त्यसपछि आवश्यकता पर्नासाथ तत्काल खरिद आदेश (Call-off Order) मार्फत मालसामान मगाइन्छ ।',
        ],
        [
          '२. प्रतिस्पर्धा र बजार मूल्य सन्तुलन कायम राख्ने उपाय',
          'अर्धवार्षिक बजार दररेट तुलना गरी मूल्य सीमा (Price Cap) पुनरवलोकन गर्ने, प्यानलमा कम्तीमा २–३ आपूर्तिकर्ता राखी ठूला अर्डरमा मिनी–प्रतिस्पर्धा गराउने र गुणस्तर परीक्षण सुनिश्चित गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'बहु–आपूर्तिकर्ता फ्रेमवर्क प्रणालीले आपूर्ति चुस्त, मितव्ययी र अभावमुक्त बनाउँछ ।',
    },
    rubric: [
      ['Explained master rate-locking plus rapid call-off orders for recurring standardized items.', 'एकपटक दर तय गरी Call-off order बाट छिटो आपूर्ति गर्ने फ्रेमवर्क विधि स्पष्ट गरिएको ।'],
      ['Recommended multi-vendor panels, price-cap reviews, and mini-competitions.', 'बहु–आपूर्तिकर्ता प्यानल र बजार मूल्य पुनरवलोकन उपाय समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4038',
    subject: 'Contractor Blacklisting & Debarment',
    marks: 5,
    sourceTitle: 'Public Procurement Act 2063 (Sec. 63) & PPR (Rule 141)',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Blacklisting & Debarment Under PPA Sec. 63: Natural Justice & Shell-Company Evasion',
      question:
        'Outline the statutory grounds and procedural safeguards for PPMO Blacklisting (1–3 years) under PPA Sec. 63—and explain how disqualified contractors evade bans using proxy firms and relatives.',
      introduction:
        'Blacklisting protects public funds from repeat fraudsters and chronic defaulters, yet sloppy hearings get overturned in writ courts while clever owners switch company registrations.',
      sections: [
        [
          '1. Statutory Grounds & Natural Justice Procedure',
          'Under PPA Sec. 63, PPMO may blacklist bidders for 1–3 years upon documented referral by a procuring entity for cartel collusion, forged documents/bank guarantees, failing to sign awarded contracts, or material breach/abandonment—provided strict *Audi Alteram Partem* (show-cause notice, right to defense, reasoned decision) is observed.',
        ],
        [
          '2. Closing Proxy & Beneficial-Ownership Loopholes',
          'Link PPMO e-GP blacklists directly with OCR (Office of Company Registrar) PAN/citizenship databases so directors, major shareholders, and sister entities of blacklisted firms cannot bid through fresh shell companies or joint-venture minority partners.',
        ],
      ],
      conclusion:
        'Pairing rock-solid natural-justice records with Beneficial Ownership cross-checks stops banned contractors from re-entering under new labels.',
    },
    ne: {
      title: 'ठेकेदार कालोसूची (दफा ६३): प्राकृतिक न्यायको सिद्धान्त र छद्म फर्म नियन्त्रण',
      question:
        'सार्वजनिक खरिद ऐन दफा ६३ बमोजिम कालोसूचीमा राख्ने आधार र प्रक्रिया उल्लेख गर्दै कालोसूचीमा परेका ठेकेदारले अर्को फर्म वा नातेदारको नामबाट ठेक्का लिने विकृति कसरी रोक्ने लेख्नुहोस् ।',
      introduction:
        'कमसल काम गर्ने वा किर्ते कागजात बुझाउनेलाई कालोसूचीमा राख्दा कार्यविधि मिचिए अदालतबाट बदर हुन्छ भने कानुन छल्न ‘खोस्टा कम्पनी’ खोलिन्छ ।',
      sections: [
        [
          '१. कालोसूचीमा राख्ने आधार र सुनुवाइको प्रक्रिया',
          'दफा ६३ अनुसार मिलोमतो, किर्ते कागजात/जमानत, सम्झौता गर्न नआउने वा ठेक्का अलपत्र पार्ने फर्मलाई सम्बन्धित निकायको सिफारिसमा PPMO ले स्पष्टीकरणको मौका (प्राकृतिक न्याय) दिई सकारण १ देखि ३ वर्षसम्म कालोसूचीमा राख्दछ ।',
        ],
        [
          '२. छद्म फर्म र संयुक्त उपक्रम (JV) बाट हुने प्रवेश रोक्ने उपाय',
          'PPMO को e-GP प्रणालीलाई कम्पनी रजिस्ट्रार (OCR) र नागरिकता/PAN सँग आबद्ध गरी कालोसूचीमा परेको सञ्चालक, मुख्य सेयरधनी वा तिनको नयाँ छद्म फर्म तथा JV साझेदारलाई समेत स्वचालित अयोग्य ठहर गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'पूर्ण प्रमाणसहितको सुनुवाइ र वास्तविक स्वामित्व (Beneficial Ownership) आबद्धताले कालोसूचीलाई प्रभावकारी बनाउँछ ।',
    },
    rubric: [
      ['Listed PPA Sec. 63 triggers, 1–3 yr ban duration, and Audi Alteram Partem hearings.', 'दफा ६३ का आधार, १–३ वर्ष अवधि र प्राकृतिक न्याय सुनुवाइ स्पष्ट गरिएको ।'],
      ['Proposed OCR/PAN/citizenship beneficial-ownership linkage to block proxy/JV evasion.', 'OCR/PAN मार्फत वास्तविक स्वामित्व र JV मार्फत हुने छली रोक्ने उपाय सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4039',
    subject: 'EPC & Turnkey Contracting',
    marks: 5,
    sourceTitle: 'Public Procurement Act 2063 (Sec. 8) & PPR Infrastructure Rules',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Design-Build / EPC Contracts: Shifting Design Risk Without Losing Employer Control',
      question:
        'Nepal increasingly uses Design-Build and Engineering-Procurement-Construction (EPC) contracts for tunnels, bridges, and industrial substations. Compare EPC against traditional Item-Rate (*BoQ*) contracts and identify key risks.',
      introduction:
        'Traditional Item-Rate tenders split designer from builder—allowing contractors to blame faulty government DPRs for every delay and variation.',
      sections: [
        [
          '1. EPC vs Traditional Item-Rate Contracting',
          'In Item-Rate BoQ contracts, the agency supplies detailed design and pays per measured unit—retaining design-error and quantity-overrun risks; in Design-Build/EPC, a single contractor designs, procures, and builds to fixed performance outputs for a lump-sum ceiling, consolidating single-point accountability.',
        ],
        [
          '2. Guardrails Required in Nepal’s EPC Context',
          'Never award EPC without exhaustive baseline geotechnical/hydrological data and crisp Employer’s Requirements (otherwise bidders price exorbitant contingencies or dispute site conditions), retain an independent Employer’s Representative to audit structural safety, and stage milestone payments strictly upon third-party commissioning tests.',
        ],
      ],
      conclusion:
        'EPC accelerates complex infrastructure only when Employer’s Requirements and independent design-review oversight are airtight.',
    },
    ne: {
      title: 'डिजाइन–बिल्ड र EPC ठेक्का प्रणाली: परम्परागत BoQ सँग तुलना र जोखिम व्यवस्थापन',
      question:
        'नेपालका सुरुङ, पुल र सबस्टेसनमा प्रयोग भइरहेको डिजाइन–बिल्ड/EPC ठेक्का र परम्परागत आइटम–दर (BoQ) ठेक्काबीच तुलना गर्दै EPC ठेक्कामा ध्यान दिनुपर्ने जोखिम लेख्नुहोस् ।',
      introduction:
        'परम्परागत ठेक्कामा डिजाइन र निर्माण अलग हुँदा ठेकेदारले सरकारी DPR मै दोष थुपारेर भेरिएसन दाबी गर्ने गर्दछ ।',
      sections: [
        [
          '१. EPC र परम्परागत BoQ ठेक्काबीचको भिन्नता',
          'BoQ ठेक्कामा निकायले विस्तृत डिजाइन दिई नापजाँचका आधारमा भुक्तानी गर्दछ (डिजाइन त्रुटिको जोखिम सरकारमा रहन्छ); EPC/डिजाइन–बिल्डमा एउटै ठेकेदारले एकमुष्ट रकममा नतिजा–मापदण्डअनुसार डिजाइन, खरिद र निर्माणको एकल उत्तरदायित्व बहन गर्दछ ।',
        ],
        [
          '२. नेपालमा EPC सफल पार्ने सुरक्षा सर्त',
          'पर्याप्त आधारभूत भूगर्भ/जलविज्ञान तथ्याङ्क र स्पष्ट नतिजा–सर्त (Employer’s Requirements) तयार गर्ने, गुणस्तर/संरचना जाँच्न स्वतन्त्र परामर्शदाता राख्ने र परीक्षण तथा कमिसनिङ नतिजाका आधारमा मात्र किस्ता भुक्तानी गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्पष्ट नतिजा–मापदण्ड र स्वतन्त्र डिजाइन परीक्षणले जटिल पूर्वाधारमा EPC ठेक्कालाई फलदायी बनाउँछ ।',
    },
    rubric: [
      ['Contrasted BoQ agency design risk vs EPC single-point lump-sum performance risk.', 'BoQ र EPC को डिजाइन जोखिम र भुक्तानी ढाँचा सही तुलना गरिएको ।'],
      ['Highlighted baseline geo-data, crisp Employer’s Requirements, and independent supervision.', 'आधारभूत भूगर्भ डेटा, स्पष्ट सर्त र स्वतन्त्र सुपरीवेक्षण आवश्यकता औँल्याइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4040',
    subject: 'Goods Acceptance & Lab Quality Assurance',
    marks: 5,
    sourceTitle: 'Public Procurement Rules 2064 (Rule 113–114)',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Inspecting Delivered Goods & Lab Verification Before *Dakhila* (Store Entry)',
      question:
        'Signing store receipts (*Jinsi Dakhila*) merely by counting boxes—without lab or technical specification testing—fuels substandard deliveries in IT, medical, and engineering supplies. Outline mandatory Goods Acceptance protocols.',
      introduction:
        'Procurement integrity collapses at the warehouse door if storekeepers sign receipts before engineers or labs verify what is inside.',
      sections: [
        [
          '1. Multi-Stage Goods Inspection Protocol',
          'Under PPR Rules 113–114, separate physical Storekeeping from Technical Inspection: form a technical Inspection Committee matching delivered serial numbers, batch dates, country-of-origin certificates, and spec sheets against tender samples—and mandate accredited third-party lab testing (e.g., DoFTQC, NPHL/DDA, or engineering material labs) before issuing final Acceptance & *Dakhila* vouchers.',
        ],
        [
          '2. Remedies for Substandard Deliveries',
          'Enforce Pre-Delivery Inspection (PDI) at factory/port for high-value machinery, bind payments strictly to verified lab clearance certificates, reject non-conforming lots at supplier expense, and record defects onto supplier performance ledgers.',
        ],
      ],
      conclusion:
        'Independent lab clearance prior to *Jinsi Dakhila* ensures taxpayers receive exact tendered quality rather than counterfeit substitutes.',
    },
    ne: {
      title: 'खरिद मालसामानको गुणस्तर परीक्षण, प्राविधिक निरीक्षण र जिन्सी दाखिला प्रबन्ध',
      question:
        'प्राविधिक तथा प्रयोगशाला परीक्षण नगरी बाकस गनेर मात्र जिन्सी दाखिला (Dakhila) गर्दा कमसल औषधि, IT उपकरण र सामग्री भित्रिने समस्या छ । मालसामान जाँचपासको अनिवार्य कार्यविधि लेख्नुहोस् ।',
      introduction:
        'बोलपत्र जतिसुकै प्रतिस्पर्धी भए पनि भण्डारण प्रवेशद्वारमा गुणस्तर जाँच फितलो भएमा कमसल वस्तुले राज्यकोष र सेवा दुवै डुबाउँछ ।',
      sections: [
        [
          '१. बहु–चरणीय मालसामान निरीक्षण कार्यविधि',
          'नियमावली ११३–११४ बमोजिम जिन्सी भण्डार र प्राविधिक निरीक्षण अलग गरी प्राविधिक समितिबाट स्पेसिफिकेसन, ब्याच/म्याद र सिरियल नम्बर मिलान गर्ने तथा औषधि, खाद्य र निर्माण सामग्रीमा मान्यताप्राप्त प्रयोगशाला (NPHL/DDA/गुणस्तर विभाग) को पास प्रतिवेदनपछि मात्र अन्तिम दाखिला गरिनुपर्दछ ।',
        ],
        [
          '२. कमसल आपूर्तिविरुद्धका कडा व्यवस्था',
          'ठूला मेसिनमा आपूर्तिपूर्व कारखाना निरीक्षण (PDI), प्रयोगशाला प्रतिवेदनबिना भुक्तानी रोक्का, गुणस्तरहीन माल आपूर्तिकर्ताकै खर्चमा फिर्ता र आपूर्तिकर्ता कार्यसम्पादन अभिलेखमा कैफियत दर्ता अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्रयोगशाला प्रमाणित दाखिला र आपूर्तिकर्ता अभिलेखनले नक्कली तथा कमसल आपूर्तिको जोखिम समाप्त पार्दछ ।',
    },
    rubric: [
      ['Separated storekeeper receipt from Technical Inspection Committee & accredited lab tests.', 'जिन्सी दाखिला र प्राविधिक/प्रयोगशाला परीक्षण अलग्याउने प्रक्रिया स्पष्ट गरिएको ।'],
      ['Included PDI, lab-gated payments, and rejection at vendor cost.', 'PDI, प्रयोगशालाबिना भुक्तानी रोक्का र कमसल माल फिर्ता नियम उल्लेख गरिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4041',
    subject: 'Joint Municipal Procurement',
    marks: 5,
    sourceTitle: 'Local Government Operation Act 2074 & Public Procurement Act 2063 (Sec. 68Ka)',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Pooling Local Procurement: Joint Municipal Purchasing for Medicines & School Inputs',
      question:
        'Small rural municipalities lack technical engineers and suffer monopoly pricing when buying essential medicines or IT equipment individually. How can Inter-Local Joint Procurement solve cost, quality, and capacity gaps?',
      introduction:
        'Fragmented micro-tendering across 753 local governments multiplies administrative cost while sacrificing bulk-purchasing leverage.',
      sections: [
        [
          '1. Joint Procurement Architecture Under LGOA & PPA',
          'Adjacent *Palikas* (or provincial coordination hubs) form Joint Procurement Committees under LGOA cooperation clauses to aggregate demand for WHO-GMP essential medicines, sanitation kits, or standard IT hardware—allowing larger competitive tenders, unified technical spec vetting, and shared batch quality-testing costs.',
        ],
        [
          '2. Governance & Delivery Rules',
          'Lock unified unit rates via one lead Palika or Provincial Medical Store framework while retaining decentralized delivery invoices and local store *Dakhila* accountability per municipality, preventing stock dumping and settling payments transparently through each Palika’s SuTRA ledger.',
        ],
      ],
      conclusion:
        'Pooled local procurement combines bulk price discounts and rigorous lab testing with local-level delivery accountability.',
    },
    ne: {
      title: 'अन्तर–स्थानीय तह संयुक्त खरिद प्रणाली: औषधि र उपकरण खरिदमा गुणस्तर र मितव्ययिता',
      question:
        'साना गाउँपालिकाहरूले एक्लाएक्लै औषधि वा IT सामग्री किन्दा प्राविधिक अभाव र महँगो मूल्यको समस्या भोगिरहेका छन् । संयुक्त खरिद (Joint Procurement) ले यो समस्या कसरी समाधान गर्दछ लेख्नुहोस् ।',
      introduction:
        '७५३ स्थानीय तहले एउटै मानकीकृत वस्तुमा छुट्टाछुट्टै साना बोलपत्र गर्दा प्रशासनिक खर्च बढ्दछ र मोलमोलाइ क्षमता घट्दछ ।',
      sections: [
        [
          '१. संयुक्त खरिदको कानुनी र व्यावसायिक ढाँचा',
          'स्थानीय सरकार सञ्चालन ऐन र खरिद कानुनको सहकार्य प्रावधानबमोजिम छिमेकी पालिका वा प्रदेश स्तरमा माग सङ्कलन गरी अत्यावश्यक औषधि, विद्यालय र IT सामग्रीको एकीकृत ठूला बोलपत्र गर्दा थोक मूल्य घट्दछ र प्राविधिक/प्रयोगशाला परीक्षण खर्च साझेदारी हुन्छ ।',
        ],
        [
          '२. वितरण र लेखाङ्कनको स्पष्ट व्यवस्था',
          'अगुवा पालिका वा प्रादेशिक आपूर्ति केन्द्रबाट दररेट तय गरी सम्बन्धित पालिकाकै भण्डारमा प्रत्यक्ष ढुवानी, स्थानीय जिन्सी दाखिला र SuTRA प्रणालीमार्फत पारदर्शी भुक्तानी गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'संयुक्त खरिदले साना स्थानीय तहमा प्राविधिक गुणस्तर र थोक मितव्ययिता दुवै भित्र्याउँछ ।',
    },
    rubric: [
      ['Explained demand aggregation among Palikas for economies of scale and lab-testing efficiency.', 'पालिकाबीच माग एकीकरणबाट थोक बचत र प्रयोगशाला परीक्षण सहज हुने तर्क दिइएको ।'],
      ['Addressed framework rate-locking paired with local Dakhila and SuTRA payment.', 'एकीकृत दररेटसँगै स्थानीय दाखिला र SuTRA भुक्तानी जवाफदेहिता समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4042',
    subject: 'VAT Administration & Compliance',
    marks: 10,
    sourceTitle: 'Value Added Tax Act 2052 & Inland Revenue Department Guidelines',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Risk-Based VAT Audit Selection, Input Tax Credit Verification & Reverse Charge Controls',
      question:
        'Random VAT audits waste inspector capacity while letting high-risk invoice mills thrive. Explain how IRD’s risk-based VAT audit selection operates—covering Input Tax Credit (ITC) cross-matching, Reverse Charge compliance, and refund verification.',
      introduction:
        'Value Added Tax relies on a self-enforcing invoice chain; when fake ITC claims or unremitted Reverse Charges go unchecked, the entire tax base erodes.',
      sections: [
        [
          '1. Automated Risk-Scoring & ITC Cross-Matching',
          'IRD’s Integrated Tax System (ITS) flags high-risk returns automatically using CBMS e-billing ratios, chronic nil/credit-carryforward profiles (output-to-input VAT <1), sudden turnover spikes, mismatched supplier-buyer Annex-13 sales/purchase ledgers, and missing customs-import ASYCUDA declarations.',
        ],
        [
          '2. Reverse Charge & VAT Refund Integrity',
          'Enforce Sec. 8(2)/8(3) Reverse Charge VAT when Nepalese firms import cross-border software, cloud, or consultancy services or construct commercial buildings over statutory caps via unregistered contractors; verify physical bank-trail payments and export customs exit certificates rigorously before releasing Sec. 24 zero-rated VAT refunds.',
        ],
      ],
      conclusion:
        'Automated Annex-13/ASYCUDA matching, strict Reverse Charge enforcement, and risk-weighted field audits safeguard VAT buoyancy.',
    },
    ne: {
      title: 'जोखिममा आधारित मू.अ.क. (VAT) कर परीक्षण, ITC मिलान र रिभर्स चार्ज नियन्त्रण',
      question:
        'हचुवाका भरमा गरिने कर परीक्षणभन्दा जोखिममा आधारित (Risk-based) VAT परीक्षण कसरी प्रभावकारी हुन्छ? इनपुट कर क्रेडिट (ITC) मिलान, रिभर्स चार्ज र कर फिर्ता प्रमाणीकरणसहित लेख्नुहोस् ।',
      introduction:
        'मूल्य अभिवृद्धि कर (VAT) को आधार बिल–बिजकको शृङ्खला हो; नक्कली खरिद बिल र रिभर्स चार्ज छली रोक्न तथ्याङ्क–केन्द्रित कर परीक्षण अनिवार्य छ ।',
      sections: [
        [
          '१. स्वचालित जोखिम छनोट र ITC मिलान प्रणाली',
          'आन्तरिक राजस्व विभागको प्रणालीले निरन्तर क्रेडिट सारिरहने (Output भन्दा Input बढी देखाउने), खरिद–बिक्री अनुसूची–१३ (Annex-13) बेमेल भएका, CBMS ई–बिलिङ र भन्सारको ASYCUDA आयात डेटा नमिलेका करदातालाई स्वचालित रूपमा कर परीक्षणका लागि छान्दछ ।',
        ],
        [
          '२. रिभर्स चार्ज र कर फिर्ता (Refund) मा कडाइ',
          'विदेशी परामर्श, सफ्टवेयर/डिजिटल सेवा आयात वा ठूला व्यावसायिक भवन निर्माणमा दफा ८(२)/(३) बमोजिम रिभर्स चार्ज VAT असुल गर्ने; तथा निकासी कर फिर्ता (दफा २४) दिनुअघि बैङ्किङ भुक्तानी प्रमाण र भन्सार निकासी प्रज्ञापनपत्र अनिवार्य भिडान गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'अनुसूची–१३ र भन्सार डेटाको स्वचालित भिडान तथा रिभर्स चार्ज कडाइले नक्कली VAT दाबी निरुत्साहित गर्दछ ।',
    },
    rubric: [
      ['Explained ITS risk triggers (chronic credit, Annex-13 mismatch, CBMS/ASYCUDA checks).', 'जोखिम सूचक (निरन्तर क्रेडिट, अनुसूची–१३ बेमेल, भन्सार मिलान) स्पष्ट लेखिएको ।'],
      ['Covered Sec. 8 Reverse Charge rules and export/banking verification for VAT refunds.', 'रिभर्स चार्ज प्रावधान र कर फिर्तापूर्व बैङ्क–भन्सार प्रमाणीकरण समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4043',
    subject: 'Income Tax & Withholding (TDS)',
    marks: 5,
    sourceTitle: 'Income Tax Act 2058 (Sec. 87–90)',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'E-TDS Compliance & Withholding Controls Under Income Tax Act Sec. 87–90',
      question:
        'Why are Tax Deduction at Source (TDS) and automated E-TDS filings critical to Nepal’s income-tax compliance? Explain public and private withholding duties under Sec. 87–90 and common administrative leakages.',
      introduction:
        'Withholding tax at payment point captures revenue before informal contractors, consultants, or landlords vanish at fiscal year-end.',
      sections: [
        [
          '1. Statutory Withholding Duties & E-TDS Workflow',
          'Under Income Tax Act Sec. 87–90, employers, government spending offices (via CGAS/TSA auto-withholding), and resident entities must deduct TDS on salaries, service fees (1.5% VAT-registered / 15% non-VAT), rents (10%), dividends (5% final), and contract payments >Rs 50,000, depositing funds and uploading PAN-verified E-TDS statements within 25 days of month-end.',
        ],
        [
          '2. Fixing Deducted-But-Unremitted & Unmatched TDS Leaks',
          'Prevent private employers from deducting employee TDS without depositing it by linking monthly E-TDS verification directly to expense deductibility; reconcile municipal house-rent tax overlaps cleanly; and reject unverified E-TDS entries missing payee PANs.',
        ],
      ],
      conclusion:
        'Real-time CGAS and PAN-matched E-TDS validation turns withholding into a tamper-proof income-tax backbone.',
    },
    ne: {
      title: 'आयकर ऐन दफा ८७–९० बमोजिम अग्रिम कर कट्टी (TDS) र E-TDS अनुपालना व्यवस्थापन',
      question:
        'आयकर प्रशासनमा स्रोतमा कर कट्टी (TDS) र E-TDS को महत्त्व स्पष्ट पार्दै दफा ८७–९० बमोजिम कर कट्टी गर्ने दायित्व र कट्टी गरिएर पनि राजस्वमा दाखिला नहुने चुहावट कसरी रोक्ने लेख्नुहोस् ।',
      introduction:
        'भुक्तानीकै बखत कर कट्टी गर्दा अनौपचारिक क्षेत्र र परामर्शदाताबाट वर्षान्तमा हुने कर छली समयमै रोकिन्छ ।',
      sections: [
        [
          '१. दफा ८७–९० को कर कट्टी दायित्व र E-TDS प्रक्रिया',
          'पारिश्रमिक, सेवा शुल्क (VAT दर्ता १.५% / गैर–VAT १५%), घरबहाल, लाभांश (५% अन्तिम) र रु. ५० हजारमाथिका ठेक्का भुक्तानीमा कर कट्टी गरी अर्को महिनाको २५ गतेभित्र बैङ्क दाखिला र करदाताको PAN खुल्ने E-TDS विवरण अनिवार्य प्रविष्ट गर्नुपर्दछ ।',
        ],
        [
          '२. दाखिला नहुने र PAN नमिल्ने चुहावट नियन्त्रण',
          'सरकारी निकायमा CGAS बाट स्वचालित कर कट्टी–दाखिला गर्ने, निजी संस्थाले कर कट्टी गरी दाखिला नगरे उक्त खर्च कट्टी अमान्य (Disallowed) गर्ने र प्रापकको PAN प्रमाणित नभई E-TDS स्वीकार नगर्ने प्रणाली लागु गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'CGAS स्वचालन र PAN–आधारित E-TDS प्रमाणीकरणले कर कट्टी दुरुपयोग र वर्षान्त मिलान विवाद समाप्त गर्दछ ।',
    },
    rubric: [
      ['Cited Sec. 87–90 withholding items/rates and 25-day monthly E-TDS filing deadline.', 'दफा ८७–९० का कर कट्टी दर, २५ गतेको म्याद र E-TDS प्रक्रिया उल्लेख गरिएको ।'],
      ['Suggested expense disallowance for unremitted TDS and CGAS/PAN verification.', 'दाखिला नगरे खर्च अमान्य हुने र PAN/CGAS प्रमाणीकरण उपाय सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4044',
    subject: 'Excise Administration',
    marks: 5,
    sourceTitle: 'Excise Duty Act 2058 & IRD Sticker Monitoring Rules',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Excise Sticker Security & Automated Flow-Meter Audits in Liquor & Tobacco Plants',
      question:
        'Under-reporting physical production volume is the classic excise evasion technique in distilleries, breweries, and tobacco factories. Explain how digital Excise Stickers, automated flow-meters, and input-output audits curb evasion.',
      introduction:
        'Excise duty targets high-revenue sin and luxury goods—making physical factory-floor controls indispensable alongside tax returns.',
      sections: [
        [
          '1. Multi-Layered Physical & Digital Excise Controls',
          'Combine tamper-evident hologram/QR Excise Stickers (tracked from import to bottle-cap via mobile verification apps), sealed CCTV monitoring, and digital distillery flow-meters linked directly to IRD servers under physical excise-officer supervision (*Antahshulka Daro-bandi*).',
        ],
        [
          '2. Input-Output Mass-Balance Audits',
          'Audit raw material inputs (molasses/ENA grain, electricity consumption, bottle caps, packaging cartons) against declared finished output; penalize unstickered or counterfeit-stickered stock via immediate seizure, license suspension, and 100%+ statutory fines.',
        ],
      ],
      conclusion:
        'QR-verified stickers, real-time flow-meters, and raw-material mass-balance audits close factory-gate excise leakage.',
    },
    ne: {
      title: 'अन्तःशुल्क स्टिकर सुरक्षा, फ्लो–मिटर र मदिरा–सुर्ती उद्योगमा उत्पादन लेखापरीक्षण',
      question:
        'मदिरा तथा सुर्तीजन्य उद्योगमा वास्तविक उत्पादन लुकाएर अन्तःशुल्क छल्ने जोखिम उच्च रहन्छ । डिजिटल स्टिकर, स्वचालित फ्लो–मिटर र कच्चापदार्थ–उत्पादन अनुपात लेखापरीक्षणले चुहावट कसरी रोक्दछ लेख्नुहोस् ।',
      introduction:
        'अन्तःशुल्क राजस्वको ठुलो हिस्सा मदिरा र सुर्तीमा निर्भर भएकाले कागजी विवरणसँगै कारखाना तहको भौतिक नियन्त्रण अपरिहार्य हुन्छ ।',
      sections: [
        [
          '१. बहु–स्तरीय डिजिटल तथा भौतिक अन्तःशुल्क नियन्त्रण',
          'QR र होलोग्रामयुक्त नक्कली बनाउन नसकिने अन्तःशुल्क स्टिकर (मोबाइल एपबाट उपभोक्ताले समेत जाँच्न मिल्ने), कारखानामा शिलबन्दी CCTV निगरानी र IRD सर्भरमा आबद्ध स्वचालित डिजिटल फ्लो–मिटरबाट उत्पादन ट्र्याकिङ गरिन्छ ।',
        ],
        [
          '२. कच्चापदार्थ र उत्पादन सन्तुलन (Input-Output) जाँच',
          'खरिद गरिएको मोलासेस/ENA स्पिरिट, विद्युत् खपत, बिर्को र कार्टुन सङ्ख्यासँग घोषित बोतल उत्पादन भिडान गर्ने तथा स्टिकरविहीन वा नक्कली स्टिकर भेटिए तत्काल जफत र इजाजत निलम्बन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'QR स्टिकर, डिजिटल फ्लो–मिटर र इनपुट–आउटपुट अडिटले कारखाना गेटबाट हुने अन्तःशुल्क छली नियन्त्रण गर्दछ ।',
    },
    rubric: [
      ['Combined QR/hologram Excise Stickers, CCTV, and server-linked flow-meters.', 'QR स्टिकर, CCTV र डिजिटल फ्लो–मिटर नियन्त्रण उल्लेख गरिएको ।'],
      ['Included raw-material/electricity input-output mass-balance forensic audits.', 'कच्चापदार्थ, विद्युत् र बिर्को–उत्पादन अनुपात परीक्षण विधि समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4045',
    subject: 'Customs Valuation & Classification',
    marks: 10,
    sourceTitle: 'Customs Act 2064 (Sec. 13) & WTO Customs Valuation Agreement',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Tackling Customs Under-Invoicing & HS Code Misclassification Under Sec. 13',
      question:
        'Under-invoicing imports and shifting goods into lower-tariff Harmonized System (HS) chapters cause severe customs leakage in Nepal. Explain the statutory WTO transaction-value hierarchy under Customs Act Sec. 13 and practical anti-misclassification tools.',
      introduction:
        'Border customs officers face intense pressure to release containers fast while catching deliberate invoice manipulation and tariff-hopping.',
      sections: [
        [
          '1. Six-Tier Statutory Valuation Hierarchy (Sec. 13)',
          'Under Customs Act Sec. 13 aligned with WTO Valuation rules, officers must test declared Transaction Value first (never jumping arbitrarily to reference prices without documented "reasonable doubt"), then proceed sequentially through: (2) Identical goods, (3) Similar goods, (4) Deductive value, (5) Computed value, and (6) Fall-back flexible methods—using ASYCUDA National Reference Value Databases legally as risk triggers rather than rigid fixed tariffs.',
        ],
        [
          '2. Stopping HS Code Misclassification & Balancing Trade Speed',
          'Deploy X-ray container scanners and risk-channeled Green/Yellow/Red selectivity lanes so low-risk compliant traders clear rapidly while high-risk consignments undergo lab/chemical testing for HS chapter accuracy; pair customs ASYCUDA data directly with NRB LC/TT foreign-exchange payments and Post-Clearance Audits (PCA) to uncover hidden *Hundi* under-invoicing.',
        ],
      ],
      conclusion:
        'Linking ASYCUDA valuation databases with NRB banking trails and Post-Clearance Audits defeats under-invoicing without clogging border trade.',
    },
    ne: {
      title: 'भन्सार न्यून–बीजकीकरण र HS कोड हेरफेर नियन्त्रण: दफा १३ को मूल्य निर्धारण शृङ्खला',
      question:
        'न्यून–बीजकीकरण (Under-invoicing) र कम भन्सार दरको HS कोडमा वस्तु घोषणा गर्दा ठुलो राजस्व चुहावट भइरहेको छ । भन्सार ऐन २०६४ को दफा १३ बमोजिमको मूल्य निर्धारण क्रम र नियन्त्रणका उपाय लेख्नुहोस् ।',
      introduction:
        'नाकामा छिटो व्यापार सहजीकरण (Trade Facilitation) र कडा राजस्व सुरक्षाबीच सन्तुलन राख्नु भन्सार प्रशासनको प्रमुख चुनौती हो ।',
      sections: [
        [
          '१. दफा १३ र WTO मूल्य निर्धारणको छ–चरणीय क्रम',
          'भन्सार अधिकृतले मनासिव शङ्काविना मनपरी सन्दर्भ मूल्य लगाउन पाउँदैनन्; क्रमशः (१) कारोबार मूल्य (Transaction Value), (२) उस्तै मालवस्तु (Identical), (३) मिल्दोजुल्दो मालवस्तु (Similar), (४) घटाउने विधि (Deductive), (५) गणना विधि (Computed) र (६) लचिलो विधि अपनाउनुपर्दछ ।',
        ],
        [
          '२. HS कोड दुरुपयोग रोक्ने र व्यापार सहज बनाउने उपाय',
          'ASYCUDA को हरियो/पहेँलो/रातो जोखिम च्यानल र एक्स–रे स्क्यानर प्रयोग गर्ने, रासायनिक/प्रयोगशाला परीक्षणबाट HS कोड यकिन गर्ने तथा राष्ट्र बैङ्कको LC/TT भुक्तानी डेटा र जाँचपासपछिको परीक्षण (Post-Clearance Audit) मार्फत हुन्डीमार्फत गरिने न्यून–बीजकीकरण समातिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'ASYCUDA–बैंकिङ डेटा भिडान र जाँचपासपछिको लेखापरीक्षणले नाकामा अवरोध नगरी भन्सार छली रोक्दछ ।',
    },
    rubric: [
      ['Listed all 6 WTO/Sec. 13 valuation steps accurately and role of reference price triggers.', 'दफा १३ का ६ मूल्य निर्धारण चरण र सन्दर्भ मूल्यको कानुनी सीमा सही लेखिएको ।'],
      ['Integrated ASYCUDA selectivity lanes, lab HS checks, NRB LC/TT matching, and PCA.', 'जोखिम च्यानल, प्रयोगशाला परीक्षण, बैङ्किङ भिडान र PCA उपाय समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4046',
    subject: 'Revenue Investigation & VCTS',
    marks: 5,
    sourceTitle: 'Revenue Leakage (Investigation and Control) Act 2052 & VCTS Rules',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Digital Supply-Chain Tracking: VCTS Enforcement & Balancing Inspection Friction',
      question:
        'How does the Vehicle and Consignment Tracking System (VCTS) operated by the Department of Revenue Investigation (DRI) curb highway smuggling and "bill-less" goods movement—and how can administrative harassment of compliant traders be minimized?',
      introduction:
        'Highway physical checkposts breed delays and bribery; digital pre-manifesting via VCTS replaces random roadblocks with targeted intelligence.',
      sections: [
        [
          '1. VCTS Architecture & Anti-Leakage Power',
          'Transporters must log consignment manifests, VAT invoices/customs declarations, origin-destination routes, and vehicle numbers onto DRI’s web portal before moving wholesale goods—letting mobile inspection teams spot off-route trucks, undeclared smuggled cargo, or "missing-trader" phantom deliveries instantaneously.',
        ],
        [
          '2. Reducing Friction for Compliant Businesses',
          'Integrate VCTS directly with CBMS e-billing and ASYCUDA to auto-populate manifests (ending duplicate typing), exempt micro-retail last-mile pickups below clear value thresholds, publish fixed penalty schedules for clerical typos vs actual contraband, and enforce digital body-cam/GPS logs during highway inspections.',
        ],
      ],
      conclusion:
        'Automated CBMS-to-VCTS sync plus proportional clerical-error rules catches highway smuggling without harassing honest logistics.',
    },
    ne: {
      title: 'राजस्व अनुसन्धान र VCTS प्रणाली: राजमार्ग तस्करी नियन्त्रण र व्यापार सहजीकरण',
      question:
        'राजस्व अनुसन्धान विभागले सञ्चालन गरेको भेहिकल एण्ड कन्साइनमेन्ट ट्र्याकिङ सिस्टम (VCTS) ले बिलबिनाका मालसामान ओसारपसार कसरी रोक्दछ? इमानदार व्यवसायीले भोग्ने झन्झट कम गर्ने उपायसमेत लेख्नुहोस् ।',
      introduction:
        'राजमार्गमा अनावश्यक भौतिक ढाट राख्दा ढिलाइ र भ्रष्टाचार बढ्दछ; VCTS ले सूचना–प्रविधिमा आधारित लक्षित अनुगमन सम्भव तुल्याउँछ ।',
      sections: [
        [
          '१. VCTS को कार्यप्रणाली र राजस्व सुरक्षा योगदान',
          'थोक मालसामान ढुवानी गर्नुअगावै बिल–बिजक वा भन्सार प्रज्ञापनपत्र, गन्तव्य र सवारी नम्बर DRI को अनलाइन पोर्टलमा प्रविष्ट गर्नुपर्ने हुनाले छड्के जाँचमा बिनाबिलका वा बाटो बदलिएका तस्करी मालसामान तत्काल पहिचान हुन्छन् ।',
        ],
        [
          '२. इमानदार व्यवसायीको झन्झट घटाउने सुधार',
          'VCTS लाई CBMS र ASYCUDA सँग जोडी स्वचालित डेटा तान्ने व्यवस्था गर्ने, खुद्रा अन्तिम ढुवानीलाई स्पष्ट न्यूनतम सीमा छुट दिने र टाइपिङ त्रुटि र वास्तविक तस्करीबीच फरक–फरक समानुपातिक जरिवाना प्रणाली लागु गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्वचालित प्रणाली एकीकरण र सन्तुलित दण्ड व्यवस्थाले राजमार्ग राजस्व सुरक्षालाई विवादरहित बनाउँछ ।',
    },
    rubric: [
      ['Explained pre-dispatch VCTS manifest tracking against off-route/unbilled cargo.', 'ढुवानीपूर्व प्रविष्टिबाट बिनाबिल र तस्करी माल नियन्त्रण गर्ने प्रक्रिया स्पष्ट गरिएको ।'],
      ['Proposed CBMS/ASYCUDA auto-sync and proportional error vs smuggling penalties.', 'CBMS/ASYCUDA आबद्धता र मानवीय टाइपिङ त्रुटिमा सन्तुलित व्यवहार सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4047',
    subject: 'Local Revenue Harmonization',
    marks: 5,
    sourceTitle: 'Inter-Governmental Fiscal Arrangement Act 2074 & LGOA 2074',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Local Business Tax, Double-Taxation Friction & Harmonizing Municipal Rate Schedules',
      question:
        'Unpredictable municipal Business Taxes, scrap/transit fees (*Kabadi/Nikasi Kar*), and overlapping rates across 753 *Palikas* have hurt Nepal’s internal single market. Explain statutory tax boundaries and practical harmonization tools.',
      introduction:
        'Fiscal federalism empowers local resource mobilization, not erection of unconstitutional internal customs barriers between neighboring municipalities.',
      sections: [
        [
          '1. Constitutional Single-Market Boundaries',
          'Constitution Art. 236 prohibits inter-provincial or inter-local transit taxes blocking free flow of goods; LGOA limits Local Business Tax (*Byabasaya Kar*) strictly to registered enterprise premises inside that *Palika* rather than passing delivery trucks.',
        ],
        [
          '2. Harmonization & Digital Billing Reforms',
          'Enforce Provincial Intergovernmental Council benchmark rate bands preventing predatory tax competition or arbitrary triple hikes, standardize business registration via integrated SuTRA-OCR-PAN portals, and publish enforceable annual Finance Act schedules across every municipal website.',
        ],
      ],
      conclusion:
        'Respecting Art. 236 internal free trade while aligning rates through provincial councils builds business-friendly local revenue.',
    },
    ne: {
      title: 'स्थानीय व्यवसाय कर, दोहोरो कर विवाद र ७५३ पालिकाबीच दररेट सामञ्जस्यता',
      question:
        'विभिन्न स्थानीय तहले लगाउने फरक–फरक व्यवसाय कर र निकासी शुल्कले आन्तरिक व्यापारमा अवरोध पुर्‍याएको गुनासो छ । संवैधानिक सीमा उल्लेख गर्दै स्थानीय कर प्रणालीमा सामञ्जस्यता ल्याउने उपाय लेख्नुहोस् ।',
      introduction:
        'वित्तीय संघीयताको अर्थ स्थानीय कर सङ्कलन क्षमता बढाउनु हो, एक पालिकाबाट अर्को पालिकामा मालसामान लैजाँदा भन्सार ढाट खडा गर्नु होइन ।',
      sections: [
        [
          '१. एकल आन्तरिक बजार र करको संवैधानिक सीमा',
          'संविधानको धारा २३६ ले वस्तु तथा सेवाको अन्तर–प्रदेश र अन्तर–स्थानीय तह ओसारपसारमा कुनै कर वा अवरोध लगाउन निषेध गरेको छ; स्थानीय व्यवसाय कर सम्बन्धित पालिकामा दर्ता भई सञ्चालित कारोबारमा मात्र लाग्दछ ।',
        ],
        [
          '२. दररेट सामञ्जस्यता र डिजिटल बिलिङ सुधार',
          'प्रदेश समन्वय परिषद्मार्फत करको न्यूनतम–अधिकतम सीमा मार्गदर्शन जारी गर्ने, व्यवसाय दर्ता र राजस्व प्रणालीलाई SuTRA–PAN सँग एकीकृत गर्ने र वार्षिक आर्थिक ऐनका दररेट पोर्टलमा पारदर्शी प्रकाशन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'धारा २३६ को पालना र प्रादेशिक समन्वयले लगानीमैत्री स्थानीय राजस्व प्रणाली निर्माण गर्दछ ।',
    },
    rubric: [
      ['Cited Art. 236 prohibition on internal trade barriers and LGOA premise-based tax scope.', 'धारा २३६ को आन्तरिक बजार संरक्षण र व्यवसाय करको स्थानीय क्षेत्राधिकार स्पष्ट गरिएको ।'],
      ['Proposed provincial rate-band guidelines and SuTRA-PAN digital harmonization.', 'प्रदेशस्तरीय कर सीमा मार्गदर्शन र SuTRA–PAN एकीकरण उपाय दिइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4048',
    subject: 'Land Revenue & Capital Gains',
    marks: 5,
    sourceTitle: 'Income Tax Act 2058 (Sec. 95Ka) & Land Revenue Act 2034',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Curbing Under-Valuation in Real Estate Registrations (*Malpot*) & Capital Gains Leakage',
      question:
        'Two-price deeds—declaring depressed government *Malpot* minimum land values officially while settling cash informally—cost Nepal billions in Registration Fees and Capital Gains Tax (CGT). Outline modern administrative countermeasures.',
      introduction:
        'When official Land Revenue *Thaili* valuations sit at one-third of market prices, registration fees, CGT, and anti-money-laundering controls all fail together.',
      sections: [
        [
          '1. Causes of Dual-Valuation Leakage',
          'Manual *Mulyankan Samiti* minimum-rate books trail urban real-estate booms; flat per-ropani/kattha rates ignore road-frontage commercial value; and cash settlements bypass banking oversight.',
        ],
        [
          '2. Scientific Valuation & Financial-Trail Controls',
          'Adopt GIS-based parcel zoning linked with bank mortgage appraisals, enforce compulsory bank-to-bank RTGS/cheque escrow trails above Rs 1 million inside *Malpot* Land Records Information Management Systems (LRIMS), and cross-match CGT buyer-seller PAN profiles automatically with IRD.',
        ],
      ],
      conclusion:
        'GIS market-indexed *Malpot* zoning plus mandatory digital escrow trails aligns real-estate taxes with true economic value.',
    },
    ne: {
      title: 'मालपोत रजिस्ट्रेसनमा कम मूल्याङ्कन र पुँजीगत लाभकर (CGT) चुहावट नियन्त्रण',
      question:
        'जग्गा किनबेचमा वास्तविक बजार मूल्यभन्दा न्यून सरकारी ‘थैली’ देखाई कागज बनाउने प्रवृत्तिले रजिस्ट्रेसन शुल्क र पुँजीगत लाभकर गुमिरहेको छ । मालपोत मूल्याङ्कन सुधारका उपाय लेख्नुहोस् ।',
      introduction:
        'दोहोरो मूल्यको थैली कायम रहँदा एकातिर राज्यको राजस्व घट्दछ भने अर्कोतिर घरजग्गामा कालोधन (Money Laundering) लुक्ने बाटो खुल्दछ ।',
      sections: [
        [
          '१. दोहोरो मूल्याङ्कन र चुहावटका कारण',
          'मालपोतको वार्षिक न्यूनतम मूल्याङ्कन पुस्तिका वास्तविक सहरी बजार मूल्यभन्दा निकै पछाडि रहनु, मुख्य सडक–व्यापारिक क्षेत्रको वैज्ञानिक वर्गीकरण नहुनु र नगद कारोबारको बैंकिङ ट्र्याकिङ कमजोर हुनु मुख्य कारण हुन् ।',
        ],
        [
          '२. वैज्ञानिक मूल्याङ्कन र डिजिटल भुक्तानी नियन्त्रण',
          'GIS नक्सामा आधारित बजार–उन्मुख मूल्याङ्कन जोन तयार पारी बैङ्क धितो मूल्याङ्कनसँग जोड्ने, रु. १० लाखमाथिको कारोबारमा LRIMS प्रणालीमार्फत अनिवार्य बैङ्किङ चेन/चेक प्रमाण राख्ने र क्रेता–विक्रेताको PAN स्वचालित IRD सँग मिलान गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'GIS आधारित वैज्ञानिक दर र अनिवार्य बैङ्किङ भुक्तानी प्रमाणले घरजग्गा कारोबार पारदर्शी र कर–अनुपालक बनाउँछ ।',
    },
    rubric: [
      ['Identified dual-price deeds, outdated Malpot books, and CGT/AML leakage.', 'दोहोरो थैली, पुरानो मूल्याङ्कन र पुँजीगत लाभकर/सम्पत्ति शुद्धीकरण चुहावट औँल्याइएको ।'],
      ['Proposed GIS zoning, bank-appraisal linkage, and LRIMS digital payment trails.', 'GIS जोनिङ, बैङ्क मूल्याङ्कन र LRIMS बैङ्किङ प्रमाण उपाय प्रस्तुत गरिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4049',
    subject: 'Municipal Non-Property Taxes',
    marks: 5,
    sourceTitle: 'Local Government Operation Act 2074 (Sec. 58–62)',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Modernizing Municipal Entertainment, Advertisement & Parking Fees Without Leaks',
      question:
        'Many Nepalese municipalities struggle to collect Entertainment, Hoarding-Board Advertisement, and Parking fees efficiently—often losing revenue to middlemen contractors (*Thekkedar*). Recommend transparent digital collection reforms.',
      introduction:
        'Manual paper-receipt tolling invites under-reporting by private collection contractors and friction with citizens on the street.',
      sections: [
        [
          '1. Revenue Potential & Current Leakages',
          'Cinema halls, concerts, commercial hoardings, digital LED screens, and urban smart-parking hubs represent fast-growing urban tax bases under LGOA—yet opaque flat-sum annual *Thekka* auctions routinely under-price true footfall and display volume.',
        ],
        [
          '2. Digital Metering & GIS Enforcement',
          'Link cinema POS/ticketing servers directly to municipal tax APIs; build a GIS-tagged Hoarding Board & LED registry charging per square foot via QR-coded display permits (removing untagged illegal boards); and deploy cashless app/QR parking meters depositing receipts directly into municipal bank accounts.',
        ],
      ],
      conclusion:
        'Replacing opaque middlemen *Thekkas* with POS integration, QR hoarding permits, and cashless parking doubles urban own-source revenue.',
    },
    ne: {
      title: 'स्थानीय मनोरञ्जन, विज्ञापन र पार्किङ कर संकलनको आधुनिकीकरण र चुहावट नियन्त्रण',
      question:
        'स्थानीय तहमा मनोरञ्जन, होर्डिङ बोर्ड विज्ञापन र पार्किङ शुल्क ठेक्का (Thekka) प्रणालीमा दिँदा ठुलो चुहावट हुने गरेको छ । डिजिटल प्रविधिबाट प्रत्यक्ष र पारदर्शी कर सङ्कलनका उपाय लेख्नुहोस् ।',
      introduction:
        'सडक र सिनेमाघरमा कागजी रसिद र ठेकेदारमाथि निर्भर प्रणाली राख्दा वास्तविक कारोबार लुकाइने र नागरिकसँग विवाद हुने गर्दछ ।',
      sections: [
        [
          '१. स्थानीय सहरी राजस्वका स्रोत र विद्यमान चुहावट',
          'सहरीकरणसँगै चलचित्र घर, कन्सर्ट, व्यावसायिक होर्डिङ बोर्ड/LED स्क्रिन र पार्किङ कर बलिया आन्तरिक स्रोत बने पनि अनुमानित न्यूनतम अङ्कमा लगाइने ठेक्का प्रणालीले वास्तविक आम्दानीको सानो अंश मात्र पालिकामा आउने गर्दछ ।',
        ],
        [
          '२. डिजिटल प्रविधिमा आधारित सङ्कलन सुधार',
          'सिनेमा टिकट POS प्रणालीलाई पालिकाको कर सर्भरमा प्रत्यक्ष जोड्ने, GIS नक्सामा आधारित वर्गफुट मापन गरी QR कोडसहितको विज्ञापन अनुमति (ट्याग नभएका बोर्ड हटाउने) र क्यासलेस एप/QR पार्किङ मिटरबाट सिधै पालिका खातामा रकम जम्मा हुने व्यवस्था गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'बिचौलिया ठेक्काको सट्टा डिजिटल र QR प्रणाली अपनाउँदा पालिकाको आन्तरिक आय र करदाता विश्वास दुवै बढ्दछ ।',
    },
    rubric: [
      ['Critiqued opaque manual receipting and undervalued contractor Thekka leases.', 'कागजी रसिद र सस्तो ठेक्का प्रणालीबाट हुने चुहावट पहिचान गरिएको ।'],
      ['Proposed cinema POS API sync, GIS/QR hoarding permits, and cashless smart parking.', 'सिनेमा POS, QR विज्ञापन अनुमति र डिजिटल पार्किङ शुल्क उपाय सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4050',
    subject: 'Tax Arrears Recovery',
    marks: 5,
    sourceTitle: 'Income Tax Act 2058 (Sec. 104–111) & VAT Act 2052 (Sec. 21)',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Recovering Unpaid Tax Arrears (*Bakyauta Asuli*): Statutory Steps & Appeal Escrows',
      question:
        'Billions of rupees in assessed VAT and Income Tax arrears sit frozen for years after assessment. Detail the statutory step-by-step recovery powers available to Tax Officers under Sec. 104–111 and address Revenue Tribunal delay bottlenecks.',
      introduction:
        'Paper tax assessments mean nothing if statutory enforcement stops at issuing polite reminder letters while defaulters strip assets.',
      sections: [
        [
          '1. Statutory Recovery Escalation Ladder',
          'Once tax becomes final (or undisputed), Tax Officers may sequentially enforce: (a) Statutory Charge/Lien over taxpayer assets (Sec. 104); (b) Seizure & Auction of movable/immovable property (Sec. 105); (c) Garnishment of third-party debtors/bank balances (*Teshro Paksha*, Sec. 108); (d) Passport travel-ban requests (Sec. 109); and (e) Personal liability of negligent corporate directors (Sec. 107).',
        ],
        [
          '2. Unclogging Appeal-Driven Stagnation',
          'Enforce statutory upfront appeal-deposit rules strictly (25%–50% cash/bank guarantee for Administrative Review and Revenue Tribunal filings), create automated bank-freeze APIs with NRB for undisputed arrears, and expand fast-track Revenue Tribunal benches.',
        ],
      ],
      conclusion:
        'Using bank garnishment, director accountability, and timely appeal adjudication converts frozen paper assessments into Treasury cash.',
    },
    ne: {
      title: 'बक्यौता कर असुली (दफा १०४–१११): कानुनी कारबाही र पुनरावेदन ढिलाइ समाधान',
      question:
        'कर निर्धारण भइसकेर पनि अर्बौँ रुपैयाँ बक्यौता वर्षौँसम्म असुल हुन नसक्नुका कारण के हुन्? आयकर ऐनको दफा १०४–१११ बमोजिम कर अधिकृतले प्रयोग गर्न सक्ने बक्यौता असुलीका कानुनी चरण लेख्नुहोस् ।',
      introduction:
        'कर निर्धारण आदेश कागजमै थन्किएर करदाताले सम्पत्ति अन्यत्र सार्ने अवस्था आएमा कर प्रशासनको विश्वसनीयता समाप्त हुन्छ ।',
      sections: [
        [
          '१. दफा १०४–१११ बमोजिम बक्यौता असुलीका कानुनी अस्त्र',
          'निर्विवाद वा अन्तिम भएको बक्यौतामा कर अधिकृतले क्रमशः (क) सम्पत्तिमा अग्राधिकार/रोक्का (दफा १०४), (ख) चल–अचल सम्पत्ति जफत र लिलाम बिक्री (दफा १०५), (ग) बैङ्क खाता वा तेस्रो पक्षबाट असुली (दफा १०८), (घ) विदेश यात्रा/राहदानी रोक्का (दफा १०९) र (ङ) सञ्चालकको व्यक्तिगत दायित्व (दफा १०७) लागु गर्न सक्दछन् ।',
        ],
        [
          '२. पुनरावेदन र असुली प्रक्रियाको गतिरोध हटाउने उपाय',
          'प्रशासनिक पुनरवलोकन र राजस्व न्यायाधिकरणमा धरौटी/बैङ्क जमानत नियम कडाइ गर्ने, निर्विवाद बक्यौतामा राष्ट्र बैङ्कसँगको डिजिटल संयन्त्रबाट खाता रोक्का गर्ने र न्यायाधिकरणमा मुद्दा फर्छ्यौट तीव्र पारिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'तेस्रो पक्ष/बैङ्क खाता रोक्का र समयबद्ध न्यायाधिकरण न्यायले कागजी करलाई वास्तविक राजस्वमा बदल्दछ ।',
    },
    rubric: [
      ['Listed Sec. 104–111 powers (lien, auction, bank/third-party garnishment, travel ban, director liability).', 'दफा १०४–१११ का सम्पत्ति रोक्का, लिलाम, बैङ्क असुली, यात्रा रोक्का र सञ्चालक दायित्व लेखिएको ।'],
      ['Addressed appeal escrow enforcement and Tribunal backlog clearance.', 'पुनरावेदन धरौटी कडाइ र न्यायाधिकरण शीघ्र सुनुवाइ सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4051',
    subject: 'Advance Tax & Treasury Cashflow',
    marks: 5,
    sourceTitle: 'Income Tax Act 2058 (Sec. 94–95 & Sec. 118)',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Advance Tax Installments (40% / 70% / 100%) & Estimating Under-Payment Interest',
      question:
        'Explain the statutory three-installment Advance Tax calendar (Poush, Chaitra, Ashadh) under Income Tax Act Sec. 94—showing how accurate business profit forecasting protects both Treasury cashflow and corporate penalty liability.',
      introduction:
        'Waiting until Kartik after fiscal year-end to collect corporate income tax starves Treasury liquidity during peak development quarters.',
      sections: [
        [
          '1. Statutory Installment Schedule & Rules',
          'Businesses pay estimated annual income tax in three cumulative installments: 40% by end of Poush, 70% by end of Chaitra, and 100% by end of Ashadh—filing Revised Estimates whenever seasonal turnover shifts materially so payments track true profitability.',
        ],
        [
          '2. Interest Penalty & Compliance Fairness',
          'If cumulative paid installments fall below 90% of final tax liability (after permissible adjustments), Sec. 118 imposes 15% p.a. compounding under-estimation interest. Digitally reminding taxpayers before Poush/Chaitra deadlines and allowing instant mid-year upward/downward revised estimates improves both Treasury predictability and taxpayer cash planning.',
        ],
      ],
      conclusion:
        'Enforcing the 40/70/100 Poush–Chaitra–Ashadh cycle with fair 90% tolerance keeps cash flowing evenly to the Treasury.',
    },
    ne: {
      title: 'अग्रिम आयकर किस्ता (४०/७०/१०० प्रतिशत) र अनुमानित विवरणको वित्तीय महत्त्व',
      question:
        'आयकर ऐन दफा ९४ र ११८ बमोजिम पुस, चैत र असार मसान्तमा बुझाउनुपर्ने अग्रिम कर किस्ता प्रणाली स्पष्ट पार्दै यो प्रणालीले सरकारी नगद प्रवाह र करदाता दुवैलाई कसरी सन्तुलन गर्दछ लेख्नुहोस् ।',
      introduction:
        'आर्थिक वर्ष सकिएर लेखापरीक्षणपछि मात्र कर लिने हो भने वर्षभरि सरकारी खर्चका लागि नगद अभाव भइरहन्छ ।',
      sections: [
        [
          '१. किस्ताबन्दी अग्रिम करको कानुनी पात्रो',
          'कारोबारी करदाताले अनुमानित वार्षिक करको पुस मसान्तभित्र ४०%, चैत मसान्तभित्र ७०% र असार मसान्तभित्र १००% किस्ता बुझाउनुपर्दछ; व्यापारको अवस्था बदलिएमा संशोधित कर अनुमान विवरण पेस गर्न सकिने सुविधा छ ।',
        ],
        [
          '२. ९०% सुरक्षा सीमा र दफा ११८ को ब्याज व्यवस्था',
          'भुक्तानी गरेको किस्ता अन्तिम कर दायित्वको ९०% भन्दा कम भएमा दफा ११८ अनुसार वार्षिक १५% ब्याज लाग्दछ; समयमै डिजिटल सचेतना र सरल संशोधित अनुमान सुविधाले राज्यको त्रैमासिक नगद प्रवाह र करदाताको दण्ड जोखिम दुवै व्यवस्थित गर्दछ ।',
        ],
      ],
      conclusion:
        'पुस–चैत–असारको नियमित किस्ता प्रणालीले सरकारी राजस्व र व्यावसायिक नगद व्यवस्थापनबीच सन्तुलन ल्याउँछ ।',
    },
    rubric: [
      ['Stated exact 40% Poush, 70% Chaitra, 100% Ashadh schedule and revised estimates.', 'पुस ४०%, चैत ७०%, असार १००% किस्ता र संशोधित अनुमान नियम सही लेखिएको ।'],
      ['Explained the 90% threshold and Sec. 118 under-estimation interest safeguard.', '९०% सीमा र दफा ११८ को १५% ब्याज प्रावधान स्पष्ट गरिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4052',
    subject: 'Bonded Warehouses & Duty Drawback',
    marks: 5,
    sourceTitle: 'Customs Act 2064 (Sec. 19–22) & Customs Rules 2064',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Policing Customs Bonded Warehouses & Duty Drawback Without Hurting Genuine Exporters',
      question:
        'Bonded Warehouses and Bank-Guarantee raw-material import schemes help Nepalese garment, carpet, and manufacturing exporters stay globally competitive—yet risk domestic diversion of duty-free inputs. Outline balanced operational controls.',
      introduction:
        'Taxing export inputs prices Nepalese factories out of foreign markets; lax warehouse tracking lets duty-free yarn or fabric leak into local markets.',
      sections: [
        [
          '1. Export Support Mechanisms & Abuse Vectors',
          'Under Customs Act rules, registered exporters import raw materials duty-free under Bank Guarantee or into licensed Bonded Warehouses conditioned on exporting finished goods within 11–12 months using certified input-output conversion norms (*Khapat Dar*); abuse occurs via fake export declarations or inflated wastage claims.',
        ],
        [
          '2. Risk-Targeted Verification Controls',
          'Digitize Bonded Warehouse stock ledgers inside ASYCUDA with live deduction per export shipping bill, set scientifically audited industry wastage norms, require verified NRB export-proceed repatriation (foreign currency receipts) before releasing Bank Guarantees, and conduct surprise physical inventory spot-checks.',
        ],
      ],
      conclusion:
        'Tying Bank-Guarantee release to foreign-currency repatriation plus scientific wastage norms supports honest exporters while sealing leaks.',
    },
    ne: {
      title: 'बण्डेड वेयरहाउस र ड्युटी ड्रब्याक: निकासी प्रवर्द्धन र आन्तरिक चुहावट नियन्त्रण',
      question:
        'भन्सार ऐनबमोजिम निकासी उद्योगलाई दिइने बण्डेड वेयरहाउस र बैङ्क जमानत कच्चापदार्थ आयात सुविधाको महत्त्व स्पष्ट पार्दै भन्सार छुटको कच्चापदार्थ स्वदेशी बजारमा चुहावट हुन नदिने उपाय लेख्नुहोस् ।',
      introduction:
        'निकासी वस्तुको कच्चापदार्थमै भन्सार लाग्दा नेपाली उद्योगको प्रतिस्पर्धात्मक क्षमता घट्दछ, तर फितलो अनुगमनले छुटको दुरुपयोग निम्त्याउँछ ।',
      sections: [
        [
          '१. निकासी सुविधा र दुरुपयोगको जोखिम क्षेत्र',
          'दर्तावाल निकासी उद्योगले तोकिएको खपत दर र ११–१२ महिनाको निकासी सर्तमा बैङ्क जमानत वा बण्डेड वेयरहाउसमार्फत भन्सार छुटमा कच्चापदार्थ आयात गर्न पाउँछन्; तर अस्वाभाविक जर्ती दाबी र कागजी निकासीबाट स्वदेशी बजारमा माल बेचिने जोखिम रहन्छ ।',
        ],
        [
          '२. सन्तुलित नियन्त्रण र निकासी प्रमाण भिडान',
          'बण्डेड वेयरहाउस मौज्दातलाई ASYCUDA सँग प्रत्यक्ष आबद्ध गर्ने, वैज्ञानिक उद्योग जर्ती दर तोक्ने, विदेशी मुद्रा आर्जन (बैङ्क प्रमाण) र सीमा पार निकासी यकिन नगरी बैङ्क जमानत फुकुवा नगर्ने र छड्के भौतिक निरीक्षण गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'विदेशी मुद्रा प्राप्ति प्रमाण र डिजिटल मौज्दात ट्र्याकिङले इमानदार निकासीकर्तालाई सघाउँदै राजस्व चुहावट रोक्दछ ।',
    },
    rubric: [
      ['Explained Bank Guarantee / Bonded Warehouse export conditions and 11–12 month cycle.', 'बैङ्क जमानत, बण्डेड वेयरहाउस र खपत–दर/निकासी म्याद सर्त स्पष्ट गरिएको ।'],
      ['Linked BG release to FX export proceeds, audited wastage norms, and ASYCUDA stock logs.', 'विदेशी मुद्रा प्रमाण, वैज्ञानिक जर्ती र ASYCUDA मौज्दात जाँच उपाय सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4053',
    subject: 'Cross-Border Tax & Transfer Pricing',
    marks: 5,
    sourceTitle: 'Income Tax Act 2058 (Sec. 33 & Double Taxation Treaties)',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Transfer Pricing & Base Erosion Checks Under Income Tax Act Sec. 33',
      question:
        'Multinational subsidiaries, telecom vendors, and FDI infrastructure contractors can shift profits out of Nepal via inflated management fees, royalties, or intra-group interest. Explain Nepal’s Arm’s-Length tools under Income Tax Act Sec. 33.',
      introduction:
        'Cross-border related-party pricing allows sophisticated profit shifting unless revenue officers verify Arm’s-Length commercial benchmarks.',
      sections: [
        [
          '1. Statutory Arm’s-Length Mandate (Sec. 33)',
          'Sec. 33 empowers IRD to re-characterize or adjust income, deductions, and royalties between Associate Enterprises (*Sambaddha Byakti*) to reflect prices unrelated parties would agree under comparable market conditions—supported by treaty Exchange-of-Information clauses.',
        ],
        [
          '2. Practical Capacity Reforms for IRD',
          'Mandate standardized Transfer Pricing documentation and Country-by-Country/related-party schedules above turnover thresholds, apply statutory thin-capitalization interest deduction caps (preventing artificial debt-loading), and build a specialized Large Taxpayers’ Office (LTO) transfer-pricing unit with global benchmark database access.',
        ],
      ],
      conclusion:
        'Equipped LTO specialists, thin-capitalization rules, and mandatory related-party disclosures protect Nepal’s corporate tax base without deterring genuine FDI.',
    },
    ne: {
      title: 'अन्तर्राष्ट्रिय कर, ट्रान्सफर प्राइसिङ र आधार क्षयीकरण नियन्त्रण (दफा ३३)',
      question:
        'बहुराष्ट्रिय कम्पनी तथा वैदेशिक लगानीका फर्मले व्यवस्थापन शुल्क, रोयल्टी वा महँगो ब्याजमार्फत नाफा विदेश सार्ने (Profit Shifting) जोखिम रहन्छ । आयकर ऐन दफा ३३ को ‘आर्म्स–लेन्थ’ सिद्धान्त र नियन्त्रणका उपाय लेख्नुहोस् ।',
      introduction:
        'सम्बद्ध विदेशी निकायबीचको बनावटी मूल्य निर्धारण नजाँचेमा नेपालमा कमाइएको नाफामा राज्यले पाउनुपर्ने आयकर गुम्दछ ।',
      sections: [
        [
          '१. दफा ३३ को कानुनी अधिकार र आर्म्स–लेन्थ सिद्धान्त',
          'दफा ३३ ले सम्बद्ध व्यक्ति (Associate Enterprises) बीच भएका कारोबारलाई स्वतन्त्र बजार मूल्य (Arm’s-Length Price) अनुसार समायोजन वा पुनःवर्गीकरण गर्ने अधिकार कर प्रशासनलाई दिएको छ, जसमा दोहोरो कर मुक्ति सम्झौताको सूचना आदानप्रदान धारासमेत सहयोगी हुन्छ ।',
        ],
        [
          '२. ठूला करदाता कार्यालय (LTO) क्षमता र संस्थागत सुधार',
          'निर्धारित सीमामाथिका फर्ममा ट्रान्सफर प्राइसिङ अभिलेख र सम्बद्ध कारोबार अनुसूची अनिवार्य गर्ने, अत्यधिक ऋण–पुँजी अनुपात (Thin Capitalization) मा ब्याज खर्च सीमा तोक्ने र LTO भित्र अन्तर्राष्ट्रिय तुलनात्मक डेटाबेससहितको विशेषज्ञ एकाइ खडा गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'विशेषज्ञ LTO एकाइ र सम्बद्ध कारोबार पारदर्शिताले वास्तविक लगानी नहडबडाई कर आधार जोगाउँछ ।',
    },
    rubric: [
      ['Defined Sec. 33 Arm’s-Length adjustment authority across Associate Enterprises.', 'दफा ३३ को सम्बद्ध व्यक्ति र आर्म्स–लेन्थ मूल्य समायोजन अधिकार स्पष्ट गरिएको ।'],
      ['Proposed TP documentation thresholds, thin-capitalization interest caps, and LTO unit.', 'TP अभिलेख, ब्याज खर्च सीमा र LTO विशेषज्ञ एकाइ स्थापना सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4054',
    subject: 'Digital Commerce & Courier Taxation',
    marks: 5,
    sourceTitle: 'Finance Act Digital Service Tax (DST) & Customs Act 2064',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Taxing Cross-Border E-Commerce, Digital Services (DST) & Express Courier Parcels',
      question:
        'Foreign tech platforms sell ads, streaming, and cloud subscriptions in Nepal without local physical offices, while cross-border courier/social-commerce parcels bypass traditional retail VAT. Outline practical tax and customs administration mechanisms.',
      introduction:
        'Tax rules written purely for brick-and-mortar shops cannot capture borderless app subscriptions or split air-courier shipments.',
      sections: [
        [
          '1. Enforcing Digital Service Tax (DST) & Non-Resident VAT',
          'Register major non-resident tech/streaming/ad platforms via simplified remote PAN portals to collect Nepal’s 2% DST and 13% VAT on B2C digital supplies above annual thresholds—backed by NRB foreign-exchange card settlement reporting (Dollar Card/international payment gateways) to reconcile declared platform revenues.',
        ],
        [
          '2. Controlling Courier Split-Shipping & Social Commerce',
          'Enforce automated ASYCUDA pre-arrival electronic manifests for express couriers at Tribhuvan Airport to spot "commercial batches disguised as personal gifts," require local e-commerce marketplaces to verify seller PAN/VAT registration, and mandate digital payment receipts.',
        ],
      ],
      conclusion:
        'Pairing remote platform VAT/DST portals with NRB FX settlement logs and electronic courier manifests brings digital commerce cleanly into the tax net.',
    },
    ne: {
      title: 'ई–कमर्स, डिजिटल सेवा कर (DST) र अन्तर्राष्ट्रिय कुरियर पार्सलको कर–भन्सार प्रशासन',
      question:
        'नेपालमा भौतिक कार्यालय नभएका विदेशी डिजिटल प्लेटफर्म र सामाजिक सञ्जाल/कुरियरमार्फत हुने सीमापार व्यापारलाई कर र भन्सारको दायरामा ल्याउन अपनाउनुपर्ने प्रशासनिक उपाय लेख्नुहोस् ।',
      introduction:
        'परम्परागत पसल र ट्रक भन्सारका नियमले मात्र सीमाविहीन डिजिटल सेवा र स–साना हवाइ कुरियर पार्सलको कर चुहावट रोक्न सक्दैनन् ।',
      sections: [
        [
          '१. डिजिटल सेवा कर (DST) र अनिवासी VAT अनुपालना',
          'विदेशी स्ट्रिमिङ, विज्ञापन र सफ्टवेयर प्लेटफर्मलाई सरल अनलाइन दर्तामार्फत २% डिजिटल सेवा कर र १३% VAT दायरामा ल्याई राष्ट्र बैङ्कको डलर कार्ड तथा अन्तर्राष्ट्रिय भुक्तानी गेटवे डेटासँग आम्दानी भिडान गरिनुपर्दछ ।',
        ],
        [
          '२. कुरियर पार्सल र सामाजिक सञ्जाल व्यापार नियमन',
          'विमानस्थल भन्सारमा एक्सप्रेस कुरियरको आगमनपूर्व विद्युतीय मेनिफेस्ट अनिवार्य गरी ‘व्यक्तिगत उपहार’ का नाममा आउने व्यावसायिक खेप रोक्ने तथा स्वदेशी ई–कमर्स प्लेटफर्ममा बिक्रेताको PAN/VAT दर्ता अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सरल रिमोट दर्ता, भुक्तानी गेटवे ट्र्याकिङ र डिजिटल कुरियर मेनिफेस्टले डिजिटल अर्थतन्त्रमा समन्यायिक कर प्रणाली स्थापित गर्दछ ।',
    },
    rubric: [
      ['Addressed 2% DST/non-resident VAT remote portals reconciled via NRB FX/Dollar Card data.', '२% DST/VAT अनलाइन दर्ता र राष्ट्र बैङ्क भुक्तानी डेटा भिडान उल्लेख गरिएको ।'],
      ['Included pre-arrival ASYCUDA courier manifests and e-commerce seller PAN verification.', 'आगमनपूर्व कुरियर मेनिफेस्ट र ई–कमर्स बिक्रेता PAN अनिवार्यता सुझाइएको ।'],
    ],
  }),
];
