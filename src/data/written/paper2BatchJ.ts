import { p2Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const GG_PDF = '/materials/good-governance-act-2064.pdf';
const CS_PDF = '/materials/civil-service-act-2049.pdf';
const CORR_PDF = '/materials/corruption-prevention-act-2059.pdf';
const RTI_PDF = '/materials/right-to-information-act-2064.pdf';
const LGOA_PDF = '/materials/local-government-operation-act-2074.pdf';
const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';
const PF_PDF = '/materials/public-procurement-fiscal-act.pdf';

export const PAPER_2_BATCH_J_QUESTIONS: WrittenQuestion[] = [
  p2Q({
    id: 'PSC-WR-2276',
    subject: 'Administrative & Organization Theory',
    marks: 5,
    sourceTitle: 'Chester Barnard — Functions of the Executive & Civil Service Ethics',
    sourcePath: GG_PDF,
    en: {
      title: 'Chester Barnard’s Zone of Indifference & Acceptance Theory of Authority in Ministries',
      question:
        'Contrary to rigid top-down Weberian command assumptions, subordinates routinely stall or dilute arbitrary ministerial orders silently. Apply Chester Barnard’s *Acceptance Theory of Authority* and *Zone of Indifference* to Nepali public management.',
      introduction:
        'Formal rank grants legal power to sign directives, yet real administrative authority exists only when frontline staff accept orders willingly.',
      sections: [
        [
          '1. Four Conditions of Authority & Zone of Indifference',
          'Barnard held that a directive succeeds only when the subordinate **understands it, believes it matches organizational purpose, reconciles it with personal integrity, and can physically execute it**. Routine lawful orders sit inside the **Zone of Indifference**—whereas unlawful verbal instructions or erratic midnight transfers fall *outside*, triggering silent pocket vetoes.',
        ],
        [
          '2. Expanding Willing Compliance Inside Nepali Ministries',
          'Secretaries widen subordinates’ Zone of Indifference ethically by tying instructions clearly to statutory sections, guaranteeing fair resource support (*budget/staff*), shielding honest clerks via written orders, and replacing *Hakim* intimidation with consultative staff briefings.',
        ],
      ],
      conclusion:
        'Lawful clarity, adequate resources, and mutual respect turn formal hierarchy into authentic Barnard-style cooperative authority.',
    },
    ne: {
      title: 'चेस्टर बर्नार्डको उदासीनता क्षेत्र (Zone of Indifference) र अधिकारको स्वीकृति सिद्धान्त',
      question:
        'माथिको आदेश कर्मचारीले चुपचाप थन्क्याउने वा ढिलासुस्ती गर्ने प्रवृत्तिलाई चेस्टर बर्नार्डको अधिकार स्वीकृति सिद्धान्त र उदासीनता क्षेत्रका आधारमा व्याख्या गर्नुहोस् ।',
      introduction:
        'पद र हस्ताक्षरले कानुनी अधिकार दिए पनि वास्तविक कार्यान्वयन तब मात्र हुन्छ जब अधीनस्थ कर्मचारीले आदेशलाई मनैदेखि स्वीकार गर्दछन् ।',
      sections: [
        [
          '१. अधिकार स्वीकृतिका चार सर्त र उदासीनता क्षेत्र',
          'आदेश **स्पष्ट, संस्थाको उद्देश्यअनुकूल, व्यक्तिगत नैतिकतासँग मिल्ने र कार्यान्वयन गर्न सकिने** भए मात्र सहजै मानिन्छ (*Zone of Indifference*) । अवैध मौखिक दबाब त्यसभन्दा बाहिर परेर अघोषित असहयोगमा बदलिन्छ ।',
        ],
        [
          '२. नेपाली प्रशासनमा उपयोग',
          'हाकिमी डरको सट्टा **लिखित कानुनी आधार, पर्याप्त स्रोत–साधन र कर्मचारीसँग परामर्श** बाट काम लगाउँदा स्वेच्छिक कार्य–स्वीकृति क्षेत्र फराकिलो हुन्छ ।',
        ],
      ],
      conclusion:
        'कानुनी स्पष्टता र सम्मानजनक नेतृत्वले कागजी आदेशलाई स्वैच्छिक र तीव्र कार्यान्वयनमा रूपान्तरण गर्दछ ।',
    },
    rubric: [
      ['Listed Barnard’s four acceptance criteria and explained silent pocket-vetoes outside Zone of Indifference.', 'बर्नार्डका चार स्वीकृति सर्त र उदासीनता क्षेत्रबाहिरको अघोषित अवरोध स्पष्ट पारिएको ।'],
      ['Applied written statutory backing, resource support, and consultation to Nepali offices.', 'लिखित आधार, स्रोत र परामर्श सुधार सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2277',
    subject: 'Public Resource & Institutional Theory',
    marks: 10,
    sourceTitle: 'Elinor Ostrom — Governing the Commons & Nepal Community Forestry',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Elinor Ostrom’s Polycentric Governance & Common-Pool Resource Rules in Nepali User Groups',
      question:
        'Nobel laureate Elinor Ostrom proved local communities manage forests and irrigation sustainably without state command or private privatization—yet several Nepali CFUGs and Water User Groups now face elite capture. Analyze Ostrom’s principles in Nepal.',
      introduction:
        'Nepal’s globally celebrated Community Forestry User Groups (CFUGs) and Farmer-Managed Irrigation Systems (FMIS) embody Ostrom’s institutional genius.',
      sections: [
        [
          '1. Ostrom’s Eight Design Principles Visible in Nepal',
          'Successful Nepali **FMIS canals and CFUGs** thrived by matching local needs: **clear user boundaries**, proportionate **cost-to-benefit rules**, participatory rule modification, peer **forest/water monitors**, **graduated sanctions** against free-riders, accessible **low-cost dispute forums**, and nested state recognition (**Polycentricity**).',
        ],
        [
          '2. Emerging Pathology: Elite Capture & Federal-Local Friction',
          'Commercial timber sales and municipal road-royalty disputes now tempt CFUG executive elites to hoard accounts opaquely, sideline Dalit/women gatherers, or clash with overlapping municipal taxation (*LGOA vs Forest Act*).',
        ],
        [
          '3. Restoring Ostrom Integrity Under Federalism',
          'Enforce **mandatory annual public social/financial audits** inside ward assemblies, reserve 35%+ CFUG revenues strictly for ultra-poor/climate adaptation, rotate leadership terms cleanly, and harmonize municipal conservation agreements with CFUG bylaws cleanly.',
        ],
        [
          '4. Scaling Polycentric Co-Governance Beyond Forests',
          'Apply Ostrom nested self-governance models cleanly to urban **watershed recharge boards, rural digital hubs, and micro-hydro cooperatives**.',
        ],
      ],
      conclusion:
        'Refreshing transparent accounting, leadership rotation, and nested municipal recognition sustains Nepal’s Ostrom commons heritage.',
    },
    ne: {
      title: 'एलिनोर ओस्ट्रमको बहुकेन्द्रित शासन र साझा स्रोत (CFUG/FMIS) सिद्धान्तको नेपालमा प्रयोग',
      question:
        'नेपालका सामुदायिक वन र किसान सिँचाइ प्रणाली ओस्ट्रमका सिद्धान्तका विश्व–नमुना भए पनि पछिल्लो समय अभिजात कब्जा र कर विवाद बढेको छ । ओस्ट्रम सिद्धान्तका आधारमा सुधार लेख्नुहोस् ।',
      introduction:
        'न त कठोर सरकारी नियन्त्रण न निजीकरण—स्थानीय उपभोक्ताको स्वशासनले नै साझा प्राकृतिक स्रोत दिगो जोगाउँछ भन्ने ओस्ट्रमको निष्कर्ष हो ।',
      sections: [
        [
          '१. नेपालमा देखिएका ओस्ट्रमका सिद्धान्त',
          'सामुदायिक वन (CFUG) र सिँचाइ कुलो (FMIS) मा **स्पष्ट सीमा, समानुपातिक श्रम–लाभ नियम, श्रेणीबद्ध दण्ड र स्थानीय विवाद समाधान** ले अद्वितीय सफलता दिलायो ।',
        ],
        [
          '२. आधुनिक विकृति र कर द्वन्द्व',
          'काठ बिक्रीको ठुलो आम्दानीमा टाठाबाठाको कब्जा, कमजोर लेखापरीक्षण र पालिका–वन ऐनबीचको राजस्व टकरावले सामुदायिक विश्वसनीयता घटाएको छ ।',
        ],
        [
          '३. सुशासन पुनर्स्थापना उपाय',
          'अनिवार्य **वार्षिक सामाजिक/वित्तीय लेखापरीक्षण**, नेतृत्व चक्रीय प्रणाली, गरिबी न्यूनीकरण कोष कडाइ र पालिका–वन समूह स्पष्ट समन्वय सम्झौता गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'पारदर्शी हिसाब, चक्रीय नेतृत्व र पालिकासँगको सहकार्यले नेपालको सामुदायिक साझा स्रोत व्यवस्थालाई पुनर्जीवित गर्दछ ।',
    },
    rubric: [
      ['Applied Ostrom’s boundaries, graduated sanctions, and polycentricity to Nepali CFUG/FMIS.', 'ओस्ट्रमका सीमा, श्रेणीबद्ध दण्ड र बहुकेन्द्रित सिद्धान्त CFUG/FMIS मा जोडिएको ।'],
      ['Diagnosed elite timber-fund capture and prescribed rotated leadership + municipal harmonization.', 'टाठाबाठाको कब्जा औँल्याई सामाजिक लेखापरीक्षण र नेतृत्व चक्र सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2278',
    subject: 'Comparative Public Management',
    marks: 5,
    sourceTitle: 'New Public Governance (Osborne) vs NPM in Nepali Public Services',
    sourcePath: GG_PDF,
    en: {
      title: 'New Public Governance (NPG) Co-Production vs NPM Marketization in Public Hospitals & Schools',
      question:
        'Early 1990s New Public Management (NPM) pushes to privatize or run hospitals purely on user fees widened equity exclusion. Contrast Osborne’s *New Public Governance (NPG)* co-production model for Nepal.',
      introduction:
        'Citizen co-production and cross-sector trust overcome both stiff bureaucratic monopoly and profit-driven NPM fragmentation.',
      sections: [
        [
          '1. Limits of Pure NPM Marketization',
          'NPM imported corporate KPIs, outsourcing, and user fees—sometimes turning public hospitals into revenue-chasing clinics prioritizing paid private wings over free emergency wards and hollowing long-term civil service capacity.',
        ],
        [
          '2. NPG Relational Co-Production in Nepal',
          '**New Public Governance** centers inter-organizational networks and **citizen co-production**: pairing public hospital doctors with **Municipal FCHVs, Parent-Teacher Committees (PTAs), and diaspora-funded equipment trusts** under transparent public outcomes, shared governance boards, and universal equity floors.',
        ],
      ],
      conclusion:
        'Shifting from narrow NPM user-fee metrics toward relational NPG co-production rebuilds inclusive schools and community hospitals.',
    },
    ne: {
      title: 'नयाँ सार्वजनिक शासन (NPG) सह–उत्पादन बनाम NPM बजारीकरण: अस्पताल र विद्यालय सन्दर्भ',
      question:
        'नयाँ सार्वजनिक व्यवस्थापन (NPM) को शुल्कमुखी र ठेक्कामोहले स्वास्थ्य–शिक्षा महँगो पारेको सन्दर्भमा NPG को "सह–उत्पादन" (Co-Production) मोडल कसरी उपयुक्त हुन्छ ?',
      introduction:
        'नागरिकलाई केवल उपभोक्ता होइन, सेवाको साझेदार मान्ने NPG दृष्टिकोणले सामाजिक समता र गुणस्तर सँगै दिन्छ ।',
      sections: [
        [
          '१. NPM बजारीकरणको सीमा',
          'अस्पताल र विद्यालयमा केवल नाफा/लागत सूचक लाद्दा गरिब बिरामी सेवाबाट वञ्चित हुने र जनशक्ति ठेक्काकरण बढ्ने समस्या देखियो ।',
        ],
        [
          '२. NPG सह–उत्पादन अभ्यास',
          'सरकारी सेवालाई **अभिभावक–शिक्षक सङ्घ, महिला स्वास्थ्य स्वयंसेविका र सामुदायिक कोष** सँगको साझेदारीपूर्ण सह–उत्पादन र साझा सुशासन बोर्डमार्फत जनउत्तरदायी बनाइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'नागरिक–साझेदारीयुक्त NPG मोडलले सार्वजनिक शिक्षा र स्वास्थ्यमा समता र अपनत्व पुनर्स्थापित गर्दछ ।',
    },
    rubric: [
      ['Critiqued NPM over-marketization/user-fee exclusion inside public clinics and schools.', 'NPM को नाफामुखी शुल्क विस्तारको कमजोरी औँल्याइएको ।'],
      ['Applied NPG co-production uniting public staff with PTAs, FCHVs, and civic boards.', 'PTAs/FCHVs सँगको NPG सह–उत्पादन साझेदारी सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2279',
    subject: 'Public Policy Theory',
    marks: 5,
    sourceTitle: 'Policy Sciences — Path Dependency & Punctuated Equilibrium',
    sourcePath: GG_PDF,
    en: {
      title: 'Path Dependency & Punctuated Equilibrium in Explaining Nepal’s Administrative Reform Inertia',
      question:
        'Despite dozens of Administrative Reform Commissions since 2009 BS, core ministry structures and patronage transfers persist stubbornly until sudden crises force dramatic leaps. Explain through *Path Dependency* and *Punctuated Equilibrium*.',
      introduction:
        'Institutions resist incremental efficiency reforms due to entrenched vested interests yet transform sharply during external shocks.',
      sections: [
        [
          '1. Path Dependency Lock-In',
          'Decades of centralized **Kathmandu-centric allowances, *Tippani* hierarchies, and *Samuha* guild perks** create self-reinforcing "increasing returns" for insiders—making radical ministry downsizing politically costly inside stable periods.',
        ],
        [
          '2. Punctuated Equilibrium Moments (*2046, 2062/63, 2072 Earthquake & COVID-19*)',
          'As Baumgartner & Jones explain, long policy stasis ends abruptly during **systemic shocks** (*1990 restoration, 2015 Constitution, 2015 Earthquake, COVID digital push*) that break policy monopolies. Reformers must prepare **shovel-ready legal drafts beforehand** to seize rare windows cleanly.',
        ],
      ],
      conclusion:
        'Understanding path dependency prevents reform cynicism while preparing pre-vetted restructuring blueprints ahead of crisis windows.',
    },
    ne: {
      title: 'पाथ डिपेन्डेन्सी र पङ्क्चुएटेड इक्विलिब्रियम सिद्धान्त: नेपालको प्रशासनिक सुधार जडताको व्याख्या',
      question:
        '२००९ सालदेखि बनेका दर्जनौँ सुधार आयोगका प्रतिवेदन थन्किनु तर ठूला राजनीतिक वा विपद् झट्कामा अचानक ठूलो परिवर्तन आउनुलाई यी दुई नीति सिद्धान्तले कसरी व्याख्या गर्छन् ?',
      introduction:
        'प्रशासनिक संस्थाहरू सामान्य समयमा स्वार्थ–जालोका कारण यथास्थितिमा अडिए पनि सङ्कटको क्षणमा तीव्र रूपान्तरण हुन्छन् ।',
      sections: [
        [
          '१. पाथ डिपेन्डेन्सी जडता',
          'काठमाडौँकेन्द्रित भत्ता, सेवा–समूहको सञ्जाल र टिप्पणी संस्कृतिले निहित स्वार्थ सिर्जना गरी सामान्य समयमा संरचनात्मक कटौती रोक्दछ ।',
        ],
        [
          '२. पङ्क्चुएटेड इक्विलिब्रियम (झट्कापूर्ण रूपान्तरण)',
          '२०४६, २०७२ को संविधान, भूकम्प र कोभिड जस्ता **बाह्य झट्काले पुरानो एकाधिकार भत्काई** डिजिटल र सङ्घीय छलाङ मारे; अतः सुधारवादीले सङ्कट आउनुअघि नै मस्यौदा तयार राख्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'पाथ डिपेन्डेन्सी बुझेर पूर्वतयार सुधार खाका राख्नाले अवसरको क्षणमा ठोस प्रशासनिक रूपान्तरण सम्भव हुन्छ ।',
    },
    rubric: [
      ['Linked bureaucratic guild perks and central inertia to Path Dependency lock-in.', 'केन्द्रीय सुविधा र सेवा–समूह जडतालाई पाथ डिपेन्डेन्सीसँग जोडिएको ।'],
      ['Used major political/disaster shocks to illustrate Punctuated Equilibrium windows.', '२०७२ संविधान/भूकम्प/कोभिड झट्काबाट पङ्क्चुएटेड इक्विलिब्रियम देखाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2280',
    subject: 'Public Policy & Agenda Setting',
    marks: 10,
    sourceTitle: 'John Kingdon — Multiple Streams Framework (MSF) & RTI 2064',
    sourcePath: RTI_PDF,
    en: {
      title: 'John Kingdon’s Multiple Streams Framework Applied to Nepal’s RTI Act 2064 & Major Policy Shifts',
      question:
        'Why did transparency activists campaign for a decade without progress before the Right to Information (RTI) Act suddenly passed cleanly in 2064 BS? Apply John Kingdon’s *Multiple Streams Framework* to policy change in Nepal.',
      introduction:
        'Good ideas rarely become Nepali law on merit alone; they require synchronized convergence across problems, feasible bills, and political windows.',
      sections: [
        [
          '1. Three Independent Streams in Kingdon’s Model',
          'Policy change occurs only when a **Problem Stream** (salient crises/audit scandals), **Policy Stream** (technically vetted draft bills by experts/CSOs), and **Politics Stream** (cabinet turnover, coalition mood, public mobilization) flow concurrently.',
        ],
        [
          '2. Coupling the Streams: Nepal’s 2064 RTI Milestone',
          'For years, secretive governance was flagged (Problem) and journalists drafted model RTI bills (Policy)—yet palace/bureaucratic resistance stalled them until **the 2062/63 democratic restoration (Politics Stream)** opened a brief **Policy Window**, coupled swiftly by dedicated CSO/parliamentary **Policy Entrepreneurs**.',
        ],
        [
          '3. Why Uncoupled Policies Fail Today',
          'Drafts like Whistleblower Protection or Federal Civil Service Bills stall whenever polished policy drafts exist without synchronized cabinet coalition consensus—or when political urgency hits without technically vetted drafting.',
        ],
        [
          '4. Lesson for Section Officers & Policy Analysts',
          'Keep rigorous, fiscally costed **"ready-on-the-shelf" draft bills and briefs** prepared proactively so administrators seize narrow parliamentary windows cleanly.',
        ],
      ],
      conclusion:
        'Synchronizing problem evidence, costed technical drafts, and Policy Entrepreneurship opens durable reform windows across Nepal’s ministries.',
    },
    ne: {
      title: 'जोन किङ्गडनको बहु–धारा सिद्धान्त (Multiple Streams) र नेपालको सूचनाको हक ऐन २०६४',
      question:
        'वर्षौँसम्म अड्किएको सूचनाको हक सम्बन्धी ऐन २०६४ अचानक कसरी पारित भयो ? जोन किङ्गडनको *Multiple Streams Framework* का आधारमा नेपालमा नीति निर्माण व्याख्या गर्नुहोस् ।',
      introduction:
        'कुनै पनि नीति उत्कृष्ट हुँदैमा कानुन बन्दैन; समस्या, प्राविधिक मस्यौदा र राजनीतिक अनुकूलताको त्रिवेणी एकैसाथ खुल्नुपर्दछ ।',
      sections: [
        [
          '१. किङ्गडनका तीन स्वतन्त्र धारा',
          '**समस्या धारा (Problem)**, विज्ञहरूले तयार पारेको **नीति मस्यौदा धारा (Policy)** र सरकार/आन्दोलनको **राजनीतिक धारा (Politics)** मिल्दा मात्र **नीति झ्याल (Policy Window)** खुल्दछ ।',
        ],
        [
          '२. २०६४ को सूचनाको हक ऐनमा धारा मिलन',
          'गोपनीयताको समस्या र पत्रकार महासङ्घको तयार मस्यौदा (Policy) पहिलेदेखि नै थियो; २०६२/६३ को **लोकतान्त्रिक परिवर्तन (Politics)** आएलगत्तै **नीति उद्यमी (Entrepreneurs)** ले तीनै धारा जोडेर ऐन पास गराए ।',
        ],
        [
          '३. आजका अड्किएका विधेयकबाट पाठ',
          'नीति विश्लेषक र अधिकृतले सधैँ वित्तीय मूल्याङ्कनसहित **तयार मस्यौदा (Ready-to-Launch Brief)** दराजमा तयार राख्नुपर्दछ ताकि राजनीतिक अवसर मिल्नासाथ कार्यान्वयन होस् ।',
        ],
      ],
      conclusion:
        'समस्या, तयार प्राविधिक विकल्प र राजनीतिक अवसर जोड्ने नीति उद्यमशीलताले नै सुधारलाई कानुनमा बदल्दछ ।',
    },
    rubric: [
      ['Mapped Problem, Policy, Politics streams, Policy Window, and Entrepreneurs onto 2064 RTI.', 'तीन धारा, नीति झ्याल र उद्यमीलाई २०६४ को सूचना हक ऐनमा जोडिएको ।'],
      ['Explained stalled Nepali bills via uncoupled streams and prescribed ready costed briefs.', 'असमन्वित धाराका कारण विधेयक अड्किने र पूर्वतयार मस्यौदा आवश्यक रहेको लेखिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2281',
    subject: 'Decision-Making & Turf Politics',
    marks: 5,
    sourceTitle: 'Graham Allison — Bureaucratic Politics Model',
    sourcePath: GG_PDF,
    en: {
      title: 'Graham Allison’s Bureaucratic Politics Model ("Where You Stand Depends on Where You Sit")',
      question:
        'Inter-ministerial committees on hydropower forest clearances, foreign exchange, or federal civil service frequently deadlock not over national interest, but ministerial turf wars. Explain via Graham Allison’s *Bureaucratic Politics Model*.',
      introduction:
        'Public decisions are often pulled and hauled compromises among competing ministerial factions rather than single-mind rational choices.',
      sections: [
        [
          '1. Parochial Departmental Lenses in Singha Durbar',
          'Per **Allison’s Model III**, officials defend their ministry’s prestige and budget: **Forest Ministry** blocks transmission easements; **Energy** demands fast overrides; **Finance** rejects long-term grants; **Home** opposes CDO devolution—each sincerely equating departmental turf with national interest.',
        ],
        [
          '2. Breaking Turf Deadlocks Administratively',
          'Counter pulling-and-hauling via an empowered **OPMCM Delivery/Cabinet Sub-Committee** enforcing binding **15-day inter-ministerial deadlock arbitration**, joint performance KPIs tying Energy+Forest secretaries together on national priority projects, and transparent evidence tables.',
        ],
      ],
      conclusion:
        'Shared inter-ministerial KPIs and brisk OPMCM arbitration overcome departmental turf silos inside Singha Durbar.',
    },
    ne: {
      title: 'ग्राहम एलिसनको नोकरशाही राजनीति मोडेल र सिंहदरबारका अन्तर–मन्त्रालय क्षेत्राधिकार द्वन्द्व',
      question:
        '"तपाईं जहाँ बस्नुहुन्छ, त्यहीँबाट अडान तय हुन्छ" भन्ने ग्राहम एलिसनको सिद्धान्तले नेपालका मन्त्रालयबीचको वन, ऊर्जा र अर्थ टकराव कसरी व्याख्या गर्छ ? समाधान लेख्नुहोस् ।',
      introduction:
        'सरकारी निर्णयहरू सधैँ एकल तार्किक विश्लेषणबाट होइन, प्रतिस्पर्धी मन्त्रालयहरूबीचको शक्ति–तानितानी र सम्झौताबाट निस्कन्छन् ।',
      sections: [
        [
          '१. विभागीय स्वार्थ र टकराव',
          'वन मन्त्रालयले रूख कटान रोक्ने, ऊर्जाले छिटो अनुमति खोज्ने, अर्थले बजेट रोक्ने र गृहले प्रजिअ अधिकार नछोड्ने प्रवृत्ति एलिसनको मोडेल–III को जीवन्त उदाहरण हो ।',
        ],
        [
          '२. टकराव फुकाउने उपाय',
          'राष्ट्रिय प्राथमिकतामा ऊर्जा–वन सचिवको **संयुक्त कार्यसम्पादन सूचक (Joint KPI)** राख्ने र प्रधानमन्त्री कार्यालयबाट **१५ दिने बाध्यकारी विवाद मध्यस्थता** गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'साझा अन्तर–निकाय KPI र प्रधानमन्त्री कार्यालयको समयबद्ध मध्यस्थताले मन्त्रालयगत टकराव अन्त्य गर्दछ ।',
    },
    rubric: [
      ['Applied Allison Model III pulling-and-hauling across Forest, Energy, MoF, and Home ministries.', 'वन, ऊर्जा, अर्थ र गृहको क्षेत्राधिकार टकरावमा एलिसन मोडेल–III लागू गरिएको ।'],
      ['Proposed shared cross-ministry KPIs and 15-day OPMCM arbitration deadlines.', 'संयुक्त KPI र १५ दिने प्रधानमन्त्री कार्यालय मध्यस्थता सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2282',
    subject: 'Development Administration Theory',
    marks: 10,
    sourceTitle: 'Fred Riggs — Prismatic-Sala Model & Nepalese Administration',
    sourcePath: GG_PDF,
    en: {
      title: 'Fred Riggs’ *Prismatic-Sala* Model: Formalism, Overlapping & Nepotism in Nepali Bureaucracy',
      question:
        'Fred Riggs observed that transitional developing bureaucracies mimic Western laws on paper yet operate via informal family/patronage norms underneath. Critically diagnose Nepal’s public administration using Riggs’ *Prismatic-Sala* traits.',
      introduction:
        'Riggs’ ecological theory explains why importing sophisticated Western administrative statutes alone fails to alter field behavior in Nepal.',
      sections: [
        [
          '1. Formalism (*Aacharan ra Kanun ma Antar*)',
          'Nepal boasts progressive Citizen Charters, Good Governance clauses, and digital procurement rules—yet everyday reality hinges on informal **connections (*Chinha-Jani*)**, verbal boss favors, and discretionary file hoarding (**high Formalism**).',
        ],
        [
          '2. Heterogeneity & Poly-Normativism',
          'Modern Weberian computer portals coexist uneasily alongside feudal patron–client *Chakari* expectations, caste hierarchies, and partisan loyalty—forcing clerks to juggle conflicting traditional and statutory norms simultaneously.',
        ],
        [
          '3. Overlapping & *Sala* Nepotism (*Afno Manche*)',
          'Administrative roles overlap with political party wings and trade-union *Bhratris*, steering transfers, contracts, and *Karar* jobs toward **clan, regional, and party circles (*Clects*)** rather than neutral merit.',
        ],
        [
          '4. Moving Toward *Diffracted* Integrity',
          'Close the **Formalism gap** not by writing thicker manuals, but via **end-to-end automated queues (Nagarik App/e-GP)** stripping manual *Hakim* discretion, transparent KPI-tied transfers, and merit-protected accountability.',
        ],
      ],
      conclusion:
        'Automating discretionary checkpoints and enforcing merit rules shrink Nepal’s *Prismatic* formalism gap toward transparent modern governance.',
    },
    ne: {
      title: 'फ्रेड रिग्सको प्रिज्म्याटिक–साला (Prismatic-Sala) मोडेल र नेपाली प्रशासनको विश्लेषण',
      question:
        'कागजमा आधुनिक कानुन भए पनि व्यवहारमा नातावाद, चाकरी र दोहोरो मापदण्ड चल्ने संक्रमणकालीन प्रशासनलाई फ्रेड रिग्सको *प्रिज्म्याटिक–साला* विशेषताका आधारमा विश्लेषण गर्नुहोस् ।',
      introduction:
        'नेपालको प्रशासनिक यथार्थ बुझ्न रिग्सको पर्यावरणीय सिद्धान्तले कानुन र व्यवहारबीचको खाडल सटीक रूपमा उजागर गर्दछ ।',
      sections: [
        [
          '१. औपचारिकतावाद (Formalism)',
          'सुशासन ऐन र नागरिक बडापत्र जति सुन्दर भए पनि व्यवहारमा **चिनजान, सोर्सफोर्स र तजबिजी फाइल अड्काउने** प्रवृत्ति उच्च औपचारिकतावाद हो ।',
        ],
        [
          '२. विषमता (Heterogeneity) र बहु–मान्यतावाद',
          'डिजिटल सफ्टवेयरसँगै पुरानो चाकरी, जातीय र दलीय बफादारी एकैसाथ चल्दा कर्मचारीमा दोहोरो नैतिक द्वन्द्व देखिन्छ ।',
        ],
        [
          '३. दोहोरोपन (Overlapping) र साला–आफ्नो मान्छे संस्कृति',
          'पदीय कर्तव्यमा दलीय युनियन र "आफ्नो मान्छे" (Clects) हाबी हुँदा सरुवा, करार र ठेक्कामा योग्यता मिचिन्छ ।',
        ],
        [
          '४. आधुनिक (Diffracted) प्रशासनतर्फ सुधार',
          'थप कागजी नियम होइन, **मानवीय तजबिज हटाउने पूर्ण डिजिटल प्रणाली (नागरिक एप/e-GP)** र वस्तुनिष्ठ सरुवाले मात्र औपचारिकतावाद घटाउँछ ।',
        ],
      ],
      conclusion:
        'स्वचालित डिजिटल सेवा र कडा योग्यता प्रणालीले प्रिज्म्याटिक विकृति हटाई आधुनिक उत्तरदायी प्रशासन निर्माण गर्दछ ।',
    },
    rubric: [
      ['Mapped Formalism, Heterogeneity, Overlapping, and Clects/Afno Manche directly to Nepal.', 'औपचारिकतावाद, विषमता, दोहोरोपन र साला/आफ्नो मान्छे नेपालमा विश्लेषण गरिएको ।'],
      ['Prescribed discretion-stripping automation and objective merit rules over thicker manuals.', 'कागजी नियमभन्दा डिजिटल स्वचालन र योग्यता प्रणाली सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2283',
    subject: 'Citizen Choice & Service Quality',
    marks: 5,
    sourceTitle: 'Albert Hirschman — Exit, Voice, and Loyalty Theory',
    sourcePath: GG_PDF,
    en: {
      title: 'Hirschman’s "Exit, Voice, and Loyalty" Applied to Citizens Abandoning Public Schools & Hospitals',
      question:
        'As middle-class Nepalese families abandon community schools and government hospitals for costly private clinics—and youth leave the country altogether—diagnose public institution decay via Albert Hirschman’s *Exit, Voice, and Loyalty* model.',
      introduction:
        'When articulate middle-class citizens quietly exit public institutions rather than demanding reform, the state’s remaining poor lose their loudest advocates.',
      sections: [
        [
          '1. Silent Middle-Class Exit Weakens Civic Voice',
          'Per **Hirschman**, families dissatisfied with absentee public teachers choose private-school **Exit**; citizens fed up with youth unemployment choose foreign-migration **Exit**. Removing middle-class pressure leaves rural/Dalit households with weak political leverage (*Voice*), accelerating public-school decay.',
        ],
        [
          '2. Rebuilding High-Impact Voice & Shared Loyalty',
          'Mandate **children of elected officials and salaried public officers** to enroll in public schools or incentivize elite buy-in via excellence; install **binding municipal Gunaso SLAs** rewarding civic **Voice** directly with measurable fixes.',
        ],
      ],
      conclusion:
        'Amplifying responsive citizen Voice and anchoring public-official buy-in stops mass Exit from hollowing out Nepal’s public commons.',
    },
    ne: {
      title: 'अल्बर्ट हर्सम्यानको "Exit, Voice, and Loyalty" सिद्धान्त: सामुदायिक विद्यालय र देश पलायन',
      question:
        'मध्यम वर्गले सरकारी विद्यालय/अस्पताल छोडेर निजीमा जानु र युवाले देशै छोड्नुलाई हर्सम्यानको सिद्धान्तका आधारमा विश्लेषण गरी सार्वजनिक संस्था सुधार्ने उपाय लेख्नुहोस् ।',
      introduction:
        'सचेत वर्गले सुधारका लागि आवाज उठाउनुको सट्टा प्रणालीबाट बाहिरिने (Exit) बाटो रोज्दा सार्वजनिक संस्था अझै कमजोर बन्दछन् ।',
      sections: [
        [
          '१. मध्यम वर्गको Exit ले Voice कमजोर पार्नु',
          'शिक्षक–कर्मचारी र सक्षम अभिभावक निजी विद्यालय र विदेश पलायन (**Exit**) तर्फ लाग्दा सामुदायिक विद्यालयमा दबाब (**Voice**) घटेर गरिबका बालबालिका मर्कामा पर्छन् ।',
        ],
        [
          '२. आवाज (Voice) सुदृढीकरण र सार्वजनिक अपनत्व',
          'जनप्रतिनिधि र सरकारी तलबीका सन्तान सामुदायिक विद्यालयमा पढाउने नीति, उत्कृष्ट विद्यालय मोडेल र नागरिक गुनासोको समयबद्ध सुनुवाइले **Voice र Loyalty** जगाउँछ ।',
        ],
      ],
      conclusion:
        'गुनासोको सार्थक सुनुवाइ र सार्वजनिक अपनत्वले मूक पलायन रोकी सरकारी सेवालाई गुणस्तरीय बनाउँछ ।',
    },
    rubric: [
      ['Showed how private/migration Exit strips vocal middle-class accountability from public services.', 'निजी/वैदेशिक Exit ले सार्वजनिक दबाब (Voice) कमजोर पारेको स्पष्ट पारिएको ।'],
      ['Proposed binding feedback Voice SLAs and civil-servant/elected buy-in incentives.', 'प्रभावकारी गुनासो सुनुवाइ र सार्वजनिक विद्यालय अपनत्व उपाय लेखिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2284',
    subject: 'Administrative Accountability',
    marks: 5,
    sourceTitle: 'Christopher Hood — Blame Game & Good Governance Act 2064',
    sourcePath: GG_PDF,
    en: {
      title: 'Christopher Hood’s "Blame Avoidance" vs Proactive Accountability Among Senior Nepali Bureaucrats',
      question:
        'Facing unpredictable CIAA scrutiny, parliamentary committees, and media trials, senior Nepali officers increasingly master "blame avoidance"—forming 20-member committees or returning files endlessly without deciding. Analyze fixes.',
      introduction:
        'Fear of personal punishment breeds defensive file-pushing that paralyzes capital spending even more severely than budget shortages.',
      sections: [
        [
          '1. Three Blame-Avoidance Tactics in Ministries',
          'Per **Christopher Hood**, officers deploy: **Agency Strategies** (passing thorny decisions onto endless inter-ministerial committees or Cabinet), **Policy Strategies** (over-specifying rigid boilerplate rules avoiding judgment), and **Presentational Strategies** (burying failure inside optimistic annual progress percentages).',
        ],
        [
          '2. Moving From Defensive Paralysis to Honest Accountability',
          'Distinguish clearly in law between **good-faith commercial/technical risk errors** and **personal corrupt gain (*Baddaniyat*)**; publish pre-cleared Cabinet delegation templates; and reward decisive, transparent problem-solvers in *KaSaMu* evaluations.',
        ],
      ],
      conclusion:
        'Legal protection for bona-fide decisions paired with anti-committee dilution ends defensive blame-shifting inside Singha Durbar.',
    },
    ne: {
      title: 'क्रिस्टोफर हुडको "दोष पन्छाउने रणनीति" (Blame Avoidance) र नेपाली प्रशासकको निर्णयहीनता',
      question:
        'अख्तियार र संसदीय समितिको डरले हाकिमहरूले २०–सदस्यीय समिति बनाउने वा फाइल घुमाइरहने "दोष पन्छाउने" प्रवृत्ति किन बढ्यो ? समाधान लेख्नुहोस् ।',
      introduction:
        'असल नियतको निर्णयमा कानुनी सुरक्षा नहुँदा प्रशासकहरूले जोखिम मोल्नुको सट्टा समिति बनाएर जिम्मेवारी छर्ने प्रवृत्ति बढेको छ ।',
      sections: [
        [
          '१. दोष पन्छाउने तीन प्रशासनिक शैली',
          'कठिन निर्णय **मन्त्रिपरिषद् वा विशाल समितिमा पन्छाउने** (Agency), तजबिज छल्न अत्यधिक कठोर कार्यविधि थप्ने (Policy) र आकर्षक प्रतिशत देखाई असफलता लुकाउने (Presentational) गरिन्छ ।',
        ],
        [
          '२. सद्भावपूर्ण निर्णय संरक्षण सुधार',
          'कानुनमै **बदनियतपूर्ण भ्रष्टाचार र असल नियतको प्रशासनिक त्रुटि** स्पष्ट छुट्याई इमानदार निर्णयकर्तालाई संरक्षण गर्ने र समयबद्ध एकल जिम्मेवारी तोक्ने व्यवस्था गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'असल नियतको कानुनी संरक्षणले रक्षात्मक फाइल–घुमाइ रोकी साहसी र परिणाममुखी प्रशासन जगाउँछ ।',
    },
    rubric: [
      ['Applied Hood’s Agency, Policy, and Presentational blame-avoidance strategies to ministries.', 'हुडका तीन दोष–पन्छाउने रणनीति मन्त्रालयको निर्णयहीनतामा जोडिएको ।'],
      ['Differentiated bona-fide administrative judgment from mala fide corruption cleanly.', 'असल नियतको निर्णय र बदनियतपूर्ण भ्रष्टाचार छुट्याउने कानुनी सुधार लेखिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2285',
    subject: 'Inter-Agency Coordination',
    marks: 5,
    sourceTitle: 'Whole-of-Government Reforms & Good Governance Act',
    sourcePath: GG_PDF,
    en: {
      title: '"Whole-of-Government" & Joined-Up Administration Ending Ministerial Silos',
      question:
        'Tourism, agri-exports, and highway safety stall across Nepal because Tourism, Agriculture, Industry, Physical Infrastructure, and Home work inside isolated verticals. Design a "Whole-of-Government" joined-up architecture.',
      introduction:
        'Citizens experience problems horizontally (a dusty road blocking hotel tourists), whereas bureaucracy splits solutions narrowly by ministerial silo.',
      sections: [
        [
          '1. Siloed Budgeting & Fragmented Authority',
          'Each ministry guards its separate Red Book lines, IT databases (*Malpot* isolated from *Napi* and municipalities), and non-communicating inspection teams—causing duplicate surveys and contradictory permits for entrepreneurs.',
        ],
        [
          '2. Joined-Up Instruments for Nepal',
          'Adopt **cross-cutting Outcome Budgets** pooling Tourism + Transport + Culture for heritage circuits; deploy an **OPMCM Delivery Unit** clearing multi-ministry hurdles quarterly; and mandate **National Data Exchange Layer (NDX)** integration uniting registries seamlessly.',
        ],
      ],
      conclusion:
        'Shared outcome budgets, OPMCM Delivery Units, and unified data exchange replace fragmented ministry silos with cohesive state action.',
    },
    ne: {
      title: 'सिलाे–तन्त्र अन्त्य गर्न "समग्र सरकार" (Whole-of-Government) र एकीकृत प्रशासन',
      question:
        'पर्यटन, कृषि निर्यात र सडक सुरक्षाजस्ता विषय अलग–अलग मन्त्रालयको घेरामा अड्किएर अलपत्र पर्ने गरेका छन् । "समग्र सरकार" अवधारणा कसरी लागू गर्ने ?',
      introduction:
        'नागरिकको समस्या बहु–क्षेत्रीय हुन्छ तर मन्त्रालयहरू आ–आफ्नै बजेट र प्रणालीको कोठामा थुनिँदा सेवा खण्डित हुन्छ ।',
      sections: [
        [
          '१. मन्त्रालयगत सिलो र अलग डेटाबेस',
          'अलग–अलग रातो किताब शीर्षक र मालपोत, नापी, कर तथा पालिकाबीच डेटाबेस नजोडिँदा व्यवसायी र नागरिक दोहोरो सास्तीमा छन् ।',
        ],
        [
          '२. एकीकृत सरकारका औजार',
          'पर्यटन–सडक–सम्पदा जोड्ने **साझा परिणाममुखी बजेट**, प्रधानमन्त्री कार्यालयको **डेलिभरी युनिट** र **राष्ट्रिय डेटा एक्सचेन्ज (NDX)** मार्फत सबै प्रणाली अन्तर–आबद्ध गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'साझा परिणाम बजेट र डेटा अन्तर–आबद्धताले टुक्रिएका मन्त्रालयलाई एउटै नतिजामुखी संयन्त्रमा बदल्दछन् ।',
    },
    rubric: [
      ['Diagnosed vertical Red Book silos and disconnected Land/Survey/Tax databases.', 'मन्त्रालयगत बजेट सिलो र असम्बन्धित डेटाबेस समस्या औँल्याइएको ।'],
      ['Proposed cross-ministry Outcome Budgets, OPMCM Delivery Units, and NDX interoperability.', 'साझा परिणाम बजेट, डेलिभरी युनिट र NDX अन्तर–आबद्धता सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2286',
    subject: 'Administrative Processes & BPR',
    marks: 5,
    sourceTitle: 'Good Governance Act Sec. 18 & Business Process Re-engineering',
    sourcePath: GG_PDF,
    en: {
      title: 'Span of Control vs Organizational Flatness: Pruning Multi-Tier File Sign-Off Chains',
      question:
        'A routine subsidy release or travel file inside Nepali ministries climbs through seven desks—*Kharidar → Subba → Section Officer → Under-Secretary → Joint-Secretary → Secretary → Minister*—adding weeks of delay without adding analytical value. Propose Structural Delayering.',
      introduction:
        'Vertical file-climbing diffuses accountability: when ten hands sign a *Tippani*, nobody truly owns the decision.',
      sections: [
        [
          '1. Pathology of Tall Hierarchies & Diluted Accountability',
          'Excessive vertical tiers force senior Joint-Secretaries into signing trivial petty extensions (*Nimitta/Bida*) while turning young **Section Officers** into passive typists rather than decision owners—violating optimal **Span of Control**.',
        ],
        [
          '2. 3-Layer Delayering & Matrix Desk Empowerment',
          'Conduct **Business Process Re-engineering (BPR)** enforcing a **"Maximum 3-Touch Rule"** (*Initiating Officer → Reviewing Desk → Deciding Authority*) via **GIOMS**, elevate Section Officers to authentic frontline **Case Owners** with financial thresholds, and reserve Secretaries strictly for national policy and inter-tier diplomacy.',
        ],
      ],
      conclusion:
        'A 3-touch GIOMS workflow and empowered Section Officer case ownership halve turnaround delays while sharpening accountability.',
    },
    ne: {
      title: 'नियन्त्रणको दायरा र तह घटाउने (Delayering): सात–तहको फाइल हस्ताक्षर शृङ्खला कटौती',
      question:
        'सामान्य टिप्पणी निर्णयका लागि फाइल ७ ओटा टेबल चढ्नुपर्दा हप्तौँ ढिला हुने र जिम्मेवारी कसैको नहुने समस्या छ । तह घटाउने प्रशासनिक सुधार लेख्नुहोस् ।',
      introduction:
        'धेरै तहमा हस्ताक्षर गराउनुले गुणस्तर होइन, ढिलासुस्ती र "सबैको सही तर कसैको जिम्मा नहुने" विकृति जन्माउँछ ।',
      sections: [
        [
          '१. अग्लो पदानुक्रमको दोष',
          'अधिकृतदेखि मन्त्रीसम्म फाइल घुम्दा सहसचिव/सचिवहरू स–साना प्रशासनिक काममा अल्झन्छन् र अधिकृतको निर्णय क्षमता खुम्चिन्छ ।',
        ],
        [
          '२. अधिकतम "३–टेबल" र सशक्त अधिकृत मोडल',
          'BPR मार्फत **अधिकतम ३ तह (सुरुवातकर्ता → पुनरावलोकनकर्ता → निर्णयकर्ता)** सीमा GIOMS मा लागू गरी अधिकृतलाई स्पष्ट अधिकार र बजेट सीमासहितको **केस ओनर** बनाइनुपर्दछ ।',
        ],
      ],
      conclusion:
        '३–तह डिजिटल कार्यप्रवाह र अधिकृत सशक्तीकरणले सेवा छिटो र जबाफदेही बनाउँछन् ।',
    },
    rubric: [
      ['Critiqued 7-desk Tippani escalation diluting accountability and wasting senior time.', '७–तह फाइल प्रक्रियाले ढिलाइ र उत्तरदायित्व शून्यता निम्त्याएको स्पष्ट पारिएको ।'],
      ['Mandated a GIOMS Maximum-3-Touch workflow with empowered Section Officer Case Owners.', 'GIOMS ३–तह नियम र अधिकृतलाई केस–ओनर अधिकार सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2287',
    subject: 'Civil Service Cadre Reform',
    marks: 10,
    sourceTitle: 'Civil Service Act 2049 & Administrative Reform Reports',
    sourcePath: CS_PDF,
    en: {
      title: 'Civil Service Lateral Mobility vs Rigid Service-Group (*Sewa-Samuha*) Walls',
      question:
        'Nepal’s Civil Service Act 2049 locks officers permanently inside narrow silos—Administration, Revenue, Foreign, Engineering, Agriculture, Education—producing "generalist monopolies" at Secretary level and stagnant morale among technical specialists. Propose structural cadre reform.',
      introduction:
        'Modern public governance needs cross-pollinated policy leaders who combine deep domain mastery with broad executive management.',
      sections: [
        [
          '1. Dysfunctions of Rigid *Sewa-Samuha* Compartments',
          'Rigid entry silos bar experienced engineers, doctors, and IT officers from leading major infrastructure/digital ministries dominated by **Nepal Administration Service generalists**—while locking tax/revenue clerks inside narrow promotions untouched by broader civic experience.',
        ],
        [
          '2. Senior Executive Service (SES) Pool Opening Top Leadership',
          'Replace generalist Secretary capture by creating a competitive, **cross-cadre Senior Executive Service (SES)** at Joint-Secretary/Secretary tiers—allowing qualified Administration, Engineering, Health, Agri, and Law officers meeting leadership benchmarks to compete equally for Ministry Secretaryships.',
        ],
        [
          '3. Structured Mid-Career Rotational Cross-Postings & Domain Clusters',
          'Group overlapping ministries into **four specialist policy clusters** (Economic/Fiscal, Infrastructure/Tech, Social/Health, Rule-of-Law/Admin) with mandatory **2-year field/municipal rotational stints** for rising policy officers.',
        ],
        [
          '4. Controlled External Specialist Lateral Entry',
          'Open 5–10% fixed-term specialist slots in AI, cyber defense, actuarial finance, and climate science vetted strictly through **PSC merit competitions**—preventing partisan spoils.',
        ],
      ],
      conclusion:
        'A merit-based cross-cadre Senior Executive Service and PSC-vetted specialist tracks harmonize domain expertise with executive leadership.',
    },
    ne: {
      title: 'निजामती सेवामा सेवा–समूह (Sewa-Samuha) को कडा पर्खाल बनाम अन्तर–सेवा गतिशीलता सुधार',
      question:
        'सेवा–समूहको कठोर विभाजनले प्राविधिक विशेषज्ञको सचिव/प्रमुख बन्ने बाटो रोक्दा र प्रशासन समूहको एकाधिकार बढ्दा देखिएको निराशा कसरी सुधार गर्ने ?',
      introduction:
        'आधुनिक शासनमा सामान्यज्ञ (Generalist) र विशेषज्ञ (Specialist) दुवैको सन्तुलित संयोजनबिना जटिल विकास र प्रविधि नीति सफल हुँदैन ।',
      sections: [
        [
          '१. कठोर सेवा–समूह पर्खालका समस्या',
          'इन्जिनियर, चिकित्सक र IT विज्ञहरू प्राविधिक मन्त्रालयको शीर्ष नीतिगत नेतृत्वबाट वञ्चित हुँदा तथा सेवा–समूहबीच सरुवा नहुँदा संकीर्णता र मनोबल ह्रास बढेको छ ।',
        ],
        [
          '२. क्रस–क्याडर वरिष्ठ कार्यकारी सेवा (SES) निर्माण',
          'सहसचिव/सचिव तहमा सबै सेवाका योग्य र नेतृत्व–सक्षम अधिकृतले खुला प्रतिस्पर्धा गर्न पाउने **Senior Executive Service (SES)** गठन गरिनुपर्दछ ।',
        ],
        [
          '३. नीतिगत क्लस्टर र फिल्ड रोटेसन',
          'आर्थिक, पूर्वाधार–प्रविधि, सामाजिक र कानुनी गरी चार क्लस्टर बनाई अनिवार्य स्थानीय/फिल्ड अनुभवपछि मात्र नीतिगत पदमा पठाउने ।',
        ],
        [
          '४. लोक सेवा आयोगबाट नियन्त्रित बाह्य विज्ञ प्रवेश',
          'AI, साइबर र जलवायु वित्तजस्ता क्षेत्रमा लोक सेवा आयोगकै कडा परीक्षाबाट सीमित अवधिका विज्ञ भित्र्याउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'SES प्रतिस्पर्धा र लोक सेवा नियन्त्रित विशेषज्ञ प्रवेशले सामान्यज्ञ–विशेषज्ञ द्वन्द्व अन्त्य गरी क्षमतावान् नेतृत्व दिन्छ ।',
    },
    rubric: [
      ['Critiqued generalist monopolies vs isolated specialist dead-ends across 2049 Act groups.', 'प्रशासन एकाधिकार र प्राविधिक विशेषज्ञको अवरुद्ध वृत्ति पथ स्पष्ट पारिएको ।'],
      ['Proposed a cross-cadre Senior Executive Service (SES), 4 policy clusters, and PSC specialist tracks.', 'क्रस–क्याडर SES, चार क्लस्टर र लोक सेवा विज्ञ प्रवेश सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2288',
    subject: 'Anti-Corruption & Ethics Governance',
    marks: 5,
    sourceTitle: 'Civil Service Bill Debates & UNCAC Integrity Standards',
    sourcePath: CORR_PDF,
    en: {
      title: 'Mandatory Pre-Retirement "Cooling-Off Periods" Preventing Revolving-Door Capture',
      question:
        'Senior regulators, procurement chiefs, and diplomatic officials in Nepal frequently step straight from retirement on Friday into lucrative consultancy or executive board roles at regulated banks, hydro firms, or telecoms on Monday. Justify a 2-year Cooling-Off Period.',
      introduction:
        'Unregulated post-retirement "revolving doors" tempt regulators to grant soft favors during their final years in public office.',
      sections: [
        [
          '1. Conflict-of-Interest Risks of Instant Revolving Doors',
          'When NRB supervisors, NTA telecom regulators, tax commissioners, or ministry secretaries jump straight into regulated private boards or constitutional posts immediately after retirement, **deferred bribery** and **privileged insider regulatory arbitrage** flourish silently.',
        ],
        [
          '2. Calibrated Statutory Cooling-Off Framework',
          'Enact a balanced **2-year Cooling-Off Period** in the Federal Civil Service Act barring retiring Gazetted I / Special-Class officers from joining firms they directly licensed, audited, or contracted—while allowing **academic teaching, public research, and unrelated pro-bono work** cleanly.',
        ],
      ],
      conclusion:
        'Targeted 2-year post-employment cooling-off restrictions sever deferred patronage without penalizing legitimate retirement academics.',
    },
    ne: {
      title: 'अवकाशपछिको अनिवार्य "कुलिङ–अफ अवधि" (Cooling-Off Period) र रिभल्भिङ डोर स्वार्थ नियन्त्रण',
      question:
        'नियामक निकाय, भन्सार वा खरिदका उच्च अधिकारी अवकाशलगत्तै आफूले नियमन गरेका निजी बैङ्क, हाइड्रो वा कन्सल्टेन्सीमा नियुक्त हुने विकृति रोक्न २–वर्षे कुलिङ–अफ अवधिको औचित्य लेख्नुहोस् ।',
      introduction:
        'पदमा छँदा भविष्यको निजी जागिर पक्का गर्न कानुन खुकुलो पारिदिने "विलम्बित भ्रष्टाचार" रोक्न कुलिङ–अफ अवधि विश्वव्यापी सुशासन मानक हो ।',
      sections: [
        [
          '१. रिभल्भिङ डोर (Revolving Door) का जोखिम',
          'अवकाशको भोलिपल्टै आफूले इजाजत वा कर छुट दिएका कम्पनीमा परामर्शदाता बन्दा गोप्य सूचनाको दुरुपयोग र स्वार्थको द्वन्द्व हुन्छ ।',
        ],
        [
          '२. सन्तुलित २–वर्षे कुलिङ–अफ ढाँचा',
          'प्रत्यक्ष नियमन, खरिद वा संवैधानिक नियुक्तिमा **२ वर्ष कुलिङ–अफ** लागू गरी प्राध्यापन, अनुसन्धान र असम्बन्धित सामाजिक कार्य भने खुला राखिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'लक्षित २–वर्षे कुलिङ–अफ अवधिले पदमा छँदाको निष्पक्षता र अवकाशपछिको मर्यादा दुवै जोगाउँछ ।',
    },
    rubric: [
      ['Exposed deferred-favoritism and insider-arbitrage risks from instant post-retirement hiring.', 'विलम्बित पक्षपात र गोप्य सूचना दुरुपयोग जोखिम स्पष्ट पारिएको ।'],
      ['Tailored a 2-year bar on regulated industries/constitutional perks while sparing academia.', 'नियमन क्षेत्र/नियुक्तिमा २–वर्षे रोक र प्राध्यापन छुटको सन्तुलन लेखिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2289',
    subject: 'Integrity & Transparency Systems',
    marks: 10,
    sourceTitle: 'Corruption Prevention Act 2059 (Sec. 50) & UNCAC Art. 8/52',
    sourcePath: CORR_PDF,
    en: {
      title: 'Asset & Liability Declarations (*Sampatti Vivaran*): Moving From Sealed Envelopes to Automated Risk Audits',
      question:
        'Under Sec. 50 of the Corruption Prevention Act 2059, 600,000+ civil servants, teachers, and judges submit annual *Sampatti Vivaran* paper forms—yet envelopes remain piled unread inside NVC/Kitabkhana storerooms. Redesign asset disclosure into a potent anti-corruption tool.',
      introduction:
        'Asset disclosure filing becomes bureaucratic theater when nobody opens, verifies, or cross-checks declared wealth against registries.',
      sections: [
        [
          '1. Fatal Flaws in Sealed Paper Filing',
          'Officials cram annual statements inside dusty **Rastriya Satarkata Kendra** warehouses without machine-readable indexing, allowing illicit enrichment to hide effortlessly behind Benami relatives, shell companies, or unverified "ancestral dowry/loans."',
        ],
        [
          '2. Digitized E-Declaration & Automated Red-Flag Cross-Checks',
          'Mandate encrypted **Online E-Asset Declarations** cross-checking declared holdings automatically via API against **Malpot land parcels, DoTM luxury vehicle titles, OCR company shareholdings, and NRB banking anomalies** to compute objective net-worth jump scores.',
        ],
        [
          '3. Tiered Public Transparency Balancing Safety',
          'Publish high-risk public figures’ (**Ministers, MPs, Mayors, Secretaries, Judges, Procurement Chiefs**) net assets openly online while safeguarding private home-security details and family privacy (*Art. 28*).',
        ],
        [
          '4. Swift Disproportionate Assets (*Akut Sampatti*) Escalation',
          'Auto-trigger NVC/CIAA unexplained-wealth audits whenever an official’s verified lifestyle/assets exceed lawful income plus declared loans by >20%.',
        ],
      ],
      conclusion:
        'Machine-readable e-declarations cross-linked to Land/Tax APIs plus tiered public disclosure convert sealed envelopes into active integrity deterrence.',
    },
    ne: {
      title: 'सम्पत्ति विवरण (*Sampatti Vivaran*): बन्द खामको थुप्रोबाट स्वचालित डिजिटल जोखिम अडिट',
      question:
        'भ्रष्टाचार निवारण ऐन दफा ५० अनुसार लाखौँ राष्ट्रसेवकले वार्षिक सम्पत्ति विवरण बुझाए पनि ती खाम नखोली गोदाममै थुप्रिन्छन् । सम्पत्ति विवरणलाई प्रभावकारी कसरी बनाउने ?',
      introduction:
        'बन्द खाममा थन्किने सम्पत्ति विवरणले अकुत सम्पत्ति आर्जन रोक्दैन; डिजिटल मिलान र सार्वजनिक पारदर्शिता नै यसको वास्तविक शक्ति हो ।',
      sections: [
        [
          '१. कागजी बन्द खाम प्रणालीको विफलता',
          'किताबखाना र सतर्कता केन्द्रमा कागजी खाम नखोली थुपारिँदा बेनामी जग्गा, सेयर र काल्पनिक ऋण देखाएर कालो धन सेतो बनाउने छिद्र बचेको छ ।',
        ],
        [
          '२. अनलाइन ई–घोषणा र मालपोत–कर API मिलान',
          'डिजिटल सम्पत्ति विवरण लागू गरी **मालपोत, यातायात, कम्पनी रजिस्ट्रार र कर प्रणाली** सँग स्वचालित भिडान गरी २०% भन्दा बढी अस्वाभाविक सम्पत्ति वृद्धि देखिए तुरुन्त अलर्ट निकाल्ने ।',
        ],
        [
          '३. उच्च पदस्थको सार्वजनिकरण र गोपनीयता सन्तुलन',
          'मन्त्री, सांसद, प्रमुख, सचिव र न्यायाधीशको सम्पत्ति सारांश अनलाइन सार्वजनिक गर्ने तर निजी सुरक्षा ठेगाना र पारिवारिक गोपनीयता जोगाउने ।',
        ],
      ],
      conclusion:
        'API–सम्बद्ध डिजिटल सम्पत्ति विवरण र उच्च पदस्थको सार्वजनिक खुलासाले भ्रष्टाचार निवारणलाई वैज्ञानिक बनाउँछ ।',
    },
    rubric: [
      ['Critiqued unread NVC/Kitabkhana paper envelopes shielding Benami and loan excuses.', 'बन्द खाम थुप्रिने र बेनामी/काल्पनिक ऋण समस्या औँल्याइएको ।'],
      ['Designed digital API cross-checks (Land/DoTM/Companies) and tiered public disclosure.', 'मालपोत/यातायात API मिलान र उच्च पदस्थको सार्वजनिकरण सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2290',
    subject: 'Decision Paralysis & Anti-Corruption Law',
    marks: 10,
    sourceTitle: 'CIAA Act 2048, Corruption Prevention Act 2059 & Supreme Court Precedents',
    sourcePath: CORR_PDF,
    en: {
      title: 'Curing "Tippani Terror": Protecting Honest Good-Faith Decisions From Hindsight Criminalization',
      question:
        'Honest Nepali civil servants increasingly stall urgent capital projects and emergency buys for fear that minor procedural deviations or commercial judgment errors could attract post-facto CIAA indictments years later. How do we fight corruption ruthlessly while liberating honest officers?',
      introduction:
        'Conflating genuine human error with *mala fide* theft paralyzes public infrastructure just as surely as bribery itself.',
      sections: [
        [
          '1. Anatomy of Bureaucratic Paralysis (*Tippani Aatanka*)',
          'Vague catch-all corruption clauses (*"acting negligently causing public loss"*), media trials upon mere charge-sheet filing before conviction, and selective retroactive probes deter officers from choosing innovative tech or realistic emergency rates.',
        ],
        [
          '2. Statutory *Mens Rea* (*Baddaniyat*) Boundary',
          'Clarify unmistakably in law (mirroring UNCAC and India’s Sec. 17A Prevention of Corruption reform) that routine technical errors lacking **dishonest intent, personal enrichment, or conspiracy** invite **departmental administrative correction**, reserving criminal prosecution strictly for *mala fide* collusion.',
        ],
        [
          '3. Prior Independent Technical Vetting Panels',
          'Install accredited **Independent Expert Review Boards** vetting high-value public procurement specs and mega-project Variations *ex-ante*, protecting honest sign-off officers acting transparently upon reasoned expert reports.',
        ],
        [
          '4. Swift Trial Timelines & Reputational Restitution',
          'Mandate 6-month **Special Court fast-track resolution** on suspended officers plus automatic full promotion/reputation restoration upon clean acquittal.',
        ],
      ],
      conclusion:
        'Drawing a bright statutory line between dishonest *Baddaniyat* and bona-fide risk restores confident, speedy public delivery.',
    },
    ne: {
      title: '"टिप्पणी आतङ्क" (Decision Paralysis) उपचार: असल नियतको निर्णयलाई कानुनी सुरक्षा',
      question:
        'वर्षौँपछि प्राविधिक त्रुटिमै अख्तियारको मुद्दा लाग्ने त्रासले इमानदार कर्मचारीले समेत विकास र खरिदका फाइलमा कलम नचलाउने प्रवृत्ति बढेको छ । भ्रष्टाचारमा शून्य सहनशीलता राख्दै असल निर्णयकर्तालाई कसरी जोगाउने ?',
      introduction:
        'बदनियतपूर्ण चोरी र असल नियतको व्यवस्थापकीय भूललाई एउटै डालोमा हाल्दा इमानदार प्रशासन पक्षघातग्रस्त बन्दछ ।',
      sections: [
        [
          '१. निर्णयहीनता र "टिप्पणी आतङ्क" का कारण',
          'अभियोग दर्ता हुनासाथै निलम्बन र सामाजिक बदनामी हुनु तथा कार्यविधिगत सानो त्रुटिमा समेत बदनियत मानिँदा कर्मचारी पन्छिन थालेका छन् ।',
        ],
        [
          '२. कानुनमै स्पष्ट *बदनियत (Mens Rea)* सिमाना',
          'निजी लाभ, मिलोमतो र बदनियत प्रमाणित नभएको सद्भावपूर्ण प्राविधिक भूलमा **फौजदारी मुद्दा नलगाई विभागीय सुधार** मात्र हुने स्पष्ट कानुनी संरक्षण गरिनुपर्दछ ।',
        ],
        [
          '३. पूर्व–विज्ञ प्यानल र छिटो विशेष अदालत फैसला',
          'ठूला ठेक्का र भेरिएसनमा स्वतन्त्र विज्ञ प्यानलको पूर्व–राय लिने व्यवस्था तथा निलम्बित कर्मचारीको मुद्दा ६ महिनामा टुङ्ग्याई सफाइ पाएमा बढुवा र प्रतिष्ठा पुनर्स्थापना गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'बदनियत र सद्भावपूर्ण गल्तीबीचको स्पष्ट कानुनी सीमाले विकास प्रशासनलाई निर्भीक र गतिशील बनाउँछ ।',
    },
    rubric: [
      ['Diagnosed Tippani terror paralyzing capital spending via blurred error vs theft rules.', 'त्रुटि र बदनियत नछुट्याउँदा उत्पन्न टिप्पणी आतङ्क र निर्णयहीनता स्पष्ट पारिएको ।'],
      ['Proposed statutory Baddaniyat/mens-rea boundaries, pre-vetting expert boards, and fast acquittals.', 'बदनियत सीमा, पूर्व–विज्ञ प्यानल र छिटो सफाइ–पुनर्स्थापना सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2291',
    subject: 'Human Resource Management',
    marks: 5,
    sourceTitle: 'Civil Service Act 2049 & Modern Performance Appraisal Reforms',
    sourcePath: CS_PDF,
    en: {
      title: 'Civil Service *KaSaMu* Appraisal Reform: Introducing 360-Degree Peer & Citizen Feedback',
      question:
        'Nepal’s current *Karya Sampadan Mulyankan* (*KaSaMu*) suffers near-universal 99%+ score inflation—rewarding sycophancy toward immediate bosses (*Suparibekshak*) rather than genuine service impact. Propose practical *KaSaMu* reforms.',
      introduction:
        'When 99 out of 100 clerks score full marks automatically, performance appraisal loses all motivational and merit value.',
      sections: [
        [
          '1. Why *KaSaMu* Became a Rubber Stamp',
          'Supervisors fear workplace friction or union backlash and hand everyone identical 40/40 subjective marks—ignoring citizen delays, chronic absenteeism, or digital errors.',
        ],
        [
          '2. Weighted 360-Degree + Objective KPI Architecture',
          'Tie **50% of appraisal points to verifiable digital outputs** (*GIOMS file turnaround time, Gunaso closure rates, physical progress*); add **20% anonymized Peer/Subordinate 360° ethics review** and **Citizen Exit-Rating inputs** at frontline counters; and adopt **bell-curve justification memos** for top-10% exceptional ratings.',
        ],
      ],
      conclusion:
        'Linking *KaSaMu* to GIOMS digital turnaround data and 360° feedback breaks sycophancy and restores genuine merit distinction.',
    },
    ne: {
      title: 'निजामती कासमु (KaSaMu) सुधार: ३६०–डिग्री सहकर्मी र नागरिक पृष्ठपोषण प्रयोग',
      question:
        '९९% कर्मचारीले पूर्ण अङ्क पाउने हालको कार्यसम्पादन मूल्याङ्कन (कासमु) ले चाकरी र अल्छीपनलाई समेत पुरस्कृत गरिरहेको छ । वस्तुनिष्ठ कासमु सुधार लेख्नुहोस् ।',
      introduction:
        'सबैले उस्तै ४० मा ४० अङ्क पाउने मूल्याङ्कन प्रणालीले उत्कृष्ट काम गर्ने कर्मचारीको जाँगर मारिदिन्छ ।',
      sections: [
        [
          '१. पूर्ण–अङ्क मुद्रास्फीतिको कारण',
          'सुपरिवेक्षकले विवाद छल्न सबैलाई समान अङ्क दिँदा फाइल थन्क्याउने र समयमै काम गर्नेबीच भेद हट्यो ।',
        ],
        [
          '२. वस्तुनिष्ठ KPI र ३६०–डिग्री मूल्याङ्कन',
          '**५०% अङ्क GIOMS फाइल फर्स्योट गति र गुनासो समाधान** बाट स्वचालित तान्ने, **२०% गोप्य सहकर्मी/नागरिक व्यवहार समीक्षा** जोड्ने र शीर्ष १०% उत्कृष्टताका लागि स्पष्ट प्रमाण आवश्यक बनाउने ।',
        ],
      ],
      conclusion:
        'डिजिटल कार्य–सूचक र ३६०–डिग्री पृष्ठपोषणले कासमुलाई वास्तविक योग्यता पहिचान गर्ने औजार बनाउँछ ।',
    },
    rubric: [
      ['Exposed 99%+ score inflation driven by subjective boss-pleasing and friction avoidance.', 'कासमु पूर्ण–अङ्क मुद्रास्फीति र चाकरी प्रवृत्तिको कमजोरी औँल्याइएको ।'],
      ['Built a 50% digital GIOMS KPI + 20% 360-degree peer/citizen weighting.', 'GIOMS डिजिटल सूचक र ३६०–डिग्री सहकर्मी/नागरिक मूल्याङ्कन सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2292',
    subject: 'Gender Equality in Administration',
    marks: 5,
    sourceTitle: 'Civil Service PIS Gender Statistics & Constitution Art. 38(4)',
    sourcePath: CS_PDF,
    en: {
      title: 'Advancing Women From Entry Clerical Desks to Senior Secretary Tiers in Nepal’s Civil Service',
      question:
        'Thanks to 33% female quotas inside the 45% inclusive pool, women now form ~28%+ of total civil servants—yet under 8–10% of Joint-Secretaries and Secretaries. Diagnose the "leaky pipeline" and fix promotion barriers.',
      introduction:
        'Entry quotas open the front door, yet systemic caregiving burdens and informal boys-club mentoring still block senior executive tiers.',
      sections: [
        [
          '1. Causes of the Senior-Tier Glass Ceiling',
          'Crucial internal-competition exams (*Antarik Pratiyogita*) overlap peak maternal caregiving years; field posting prerequisites (*Durgam Ank*) penalize mothers lacking safe childcare at remote district stations; and informal *Hakim* patronage favors male cohorts for top CAO/CDO postings.',
        ],
        [
          '2. Retention & Executive-Pipeline Solutions',
          'Install quality **on-site crèche/daycare rooms** in Singha Durbar and provincial hubs, offer **couples’ aligned remote postings**, reserve transparent leadership fast-tracks (*NASC Executive Leadership cohorts*) for mid-career female officers, and mandate gender-balanced promotion boards.',
        ],
      ],
      conclusion:
        'Family-supportive remote postings, workplace crèches, and intentional leadership mentoring shatter the civil service glass ceiling.',
    },
    ne: {
      title: 'निजामती सेवाको सहसचिव र सचिव तहमा महिला नेतृत्व प्रवर्द्धन (काँचको छत तोड्ने उपाय)',
      question:
        'प्रवेश तहमा महिला उपस्थिति झन्डै २८% नाघे पनि सहसचिव र सचिव तहमा अझै १०% मुनि रहनुको कारण र वृत्ति विकास अवरोध हटाउने उपाय लेख्नुहोस् ।',
      introduction:
        'सुरुवाती कोटाले प्रवेश खोले पनि घरायसी हेरचाहको बोझ र दुर्गम अंकजस्ता संरचनात्मक कारणले महिलाको शीर्ष नेतृत्व यात्रा सुस्त पारेको छ ।',
      sections: [
        [
          '१. शीर्ष तहमा महिला घट्नुका कारण',
          'आन्तरिक प्रतिस्पर्धा र दुर्गम सेवाका वर्षहरू मातृत्व/बालहेरचाह उमेरसँग जुध्नु तथा प्रमुख प्रशासकीय अधिकृत/प्रजिअ अवसरमा अनौपचारिक सञ्जाल हाबी हुनु मुख्य बाधा हुन् ।',
        ],
        [
          '२. महिलामैत्री वृत्ति सुधार',
          'सिंहदरबार र प्रदेशमा **शिशु स्याहार कक्ष (Daycare)**, दम्पती–समीप दुर्गम पदस्थापन र मध्य–करिअर **नेतृत्व मेन्टरसिप कार्यक्रम** अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'शिशु स्याहार सुविधा र समान कार्यकारी अवसरले निजामती सेवाको सर्वोच्च तहलाई लैङ्गिक समावेशी बनाउँछ ।',
    },
    rubric: [
      ['Identified caregiving overlap with internal exams and remote posting penalties.', 'आन्तरिक परीक्षा, मातृत्व र दुर्गम अङ्क अवरोध स्पष्ट पारिएको ।'],
      ['Proposed workplace crèches, couple-aligned postings, and NASC women executive tracks.', 'शिशु स्याहार कक्ष, दम्पती पदस्थापन र कार्यकारी तालिम सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2293',
    subject: 'Workplace Integrity & Psychological Safety',
    marks: 5,
    sourceTitle: 'Workplace Sexual Harassment Prevention Act 2071 & Good Governance Act',
    sourcePath: GG_PDF,
    en: {
      title: 'Workplace Psychological Safety, Anti-Harassment Committees & Fair Internal Dissent',
      question:
        'Fear of vindictive punitive transfers (*Saruwa*) silences junior clerks facing workplace verbal abuse, caste microaggressions, or sexual harassment inside government offices. Operationalize safe workplace compliance.',
      introduction:
        'A psychologically unsafe office breeds silent compliance and shields internal abuse under hierarchical silence.',
      sections: [
        [
          '1. Dormant Compliance Under Act 2071',
          'Although the **Sexual Harassment at Workplace Prevention Act 2071** mandates focal Complaint Officers in every office, most desks exist only on paper because victims fear retaliatory *KaSaMu* cuts or hostile *Kaj* exile by accused superiors.',
        ],
        [
          '2. Independent Complaint Routing & Anti-Retaliation Shields',
          'Establish confidential **external/Ministry-level Ombudsperson e-portals** bypassing accused local bosses, guarantee **2-year transfer immunity for genuine complainants**, enforce **mandatory annual respect-and-POSH onboarding** across NASC/LDTA courses, and penalize abusive supervisors swiftly.',
        ],
      ],
      conclusion:
        'Boss-bypassing Ombudsperson channels and transfer-immunity shields make public offices safe, dignified workplaces for all.',
    },
    ne: {
      title: 'सरकारी कार्यालयमा मनोवैज्ञानिक सुरक्षा, कार्यस्थल दुर्व्यवहार समिति र प्रतिशोधविनाको वातावरण',
      question:
        'अन्याय वा यौन दुर्व्यवहारविरुद्ध बोल्दा हाकिमले दुर्गम सरुवा वा कासमु काटिदिने डरले तल्लो तहका कर्मचारी चुप बस्ने बाध्यता छ । सुरक्षित कार्यस्थल निर्माण उपाय लेख्नुहोस् ।',
      introduction:
        'पदीय डर र प्रतिशोधको त्रास भएको कार्यालयमा कर्मचारीको सिर्जनशीलता र नैतिक साहस दुवै समाप्त हुन्छ ।',
      sections: [
        [
          '१. कार्यस्थल दुर्व्यवहार ऐन २०७१ को निष्क्रियता',
          'कार्यालय प्रमुख नै आरोपित भएमा सोही कार्यालयको उजुरी अधिकृतसमक्ष निवेदन दिन कर्मचारी डराउने र कासमु बिग्रने त्रास मुख्य बाधा हो ।',
        ],
        [
          '२. निष्पक्ष र सुरक्षित संयन्त्र',
          'स्थानीय हाकिम छल्ने **केन्द्रीय/स्वतन्त्र ओम्बड्सपर्सन गोप्य पोर्टल**, उजुरीकर्तालाई **२ वर्षे सरुवा सुरक्षा** र NASC/LDTA तालिममा अनिवार्य कार्यस्थल आचरण शिक्षा लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'गोप्य बाह्य उजुरी संयन्त्र र सरुवा सुरक्षा कवचले सरकारी कार्यालयलाई सुरक्षित र मर्यादित बनाउँछ ।',
    },
    rubric: [
      ['Exposed Act 2071 internal complaint failure due to retaliatory KaSaMu/transfer fears.', 'प्रतिशोधी सरुवा र कासमु डरले ऐन २०७१ निष्क्रिय भएको औँल्याइएको ।'],
      ['Proposed boss-bypassing Ombudsperson portals plus 2-year complainant transfer immunity.', 'बाह्य ओम्बड्सपर्सन पोर्टल र २–वर्षे सरुवा सुरक्षा सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2294',
    subject: 'Civil Service Structural Equity',
    marks: 5,
    sourceTitle: 'Civil Service Reform Commission Recommendations & Service Structure',
    sourcePath: CS_PDF,
    en: {
      title: 'Reforming Nepal’s Gazetted vs Non-Gazetted (*Adhikrit* vs *Subba/Kharidar*) Class Divide',
      question:
        'Unlike modern level-based (*Taha*) health/public-corporation grades, traditional civil administration enforces a rigid social/rank gulf between "Gazetted" officers and "Non-Gazetted" staff—breeding frustration among highly educated Nayab Subbas. Analyze moving to a unified Level System.',
      introduction:
        'Master’s-educated clerks trapped behind colonial-era "Non-Gazetted" ceilings lose motivation even while carrying frontline desks.',
      sections: [
        [
          '1. Flaws of the Binary Gazetted/Non-Gazetted Status Divide',
          'Many modern *Kharidars* and *Nayab Subbas* hold Master’s/LLB degrees yet face rigid prestige barriers, barred international training, and bottlenecked promotions into Gazetted Third Class (*Section Officer*).',
        ],
        [
          '2. Unified 1st–15th Level (*Taha*) Integration',
          'Adopt the proven **Unified Level System (*Taha Pranali*)** already used in Nepal Health Service and provincial statutes—gradually upgrading automated clerical desks into **para-professional Officer-Assistant levels** with structured time-bound performance progressions alongside competitive officer entry.',
        ],
      ],
      conclusion:
        'Transitioning from colonial *Rajpatrankit/Anankit* labels toward a unified competency-based Level System unlocks frontline morale.',
    },
    ne: {
      title: 'राजपत्रांकित र राजपत्र अनङ्कित वर्ग–विभेद अन्त्य र एकीकृत तहगत प्रणाली (Taha System) सुधार',
      question:
        'उच्च शिक्षित खरिदार र नायब सुब्बालाई "राजपत्र अनङ्कित" भनी सम्मान र अवसरबाट पन्छाउने परम्परागत श्रेणीगत प्रणालीलाई एकीकृत तहगत प्रणालीमा बदल्ने आधार लेख्नुहोस् ।',
      introduction:
        'औपनिवेशिक शैलीको राजपत्रांकित–अनङ्कित विभाजनले अग्रमोर्चाका शिक्षित कर्मचारीको आत्मसम्मान र उत्प्रेरणा घटाएको छ ।',
      sections: [
        [
          '१. परम्परागत श्रेणी विभाजनका समस्या',
          'स्नातकोत्तर पढेका सुब्बा/खरिदारहरू प्रतिष्ठा, तालिम र बढुवामा कठोर सिँढीमुनि अड्किँदा कार्यसम्पादन र सौहार्दता घट्दछ ।',
        ],
        [
          '२. एकीकृत १–१५ तहगत प्रणाली (Level System)',
          'स्वास्थ्य सेवा र प्रदेश निजामतीसरह **एकीकृत तहगत प्रणाली** लागू गरी क्षमता र अनुभवका आधारमा स्वाभाविक स्तरवृद्धि र खुला प्रतिस्पर्धाको सन्तुलन मिलाइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'एकीकृत तहगत प्रणालीले प्रशासनभित्रको कृत्रिम वर्ग–विभेद मेटाएर टोली भावना बलियो बनाउँछ ।',
    },
    rubric: [
      ['Critiqued prestige/career ceilings hurting Master’s-educated Subba/Kharidar staff.', 'उच्च शिक्षित अनङ्कित कर्मचारीमाथिको प्रतिष्ठा र बढुवा अवरोध स्पष्ट पारिएको ।'],
      ['Advocated unified Health/Provincial-style Taha Level System with clear progression.', 'एकीकृत तहगत (Taha) प्रणाली सुधार सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2295',
    subject: 'Civil Service Capacity Building',
    marks: 5,
    sourceTitle: 'NASC / LDTA Training Policy & Competency Framework',
    sourcePath: CS_PDF,
    en: {
      title: 'Overhauling NASC & LDTA Training: Shifting From Theory Lectures to Policy & Field Labs',
      question:
        'Newly recruited officers and clerks frequently view NASC/LDTA induction courses as repetitive classroom theory detached from real municipal e-GP, *Sarjamin*, and crisis pressures. Propose a modern competency-based overhaul.',
      introduction:
        'Civil service academies fail if graduates can recite Weber effortlessly yet freeze when writing a compliant *Muchulka* or running *SuTRA*.',
      sections: [
        [
          '1. Lecture-Hall & Exam-Score Disconnect',
          'Outdated slide-reading by retired seniors, weak hands-on software labs, and absence of real-case legal drafting drills leave probationers unprepared for Day-1 *Malpot* or rural CAO seats.',
        ],
        [
          '2. Simulation Labs, Shadow Apprenticeships & Micro-Credentials',
          'Rebuilt curricula around **70% Applied Simulation Labs** (live e-GP bid evaluations, *SuTRA/CGAS* sandbox drills, mock Public Hearings, media deepfake crisis roleplays), **30-day rural ward-secretary shadow mentoring**, and continuous digital **mid-career micro-credentialing** linked to promotion.',
        ],
      ],
      conclusion:
        'Hands-on software sandboxes, crisis simulations, and rural ward mentorship bridge textbook theory and gritty Day-1 field reality.',
    },
    ne: {
      title: 'स्टाफ कलेज (NASC) र LDTA तालिम आधुनिकीकरण: सैद्धान्तिक व्याख्यानबाट फिल्ड सिमुलेसन ल्याब',
      question:
        'नवप्रवेशी अधिकृत तालिममा केवल पुरानो सैद्धान्तिक लेक्चर मात्र हुँदा फिल्डमा पुग्दा वास्तविक e-GP, SuTRA वा मुचुल्का गर्न अलमलिने समस्या छ । आधुनिक तालिम सुधार लेख्नुहोस् ।',
      introduction:
        'तालिम प्रतिष्ठानहरूको सफलता प्रशिक्षार्थीले सिद्धान्त कण्ठ गर्नुमा होइन, कार्यस्थलको पहिलो दिनमै त्रुटिरहित सेवा दिन सक्नुमा नापिन्छ ।',
      sections: [
        [
          '१. विद्यमान तालिम कमजोरी',
          'कक्षाकोठा स्लाइड–वाचन, सफ्टवेयर अभ्यास अभाव र वास्तविक फाइल–मसौदा लेखन नहुनु मुख्य कमजोरी हुन् ।',
        ],
        [
          '२. ७०% सिमुलेसन ल्याब र वडा–अभ्यास मोडल',
          '**लाइभ e-GP/SuTRA स्यान्डबक्स, नक्कली सार्वजनिक सुनुवाइ, सङ्कट सञ्चार अभ्यास, र ३०–दिने ग्रामीण वडा/पालिका इन्टर्नसिप** सहितको नतिजामुखी तालिम लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'व्यावहारिक सफ्टवेयर स्यान्डबक्स र फिल्ड मेन्टरसिपले तालिमलाई कार्यस्थल–तयारीमा रूपान्तरण गर्दछ ।',
    },
    rubric: [
      ['Exposed passive classroom theory disconnect from live software and field Muchulkas.', 'व्याख्यानमुखी तालिम र वास्तविक फिल्ड सीपबीचको खाडल औँल्याइएको ।'],
      ['Designed 70% live e-GP/SuTRA simulation labs and 30-day ward shadow mentoring.', '७०% सिमुलेसन ल्याब र ३०–दिने वडा अभ्यास सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2296',
    subject: 'Results-Based Executive Contracts',
    marks: 10,
    sourceTitle: 'Good Governance Act 2064 & Performance Contracting Guidelines',
    sourcePath: GG_PDF,
    en: {
      title: 'Performance Agreements (*Karyasampadan Samjhauta*) Between Ministers, Secretaries & Project Chiefs',
      question:
        'Annual televised signings of Performance Contracts between Nepal’s Prime Minister, Ministers, Secretaries, and Project Directors routinely end without rewards or consequences even when capital expenditure stalls at 45%. Make performance contracting meaningful.',
      introduction:
        'Unenforced performance agreements signed before cameras degrade into cynical public-relations theater when broken milestones carry zero consequence.',
      sections: [
        [
          '1. Four Flaws Hollowing Current *Karyasampadan Samjhauta*',
          'Targets measure **inputs/activities** (*"conduct 4 workshops"*) rather than citizen outcomes; Secretaries get transferred abruptly mid-year rendering accountability impossible; targets ignore MoF budget releases; and year-end scores are quietly buried without penalty.',
        ],
        [
          '2. Binding Two-Way Obligations & Tenure Locking',
          'Make contracts **genuinely reciprocal**: while Project Chiefs commit to hard quarterly **physical/service milestones**, Ministers commit strictly to **minimum 2-year tenure stability** and on-time MoF/Forest clearances.',
        ],
        [
          '3. Outcome-Driven Weighting & Independent Verification',
          'Score agreements strictly via independent **OPMCM/NPC physical verification audits** weighted on public road quality, wait-time drops, and clean OAG audit ratios—replacing self-reported ministry spreadsheets.',
        ],
        [
          '4. Real Asymmetric Consequences (*Reward & Removal*)',
          'Tie top-tier delivery directly to **merit promotion bonus points and career prestige**, while automatically redeploying chronic non-performers without political shielding.',
        ],
      ],
      conclusion:
        'Reciprocal tenure guarantees, independently verified outcome KPIs, and real career stakes transform ceremonial signings into delivery engines.',
    },
    ne: {
      title: 'मन्त्री, सचिव र आयोजना प्रमुखबीचको "कार्यसम्पादन सम्झौता" लाई परिणाममुखी बनाउने उपाय',
      question:
        'टेलिभिजन क्यामेराअगाडि तामझामका साथ गरिने कार्यसम्पादन सम्झौता पुँजीगत खर्च ४५% हुँदासमेत न पुरस्कार न दण्ड भई औपचारिकतामा सीमित भएको छ । वास्तविक सुधार लेख्नुहोस् ।',
      introduction:
        'जवाफदेहिता र स्थायित्वबिनाका एकतर्फी कार्यसम्पादन सम्झौताले प्रशासनिक नतिजा होइन, जनअविश्वास मात्र बढाउँछन् ।',
      sections: [
        [
          '१. विद्यमान चार कमजोरी',
          'केवल तालिम/बैठक गन्ने कमजोर सूचक, ३–६ महिनामै हुने छड्के सरुवा, मन्त्रालयको आफ्नै स्वमूल्याङ्कन र असफल हुँदा कुनै कारबाही नहुनु मुख्य दोष हुन् ।',
        ],
        [
          '२. दोहोरो दायित्व र न्यूनतम २–वर्षे कार्यकाल सुरक्षा',
          'आयोजना प्रमुखले भौतिक माइलस्टोन कबुल गर्दा मन्त्रीले **न्यूनतम २ वर्ष सरुवा नगर्ने र समयमै बजेट–वन स्वीकृति दिने** पारस्परिक सर्त राख्ने ।',
        ],
        [
          '३. स्वतन्त्र सत्यापन र वास्तविक पुरस्कार–दण्ड',
          'प्रधानमन्त्री कार्यालय/योजना आयोगबाट स्थलगत प्रमाणिकरण गरी उत्कृष्टलाई बढुवा बोनस अङ्क र लगातार असफल हुनेलाई जिम्मेवारीबाट हटाउने कडाइ गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'पारस्परिक कार्यकाल सुरक्षा र स्वतन्त्र नतिजा प्रमाणीकरणले कार्यसम्पादन सम्झौतालाई जीवन्त बनाउँछ ।',
    },
    rubric: [
      ['Exposed input-heavy KPIs, mid-year transfers, and zero consequences eroding contracts.', 'इनपुट सूचक, छिटो सरुवा र दण्ड–पुरस्कार अभाव स्पष्ट पारिएको ।'],
      ['Built reciprocal 2-year tenure commitments, independent OPMCM verification, and real stakes.', 'पारस्परिक कार्यकाल ग्यारेन्टी र स्वतन्त्र सत्यापन सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2297',
    subject: 'Parastatal & Board Governance',
    marks: 5,
    sourceTitle: 'Development Board Act 2013 & Public Expenditure Review Commission Reports',
    sourcePath: PF_PDF,
    en: {
      title: 'Governance of Development Boards (*Bikas Samitis*): Auditing Parastatal Proliferation',
      question:
        'Nepal operates scores of autonomous Development Committees (*Bikas Samitis*), councils, and commissions created under the 2013 Act—many draining administrative salaries while duplicating federal/provincial line ministries. Propose rational restructuring.',
      introduction:
        'Temporary task-specific *Bikas Samitis* frequently mutate into permanent pensioned patronage shelters long after their founding mission ends.',
      sections: [
        [
          '1. Parastatal Proliferation & Weak Accountability',
          'Formed casually via executive orders under the **Development Board Act 2013** to bypass rigid PSC hiring and procurement rules, redundant boards keep hiring partisan chairmen, *Karar* aides, and SUVs while duplicating ministries or provincial bodies.',
        ],
        [
          '2. Zero-Based Sunset & Consolidation Protocol',
          'Conduct a binding **Zero-Based Parastatal Audit**: dissolve or merge redundant federal boards into provincial/municipal structures under **Schedule 6/8**, absorb essential permanent hospitals/institutes under uniform **Public Service & Audit standards**, and embed **mandatory 5-year statutory Sunset Clauses** on all future special taskforces.',
        ],
      ],
      conclusion:
        'Zero-based pruning and mandatory 5-year sunset clauses end parallel patronage boards cleanly.',
    },
    ne: {
      title: 'विकास समिति (*Bikas Samiti*) तथा अर्ध–स्वायत्त निकायहरूको बाढी नियन्त्रण र पुनर्संरचना',
      question:
        'विकास समिति ऐन २०१३ अन्तर्गत खुलेका दर्जनौँ समिति र बोर्डहरूले समानान्तर खर्च बढाउने र दलीय भर्ती केन्द्र बन्ने विकृति छ । तर्कसङ्गत समायोजन उपाय लेख्नुहोस् ।',
      introduction:
        'कुनै विशेष कामका लागि अस्थायी रूपमा खुलेका समितिहरू लक्ष्य सकिएपछि पनि स्थायी खर्च भार बनेर बसिरहनु प्रशासनिक अपव्यय हो ।',
      sections: [
        [
          '१. दोहोरोपन र भर्ती समस्या',
          'लोक सेवा छलेर करार भर्ती र राजनीतिक अध्यक्ष राख्न बनाइएका कैयौँ समितिले सङ्घीय र प्रादेशिक मन्त्रालयसँग दोहोरो काम र फजुल गाडी–भत्ता खर्च बढाइरहेका छन् ।',
        ],
        [
          '२. शून्य–आधारित खारेजी र ५–वर्षे स्वतः समाप्ति नियम',
          'सार्वजनिक खर्च पुनरावलोकन सुझावअनुसार दोहोरिएका समिति खारेज/प्रदेशमा गाभ्ने, आवश्यक अस्पताल बोर्डलाई एकीकृत अडिटमा ल्याउने र नयाँ समितिमा **५ वर्षे स्वतः समाप्ति (Sunset Clause)** राख्ने ।',
        ],
      ],
      conclusion:
        'शून्य–आधारित छँटनी र ५–वर्षे सनसेट नियमले समानान्तर विकास समितिको फजुल खर्च रोक्दछ ।',
    },
    rubric: [
      ['Pinpointed Development Board Act 2013 PSC-bypass hiring and federal/provincial duplication.', 'विकास समिति ऐनबाट लोक सेवा छलेर हुने भर्ती र दोहोरोपन औँल्याइएको ।'],
      ['Proposed zero-based mergers/dissolutions and 5-year mandatory sunset clauses.', 'शून्य–आधारित गाभ्ने/खारेजी र ५–वर्षे सनसेट नियम सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2298',
    subject: 'Policy Evaluation & Learning',
    marks: 5,
    sourceTitle: 'National Policy Framework & Ex-Post Evaluation Norms',
    sourcePath: GG_PDF,
    en: {
      title: 'Embedding Policy Sunset Clauses & Mandatory 5-Year Ex-Post Impact Evaluations',
      question:
        'Subsidies, tax holidays, and regulatory boards launched in Nepal decades ago continue consuming billions annually without anyone checking whether original goals were met. Institutionalize Policy Sunsets and Ex-Post Evaluations.',
      introduction:
        'Without automatic expiration and honest post-implementation evaluation, bad policies become immortal.',
      sections: [
        [
          '1. Immortality of Failed Directives & Tax Exemptions',
          'Ministries celebrate inaugurating new schemes with fanfare yet never revisit 5-year-old agriculture subsidies, tax breaks, or licensing rules to ask whether farmers or cartels captured the funds.',
        ],
        [
          '2. Mandatory 5-Year Sunset + Ex-Post Audit Loop',
          'Embed an automatic **5-Year Statutory Sunset Clause** into every new subsidy, tax-exemption schedule, and regulatory directive—requiring an independent **NPC/Think-Tank Ex-Post Impact Evaluation** tabled in Parliament **6 months prior** before renewal is permitted.',
        ],
      ],
      conclusion:
        'Automatic 5-year sunsets paired with parliamentary ex-post audits force policies to prove citizen value or expire.',
    },
    ne: {
      title: 'नीतिगत "स्वतः समाप्ति" (Sunset Clause) र ५–वर्षे कार्यान्वयनोत्तर प्रभाव मूल्याङ्कन',
      question:
        'दशकौँअघि सुरु गरिएका कर छुट, अनुदान र कार्यविधिले लक्षित वर्गलाई फाइदा पुर्‍यायो कि बिचौलियाले खाए भन्ने जाँचबिना नै अनन्त चलिरहेका छन् । समाधान लेख्नुहोस् ।',
      introduction:
        'नतिजा नहेरी नीति निरन्तर लम्ब्याइरहनु सार्वजनिक ढुकुटीको अनुत्तरदायी बर्बादी हो ।',
      sections: [
        [
          '१. अमर बनेका असफल अनुदान र नियम',
          'कार्यक्रम घोषणा गर्न होडबाजी चल्ने तर ५ वर्षपछि वास्तविक किसान वा गरिबमा के प्रभाव पर्‍यो भनी मूल्याङ्कन नै नहुने कमजोरी छ ।',
        ],
        [
          '२. अनिवार्य ५–वर्षे सनसेट र Ex-Post अडिट',
          'हरेक नयाँ कर छुट, अनुदान र निर्देशिकामा **५ वर्षमा स्वतः खारेज हुने Sunset Clause** राखी नवीकरणअघि योजना आयोग/स्वतन्त्र विज्ञको **प्रभाव मूल्याङ्कन प्रतिवेदन** संसद्मा पेस अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        '५–वर्षे सनसेट र कार्यान्वयनोत्तर मूल्याङ्कनले असफल नीति रोकेर प्रमाण–आधारित शासन स्थापित गर्दछ ।',
    },
    rubric: [
      ['Identified immortal unreviewed subsidies/tax holidays escaping impact audits.', 'समीक्षाबिना चलिरहने असफल अनुदान र कर छुट समस्या औँल्याइएको ।'],
      ['Mandated 5-year Sunset Clauses requiring independent parliamentary Ex-Post reports to renew.', '५–वर्षे सनसेट र संसद्मा प्रभाव मूल्याङ्कन प्रतिवेदन अनिवार्य गरिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2299',
    subject: 'Open Rulemaking & E-Participation',
    marks: 5,
    sourceTitle: 'Good Governance Act & Open Government Standards',
    sourcePath: RTI_PDF,
    en: {
      title: 'Digital E-Rulemaking: Structured Public Comments Before Publishing Gazette Directives',
      question:
        'Ministries routinely draft consequential directives—banking rules, tariff orders, social-media guidelines—behind closed doors and spring them overnight via Nepal Gazette, triggering immediate street backlash and rollbacks. Propose an E-Rulemaking model.',
      introduction:
        'Pre-publication citizen and expert feedback catches fatal flaws early and saves governments embarrassing overnight policy U-turns.',
      sections: [
        [
          '1. Closed-Room Drafting & Embarrassing Rollbacks',
          'Surprise ordinances, import bans, or sudden e-commerce directives drafted without affected SME, consumer, and technical feedback spark legal challenges and forced retreats within days.',
        ],
        [
          '2. 30-Day Public Notice-and-Comment Portal (`e-khabar/consult.gov.np`)',
          'Mandate posting non-emergency draft regulations online in clean Nepali/English for **30 days of clause-by-clause citizen comments**, publishing a brief **"Response to Comments"** rationale matrix upon final Gazette issuance.',
        ],
      ],
      conclusion:
        'Clause-level 30-day online public consultations produce wiser directives while cementing democratic legitimacy.',
    },
    ne: {
      title: 'डिजिटल ई–रुलमेकिङ: राजपत्रमा नियम–निर्देशिका छापिनुअघि संरचित नागरिक सुझाव प्रणाली',
      question:
        'मन्त्रालयले कोठाभित्रै मस्यौदा बनाएर रातारात राजपत्रमा नियम निकाल्दा भोलिपल्टै सडक विरोध र फिर्ता लिनुपर्ने लज्जास्पद अवस्था आउने गरेको छ । पूर्व–परामर्श प्रणाली लेख्नुहोस् ।',
      introduction:
        'प्रभावित नागरिक र विज्ञको पूर्व–सुझावले नियमभित्रका व्यावहारिक त्रुटि सुरुमै पत्ता लगाई नीतिगत यू–टर्न रोक्दछ ।',
      sections: [
        [
          '१. गोप्य मस्यौदाको हानि',
          'सरोकारवालासँग नसोधी कर, आयात वा प्रविधि निर्देशिका ल्याउँदा अदालत र बजारबाट तत्काल विरोध भई सरकार पछि हट्न बाध्य हुन्छ ।',
        ],
        [
          '२. ३०–दिने अनलाइन मस्यौदा र प्रतिक्रिया तालिका',
          'अत्यावश्यक सुरक्षाबाहेक सबै नियमावली मस्यौदा ३० दिनका लागि **सरकारी पोर्टलमा दफावार टिप्पणीका लागि खुला राख्ने** र राजपत्रसँगै मुख्य सुझाव किन मानियो/मानिएन भन्ने संक्षिप्त उत्तर प्रकाशित गर्ने ।',
        ],
      ],
      conclusion:
        '३०–दिने खुला डिजिटल परामर्शले त्रुटिरहित नियमावली र जनसमर्थित नीति निर्माण गर्दछ ।',
    },
    rubric: [
      ['Linked closed-door surprise Gazettes to court stays and embarrassing U-turns.', 'कोठाभित्रको गोप्य निर्देशिकाले निम्त्याउने विरोध र फिर्ती समस्या स्पष्ट पारिएको ।'],
      ['Designed a 30-day clause-by-clause public portal with published Response-to-Comments.', '३०–दिने दफावार टिप्पणी पोर्टल र प्रतिक्रिया सारांश प्रकाशन सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2300',
    subject: 'Fiscal Discipline in Administration',
    marks: 5,
    sourceTitle: 'Austerity Directives, MoF & Good Governance Act',
    sourcePath: GG_PDF,
    en: {
      title: 'Curbing Official *Bhatta* (Meeting Allowance) Addiction Inside Ministerial Committees & Taskforces',
      question:
        'Civil servants inside ministries routinely split routine daily office coordination into paid sub-committee meetings scheduled before 10 AM or after 5 PM solely to collect *Baithak Bhatta* sitting allowances—drawing scathing OAG audit criticism. Propose clean remedies.',
      introduction:
        'Turning salaried regular public duties into pay-per-meeting side allowances corrodes both administrative austerity and public respect.',
      sections: [
        [
          '1. *Bhatta* Culture Distortion',
          'Endless unnecessary steering committees, bloated guest rosters, and scheduling routine departmental reviews outside office hours drain billions in recurrent allowances while delaying actual field execution.',
        ],
        [
          '2. Zero-Bhatta Duty Rule & Real-Compensation Parity',
          'Bar **100% of meeting allowances** for salaried officials attending any government committee connected to their ministry portfolio—strictly restricting sitting fees solely to verified independent external experts—while indexing base civil-service salaries transparently to inflation.',
        ],
      ],
      conclusion:
        'Abolishing internal *Baithak Bhatta* for salaried staff while ensuring fair indexed base pay restores austerity and self-respect.',
    },
    ne: {
      title: 'मन्त्रालय तथा समितिहरूमा "बैठक भत्ता" (Baithak Bhatta) मोह र दोहोरो सुविधा नियन्त्रण',
      question:
        'नियमित कार्यालयीय कामलाई समेत कार्यदल वा बैठक बनाएर १०–५ बाहिर राखी बैठक भत्ता खाने विकृतिले महालेखाको बेरुजु र जनआक्रोश बढाएको छ । सुधार उपाय लेख्नुहोस् ।',
      introduction:
        'नियमित तलब खाने कामकै लागि अलग बैठक भत्ता लिनु सार्वजनिक खर्च मितव्ययिता र नैतिकताविपरीत हो ।',
      sections: [
        [
          '१. भत्ता संस्कृतिको विकृति',
          'अनावश्यक कार्यदल थप्ने, आवश्यकभन्दा धेरै सदस्य राख्ने र कार्यालय समयबाहिर बैठक सारेर भत्ता बिल बनाउने प्रवृत्तिले चालु खर्च बढाएको छ ।',
        ],
        [
          '२. शून्य–भत्ता नियम र पारदर्शी आधारभूत तलब',
          'सरकारी तलबी कर्मचारीलाई आफ्नो कामसँग जोडिएका आन्तरिक बैठकमा **बैठक भत्ता शतप्रतिशत निषेध** गरी केवल बाह्य स्वतन्त्र विज्ञलाई मात्र सीमित गर्ने र आधारभूत तलबलाई मुद्रास्फीतिअनुसार वैज्ञानिक बनाउने ।',
        ],
      ],
      conclusion:
        'आन्तरिक बैठक भत्ता खारेजी र वैज्ञानिक आधारभूत तलबले प्रशासनिक अपव्यय र विकृति समाप्त पार्दछ ।',
    },
    rubric: [
      ['Identified committee proliferation and 10–5 after-hours scheduling gaming sitting fees.', 'कार्यदल थप्ने र १०–५ बाहिर बैठक सार्ने भत्ता विकृति औँल्याइएको ।'],
      ['Banned sitting fees for salaried internal staff while indexing fair base compensation.', 'सरकारी कर्मचारीलाई भत्ता पूर्ण निषेध र वैज्ञानिक तलब समायोजन सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2301',
    subject: 'Legal Accessibility & E-Governance',
    marks: 5,
    sourceTitle: 'Nepal Law Commission & Nepal Gazette Modernization',
    sourcePath: RTI_PDF,
    en: {
      title: 'Consolidating Scattered Amendments: Real-Time Free Consolidated Law Portals (`lawcommission.gov.np`)',
      question:
        'Citizens, local officials, and even lawyers struggle to read current Nepali law because ten successive Finance/Amendment Acts scatter edits across PDF Gazettes without updated consolidated texts or prompt English translations. Propose modernization.',
      introduction:
        'Citizens cannot obey laws they cannot easily read in one authoritative, up-to-date consolidated text.',
      sections: [
        [
          '1. Fragmented Gazette PDF Confusion',
          'Reading a 2049 or 2063 Act requires hunting through 8 unlinked *Rajpatra* amendment PDFs, risking reliance on repealed rules by rural wards and foreign investors.',
        ],
        [
          '2. Machine-Readable Consolidated Statutes (Akoma Ntoso / XML)',
          'Empower the **Nepal Law Commission** and Department of Printing to auto-publish **single consolidated, version-tracked HTML/PDF texts within 7 days of Presidential/Assembly assent** (covering federal, provincial, and municipal acts) alongside verified English translations.',
        ],
      ],
      conclusion:
        'Version-tracked 7-day consolidated digital statutes make Nepali law universally accessible to wards, courts, citizens, and investors.',
    },
    ne: {
      title: 'छरिएका संशोधनको एकीकरण: अद्यावधिक एकीकृत डिजिटल कानुन पोर्टल र अनुवाद सुधार',
      question:
        'दर्जनौँ राजपत्रमा छरिएका संशोधनका कारण प्रचलित ऐनको अद्यावधिक पाठ भेट्न गाह्रो हुँदा वडा, वकिल र लगानीकर्ता भ्रमित हुन्छन् । आधुनिक कानुनी पोर्टल सुधार लेख्नुहोस् ।',
      introduction:
        'कानुनको अज्ञानता क्षम्य हुँदैन तर राज्यले सरल र अद्यावधिक एकीकृत पाठ निःशुल्क उपलब्ध गराउनु पूर्वसर्त हो ।',
      sections: [
        [
          '१. छरिएको राजपत्र PDF को समस्या',
          'एउटै ऐन बुझ्न ८–१० ओटा अलग संशोधन राजपत्र पल्टाउनुपर्दा खारेज भइसकेका प्रावधानसमेत प्रयोग हुने गम्भीर त्रुटि भइरहेको छ ।',
        ],
        [
          '२. ७–दिने स्वचालित एकीकृत र अङ्ग्रेजी अनुवाद पोर्टल',
          'नेपाल कानुन आयोगमार्फत राष्ट्रपति/सभाले प्रमाणीकरण गरेको **७ दिनभित्रै संशोधन गाभिएको एकीकृत डिजिटल पाठ** (तीनओटै तहको) र प्रमाणित अङ्ग्रेजी अनुवाद खुला राखिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'समयबद्ध एकीकृत डिजिटल कानुन पोर्टलले स्थानीय तह र न्यायिक शुद्धतामा ठूलो सुधार ल्याउँछ ।',
    },
    rubric: [
      ['Exposed multi-Gazette amendment fragmentation causing reliance on repealed clauses.', 'छरिएका राजपत्र संशोधनले खारेज दफासमेत झुक्किने समस्या औँल्याइएको ।'],
      ['Recommended 7-day consolidated XML/HTML statute publishing across all 3 tiers + English.', '७ दिनभित्र एकीकृत डिजिटल पाठ र प्रमाणित अनुवाद सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2302',
    subject: 'Border & Remote Outpost Administration',
    marks: 5,
    sourceTitle: 'Local Administration Act 2028 & Civil Service Remote Deployment',
    sourcePath: CS_PDF,
    en: {
      title: 'Rebuilding State Presence in Remote Himalayan *Ilaka Prashasan* & Border Checkposts',
      question:
        'Remote Himalayan Area Administration Offices (*Ilaka Prashasan*), quarantine gates, and high-altitude border police posts frequently sit shuttered for months due to staff transfers and harsh winter isolation—weakening sovereignty and citizen access. Propose stabilization.',
      introduction:
        'Visible, functional remote outposts embody national sovereignty and save highland citizens multi-day walks to district headquarters.',
      sections: [
        [
          '1. Chronic Outpost Vacancies & Winter Pullbacks',
          'Posted clerks pull political strings in Kathmandu to remain on *Kaj* in Terai/capital cities, leaving remote *Ilaka* desks locked without heating, internet, or safe family quarters.',
        ],
        [
          '2. Dignified Outpost Incentives & Satellite Continuity',
          'Provide insulated solar-heated **integrated staff quarters**, triple hardship weight strictly for *actual biometric days served* (never paper postings), deploy **VSAT/LEO broadband + mobile citizenship kits**, and enforce transparent rotational 18-month tenure guarantees.',
        ],
      ],
      conclusion:
        'Warm solar quarters, biometric-verified hardship credits, and satellite connectivity keep remote state outposts staffed year-round.',
    },
    ne: {
      title: 'दुर्गम हिमाली इलाका प्रशासन र सीमा नाकामा राज्यको स्थायी उपस्थिति सुदृढीकरण',
      question:
        'दुर्गम हिमाली इलाका प्रशासन, क्वारेन्टाइन र सीमा चौकीहरू कर्मचारी काज वा जाडोको कारण महिनौँ बन्द हुँदा नागरिक र राष्ट्रिय सुरक्षा प्रभावित हुन्छ । समाधान लेख्नुहोस् ।',
      introduction:
        'दुर्गम र सीमावर्ती क्षेत्रमा नियमित राज्य उपस्थितिले नागरिकलाई सदरमुकाम धाउने सास्तीबाट बचाउँदै सार्वभौमिकता सुदृढ गर्दछ ।',
      sections: [
        [
          '१. काज र सुविधामुक्त एक्लोपन समस्या',
          'दुर्गममा दरबन्दी भए पनि काठमाडौँ वा सुगममा काज मिलाएर बस्ने र कार्यालयमा तातो आवास तथा इन्टरनेट नहुने समस्या छ ।',
        ],
        [
          '२. मर्यादित प्रोत्साहन र स्याटेलाइट निरन्तरता',
          'सोलार–तातो **एकीकृत कर्मचारी आवास**, वास्तविक **बायोमेट्रिक हाजिरीका दिनअनुसार मात्र दुर्गम अङ्क**, स्याटेलाइट इन्टरनेट र १८–महिने स्पष्ट रोटेसन ग्यारेन्टी लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'तातो आवास, वास्तविक हाजिरी–आधारित भत्ता र प्रविधि जडानले दुर्गम चौकी वर्षैभरि सुचारु राख्दछ ।',
    },
    rubric: [
      ['Exposed Kaj evasion and absent heating/comms leaving Himalayan Ilaka offices shuttered.', 'काज छली र आवास/सञ्चार अभावले इलाका प्रशासन बन्द हुने समस्या लेखिएको ।'],
      ['Tied hardship points strictly to biometric days served plus solar quarters and satellite links.', 'बायोमेट्रिक हाजिरी अङ्क, सोलार आवास र स्याटेलाइट लिंक सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2303',
    subject: 'Top Executive Continuity',
    marks: 5,
    sourceTitle: 'Civil Service Act 2049 & Chief Secretary Role',
    sourcePath: CS_PDF,
    en: {
      title: 'Protecting Neutrality & Tenure Security of the Chief Secretary & Provincial Principal Secretaries',
      question:
        'Sudden government changes in Nepal often trigger rushed shuffling of Chief Secretaries, Ministry Secretaries, and Provincial Principal Secretaries—destabilizing institutional memory and encouraging partisan loyalty among senior officials. Propose stability norms.',
      introduction:
        'Permanent bureaucracy absorbs coalition turbulence only when its apex non-partisan stewards enjoy predictable tenure security.',
      sections: [
        [
          '1. Costs of Revolving Top Secretariats',
          'Rotating 3 Provincial Principal Secretaries inside one year or moving Finance/Home Secretaries upon every coalition tweak halts multi-year projects and pushes ambitious Joint-Secretaries toward political lobbying.',
        ],
        [
          '2. Merit Screening & Fixed Minimum Tenure Guardrails',
          'Select the **Chief Secretary** through an objective senior-panel evaluation (*merit + clean integrity record*) rather than arbitrary supersession; enforce a **2-year minimum posting lock** for Ministry/Provincial Secretaries requiring reasoned Cabinet disclosure for early removal.',
        ],
      ],
      conclusion:
        'Objective merit appointments and reasoned-cause 2-year tenure shields anchor neutral bureaucratic continuity across shifting coalitions.',
    },
    ne: {
      title: 'मुख्यसचिव र प्रदेश प्रमुख सचिवको तटस्थता तथा न्यूनतम कार्यकाल सुरक्षा',
      question:
        'सत्ता समीकरण फेरिनासाथ मुख्यसचिव, मन्त्रालय सचिव र प्रदेश प्रमुख सचिव भकुन्डो झैँ सारिँदा प्रशासनिक अस्थिरता र राजनीतिक चाकरी बढेको छ । स्थायित्व मापदण्ड लेख्नुहोस् ।',
      introduction:
        'अस्थिर गठबन्धन राजनीतिबीच स्थायी सरकारको मेरुदण्ड जोगाउन शीर्ष प्रशासकहरूको अनुमानयोग्य कार्यकाल अनिवार्य हुन्छ ।',
      sections: [
        [
          '१. छिटो–छिटो सचिव हेरफेरको क्षति',
          'एउटै वर्षमा ३ पटक प्रदेश प्रमुख सचिव र अर्थ/गृह सचिव बदलिँदा दीर्घकालीन योजना र कर्मचारीको दलीय तटस्थता भत्किन्छ ।',
        ],
        [
          '२. योग्यता छनोट र २–वर्षे कार्यकाल सुरक्षा',
          'मुख्यसचिव छनोटमा वरिष्ठतासँगै वस्तुनिष्ठ निष्ठा–क्षमता मापदण्ड लागू गर्ने र सचिव/प्रमुख सचिवको **न्यूनतम २ वर्षे सरुवा नहुने** नियम कडाइका साथ पालना गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'योग्यता–आधारित शीर्ष छनोट र २–वर्षे कार्यकाल रक्षाले प्रशासनलाई दलीय फेरबदलबाट माथि राख्दछ ।',
    },
    rubric: [
      ['Exposed policy paralysis and partisan lobbying caused by rapid coalition secretary shuffles.', 'छिटो सरुवाले निम्त्याएको अस्थिरता र राजनीतिक चाकरी स्पष्ट पारिएको ।'],
      ['Proposed merit Chief Secretary screening plus reasoned-removal 2-year tenure locks.', 'योग्यता छनोट र २–वर्षे सरुवा सुरक्षा नियम सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2304',
    subject: 'Conflict-of-Interest Governance',
    marks: 5,
    sourceTitle: 'OECD Conflict-of-Interest Standards & Good Governance Act Sec. 18',
    sourcePath: CORR_PDF,
    en: {
      title: 'Mandatory Conflict-of-Interest Recusal Registers Across Licensing, Tender & Regulatory Boards',
      question:
        'Members sitting on telecom spectrum boards, university recruitment panels, or municipal bid committees regularly participate in decisions benefitting their relatives, law firms, or former employers. Design an operational Conflict-of-Interest Recusal system.',
      introduction:
        'Preventing corruption before it happens requires systematically surfacing and removing conflicted decision-makers from the room.',
      sections: [
        [
          '1. Absent *Swartha-Dwandwa* Procedures',
          'Despite passing ethics mentions under **Good Governance Act Sec. 18**, Nepal lacks standardized **Conflict-of-Interest (CoI)** statutes requiring members to declare family/business ties beforehand—leaving silent bias unpunished.',
        ],
        [
          '2. Standing CoI Registers & Mandatory Agenda-Level Recusal',
          'Enact a dedicated **Conflict of Interest Prevention Act** mandating signed **annual + agenda-specific CoI declarations** across every regulatory board, tender evaluation panel, and PSC/university jury; log **formal step-out recusals** inside meeting minutes with criminal invalidation for concealed ties.',
        ],
      ],
      conclusion:
        'Mandatory agenda-level recusal logs and statutory CoI annulment penalties eliminate silent insider self-dealing.',
    },
    ne: {
      title: 'इजाजत, बोलपत्र र नियामक बोर्डमा अनिवार्य "स्वार्थको द्वन्द्व अलग्याउने" (Recusal) अभिलेख',
      question:
        'नियामक बोर्ड, विश्वविद्यालय छनोट र बोलपत्र समितिमा आफन्त वा पूर्व–संस्थाको हित जोडिएका व्यक्ति निर्णयमा सहभागी हुने विकृति छ । स्वार्थको द्वन्द्व निवारण प्रणाली लेख्नुहोस् ।',
      introduction:
        'भ्रष्टाचार भइसकेपछि मुद्दा चलाउनुभन्दा निर्णयको टेबलबाटै स्वार्थ जोडिएका व्यक्तिलाई अलग राख्नु प्रभावकारी निवारण हो ।',
      sections: [
        [
          '१. एकीकृत स्वार्थ–द्वन्द्व कानुनको अभाव',
          'सुशासन ऐन दफा १८ मा सामान्य उल्लेख भए पनि स्वार्थ घोषणा र बैठकबाट अलग बस्ने बाध्यकारी कार्यविधि नहुँदा पक्षपात मौलाएको छ ।',
        ],
        [
          '२. एजेन्डा–स्तरीय घोषणा र माइन्युट रेक्युजल नियम',
          'छुट्टै **स्वार्थको द्वन्द्व निवारण ऐन** बनाई प्रत्येक बोलपत्र, लाइसेन्स र भर्ती बैठकअघि लिखित घोषणा गराउने तथा स्वार्थ देखिए बैठकबाट **अलग (Recusal) भएको माइन्युट** अनिवार्य गर्ने ।',
        ],
      ],
      conclusion:
        'एजेन्डा–स्तरीय स्वार्थ घोषणा र बैठकबाट अलग्याउने बाध्यताले गोप्य पक्षपात समाप्त गर्दछ ।',
    },
    rubric: [
      ['Identified lack of enforceable agenda-level recusal procedures beyond general GG Act mentions.', 'सुशासन ऐनबाहेक बाध्यकारी रेक्युजल कार्यविधिको अभाव औँल्याइएको ।'],
      ['Proposed dedicated Conflict-of-Interest Act with minuted agenda recusals and annulments.', 'स्वार्थ घोषणा, माइन्युट रेक्युजल र निर्णय बदर दण्ड सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2305',
    subject: 'Digital Public Infrastructure',
    marks: 5,
    sourceTitle: 'Digital Nepal Framework & Nagarik App Architecture',
    sourcePath: RTI_PDF,
    en: {
      title: 'Administrative Simplification: The "Once-Only" Citizen Data Principle Across Ward, Malpot & Tax Desks',
      question:
        'Nepalese citizens still carry bulging plastic folders of Citizenship photocopies, ward letters, and PAN prints from window to window because public agencies refuse to share verified data digitally. Operationalize the "Once-Only" principle.',
      introduction:
        'Bureaucracy treats citizens as free physical couriers between disconnected government computers.',
      sections: [
        [
          '1. Paper Photocopy Burden',
          'Even after digital NID, DoCR civil registration, and IRD PAN systems went live, Malpot, Transport, and banks still demand physical notarized ward stamps and repeat document scans—fueling middleman forgery.',
        ],
        [
          '2. Enforcing Legal "Once-Only" Exchange via NDX',
          'Bar agencies by Cabinet directive from demanding paper copies of **data already held by another `.gov.np` registry** (Citizenship, NID, Vital Events, Tax Clearance); deploy **citizen-consented token pulls via Nagarik App / NDX** fetching verified credentials directly onto desk screens.',
        ],
      ],
      conclusion:
        'Legally barring repeat photocopy demands in favor of consented NDX token pulls slashes queues and destroys document forgery.',
    },
    ne: {
      title: 'प्रशासनिक सरलीकरण: वडा, मालपोत र कर कार्यालयमा "एकपटक मात्र विवरण" (Once-Only) सिद्धान्त',
      question:
        'सरकारी सिस्टम डिजिटल भए पनि नागरिकले अझै नागरिकता, पञ्जीकरण र प्यानको फोटोकपी बोकेर अड्डा–अड्डा धाउनुपर्ने बाध्यता छ । "Once-Only" सिद्धान्त कसरी लागू गर्ने ?',
      introduction:
        'एउटा सरकारी अड्डाले पहिले नै प्रमाणित गरेको विवरण अर्को अड्डाले पुनः कागजमा माग्नु नागरिकमाथिको अनावश्यक सास्ती हो ।',
      sections: [
        [
          '१. फोटोकपी र सिफारिसको बोझ',
          'NID, पञ्जीकरण र PAN डिजिटल भए पनि मालपोत, यातायात र बैङ्कले अझै भौतिक सिफारिस र फोटोकपी माग्दा बिचौलिया र कीर्ते फस्टाएको छ ।',
        ],
        [
          '२. कानुनी निषेध र नागरिक एप/NDX टोकन विनिमय',
          'सरकारसँग पहिले नै भएको डिजिटल रेकर्ड नागरिकसँग **कागजमा माग्न कानुनी प्रतिबन्ध** लगाई **नागरिक एप/NDX सहमति टोकन** बाट सोझै स्क्रिनमा तान्ने प्रणाली लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'दोहोरो फोटोकपी निषेध र NDX टोकन विनिमयले लाइन, खर्च र कीर्ते कागजात एकैचोटि घटाउँछन् ।',
    },
    rubric: [
      ['Critiqued repeat photocopy demands despite existing NID/DoCR/PAN government registries.', 'सरकारी डिजिटल प्रणाली हुँदाहुँदै फोटोकपी माग्ने विकृति औँल्याइएको ।'],
      ['Proposed banning repeat demands legally via citizen-consented Nagarik App/NDX pulls.', 'दोहोरो कागज माग्न रोक र नागरिक एप/NDX टोकन प्रणाली सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2306',
    subject: 'Pre-Legislative Policy Craft',
    marks: 5,
    sourceTitle: 'Legislative Policy Manual & Evidence-Based Governance',
    sourcePath: GG_PDF,
    en: {
      title: 'Developing Public Policy Green Papers & White Papers Before Drafting Statutory Bills',
      question:
        'In Nepal, ministries jump straight into drafting dense legal clauses before establishing policy consensus—causing major Bills like Education or Civil Service to stall inside parliamentary committees for years. Explain Green Paper and White Paper stages.',
      introduction:
        'Settling *policy trade-offs* openly in Green/White Papers saves years of bitter clause-by-clause deadlock inside Parliament.',
      sections: [
        [
          '1. Distinct Functions: Exploratory Green Paper vs Cabinet White Paper',
          'A **Green Paper** presents open diagnostic options (*e.g., 58 vs 60 retirement cost math; local teacher transfer options*) soliciting candid feedback from provinces, unions, and academics *before* positions harden. A **White Paper** follows with the Cabinet’s settled, costed policy blueprint guiding Law Ministry drafters cleanly.',
        ],
        [
          '2. Accelerating Legislative Consensus in Nepal',
          'Institutionalizing Green/White Papers ahead of controversial bills avoids midnight street protests after Parliament tabling and builds durable cross-party ownership.',
        ],
      ],
      conclusion:
        'Separating open Green Paper exploration from settled White Paper mandates prevents years of paralyzed parliamentary committee logjams.',
    },
    ne: {
      title: 'विधेयक मस्यौदाअघि "ग्रीन पेपर" र "ह्वाइट पेपर" नीति निर्माण संस्कृतिको विकास',
      question:
        'नेपालमा नीतिगत सहमति नबनाई हतारमा ऐनका दफा लेखिँदा शिक्षा वा निजामती जस्ता विधेयक वर्षौँ समितिमै अड्कने गरेका छन् । ग्रीन पेपर र ह्वाइट पेपर चरण स्पष्ट पार्नुहोस् ।',
      introduction:
        'कानुनी भाषा लेख्नुअगावै नीतिगत विकल्पहरू खुला छलफलबाट टुङ्ग्याउँदा विधेयक निर्माण विवादरहित र छिटो हुन्छ ।',
      sections: [
        [
          '१. ग्रीन पेपर बनाम ह्वाइट पेपरको भूमिका',
          '**ग्रीन पेपर (Green Paper)** ले समस्या र खुला विकल्पहरू (*जस्तै उमेर ५८ वा ६० को वित्तीय असर*) प्रदेश र विज्ञमाझ परामर्शका लागि राख्छ । संवादपछि सरकारले स्वीकारेको लागतसहितको अन्तिम खाका **ह्वाइट पेपर (White Paper)** बन्छ ।',
        ],
        [
          '२. संसदीय गतिरोध अन्त्यमा योगदान',
          'ह्वाइट पेपरबाट नीतिगत सहमति बनेपछि मात्र कानुन मन्त्रालयले विधेयक लेख्दा संसद्मा दलीय अवरोध र सडक आन्दोलन हुँदैन ।',
        ],
      ],
      conclusion:
        'ग्रीन र ह्वाइट पेपर चरणले विवादित विधेयकलाई वर्षौँ अड्किन नदिई सर्वस्वीकार्य कानुनमा बदल्दछ ।',
    },
    rubric: [
      ['Distinguished exploratory multi-option Green Papers from costed settled White Papers.', 'विकल्पमुखी ग्रीन पेपर र लागत–निश्चित ह्वाइट पेपरको भेद स्पष्ट पारिएको ।'],
      ['Connected pre-drafting policy consensus to breaking long parliamentary committee stalls.', 'पूर्व–सहमतिले संसदीय समिति अवरोध हटाउने लाभ लेखिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2307',
    subject: 'Preventive Integrity Auditing',
    marks: 5,
    sourceTitle: 'Corruption Prevention Act 2059 (Sec. 37–40) — National Vigilance Center',
    sourcePath: CORR_PDF,
    en: {
      title: 'Role of the National Vigilance Center (*Rastriya Satarkata Kendra*) in Preventive Technical Audits',
      question:
        'While CIAA prosecutes completed bribery, the National Vigilance Center (NVC) under the Prime Minister focuses on preventive technical road/bridge quality audits and attendance checks—yet remains underutilized. Evaluate how to sharpen NVC impact.',
      introduction:
        'Preventive technical inspections stop substandard concrete *before* contractors vanish with full payments.',
      sections: [
        [
          '1. NVC Statutory Niche & Current Weaknesses',
          'Under **Secs. 37–40 of the Corruption Prevention Act 2059**, NVC inspects ongoing public-works quality (*Technical Audit*), checks office attendance, and collects *Sampatti Vivaran*—yet lacks binding stop-payment authority, relying on ministries that ignore its warnings.',
        ],
        [
          '2. Strengthening Preventive Enforcement',
          'Link NVC’s **Technical Audit Lab findings** automatically to **FCGO/DTCO payment holds** until defects are rectified; rotate permanent civil engineers rather than passive transfer-awaiters into NVC; and publish citizen-readable red-alert construction dashboards.',
        ],
      ],
      conclusion:
        'Coupling NVC technical lab warnings to automatic payment stops transforms preventive vigilance from advisory notes into real taxpayer protection.',
    },
    ne: {
      title: 'निवारक प्राविधिक परीक्षणमा राष्ट्रिय सतर्कता केन्द्रको भूमिका र सशक्तीकरण',
      question:
        'अख्तियारले भ्रष्टाचार भइसकेपछि कारबाही गर्छ भने सतर्कता केन्द्रले निर्माण गुणस्तर र हाजिरीको निवारक प्राविधिक परीक्षण गर्दछ; तर प्रतिवेदन कार्यान्वयन फितलो छ । प्रभावकारिता बढाउने उपाय लेख्नुहोस् ।',
      introduction:
        'ठेकेदारले भुक्तानी लिएर भाग्नुअगावै कामको गुणस्तर सुधार्ने निवारक प्राविधिक परीक्षण भ्रष्टाचार रोकथामको सस्तो र उत्तम विधि हो ।',
      sections: [
        [
          '१. दफा ३७–४० को अधिकार र कमजोरी',
          'सतर्कता केन्द्रले प्राविधिक परीक्षण र छड्के जाँच गरे पनि सम्बन्धित निकायले सुझाव नटेर्ने र दक्ष प्राविधिक दरबन्दी अभाव रहने कमजोरी छ ।',
        ],
        [
          '२. प्रभावकारिता सुधार',
          'सतर्कता केन्द्रको गुणस्तर कैफियतलाई **कोलेनिका (DTCO) भुक्तानी रोक्कासँग स्वचालित जोड्ने**, योग्य प्राविधिक टोली खटाउने र परीक्षण नतिजा सार्वजनिक ड्यासबोर्डमा राख्ने गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'भुक्तानी रोक्कासँग आबद्ध प्राविधिक परीक्षणले गुणस्तरहीन निर्माणलाई स्थलमै सच्याउन बाध्य पार्दछ ।',
    },
    rubric: [
      ['Distinguished NVC preventive Technical Audits (Sec. 37–40) from reactive CIAA prosecution.', 'दफा ३७–४० निवारक प्राविधिक परीक्षण र अख्तियारबीचको भिन्नता स्पष्ट पारिएको ।'],
      ['Linked NVC lab defects directly to DTCO payment holds and skilled engineer staffing.', 'कोलेनिका भुक्तानी रोक्का र दक्ष प्राविधिक खटाइ सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2308',
    subject: 'Administrative Ethics & Integrity',
    marks: 5,
    sourceTitle: 'Civil Service Conduct Rules & UNCAC Integrity Guidelines',
    sourcePath: CORR_PDF,
    en: {
      title: 'Administrative Ethics of Gifts, Sponsored NGO/Vendor Foreign Trips & Hospitality Refusal',
      question:
        'Vendor-funded international "study tours," contractor resort workshops, and festival *Koselis* are often defended as harmless hospitality in Nepal—yet subtly distort regulatory independence. Propose crisp ethical gift/travel boundaries.',
      introduction:
        'Zero-rupee favors buy multimillion-rupee regulatory softness silently unless objective gift and travel rules draw sharp lines.',
      sections: [
        [
          '1. Subtlety of Vendor & NGO Grooming',
          'Regulatory officers inspecting telecom vendors, banks, or IT suppliers frequently join **contractor-sponsored Europe/Asia "inspection visits"** written casually into bid BOQs, compromising technical objectivity before acceptance sign-offs.',
        ],
        [
          '2. Zero-Vendor Travel & Strict *Toshakhana* Gift Registry',
          'Ban **100% of vendor-funded site visits or workshops** (funding essential foreign factory inspections strictly from official ministry budgets); cap token protocol gifts at nominal Rs. 2,000 turning anything pricier into a **State Gift Registry (*Toshakhana*)**; and require OPMCM clearance for external NGO per-diem trips.',
        ],
      ],
      conclusion:
        'Eliminating contractor-funded travel and enforcing public gift registries protect regulatory impartiality transparently.',
    },
    ne: {
      title: 'प्रशासनिक नैतिकता: उपहार, ठेकेदार/NGO प्रायोजित विदेश भ्रमण र आतिथ्य अस्वीकार नीति',
      question:
        'ठेक्काकै बजेटमा ठेकेदारले गराउने विदेश भ्रमण, रिसोर्ट कार्यशाला र चाडपर्व उपहारले नियामक निष्पक्षता कसरी खस्काउँछ ? स्पष्ट नैतिक मापदण्ड लेख्नुहोस् ।',
      introduction:
        'सामान्य आतिथ्य र प्रायोजित भ्रमणका नाममा हुने सानो स्वार्थ–प्रलोभनले सार्वजनिक निर्णयको तटस्थता गुमाउँछ ।',
      sections: [
        [
          '१. प्रायोजित भ्रमणको सूक्ष्म प्रभाव',
          'मेसिनरी वा सफ्टवेयर जाँचका नाममा ठेकेदारको खर्चमा विदेश घुम्ने र रिसोर्टमा बैठक राख्ने चलनले गुणस्तर जाँचमा सम्झौता गराउँछ ।',
        ],
        [
          '२. शून्य–प्रायोजन नियम र तोशाखाना अभिलेख',
          'ठेकेदार/आपूर्तिकर्ता प्रायोजित भ्रमण **शतप्रतिशत निषेध** गरी आवश्यक निरीक्षण सरकारी बजेटमै गर्ने, तोकिएको सानो सीमामाथिका उपहार **सार्वजनिक तोशाखानामा बुझाउने** नियम लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्रायोजित विदेश भ्रमण निषेध र उपहार अभिलेखीकरणले प्रशासनिक निर्णयलाई अनुचित प्रभावबाट मुक्त राख्दछ ।',
    },
    rubric: [
      ['Exposed bid-embedded vendor factory tours and contractor resort workshops eroding neutrality.', 'ठेक्काभित्रै राखिने प्रायोजित भ्रमणले निर्णय निष्पक्षता बिगार्ने स्पष्ट पारिएको ।'],
      ['Mandated official-budget inspections, vendor-travel bans, and public gift registries.', 'ठेकेदार–प्रायोजित भ्रमण निषेध र सरकारी उपहार कोष सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2309',
    subject: 'Local Executive–Administrative Stability',
    marks: 10,
    sourceTitle: 'Local Government Operation Act 2074 & MoFAGA Posting Norms',
    sourcePath: LGOA_PDF,
    en: {
      title: 'De-Politicizing Municipal CAO Postings & Enforcing Minimum 2-Year Tenure Protection',
      question:
        'Dozens of municipalities churn through three or four Chief Administrative Officers (CAOs) every year as Mayors demand compliant loyalists or federal politicians punish principled officers—crippling *SuTRA* spending and accountability. Design durable CAO governance.',
      introduction:
        'Municipalities cannot execute multi-month tenders or resist irregular bills when Mayors can swap CAOs overnight via Kathmandu calls.',
      sections: [
        [
          '1. Anatomy of Revolving-Door CAO Turmoil',
          'When principled CAOs block unlawful *Upabhokta Samiti* advances or split catering orders, local leaders lobby MoFAGA for overnight transfers, while opportunistic CAOs bargain for lucrative urban postings—leaving 100+ rural units frequently run by junior acting (*Nimitta*) clerks.',
        ],
        [
          '2. Ending Federal *Kaj* Pawns: Provincial Cadre Integration + Merit Roster',
          'Transition municipal CAOs cleanly into transparent **Provincial Civil Service Pools** under uniform national standards eliminating capricious Kathmandu calls, and enforce merit-based **online posting choice rosters**.',
        ],
        [
          '3. Statutory Two-Year Tenure Lock & Reasoned Council Threshold',
          'Lock every CAO posting for **minimum 24 months** barring transfers except on proven misconduct, mutual written consent, or a **two-thirds Municipal Executive reasoned resolution** reviewed by an independent Provincial Panel.',
        ],
        [
          '4. Balanced Checks Without Paralysis',
          'Combine tenure protection with binding **CAO Performance Contracts** audited jointly against budget execution, OAG *Beruju* drops, and LISA service scores so protected CAOs cannot obstruct lawful Mayoral visions.',
        ],
      ],
      conclusion:
        'A 24-month statutory tenure lock paired with two-thirds removal thresholds and LISA scorecards stabilizes local governance overnight.',
    },
    ne: {
      title: 'पालिका प्रमुख प्रशासकीय अधिकृत (CAO) सरुवा अराजकता अन्त्य र न्यूनतम २–वर्षे कार्यकाल सुरक्षा',
      question:
        'मेयर/अध्यक्षले आफूअनुकूल नचलेकै कारण वर्षमा ३–४ जना प्रमुख प्रशासकीय अधिकृत फेरिने र सयौँ पालिका निमित्तको भरमा चल्ने अवस्था छ । दिगो संस्थागत सुधार लेख्नुहोस् ।',
      introduction:
        'प्रमुख प्रशासकीय अधिकृत रातारात फेरिने अस्थिरताले स्थानीय तहको पुँजीगत खर्च, खरिद अनुशासन र बेरुजु नियन्त्रण ध्वस्त पारेको छ ।',
      sections: [
        [
          '१. अस्थिर सरुवा र निमित्त प्रवृत्तिको असर',
          'नियमसम्मत अडान लिने प्रप्रअलाई काठमाडौँबाटै तुरुन्त सरुवा गराइँदा नियम छल्ने निमित्तको राज चल्ने र इमानदार कर्मचारीको मनोबल खस्किने समस्या छ ।',
        ],
        [
          '२. प्रादेशिक पुल र अनलाइन योग्यता रोस्टर',
          'प्रप्रअ व्यवस्थापनलाई दलीय भनसुनमुक्त **अनलाइन योग्यता रोस्टर** मा राख्ने र क्रमशः प्रादेशिक निजामती सेवाको स्पष्ट मापदण्डमा आबद्ध गर्ने ।',
        ],
        [
          '३. न्यूनतम २४–महिने कार्यकाल र दुई–तिहाइ सर्त',
          'कसुर प्रमाणित वा आपसी सहमतिबाहेक **२ वर्ष सरुवा नहुने** नियम लागू गरी हटाउनैपर्ने भए कार्यपालिकाको **दुई–तिहाइ सकारण निर्णय र स्वतन्त्र पुनरावलोकन** अनिवार्य गर्ने ।',
        ],
        [
          '४. LISA र कार्यसम्पादन सन्तुलन',
          'कार्यकाल सुरक्षासँगै प्रप्रअलाई LISA अङ्क, बेरुजु न्यूनीकरण र समयबद्ध ठेक्का प्रगतिमा उत्तरदायी बनाइनुपर्दछ ।',
        ],
      ],
      conclusion:
        '२–वर्षे कानुनी कार्यकाल र दुई–तिहाइ हटाउने सीमाले स्थानीय तहमा विधिको शासन र विकास गति दुवै सुनिश्चित गर्दछ ।',
    },
    rubric: [
      ['Exposed MoFAGA political CAO churn creating acting Nimitta loopholes and stalled budgets.', 'राजनीतिक प्रप्रअ सरुवा र निमित्त विकृतिले स्थानीय खर्च बिग्रेको स्पष्ट पारिएको ।'],
      ['Combined 24-month tenure lock, 2/3 Executive removal threshold, and LISA scorecards.', '२४–महिने सुरक्षा, दुई–तिहाइ निर्णय सीमा र LISA उत्तरदायित्व सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2310',
    subject: 'Essential Services Continuity',
    marks: 5,
    sourceTitle: 'Essential Services Operation Act 2014 & Labor Dispute Resolution',
    sourcePath: GG_PDF,
    en: {
      title: 'Balancing Strikes in Essential Services (Health, Transport, Power) Under Essential Services Act 2014',
      question:
        'Recurring hospital doctor shutdowns, fuel-tanker strikes, and highway blockades paralyze millions of innocent citizens even when notified under the Essential Services Operation Act 2014. Balance labor grievances with continuity of life-saving services.',
      introduction:
        'Pure statutory strike bans without credible mediation mechanisms fail repeatedly when doctors or drivers feel unheard.',
      sections: [
        [
          '1. Limits of Blanket Gazette Bans',
          'Publishing Gazette notices declaring health, fuel, telecom, and drinking water "essential" under the **2014 Act** fails when ministries wait for crisis strikes before reading genuine workplace safety or wage petitions.',
        ],
        [
          '2. Two-Track Continuity Solution: Fast Mediation + Skeleton Emergency Guarantee',
          'Mandate **30-day fast-track Tripartite Arbitration Tribunals** adjudicating hospital/utility worker grievances before strikes erupt; enforce **unconditional 100% continuity of ICU, emergency trauma, power grids, and oxygen tankers** (allowing symbolic peaceful armband protests instead of ward shutdowns) backed by targeted license/duty enforcement.',
        ],
      ],
      conclusion:
        'Credible fast-track grievance arbitration paired with unconditional ICU/essential-corridor rules protects both workers and citizen lives.',
    },
    ne: {
      title: 'अत्यावश्यक सेवा (स्वास्थ्य, यातायात, विद्युत्) मा हडताल र सेवा निरन्तरताबीच सन्तुलन',
      question:
        'अत्यावश्यक सेवा सञ्चालन ऐन २०१४ को सूचना जारी गरिए पनि अस्पताल ओपीडी, ट्याङ्कर र यातायात हडतालले नागरिक सास्ती पाइरहेका छन् । श्रमिक सुनुवाइ र जीवनरक्षाबीच सन्तुलन कसरी मिलाउने ?',
      introduction:
        'कामदारको जायज गुनासो समयमै नसुनी केवल राजपत्रमा हडताल निषेध छाप्दैमा अत्यावश्यक सेवा सुरक्षित हुँदैन ।',
      sections: [
        [
          '१. एकतर्फी निषेधको असफलता',
          'मन्त्रालयले महिनौँसम्म चिकित्सक वा चालकका सुरक्षा–तलब माग बेवास्ता गर्दा अन्तिममा हडताल भई आम बिरामी र यात्रु बन्धक बन्दछन् ।',
        ],
        [
          '२. द्रुत मध्यस्थता र शतप्रतिशत आपत्कालीन निरन्तरता',
          '**३० दिने बाध्यकारी त्रिपक्षीय मध्यस्थता न्यायाधिकरण** बाट समयमै माग सुल्झाउने; विरोध भए पनि **ICU, आकस्मिक कक्ष, अक्सिजन र विद्युत् पूर्ण खुला राख्ने** (कालो पट्टी विरोध मात्र मान्य) कडा नियम लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'समयबद्ध मध्यस्थता र आकस्मिक सेवाको शतप्रतिशत रक्षाले श्रमिक न्याय र नागरिक जीवन दुवै जोगाउँछ ।',
    },
    rubric: [
      ['Critiqued reactive Essential Services Act 2014 notices without prior grievance resolution.', 'पूर्व–सुनुवाइबिनाको राजपत्र निषेध असफल हुने कारण स्पष्ट पारिएको ।'],
      ['Proposed 30-day tripartite arbitration plus unconditional ICU/grid non-disruption rules.', '३०–दिने मध्यस्थता र ICU/विद्युत् अविच्छिन्न राख्ने सन्तुलन सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2311',
    subject: 'Institutional Knowledge Governance',
    marks: 5,
    sourceTitle: 'Aid Effectiveness & Ministry Capacity Retention',
    sourcePath: GG_PDF,
    en: {
      title: 'Preserving Institutional Memory When Donor Technical Advisors & Consultants Exit Ministries',
      question:
        'Ministries spend millions on foreign-funded embedded consultants who write software, models, and project blueprints on personal laptops—leaving civil servants stranded with zero source-code or know-how when the donor phase ends. Fix consultant dependency.',
      introduction:
        'Borrowed capacity evaporates the day consultant contracts expire unless knowledge transfer is contractually engineered from Day One.',
      sections: [
        [
          '1. Hollowing Civil Service Core Competence',
          'Parallel donor PMUs pay 5× salaries bypassing civil servants—reducing permanent officials to stamp-bearers who cannot debug an IT portal or revise an economic model after donor exit.',
        ],
        [
          '2. Mandatory Co-Working, Source Ownership & Knowledge Handover',
          'Contractually require **paired permanent civil servant understudies** shadowing every external consultant; stipulate **100% open source-code, admin credentials, and documented SOP manuals** transferred into ministry GIDC repositories before final consultant invoices clear.',
        ],
      ],
      conclusion:
        'Paired civil-servant understudies and milestone-locked source handover convert external consultancy into lasting domestic capacity.',
    },
    ne: {
      title: 'दाता–परामर्शदाता बाहिरिँदा सरकारी कार्यालयको संस्थागत स्मृति र प्राविधिक क्षमता जोगाउने उपाय',
      question:
        'दातृ निकाय र परामर्शदाताले बनाएका सफ्टवेयर र योजना उनीहरू फर्कनासाथ नचल्ने तथा स्थायी कर्मचारीमा सीप हस्तान्तरण नहुने समस्या कसरी रोक्ने ?',
      introduction:
        'अस्थायी परामर्शदातामा पूर्ण निर्भरताले स्थायी निजामती संयन्त्रलाई प्राविधिक रूपमा पङ्गु बनाउँछ ।',
      sections: [
        [
          '१. समानान्तर PMU को नकारात्मक असर',
          'उच्च तलबका बाह्य परामर्शदाताले अलग काम गर्दा स्थायी कर्मचारी केवल हस्ताक्षरकर्ता मात्र बन्ने र करार सकिनासाथ प्रणाली ठप्प हुने जोखिम रहन्छ ।',
        ],
        [
          '२. जोडी कर्मचारी र सोर्स–कोड हस्तान्तरण सर्त',
          'हरेक परामर्शदातासँग **स्थायी निजामती कर्मचारी सह–सिकाइ जोडी** अनिवार्य राख्ने तथा अन्तिम भुक्तानीअघि **शतप्रतिशत सोर्स–कोड, पासवर्ड र कार्यविधि पुस्तिका** मन्त्रालयमा हस्तान्तरण अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सह–सिकाइ जोडी र सोर्स–कोड हस्तान्तरण सर्तले बाह्य विज्ञतालाई स्थायी संस्थागत पुँजीमा रूपान्तरण गर्दछ ।',
    },
    rubric: [
      ['Diagnosed hollowing of ministry skills via isolated donor PMUs and personal-laptop code.', 'समानान्तर PMU र व्यक्तिगत ल्यापटप निर्भरता समस्या औँल्याइएको ।'],
      ['Required paired understudies and final-payment-locked source/SOP delivery into GIDC.', 'सह–सिकाइ जोडी र अन्तिम बिलअघि सोर्स–कोड/SOP हस्तान्तरण सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2312',
    subject: 'Evidence & Research Policy',
    marks: 5,
    sourceTitle: 'NPC / Policy Research Institute (PRI) & University Collaboration',
    sourcePath: GG_PDF,
    en: {
      title: 'Bridging Nepal’s Universities & Ministries Through Competitive Policy Fellowships',
      question:
        'While Nepal’s Policy Research Institute (PRI) and universities produce academic theses locked in library shelves, ministries rely on superficial copy-paste reports. Design an institutional bridge turning campus research into live policy.',
      introduction:
        'Connecting under-funded Nepali faculty/PhD researchers with real ministerial datasets ends superficial copy-paste consultancy.',
      sections: [
        [
          '1. Campus–Ministry Disconnect',
          'Universities lack anonymized **NSO/IRD/Ministry operational datasets** and research grants, while ministries hire familiar commercial firms churning repetitive desk studies instead of empirical evaluations.',
        ],
        [
          '2. Competitive Public Policy Fellowships & Shared Data Labs',
          'Launch **joint PRI–University–Ministry Applied Research Fellowships** offering anonymized micro-data access inside secure labs, fund **open-tender university impact studies** on agriculture, irrigation, and education, and recruit young STEM/Economics graduates into 1-year **Cabinet/Municipal Policy Internships**.',
        ],
      ],
      conclusion:
        'Competitive university impact grants and secure micro-data fellowships replace superficial consultancy reports with homegrown empirical policy.',
    },
    ne: {
      title: 'नीति अनुसन्धान प्रतिष्ठान (PRI), विश्वविद्यालय र मन्त्रालयबीच शोध–सहकार्य पुल निर्माण',
      question:
        'विश्वविद्यालयका शोधपत्र पुस्तकालयमा थन्किने र मन्त्रालयले कपी–पेस्ट कन्सल्टेन्सी प्रतिवेदनमा खर्च गर्ने विडम्बना हटाउन प्रतिस्पर्धी नीति फेलोसिप ढाँचा प्रस्ताव गर्नुहोस् ।',
      introduction:
        'देशभित्रैको बौद्धिक र प्राज्ञिक जनशक्तिलाई सरकारी वास्तविक तथ्याङ्कसँग जोडेर व्यावहारिक नीति बनाउनु दिगो विकासको आधार हो ।',
      sections: [
        [
          '१. विश्वविद्यालय र सिंहदरबारबीचको दूरी',
          'प्राज्ञहरूसँग सरकारी अद्यावधिक डाटामा पहुँच र शोध अनुदान नहुनु तथा मन्त्रालयले व्यावसायिक फर्मसँग सतही प्रतिवेदन किन्नु मुख्य खाडल हो ।',
        ],
        [
          '२. PRI–विश्वविद्यालय नीति फेलोसिप मोडल',
          'गोपनीयता जोगाएर **अनुसन्धान माइक्रो–डाटा** विश्वविद्यालयलाई उपलब्ध गराउने, कृषि–शिक्षा प्रभाव मूल्याङ्कन प्राज्ञिक संस्थालाई दिने र युवा स्नातकका लागि **१–वर्षे नीति इन्टर्नसिप** चलाउने ।',
        ],
      ],
      conclusion:
        'डाटा पहुँच र प्रतिस्पर्धी विश्वविद्यालय शोध अनुदानले स्वदेशी प्रमाणमा आधारित नीति निर्माण सुदृढ बनाउँछ ।',
    },
    rubric: [
      ['Exposed academic-ministry isolation vs repetitive commercial desk-study contracts.', 'प्राज्ञिक दूरी र सतही कन्सल्टेन्सी प्रतिवेदन निर्भरता औँल्याइएको ।'],
      ['Proposed PRI-University micro-data fellowships and 1-year young policy internships.', 'माइक्रो–डाटा फेलोसिप र युवा नीति इन्टर्नसिप मोडल सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2313',
    subject: 'Transparency vs State Secrecy',
    marks: 5,
    sourceTitle: 'Right to Information Act 2064 (Sec. 3(3) & Sec. 27)',
    sourcePath: RTI_PDF,
    en: {
      title: 'Official Secrecy vs RTI Section 3(3) Exemptions & The "Public-Interest Override"',
      question:
        'Officials routinely cite archaic Civil Service oath/secrecy clauses or broad RTI Sec. 3(3) security exemptions to conceal public procurement contracts and audit findings. Explain how RTI Sec. 3(3) and Public-Interest Override should work.',
      introduction:
        'Democratic transparency treats openness as the rule and secrecy as a strictly narrow, time-bounded, harm-tested exception.',
      sections: [
        [
          '1. Over-Classification Under Blanket "Confidential (*Gopya*)" Stamps',
          'Under **RTI Act 2064**, only five narrow grounds (**Sec. 3(3)**—sovereignty/security, ongoing crime investigation, economic/trade stability, community harmony, personal privacy) justify withholding records—never political embarrassment over tender losses or *Beruju*.',
        ],
        [
          '2. Severability & NIC Public-Interest Override',
          'Enforce **Section 3(4) Severability** (disclosing non-sensitive contract prices while redacting personal IDs), apply strict **Harm Tests** via **National Information Commission (NIC)** appeals favoring **Public-Interest Override**, and mandate automatic **15–20 year archival declassification**.',
        ],
      ],
      conclusion:
        'Strict Sec. 3(3) harm tests, partial redaction severability, and automatic declassification replace routine "*Gopya*" secrecy stamps.',
    },
    ne: {
      title: 'सरकारी गोपनीयता बनाम सूचनाको हक ऐन दफा ३(३) का अपवाद र "सार्वजनिक हितको प्राधान्य"',
      question:
        'ठेक्का र लेखापरीक्षणका कमजोरी लुकाउन कर्मचारीले "गोप्य" छाप र दफा ३(३) को दुरुपयोग गर्ने गरेका छन् । दफा ३(३) को वास्तविक सीमा र खण्डीकरण (Severability) स्पष्ट पार्नुहोस् ।',
      introduction:
        'लोकतान्त्रिक प्रशासनमा खुलापन सामान्य नियम र गोपनीयता अत्यन्त सीमित तथा क्षति–प्रमाणित अपवाद मात्र हुन्छ ।',
      sections: [
        [
          '१. अनावश्यक "गोप्य" छाप र दफा ३(३) सीमा',
          'सूचनाको हक ऐन दफा ३(३) का ५ सीमित अपवाद (राष्ट्रिय सुरक्षा, अपराध अनुसन्धान, आर्थिक स्थिरता, सद्भाव, व्यक्तिगत गोपनीयता) बाहेक अनियमितता वा लाज लुकाउन सूचना रोक्न पाइँदैन ।',
        ],
        [
          '२. खण्डीकरण (दफा ३(४)) र सार्वजनिक हित परीक्षण',
          'व्यक्तिगत विवरण मात्र छोपेर बाँकी ठेक्का सूचना दिने (**Severability**), राष्ट्रिय सूचना आयोगबाट **सार्वजनिक हित (Public Interest Override)** मा सूचना खुलाउने र पुराना फाइल स्वचालित सार्वजनिक गर्ने नियम लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'क्षति–परीक्षण र आंशिक सूचना खण्डीकरणले अनावश्यक सरकारी गोपनीयता संस्कृति अन्त्य गर्दछ ।',
    },
    rubric: [
      ['Listed narrow RTI Sec. 3(3) grounds barring political-embarrassment secrecy stamps.', 'दफा ३(३) का ५ अपवाद र कमजोरी लुकाउन गोप्य छाप लगाउन नपाइने स्पष्ट पारिएको ।'],
      ['Applied Sec. 3(4) partial severability, harm tests, and automatic declassification.', 'दफा ३(४) खण्डीकरण, क्षति–परीक्षण र सार्वजनिक हित प्राधान्य लेखिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2314',
    subject: 'Administrative Justice & Due Process',
    marks: 10,
    sourceTitle: 'Constitution Art. 20, Local Admin Act, Forest & Land Acts',
    sourcePath: CONST_PDF,
    en: {
      title: 'Quasi-Judicial Powers of CDOs, Forest Officers & Malpot Chiefs Under Constitutional Fair-Trial Guarantees',
      question:
        'In Nepal, executive administrators—CDOs, Division Forest Officers (DFOs), and Land Revenue Chiefs—wield heavy quasi-judicial powers including asset confiscation and jail terms under special statutes. Critically audit these powers under Natural Justice and Art. 20.',
      introduction:
        'Combining prosecutor, investigator, and judge inside one executive desk creates acute natural-justice risks if unchecked by strict fair-trial standards.',
      sections: [
        [
          '1. Constitutional Tension Under Separation of Powers',
          'Special laws (Local Admin, Forest, Black-Marketing, Land Acts) grant **CDOs and DFOs** power to try offences carrying months or years of imprisonment—risking breaches of **Art. 20(9) fair trial by an impartial tribunal** when the CDO simultaneously directs police arrests.',
        ],
        [
          '2. Common Quasi-Judicial Procedural Failures',
          'Harried administrators sign pre-typed *Muchulkas* without cross-examination rights, deny poor detainees defense counsel, issue non-speaking (*Abhishasan*) cryptic orders, or stall *Sarjamin* hearings indefinitely.',
        ],
        [
          '3. Reform Path: Separating Criminal Jails From Executive Desks',
          'Transfer **all offences carrying custodial imprisonment** strictly to independent **District Courts** following Supreme Court/Rule-of-Law principles—limiting administrative desks solely to regulatory fines, civil land registration, and temporary preventive orders subject to swift **7-day District Court review**.',
        ],
        [
          '4. Mandatory Speaking Orders (*Sakaran Adesh*) & Digital Cause-Lists',
          'Require trained judicial-officer clerks assisting remaining civil quasi-judicial desks, live **online court-like *Tarikh* tracking**, and strict natural-justice checklists before any regulatory fine.',
        ],
      ],
      conclusion:
        'Returning custodial sentencing exclusively to courts while binding administrative regulatory orders to speaking-order due process protects Art. 20 liberty.',
    },
    ne: {
      title: 'प्रजिअ, वन अधिकृत र मालपोत प्रमुखको अर्धन्यायिक अधिकारमाथि निष्पक्ष सुनुवाइ (धारा २०) परीक्षण',
      question:
        'प्रजिअ र वन अधिकृतजस्ता कार्यकारी अधिकारीलाई कैद सजायसमेत गर्ने अर्धन्यायिक अधिकार दिइँदा प्राकृतिक न्याय र धारा २० को निष्पक्ष सुनुवाइ कसरी प्रभावित हुन्छ ? सुधार लेख्नुहोस् ।',
      introduction:
        'अनुसन्धानकर्ता र न्यायाधीश एउटै कार्यकारी व्यक्ति हुँदा निष्पक्ष न्यायको आधारभूत सिद्धान्तमाथि गम्भीर प्रश्न उठ्दछ ।',
      sections: [
        [
          '१. शक्ति पृथकीकरण र धारा २०(९) सँगको द्वन्द्व',
          'शान्ति–सुरक्षामा प्रहरी खटाउने प्रजिअ वा पक्राउ गर्ने वन अधिकृतले नै कैद सजाय तोक्दा "स्वतन्त्र र निष्पक्ष अदालतबाट सुनुवाइ पाउने" धारा २०(९) सँग बाझिन्छ ।',
        ],
        [
          '२. प्रक्रियागत त्रुटिहरू',
          'प्रशासकीय कार्यव्यस्तताले जिरहको मौका नदिने, वकिलविना थुन्ने र **सकारण निर्णय (Speaking Order)** नलेखी संक्षिप्त फैसला सुनाउने समस्या व्यापक छ ।',
        ],
        [
          '३. सुधार: कैद अधिकार अदालतमा र प्रशासनिक जरिवानामा कार्यविधि कडाइ',
          '**कैद सजाय हुने सबै कसुर जिल्ला अदालतमा सार्ने**; प्रशासनिक अधिकारीलाई केवल नियामक जरिवाना र निवारक आदेशमा सीमित राखी अनलाइन तारेख र सकारण आदेश अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'कैदको अधिकार अदालतमा केन्द्रित गर्नु र प्रशासनिक आदेशमा प्राकृतिक न्याय कडाइ गर्नु संवैधानिक सुधारको मूल बाटो हो ।',
    },
    rubric: [
      ['Critiqued prosecutor-judge fusion under CDO/DFO custodial powers against Art. 20(9).', 'प्रहरी/अभियोजन र न्यायाधीश एउटै हुँदा धारा २०(९) सँगको टकराव स्पष्ट पारिएको ।'],
      ['Recommended transferring custodial jail terms to District Courts plus speaking-order rules.', 'कैद अधिकार अदालतमा सार्ने र सकारण आदेश/अनलाइन तारेख सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2315',
    subject: 'Business-Friendly Municipal Governance',
    marks: 5,
    sourceTitle: 'Local Government Operation Act 2074 & Regulatory Simplification',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Measuring "Ease of Doing Public Business" for Micro-Entrepreneurs Inside Municipal Desks',
      question:
        'A young tailor, café owner, or agro-processor in Nepal must endure weeks visiting Ward, Municipality, Tax, and Food desks paying overlapping registration fees before opening legally. Design a municipal ease-of-doing-business overhaul.',
      introduction:
        'Over-regulating tiny mom-and-pop workshops pushes youth into the informal cash shadow rather than formal entrepreneurship.',
      sections: [
        [
          '1. Micro-Enterprise Compliance Friction',
          'Duplicate municipal **Business Tax (*Byabasaya Kar*)** vs provincial Cottage Industry (*Gharelu*) registrations, repeated rent-agreement notarizations, and inspector harassment discourage formal MSME registration.',
        ],
        [
          '2. 48-Hour Single-Window MSME Desk & Zero-Fee Start Window',
          'Integrate **Gharelu, Municipal Ward, and IRD PAN** via a unified **48-hour Single-Window Digital Desk**; exempt micro-startups (<Rs. 1 million turnover) from municipal registration/business taxes for their **first 2 years**; and replace arbitrary pre-opening inspections with **risk-tiered self-certification** for low-risk shops.',
        ],
      ],
      conclusion:
        'A 48-hour integrated portal, 2-year micro-startup fee holidays, and self-certification welcome informal shops smoothly into the formal economy.',
    },
    ne: {
      title: 'साना तथा लघु उद्यमीका लागि पालिकास्तरमा "सहज व्यवसाय वातावरण" (Ease of Doing Business) सुधार',
      question:
        'एउटा सानो सिलाइ, चिया पसल वा कृषि उद्योग दर्ता गर्न वडा, पालिका, घरेलु र कर कार्यालय धाउँदा हप्तौँ लाग्ने सास्ती कसरी हटाउने ? पालिका सुधार खाका लेख्नुहोस् ।',
      introduction:
        'लघु उद्यममा जटिल दर्ता र दोहोरो कर लादिँदा युवा उद्यमी औपचारिक अर्थतन्त्रमा आउनुको सट्टा अनौपचारिक क्षेत्रमा पलायन हुन्छन् ।',
      sections: [
        [
          '१. दर्ता र करको दोहोरो झन्झट',
          'घरेलु, पालिका र प्यानबीच समन्वय नहुँदा एउटै कागज पटक–पटक पेस गर्नुपर्ने र कम जोखिमका पसलमा समेत निरीक्षकको झमेला खेप्नुपरेको छ ।',
        ],
        [
          '२. ४८–घण्टे एकल विन्दु र २–वर्षे कर छुट',
          '**घरेलु, पालिका र PAN जोडिएको ४८–घण्टे डिजिटल एकल डेस्क** चलाउने, साना स्टार्टअपलाई सुरुका **२ वर्ष दर्ता/व्यवसाय कर छुट** दिने र कम जोखिमका पसलमा **स्व–प्रमाणीकरण (Self-Certification)** लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        '४८–घण्टे डिजिटल दर्ता र २–वर्षे सुरुवाती सहुलियतले साना उद्यमलाई औपचारिक र प्रतिस्पर्धी बनाउँछ ।',
    },
    rubric: [
      ['Exposed Gharelu–Municipal–PAN duplication driving micro-enterprises underground.', 'घरेलु–पालिका–प्यान दोहोरोपनले साना उद्यम अनौपचारिक बनेको औँल्याइएको ।'],
      ['Proposed 48-hour integrated desk, 2-year startup tax exemption, and self-certification.', '४८–घण्टे एकल डेस्क, २–वर्षे कर छुट र स्व–प्रमाणीकरण सुझाइएको ।'],
    ],
  }),
];
