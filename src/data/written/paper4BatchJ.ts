import { p4Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const FIN_PDF = '/materials/public-procurement-fiscal-act.pdf';
const GG_PDF = '/materials/good-governance-act-2064.pdf';
const CORR_PDF = '/materials/corruption-prevention-act-2059.pdf';
const LGOA_PDF = '/materials/local-government-operation-act-2074.pdf';
const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';

export const PAPER_4_BATCH_J_QUESTIONS: WrittenQuestion[] = [
  p4Q({
    id: 'PSC-WR-4256',
    subject: 'Public Procurement Operations',
    marks: 10,
    sourceTitle: 'Public Procurement Act 2063 & Rules 2064 — Competitive Bidding Integrity',
    sourcePath: FIN_PDF,
    en: {
      title: 'Single-Bid Justification, Re-Tendering Thresholds & Collusion Safeguards in Public Works',
      question:
        'A provincial infrastructure office repeatedly receives only a single responsive bid at 99.8% of the cost estimate across multiple road tenders. Evaluate the legal and operational protocol for handling single bids and breaking bidder cartels.',
      introduction:
        'Chronic single-bid awards indicate either tailored specifications or local cartel intimidation that defeats competitive price discovery under the Public Procurement Act 2063.',
      sections: [
        [
          '1. Diagnostic Red Flags in Single-Bid Tenders',
          '**Tailored Eligibility & Geographic Intimidation**: Overly narrow turnover windows, brand-specific machinery mandates, or physical threats at district offices deter outside contractors from participating.',
          '**Estimate Leakage**: Bids clustered within 0.2% of the engineer’s confidential estimate signal collusion or insider cost-estimate disclosure.',
        ],
        [
          '2. Operational Protocol Before Awarding a Single Bid',
          'Mandate **Independent Specification & BOQ Scrutiny** when only one bid arrives—verifying whether experience thresholds exceeded PPR 2064 norms before opening financial envelopes.',
          'Enforce **Mandatory Re-Tendering with Unbundled/Revised Lots** whenever cost benchmarks show cheaper neighboring district market rates.',
          'Institutionalize **100% e-GP Submission & Police-Protected Bid-Security Custody** while reporting repeated cartel withdrawal patterns to the Competition Promotion Board and CIAA.',
        ],
      ],
      conclusion:
        'Objective re-tendering triggers and specification audits restore genuine competition and protect public funds from silent cartel pricing.',
    },
    ne: {
      title: 'एकल बोलपत्र औचित्य, पुनः बोलपत्र मापदण्ड र निर्माण खरिदमा सिन्डिकेट नियन्त्रण',
      question:
        'एक प्रादेशिक पूर्वाधार कार्यालयका विभिन्न सडक ठेक्कामा लागत अनुमानको ९९.८ प्रतिशत नजिक एउटै मात्र प्रभावग्राही बोलपत्र पर्ने प्रवृत्ति देखिएको छ । एकल बोलपत्र व्यवस्थापन र बोलपत्र कार्टेल तोड्ने कानुनी तथा कार्यविधिगत उपाय प्रस्तुत गर्नुहोस् ।',
      introduction:
        'लगातार एउटै मात्र बोलपत्र पर्नु वा अनुमानित लागतको ठीक नजिक दर आउनु संकुचित योग्यता वा स्थानीय सिन्डिकेटको गम्भीर सूचक हो ।',
      sections: [
        [
          '१. एकल बोलपत्रका जोखिम सूचकहरू',
          '**नियोजित योग्यता र धम्की**: अस्वाभाविक कार्यअनुभव सर्त, निश्चित उपकरण वा स्थानीय गुन्डागर्दीका कारण बाहिरी प्रतिस्पर्धी बोलपत्रमा भाग लिन नसक्ने अवस्था सिर्जना हुन्छ ।',
          '**लागत अनुमान चुहावट**: गोप्य लागत अनुमानको ०.२ प्रतिशतभित्रै दर पर्नु आन्तरिक सूचना चुहावट वा मिलेमतोको स्पष्ट संकेत हो ।',
        ],
        [
          '२. स्वीकृतिअघिको जाँच र सुधार कार्यविधि',
          'एकल बोलपत्र परेमा आर्थिक प्रस्ताव खोल्नुअघि **स्वतन्त्र प्राविधिक समितिबाट स्पेसिफिकेसन र योग्यता मापदण्डको पुनरावलोकन** अनिवार्य गर्नुपर्छ ।',
          'छिमेकी जिल्लाको बजार दरभन्दा महँगो देखिए **प्याकेज विभाजन वा सर्त परिमार्जनसहित अनिवार्य पुनः बोलपत्र** आह्वान गर्नुपर्छ ।',
          '**पूर्ण विद्युतीय खरिद (e-GP)** कडाइका साथ लागू गरी एकै समूह बारम्बार पछि हट्ने प्रवृत्तिको विवरण अख्तियार र प्रतिस्पर्धा प्रवर्द्धन बोर्डमा पठाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'वस्तुगत पुनः बोलपत्र मापदण्ड र लागत अनुमान गोपनीयताले निर्माण खरिदमा स्वस्थ प्रतिस्पर्धा पुनस्र्थापित गर्छ ।',
    },
    rubric: [
      ['Diagnoses tailored eligibility and estimate leaks in chronic single-bid tenders', 'एकल बोलपत्र र लागत अनुमान चुहावटका जोखिम सूचक स्पष्ट पारेको'],
      ['Applies mandatory spec reviews, lot unbundling, and 100% e-GP cartel safeguards', 'स्पेसिफिकेसन पुनरावलोकन, प्याकेज विभाजन र e-GP सुरक्षा सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4257',
    subject: 'Public Procurement Operations',
    marks: 10,
    sourceTitle: 'Public Procurement Act 2063 — Two-Stage Bidding Method',
    sourcePath: FIN_PDF,
    en: {
      title: 'Two-Stage Bidding Design for Complex GovTech & Turnkey Engineering Contracts',
      question:
        'Ministries often fail when procuring integrated IT platforms or complex water-treatment plants using rigid single-stage lowest-price tenders. Explain how to structure Two-Stage Bidding under Section 28 of the PPA 2063.',
      introduction:
        'Complex technological solutions rarely fit a single static technical specification drafted internally before exploring vendor architectures.',
      sections: [
        [
          '1. Stage One: Unpriced Technical Architecture & Clarification',
          '**Functional Output Specifications**: Invite unpriced technical proposals describing system architecture, APIs, SLA uptime, and security compliance rather than locking into one proprietary stack.',
          '**Confidential Technical Dialogues**: Conduct recorded technical clarification meetings with each bidder to align minimum interoperability standards without exposing proprietary trade secrets.',
        ],
        [
          '2. Stage Two: Standardized Final Specification & Priced Bids',
          'Issue a **Harmonized Addendum of Mandatory Technical Standards** refined from Stage One learnings to all qualified Stage-One bidders.',
          'Invite **Sealed Priced Financial Proposals** solely against the unified specification so apples-to-apples financial competition yields sustainable systems without post-award variation claims.',
        ],
      ],
      conclusion:
        'Structured two-stage bidding prevents obsolete GovTech lock-in and balances technical maturity with fair price competition.',
    },
    ne: {
      title: 'जटिल गोभटेक तथा टर्नकी इन्जिनियरिङ ठेक्काका लागि दुई-चरणीय बोलपत्र (Two-Stage Bidding) ढाँचा',
      question:
        'एकीकृत सूचना प्रविधि प्रणाली वा जटिल खानेपानी प्रशोधन प्लान्ट खरिद गर्दा एकै चरणीय न्यूनतम मूल्य बोलपत्र असफल हुने गरेको छ । सार्वजनिक खरिद ऐन २०६३ को दफा २८ बमोजिम दुई-चरणीय बोलपत्र कसरी सञ्चालन गर्ने व्याख्या गर्नुहोस् ।',
      introduction:
        'उच्च प्रविधियुक्त प्रणालीको ठ्याक्कै प्राविधिक विवरण कार्यालयले पहिले नै तय गर्न कठिन हुने हुँदा दुई-चरणीय विधि वैज्ञानिक विकल्प हो ।',
      sections: [
        [
          '१. पहिलो चरण: मूल्यरहित प्राविधिक प्रस्ताव र संवाद',
          '**कार्यगत नतिजा (Functional Specs)**: निश्चित ब्रान्ड नतोकी प्रणालीको क्षमता, अन्तरआबद्धता (API), सुरक्षा र सेवास्तर सूचकमा आधारित मूल्यरहित प्राविधिक प्रस्ताव माग्नुपर्छ ।',
          '**अभिलेखित प्राविधिक स्पष्टीकरण**: प्रत्येक बोलपत्रदातासँग अभिलेख राखी प्राविधिक संवाद गरेर न्यूनतम साझा मापदण्ड तय गर्नुपर्छ ।',
        ],
        [
          '२. दोस्रो चरण: एकीकृत स्पेसिफिकेसन र आर्थिक प्रतिस्पर्धा',
          'पहिलो चरणको सिकाइ समेटेर **परिमार्जित साझा प्राविधिक मापदण्ड** जारी गरी योग्य सबै सहभागीलाई सूचित गर्नुपर्छ ।',
          'एउटै स्तरको प्राविधिक आधारमा **शिलबन्दी आर्थिक प्रस्ताव** माग्दा स्वच्छ मूल्य प्रतिस्पर्धा भई ठेक्कापछिको भेरिएसन विवाद घट्छ ।',
        ],
      ],
      conclusion:
        'दुई-चरणीय बोलपत्रले जटिल प्रविधि खरिदमा भेन्डर लकिङ हटाई दिगो तथा मितव्ययी समाधान सुनिश्चित गर्छ ।',
    },
    rubric: [
      ['Explains Stage One unpriced functional specs and confidential technical dialogue', 'पहिलो चरणको मूल्यरहित प्रस्ताव र प्राविधिक संवाद विधि देखाएको'],
      ['Details Stage Two harmonized addenda and competitive sealed financial evaluation', 'दोस्रो चरणको साझा मापदण्ड र प्रतिस्पर्धात्मक आर्थिक मूल्याङ्कन खुलाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4258',
    subject: 'Public Procurement Operations',
    marks: 5,
    sourceTitle: 'Public Procurement Rules — Life-Cycle Cost Evaluation',
    sourcePath: FIN_PDF,
    en: {
      title: 'Life-Cycle Costing (LCC) Evaluation Over Lowest-Price Vehicle & Pump Procurement',
      question:
        'Cheap municipal garbage compactors and deep-borehole pumps with low purchase prices consume excessive fuel, electricity, and spare parts within two years. Outline an actionable Life-Cycle Costing (LCC) evaluation formula for procurement committees.',
      introduction:
        'Acquisition price often represents under 30% of an asset’s true 7-year fiscal burden when energy inefficiency and downtime are counted.',
      sections: [
        [
          '1. Standardizing Total Cost of Ownership (TCO) Formula',
          '**Quantified Evaluation Formula**: Score bids using *Evaluated Price = Capital Cost + Present Value of 5-Year Fuel/kWh Consumption + Guaranteed Spare-Parts Kit Cost – Residual Salvage Value*.',
          '**Verifiable Benchmark Inputs**: Anchor fuel efficiency or motor kW/hour claims strictly to third-party ISO test certificates submitted inside technical envelopes.',
        ],
        [
          '2. Binding Efficiency Guarantees & Retention Linkages',
          'Tie **Performance Security Release** to field fuel/power consumption trials during the first 6 months of operation.',
          'Impose **Liquidated Efficiency Damages** deducted from retention money if actual energy draw exceeds guaranteed spec sheets by over 5%.',
        ],
      ],
      conclusion:
        'Monetizing operating energy and maintenance inside bid evaluation rewards durable assets and saves millions in recurrent municipal outlays.',
    },
    ne: {
      title: 'न्यूनतम खरिद मूल्यको सट्टा जीवनचक्र लागत (Life-Cycle Costing) मूल्याङ्कन विधि',
      question:
        'सस्तो मूल्यमा किनिएका नगरपालिकाका फोहोर गाडी र डिप-बोरिङ पम्पले दुई वर्षमै अत्यधिक इन्धन, बिजुली र मर्मत खर्च बढाउने गरेका छन् । खरिद मूल्याङ्कन समितिका लागि जीवनचक्र लागत मूल्याङ्कन सूत्र तयार पार्नुहोस् ।',
      introduction:
        'उपकरणको सुरुवाती मूल्यभन्दा सञ्चालन इन्धन, विद्युत् र जगेडा पार्टपुर्जाको दीर्घकालीन लागत वास्तविक वित्तीय भार हो ।',
      sections: [
        [
          '१. कुल स्वामित्व लागत (TCO) मूल्याङ्कन सूत्र',
          '**मापनयोग्य सूत्र**: मूल्याङ्कन मूल्य = *खरिद मूल्य + ५ वर्षको इन्धन/विद्युत् खपतको वर्तमान मूल्य + अनिवार्य स्पेयर पार्ट्स लागत – अवशिष्ट मूल्य* कायम गर्नुपर्छ ।',
          '**प्रमाणित परीक्षण आधार**: इन्धन वा विद्युत् दक्षताको दाबी तेस्रो पक्षको प्रमाणित आईएसओ परीक्षण प्रतिवेदनमा मात्र आधारित हुनुपर्छ ।',
        ],
        [
          '२. कार्यसम्पादन जमानतसँग दक्षता आबद्धता',
          'सञ्चालनको पहिलो ६ महिनामा वास्तविक इन्धन वा विद्युत् खपत परीक्षण गरी **कार्यसम्पादन जमानत फुकुवा** सँग जोड्नुपर्छ ।',
          'कबुल गरेको दक्षताभन्दा ५ प्रतिशत बढी ऊर्जा खपत भए धरौटीबाट क्षतिपूर्ति कट्टा गर्ने सर्त ठेक्कामा राख्नुपर्छ ।',
        ],
      ],
      conclusion:
        'जीवनचक्र लागत मूल्याङ्कनले सस्तो तर खर्चालु उपकरण छनोट रोकी दीर्घकालीन चालु खर्च उल्लेख्य घटाउँछ ।',
    },
    rubric: [
      ['Formulates Life-Cycle Costing formula combining capital, 5-year energy, and parts', 'पुँजीगत, ५-वर्षे ऊर्जा र स्पेयर लागत जोड्ने टीसीओ सूत्र प्रस्तुत गरेको'],
      ['Links ISO fuel/kWh test verification to performance security retention', 'आईएसओ ऊर्जा परीक्षणलाई कार्यसम्पादन जमानत फुकुवासँग जोडेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4259',
    subject: 'Infrastructure Contract Management',
    marks: 10,
    sourceTitle: 'PPMO Standard Bidding Documents — Road Asset Maintenance',
    sourcePath: FIN_PDF,
    en: {
      title: 'Output- and Performance-Based Road Contracts (OPRC) for Highway Asset Preservation',
      question:
        'Traditional item-rate road repair contracts reward contractors for patching potholes repeatedly rather than keeping highways continuously motorable. Design an Output- and Performance-Based Road Contract (OPRC) governance framework.',
      introduction:
        'Paying by cubic-meter of gravel encourages shoddy patches and annual monsoon washouts, whereas performance contracts pay strictly for road serviceability.',
      sections: [
        [
          '1. Shifting Payment Triggers from Inputs to Service Levels',
          '**Monthly Lump-Sum Service Fees**: Pay fixed monthly annuities only when objective KPIs—International Roughness Index (IRI), zero potholes over 10 cm, clear side-drains, and intact crash barriers—pass inspection.',
          '**Multi-Year Risk Transfer (5–7 Years)**: Bundle initial rehabilitation with multi-year routine and periodic maintenance so the contractor internalizes pavement durability.',
        ],
        [
          '2. Inspection, Deductions & Emergency Response SLAs',
          'Mandate **Monthly Joint Random-Point Audits** using geo-tagged dashcam/IRI profilers audited by independent supervision consultants.',
          'Apply **Automatic Progressive Fee Deductions** for unresolved defects past strict SLAs (e.g., 24 hours for landslide clearance, 72 hours for pothole sealing).',
        ],
      ],
      conclusion:
        'OPRC governance shifts contractor incentives from volume billing to uninterrupted highway reliability and longer pavement lifespans.',
    },
    ne: {
      title: 'राजमार्ग संरक्षणका लागि नतिजा तथा कार्यसम्पादनमा आधारित सडक ठेक्का (OPRC) ढाँचा',
      question:
        'परम्परागत आइटम-दर ठेक्काले सडक दिगो राख्नुभन्दा पटक-पटक खाल्डा पुर्ने परिमाणमा मात्र भुक्तानी दिने विकृति बढाएको छ । कार्यसम्पादनमा आधारित सडक ठेक्का (OPRC) को शासन ढाँचा तयार पार्नुहोस् ।',
      introduction:
        'ग्राभेल वा अलकत्राको परिमाण गनेर भुक्तानी गर्दा ठेकेदारले गुणस्तरभन्दा कमसल मर्मत दोहोऱ्याउन चाहन्छन्; ओपीआरसीले सडकको चालु अवस्थालाई भुक्तानीको आधार बनाउँछ ।',
      sections: [
        [
          '१. परिमाणबाट सेवास्तर (Service Level) तर्फ भुक्तानी रूपान्तरण',
          '**मासिक एकमुष्ट सेवा शुल्क**: सडकको समतलपन (IRI), नाली सफाइ, खाल्डारहित अवस्था र सुरक्षा बार मापदण्ड पूरा भएको आधारमा मात्र मासिक भुक्तानी दिनुपर्छ ।',
          '**बहुवर्षीय (५–७ वर्ष) उत्तरदायित्व**: सुरुवाती स्तरोन्नति र नियमित मर्मत एउटै ठेक्कामा समेट्दा निर्माण व्यवसायी आफैँले दिगो प्रविधि प्रयोग गर्छन् ।',
        ],
        [
          '२. अनुगमन, कटौती र आकस्मिक सेवास्तर सूचक',
          'स्वतन्त्र परामर्शदाता र जियो-ट्याग गरिएको ड्यासक्याम प्रविधिबाट **मासिक आकस्मिक गुणस्तर परीक्षण** गर्नुपर्छ ।',
          'पहिरो पन्छाउन २४ घण्टा र खाल्डो टाल्न ७२ घण्टाको सीमा नाघेमा **स्वचालित शुल्क कटौती (Deduction)** लागू गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'कार्यसम्पादनमा आधारित ठेक्काले सडक मर्मत खर्चको चुहावट रोकी बाह्रै महिना सुरक्षित यातायात सुनिश्चित गर्छ ।',
    },
    rubric: [
      ['Contrasts input item-rate patching with service-level annuity OPRC contracts', 'आइटम-दर मर्मत र सेवास्तर-आधारित ओपीआरसी अनुबन्धको भिन्नता देखाएको'],
      ['Specifies IRI profiler inspections and strict emergency clearance fee deductions', 'आईआरआई परीक्षण र आपत्कालीन अवरोध हटाउने शुल्क कटौती तोकेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4260',
    subject: 'Public Procurement Operations',
    marks: 5,
    sourceTitle: 'Public Procurement Rules 2064 — Joint Venture Eligibility',
    sourcePath: FIN_PDF,
    en: {
      title: 'Joint-Venture (JV) Lead-Partner Liability & Genuine Technical Capacity Verification',
      question:
        'Small unqualified firms frequently borrow the credentials of large dormant construction companies through nominal Joint Ventures (JVs) solely to pass qualification, then execute works poorly alone. How should procuring entities enforce genuine JV accountability?',
      introduction:
        'Paper-only "credential-renting" JVs bypass qualification gates and leave technical oversight absent on actual project sites.',
      sections: [
        [
          '1. Strict JV Share & Key-Personnel Presence Rules',
          '**Minimum Equity & Work Share**: Require the lead partner providing qualifying experience to hold at least 40%–51% equity and execute core technical packages rather than collecting a flat 2% commission.',
          '**Lead-Partner Signatory & Site Engineer Deployment**: Mandate that the lead partner’s certified engineers sign IPC measurements and stay biometrically logged on site.',
        ],
        [
          '2. Joint-and-Several Financial Liability Enforcement',
          'Register **Single Escrow JV Bank Accounts** preventing the minor partner from diverting mobilization advances without the lead partner’s co-signature.',
          'Trigger **Joint Blacklisting Referrals** against both partners equally upon abandonment, deterring large firms from lending licenses to risky operators.',
        ],
      ],
      conclusion:
        'Enforcing minimum lead-partner site presence and shared blacklisting liability ends nominal credential-renting JVs.',
    },
    ne: {
      title: 'संयुक्त उपक्रम (JV) मा मुख्य साझेदारको दायित्व र वास्तविक प्राविधिक क्षमता प्रमाणीकरण',
      question:
        'क्षमता नभएका फर्महरूले नाममात्रको संयुक्त उपक्रम (JV) मार्फत ठूला कम्पनीको अनुभव प्रमाणपत्र भाडामा लिएर ठेक्का हात पार्ने र कमसल काम गर्ने प्रवृत्ति छ । वास्तविक जेभी जवाफदेहिता कसरी कडाइ गर्ने ?',
      introduction:
        'कागजी अनुभव किनबेच गर्ने जेभी व्यवस्थाले खरिद योग्यताको मूल मर्म नै निष्प्रभावी बनाइदिन्छ ।',
      sections: [
        [
          '१. न्यूनतम हिस्सेदारी र कार्यस्थल उपस्थिति मापदण्ड',
          '**मुख्य साझेदारको न्यूनतम दायित्व**: योग्यता पुर्‍याउने मुख्य साझेदारको कम्तीमा ४० देखि ५१ प्रतिशत वित्तीय हिस्सेदारी र मुख्य प्राविधिक कार्य जिम्मेवारी अनिवार्य गर्नुपर्छ ।',
          '**हस्ताक्षर र बायोमेट्रिक उपस्थिति**: रनिङ बिल नापजाँचमा मुख्य साझेदारकै प्रमाणित इन्जिनियरको हस्ताक्षर र कार्यस्थल हाजिरी अनिवार्य हुनुपर्छ ।',
        ],
        [
          '२. संयुक्त तथा व्यक्तिगत दायित्व कार्यान्वयन',
          'पेश्की दुरुपयोग रोक्न मुख्य साझेदारको संयुक्त दस्तखत चल्ने **एकीकृत जेभी बैंक खाता** मात्र मान्य गर्नुपर्छ ।',
          'काम अलपत्र परे **सबै साझेदारलाई समान रूपमा कालोसूची (Blacklisting)** मा सिफारिस गर्ने नीतिले कागजी प्रमाणपत्र भाडा प्रथा रोक्छ ।',
        ],
      ],
      conclusion:
        'संयुक्त खाता र समान कालोसूची जोखिमले नाममात्रको जेभी संस्कृति अन्त्य गरी गुणस्तरीय निर्माण सुनिश्चित गर्छ ।',
    },
    rubric: [
      ['Enforces 40%–51% equity share and site presence for qualifying JV lead partner', 'मुख्य साझेदारको न्यूनतम हिस्सेदारी र कार्यस्थल उपस्थिति अनिवार्य गरेको'],
      ['Protects mobilization advances via joint escrow accounts and shared blacklisting', 'संयुक्त बैंक खाता र समान कालोसूची दायित्व स्पष्ट पारेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4261',
    subject: 'Public Procurement & FinTech Controls',
    marks: 5,
    sourceTitle: 'Public Procurement Rules & NRB Banking Directive — Bank Guarantees',
    sourcePath: FIN_PDF,
    en: {
      title: 'Automated Bank-Guarantee Authenticity Verification via NRB & Commercial Bank APIs',
      question:
        'Counterfeit scanned bid securities and advance-payment bank guarantees (BGs) have occasionally slipped past busy procurement desks, leaving agencies empty-handed upon contractor default. Design a tamper-proof BG verification workflow.',
      introduction:
        'Manual phone calls or physical letter verification delays tender awards and remains vulnerable to forged branch stamps.',
      sections: [
        [
          '1. Real-Time API Integration with Issuing Banks',
          '**Mandatory e-BG Issuance**: Integrate PPMO’s e-GP portal directly with Nepal Rastra Bank’s banking switch and commercial bank APIs so guarantees enter the portal digitally from bank servers.',
          '**Instant Hash & QR Verification**: Generate unique cryptographic reference IDs verifying amount, beneficiary office, validity date, and unconditional encashment clauses before bid opening.',
        ],
        [
          '2. Renewal Tracking & Encashment Safeguards',
          'Configure **Automated 30-Day Expiry Alerts** inside CGAS/e-GP so accounts officers demand extensions or invoke encashment before guarantees lapse.',
          'Enforce **Immediate Administrative Blacklisting** and forgery FIRs under Banking Offence laws against any bidder submitting unverified or altered guarantees.',
        ],
      ],
      conclusion:
        'Direct bank-to-e-GP API verification eradicates forged guarantees and safeguards mobilization advances from expiry gaps.',
    },
    ne: {
      title: 'राष्ट्र बैंक र वाणिज्य बैंक एपीआई (API) मार्फत स्वचालित बैंक जमानत प्रमाणीकरण प्रणाली',
      question:
        'नक्कली बोलपत्र जमानत र पेश्की जमानत (BG) का स्क्यान प्रति पेश गरी ठेक्का हात पार्ने र पछि ठेकेदार भाग्दा कार्यालय रित्तै हात पर्ने जोखिम देखिएको छ । सुरक्षित बैंक जमानत प्रमाणीकरण कार्यविधि बनाउनुहोस् ।',
      introduction:
        'म्यानुअल पत्र वा फोनबाट बैंक जमानत रुजु गर्दा समय खर्च हुने र नक्कली छापको जोखिम रहने हुँदा डिजिटल एकीकरण अपरिहार्य छ ।',
      sections: [
        [
          '१. बैंक प्रणालीसँग प्रत्यक्ष डिजिटल आबद्धता',
          '**ई-बैंक ग्यारेन्टी (e-BG)**: खरिद अनुगमन कार्यालयको e-GP पोर्टललाई राष्ट्र बैंक र वाणिज्य बैंकको प्रणालीसँग जोडी जमानत पत्र सीधै बैंकको सर्भरबाट अपलोड हुने व्यवस्था गर्नुपर्छ ।',
          '**तत्काल क्यूआर र ह्यास प्रमाणीकरण**: बोलपत्र खोल्नुअगावै रकम, अवधि र बिनासर्त भुक्तानी हुने व्यहोरा प्रणालीबाटै स्वतः रुजु हुनुपर्छ ।',
        ],
        [
          '२. म्याद अनुगमन र कानुनी कारबाही',
          'CGAS र e-GP मा म्याद सकिनु **३० दिनअगावै स्वचालित चेतावनी (Alert)** पठाई म्याद थप वा जफतको प्रक्रिया समयमै थाल्नुपर्छ ।',
          'नक्कली जमानत पेश गर्ने फर्मलाई तत्काल कालोसूची र बैंकिङ कसुर ऐनअनुसार फौजदारी अभियोजनमा पठाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'प्रत्यक्ष बैंक–पोर्टल प्रमाणीकरणले नक्कली जमानतको जोखिम शून्यमा झार्दै सरकारी पेश्कीको पूर्ण सुरक्षा गर्छ ।',
    },
    rubric: [
      ['Designs direct NRB/commercial-bank API handshake and QR check on e-GP', 'बैंक एपीआई आबद्धता र क्यूआर प्रमाणीकरण कार्यविधि बनाएको'],
      ['Includes 30-day automated expiry alerts and banking-offence prosecution', '३०-दिने म्याद चेतावनी र बैंकिङ कसुर कारबाही समेटेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4262',
    subject: 'Public Health & Quality Procurement',
    marks: 5,
    sourceTitle: 'Public Procurement Act & Drug Standards — Quality Assurance',
    sourcePath: FIN_PDF,
    en: {
      title: 'Pre-Shipment Inspection & ISO-Accredited Lab Testing for Public Health Consumables',
      question:
        'Substandard surgical gloves, diagnostic reagents, and municipal chlorine powder often pass visual store inspections (*Dakhila*) only to fail in hospitals. Establish a two-gate quality testing SOP for public consumables.',
      introduction:
        'Visual box counting cannot detect chemical potency failure, making independent laboratory certification mandatory before inventory acceptance.',
      sections: [
        [
          '1. Gate One: Pre-Shipment Batch Certification',
          '**Manufacturer CoA & Random Seal**: Require batch-wise Certificates of Analysis (CoA) from ISO-17025 accredited laboratories before large imports clear customs or leave vendor warehouses.',
          '**Shelf-Life Minimum Rule**: Reject any health or agricultural consumable delivered with under 75% remaining labeled shelf life.',
        ],
        [
          '2. Gate Two: Blind Post-Delivery Sampling Before Payment',
          'Draw **Coded Random Samples** jointly by storekeeper and technical specialist upon arrival and dispatch blindly to the National Medicines Laboratory or Department of Food Technology & Quality Control.',
          'Hold **100% Final Invoice Settlement** until passing lab reports attach digitally inside PAMS—imposing free batch replacement plus penalty on failed consignments.',
        ],
      ],
      conclusion:
        'Mandatory blind laboratory clearance prior to PAMS entry prevents toxic or ineffective supplies from reaching citizens.',
    },
    ne: {
      title: 'सार्वजनिक स्वास्थ्य सामग्री खरिदमा ढुवानीपूर्व जाँच र प्रमाणित प्रयोगशाला परीक्षण कार्यविधि',
      question:
        'कमसल सर्जिकल पन्जा, ल्याब रिएजेन्ट र क्लोरिन पाउडर भण्डारको आँखाले हेर्ने दाखिला प्रक्रिया पार गरी अस्पतालमा पुगेर काम नलाग्ने समस्या छ । यस्ता सामग्रीको दोहोरो गुणस्तर परीक्षण कार्यविधि बनाउनुहोस् ।',
      introduction:
        'बट्टा गनेर गरिने भौतिक दाखिलाले रसायनिक क्षमता वा शुद्धता मापन गर्न नसक्ने भएकाले प्रयोगशाला प्रमाणीकरण अनिवार्य हुन्छ ।',
      sections: [
        [
          '१. पहिलो द्वार: ढुवानीपूर्व ब्याच प्रमाणीकरण',
          '**आईएसओ-१७०२५ प्रयोगशाला प्रमाणपत्र**: सामग्री उठान गर्नुअघि नै ब्याचअनुसारको विश्लेषण प्रमाणपत्र (CoA) र उत्पादकको गुणस्तर कागजात अनिवार्य गर्नुपर्छ ।',
          '**न्यूनतम म्याद मापदण्ड**: कूल उपयोग अवधिको कम्तीमा ७५ प्रतिशत म्याद बाँकी नरहेका औषधि वा रसायन स्टोरमा बुझ्नु हुँदैन ।',
        ],
        [
          '२. दोस्रो द्वार: दाखिलामा गोप्य नमुना परीक्षणपछि मात्र भुक्तानी',
          'सामग्री झर्नासाथ प्राविधिक र भण्डारपालको रोहवरमा **कोड गरिएको गोप्य नमुना (Blind Sample)** राष्ट्रिय औषधि वा खाद्य प्रयोगशालामा पठाउनुपर्छ ।',
          'प्रयोगशालाबाट पास प्रतिवेदन PAMS मा संलग्न नभएसम्म भुक्तानी रोकी फेल भएमा आपूर्तिकर्ताकै खर्चमा ब्याच फिर्ता तथा जरिवाना असुल्नुपर्छ ।',
        ],
      ],
      conclusion:
        'गोप्य प्रयोगशाला परीक्षणलाई भुक्तानीसँग आबद्ध गर्दा गुणस्तरहीन र म्याद नजिकिएका सामग्रीको प्रवेश रोकिन्छ ।',
    },
    rubric: [
      ['Enforces ISO-17025 pre-shipment CoAs and 75% minimum remaining shelf life', 'आइएसओ प्रमाणपत्र र ७५% बाँकी म्याद सर्त स्पष्ट पारेको'],
      ['Ties PAMS acceptance and payment to blind post-delivery lab verification', 'गोप्य नमुना प्रयोगशाला परीक्षणपासपछि मात्र PAMS भुक्तानी जोडेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4263',
    subject: 'Public Procurement & Audit Controls',
    marks: 5,
    sourceTitle: 'Public Procurement Act Sec. 66 & Rules — Emergency Direct Works',
    sourcePath: CORR_PDF,
    en: {
      title: 'Auditing Direct-Negotiation Emergency Works (*Karya-desh*) Against Scope Splitting',
      question:
        'Local bodies frequently invoke minor "urgent repairs" or split continuous retaining walls into multiple Rs. 4.9 lakh direct *Karya-desh* work orders to dodge competitive bidding. How do internal auditors and monitoring officers detect and stop this practice?',
      introduction:
        'Artificial threshold splitting violates Section 8(2) of the PPA 2063 and turns emergency flexibility into routine patronage.',
      sections: [
        [
          '1. Forensic Splitting & Geo-Spatial Detection',
          '**Chainage & Same-Vendor Clustering**: Cross-check GIS coordinates, ward numbers, and proprietor PANs in SuTRA to flag adjacent works issued within 90 days summing above competitive limits.',
          '**Emergency Verification Test**: Audit whether direct orders under Section 66 truly stemmed from sudden unforeseen disasters rather than predictable routine wear.',
        ],
        [
          '2. Accountability & Preventive Controls',
          'Lock **Annual Consolidated Procurement Plans (APP)** inside SuTRA so unplanned non-disaster works cannot generate direct-purchase vouchers without Executive Committee ratification.',
          'Hold the **Authorizing Officer Personally Liable** as recoverable *Beruju* for price premiums incurred through illegal package splitting.',
        ],
      ],
      conclusion:
        'GIS chainage audits and SuTRA APP locks close the threshold-splitting loophole while preserving genuine disaster agility.',
    },
    ne: {
      title: 'प्याकेज टुक्र्याएर दिइने प्रत्यक्ष कार्यादेश (सोझै खरिद) को लेखापरीक्षण र नियन्त्रण',
      question:
        'प्रतिस्पर्धा छल्न स्थानीय तहहरूले एउटै पर्खाल वा मर्मत कार्यलाई रु. ४.९ लाखमुनिका अनेकौँ ‘जरुरी कार्यादेश’ मा टुक्र्याउने प्रवृत्ति छ । आन्तरिक लेखापरीक्षक र अनुगमनकर्ताले यो विकृति कसरी पत्ता लगाई रोक्न सक्छन् ?',
      introduction:
        'खरिद सीमा छल्न काम टुक्र्याउनु सार्वजनिक खरिद ऐनको दफा ८(२) विपरीत तथा भ्रष्टाचार प्रवर्द्धन गर्ने प्रमुख छिद्र हो ।',
      sections: [
        [
          '१. टुक्र्याइएको काम पहिचान गर्ने प्रविधि',
          '**स्थान र फर्म क्लस्टरिङ**: सूत्र (SuTRA) मा जियो-कोर्डिनेट, एउटै वडाको सडक खण्ड र एउटै प्यान नम्बर भएका फर्मलाई ९० दिनभित्र दिइएका कामहरू एकमुष्ट जाँच्नुपर्छ ।',
          '**आकस्मिकताको परीक्षण**: दफा ६६ वा सोझै खरिदको कारण साँच्चिकै अप्रत्याशित विपद् हो कि नियमित मर्मतलाई आकस्मिक देखाइएको हो भनी प्रमाणित गर्नुपर्छ ।',
        ],
        [
          '२. निरोधात्मक र दण्डात्मक उपाय',
          'वार्षिक खरिद योजना (APP) बाहिरका नियमित काममा प्रणालीबाटै **सोझै कार्यादेश भौचर लक** गर्नुपर्छ ।',
          'प्रतिस्पर्धा छली टुक्र्याएर महँगोमा काम गराउँदा भएको अतिरिक्त व्ययभार **आदेश दिने अधिकारीको नाममा असुलउपर बेरुजु** कायम गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'वार्षिक खरिद योजनाको प्रणालीगत बन्देज र स्थान-आधारित लेखापरीक्षणले टुक्र्याएर खरिद गर्ने विकृति अन्त्य गर्छ ।',
    },
    rubric: [
      ['Identifies GIS chainage clustering and Section 66 genuine emergency tests', 'स्थान क्लस्टरिङ र दफा ६६ को वास्तविक आकस्मिकता जाँच देखाएको'],
      ['Enforces SuTRA APP locks and personal Beruju liability for package splitting', 'वार्षिक खरिद योजना लक र टुक्र्याउने अधिकारीमाथि बेरुजु दायित्व तोकेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4264',
    subject: 'Local Revenue & Natural Resource Management',
    marks: 10,
    sourceTitle: 'Local Government Operation Act 2074 & Riverbed Extraction Guidelines',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Scientific Valuation of Municipal Sand, Gravel & Riverbed Aggregate Reserve Prices',
      question:
        'Municipalities routinely undervalue river-bed sand and boulder auction reserve prices based on guesswork, causing multi-crore revenue loss and illegal over-excavation. Establish a scientific reserve-price valuation and volume-control system.',
      introduction:
        'Riverbed aggregates constitute a prime local own-source revenue stream whose mismanagement simultaneously triggers revenue leakage and flood erosion.',
      sections: [
        [
          '1. Hydrological Survey & Market-Indexed Reserve Pricing',
          '**IEE-Backed Volumetric Mapping**: Determine extractable cubic-meter quotas strictly through annual post-monsoon cross-sectional bathymetric surveys aligned with Approved Initial Environmental Examinations (IEE).',
          '**Dynamic Market-Rate Indexing**: Set minimum auction rates by taking prevailing regional crusher gate prices minus standardized excavation, screening, and haulage costs—preventing artificially low baseline bids.',
        ],
        [
          '2. Extraction Volume Controls Against Over-Mining',
          'Install **Mandatory Digital Weighbridges & CCTV Gates** synced to municipal servers at every river exit ramp, issuing QR-coded transit slips tied to total remaining auction quota.',
          'Suspend extraction automatically via **Real-Time Quota Counters** once cumulative tonnage hits 100% of the awarded IEE volume.',
        ],
      ],
      conclusion:
        'Scientific hydrological volume mapping paired with digital weighbridge exit counters protects river ecology while maximizing municipal royalties.',
    },
    ne: {
      title: 'स्थानीय तहको नदीजन्य पदार्थ (ढुङ्गा, गिट्टी, बालुवा) को वैज्ञानिक न्यूनतम दर निर्धारण र उत्खनन नियन्त्रण',
      question:
        'स्थानीय तहहरूले हचुवाको भरमा नदीजन्य पदार्थ ठेक्काको न्यूनतम अंक निर्धारण गर्दा करोडौँ राजस्व गुम्ने र मापदण्डविपरीत दोहन हुने गरेको छ । वैज्ञानिक मूल्याङ्कन र परिमाण नियन्त्रण प्रणाली तयार पार्नुहोस् ।',
      introduction:
        'नदीजन्य पदार्थ स्थानीय आन्तरिक आयको मुख्य स्रोत भए पनि अव्यवस्थित ठेक्काले राजस्व चुहावट र बाढी–कटानको दोहोरो जोखिम निम्त्याउँछ ।',
      sections: [
        [
          '१. जलविज्ञान सर्वेक्षण र बजार-आधारित न्यूनतम दर',
          '**प्रारम्भिक वातावरणीय परीक्षण (IEE) र नापजाँच**: मनसुनपछिको नदी सतहको क्रस-सेक्सन सर्वेक्षण गरी निकाल्न मिल्ने वास्तविक घनमिटर परिमाण मात्र ठेक्कामा राख्नुपर्छ ।',
          '**बजार मूल्य सूचकाङ्क**: क्षेत्रीय क्रसर तथा निर्माण बजारको प्रचलित दरबाट उत्खनन र ढुवानी खर्च घटाएर वैज्ञानिक न्यूनतम बोलपत्र अंक तोक्नुपर्छ ।',
        ],
        [
          '२. अधिक उत्खनन रोक्ने डिजिटल नियन्त्रण',
          'प्रत्येक घाटको निकास बिन्दुमा नगरपालिका सर्भरसँग जोडिएको **डिजिटल धर्मकाँटा र सीसीटीभी** राखी क्यूआर-कोडयुक्त चलानी मात्र जारी गर्नुपर्छ ।',
          'ठेक्का पाएको कूल परिमाण १०० प्रतिशत पुग्नासाथ प्रणालीबाटै **चलानी स्वचालित रूपमा बन्द** हुने व्यवस्था गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'वैज्ञानिक परिमाण निर्धारण र डिजिटल धर्मकाँटा नियन्त्रणले वातावरणीय सन्तुलनसँगै स्थानीय राजस्वमा उल्लेखनीय वृद्धि गर्छ ।',
    },
    rubric: [
      ['Bases reserve prices on post-monsoon hydrological surveys and approved IEE quotas', 'जलविज्ञान सर्वेक्षण र IEE कोटामा न्यूनतम दर निर्धारण आधारित गरेको'],
      ['Deploys networked weighbridges and automated QR slip counters to halt over-mining', 'डिजिटल धर्मकाँटा र स्वचालित कोटा काउन्टरबाट अधिक दोहन रोकेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4265',
    subject: 'Excise & Indirect Tax Administration',
    marks: 5,
    sourceTitle: 'Excise Duty Act 2058 & IRD Digital Monitoring Guidelines',
    sourcePath: FIN_PDF,
    en: {
      title: 'Digital Flow-Meter & Excise Surveillance in Sugar, Molasses & Ethanol Distilleries',
      question:
        'High excise-duty evasion risks persist in distilleries and breweries through unrecorded molasses conversion and counterfeit excise stickers. Design a real-time digital excise control mechanism for Inland Revenue officers.',
      introduction:
        'Excise on alcohol and tobacco accounts for a critical pillar of domestic revenue where physical-presence monitoring alone often falters.',
      sections: [
        [
          '1. Automated Input-Output Telemetry',
          '**Tamper-Sealed Mass Flow Meters**: Mandate continuous digital flow meters on distillation columns and bottling lines streaming real-time volumetric readings directly to IRD headquarters.',
          '**Molasses & Grain Mass-Balance Audits**: Cross-verify customs/sugar-mill molasses dispatches via VCTS against declared alcohol recovery ratios (liters per ton).',
        ],
        [
          '2. Track-and-Trace Tax Stamps & Officer Rotation',
          'Enforce **Cryptographic QR Excise Stickers** verifiable via citizen mobile apps and wholesale distributor barcode scans.',
          'Rotate on-site **Excise Inspectors Quarterly** alongside surprise forensic stocktakes checking spirit tank dip-readings against automated flow logs.',
        ],
      ],
      conclusion:
        'Mass-flow telemetry matched with VCTS raw-material input balances eliminates clandestine bottling and fake sticker circulation.',
    },
    ne: {
      title: 'चिनी, मोलासेस र मदिरा उद्योगमा डिजिटल फ्लो-मिटर तथा अन्तःशुल्क निगरानी प्रणाली',
      question:
        'मदिरा तथा डिस्टिलरी उद्योगमा कच्चा पदार्थ मोलासेसको अभिलेख लुकाउने र नक्कली अन्तःशुल्क स्टिकर प्रयोग गर्ने जोखिम उच्च छ । आन्तरिक राजस्व अधिकृतका लागि डिजिटल अन्तःशुल्क नियन्त्रण संयन्त्र बनाउनुहोस् ।',
      introduction:
        'उच्च अन्तःशुल्क दर भएका उद्योगमा भौतिक निरीक्षकको उपस्थितिले मात्र चुहावट नरोकिने हुँदा प्रविधिमा आधारित टेलिमेट्री निगरानी आवश्यक छ ।',
      sections: [
        [
          '१. स्वचालित उत्पादन तथा कच्चा पदार्थ सन्तुलन',
          '**सिलबन्दी डिजिटल फ्लो-मिटर**: डिस्टिलेसन र बोटलिङ लाइनमा सिल गरिएको डिजिटल फ्लो-मिटर जडान गरी प्रत्यक्ष डाटा आन्तरिक राजस्व विभागमा पठाउनुपर्छ ।',
          '**कच्चा पदार्थ अनुपात जाँच**: भन्सार वा चिनी मिलबाट भित्रिएको मोलासेस र अन्नको VCTS विवरणसँग उत्पादित स्पिरिटको वैज्ञानिक अनुपात भिडाउनुपर्छ ।',
        ],
        [
          '२. ट्र्याक-एन्ड-ट्रेस स्टिकर र आकस्मिक जाँच',
          'उपभोक्ताले मोबाइल एपबाटै स्क्यान गरी रुजु गर्न सक्ने **क्रिप्टोग्राफिक क्यूआर अन्तःशुल्क स्टिकर** अनिवार्य गर्नुपर्छ ।',
          'कारखानामा खटिने अन्तःशुल्क निरीक्षकको **त्रैमासिक चक्रीय सरुवा** र ट्याङ्की स्टकको आकस्मिक मिलान गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'डिजिटल फ्लो-मिटर र कच्चा पदार्थ मिलान प्रणालीले लुकीछिपी गरिने उत्पादन र नक्कली स्टिकरको राजस्व चुहावट रोक्छ ।',
    },
    rubric: [
      ['Combines real-time mass-flow telemetry with VCTS molasses mass-balance audits', 'डिजिटल फ्लो-मिटर र मोलासेस VCTS कच्चा पदार्थ मिलान देखाएको'],
      ['Adds cryptographic QR excise stamps and quarterly inspector rotations', 'क्यूआर स्टिकर र त्रैमासिक निरीक्षक चक्रीय सरुवा सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4266',
    subject: 'Direct Tax Administration',
    marks: 5,
    sourceTitle: 'Income Tax Act 2058 — Foreign Remittance Service Tax',
    sourcePath: FIN_PDF,
    en: {
      title: 'Taxing Digital Freelancers, Content Creators & Remote Foreign-Income Earners Cleanly',
      question:
        'Nepal levies a final withholding tax (currently 5% under Sec. 95A) on individuals earning convertible foreign exchange from software freelancing, consulting, and digital content creation, yet compliance suffers from confusion and fear of audits. Design a frictionless compliance workflow.',
      introduction:
        'Complex corporate-style filing requirements push young remote earners toward informal channels, whereas simple automated bank withholding brings formal compliance.',
      sections: [
        [
          '1. Seamless Bank-Level Withholding & Zero-Paper Certificates',
          '**Automated Purpose-Code Withholding**: Configure commercial banks receiving SWIFT/wire remittances under IT/consultancy/creator purpose codes to deduct the statutory final tax automatically upon PAN linkage.',
          '**Instant Electronic Tax Credits**: Push real-time TDS vouchers straight to the freelancer’s Taxpayer Portal so no annual return is needed when no other domestic income exists.',
        ],
        [
          '2. Clear Distinction Between Export Services & Personal Remittances',
          'Publish **Plain-Language Bilingual FAQs** clearly exempting genuine family worker remittances under Sec. 11/personal transfers while guiding creators on legitimate deductible equipment expenses if opting for normal business assessment.',
          'Provide **Zero-Penalty Voluntary PAN Onboarding Camps** with IT hubs to formalize the youth digital economy constructively.',
        ],
      ],
      conclusion:
        'Automated bank withholding linked to personal PANs delivers effortless tax certainty for Nepal’s growing digital export workforce.',
    },
    ne: {
      title: 'डिजिटल फ्रिल्यान्सर, कन्टेन्ट क्रिएटर र विदेशी मुद्रा आम्दानीकर्ताका लागि सहज कर प्रणाली',
      question:
        'नेपालमा बसेर सफ्टवेयर फ्रिल्यान्सिङ, परामर्श वा डिजिटल सामग्रीबाट विदेशी मुद्रा आर्जन गर्ने व्यक्तिमाथि कानुनी कर (दफा ९५क) भए पनि प्रक्रियागत अन्योलले अनुपालन कमजोर छ । सरल कर संकलन कार्यविधि तयार पार्नुहोस् ।',
      introduction:
        'जटिल कर विवरणको झन्झटले डिजिटल निर्यातकर्तालाई अनौपचारिक बाटोतिर धकेल्ने भएकाले बैंक तहबाटै सरल र स्वचालित कर कट्टी प्रभावकारी हुन्छ ।',
      sections: [
        [
          '१. बैंक तहबाटै स्वचालित कर कट्टी र प्रमाणपत्र',
          '**उद्देश्य कोड (Purpose Code) आधारित कट्टी**: वाणिज्य बैंकहरूमा आईटी वा परामर्श शीर्षकमा आउने विदेशी मुद्रा व्यक्तिगत प्यान (PAN) सँग जोडी भुक्तानीकै बखत स्वतः अन्तिम कर कट्टी हुने व्यवस्था गर्नुपर्छ ।',
          '**तत्काल ई-टिडिएस अभिलेख**: कट्टी भएको कर सीधै करदाता पोर्टलमा प्रविष्ट हुँदा अन्य आय नभए वार्षिक विवरण बुझाउने झन्झट हटाउनुपर्छ ।',
        ],
        [
          '२. स्पष्ट मार्गदर्शन र स्वेच्छिक सहभागिता',
          'वैदेशिक रोजगारको पारिवारिक रेमिट्यान्स करमुक्त रहेको स्पष्ट पार्दै **द्विभाषिक सरल मार्गदर्शिका** जारी गर्नुपर्छ ।',
          'आईटी हबहरूसँगको सहकार्यमा सहज प्यान दर्ता शिविर चलाउँदा युवा उद्यमीहरू स्वेच्छिक कर दायरामा समेटिन्छन् ।',
        ],
      ],
      conclusion:
        'सरल बैंकिङ कर कट्टी र स्पष्ट मार्गदर्शनले नेपालको डिजिटल सेवा निर्यात अर्थतन्त्रलाई कर प्रणालीमा सम्मानजनक रूपमा आबद्ध गर्छ ।',
    },
    rubric: [
      ['Designs automatic bank purpose-code final withholding tied to freelancer PAN', 'बैंक उद्देश्य कोड र व्यक्तिगत प्यानबाट स्वचालित कर कट्टी देखाएको'],
      ['Clarifies family remittance exemption cleanly via bilingual guidance and IT camps', 'पारिवारिक रेमिट्यान्स छुट र सरल मार्गदर्शन स्पष्ट पारेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4267',
    subject: 'VAT Enforcement & Risk Analytics',
    marks: 10,
    sourceTitle: 'Value Added Tax Act 2052 & IRD Risk Management Framework',
    sourcePath: CORR_PDF,
    en: {
      title: 'Stopping Fake VAT Invoices & Missing-Trader Shell Firm Carousels via Graph Analytics',
      question:
        'Syndicates register proxy firms under vulnerable citizens’ citizenship cards, issue crores in bogus VAT purchase bills to construction and trading firms, and vanish before assessment (*Missing Traders*). Design an automated IRD prevention and detection architecture.',
      introduction:
        'Bogus VAT credit chains siphon billions in fictitious input tax credits while honest businesses face unfair price competition.',
      sections: [
        [
          '1. Pre-Registration Gatekeeping & Biometric Verification',
          '**NID Biometric Match & Physical Geo-Verification**: Require National ID biometric authentication of proprietors plus geo-tagged business premise photos before activating VAT invoice printing or e-billing access.',
          '**Dynamic Turnover Circuit Breakers**: Automatically suspend e-billing whenever a newly registered small trader’s monthly VAT sales spike over 500% without matching VCTS transport manifests or bank receipts.',
        ],
        [
          '2. Graph Network Analytics & Real-Time Credit Blocking',
          'Deploy **Invoice Graph Analytics** linking shared IP addresses, common auditors, circular buyer-seller loops, and zero-employee shell clusters inside IRD’s central data warehouse.',
          'Freeze **Input Tax Credit (ITC) Claims** automatically for buyers purchasing from flagged non-filer or suspended sellers—enforcing Section 20 joint recovery and Criminal Revenue Leakage prosecution.',
        ],
      ],
      conclusion:
        'Biometric onboarding, VCTS matching, and real-time graph analytics dismantle missing-trader invoice factories before credits cash out.',
    },
    ne: {
      title: 'नक्कली भ्याट बिल र ‘मिसिङ ट्रेडर’ शेल फर्मको सञ्जाल रोक्ने ग्राफ एनालिटिक्स प्रणाली',
      question:
        'गिरोहहरूले सोझा नागरिकको कागजातबाट नक्कली फर्म दर्ता गरी निर्माण र व्यापारिक कम्पनीलाई करोडौँको नक्कली भ्याट बिल बेचेर कर नतिरी गायब हुने समस्या छ । आन्तरिक राजस्व विभागको निरोधात्मक तथा पहिचान प्रणाली बनाउनुहोस् ।',
      introduction:
        'कागजी कारोबार देखाएर नक्कली भ्याट क्रेडिट दाबी गर्ने प्रवृत्तिले राज्यको राजस्वमा अर्बौँको क्षति र इमानदार व्यवसायीलाई मार पारिरहेको छ ।',
      sections: [
        [
          '१. दर्ता चरणमै कडा जाँच र कारोबार सीमा नियन्त्रण',
          '**राष्ट्रिय परिचयपत्र बायोमेट्रिक र जियो-फोटो**: भ्याट दर्ता र बिलिङ अनुमति दिनुअघि सञ्चालकको बायोमेट्रिक प्रमाणीकरण र व्यवसाय स्थलको जियो-ट्याग फोटो अनिवार्य गर्नुपर्छ ।',
          '**स्वचालित सर्किट ब्रेकर**: नयाँ फर्मको मासिक बिक्री VCTS ढुवानी र बैंक कारोबारबिना अस्वाभाविक रूपले ५०० प्रतिशतभन्दा माथि उक्लेमा बिलिङ स्वतः रोक्नुपर्छ ।',
        ],
        [
          '२. सञ्जाल विश्लेषण र कर क्रेडिट रोक्का',
          'एउटै आईपी ठेगाना, साझा लेखापरीक्षक र चक्रीय किनबेच गर्ने समूह पहिचान गर्न **इन्भ्वाइस ग्राफ एनालिटिक्स** प्रयोग गर्नुपर्छ ।',
          'संदिग्ध वा विवरण नबुझाउने फर्मबाट खरिद गर्ने क्रेताको **इनपुट ट्याक्स क्रेडिट (ITC) तत्काल रोक्का** गरी राजस्व चुहावट कसुरमा मुद्दा चलाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'बायोमेट्रिक दर्ता, ढुवानी प्रमाण मिलान र सञ्जाल विश्लेषणले नक्कली बिल कारोबारको जालो समयमै भत्काउँछ ।',
    },
    rubric: [
      ['Sets NID biometric onboarding and VCTS turnover circuit breakers against shell firms', 'परिचयपत्र बायोमेट्रिक र VCTS सर्किट ब्रेकरबाट शेल फर्म रोकेको'],
      ['Applies invoice graph analytics and real-time ITC freezes under Section 20', 'ग्राफ एनालिटिक्स र तत्काल इनपुट कर क्रेडिट रोक्का प्रस्तुत गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4268',
    subject: 'Customs Operations & Tariff Classification',
    marks: 5,
    sourceTitle: 'Customs Act 2064 — Harmonized System (HS) & Lab Verification',
    sourcePath: FIN_PDF,
    en: {
      title: 'Resolving Customs Laboratory Chemical Classification & HS-Code Polymer Disputes',
      question:
        'Importers frequently misdeclare high-duty refined chemicals, industrial polymers, or blended textiles under low-duty raw material HS codes, stalling borders in protracted lab disputes. Design a fast, scientifically defensible classification protocol.',
      introduction:
        'Ambiguous chemical descriptions cause either multimillion-rupee tariff evasion or costly demurrage delays for legitimate manufacturers.',
      sections: [
        [
          '1. Standardized Sampling, Advance Rulings & Regional Lab Capacity',
          '**Binding Advance Tariff Rulings**: Expand Department of Customs’ Advance Ruling window so manufacturers get legally binding 8-digit HS classifications prior to shipping.',
          '**Equipped Border Micro-Labs**: Upgrade major dry-port and land customs posts (Birgunj, Bhairahawa, Biratnagar) with FTIR spectrometers delivering chemical polymer profiles within 24 hours instead of weeks.',
        ],
        [
          '2. Provisional Clearance Against Bank Guarantees',
          'Allow **Provisional Goods Release** for disputed industrial inputs when importers deposit bank guarantees covering the duty differential pending final Central Customs Lab verification.',
          'Publish **Anonymized Tariff Classification Precedent Compendiums** quarterly so customs officers apply uniform HS codes nationally.',
        ],
      ],
      conclusion:
        'Advance rulings, rapid FTIR testing, and provisional guarantee clearance prevent both revenue leakage and factory supply-chain paralysis.',
    },
    ne: {
      title: 'भन्सार प्रयोगशालाको रसायनिक परीक्षण तथा एचएस-कोड (HS-Code) वर्गीकरण विवाद समाधान कार्यविधि',
      question:
        'आयातकर्ताले उच्च भन्सार दर लाग्ने प्रशोधित रसायन, पोलिमर वा कपडालाई कम दरको कच्चा पदार्थको एचएस-कोडमा घोषणा गर्दा नाकामा लामो विवाद र मालसामान अड्किने समस्या छ । छिटो र वैज्ञानिक वर्गीकरण कार्यविधि बनाउनुहोस् ।',
      introduction:
        'रसायनिक वस्तुको वर्गीकरणमा अस्पष्टता रहँदा या त भन्सार छली हुन्छ या वास्तविक उद्योगले अनावश्यक डेमरेज शुल्क तिर्नुपर्छ ।',
      sections: [
        [
          '१. अग्रिम निर्णय र नाकामै द्रुत प्रयोगशाला',
          '**बाध्यकारी अग्रिम वर्गीकरण निर्णय (Advance Ruling)**: मालसामान चलान गर्नुअघि नै आयातकर्ताले भन्सार विभागबाट आधिकारिक ८-अङ्कको एचएस-कोड निर्णय लिन पाउने व्यवस्था प्रभावकारी बनाउनुपर्छ ।',
          '**सीमा नाकामा आधुनिक परीक्षण**: वीरगन्ज, भैरहवा र विराटनगरजस्ता मुख्य नाकामा FTIR स्पेक्ट्रोमिटर जडान गरी २४ घण्टाभित्र रसायनिक नतिजा दिनुपर्छ ।',
        ],
        [
          '२. बैंक जमानतमा अस्थायी जाँचपास र एकरूपता',
          'विवादित औद्योगिक कच्चा पदार्थमा **फरक भन्सार रकम बराबरको बैंक जमानत** लिई प्रयोगशालाको अन्तिम प्रतिवेदन नआउन्जेल मालसामान छाड्ने व्यवस्था गर्नुपर्छ ।',
          'देशभर एउटै व्याख्या लागू गर्न वर्गीकरण नजीरहरूको त्रैमासिक संग्रह प्रकाशन गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'अग्रिम निर्णय, आधुनिक नाका प्रयोगशाला र जमानतमा जाँचपासले राजस्व सुरक्षा र औद्योगिक आपूर्ति सहजताबीच सन्तुलन कायम गर्छ ।',
    },
    rubric: [
      ['Promotes Advance Tariff Rulings and 24-hour border FTIR chemical screening', 'अग्रिम वर्गीकरण निर्णय र नाकामा २४-घण्टे प्रयोगशाला परीक्षण सुझाएको'],
      ['Balances revenue protection and clearance speed via bank-guarantee provisional release', 'बैंक जमानतमा अस्थायी जाँचपास र नजीर संग्रह समेटेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4269',
    subject: 'Customs Transit & Border Controls',
    marks: 5,
    sourceTitle: 'Customs Act 2064 & Indo-Nepal Transit Treaty Operations',
    sourcePath: FIN_PDF,
    en: {
      title: 'Customs Transit Bond Reconciliation & GPS Tracking of Overdue Third-Country Cargo',
      question:
        'Containers transiting between Indian ports and Nepal’s inland customs depots (or domestic transit between customs offices) sometimes miss exit deadlines, creating smuggling risks into local markets. Outline a digital transit bond reconciliation system.',
      introduction:
        'Unreconciled transit declarations expose domestic tax bases to diverted duty-free or bonded goods.',
      sections: [
        [
          '1. Electronic Customs Transit Document (ECTS) & Seal Integration',
          '**Active GPS Electronic Locks**: Mandate e-seals with geofenced corridor alerts on bonded containers moving from Kolkata/Visakhapatnam or between domestic bonded warehouses.',
          '**API Handshake Between Entry & Destination Offices**: Link ASYCUDA World departure triggers directly with destination ICD arrival scans so open transit ledgers reconcile in real time.',
        ],
        [
          '2. Automated Bond Invocation on Overdue Consignments',
          'Trigger **Automated Show-Cause & Bank Guarantee Encashment** on Day 16 if bonded transit cargo fails to report arrival within the statutory transit window without force-majeure proof.',
          'Blacklist repeat-defaulting transport carriers from bonded transit privileges.',
        ],
      ],
      conclusion:
        'Electronic GPS locks paired with automated ASYCUDA entry-exit reconciliation prevent cargo diversion during customs transit.',
    },
    ne: {
      title: 'भन्सार पारवहन धरौटी मिलान र समय नाघेका तेस्रो मुलुकका मालवाहक कन्टेनरको जीपीएस निगरानी',
      question:
        'भारतीय बन्दरगाह वा एक भन्सार कार्यालयबाट अर्को आन्तरिक भन्सारमा पठाइएका बन्डेड कन्टेनर तोकिएको समयमा नपुग्ने र आन्तरिक बजारमा अपचलन हुने जोखिम रहन्छ । डिजिटल पारवहन मिलान प्रणाली तयार पार्नुहोस् ।',
      introduction:
        'प्रस्थान र गन्तव्य भन्सारबीचको अभिलेख समयमै मिलान नहुँदा भन्सार नतिरी मालसामान बीच बाटोमै चुहावट हुने खतरा हुन्छ ।',
      sections: [
        [
          '१. विद्युतीय पारवहन प्रणाली (ECTS) र जीपीएस लक',
          '**जियो-फेन्स गरिएको ई-सिल**: बन्दरगाह वा आन्तरिक ट्रान्जिटमा हिँड्ने कन्टेनरमा मार्ग विचलन भए तत्काल चेतावनी दिने सक्रिय जीपीएस ई-लक अनिवार्य गर्नुपर्छ ।',
          '**प्रस्थान–गन्तव्य आशिकुडा मिलान**: प्रस्थान भन्सारले जारी गरेको पारवहन घोषणा गन्तव्य भन्सारको आगमन स्क्यानसँग ASYCUDA World मा प्रत्यक्ष जोडिनुपर्छ ।',
        ],
        [
          '२. म्याद नाघेमा स्वचालित जमानत जफत',
          'काबुबाहिरको परिस्थितिबाहेक तोकिएको अवधिमा कन्टेनर नपुगेमा १६औँ दिनमै **बैंक जमानत जफत र स्पष्टीकरण प्रक्रिया** स्वतः सुरु गर्नुपर्छ ।',
          'नियम उल्लङ्घन गर्ने ढुवानीकर्ताको पारवहन इजाजत निलम्बन गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'सक्रिय जीपीएस लक र प्रस्थान–गन्तव्य डिजिटल मिलानले पारवहन मार्गबाट हुने तस्करी पूर्णतः नियन्त्रण गर्छ ।',
    },
    rubric: [
      ['Integrates geofenced GPS electronic seals with ASYCUDA departure-arrival handshakes', 'जियो-फेन्स ई-सिल र आशिकुडा प्रस्थान–गन्तव्य मिलान देखाएको'],
      ['Enforces automated Day-16 transit bond invocation and carrier sanctions', 'म्याद नाघ्दा १६औँ दिनमै स्वचालित जमानत जफत प्रक्रिया लेखेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4270',
    subject: 'Municipal Taxation & GIS Governance',
    marks: 10,
    sourceTitle: 'Local Government Operation Act 2074 — Integrated Property Tax',
    sourcePath: LGOA_PDF,
    en: {
      title: 'GIS-*Malpot* Parcel Integration for Municipal Integrated Property Tax Assessment',
      question:
        'Rapidly urbanizing municipalities collect property tax from barely 35% of actual buildings because manual taxpayer registers miss new concrete floors, commercial conversions, and subdivided land parcels. Design a GIS-linked municipal tax registry.',
      introduction:
        'Without spatial linkage to Land Revenue (*Malpot*) transfers and building permits, urban property taxation remains regressive and revenue-starved.',
      sections: [
        [
          '1. Spatial Tax Cadastre & Inter-Agency Synchronization',
          '**Parcel-to-Building GIS Overlay**: Overlay high-resolution drone/satellite orthophotos onto cadastral parcel maps to tag every unassessed multi-story structure by Ward and Kitta number.',
          '**Live *Malpot* & *Naksha Pass* Data Feeds**: Require *Malpot* land-transfer feeds and municipal building completion records to auto-update owner names, floor square-footage, and commercial vs residential use inside *SuTRA*.',
        ],
        [
          '2. Fair Valuation Zones & Digital Self-Service Payment',
          'Publish transparent **Road-Access Tiered Valuation Maps** approved by Municipal Assemblies so assessments resist arbitrary inspector discretion.',
          'Send **SMS/Nagarik App Tax Bills** payable via ConnectIPS/QR codes while tying municipal business licenses and property-tax clearance smoothly.',
        ],
      ],
      conclusion:
        'Integrating GIS building footprints with *Malpot* parcel feeds doubles own-source municipal property tax fairly without raising rates.',
    },
    ne: {
      title: 'एकीकृत सम्पत्ति कर संकलनका लागि जीआईएस (GIS) र मालपोत कित्ता एकीकरण प्रणाली',
      question:
        'तीव्र सहरीकरण भएका नगरपालिकामा नयाँ तला थपिएका, व्यावसायिक बनेका र कित्ताकाट भएका जग्गाको अभिलेख नहुँदा ३५ प्रतिशत मात्र घरजग्गा कर उठ्ने गरेको छ । जीआईएसमा आधारित सम्पत्ति कर प्रणालीको ढाँचा बनाउनुहोस् ।',
      introduction:
        'मालपोत र नक्सापासको तथ्याङ्क कर प्रणालीसँग नजोडिँदा सहरको मुख्य आन्तरिक आय गुम्ने र इमानदार करदातामा मात्र भार पर्ने स्थिति बन्छ ।',
      sections: [
        [
          '१. नक्साङ्कन र अन्तर-निकाय तथ्याङ्क आबद्धता',
          '**भवन र कित्ता जीआईएस ओभरले**: ड्रोन वा स्याटेलाइट तस्बिरमा नापी कित्ता नक्सा खप्ट्याई करको दायरामा नआएका प्रत्येक पक्की भवनको तला र क्षेत्रफल पहिचान गर्नुपर्छ ।',
          '**मालपोत र नक्सापास सञ्जाल**: मालपोतको नामसारी र नगरपालिकाको निर्माण सम्पन्न प्रमाणपत्र सीधै SuTRA कर मोड्युलमा अद्यावधिक हुने एपीआई जोड्नुपर्छ ।',
        ],
        [
          '२. पारदर्शी मूल्याङ्कन र डिजिटल भुक्तानी',
          'नगर सभाबाट स्वीकृत **सडक पहुँच र क्षेत्रगत दररेट नक्सा** सार्वजनिक गरी कर अधिकृतको तजबिजी घटाइदिनुपर्छ ।',
          'नागरिक एप र एसएमएसमार्फत कर बिल पठाई क्यूआर वा कनेक्टआईपीएसबाट तिर्न मिल्ने सरल सुविधा उपलब्ध गराउनुपर्छ ।',
        ],
      ],
      conclusion:
        'जीआईएस र मालपोत तथ्याङ्कको एकीकरणले करको दर नबढाईकनै नगरपालिकाको आन्तरिक राजस्व दोब्बर बनाउन मद्दत गर्छ ।',
    },
    rubric: [
      ['Combines orthophoto building footprints with Malpot PAM and Naksha Pass API feeds', 'भवन जीआईएस ओभरले र मालपोत–नक्सापास एपीआई आबद्धता देखाएको'],
      ['Establishes transparent zone valuation maps and Nagarik App QR tax billing', 'पारदर्शी क्षेत्रगत दर नक्सा र डिजिटल कर भुक्तानी सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4271',
    subject: 'Taxpayer Service Delivery',
    marks: 5,
    sourceTitle: 'Income Tax Act 2058 & IRD Taxpayer Charter',
    sourcePath: GG_PDF,
    en: {
      title: 'Automating Real-Time Tax Clearance Certificates (*Kar Chuktani*) Without Desk Visits',
      question:
        'SMEs and contractors still waste days chasing manual signatures at Inland Revenue Offices for Tax Clearance Certificates (*Kar Chuktani*) needed for tenders and bank loans. Design a zero-visit automated clearance engine.',
      introduction:
        'Manual sign-offs on routine tax clearance files invite middlemen rent-seeking despite all filing and payment data already residing digitally at IRD.',
      sections: [
        [
          '1. Rule-Based Automated Eligibility Check',
          '**Instant Ledger Verification Engine**: Query IRD’s core ledger automatically for zero overdue returns, matched TDS credits, zero unpaid assessed dues, and settled advance installments.',
          '**QR-Verified Instant Download**: For compliant self-assessment taxpayers (D01/D02/D03), issue digitally signed PDF *Kar Chuktani* certificates instantaneously via Taxpayer Portal.',
        ],
        [
          '2. Exception Queue SLAs & Bank/e-GP Integration',
          'Route only **High-Risk Mismatch Cases** to officer review queues under strict 5-working-day statutory SLA timers tracked by IRD’s central dashboard.',
          'Enable **Direct API Verification** so banks and e-GP portals validate clearance status without requiring paper printouts.',
        ],
      ],
      conclusion:
        'Automated rules-based *Kar Chuktani* issuance eliminates physical office queues and removes frontline rent-seeking opportunities.',
    },
    ne: {
      title: 'कार्यालय नधाई स्वचालित कर चुक्ता प्रमाणपत्र (Kar Chuktani) जारी गर्ने डिजिटल प्रणाली',
      question:
        'बैंक ऋण र बोलपत्रका लागि चाहिने कर चुक्ता प्रमाणपत्र लिन साना व्यवसायीले अझै आन्तरिक राजस्व कार्यालय धाउनुपर्ने र हस्ताक्षर कुर्नुपर्ने बाध्यता छ । स्वचालित कर चुक्ता प्रणालीको ढाँचा बनाउनुहोस् ।',
      introduction:
        'कर विवरण र भुक्तानीको सम्पूर्ण अभिलेख आन्तरिक राजस्व प्रणालीमै हुँदाहुँदै म्यानुअल सहीछाप राख्नुले अनावश्यक झन्झट र बिचौलिया प्रवृति बढाउँछ ।',
      sections: [
        [
          '१. नियम-आधारित स्वचालित जाँच इन्जिन',
          '**खाता मिलान प्रमाणीकरण**: करदाताले बुझाउनुपर्ने विवरण बाँकी नरहेको, टिडिएस भिडेको र बक्यौता शून्य रहेको प्रणालीले स्वतः रुजु गर्नुपर्छ ।',
          '**तत्काल क्यूआर प्रमाणपत्र**: नियम पूरा गरेका करदाताले करदाता पोर्टलबाटै डिजिटल हस्ताक्षर र क्यूआर कोडसहितको कर चुक्ता तुरुन्त डाउनलोड गर्न पाउनुपर्छ ।',
        ],
        [
          '२. अपवाद व्यवस्थापन र बाह्य प्रणाली आबद्धता',
          'गम्भीर बेमेल देखिएका फाइल मात्र अधिकृतकहाँ पठाई **५ कार्यदिनको अनिवार्य सेवा समयसीमा (SLA)** लागू गर्नुपर्छ ।',
          'बैंक तथा e-GP पोर्टलले एपीआईबाटै कर चुक्ता स्थिति प्रमाणित गर्न सक्ने व्यवस्था मिलाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'स्वचालित कर चुक्ता सेवाले करदाताको समय र लागत बचाउनुका साथै कर प्रशासनमा पारदर्शिता र विश्वास बढाउँछ ।',
    },
    rubric: [
      ['Builds rule-based instant Kar Chuktani issuance via automated IRD ledger checks', 'स्वचालित खाता मिलानबाट तत्काल क्यूआर कर चुक्ता जारी विधि देखाएको'],
      ['Sets 5-day exception SLAs and direct bank/e-GP verification APIs', 'अपवादमा ५-दिने समयसीमा र बैंक/e-GP एपीआई रुजु जोडेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4272',
    subject: 'Indirect Tax & Hospitality Revenue',
    marks: 5,
    sourceTitle: 'Finance Act — Luxury Tax & Foreign Tourism Service Fee',
    sourcePath: FIN_PDF,
    en: {
      title: 'Collecting Luxury & Foreign Tourism Service Fees via Integrated Hotel POS Gateways',
      question:
        'Five-star hotels, resorts, and luxury jewelry/liquor outlets risk under-reporting statutory luxury fees and foreign tourism service levies through unlinked cash receipts. Propose an integrated compliance system.',
      introduction:
        'High-value hospitality levies suffer severe erosion whenever point-of-sale billing remains disconnected from IRD central invoice servers.',
      sections: [
        [
          '1. Mandatory CBMS Real-Time POS Linkage',
          '**Central Billing Monitoring System (CBMS) Integration**: Require all 4/5-star hotels, resorts, and luxury retailers to transmit room-folio and point-of-sale bills directly to IRD servers upon guest checkout.',
          '**Distinct Tax-Line Visibility**: Print Luxury Fee and Tourism Service Fee as separate non-negotiable line items synced with hotel property-management software (PMS).',
        ],
        [
          '2. Immigration & OTA Cross-Checks',
          'Cross-audit **Department of Immigration Tourist Guest Registries** and foreign card-settlement POS volumes against declared taxable room nights.',
          'Reward **Digital Card/QR Hospitality Receipts** via consumer tax-lottery incentives so foreign and domestic guests always insist on official CBMS invoices.',
        ],
      ],
      conclusion:
        'Real-time PMS-to-CBMS billing integration backed by guest-registry cross-audits secures hospitality levies cleanly.',
    },
    ne: {
      title: 'होटल पीओएस (POS) आबद्धतामार्फत विलासिता शुल्क र पर्यटन सेवा शुल्क संकलन प्रणाली',
      question:
        'तारे होटल, रिसोर्ट तथा विलासी वस्तु बिक्री केन्द्रहरूमा नगद बिलिङ र छुट्टै लेजर राखी विलासिता कर तथा वैदेशिक पर्यटन सेवा शुल्क छलिने जोखिम छ । एकीकृत अनुपालन प्रणाली प्रस्ताव गर्नुहोस् ।',
      introduction:
        'होटलको बिलिङ सफ्टवेयर राजस्व विभागको केन्द्रीय सर्भरसँग नजोडिँदा उच्च मूल्यका सेवा शुल्कमा चुहावट हुने गर्छ ।',
      sections: [
        [
          '१. वास्तविक समयको सीबीएमएस (CBMS) आबद्धता',
          '**होटल पिएमएस-सीबिएमएस लिङ्क**: तारे होटल तथा रिसोर्टको बिलिङ सफ्टवेयर चेक-आउट हुनासाथ सीधै आन्तरिक राजस्व विभागको केन्द्रीय बिलिङ अनुगमन प्रणालीमा जोडिनुपर्छ ।',
          '**पृथक कर शीर्षक**: ग्राहकको बिलमा विलासिता र पर्यटन शुल्क स्वतः गणना भई स्पष्ट देखिने प्रणाली लागू गर्नुपर्छ ।',
        ],
        [
          '२. अध्यागमन तथा कार्ड भुक्तानी मिलान',
          'अध्यागमन वा प्रहरीमा बुझाइने **विदेशी पाहुना लगत** र बैंक कार्ड मेसिनबाट प्राप्त भुक्तानीलाई घोषित करयोग्य कोठा रातसँग भिडाउनुपर्छ ।',
          'डिजिटल रसिद लिने उपभोक्तालाई प्रोत्साहन पुरस्कार (Tax Lottery) दिँदा वास्तविक बिलिङ संस्कृति बलियो हुन्छ ।',
        ],
      ],
      conclusion:
        'प्रत्यक्ष डिजिटल बिलिङ आबद्धता र पाहुना लगत मिलानले पर्यटन र विलासिता क्षेत्रको राजस्व पूर्ण सुरक्षित गर्छ ।',
    },
    rubric: [
      ['Mandates real-time hotel PMS-to-CBMS POS syncing for luxury and tourism levies', 'होटल सफ्टवेयर र सीबीएमएस प्रत्यक्ष आबद्धता अनिवार्य गरेको'],
      ['Cross-audits Immigration guest registries, card settlements, and receipt lotteries', 'अध्यागमन लगत मिलान र रसिद प्रोत्साहन प्रणाली समेटेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4273',
    subject: 'Corporate & Cross-Border Taxation',
    marks: 10,
    sourceTitle: 'Income Tax Act 2058 Section 57 & Section 95A — Change in Control',
    sourcePath: FIN_PDF,
    en: {
      title: 'Enforcing Capital Gains Tax on Offshore Indirect Share Transfers Under Section 57 ITA',
      question:
        'Multinational holding companies sometimes transfer controlling stakes in Nepalese telecom, hydro, or cement ventures offshore in tax havens without notifying domestic registrars or paying Section 57 deemed-disposal tax. How should tax administrators enforce compliance?',
      introduction:
        'Offshore holding structures can mask changes exceeding 50% underlying ownership of Nepal-situs assets unless regulatory triggers catch them.',
      sections: [
        [
          '1. Multi-Agency Beneficial Ownership Triggers',
          '**Mandatory Ultimate Beneficial Owner (UBO) Declarations**: Require all FDI, telecom, hydro, and bank licensees to file annual UBO chain disclosures with OCR, DoI, and IRD showing parent holding tiers.',
          '**Regulatory Transfer Gatekeeping**: Prohibit sectoral regulators (NTA, DoED, NRB, DoI) from recognizing board/license transfers following offshore holding shifts without an IRD Section 57 Tax Clearance.',
        ],
        [
          '2. Valuation, Treaty Checks & Joint Recovery Powers',
          'Compute taxable gains under **Section 57 Deemed Disposal at Fair Market Value** using independent Discounted Cash Flow (DCF) valuations rather than nominal offshore share prices.',
          'Utilize **EOIR Exchange-of-Information Treaties & Subsidiary Withholding Liability** making the profitable Nepalese operating entity liable as representative taxpayer under Section 95A/107.',
        ],
      ],
      conclusion:
        'Mandatory UBO registries, sectoral license locks, and local representative assessment protect Nepal’s taxing rights over domestic assets.',
    },
    ne: {
      title: 'आयकर ऐनको दफा ५७ बमोजिम अपतटीय (Offshore) अप्रत्यक्ष शेयर हस्तान्तरणमा पुँजीगत लाभकर कार्यान्वयन',
      question:
        'नेपालका दूरसञ्चार, जलविद्युत् वा सिमेन्ट उद्योगमा लगानी गरेका विदेशी होल्डिङ कम्पनीहरूले करमुक्त देशमा ५० प्रतिशतभन्दा बढी स्वामित्व बिक्री गर्दा पनि नेपालमा कर नतिर्ने जोखिम छ । कर प्रशासनले यसको नियमन कसरी गर्ने ?',
      introduction:
        'विदेशमा बसेर नेपाली सम्पत्तिको नियन्त्रण किनबेच गर्दा दफा ५७ बमोजिमको ‘मानिएको निसर्ग’ कर संकलन गर्न नियामक समन्वय अपरिहार्य हुन्छ ।',
      sections: [
        [
          '१. वास्तविक स्वामित्व (UBO) अभिलेख र नियामक बन्देज',
          '**वार्षिक वास्तविक धनी विवरण**: वैदेशिक लगानी, ऊर्जा र दूरसञ्चार कम्पनीले मातृ कम्पनीसम्मको स्वामित्व शृङ्खला कम्पनी रजिष्ट्रार, उद्योग र राजस्व विभागमा अद्यावधिक गर्नुपर्छ ।',
          '**इजाजत तथा सञ्चालक परिवर्तन रोक**: विदेशमा स्वामित्व बदलिँदा आन्तरिक राजस्वको दफा ५७ कर चुक्ता नलिई क्षेत्रगत नियामकले सञ्चालक वा इजाजत अद्यावधिक गर्नु हुँदैन ।',
        ],
        [
          '२. बजार मूल्याङ्कन र स्थानीय प्रतिनिधिबाट असुली',
          'अप्रत्यक्ष हस्तान्तरणमा कागजी मूल्यको सट्टा **स्वस्थ बजार मूल्य (DCF विधि)** बाट पुँजीगत लाभ गणना गर्नुपर्छ ।',
          'अन्तर्राष्ट्रिय कर सूचना आदानप्रदान र ऐनको दफा १०७ प्रयोग गरी **नेपालस्थित सञ्चालन कम्पनीलाई नै कर प्रतिनिधिको दायित्व** तोकी कर असुल गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'वास्तविक धनी अभिलेख, नियामक स्वीकृति बन्देज र नेपाली सहायक कम्पनीको दायित्वले अपतटीय कर छली रोक्छ ।',
    },
    rubric: [
      ['Links annual UBO chain disclosures to sectoral regulator license transfer locks', 'वार्षिक वास्तविक धनी विवरण र नियामक स्वीकृति बन्देज जोडेको'],
      ['Applies DCF fair-value Sec. 57 deemed disposal and Sec. 107 local entity recovery', 'दफा ५७ को बजार मूल्याङ्कन र दफा १०७ स्थानीय असुली स्पष्ट पारेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4274',
    subject: 'Customs Duty-Free & Airport Enforcement',
    marks: 5,
    sourceTitle: 'Customs Act 2064 & Baggage Rules — Duty-Free Quotas',
    sourcePath: FIN_PDF,
    en: {
      title: 'Regulating Border Duty-Free Shop Inventory Quotas & Passenger Passport Entitlements',
      question:
        'Airport and diplomatic duty-free concessions face abuse when excess liquor, electronics, or tobacco leak onto domestic markets outside statutory passenger allowances. Outline an enforceable customs inventory control SOP.',
      introduction:
        'Unmonitored bonded shop sales erode excise and customs revenue while giving illicit retailers an unfair advantage.',
      sections: [
        [
          '1. Real-Time Passport & Boarding-Pass POS Linkage',
          '**Immigration-Synced Sales Caps**: Link airport duty-free registers to Immigration passport scans so sales automatically block once a passenger exceeds Baggage Notice limits (e.g., 1 liter alcohol).',
          '**Diplomatic Quota Cards**: Track embassy duty-free allocations against Ministry of Foreign Affairs-approved annual diplomatic quota ledgers inside ASYCUDA.',
        ],
        [
          '2. Bonded Warehouse Reconciliation & Waste Destruction',
          'Conduct **Quarterly Barcode Stocktakes** matching customs import declarations against POS boarding-pass receipts and damaged-stock destruction minutes.',
          'Cancel **Bonded Licenses Immediately** upon unexplained inventory shortfalls plus 200% customs duty recovery.',
        ],
      ],
      conclusion:
        'Passport-capped POS sales and diplomatic ASYCUDA ledgers keep duty-free concessions strictly within legal passenger bounds.',
    },
    ne: {
      title: 'विमानस्थल तथा कूटनीतिक ड्युटी-फ्री पसलको मौज्दात र यात्रु राहदानी कोटा नियमन कार्यविधि',
      question:
        'विमानस्थल र कूटनीतिक ड्युटी-फ्री पसलबाट मापदण्डभन्दा बढी मदिरा, चुरोट वा इलेक्ट्रोनिक सामग्री आन्तरिक बजारमा चुहावट हुने जोखिम रहन्छ । प्रभावकारी भन्सार मौज्दात नियन्त्रण कार्यविधि बनाउनुहोस् ।',
      introduction:
        'बन्डेड पसलको बिक्रीमा यात्रु सीमा कडाइ नहुँदा अन्तःशुल्क तथा भन्सार राजस्व गुम्ने र अवैध व्यापार मौलाउने खतरा हुन्छ ।',
      sections: [
        [
          '१. राहदानी र बोर्डिङ पास आबद्ध पीओएस (POS) प्रणाली',
          '**स्वचालित यात्रु सीमा लक**: पसलको बिलिङ प्रणालीलाई यात्रुको राहदानी र बोर्डिङ पाससँग जोडी झिटिगुन्टा सूचनाको सीमा (जस्तै: १ लिटर मदिरा) नाघ्नासाथ बिक्री रोक्नुपर्छ ।',
          '**कूटनीतिक कोटा अभिलेख**: परराष्ट्र मन्त्रालयले तोकेको वार्षिक कूटनीतिक कोटा ASYCUDA प्रणालीमै ट्र्याक गर्नुपर्छ ।',
        ],
        [
          '२. त्रैमासिक मौज्दात मिलान र इजाजत कारबाही',
          'प्रत्येक त्रैमासमा आयात प्रज्ञापनपत्र, यात्रु रसिद र नष्ट गरिएको सामग्रीको मुचुल्का भिडाएर **बारकोड मौज्दात परीक्षण** गर्नुपर्छ ।',
          'मौज्दात फरक परे २०० प्रतिशत भन्सार जरिवाना असुली गरी बन्डेड इजाजत तुरुन्त खारेज गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'राहदानीमा आधारित बिलिङ सीमा र कडा त्रैमासिक मौज्दात परीक्षणले ड्युटी-फ्री सहुलियतको दुरुपयोग रोक्छ ।',
    },
    rubric: [
      ['Links airport duty-free POS sales directly to Immigration passport baggage caps', 'राहदानी स्क्यानमा आधारित यात्रु कोटा लक देखाएको'],
      ['Tracks MOFA diplomatic quotas in ASYCUDA and mandates quarterly barcode stocktakes', 'कूटनीतिक कोटा अभिलेख र त्रैमासिक मौज्दात परीक्षण तोकेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4275',
    subject: 'Withholding Tax Reconciliation',
    marks: 5,
    sourceTitle: 'Income Tax Act 2058 & FCGO CGAS–IRD Integration',
    sourcePath: FIN_PDF,
    en: {
      title: 'Reconciling IRD e-TDS Mismatches Between Government Withholding Agents & Payees',
      question:
        'Contractors, NGOs, and consultants routinely discover at year-end that federal, provincial, or local spending offices deducted 1.5%–15% TDS from their payments without filing corresponding PAN-wise e-TDS returns at IRD. Design an automated reconciliation fix.',
      introduction:
        'Unverified public-office TDS deductions freeze private working capital and undermine state tax credibility.',
      sections: [
        [
          '1. Single-Click CGAS/SuTRA-to-IRD e-TDS Push',
          '**Mandatory PAN Validation at Voucher Creation**: Block CGAS/SuTRA payment orders unless the payee’s exact 9-digit PAN is entered and matched against IRD’s registry.',
          '**Automated Monthly Filing & Deposit Matching**: Transmit verified e-TDS schedules directly from DTCO/Palika TSA settlement files into IRD’s ETDS portal upon voucher clearance—ending manual duplicate entry by accountants.',
        ],
        [
          '2. Accountability for Legacy Unreconciled Credits',
          'Flag spending units with **Unverified TDS Suspense Balances** on FCGO dashboards, withholding quarterly non-salary releases until missing e-TDS filings clear.',
          'Allow **Provisional Taxpayer Credit Recognition** upon verified DTCO treasury payment challans while penalizing negligent withholding officers.',
        ],
      ],
      conclusion:
        'Direct CGAS/SuTRA-to-IRD transmission turns government offices from chronic e-TDS defaulters into instant, zero-error withholding models.',
    },
    ne: {
      title: 'सरकारी निकाय र भुक्तानी प्राप्तकर्ताबीच आन्तरिक राजस्व ई-टिडिएस (e-TDS) बेमेल समाधान प्रणाली',
      question:
        'संघ, प्रदेश र स्थानीय तहका खर्च कार्यालयले ठेकेदार तथा परामर्शदाताको बिलबाट कर कट्टी (TDS) गरे पनि प्यानमा आधारित ई-टिडिएस विवरण दाखिला नगर्दा करदाताले वर्षान्तमा कर क्रेडिट नपाउने समस्या छ । यसको स्वचालित समाधान ढाँचा बनाउनुहोस् ।',
      introduction:
        'सरकारी कार्यालयकै लापरबाहीले कर कट्टी अभिलेख नचढ्दा करदाताले दोहोरो कर तिर्नुपर्ने वा कर चुक्ता रोकिने अन्यायपूर्ण अवस्था आउँछ ।',
      sections: [
        [
          '१. सिगास/सूत्रबाट सीधै आन्तरिक राजस्वमा स्वचालित प्रेषण',
          '**भौचर चरणमै प्यान प्रमाणीकरण**: CGAS र SuTRA मा भुक्तानी भौचर बनाउँदा नै करदाताको ९-अङ्कको प्यान आन्तरिक राजस्व प्रणालीबाट अनिवार्य रुजु हुनुपर्छ ।',
          '**एकीकृत स्वचालित दाखिला**: कोष कार्यालय (DTCO) वा पालिकाबाट भुक्तानी निकासा हुनासाथ ई-टिडिएस विवरण म्यानुअल दोहोऱ्याउन नपरी सीधै आन्तरिक राजस्व पोर्टलमा प्रविष्ट हुनुपर्छ ।',
        ],
        [
          '२. पुरानो बेमेल फरफारक र जवाफदेहिता',
          'कर कट्टी दाखिला नगर्ने कार्यालयको **निकासा ड्यासबोर्डमा रातो संकेत** राखी अर्को त्रैमासिकको प्रशासनिक निकासा रोक्का गर्नुपर्छ ।',
          'प्रमाणित कोष दाखिला भौचरका आधारमा करदातालाई अस्थायी कर क्रेडिट दिई लापरबाही गर्ने लेखा प्रमुखलाई विभागीय कारबाही गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'भुक्तानी प्रणाली र कर पोर्टलको प्रत्यक्ष आबद्धताले सरकारी निकायबाट हुने ई-टिडिएस बेमेल सदाका लागि अन्त्य गर्छ ।',
    },
    rubric: [
      ['Enforces payee PAN checks at voucher creation and direct CGAS/SuTRA e-TDS push', 'भौचरमै प्यान रुजु र सिगास/सूत्रबाट सोझो ई-टिडिएस दाखिला सुझाएको'],
      ['Conditions quarterly releases on clearing TDS suspense balances cleanly', 'बक्यौता फर्स्योट नभए निकासा रोक्ने र करदाता क्रेडिट संरक्षण देखाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4276',
    subject: 'Sectoral Tax Compliance Audits',
    marks: 5,
    sourceTitle: 'Income Tax Act 2058 Sec. 12 & Education Scholarship Mandates',
    sourcePath: FIN_PDF,
    en: {
      title: 'Auditing Scholarship & Fee-Exemption Tax Deductions of Private Medical & Engineering Colleges',
      question:
        'Private colleges and hospitals claim full tax deductions or exemptions for statutory student scholarships and indigent-patient free beds while sometimes billing hidden lab/hostel charges or inflating nominal tuition values. Design an audit verification framework.',
      introduction:
        'Fictitious or inflated CSR/scholarship deductions mask taxable profits behind statutory social obligations.',
      sections: [
        [
          '1. Beneficiary Cross-Verification Against Regulatory Lists',
          '**MEC & MOE Scholarship Matching**: Cross-check claimed scholarship tax deductions against official Medical Education Commission / Ministry of Education merit lists and student citizenship/bank affidavits confirming zero tuition collected.',
          '**Actual Cost vs Retail Price Cap**: Disallow tax deductions calculated at inflated full-sticker fees when marginal seat costs or partial fee waivers apply.',
        ],
        [
          '2. Indigent Bed & Hidden Fee Audits',
          'Audit **Hospital HMIS Bed-Occupancy Logs** and randomly phone-verify 10% of discharged "free-care" patients to confirm genuine waivers.',
          'Add back **Disallowed Inflated Claims** plus 100% concealment penalties under Section 120 ITA while notifying health/education regulators.',
        ],
      ],
      conclusion:
        'Matching tax deductions directly to external regulatory beneficiary lists exposes phantom scholarships and secures corporate tax integrity.',
    },
    ne: {
      title: 'निजी मेडिकल तथा इन्जिनियरिङ कलेजको छात्रवृत्ति र निःशुल्क सेवा कर कट्टीको लेखापरीक्षण ढाँचा',
      question:
        'निजी कलेज तथा अस्पतालहरूले कानुनी छात्रवृत्ति र विपन्न निःशुल्क उपचारको नाममा कर छुट दाबी गर्ने तर भित्रभित्रै अन्य शुल्क लिने वा कृत्रिम शुल्क बढाएर कर घटाउने जोखिम छ । यसको कर परीक्षण विधि बनाउनुहोस् ।',
      introduction:
        'वैधानिक सामाजिक दायित्वलाई नक्कली खर्चका रूपमा देखाई करयोग्य आय घटाउने प्रवृत्ति रोक्न नियामक निकायसँगको तथ्याङ्क मिलान आवश्यक छ ।',
      sections: [
        [
          '१. नियामक सूचीसँग लाभग्राही प्रमाण मिलान',
          '**आयोग सूची र बैंक मिलान**: छात्रवृत्ति दाबीलाई चिकित्सा शिक्षा आयोग वा शिक्षा मन्त्रालयको आधिकारिक सूची र विद्यार्थीले शून्य शुल्क तिरेको प्रमाणसँग भिडाउनुपर्छ ।',
          '**वास्तविक लागत सीमा**: काल्पनिक उच्च शुल्क दरमा होइन, वास्तविक स्वीकृत शुल्क र प्रत्यक्ष छुट रकममा मात्र खर्च कट्टी मान्य गर्नुपर्छ ।',
        ],
        [
          '२. विपन्न उपचार जाँच र दण्डात्मक कारबाही',
          'अस्पतालको डिजिटल शय्या अभिलेख जाँच्दै **१० प्रतिशत विपन्न बिरामीसँग फोनमार्फत नमुना पुष्टि** गर्नुपर्छ ।',
          'अस्वाभाविक वा झूटो दाबी अस्वीकृत गरी आयकर ऐनको दफा १२० बमोजिम शतप्रतिशत जरिवाना र नियामक कारबाहीका लागि पठाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'नियामक सूची र प्रत्यक्ष लाभग्राही प्रमाणीकरणले छात्रवृत्ति तथा विपन्न कोटाको नाममा हुने कर छली अन्त्य गर्छ ।',
    },
    rubric: [
      ['Cross-checks tax deductions against MEC/MOE merit scholarship lists and bank trails', 'चिकित्सा/शिक्षा आयोग सूची र बैंक प्रमाणबाट छात्रवृत्ति जाँचेको'],
      ['Applies actual net-waiver valuation, patient sample calls, and Sec. 120 penalties', 'वास्तविक छुट मूल्याङ्कन र दफा १२० जरिवाना उल्लेख गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4277',
    subject: 'Consultancy Procurement Governance',
    marks: 5,
    sourceTitle: 'Public Procurement Rules 2064 — Consultancy Key Experts',
    sourcePath: FIN_PDF,
    en: {
      title: 'Preventing Post-Award Key-Expert Substitution (*CV Bait-and-Switch*) in Consultancy Contracts',
      question:
        'Consultancy firms frequently win Quality and Cost Based Selection (QCBS) contracts by submitting famous PhDs’ CVs, then immediately request replacing them with junior associates right after signing. Establish strict contract safeguards against CV bait-and-switch.',
      introduction:
        'Replacing top-scored specialists after award invalidates the entire technical evaluation that justified higher consultancy fees.',
      sections: [
        [
          '1. Pre-Award Verification & Mandatory Substitution Penalties',
          '**Direct Signed Exclusivity & OTP Verification**: Confirm each proposed expert’s genuine consent via OTP/registered email during technical evaluation before scores finalize.',
          '**Zero Routine Substitution Clause**: Prohibit key-expert changes during the first 6 months except verified death, severe hospitalization, or departure verified by tax/payroll exits—subject to **Equal-or-Higher Scoring CV + 10% Fee Discount** on that expert’s man-month rate.',
        ],
        [
          '2. Deliverable-Linked Biometric/Attendance Validation',
          'Require **Physical Workshop Attendance & Signed Working Papers** by the exact contracted expert before approving monthly time-based or milestone invoices.',
          'Maintain a **PPMO Shared Expert Registry** blocking one specialist from holding overlapping 100% full-time commitments across three active public contracts.',
        ],
      ],
      conclusion:
        'OTP consent checks, equal-or-higher replacement rules, and fee discounts deter consultancy CV bait-and-switch.',
    },
    ne: {
      title: 'परामर्श सेवा ठेक्कापछि मुख्य विज्ञ परिवर्तन गर्ने प्रवृत्ति (CV Bait-and-Switch) रोक्ने उपाय',
      question:
        'परामर्शदाता कम्पनीहरूले उच्च योग्यता भएका अनुभवी विज्ञको बायोडाटा (CV) पेश गरी QCBS प्रणालीबाट ठेक्का जित्ने र सम्झौता लगत्तै कनिष्ठ व्यक्तिलाई खटाउन खोज्ने विकृति छ । यसको कडा नियन्त्रण कार्यविधि बनाउनुहोस् ।',
      introduction:
        'सम्झौतापछि विज्ञ फेर्नु प्राविधिक मूल्याङ्कनको मर्मविपरीत र गुणस्तरीय परामर्श सेवामाथिको धोका हो ।',
      sections: [
        [
          '१. मूल्याङ्कन चरणमै सहमति पुष्टि र परिवर्तनमा कटौती',
          '**प्रत्यक्ष डिजिटल सहमति**: प्राविधिक मूल्याङ्कनकै बखत विज्ञको आधिकारिक इमेल वा ओटीपी (OTP) बाट वास्तविक संलग्नता पुष्टि गर्नुपर्छ ।',
          '**परिवर्तन बन्देज र शुल्क कटौती**: मृत्यु वा गम्भीर रोगबाहेक पहिलो ६ महिनामा विज्ञ फेर्न नपाइने र अपरिहार्य भए **समान वा उच्च अंकको विज्ञसहित १० प्रतिशत पारिश्रमिक कटौती** लागू गर्नुपर्छ ।',
        ],
        [
          '२. प्रतिवेदन र एकीकृत विज्ञ अभिलेख',
          'मासिक बिल पास गर्दा सम्झौतामा तोकिएकै विज्ञको **भौतिक प्रस्तुतीकरण र हस्ताक्षरित कार्यपत्र** अनिवार्य हुनुपर्छ ।',
          'एउटै विज्ञ एकैपटक तीनवटा सरकारी ठेक्कामा पूर्णकालीन देखिने विकृति रोक्न **PPMO साझा विज्ञ अभिलेख** सञ्चालन गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'ओटीपी सहमति, शुल्क कटौती र साझा विज्ञ अभिलेखले परामर्श खरिदमा नक्कली सीभीको दुरुपयोग अन्त्य गर्छ ।',
    },
    rubric: [
      ['Requires OTP expert consent during evaluation and bars early key-expert swaps', 'मूल्याङ्कनमै ओटीपी सहमति र सुरुवाती ६ महिना विज्ञ परिवर्तन रोक लगाएको'],
      ['Enforces 10% fee discounts and shared PPMO concurrent-assignment registries', '१०% शुल्क कटौती र साझा PPMO विज्ञ अभिलेख सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4278',
    subject: 'Local Asset & Revenue Management',
    marks: 5,
    sourceTitle: 'Local Government Operation Act 2074 — Municipal Properties & Haat Bazaars',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Transparent Lease Management & Revenue Auditing of Municipal Markets & Slaughterhouses',
      question:
        'Municipal shopping complexes, *Haat Bazaars*, and slaughterhouses often yield minimal public revenue because stalls remain sub-leased illegally by politically connected master contractors at 10x rates. Design a transparent lease governance reform.',
      introduction:
        'Middleman sub-leasing siphons urban commercial rents into private pockets while small vendors suffer extortion and poor sanitation.',
      sections: [
        [
          '1. Direct Vendor Contracting & Zero Sub-Leasing Clauses',
          '**Eliminate Middleman Collection Contractors**: Lease individual stalls directly to verified vendors/butchers via transparent public lottery or e-auction, prohibiting sub-letting under instant forfeiture.',
          '**Indexed Automatic Rent Escalation**: Build statutory 10% biennial rent escalation and transparent utility sub-metering directly into standard municipal lease deeds.',
        ],
        [
          '2. Digital QR Collection & Hygiene Compliance Linkages',
          'Collect daily *Haat Bazaar* or slaughter fees solely via **POS Handhelds Printing QR Receipts** tied directly to SuTRA—ending unaccounted cash coupon books.',
          'Condition **Annual Lease Renewal** on zero rent arrears and clean veterinary/sanitation inspection scores.',
        ],
      ],
      conclusion:
        'Direct stall leasing and digital POS fee collection maximize municipal non-tax income while liberating small traders from middlemen.',
    },
    ne: {
      title: 'नगरपालिकाका व्यापारिक सटर, हाटबजार र बधशालाको पारदर्शी भाडा व्यवस्थापन र राजस्व लेखापरीक्षण',
      question:
        'नगरपालिकाका व्यावसायिक भवन, हाटबजार र बधशाला राजनीतिक पहुँचका मुख्य ठेकेदारले सस्तोमा लिएर वास्तविक साना व्यापारीलाई १० गुणा महँगोमा उप-बहाल (Sub-lease) दिँदा नगरको आय न्यून छ । पारदर्शी भाडा सुधार ढाँचा बनाउनुहोस् ।',
      introduction:
        'बिचौलिया ठेक्का प्रथाले स्थानीय तहको गैरकर राजस्व मार्नुका साथै साना व्यवसायीमाथि अतिरिक्त भार र सरसफाइमा हेलचेक्र्याइँ निम्त्याउँछ ।',
      sections: [
        [
          '१. वास्तविक व्यवसायीसँग प्रत्यक्ष सम्झौता र उप-बहाल बन्देज',
          '**बिचौलिया ठेकेदार अन्त्य**: सार्वजनिक गोलाप्रथा वा ई-लिलामीबाट वास्तविक व्यापारी र मासु व्यवसायीलाई सीधै स्टल भाडामा दिई उप-बहाल पाइए तत्काल सम्झौता रद्द गर्ने सर्त राख्नुपर्छ ।',
          '**स्वचालित भाडा समायोजन**: प्रत्येक दुई वर्षमा १० प्रतिशत भाडा वृद्धि र छुट्टै विद्युत्–पानी मिटर सम्झौतामै उल्लेख गर्नुपर्छ ।',
        ],
        [
          '२. डिजिटल रसिद र सरसफाइ अनुपालन',
          'हाटबजार र बधशालाको दैनिक शुल्क रसिद ठेलीको सट्टा सूत्र (SuTRA) मा जोडिएको **ह्यान्डहेल्ड पीओएस मेसिन** बाट मात्र उठाउनुपर्छ ।',
          'बक्यौता शून्य र पशु–चिकित्सा सरसफाइ मापदण्ड पास भए मात्र वार्षिक नवीकरण गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'प्रत्यक्ष स्टल भाडा र डिजिटल शुल्क संकलनले बिचौलिया शोषण अन्त्य गरी नगरको गैरकर राजस्व उल्लेख्य बढाउँछ ।',
    },
    rubric: [
      ['Eliminates middleman master leases via direct vendor e-auctions and sub-lease bans', 'प्रत्यक्ष व्यवसायी सम्झौता र उप-बहाल खारेजी सर्त तोकेको'],
      ['Deploys SuTRA-linked handheld POS receipts and hygiene renewal gates', 'सूत्र-आबद्ध डिजिटल रसिद र सरसफाइ मापदण्ड जोडेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4279',
    subject: 'Infrastructure Contract Administration',
    marks: 10,
    sourceTitle: 'Public Procurement Act 2063 Sec. 6 & Infrastructure Readiness',
    sourcePath: FIN_PDF,
    en: {
      title: 'Preventing Contractor Claims for Idling Machinery via Pre-Tender Right-of-Way Clearance',
      question:
        'Roads, transmission lines, and bridges frequently stall after award due to unacquired private plots, pending forest tree felling, and unshifted NEA utility poles—triggering multimillion contractor claims for idling machinery and price escalation. Establish an ironclad pre-tender readiness gate.',
      introduction:
        'Awarding construction contracts before clearing physical sites turns public agencies into defaulters liable for contractor overhead claims.',
      sections: [
        [
          '1. Mandatory "Zero-Encumbrance" Pre-Tender Readiness Gate',
          '**Section 6 Readiness Certification**: Bar e-GP tender publication unless a multi-agency checklist certifies: (a) 80%+ Right-of-Way compensation deposited, (b) Forest Clearance/tree-marking finalized, and (c) NEA/drinking-water utility shifting funded.',
          '**Project Preparation Facility (PPF)**: Use separate preparatory budgets to finish land acquisition, IEE/EIA, and utility relocation *before* floating main civil works.',
        ],
        [
          '2. Sectional Handover Clauses & Delay Mitigation',
          'Include **Phased Site-Availability Schedules** in bidding documents specifying exact handover windows so contractors deploy equipment only to cleared chainages.',
          'Enforce **Concurrent Utility Shifting Agreements** assigning named focal officers at NEA and Forest offices with quarterly joint progress reviews.',
        ],
      ],
      conclusion:
        'Strict pre-tender site-readiness gates save billions in price escalation and spare infrastructure projects from years of stagnant litigation.',
    },
    ne: {
      title: 'बोलपत्रअगावै जग्गा र युटिलिटी क्लियरेन्स गरी निर्माण व्यवसायीको ‘आइडलिङ’ क्षतिपूर्ति दाबी रोक्ने पद्धति',
      question:
        'मुआब्जा वितरण, वन रुख कटान र विद्युत् पोल सार्ने काम नसकी ठेक्का लगाउँदा निर्माण कार्य रोकिने र ठेकेदारले मेसिनरी थन्किएको क्षतिपूर्ति तथा मूल्य समायोजन दाबी गर्ने समस्या छ । पूर्वतयारी कडाइको ढाँचा बनाउनुहोस् ।',
      introduction:
        'निर्माण स्थल खाली नगरी ठेक्का लगाउनु सार्वजनिक खरिद ऐनको दफा ६ विपरीत हुनुका साथै राज्यमाथि अनावश्यक दायित्व थुपार्ने मूल कारण हो ।',
      sections: [
        [
          '१. बोलपत्रअघिको अनिवार्य ‘बाधारहित पूर्वतयारी द्वार’',
          '**दफा ६ पूर्वतयारी प्रमाणपत्र**: कम्तीमा ८० प्रतिशत जग्गा मुआब्जा निकासा, वन कटान सहमति र विद्युत्–खानेपानी सार्ने बजेट सुनिश्चित नभएसम्म e-GP मा बोलपत्र प्रकाशन रोक्नुपर्छ ।',
          '**पृथक पूर्वतयारी कोष**: मुख्य निर्माण ठेक्काअघि नै जग्गा अधिग्रहण, वातावरणीय अध्ययन र पोल सार्ने काम छुट्टै कोषबाट सम्पन्न गर्नुपर्छ ।',
        ],
        [
          '२. खण्डगत हस्तान्तरण र अन्तर-निकाय समन्वय',
          'ठेक्का कागजातमा **चरणबद्ध कार्यस्थल उपलब्धता तालिका** राखी खाली भएको खण्डमा मात्र मेसिन परिचालन हुने स्पष्ट सर्त राख्नुपर्छ ।',
          'विद्युत् प्राधिकरण र वन कार्यालयका तोकिएका सम्पर्क अधिकारीसँग त्रैमासिक संयुक्त समीक्षा अनिवार्य गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'कठोर पूर्वतयारी प्रमाणपत्र लागू गर्दा आयोजनाको समयसीमा, गुणस्तर र राज्यको अर्बौँ मूल्यवृद्धि दायित्व जोगिन्छ ।',
    },
    rubric: [
      ['Enforces Section 6 zero-encumbrance readiness gates for land, forest, and utilities', 'दफा ६ बमोजिम जग्गा, वन र युटिलिटी पूर्वतयारी प्रमाण अनिवार्य गरेको'],
      ['Uses Project Preparation Facilities and phased handover schedules to avoid claims', 'पूर्वतयारी कोष र खण्डगत कार्यस्थल तालिकाबाट दाबी रोकेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4280',
    subject: 'ICT Procurement Governance',
    marks: 5,
    sourceTitle: 'Public Procurement Act Sec. 41 — Proprietary Software Renewals',
    sourcePath: FIN_PDF,
    en: {
      title: 'Governance & Cost Benchmarking for Patented Single-Source Enterprise Software Renewals',
      question:
        'Agencies using proprietary banking, immigration, or GIS software routinely face steep annual license renewal hikes via single-source Section 41 direct procurement without independent price benchmarking. Design an anti-lock-in renewal protocol.',
      introduction:
        'Unchecked proprietary AMC (Annual Maintenance Contract) renewals lock ministries into perpetual monopolistic fee escalation.',
      sections: [
        [
          '1. Pre-Purchase Total Lock-In Controls & Independent Benchmarking',
          '**Original OEM Global Price Verification**: Require direct OEM rate cards and regional government price benchmarks rather than opaque local reseller markups during Section 41 negotiations.',
          '**5-Year Capped Escalation Clauses**: Lock maximum annual AMC/license fee escalations (e.g., <=5% or USD CPI cap) inside the *initial* procurement contract before deployment.',
        ],
        [
          '2. Exit-Strategy & Open-Standards Roadmaps',
          'Mandate **Open Data Export Formats & Source-Code Escrow** in new software contracts so agencies never forfeit citizen databases upon vendor change.',
          'Require **Technical Lock-In Exit Audits** prior to approving any third consecutive single-source renewal exceeding Rs. 1 crore.',
        ],
      ],
      conclusion:
        'Upfront AMC caps, OEM price verification, and open-data exit plans protect public budgets from proprietary IT rent extraction.',
    },
    ne: {
      title: 'पेटेन्ट वा एकल-स्रोत सफ्टवेयर नवीकरणका लागि लागत बेन्चमार्किङ र भेन्डर लकिङ नियन्त्रण',
      question:
        'बैंकिङ, अध्यागमन वा जीआईएसमा स्वामित्वयुक्त सफ्टवेयर चलाउने सरकारी निकायले खरिद ऐनको दफा ४१ अनुसार सोझै नवीकरण गर्दा बर्सेनि अस्वाभाविक शुल्क वृद्धिको मार खेप्नुपरेको छ । लकिङ-निरोधक नवीकरण कार्यविधि बनाउनुहोस् ।',
      introduction:
        'सुरुवाती खरिदमै वार्षिक मर्मत शुल्क (AMC) र डाटा निकासको सर्त नराख्दा निकायहरू सफ्टवेयर कम्पनीको एकाधिकारमा फस्छन् ।',
      sections: [
        [
          '१. सुरुवाती बन्देज र मूल उत्पादक दर जाँच',
          '**मूल उत्पादक (OEM) मूल्य तुलना**: सोझै नवीकरण वार्तामा स्थानीय एजेन्टको मनोमानी मूल्य नमानी मूल उत्पादकको आधिकारिक दर र अन्य देशको सरकारी दरसँग तुलना गर्नुपर्छ ।',
          '**५-वर्षीय शुल्क वृद्धि सीमा**: सफ्टवेयर किन्ने पहिलो ठेक्कामै वार्षिक मर्मत शुल्क वृद्धि ५ प्रतिशत ननाघ्ने स्पष्ट सीमा लेखिनुपर्छ ।',
        ],
        [
          '२. खुला डाटा मापदण्ड र बहिर्गमन योजना',
          'नयाँ प्रणालीमा **ओपन डाटा फर्म्याट र सोर्स-कोड एस्क्रो** अनिवार्य गरी सफ्टवेयर फेर्दा नागरिक डाटा गुम्ने जोखिम हटाउनुपर्छ ।',
          'रु. १ करोडभन्दा माथिको लगातार तेस्रो सोझै नवीकरणअघि खुला प्रविधिमा सर्ने विकल्प परीक्षण गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'शुल्क वृद्धि सीमा, ओईएम मूल्य तुलना र खुला डाटा मापदण्डले सूचना प्रविधि खरिदमा एकाधिकार महँगी रोक्छ ।',
    },
    rubric: [
      ['Requires OEM rate cards and 5-year upfront AMC caps under Sec. 41 negotiations', 'दफा ४१ मा ओईएम दर तुलना र ५-वर्षे शुल्क वृद्धि सीमा राखेको'],
      ['Mandates open data export formats, source escrow, and third-renewal exit audits', 'खुला डाटा, सोर्स-कोड एस्क्रो र तेस्रो नवीकरणपूर्व बहिर्गमन जाँच तोकेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4281',
    subject: 'Sustainable Public Procurement',
    marks: 5,
    sourceTitle: 'Public Procurement Act & Environment Protection Act 2076 — GPP',
    sourcePath: FIN_PDF,
    en: {
      title: 'Operationalizing Green Public Procurement (GPP) Weighted Technical Scoring Criteria',
      question:
        'Public agencies buy huge volumes of paper, ICT hardware, furniture, and vehicles, yet lowest-price evaluation ignores recyclability, low-emission engines, and e-waste take-back. Propose a practical Green Public Procurement (GPP) scoring matrix.',
      introduction:
        'Leveraging public purchasing power accelerates Nepal’s green transition without distorting fair competition.',
      sections: [
        [
          '1. Quantifiable Technical Pass/Score Green Thresholds',
          '**Mandatory Minimum Eco-Specs**: Require Energy Star/EPEAT Gold ratings for office computers, FSC-certified or recycled-content paper, Euro-V/electric fleet options, and zero-mercury LED lighting.',
          '**Weighted Life-Cycle & Carbon Points (10%–15%)**: In Quality-and-Cost evaluations, award transparent bonus points for verified lower kWh/emissions and biodegradable packaging rather than subjective labels.',
        ],
        [
          '2. Extended Producer Responsibility (EPR) Clauses',
          'Mandate **E-Waste & Battery Take-Back Guarantees** requiring ICT/EV suppliers to collect obsolete batteries and hardware safely at end-of-life.',
          'Pilot **Joint Centralized Green Framework Contracts** through PPMO so small *Palikas* access eco-certified supplies at bulk discounts.',
        ],
      ],
      conclusion:
        'Verifiable eco-certification specs and EPR take-back clauses make public procurement a catalyst for Nepal’s net-zero commitments.',
    },
    ne: {
      title: 'हरित सार्वजनिक खरिद (Green Public Procurement) को भारित प्राविधिक मूल्याङ्कन मापदण्ड',
      question:
        'सरकारी निकायले ठूलो परिमाणमा कागज, कम्प्युटर, फर्निचर र सवारीसाधन किन्दा न्यूनतम मूल्यले मात्र प्रदूषण र ई-वेस्ट बढाउने वस्तु छनोट हुने गरेको छ । व्यवहारिक हरित खरिद मूल्याङ्कन ढाँचा बनाउनुहोस् ।',
      introduction:
        'राज्यको विशाल खरिद शक्तिलाई हरित मापदण्डसँग जोड्दा वातावरण संरक्षण र दीर्घकालीन ऊर्जा बचत दुवै हासिल हुन्छ ।',
      sections: [
        [
          '१. मापनयोग्य हरित योग्यता र भारित अङ्क',
          '**न्यूनतम वातावरण मापदण्ड**: कार्यालयका कम्प्युटरमा इनर्जी स्टार, पुनर्चक्रित वा प्रमाणित कागज, विद्युतीय/युरो-५ सवारी र पारा-रहित एलईडी बत्ती अनिवार्य गर्नुपर्छ ।',
          '**वस्तुगत अङ्कभार (१०–१५%)**: गुणस्तर तथा लागत विधिमा कम ऊर्जा खपत र जैविक प्याकेजिङ प्रमाणित गर्ने बोलपत्रलाई पारदर्शी प्राविधिक अङ्क प्रदान गर्नुपर्छ ।',
        ],
        [
          '२. उत्पादक जिम्मेवारी र साझा फ्रेमवर्क ठेक्का',
          'कम्प्युटर र ब्याट्रीको म्याद सकिएपछि आपूर्तिकर्ताले नै सुरक्षित संकलन गर्ने **ई-वेस्ट फिर्ता (EPR) सर्त** ठेक्कामा राख्नुपर्छ ।',
          'स्थानीय तहलाई समेत सस्तोमा हरित सामग्री उपलब्ध गराउन PPMO बाट केन्द्रीकृत हरित फ्रेमवर्क सम्झौता गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'प्रमाणित वातावरण मापदण्ड र ई-वेस्ट फिर्ता सर्तले सरकारी खरिदलाई नेपालको शून्य-कार्बन लक्ष्यको संवाहक बनाउँछ ।',
    },
    rubric: [
      ['Converts environmental goals into verifiable Energy Star/Euro-V weighted criteria', 'इनर्जी स्टार र युरो-५ मापदण्डमा आधारित भारित अङ्क देखाएको'],
      ['Integrates EPR battery/e-waste take-back rules and bulk green framework contracts', 'ई-वेस्ट फिर्ता सर्त र केन्द्रीकृत हरित फ्रेमवर्क ठेक्का समेटेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4282',
    subject: 'Forest Royalty & Fiscal Federalism',
    marks: 5,
    sourceTitle: 'Inter-Governmental Fiscal Management Act 2074 & Forest Act 2076',
    sourcePath: FIN_PDF,
    en: {
      title: 'Auditing Community Forestry 10% Timber & Non-Timber Product Royalty Collections',
      question:
        'Divisional Forest Offices and Community Forest User Groups (CFUGs) frequently under-report commercial *Sal/Khair* timber auctions and non-timber herb (*Jaributi*) sales, eroding the statutory 10% federal/provincial/local royalty pool. Design an audit trail.',
      introduction:
        'Cash auction settlements and unlinked release permits leave millions in statutory forest royalties uncollected or delayed.',
      sections: [
        [
          '1. Digital Timber Tagging & Transit-Permit Integration',
          '**QR Hammer-Mark & Chhodpurji Synchronization**: Assign unique barcode tags to every felled *Sal* log in the CFUG depot, generating electronic transit passes (*Chhodpurji*) only after automatic 10% royalty deposit via TSA/SuTRA vouchers.',
          '**Cross-Check Sawmill & *Jaributi* Excise Receipts**: Reconcile forest release volumes against VAT purchase logs of regional sawmills and herb exporters.',
        ],
        [
          '2. Auditing CFUG Reserve Reinvestment Rules',
          'Audit CFUG statutory spending splits (25% forest conservation, 35% pro-poor livelihood) jointly via local audit committees to prevent elite capture of community timber surpluses.',
        ],
      ],
      conclusion:
        'Linking electronic *Chhodpurji* transit permits directly to treasury royalty deposits seals forest revenue leaks.',
    },
    ne: {
      title: 'सामुदायिक वनको काठ र जडीबुटी बिक्रीबाट प्राप्त हुने १० प्रतिशत रोयल्टी संकलनको लेखापरीक्षण',
      question:
        'सामुदायिक वन र डिभिजन वन कार्यालयमा साल/खयर काठ लिलामी र जडीबुटी निकासीको यथार्थ परिमाण नखुल्दा राज्यले पाउने रोयल्टी र कर चुहावट हुने गरेको छ । भरपर्दो लेखापरीक्षण र नियन्त्रण प्रणाली बनाउनुहोस् ।',
      introduction:
        'नगद लिलामी र कागजी छोडपुर्जी प्रणालीले बहुमूल्य वन पैदावारको वास्तविक मूल्य र रोयल्टी रकम अदृश्य राख्ने जोखिम हुन्छ ।',
      sections: [
        [
          '१. डिजिटल टाँचा र छोडपुर्जी-राजस्व आबद्धता',
          '**बारकोड टाँचा र ई-छोडपुर्जी**: डिपोमा संकलित प्रत्येक गोलिया काठमा बारकोड ट्याग लगाई १० प्रतिशत रोयल्टी र कर सरकारी खातामा जम्मा भएको भौचर प्रविष्ट भएपछि मात्र ई-छोडपुर्जी जारी हुने व्यवस्था गर्नुपर्छ ।',
          '**स-मिल र निर्यात मिलान**: वन कार्यालयको निकासी परिमाणलाई क्षेत्रीय स-मिल र जडीबुटी निर्यातकर्ताको भ्याट खरिद खातासँग भिडाउनुपर्छ ।',
        ],
        [
          '२. सामुदायिक वन खर्च अनुपात परीक्षण',
          'सामुदायिक वनको कुल आयमध्ये २५ प्रतिशत वन विकास र ३५ प्रतिशत गरिबमुखी कार्यक्रममा खर्च भए/नभएको स्थानीय लेखापरीक्षणबाट अनिवार्य पुष्टि गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'ई-छोडपुर्जीलाई सरकारी राजस्व भौचरसँग आबद्ध गर्दा वन रोयल्टी चुहावट रोकिई तीनै तहको राजस्व वृद्धि हुन्छ ।',
    },
    rubric: [
      ['Links barcode timber Chhodpurji issuance directly to treasury 10% royalty deposits', 'बारकोड टाँचा र ई-छोडपुर्जीलाई रोयल्टी भौचरसँग आबद्ध गरेको'],
      ['Cross-audits sawmill VAT receipts and statutory CFUG 25:35 reinvestment splits', 'स-मिल भ्याट खाता र सामुदायिक वन खर्च अनुपात जाँचेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4283',
    subject: 'Emergency Procurement & Supply Chain',
    marks: 5,
    sourceTitle: 'Public Procurement Rules & Black-Marketing Prevention Act 2032',
    sourcePath: FIN_PDF,
    en: {
      title: 'Controlling Price Gouging in Spot Fuel & Lubricant Purchases During Supply Blockades',
      question:
        'During highway landslides or border disruptions, district administration and security offices must buy fuel and lubricants locally outside regular quotas, where speculative pump markups surge rapidly. Design an abuse-proof emergency fuel purchasing SOP.',
      introduction:
        'Unregulated cash coupons during shortages risk both black-market price gouging and phantom vehicle refueling.',
      sections: [
        [
          '1. NOC Price Pegging & Bulk Ration Cards',
          '**Strict Nepal Oil Corporation Retail Peg**: Mandate that emergency spot-purchase bills cannot exceed NOC’s published regional retail ceiling plus verified government transport mileage costs.',
          '**Priority Fleet Quota Vouchers**: Issue serialized CDO/District Emergency coupons strictly tied to license-plate numbers, odometer readings, and emergency duty logs (ambulances, dozers, police patrols).',
        ],
        [
          '2. Strategic Buffer Stock & Audit Reconciliation',
          'Maintain **Sealed 15-Day District Reserve Tanks** rotated monthly with nearby NOC depots to prevent panic spot-buying altogether.',
          'Cross-audit **Odometer Logs vs Liters Dispensed** within 7 days after road reopening to uncover fake emergency coupons.',
        ],
      ],
      conclusion:
        'NOC-pegged rates, odometer-linked coupons, and 15-day buffer reserves prevent blockade profiteering while sustaining vital relief fleets.',
    },
    ne: {
      title: 'नाकाबन्दी वा पहिरोको समयमा इन्धन तथा लुब्रिकेन्टको आकस्मिक खरिदमा कालोबजारी नियन्त्रण कार्यविधि',
      question:
        'राजमार्ग अवरुद्ध हुँदा सुरक्षा निकाय र डोजरका लागि स्थानीय पम्पबाट आकस्मिक इन्धन किन्नुपर्ने बाध्यतामा कृत्रिम मूल्यवृद्धि र नक्कली कुपनको जोखिम बढ्छ । दुरुपयोगरहित आकस्मिक इन्धन खरिद कार्यविधि बनाउनुहोस् ।',
      introduction:
        'संकटका बेला मनपरी नगद दरमा इन्धन किन्दा कालोबजारीलाई प्रश्रय मिल्ने र सवारीसाधनमा नहाली तेल हिनामिना हुने खतरा हुन्छ ।',
      sections: [
        [
          '१. आयल निगम दरमा सीमा र सवारी-केन्द्रित कुपन',
          '**निगमको खुद्रा मूल्य सीमा**: आकस्मिक खरिदमा समेत नेपाल आयल निगमले तोकेको क्षेत्रीय खुद्रा दरभन्दा बढी मूल्य भुक्तानी गर्न नपाइने कानुनी सीमा लागू गर्नुपर्छ ।',
          '**नम्बर प्लेट र किलोमिटर कुपन**: एम्बुलेन्स, डोजर र गस्ती सवारीको दर्ता नम्बर र किलोमिटर रिडिङ उल्लेख गरिएका क्रमिक कुपन मात्र मान्य गर्नुपर्छ ।',
        ],
        [
          '२. जिल्लास्तरीय जगेडा भण्डार र मिलान',
          'संकट टार्न नजिकको निगम डिपोसँगको समन्वयमा **१५ दिनका लागि सिलबन्दी इन्धन जगेडा** चक्रीय रूपमा राख्नुपर्छ ।',
          'सडक खुलेको ७ दिनभित्र खपत भएको इन्धन र सवारी गुडेको दूरीको आन्तरिक लेखापरीक्षण गरी नक्कली कुपन कारबाही गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'मूल्य सीमा, किलोमिटर आधारित कुपन र १५-दिने जगेडा भण्डारले विपद्कालीन इन्धन खरिदलाई मितव्ययी र पारदर्शी राख्छ ।',
    },
    rubric: [
      ['Pegs emergency fuel rates strictly to NOC retail ceilings plus verified haulage', 'निगम खुद्रा दर सीमा र सवारी-केन्द्रित कुपन प्रणाली बनाएको'],
      ['Combines 15-day district reserve tanks with post-blockade odometer audits', '१५-दिने जगेडा भण्डार र किलोमिटर मिलान लेखापरीक्षण सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4284',
    subject: 'Domestic Industry & Procurement Policy',
    marks: 5,
    sourceTitle: 'Public Procurement Act 2063 Sec. 14(8) & Rules — Domestic Preference',
    sourcePath: FIN_PDF,
    en: {
      title: 'Enforcing the 15% Domestic Goods Preference Margin Without Inflating Substandard Imports',
      question:
        'Under the PPA, Nepali-manufactured goods qualify for up to a 15% price preference over foreign bids, yet shell traders sometimes re-package imported Chinese/Indian pipes, transformers, or uniforms as "Made in Nepal". How should committees verify genuine domestic value addition?',
      introduction:
        'Fake "Make-in-Nepal" relabeling defrauds both the treasury (paying 15% higher price) and genuine domestic manufacturers.',
      sections: [
        [
          '1. Factory Value-Addition & Raw Material Verification',
          '**Mandatory Industrial Registration & Value-Add Certificate**: Require Department of Industry verification showing minimum 30%–40% local manufacturing value addition alongside active VAT-registered factory electricity/labor bills.',
          '**Physical Plant & Machinery Inspection**: Prior to awarding high-value transformer, HDPE pipe, or medicine contracts under domestic preference, conduct unannounced factory floor visits matching serial numbers to active production lines.',
        ],
        [
          '2. Mandatory NS Quality Parity',
          'Grant the 15% margin *only* after goods pass **Nepal Standard (NS)** or equivalent lab testing—never using domestic preference to excuse defective output.',
        ],
      ],
      conclusion:
        'Industrial value-addition audits and factory-floor inspections ensure the 15% margin builds genuine domestic industry rather than relabeling importers.',
    },
    ne: {
      title: 'स्वदेशी वस्तुमा १५ प्रतिशत मूल्य प्राथमिकता लागू गर्दा नक्कली ‘मेड इन नेपाल’ रि-प्याकेजिङ रोक्ने विधि',
      question:
        'सार्वजनिक खरिदमा स्वदेशी उत्पादनलाई १५ प्रतिशतसम्म महँगो भए पनि प्राथमिकता दिने प्रावधानको दुरुपयोग गरी विदेशी पाइप, ट्रान्सफर्मर वा पोशाकमा स्वदेशी ट्याग लगाएर बेच्ने जोखिम छ । वास्तविक स्वदेशी मूल्य अभिवृद्धि कसरी जाँच्ने ?',
      introduction:
        'आयातित सामानमा स्वदेशी लेबल टाँसेर १५ प्रतिशत बढी मूल्य लिनु राज्यकोषको दोहन र वास्तविक स्वदेशी उद्योगप्रतिको अन्याय हो ।',
      sections: [
        [
          '१. कारखाना निरीक्षण र मूल्य अभिवृद्धि प्रमाण',
          '**न्यूनतम स्थानीय मूल्य अभिवृद्धि प्रमाणपत्र**: उद्योग विभाग वा आधिकारिक निकायबाट कम्तीमा ३०–४० प्रतिशत स्वदेशी मूल्य अभिवृद्धि भएको र कारखानाको सक्रिय विद्युत्–श्रम बिल जाँच गर्नुपर्छ ।',
          '**आकस्मिक कारखाना भ्रमण**: ट्रान्सफर्मर, एचडीपीई पाइप वा औषधिको ठूलो ठेक्का दिनुअघि उत्पादन मेसिन र भन्सारबाट भित्रिएको कच्चा पदार्थको अनुपात स्थलगत हेर्नुपर्छ ।',
        ],
        [
          '२. नेपाल गुणस्तर (NS) समानता सर्त',
          '१५ प्रतिशत प्राथमिकता प्राप्त गर्न गुणस्तरमा कुनै छुट नदिई **नेपाल गुणस्तर वा समकक्षी प्रयोगशाला परीक्षण** शतप्रतिशत पास हुनुपर्ने सर्त कडाइ गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'कारखानाको वास्तविक उत्पादन जाँच र गुणस्तर सर्तले १५ प्रतिशत प्राथमिकता नीतिलाई वास्तविक औद्योगिकीकरणमा केन्द्रित गर्छ ।',
    },
    rubric: [
      ['Requires 30%–40% value-addition certificates, active factory bills, and floor visits', '३०–४०% मूल्य अभिवृद्धि प्रमाण र कारखाना स्थलगत निरीक्षण तोकेको'],
      ['Maintains strict Nepal Standard (NS) quality parity before granting the 15% margin', '१५% प्राथमिकताअघि अनिवार्य नेपाल गुणस्तर (NS) समानता राखेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4285',
    subject: 'Customs Valuation Governance',
    marks: 5,
    sourceTitle: 'Customs Act 2064 Sec. 13 & WTO Customs Valuation Agreement',
    sourcePath: FIN_PDF,
    en: {
      title: 'Periodic Market-Price Calibration of ASYCUDA Customs Valuation Reference Databases',
      question:
        'Importers complain of arbitrary minimum reference pricing when actual global commodity costs fall, while under-invoicing still persists for consumer electronics and garments. Design a transparent, WTO-compliant reference database calibration workflow.',
      introduction:
        'Outdated reference prices distort trade fairness—overtaxing honest L/C importers while failing to catch sophisticated under-invoicing.',
      sections: [
        [
          '1. Transaction-Value Primacy & Automated Price Triggers',
          '**Honor Verified L/C & Banking Settlement Trails**: Accept transaction value under WTO rules whenever verified banking L/C/TT trails match international supplier invoices and port manifests.',
          '**Quarterly Global Commodity Indexing**: Update ASYCUDA risk-benchmark bands quarterly using global freight indices, OEM retail prices, and Chamber of Commerce input—avoiding rigid punitive overrides.',
        ],
        [
          '2. Post-Clearance Audit (PCA) Over Border Gridlock',
          'Shift complex under-invoicing investigations from border lanes to **Post-Clearance Audits** cross-checking customs import declarations against domestic VAT sales prices and foreign bank transfers.',
        ],
      ],
      conclusion:
        'Dynamic global-indexed reference bands paired with bank-verified transaction primacy speed up trade while targeting genuine under-invoicing.',
    },
    ne: {
      title: 'भन्सार मूल्याङ्कन सन्दर्भ पुस्तिका (ASYCUDA Database) को आवधिक बजार-मूल्य अद्यावधिक प्रणाली',
      question:
        'विश्व बजारमा वस्तुको मूल्य घट्दासमेत पुरानै सन्दर्भ मूल्यका आधारमा भन्सार लगाइने तर कपडा र इलेक्ट्रोनिक्समा न्यून बीजकीकरण कायमै रहने द्वैध समस्या छ । डब्लुटीओ सम्मत पारदर्शी मूल्याङ्कन अद्यावधिक प्रणाली बनाउनुहोस् ।',
      introduction:
        'अद्यावधिक नभएको सन्दर्भ मूल्यले इमानदार प्रतीतपत्र (L/C) आयातकर्तालाई मर्का पार्छ भने चलाख न्यून बीजकीकरणकर्तालाई रोक्न सक्दैन ।',
      sections: [
        [
          '१. कारोबार मूल्यको प्राथमिकता र त्रैमासिक सूचकाङ्क',
          '**बैंकिङ कारोबार मूल्यको सम्मान**: प्रतीतपत्र (L/C) वा बैंक टीटीबाट वास्तविक भुक्तानी प्रमाणित हुने इमानदार आयातमा डब्लुटीओ नियमअनुसार वास्तविक कारोबार मूल्यलाई प्राथमिकता दिनुपर्छ ।',
          '**अन्तर्राष्ट्रिय मूल्य अद्यावधिक**: आशिकुडाको जोखिम सूचक मूल्यलाई हरेक तीन महिनामा अन्तर्राष्ट्रिय उत्पादक मूल्य र ढुवानी दरअनुसार वैज्ञानिक परिमार्जन गर्नुपर्छ ।',
        ],
        [
          '२. नाका अवरोधको सट्टा जाँचपासपछिको परीक्षण (PCA)',
          'न्यून बीजकीकरणको शंकामा नाकामा ट्रक रोक्नुको सट्टा **जाँचपासपछिको लेखापरीक्षण (Post-Clearance Audit)** बाट आन्तरिक भ्याट बिक्री दर र बैंक भुक्तानी भिडाएर कारबाही गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'त्रैमासिक बजार अद्यावधिक र जाँचपासपछिको लेखापरीक्षणले व्यापार सहजीकरण र भन्सार राजस्व सुरक्षा दुवै सुनिश्चित गर्छ ।',
    },
    rubric: [
      ['Honors WTO transaction value for bank L/C imports alongside quarterly reference updates', 'बैंकिङ एलसी कारोबार मूल्यको सम्मान र त्रैमासिक सूचकाङ्क अद्यावधिक देखाएको'],
      ['Shifts under-invoicing probes from border bottlenecks to Post-Clearance Audits', 'नाका जाम हटाई जाँचपासपछिको परीक्षण (PCA) रणनीति सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4286',
    subject: 'VAT Refund Administration',
    marks: 5,
    sourceTitle: 'Value Added Tax Act 2052 Sec. 24–25 & Diplomatic/Project Exemptions',
    sourcePath: FIN_PDF,
    en: {
      title: 'Streamlining Diplomatic Mission & Hydro EPC Contractor VAT Refund Audits',
      question:
        'Embassies, UN missions, and tax-exempt hydropower EPC projects suffer months-long VAT refund delays while fraudulent non-project personal bills occasionally slip into refund claims. Design a fast, verifiable VAT refund workflow.',
      introduction:
        'Delayed statutory refunds damage diplomatic goodwill and project cashflows, whereas blind approvals invite fake invoice leakage.',
      sections: [
        [
          '1. Pre-Approved Project BOQ & Diplomatic Whitelist Filters',
          '**Digital Master-List Gatekeeping**: Link IRD’s refund portal directly to DoED/MOF master project lists and MOFA diplomatic registries so eligible PANs and approved construction goods categories validate automatically.',
          '**CBMS Invoice Auto-Matching**: Process refunds only on e-invoices verified inside IRD’s Central Billing Monitoring System—blocking handwritten paper bills and excluded luxury items.',
        ],
        [
          '2. 30-Day Statutory Refund Disbursement SLA',
          'Disburse verified VAT refunds directly via **TSA Electronic Transfer within 30 Days**, shifting non-disputed diplomatic claims to fast-track automated risk queues.',
        ],
      ],
      conclusion:
        'Digital master-lists and CBMS invoice auto-matching eliminate fraudulent claims while delivering 30-day statutory VAT refunds.',
    },
    ne: {
      title: 'कूटनीतिक नियोग र जलविद्युत् इपिसी (EPC) ठेकेदारको भ्याट फिर्ता (VAT Refund) लेखापरीक्षण सहजीकरण',
      question:
        'दूतावास, संयुक्त राष्ट्रसंघीय निकाय र कर छुट प्राप्त जलविद्युत् आयोजनाका भ्याट फिर्ता आवेदन महिनौँ अड्किने तर कतिपयमा आयोजनाबाहिरका निजी बिलसमेत मिसिने जोखिम छ । छिटो र सुरक्षित भ्याट फिर्ता कार्यविधि बनाउनुहोस् ।',
      introduction:
        'समयमै भ्याट फिर्ता नहुँदा कूटनीतिक छवि र आयोजनाको नगद प्रवाह बिग्रन्छ भने अपूर्ण जाँचले अनधिकृत दाबी पारित हुने जोखिम हुन्छ ।',
      sections: [
        [
          '१. स्वीकृत मास्टर-लिस्ट र सीबीएमएस (CBMS) मिलान',
          '**प्रणालीगत मास्टर-लिस्ट आबद्धता**: ऊर्जा विभाग र अर्थ मन्त्रालयबाट स्वीकृत आयोजना सामग्रीको सूची तथा परराष्ट्रको कूटनीतिक प्यान नम्बरलाई सीधै भ्याट फिर्ता पोर्टलमा जोड्नुपर्छ ।',
          '**ई-बिलिङ स्वतः रुजु**: आन्तरिक राजस्वको केन्द्रीय बिलिङ प्रणालीमा प्रविष्ट भएका वास्तविक कर बीजक मात्र फिर्ताका लागि स्वतः योग्य मानिनुपर्छ ।',
        ],
        [
          '२. ३०-दिने भुक्तानी समयसीमा',
          'प्रणालीबाट स्वतः रुजु भएका निर्विवादित दाबीलाई **३० दिनभित्र एकल खाता कोष (TSA) बाट विद्युतीय भुक्तानी** गर्ने बाध्यकारी समयसीमा लागू गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'मास्टर-लिस्ट र डिजिटल बिलिङ मिलानले फर्जी दाबी रोक्दै ३० दिनमै सम्मानजनक भ्याट फिर्ता सम्भव बनाउँछ ।',
    },
    rubric: [
      ['Syncs MOFA/DoED master lists with CBMS e-invoice auto-matching inside IRD portals', 'मास्टर-लिस्ट र सीबीएमएस ई-बिलिङ स्वतः रुजु प्रणाली देखाएको'],
      ['Enforces 30-day TSA electronic VAT refund SLAs for clean verified claims', 'प्रमाणित दाबीमा ३०-दिने विद्युतीय भ्याट फिर्ता समयसीमा तोकेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4287',
    subject: 'Anti-Cartel Procurement Analytics',
    marks: 5,
    sourceTitle: 'Public Procurement Monitoring Office (PPMO) e-GP Red-Flag Rules',
    sourcePath: CORR_PDF,
    en: {
      title: 'Detecting Bid Rotation via Geographic & Lot-Splitting Tender Package Analytics',
      question:
        'A tight ring of five contractors in a province consistently wins alternating road contracts—never bidding aggressively against one another across adjacent districts. How can PPMO and oversight agencies detect and prosecute bid rotation using e-GP data?',
      introduction:
        'Bid-rotation cartels maintain multiple apparently competing bidders on paper while taking turns winning full-estimate contracts.',
      sections: [
        [
          '1. e-GP Algorithmic Collusion Indicators',
          '**Metadata & Bid-Spread Signatures**: Flag bids submitted from identical IP/MAC addresses, sharing common typo phrases in BOQs, or showing a constant mathematical gap (e.g., cover bids exactly 2.5% above the designated winner).',
          '**Win-Loss Turn-Taking Matrices**: Track geographic lot patterns over 24 months to detect firms winning consecutive packages in strict rotation without genuine cross-underbidding.',
        ],
        [
          '2. Enforcement & Leniency Whistleblower Incentives',
          'Refer statistical cartel clusters jointly to **Competition Promotion & Market Protection Board and CIAA** for multi-year debarment.',
          'Introduce **Cartel Leniency Reductions** (halving blacklisting duration for the first cartel insider furnishing chat/agreement evidence).',
        ],
      ],
      conclusion:
        'Automated e-GP IP/bid-spread forensics paired with insider leniency provisions crack silent regional bid-rotation rings.',
    },
    ne: {
      title: 'भौगोलिक र प्याकेजगत बोलपत्र डाटा विश्लेषणबाट पालैपालो ठेक्का पार्ने (Bid Rotation) कार्टेल पहिचान',
      question:
        'एउटा प्रदेशका पाँच निर्माण व्यवसायीको समूहले छिमेकी जिल्लाका ठेक्कामा कहिल्यै एक-अर्काको मूल्य नकाटी पालैपालो ठेक्का जित्ने गरेका छन् । e-GP तथ्याङ्क विश्लेषणबाट यस्तो कार्टेल कसरी पत्ता लगाई कारबाही गर्ने ?',
      introduction:
        'पालैपालो ठेक्का बाँड्ने सिन्डिकेटले कागजमा प्रतिस्पर्धा देखाए पनि राज्यलाई सधैँ अनुमानित लागत बराबरको महँगो मूल्य तिराउँछ ।',
      sections: [
        [
          '१. e-GP एल्गोरिदमिक मिलेमतो सूचक',
          '**मेटाडाटा र दर अन्तर विश्लेषण**: एउटै आईपी ठेगानाबाट अपलोड भएका, दररेटमा एउटै गणितीय अन्तर (जस्तै: डमी बोलपत्र ठीक २.५% माथि) भएका र समान त्रुटि दोहोरिएका बोलपत्र पहिचान गर्नुपर्छ ।',
          '**पालैपालो जित्ने म्याट्रिक्स**: २४ महिनाको ठेक्का इतिहास विश्लेषण गरी एउटै समूहले क्षेत्र बाँडेर आलोपालो ठेक्का लिने नमुना पत्ता लगाउनुपर्छ ।',
        ],
        [
          '२. कानुनी कारबाही र क्षमादान प्रोत्साहन',
          'तथ्याङ्कगत कार्टेल प्रमाणित भएका समूहलाई **प्रतिस्पर्धा बोर्ड र अख्तियार** मा पठाई बहुवर्षीय कालोसूचीमा राख्नुपर्छ ।',
          'कार्टेलको प्रमाणसहित पहिलो पटक भण्डाफोर गर्ने सदस्यलाई कालोसूची अवधि घटाउने **सहयोगी क्षमादान (Leniency)** नीति लागू गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'डिजिटल मेटाडाटा विश्लेषण र आन्तरिक साक्षी क्षमादान नीतिले गोप्य बोलपत्र सिन्डिकेट तोड्न निर्णायक भूमिका खेल्छ ।',
    },
    rubric: [
      ['Identifies IP/MAC metadata clusters, fixed bid-spread patterns, and win rotation matrices', 'आईपी मेटाडाटा, निश्चित दर अन्तर र आलोपालो जित्ने म्याट्रिक्स देखाएको'],
      ['Combines Competition Board/CIAA referrals with insider cartel leniency incentives', 'प्रतिस्पर्धा बोर्ड प्रेषण र साक्षी क्षमादान (Leniency) नीति सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4288',
    subject: 'Sectoral Tax Audit Sampling',
    marks: 5,
    sourceTitle: 'Income Tax Act 2058 & IRD Risk-Based Audit Criteria',
    sourcePath: FIN_PDF,
    en: {
      title: 'Risk-Based Tax Audit Sampling for Large Hospitality, Casino & Trekking Operators',
      question:
        'Casinos, trekking agencies, and adventure-tour operators handle high foreign-currency cash volumes and complex agency commissions, yet unfocused random tax audits waste inspector capacity. Design a targeted risk-scoring audit model.',
      introduction:
        'Smart risk-based sampling concentrates scarce forensic audit hours onto entities displaying widest gaps between physical activity and declared tax.',
      sections: [
        [
          '1. Sector-Specific Physical Proxy Risk Indicators',
          '**TIMS/Permit vs Turnover Parity**: Match trekking agency TIMS cards and restricted-area permit headcounts against declared foreign-exchange bank credits and VAT revenues.',
          '**Casino Chip, Royalty & Win-Margin Telemetry**: Benchmark declared gaming drop-to-win hold percentages against regional casino norms and cross-check high-value player TDS winnings.',
        ],
        [
          '2. Automated Audit Case Selection',
          'Assign weighted scores in IRD’s Risk Engine to trigger **Full Forensic Audits** solely on the top 10% highest-variance taxpayers, shielding compliant operators from harassment.',
        ],
      ],
      conclusion:
        'Matching tourism permits and casino hold ratios with bank FX records focuses audits accurately on high-evasion entities.',
    },
    ne: {
      title: 'ठूला होटल, क्यासिनो र ट्रेकिङ एजेन्सीका लागि जोखिम-आधारित कर परीक्षण (Risk-Based Audit) नमुना छनोट',
      question:
        'क्यासिनो र ट्रेकिङ कम्पनीमा विदेशी मुद्राको नगद कारोबार र कमिसन जटिल हुने हुँदा हचुवाका भरमा गरिने कर परीक्षण निष्प्रभावी भएको छ । लक्षित जोखिम-आधारित कर परीक्षण मोडेल बनाउनुहोस् ।',
      introduction:
        'सीमित कर परीक्षक जनशक्तिलाई भौतिक गतिविधि र घोषित करबीच ठूलो अन्तर देखिएका उच्च जोखिमयुक्त करदातामा मात्र केन्द्रित गर्नुपर्छ ।',
      sections: [
        [
          '१. क्षेत्रगत भौतिक सूचकसँग कर मिलान',
          '**ट्रेकिङ अनुमति र आम्दानी मिलान**: पर्यटन विभाग र बोर्डबाट जारी टिम्स (TIMS) तथा निषेधित क्षेत्र पदयात्रा अनुमतिको संख्यालाई एजेन्सीको विदेशी मुद्रा बैंक दाखिला र घोषित बिक्रीसँग भिडाउनुपर्छ ।',
          '**क्यासिनो रोयल्टी र विनिङ कर**: क्यासिनोको घोषित चिप कारोबारलाई क्षेत्रीय औसत नाफा अनुपात र विजेताको आकस्मिक लाभकर (TDS) विवरणसँग दाँज्नुपर्छ ।',
        ],
        [
          '२. स्वचालित उच्च-जोखिम फाइल छनोट',
          'सफ्टवेयरबाट भारित जोखिम अङ्क गणना गरी शीर्ष १० प्रतिशत **अस्वाभाविक अन्तर भएका करदाताको मात्र पूर्ण कर परीक्षण** गर्दा इमानदार व्यवसायीले अनावश्यक झन्झट पाउँदैनन् ।',
        ],
      ],
      conclusion:
        'पर्यटन अनुमति र बैंकिङ विदेशी मुद्रासँग जोडिएको जोखिम छनोट प्रणालीले कर प्रशासनको दक्षता र कर संकलन दुवै बढाउँछ ।',
    },
    rubric: [
      ['Matches TIMS trekking permits and casino hold ratios against declared FX revenues', 'टिम्स अनुमति र क्यासिनो अनुपातलाई विदेशी मुद्रा आयसँग भिडाएको'],
      ['Targets forensic audits selectively on top 10% highest-variance risk scores', 'उच्च जोखिम अन्तर भएका शीर्ष १०% करदातामा परीक्षण केन्द्रित गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4289',
    subject: 'Local Advertising Tax Governance',
    marks: 5,
    sourceTitle: 'Local Government Operation Act 2074 — Advertisement Tax',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Creating Digital Registries & GIS Fee Billing for Municipal Advertising Hoardings',
      question:
        'Urban municipalities lose millions in advertisement tax from unregulated rooftop billboards, digital LED screens, and shopfront flex-boards while visual clutter threatens road safety. Design a GIS-backed municipal hoarding governance system.',
      introduction:
        'Manual street-counting misses prime high-rise billboards and enables negotiated waivers between inspectors and outdoor media agencies.',
      sections: [
        [
          '1. Geo-Tagged Billboard Cadastre & QR Permits',
          '**GIS Inventory & Size Mapping**: Photograph and map every commercial hoarding and digital LED board onto municipal GIS layers with square-foot dimensions and structural safety dates.',
          '**Mandatory Corner QR Plates**: Require every permitted board to display a weatherproof municipal QR plate linking visibly to tax validity—treating unplated hoardings as unauthorized encroachments.',
        ],
        [
          '2. Automated Escalating Billing & Safety Enforcement',
          'Bill **Annual Square-Foot & Digital-Screen Tariffs** straight via SuTRA to registered agency PANs, tearing down unpaid or unsafe rooftop frames within 15-day notice.',
        ],
      ],
      conclusion:
        'QR-plated GIS hoarding registries simultaneously end advertisement tax leakage and enforce urban skyline safety.',
    },
    ne: {
      title: 'सहरी विज्ञापन होर्डिङ बोर्डको डिजिटल अभिलेख र जीआईएसमा आधारित कर संकलन प्रणाली',
      question:
        'सहरका अग्ला घरका छत, डिजिटल एलइडी स्क्रिन र पसलका होर्डिङ बोर्डको यकिन अभिलेख नहुँदा नगरपालिकाले करोडौँ विज्ञापन कर गुमाएको छ र सहरसमेत कुरूप बनेको छ । जीआईएसमा आधारित विज्ञापन कर प्रणाली बनाउनुहोस् ।',
      introduction:
        'सडकमा हिँडेर गनिने म्यानुअल अभिलेखले छतका ठूला बोर्ड छुटाउने र निरीक्षकसँगको मोलमोलाइमा राजस्व गुम्ने अवस्था सिर्जना गर्छ ।',
      sections: [
        [
          '१. जियो-ट्याग अभिलेख र क्यूआर अनुमति प्लेट',
          '**जीआईएस नक्साङ्कन**: सहरभित्रका प्रत्येक होर्डिङ र डिजिटल स्क्रिनको क्षेत्रफल, उचाइ र संरचनागत सुरक्षा मिति जीआईएस नक्सामा चढाउनुपर्छ ।',
          '**बोर्डमा क्यूआर प्लेट अनिवार्य**: कर तिरेको प्रमाणस्वरूप प्रत्येक वैध बोर्डको कुनामा नगरपालिकाको क्यूआर प्लेट टाँस्नुपर्ने र प्लेट नभएका बोर्ड तत्काल हटाउनुपर्ने नियम बनाइनुपर्छ ।',
        ],
        [
          '२. स्वचालित बिलिङ र सुरक्षा कारबाही',
          'वर्गफुट र डिजिटल स्क्रिनको दरअनुसार SuTRA बाट विज्ञापन एजेन्सीलाई स्वचालित कर बिल पठाई १५ दिनभित्र नतिरेमा संरचना हटाइनुपर्छ ।',
        ],
      ],
      conclusion:
        'जीआईएस अभिलेख र क्यूआर प्लेट अनिवार्यताले विज्ञापन कर चुहावट रोकी सहरी सौन्दर्य र सडक सुरक्षासमेत कायम गर्छ ।',
    },
    rubric: [
      ['Builds a GIS billboard cadastre with mandatory visible municipal corner QR plates', 'जीआईएस होर्डिङ अभिलेख र अनिवार्य क्यूआर अनुमति प्लेट राखेको'],
      ['Links SuTRA automated square-foot billing to 15-day structural safety removals', 'सूत्र स्वचालित बिलिङ र असुरक्षित/बक्यौता बोर्ड हटाउने विधि देखाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4290',
    subject: 'Infrastructure Contract Administration',
    marks: 5,
    sourceTitle: 'Public Procurement Rules 2064 — Defect Liability & Sectional Handover',
    sourcePath: FIN_PDF,
    en: {
      title: 'Managing Partial Handovers, Sectional Completion & Defect Liability Period Retentions',
      question:
        'Completed wings of public hospitals or sections of long irrigation canals often sit idle waiting for unfinished minor blocks, or deteriorate rapidly during the Defect Liability Period (DLP) because retention money was prematurely refunded. Design a clear handover and DLP SOP.',
      introduction:
        'All-or-nothing handovers delay public service benefits, whereas lax DLP enforcement transfers premature repair bills back onto taxpayers.',
      sections: [
        [
          '1. Sectional Handover Without Waiving Overall Accountability',
          '**Independent Functional Commissioning**: Permit formal *Sectional Taking-Over Certificates* for completed hospital wards or canal reaches only after testing standalone utilities and recording joint punch-lists.',
          '**Pro-Rata DLP Clocks**: Run the statutory 1-year (or 365-day monsoon-cycle) DLP independently from each section’s handover date rather than backdating the entire project.',
        ],
        [
          '2. Strict DLP Retention & Joint Monsoon Inspection Gates',
          'Withhold **5% Retention Money** until a *Final Defect Inspection Certificate* signed post-monsoon confirms zero settlement cracks, roof leaks, or peeling bitumen.',
          'Deploy retained funds automatically via **7-Day Notice Direct Rectification** whenever contractors ignore defect notices.',
        ],
      ],
      conclusion:
        'Structured sectional commissioning activates completed infrastructure quickly while strict post-monsoon DLP gates guarantee workmanship.',
    },
    ne: {
      title: 'आंशिक हस्तान्तरण, खण्डगत सम्पन्नता र त्रुटि सच्याउने अवधि (DLP) धरौटी व्यवस्थापन कार्यविधि',
      question:
        'अस्पतालको नयाँ भवनको मुख्य भाग वा सिँचाइ नहरको खण्ड बनिसके पनि सानो काम बाँकी हुँदा उपयोगमा नआउने, वा त्रुटि सच्याउने अवधि (DLP) मै भत्किँदा धरौटी फिर्ता भइसकेको समस्या देखिन्छ । स्पष्ट हस्तान्तरण र डीएलपी कार्यविधि बनाउनुहोस् ।',
      introduction:
        'पूर्ण योजना नसिद्धिई सेवा सुरु नहुँदा नागरिक वञ्चित हुन्छन् भने डीएलपी कडाइ नहुँदा मर्मत खर्च पुनः सरकारमै थुप्रिन्छ ।',
      sections: [
        [
          '१. खण्डगत हस्तान्तरण र छुट्टाछुट्टै डीएलपी गणना',
          '**स्वतन्त्र उपयोग प्रमाणपत्र**: पानी, बिजुली र सुरक्षा परीक्षण सफल भएका तयार खण्डको छुट्टै आंशिक हस्तान्तरण प्रमाणपत्र दिई सेवा सुरु गर्नुपर्छ ।',
          '**आनुपातिक त्रुटि अवधि**: पूरै ठेक्काको मिति पछाडि नतानी प्रत्येक हस्तान्तरित खण्डको १-वर्षे मनसुन चक्र समेट्ने डीएलपी अवधि अलग-अलग गणना गर्नुपर्छ ।',
        ],
        [
          '२. मनसुनपछिको जाँच र धरौटी कटौती',
          'वर्षायामपछिको संयुक्त प्राविधिक परीक्षणले चुहावट वा चर्केको नभएको प्रमाणित नगरेसम्म **५ प्रतिशत रिटेन्सन धरौटी फुकुवा** गर्नु हुँदैन ।',
          'सूचना दिँदा पनि ठेकेदारले मर्मत नगरे ७ दिनपछि त्यही धरौटीबाट सोझै मर्मत गराउनुपर्छ ।',
        ],
      ],
      conclusion:
        'व्यवस्थित खण्डगत हस्तान्तरण र मनसुनपछिको डीएलपी परीक्षणले पूर्वाधारको शीघ्र उपयोग र दिगो गुणस्तर दुवै सुनिश्चित गर्छ ।',
    },
    rubric: [
      ['Enables standalone sectional handover certificates with pro-rata DLP start dates', 'स्वतन्त्र खण्डगत हस्तान्तरण र छुट्टाछुट्टै डीएलपी गणना स्पष्ट पारेको'],
      ['Conditions 5% retention release on post-monsoon joint defect inspections', 'मनसुनपछिको जाँचपछि मात्र ५% धरौटी फुकुवा र ७-दिने मर्मत नियम राखेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4291',
    subject: 'Municipal Contract & Sanitation Auditing',
    marks: 5,
    sourceTitle: 'Solid Waste Management Act 2068 & Public Procurement Audit Norms',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Auditing Municipal Solid-Waste Tipping-Fee & Weight-Based Hauling Contracts',
      question:
        'Municipalities paying private waste haulers per metric ton delivered to landfills risk "wet-waste watering," stone loading, and circular trip re-weighing to inflate tipping bills. Establish an anti-fraud waste-contract audit protocol.',
      introduction:
        'Per-ton waste billing without source segregation and digital weight telemetry incentivizes maximizing weight rather than waste reduction.',
      sections: [
        [
          '1. GPS Route Geofencing & Automated Weighbridge Checks',
          '**Truck RFID + Unattended Digital Weighbridges**: Log gross and tare weights via RFID tags and dual overhead cameras capturing open truck beds to stop water-spraying or rock loading.',
          '**Route & Trip-Time Validation**: Match weighbridge timestamps against municipal GPS fleet routes ensuring trucks genuinely completed ward collection rounds rather than looping past the scale twice.',
        ],
        [
          '2. Outcome-Linked Segregated Payment Incentives',
          'Restructure contracts from pure per-ton tipping fees toward **Household-Coverage + Dry-Waste Recovery Bonuses**, rewarding haulers for compostable diversion rather than landfill dumping.',
        ],
      ],
      conclusion:
        'RFID weighbridges, GPS route checks, and recovery-linked contracts end artificial waste-weight inflation while cutting landfill volume.',
    },
    ne: {
      title: 'नगरपालिकाको फोहोरमैला ढुवानी र तौल-आधारित ‘टिपिङ शुल्क’ ठेक्काको लेखापरीक्षण विधि',
      question:
        'ल्यान्डफिल साइटमा पुर्‍याएको तौल (मेट्रिक टन) का आधारमा फोहोर ढुवानीकर्तालाई भुक्तानी गर्दा फोहोरमा पानी छर्कने, ढुङ्गा मिसाउने र एउटै गाडी दोहोऱ्याएर जोख्ने ठगीको जोखिम छ । छलीरहित फोहोर ठेक्का लेखापरीक्षण कार्यविधि बनाउनुहोस् ।',
      introduction:
        'स्रोतमा वर्गीकरण नगरी तौलका आधारमा मात्र भुक्तानी दिँदा ठेकेदार फोहोर घटाउन होइन, तौल बढाउन प्रेरित हुन्छन् ।',
      sections: [
        [
          '१. जीपीएस रुट निगरानी र स्वचालित धर्मकाँटा जाँच',
          '**आरएफआईडी (RFID) र क्यामेरायुक्त धर्मकाँटा**: गाडीको तौल जोख्दा माथिबाट ढालाको तस्बिर खिचिने र पानी वा ढुङ्गा मिसावट जाँचिने स्वचालित प्रणाली राख्नुपर्छ ।',
          '**वडा संकलन रुट मिलान**: धर्मकाँटाको समय र फोहोर गाडीको जीपीएस रुट भिडाई वडाबाटै संकलन भएर आएको निश्चित गर्नुपर्छ ।',
        ],
        [
          '२. वर्गीकरण र पुनःप्रयोगमा आधारित भुक्तानी',
          'प्रतिटन फोहोर फालेको भरमा मात्र होइन, **घरधुरी कभरेज र कुहिने/पुनर्चक्रित फोहोर अलग्याएको आधारमा** प्रोत्साहन भुक्तानी गर्ने ठेक्का ढाँचा अपनाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'प्रविधिमा आधारित तौल मिलान र पुनःप्रयोगमुखी ठेक्काले फोहोर भुक्तानीको ठगी रोकी ल्यान्डफिल भारसमेत घटाउँछ ।',
    },
    rubric: [
      ['Prevents weight inflation using truck RFIDs, overhead cameras, and GPS route checks', 'आरएफआईडी, माथिल्लो क्यामेरा र जीपीएस रुटबाट तौल ठगी रोकेको'],
      ['Shifts waste contracts toward household coverage and dry-waste diversion bonuses', 'घरधुरी कभरेज र पुनःप्रयोगमा आधारित भुक्तानी ढाँचा सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4292',
    subject: 'Constitutional Free Trade & Fiscal Compliance',
    marks: 5,
    sourceTitle: 'Constitution Art. 236 & Inter-Governmental Fiscal Management Act 2074',
    sourcePath: CONST_PDF,
    en: {
      title: 'Eliminating Illegal Inter-District Agricultural Produce Transit Fees (*Nikaasi Kar*)',
      question:
        'Despite constitutional bans on internal trade barriers, several rural municipalities and district coordination bodies still erect roadside barriers collecting *Nikaasi Kar* on ginger, cardamom, milk, and vegetables leaving district borders. Outline a decisive enforcement plan.',
      introduction:
        'Illegal inter-district transit taxes violate Article 236 of the Constitution, inflate national food prices, and penalize poor farmers twice.',
      sections: [
        [
          '1. Constitutional Prohibition & Fiscal-Grant Conditioning',
          '**Zero-Tolerance Nullification Orders**: Invoke Section 11/102 of the Inter-Governmental Fiscal Management Act and Ministry of Federal Affairs directives declaring all inter-palika/inter-district produce export levies *void ab initio*.',
          '**Conditional Equalization Grant Freeze**: Deduct verified illegal toll collections rupee-for-rupee from provincial/federal equalization grants of non-compliant local bodies.',
        ],
        [
          '2. Enforcement Against Roadside Barriers',
          'Direct **CDOs and Nepal Police** to dismantle unauthorized highway checkposts immediately and prosecute private toll collectors under illegal extortion statutes.',
          'Restrict municipal fee collection strictly to **Voluntary Physical Mandi/Market Stall Services** actually used inside municipal compounds.',
        ],
      ],
      conclusion:
        'Tying fiscal grants to highway barrier removal enforces Article 236 free internal commerce and protects farmers from predatory transit tolls.',
    },
    ne: {
      title: 'अन्तर-जिल्ला कृषि उपज ढुवानीमा असुलिने अवैध ‘निकासी कर’ पूर्ण अन्त्य गर्ने कार्यान्वयन योजना',
      question:
        'संविधानले आन्तरिक व्यापार अवरोध वर्जित गरे पनि कतिपय स्थानीय तहले अदुवा, अलैँची, दूध र तरकारी जिल्लाबाहिर लैजाँदा सडकमा ढाट राखी निकासी कर असुल्ने गरेका छन् । यसको निर्णायक अन्त्य गर्ने योजना बनाउनुहोस् ।',
      introduction:
        'अवैध निकासी करले संविधानको धारा २३६ को उल्लङ्घन गर्नुका साथै किसानको लागत बढाई स्वदेशी कृषि प्रतिस्पर्धात्मक क्षमता कमजोर बनाउँछ ।',
      sections: [
        [
          '१. संवैधानिक खारेजी र वित्तीय अनुदान कटौती',
          '**स्वतः बदर घोषणा**: अन्तर-सरकारी वित्त व्यवस्थापन ऐन तथा संघीय मामिला मन्त्रालयको परिपत्रमार्फत ढुवानी तथा निकासी कर लगाउने स्थानीय निर्णय स्वतः बदर घोषित गर्नुपर्छ ।',
          '**वित्तीय समानीकरण अनुदानमा कट्टी**: अवैध कर असुली नरोक्ने पालिकाको संघीय वा प्रदेश समानीकरण अनुदानबाट असुलिएको रकम बराबर कट्टा गर्ने नियम लागू गर्नुपर्छ ।',
        ],
        [
          '२. राजमार्ग ढाट हटाउने र सेवा शुल्कको स्पष्ट सीमा',
          'प्रमुख जिल्ला अधिकारी र प्रहरीमार्फत राजमार्गका **अवैध कर ढाट तत्काल हटाई** गैरकानुनी असुली गर्नेमाथि कारबाही गर्नुपर्छ ।',
          'स्थानीय तहले बाटो छेकेर होइन, नगरको कृषि बजार वा स्टल सुविधा प्रयोग गर्नेसँग मात्र नियमानुसार सेवा शुल्क लिन पाउने व्यवस्था सुनिश्चित गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'अनुदान कट्टी र राजमार्ग ढाट उन्मुक्तिले देशभित्र निर्बाध व्यापारिक एकता कायम राख्दै किसानलाई अवैध करको मारबाट जोगाउँछ ।',
    },
    rubric: [
      ['Cites Constitution Art. 236 and links illegal inter-district tolls to grant offsets', 'संविधान धारा २३६ उल्लेख गरी अवैध कर बराबर अनुदान कट्टी सुझाएको'],
      ['Coordinates CDO/Police barrier removal while confining local fees to mandi stalls', 'प्रजिअ–प्रहरीबाट ढाट हटाउने र मण्डी सेवा शुल्कमा सीमित गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4293',
    subject: 'Customs Seizure & Auction Operations',
    marks: 5,
    sourceTitle: 'Customs Act 2064 Sec. 50–52 — Perishable Goods Auction',
    sourcePath: FIN_PDF,
    en: {
      title: 'Rapid E-Auction SOPs for Customs-Seized Perishable Agro & Consumer Goods',
      question:
        'Seized garlic, apples, sugar, textiles, and poultry products frequently rot inside border customs yards because slow valuation committees and paper auctions take months. Design a fast-track transparent e-auction SOP.',
      introduction:
        'Delayed customs auctions convert confiscatable public revenue into toxic rotting garbage costing agencies extra disposal fees.',
      sections: [
        [
          '1. 72-Hour Rapid E-Auction & Pre-Valuation Rules',
          '**Fast-Track Perishables Track**: Under Section 51 of the Customs Act, authorize immediate valuation within 24 hours of seizure using pre-published weekly local *Kalimati/District Market Price Indexes* less 20% auction discount.',
          '**48-Hour Online E-Auction Window**: Upload photos, DFTQC food-safety pass reports, and lot weights onto Customs’ public e-auction portal allowing pan-Nepal verified VAT bidders to place digital bids instantly.',
        ],
        [
          '2. Safety Gatekeeping & Proceeds Escrow',
          'Conditionally test perishable food lots via **DFTQC Border Labs** before auction—immediately composting/incinerating unfit goods with video witnesses rather than selling unsafe contraband.',
          'Hold net auction cash in **Customs *Dharauti* Escrows** pending judicial appeals.',
        ],
      ],
      conclusion:
        '72-hour digital auctions paired with food-safety screening convert seized perishables into clean treasury revenue before spoilage.',
    },
    ne: {
      title: 'भन्सारबाट बरामद शीघ्र सड्ने कृषि तथा उपभोग्य वस्तुको द्रुत ई-लिलामी (Rapid E-Auction) कार्यविधि',
      question:
        'भन्सारमा बरामद लसुन, स्याउ, चिनी र खाद्य सामग्री मूल्याङ्कन र कागजी लिलामीको ढिलासुस्तीले गोदाममै सड्ने र राज्यले उल्टै नष्ट गर्ने खर्च बेहोर्नुपरेको छ । द्रुत र पारदर्शी ई-लिलामी कार्यविधि बनाउनुहोस् ।',
      introduction:
        'ढिला लिलामीले बरामद मालसामानबाट प्राप्त हुने राजस्व शून्यमा झार्नुका साथै भन्सार यार्डमा फोहोर र दुर्गन्ध बढाउँछ ।',
      sections: [
        [
          '१. ७२-घण्टे द्रुत मूल्याङ्कन र ई-लिलामी प्रक्रिया',
          '**२४ घण्टाभित्र मूल्याङ्कन**: भन्सार ऐनको दफा ५१ बमोजिम साप्ताहिक स्थानीय कृषि बजार सूचकाङ्कको आधारमा लिलामी छुट घटाई २४ घण्टामै न्यूनतम मूल्य तोक्नुपर्छ ।',
          '**४८-घण्टे अनलाइन बोलकबोल**: वस्तुको फोटो, तौल र गुणस्तर प्रतिवेदन भन्सार ई-लिलामी पोर्टलमा राखी देशभरका प्यान/भ्याट दर्तावाल व्यवसायीले अनलाइन प्रतिस्पर्धा गर्न पाउनुपर्छ ।',
        ],
        [
          '२. खाद्य सुरक्षा जाँच र रकम संरक्षण',
          'खाद्य सामग्री लिलामीअघि **खाद्य प्रविधि प्रयोगशालाबाट उपभोग्य प्रमाणपत्र** अनिवार्य गरी अयोग्य भए भिडियो साक्षी राखी तत्काल नष्ट गर्नुपर्छ ।',
          'लिलामीबाट प्राप्त रकम मुद्दा किनारा नलागुन्जेल धरौटी खातामा सुरक्षित राख्नुपर्छ ।',
        ],
      ],
      conclusion:
        'खाद्य सुरक्षा परीक्षणसहितको ७२-घण्टे ई-लिलामीले बरामद सामग्री खेर जान नदिई सरकारी राजस्व सुरक्षित गर्छ ।',
    },
    rubric: [
      ['Applies Section 51 24-hour market-indexed valuation and 48-hour national e-auctions', 'दफा ५१ अनुसार २४-घण्टे मूल्याङ्कन र ४८-घण्टे ई-लिलामी बनाएको'],
      ['Mandates DFTQC border food safety screening prior to auctioning perishables', 'खाद्य सुरक्षा प्रमाणपत्रपासपछि मात्र लिलामी र एस्क्रो राख्ने देखाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4294',
    subject: 'Event Procurement & Grant Auditing',
    marks: 5,
    sourceTitle: 'Financial Procedures & Fiscal Accountability Rules & PPA 2063',
    sourcePath: FIN_PDF,
    en: {
      title: 'Auditing State-Funded National Sports Tournaments & Youth Festival Procurements',
      question:
        'Large national games, municipal Mayor’s Cups, and provincial youth festivals chronically trigger OAG *Beruju* over last-minute direct purchases of tracksuits, catering, tentage, and unverified athlete travel allowances. Design a clean tournament procurement framework.',
      introduction:
        'Treating recurring annual sports calendars as sudden "unplanned emergencies" undermines public financial integrity.',
      sections: [
        [
          '1. Pre-Approved Calendar Framework Contracts',
          '**Annual Rate Contracts for Event Logistics**: Lock multi-event framework rate agreements for sound/tentage, medals, uniforms, and meal catering 90 days prior to the tournament calendar.',
          '**Itemized Event Budget Caps**: Prohibit lump-sum cash advances (*Peski*) to non-accountable ad-hoc organizing committees; pay catering and jersey suppliers directly via TSA.',
        ],
        [
          '2. Digital Athlete Attendance & Direct DSA Transfers',
          'Register athletes and referees using **Biometric/QR Accreditation Badges** tied to official match sheets so daily diet and travel allowances transfer directly into personal bank accounts via ConnectIPS—ending inflated cash rosters.',
        ],
      ],
      conclusion:
        'Advance framework rate contracts and direct QR-verified bank transfers to athletes eliminate sports-event cash leaks and *Beruju*.',
    },
    ne: {
      title: 'सरकारी बजेटमा सञ्चालित राष्ट्रिय खेलकुद तथा युवा महोत्सव खरिदको लेखापरीक्षण र वित्तीय अनुशासन',
      question:
        'राष्ट्रिय खेलकुद, मेयर कप र प्रादेशिक महोत्सवमा अन्तिम समयमा सोझै ट्र्याकसुट, खाना, मञ्च खरिद गर्ने र खेलाडी भत्तामा नक्कली हाजिरी देखाई ठूलो बेरुजु आउने गरेको छ । स्वच्छ खेलकुद खरिद तथा लेखा ढाँचा बनाउनुहोस् ।',
      introduction:
        'वार्षिक पात्रोमै तय हुने खेलकुद प्रतियोगितालाई अन्तिम समयको आकस्मिकता देखाएर खरिद नियम मिच्ने प्रवृत्ति रोक्नु आवश्यक छ ।',
      sections: [
        [
          '१. अग्रिम फ्रेमवर्क दर सम्झौता र प्रत्यक्ष भुक्तानी',
          '**९० दिनअगावै दर सम्झौता**: मञ्च, साउन्ड, जर्सी, पदक र खानाका लागि खेल तालिकाअगावै प्रतिस्पर्धात्मक वार्षिक फ्रेमवर्क दर सम्झौता गर्नुपर्छ ।',
          '**तदर्थ समितिलाई नगद पेश्की रोक**: अनौपचारिक उपसमितिलाई एकमुष्ट नगद पेश्की नदिई आपूर्तिकर्तालाई एकल खाता कोष (TSA) बाट सीधै भुक्तानी दिनुपर्छ ।',
        ],
        [
          '२. खेलाडी क्यूआर हाजिरी र बैंक भत्ता',
          'खेलाडी र निर्णायकलाई **क्यूआर परिचयपत्र** जारी गरी वास्तविक खेल सहभागिताका आधारमा दैनिक भत्ता र यातायात खर्च सीधै बैंक खातामा पठाउँदा नक्कली नामको भुक्तानी रोकिन्छ ।',
        ],
      ],
      conclusion:
        'अग्रिम फ्रेमवर्क ठेक्का र खेलाडीको बैंक खातामा सोझो भत्ता भुक्तानीले खेलकुद आयोजनाको बेरुजु पूर्ण नियन्त्रण गर्छ ।',
    },
    rubric: [
      ['Replaces last-minute cash advances with 90-day pre-booked framework rate contracts', 'अग्रिम ९०-दिने फ्रेमवर्क सम्झौता र प्रत्यक्ष टीएसए भुक्तानी राखेको'],
      ['Verifies athlete diet/travel via QR accreditation and direct ConnectIPS payouts', 'क्यूआर खेलाडी हाजिरी र बैंक खातामा सोझो भत्ता भुक्तानी सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4295',
    subject: 'Procurement Remedy & Transparency',
    marks: 5,
    sourceTitle: 'Public Procurement Act 2063 Sec. 47–50 — Bid Challenge & Standstill',
    sourcePath: GG_PDF,
    en: {
      title: 'Designing Fraud-Proof Procurement Complaint Triage & Standstill Notice Logs',
      question:
        'Disqualified bidders sometimes allege that procuring heads ignore Section 47 complaints filed during the 7-day standstill letter window or backdate contract signings to block appeal to the Public Procurement Review Committee (PPRC). Design a tamper-proof grievance log.',
      introduction:
        'An authentic standstill and complaint mechanism corrects honest evaluation mistakes early without paralyzing compliant projects.',
      sections: [
        [
          '1. Timestamped e-GP Standstill & Escalation Engine',
          '**System-Enforced 7-Day Standstill Lock**: Automatically prevent generating a Letter of Acceptance or contract code inside e-GP until 168 hours after electronic standstill notices trigger simultaneous bidder alerts.',
          '**Mandatory Digital Decision Uploads**: Require the Chief Officer to upload a reasoned, timestamped Section 47 dismissal/revision order inside e-GP within 5 days before the portal unlocks contract signing.',
        ],
        [
          '2. Security Deposit Safeguards & Frivolous-Claim Deterrence',
          'Route appeals seamlessly from e-GP straight to **PPRC Docket Queues** upon online 1% security deposit, publishing anonymized PPRC precedent summaries monthly to curb both unfair disqualifications and frivolous blackmail challenges.',
        ],
      ],
      conclusion:
        'e-GP standstill locks and reasoned digital rulings guarantee statutory bidder remedies while preventing backdated contract awards.',
    },
    ne: {
      title: 'बोलपत्र उजुरी सुनुवाइ (Standstill Period) र खरिद पुनरावलोकनको छलीरहित डिजिटल अभिलेख प्रणाली',
      question:
        'आशयको सूचना (LOI) जारी भएको ७ दिने म्यादभित्र परेका दफा ४७ का उजुरी कार्यालय प्रमुखले लुकाउने वा मिति पछाडि सारेर ठेक्का सम्झौता गर्ने गुनासो आउने गर्छ । पारदर्शी उजुरी व्यवस्थापन प्रणाली बनाउनुहोस् ।',
      introduction:
        'सबल उजुरी सुनुवाइ प्रणालीले मूल्याङ्कनका गल्ती समयमै सच्याई अनावश्यक मुद्दा र खरिद पुनरावलोकन समितिको विवाद घटाउँछ ।',
      sections: [
        [
          '१. e-GP प्रणालीमा समय-सीलबन्दी पर्खाइ र निर्णय अपलोड',
          '**स्वचालित ७-दिने सम्झौता लक**: आशयको सूचना विद्युतीय माध्यमबाट पठाइएको १६८ घण्टा पूरा नभई e-GP बाट स्वीकृति पत्र वा ठेक्का सम्झौता बन्न नसक्ने लक राख्नुपर्छ ।',
          '**सकारण निर्णय अपलोड अनिवार्य**: दफा ४७ को उजुरीमा कार्यालय प्रमुखले ५ दिनभित्र सकारण निर्णय प्रणालीमा अपलोड नगरेसम्म ठेक्का प्रक्रिया अघि नबढ्ने व्यवस्था गर्नुपर्छ ।',
        ],
        [
          '२. पुनरावलोकन आबद्धता र फजुल उजुरी नियन्त्रण',
          'अनलाइन धरौटी जम्मा हुनासाथ उजुरी सीधै **सार्वजनिक खरिद पुनरावलोकन समिति (PPRC)** मा पठाउने र मासिक नजीर प्रकाशन गर्दा अनुचित अयोग्यता र बार्गेनिङका उजुरी दुवै घट्छन् ।',
        ],
      ],
      conclusion:
        'विद्युतीय समय-सीलबन्दी र सकारण निर्णय अपलोडले बोलपत्रदाताको कानुनी हक रक्षा गर्दै पछाडिको मितिमा सम्झौता गर्ने विकृति रोक्छ ।',
    },
    rubric: [
      ['Enforces cryptographic 168-hour standstill locks and digital Sec. 47 decision uploads', '१६८-घण्टे ई-जीपी लक र ५-दिने सकारण निर्णय अपलोड अनिवार्य गरेको'],
      ['Integrates PPRC appeals seamlessly and publishes monthly precedent digests', 'PPRC अनलाइन अपिल र मासिक नजीर प्रकाशन समेटेको'],
    ],
  }),
];
