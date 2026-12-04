import { p2Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';
const GG_PDF = '/materials/good-governance-act-2064.pdf';
const LGOA_PDF = '/materials/local-government-operation-act-2074.pdf';
const FIN_PDF = '/materials/public-procurement-fiscal-act.pdf';
const CORR_PDF = '/materials/corruption-prevention-act-2059.pdf';
const FED_PDF = '/materials/nepal-parichaya-federal-structure.pdf';
const RTI_PDF = '/materials/right-to-information-act-2064.pdf';
const GEO_PDF = '/materials/nepal-parichaya-geography.pdf';

export const PAPER_2_BATCH_M_QUESTIONS: WrittenQuestion[] = [
  p2Q({
    id: 'PSC-WR-2396',
    subject: 'Sectoral & Welfare Governance',
    marks: 10,
    sourceTitle: 'Health Insurance Act 2074 — NHIB Claim Backlog & Purchaser-Provider Split',
    sourcePath: GG_PDF,
    en: {
      title: 'Rescuing the National Health Insurance Board (NHIB): Claim Liquidity & Moral Hazard',
      question:
        'Major public and private hospitals periodically suspend Nepal’s National Health Insurance program over unpaid billions in claims, while unchecked outpatient over-billing drains premiums. Analyze structural reforms for sustainable Universal Health Coverage.',
      introduction:
        'With premiums stagnant at Rs. 3,500 per five-person family and sick-only adverse selection surging, NHIB faces acute actuarial strain.',
      sections: [
        [
          '1. Core Actuarial & Administrative Failures',
          'Voluntary enrollment concentrates chronically ill patients (*adverse selection*), while fee-for-service billing drives unnecessary diagnostic tests.',
          'Manual claim verification inside an understaffed NHIB stalls hospital reimbursements for 9–12 months, triggering service boycotts.',
        ],
        [
          '2. Purchaser–Provider Split & Digital Claims Reform',
          'Enforce **Auto-Enrollment via Formal Payroll & Municipal Tax/Service Gateways** paired with means-tested full state subsidies exclusively for verified ultra-poor households.',
          'Transition primary hospital payments from open fee-for-service onto **Diagnosis-Related Groups (DRGs) & Capitation**, curbing needless lab referrals.',
          'Deploy an **AI-Assisted Real-Time Claims Adjudication Engine** guaranteeing 30-day partial payouts while reserving post-audit clawbacks for fraudulent hospitals.',
        ],
      ],
      conclusion:
        'Mandatory risk pooling, DRG payment caps, and 30-day automated claim clearing rescue Nepal’s health insurance safety net from collapse.',
    },
    ne: {
      title: 'राष्ट्रिय स्वास्थ्य बीमा बोर्ड (NHIB) को दाबी बक्यौता र वित्तीय दिगोपन सुधार',
      question:
        'अर्बौँ दाबी भुक्तानी नपाएको भन्दै ठूला अस्पतालहरूले स्वास्थ्य बीमा सेवा बन्द गर्ने र अनावश्यक परीक्षणको चाप बढ्ने समस्या गहिरिएको छ । स्वास्थ्य बीमालाई दिगो बनाउने संरचनागत सुधार लेख्नुहोस् ।',
      introduction:
        'स्वैच्छिक आबद्धताका कारण बिरामी मात्र बीमामा आउने (*Adverse Selection*) र प्रिमियम स्थिर रहँदा स्वास्थ्य बीमा बोर्ड गम्भीर वित्तीय घाटामा परेको छ ।',
      sections: [
        [
          '१. व्यवस्थापकीय र बिमाङ्कीय कमजोरी',
          'सेवा–अनुसारको बिल (Fee-for-Service) ले अनावश्यक ल्याब परीक्षण बढाएको छ भने जनशक्ति अभावले दाबी परीक्षण ९–१२ महिना अड्किने गरेको छ ।',
        ],
        [
          '२. अनिवार्य जोखिम पुल र डिजिटल दाबी फर्स्योट',
          'औपचारिक क्षेत्र, सरकारी सेवा र स्थानीय करदातालाई **अनिवार्य आबद्धता** र अतिविपन्नलाई पूर्ण राज्य प्रिमियम अनुदानमा ल्याई **DRG तथा प्रतिव्यक्ति (Capitation) भुक्तानी** प्रणाली लागू गर्नुपर्छ ।',
          '**डिजिटल दाबी स्वचालन** मार्फत ३० दिनभित्र भुक्तानी सुनिश्चित गर्दै झुटो बिल पठाउने अस्पताललाई कडा जरिवाना गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'अनिवार्य आबद्धता, DRG भुक्तानी सीमा र ३० दिने डिजिटल दाबी फर्स्योटले स्वास्थ्य बीमालाई भरपर्दो सामाजिक सुरक्षा कवच बनाउँछ ।',
    },
    rubric: [
      ['Diagnosed adverse selection, fee-for-service inflation, and manual claim delays.', 'प्रतिकूल छनोट, अनावश्यक परीक्षण र दाबी ढिलाइ स्पष्ट पारिएको ।'],
      ['Proposed mandatory enrollment pools, DRG/capitation pricing, and 30-day e-claims.', 'अनिवार्य आबद्धता, DRG शुल्क र ३० दिने ई–दाबी सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2397',
    subject: 'Sectoral & Welfare Governance',
    marks: 5,
    sourceTitle: 'Contribution-Based Social Security Act 2074 — SSF Formalization Incentives',
    sourcePath: FIN_PDF,
    en: {
      title: 'Accelerating Private & Informal Worker Enrollment in the Social Security Fund (SSF)',
      question:
        'Despite statutory mandates, most Nepali private firms and informal SMEs evade the Contribution-Based Social Security Fund (SSF), leaving workers unprotected. Propose practical onboarding incentives and portable reforms.',
      introduction:
        'Rigid one-size-fits-all 31% payroll rules fail to attract cash-constrained SMEs and gig workers.',
      sections: [
        [
          '1. Why Employers & Workers Hesitate',
          'Workers fear losing lump-sum retirement liquidity compared to EPF/CIT, while small cafes and workshops struggle with 20% employer contribution overheads.',
        ],
        [
          '2. Flexible Withdrawal & Micro-Contribution Tiers',
          'Permit **portable partial housing/education loans**, introduce **graduated SME contribution slabs**, co-match informal/foreign migrant deposits via municipal registries, and integrate SSF registration seamlessly into **IRD PAN tax filings**.',
        ],
      ],
      conclusion:
        'Flexible loan portability and graduated SME rates turn SSF from a perceived payroll tax into a coveted worker wealth-builder.',
    },
    ne: {
      title: 'योगदानमा आधारित सामाजिक सुरक्षा कोष (SSF) मा निजी र अनौपचारिक क्षेत्रको आकर्षण',
      question:
        'कानुनी बाध्यता भए पनि निजी प्रतिष्ठान र अनौपचारिक श्रमिकहरू सामाजिक सुरक्षा कोषमा कम आबद्ध हुनुको कारण विश्लेषण गर्दै व्यावहारिक प्रोत्साहन उपाय लेख्नुहोस् ।',
      introduction:
        'सामाजिक सुरक्षा कोषको कडा ३१% योगदान संरचना साना उद्यम र दैनिक ज्यालादारी श्रमिकका लागि लचिलो बन्न सकेको छैन ।',
      sections: [
        [
          '१. आबद्धता नबढ्नुका कारण',
          'कर्मचारी सञ्चय कोष जस्तो सजिलो सापटी र एकमुष्ट नगद फिर्तीको अस्पष्टता तथा साना व्यवसायमा २०% रोजगारदाता भार मुख्य बाधक हुन् ।',
        ],
        [
          '२. लचिलो योगदान र पोर्टेबल सुविधा',
          'घर–शिक्षा प्रयोजनका लागि **सजिलो आंशिक सापटी**, साना उद्यमका लागि **क्रमानुगत योगदान दर**, अनौपचारिक/वैदेशिक श्रमिकमा सरकारी सह–योगदान र **आन्तरिक राजस्व कर प्रणाली (PAN)** सँग एकीकृत दर्ता गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'लचिलो सापटी सुविधा र कर प्रणालीसँगको एकीकरणले सामाजिक सुरक्षा कोषमा निजी तथा अनौपचारिक आबद्धता व्यापक बनाउँछ ।',
    },
    rubric: [
      ['Highlighted SME payroll resistance and worker liquidity preference vs EPF/CIT.', 'साना उद्यम भार र एकमुष्ट तरलताको चाहना देखाइएको ।'],
      ['Recommended portable housing/education loans, tiered SME rates, and IRD linkage.', 'सहज सापटी, क्रमानुगत दर र कर प्रणाली आबद्धता सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2398',
    subject: 'Sectoral & Welfare Governance',
    marks: 5,
    sourceTitle: 'Social Security Act 2075 — Integrated Social Registry Reform',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Building an Integrated Social Registry Across 70+ Fragmented Welfare Schemes',
      question:
        'Nepal operates dozens of uncoordinated cash allowances, nutrition grants, and disability/scholarship stipends across federal, provincial, and local tiers—causing duplication and inclusion errors. Design a Unified Social Registry.',
      introduction:
        'Fragmented categorical welfare transfers inflate overhead while missing extreme-poor families outside political favor.',
      sections: [
        [
          '1. Cost of Fragmentation',
          'Affluent pensioners collect universal benefits via duplicate lists while impoverished informal orphans miss both federal stipends and provincial health subsidies.',
        ],
        [
          '2. Single NID-Linked Dynamic Social Registry',
          'Consolidate all federal, provincial, and municipal allowances onto one **National ID (NID)-Verified Social Registry** tracking household socio-economic vulnerability, automatically graduating non-poor beneficiaries toward voluntary rebates while targeting extra nutrition/care top-ups to bottom-quintile homes.',
        ],
      ],
      conclusion:
        'One dynamic NID-linked registry stops duplicate leakages and concentrates welfare rupees on Nepal’s truly vulnerable.',
    },
    ne: {
      title: 'छरिएका सामाजिक सुरक्षा कार्यक्रमलाई एकीकृत सामाजिक पञ्जीकरण (Integrated Social Registry) मा जोड्ने उपाय',
      question:
        'तीनै तहमा दर्जनौँ छुट्टाछुट्टै भत्ता, छात्रवृत्ति र अनुदान छरिँदा दोहोरोपन र लक्षित वर्ग छुट्ने समस्या देखिएको छ । एकीकृत सामाजिक सुरक्षा पञ्जीकरण ढाँचा लेख्नुहोस् ।',
      introduction:
        'समाज कल्याणका दर्जनौँ भत्ता र सहुलियत एउटै डिजिटल तथ्याङ्क प्रणालीमा नजोडिँदा राज्यको ठुलो स्रोत दोहोरोपनमा खेर गइरहेको छ ।',
      sections: [
        [
          '१. विखण्डित वितरणको समस्या',
          'धनी र पहुँचवालाले बहुसुविधा लिइरहने तर अतिविपन्न र असङ्गठित परिवार आधारभूत सहायताबाटै छुट्ने त्रुटि कायम छ ।',
        ],
        [
          '२. राष्ट्रिय परिचयपत्र–आधारित एकीकृत पञ्जीकरण',
          'तीनै तहका भत्ता, छात्रवृत्ति र बीमा अनुदानलाई **राष्ट्रिय परिचयपत्र (NID) सँग जोडिएको एउटै गतिशील सामाजिक पञ्जीकरण** मा आबद्ध गरी अतिविपन्न घरधुरीलाई स्वचालित रूपमा थप लक्षित सहायता प्रदान गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'एकीकृत डिजिटल पञ्जीकरणले दोहोरो भुक्तानी रोकी सामाजिक न्याय र वित्तीय दिगोपन दुवै कायम गर्दछ ।',
    },
    rubric: [
      ['Identified double-dipping and omission errors from fragmented 3-tier schemes.', 'तीन तहका भत्तामा दोहोरोपन र बहिष्करण त्रुटि देखाइएको ।'],
      ['Proposed NID-linked dynamic unified registry targeting bottom-quintile vulnerability.', 'NID आबद्ध एकीकृत सामाजिक पञ्जीकरण सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2399',
    subject: 'Sectoral & Welfare Governance',
    marks: 10,
    sourceTitle: 'National Land Commission Dissolution Cycles & Landless (*Sukumbasi*) Governance',
    sourcePath: CONST_PDF,
    en: {
      title: 'Ending Regime-Driven Land Commission Churn & Resolving *Sukumbasi* Claims Permanently',
      question:
        'Every change in federal government dissolves and reconstitutes the National Land Commission (*Bhumi Aayog*), wasting crores in fresh political appointments while genuine *Sukumbasi* and *Avyavasthit Basobasi* await titles for decades. Propose a permanent institutional solution.',
      introduction:
        'Over 14 successive Land Commissions since 1956 turned landlessness from a solvable cadastral exercise into an endless partisan vote-bank industry.',
      sections: [
        [
          '1. Structural Flaws of Ad-Hoc Commissions',
          'Dissolving commissions mid-verification discards millions of collected digital applications, encouraging opportunists to encroach fresh riverside and forest fringes awaiting the next party commission.',
        ],
        [
          '2. Permanent Statutory Tribunal & Municipal Survey Sunset',
          'Abolish political district commissions permanently and vest adjudication inside existing **Municipal Judicial–Survey Desks audited by a Permanent Independent Land Tribunal**.',
          'Lock a strict **One-Time 2079 Satellite-Imagery Cut-Off Date**: pre-cutoff genuine landless families earn non-transferable (15-year lock) housing titles on safe municipal land—never floodplains or national forests—while post-cutoff encroachers face automated eviction.',
        ],
      ],
      conclusion:
        'Shifting land-title verification from temporary partisan commissions to permanent municipal cadastral courts ends political exploitation permanently.',
    },
    ne: {
      title: 'सरकारपिच्छे भूमि आयोग विघटनको चक्र अन्त्य र सुकुम्बासी समस्याको स्थायी समाधान',
      question:
        'सरकार फेरिएपिच्छे राष्ट्रिय भूमि आयोग विघटन र पुनर्गठन हुँदा करोडौँ खर्च खेर जाने तर वास्तविक भूमिहीन र सुकुम्बासीले लालपुर्जा नपाउने समस्या कसरी स्थायी रूपले हल गर्न सकिन्छ ? विवेचना गर्नुहोस् ।',
      introduction:
        'वि.सं. २०१३ यता एक दर्जनभन्दा बढी अस्थायी भूमि आयोग बन्दा पनि समस्या नसुल्झिनु राजनीतिक दुरुपयोग र संस्थागत अस्थिरताको उपज हो ।',
      sections: [
        [
          '१. अस्थायी आयोगको दुश्चक्र',
          'नयाँ सरकारले अघिल्लो आयोगको डिजिटल निवेदन र नापजाँच रद्ध गर्दा अतिक्रमण झन् प्रोत्साहित भई नदीकिनार र वन अतिक्रमण बढेको छ ।',
        ],
        [
          '२. स्थायी न्यायाधिकरण र स्याटेलाइट कट–अफ समाधान',
          'दलीय जिल्ला समिति खारेज गरी **स्थायी स्वतन्त्र भूमि न्यायाधिकरण** र स्थानीय नापी–न्यायिक डेस्कमार्फत काम टुङ्ग्याइनुपर्छ ।',
          'ऐतिहासिक **स्याटेलाइट तस्बिर कट–अफ मिति** तोकी नदी–वनबाहेकका सुरक्षित क्षेत्रमा वास्तविक भूमिहीनलाई १५ वर्ष बेच्न नपाइने लालपुर्जा दिने र कट–अफपछिको अतिक्रमण तुरुन्त खाली गराइनुपर्छ ।',
        ],
      ],
      conclusion:
        'स्याटेलाइट प्रमाण र स्थायी भूमि न्यायाधिकरणले सुकुम्बासी समस्यालाई राजनीतिक भोट–बैंकबाट सदाका लागि मुक्त गर्दछ ।',
    },
    rubric: [
      ['Exposed political commission dissolution churn and fresh-encroachment moral hazard.', 'आयोग विघटन चक्र र नयाँ अतिक्रमण प्रोत्साहनको समस्या देखाइएको ।'],
      ['Proposed permanent Land Tribunal, satellite cut-off, and non-saleable safe titles.', 'स्थायी न्यायाधिकरण, स्याटेलाइट कट–अफ र सुरक्षित लालपुर्जा सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2400',
    subject: 'Sectoral & Welfare Governance',
    marks: 5,
    sourceTitle: 'Land Use Act 2076 — *Bhumi Bank* (Land Bank) Governance Safeguards',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Designing Transparent *Bhumi Bank* (Land Bank) Rules for Fallow Farmland',
      question:
        'Youth outmigration leaves nearly 30% of mid-hill arable terraces fallow, yet proposals for municipal *Bhumi Banks* stalled over fears of corporate land grabs and absentee owner distrust. Outline safe governance rules.',
      introduction:
        'A municipal Land Bank acts as a neutral leasing clearinghouse—never seizing ownership—to reconnect abandoned terraces with youth agro-entrepreneurs.',
      sections: [
        [
          '1. Causes of Stakeholder Mistrust',
          'Migrant landowners fear hostile tenancy claims (*Mohiyani*) if they lease out plots, while young returnees cannot obtain bank loans on informal verbal leases.',
        ],
        [
          '2. Statutory Lease-Guarantee Architecture',
          'Legally bar any *Mohiyani* ownership claim on registered **Municipal Land Bank Contracts**, offer **3-to-15 year standardized escrow leases** guaranteed by the palika, and allow lease contracts to serve as **agricultural collateral** for soft cooperative credit.',
        ],
      ],
      conclusion:
        'Ironclad protection against tenancy claims paired with bankable lease certificates turns barren hill terraces back into commercial orchards.',
    },
    ne: {
      title: 'बाँझो खेतीयोग्य जमिन उपयोगका लागि पारदर्शी ‘भूमि बैंक’ सञ्चालनका आधारहरू',
      question:
        'युवा पलायनले पहाडको झण्डै ३०% खेतीयोग्य जमिन बाँझो रहँदा पनि मोही लाग्ने डर र विश्वासको अभावले भूमि बैंक चल्न सकेन । सुरक्षित भूमि बैंक नीति लेख्नुहोस् ।',
      introduction:
        'भूमि बैंक जग्गा खोस्ने संस्था होइन, जग्गाधनी र खेती गर्न चाहने उद्यमीबीच सुरक्षित करार गराउने स्थानीय मध्यस्थ संयन्त्र हो ।',
      sections: [
        [
          '१. अविश्वासका जड',
          'जग्गाधनीमा भविष्यमा मोही हक दाबी हुने डर र किसानमा औपचारिक करारबिना कृषि ऋण तथा बीमा नपाइने समस्या छ ।',
        ],
        [
          '२. कानुनी संरक्षण र धितो–योग्य लिज',
          'भूमि बैंकमार्फत गरिएका करारमा **मोही हक नलाग्ने पूर्ण कानुनी ग्यारेन्टी**, पालिकाको रोहवरमा ३–१५ वर्षे **मानक भाडा करार** र सोही करारको आधारमा **सहुलियत कृषि ऋण** पाउने व्यवस्था गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'स्वामित्व सुरक्षाको ग्यारेन्टी र ऋणयोग्य करारपत्रले बाँझो पाखालाई व्यावसायिक खेतीमा फर्काउँछ ।',
    },
    rubric: [
      ['Identified Mohiyani fear among owners and lack of bankable collateral for lessees.', 'मोही लाग्ने डर र किसानको ऋण अभाव देखाइएको ।'],
      ['Proposed zero-tenancy statutory protection, municipal escrow contracts, and loan collateral.', 'मोही नलाग्ने ग्यारेन्टी, मानक करार र ऋण धितो सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2401',
    subject: 'Sectoral & Welfare Governance',
    marks: 5,
    sourceTitle: 'Environment Protection Act 2076 & Forest Act 2076 — 60-Day EIA Timelines',
    sourcePath: GEO_PDF,
    en: {
      title: 'Breaking the Forest–Infrastructure Gridlock Through Credible Fast-Track EIA Audits',
      question:
        'Strategic highways, transmission lines, and hydro dams stall for 3–5 years awaiting tree-cutting and Environmental Impact Assessment (EIA) approvals, yet hastily rubber-stamped EIAs cause massive landslides. Balance speed with ecological rigor.',
      introduction:
        'Both endless bureaucratic delay and shoddy copy-paste EIAs damage national welfare equally.',
      sections: [
        [
          '1. Dual Dysfunction in EIA Governance',
          'Private consultants copy-paste boilerplate EIAs without geological checks, while multi-layer MoFE/DFO file transfers take years to count individual tree species.',
        ],
        [
          '2. Time-Bound Joint Clearance & Accredited Reviewers',
          'Enforce a **Single Digital Joint EIA–Tree Clearance Portal** carrying a binding **90-day Approval/Rejection Statutory Clock**, introduce strict blacklisting for **plagiarized EIA consultants**, and permit monetary payments into a **Strategic Watershed Land-Swap Fund** where corridor forest land is impossible to replace locally.',
        ],
      ],
      conclusion:
        'Strict consultant accountability paired with 90-day joint portal clocks clears green transmission lines without sacrificing Himalayan slope stability.',
    },
    ne: {
      title: 'विकास आयोजनामा वन र वातावरणीय प्रभाव मूल्याङ्कन (EIA) को ढिलासुस्ती तथा गुणस्तर सुधार',
      question:
        'प्रसारण लाइन र राजमार्ग वन–EIA स्वीकृतिमा वर्षौँ अड्कने तर नक्कली कपी–पेस्ट EIA प्रतिवेदनले पहिरो निम्त्याउने दोहोरो समस्या कसरी सुल्झाउने ? लेख्नुहोस् ।',
      introduction:
        'विकास र वातावरणबीचको द्वन्द्व रुख कटानीको ढिलाइले होइन, कमजोर वैज्ञानिक मूल्याङ्कन र तहगत फाइल घुमाइले चर्काएको छ ।',
      sections: [
        [
          '१. दोहोरो समस्या',
          'परामर्शदाताले स्थलगत भू–गर्भ जाँचबिना कपी–पेस्ट प्रतिवेदन बनाउनु र वन तथा वातावरण मन्त्रालयका अलग–अलग तहमा फाइल वर्षौँ अड्किनु मुख्य बाधा हुन् ।',
        ],
        [
          '२. समयसीमा र कडा परामर्शदाता नियमन',
          'EIA र रुख कटानीको **एकीकृत डिजिटल पोर्टलमा ९० दिने बाध्यकारी निर्णय समयसीमा** तोकिनुपर्छ ।',
          'नक्कली प्रतिवेदन दिने परामर्शदातालाई कालोसूचीमा राख्ने र सट्टा जग्गा नपाइने ठाउँमा **राष्ट्रिय जलाधार पुनरुत्थान कोष** मा रकम जम्मा गर्ने लचिलो नीति लागू गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'नक्कली प्रतिवेदनमाथि कडाइ र ९० दिने एकद्वार समयसीमाले हरित ऊर्जा र सुरक्षित पूर्वाधार दुवैलाई गति दिन्छ ।',
    },
    rubric: [
      ['Critiqued both 3-year tree-felling delays and plagiarized boilerplate EIAs.', 'वर्षौँको फाइल ढिलाइ र कपी–पेस्ट EIA दुवै देखाइएको ।'],
      ['Recommended 90-day joint portal clock, consultant blacklisting, and watershed fund.', '९० दिने संयुक्त पोर्टल, कालोसूची र जलाधार कोष सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2402',
    subject: 'Sectoral & Welfare Governance',
    marks: 10,
    sourceTitle: 'National Parks & Wildlife Conservation Act 2029 — Buffer Zone & Conflict Compensation',
    sourcePath: GEO_PDF,
    en: {
      title: 'Resolving Human–Wildlife Conflict & Buffer-Zone Governance Around Protected Parks',
      question:
        'While Nepal’s tiger and rhino conservation wins global acclaim, buffer-zone communities around Chitwan, Bardiya, and Suklaphanta suffer fatal wildlife attacks, crop devastation, and delayed relief payouts. Propose an equitable conservation governance framework.',
      introduction:
        'Conservation collapses if marginalized Tharu, Bote, and hill buffer-zone villagers pay the blood and crop price of global biodiversity triumphs.',
      sections: [
        [
          '1. Conservation–Livelihood Disconnect',
          'Claims for elephant/tiger crop and livestock losses require cumbersome forest-range verifications taking 6–12 months to reimburse.',
          'Although 30%–50% of park revenues flow back to Buffer Zone User Committees, elite resort owners and infrastructure contractors capture disproportionate committee power.',
        ],
        [
          '2. Instant Relief & Inclusive Buffer-Zone Governance',
          'Automate **48-Hour Emergency Ex-Gratia Payouts** via municipal ward verification backed by a **Parametric Wildlife Crop Insurance Pool** funded from park entry royalties.',
          'Reform Buffer Zone User Committee rules to guarantee proportional representation of **indigenous forest-dependent groups and frontline conflict wards**.',
          'Invest park revenues predominantly into **solar bio-fencing, wildlife-safe livestock pens, and community-owned eco-homestays** rather than asphalt roads.',
        ],
      ],
      conclusion:
        '48-hour rapid relief, insured crops, and equitable buffer-zone benefits turn fearful villagers into proud conservation guardians.',
    },
    ne: {
      title: 'राष्ट्रिय निकुञ्ज मध्यवर्ती क्षेत्र शासन र मानव–वन्यजन्तु द्वन्द्वको न्यायपूर्ण समाधान',
      question:
        'चितवन, बर्दिया जस्ता निकुञ्ज वरपर बाघ, गैंडा र हात्तीको आक्रमण तथा बाली विनाश बढ्दा क्षतिपूर्ति पाउन महिनौँ लाग्ने समस्या छ । मध्यवर्ती क्षेत्र सुशासन र द्वन्द्व न्यूनीकरण ढाँचा लेख्नुहोस् ।',
      introduction:
        'संरक्षणको विश्वव्यापी सफलताको मूल्य सीमावर्ती गरिब किसान र आदिवासी समुदायले ज्यान तथा बाली गुमाएर तिर्नुपर्नु न्यायसङ्गत हुँदैन ।',
      sections: [
        [
          '१. मध्यवर्ती शासनका कमजोरी',
          'क्षतिपूर्ति सिफारिसको जटिल कागजी प्रक्रियाले ६–१२ महिना लाग्नु तथा निकुञ्ज आम्दानीको ३०%–५०% हिस्सा पहुँचवाला उपभोक्ता समितिमै थुप्रिनु मुख्य समस्या हुन् ।',
        ],
        [
          '२. ४८ घण्टे राहत र समावेशी समिति सुधार',
          'निकुञ्ज रोयल्टीबाट **४८ घण्टे आकस्मिक राहत कोष** र **मौसमी–वन्यजन्तु बाली बीमा** तत्काल भुक्तानी हुने व्यवस्था गरिनुपर्छ ।',
          'मध्यवर्ती समितिमा द्वन्द्वग्रस्त वडा र आदिवासी–जनजातिको सुनिश्चित प्रतिनिधित्व गरी बजेट सोलार फेन्सिङ, सुरक्षित गोठ र सामुदायिक होमस्टेमा लगाइनुपर्छ ।',
        ],
      ],
      conclusion:
        'द्रुत क्षतिपूर्ति र प्रभावित समुदायकेन्द्रित लाभ बाँडफाँडले संरक्षण र स्थानीय जीविकोपार्जनलाई सँगसँगै बलियो बनाउँछ ।',
    },
    rubric: [
      ['Exposed slow claim payouts and elite capture inside 30-50% buffer-zone funds.', 'राहत ढिलाइ र मध्यवर्ती कोषमा पहुँचवालाको कब्जा देखाइएको ।'],
      ['Proposed 48-hr payouts, crop insurance pool, indigenous seats, and solar bio-fences.', '४८ घण्टे राहत, बाली बीमा, आदिवासी प्रतिनिधित्व र सोलार बार सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2403',
    subject: 'Sectoral & Welfare Governance',
    marks: 5,
    sourceTitle: 'National Identity Card (NID) Act 2076 — Digital Exclusion Safeguards',
    sourcePath: CONST_PDF,
    en: {
      title: 'Preventing Biometric Exclusion During Nepal’s Rollout of the National Identity Card (NID)',
      question:
        'Making the National Identity Card (*Rastriya Parichayapatra*) mandatory for pensions, passports, and SIM cards risks cutting off elderly citizens with worn fingerprints and remote hill residents. Design an exclusion-proof NID rollout.',
      introduction:
        'Digital identity must widen administrative inclusion—never revoke constitutional rights of frail elders due to biometric scanner failures.',
      sections: [
        [
          '1. Exclusion Risks in Rigid Biometrics',
          'Manual farm laborers and elderly pensioners suffer high fingerprint scan failure rates, while district-HQ enrollment centers force costly multi-day travel.',
        ],
        [
          '2. Multi-Modal Fallback & Ward Mobile Camps',
          'Legally mandate **Iris/Face Recognition + Offline OTP/Ward-Witness Fallbacks** whenever fingerprints fail, prohibit hard cut-offs until **Ward-Level Mobile Enrollment Vans** achieve 98% coverage, and run strict **Privacy Audit Firewalls** barring commercial profiling.',
        ],
      ],
      conclusion:
        'Non-fingerprint fallbacks and mobile ward camps turn NID into seamless access without denying a single grandmother her pension.',
    },
    ne: {
      title: 'राष्ट्रिय परिचयपत्र (NID) अनिवार्यतामा ज्येष्ठ नागरिक र बायोमेट्रिक बहिष्करणबाट सुरक्षा',
      question:
        'सामाजिक सुरक्षा भत्ता र राहदानीमा राष्ट्रिय परिचयपत्र अनिवार्य गर्दा औँठाछाप नमेटिने ज्येष्ठ नागरिक र दुर्गम बासिन्दा सेवाबाट वञ्चित हुने जोखिम कसरी रोक्ने ? लेख्नुहोस् ।',
      introduction:
        'डिजिटल पहिचान प्रणाली नागरिकको सुविधा बढाउनका लागि हो, औँठाछाप नचल्ने वृद्धवृद्धाको भत्ता रोक्नका लागि होइन ।',
      sections: [
        [
          '१. कठोर बायोमेट्रिकका जोखिम',
          'खेती–श्रमले औँलाको रेखा मेटिएका वृद्धको स्क्यान असफल हुनु र जिल्ला सदरमुकाम धाइरहनुपर्ने बाध्यता प्रमुख अवरोध हुन् ।',
        ],
        [
          '२. वैकल्पिक प्रमाणीकरण र वडा घुम्ती शिविर',
          'औँठाछाप नचलेमा **आँखाको नानी (Iris), अनुहार पहिचान वा वडा–सर्जमिन वैकल्पिक प्रमाणीकरण** अनिवार्य गरी ९८% वडास्तरीय घुम्ती दर्ता पूरा नभएसम्म कठोर कट–अफ रोक लगाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'बहु–वैकल्पिक प्रमाणीकरण र वडा घुम्ती शिविरले एक जना पनि ज्येष्ठ नागरिकलाई सेवाबाट वञ्चित नहुने ग्यारेन्टी गर्दछ ।',
    },
    rubric: [
      ['Flagged worn-fingerprint failures among elders and district travel hurdles.', 'औँठाछाप असफलता र सदरमुकाम धाउनुपर्ने समस्या देखाइएको ।'],
      ['Proposed iris/ward-witness fallbacks, mobile ward vans, and privacy firewalls.', 'वैकल्पिक प्रमाणीकरण, वडा घुम्ती शिविर र गोपनीयता सुरक्षा सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2404',
    subject: 'Sectoral & Welfare Governance',
    marks: 5,
    sourceTitle: 'GovTech & Data Interoperability Standards — Nagarik App Architecture',
    sourcePath: GG_PDF,
    en: {
      title: 'Enforcing Mandatory Open API Interoperability Across Fragmented GovTech Portals',
      question:
        'Citizens upload identical citizenship scans separately across Transport, Tax, Passport, Malpot, and Municipal portals because agencies hoard isolated databases. Outline an enforceable Nepal GovTech Interoperability Framework.',
      introduction:
        'E-governance fails when agencies merely replace paper stacks with disconnected software silos owned by different private vendors.',
      sections: [
        [
          '1. Causes of Digital Silos',
          'Vendor lock-in contracts, proprietary data schemas, and bureaucratic turf hoarding prevent real-time API verification.',
        ],
        [
          '2. National Data Exchange Layer (*Nagarik X-Road*)',
          'Mandate a **Unified National Data Exchange Layer (modeled on Estonia X-Road)** requiring every public IT tender to expose **standardized REST APIs, open data schemas, and government-owned source code**—enabling Nagarik App to pull verified DoCR/IRD/DoTM tokens dynamically.',
        ],
      ],
      conclusion:
        'Banning vendor-locked silos and routing agencies through one consent-based API exchange turns isolated websites into seamless GovTech.',
    },
    ne: {
      title: 'सरकारी सफ्टवेयरबीच अनिवार्य खुला API अन्तरआबद्धता र ‘नागरिक एक्स–रोड’ ढाँचा',
      question:
        'यातायात, कर, मालपोत र पालिका पोर्टलहरू आपसमा नजोडिँदा नागरिकले हरेक ठाउँमा उही कागजात अपलोड गर्नुपर्ने बाध्यता छ । सरकारी प्रविधि अन्तरआबद्धता (Interoperability) सुधारका उपाय लेख्नुहोस् ।',
      introduction:
        'विभागैपिच्छे अलग सफ्टवेयर भेन्डर र बन्द डाटाबेस राख्नु डिजिटल सुशासनको मुख्य अवरोध हो ।',
      sections: [
        [
          '१. डिजिटल टापु (Silos) बन्नुका कारण',
          'निजी भेन्डरको सोर्स–कोड एकाधिकार र साझा डाटा मापदण्ड नहुँदा एक निकायको विवरण अर्कोले स्वतः तान्न सक्दैन ।',
        ],
        [
          '२. साझा डाटा विनिमय तह (X-Road मोडल)',
          'इस्टोनियाको X-Road मोडलमा **राष्ट्रिय डाटा विनिमय तह** बनाई सबै सरकारी खरिदमा **मानक खुला API र सरकारी स्वामित्वको सोर्स–कोड** अनिवार्य गरिए नागरिक एपबाटै एक–पटकमा सेवा पूरा हुन्छ ।',
        ],
      ],
      conclusion:
        'खुला API र साझा डाटा विनिमय तहले सरकारी कार्यालयबीच कागज बोक्ने बाध्यता सदाका लागि अन्त्य गर्दछ ।',
    },
    rubric: [
      ['Diagnosed vendor lock-in and proprietary schemas behind fragmented portals.', 'भेन्डर एकाधिकार र बन्द डाटाबेसको कमजोरी स्पष्ट पारिएको ।'],
      ['Proposed X-Road exchange layer, open REST APIs, and state-owned source code.', 'एक्स–रोड विनिमय तह, खुला API र सोर्स–कोड स्वामित्व सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2405',
    subject: 'Sectoral & Welfare Governance',
    marks: 10,
    sourceTitle: 'Higher Education & University Service Commissions — Academic Governance Reform',
    sourcePath: CONST_PDF,
    en: {
      title: 'Depoliticizing Nepal’s Universities: Reforming VC Appointments & Service Commissions',
      question:
        'Partisan padlocks (*Talabandi*), delayed exam results at Tribhuvan University, and quota-based Vice-Chancellor appointments drive over 100,000 Nepali youth to study abroad annually. Design a credible higher-education governance overhaul.',
      introduction:
        'When Prime Ministers act as ceremonial Chancellors nominating party-aligned Vice-Chancellors, campuses mirror partisan street battles rather than research labs.',
      sections: [
        [
          '1. Roots of Academic Decay',
          'Political appointment of VCs, Deans, and University Service Commission heads breeds ideological hiring (*Bhagbanda*), irregular fast-track permanent absorption (*Karar* to *Sthayi*), and tolerance of campus extortion.',
        ],
        [
          '2. Higher Education Governance Overhaul',
          'Replace the Prime Minister–Chancellor model with **Independent Academic Boards of Trustees** selecting VCs globally via verifiable academic-leadership rubrics.',
          'Merge fragmented university exam tracks onto an **Automated Digital Exam & 30-Day Transcript System** audited by an empowered **Quality Assurance and Accreditation (UGC–QAA)** authority.',
          'Criminalize campus administrative padlocks under Essential Academic Services rules while transferring campus disputes to independent **University Ombudspersons**.',
        ],
      ],
      conclusion:
        'Trustee-selected academic leaders, open merit recruitment, and 30-day digital exams reverse Nepal’s historic student brain drain.',
    },
    ne: {
      title: 'विश्वविद्यालयको राजनीतीकरण अन्त्य: उपकुलपति छनोट र सेवा आयोग सुधार',
      question:
        'दलीय भागबण्डाको उपकुलपति नियुक्ति, तालाबन्दी र परीक्षा नतिजा ढिलाइले वार्षिक लाखौँ नेपाली विद्यार्थी विदेश पलायन भइरहेका छन् । उच्च शिक्षा शासन सुधार्ने समग्र ढाँचा प्रस्तुत गर्नुहोस् ।',
      introduction:
        'प्रधानमन्त्री कुलपति रहने र दलीय कोटामा पदाधिकारी बाँड्ने संरचनाले विश्वविद्यालयलाई ज्ञानको मन्दिरबाट दलीय अखडा बनाएको छ ।',
      sections: [
        [
          '१. शैक्षिक क्षयीकरणका जड',
          'दलीय नियुक्ति, प्रक्रिया छलेर करारबाट स्वतः स्थायी गर्ने दबाब र प्रशासनिक तालाबन्दीमा दण्डहीनताले शैक्षिक क्यालेन्डर ध्वस्त भएको छ ।',
        ],
        [
          '२. उच्च शिक्षा सुशासन प्याकेज',
          'प्रधानमन्त्री कुलपति प्रणालीको सट्टा **स्वतन्त्र बोर्ड अफ ट्रस्टिज (Board of Trustees)** बाट खुला प्रतिस्पर्धामार्फत उपकुलपति छानिनुपर्छ ।',
          'स्वचालित **डिजिटल परीक्षा तथा ३० दिने नतिजा प्रणाली**, विश्वविद्यालय अनुदान आयोग (UGC) को कडा गुणस्तर प्रत्यायन र क्याम्पस तालाबन्दीमा कानुनी रोक लगाइनुपर्छ ।',
        ],
      ],
      conclusion:
        'ट्रस्टी–छनोट नेतृत्व, मेरिट भर्ती र समयबद्ध परीक्षा पात्रोले नेपाली युवालाई स्वदेशमै गुणस्तरीय उच्च शिक्षाको विश्वास फर्काउँछ ।',
    },
    rubric: [
      ['Linked political Chancellorship/Bhagbanda to exam chaos and student exodus.', 'दलीय कुलपति/भागबण्डालाई परीक्षा अराजकता र पलायनसँग जोडिएको ।'],
      ['Proposed Boards of Trustees, 30-day digital exams, UGC-QAA teeth, and lock bans.', 'बोर्ड अफ ट्रस्टिज, ३० दिने नतिजा, UGC कडाइ र तालाबन्दी निषेध सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2406',
    subject: 'Sectoral & Welfare Governance',
    marks: 5,
    sourceTitle: 'National AI Concept Paper & Algorithmic Fairness in Public Administration',
    sourcePath: GG_PDF,
    en: {
      title: 'Governing Artificial Intelligence (AI) Risks in Public Welfare, Credit & Policing',
      question:
        'As Nepali banks, ministries, and municipal registries deploy AI tools for credit scoring, welfare targeting, and facial CCTV, how should the state guard against algorithmic bias and privacy breaches?',
      introduction:
        'Deploying unverified black-box AI on incomplete Nepali datasets risks automating caste, gender, and regional discrimination at scale.',
      sections: [
        [
          '1. Algorithmic Governance Risks',
          'Training models on skewed urban datasets penalizes rural/marginalized applicants in loans or social grants while opaque surveillance threatens privacy.',
        ],
        [
          '2. Risk-Tiered AI Governance Principles',
          'Adopt a **Risk-Tiered AI Regulation** prohibiting live mass-facial profiling in public protests, mandating **Human-in-the-Loop Appeals** and **Explainable Reasoning** for any welfare/credit denial, and auditing Nepali-language training corpora for regional bias.',
        ],
      ],
      conclusion:
        'Explainable decisions and mandatory human appeal rights ensure AI augments public service speed without sacrificing constitutional equality.',
    },
    ne: {
      title: 'सार्वजनिक सेवा, ऋण र निगरानीमा कृत्रिम बुद्धिमत्ता (AI) प्रयोग र एल्गोरिदमिक न्याय',
      question:
        'बैंकको क्रेडिट स्कोरिङ, कल्याणकारी छनोट र अनुहार पहिचान CCTV मा AI प्रयोग बढ्दै जाँदा जातीय, क्षेत्रीय वा लैङ्गिक पूर्वाग्रह र गोपनीयता उल्लङ्घन रोक्ने नियामकीय सिद्धान्त लेख्नुहोस् ।',
      introduction:
        'अपूर्ण वा असमान तथ्याङ्कमा प्रशिक्षित AI प्रयोग गर्दा डिजिटल प्रणालीले पुरानो सामाजिक विभेदलाई झन् तीव्र गतिमा दोहोर्याउने जोखिम रहन्छ ।',
      sections: [
        [
          '१. एल्गोरिदमिक जोखिम',
          'सहरी तथ्याङ्कमा आधारित मोडलले ग्रामीण वा सीमान्तकृत नागरिकलाई ऋण र भत्ताबाट वञ्चित गर्न तथा अनियन्त्रित अनुहार स्क्यानिङले नागरिक अधिकार कुण्ठित गर्न सक्छ ।',
        ],
        [
          '२. जोखिम–वर्गीकृत AI नियम',
          'सार्वजनिक विरोधमा मास–फेसियल निगरानी निषेध गर्दै भत्ता वा ऋण अस्वीकार हुँदा **व्याख्यायोग्य कारण र मानवीय पुनरावलोकन (Human-in-the-Loop)** अनिवार्य गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'व्याख्यायोग्य निर्णय र मानवीय पुनरावेदन हकले AI लाई संवैधानिक समानताको दायराभित्र राख्दछ ।',
    },
    rubric: [
      ['Identified dataset bias and surveillance privacy hazards in public AI adoption.', 'तथ्याङ्क पूर्वाग्रह र निगरानी जोखिम स्पष्ट पारिएको ।'],
      ['Proposed risk-tiered rules, explainability, bias audits, and human-in-the-loop appeals.', 'जोखिम वर्गीकरण, व्याख्यायोग्य कारण र मानवीय पुनरावलोकन सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2407',
    subject: 'Sectoral & Welfare Governance',
    marks: 5,
    sourceTitle: 'Climate Loss and Damage Fund & Direct Fiduciary Readiness',
    sourcePath: GEO_PDF,
    en: {
      title: 'Preparing Nepal’s Fiduciary Institutions to Access Global Climate Loss & Damage Finance',
      question:
        'Despite losing millions to GLOFs, Thame/Melamchi floods, and erratic droughts, Nepal captures only a trickle of global GCF and Loss-and-Damage climate funds. What fiduciary and governance upgrades unlock direct international access?',
      introduction:
        'International climate funds channel capital through accredited national agencies—not slow, audit-challenged line ministries.',
      sections: [
        [
          '1. Bottlenecks to Climate Finance',
          'High intermediary UN/MDB fees drain up to 15% of grants because Nepal lacks subnational accredited fiduciary entities capable of rapid gender/safeguard reporting.',
        ],
        [
          '2. Direct-Access Climate Fiduciary Hub',
          'Fast-track **AEPC, Town Development Fund (TDF), and Commercial Banks** to full GCF/Adaptation Fund direct accreditation, create a unified **National Loss-and-Damage Compensation Ledger** tracking verified municipal damages, and route 80% directly to local adaptation.',
        ],
      ],
      conclusion:
        'Accrediting clean fiduciary hubs and transparent municipal loss ledgers unlocks rapid global climate reparations for vulnerable mountain valleys.',
    },
    ne: {
      title: 'जलवायु हानि–नोक्सानी (Loss and Damage) कोषमा नेपालको प्रत्यक्ष वित्तीय पहुँच र सुशासन',
      question:
        'थामे र मेलम्ची जस्ता हिमाली–पहाडी बाढीबाट अर्बौँ क्षति बेहोर्दा पनि नेपालले विश्व जलवायु कोषबाट पर्याप्त रकम तान्न सकेको छैन । प्रत्यक्ष पहुँचका लागि कस्ता वित्तीय सुशासन सुधार आवश्यक छन् ?',
      introduction:
        'अन्तर्राष्ट्रिय जलवायु कोषले मध्यस्थ निकायको महँगो कमिसनबिना सिधै रकम दिन बलियो वित्तीय र वातावरणीय सुशासन मापदण्ड खोज्दछन् ।',
      sections: [
        [
          '१. प्रत्यक्ष पहुँचका अवरोध',
          'राष्ट्रिय संस्थाहरूको अन्तर्राष्ट्रिय प्रमाणीकरण (Accreditation) कमी र स्थानीय तहमा भएको जलवायु क्षतिको वैज्ञानिक अभिलेख नहुँदा मध्यस्थ संस्थाले १०%–१५% शुल्क काट्ने गरेका छन् ।',
        ],
        [
          '२. प्रत्यक्ष वित्तीय हब र क्षति लेजर',
          '**AEPC र नगर विकास कोष** लाई GCF मा प्रत्यक्ष प्रमाणीकरण गराई **राष्ट्रिय जलवायु क्षति लेजर** मार्फत ८०% रकम सोझै संकटासन्न स्थानीय तहमा पठाउने पारदर्शी प्रणाली बनाइनुपर्छ ।',
        ],
      ],
      conclusion:
        'प्रमाणित वित्तीय संस्था र डिजिटल क्षति अभिलेखले विश्व जलवायु क्षतिपूर्ति सिधै प्रभावित हिमाली बस्तीमा पुर्याउँछ ।',
    },
    rubric: [
      ['Highlighted intermediary fee losses and missing accredited domestic entities.', 'मध्यस्थ शुल्क र घरेलु प्रमाणीकरण कमी देखाइएको ।'],
      ['Recommended AEPC/TDF accreditation, damage ledgers, and 80% local routing.', 'AEPC/TDF प्रमाणीकरण, क्षति लेजर र ८०% स्थानीय प्रवाह सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2408',
    subject: 'Sectoral & Welfare Governance',
    marks: 10,
    sourceTitle: 'NRN Economic Citizenship (Art. 14) & Diaspora Bond / Investment Governance',
    sourcePath: CONST_PDF,
    en: {
      title: 'Operationalizing Non-Resident Nepali (NRN) Citizenship Without Friction',
      question:
        'Although the Constitution (Art. 14) and amended Citizenship Act grant Non-Resident Nepali (NRN) economic, social, and cultural citizenship, unclear property, banking, and repatriation regulations deter diaspora capital. Propose pragmatic reforms.',
      introduction:
        'Turning Nepal’s high-earning global diaspora from nostalgic remittances into patient equity investors requires seamless legal clarity after obtaining NRN cards.',
      sections: [
        [
          '1. Post-Card Administrative Friction',
          'NRN citizens still face conflicting NRB foreign-investment vs domestic bank KYC rules, Malpot confusion over agricultural vs urban land caps, and costly judicial probate on inherited family estates.',
        ],
        [
          '2. Seamless NRN Economic Ecosystem',
          'Harmonize **NRB, Malpot, and DoI Rules** so verified NRN Citizens open **Convertible Rupee Capital Accounts** allowing frictionless profit/principal repatriation on audited equity investments.',
          'Issue sovereign-backed **Diaspora Hydro & Infrastructure Savings Bonds** denominated transparently at competitive rates via digital NRB portals.',
          'Create a **15-Day One-Stop NRN Digital Desk** at embassies and CDO offices.',
        ],
      ],
      conclusion:
        'Harmonized NRB repatriation channels and clear property rights unlock billions in stable diaspora capital beyond consumption remittances.',
    },
    ne: {
      title: 'गैरआवासीय नेपाली (NRN) नागरिकता कार्यान्वयन र प्रवासी पुँजी आकर्षण',
      question:
        'संविधानको धारा १४ बमोजिम आर्थिक, सामाजिक र सांस्कृतिक अधिकारसहितको गैरआवासीय नेपाली नागरिकता लागू भए पनि बैंकिङ, जग्गा स्वामित्व र लाभांश फिर्तीका अस्पष्ट नियमले प्रवासी लगानी भित्रिन सकेको छैन । सुधारका उपाय लेख्नुहोस् ।',
      introduction:
        'विश्वभर फैलिएका नेपालीको ज्ञान र पुँजीलाई उपभोगमुखी रेमिट्यान्सबाट उत्पादनशील लगानीमा रूपान्तरण गर्न प्रस्ट कानुनी सहजीकरण अपरिहार्य छ ।',
      sections: [
        [
          '१. कार्डपछिका व्यावहारिक अवरोध',
          'NRN नागरिकता लिएपछि पनि राष्ट्र बैंकको विदेशी लगानी नियम, मालपोतको जग्गा सीमा र पैतृक सम्पत्ति हस्तान्तरणमा दोहोरो झन्झट कायम छ ।',
        ],
        [
          '२. सहज आर्थिक र बैंकिङ ढाँचा',
          'राष्ट्र बैंक, मालपोत र उद्योग विभागको नियम मिलाई **लाभांश फिर्तीयोग्य विशेष NRN लगानी खाता**, डिजिटल पोर्टलबाट **डायस्पोरा जलविद्युत् बन्ड** र १५ दिने अनलाइन सेवा डेस्क सञ्चालन गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'स्पष्ट पुँजी फिर्ती नियम र डिजिटल सेवा डेस्कले प्रवासी नेपालीको सीप र पुँजीलाई राष्ट्र निर्माणको प्रमुख साझेदार बनाउँछ ।',
    },
    rubric: [
      ['Pinpointed post-card conflicts across NRB KYC, Malpot land caps, and repatriation.', 'राष्ट्र बैंक KYC, मालपोत र लाभांश फिर्तीका द्वन्द्व देखाइएको ।'],
      ['Proposed convertible NRN capital accounts, digital Diaspora Bonds, and 15-day desks.', 'विशेष लगानी खाता, डायस्पोरा बन्ड र १५ दिने डेस्क सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2409',
    subject: 'Sectoral & Welfare Governance',
    marks: 5,
    sourceTitle: 'Drinking Water & Sanitation Act 2079 — WUSC Urban Governance Transition',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Graduating Rural Drinking Water Users Associations (WUSCs) Into Resilient Municipal Utilities',
      question:
        'Thousands of community-managed Water Users and Sanitation Committees (WUSCs) struggle with aging gravity pipes, E. coli contamination, and zero capital reserves as towns urbanize. Propose a sustainable transition model.',
      introduction:
        'Volunteer village committees built Nepal’s rural water coverage brilliantly, yet urbanizing municipalities outgrow unpaid committee treasurers.',
      sections: [
        [
          '1. WUSC Vulnerability at Urban Scale',
          'Below-cost flat tariffs cover pump electricity only, leaving zero depreciation funds for chlorination labs or climate-dried spring replacements.',
        ],
        [
          '2. Tiered Utility Professionalization',
          'Convert urban WUSCs (> 1,000 taps) into **Municipal–Community Water Utilities** managed by certified technicians under **volumetric lifeline-plus-progressive tariffs**, paired with mandatory monthly **WHO fecal-coliform public testing**.',
        ],
      ],
      conclusion:
        'Lifeline volumetric tariffs and municipal technical amalgamation keep community water affordable, clean, and financially solvent.',
    },
    ne: {
      title: 'खानेपानी उपभोक्ता समितिको सहरी रूपान्तरण र सुरक्षित जल सेवा शासन',
      question:
        'सहरीकरण बढ्दै जाँदा स्वयंसेवी खानेपानी उपभोक्ता समितिहरूले जीर्ण पाइप मर्मत, कोलिफर्म गुणस्तर जाँच र पुँजीगत कोष व्यवस्थापन गर्न नसक्ने अवस्था आएको छ । दिगो रूपान्तरण मोडल लेख्नुहोस् ।',
      introduction:
        'ग्रामीण बस्तीमा सफल मानिएको उपभोक्ता समिति प्रणाली तीव्र सहरीकरणसँगै व्यावसायिक उपयोगिता (Utility) मोडलमा स्तरोन्नति हुन आवश्यक छ ।',
      sections: [
        [
          '१. सामुदायिक समितिका सीमा',
          'न्यूनतम फ्ल्याट महसुलले मर्मत खर्च नपुग्नु, क्लोरिनेसन र जलवायु संकटले सुक्दै गएका मुहानको विकल्प नहुनु मुख्य समस्या हुन् ।',
        ],
        [
          '२. व्यावसायिक सहरी युटिलिटी मोडल',
          '१,००० धाराभन्दा ठूला समितिलाई **नगर–समुदाय साझेदारी खानेपानी युटिलिटी** मा रूपान्तरण गरी **मिटरयुक्त प्रगतिशील महसुल** र मासिक अनिवार्य **इ–कोली परीक्षण प्रतिवेदन सार्वजनिक** गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'मिटर–आधारित महसुल र प्राविधिक साझेदारीले सुरक्षित र नियमित स्वच्छ खानेपानी सुनिश्चित गर्दछ ।',
    },
    rubric: [
      ['Analyzed why flat-fee volunteer WUSCs struggle with urbanization and contamination.', 'फ्ल्याट शुल्क र जीर्ण संरचनाका सीमा देखाइएको ।'],
      ['Recommended municipal-community utilities, volumetric lifeline tariffs, and water audits.', 'साझेदारी युटिलिटी, मिटर महसुल र गुणस्तर परीक्षण सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2410',
    subject: 'Sectoral & Welfare Governance',
    marks: 5,
    sourceTitle: 'Privacy Act 2075 — Citizen Data Consent & Anti-Doxxing Enforcement',
    sourcePath: RTI_PDF,
    en: {
      title: 'Enforcing the Privacy Act 2075 Amid Unregulated Data Scraping & Cyberbullying',
      question:
        'Although the Right to Privacy Act 2075 guarantees bodily, financial, and electronic privacy, private apps, telemarketers, and police leaks routinely expose citizen citizenship photos and phone data. Recommend enforcement mechanisms.',
      introduction:
        'A privacy law lacking an independent Data Protection Authority leaves citizens powerless when banks or ministries leak sensitive personal scans.',
      sections: [
        [
          '1. Enforcement Vacuum',
          'Citizens must fight expensive District Court cases alone while lacking a fast-track data regulator to sanction illegal databases.',
        ],
        [
          '2. Independent Data Commissioner & Breach Fines',
          'Establish an empowered **Data Protection Authority** (or dual mandate under NIC/NCSC), enforce **Purpose-Limitation & Explicit Consent** for fintech/telecom KYC sharing, and impose strict fines plus **72-hour customer breach notifications**.',
        ],
      ],
      conclusion:
        'Dedicated data-protection oversight and strict KYC minimization give Article 28 privacy real teeth in Nepal’s digital economy.',
    },
    ne: {
      title: 'वैयक्तिक गोपनीयता ऐन २०७५ को कार्यान्वयन र डिजिटल डाटा सुरक्षा',
      question:
        'नागरिकताको तस्बिर, फोन नम्बर र वित्तीय विवरण जथाभाबी चुहावट तथा दुरुपयोग भइरहँदा वैयक्तिक गोपनीयता ऐन २०७५ प्रभावकारी कार्यान्वयन गर्ने संस्थागत उपाय लेख्नुहोस् ।',
      introduction:
        'स्वतन्त्र डाटा संरक्षण नियामक नहुँदा नागरिकको निजी डिजिटल विवरण फिनटेक, मार्केटिङ र सामाजिक सञ्जालमा असुरक्षित बनेको छ ।',
      sections: [
        [
          '१. कार्यान्वयनको खाडल',
          'विवरण चुहावट हुँदा पीडितले एक्लै अदालत धाउनुपर्ने बाध्यता र निजी कम्पनीको डाटा सङ्कलनमा सीमा नहुनु मुख्य कमजोरी हुन् ।',
        ],
        [
          '२. डाटा संरक्षण प्राधिकरण र ७२ घण्टे सूचना',
          'स्वतन्त्र **डाटा संरक्षण आयुक्त/प्राधिकरण** खडा गरी **उद्देश्य–सीमित सहमति (Purpose Limitation)** लागू र डाटा चोरी भए **७२ घण्टाभित्र ग्राहकलाई सूचित** गर्नुपर्ने कडा जरिवाना तोकिनुपर्छ ।',
        ],
      ],
      conclusion:
        'स्वतन्त्र डाटा नियामक र न्यूनतम डाटा सङ्कलन नियमले संविधानको धारा २८ लाई डिजिटल युगमा सार्थक बनाउँछ ।',
    },
    rubric: [
      ['Identified missing Data Protection Authority forcing costly private litigation.', 'स्वतन्त्र डाटा नियामकको अभाव स्पष्ट पारिएको ।'],
      ['Proposed Data Protection Commissioner, consent limits, and 72-hr breach notices.', 'डाटा प्राधिकरण, सहमति सीमा र ७२ घण्टे सूचना सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2411',
    subject: 'Sectoral & Welfare Governance',
    marks: 10,
    sourceTitle: 'Gender-Responsive Budgeting (GRB) — Moving Beyond Cosmetic Budget Tagging',
    sourcePath: FIN_PDF,
    en: {
      title: 'Making Gender-Responsive Budgeting (GRB) Transformative Rather Than Cosmetic Accounting',
      question:
        'Over 40% of Nepal’s federal budget is officially scored "Directly Gender-Responsive", yet maternal mortality gaps, unpaid care workloads, and female asset ownership persist. Evaluate GRB flaws and propose substantive outcome tracking.',
      introduction:
        'Nepal pioneered GRB across South Asia, yet ministry clerks routinely misclassify general rural roads or salaries as "Directly Gender-Responsive" merely because women also walk on roads.',
      sections: [
        [
          '1. Cosmetic Tagging Flaws',
          'Budget scoring focuses strictly on *input allocation* during Jestha drafting—with zero post-audit testing whether allocated funds actually hired women, saved water-fetching hours, or reached Dalit mothers.',
        ],
        [
          '2. Outcome-Verified GRB Overhaul',
          'Tighten **MoF GRB Scoring Rubrics** so roads or buildings qualify ONLY if paired with verifiable time-saving utilities (birthing wings, piped taps, childcare creches, wage-parity clauses).',
          'Mandate **Independent OAG & Women Commission GRB Benefit-Incidence Audits** inside final fiscal reports.',
          'Institutionalize **75% Municipal Registration Rebates** exclusively on active agricultural/entrepreneurial credit-linked female land titles rather than speculative plots.',
        ],
      ],
      conclusion:
        'Auditing actual female time-savings and asset outcomes replaces flattering Jestha percentages with transformative gender justice.',
    },
    ne: {
      title: 'लैङ्गिक उत्तरदायी बजेट (GRB): कागजी अङ्क वर्गीकरणबाट वास्तविक नतिजामा रूपान्तरण',
      question:
        'नेपालको बजेटको ४०% भन्दा बढी हिस्सा ‘प्रत्यक्ष लैङ्गिक उत्तरदायी’ भनी वर्गीकरण गरिए पनि महिलाको कार्यबोझ र आर्थिक स्वामित्वमा अपेक्षित सुधार नदेखिनुको कारण र सुधार उपाय लेख्नुहोस् ।',
      introduction:
        'लैङ्गिक उत्तरदायी बजेटमा दक्षिण एसियाकै अग्रणी मानिए पनि खर्चको वास्तविक लाभ परीक्षण नहुँदा यो प्रक्रिया कागजी औपचारिकतामा सीमित भएको छ ।',
      sections: [
        [
          '१. कागजी वर्गीकरणका त्रुटि',
          'सामान्य सडक वा प्रशासनिक खर्चमा महिला पनि हिँड्छन् भन्ने तर्कमा प्रत्यक्ष अङ्क दिइनु तर खर्चपछिको लाभ परीक्षण शून्य रहनु मुख्य समस्या हो ।',
        ],
        [
          '२. नतिजा–परीक्षित GRB सुधार',
          '**श्रम समय बचत गर्ने (धारा, शिशु स्याहार, बर्थिङ सेन्टर र समान ज्याला)** मापनयोग्य सूचकमा मात्र प्रत्यक्ष GRB अङ्क दिइनुपर्छ ।',
          'महालेखा परीक्षक र महिला आयोगमार्फत **GRB लाभ–प्रभाव अडिट** अनिवार्य गरिनुपर्छ र महिला स्वामित्वमा उद्यमशील कर–छुट जोडिनुपर्छ ।',
        ],
      ],
      conclusion:
        'सुरुवाती प्रतिशतभन्दा खर्चपछिको महिला समय बचत र आर्थिक पहुँच अडिटले GRB लाई वास्तविक रूपान्तरणकारी बनाउँछ ।',
    },
    rubric: [
      ['Exposed input-only classification inflation missing real female outcomes.', 'लागत वर्गीकरण मात्र भई वास्तविक परिणाम परीक्षण नभएको देखाइएको ।'],
      ['Proposed strict time-saving utility criteria and OAG GRB benefit-incidence audits.', 'समय–बचत सूचक र महालेखा लाभ–प्रभाव अडिट सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2412',
    subject: 'Sectoral & Welfare Governance',
    marks: 5,
    sourceTitle: 'Urban Air-Quality Governance — Kathmandu Valley Airshed Authority',
    sourcePath: GEO_PDF,
    en: {
      title: 'Governing Kathmandu & Terai Winter Air Pollution Through Airshed Coordination',
      question:
        'Kathmandu Valley and Tarai cities repeatedly rank among the world’s most polluted winter airsheds while vehicle emission stickers, brick-kiln bans, and waste-burning rules go unenforced. Propose an airshed governance architecture.',
      introduction:
        'Air pollution crosses municipal lines freely; isolated bans inside Kathmandu Metro fail if neighboring valleys burn plastics and diesel unfiltered.',
      sections: [
        [
          '1. Fragmented Enforcement',
          'Fraudulent Green-Sticker (*Harit Sticker*) issuance, open crop-residue/municipal garbage fires, and smoky outdated diesel trucks overwhelm weak DoE inspectors.',
        ],
        [
          '2. Valley Airshed Authority & Real-Time Enforcement',
          'Create a statutory **Kathmandu Valley Airshed Authority** with emergency AQI-300 powers (odd-even traffic, brick-kiln shutoffs), enforce **automated exhaust-camera emission tests**, and replace crop/brick combustion via **electric kiln & clean EV fleet financing**.',
        ],
      ],
      conclusion:
        'Cross-municipal emergency AQI triggers and automated vehicle testing convert pollution advisories into breathable winter air.',
    },
    ne: {
      title: 'काठमाडौँ उपत्यका र तराईको वायु प्रदूषण नियन्त्रणमा एयरसेड (Airshed) शासन',
      question:
        'हिउँदमा काठमाडौँ र तराईका सहर विश्वकै प्रदूषित सूचीमा पर्दा हरियो स्टिकर र इँटाभट्टा मापदण्ड असफल भएका छन् । अन्तर–पालिका एयरसेड शासनको ढाँचा लेख्नुहोस् ।',
      introduction:
        'वायु प्रदूषणले नगरपालिकाको सिमाना नमान्ने हुँदा एकीकृत उपत्यकास्तरीय बाध्यकारी प्राधिकरणबिना सफा हावा सम्भव छैन ।',
      sections: [
        [
          '१. कमजोर नियमन',
          'नक्कली हरियो स्टिकर, खुला फोहर तथा पराल जलाउने प्रवृत्ति र पुराना डिजेल गाडीमाथि कमजोर कारबाही मुख्य समस्या हुन् ।',
        ],
        [
          '२. एयरसेड प्राधिकरण र स्वचालित जाँच',
          'AQI ३०० नाघ्दा तुरुन्त इँटाभट्टा र सवारी नियन्त्रण गर्न सक्ने **काठमाडौँ उपत्यका एयरसेड प्राधिकरण**, सेन्सर–आधारित सवारी उत्सर्जन जाँच र विद्युतीय सार्वजनिक सवारी प्रोत्साहन लागू गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'एयरसेड स्तरको आपत्कालीन अधिकार र विद्युतीय रूपान्तरणले नागरिकको स्वच्छ श्वासप्रश्वास हक सुरक्षित गर्दछ ।',
    },
    rubric: [
      ['Linked green-sticker fraud and uncoordinated waste burning to valley smog.', 'नक्कली हरियो स्टिकर र खण्डित नियमन देखाइएको ।'],
      ['Proposed Airshed Authority with AQI emergency triggers and automated emission tests.', 'एयरसेड प्राधिकरण र स्वचालित उत्सर्जन परीक्षण सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2413',
    subject: 'Sectoral & Welfare Governance',
    marks: 5,
    sourceTitle: 'Anti-Human Trafficking & Control Act 2064 — District Committees & Rescue Governance',
    sourcePath: GG_PDF,
    en: {
      title: 'Modernizing District Anti-Human Trafficking Committees Against Online & Labor Fraud',
      question:
        'Traffickers now lure victims through TikTok/WhatsApp job scams, spa/dance-bar coercion, and irregular GCC/European transit rather than traditional cross-border buses alone. Update Nepal’s anti-trafficking governance.',
      introduction:
        'Traditional border checkpoint posters fail against digital cyber-grooming and forged foreign employment offers.',
      sections: [
        [
          '1. Shifting Trafficking Tactics',
          'Weak witness protection forces survivors to turn hostile in court, dropping conviction rates while CDO-led District Committees meet erratically.',
        ],
        [
          '2. Victim-Shielded Digital Anti-Trafficking',
          'Embed **Cyber-Trafficking Investigation Cells** inside Nepal Police, guarantee **in-camera fast-track testimony and interim shelter stipends** funded by seized trafficker assets, and verify overseas recruitment agencies via live DoFE QR codes.',
        ],
      ],
      conclusion:
        'Asset-funded survivor protection and cyber surveillance counter modern online trafficking far more effectively than roadside pamphlets.',
    },
    ne: {
      title: 'मानव बेचबिखन विरुद्ध जिल्ला समितिको आधुनिकीकरण र अनलाइन श्रम ठगी नियन्त्रण',
      question:
        'सामाजिक सञ्जाल, डान्सबार र नक्कली वैदेशिक रोजगारीमार्फत मानव तस्करीको स्वरूप बदलिँदा परम्परागत सीमा पोस्ट र जिल्ला समिति प्रभावहीन देखिएका छन् । आधुनिक सुधार उपाय लेख्नुहोस् ।',
      introduction:
        'डिजिटल प्रलोभन र साक्षी असुरक्षाले मानव बेचबिखनका अभियुक्त अदालतबाट सहजै उम्किने अवस्था अन्त्य गर्नुपर्दछ ।',
      sections: [
        [
          '१. बदलिँदो चुनौती र साक्षी होस्टाइल',
          'पीडितको गोपनीयता र आजीविका सुरक्षा नहुँदा अदालतमा बयान फेर्ने (*Hostile*) प्रवृत्ति र साइबर प्रलोभनमाथि कमजोर अनुसन्धान मुख्य कमजोरी हुन् ।',
        ],
        [
          '२. साइबर सेल र पीडित संरक्षण कोष',
          'प्रहरीमा **साइबर–बेचबिखन एकाइ**, जफत सम्पत्तिबाट **पीडित संरक्षण तथा साक्षी सुरक्षा कोष** र वैदेशिक रोजगार मागपत्रको **QR प्रमाणीकरण** अनिवार्य गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'साक्षी सुरक्षा र साइबर निगरानीले आधुनिक तस्करी सञ्जाल भत्काई पीडितको मर्यादित पुनःस्थापना गर्दछ ।',
    },
    rubric: [
      ['Noted digital trafficking shifts and witness hostility due to poor protection.', 'डिजिटल तस्करी र साक्षी असुरक्षाको समस्या स्पष्ट पारिएको ।'],
      ['Proposed cyber-trafficking units, asset-funded survivor shields, and QR job verification.', 'साइबर एकाइ, पीडित कोष र QR प्रमाणीकरण सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2414',
    subject: 'Sectoral & Welfare Governance',
    marks: 10,
    sourceTitle: 'Guthi Corporation Act 2033 & Heritage Land Trust Modernization',
    sourcePath: CONST_PDF,
    en: {
      title: 'Modernizing *Guthi* Trust Governance: Protecting Heritage Endowments Without Alienating Farmers',
      question:
        'Encroached *Guthi* temple lands, underfunded *Jatra* rituals, and unresolved *Mohi* tenant disputes periodically ignite fierce cultural protests whenever reform bills surface. Propose a balanced *Guthi* governance framework.',
      introduction:
        'Nepal’s *Guthis* embody centuries-old decentralized cultural trusts, yet statutory centralization under the 2033 Guthi Sansthan bred decay and distrust.',
      sections: [
        [
          '1. Twin Failure of Legacy *Guthi Sansthan*',
          'Top-down Kathmandu bureaucracy mismanaged prime commercial *Guthi* plots at throwaway rents while ignoring living community festivals (*Niji/Chhut Guthi*).',
          'Blanket privatization fears sparked massive public rallies protecting Newa and community heritage.',
        ],
        [
          '2. Dual Custodial & Tenant Equity Model',
          'Legally ring-fence **Raitani-Non-Convertible Heritage Core Endowments** strictly under autonomous **Community Cultural Trusts**, barring future land sales outright.',
          'Audit and re-price **commercial urban Guthi leases** at transparent market tenders, routing proceeds into a permanent **Living Heritage & Temple Artisan Fund**.',
          'Settle decades-old agricultural *Guthi-Tainathi* tiller disputes fairly via municipal land-compensation bonds without stripping temples’ core urban incomes.',
        ],
      ],
      conclusion:
        'Banning core heritage land sales while unlocking fair urban commercial rents and community trust autonomy protects both living culture and tillers.',
    },
    ne: {
      title: 'गुठी संस्थान सुधार: अमूर्त सम्पदा संरक्षण र मोही किसानको न्यायबीच सन्तुलन',
      question:
        'गुठी जग्गा अतिक्रमण, जात्रा–पर्वको स्रोत अभाव र मोही विवादबीच सरोकारवालाको विश्वास जित्ने गरी गुठी प्रशासन आधुनिक बनाउने सन्तुलित ढाँचा प्रस्तुत गर्नुहोस् ।',
      introduction:
        'गुठी नेपालको मौलिक सामुदायिक सम्पदा कोष हो जसको केन्द्रीकृत व्यवस्थापनले जग्गा हिनामिना र समुदायमा अविश्वास जन्माएको छ ।',
      sections: [
        [
          '१. विगतको समस्या र संवेदनशीलता',
          'केन्द्रीकृत गुठी संस्थानले सहरी व्यावसायिक जग्गा कौडीको भाउमा लिजमा दिनु र समुदाय–सञ्चालित निजी गुठीको स्वायत्ततामाथि हस्तक्षेप हुने डरले विरोध चर्किएको हो ।',
        ],
        [
          '२. सम्पदा सुरक्षा र न्यायपूर्ण मोही समाधान',
          'धार्मिक–सांस्कृतिक **मूल गुठी जग्गा बिक्री निषेध** गरी व्यवस्थापन स्थानीय **सामुदायिक गुठी ट्रस्ट** मा फर्काइनुपर्छ ।',
          'सहरी व्यावसायिक गुठी जग्गाको खुला प्रतिस्पर्धी भाडाबाट **जीवन्त सम्पदा कोष** चलाउँदै कृषि गुठीका मोही विवादलाई न्यायोचित क्षतिपूर्ति बन्डबाट टुङ्ग्याउनुपर्छ ।',
        ],
      ],
      conclusion:
        'मूल जग्गा अभेद्य राख्दै व्यावसायिक भाडा पारदर्शी र समुदायको अपनत्व सुनिश्चित गर्दा गुठी संस्कृति अमर रहन्छ ।',
    },
    rubric: [
      ['Balanced anti-privatization cultural sensitivity with urban lease corruption.', 'निजीकरण संवेदनशीलता र सस्तो लिज अनियमितता सन्तुलित देखाइएको ।'],
      ['Proposed non-saleable heritage cores, community trusts, market tenders, and tiller bonds.', 'अभेद्य सम्पदा, सामुदायिक ट्रस्ट, बजार भाडा र मोही समाधान सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2415',
    subject: 'Sectoral & Welfare Governance',
    marks: 5,
    sourceTitle: 'Senior Citizens Act 2063 & Disability Rights Act 2074 — Universal Design',
    sourcePath: CONST_PDF,
    en: {
      title: 'Enforcing Disability-Inclusive Access & Geriatric Care Under Constitutional Welfare Mandates',
      question:
        'New public offices, bus terminals, and digital gov-portals remain inaccessible to wheelchair users, visually impaired citizens, and lonely seniors left behind by youth migration. Suggest practical accessibility governance.',
      introduction:
        'Accessibility is a binding statutory right under the Disability Rights Act 2074—not optional charity.',
      sections: [
        [
          '1. Compliance Blind Spots',
          'Building permits pass without tactile tiles, elevators stop working, and municipal websites fail basic WCAG screen-reader standards.',
        ],
        [
          '2. Mandatory Access Audits & Municipal Elder Hubs',
          'Withhold **Nirman Sampanna** certificates and public IT procurement payments unless verified by a **Universal-Design & WCAG 2.1 Audit**, and fund municipal **Day-Care Elder Centers (*Jyeshtha Nagarik Milan Kendra*)** staffed by ward community nurses.',
        ],
      ],
      conclusion:
        'Tying completion certificates and software sign-offs to universal-design checks turns constitutional disability dignity into daily physical reality.',
    },
    ne: {
      title: 'अपाङ्गतामैत्री भौतिक तथा डिजिटल पहुँच र ज्येष्ठ नागरिक हेरचाह शासन',
      question:
        'नयाँ सरकारी भवन र डिजिटल पोर्टलसमेत अपाङ्गतामैत्री नहुनु तथा युवा पलायनले ज्येष्ठ नागरिक एक्लिँदै जानुको समस्या समाधान गर्न व्यावहारिक सुशासन उपाय लेख्नुहोस् ।',
      introduction:
        'अपाङ्गता भएका व्यक्तिको अधिकार ऐन २०७४ अनुसार सहज पहुँच दया होइन बाध्यकारी कानुनी दायित्व हो ।',
      sections: [
        [
          '१. कार्यान्वयन त्रुटि',
          'भवन नक्सा पासमा ह्विलचेयर र्याम्प र ब्रेल–ट्याक्टाइल बेवास्ता गरिनु तथा सरकारी वेबसाइट स्क्रिन–रिडरमैत्री नहुनु मुख्य कमजोरी हुन् ।',
        ],
        [
          '२. बाध्यकारी पहुँच अडिट र वडा दिवा–सेवा केन्द्र',
          '**सार्वभौम डिजाइन र WCAG 2.1 अडिट** बिना निर्माण सम्पन्न र सफ्टवेयर भुक्तानी रोक्ने नियम बनाइनुपर्छ र हरेक वडामा नर्स–सहितको **ज्येष्ठ नागरिक दिवा–मिलन केन्द्र** चलाइनुपर्छ ।',
        ],
      ],
      conclusion:
        'भुक्तानी–आबद्ध पहुँच अडिट र स्थानीय दिवा–सेवा केन्द्रले ज्येष्ठ नागरिक तथा अपाङ्गता भएका नागरिकको सम्मानजनक जीवन सुनिश्चित गर्दछ ।',
    },
    rubric: [
      ['Exposed compliance gaps in new buildings and government web portals.', 'भवन र सरकारी वेबमा अपाङ्गतामैत्री अभाव देखाइएको ।'],
      ['Proposed universal-design/WCAG payment gates and municipal geriatric day-centers.', 'पहुँच अडिट भुक्तानी सर्त र दिवा–सेवा केन्द्र सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2416',
    subject: 'Sectoral & Welfare Governance',
    marks: 5,
    sourceTitle: 'PPP Act 2075 — Managing Viability Gap Funding & Contingent Fiscal Risks',
    sourcePath: FIN_PDF,
    en: {
      title: 'Governing Public-Private Partnerships (PPPs) Without Hidden Contingent Debt Traps',
      question:
        'To bridge infrastructure financing gaps, Nepal promotes BOT/BOOT roads, cables, and dry ports under the PPP and Investment Act 2075—yet opaque minimum-revenue guarantees risk future fiscal shocks. Propose prudent PPP governance.',
      introduction:
        'PPPs accelerate engineering execution only when risks sit with the party best able to manage them—not quietly dumped onto future taxpayers.',
      sections: [
        [
          '1. Hidden PPP Fiscal Risks',
          'Minimum Traffic/Revenue Guarantees and dollar-denominated clauses create off-budget contingent liabilities invisible inside annual Red Books.',
        ],
        [
          '2. MoF Fiscal Risk Gate & Open Contract Registers',
          'Require **Ministry of Finance Contingent-Liability Approval** capped under an aggregate % of GDP before signing any PPP, score projects strictly on **Value-for-Money (VfM) vs Traditional Procurement**, and publish full concession terms online.',
        ],
      ],
      conclusion:
        'Transparent contingent-liability caps and rigorous Value-for-Money gates harness private capital without mortgage-trapping public budgets.',
    },
    ne: {
      title: 'सार्वजनिक–निजी साझेदारी (PPP) मा सम्भावित वित्तीय जोखिम (Contingent Liability) नियमन',
      question:
        'पूर्वाधारमा निजी पुँजी भित्र्याउन PPP र BOT मोडल अघि बढाइँदा न्यूनतम राजस्व ग्यारेन्टी र विदेशी मुद्रा जोखिमले भविष्यको बजेटमा लुकेको ऋण थप्ने खतरा कसरी नियन्त्रण गर्ने ? लेख्नुहोस् ।',
      introduction:
        'PPP मोडलमा जोखिम कुशलतापूर्वक नबाँड्दा निजी नाफा सुनिश्चित हुने तर घाटाको दायित्व राज्यको टाउकोमा थुप्रिने खतरा रहन्छ ।',
      sections: [
        [
          '१. लुकेको वित्तीय जोखिम',
          'बजेट किताबबाहिर रहने न्यूनतम यातायात/ऊर्जा खरिद ग्यारेन्टीले दीर्घकालीन वित्तीय सङ्कट निम्त्याउन सक्छ ।',
        ],
        [
          '२. अर्थ मन्त्रालयको जोखिम सीमा र खुला करार',
          'हरेक PPP सम्झौताअघि **अर्थ मन्त्रालयको GDP सापेक्ष जोखिम सीमा स्वीकृति**, परम्परागत खरिदसँग तुलनात्मक **Value-for-Money परीक्षण** र पूर्ण करार शर्त सार्वजनिक गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'कडा जोखिम सीमा र खुला करार प्रकाशनले PPP लाई करदाताका लागि सुरक्षित र पूर्वाधारमैत्री बनाउँछ ।',
    },
    rubric: [
      ['Identified off-budget Minimum Revenue Guarantees as hidden sovereign liabilities.', 'न्यूनतम राजस्व ग्यारेन्टीबाट आउने लुकेको ऋण जोखिम देखाइएको ।'],
      ['Proposed MoF GDP-capped risk vetting, VfM audits, and public concession registers.', 'GDP सीमा स्वीकृति, VfM परीक्षण र खुला करार सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2417',
    subject: 'Sectoral & Welfare Governance',
    marks: 10,
    sourceTitle: 'National Sports Development Act 2077 — Sport Federation & Youth Governance',
    sourcePath: GG_PDF,
    en: {
      title: 'Reforming Sports Governance: Ending Dual Associations & Stadium Maintenance Neglect',
      question:
        'Parallel factional associations in football, cricket, and Olympic committees, delayed national games, and crumbling municipal stadiums stifle Nepal’s athletic talent. Propose institutional reforms under the National Sports Development Act 2077.',
      introduction:
        'Sports diplomacy and youth vitality flourish when meritocratic athlete pathways replace lifetime political bosses atop national federations.',
      sections: [
        [
          '1. Chronic Governance Ills',
          'Dual ad-hoc federations trigger international FIFA/ICC/IOC suspension threats, while coaches lack performance pay and rural provinces lack turf/track upkeep.',
        ],
        [
          '2. Term Limits, Athlete Representation & Decentralized Turf Upkeep',
          'Strictly enforce **Two-Term Maximum Caps** and **25% Retired Athlete Representation** on all National Sports Federation boards, audited annually by the National Sports Council (NSC).',
          'Tie NSC grants directly to **Grassroots School/Palika Leagues** and transparent **Performance-Based Athlete Stipends** paid directly via banks.',
          'Operate regional stadiums (Pokhara, Dhangadhi, Biratnagar, Janakpur) through **PPP Naming-Rights & Event Maintenance Trusts** rather than decaying caretaker budgets.',
        ],
      ],
      conclusion:
        'Term limits, athlete voice, and self-sustaining regional stadium trusts convert grassroots talent into global medals.',
    },
    ne: {
      title: 'खेलकुद प्रशासन सुधार: समानान्तर सङ्घ विवाद, कार्यकाल सीमा र रङ्गशाला दिगोपन',
      question:
        'विभिन्न खेल सङ्घमा समानान्तर गुटबन्दी, अन्तर्राष्ट्रिय निलम्बनको जोखिम र रङ्गशाला मर्मतको अभावले नेपाली खेलकुद खुम्चिएको छ । राष्ट्रिय खेलकुद विकास ऐन २०७७ को आलोकमा सुधारका उपाय लेख्नुहोस् ।',
      introduction:
        'खेलाडीको पसिना र प्रतिभालाई संस्थागत गर्न खेल सङ्घहरूमा आजीवन पदलोलुपता अन्त्य गरी व्यावसायिक शासन लागू गर्नु जरुरी छ ।',
      sections: [
        [
          '१. खेलकुद सुशासनका समस्या',
          'नेतृत्व कब्जाका लागि समानान्तर समिति बन्दा अन्तर्राष्ट्रिय प्रतिबन्धको खतरा, विद्यालयस्तरको लिग अभाव र करोडौँका रङ्गशाला प्रयोगविहीन भई जीर्ण बन्नु मुख्य कमजोरी हुन् ।',
        ],
        [
          '२. कार्यकाल सीमा र क्षेत्रीय व्यवस्थापन',
          'सबै खेल सङ्घमा **अधिकतम दुई कार्यकाल सीमा र २५% पूर्व–खेलाडी प्रतिनिधित्व** अनिवार्य गरी राष्ट्रिय खेलकुद परिषद्को अनुदान **नतिजामूलक विद्यालय लिग** सँग जोडिनुपर्छ ।',
          'प्रादेशिक रङ्गशालाहरू **PPP इभेन्ट तथा मर्मत ट्रस्ट** मोडलमा सञ्चालन गरी खेलाडी भत्ता सिधै बैंक खातामा पठाइनुपर्छ ।',
        ],
      ],
      conclusion:
        'कार्यकाल सीमा, खेलाडी प्रतिनिधित्व र PPP रङ्गशाला व्यवस्थापनले नेपाली खेलकुदलाई व्यावसायिक उचाइमा पुर्याउँछ ।',
    },
    rubric: [
      ['Exposed factional parallel federations and crumbling unmaintained stadium assets.', 'समानान्तर सङ्घ र जीर्ण रङ्गशालाको समस्या देखाइएको ।'],
      ['Proposed 2-term caps, 25% athlete seats, school-league grants, and PPP stadium trusts.', '२ कार्यकाल सीमा, २५% खेलाडी, लिग र PPP रङ्गशाला सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2418',
    subject: 'Sectoral & Welfare Governance',
    marks: 5,
    sourceTitle: 'Cross-Border Flood Warning & Transboundary River Data Governance',
    sourcePath: GEO_PDF,
    en: {
      title: 'Strengthening Transboundary River Telemetry & Early Warning Along Koshi, Gandak & Mahakali',
      question:
        'Monsoon inundation across Tarai settlements stems not only from barrage gates but delayed upstream–downstream telemetry sharing. Outline technical and diplomatic river-basin governance improvements.',
      introduction:
        'Real-time hydrological transparency across Himalayan headwaters and Gangetic plains saves lives and farmlands without waiting for slow treaty revisions.',
      sections: [
        [
          '1. Data Silos & Barrage Blame Games',
          'Manual gauge readings and delayed inundation alerts trap border settlements in Saptari, Rautahat, and Kailali overnight.',
        ],
        [
          '2. Automated Real-Time Telemetry & Basin Protocols',
          'Deploy **Automated Solar Water-Level & Rainfall Telemetry** sharing real-time 15-minute feeds jointly across Nepalese DHM, municipal sirens, and Indian flood boards under binding **Standard Operating Flood Gate Protocols**.',
        ],
      ],
      conclusion:
        'Joint automated river telemetry transforms seasonal border flood blame into life-saving 6-hour community evacuation lead times.',
    },
    ne: {
      title: 'कोशी, गण्डक र महाकालीमा सीमापार बाढी पूर्वसूचना र नदी–बेसिन डाटा सहकार्य',
      question:
        'मनसुनमा तराई–मधेशका बस्ती डुबानमा पर्दा ब्यारेज र तटबन्धमा दोषारोपण हुने तर समयमै पानीको सतह सूचना आदानप्रदान नहुने समस्या सुल्झाउने प्राविधिक तथा कूटनीतिक उपाय लेख्नुहोस् ।',
      introduction:
        'हिमाली जलाधारदेखि तराई डुबान क्षेत्रसम्म वास्तविक समयको जलमापन सञ्जाल जोडिँदा मात्र मानवीय क्षति शून्यमा झार्न सकिन्छ ।',
      sections: [
        [
          '१. सूचना खाडलको जोखिम',
          'म्यानुअल गेज र ढिलो सूचना आदानप्रदानले सप्तरी, रौतहट र कैलालीका सीमावर्ती बस्ती राति अचानक डुबानमा पर्दछन् ।',
        ],
        [
          '२. स्वचालित टेलिमेट्री र साझा प्रोटोकल',
          'नेपालको जल तथा मौसम विज्ञान विभाग र भारतीय बाढी बोर्डबीच **१५–१५ मिनेटमा रियल–टाइम डाटा साझेदारी** गर्ने **स्वचालित सौर्य टेलिमेट्री** र स्थानीय साइरन प्रणाली जडान गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'रियल–टाइम नदी डाटा साझेदारीले सीमापार बाढी विवादलाई ६ घण्टाअगावैको जीवनरक्षक पूर्वसूचनामा बदल्दछ ।',
    },
    rubric: [
      ['Highlighted delayed manual gauge sharing causing sudden border inundations.', 'ढिलो सूचना र म्यानुअल गेजले रात्रि डुबान हुने देखाइएको ।'],
      ['Recommended 15-minute automated telemetry linked directly to municipal sirens.', '१५ मिनेट स्वचालित टेलिमेट्री र स्थानीय साइरन जडान सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2419',
    subject: 'Sectoral & Welfare Governance',
    marks: 5,
    sourceTitle: 'School Mid-Day Meal (Diwa Khaja) Local Farmer Procurement Governance',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Linking School Mid-Day Meal (*Diwa Khaja*) Procurement to Local Smallholder Farmers',
      question:
        'Nepal’s nationwide public-school *Diwa Khaja* program feeds millions of children, yet cash leakage into packaged junk noodles weakens child nutrition and misses local farm markets. Design a local-procurement governance model.',
      introduction:
        'School meals become a double win for nutrition and rural jobs when municipal kitchens buy fresh millet, eggs, and greens from nearby mothers’ groups.',
      sections: [
        [
          '1. Junk-Food Substitution Trap',
          'Insufficient per-child stipends and lack of school kitchen cooks tempt headteachers into handing out Rs. 15–20 dry biscuits or instant noodles.',
        ],
        [
          '2. Home-Grown School Feeding (HGSF) Governance',
          'Ban ultra-processed packaged snacks inside school gates strictly, set **seasonal indigenous menu standards** (*Chana, Anda, Kodo/Phapar*), and authorize **Simplified Direct Cooperative Procurement** linking schools directly to ward women’s farming collectives.',
        ],
      ],
      conclusion:
        'Direct ward-farmer kitchen sourcing replaces junk snacks with hot local nutrition while keeping public rupees circulating inside the village.',
    },
    ne: {
      title: 'विद्यालय दिवा खाजा (Diwa Khaja) लाई जङ्क फुडबाट स्थानीय किसान उत्पादनमा जोड्ने मोडल',
      question:
        'सामुदायिक विद्यालयको दिवा खाजा कार्यक्रममा चाउचाउ–बिस्कुट जस्ता तयारी खाजा छिर्ने समस्या रोकी स्थानीय किसानको ताजा उपजसँग जोड्ने खरिद तथा अनुगमन ढाँचा लेख्नुहोस् ।',
      introduction:
        'दिवा खाजा बालपोषणसँगै स्थानीय साना किसानको सुनिश्चित बजार निर्माण गर्ने प्रभावकारी ग्रामीण आर्थिक औजार हो ।',
      sections: [
        [
          '१. तयारी खाजा प्रतिस्थापनको समस्या',
          'भान्से जनशक्ति अभाव र कम दरले गर्दा विद्यालयले सहजताका लागि प्याकेटको जङ्क फुड वितरण गर्ने प्रवृत्ति बढेको छ ।',
        ],
        [
          '२. स्थानीय–उत्पादित विद्यालय खाजा प्रणाली',
          'विद्यालय परिसरमा तयारी जङ्क फुड पूर्ण निषेध गरी कोदो, फापर, अण्डा र हरियो सागको **मौलिक मेनु** तोक्नुपर्छ र वडाका महिला कृषि सहकारीसँग **सरल प्रत्यक्ष खरिद करार** गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'सहकारीसँगको प्रत्यक्ष खरिदले बालबालिकालाई ताजा पोषण र गाउँकै किसानलाई नियमित आम्दानी दिलाउँछ ।',
    },
    rubric: [
      ['Exposed packaged junk-snack substitution driven by cook/budget shortfalls.', 'भान्से अभावले जङ्क फुड प्रतिस्थापन भएको देखाइएको ।'],
      ['Proposed junk-food ban, indigenous menus, and direct cooperative farm sourcing.', 'जङ्क फुड निषेध, मौलिक मेनु र सहकारी खरिद सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2420',
    subject: 'Sectoral & Welfare Governance',
    marks: 10,
    sourceTitle: 'Youth Startup Seed-Fund & Subsidized Agro-Loan Impartiality Governance',
    sourcePath: CORR_PDF,
    en: {
      title: 'Insulating Youth Startup Grants & Subsidized Agro-Loans from Partisan Capture',
      question:
        'Government-subsidized agricultural loans (*Sahuliyat Purna Karja*) and Ministry of Industry Startup Funds frequently get diverted to politically connected realtors or paper farms, leaving genuine young innovators empty-handed. Design an impartial allocation system.',
      introduction:
        'Public venture seed funds destroy entrepreneurship rather than nurturing it whenever party connections beat business viability.',
      sections: [
        [
          '1. Causes of Subsidy Diversion',
          'Paper cooperatives set up weeks before grant deadlines absorb cash while interest-subsidized loans bypass real rural growers lacking land collateral.',
        ],
        [
          '2. Blind Scoring, Co-Investment & Clawback Governance',
          'Screen applications via **Anonymized Blind Pitch Rubrics** evaluated by independent private angel/incubation mentors alongside university tech hubs—never ministerial secretaries alone.',
          'Shift from 100% free cash giveaways toward **Milestone-Tranched 2% Revolving Credit & Co-Investment Matching**.',
          'Audit loan end-use using **geo-tagged asset verification** and recover misused subsidies as **public arrears (*Sarkari Baki*)**.',
        ],
      ],
      conclusion:
        'Blind mentor scoring and milestone revolving credit ensure startup rupees back real Nepalese builders—not politically wired shell firms.',
    },
    ne: {
      title: 'युवा स्टार्टअप र सहुलियतपूर्ण कृषि कर्जामा दलीय पहुँच तथा दुरुपयोग रोक्ने प्रणाली',
      question:
        'उद्योग मन्त्रालयको स्टार्टअप कोष र सहुलियत ब्याजदरको कृषि कर्जा वास्तविक युवा उद्यमी र किसानको सट्टा कागजी फर्म र पहुँचवालाले हत्याउने प्रवृत्ति रोक्ने निष्पक्ष वितरण प्रणाली प्रस्तुत गर्नुहोस् ।',
      introduction:
        'सार्वजनिक उद्यमशील अनुदान दलीय कार्यकर्ता पोस्ने माध्यम बन्दा वास्तविक नवप्रवर्तनकर्ता निरुत्साहित भई युवा पलायन झन् बढ्दछ ।',
      sections: [
        [
          '१. अनुदान अपचलनका कारण',
          'कागजी कृषि फर्म दर्ता, अपारदर्शी छनोट समिति र धितोका कारण साना किसान बैंकको पहुँचबाट वञ्चित हुनु मुख्य समस्या हुन् ।',
        ],
        [
          '२. अनाम छनोट र किस्ताबन्दी घुम्ती कर्जा',
          'व्यक्ति/पार्टी नदेखिने **अनाम प्राविधिक मूल्याङ्कन (Blind Scoring)** मा निजी इन्क्यूबेटर र विश्वविद्यालय विज्ञ राखी एकमुष्ट अनुदानको सट्टा **उपलब्धि–आधारित २% घुम्ती कर्जा** दिइनुपर्छ ।',
          'जियो–ट्याग स्थलगत प्रमाणित गरी दुरुपयोग गर्नेबाट **सरकारी बाँकीसरह असुल** गर्ने कडा नियम लागू गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'अनाम विज्ञ छनोट र किस्ताबन्दी घुम्ती कर्जाले स्टार्टअप पुँजीलाई वास्तविक नवप्रवर्तन र रोजगारी सिर्जनामा केन्द्रित गर्दछ ।',
    },
    rubric: [
      ['Exposed paper farms and political capture of interest-subsidized/startup funds.', 'कागजी फर्म र सहुलियत अनुदानको दलीय कब्जा देखाइएको ।'],
      ['Proposed blind mentor rubrics, milestone revolving credit, and geo-tagged recovery.', 'अनाम मूल्याङ्कन, किस्ताबन्दी घुम्ती कर्जा र जियो–ट्याग असुली सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2421',
    subject: 'Sectoral & Welfare Governance',
    marks: 5,
    sourceTitle: 'Sand, Gravel & Riverbed Extraction Regulation',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Curbing Illegal Riverbed *Crusher Mafia* Extraction Through Drone & Weighbridge Governance',
      question:
        'Unchecked nocturnal excavation of Tarai rivers (*Chure-Bhabar* belt) damages highway bridges and dries aquifers while municipal crusher contractors breach IEE limits. Propose enforceable monitoring tools.',
      introduction:
        'Collusion between local crusher cartels and lax enforcement officers turns riverbeds into ecological disasters.',
      sections: [
        [
          '1. Nocturnal Extraction Loopholes',
          'Contractors exceed permitted 1-meter riverbed depth under darkness using manual paper challans.',
        ],
        [
          '2. Smart Weighbridge & Drone Volume Audits',
          'Mandate **Electronic Weighbridge-Linked QR Transit Passes**, run **bi-monthly Drone LiDAR Volume Audits** comparing excavated depth against IEE baselines, and enforce automatic **500-meter Bridge Exclusion Zones** monitored jointly by DCC and APF.',
        ],
      ],
      conclusion:
        'QR transit passes and drone LiDAR depth checks stop bridge-threatening river mining far better than occasional police raids.',
    },
    ne: {
      title: 'चुरे र नदीजन्य पदार्थ उत्खननमा क्रसर डन नियन्त्रण: ड्रोन र डिजिटल धर्मकाँटा शासन',
      question:
        'रातारात नदी खोतल्दा पुल भासिने र चुरे क्षेत्र सुक्ने समस्या बढ्दो छ । अवैध ढुङ्गा–गिट्टी–बालुवा उत्खनन रोक्ने प्रविधि र समन्वय उपाय लेख्नुहोस् ।',
      introduction:
        'नदीजन्य पदार्थको ठेक्का अनुगमन कागजी रसिदमा सीमित रहँदा मापदण्डभन्दा कैयौँ गुणा गहिरो उत्खनन भई तराईको जलस्रोत जोखिममा परेको छ ।',
      sections: [
        [
          '१. अवैध उत्खननका छिद्र',
          'राति मापदण्ड विपरीत १ मिटरभन्दा गहिरो खनेर एउटै कागजी चलानबाट बहु–ट्रिप ढुवानी गर्नु मुख्य समस्या हो ।',
        ],
        [
          '२. ड्रोन LiDAR र QR धर्मकाँटा नियम',
          'सबै क्रसर र घाटमा **डिजिटल धर्मकाँटा आबद्ध QR चलान**, पुलबाट **५०० मिटर निषेधित क्षेत्र**, तथा जिल्ला समन्वय र सुरक्षा निकायको संयुक्त **द्वैमासिक ड्रोन भोल्युम अडिट** अनिवार्य गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'QR चलान र ड्रोन नापजाँचले राजस्व चुहावट र चुरे विनाश दुवैलाई वैज्ञानिक ढङ्गले नियन्त्रण गर्दछ ।',
    },
    rubric: [
      ['Exposed nocturnal depth over-mining and reusable paper challans.', 'रात्रि अति–उत्खनन र कागजी चलान दोहोरोपन देखाइएको ।'],
      ['Proposed QR weighbridge passes, 500m bridge bans, and drone LiDAR volume audits.', 'QR धर्मकाँटा, ५०० मिटर पुल निषेध र ड्रोन अडिट सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2422',
    subject: 'Sectoral & Welfare Governance',
    marks: 5,
    sourceTitle: 'Carbon Credit & LEAF/REDD+ Benefit-Sharing Governance',
    sourcePath: GEO_PDF,
    en: {
      title: 'Ensuring Fair Community Benefit-Sharing Under Nepal’s REDD+ & Carbon Credit Deals',
      question:
        'As Nepal monetizes Terai and Himalayan forest conservation through international REDD+ and voluntary carbon markets, how should governance rules prevent state centralization of revenues earned by grassroots communities?',
      introduction:
        'Nepal’s forests recovered globally because rural mothers and CFUGs guarded slopes daily—not merely central forestry decrees.',
      sections: [
        [
          '1. Centralization Hazard',
          'Routing 100% of carbon proceeds into federal Consolidated Funds risks demotivating community forest patrol groups.',
        ],
        [
          '2. Transparent Carbon Trust Formula',
          'Legally guarantee **at least 70%–80% Net Carbon Payouts directly to verified CFUGs, Buffer-Zone, and Indigenous Custody Groups** via audited REDD+ Benefit-Sharing Plans, leaving ≤ 20% for federal MRV satellite monitoring.',
        ],
      ],
      conclusion:
        'Passing 70%–80% of carbon dividends straight back to local CFUGs keeps global climate finance anchored in rural stewardship.',
    },
    ne: {
      title: 'कार्बन व्यापार (REDD+ / LEAF) को आम्दानीमा सामुदायिक वनको न्यायपूर्ण हिस्सा',
      question:
        'अन्तर्राष्ट्रिय कार्बन व्यापारबाट प्राप्त हुने करोडौँ डलर सङ्घीय कोषमै थन्किने जोखिम हटाई वास्तविक वन संरक्षक समुदायसम्म पुर्याउने लाभ–बाँडफाँड शासन कस्तो हुनुपर्छ ? लेख्नुहोस् ।',
      introduction:
        'नेपालको वन क्षेत्र ४५% पुग्नुको मूल श्रेय गाउँ–टोलका सामुदायिक वन उपभोक्ता समूहलाई जाने हुँदा कार्बन लाभांशको प्रमुख हकदार पनि तिनै समुदाय हुन् ।',
      sections: [
        [
          '१. केन्द्रीकरणको जोखिम',
          'कार्बन बिक्रीको रकम सरकारी सञ्चित कोषमा सीमित भए समुदायको संरक्षण उत्साह घट्न सक्छ ।',
        ],
        [
          '२. पारदर्शी सामुदायिक लाभ सूत्र',
          'प्राप्त कार्बन आम्दानीको **कम्तीमा ७०%–८०% रकम सोझै सामुदायिक तथा कबुलियती वन र आदिवासी संरक्षक समूहको खातामा** जाने कानुनी ग्यारेन्टी गरी बाँकी २०% मात्र अनुगमनमा राखिनुपर्छ ।',
        ],
      ],
      conclusion:
        'समुदायलाई ८०% प्रत्यक्ष लाभांश सुनिश्चित गर्दा कार्बन व्यापार दिगो वन संरक्षणको बलियो प्रोत्साहन बन्दछ ।',
    },
    rubric: [
      ['Warned against centralizing grass-roots earned carbon revenues in federal coffers.', 'कार्बन राजस्व केन्द्रीकरणको जोखिम औँल्याइएको ।'],
      ['Recommended 70-80% direct CFUG/Indigenous benefit-sharing and transparent MRV.', '७०–८०% प्रत्यक्ष सामुदायिक लाभांश र पारदर्शी MRV सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2423',
    subject: 'Sectoral & Welfare Governance',
    marks: 10,
    sourceTitle: 'Rural Mental Health Policy & Provincial Helpline Governance',
    sourcePath: GG_PDF,
    en: {
      title: 'Addressing Nepal’s Silent Mental Health & Suicide Crisis Through Primary Governance',
      question:
        'Rising youth, farmer, and left-behind spouse suicides highlight an acute mental-health crisis, yet under 1% of health budgets fund mental care—concentrated inside Kathmandu hospitals. Design a decentralized primary mental-health governance plan.',
      introduction:
        'Treating psychological distress solely in tertiary city asylums leaves rural provinces suffering stigma and untreated crisis silently.',
      sections: [
        [
          '1. Institutional & Budget Neglect',
          'Municipal health posts lack psychiatric essential medicines (WHO mhGAP drugs), trained counselors, and coordinated 24/7 crisis hotlines.',
        ],
        [
          '2. District-to-Ward Integrated Mental Care',
          'Expand **WHO mhGAP Training** to all municipal health-post paramedics and FCHVs to screen depression early alongside maternal visits.',
          'Guarantee uninterrupted **Free Essential Psychotropic Drugs** at all 753 municipal pharmacies.',
          'Operate unified **Multilingual 1166 Toll-Free Crisis Helplines** paired with school counselors and migrant-family psychosocial hubs.',
        ],
      ],
      conclusion:
        'Embedding mhGAP care inside everyday ward clinics and multilingual hotlines normalizes mental healthcare across every Nepali district.',
    },
    ne: {
      title: 'बढ्दो आत्महत्या र मानसिक स्वास्थ्य सङ्कट समाधानका लागि स्थानीय तह–केन्द्रित स्वास्थ्य शासन',
      question:
        'युवा र वैदेशिक रोजगार परिवारमा बढ्दो मानसिक तनाव र आत्महत्याको दरबीच कुल स्वास्थ्य बजेटको १% भन्दा कम र काठमाडौँकेन्द्रित उपचारमा सीमित मानसिक स्वास्थ्य सेवालाई स्थानीय तहसम्म विस्तार गर्ने योजना लेख्नुहोस् ।',
      introduction:
        'मानसिक स्वास्थ्यलाई सामाजिक लाञ्छना र शहरको ठुलो अस्पतालमा सीमित नराखी वडा तहको प्राथमिक स्वास्थ्य सेवामै गाँस्नु अपरिहार्य भएको छ ।',
      sections: [
        [
          '१. नीतिगत तथा सेवा उपेक्षा',
          'स्वास्थ्य चौकीमा मनोसामाजिक परामर्शकर्ता र अत्यावश्यक औषधिको अभाव तथा २४ घण्टे बहुभाषी हेल्पलाइन कमजोर हुनु मुख्य समस्या हुन् ।',
        ],
        [
          '२. प्राथमिक तहमै एकीकृत मानसिक सेवा',
          'सबै पालिकाका स्वास्थ्यकर्मी र महिला स्वयंसेविकालाई **WHO mhGAP तालिम** दिई नियमित जाँचसँगै मानसिक परामर्श जोडिनुपर्छ ।',
          '७५३ पालिकाबाट **निःशुल्क अत्यावश्यक मानसिक औषधि**, विद्यालयमा **परामर्श डेस्क** र प्रदेशस्तरमा बहुभाषी **११६६ आकस्मिक हेल्पलाइन** प्रभावकारी बनाइनुपर्छ ।',
        ],
      ],
      conclusion:
        'वडा क्लिनिकमै मानसिक परामर्श र निःशुल्क औषधि उपलब्ध गराउँदा जीवनरक्षा र सामाजिक लाञ्छना अन्त्य दुवै सम्भव हुन्छ ।',
    },
    rubric: [
      ['Noted sub-1% funding concentration in Kathmandu tertiary centers.', '१% कम बजेट र काठमाडौँ केन्द्रीकरणको समस्या देखाइएको ।'],
      ['Outlined WHO mhGAP ward training, free essential drugs, and 1166 hotlines.', 'mhGAP तालिम, निःशुल्क औषधि र ११६६ हेल्पलाइन सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2424',
    subject: 'Sectoral & Welfare Governance',
    marks: 5,
    sourceTitle: 'National Child Rights Council — Child Labor & Brick-Kiln/Transport Audits',
    sourcePath: CONST_PDF,
    en: {
      title: 'Eradicating Hidden Child Labor in Brick Kilns, Garments & Domestic Work',
      question:
        'Despite constitutional prohibitions (Art. 39), underage children still toil inside seasonal brick kilns, teashops, and urban domestic households. Propose effective local inspection and rehabilitation governance.',
      introduction:
        'Rescue raids without family livelihood support simply recycle freed children back into hazardous work within months.',
      sections: [
        [
          '1. Why Bans Alone Fail',
          'Hidden behind closed residential gates or seasonal winter kiln contracts (*Peshgi* debt bondage), child workers miss ward school enrollment checks.',
        ],
        [
          '2. Supply-Chain Audits & Conditional Family Stipends',
          'Require **Child-Labor-Free Municipal Certifications** before issuing kiln/restaurant/contractor tax clearances, pair rescues with **Conditional Mother Cash-Transfer & Hostel Scholarships**, and audit missing out-of-school children monthly via ward school rosters.',
        ],
      ],
      conclusion:
        'Combining municipal business-license bans with school-linked family stipends attacks both employer demand and poverty supply.',
    },
    ne: {
      title: 'इँटाभट्टा, होटल र घरेलु श्रममा लुकेको बालश्रम उन्मूलनका लागि स्थानीय अनुगमन',
      question:
        'संविधानको धारा ३९ ले बालश्रम निषेध गरे पनि इँटाभट्टा, यातायात र घरेलु श्रममा बालबालिका शोषित भइरहेका छन् । उद्धारसँगै दिगो पुनःस्थापना गर्ने स्थानीय शासन उपाय लेख्नुहोस् ।',
      introduction:
        'परिवारको गरिबी र पेस्की ऋण नसम्बोधी गरिने उद्धारले बालबालिकालाई केही महिनामै पुनः जोखिमपूर्ण श्रममा फर्काउने गरेको छ ।',
      sections: [
        [
          '१. कानुनी प्रतिबन्ध मात्र अपर्याप्त हुनुका कारण',
          'बन्द घरभित्रको घरेलु श्रम र मौसमी भट्ठाको पेस्की प्रणालीमा वडास्तरीय विद्यालय भर्ना अनुगमन नहुनु मुख्य कमजोरी हुन् ।',
        ],
        [
          '२. आपूर्ति–शृङ्खला प्रमाणीकरण र ससर्त शिक्षा भत्ता',
          'इँटाभट्टा, होटल र ठेक्का नवीकरणमा **बालश्रममुक्त प्रमाणपत्र** अनिवार्य गरी उद्धार गरिएका बालबालिकाको परिवारलाई **ससर्त विद्यालय–निरन्तरता भत्ता र आवासीय छात्रवृत्ति** दिइनुपर्छ ।',
        ],
      ],
      conclusion:
        'व्यवसाय इजाजत कडाइ र परिवारमुखी शिक्षा भत्ताले बालश्रमको माग र आपूर्ति दुवै समाप्त पार्दछ ।',
    },
    rubric: [
      ['Linked Peshgi debt bondage and lacking post-rescue stipends to child labor relapse.', 'पेस्की ऋण र पुनःस्थापना अभावले बालश्रम दोहोरिने देखाइएको ।'],
      ['Proposed Child-Labor-Free business certs plus conditional school family stipends.', 'बालश्रममुक्त प्रमाणपत्र र ससर्त पारिवारिक शिक्षा भत्ता सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2425',
    subject: 'Sectoral & Welfare Governance',
    marks: 5,
    sourceTitle: 'Off-Grid Micro-Hydro Grid Integration & AEPC Handover Governance',
    sourcePath: FED_PDF,
    en: {
      title: 'Protecting Rural Micro-Hydro Cooperatives When the National NEA Grid Arrives',
      question:
        'Over 3,000 community-built micro-hydro schemes lit Nepal’s hills for decades—only to go bankrupt and rust once the national NEA grid extends into villages. Propose a fair grid-integration policy.',
      introduction:
        'Abandoning community-built clean turbines wastes rural equity and discourages local self-help investments.',
      sections: [
        [
          '1. Stranded Community Asset Crisis',
          'Without synchronous inverters or net-metering buyback agreements, villagers switch to cheaper NEA lines and default on cooperative micro-hydro loans.',
        ],
        [
          '2. Feed-In Tariffs & Hybrid Micro-Grid Policy',
          'Mandate **Standardized Mini-Grid Synchronization & Feed-In Buyback Tariffs** letting NEA purchase surplus power from viable micro-hydros, while converting isolated plants into **community agro-processing/cold-storage hubs** backed by AEPC.',
        ],
      ],
      conclusion:
        'Net-metering buybacks turn stranded hill micro-hydros into distributed rural power generators and community dividend streams.',
    },
    ne: {
      title: 'राष्ट्रिय प्रसारण लाइन पुगेपछि अलपत्र परेका ग्रामीण लघु जलविद्युत् आयोजनाको संरक्षण नीति',
      question:
        'पहाडी बस्तीमा वर्षौँ उज्यालो दिएका हजारौँ सामुदायिक लघु जलविद्युत् आयोजना राष्ट्रिय ग्रिड पुगेपछि बन्द भई रुग्ण बनेका छन् । उचित समायोजन नीति लेख्नुहोस् ।',
      introduction:
        'जनताको श्रम र अनुदानमा बनेका लघु जलविद्युत् खेर जान नदिई राष्ट्रिय ग्रिडसँग जोड्नु दिगो ऊर्जा नीतिको कर्तव्य हो ।',
      sections: [
        [
          '१. अलपत्र पुँजीको समस्या',
          'नेट–मिटरिङ र विद्युत् खरिद सम्झौता (PPA) नहुँदा उपभोक्ता सस्तो केन्द्रीय लाइनमा सर्ने र सहकारीको ऋण डुब्ने गरेको छ ।',
        ],
        [
          '२. ग्रिड सिन्क्रोनाइजेसन र खरिद दर',
          'सक्षम आयोजनालाई सिन्क्रोनाइजर जडान गरी **मानक फिड–इन दरमा प्राधिकरणले बिजुली किन्ने** र साना आयोजनालाई AEPC को सहयोगमा **सामुदायिक कृषि प्रशोधन तथा कोल्डस्टोर केन्द्र** मा रूपान्तरण गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'साना विद्युत् खरिद सम्झौता र कृषि उपयोग रूपान्तरणले ग्रामीण पुँजी जोगाउँदै स्थानीय ऊर्जा सुरक्षा बलियो बनाउँछ ।',
    },
    rubric: [
      ['Diagnosed stranded community debt after national NEA grid arrivals.', 'राष्ट्रिय ग्रिड विस्तारपछि लघु जलविद्युत् ऋण र अलपत्र अवस्था देखाइएको ।'],
      ['Proposed standardized mini-grid buyback tariffs and agro-processing pivots.', 'मानक खरिद दर र कृषि प्रशोधन रूपान्तरण सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2426',
    subject: 'Sectoral & Welfare Governance',
    marks: 10,
    sourceTitle: 'Urban Slum (*Sukumbasi*) Enumeration vs Riverbank Flood Corridor Safety',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Balancing Flood-Corridor Clearance with Humane Housing Rights in Urban River Settlements',
      question:
        'Unplanned settlements along Bagmati, Bishnumati, and urban riverbanks expose thousands of poor families to deadly floods while stalling riverside corridors—yet bulldozer evictions trigger violent standoffs. Design a humane relocation and housing governance plan.',
      introduction:
        'Article 37’s Right to Housing and monsoon flood-safety imperatives both fail when bulldozers arrive ahead of verified relocation housing.',
      sections: [
        [
          '1. Causes of Violent Deadlocks',
          'Municipal and High-Powered Bagmati committees struggle to distinguish genuine landless laborers from wealthy speculators holding multi-story rental shanties along public riverbanks.',
        ],
        [
          '2. Verified Enumeration & Dignity Relocation Compact',
          'Conduct **NID-Linked Socio-Economic Enumeration** separating genuine assetless families from multiple-property speculators.',
          'Guarantee **Rent-Vouchers or Co-Located Social Rental Flats** within 5 km of schools/workplaces (like Ichangu Narayan upgrades) *prior* to clearing hazardous 20-meter river floodways.',
          'Legally lock rehabilitated riverbank strips strictly as **sponge parks and bioswales**, barring future concrete encroachment.',
        ],
      ],
      conclusion:
        'NID-verified beneficiary filtering paired with pre-built nearby social rental housing clears flood corridors peacefully without creating homelessness.',
    },
    ne: {
      title: 'सहरी नदीकिनार अतिक्रमण व्यवस्थापन: बाढी सुरक्षा र मर्यादित आवास हक (धारा ३७) बीच सन्तुलन',
      question:
        'काठमाडौँ लगायत सहरका नदीकिनारका बस्ती बाढी जोखिममा रहँदा डोजर चलाउँदा झडप हुने तर नहटाउँदा करिडोर र सुरक्षा बिग्रने द्वन्द्वलाई मानवीय र कानुनी रूपमा कसरी सुल्झाउने ? लेख्नुहोस् ।',
      introduction:
        'विकल्प तयार नगरी गरिने डोजर कारबाहीले संविधानको धारा ३७ र मानवअधिकार विपरीत अमानवीय विस्थापन निम्त्याउँछ ।',
      sections: [
        [
          '१. द्वन्द्वका कारण',
          'वास्तविक सुकुम्बासी मजदुर र नदीकिनार कब्जा गरी भाडा खाने सम्पन्न वर्ग छुट्याउन नसक्नु तथा बसोबासको पूर्वतयारी नहुनु मुख्य अवरोध हुन् ।',
        ],
        [
          '२. डिजिटल वर्गीकरण र अग्रिम आवास मोडल',
          '**राष्ट्रिय परिचयपत्र–आधारित आर्थिक छानबिन** बाट वास्तविक भूमिहीन र अन्यत्र घर भएका बिचौलिया छुट्याउनुपर्छ ।',
          'वास्तविक भूमिहीनलाई काम र विद्यालय नजिकै **सामाजिक भाडा आवास वा घरभाडा भौचर** सुनिश्चित गरेपछि मात्र २० मिटर बाढी क्षेत्र खाली गराई स्थायी **हरित स्पन्ज पार्क** बनाइनुपर्छ ।',
        ],
      ],
      conclusion:
        'तथ्यगत छानबिन र अग्रिम वैकल्पिक आवासले बाढी करिडोर सुरक्षा र मानवअधिकार दुवै एकसाथ पूरा गर्दछ ।',
    },
    rubric: [
      ['Distinguished genuinely assetless workers from multiple-plot urban speculators.', 'वास्तविक भूमिहीन र जग्गा व्यवसायी छुट्याउने आवश्यकता देखाइएको ।'],
      ['Proposed NID verification, nearby social-rental alternatives before eviction, and green parks.', 'NID छानबिन, नजिकैको वैकल्पिक आवास र हरित पार्क सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2427',
    subject: 'Sectoral & Welfare Governance',
    marks: 5,
    sourceTitle: 'Blood Transfusion, Organ Transplant & Medical Registry Governance',
    sourcePath: GG_PDF,
    en: {
      title: 'Modernizing National Blood Supply & Ethical Organ Transplant Registries',
      question:
        'Patients’ relatives frantically scramble for rare blood units through social media while underground kidney brokers exploit impoverished villagers near border towns. Propose strict transparent medical registry reforms.',
      introduction:
        'Opaque inventory systems breed both preventable surgical delays and illegal organ coercion.',
      sections: [
        [
          '1. Supply & Ethical Gaps',
          'Fragmented blood-bank spreadsheets hide real-time regional stock, while forged family relationship papers try to bypass Human Body Organ Transplantation Act safeguards.',
        ],
        [
          '2. National Real-Time Inventory & Biometric Donor Verification',
          'Connect all Red Cross/hospital blood banks onto a **Live National Blood Stock Dashboard**, enforce **NID-Verified Kinship/Altruistic Audits** before transplants, and expand deceased **Brain-Death Donor Registries** cleanly.',
        ],
      ],
      conclusion:
        'Real-time blood dashboards and NID-verified transplant ethics committees protect vulnerable donors while saving emergency lives.',
    },
    ne: {
      title: 'राष्ट्रिय रक्तसञ्चार सञ्जाल र अङ्ग प्रत्यारोपणमा नैतिक रजिस्ट्री शासन',
      question:
        'बिरामीका आफन्तले रगतका लागि सामाजिक सञ्जालमा गुहार माग्नुपर्ने अवस्था र मिर्गौला तस्करीको अवैध धन्दा रोक्न पारदर्शी राष्ट्रिय स्वास्थ्य रजिस्ट्री उपाय लेख्नुहोस् ।',
      introduction:
        'रियल–टाइम रक्त भण्डार सूचना र कडा अङ्गदान प्रमाणीकरणबिना आपत्कालीन उपचार र कमजोर नागरिकको सुरक्षा सम्भव छैन ।',
      sections: [
        [
          '१. अभिलेख र नैतिकताका खाडल',
          'रगत मौज्दातको एकीकृत डिजिटल सूचना नहुनु र नक्कली नाता प्रमाणित कागजातबाट मिर्गौला किनबेच प्रयास हुनु गम्भीर चुनौती हुन् ।',
        ],
        [
          '२. लाइभ रक्त ड्यासबोर्ड र बायोमेट्रिक नाता परीक्षण',
          'सबै रक्तसञ्चार केन्द्रलाई **रियल–टाइम राष्ट्रिय रक्त ड्यासबोर्ड** मा जोडी प्रत्यारोपणअघि **NID–आधारित नाता प्रमाणीकरण** र मस्तिष्क मृत्यु अङ्गदान अभियान विस्तार गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'लाइभ रक्त सूचना र डिजिटल नाता प्रमाणीकरणले आकस्मिक जीवनरक्षा र अवैध अङ्ग तस्करी नियन्त्रण दुवै सुनिश्चित गर्दछ ।',
    },
    rubric: [
      ['Identified fragmented blood inventories and forged organ-kinship loopholes.', 'खण्डित रक्त भण्डार र नक्कली नाता कागजातको जोखिम देखाइएको ।'],
      ['Proposed live blood dashboard, NID kinship verification, and brain-death registries.', 'लाइभ ड्यासबोर्ड, NID नाता जाँच र मस्तिष्क मृत्यु दर्ता सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2428',
    subject: 'Sectoral & Welfare Governance',
    marks: 5,
    sourceTitle: 'Weather-Index Crop & Livestock Insurance Governance',
    sourcePath: FIN_PDF,
    en: {
      title: 'Scaling Weather-Index Agro-Insurance to Eliminate Delayed Field Loss Surveys',
      question:
        'Despite 80% federal premium subsidies, agricultural insurance reaches under 10% of Nepalese farmers because insurers stall field verification surveys and government subsidy arrears pile up. Suggest structural fixes.',
      introduction:
        'Indemnity crop insurance collapses when an adjuster must physically inspect thousands of scattered tiny hillside terraces after every hailstorm.',
      sections: [
        [
          '1. Why Traditional Agro-Insurance Fails',
          'Late government subsidy reimbursements freeze claim payouts, while manual loss inspections cost more than small claims themselves.',
        ],
        [
          '2. Parametric Weather-Index & Instant Payouts',
          'Pivot to **Satellite & DHM Weather-Station Index Insurance** triggering automatic mobile payouts whenever drought or hail exceeds preset thresholds—and place federal subsidy shares in an **Automatic Escrow Pool** cleared quarterly.',
        ],
      ],
      conclusion:
        'Parametric weather triggers and escrowed state subsidies deliver fast drought cash to smallholders before debt forces migration.',
    },
    ne: {
      title: 'मौसम सूचकाङ्क–आधारित कृषि बीमा (Weather-Index Insurance) र बक्यौता अनुदान सुधार',
      question:
        'सरकारले ८०% प्रिमियम अनुदान दिँदा पनि क्षति जाँचको ढिलाइ र सरकारी अनुदान बक्यौताले कृषि बीमा १०% किसानसम्म पनि पुगेको छैन । सुधारका उपाय लेख्नुहोस् ।',
      introduction:
        'क्षतिको स्थलगत सर्भे कुर्ने परम्परागत कृषि बीमा प्रणाली पहाडी साना खेतमा ढिलो र महँगो सावित भएको छ ।',
      sections: [
        [
          '१. परम्परागत बीमा असफल हुनुका कारण',
          'प्रिमियम अनुदान समयमा नपाउँदा कम्पनीले दाबी रोक्नु र साना टुक्रा जग्गामा सर्भेयर खर्च धेरै लाग्नु मुख्य बाधक हुन् ।',
        ],
        [
          '२. स्याटेलाइट सूचकाङ्क बीमा र एस्क्रो कोष',
          'जल तथा मौसम केन्द्र र स्याटेलाइट डाटाका आधारमा खडेरी वा असिना सीमा नाघ्नेबित्तिकै **स्वचालित मोबाइल भुक्तानी हुने सूचकाङ्क बीमा** लागू गरी सरकारी अनुदान **एस्क्रो कोष** बाट त्रैमासिक फर्स्योट गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'स्वचालित मौसम सूचकाङ्क बीमा र एस्क्रो कोषले किसानलाई विपद्को तत्कालै भरपर्दो आर्थिक भरथेग प्रदान गर्दछ ।',
    },
    rubric: [
      ['Explained why manual adjuster surveys and subsidy arrears choke uptake.', 'सर्भे ढिलाइ र सरकारी बक्यौताले बीमा खुम्चिएको देखाइएको ।'],
      ['Proposed satellite/DHM weather-index triggers and automatic subsidy escrows.', 'मौसम सूचकाङ्क ट्रिगर र एस्क्रो अनुदान कोष सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2429',
    subject: 'Sectoral & Welfare Governance',
    marks: 10,
    sourceTitle: 'Municipal Stray Animal, Urban Dog & Rabies Control Governance',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Humane Governance of Urban Stray Cattle, Dogs & Zero-Rabies Elimination',
      question:
        'Abandoned unproductive dairy cattle cause fatal highway accidents across Tarai and valley roads while rising stray-dog bites strain hospital anti-rabies stocks. Design a humane municipal animal-welfare and public-health plan.',
      introduction:
        'Treating street animals via periodic poisoning or pushing herds over municipal borders fails ethically and ecologically.',
      sections: [
        [
          '1. Drivers of the Street Animal Crisis',
          'Unregulated dairy farmers abandon male calves and dry cows illegally because municipal cattle tags do not exist.',
          'Sporadic NGO dog-sterilization drives fail to cover contiguous city wards simultaneously.',
        ],
        [
          '2. Tagging, Mass CNVR & Bio-Manure Gau-Shalas',
          'Mandate **Mandatory RFID/Ear-Tagging** linking every commercial dairy cow to owner citizenship/PAN, imposing stiff highway-abandonment fines.',
          'Execute sustained **3-Year Catch–Neuter–Vaccinate–Return (CNVR)** campaigns across contiguous wards targeting ≥ 75% dog vaccination for WHO Zero-Rabies 2030.',
          'Partner municipalities with community cooperatives to run **Bio-Gas & Organic Compost Gau-Shalas** turning stray cattle shelter into sustainable farm manure.',
        ],
      ],
      conclusion:
        'Dairy cow ear-tagging, ward-wide CNVR, and bio-compost sanctuaries replace cruel street abandonment with clean highways and rabies-free cities.',
    },
    ne: {
      title: 'छाडा पशुचौपाया र सामुदायिक कुकुरको मानवीय व्यवस्थापन तथा शून्य रेबिज शासन',
      question:
        'राजमार्गमा छाडिएका गाईबस्तुले दुर्घटना निम्त्याउने र सामुदायिक कुकुरको टोकाइबाट रेबिज जोखिम बढ्ने समस्या समाधान गर्न पालिकास्तरीय मानवीय पशु कल्याण र जनस्वास्थ्य योजना लेख्नुहोस् ।',
      introduction:
        'छाडा पशुलाई अर्को पालिकाको सिमानामा लखेट्ने वा विष खुवाउने अमानवीय र अदूरदर्शी उपायले समस्या झन् जटिल बनाउँछ ।',
      sections: [
        [
          '१. समस्याका मूल कारण',
          'व्यावसायिक पशुपालनमा **पहिचान ट्याग (Ear-Tagging)** नहुँदा दूध सुकेपछि सडकमा छाड्ने प्रवृत्ति र कुकुर बन्ध्याकरण अभियान निरन्तर नहुनु मुख्य कारण हुन् ।',
        ],
        [
          '२. ट्यागिङ, CNVR र जैविक गौशाला मोडल',
          'सबै गाईबस्तुमा धनीको नागरिकता–आबद्ध **अनिवार्य RFID/इयर–ट्यागिङ** गरी छाड्नेलाई कडा जरिवाना तोकिनुपर्छ ।',
          '७५% भन्दा बढी कुकुर समेट्ने गरी **३ वर्षे निरन्तर बन्ध्याकरण तथा रेबिज खोप (CNVR)** अभियान र सहकारी साझेदारीमा **बायोग्यास–कम्पोस्ट मल गौशाला** सञ्चालन गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'पशु ट्यागिङ, निरन्तर CNVR र कम्पोस्ट गौशालाले सुरक्षित राजमार्ग र रेबिजमुक्त सहर निर्माण गर्दछन् ।',
    },
    rubric: [
      ['Diagnosed untagged dairy abandonment and fragmented stray-dog sterilization.', 'पशु ट्याग अभाव र खण्डित बन्ध्याकरण देखाइएको ।'],
      ['Proposed mandatory RFID ear-tagging, 75% CNVR, and bio-compost Gau-Shalas.', 'RFID ट्यागिङ, ७५% CNVR र जैविक गौशाला सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2430',
    subject: 'Sectoral & Welfare Governance',
    marks: 5,
    sourceTitle: 'Copyright Act 2059 & Creative Sector Royalty Collection Societies',
    sourcePath: GG_PDF,
    en: {
      title: 'Strengthening Music, Film & Digital Creator Royalties Under Copyright Governance',
      question:
        'Nepali musicians, filmmakers, and software authors lose massive revenue to uncollected restaurant/TV royalties and online piracy while Royalty Collection Societies quarrel over opaque payouts. Suggest reforms.',
      introduction:
        'A vibrant creative economy requires transparent collective royalty clearing—not bureaucratic squabbles.',
      sections: [
        [
          '1. Royalty Enforcement Weaknesses',
          'Dated Copyright Registrar resources fail to enforce broadcast/hotel licensing or audit Collective Management Organizations (CMOs).',
        ],
        [
          '2. Audited Digital Clearinghouse',
          'Mandate **automated audio-fingerprinting airplay logs** across FM/TV networks, require **annual OAG-grade audits** and online payout dashboards inside CMOs, and fast-track DMCA-style takedown procedures for local piracy.',
        ],
      ],
      conclusion:
        'Digital airplay logs and audited CMO payouts empower Nepali creators to earn fair livings from original cultural work.',
    },
    ne: {
      title: 'प्रतिलिपि अधिकार ऐन २०५९ र स्रष्टा रोयल्टी सङ्कलन समाजको पारदर्शिता सुधार',
      question:
        'नेपाली गीतसङ्गीत, चलचित्र र सफ्टवेयर स्रष्टाले डिजिटल पाइरेसी र रोयल्टी सङ्कलन संस्थाको अपारदर्शिताका कारण उचित पारिश्रमिक नपाउने समस्या समाधानका उपाय लेख्नुहोस् ।',
      introduction:
        'सिर्जनशील अर्थतन्त्रको संरक्षण रोयल्टी सङ्कलन गर्ने सामूहिक संस्थाहरूको निष्पक्ष लेखापरीक्षण र डिजिटल अनुगमनमा निर्भर गर्दछ ।',
      sections: [
        [
          '१. रोयल्टी प्रणालीका कमजोरी',
          'एफएम, टिभी र होटेलमा बज्ने गीतको स्वचालित लग नहुनु र रोयल्टी समाजको वितरण अपारदर्शी हुनु मुख्य गुनासा हुन् ।',
        ],
        [
          '२. डिजिटल क्लियरिङ हाउस र कडा अडिट',
          'प्रसारण माध्यममा **स्वचालित अडियो–फिङ्गरप्रिन्टिङ लग**, रोयल्टी संस्थाको **अनिवार्य सार्वजनिक लेखापरीक्षण र अनलाइन पेआउट ड्यासबोर्ड** तथा डिजिटल पाइरेसी विरुद्ध छिटो टेकडाउन प्रक्रिया लागू गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'स्वचालित प्रसारण लग र पारदर्शी रोयल्टी वितरणले स्रष्टाहरूको बौद्धिक श्रमलाई सम्मानजनक आम्दानी दिलाउँछ ।',
    },
    rubric: [
      ['Exposed opaque CMO distributions and unlogged broadcast airplay.', 'अपारदर्शी रोयल्टी वितरण र प्रसारण लग अभाव देखाइएको ।'],
      ['Recommended audio-fingerprinting logs, audited CMO dashboards, and fast takedowns.', 'अडियो–फिङ्गरप्रिन्टिङ, सार्वजनिक अडिट र टेकडाउन सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2431',
    subject: 'Sectoral & Welfare Governance',
    marks: 5,
    sourceTitle: 'Museum, Archive & Digital Manuscript Preservation Trust Governance',
    sourcePath: RTI_PDF,
    en: {
      title: 'Digitizing Endangered Palm-Leaf Manuscripts & Public Records Under Open Archives',
      question:
        'Irreplaceable medieval Newari, Maithili, Sanskrit, and Tibetan manuscripts stored in National Archives and local monasteries face humidity damage and restricted scholar access. Outline a modern archival governance plan.',
      introduction:
        'Preserving documentary heritage is meaningless if crumbling palm leaves stay locked inside damp storerooms unseen by researchers.',
      sections: [
        [
          '1. Archival Preservation Risks',
          'Poor climate control, manual paper cataloging, and fear of foreign microfilming disputes stall digitization.',
        ],
        [
          '2. Sovereign Open Digital Repository',
          'Empower the **National Archives** to run an **Open IIIF-Standard High-Res Digital Repository** partnering with TU/municipal museums under strict **sovereign metadata copyright**, backed by seismic/climate vaults.',
        ],
      ],
      conclusion:
        'Open sovereign digital repositories preserve Nepal’s millennia-old scholarship globally while protecting physical originals safely.',
    },
    ne: {
      title: 'राष्ट्रिय अभिलेखालय र प्राचीन हस्तलिखित ग्रन्थको डिजिटल संरक्षण तथा खुला पहुँच',
      question:
        'नेपालका प्राचीन नेवारी, मैथिली, संस्कृत र तिब्बती ताडपत्र तथा सरकारी अभिलेख ओस र असुरक्षामा पर्दा अनुसन्धानकर्ताको पहुँचसमेत सीमित छ । आधुनिक अभिलेख शासन योजना लेख्नुहोस् ।',
      introduction:
        'ऐतिहासिक दस्तावेज जोगाउने श्रेष्ठ उपाय तिनको भौतिक वातानुकूलित संरक्षणसँगै विश्वभरका विद्वान्ले पढ्न मिल्ने डिजिटल अभिलेखीकरण हो ।',
      sections: [
        [
          '१. संरक्षणका जोखिम',
          'म्यानुअल सूचीकरण, ओस–भूकम्प जोखिम र विदेशी संस्थाले डिजिटल प्रतिलिपि लैजाने विवादले काम सुस्त छ ।',
        ],
        [
          '२. सार्वभौम खुला डिजिटल भण्डार',
          'राष्ट्रिय अभिलेखालय र विश्वविद्यालयको सहकार्यमा **नेपालकै सर्भरमा IIIF मापदण्डको उच्च–गुणस्तर खुला डिजिटल भण्डार** निर्माण गरी भौतिक मूल प्रति वातानुकूलित सुरक्षित भल्टमा राखिनुपर्छ ।',
        ],
      ],
      conclusion:
        'सार्वभौम खुला डिजिटल भण्डारले नेपालको हजारौँ वर्षको ज्ञान परम्परालाई सुरक्षित र सर्वसुलभ बनाउँछ ।',
    },
    rubric: [
      ['Noted physical decay risks and scholar-access barriers in paper archives.', 'भौतिक क्षय र अनुसन्धान पहुँचको बाधा देखाइएको ।'],
      ['Proposed sovereign IIIF high-res digital archive paired with climate vaults.', 'सार्वभौम IIIF डिजिटल भण्डार र सुरक्षित भल्ट सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2432',
    subject: 'Sectoral & Welfare Governance',
    marks: 10,
    sourceTitle: 'Foreign Employment Act 2064 — Zero-Cost Migration & Manpower Agency Accountability',
    sourcePath: CORR_PDF,
    en: {
      title: 'Enforcing Free-Visa Free-Ticket & Ending Fake Cash Receipts in Foreign Employment',
      question:
        'Despite Nepal’s 2015 "Free Visa, Free Ticket" policy capping fees at Rs. 10,000, recruiting agencies openly extract Rs. 2–5 lakhs in unreceipted cash (*Hundi/Chitthi*), pushing rural families into predatory debt. Propose enforceable migration governance.',
      introduction:
        'Paper price caps fail immediately when desperate youth hand over unrecorded cash to village *Agents/Dalals* outside official offices.',
      sections: [
        [
          '1. Why the Rs. 10,000 Cap Collapses',
          'Unregulated sub-agents operate informally across every rural ward, while DoFE conducts reactive raids only after workers land cheated abroad.',
          'Banning sub-agents legally pushed brokerage deeper underground rather than building transparent regional recruitment hubs.',
        ],
        [
          '2. Employer-Pays Bilateral Enforcement & Bank Escrow',
          'Enforce **100% Bank-Channel Escrow Payment Verification** linked to DoFE departure clearance—paired with strict **Pre-Departure Airport Secret Random-Audit Interviews** flagging illegal side-payments.',
          'Sign **Employer-Pays Bilateral Labor Agreements** (GCC/Malaysia/Europe) requiring host employers to wire agency service fees transparently via NRB.',
          'Digitize **Contract Substitution Alerts** inside *Shramik Sanjal* apps so any migrant handed lower-paying terms upon landing can notify embassies instantaneously.',
        ],
      ],
      conclusion:
        'Binding Employer-Pays bilateral pacts, airport confidential audits, and bank-only escrows replace predatory cash extortion with safe labor migration.',
    },
    ne: {
      title: 'निःशुल्क भिसा–टिकट नीति कार्यान्वयन र वैदेशिक रोजगारीको अवैध नगद असुली नियन्त्रण',
      question:
        'सरकारले रू. १० हजार सेवा शुल्क तोके पनि म्यानपावर र एजेन्टले बिना रसिद रू. २–५ लाख नगद असुल्दा श्रमिक ऋणको पासोमा परेका छन् । कडा र व्यावहारिक वैदेशिक रोजगार शासन प्रस्तुत गर्नुहोस् ।',
      introduction:
        'कागजी मूल्य सीमा राख्दैमा अनौपचारिक गाउँले एजेन्टमार्फत चल्ने नगद लेनदेन र दोहोरो करारपत्र विकृति रोकिन सकेको छैन ।',
      sections: [
        [
          '१. नीति असफल हुनुका कारण',
          'नगद कारोबारको प्रमाण नहुनु, ग्रामीण एजेन्टमाथि निगरानी नपुग्नु र गन्तव्य देशमै करारपत्र फेरिनु (*Contract Substitution*) मुख्य कमजोरी हुन् ।',
        ],
        [
          '२. बैंकिङ एस्क्रो र गोप्य विमानस्थल अडिट',
          'वैदेशिक रोजगार विभागको श्रम स्वीकृति **शतप्रतिशत बैंकिङ एस्क्रो भुक्तानी** मा आधारित गरी प्रस्थान कक्षमा **गोप्य अनियमित अन्तर्वार्ता अडिट** बाट अवैध रकम असुल्ने म्यानपावरको धरौटीबाटै फिर्ता भराइनुपर्छ ।',
          'गन्तव्य मुलुकसँग **‘रोजगारदाताले नै शुल्क तिर्ने’ (Employer-Pays) द्विपक्षीय श्रम सम्झौता** र श्रमिक एपमा करार परिवर्तन तत्काल उजुरी प्रणाली लागू गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'बैंकिङ भुक्तानी बाध्यता र रोजगारदाता–भुक्तानी सम्झौताले नेपाली युवालाई वैदेशिक रोजगारको ऋणपासोबाट मुक्त गर्दछ ।',
    },
    rubric: [
      ['Exposed unreceipted sub-agent cash extraction and contract substitution abroad.', 'अवैध नगद असुली र दोहोरो करारको समस्या देखाइएको ।'],
      ['Proposed bank-escrow enforcement, confidential departure audits, and Employer-Pays MOUs.', 'बैंकिङ एस्क्रो, गोप्य प्रस्थान अडिट र रोजगारदाता–भुक्तानी सम्झौता सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2433',
    subject: 'Sectoral & Welfare Governance',
    marks: 5,
    sourceTitle: 'Municipal Public Libraries & Community Digital Literacy Centers',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Transforming Idle Ward Buildings into Vibrant Municipal Libraries & Digital Literacy Hubs',
      question:
        'While smartphone adoption skyrockets, Nepali youths lack quiet public study spaces, PSC exam resources, and critical media-literacy hubs outside expensive private hubs in Kathmandu. Propose a low-cost municipal library policy.',
      introduction:
        'Every municipality can convert underused ward halls into free learning engines bridging Nepal’s rural–urban knowledge gap.',
      sections: [
        [
          '1. Civic Knowledge Desert',
          'Over 600 palikas lack functional public libraries, leaving students preparing for PSC/NEET/engineering exams trapped in noisy homes or overpriced hostels.',
        ],
        [
          '2. E-Pustakalaya & Ward Learning Commons',
          'Allocate **0.5% of municipal education grants** to transform one accessible room per ward into a **Solar-Backed Wi-Fi Study Hall** loaded with open Nepali e-libraries (*E-Pustakalaya*), audio-books, and weekend youth coding/media-literacy workshops.',
        ],
      ],
      conclusion:
        'Low-cost ward learning commons democratize knowledge, strengthen youth digital literacy, and curb costly urban student migration.',
    },
    ne: {
      title: 'वडास्तरीय सार्वजनिक पुस्तकालय र डिजिटल साक्षरता केन्द्रको विकास',
      question:
        'निजी कोचिङ र महँगा सहरबाहिर ग्रामीण युवाले शान्त अध्ययन कक्ष र नि:शुल्क पुस्तक पाउन नसकेको सन्दर्भमा सस्तो र प्रभावकारी स्थानीय पुस्तकालय नीति लेख्नुहोस् ।',
      introduction:
        'स्थानीय शिक्षा बजेटको सानो अंशले हरेक वडालाई युवाको ज्ञान, लोकसेवा तयारी र डिजिटल सीप विकासको जीवन्त थलोमा रूपान्तरण गर्न सक्छ ।',
      sections: [
        [
          '१. ज्ञान पूर्वाधारको कमी',
          'धेरैजसो स्थानीय तहमा सार्वजनिक पुस्तकालय र इन्टरनेटयुक्त अध्ययन कक्ष नहुँदा विद्यार्थी सहर पलायन हुन बाध्य छन् ।',
        ],
        [
          '२. वडा ई–पुस्तकालय र अध्ययन केन्द्र',
          'स्थानीय शिक्षा बजेटको **०.५% रकम** बाट प्रयोगविहीन सामुदायिक भवनलाई **सौर्य–Wi-Fi युक्त अध्ययन कक्ष, ई–पुस्तकालय** र साप्ताहिक डिजिटल साक्षरता कार्यशालाका रूपमा सञ्चालन गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'स्थानीय अध्ययन केन्द्रले ग्रामीण युवालाई सहर सरह प्रतिस्पर्धी अध्ययन वातावरण घरदैलोमै उपलब्ध गराउँछ ।',
    },
    rubric: [
      ['Noted absence of public study infrastructure forcing urban student migration.', 'अध्ययन पूर्वाधार अभावले सहर पलायन हुने अवस्था देखाइएको ।'],
      ['Proposed 0.5% municipal allocation for Wi-Fi study halls and open e-libraries.', '०.५% बजेटमा Wi-Fi अध्ययन कक्ष र ई–पुस्तकालय सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2434',
    subject: 'Sectoral & Welfare Governance',
    marks: 5,
    sourceTitle: 'Contract Farming & Agro-Cooperative Dispute Governance',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Legalizing Contract Farming With Fast Municipal Dispute Boards to Boost Commercial Agro',
      question:
        'Supermarkets, tea/coffee exporters, and breweries hesitate to invest in Nepali outgrower farmers because verbal supply agreements break down whenever market prices swing sharply. Propose a contract-farming governance fix.',
      introduction:
        'Without enforceable buyer–farmer price formulas, middlemen poach contracted crops during high prices and buyers dump farmers during gluts.',
      sections: [
        [
          '1. Asymmetric Breach Risks',
          'Courts take years to resolve perishable crop disputes, leaving agribusinesses dependent on raw imports from India.',
        ],
        [
          '2. Standard Contracts & 15-Day Municipal Arbitration',
          'Introduce a **Model Tripartite Contract Farming Template** featuring floating floor-plus-market index prices registered at the **Municipal Agriculture Desk**, with **15-day summary arbitration** by the local *Nyayik Samiti*.',
        ],
      ],
      conclusion:
        'Standard floor-price formulas and 15-day local arbitration turn volatile harvests into bankable agro-processing supply chains.',
    },
    ne: {
      title: 'व्यावसायिक कृषिका लागि करार खेती (Contract Farming) र छिटो स्थानीय विवाद समाधान',
      question:
        'बजार भाउ घटबढ हुँदा खरिदकर्ता वा किसानले मौखिक सहमति तोड्ने गरेकाले व्यावसायिक करार खेती फैलिन सकेको छैन । कानुनी र स्थानीय मध्यस्थता उपाय लेख्नुहोस् ।',
      introduction:
        'प्रशोधन उद्योग र साना किसानबीच भरपर्दो करार सुरक्षा नहुँदा स्वदेशी कच्चा पदार्थको सट्टा आयातमा निर्भर रहनुपर्ने अवस्था छ ।',
      sections: [
        [
          '१. करार उल्लङ्घनको जोखिम',
          'भाउ बढ्दा किसानले अर्कैलाई बेच्ने र घट्दा उद्योगले नउठाउने समस्यामा अदालती मुद्दा लम्बिनु मुख्य अवरोध हो ।',
        ],
        [
          '२. मानक करार र १५ दिने न्यायिक समिति मध्यस्थता',
          'पालिकामै दर्ता हुने **न्यूनतम समर्थन–सहितको मानक त्रिपक्षीय करार** लागू गरी विवाद उठेमा **न्यायिक समितिबाट १५ दिनभित्र द्रुत मध्यस्थता** हुने व्यवस्था गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'स्पष्ट मूल्य सूत्र र १५ दिने स्थानीय मध्यस्थताले करार खेतीलाई उद्योग र किसान दुवैका लागि विश्वासिलो बनाउँछ ।',
    },
    rubric: [
      ['Diagnosed opportunistic side-selling and buyer-dumping amid volatile crop prices.', 'मूल्य उतारचढावमा करार भङ्ग हुने दोहोरो जोखिम देखाइएको ।'],
      ['Recommended floor-plus-index model contracts and 15-day Nyayik Samiti arbitration.', 'समर्थन मूल्यसहित मानक करार र १५ दिने मध्यस्थता सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2435',
    subject: 'Sectoral & Welfare Governance',
    marks: 10,
    sourceTitle: 'National Digital Governance Blueprint — Cloud Sovereignty, Open Standards & Cyber Resilience',
    sourcePath: GG_PDF,
    en: {
      title: 'Consolidating Nepal’s Digital State: Sovereign Cloud, Open Data & Citizen-Centric GovTech',
      question:
        'Despite launching dozens of standalone e-services—Citizenship, Passport, NID, Malpot, Tax, and Nagarik App—frequent server crashes at the Government Integrated Data Center (GIDC) erode digital trust. Architect an integrated Digital Public Infrastructure (DPI) roadmap.',
      introduction:
        'Nepal’s Digital Public Infrastructure must graduate from fragile server racks into resilient, modular layers comparable to IndiaStack or Estonia’s X-Road.',
      sections: [
        [
          '1. Infrastructure & Governance Bottlenecks',
          'Single-point outages at NITC/GIDC freeze national registries simultaneously, while non-standard ministry tenders lock citizen records inside incompatible proprietary formats.',
        ],
        [
          '2. Resilient DPI Three-Layer Architecture',
          '**Resilient Infrastructure Layer**: Migrate critical state registries onto **Multi-Zone Sovereign Geo-Redundant Clouds** (Kathmandu + Hetaunda/Pokhara active-active failover) eliminating single-city downtime.',
          '**Interoperable Middleware Layer**: Enforce **Consent-Driven Open APIs & Single-Sign-On (SSO)** via NID and Nagarik App so banks, provinces, and palikas verify credentials digitally without storing duplicate scans.',
          '**Human Capacity Layer**: Create a dedicated **ICT Cadre Career Track** inside civil service with competitive tech-market allowances to retain cybersecurity and cloud architects.',
        ],
      ],
      conclusion:
        'Geo-redundant clouds, open consent APIs, and a retained ICT cadre elevate Nepal’s GovTech from crashing websites into resilient public infrastructure.',
    },
    ne: {
      title: 'नेपालको डिजिटल सार्वजनिक पूर्वाधार (DPI): जियो–रिडन्डेन्ट क्लाउड र खुला मापदण्ड',
      question:
        'सरकारी एकीकृत डाटा सेन्टर (GIDC) बारम्बार डाउन हुने र अलग–अलग पोर्टलबीच समन्वय नहुने समस्या हल गर्न नेपालको तीन–तह डिजिटल सार्वजनिक पूर्वाधार (DPI) को खाका प्रस्तुत गर्नुहोस् ।',
      introduction:
        'राहदानी, कर र नागरिक एप जस्ता सेवाको विश्वसनीयताका लागि एउटै सर्भर कोठामा सीमित प्रणालीलाई बहु–क्षेत्रीय र खुला संरचनामा उकाल्नु आवश्यक छ ।',
      sections: [
        [
          '१. पूर्वाधार र जनशक्ति कमजोरी',
          'एउटै डाटा सेन्टरमा आउने समस्याले देशभरका सेवा एकसाथ ठप्प हुनु र निजामती सेवामा दक्ष क्लाउड–साइबर इन्जिनियर टिकाउन नसक्नु मुख्य कमजोरी हुन् ।',
        ],
        [
          '२. तीन–तह DPI समाधान',
          '**पूर्वाधार तह**: काठमाडौँ र हेटौँडा/पोखरा जोड्ने **जियो–रिडन्डेन्ट सक्रिय सार्वभौम क्लाउड** निर्माण गरिनुपर्छ ।',
          '**मिडलवेयर र जनशक्ति तह**: **सहमति–आधारित खुला API** मार्फत सेवा जोड्दै **विशेषज्ञ ICT सेवा समूह** का लागि बजार–समान प्राविधिक भत्तासहित वृत्ति विकास सुनिश्चित गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'बहु–क्षेत्रीय क्लाउड, खुला API र दक्ष ICT जनशक्तिले डिजिटल नेपाललाई अवरोधरहित र सुरक्षित बनाउँछ ।',
    },
    rubric: [
      ['Identified single-point GIDC outages, vendor incompatibility, and ICT talent flight.', 'GIDC एकल विफलता र दक्ष ICT जनशक्ति पलायन देखाइएको ।'],
      ['Architected Geo-Redundant Cloud, Consent Open APIs, and competitive ICT Cadre.', 'जियो–रिडन्डेन्ट क्लाउड, खुला API र विशेषज्ञ ICT क्याडर सुझाइएको ।'],
    ],
  }),
];
