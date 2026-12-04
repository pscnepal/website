import { ntcWQ } from './writtenFactory';
import type { WrittenQuestion } from './types';

const NTC_PDF =
  'https://psc.gov.np/site_uploads/course/20231110070338654dd5cad73731.pdf';

export const NTC_BATCH_G_QUESTIONS: WrittenQuestion[] = [
  ntcWQ({
    id: 'PSC-WR-5176',
    subject: '5G NR Radio Access & TDD Synchronization',
    marks: 10,
    sourceTitle: 'NTC Level 7 Syllabus — 5G NR Physical Layer & TDD Synchronization',
    sourcePath: NTC_PDF,
    en: {
      title: '5G NR Flexible Numerology ($\\mu=0..3$), Bandwidth Parts (BWP) & Cross-Operator TDD Slot Alignment',
      question:
        'Explain how **5G NR flexible numerology** ($\\Delta f = 15 \\cdot 2^\\mu\\text{ kHz}$) and **Bandwidth Parts (BWPs)** serve diverse IoT and eMBB handsets on a single 100 MHz C-band carrier, and diagnose **cross-link interference (CLI)** when adjacent Nepali operators deploy unsynchronized TDD UL/DL patterns.',
      introduction:
        'Unlike fixed 15 kHz LTE subcarriers, 5G NR scales time-frequency grids dynamically—yet shared unpaired TDD spectrum demands strict inter-operator timing coordination.',
      sections: [
        [
          '1. Flexible Numerology ($\\mu$) & Dynamic Bandwidth Parts',
          '**Scalable Subcarrier Spacing (SCS)**: **$\\mu=0$ (15 kHz, 1 ms slot)** maximizes rural macro coverage and battery life; **$\\mu=1$ (30 kHz, 0.5 ms slot)** dominates 3.5 GHz urban C-band balancing phase-noise immunity and low URLLC latency; **$\\mu=2,3$ (60/120 kHz)** combat high Doppler/phase noise in mmWave bands.',
          '**Bandwidth Parts (BWP)**: Budget RedCap sensors cannot sample a full 100 MHz FFT continuously without draining batteries. The gNB parks idle/IoT devices on a narrow **default BWP** (e.g., 10–20 MHz) and switches via DCI signaling in sub-milliseconds to a **100 MHz wideband BWP** only during active bursts.',
        ],
        [
          '2. Unsynchronized TDD Cross-Link Interference (CLI) & NTA Synchronization',
          'If NTC transmits downlink (`DL`) on 3.5 GHz while an adjacent operator on neighboring 3.5 GHz channels listens uplink (`UL`), high-power macro gNB **DL-to-gNB UL interference** (`BS-to-BS CLI`) desensitizes adjacent receivers across tens of kilometers—especially along line-of-sight Himalayan valley rims! Regulatory **NTA TDD Frame Synchronization** mandates unified **DDDSU / 7:3 patterns** synced to **1588v2 PTP + GNSS** (`\\pm 1.5\\ \\mu\\text{s}` phase alignment) plus guard-symbol blanks.',
        ],
      ],
      conclusion:
        'Dynamic BWPs slash device battery drain across wideband NR carriers, while NTA-enforced GNSS/PTP TDD slot synchronization prevents devastating cross-operator CLI.',
    },
    ne: {
      title: '5G NR न्युमेरोलोजी ($\\mu=0..3$), Bandwidth Parts (BWP) र अपरेटरबीचको TDD समन्वय',
      question:
        'एउटै १०० MHz C-ब्यान्डमा IoT र उच्च-गति स्मार्टफोन चलाउन **5G NR न्युमेरोलोजी** र **BWP** कसरी सहयोगी हुन्छन् ? दुई अपरेटरबीचको असंगत TDD ढाँचाले ल्याउने **Cross-Link Interference (CLI)** र समाधान लेख्नुहोस् ।',
      introduction:
        '५जी एनआरको लचकदार सब–क्यारियर स्पेसिङले दक्षता बढाए पनि अनपेयर्ड TDD ब्यान्डमा समय–तालिका नमिल्दा टावरहरू एकअर्कामा जुध्छन् ।',
      sections: [
        [
          '१. न्युमेरोलोजी ($\\mu$) र गतिशील BWP',
          'ग्रामीण म्याक्रोमा १५ kHz ($\\mu=0$), सहरी ३.५ GHz मा **३० kHz ($\\mu=1$, ०.५ ms स्लट)** र mmWave मा १२० kHz चल्छ । ब्याट्री जोगाउन **BWP** ले सामान्य अवस्थामा सानो १०–२० MHz ब्यान्डमा राखेर ठूला डाउनलोडमा मात्र तुरुन्त १०० MHz खोल्छ ।',
        ],
        [
          '२. असंगत TDD हस्तक्षेप (CLI) र NTA समन्वय',
          'एउटा अपरेटरले डाउनलोड (DL) पठाउँदा नजिकै अर्कोको अपलिङ्क (UL) सुन्ने बेला परेमा **BS-to-BS हस्तक्षेप** ले पूरै नेटवर्क जाम हुन्छ । त्यसैले प्राधिकरणले GNSS/PTP (`±1.5 µs`) मा बाँधिएको समान **DDDSU TDD प्याटर्न** अनिवार्य गर्छ ।',
        ],
      ],
      conclusion:
        'BWP ऊर्जा बचत र समकालिक TDD स्लट ढाँचाले ५जी स्पेक्ट्रमको पूर्ण क्षमता सुरक्षित गर्छन् ।',
    },
    rubric: [
      ['Mapped mu=0..3 SCS trade-offs and dynamic narrow-to-wideband BWP battery savings', 'न्युमेरोलोजी mu=0..3 र BWP ऊर्जा बचत स्पष्ट पारेको'],
      ['Diagnosed adjacent-operator TDD BS-to-BS CLI and GNSS/PTP +/-1.5 us frame sync fixes', 'असंगत TDD ले निम्त्याउने CLI र GNSS/PTP समय समन्वय समाधान लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5177',
    subject: '5G Spectrum Migration',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — LTE-to-5G Migration Strategies',
    sourcePath: NTC_PDF,
    en: {
      title: 'Dynamic Spectrum Sharing (DSS) LTE–NR Overhead vs Clean FDD Carrier Refarming in Nepal',
      question:
        'Should NTC enable **Dynamic Spectrum Sharing (DSS)** across legacy 1800 MHz LTE carriers to advertise broad 5G coverage maps, or execute staged **clean FDD carrier refarming**? Quantify DSS control-channel overhead and coverage trade-offs.',
      introduction:
        'Operators face fierce marketing pressure to light up "5G" icons nationwide before greenfield mid-band C-band reaches rural hills.',
      sections: [
        [
          '1. DSS Time-Frequency Multiplexing Overhead',
          '**DSS** dynamically time/frequency-shares a single 20 MHz 1800 MHz channel between LTE and 5G NR at 1 ms granularity, placing NR PDSCH around mandatory LTE **CRS (Cell-Specific Reference Signals)**, PDCCH, and MBSFN subframes. Because LTE CRS stays permanently "always-on", DSS wastes **15–25% aggregate spectral efficiency** and increases PDCCH scheduling contention—often leaving DSS "5G" users slower than native LTE-A!',
        ],
        [
          '2. Strategic Clean Refarming in Nepal Context',
          'As 5G handset penetration crosses critical thresholds (~35%+), **clean 10–15 MHz refarming** (dedicating clean NR FDD low/mid-band while shrinking LTE gracefully) removes CRS pollution, maximizes NR **256-QAM / SUL** uplink reach across hilly terrain, and reserves DSS strictly as a temporary urban launch bridge.',
        ],
      ],
      conclusion:
        'DSS sacrifices up to a quarter of precious FDD capacity to always-on LTE CRS; phased clean refarming delivers genuine 5G performance gains.',
    },
    ne: {
      title: 'नेपालमा Dynamic Spectrum Sharing (DSS) को ओभरहेड बनाम स्वच्छ 5G क्यारियर रिफार्मिङ',
      question:
        'पुरानो १८०० MHz LTE ब्यान्डमै **DSS** खोलेर ५जी विस्तार गर्नु उचित हुन्छ कि चरणबद्ध **Clean FDD Refarming** ? DSS को नियन्त्रण–च्यानल नोक्सानी र गुणस्तर तुलना गर्नुहोस् ।',
      introduction:
        'नयाँ स्पेक्ट्रम ग्रामीण भेगमा पुग्नुअघि नै ५जी कभरेज देखाउने लोभमा DSS प्रयोग गर्दा विद्यमान ४जी क्षमता प्रभावित हुन सक्छ ।',
      sections: [
        [
          '१. DSS र सधैँ सक्रिय LTE CRS को ओभरहेड',
          '**DSS** मा LTE का स्थायी **CRS** र नियन्त्रण सिग्नल छल्दै ५जी पठाउनुपर्दा **१५–२५% स्पेक्ट्रम दक्षता खेर** जान्छ र प्रयोगकर्ताले वास्तविक ५जी गति नपाउने समस्या आउँछ ।',
        ],
        [
          '२. नेपालका लागि चरणबद्ध स्वच्छ रिफार्मिङ',
          '५जी फोनको सङ्ख्या बढेसँगै पुरानो प्रविधि घटाउँदै **स्वच्छ १०–१५ MHz ब्यान्ड** सिधै NR FDD का लागि छुट्याउँदा CRS अवरोध हटेर पहाडी क्षेत्रमा बलियो अपलिङ्क र उच्च गति मिल्छ ।',
        ],
      ],
      conclusion:
        'DSS केवल अल्पकालीन पुल मात्र हो; दीर्घकालीन दक्षताका लागि स्वच्छ स्पेक्ट्रम रिफार्मिङ नै उत्तम विकल्प हो ।',
    },
    rubric: [
      ['Quantified 15-25% DSS capacity penalty due to always-on LTE CRS and PDCCH contention', 'LTE CRS का कारण DSS मा १५-२५% क्षमता नोक्सानी हुने तथ्य लेखेको'],
      ['Justified phased clean FDD refarming aligned with handset penetration and hilly SUL gains', 'ह्यान्डसेट वृद्धिअनुसार स्वच्छ रिफार्मिङ रणनीति प्रस्तुत गरेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5178',
    subject: '5G Core User-Plane Scaling',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — 5GC SBA, SMF & Distributed UPF',
    sourcePath: NTC_PDF,
    en: {
      title: '5G Core Distributed I-UPF / ULCL Session Breakout & N4 PFCP Control-Plane Scaling',
      question:
        'Explain how a 5G Core **SMF** orchestrates **Intermediate UPFs (I-UPF)** and **Uplink Classifiers (ULCL)** to route Kathmandu/Pokhara regional MEC traffic locally while preserving centralized home IP anchoring—and diagnose **N4 (PFCP)** control-plane scaling bottlenecks.',
      introduction:
        'Centralizing all user traffic through Kathmandu’s central core doubles fiber backhaul load and breaks low-latency edge applications.',
      sections: [
        [
          '1. ULCL & Branching-Point Session Breakout',
          'In 5G **CUPS**, the **SMF** inserts an edge **ULCL UPF** along the PDU session path over **N4 (PFCP)**. Using Packet Detection Rules (**PDRs**), local MEC destination prefixes break out directly via a **Local PSA-UPF** inside regional data centers (e.g., Pokhara/Biratnagar), while general internet/voice traffic forwards seamlessly across **N9** to the central anchor **PSA-UPF** without dropping subscriber IP continuity.',
        ],
        [
          '2. N4 PFCP Heartbeats & FAR/PDR Rule Churn',
          'During mass mobility or tower outages, thousands of PFCP `Session Modification` messages can overwhelm SMF-UPF UDP sockets. Scaling demands **PFCP association load balancing**, compact wildcard PDR grouping, stateless edge UPF re-sync, and hardware SmartNIC **PDR/FAR flow offload**.',
        ],
      ],
      conclusion:
        'ULCL edge breakout trims inter-city optical backhaul while decoupled PFCP rule batching keeps regional UPF pools resilient.',
    },
    ne: {
      title: '5G Core मा क्षेत्रीय I-UPF / ULCL ब्रेकआउट र N4 PFCP कन्ट्रोल–प्लेन स्केलिङ',
      question:
        'पोखरा वा विराटनगरको क्षेत्रीय MEC ट्राफिक काठमाडौँ नपुर्‍याई स्थानीय स्तरमै पठाउन **I-UPF/ULCL** ले कसरी काम गर्छ ? **N4 (PFCP)** कन्ट्रोल–प्लेन चाप कसरी व्यवस्थापन गरिन्छ ?',
      introduction:
        'सबै डेटा ट्राफिक केन्द्रीय कोरमा तान्दा ब्याकहल फाइबर भरिने र एज कम्प्युटिङको न्यून–लेटेन्सी लक्ष्य नष्ट हुने जोखिम रहन्छ ।',
      sections: [
        [
          '१. ULCL र स्थानीय PSA-UPF ब्रेकआउट',
          '**SMF** ले N4 इन्टरफेसमार्फत **ULCL UPF** मा PDR नियम राखेर स्थानीय MEC ट्राफिक क्षेत्रीय **Local PSA-UPF** बाटै बाहिर पठाउँछ र बाँकी ट्राफिक **N9** हुँदै मुख्य एङ्करमा पुर्‍याउँछ ।',
        ],
        [
          '२. N4 PFCP नियम चाप र हार्डवेयर अफलोड',
          'विपद् वा धेरै युजर सर्दा आउने `PFCP Modification` आँधी थाम्न PFCP लोड ब्यालेन्सिङ, वाइल्डकार्ड PDR नियम र SmartNIC हार्डवेयर फ्लो अफलोड प्रयोग गरिन्छ ।',
        ],
      ],
      conclusion:
        'ULCL ब्रेकआउटले लामो फाइबर ब्याकहल बचत गर्छ भने व्यवस्थित PFCP ले क्षेत्रीय कोर स्थिर राख्छ ।',
    },
    rubric: [
      ['Explained SMF N4 PDR steering via ULCL local PSA-UPF alongside central N9 anchor', 'SMF N4 बाट ULCL स्थानीय ब्रेकआउट र N9 एङ्कर स्पष्ट पारेको'],
      ['Addressed PFCP signaling storm mitigation via wildcard PDRs and SmartNIC offload', 'PFCP सिग्नलिङ चाप र हार्डवेयर अफलोड समाधान लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5179',
    subject: '5G Self-Healing & Closed-Loop Automation',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — 5GC NWDAF & Autonomous Networks',
    sourcePath: NTC_PDF,
    en: {
      title: '5G NWDAF Analytics Function Driving Closed-Loop SLA Assurance & Proactive Congestion Relief',
      question:
        'How does **3GPP Rel-16/17 NWDAF (Network Data Analytics Function)** turn raw SMF, AMF, UPF, and OAM telemetry into **closed-loop self-healing actions** across NTC’s 5G Core without brittle human threshold scripts?',
      introduction:
        'Manual NOC dashboards react minutes after subscriber QoS drops; 5G Service-Based Architecture integrates ML analytics natively as a core NF.',
      sections: [
        [
          '1. NWDAF Subscription & Data Collection Pipeline',
          'Split logically into **AnLF** (Analytics Logical Function for real-time inference) and **MTLF** (Model Training), **NWDAF** subscribes over SBA REST APIs (`Nnwdaf_EventsSubscription`) to AMF mobility events, SMF session drops, UPF user-plane congestion (**DCCF** / **ADRF**), and RAN PM counters—computing **Network Slice Load**, **UE Abnormal Behavior**, and **Predicted QoS Sustainability** metrics.',
        ],
        [
          '2. Closed-Loop Policy Enforcement (PCF / NSSF / SON)',
          'When NWDAF predicts an impending slice bottleneck at a stadium or festival, it triggers **PCF** to dynamically downgrade background best-effort flows, alerts **NSSF** to steer new PDUs toward spare UPF instances, or feeds RAN RIC **xApps** to shift antenna electrical tilt (`RET`) automatically—closing the loop within seconds.',
        ],
      ],
      conclusion:
        'Standardized NWDAF-to-PCF/NSSF feedback loops transform reactive telco NOCs into predictive self-optimizing 5G cores.',
    },
    ne: {
      title: '5G Core मा NWDAF विश्लेषण र स्वचालित Closed-Loop SLA सुधार प्रणाली',
      question:
        '3GPP **NWDAF** ले AMF, SMF र UPF बाट डेटा सङ्कलन गरी मानवीय हस्तक्षेपविनै कन्जेसन र स्लाइस SLA जोगाउने **Closed-Loop** कार्य कसरी गर्छ ?',
      introduction:
        'म्यानुअल अलार्म हेरेर काम गर्दा ग्राहकको सेवा बिग्रिसक्ने हुँदा ५जी कोरमै एआई विश्लेषण कार्य (NWDAF) एकीकृत गरिएको हुन्छ ।',
      sections: [
        [
          '१. NWDAF (AnLF/MTLF) डेटा सङ्कलन',
          '**NWDAF** ले SBA API मार्फत AMF, SMF, UPF र DCCF बाट टेलिमेट्री तानेर **स्लाइस लोड**, **असामान्य टर्मिनल व्यवहार** र **आगामी QoS गिरावट** को पूर्वानुमान निकाल्छ ।',
        ],
        [
          '२. PCF/NSSF/RIC सँग Closed-Loop कार्यान्वयन',
          'चाडपर्व वा भिडमा कन्जेसन देखिनेबित्तिकै NWDAF ले **PCF** मार्फत नीति फेर्ने, **NSSF** मार्फत खाली UPF तर्फ लोड सार्ने र **RAN RIC** बाट एन्टेना कोण समायोजन गर्ने काम सेकेन्डमै गर्छ ।',
        ],
      ],
      conclusion:
        'NWDAF र PCF/NSSF समन्वयले ५जी नेटवर्कलाई प्रतिक्रियात्मकबाट स्व–नियन्त्रित (Self-Healing) प्रणालीमा बदल्छ ।',
    },
    rubric: [
      ['Described AnLF/MTLF split and SBA telemetry subscription from AMF/SMF/UPF/DCCF', 'NWDAF को AnLF/MTLF संरचना र SBA टेलिमेट्री सङ्कलन लेखेको'],
      ['Traced closed-loop actuation into PCF, NSSF, and RAN RIC for slice SLA protection', 'PCF/NSSF/RIC मार्फत स्वचालित Closed-Loop सुधार व्याख्या गरेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5180',
    subject: 'Emergency Calling & Location Accuracy',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — VoNR, IMS & Emergency Positioning',
    sourcePath: NTC_PDF,
    en: {
      title: 'VoNR Emergency e112/100 Location Accuracy: E-CID, OTDOA, Barometric Z-Axis & AML Architecture',
      question:
        'When a Nepali hiker dials `100` / `102` over VoNR/VoLTE from a misty valley or multi-story building, single-tower Cell-ID misses their position by kilometers. Compare **E-CID**, **5G PRS-OTDOA**, **barometric Z-axis**, and **AML (Advanced Mobile Location)** inside IMS emergency routing.',
      introduction:
        'Fast PSAP (Public Safety Answering Point) dispatch during landslides or urban fires depends on meter-grade horizontal and vertical coordinates.',
      sections: [
        [
          '1. Network Positioning: E-CID vs 5G PRS-OTDOA & Barometric Altitude',
          'Basic **Cell-ID** fails across 15 km mountain cells. **E-CID** adds Timing Advance (`TA`) + AoA sectors (~100–300m error). **5G NR DL-TDOA / Multi-RTT** leverages wide **Positioning Reference Signals (PRS)** across 3+ synchronized gNBs to triangulate `< 10m` horizontally, while barometric air-pressure sensors resolve **vertical Z-axis** (`±3m` floor level in high-rises) fed to the core **LMF (Location Management Function)**.',
        ],
        [
          '2. Handset AML & IMS Emergency Breakout (`E-CSCF` / `LRF`)',
          'Modern Android/iOS handsets automatically wake **GNSS + Wi-Fi** for 20 seconds upon dialing emergency codes (`100`, `102`, `101`), pushing `< 5m` coordinates via encrypted HTTPS/SMS (**AML**) directly to Nepal’s PSAP alongside IMS **`E-CSCF` + `LRF`** SIP `Geolocation` PIDF-LO headers.',
        ],
      ],
      conclusion:
        'Combining handset AML GNSS bursts with core LMF PRS-TDOA and SIP PIDF-LO routing pinpoints distressed callers reliably indoors and across mountains.',
    },
    ne: {
      title: 'आकस्मिक VoNR कल (१००/१०२) मा सटिक स्थान पहिचान: E-CID, OTDOA, Z-Axis र AML',
      question:
        'पहाडी कुहिरो वा अग्लो भवनबाट आकस्मिक १००/१०२ कल गर्दा केवल सेल–ID ले किलोमिटरसम्म फरक पार्छ । **E-CID**, **5G PRS-OTDOA**, **ब्यारोमेट्रिक Z-Axis** र **AML** संयन्त्र व्याख्या गर्नुहोस् ।',
      introduction:
        'प्रहरी वा एम्बुलेन्स उद्धारको सफलता पीडितको तेर्सो र ठाडो सटिक स्थान तुरुन्तै पत्ता लगाउने क्षमतामा निर्भर हुन्छ ।',
      sections: [
        [
          '१. नेटवर्क पोजिसनिङ (E-CID, PRS-OTDOA र Z-Axis)',
          '**E-CID** ले Timing Advance जोडेर १००–३०० मिटर अनुमान दिन्छ भने **5G PRS-OTDOA/Multi-RTT** ले ३+ टावरको समय अन्तरबाट `< १० मिटर` र ब्यारोमिटरले भवनको तल्ला (**Z-Axis**) **LMF** मार्फत पत्ता लगाउँछ ।',
        ],
        [
          '२. ह्यान्डसेट AML र IMS `E-CSCF`/`LRF` राउटिङ',
          'आकस्मिक नम्बर डायल हुनासाथ फोनले **AML** मार्फत GPS/Wi-Fi को सटिक स्थान HTTPS/SMS बाट पठाउँछ र IMS **`E-CSCF`/`LRF`** ले `PIDF-LO` हेडरसहित निकटतम उद्धार केन्द्रमा कल जोड्छ ।',
        ],
      ],
      conclusion:
        'AML र 5G LMF प्रविधिको संयोजनले दुर्गम पहाडदेखि बहु–तले सहरी भवनसम्म जीवनरक्षक स्थान पहिचान सुनिश्चित गर्छ ।',
    },
    rubric: [
      ['Contrasted Cell-ID/E-CID against 5G LMF PRS-OTDOA horizontal precision and barometric Z-axis', 'E-CID बनाम 5G PRS-OTDOA र ब्यारोमेट्रिक Z-Axis स्पष्ट पारेको'],
      ['Explained handset AML auto-GNSS activation alongside IMS E-CSCF/LRF PIDF-LO routing', 'AML प्रणाली र IMS E-CSCF/LRF आकस्मिक राउटिङ जोडेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5181',
    subject: '5G Core Control-Plane Resilience',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — High Availability & Signaling Storm Control',
    sourcePath: NTC_PDF,
    en: {
      title: '3GPP AMF/SMF Geo-Redundant N+K Pooling & 5G Signaling Overload Control Under Outage Recovery',
      question:
        'When a regional power failure brings 400 cell towers back online simultaneously, millions of UEs trigger a synchronized attach/registration storm. Design **AMF Sets (N+K geo-pooling)** and **3GPP 5G Overload Control** mechanisms to prevent total core collapse.',
      introduction:
        'Uncontrolled reconnection storms amplify congestion into an endless retry loop ("avalanche failure") that prevents healthy regions from registering.',
      sections: [
        [
          '1. Stateless AMF Sets & N2-Flex RAN Pooling',
          'In 5G SBA, stateless **AMF instances** group into an **AMF Set** sharing external subscriber state inside an **UDSF (Unstructured Data Storage Function)** across Kathmandu and Pokhara sites. Using **NGAP/N2-Flex**, every gNB connects to multiple AMFs across sites (`GUAMI` load weights), letting surviving geo-nodes absorb failed AMF sessions with zero mass-reattach storms.',
        ],
        [
          '2. 3GPP Overload Control & UAC Access Barring',
          'Before CPU saturates, overloaded AMFs send NGAP **`OVERLOAD START`** messages instructing gNBs to reject % of low-priority traffic (`Except Emergency/Priority`), apply exponential **`T3512`/`T3346` back-off timers**, and enforce **Unified Access Control (UAC)** categories—preserving emergency (`100`) and VIP enterprise traffic while throttling background IoT re-registrations smoothly.',
        ],
      ],
      conclusion:
        'Geo-distributed AMF Sets backed by UDSF plus progressive NGAP Overload Control and UAC barring convert catastrophic storms into orderly recovery.',
    },
    ne: {
      title: '5G Core मा AMF/SMF N+K जियो–पुलिङ र विशाल सिग्नलिङ आँधी (Overload Control) नियन्त्रण',
      question:
        'विद्युत् अवरोधपछि ४०० टावर एकैसाथ आउँदा लाखौँ मोबाइलले पठाउने रजिस्ट्रेसन आँधीले कोर नेटवर्क नढालोस् भनी **AMF Set (UDSF)** र **3GPP Overload Control** कसरी बनाइन्छ ?',
      introduction:
        'एकैसाथ आउने पुनःजडान अनुरोधलाई नियन्त्रण नगरेमा स्वस्थ कोर नोडसमेत पुनःप्रयासको चक्रमा फसेर पूरै देशको नेटवर्क ठप्प हुन्छ ।',
      sections: [
        [
          '१. Stateless AMF Set, UDSF र N2-Flex पुलिङ',
          'काठमाडौँ र पोखराका स्टेटलेस AMF लाई **UDSF** साझा स्टोरेजसहित **AMF Set** मा राखी हरेक gNB लाई **N2-Flex** मार्फत बहु–AMF मा जोड्दा एउटा साइट ढले पनि पुनःअट्याच आँधी आउँदैन ।',
        ],
        [
          '२. NGAP `OVERLOAD START`, ब्याक–अफ र UAC',
          'चाप बढ्नासाथ AMF ले gNB लाई **`OVERLOAD START`** पठाई आकस्मिक कलबाहेक साधारण ट्राफिक प्रतिशत घटाउँछ, लामो **`T3346` ब्याक–अफ टाइमर** दिन्छ र **UAC** बाट क्रमिक पुन:स्थापना गर्छ ।',
        ],
      ],
      conclusion:
        'UDSF जियो–पुलिङ र UAC आधारित क्रमिक भार नियन्त्रणले विशाल टावर पुनरागमनमा कोर नेटवर्क सुरक्षित राख्छन् ।',
    },
    rubric: [
      ['Explained stateless AMF Sets backed by UDSF and multi-homed NGAP N2-Flex RAN pooling', 'Stateless AMF Set, UDSF र N2-Flex जियो-पुलिङ लेखेको'],
      ['Detailed NGAP OVERLOAD START, T3346 backoff timers, and UAC emergency prioritization', 'NGAP OVERLOAD START, T3346 टाइमर र UAC प्राथमिकता व्याख्या गरेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5182',
    subject: 'Short-Range & Sub-GHz Wireless IoT',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Emerging WPAN & Sub-GHz Wireless Standards',
    sourcePath: NTC_PDF,
    en: {
      title: 'Wi-Fi HaLow (802.11ah), Ultra-Wideband (UWB) Ranging & BLE AoA for Smart Industrial Telemetry',
      question:
        'Compare three complementary wireless technologies entering Nepali smart campuses, hospitals, and warehouses: sub-GHz **Wi-Fi HaLow (802.11ah)**, **UWB (802.15.4z)** ToF ranging, and **Bluetooth 5.1+ Angle of Arrival (AoA)**.',
      introduction:
        'Standard 2.4/5 GHz Wi-Fi struggles with wall penetration, high sleep power, and meter-level RSSI inaccuracy.',
      sections: [
        [
          '1. Wi-Fi HaLow (802.11ah) Sub-GHz Long-Range IP',
          'Operating near **900 MHz** using narrow 1/2/4 MHz channels, **Wi-Fi HaLow** penetrates concrete hospital/warehouse walls over **1+ km**, supporting **8,000+ low-power IoT devices per AP** via Restricted Access Windows (**RAW**) and Target Wake Time (**TWT**) with native IPv6 without proprietary gateways.',
        ],
        [
          '2. Centimeter Precision: UWB (ToF) vs BLE AoA Direction Finding',
          '**RSSI triangulation** swings by 5–10m due to multipath fading. **UWB (IEEE 802.15.4z)** uses nanosecond 500 MHz pulses and Double-Sided Two-Way Ranging (**DS-TWR**) for **10 cm absolute distance accuracy** immune to spoofing (**STS**). Conversely, **BLE 5.1+ AoA** uses multi-antenna phase differences across constant-tone extensions (**CTE**) on cheap beacons for `< 0.5 m` asset tracking in warehouses.',
        ],
      ],
      conclusion:
        'HaLow delivers kilometer IP sensor reach, UWB secures 10cm ranging/access keys, and BLE AoA provides low-cost indoor asset tracking.',
    },
    ne: {
      title: 'स्मार्ट उद्योगमा Wi-Fi HaLow (८०२.११ah), UWB रेन्जिङ र BLE AoA को तुलना',
      question:
        'नेपाली अस्पताल र स्मार्ट गोदाममा प्रयोग हुने **Wi-Fi HaLow (८०२.११ah)**, **UWB (८०२.१५.४z)** र **Bluetooth AoA** बीच दायरा, ऊर्जा र स्थान शुद्धता तुलना गर्नुहोस् ।',
      introduction:
        'सामान्य २.४/५ GHz वाइफाइ भित्ता पार गर्न र सेन्टिमिटर स्तरको स्थान पत्ता लगाउन कमजोर हुने हुँदा विशेष मानक चाहिन्छन् ।',
      sections: [
        [
          '१. Wi-Fi HaLow (Sub-GHz १+ किमी IP)',
          '~९०० MHz मा चल्ने **HaLow** ले कंक्रिट भित्ता छेडेर **१+ किमी** दायराभित्र प्रति AP ८,००० सेन्सरलाई TWT बचतसहित सिधै IP जडान दिन्छ ।',
        ],
        [
          '२. सटिक स्थान: UWB (ToF) बनाम BLE AoA',
          '**UWB** ले नानोसेकेन्ड पल्सको उडान समय (DS-TWR) नापेर **१० सेमी शुद्धता** दिन्छ भने सस्तो **BLE ५.१ AoA** ले एन्टेना एरेको फेज अन्तरबाट `<०.५ मिटर` भित्री ट्र्याकिङ गर्छ ।',
        ],
      ],
      conclusion:
        'लामो सेन्सर कभरेजमा HaLow, सटिक सुरक्षित दुरीमा UWB र सस्तो गोदाम ट्र्याकिङमा BLE AoA उत्कृष्ट हुन्छन् ।',
    },
    rubric: [
      ['Specified 802.11ah HaLow 900MHz >1km penetration and TWT/RAW native IP density', 'Wi-Fi HaLow को सब-GHz १+ किमी दायरा र IP घनत्व लेखेको'],
      ['Contrasted 10cm UWB ToF/STS security against low-cost multi-antenna BLE 5.1 AoA tracking', 'UWB को १० सेमी ToF शुद्धता र BLE AoA फेज ट्र्याकिङ तुलना गरेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5183',
    subject: 'Optical Wireless & Mountain Backhaul',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Line-of-Sight Backhaul & Optical Wireless',
    sourcePath: NTC_PDF,
    en: {
      title: 'Free-Space Optics (FSO) vs E-Band Microwave Across Steep Himalayan River Gorges',
      question:
        'Where rockfalls and river gorges block optical trenching between nearby hill ridges in Nepal, evaluate **10 Gbps Free-Space Optics (FSO)** laser links against **70/80 GHz E-Band millimeter-wave radios**—and design a **Hybrid FSO/RF** diversity link.',
      introduction:
        'Landlocked mountain topography makes river-crossing fiber cuts common, creating urgent demand for license-light multi-gigabit wireless bridges.',
      sections: [
        [
          '1. Orthogonal Weather Weaknesses: Fog vs Monsoon Rain',
          '**FSO (1550 nm infrared lasers)** delivers 10+ Gbps license-free with high security and zero monsoon rain-fade penalty compared to E-band, yet collapses steeply (`> 100 dB/km`) inside **dense valley fog/clouds** and tower sway scintillation. Conversely, **70/80 GHz E-Band** penetrates valley mist easily yet suffers severe **heavy monsoon rain attenuation**.',
        ],
        [
          '2. Hybrid FSO + E-Band Carrier Diversity',
          'Mounting co-aligned **FSO + 70/80 GHz E-Band (or 18 GHz)** transceivers with fast optical-to-RF **ERPS / LACP hitless switching** exploits weather non-correlation: FSO carries full 10G through torrential rain while RF holds resilient gigabit backup during morning valley fog—pushing mountain gorge link availability past **99.99%**.',
        ],
      ],
      conclusion:
        'Pairing fog-sensitive FSO with rain-sensitive RF creates a rugged multi-gigabit aerial fiber bridge across Nepal’s severest terrain.',
    },
    ne: {
      title: 'हिमाली नदी गल्छीपारि Free-Space Optics (FSO) बनाम E-Band र हाइब्रिड ब्याकहल',
      question:
        'पहिरो र गल्छीले फाइबर बिछ्याउन कठिन पहाडी भञ्ज्याङ वारपार जोड्न **१० Gbps FSO लेजर** र **७०/८० GHz E-Band रेडियो** को मौसमी कमजोरी तुलना गरी हाइब्रिड लिङ्क डिजाइन गर्नुहोस् ।',
      introduction:
        'नेपालका नदी गल्छीमा अप्टिकल फाइबर जोगाउन गाह्रो हुँदा उच्च–गतिको वायरलेस ब्याकहल जीवनरेखा बन्छ ।',
      sections: [
        [
          '१. विपरीत मौसमी कमजोरी: कुहिरो बनाम मुसलधारे वर्षा',
          '**FSO लेजर** लाई बाक्लो **कुहिरो/बादल** ले १०० dB/km सम्म कमजोर पार्छ तर वर्षामा चल्छ, जबकि **७०/८० GHz E-Band** कुहिरो छेड्छ तर भारी **मनसुन वर्षा** मा झर्छ ।',
        ],
        [
          '२. हाइब्रिड FSO + RF विविधता (९९.९९% उपलब्धता)',
          'एउटै टावरमा FSO र E-Band रेडियो राखी द्रुत स्विचिङ जोड्दा घाम र वर्षामा १० Gbps लेजरले र बिहानी कुहिरोमा RF ले काम गरी गल्छी लिङ्क ९९.९९% चल्छ ।',
        ],
      ],
      conclusion:
        'FSO र RF को विपरीत मौसमी पूरकताले दुर्गम नदी गल्छीमा भूमिगत फाइबरसरह भरपर्दो ब्याकहल दिन्छ ।',
    },
    rubric: [
      ['Contrasted FSO dense fog attenuation vs E-band heavy rain fade orthogonality', 'FSO कुहिरो अवरोध र E-band वर्षा क्षयको विपरीत प्रकृति देखाएको'],
      ['Designed co-located Hybrid FSO/RF hitless diversity achieving 99.99% gorge availability', 'हाइब्रिड FSO/RF स्विचिङबाट ९९.९९% उपलब्धता डिजाइन लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5184',
    subject: 'Enterprise Campus & Fiber LAN Design',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Optical Access & Smart Building Networks',
    sourcePath: NTC_PDF,
    en: {
      title: 'Passive Optical LAN (POL / GPON-to-Desk) vs Traditional Cat6A Active Aggregation in Ministries',
      question:
        'When NTC designs internal campus networks for large federal ministries, Singha Durbar complexes, or provincial hospitals, compare **Passive Optical LAN (POL)** against classic 3-tier copper **Cat6A active switch aggregation** on CAPEX, floor closets, power, and security.',
      introduction:
        'Replacing hundreds of noisy floor IDF wiring closets with passive optical splitters fundamentally alters government campus infrastructure.',
      sections: [
        [
          '1. Removing IDF Closets, Cooling & 100m Copper Limits',
          'Traditional 3-tier copper requires powered **IDF distribution closets** on every floor with UPS units, cooling fans, and bulky Cat6A cable bundles capped at **100 m**. **POL (GPON/XGS-PON)** runs single-mode SMF fiber **up to 20 km** directly from one central data-center **OLT** through zero-power **passive optical splitters** to desk/ceiling **ONTs**—cutting floor-closet HVAC power by ~50% and shrinking cable tray volume by 75%.',
        ],
        [
          '2. Trade-Offs: PoE Power & Security Auditing',
          'Copper carries native 90W PoE directly from floor switches, whereas POL requires local **hybrid fiber-copper powered cables** or wall-powered ONTs for Wi-Fi 6/7 APs and IP cameras. Security-wise, POL centralizes all VLAN/802.1X policy enforcement at one hardened OLT while using AES-128 downstream encryption and un-tappable fiber media.',
        ],
      ],
      conclusion:
        'POL delivers decades-long 10G/50G fiber future-proofing and slashes government building cooling costs, provided PoE endpoints use hybrid power or PoE-ONTs.',
    },
    ne: {
      title: 'सरकारी मन्त्रालय र अस्पतालमा Passive Optical LAN (POL) बनाम परम्परागत Cat6A नेटवर्क',
      question:
        'सिंहदरबार वा ठूला अस्पतालको आन्तरिक नेटवर्क बनाउँदा परम्परागत **Cat6A स्विच संरचना** र **Passive Optical LAN (POL)** बीच तल्ला कोठा, ऊर्जा, PoE र सुरक्षाका आधारमा तुलना गर्नुहोस् ।',
      introduction:
        'प्रत्येक तल्लामा यूपीएस, कुलिङ र स्विच राख्ने महँगो अभ्यासलाई निष्क्रिय अप्टिकल स्प्लिटरले प्रतिस्थापन गर्न थालेको छ ।',
      sections: [
        [
          '१. तल्ला IDF कक्ष र १०० मिटर सीमा अन्त्य',
          '**POL (GPON/XGS-PON)** ले केन्द्रीय **OLT** बाट बिजुली नचाहिने **निष्क्रिय स्प्लिटर** हुँदै २० किमीसम्म एकल–मोड फाइबर डेस्क **ONT** मा पुर्‍याई तल्लाकोठाको AC र केबल तौल ५०–७५% घटाउँछ ।',
        ],
        [
          '२. PoE चुनौती र केन्द्रीकृत सुरक्षा',
          'वाइफाइ AP र क्यामेराका लागि स्थानीय पावर वा **हाइब्रिड फाइबर–तामा केबल** चाहिन्छ, तर सबै **८०२.१X र AES** नीति एकै केन्द्रीय OLT बाट सुरक्षित नियन्त्रण हुन्छन् ।',
        ],
      ],
      conclusion:
        'हाइब्रिड PoE योजनासहितको POL ले सरकारी भवनको ऊर्जा खर्च घटाउँदै दीर्घकालीन १०G/५०G फाइबर आधार तयार पार्छ ।',
    },
    rubric: [
      ['Compared 20km passive splitter POL eliminating powered IDF closets/HVAC vs 100m Cat6A', 'POL को निष्क्रिय स्प्लिटर र तल्ला IDF/कुलिङ बचत तुलना गरेको'],
      ['Addressed PoE powering trade-offs (hybrid fiber/PoE-ONT) and centralized OLT 802.1X security', 'PoE पावर व्यवस्थापन र केन्द्रीय OLT सुरक्षा उल्लेख गरेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5185',
    subject: 'Next-Gen Optical Access (50G-PON)',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — FTTH PON Evolution & OLT Troubleshooting',
    sourcePath: NTC_PDF,
    en: {
      title: 'GPON / XGS-PON / 50G-PON Wavelength Coexistence & Rogue ONT Laser Jam Isolation',
      question:
        'How does NTC upgrade existing residential **GPON (2.5G/1.25G)** optical distribution networks (ODNs) smoothly to **XGS-PON (10G)** and **50G-PON** over the exact same splitters, and how do OLTs isolate a failing **Rogue ONT** jamming all 64 neighbors?',
      introduction:
        'Operators cannot re-dig street fiber splitters every decade; upgrades rely strictly on WDM optical coexistence and TDMA laser discipline.',
      sections: [
        [
          '1. Multi-Generation WDM Coexistence (`WDM1r` / `CEMx`)',
          'Because every generation separates non-overlapping ITU-T wavelengths (**GPON**: 1490 nm DS / 1310 nm US; **XGS-PON**: 1577 nm DS / 1270 nm US; **50G-PON**: 1342 nm DS / 1286 or 1300 nm US), an OLT-side **coexistence element (`CEx` / `WDM1r`)** merges GPON, XGS-PON, and 50G-PON laser ports onto the **exact same outdoor ODN splitter**—upgrading business subscribers one ONT at a time without touching neighbors.',
        ],
        [
          '2. Rogue ONT Constant-Laser Jamming & Isolation',
          'In shared passive tree upstream TDMA, one faulty ONT firing its laser continuously outside assigned time slots wipes out **all 64 subscribers** on that PON port. Modern OLTs run **Rogue ONT detection** (monitoring upstream RSSI during quiet grant gaps) and trigger **OMCI emergency shutdown (`TX disable`)**, followed by binary-split optical power hunting or branch isolation.',
        ],
      ],
      conclusion:
        'Clean ITU-T wavelength separation lets one passive ODN host 2.5G, 10G, and 50G simultaneously, while quiet-window OLT detection isolates rogue lasers rapidly.',
    },
    ne: {
      title: 'एउटै फाइबरमा GPON / XGS-PON / 50G-PON सह–अस्तित्व र Rogue ONT जाम नियन्त्रण',
      question:
        'सडकको स्प्लिटर नफेरीकनै **GPON**, **XGS-PON (१०G)** र **50G-PON** एउटै फाइबरमा कसरी चलाइन्छ ? एउटै बिग्रेको **Rogue ONT** ले पूरै ६४ ग्राहक अवरुद्ध गर्दा कसरी पत्ता लगाई अलग गरिन्छ ?',
      introduction:
        'बाहिरी फाइबर पूर्वाधार पुनः खन्नु असम्भव हुने हुँदा तरङ्ग–लम्बाइ विभाजन र कडा अपलिङ्क लेजर अनुशासन अपरिहार्य हुन्छ ।',
      sections: [
        [
          '१. तरङ्ग–लम्बाइ सह–अस्तित्व (`CEx`/`WDM1r`)',
          'GPON (१४९०/१३१० nm), XGS-PON (१५७७/१२७० nm) र ५०G-PON (१३४२/१२८६ nm) का तरङ्ग नजुध्ने हुँदा OLT मा **CEx** जोडेर ग्राहकअनुसार क्रमशः १०G/५०G अपग्रेड गर्न सकिन्छ ।',
        ],
        [
          '२. Rogue ONT पहिचान र रद्ध',
          'TDMA स्लटबाहिर लगातार लेजर बाल्ने **Rogue ONT** ले सबैको अपलिङ्क अवरुद्ध गर्दा OLT ले **Quiet Window RSSI** बाट पत्ता लगाई **OMCI TX-Disable** वा स्प्लिटर पोर्ट अलग गरेर समाधान गर्छ ।',
        ],
      ],
      conclusion:
        'ITU-T तरङ्ग–लम्बाइ सह–अस्तित्व र द्रुत Rogue ONT नियन्त्रणले FTTH सञ्जाललाई भविष्य–सुरक्षित र स्थिर राख्छन् ।',
    },
    rubric: [
      ['Listed non-overlapping GPON/XGS-PON/50G-PON wavelengths merged via CEx/WDM1r on same ODN', 'GPON/XGS-PON/50G-PON का नजुध्ने तरङ्ग र CEx सह-अस्तित्व लेखेको'],
      ['Explained TDMA upstream jamming by Rogue ONTs and quiet-window RSSI + OMCI TX-disable isolation', 'Rogue ONT को अपलिङ्क जाम र Quiet-Window/OMCI अलग्याउने उपाय लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5186',
    subject: 'Optical Transport & ROADM Mesh',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Optical Networking & DWDM Restoration',
    sourcePath: NTC_PDF,
    en: {
      title: 'Colorless-Directionless-Contentionless (CDC) ROADM Optical Mesh Restoration vs Static Ring Protection',
      question:
        'Explain why static fixed-filter DWDM rings fail under double landslide fiber cuts along Nepal’s East-West and hill corridors, and detail how **CDC ROADMs (WSS)** paired with **ASON/GMPLS optical restoration** reroute wavelengths dynamically across mesh topologies.',
      introduction:
        'Monsoon floods routinely sever multiple national fiber corridors simultaneously, exhausting rigid 1+1 linear ring protection.',
      sections: [
        [
          '1. Colorless, Directionless & Contentionless (CDC) Architecture',
          'Legacy ROADMs locked each transponder port to one fixed wavelength (**colored**) and one fiber direction (**directed**). Modern **CDC ROADMs** built from **Wavelength Selective Switches (WSS)** plus multicast switches let any transponder take **any wavelength (Colorless)**, steer onto **any fiber degree (Directionless)**, and reuse identical wavelengths across distinct directions without port collisions (**Contentionless**).',
        ],
        [
          '2. GMPLS/ASON Photonic Mesh Restoration',
          'Under dual cuts, an **ASON/GMPLS control plane** computes spare mesh routes automatically across surviving links, tunes CDC WSS mirrors in milliseconds, verifies OSNR power balance (`ASE/EDFA tilt control`), and restores 400G channels without manual field patch-cord swaps.',
        ],
      ],
      conclusion:
        'CDC ROADMs paired with GMPLS optical restoration survive concurrent multi-corridor landslide cuts without truck rolls.',
    },
    ne: {
      title: 'दोहोरो पहिरो फाइबर कटौतीविरुद्ध CDC ROADM र ASON/GMPLS अप्टिकल मेस पुनर्स्थापना',
      question:
        'मनसुनमा पूर्व–पश्चिम र पहाडी राजमार्गमा दोहोरो फाइबर काटिँदा पुरानो स्थिर DWDM रिङ किन असफल हुन्छ ? **CDC ROADM (WSS)** र **GMPLS** ले स्वचालित मेस पुन:राउटिङ कसरी गर्छन् ?',
      introduction:
        'दुई स्थानमा एकैसाथ फाइबर चुँडिँदा स्थिर १+१ रिङ सुरक्षा समाप्त भई राष्ट्रिय इन्टरनेट सम्पर्क टुट्ने खतरा हुन्छ ।',
      sections: [
        [
          '१. Colorless, Directionless र Contentionless (CDC)',
          '**WSS स्विच** युक्त आधुनिक **CDC ROADM** मा कुनै पनि ट्रान्सपोन्डरले जुनसुकै तरङ्ग (Colorless), जुनसुकै फाइबर दिशा (Directionless) र टकरावविहीन (Contentionless) पुन:प्रयोग पाउँछ ।',
        ],
        [
          '२. ASON/GMPLS स्वचालित अप्टिकल मेस',
          'दोहोरो कटौती हुनासाथ **GMPLS कन्ट्रोल प्लेन** ले बाँकी मेस मार्ग पत्ता लगाई मिलिसेकेन्डमै WSS ऐना घुमाई तथा EDFA पावर सन्तुलन मिलाई ४००G च्यानल जोडिदिन्छ ।',
        ],
      ],
      conclusion:
        'CDC ROADM र GMPLS मेस आर्किटेक्चरले जटिल भूगोलमा प्राविधिक फिल्डमा नपुगीकनै उच्च अपटाइम सुनिश्चित गर्छन् ।',
    },
    rubric: [
      ['Defined Colorless, Directionless, and Contentionless ROADM WSS switching properties', 'Colorless, Directionless र Contentionless गुण स्पष्ट पारेको'],
      ['Explained ASON/GMPLS dual-cut path recomputation and automated EDFA/OSNR tuning', 'दोहोरो कटौतीमा GMPLS मेस राउटिङ र EDFA सन्तुलन लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5187',
    subject: 'Coherent Optical Transmission Budgeting',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Coherent DWDM & Optical Link Budgets',
    sourcePath: NTC_PDF,
    en: {
      title: '400G/800G Coherent DP-16QAM OSNR Margin Budgeting, Nonlinear Kerr Limit & Probabilistic Shaping',
      question:
        'Why can’t optical engineers simply crank up laser launch power indefinitely to stretch 400G **DP-16QAM** across 1,000 km spans, and how does **Probabilistic Constellation Shaping (PCS)** maximize OSNR reach?',
      introduction:
        'Unlike linear RF links, silica optical fiber becomes nonlinear above a few milliwatts per channel.',
      sections: [
        [
          '1. ASE Noise Floor vs Fiber Nonlinear Kerr Limit',
          'Each EDFA amplifier injects **ASE (Amplified Spontaneous Emission) noise**, degrading **OSNR** at low launch power. Raising launch power boosts OSNR only up to the **nonlinear threshold (~ +1 to +3 dBm/ch)**: beyond that, **Kerr effects** (`Self-Phase Modulation`, `Cross-Phase Modulation`, `Four-Wave Mixing`) distort DP-16QAM constellations violently, forcing an optimal "sweet-spot" power curve.',
        ],
        [
          '2. Probabilistic Constellation Shaping (PCS)',
          'Uniform 16QAM transmits outer high-energy constellation points as often as inner points. **PCS** transmits **low-amplitude inner points more frequently** following a Maxwell-Boltzmann distribution, slashing average launch energy for a given bit rate and bridging up to **+1.5 dB nonlinear/SNR gain**—letting operators dial rates smoothly (e.g., `300G`/`350G`/`400G`) to fit aged mountain fiber OSNR margins.',
        ],
      ],
      conclusion:
        'Balancing ASE vs Kerr nonlinearity and deploying Probabilistic Constellation Shaping unlocks resilient 400G+ transmission over suboptimal mountain links.',
    },
    ne: {
      title: '४००G/८००G कोहेरेन्ट DP-16QAM मा OSNR बजेट, Kerr गैर–रेखीय सीमा र Probabilistic Shaping (PCS)',
      question:
        '१,००० किमी लामो लिङ्कमा ४००G **DP-16QAM** पुर्‍याउन लेजर पावर असीमित बढाउन किन मिल्दैन ? **PCS** प्रविधिले कम OSNR मै अधिकतम क्षमता कसरी निकाल्छ ?',
      introduction:
        'अप्टिकल फाइबरमा अत्यधिक प्रकाश पावर पठाउँदा सिसाको अपवर्तनाङ्क बदलिएर सिग्नल आफैँ विकृत हुन थाल्छ ।',
      sections: [
        [
          '१. EDFA ASE न्वाइज र Kerr गैर–रेखीय सीमा',
          'कम पावरमा EDFA को **ASE न्वाइज** ले OSNR घटाउँछ तर ~+२ dBm भन्दा माथि **Kerr प्रभाव** (SPM/XPM/FWM) ले सिग्नल बिगार्ने हुँदा इष्टतम पावर विन्दु छान्नुपर्छ ।',
        ],
        [
          '२. Probabilistic Constellation Shaping (PCS)',
          '**PCS** ले कन्स्टेलेसनका बाहिरी उच्च–ऊर्जा विन्दुभन्दा भित्री कम–ऊर्जा विन्दु धेरै पठाएर ~१.५ dB SNR लाभ दिन्छ र फाइबर गुणस्तरअनुसार ३००–४००G बीच गति मिलाउँछ ।',
        ],
      ],
      conclusion:
        'ASE–Kerr सन्तुलन र PCS प्रविधिले पुराना पहाडी फाइबरबाटै अधिकतम कोहेरेन्ट ब्यान्डविथ निकाल्छन् ।',
    },
    rubric: [
      ['Contrasted low-power EDFA ASE degradation against high-power Kerr SPM/XPM distortion', 'ASE न्वाइज र उच्च पावर Kerr गैर-रेखीय सीमा स्पष्ट पारेको'],
      ['Explained Maxwell-Boltzmann inner-point PCS energy shaping and flexible rate tuning', 'PCS को भित्री विन्दु प्राथमिकता र लचिलो बिट-दर लाभ लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5188',
    subject: 'Data Center & Metro Ethernet Fabrics',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Carrier EVPN & Layer-2/Layer-3 Control Planes',
    sourcePath: NTC_PDF,
    en: {
      title: 'BGP EVPN Type-2 / Type-5 Routes, ARP Suppression & BUM Flooding Storm Control in Telco Clouds',
      question:
        'How does **MP-BGP EVPN** eliminate data-plane MAC flooding and Spanning Tree waste inside multi-rack NFV/GIDC telco clouds? Detail **Type-2 vs Type-5 routes**, **ARP suppression**, and **Type-3 BUM replication**.',
      introduction:
        'Traditional VXLAN flood-and-learn scales poorly across thousands of virtualized telecom VNFs.',
      sections: [
        [
          '1. EVPN Control-Plane Routes (`Type-2`, `Type-3`, `Type-5`)',
          'Instead of flooding unknown L2 frames, leaf VTEPs advertise locally learned `(MAC, IP)` bindings via **BGP EVPN Type-2** routes (`RT-2`) and advertise aggregated L3 IP subnets via **Type-5 IP Prefix routes** (`RT-5`) for scalable distributed Anycast Gateway routing. **Type-3 Inclusive Multicast** trees establish minimal VTEP flooding paths solely for unavoidable **BUM (Broadcast, Unknown Unicast, Multicast)** traffic.',
        ],
        [
          '2. Proxy ARP Suppression & Anycast Gateways',
          'Leaf ToR switches intercept VM `ARP / ND` requests locally and answer directly from their BGP-synced **EVPN ARP cache (`ARP Suppression`)** without ever flooding across spine fabrics—while **Distributed Anycast Gateways** give every leaf identical virtual router MAC/IP for seamless live VM/CNF migration.',
        ],
      ],
      conclusion:
        'EVPN control-plane learning, ARP suppression, and Type-5 L3 scaling turn data centers into loop-free active-active ECMP fabrics.',
    },
    ne: {
      title: 'टेलिकम क्लाउडमा BGP EVPN Type-2/Type-5 राउट, ARP Suppression र BUM आँधी नियन्त्रण',
      question:
        'NFV/GIDC डेटा सेन्टरमा म्याक फ्लडिङ र STP रोक्न **MP-BGP EVPN** कसरी प्रयोग हुन्छ ? **Type-2**, **Type-5**, **ARP Suppression** र **Type-3 BUM** स्पष्ट पार्नुहोस् ।',
      introduction:
        'हजारौँ भर्चुअल नेटवर्क फङ्क्सन (VNF) बीच परम्परागत L2 ब्रोडकास्ट फ्लडिङले स्पाइन नेटवर्क जाम बनाउँछ ।',
      sections: [
        [
          '१. EVPN Type-2, Type-5 र Type-3 राउट',
          'लिफ स्विचले `(MAC, IP)` जानकारी **Type-2** बाट, L3 सबनेट **Type-5** बाट र आवश्यक BUM वितरण मार्ग **Type-3** बाट BGP मै बाँड्छन् ।',
        ],
        [
          '२. Proxy ARP Suppression र Anycast Gateway',
          'लिफ स्विचले EVPN तालिकाबाटै **ARP/ND जवाफ** दिएर ब्रोडकास्ट फ्लडिङ रोक्छ र **Distributed Anycast Gateway** ले सब–सेकेन्ड VM माइग्रेसन सजिलो बनाउँछ ।',
        ],
      ],
      conclusion:
        'EVPN कन्ट्रोल–प्लेन सिकाइ र ARP सप्रेशनले डेटा सेन्टरमा पूर्ण ECMP र लुप–मुक्त सञ्जाल बनाउँछन् ।',
    },
    rubric: [
      ['Distinguished EVPN RT-2 MAC/IP, RT-3 IMET BUM, and RT-5 L3 prefix routes', 'EVPN Type-2, Type-3 र Type-5 राउटको काम स्पष्ट छुट्याएको'],
      ['Explained local proxy ARP suppression and distributed Anycast Gateway mobility', 'ARP Suppression र Anycast Gateway को भूमिका लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5189',
    subject: 'BGP High Availability & Fast Convergence',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Carrier Routing Resilience',
    sourcePath: NTC_PDF,
    en: {
      title: 'BGP Graceful Restart vs Long-Lived Graceful Restart (LLGR) & Sub-Second BFD Failover Timers',
      question:
        'Contrast control-plane preservation (**BGP Graceful Restart** and **LLGR**) during router software upgrades against fast physical-path outage detection using **BFD (Bidirectional Forwarding Detection)**—and warn against aggressive BGP hold-timers.',
      introduction:
        'Carrier routers separate slow control-plane BGP state recovery from sub-50ms forwarding-plane link failure detection.',
      sections: [
        [
          '1. Why Slow BGP Hold Timers Fail & BFD Fixes Link Cuts',
          'Default BGP (`Keepalive 60s / Hold 180s`) drops packets for up to 3 minutes across indirect L2 transport switches during silent optical unidirectional cuts. Shrinking BGP timers to 1s stalls CPUs across full 950k-route Internet tables. Lightweight **BFD** runs hardware/line-card echo packets at **10–50 ms intervals** (`3×15ms = 45ms` detect), tearing down BGP/OSPF sessions instantaneously without burdening route processors.',
        ],
        [
          '2. Graceful Restart vs Long-Lived Graceful Restart (LLGR)',
          'During planned **ISSU (In-Service Software Upgrade)** where the BGP daemon restarts while forwarding ASICs stay up (**NSF**), **BGP Graceful Restart (RFC 4724)** keeps stale FIB routes active up to `Restart Time` (~120s). **LLGR (RFC 9494)** extends stale retention safely (`hours`) flagged with `LLGR_STALE` low local-preference (`deprefer`)—preventing mass blackholes during catastrophic Route Reflector partitions when backup reachability beats dropping everything.',
        ],
      ],
      conclusion:
        'Hardware BFD catches link failures in <50ms, while Graceful Restart and LLGR keep forwarding planes alive seamlessly across control-plane restarts.',
    },
    ne: {
      title: 'BGP Graceful Restart, Long-Lived (LLGR) र सब–सेकेन्ड BFD फेलओभर टाइमर',
      question:
        'राउटर अपग्रेड गर्दा ट्राफिक नटुट्ने **Graceful Restart/LLGR** र अप्टिकल लिङ्क काटिएको मिलिसेकेन्डमै समात्ने **BFD** को भूमिका तुलना गर्दै आक्रामक BGP टाइमरको जोखिम लेख्नुहोस् ।',
      introduction:
        'करोडौँ राउट भएको कन्ट्रोल–प्लेन जोगाउँदै डेटा फर्वार्डिङ प्लेनमा मिलिसेकेन्ड–स्तरको संवेदनशीलता चाहिन्छ ।',
      sections: [
        [
          '१. हार्डवेयर BFD (<५०ms) बनाम आक्रामक BGP टाइमर',
          '९.५ लाख राउट भएको BGP टाइमर १ सेकेन्ड राख्दा CPU ढल्छ; बरु लाइन–कार्डमै चल्ने **BFD (`३×१५ms`)** ले CPU लोडविनै ४५ms भित्र लिङ्क विच्छेद समात्छ ।',
        ],
        [
          '२. Graceful Restart र LLGR (`LLGR_STALE`)',
          'अपग्रेडमा कन्ट्रोल प्लेन रिस्टार्ट हुँदा **Graceful Restart** ले १२० सेकेन्डसम्म पुरानो FIB जोगाउँछ भने **LLGR** ले कम प्राथमिकता (`LLGR_STALE`) ट्यागसहित घण्टौँसम्म आकस्मिक ब्ल्याकहोल रोक्छ ।',
        ],
      ],
      conclusion:
        'BFD ले भौतिक कटौतीमा द्रुत वैकल्पिक मार्ग र GR/LLGR ले सफ्टवेयर रिस्टार्टमा अवरोधरहित सेवा दिन्छन् ।',
    },
    rubric: [
      ['Explained why sub-second BFD offloads link-down detection from heavy BGP CPU timers', 'BFD को लाइन-कार्ड ४५ms पहिचान र BGP टाइमर भार तुलना गरेको'],
      ['Distinguished Graceful Restart short ISSU timers from LLGR_STALE de-preferenced backup retention', 'Graceful Restart र LLGR_STALE को दीर्घकालीन सुरक्षा भेद लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5190',
    subject: 'Next-Gen IPv6 Segment Routing',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — SRv6 Carrier Backbones & SFC',
    sourcePath: NTC_PDF,
    en: {
      title: 'Segment Routing v6 (SRv6) uSID Micro-Program Compression & Stateful Service-Function Chaining',
      question:
        'Why did early 128-bit **SRv6 SRH** label stacks struggle with hardware ASIC depth and MTU overhead compared to MPLS, and how does **SRv6 uSID (Micro-SID)** solve overhead while enabling **Service Function Chaining (SFC)** across 5G cores?',
      introduction:
        'Encoding explicit traffic-engineered paths directly inside IPv6 addresses simplifies MPLS state—provided header overhead stays compact.',
      sections: [
        [
          '1. SRH Bloat vs SRv6 uSID 16-Bit Compression',
          'Stacking 8 hops of full **128-bit IPv6 SIDs** adds `136 bytes` of Segment Routing Header (`SRH`), choking merchant-silicon parser limits and slashing payload efficiency. **SRv6 uSID (RFC 9800)** packs a common `48-bit Locator Block` followed by **six compact 16-bit uSIDs inside a single 128-bit IPv6 Destination Address**, executing multi-hop shift-and-forward (`NEXT-CSID`) natively at hardware wire speed with zero SRH needed for <=6 hops!',
        ],
        [
          '2. SRv6 Network Programming & 5G SFC',
          'Beyond shortest-path steering (`End`, `End.X`), SRv6 encodes **VNF/Service Function Chaining** (`End.AS`/`End.AD` proxies for CGNAT, DPI, and firewall appliances) alongside native **5G UPF N9** slices—carrying tenant QoS and latency-slice intents statelessly inside standard IPv6 headers.',
        ],
      ],
      conclusion:
        'SRv6 uSID slashes IPv6 path overhead to MPLS-grade compactness while unifying transport TE, 5G slicing, and service chaining on one IPv6 dataplane.',
    },
    ne: {
      title: 'Segment Routing v6 (SRv6) uSID संकुचन र 5G Service-Function Chaining (SFC)',
      question:
        'सुरुवाती १२८–बिट **SRv6 SRH** ले किन अत्यधिक MTU र ASIC समस्या ल्यायो ? **SRv6 uSID** ले एउटै IPv६ ठेगानामा ६ हप कसरी अटाउँछ र ५जी **SFC** मा कसरी सघाउँछ ?',
      introduction:
        'MPLS को जटिल स्टेट हटाएर शुद्ध IPv6 मै ट्राफिक इन्जिनियरिङ गर्न सानो हेडर संरचना अनिवार्य थियो ।',
      sections: [
        [
          '१. SRH ओभरहेड र uSID १६–बिट संकुचन',
          'धेरै १२८–बिट SID राख्दा १३६+ बाइट SRH थपिन्थ्यो, जसलाई **SRv6 uSID** ले एउटै १२८–बिट ठेगानामा ४८–बिट ब्लकसँगै **छवटा १६–बिट uSID** अटाएर शिफ्ट–एन्ड–फर्वार्डबाट हल गरेको छ ।',
        ],
        [
          '२. नेटवर्क प्रोग्रामिङ र 5G SFC',
          'SRv6 ले `End.AS/AD` मार्फत प्याकेटलाई CGNAT, फायरवाल वा **५जी UPF N9 स्लाइस** हुँदै स्टेटलेस रूपमा मार्गनिर्देशन गर्छ ।',
        ],
      ],
      conclusion:
        'SRv6 uSID ले MPLS बराबर संक्षिप्त हेडरमै ५जी स्लाइसिङ र सेवा–शृङ्खला एकीकृत गर्छ ।',
    },
    rubric: [
      ['Showed how 16-bit uSID compression packs 6 hops into one 128-bit IPv6 DA avoiding SRH bloat', 'uSID ले एउटै १२८-बिट ठेगानामा ६ हप अटाई SRH भार घटाउने तरिका लेखेको'],
      ['Connected SRv6 End behaviors to stateless CGNAT/firewall SFC and 5G N9 slicing', 'SRv6 बाट स्टेटलेस SFC र ५जी N9 स्लाइसिङ व्याख्या गरेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5191',
    subject: 'Carrier Video & Multicast Distribution',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Carrier Multicast, IPTV & BIER',
    sourcePath: NTC_PDF,
    en: {
      title: 'Carrier Multicast Evolution: PIM-SSM + mLDP vs Stateless BIER for Live IPTV & Cricket Bursts',
      question:
        'Compare stateful **PIM-SSM** and **mLDP** multicast trees against stateless **BIER (Bit Index Explicit Replication)** when distributing high-bitrate 4K IPTV World Cup streams across NTC’s regional FTTH OLT rings.',
      introduction:
        'Unicasting live 4K sports to 400,000 FTTH subscribers simultaneously destroys backbone capacity; yet classic multicast routing suffers heavy per-stream state churn.',
      sections: [
        [
          '1. PIM-SSM & mLDP Per-Channel Tree State Overhead',
          '**PIM-SSM** eliminates shared Rendezvous Point bottlenecks (`(S,G)` direct source trees), while **mLDP** builds multipoint MPLS LSPs cleanly. Still, every regional core router must maintain thousands of dynamic `(S,G)` states and execute complex tree-rebuilds (`RPF check` + signaling churn) whenever OLT ports join/leave during channel zapping.',
        ],
        [
          '2. Stateless BIER (RFC 8279) BitString Replication',
          '**BIER** strips *all* per-channel `(S,G)` state from transit core routers! The ingress BFIR prepends a compact **BitString header** (`256 bits` per BIER subdomain) where each bit represents one egress edge BFER OLT. Transit **BFRs** simply `AND` the packet’s BitString with precomputed **Bit-Index Forwarding Tables (BIFT)**—replicating live 4K streams with zero mid-network signaling churn.',
        ],
      ],
      conclusion:
        'BIER reduces carrier multicast core state to zero per-flow entries while preserving instant channel-zapping scalability over MPLS/SR backbones.',
    },
    ne: {
      title: 'टेलिकम 4K IPTV का लागि PIM-SSM / mLDP बनाम स्टेटलेस BIER मल्टिकास्ट प्रविधि',
      question:
        'लाइभ विश्वकप वा ४K IPTV वितरणमा हजारौँ OLT हरूमाझ **PIM-SSM/mLDP** का स्टेटफुल समस्या र **BIER (Bit Index Explicit Replication)** को बिट–स्ट्रिङ समाधान तुलना गर्नुहोस् ।',
      introduction:
        'एकैसाथ लाखौँ ग्राहकलाई युनिकास्ट पठाउँदा कोर नेटवर्क भरिन्छ भने पुरानो मल्टिकास्टमा राउटरको स्टेट टेबल भारी हुन्छ ।',
      sections: [
        [
          '१. PIM-SSM र mLDP को स्टेट ओभरहेड',
          'च्यानल फेर्दा (Zapping) प्रत्येक मध्यवर्ती कोर राउटरले हजारौँ `(S,G)` वा mLDP स्टेट अद्यावधिक र रि–कन्भर्ज गरिरहनुपर्छ ।',
        ],
        [
          '२. स्टेटलेस BIER (BitString) प्रतिकृति',
          '**BIER** ले मध्यवर्ती राउटरबाट च्यानल–विशेष स्टेट पूर्ण हटाई पेलोडअगाडि गन्तव्य OLT को **BitString** राख्छ, जसलाई कोर नोडले BIFT तालिकासँग `AND` गरेर सिधै गुणन गर्छन् ।',
        ],
      ],
      conclusion:
        'BIER ले कोर राउटरमा प्रति–च्यानल स्टेट शून्य पारेर उच्च-परिमाण लाइभ IPTV वितरणलाई सरल बनाउँछ ।',
    },
    rubric: [
      ['Identified per-channel (S,G) state/reconvergence overhead in PIM-SSM and mLDP cores', 'PIM-SSM/mLDP को (S,G) स्टेट र रि-कन्भर्जेन्स भार लेखेको'],
      ['Explained stateless BIER BitString BIFT AND-masking eliminating transit flow state', 'BIER BitString र BIFT AND-मास्किङबाट स्टेटलेस प्रतिकृति स्पष्ट पारेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5192',
    subject: 'Next-Gen Web & Dual-Stack Transport',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — HTTP/3, QUIC, MASQUE & Dual-Stack IPv6',
    sourcePath: NTC_PDF,
    en: {
      title: 'HTTP/3 MASQUE Proxying & Happy Eyeballs v2 Dual-Stack Failover Across Mixed ISP Networks',
      question:
        'Explain how **MASQUE (HTTP/3 UDP/IP proxying)** replaces clunky IPsec/L2TP tunnels inside modern zero-trust VPNs (like Apple Private Relay), and how **Happy Eyeballs v2 (RFC 8305)** prevents broken IPv6 routes from stalling subscriber web browsers.',
      introduction:
        'As carriers roll out IPv6 alongside legacy IPv4 CGNAT and enterprise proxies, broken middleboxes silently blackhole traffic unless clients race paths safely.',
      sections: [
        [
          '1. MASQUE (`CONNECT-UDP` / `CONNECT-IP`) Over HTTP/3',
          'Standard TCP-based HTTPS proxies suffer severe **TCP-over-TCP meltdown** when tunneling UDP or QUIC traffic. **MASQUE** runs over **QUIC / HTTP/3**, multiplexing arbitrary **UDP datagrams (`CONNECT-UDP`)** or full **IP packets (`CONNECT-IP`)** inside congestion-controlled QUIC `DATAGRAM` frames—bypassing restrictive NAT/firewalls over standard UDP/443 with seamless connection migration.',
        ],
        [
          '2. Happy Eyeballs v2 (RFC 8305) Dual-Stack Race',
          'When an ISP advertises a broken IPv6 gateway, naive dual-stack browsers hang for 75s awaiting IPv6 SYN timeouts before falling back to IPv4. **Happy Eyeballs v2** resolves `AAAA` and `A` DNS asynchronously, prioritizes IPv6 slightly, and fires an **IPv4 connection attempt after just ~250 ms (`Connection Attempt Delay`)** if IPv6 fails to reply—canceling the loser cleanly upon first handshake win.',
        ],
      ],
      conclusion:
        'MASQUE unlocks firewalled-friendly encrypted datagram tunneling over HTTP/3, while Happy Eyeballs v2 masks broken IPv6 paths invisibly.',
    },
    ne: {
      title: 'HTTP/3 MASQUE प्रोक्सी र मिश्रित IPv4/IPv6 सञ्जालमा Happy Eyeballs v2 फेलओभर',
      question:
        'आधुनिक जिरो–ट्रस्ट VPN मा पुरानो TCP टनेलिङ समस्या हटाउन **MASQUE** कसरी चल्छ ? साथै, बिग्रिएको IPv6 मार्गले ब्राउजर नअड्कियोस् भन्न **Happy Eyeballs v2** ले कसरी काम गर्छ ?',
      introduction:
        'ड्युअल–स्ट्याक IPv6 र CGNAT सँगै चल्दा खराब मध्यवर्ती राउटरले वेबसाइट अवरुद्ध नपारून् भनी स्मार्ट क्लाइन्ट प्रोटोकल चाहिन्छ ।',
      sections: [
        [
          '१. HTTP/3 माथि MASQUE (`CONNECT-UDP/IP`)',
          'TCP–भित्र–TCP को मेल्टडाउन छल्दै **MASQUE** ले QUIC `DATAGRAM` फ्रेममा UDP र IP प्याकेट UDP/४४३ बाटै सुरक्षित पठाएर NAT र फायरवाल पार गर्छ ।',
        ],
        [
          '२. Happy Eyeballs v2 (RFC 8305) २५०ms दौड',
          'खराब IPv6 गेटवेमा ७५ सेकेन्ड कुर्नुपर्ने झन्झट हटाई ब्राउजरले पहिले `AAAA` (IPv6) कोसिस गरी **२५० ms** भित्र जवाफ नआए सिधै IPv4 समानान्तर खोल्छ र छिटो जित्ने रोज्छ ।',
        ],
      ],
      conclusion:
        'MASQUE ले आधुनिक UDP/443 VPN टनेल दिन्छ भने Happy Eyeballs v2 ले ड्युअल–स्ट्याक ग्राहक अनुभव निर्बाध राख्छ ।',
    },
    rubric: [
      ['Explained MASQUE HTTP/3 CONNECT-UDP/IP tunneling avoiding TCP-over-TCP meltdown', 'MASQUE को QUIC DATAGRAM टनेलिङ र TCP-over-TCP बचाउ लेखेको'],
      ['Detailed Happy Eyeballs v2 AAAA/A racing with ~250ms IPv4 fallback delay', 'Happy Eyeballs v2 को २५०ms फेलओभर दौड स्पष्ट पारेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5193',
    subject: 'Internet Routing Security',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — BGP Security, RPKI ROA & ASPA',
    sourcePath: NTC_PDF,
    en: {
      title: 'RPKI Route Origin Validation (ROA), ASPA Path Verification & BGP Route-Leak Mitigation (RFC 9234)',
      question:
        'Signing **RPKI ROAs** stops simple IP prefix hijacking, yet fails against **BGP Route Leaks** where a multi-homed enterprise or ISP accidentally re-advertises Tier-1 transit routes to peers. Explain how **RFC 9234 (`OTC` attribute)** and **RPKI ASPA** block route leaks cryptographically.',
      introduction:
        'A single misconfigured customer BGP filter in South Asia can reroute global banking traffic through unauthorized transit networks within seconds.',
      sections: [
        [
          '1. Why ROAs Alone Miss BGP Route Leaks',
          'An **RPKI ROA** validates only whether the **Origin AS** at the right end of an `AS_PATH` holds authority to announce a prefix. If a rogue or buggy ISP prepends the real Origin AS behind its own AS (`Fake-Transit + Real-Origin`) or leaks a Tier-1 customer’s full table across peering, ROA validation marks the path **`Valid`**!',
        ],
        [
          '2. RFC 9234 Only-to-Customer (`OTC`) & RPKI ASPA',
          '**RFC 9234** introduces BGP Roles (`Provider, Customer, Peer`) and an automatic non-transitive **`OTC` attribute** stamped on routes sent to Customers/Peers; any route carrying `OTC` received back from a Customer/Peer is dropped immediately as a leak. **RPKI ASPA (Autonomous System Provider Authorization)** goes further by publishing signed Provider lists at RIRs (`APNIC`) so carriers verify valley-free `Provider -> Customer -> Peer` transitions along the **entire `AS_PATH`**.',
        ],
      ],
      conclusion:
        'Deploying RPKI ROA + Drop-Invalid alongside RFC 9234 `OTC` and ASPA path verification closes both origin-hijack and route-leak attack surfaces.',
    },
    ne: {
      title: 'BGP सुरक्षा: RPKI ROA का सीमितता, RFC 9234 (`OTC`) र RPKI ASPA बाट Route-Leak नियन्त्रण',
      question:
        'केवल **RPKI ROA** ले किन **BGP Route Leak** वा नक्कली `AS_PATH` हाइज्याक रोक्न सक्दैन ? APNIC स्तरको **ASPA** र **RFC 9234 (`OTC`)** ले यो कसरी रोक्छन् ?',
      introduction:
        'एकल ग्राहक राउटरको सानो फिल्टर गल्तीले देशभरको इन्टरनेट ट्राफिक गलत ट्रान्जिटमार्फत घुम्न (Route Leak) सक्छ ।',
      sections: [
        [
          '१. ROA को सीमितता (Origin मात्र प्रमाणित)',
          '**ROA** ले अन्तिम Origin AS मात्र जाँच्ने हुँदा बिचौलियाले वास्तविक Origin पछाडि जोडेर बनाएको नक्कली बाटो वा ट्रान्जिट चुहावटलाई पनि `Valid` मानिदिन्छ ।',
        ],
        [
          '२. RFC 9234 `OTC` र RPKI ASPA पथ प्रमाणीकरण',
          '**RFC 9234** ले ग्राहक/पियरबाट आएको मार्गमा `OTC` एट्रिब्युट जाँचेर स्वतः लिक रोक्छ भने **RPKI ASPA** ले APNIC मा हस्ताक्षरित अपस्ट्रिम प्रदायक सूची राखी सम्पूर्ण `AS_PATH` को वैधता प्रमाणित गर्छ ।',
        ],
      ],
      conclusion:
        'ROA Drop-Invalid सँगै RFC ९२३४ र ASPA लागू गर्नाले इन्टरनेट राउटिङ पूर्ण सुरक्षित बन्छ ।',
    },
    rubric: [
      ['Demonstrated why origin-only ROAs pass valley-free route leaks and forged origin prepends', 'ROA ले Origin मात्र जाँच्दा Route Leak नरोकिने कमजोरी देखाएको'],
      ['Explained RFC 9234 OTC peering/customer flags and RPKI ASPA full-path valley-free checks', 'RFC 9234 OTC र RPKI ASPA पूर्ण पथ जाँच व्याख्या गरेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5194',
    subject: 'Network Visibility & Encrypted Traffic',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — TLS 1.3, ECH & ISP Traffic Visibility',
    sourcePath: NTC_PDF,
    en: {
      title: 'Encrypted ClientHello (ECH) & TLS 1.3 Visibility Shifts for Enterprise Firewalls vs Carrier DPI',
      question:
        'As **TLS 1.3 + DNS-over-HTTPS (DoH) + Encrypted ClientHello (ECH)** hide even the plaintext SNI domain name from passive middleboxes, explain how **carrier DPI / ISP zero-rating** and **enterprise SOC firewalls** adapt ethically without breaking end-to-end cryptography.',
      introduction:
        'Hiding SNI closes pervasive surveillance leaks, yet disrupts legacy SNI-based QoS zero-rating and passive malware domain filtering.',
      sections: [
        [
          '1. What TLS 1.3 ECH Encrypts vs Legacy Cleartext SNI',
          'Standard TLS 1.3 still leaked the destination hostname in cleartext **SNI (`youtube.com`)** during `ClientHello`. **ECH** fetches the server’s **HPKE public key via DNS HTTPS records** and encrypts the inner `ClientHello` SNI (`outer SNI = generic CDN domain` like `cloudflare-ech.com`), rendering passive SNI-based ISP throttling/blocking blind.',
        ],
        [
          '2. Adaptation Paths for Carriers & Enterprises',
          'Public ISPs pivot away from brittle SNI/DPI QoS toward **transport-layer flow behavior, DSCP/5QI APIs, L4S congestion marking, and ASN/IP reputation** without snooping hostnames. Meanwhile, corporate enterprise networks mandate managed **MDM split-horizon DNS** (disabling public DoH/ECH or applying authorized corporate TLS MITM proxies with enterprise CA certificates) strictly on company-owned endpoints.',
        ],
      ],
      conclusion:
        'ECH pushes carriers toward neutral encrypted flow telemetry while keeping enterprise malware inspection anchored on managed endpoint/DNS policies.',
    },
    ne: {
      title: 'TLS 1.3 Encrypted ClientHello (ECH) युगमा ISP DPI र इन्टरप्राइज फायरवालको अनुकूलन',
      question:
        '**DoH + TLS 1.3 ECH** ले प्याकेटमा साइटको डोमेन नाम (SNI) समेत इन्क्रिप्ट गरेपछि परम्परागत DPI र फायरवालले ट्राफिक कसरी चिन्छन् र व्यवस्थापन गर्छन् ?',
      introduction:
        'प्रयोगकर्ताको गोपनीयता बढाउने ECH ले निष्क्रिय नेटवर्क अनुगमन र परम्परागत डोमेन फिल्टरिङलाई असम्भव बनाइदिन्छ ।',
      sections: [
        [
          '१. ECH द्वारा लुकाइने भित्री SNI',
          '**ECH** ले DNS HTTPS रेकर्डको HPKE कुञ्जीबाट भित्री वास्तविक SNI इन्क्रिप्ट गरी बाहिर सामान्य CDN डोमेन मात्र देखाउने हुँदा ISP को SNI-आधारित DPI अन्धो हुन्छ ।',
        ],
        [
          '२. ISP र संस्थागत फायरवालको नयाँ मार्ग',
          'सार्वजनिक ISP ले SNI को सट्टा **फ्लो व्यवहार, L4S र IP/ASN प्रतिष्ठा** मा भर पर्नुपर्छ भने कर्पोरेट कार्यालयले स्वामित्वको डिभाइसमा **MDM स्प्लिट-होराइजन DNS वा आधिकारिक CA प्रोक्सी** बाट सुरक्षा नीति लागू गर्छन् ।',
        ],
      ],
      conclusion:
        'ECH युगमा ISP हरू तटस्थ फ्लो ट्राफिक व्यवस्थापन र कार्यालयहरू व्यवस्थापन–आबद्ध एन्डपोइन्ट सुरक्षामा सर्नुपर्छ ।',
    },
    rubric: [
      ['Explained HPKE-encrypted inner ClientHello hiding real SNI behind generic outer CDN SNI', 'ECH ले HPKE बाट वास्तविक SNI लुकाउने कार्यविधि लेखेको'],
      ['Separated carrier neutral flow/IP-reputation controls from managed enterprise MDM/split-DNS policies', 'ISP फ्लो विधि र कर्पोरेट MDM/स्प्लिट-DNS नीति अलग व्याख्या गरेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5195',
    subject: 'Broadband Subscriber Management (BNG)',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — FTTH BNG, PPPoE & IPoE Architecture',
    sourcePath: NTC_PDF,
    en: {
      title: 'Broadband Network Gateway (BNG): Legacy PPPoE vs IPoE (DHCPv6-PD) Scaling for 1M+ FTTH Homes',
      question:
        'Why do large FTTH operators migrate residential broadband subscribers from **PPPoE** onto **IPoE (DHCP + RADIUS + DHCPv6 Prefix Delegation)** on disaggregated BNGs? Compare MTU, keepalive churn, and multicast efficiency.',
      introduction:
        'PPPoE evolved over 1990s dial-up/ADSL modems; at multi-gigabit FTTH speeds, PPP framing and keepalive timers waste BNG CPU and break clean IPv6 multicast.',
      sections: [
        [
          '1. PPPoE Framing Overhead & Reconnect Storms',
          '**PPPoE** steals **8 bytes of MTU (`1492 bytes`)**, forces user-plane PPP session encapsulation, and sends periodic **LCP Echo keepalives**—triggering massive PADT/PADI **PPPoE reconnect storms** across BNG CPUs whenever an OLT power-cycles 20,000 ONTs simultaneously.',
        ],
        [
          '2. IPoE Clean Framing, Option 82 & Disaggregated CUPS-BNG',
          '**IPoE** carries native **1500-byte Ethernet IPv4/IPv6** packets with zero tunnel overhead. BNGs authenticate physical lines transparently using **DHCP Option 82 (`Circuit-ID / Remote-ID`) + RADIUS CoA**, assign `/56` LAN subnets cleanly via **DHCPv6-PD**, handle multicast effortlessly without PPP replication, and scale effortlessly via **CUPS-BNG** (centralized control plane + distributed user planes).',
        ],
      ],
      conclusion:
        'IPoE with Option 82/DHCPv6-PD eliminates 8-byte PPP overhead and reconnect storms while unlocking clean CUPS-BNG scaling.',
    },
    ne: {
      title: '१० लाख+ FTTH ग्राहकका लागि BNG मा पुरानो PPPoE बनाम आधुनिक IPoE (DHCPv6-PD)',
      question:
        'ठूला FTTH प्रदायकहरू किन **PPPoE** छोडेर **IPoE** र **CUPS-BNG** मा सरेका छन् ? MTU हानि, OLT रिबुट आँधी र Option 82/DHCPv6-PD का फाइदा तुलना गर्नुहोस् ।',
      introduction:
        'डायल–अप युगको PPPoE प्रोटोकलले आधुनिक गिगाबिट फाइबर सेवामा अनावश्यक ओभरहेड र अस्थिरता सिर्जना गर्छ ।',
      sections: [
        [
          '१. PPPoE को ८–बाइट हानि र पुनःजडान आँधी',
          '**PPPoE** ले **८ बाइट MTU (`१४९२`)** घटाउँछ र बत्ती गएर २०,००० ONT एकैसाथ आउँदा PADT/PADI सिग्नलिङ आँधीले BNG CPU थिलथिलो पार्छ ।',
        ],
        [
          '२. IPoE, Option 82 र CUPS-BNG स्केलिङ',
          '**IPoE** ले पूर्ण १५००–बाइट फ्रेममा **DHCP Option 82 + RADIUS** बाट प्रमाणिकरण गरी **DHCPv6-PD (`/56`)** र सफा मल्टिकास्ट दिन्छ, जसले CUPS-BNG स्केलिङ सहज बनाउँछ ।',
        ],
      ],
      conclusion:
        'IPoE अपनाउनाले FTTH को थ्रुपुट, IPv6 विस्तार र BNG स्थिरता उल्लेखनीय रूपमा बढ्छन् ।',
    },
    rubric: [
      ['Identified 8-byte 1492 MTU penalty and post-outage PPPoE PADI/LCP reconnect storms', 'PPPoE को ८-बाइट MTU हानि र रिबुट आँधी समस्या लेखेको'],
      ['Explained IPoE native 1500 MTU, DHCP Option 82/RADIUS auth, DHCPv6-PD, and CUPS-BNG', 'IPoE को Option 82, DHCPv6-PD र CUPS-BNG लाभ स्पष्ट पारेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5196',
    subject: 'Industrial 5G & Deterministic Ethernet',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Private 5G NPN & Time-Sensitive Networking',
    sourcePath: NTC_PDF,
    en: {
      title: '5G Non-Public Networks (NPN) Integrated With IEEE 802.1Qbv Time-Sensitive Networking (TSN)',
      question:
        'How does a **5G system** act logically as a deterministic **IEEE TSN bridge** inside automated factories, hydropower gates, or smart substations—synchronizing wired **802.1Qbv** gate schedules across wireless NR air interfaces?',
      introduction:
        'Industrial PLCs and substation relays demand microsecond bounded jitter (`< 1 ms`) impossible on standard best-effort Wi-Fi or 4G.',
      sections: [
        [
          '1. 5G System as a Virtual TSN Bridge (Rel-16/17)',
          'To interconnect seamlessly with wired **PROFINET / OPC-UA TSN** switches, 3GPP exposes the entire 5G system (`UE <-> gNB <-> UPF`) as a single virtual **IEEE 802.1Q TSN Bridge**. Two Translator nodes—**DS-TT** (Device-Side TSN Translator on the UE) and **NW-TT** (Network-Side TSN Translator on the UPF)—translate external TSN **gPTP (802.1AS)** precision clocks across the 5G internal clock (`< 1 µs` accuracy).',
        ],
        [
          '2. 802.1Qbv Time-Aware Shaping & Configured Grants',
          'The 5G Core **TSN AF** exchanges **802.1Qbv Gate Control Lists** with the industrial CNC controller, instructing gNBs to lock periodic **Configured Grant (CG)** UL/DL radio slots and **PDCP Packet Duplication** across independent RLC links—delivering wired-grade `99.9999%` determinism over factory floors.',
        ],
      ],
      conclusion:
        'DS-TT/NW-TT gPTP translation and Configured Grants integrate 5G wireless mobility natively into deterministic industrial TSN Ethernet.',
    },
    ne: {
      title: 'जलविद्युत् र स्मार्ट उद्योगमा 5G Non-Public Network (NPN) र IEEE 802.1Qbv TSN समन्वय',
      question:
        'कारखाना र सब–स्टेसनका संवेदनशील उपकरणका लागि **५जी प्रणाली** कसरी भर्चुअल **IEEE TSN ब्रिज** का रूपमा काम गर्छ ? **DS-TT/NW-TT**, **gPTP** र **802.1Qbv** समय–तालिका व्याख्या गर्नुहोस् ।',
      introduction:
        'औद्योगिक रोबोट र ग्रिड प्रोटेक्सन रिलेलाई माइक्रोसेकेन्ड स्थिर जिटर चाहिन्छ, जुन साधारण वाइफाइ वा ४जीले दिन सक्दैन ।',
      sections: [
        [
          '१. भर्चुअल TSN ब्रिज र DS-TT / NW-TT अनुवादक',
          'UE तर्फ **DS-TT** र UPF तर्फ **NW-TT** ले बाहिरी **IEEE 802.1AS (gPTP)** सूक्ष्म घडीलाई ५जी प्रणालीमार्फत `< १ µs` शुद्धतासहित पार गराई सिङ्गो TSN ब्रिज बनाउँछन् ।',
        ],
        [
          '२. ८०२.१Qbv गेट र Configured Grant रेडियो स्लट',
          '**TSN AF** ले समय-तालिका ताल्चाबद्ध **Configured Grant** रेडियो स्लट र **PDCP डुप्लिकेसन** मिलाएर तारजस्तै ९९.९९९९% भरपर्दो वायरलेस नियन्त्रण सुनिश्चित गर्छ ।',
        ],
      ],
      conclusion:
        'TSN र ५जी को मिलनले ताररहित औद्योगिक स्वचालन र स्मार्ट ऊर्जा सब–स्टेसनमा क्रान्ति ल्याउँछ ।',
    },
    rubric: [
      ['Explained 5GS virtual TSN bridge via DS-TT/NW-TT and <1 us gPTP time translation', 'DS-TT/NW-TT र gPTP समय अनुवादसहित भर्चुअल TSN ब्रिज लेखेको'],
      ['Linked 802.1Qbv schedules to 5G NR Configured Grants and PDCP duplication reliability', '802.1Qbv गेट र ५जी Configured Grant/PDCP विश्वसनीयता जोडेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5197',
    subject: 'LPWAN & Agricultural Sensor Networks',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — LoRaWAN MAC & Rural IoT Design',
    sourcePath: NTC_PDF,
    en: {
      title: 'LoRaWAN Class A/B/C Modes, Adaptive Data Rate (ADR) Tuning & Gateway Duty-Cycle Limits in Smart Farming',
      question:
        'Design a **LoRaWAN** IoT architecture for soil-moisture and landslide telemetry across Nepal’s Terai and mid-hills: contrast **Class A, B, and C** power profiles, explain **ADR (SF7–SF12)** link scaling, and prevent gateway duty-cycle saturation.',
      introduction:
        'Battery-powered agricultural and GLOF slope sensors must run 5–10 years on single Li-SOCl2 cells without cellular SIM bills.',
      sections: [
        [
          '1. Class A vs B vs C & Spreading Factor (SF7–SF12) Trade-Offs',
          '**Class A** sleeps permanently until an uplink transmit followed by two tiny **RX1/RX2 receive windows** (multi-year battery life). **Class B** adds synchronized periodic beacon receive slots for scheduled irrigation valves, while **Class C** listens continuously (mains-powered alerts). **ADR** assigns **SF7** (fast ~5.4 kbps, low airtime) to nearby sensors and **SF12** (~250 bps, +20 dB link budget, `20×` longer airtime) solely to distant hill-shadow nodes.',
        ],
        [
          '2. Preventing Airtime Collisions & Duty-Cycle Starvation',
          'Unlicensed ISM bands restrict transmit **duty cycles (~1%)**, and slow SF12 frames jam ALOHA channels rapidly (`downlink ACK storms` starve gateways). Best practices avoid confirmed uplinks on every packet, stagger randomized send windows, and deploy redundant multi-gateway LoRa receivers.',
        ],
      ],
      conclusion:
        'Class A ADR tuning paired with unconfirmed uplink telemetry lets solar-gateway LoRaWAN networks span entire Nepali valleys on tiny batteries.',
    },
    ne: {
      title: 'नेपाली स्मार्ट कृषिमा LoRaWAN Class A/B/C, ADR (SF7–SF12) र गेटवे ड्युटी–साइकल सीमा',
      question:
        'तराईको सिँचाइ र पहाडको पहिरो सेन्सरका लागि **LoRaWAN Class A, B, C**, **Adaptive Data Rate (SF7–SF12)** र च्यानल ड्युटी–साइकल भिड नियन्त्रण कसरी डिजाइन गरिन्छ ?',
      introduction:
        'वर्षौँसम्म सानो ब्याट्रीमा चल्ने ग्रामीण सेन्सरका लागि कम ऊर्जा र लामो रेडियो दायराबीच सन्तुलन चाहिन्छ ।',
      sections: [
        [
          '१. Class A/B/C र Spreading Factor (SF7–SF12)',
          '**Class A** ले डेटा पठाउँदा मात्र RX1/RX2 खोलेर ५–१० वर्ष ब्याट्री टिकाउँछ, **Class B** ले निश्चित समयमा पम्प नियन्त्रण लिन्छ र **Class C** निरन्तर खुला रहन्छ । **ADR** ले नजिक **SF7** र टाढा अवरुद्ध क्षेत्रमा **SF12** (+२० dB गेन) दिन्छ ।',
        ],
        [
          '२. एयरटाइम र १% ड्युटी–साइकल सुरक्षा',
          'SF12 ले २०× लामो समय लिने र कन्फर्मड डाउन्लिङ्क ACK ले गेटवे ड्युटी–साइकल (१%) सिध्याउने हुँदा सामान्य सेन्सरमा **Unconfirmed Uplink** र अनियमित समय अन्तर राखिन्छ ।',
        ],
      ],
      conclusion:
        'Class A, ADR र अनकन्फर्मड टेलिमेट्रीले दुर्गम पहाड र खेतमा सस्तो र दीर्घकालीन IoT सञ्जाल सम्भव पार्छन् ।',
    },
    rubric: [
      ['Contrasted Class A/B/C receive windows and SF7 vs SF12 airtime/link-budget trade-offs', 'Class A/B/C ब्याट्री र SF7 बनाम SF12 एयरटाइम/दायरा तुलना गरेको'],
      ['Addressed 1% ISM gateway duty-cycle bottlenecks from confirmed downlink ACKs', '१% ड्युटी-साइकल र डाउन्लिङ्क ACK जाम समाधान लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5198',
    subject: '5G Non-Terrestrial Networks (NTN)',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Satellite-Terrestrial Convergence (3GPP Rel-17)',
    sourcePath: NTC_PDF,
    en: {
      title: '3GPP Release-17 Satellite NTN: Large-RTT HARQ Stalls, Ephemeris Timing & Doppler Pre-Compensation',
      question:
        'Connecting ordinary 5G phones directly to **LEO/GEO satellites (3GPP Rel-17 NTN)** breaks standard terrestrial NR timing loops. Explain **Doppler pre-compensation**, **UE-assisted timing advance (TA)** via satellite ephemeris, and **disabled-HARQ** mitigations.',
      introduction:
        'Satellite distances jump from 3 km cell radii to 600–35,786 km, introducing massive propagation latency and orbital velocity frequency shifts.',
      sections: [
        [
          '1. Ephemeris Timing Advance & Orbital Doppler Shifts',
          'Terrestrial NR limits Timing Advance (`TA`) to `< 100 km`. At **600 km LEO** (~7.5 km/s velocity) or **36,000 km GEO** (270–500 ms RTT), **Rel-17 NTN** broadcasts **satellite ephemeris vectors (`SIB19`)** so GNSS-equipped UEs compute round-trip propagation delay (`common + UE-specific TA`) and **pre-compensate $\\pm 40\\text{ kHz}$ Doppler frequency shifts** before transmitting RACH preambles.',
        ],
        [
          '2. HARQ Process Expansion vs HARQ Disabling',
          'Standard NR stops waiting after **16 parallel HARQ processes** (`~16 ms`), causing severe **stop-and-wait throughput starvation** over 500 ms GEO RTTs! Rel-17 expands active **HARQ processes up to 32** and allows selective **HARQ feedback disabling** (`harq-FeedbackDisabled`) per logical channel, shifting reliability upward to RLC ARQ or higher-rate coding.',
        ],
      ],
      conclusion:
        'Ephemeris-guided pre-compensation, 32+ HARQ pools, and selective HARQ disabling bring standard smartphones directly onto space-based 5G coverage across remote Himalayan valleys.',
    },
    ne: {
      title: '3GPP Rel-17 स्याटेलाइट 5G NTN: ठूलो RTT HARQ अवरोध, Ephemeris समय र डपलर समायोजन',
      question:
        'साधारण ५जी फोनलाई **LEO/GEO स्याटेलाइट (Rel-17 NTN)** सँग जोड्दा सामान्य रेडियो टाइमिङ किन भाँचिन्छ ? **डपलर प्रि–कम्पेन्सेसन**, **Ephemeris TA** र **HARQ निलम्बन** प्रविधि लेख्नुहोस् ।',
      introduction:
        '६०० किमी LEO को तीव्र गति र ३६,००० किमी GEO को ५००ms ढिलाइले स्थलीय ५जी टाइमर फेल बनाउँछ ।',
      sections: [
        [
          '१. Ephemeris टाइमिङ र डपलर प्रि–कम्पेन्सेसन',
          'स्याटेलाइटले **`SIB19` मार्फत आफ्नो कक्षीय मार्ग (Ephemeris)** पठाएपछि फोनले GNSS बाट सटिक **Timing Advance (TA)** र ७.५ km/s गतिको **$\\pm 40$ kHz डपलर शिफ्ट** प्रसारणअघि नै सच्याउँछ ।',
        ],
        [
          '२. ३२ HARQ र HARQ निष्क्रियता',
          '१६ HARQ च्यानल ५००ms RTT मा रोकिने हुँदा Rel-17 ले **३२ HARQ** र उच्च–ढिलाइमा **HARQ फिडब्याक बन्द** गरी RLC ARQ मा भरोसा गर्ने सुविधा थपेको छ ।',
        ],
      ],
      conclusion:
        'Ephemeris पूर्व–समायोजन र लचिलो HARQ ले हिमाली छाया क्षेत्रसम्म सिधै स्मार्टफोन ५जी कभरेज विस्तार गर्छन् ।',
    },
    rubric: [
      ['Explained SIB19 ephemeris broadcast for UE GNSS TA computation and Doppler pre-compensation', 'SIB19 Ephemeris बाट TA र डपलर पूर्व-समायोजन लेखेको'],
      ['Diagnosed 16-HARQ stop-and-wait RTT starvation and Rel-17 32-HARQ / feedback-disabling fixes', 'ठूलो RTT मा HARQ अवरोध र ३२-HARQ/निष्क्रियता समाधान स्पष्ट पारेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5199',
    subject: 'Carrier DNS Security & Scalability',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Carrier Recursive DNS & DDoS Defense',
    sourcePath: NTC_PDF,
    en: {
      title: 'Carrier Recursive DNS Scaling: Aggressive `NSEC` Negative Caching (RFC 8198) & Water-Torture Defense',
      question:
        'ISP recursive DNS resolvers serving millions of mobile/FTTH subscribers routinely collapse under **Random Subdomain ("Water Torture") DDoS floods** (`<rand>.target.com`). Explain **RFC 8198 Aggressive NSEC Caching**, **QNAME Minimization**, and DNS cache-partitioning defenses.',
      introduction:
        'Attackers turn an ISP’s own broadband subscribers’ infected IoT routers into query cannons exhausting upstream authoritative slots.',
      sections: [
        [
          '1. Random Subdomain (Water Torture) Attack Mechanics',
          'Because randomized prefixes (`x89f2.example.com`) miss the ISP resolver’s cache 100% of the time, the resolver floods upstream authoritative servers, filling outbound recursion state slots (`SERVFAIL` across legitimate websites!).',
        ],
        [
          '2. RFC 8198 Aggressive NSEC, Stale Serving & Per-Zone Rate Limits',
          'With DNSSEC signed zones, **RFC 8198** lets the ISP resolver cache **signed `NSEC` / `NSEC3` gap ranges**—synthesizing `NXDOMAIN` answers **locally for any unallocated prefix inside the gap** without querying upstream! Combined with **RFC 8767 Serve-Stale** (keeping valid expired records online during outages), **QNAME minimization**, and **per-domain recursion quotas (`max-recursion-queries`)**, NTC resolvers absorb multi-million QPS floods effortlessly.',
        ],
      ],
      conclusion:
        'Aggressive NSEC range caching, Serve-Stale resilience, and strict recursion quotas turn vulnerable ISP resolvers into resilient DNS infrastructure.',
    },
    ne: {
      title: 'ISP DNS स्केलिङ: Aggressive `NSEC` नेगेटिभ क्यासिङ (RFC 8198) र Water-Torture DDoS रक्षा',
      question:
        'संक्रमित राउटरबाट आउने अनियमित सबडोमेन (**DNS Water-Torture**) आक्रमणले ISP को रिकर्सिभ DNS कसरी ढाल्छ ? **RFC 8198 Aggressive NSEC**, **Serve-Stale** र दर–सीमा रक्षा लेख्नुहोस् ।',
      introduction:
        'हरेक पटक नयाँ अनियमित डोमेन सोध्दा क्यास मिस भएर ISP रिजल्भरले बाह्य सर्भरमा अनुरोध थुपारी सेवा ठप्प पार्छ ।',
      sections: [
        [
          '१. Water-Torture आक्रमणको प्रभाव',
          'नभएको `<random>.target.com` को हरेक क्वेरी क्यास बाहिर जाँदा रिजल्भरको रिकर्सन क्यु भरिन्छ र सबै वैध वेबसाइटको DNS `SERVFAIL` हुन थाल्छ ।',
        ],
        [
          '२. RFC 8198 र सर्व–स्टेल (Serve-Stale) रक्षा',
          '**RFC 8198** ले DNSSEC का हस्ताक्षरित **`NSEC` दायरा** क्यास गरी बीचका जुनसुकै नक्कली सबडोमेनलाई रिजल्भरबाटै तुरुन्त `NXDOMAIN` फर्काउँछ; साथै **Serve-Stale** र प्रति–डोमेन रिकर्सन कोटाले पूर्ण सुरक्षा दिन्छन् ।',
        ],
      ],
      conclusion:
        'Aggressive NSEC र कडा रिकर्सन कोटाले ISP DNS सर्भरलाई विशाल सबडोमेन DDoS आक्रमणबाट जोगाउँछन् ।',
    },
    rubric: [
      ['Diagnosed Water-Torture cache misses exhausting upstream recursion slots into SERVFAIL', 'Water-Torture क्यास मिसले रिकर्सन स्लट भरिने समस्या लेखेको'],
      ['Explained RFC 8198 signed NSEC gap synthesis plus Serve-Stale and per-zone recursion caps', 'RFC 8198 NSEC स्थानीय NXDOMAIN, Serve-Stale र दर-सीमा समाधान लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5200',
    subject: 'Anycast Routing & ECMP Load Distribution',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Anycast Stability & IP Core Forwarding',
    sourcePath: NTC_PDF,
    en: {
      title: 'BGP Anycast Geo-Steering Instability & Multi-Tier ECMP Hash Polarization Mitigation',
      question:
        'Why do stateful TCP/HTTP Anycast PoPs flap sessions under BGP churn, and how does **ECMP Hash Polarization** silently starve 50% of core backbone links across spine-leaf tiers unless **symmetric hash seeds** vary per layer?',
      introduction:
        'Anycast routing relies on stateless BGP metrics, while multi-stage Equal-Cost Multipath fabrics depend critically on entropy independence.',
      sections: [
        [
          '1. BGP Anycast Session Flapping & Stateful Remedies',
          'If BGP IGP path costs oscillate slightly between two Anycast PoPs (e.g., Kathmandu & Birgunj), packets for one live TCP flow bounce to the second PoP lacking TCP state—triggering **`RST` drops**. Mitigations terminate TCP locally behind stable Anycast **L4 DSR/Maglev clusters** with **Anycast BGP session pinning** or use stateless **UDP/DNS** and **QUIC Connection-ID routing**.',
        ],
        [
          '2. Multi-Stage ECMP Hash Polarization',
          'If Tier-1 and Tier-2 switches run the **exact same 5-tuple hash function and seed**, Tier-1 pushes only even-hash flows onto a subset of links, and Tier-2 hashes that *already-filtered subset* down the *exact same subset of downstream ports*—leaving half the expensive links idle! Configuring **distinct per-tier ECMP hash seeds/rotations** or **Resilient Hashing (DLB)** restores balanced utilization.',
        ],
      ],
      conclusion:
        'Varying ECMP hash seeds per fabric tier unlocks full backbone capacity, while QUIC CIDs or L4 DSR stabilize multi-PoP Anycast.',
    },
    ne: {
      title: 'BGP Anycast स्थिरता र बहु–स्तरीय कोर नेटवर्कमा ECMP Hash Polarization समाधान',
      question:
        'BGP मार्ग हल्लिँदा स्टेटफुल Anycast TCP सेसन किन टुट्छन् ? स्पाइन–लिफ स्विच तहमा **ECMP Hash Polarization** ले ५०% लिङ्क कसरी खाली राख्छ र अलग ह्यास सिडले कसरी सुधार्छ ?',
      introduction:
        'एउटै ह्यास सूत्र सबै तहमा दोहोरिँदा ब्याकबोन क्षमताको आधा हिस्सा प्रयोगै नभई खेर जाने अदृश्य समस्या आउँछ ।',
      sections: [
        [
          '१. Anycast सेसन फ्ल्यापिङ र QUIC/Maglev',
          'IGP लागत हल्लिँदा TCP प्याकेट अर्को PoP मा पुगेर `RST` नआओस् भनी **Maglev/DSR** वा **QUIC Connection-ID** राउटिङ प्रयोग गरिन्छ ।',
        ],
        [
          '२. ECMP Hash Polarization निवारण',
          'सबै तहका राउटरले एउटै ह्यास सिड चलाउँदा पहिल्यै छानिएका फ्लो तल्लो तहमा पनि एकैतिर थुप्रिने (**Polarization**) हुँदा प्रत्येक तहमा **फरक ह्यास सिड (Seed)** वा **Resilient Hashing** सेट गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'प्रति–तह फरक ECMP ह्यास सिडले पूर्ण कोर ब्यान्डविथ उपयोग र Anycast स्थिरता सुनिश्चित गर्छन् ।',
    },
    rubric: [
      ['Identified BGP Anycast TCP mid-flow RST flapping and QUIC CID/Maglev fixes', 'Anycast TCP RST समस्या र QUIC CID/Maglev समाधान लेखेको'],
      ['Explained identical-seed multi-tier ECMP hash polarization and per-tier seed variation fix', 'समान ह्यास सिडले हुने ECMP Polarization र फरक सिड समाधान स्पष्ट पारेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5201',
    subject: 'MPLS Backbone Hash Scalability',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — MPLS Entropy Labels & Tunnel Hashing',
    sourcePath: NTC_PDF,
    en: {
      title: 'MPLS Entropy Labels (RFC 6790) & Fat-Flow Load Balancing Across Encrypted L2/L3 Tunnels',
      question:
        'Transit MPLS core (`P`) routers load-balance across 100G LAG/ECMP bundles, yet traffic carrying encrypted **IPsec / MPLS L2VPN / GRE** collapses onto one physical fiber strand ("elephant-flow pinning"). Explain how **MPLS Entropy Labels (EL/ELI)** solve this cleanly.',
      introduction:
        'Core P-routers cannot parse arbitrarily deep below MPLS labels or encrypted payloads to extract inner 5-tuple entropy.',
      sections: [
        [
          '1. Shallow Label-Stack Bottleneck',
          'When an ingress PE wraps 500 user TCP streams inside a single MPLS LSP or encrypted VRF tunnel, transit P-routers only see identical **outer MPLS transport labels** (`L3VPN + LSP`), hashing every single user onto **one 100G member link** while parallel fibers sit empty.',
        ],
        [
          '2. Ingress-Computed MPLS Entropy Label (RFC 6790)',
          'At the network edge where cleartext inner 5-tuples are visible, the ingress **PE computes a 20-bit flow hash** and pushes two labels directly below the transport label: **`ELI` (Special Purpose Label `7` = Entropy Label Indicator)** + **`EL` (computed Entropy Label)**. Transit P-routers skip deep packet inspection entirely and hash purely on `EL`—distributing flows evenly across LAG/ECMP bundles without reordering packets inside a flow.',
        ],
      ],
      conclusion:
        'MPLS Entropy Labels delegate inner-flow hashing to the edge PE, giving P-routers effortless wire-speed ECMP balance even over encrypted VPNs.',
    },
    ne: {
      title: 'इन्क्रिप्टेड टनेल र LAG बन्डलमा MPLS Entropy Labels (RFC 6790) लोड सन्तुलन',
      question:
        'L2VPN, GRE वा IPsec टनेल बोक्ने कोर MPLS P-राउटरमा सयौँ गिगाबिट ट्राफिक एउटै फाइबर लिङ्कमा किन थुप्रिन्छ ? **MPLS Entropy Label (ELI + EL)** ले यो कसरी सुल्झाउँछ ?',
      introduction:
        'कोर राउटरले गहिरो इन्क्रिप्टेड हेडर पढ्न नसक्दा बाहिरी समान लेबल देखेर सबै ग्राहकको ट्राफिक एउटै तारमा पठाइदिन्छ ।',
      sections: [
        [
          '१. एकरूप बाहिरी लेबल समस्या',
          'सयौँ युजर सेसन एउटै बाहिरी MPLS लेबलभित्र बेरिँदा ट्रान्जिट राउटरले फरक ५–टपल नदेख्ने भई बहु–लिङ्क ECMP/LAG को एउटै लिङ्क भरिन्छ ।',
        ],
        [
          '२. एज PE द्वारा Entropy Label (`ELI = 7` + `EL`)',
          'सुरुवाती **PE राउटर** ले भित्री स्पष्ट ५–टपलको २०–बिट ह्यास निकालेर **`ELI (7)` + `EL`** लेबल राखिदिँदा कोर P-राउटरले गहिरो प्याकेट नखोलीकनै `EL` बाट सन्तुलित ECMP वितरण गर्छन् ।',
        ],
      ],
      conclusion:
        'MPLS Entropy Label ले एजमै फ्लो–ह्यास गणना गरी कोर राउटरमा समान ब्यान्डविथ वितरण सुनिश्चित गर्छ ।',
    },
    rubric: [
      ['Diagnosed single-label/encrypted tunnel hashing pinning all flows onto one ECMP/LAG link', 'बाहिरी समान MPLS लेबलले एउटै लिङ्कमा ट्राफिक थुप्रिने समस्या लेखेको'],
      ['Explained edge PE ELI(7)+EL stack insertion allowing P-router stateless flow balancing', 'एज PE को ELI(7)+EL विधि र कोर P-राउटर सन्तुलन स्पष्ट पारेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5202',
    subject: 'Last-Mile Broadband Migration Economics',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Nepali ISP & FTTH Access Migration',
    sourcePath: NTC_PDF,
    en: {
      title: 'Coaxial/DOCSIS vs RFoG vs Full GPON/XGS-PON Last-Mile Upgrade Economics for Nepali Cable ISPs',
      question:
        'Local Nepali cable-TV ISPs running legacy coaxial HFC/copper Ethernet face rising pole-lease fees, monsoon surge damage, and symmetric upload demands. Compare upgrading via **DOCSIS 3.1 / RFoG** against greenfield **GPON/XGS-PON FTTH** on TCO and spectrum.',
      introduction:
        'Maintaining active powered RF amplifiers along chaotic Nepali utility poles creates unsustainable OPEX compared to passive optical trees.',
      sections: [
        [
          '1. Active Coax/DOCSIS & RFoG Bottlenecks',
          '**HFC/DOCSIS** relies on chained street RF amplifiers requiring field power supplies/batteries (failing constantly during power outages) and asymmetrical low-split upstream noise ingress (`5–42 MHz`). **RFoG (Radio Frequency over Glass)** eliminates active coax amplifiers yet suffers **Optical Beat Interference (OBI)** on shared upstream bursts and locks ISPs inside narrow legacy RF modulation limits.',
        ],
        [
          '2. Full GPON/XGS-PON Economic Dominance',
          '**GPON/XGS-PON** eliminates all powered outdoor street electronics, trims pole cable weight drastically (cutting municipal/NEA pole rental costs), delivers 2.5G–10G symmetric speeds with **zero RF noise ingress or monsoon lightning induction**, and drops 5-year OPEX by >50%—making full FTTH overlay cheaper long-term than patching legacy coax.',
        ],
      ],
      conclusion:
        'Eliminating outdoor active power, OBI glitches, and heavy coax cables makes direct GPON/XGS-PON FTTH migration overwhelmingly superior in Nepal.',
    },
    ne: {
      title: 'नेपाली केबल ISP का लागि Coaxial/DOCSIS, RFoG र पूर्ण GPON/XGS-PON को आर्थिक तुलना',
      question:
        'नेपालको पोल भाडा, बत्ती कटौती र अपलोड मागबीच पुराना केबल ISP ले **DOCSIS 3.1/RFoG** मा स्तरोन्नति गर्नु ठिक कि सिधै **GPON/XGS-PON FTTH** मा जानु ? TCO र प्राविधिक तुलना गर्नुहोस् ।',
      introduction:
        'सडकका पोलमा बिजुली चाहिने सक्रिय एम्प्लिफायर मर्मत गर्नुभन्दा निष्क्रिय फाइबर जडान दीर्घकालीन रूपमा सस्तो हुन्छ ।',
      sections: [
        [
          '१. DOCSIS र RFoG का प्राविधिक अवरोध',
          '**HFC/DOCSIS** मा पोल–पोलका एम्प्लिफायरलाई ब्याट्री चाहिन्छ र कम अपलिङ्क फ्रिक्वेन्सीमा न्वाइज पस्छ, भने **RFoG** मा साझा अपलिङ्क लेजर जुध्ने **OBI समस्या** आउँछ ।',
        ],
        [
          '२. पूर्ण GPON/XGS-PON को आर्थिक र प्राविधिक लाभ',
          '**FTTH PON** मा बाहिरी बिजुली नचाहिने, केबल हलुका भई पोल भाडा घट्ने, चट्याङ नलाग्ने र ५ वर्षको सञ्चालन खर्च ५०%+ घट्ने हुँदा सिधै PON रूपान्तरण श्रेष्ठ छ ।',
        ],
      ],
      conclusion:
        'बाहिरी पावर–मुक्त र OBI–रहित GPON/XGS-PON नै नेपाली ISP हरूको दिगो अन्तिम–माइल प्रविधि हो ।',
    },
    rubric: [
      ['Identified active street-amp power failures in DOCSIS and upstream OBI in RFoG', 'DOCSIS को बाहिरी एम्प्लिफायर र RFoG को OBI समस्या देखाएको'],
      ['Justified GPON/XGS-PON superiority via zero outdoor power, pole weight savings, and symmetric OPEX wins', 'FTTH PON को शून्य बाहिरी पावर, पोल बचत र कम OPEX लाभ लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5203',
    subject: 'Tower Lightning & Surge Coordination',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — BTS Site Electrical Protection',
    sourcePath: NTC_PDF,
    en: {
      title: 'Multi-Stage Class-B/C Surge Protection Device (SPD) Coordination & Feeder Grounding at BTS Towers',
      question:
        'Explain why installing a single outlet surge strip fails to protect hilltop BTS rectifiers from direct/near lightning strikes, and design a **3-zone LPZ (Type 1 / Class-B + Type 2 / Class-C) SPD coordination** plus **RF/Hybrid-cable feeder grounding** layout.',
      introduction:
        'Lightning injects tens of kiloamperes ($10/350\\ \\mu\\text{s}$ waveforms) that blow past fine electronics unless stepped down through coordinated energy zones.',
      sections: [
        [
          '1. Stepped Class-B (Type 1) & Class-C (Type 2) SPD Decoupling',
          'At building service entry (**LPZ 0->1**), a heavy **Type 1 / Class-B spark-gap SPD** (`10/350 µs`, 50–100 kA) shunts massive direct lightning energy to ground while clamping to ~1.5–2.5 kV. Downstream at the rectifier DC/AC sub-panel (**LPZ 1->2**), a fast **Type 2 / Class-C MOV SPD** (`8/20 µs`) clamps residual surges below `< 1.0 kV`. Inserting **line inductance (cable distance >= 10m or decoupling choke)** ensures Class-B fires before tiny Class-C MOVs explode!',
        ],
        [
          '2. Tower RF Feeder & Optical/DC Hybrid Grounding',
          'Coax or DC-power hybrid trunks down the tower must use **feeder grounding kits at top, middle (every 30m), and bottom entry** bonded straight to the **External Ground Bar (EGB)** outside the shelter—routing lightning currents directly to earth *outside* the equipment rack.',
        ],
      ],
      conclusion:
        'Energy-coordinated Type 1/Type 2 SPDs plus external top-mid-bottom tower feeder grounding keep hilltop BTS sites operational through severe monsoon storms.',
    },
    ne: {
      title: 'BTS टावरमा Class-B/C सर्ज प्रोटेक्सन (SPD) समन्वय र फिडर ग्राउन्डिङ डिजाइन',
      question:
        'पहाडी BTS टावरमा सानो आउटलेट सर्ज–प्रोटेक्टर किन जलेर उपकरण बिग्रन्छ ? तीन–जोन **Type 1 (Class-B) + Type 2 (Class-C) SPD** समन्वय र टावर **फिडर ग्राउन्डिङ** खाका कोर्नुहोस् ।',
      introduction:
        'चट्याङको विशाल किलोएम्पियर करेन्ट एकै चरणमा रोक्न नसकिने हुँदा क्रमबद्ध ऊर्जा घटाउने जोन विभाजन अनिवार्य हुन्छ ।',
      sections: [
        [
          '१. Class-B र Class-C SPD डिकप्लिङ समन्वय',
          'मुख्य प्रवेशमा भारी **Type 1 / Class-B** (`१०/३५० µs`) ले ५०–१०० kA ऊर्जा पृथ्वीमा पठाउँछ र १० मिटर केबल/इन्डक्टेन्स दूरीपछि रेक्टिफायरमा रहेको छिटो **Type 2 / Class-C MOV** (`८/२० µs`) ले बाँकी भोल्टेज `< १ kV` भित्र सीमित गर्छ ।',
        ],
        [
          '२. टावर केबल माथि–मध्य–तल बाहिरी ग्राउन्डिङ',
          'टावरबाट झर्ने DC/RF केबललाई **माथि, हरेक ३० मिटर र सेल्टर प्रवेशबाहिर (EGB)** मा अर्थिङ किट लगाउँदा चट्याङ र्‍याकभित्र नपसी बाहिरैबाट जमीनमा जान्छ ।',
        ],
      ],
      conclusion:
        'स्तरबद्ध SPD समन्वय र बाहिरी EGB फिडर ग्राउन्डिङले मनसुनमा पहाडी BTS साइट सुरक्षित राख्छन् ।',
    },
    rubric: [
      ['Detailed Type 1 (10/350 us) to Type 2 (8/20 us) SPD staging with 10m/inductor decoupling', 'Type 1 र Type 2 SPD को डिकप्लिङ दूरीसहितको क्रमबद्ध सुरक्षा लेखेको'],
      ['Specified top/30m-mid/bottom external EGB feeder grounding diverting surges outside racks', 'टावर फिडर केबलको माथि-मध्य-तल बाहिरी EGB ग्राउन्डिङ लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5204',
    subject: 'Telecom Infrastructure Structural Resilience',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Tower Mechanical Loading & Drone Inspection',
    sourcePath: NTC_PDF,
    en: {
      title: 'Telecom Tower Wind-Load, High-Altitude Ice Shedding & Autonomous Drone Digital-Twin Audits',
      question:
        'Adding heavy 5G Massive MIMO AAUs onto aging 45m Nepal telecom lattice towers increases **projected wind area ($C_d \\cdot A$)** and **high-altitude ice-load shear**. Detail structural retrofitting checks and **drone photogrammetry + LiDAR digital-twin** inspection workflows.',
      introduction:
        'Climbing rusty Himalayan lattice towers manually is hazardous and misses hairline bolt fatigue under heavy snow or monsoon gusts.',
      sections: [
        [
          '1. Aerodynamic Wind/Ice Loading & Gusset Retrofits',
          'Wind force scales quadratically ($F = \\frac{1}{2}\\rho v^2 C_d A$). Wide flat **5G AAU panels** triple drag over slim dipoles, while wet mountain snow adds radial **ice accretion mass** and falling **ice-shedding impact** on lower dishes. Structural audits re-verify foundation overturning moments, reinforce leg angles (**steel sleeve/split-pipe splints**), and swap weak anchor bolts before AAU mounting.',
        ],
        [
          '2. Autonomous Drone LiDAR/Thermal Digital Twins',
          'RTK-guided drones execute automated orbital flights capturing sub-millimeter **RGB photogrammetry** (detecting missing locknuts, corrosion, and **antenna azimuth/tilt error**), **thermal IR** (spotting hot corroded DC breakers/RF connectors), and **LiDAR point clouds** generating 3D **digital twins** for finite-element wind validation without risky human climbs.',
        ],
      ],
      conclusion:
        'Structural drag recalculation paired with RTK-drone RGB/thermal digital twins modernizes tower safety while speeding 5G AAU upgrades.',
    },
    ne: {
      title: 'टेलिकम टावरमा ५जी हावा/हिउँ भार परीक्षण र ड्रोन डिजिटल–ट्विन निरीक्षण प्रणाली',
      question:
        'पुराना ४५–मिटर टावरमा भारी ५जी **Massive MIMO AAU** थप्दा हावाको चाप र हिमाली हिउँ भार कसरी बढ्छ ? संरचनात्मक सुदृढीकरण र **RTK ड्रोन डिजिटल–ट्विन** निरीक्षण प्रक्रिया लेख्नुहोस् ।',
      introduction:
        'अग्ला टावरमा मान्छे चढेर जाँच्दा ज्यानको जोखिम हुनुका साथै स–साना नट–बोल्ट र एन्टेना कोणको त्रुटि छुट्ने गर्छ ।',
      sections: [
        [
          '१. हावा/हिउँ भार र लेग सुदृढीकरण',
          'चौडा ५जी प्यानलले **हावाको प्रतिरोध क्षेत्रफल ($C_d A$)** र हिउँ थुप्रिने तौल बढाउने हुँदा फाउन्डेसन तथा मुख्य खम्बामा **स्टिल स्लिभ जोड्ने** र नट–बोल्ट पुनःजाँच अनिवार्य हुन्छ ।',
        ],
        [
          '२. स्वायत्त RTK ड्रोन LiDAR/थर्मल डिजिटल ट्विन',
          '**RTK ड्रोन** ले खिया, हराएका बोल्ट र एन्टेना कोण नाप्ने **RGB फोटोग्रामेट्री**, तातेका कनेक्टर समात्ने **थर्मल IR** र सिमुलेसनका लागि **३डी LiDAR डिजिटल ट्विन** तयार पार्छ ।',
        ],
      ],
      conclusion:
        'संरचनात्मक पुनर्मूल्याङ्कन र ड्रोन डिजिटल ट्विनले टावर दुर्घटना रोकी ५जी जडान छिटो र सुरक्षित बनाउँछन् ।',
    },
    rubric: [
      ['Connected wide 5G AAU wind drag (Cd*A) and mountain ice loads to structural leg/bolt retrofits', '५जी AAU को हावा/हिउँ भार र संरचनात्मक सुदृढीकरण उल्लेख गरेको'],
      ['Detailed RTK drone RGB, thermal IR, and LiDAR 3D digital-twin fault-audit workflow', 'RTK ड्रोन RGB, थर्मल IR र LiDAR ३डी डिजिटल-ट्विन निरीक्षण लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5205',
    subject: 'Aviation Safety & C-Band Spectrum Coexistence',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Spectrum Interference & Aviation Safeguards',
    sourcePath: NTC_PDF,
    en: {
      title: '5G C-Band (3.3–3.8 GHz) vs Aircraft Radar Altimeter (4.2–4.4 GHz) Interference Guards Around Nepali Airports',
      question:
        'Older commercial aircraft **Radar Altimeters (4.2–4.4 GHz)** suffer out-of-band receiver front-end saturation from nearby high-power **5G C-band base stations** during low-visibility Instrument Landing approaches. Design Nepal’s CAAN–NTA airport protection zone and RF mitigation measures around TIA, Pokhara, and Bhairahawa.',
      introduction:
        'Instrument approaches into Kathmandu’s bowl-shaped valley rely critically on precise altimeter ground-height telemetry in monsoon fog.',
      sections: [
        [
          '1. Receiver Overload vs Out-of-Band Spurious Emissions',
          'Although **3.3–3.8 GHz** leaves 400+ MHz separation from **4.2–4.4 GHz**, poorly filtered legacy altimeters suffer **RF front-end LNA saturation (blocking)** when blasted by vertical 5G beam sidelobes right under runway glide slopes—plus harmonic/OOB spurious leakage into 4.2 GHz.',
        ],
        [
          '2. CAAN–NTA Runway Exclusion Zones & Beamforming Caps',
          'Mitigations establish **multi-tier runway protection boxes** around TIA, Pokhara, and Bhairahawa glide paths: enforcing **strict EIRP power caps**, **maximum downward mechanical + electrical tilt** (banning upward beam scanning toward aircraft corridors), stringent **<-30 dBm/MHz OOB cavity filters** on urban C-band gNBs, and CAAN coordination requiring upgraded tolerant altimeter filters on domestic/international fleets.',
        ],
      ],
      conclusion:
        'Airport glide-slope power limits, zero-upward tilt constraints, and steep cavity filtering ensure safe 5G coexistence with Nepali aviation.',
    },
    ne: {
      title: 'नेपाली विमानस्थलवरपर ५जी C-ब्यान्ड (३.३–३.८ GHz) र विमान रडार अल्टिमिटर (४.२–४.४ GHz) सुरक्षा',
      question:
        'त्रिभुवन, पोखरा र भैरहवा विमानस्थलको कम–दृश्य अवतरण मार्गमा ५जी सी–ब्यान्ड सिग्नलले विमानको **Radar Altimeter** मा कसरी अवरोध पार्न सक्छ ? CAAN–NTA समन्वय र प्राविधिक सुरक्षा उपाय लेख्नुहोस् ।',
      introduction:
        'कुहिरो र पहाडी घेराबीच उडान अवतरणमा रडार अल्टिमिटरको सटिक उचाइ मापन जीवनरक्षक हुन्छ ।',
      sections: [
        [
          '१. अल्टिमिटर LNA स्याचुरेसन र स्पुरियस रिसाव',
          '४००+ MHz फरक भए पनि कमजोर फिल्टर भएका पुराना विमान अल्टिमिटरमा नजिकको उच्च-शक्ति ५जी बीम पर्दा **LNA ब्लकिङ (Overload)** र अनपेक्षित विकिरण जोखिम हुन्छ ।',
        ],
        [
          '२. रनवे सुरक्षा क्षेत्र र डाउनवार्ड टिल्ट नियम',
          'विमान अवतरण मार्गमा **EIRP पावर सीमा**, आकाशतिर बीम नफर्कने कडा **डाउनवार्ड टिल्ट**, **OOB क्याभिटी फिल्टर** र विमानमा सुधारिएको अल्टिमिटर फिल्टर अनिवार्य गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'विमानस्थल बफर जोन, कडा OOB फिल्टर र बीम दिशा नियन्त्रणले ५जी र उड्डयन सुरक्षाको सहअस्तित्व सम्भव पार्छन् ।',
    },
    rubric: [
      ['Identified out-of-band emission and LNA front-end blocking risk in legacy 4.2-4.4 GHz altimeters', 'अल्टिमिटर LNA ब्लकिङ र OOB रिसाव जोखिम पहिचान गरेको'],
      ['Designed TIA/Pokhara runway EIRP caps, downward tilt limits, and sharp OOB cavity filtering', 'विमानस्थल सुरक्षा जोन, डाउनवार्ड टिल्ट र क्याभिटी फिल्टर उपाय लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5206',
    subject: 'Lawful Interception & Constitutional Privacy',
    marks: 10,
    sourceTitle: 'NTC Level 7 Syllabus — ETSI LI Architecture & Privacy Act 2075',
    sourcePath: NTC_PDF,
    en: {
      title: 'ETSI Lawful Interception Architecture (X1/X2/X3) With Judicial Warrant Verification & Tamper-Evident Audit Logs',
      question:
        'Under Nepal’s **Constitution Art. 28**, **Privacy Act 2075**, and telecom license rules, design an **ETSI TS 102 232 / 3GPP 5G Lawful Interception (LI)** gateway (`ADMF`, `NE`/`POI`, `MDF`) ensuring strict **court-warrant enforcement**, **separation of duties**, and **zero silent snooping**.',
      introduction:
        'Telecom operators must support lawful criminal/national-security warrants while erecting airtight technical barriers against illegal executive or insider surveillance.',
      sections: [
        [
          '1. ETSI / 3GPP X1–X2–X3 Split Architecture',
          '**Separation of Control vs Delivery**: The Law Enforcement Monitoring Facility (**LEMF**) never touches live core switches. The carrier’s isolated **ADMF (Administration Function)** pushes encrypted warrant targets exclusively over **X1** into Network Elements / Points of Interception (**POI** inside AMF/SMF/UPF). Targeted metadata (**IRI** via **X2**) and packet streams (**CC** via **X3**) route strictly through a **Mediation/Delivery Function (MDF2/MDF3)** over mutually authenticated IPsec/TLS tunnels.',
        ],
        [
          '2. Dual-Authorization Warrant Gate & WORM Audit Immutability',
          'Every `X1` provisioning command requires **multi-party cryptographic M-of-N approval** tying an uploaded judicial **District/High Court warrant ID + expiry timestamp** (`auto-teardown TTL`). Operators maintain zero silent visibility into `X1` inside generic NOC tools, streaming all warrant provisioning events immediately into an off-box **append-only WORM cryptographic Merkle log** audited jointly by internal Compliance, NTA, and the Judiciary.',
        ],
      ],
      conclusion:
        'Isolating ADMF/MDF planes with warrant-bound auto-expiry and tamper-evident WORM logs reconciles constitutional privacy with lawful investigation duties.',
    },
    ne: {
      title: 'ETSI कानुनी इन्टरसेप्सन (X1/X2/X3) संरचना र न्यायिक वारेन्ट तथा अपरिवर्तनीय अडिट सुरक्षा',
      question:
        'नेपालको **संविधान धारा २८** र **वैयक्तिक गोपनीयता ऐन २०७५** अनुकूल अदालती वारेन्टमा मात्र चल्ने र आन्तरिक दुरुपयोग रोक्ने **ETSI/3GPP Lawful Interception (X1/X2/X3)** प्रणाली डिजाइन गर्नुहोस् ।',
      introduction:
        'गम्भीर अपराध अनुसन्धानमा सहयोग गर्दागर्दै गैरकानुनी जासुसी असम्भव पार्ने प्राविधिक र प्रक्रियागत बार राख्नु टेलिकमको संवैधानिक दायित्व हो ।',
      sections: [
        [
          '१. ETSI X1–X2–X3 पृथक् आर्किटेक्चर',
          'प्रहरीको **LEMF** ले कोर स्विच छुँदैन; केवल अलग **ADMF** ले **X1** बाट स्वीकृत लक्ष्य राखेपछि मेटाडेटा (**X2**) र सामग्री (**X3**) इन्क्रिप्टेड **MDF** टनेलबाट मात्र पठाइन्छ ।',
        ],
        [
          '२. न्यायिक वारेन्ट गेट, म्याद र WORM अडिट लग',
          'प्रत्येक **X1** सक्रियतामा अदालतको वारेन्ट नम्बर, निश्चित समाप्त हुने म्याद (**Auto-TTL**) र बहु–पदाधिकारी क्रिप्टोग्राफिक हस्ताक्षर चाहिन्छ र सबै क्रियाकलाप मेटाउन नमिल्ने **WORM मर्कल लग** मा सुरक्षित रहन्छन् ।',
        ],
      ],
      conclusion:
        'X1/X2/X3 पृथकीकरण, वारेन्ट TTL र WORM लगले गोपनीयताको हक र कानुनी अनुसन्धानबीच सन्तुलन कायम गर्छन् ।',
    },
    rubric: [
      ['Detailed ETSI/3GPP ADMF X1 control, POI X2 IRI / X3 CC interception, and MDF delivery isolation', 'ADMF X1, POI X2/X3 र MDF अलग संरचना स्पष्ट पारेको'],
      ['Enforced M-of-N judicial warrant binding, auto-expiry TTL, and WORM Merkle audit logs', 'न्यायिक वारेन्ट, Auto-TTL र मेटाउन नमिल्ने WORM अडिट लग लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5207',
    subject: 'Telecom Fraud & Signaling Firewalls',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — SS7/Diameter Defense & SIM-Swap Protection',
    sourcePath: NTC_PDF,
    en: {
      title: 'Behavioral SIM-Swap Banking Fraud Defense & SS7 MAP `SendRoutingInfo` Location-Tracking Firewalls',
      question:
        'Fraudsters drain Nepali mobile-banking accounts via fraudulent **SIM-swap** re-issuance and silently track VIP handsets using rogue foreign **SS7 MAP `SendRoutingInfoForSM` (`SRI-for-SM`)** queries. Design integrated core-signaling and BSS fraud controls.',
      introduction:
        'Telecom identities double directly as bank 2FA roots of trust across Nepal’s digital payment ecosystem.',
      sections: [
        [
          '1. Real-Time SIM-Swap Cooldown & Bank API Hooks',
          'When an unauthorized kiosk/agent issues a replacement SIM, attackers hijack incoming bank OTPs within minutes. Defenses mandate **live biometric NID/KYC verification** at POS, enforce a **24-hour SMS-OTP cooldown/quarantine** on high-risk unverified swaps, and expose a **GSMA CAMARA / Open Gateway `SIM Swap` timestamp API** letting Nepali banks (`Fonepay`, `eSewa`, commercial banks) block transfers automatically whenever a SIM changed within `< 48 hours`.',
        ],
        [
          '2. SS7 `SRI-for-SM` & `ATI` Signaling Firewall Rules',
          'Foreign spies inject rogue **SS7 MAP `AnyTimeInterrogation` (`ATI`)** or **`SRI-for-SM`** queries to harvest subscriber IMSI/MSC locations. NTC’s STP signaling firewall must **block external `ATI`/`PSI` outright**, inspect roaming consistency (**Category-2/3 velocity checks**: verifying the subscriber actually roams on the querying VPLMN), and enable **Home Routing** masking real serving MSC/VLR IDs.',
        ],
      ],
      conclusion:
        'Pairing CAMARA SIM-swap bank APIs with STP Home-Routing and velocity-checked SS7 firewalls protects both citizen bank balances and physical privacy.',
    },
    ne: {
      title: 'बैंकिङ SIM-Swap ठगी नियन्त्रण र SS7 `SendRoutingInfo` स्थान–ट्र्याकिङ फायरवाल',
      question:
        'नक्कली **SIM-Swap** बाट बैंक खाता रित्याउने र विदेशी **SS7 `SRI-for-SM`/`ATI`** क्वेरीबाट VIP स्थान पत्ता लगाउने आक्रमण रोक्न BSS र कोर सिग्नलिङ सुरक्षा कसरी बनाइन्छ ?',
      introduction:
        'नेपालमा मोबाइल नम्बर नै डिजिटल वालेट र बैंकको मुख्य सुरक्षा साँचो भएकाले सिम र सिग्नलिङ सुरक्षा राष्ट्रिय वित्तीय सुरक्षासँग जोडिएको छ ।',
      sections: [
        [
          '१. बायोमेट्रिक SIM-Swap र बैंकिङ `SIM-Swap API`',
          'बिक्री केन्द्रमा बायोमेट्रिक/NID जाँच अनिवार्य गर्दै शङ्कास्पद स्वापमा **२४–घण्टे OTP क्वारेन्टिन** राख्ने र बैंक तथा वालेटलाई रियल–टाइम **`SIM-Swap Timestamp API`** उपलब्ध गराउनुपर्छ ।',
        ],
        [
          '२. SS7 `ATI`/`SRI-for-SM` र Home Routing रक्षा',
          'STP फायरवालमा बाह्य **`ATI` पूर्ण निषेध**, रोमिङ वेलासिटी जाँच (प्रयोगकर्ता साँच्चै त्यो देशमा छ/छैन) र वास्तविक टावर/MSC ठेगाना लुकाउने **SMS Home Routing** लागू गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'बैंक–एपीआई एकीकरण र SS7 Home-Routing फायरवालले वित्तीय ठगी तथा गैरकानुनी स्थान–जासुसी दुवै रोक्छन् ।',
    },
    rubric: [
      ['Combined POS NID biometrics, 24h OTP cooldown, and bank-facing SIM-Swap check APIs', 'बायोमेट्रिक KYC, OTP क्वारेन्टिन र बैंकिङ SIM-Swap API लेखेको'],
      ['Configured SS7 STP firewall blocking ATI, roaming velocity checks, and SMS Home Routing', 'SS7 ATI निषेध, रोमिङ वेलासिटी र Home Routing फायरवाल स्पष्ट पारेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5208',
    subject: 'Messaging Platforms & Spam Prevention',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Carrier Messaging, A2P Monetization & Anti-Spam',
    sourcePath: NTC_PDF,
    en: {
      title: 'RCS Business Messaging (RBM) vs A2P SMS Gray-Route & SIM-Box Spam Bypass Detection',
      question:
        'International tech platforms bypass legitimate Nepali A2P SMS termination tariffs via illegal **SIM-boxes** and foreign **gray routes**, flooding citizens with untrusted OTPs/smishing. Contrast **SMS gray-route detection** against **RCS Business Messaging (RBM)** verified brand authentication.',
      introduction:
        'Gray-route termination bleeds carrier revenue and destroys sender-ID accountability against phishing links.',
      sections: [
        [
          '1. Detecting International A2P Gray Routes & Local SIM-Boxes',
          'Fraudsters route international OTPs through local prepaid SIM-boxes making them appear as domestic P2P traffic. Detection engines correlate **CDR spatial/temporal anomalies** (zero mobility/tower change, high outgoing-to-incoming ratio `> 50:1`, identical IMEI bursts, short uniform call/SMS durations), plus **test-number trap probes** and SMS-center content fingerprinting to auto-quarantine SIM-box IMSIs in minutes.',
        ],
        [
          '2. RCS Business Messaging (RBM) Cryptographic Brand Trust',
          'Unlike unverified 11-char plain SMS sender IDs easily spoofed over gray links, **RCS (GSMA Universal Profile)** runs over **TLS/IMS IP** requiring **cryptographically verified Sender Badges**, official logos, interactive buttons, and end-to-end carrier interconnection—cutting phishing susceptibility while capturing rich enterprise A2P monetization.',
        ],
      ],
      conclusion:
        'ML CDR SIM-box hunting recovers immediate A2P SMS revenue while verified RCS Business Messaging eliminates sender spoofing long-term.',
    },
    ne: {
      title: 'RCS Business Messaging (RBM) बनाम A2P SMS Gray-Route र SIM-Box स्प्याम पहिचान',
      question:
        'अवैध **SIM-Box** र विदेशी **Gray Route** प्रयोग गरी टेलिकम राजस्व छल्ने र नक्कली OTP पठाउने कार्य कसरी पत्ता लगाइन्छ ? **RCS Business Messaging** ले ब्रान्ड प्रमाणीकरण कसरी सुधार्छ ?',
      introduction:
        'ग्रे–रुट बाइपासले टेलिकमको अन्तर्राष्ट्रिय आय घटाउनुका साथै नागरिकलाई फिसिङ (Smishing) ठगीको जोखिममा पार्छ ।',
      sections: [
        [
          '१. SIM-Box र Gray-Route पहिचान विधि',
          'स्थिर टावर स्थान, उच्च आउटगोइङ/इनकमिङ अनुपात (`>५०:१`), समान IMEI बर्स्ट र **Test-Number Trap Probe** मार्फत सिम–बक्स तुरुन्त पहिचान गरी ब्लक गरिन्छ ।',
        ],
        [
          '२. RCS Business Messaging (RBM) सत्यापित ब्रान्ड',
          'सजिलै नक्कल हुने पुरानो SMS को सट्टा **RCS** ले TLS/IMS मार्फत **प्रमाणित निलो ट्याग, लोगो र सुरक्षित अन्तरक्रियात्मक सन्देश** दिएर फिसिङ रोक्छ ।',
        ],
      ],
      conclusion:
        'CDR विश्लेषणबाट सिम–बक्स रोक्नु र प्रमाणित RCS अपनाउनु नै सुरक्षित A2P सन्देश प्रणालीको भविष्य हो ।',
    },
    rubric: [
      ['Listed CDR behavioral indicators (static cell, >50:1 ratio, IMEI clusters) and test-trap probes', 'SIM-Box को स्थिर टावर, उच्च अनुपात र टेस्ट-ट्र्याप पहिचान लेखेको'],
      ['Contrasted spoofable plain SMS against TLS-verified RCS Business Messaging brand badges', 'नक्कली SMS बनाम प्रमाणित RCS ब्रान्ड सुरक्षा तुलना गरेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5209',
    subject: 'Broadband QoS Measurement Standards',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Active QoS Benchmarking & RFC 6349',
    sourcePath: NTC_PDF,
    en: {
      title: 'Misleading Speed-Test Inflation vs Stateful RFC 6349 TCP Throughput & Bufferbloat Benchmarking',
      question:
        'Why do casual multi-stream HTTP speed-test websites disguise **bufferbloat** and short-burst policer cheating, and how does **RFC 6349** validate genuine end-to-end subscriber TCP QoS accurately?',
      introduction:
        'Regulators and enterprise leased-line SLAs need reproducible transport-layer metrics rather than Burst-boosted vanity scores.',
      sections: [
        [
          '1. Why Casual Browser Speed Tests Mislead',
          'Some ISPs whitelist popular speed-test server IPs or trigger **5-second "SpeedBoost" token buckets** that collapse immediately on sustained file transfers. Furthermore, opening 8–16 parallel TCP streams hides single-flow packet loss (`0.5%` loss destroys single-stream TCP BDP throughput!) and leaves **bufferbloat** (excessive 500ms+ loaded queuing latency under saturation) completely invisible.',
        ],
        [
          '2. Stateful RFC 6349 Methodology & Loaded Latency',
          '**RFC 6349** executes four disciplined phases: (1) **Path MTU discovery** (`PMTUD`), (2) baseline **idle RTT**, (3) single/calibrated multi-stream **BDP calculation** ($\\text{Window} = \\text{Speed} \\times \\text{RTT}$), and (4) sustained **TCP Throughput (`Transfer Time Ratio`) + Buffer Delay (`Loaded RTT / Baseline RTT`) + TCP Efficiency (`Retransmitted Bytes`)**—exposing hidden micro-burst policing and bloated CPE queues immediately.',
        ],
      ],
      conclusion:
        'Enforcing RFC 6349 TCP efficiency and loaded-latency tests stops vanity speed-test inflation and detects real video-call bufferbloat.',
    },
    ne: {
      title: 'भ्रामक स्पीड–टेस्ट बनाम RFC 6349 TCP थ्रुपुट र Bufferbloat गुणस्तर मापन',
      question:
        'वेब ब्राउजरका स्पीड–टेस्टले **SpeedBoost** र **Bufferbloat** कसरी लुकाउँछन् ? वास्तविक इन्टरनेट गुणस्तर प्रमाणित गर्न **RFC 6349** परीक्षण विधि व्याख्या गर्नुहोस् ।',
      introduction:
        'नियामक परीक्षण र इन्टरप्राइज SLA का लागि केवल अधिकतम मेगाबिट अङ्कभन्दा वास्तविक TCP दक्षता र लोडेड लेटेन्सी आवश्यक हुन्छ ।',
      sections: [
        [
          '१. ब्राउजर स्पीड–टेस्टका भ्रम',
          'प्रदायकले टेस्ट सर्भरलाई ह्वाइटलिस्ट गर्ने, ५–सेकेन्ड बर्स्ट बुस्ट दिने र १६ समानान्तर कनेक्सन खोल्दा थोरै प्याकेट लस र ५००ms+ **Bufferbloat लेटेन्सी** लुक्छ ।',
        ],
        [
          '२. RFC 6349 चरणबद्ध परीक्षण',
          '**RFC 6349** ले Path MTU, खाली RTT, BDP विन्डो हिसाब गरी दिगो **TCP थ्रुपुट, पुनःप्रसारण दर (TCP Efficiency) र लोडेड बफर ढिलाइ** मापन गरेर वास्तविक गुणस्तर देखाउँछ ।',
        ],
      ],
      conclusion:
        'RFC ६३४९ ले भ्रामक स्पीड–टेस्ट छेडेर भिडियो कल र क्लाउड काममा असर पार्ने वास्तविक अवरोध उजागर गर्छ ।',
    },
    rubric: [
      ['Exposed multi-stream speed-test hiding of single-flow loss, burst boosting, and bufferbloat', 'बहु-स्ट्रिम स्पीड-टेस्टले बफरब्लोट र बर्स्ट बुस्ट लुकाउने कमजोरी लेखेको'],
      ['Detailed RFC 6349 PMTUD, baseline RTT, BDP sizing, TCP Efficiency, and Buffer Delay metrics', 'RFC 6349 का PMTUD, BDP, TCP Efficiency र Buffer Delay मापदण्ड लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5210',
    subject: 'Green RAN & Base-Station Energy Saving',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Sustainable Radio Access Networks',
    sourcePath: NTC_PDF,
    en: {
      title: 'Green 5G RAN Power-Saving Modes: Symbol, Channel, Carrier & Deep Dormant Sleep Slashing Diesel Costs',
      question:
        'Massive MIMO 64T64R radios triple base-station electricity consumption over 4G unless idle hardware sleeps at night. Compare **micro-sleep symbol shutdown**, **TX channel muting**, **capacity-carrier shutdown**, and **deep sleep**, and balance against morning wake-up latency.',
      introduction:
        'Between 11 PM and 5 AM across Nepal, 80% of 5G radios transmit nearly empty frames while tower diesel generators burn continuously.',
      sections: [
        [
          '1. Multi-Timescale RAN Sleep Hierarchy',
          '**1. Symbol Micro-Sleep (DTX)**: Cuts PA bias during idle OFDM symbols (`< 1 ms`, zero wake penalty, ~15% energy cut). **2. MIMO Channel Muting**: Steps 64T64R dynamically down to 8T8R/2T2R during low night load. **3. Capacity-Layer Shutdown**: Offloads sparse traffic onto a single low-band **coverage anchor (700/800 MHz)** and shuts off 3.5 GHz C-band AAUs completely (`30–50%` power savings). **4. Deep Dormant Sleep**: Drops baseband & fan draw to near-zero, waking swiftly via **X2/Xn inter-node coverage triggers** as early-morning traffic spikes.',
        ],
        [
          '2. KPI Guardrails Preventing Accessibility Drops',
          'AI/NWDAF thresholds block carrier shutdown whenever neighboring cells hit `> 60% PRB load`, and schedule preemptive **15-minute pre-dawn wakeups** so call setup (`RRC CSSR`) stays unaffected.',
        ],
      ],
      conclusion:
        'Tiered symbol-to-carrier RAN sleep orchestration cuts massive off-peak tower diesel and grid bills without degrading subscriber accessibility.',
    },
    ne: {
      title: 'Green 5G RAN: Symbol, Channel, Carrier र Deep Sleep बाट रात्रि डिजेल र विद्युत् बचत',
      question:
        '६४T६४R Massive MIMO एन्टेनाले राति खाली समयमा समेत भारी बिजुली र डिजेल खपत गर्छ । **Symbol Micro-Sleep**, **MIMO Muting**, **Carrier Shutdown** र **Deep Sleep** को तुलनात्मक प्रयोग लेख्नुहोस् ।',
      introduction:
        'राति ११ देखि बिहान ५ बजेसम्म न्यून ट्राफिक हुँदा बहु–तह निद्रा प्रविधिले नेटवर्क गुणस्तर नघटाई ऊर्जा बचाउन सक्छ ।',
      sections: [
        [
          '१. चार–तह रेडियो निद्रा प्रणाली',
          '**Symbol DTX** ले खाली सिम्बलमा PA बन्द गर्छ, **Channel Muting** ले ६४T बाट ८T मा झार्छ, **Carrier Shutdown** ले युजरलाई ८०० MHz एङ्करमा सारेर ३.५ GHz बन्द गर्छ (३०–५०% बचत) र **Deep Sleep** ले बेसब्यान्डसमेत विश्राम दिन्छ ।',
        ],
        [
          '२. CSSR सुरक्षा र स्वचालित ब्युँझाइ',
          'छिमेकी सेल ६०% PRB नाघेमा स्लिप रोकिन्छ र बिहान ट्राफिक बढ्नु १५ मिनेटअघि नै **Xn ट्रिगर** बाट स्वतः जगाएर कल सेटअप दर जोगाइन्छ ।',
        ],
      ],
      conclusion:
        'बहु–स्तरीय हरित RAN निद्राले ५जी टावरको ऊर्जा लागत घटाउँदै कभरेज र कल सफलता कायम राख्छ ।',
    },
    rubric: [
      ['Differentiated sub-ms Symbol DTX, MIMO channel muting, C-band carrier offload, and deep sleep', 'Symbol DTX, MIMO म्युटिङ, Carrier Shutdown र Deep Sleep तह लेखेको'],
      ['Added PRB threshold guardrails and Xn pre-wake triggers protecting RRC/CSSR KPIs', 'PRB सीमा र Xn प्रि-वेकबाट CSSR जोगाउने नियम उल्लेख गरेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5211',
    subject: 'Off-Grid Renewable Telecom Power',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Hybrid Solar-Wind Microgrids for Remote Sites',
    sourcePath: NTC_PDF,
    en: {
      title: 'Hybrid Solar-Wind-Lithium Microgrid Sizing for Off-Grid Himalayan Telecom Repeaters (Humla / Dolpa)',
      question:
        'Size an off-grid **-48V DC solar + micro-wind + LiFePO4** power system for an isolated 1.2 kW mountain repeater in Humla experiencing 5 consecutive snowy/cloudy winter days—accounting for cold-temperature battery derating and MPPT clipping.',
      introduction:
        'Helicoptering diesel barrels to 3,800m snow passes is prohibitively expensive and vulnerable to winter blockades.',
      sections: [
        [
          '1. Autonomy & Cold-Temperature LiFePO4 Sizing Calculation',
          'Daily load = $1.2\\text{ kW} \\times 24\\text{ h} = 28.8\\text{ kWh/day}$. With **5 days autonomy** ($144\\text{ kWh}$), **90% DoD**, and **92% DC efficiency**, required nominal storage = $144 / (0.90 \\times 0.92) \\approx 174\\text{ kWh}$ (plus 15% winter derating = **~200 kWh** in insulated/self-heated **LiFePO4** racks banning sub-zero charging damage).',
        ],
        [
          '2. High-Altitude PV + Micro-Wind Hybrid Synergy',
          'At 3.5 effective winter peak-sun hours, pure solar needs $\\frac{28.8}{3.5 \\times 0.8} \\approx 10.3\\text{ kWp}$ panels tilted steeply (`55°–60°` for winter sun + snow shedding). Adding a **2–3 kW rugged vertical-axis wind turbine** harvests strong afternoon Himalayan valley winds during overcast storms, sized under high-altitude MPPT open-circuit voltage (`Voc` increases in `-15°C` frost—preventing controller blowouts!).',
        ],
      ],
      conclusion:
        'Steep snow-shedding solar + valley-wind hybrids paired with thermally insulated LiFePO4 banks eliminate helicopter diesel dependencies in remote districts.',
    },
    ne: {
      title: 'हुम्ला/डोल्पा जस्ता दुर्गम हिमाली रिपिटरका लागि सोलार–वायु–लिथियम माइक्रोग्रिड साइज गणना',
      question:
        '५ दिन लगातार हिमपात/बादल लाग्ने हुम्लाको १.२ kW टेलिकम रिपिटरका लागि **-४८V सोलार + वायु + LiFePO4 ब्याट्री** प्रणालीको आकार र चिसोमा हुने MPPT/ब्याट्री जोखिम गणना गर्नुहोस् ।',
      introduction:
        'उच्च हिमाली भञ्ज्याङमा हेलिकोप्टरबाट डिजेल बोक्नु महँगो र असुरक्षित हुने हुँदा स्वायत्त नवीकरणीय माइक्रोग्रिड अपरिहार्य छ ।',
      sections: [
        [
          '१. ५–दिने स्वायत्त LiFePO4 ब्याट्री हिसाब',
          'दैनिक खपत $= १.२ \\times २४ = २८.८\\text{ kWh}$ र ५ दिन $= १४४\\text{ kWh}$ । ९०% DoD, ९२% दक्षता र १५% हिउँदे डिरेटिङसहित करिब **२०० kWh** तताउन मिल्ने (Heated) **LiFePO4** ब्याङ्क आवश्यक हुन्छ ।',
        ],
        [
          '२. ठाडो सोलार + वायु ऊर्जा र चिसोमा `Voc` सुरक्षा',
          'हिउँ चिप्लने ५५° कोणमा **~१०.३ kWp प्यानल** सँगै बादल लाग्दा चल्ने **२–३ kW वायु टर्बाइन** जोडिन्छ, र `-१५°C` चिसोमा सोलार भोल्टेज (`Voc`) बढ्ने हुँदा उच्च-भोल्टेज MPPT मार्जिन राखिन्छ ।',
        ],
      ],
      conclusion:
        'सोलार–वायु समन्वय र तापीय–सुरक्षित LiFePO4 ले हिमाली टावरलाई डिजेल–मुक्त दिगो सेवा दिन्छन् ।',
    },
    rubric: [
      ['Calculated ~200 kWh LiFePO4 bank for 5-day 28.8 kWh/day load with thermal low-temp protection', '५-दिने भार र चिसो सुरक्षासहित ~२०० kWh LiFePO4 गणना गरेको'],
      ['Sized ~10kWp steep snow-shed solar + wind hybrid and flagged sub-zero Voc MPPT headroom', 'ठाडो सोलार, वायु मिश्रण र चिसोमा बढ्ने Voc MPPT सुरक्षा लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5212',
    subject: 'Internet Economics & Local Peering',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — IXP Peering, NPIX & Transit Economics',
    sourcePath: NTC_PDF,
    en: {
      title: 'Cross-Border Transit Economics vs Local IXP Peering (NPIX) & "Tromboning" Prevention in Nepal',
      question:
        'Why does traffic between two neighboring Kathmandu subscribers sometimes route via Mumbai or Singapore ("tromboning")—and how do open **IXPs (NPIX)**, settlement-free peering ratios, and **local root/cache nodes** slash Nepal’s foreign-currency bandwidth outflow?',
      introduction:
        'As a landlocked country buying expensive cross-border optical transit, keeping domestic packets domestic is vital to both latency and national foreign reserves.',
      sections: [
        [
          '1. BGP Hot-Potato Routing & Tromboning Cost',
          'If NTC and a private Nepali ISP refuse local peering and rely solely on Indian/global Tier-1 upstreams, packets between two Kathmandu banks travel **Kathmandu -> Mumbai/Chennai -> Kathmandu**—adding `60–100 ms RTT` and forcing **both Nepali ISPs to pay international IP transit dollars twice** for the same domestic packet!',
        ],
        [
          '2. NPIX Route Servers, RPKI Filtering & Local Content Nodes',
          'Connecting at a neutral carrier-independent **IXP (Nepal Internet Exchange - NPIX)** with **redundant Route Servers**, strict **RPKI/IRR prefix filtering**, **MANRS compliance**, and co-located **Anycast root DNS mirrors (`F/I/L/J-root`) + local `.np` registries + CDN edge caches** drops domestic latency below **3 ms**, cuts upstream transit bills by 30–50%, and preserves national connectivity even if cross-border fiber cuts.',
        ],
      ],
      conclusion:
        'Universal NPIX domestic peering combined with local DNS root mirrors slashes international transit USD leakage and hardens national cyber resilience.',
    },
    ne: {
      title: 'अन्तर्राष्ट्रिय ट्रान्जिट खर्च कटौती: स्थानीय IXP पियरिङ (NPIX) र "Tromboning" अन्त्य',
      question:
        'काठमाडौँकै दुई प्रयोगकर्ताबीचको डेटा मुम्बई वा सिङ्गापुर घुमेर (**Tromboning**) किन आउँछ ? **NPIX पियरिङ**, DNS रुट मिरर र CDN क्यासले विदेशी मुद्रा र लेटेन्सी कसरी बचाउँछन् ?',
      introduction:
        'भूपरिवेष्ठित नेपालमा स्वदेशी ट्राफिक स्वदेशमै राख्नाले विदेशी डलर ट्रान्जिट खर्च घट्छ र अन्तर्राष्ट्रिय फाइबर काटिँदा पनि आन्तरिक सेवा चल्छ ।',
      sections: [
        [
          '१. BGP Tromboning को दोहोरो नोक्सानी',
          'स्थानीय पियरिङ नहुँदा आन्तरिक ट्राफिक मुम्बई पुगेर फर्कँदा **६०–१०० ms ढिलाइ** हुन्छ र दुवै नेपाली ISP ले एउटै डेटाका लागि दोहोरो डलर ट्रान्जिट शुल्क तिर्नुपर्छ ।',
        ],
        [
          '२. NPIX, MANRS र स्थानीय रुट/CDN नोड',
          '**NPIX** मा **RPKI-फिल्टरयुक्त Route Server**, **Anycast DNS रुट मिरर** र स्थानीय CDN क्यास जोड्दा स्वदेशी लेटेन्सी `< ३ ms` मा झर्छ र ३०–५०% बाह्य ट्रान्जिट जोगिन्छ ।',
        ],
      ],
      conclusion:
        'स्वदेशी IXP पियरिङ र स्थानीय क्यास पूर्वाधारले डलर बचत गर्दै नेपालको आन्तरिक डिजिटल स्वायत्तता सुदृढ पार्छन् ।',
    },
    rubric: [
      ['Diagnosed domestic BGP tromboning via Mumbai/Singapore doubling transit costs and RTT', 'आन्तरिक ट्राफिक मुम्बई घुम्ने Tromboning को दोहोरो खर्च र ढिलाइ देखाएको'],
      ['Explained NPIX Route Servers with RPKI/MANRS plus local DNS root and CDN caching wins', 'NPIX, RPKI र स्थानीय DNS/CDN लेटेन्सी/बचत लाभ लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5213',
    subject: 'Enterprise IPv6 Privacy & NAC Accountability',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — IPv6 SLAAC, Privacy & Campus NAC',
    sourcePath: NTC_PDF,
    en: {
      title: 'IPv6 SLAAC Privacy Extensions (RFC 8981) vs Enterprise NAC Host Accountability & NDP Exhaustion',
      question:
        'Reconcile **IPv6 SLAAC Privacy Extensions (RFC 8981)**—where endpoints rotate temporary `/64` addresses hourly—with Nepali government/bank **SOC forensic attribution** and protect access switches from **IPv6 Neighbor Discovery (NDP) table exhaustion**.',
      introduction:
        'Disabling SLAAC privacy violates user anti-tracking best practices, yet unbounded temporary IPv6 addresses blind traditional IP-based NAC logs.',
      sections: [
        [
          '1. Tracking Ephemeral RFC 8981 IPs Without Breaking Privacy',
          'Because endpoints use stable **RFC 7217** opaque addresses alongside rotating **RFC 8981 temporary `/64` IPs** for outbound connections, legacy IP allowlists fail. Enterprise NACs enable **802.1X EAP-TLS identity binding**, switch-level **SAVI (Source Address Validation Improvement)** / RA-Guard, and stream **DHCPv6/NDP/RADIUS correlation logs** (`MAC + Username + IPv6 History`) straight into SIEMs—keeping user privacy outside while preserving exact forensic attribution inside.',
        ],
        [
          '2. Preventing NDP Cache Exhaustion Attacks',
          'Because a `/64` holds $2^{64}$ addresses, an attacker scanning sequential IPs forces edge routers to generate millions of `INCOMPLETE` NDP cache entries, crashing router RAM! Defenses enforce **per-port NDP limits**, **longest-prefix `/128` host routing** or **RFC 6583 mitigation** prioritizing known reachable hosts.',
        ],
      ],
      conclusion:
        'Pairing 802.1X/SAVI correlation logging with RFC 6583 NDP throttling secures enterprise accountability across privacy-preserving IPv6 subnets.',
    },
    ne: {
      title: 'IPv6 SLAAC Privacy (RFC 8981) बनाम इन्टरप्राइज NAC फरेन्सिक र NDP तालिका सुरक्षा',
      question:
        'डिभाइसले प्रत्येक घण्टा IPv6 ठेगाना फेर्ने **SLAAC Privacy (RFC 8981)** हुँदा बैंक वा सरकारी नेटवर्कमा साइबर फरेन्सिक र **NDP क्यास भरिने आक्रमण** कसरी व्यवस्थापन गरिन्छ ?',
      introduction:
        'अस्थायी IPv6 ले गोपनीयता जोगाए पनि पुरानो IP–आधारित लग र राउटरको ६४–बिट स्क्यान सुरक्षालाई चुनौती दिन्छ ।',
      sections: [
        [
          '१. 802.1X, SAVI र SIEM सहसम्बन्ध लगिङ',
          'अस्थायी IPv6 चले पनि **८०२.१X प्रयोगकर्ता पहिचान**, स्विच **SAVI/RA-Guard** र **NDP/RADIUS म्यापिङ लग** सिधै SIEM मा पठाउँदा कुन कर्मचारीले कुन क्षणमा कुन IP प्रयोग गर्‍यो भन्ने यकिन रहन्छ ।',
        ],
        [
          '२. `/64` स्क्यान र NDP क्यास आक्रमण रोकथाम',
          '$2^{64}$ ठेगाना स्क्यान हुँदा राउटरको NDP तालिका क्र्यास हुन नदिन **प्रति–पोर्ट NDP सीमा** र **RFC 6583** दर–नियन्त्रण लागू गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        '८०२.१X/SAVI लगिङ र RFC ६५८३ NDP सीमाकरणले गोपनीयता र संस्थागत जवाफदेहिता सन्तुलित राख्छन् ।',
    },
    rubric: [
      ['Combined 802.1X/SAVI/RA-Guard with NDP-to-MAC SIEM logs to resolve rotating RFC 8981 IPs', '802.1X/SAVI र SIEM सहसम्बन्धबाट अस्थायी IPv6 ट्र्याकिङ लेखेको'],
      ['Explained /64 NDP cache exhaustion DoS and per-port/RFC 6583 rate-limit defenses', '/64 NDP क्यास DoS जोखिम र RFC 6583 सुरक्षा स्पष्ट पारेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5214',
    subject: 'Network Digital Twins & Pre-Change Verification',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Network Automation & Formal Reachability Validation',
    sourcePath: NTC_PDF,
    en: {
      title: 'Carrier Network Digital Twins: Telemetry Replay & Formal BGP Policy Verification Before Maintenance',
      question:
        'Every year, manual typo-ridden BGP route-map or ACL edits cause nationwide ISP blackouts. Design a **Carrier Network Digital Twin** workflow combining **streaming gNMI telemetry snapshots** with **formal verification (Batfish / SuzieQ)** before pushing live maintenance.',
      introduction:
        'Testing BGP changes on "pinging a lab router" misses emergent multi-router loops and hidden ACL shadows present only in live state.',
      sections: [
        [
          '1. Ingesting Live State Into a Shadow Twin',
          'A **Network Digital Twin** continuously ingests exact production device configs, **BGP RIB/FIB tables via BMP (BGP Monitoring Protocol)**, and interface states via **gNMI** into a containerized emulator (`Containerlab` + FRR/cEOS) plus a mathematical **Batfish state model**.',
        ],
        [
          '2. Pre-Change Formal Invariants & Blast-Radius Diffs',
          'Before any midnight change ticket runs via Ansible/GitOps, CI compiles the proposed config diff against the Digital Twin and runs **symbolic reachability proofs**: asserting critical invariants (`Emergency 100/102 SIP always reachable`, `BGP customer export never leaks Tier-1 transit`, `ECMP path symmetry preserved`), flagging **zero-packet-drop differential diffs** and generating automated rollback checkpoints.',
        ],
      ],
      conclusion:
        'Formal digital-twin invariants turn risky midnight maintenance guesswork into mathematically verified, zero-outage network automation.',
    },
    ne: {
      title: 'मर्मतअघि ट्राफिक सुरक्षित राख्ने Carrier Network Digital Twin र औपचारिक BGP प्रमाणीकरण',
      question:
        'राति BGP राउट–म्याप वा ACL परिवर्तन गर्दा हुने सानो टाइप–त्रुटिले देशभरको इन्टरनेट नरोकियोस् भनी **gNMI/BMP टेलिमेट्री** र **Batfish डिजिटल ट्विन** बाट पूर्व–प्रमाणीकरण कसरी गरिन्छ ?',
      introduction:
        'सामान्य प्रयोगशाला परीक्षणले वास्तविक नेटवर्कको लाखौँ राउट र जटिल अन्तर–राउटर लुप पत्ता लगाउन सक्दैन ।',
      sections: [
        [
          '१. BMP/gNMI बाट जीवित डिजिटल ट्विन निर्माण',
          'उत्पादन राउटरका कन्फिग, **BMP** मार्फत BGP तालिका र **gNMI** अवस्था तानेर `Containerlab` तथा गणितीय **Batfish** मोडेलमा छाया प्रतिरूप बनाइन्छ ।',
        ],
        [
          '२. पूर्व–परिवर्तन औपचारिक नियम (Invariants) जाँच',
          'परिवर्तन लागू गर्नुअघि CI ले डिजिटल ट्विनमा सिमुलेसन गरी **‘आकस्मिक १०० कल मार्ग खुला रहने’** र **‘कुनै Route Leak नहुने’** गणितीय प्रमाण पास भएपछि मात्र स्वतः कार्यान्वयन गर्छ ।',
        ],
      ],
      conclusion:
        'औपचारिक डिजिटल ट्विन प्रमाणीकरणले रात्रिकालीन नेटवर्क मर्मतलाई त्रुटिरहित र शून्य–आउटेज बनाउँछ ।',
    },
    rubric: [
      ['Showed live BMP RIB/FIB + gNMI telemetry ingestion into Batfish/Containerlab shadow twins', 'BMP/gNMI डेटा तानेर Batfish/Containerlab डिजिटल ट्विन बनाउने विधि लेखेको'],
      ['Applied symbolic reachability invariants and anti-leak CI gates before live deployment', 'पूर्व-तैनाथीमा गणितीय इन्भेरिएन्ट र लिक जाँच गेट उल्लेख गरेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5215',
    subject: 'International Gateway & Submarine Transit Diversity',
    marks: 10,
    sourceTitle: 'NTC Level 7 Syllabus — Cross-Border Terrestrial Fiber & Regional Connectivity',
    sourcePath: NTC_PDF,
    en: {
      title: 'Landlocked Submarine Cable Gateway Diversity: Multi-Corridor Optical Rings & Cross-Border Transit Treaties',
      question:
        'Nepal lacks direct coastline access and historically relied heavily on single-corridor Indian border crossings (Birgunj–Raxaul) toward Mumbai/Chennai submarine cable landing stations (CLS). Architect **truly diverse terrestrial optical corridors**, **virtual CLS extensions**, and **SLAs/regulatory risk mitigations**.',
      introduction:
        'Even if an operator buys capacity from two Tier-1 carriers, single shared border trenches, power stations, or CLS buildings still constitute catastrophic Single Points of Failure (SPOFs).',
      sections: [
        [
          '1. True Physical Path & CLS Diversity Audits',
          '**Geographic Corridor Split**: Split primary capacity across **geographically separated Nepal–India–Bangladesh borders** (e.g., Bhairahawa/Nepalgunj -> Mumbai, Birgunj -> Chennai, and Kakarbhitta/Bhadrapur -> Siliguri/Banglabandha -> **Kuakata/Cox’s Bazar** submarine cables) plus northern **Kerung/Tatopani -> China/Hong Kong** optical transit.',
          '**KMZ Path Auditing**: Carriers must demand **exact GIS/KMZ fiber-duct maps** and **SRLG (Shared Risk Link Group)** exclusions guaranteeing that "primary" and "backup" terrestrial leased wavelengths never silently share the same Indian highway trench or river bridge.',
        ],
        [
          '2. Virtual PoPs, Diverse CLS & Commercial Treaty Protections',
          'Terminate international capacity on **diverse Cable Landing Stations** across different coastal basins (Arabian Sea vs Bay of Bengal) feeding dual **offshore caching/transit PoPs** in Mumbai, Chennai, Dhaka, and Singapore—backed by **reciprocal cross-border duct maintenance SLAs**, bilateral optical swap agreements, and domestic CDN pre-caching inside Nepal.',
        ],
      ],
      conclusion:
        'KMZ-verified SRLG path separation across East, West, North, and Bangladesh gateways shields landlocked Nepal from regional floods, strikes, or submarine cuts.',
    },
    ne: {
      title: 'भूपरिवेष्ठित नेपालको सबमेरिन केबल पहुँच विविधीकरण: बहु–नाका अप्टिकल र पारवहन रणनीति',
      question:
        'समुद्री तट नभएको नेपाल एकै भारतीय नाका (वीरगन्ज–रक्सौल) मा निर्भर रहँदा राष्ट्रिय इन्टरनेट असुरक्षित हुन्छ । **SRLG/KMZ नक्सा प्रमाणिकरण**, **विविध सबमेरिन ल्यान्डिङ (CLS)** र बहु–देशीय ट्रान्जिट रणनीति तयार पार्नुहोस् ।',
      introduction:
        'कागजमा दुई अलग अन्तर्राष्ट्रिय कम्पनीबाट ब्यान्डविथ किने पनि दुवैको फाइबर एउटै राजमार्ग वा सीमाना पुलबाट गएको भए एउटै पहिरोले देशै अफलाइन हुन्छ ।',
      sections: [
        [
          '१. बहु–दिशा नाका र KMZ/SRLG भौतिक विविधीकरण',
          'वीरगन्ज–चेन्नई, भैरहवा–मुम्बई, **काँकडभिट्टा–बङ्गलादेश (कुआकाटा/कक्स बजार)** र **केरुङ–चीन** मार्गमा विभाजन गरी आपूर्तिकर्ताबाट वास्तविक **GIS/KMZ फाइबर नक्सा र SRLG पृथकीकरण** अनिवार्य गराउनुपर्छ ।',
        ],
        [
          '२. फरक सबमेरिन बेसिन र द्विपक्षीय मर्मत SLA',
          'अरब सागर र बङ्गालको खाडीका अलग **Cable Landing Stations** सँग जोडेर सिङ्गापुर/मुम्बई/ढाका PoP र स्वदेशी CDN क्यास बलियो बनाउँदै सीमापार संयुक्त मर्मत सन्धि लागू गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'चारै दिशाका नाका र KMZ-प्रमाणित विविध समुद्री ल्यान्डिङ स्टेशनले नेपालको अन्तर्राष्ट्रिय डिजिटल लाइफलाइनलाई अभेद्य बनाउँछन् ।',
    },
    rubric: [
      ['Mapped multi-border terrestrial splits (West/Central India, Bangladesh corridor, Northern China route)', 'भारतका विविध नाका, बङ्गलादेश र उत्तर चीन बहु-नाका मार्ग स्पष्ट पारेको'],
      ['Enforced GIS/KMZ SRLG separation and dual-basin submarine CLS + domestic CDN resilience', 'KMZ SRLG नक्सा परीक्षण, अलग CLS बेसिन र स्वदेशी CDN रक्षा लेखेको'],
    ],
  }),
];
