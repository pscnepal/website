import { p3Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';
const GEO_PDF = '/materials/nepal-parichaya-geography.pdf';
const GG_PDF = '/materials/good-governance-act-2064.pdf';
const LGOA_PDF = '/materials/local-government-operation-act-2074.pdf';
const PF_PDF = '/materials/public-procurement-fiscal-act.pdf';
const ETA_PDF =
  'https://giwmscdnone.gov.np/media/pdf_upload/15.%20%E0%A4%B5%E0%A4%BF%E0%A4%A6%E0%A5%8D%E0%A4%AF%E0%A5%81%E0%A4%A4%E0%A5%80%E0%A4%AF%20(%E0%A4%87%E0%A4%B2%E0%A5%87%E0%A4%95%E0%A5%8D%E0%A4%9F%E0%A5%8D%E0%A4%B0%E0%A5%8B%E0%A4%A8%E0%A4%BF%E0%A4%95)%20%E0%A4%95%E0%A4%BE%E0%A4%B0%E0%A5%8B%E0%A4%AC%E0%A4%BE%E0%A4%B0%20%E0%A4%90%E0%A4%A8%2C%20%E0%A5%A8%E0%A5%A6%E0%A5%AC%E0%A5%A9_jkxllj0.pdf';

export const PAPER_3_BATCH_H_QUESTIONS: WrittenQuestion[] = [
  p3Q({
    id: 'PSC-WR-3190',
    subject: 'Digital Infrastructure & Cloud Policy',
    marks: 5,
    sourceTitle: 'National Cyber Security Policy 2080 & Data Residency Balance',
    sourcePath: ETA_PDF,
    en: {
      title: 'Sovereign National Cloud, Data Localization vs Cross-Border SaaS Competitiveness',
      question:
        'Calls for strict 100% "Data Localization" inside Nepal protect citizen sovereignty yet risk crippling agile Nepalese SaaS startups and banks unable to afford redundant local cloud services. Design a tiered data-residency policy balancing security and innovation.',
      introduction:
        'Smart digital sovereignty protects critical citizen biometrics locally while preserving frictionless global cloud access for export-oriented Nepali tech enterprises.',
      sections: [
        [
          '1. Pitfalls of Blanket Data Localization Mandates',
          'Forcing every startup and payment app to host exclusively inside Singha Durbar’s GIDC or tiny domestic server racks without Tier-III/IV failover creates latency penalties, blocks global AI/GPU cloud tools, and increases single-location quake/fire exposure.',
        ],
        [
          '2. Risk-Tiered Localization & Hydro-Powered Green Data Parks',
          'Enact a three-tier **Data Classification Framework**: restrict *Tier-1 Sovereign/Citizen Sensitive Data* (NID biometrics, land cadastre, health registries, tax vaults) strictly inside multi-region geo-redundant domestic cloud clusters (Kathmandu + Hetauda/Butwal DR); permit *Tier-2 Commercial/Financial Mirroring* with real-time regulator audit access; and allow *Tier-3 General SaaS* cross-border portability under adequacy protections while attracting green hydro-cooled data centers to Nepal.',
        ],
      ],
      conclusion:
        'Three-tier data classification coupled with hydro-cooled multi-city disaster recovery secures sovereignty without isolating Nepali software exporters.',
    },
    ne: {
      title: 'सार्वभौम राष्ट्रिय क्लाउड: डेटा स्थानीयकरण (Data Localization) र सीमापार SaaS प्रतिस्पर्धाबीच सन्तुलन',
      question:
        'नागरिक डेटा सुरक्षाका लागि १००% "डेटा स्थानीयकरण" को माग उठिरहँदा महँगो स्थानीय सर्भर बाध्यताले नेपाली आइटी र SaaS स्टार्टअपहरूको विश्व प्रतिस्पर्धा प्रभावित हुने चिन्ता छ । सन्तुलित तहगत डेटा–निवास नीति प्रस्तुत गर्नुहोस् ।',
      introduction:
        'संवेदनशील राष्ट्रिय अभिलेख स्वदेशमै सुरक्षित राख्दै सफ्टवेयर निर्यात गर्ने स्टार्टअपलाई विश्वव्यापी क्लाउड पहुँच खुला राख्ने मध्यमार्ग नै बुद्धिमत्तापूर्ण डिजिटल नीति हो ।',
      sections: [
        [
          '१. एकमुष्ट डेटा स्थानीयकरणको व्यावहारिक जोखिम',
          'पर्याप्त टियर–३/४ ब्याकअप बिना सबै स्टार्टअपलाई स्वदेशी सर्भरमा मात्र सीमित गर्दा लागत बढ्ने, विश्वस्तरीय क्लाउड र AI टुल छुट्ने र भूकम्प–आगलागीको एकल बिन्दु जोखिम (Single Point of Failure) बढ्दछ ।',
        ],
        [
          '२. तीन–तहको डेटा वर्गीकरण र जलविद्युत् हरित डेटा सेन्टर',
          'प्रथम तह (बायोमेट्रिक NID, मालपोत, कर र स्वास्थ्य) लाई काठमाडौँबाहिर हेटौँडा/बुटवलसहित बहु–क्षेत्रीय स्वदेशी क्लाउडमा अनिवार्य राख्ने; द्वितीय तह (बैङ्किङ) मा नियामक पहुँचसहित मिरर सर्भर राख्ने; तथा तृतीय तह (SaaS/निर्यात प्रविधि) मा सुरक्षित सीमापार प्रवाह खुला राख्दै सस्तो बिजुलीमा हरित डेटा पार्क आकर्षित गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'तहगत डेटा वर्गीकरण र बहु–सहरिय जलविद्युत् डेटा पार्कले डिजिटल सार्वभौमिकता र आइटी निर्यात दुवैको संरक्षण गर्दछ ।',
    },
    rubric: [
      ['Balanced GIDC resilience limits and startup SaaS needs against blanket localization.', 'एकमुष्ट स्थानीयकरणको लागत/ब्याकअप जोखिम र स्टार्टअप आवश्यकता तौलिएको ।'],
      ['Proposed 3-tier classification (Tier-1 local multi-region, Tier-2 mirror, Tier-3 SaaS flow).', 'तीन–तह डेटा वर्गीकरण र हरित डेटा पार्क सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3191',
    subject: 'Critical Infrastructure Cybersecurity',
    marks: 10,
    sourceTitle: 'National Cyber Security Center (NCSC) & Banking/Grid Resilience',
    sourcePath: ETA_PDF,
    en: {
      title: 'Protecting Nepal’s Banking SWIFT Switches, National Payment Grid & Power Substation SCADA From Cyberattacks',
      question:
        'Past ATM switch heists, government domain ransomware shutdowns, and rising connectivity of NEA substations expose Nepal’s critical banking, telecom, and electricity grids to state-sponsored and criminal cyberattacks. Propose comprehensive Critical Information Infrastructure (CII) defense.',
      introduction:
        'In a hyper-connected economy, a single compromised payment switch or unpatched hydropower SCADA controller can paralyze banking and power across 77 districts overnight.',
      sections: [
        [
          '1. Threat Landscape Across Nepali Finance, Gov-Tech & Energy',
          'Outdated legacy operating systems on municipal portals, weak 24/7 SOC monitoring across mid-tier BFIs/cooperatives, unsegmented IT/OT connections inside hydropower SCADA telemetry, and fragmented CERT reporting expose Nepal’s financial and energy backbone.',
        ],
        [
          '2. Binding CII Standards, Zero-Trust Grid Air-Gaps & Active Threat Hunting',
          'Legally designate BFIs, NCHL/Fonepay switches, telecom core gateways, TIA air-traffic control, and NEA load-dispatch SCADA as protected **Critical Information Infrastructure (CII)** under the National Cyber Security Center; mandate quarterly independent red-team penetration tests, air-gapped Zero-Trust OT firewalls on substation controls, unified financial **FinCERT** rapid threat sharing within 2 hours of anomaly, and mandatory cyber-hygiene licensing for Gov-Tech vendors.',
        ],
      ],
      conclusion:
        'Enforcing CII designation, segmented OT SCADA defense, and rapid FinCERT coordination builds resilient national cyber immunity.',
    },
    ne: {
      title: 'नेपालको बैङ्किङ SWIFT स्विच, भुक्तानी सञ्जाल र विद्युत् सबस्टेसन SCADA को साइबर सुरक्षा रक्षा',
      question:
        'विगतका एटीएम स्विच ह्याकिङ, सरकारी वेबसाइटमा र्‍यानसमवेयर आक्रमण र विद्युत् ग्रिडको डिजिटलाइजेसनले नेपालका महत्त्वपूर्ण वित्तीय र ऊर्जा पूर्वाधारमा गम्भीर साइबर खतरा देखाएको छ । समग्र संवेदनशील सूचना पूर्वाधार (CII) सुरक्षा खाका प्रस्तुत गर्नुहोस् ।',
      introduction:
        'एउटा कमजोर भुक्तानी स्विच वा असुरक्षित सबस्टेसन कन्ट्रोलर ह्याक हुँदा देशभरको बैङ्किङ र विद्युत् आपूर्ति रातारात ठप्प हुने जोखिम रहन्छ ।',
      sections: [
        [
          '१. बैङ्किङ, सरकारी पोर्टल र ऊर्जा ग्रिडका साइबर जोखिम',
          'म्याद सकिएका पुराना सफ्टवेयर, २४सै घण्टा सक्रिय सुरक्षा निगरानी (SOC) अभाव, जलविद्युत् SCADA प्रणाली र कार्यालय नेटवर्कबीच पृथकीकरण नहुनु तथा घटना रिपोर्टिङमा ढिलाइ मुख्य कमजोरी हुन् ।',
        ],
        [
          '२. अनिवार्य CII मापदण्ड, शून्य–विश्वास SCADA र FinCERT समन्वय',
          'बैङ्क स्विच, दूरसञ्चार कोर, विमानस्थल र विद्युत् भार प्रेषण केन्द्रलाई कानुनी रूपमा **अति संवेदनशील सूचना पूर्वाधार (CII)** घोषणा गरी त्रैमासिक रेड–टिम परीक्षण अनिवार्य गर्ने; सबस्टेसन OT नेटवर्कमा कडा एयर–ग्याप र जिरो–ट्रस्ट फायरवाल राख्ने र बैङ्कहरूबीच २ घण्टामै सूचना साटासाट गर्ने सक्रिय FinCERT सञ्चालन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'CII कानुनी मापदण्ड, पृथक्कृत SCADA सुरक्षा र सक्रिय FinCERT समन्वयले राष्ट्रिय वित्तीय तथा ऊर्जा प्रणालीलाई साइबर आक्रमणबाट सुरक्षित बनाउँछ ।',
    },
    rubric: [
      ['Identified ATM/Swift, ransomware, and unsegmented hydropower OT/SCADA cyber exposure.', 'बैङ्किङ स्विच, र्‍यानसमवेयर र जलविद्युत् SCADA जोखिम औँल्याइएको ।'],
      ['Designed CII statutory designation, air-gapped Zero-Trust OT rules, and 2-hour FinCERT sharing.', 'CII घोषणा, SCADA पृथकीकरण र FinCERT समन्वय सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3192',
    subject: 'Digital Youth Safety',
    marks: 5,
    sourceTitle: 'National Penal Code Sec. 125 (Gambling), Cyber Bureau & Youth Protection',
    sourcePath: ETA_PDF,
    en: {
      title: 'Online Youth Gambling, Illegal Crypto-Betting Apps (*1xBet*) & Digital Addiction Governance',
      question:
        'Aggressive influencer promotion of offshore online betting apps (*1xBet* clones) and high-interest instant loan-apps is plunging Nepali college students into severe debt, blackmail, and foreign-exchange drainage. Recommend multi-layered tech-financial disruption.',
      introduction:
        'Clamping down only on low-level student gamblers fails while offshore betting syndicates launder crores daily through rented domestic bank/wallet mule accounts.',
      sections: [
        [
          '1. Anatomy of Offshore Betting & Predatory Loan-App Syndicates',
          'Foreign gambling platforms lure unemployed youth via local Telegram/YouTube influencers, process instant deposits via *mule domestic e-wallet accounts* bypassing IP blocks, and trap desperate bettors in illicit APK loan apps threatening contact-list sextortion.',
        ],
        [
          '2. Mule-Account AI Detection, Influencer Liability & Prevention',
          'Deploy NRB/FIU behavioral transaction monitoring auto-freezing suspicious high-velocity P2P *mule wallets*; prosecute Nepali digital promoters ruthlessly under Penal Code Sec. 125 and Advertising Regulation Act; coordinate with app stores/NTA DNS filters to scrub illegal betting/loan APKs; and run campus financial-risk awareness.',
        ],
      ],
      conclusion:
        'Cutting off domestic e-wallet *mule accounts* and penalizing local influencer ads starves offshore betting syndicates effectively.',
    },
    ne: {
      title: 'युवापुस्तामा अनलाइन जुवा (1xBet जस्ता एप), अवैध क्रिप्टो सट्टेबाजी र डिजिटल लत नियन्त्रण',
      question:
        'सामाजिक सञ्जाल इन्फ्लुएन्सरमार्फत हुने अवैध अनलाइन जुवा/सट्टेबाजी र ठगी लोन–एपको प्रचारले नेपाली कलेज युवालाई ऋण, ब्ल्याकमेल र विदेशी मुद्रा पलायनको जालोमा फसाएको छ । प्राविधिक र वित्तीय नियन्त्रण उपाय लेख्नुहोस् ।',
      introduction:
        'केवल वेबसाइट ब्लक गरेर मात्र अनलाइन जुवा रोकिँदैन; स्वदेशी वालेटका "म्यूल खाता" र स्थानीय प्रचार सञ्जाललाई एउटै प्रहारमा निस्तेज पार्नुपर्दछ ।',
      sections: [
        [
          '१. अवैध बेटिङ र सिकारी लोन–एपको कार्यशैली',
          'विदेशी सट्टेबाजी एपहरूले नेपाली युट्युबर–टिकटकमार्फत प्रचार गरी स्वदेशी भाडाका डिजिटल वालेट (Mule Accounts) मार्फत पैसा संकलन गर्ने र हारेका युवालाई अवैध लोन–एपबाट चरम मानसिक यातना दिने गरेका छन् ।',
        ],
        [
          '२. म्यूल–खाता AI पहिचान, प्रचारकमाथि कारबाही र डिजिटल सचेतना',
          'राष्ट्र बैङ्क र FIU ले अस्वाभाविक साना–धेरै P2P वालेट कारोबार तुरुन्त रोक्का गर्ने (Mule Detection) प्रणाली चलाउने, प्रचार गर्ने इन्फ्लुएन्सरमाथि विज्ञापन ऐन र जुवा कसुरमा कडा कारबाही गर्ने, गुगल/एप स्टोर समन्वयमा अवैध एप हटाउने र कलेजस्तरमा डिजिटल–वित्तीय जोखिम सचेतना चलाइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'घरेलु वालेट म्यूल–खाता नियन्त्रण र स्थानीय प्रचारकमाथिको कडा कारबाहीले अवैध अनलाइन सट्टेबाजीको आर्थिक मेरुदण्ड भाँच्दछ ।',
    },
    rubric: [
      ['Exposed domestic e-wallet mule accounts, influencer promotion, and APK loan-app blackmail.', 'म्यूल वालेट खाता, इन्फ्लुएन्सर प्रचार र लोन–एप धम्की पहिचान गरिएको ।'],
      ['Proposed AI mule-wallet freezes, promoter prosecution, store takedowns, and campus literacy.', 'म्यूल खाता रोक्का, प्रचारक कारबाही र सचेतना सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3193',
    subject: 'IT Value Chain & Innovation',
    marks: 5,
    sourceTitle: 'IIDS IT Export Report & Global Capability Centers',
    sourcePath: PF_PDF,
    en: {
      title: 'Ascending Nepal’s Tech Value Ladder: Moving From Low-Cost Outsourcing to Product SaaS, Semiconductors & Embedded R&D',
      question:
        'Nepal’s IT sector already generates over $500M annually mostly through coding outsourcing, QA, and data labeling—yet rising AI automation threatens low-margin body-shopping. How can Nepal climb into high-value SaaS IP, chip verification, and Global Capability Centers (GCCs)?',
      introduction:
        'Compete on world-class engineering talent and global SaaS intellectual property rather than racing downward on $5/hour data-annotation labor.',
      sections: [
        [
          '1. Vulnerability of Service-Only Body-Shopping to AI Automation',
          'Basic web coding and manual QA testing face rapid generative-AI price compression, while restrictive foreign-equity rules, awkward overseas marketing payment caps, and limited senior product architects hold back Nepali original IP products.',
        ],
        [
          '2. IP Tax Holidays, Outbound Marketing FX Windows & Chip/Embedded Labs',
          'Grant 10-year 0% corporate tax specifically on *domestically owned SaaS & patent licensing revenues* rather than mere coding hours; authorize seamless NRB automatic foreign-exchange credit lines for global SaaS cloud hosting and international marketing; and partner KU/TU/Pulchowk with diaspora semiconductor veterans to launch **VLSI/Embedded Design & AI Systems Fellowships** attracting mid-sized GCC engineering centers.',
        ],
      ],
      conclusion:
        'Zero-hassle overseas cloud/marketing FX access and VLSI/SaaS IP tax incentives propel Nepali IT into billion-dollar global products.',
    },
    ne: {
      title: 'नेपाली आइटी क्षेत्रको मूल्य–श्रृङ्खला उकाल्ने रणनीति: सस्तो आउटसोर्सिङबाट SaaS उत्पादन, चिप डिजाइन र R&D तर्फ',
      question:
        'नेपालको आइटी निर्यात ५० करोड डलर नाघे पनि अधिकांश आय सामान्य कोडिङ र डाटा लेबलिङमा सीमित हुँदा AI स्वचालनले सस्तो श्रम बजार खस्किने खतरा छ । उच्च मूल्यको SaaS उत्पादन, सेमिकन्डक्टर र R&D केन्द्र आकर्षित गर्ने उपाय लेख्नुहोस् ।',
      introduction:
        'सस्तो श्रमको आउटसोर्सिङ सधैँ सुरक्षित रहँदैन; बौद्धिक सम्पत्तिमा आधारित मौलिक सफ्टवेयर (Product SaaS) र चिप/इम्बेडेड इन्जिनियरिङ नै दिगो भविष्य हो ।',
      sections: [
        [
          '१. सामान्य आउटसोर्सिङको AI जोखिम र संरचनागत बाधा',
          'जेनेरेटिभ AI ले सामान्य कोडिङ र टेस्टिङको मूल्य घटाइरहेको बेला विदेशमा मार्केटिङ र क्लाउड खर्च तिर्ने डलर बाधा तथा वरिष्ठ प्रडक्ट आर्किटेक्टको कमीले नेपाली मौलिक सफ्टवेयर पछि परेको छ ।',
        ],
        [
          '२. IP कर छुट, सहज डलर मार्केटिङ र VLSI/सेमिकन्डक्टर फेलोसिप',
          'साधारण आउटसोर्सिङको साटो स्वदेशी बौद्धिक सम्पत्तियुक्त SaaS र प्रविधि उत्पादन आम्दानीमा १० वर्षे कर सहुलियत दिने, अन्तर्राष्ट्रिय क्लाउड–मार्केटिङका लागि राष्ट्र बैङ्कबाट स्वचालित डलर भुक्तानी खोल्ने र प्रवासी चिप–विज्ञसँग विश्वविद्यालयमा VLSI तथा इम्बेडेड R&D ल्याब स्थापना गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'IP केन्द्रित कर प्रोत्साहन, सहज डलर मार्केटिङ र विश्वविद्यालय चिप–डिजाइन सहकार्यले नेपाली आइटीलाई विश्वस्तरीय उत्पादन शक्तिका रूपमा स्थापित गर्दछ ।',
    },
    rubric: [
      ['Diagnosed AI price compression on low-end outsourcing and overseas marketing FX hurdles.', 'AI को दबाब र विदेश मार्केटिङ डलर अवरोध पहिचान गरिएको ।'],
      ['Proposed SaaS IP tax holidays, frictionless SaaS FX windows, and university VLSI/GCC hubs.', 'IP कर सहुलियत, सहज डलर सीमा र चिप/R&D ल्याब सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3194',
    subject: 'Copyright & Creative Economy',
    marks: 5,
    sourceTitle: 'Copyright Act 2059 & Digital Creative Enforcement',
    sourcePath: ETA_PDF,
    en: {
      title: 'Intellectual Property Enforcement & Stopping Piracy of Nepali Cinema, Music, Books & Software',
      question:
        'Rampant Telegram/YouTube cam-rip movie leaks, unauthorized photocopied university textbooks, and zero-royalty FM/hotel music broadcasting rob Nepalese filmmakers, authors, and musicians of fair livelihoods. Propose modern Copyright Act 2059 enforcement.',
      introduction:
        'Creativity withers when months of artistic writing and filmmaking yield stolen pirated files online before opening weekend closes.',
      sections: [
        [
          '1. Weak Deterrence Inside Nepal’s Copyright Ecosystem',
          'Under-resourced Copyright Registrar desks lack specialized cyber-takedown links, Collective Management Organizations (CMOs) for music royalties remain deadlocked by faction fights, and police rarely prioritize digital book/film piracy complaints.',
        ],
        [
          '2. Fast DMCA-Style Takedowns & Transparent Digital Royalty CMOs',
          'Update the Copyright Act 2059 creating **48-Hour Rapid Cyber Takedown Orders** binding ISPs/telecoms against pirated streaming domains alongside proportionate fines; unify transparent audited digital music **Royalty Collection Societies (CMOs)** distributing airplay fees automatically to composers and lyricists from broadcasters, clubs, and streaming apps; and fund affordable licensed e-textbook access inside campus libraries.',
        ],
      ],
      conclusion:
        'Swift digital piracy takedowns and transparent music/book royalty CMOs sustain vibrant independent Nepali arts and software.',
    },
    ne: {
      title: 'बौद्धिक सम्पत्ति संरक्षण र नेपाली चलचित्र, सङ्गीत, पुस्तक तथा सफ्टवेयरको पाइरेसी नियन्त्रण',
      question:
        'टेलिग्राम–युट्युबमा नयाँ चलचित्र लिक हुने, पुस्तकको अवैध फोटोकपी र डिजिटल सफ्टवेयर चोरी तथा रेडियो–होटेलमा गीतको रोयल्टी नतिरिने समस्याले नेपाली सर्जक मर्कामा छन् । प्रतिलिपि अधिकार ऐन २०५९ को आधुनिक कार्यान्वयन उपाय लेख्नुहोस् ।',
      introduction:
        'सिर्जनाको उचित आर्थिक प्रतिफल सुरक्षित नभएसम्म गुणस्तरीय नेपाली साहित्य, सङ्गीत, चलचित्र र सफ्टवेयर उद्योग फस्टाउन सक्दैन ।',
      sections: [
        [
          '१. प्रतिलिपि अधिकार प्रवर्द्धनका कमजोरी',
          'पाइरेसी साइट तुरुन्त बन्द गर्ने छिटो कानुनी आदेश अभाव, सङ्गीत रोयल्टी सङ्कलन समाज (CMO) बीचको आन्तरिक विवाद र डिजिटल चोरीमा फितलो प्रहरी प्राथमिकताले सर्जकहरू निरुत्साहित छन् ।',
        ],
        [
          '२. ४८ घण्टे डिजिटल टेकडाउन र पारदर्शी रोयल्टी प्रणाली',
          'प्रतिलिपि अधिकार ऐन संशोधन गरी पाइरेटेड लिङ्क ४८ घण्टाभित्र ISP मार्फत बन्द गर्ने द्रुत संयन्त्र बनाउने; गीत–सङ्गीत र पुस्तकको डिजिटल प्रयोगअनुसार स्रष्टाको खातामा सोझै जाने पारदर्शी रोयल्टी प्रणाली लागू गर्ने र विश्वविद्यालय पुस्तकालयमा सस्तो वैध ई–पुस्तक इजाजत व्यवस्था गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'द्रुत डिजिटल पाइरेसी रोक र पारदर्शी रोयल्टी वितरणले नेपाली कला, साहित्य र सफ्टवेयर सिर्जनालाई आर्थिक रूपमा आत्मनिर्भर बनाउँछ ।',
    },
    rubric: [
      ['Exposed Telegram/campus piracy, weak cyber takedowns, and fractured music CMO royalties.', 'टेलिग्राम/पुस्तक पाइरेसी, ढिलो टेकडाउन र रोयल्टी समाज विवाद औँल्याइएको ।'],
      ['Proposed 48-hour ISP takedown rules and audited digital CMO distribution.', '४८ घण्टे डिजिटल टेकडाउन र पारदर्शी CMO रोयल्टी प्रणाली सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3195',
    subject: 'Emerging Aviation & Drone Policy',
    marks: 5,
    sourceTitle: 'CAAN Unmanned Aircraft Guidelines & Mountain Logistics',
    sourcePath: GEO_PDF,
    en: {
      title: 'Drone Regulation Reform for Mountain Medicine Delivery, Agricultural Spraying & LiDAR Land Surveying',
      question:
        'Strict multi-ministry security clearances treat small agricultural, medical-blood, and LiDAR mapping drones almost identically to manned aircraft—stifling lifesaving mountain drone-corridors tested successfully in Pyuthan and Mustang. Recommend balanced Drone Regulation.',
      introduction:
        'In roadless vertical valleys cut off by monsoon landslides, safe BVLOS cargo drones deliver vaccines and snake-bite antivenom in 12 minutes instead of a 6-hour steep trek.',
      sections: [
        [
          '1. Over-Centralized Paperwork Blocking Productive Drones',
          'Requiring repeated CDO, Home, Defense, and CAAN stamps per flight delays routine terrace fungicide spraying, rapid post-flood road-breach photogrammetry, and emergency blood delivery from district hospitals to mountain health posts.',
        ],
        [
          '2. Risk-Tiered Airspace Categories & Approved Mountain Cargo Corridors',
          'Classify drones sensibly by weight and altitude: exempt sub-2kg low-altitude registered farm/mapping micro-drones inside rural non-sensitive zones via one-time **Online Portal Self-Clearance** keeping security-red-zone geo-fencing locked; and certify standardized **Medical BVLOS (Beyond Visual Line of Sight) Drone Corridors** linking District Hospitals to remote mountain wards with real-time UTM transponder telemetry.',
        ],
      ],
      conclusion:
        'Geo-fenced online self-registration for farm/mapping drones alongside certified medical BVLOS corridors transforms Nepal’s vertical geography.',
    },
    ne: {
      title: 'पहाडी औषधि ढुवानी, कृषि छर्काइ र LiDAR नापीका लागि ड्रोन नियमन सुधार',
      question:
        'सामान्य कृषि, आकस्मिक रक्त/खोप ढुवानी र नक्साङ्कन ड्रोनमा समेत गृह, रक्षा र नागरिक उड्डयनका झन्झटिला बहु–निकाय अनुमति चाहिँदा प्युठान र मुस्ताङजस्ता सफल नमुना विस्तार हुन सकेका छैनन् । सन्तुलित ड्रोन नीति प्रस्तुत गर्नुहोस् ।',
      introduction:
        'पहिरोले सडक थुनिने दुर्गम पहाडी बस्तीमा ६ घण्टाको पैदल बाटो १२ मिनेटमा छोट्याउने जीवनरक्षक ड्रोन प्रविधिलाई सहज र सुरक्षित कानुनी मार्ग चाहिन्छ ।',
      sections: [
        [
          '१. अत्यधिक केन्द्रीकृत कागजी अनुमति अवरोध',
          'प्रत्येक उडानमा जिल्ला प्रशासन, गृह, रक्षा र CAAN को छुट्टाछुट्टै सिफारिस पर्खिनुपर्दा कृषि विषादी छर्काइ, बाढीपछिको द्रुत सर्वेक्षण र आकस्मिक औषधि आपूर्ति अवरुद्ध हुने गरेको छ ।',
        ],
        [
          '२. जोखिम–वर्गीकृत स्वचालित दर्ता र पहाडी मेडिकल करिडोर',
          'विमानस्थल र संवेदनशील रक्षा क्षेत्र जिओ–फेन्स (Geo-Fence) बाट लक राखी २ केजीमुनिका कृषि र नापी ड्रोनलाई एकपटकको अनलाइन पोर्टल स्वीकृतिमा खुला गर्ने तथा जिल्ला अस्पताल–दुर्गम स्वास्थ्य चौकीबीच प्रमाणित **मेडिकल BVLOS ड्रोन करिडोर** सञ्चालन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'संवेदनशील क्षेत्र जिओ–फेन्स लकसहितको सरल अनलाइन ड्रोन स्वीकृति र मेडिकल करिडोरले नेपालको पहाडी भूगोललाई प्रविधिमैत्री बनाउँछ ।',
    },
    rubric: [
      ['Critiqued multi-ministry per-flight clearances stalling farm, LiDAR, and medical drones.', 'बहु–निकाय झन्झटिले कृषि, नापी र स्वास्थ्य ड्रोन रोकेको औँल्याइएको ।'],
      ['Recommended geo-fenced portal self-clearance (<2kg) and certified medical BVLOS UTM lanes.', 'जिओ–फेन्स लक अनलाइन दर्ता र मेडिकल BVLOS करिडोर सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3196',
    subject: 'Energy Geopolitics & Regional Grids',
    marks: 10,
    sourceTitle: 'Nepal–India 10,000 MW Agreement & BBIN Cross-Border Power Grid',
    sourcePath: CONST_PDF,
    en: {
      title: 'Hydropower Geopolitics: Navigating Indian Cross-Border Trade Rules While Building the BBIN Regional Grid',
      question:
        'Nepal signed landmark 10,000 MW long-term power trade pacts with India and pioneered tri-partite power exports to Bangladesh via Indian wires—yet strict Indian CBET guidelines excluding third-country (Chinese) contractor/equity content complicate financing. Analyze Nepal’s strategic power diplomacy.',
      introduction:
        'Hydropower can bankroll Nepal’s economic transformation only when transparent regional grid rules assure every clean megawatt reliable buyers across South Asia.',
      sections: [
        [
          '1. Geopolitical Conditions Inside Cross-Border Electricity Trade (CBET)',
          'India’s Cross-Border Electricity Trade (CBET) rules deny market entry to Nepali hydro projects featuring equity ownership—or even critical EPC/OEM content—from nations sharing land borders with India without special clearance, stranding projects built with Chinese financing and narrowing Nepal’s competitive contractor pool.',
        ],
        [
          '2. Multi-Directional Energy Diplomacy & Domestic Value Protection',
          'First, maintain strict diplomatic openness keeping competitive international tenders compliant while negotiating clear grandfathering and technical transparency norms with New Delhi so non-equity engineering contractors aren’t arbitrarily blacklisted; second, expand dedicated bilateral trilateral transmission corridors (**Inaruwa–Purnia, New Butwal–Gorakhpur 400kV**) enabling smooth **BBIN (Bangladesh–Bhutan–India–Nepal) Power Pool** wheeling; third, diversify domestic off-take aggressively into green hydrogen, electric steel, and EV grids reducing single-buyer vulnerability.',
        ],
      ],
      conclusion:
        'Balancing pragmatic BBIN regional grid diplomacy with strong domestic green-industrial absorption protects Nepal from monopsony risks.',
    },
    ne: {
      title: 'जलविद्युत् भूराजनीति: भारतीय सीमापार व्यापार नियम र BBIN क्षेत्रीय ऊर्जा ग्रिड निर्माण',
      question:
        'भारतसँग १०,००० मेगावाट दीर्घकालीन सम्झौता र बङ्गलादेशमा त्रिपक्षीय विद्युत् निर्यात सुरु भए पनि तेस्रो मुलुक (विशेषतः चिनियाँ) लगानी वा ठेक्का संलग्न आयोजनामा भारतको CBET नीतिले अवरोध पैदा गरेको छ । नेपालको रणनीतिक ऊर्जा कूटनीति विश्लेषण गर्नुहोस् ।',
      introduction:
        'एकमात्र क्रेताको रणनीतिक सर्तमा नफसी दक्षिण एसियाली क्षेत्रीय बजार र आन्तरिक औद्योगिक खपतबीच सन्तुलन राख्नु नै नेपालको जलविद्युत् सुरक्षा हो ।',
      sections: [
        [
          '१. भारतको CBET निर्देशिका र क्रेता–केन्द्रित भूराजनीतिक सर्त',
          'भारतसँग स्थल सीमा जोडिएका देशको सेयर वा संवेदनशील ठेक्का संलग्न नेपाली आयोजनाको बिजुली भारतले नकिन्ने र बङ्गलादेश जाने प्रसारण लाइनसमेत भारतीय ग्रिडमै निर्भर रहने हुँदा नेपालको लगानी स्रोत र प्रतिस्पर्धात्मक ठेक्का छनोट खुम्चिएको छ ।',
        ],
        [
          '२. सन्तुलित BBIN ग्रिड कूटनीति र आन्तरिक खपतको रक्षाकवच',
          'भारतसँग संवादमार्फत स्वामित्व नभएका सामान्य ठेकेदार र पुराना आयोजनामा लचकता र पारदर्शी ग्रिड पहुँच खोज्ने; इनरुवा–पूर्णिया र न्यु बुटवल–गोरखपुर ४०० केभी लाइनमार्फत **BBIN बहुपक्षीय ऊर्जा पुल** बलियो पार्ने तथा बिजुली केवल कच्चा निर्यातमा सीमित नराखी स्वदेशी हरित उद्योग, यातायात र डेटा सेन्टरमा खपत गरी एकल–क्रेता जोखिम घटाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'BBIN क्षेत्रीय प्रसारण सञ्जाल विस्तार र आन्तरिक हरित औद्योगिक खपतको दोहोरो नीतिले नेपाललाई भूराजनीतिक एकल–बजार दबाबबाट जोगाउँछ ।',
    },
    rubric: [
      ['Analyzed India CBET third-country equity/contractor blocks alongside trilateral BBIN access.', 'भारतको CBET तेस्रो–मुलुक सर्त र त्रिपक्षीय BBIN मार्ग विश्लेषण गरिएको ।'],
      ['Balanced diplomatic clarity on contracts with 400kV BBIN wheeling and domestic green consumption.', 'पारदर्शी कूटनीति, BBIN ४०० केभी लाइन र आन्तरिक खपत विविधीकरण सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3197',
    subject: 'Transboundary Water Treaties',
    marks: 10,
    sourceTitle: 'Koshi, Gandak & Mahakali Treaties & Equitable Basin Diplomacy',
    sourcePath: GEO_PDF,
    en: {
      title: 'Reforming Nepal’s Historic River Treaties (Koshi, Gandak, Mahakali): Flood-Compensation & Equitable Basin Sharing',
      question:
        'Nepalese citizens still view the Koshi (1954), Gandak (1959), and Mahakali (1996) agreements as painful lessons in lopsided water diplomacy—citing unmet canal promises, eroded Terai land, and frozen Pancheshwar DPR talks. Formulate Nepal’s principled water-diplomacy reset.',
      introduction:
        'River treaties endure across generations only when downstream flood-control benefits and upstream land-submergence costs are valued and shared fairly under international water law.',
      sections: [
        [
          '1. Historic Grievances & Unfulfilled Treaty Promises',
          'In Koshi and Gandak, barrage control rested south, Nepali canal off-takes suffered neglect, and thousands of displaced farmers waited decades for promised erosion compensation; under Mahakali, disagreements over border source origin, existing *Sarada/Lower Sarada* consumptive prior rights, and equal 50:50 benefit accounting froze the **Pancheshwar Multipurpose Project** for nearly three decades.',
        ],
        [
          '2. Principles for Future Water Diplomacy & Pending Treaty Justice',
          'Establish joint high-level **Erosion Compensation & Canal Modernization Deadlines** resolving pending Koshi–Gandak arrears to build bilateral trust; anchor future multipurpose storage projects strictly on the **UN Watercourses Principle of Equitable & Reasonable Utilization**, explicitly pricing *Regulated Dry-Season Water Augmentation* and *Flood-Peak Moderation* benefits downstream rather than valuing only hydropower megawatts; and insulate joint river commissions with independent hydro-economic transparency.',
        ],
      ],
      conclusion:
        'Settling past Koshi–Gandak farmer arrears while pricing dry-season regulated water benefits fairly anchors dignified Nepalese river diplomacy.',
    },
    ne: {
      title: 'कोशी, गण्डक र महाकाली नदी सन्धिको पुनरावलोकन: बाढी क्षतिपूर्ति र समन्यायिक बेसिन लाभ बाँडफाँट',
      question:
        'कोशी (१९५४), गण्डक (१९५९) र महाकाली (१९९६) सन्धिलाई नेपाली समाजमा असमान जलकूटनीतिको तितो पाठ मानिन्छ, जहाँ बाँकी क्षतिपूर्ति, सिँचाइ उपेक्षा र पञ्चेश्वर DPR विवाद वर्षौँदेखि थाती छन् । नेपालको सैद्धान्तिक जल–कूटनीति सुधार प्रस्तुत गर्नुहोस् ।',
      introduction:
        'तल्लो तटीय बाढी नियन्त्रण र हिउँदे पानी संवर्द्धनको लाभ तथा माथिल्लो तटीय डुबान लागतको वैज्ञानिक मूल्याङ्कनबिना नदी सम्झौता न्यायपूर्ण हुँदैनन् ।',
      sections: [
        [
          '१. ऐतिहासिक असमानता र कार्यान्वयनका थाती विवाद',
          'कोशी–गण्डकमा ब्यारेज नियन्त्रण र नेपाली नहरको उपेक्षा तथा पीडित किसानको जग्गा कटान मुआब्जा दशकौँसम्म अधुरो रह्यो; महाकाली सन्धिमा तल्लो शारदाको उपभोग्य अग्राधिकार र सीमा–मुहान विवादले पञ्चेश्वर बहुउद्देश्यीय आयोजना झन्डै तीन दशकदेखि अड्किएको छ ।',
        ],
        [
          '२. बक्यौता न्याय र भविष्यका नदी सम्झौताको सिद्धान्त',
          'कोशी र गण्डकका पुराना कटान–डुबान पीडितको मुआब्जा समयबद्ध टुङ्ग्याई विश्वास पुनर्स्थापना गर्ने; भावी ठुला जलाशय आयोजनामा बिजुलीमात्र होइन, तल्लो तटले पाउने **नियन्त्रित हिउँदे पानी (Regulated Water) र बाढी नियन्त्रण लाभको समेत मूल्य (Benefit-Sharing)** संयुक्त राष्ट्रसङ्घीय समन्यायिक जल–उपयोग सिद्धान्तअनुसार हिसाब गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'पुराना सन्धिको पीडित मुआब्जा फस्र्योट र भावी जलाशयमा नियन्त्रित पानी तथा बाढी–रक्षाको मूल्य सुनिश्चित गर्नु नै स्वाभिमानी जलकूटनीति हो ।',
    },
    rubric: [
      ['Detailed Koshi/Gandak erosion-compensation arrears and Mahakali/Sarada Pancheshwar deadlocks.', 'कोशी–गण्डक कटान मुआब्जा र महाकाली/पञ्चेश्वर अग्राधिकार विवाद स्पष्ट गरिएको ।'],
      ['Proposed pricing downstream regulated water and flood-control benefits under UN equity norms.', 'नियन्त्रित पानी र बाढी–नियन्त्रण लाभको समन्यायिक मूल्याङ्कन सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3198',
    subject: 'Transboundary Environment',
    marks: 5,
    sourceTitle: 'Indo-Gangetic Plain Airshed Cooperation & Regional Air Quality',
    sourcePath: GEO_PDF,
    en: {
      title: 'Transboundary Winter Haze (*PM2.5* Indo-Gangetic Plume): Regional Brick-Kiln & Crop-Stubble Diplomacy',
      question:
        'Between November and February, thick winter smog engulfs Nepal’s Terai cities from Nepalgunj to Biratnagar and flows up into Kathmandu Valley—driven partly by domestic burning and largely by the vast regional *Indo-Gangetic Airshed*. Outline scientific and regional diplomatic action.',
      introduction:
        'Air pollution ignores border pillars; cleaning Terai winter skies requires both domestic clean-air enforcement and joint Himalayan–Indo-Gangetic airshed diplomacy.',
      sections: [
        [
          '1. Shared Airshed Reality Across Northern India & Terai Nepal',
          'Satellite aerosol studies show winter temperature inversions trap crop-residue (*Parali*) burning smoke, coal thermal plumes, and unretrofitted kilns blowing eastward across northern India and southern Nepal—pushing Lumbini, Janakpur, and Birgunj repeatedly past hazardous >250 AQI levels.',
        ],
        [
          '2. Domestic Stubble-Mulching Incentives & BIMSTEC Airshed Protocol',
          'At home, subsidize *Happy Seeder* zero-till agricultural equipment turning paddy straw into soil mulch rather than field fires, replace coal kilns, and enforce Euro-VI standards; regionally, champion a formal **Indo-Gangetic Clean Airshed Pact** through BIMSTEC/SAARC meteorological agencies exchanging joint real-time AQI advisories and co-financing cleaner brick and biogas tech across border districts.',
        ],
      ],
      conclusion:
        'Combining domestic zero-till straw management with structured regional airshed diplomacy shields millions across Nepal’s plains and hills.',
    },
    ne: {
      title: 'सीमापार हिउँदे वायु प्रदूषण (PM2.5 इन्डो–गङ्गा वायुमण्डलीय क्षेत्र): पराल र भट्टा कूटनीति',
      question:
        'मङ्सिरदेखि फागुनसम्म नेपालगन्ज–लुम्बिनीदेखि विराटनगर र काठमाडौँसम्म ढाक्ने विषाक्त हिउँदे तुवाँलोमा आन्तरिक कारणसँगै विशाल सीमापार "इन्डो–गङ्गा वायु–क्षेत्र" (Airshed) को प्रभाव प्रमुख रहन्छ । वैज्ञानिक तथा क्षेत्रीय कूटनीतिक उपाय लेख्नुहोस् ।',
      introduction:
        'वायु प्रदूषणले अन्तर्राष्ट्रिय सिमाना चिन्दैन; तराईको श्वासप्रश्वास सुरक्षाका लागि घरेलु कडाइसँगै क्षेत्रीय साझा वायु–कूटनीति अपरिहार्य छ ।',
      sections: [
        [
          '१. साझा इन्डो–गङ्गा वायु–क्षेत्रको यथार्थ',
          'हिउँदे तापक्रम उल्टो (Inversion) मौसममा उत्तरी भारत र तराईको पराल जलाइ, कोइला उद्योग र भट्टाको धुवाँ सीमापार बगेर लुम्बिनी, वीरगन्ज र जनकपुरलाई खतरनाक >२५० AQI मा पुर्‍याउँदछ ।',
        ],
        [
          '२. घरेलु पराल व्यवस्थापन र BIMSTEC स्वच्छ वायु समझदारी',
          'स्वदेशमा किसानलाई पराल नडढाई खेतमै जोत्ने "ह्याप्पी सिडर" मेसिन र ब्रिकेटमा अनुदान दिँदै सवारी र भट्टा कडा पार्ने; क्षेत्रीय तहमा BIMSTEC मार्फत साझा **इन्डो–गङ्गा स्वच्छ वायु–क्षेत्र सम्झौता** गरी सीमावर्ती जिल्लामा संयुक्त अनुगमन र स्वच्छ प्रविधि सहकार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'घरेलु पराल–पुनर्प्रयोग प्रविधि र क्षेत्रीय साझा वायु–क्षेत्र कूटनीतिले तराई–पहाडको हिउँदे वायु सङ्कट कम गर्दछ ।',
    },
    rubric: [
      ['Linked winter inversions, Indo-Gangetic stubble/thermal plumes, and severe Terai AQI spikes.', 'इन्डो–गङ्गा साझा वायु क्षेत्र र तराई हिउँदे AQI सङ्कट स्पष्ट पारिएको ।'],
      ['Proposed domestic Happy Seeder/stubble mulch grants plus a regional BIMSTEC Airshed Pact.', 'ह्याप्पी सिडर अनुदान र क्षेत्रीय स्वच्छ वायु सम्झौता सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3199',
    subject: 'Northern Border Trade & Infrastructure',
    marks: 5,
    sourceTitle: 'Nepal–China Border Connectivity, ICDs & High-Altitude Transit',
    sourcePath: GEO_PDF,
    en: {
      title: 'International Transit & Customs Facilitation Across Northern Passes (Rasuwagadhi, Tatopani, Korala, Kimathanka)',
      question:
        'Despite China agreeing to open 14 traditional mountain crossings and upgrade Rasuwagadhi–Kerung and Tatopani–Zhangmu corridors, frequent monsoon landslides, strict customs quarantine asymmetries, and lack of bonded dry ports limit northern trade to a tiny fraction. Propose realistic upgrades.',
      introduction:
        'Turning geographical diversification along the Himalayan frontier into affordable commerce requires resilient avalanche/landslide roads and streamlined border customs.',
      sections: [
        [
          '1. Physical & Procedural Barriers Along Northern Trade Corridors',
          'Fragile steep Bhote Koshi and Trishuli gorges wash out every summer; imbalanced one-way container clearance forces Nepali traders into expensive transshipment fees at Kerung; and Nepali herbs/farm exports stall over slow Chinese GACC sanitary registration.',
        ],
        [
          '2. Tunnel-Protected Corridors, Dry Ports & GACC Mutual Registration',
          'Accelerate completion of **Timure (Rasuwagadhi) and Korala Inland Container Depots (ICDs)** alongside landslide-bypass rock-sheds and Betrawati–Syaphrubesi tunnel upgrades; expedite bilateral **GACC Customs Protocol** clearances for Nepali medicinal herbs, Orthodox tea, citrus, and buffalo/meat exports so northern trucks return full rather than empty.',
        ],
      ],
      conclusion:
        'Completed Timure/Korala dry ports, rock-shed engineering, and GACC agricultural approvals turn northern routes into sustainable two-way commerce.',
    },
    ne: {
      title: 'उत्तरी नाका (रसुवागढी, तातोपानी, कोरला, किमाथाङ्का) मा अन्तर्राष्ट्रिय पारवहन र भन्सार सहजीकरण',
      question:
        'चीनसँग १४ परम्परागत नाका खोल्ने सहमति र रसुवागढी–तातोपानी सञ्चालन भए पनि भिरालो पहिरो, एकतर्फी कन्टेनर र GACC क्वारेन्टाइन अवरोधले उत्तरी व्यापार सानो अंशमै खुम्चिएको छ । व्यावहारिक सुधार उपाय लेख्नुहोस् ।',
      introduction:
        'उत्तरी व्यापारलाई एकतर्फी आयात मात्र होइन, सुरक्षित दुईतर्फी निर्यात र वास्तविक पारवहन विकल्प बनाउन पूर्वाधार र भन्सार प्रोटोकल सुधार्नुपर्दछ ।',
      sections: [
        [
          '१. उत्तरी करिडोरका भौतिक र भन्सार अवरोध',
          'त्रिशूली र भोटेकोशीको जोखिमपूर्ण पहिरोले बर्खामा सडक रोकिनु, केरुङमा महँगो लोड–अनलोड झन्झट र चिनियाँ भन्सार (GACC) दर्ता कठिन हुँदा नेपाली कृषि र जडीबुटी निर्यात नगण्य हुनु मुख्य समस्या हुन् ।',
        ],
        [
          '२. सुख्खा बन्दरगाह, रक–सेड र GACC निर्यात प्रोटोकल',
          'टिमुरे र कोरला सुख्खा बन्दरगाह (ICD) तथा बेत्रावती–स्याफ्रुबेसी सुरुङ/रक–सेड छिटो पूरा गर्ने र चिनियाँ भन्सार (GACC) मा नेपाली जडीबुटी, चिया, सिट्रस र मासुजन्य निर्यात दर्ता सरल बनाई फर्कने कन्टेनर भरिपूर्ण बनाइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'टिमुरे–कोरला सुख्खा बन्दरगाह र GACC कृषि निर्यात स्वीकृतिले उत्तरी नाकालाई दिगो दुईतर्फी व्यापार करिडोर बनाउँछ ।',
    },
    rubric: [
      ['Diagnosed summer gorge landslides, one-way import imbalance, and slow Chinese GACC clearance.', 'पहिरो अवरोध, एकतर्फी आयात र GACC निर्यात बाधा पहिचान गरिएको ।'],
      ['Proposed Timure/Korala ICDs, rock-shed tunnels, and bilateral GACC agro/herb registrations.', 'टिमुरे/कोरला ICD, सुरुङ र GACC प्रोटोकल सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3200',
    subject: 'Foreign Policy & Diplomatic Service',
    marks: 5,
    sourceTitle: 'Foreign Service Reforms & Ambassadorial Appointment Standards',
    sourcePath: CONST_PDF,
    en: {
      title: 'Career Diplomats vs Political Quota Ambassadors: Restoring Professional Institutional Memory in Missions',
      question:
        'Wholesale partisan recall and quota-sharing of ambassadorships every coalition turnover embarrasses Nepal internationally and leaves key capitals empty for months. Evaluate balancing Foreign Service career professionals against eminent non-career envoys.',
      introduction:
        'Amateurs chasing prestige residences cannot match seasoned Foreign Service diplomats skilled in treaty law, economic intelligence, and crisis evacuation.',
      sections: [
        [
          '1. Diplomatic Cost of Coalition Quota Spoils & Revolving Recalls',
          'When incoming governments recall previous party-quota envoys en masse—including from Washington, Beijing, New Delhi, and Gulf labor hubs—negotiations reset to zero, donor confidence drops, and partisan cronies treat missions like holiday perks.',
        ],
        [
          '2. Statutory 75:25 Career Benchmark & Fixed-Term Cooling Security',
          'Enact a **Foreign Service Governance Charter** preserving at least **75%–80% of ambassadorial posts strictly for career Ministry of Foreign Affairs diplomats**; restrict remaining 20% non-career slots exclusively to nationally eminent scholars/economists meeting strict language and conflict-of-interest standards; and prohibit arbitrary mass en-bloc recalls mid-term absent proven misconduct.',
        ],
      ],
      conclusion:
        'Protecting a 75%+ career-diplomat core and ending mid-term political sweeps rebuilds Nepal’s diplomatic continuity and prestige.',
    },
    ne: {
      title: 'व्यावसायिक कूटनीतिज्ञ बनाम दलीय कोटा राजदूत: नेपाली नियोगमा संस्थागत स्मृति संरक्षण',
      question:
        'सत्ता गठबन्धन फेरिएपिच्छे राजदूतहरूलाई एकमुष्ट फिर्ता बोलाउने र दलीय भागबन्डामा असम्बन्धित व्यक्ति पठाउने प्रवृत्तिले नेपालको अन्तर्राष्ट्रिय साख खस्काएको छ । व्यावसायिक परराष्ट्र सेवा र राजदूत नियुक्ति मापदण्ड लेख्नुहोस् ।',
      introduction:
        'सन्धि–वार्ता, आर्थिक कूटनीति र सङ्कट उद्धारमा निपुण व्यावसायिक कूटनीतिज्ञबिना दलीय कार्यकर्ताको भरमा देशको परराष्ट्र हित सुरक्षित हुन सक्दैन ।',
      sections: [
        [
          '१. भागबन्डा नियुक्ति र आवधिक फिर्ताको कूटनीतिक क्षति',
          'भारत, चीन, अमेरिका र खाडी नियोगसमेत खाली राख्दै सत्ता फेरिँदा राजदूत फिर्ता बोलाइँदा द्विपक्षीय वार्ता शून्यमा झर्ने र अयोग्य व्यक्ति जाँदा नियोगको गरिमा घट्ने समस्या छ ।',
        ],
        [
          '२. ७५%–८०% परराष्ट्र क्याडर सुनिश्चितता र कार्यकाल सुरक्षा',
          'कम्तीमा **७५%–८०% राजदूत पद अनिवार्य रूपमा व्यावसायिक परराष्ट्र सेवा (Career Diplomats)** का लागि सुरक्षित गर्ने, बाँकी २०% मा भाषा र कूटनीतिक क्षमता भएका प्रबुद्ध विज्ञ मात्र पठाउने र गम्भीर कसुरबाहेक बिचैमा एकमुष्ट फिर्ता नबोलाउने कानुनी सुनिश्चितता गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        '७५% भन्दा बढी व्यावसायिक परराष्ट्र क्याडर र सुरक्षित कार्यकालले नेपालको कूटनीतिक विश्वसनीयता र निरन्तरता जोगाउँछ ।',
    },
    rubric: [
      ['Critiqued coalition ambassador recalls breaking negotiations and embarrassing missions.', 'सत्तापिच्छे फिर्ता बोलावट र दलीय कोटाको कूटनीतिक क्षति औँल्याइएको ।'],
      ['Advocated >=75% career MOFA quotas, strict eminence screens for the rest, and tenure security.', '७५%+ परराष्ट्र क्याडर कोटा र कार्यकाल सुरक्षा सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3201',
    subject: 'Peacebuilding & Soft Power',
    marks: 5,
    sourceTitle: 'Nepal’s Peace Process, Lumbini & Neutral Track-II Diplomacy',
    sourcePath: CONST_PDF,
    en: {
      title: 'Nepal’s Humanitarian & Peace-Hub Niche: Utilizing Lumbini and Neutral Mediation Legacy Globally',
      question:
        'As a non-aligned Himalayan nation that transformed a decade-long civil conflict into a republic via domestic political dialogue while hosting the birthplace of Buddha, how can Nepal cultivate a niche as a neutral *Asian Peace & Track-II Dialogue Hub*?',
      introduction:
        'Small states gain disproportionate strategic resilience not by entering military alliances, but by making themselves indispensable neutral venues for global peace and reconciliation.',
      sections: [
        [
          '1. Under-Leveraged Peace & Pluralism Assets',
          'Despite being birthplace of Lord Buddha (*Lumbini*), an active troop contributor in UN Peacekeeping, and uniquely free of religious wars or cold-war military blocs, Nepal conducts virtually zero structured Track-II international mediation retreats or peace-studies fellowships.',
        ],
        [
          '2. Building *Lumbini Dialogue Forum* & Conflict-Resolution Training',
          'Convene an annual neutral **Lumbini Peace & Reconciliation Forum** hosting quiet Track-II Asian climate, transboundary water, and civil-war mediation workshops alongside *Sagarmatha Sambad*; upgrade Birendra Peace Operations Training Centre (BPOTC Panchkhal) into a UN-accredited regional civilian-military mediation academy; and conclude domestic Transitional Justice credibly to protect moral authority.',
        ],
      ],
      conclusion:
        'Anchoring neutral *Lumbini* Track-II dialogues and UN mediation training elevates Nepal’s peaceful global standing alongside national security.',
    },
    ne: {
      title: 'नेपालको शान्ति र मानवीय कूटनीतिक पहिचान: लुम्बिनी र तटस्थ मध्यस्थता मञ्चको विश्व उपयोग',
      question:
        'बुद्धको जन्मस्थल लुम्बिनी, असङ्गलग्न परराष्ट्र नीति, शान्ति सेनाको लामो योगदान र घरेलु द्वन्द्व संवादबाटै रूपान्तरण गरेको अनुभवसहित नेपालले कसरी एसियाकै तटस्थ "शान्ति तथा ट्र्याक–२ संवाद केन्द्र" को प्रतिष्ठा बनाउन सक्दछ ?',
      introduction:
        'सैन्य गुटबाट टाढा रहने साना राष्ट्रहरूले तटस्थ शान्ति संवाद र मानवीय कूटनीतिको अपरिहार्य थलो बनेर आफ्नो रणनीतिक सुरक्षा र सम्मान बढाउँदछन् ।',
      sections: [
        [
          '१. उपयोग हुन नसकेको शान्ति तथा सफ्ट–पावर पुँजी',
          'ऐतिहासिक शान्ति र धार्मिक सहिष्णुताको पहिचान भए पनि सङ्गठित ट्र्याक–२ अन्तर्राष्ट्रिय संवाद मञ्च, शान्ति अध्ययन केन्द्र र सक्रिय शान्ति कूटनीति पहल अझै न्यून छ ।',
        ],
        [
          '२. लुम्बिनी शान्ति मञ्च, पाँचखाल प्रतिष्ठान र नैतिक पूर्णता',
          'सगरमाथा संवादसँगै वार्षिक **लुम्बिनी शान्ति तथा मेलमिलाप मञ्च** मार्फत क्षेत्रीय जलवायु, जल र द्वन्द्व संवाद आयोजना गर्ने, पाँचखाल शान्ति तालिम केन्द्रलाई क्षेत्रीय संयुक्त राष्ट्रसङ्घीय नागरिक–सैनिक मध्यस्थता एकेडेमी बनाउने र घरेलु सङ्क्रमणकालीन न्याय सम्मानजनक रूपमा टुङ्ग्याई नैतिक उचाइ जोगाइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'लुम्बिनी ट्र्याक–२ संवाद मञ्च र घरेलु शान्ति प्रक्रियाको पूर्णताले नेपाललाई विश्वमा सम्मानजनक शान्तिदूतका रूपमा उभ्याउँछ ।',
    },
    rubric: [
      ['Linked Lumbini, UN peacekeeping, and non-alignment to untapped Track-II mediation niche.', 'लुम्बिनी, शान्ति सेना र असङ्गलग्नताबाट ट्र्याक–२ शान्ति कूटनीति जोडिएको ।'],
      ['Recommended annual Lumbini Forum, Panchkhal mediation academy, and domestic TJ closure.', 'लुम्बिनी संवाद मञ्च, पाँचखाल एकेडेमी र सङ्क्रमणकालीन न्याय समापन सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3202',
    subject: 'Living Heritage & Urban Tourism',
    marks: 5,
    sourceTitle: 'UNESCO Heritage Management & Anti-Gentrification Safeguards',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Urban Heritage Over-Commercialization: Balancing Boutique Tourism With Living Communities in Durbar Squares & Bandipur',
      question:
        'As Kathmandu, Patan, Bhaktapur, and Bandipur boom with boutique hotels and souvenir cafes, sky-high rents and loud nightlife drive out multi-generational indigenous residents—risking hollow "open-air museums." How should heritage towns protect living communities?',
      introduction:
        'Traditional brick courtyards lose their living soul the day local families vanish and only foreign espresso signs and souvenir shops remain.',
      sections: [
        [
          '1. Gentrification & Concrete-Facade Risks in Heritage Cores',
          'Unregulated commercial conversions turn ancestral *Chhen* homes into concrete-reinforced glass cafes, displacing neighborhood *Guthi/Baja* music guilds while overcrowding fragile medieval lanes.',
        ],
        [
          '2. Heritage Conservation Subsidies & Resident-First Zoning',
          'Follow Bhaktapur-style model rules expanded with equity: provide direct municipal **Lime-Surkhi & Carved-Wood Restoration Grants** plus property-tax waivers solely for *owner-occupied residential* heritage families; restrict noise/liquor conversion density inside core *Bahals/Chowks*; and ensure tourist entrance-fee revenues directly co-fund neighborhood schools, public *Dhungedhara* water spouts, and elder care.',
        ],
      ],
      conclusion:
        'Targeted residential facade grants and tourist-fee neighborhood reinvestment keep ancient towns alive with the families who guard them.',
    },
    ne: {
      title: 'सम्पदा क्षेत्रको अति–व्यापारीकरण: दरबार स्क्वायर र बन्दीपुरमा बुटिक पर्यटन र जीवन्त स्थानीय बस्तीबीच सन्तुलन',
      question:
        'काठमाडौँ, पाटन, भक्तपुर र बन्दीपुरजस्ता ऐतिहासिक सहरमा बुटिक होटेल र क्याफेको बाढीसँगै महँगो भाडाले रैथाने बासिन्दा विस्थापित भई सम्पदा स्थल "जीवन्त सहर" बाट "निर्जीव सङ्ग्रहालय" बन्ने जोखिम छ । समुदाय र पर्यटन सन्तुलन उपाय लेख्नुहोस् ।',
      introduction:
        'नेपाली सम्पदाको वास्तविक प्राण परम्परागत इँटा–काठको घरभित्र बस्ने रैथाने परिवार, गुठी र बाजा–संस्कृतिमा अडेको हुन्छ ।',
      sections: [
        [
          '१. सम्पदा विस्थापन र मौलिकता क्षयको जोखिम',
          'व्यापारिक आकर्षणले पुर्ख्यौली घर कंक्रिट क्याफेमा बदलिनु, भाडा वृद्धिले रैथाने परिवार बाहिर सहर सर्नु र गुठी–जात्रा चलाउने समुदाय पातलिँदै जानु मुख्य खतरा हुन् ।',
        ],
        [
          '२. आवासीय सम्पदा अनुदान र पर्यटक शुल्कको स्थानीय पुनर्लगानी',
          'आफ्नै घरमा परम्परागत सुर्की–चुन र बुट्टे काठ जोगाएर बस्ने रैथाने परिवारलाई नगरपालिकाले सिधा मर्मत अनुदान र घरजग्गा कर छुट दिने; भित्री चोक–बहालमा व्यावसायिक रेस्टुरेन्ट घनत्व सीमित गर्ने र पर्यटक प्रवेश शुल्कको निश्चित हिस्सा त्यही टोलको विद्यालय, ढुङ्गेधारा र समुदाय सेवामा खर्च गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'रैथाने आवास मर्मत अनुदान र पर्यटक आम्दानीको सामुदायिक पुनर्लगानीले ऐतिहासिक सहरलाई जीवन्त बस्तीका रूपमा जोगाइराख्दछ ।',
    },
    rubric: [
      ['Warned against boutique gentrification hollowing living Guthi communities into museums.', 'बुटिक व्यापारीकरणले रैथाने विस्थापन र गुठी कमजोर पारेको औँल्याइएको ।'],
      ['Proposed owner-occupier Surkhi/wood grants, conversion caps, and tourist-fee neighborhood funds.', 'रैथाने मर्मत अनुदान, व्यावसायिक सीमा र पर्यटक शुल्क पुनर्लगानी सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3203',
    subject: 'Intangible Cultural Heritage',
    marks: 5,
    sourceTitle: 'UNESCO Intangible Cultural Heritage & Local Cultural Preservation',
    sourcePath: CONST_PDF,
    en: {
      title: 'Safeguarding Endangered Intangible Festivals & Folk Traditions (*Rato Machhendranath*, *Deuda*, *Charya*, *Sakela*) Without State Co-Optation',
      question:
        'Many ancestral intangible traditions—esoteric *Charya* ritual dances, Maithili folk ballads, Karnali *Deuda*, Kirat *Sakela*, and intricate Newar chariot-craft guilds—survive only in aging elders’ memories. How can public policy sustain intangible heritage respectfully?',
      introduction:
        'Intangible heritage thrives not when government bureaucrats script sanitized stage performances, but when communities possess security and youth pride to carry rituals forward freely.',
      sections: [
        [
          '1. Threats of Rapid Modernization & Folk-lorized Tokenism',
          'Urban migration breaks oral transmission chains inside traditional guilds (*Guthi/Baja* trainers), while superficial municipal festivals favor loud DJ stages over subtle classical/indigenous songs and craft elders die unrecorded.',
        ],
        [
          '2. Oral Archiving, Guild Sustainability Endowments & School Folk Clubs',
          'Fund non-interfering **Municipal Intangible Culture Endowments** providing modest upkeep for traditional chariot timber/ritual musical instruments (*Dhimay, Sarangi, Chyabrung*) governed strictly by community elders; launch high-resolution bilingual **Oral Digital Memory Archives** recording master singers/dancers; and invite living folk masters into local school heritage clubs.',
        ],
      ],
      conclusion:
        'Non-interfering ritual craft endowments and vibrant school folk fellowships honor communities’ living traditions without bureaucratic distortion.',
    },
    ne: {
      title: 'अमूर्त सांस्कृतिक सम्पदा र लोक परम्परा (रातो मत्स्येन्द्रनाथ, देउडा, चर्या, साकेला) को स्वायत्त संरक्षण',
      question:
        'चर्या नृत्य, मैथिली लोकगीत, कर्णालीको देउडा, किरातको साकेला र रथ निर्माणका परम्परागत गुठी ज्ञान बूढापाकाको स्मृतिमा सीमित हुँदै लोप हुने खतरा छ । सरकारी हस्तक्षेपरहित सम्मानजनक संरक्षण नीति लेख्नुहोस् ।',
      introduction:
        'अमूर्त संस्कृति सरकारी मञ्चमा देखाउने प्रदर्शनमा होइन, समुदायले स्वतन्त्रतापूर्वक पुस्तान्तरण गर्ने आस्था, वाद्यवादन र मौखिक ज्ञानमा जीवित रहन्छ ।',
      sections: [
        [
          '१. आधुनिकीकरण र सतही मञ्चीयकरणको जोखिम',
          'युवा पलायनले परम्परागत गुरु–शिष्य शृङ्खला टुट्नु र स्थानीय मेलामा मौलिक लोकभाका तथा वाद्यवादनको साटो चर्को ध्वनि र आयातित संस्कृति हाबी हुनु मुख्य चुनौती हुन् ।',
        ],
        [
          '२. सामुदायिक गुठी कोष, मौखिक अभिलेखीकरण र विद्यालय लोक–क्लब',
          'समुदायको स्वायत्ततामै रहने गरी रथ, धिमे, सारङ्गी र च्याब्रुङजस्ता मौलिक वाद्यवादन तथा अनुष्ठान मर्मतका लागि हस्तक्षेपरहित पालिका अक्षय कोष राख्ने; वरिष्ठ कलाकारका गीत–नृत्यको उच्च गुणस्तर डिजिटल अभिलेखीकरण गर्ने र स्थानीय विद्यालयमा लोक–सङ्गीत क्लबमार्फत गुरु आमन्त्रण गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'हस्तक्षेपरहित सामुदायिक अक्षय कोष, डिजिटल अभिलेखीकरण र विद्यालय लोक–क्लबले अमूर्त सांस्कृतिक धरोहरलाई जीवन्त राख्दछन् ।',
    },
    rubric: [
      ['Distinguished authentic community transmission from superficial state stage tokenism.', 'समुदाय स्वायत्तता र सतही मञ्चीयकरणबीच स्पष्ट फरक छुट्याइएको ।'],
      ['Proposed community-governed ritual/instrument endowments, oral archives, and school clubs.', 'अक्षय कोष, डिजिटल अभिलेखीकरण र विद्यालय लोक–क्लब सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3204',
    subject: 'Road Safety & Public Health',
    marks: 10,
    sourceTitle: 'National Road Safety Action Plan & Transport Engineering',
    sourcePath: GEO_PDF,
    en: {
      title: 'Road Traffic Fatalities Epidemic (2,500+ Annual Deaths): Blackspot Engineering, Speed Governors & Safe Hill Buses',
      question:
        'Road crashes kill 2,500–3,000 people annually in Nepal—mostly young breadwinners—and maim tens of thousands more on death-trap hill bends and unlit Terai highways. Diagnose systemic failures and design a Safe System road-safety overhaul.',
      introduction:
        'Treating fatal bus plunges into Trishuli or Karnali gorges merely as "driver fate" masks years of neglected guardrail engineering, fake fitness certificates, and driver exhaustion.',
      sections: [
        [
          '1. Multi-System Failures Behind Nepal’s Highway Death Toll',
          'Dozers carve unbanked narrow mountain hairpin bends lacking steel **W-beam crash barriers**; outdated 30-year-old passenger buses secure bribed paper vehicle-fitness stickers without brake/suspension testing; exhausted long-haul drivers run double shifts without mandatory co-drivers; and two-wheeler riders in Terai neglect pillion helmets amid weak speed enforcement.',
        ],
        [
          '2. Enacting Nepal’s Road Safety Act & Safe System Interventions',
          'Immediately pass the stalled **National Road Safety Council Act** empowering an independent safety regulator; audit and retrofit the top 200 deadly hill *Blackspots* with energy-absorbing steel crash barriers, parabolic mirrors, and reflective lane striping; mandate automated **Vehicle Fitness Testing Centers (VFTCs)**, electronic GPS speed-limiters, and biometric **2-Driver Rest Logs** on routes >250 km; and strictly enforce **ISI/ECE dual-rider helmets** plus automated camera speed fines.',
        ],
      ],
      conclusion:
        'Independent road-safety regulation, steel guardrail retrofits, automated fitness centers, and mandatory driver rest logs curb Nepal’s highway carnage.',
    },
    ne: {
      title: 'सडक दुर्घटना महामारी (वार्षिक २,५००+ मृत्यु): ब्ल्याकस्पट इन्जिनियरिङ, गति–नियन्त्रक र सुरक्षित पहाडी यातायात',
      question:
        'नेपालमा बर्सेनि २,५००–३,००० नागरिकको ज्यान लिने सडक दुर्घटनामा पहाडी भिरबाट बस खस्ने र तराई राजमार्गका ठक्कर प्रमुख छन् । "चालकको लापरबाही" मा मात्र दोष नथोपरी सुरक्षित सडक प्रणाली (Safe System) सुधार लेख्नुहोस् ।',
      introduction:
        'त्रिशूली वा कर्णालीमा बस खस्नु केवल चालकको गल्ती होइन; असुरक्षित घुम्ती डिजाइन, नक्कली जाँचपास र चालकको अनिदोपनको प्रणालीगत परिणाम हो ।',
      sections: [
        [
          '१. उच्च सडक मृत्युदरका बहु–निकाय विफलता',
          'स्टिल क्र्यास–ब्यारियर नराखी खनिएका साँघुरा पहाडी घुम्ती, ब्रेक–टायर नजाँची घुसबाट दिइने सवारी फिटनेस प्रमाणपत्र, लामो रुटमा एउटै चालकले नसुती चलाउने बाध्यता तथा तराईमा पछाडि बस्नेले हेलमेट नलगाउने प्रवृत्ति मुख्य कारण हुन् ।',
        ],
        [
          '२. राष्ट्रिय सडक सुरक्षा परिषद् ऐन र सेफ–सिस्टम सुधार',
          'स्वतन्त्र **राष्ट्रिय सडक सुरक्षा परिषद् ऐन** जारी गरी शीर्ष २०० घातक ब्ल्याकस्पटमा स्टिल क्र्यास–ब्यारियर र रिफ्लेक्टर अनिवार्य गर्ने; मानवीय हस्तक्षेपरहित **स्वचालित सवारी फिटनेस परीक्षण केन्द्र (VFTC)** र GPS गति–नियन्त्रक (Speed Limiter) लागू गर्ने; २५० किमीभन्दा लामो रुटमा अनिवार्य **बायोमेट्रिक दुई चालक नियम** र मोटरसाइकलमा दुवै यात्रुलाई मानक हेलमेट कडाइ गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'ब्ल्याकस्पटमा स्टिल बार, स्वचालित फिटनेस परीक्षण र दुई चालकको अनिवार्य विश्राम नियमले राजमार्ग मृत्युदर आधाभन्दा बढी घटाउन सक्छ ।',
    },
    rubric: [
      ['Attributed crashes to missing crash-barriers, bribed fitness passes, and driver exhaustion.', 'क्र्यास–ब्यारियर अभाव, नक्कली जाँचपास र चालक थकान कारण पहिचान गरिएको ।'],
      ['Proposed independent Road Safety Council, 200 blackspot barriers, VFTCs, and 2-driver biometrics.', 'सडक सुरक्षा परिषद्, २०० ब्ल्याकस्पट बार, VFTC र दुई–चालक नियम सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3205',
    subject: 'Food Safety & Agro-Health',
    marks: 5,
    sourceTitle: 'Food Hygiene and Quality Act 2081 & Pesticide Residue Surveillance',
    sourcePath: GG_PDF,
    en: {
      title: 'Pesticide Residue Overuse in Vegetables, Food Adulteration & Mobile Food-Testing Labs Across Terai Highways',
      question:
        'Farmers spraying unlabelled banned insecticides on tomatoes and cauliflowers harvest produce without observing waiting periods—exposing consumers to carcinogenic residues alongside dairy/oil adulteration. Enforce the Food Hygiene and Quality Act 2081 effectively.',
      introduction:
        'Safe food is basic preventive medicine; ignoring farm-gate chemical poisoning today multiplies hospital dialysis and cancer wards tomorrow.',
      sections: [
        [
          '1. Supply-Chain Gaps in Pesticide & Adulteration Control',
          'Unregulated open-border agro-vets sell counterfeit or banned organophosphate pesticides in unlabeled bottles without dosage guidance, while only a handful of rapid RBPR testing booths at Kalimati test tiny fractions bypassing regional Terai mandis and imported Indian vegetable trucks.',
        ],
        [
          '2. Border Mobile Labs, Agro-Vet Licensing & Green-Label Traceability',
          'Operationalize mandatory **24/7 Border Quarantine & Highway Mobile Food Labs** testing every imported and wholesale produce consignment under the 2081 Food Act; link agro-vet licenses strictly to licensed agronomy training and digital banned-pesticide tracking; and launch consumer-trusted green/organic batch QR stickers paying clean-certified farmers premium wholesale bids.',
        ],
      ],
      conclusion:
        'Border rapid pesticide labs, regulated agro-vets, and clean-produce batch QR tags restore trust in Nepali dining tables.',
    },
    ne: {
      title: 'तरकारीमा अत्यधिक विषादी प्रयोग, खाद्य मिसावट र राजमार्ग/सीमामा घुम्ती खाद्य परीक्षण प्रयोगशाला',
      question:
        'तरकारीमा प्रतिबन्धित विषादी छरेको भोलिपल्टै बजार पठाउने र तेल–दुधमा मिसावट हुने समस्याले जनस्वास्थ्य जोखिममा पारेको छ । खाद्य स्वच्छता तथा गुणस्तर ऐन २०८१ को प्रभावकारी कार्यान्वयन र प्रयोगशाला सञ्जाल सुधार लेख्नुहोस् ।',
      introduction:
        'खेतदेखि नै विषादी र मिसावट रोक्न नसके आजको सस्तो तरकारीले भोलि राज्यको मृगौला र क्यान्सर उपचार खर्च कैयौँ गुणा बढाउँछ ।',
      sections: [
        [
          '१. विषादी र मिसावट नियन्त्रणका कमजोर कडी',
          'सीमाबाट भित्रिने लेबलबिनाका विषादी पसलमा जथाभाबी बिक्री हुनु, किसानलाई पर्खिने अवधि (Waiting Period) नबुझाइनु र केवल कालिमाटीमै सीमित परीक्षण हुँदा देशभरका मन्डी र आयातित ट्रक छानबिनबाट छुट्नु मुख्य कमजोरी हुन् ।',
        ],
        [
          '२. सीमा/राजमार्ग घुम्ती ल्याब, एग्रो–भेट कडाइ र हरित QR पहिचान',
          'प्रमुख भन्सार नाका र प्रादेशिक थोक बजारमा २०८१ को खाद्य ऐनअनुसार **२४सै घण्टा द्रुत विषादी परीक्षण घुम्ती ल्याब** चलाउने; एग्रो–भेट पसललाई कृषि प्राविधिक लाइसेन्स र डिजिटल बिक्री रेकर्डमा बाँध्ने तथा सुरक्षित र अर्गानिक प्रमाणित तरकारीमा उच्च मूल्य पाउने हरित QR स्टिकर प्रणाली सुरु गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सीमामा द्रुत ल्याब कडाइ, एग्रो–भेट नियमन र सुरक्षित किसानलाई हरित–लेबल मूल्य प्रोत्साहनले उपभोक्ताको भान्सा सुरक्षित बनाउँछ ।',
    },
    rubric: [
      ['Exposed unregulated border agro-vets, ignored pre-harvest wait times, and sparse testing.', 'सीमा विषादी पसल, पर्खिने अवधि बेवास्ता र कम परीक्षण स्थान औँल्याइएको ।'],
      ['Proposed border/highway mobile labs under the 2081 Act, agro-vet licensing, and clean QR premiums.', 'घुम्ती खाद्य ल्याब, एग्रो–भेट लाइसेन्स र हरित QR मूल्य प्रोत्साहन सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3206',
    subject: 'Quality Infrastructure & Consumer Protection',
    marks: 5,
    sourceTitle: 'Nepal Bureau of Standards & Metrology (NBSM) & Import Safety',
    sourcePath: PF_PDF,
    en: {
      title: 'Strengthening Nepal Standards (NS) Certification to Protect Domestic Consumers From Unsafe Imported Goods',
      question:
        'Substandard imported electrical wiring, LPG regulators, cement clinker, and toys flood Nepali markets—causing lethal house fires and structural failures—while honest Nepali NS-certified producers struggle against uncertified cheap dumping. Strengthen NBSM enforcement.',
      introduction:
        'Rigorous technical standards shield citizen safety while defending domestic quality manufacturers from unfair substandard dumping.',
      sections: [
        [
          '1. Asymmetric Standards Enforcement Between Imports & Domestic Factories',
          'While NBSM monitors domestic cement, steel rebars, and LPG cylinders, thousands of cheap uncertified electrical breakers, helmets, LED bulbs, and toys enter via porous customs without mandatory NS/ISO pre-clearance, undercutting compliant local producers.',
        ],
        [
          '2. Mandatory Customs Pre-Arrival Certification & Smart Market Recall',
          'Expand mandatory **NS Certification Marks** across high-risk electrical, construction, toy, and helmet HS-codes enforced directly inside Customs *ASYCUDA* pre-clearance gates; empower NBSM regional offices with rapid non-destructive testing labs to seize counterfeit-NS fakes immediately with strict criminal recall orders.',
        ],
      ],
      conclusion:
        'Synchronizing mandatory NS safety verification directly inside Customs *ASYCUDA* gates protects both Nepalese households and honest domestic industry.',
    },
    ne: {
      title: 'कमसल आयातित वस्तुबाट उपभोक्ता जोगाउन नेपाल गुणस्तर (NS) प्रमाणीकरण सुदृढीकरण',
      question:
        'नक्कली र गुणस्तरहीन आयातित विद्युतीय तार, ग्यास रेगुलेटर, हेलमेट र खेलौनाले आगलागी तथा दुर्घटना बढाउनुका साथै इमानदार स्वदेशी NS–प्रमाणित उद्योगलाई मार पारेको छ । गुणस्तर तथा नापतौल विभाग (NBSM) को कडाइ र भन्सार समन्वय लेख्नुहोस् ।',
      introduction:
        'भन्सार विन्दुमै कडा प्राविधिक गुणस्तर जाँच लागू नहुँदासम्म नेपाल कमसल र असुरक्षित विदेशी सामग्री डम्पिङ गर्ने बजार बन्ने खतरा रहन्छ ।',
      sections: [
        [
          '१. स्वदेशी उद्योग र आयातित मालबीचको असमान नियमन',
          'स्वदेशी सिमेन्ट र डन्डीमा NS कडाइ भए पनि गुणस्तरहीन विदेशी विद्युतीय स्विच, हेलमेट र खेलौना भन्सारमा गुणस्तर जाँचबिना भित्रिँदा नागरिक सुरक्षा र स्वदेशी उद्योग दुवै जोखिममा छन् ।',
        ],
        [
          '२. भन्सार ASYCUDA प्रणालीमै अनिवार्य NS जाँच र बजार रिकल',
          'उच्च जोखिमयुक्त विद्युतीय, निर्माण, हेलमेट र बाल–खेलौना आयातमा भन्सार जाँचपासकै चरणमा मान्यताप्राप्त NS/ISO गुणस्तर प्रमाणपत्र अनिवार्य गर्ने, नक्कली NS चिह्न प्रयोग गर्नेमाथि कडा जरिवाना र बजारबाट तत्काल वस्तु जफत (Recall) गर्ने क्षेत्रीय प्रयोगशाला विस्तार गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'भन्सार प्रणालीमै अनिवार्य गुणस्तर प्रमाणीकरण र नक्कली NS मा कडा कारबाहीले उपभोक्ता सुरक्षा र स्वच्छ औद्योगिक प्रतिस्पर्धा जोगाउँछ ।',
    },
    rubric: [
      ['Exposed gap where uncertified dangerous imports bypass customs while domestic plants get audited.', 'कमसल आयातित विद्युतीय–हेलमेट सामग्रीले निम्त्याउने असमान प्रतिस्पर्धा औँल्याइएको ।'],
      ['Proposed mandatory NS checks integrated inside Customs ASYCUDA and rapid recall powers.', 'भन्सार ASYCUDA मा NS जाँच र तत्काल बजार रिकल सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3207',
    subject: 'Philanthropy & Diaspora Co-Investment',
    marks: 5,
    sourceTitle: 'NRN Engagement, Diaspora Social Capital & Public-Philanthropic Models',
    sourcePath: PF_PDF,
    en: {
      title: 'Public–Philanthropic–Diaspora Co-Investment Partnerships in Rural Model Hospitals & Technical Colleges',
      question:
        'Nepal’s growing global diaspora (*NRNs*) and domestic corporate philanthropists donate generously after earthquakes—yet distrust bureaucratic leakage and complex Social Welfare Council (SWC) approvals. Design structured Public–Philanthropic–Diaspora partnerships.',
      introduction:
        'Channeling millions in diaspora nostalgia and CSR funds out of scattered ad-hoc blankets into matched multi-year endowments transforms rural health and technical colleges.',
      sections: [
        [
          '1. Friction Blocking Structured Philanthropic & Diaspora Capital',
          'Opaque SWC project delays, uncoordinated one-off donation drives, and fear of municipal capture deter successful Nepali doctors, engineers abroad, and CSR-mandated firms (Industrial Enterprises Act 1% CSR) from financing durable community assets.',
        ],
        [
          '2. Matched **1:1 Endowment Challenges** & Transparent Escrow Portals',
          'Launch a fast-track municipal/provincial **Diaspora & CSR Matching Challenge Fund**: for every rupee NRN alumni or corporate CSR pledges toward equipping a rural school STEM lab, dialysis wing, or regional technical institute, government matches 1:1 into an independently audited joint trust board—releasing public telemetry dashboards tracking every machine and scholarship beneficiary.',
        ],
      ],
      conclusion:
        'Independently governed 1:1 matching endowments transform scattered charity into enduring rural hospitals and labs.',
    },
    ne: {
      title: 'ग्रामीण नमुना अस्पताल र प्राविधिक कलेजमा सार्वजनिक–परोपकारी–प्रवासी (Diaspora) सह–लगानी साझेदारी',
      question:
        'विश्वभर फैलिएका नेपाली (NRN) र स्वदेशी उद्योगको १% CSR कोष विपद्‌मा उदारतापूर्वक आए पनि सरकारी झन्झट र अविश्वासले दिगो संस्थागत निर्माणमा जोडिन सकेको छैन । पारदर्शी सार्वजनिक–परोपकारी–प्रवासी साझेदारी मोडल लेख्नुहोस् ।',
      introduction:
        'अस्थायी कम्बल र राहत वितरणभन्दा पर सरेर प्रवासी ज्ञान, CSR रकम र सरकारी बजेटको पारदर्शी समपूरक साझेदारीले ग्रामीण अस्पताल र कलेज रूपान्तरण गर्न सक्छ ।',
      sections: [
        [
          '१. परोपकारी र प्रवासी पुँजी रोक्ने विश्वास र प्रक्रियागत बाधा',
          'समाज कल्याण परिषद्को ढिलासुस्ती, छरिएका साना चन्दा र पालिकामा अपारदर्शी खर्चको डरले विदेशका सफल नेपाली चिकित्सक/इन्जिनियर र उद्योगहरू दीर्घकालीन कोष बनाउन हिचकिचाउने गरेका छन् ।',
        ],
        [
          '२. १:१ म्याचिङ अक्षय कोष र स्वतन्त्र एस्क्रो पारदर्शिता',
          'ग्रामीण डायलाइसिस केन्द्र, विद्यालय STEM ल्याब वा प्राविधिक शिक्षालयमा प्रवासी पूर्वविद्यार्थी वा उद्योगको CSR बाट उठ्ने रकममा प्रदेश/पालिकाले **१:१ म्याचिङ अनुदान** थपी स्वतन्त्र लेखापरीक्षित ट्रस्ट बोर्डबाट चलाउने र प्रत्येक उपकरण तथा छात्रवृत्तिको प्रगति लाइभ डिजिटल पोर्टलमा देखाइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्वतन्त्र ट्रस्ट बोर्ड र १:१ सरकारी म्याचिङ कोषले प्रवासी तथा CSR परोपकारलाई दिगो ग्रामीण सेवा संस्थामा रूपान्तरण गर्दछ ।',
    },
    rubric: [
      ['Diagnosed SWC friction and mistrust trapping CSR/NRN charity in short-term relief.', 'SWC झन्झट र पारदर्शिता अविश्वासले CSR/प्रवासी रकम दिगो नभएको औँल्याइएको ।'],
      ['Proposed 1:1 matching endowments run by audited joint trusts with open live dashboards.', '१:१ म्याचिङ अक्षय कोष, स्वतन्त्र ट्रस्ट र लाइभ ड्यासबोर्ड सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3208',
    subject: 'Knowledge Economy & Visa Policy',
    marks: 5,
    sourceTitle: 'Tourism Diversification & Digital Nomad Economy',
    sourcePath: GG_PDF,
    en: {
      title: 'Digital Nomad Visas & Remote-Work Residency: Turning Pokhara & Kathmandu Into Global Tech Hubs',
      question:
        'Global remote software engineers, designers, and researchers seek serene, affordable mountain valleys with fast fiber internet—yet Nepal caps tourist visas rigidly at 150 days/year. Assess designing a *Digital Nomad Visa* alongside co-living infrastructure.',
      introduction:
        'Hosting 10,000 high-earning remote tech workers in Pokhara, Lalitpur, or Ilam for 12-month stays brings year-round dollar spending and informal mentorship to local youth.',
      sections: [
        [
          '1. Missed Opportunity Under Rigid 150-Day Tourist Visa Rules',
          'While Thailand, Bali, and Georgia attract long-stay high-spending tech nomads through seamless 1-year remote visas, Nepal’s strict 150-day annual tourist ceiling forces digital creatives to depart mid-year right as autumn tourism slows.',
        ],
        [
          '2. Designing a Compliant *Himalayan Remote-Work Visa*',
          'Amend Immigration Rules introducing a 1-year renewable **Nepal Digital Nomad Visa** requiring verified >$2,500/month foreign income, mandatory comprehensive global health/evacuation insurance, and a clean flat annual visa fee ($500–$800) without competing for local Nepalese jobs; pair visas with reliable 5G/FTTH backup power hubs in Pokhara, Patan, and Nagarkot fostering organic tech meetups.',
        ],
      ],
      conclusion:
        'A straightforward income-verified *Digital Nomad Visa* captures off-season premium foreign exchange while plugging Nepali youth directly into global tech networks.',
    },
    ne: {
      title: 'डिजिटल नोमाड भिसा र रिमोट–वर्क आवासीय नीति: पोखरा र काठमाडौँलाई विश्वव्यापी टेक–रिट्रिट केन्द्र बनाउने उपाय',
      question:
        'सुन्दर पहाडी वातावरण र सस्तो जीवनयापन खोज्ने विश्वभरका रिमोट सफ्टवेयर इन्जिनियर र शोधकर्तालाई नेपालको १५० दिने कडा पर्यटक भिसा सीमाले रोकेको छ । नेपालमा "डिजिटल नोमाड भिसा" र सह–कार्य (Co-Living) पूर्वाधारको सम्भावना लेख्नुहोस् ।',
      introduction:
        'विदेशी श्रम बजारमा तलब खाएर नेपालका पहाडी सहरमा वर्षभरि बस्ने उच्च–आय रिमोट विज्ञहरूले अफ–सिजनमा समेत डलर आम्दानी र स्थानीय युवासँग ज्ञान साझेदारी बढाउँछन् ।',
      sections: [
        [
          '१. १५० दिने भिसा सीमाको गुमेको अवसर',
          'थाइल्यान्ड र बालीले १ वर्षे रिमोट भिसाबाट वर्षभरि प्रविधि पर्यटक तानिरहँदा नेपालमा १५० दिन नाघेपछि बाहिरिनुपर्ने नियमले दीर्घकालीन डिजिटल यात्रु रोकिएका छन् ।',
        ],
        [
          '२. आय–प्रमाणित १ वर्षे "हिमालयन डिजिटल नोमाड भिसा" ढाँचा',
          'स्थानीय रोजगारी नखोस्ने सर्तमा मासिक >$२,५०० विदेशी आय प्रमाण, अन्तर्राष्ट्रिय स्वास्थ्य बिमा र एकमुष्ट भिसा शुल्कसहितको नवीकरणीय १ वर्षे डिजिटल नोमाड भिसा लागू गर्ने; साथै पोखरा, पाटन र इलाममा अविच्छिन्न फाइबर इन्टरनेट, ब्याकअप बिजुली र सह–कार्य हब प्रवर्द्धन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'आय–प्रमाणित डिजिटल नोमाड भिसा र भरपर्दो फाइबर पूर्वाधारले बाह्रै महिना प्रिमियम पर्यटन र स्थानीय टेक–नेटवर्किङ भित्र्याउँछ ।',
    },
    rubric: [
      ['Contrasted 150-day tourist caps causing mid-year exits against competitor nomad visas.', '१५० दिने भिसा सीमाले गुमेको अफ–सिजन डलर आय पहिचान गरिएको ।'],
      ['Proposed renewable 1-year visa with foreign-income floor, insurance, and zero local-job overlap.', 'विदेशी आय सीमा, बिमा र स्थानीय रोजगारी सुरक्षित राख्ने १ वर्षे भिसा सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3209',
    subject: 'High-Altitude Climate & Roads',
    marks: 5,
    sourceTitle: 'Cryosphere Black Carbon Mitigation & Mountain Highway Engineering',
    sourcePath: GEO_PDF,
    en: {
      title: 'Protecting Glacial Lakes, High-Altitude Black Carbon Reduction & Black-Ice Road Safety Along Mountain Highways',
      question:
        'Black carbon soot from smoky trucks, agricultural burning, and mountain towns accelerates Himalayan snowmelt dangerously—while winter black-ice and rockfalls cripple Mustang, Manang, and Rasuwa highways. Suggest targeted cryosphere and high-altitude engineering fixes.',
      introduction:
        'Dark soot particles settling across white Himalayan snow absorb solar heat rapidly, turning alpine pollution into a multiplier of glacial melt and GLOF threats.',
      sections: [
        [
          '1. Cryosphere Acceleration & High-Altitude Transport Hazards',
          'Old smoke-belching diesel tippers hauling cement and trekking supplies up Kali Gandaki, Marsyangdi, and Syaphrubesi valleys deposit warming *black carbon* right beside glaciers—while unheated shaded curves freeze overnight into fatal *black-ice* sheets.',
        ],
        [
          '2. Electric Alpine Transit Zones & Permafrost/Ice Highway Upgrades',
          'Declare high-altitude conservation valleys (Mustang, Manang, Khumbu, Langtang approaches) **Zero-Smoke Electric & Euro-VI Zones** prioritizing subsidized e-vans/e-buses fed by local micro-hydro grids; replace open wood/yak-dung inefficient cooking in trekking lodges with subsidized induction stoves; and engineer solar-heated curve drainage, rock-fall netting, and gritty friction surfaces along frozen shaded gorge roads.',
        ],
      ],
      conclusion:
        'Electrifying mountain valley transport and lodge kitchens curbs snow-melting black carbon while making high passes safer year-round.',
    },
    ne: {
      title: 'हिमताल संरक्षण, उच्च–हिमाली क्षेत्रको कालो कार्बन (Black Carbon) न्यूनीकरण र हिउँदे राजमार्ग सुरक्षा',
      question:
        'उच्च पहाडी मार्गमा गुड्ने पुराना डिजेल गाडी र दाउराको धुवाँबाट निस्कने "कालो कार्बन" हिउँमा जम्दा हिमपग्लन तीव्र भई हिमताल फुट्ने जोखिम बढेको छ भने जाडोमा सडकमा जम्ने बरफ (Black-Ice) ले दुर्घटना निम्त्याउँछ । विशेष हिमाली उपाय लेख्नुहोस् ।',
      introduction:
        'सेतो हिउँमा कालो धुवाँ जम्दा सूर्यको ताप सोसिने दर बढेर हिमनदी पग्लिने क्रम अस्वाभाविक रूपमा छिटो हुन पुग्दछ ।',
      sections: [
        [
          '१. हिममण्डलमा कालो कार्बन र उच्च–मार्ग जोखिम',
          'कालीगण्डकी, मस्र्याङ्दी र रसुवागढीमा चल्ने पुराना डिजेल टिपर र होटेलका दाउरा चुल्होको धुवाँले नजिकैका हिमनदी छिटो पगालिरहेको छ भने ओसिलो छायाँ परेको घुम्तीमा रातभर पानी जमेर (Black-Ice) गाडी चिप्लिने गर्दछ ।',
        ],
        [
          '२. धुवाँरहित विद्युतीय हिमाली क्षेत्र र फ्रिज–प्रुफ सडक डिजाइन',
          'मुस्ताङ, मनाङ र लाङटाङजस्ता हिमाली करिडोरलाई **धुवाँरहित विद्युतीय सवारी र युरो–६ क्षेत्र** घोषणा गरी स्थानीय लघु–जलविद्युत्बाट चार्जिङ र पदमार्ग लजमा इन्डक्सन अनुदान दिने; तथा बरफ जम्ने घुम्तीमा सही निकास ढलान, ग्रिट/घर्षण सतह र रक–नेटिङ जडान गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'हिमाली करिडोरमा विद्युतीय यातायात–भान्सा रूपान्तरण र बरफ–रोधी सडक इन्जिनियरिङले हिमनदी र यात्रु दुवैलाई सुरक्षित राख्छ ।',
    },
    rubric: [
      ['Explained black-carbon albedo acceleration of glacier melt alongside shaded black-ice crashes.', 'कालो कार्बनले हिमपग्लन बढाउने र छायाँ घुम्तीको बरफ जोखिम स्पष्ट पारिएको ।'],
      ['Proposed alpine e-vehicle/induction zones and anti-icing drainage/rock-fall retrofits.', 'विद्युतीय हिमाली क्षेत्र र बरफ–रोधी सडक सुधार सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3210',
    subject: 'Health & Technical Workforce Retention',
    marks: 5,
    sourceTitle: 'National Health Workforce Strategy & Skilled Retention Reforms',
    sourcePath: GG_PDF,
    en: {
      title: 'Mitigating Youth Brain Drain From Nursing, Engineering & Aviation Maintenance Through Domestic Wage/Career Reforms',
      question:
        'Private hospitals pay BSc nurses Rs. 15,000–20,000 monthly while entry-level civil engineers endure stagnant pay—pushing tens of thousands to Australia, UK, and US. Address domestic retention across specialized technical professions.',
      introduction:
        'Blaming patriotic ethics for skilled youth emigration misses the obvious truth: exploitative private-hospital pay and broken domestic career ladders drive young professionals abroad.',
      sections: [
        [
          '1. Domestic Exploitation Pushing Out Nurses & Young Engineers',
          'Despite high tuition fees (Rs. 10–15 lakh for nursing), private hospitals exploit graduates on years-long unpaid "volunteering" or below-minimum-wage shifts while public health-post vacancies stay frozen under delayed PPSC cycles and engineering consultants underpay junior designers.',
        ],
        [
          '2. Binding Fair Minimum Pay Floors & Fast-Track Career Progression',
          'Enforce binding **Minimum Wage & Shift-Ratio Compliance** across all private medical colleges and hospitals tied directly to annual operating license and NHIB renewal—eliminating illegal unpaid "volunteer nurse" scams; open predictable annual PSC/PPSC vacancies clearing frozen sanctioned posts; and co-fund domestic specialist residency/research fellowships with diaspora returnee mentorship.',
        ],
      ],
      conclusion:
        'Cracking down on hospital wage exploitation and opening predictable public-private career paths slows desperate specialist emigration far better than visa curbs.',
    },
    ne: {
      title: 'नर्सिङ, इन्जिनियरिङ र प्राविधिक जनशक्ति पलायन न्यूनीकरण: स्वदेशी पारिश्रमिक र वृत्ति सुधार',
      question:
        'लाखौँ खर्च गरेर पढेका बीएससी नर्सलाई निजी अस्पतालले रु. १५–२० हजारमा काम लगाउने र युवा इन्जिनियरले उचित पारिश्रमिक तथा समयमै लोक सेवा अवसर नपाउँदा अस्ट्रेलिया र युरोप पलायन भयावह छ । स्वदेशमै टिकाउने व्यावहारिक सुधार लेख्नुहोस् ।',
      introduction:
        'युवा प्राविधिकलाई देशप्रेमको उपदेश दिएर होइन, निजी क्षेत्रको श्रम शोषण अन्त्य गरी मर्यादित तलब र स्पष्ट वृत्ति–मार्ग दिएर मात्र स्वदेशमा अड्याउन सकिन्छ ।',
      sections: [
        [
          '१. स्वदेशमै प्राविधिक श्रम शोषण र वृत्ति अवरोध',
          'निजी अस्पतालमा महिनौँ बिनातलब "स्वयंसेवक नर्स" राख्ने वा न्यूनतम पारिश्रमिकसमेत नदिने तथा सरकारी स्वास्थ्य र इन्जिनियरिङ दरबन्दी वर्षौँ रिक्त राख्दा दक्ष जनशक्ति बाध्य भएर विदेशिँदै छन् ।',
        ],
        [
          '२. बाध्यकारी न्यूनतम तलब–अनुपात र नियमित पदपूर्ति कडाइ',
          'निजी मेडिकल कलेज र अस्पतालको नवीकरण तथा स्वास्थ्य बिमा आबद्धतामा नर्स/चिकित्सकको **तोकिएको न्यूनतम तलब बैङ्क खाताबाटै भुक्तानी र नर्स–बिरामी अनुपात** अनिवार्य सर्त बनाउने; वार्षिक नियमित लोक सेवा/प्रदेश पदपूर्ति तालिका नटुट्ने गर्ने तथा स्वदेशमै विशेषज्ञ फेलोसिप र स्टार्टअप प्रोत्साहन दिइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'निजी अस्पतालको ज्याला शोषणमा कडा नियामकीय तालाबन्दी र नियमित वृत्ति अवसरले दक्ष युवा पलायन स्वाभाविक रूपमा घटाउँछ ।',
    },
    rubric: [
      ['Exposed unpaid nursing volunteering, Rs. 15k private hospital shifts, and stalled vacancies.', 'निजी अस्पतालमा नर्सको ज्याला शोषण र रिक्त दरबन्दी ढिलाइ औँल्याइएको ।'],
      ['Tied private-hospital licensure/NHIB renewal to bank-verified fair wages and annual PSC recruitment.', 'अस्पताल नवीकरणमा बैङ्क–प्रमाणित न्यूनतम तलब र नियमित पदपूर्ति सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3211',
    subject: 'Youth Narcotics & Public Order',
    marks: 5,
    sourceTitle: 'Narcotic Drugs (Control) Act 2033 & Youth Rehabilitation Policy',
    sourcePath: GG_PDF,
    en: {
      title: 'Combating Narcotics Transit, Pharmaceutical Cough-Syrup Abuse & Border Youth Rehabilitation in Terai Towns',
      question:
        'Along border corridors from Jhapa to Rupandehi and Banke, cheap smuggled tramadol, codeine cough syrups, and brown sugar are devastating adolescent youth—while harsh jail sentences treat addicted teenagers like kingpins. Design balanced supply-and-rehab reform.',
      introduction:
        'Effective drug policy hits profit-driven cross-border traffickers ruthlessly while steering addicted teenagers into medical recovery rather than overcrowded adult prisons.',
      sections: [
        [
          '1. Pharmaceutical Abuse Wave & Flawed Detention Response',
          'Cross-border pharmacies leak unregulated prescription opioids/sedatives to urban schoolchildren, while arresting desperate teen users under punitive Narcotic Drugs Act jail terms ruins academic lives inside prisons without real detox care.',
        ],
        [
          '2. Pharmacy Track-and-Trace vs Regulated Municipal Rehab Centers',
          'Enforce digital **DDA Prescription Track-and-Trace** on controlled narcotics/sedatives paired with joint Nepal–India border-police raids targeting bulk chemical syndicates; concurrently shift first-time juvenile/youth users via courts into accredited, abuse-free **Municipal & Provincial Harm-Reduction Rehab Clinics** integrating vocational reintegration rather than torture-prone unlicensed private rehab centers.',
        ],
      ],
      conclusion:
        'Separating ruthless syndicate interdiction from accredited medical rehabilitation rescues vulnerable border youth without ruining futures.',
    },
    ne: {
      title: 'लागूऔषध ओसारपसार, औषधिजन्य सिरप दुरुपयोग र सीमावर्ती युवा पुनर्स्थापना नीति',
      question:
        'झापा, रूपन्देही, बाँकेजस्ता सीमावर्ती सहरमा ट्रामाडोल, कोडिनयुक्त कफ–सिरप र ब्राउन सुगरले किशोर–युवा ध्वस्त बनाइरहँदा लतमा फसेका प्रयोगकर्तालाई समेत कडा जेल सजाय दिइने अवस्था छ । आपूर्ति नियन्त्रण र मानवीय उपचार सुधार लेख्नुहोस् ।',
      introduction:
        'लागूऔषध कारोबारीमाथि कडा प्रहार र लतमा फसेका किशोरलाई जेल होइन, वैज्ञानिक चिकित्सकीय पुनर्स्थापना दिनु नै आधुनिक जनस्वास्थ्य र सुरक्षा नीति हो ।',
      sections: [
        [
          '१. औषधिजन्य लागूऔषध र दण्डात्मक कमजोरी',
          'सीमावर्ती फार्मेसीबाट डाक्टरको पुर्जाबिना नियन्त्रित औषधि र सिरप फैलिनु तथा दुर्व्यसनमा परेका विद्यार्थीलाई कारागार पठाउँदा र अनियन्त्रित निजी सुधार केन्द्रमा यातना दिइँदा पुनःफर्किने दर उच्च छ ।',
        ],
        [
          '२. फार्मेसी डिजिटल ट्र्याकिङ र प्रमाणित मानवीय पुनर्स्थापना केन्द्र',
          'औषधि व्यवस्था विभागबाट नियन्त्रित औषधिको डिजिटल पुर्जा ट्र्याकिङ र सीमा सुरक्षा संयुक्त कारबाहीबाट थोक गिरोह ध्वस्त पार्ने; तर पहिलो पटकका युवा प्रयोगकर्तालाई जेल होइन, पालिका–प्रदेशबाट अनुगमन र मापदण्ड प्रमाणित **मानवीय उपचार तथा सीपमूलक पुनर्स्थापना केन्द्र** मा पठाइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'कारोबारी सञ्जालमा कडा कारबाही र प्रयोगकर्ता युवालाई मापदण्डयुक्त चिकित्सकीय पुनर्स्थापनाले सीमावर्ती युवा पुस्ता जोगाउँछ ।',
    },
    rubric: [
      ['Distinguished smuggled Rx-opioid traffickers from addicted adolescents harmed by jail/unlicensed rehabs.', 'थोक कारोबारी र उपचार आवश्यक किशोर प्रयोगकर्ता स्पष्ट छुट्याइएको ।'],
      ['Proposed digital DDA Rx tracking, cross-border kingpin raids, and accredited rehab clinics.', 'डिजिटल पुर्जा ट्र्याकिङ र मापदण्डयुक्त पुनर्स्थापना केन्द्र सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3212',
    subject: 'Resilient Digital Infrastructure',
    marks: 5,
    sourceTitle: 'NTA Rural Telecom Development Fund (RTDF) & Disaster Redundancy',
    sourcePath: ETA_PDF,
    en: {
      title: 'Disaster-Resilient Telecom & Optical Fiber Redundancy Across Landslide-Prone Mid-Hill Corridors',
      question:
        'Whenever monsoon landslides sever single highway poles along Mugling or Karnali valleys, entire districts suffer blackouts in banking, digital governance, and rescue dispatch. Recommend optical-fiber ring redundancy and emergency satellite backup.',
      introduction:
        'In modern emergencies, losing mobile towers and bank fiber cuts off rescue ambulances and treasury systems precisely when isolated valleys need help most.',
      sections: [
        [
          '1. Single-Point-of-Failure Exposure on Highway Poles',
          'ISPs and telcos string messy aerial bundles over precarious roadside utility poles—meaning one roadside rockslide or municipal road-widening excavator instantly blackouts multi-district connectivity.',
        ],
        [
          '2. Underground *Dig-Once* Conduits, Dual-Path Rings & LEO Backup',
          'Utilize NTA’s **Rural Telecom Development Fund (RTDF)** and NEA OPGW (Optical Ground Wire on high-voltage towers) to complete armored **Dual-Path Ring Fiber Topologies** spanning every district HQ so a single road cut never drops traffic; enforce mandatory *Dig-Once* underground multi-duct conduits on all new highway projects; and pre-stage solar-powered **LEO Satellite / Portable Cell-on-Wheels (CoW)** emergency kits at every provincial EOC.',
        ],
      ],
      conclusion:
        'Dual-path NEA OPGW fiber rings, *Dig-Once* road ducts, and provincial LEO emergency kits guarantee resilient national connectivity.',
    },
    ne: {
      title: 'पहिरो–प्रभावित मध्यपहाडी करिडोरमा विपद्–प्रतिरोधी दूरसञ्चार र अप्टिकल फाइबर रिडन्डेन्सी',
      question:
        'बर्खामा मुग्लिन वा कर्णाली राजमार्गको एउटा पहिरोले पोल बगाउँदा पूरै जिल्लाको इन्टरनेट, बैङ्किङ र विपद् उद्धार सञ्चार ठप्प हुने गर्दछ । दोहोरो मार्ग फाइबर रिङ र आपत्कालीन उपग्रह ब्याकअप सुधार लेख्नुहोस् ।',
      introduction:
        'विपद्को घडीमा नै सञ्चार विच्छेद हुनुले उद्धार र राहत कार्यलाई अन्धो बनाइदिन्छ; तसर्थ दूरसञ्चार नेटवर्क बहु–मार्ग (Redundant) हुनैपर्दछ ।',
      sections: [
        [
          '१. एकल–मार्ग र खुला पोल तारको जोखिम',
          'सडक विस्तार वा सानो पहिरोमै एउटै खम्बामा टाँगिएका सबै सेवाप्रदायकका फाइबर चुँडिने गर्दा जिल्लाभरका बैङ्क र सरकारी प्रणाली रोकिन्छन् ।',
        ],
        [
          '२. विद्युत OPGW रिङ सञ्जाल, भूमिगत डक्ट र आपत्कालीन उपग्रह किट',
          'RTDF कोष र विद्युत् प्राधिकरणको उच्च भोल्टेज टावरमा रहेको **OPGW फाइबर** जोडी हरेक जिल्ला सदरमुकाममा **दोहोरो रिङ टोपोलोजी (Dual-Path Ring)** पूरा गर्ने; नयाँ राजमार्गमा साझा भूमिगत डक्ट अनिवार्य राख्ने र सातै प्रदेश विपद् केन्द्रमा सौर्य–सञ्चालित आपत्कालीन स्याटेलाइट (LEO) र घुम्ती टावर (CoW) तयारी अवस्थामा राखिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'OPGW दोहोरो रिङ सञ्जाल, साझा भूमिगत पाइप र आपत्कालीन उपग्रह किटले विपद्‌मा समेत देशको सञ्चार अविच्छिन्न राख्तछ ।',
    },
    rubric: [
      ['Exposed single-pole aerial bundle vulnerability cutting off entire districts during slides.', 'एउटै पोल पहिरोमा पर्दा पूरै जिल्ला सञ्चार विच्छेद हुने समस्या औँल्याइएको ।'],
      ['Proposed NEA OPGW dual-path rings via RTDF, Dig-Once road ducts, and provincial LEO/CoW kits.', 'OPGW दोहोरो रिङ, भूमिगत डक्ट र आपत्कालीन उपग्रह किट सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3213',
    subject: 'Civic Order & Economic Stability',
    marks: 5,
    sourceTitle: 'Constitution Art. 17, Essential Services Act 2014 & Economic Loss Prevention',
    sourcePath: CONST_PDF,
    en: {
      title: 'Balancing Right to Peaceful Protest (Art. 17) With Essential Supply Chains & Bandh-Free Economic Stability',
      question:
        'Frequent transport strikes (*Chakkajam*), district *Bandhs*, and highway blockades by political or local grievance factions paralyze perishable harvests, school exams, and tourism seasons. Harmonize Art. 17 peaceful assembly rights with economic-corridor protection.',
      introduction:
        'Constitutional democracy guarantees loud, peaceful protest in designated civic spaces—never coercing innocent travelers, ambulances, and farmers into economic hostage.',
      sections: [
        [
          '1. Economic Cost of Highway Blockades & Coercive *Bandhs*',
          'A single 48-hour highway strike spoils crores of fresh milk and hill vegetables, strands ambulances, forces factory shutdowns, and signals severe investor unreliability despite Supreme Court precedents declaring forced *Bandhs* illegal.',
        ],
        [
          '2. Designated Protest Zones, Essential Services Law & Fast Mediation',
          'Strictly enforce existing *Essential Services Operation Act 2014* and highway right-of-way laws guaranteeing uninterrupted transit of ambulances, school buses, freight, and tourists alongside safe designated municipal **Civic Protest Plazas**; recover documented public/ambulance arson damages civilly from organizing groups; and mandate rapid 24-hour CDO/Mayor multi-stakeholder mediation tables before local griefs escalate onto tarmac highways.',
        ],
      ],
      conclusion:
        'Rapid preemptive mediation paired with firm highway protection preserves democratic protest rights without holding livelihoods hostage.',
    },
    ne: {
      title: 'शान्तिपूर्ण प्रदर्शनको हक (धारा १७) र बन्द–हडतालमुक्त अत्यावश्यक आपूर्ति तथा आर्थिक स्थायित्वबीच सन्तुलन',
      question:
        'राजनीतिक वा स्थानीय विवादमा राजमार्ग चक्काजाम र जिल्ला बन्द गरिँदा किसानको तरकारी–दुध नष्ट हुने, विद्यार्थीको परीक्षा र पर्यटन प्रभावित हुने क्रम अझै छ । धारा १७ को शान्तिपूर्ण प्रदर्शन र आर्थिक करिडोर सुरक्षाबीच सन्तुलन लेख्नुहोस् ।',
      introduction:
        'शान्तिपूर्ण विरोध लोकतान्त्रिक अधिकार हो तर निर्दोष यात्री, एम्बुलेन्स र किसानको जीविका ठप्प पार्ने जबरजस्ती बन्द संविधानसम्मत हुन सक्दैन ।',
      sections: [
        [
          '१. चक्काजाम र जबरजस्ती बन्दको आर्थिक–सामाजिक मूल्य',
          'सर्वोच्च अदालतको बन्दविरोधी आदेशका बाबजुद सानो विवादमै राजमार्ग थुन्दा करोडौँको कृषि उपज सड्ने, एम्बुलेन्स अड्किने र लगानी वातावरण बिग्रने गरेको छ ।',
        ],
        [
          '२. तोकिएको प्रदर्शन स्थल, अत्यावश्यक सेवा ऐन र २४ घण्टे पूर्व–संवाद',
          'राजमार्ग र अत्यावश्यक आपूर्तिमा अवरोध नगर्ने गरी सहरमा सुरक्षित **तोकिएका शान्तिपूर्ण प्रदर्शन स्थल** व्यवस्था गर्ने; अत्यावश्यक सेवा सञ्चालन ऐन २०१४ कडाइ गर्दै तोडफोडको क्षति आयोजकबाट असुल गर्ने र विवाद सडकमा आउनुअघि नै CDO/मेयरको २४ घण्टे द्रुत संवाद संयन्त्र सक्रिय पारिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सक्रिय पूर्व–संवाद र तोकिएका सुरक्षित प्रदर्शन स्थलले लोकतान्त्रिक आवाज र देशको आर्थिक गतिशीलता दुवै जोगाउँछ ।',
    },
    rubric: [
      ['Distinguished peaceful Art. 17 assembly from coercive highway Bandhs spoiling perishables/transit.', 'शान्तिपूर्ण प्रदर्शन र जबरजस्ती राजमार्ग बन्दको क्षति स्पष्ट छुट्याइएको ।'],
      ['Recommended designated civic plazas, Essential Services enforcement, and 24h CDO/Mayor mediation.', 'तोकिएको प्रदर्शन स्थल, अत्यावश्यक सेवा सुरक्षा र द्रुत संवाद सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3214',
    subject: 'Sports Governance & Youth Economy',
    marks: 5,
    sourceTitle: 'National Sports Development Act 2077 & Cricket/Football Professionalism',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Leveraging Regional Sports Diplomacy, Cricket Boom & Stadium Infrastructure Beyond Kathmandu',
      question:
        'Nepal’s sensational rise in international cricket and women’s/men’s football unites the nation across hills and Terai—yet chronic National Sports Council factionalism, scarce floodlit stadiums outside Kirtipur, and low athlete retainers waste vast sports-economy potential. Outline structural sports reforms.',
      introduction:
        'Investing professionally in cricket, football, and mountain-running elevates national unity, youth discipline, and global sports tourism far beyond ticket revenues.',
      sections: [
        [
          '1. Governance Dysfunction & Infrastructure Deficit',
          'Politicized federation factionalism triggers FIFA/ICC governance headaches, domestic provincial stadiums (Biratnagar, Janakpur, Bhairahawa, Pokhara, Dhangadhi) lack drainage, floodlights, and pitch curators, and regional athletes endure irregular monthly retainers.',
        ],
        [
          '2. Depoliticized Sports Federations & PPP Regional Stadium Hubs',
          'Enforce National Sports Development Act 2077 integrity clauses barring partisan dual office-holders inside Olympic/sports boards while mandating democratic athlete representation; build 3–4 floodlit **International-Standard Regional Multi-Sport & Cricket Stadiums** via PPP corporate leagues (e.g., Nepal Premier League franchises); and guarantee fair tiered athlete contracts, sports physiotherapy, and high-altitude marathon sports-tourism circuits.',
        ],
      ],
      conclusion:
        'Transparent federation governance, corporate league PPPs, and floodlit provincial stadiums transform sports passion into thriving regional youth economies.',
    },
    ne: {
      title: 'क्षेत्रीय खेल कूटनीति, क्रिकेट उत्साह र काठमाडौँबाहिर आधुनिक खेलकुद पूर्वाधार विकास',
      question:
        'नेपाली क्रिकेट र फुटबलको अन्तर्राष्ट्रिय उभारले सम्पूर्ण देशलाई जोडे पनि खेलकुद परिषद् र सङ्घहरूमा दलीय विवाद, काठमाडौँबाहिर फ्लडलाइटयुक्त रङ्गशाला अभाव र खेलाडीको अनियमित सुविधा बाधक बनेका छन् । संरचनागत खेलकुद सुधार लेख्नुहोस् ।',
      introduction:
        'खेलकुद केवल मनोरञ्जन होइन; युवा अनुशासन, राष्ट्रिय एकता र उच्च आकर्षणको खेल पर्यटन अर्थतन्त्र निर्माण गर्ने माध्यम हो ।',
      sections: [
        [
          '१. खेल सङ्घको गुटबन्दी र पूर्वाधार विषमता',
          'राजनीतिक हस्तक्षेपले अन्तर्राष्ट्रिय निलम्बन जोखिम निम्त्याउनु, विराटनगर–जनकपुर–भैरहवा–पोखरा–धनगढीमा पिच, ड्रेनेज र फ्लडलाइट नहुनु तथा खेलाडीले समयमै पारिश्रमिक नपाउनु मुख्य कमजोरी हुन् ।',
        ],
        [
          '२. अराजनीतिक खेल सङ्घ र प्रादेशिक PPP रङ्गशाला मोडल',
          'खेलकुद विकास ऐन २०७७ अनुसार सङ्घहरूमा दलीय पदाधिकारी निषेध र खेलाडी प्रतिनिधित्व अनिवार्य गर्ने; निजी कर्पोरेट लिग (NPL जस्ता फ्रान्चाइज) साझेदारीमा ३–४ प्रदेशमा फ्लडलाइटयुक्त अन्तर्राष्ट्रिय रङ्गशाला बनाउने र खेलाडीको मर्यादित करार, फिजियोथेरापी र उच्च–पहाडी म्याराथन पर्यटन प्रवर्द्धन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'व्यावसायिक लिग साझेदारी, स्वतन्त्र खेल सङ्घ र प्रादेशिक रङ्गशालाले नेपाली खेलकुदलाई आत्मनिर्भर उद्योगमा रूपान्तरण गर्दछ ।',
    },
    rubric: [
      ['Critiqued partisan sports-board feuds, non-Kathmandu stadium deficits, and athlete pay gaps.', 'खेल सङ्घ विवाद, प्रादेशिक रङ्गशाला अभाव र खेलाडी सुविधा औँल्याइएको ।'],
      ['Proposed depoliticized federations, corporate-league PPP stadiums, and athlete contracts.', 'अराजनीतिक सङ्घ, कर्पोरेट PPP रङ्गशाला र खेलाडी करार सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3215',
    subject: 'Long-Term National Strategy',
    marks: 10,
    sourceTitle: 'Nepal Long-Term Vision 2100 BS & 16th Periodic Plan Synthesis',
    sourcePath: CONST_PDF,
    en: {
      title: 'Synthesizing Green Prosperity, Human Capital & Strategic Sovereignty Under Nepal’s Long-Term Vision 2100 BS',
      question:
        'Looking toward Nepal’s centennial Vision 2100 BS (*Samriddha Nepal, Sukhi Nepali* high-income horizon), synthesize how Nepal’s unique endowments—clean Himalayan hydro-ecology, agile youth tech/service talent, and strategic neighborhood balancing—can achieve inclusive green prosperity.',
      introduction:
        'Nepal need not imitate polluting industrial factories of the 20th century—it can leapfrog straight into a hydro-powered, knowledge-rich, resilient mountain economy.',
      sections: [
        [
          '1. Core Structural Bottlenecks to Break Before 2100 BS',
          'Reaching high-income resilience demands conquering four systemic drags: capital-budget execution paralysis and chronic *Beruju*; premature deindustrialization compensated solely by unskilled labor exports; unchecked climate-watershed fragility across Chure and Himalayas; and widening socio-spatial disparities leaving Dalits, Madhesh, and Karnali behind.',
        ],
        [
          '2. Four Interlocking Engines of Nepal’s Green Leapfrog Vision',
          'First, **Hydro-Powered Green Industry & Transit**: deploy year-round reservoir power into clean EVs, green fertilizer, regional BBIN power wheels, and modern agricultural cold-chains; second, **High-Value Human Capital & Product Tech**: pivot universities, vocational apprenticeships, and public schools toward bilingual STEM, nursing/care dignity, and SaaS IP exports turning brain drain into *brain circulation*; third, **Regenerative Climate Stewardship**: lead global mountain Loss & Damage diplomacy, Article 6 carbon revenues, and sponge-city adaptation; fourth, **Competent Cooperative Federalism** grounding every investment in transparent local accountability and equitable social protection.',
        ],
      ],
      conclusion:
        'By fusing clean Himalayan energy, empowered diverse human capital, and high-integrity institutions, Nepal can model green democratic prosperity for the Global South.',
    },
    ne: {
      title: 'नेपालको दीर्घकालीन सोच २१०० र सोह्रौँ योजनाको संश्लेषण: हरित समृद्धि, मानव पुँजी र रणनीतिक स्वाधीनता',
      question:
        'विसं २१०० सम्म उच्च आय र खुसी समाजको दीर्घकालीन राष्ट्रिय सोच हासिल गर्न नेपालले स्वच्छ हिमाली जलविद्युत्, युवा डिजिटल प्रतिभा, समावेशी मानव पुँजी र सन्तुलित कूटनीतिलाई कसरी एकीकृत मार्गचित्रमा ढाल्नुपर्दछ, संश्लेषणात्मक विश्लेषण गर्नुहोस् ।',
      introduction:
        'बीसौँ शताब्दीको प्रदूषणकारी औद्योगीकरण दोहोर्‍याउनुभन्दा नेपालले स्वच्छ ऊर्जा, ज्ञान–प्रविधि र प्राकृतिक सम्पदामा आधारित "हरित छलाङ" (Green Leapfrog) मार्न सक्दछ ।',
      sections: [
        [
          '१. विसं २१०० अघि तोड्नैपर्ने चार संरचनात्मक अवरोध',
          'दिगो समृद्धिका लागि चार बाधा चिर्नुपर्दछ: पुँजीगत खर्च कमजोरी र बेरुजु, अदक्ष श्रम पलायनमाथिको अत्यधिक निर्भरता, चुरे–हिमाली जलवायु संवेदनशीलता र मधेश–कर्णाली–दलित समुदायमा रहेको असमानता ।',
        ],
        [
          '२. हरित छलाङका चार अन्तरसम्बन्धित इन्जिनहरू',
          'प्रथम, **जलविद्युत्–आधारित हरित उद्योग र कृषि मूल्य शृङ्खला**: स्वच्छ ऊर्जाको आन्तरिक औद्योगिकीकरण, EV र BBIN क्षेत्रीय व्यापार; द्वितीय, **उच्च मूल्य मानव पुँजी**: गुणस्तरीय शिक्षा, सीप र सफ्टवेयर/बौद्धिक निर्यातबाट प्रतिभा पलायनलाई प्रतिभा संवर्द्धनमा बदल्ने; तृतीय, **जलवायु नेतृत्व र कार्बन वित्त**: हिमाली न्याय र हरित अनुकूलन; चतुर्थ, **उच्च–निष्ठा सहकारी सङ्घीयता** जसले तीनै तहबाट पारदर्शी र समतामूलक नतिजा दिन्छ ।',
        ],
      ],
      conclusion:
        'स्वच्छ हिमाली ऊर्जा, समावेशी दक्ष मानव पुँजी र स्वच्छ सङ्घीय संस्थाहरूको सङ्गमले नेपाललाई २१०० को गौरवपूर्ण हरित–लोकतान्त्रिक नमुना बनाउँछ ।',
    },
    rubric: [
      ['Identified the four systemic drags (capex gaps, unskilled remittance trap, climate, disparity).', 'पुँजीगत कमजोरी, विप्रेषण निर्भरता, जलवायु र असमानता बाधा औँल्याइएको ।'],
      ['Synthesized green hydro-industry, human-capital SaaS leap, climate leadership, and integrity.', 'हरित ऊर्जा, मानव पुँजी/आइटी, जलवायु नेतृत्व र सुशासन संश्लेषण गरिएको ।'],
    ],
  }),
];
