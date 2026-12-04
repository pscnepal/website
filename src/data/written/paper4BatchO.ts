import { p4Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';
const GG_PDF = '/materials/good-governance-act-2064.pdf';
const LGOA_PDF = '/materials/local-government-operation-act-2074.pdf';
const FIN_PDF = '/materials/public-procurement-fiscal-act.pdf';
const CSA_PDF = '/materials/civil-service-act-2049.pdf';
const CORR_PDF = '/materials/corruption-prevention-act-2059.pdf';
const FED_PDF = '/materials/nepal-parichaya-federal-structure.pdf';
const GEO_PDF = '/materials/nepal-parichaya-geography.pdf';
const HERITAGE_PDF = '/materials/nepal-parichaya-culture-heritage.pdf';

export const PAPER_4_BATCH_O_QUESTIONS: WrittenQuestion[] = [
  p4Q({
    id: 'PSC-WR-4451',
    questionType: 'Case Study',
    subject: 'Consular Diplomacy & Migrant Justice',
    marks: 10,
    sourceTitle: 'Foreign Employment Act 2064 & Vienna Convention on Consular Relations',
    sourcePath: GG_PDF,
    en: {
      title: 'Case Study: Nepali Embassy Facing Foreign Employer Withholding Deceased Worker’s Remains & Unpaid Wages',
      question:
        'A 26-year-old Nepali construction worker dies in a high-rise fall abroad, and the sponsoring company refuses to release medical autopsy records, four months of unpaid wages, or hospital NOC needed for body repatriation unless the bereaved parents sign a translated waiver forfeiting workplace accident compensation. As Labor Attaché / First Secretary, act decisively.',
      introduction:
        'Exploiting grieving families’ desperation for dignified cremation to extort compensation waivers breaches both host-country labor law and international consular duties.',
      sections: [
        [
          '1. Diplomatic & Legal Leverage Diagnosis',
          '**Zero Waiver Recognition + Host Labor Jurisdiction**: Advise the family immediately via MOFA Consular Division *never* to sign any Arabic/foreign indemnity waiver—engaging Embassy-retained local pro-bono legal counsel.',
        ],
        [
          '2. Coordinated Consular Action Plan',
          '**Formal *Note Verbale* to Host Labor Ministry & Police**: Submit an urgent official Embassy Note demanding independent workplace-accident investigation logs, forensic cause-of-death reports, and statutory body-release clearance separated cleanly from civil compensation.',
          '**Mobilize Foreign Employment Board Emergency Repatriation**: Finance immediate dignified repatriation and hearse transport straight to the home village via Nepal’s Foreign Employment Welfare Fund while pursuing employer insurance/blood-money claims actively via embassy legal power-of-attorney.',
          '**Blacklist Foreign Employer & Domestic Agency**: Freeze future Nepali demand-letter attestations for the defaulting company via Department of Foreign Employment.',
        ],
      ],
      conclusion:
        'Decoupling body repatriation from forced compensation waivers and blacklisting abusive sponsors protects grieving Nepali families.',
    },
    ne: {
      title: 'घटना अध्ययन: विदेशमा मृत नेपाली श्रमिकको शव पठाउन र तलब दिन क्षतिपूर्ति त्यागपत्रमा सही गराउने रोजगारदाताको दबाब',
      question:
        'वैदेशिक रोजगारीका क्रममा निर्माण स्थलबाट खसेर एक २६-वर्षे नेपाली श्रमिकको मृत्यु भएपछि विदेशी कम्पनीले कामको दुर्घटना क्षतिपूर्ति दाबी त्याग्ने कागजमा परिवारले सही नगरेसम्म शव, अस्पताल प्रतिवेदन र ४ महिनाको तलब नछोड्ने अडान लिएको छ । श्रम सहचारी/कूटनीतिक अधिकृतले के कदम चाल्नुपर्छ ?',
      introduction:
        'शोकसन्तप्त परिवारको शव बुझ्ने मानवीय बाध्यताको फाइदा उठाउँदै क्षतिपूर्ति हक खोस्नु गम्भीर श्रम शोषण र मानवीय अन्याय हो ।',
      sections: [
        [
          '१. कूटनीतिक र कानुनी रणनीति',
          '**त्यागपत्रमा सही गर्न तत्काल रोक**: परराष्ट्रको कन्सुलर विभागमार्फत परिवारलाई क्षतिपूर्ति छोड्ने कुनै कागजमा हस्ताक्षर नगर्न सचेत गराई दूतावासको कानुन व्यवसायी नियुक्त गर्नुपर्छ ।',
        ],
        [
          '२. समन्वयात्मक कन्सुलर कारबाही',
          '**गन्तव्य देशको श्रम मन्त्रालय र प्रहरीमा कूटनीतिक नोट**: दुर्घटना छानबिन प्रतिवेदन र कानुनी क्षतिपूर्ति दाबी यथावत् राख्दै शव तुरुन्तै स्वदेश पठाउने अनुमति (NOC) का लागि औपचारिक दबाब दिनुपर्छ ।',
          '**कल्याणकारी कोषबाट शव फिर्ती र अख्तियारनामा मुद्दा**: वैदेशिक रोजगार बोर्डको कोषबाट सम्मानजनक रूपमा शव घर पुर्‍याउँदै वारेसनामामार्फत बीमा र बाँकी तलब असुलीको मुद्दा लड्नुपर्छ ।',
          '**मागपत्र प्रमाणीकरण कालोसूची**: दोषी विदेशी कम्पनी र नेपाली म्यानपावरको नयाँ श्रम स्वीकृति तत्काल रोक्नुपर्छ ।',
        ],
      ],
      conclusion:
        'शव फिर्तीलाई क्षतिपूर्ति मुद्दाबाट अलग राखी दोषी कम्पनीलाई कालोसूचीमा राख्दा पीडित परिवारले सम्मान र न्याय दुवै पाउँछन् ।',
    },
    rubric: [
      ['Separates unconditional dead-body repatriation from civil compensation waiver coercion', 'शव फिर्तीलाई क्षतिपूर्ति त्यागपत्रको सर्तसँग जोड्न अस्वीकार गरी मानवीय हक जोगाएको'],
      ['Sends diplomatic note verbale pressing host labor ministry for urgent police/NOC clearance', 'गन्तव्य देशको श्रम मन्त्रालयमा कूटनीतिक नोट पठाई तत्काल प्रहरी प्रतिवेदन र NOC दिलाएको'],
      ['Uses Foreign Employment Board fund for dignified return while blacklisting errant agency', 'बोर्डको कोषबाट शव फिर्ती र वारेसनामा मुद्दा लड्दै दोषी म्यानपावर कालोसूचीमा राखेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4452',
    questionType: 'Case Study',
    subject: 'Border Administration & Diplomatic Transit',
    marks: 10,
    sourceTitle: 'Immigration Act 2049 & District Border Security Coordination',
    sourcePath: GEO_PDF,
    en: {
      title: 'Case Study: CDO & Border Immigration Handling Stranded Third-Country Travelers During Sudden Border Seal',
      question:
        'During an emergency pre-election 72-hour international border seal, a group of 22 elderly foreign Buddhist pilgrims and two critically ill cardiac patients arrive at the closed land immigration checkpoint with valid onward visas—while local youth protest any barrier opening citing security rules. Handle this humanitarian–security dilemma.',
      introduction:
        'Election border seals target illicit movement and cross-border disruption—not stranding critically ill patients or bona-fide third-country tourists in no-man’s land.',
      sections: [
        [
          '1. Statutory Exception & Life-Safety Assessment',
          '**Medical & Bona-Fide Transit Exceptions**: Election border-closure directives consistently authorize humanitarian/emergency ambulance passages and verified third-country diplomatic/passported transit under joint security escort.',
        ],
        [
          '2. Coordinated Checkpoint Execution',
          '**Immediate Cardiac Medevac Escort First**: Dispatch Nepal Police / APF escort ambulances immediately for the two cardiac patients without waiting for bureaucratic clearance.',
          '**Verify Visas Transparently With Local Security Monitors**: Inspect the 22 pilgrims’ valid passports/e-visas jointly with Immigration and Border Force counterparts, clearing escorted bus passage strictly to nearest airport/hospital corridors while briefing protesting youths openly on humanitarian rules.',
        ],
      ],
      conclusion:
        'Transparent biometric verification and escorted humanitarian exceptions uphold election security alongside life-saving hospitality.',
    },
    ne: {
      title: 'घटना अध्ययन: ७२-घण्टे निर्वाचन सीमा नाका बन्दका बेला अलपत्र विदेशी तीर्थयात्री र गम्भीर मुटुरोगीको व्यवस्थापन',
      question:
        'निर्वाचनअघिको ७२-घण्टे अन्तर्राष्ट्रिय सीमा सिल चलिरहँदा वैध भिसा भएका २२ जना ज्येष्ठ विदेशी बौद्ध तीर्थयात्री र २ जना गम्भीर मुटुरोगी सीमा नाकामा अड्किएका छन्, तर स्थानीय युवाले सुरक्षा नियम देखाउँदै गेट खोल्न विरोध गरिरहेका छन् । प्रजिअ र अध्यागमनले के गर्ने ?',
      introduction:
        'निर्वाचनकालीन सीमा सिल अवाञ्छित घुसपैठ रोक्नका लागि हो; यसले मानवीय जीवनरक्षा र वैध पर्यटकको आकस्मिक उद्धारलाई निषेध गर्दैन ।',
      sections: [
        [
          '१. मानवीय अपवाद र सुरक्षा सन्तुलन',
          '**आकस्मिक चिकित्सा र कूटनीतिक मार्ग**: निर्वाचन सीमा निर्देशिकाले गम्भीर बिरामी एम्बुलेन्स र वैध राहदानी–भिसा भएका तेस्रो मुलुकका यात्रुलाई सुरक्षा स्कर्टिङमा मानवीय निकास दिने अपवाद राखेको हुन्छ ।',
        ],
        [
          '२. पारदर्शी नाका व्यवस्थापन',
          '**मुटुरोगीलाई तत्काल एम्बुलेन्स स्कर्टिङ**: कुनै ढिलाइ नगरी दुई गम्भीर बिरामीलाई सशस्त्र र नेपाल प्रहरीको स्कर्टिङमा नजिकको अस्पताल पठाउनुपर्छ ।',
          '**सार्वजनिक पारदर्शितासहित तीर्थयात्री निकास**: स्थानीय युवालाई मानवीय नियम र भिसा प्रमाण स्पष्ट बुझाई २२ तीर्थयात्रीको राहदानी रुजु गरी प्रहरी स्कर्टिङमा विमानस्थल वा गन्तव्यसम्म सुरक्षित पठाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'तथ्यपूर्ण भिसा रुजु, खुला संवाद र सुरक्षा स्कर्टिङसहितको मानवीय निकासले निर्वाचन सुरक्षा र मानवीय दायित्व दुवै पूरा गर्छ ।',
    },
    rubric: [
      ['Balances 48-hour election border sealing with verified humanitarian medical/diplomatic exemptions', 'निर्वाचन सिमाना सिलबीच आकस्मिक बिरामी र कूटनीतिक/तीर्थयात्री मानवीय निकास मिलाएको'],
      ['Coordinates CDO, Immigration, Police, and Indian counterpart DM via district border desk', 'प्रजिअ, अध्यागमन, सुरक्षा र समकक्षी भारतीय डीएमबीच संयुक्त सिमाना डेस्कबाट समन्वय गरेको'],
      ['Issues escorted transit passes preventing cross-border smuggling or proxy-voting risks', 'एस्कर्ट ट्रान्जिट पास जारी गरी अवैध घुसपैठ र दोहोरो मतदान जोखिम नियन्त्रण गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4453',
    questionType: 'Case Study',
    subject: 'Aid Effectiveness & Sovereign Procurement',
    marks: 10,
    sourceTitle: 'Public Procurement Act 2063 Sec. 67 & International Aid Governance',
    sourcePath: FIN_PDF,
    en: {
      title: 'Case Study: Bilateral Donor Representative Pressuring Ministry to Bypass e-GP for Tied Vendor',
      question:
        'A bilateral donor country offering a 70% concessional loan / 30% grant package for provincial hospital MRI/CT equipment insists in a side-letter on direct single-source procurement from one of its home-country manufacturers at 35% above global benchmarks—bypassing competitive e-GP rules. How should the Joint Secretary / Ministry Secretary negotiate?',
      introduction:
        'Accepting tied overpriced aid locks hospitals into costly proprietary spare-part monopolies and burdens citizens with inflated sovereign debt.',
      sections: [
        [
          '1. Legal & Debt-Sustainability Red Lines',
          '**PPA Sec. 67 Limits & Sovereign Debt Responsibility**: Under Section 67 of the PPA 2063, donor procurement rules apply *only* when expressly ratified inside formal bilateral loan treaties approved via Ministry of Finance/Cabinet—never informal donor side-letters—especially when taxpayers repay 70% concessional principal.',
        ],
        [
          '2. Principled Diplomatic Counter-Proposal',
          '**Present Objective Global Benchmark Price Data**: Show respectful TCO (Total Cost of Ownership) comparisons including 7-year helium/tube AMC maintenance costs to MOF and the donor envoy.',
          '**Propose International Competitive Bidding (ICB) With Quality Parity**: Agree on transparent open **ICB Technical Specifications** permitting donor-nation firms to compete fairly alongside global OEMs—or switch procurement strictly to the 30% pure grant equipment slice while funding core civil/tech competitively via treasury.',
        ],
      ],
      conclusion:
        'Data-backed TCO benchmarks and ICB quality standards protect sovereign debt without rupturing bilateral development partnerships.',
    },
    ne: {
      title: 'घटना अध्ययन: दातृ निकायद्वारा e-GP छलेर आफ्नै देशको महँगो कम्पनीबाट उपकरण किन्न मन्त्रालयमाथि दबाब',
      question:
        'प्रादेशिक अस्पतालका एमआरआई/सिटी स्क्यान उपकरणका लागि ७०% सहुलियत ऋण र ३०% अनुदान दिने एक द्विपक्षीय दातृ प्रतिनिधिले साइड-लेटरमार्फत विश्व बजारभन्दा ३५% महँगो आफ्नै देशको कम्पनीबाट प्रतिस्पर्धाबिना सोझै किन्न दबाब दिन्छन् । सचिव/सहसचिवले के गर्ने ?',
      introduction:
        '७० प्रतिशत ऋण नेपाली करदाताले नै तिर्नुपर्ने हुँदा दातृ सर्तको आडमा महँगो र एकाधिकारयुक्त उपकरण किन्नु दीर्घकालीन वित्तीय बोझ हो ।',
      sections: [
        [
          '१. कानुनी र ऋण दिगोपनाको सीमा',
          '**खरिद ऐन दफा ६७ र मन्त्रिपरिषद् स्वीकृति**: अर्थ मन्त्रालय र मन्त्रिपरिषद्बाट औपचारिक ऋण सम्झौतामा अनुमोदन नभएसम्म अनौपचारिक साइड-लेटरबाट सार्वजनिक खरिद नियम छल्न मिल्दैन ।',
        ],
        [
          '२. तथ्यमा आधारित कूटनीतिक वार्ता प्रस्ताव',
          '**७-वर्षे सञ्चालन लागत (TCO) तुलना प्रस्तुति**: अर्थ मन्त्रालय र दातृ दूतसमक्ष मेसिन मूल्यसँगै मर्मत–सम्भार र स्पेयर पार्ट्सको ७-वर्षे लागत तुलना मर्यादित ढंगले प्रस्तुत गर्नुपर्छ ।',
          '**अन्तर्राष्ट्रिय खुला प्रतिस्पर्धा (ICB) वा अनुदान खण्ड विभाजन**: दातृ देशका कम्पनीसमेत भाग लिन पाउने स्वच्छ **अन्तर्राष्ट्रिय प्रतिस्पर्धा (ICB)** प्रस्ताव गर्ने वा अनुदान हिस्सा मात्र दातृ नियममा राखी ऋण हिस्सा खुला प्रतिस्पर्धामा लैजानुपर्छ ।',
        ],
      ],
      conclusion:
        'तथ्यपरक जीवनचक्र लागत विश्लेषण र खुला ICB प्रस्तावले द्विपक्षीय सम्बन्ध नबिगारीकनै राष्ट्रको ऋण दायित्व जोगाउँछ ।',
    },
    rubric: [
      ['Enforces supremacy of Nepal Public Procurement Act & parliamentary Aid guidelines over side-letters', 'नेपालको खरिद ऐन र वैदेशिक सहायता नीतिको सर्वोच्चता कायम राखी गोप्य साइड-लेटर अस्वीकार गरेको'],
      ['Negotiates transparent international competitive bidding (ICB) within MoF/PPMO framework', 'अर्थ मन्त्रालय र PPMO को ढाँचामा पारदर्शी अन्तर्राष्ट्रिय बोलपत्र विकल्प प्रस्ताव गरेको'],
      ['Protects diplomatic goodwill via formal MoF treasury briefing without sacrificing e-GP accountability', 'ई-जीपी जवाफदेहिता नगुमाई कूटनीतिक संवादमार्फत दातृ निकायलाई औपचारिक जानकारी गराएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4454',
    questionType: 'Case Study',
    subject: 'Consular Fraud & Conflict-Zone Protection',
    marks: 10,
    sourceTitle: 'Foreign Employment Act 2064, Human Trafficking Act & Immigration Law',
    sourcePath: CONST_PDF,
    en: {
      title: 'Case Study: TIA Desk Uncovers Fake "Hospitality Visit Visas" Masking Conflict-Zone Mercenary Trafficking',
      question:
        'During midnight pre-boarding profiling at Tribhuvan International Airport, Immigration and Labor Desk officers notice 14 young retired security personnel holding tourist "hotel hospitality visit visas" routed via a third hub, carrying matching WhatsApp employment briefings directing them into active foreign conflict zones. Act urgently.',
      introduction:
        'Allowing deceptive conflict-zone trafficking via fake visit visas exposes Nepali youth to frontline combat deaths and triggers severe international diplomatic crises.',
      sections: [
        [
          '1. Jurisdictional & Protective Assessment',
          '**Constitutional Duty + Human Trafficking Prevention**: Deceiving citizens into conflict zones through disguised visit visas triggers Anti-Trafficking Act 2064 and Immigration off-loading authority despite valid airline tickets.',
        ],
        [
          '2. Coordinated Immediate Action',
          '**Compassionate Counseling Off-Load (Not Criminalizing Youth)**: Respectfully offload all 14 youths into a quiet TIA briefing lounge—explaining clearly that travel bans and lack of host consular access expose them to grave peril without treating the victims as criminals.',
          '**Immediate Police CIB / Anti-Human Trafficking Bureau Handover**: Record voluntary statements identifying the unlicensed sub-agents and digital WhatsApp handlers, freezing recruiter passports/bank accounts swiftly under Human Trafficking & Foreign Employment fraud prosecutions.',
        ],
      ],
      conclusion:
        'Supportive youth off-loading paired with targeted CIB prosecution of disguised conflict recruiters saves lives cleanly.',
    },
    ne: {
      title: 'घटना अध्ययन: ‘होटल भिजिट भिसा’ को आवरणमा युद्धग्रस्त क्षेत्रमा नेपाली युवा तस्करी हुन लाग्दा विमानस्थलमा रोक्का',
      question:
        'मध्यरातमा त्रिभुवन विमानस्थल प्रस्थान कक्षमा अध्यागमन र श्रम डेस्कले तेस्रो देशको ‘होटल भिजिट भिसा’ मा हिँडेका १४ पूर्व-सुरक्षाकर्मी युवाको साथमा युद्धग्रस्त क्षेत्रको लडाइँ तालिका र एउटै दलालको ह्वाट्सएप निर्देशन फेला पार्छन् । के कदम चाल्नुपर्छ ?',
      introduction:
        'भ्रामक भिजिट भिसामार्फत युद्ध क्षेत्रमा पठाउनु मानव बेचबिखन र राज्यका लागि गम्भीर जीवनरक्षा तथा कूटनीतिक संकट हो ।',
      sections: [
        [
          '१. कानुनी तथा मानवीय दायित्व',
          '**नागरिक सुरक्षा र बेचबिखन निवारण**: वास्तविक उद्देश्य लुकाएर जोखिमपूर्ण युद्ध क्षेत्रमा लैजानु मानव बेचबिखन ऐन २०६४ र अध्यागमन नियमविपरीत हो ।',
        ],
        [
          '२. तत्काल उद्धार र गिरोहमाथि कारबाही',
          '**अपराधी होइन, पीडितका रूपमा सम्मानजनक रोक (Off-load)**: १४ युवालाई थुनुवा नबनाई शान्त कक्षमा बसाई युद्ध क्षेत्रको जोखिम र कूटनीतिक सुरक्षाविहीन अवस्था स्पष्ट बुझाएर यात्रा रोक्नुपर्छ ।',
          '**प्रहरी मानव बेचबिखन ब्युरोमा दलाल पहिचान**: युवाको स्वेच्छिक बयानका आधारमा ह्वाट्सएप परिचालन गर्ने अवैध दलाल र म्यानपावर सञ्जालको बैंक खाता तथा राहदानी रोकी तत्काल फौजदारी मुद्दा चलाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'युवाहरूलाई सम्मानजनक परामर्शसहित रोक्दै पछाडिका अवैध दलालमाथि ब्युरोबाट मुद्दा चलाउँदा अमूल्य ज्यान जोगिन्छ ।',
    },
    rubric: [
      ['Halts TIA outbound offloading immediately upon trafficking red flags on tourist/hospitality visas', 'शङ्कास्पद भिजिट र हस्पिटालिटी भिसामा हुने मानव तस्करी रोक्न विमानस्थलमै प्रस्थान रोकेको'],
      ['Coordinates MoFA, CIB Anti-Human Trafficking Bureau, and Interpol alerts to rescue recruits', 'परराष्ट्र, मानव बेचबिखन ब्युरो र इन्टरपोल समन्वयबाट युद्धक्षेत्रमा अलपत्र नेपालीको उद्धार थालेको'],
      ['Prosecutes trafficking syndicates under Human Trafficking Act & Passport/Immigration fraud rules', 'मानव बेचबिखन नियन्त्रण ऐनबमोजिम गिरोहमाथि मुद्दा चलाउँदै दुर्गममा सचेतना चलाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4455',
    questionType: 'Case Study',
    subject: 'Disaster Command & False-Alarm Management',
    marks: 10,
    sourceTitle: 'DRRM Act 2074 & Glacial Lake Outburst Flood (GLOF) Telemetry SOP',
    sourcePath: GEO_PDF,
    en: {
      title: 'Case Study: GLOF Early-Warning Siren Triggering Midnight Panic Stampede in Mountain Valley',
      question:
        'At 1:30 AM, a faulty sensor at a high-altitude glacial lake (like Tsho Rolpa or Imja) triggers automated valley-wide evacuation sirens—sending panicked villagers fleeing barefoot uphill across dark cliff trails while DHM telemetry shows flat lake discharge. As District EOC Head / CDO, manage both the night crisis and public trust.',
      introduction:
        'False-positive early-warning alerts destroy community trust ("Cry Wolf" syndrome), causing citizens to ignore real catastrophic GLOFs later.',
      sections: [
        [
          '1. Rapid Sensor Cross-Check & Panic Containment',
          '**Immediate 10-Minute Dual Verification**: Contact DHM Kathmandu telemetry hub and stationed Army/Police downstream river-gauge posts instantly to verify water-level rise *before* letting rumor panic escalate.',
          '**Calm Verified Stand-Down Broadcast**: Once two independent gauges confirm zero flood surge, broadcast clear local Sherpa/Tamang/Nepali loudspeaker, radio, and SMS stand-down alerts directing villagers gently back from dangerous cliff edges with APF/Health flashlights.',
        ],
        [
          '2. Hardware Redundancy & Trust-Preserving Post-Incident Audit',
          'Disclose the **Technical Sensor Glitch Transparently** the next morning, upgrade single-sensor triggers to **Two-out-of-Three Voting Sensor Logic (Satellite + Pressure + Downstream Flow)**, and run daylight community drills.',
        ],
      ],
      conclusion:
        'Rapid downstream gauge cross-checks, calm multilingual stand-downs, and 2-of-3 voting sensor upgrades preserve life-saving GLOF trust.',
    },
    ne: {
      title: 'घटना अध्ययन: हिमताल विस्फोट (GLOF) पूर्वसूचना साइरनको मध्यरातको प्राविधिक गडबडी र भागदौड व्यवस्थापन',
      question:
        'राति १:३० बजे उच्च हिमाली तालको सेन्सर बिग्रिएर उपत्यकाभरि साइरन बज्दा गाउँलेहरू अँध्यारो भीरतिर खाली खुट्टा भाग्न थाल्छन्, जबकि जल तथा मौसम विभागको टेलिमेट्रीमा पानीको सतह सामान्य छ । प्रजिअले रात्रि संकट र जनविश्वास कसरी जोगाउने ?',
      introduction:
        'गलत पूर्वसूचना (False Alarm) ले तत्काल भीरबाट लड्ने जोखिम निम्त्याउँछ भने भविष्यमा साँचो हिमताल बाढी आउँदासमेत जनताले साइरन नपत्याउने ‘ब्वाँसो आयो’ असर पैदा गर्छ ।',
      sections: [
        [
          '१. १०-मिनेट दोहोरो प्रमाणीकरण र शान्त सन्देश',
          '**तल्लो तटीय गेज र विभागसँग तत्काल रुजु**: १० मिनेटभित्रै काठमाडौं मौसम विभाग र नदी किनारका प्रहरी चौकीबाट वास्तविक पानीको बहाव बुझी अनावश्यक हल्ला रोक्नुपर्छ ।',
          '**मातृभाषामा शान्त फिर्ती प्रसारण**: पानी नबढेको पुष्टि हुनासाथै शेर्पा/तामाङ/नेपाली भाषामा लाउडस्पिकर, स्थानीय रेडियो र टर्च–प्रहरी परिचालन गरी नागरिकलाई सुरक्षित घर फर्काउनुपर्छ ।',
        ],
        [
          '२. जनविश्वास जोगाउन प्रविधि सुधार र पारदर्शिता',
          'भोलिपल्टै प्राविधिक त्रुटि इमानदारीपूर्वक सार्वजनिक गरी **३ मध्ये २ सेन्सर (स्याटेलाइट + दबाब + नदी प्रवाह) मिलेपछि मात्र साइरन बज्ने दोहोरो प्रविधि** जडान गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'तल्लो तटीय दोहोरो रुजु, मातृभाषामा शान्त सम्बोधन र बहु-सेन्सर प्रमाणीकरण प्रविधिले पूर्वसूचना प्रणालीप्रतिको जनविश्वास टिकाइराख्छ ।',
    },
    rubric: [
      ['Issues rapid multi-channel verified GLOF sensor status stopping panic without silencing vigilance', 'सेन्सर डेटा रुजु गरी तत्काल आधिकारिक स्पष्टीकरण दिँदै भगदड रोकेर सतर्कता कायम राखेको'],
      ['Manages road-evacuation choke points, emergency lighting, and hospital triage readiness', 'भागदौडको ट्राफिक र साँघुरा बाटो व्यवस्थित गरी अस्पताल आपत्कालीन सेवा तयारी राखेको'],
      ['Audits siren hardware/false triggers and prosecutes deliberate viral panic-rumor creators', 'साइरन प्राविधिक त्रुटि मर्मत गरी जानीजानी अफवाह फैलाउनेमाथि साइबर/आपराधिक कारबाही गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4456',
    questionType: 'Case Study',
    subject: 'Remote Medevac & Triage Ethics',
    marks: 10,
    sourceTitle: 'DRRM Act 2074 & President Women Upliftment Air-Rescue Guidelines',
    sourcePath: CONST_PDF,
    en: {
      title: 'Case Study: Monsoon Landslide Traps Critical Obstetric Mother & Elderly VIP Politician Competing for Chopper',
      question:
        'After roads collapse in a Karnali district, only one light helicopter sortie has fuel/weather window before sunset—while a rural 19-year-old mother suffering severe postpartum hemorrhage at a remote health post *and* a bruised senior political leader injured mildly in a jeep skid both demand immediate airlift. Decide firmly as CDO.',
      introduction:
        'Life-saving state air-rescue assets must prioritize critical clinical survival under medical triage rules—never political rank.',
      sections: [
        [
          '1. Constitutional Equality & Clinical Triage Mandate',
          '**Life-Threatening Emergency Priority**: Under Right to Life (Art. 16), Emergency Obstetric Care guidelines, and President Women Upliftment Air-Rescue protocols, imminently fatal hemorrhage takes absolute medical precedence over stable non-critical bruising.',
        ],
        [
          '2. Transparent Medical Triage Execution',
          '**Secure Objective Clinical Scores in Writing**: Have the District Hospital MD issue a brief clinical Red/Yellow triage note certifying the mother’s immediate shock risk vs the leader’s stable vitals.',
          '**Dispatch Airlift for the Hemorrhaging Mother Immediately**: Deploy the chopper straight to the remote maternity post while assigning the District Ambulance/stabilization nursing team locally for the political leader—communicating politely yet firmly that clinical life-risk dictates aviation priority.',
        ],
      ],
      conclusion:
        'Written clinical Red/Yellow triage rules insulate CDOs from VIP interference and uphold constitutional equality of human life.',
    },
    ne: {
      title: 'घटना अध्ययन: पहिरोले बाटो थुनिँदा गम्भीर सुत्केरी आमा र सामान्य घाइते भीआईपी नेताबीच हेलिकोप्टर उद्धार छनोट',
      question:
        'कर्णालीको दुर्गम क्षेत्र पहिरोले थुनिँदा साँझ पर्नै लाग्दा एउटा मात्र हेलिकोप्टर उडान सम्भव छ, तर अत्यधिक रक्तस्राव भएकी १९-वर्षे सुत्केरी आमा र गाडी चिप्लिएर सामान्य चोट लागेका प्रभावशाली नेता दुवैले हेलिकोप्टर मागेका छन् । प्रजिअले के निर्णय लिने ?',
      introduction:
        'राज्यको आपत्कालीन हवाई उद्धार स्रोत राजनीतिक पद र पहुँचमा होइन, शुद्ध चिकित्सा आवश्यकता र जीवनरक्षाको प्राथमिकतामा चल्नुपर्छ ।',
      sections: [
        [
          '१. संवैधानिक जीवनको हक र मेडिकल ट्रयाज नियम',
          '**ज्यादै गम्भीर जीवनजोखिमको प्राथमिकता**: संविधानको धारा १६ र राष्ट्रपति महिला उत्थान हवाई उद्धार कार्यविधिअनुसार ज्यान जाने खतराबिचकी सुत्केरीले सामान्य घाइतेमाथि पूर्ण प्राथमिकता पाउँछिन् ।',
        ],
        [
          '२. पारदर्शी क्लिनिकल निर्णय र सम्मानजनक व्यवस्थापन',
          '**अस्पताल प्रमुखको लिखित रातो/पहेँलो ट्रयाज राय**: जिल्ला अस्पतालका चिकित्सकबाट दुवैको स्वास्थ्य अवस्थाको लिखित क्लिनिकल मूल्याङ्कन लिनुपर्छ ।',
          '**सुत्केरी आमालाई तत्काल हवाई उद्धार**: हेलिकोप्टर सुत्केरी आमाका लागि पठाउँदै नेतालाई स्वास्थ्यकर्मीको विशेष निगरानी र स्थानीय एम्बुलेन्स सहजीकरण गरी जीवनरक्षाको नियम विनम्रतापूर्वक स्पष्ट पार्नुपर्छ ।',
        ],
      ],
      conclusion:
        'लिखित चिकित्सा ट्रयाजको आधारमा सुत्केरी आमालाई प्राथमिकता दिनु नै प्रशासनिक साहस र मानव जीवनप्रतिको समान सम्मान हो ।',
    },
    rubric: [
      ['Applies strict medical triage priority saving postpartum hemorrhaging mother over VIP transit', 'भिआइपी सुविधाभन्दा सुत्केरी महिलाको जीवनरक्षालाई चिकित्सा ट्रयाजको सर्वोच्च प्राथमिकता दिएको'],
      ['Secures clear CDO/Incident Commander log justifying life-saving airlift dispatch', 'जीवनरक्षा उद्धार उडानको स्पष्ट लिखित कमान्ड निर्णय र लग अभिलेख सुरक्षित राखेको'],
      ['Handles VIP protocol politely via road/next sortie without risking patient golden hour', 'बिरामीको स्वर्णिम घण्टा नगुमाई विशिष्ट पाहुनालाई मर्यादित रूपमा वैकल्पिक व्यवस्था जानकारी गराएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4457',
    questionType: 'Case Study',
    subject: 'Disaster Relief Integrity & Cyber Fraud',
    marks: 10,
    sourceTitle: 'DRRM Act 2074, Electronic Transactions Act & Charity Fraud Rules',
    sourcePath: CORR_PDF,
    en: {
      title: 'Case Study: Viral Fake QR Relief-Fund Campaigns Siphoning Earthquake Donations Away From Official Accounts',
      question:
        'Hours after a devastating western Nepal earthquake, viral social-media posts displaying heart-wrenching victim photos alongside personal eSewa/Khalti/bank QR codes raise lakhs rapidly—some traced to opportunistic fraudsters having zero field presence while genuine municipal relief accounts starve. Act swiftly as District EOC / Police Coordinator.',
      introduction:
        'Exploiting disaster empathy via personal donation QRs defrauds compassionate citizens and bypasses accountable relief triage.',
      sections: [
        [
          '1. Balancing Genuine Civic Solidarity vs Unregulated Scams',
          '**Distinguish Registered Humanitarian Agencies From Personal Scams**: Encourage registered Red Cross and verified local-government/PMDRF channels while halting unverified personal wallet scams swiftly.',
        ],
        [
          '2. Coordinated FinTech & Communication Response',
          '**Trigger Urgent NRB / Payment-Switch Freeze**: Coordinate immediately with Cyber Bureau and Nepal Rastra Bank Payment Systems Dept to temporarily freeze flagged suspicious personal wallet QRs collecting disaster funds without SWC/District Disaster Committee registration.',
          '**Publish Single Verified District Disaster QR & Daily Ledger**: Launch one transparent official District/Palika Disaster Relief QR publishing daily donor inflows and ward-wise tarp/food distributions live so public trust channels cleanly into accountable aid.',
        ],
      ],
      conclusion:
        'Rapid Cyber/NRB wallet freezes paired with transparent live municipal relief dashboards stop disaster scams while welcoming honest solidarity.',
    },
    ne: {
      title: 'घटना अध्ययन: भूकम्पपछि व्यक्तिगत नक्कली क्यूआर राखेर राहत चन्दा असुल्ने भाइरल ठगी नियन्त्रण',
      question:
        'पश्चिम नेपालमा विनाशकारी भूकम्प गएको केही घण्टामै पीडितका मार्मिक फोटो र व्यक्तिगत ई-सेवा/बैंक क्यूआर राखेर सामाजिक सञ्जालबाट लाखौँ चन्दा उठाउने ठग समूह सक्रिय भएको देखियो, जबकि आधिकारिक कोषमा रकम कम छ । प्रशासनले के कदम चाल्नुपर्छ ?',
      introduction:
        'विपद्को मानवीय संवेदनामाथि खेलबाड गर्दै व्यक्तिगत खातामा पैसा बटुल्नु साइबर ठगी हो र यसले वास्तविक पीडितसम्म राहत पुग्न अवरोध गर्छ ।',
      sections: [
        [
          '१. वास्तविक मानवीय सहयोग र ठगीबीच स्पष्ट रेखा',
          '**दर्तावाला निकायको प्रोत्साहन**: समाज कल्याण परिषद्, रेडक्रस वा स्थानीय विपद् कोषमा दर्ता नभएका व्यक्तिगत वालेट चन्दा अभियान तत्काल रोक्नुपर्छ ।',
        ],
        [
          '२. फिनटेक रोक्का र पारदर्शी आधिकारिक विकल्प',
          '**साइबर ब्युरो र राष्ट्र बैंकमार्फत वालेट रोक्का**: अनुमतिबिना राहत चन्दा उठाउने संदिग्ध व्यक्तिगत क्यूआर र बैंक खाता अनुसन्धानका लागि तत्काल रोक्का गर्नुपर्छ ।',
          '**प्रत्यक्ष हिसाब देखिने आधिकारिक विपद् क्यूआर**: जिल्ला/पालिकाको आधिकारिक विपद् राहत कोषको क्यूआर जारी गरी कति रकम उठ्यो र कुन वडामा कति बाँडियो भनी **दैनिक लाइभ विवरण** सार्वजनिक गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'संदिग्ध व्यक्तिगत वालेटको द्रुत रोक्का र दैनिक हिसाब सार्वजनिक गर्ने आधिकारिक राहत क्यूआरले दाताको विश्वास र पीडितको हक दुवै जोगाउँछ ।',
    },
    rubric: [
      ['Freezes fraudulent personal QR/bank accounts immediately via NRB FIU & Cyber Bureau', 'राष्ट्र बैंक वित्तीय जानकारी एकाइ र साइबर ब्युरोमार्फत नक्कली खाता तत्काल रोक्का गरेको'],
      ['Directs all relief donations strictly to single verified Prime Minister/District Disaster Fund QRs', 'सबै राहत चन्दालाई आधिकारिक विपद् कोषको एकद्वार र प्रमाणित QR मा मात्र केन्द्रित गरेको'],
      ['Prosecutes disaster-profiteering fraud and publishes verified relief-channel advisories', 'विपद् ठगीमा कडा मुद्दा चलाउँदै प्रमाणित सहयोग च्यानल सार्वजनिक सूचना जारी गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4458',
    questionType: 'Case Study',
    subject: 'Post-Disaster Equity & Shelter Rights',
    marks: 10,
    sourceTitle: 'Constitution Art. 37 (Right to Housing), DRRM Tranche Guidelines',
    sourcePath: CONST_PDF,
    en: {
      title: 'Case Study: Post-Earthquake Shelter Criteria Excluding Female-Headed Landless Squatter Families',
      question:
        'During post-quake temporary shelter cash distribution (Rs. 50,000), a Ward Committee disqualifies 18 destroyed tin-and-mud huts belonging to widowed/landless Dalit families because the national relief guideline asks for a *Lalpurja* land-ownership deed—while landlords holding multiple concrete houses claim multiple grants per plot. Correct this injustice lawfully.',
      introduction:
        'Tie-in of humanitarian shelter aid solely to *Lalpurja* deeds compounds inequality—sheltering landlords while abandoning homeless disaster victims.',
      sections: [
        [
          '1. Humanitarian & Guideline Interpretation Clarity',
          '**Shelter Relief Protects Living Victims, Not Land Titles**: Under Constitution Art. 37/42 and NDRRMA Temporary Shelter Directives, emergency survival shelter grants permit Ward *Sarjamin* + actual household occupancy verification (*Bhog-Chalan*) where citizens lack *Lalpurjas*.',
        ],
        [
          '2. Equitable Field Execution Plan',
          '**Deploy Residency-Based Ward Verification (*Sarjamin*)**: Instruct Ward Secretaries immediately to issue verified Geo-Tagged Destruction Certificates based on actual pre-disaster family occupancy, vital-registration/voter rolls, and neighbor *Sarjamin*—enrolling all 18 landless widows cleanly.',
          '**One-Household-One-Shelter Rule Against Multiple Claims**: Cross-check NIDs to reject duplicate claims by multi-property landlords and coordinate safe municipal *Ailani* public land temporary camps.',
        ],
      ],
      conclusion:
        'Substituting geo-tagged occupancy *Sarjamin* for *Lalpurja* titles while enforcing NID de-duplication makes quake shelter humane and fair.',
    },
    ne: {
      title: 'घटना अध्ययन: लालपुर्जा नभएको निहुँमा भूकम्पपीडित भूमिहीन एकल महिलालाई अस्थायी टहरा अनुदानबाट बञ्चित गरिँदा',
      question:
        'भूकम्पपछिको रु. ५० हजार अस्थायी आवास राहत वितरणमा वडा समितिले लालपुर्जा नभएको भन्दै घर भत्किएका १८ भूमिहीन एकल महिला परिवारलाई सूचीबाट हटाएको तर धेरै घर भएका धनीलाई एकै कित्तामा अनेक किस्ता सिफारिस गरेको भेटियो । न्यायिक समाधान कसरी गर्ने ?',
      introduction:
        'विपद् राहतको उद्देश्य सम्पत्ति मालिकको जग्गा जोगाउनु होइन, घरबारविहीन भई खुला आकाशमुनि पुगेका प्रत्येक जीवित नागरिकको ज्यान र मर्यादा बचाउनु हो ।',
      sections: [
        [
          '१. मानवीय तथा निर्देशिकाको सही व्याख्या',
          '**लालपुर्जा होइन, वास्तविक बसोबास प्रमाण**: विपद् प्राधिकरणको अस्थायी आवास कार्यविधिले लालपुर्जा नहुने भूमिहीनका हकमा स्थानीय सर्जमिन र वास्तविक बसोबासलाई मान्यता दिने स्पष्ट व्यवस्था गरेको छ ।',
        ],
        [
          '२. समावेशी सच्याउने कार्ययोजना',
          '**बसोबास र सर्जमिनका आधारमा १८ परिवार समावेश**: पञ्जीकरण/मतदाता अभिलेख, स्थानीय सर्जमिन र भत्केको घरको जियो-ट्याग फोटोका आधारमा १८ भूमिहीन एकल महिलालाई तत्काल राहत सूचीमा चढाउनुपर्छ ।',
          '**‘एक वास्तविक परिवार, एक टहरा’ नियम**: एउटै घरधनीको दोहोरो दाबी राष्ट्रिय परिचयपत्रबाट हटाउँदै सुरक्षित सार्वजनिक ऐलानी जग्गामा अस्थायी आवास सुनिश्चित गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'वास्तविक बसोबास सर्जमिन र परिचयपत्र दोहोरोपन जाँचले विपद् राहतलाई धनीमुखी हुनबाट रोकी वास्तविक भूमिहीन पीडितसम्म पुर्‍याउँछ ।',
    },
    rubric: [
      ['Replaces rigid Lalpurja requirement with Ward residence proof and neighbor Muchulka affidavits', 'लालपुर्जा नहुँदा वडा बसोबास प्रमाण र सँधियार मुचुल्काका आधारमा भूकम्प राहत दर्ता खुलाएको'],
      ['Safeguards landless widows and Dalit tenants equitably inside NDRRMA reconstruction portals', 'भूमिहीन एकल महिला र विपन्न बहालवाला परिवारलाई विपद् पोर्टलमा समतामूलक समावेश गरेको'],
      ['Couples emergency cash relief with temporary safe land-lease or integrated settlement planning', 'तत्कालीन राहतसँगै सुरक्षित अस्थायी बसोबास र एकीकृत बस्ती पुनर्निर्माण योजना जोडेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4459',
    questionType: 'Case Study',
    subject: 'Cyber Incident Response & Data Recovery',
    marks: 10,
    sourceTitle: 'Electronic Transactions Act 2063 & National Cybersecurity Guidelines',
    sourcePath: GG_PDF,
    en: {
      title: 'Case Study: Municipal Server Encrypted by Ransomware With Backup Drive Still Connected Over SMB',
      question:
        'At 7:30 AM Monday, a Metropolitan Municipality’s local property-tax and building-permit database locks up with a Bitcoin ransomware note—and the IT Assistant discovers the external NAS backup drive remained permanently mounted over the same compromised Windows SMB share and got encrypted too. Only an offline monthly tape from 12 days ago exists. Lead crisis response.',
      introduction:
        'Connected "hot" backups fail against modern lateral-moving ransomware; survival requires immediate network containment and transparent recovery without paying extortion.',
      sections: [
        [
          '1. Immediate 1-Hour Cyber Containment',
          '**Disconnect, Never Pay Ransom, Preserve Forensic Images**: Immediately sever internet uplinks and isolate affected VLANs without powering off memory/logs randomly; prohibit paying Bitcoin ransoms (which funds crime and fails decryption guarantees).',
          '**Alert CERT-NP / GIDC & Cyber Bureau**: Report the breach formally within 2 hours to National Cybersecurity Monitoring Center (NCMC/GIDC) for forensic malware analysis.',
        ],
        [
          '2. Continuity & Architecture Rebuild',
          '**Clean-Room Restore From 12-Day Offline Archive + Paper Reconciliation**: Rebuild clean patched servers inside isolated GIDC cloud containers from the 12-day offline snapshot, reconciling the missing 12 days cleanly from ConnectIPS bank settlement feeds, *Malpot/Bank* challans, and GIOMS emails.',
          '**Enforce Immutable 3-2-1 Air-Gapped Backups**: Mandate MFA, zero-trust SMB bans, and immutable WORM cloud backups henceforth.',
        ],
      ],
      conclusion:
        'Rapid VLAN isolation, no-ransom discipline, ConnectIPS ledger replay, and immutable 3-2-1 backups rescue municipal services cleanly.',
    },
    ne: {
      title: 'घटना अध्ययन: नगरपालिकाको सर्भर र एउटै नेटवर्कमा जोडिएको ब्याकअप ड्राइभ दुवै र्‍यानसमवेयरले लक गर्दा',
      question:
        'सोमबार बिहान महानगरको कर तथा नक्सापास सर्भर बिटक्वाइन फिरौती माग्ने र्‍यानसमवेयरबाट लक भयो र सधैँ जोडिएकै नेटवर्क ब्याकअप ड्राइभसमेत इन्क्रिप्ट भएको भेटियो, तर १२ दिनअघिको अफलाइन ब्याकअप सुरक्षित छ । आईटी संकट नेतृत्व कसरी गर्ने ?',
      introduction:
        'नेटवर्कमा सधैँ जोडिएको ब्याकअप र्‍यानसमवेयरबाट नबच्ने हुँदा तत्काल नेटवर्क विच्छेदन, फिरौती अस्वीकार र वित्तीय लगबाट १२ दिनको डाटा पुनर्स्थापना आवश्यक हुन्छ ।',
      sections: [
        [
          '१. एक-घण्टे तत्काल साइबर नियन्त्रण',
          '**नेटवर्क अलग्याउने र फिरौती अस्वीकार**: प्रभावित सर्भरको इन्टरनेट र आन्तरिक नेटवर्क तत्काल विच्छेद गरी साइबर ब्युरो तथा राष्ट्रिय साइबर सुरक्षा अनुगमन केन्द्र (NCMC/GIDC) लाई २ घण्टाभित्रै जानकारी दिँदै बिटक्वाइन फिरौती तिर्न अस्वीकार गर्नुपर्छ ।',
        ],
        [
          '२. सफा पुनर्निर्माण र १२-दिने कारोबार मिलान',
          '**अफलाइन ब्याकअप र बैंक फिडबाट डाटा रिकभरी**: १२ दिनअघिको सफा अफलाइन ब्याकअप GIDC को सुरक्षित कन्टेनरमा लोड गरी बीचका १२ दिनको कर कारोबार कनेक्टआईपीएस/बैंक सेटलमेन्ट भौचर र जिओम्स लगबाट पुन:प्रविष्टि गर्नुपर्छ ।',
          '**३-२-१ एयर-ग्याप ब्याकअप नीति**: भविष्यका लागि अनिवार्य बहु-तह प्रमाणीकरण (MFA) र सच्याउन नमिल्ने अफलाइन क्लाउड ब्याकअप लागू गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'फिरौती नतिरी तत्काल नेटवर्क अलग्याउने, बैंक फिडबाट १२ दिनको डाटा मिलाउने र एयर-ग्याप ब्याकअप राख्ने नीति नै सुरक्षित साइबर पुनरुत्थान हो ।',
    },
    rubric: [
      ['Isolates infected municipal LAN/NAS immediately and rejects ransom payment to attackers', 'संक्रमित नेटवर्क र NAS तत्काल अलग गरी फिरौती नतिर्ने स्पष्ट सरकारी नीति अपनाएको'],
      ['Engages NITC/NCERT cyber forensics preserving logs before rebuilding from immutable offline backups', 'NITC/NCERT फरेन्सिक जाँचपछि अफलाइन सुरक्षित ब्याकअपबाट सेवा पुनःसञ्चालन गरेको'],
      ['Reconstructs interim tax/vital-event continuity via paper backups & zero-trust MFA hardening', 'कागजी अभिलेखबाट सेवा निरन्तर राखी शून्य-विश्वास MFA र ३-२-१ ब्याकअप लागू गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4460',
    questionType: 'Case Study',
    subject: 'GovTech AI Ethics & Citizen Liability',
    marks: 10,
    sourceTitle: 'National AI Readiness Norms, Good Governance Act & Administrative Law',
    sourcePath: GG_PDF,
    en: {
      title: 'Case Study: Municipal AI Citizen Chatbot Hallucinating Non-Existent Tax Exemptions Causing Counter Chaos',
      question:
        'A municipality launches an unvetted generative AI helpdesk widget on its website that confidently tells 300 small shopkeepers they qualify for a "50% COVID-era municipal property tax waiver" in 2025—prompting hundreds of angry taxpayers to mob revenue desks waving smartphone screenshots. Manage both the immediate crowd and AI governance fix.',
      introduction:
        'Deploying probabilistic LLM chatbots without strict RAG-grounding or legal disclaimers creates false citizen expectations and administrative conflict.',
      sections: [
        [
          '1. Immediate Crisis Containment',
          '**Disable Generative Widget & Issue Transparent Clarification**: Immediately take the ungrounded chatbot offline, replace it with the static verified *Finance Act Rate Chart*, and deploy senior officers at the lobby explaining respectfully—never blaming citizens for trusting an official municipal portal.',
          '**Honor Reasonable Reliance on Penalty Waivers (Not Illegal Tax Cuts)**: While illegal unauthorized tax *principal* exemptions cannot issue outside the Municipal Finance Act, waive **late-payment interest/penalties cleanly for affected citizens** appearing within 7 days due to official portal misinformation.',
        ],
        [
          '2. AI Governance & Human-in-the-Loop Safeguards',
          'Enforce strict **GovTech AI Deployment Rules**: confine civic chatbots strictly to **Retrieval-Augmented Generation (RAG) over Gazetted Municipal Bylaws only**, citing verbatim section links plus mandatory legal disclaimers (*"Statutory Gazette governs"*).',
        ],
      ],
      conclusion:
        'Suspending unvetted AI, waiving late fees fairly on reliance claims, and confining bots to cited Gazette RAG uphold digital accountability.',
    },
    ne: {
      title: 'घटना अध्ययन: नगरपालिकाको एआई च्याटबोटले नभएको ‘५०% कर छुट’ भनिदिँदा काउन्टरमा सेवाग्राहीको भीड',
      question:
        'नगरपालिकाको वेबसाइटमा राखिएको एआई च्याटबोटले ३०० साना व्यवसायीलाई गलत सूचना (Hallucination) दिँदै ‘५० प्रतिशत कर छुट पाउने’ लेखिदिएपछि स्क्रिनसट लिएर करदाताले राजस्व काउन्टर घेराउ गरेका छन् । तत्काल र दीर्घकालीन समाधान कसरी गर्ने ?',
      introduction:
        'कानुनी पाठमा पूर्ण आधारित (RAG) नगरी खुला एआई च्याटबोट सरकारी साइटमा राख्दा भ्रामक सूचना र प्रशासनिक संकट सिर्जना हुन्छ ।',
      sections: [
        [
          '१. तत्काल भीड र कानुनी विश्वास व्यवस्थापन',
          '**च्याटबोट तत्काल बन्द र विनम्र स्पष्टीकरण**: भ्रामक जवाफ दिने बोट तुरुन्त हटाई आधिकारिक आर्थिक ऐनको दररेट राख्दै नागरिकलाई दोष नलगाई प्राविधिक त्रुटिबारे विनम्र जानकारी दिनुपर्छ ।',
          '**मूल कर छुट दिन नमिल्ने, तर बिलम्ब जरिवाना मिनाहा**: कानुनबाहिर गएर मूल कर माफी दिन नमिल्ने भए पनि सरकारी वेबसाइटकै गल्तीले भ्रममा परेकाले ७ दिनभित्र आउने करदाताको **बिलम्ब शुल्क/जरिवाना माफी** गर्ने व्यावहारिक निर्णय लिनुपर्छ ।',
        ],
        [
          '२. गोभटेक एआई सुरक्षा मापदण्ड',
          'सरकारी पोर्टलका च्याटबोटलाई केवल **राजपत्रित स्थानीय ऐनको दस्तावेजभित्र सीमित (Strict RAG)** गरी प्रत्येक उत्तरमा कानुनी दफाको लिङ्क र आधिकारिक सूचना नै अन्तिम हुने डिस्क्लेमर अनिवार्य गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'बोट बन्द गरी जरिवाना मिनाहाबाट नागरिक मर्का सम्बोधन गर्नु र राजपत्र-सीमित RAG नीति लागू गर्नु नै जिम्मेवार गोभटेक शासन हो ।',
    },
    rubric: [
      ['Disables hallucinating AI tax widget immediately and clarifies statutory rates publicly', 'भ्रामक सूचना दिने एआई च्याटबोट तत्काल बन्द गरी वैधानिक कर दर स्पष्ट पारेको'],
      ['Protects taxpayers acting in good faith from penalties while adhering strictly to enacted Finance Act', 'गलत जानकारीका कारण आएका करदातालाई जरिवाना नगरी ऐनअनुसारको वास्तविक कर स्पष्ट पारेको'],
      ['Mandates human-verified deterministic calculators and clear non-binding AI disclaimers', 'कर तथा शुल्कमा नियम-आधारित क्याल्कुलेटर मात्र प्रयोग गर्ने बाध्यकारी मापदण्ड लागू गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4461',
    questionType: 'Case Study',
    subject: 'Data Privacy & Civil Registry Security',
    marks: 10,
    sourceTitle: 'Individual Privacy Act 2075, Constitution Art. 28 & Corruption Act',
    sourcePath: CONST_PDF,
    en: {
      title: 'Case Study: *Malpot* Clerk Caught Exporting Citizen Phone Numbers & Parcel Data to Private Real-Estate Brokers',
      question:
        'IT audit logs inside a District Land Revenue (*Malpot*) office uncover a contract data-entry clerk exporting Excel dumps of 18,000 senior citizens’ high-value urban parcel sizes, *Lalpurja* numbers, and mobile contacts onto a USB drive—selling "hot lead lists" to speculative land brokers and scam telemarketers. Act immediately.',
      introduction:
        'Selling citizens’ protected cadastral and personal biometric/contact data breaches Article 28 privacy rights and fuels predatory elder land-grabbing.',
      sections: [
        [
          '1. Breach of Privacy & Cyber Offenses',
          '**Individual Privacy Act 2075 & Electronic Transactions Act Sec. 47/52**: Unauthorized extraction and commercial sale of state citizen registries constitute grave criminal privacy and data-theft offenses.',
        ],
        [
          '2. Enforcement & Hardening Response',
          '**Revoke Credentials, Seize Media & File Police/Privacy Prosecution**: Suspend the clerk immediately, revoke all PAM/LRIMS database logins, seize USB drives cleanly with forensic hash logs, and lodge criminal prosecution under Privacy and Electronic Transactions Acts.',
          '**Architectural Data-Exfiltration Controls**: Disable USB mass-storage ports across frontline terminals, remove bulk Excel-export privileges from counter staff, enable **Row-Level Access Alerts**, and notify affected citizens publicly regarding scam caution.',
        ],
      ],
      conclusion:
        'USB port lockdowns, disabling bulk Excel exports, and criminal privacy prosecution safeguard citizen trust in digital land registries.',
    },
    ne: {
      title: 'घटना अध्ययन: मालपोतका कर्मचारीद्वारा १८,००० नागरिकको जग्गा र फोन विवरण जग्गा दलाललाई बेचेको खुलासा',
      question:
        'जिल्ला मालपोत कार्यालयको आईटी लग परीक्षणमा एक डाटा इन्ट्री कर्मचारीले १८,००० ज्येष्ठ नागरिकको महँगो जग्गाको कित्ता, क्षेत्रफल र मोबाइल नम्बर एक्सेलमा निकालेर जग्गा दलाललाई बेचेको फेला पर्‍यो । कार्यालय प्रमुखले के कारबाही गर्ने ?',
      introduction:
        'सरकारी अभिलेखमा रहेको नागरिकको निजी र सम्पत्ति विवरण व्यापारिक स्वार्थमा बेच्नु संविधानको धारा २८ र वैयक्तिक गोपनीयता ऐनको गम्भीर अपराध हो ।',
      sections: [
        [
          '१. गोपनीयता र साइबर कसुर पहिचान',
          '**दोहोरो अपराध**: वैयक्तिक गोपनीयता ऐन २०७५ र विद्युतीय कारोबार ऐनबमोजिम अनधिकृत डाटा संकलन तथा बिक्री फौजदारी र विभागीय कसुर हो ।',
        ],
        [
          '२. तत्काल कारबाही र प्रणालीगत सुरक्षा',
          '**युजर खारेजी, डिभाइस जफत र प्रहरी उजुरी**: सम्बन्धित कर्मचारीको लगइन तुरुन्त बन्द गरी निलम्बन/बर्खास्त प्रक्रिया र फोरेन्सिक प्रमाणसहित प्रहरीमा डाटा चोरी मुद्दा दर्ता गर्नुपर्छ ।',
          '**युएसबी लक र एक्सेल एक्सपोर्ट प्रतिबन्ध**: फ्रन्टलाइन कम्प्युटरमा पेनड्राइभ पोर्ट बन्द गर्ने, बल्क डाटा एक्सपोर्ट अधिकार हटाउने र प्रत्येक डाटा हेराइको लग अलर्ट सक्रिय गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'युएसबी बन्देज, बल्क एक्सपोर्ट रोक र कठोर गोपनीयता अभियोजनले डिजिटल भूमि अभिलेखमा नागरिकको विश्वास बचाइराख्छ ।',
    },
    rubric: [
      ['Suspends accused clerk, revokes DB credentials, and seizes devices under Privacy Act 2075', 'दोषी कर्मचारी निलम्बन गरी डाटाबेस पहुँच खोसेर वैयक्तिक गोपनीयता ऐन २०७५ अनुसार कारबाही थालेको'],
      ['Protects elder property records by flagging suspicious power-of-attorney/parcel mutations', '१८ हजार ज्येष्ठ नागरिकको जग्गा कित्तामा शङ्कास्पद नामसारी रोक्का र अतिरिक्त प्रमाणीकरण राखेको'],
      ['Notifies affected owners, audits access logs, and institutes RBAC data-export watermarks', 'पीडितलाई सूचित गरी डाटा निर्यात नियन्त्रण र भूमिका-आधारित पहुँच कडा बनाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4462',
    questionType: 'Case Study',
    subject: 'e-GP Resilience & Procurement Fairness',
    marks: 10,
    sourceTitle: 'Public Procurement Act 2063 & PPMO e-GP Contingency Guidelines',
    sourcePath: FIN_PDF,
    en: {
      title: 'Case Study: e-GP Portal Suffers 18-Minute DDoS/ISP Outage Right Before 12:00 PM Bid Submission Cutoff',
      question:
        'Ten minutes before the strict 12:00 Noon submission deadline on a Rs. 42 crore provincial bridge tender, national ISP/e-GP gateway packet loss locks out four out of seven bidders trying to upload final encrypted BOQs—while one insider bidder who uploaded at 10:15 AM demands opening bids immediately at 12:05 PM without extension. Decide fairly.',
      introduction:
        'Strict adherence to arbitrary clock cutoffs during verified portal failure destroys fair competition and hands single-bid monopolies to early uploaders.',
      sections: [
        [
          '1. Natural Justice & Procurement Integrity Principle',
          '**State Technical Failure Cannot Penalize Diligent Bidders**: When PPMO central server logs verify genuine gateway downtime during the final submission window, enforcing a technical lockout violates PPA transparency and competition norms.',
        ],
        [
          '2. Lawful Contingency Execution',
          '**Obtain Written PPMO / GIDC Outage Confirmation Immediately**: Defer envelope decryption (*Bid Opening*) at 12:05 PM temporarily—keeping already-uploaded bids 100% cryptographically sealed unread—while obtaining formal PPMO/NITC incident timestamps confirming the exact outage window.',
          '**Issue Uniform 24–48 Hour Automated Portal Extension**: Under PPMO e-GP Contingency Rules, extend the submission deadline uniformly by 24–48 hours via public e-GP bulletin so *all* prospective bidders compete fairly on equal technical footing.',
        ],
      ],
      conclusion:
        'Keeping early bids cryptographically untouched while issuing a PPMO-verified uniform extension rescues competition fairly.',
    },
    ne: {
      title: 'घटना अध्ययन: बोलपत्र बुझाउने ठीक म्यादअगावै १८ मिनेट e-GP प्रणाली अवरुद्ध हुँदाको निष्पक्ष निर्णय',
      question:
        'रु. ४२ करोडको प्रादेशिक पुल ठेक्कामा दिउँसो १२:०० बजे म्याद सकिन १० मिनेट बाँकी हुँदा e-GP पोर्टल अवरुद्ध भई ७ मध्ये ४ बोलपत्रदाता अपलोड गर्न वञ्चित भए, तर बिहानै हालिसकेको एक फर्मले म्याद नथपी १२:०५ मै बोलपत्र खोल्न दबाब दिन्छ । के गर्ने ?',
      introduction:
        'सरकारी पोर्टलको प्राविधिक अवरोधका कारण प्रतिस्पर्धीलाई बाहिर राखी एकल बोलपत्र खोल्नु खरिद ऐनको खुला प्रतिस्पर्धा सिद्धान्तविपरीत हो ।',
      sections: [
        [
          '१. खरिद न्याय र प्रतिस्पर्धा सिद्धान्त',
          '**राज्यको प्रणाली गडबडीको दण्ड बोलपत्रदातालाई होइन**: PPMO को सर्भर लगबाटै प्रणाली डाउन भएको पुष्टि हुँदा म्याद नबढाउनु प्राकृतिक न्याय र स्वच्छ प्रतिस्पर्धाविपरीत हुन्छ ।',
        ],
        [
          '२. पारदर्शी तथा कानुनसम्मत कार्यविधि',
          '**बोलपत्र नखोली PPMO बाट आधिकारिक प्राविधिक पुष्टि**: पहिले अपलोड भएको बोलपत्र इन्क्रिप्टेड रूपमै नखोली १२:०५ को प्रक्रिया स्थगित गर्दै PPMO/GIDC बाट अवरोधको लिखित समय प्रमाण लिनुपर्छ ।',
          '**२४ देखि ४८ घण्टे समान म्याद थप सूचना**: खरिद अनुगमन कार्यालयको आकस्मिक कार्यविधिअनुसार सबै इच्छुक बोलपत्रदाताका लागि पोर्टलबाटै २४–४८ घण्टा म्याद थप गरी पुनः प्रतिस्पर्धा सुनिश्चित गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'पहिलेकै बोलपत्र सुरक्षित राखी PPMO प्रमाणित म्याद थप गर्नाले निष्पक्ष प्रतिस्पर्धा र राज्यको आर्थिक हित दुवै जोगिन्छ ।',
    },
    rubric: [
      ['Collects official PPMO e-GP server downtime log confirming systemic outage at bid cutoff', 'PPMO बाट बोलपत्र बन्द समयमा प्रणाली अवरुद्ध भएको आधिकारिक प्राविधिक लग प्रमाणित गरेको'],
      ['Applies uniform 24-hour/working-day deadline extension to all bidders equally rather than ad-hoc late emails', 'इमेलबाट खामबन्दी स्वीकार नगरी सबै बोलपत्रदाताका लागि समान रूपमा म्याद थप गरेको'],
      ['Protects competitive fairness and audit defensibility under PPR Rule 31 / e-GP Directives', 'सार्वजनिक खरिद नियमावली र ई-जीपी निर्देशिकाअनुसार प्रतिस्पर्धाको निष्पक्षता सुरक्षित गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4463',
    questionType: 'Case Study',
    subject: 'Workplace Dignity & POSH Ethics',
    marks: 10,
    sourceTitle: 'Workplace Sexual Harassment Prevention Act 2071 & Civil Service Code',
    sourcePath: CSA_PDF,
    en: {
      title: 'Case Study: Inquiry Officer Pressured to Drop Sexual Harassment Probe Against Popular Senior Engineer',
      question:
        'A female junior sub-engineer files a documented complaint under the Sexual Harassment at Workplace Prevention Act 2071 attaching late-night inappropriate texts and witness corroboration against a senior project chief known for finishing targets fast—prompting colleagues to urge the Inquiry Officer to pressure her into "an apology compromise so his career isn’t ruined." Act firmly.',
      introduction:
        'Excusing workplace sexual harassment for "high technical output" creates toxic impunity and silences women civil servants across offices.',
      sections: [
        [
          '1. Statutory Mandates Under Workplace Harassment Act 2071',
          '**Prohibition of Coerced Compromise & Retaliatory Shaming**: Under Act 2071, the internal complaint officer/employer must investigate objectively within statutory timelines, ensuring survivor safety without victim-blaming.',
        ],
        [
          '2. Lawful, Impartial Inquiry Execution',
          '**Enforce Immediate Supervisory Firewall**: Reassign reporting lines immediately so the accused chief no longer signs the junior engineer’s *KaSaMu* evaluations, travel approvals, or site deployments—never transferring the complainant punitively.',
          '**Conduct Evidence-Based Confidential Inquiry**: Preserve verified message metadata and confidential witness statements, recommending proportional statutory penalties (Section 12 fine/compensation plus Civil Service Act disciplinary action) strictly on evidence regardless of the engineer’s technical popularity.',
        ],
      ],
      conclusion:
        'Separating reporting lines cleanly without punishing the complainant and enforcing evidence-based penalties builds safe public workplaces.',
    },
    ne: {
      title: 'घटना अध्ययन: ‘काम छिटो गर्ने’ वरिष्ठ इन्जिनियरविरुद्धको कार्यस्थल यौन दुव्र्यवहार उजुरी मिलापत्रमा टुङ्ग्याउन दबाब',
      question:
        'एक कनिष्ठ महिला सब-इन्जिनियरले रात्रिकालीन अश्लील म्यासेज र साक्षी प्रमाणसहित वरिष्ठ आयोजना प्रमुखविरुद्ध कार्यस्थल यौनजन्य दुव्र्यवहार निवारण ऐन २०७१ बमोजिम उजुरी दिँदा सहकर्मीहरूले ‘राम्रो काम गर्ने हाकिमको करिअर बिग्रन्छ, माफी मगाएर मिलाऊ’ भनी छानबिन अधिकृतलाई दबाब दिन्छन् । के गर्ने ?',
      introduction:
        'प्राविधिक दक्षताको आडमा कार्यस्थल यौन दुव्र्यवहारमा माफी या मिलापत्रको दबाब दिनु कानुनी दण्डहीनता र महिला कर्मचारीको मर्यादामाथिको आक्रमण हो ।',
      sections: [
        [
          '१. ऐन २०७१ अन्तर्गत बाध्यकारी दायित्व',
          '**पीडित-मैत्री र निष्पक्ष छानबिन**: कार्यस्थलमा हुने यौनजन्य दुव्र्यवहार (निवारण) ऐन २०७१ अनुसार दबाबमूलक मिलापत्र वा पीडितलाई लाञ्छना लगाउन पूर्णतः निषेध छ ।',
        ],
        [
          '२. निष्पक्ष र सुरक्षित छानबिन कार्यविधि',
          '**तत्काल प्रशासनिक दूरी (पीडितको सरुवा होइन)**: उजुरीकर्तालाई दण्डस्वरूप नसरुवा गरी आरोपित प्रमुखले कनिष्ठको कासमु वा काममा मूल्याङ्कन गर्न नपाउने गरी रिपोर्टिङ लाइन तत्काल अलग गर्नुपर्छ ।',
          '**प्रमाणमा आधारित गोप्य कारबाही**: डिजिटल म्यासेज र साक्षी बयानको वस्तुगत छानबिन गरी ऐनको दफा १२ तथा निजामती सेवा ऐनबमोजिम कडा विभागीय कारबाही र क्षतिपूर्ति सिफारिस गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'उजुरीकर्ताको सुरक्षा र पदीय प्रभावबिनाको प्रमाण-आधारित कारबाहीले निजामती सेवालाई मर्यादित र महिलामैत्री बनाउँछ ।',
    },
    rubric: [
      ['Refuses institutional whitewash protecting high-performing accused under Workplace Harassment Act 2071', 'उत्कृष्ट प्राविधिक भएकै कारण यौन दुर्व्यवहारको उजुरी दबाउने दबाब कार्यस्थल ऐन २०७१ बमोजिम अस्वीकार गरेको'],
      ['Preserves strict complainant confidentiality, protection against retaliation, and impartial fact-finding', 'उजुरीकर्ताको गोपनीयता र प्रतिशोध सुरक्षा राखी निष्पक्ष तथ्य-अनुसन्धान सम्पन्न गरेको'],
      ['Recommends statutory disciplinary penalty proportional to proven misconduct', 'प्रमाणित कसुरअनुसार कडा विभागीय तथा कानुनी कारबाही सिफारिस गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4464',
    questionType: 'Case Study',
    subject: 'Constitutional Inclusion & Administrative Authority',
    marks: 10,
    sourceTitle: 'Constitution Art. 18 & 24, Civil Service Act 2049 & LGOA Sec. 84',
    sourcePath: CONST_PDF,
    en: {
      title: 'Case Study: Merit-Appointed Dalit/Madhesi CAO Facing Hostile Local Boycott Refusing Joining Acceptance',
      question:
        'A Ministry posts a fully qualified PSC-promoted Section Officer / Under-Secretary from an underrepresented Dalit or Madhesi background as Chief Administrative Officer (CAO) of a hill rural municipality, yet local partisan youths lock the office gate demanding "a local native CAO" and uttering caste slurs. How should Ministry, CDO, and the officer respond?',
      introduction:
        'Surrendering civil service postings to caste prejudice or parochial boycotts destroys national constitutional unity and meritocratic equality.',
      sections: [
        [
          '1. Constitutional & Criminal Offenses Involved',
          '**Caste-Based Untouchability & Public-Duty Obstruction**: Denying lawful public office entry on caste or regional origin breaches Constitution Art. 18 & 24, Caste-Based Discrimination Act 2068, and criminal public-office obstruction laws.',
        ],
        [
          '2. Resolute State Protection & Lawful Assumption',
          '**Zero-Retreat Federal/CDO Security Backing**: The Ministry of Federal Affairs (MoFAGA) must *refuse* any panic transfer cancellation, while the CDO deploys Police immediately to unlock municipal gates and arrest perpetrators uttering caste slurs under the Caste-Based Discrimination Act 2068.',
          '**Dignified Joining & Community Bridge-Building**: Facilitate formal lawful joining alongside the Mayor/Chair’s public welcome speech, letting the CAO immediately win local confidence through clean, non-partisan SuTRA delivery and transparent public hearings.',
        ],
      ],
      conclusion:
        'Firm CDO gate-opening protection paired with zero-retreat Ministry backing defends constitutional equality and national civil-service integration.',
    },
    ne: {
      title: 'घटना अध्ययन: दलित/मधेशी समुदायबाट खटिएका प्रमुख प्रशासकीय अधिकृतलाई ‘स्थानीय चाहिने’ भन्दै जातीय विभेदसहित प्रवेश रोक',
      question:
        'संघीय मन्त्रालयले योग्यताक्रमबाट खटाएका दलित/मधेशी समुदायका प्रमुख प्रशासकीय अधिकृतलाई एक पहाडी गाउँपालिकाका केही समूहले ‘हाम्रै स्थानीय चाहिन्छ’ भन्दै जातीय गालीगलौजसहित कार्यालय गेटमा तालाबन्दी गर्छन् । मन्त्रालय र प्रजिअले के कदम चाल्नुपर्छ ?',
      introduction:
        'जातीय वा क्षेत्रीय पूर्वाग्रहका अगाडि निजामती पदस्थापन फिर्ता लिनु संविधानको धारा १८/२४, योग्यता प्रणाली र राष्ट्रिय एकताको पराजय हुन्छ ।',
      sections: [
        [
          '१. संवैधानिक तथा फौजदारी कसुर पहिचान',
          '**जातीय छुवाछूत तथा सरकारी काममा अवरोध**: जन्म, जात वा क्षेत्रका आधारमा सार्वजनिक पदमा अवरोध गर्नु जातीय भेदभाव तथा छुवाछूत कसुर ऐन २०६८ र सरकारी काम अवरोधसम्बन्धी अपराध हो ।',
        ],
        [
          '२. दृढ राज्य संरक्षण र सम्मानजनक पदबहाली',
          '**सरुवा फिर्ता नलिने र प्रहरी कारबाही**: संघीय मामिला मन्त्रालयले दबाबमा सरुवा बदर नगरी प्रजिअमार्फत तत्काल गेटको ताला खोली जातीय दुव्र्यवहार गर्नेमाथि कानुनी मुद्दा चलाउनुपर्छ ।',
          '**ससम्मान पदबहाली र पारदर्शी कार्यसम्पादन**: अध्यक्ष र सरोकारवालाको साथमा पदबहाली गराई निष्पक्ष सेवा र सार्वजनिक सुनुवाइमार्फत समुदायमा विश्वास निर्माण गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'सरुवा अडान र जातीय दुव्र्यवहारविरुद्ध कडा कानुनी संरक्षणले संवैधानिक समावेशिता र एकीकृत निजामती सेवाको गरिमा जोगाउँछ ।',
    },
    rubric: [
      ['Condemns caste-based social boycott unequivocally as punishable crime under Untouchability Act 2068', 'दलिता/मधेसी प्रप्रअविरुद्धको जातीय बहिष्कारलाई छुवाछुत ऐन २०६८ अनुसार दण्डनीय अपराध ठहर गरेको'],
      ['Protects CAO’s statutory authority, safety, and civil-service dignity with CDO/Police backing', 'प्रजिअ र प्रहरी सुरक्षासहित प्रमुख प्रशासकीय अधिकृतको कानुनी अधिकार र मर्यादा कायम राखेको'],
      ['Prosecutes ringleaders under Civil Service discipline and Anti-Untouchability laws without transfer capitulation', 'दबावमा सरुवा नगरी उक्साउनेमाथि विभागीय र फौजदारी कारबाही अगाडि बढाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4465',
    questionType: 'Case Study',
    subject: 'Civil Service Justice & Pension Rights',
    marks: 10,
    sourceTitle: 'Civil Service Act 2049 Sec. 37 & Good Governance Act Citizen Service',
    sourcePath: CSA_PDF,
    en: {
      title: 'Case Study: Retiring Junior Staff’s Pension *Patta* Stalled 11 Months Over Lost 1998 *Ramana* Slip',
      question:
        'A retired 60-year-old *Kharidar* (office clerk) who faithfully served 34 years across seven remote districts has waited 11 months without a single rupee of pension because a single 1998 inter-district *Ramana* leave-tally paper burned in a 2015 district office fire—yet PIS clerks insist he "bring the original 1998 copy" personally. Resolve this bureaucratic cruelty cleanly.',
      introduction:
        'Holding lifelong retired servants hostage for lost internal state records from decades past breaches natural justice and compassionate governance.',
      sections: [
        [
          '1. Administrative Error & Fiduciary Failure',
          '**Internal Archival Loss Is the State’s Burden—Not the Retiree’s**: Under Civil Service Rules and Pension Records Office (*Nijamati Kitabkhana*) protocols, citizens cannot be penalized for state-building fires destroying old transfer slips.',
        ],
        [
          '2. Fast-Track Compassionate Resolution',
          '**Secondary Corroboration From Payroll & Provident Fund (EPF) Trails**: Reconstruct the missing 1998 service month immediately using secondary official proof—*Karmachari Sanchaya Kosh* (EPF) uninterrupted monthly deduction ledgers, *Sheet Roll* annual increment records, or receiving-office joining *Haziri* extracts.',
          '**Authorize Provisional Pension Immediately**: Under Civil Service Rules, compute and release **Provisional 90% Pension Within 7 Days** while completing final *Kitabkhana* verification internally via `@gov.np` rather than forcing an old retiree to travel across districts.',
        ],
      ],
      conclusion:
        'Using EPF deduction trails and releasing instant provisional pensions corrects bureaucratic cruelty toward lifelong public servants.',
    },
    ne: {
      title: 'घटना अध्ययन: २५ वर्षअघिको जलेको रमाना पत्रका कारण अवकाशप्राप्त कर्मचारीको पेन्सनपट्टा ११ महिनादेखि रोक्का',
      question:
        'सात वटा दुर्गम जिल्लामा ३४ वर्ष सेवा गरी अवकाश पाएका ६०-वर्षे खरिदारको पेन्सन फाइल वि.सं. २०५५ सालको एउटा सरुवा रमाना कागज आगलागीमा जलेको निहुँमा ११ महिनादेखि अड्किएको छ र कर्मचारीले ‘पुरानो जिल्लाबाटै सक्कल ल्याउन’ भन्दै फर्काइरहेका छन् । कसरी निकास दिने ?',
      introduction:
        'राज्यकै अभिलेख आगलागीमा नष्ट भएको दोष निवृत्त वृद्ध कर्मचारीमाथि थोपरेर जीवननिर्वाहको पेन्सन रोक्नु अमानवीय र सुशासनविपरीत हो ।',
      sections: [
        [
          '१. प्रशासनिक त्रुटिको बोझ पहिचान',
          '**आन्तरिक अभिलेख दायित्व राज्यकै हो**: सेवाग्राही वा अवकाशप्राप्त कर्मचारीसँग पुरानो सरकारी अभिलेख खोज्न लगाउनु प्राकृतिक न्याय र निजामती सेवा नियमावलीविपरीत हो ।',
        ],
        [
          '२. वैकल्पिक प्रमाण र तत्काल अन्तरिम पेन्सन समाधान',
          '**संचय कोष र सिटरोलबाट द्वितीय प्रमाण मिलान**: कर्मचारी संचय कोषको नियमित मासिक कट्टी अभिलेख, सिटरोल (Sheet Roll) को तलब वृद्धि र पछिल्लो कार्यालयको हाजिरीबाट त्यो वर्षको निरन्तर सेवा तुरुन्त प्रमाणित गर्नुपर्छ ।',
          '**७ दिनभित्र अस्थायी पेन्सन निकासा**: निजामती किताबखाना र कार्यालयबीच `@gov.np` बाटै आन्तरिक पत्राचार गरी ७ दिनभित्र **अस्थायी निवृत्तिभरण सुरु** गरिदिनुपर्छ ।',
        ],
      ],
      conclusion:
        'संचय कोषजस्ता द्वितीय प्रमाणबाट सेवा पुष्टि र ७-दिने अस्थायी पेन्सनले अवकाशप्राप्त राष्ट्रसेवकलाई तत्काल न्याय दिलाउँछ ।',
    },
    rubric: [
      ['Breaks archival paralysis by reconstructing 1998 service history via Treasury/Salary/Oath secondary records', 'जलेको रमानाको सट्टा कोलेनिका तलब, सिटरोल र साक्षी मुचुल्काबाट वैकल्पिक सेवा अभिलेख प्रमाणित गरेको'],
      ['Invokes PIS/Nijamati Kitabkhana special verification committee rather than blocking 11-month pension', '११ महिना पेन्सन रोक्नुको सट्टा निजामती किताबखानाको विशेष प्रमाणीकरण समितिबाट निकास निकालेको'],
      ['Orders immediate provisional pension release and penalizes negligent file-sitting', 'तत्काल अस्थायी पेन्सन निकासा गरी फाइल अड्काउने गैरजिम्मेवार कर्मचारीलाई सचेत गराएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4466',
    questionType: 'Case Study',
    subject: 'Whistleblower Protection & Retaliatory Transfers',
    marks: 10,
    sourceTitle: 'RTI Act 2064 Sec. 29 & Civil Service Act Sec. 18 (Transfer Tenure)',
    sourcePath: CSA_PDF,
    en: {
      title: 'Case Study: Health Storekeeper Transferred Overnight to Remote Post After Reporting Expired Vaccines',
      question:
        'Two weeks after a provincial vaccine storekeeper submitted a documented RTI Section 29 whistleblower dossier alerting OAG and CIAA about a Rs. 1.8 crore expired cold-chain batch quietly pushed to hill health posts by his Director, he receives a mid-term punitive transfer order sending him 600 km away before completing six months at post. Decide the Secretary’s intervention.',
      introduction:
        'Retaliatory mid-term transfers crush anti-corruption courage across the civil service unless Secretaries enforce Section 29 protections strictly.',
      sections: [
        [
          '1. Statutory Violations Identified',
          '**Breach of Transfer Tenure (Sec. 18 CSA) + Illegal Retaliation (Sec. 29 RTI Act)**: Transferring a good-faith whistleblower mid-tenure violates Civil Service Act minimum tenure stability and Section 29 anti-retaliation protections.',
        ],
        [
          '2. Principled Departmental Action',
          '**Cancel Retaliatory Transfer Order Instantly**: As Ministry Secretary, freeze and annul the punitive transfer immediately under administrative review—protecting the storekeeper’s physical/career safety.',
          '**Suspend Director Pending Cold-Chain Inquiry & Recall Batch**: Order immediate recall of any distributed suspect vaccine batches across hill clinics while assigning an independent investigation team to audit the Director’s batch disposal irregularities.',
        ],
      ],
      conclusion:
        'Nullifying retaliatory transfers and suspending accused supervisors restores whistleblower confidence and child vaccine safety.',
    },
    ne: {
      title: 'घटना अध्ययन: म्याद गुज्रिएको खोप भण्डार भण्डाफोर गर्ने कर्मचारीलाई रातोरात दुर्गममा प्रतिशोधपूर्ण सरुवा',
      question:
        'रु. १.८ करोडको म्याद नाघेको खोप पहाडी चौकीमा पठाउन लागेको सूचनाको हक ऐन दफा २९ बमोजिम भण्डाफोर गरेको दुई सातामै स्वास्थ्य भण्डारपाललाई ६ महिनासमेत नपुग्दै ६०० किमि टाढा प्रतिशोधपूर्ण सरुवा गरियो । मन्त्रालय सचिवले के कदम चाल्नुपर्छ ?',
      introduction:
        'भ्रष्टाचार र जनस्वास्थ्यमाथिको खेलबाड उजागर गर्ने कर्मचारीलाई दण्डित गरिँदा समग्र निजामती प्रशासनमा सत्य बोल्ने साहस समाप्त हुन्छ ।',
      sections: [
        [
          '१. दोहोरो कानुनी उल्लङ्घन',
          '**दफा १८ सरुवा अवधि र दफा २९ सुराकी सुरक्षा भङ्ग**: अवधि नपुगी प्रतिशोधस्वरूप सरुवा गर्नु निजामती ऐन र सूचनाको हक ऐन दफा २९ को स्पष्ट उल्लङ्घन हो ।',
        ],
        [
          '२. सचिवको निर्णायक हस्तक्षेप',
          '**प्रतिशोधपूर्ण सरुवा तत्काल बदर**: मन्त्रालय सचिवले विभागीय पुनरावलोकनमार्फत उक्त सरुवा आदेश तुरुन्त खारेज गरी भण्डारपालको पद र सुरक्षा संरक्षण गर्नुपर्छ ।',
          '**खोप ब्याच फिर्ता र निर्देशकमाथि छानबिन**: पहाड पठाइएका संदिग्ध खोप तत्काल फिर्ता बोलाई स्वतन्त्र छानबिन नटुङ्गिएसम्म निर्देशकलाई जिम्मेवारीबाट अलग राखी कारबाही प्रक्रिया थाल्नुपर्छ ।',
        ],
      ],
      conclusion:
        'प्रतिशोधपूर्ण सरुवा रद्द गरी दोषी निर्देशकमाथि छानबिन गर्नाले इमानदार सुराकी संरक्षण र खोप सुरक्षा दुवै सुनिश्चित हुन्छ ।',
    },
    rubric: [
      ['Flags suspicious sudden transfer right after whistleblower audit disclosure as unlawful retaliation', 'अनियमितता उजागर गरेलगत्तै गरिएको सरुवालाई प्रतिशोधात्मक कारबाही ठहर गरी रोकेको'],
      ['Invokes Good Governance Act whistleblower safeguards and requests PSC/Ministry stay review', 'सुशासन ऐनको सूचक संरक्षण व्यवस्था र लोक सेवा/मन्त्रालयमा सरुवा पुनरावलोकन माग गरेको'],
      ['Seals contested store ledgers immediately for CIAA/OAG forensic audit continuity', 'विवादित जिन्सी खाता सिलबन्दी गरी अख्तियार/महालेखा छानबिन निरन्तर राखेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4467',
    questionType: 'Case Study',
    subject: 'Human-Wildlife Conflict & Mob De-Escalation',
    marks: 10,
    sourceTitle: 'National Parks Act 2029, Wildlife Compensation Guidelines & Crisis SOP',
    sourcePath: GEO_PDF,
    en: {
      title: 'Case Study: Fatal Tiger Attack Sparks Angry Mob Threatening to Torch Buffer-Zone Range Post',
      question:
        'After a man-eating tiger kills a fodder-collecting villager along a Chitwan/Bardiya buffer-zone trail—the third fatality in two months—300 grief-stricken residents surround the Park Range Post carrying kerosene cans threatening arson unless rangers shoot the tiger unconditionally within an hour. As Chief Warden & CDO, manage this crisis.',
      introduction:
        'Grief-stricken buffer communities require decisive human-safety action and compassionate relief—not lecturing on biodiversity while bodies lie outside.',
      sections: [
        [
          '1. Immediate De-Escalation & Life-Protection',
          '**Joint Presence & Dignified Empathy Without Police Firing**: Arrive immediately alongside District Police and elected Ward Chairs, expressing sincere condolences and securing the Range Post calmly without provocative force.',
          '**Authorize Immediate Rapid-Capture Darting / Problem-Animal Protocol**: Under National Parks Act guidelines for confirmed repeat man-eaters, deploy National Trust for Nature Conservation (NTNC) / Park Veterinary darting teams, elephants, and camera-traps *visibly on the trail within hours* rather than passive delays.',
        ],
        [
          '2. Instant Relief & Structural Safety Fix',
          'Deliver **Statutory Rs. 10 Lakh Wildlife Death Relief Advance/Process** plus immediate funeral aid to the bereaved family within 48 hours alongside fast-tracking solar-electric perimeter fencing and safer stall-fed grass subsidies.',
        ],
      ],
      conclusion:
        'Visible immediate vet-darting mobilization and swift 48-hour family relief calm mob fury while protecting both villagers and endangered wildlife.',
    },
    ne: {
      title: 'घटना अध्ययन: बाघको आक्रमणबाट गाउँलेको मृत्युपछि रेन्ज पोष्टमा आगो लगाउन घेराउ गर्ने आक्रोशित भीड व्यवस्थापन',
      question:
        'दुई महिनाभित्रै तेस्रो पटक चितवन/बर्दियाको मध्यवर्ती क्षेत्रमा घाँस काट्न गएका गाउँलेलाई बाघले मारेपछि ३०० आक्रोशित स्थानीयले मट्टितेल बोकेर रेन्ज पोष्ट घेराउ गर्दै एक घण्टाभित्र बाघ नमारिए पोष्ट जलाउने चेतावनी दिएका छन् । प्रमुख वार्डेन र प्रजिअले के गर्ने ?',
      introduction:
        'लगातार मानवीय क्षति हुँदा शोकसन्तप्त समुदायसामु कोरा संरक्षण भाषणले आगोमा घिउ थप्छ; तत्काल वैज्ञानिक नियन्त्रण र द्रुत राहत नै सही मार्ग हो ।',
      sections: [
        [
          '१. तत्काल तनाव न्यूनीकरण र नरभक्षी बाघ नियन्त्रण',
          '**लाठीचार्ज नगरी संवेदनशील संवाद**: प्रजिअ, वडाध्यक्ष र वार्डेन स्वयं स्थलमा पुगी परिवारप्रति समवेदना व्यक्त गर्दै सुरक्षा घेरा शान्त रूपमा राख्नुपर्छ ।',
          '**तत्काल ‘डार्टिङ’ तथा प्राविधिक टोली परिचालन**: पटक-पटक मान्छे मार्ने बाघका लागि कानुनबमोजिम राष्ट्रिय प्रकृति संरक्षण कोष र निकुञ्जको पशु-चिकित्सक डार्टिङ टोली, हात्ती र क्यामेरा ट्रयाप केही घण्टामै स्थलगत परिचालन गरी भीडलाई ठोस कारबाही देखाउनुपर्छ ।',
        ],
        [
          '२. ४८-घण्टे किरिया/राहत र तारबार सुरक्षा',
          'मृतक परिवारलाई तत्काल किरिया खर्च र **रु. १० लाख वन्यजन्तु क्षतिपूर्ति प्रक्रिया ४८ घण्टाभित्र** अघि बढाउँदै सोलार विद्युतीय तारबार र वैकल्पिक घाँस कार्यक्रम सुरु गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'डार्टिङ टोलीको दृश्य परिचालन र ४८ घण्टाभित्रै राहत प्रक्रियाले समुदायको आक्रोश शान्त पार्दै मानव र बाघ सहअस्तित्व जोगाउँछ ।',
    },
    rubric: [
      ['Deescalates enraged crowd respectfully via CDO/Park Warden joint dialogue and rapid relief deposit', 'प्रजिअ र वार्डेनको संवाद तथा तत्काल किरिया खर्च/राहत निकासाबाट आक्रोश शान्त पारेको'],
      ['Deploys wildlife rapid-response darting/camera-trap teams distinguishing man-eater from territory', 'मानवभक्षी बाघ पहिचान गर्न क्यामेरा ट्र्याप र डार्टिङ प्राविधिक टोली तत्काल परिचालन गरेको'],
      ['Delivers full statutory family relief within 30 days and strengthens solar fencing/early alerts', '३० दिनभित्र पूर्ण राहत दिलाई मध्यवर्ती क्षेत्रमा सौर्य तारबार र पूर्वसूचना सुधारेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4468',
    questionType: 'Case Study',
    subject: 'Cross-Border Wildlife Crime & Joint Custody',
    marks: 10,
    sourceTitle: 'CITES Act 2073, Forest Act 2076 & Mutual Security Coordination',
    sourcePath: CONST_PDF,
    en: {
      title: 'Case Study: Armed Smuggling Gang Intercepted With Red-Panda Pelts & Pangolin Scales on Border River Island',
      question:
        'In a foggy midnight river patrol along the Tarai international border, an APF team intercepts three smugglers carrying 14 kg of Pangolin (*Salak*) scales and two Red Panda skins inside sacks—two suspects escape across the shallow river channel into foreign territory while one injured courier and the contraband are held on the sandbar. Execute the legal & diplomatic protocol.',
      introduction:
        'CITES Appendix-I seizures involve overlapping armed-border security, wildlife forensics, and cross-border mutual policing.',
      sections: [
        [
          '1. Immediate Field Triage & Evidence Chain Integrity',
          '**Medical Care + Zero-Cross-Border Pursuit Violation**: Provide immediate first aid to the detained suspect without crossing illegally across international border pillars; film the intact sacks, GPS coordinates, and scale weight on the spot before moving.',
          '**Formal Handover From APF to Divisional Forest / National Park Authority**: Under the National Parks & CITES Act 2073, transfer the suspect and sealed CITES exhibits formally with joint *Muchulka* custody to the authorized Divisional Forest Officer / Investigation Officer within 24 hours.',
        ],
        [
          '2. Cross-Border Intelligence & Financial Tracing',
          'Exchange suspect biometrics and phone call-detail records (CDRs) swiftly via **Interpol / Wildlife Crime Control Bureau (WCCB) & Border District Counterpart Flag-Meetings** to arrest the escaped kingpins while invoking AMLA financial asset tracing.',
        ],
      ],
      conclusion:
        'Respecting international border boundaries while transferring sealed CITES exhibits to DFO investigators and WCCB networks ensures solid convictions.',
    },
    ne: {
      title: 'घटना अध्ययन: सीमा नदी टापुमा सालकको खपटा र रेड पाण्डाको छालासहित सशस्त्र तस्कर पक्राउ र कूटनीतिक कार्यविधि',
      question:
        'सीमा नदी गस्तीका क्रममा सशस्त्र प्रहरीले राति १४ किलो सालकको खपटा र २ थान रेड पाण्डाको छालासहित तस्कर टोली समात्दा दुई जना छिमेकी देशतर्फ भागे र एक घाइते भरिया तथा सामग्री बालुवा टापुमा नियन्त्रणमा आए । कानुनी र सीमा समन्वय कार्यविधि के हुन्छ ?',
      introduction:
        'संकटापन्न साइटिस (CITES) अनुसूची-१ वन्यजन्तु अपराधमा सीमा मर्यादा, प्रमाण शृङ्खला र सीमापार सुरक्षा सूचना आदानप्रदान एकसाथ मिलाउनुपर्छ ।',
      sections: [
        [
          '१. स्थलगत उपचार, सीमा मर्यादा र वन कार्यालयमा हस्तान्तरण',
          '**अन्तर्राष्ट्रिय सीमा ननाघी उपचार र भिडियो मुचुल्का**: घाइते आरोपीलाई प्राथमिक उपचार दिँदै सीमा स्तम्भ ननाघी स्थलगत जीपीएस, फोटो–भिडियो मुचुल्का तयार पार्नुपर्छ ।',
          '**२४ घण्टाभित्र डिभिजन वन/निकुञ्ज अनुसन्धानमा हस्तान्तरण**: साइटिस ऐन २०७३ र वन ऐनअनुसार सशस्त्र प्रहरीले सिलबन्दी प्रमाण र पक्राउ व्यक्ति रीतपूर्वक वन अनुसन्धान अधिकृतलाई बुझाउनुपर्छ ।',
        ],
        [
          '२. सीमापार सञ्जाल र सम्पत्ति शुद्धीकरण अनुसन्धान',
          'पक्राउ परेकाको कल विवरण र तस्करको हुलिया **सीमावर्ती सुरक्षा बैठक (Counterpart Meeting) र वन्यजन्तु अपराध नियन्त्रण ब्युरो (WCCB)** मार्फत आदानप्रदान गरी मुख्य नाइके र अवैध वित्तीय सञ्जालमाथि कारबाही गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'सीमा मर्यादाभित्रको भिडियो मुचुल्का, वन निकायमा २४-घण्टे हस्तान्तरण र सीमापार सूचना आदानप्रदानले साइटिस तस्करी सञ्जाल भत्काउँछ ।',
    },
    rubric: [
      ['Secures live protected Pangolin/Red Panda immediately with specialized wildlife veterinary care', 'उद्धार गरिएका सालक र हाब्रेलाई तत्काल विशेषज्ञ पशु चिकित्सा र सुरक्षित वासस्थानमा राखेको'],
      ['Maintains watertight digital/video chain-of-custody and DNA sampling for CITES prosecution', 'CITES र राष्ट्रिय निकुञ्ज ऐनअनुसार मुद्दाका लागि भिडियो र डीएनए प्रमाण सुरक्षित राखेको'],
      ['Executes joint border intelligence sweep dismantling wider cross-border trafficking syndicate', 'सिमानापार तस्करी सञ्जाल भत्काउन संयुक्त सुरक्षा र भन्सार गुप्तचर कारबाही चलाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4469',
    questionType: 'Case Study',
    subject: 'Watershed Justice & Groundwater Extraction',
    marks: 10,
    sourceTitle: 'Water Resources Act 2049 Sec. 7 & Local Environment Governance',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Case Study: Private Bottled-Water Borewell Extraction Drying Three Rural Springs Above Dalit & Tamang Wards',
      question:
        'A politically backed private bottled-water factory drills two 180-meter deep industrial borewells right above an ancient hill spring cluster, causing traditional stone spouts (*Dhunge Dhara*) serving 280 households in two wards to drop to a trickle during dry April. Villagers surround the factory gate. Decide as CAO and CDO.',
      introduction:
        'Under Water Resources Act Section 7, domestic drinking water holds supreme statutory priority over commercial industrial bottling.',
      sections: [
        [
          '1. Statutory Priority Hierarchy (Sec. 7 Water Resources Act)',
          '**Drinking Water Priority Over Commercial Industry**: Commercial groundwater extraction cannot legally deplete existing community drinking-water springs regardless of municipal business registration.',
        ],
        [
          '2. Hydrological Audit & Protective Administrative Order',
          '**Issue Immediate Temporary Borewell Pump Suspension**: Order temporary suspension of deep commercial pumping jointly under LGOA & Water Resources rules pending independent hydrogeological pump-drawdown tests.',
          '**Commission Hydrogeological Aquifer Audit**: Deploy Provincial Water/Groundwater engineers to verify hydraulic interference with the spring recharge zone; permanently revoke/relocate the industrial borewell if causality confirms, while requiring **Mandatory Recharge Ponds & Alternate Piped Supply Restitution** from the factory.',
        ],
      ],
      conclusion:
        'Invoking Section 7 drinking-water priority and hydrogeological pump-tests safeguards rural village springs over commercial bottling profits.',
    },
    ne: {
      title: 'घटना अध्ययन: निजी मिनरल वाटर उद्योगको डिप बोरिङले २८० घरधुरीको परम्परागत ढुङ्गेधारा र मुहान सुक्दा',
      question:
        'गाउँको पानी मुहान ठीक माथि एक निजी बोतलबन्द पानी कारखानाले १८० मिटर गहिरो डिप बोरिङ चलाएपछि चैत–वैशाखमा २८० घरधुरीको परम्परागत मुहान सुकेको छ र आक्रोशित गाउँलेले कारखाना घेरेका छन् । प्रमुख प्रशासकीय अधिकृत र प्रजिअले के निर्णय लिने ?',
      introduction:
        'जलस्रोत ऐन २०४९ को दफा ७ ले व्यावसायिक तथा औद्योगिक पानी उपयोगभन्दा पहिले नागरिकको आधारभूत खानेपानी हकलाई सर्वोच्च प्राथमिकता दिएको छ ।',
      sections: [
        [
          '१. कानुनी प्राथमिकता क्रम पहिचान',
          '**खानेपानीको सर्वोच्च प्राथमिकता**: उद्योग दर्ता भएकै आधारमा समुदायको परम्परागत खानेपानी मुहान सुकाउने गरी भूमिगत जल दोहन गर्ने अधिकार हुँदैन ।',
        ],
        [
          '२. तत्काल पम्प रोक र जलभूगर्भीय परीक्षण',
          '**डिप बोरिङ तत्काल अस्थायी बन्द**: भीड शान्त पार्दै र मुहान जोगाउन जलभूगर्भीय परीक्षण नआउन्जेल व्यावसायिक पम्पिङ तुरुन्त रोक्ने आदेश जारी गर्नुपर्छ ।',
          '**स्वतन्त्र हाइड्रोजियोलोजिकल अध्ययन र स्थायी निकास**: प्रादेशिक जलस्रोत विज्ञबाट भूमिगत जल स्रोत असर प्रमाणित भए बोरिङ स्थायी रूपमा बन्द गरी उद्योगको खर्चमा रिचार्ज पोखरी र वैकल्पिक खानेपानी पुनर्स्थापना गराउनुपर्छ ।',
        ],
      ],
      conclusion:
        'दफा ७ को खानेपानी प्राथमिकता र वैज्ञानिक जलभूगर्भीय परीक्षणले व्यावसायिक दोहनबाट गाउँको परम्परागत मुहान बचाउँछ ।',
    },
    rubric: [
      ['Suspends deep borewell extraction immediately upon hydrogeological proof of spring depletion', 'मूल सुकेको जलभूगर्भीय प्रमाण देखिएलगत्तै व्यावसायिक डिप बोरिङ दोहन तत्काल रोकेको'],
      ['Enforces Constitution Art. 35 & Water Resources Act priority ranking drinking water over bottling', 'संविधान धारा ३५ र जलस्रोत ऐनअनुसार व्यापारभन्दा स्थानीय खानेपानी प्राथमिकता लागू गरेको'],
      ['Mandates recharge pits, environmental compliance audit, and equitable municipal water restoration', 'वर्षात् पानी पुनर्भरण, वातावरणीय लेखापरीक्षण र गाउँको खानेपानी मुहान पुनर्स्थापना गराएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4470',
    questionType: 'Case Study',
    subject: 'Mountain Tourism Liability & Rescue',
    marks: 10,
    sourceTitle: 'Tourism Act 2035 & Mountaineering Expedition Rules',
    sourcePath: GEO_PDF,
    en: {
      title: 'Case Study: Licensed Trekking Guide Abandons Hypothermic Foreign Client Near Thorong La Pass',
      question:
        'In an unseasonal October blizzard near Thorong La (5,416 m), a licensed trekking agency’s guide descends ahead with faster porters leaving a disoriented 58-year-old solo foreign trekker stumbling alone with frostbite—rescued hours later by passing army patrol. Handle regulatory accountability and mountain safety fixes.',
      introduction:
        'Mandatory trekking-guide laws collapse into tragic theater if guides abandon struggling clients without losing licenses or criminal accountability.',
      sections: [
        [
          '1. Fiduciary Duty & Criminal Negligence Assessment',
          '**Duty of Care Under Tourism Act & Muluki Criminal Code**: A paid licensed guide assumes direct legal duty of care over client safety; reckless abandonment in lethal high-altitude conditions constitutes grave professional misconduct and negligent endangerment.',
        ],
        [
          '2. Enforcement & Systemic Prevention',
          '**Immediate License Suspension & Agency Liability Inquiry**: Suspend the guide’s Department of Tourism license immediately upon army/police rescue *Muchulka*, initiate criminal negligence proceedings alongside revoking/fining the sponsoring trekking agency if they failed equipping satellite communicators/pulse oximeters.',
          '**Enforce Mandatory Garmin/Satellite Beacon & Acclimatization Checkpoints**: Require high-pass (>4,500 m) trekking teams registered at ACAP/TIMS posts to carry functioning satellite SOS beacons and sign joint guide–client buddy check-outs.',
        ],
      ],
      conclusion:
        'Swift license revocation for client abandonment paired with mandatory high-pass satellite beacons strengthens Nepal’s mountain-safety reputation.',
    },
    ne: {
      title: 'घटना अध्ययन: उच्च हिमपातमा थोरोङ-ला पास नजिकै इजाजतप्राप्त गाइडले बिरामी विदेशी पर्यटकलाई अलपत्र छोड्दा',
      question:
        'असोज–कात्तिकको अकस्मात् हिमपातका बेला ५,४१६ मिटर उचाइको थोरोङ-ला नजिकै एक गाइडले छिटो हिँड्ने भरियासँग तल झरेर हाइपोथर्मिया भएका ५८-वर्षे विदेशी पर्यटकलाई एक्लै छोडेका र सेनाको गस्तीले उद्धार गरेको घटनामा पर्यटन तथा सुरक्षा निकायले के कारबाही गर्ने ?',
      introduction:
        'पदयात्रामा अनिवार्य गाइड नियमको मर्म पर्यटकको जीवनरक्षा हो; संकटमा ग्राहक छाडेर भाग्ने गाइड र एजेन्सीलाई कडा जबाफदेही नबनाए नेपालको पर्यटन साख गुम्छ ।',
      sections: [
        [
          '१. कानुनी कर्तव्य भङ्ग पहिचान',
          '**हेरचाह कर्तव्य (Duty of Care) उल्लङ्घन**: पारिश्रमिक लिएर खटिएको गाइडले ज्यानमारा हिउँमा ग्राहक छाड्नु पर्यटन ऐन २०३५ अनुसार गम्भीर कसुर र मुलुकी संहिताअन्तर्गत लापरबाही अपराध हो ।',
        ],
        [
          '२. तत्काल इजाजत निलम्बन र हिमाली सुरक्षा सुधार',
          '**गाइड लाइसेन्स निलम्बन र एजेन्सी जरिवाना**: सेना र प्रहरीको उद्धार मुचुल्काका आधारमा गाइडको इजाजतपत्र तत्काल निलम्बन गरी अक्सिमिटर तथा स्याटेलाइट सञ्चार उपकरण नदिने ट्रेकिङ एजेन्सीलाई समेत कारबाही गर्नुपर्छ ।',
          '**४,५०० मिटरमाथि स्याटेलाइट एसओएस र चेकपोष्ट मिलान**: उच्च पास पार गर्ने टोलीमा स्याटेलाइट ट्र्याकर अनिवार्य गरी गाइड र पर्यटक सँगै पास भएको अभिलेख टिम्स पोष्टमा राख्नुपर्छ ।',
        ],
      ],
      conclusion:
        'गाइड इजाजत खारेजी कारबाही र उच्च हिमाली पासमा स्याटेलाइट उपकरण अनिवार्यताले नेपालको पदयात्रा सुरक्षालाई अन्तर्राष्ट्रिय स्तरको बनाउँछ ।',
    },
    rubric: [
      ['Mobilizes immediate Mustang high-altitude rescue evacuation and medical stabilization', 'मुस्ताङ उच्च हिमाली उद्धार टोली र हेलिकोप्टर/मेडिकल सहयोग तत्काल परिचालन गरेको'],
      ['Suspends guide/trekking agency licenses for gross duty-of-care abandonment & prosecutes negligence', 'पर्यटकलाई अलपत्र छाड्ने गाइड र कम्पनीको इजाजत निलम्बन गरी लापरबाही मुद्दा चलाएको'],
      ['Enforces mandatory TIMS/GPS checkpost tracking and buddy-system briefing before high passes', 'उच्च भञ्ज्याङअघि अनिवार्य TIMS/जीपीएस चेकपोस्ट दर्ता र सुरक्षा मापदण्ड कडा बनाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4471',
    questionType: 'Case Study',
    subject: 'Urban Livelihoods & Humane Street Governance',
    marks: 10,
    sourceTitle: 'Constitution Art. 33 (Right to Employment), LGOA & Urban Planning',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Case Study: Metropolitan Police Confiscating Street Carts Without Designated Evening Vendor Zones',
      question:
        'A metropolitan city clears narrow core pavements aggressively by confiscating vegetable carts and weighing scales of 350 poor street vendors—leaving single mothers weeping over spoiled produce while providing zero alternative vending markets or legal appeal channels. Propose a balanced urban street-management resolution.',
      introduction:
        'Keep-walkways-clear traffic enforcement succeeds sustainably only when paired with structured off-peak evening markets and dignified vendor registration.',
      sections: [
        [
          '1. Constitutional Balance: Pedestrian Safety vs Right to Livelihood',
          '**Proportional Enforcement Over Punitive Destitution**: Clearing congested daytime arterial sidewalks is necessary for wheelchair/pedestrian safety, yet confiscating perishable stock without alternative spaces breaches compassionate Article 33 livelihood obligations.',
        ],
        [
          '2. Constructive Dual-Track Urban Reform',
          '**Return Non-Perishable Scales & Compensate/Halt Destructive Seizures**: Immediately return confiscated weighing scales/carts upon simple registration while banning aggressive produce destruction by Municipal Police.',
          '**Establish Zoned Evening/Weekly Pedestrian *Haat* Lanes & Digital Vendor IDs**: Designate low-traffic municipal courtyards and closed-off side-streets (6 PM–9 PM) with cheap Rs. 20 daily QR stall passes exclusively for registered low-income vendors alongside accessible washrooms.',
        ],
      ],
      conclusion:
        'Combining daytime sidewalk clearance with dignified designated evening *Haat* lanes protects both pedestrians and urban poor livelihoods.',
    },
    ne: {
      title: 'घटना अध्ययन: वैकल्पिक बजार क्षेत्र नतोकी सडकछेउका साना व्यापारीका ठेलागाडा र तरकारी नगर प्रहरीद्वारा जफत',
      question:
        'महानगरले पैदलमार्ग खुलाउने नाममा ३५० विपन्न सडक व्यापारीका ठेलागाडा र तराजु जफत गरी तरकारी सड्दा एकल महिला र गरिब परिवार बिचल्लीमा परेका छन्, तर विकल्पमा कुनै बजार दिइएको छैन । सन्तुलित सहरी व्यवस्थापन समाधान प्रस्तुत गर्नुहोस् ।',
      introduction:
        'अपाङ्गतामैत्री फराकिलो पेटी खाली राख्नु आवश्यक भए पनि वैकल्पिक जीविकोपार्जन क्षेत्र नदिई गरिने बलपूर्वक खोसाइ दिगो र मानवीय हुँदैन ।',
      sections: [
        [
          '१. पैदलयात्री सुरक्षा र रोजगारीको हकबीच सन्तुलन',
          '**समानुपातिक नियमन**: दिउँसो मुख्य सडकपेटी खाली गराउनु जायज भए पनि साना व्यापारीको रोजिरोटीका साधन नष्ट गर्नु संविधानको धारा ३३ को मर्मविपरीत हुन्छ ।',
        ],
        [
          '२. सृजनात्मक सहरी समाधान',
          '**तराजु–ठेला फिर्ता र अमानवीय तोडफोड रोक**: सामान्य दर्ता गरी जफत गरिएका तराजु–ठेला तुरुन्त फिर्ता दिँदै तरकारी नष्ट गर्ने काम रोक्नुपर्छ ।',
          '**साँझपख र साप्ताहिक वैकल्पिक हाटबजार क्षेत्र**: कम ट्राफिक भएका भित्री चोक वा सरकारी खुला चौरमा साँझ ६–९ बजेसम्म वा साप्ताहिक रूपमा सस्तो रु. २० डिजिटल शुल्कमा व्यवस्थित **डिजिटल परिचयपत्रयुक्त सडक बजार क्षेत्र** तोक्नुपर्छ ।',
        ],
      ],
      conclusion:
        'तराजु फिर्ता र व्यवस्थित साँझकालीन हाटबजारको व्यवस्था गर्नाले सफा पैदलमार्ग र सहरी गरिबको सम्मानजनक जीविका दुवै सम्भव हुन्छ ।',
    },
    rubric: [
      ['Replaces violent cart seizures with humane dignity, notice protocols, and receipted asset custody', 'अमानवीय ठेला खोसाखोस रोकी मर्यादित सूचना र सुरक्षित सामग्री भण्डारण कार्यविधि लागू गरेको'],
      ['Creates designated evening/weekend vending zones balancing pedestrian flow and livelihoods', 'पैदल मार्ग नरोकिने गरी निश्चित साँझ/साप्ताहिक हाटबजार क्षेत्र निर्धारण गरेको'],
      ['Connects displaced vendors to municipal registration, food-hygiene training, and micro-credit', 'सडक व्यवसायीलाई नगर दर्ता, खाद्य स्वच्छता तालिम र वैकल्पिक रोजगारीमा आबद्ध गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4472',
    questionType: 'Case Study',
    subject: 'Public Health Persuasion & Misinformation',
    marks: 10,
    sourceTitle: 'Public Health Service Act 2075 & Community Risk Communication',
    sourcePath: GG_PDF,
    en: {
      title: 'Case Study: Rumor-Driven Vaccine Hesitancy & Boycott Blocking Measles-Rubella Drive in Three Wards',
      question:
        'During an emergency Measles–Rubella outbreak vaccination campaign across three marginalized wards, viral audio rumors alleging "child infertility" prompt parents and religious leaders to lock school doors against municipal vaccination teams—risking a deadly child outbreak. Resolve this through persuasive public administration.',
      introduction:
        'Coercive police entry into reluctant households worsens vaccine suspicion; community-trusted dialogue turns resistance into full coverage.',
      sections: [
        [
          '1. Root-Cause Diagnosis: Trust Deficit Over Coercion',
          '**Respectful Cultural Engagement**: Using police force to compel vaccinations triggers panic and long-term boycott of all routine health services.',
        ],
        [
          '2. Trusted Community Mobilization Strategy',
          '**Convene Imams, Dhamis, Mothers’ Groups & Trusted Local Doctors Immediately**: Invite respected religious leaders (*Maulanas/Priests/Faith Healers*), Female Community Health Volunteers (FCHVs), and doctors speaking the exact local dialect (*Maithili/Bhojpuri/Awadhi*) to address myths transparently—even organizing public demonstration vaccinations of respected local leaders’ own grandchildren.',
          '**Female-Led Door-to-Door House Calls + Counter-Rumor Clips**: Deploy FCHVs to answer mothers’ anxieties privately inside homes while broadcasting short factual medical videos countering the viral rumor.',
        ],
      ],
      conclusion:
        'Trusted religious/FCHV champions speaking local languages dissolve vaccine myths safely without coercive confrontation.',
    },
    ne: {
      title: 'घटना अध्ययन: ‘बाँझोपन’ को हल्लाले तीन वडामा दादुरा–रुबेला खोप अभियान बहिष्कार हुँदा सामुदायिक समाधान',
      question:
        'महामारी नियन्त्रणका लागि सञ्चालित दादुरा–रुबेला खोप अभियानका बेला ‘खोपले बाँझोपन गराउने’ भ्रामक अडियो फैलिएपछि तीन वडाका अभिभावक र धार्मिक अगुवाले विद्यालयको ढोका थुनी खोप टोलीलाई रोकेका छन् । जनस्वास्थ्य प्रशासनले कसरी विश्वास जित्ने ?',
      introduction:
        'खोप बहिष्कारमा प्रहरी बल प्रयोग गर्दा शंका झन् चर्कन्छ; समुदायका विश्वसनीय अगुवा र मातृभाषा संवादबाटै भ्रम चिर्न सकिन्छ ।',
      sections: [
        [
          '१. समस्याको जरो: विश्वासको संकट',
          '**बल होइन, विश्वास र संवाद**: जबरजस्ती खोप लगाउँदा भविष्यका नियमित खोप र अस्पताल सेवासमेत बहिष्कार हुने जोखिम रहन्छ ।',
        ],
        [
          '२. समुदाय-केन्द्रित विश्वास निर्माण रणनीति',
          '**धार्मिक अगुवा, धामी–झाँक्री र महिला स्वास्थ्य स्वयंसेविका परिचालन**: स्थानीय मौलाना, पण्डित, महिला स्वास्थ्य स्वयंसेविका (FCHV) र स्थानीय भाषा बोल्ने चिकित्सकसँग तत्काल गोलमेच गरी अगुवाका नातिनातिनालाई पहिले खोप लगाएर उदाहरण पेश गर्नुपर्छ ।',
          '**घरदैलो महिला परामर्श र तथ्यपूर्ण भिडियो खण्डन**: स्थानीय भाषामा भ्रामक अडियोको वैज्ञानिक खण्डन प्रसारण गर्दै महिला स्वास्थ्य स्वयंसेविकामार्फत आमाहरूको जिज्ञासा शान्त पार्नुपर्छ ।',
        ],
      ],
      conclusion:
        'स्थानीय धार्मिक अगुवा, महिला स्वयंसेविका र मातृभाषा संवादले खोपसम्बन्धी भ्रम मेटाएर शतप्रतिशत बालखोप कभरेज हासिल गर्छ ।',
    },
    rubric: [
      ['Engages trusted female health volunteers (FCHVs), religious leaders, and local teachers respectfully', 'महिला स्वास्थ्य स्वयंसेविका, धर्मगुरु र स्थानीय शिक्षकमार्फत सम्मानजनक समुदाय संवाद चलाएको'],
      ['Counteracts social-media vaccine rumors with transparent local adverse-event safety data', 'भ्रामक हल्ला चिर्न स्थानीय स्वास्थ्य केन्द्रको वास्तविक सुरक्षा तथ्याङ्क र परामर्श प्रयोग गरेको'],
      ['Offers respectful clinic catch-up flexibility protecting children’s Right to Health (Art. 35/39)', 'जबरजस्ती नगरी बालस्वास्थ्य हक संरक्षण गर्दै सहज खोप क्लिनिक पहुँच विस्तार गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4473',
    questionType: 'Case Study',
    subject: 'Disability Rights & Legal Capacity',
    marks: 10,
    sourceTitle: 'Rights of Persons with Disabilities Act 2074 & Constitution Art. 18/42',
    sourcePath: CONST_PDF,
    en: {
      title: 'Case Study: Deaf & Wheelchair-Using Woman Denied Property Sale Registration Over "Unable to Hear Oath"',
      question:
        'A profoundly deaf and speech-impaired adult woman possessing full mental capacity arrives at a *Malpot* (Land Revenue) office with her licensed Nepali Sign Language interpreter to legally transfer her inherited house—yet the officer refuses registration demanding a "medical guardian" claiming "she cannot verbally confirm the transaction aloud." Rectify this discrimination lawfully.',
      introduction:
        'Equating hearing or speech impairment with mental incapacity violates Article 18 Equality, Article 25 Property Rights, and the UNCRPD.',
      sections: [
        [
          '1. Constitutional & Disability-Law Breach',
          '**Full Legal Capacity of Deaf Citizens**: Under the Rights of Persons with Disabilities Act 2074 and National Civil Code, deaf and speech-impaired adults hold 100% independent legal capacity to buy, sell, and contract—never requiring guardianship.',
        ],
        [
          '2. Accessible Reasonable-Accommodation Solution',
          '**Recognize Certified Sign-Language Interpretation + Written Verification**: Accept communication smoothly via the certified Nepali Sign Language interpreter (or clear written Nepali verification if literate) recorded clearly inside *Sanakhat* video/witness logs.',
          '**Ground-Floor Desk & Office Training Directive**: Process the transfer at the accessible ground-floor *Prathamikta Kaksha* the same day, issuing a district circular training all *Malpot* and bank clerks never to conflate sensory disability with legal incapacity.',
        ],
      ],
      conclusion:
        'Using certified sign-language interpretation and written *Sanakhat* at ground-floor desks upholds disabled citizens’ equal property rights.',
    },
    ne: {
      title: 'घटना अध्ययन: ‘बोल्न र सुन्न नसक्ने’ कारण देखाई बहिरा महिलाको जग्गा पास गर्न मालपोतले अस्वीकार गर्दा',
      question:
        'पूर्ण मानसिक सक्षमता भएकी बहिरा (सुन्न–बोल्न नसक्ने) वयस्क महिला सांकेतिक भाषा दोभाषेसहित आफ्नो पैतृक घर बिक्री पास गर्न मालपोत पुग्दा अधिकृतले ‘मुखले बोलेर सनाखत गर्न नसक्ने भएकाले संरक्षक चाहिने’ भन्दै रोकिदिए । कानुनी सुधार र निर्णय के हुनुपर्छ ?',
      introduction:
        'सुन्ने वा बोल्ने शारीरिक अपाङ्गतालाई मानसिक असक्षमता ठान्नु संविधानको धारा १८/२५, अपाङ्गता अधिकार ऐन २०७४ र संयुक्त राष्ट्रसंघीय महासन्धिको घोर उल्लङ्घन हो ।',
      sections: [
        [
          '१. कानुनी क्षमताको स्पष्टता',
          '**अपाङ्गता भएका व्यक्तिको पूर्ण कानुनी क्षमता**: मुलुकी देवानी संहिता र अपाङ्गता अधिकार ऐन २०७४ ले बहिरा नागरिकलाई संरक्षकबिना नै सम्पत्ति किनबेच र करार गर्ने पूर्ण स्वतन्त्र अधिकार दिएको छ ।',
        ],
        [
          '२. उचित अनुकूलन (Reasonable Accommodation) समाधान',
          '**सांकेतिक भाषा दोभाषे र लिखित सनाखत मान्यता**: प्रमाणित नेपाली सांकेतिक भाषा दोभाषे र लिखित संवादमार्फत निजको स्वतन्त्र इच्छा पुष्टि गरी भिडियो अभिलेखसहित सोही दिन भुइँतलाको प्राथमिकता कक्षबाट लिखत पास गरिदिनुपर्छ ।',
          '**कर्मचारी सचेतना परिपत्र**: भविष्यमा कुनै अपाङ्गता भएका नागरिकले यस्तो विभेद नभोगून् भनी मालपोत र बैंकमा स्पष्ट निर्देशन जारी गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'सांकेतिक भाषा दोभाषे र लिखित सनाखतलाई मान्यता दिई सोही दिन काम गरिदिँदा अपाङ्गता भएका नागरिकको समान सम्पत्ति अधिकार सुरक्षित हुन्छ ।',
    },
    rubric: [
      ['Reverses discriminatory denial upholding Constitution Art. 18 & Disability Rights Act legal capacity', 'संविधान धारा १८ र अपाङ्गता अधिकार ऐनअनुसार बहिरा नागरिकको कानुनी सक्षमता कायम राखेको'],
      ['Provides certified Nepali Sign Language interpreter and video-recorded clear informed deed consent', 'प्रमाणित साङ्केतिक भाषा दोभाषे र भिडियो अभिलेखसहित लिखत मञ्जुरी प्रमाणीकरण गराएको'],
      ['Issues circular across all Malpot desks banning ableist barriers against deaf/non-verbal owners', 'देशभरका मालपोत फाँटमा अपाङ्गता-मैत्री अभिलेख प्रमाणिकरण परिपत्र जारी गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4474',
    questionType: 'Case Study',
    subject: 'Urban Waste Crisis & Environmental Health',
    marks: 10,
    sourceTitle: 'Solid Waste Management Act 2068 & DRRM Environmental Health Rules',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Case Study: Unmanaged Municipal Landfill Methane Fire Blanketing Two Schools in Toxic Dioxin Smoke',
      question:
        'An overflowing unlined river-terrace municipal dumpsite spontaneously ignites from trapped methane—blanketing two neighboring community schools and 400 homes in acrid plastic dioxin smoke while furious villagers blockade garbage trucks completely. As Mayor/CAO, execute both the immediate emergency and structural exit.',
      introduction:
        'Landfill methane fires create dual acute respiratory emergencies and paralyzing garbage lockouts across urban centers.',
      sections: [
        [
          '1. Immediate Health & Fire Containment (First 48 Hours)',
          '**Do NOT Spray Blindly With Water Alone—Use Inert Soil Smothering**: Deploy municipal/District excavators and fire tenders immediately to suffocate deep smoldering pockets with wet clay/sand caps while shifting the two downwind schools onto temporary clean classrooms/remote classes for 72 hours plus free N95 masks/health camps.',
          '**Honest Dialogue With Host Villagers**: Meet protesting residents respectfully alongside medical officers—committing in writing to halt raw open tipping immediately at the burning cell.',
        ],
        [
          '2. Structural Zero-Burn Waste Transition',
          'Enforce **Mandatory Household Wet–Dry Source Segregation** immediately (halving organic landfill methane by 60%), install passive landfill gas-vent pipes, and shift toward decentralized ward aerobic composting and cement-kiln RDF co-processing.',
        ],
      ],
      conclusion:
        'Soil-smothering extinguishment, temporary downwind school relocation, and household wet-dry segregation resolve toxic landfill crises sustainably.',
    },
    ne: {
      title: 'घटना अध्ययन: नगरपालिकाको ल्यान्डफिल साइटमा मिथेन ग्यासले आगो लाग्दा विद्यालय र बस्ती विषालु धुवाँमा पर्दा',
      question:
        'अव्यवस्थित डम्पिङ साइटमा जमेको मिथेन ग्यासबाट आगो सल्केर नजिकका २ विद्यालय र ४०० घर प्लास्टिकको विषालु धुवाँले ढाकेपछि आक्रोशित गाउँलेले फोहोरका गाडी पूर्ण ठप्प पारेका छन् । प्रमुख प्रशासकीय अधिकृत र नगरप्रमुखले के कदम चाल्नुपर्छ ?',
      introduction:
        'ल्यान्डफिलको गहिरो प्लास्टिक आगोले तत्काल श्वासप्रश्वास संकट निम्त्याउने भएकाले प्राविधिक अग्नि नियन्त्रणसँगै स्रोतमा फोहोर वर्गीकरण अनिवार्य हुन्छ ।',
      sections: [
        [
          '१. पहिलो ४८ घण्टाको आकस्मिक नियन्त्रण र जनस्वास्थ्य सुरक्षा',
          '**पानीमात्र होइन, माटो/बालुवाले आगो थुन्ने (Soil Smothering)**: गहिरो तहको मिथेन आगोमा पानीले मात्र ननिभ्ने हुँदा स्काभेटरबाट चिसो माटो र बालुवाले छोपेर अक्सिजन काट्नुपर्छ; धुवाँ प्रभावित २ विद्यालय ७२ घण्टा अन्यत्र सारिदिई निःशुल्क मास्क तथा स्वास्थ्य शिविर चलाउनुपर्छ ।',
          '**प्रभावित गाउँलेसँग लिखित प्रतिबद्धता**: जल्दै गरेको खण्डमा कच्चा फोहोर फाल्न तत्काल बन्द गर्ने लिखित सहमति गरी नाकाबन्दी खोल्नुपर्छ ।',
        ],
        [
          '२. शून्य-आगो र स्रोतमा वर्गीकरण रूपान्तरण',
          'घरदैलोमै **कुहिने र नकुहिने फोहोर अलग्याउने नियम** कडाइ गरी जैविक फोहोर वार्डमै कम्पोष्ट बनाउने र मिथेन ग्यास निकाल्ने पाइप जडान गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'माटोले छोपेर आगो निभाउने प्रविधि, विद्यालयको अस्थायी सुरक्षा र स्रोतमा फोहोर वर्गीकरणले ल्यान्डफिल संकट स्थायी रूपमा समाधान गर्छ ।',
    },
    rubric: [
      ['Extinguishes subsurface methane fire immediately via soil capping, leachate pumping, and fire engines', 'माटो पुर्ने, लिचेट नियन्त्रण र दमकल परिचालनबाट ल्यान्डफिल मिथेन आगलागी तत्काल निभाएको'],
      ['Protects school children via temporary health closure/N95 air advisories and mobile clinics', 'नजिकका विद्यालयमा अस्थायी स्वास्थ्य सतर्कता, मास्क र घुम्ती स्वास्थ्य जाँच चलाएको'],
      ['Installs permanent landfill gas-venting chimneys, waste-to-compost sorting, and safety perimeters', 'स्थायी ग्यास निकास पाइप, स्रोतमा फोहोर वर्गीकरण र वातावरणीय सुरक्षा घेरा बनाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4475',
    questionType: 'Case Study',
    subject: 'Capstone: Multi-Agency Infrastructure & Federalism',
    marks: 10,
    sourceTitle: 'Forest Act 2076, Land Acquisition Act 2034 & Coordination Act 2077',
    sourcePath: FED_PDF,
    en: {
      title: 'Case Study (Capstone): Tri-Tier Forest, Compensation & Royalty Deadlock Stalling 120 MW Storage Hydro',
      question:
        'A nationally vital 120 MW storage hydropower project sits 65% completed—yet transmission towers stall over three simultaneous disputes: (a) Divisional Forest refuses cutting 420 marked pines awaiting federal 1:10 compensatory plantation land handover, (b) 18 *Guthi* tenant farmers block tower foundations demanding statutory landholder compensation, and (c) two adjacent municipalities battle over future water royalty percentages. Resolve this multi-agency deadlock.',
      introduction:
        'Mega national infrastructure fails mostly at the seams between sector ministries—requiring synchronized federal–provincial–local problem solving.',
      sections: [
        [
          '1. Integrated Sequence Breaking Each Bottleneck',
          '**Track A — Forest Land & Tree-Felling Escrow**: Coordinate Ministry of Forests, IBN/DoED, and Provincial Chief Secretary under Forest Rules allowing the developer to deposit verified compensatory plantation/rehabilitation funds into the National Forest Development Fund rather than waiting years to hunt adjacent private parcels.',
          '**Track B — *Guthi* Tenant Statutory Valuation**: Convene the CDO’s Land Compensation Fixation Committee under Land Acquisition Act 2034 cleanly splitting statutory *Mohi* (tenant) vs *Guthi* trust entitlements into escrow so 18 farmers receive prompt fair payouts without stalling tower bases.',
        ],
        [
          '2. Track C — Formulaic NNRFC Royalty Resolution',
          'Anchor municipal royalty allocation strictly to **National Natural Resources & Fiscal Commission (NNRFC)** objective catchment-area, affected-population, and transmission-impact weightings under Coordination Act 2077—ending ad-hoc local bargaining.',
        ],
      ],
      conclusion:
        'Forest-fund escrow deposits, statutory *Mohi* escrow compensation, and NNRFC royalty formulas unlock stalled national hydro assets swiftly.',
    },
    ne: {
      title: 'घटना अध्ययन (क्यापस्टोन): वन कटान, गुठी मोही मुआब्जा र रोयल्टी विवादले अड्किएको १२० मेगावाट जलविद्युत् निकास',
      question:
        '६५ प्रतिशत निर्माण सकिएको १२० मेवा जलाशययुक्त जलविद्युत् आयोजना तीन अवरोधले रोकिएको छ: (क) सट्टा जग्गा नदिई वनले ४२० रूख काट्न नदिएको, (ख) १८ गुठी मोही किसानले मुआब्जा मागी टावर रोकेको र (ग) दुई पालिका रोयल्टी हिस्सामा झगडा गरेको । तीनै तहको समन्वयबाट समाधान निकाल्नुहोस् ।',
      introduction:
        'राष्ट्रिय महत्वका ऊर्जा आयोजनाहरू मन्त्रालय र सरकारका तहहरूबीचको असंगतिमा अड्किँदा देशले वार्षिक अर्बौँको ऊर्जा र ब्याज नोक्सानी बेहोर्छ ।',
      sections: [
        [
          '१. समानान्तर निकास र कानुनी समन्वय',
          '**क. वन सट्टा भर्ना कोष विकल्प**: वन नियमावलीअन्तर्गत जग्गा खोज्दा वर्षौँ लाग्ने अवस्था टार्न प्रवर्द्धकले प्रमाणित मूल्याङ्कन रकम राष्ट्रिय वन विकास कोषमा जम्मा गरी वृक्षारोपण ग्यारेन्टीमा ४२० रूख कटान फुकाउनुपर्छ ।',
          '**ख. गुठी मोही मुआब्जा एस्क्रो**: जग्गा प्राप्ति ऐन २०३४ बमोजिम प्रजिअको मुआब्जा निर्धारण समितिबाट गुठी र मोही किसानको कानुनी हिस्सा छुट्याई तत्काल मुआब्जा वितरण वा एस्क्रोमा राखी टावर काम सुचारु गर्नुपर्छ ।',
        ],
        [
          '२. ग. प्राकृतिक स्रोत तथा वित्त आयोग सूत्र',
          'दुई पालिकाको विवादमा समन्वय ऐन २०७७ र **राष्ट्रिय प्राकृतिक स्रोत तथा वित्त आयोग (NNRFC)** ले जलाधार क्षेत्र र प्रभावित जनसंख्याका आधारमा तोकेको वस्तुगत सूत्र लागू गरी तजबिजी बार्गेनिङ अन्त्य गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'वन कोष विकल्प, मोही मुआब्जा एस्क्रो र वित्त आयोगको रोयल्टी सूत्रको एकीकृत कार्यान्वयनले अड्किएको राष्ट्रिय आयोजना तुरुन्त खुलाउँछ ।',
    },
    rubric: [
      ['Reconciles Forest clearance, Guthi trust valuation, and tripartite royalty sharing inside joint taskforce', 'वन स्वीकृति, गुठी जग्गा क्षतिपूर्ति र त्रिपक्षीय रोयल्टी विवाद संयुक्त कार्यदलबाट सुल्झाएको'],
      ['Protects ecological e-flow, local irrigation intake rights, and transparent local employment shares', 'न्यूनतम पर्यावरणीय बहाव, स्थानीय सिँचाइ र स्थानीय सेयर/रोजगारी हक सुनिश्चित गरेको'],
      ['Enforces milestone-bound investment agreement avoiding indefinite national-asset stalemate', 'समय-सीमाबद्ध कार्यान्वयन तालिका बनाई राष्ट्रिय आयोजनाको अनिश्चित अवरोध हटाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4476',
    questionType: 'Case Study',
    subject: 'Capstone: Compound Crisis Command',
    marks: 10,
    sourceTitle: 'DRRM Act 2074, FPFAA 2076 & Election Code SOP',
    sourcePath: CONST_PDF,
    en: {
      title: 'Case Study (Capstone): Simultaneous Flash Flood, SuTRA Treasury Outage & Election-Silence Disinformation',
      question:
        'Forty-eight hours before local by-elections, heavy cloudburst floods sweep 14 riverbank wards, severing optic-fiber links so the municipal SuTRA payment server crashes offline while fake WhatsApp audios claim the CDO ordered polling canceled—leaving stranded families needing immediate tarps/boat rescue. Command this tri-layered compound crisis.',
      introduction:
        'Real-world executive leadership demands triaging life-safety, offline fiscal agility, and electoral information calm simultaneously.',
      sections: [
        [
          '1. Strict Crisis Triage Priority (Hours 0–6)',
          '**Hour 0–2: Life-Safety & SAR First**: Launch APF/Army rubber rescue boats and district pre-positioned emergency warehouse tarpaulins immediately via physical signed *Emergency Store Release Orders*—never waiting for online SuTRA server restoration.',
          '**Hour 2–4: Offline Disaster Fund Authorization**: Invoke DRRM Act disaster-fund emergency rules alongside local commercial bank branch manual counter-cheques (countersigned jointly by CAO + Accounts Chief + CDO witness) strictly for life-saving fuel, dry rations, and rescue boats.',
        ],
        [
          '2. Parallel Election Rumor Control & Contingency Coordination',
          '**Broadcast Dual-Channel Official Fact-Check + EC Liaison**: Issue verified radio/SMS bulletins clarifying polling status *only* per official Election Commission instructions—scheduling orderly relocation of flooded polling stations onto dry school roofs while reporting SuTRA server outage transparently for 48-hour post-crisis voucher catch-up.',
        ],
      ],
      conclusion:
        'Physical emergency warehouse mobilization, dual-signed manual bank rescue vouchers, and calm EC coordination master compound crises.',
    },
    ne: {
      title: 'घटना अध्ययन (क्यापस्टोन): बाढी, सूत्र सर्भर डाउन र निर्वाचन मौन अवधिको भ्रामक हल्लाको त्रिपक्षीय संकट कमान्ड',
      question:
        'उपनिर्वाचनको ४८ घण्टाअघि भारी वर्षाले १४ वडा डुबानमा परे, फाइबर चुँडिएर सूत्र (SuTRA) भुक्तानी सर्भर ठप्प भयो र ‘प्रजिअले चुनाव रद्द गरेको’ नक्कली ह्वाट्सएप हल्ला फैलियो । जीवनरक्षा, आकस्मिक खर्च र निर्वाचन सन्तुलन कसरी कमान्ड गर्ने ?',
      introduction:
        'जटिल बहु-संकटमा एकैपटक जीवनरक्षा, अफलाइन वित्तीय लचकता र भ्रम निवारणको सन्तुलित प्राथमिकता निर्धारण नै प्रशासनिक नेतृत्वको परीक्षा हो ।',
      sections: [
        [
          '१. शून्यदेखि ६ घण्टाको प्राथमिकता क्रम',
          '**पहिले जीवनरक्षा र भौतिक गोदाम परिचालन**: सुत्र सर्भर कुर्नुको सट्टा जिल्ला विपद् गोदामबाट हस्ताक्षरित आकस्मिक निकासी आदेशमा रबर बोट, त्रिपाल र सुख्खा खाद्यान्न तुरुन्त पठाउनुपर्छ ।',
          '**अफलाइन दोहोरो दस्तखत आकस्मिक चेक**: विपद् कोष कार्यविधिअनुसार प्रमुख प्रशासकीय अधिकृत र लेखा प्रमुखको संयुक्त दस्तखतमा उद्धार इन्धन र डुङ्गाको मात्र अत्यावश्यक म्यानुअल चेक प्रयोग गरी नेट आएपछि सुत्रमा प्रविष्ट गर्नुपर्छ ।',
        ],
        [
          '२. निर्वाचन भ्रम निवारण र केन्द्र स्थानान्तरण',
          'निर्वाचन आयोगको आधिकारिक समन्वयमा रेडियो–एसएमएसबाट नक्कली हल्ला खण्डन गर्दै डुबान भएका मतदान केन्द्रलाई सुरक्षित विद्यालय वा उच्च स्थानमा सार्ने निर्णय पारदर्शी रूपमा जारी गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'भौतिक गोदाम परिचालन, जीवनरक्षाका लागि म्यानुअल विपद् चेक र आयोगसँगको स्पष्ट संवादले बहु-संकटलाई कुशलतापूर्वक पार लगाउँछ ।',
    },
    rubric: [
      ['Activates manual offline contingency vouchers alongside emergency treasury cash advances for rescue', 'SuTRA बन्द हुँदासमेत रितपूर्वक अफलाइन विपद् भाउचर र आकस्मिक निकासाबाट उद्धार चलाएको'],
      ['Combines live CDO command broadcasts with rapid rumor debunking maintaining calm before polls', 'प्रजिअको प्रत्यक्ष सूचना र भ्रम खण्डनबाट बाढी तथा निर्वाचन सुरक्षामा शान्ति कायम राखेको'],
      ['Restores synced SuTRA entries within 72 hours ensuring full post-emergency audit trail', '७२ घण्टाभित्र प्रणाली अद्यावधिक गरी सम्पूर्ण विपद् खर्चको लेखापरीक्षण प्रमाण राखेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4477',
    questionType: 'Case Study',
    subject: 'Capstone: Foreign Investment & Federal Stability',
    marks: 10,
    sourceTitle: 'FITTA 2075, Constitution Part 5 & Bilateral Investment Commitments',
    sourcePath: FED_PDF,
    en: {
      title: 'Case Study (Capstone): Foreign Manufacturing Investor Threatening Arbitration Over Provincial Quarry Tax Flip',
      question:
        'A USD 90 million foreign-invested clinker/cement export factory approved under a federal Investment Board (IBN) stabilization agreement faces sudden blockage when a newly elected provincial government doubles limestone extraction fees retroactively and a local municipality bans factory night trucks—prompting the investor to serve formal international arbitration notices. Resolve cleanly.',
      introduction:
        'Abrupt post-investment subnational tax flips destroy Nepal’s global FDI credibility, yet local dust and road safety concerns also deserve authentic mitigation.',
      sections: [
        [
          '1. Constitutional Federalism & Sovereign Contract Honoring',
          '**Protect Fiscal Predictability Under Coordination Act 2077**: Retroactive subnational levies violating federal FITTA/IBN stabilization terms invite crushing international arbitral awards against the sovereign treasury.',
        ],
        [
          '2. Multi-Stakeholder Pre-Arbitration Settlement Compact',
          '**Convene Joint Federal–Province–Palika–Investor Mediation Table**: Suspend the retroactive provincial fee hike formally via Provincial Council coordination while aligning legitimate environmental levies prospectively under NNRFC norms.',
          '**Solve Local Highway & Night-Dust Grievances Concretely**: Bind the FDI plant legally to invest in **Covered Belt Conveyors / Dedicated Quarry Haul Roads, Automated Dust Filters, and Local CSR School/Clinic Projects**—converting hostile municipal truck bans into regulated safe green corridors and withdrawing the arbitration threat amicably.',
        ],
      ],
      conclusion:
        'Honoring federal stabilization terms while enforcing real quarry-dust mitigation turns FDI arbitration threats into durable local win-wins.',
    },
    ne: {
      title: 'घटना अध्ययन (क्यापस्टोन): प्रदेशको भूतलक्षी कर र स्थानीय ट्रक निषेधपछि वैदेशिक उद्योगले अन्तर्राष्ट्रिय मध्यस्थता चेतावनी दिँदा',
      question:
        'लगानी बोर्डको सम्झौताअनुसार स्थापित ९ करोड डलरको विदेशी सिमेन्ट उद्योगमाथि प्रदेश सरकारले भूतलक्षी चुनढुङ्गा शुल्क दोब्बर बनाएपछि र नगरपालिकाले राति ट्रक रोकेपछि लगानीकर्ताले अन्तर्राष्ट्रिय मध्यस्थता (Arbitration) मुद्दा हाल्ने चेतावनी दिएको छ । कसरी समाधान गर्ने ?',
      introduction:
        'लगानीपछिको नीति अस्थिरताले नेपालको अन्तर्राष्ट्रिय लगानी साख र राज्यकोषमाथि भारी क्षतिपूर्ति जोखिम ल्याउँछ भने स्थानीय प्रदूषण चिन्तासमेत सम्बोधन गरिनुपर्छ ।',
      sections: [
        [
          '१. वैदेशिक लगानी स्थायित्व र संघीय समन्वय',
          '**भूतलक्षी करबाट जोगिने संवैधानिक समन्वय**: फिटा (FITTA) र लगानी बोर्डको सम्झौताविपरीत भूतलक्षी उप-राष्ट्रिय कर लगाउँदा राज्यले अन्तर्राष्ट्रिय मध्यस्थतामा अर्बौँ डलर हार्ने खतरा रहन्छ ।',
        ],
        [
          '२. मुद्दाबाहिरै त्रि-तह सहमति प्याकेज',
          '**संघ–प्रदेश–पालिका–उद्योगी संयुक्त समाधान**: प्रदेश समन्वयमार्फत भूतलक्षी कर वृद्धि स्थगित गरी प्राकृतिक स्रोत आयोगको मापदण्डमा भविष्यलक्षी एकरूपता कायम गर्नुपर्छ ।',
          '**स्थानीय धुलो र सडक सुरक्षाको ठोस ग्यारेन्टी**: उद्योगलाई छोपिएको कन्भेयर बेल्ट, धुलो फिल्टर, निश्चित गति समय-तालिका र स्थानीय सडक मर्मत कोषमा कानुनी रूपले बाँध्दा पालिकाले ट्रक निकास खोली मध्यस्थता मुद्दा फिर्ता हुन्छ ।',
        ],
      ],
      conclusion:
        'संघीय लगानी स्थायित्वको सम्मानसँगै उद्योगबाट वास्तविक धुलो र सडक सुरक्षा ग्यारेन्टी गराउनु नै परिपक्व आर्थिक कूटनीति हो ।',
    },
    rubric: [
      ['Distinguishes constitutional sovereign taxing power from unlawful retroactive double-levy breach', 'संवैधानिक कर अधिकार र भूतप्रभावी दोहोरो शुल्कबाट हुने लगानी सम्झौता उल्लङ्घन छुट्याएको'],
      ['Resolves federal-provincial-FDI dispute via Intergovernmental Fiscal Council before ICSID/UNCITRAL arbitration', 'अन्तर्राष्ट्रिय आर्बिट्रेसनअघि नै अन्तर-सरकारी वित्त परिषद्मार्फत कर विवाद समाधान गरेको'],
      ['Honors grandfathering stabilization clauses in Project Investment Agreement preserving FDI credibility', 'आयोजना लगानी सम्झौताको स्थिरता सर्त सम्मान गरी नेपालको लगानी विश्वसनीयता जोगाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4478',
    questionType: 'Case Study',
    subject: 'Capstone: Financial Panic & Multi-Palika Crisis',
    marks: 10,
    sourceTitle: 'Cooperatives Act 2074, NRB Coordination & District Law and Order',
    sourcePath: CORR_PDF,
    en: {
      title: 'Case Study (Capstone): Cooperative Liquidity Collapse Sparking Panic Run Across Three Municipalities',
      question:
        'When a large multi-ward saving-and-credit cooperative operating across three neighboring municipalities locks its shutters after directors vanish with Rs. 1.2 billion in deposits, panic contagion spreads—prompting thousands of savers to storm two healthy neighboring cooperatives demanding total cash withdrawal at once. Lead the multi-jurisdictional financial stability response.',
      introduction:
        'Cooperative contagion destroys healthy community institutions through herd panic unless regulators pair firm fraud seizures with calm liquidity backstops.',
      sections: [
        [
          '1. Immediate Isolation & Anti-Contagion Shield (First 24 Hours)',
          '**Seal Defaulted Cooperative Assets & Issue Arrest Warrants**: CDOs, Police CIB, and Provincial Cooperative Registrars immediately seal branches, seize servers, and issue airport/border lookouts plus *Malpot*/Bank freezes against the vanishing directors.',
          '**Calm Solvency Communications for Healthy Neighboring Cooperatives**: Audit and publicly certify the healthy cash/NRB-bank liquidity ratios of the two innocent neighboring cooperatives jointly with District Police protecting counters from mob looting.',
        ],
        [
          '2. Orderly Recovery & National Federation Stabilization',
          'Arrange structured **15-Day Tiered Small-Depositor Withdrawal Windows & National Cooperative Bank Emergency Liquidity Lines** for healthy institutions while transferring the defaulted institution swiftly under a Troubled Cooperative Receiver Committee.',
        ],
      ],
      conclusion:
        'Swift fraud asset freezes paired with verified public solvency assurances halt herd bank runs and protect small savers.',
    },
    ne: {
      title: 'घटना अध्ययन (क्यापस्टोन): एक सहकारी भागेपछि तीन पालिकाका स्वस्थ सहकारीमाथि फैलिएको बचत फिर्ती आतङ्क (Bank Run) नियन्त्रण',
      question:
        'तीन पालिकामा फैलिएको एक ठूलो सहकारीका सञ्चालक रु. १.२ अर्ब लिएर भागेपछि आत्तिएका हजारौँ बचतकर्ताले नजिकका अन्य दुई राम्रा सहकारीमा समेत एकैपटक सम्पूर्ण नगद माग्दै तोडफोडको स्थिति सिर्जना गरेका छन् । बहु-पालिका वित्तीय संकट कसरी सम्हाल्ने ?',
      introduction:
        'अफवाह र सामूहिक आतङ्क (Contagion Panic) ले राम्रा वित्तीय संस्थालाई समेत तरलता संकटमा धकेल्न सक्ने हुँदा तत्काल अपराध नियन्त्रण र विश्वास निर्माण एकसाथ आवश्यक हुन्छ ।',
      sections: [
        [
          '१. पहिलो २४ घण्टा: ठग नियन्त्रण र स्वस्थ संस्था सुरक्षा',
          '**भागेका सञ्चालकमाथि तत्काल रोक्का र पक्राउ पुर्जी**: सहकारी रजिष्ट्रार, सीआईबी र प्रजिअले समस्याग्रस्त संस्थाको सर्भर सिलबन्दी, सीमा निगरानी र सञ्चालकको सम्पत्ति–बैंक खाता तत्काल रोक्का गर्नुपर्छ ।',
          '**स्वस्थ सहकारीको तरलता प्रमाणीकरण र सुरक्षा**: आक्रमणमा परेका दुई निर्दोष सहकारीको वास्तविक बैंक मौज्दात संयुक्त रूपमा सार्वजनिक गरी प्रहरी सुरक्षासहित लुटपाट रोक्नुपर्छ ।',
        ],
        [
          '२. व्यवस्थित तरलता सहजीकरण र लिक्विडेसन',
          'स्वस्थ सहकारीका लागि राष्ट्रिय सहकारी बैंकबाट आपत्कालीन तरलता र साना बचतकर्ताको क्रमिक भुक्तानी तालिका मिलाउँदै ठगी गर्ने संस्थालाई समस्याग्रस्त व्यवस्थापन समितिअन्तर्गत सम्पत्ति लिलामीमा लैजानुपर्छ ।',
        ],
      ],
      conclusion:
        'दोषीको तत्काल सम्पत्ति रोक्का र स्वस्थ सहकारीको प्रमाणित तरलता भरोसाले वित्तीय आतङ्क शान्त पारी साना बचतकर्तालाई जोगाउँछ ।',
    },
    rubric: [
      ['Freezes director assets, passports, and insider loans immediately across collaborating Palikas', 'सङ्कटग्रस्त सहकारीका सञ्चालकको सम्पत्ति, राहदानी र भित्री ऋण तत्काल रोक्का गरेको'],
      ['Coordinates Federal Problematic Cooperative Commission, Police CIB, and Provincial Registrar recovery', 'संघीय समस्याग्रस्त सहकारी आयोग, सिआइबी र प्रदेश रजिस्ट्रारबीच संयुक्त असुली कमान्ड बनाएको'],
      ['Prioritizes small depositors (<Rs. 500k) through structured collateral auction escrow payouts', 'साना बचतकर्तालाई प्राथमिकता दिई धितो लिलामी एस्क्रो खाताबाट पारदर्शी फिर्ती तालिका लागू गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4479',
    questionType: 'Case Study',
    subject: 'Capstone: Credential Fraud & Public Health',
    marks: 10,
    sourceTitle: 'Nepal Medical Council Act 2020, Muluki Criminal Code & CIB Coordination',
    sourcePath: CORR_PDF,
    en: {
      title: 'Case Study (Capstone): Uncovering Fake Foreign Medical Degrees Inside Licensed Provincial Clinics',
      question:
        'A joint inspection uncovers 11 clinicians across licensed private provincial clinics practicing internal medicine and obstetrics using forged foreign MBBS/MD equivalency stamps—while local politicians warn that arresting all 11 doctors overnight will collapse rural specialist OPD clinics during peak dengue season. Execute a principled, safe enforcement operation.',
      introduction:
        'Tolerating fake unlicensed doctors endangers patient lives far worse than temporary clinic restructuring.',
      sections: [
        [
          '1. Zero-Compromise Patient-Safety Principle',
          '**Immediate Practice Suspension & Criminal Fraud Prosecution**: Practicing medicine with forged credentials threatens lethal misdiagnosis and constitutes serious criminal forgery and quackery (*Ilaj Sambandhi Kasur*) under Muluki Criminal Code and Medical Council law.',
        ],
        [
          '2. Coordinated Replacement & Accountable Enforcement',
          '**Pre-Stage Authentic Ministry/Medical-College Locum Specialists First**: Quietly coordinate 48 hours ahead with the Provincial Health Directorate and regional Medical Colleges to deploy temporary authentic MBBS/MD doctors and mobile dengue triage teams *concurrently* as Police CIB and Nepal Medical Council seal the fake clinicians’ chambers.',
          '**Seal Violating Clinics & Re-Audit HR Vetting**: Suspend clinic operating licenses where management skipped mandatory NMC original license verification—safeguarding dengue care seamlessly while eliminating quacks.',
        ],
      ],
      conclusion:
        'Pre-staging legitimate Medical College specialists concurrently with CIB arrests removes quack doctors without interrupting dengue care.',
    },
    ne: {
      title: 'घटना अध्ययन (क्यापस्टोन): प्रादेशिक निजी क्लिनिकमा नक्कली विदेशी मेडिकल डिग्रीधारी ‘चिकित्सक’ फेला पर्दा',
      question:
        'संयुक्त अनुगमनमा प्रादेशिक निजी क्लिनिकमा कार्यरत ११ जना नक्कली विदेशी एमबीबीएस/एमडी प्रमाणपत्रधारी भेटिए, तर डेंगु महामारीका बेला ती सबैलाई पक्राउ गर्दा ग्रामीण विशेषज्ञ ओपिडी ठप्प हुने दबाब आएको छ । सुरक्षित र कठोर कारबाही कसरी गर्ने ?',
      introduction:
        'नक्कली चिकित्सकबाट उपचार गराउनु डेंगुभन्दा पनि खतरनाक ज्यानमारा जोखिम हो; वैकल्पिक वास्तविक चिकित्सक खटाएरै तिनलाई तुरुन्त हटाउनुपर्छ ।',
      sections: [
        [
          '१. जनस्वास्थ्यमा शून्य सम्झौता',
          '**तत्काल उपचार रोक्का र फौजदारी मुद्दा**: नक्कली प्रमाणपत्रमा उपचार गर्नु मेडिकल काउन्सिल ऐन र मुलुकी अपराध संहिताअनुसार गम्भीर इलाजसम्बन्धी कसुर र कीर्ते अपराध हो ।',
        ],
        [
          '२. वैकल्पिक चिकित्सकको समानान्तर व्यवस्थासहित कारबाही',
          '**४८ घण्टाअगावै वास्तविक विशेषज्ञ टोली तयारी**: सीआईबी र मेडिकल काउन्सिलले पक्राउ गर्नुअघि नै प्रादेशिक स्वास्थ्य निर्देशनालय र मेडिकल कलेजसँग समन्वय गरी वास्तविक एमबीबीएस/एमडी र डेंगु टोली तयार पारिदिनुपर्छ ।',
          '**क्लिनिक इजाजत र एचआर रुजु कारबाही**: मेडिकल काउन्सिलको सक्कल दर्ता नजाँची राख्ने क्लिनिकमाथि कारबाही गर्दै बिरामीको उपचार निरन्तरता कायम राख्नुपर्छ ।',
        ],
      ],
      conclusion:
        'मेडिकल कलेजबाट वास्तविक चिकित्सक परिचालनसँगै नक्कली चिकित्सक पक्राउ गर्दा स्वास्थ्य सेवा नटुटाइ जनजीवन जोगिन्छ ।',
    },
    rubric: [
      ['Seals fake diagnostic/quack clinics immediately without disrupting genuine dengue fever care', 'नक्कली चिकित्सकका क्लिनिक तत्काल सिल गरी सरकारी अस्पतालमा निःशुल्क डेंगी उपचार विस्तार गरेको'],
      ['Prosecutes fraudulent NMC license impersonators under Public Health Act & Medical Council rules', 'मेडिकल काउन्सिल ऐन र जनस्वास्थ्य ऐनअनुसार कीर्ते चिकित्सकमाथि फौजदारी मुद्दा चलाएको'],
      ['Verifies provincial lab licensing and launches public NMC-number QR check posters at clinics', 'प्रयोगशाला दर्ता रुजु गरी क्लिनिकमा डाक्टरको NMC नम्बर QR प्रमाणिकरण अनिवार्य गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4480',
    questionType: 'Case Study',
    subject: 'Capstone: Heritage, Inclusion & Urban Governance',
    marks: 10,
    sourceTitle: 'Ancient Monument Preservation Act 2013, Disability Rights & UNESCO Norms',
    sourcePath: HERITAGE_PDF,
    en: {
      title: 'Case Study (Capstone): Balancing UNESCO Heritage Conservation, Wheelchair Ramps & Cafe Pressure on Durbar Square',
      question:
        'Inside a UNESCO World Heritage Durbar Square, disability activists launch a protest demanding permanent concrete wheelchair ramps across centuries-old brick plinths; heritage conservationists threaten UNESCO complaints if mortar touches carved plinths; and rooftop café owners sue to expand commercial seating onto the square. Craft an inclusive conservation compromise.',
      introduction:
        'Universal accessibility and authentic heritage conservation are mutually compatible through reversible architectural engineering—whereas commercial encroachment is not.',
      sections: [
        [
          '1. Principled Separation: Rights-Based Access vs Commercial Creep',
          '**Say Yes to Reversible Universal Access, No to Commercial Seating**: Distinguish disability-inclusion constitutional rights (Art. 42) strictly from private café privatization of ancient public courtyards.',
        ],
        [
          '2. Reversible Conservation Engineering Solution',
          '**Install DoA-Approved Detachable Timber-and-Brass Reversible Ramps**: Commission conservation architects from Department of Archaeology and Disability Federations jointly to fit non-invasive, zero-drilling **Custom Sal-Wood Modular Ramps** resting lightly on protective rubber pads alongside tactile bronze square maps—100% UNESCO-compliant and removable without scarring brick.',
          '**Zero-Tolerance Outdoor Café Setback Clearing**: Clear unauthorized commercial rooftop/plaza tables uniformly to restore open ceremonial courtyard sightlines.',
        ],
      ],
      conclusion:
        'Non-invasive reversible wooden access ramps paired with clearing commercial café sprawl satisfy both UNESCO conservation and disability equality.',
    },
    ne: {
      title: 'घटना अध्ययन (क्यापस्टोन): युनेस्को दरबार स्क्वायरमा सम्पदा संरक्षण, ह्वीलचेयर ऱ्याम्प र क्याफे अतिक्रमण सन्तुलन',
      question:
        'विश्व सम्पदा दरबार स्क्वायरका पुराना इँटाका पेटीमा अपाङ्गता अधिकारकर्मीले पक्की ह्वीलचेयर ऱ्याम्प मागेका छन्, सम्पदाविद्ले सिमेन्ट नहाल्न चेतावनी दिएका छन् र क्याफे मालिकहरूले चोकमा व्यावसायिक टेबल फैलाएका छन् । समावेशी सम्पदा समाधान तयार पार्नुहोस् ।',
      introduction:
        'मौलिक सम्पदा बिगार्दै नबिगारी अपाङ्गता भएका नागरिकको पहुँच सुनिश्चित गर्ने प्रविधि छ, तर ऐतिहासिक चोकमा व्यावसायिक अतिक्रमण सह्य हुँदैन ।',
      sections: [
        [
          '१. संवैधानिक पहुँच र व्यावसायिक अतिक्रमणबीच भेद',
          '**अपाङ्गता पहुँचमा सहकार्य, व्यापारिक कब्जामा रोक**: धारा ४२ को समावेशी पहुँच हकलाई सम्मान गर्दै निजी क्याफेका व्यावसायिक टेबल र अतिक्रमण अलग्याएर हटाउनुपर्छ ।',
        ],
        [
          '२. उल्टाउन मिल्ने (Reversible) संरक्षण वास्तुकला समाधान',
          '**पुरातत्व स्वीकृत अस्थायी सालकाठ ऱ्याम्प**: पुरातत्व र अपाङ्गता महासंघका विज्ञको संयुक्त डिजाइनमा ऐतिहासिक इँटा नखोपी र सिमेन्ट नहाली **रबर प्याडमाथि अड्याइने हटाउन मिल्ने सालकाठको मोड्युलर ऱ्याम्प** तथा ब्रेल नक्सा जडान गर्नुपर्छ ।',
          '**समान चोक खुला नीति**: अनधिकृत क्याफे टेबल हटाई ऐतिहासिक खुला प्राङ्गण कायम राख्नुपर्छ ।',
        ],
      ],
      conclusion:
        'इँटा नखोप्ने हटाउन मिल्ने काठको ऱ्याम्प र क्याफे अतिक्रमण उन्मुक्तिले युनेस्को मापदण्ड र अपाङ्गता समावेशिता दुवै पूरा गर्छ ।',
    },
    rubric: [
      ['Mandates reversible timber/non-invasive accessible ramps complying strictly with UNESCO OUV norms', 'युनेस्को सम्पदा मापदण्डअनुकूल नबिगार्ने काठ/हटाउन मिल्ने पहुँचयुक्त र्‍याम्प निर्माण गरेको'],
      ['Clears illegal commercial cafe chairs blocking Durbar Square pedestrian paths & emergency lanes', 'दरबार क्षेत्रको पैदल र दमकल मार्ग अवरुद्ध गर्ने अवैध क्याफे टेबुल-कुर्सी तत्काल हटाएको'],
      ['Convenes DoA, Palika, heritage experts, and disability advocates for shared stewardship', 'पुरातत्त्व, नगर, विज्ञ र अपाङ्गता सङ्गठनबीच साझा सम्पदा संरक्षण कार्यविधि लागू गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4481',
    questionType: 'Case Study',
    subject: 'Capstone: International Humanitarian Logistics & Customs',
    marks: 10,
    sourceTitle: 'Customs Act 2064, DRRM Act 2074 & Diplomatic Disaster Relief SOP',
    sourcePath: FIN_PDF,
    en: {
      title: 'Case Study (Capstone): Post-Quake Foreign Relief Flight Gridlock & Unsolicited Goods Customs Dispute at TIA',
      question:
        'Forty-eight hours after a major Himalayan earthquake, dozens of unscheduled foreign relief aircraft crowd TIA’s narrow apron—some carrying urgent field hospitals and water purifiers, while others dump unsolicited winter coats, expired canned food, and luxury NGO SUVs demanding instant blanket duty-free clearance without Ministry of Home / NDRRMA manifests. Lead the Single-Window Relief Logistics Cell.',
      introduction:
        'Unplanned "second disaster" tarmac congestion blocks real trauma teams when airports fail to prioritize life-saving relief over unsolicited junk.',
      sections: [
        [
          '1. Aviation Slot Triage & Customs Prioritization Gate',
          '**NDRRMA–CAAN Priority Landing Slot Matrix**: Immediately establish a 24/7 Joint Single-Window Cell (Home/NDRRMA, MOFA, Customs, CAAN) granting priority parking/unloading slots exclusively to pre-manifested SAR, field-hospital, blood-plasma, and solar-water flights while diverting secondary cargo to Bhairahawa/Pokhara regional hubs.',
        ],
        [
          '2. Fast-Track Essential Duty Waivers vs Strict Quarantine',
          '**30-Minute Green-Lane Clearance for Approved Essential Kits**: Process pre-matched NDRRMA medical, tent, and purifier loads via zero-delay simplified Customs single declarations within 30 minutes.',
          '**Block Expired Food & Unapproved SUV Duty Evasion**: Enforce DFTQC expiry screening strictly, refusing duty-free shortcuts for unapproved luxury NGO vehicles not tied to Cabinet-approved relief agreements.',
        ],
      ],
      conclusion:
        'Single-window slot triage, Pokhara/Bhairahawa diversion, and 30-minute green-lane waivers speed genuine aid while blocking airport gridlock and junk.',
    },
    ne: {
      title: 'घटना अध्ययन (क्यापस्टोन): महाभूकम्पपछिको त्रिभुवन विमानस्थलमा विदेशी राहत उडान भीड र भन्सार छुट विवाद व्यवस्थापन',
      question:
        'ठूलो भूकम्पको ४८ घण्टापछि साँघुरो त्रिभुवन विमानस्थलमा दर्जनौँ विदेशी राहत विमान थुप्रिँदा अत्यावश्यक फिल्ड अस्पतालसँगै म्याद सकिएका डिब्बाबन्द खाना र विलासी एनजीओ गाडीसमेत गृह मन्त्रालयको सूचीबिना भन्सार छुट माग गर्दै आए । एकद्वार राहत लजिस्टिक्स कमान्ड कसरी गर्ने ?',
      introduction:
        'अनावश्यक सामग्री र अव्यवस्थित उडानले विमानस्थल पार्किङ जाम हुँदा वास्तविक जीवनरक्षा गर्ने उद्धार टोली नै आकाशमा होल्ड हुने ‘दोस्रो विपद्’ निम्तिन्छ ।',
      sections: [
        [
          '१. विमानस्थल स्लट प्राथमिकता र क्षेत्रीय विमानस्थल प्रयोग',
          '**२४-घण्टे एकद्वार कमान्ड सेल**: गृह/विपद् प्राधिकरण, परराष्ट्र, भन्सार र नागरिक उड्डयनले खोज–उद्धार, फिल्ड अस्पताल र पानी शुद्धीकरण उडानलाई मात्र टीआईएमा प्राथमिकता स्लट दिई अन्य कार्गो भैरहवा र पोखरामा मोड्नुपर्छ ।',
        ],
        [
          '२. अत्यावश्यकमा ३०-मिनेट हरित-मार्ग, अनुपयुक्तमा कडाइ',
          '**विपद् सूचीअनुसार ३०-मिनेट भन्सार जाँचपास**: स्वीकृत मेडिकल, टेन्ट र उद्धार उपकरण सरलीकृत घोषणाबाट ३० मिनेटमै पठाउनुपर्छ ।',
          '**म्याद सकिएको खाना र गाडी छुटमा रोक**: खाद्य परीक्षण र मन्त्रिपरिषद् स्वीकृतिबिनाका विलासी गाडीमा भन्सार छुट रोकेर वास्तविक पीडित केन्द्रित राहत प्रवाह कायम गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'क्षेत्रीय विमानस्थल उपयोग, ३०-मिनेट हरित-मार्ग र अनुपयुक्त सामग्रीमा कडाइले विमानस्थल जाम हटाई जीवनरक्षक राहत तीव्र बनाउँछ ।',
    },
    rubric: [
      ['Establishes strict TIA slot triage prioritizing heavy search-and-rescue, surgical gear, and water over vanity cargo', 'विमानस्थल स्लटमा खोजी-उद्धार, शल्यक्रिया सामग्री र पानीलाई विलासी कार्गोभन्दा प्राथमिकता दिएको'],
      ['Reallocates non-essential NGO SUVs into pooled District Relief Logistics Hub convoys', 'एनजिओका खाली सवारीलाई जिल्ला एकद्वार राहत ढुवानी पुलामा एकीकृत परिचालन गरेको'],
      ['Fast-tracks bonded customs/quarantine waivers strictly for verified NDRRMA-listed medical kits', 'प्रमाणित विपद् सूचीका मेडिकल सामग्रीमा मात्र भन्सार छुट दिई अनावश्यक भिड रोकेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4482',
    questionType: 'Case Study',
    subject: 'Capstone: Local Cashflow Insolvency & Debt Settlement',
    marks: 10,
    sourceTitle: 'Local Government Operation Act 2074 & FPFAA 2076',
    sourcePath: FIN_PDF,
    en: {
      title: 'Case Study (Capstone): Rural *Palika* Caught Between Unpaid Contractors, Daily Wage Laborers & Empty Treasury',
      question:
        'Over-optimistic own-source revenue projections by the prior Assembly leave a rural *Palika* with Rs. 4.8 crore in completed verified IPC bills and unpaid *Upabhokta* daily-wage laborer dues—against just Rs. 1.1 crore cash in the local Consolidated Fund and zero borrowing capacity. Craft a credible, fair fiscal workout plan as incoming CAO.',
      introduction:
        'Promising payments from phantom projected taxes turns municipalities functionally insolvent; honest triage protects poorest daily workers first.',
      sections: [
        [
          '1. Immediate Expenditure Freeze & Honest Liability Audit',
          '**Halt All Unstarted Capital Tenders & Discretionaries**: Freeze uncommitted new awards, seminar junkets, and vehicle purchases immediately while compiling an audited **Verified Arrears Registry** (separating authentic completed works from inflated unmeasured claims).',
        ],
        [
          '2. Pro-Poor Payment Waterfall & Multi-Year Recovery Budget',
          '**Prioritize Vulnerable Daily-Wage Workers First**: Release immediate full payouts out of the Rs. 1.1 crore cash specifically to verified small local *Upabhokta* daily-wage masons/laborers whose families depend on daily food cash.',
          '**Special Assembly Budget Amendment & Staged Contractor FIFO**: Convene an extraordinary Municipal Assembly trimming next year’s non-essential allocations into a **First-Charge Arrears Retirement Window** under LMBIS/SuTRA—settling verified contractor bills strictly by FIFO chronology alongside realistic property/aggregate revenue drives.',
        ],
      ],
      conclusion:
        'Freezing new discretionaries, paying poor daily laborers first, and locking next year’s Assembly budget onto FIFO arrears restore municipal solvency.',
    },
    ne: {
      title: 'घटना अध्ययन (क्यापस्टोन): रित्तो कोष र रु. ४.८ करोड प्रमाणित बक्यौताबीच फसेको गाउँपालिकाको वित्तीय पुनरुत्थान योजना',
      question:
        'अघिल्लो वर्षको अवास्तविक आन्तरिक राजस्व अनुमानका कारण एक गाउँपालिकामा काम सकिएर प्रमाणित भएका रु. ४.८ करोड ठेक्का बिल र स्थानीय उपभोक्ता मजदुरको ज्याला बाँकी छ, जबकि स्थानीय सञ्चित कोषमा रु. १.१ करोड मात्र नगद छ । नयाँ प्रमुख प्रशासकीय अधिकृतले के कार्ययोजना बनाउने ?',
      introduction:
        'काल्पनिक आयको भरमा ठेक्का लगाउँदा पालिका वित्तीय संकटमा पर्छ; यस्तोमा फजुल खर्च रोकेर गरिब मजदुरलाई पहिलो भुक्तानी दिनुपर्छ ।',
      sections: [
        [
          '१. तत्काल नयाँ दायित्व रोक र बक्यौता छानबिन',
          '**सुरु नभएका ठेक्का र गोष्ठी–सवारी खर्च रोक्का**: सम्झौता नभएका नयाँ योजना र फजुल चालु खर्च तुरुन्त रोकी वास्तविक प्रमाणित रनिङ बिलको शुद्ध बक्यौता सूची तयार पार्नुपर्छ ।',
        ],
        [
          '२. विपन्न मजदुर प्राथमिकता र विशेष सभा बक्यौता योजना',
          '**दैनिक ज्यालादारी मजदुरको पहिलो भुक्तानी**: हातमा भएको रु. १.१ करोडबाट साना उपभोक्ता समितिका गरिब मजदुरको पसिनाको ज्याला पहिलो प्राथमिकतामा भुक्तानी दिनुपर्छ ।',
          '**विशेष गाउँ सभा संशोधन र FIFO तालिका**: विशेष गाउँ सभाबाट आगामी बजेटको शीर्षक काटी बक्यौता तिर्ने **पहिलो दायित्व कोष** बनाएर प्रमाणित ठेकेदार बिल क्रमबद्ध (FIFO) फर्स्योट तथा यथार्थपरक राजस्व संकलन थाल्नुपर्छ ।',
        ],
      ],
      conclusion:
        'नयाँ खर्च बन्देज, गरिब मजदुरको पहिलो भुक्तानी र विशेष सभाबाट बक्यौता कोष निर्माणले पालिकालाई वित्तीय टाट पल्टिनबाट बचाउँछ ।',
    },
    rubric: [
      ['Prioritizes daily-wage rural laborers’ verified muster-roll arrears over disputed contractor overheads', 'ठेकेदारको विवादित दाबीभन्दा गरिब मजदुरको प्रमाणित ज्याला बक्यौता भुक्तानीलाई प्राथमिकता दिएको'],
      ['Restructures insolvent Palika deficit via non-essential cutbacks and multi-year verified debt workout', 'अनावश्यक खर्च कटौती र वैध दायित्व प्रमाणीकरण गरी बहुवर्षीय ऋण चुक्ता योजना बनाएको'],
      ['Prohibits issuing new uncovered work orders until SuTRA arrears register balances cleanly', 'SuTRA मा पुरानो बक्यौता नमिलेसम्म नयाँ गैरबजेटरी काम आदेश जारी गर्न पूर्ण रोक लगाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4483',
    questionType: 'Case Study',
    subject: 'Capstone: Highway Blockage & Essential Supply Command',
    marks: 10,
    sourceTitle: 'Essential Services Operation Act 2014 & DRRM Highway Recovery',
    sourcePath: GEO_PDF,
    en: {
      title: 'Case Study (Capstone): 14-Day Multi-District Landslide Highway Blockade Stranding Oxygen Cylinders & Fuel',
      question:
        'Massive sequential landslides sever the sole arterial highway linking three hill districts for at least 14 days—stranding 400 trucks while regional hospital liquid-oxygen cylinders and ambulance diesel run critically down to 36 hours’ supply and black-market vegetable prices triple. Command the multi-district response.',
      introduction:
        'Prolonged arterial severance tests logistics creativity—combining priority air-bridging, transshipment relays, and anti-hoarding market controls.',
      sections: [
        [
          '1. Life-Support Priority Corridor & Transshipment Relay',
          '**Emergency Chopper/Porter Oxygen & Medicine Airbridge**: Request immediate Nepal Army MI-17 / private chopper shuttles carrying filled oxygen cylinders, insulin, and infant vaccines straight to hospital helipads within 24 hours.',
          '**Managed "Break-Bulk" Foot-Trail Transshipment Across Slide**: Where vehicular cutoffs span 300-meter debris zones, establish Police-secured porter/wire-rope shuttle zones moving hospital gas, LPG, and emergency diesel jerrycans between stranded southern trucks and northern hill pickups.',
        ],
        [
          '2. Fuel Rationing & Anti-Profiteering Patrols',
          'Enforce strict **CDO Ambulance/Hospital-First Fuel Rationing**, seal hoarding wholesalers under Black-Marketing Act inspections, and establish alternate rough-track feeder diversions jointly with DoR dozers working 24/7 shifts.',
        ],
      ],
      conclusion:
        'Chopper oxygen shuttles, transshipment relays, and strict hospital-first fuel rationing keep isolated hill districts alive until dozers break through.',
    },
    ne: {
      title: 'घटना अध्ययन (क्यापस्टोन): १४-दिने पहिरो नाकाबन्दीमा पहाडी अस्पतालको अक्सिजन, एम्बुलेन्स इन्धन र कालोबजारी नियन्त्रण',
      question:
        'भीषण पहिरोले तीन पहाडी जिल्ला जोड्ने एकमात्र राजमार्ग कम्तीमा १४ दिन बन्द हुँदा ४०० ट्रक अड्किएका छन्, अस्पतालमा ३६ घण्टामात्र पुग्ने अक्सिजन र इन्धन बाँकी छ तथा तरकारीको मूल्य तेब्बर पुगेको छ । बहु-जिल्ला संकट कमान्ड योजना बनाउनुहोस् ।',
      introduction:
        'लामो राजमार्ग विच्छेदनमा हवाई अक्सिजन पुल, पहिरो वारिपारि भरिया–ट्रान्ससिपमेन्ट रिले र कडा कालोबजारी नियन्त्रण एकसाथ चलाउनुपर्छ ।',
      sections: [
        [
          '१. जीवनरक्षक आपूर्ति र ट्रान्ससिपमेन्ट रिले',
          '**२४ घण्टाभित्र हेलिकोप्टरबाट अक्सिजन र औषधि पुल**: सेना र निजी हेलिकोप्टरबाट भरिएका अक्सिजन सिलिन्डर, इन्सुलिन र खोप तत्काल अस्पताल हेलिप्याडमा पुर्‍याउनुपर्छ ।',
          '**पहिरो वारिपारि सुरक्षित ट्रान्ससिपमेन्ट रिले**: ३०० मिटरको पहिरो खण्डमा प्रहरी सुरक्षामा भरिया र तारको माध्यमबाट वारीका ट्रकको ग्यास, इन्धन र खाद्यान्न पारिका साना गाडीमा सार्ने रिले चलाउनुपर्छ ।',
        ],
        [
          '२. इन्धन रासनिङ र कालोबजारी कारबाही',
          'अस्पताल र एम्बुलेन्सलाई प्राथमिकता दिई **प्रजिअ इन्धन कुपन रासनिङ** लागू गर्दै कृत्रिम मूल्य बढाउने गोदाममा छापा मारी सडक विभागका डोजर २४ सै घण्टा चलाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'हवाई अक्सिजन उडान, ट्रान्ससिपमेन्ट रिले र अस्पताल-केन्द्रित इन्धन रासनिङले बाटो नखुलेसम्म पहाडी जिल्लाको जीवनरक्षा सुनिश्चित गर्छ ।',
    },
    rubric: [
      ['Establishes immediate Army/private helicopter medical oxygen, insulin, and baby-food airbridge', 'तत्काल हवाई पुलमार्फत अक्सिजन, इन्सुलिन र अत्यावश्यक खाद्यान्न ढुवानी सुचारु गरेको'],
      ['Enforces strict anti-hoarding ration price caps on fuel, LPG, and staples via joint CDO raids', 'इन्धन, ग्यास र खाद्यान्नको कालोबजारी रोक्न प्रजिअको कडा मूल्य नियन्त्रण र अनुगमन चलाएको'],
      ['Coordinates 24-hour Bailey-bridge/rock-blasting road reopening shifts with real-time traveler advisories', 'चौबीसै घण्टा सडक खुलाउने कार्य र वैकल्पिक मार्गबारे यात्रुलाई नियमित सूचना दिएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4484',
    questionType: 'Case Study',
    subject: 'Capstone: Institutional Integrity Recovery',
    marks: 10,
    sourceTitle: 'OAG Report Implementation, FPFAA 2076 Sec. 40 & PAC Accountability',
    sourcePath: CORR_PDF,
    en: {
      title: 'Case Study (Capstone): Rebuilding Credibility After Rs. 19 Crore Audit *Beruju* Expose & Staff Paralysis',
      question:
        'After the Auditor General’s Annual Report exposes Rs. 19 crore in irregular *Beruju* (fake seminar bills, unadjusted *Peski*, and variation overpayments) inside a Provincial Ministry—sparking media outrage and CIAA inquiries—terrified staff stop signing routine files completely (*Decision Paralysis*). As newly posted Secretary, rebuild both accountability and momentum.',
      introduction:
        'Unaddressed *Beruju* fuels corruption, while reactive "zero-signature paralysis" freezes legitimate public development for millions of citizens.',
      sections: [
        [
          '1. Separate Fraud Recovery From Honest Procedural Fixes',
          '**90-Day *Beruju* Triage & Recovery Task Force**: Classify the Rs. 19 crore transparently into *Asul-Upar* (cash recovery due), *Niyamit* (missing paper substantiation), and *Peski* (overdue advances)—issuing 15-day statutory demand notices cleanly and forwarding clear fraud to CIAA/Police.',
          '**Protect Good-Faith Routine File Processing**: Issue an internal **Clear Statutory Signing Checklist** reassuring honest Section Officers that fully compliant, CGAS/e-GP-verified routine payments carry institutional protection and cannot stagnate.',
        ],
        [
          '2. Transparent Public Reset & Automated Controls',
          'Publish a **Quarterly *Beruju* Settlement Scorecard** before the Provincial Public Accounts Committee (PAC) alongside locking CGAS/PAMS pre-audit gates permanently against repeat irregularities.',
        ],
      ],
      conclusion:
        'Aggressive cash *Beruju* recovery paired with clear good-faith signing checklists dissolves decision paralysis and restores institutional trust.',
    },
    ne: {
      title: 'घटना अध्ययन (क्यापस्टोन): १९ करोड बेरुजु र अख्तियार छानबिनपछि कर्मचारीमा देखिएको ‘निर्णय पक्षाघात’ अन्त्य गर्ने रणनीति',
      question:
        'महालेखापरीक्षकको प्रतिवेदनमा एक प्रदेश मन्त्रालयको रु. १९ करोड अनियमित बेरुजु (नक्कली गोष्ठी, पेश्की र भेरिएसन) सार्वजनिक भई अख्तियार छानबिन सुरु भएपछि तर्सिएका कर्मचारीले नियमित विकास फाइलमा समेत सही गर्न छोडे (Decision Paralysis) । नयाँ सचिवले कसरी सुधार र गति दिने ?',
      introduction:
        'पुरानो बेरुजुमा कडा असुली नगर्दा दण्डहीनता बढ्छ भने अर्कोतिर ‘अख्तियारको डर’ मा नियमित फाइल रोकिँदा विकास ठप्प हुन्छ ।',
      sections: [
        [
          '१. असुली र असल नियतको काम बीच स्पष्ट विभाजन',
          '**९०-दिने बेरुजु वर्गीकरण तथा असुली कार्यदल**: रु. १९ करोडलाई असुलउपर, नियमित गर्ने र पेश्कीमा वर्गीकरण गरी १५-दिने असुली र ठगी देखिएका फाइल अख्तियारमा पठाई फरफारक थाल्नुपर्छ ।',
          '**असल नियतको काममा संस्थागत सुरक्षा**: कानुन, e-GP र CGAS मापदण्ड पूरा भएका नियमित फाइल सदर गर्ने इमानदार कर्मचारीलाई पूर्ण संस्थागत संरक्षण र स्पष्ट जाँच-सूची दिनुपर्छ ।',
        ],
        [
          '२. सार्वजनिक लेखा समितिमा त्रैमासिक प्रगति',
          'प्रदेश लेखा समितिमा **त्रैमासिक बेरुजु फर्स्योट स्कोरकार्ड** पेश गर्दै प्रणालीमै दोहोरो लेखा-जाँच लक लगाउँदा संस्थाको साख र कार्यक्षमता दुवै फर्किन्छ ।',
        ],
      ],
      conclusion:
        'असुलउपर बेरुजुमा कडाइ र विधिपुर्‍याएका नियमित काममा कर्मचारी सुरक्षा ग्यारेन्टीले निर्णय पक्षाघात हटाई सुशासन पुनस्र्थापित गर्छ ।',
    },
    rubric: [
      ['Differentiates bona-fide procedural irregularity from fraudulent embezzlement to break paralysis', 'प्रक्रियागत त्रुटि र बदनियतपूर्ण हिनामिना स्पष्ट छुट्याई प्रशासनिक निर्णय-शून्यता तोडेको'],
      ['Institutes Public Accounts Committee–aligned 90-day clearance camp sorting documentary vs recovery arrears', 'कागजात प्रमाणित गर्ने र असुलउपर गर्ने बेरुजु छुट्याई ९०-दिने फर्स्योट अभियान चलाएको'],
      ['Couples lawful advance recovery with automated pre-audit digital guardrails preventing repeat Beruju', 'असुलीसँगै दोहोरिने बेरुजु रोक्न स्वचालित पूर्व-लेखापरीक्षण डिजिटल नियन्त्रण राखेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4485',
    questionType: 'Case Study',
    subject: 'Capstone: Constitutional Fiscal Federalism',
    marks: 10,
    sourceTitle: 'Constitution Schedules 5–9, Inter-Governmental Fiscal Act 2074 & Coordination Act',
    sourcePath: FED_PDF,
    en: {
      title: 'Case Study (Capstone): Provincial Finance Bill Clashing With Municipal Riverbed Royalty Collection',
      question:
        'A Provincial Finance Act asserts exclusive provincial auctioning and retention of 100% river-sand/gravel revenues across the province, conflicting sharply with three Municipalities’ Assembly-approved contracts auctioning local *Ghats* under LGOA 2074 and Schedule 8/9—leaving bidders confused and checkposts clashing on riverbanks. Resolve this constitutional fiscal deadlock cleanly.',
      introduction:
        'Contradictory provincial vs municipal natural-resource taxes breach Inter-Governmental Fiscal Management Act sharing rules and paralyze local infrastructure materials.',
      sections: [
        [
          '1. Constitutional & Statutory Allocation Clarity',
          '**Schedule 8/9 & Inter-Governmental Fiscal Act 2074 Rule**: Natural resource aggregate fees fall under Local collection/revenue-sharing compacts (60% Local : 40% Province sharing split under statutory IGFMA norms)—never unilateral 100% provincial confiscation.',
        ],
        [
          '2. Coordinated Federalism Resolution Mechanism',
          '**Halt Rival Ghat Checkposts Immediately via CDO & Coordination Act**: Prevent physical confrontation by temporarily holding disputed auction awards and instructing both Provincial Revenue Offices and Municipalities to avoid duplicate tolls.',
          '**Convene Provincial Coordination Council (*Pradesh Samanwaya Parishad*) Resolution**: Anchor a binding statutory settlement aligning the Provincial Finance Act’s next amendment with IGFMA’s **Single-Window Municipal Auction + Automated 60:40 *SuTRA* Split Ledger**—refunding excess contractor security cleanly while restoring lawful aggregate supply.',
        ],
      ],
      conclusion:
        'Halting rival riverbank tolls and enforcing IGFMA’s 60:40 automated *SuTRA* split via the Provincial Coordination Council resolves federal fiscal friction lawfully.',
    },
    ne: {
      title: 'घटना अध्ययन (क्यापस्टोन): प्रदेश आर्थिक ऐन र नगरपालिकाबीच नदीजन्य पदार्थ रोयल्टी संकलनको संवैधानिक द्वन्द्व समाधान',
      question:
        'एक प्रदेश आर्थिक ऐनले प्रदेशभरिको बालुवा–गिट्टी लिलामी र शतप्रतिशत राजस्व प्रदेशकै हुने व्यवस्था गरेपछि तीन नगरपालिकाले स्थानीय सरकार सञ्चालन ऐनअनुसार आ-आफ्नै घाट ठेक्का लगाउँदा नदी किनारमा दोहोरो ढाट र झडपको स्थिति आएको छ । संवैधानिक वित्तीय विवाद कसरी सुल्झाउने ?',
      introduction:
        'संघीयतामा प्राकृतिक स्रोत राजस्वमा दोहोरो अधिकार दाबी हुँदा नागरिक र निर्माण बजारमाथि दोहोरो कर र तीन तहबीच द्वन्द्व सिर्जना हुन्छ ।',
      sections: [
        [
          '१. संवैधानिक अनुसूची र अन्तर-सरकारी वित्त ऐन स्पष्टता',
          '**साझा अधिकार र ६०:४० बाँडफाँड सूत्र**: संविधानको अनुसूची ८/९ र अन्तर-सरकारी वित्त व्यवस्थापन ऐन २०७४ अनुसार स्थानीय तहबाट संकलन हुने नदीजन्य राजस्व ६० प्रतिशत स्थानीय र ४० प्रतिशत प्रदेशमा बाँडफाँड हुने कानुनी व्यवस्था छ ।',
        ],
        [
          '२. समन्वयात्मक संवैधानिक निकास',
          '**प्रजिअमार्फत दोहोरो ढाट तत्काल निषेध**: झडप रोक्न एकै खोलामा दोहोरो कर ढाट राख्न निषेध गरी विवादित दोहोरो ठेक्का प्रक्रिया अस्थायी रूपमा स्थगित गर्नुपर्छ ।',
          '**प्रदेश समन्वय परिषद्बाट एकद्वार लिलामी र स्वचालित ६०:४० बाँडफाँड**: प्रदेश समन्वय परिषद्को बैठकमार्फत प्रदेश आर्थिक ऐनलाई संघीय वित्त ऐनसँग मिलाई **पालिकाबाट एकद्वार लिलामी र सूत्र (SuTRA) बाट स्वचालित ६०:४० कोष बाँडफाँड** लागू गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'दोहोरो ढाट रोकेर प्रदेश समन्वय परिषद्बाट एकद्वार लिलामी र स्वचालित ६०:४० बाँडफाँड लागू गर्दा वित्तीय संघीयता सुदृढ हुन्छ ।',
    },
    rubric: [
      ['Defends constitutional Intergovernmental Fiscal Management Act 60:40 sand royalty split', 'अन्तर-सरकारी वित्त व्यवस्थापन ऐनअनुसारको ६०:४० नदीजन्य पदार्थ रोयल्टी बाँडफाँड कायम राखेको'],
      ['Escrows disputed surcharge safely in Treasury single account pending Fiscal Commission ruling', 'विवादित रकम कतै खर्च नगरी राष्ट्रिय प्राकृतिक स्रोत तथा वित्त आयोगको निर्णय पर्खेर राखेको'],
      ['Maintains joint IEE-compliant riverbed monitoring without halting lawful construction aggregate supply', 'आईईई मापदण्डअनुसार नदी दोहन अनुगमन जारी राखी वैध निर्माण सामग्री आपूर्ति नरोकेको'],
    ],
  }),
];
