import { ntcWQ } from './writtenFactory';
import type { WrittenQuestion } from './types';

const NTC_PDF =
  'https://psc.gov.np/site_uploads/course/20231110070338654dd5cad73731.pdf';
const ETA_PDF =
  'https://giwmscdnone.gov.np/media/pdf_upload/15.%20%E0%A4%B5%E0%A4%BF%E0%A4%A6%E0%A5%8D%E0%A4%AF%E0%A5%81%E0%A4%A4%E0%A5%80%E0%A4%AF%20(%E0%A4%87%E0%A4%B2%E0%A5%87%E0%A4%95%E0%A5%8D%E0%A4%9F%E0%A5%8D%E0%A4%B0%E0%A5%8B%E0%A4%A8%E0%A4%BF%E0%A4%95)%20%E0%A4%95%E0%A4%BE%E0%A4%B0%E0%A5%8B%E0%A4%AC%E0%A4%BE%E0%A4%B0%20%E0%A4%90%E0%A4%A8%2C%20%E0%A5%A8%E0%A5%A6%E0%A5%AC%E0%A5%A9_jkxllj0.pdf';
const PPA_PDF = '/materials/public-procurement-fiscal-act.pdf';

export const NTC_BATCH_I_QUESTIONS: WrittenQuestion[] = [
  ntcWQ({
    id: 'PSC-WR-5256',
    subject: '6G Vision & Semantic Air Interfaces',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Beyond-5G & AI-Native RAN Evolution',
    sourcePath: NTC_PDF,
    en: {
      title: '6G AI-Native Air Interfaces, Integrated Sensing & Communication (ISAC) & Semantic Compression',
      question:
        'As 3GPP prepares **6G (IMT-2030)** blueprints, explain how **AI-native neural receivers**, **Integrated Sensing and Communication (ISAC)**, and **Semantic Communication** rethink classical Shannon bit-level PHY/MAC stacks.',
      introduction:
        '6G shifts wireless infrastructure from purely transporting opaque bitstreams toward joint environmental perception and task-oriented efficiency.',
      sections: [
        [
          '1. Neural Receivers & Semantic Compression',
          'Instead of isolated hand-crafted channel estimation + equalization + LDPC blocks, **AI-native neural receivers** learn end-to-end joint channel/interference cancellation—lifting cell-edge uplink spectral efficiency by 15–30%. **Semantic communication** replaces bit-by-bit transmission with shared knowledge embeddings (`send meaning/intent, not raw pixels`) for massive bandwidth reduction on AR/autonomous telemetry.',
        ],
        [
          '2. Integrated Sensing & Communication (ISAC)',
          '**ISAC** reuses dense 6G cellular waveforms simultaneously as **bistatic/monostatic RF radar**—detecting landslide slope shifts, drone intrusions near airports, or highway traffic density natively from reflected multipath echoes without separate radar hardware.',
        ],
      ],
      conclusion:
        'Neural PHY blocks, semantic embeddings, and ISAC turn cellular towers into intelligent multi-purpose sensing and computing fabrics.',
    },
    ne: {
      title: '6G AI-Native एयर इन्टरफेस, ISAC (सञ्चार + सेन्सिङ) र Semantic कम्युनिकेसन',
      question:
        '3GPP ले ६जी (IMT-2030) को खाका बनाउँदै गर्दा **AI-Native न्युरल रिसिभर**, **ISAC** र **Semantic सञ्चार** ले परम्परागत बिट–स्तरीय रेडियो प्रणालीलाई कसरी रूपान्तरण गर्छन् ?',
      introduction:
        '६जी नेटवर्क केवल डेटा पाइपमात्र नभएर वातावरण अनुभूति गर्ने र अर्थ–आधारित बुद्धिमान पूर्वाधार बन्दै छ ।',
      sections: [
        [
          '१. न्युरल रिसिभर र Semantic संकुचन',
          '**AI-Native रिसिभर** ले च्यानल अनुमान र इक्वलाइजेसन एकै न्युरल नेटवर्कमा सिकेर सेल–एज दक्षता ३०% सम्म बढाउँछ भने **Semantic सञ्चार** ले कच्चा बिटको सट्टा कार्य–अर्थ मात्र पठाउँछ ।',
        ],
        [
          '२. ISAC (एकीकृत सञ्चार र राडार सेन्सिङ)',
          '**ISAC** ले ६जी तरङ्गलाई एकैसाथ **RF राडार** का रूपमा प्रयोग गरी छुट्टै सेन्सरविनै पहिरो, ड्रोन घुसपैठ वा ट्राफिक घनत्व पहिचान गर्छ ।',
        ],
      ],
      conclusion:
        'न्युरल PHY र ISAC ले टेलिकम टावरलाई भविष्यको स्मार्ट सेन्सिङ तथा सञ्चार केन्द्र बनाउँछन् ।',
    },
    rubric: [
      ['Explained end-to-end neural PHY receivers and intent-based semantic bandwidth reduction', 'न्युरल रिसिभर र Semantic सञ्चार लाभ स्पष्ट पारेको'],
      ['Connected ISAC dual-use radar/telecom waveforms to landslide/drone/traffic sensing', 'ISAC राडार+सञ्चार प्रविधिको व्यावहारिक उपयोग लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5257',
    subject: 'Direct-to-Cell LEO Satellite Regulation',
    marks: 5,
    sourceTitle: 'Telecommunications Act 2053 & Cross-Border LEO Satellite Policy',
    sourcePath: NTC_PDF,
    en: {
      title: 'Direct-to-Cell Satellite (Starlink / AST) Regulatory, Gateway & Lawful-Intercept Gaps in Nepal',
      question:
        'Global **Direct-to-Cell LEO constellations** beam LTE/5G directly to unmodified Nepali smartphones from space—risking unmonitored foreign spectrum interference, domestic carrier revenue erosion, and complete bypass of Nepal’s **NTA licensing & Lawful Intercept** mandates. Design a sovereign regulatory framework.',
      introduction:
        'Space-based cellular beams ignore terrestrial border checkpoints yet occupy sovereign national radio spectrum.',
      sections: [
        [
          '1. Sovereign Spectrum & Local Earth-Station Gateways',
          'No satellite operator may radiate inside Nepal’s terrestrial IMT frequencies without an **NTA spectrum/landing license** paired with a **local domestic carrier roaming partnership** (e.g., NTC–LEO roaming agreement covering remote Humla/Mustang dead zones while shutting space beams automatically over dense urban zones to avoid ground interference).',
        ],
        [
          '2. Local Traffic Anchoring, Taxation & Lawful Interception',
          'Mandate **3GPP S8HR / Home-Routed local breakout** terminating Nepali subscriber traffic at **domestic Nepalese Earth-Station Gateways** (`no direct foreign satellite bypass for national calls`), guaranteeing local VAT/royalty accounting, emergency `100` PSAP routing, and sovereign ETA/judicial Lawful Interception parity.',
        ],
      ],
      conclusion:
        'Licensing Direct-to-Cell exclusively via domestic carrier spectrum partnerships and home-routed local gateways extends rural mountain reach safely.',
    },
    ne: {
      title: 'नेपालमा Direct-to-Cell LEO स्याटेलाइट (Starlink/AST) नियमन, गेटवे र कानुनी अन्तर',
      question:
        'अन्तरिक्षबाट सिधै नेपाली स्मार्टफोनमा सिग्नल पठाउने **Direct-to-Cell LEO** ले स्वदेशी स्पेक्ट्रम हस्तक्षेप, कर छली र कानुनी इन्टरसेप्सन बाइपास गर्ने जोखिम कसरी नियमन गर्नुपर्छ ?',
      introduction:
        'स्याटेलाइट रेडियो किरणले भौगोलिक सीमा नमान्ने हुँदा राष्ट्रिय स्पेक्ट्रम सार्वभौमसत्ता र सुरक्षा सन्तुलन गर्न स्पष्ट नीति चाहिन्छ ।',
      sections: [
        [
          '१. स्थानीय साझेदारी र सहरी हस्तक्षेप सुरक्षा',
          'NTA इजाजत र **स्वदेशी अपरेटर (जस्तै NTC) सँगको रोमिङ साझेदारी** बिना नेपालमा प्रसारण निषेध गर्दै सहरमा स्थलीय सिग्नल जोगाउन भू–लक्षित बीम नियन्त्रण अनिवार्य गर्नुपर्छ ।',
        ],
        [
          '२. स्वदेशी अर्थ–स्टेसन र Home-Routed नियम',
          'सबै नेपाली ट्राफिक **स्वदेशकै अर्थ–स्टेसन (Home-Routed)** हुँदै निकास हुने व्यवस्था गर्दा कर/रोयल्टी, आकस्मिक १०० राउटिङ र न्यायिक इन्टरसेप्सन समान रूपमा लागू हुन्छन् ।',
        ],
      ],
      conclusion:
        'स्वदेशी अपरेटर साझेदारी र स्थानीय गेटवे एङ्करिङले दुर्गम हिमाली पहुँच बढाउँदै राष्ट्रिय नियमन सुरक्षित राख्छन् ।',
    },
    rubric: [
      ['Required NTA landing licenses, domestic carrier IMT partnerships, and urban beam-blanking guards', 'NTA इजाजत, स्वदेशी साझेदारी र सहरी हस्तक्षेप सुरक्षा लेखेको'],
      ['Mandated domestic earth-station home-routed breakout for tax, e100 PSAP, and LI parity', 'स्वदेशी अर्थ-स्टेसनमा Home-Routed कर र कानुनी सुरक्षा लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5258',
    subject: 'Open RAN Intelligent Controller (RIC)',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — O-RAN Near-RT RIC & Conflict Mitigation',
    sourcePath: NTC_PDF,
    en: {
      title: 'O-RAN Near-RT RIC xApp Conflict Mitigation (Handover vs Energy-Saving) via Closed-Loop Arbitration',
      question:
        'In multi-vendor **O-RAN**, one AI **xApp** tries to shut down C-band carriers at midnight to save power while a competing **Traffic-Steering xApp** repeatedly wakes those same cells—creating violent **oscillation conflicts**. Design an **O-RAN RIC Conflict Mitigation framework**.',
      introduction:
        'Open disaggregated ecosystems allow third-party AI xApps to fight over identical radio parameters (`tilt`, `CIO`, `power`) unless arbitrated centrally.',
      sections: [
        [
          '1. Direct, Indirect & Implicit RIC Conflict Classes',
          '**Direct conflicts** occur when two xApps write opposite values to the same E2 control parameter (e.g., Cell Individual Offset `CIO`). **Indirect conflicts** arise when energy shutdowns skew neighbor interference/tilt loops, causing **Implicit KPI oscillation** (ping-pong UEs + sudden call drops).',
        ],
        [
          '2. RIC Conflict Mitigation Manager & Shared Parameter Ownership',
          'Inside the **Near-RT RIC platform**, insert a centralized **Conflict Mitigation Controller (`CMC`)** enforcing: (1) **Parameter Lock Ownership & Priority Hierarchy** (emergency/SLA xApps outrank power-saving xApps), (2) **Pre-Commit Shadow Simulation** evaluating proposed E2 actions against live KPI telemetry, and (3) **Hysteresis / Cooldown Guards** prohibiting opposite policy flips within `< 5 minutes`.',
        ],
      ],
      conclusion:
        'Priority-locked parameter ownership and hysteresis arbitration prevent competing multi-vendor O-RAN xApps from destabilizing live cells.',
    },
    ne: {
      title: 'O-RAN Near-RT RIC मा प्रतिस्पर्धी xApps बीचको द्वन्द्व (Conflict Mitigation) समाधान',
      question:
        'O-RAN मा एउटा ऊर्जा–बचत **xApp** ले राति सेल बन्द गर्न खोज्ने र अर्को **Traffic-Steering xApp** ले बारम्बार ब्युँझाउने दोलन द्वन्द्व (Oscillation) कसरी मध्यस्थता गरिन्छ ?',
      introduction:
        'विभिन्न भेन्डरका स्वतन्त्र एआई xApps ले एउटै रेडियो प्यारामिटर फेर्न खोज्दा नेटवर्क अस्थिर हुने जोखिम रहन्छ ।',
      sections: [
        [
          '१. प्रत्यक्ष र अप्रत्यक्ष xApp द्वन्द्व',
          'दुई xApp ले एउटै E2 प्यारामिटरमा विपरीत मान लेख्दा **प्रत्यक्ष** र ऊर्जा बन्दले अर्को सेलको टिल्ट बिगार्दा **अप्रत्यक्ष पिङ–पङ दोलन** उत्पन्न हुन्छ ।',
        ],
        [
          '२. Conflict Mitigation Controller (CMC) मध्यस्थता',
          'Near-RT RIC भित्र **CMC** राखी (१) **SLA/सुरक्षा प्राथमिकता पदानुक्रम**, (२) लागू गर्नुअघि **प्रभाव सिमुलेसन**, र (३) ५–मिनेट **Hysteresis कुलडाउन लक** द्वारा दोलन रोकिन्छ ।',
        ],
      ],
      conclusion:
        'प्राथमिकता स्वामित्व र कुलडाउन मध्यस्थताले बहु–भेन्डर O-RAN स्वचालनलाई सुरक्षित र स्थिर राख्छन् ।',
    },
    rubric: [
      ['Distinguished direct E2 parameter races from indirect KPI ping-pong oscillations', 'प्रत्यक्ष E2 द्वन्द्व र अप्रत्यक्ष KPI दोलन छुट्याएको'],
      ['Designed CMC priority locks, pre-commit simulation, and hysteresis cooldown timers', 'CMC प्राथमिकता, सिमुलेसन र Hysteresis कुलडाउन मध्यस्थता लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5259',
    subject: '5G Core Network Slice Assurance',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — End-to-End 5G Slice SLA Enforcement',
    sourcePath: NTC_PDF,
    en: {
      title: '5G Standalone End-to-End Network Slice SLA Enforcement via NWDAF + PCF + RAN Scheduler Isolation',
      question:
        'Selling an enterprise **5G Healthcare/Hydropower URLLC Slice (`S-NSSAI`)** fails legally if consumer TikTok video bursts starve hospital traffic during rush hour! Coordinate **RAN PRB slicing**, **Transport FlexE/SRv6**, and **NWDAF + PCF closed-loop policing**.',
      introduction:
        'True SLA-backed network slicing demands hard multi-domain isolation from air-interface RBs through IP backhaul to UPF.',
      sections: [
        [
          '1. Three-Domain Hard Isolation (RAN + Transport + Core)',
          'At the **gNB**, configure **RRM Policy Ratio** reserving dedicated/prioritized **Physical Resource Blocks (`PRBs`)** strictly for the enterprise `S-NSSAI`. Across **Metro Transport**, map `S-NSSAI` onto hardware-isolated **FlexE / SRv6 Flex-Algo** low-latency paths. Inside **5GC**, steer sessions onto a dedicated low-jitter **Edge UPF** with strict `5QI` packet delay budgets.',
        ],
        [
          '2. NWDAF + PCF Real-Time SLA Guardrails',
          '**NWDAF** monitors per-slice p99 latency and packet loss continuously; if background eMBB load approaches RAN contention, **PCF** lowers consumer eMBB `AMBR` caps gracefully via `SMF` before enterprise URLLC SLAs ever dip.',
        ],
      ],
      conclusion:
        'Coordinated PRB reservations, SRv6/FlexE transport isolation, and NWDAF-to-PCF throttling make 5G enterprise slice SLAs contractually enforceable.',
    },
    ne: {
      title: '5G SA नेटवर्क स्लाइस SLA सुनिश्चितता: RAN PRB, Transport र NWDAF + PCF समन्वय',
      question:
        'साँझको पिक आवरमा आम भिडियो ट्राफिकले अस्पताल वा ऊर्जा उद्योगको **5G URLLC स्लाइस** अवरुद्ध नगरोस् भनी **RAN PRB**, **SRv6/FlexE** र **NWDAF+PCF** बीच कसरी कडा पृथकीकरण गरिन्छ ?',
      introduction:
        'व्यावसायिक ५जी स्लाइस बेच्दा रेडियो, यातायात र कोर तीनै तहमा वास्तविक ग्यारेन्टी गरिएको स्रोत पृथकीकरण आवश्यक हुन्छ ।',
      sections: [
        [
          '१. त्रि–स्तरीय कडा स्लाइस पृथकीकरण',
          'गNB मा **RRM PRB आरक्षण**, ब्याकहलमा **FlexE / SRv6 Flex-Algo** न्यून–लेटेन्सी मार्ग र कोरमा समर्पित **Edge UPF (`S-NSSAI`)** जोडिन्छ ।',
        ],
        [
          '२. NWDAF + PCF स्वचालित SLA रक्षा',
          '**NWDAF** ले स्लाइस लेटेन्सी अनुगमन गरी दबाब देखिनेबित्तिकै **PCF** मार्फत साधारण ग्राहकको अधिकतम गति (AMBR) हल्का घटाएर उद्यम स्लाइस जोगाउँछ ।',
        ],
      ],
      conclusion:
        'त्रि–डोमेन पृथकीकरण र NWDAF+PCF नियन्त्रणले ५जी स्लाइस SLA लाई कानुनी रूपमा भरपर्दो बनाउँछन् ।',
    },
    rubric: [
      ['Combined RAN PRB reservations, FlexE/SRv6 transport slicing, and dedicated Edge UPFs', 'RAN PRB, FlexE/SRv6 र समर्पित UPF त्रि-डोमेन पृथकीकरण लेखेको'],
      ['Used NWDAF slice telemetry driving PCF eMBB AMBR throttling to protect enterprise SLAs', 'NWDAF निगरानीबाट PCF मार्फत उद्यम स्लाइस जोगाउने विधि लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5260',
    subject: 'NOC Emergency Routing Runbooks',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Carrier BGP Incident Response',
    sourcePath: NTC_PDF,
    en: {
      title: 'BGP Route-Leak & Hijack Emergency NOC Runbook: Fast Containment Without Collateral Outages',
      question:
        'At 02:15 AM, global BGP monitors (`RIPE RIS / BGPStream`) alert that NTC’s AS accidentally leaked 400,000 upstream routes to a peering partner—or that a foreign AS hijacked a Nepali government `/22` block. Write the **15-minute NOC Emergency Containment Runbook**.',
      introduction:
        'Blindly shutting down every BGP session during a routing incident breaks healthy customers; NOC teams need surgical prefix and peer containment.',
      sections: [
        [
          '1. Outbound Route-Leak Quarantine (`T+0 to T+5 min`)',
          'Verify leaking edge router via `BMP / show ip bgp neighbors advertised-routes`. **Immediately apply pre-staged strict outbound customer-cone `prefix-list` + `as-path` filter** (or shut down the misconfigured peering `neighbor` gracefully with **RFC 8203 `Shutdown Communication`**) and notify peer NOCs so upstream dampening clears rapidly.',
        ],
        [
          '2. Inbound Foreign Prefix-Hijack Countermeasures (`T+5 to T+15 min`)',
          'Verify our valid **RPKI ROA** signing (`APNIC MyAPNIC`) and contact upstream Tier-1 transit providers immediately with **LOA + ROA proof** requesting emergency filtering of the hijacker’s AS. Simultaneously announce **more-specific de-aggregated prefixes** (`/24`s covering the hijacked `/22`, respecting RPKI maxLength!) over clean peers to pull legitimate global traffic straight back into Nepal.',
        ],
      ],
      conclusion:
        'Pre-staged outbound peer filters, RPKI ROAs, and surgical more-specific announcements resolve BGP leaks and hijacks within minutes.',
    },
    ne: {
      title: 'BGP Route-Leak र Prefix Hijack विरुद्ध १५–मिनेटको NOC आकस्मिक कार्यविधि',
      question:
        'राति २ बजे नेपालको सरकारी `/22` ब्लक विदेशी AS ले हाइज्याक गरेको वा हाम्रो राउटरबाट ४ लाख राउट चुहिएको (**Route Leak**) अलार्म आएमा **१५–मिनेटको NOC आकस्मिक कारबाही** चरणबद्ध लेख्नुहोस् ।',
      introduction:
        'राउटिङ दुर्घटनामा आत्तिएर सबै BGP सेसन बन्द गर्नुको सट्टा सटिक फिल्टर र प्रमाण–आधारित पुन:घोषणा आवश्यक हुन्छ ।',
      sections: [
        [
          '१. बाह्य Route-Leak तुरुन्त रोक्का (०–५ मिनेट)',
          '`BMP` बाट चुहिएको राउटर पहिचान गरी पूर्व–तयार **Customer-Cone Prefix-List** लागू गर्ने वा प्रभावित पियर सेसन **`RFC 8203 Shutdown`** सूचनासहित अस्थायी रोक्ने ।',
        ],
        [
          '२. विदेशी Hijack विरुद्ध RPKI ROA र `/24` पुन:घोषणा',
          'APNIC को वैध **RPKI ROA** र LOA सहित अपस्ट्रिमलाई हाइज्याकर फिल्टर गर्न लगाउँदै वैध ट्राफिक फर्काउन सानो विशिष्ट **`/24` प्रिफिक्स** घोषणा गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'पूर्व–तयार आउटबाउन्ड फिल्टर, RPKI र विशिष्ट `/24` घोषणाले BGP आक्रमण केही मिनेटमै निस्तेज पार्छन् ।',
    },
    rubric: [
      ['Containment runbook separates outbound peer prefix-filtering from RFC 8203 graceful shutdown', 'आउटबाउन्ड फिल्टर र RFC 8203 शटडाउन अलग गरी Leak रोकेको'],
      ['Countered inbound hijacks via Tier-1 ROA/LOA takedown + valid RPKI more-specific /24 announcements', 'ROA/LOA र विशिष्ट /24 घोषणाबाट Hijack ट्राफिक फर्काएको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5261',
    subject: '4G/5G Roaming Core Hardening',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — GTP-U Tunnel Security & Roaming Firewalls',
    sourcePath: NTC_PDF,
    en: {
      title: 'Telco Roaming Firewall Hardening: GTP-C / GTP-U Spoofing & IPX Interconnect Sanitization',
      question:
        'Foreign roaming partners connect into NTC’s core UPF/PGW across **IPX (`N9`/`S8`)** interfaces. Explain how attackers abuse unauthenticated **GTP-C** and **GTP-U-in-GTP-U encapsulation** to inject fake data billing, spoof IPs, or pivot straight into internal telco OSS VLANs—and enforce **GSMA FS.20** firewall rules.',
      introduction:
        'Historically, carrier SS7/Diameter/GTP trust assumed all interconnected roaming operators were benign—an assumption shattered by commercial mercenary exploit kits.',
      sections: [
        [
          '1. GTP-C Spoofing & GTP-U Nested Encapsulation Exploits',
          'Over unvalidated `S8/Gp` IPX trunks, rogue actors forge **GTP-C `Create Session Request`** packets with fake `IMEI`/`MSISDN` to steal free data roaming (`billing bypass`) or exhaust PGW IP pools—and tunnel malicious payloads inside **GTP-U-in-GTP-U packets** reaching internal base-station OAM networks directly!',
        ],
        [
          '2. GSMA FS.20 Stateful GTP Firewall Policies',
          'Deploy a dedicated stateful **GTP-C/GTP-U Security Gateway** at the IPX perimeter enforcing **GSMA FS.20**: (1) **Anti-spoofing** validating source IP/IMSI against active roaming agreements (`MCC/MNC` allowlist); (2) **Cross-layer Diameter/S6a state correlation** blocking `Create Session` unless the subscriber legitimately attached over `S6a/N12`; and (3) strict **drop of nested GTP-U inner packets (`UDP 2152`)** and RFC 1918 internal OAM destinations.',
        ],
      ],
      conclusion:
        'Stateful S6a-correlated GTP firewalls enforcing GSMA FS.20 neutralize roaming billing fraud and inner-core tunnel pivoting.',
    },
    ne: {
      title: 'अन्तर्राष्ट्रिय रोमिङ सुरक्षा: GTP-C/GTP-U स्पुफिङ र GSMA FS.20 IPX फायरवाल',
      question:
        'IPX इन्टरकनेक्टमा असुरक्षित **GTP-C** र **GTP-U-भित्री-GTP-U** टनेलबाट कसरी निःशुल्क डेटा ठगी र कोर OAM नेटवर्कमा आक्रमण गरिन्छ ? **GSMA FS.20** स्टेटफुल फायरवाल नियम लेख्नुहोस् ।',
      introduction:
        'अन्य देशका रोमिङ साझेदार सधैँ सुरक्षित हुन्छन् भन्ने पुरानो मान्यता तोडिएकाले IPX सीमामा कडा सिग्नलिङ परीक्षण अनिवार्य छ ।',
      sections: [
        [
          '१. GTP-C स्पुफिङ र भित्री टनेलिङ खतरा',
          'नक्कली `Create Session` ले निःशुल्क रोमिङ चोरी गर्छ भने **GTP-U भित्र अर्को GTP-U** पठाएर आक्रमणकारी भित्री टेलिकम OAM सर्भरसम्म पुग्न सक्छन् ।',
        ],
        [
          '२. GSMA FS.20 र `S6a` सहसम्बन्ध नियम',
          'IPX सीमामा **GSMA FS.20 फायरवाल** राखी वास्तविक **Diameter `S6a` रोमिङ अट्याच** सँग नमिल्ने `GTP-C`, नक्कली MCC/MNC र भित्री **`UDP 2152` नेस्टेड GTP-U** तुरुन्त खारेज गरिन्छ ।',
        ],
      ],
      conclusion:
        'S6a–सहसम्बद्ध GTP फायरवालले रोमिङ बिलिङ चुहावट र कोर सञ्जाल घुसपैठ पूर्ण रोक्छन् ।',
    },
    rubric: [
      ['Exposed rogue GTP-C free-billing spoofing and nested GTP-U-in-GTP-U OAM pivoting', 'GTP-C बिलिङ ठगी र नेस्टेड GTP-U कोर घुसपैठ जोखिम लेखेको'],
      ['Applied GSMA FS.20 MCC/MNC checks, S6a state correlation, and inner UDP-2152 drops', 'GSMA FS.20, S6a सहसम्बन्ध र भित्री GTP-U ब्लक नियम लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5262',
    subject: 'Real-Time Online Charging Engines',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Convergent Billing & Low-Latency OCS',
    sourcePath: NTC_PDF,
    en: {
      title: 'Real-Time Convergent Prepaid/Postpaid Rating Latency Bounds (`Nchf` / `Gy` Credit Reservations)',
      question:
        'How does a **Convergent Charging System (CCS / OCS)** avoid double-deducting or dropping calls when a prepaid subscriber watches 4K video, downloads a file, and makes a VoLTE call simultaneously across `< 15 ms` **3GPP `Nchf` / `Gy` quota slices**?',
      introduction:
        'If rating lookups take 200 ms on slow disk SQL databases, active data sessions freeze mid-packet or drain balances below zero.',
      sections: [
        [
          '1. Multi-Service Credit Control (`MSCC`) Quota Reservation',
          'Instead of hitting the ledger per packet, SMF/PGW requests small **Quota Slices** (`e.g., 50 MB` or `60s voice`) over Diameter **`Gy`** / 5G HTTP/2 **`Nchf_ConvergedCharging`**. The OCS **reserves** corresponding rupees atomically in RAM, returning granted quota in `< 10–15 ms` while asynchronously committing settled consumption.',
        ],
        [
          '2. Parallel Concurrency & Zero-Negative Race Guards',
          'Running 3 concurrent services splits remaining balance (e.g., Rs. 15) across 3 parallel `MSCC` reservations cleanly using **partitioned in-memory Raft/Redis-Lua atomic reservation pools** with dynamic **shrinking quota slices (`10 MB -> 1 MB`)** as balance nears Rs. 0 (`Final Unit Indication / FUI`)—redirecting smoothly to top-up portals instead of unexpected negative leakage.',
        ],
      ],
      conclusion:
        'In-memory atomic quota slicing and shrinking balance-aware FUI thresholds preserve strict sub-15ms convergent rating without negative leaks.',
    },
    ne: {
      title: 'रियल–टाइम कन्भर्जेन्ट बिलिङ (`Nchf`/`Gy`) मा `< १५ms` लेटेन्सी र समवर्ती कोटा रिजर्भेसन',
      question:
        'प्रिपेड ग्राहकले एकैसाथ भिडियो हेर्दा, डाउनलोड गर्दा र VoLTE कल गर्दा **OCS (`Nchf`/`Gy`)** ले दोहोरो कट्टी र शून्य–मुनि नोक्सानीविनै `< १५ms` मा रेटिङ कसरी गर्छ ?',
      introduction:
        'प्रत्येक प्याकेटमा डिस्क डेटाबेस चलाए सेवा अड्किन्छ, र असुरक्षित समानान्तर कट्टीले ब्यालेन्स ऋणात्मक वा दोब्बर काटिने समस्या ल्याउँछ ।',
      sections: [
        [
          '१. Multi-Service Credit Control (MSCC) कोटा आरक्षण',
          'SMF ले प्याकेटैपिच्छे होइन, **५० MB वा ६० सेकेन्डको कोटा स्लाइस** माग्छ, जसलाई OCS ले इन–मेमोरी **एटोमिक रिजर्भेसन** बाट `< १५ms` मा स्वीकृति दिन्छ ।',
        ],
        [
          '२. घट्दो कोटा र `Final Unit Indication (FUI)`',
          'ब्यालेन्स सकिन लाग्दा आरक्षण स्लाइस सानो (`१० MB -> १ MB`) पार्दै लगिन्छ र अन्तिममा **`FUI`** बाट सिधै रिचार्ज पेजमा पठाएर ऋणात्मक चुहावट शून्य राखिन्छ ।',
        ],
      ],
      conclusion:
        'इन–मेमोरी एटोमिक कोटा र अनुकूली FUI स्लाइसिङले छिटो र त्रुटिरहित रियल–टाइम बिलिङ सुनिश्चित गर्छन् ।',
    },
    rubric: [
      ['Explained Diameter Gy / 5G Nchf MSCC quota slicing with <15ms in-memory atomic reservations', 'Gy/Nchf MSCC कोटा स्लाइस र <१५ms इन-मेमोरी आरक्षण लेखेको'],
      ['Described shrinking low-balance slices and Final Unit Indication preventing negative leaks', 'कम ब्यालेन्समा घट्दो स्लाइस र FUI ऋणात्मक चुहावट रोकथाम लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5263',
    subject: 'Optical Fault Localization & DSP',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Coherent Optical Telemetry & OTDR',
    sourcePath: NTC_PDF,
    en: {
      title: 'Instantaneous Optical Fiber-Cut Localization via Coherent DSP + Automated OTDR Correlation',
      question:
        'When a highway excavator severs an East-West trunk carrying 40×400G wavelengths, manual truck dispatches with handheld OTDRs waste 2+ hours just *finding* the cut! Combine **Streaming Coherent DSP telemetry** with **rack-mounted automated OTDR (`iOLM`) + GIS mapping**.',
      introduction:
        'MTTR on long-haul optical cuts depends 70% on rapid pinpoint localization across rugged terrain before splicing vans leave depots.',
      sections: [
        [
          '1. Millisecond Coherent DSP Pre-Alert + Rack OTDR',
          'Coherent transponders already compute **Chromatic Dispersion (`CD`), Polarization Mode Dispersion (`PMD`), and Optical Return Loss (`ORL`)** at millisecond DSP rates—detecting sudden micro-bending or excavator vibration **minutes *before* full sheath snap**! On hard `LOS` cut, the OLT/ROADM **built-in automated OTDR (`1625/1650 nm out-of-band`)** fires immediately, measuring optical distance (`142.38 km`) in `< 15 seconds` without unpatching live fibers.',
        ],
        [
          '2. GIS As-Built Slack-Loop Correction',
          'Raw OTDR fiber length exaggerates road distance due to **helical fiber twist (~1%) and manhole splice slack coils (`30m/joint`)**! Correlating OTDR distance against a **GIS As-Built Fiber Inventory** pinpoints the exact road milestone/pole coordinate (`±10 m`) automatically on the NOC map.',
        ],
      ],
      conclusion:
        'DSP vibration pre-alerts, automated 1650nm rack OTDRs, and slack-corrected GIS correlation slash trunk cut localization from hours to 30 seconds.',
    },
    ne: {
      title: 'कोहेरेन्ट DSP र स्वचालित OTDR + GIS मार्फत तुरुन्त अप्टिकल फाइबर कटौती स्थान पहिचान',
      question:
        'पूर्व–पश्चिम राजमार्गमा डोजरले मुख्य फाइबर काट्दा हातमा OTDR बोकेर स्थान खोज्दै २ घण्टा खेर जान्छ । **कोहेरेन्ट DSP पूर्व–चेतावनी**, **स्वचालित १६५०nm OTDR** र **GIS सुधार** संयन्त्र लेख्नुहोस् ।',
      introduction:
        'अप्टिकल मर्मत समयको ७०% हिस्सा सटिक कटौती स्थान पत्ता लगाउनमै बित्ने हुँदा स्वचालित नक्सा–पहिचान आवश्यक हुन्छ ।',
      sections: [
        [
          '१. कोहेरेन्ट DSP कम्पन र आउट–अफ–ब्यान्ड OTDR',
          'कोहेरेन्ट DSP ले फाइबर चुँडिनुअघि नै **PMD/SOP कम्पन** बाट पूर्वसूचना दिन्छ र कटौती हुनासाथ र्‍याकमै जडित **१६५० nm OTDR** ले १५ सेकेन्डमै सटिक अप्टिकल दूरी (`१४२.३८ किमी`) नाप्छ ।',
        ],
        [
          '२. हेलिकल र स्ल्याक–लुप GIS सुधार',
          'केबलको स्ल्याक कोइल र घुमाइ (Slack/Helical factor) समेटिएको **GIS म्याप** सँग OTDR दूरी भिडाउँदा NOC नक्सामै `±१० मिटर` भित्रको पोल/खम्बा लोकेसन निस्कन्छ ।',
        ],
      ],
      conclusion:
        'DSP पूर्व–चेतावनी, अटोमेटेड OTDR र स्ल्याक–सुधारित GIS ले फाइबर पहिचान समय घण्टौँबाट ३० सेकेन्डमा झार्छन् ।',
    },
    rubric: [
      ['Combined coherent DSP micro-bend/PMD early sensing with automatic 1650nm out-of-band OTDR', 'कोहेरेन्ट DSP पूर्व-संकेत र स्वचालित १६५०nm OTDR दूरी मापन लेखेको'],
      ['Corrected helical twist and splice-coil slack against GIS fiber maps to +/-10m poles', 'स्ल्याक लुप सुधारसहित GIS नक्सामा सटिक पोल पिनिङ स्पष्ट पारेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5264',
    subject: 'Multi-Tenant Sovereign Cloud Security',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Government Cloud Isolation (GIDC)',
    sourcePath: NTC_PDF,
    en: {
      title: 'GIDC Multi-Tenant Kubernetes Isolation: Kata Containers / Firecracker, NetworkPolicies & Tenant Blast-Radius',
      question:
        'Hosting 40 Nepali ministries’ web apps inside one shared GIDC Kubernetes cluster exposes every ministry to **kernel container-escape (`CVE`)** and noisy-neighbor attacks if pods share a single host Linux kernel! Architect **hard multi-tenancy** via **Kata/Firecracker microVMs** and **Cilium/Calico isolation**.',
      introduction:
        'Kubernetes namespaces alone provide soft logical grouping—not cryptographic or kernel security boundaries across distinct government ministries.',
      sections: [
        [
          '1. Breaking the Shared Kernel Boundary (`Kata` / `gVisor`)',
          'Standard Docker/`runc` pods share **one single host Linux kernel** across all tenants—meaning one kernel privilege-escalation exploit compromises every ministry database on the node! Setting `runtimeClassName: kata` runs untrusted or high-risk agency pods inside ultra-lightweight **hardware-virtualized KVM microVMs (`Kata Containers / AWS Firecracker`)** with isolated guest kernels in `< 150ms` boot overhead.',
        ],
        [
          '2. Default-Deny Networking, Quota Guardrails & Separate `KMS`',
          'Pair microVMs with **default-deny Cilium L3/L4/L7 NetworkPolicies** (`deny cross-namespace DNS/egress` by default), strict **`ResourceQuota`/`LimitRange`** blocking CPU/disk fork-bombs, and per-ministry **Vault namespaces/KMS keys**.',
        ],
      ],
      conclusion:
        'Hardware-virtualized Kata microVMs paired with default-deny Cilium policies and ResourceQuotas make shared sovereign GIDC clusters resilient against cross-ministry breaches.',
    },
    ne: {
      title: 'GIDC बहु–मन्त्रालय कुबर्नेटिज पृथकीकरण: Kata/Firecracker MicroVM र शून्य–विश्वास नेटवर्क',
      question:
        'एउटै सरकारी क्लाउड (GIDC) क्लस्टरमा ४० मन्त्रालयका एप राख्दा कर्नेल बगबाट एउटा एप ह्याक भई सबै मन्त्रालय प्रभावित नहोऊन् भनी **Kata MicroVM** र **Default-Deny Cilium** संरचना तयार पार्नुहोस् ।',
      introduction:
        'कुबर्नेटिज नेमस्पेसले केवल नाम मात्र छुट्याउँछ; साझा Linux कर्नेल चलाउँदा कन्टेनर एस्केप जोखिम रहन्छ ।',
      sections: [
        [
          '१. साझा कर्नेल भङ्ग गर्ने Kata Containers / Firecracker',
          'सामान्य `runc` को सट्टा `runtimeClassName: kata` प्रयोग गर्दा प्रत्येक संवेदनशील पड हार्डवेयर–अलग **KVM MicroVM** भित्र आफ्नै अलग कर्नेलसहित सुरक्षित चल्छ ।',
        ],
        [
          '२. Default-Deny Cilium, ResourceQuota र अलग KMS',
          'अन्तर–मन्त्रालय नेटवर्क बन्द गर्ने **Default-Deny Cilium नीति**, नोइजी–नेबर रोक्ने **`ResourceQuota`** र प्रत्येक निकायका लागि अलग **Vault/KMS साँचो** अनिवार्य राखिन्छ ।',
        ],
      ],
      conclusion:
        'Kata MicroVM र कडा नेटवर्क/कोटा नीतिले साझा सरकारी क्लाउडमा उच्च सुरक्षा पृथकीकरण प्रदान गर्छन् ।',
    },
    rubric: [
      ['Replaced shared-kernel runc with KVM-isolated Kata/Firecracker microVMs against kernel escapes', 'साझा कर्नेल जोखिम हटाउन Kata/Firecracker MicroVM अलगाव लेखेको'],
      ['Paired default-deny Cilium L3-L7 NetworkPolicies with ResourceQuotas and per-tenant KMS keys', 'Default-Deny Cilium, ResourceQuota र अलग KMS साँचो जोडेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5265',
    subject: 'Telco Contact-Center AI Automation',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Sovereign Nepali Speech & Agent Assist',
    sourcePath: NTC_PDF,
    en: {
      title: 'Sovereign Devanagari ASR/TTS & Real-Time Agent-Assist Copilot for NTC Contact Centers (`1498`/`198`)',
      question:
        'Sending live citizen support calls from `1498` / `198` to foreign SaaS LLM/speech APIs violates data sovereignty and fails on local Nepali accents. Architect an **on-premise real-time Agent-Assist + Automated Ticket Triage** pipeline.',
      introduction:
        'Real-time contact-center copilot automation trims Average Handle Time (AHT) by 40% when grounded in live OSS/FTTH diagnostics and sovereign models.',
      sections: [
        [
          '1. Streaming Whisper/Conformer Nepali ASR & Sovereign RAG',
          'Tap **SIPREC** live RTP audio forks inside NTC’s data center into a fine-tuned on-prem **Conformer/Whisper Nepali–English streaming ASR** (`< 300ms` partial transcripts). Rather than letting bots hallucinate freely to callers, feed live transcripts to a **Sovereign Agent-Assist Copilot** that pulls live **OLT/ONT optical Rx power (`-29 dBm LOS`) + billing status** alongside tariff SOPs—surfacing 1-click troubleshooting prompts straight onto human agents’ screens.',
        ],
        [
          '2. Automated Post-Call Summarization & Outage Spike Clustering',
          'After hangup, an on-prem quantized LLM writes structured **Nepali/English CRM wrap-up notes** automatically and clusters rising real-time keywords (`"Baneshwor LOS"`, `"4G dead"`) to alert NOC engineers minutes before static KPI alarms fire.',
        ],
      ],
      conclusion:
        'On-prem SIPREC ASR, live OSS-grounded Agent Assist, and real-time complaint clustering cut call durations while protecting citizen voice privacy.',
    },
    ne: {
      title: 'स्वदेशी सर्भरमा नेपाली ASR/TTS र `१४९८` कल सेन्टर Agent-Assist Copilot प्रणाली',
      question:
        'ग्राहक सेवा कल विदेशी एआई एपीआईमा पठाउँदा डेटा सार्वभौमसत्ता र नेपाली लबज समस्या आउँछ । **SIPREC स्ट्रिमिङ ASR**, लाइभ **OLT निदान** र स्वदेशी **Agent-Assist** प्रणाली डिजाइन गर्नुहोस् ।',
      introduction:
        'कल सेन्टरमा कर्मचारीलाई तत्काल प्रविधि डेटा र स्वचालित सार लेख्न सघाउँदा सेवा छिटो र गुणस्तरीय बन्छ ।',
      sections: [
        [
          '१. SIPREC नेपाली ASR र लाइभ OLT/बिलिङ Copilot',
          'डेटा सेन्टरभित्रै **SIPREC** बाट अडियो लिएर फाइन–ट्युन्ड नेपाली **Conformer/Whisper ASR** ले पाठ बनाउँछ र **Agent-Assist** ले ग्राहकको लाइभ **ONT अप्टिकल पावर (`LOS`)** र बिल जोडेर कर्मचारीको स्क्रिनमा तुरुन्त समाधान देखाउँछ ।',
        ],
        [
          '२. स्वचालित सारांश र आउटेज क्लस्टरिङ',
          'कल सकिनासाथ मोडलले CRM सार लेख्छ र एउटै क्षेत्रको उजुरी (*"बानेश्वर फाइबर बन्द"*) एक्कासि बढेमा NOC लाई पूर्वसूचना पठाउँछ ।',
        ],
      ],
      conclusion:
        'स्वदेशी सर्भरको SIPREC Copilot ले नागरिकको आवाज गोपनीयता जोगाउँदै कल समाधान समय घटाउँछ ।',
    },
    rubric: [
      ['Kept SIPREC RTP audio and fine-tuned Nepali streaming ASR strictly on-premise', 'SIPREC अडियो र नेपाली स्ट्रिमिङ ASR पूर्णतः स्वदेशी सर्भरमा राखेको'],
      ['Grounded Agent-Assist in live OLT/billing telemetry plus real-time outage-spike clustering', 'लाइभ OLT/बिलिङ एकीकरण र आउटेज क्लस्टरिङ पूर्वसूचना लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5266',
    subject: 'Database Rollback & Migration Failures',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Safe CI/CD Schema Rollbacks',
    sourcePath: NTC_PDF,
    en: {
      title: 'Handling Failed CI/CD Schema Migrations & Irreversible Data-Loss Rollbacks in Production DBs',
      question:
        'Automated Kubernetes app rollbacks revert container images in 10 seconds—yet an automated `DOWN` database migration script that drops a new column wipes freshly written production orders! Explain why **"Auto-`DOWN`" migrations fail** and enforce **forward-only rollback safety**.',
      introduction:
        'Code containers are stateless and instantaneously reversible; persistent schemas holding live subscriber mutations are stateful and asymmetric.',
      sections: [
        [
          '1. Why `migrate down` Scripts Cause Catastrophic Data Loss',
          'Running destructive `down()` migrations (`DROP COLUMN` / `TRUNCATE`) after v2 ran for 20 minutes deletes real user transactions committed during that window—while partial DDL failures inside non-transactional databases (like MySQL implicit DDL commits) leave schemas stranded halfway in dirty state.',
        ],
        [
          '2. Forward-Only Compatible Migrations & PITR Safeguards',
          'Adopt **backward-compatible forward-only migrations** (`Atlas / Liquibase / Flyway`): never run auto-`down` in CD! Ensure schema v(N+1) stays strictly compatible with **both App vN and App v(N+1)** (additive nullable columns/tables only; drops wait for delayed Phase-2 cleanup days later). Always take pre-migration **logical/WAL checkpoints** so true corruption falls back safely to **Point-in-Time Recovery (PITR)** or **Roll-Forward hotfixes**.',
        ],
      ],
      conclusion:
        'Forward-only additive schema changes keeping N and N+1 compatible eliminate destructive `DOWN` rollbacks across live databases.',
    },
    ne: {
      title: 'CI/CD डेटाबेस माइग्रेसन विफलता र डेटा–सुरक्षित Forward-Only रोलब्याक नीति',
      question:
        'एप्लिकेसन कन्टेनर १० सेकेन्डमा रोलब्याक भए पनि स्वचालित **`migrate down`** स्क्रिप्ट चलाउँदा नयाॅ डेटाबेस डेटा किन नष्ट हुन्छ ? सुरक्षित **Forward-Only** र **PITR** अभ्यास लेख्नुहोस् ।',
      introduction:
        'कोड स्टेटलेस भएकाले पछाडि फर्काउन सजिलो हुन्छ तर जीवित ग्राहक लेनदेन भरिएको डेटाबेस स्किमा विनाशकारी रूपमा पछाडि फर्काउन मिल्दैन ।',
      sections: [
        [
          '१. स्वचालित `DOWN` माइग्रेसनको खतरा',
          'नयाँ भर्सन २० मिनेट चलेर रोलब्याक गर्दा `DROP COLUMN` वा `down()` चलाउनाले ती २० मिनेटका ग्राहक भुक्तानी मेटिन्छन् र आंशिक DDL असफलताले डेटाबेस अधुरो छोड्छ ।',
        ],
        [
          '२. Forward-Only अनुकूलता र PITR सुरक्षा',
          'कहिल्यै अटो–`down` नचलाउने; सधैँ **पुरानो र नयाँ दुवै एप चल्ने गरी थपिने (Additive) Forward-Only परिवर्तन** मात्र गर्ने, मेटाउने काम हप्तौँपछि सार्ने र जटिल गडबडीमा **WAL PITR** वा **Roll-Forward फिक्स** अपनाउने ।',
        ],
      ],
      conclusion:
        'Forward-Only स्किमा नियमले द्रुत एप रोलब्याकबीच पनि ग्राहकको एक बाइट डेटा नगुम्ने ग्यारेन्टी गर्छ ।',
    },
    rubric: [
      ['Identified live transaction loss and MySQL half-dirty DDL traps in automated migrate-down scripts', 'अटो-down स्क्रिप्टले लाइभ लेनदेन नष्ट गर्ने र अधुरो DDL जोखिम देखाएको'],
      ['Enforced forward-only N/N+1 compatible additive changes, delayed drops, and PITR/roll-forward fixes', 'Forward-Only थपिने परिवर्तन, ढिलो ड्रप र PITR/Roll-Forward लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5267',
    subject: 'Cloud Repatriation & Hybrid Strategy',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Hyperscaler Economics vs Sovereign Infrastructure',
    sourcePath: NTC_PDF,
    en: {
      title: 'Sovereign Cloud Repatriation: Analyzing Hyperscaler Egress & GPU Costs vs Owned NTC/GIDC Colocation',
      question:
        'After lifting legacy VMs blindly into foreign hyperscalers (`AWS`/`Azure`), Nepali banks/telcos face 3× steady-state OPEX inflation, USD forex remittance hurdles, and NRB/NDA residency pressure. Build a rigorous **FinOps Repatriation TCO & Hybrid Burst Decision Matrix**.',
      introduction:
        'Public clouds excel for elastic bursts and rapid prototyping—yet renting predictable 24/7 steady-state compute/GPUs permanently costs far more than owned hardware.',
      sections: [
        [
          '1. Steady-State CapEx/OpEx vs Cloud Margin Math',
          'Predictable 24/7 telco workloads (5G Core, steady billing DBs, constant GPU inference, petabyte archival storage) running at >65% constant utilization inside **owned GIDC/NTC Tier-III colocation** typically cost **40–60% less over 3–5 years** than unreserved/egress-heavy hyperscaler bills—while avoiding foreign-currency payment ceilings and honoring sovereign **data residency**.',
        ],
        [
          '2. Keeping Portable Cloud-Native Tooling (`Cloud-First -> Hybrid-Smart`)',
          'Avoid ripping back onto proprietary bare-metal snowflakes; standardize on **Kubernetes + Ceph/MinIO S3 + Terraform** across *both* owned GIDC/NTC clusters and public clouds—running steady base capacity locally while bursting rare **SEE results / Dashain peaks** or specialized frontier AI training elastically to external clouds.',
        ],
      ],
      conclusion:
        'Running predictable baseline workloads on owned Kubernetes/Ceph infrastructure while bursting volatile peaks to public cloud yields optimal TCO and sovereignty.',
    },
    ne: {
      title: 'Sovereign Cloud Repatriation: विदेशी क्लाउड Egress/GPU खर्च बनाम स्वदेशी NTC/GIDC कोलोकेसन',
      question:
        'निरन्तर चल्ने प्रणाली अन्धाधुन्ध विदेशी पब्लिक क्लाउडमा सार्दा ३× महँगो बिल, डलर भुक्तानी र डेटा सार्वभौमसत्ता दबाब बढेको छ । **स्वदेशी फिर्ती (Repatriation) TCO** र **हाइब्रिड बर्स्ट** नीति बनाउनुहोस् ।',
      introduction:
        'अस्थिर चापका लागि पब्लिक क्लाउड उत्कृष्ट भए पनि २४सै घण्टा स्थिर चल्ने प्रणाली भाडामा चलाउनु दीर्घकालमा अत्यन्त महँगो पर्छ ।',
      sections: [
        [
          '१. २४/७ स्थिर कार्यभारमा स्वदेशी आर्थिक लाभ',
          '६५%+ निरन्तर उपयोग हुने कोर बिलिङ, GPU इन्फेरेन्स र पेटाबाइट भण्डारण **स्वदेशी GIDC/NTC डेटा सेन्टर** मा सार्दा ३–५ वर्षमा **४०–६०% लागत र डलर बचत** भई डेटा देशमै रहन्छ ।',
        ],
        [
          '२. पोर्टेबल हाइब्रिड बर्स्ट (Kubernetes + Ceph)',
          'स्थिर आधार स्वदेशी **Kubernetes + Ceph S3** मा राख्दै दशैँ वा **SEE नतिजा** जस्ता आकस्मिक चाप मात्र स्वचालित बाह्य क्लाउडमा बर्स्ट गर्ने हाइब्रिड ढाँचा उत्कृष्ट हुन्छ ।',
        ],
      ],
      conclusion:
        'आधारभूत क्षमता स्वदेशमै राखी आकस्मिक शिखर मात्र पब्लिक क्लाउडमा पठाउँदा लागत, गति र सार्वभौमसत्ता सन्तुलित हुन्छन् ।',
    },
    rubric: [
      ['Compared >65% steady-state owned colocation 40-60% 3-5yr savings vs cloud egress/GPU inflation', 'स्थिर २४/७ कार्यभारमा स्वदेशी ४०-६०% बचत र डलर/डेटा फाइदा लेखेको'],
      ['Balanced Kubernetes/Ceph local baseline with public-cloud elastic peak bursting (SEE/Dashain)', 'Kubernetes/Ceph आधार र आकस्मिक शिखरमा पब्लिक क्लाउड बर्स्ट जोडेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5268',
    subject: 'Subsidized Tower Energy Auditing',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Remote Power Telemetry & Diesel Pilferage Control',
    sourcePath: NTC_PDF,
    en: {
      title: 'Remote Telemetry Energy Audits Eliminating Diesel Pilferage & Phantom Outages at RTDF Rural Towers',
      question:
        'Diesel generator fuel theft ("ghost refueling bills") and unverified solar degradation plague remote rural telecom towers across Karnali and Sudurpashchim. Design an **IoT Site-Controller (`RMS`) Energy Audit & Anomaly Architecture**.',
      introduction:
        'Without tamper-proof fuel, battery, and grid telemetry, operators overpay millions for phantom diesel while towers still crash mid-night.',
      sections: [
        [
          '1. Multi-Sensor Site Telemetry (`RMS`) Cross-Verification',
          'Install an edge **Remote Monitoring System (RMS)** connected via serial Modbus/CAN to the DC rectifier, LiFePO4 BMS, solar MPPT, NEA smart grid meter, and **ultrasonic/capacitive fuel-tank probes + generator run-hour current clamps**. Never trust handwritten fuel receipts: validate claimed refueling volumes against exact **tank millimeter rise + kWh generated (`~0.35–0.45 L/kWh`)**!',
        ],
        [
          '2. Detecting Battery Cycling Tampering & Solar Neglect',
          'Automated NOC analytics flag dishonest caretakers artificially tripping grid breakers at night to burn diesel—or dusty/shaded solar strings lagging theoretical irradiance (`PVSYST` baseline)—dispatching targeted regional maintenance automatically.',
        ],
      ],
      conclusion:
        'Reconciling capacitive tank probes against kWh output and BMS curves stamps out diesel pilferage and cuts rural tower outages.',
    },
    ne: {
      title: 'ग्रामीण टावरमा डिजेल चोरी र झूटो आउटेज रोक्ने IoT रिमोट ऊर्जा लेखापरीक्षण (RMS)',
      question:
        'दुर्गम पहाडी टावरमा नक्कली डिजेल बिल र सोलार मर्मत लापरवाहीले खर्च र आउटेज बढेका छन् । क्यापासिटिभ फ्युल प्रोब, **kWh मिलान** र **RMS टेलिमेट्री अडिट** प्रणाली डिजाइन गर्नुहोस् ।',
      introduction:
        'कागजी इन्धन भरपाईमा मात्र भर पर्दा नभएको डिजेलको भुक्तानी र राति अनावश्यक जेनेरेटर चलाउने विकृति बढ्छ ।',
      sections: [
        [
          '१. बहु–सेन्सर RMS र kWh क्रस–प्रमाणीकरण',
          'रेक्टिफायर, LiFePO4 BMS, सोलार MPPT र **इन्धन ट्याङ्की सेन्सर** लाई Modbus बाट जोडी वास्तविक इन्धन खपतलाई उत्पादित **kWh (`~०.४ L/kWh`)** सँग भिडाएपछि मात्र बिल स्वीकृत हुन्छ ।',
        ],
        [
          '२. ग्रिड ट्रिप र सोलार धुलो पहिचान',
          'जेनेरेटर चलाउन जानीजानी बिजुली काट्ने कार्य र धुलो/छायाले घटेको सोलार उत्पादन NOC अलार्मबाट तुरुन्त समातिन्छ ।',
        ],
      ],
      conclusion:
        'स्वचालित RMS इन्धन–kWh अडिटले ग्रामीण टावरको डिजेल चुहावट बन्द गरी सोलार अपटाइम बढाउँछ ।',
    },
    rubric: [
      ['Reconciled capacitive fuel-tank delta with generator kWh output (~0.4 L/kWh) via RMS Modbus', 'इन्धन ट्याङ्की सेन्सर र उत्पादित kWh (०.४ L/kWh) भिडाउने RMS लेखेको'],
      ['Detected manual grid-breaker tampering and solar PV shading/dust drops automatically', 'ग्रिड ट्रिप छेडछाड र सोलार उत्पादन गिरावट अलार्म पत्ता लगाउने लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5269',
    subject: 'eSIM Consumer Portability Security',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — GSMA SGP.22 eSIM Security & Portability',
    sourcePath: NTC_PDF,
    en: {
      title: 'Preventing eSIM QR-Code Hijacking & Unauthorized Remote Profile Transfers in GSMA SGP.22',
      question:
        'Digital **eSIM activation codes (`SM-DP+` QR tokens)** emailed carelessly to subscribers risk interception—letting attackers hijack banking numbers from across the world without ever visiting a physical SIM kiosk! Harden **GSMA SGP.22** consumer eSIM provisioning.',
      introduction:
        'Digital SIM convenience removes physical plastic barriers, turning weak email links or unverified self-care portals into instant global SIM-swap targets.',
      sections: [
        [
          '1. Ephemeral In-App Provisioning (`LPA API`) vs Static Emailed QRs',
          'Never email reusable plaintext `LPA:1$smdp.ntc.net.np$AC` activation strings! Instead, deliver profiles directly over authenticated TLS inside the **Nagarik/NTC self-care mobile app** using **OS Direct-Install Carrier APIs**, binding each `Activation Code` to a **15-minute TTL**, **single-use limit**, and an optional **Confirm Code (`PIN`)**.',
        ],
        [
          '2. Device-Transfer Anti-Fraud Friction & `EID` Whitelisting',
          'Restrict **eSIM Quick Transfer / re-download** across devices using **mandatory biometric liveness + old-device FIDO push approval** (`zero self-service SMS-OTP-only transfers!`), bind high-risk profiles to verified hardware **`EID`** digits via GSMA **Certificate Issuer (`CI`)** checks, and notify old devices + connected bank APIs upon any `eUICC` profile move.',
        ],
      ],
      conclusion:
        'Short-lived single-use Confirm-Coded provisioning and biometric-gated `EID` transfer checks prevent remote global eSIM hijacking.',
    },
    ne: {
      title: 'GSMA SGP.22 eSIM QR हाइज्याक र अनधिकृत रिमोट प्रोफाइल स्थानान्तरण रोकथाम',
      question:
        'इमेलमा पठाइएको **eSIM QR कोड** वा स्व–सेवा पोर्टलबाट विश्वको जुनसुकै कुनाबाट सिम चोरेर बैंकिङ OTP कब्जा गर्न सकिने खतरा **GSMA SGP.22** सुरक्षाबाट कसरी रोकिन्छ ?',
      introduction:
        'भौतिक सिमकार्ड नचाहिने हुँदा असुरक्षित eSIM वितरणले डिजिटल ठगीलाई विश्वव्यापी र तुरुन्तै हुने जोखिममा बदल्छ ।',
      sections: [
        [
          '१. इमेल QR निषेध र १५–मिनेट Confirm-Code इन–एप डेलिभरी',
          'इमेलबाट प्लेनटेक्स्ट `LPA` QR नपठाई प्रमाणित एपभित्रै **एकपटक चल्ने, १५–मिनेट म्याद र PIN Confirm Code** सहित सिधै प्रोफाइल इन्स्टल गर्नुपर्छ ।',
        ],
        [
          '२. बायोमेट्रिक `EID` बन्धन र बैंक सतर्कता',
          'अर्को फोनमा eSIM सार्दा SMS-OTP मात्र नचलाई **लाइभनेस बायोमेट्रिक + पुरानो डिभाइस स्वीकृति** र हार्डवेयर **`EID` बाइन्डिङ** लागू गरी बैंकलाई तुरुन्त सूचना पठाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'छोटो म्यादको Confirm-Code र बायोमेट्रिक `EID` प्रमाणीकरणले टाढाबाट हुने eSIM अपहरण असम्भव बनाउँछन् ।',
    },
    rubric: [
      ['Banned plaintext emailed QRs in favor of in-app single-use 15m TTLs + Confirmation Codes', 'इमेल QR निषेध र इन-एप Confirm Code + १५-मिनेट म्याद लेखेको'],
      ['Enforced biometric liveness, old-device push, EID binding, and bank alerts on profile transfers', 'प्रोफाइल सार्दा बायोमेट्रिक, EID बन्धन र बैंक सतर्कता जोडेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5270',
    subject: 'PKI Root CA Compromise Recovery',
    marks: 5,
    sourceTitle: 'ETA 2063 PKI Policy & Cryptographic Incident Response',
    sourcePath: ETA_PDF,
    en: {
      title: 'National PKI Root/Sub-CA Compromise Drills, Emergency Key Rollover & Cross-Signing Continuity',
      question:
        'What happens to Nepal’s **e-GP tenders, company filings, and banking mTLS** if a licensed **Subordinate CA’s HSM signing key** suffers suspected compromise—or an algorithm breaks? Design the **Emergency CA Revocation, Cross-Signing, and Key Rollover Runbook**.',
      introduction:
        'PKI disaster drills are rarely tested until a leaked CA private key threatens silent trust collapse across the entire national digital economy.',
      sections: [
        [
          '1. Surgical Subordinate CA Revocation & Pre-Staged Warm-Standby CA',
          'Never embed end-entity trust straight under the Root CA; keep **offline OCC Root CA** protected while issuing via multiple **Intermediate/Sub-CAs**. Upon suspected Sub-CA compromise, OCC immediately publishes the revoked Sub-CA serial onto the **Root CRL/OCSP** and activates a pre-audited **warm-standby Sub-CA** (`fresh HSM key`)—isolating blast radius cleanly without burning Root trust.',
        ],
        [
          '2. Pre-Positioned Backup Roots & Automated ACME Rollover',
          'For planned or catastrophic **Root CA rotation**, pre-distribute next-generation **Backup Root Certificates** (`ECC/PQC`) months ahead inside OS/browser/app trust stores, execute **Cross-Signing bridges** during transition, preserve valid pre-compromise signatures via **RFC 3161 TSA timestamps**, and migrate endpoints rapidly using automated **ACME** renewal loops.',
        ],
      ],
      conclusion:
        'Intermediate isolation, warm-standby Sub-CAs, pre-distributed backup roots, and ACME automation ensure uninterrupted national PKI trust.',
    },
    ne: {
      title: 'राष्ट्रिय PKI Root/Sub-CA कुञ्जी जोखिम अभ्यास, आकस्मिक रोलओभर र Cross-Signing निरन्तरता',
      question:
        'नेपालको कुनै इजाजतप्राप्त **Sub-CA कुञ्जी** लिक भएको शङ्का भएमा ई–जीपी, कर र बैंकिङ ठप्प नपारिकन कसरी आकस्मिक सर्टिफिकेट खारेजी, **Warm-Standby Sub-CA** र **Cross-Signing रोलओभर** गरिन्छ ?',
      introduction:
        'विश्वासको मूल साँचो (Root/Sub-CA) जोखिममा पर्दा पूर्व–अभ्यास गरिएको आकस्मिक योजना नभए समग्र डिजिटल अर्थतन्त्र अवरुद्ध हुन्छ ।',
      sections: [
        [
          '१. अफलाइन OCC Root रक्षा र Warm-Standby Sub-CA',
          'सधैँ **अफलाइन Root CA** मुनि बहु–Sub-CA चलाइन्छ; एउटा Sub-CA शङ्कामा पर्नासाथ Root CRL/OCSP बाट त्यसलाई खारेज गरी पूर्व–प्रमाणित **Warm-Standby Sub-CA** बाट तुरुन्त नयाँ सर्टिफिकेट जारी गरिन्छ ।',
        ],
        [
          '२. पूर्व–वितरित जगेडा Root, TSA र ACME स्वचालन',
          'Root नै फेर्नुपर्दा महिनाौँअघि ब्राउजर/एपमा पठाइएको **Backup Root** सँग **Cross-Signing**, पुरानो वैध प्रमाण जोगाउन **RFC 3161 TSA** र छिटो नवीकरणका लागि **ACME** प्रयोग गरिन्छ ।',
        ],
      ],
      conclusion:
        'Warm-Standby Sub-CA, पूर्व–वितरित जगेडा Root र ACME स्वचालनले PKI सङ्कटमा समेत डिजिटल विश्वास अटल राख्छन् ।',
    },
    rubric: [
      ['Isolated offline OCC Root above revocable Sub-CAs paired with pre-audited warm-standby CAs', 'अफलाइन Root सुरक्षा, Sub-CA खारेजी र Warm-Standby प्रतिस्थापन लेखेको'],
      ['Included pre-distributed backup roots, Cross-Signing, TSA validity preservation, and ACME rollout', 'Backup Root, Cross-Signing, TSA र ACME छिटो नवीकरण लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5271',
    subject: 'Zero-Trust Billing Microsegmentation',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — East-West Microsegmentation & Zero Trust',
    sourcePath: NTC_PDF,
    en: {
      title: 'Zero-Trust East–West Microsegmentation Protecting Core Billing & HLR/UDM Against Lateral Movement',
      question:
        'Traditional telecom data centers rely on hard perimeter firewalls yet leave internal VLANs flat ("soft chewy inside"), letting one breached web portal pivot straight to **HLR/UDM** or **Oracle Billing**! Design **SPIFFE/mTLS + eBPF East-West Microsegmentation**.',
      introduction:
        'Most devastating telecom breaches spend weeks moving horizontally across unmonitored east-west server traffic inside trusted data-center zones.',
      sections: [
        [
          '1. Identity-Based Microsegmentation Beyond Brittle IP Firewalls',
          'IP-based VLAN ACLs break under dynamic Kubernetes autoscaling. Assign every microservice, billing job, and CNF a cryptographic **SPIFFE ID (`spiffe://ntc.prod/ns/billing/sa/ocs`)** attested automatically into short-lived X.509 **mTLS** certificates via SPIRE/Ambient Mesh—authenticating **exact workload identity** on every east-west packet.',
        ],
        [
          '2. Enforcing L7 East-West Allowlists & Honey-Tokens',
          'Apply **Cilium eBPF L4/L7 policies** locking **HLR/UDM and Billing DB ports strictly to explicit authorized callers and HTTP/gRPC methods** (e.g., Portal BFF may call `GET /balance`, *never* `POST /admin/bulk-export`). Place **decoy honeypot credentials/endpoints** inside core VLANs triggering instant SEV1 containment on any unauthorized lateral probe.',
        ],
      ],
      conclusion:
        'SPIFFE mTLS workload identities plus eBPF L7 allowlists turn flat core networks into compartmented Zero-Trust zones.',
    },
    ne: {
      title: 'कोर बिलिङ र HLR/UDM जोगाउने Zero-Trust East-West माइक्रोसेग्मेन्टेसन',
      question:
        'पेरिमिटर फायरवाल बलियो भए पनि भित्री डेटा सेन्टर VLAN समतल हुँदा एउटा वेब पोर्टल ह्याक हुनासाथ आक्रमणकारी **HLR/UDM** र बिलिङ डेटाबेससम्म पुग्छ । **SPIFFE/mTLS** र **eBPF L7 माइक्रोसेग्मेन्टेसन** डिजाइन गर्नुहोस् ।',
      introduction:
        'गम्भीर साइबर आक्रमणहरू भित्री सर्भरहरूबीचको खुला **East-West ट्राफिक** हुँदै मुख्य डेटाबेससम्म फैलिने गर्छन् ।',
      sections: [
        [
          '१. IP को सट्टा SPIFFE / mTLS कार्यभार पहिचान',
          'अस्थिर IP ACL को सट्टा प्रत्येक सेवालाई **SPIFFE ID** र अल्पकालीन **mTLS प्रमाणपत्र** दिएर प्रत्येक आन्तरिक अनुरोध क्रिप्टोग्राफिक रूपमा प्रमाणित गरिन्छ ।',
        ],
        [
          '२. eBPF L7 Allowlist र हनी–टोकन जाल',
          '**Cilium eBPF** बाट कुन सर्भिसले कुन `GET/POST` मात्र चलाउन पाउने भनी कडा L7 नीति लगाउँदै भित्री VLAN मा पार्श्व गतिविधि समात्न **नक्कली हनी–टोकन** राखिन्छ ।',
        ],
      ],
      conclusion:
        'SPIFFE mTLS र eBPF L7 नियमले भित्री डेटा सेन्टरमा पार्श्व घुसपैठ (Lateral Movement) पूर्णतः बन्द गर्छन् ।',
    },
    rubric: [
      ['Replaced fragile VLAN IP ACLs with cryptographic SPIFFE ID + short-lived mTLS identities', 'IP ACL को सट्टा SPIFFE ID र अल्पकालीन mTLS पहिचान लेखेको'],
      ['Enforced Cilium eBPF L7 method allowlists plus core honeytoken lateral-probe traps', 'Cilium eBPF L7 अनुमति सूची र हनी-टोकन अलार्म लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5272',
    subject: 'API Gateway Bot & DDoS Defense',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Edge WAF, JA4 Fingerprinting & Anti-Bot',
    sourcePath: NTC_PDF,
    en: {
      title: 'Telecom API Gateway Defense Against L7 Slowloris, JA4 Botnets & Credential Stuffing',
      question:
        'Automated credential-stuffing botnets test millions of leaked bank/email passwords against NTC self-care logins while L7 HTTP/2 Rapid-Reset floods starve API workers. Combine **TLS `JA4` fingerprinting**, **edge token-buckets**, and **device risk scoring** without frustrating real humans with endless CAPTCHAs.',
      introduction:
        'Modern bots mimic residential ISP IPs via compromised routers, bypassing simple IP blocklists cleanly.',
      sections: [
        [
          '1. L7 HTTP/2 Rapid-Reset & `JA4` TLS/HTTP Fingerprinting',
          'Mitigate HTTP/2 **Rapid-Reset (`CVE-2023-44487`)** by enforcing strict per-connection `MAX_CONCURRENT_STREAMS` and terminating clients resetting streams faster than thresholds at edge L7 reverse proxies (`Envoy/Cloudflare`). Use **JA4+ TLS ClientHello & HTTP/2 header-order fingerprinting** to catch Python/Go bots spoofing Chrome `User-Agent` headers instantly.',
        ],
        [
          '2. Invisible Bot Friction & Breach-Password Screening',
          'Against credential stuffing, run incoming passwords asynchronously via **k-anonymity SHA-1 prefix (`HaveIBeenPwned` style)** forcing resets on globally leaked passwords, pair **per-account sliding-window lockouts** with silent **Proof-of-Work / WebAuthn Passkeys**, and serve interactive CAPTCHAs solely on high-risk anomalies.',
        ],
      ],
      conclusion:
        'JA4 fingerprinting, HTTP/2 stream caps, and k-anonymity breached-password checks stop L7 botnets silently without degrading genuine UX.',
    },
    ne: {
      title: 'API गेटवे रक्षा: L7 HTTP/2 Rapid-Reset, `JA4` बोट फिङ्गरप्रिन्टिङ र Credential Stuffing',
      question:
        'बोटनेटले नक्कली क्रोम हेडर राखेर लाखौँ पासवर्ड परीक्षण गर्ने (**Credential Stuffing**) र **HTTP/2 Rapid-Reset DDoS** बाट गेटवे जोगाउन **JA4 फिङ्गरप्रिन्टिङ** र **k-Anonymity पासवर्ड जाँच** कसरी प्रयोग गरिन्छ ?',
      introduction:
        'संक्रमित घरका राउटरबाट आउने बोट ट्राफिक सामान्य IP ब्लकलिस्ट छल्न सफल हुने हुँदा प्रोटोकल स्तरको पहिचान चाहिन्छ ।',
      sections: [
        [
          '१. HTTP/2 Rapid-Reset सीमा र `JA4` फिङ्गरप्रिन्ट',
          'एज प्रोक्सीमा `MAX_CONCURRENT_STREAMS` र छिटो रिसेट दर रोकिन्छ, भने **`JA4` TLS हेडर फिङ्गरप्रिन्ट** बाट क्रोम बनेर आउने Python/Go बोट तुरुन्त चिनिन्छन् ।',
        ],
        [
          '२. अदृश्य घर्षण र k-Anonymity चुहिएको पासवर्ड जाँच',
          'ग्राहकलाई सताउने CAPTCHA कम गरी **k-Anonymity ह्यास प्रिफिक्स** बाट पहिल्यै लिक भएका पासवर्ड रोक्ने, प्रति–खाता सीमा र **Passkey** प्रयोग गरिन्छ ।',
        ],
      ],
      conclusion:
        'JA4 पहिचान र पासवर्ड–लिक परीक्षणले वास्तविक ग्राहकलाई दुःख नदिई L7 बोट र DDoS आक्रमण निष्क्रिय पार्छन् ।',
    },
    rubric: [
      ['Defended against HTTP/2 Rapid-Reset stream caps and Python/Go bots via JA4 fingerprinting', 'HTTP/2 Rapid-Reset सीमा र JA4 बोट पहिचान लेखेको'],
      ['Prevented credential stuffing via k-anonymity leaked-password checks and selective challenges', 'Credential Stuffing रोक्न k-anonymity जाँच र प्रति-खाता सुरक्षा लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5273',
    subject: 'International Bandwidth SLA Engineering',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Carrier Diversity & Availability Math',
    sourcePath: NTC_PDF,
    en: {
      title: 'Modeling Optical Submarine Landing Diversity, Series-Parallel Availability Math & Penalty SLAs',
      question:
        'Compute end-to-end annual availability for a Kathmandu-to-Singapore optical circuit crossing terrestrial Nepal (`99.8%`), cross-border India (`99.5%`), and one submarine cable (`99.9%`)—and prove mathematically why adding a **physically disjoint second path** elevates availability to carrier-grade `99.999%`.',
      introduction:
        'Buying expensive submarine SLAs achieves little if un-redundant terrestrial feeder segments drop overall end-to-end availability below 99.3%.',
      sections: [
        [
          '1. Series Path Vulnerability Calculation',
          'For independent components in **series**, total availability multiplies: $A_{\\text{series}} = 0.998 \\times 0.995 \\times 0.999 \\approx 0.99201$ (**99.20%**) — translating to **~70 hours (`nearly 3 full days!`) of catastrophic annual national downtime**!',
        ],
        [
          '2. Disjoint Parallel Diversity & Commercial SLA Enforcement',
          'Adding one **SRLG-disjoint parallel path** ($A_1 = 0.992, A_2 = 0.992$) cuts joint failure probability to $(1 - A_1)(1 - A_2) = 0.008 \\times 0.008 = 0.000064$, boosting parallel availability to **$A_{\\text{parallel}} = 99.9936\\%$ (~33 mins/yr)**—and adding a third northern/Bangladesh route hits **99.9999%**. Contracts must ban *force-majeure* loopholes on routine highway cuts and mandate **automated pro-rata SLA invoice credits**.',
        ],
      ],
      conclusion:
        'Series links multiply downtime painfully, whereas physically disjoint parallel international corridors deliver exponential five-nines national resilience.',
    },
    ne: {
      title: 'अन्तर्राष्ट्रिय अप्टिकल ट्रान्जिटको Series-Parallel उपलब्धता गणित र SLA मोडेलिङ',
      question:
        'काठमाडौँ–सिङ्गापुर एकल मार्ग (नेपाल ९९.८%, भारत ९९.५%, सबमेरिन ९९.९%) को कुल वार्षिक उपलब्धता गणना गर्नुहोस् र **SRLG–पृथक् दोस्रो समानान्तर मार्ग** ले ९९.९९%+ कसरी पुर्‍याउँछ भनी गणितीय प्रमाण देखाउनुहोस् ।',
      introduction:
        'एउटा खण्ड मात्र कमजोर हुँदा शृङ्खलाबद्ध (Series) प्रणालीको समग्र अपटाइम सबैभन्दा कमजोर कडीभन्दा पनि तल खस्छ ।',
      sections: [
        [
          '१. एकल शृङ्खलाबद्ध मार्गको कमजोरी (७० घण्टा आउटेज)',
          'Series गुणन $A = 0.998 \\times 0.995 \\times 0.999 \\approx \\mathbf{99.20\\%}$ मात्र हुन्छ, जसको अर्थ वर्षमा **~७० घण्टा पूरै देशको इन्टरनेट अवरुद्ध** हुनु हो ।',
        ],
        [
          '२. SRLG–पृथक् समानान्तर मार्ग र SLA जरिवाना',
          'दुई अलग मार्ग ($A_1=0.992, A_2=0.992$) जोड्दा संयुक्त विफलता $0.008 \\times 0.008$ भई उपलब्धता **९९.९९३६% (~३३ मिनेट/वर्ष)** पुग्छ र तेस्रो मार्गले ९९.९९९%+ दिन्छ; साथै ठेक्कामा स्वचालित SLA कट्टी सर्त राख्नुपर्छ ।',
        ],
      ],
      conclusion:
        'भौतिक रूपमा अलग समानान्तर करिडोर र कडा SLA ले नेपालको अन्तर्राष्ट्रिय लिङ्कलाई फाइभ–नाइन्स स्तरमा पुर्‍याउँछन् ।',
    },
    rubric: [
      ['Computed series multiplication 0.998*0.995*0.999 = 99.20% (~70 hrs annual downtime)', 'Series उपलब्धता ९९.२०% (~७० घण्टा डाउनटाइम) सही गणना गरेको'],
      ['Proved parallel disjoint 1-(1-A1)(1-A2) = 99.9936% jump and enforced SRLG/SLA credits', 'समानान्तर विविधताबाट ९९.९९३६% छलाङ र SRLG/SLA सर्त लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5274',
    subject: 'Smart Grid AMI & Massive IoT Surge',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — NB-IoT Massive MTC & Utility Smart Metering',
    sourcePath: NTC_PDF,
    en: {
      title: 'Handling NEA Smart-Grid AMI NB-IoT Midnight Metering Surges & Power-Outage "Last Gasp" Storms',
      question:
        'If 1 million **NEA Smart Electric Meters** on NTC’s **NB-IoT / LTE-M** network transmit daily readings at exactly `00:00:00`—or fire simultaneous **"Last Gasp" power-outage alerts** during transformer trips—RACH channels collapse! Design surge-smoothing and **NIDD (Non-IP Data Delivery)** optimizations.',
      introduction:
        'Naive synchronized cron schedules on utility meters create periodic artificial DDoS storms across cellular control planes.',
      sections: [
        [
          '1. Randomized Reporting Jitter & eDRX / PSM Power Tuning',
          'Forbid synchronized `:00` midnight cron ticks in meter firmware! Enforce **deterministic hash-based randomized stagger windows** (e.g., `meter_id % 3600s` spreading 1M reads smoothly across an hour) paired with **PSM (Power Saving Mode)** and **eDRX** so stationary meters stay attached without repetitive attach signaling.',
        ],
        [
          '2. Surviving Transformer "Last Gasp" Outage Bursts via NIDD',
          'When a feeder trips and 5,000 meters fire capacitor-powered outage alerts within 2 seconds, reduce air-interface framing overhead by replacing heavy IP/TLS stacks with **3GPP Non-IP Data Delivery (NIDD over `SCEF/NEF`)** + **Early Data Transmission (EDT)** sending payloads inside `Msg3`, backed by **Extended Access Barring (EAB)** jitter priorities so outage notifications drain smoothly without blocking VoLTE emergency calls.',
        ],
      ],
      conclusion:
        'Hash-staggered reporting, EDT/NIDD lightweight payloads, and EAB pacing let NTC’s cellular network host millions of NEA smart meters reliably.',
    },
    ne: {
      title: 'NEA स्मार्ट मिटर NB-IoT मध्यरात्रि चाप र पावर कटौती "Last Gasp" आँधी नियन्त्रण',
      question:
        '१० लाख **विद्युत् स्मार्ट मिटर** ले ठीक राति १२:०० बजे वा ट्रान्सफर्मर ट्रिप हुँदा एकैसाथ **"Last Gasp"** सिग्नल पठाउँदा RACH च्यानल क्र्यास हुन्छ । स्ट्यागर विन्डो र **NIDD/EDT** समाधान लेख्नुहोस् ।',
      introduction:
        'लाखौँ IoT मिटरको घडी एउटै सेकेन्डमा सिङ्क हुँदा सेलुलर कन्ट्रोल प्लेनमा कृत्रिम DDoS आँधी उत्पन्न हुन्छ ।',
      sections: [
        [
          '१. ह्यास–आधारित अनियमित विन्डो र PSM/eDRX',
          'फर्मवेयरमा ठीक १२:०० निषेध गरी `meter_id % ३६००s` बाट एक घण्टाभरि बराबर बाँड्ने र **PSM/eDRX** प्रयोग गरी बारम्बार अट्याच सिग्नलिङ हटाउनुपर्छ ।',
        ],
        [
          '२. "Last Gasp" आँधीमा NIDD, EDT र EAB',
          'पावर जानेबित्तिकै भारी IP/TLS को सट्टा सानो **3GPP Non-IP Data Delivery (NIDD/NEF)**, **EDT** र **Extended Access Barring (EAB)** बाट आकस्मिक भ्वाइस कल नरोकी हजारौँ अलर्ट सुरक्षित पठाइन्छ ।',
        ],
      ],
      conclusion:
        'ह्यास स्ट्यागरिङ, NIDD/EDT र EAB ले लाखौँ स्मार्ट मिटरको डेटा बिना RACH अवरोध सञ्जालमा पचाउँछन् ।',
    },
    rubric: [
      ['Replaced synchronized 00:00 crons with deterministic meter-ID hash stagger + PSM/eDRX', '१२:०० सिङ्क हटाएर ह्यास स्ट्यागर र PSM/eDRX लेखेको'],
      ['Applied 3GPP NIDD/NEF, EDT, and EAB throttling to survive simultaneous Last-Gasp power trips', 'Last Gasp आँधीमा NIDD, EDT र EAB सुरक्षा स्पष्ट पारेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5275',
    subject: 'Edge Caching & CDN Integrity',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Edge CDN Security & Cache Poisoning',
    sourcePath: NTC_PDF,
    en: {
      title: 'ISP Edge CDN Cache Poisoning & Request-Smuggling Recovery Across Multi-Tenant Reverse Proxies',
      question:
        'Explain how attackers abuse **unkeyed HTTP headers** (`X-Forwarded-Host`, `Vary` mismatches) or **HTTP/1.1 `CL.TE` request smuggling** to poison a national ISP CDN cache—serving XSS malware to every Nepali visitor—and implement structural cache-key hardening.',
      introduction:
        'One poisoned cached response at an edge ISP PoP infects tens of thousands of innocent subscribers instantaneously without ever breaching the origin server.',
      sections: [
        [
          '1. Unkeyed Header Poisoning & HTTP Request Smuggling',
          'If a web portal generates redirect links using `X-Forwarded-Host` while the CDN excludes that header from its **Cache Key (`scheme + host + path`)**, an attacker requests `/home` once with `X-Forwarded-Host: evil.com` and poisons the shared CDN entry for all users! Similarly, **HTTP/1.1 `Content-Length` vs `Transfer-Encoding` (`CL.TE`)** parser discrepancies between edge proxies and backends smuggle secondary requests straight into other users’ cache slots.',
        ],
        [
          '2. Hardened Cache Keys & End-to-End HTTP/2 Normalization',
          'Strip or strictly overwrite untrusted forwarding headers at the outer edge, enforce **immutable strict `Cache-Key` inclusion** (or `Vary` discipline), ban mixed `CL+TE` requests (`RFC 9112` strict rejection), use **HTTP/2/3 cleanly end-to-end** to upstream origins, and provide **instant tag-based CDN purge APIs** (`Surrogate-Key`).',
        ],
      ],
      conclusion:
        'Stripping unkeyed headers, strict RFC 9112 parsing, and end-to-end HTTP/2 immunize edge CDNs against mass cache-poisoning compromises.',
    },
    ne: {
      title: 'ISP एज CDN मा Cache Poisoning र HTTP Request Smuggling पहिचान तथा पुनरुत्थान',
      question:
        'आक्रमणकारीले **Unkeyed Header (`X-Forwarded-Host`)** र **HTTP/1.1 `CL.TE` Smuggling** बाट ISP को CDN क्यास विषालु बनाएर सबै ग्राहकलाई XSS मालवेयर कसरी पठाउँछ ? क्यास–की रक्षा लेख्नुहोस् ।',
      introduction:
        'मुख्य सर्भर नफोडीकनै एज CDN मा एउटा खराब प्रतिलिपि क्यास हुँदा हजारौँ प्रयोगकर्ता तत्काल प्रभावित हुन्छन् ।',
      sections: [
        [
          '१. Unkeyed हेडर र `CL.TE` Request Smuggling',
          'CDN Cache Key मा नपरेको `X-Forwarded-Host: evil.com` बाट ब्याकएन्डले लिङ्क बनाएमा सबैलाई खराब पेज क्यास हुन्छ, भने `Content-Length`/`Transfer-Encoding` को अस्पष्टताले **Request Smuggling** गराउँछ ।',
        ],
        [
          '२. कडा Cache-Key र अन्त–देखि–अन्त HTTP/2',
          'एज प्रोक्सीमै शङ्कास्पद हेडर मेटाउने, दोहोरो `CL+TE` कडाइका साथ अस्वीकार गर्ने, ब्याकएन्डसम्म शुद्ध **HTTP/2** चलाउने र तत्काल **`Surrogate-Key` Purge API** राखिन्छ ।',
        ],
      ],
      conclusion:
        'हेडर सफाइ, RFC ९११२ कडाइ र अन्त–देखि–अन्त HTTP/2 ले एज CDN क्यास पोइजनिङ रोक्छन् ।',
    },
    rubric: [
      ['Explained unkeyed header poisoning (X-Forwarded-Host) and CL.TE request smuggling mechanics', 'Unkeyed हेडर र CL.TE Request Smuggling कसरी हुन्छ भनी लेखेको'],
      ['Mandated edge header stripping, strict RFC 9112 parser rejection, HTTP/2 origins, and tag purge', 'हेडर सफाइ, RFC 9112 अस्वीकृति, HTTP/2 र Surrogate-Key Purge लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5276',
    subject: 'Data Anonymization & Re-Identification Attacks',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Telco Mobility Data Privacy & Linkage Risks',
    sourcePath: NTC_PDF,
    en: {
      title: 'Mobility CDR Dataset Re-Identification Risks: Why Naive Masking Fails & Spatio-Temporal Privacy Math',
      question:
        'A carrier removes subscriber names and replaces phone numbers with random SHA-256 IDs before sharing Kathmandu mobility datasets for urban transport planning—yet researchers re-identify **95% of citizens from just 4 hourly tower pings**! Explain **uniqueness linkage attacks** and **differential-privacy spatio-temporal aggregation**.',
      introduction:
        'Human home-work-evening commute traces are almost as biometric as fingerprints, rendering naive pseudonymization dangerously broken.',
      sections: [
        [
          '1. Why Pseudonymized CDR Mobility Trails Fail ($k$-Anonymity Collapse)',
          'Replacing `9841...` with `user_8842` leaves the **spatio-temporal sequence `(tower_home_2am, tower_office_11am, tower_cafe_6pm)`** intact. Just **4 spatio-temporal points uniquely fingerprint ~95% of mobile users**, enabling trivial linkage attacks from public social-media check-ins or workplace addresses—breaking **Privacy Act 2075** confidentiality.',
        ],
        [
          '2. Safe Aggregate Grids, $k$-Suppression & $\\epsilon$-DP Noise',
          'Never release individual trajectory rows! Publish **aggregated Origin-Destination (OD) flow matrices** over coarse spatial grids (`>= 500m H3 hexagons`) and hourly bins, **suppressing sparse cells (`k < 20` minimum users)** and injecting **calibrated Laplace/Gaussian $(\\epsilon, \\delta)$-Differential Privacy noise** before external sharing.',
        ],
      ],
      conclusion:
        'Publishing $k$-thresholded aggregated H3 Origin-Destination grids with Differential Privacy enables urban planning without leaking citizen identities.',
    },
    ne: {
      title: 'टेलिकम CDR डेटाबेसमा नाम/नम्बर हटाउँदा पनि हुने Re-Identification जोखिम र सुरक्षित एग्रिगेसन',
      question:
        'सहरी यातायात अध्ययनका लागि नम्बरको सट्टा SHA-256 ID राख्दा पनि केवल **४ टावर लोकेसनबाट ९५% नागरिक कसरी पहिचान** हुन्छन् ? सुरक्षित **H3 ग्रिड**, **$k$-दमन** र **Differential Privacy** लेख्नुहोस् ।',
      introduction:
        'मानिसको घर–कार्यालय–साँझको आवतजावत ढाँचा औँठाछापजस्तै अद्वितीय हुने हुँदा साधारण छद्मनाम (Pseudonymization) असुरक्षित हुन्छ ।',
      sections: [
        [
          '१. ४–विन्दु स्थानिक–समय लिङ्केज विफलता',
          '`user_8842` नाम फेरे पनि बिहान २ बजेको घर टावर र ११ बजेको अफिस टावरजस्ता ४ विन्दुले ९५% व्यक्तिलाई सार्वजनिक जानकारीसँग जोडेर तुरुन्त चिनाउँछन् ।',
        ],
        [
          '२. H3 एग्रिगेसन, $k \\ge 20$ दमन र $\\epsilon$-DP',
          'व्यक्तिगत यात्रा पङ्क्ति कहिल्यै नबाँडी कम्तीमा **५०० मिटर H3 हेक्सागन** मा समेट्ने, **$k < २०$ कम जनसङ्ख्या भएका कोठा दबाउने** र **Differential Privacy न्वाइज** मिसाएर मात्र कुल प्रवाह तालिका दिनुपर्छ ।',
        ],
      ],
      conclusion:
        'थ्रेसहोल्ड–सुरक्षित सामूहिक H3 म्याट्रिक्स र $\\epsilon$-DP ले गोपनीयता नबिगारी यातायात र विपद् योजना सघाउँछन् ।',
    },
    rubric: [
      ['Proved 4-point home/work mobility trajectory uniqueness breaking SHA-256 pseudonymization', '४-विन्दु आवतजावतबाट छद्मनाम तोडिने Re-Identification जोखिम लेखेको'],
      ['Mandated >=500m H3 OD aggregation, k>=20 sparse suppression, and epsilon-DP noise', 'H3 एग्रिगेसन, k>=20 दमन र Differential Privacy न्वाइज लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5277',
    subject: 'Precision Packet Timestamping & SmartNICs',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Hardware Timestamping & PTP/SmartNIC Offload',
    sourcePath: NTC_PDF,
    en: {
      title: 'Hardware NIC / FPGA SmartNIC Packet Timestamping Accuracy for 5G O-RAN & Fintech SLA Telemetry',
      question:
        'Why do Linux kernel software `gettimeofday()` timestamps introduce hundreds of microseconds of jitter when auditing **5G O-RAN fronthaul (`< 130 µs`)** or financial exchange latency—and how do **NIC MAC hardware timestamping (`SO_TIMESTAMPING`)** and **FPGA SmartNICs** achieve nanosecond precision?',
      introduction:
        'Software timestamps record when an OS thread *noticed* a packet after DMA, IRQ coalescing, and scheduler wakeup—long after wire arrival.',
      sections: [
        [
          '1. Sources of Software Timestamp Error (`10–500 µs`)',
          'Between photon arrival at the SFP transceiver and user-space `recvmsg()`, frames sit inside NIC RX rings waiting for NAPI coalescing timers, PCIe DMA bursts, and kernel/user context switches—smearing true inter-packet gaps (`IPDV`) unpredictably under load.',
        ],
        [
          '2. PHY/MAC Hardware PHC Timestamping & FPGA Capture',
          'Telecom NICs embed an on-board **PTP Hardware Clock (`PHC`)** synced straight to GPS/1588v2 boundary clocks. The **MAC/PHY stamps exact arrival/departure nanoseconds right at the MII/SFP serialization boundary** (`SO_TIMESTAMPING` `RX_HARDWARE` via auxiliary `cmsg`), achieving **`< 5–20 ns` precision**. Dedicated **FPGA SmartNIC capture cards** apply zero-drop optical taps with deterministic nanosecond wire-time headers.',
        ],
      ],
      conclusion:
        'MAC-boundary PTP Hardware Clocks (`PHC`) and FPGA SmartNICs eliminate OS scheduling jitter for true nanosecond SLA verification.',
    },
    ne: {
      title: '5G O-RAN र फिनटेक SLA का लागि FPGA SmartNIC र हार्डवेयर प्याकेट टाइमस्ट्याम्पिङ शुद्धता',
      question:
        'कर्नेल सफ्टवेयर `gettimeofday()` टाइमस्ट्याम्पले माइक्रोसेकेन्ड जिटर किन दिन्छ ? **NIC MAC हार्डवेयर घडी (`PHC` / `SO_TIMESTAMPING`)** र **FPGA SmartNIC** ले नानोसेकेन्ड शुद्धता कसरी प्राप्त गर्छन् ?',
      introduction:
        'प्याकेट तारमा पुगेको समय र अपरेटिङ सिस्टमको थ्रेडले पढेको समयबीच DMA र इन्टरप्ट कोलेसिङले ठूलो अन्तर पार्छ ।',
      sections: [
        [
          '१. सफ्टवेयर टाइमस्ट्याम्पको `१०–५०० µs` त्रुटि',
          'NAPI पोलिङ, PCIe DMA र थ्रेड सेड्युलिङको ढिलाइपछि सफ्टवेयर घडी चल्ने हुँदा वास्तविक तारको जिटर नाप्न असफल हुन्छ ।',
        ],
        [
          '२. PHY/MAC हार्डवेयर `PHC` र FPGA SmartNIC',
          'GNSS/1588v2 मा सिङ्क भएको **PTP Hardware Clock (PHC)** ले SFP/MAC सीमामै नानोसेकेन्ड छाप (`SO_TIMESTAMPING`) लगाउँछ र **FPGA SmartNIC** ले प्याकेट नगुमाई `< ५–२० ns` शुद्धता दिन्छ ।',
        ],
      ],
      conclusion:
        'MAC-स्तरीय PHC र FPGA SmartNIC ले OS जिटर हटाएर सटिक नानोसेकेन्ड SLA प्रमाणीकरण दिन्छन् ।',
    },
    rubric: [
      ['Diagnosed NAPI coalescing, PCIe DMA, and scheduler delays ruining software timestamps', 'NAPI, DMA र सेड्युलिङले सफ्टवेयर टाइमस्ट्याम्प बिगार्ने कारण लेखेको'],
      ['Explained NIC MAC-boundary PHC SO_TIMESTAMPING and FPGA taps reaching <5-20ns precision', 'PHC हार्डवेयर घडी, SO_TIMESTAMPING र FPGA SmartNIC शुद्धता लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5278',
    subject: 'Telco Cloud CNF vs VNF Operations',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Carrier Cloud-Native Network Functions (CNFs)',
    sourcePath: NTC_PDF,
    en: {
      title: 'Containerized CNFs vs Legacy VM-Based VNFs: State Externalization, Failover Benchmarks & Multus Networking',
      question:
        'Why did lifting old monolithic **VM-based VNFs** blindly into Docker containers ("VM-in-a-Pod") deliver *worse* telco reliability than bare VMs—and what defines a true **Cloud-Native Network Function (CNF)** using **Multus CNI** and **externalized state**?',
      introduction:
        'Wrapping an entire stateful 20 GB Linux OS with systemd inside one Pod ignores Kubernetes’ ephemeral immutable scheduling model.',
      sections: [
        [
          '1. Anti-Pattern: Stateful "Pet" VNF Wrapped in a Container',
          'Legacy VNFs bind state (`active calls`, `GTP tunnels`) inside local VM RAM/disk with 5-minute boot times and active-standby `Keepalived` pairs. Simply stuffing them into containers loses VM kernel isolation while inheriting slow failover (`30–120s`) whenever K8s reschedules Pods.',
        ],
        [
          '2. True CNF Architecture: Stateless Workers + Multus SR-IOV',
          'A genuine **5G CNF** decomposes monoliths into lightweight stateless worker Pods externalizing session state into distributed **Redis/UDSF/Aerospike** pools (`< 2s` automatic scale-out and instant Pod crash recovery!). Because standard Kubernetes `eth0` breaks telco multi-plane SCTP/GTP isolation, CNFs attach **`Multus CNI`** secondary interfaces (`SR-IOV` / `DPDK` user-plane + isolated `OAM` + `NGAP` planes).',
        ],
      ],
      conclusion:
        'Externalizing session state and attaching Multus SR-IOV dataplanes unlock sub-second resilience impossible in VM-in-a-Pod anti-patterns.',
    },
    ne: {
      title: 'टेलिकम क्लाउडमा वास्तविक CNF बनाम पुरानो VNF: स्टेट पृथकीकरण, फेलओभर र Multus CNI',
      question:
        'पुरानो मोनोलिथिक VNF लाई सिधै कन्टेनरमा राख्दा ("VM-in-a-Pod") किन झन् खराब नतिजा आउँछ ? **स्टेट बाहिर सार्ने (UDSF)** र **Multus SR-IOV** सहितको वास्तविक **CNF** संरचना लेख्नुहोस् ।',
      introduction:
        'कुबर्नेटिजको क्षणिक पड मोडेलमा ५ मिनेटमा बुट हुने र स्थानीय मेमोरीमा सेसन राख्ने पुरानो सफ्टवेयर फिट हुँदैन ।',
      sections: [
        [
          '१. "VM-in-a-Pod" गलत अभ्यासको विफलता',
          'स्थानीय RAM मै सेसन राख्ने पुरानो VNF कन्टेनरमा रिस्टार्ट हुँदा सक्रिय कल टुट्छ र फेलओभरमा ३०–१२० सेकेन्ड लाग्छ ।',
        ],
        [
          '२. वास्तविक CNF: स्टेटलेस पड र `Multus CNI`',
          'वास्तविक ५जी **CNF** ले सेसन स्टेटलाई बाहिरी **UDSF/Redis** मा राखेर पड क्र्यासमा `< २s` मै पुन:सञ्चालन गर्छ र **`Multus CNI` (`SR-IOV`/`DPDK`)** बाट अलग कन्ट्रोल र युजर–प्लेन इन्टरफेस जोड्छ ।',
        ],
      ],
      conclusion:
        'बाह्य स्टेट भण्डारण र Multus SR-IOV ले ५जी कोरमा द्रुत फेलओभर र इलास्टिक स्केलिङ दिन्छन् ।',
    },
    rubric: [
      ['Exposed VM-in-a-Pod local-state lockup and slow 30-120s K8s failover failure modes', 'VM-in-a-Pod को स्थानीय स्टेट र ढिलो फेलओभर कमजोरी देखाएको'],
      ['Designed stateless decomposed CNF workers with external UDSF state and Multus SR-IOV planes', 'स्टेटलेस CNF, बाह्य UDSF र Multus SR-IOV बहु-नेटवर्क लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5279',
    subject: 'GitOps Drift Remediation',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — GitOps Declarative Infrastructure & Auditability',
    sourcePath: NTC_PDF,
    en: {
      title: 'Automated Compliance Drift Detection & Self-Healing Remediation via GitOps (ArgoCD / Crossplane)',
      question:
        'A stressed NOC engineer manually runs `kubectl edit` or modifies a production firewall rule at 3 AM—leaving undocumented "snowflake drift" that breaks DR failovers months later! Design **ArgoCD / Crossplane declarative GitOps** drift reconciliation.',
      introduction:
        'Imperative manual CLI fixes solve tonight’s fire while silently planting tomorrow’s un-reproducible outage.',
      sections: [
        [
          '1. Pull-Based GitOps Reconciliation Loops',
          'Unlike push-based CI scripts that fire and forget, **pull-based GitOps controllers (`ArgoCD`, `Flux`, `Crossplane`)** run continuous reconciliation inside the cluster—comparing live K8s/cloud API state every 60–180 seconds against cryptographic **signed Git manifests**.',
        ],
        [
          '2. Self-Healing Drift Auto-Revert & Break-Glass Audits',
          'Enable `selfHeal: true` so unauthorized `kubectl edit` security-group weakenings get **reverted automatically within 3 minutes** while emitting a Slack/SIEM drift alert! During rare emergencies requiring hotfixes, grant time-boxed **Break-Glass exceptions** (pausing auto-sync briefly with mandatory post-incident PR backporting within 4 hours so Git remains the eternal **Single Source of Truth**).',
        ],
      ],
      conclusion:
        'Pull-based GitOps auto-healing with time-boxed break-glass policies guarantees bit-identical reproducibility across primary and DR clusters.',
    },
    ne: {
      title: 'GitOps (ArgoCD / Crossplane) मार्फत स्वचालित कन्फिग Drift पहिचान र आत्म–सुधार',
      question:
        'राति आपत्कालीन अवस्थामा म्यानुअल `kubectl edit` गर्दा उत्पन्न हुने अदृश्य **Configuration Drift** ले पछि DR फेलओभर किन भाँड्छ ? **ArgoCD/Crossplane** को स्वचालित पुनर्मिलान डिजाइन गर्नुहोस् ।',
      introduction:
        'गिट रिपोजिटरीबाहिर गरिएका म्यानुअल परिवर्तनले प्राथमिक र जगेडा क्लस्टरबीच खतरनाक असमानता सिर्जना गर्छन् ।',
      sections: [
        [
          '१. Pull-Based निरन्तर मिलान लुप',
          '**ArgoCD/Crossplane** एजेन्टले प्रत्येक १–३ मिनेटमा लाइभ क्लस्टर र गिटमा रहेको हस्ताक्षरित म्यानिफेस्ट निरन्तर भिडाएर **Drift** तुरुन्त पत्ता लगाउँछन् ।',
        ],
        [
          '२. `selfHeal: true` र Break-Glass नियम',
          '`selfHeal` बाट अनधिकृत परिवर्तन ३ मिनेटमै स्वतः उल्टिन्छन् र SIEM अलार्म बज्छ; अति आकस्मिक हस्तक्षेपमा सीमित समयको **Break-Glass** पछि ४ घण्टाभित्र Git PR अनिवार्य गरिन्छ ।',
        ],
      ],
      conclusion:
        'GitOps आत्म–सुधारले प्राथमिक र DR प्रणालीलाई सधैँ एकरूप र अडिट–योग्य राख्छ ।',
    },
    rubric: [
      ['Explained continuous pull-based reconciliation comparing live cluster state to signed Git', 'Pull-based निरन्तर मिलान र म्यानुअल Drift पहिचान लेखेको'],
      ['Configured selfHeal auto-reversion, SIEM drift alerting, and time-boxed Break-Glass PR rules', 'selfHeal स्वचालित सुधार, अलार्म र Break-Glass नियम लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5280',
    subject: 'Circular Telecom E-Waste & Sunset Lifecycle',
    marks: 5,
    sourceTitle: 'Environment Protection Act 2076 & Telecom Legacy Sunset Policy',
    sourcePath: NTC_PDF,
    en: {
      title: 'Green Circular E-Waste Lifecycle for Obsolete 2G/3G Basebands, Lead-Acid Banks & ONTs in Nepal',
      question:
        'As NTC sunsets aging 2G/3G BTS cabinets, lead-acid battery banks, and millions of old ADSL/GPON CPE routers, thousands of tons of toxic **lead, cadmium, lithium, and brominated PCBs** accumulate in regional stores. Design a compliant **Circular E-Waste & Extended Producer Responsibility (EPR)** pipeline.',
      introduction:
        'Auctioning hazardous telecom electronics blindly to informal scrap yards pollutes Nepali rivers and leaks recoverable copper, gold, and rare earths.',
      sections: [
        [
          '1. Data Sanitization & Segregated Hazmat Reverse Logistics',
          'Before any decommissioning leaves a tower or exchange, wipe NVRAM/flash configurations (**NIST SP 800-88 Media Sanitization**) so Wi-Fi credentials or routing topologies never leak on grey markets. Segregate swollen **LiFePO4/VRLA batteries** cleanly in acid-proof pallets from telecom PCB racks and fiber scrap.',
        ],
        [
          '2. EPR Tender Mandates & Certified Closed-Loop Smelting',
          'Embed mandatory **OEM Take-Back / Extended Producer Responsibility (EPR)** clauses inside new 5G RAN and XGS-PON tenders, and require licensed e-waste recyclers (under Nepal’s **Environment Protection Act 2076**) to submit **verified Destruction & Heavy-Metal Recovery Certificates** (`copper/gold/lead smelting`) prior to asset write-off (`Jinsi Minha`).',
        ],
      ],
      conclusion:
        'NIST data wiping, segregated battery reverse logistics, and EPR smelter certification turn legacy network sunsets into safe circular sustainability.',
    },
    ne: {
      title: 'पुराना 2G/3G उपकरण, ब्याट्री र राउटरको हरित चक्रीय ई–फोहोर (Circular E-Waste) व्यवस्थापन',
      question:
        '२जी/३जी प्रविधि र पुराना राउटर/ब्याट्री विस्थापन हुँदा निस्कने विषाक्त लिड, लिथियम र सर्किट बोर्ड खुला कबाडीमा बेच्दा नदी प्रदूषण र डेटा सुरक्षा जोखिम हुन्छ । **NIST वाइप**, **EPR** र सुरक्षित ई–फोहोर नीति बनाउनुहोस् ।',
      introduction:
        'टेलिकम उपकरणको विस्थापनमा विषाक्त रसायन व्यवस्थापन र बहुमूल्य धातु पुनःप्राप्ति दुवै कानुनी रूपमा व्यवस्थित हुनुपर्छ ।',
      sections: [
        [
          '१. NIST 800-88 डेटा सफाइ र विषाक्त वर्गीकरण',
          'जिन्सी लिलामी वा विसर्जनअघि नै राउटर/कार्डको मेमोरी **NIST 800-88** अनुसार सफा गरी ब्याट्री (लिड/लिथियम) र PCB अलग–अलग सुरक्षित ढुवानी गर्नुपर्छ ।',
        ],
        [
          '२. EPR सर्त र प्रमाणित प्रशोधन प्रमाणपत्र',
          'नयाँ ५जी/FTTH बोलपत्रमै **Extended Producer Responsibility (EPR)** फिर्ती सर्त राखी इजाजतप्राप्त प्रशोधनकर्ताको प्रमाणपत्रपछि मात्र जिन्सी मिनाहा गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'डेटा वाइपिङ, सुरक्षित भण्डारण र EPR प्रशोधनले टेलिकम विस्थापनलाई वातावरण–मैत्री चक्रीय प्रणालीमा बदल्छन् ।',
    },
    rubric: [
      ['Required NIST 800-88 flash sanitization and segregated battery/PCB reverse logistics', 'NIST 800-88 डेटा वाइपिङ र ब्याट्री/PCB सुरक्षित वर्गीकरण लेखेको'],
      ['Embedded OEM EPR take-back clauses and licensed smelter certificates before Jinsi write-off', 'EPR बोलपत्र सर्त र प्रमाणित प्रशोधन प्रमाणपत्र जोडेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5281',
    questionType: 'Case Study',
    subject: 'Case Study: Core SS7/Diameter Privacy Incident',
    marks: 10,
    sourceTitle: 'NTC Level 7 Syllabus — Signaling Security & Privacy Act 2075',
    sourcePath: NTC_PDF,
    en: {
      title: 'Case Study: Active Foreign SS7/Diameter Location-Tracking Exploit Targeting High-Profile Nepali Subscribers',
      question:
        'Your NOC signaling anomaly probe flags thousands of suspicious foreign **SS7 MAP `ATI` / `SRI-for-SM`** and **Diameter `S6a IDR`** queries originating from a small Caribbean telecom operator probing the live cell-tower coordinates of 45 senior Nepali officials and bankers—while a foreign intelligence-linked carrier demands keeping the trunk open under international roaming treaties. Resolve the incident end-to-end.',
      introduction:
        'This incident tests immediate threat containment on legacy SS7/Diameter interconnects alongside legal Privacy Act 2075 reporting and long-term architectural fixes.',
      sections: [
        [
          '1. Immediate 15-Minute Containment & Evidence Preservation',
          '**Preserve PCAP Evidence First**: Capture full SS7/SCCP/TCAP and Diameter AVP PCAP traces (`Global Title + Origin-Host + queried IMSIs/MSISDNs`) before mutating STP/DRA tables for forensic attribution and NTA reporting.',
          '**Surgical STP/DRA Block**: Do **not** pull down healthy global roaming! Apply immediate STP/DRA screening rules **dropping 100% foreign `ATI` (`AnyTimeInterrogation`), `PSI`**, and **unauthenticated `SRI-for-SM` from non-bilateral GT ranges**, while terminating the offending Caribbean operator’s rogue SCCP peering link immediately.',
        ],
        [
          '2. Medium-Term Hardening (`SMS Home Routing` + Category 1–3 Rules)',
          'Deploy **SMS Home Routing** permanently across NTC’s SMSC/STP so incoming international SMS queries return only a dummy Home-Network router GT rather than real serving MSC/VLR cell IDs. Activate **GSMA FS.11 / FS.19 Category-2 & Category-3 velocity rules** (automatically rejecting `CancelLocation` or `ULR` unless physically plausible travel time elapsed since the handset’s last Kathmandu radio registration!).',
        ],
        [
          '3. Regulatory Notification & Victim Protection',
          'Notify **NTA**, **NCERT**, and affected subscribers confidentially, verify whether rogue SIM-swaps or silent SMS (`Type 0`) pings preceded the attack, and accelerate migration of roaming controls toward **5G SEPP (Security Edge Protection Proxy)** with end-to-end TLS/JSON JWE encryption.',
        ],
      ],
      conclusion:
        'Surgical GT/AVP blocking, permanent SMS Home Routing, Category-3 velocity screening, and SEPP migration neutralize foreign tracking while honoring legitimate roaming.',
    },
    ne: {
      title: 'केस स्टडी: विदेशी नेटवर्कबाट VIP नेपाली नम्बरमा सक्रिय SS7/Diameter स्थान–जासुसी आक्रमण',
      question:
        'तपाईँको NOC मनिटरले एउटा विदेशी अपरेटरबाट ४५ जना वरिष्ठ अधिकारी र बैंकरहरूको लाइभ टावर लोकेसन तान्न हजारौँ **SS7 `ATI`/`SRI-for-SM`** र **Diameter `S6a`** क्वेरी आइरहेको पत्ता लगाएको छ । तत्काल रोकथाम, फरेन्सिक र दीर्घकालीन सुरक्षा योजना बनाउनुहोस् ।',
      introduction:
        'पुरानो रोमिङ विश्वासको दुरुपयोग गरी भइरहेको सक्रिय जासुसी रोक्दा वैध अन्तर्राष्ट्रिय रोमिङ नबिगारी तुरुन्त प्रमाण जोगाएर कारबाही गर्नुपर्छ ।',
      sections: [
        [
          '१. १५–मिनेट भित्रको आकस्मिक रोकथाम र प्रमाण संकलन',
          'नियम फेर्नुअघि नै **PCAP (Global Title, Origin-Host, लक्ष्य MSISDN)** फरेन्सिक सुरक्षित गर्दै वैध रोमिङ नरोकी बाह्य **`ATI`/`PSI` पूर्ण ब्लक** गरी आक्रमणकारी विदेशी ट्रङ्क तत्काल विच्छेद गर्नुपर्छ ।',
        ],
        [
          '२. SMS Home Routing र Category-3 वेलासिटी रक्षा',
          'स्थायी रूपमा **SMS Home Routing** लागू गरी वास्तविक MSC/टावर ठेगाना लुकाउने र काठमाडौँमा भर्खरै रजिस्टर भएको फोनको असम्भव विदेशी स्थान क्वेरी **GSMA Category-3 वेलासिटी नियम** बाट अस्वीकार गर्नुपर्छ ।',
        ],
        [
          '३. नियामक सूचना र 5G SEPP रूपान्तरण',
          'NTA र NCERT लाई औपचारिक प्रतिवेदन बुझाई लक्षित व्यक्तिलाई सतर्क गराउँदै इन्टरकनेक्टलाई **5G SEPP** (इन्क्रिप्टेड JSON JWE) तर्फ सार्नुपर्छ ।',
        ],
      ],
      conclusion:
        'PCAP संरक्षण, सटिक GT/ATI रोक्का, SMS Home Routing र वेलासिटी नियमले विदेशी सिग्नलिङ जासुसी पूर्ण निस्तेज पार्छन् ।',
    },
    rubric: [
      ['Preserved PCAP GT/AVP forensic logs before surgically blocking foreign ATI/PSI and rogue GT peering', 'PCAP प्रमाण जोगाई बाह्य ATI/PSI र दोषी ट्रङ्क तुरुन्त रोकेको'],
      ['Implemented permanent SMS Home Routing and GSMA FS.11/19 Category-3 roaming velocity checks', 'SMS Home Routing र Category-3 वेलासिटी रक्षा लेखेको'],
      ['Notified NTA/NCERT, audited silent SMS/SIM-swap fallout, and planned 5G SEPP migration', 'NTA/NCERT सूचना र ५जी SEPP रूपान्तरण जोडेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5282',
    questionType: 'Case Study',
    subject: 'Case Study: Ransomware & FinTech Crisis Response',
    marks: 10,
    sourceTitle: 'ETA 2063, NRB Cyber Resilience & NTC Incident Response',
    sourcePath: ETA_PDF,
    en: {
      title: 'Case Study: Midnight Ransomware Hit on NTC Self-Care Mobile Wallet Gateway Before *Dashain* Peak',
      question:
        'Two days before *Fulpati* (*Dashain*), when top-up traffic surges 4×, a midnight ransomware payload encrypts 60% of the **NTC Self-Care / Wallet Middleware VMs** and displays a Bitcoin extortion note threatening leak of 1.2 million customer KYC records unless paid within 12 hours—while bank settlement partners panic. Execute the crisis recovery plan.',
      introduction:
        'Paying ransomware fuels organized crime and offers zero decryption guarantee; survival hinges on isolation, immutable recovery, and transparent partner triage.',
      sections: [
        [
          '1. Immediate Isolation & No-Ransom Sovereign Stance (`Hour 0–1`)',
          '**Sever East-West Blast Radius**: Drop VPN/API Gateway sessions between the compromised middleware VLAN and the untouched **Core Prepaid OCS / Bank Settlement Switch**, disable compromised AD service accounts immediately, and snapshot **volatile RAM + disk images** of 2 infected VMs for CIB/NCERT malware forensics (`no blind reboots destroying keys/logs!`). **Do NOT pay extortion.**',
        ],
        [
          '2. Clean Recovery From Immutable Vault & USSD/Bank Continuity (`Hour 1–6`)',
          'While rebuilding fresh hardened Kubernetes/VM clusters purely from **verified SLSA CI images + Immutable Air-Gapped S3 WORM DB backups**, keep subscribers transacting smoothly during Dashain peak via **direct USSD (`*400#` / scratch-card IVR) and direct bank-switch pass-through APIs** bypassing the offline self-care web middleware.',
        ],
        [
          '3. KYC Breach Audit, Statutory Disclosure & Credential Rotation (`Hour 6–48`)',
          'Audit firewall egress logs to verify whether 1.2M KYC objects were actually exfiltrated (`double-extortion bluff vs real leak`). Notify **NTA, NRB, NCERT, and Cyber Bureau** promptly, rotate all bank settlement mTLS/HMAC API keys, force token revocations, and publish clear advisories protecting customers against follow-on phishing.',
        ],
      ],
      conclusion:
        'Rapid VLAN isolation, USSD/bank-switch business continuity, WORM clean-vault rebuilds, and forensic breach transparency defeat festive-peak extortion.',
    },
    ne: {
      title: 'केस स्टडी: दशैँ फुलपातीअगाडि मध्यरातमा NTC सेल्फ–केयर/वालेट गेटवेमा र्‍यानसमवेयर आक्रमण',
      question:
        'दशैँ रिचार्ज चाप ४× बढेको बेला मध्यरातमा र्‍यानसमवेयरले ६०% सेल्फ–केयर/वालेट मिडलवेयर VM इन्क्रिप्ट गरी १२ घण्टाभित्र फिरौती नतिरे १२ लाख ग्राहकको KYC लिक गर्ने धम्की दिएको छ । आकस्मिक पुनरुत्थान र निरन्तरता योजना बनाउनुहोस् ।',
      introduction:
        'चाडपर्वको पिक आवरमा फिरौती नतिरी सेवा जोगाउन तत्काल नेटवर्क अलगाव, वैकल्पिक रिचार्ज मार्ग र इम्युटेबल ब्याकअपबाट सफा निर्माण आवश्यक हुन्छ ।',
      sections: [
        [
          '१. तत्काल अलग्याउने र फिरौती अस्वीकार (०–१ घण्टा)',
          'संक्रमित VLAN र मुख्य **OCS / बैंक सेटलमेन्ट स्विच** को सम्पर्क तुरुन्त काटी २ VM को RAM/डिस्क फरेन्सिक छवि सुरक्षित गरेर **फिरौती नतिर्ने** कडा निर्णय लिनुपर्छ ।',
        ],
        [
          '२. WORM भल्ट पुन:निर्माण र USSD/बैंक निरन्तरता (१–६ घण्टा)',
          'सफा **CI इमेज र Air-Gapped WORM ब्याकअप** बाट नयाँ क्लस्टर उठाउन्जेल ग्राहकको दशैँ रिचार्ज नरोकिन **USSD (`*400#`) र सोझो बैंक स्विच मार्ग** सुचारु राख्नुपर्छ ।',
        ],
        [
          '३. डेटा बहिर्गमन अडिट र कानुनी सूचना (६–४८ घण्टा)',
          'बाहिरी Egress लग जाँचेर वास्तविक KYC चोरी भए/नभएको पुष्टि गर्दै NTA, NRB, NCERT र प्रहरीलाई सूचित गरी सबै बैंक API कुञ्जी र टोकन रोटेट गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'VLAN अलगाव, USSD वैकल्पिक निरन्तरता र अपरिवर्तनीय भल्ट पुनरुत्थानले र्‍यानसमवेयर बन्धक असफल पार्छन् ।',
    },
    rubric: [
      ['Isolated compromised VLAN from OCS/bank cores, preserved RAM forensics, and refused ransom', 'VLAN अलगाव, RAM फरेन्सिक संरक्षण र फिरौती अस्वीकार गरेको'],
      ['Maintained Dashain recharge continuity via USSD/*400# while rebuilding from SLSA/WORM backups', 'USSD निरन्तरता र SLSA/WORM सफा पुन:निर्माण लेखेको'],
      ['Audited egress logs for KYC exfiltration, notified NTA/NRB/NCERT, and rotated all API/mTLS keys', 'Egress लग जाँच, NTA/NRB सूचना र API कुञ्जी परिवर्तन लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5283',
    questionType: 'Case Study',
    subject: 'Case Study: National International Transit Outage',
    marks: 10,
    sourceTitle: 'NTC Level 7 Syllabus — National Gateway Resilience & Traffic Engineering',
    sourcePath: NTC_PDF,
    en: {
      title: 'Case Study: 100 Gbps Cross-Border Fiber Cut Leaving Landlocked Nepal on a Single Congested Corridor',
      question:
        'A catastrophic monsoon bridge collapse severs two East-Central Nepal–India optical corridors simultaneously (`-120 Gbps` lost), dumping 100% of NTC’s international traffic onto one remaining **30 Gbps Western backup link**—causing 25% packet loss, failed mobile banking OTPs, and unusable international VoIP. Manage the immediate 4-hour emergency and long-term architectural fix.',
      introduction:
        'Severe asymmetric congestion during international corridor loss freezes TCP flows unless QoS triage, local CDN/DNS isolation, and rapid BGP balancing engage immediately.',
      sections: [
        [
          '1. Immediate Traffic Triage & Congestion Relief (`Minute 0–30`)',
          '**Keep Domestic Nepal Alive (`NPIX`)**: Verify internal BGP and domestic **NPIX peering** (`< 3ms`) keep banking, local cloud, and domestic voice 100% unharmed—never letting international congestion choke internal OSPF/BGP control planes (`CS6/NC1 QoS priority`).',
          '**Surgical International QoS Policing**: On the saturated 30G exit, activate **pre-configured DSCP Emergency QoS**: strictly guarantee bandwidth (`LLQ/CBWFQ`) for **VoIP/SIP, Bank/SWIFT/Fintech APIs, DNS, and government diplomacy**, while **rate-limiting/shaping heavy 4K recreational streaming/P2P/OS updates** (`adaptive Bitrate throttling` to 480p) so critical national transactions see `0%` packet loss!',
        ],
        [
          '2. Dynamic Capacity Burst & Domestic CDN Failover (`Hour 1–4`)',
          'Force local **Google GGC / Meta FNA / Netflix OCA edge caches** inside Kathmandu to serve cached media locally (warning: if cache-fill upstream saturates, switch edge CDNs gracefully to cache-hit-only or direct local-origin mode), and activate pre-contracted **emergency burstable wavelengths** over northern **Rasuwagadhi/Kerung** or eastern **Banglabandha** links.',
        ],
        [
          '3. Permanent Post-Mortem Fixes',
          'Audit every leased international circuit against **strict KMZ SRLG bridge-exclusion**, maintain standing **30% dark-headroom burstable multi-border capacity** (India West + East + Bangladesh + China), and automate DSCP emergency-profile triggers.',
        ],
      ],
      conclusion:
        'Prioritizing fintech/voice QoS, localizing NPIX/CDN traffic, and keeping SRLG-disjoint spare multi-border headroom preserve national digital lifelines during border disasters.',
    },
    ne: {
      title: 'केस स्टडी: मनसुन पुल भत्किएर १२० Gbps अन्तर्राष्ट्रिय फाइबर काटिँदा ३० Gbps मात्र बाँकी रहेको सङ्कट',
      question:
        'पहिरोले मुख्य दुई भारत–नेपाल अप्टिकल मार्ग (१२० Gbps) चुँडाएपछि देशको सम्पूर्ण ट्राफिक बाँकी एकल **३० Gbps पश्चिमी लिङ्क** मा थुप्रिँदा २५% प्याकेट लस र बैंकिङ/भ्वाइस अवरुद्ध भएको छ । तत्काल ट्राफिक नियन्त्रण र दीर्घकालीन निकास लेख्नुहोस् ।',
      introduction:
        'सीमित ३० Gbps मार्गमा अनियन्त्रित भिडियो ट्राफिक छोड्दा अत्यावश्यक बैंकिङ र सरकारी सञ्चारसमेत ठप्प हुन्छन् ।',
      sections: [
        [
          '१. आन्तरिक NPIX संरक्षण र आकस्मिक QoS प्राथमिकीकरण (०–३० मिनेट)',
          'आन्तरिक **NPIX** र कन्ट्रोल प्लेन (`CS6`) पूर्ण सुरक्षित राख्दै ३०G लिङ्कमा **आकस्मिक DSCP QoS** लागू गरी **VoIP, बैंकिङ API र DNS** लाई ग्यारेन्टी ब्यान्डविथ दिएर भारी 4K भिडियो/अपडेटमा अस्थायी **Rate-Limit (४८०p)** लगाउनुपर्छ ।',
        ],
        [
          '२. स्वदेशी CDN क्यास र उत्तर/पूर्व वैकल्पिक बर्स्ट (१–४ घण्टा)',
          'काठमाडौँस्थित **GGC/FNA/CDN क्यास** बाटै स्थानीय सेवा दिँदै **रसुवागढी/केरुङ र पूर्वी बङ्गलादेश मार्ग** का पूर्व–अनुबन्धित आकस्मिक बर्स्ट तरङ्ग सक्रिय गर्नुपर्छ ।',
        ],
        [
          '३. स्थायी SRLG र बहु–नाका जगेडा सुधार',
          'सबै लिज सर्किटमा पुल/सडक नजुध्ने **KMZ SRLG परीक्षण** र चारै नाकामा स्थायी ३०% जगेडा क्षमता कायम गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'आकस्मिक QoS ट्रयाज, स्वदेशी पियरिङ र बहु–सीमा जगेडाले सीमापार कटौतीमा समेत देशको डिजिटल जीवनरेखा जोगाउँछन् ।',
    },
    rubric: [
      ['Protected domestic NPIX/control-plane and applied emergency DSCP QoS prioritizing fintech/voice/DNS', 'आन्तरिक NPIX रक्षा र बैंकिङ/VoIP का लागि आकस्मिक DSCP QoS लागू गरेको'],
      ['Leveraged local edge CDN caches and triggered pre-contracted China/Bangladesh burst capacity', 'स्थानीय CDN क्यास र उत्तर/पूर्व आकस्मिक बर्स्ट मार्ग खुलाएको'],
      ['Mandated KMZ bridge-SRLG audits and 30% multi-corridor international spare headroom', 'KMZ SRLG अडिट र बहु-नाका जगेडा क्षमता स्थायी सुधार लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5284',
    questionType: 'Case Study',
    subject: 'Case Study: Critical OCS Double-Billing Bug',
    marks: 10,
    sourceTitle: 'NTC Level 7 Syllabus — Billing Integrity, Incident Ethics & Reconciliation',
    sourcePath: NTC_PDF,
    en: {
      title: 'Case Study: Critical OCS Race-Condition Bug Double-Charging 80,000 Prepaid Subscribers During Midnight Rollover',
      question:
        'At 00:05 AM following a routine OCS tariff patch, an alert monitoring engineer spots a subtle distributed-lock timeout bug: **80,000 prepaid subscribers purchasing a Rs. 99 data pack got debited twice (`Rs. 198`)**, sparking viral social-media outrage by 7 AM—while management pressures engineering to "quietly fix the code without issuing refunds unless subscribers file complaints." Resolve technically and ethically.',
      introduction:
        'Silent billing overcharges destroy subscriber trust and violate regulatory tariff transparency; honest engineering combines atomic containment with proactive full reconciliation.',
      sections: [
        [
          '1. Immediate Root-Cause Stoppage & Idempotency Patch',
          '**Halt Bleeding Immediately**: Canary-revert the faulty OCS patch or pause midnight recurring renewal batch workers (`< 10 mins`), then replace brittle lock timeouts with **deterministic `idempotency_key` (`msisdn + package_id + cycle_date`) database unique constraints** so duplicate retry messages from mobile/USSD gateways can *never* execute a second debit mathematically.',
        ],
        [
          '2. Refusing Silent Concealment & Automated Proactive Ledger Reconciliation',
          '**Ethical & Regulatory Duty (Telecom Consumer Rights)**: Rejecting management pressure to hide refunds is mandatory—retaining erroneously deducted funds without service delivery breaches NTA tariff orders and Good Governance accountability.',
          '**Automated Scripted Bulk Reversal**: Query OCS settlement journals between `00:00–07:00` for duplicate `(subscriber_id, pack_id)` deductions within `< 60s`, verify against wallet/scratch balance logs (`preventing double-refund bugs via reversal idempotency IDs!`), execute automated **exact Rs. 99 wallet/main-balance credits** for all 80,000 victims within 4 hours, and dispatch a transparent apology + credit confirmation SMS.',
        ],
        [
          '3. Post-Incident Guardrails',
          'Add **shadow-parity invariant checks** (`total_packs_provisioned == total_debits`) firing SEV1 alerts within 60 seconds of any `> 0.01%` mismatch, plus chaos double-send idempotency tests inside CI.',
        ],
      ],
      conclusion:
        'Idempotent DB ledger keys, refusal of silent overcharge retention, and automated full-cohort refunds restore public trust cleanly.',
    },
    ne: {
      title: 'केस स्टडी: मध्यरातको OCS बगले ८०,००० प्रिपेड ग्राहकको ब्यालेन्स दोब्बर काट्दाको प्राविधिक र नैतिक समाधान',
      question:
        'राति १२:०५ मा ट्यारिफ प्याचपछि ८०,००० ग्राहकले रु. ९९ को डेटा प्याक किन्दा रु. १९८ (दोब्बर) काटिएको छ । व्यवस्थापनले उजुरी गर्नेलाई मात्र फिर्ता दिने र चुपचाप कोड मिलाउने दबाब दिइरहेको छ । प्राविधिक र नैतिक समाधान दिनुहोस् ।',
      introduction:
        'गल्तीले काटिएको ग्राहकको रकम लुकाउनु दूरसञ्चार नियमन र सुशासनको गम्भीर उल्लङ्घन हो; पारदर्शी पूर्ण फिर्ता नै संस्थागत विश्वासको आधार हो ।',
      sections: [
        [
          '१. बग रोक्का र Idempotency कुञ्जी सुधार',
          'दोषी प्याच तुरुन्त रोलब्याक गरी उही `(msisdn + pack_id + cycle_date)` मा दोहोरो कट्टी असम्भव बनाउने डेटाबेस **Unique `idempotency_key`** लागू गर्नुपर्छ ।',
        ],
        [
          '२. मौन लुकाइ अस्वीकार र स्वचालित पूर्ण फिर्ता (Reconciliation)',
          'उजुरी पर्खने अनैतिक दबाब अस्वीकार गर्दै मध्यरातपछिका लगबाट ६० सेकेन्डभित्र दोहोरिएका **सबै ८०,००० ग्राहकको पहिचान गरी स्वचालित रु. ९९ क्रेडिट** र पारदर्शी क्षमायाचना SMS पठाउनुपर्छ ।',
        ],
        [
          '३. अटोमेटेड ब्यालेन्स मिलान सतर्कता',
          'प्रत्येक मिनेट `जारी प्याक == काटिएको रकम` भिडाउने इनभेरिएन्ट र CI मा डबल–रिक्वेस्ट परीक्षण थप्नुपर्छ ।',
        ],
      ],
      conclusion:
        'Idempotent लेजर कुञ्जी र उजुरीविनै सबै पीडितलाई तुरुन्त फिर्ता गर्ने इमानदार कदमले ग्राहक विश्वास कायम राख्छ ।',
    },
    rubric: [
      ['Implemented immediate rollback and unique (msisdn+pack+date) DB idempotency constraints', 'प्याच रोलब्याक र डेटाबेस Unique idempotency_key समाधान लेखेको'],
      ['Refused selective refund cover-up and executed automated bulk reconciliation credits for all 80k', 'मौन लुकाइ अस्वीकार गरी ८० हजारै ग्राहकलाई स्वचालित फिर्ता लेखेको'],
      ['Added continuous debit-vs-provision parity invariant alerts and CI duplicate-retry tests', 'निरन्तर ब्यालेन्स मिलान अलार्म र CI दोहोरो-अनुरोध परीक्षण जोडेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5285',
    questionType: 'Case Study',
    subject: 'Case Study: Earthquake Emergency Network Restoration',
    marks: 10,
    sourceTitle: 'NTC Level 7 Syllabus — Disaster Emergency Telecom & National Roaming',
    sourcePath: NTC_PDF,
    en: {
      title: 'Case Study: Major Earthquake Collapses 42 Rural Base-Station Batteries Within 18 Hours — Restoring Life-Saving Coverage',
      question:
        'A 6.8 magnitude western-Nepal earthquake severs grid power and road access across 3 hill districts. 42 NTC solar/grid BTS towers face **battery depletion within 18 hours**, backhaul fiber broke on 12 spans, while private rival towers still have partial power in adjacent valleys. Design a **72-hour Emergency Telecom Restoration Plan** covering power triage, satellite/COW airlifts, and **National Disaster Roaming**.',
      introduction:
        'Communication is rescue oxygen after earthquakes: keeping minimal voice/SMS alive far outranks high-bitrate 4G/5G video streaming when batteries drain.',
      sections: [
        [
          '1. Immediate 0–6 Hour Battery Extension Triage',
          '**Shed High-Draw Radios Remotely**: From central OSS, immediately shut down power-hungry **2100/2600/3500 MHz capacity carriers**, retaining **only a single low-band 800/900 MHz coverage channel** (`+35–50%` battery life extension!) and downgrade best-effort data QoS to preserve **VoLTE/2G voice, SMS, and `100/102` emergency calling**.',
        ],
        [
          '2. Activate Inter-Operator National Disaster Roaming & Backhaul Rerouting',
          'Under NTA disaster protocols, activate temporary **Emergency National Roaming (MOCN / PLMN equivalence)** immediately with private MNOs so any Nepali phone—regardless of SIM operator—latches onto *whichever tower remains alive* in the rubble! Reroute isolated hill hubs onto surviving **microwave hops**, **helicopter-delivered Starlink/VSAT backhaul terminals**, and **portable Cell-on-Wheels (COW) / Drone-tethered micro-BTS** at triage hospitals and CDO relief camps.',
        ],
        [
          '3. Helicopter Fuel-Cell/LiFePO4 Drops & Cell Broadcast',
          'Coordinate Nepali Army sorties prioritizing **20% hub-repeater towers** (whose microwave relays feed 30 downstream villages) with **portable inverter generators + modular LiFePO4 packs**, and push geo-fenced **Cell Broadcast (CBS)** aftershock/relief advisories.',
        ],
      ],
      conclusion:
        'Remote capacity-carrier shedding, inter-carrier Disaster Roaming, Army-airlifted VSAT/COW hubs, and hub-first generator prioritization keep quake survivors connected.',
    },
    ne: {
      title: 'केस स्टडी: भूकम्पपछि १८ घण्टामै ४२ ग्रामीण टावरका ब्याट्री सकिने अवस्था र आपत्कालीन सञ्चार पुनरुत्थान',
      question:
        '६.८ रेक्टर भूकम्पले ३ पहाडी जिल्लामा बिजुली र सडक काटिएर ४२ टावर १८ घण्टाभित्रै बन्द हुने खतरा छ र १२ स्थानमा फाइबर चुँडिएको छ । ब्याट्री जोगाउन, स्याटेलाइट/COW खटाउन र **राष्ट्रिय विपद् रोमिङ** चलाउन ७२–घण्टे कार्ययोजना बनाउनुहोस् ।',
      introduction:
        'भूकम्पपछि सञ्चार नै उद्धारको मुख्य आधार भएकाले उच्च–गतिको भिडियो डेटाभन्दा आकस्मिक आवाज र SMS आयु लम्ब्याउनु पहिलो कर्तव्य हो ।',
      sections: [
        [
          '१. ०–६ घण्टामा रिमोट ब्याट्री आयु विस्तार',
          'OSS बाटै भारी **२१००/२६०० MHz क्षमता लेयर बन्द** गरी एकल **८००/९०० MHz कभरेज मात्र** चलाउँदा ब्याट्री आयु ५०% सम्म बढ्छ र आकस्मिक भ्वाइस/SMS बच्छ ।',
        ],
        [
          '२. राष्ट्रिय विपद् रोमिङ र हेलिकोप्टर VSAT/COW परिचालन',
          'NTA मार्फत अन्य अपरेटरसँग तत्काल **Emergency National Roaming** खोली जुनसुकै सिमलाई जीवित टावरमा जोड्ने र अस्पताल/राहत शिविरमा हेलिकोप्टरबाट **VSAT/Starlink ब्याकहल र पोर्टेबल COW** खटाउने ।',
        ],
        [
          '३. हब–टावर प्राथमिकता र सेल ब्रोडकास्ट',
          'धेरै गाउँ जोड्ने मुख्य **२०% रिपिटर हब टावर** मा सेनाको उडानबाट पहिले जेनेरेटर/LiFePO4 पठाई **CBS विपद् सन्देश** प्रसारण गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'क्षमता–च्यानल कटौती, अन्तर–अपरेटर विपद् रोमिङ र हब–प्राथमिक ऊर्जा आपूर्तिले भूकम्प क्षेत्रमा जीवनरक्षक सञ्चार बचाउँछन् ।',
    },
    rubric: [
      ['Shed high-band 4G/5G capacity carriers remotely leaving single 800/900MHz channel for voice/SMS life', 'उच्च-ब्यान्ड लेयर बन्द गरी ८००/९०० MHz बाट ब्याट्री आयु बढाएको'],
      ['Activated inter-carrier Emergency National Roaming plus VSAT/drone/COW hospital airlifts', 'राष्ट्रिय विपद् रोमिङ र हेलिकोप्टर VSAT/COW परिचालन लेखेको'],
      ['Prioritized hub-repeater microwave nodes with Army sorties and pushed CBS relief alerts', 'हब-रिपिटरमा ऊर्जा प्राथमिकता र CBS आपत्कालीन सन्देश जोडेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5286',
    questionType: 'Case Study',
    subject: 'Case Study: Procurement Integrity & Open Standards',
    marks: 10,
    sourceTitle: 'Public Procurement Act 2063 Sec. 4 & 13, Good Governance & Open RAN',
    sourcePath: PPA_PDF,
    en: {
      title: 'Case Study: Political Pressure to Award Single-Source 5G Core Upgrade Bypassing Open Multi-Vendor Standards',
      question:
        'As Chief Technical Evaluation Officer at NTC, you are reviewing a Rs. 6.5 Billion **5G Standalone Core + RAN modernization RFP**. Senior ministry officials informally pressure your committee to invoke "vendor compatibility continuity" (`PPA Sec. 41 Direct Negotiation`) to award an un-competed single-source contract to an incumbent OEM whose proprietary `Xn`/`N26` extensions exclude rival bidders—despite qualified global O-RAN/SBA vendors offering 35% lower TCO. Handle legally and technically.',
      introduction:
        'Misusing single-source "proprietary continuity" exceptions locks public telecom assets into decades-long monopoly pricing and triggers CIAA/OAG prosecution.',
      sections: [
        [
          '1. Dismantling False "Proprietary Lock-In" Claims Technically',
          'Document formally inside the Evaluation Technical Note that **3GPP Rel-16/17 5G Core SBA (`HTTP/2 JSON OpenAPI`), `N26` 4G-5G interworking, `N2/N3`, and O-RAN `7.2x`** are **internationally standardized open interfaces**—not proprietary single-vendor secrets! A new compliant 5GC vendor can interoperate cleanly with existing 4G EPC/RAN over standardized `N26`/`S6a`/`Diameter` gateways verified through third-party interop testing (`EANTC`).',
        ],
        [
          '2. Invoking Statutory PPA Sec. 4, 13 & Written Dissent Integrity',
          'Under **Public Procurement Act 2063 (Sec. 4 & 13)** and Good Governance Act, direct negotiation requires genuine *sole-source impossibility* certified strictly on objective technical scarcity—not convenience or political preference. Issue a **polite, airtight written technical opinion** declining single-source waiver and structuring an **open International Competitive Bidding (ICB)** two-stage RFP mandating **3GPP/TMF/O-RAN openness** and **7-year TCO scoring**.',
        ],
        [
          '3. Dual-Vendor Geographic Split ("2-Supplier Strategy")',
          'Recommend splitting Nepal’s RAN/Core award across **two distinct compliant OEMs by geographic zone** (with strict standardized SBA interoperability)—eliminating vendor ransom risk while driving 30%+ price competition permanently.',
        ],
      ],
      conclusion:
        'Proving 3GPP open-interface interoperability and splitting awards competitively across open ICB bids defeats monopoly capture legally and economically.',
    },
    ne: {
      title: 'केस स्टडी: खुला बहु–भेन्डर मानक छलेर एकल स्रोत (Single-Source) ५जी कोर ठेक्का दिने राजनीतिक दबाब',
      question:
        'रु. ६.५ अर्बको **5G SA Core + RAN** खरिद मूल्याङ्कन गर्दा मन्त्रालयबाट पुरानो उपकरणसँग ‘मिल्ने’ बहानामा खरिद ऐन दफा ४१ को सोझो वार्ताबाट एकल OEM लाई दिन दबाब आएको छ, जबकि अन्य खुला भेन्डर ३५% सस्ता छन् । कानुनी र प्राविधिक निर्णय लेख्नुहोस् ।',
      introduction:
        'आधुनिक ३GPP खुला मानक हुँदाहुँदै नक्कली ‘कम्प्याटिबिलिटी’ को नाममा प्रतिस्पर्धा छल्नु खरिद ऐन विपरीत र अख्तियारयोग्य कसुर बन्छ ।',
      sections: [
        [
          '१. खुला मानक र अन्तर–संचालनको प्राविधिक प्रमाण',
          'लिखत प्राविधिक टिप्पणीमा **3GPP Rel-16/17 SBA OpenAPI**, **`N26` इन्टरवर्किङ**, र **O-RAN** खुला मानक रहेकाले कुनै एउटा OEM मा मात्र प्राविधिक निर्भरता नभएको तथ्य प्रमाणित गर्नुपर्छ ।',
        ],
        [
          '२. खरिद ऐन दफा ४/१३ पालन र खुला ICB अडान',
          'असली विकल्पविहीनता नभएकोले दफा ४१ सोझो वार्ता अस्वीकार गरी **खुला अन्तर्राष्ट्रिय बोलपत्र (ICB)** मार्फत ३GPP खुला सर्त र ७–वर्षे TCO प्रतिस्पर्धा गराउनुपर्छ ।',
        ],
        [
          '३. दुई–आपूर्तिकर्ता (Dual-Vendor) क्षेत्रीय सन्तुलन',
          'जोखिम बाँड्न र मूल्य प्रतिस्पर्धा राख्न भौगोलिक क्षेत्रअनुसार कम्तीमा दुई भेन्डरबीच खुला इन्टरफेससहित बाँडफाँड गर्नु दीर्घकालीन हितमा हुन्छ ।',
        ],
      ],
      conclusion:
        'खुला 3GPP अन्तर–संचालन प्रमाण र इमानदार लिखित अडानले टेलिकमलाई एकल–भेन्डर एकाधिकार र भ्रष्टाचारबाट जोगाउँछन् ।',
    },
    rubric: [
      ['Refuted proprietary lock-in claims by documenting open 3GPP SBA/N26/O-RAN interoperability', '3GPP SBA/N26/O-RAN खुला मानकबाट एकल-स्रोत बाध्यता नभएको प्रमाणित गरेको'],
      ['Applied PPA 2063 Sec. 4/13 declining unlawful Sec. 41 direct award in polite written dissent', 'खरिद ऐन दफा ४/१३ अनुसार गैरकानुनी सोझो वार्ता लिखित रूपमै अस्वीकार गरेको'],
      ['Structured open ICB 7-year TCO evaluation and dual-vendor regional split strategy', 'खुला ICB ७-वर्षे TCO र दुई-भेन्डर क्षेत्रीय रणनीति प्रस्ताव गरेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5287',
    questionType: 'Case Study',
    subject: 'Case Study: National DNS Collapse & DDoS',
    marks: 10,
    sourceTitle: 'NTC Level 7 Syllabus — Authoritative DNS, Anycast & DDoS Mitigation',
    sourcePath: NTC_PDF,
    en: {
      title: 'Case Study: Massive Reflection DDoS + BGP Route-Leak Outage Hitting `.gov.np` Authoritative DNS & Banks',
      question:
        'During national budget tax-filing week, a 450 Gbps UDP amplification flood targets Nepal’s **`.gov.np` primary authoritative DNS servers** hosted inside one Kathmandu data center while a buggy upstream ISP simultaneously leaks a bad `/24` BGP route—taking e-tax, Passport, and banking portals completely offline nationwide. Restore service cleanly.',
      introduction:
        'Hosting single-homed national critical `.gov.np` DNS servers inside one data center creates a catastrophic national choke point.',
      sections: [
        [
          '1. Immediate BGP & Volumetric Scrubbing Restoration (`Minute 0–30`)',
          '**Fix Routing First**: Coordinate immediately with upstream peers/NPIX to filter the leaked bad `/24`, verify valid **RPKI ROA** signing, and divert targeted DNS prefixes cleanly into global/regional **Anycast DDoS Scrubbing Centers** (`BGP Flowspec` dropping malformed NTP/CLDAP/Memcached UDP reflection packets before congested Nepali border fiber!).',
          '**Serve-Stale & Emergency Resolver Pinning**: Instruct NTC/Nepali ISP recursive resolvers (`Unbound/BIND`) to enable **RFC 8767 `Serve-Stale`** immediately so citizen browsers continue resolving cached `.gov.np` records up to 24 hours even while origin servers shake off floods.',
        ],
        [
          '2. Long-Term Hardened Anycast `.gov.np` Architecture',
          'Never single-home authoritative `.gov.np` DNS! Separate hidden primary DNS signing (`DNSSEC HSM`) inside Kathmandu while distributing **multi-operator Global + Local Anycast Secondary PoPs** (Kathmandu NPIX + Pokhara + Singapore + Frankfurt via diverse DNS providers like **PCH / Cloudflare / Netnod**), ensuring zero single DDoS or border fiber cut can ever blackhole `.gov.np`.',
        ],
      ],
      conclusion:
        'BGP Flowspec/scrubbing diversion, ISP Serve-Stale resilience, and distributed local+global Anycast secondaries restore and permanently harden `.gov.np`.',
    },
    ne: {
      title: 'केस स्टडी: ४५० Gbps DDoS र BGP Route-Leak बाट `.gov.np` DNS तथा बैंकिङ पोर्टल ठप्प भएको सङ्कट',
      question:
        'कर दाखिलाको मुख्य हप्तामा काठमाडौँस्थित **`.gov.np` अथोरिटेटिभ DNS** मा ४५० Gbps UDP आक्रमणसँगै गलत BGP `/24` राउट लिक हुँदा राहदानी, कर र बैंकिङ ठप्प भएको छ । तत्काल पुन:स्थापना र स्थायी Anycast ढाँचा बनाउनुहोस् ।',
      introduction:
        'राष्ट्रिय डोमेन DNS एउटै डेटा सेन्टरमा निर्भर हुँदा सीमापार आक्रमण र राउट लिकले पूरै देशको ई–सेवा बन्द पार्छ ।',
      sections: [
        [
          '१. तत्काल BGP/Flowspec स्क्रबिङ र Serve-Stale (०–३० मिनेट)',
          'लिक भएको `/24` फिल्टर गरी आक्रमण ट्राफिक सीमानापारै **Anycast DDoS स्क्रबिङ र BGP Flowspec** मा मोड्नुपर्छ, साथै सबै नेपाली ISP रिजल्भरमा **RFC 8767 `Serve-Stale`** खोलेर क्यासबाटै `.gov.np` चलाइरहनुपर्छ ।',
        ],
        [
          '२. स्थायी बहु–अपरेटर Anycast `.gov.np` संरचना',
          'काठमाडौँमा लुकेको Primary DNSSEC साइनिङ राखी **NPIX, पोखरा, सिङ्गापुर र युरोपमा बहु–प्रदायक Anycast Secondary नोड** राख्दा देश–विदेश दुवै आक्रमणमा DNS अभेद्य रहन्छ ।',
        ],
      ],
      conclusion:
        'Serve-Stale, बाह्य Flowspec स्क्रबिङ र ग्लोबल+स्थानीय Anycast ले `.gov.np` लाई अविच्छिन्न बनाउँछन् ।',
    },
    rubric: [
      ['Diverted reflection floods upstream via Anycast scrubbing + BGP Flowspec before Nepali borders', 'सिमानाबाहिरै Anycast स्क्रबिङ र BGP Flowspec बाट DDoS रोकेको'],
      ['Enabled RFC 8767 Serve-Stale on ISP recursive resolvers preserving cached .gov.np lookup access', 'ISP रिजल्भरमा Serve-Stale खोली तत्काल नागरिक पहुँच जोगाएको'],
      ['Redesigned hidden primary DNSSEC + multi-provider local NPIX & global Anycast secondaries', 'लुकेको Primary र स्थानीय+विश्वव्यापी Anycast Secondary ढाँचा लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5288',
    questionType: 'Case Study',
    subject: 'Case Study: Hardware Supply-Chain Substitution',
    marks: 10,
    sourceTitle: 'Public Procurement Act 2063 Sec. 59/63 & Hardware Quality Assurance',
    sourcePath: PPA_PDF,
    en: {
      title: 'Case Study: Vendor Substituting Refurbished Grey-Market Optical SFPs Inside FTTH OLT Tenders',
      question:
        'During pre-acceptance testing of 12,000 **10G/2.5G optical SFP+/GPON OLT transceivers** delivered under a Rs. 180 Million tender, your lab engineer spots **scraped OEM laser-etched labels**, **mismatched DOM/DDMI serial numbers (`EEPROM`)**, and high laser jitter (`28% failure rate`), while the supplier insists "performance is identical" and threatens arbitration delays if rejected before Ashadh fiscal closing. Act decisively.',
      introduction:
        'Accepting counterfeit or refurbished grey-market optics causes silent field burnouts across rural OLTs within 6 months and destroys public warranty protection.',
      sections: [
        [
          '1. Forensic EEPROM / DOM Verification & Formal Lab Rejection',
          '**Reject Acceptance & Document Forensically**: Never sign `Inspection & Acceptance (Dakhila)` under fiscal-year deadline pressure! Capture deterministic **I2C/DOM EEPROM serial dumps (`ethtool -m` / `show transceiver`)**, laser bias-current/Tx-power stress curves, and **written OEM factory authenticity confirmation** verifying serial batches against official OEM manufacturing databases.',
        ],
        [
          '2. Statutory Contractual Remedies (`PPA Sec. 59/63`)',
          'Issue an official **Non-Conformity & Cure/Replacement Notice** under contract specs demanding genuine factory-sealed OEM modules at vendor expense within the cure window, freezing all invoice payments and **Performance Security Bank Guarantees**. If deliberate fraudulent substitution is proven, initiate **contract termination, Performance Bond forfeiture, and PPMO Blacklisting referral (`PPA Sec. 63`)** + CIAA criminal fraud filing.',
        ],
        [
          '3. Preventive Incoming QA Sampling Gate',
          'Embed mandatory **AQL random bench optical stress testing + OEM Certificate of Origin (`COO`) + live serial API verification** before warehouse handover on all future carrier optics lots.',
        ],
      ],
      conclusion:
        'EEPROM serial verification, refusal of fake Ashadh sign-offs, bond forfeiture, and PPMO blacklisting stamp out counterfeit telecom hardware.',
    },
    ne: {
      title: 'केस स्टडी: FTTH OLT बोलपत्रमा ठेकेदारले नक्कली/रिफर्बिस्ड अप्टिकल SFP मिसाउँदाको प्राविधिक र कानुनी कारबाही',
      question:
        'रु. १८ करोडको ठेक्कामा प्राप्त १२,००० **SFP+/GPON मोड्युल** जाँच्दा कोतरिएको लेबल, नमिलेको **EEPROM सिरियल नम्बर** र २८% जिटर असफलता देखियो, तर ठेकेदारले असार मसान्तको दबाब देखाउँदै दाखिला स्वीकृत गर्न धम्की दिएको छ । कारबाही प्रक्रिया लेख्नुहोस् ।',
      introduction:
        'कमसल वा नक्कली रिफर्बिस्ड अप्टिकल मोड्युल स्वीकार गर्दा ६ महिनाभित्रै देशभरका FTTH ग्राहकमा ब्यापक अवरोध र सरकारी कोष क्षति हुन्छ ।',
      sections: [
        [
          '१. फरेन्सिक EEPROM जाँच र दाखिला अस्वीकार',
          'असारको दबाबमा कहिल्यै दाखिला नगरी **`ethtool -m`/DOM EEPROM डम्प**, लेजर स्ट्रेस परीक्षण र मूल **OEM निर्माताबाट सिरियल प्रमाणीकरण** लिखित अभिलेख राख्नुपर्छ ।',
        ],
        [
          '२. खरिद ऐन दफा ५९/६३ बमोजिम कालोसूची र धरौटी जफत',
          'भुक्तानी र **कार्यसम्पादन जमानत** रोक्का गरी वास्तविक OEM सामान साट्न सूचना दिने र नियतवश कीर्ते पाइए ठेक्का रद्द, जमानत जफत र **PPMO कालोसूची (दफा ६३)** सिफारिस गर्नुपर्छ ।',
        ],
        [
          '३. स्थायी प्रवेश QA नमूना गेट',
          'भविष्यमा गोदाम दाखिलाअघि अनिवार्य **AQL अप्टिकल स्ट्रेस परीक्षण र OEM सिरियल API रुजु** नियम लागू गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'EEPROM प्रमाणिकरण, गलत दाखिला अस्वीकृति र जमानत जफत/कालोसूचीले टेलिकम सप्लाई–चेन गुणस्तर रक्षा गर्छन् ।',
    },
    rubric: [
      ['Verified counterfeit parts via DOM/EEPROM serial mismatch, jitter curves, and OEM database confirmation', 'DOM/EEPROM सिरियल मिलान, जिटर परीक्षण र OEM पुष्टिबाट नक्कली प्रमाणित गरेको'],
      ['Refused Ashadh sign-off, froze payments/PBG, and enforced PPA Sec. 59/63 replacement or blacklisting', 'असार दाखिला अस्वीकार, धरौटी रोक्का र दफा ५९/६३ कालोसूची कारबाही लेखेको'],
      ['Instituted permanent pre-acceptance AQL bench testing and Certificate-of-Origin API gates', 'भविष्यका लागि AQL स्ट्रेस जाँच र COO सिरियल गेट बनाएको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5289',
    questionType: 'Case Study',
    subject: 'Case Study: Sovereign Election Telemetry Security',
    marks: 10,
    sourceTitle: 'ETA 2063 Digital Signatures & Election Commission Network Security',
    sourcePath: ETA_PDF,
    en: {
      title: 'Case Study: Architecting Secure Air-Gapped National Election Result Transmission & Verification System',
      question:
        'As Lead Security Architect advising the **Election Commission & NTC**, design an end-to-end digital system transmitting **10,000+ Ward/Constituency tally sheets (`Muchulka`)** across Nepal’s mountainous districts (`4G, VSAT, offline paper QR`) so that *neither* man-in-the-middle hackers *nor* compromised regional IT clerks can silently alter a single vote count.',
      introduction:
        'Election tally integrity demands cryptographic non-repudiation and offline auditability independent of fragile cellular links or server administrators.',
      sections: [
        [
          '1. Cryptographic Capture & Non-Repudiation at the Counting Hall',
          '**Physical-Digital Binding**: Paper *Muchulka* tally sheets signed physically by all party agents are photographed on hardened offline election tablets alongside structured totals. The Returning Officer signs the **JSON payload + image SHA-256 hash** using an **ETA 2063 HSM/Smartcard FIPS Digital Signature** (plus optional **QR-code printed straight onto the paper tally** so media/observers verify counts offline!).',
        ],
        [
          '2. Multi-Path Redundant Transport & Air-Gapped Verification Vault',
          'Packets travel over **mutual-TLS + VPN** across NTC 4G/VSAT onto an ingestion DMZ, where an **unidirectional hardware Data Diode / verified ingest queue** transfers signed bundles into an **air-gapped central verification core**—completely inaccessible from the public internet (`public dashboard serves strictly read-only static CDN mirrors`).',
        ],
        [
          '3. Tamper-Evident Append-Only Merkle Log & Public Audit',
          'Every verified constituency tally posts to a **publicly verifiable Merkle Transparency Log** alongside masked `Muchulka` scans—allowing any journalist, candidate, or voter to verify mathematically that public totals match physical signed paper tallies 100%.',
        ],
      ],
      conclusion:
        'Hardware smartcard signatures, unidirectional Data Diode air-gapping, and public Merkle tally audits guarantee election integrity even over untrusted transit links.',
    },
    ne: {
      title: 'केस स्टडी: दुर्गम पहाडदेखि केन्द्रसम्म सुरक्षित राष्ट्रिय निर्वाचन मतगणना प्रसारण तथा प्रमाणिकरण प्रणाली',
      question:
        '१०,०००+ मतदान तथा मतगणना केन्द्रबाट **मुचुल्का र मतपरिणाम** ४जी, VSAT र अफलाइन QR मार्फत पठाउँदा ह्याकर वा भित्री कर्मचारी कसैले पनि एक भोटसमेत फेर्न नसक्ने सुरक्षित प्रणाली डिजाइन गर्नुहोस् ।',
      introduction:
        'निर्वाचनको विश्वसनीयताका लागि कमजोर इन्टरनेट वा सर्भर एडमिनमा भर नपरी क्रिप्टोग्राफिक प्रमाण र भौतिक कागजी मुचुल्काबीच अटुट सम्बन्ध चाहिन्छ ।',
      sections: [
        [
          '१. मतगणना स्थमै डिजिटल हस्ताक्षर र QR बन्धन',
          'सर्वदलीय हस्ताक्षरित मुचुल्काको फोटो र नतिजाको **SHA-256 ह्यास** मा निर्वाचन अधिकृतले **विद्युतीय कारोबार ऐन २०६३ स्मार्टकार्ड हस्ताक्षर** गर्छन् र कागजी मुचुल्कामै सत्यापन **QR कोड** राखिन्छ ।',
        ],
        [
          '२. Data Diode र एयर–ग्याप्ड केन्द्रीय कोर',
          'mTLS/VSAT बाट आएको हस्ताक्षरित प्याकेट एकतर्फी **Hardware Data Diode** हुँदै इन्टरनेटबाट पूर्ण अलग **Air-Gapped भेरिफिकेसन कोर** मा जान्छ र बाहिर केवल Static CDN मिरर मात्र देखाइन्छ ।',
        ],
        [
          '३. सार्वजनिक मर्कल पारदर्शिता लग (Merkle Log)',
          'प्रत्येक क्षेत्रको प्रमाणित नतिजा मुचुल्का स्क्यानसहित **अपरिवर्तनीय मर्कल लग** मा प्रकाशन हुँदा जुनसुकै उम्मेदवार वा नागरिकले गणितीय मिलान जाँच्न सक्छन् ।',
        ],
      ],
      conclusion:
        'स्मार्टकार्ड हस्ताक्षर, एकतर्फी Data Diode र सार्वजनिक मर्कल लगले निर्वाचन मतपरिणामलाई अभेद्य र पारदर्शी बनाउँछन् ।',
    },
    rubric: [
      ['Bound physical Muchulka hashes to ETA 2063 smartcard/HSM signatures and verifiable QRs', 'मुचुल्का ह्यासमा स्मार्टकार्ड हस्ताक्षर र अफलाइन QR बन्धन लेखेको'],
      ['Isolated air-gapped verification core behind unidirectional Data Diodes and static CDN readouts', 'Data Diode र एयर-ग्याप्ड कोरबाट सार्वजनिक ड्यासबोर्ड अलग राखेको'],
      ['Published verifiable append-only Merkle Transparency Logs matching physical paper tallies', 'सार्वजनिक मर्कल पारदर्शिता लग र भौतिक मुचुल्का मिलान लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5290',
    questionType: 'Case Study',
    subject: 'Case Study: Encryption Policy & Lawful Access',
    marks: 10,
    sourceTitle: 'Constitution Art. 28, Privacy Act 2075 & ETSI LI Standards',
    sourcePath: ETA_PDF,
    en: {
      title: 'Case Study: Balancing Lawful-Intercept Warrants With End-to-End Encryption & Constitutional Privacy Safeguards',
      question:
        'A federal security committee drafts an urgent directive ordering Nepali carriers and domestic messaging apps to **insert mandatory decryption backdoors ("key escrow")** breaking End-to-End Encryption (E2EE) across citizen chats—claiming investigators are going blind against cybercrime. Prepare NTC’s authoritative **Technical & Constitutional Advisory Brief**.',
      introduction:
        'Weakening mathematical E2EE via universal master key escrow undermines the entire nation’s banking, military, and diplomatic cybersecurity while barely stopping criminals who simply adopt open-source un-backdoored apps.',
      sections: [
        [
          '1. Why Universal E2EE Backdoors Fail Technically & Economically',
          '**Impossible "Golden Key" Exclusivity**: Any escrow master key held on central servers becomes the #1 cyber-espionage target on Earth—if breached once, every Nepali bank, minister, and citizen falls naked. Meanwhile, sophisticated criminals simply switch to foreign open-source PGP/Signal forks, leaving *only* law-abiding citizens exposed.',
        ],
        [
          '2. Lawful Metadata + Targeted Device Access (`Privacy Act 2075` Balance)',
          'Demonstrate lawful alternatives preserving **Constitution Art. 28** privacy and banking E2EE simultaneously: **(1) Lawful Unencrypted Metadata**: Carriers already lawfully expose targeted `X2 IRI` session/CDR/tower metadata, unencrypted cloud-backup keys (where users opt in), and financial trail linkages under strict **District/High Court Warrants**; **(2) Narrow Judicial Device Forensics**: For extraordinary terrorism/kidnapping warrants, police use **targeted court-warranted forensic endpoint seizure/extraction** rather than poisoning cryptography globally.',
        ],
        [
          '3. Transparent Warrant Reporting & Cyber Capacity',
          'Recommend expanding CIB digital forensics labs, cross-border MLAT channels, and mandatory **annual transparent warrant transparency reports** audited by Parliament/Judiciary.',
        ],
      ],
      conclusion:
        'Preserving strong E2EE while combining court-warranted metadata (`X2`), cloud-backup disclosure, and targeted endpoint forensics protects both national cybersecurity and criminal justice.',
    },
    ne: {
      title: 'केस स्टडी: End-to-End Encryption (E2EE) मा ब्याकडोर राख्ने दबाब र संवैधानिक गोपनीयता सन्तुलन',
      question:
        'अपराध अनुसन्धान सजिलो पार्न सबै नेपाली म्यासेजिङ र नेटवर्कमा अनिवार्य **‘डिक्रिप्सन ब्याकडोर (Key Escrow)’** राख्न प्रस्ताव गरिएको छ । नेपाल दूरसञ्चारका प्रमुख इन्जिनियरका रूपमा प्राविधिक र संवैधानिक सुझाव–पत्र तयार पार्नुहोस् ।',
      introduction:
        'सार्वभौमिक इन्क्रिप्सन कमजोर पार्दा अपराध रोकिनुको सट्टा देशको समग्र बैंकिङ, कूटनीति र नागरिक सुरक्षा विदेशी जासुसीको सिकार बन्छ ।',
      sections: [
        [
          '१. ब्याकडोर / Key Escrow को प्राविधिक विफलता',
          'एउटै ‘मास्टर की’ राख्दा त्यो विदेशी ह्याकरको प्रमुख निशाना बन्छ, र अपराधीले तुरुन्तै खुला–स्रोत विदेशी एप चलाउने हुँदा **इमानदार नागरिक र बैंकमात्र असुरक्षित** हुन्छन् ।',
        ],
        [
          '२. कानुनी विकल्प: वारेन्ट–आबद्ध मेटाडेटा र लक्षित उपकरण फरेन्सिक',
          '**संविधान धारा २८** जोगाउँदै अनुसन्धान सघाउन (१) अदालती वारेन्टमा **`X2` मेटाडेटा/CDR/लोकेसन** र अनइन्क्रिप्टेड क्लाउड ब्याकअप दिने, तथा (२) जघन्य अपराधमा विश्वव्यापी क्रिप्टोग्राफी नभाँची **लक्षित न्यायिक उपकरण फरेन्सिक** प्रयोग गर्नुपर्छ ।',
        ],
        [
          '३. संसदीय पारदर्शिता र फरेन्सिक क्षमता वृद्धि',
          'प्रहरी साइबर फरेन्सिक ल्याब र MLAT सहकार्य सुदृढ पार्दै वार्षिक वारेन्ट सङ्ख्या सार्वजनिक प्रतिवेदन अनिवार्य गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'बलियो E2EE सुरक्षित राख्दै वारेन्ट–आबद्ध मेटाडेटा र लक्षित उपकरण फरेन्सिक अपनाउनु नै आधुनिक सुरक्षित नीति हो ।',
    },
    rubric: [
      ['Proved golden-key escrow systemic national risk and criminal bypass onto un-backdoored apps', 'मास्टर-की ब्याकडोरको राष्ट्रिय जोखिम र अपराधीले खुला एप सार्ने तथ्य लेखेको'],
      ['Proposed lawful X2 metadata, cloud-backup access, and court-warranted endpoint forensics over breaking E2EE', 'E2EE नभाँची वारेन्ट X2 मेटाडेटा र लक्षित उपकरण फरेन्सिक विकल्प दिएको'],
      ['Included parliamentary/judicial warrant transparency reporting and CIB forensic/MLAT strengthening', 'पारदर्शी वारेन्ट प्रतिवेदन र फरेन्सिक/MLAT सुदृढीकरण जोडेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5291',
    questionType: 'Case Study',
    subject: 'Case Study: Zero-Downtime Billing Migration',
    marks: 10,
    sourceTitle: 'NTC Level 7 Syllabus — Distributed SQL Migration & Legacy Cutover',
    sourcePath: NTC_PDF,
    en: {
      title: 'Case Study: Migrating 20 Million Legacy Prepaid Records From Oracle RAC Monolith to Sharded Distributed SQL Without Billing Downtime',
      question:
        'NTC’s legacy 20-million-subscriber **Oracle RAC prepaid monolith** hits license and vertical scaling walls, yet the Board forbids multi-hour weekend maintenance outages because hospitals, digital wallets, and transport cards depend on 24/7 recharges. Architect the **zero-downtime live cutover** onto sharded **Distributed SQL (`CockroachDB / TiDB / Citus`)**.',
      introduction:
        'Live ledger migration at 20M-row scale fails fatally if a single paisa slips out of sync during the split-second primary write cutover.',
      sections: [
        [
          '1. Phase 1: Schema Mapping, Bulk Snapshot + Debezium CDC Sync',
          'Design shard keys strictly on **`subscriber_id` / `msisdn_hash`** avoiding hot partition bottlenecks. Export an **Oracle Flashback SCN consistent snapshot** into Distributed SQL, then stream real-time redo mutations continuously via **Oracle GoldenGate / Debezium CDC -> Kafka** until replication lag stays `< 50 ms`.',
        ],
        [
          '2. Phase 2: Shadow Reads & Automated Balance Reconciler',
          'Run **100% Envoy shadow-read/rating comparisons** between Oracle RAC and Distributed SQL, backed by a continuous **row-checksum Merkle reconciler** proving `0` balance discrepancies across all 20M accounts.',
        ],
        [
          '3. Phase 3: Staged Reverse-CDC Cutover (Instant Safe Rollback!)',
          'At 03:00 AM off-peak, drain in-flight requests cleanly for `< 2 seconds` (`fencing Oracle write token`), verify zero CDC lag, flip the write router to Distributed SQL in **canary batches (`1% -> 10% -> 100%`)**, and keep **Reverse CDC syncing back into Oracle standby** for 14 days—giving NTC an instant zero-data-loss emergency rollback switch if unexpected latency emerges.',
        ],
      ],
      conclusion:
        'SCN snapshots, CDC streaming, Merkle checksum audits, and 14-day reverse CDC enable fearless 20M-record ledger cutovers in under 2 seconds.',
    },
    ne: {
      title: 'केस स्टडी: डाउनटाइमविनै २ करोड प्रिपेड रेकर्ड पुरानो Oracle RAC बाट Sharded Distributed SQL मा सार्ने रणनीति',
      question:
        '२ करोड ग्राहक भएको पुरानो **Oracle RAC** लेजर २४सै घण्टा सेवा नरोकी (अस्पताल र वालेट रिचार्ज नटुटाई) शार्ड गरिएको **Distributed SQL** मा कसरी सुरक्षित रूपान्तरण गरिन्छ ? चरणबद्ध कटओभर खाका बनाउनुहोस् ।',
      introduction:
        'सक्रिय वित्तीय लेजर सार्दा एक सेकेन्डको सिङ्क गल्तीले लाखौँ ग्राहकको ब्यालेन्स फरक पर्न नदिन दोहोरो प्रमाणीकरण र रिभर्स–सिङ्क आवश्यक हुन्छ ।',
      sections: [
        [
          '१. Flashback SCN स्न्यापसट र `< ५०ms` Debezium CDC',
          '`subscriber_id` शार्ड कुञ्जी मिलाएर **Oracle SCN स्न्यापसट** लोड गरी **GoldenGate/Debezium CDC** बाट प्रत्यक्ष परिवर्तन निरन्तर सिङ्क राखिन्छ ।',
        ],
        [
          '२. Shadow-Read र २ करोड पङ्क्ति Checksum मिलान',
          'सार्नुअघि नै **Shadow तुलना** र मर्कल चेक्सम अडिटबाट २ करोडै खातामा शून्य पैसाले फरक नभएको प्रमाणित गरिन्छ ।',
        ],
        [
          '३. `< २ सेकेन्ड` कटओभर र १४–दिने Reverse-CDC जगेडा',
          'बिहान ३ बजे `< २ सेकेन्ड` इन–फ्लाइट ड्रेन गरी क्यानरी (१%->१००%) ट्राफिक सार्दै **१४ दिनसम्म पुरानो Oracle मा Reverse-CDC** चलाइराख्नाले आकस्मिक त्रुटिमा बिना क्षति पछाडि फर्कन मिल्छ ।',
        ],
      ],
      conclusion:
        'SCN+CDC, Shadow चेकसम र १४–दिने Reverse-CDC ले २ करोड ग्राहकको बिलिङ डाउनटाइमविनै सुरक्षित रूपान्तरण गर्छन् ।',
    },
    rubric: [
      ['Combined Oracle SCN snapshot with <50ms Debezium/GoldenGate CDC onto subscriber-sharded SQL', 'SCN स्न्यापसट र Debezium CDC सिङ्क तथा शार्ड कुञ्जी लेखेको'],
      ['Verified zero drift via Shadow reads and 20M-row checksum reconciliation pre-cutover', 'Shadow तुलना र २ करोड पङ्क्ति चेकसम मिलान प्रमाणित गरेको'],
      ['Executed <2s write flip with 14-day Reverse-CDC enabling instant zero-loss rollback', '<२s कटओभर र १४-दिने Reverse-CDC सुरक्षित रोलब्याक लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5292',
    questionType: 'Case Study',
    subject: 'Case Study: Airport RF Interference Hunting',
    marks: 10,
    sourceTitle: 'Telecommunications Act 2053 & NTA Spectrum Enforcement',
    sourcePath: NTC_PDF,
    en: {
      title: 'Case Study: Investigating Persistent 1800 MHz Uplink Interference Caused by Illegal Private Cell Boosters Near Tribhuvan Airport',
      question:
        'KPI dashboards across 18 LTE/NR sectors surrounding **Sinamangal / Airport perimeter** suddenly show catastrophic **UL RSSI noise floor rising from `-115 dBm` to `-82 dBm`**, slashing uplink speeds to 100 kbps and causing 18% VoLTE drops—yet spectrum sweeps show clean downlink carriers. Hunt down, prove, and resolve the interference jointly with NTA.',
      introduction:
        'Unlicensed wide-band bi-directional cell boosters (`repeaters`) installed in hotels and basements self-oscillate wildly, blinding macro base-station uplink receivers across kilometers.',
      sections: [
        [
          '1. Diagnosing Uplink Desensitization & Timing-Advance Localization',
          'High **UL Interference Power (`IoT / RTWP`)** across neighboring sectors while DL remains healthy signals **wideband uplink transmitter oscillation** (usually illegal un-filtered hotel/basement mobile boosters or damaged RF splitters). Use OSS **PRB-level spectrum waterfall captures** across multiple synchronized gNBs/eNBs (`TDOA triangulation`) and narrow directional Yagi **PIM/Spectrum Analyzer drive-walking** around Sinamangal/Gaushala alleys—tracking rising continuous `-82 dBm` broadband 1800 MHz UL floor straight to the offending building facade.',
        ],
        [
          '2. Joint NTA Enforcement & Lawful Technical Remediation',
          'Under **Telecommunications Act 2053**, private parties cannot operate unauthorized active RF boosters! Coordinate a **joint NTC + NTA + Police Inspection Team** with calibrated spectrum captures, seal/confiscate the oscillating non-type-approved booster under legal Muchulka, and offer the compliant hotel **engineered licensed Indoor Building Solution (IBS / Small Cell / Wi-Fi Calling)** so guests enjoy coverage cleanly without jamming airport neighborhoods.',
        ],
      ],
      conclusion:
        'OSS RTWP TDOA triangulation, directional Yagi hunting, joint NTA seizure, and legitimate IBS/VoWiFi onboarding restore clean airport uplink performance.',
    },
    ne: {
      title: 'केस स्टडी: त्रिभुवन विमानस्थलवरपर अवैध मोबाइल बूस्टरले १८०० MHz अपलिङ्क जाम गर्दाको पहिचान र कारबाही',
      question:
        'सिनामङ्गल र विमानस्थलवरपरका १८ सेलमा अचानक अपलिङ्क न्वाइज `-115 dBm` बाट `-82 dBm` पुगेर १८% कल ड्रप हुन थालेको छ, तर डाउन्लिङ्क सफा छ । अवैध रिपिटर खोज्ने, प्रमाणित गर्ने र कानुनी कारबाही गर्ने चरण लेख्नुहोस् ।',
      introduction:
        'होटल वा बेसमेन्टमा राखिने गुणस्तरहीन अवैध रिपिटरले आत्म–दोलन (Oscillation) गरेर किलोमिटरौँ परका टावरको अपलिङ्क कान बहिरो पारिदिन्छन् ।',
      sections: [
        [
          '१. OSS RTWP ट्रायाङ्गुलेसन र दिशात्मक यागी खोजी',
          'सबै छिमेकी टावरको **PRB वाटरफल (`RTWP`) र TDOA** बाट शङ्कास्पद क्षेत्र साँघुरो पारी दिशात्मक यागी एन्टेना र स्पेक्ट्रम एनालाइजर बोकेर हिँड्दा अवैध १८०० MHz उत्सर्जन भइरहेको भवन सटिक फेला पर्छ ।',
        ],
        [
          '२. NTA संयुक्त जफत र वैधानिक IBS/VoWiFi समाधान',
          'दूरसञ्चार ऐन २०५३ अनुसार अनुमतिविना सक्रिय बूस्टर चलाउन नपाइने हुँदा **NTA र प्रहरीसहित संयुक्त मुचुल्का** बाट अवैध यन्त्र जफत गरी उक्त होटललाई इजाजतप्राप्त **IBS/Small Cell वा VoWiFi** जडान गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'TDOA/यागी पहिचान, NTA संयुक्त कारबाही र वैध IBS समाधानले विमानस्थलवरपरको अपलिङ्क गुणस्तर तुरुन्त सुधार्छन् ।',
    },
    rubric: [
      ['Identified wideband UL RTWP noise floor rise as oscillating unlicensed repeater interference', 'डाउन्लिङ्क सफा तर UL RTWP -82 dBm उठ्नु अवैध रिपिटर दोलन भएको पहिचान गरेको'],
      ['Used PRB waterfall TDOA triangulation plus directional Yagi spectrum analyzer localization', 'PRB वाटरफल TDOA र यागी स्पेक्ट्रम एनालाइजरबाट भवन खोज्ने विधि लेखेको'],
      ['Executed joint NTA/Police Muchulka seizure and offered compliant IBS/VoWiFi replacement', 'NTA संयुक्त जफत कारबाही र वैध IBS/VoWiFi समाधान प्रस्ताव गरेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5293',
    questionType: 'Case Study',
    subject: 'Case Study: High-Traffic Ingress Meltdown',
    marks: 10,
    sourceTitle: 'NTC Level 7 Syllabus — High-Concurrency Ingress, K8s & Caching',
    sourcePath: NTC_PDF,
    en: {
      title: 'Case Study: Resolving Critical Memory Leak Crashing K8s Ingress Controllers During SEE Results Traffic Surge',
      question:
        'At 4:00 PM on **SEE National Results day**, 1.5 million students/parents hammer NTC’s `see.ntc.net.np` web/SMS API simultaneously (`120k RPS`). Within 6 minutes, **NGINX/Envoy K8s Ingress pods begin `OOMKilled` crash-looping** every 90 seconds from an unclosed per-request telemetry/buffer leak while the backend SQL pool locks up under retry thundering herds. Save the national results launch within 20 minutes.',
      introduction:
        'Public exam surges punish uncached dynamic queries, unbounded ingress buffers, and synchronized client retry storms.',
      sections: [
        [
          '1. Immediate 10-Minute Edge Offload & `OOMKilled` Stabilization',
          '**Stop Thundering Herd & Memory Bleed**: Switch result lookups from dynamic DB joins straight onto **immutable static/CDN edge KV JSON blobs (`Cloudflare/Edge Varnish` or pre-baked Redis hash per symbol number)**—absorbing 99% of 120k RPS at the edge! Simultaneously scale Ingress pods horizontally (`HPA`), raise memory ceilings slightly (`GOMEMLIMIT` / disable leaky Lua trace module temporarily), and enable **exponential jitter + `Retry-After` `429` shedding** to break retry loops.',
        ],
        [
          '2. Root-Cause Go/C++ Ingress Memory Leak Profiling',
          'Attach live **`pprof` heap profiles** (`kubectl debug` against one isolated canary pod) to capture leaking goroutines/unclosed HTTP response bodies (`resp.Body.Close()` / unbounded Prometheus high-cardinality `symbol_no` labels exploding RAM!), deploying the patched digest image safely via rolling surge.',
        ],
        [
          '3. Permanent Exam-Day Readiness Architecture',
          'Pre-shard static SEE JSON/SQLite read-replicas weeks ahead, ban high-cardinality request IDs inside ingress Prometheus labels forever, and run `k6` 2× load rehearsals before results day.',
        ],
      ],
      conclusion:
        'Shifting symbol-number lookups onto CDN/Redis edge caches, stopping high-cardinality telemetry leaks, and enforcing `Retry-After` jitter keep SEE results blazing fast.',
    },
    ne: {
      title: 'केस स्टडी: SEE नतिजा दिन १२०k RPS चापमा K8s Ingress `OOMKilled` क्र्यास समाधान',
      question:
        'SEE नतिजा प्रकाशित हुनासाथ १५ लाख अभिभावक/विद्यार्थीले एकैसाथ `see.ntc.net.np` खोल्दा ६ मिनेटमै **K8s Ingress पडहरू मेमोरी चुहावटले `OOMKilled` क्र्यास** हुन थाले र डेटाबेस अड्कियो । २० मिनेटभित्र सेवा जोगाउने र बग सुधार्ने कार्ययोजना लेख्नुहोस् ।',
      introduction:
        'राष्ट्रिय परीक्षा नतिजामा प्रत्येक सिम्बोल नम्बरका लागि गतिशील SQL क्वेरी र अनियन्त्रित प्रोक्सी बफर चलाउँदा प्रणाली केही मिनेटमै ढल्छ ।',
      sections: [
        [
          '१. १० मिनेटमै Edge CDN/Redis क्यासिङ र `Retry-After` रक्षा',
          'सबै नतिजालाई सिधै **Edge CDN/Varnish वा पूर्व–लोड Redis ह्यास** मा सारेर ९९% चाप डेटाबेसबाहिरै थाम्नुपर्छ; साथै त्रुटिपूर्ण लुआ/ट्रेसिङ मोड्युल अस्थायी बन्द गरी **`Retry-After` सहितको `429`** बाट रिट्राई आँधी रोक्नुपर्छ ।',
        ],
        [
          '२. `pprof` हिप प्रोफाइलिङ र उच्च–कार्डिनालिटी लेबल सुधार',
          'एउटा आइसोलेटेड पडमा **`pprof`** चलाएर नबन्द गरिएका बफर वा Prometheus मा `symbol_no` राख्दा भएको **High-Cardinality RAM विस्फोट** पत्ता लगाई रोलिङ प्याच गरिन्छ ।',
        ],
        [
          '३. पूर्व–परीक्षा लोड तयारी',
          'नतिजाअगावै स्ट्याटिक एज–JSON तयार राख्ने र `k6` बाट २× लोड रिहर्सल अनिवार्य गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'एज–क्यासिङ, उच्च–कार्डिनालिटी मेट्रिक्स निषेध र जिटर–रिट्राई नियन्त्रणले SEE जस्ता विशाल राष्ट्रिय चाप सहजै पचाउँछन् ।',
    },
    rubric: [
      ['Shifted 120k RPS dynamic DB lookups to pre-baked Edge CDN/Redis hashes + Retry-After jitter', 'गतिशील DB हटाई Edge CDN/Redis क्यास र Retry-After सुरक्षा लेखेको'],
      ['Diagnosed high-cardinality Prometheus label/unclosed buffer leaks via live pprof heap capture', 'pprof हिप प्रोफाइलिङ र उच्च-कार्डिनालिटी/बफर चुहावट पहिचान लेखेको'],
      ['Institutionalized static pre-sharded exam hosting and 2x k6 load rehearsals pre-launch', 'पूर्व-तयार स्ट्याटिक होस्टिङ र २x k6 लोड अभ्यास लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5294',
    questionType: 'Case Study',
    subject: 'Case Study: Sovereign Nepali AI Grievance Triage',
    marks: 10,
    sourceTitle: 'Privacy Act 2075 & NTC AI System Architecture',
    sourcePath: ETA_PDF,
    en: {
      title: 'Case Study: Designing Sovereign Nepali Speech-to-Text AI Grievance Triage Inside NTC Call Center Within Data-Residency Law',
      question:
        'NTC handles 60,000 daily support complaints across `1498`, Viber/WhatsApp, and rural regional dialects (*Maithili, Bhojpuri, Doteli, Tamang-accented Nepali*). The Board asks you to deploy an automated **AI Grievance Triage & Routing engine** strictly **inside Nepal’s borders (`GIDC/NTC Cloud`)**, blocking citizen PII leakage while guaranteeing high accuracy on financial/billing complaints.',
      introduction:
        'Deploying citizen-grievance AI responsibly demands strict in-country data residency, deterministic PII redaction, and safe human-in-the-loop escalation for billing disputes.',
      sections: [
        [
          '1. Sovereign Compute & Multi-Dialect Streaming ASR Stack',
          'Reject external US/EU cloud LLM APIs outright to preserve **Privacy Act 2075** sovereignty. Deploy quantized open-weights **Nepali–English–Regional Conformer/Whisper ASR** + **sovereign 8B/14B vLLM models** (`FP8/INT4`) inside NTC’s Kathmandu GPU cluster (`Kathmandu-DR Pokhara failover`), fine-tuned on anonymized Maithili/Bhojpuri/Far-West regional dialect audio.',
        ],
        [
          '2. PII Redaction Pipeline & Deterministic Routing Guardrails',
          'Before any transcript reaches analytical logs or LLM classifiers, an on-prem **NER/Regex PII Scrubber** masks `Citizenship ID, DOB, full balance` cleanly. The triage model classifies intent strictly into structured JSON routes (`FTTH LOS -> Regional Field Ops`, `Double Charge -> Human Billing Tier-2`, `Tower Down -> NOC Cluster`)—never granting the AI autonomous authority to close complaints or alter balances!',
        ],
        [
          '3. Fairness Audits & Continuous Human-in-the-Loop Evaluation',
          'Mandate monthly **dialect equity WER audits** so rural callers receive equal routing accuracy as Kathmandu Nepali speakers, plus instant `"Press 0 for Human"` escape hatches.',
        ],
      ],
      conclusion:
        'Sovereign GPU hosting, regional dialect fine-tuning, deterministic PII redaction, and human-gated billing escalations build ethical citizen AI.',
    },
    ne: {
      title: 'केस स्टडी: डेटा सार्वभौमसत्ता ऐनभित्रै स्वदेशी नेपाली एआई गुनासो वर्गीकरण प्रणाली डिजाइन',
      question:
        'दैनिक ६०,००० कल तथा सन्देश (मैथिली, भोजपुरी, डोटेली लबजसमेत) व्यवस्थापन गर्न विदेशी क्लाउडमा डेटा नपठाई **नेपालभित्रै (GIDC/NTC)** गोपनीयता–सुरक्षित **एआई गुनासो वर्गीकरण प्रणाली** डिजाइन गर्नुहोस् ।',
      introduction:
        'नागरिकका आवाज र बिलिङ गुनासा विदेशी एपीआईमा नपठाई स्वदेशी GPU भित्रै क्षेत्रीय भाषिक समावेशीतासहित सञ्चालन गर्नु नीतिगत र प्राविधिक आवश्यकता हो ।',
      sections: [
        [
          '१. स्वदेशी GPU र बहु–लबज स्ट्रिमिङ ASR/LLM',
          'गोपनीयता ऐन २०७५ अनुसार विदेशी API निषेध गरी काठमाडौँ/पोखरा स्वदेशी क्लस्टरमै **बहु–लबज फाइन–ट्युन्ड नेपाली Whisper ASR** र क्वान्टाइज्ड **vLLM** चलाउनुपर्छ ।',
        ],
        [
          '२. PII मास्किङ र मानवीय–नियन्त्रित राउटिङ',
          'लगिङअघि स्थानीय **PII स्क्रबर** ले नागरिकता/खाता नम्बर छोप्छ र एआईले केवल संरचित श्रेणी (`FTTH LOS -> फिल्ड`, `बिल विवाद -> मानवीय अधिकारी`) मा पठाउँछ, तर आफैँ पैसा चलाउने वा टिकट बन्द गर्ने अधिकार पाउँदैन ।',
        ],
        [
          '३. भाषिक निष्पक्षता अडिट र मानवीय विकल्प',
          'मासिक रूपमा ग्रामीण लबज शुद्धता अडिट र तत्काल **"० थिचेर कर्मचारीसँग बोल्ने"** सुविधा अनिवार्य राख्नुपर्छ ।',
        ],
      ],
      conclusion:
        'स्वदेशी GPU होस्टिङ, PII स्क्रबिङ र मानवीय स्वीकृतिले नैतिक र समावेशी नागरिक सेवा एआई निर्माण गर्छन् ।',
    },
    rubric: [
      ['Enforced strictly domestic NTC/GIDC GPU hosting with dialect-tuned Conformer/Whisper + vLLM', 'स्वदेशी GPU मा क्षेत्रीय लबजसहितको Whisper/vLLM होस्टिङ लेखेको'],
      ['Placed deterministic PII scrubbers and forbade autonomous AI billing mutations/ticket closures', 'PII स्क्रबर र एआईलाई बिलिङ/टिकट बन्द गर्न नदिने सुरक्षा लेखेको'],
      ['Scheduled monthly regional dialect equity audits and Press-0 human fallback escape hatches', 'क्षेत्रीय लबज निष्पक्षता अडिट र मानवीय विकल्प जोडेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5295',
    questionType: 'Case Study',
    subject: 'Case Study: Capstone National 5G & Cloud Exchange',
    marks: 10,
    sourceTitle: 'NTC Level 7 Capstone — Inter-Carrier 5G Core, Disaster Roaming & Sovereign Cloud',
    sourcePath: NTC_PDF,
    en: {
      title: 'Case Study (Capstone): Architecting Nepal’s Resilient Multi-Operator Inter-Carrier 5G Core, Disaster Roaming & Sovereign Cloud Exchange',
      question:
        'Synthesize your entire telecom, cloud, security, and regulatory architecture into a **10-year National Blueprint** connecting NTC, rival MNOs, ISPs (`NPIX`), hydropower/hospital critical slices, and **GIDC Sovereign Cloud** across earthquakes, cross-border fiber cuts, and AI growth.',
      introduction:
        'Fragmented operator silos waste scarce national fiber, power, and spectrum; a coordinated sovereign architecture converts Nepal’s challenging terrain into a resilient digital backbone.',
      sections: [
        [
          '1. Multi-Corridor Optical & NPIX Sovereign Exchange Layer',
          'Unify domestic peering at distributed **NPIX nodes (Kathmandu, Pokhara, Biratnagar, Nepalgunj)** alongside **KMZ-audited SRLG-disjoint international gateways** spanning West/Central India, Bangladesh Kuakata cables, and Northern China rings—eliminating domestic tromboning while securing `99.999%` international diversity.',
        ],
        [
          '2. Federated 5G SA Core, O-RAN Sharing & Disaster Roaming Mesh',
          'Standardize on **3GPP Rel-17 SBA**, **GNSS/PTP TDD frame synchronization**, **SRv6 uSID slicing**, and **active MOCN RAN-sharing** across remote Humla/Dolpa solar-wind microgrids so one off-grid tower serves *every* Nepali citizen via instant **Disaster Roaming**, secured by **SEPP JWE**, **eBPF zero-trust microsegmentation**, and **ETSI X1/X2/X3 warrant-gated LI**.',
        ],
        [
          '3. Geo-Distributed Sovereign Cloud, PQC PKI & AI Governance',
          'Anchor citizen DPI registries (`NID`, `ISO 20022 Payments`, `Consent Artifacts`) across **3-region Raft Active-Active (`Kathmandu–Pokhara–Kohalpur`) Kata/Confidential-VM clouds** (`PUE < 1.35` economizers), protected by **Air-Gapped WORM Cyber Vaults**, **OCC Hybrid Post-Quantum PKI**, and **on-prem Nepali Speech/GraphRAG AI**.',
        ],
      ],
      conclusion:
        'Combining SRLG-diverse optical corridors, shared solar-wind 5G MOCN towers, active-active sovereign cloud zones, and PQC-hardened DPI delivers an unbreakable Digital Nepal.',
    },
    ne: {
      title: 'केस स्टडी (क्यापस्टोन): नेपालको लचिलो अन्तर–अपरेटर 5G कोर, विपद् रोमिङ र सार्वभौम क्लाउड एक्सचेन्ज खाका',
      question:
        'भूकम्प, सीमापार फाइबर कटौती र एआई युगको चुनौती सामना गर्न NTC, अन्य अपरेटर, **NPIX**, महत्त्वपूर्ण ऊर्जा/स्वास्थ्य स्लाइस र **GIDC सार्वभौम क्लाउड** जोड्ने १०–वर्षे एकीकृत राष्ट्रिय ब्लुप्रिन्ट तयार पार्नुहोस् ।',
      introduction:
        'छरिएका एकल पूर्वाधारको सट्टा साझा बहु–नाका फाइबर, सक्रिय टावर साझेदारी र त्रि–क्षेत्रीय क्लाउडले मात्र नेपालको भौगोलिक जोखिममा ९९.९९९% डिजिटल निरन्तरता दिन सक्छन् ।',
      sections: [
        [
          '१. बहु–नाका अप्टिकल र क्षेत्रीय NPIX तह',
          'काठमाडौँ, पोखरा, विराटनगर र नेपालगन्जमा **NPIX पियरिङ** जोड्दै भारत, बङ्गलादेश र चीनतर्फ **KMZ SRLG–पृथक् अन्तर्राष्ट्रिय मार्ग** बाट ९९.९९९% उपलब्धता कायम गरिन्छ ।',
        ],
        [
          '२. साझा 5G SA, सोलार–वायु MOCN र विपद् रोमिङ',
          'दुर्गम हिमाली क्षेत्रमा **सोलार–वायु माइक्रोग्रिड MOCN टावर साझेदारी**, GNSS/PTP समकालिक TDD, **SRv6 uSID स्लाइस**, **SEPP सुरक्षा** र न्यायिक वारेन्ट–आबद्ध **X1/X2/X3** प्रणाली एकीकृत गरिन्छ ।',
        ],
        [
          '३. ३–क्षेत्रीय सार्वभौम क्लाउड, PQC PKI र स्वदेशी एआई',
          'काठमाडौँ–पोखरा–कोहलपुर **Raft Active-Active (`PUE < १.३५`)** क्लाउडभित्र NID/भुक्तानी DPI रेल, **Air-Gapped WORM भल्ट**, **हाइब्रिड PQC PKI** र स्वदेशी **नेपाली Speech/GraphRAG** सञ्चालन गरिन्छ ।',
        ],
      ],
      conclusion:
        'विविध अन्तर्राष्ट्रिय मार्ग, साझा हरित ५जी टावर र क्वान्टम–सुरक्षित सार्वभौम क्लाउड नै बलियो डिजिटल नेपालको प्राविधिक मेरुदण्ड हुन् ।',
    },
    rubric: [
      ['Integrated multi-city NPIX domestic peering with KMZ SRLG-disjoint international optical corridors', 'क्षेत्रीय NPIX र KMZ SRLG-पृथक् बहु-नाका अप्टिकल मार्ग जोडेको'],
      ['Combined shared solar-wind MOCN 5G RAN, SRv6 slicing, SEPP roaming security, and warranted LI', 'साझा सोलार-वायु MOCN ५जी, SRv6 स्लाइस, SEPP र वारेन्ट-आबद्ध LI लेखेको'],
      ['Unified 3-region Raft sovereign cloud, WORM cyber vaults, hybrid PQC PKI, and local Nepali AI', '३-क्षेत्रीय Raft क्लाउड, WORM भल्ट, PQC PKI र स्वदेशी नेपाली एआई समेटेको'],
    ],
  }),
];
