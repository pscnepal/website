import { p2Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const LGOA_PDF = '/materials/local-government-operation-act-2074.pdf';
const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';
const FED_PDF = '/materials/nepal-parichaya-federal-structure.pdf';
const FIN_PDF = '/materials/public-procurement-fiscal-act.pdf';
const GG_PDF = '/materials/good-governance-act-2064.pdf';

export const PAPER_2_BATCH_K_QUESTIONS: WrittenQuestion[] = [
  p2Q({
    id: 'PSC-WR-2316',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 10,
    sourceTitle: 'Local Government Operation Act 2074 & NNRFC Property Tax Standards',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Integrated Property Tax vs Malpot Thaili Valuation Gaps in Nepali Municipalities',
      question:
        'Local governments hold exclusive constitutional power over Property Tax (Schedule 8), yet revenue lags far behind potential because municipal cadastral rates clash with Malpot *Thaili* valuations. Analyze the governance bottlenecks and propose an automated GIS-based property tax reform.',
      introduction:
        'Property tax is the bedrock of autonomous municipal finance globally, yet Nepali municipalities rely on federal equalization grants for over 75% of spending due to distorted valuation regimes.',
      sections: [
        [
          '1. Structural Valuation Bottlenecks',
          'Land Revenue Offices (*Malpot*) maintain artificially depressed minimum *Thaili* benchmarks to curb stamp-duty evasion, while municipalities often copy those stale tables or levy flat per-ropani rates.',
          'Rapid peri-urban sprawl, unmapped informal constructions lacking completion certificates (*Nirman Sampanna*), and political fear of middle-class ratepayer backlash prevent progressive ad-valorem taxation.',
        ],
        [
          '2. Institutional & Legal Reforms',
          'Enact an **NNRFC Uniform Cadastral Valuation Guideline** linking municipal GIS parcel maps directly with Department of Survey digital sheets and Malpot transaction registries.',
          'Introduce **tiered self-assessment bands** with low introductory rates (0.05%–0.25%) so broad base expansion—rather than punitive spikes—triples sustainable own-source revenue.',
          'Tie 15% of NNRFC fiscal equalization performance marks to updated digital property tax rolls.',
        ],
      ],
      conclusion:
        'Separating fair municipal valuation from Malpot transaction friction unlocks predictable local capital for roads, drainage, and schools.',
    },
    ne: {
      title: 'नगरपालिकामा एकीकृत सम्पत्ति कर र मालपोत थैली मूल्याङ्कनबीचको खाडल',
      question:
        'स्थानीय तहलाई संविधानको अनुसूची–८ ले सम्पत्ति करको एकल अधिकार दिए पनि मालपोतको कम थैली मूल्याङ्कन र नापी विवरणको अभावले आन्तरिक आय कमजोर छ । समस्या विश्लेषण गर्दै GIS आधारित सुधार उपाय सुझाउनुहोस् ।',
      introduction:
        'दिगो स्थानीय स्वायत्तताको मेरुदण्ड मानिने सम्पत्ति कर कमजोर मूल्याङ्कन प्रणालीका कारण सङ्घीय अनुदानमाथिको निर्भरता घटाउन असफल देखिएको छ ।',
      sections: [
        [
          '१. मूल्याङ्कन र कर सङ्कलनका अवरोध',
          'मालपोत कार्यालयको न्यूनतम थैली मूल्याङ्कन वास्तविक बजार मूल्यभन्दा निकै कम रहँदा नगरपालिकाले सोही दर अनुसरण गर्दा कर आधार साँघुरिएको छ ।',
          'नक्सा पास र निर्माण सम्पन्न प्रमाणपत्र नभएका सहरी घरटहरा करको दायराबाहिर रहनु तथा जनप्रतिनिधिमा अलोकप्रिय हुने डरले दर समायोजन नहुनु मुख्य कमजोरी हुन् ।',
        ],
        [
          '२. GIS र नीतिगत सुधार',
          '**राष्ट्रिय प्राकृतिक स्रोत तथा वित्त आयोग** को एकीकृत मापदण्डबमोजिम नापीको डिजिटल कित्ता नक्सा, मालपोत अभिलेख र स्थानीय GIS प्रणालीलाई अन्तरआबद्ध गर्नुपर्छ ।',
          'सुरुमा न्यून तर प्रगतिशील कर दर राखी सम्पूर्ण घरजग्गालाई डिजिटल कर दायरामा ल्याए करदातामैत्री रूपमा आन्तरिक राजस्व तेब्बर पार्न सकिन्छ ।',
        ],
      ],
      conclusion:
        'पारदर्शी डिजिटल मूल्याङ्कनले स्थानीय सरकारलाई अनुदानमुखीबाट आत्मनिर्भर विकास प्रदायकमा रूपान्तरण गर्दछ ।',
    },
    rubric: [
      ['Diagnosed Malpot Thaili distortion, unmapped structures, and political reluctance clearly.', 'मालपोत थैली, नक्सा–पास अभाव र राजनीतिक अनिच्छाको विश्लेषण गरिएको ।'],
      ['Proposed GIS-Survey-Malpot linkage and broad-base low-rate valuation reform.', 'GIS–नापी–मालपोत आबद्धता र फराकिलो कर आधार सुधार दिइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2317',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 5,
    sourceTitle: 'Constitution Article 220 & LGOA Section 92 — District Coordination Committee',
    sourcePath: CONST_PDF,
    en: {
      title: 'Constitutional Role of the District Coordination Committee (DCC) & Operational Gaps',
      question:
        'Critics label the District Coordination Committee (DCC) a "toothless ceremonial layer" squeezed between provinces and strong municipalities. Assess its constitutional mandate and ways to restore value.',
      introduction:
        'Article 220 transforms former executive District Development Committees into non-taxing coordination bodies without independent budgets or coercive powers.',
      sections: [
        [
          '1. Mandate vs Reality',
          'DCCs hold power to monitor local development, resolve inter-municipal disputes, and coordinate federal/provincial offices, yet lack fiscal sanction or dedicated technical engineers.',
        ],
        [
          '2. High-Value Revitalization Paths',
          'Assign DCCs statutory secretariat authority over **cross-municipal river-mining environmental monitoring, joint landfill corridors, and district statistical synthesis**, backed by dedicated provincial engineering cells.',
        ],
      ],
      conclusion:
        'Rather than abolishing DCCs or restoring old DDC supremacy, sharp technical coordination duties give the 77 districts indispensable utility.',
    },
    ne: {
      title: 'जिल्ला समन्वय समिति (DCC) को संवैधानिक भूमिका र प्रभावकारिताका चुनौती',
      question:
        'जिल्ला समन्वय समितिलाई अधिकारविहीन औपचारिक संरचना भनी आलोचना गरिन्छ । संविधानको धारा २२० अनुसार यसको भूमिका र प्रभावकारी बनाउने उपाय लेख्नुहोस् ।',
      introduction:
        'साविकको कार्यकारी जिविसको सट्टा धारा २२० ले समन्वय र अनुगमनमा सीमित जिल्ला समन्वय समिति खडा गरेको छ ।',
      sections: [
        [
          '१. संवैधानिक म्यान्डेट र सीमा',
          'विकास अनुगमन, अन्तर–स्थानीय तह समन्वय र सन्तुलनको जिम्मेवारी भए पनि कर उठाउने वा बाध्यकारी निर्देशन दिने अधिकार नहुँदा समिति कमजोर देखिएको छ ।',
        ],
        [
          '२. उपयोगी रूपान्तरणका क्षेत्र',
          '**अन्तर–पालिका नदीजन्य पदार्थ अनुगमन, संयुक्त ल्यान्डफिल साइट समन्वय र जिल्लास्तरीय प्राविधिक सहायता डेस्क** को जिम्मेवारी दिँदा DCC ले वास्तविक मूल्य सिर्जना गर्दछ ।',
        ],
      ],
      conclusion:
        'कार्यकारी प्रतिस्पर्धा नगरी प्राविधिक समन्वय र वातावरणीय अनुगमनमा केन्द्रित हुँदा जिल्ला तह सार्थक बन्छ ।',
    },
    rubric: [
      ['Explained Article 220 shift from executive DDC to non-taxing coordination body.', 'धारा २२० को समन्वयात्मक स्वरूप र सीमित अधिकार स्पष्ट पारिएको ।'],
      ['Recommended concrete inter-municipal monitoring and technical niches.', 'अन्तर–पालिका अनुगमन र प्राविधिक डेस्कको व्यावहारिक उपाय दिइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2318',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 10,
    sourceTitle: 'Schedule 8 & LGOA Chapter 8 — Municipal Police vs Nepal Police Jurisdiction',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Municipal Police Mandates, Force Limits & Jurisdictional Friction with Nepal Police',
      question:
        'Metropolitan and sub-metropolitan cities aggressively deploy *Nagar Prahari* for footpath clearance and unauthorized demolition, sparking legal clashes with citizens and Nepal Police. Delineate the lawful boundaries of Municipal Police.',
      introduction:
        'Schedule 8 grants local governments exclusive authority over Municipal Police to enforce municipal bylaws, not general criminal policing.',
      sections: [
        [
          '1. Statutory Jurisdiction vs Overreach',
          'Under LGOA Section 11, *Nagar Prahari* protect municipal assets, enforce market hygiene, clear public setbacks, and assist disaster rescue—**strictly within municipal council bylaws**.',
          'Seizing street vendors’ livelihoods without due notice, arresting citizens, or conducting criminal raids violates Nepal Police’s Schedule 6/9 monopoly and Article 20 due process.',
        ],
        [
          '2. Rule-of-Law Guardrails',
          'Mandate **24-hour/7-day written eviction notices**, itemized seizure receipts, body-worn cameras, and human-rights training delivered by the National Police Academy.',
          'Establish monthly **CDO–Mayor–SP Coordination Desks** so Nepal Police handles criminal resistance while *Nagar Prahari* focuses on civic compliance and urban order.',
        ],
      ],
      conclusion:
        'Professionalized municipal policing earns civic legitimacy only when firmness over urban space operates strictly inside procedural fairness.',
    },
    ne: {
      title: 'नगर प्रहरीको कानुनी क्षेत्राधिकार र नेपाल प्रहरीसँगको कार्यक्षेत्रगत सीमा',
      question:
        'महानगर तथा उपमहानगरमा नगर प्रहरी परिचालन गर्दा फुटपाथ व्यवस्थापन र संरचना हटाउने क्रममा नागरिक र नेपाल प्रहरीसँग घर्षण देखिने गरेको छ । नगर प्रहरीको कानुनी सीमा र सुधार उपाय विवेचना गर्नुहोस् ।',
      introduction:
        'अनुसूची–८ को नगर प्रहरीसम्बन्धी अधिकार स्थानीय ऐन, नियम र सार्वजनिक सम्पत्तिको संरक्षणका लागि हो, फौजदारी अनुसन्धानका लागि होइन ।',
      sections: [
        [
          '१. अधिकार क्षेत्र र अतिक्रमणको जोखिम',
          'स्थानीय सरकार सञ्चालन ऐन अनुसार नगर प्रहरीले **सार्वजनिक जग्गा संरक्षण, बजार अनुगमन सहायता, विपद् उद्धार र नगर सरसफाइ** हेर्नुपर्दछ ।',
          'पूर्वसूचना र रसिदबिना सामान जफत गर्नु वा बल प्रयोग गरी थुनामा राख्नु धारा २० को न्यायिक हक र नेपाल प्रहरीको फौजदारी क्षेत्राधिकार विपरीत हुन्छ ।',
        ],
        [
          '२. कानुनी मर्यादा र समन्वय',
          'जफत गरिएका सामग्रीको **अनिवार्य भर्पाई रसिद, बडी–क्यामरा र मानवअधिकार तालिम** लागू गरी मेयर–प्रमुख जिल्ला अधिकारी–प्रहरी उपरीक्षक संयुक्त समन्वय संयन्त्र बनाइनुपर्छ ।',
        ],
      ],
      conclusion:
        'सहरको अनुशासन र साना व्यवसायीको मानवीय मर्यादा सन्तुलनमा राख्दा मात्र नगर प्रहरी जनविश्वासयोग्य बन्दछ ।',
    },
    rubric: [
      ['Distinguished Schedule 8 municipal bylaw enforcement from criminal policing.', 'नगर प्रहरी र नेपाल प्रहरीबीचको कानुनी सीमा स्पष्ट छुट्याइएको ।'],
      ['Included due-process safeguards (notices, receipts, body-cams, CDO coordination).', 'सूचना, रसिद, बडी–क्यामरा र CDO समन्वयको उपाय सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2319',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 5,
    sourceTitle: 'LGOA Chapter 7 & Performance Grant Framework — LISA vs FRAIP Audits',
    sourcePath: FIN_PDF,
    en: {
      title: 'Using LISA & FRAIP Fiduciary Assessments to Drive Local Performance Grants',
      question:
        'Explain how Local Government Institutional Capacity Self-Assessment (LISA) and Fiduciary Risk Assessment (FRAIP) differ, and how linking them to equalization grants curtails *Beruju* at the grassroots.',
      introduction:
        'MoFAGA’s LISA and FCGO’s FRAIP evaluate local capability and financial integrity across all 753 units annually.',
      sections: [
        [
          '1. LISA vs FRAIP Focus',
          '**LISA** scores 100 institutional indicators across planning, service delivery, judicial committees, and social inclusion; **FRAIP** specifically measures budget discipline, SuTRA compliance, internal audit, and procurement risk.',
        ],
        [
          '2. Grant Incentives Against Paper Compliance',
          'Publishing comparative district scorecards and routing 10%–15% of NNRFC top-up grants toward high-LISA/low-FRAIP-risk palikas turns audit scores from shelf documents into real electoral incentives—provided independent provincial teams cross-verify 20% of self-scores.',
        ],
      ],
      conclusion:
        'Verified performance scoring rewards disciplined municipalities while spotlighting weak units for targeted capacity grants.',
    },
    ne: {
      title: 'स्थानीय तहमा LISA र FRAIP मूल्याङ्कन र कार्यसम्पादनमा आधारित अनुदान',
      question:
        'स्थानीय तह संस्थागत क्षमता स्वमूल्याङ्कन (LISA) र वित्तीय सुशासन जोखिम मूल्याङ्कन (FRAIP) बीचको भिन्नता स्पष्ट पार्दै यिनलाई अनुदानसँग जोड्दा बेरुजु कसरी घट्छ ? लेख्नुहोस् ।',
      introduction:
        '७५३ स्थानीय तहको व्यवस्थापकीय क्षमता र वित्तीय अनुशासन मापन गर्न LISA र FRAIP दुई प्रमुख औजार प्रयोगमा छन् ।',
      sections: [
        [
          '१. LISA र FRAIP को फरक दायरा',
          '**LISA** ले योजना, सेवा प्रवाह, न्यायिक समिति र समावेशीकरण सहित १०० सूचक हेर्दछ भने **FRAIP** ले सूत्र (SuTRA) प्रयोग, आन्तरिक लेखापरीक्षण, खरिद र वित्तीय जोखिम मात्र नाप्दछ ।',
        ],
        [
          '२. अनुदान र नमुना प्रमाणीकरण',
          'प्रदेश अनुगमन टोलीबाट २०% नमुना प्रमाणीकरण गराई नतिजालाई वित्त आयोगको कार्यसम्पादन अनुदानसँग जोड्दा जनप्रतिनिधिमा बेरुजु घटाउने सकारात्मक प्रतिस्पर्धा जाग्छ ।',
        ],
      ],
      conclusion:
        'वस्तुनिष्ठ प्रमाणीकरणसहितको अनुदान सूत्रले स्थानीय सुशासनलाई कागजी स्वमूल्याङ्कनबाट वास्तविक सुधारमा बदल्दछ ।',
    },
    rubric: [
      ['Contrasted LISA institutional breadth with FRAIP fiduciary risk scope accurately.', 'LISA र FRAIP को क्षेत्र र उद्देश्य स्पष्ट छुट्याइएको ।'],
      ['Highlighted independent verification plus NNRFC grant linkage.', 'स्वतन्त्र प्रमाणीकरण र अनुदान आबद्धताको महत्त्व खुलाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2320',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 10,
    sourceTitle: 'Constitution Article 217 & LGOA Sections 46–53 — Judicial Committees',
    sourcePath: CONST_PDF,
    en: {
      title: 'Municipal Judicial Committees (*Nyayik Samiti*): Enforcement Deficits & Capacity Solutions',
      question:
        'Over 80% of local boundary, domestic, and wage disputes now reach Municipal Judicial Committees under Article 217, yet executed orders lag sharply due to weak enforcement powers and lack of legal counsel. Propose practical legal and operational reforms.',
      introduction:
        'Article 217 brings affordable door-step justice under the Deputy Mayor/Vice-Chair, yet non-compliance with committee orders undermines citizen faith.',
      sections: [
        [
          '1. Key Bottlenecks in *Nyayik Samiti*',
          'Section 47(1) (*decision*) vs 47(2) (*mediation*) boundaries often confuse lay members lacking paralegal drafting skills.',
          'Losing parties routinely ignore committee verdicts because palikas lack contempt-enforcement mechanisms and Police/Malpot offices delay executing municipal attachment requests.',
        ],
        [
          '2. Institutional & Procedural Strengthening',
          'Deploy one **dedicated Law Officer (Gazetted III / Nayab Subba Legal)** per cluster or municipality plus certified ward-level *Melmilap Karta* mediators.',
          'Amend LGOA Section 52 so unappealed 35-day committee verdicts carry **automatic writ-of-execution status** enforceable by *Nagar Prahari* and Malpot freeze flags.',
          'Digitize case dockets onto an e-Nyaya portal tracked by District Courts to monitor mediation quality and prevent partisan bias.',
        ],
      ],
      conclusion:
        'Combining trained legal officers with automatic execution teeth fulfills federalism’s promise of fast, accessible rural justice.',
    },
    ne: {
      title: 'स्थानीय न्यायिक समितिको निर्णय कार्यान्वयन चुनौती र सुधारका उपाय',
      question:
        'संविधानको धारा २१७ अनुसार गठित न्यायिक समितिमा साँध–सीमा, घरायसी र ज्याला विवाद बढे पनि कानुनी जनशक्ति र कार्यान्वयन शक्तिको अभावले निर्णय कागजमै सीमित हुने गरेका छन् । सुधारका उपाय सुझाउनुहोस् ।',
      introduction:
        'उपप्रमुख वा उपाध्यक्षको संयोजकत्वमा गठित न्यायिक समितिले स्थानीय न्यायमा पहुँच बढाए पनि फैसला कार्यान्वयन कमजोर कडी बनेको छ ।',
      sections: [
        [
          '१. मुख्य समस्याहरू',
          'स्थानीय सरकार सञ्चालन ऐन दफा ४७(१) को **निरुपण** र ४७(२) को **मेलमिलाप** क्षेत्राधिकार छुट्याउने कानुनी दक्षता नहुँदा निर्णय बदर हुने जोखिम रहन्छ ।',
          'निर्णय नमान्ने पक्षलाई बाध्य पार्ने प्रभावकारी दण्ड तथा मालपोत/प्रहरी समन्वय संयन्त्र नहुँदा पीडितले न्याय पाउन ढिलाइ हुन्छ ।',
        ],
        [
          '२. कानुनी र संरचनात्मक सुधार',
          'हरेक पालिकामा कम्तीमा एक **कानुन अधिकृत र तालिमप्राप्त वडा मेलमिलापकर्ता** व्यवस्था गरी म्याद नाघेको ३५ दिनपछिका निर्णय स्वतः कार्यान्वयन हुने कानुनी व्यवस्था गर्नुपर्छ ।',
          'मुद्दा दर्ता र पेसी प्रणालीलाई जिल्ला अदालतको अनुगमन सफ्टवेयरसँग जोड्दा पक्षपात रोकिई गुणस्तर सुध्रिन्छ ।',
        ],
      ],
      conclusion:
        'दक्ष कानुनी सहायता र स्पष्ट कार्यान्वयन संयन्त्रले न्यायिक समितिलाई भरपर्दो जनअदालत बनाउँछ ।',
    },
    rubric: [
      ['Distinguished Section 47(1) adjudication from 47(2) mediation and execution gaps.', 'दफा ४७(१) र ४७(२) को भेद र कार्यान्वयन कमजोरी देखाइएको ।'],
      ['Proposed Law Officers, automatic execution provisions, and District Court digital linkage.', 'कानुन अधिकृत, स्वतः कार्यान्वयन र डिजिटल अनुगमन सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2321',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 5,
    sourceTitle: 'LGOA Inter-Municipal Partnership & Metropolitan Governance',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Inter-Municipal Special Purpose Vehicles (SPVs) for Waste & Valley Transit',
      question:
        'Individual municipalities fail when managing shared rivers, landfill sites like Bancharedanda, or metropolitan bus corridors alone. Design a governance blueprint for Inter-Municipal Special Purpose Vehicles (SPVs).',
      introduction:
        'Administrative boundaries rarely match watershed, waste-shed, or commuter ecosystems—creating acute collective-action failures across contiguous palikas.',
      sections: [
        [
          '1. Why Ad-Hoc Mayor Forums Collapse',
          'Voluntary mayor meetings break down whenever landfill odor triggers local protests or one city stops paying tipping fees.',
        ],
        [
          '2. Binding SPV Architecture',
          'Establish a **statutory Regional Service Authority** under LGOA Section 26 with proportional share capital, an independent technical CEO, **escrow tipping-fee deductions from federal equalization grants**, and host-ward environmental compensation bonds.',
        ],
      ],
      conclusion:
        'Ring-fenced escrows and shared equity turn politically toxic NIMBY waste and transit deadlocks into bankable regional utilities.',
    },
    ne: {
      title: 'फोहरमैला र यातायात व्यवस्थापनका लागि अन्तर–पालिका विशेष संयन्त्र (SPV)',
      question:
        'सहरी करिडोरमा एउटै पालिकाको प्रयासले बन्चरेडाँडा जस्ता ल्यान्डफिल वा साझा यातायात चल्न सक्दैनन् । दिगो अन्तर–पालिका विशेष प्रयोजन संयन्त्र (SPV) को ढाँचा प्रस्तुत गर्नुहोस् ।',
      introduction:
        'प्रशासनिक सिमानाले नदी, फोहर र यात्रुको दैनिक प्रवाह नछुट्याउने हुँदा सघन सहरी क्षेत्रमा साझा सेवा प्राधिकरण अपरिहार्य हुन्छ ।',
      sections: [
        [
          '१. अनौपचारिक बैठक असफल हुनुका कारण',
          'प्रभावित वडाको विरोध वा सदस्य पालिकाले शुल्क नतिर्दा मेयरहरूको अनौपचारिक सहमति तुरुन्तै भङ्ग हुने गरेको छ ।',
        ],
        [
          '२. बाध्यकारी SPV मोडेल',
          'स्थानीय ऐन दफा २६ अन्तर्गत समानुपातिक सेयर, स्वतन्त्र प्राविधिक प्रमुख, **अनुदानबाटै कटौती हुने एस्क्रो शुल्क (Escrow)** र प्रभावित वडालाई हरित क्षतिपूर्ति कोषको व्यवस्था गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'वित्तीय ग्यारेन्टीसहितको साझा प्राधिकरणले अन्तर–पालिका सेवा विवादलाई दिगो सहकार्यमा बदल्दछ ।',
    },
    rubric: [
      ['Identified collective-action failure of voluntary ad-hoc mayor agreements.', 'अनौपचारिक सहमतिको असफलता कारणसहित देखाइएको ।'],
      ['Designed SPV with escrow fee deduction, independent CEO, and host-ward benefit sharing.', 'एस्क्रो शुल्क, स्वतन्त्र CEO र प्रभावित वडा लाभ बाँडफाँड समेटिएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2322',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 5,
    sourceTitle: 'LGOA Chapter 3 — Ward Committee Equity & Disproportionate Tole Allocation',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Eliminating Tole-Level Pork-Barrel Bias in Ward Capital Budgets',
      question:
        'Ward chairs frequently funnel small capital grants (*Tukre Yojana*) toward voter-heavy neighborhoods while neglecting distant Dalit or Chepang settlements. Suggest an objective ward allocation formula.',
      introduction:
        'Wards act as the closest democratic front door under Nepal’s 753 local governments, yet opaque ward-budget splits widen intra-palika inequality.',
      sections: [
        [
          '1. Causes of Intra-Ward Distortion',
          'Unstructured *Basti-star* wish lists let vocal elites monopolize ward assemblies, leaving dispersed marginalized hamlets unrepresented.',
        ],
        [
          '2. Weighted Settlement Equity Formula',
          'Mandate a **3-factor Ward Formula** (50% population, 30% poverty/marginalized household index, 20% road/water deprivation gap) combined with a **Rs. 500,000 minimum project floor** to eliminate Rs. 50,000 *Tukre* fragmentation.',
        ],
      ],
      conclusion:
        'Formula-driven ward budgeting protects marginalized *toles* while pooling fragmented rupees into durable neighborhood infrastructure.',
    },
    ne: {
      title: 'वडास्तरीय बजेटमा टोलगत विभेद र टुक्रे योजना अन्त्य गर्ने सूत्र',
      question:
        'वडाध्यक्षहरूले मतदाता केन्द्रित टोलमा बजेट खन्याई सीमान्तकृत बस्ती छुटाउने प्रवृत्ति र टुक्रे योजनाको विकृति हटाउने वस्तुनिष्ठ वडा बजेट सूत्र सुझाउनुहोस् ।',
      introduction:
        'नागरिकको सबैभन्दा नजिकको वडा तहमा बजेट वितरण पारदर्शी नहुँदा पालिकाभित्रै गहिरो असमानता सिर्जना हुन्छ ।',
      sections: [
        [
          '१. असमान वितरणको जड',
          'टाठाबाठाको पहुँच भएका बस्तीले योजना कब्जा गर्दा विकट र पिछडिएका टोलहरू वर्षौंसम्म आधारभूत पूर्वाधारबाट वञ्चित रहन्छन् ।',
        ],
        [
          '२. तीन–आधारयुक्त वडा सूत्र',
          'जनसङ्ख्या (५०%), गरिबी–सीमान्तकृत घरधुरी सूचकाङ्क (३०%) र सेवा वञ्चिति अन्तर (२०%) को सूत्रका साथै न्यूनतम रू. ५ लाखको सीमा तोकेर टुक्रे योजना रोक्नुपर्छ ।',
        ],
      ],
      conclusion:
        'वैज्ञानिक सूत्रले पिछडिएका टोललाई न्याय दिलाई वडा बजेटको प्रतिफल दोब्बर बनाउँछ ।',
    },
    rubric: [
      ['Diagnosed elite-capture in Basti assemblies and Tukre Yojana dilution.', 'बस्ती भेलामा पहुँचवालाको वर्चस्व र टुक्रे योजनाको समस्या औँल्याइएको ।'],
      ['Proposed weighted population-poverty-deprivation formula plus minimum project floor.', 'जनसङ्ख्या–गरिबी–वञ्चिति सूत्र र न्यूनतम योजना सीमा दिइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2323',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 10,
    sourceTitle: 'Constitution Schedule 6 & Inter-Governmental Fiscal Management Act 2074',
    sourcePath: FED_PDF,
    en: {
      title: 'Provincial Revenue Traps & Conditional Grant Dependency in Nepal’s Seven Provinces',
      question:
        'Provinces generate under 15% of total expenditure internally, relying heavily on federal VAT/excise sharing and earmarked conditional grants. Analyze why provincial taxation underperforms and how to strengthen fiscal autonomy.',
      introduction:
        'Unlike strong municipalities with property taxes, Nepal’s provinces sit on narrow own-source tax bases—mostly vehicle tax, house/land registration fees, and agriculture income.',
      sections: [
        [
          '1. Why Provincial Revenue Stagnates',
          'Shared Schedule 6/8 items like **Entertainment, Advertisement, and Vehicle Taxes** suffer from split collection friction with municipalities (60:40 sharing disputes).',
          'Provinces have left **Agricultural Income Tax** virtually untapped due to informal farming structures and lack of provincial tax inspectorates.',
          'Excessive federal **Conditional Grants** (sometimes 40%+ of provincial transfers) turn provincial ministries into passive federal sub-contractors.',
        ],
        [
          '2. Fiscal Federalism Rebalancing',
          'Consolidate scattered small federal conditional grants (< Rs. 5 crore) into **Block Equalization Grants** determined strictly by NNRFC formulas.',
          'Harmonize **One-Window E-Collection** for vehicle and real-estate registration fees with automatic real-time 60:40 split settlement via FCGO.',
          'Authorize provinces to levy a modest **0.5%–1% Provincial Green/Infrastructure Surcharge** on commercial energy/quarry output.',
        ],
      ],
      conclusion:
        'Replacing micro-conditional grants with predictable block transfers and digitized shared-tax clearing unlocks authentic provincial policy innovation.',
    },
    ne: {
      title: 'प्रदेश सरकारको कमजोर आन्तरिक राजस्व र ससर्त अनुदान निर्भरता',
      question:
        'नेपालका सात प्रदेशको आन्तरिक आय कुल खर्चको १५% भन्दा कम छ र सङ्घीय ससर्त अनुदानमा निर्भरता अत्यधिक छ । प्रदेश राजस्व कमजोर हुनुका कारण र वित्तीय स्वायत्तता बढाउने उपाय लेख्नुहोस् ।',
      introduction:
        'स्थानीय तहसँग सम्पत्ति कर जस्तो बलियो आधार भए पनि प्रदेश सरकारहरू साँघुरो कर दायरा र ससर्त अनुदानको दबाबमा खुम्चिएका छन् ।',
      sections: [
        [
          '१. राजस्व कमजोर हुनुका कारण',
          'सवारी साधन, घरजग्गा रजिस्ट्रेसन र मनोरञ्जन करमा स्थानीय तहसँगको ६०:४० बाँडफाँड विवाद र कृषि आयकर असुली संरचना शून्य रहनु प्रमुख बाधक हुन् ।',
          'सङ्घले रू. ५ करोडभन्दा साना ससर्त अनुदान पठाउँदा प्रदेश मन्त्रालयहरू सङ्घीय ठेकेदार जस्ता मात्र बनेका छन् ।',
        ],
        [
          '२. वित्तीय सन्तुलन सुधार',
          'साना ससर्त अनुदान खारेज गरी **वित्त आयोगको सूत्रमा आधारित वित्तीय समानीकरण अनुदान** बढाउनुपर्छ ।',
          'सवारी र मालपोत करलाई अनलाइन **स्वचालित ६०:४० बाँडफाँड (Auto-Split)** प्रणालीमा आबद्ध गरी प्रदेश हरित विकास शुल्क जस्ता दिगो स्रोत खोल्नुपर्छ ।',
        ],
      ],
      conclusion:
        'साना ससर्त अनुदानको कटौती र डिजिटल कर बाँडफाँडले प्रदेशलाई सार्थक मध्यवर्ती सरकारका रूपमा स्थापित गर्दछ ।',
    },
    rubric: [
      ['Pinpointed narrow Schedule 6 base, 60:40 collection friction, and conditional-grant crowding.', 'साँघुरो कर आधार, ६०:४० विवाद र ससर्त अनुदानको असर स्पष्ट पारिएको ।'],
      ['Proposed NNRFC block-grant shift and automated FCGO split clearing.', 'समानीकरण अनुदान वृद्धि र स्वचालित कर बाँडफाँड सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2324',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 5,
    sourceTitle: 'Schedule 6/7/9 — Provincial Public Service Commission (PPSC) Harmonization',
    sourcePath: FED_PDF,
    en: {
      title: 'Provincial Public Service Commissions (PPSCs): Mobility Barriers & Quality Alignment',
      question:
        'All seven provinces now operate Provincial Public Service Commissions under Article 244, yet differing curricula, pay grades, and blocked federal-transfer ladders deter top talent. Suggest harmonization reforms.',
      introduction:
        'Article 244 empowers PPSCs to recruit provincial and local civil servants, correcting acute municipal staffing shortages.',
      sections: [
        [
          '1. Emerging Fragmentation Risks',
          'Varying syllabus rigor, uncoordinated exam calendars causing repeat seat vacancies, and dead-end careers preventing PPSC officers from competing or moving across provinces weaken retention.',
        ],
        [
          '2. National Framework Standards',
          'Enact an **Article 244(3) Federal Framework Act** mandating baseline PSC exam integrity, synchronized annual exam cycles, portable pension/provident accounts, and lateral merit competition into federal Gazetted tiers.',
        ],
      ],
      conclusion:
        'Common standards with portable career ladders ensure a provincial engineer in Karnali enjoys the same prestige as a federal officer.',
    },
    ne: {
      title: 'प्रदेश लोकसेवा आयोगहरूको स्तर एकरूपता र वृत्ति विकास गतिशीलता',
      question:
        'धारा २४४ बमोजिम सातै प्रदेश लोकसेवा आयोग क्रियाशील भए पनि पाठ्यक्रम असमानता, दोहोरो परीक्षा र वृत्ति विकासको सङ्कीर्ण बाटोले योग्य जनशक्ति टिकाउन कठिन छ । सुधारका उपाय लेख्नुहोस् ।',
      introduction:
        'प्रदेश लोकसेवा आयोगले स्थानीय तथा प्रदेश तहको कर्मचारी अभाव घटाए पनि एकीकृत राष्ट्रिय मापदण्डको कमी खड्किएको छ ।',
      sections: [
        [
          '१. विखण्डनका समस्या',
          'परीक्षा तालिका नजुधेको नहुँदा एउटै उम्मेदवार बहुप्रदेशमा छनोट भई सिट खाली रहनु तथा सङ्घीय र अन्य प्रदेशमा सरुवा–बढुवाको ढोका बन्द हुनु मुख्य कमजोरी हुन् ।',
        ],
        [
          '२. मापदण्ड एकरूपता',
          'धारा २४४(३) बमोजिम **आधारभूत मापदण्ड ऐन** जारी गरी साझा परीक्षा पात्रो, योगदानमा आधारित **पोर्टेबल पेन्सन** र सङ्घीय राजपत्राङ्कित श्रेणीमा आन्तरिक प्रतिस्पर्धाको बाटो खोल्नुपर्छ ।',
        ],
      ],
      conclusion:
        'गुणस्तरीय परीक्षा मापदण्ड र पोर्टेबल वृत्ति मार्गले प्रदेश निजामती सेवालाई आकर्षक र विश्वसनीय बनाउँछ ।',
    },
    rubric: [
      ['Identified syllabus drift, seat duplication, and career dead-ends.', 'पाठ्यक्रम असमानता, सिट रिक्तता र वृत्ति अवरोध देखाइएको ।'],
      ['Proposed Article 244(3) standards, portable pensions, and federal promotion bridges.', 'धारा २४४(३) मापदण्ड, पोर्टेबल पेन्सन र सङ्घीय प्रतिस्पर्धा सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2325',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 5,
    sourceTitle: 'Natural Resource Royalty Distribution — Water, Forest, Mines & Mountaineering',
    sourcePath: FED_PDF,
    en: {
      title: 'Equitable Sharing of Hydro, Forestry & Mountaineering Royalties Under Federalism',
      question:
        'Evaluate Nepal’s 50:25:25 natural resource royalty sharing model across Federal, Provincial, and Local levels, highlighting upstream-downstream conflict resolution.',
      introduction:
        'Schedule 9 and the IGFMA 2074 allocate natural resource royalties 50% Federal, 25% Province, and 25% Local to align extraction with host communities.',
      sections: [
        [
          '1. Strengths & Upstream-Downstream Disputes',
          'While NNRFC weighs geography, population, and affected impact, **non-submerged downstream irrigation wards** or headwater buffer zones often receive zero royalty despite ecological stress.',
        ],
        [
          '2. Watershed-Weighted Royalty Refinement',
          'Expand NNRFC impact weights to cover **hydrological catchment basins and haulage-corridor palikas**, while earmarking at least 30% of local royalties strictly for watershed conservation and disaster mitigation.',
        ],
      ],
      conclusion:
        'Basin-wide royalty formulas turn local resistance against hydro and mining projects into cooperative community stewardship.',
    },
    ne: {
      title: 'प्राकृतिक स्रोत रोयल्टी बाँडफाँड (५०:२५:२५) र जलाधार क्षेत्रको न्याय',
      question:
        'जलविद्युत्, वन, खानी र पर्वतारोहण रोयल्टी तीन तहमा ५०:२५:२५ बाँडफाँड गर्ने मोडलको मूल्याङ्कन गर्दै तल्लो–माथिल्लो तटीय विवाद समाधान गर्ने उपाय लेख्नुहोस् ।',
      introduction:
        'अन्तर–सरकारी वित्त व्यवस्थापन ऐन २०७४ ले प्राकृतिक स्रोत रोयल्टी ५०% सङ्घ, २५% प्रदेश र २५% स्थानीय तहमा बाँड्ने व्यवस्था गरेको छ ।',
      sections: [
        [
          '१. अभ्यास र तटीय विवाद',
          'आयोजना स्थलको सिमानाभित्र मात्र रोयल्टी केन्द्रित हुँदा पानीको मुहान जोगाउने माथिल्लो तटीय र प्रभाव पर्ने तल्लो तटीय पालिकाहरू लाभबाट वञ्चित हुने गरेका छन् ।',
        ],
        [
          '२. जलाधार–केन्द्रित सुधार',
          'वित्त आयोगको सूत्रमा **जलाधार क्षेत्र र ढुवानी करिडोर प्रभाव सूचक** थपी स्थानीय तहले पाउने रोयल्टीको कम्तीमा ३०% जलाधार संरक्षणमा अनिवार्य खर्च गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'न्यायपूर्ण जलाधार बाँडफाँडले ठूला विकास आयोजनामा स्थानीय अपनत्व र वातावरणीय दिगोपन सुनिश्चित गर्दछ ।',
    },
    rubric: [
      ['Assessed 50:25:25 statutory split and upstream/downstream exclusion flaws.', '५०:२५:२५ अनुपात र तल्लो–माथिल्लो तटीय वञ्चिति विश्लेषण गरिएको ।'],
      ['Proposed basin-wide impact weights and 30% conservation earmarking.', 'जलाधार प्रभाव सूचक र ३०% संरक्षण खर्च बाध्यता सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2326',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 10,
    sourceTitle: 'Schedule 8 & Education/Health Service Transfers in Local Governments',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Municipal Governance of Basic Schools & Health Posts: Accountability vs Teacher/Staff Friction',
      question:
        'Schedule 8 hands basic school and primary health governance to municipalities, yet Mayors face severe resistance from unionized permanent teachers and federally recruited health paramedics. Analyze how to fix local service accountability.',
      introduction:
        'Devolving basic education and health to 753 municipalities was Nepal’s boldest social-sector reform, yet dual command lines blunt classroom and clinic outcomes.',
      sections: [
        [
          '1. Dual-Loyal Staff & Capacity Bottlenecks',
          'Teachers appointed under older federal cadres resist municipal headteacher rotation, biometric attendance, or classroom audits, arguing local mayors lack statutory dismissal powers.',
          'Rural palikas lack specialized **Education Officers and Public Health Nurses** to supervise curriculum quality and cold-chain medicine stocks.',
        ],
        [
          '2. Institutional Accountability Compact',
          'Enact the long-stalled **Federal Education Act** defining clear municipal authority over performance appraisals, non-punitive transfers within the palika, and bonus grants.',
          'Replace politicized School Management Committees (SMCs) with **Parent–Educator Scorecards** tied to Grade 3 literacy/numeracy learning gains rather than building walls.',
          'Pool specialized **District Education & Health Mentors** across neighboring palikas for technical clinical and pedagogical audits.',
        ],
      ],
      conclusion:
        'Matching clear legal teacher-management authority with learning-outcome scorecards converts local proximity into genuine human-capital gains.',
    },
    ne: {
      title: 'आधारभूत शिक्षा र स्वास्थ्यको स्थानीय व्यवस्थापन र दोहोरो उत्तरदायित्वको सङ्कट',
      question:
        'अनुसूची–८ ले आधारभूत विद्यालय र स्वास्थ्य चौकीको अधिकार स्थानीय तहलाई दिए पनि स्थायी शिक्षक र स्वास्थ्यकर्मीको प्रतिरोध तथा प्राविधिक जनशक्ति अभावले गुणस्तर सुध्रन सकेको छैन । समाधानका उपाय प्रस्तुत गर्नुहोस् ।',
      introduction:
        'शिक्षा र स्वास्थ्यलाई नागरिकको घरदैलोमा पुर्याउने सङ्घीय लक्ष्य दोहोरो प्रशासनिक नियन्त्रणका कारण अपेक्षित परिणाम दिन चुकिरहेको छ ।',
      sections: [
        [
          '१. मुख्य प्रशासनिक अवरोध',
          'केन्द्रीय दरबन्दीका स्थायी शिक्षकले नगरपालिकाको **हाजिरी अनुगमन र आन्तरिक सरुवा** लाई अस्वीकार गर्दा प्रधानाध्यापक र मेयरको नियन्त्रण कमजोर भएको छ ।',
          'धेरै ग्रामीण पालिकामा गुणस्तर र औषधि भण्डार परीक्षण गर्ने दक्ष शिक्षा र जनस्वास्थ्य अधिकृतको दरबन्दी रिक्त छ ।',
        ],
        [
          '२. उत्तरदायित्व सुधारका उपाय',
          'लामो समयदेखि अड्किएको **सङ्घीय शिक्षा ऐन** जारी गरी पालिकाभित्रको कार्यसम्पादन मूल्याङ्कन र सरुवा अधिकार स्पष्ट पारिनुपर्छ ।',
          'विद्यालय व्यवस्थापन समितिलाई दलीय हस्तक्षेपमुक्त राखी **कक्षा ३ को सिकाइ उपलब्धि सूचक** सँग प्रोत्साहन अनुदान जोड्नुपर्छ ।',
        ],
      ],
      conclusion:
        'स्पष्ट कानुनी कार्यक्षेत्र र सिकाइ–आधारित अनुगमनले स्थानीय तहलाई गुणस्तरीय मानव पुँजी निर्माणको संवाहक बनाउँछ ।',
    },
    rubric: [
      ['Diagnosed dual federal-local staff loyalties and missing technical supervisory posts.', 'दोहोरो प्रशासनिक निष्ठा र प्राविधिक सुपरिवेक्षकको अभाव औँल्याइएको ।'],
      ['Proposed Federal Education Act clarity, outcome scorecards, and shared technical mentors.', 'सङ्घीय शिक्षा ऐन, सिकाइ सूचक र साझा प्राविधिक विज्ञ सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2327',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 5,
    sourceTitle: 'LGOA Section 19 & Citizen Participation — Gaun/Nagar Sabha Reform',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Elevating *Gaun/Nagar Sabha* & Public Hearings Above Rubber-Stamp Rituals',
      question:
        'Municipal Assemblies (*Gaun/Nagar Sabha*) and mandatory public hearings frequently reduce participation to staged applause for pre-selected ward budgets. Recommend procedural reforms for real deliberative democracy.',
      introduction:
        'True local self-governance requires deliberative scrutiny of budgets, not annual rubber-stamping after executive deals are already cut.',
      sections: [
        [
          '1. Causes of Rubber-Stamp Assemblies',
          'Draft Red Books are often distributed on the morning of the *Sabha* without sectoral committee hearings, while public hearings invite hand-picked party cadres.',
        ],
        [
          '2. Deliberative Guardrails',
          'Mandate **7-day prior online & ward-notice publication** of draft budgets, open **15-day public hearings moderated by independent CSOs/Bar reps**, and empower opposition/minority ward caucuses inside mandatory Legislative & Public Accounts Committees.',
        ],
      ],
      conclusion:
        'Prior budget disclosure and independent oversight committees transform *Sabhas* from ceremonial applause into rigorous citizen scrutiny.',
    },
    ne: {
      title: 'गाउँ/नगर सभा र सार्वजनिक सुनुवाइलाई कर्मकाण्डीबाट सार्थक लोकतन्त्रमा बदल्ने उपाय',
      question:
        'स्थानीय तहका सभा र सार्वजनिक सुनुवाइहरू पूर्वनिर्णित बजेटमा ताली बजाउने कर्मकाण्डमा सीमित भएको गुनासो छ । वास्तविक जनसहभागितामूलक बनाउने प्रक्रियागत सुधार लेख्नुहोस् ।',
      introduction:
        'स्थानीय लोकतन्त्रको सार्थकता बजेट पारित गर्ने औपचारिकतामा होइन, नागरिकको प्रश्न र सुझाव समेटिने खुला बहसमा निहित हुन्छ ।',
      sections: [
        [
          '१. कर्मकाण्डी अभ्यासका कमजोरी',
          'सभाकै दिन मात्र बजेट किताब बाँडिनु, विषयगत समितिमा दफावार छलफल नहुनु र सार्वजनिक सुनुवाइमा दलीय समर्थक मात्र निम्त्याइनु मुख्य समस्या हुन् ।',
        ],
        [
          '२. सार्थक सहभागिताका नियम',
          'मस्यौदा बजेट **कम्तीमा ७ दिनअघि सार्वजनिक**, स्वतन्त्र नागरिक समाज वा बारको सहजीकरणमा **सार्वजनिक सुनुवाइ** तथा लेखा र विधायन समितिलाई सक्रिय बनाइनुपर्छ ।',
        ],
      ],
      conclusion:
        'पूर्वसूचना, स्वतन्त्र सहजकर्ता र सक्रिय लेखा समितिले स्थानीय सभालाई जनउत्तरदायी संसद्को स्वरूप दिन्छ ।',
    },
    rubric: [
      ['Identified same-day Red Book secrecy and partisan public hearings.', 'उही दिन बजेट वितरण र दलीय सुनुवाइको कमजोरी देखाइएको ।'],
      ['Proposed 7-day advance publication, independent moderators, and PAC oversight.', '७ दिने पूर्वप्रकाशन, स्वतन्त्र सहजीकरण र लेखा समिति सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2328',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 5,
    sourceTitle: 'National Building Code 2060 & Disaster-Safe Municipal Regularization',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Municipal Dilemma: Regularizing Unpermitted Older Homes vs Disaster Safety Enforcement',
      question:
        'Thousands of pre-2072 houses lack building permits (*Naksapas*), forcing mayors to choose between demolition, perpetual illegal status, or paid amnesty. Propose a safe engineering governance path.',
      introduction:
        'Blanket municipal amnesties reward code violators and incubate earthquake risk, yet mass demolition of existing family homes is socially impossible.',
      sections: [
        [
          '1. Perverse Amnesty Trap',
          'Collecting flat penalty fees to regularize uninspected multi-story buildings legalizes lethal structural defects without strengthening columns.',
        ],
        [
          '2. Risk-Tiered Retrofit Regularization',
          'Offer one-time **Conditional Safety Regularization**: residential homes ≤ 3 stories must pass a **Non-Destructive Structural Audit & Retrofitting Certification** before receiving *Nirman Sampanna*, whereas commercial/school buildings failing NBC standards face mandatory retrofitting or closure.',
        ],
      ],
      conclusion:
        'Tying regularization to engineering retrofitting—rather than cash fines—protects urban safety without displacing families.',
    },
    ne: {
      title: 'नक्सा पासबिनाका पुराना घर अभिलेखीकरण र विपद् सुरक्षाबीचको सन्तुलन',
      question:
        'जरिवाना लिएर मापदण्ड विपरीतका घर अभिलेखीकरण (Regularization) गर्दा भूकम्पीय जोखिम वैध हुने र भत्काउन व्यावहारिक नहुने दोधारलाई सुरक्षित इन्जिनियरिङ शासनबाट कसरी सुल्झाउन सकिन्छ ?',
      introduction:
        'नगद जरिवानाकै भरमा कमसल भवनलाई निर्माण सम्पन्न दिनु विपद्लाई कानुनी मान्यता दिनु सरह घातक हुन्छ ।',
      sections: [
        [
          '१. जरिवाना आधारित आममाफीको खतरा',
          'रकम तिरेकै भरमा पिलर र बिम जाँच नगरी नक्सा प्रमाणित गरिँदा भविष्यको भूकम्पमा व्यापक मानवीय क्षति हुने जोखिम रहन्छ ।',
        ],
        [
          '२. रेट्रोफिट–आधारित ससर्त अभिलेखीकरण',
          '३ तलासम्मका आवासीय घरलाई **गैर–विनाशकारी संरचनात्मक परीक्षण र प्रबलीकरण (Retrofitting)** प्रमाणपत्र पश्चात् मात्र अभिलेखीकरण गर्नुपर्छ र व्यावसायिक भवनमा कडाइका साथ मापदण्ड लागू गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'दण्ड शुल्कभन्दा प्राविधिक प्रबलीकरणलाई सर्त बनाउँदा नागरिकको आवास र जीवन दुवै सुरक्षित रहन्छन् ।',
    },
    rubric: [
      ['Critiqued cash-only amnesties for legitimizing seismic hazards.', 'नगद आममाफीले भूकम्पीय जोखिम बढाउने तर्क प्रस्तुत गरिएको ।'],
      ['Proposed risk-tiered structural safety audit and retrofitting requirement.', 'जोखिम वर्गीकृत परीक्षण र रेट्रोफिटिङ सर्त सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2329',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 10,
    sourceTitle: 'Schedule 6/9 & Intergovernmental Highway Governance (DoR vs Province vs Local)',
    sourcePath: FED_PDF,
    en: {
      title: 'Clarifying Road Asset Ownership & Maintenance Across Federal, Provincial & Local Tiers',
      question:
        'Unclear classification of strategic, provincial, and rural feeder roads leaves thousands of kilometers dug by political excavators without drainage or maintenance funds. Design a clean three-tier road governance framework.',
      introduction:
        'Fragmented road jurisdiction across DoR, Provincial Infrastructure Directorates, and Rural Municipalities wastes capital and triggers recurring monsoon landslides.',
      sections: [
        [
          '1. Symptoms of Jurisdictional Overlap',
          'District roads shift repeatedly between provincial and federal lists based on ministerial lobbying, leaving neither tier budgeting routine pothole and culvert maintenance.',
          'Municipalities bulldoze unpaved hill tracks without slope-drainage engineering, accelerating topsoil erosion and disaster costs.',
        ],
        [
          '2. Asset Registry & Performance Maintenance Model',
          'Legally lock a **National GIS Road Classification Register** assigning Strategic National Highways to DoR, Inter-Palika Corridors to Provinces, and Ward/Agricultural Tracks to Palikas—with a 5-year freeze against arbitrary re-listing.',
          'Mandate **30% dedicated Routine Maintenance Escrow** inside Roads Board transfers and ban municipal road cuts lacking prior IEE/drainage slope clearance.',
        ],
      ],
      conclusion:
        'Frozen GIS asset ownership paired with mandatory drainage-first maintenance turns fragile seasonal tracks into resilient trade lifelines.',
    },
    ne: {
      title: 'सडक वर्गीकरणको अस्पष्टता र तीन तहबीच दिगो मर्मत–सम्भार प्रणाली',
      question:
        'सङ्घ, प्रदेश र स्थानीय तहका सडकको स्वामित्व स्पष्ट नहुँदा बजेट दोहोरिने, डोजरे बाटोले पहिरो निम्त्याउने र नियमित मर्मत नहुने समस्या देखिएको छ । तीन–तह सडक शासनको ढाँचा प्रस्तुत गर्नुहोस् ।',
      introduction:
        'रणनीतिक, प्रादेशिक र ग्रामीण सडकबीच स्पष्ट कानुनी वर्गीकरण नहुँदा निर्माणपछिको मर्मत दायित्वबाट सबै तह पन्छिने गरेका छन् ।',
      sections: [
        [
          '१. क्षेत्राधिकार विवादका असर',
          'राजनीतिक पहुँचका आधारमा सडक कहिले सङ्घ र कहिले प्रदेशमा सारिँदा खाल्डाखुल्डी र नाली मर्मतका लागि बजेट छुटिँदैन ।',
          'वातावरणीय अध्ययन र ढल निकासबिना पहाडमा खनिएका कच्ची बाटाले मनसुनी विपद् बढाएका छन् ।',
        ],
        [
          '२. GIS स्वामित्व र मर्मत ग्यारेन्टी',
          '**राष्ट्रिय GIS सडक अभिलेख** मार्फत तीनै तहको स्वामित्व कम्तीमा ५ वर्षका लागि स्थिर गरी सडक बोर्ड कोषको ३०% अनिवार्य नियमित मर्मतमा छुट्टाउनुपर्छ ।',
          'प्रारम्भिक वातावरणीय परीक्षण (IEE) र कल्भर्ट डिजाइनबिना ग्रामीण सडक खन्न निषेध गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'स्थिर स्वामित्व र नाली–केन्द्रित अनिवार्य मर्मतले सडक पुँजीलाई दिगो आर्थिक करिडोरमा रूपान्तरण गर्दछ ।',
    },
    rubric: [
      ['Diagnosed road re-listing games, maintenance neglect, and unengineered hill cuts.', 'सडक सूची हेरफेर, मर्मत उपेक्षा र बिनाडिजाइन डोजरे बाटो देखाइएको ।'],
      ['Proposed GIS asset lock, 30% maintenance escrow, and mandatory IEE/drainage rules.', 'GIS स्वामित्व स्थिरता, ३०% मर्मत कोष र IEE सर्त दिइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2330',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 5,
    sourceTitle: 'Schedule 8 & Cultural Heritage Zoning Governance',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Municipal Heritage Zoning vs Private Landowners’ Property Rights in Historic Towns',
      question:
        'Preserving heritage facades in Kathmandu Valley, Bhaktapur, Bandipur, or Janakpur often imposes heavy building restrictions on private owners without compensation. How can municipalities balance heritage law with landowner equity?',
      introduction:
        'Conservation fails when historic homeowners bear 100% of heritage costs while tourists and the broader economy capture the rewards.',
      sections: [
        [
          '1. Incentive Mismatch',
          'Strict height limits and traditional *Dachi Apa* brick/carved-wood rules deter owners, pushing illicit concrete conversions behind fake shutters.',
        ],
        [
          '2. Transferable Development Rights (TDR) & Facade Grants',
          'Provide **50%–75% Municipal Traditional-Material Subsidies**, **Property Tax Exemptions**, and **Transferable Development Rights (TDR)** letting heritage owners sell unused floor-area ratios (FAR) to commercial zones.',
        ],
      ],
      conclusion:
        'Subsidies and TDR turn heritage restrictions from private penalties into profitable civic stewardship.',
    },
    ne: {
      title: 'ऐतिहासिक बस्तीमा सम्पदा क्षेत्र संरक्षण र निजी जग्गाधनीको हकबीच सन्तुलन',
      question:
        'भक्तपुर, काठमाडौँ, जनकपुर वा बन्दीपुर जस्ता सहरमा परम्परागत घर संरक्षण गर्दा जग्गाधनीलाई क्षतिपूर्तिबिना निर्माण बन्देज लाग्ने गरेको छ । सम्पदा जोगाउँदै जग्गाधनीलाई न्याय दिने उपाय लेख्नुहोस् ।',
      introduction:
        'पर्यटन र संस्कृतिको लाभ सबैले लिने तर परम्परागत निर्माण खर्च जग्गाधनी एक्लैले बेहोर्नुपर्ने अवस्थामा सम्पदा संरक्षण दिगो हुँदैन ।',
      sections: [
        [
          '१. आर्थिक असन्तुलन',
          'उचाइ सीमा र दाची इँटा–काठको महँगो लागतका कारण घरधनीहरू लुकीछिपी कंक्रिट संरचना बनाउने प्रवृत्ति बढेको छ ।',
        ],
        [
          '२. अनुदान र TDR समाधान',
          'परम्परागत सामग्रीमा **५०%–७५% नगर अनुदान, सम्पत्ति कर छुट** र उपयोग गर्न नपाएको तल्ला–अनुपात व्यापारिक क्षेत्रमा बेच्न मिल्ने **TDR (Transferable Development Rights)** प्रणाली लागू गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'प्रोत्साहन अनुदान र TDR ले सम्पदा संरक्षणलाई निजी बोझबाट साझा आर्थिक अवसरमा रूपान्तरण गर्दछ ।',
    },
    rubric: [
      ['Identified private cost burden driving covert concrete conversions.', 'निजी लागत भारले भित्री कंक्रिट निर्माण बढाएको विश्लेषण गरिएको ।'],
      ['Recommended heritage subsidies, tax relief, and Transferable Development Rights (TDR).', 'सामग्री अनुदान, कर छुट र TDR संयन्त्र सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2331',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 5,
    sourceTitle: 'National Natural Resources & Fiscal Commission (NNRFC) — Subnational Debt Caps',
    sourcePath: FIN_PDF,
    en: {
      title: 'Regulating Subnational Borrowing & Municipal Bond Readiness via NNRFC Ceilings',
      question:
        'Although provinces and municipalities may borrow domestically for capital infrastructure with NNRFC approval, virtually none issue municipal bonds. Assess the safeguards required before unlocking local debt markets.',
      introduction:
        'Fiscal federalism prohibits irresponsible subnational deficits while permitting disciplined borrowing for self-financing urban utilities.',
      sections: [
        [
          '1. Why Local Debt Remains Dormant',
          'Weak accrual accounting, high *Beruju*, unclear own-source revenue predictability, and lack of municipal credit ratings deter domestic banks and pension funds.',
        ],
        [
          '2. Preconditions for Safe Municipal Borrowing',
          'Enforce strict **NNRFC Debt-Service Ceiling (≤ 12% of internal revenue)**, three consecutive years of **clean OAG audits**, and a **Town Development Fund (TDF) Credit-Enhancement Guarantee** exclusively for revenue-earning projects like wholesale markets and water plants.',
        ],
      ],
      conclusion:
        'Credit discipline and clean audits must precede municipal bonds so local debt builds assets rather than federal bailouts.',
    },
    ne: {
      title: 'प्रदेश र स्थानीय ऋण सीमा तथा नगरपालिका बन्ड (Municipal Bond) का पूर्वाधार',
      question:
        'राष्ट्रिय प्राकृतिक स्रोत तथा वित्त आयोगको सीमाभित्र रही प्रदेश र स्थानीय तहले आन्तरिक ऋण लिन सक्ने भए पनि अभ्यास शून्य छ । सुरक्षित स्थानीय ऋण बजार विकास गर्न आवश्यक सर्तहरू लेख्नुहोस् ।',
      introduction:
        'नाफामूलक सहरी पूर्वाधार निर्माणका लागि स्थानीय ऋण उपयोगी औजार भए पनि वित्तीय अनुशासनबिना यसले सङ्घीय भार बढाउन सक्छ ।',
      sections: [
        [
          '१. स्थानीय ऋण बजार सुस्त हुनुको कारण',
          'कठोर बेरुजु, अनिश्चित आन्तरिक राजस्व र क्रेडिट रेटिङको अभावले बैंक तथा नागरिक लगानी कोष स्थानीय तहमा ऋण दिन हिचकिचाउँछन् ।',
        ],
        [
          '२. सुरक्षित पूर्वसर्तहरू',
          'आन्तरिक आयको **१२% भित्र ऋण–सेवा सीमा, लगातार ३ वर्षको स्वच्छ महालेखा प्रतिवेदन** र नगर विकास कोषको जमानतसहित आयआर्जन गर्ने बजार वा खानेपानी आयोजनामा मात्र ऋण खुला गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'स्वच्छ लेखापरीक्षण र कडा ऋण सीमाले स्थानीय ऋणलाई सङ्कट होइन पूर्वाधार पुँजीमा रूपान्तरण गर्दछ ।',
    },
    rubric: [
      ['Explained credit-rating, Beruju, and revenue-predictability gaps blocking bonds.', 'बेरुजु, क्रेडिट रेटिङ र आय अनिश्चितताले बन्ड अवरुद्ध भएको स्पष्ट पारिएको ।'],
      ['Specified NNRFC ceiling, clean audit track record, and revenue-earning ringfence.', 'ऋण सीमा, स्वच्छ लेखापरीक्षण र आयआर्जक आयोजना सर्त दिइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2332',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 10,
    sourceTitle: 'Provincial Assembly Oversight — Thematic Committees & Public Accounts',
    sourcePath: FED_PDF,
    en: {
      title: 'Strengthening Provincial Assembly Thematic Committees Against Executive Dominance',
      question:
        'Frequent coalition switches and brief provincial assembly sessions leave bills fast-tracked and provincial audit reports unexamined. Analyze how Provincial Thematic and Public Accounts Committees can restore legislative oversight.',
      introduction:
        'Strong provincial assemblies require year-round committee scrutiny, not merely ceremonial floor votes to install or topple Chief Ministers.',
      sections: [
        [
          '1. Causes of Provincial Legislative Weakness',
          'Cabinets prorogue sessions during political turmoil and govern through ordinances, bypassing thematic bill scrutiny.',
          'Committee secretariats lack independent legislative drafters and fiscal analysts, relying on provincial ministry clerks to summarize bills.',
        ],
        [
          '2. Institutional Strengthening Agenda',
          'Reserve **Provincial Public Accounts Committee (PAC)** leadership strictly for the main opposition party by Assembly Rules.',
          'Mandate a **minimum 120 sitting-day annual calendar**, mandatory **60-day committee deliberation window** for non-money bills, and pre-enactment fiscal notes.',
          'Build a shared **Federal–Provincial Parliamentary Research Service** giving provincial MPs instant legal and OAG *Beruju* briefs.',
        ],
      ],
      conclusion:
        'Protected opposition PAC chairs, minimum legislative calendars, and analytical staff elevate provincial assemblies into genuine policy checks.',
    },
    ne: {
      title: 'प्रदेश सभाका विषयगत र लेखा समितिलाई कार्यपालिकामाथि प्रभावकारी बनाउने उपाय',
      question:
        'सत्ता समीकरण र छोटा अधिवेशनका कारण प्रदेश सभामा विधेयक र महालेखा प्रतिवेदनमाथि गम्भीर छलफल हुन सकेको छैन । प्रदेश सभाका विषयगत र सार्वजनिक लेखा समितिलाई सुदृढ गर्ने उपाय विवेचना गर्नुहोस् ।',
      introduction:
        'प्रदेश सभा मुख्यमन्त्री बनाउने–ढाल्ने अङ्कगणितमा सीमित नभई वर्षभरि कार्यपालिकाको निगरानी गर्ने सचेत विधायिका बन्नुपर्दछ ।',
      sections: [
        [
          '१. प्रदेश विधायिका कमजोर हुनुका कारण',
          'राजनीतिक अस्थिरतामा अधिवेशन अन्त्य गरी अध्यादेशबाट शासन गर्ने प्रवृत्ति र समितिमा कानुनी तथा वित्तीय विश्लेषक कर्मचारीको अभावले निगरानी निष्प्रभावी भएको छ ।',
        ],
        [
          '२. संस्थागत सुदृढीकरण',
          'प्रदेश नियमावलीमार्फत **सार्वजनिक लेखा समितिको सभापति अनिवार्य प्रतिपक्षलाई** दिनुपर्छ र वर्षमा कम्तीमा १२० दिन बैठक सुनिश्चित गरिनुपर्छ ।',
          'विधेयकमा ६० दिने समिति छानबिन अवधि र **सङ्घ–प्रदेश साझा संसदीय अनुसन्धान सेवा** स्थापना गरी बेरुजु तथा कानुनी विश्लेषण सशक्त पार्नुपर्छ ।',
        ],
      ],
      conclusion:
        'सशक्त प्रतिपक्षी लेखा समिति र विशेषज्ञ अनुसन्धान सेवाले प्रदेश सरकारलाई वित्तीय र विधायिकी अनुशासनमा बाँध्दछ ।',
    },
    rubric: [
      ['Diagnosed ordinance bypass, short sessions, and missing committee analysts.', 'अध्यादेश प्रवृत्ति, छोटो अधिवेशन र विश्लेषक अभाव देखाइएको ।'],
      ['Recommended opposition PAC chair, 120-day calendar, and shared Parliamentary Research Service.', 'प्रतिपक्षी लेखा सभापति, १२० दिने पात्रो र अनुसन्धान सेवा सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2333',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 5,
    sourceTitle: 'LGOA Chapter 6 & Consumer Committees (*Upabhokta Samiti*) Reform',
    sourcePath: FIN_PDF,
    en: {
      title: 'Reforming *Upabhokta Samiti* (Consumer Committees): Curbing Sub-Contracting Cartels',
      question:
        'Consumer Committees (*Upabhokta Samiti*), conceived to foster local ownership in small rural works, are widely hijacked by petty contractors (*Peti Thekka*) using heavy machinery. Suggest regulatory fixes.',
      introduction:
        'Original community-labor philosophy has degraded into informal contractor fronts bypassing competitive e-bidding below the Rs. 10 million threshold.',
      sections: [
        [
          '1. Where the Model Failed',
          'Using excavators while billing manual labor, forming fake beneficiary committees led by political cadres, and splitting Rs. 30 million roads into three Rs. 9.9 million consumer packages leak public funds.',
        ],
        [
          '2. Tighter Statutory Guardrails',
          'Lower the non-bid Consumer Committee cap to **Rs. 2.5–3 million exclusively for labor-intensive community maintenance**, enforce **mandatory ward-level biometric worker rosters and geo-tagged work logs**, and prosecute *Peti Thekka* sub-contracting under Corruption Prevention Act.',
        ],
      ],
      conclusion:
        'Restoring consumer committees strictly to genuine community-labor scales eliminates hidden contractor cartels.',
    },
    ne: {
      title: 'उपभोक्ता समितिमा पेटी ठेक्का (Peti Thekka) विकृति र सुधारका उपाय',
      question:
        'साना ग्रामीण विकासमा जनसहभागिता बढाउन ल्याइएको उपभोक्ता समिति प्रणाली डोजर प्रयोग र अदृश्य पेटी ठेक्कामा बदलिएको छ । यस विकृतिलाई रोक्ने कानुनी र प्राविधिक उपाय लेख्नुहोस् ।',
      introduction:
        'श्रमदान र स्थानीय अपनत्वको मर्म बोकेको उपभोक्ता समिति पद्धति प्रतिस्पर्धा छल्ने राजनीतिक ठेक्काको माध्यम बन्न पुगेको छ ।',
      sections: [
        [
          '१. विकृतिका रूप',
          'ठूला आयोजना टुक्र्याएर सीमामुनि राख्नु, डोजर चलाएर मानवीय श्रमको बिल भर्नु र वास्तविक लाभग्राहीको साटो कार्यकर्ता समिति बनाउनु मुख्य समस्या हुन् ।',
        ],
        [
          '२. कडा नियन्त्रण उपाय',
          'उपभोक्ता समितिको सीमा रू. २५–३० लाखमा झारी **शुद्ध श्रममूलक कार्यमा सीमित** गर्नुपर्छ, मजदुरको बायोमेट्रिक/ई–हाजिरी र जियो–ट्याग फोटो अनिवार्य गरी पेटी ठेक्कालाई भ्रष्टाचार मुद्दामा कारबाही गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'सीमा कटौती र डिजिटल श्रम प्रमाणीकरणले उपभोक्ता समितिलाई पुनः वास्तविक समुदायको हातमा फर्काउँछ ।',
    },
    rubric: [
      ['Exposed project splitting, excavator substitution, and proxy committees.', 'आयोजना टुक्र्याउने, डोजर र नक्कली समितिको विकृति देखाइएको ।'],
      ['Proposed lower cap, labor-only scope, biometric/geo-tag logs, and Peti-Thekka penalties.', 'सीमा घटाउने, श्रममूलक सर्त, बायोमेट्रिक र दण्ड सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2334',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 5,
    sourceTitle: 'Schedule 8 & Local Market Monitoring / Consumer Protection Act 2075',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Empowering Municipal Market Monitoring Without Arbitrary Harassment of Small Traders',
      question:
        'Under LGOA Section 11, Deputy Mayors lead local market monitoring teams that often stage seasonal festival raids rather than continuous food-safety compliance. Design a predictable year-round inspection model.',
      introduction:
        'Episodic Dashain–Tihar camera raids rarely improve daily hygiene or curb middleman price gouging in regional markets.',
      sections: [
        [
          '1. Flaws of Festival-Only Policing',
          'Without mobile food-testing kits or transparent price bulletins, sudden raids punish small retailers for expiry dates while ignoring wholesale syndicates.',
        ],
        [
          '2. Risk-Based Inspection Protocol',
          'Operate **monthly risk-ranked digital checklists**, deploy **DFTQC-calibrated rapid adulteration kits** at municipal wards, mandate dual-grade (*Green/Amber/Red*) hygiene placards, and allow 48-hour cure periods for minor labeling errors before sealing shops.',
        ],
      ],
      conclusion:
        'Routine scientific testing and hygiene grading build lasting consumer safety without arbitrary political raids.',
    },
    ne: {
      title: 'स्थानीय तहको बजार अनुगमन: चाडपर्वकेन्द्रित छापाको सट्टा नियमित र वैज्ञानिक प्रणाली',
      question:
        'उपप्रमुखको संयोजकत्वमा हुने स्थानीय बजार अनुगमन दसैँ–तिहारमा क्यामेरा अगाडि मात्र तात्ने गरेको छ । साना व्यापारीलाई अनावश्यक दुःख नदिई उपभोक्ता हित जोगाउने दिगो अनुगमन मोडल लेख्नुहोस् ।',
      introduction:
        'मौसमी प्रचारमुखी अनुगमनले थोक तहको कालोबजारी नछोई खुद्रा व्यापारीमा त्रास मात्र फैलाउने गरेको छ ।',
      sections: [
        [
          '१. वर्तमान अनुगमनको कमजोरी',
          'प्रयोगशाला परीक्षण र मूल्य सूचना प्रणालीबिना हुने आकस्मिक छापाले गुणस्तरमा दिगो सुधार नल्याई साना व्यवसायी मात्र निशानामा पर्दछन् ।',
        ],
        [
          '२. जोखिम–आधारित नियमित मोडल',
          'खाद्य प्रविधि गुण नियन्त्रण विभागसँगको समन्वयमा **द्रुत मिसावट परीक्षण किट, पसलमा हरियो/पहेंलो/रातो स्वच्छता स्टिकर** र सामान्य त्रुटिमा ४८ घण्टे सुधार अवसर दिने प्रणाली लागू गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'वैज्ञानिक परीक्षण र स्वच्छता वर्गीकरणले उपभोक्ता सुरक्षा र व्यवसायीको मर्यादा दुवै सुनिश्चित गर्दछ ।',
    },
    rubric: [
      ['Critiqued seasonal photo-op raids hitting retailers while sparing wholesalers.', 'चाडपर्व प्रचार र खुद्रामा सीमित छापाको आलोचना गरिएको ।'],
      ['Proposed rapid test kits, color-coded hygiene grading, and cure periods.', 'द्रुत किट, रङ्गीन स्टिकर र सुधार अवसर समेटिएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2335',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 10,
    sourceTitle: 'Schedule 8 & Municipal Urban Planning / Peri-Urban Land Pooling',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Combating Unplanned Urban Sprawl Through Municipal Land Pooling & Agricultural Zoning',
      question:
        'Unregulated land plotting (*Ploting*) consumes fertile Terai farmland and valley floodplains before municipalities install roads or sewers. Examine how municipalities should combine Land Use Act 2076 zoning with participatory Land Pooling.',
      introduction:
        'Retrofitting drains and 6-meter roads after chaotic private *ploting* costs municipalities ten times more than proactive urban spatial planning.',
      sections: [
        [
          '1. Root Failures in Urban Land Governance',
          'Over half of Nepal’s 753 units delayed classifying 10 statutory Land Use Zones under the Land Use Act 2076, enabling unchecked agricultural fragmentation.',
          'Brokers register narrow 3-meter dead-end parcels through *Kitta-kat*, passing future flood and utility burdens onto mayors.',
        ],
        [
          '2. Participatory Land Pooling & Zoning Enforcement',
          'Enforce **geo-fenced Agricultural & Floodplain No-Build Rings** inside digital Malpot registration so non-conforming *Kitta-kat* blocks automatically at the counter.',
          'Scale **Municipal Land Pooling** (*Jagga Ekikaran*): landowners contribute 25%–30% area for 8-meter paved grids, parks, and underground utilities while seeing the remaining 70% serviced plot triple in market value.',
          'Reward compliant palikas with **Town Development Fund (TDF)** soft infrastructure loans.',
        ],
      ],
      conclusion:
        'Blocking speculative *Kitta-kat* digitally while sharing land-pooling upside delivers orderly, flood-resilient Nepali cities.',
    },
    ne: {
      title: 'अव्यवस्थित प्लटिङ नियन्त्रण: भू–उपयोग ऐन र जग्गा एकीकरण (Land Pooling)',
      question:
        'सडक र ढलको पूर्वाधारबिना जथाभाबी जग्गा खण्डीकरण हुँदा खेतीयोग्य भूमि र बाढी क्षेत्र मासिएका छन् । भू–उपयोग ऐन २०७६ को वर्गीकरण र जग्गा एकीकरणमार्फत व्यवस्थित सहर निर्माण गर्ने उपाय लेख्नुहोस् ।',
      introduction:
        'पहिले बस्ती बसेपछि साँघुरा गल्लीमा पछि ढल र बाटो खोज्नुपर्दा सहरी पालिकाको पुँजी दसौँ गुणा खेर गइरहेको छ ।',
      sections: [
        [
          '१. अव्यवस्थित सहरीकरणका कारण',
          'धेरै स्थानीय तहले भू–उपयोग ऐन अनुसार १० क्षेत्र वर्गीकरण नगर्दा र मालपोतमा साँघुरा ३ मिटर बाटोमा कित्ताकाट नरोकिँदा कृषि भूमि मासिएको छ ।',
        ],
        [
          '२. भू–उपयोग र जग्गा एकीकरण समाधान',
          'डिजिटल मालपोत प्रणालीमै **कृषि र बाढी क्षेत्रको कित्ताकाट स्वचालित रोक्का** गरिनुपर्छ ।',
          'जग्गाधनीको २५%–३०% जग्गा योगदानबाट ८ मिटर सडक, पार्क र ढल निर्माण गरी बाँकी ७०% जग्गाको मूल्य दोब्बर–तेब्बर बनाउने **सहमतिपूर्ण जग्गा एकीकरण** विस्तार गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'डिजिटल कित्ताकाट नियन्त्रण र सहभागितामूलक जग्गा एकीकरणले सुरक्षित, हरित र व्यवस्थित सहरको जग बसाल्दछ ।',
    },
    rubric: [
      ['Linked delayed Land Use Act zoning and narrow Kitta-kat to retrofit cost explosion.', 'भू–उपयोग वर्गीकरण ढिलाइ र साँघुरो कित्ताकाटको असर देखाइएको ।'],
      ['Detailed digital Malpot geofencing and value-creating Land Pooling.', 'डिजिटल मालपोत रोक्का र जग्गा एकीकरणको लाभ–बाँडफाँड दिइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2336',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 5,
    sourceTitle: 'Schedule 8 & Disaster Risk Reduction and Management Act 2074',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Operationalizing Local Disaster Management Funds & Pre-Positioned Relief',
      question:
        'Municipal disaster committees frequently sit idle until monsoon floods hit, triggering chaotic last-minute cash procurement. Outline a proactive local DRR governance protocol.',
      introduction:
        'Nepal’s DRRM Act 2074 places primary first-responder leadership on mayors and rural municipality chairs.',
      sections: [
        [
          '1. Reactive Relief Traps',
          'Empty emergency warehouses, unmapped vulnerable elderly households, and ad-hoc political tarp distribution cause fatal first-48-hour delays.',
        ],
        [
          '2. Pre-Monsoon Preparedness Mandate',
          'Maintain a **non-lapsable Local Disaster Fund** (≥ 2% of internal/equalization budget), pre-position modular Bailey/shelter stocks with vetted **Standing Framework Contracts**, and integrate community early-warning sirens with ward social-security registries.',
        ],
      ],
      conclusion:
        'Standing supplier contracts and ward vulnerability maps cut emergency response time from days to hours.',
    },
    ne: {
      title: 'स्थानीय विपद् व्यवस्थापन कोष र पूर्वतयारीमा आधारित प्रतिक्रिया प्रणाली',
      question:
        'विपद् जोखिम न्यूनीकरण तथा व्यवस्थापन ऐन २०७४ अनुसार स्थानीय तह प्रथम उद्धारकर्ता भए पनि विपद् आएपछि मात्र हतारमा सामग्री किन्ने प्रवृत्ति छ । सक्रिय स्थानीय विपद् शासनको ढाँचा लेख्नुहोस् ।',
      introduction:
        'विपद्पछिको हतारो खरिदले समयमा राहत नपुग्ने र अनावश्यक बेरुजु बढ्ने दोहोरो समस्या निम्त्याउँछ ।',
      sections: [
        [
          '१. प्रतिक्रियामुखी कार्यशैलीका कमजोरी',
          'आपत्कालीन गोदाम रित्तै रहनु, संकटासन्न वृद्ध–अपाङ्गता विवरण नहुनु र विपद्पछि महँगो दरमा खरिद गर्नु मुख्य कमजोरी हुन् ।',
        ],
        [
          '२. पूर्वतयारी र ढाँचागत सम्झौता',
          'कम्तीमा २% बजेटको **अक्षय विपद् कोष**, आपूर्तिकर्तासँग मनसुनअगावै **सञ्चित दर–सम्झौता (Framework Contract)** तथा सामाजिक सुरक्षा सूचीमा आधारित पूर्वसूचना प्रणाली लागू गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'अग्रिम दर–सम्झौता र वडास्तरीय संकटासन्न नक्साले पहिलो ४८ घण्टाको उद्धारलाई जीवनरक्षक बनाउँछ ।',
    },
    rubric: [
      ['Highlighted first-48-hour delays from reactive last-minute procurement.', 'अन्तिम क्षणको खरिदले ४८ घण्टे उद्धार ढिलो हुने देखाइएको ।'],
      ['Proposed non-lapsable DRR fund, standing framework contracts, and ward registries.', 'अक्षय कोष, ढाँचागत सम्झौता र वडा संकटासन्न सूची सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2337',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 5,
    sourceTitle: 'Schedule 8 & Municipal Solid Waste Circular Governance',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Devolving Source Segregation & Composting to Urban Wards',
      question:
        'Centralized landfill haulage consumes massive municipal budgets while over 60% of Nepali urban waste is biodegradable organic matter. Propose a ward-level circular waste governance policy.',
      introduction:
        'Treating wet kitchen waste as landfill garbage turns valuable soil compost into toxic methane and leachate.',
      sections: [
        [
          '1. Flaws of End-of-Pipe Tipping Contracts',
          'Paying private haulers *per ton dumped* incentivizes heavy mixed collection rather than source reduction.',
        ],
        [
          '2. Ward Segregation & Polluter-Pays Incentives',
          'Enforce **split collection days** (wet vs dry), distribute subsidized household compost bins/vermi-kits, pay private operators **per-household cleanliness & diversion KPIs**, and rebate 25% of waste fees for verified zero-organic wards.',
        ],
      ],
      conclusion:
        'Diverting organic waste at the ward gate cuts hauling bills in half while turning landfills into manageable dry-recovery sites.',
    },
    ne: {
      title: 'वडा तहबाटै स्रोतमा फोहर वर्गीकरण र कम्पोस्टिङ शासन प्रणाली',
      question:
        'नेपाली सहरी फोहरको ६०% भन्दा बढी जैविक अंश हुँदाहुँदै सबै फोहर ल्यान्डफिलमा फाल्दा ढुवानी खर्च र विवाद बढेको छ । वडास्तरीय चक्रीय फोहर व्यवस्थापन नीति सुझाउनुहोस् ।',
      introduction:
        'कुहिने र नकुहिने फोहर मिसाएर फाल्नु भनेको मलिलो कम्पोस्टलाई विषालु ग्यास र लिचेटमा रूपान्तरण गर्नु हो ।',
      sections: [
        [
          '१. तौल–आधारित ठेक्काको दोष',
          'फालेको टनको आधारमा निजी संकलकलाई भुक्तानी दिँदा फोहर घटाउनुको साटो तौल बढाउने उल्टो प्रोत्साहन हुन्छ ।',
        ],
        [
          '२. वडा वर्गीकरण र प्रोत्साहन',
          '**कुहिने र नकुहिने फरक बार सङ्कलन**, घरधुरी कम्पोस्ट बिन अनुदान, **फोहर न्यूनीकरण सूचक (Diversion KPI)** का आधारमा भुक्तानी र शून्य–जैविक वडालाई शुल्क छुट दिइनुपर्छ ।',
        ],
      ],
      conclusion:
        'घर–आँगनमै जैविक फोहर व्यवस्थापन हुँदा ल्यान्डफिलको आयु र नगरको ढुवानी बचत दुवै दोब्बर हुन्छ ।',
    },
    rubric: [
      ['Critiqued per-ton hauling contracts creating perverse volume incentives.', 'टनको आधारमा भुक्तानीले फोहर बढाउने विकृति देखाइएको ।'],
      ['Recommended split-day collection, household composting, and diversion-KPI contracts.', 'फरक बार सङ्कलन, कम्पोस्ट अनुदान र न्यूनीकरण KPI सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2338',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 10,
    sourceTitle: 'Schedule 8/9 & Cooperative Regulation Crisis (Municipal vs Federal vs Province)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Multi-Tier Cooperative Regulation Failure: Lessons from Deposit Default Crises',
      question:
        'Dividing savings-and-credit cooperatives across Municipal, Provincial, and Federal jurisdictions left thousands of small depositors defrauded due to weak inspection. Analyze the regulatory failure and propose a unified prudential framework.',
      introduction:
        'Over 30,000 cooperatives mobilized billions in household savings without matching banking-grade supervision under Nepal’s post-2017 jurisdictional split.',
      sections: [
        [
          '1. Causes of the Prudential Vacuum',
          'Municipalities inheriting over 80% of cooperatives had zero chartered accountants or off-site reporting portals to audit balance sheets.',
          'Split registration let troubled operators open sister branches across provincial lines while hiding related-party real-estate loans.',
          'Dual exemption outside Nepal Rastra Bank (NRB) prudential rules enabled shadow-banking mismatch (*short deposits into illiquid land*).',
        ],
        [
          '2. Unified Regulatory & Deposit-Recovery Architecture',
          'Establish an empowered **National Cooperative Regulatory Authority (NCRA)** setting binding capital-adequacy, liquidity, and single-borrower ceilings—regardless of whether a cooperative operates inside one ward or nationwide.',
          'Bring mega savings cooperatives (> Rs. 500M assets) directly under **NRB–NCRA Joint Prudential Supervision** and mandatory **Credit Information Bureau (CIB) blacklisting**.',
          'Operate a fast-track **Asset Recovery Tribunal** liquidating directors’ frozen collateral directly to small depositors (< Rs. 500,000 first).',
        ],
      ],
      conclusion:
        'Small-savers’ trust cannot hinge on municipal clerical capacity; centralized prudential ratios and real-time asset recovery are non-negotiable.',
    },
    ne: {
      title: 'सहकारी क्षेत्रको तीन–तह नियमन विफलता र बचतकर्ता सुरक्षाको एकीकृत ढाँचा',
      question:
        'सहकारीको दर्ता र नियमन तीन तहमा विभाजन गरिए पनि कमजोर निरीक्षणका कारण हजारौँ बचतकर्ताको रकम डुबेको छ । नियमन विफलताको कारण र एकीकृत सुधार ढाँचा प्रस्तुत गर्नुहोस् ।',
      introduction:
        'बैंकसरह निक्षेप सङ्कलन गर्ने हजारौँ सहकारीलाई सक्षम वित्तीय सुपरिवेक्षणबिना स्थानीय तहमा सार्दा गम्भीर बचत सङ्कट निम्तियो ।',
      sections: [
        [
          '१. नियमन शून्यताका कारण',
          '८०% भन्दा बढी सहकारी पाएका पालिकासँग चार्टर्ड एकाउन्टेन्ट र वासलात जाँच्ने डिजिटल प्रणाली नै थिएन ।',
          'राष्ट्र बैंकको नियमनबाहिर रहेर सञ्चालकले छोटो अवधिको बचत अनुत्पादक घरजग्गामा फसाउँदा तरलता सङ्कट गहिरियो ।',
        ],
        [
          '२. एकीकृत नियमन र बचत फिर्ता संरचना',
          'अधिकारसम्पन्न **राष्ट्रिय सहकारी नियमन प्राधिकरण** मार्फत सबै तहका सहकारीमा समान पुँजी पर्याप्तता, तरलता अनुपात र कर्जा सूचना केन्द्रमा आबद्धता अनिवार्य गर्नुपर्छ ।',
          'रू. ५० करोडभन्दा ठूला सहकारीमा राष्ट्र बैंकको संयुक्त निरीक्षण र **द्रुत सम्पत्ति लिलामी न्यायाधिकरण** बाट साना बचतकर्तालाई प्राथमिकतामा फिर्ता दिइनुपर्छ ।',
        ],
      ],
      conclusion:
        'साना बचतकर्ताको पसिना जोगाउन विकेन्द्रीत उदारता होइन कडा केन्द्रीकृत वित्तीय मापदण्ड अपरिहार्य छ ।',
    },
    rubric: [
      ['Diagnosed municipal audit incapacity, jurisdictional arbitrage, and maturity mismatch.', 'पालिकाको लेखा–अक्षमता, क्षेत्राधिकार छली र तरलता असन्तुलन देखाइएको ।'],
      ['Proposed National Cooperative Regulatory Authority, CIB linkage, and priority asset recovery.', 'नियमन प्राधिकरण, कर्जा सूचना र प्राथमिकता बचत फिर्ता सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2339',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 5,
    sourceTitle: 'Constitution Articles 234 & 235 — Inter-Provincial Council & Coordination Councils',
    sourcePath: CONST_PDF,
    en: {
      title: 'Making Articles 234 & 235 Work: From Sporadic Summits to Permanent Federal Secretariats',
      question:
        'Despite constitutional mechanisms like the Inter-Provincial Council (Art. 234) and National Coordination Council (Art. 235), federal–provincial friction persists over police, lands, and civil service laws. How can these councils be institutionalized?',
      introduction:
        'Cooperative federalism falters when coordination councils convene only once every two years for photo-ops without binding follow-through.',
      sections: [
        [
          '1. Institutional Deficit',
          'Councils lack permanent technical secretariats, scheduled quarterly calendars, and dispute-resolution time limits.',
        ],
        [
          '2. Binding Procedural Fixes',
          'Mandate **quarterly Inter-Provincial & National Coordination Council sittings** with published action matrices, an independent **OPMCM Federalism Facilitation Desk**, and mandatory **prior Provincial consultation** on Schedule 7/9 concurrent bills before tabling in Federal Parliament.',
        ],
      ],
      conclusion:
        'Predictable quarterly agendas and pre-legislative consultation prevent costly Supreme Court federalism battles later.',
    },
    ne: {
      title: 'अन्तर–प्रदेश परिषद् (धारा २३४) र राष्ट्रिय समन्वय परिषद् (धारा २३५) को संस्थागत सक्रियता',
      question:
        'धारा २३४ र २३५ मा समन्वयकारी परिषद् रहे पनि प्रहरी, निजामती र भूमि अधिकारमा सङ्घ–प्रदेश विवाद कायमै छ । यी परिषद्लाई नियमित र परिणाममुखी बनाउने उपाय लेख्नुहोस् ।',
      introduction:
        'सहकारी सङ्घीयताको मेरुदण्ड मानिएका समन्वय परिषद्हरू वर्षौँसम्म बैठक नबस्दा विवाद अदालतसम्म पुग्ने गरेका छन् ।',
      sections: [
        [
          '१. संस्थागत कमजोरी',
          'स्थायी प्राविधिक सचिवालय, नियमित बैठक पात्रो र विवाद समाधान समयसीमाको अभावले परिषद् औपचारिक फोरममा सीमित भएका छन् ।',
        ],
        [
          '२. बाध्यकारी कार्यतालिका र पूर्व–परामर्श',
          'प्रत्येक **त्रैमासिक अनिवार्य बैठक**, प्रधानमन्त्री कार्यालयमा स्थायी **सङ्घीयता समन्वय डेस्क** र अनुसूची ७/९ का साझा विधेयक संसद्मा लैजानुअघि अनिवार्य प्रदेश परामर्शको नियम बनाइनुपर्छ ।',
        ],
      ],
      conclusion:
        'नियमित त्रैमासिक संवाद र पूर्व–विधायिकी परामर्शले सङ्घीय विवादलाई अदालत होइन राजनीतिक सहमतिबाटै टुङ्ग्याउँछ ।',
    },
    rubric: [
      ['Noted irregular meetings and absence of permanent technical secretariats.', 'अनियमित बैठक र स्थायी सचिवालयको अभाव देखाइएको ।'],
      ['Proposed quarterly calendars, action matrices, and mandatory concurrent-bill consultation.', 'त्रैमासिक तालिका, कार्यतालिका र साझा विधेयक परामर्श सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2340',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 5,
    sourceTitle: 'Schedule 8 & Equalizing Remote Mountain Palikas (Karnali / Sudurpashchim)',
    sourcePath: FED_PDF,
    en: {
      title: 'Tailoring Asymmetric Support for High-Mountain Rural Municipalities',
      question:
        'Treating Dolpa’s remote rural municipalities under identical staffing, procurement, and fiscal rules as Kathmandu Metro breeds systemic paralysis. Propose asymmetric governance solutions.',
      introduction:
        'Uniform administrative templates ignore extreme altitude, 4-month snow closures, and thin contractor markets across remote Himalayan units.',
      sections: [
        [
          '1. One-Size-Fits-All Failure',
          'Single-window deadlines designed for Tarai plains trigger unspent *Asare* freezes in mountains where construction runs only April–October.',
        ],
        [
          '2. Asymmetric Constitutional Tweaks',
          'Introduce **shifted Mountain Fiscal Execution Calendars** (multi-year non-lapsable carryovers), **shared engineering hubs** serving 3–4 adjacent rural palikas, **2-year mandatory hardship postings tied to promotion marks**, and solar/satellite VSAT digital counters.',
        ],
      ],
      conclusion:
        'Asymmetric operational rules deliver equal constitutional dignity without forcing Himalayan councils into urban molds.',
    },
    ne: {
      title: 'हिमाली र दुर्गम गाउँपालिकाका लागि असमान वा अनुकूलित (Asymmetric) शासन व्यवस्था',
      question:
        'काठमाडौँ महानगर र डोल्पाको दुर्गम गाउँपालिकालाई एउटै खरिद, दरबन्दी र असारे बजेट नियममा बाँध्दा काम अड्किने गरेको छ । हिमाली पालिकाका लागि अनुकूलित शासन उपाय लेख्नुहोस् ।',
      introduction:
        'भौगोलिक विकटता, हिउँदको बन्दी र ठेकेदार अभावलाई बेवास्ता गरी लागू गरिएको एकरूप प्रशासनिक ढाँचाले हिमाली विकास पछि परेको छ ।',
      sections: [
        [
          '१. एकरूप नियमको असफलता',
          'तराई र सहरको मौसमी पात्रो अनुसार चल्ने असारे भुक्तानी नियमले वैशाख–असोज मात्र काम हुने हिमाली क्षेत्रमा बजेट फ्रिज गराउँछ ।',
        ],
        [
          '२. भौगोलिक अनुकूलन उपाय',
          'हिमाली तहमा **सञ्चित (Non-Lapsable) बहुवर्षीय पुँजीगत खाता**, ३–४ पालिका जोड्ने **साझा प्राविधिक एकाइ**, बढुवासँग जोडिएको **दुर्गम सेवा ग्यारेन्टी** र सौर्य–स्याटेलाइट ई–सेवा लागू गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'भूगोल सुहाउँदो लचिलो वित्तीय र जनशक्ति नीतिले मात्र दुर्गम नागरिकलाई समान सङ्घीय लाभ दिलाउँछ ।',
    },
    rubric: [
      ['Highlighted snow-season construction mismatch and contractor scarcity.', 'मौसमी निर्माण अन्तर र ठेकेदार अभाव स्पष्ट पारिएको ।'],
      ['Proposed non-lapsable carryovers, shared engineering hubs, and hardship career incentives.', 'सञ्चित बजेट, साझा प्राविधिक र दुर्गम बढुवा लिङ्क सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2341',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 10,
    sourceTitle: 'LGOA & Good Governance Act — Citizen Charters (*Nagarik Wadapatra*) Modernization',
    sourcePath: GG_PDF,
    en: {
      title: 'Digitizing *Nagarik Wadapatra* & Automated Ward Service SLAs',
      question:
        'Static painted Citizen Charters (*Nagarik Wadapatra*) on municipal walls rarely shield citizens from missing signatures or hidden *Kharidari* middlemen (*Bichauliya*). Design a digital SLA-backed service counter.',
      introduction:
        'Good Governance Act 2064 mandates clear Citizen Charters, yet passive boards offer zero automatic remedy when files stall illegally.',
      sections: [
        [
          '1. Why Wall Boards Fail Citizens',
          'Citizens cannot prove the exact timestamp they submitted documents, letting clerks bounce applications repeatedly for missing photocopies.',
          'Middlemen thrive on opacity, fee confusion, and unlogged oral file rejections.',
        ],
        [
          '2. Digital Token, SLA Escalation & Fee Transparency',
          'Issue **SMS/QR Timestamped Receipts** at a unified front desk; once uploaded, backend staff cannot demand unprinted extra documents outside the published checklist.',
          'Install an **Automated Escalation Timer** that alerts the CAO/Deputy Mayor automatically if a Ward Recommendation or Business Registration exceeds its 24-hour/3-day SLA.',
          'Mandate **QR/ConnectIPS cashless fee receipts** and compensate verifiable SLA delays via a nominal fee waiver.',
        ],
      ],
      conclusion:
        'Converting painted wall charters into timestamped digital SLAs drives out *Bichauliya* middlemen and restores trust at the ward counter.',
    },
    ne: {
      title: 'भित्ते नागरिक बडापत्रलाई डिजिटल टाइम–स्ट्याम्प र स्वतः निगरानी सेवामा रूपान्तरण',
      question:
        'सरकारी कार्यालयका भित्तामा टाँसिएका नागरिक बडापत्रले ढिलासुस्ती र बिचौलिया रोक्न सकेका छैनन् । समयसीमा ग्यारेन्टी सहितको डिजिटल सेवा काउन्टरको ढाँचा प्रस्तुत गर्नुहोस् ।',
      introduction:
        'सुशासन ऐन २०६४ ले नागरिक बडापत्र अनिवार्य गरे पनि कागज बुझाएको समय प्रमाणित नहुँदा सेवाग्राहीले न्याय पाउँदैनन् ।',
      sections: [
        [
          '१. भित्ते बडापत्र असफल हुनुका कारण',
          'दर्ता मिति–समयको डिजिटल प्रमाण नहुँदा र मौखिक रूपमा कागज नपुगेको भनी फर्काउँदा बिचौलियाले चलखेल गर्ने अवसर पाउँछन् ।',
        ],
        [
          '२. डिजिटल SLA र नगदरहित काउन्टर',
          'एकीकृत फ्रन्ट डेस्कबाट **QR/SMS टाइम–स्ट्याम्प रसिद** जारी गरी निर्धारित समय (जस्तै २४ घण्टा/३ दिन) नाघेमा प्रमुख प्रशासकीय अधिकृतको ड्यासबोर्डमा स्वतः अलर्ट जाने **Automated Escalation** राखिनुपर्छ ।',
          'शुल्क भुक्तानी पूर्णतः QR/डिजिटल बनाउँदै अकारण ढिलाइ भए सेवा शुल्क छुट वा क्षतिपूर्ति दिनुपर्छ ।',
        ],
      ],
      conclusion:
        'समय–अङ्कित डिजिटल बडापत्रले कार्यालयको ढिलासुस्तीलाई मापनयोग्य उत्तरदायित्वमा रूपान्तरण गर्दछ ।',
    },
    rubric: [
      ['Identified missing submission timestamps and oral rejections feeding Bichauliya.', 'दर्ता समय अभाव र मौखिक फिर्ताले बिचौलिया बढेको देखाइएको ।'],
      ['Designed QR timestamps, auto-escalation alerts, cashless QR fees, and delay waivers.', 'QR टाइम–स्ट्याम्प, स्वतः अलर्ट र नगदरहित शुल्क सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2342',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 5,
    sourceTitle: 'Schedule 8 & Municipal Agricultural Extension Services',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Fixing Weak Municipal Agriculture & Veterinary Units After District Center Abolition',
      question:
        'Replacing technical District Agriculture Offices (DADOs) with thin one-person ward JTA desks disrupted seed certification, soil labs, and livestock outbreak control. How should provinces and palikas rebuild extension capacity?',
      introduction:
        'Devolving agriculture without preserving technical backstopping severed smallholders from research labs and veterinary diagnostics.',
      sections: [
        [
          '1. Post-Transition Extension Gap',
          'Palika agriculture officers spend 80% of time distributing subsidized plastic crates and handouts rather than diagnosing crop pests or coordinating cold chains.',
        ],
        [
          '2. Hub-and-Spoke Agro-Governance',
          'Link ward JTA/Vet technicians through **Provincial Mobile Soil & Veterinary Diagnostic Hubs**, channel municipal subsidies strictly into **output-based minimum support grants**, and partner with local agro-cooperatives for warehouse-receipt storage.',
        ],
      ],
      conclusion:
        'Combining provincial technical hubs with municipal last-mile JTAs restores scientific farming support without re-centralizing local priorities.',
    },
    ne: {
      title: 'जिल्ला कृषि कार्यालय विघटनपछिको प्राविधिक सेवा खाडल र स्थानीय कृषि विस्तार सुधार',
      question:
        'जिल्लास्तरका कृषि र पशु सेवा कार्यालय हटेपछि पालिकाका एक–दुई जना जेटिएबाट माटो परीक्षण, बीउ प्रमाणीकरण र रोग नियन्त्रण कमजोर भएको छ । सेवा सुधार्ने उपाय लेख्नुहोस् ।',
      introduction:
        'कृषि अधिकार स्थानीय तहमा गए पनि प्रयोगशाला र विशेषज्ञ सहयोग नजोडिँदा किसानले प्राविधिक सेवा गुमाएका छन् ।',
      sections: [
        [
          '१. सेवा प्रवाहको समस्या',
          'पालिकाका कृषि प्राविधिकहरू बाली रोग उपचारभन्दा राजनीतिक अनुदान र क्रेट बाँड्नमै अल्झिएका छन् ।',
        ],
        [
          '२. हब–एन्ड–स्पोक प्राविधिक मोडल',
          'प्रदेशस्तरीय **मोबाइल माटो तथा पशु प्रयोगशाला हब** सँग वडाका जेटिएलाई जोडी राजनीतिक अनुदानको सट्टा **उत्पादनमा आधारित न्यूनतम समर्थन र गोदाम–रसिद ऋण** प्रवर्द्धन गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'प्रदेश प्रयोगशाला र स्थानीय प्राविधिकको सहकार्यले कृषि सेवालाई अनुदान वितरणबाट उत्पादनमुखी विज्ञानमा फर्काउँछ ।',
    },
    rubric: [
      ['Noted loss of DADO technical depth and subsidy-heavy JTA workloads.', 'प्राविधिक गहिराइ गुमेको र अनुदान वितरणमुखी कार्यशैली देखाइएको ।'],
      ['Proposed provincial lab hubs paired with municipal JTAs and output incentives.', 'प्रदेश प्रयोगशाला हब र उत्पादन–आधारित प्रोत्साहन सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2343',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 5,
    sourceTitle: 'Schedule 8 & Vital Events Registration / Digital Civil Registry',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Universalizing Ward-Level Vital Events Registration (VERSP) & Preventing Exclusion',
      question:
        'Birth, marriage, and death registrations form the legal gateway to citizenship, schooling, and social pensions, yet statelessness and single-mother registration hurdles persist at wards. Suggest administrative fixes.',
      introduction:
        'Under the National Identity and Civil Registration Act, local Ward Secretaries act as frontline civil registrars.',
      sections: [
        [
          '1. Gatekeeping Barriers',
          'Ward clerks unlawfully demand father’s citizenship before registering births of children born to single mothers or migrant workers, causing lifelong undocumented marginalization.',
        ],
        [
          '2. Inclusive Digital Ward Registries',
          'Strictly enforce **hospital-birth instant e-notification** linking birthing centers to Ward VERSP, train ward registrars that **mother’s self-declaration suffices** under Supreme Court mandates, and waive late-registration penalties for Dalit, Musahar, and Chepang families.',
        ],
      ],
      conclusion:
        'Automatic hospital-to-ward civil links eliminate clerical gatekeeping and secure legal identity from birth.',
    },
    ne: {
      title: 'वडास्तरीय व्यक्तिगत घटना दर्ता (VERSP) मा समावेशीकरण र बहिष्करण अन्त्य',
      question:
        'जन्म, मृत्यु र विवाह दर्ता नागरिकता र सामाजिक सुरक्षाको आधार भए पनि एकल आमा र विपन्न परिवारलाई वडा सचिवले अनावश्यक कागजात मागी वञ्चित गर्ने गरेका छन् । सुधारका उपाय लेख्नुहोस् ।',
      introduction:
        'पञ्जीकरण ऐन अनुसार वडा तह व्यक्तिगत घटना दर्ताको प्रथम ढोका हो तर व्यावहारिक अवरोधले सीमान्तकृत बालबालिका राज्यविहीन बन्ने जोखिम छ ।',
      sections: [
        [
          '१. प्रशासनिक अवरोध',
          'एकल आमा वा वैदेशिक रोजगारीमा बेपत्ता बाबुको नागरिकता खोज्दै जन्म दर्ता रोक्नु सर्वोच्च अदालतको आदेश र बालअधिकार विपरीत छ ।',
        ],
        [
          '२. समावेशी डिजिटल सुधार',
          '**अस्पताल र बर्थिङ सेन्टरबाटै वडा पञ्जीकरण प्रणालीमा स्वतः सूचना**, आमाको स्वघोषणामा जन्म दर्ताको कडा पालना र अतिविपन्न समुदायमा ढिलाइ जरिवाना पूर्ण मिनाहा लागू गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'बर्थिङ सेन्टर–वडा डिजिटल जडान र संवेदनशील पञ्जीकाधिकारीले प्रत्येक नागरिकको जन्मसिद्ध पहिचान सुरक्षित गर्दछन् ।',
    },
    rubric: [
      ['Exposed unlawful paternal-citizenship barriers against single-mother birth registration.', 'बाबुको नागरिकता खोजेर जन्म दर्ता रोक्ने अवरोध औँल्याइएको ।'],
      ['Proposed hospital-to-ward e-links, mother-declaration enforcement, and fee waivers.', 'अस्पताल–वडा जडान, आमाको घोषणा र जरिवाना मिनाहा दिइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2344',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 10,
    sourceTitle: 'Schedule 8 & Municipal Tourism, Advertisement & Business Tax Harmonization',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Eliminating Overlapping Municipal Taxes (*Dohoro Kar*) Along Inter-City Highway Corridors',
      question:
        'Multiple municipalities along national highways impose overlapping *Kawadi* (scrap), agro-produce, and hoarding-board levies—raising logistics costs and violating national market unity. Design a harmonious local tax regime.',
      introduction:
        'Fiscal federalism fails when local borders turn into internal customs checkpoints taxing goods merely passing through on highways.',
      sections: [
        [
          '1. Illegal Transit Checkpoints (*Chungi Kar*)',
          'Contracting roadside toll barriers to collect scrap, livestock, or agricultural transit fees recreates banned *Chungi* taxes and triggers cascading inflation.',
          'Divergent local business tax definitions force multi-branch telecoms, banks, and logistics firms to pay repetitive municipal registrations.',
        ],
        [
          '2. National Market Integrity & One-Portal Business Tax',
          'Strictly enforce **Article 236 (Freedom of Inter-Provincial/Local Goods Movement)**: abolish all highway checkpost scrap/agro levies via immediate Ministry of Finance–MoFAGA clawbacks from non-compliant palikas’ equalization grants.',
          'Standardize a **Maximum Rate Band** for Business Tax inside NNRFC guidelines, with single digital registration routed by physical outlet footprint.',
          'Restrict tourism/heritage entry fees strictly to non-resident leisure zones with published electronic receipts.',
        ],
      ],
      conclusion:
        'Grant clawbacks against illegal highway barriers protect Nepal’s single internal market while channeling municipalities toward legitimate property and service levies.',
    },
    ne: {
      title: 'राजमार्ग करिडोरमा स्थानीय तहको दोहोरो र निकासी–पैठारी कर (*Dohoro Kar*) अन्त्य',
      question:
        'राजमार्गका विभिन्न पालिकाले कबाडी, कृषि उपज र ढुवानीमा ढाट राखी दोहोरो कर असुल्दा आन्तरिक बजार र संवैधानिक व्यापार स्वतन्त्रता खलबलिएको छ । एकीकृत कर सुधार उपाय विवेचना गर्नुहोस् ।',
      introduction:
        'संविधानको धारा २३६ ले देशभित्र वस्तु ओसारपसारमा अवरोध गर्न निषेध गरे पनि स्थानीय कर ठेक्काले आन्तरिक भन्सारको झल्को दिने गरेको छ ।',
      sections: [
        [
          '१. अवैध कर र व्यावसायिक दोहोरोपन',
          'राजमार्गमा ढाट राखेर कबाडी र कृषि उपजमा निकासी शुल्क उठाउनु अवैध चुङ्गी करको पुनरागमन हो जसले महँगी बढाउँछ ।',
          'फरक–फरक व्यवसाय कर परिभाषाले शाखा खोल्ने बैंक तथा सेवा उद्योगलाई दोहोरो करको मार परेको छ ।',
        ],
        [
          '२. बजार एकता र डिजिटल कर सुधार',
          'धारा २३६ विपरीत ढाट राख्ने पालिकाको **समानीकरण अनुदानबाट स्वतः रकम कट्टा** गर्ने कडा कारबाही गरिनुपर्छ ।',
          'व्यवसाय करका लागि **वित्त आयोगको अधिकतम दर सीमा** तोकी सेवाको भौतिक शाखाका आधारमा एकद्वार डिजिटल कर भुक्तानी लागू गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'अवैध ढाट करमा अनुदान कट्टा र व्यवसाय करको राष्ट्रिय सीमाले एकीकृत आन्तरिक बजारलाई सुरक्षित गर्दछ ।',
    },
    rubric: [
      ['Cited Article 236 market unity and exposed highway transit barriers as banned Chungi levies.', 'धारा २३६ को मर्म र राजमार्ग ढाट करको अवैधता स्पष्ट पारिएको ।'],
      ['Proposed equalization-grant clawbacks, NNRFC business-tax caps, and e-receipts.', 'अनुदान कट्टा, अधिकतम दर सीमा र डिजिटल रसिद सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2345',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 5,
    sourceTitle: 'LGOA Section 16 & Deputy Mayor / Executive Checks Inside Municipalities',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Balancing Mayoral Authority & Deputy Mayor / Executive Collective Accountability',
      question:
        'Because mayors are directly elected while ward chairs form the Municipal Executive (*Karyapalika*), deadlocks or collusion between them either paralyze budgets past Ashadh 10 or enable unopposed corruption. How can internal municipal checks be strengthened?',
      introduction:
        'Unlike parliamentary provincial cabinets, Nepal’s local governments blend a directly elected executive Mayor with an elected *Karyapalika* board.',
      sections: [
        [
          '1. Two Polar Dysfunctions',
          'When mayors lack a *Karyapalika* majority, partisan boycotts stall budget passage beyond the statutory Ashadh 10 deadline; when all parties collude (*Bhagbanda*), zero scrutiny occurs.',
        ],
        [
          '2. Institutional Deadlock Breakers & Minority Audits',
          'Mandate automatic **15% equalization grant deductions** for late Ashadh 10 budgets, create a **statutory Minority/Opposition Public Accounts Chair**, and empower the **Deputy Mayor’s Monitoring Committee** with independent technical staff.',
        ],
      ],
      conclusion:
        'Financial penalties for missed deadlines plus strengthened Deputy Mayor monitoring keep directly elected mayors accountable without paralyzing governance.',
    },
    ne: {
      title: 'स्थानीय कार्यपालिकाभित्र मेयर–उपमेयर सन्तुलन र बजेट गतिरोध अन्त्य',
      question:
        'प्रत्यक्ष निर्वाचित प्रमुख र दलीय कार्यपालिकाबीचको टकरावले असार १० भित्र बजेट नआउने वा भागबण्डाले अनियमितता छोप्ने दुई विपरीत समस्या देखिएका छन् । आन्तरिक सन्तुलन सुधारका उपाय लेख्नुहोस् ।',
      introduction:
        'स्थानीय तहमा संसदीय प्रणाली जस्तो अविश्वासको प्रस्ताव नहुँदा कार्यपालिकाभित्रै शक्ति सन्तुलन र बजेट समयसीमा पालना महत्त्वपूर्ण हुन्छ ।',
      sections: [
        [
          '१. दुई विपरीत समस्या',
          'मेयरको कार्यपालिकामा बहुमत नहुँदा बजेट बहिष्कार भई असार १० को म्याद नाघ्ने र सबै दल मिल्दा भागबण्डामा अनुगमन शून्य हुने समस्या छ ।',
        ],
        [
          '२. सन्तुलन र दण्डका उपाय',
          'असार १० कटाउने पालिकाको **१५% अनुदान स्वतः घट्ने**, उपप्रमुख नेतृत्वको **अनुगमन समितिलाई स्वतन्त्र प्राविधिक** दिने र अल्पमत पक्षको नेतृत्वमा आन्तरिक लेखा समिति गठन गर्ने व्यवस्था गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'म्याद उल्लङ्घनमा वित्तीय दण्ड र सशक्त अनुगमन समितिले स्थानीय कार्यपालिकालाई गतिशील र जवाफदेही बनाउँछ ।',
    },
    rubric: [
      ['Contrasted minority-executive budget gridlock with cross-party Bhagbanda collusion.', 'अल्पमत गतिरोध र दलीय भागबण्डा दुवै समस्या देखाइएको ।'],
      ['Proposed Ashadh-10 grant penalties, independent monitoring staff, and minority oversight.', 'असार १० दण्ड, स्वतन्त्र अनुगमन जनशक्ति र अल्पमत निगरानी सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2346',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 5,
    sourceTitle: 'Schedule 8 & Community Radio / Local Information Transparency',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Leveraging Community Radio & Ward Notice Dashboards for Rural Accountability',
      question:
        'High-income municipalities publish complex PDFs online, yet rural citizens rely on FM radio and ward notice boards. Design a low-tech rural transparency strategy.',
      introduction:
        'Digital portals serve smartphone elites but miss elderly and remote populations unless paired with accessible local media.',
      sections: [
        [
          '1. Digital Transparency Blind Spot',
          'Uploading 200-page scanned budget PDFs fulfills legal checklists without informing non-literate citizens about ward contractor identities or project budgets.',
        ],
        [
          '2. Multi-Channel *Gaun-Basti* Disclosure',
          'Air weekly **15-minute local-language FM briefings** naming active ward contractors, engineers’ phone numbers, and *Nyayik Samiti* dates; mandate weatherproof **Project Hoarding Boards** in Devanagari/local language at every worksite before first payment.',
        ],
      ],
      conclusion:
        'Local-language FM updates and physical site boards bridge Nepal’s rural digital divide in public accountability.',
    },
    ne: {
      title: 'ग्रामीण स्थानीय पारदर्शिताका लागि सामुदायिक रेडियो र योजना होर्डिङ बोर्ड',
      question:
        'वेबसाइटमा २०० पृष्ठको PDF राख्दैमा ग्रामीण नागरिकले बजेट र ठेक्का जानकारी पाउँदैनन् । प्रविधि–पहुँच कम भएका बस्तीका लागि प्रभावकारी स्थानीय पारदर्शिता रणनीति लेख्नुहोस् ।',
      introduction:
        'डिजिटल पारदर्शिता सँगसँगै स्थानीय भाषाको रेडियो र कार्यस्थल सूचना पाटी जोडिँदा मात्र आम नागरिकमा निगरानी शक्ति पुग्दछ ।',
      sections: [
        [
          '१. वेब पारदर्शिताको सीमितता',
          'असक्षम वा स्क्यान गरिएका लामा PDF ले प्राविधिक र साक्षर वर्गबाहेक वास्तविक उपभोक्तालाई सूचना दिन सकेका छैनन् ।',
        ],
        [
          '२. दोहोरो सञ्चार मोडल',
          'स्थानीय एफएमबाट साप्ताहिक **१५ मिनेट मातृभाषा बजेट–ठेक्का बुलेटिन** प्रसारण गरी पहिलो भुक्तानीअगावै कार्यस्थलमा **बजेट, म्याद र इन्जिनियरको नम्बरसहितको होर्डिङ बोर्ड** अनिवार्य गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'मातृभाषा रेडियो र कार्यस्थल सूचना पाटीले ग्रामीण नागरिकलाई प्रत्यक्ष सामाजिक लेखापरीक्षक बनाउँछ ।',
    },
    rubric: [
      ['Critiqued unreadable PDF portals excluding rural non-digital residents.', 'वेबसाइट PDF ले ग्रामीण नागरिक समेट्न नसकेको औँल्याइएको ।'],
      ['Proposed local-language FM briefings and payment-linked site hoarding boards.', 'मातृभाषा रेडियो र भुक्तानीसँग जोडिएको होर्डिङ बोर्ड सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2347',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 10,
    sourceTitle: 'Local Level Fiscal Audit — SuTRA, OAG *Beruju* & Asare Budget Rush',
    sourcePath: FIN_PDF,
    en: {
      title: 'Taming the *Asare Bikas* Rush & Rising Local *Beruju* Through Quarterly Procurement Gates',
      question:
        'Over 40% of local and provincial capital expenditure occurs in the final month of Ashadh, inflating *Beruju* and poor-quality paving during monsoon rains. Design an enforceable calendar-gated budget execution system.',
      introduction:
        'Despite advancing the federal budget date to Jestha 15, *Asare Bikas* remains Nepal’s chronic fiscal pathology across all three tiers.',
      sections: [
        [
          '1. Drivers of Last-Minute Spending',
          'Months lost waiting for council ratification, late cost estimates, ward-member haggling over *Tukre* projects, and deliberate contractor delays push billing into late Ashadh.',
          'SuTRA payment gates process rushed measurement books (*MBs*) without proper lab core-tests.',
        ],
        [
          '2. Binding Quarterly Execution Gates',
          'Enforce a **Statutory Kartik-End Tender Deadline**: un-tendered annual capital allocations lapse automatically into a provincial contingency pool by Mangsir 15.',
          'Cap **Ashadh payments strictly at ≤ 20%** of annual capital budget inside SuTRA/CGAS, barring monsoon asphalt works after Jestha 30.',
          'Tie **Cao/Engineer transfer evaluations and local NNRFC grants** directly to Q1–Q3 physical progress rather than Ashadh check-writing.',
        ],
      ],
      conclusion:
        'Hard Kartik tender cutoffs and SuTRA Ashadh payment caps replace monsoon paving waste with orderly dry-season construction.',
    },
    ne: {
      title: 'असारे विकास र स्थानीय बेरुजु नियन्त्रण गर्न त्रैमासिक खरिद–समयसीमा प्रणाली',
      question:
        'जेठ १५ मै बजेट ल्याउने संवैधानिक व्यवस्था भए पनि ४०% भन्दा बढी पुँजीगत खर्च असारमै हुँदा गुणस्तरहीन काम र बेरुजु बढेको छ । बाध्यकारी कार्यतालिका–आधारित खर्च नियन्त्रण ढाँचा प्रस्तुत गर्नुहोस् ।',
      introduction:
        'असारे विकास नेपाली सार्वजनिक वित्तको सबैभन्दा पुरानो रोग हो जसले मनसुनी झरीमा अलकत्रा बगाएर राष्ट्रिय पुँजी नष्ट गर्दछ ।',
      sections: [
        [
          '१. असारे चापका कारण',
          'योजना छनोट र लागत अनुमानमा महिनौँ ढिलाइ, टुक्रे योजनाको मोलमोलाइ र अन्तिम हप्तामा ल्याब परीक्षणबिना नापी किताब (MB) स्वीकृत गर्नु मुख्य कारण हुन् ।',
        ],
        [
          '२. बाध्यकारी खरिद र भुक्तानी सीमा',
          '**कात्तिक मसान्तभित्र ठेक्का आह्वान** नगरेको बजेट मङ्सिर १५ मा स्वतः समर्पण हुने र **सूत्र (SuTRA) प्रणालीमै असारको भुक्तानी सीमा २०% भित्र** लक गरिनुपर्छ ।',
          'जेठ ३० पछि कालोपत्रे रोकी प्रमुख प्रशासकीय अधिकृत र इन्जिनियरको मूल्याङ्कन प्रथम तीन त्रैमासिक प्रगतिमा जोडिनुपर्छ ।',
        ],
      ],
      conclusion:
        'कात्तिके ठेक्का सीमा र सूत्र सफ्टवेयरको असारे लकले हिउँदमै गुणस्तरीय निर्माण सम्पन्न गराउँछ ।',
    },
    rubric: [
      ['Explained estimate delays and rushed Ashadh MB clearances inflating Beruju.', 'लागत अनुमान ढिलाइ र हतारो MB स्वीकृतिले बेरुजु बढाएको देखाइएको ।'],
      ['Proposed Kartik tender lapse rule and hard 20% SuTRA Ashadh payment cap.', 'कात्तिक ठेक्का समयसीमा र २०% सूत्र भुक्तानी लक सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2348',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 5,
    sourceTitle: 'Constitution Article 59(6) & Inter-Governmental Foreign Aid Approval',
    sourcePath: CONST_PDF,
    en: {
      title: 'Governing Foreign Grants & INGOs at Provincial and Local Levels',
      question:
        'Provinces and municipalities increasingly host INGOs and bilateral projects directly without Ministry of Finance alignment, creating duplicate budgets and sovereignty sensitivities. Outline lawful aid coordination under Article 59(6).',
      introduction:
        'Article 59(6) reserves foreign aid and borrowing powers solely to the Federal Government to preserve macroeconomic and foreign-policy coherence.',
      sections: [
        [
          '1. Off-Budget INGO Risks',
          'Direct subnational MoUs bypass the federal Aid Management Information System (AMIS), distort local salary expectations, and leave zero maintenance budgets once donors exit.',
        ],
        [
          '2. Coordinated Tripartite Aid Protocol',
          'Require all subnational INGO/donor interventions to route through **MoF–SWC Project Agreements registered in Red Books (SuTRA/LMBIS)**, prioritizing climate adaptation and technical mentoring over parallel administrative offices.',
        ],
      ],
      conclusion:
        'On-budget registration keeps federal diplomatic oversight intact while targeting donor expertise directly to municipal priorities.',
    },
    ne: {
      title: 'प्रदेश र स्थानीय तहमा वैदेशिक सहायता र गैरसरकारी संस्था (INGO) परिचालन नियमन',
      question:
        'धारा ५९(६) अनुसार वैदेशिक सहायता लिने अधिकार सङ्घमा सीमित भए पनि प्रदेश र स्थानीय तहमा सोझै INGO परियोजना चल्दा बजेट दोहोरोपन देखिएको छ । कानुनी र समन्वयात्मक समाधान लेख्नुहोस् ।',
      introduction:
        'समष्टिगत आर्थिक अनुशासन र परराष्ट्र नीतिमा एकरूपता राख्न वैदेशिक सहायता परिचालन सङ्घीय सहमतिमा आधारित हुनुपर्दछ ।',
      sections: [
        [
          '१. बजेटबाहिरको सहायताका जोखिम',
          'अर्थ मन्त्रालय र समाज कल्याण परिषद्को ट्र्याकिङबाहिरका परियोजनाले दोहोरो तलब संरचना र समानान्तर प्रशासनिक इकाइ खडा गर्दछन् ।',
        ],
        [
          '२. बजेट–आबद्ध त्रिपक्षीय प्रोटोकल',
          'सबै वैदेशिक सहायता र INGO कार्यक्रम **AMIS र स्थानीय सूत्र/प्रदेश LMBIS रातो किताबमा प्रविष्ट** गरी प्राविधिक क्षमता र जलवायु अनुकूलनमा मात्र केन्द्रित गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'रातो किताबमा प्रविष्ट सहायताले सङ्घीय कूटनीतिक मर्यादा र स्थानीय आवश्यकताबीच सन्तुलन कायम गर्दछ ।',
    },
    rubric: [
      ['Cited Article 59(6) federal aid authority and off-budget AMIS gaps.', 'धारा ५९(६) र बजेटबाहिरको सहायता जोखिम स्पष्ट पारिएको ।'],
      ['Recommended mandatory MoF/SWC on-budget SuTRA/LMBIS registration.', 'अर्थ/SWC सहमति र सूत्र/LMBIS प्रविष्टि अनिवार्य सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2349',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 5,
    sourceTitle: 'Provincial Industrial & Investment Boards vs Single-Window Federal Approvals',
    sourcePath: FED_PDF,
    en: {
      title: 'Harmonizing Provincial Investment Summits with Federal Industry Approvals',
      question:
        'Several provinces organize investor summits and sign MoUs, yet factories stall over federal forest clearance, NRB forex permissions, and DoI licensing. How can federal–provincial investment facilitation be unified?',
      introduction:
        'Investors care about a single fast permit—not navigating separate federal and provincial ministries.',
      sections: [
        [
          '1. Subnational Investment Bottleneck',
          'Provincial investment pledges collapse when central ministries delay EIA/forest land swaps or Customs capital-goods exemptions.',
        ],
        [
          '2. Federated One-Stop Portal',
          'Connect provincial investment boards directly into the **Department of Industry Single-Window Portal** as virtual co-approvers, designate **Provincial Industrial Land Banks** pre-cleared for utilities/EIA, and offer co-funded provincial tax rebates.',
        ],
      ],
      conclusion:
        'Pre-cleared provincial industrial parks integrated into one national digital portal turn summit MoUs into operating factories.',
    },
    ne: {
      title: 'प्रदेश लगानी सम्मेलन र सङ्घीय एकद्वार उद्योग स्वीकृतिबीच समन्वय',
      question:
        'प्रदेशहरूले लगानी सम्मेलनमार्फत समझदारी गरे पनि सङ्घीय वन, वातावरण र उद्योग स्वीकृतिको ढिलाइले उद्योग खुल्न सकेका छैनन् । लगानी सहजीकरण एकीकृत गर्ने उपाय लेख्नुहोस् ।',
      introduction:
        'लगानीकर्ताले सङ्घ र प्रदेशका अलग–अलग फाइल घुम्नुभन्दा एउटै छिटो र विश्वसनीय अनुमति प्रणाली खोज्दछन् ।',
      sections: [
        [
          '१. समन्वयको खाडल',
          'प्रदेशले जमिन देखाए पनि वन स्वीकृति, वातावरणीय प्रभाव मूल्याङ्कन र राष्ट्र बैंकको विदेशी विनिमय स्वीकृति केन्द्रमै अड्किने गरेको छ ।',
        ],
        [
          '२. डिजिटल एकद्वार र पूर्व–स्वीकृत औद्योगिक क्षेत्र',
          'प्रदेश लगानी बोर्डलाई **उद्योग विभागको डिजिटल एकद्वार पोर्टल** मा सह–स्वीकृतकर्ताका रूपमा जोडी पूर्व–वातावरणीय स्वीकृति प्राप्त **प्रदेश औद्योगिक ल्यान्ड बैंक** स्थापना गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'पूर्व–स्वीकृत औद्योगिक क्षेत्र र साझा डिजिटल पोर्टलले प्रदेश लगानी प्रतिबद्धतालाई वास्तविक कारखानामा रूपान्तरण गर्दछ ।',
    },
    rubric: [
      ['Identified federal forest/EIA/NRB bottlenecks stalling provincial MoUs.', 'वन, EIA र राष्ट्र बैंक अवरोधले प्रदेश लगानी अड्किएको देखाइएको ।'],
      ['Proposed shared One-Stop Portal integration and pre-cleared Industrial Land Banks.', 'एकद्वार पोर्टल आबद्धता र पूर्व–स्वीकृत ल्यान्ड बैंक सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2350',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 10,
    sourceTitle: 'Schedule 8 & Municipal Labor-Market / Employment Service Centers',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Transforming Municipal Employment Service Centers from Cash Handouts into Real Skill Matchers',
      question:
        'Municipal Employment Service Centers (*Rojgar Sewa Kendra*) under PMEP spend heavily on short seasonal weeding and trail clearing without linking unemployed youth to private employers or migrant pre-departure upskilling. Propose an effective reform.',
      introduction:
        'Every municipality already staffs an Employment Coordinator, creating a nationwide administrative network currently underutilized by low-impact public works.',
      sections: [
        [
          '1. Structural Weaknesses of Existing *Rojgar Kendra*',
          'Over 70% of PMEP funds pay temporary 100-day manual labor to party-vetted lists, yielding zero permanent employability or private-sector linkage.',
          'Coordinators lack data integration with CTEVT vocational institutes and Department of Foreign Employment (DoFE) destination demand.',
        ],
        [
          '2. Active Labor-Market Hub Redesign',
          'Reallocate 50% of local employment budgets into **Vetted Apprenticeship & CTEVT Co-Financed Skill Vouchers** in high-demand trades (masonry, solar, welding, caregiving).',
          'Operate a **National–Municipal Labor Portal (*Shramik Bank*)** matching verified local tradespeople directly to municipal contractors and industrial estates.',
          'Deliver mandatory **Pre-Migration Financial Literacy & Reintegration Credit** for returnee migrants via local cooperatives/banks.',
        ],
      ],
      conclusion:
        'Pivoting *Rojgar Sewa Kendras* from temporary leaf-clearing subsidies into skill-vouchers and contractor matching builds durable local incomes.',
    },
    ne: {
      title: 'स्थानीय रोजगार सेवा केन्द्रलाई झार उखेल्ने अनुदानबाट वास्तविक सीप र श्रम मिलानमा रूपान्तरण',
      question:
        'पालिकैपिच्छे रहेका रोजगार सेवा केन्द्रहरू अस्थायी १०० दिने झार उखेल्ने वा गोरेटो सफाइमा सीमित भई युवाको दिगो सीप र निजी क्षेत्रसँग जोडिन सकेका छैनन् । सुधारको ढाँचा प्रस्तुत गर्नुहोस् ।',
      introduction:
        '७५३ स्थानीय तहमा रोजगार संयोजकको नेटवर्क उपलब्ध हुँदाहुँदै अस्थायी नगद वितरणमा सीमित हुनु ठूलो अवसरको क्षति हो ।',
      sections: [
        [
          '१. वर्तमान कार्यक्रमका कमजोरी',
          'दलगत सूचीमा आधारित अस्थायी श्रमले न स्थायी सीप विकास गर्छ न त निजी निर्माण र वैदेशिक श्रम बजारको माग पूरा गर्दछ ।',
        ],
        [
          '२. सक्रिय श्रम–बजार हब मोडल',
          'बजेटको ५०% रकम **CTEVT साझेदारी र सीप भौचर (अप्रेंटिससिप)** मा लगानी गरी स्थानीय निर्माण व्यवसायीसँग आबद्ध डिजिटल **श्रमिक बैंक** सञ्चालन गर्नुपर्छ ।',
          'विदेश जाने तथा फर्केका श्रमिकका लागि वित्तीय साक्षरता र सहुलियतपूर्ण उद्यम ऋण सहजीकरण रोजगार केन्द्रबाटै गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'सीप भौचर र निजी क्षेत्र मिलानले स्थानीय रोजगार सेवा केन्द्रलाई वास्तविक आर्थिक उत्पादकत्व केन्द्र बनाउँछ ।',
    },
    rubric: [
      ['Critiqued partisan short-term manual grants divorced from CTEVT/private jobs.', 'अस्थायी श्रम अनुदान र निजी क्षेत्र विच्छेदको आलोचना गरिएको ।'],
      ['Proposed CTEVT skill vouchers, Shramik Bank matching, and returnee reintegration.', 'सीप भौचर, श्रमिक बैंक र पुनःएकीकरण सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2351',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 5,
    sourceTitle: 'Schedule 8 & Municipal Amalgamation / Inter-Palika Boundary Rationalization',
    sourcePath: FED_PDF,
    en: {
      title: 'Addressing Micro-Municipality Viability Without Traumatic Forced Mergers',
      question:
        'Dozens of tiny rural municipalities struggle with overhead ratios exceeding 45% of total budgets, yet forced re-mergers spark fierce local backlash. Suggest voluntary shared-service alternatives.',
      introduction:
        'When administrative salaries and mayor vehicles eat nearly half a small palika’s budget, capital development suffocates.',
      sections: [
        [
          '1. High Fixed-Overhead Trap',
          'Replicating full IT, engineering, procurement, and legal departments across sub-10,000-population rural municipalities wastes scarce national payroll.',
        ],
        [
          '2. Shared-Service Consortia & Voluntary Merger Incentives',
          'Permit **Inter-Palika Shared Back-Offices** (joint internal audit, procurement cells, and senior civil engineers) under LGOA Section 26, and offer **25% 5-year Bonus Infrastructure Grants** exclusively to neighboring small palikas voting voluntarily to consolidate.',
        ],
      ],
      conclusion:
        'Shared specialist back-offices and merger bonus grants solve scale inefficiency peacefully through economic incentives.',
    },
    ne: {
      title: 'साना स्थानीय तहको उच्च प्रशासनिक खर्च घटाउन साझा सेवा र स्वैच्छिक एकीकरण',
      question:
        'थोरै जनसङ्ख्या भएका दर्जनौँ गाउँपालिकामा प्रशासनिक खर्च ४५% नाघेर विकास बजेट खुम्चिएको छ, तर जबरजस्ती गाभ्दा राजनीतिक विद्रोहको डर छ । व्यावहारिक विकल्पहरू लेख्नुहोस् ।',
      introduction:
        'प्रत्येक सानो एकाइमा छुट्टै इन्जिनियर, खरिद, लेखा र कानुन शाखा राख्दा चालू खर्चले पुँजीगत लगानी थिच्ने गरेको छ ।',
      sections: [
        [
          '१. स्थिर खर्चको पासो',
          'थोरै राजस्व र सानो आकारमा पूर्ण प्रशासनिक संरचना दोहोरिँदा प्रतिनागरिक सेवा लागत अत्यधिक महँगो पर्दछ ।',
        ],
        [
          '२. साझा ब्याक–अफिस र स्वैच्छिक प्रोत्साहन',
          'नजिकका २–३ पालिकाले **साझा इन्जिनियरिङ, खरिद र आन्तरिक लेखा एकाइ** सञ्चालन गर्नुपर्ने र आपसी सहमतिमा गाभिन चाहने पालिकालाई **५ वर्षसम्म २५% अतिरिक्त पूर्वाधार अनुदान** दिइनुपर्छ ।',
        ],
      ],
      conclusion:
        'साझा प्राविधिक सेवा र प्रोत्साहन अनुदानले बाध्यकारी पुनर्संरचनाबिना नै मितव्ययिता र दक्षता हासिल गर्दछ ।',
    },
    rubric: [
      ['Identified fixed-overhead distortion in small sub-scale municipalities.', 'साना तहमा स्थिर प्रशासनिक खर्चको असन्तुलन देखाइएको ।'],
      ['Proposed shared back-office consortia and voluntary merger bonus grants.', 'साझा प्राविधिक एकाइ र स्वैच्छिक एकीकरण अनुदान सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2352',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 5,
    sourceTitle: 'Schedule 8 & Municipal Public Health Emergency / Vector & Outbreak Control',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Coordinating Municipal Dengue, Cholera & Epidemic Outbreak Response Across Borders',
      question:
        'Urban vector outbreaks like Kathmandu/Pokhara Dengue or Tarai seasonal diarrhea cross ward and municipal borders instantly. Outline a metropolitan rapid-response public health governance model.',
      introduction:
        'Contagion ignores municipal lines, making isolated ward fogging ineffective without synchronized basin-wide epidemiological action.',
      sections: [
        [
          '1. Fragmented Outbreak Failure',
          'Ad-hoc chemical fogging harms ecosystems while neighboring wards neglect tire/construction-site stagnant water breeding pools.',
        ],
        [
          '2. Synchronized Metropolitan Health Protocol',
          'Activate a **Provincial Rapid Response Team (RRT)** linking municipal health units, Female Community Health Volunteers (FCHVs), and private hospital labs via real-time IDSR outbreak dashboards for simultaneous 7-day search-and-destroy drives.',
        ],
      ],
      conclusion:
        'Real-time lab surveillance and synchronized FCHV breeding-site drives replace reactive fogging with lasting outbreak control.',
    },
    ne: {
      title: 'डेङ्गु र हैजा जस्ता महामारी नियन्त्रणमा अन्तर–पालिका जनस्वास्थ्य समन्वय',
      question:
        'डेङ्गु र झाडापखाला जस्ता महामारीले नगरपालिकाको सिमाना नमान्ने हुँदा एउटै पालिकाको फगिङले काम गर्दैन । अन्तर–पालिका द्रुत जनस्वास्थ्य प्रतिकार्य मोडल लेख्नुहोस् ।',
      introduction:
        'सङ्क्रामक रोगको रोकथाम अलग–अलग वडाको धुवाँ छर्काइबाट होइन, एकीकृत सहरी करिडोर निगरानीबाट मात्र सम्भव हुन्छ ।',
      sections: [
        [
          '१. खण्डित प्रतिकार्यको कमजोरी',
          'एउटा वडाले अभियान चलाउँदा छिमेकी वडाको निर्माणाधीन स्थल र टायरमा लामखुट्टे हुर्किरहने समस्या देखिन्छ ।',
        ],
        [
          '२. समन्वित द्रुत प्रतिकार्य प्रणाली',
          'प्रदेश द्रुत प्रतिकार्य टोली (RRT), निजी अस्पताल प्रयोगशालाको रियल–टाइम केस रिपोर्टिङ र महिला स्वास्थ्य स्वयंसेविकामार्फत **एकैसाथ ७ दिने लार्भा खोज–तथा–नष्ट अभियान** चलाइनुपर्छ ।',
        ],
      ],
      conclusion:
        'प्रयोगशाला–आधारित निगरानी र संयुक्त स्वयंसेवक परिचालनले महामारीलाई प्रारम्भमै नियन्त्रण गर्दछ ।',
    },
    rubric: [
      ['Critiqued uncoordinated ward fogging across contiguous urban basins.', 'खण्डित फगिङको विफलता स्पष्ट पारिएको ।'],
      ['Proposed Provincial RRT, private lab reporting, and synchronized FCHV drives.', 'प्रदेश RRT, प्रयोगशाला रिपोर्टिङ र संयुक्त स्वयंसेवक अभियान सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2353',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 10,
    sourceTitle: 'Constitution Schedule 6/8 & Fiscal Equalization Formula Equity Criteria',
    sourcePath: FED_PDF,
    en: {
      title: 'Evaluating NNRFC Fiscal Equalization Criteria: Balancing Poverty, Area & Tax Effort',
      question:
        'Rich urban municipalities demand revenue-origin returns while remote rural palikas urge stronger poverty and geography weights in NNRFC’s Fiscal Equalization formula. Critically evaluate the trade-offs and recommend formula improvements.',
      introduction:
        'Fiscal equalization grants determine whether federalism narrows regional inequality between Karnali/Madhesh and Kathmandu Valley or widens it.',
      sections: [
        [
          '1. Competing Equity Demands & Formula Flaws',
          'Relying too heavily on headcount population favors dense Tarai cities, whereas pure geographical area subsidizes sparse high-mountain units.',
          'Current equalization grants lack strong **Tax-Effort Neutrality**: lazy councils that under-tax wealthy properties still collect generous federal top-ups.',
        ],
        [
          '2. Balanced Four-Pillar Formula Refinement',
          'Compute equalization transfers via **Expenditure Need minus Revenue Capacity**, using multidimensional poverty (MPI), terrain-adjusted infrastructure unit cost, and student/patient service load.',
          'Incorporate a verified **Tax-Effort Bonus/Penalty Band** so municipalities charging at least 75% of estimated property tax potential earn higher top-ups.',
          'Publish transparent **Open NNRFC Formula Datasets** allowing every local council to audit its exact rupee allocation.',
        ],
      ],
      conclusion:
        'Measuring expenditure need against potential tax capacity—rather than actual lazy collections—delivers both regional justice and fiscal discipline.',
    },
    ne: {
      title: 'वित्त आयोगको वित्तीय समानीकरण अनुदान सूत्र: गरिबी, भूगोल र कर–प्रयासको सन्तुलन',
      question:
        'सहरी पालिकाले योगदानको आधार र दुर्गम पालिकाले गरिबी–भूगोलको भार बढाउन माग गरिरहँदा राष्ट्रिय प्राकृतिक स्रोत तथा वित्त आयोगको समानीकरण अनुदान सूत्रको आलोचनात्मक मूल्याङ्कन र सुधार लेख्नुहोस् ।',
      introduction:
        'वित्तीय समानीकरण अनुदान नै सङ्घीय नेपालमा क्षेत्रीय असमानता घटाउने सबैभन्दा शक्तिशाली संवैधानिक औजार हो ।',
      sections: [
        [
          '१. सूत्रका द्वन्द्व र कमजोरी',
          'जनसङ्ख्याको उच्च भारले सुगम र ठूला सहरलाई लाभ पुर्याउँछ भने आन्तरिक कर उठाउन आलस्य गर्ने पालिकालाई पर्याप्त दण्ड नहुँदा कर–प्रयास कमजोर भएको छ ।',
        ],
        [
          '२. चार–आधारयुक्त सुधारिएको सूत्र',
          'अनुदान गणना **खर्चको आवश्यकता घटाउ सम्भावित कर क्षमता** का आधारमा गरी बहुआयामिक गरिबी (MPI), दुर्गमता लागत सूचक र न्यूनतम **कर–प्रयास प्रोत्साहन** जोडिनुपर्छ ।',
          'सूत्रका सम्पूर्ण तथ्याङ्क खुला प्रकाशित गरी हरेक पालिकाले आफ्नो अनुदान हिसाब जाँच्न सक्ने पारदर्शिता कायम गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'खर्च आवश्यकता र सम्भावित कर क्षमतामा आधारित सूत्रले क्षेत्रीय न्याय र स्थानीय आत्मनिर्भरता दुवै सुदृढ गर्दछ ।',
    },
    rubric: [
      ['Analyzed population vs geography tension and missing tax-effort incentives.', 'जनसङ्ख्या–भूगोल द्वन्द्व र कर–प्रयासको कमी विश्लेषण गरिएको ।'],
      ['Proposed Expenditure-Need minus Potential-Capacity formula plus open data transparency.', 'खर्च आवश्यकता घटाउ कर क्षमता र खुला तथ्याङ्क सूत्र सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2354',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 5,
    sourceTitle: 'Good Governance & Municipal Grievance Redressal / Hello Sarkar Integration',
    sourcePath: GG_PDF,
    en: {
      title: 'Connecting Municipal Grievance Officers (*Gunaso Adhikari*) to Unified Federal–Local Tracking',
      question:
        'Although every local level appoints a Grievance Officer, citizen complaints filed locally disappear without SLAs or escalation. Design an integrated federal–provincial–local grievance routing loop.',
      introduction:
        'Unanswered complaint boxes breed cynicism toward federalism far faster than budget shortfalls.',
      sections: [
        [
          '1. Disconnected Grievance Silos',
          'Local complaints often vanish into physical registers, forcing villagers to call federal *Hello Sarkar* for broken ward streetlights.',
        ],
        [
          '2. Unified Ticket & Auto-Escalate Routing',
          'Federate **Hello Sarkar** APIs directly into all 753 **Municipal Information Officer dashboards**, issuing automated 7-day resolution SLAs—with unresolved issues automatically escalated to the **Provincial Chief Secretary / OPMCM** and displayed as public resolution percentages inside LISA.',
        ],
      ],
      conclusion:
        'API-linked grievance tracking turns local complaints from ignored slips of paper into measurable LISA governance scores.',
    },
    ne: {
      title: 'स्थानीय गुनासो अधिकारी र हेलो सरकारबीच एकीकृत डिजिटल गुनासो प्रणाली',
      question:
        'प्रत्येक पालिकामा गुनासो अधिकारी तोकिए पनि स्थानीय उजुरीको समयमा सुनुवाइ नहुँदा नागरिकले सामान्य कामका लागि समेत केन्द्र गुहार्नुपर्दछ । तीन–तह एकीकृत गुनासो प्रणालीको खाका कोर्नुहोस् ।',
      introduction:
        'सुनुवाइबिनाको गुनासो पेटिकाले स्थानीय लोकतन्त्रप्रति नागरिकको विश्वास छिट्टै क्षयीकरण गर्दछ ।',
      sections: [
        [
          '१. खण्डित गुनासो प्रणालीको दोष',
          'वडा र पालिकामा दर्ता भएका गुनासाको समयसीमा र माथिल्लो तहमा उक्लिने (Escalation) स्वचालित ट्र्याकिङ छैन ।',
        ],
        [
          '२. API-आधारित एकीकृत समाधान मार्ग',
          'केन्द्रीय **हेलो सरकार** पोर्टललाई ७५३ पालिका र प्रदेश मुख्यमन्त्री कार्यालयसँग जोडी ७ दिनभित्र समाधान नभए स्वतः माथिल्लो ड्यासबोर्डमा अलर्ट जाने र समाधान दरलाई LISA अङ्कसँग जोड्ने व्यवस्था गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'स्वचालित उजुरी ट्र्याकिङ र LISA अङ्क आबद्धताले स्थानीय सेवाग्राहीको आवाजलाई बाध्यकारी सुधारमा बदल्दछ ।',
    },
    rubric: [
      ['Noted unlogged local complaints forcing trivial issues up to federal Hello Sarkar.', 'स्थानीय सुनुवाइ नहुँदा साना उजुरी केन्द्र पुग्ने समस्या देखाइएको ।'],
      ['Designed unified API routing with 7-day SLAs and LISA scoring integration.', 'एकीकृत API रुटिङ, ७ दिने SLA र LISA अङ्क आबद्धता सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2355',
    subject: 'Local Governance & Fiscal Federalism',
    marks: 5,
    sourceTitle: 'Schedule 8 & Municipal Forestry / Community Forest User Group Coordination',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Resolving Jurisdiction Friction Between Municipalities, Division Forests & CFUGs',
      question:
        'Municipalities claim royalty and road-clearing authority over Community Forests under Schedule 8, colliding with Provincial Division Forest Offices (DFOs) enforcing the Forest Act 2076. Propose a cooperative governance pact.',
      introduction:
        'Over 22,000 Community Forest User Groups (CFUGs) sit awkwardly between provincial forest bureaucracies and elected mayors.',
      sections: [
        [
          '1. Tripartite Forest Friction',
          'Dual taxation demands on timber sales, deadlocked municipal water-pipe/road approvals inside forest patches, and weak CFUG audit capacity strain local green governance.',
        ],
        [
          '2. Cooperative Tripartite Forestry Charter',
          'Recognize **DFOs as technical silviculture/timber regulators**, **CFUGs as autonomous democratic custodians**, and **Municipalities as local green-development partners** sharing 10% timber royalty exclusively for climate resilience—coordinated via fast-track 21-day Municipal–DFO Green Clearances.',
        ],
      ],
      conclusion:
        'Respecting CFUG grassroots autonomy alongside clear DFO–Municipal division keeps Nepal’s celebrated community forestry thriving under federalism.',
    },
    ne: {
      title: 'स्थानीय तह, डिभिजन वन कार्यालय र सामुदायिक वन उपभोक्ता समूहबीचको क्षेत्राधिकार समन्वय',
      question:
        'काठ बिक्री कर, वन क्षेत्रको सडक र उपभोक्ता समूहको नियमनमा स्थानीय तह र प्रदेशअन्तर्गतको डिभिजन वन कार्यालयबीच टकराव देखिने गरेको छ । त्रिपक्षीय सहकार्यको समाधान सूत्र लेख्नुहोस् ।',
      introduction:
        'नेपालको सफल २२ हजार सामुदायिक वन अभियान सङ्घीयतामा स्थानीय तह र प्रदेश वन प्रशासनबीचको दोहोरो दबाबमा पर्नु हुँदैन ।',
      sections: [
        [
          '१. त्रिपक्षीय टकरावका क्षेत्र',
          'सामुदायिक वनको काठमा दोहोरो कर दाबी र खानेपानी–बाटो निर्माणमा वन स्वीकृतिको ढिलाइ मुख्य विवादका विषय हुन् ।',
        ],
        [
          '२. त्रिपक्षीय सहकार्य बडापत्र',
          '**डिभिजन वनलाई प्राविधिक/जैविक नियमनकारी, सामुदायिक वनलाई स्वायत्त संरक्षक र नगरपालिकालाई स्थानीय विकास साझेदार** मानी वन कर नदोहोरिने गरी २१ दिने द्रुत हरित स्वीकृति संयन्त्र लागू गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'उपभोक्ता समूहको स्वायत्तता जोगाउँदै स्थानीय तह र डिभिजन वनको स्पष्ट कार्यविभाजनले हरित विकास सुनिश्चित गर्दछ ।',
    },
    rubric: [
      ['Clarified tripartite tension over timber levies and municipal utility clearances.', 'काठ कर दोहोरोपन र विकास स्वीकृति टकराव स्पष्ट पारिएको ।'],
      ['Assigned clear technical DFO, autonomous CFUG, and partner-municipal roles.', 'डिभिजन वन, सामुदायिक वन र पालिकाको स्पष्ट भूमिका सुझाइएको ।'],
    ],
  }),
];
