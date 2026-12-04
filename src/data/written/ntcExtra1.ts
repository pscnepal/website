import type { WrittenQuestion } from './types';

const COMP_TECH_PHASE2_PDF =
  'https://psc.gov.np/site_uploads/course/20231110070338654dd5cad73731.pdf';

export const NTC_EXTRA_1_QUESTIONS: WrittenQuestion[] = [
  {
    id: 'PSC-WR-504',
    paper: 'NTC Paper II: Computer Engineering',
    subject: 'Next-Gen Telecom & Mobile Networks',
    postTarget: 'NTC Computer Engineer (Level 7)',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Nepal IT Officer & Telecom Systems Reference Syllabus (Paper II)',
    sourcePath: COMP_TECH_PHASE2_PDF,
    en: {
      title: '5G Standalone Core (5GC) SBA, Network Slicing & Multi-Access Edge Computing',
      question:
        'Contrast 5G Standalone (SA) Service-Based Architecture (SBA) against legacy 4G EPC, and design how Nepal Telecom can deploy End-to-End Network Slicing and Multi-Access Edge Computing (MEC) for mission-critical enterprise and e-governance workloads.',
      marksAllocation: '5 + 5 = 10 Marks',
      introduction:
        '5G transitions mobile networks from rigid point-to-point hardware boxes (Diameter/GTP) into cloud-native microservices communicating over HTTP/2 JSON APIs—unlocking deterministic low latency and isolated virtual networks.',
      sections: [
        {
          heading: '1. 5G Core SBA vs 4G EPC Architecture',
          points: [
            'Cloud-native Service-Based Architecture: Replaces 4G MME/SGW/PGW point-to-point interfaces with decoupled Control/User Plane Separation (CUPS)—AMF (access/mobility), SMF (session), UPF (user-plane packet forwarding), AUSF/UDM, and NRF (service discovery) communicating via RESTful HTTP/2 + TLS.',
            'Native stateless scaling: Network Functions scale independently on Kubernetes CNF clusters with zero proprietary signaling bottlenecks.',
          ],
        },
        {
          heading: '2. Network Slicing & MEC Deployment for Nepal',
          points: [
            'End-to-End Network Slicing (S-NSSAI): Partition shared RAN, transport (SR-MPLS Flex-Algo), and 5GC UPFs into logically isolated slices—eMBB (high-throughput broadband), URLLC (<5 ms telemedicine/smart-grid protection), and mMTC (smart water/electric metering) with strict SLA enforcement.',
            'Regional MEC UPF breakout: Place local UPF + MEC compute nodes in Kathmandu, Pokhara, Biratnagar, and Nepalgunj to keep banking, traffic-AI, and citizen-app traffic inside regional metro rings without backhauling to a central core.',
          ],
        },
      ],
      conclusion:
        'Deploying cloud-native 5GC SBA with regional MEC UPFs lets NTC monetize enterprise SLA slices while slashing national backbone transit costs.',
    },
    ne: {
      title: '५जी कोर (5GC) सेवा–आधारित आर्किटेक्चर (SBA), नेटवर्क स्लाइसिङ र एज कम्प्युटिङ (MEC)',
      question:
        '४जी EPC र ५जी स्ट्यान्डअलोन (SA) सेवा–आधारित आर्किटेक्चर (SBA) बीचको संरचनागत भिन्नता स्पष्ट पार्दै नेपाल टेलिकमले उद्यम र ई–गभर्नेन्स सेवाका लागि नेटवर्क स्लाइसिङ र MEC कसरी परिनियोजन गर्न सक्दछ, डिजाइन गर्नुहोस् ।',
      marksAllocation: '५ + ५ = १० अङ्क',
      introduction:
        '५जी ले परम्परागत हार्डवेयरमा आधारित मोबाइल कोरलाई HTTP/2 एपीआई र माइक्रोसर्भिसमा चल्ने क्लाउड–नेटिभ नेटवर्क फङ्क्सन (CNF) मा रूपान्तरण गर्दछ ।',
      sections: [
        {
          heading: '१. ५जी कोर (SBA) र ४जी EPC को तुलना',
          points: [
            'कन्ट्रोल र युजर प्लेन पृथकीकरण (CUPS): ४जी को MME/SGW/PGW को सट्टा ५जी मा AMF, SMF, UPF, AUSF र NRF जस्ता मोड्युलर नेटवर्क फङ्क्सनले HTTP/2 + TLS मार्फत संवाद गर्दछन् ।',
            'स्वतन्त्र क्लाउड–नेटिभ स्केलिङ: कन्टेनराइज्ड CNF क्लस्टरमा प्रत्येक फङ्क्सनलाई ट्राफिकअनुसार स्वतन्त्र रूपमा स्केल गर्न सकिन्छ ।',
          ],
        },
        {
          heading: '२. नेपालमा नेटवर्क स्लाइसिङ र MEC परिनियोजन',
          points: [
            'End-to-End नेटवर्क स्लाइसिङ (S-NSSAI): एउटै भौतिक RAN र कोरमा eMBB (उच्च गति ब्रोडब्यान्ड), URLLC (टेलिमेडिसिन/स्मार्ट ग्रिड) र mMTC (स्मार्ट मिटरिङ) का लागि पृथक भर्चुअल स्लाइस तयार गर्ने ।',
            'प्रादेशिक MEC नोड: काठमाडौँ, पोखरा, विराटनगर र नेपालगन्जमा स्थानीय UPF र MEC सर्भर राखी बैंकिङ र सरकारी एपको विलम्बता (Latency) घटाउने ।',
          ],
        },
      ],
      conclusion:
        'प्रादेशिक MEC सहितको ५जी SBA र SLA आधारित स्लाइसिङले नेपाल टेलिकमलाई नयाँ बीटुबी (B2B) राजस्व र उच्च नेटवर्क दक्षता दिलाउँछ ।',
    },
    rubric: [
      {
        en: 'Contrasted 4G EPC point-to-point interfaces against 5GC CUPS/HTTP2 SBA functions (AMF/SMF/UPF/NRF).',
        ne: '४जी EPC र ५जी CUPS/SBA (AMF/SMF/UPF/NRF) को संरचनात्मक तुलना गरिएको ।',
      },
      {
        en: 'Applied S-NSSAI slicing (eMBB/URLLC/mMTC) and regional MEC local UPF breakout in Nepal.',
        ne: 'S-NSSAI स्लाइसिङ र प्रादेशिक MEC/UPF प्रयोग नेपालको सन्दर्भमा स्पष्ट पारिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-505',
    paper: 'NTC Paper II: Computer Engineering',
    subject: 'Optical Fiber & Access Networks',
    postTarget: 'NTC Computer Engineer (Level 7)',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Nepal IT Officer & Telecom Systems Reference Syllabus (Paper II)',
    sourcePath: COMP_TECH_PHASE2_PDF,
    en: {
      title: 'FTTH GPON/XGS-PON Optical Access Planning & Link Power Budget',
      question:
        'Explain the OLT–ODN–ONT architecture and wavelength multiplexing of GPON and XGS-PON in FTTH networks, and walk through an optical power link-budget calculation for a 10 km distribution loop serving 64 ONTs in a Nepalese municipality.',
      marksAllocation: '5 + 5 = 10 Marks',
      introduction:
        'Passive Optical Networks (PON) form the backbone of NTC’s nationwide FTTH broadband, eliminating powered active field switches between the central exchange OLT and customer premises.',
      sections: [
        {
          heading: '1. GPON / XGS-PON Architecture & Wavelength Plan',
          points: [
            'Point-to-Multipoint Passive ODN: Uses unpowered Optical Distribution Network splitters (1:8 × 1:8 or 1:4 × 1:16 = 1:64 split) between the exchange OLT and subscriber ONTs with DBA (Dynamic Bandwidth Allocation) upstream TDMA.',
            'Wavelength coexistence: GPON (2.488G down / 1.244G up) uses 1490 nm DS / 1310 nm US; XGS-PON (10G symmetric) uses 1577 nm DS / 1270 nm US—allowing smooth coexistence over identical installed single-mode fiber (G.652D/G.657A) via WDM1r combiners.',
          ],
        },
        {
          heading: '2. Optical Power Link-Budget Calculation (10 km, 1:64 Split)',
          points: [
            'Total Attenuation Budget (Class B+ / N1 = 28 dB max loss): Fiber loss at 1310 nm (~0.35 dB/km × 10 km = 3.5 dB) + 1:64 splitter loss (~20.5 dB) + 6 fusion splices (6 × 0.1 = 0.6 dB) + 4 mechanical connectors (4 × 0.5 = 2.0 dB) = 26.6 dB nominal attenuation.',
            'Link Margin Check: With OLT Tx = +3 dBm and ONT Rx sensitivity = -28 dBm (31 dB range, or 28 dB Class B+ spec), margin = 28 - 26.6 = 1.4 dB (tight, hence Class C+ 32 dB optics or 1:32 split is preferred for long/hilly Nepal loops to preserve a >=3 dB aging/bend margin).',
          ],
        },
      ],
      conclusion:
        'Rigorous optical power budgeting—accounting for splices, bend losses, and future aging—prevents intermittent FTTH sync drops across Nepal’s challenging terrain.',
    },
    ne: {
      title: 'FTTH GPON/XGS-PON अप्टिकल नेटवर्क योजना र लिङ्क पावर बजेट गणना',
      question:
        'FTTH नेटवर्कमा GPON र XGS-PON को OLT–ODN–ONT संरचना र वेभलेन्थ मल्टिप्लेक्सिङ व्याख्या गर्दै १० किमी दूरीमा ६४ ओटा ONT जडानका लागि अप्टिकल पावर लिङ्क–बजेट (Link Power Budget) गणना देखाउनुहोस् ।',
      marksAllocation: '५ + ५ = १० अङ्क',
      introduction:
        'प्यासिभ अप्टिकल नेटवर्क (PON) ले एक्सचेन्ज र ग्राहकबीच विद्युतीय स्विचबिना एउटै सिङ्गल–मोड फाइबरबाट उच्च गतिको ब्रोडब्यान्ड सेवा पुऱ्याउँछ ।',
      sections: [
        {
          heading: '१. GPON र XGS-PON संरचना तथा वेभलेन्थ योजना',
          points: [
            'OLT–ODN–ONT टोपोलोजी: एक्सचेन्जको OLT बाट निष्क्रिय स्प्लिटर (१:६४) हुँदै ग्राहकको ONT सम्म पुग्दछ र अपस्ट्रिममा TDMA/DBA प्रयोग गरिन्छ ।',
            'वेभलेन्थ सह–अस्तित्व: GPON ले १४९० nm (डाउन)/१३१० nm (अप) र १०जी XGS-PON ले १५७७ nm (डाउन)/१२७० nm (अप) वेभलेन्थ प्रयोग गर्ने भएकाले एउटै फाइबरमा WDM मार्फत सँगै चलाउन सकिन्छ ।',
          ],
        },
        {
          heading: '२. अप्टिकल लिङ्क पावर बजेट गणना (१० किमी, १:६४ स्प्लिट)',
          points: [
            'जम्मा क्षय (Attenuation): १० किमी फाइबर क्षय (१० × ०.३५ = ३.५ dB) + १:६४ स्प्लिटर क्षय (~२०.५ dB) + ६ फ्युजन स्प्लाइस (०.६ dB) + ४ कनेक्टर (२.० dB) = जम्मा २६.६ dB क्षय ।',
            'मार्जिन विश्लेषण: Class B+ (२८ dB क्षमता) मा मार्जिन १.४ dB मात्र बाँकी रहने भएकाले भविष्यको मर्मत/स्प्लाइस क्षय थेग्न Class C+ (३२ dB) अप्टिक्स वा १:३२ स्प्लिट प्रयोग गर्नु सुरक्षित हुन्छ ।',
          ],
        },
      ],
      conclusion:
        'स्प्लाइस, कनेक्टर र बुढ्यौली मार्जिनसहितको सटीक अप्टिकल लिङ्क बजेटले FTTH सेवाको गुणस्तर र स्थिरता सुनिश्चित गर्दछ ।',
    },
    rubric: [
      {
        en: 'Accurately described OLT-ODN-ONT architecture and GPON (1490/1310) vs XGS-PON (1577/1270) wavelengths.',
        ne: 'OLT-ODN-ONT संरचना र GPON/XGS-PON वेभलेन्थ सही रूपमा व्याख्या गरिएको ।',
      },
      {
        en: 'Computed realistic fiber, 1:64 splitter (~20.5 dB), splice, connector losses and recommended >=3 dB Class C+ margin.',
        ne: 'फाइबर, स्प्लिटर (~२०.५ dB), स्प्लाइस/कनेक्टर क्षय गणना गरी मार्जिन विश्लेषण गरिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-506',
    paper: 'NTC Paper II: Computer Engineering',
    subject: 'Internet Protocols & Carrier Naming',
    postTarget: 'NTC Computer Engineer (Level 7)',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Nepal IT Officer & Telecom Systems Reference Syllabus (Paper II)',
    sourcePath: COMP_TECH_PHASE2_PDF,
    en: {
      title: 'DNSSEC, BGP Anycast DNS & IPv6 Dual-Stack Transition for Nepalese ISPs',
      question:
        'With IPv4 exhaustion raising costly CGNAT headaches for Nepalese telcos, explain how IPv6 Dual-Stack / NAT64 eases transition alongside securing carrier recursive resolvers with DNSSEC and BGP Anycast.',
      marksAllocation: '2.5 + 2.5 = 5 Marks',
      introduction:
        'Carrier resolvers and IP address scarcity directly shape latency, cybersecurity, and regulatory traceability for millions of broadband subscribers.',
      sections: [
        {
          heading: '1. IPv6 Transition: Dual-Stack & NAT64/DNS64',
          points: [
            'Dual-Stack & IPv6-only Core with NAT64: Dual-Stack runs IPv4 and IPv6 concurrently on CPEs while slowly shifting mobile LTE/5G handsets to IPv6-only bearers using NAT64/DNS64—cutting expensive stateful CGNAT port-logging pressure.',
          ],
        },
        {
          heading: '2. Hardening Carrier DNS With DNSSEC & Anycast',
          points: [
            'DNSSEC cryptographic validation: Signs DNS RRSets (RRSIG/DNSKEY/DS chain from Root to `.np`) to stop cache-poisoning and MITM hijacking.',
            'BGP Anycast distribution: Announces identical resolver VIPs from multiple regional PoPs (Kathmandu, Pokhara, Biratnagar) so queries hit the nearest healthy node with automatic DDoS absorption and zero single point of failure.',
          ],
        },
      ],
      conclusion:
        'Pairing IPv6-first bearers with Anycast DNSSEC resolvers slashes CGNAT load, lowers lookup latency, and blocks DNS spoofing.',
    },
    ne: {
      title: 'नेपाली ISP मा DNSSEC, एनीकास्ट (Anycast) DNS र IPv6 ट्रान्जिसन रणनीति',
      question:
        'IPv4 ठेगाना सकिएर CGNAT को भार बढ्दै जाँदा नेपाली दूरसञ्चार प्रदायकहरूले IPv6 डुअल–स्ट्याक / NAT64 बाट कसरी सहज रूपान्तरण गर्न सक्छन् ? साथै DNSSEC र BGP Anycast ले DNS सुरक्षा कसरी बढाउँछ, स्पष्ट पार्नुहोस् ।',
      marksAllocation: '२.५ + २.५ = ५ अङ्क',
      introduction:
        'IPv4 को अभाव र असुरक्षित DNS प्रणालीले ब्रोडब्यान्ड नेटवर्कमा विलम्बता, CGNAT जटिलता र क्यास–पोइजनिङ साइबर जोखिम बढाएको छ ।',
      sections: [
        {
          heading: '१. IPv6 रूपान्तरण: Dual-Stack र NAT64/DNS64',
          points: [
            'FTTH राउटरमा Dual-Stack तथा मोबाइल नेटवर्कमा IPv6-only सँगै NAT64/DNS64 प्रयोग गर्दा महँगो CGNAT पोर्ट–म्यापिङ र लगिङको भार उल्लेख्य रूपमा घट्दछ ।',
          ],
        },
        {
          heading: '२. DNSSEC र BGP Anycast बाट DNS सुदृढीकरण',
          points: [
            'DNSSEC प्रमाणीकरण: RRSIG/DNSKEY/DS डिजिटल हस्ताक्षर शृङ्खलाबाट DNS उत्तर प्रमाणित गरी क्यास पोइजनिङ र रिडाइरेक्ट आक्रमण रोक्दछ ।',
            'BGP Anycast वितरण: एउटै रिजल्भर IP विभिन्न क्षेत्रीय PoP बाट घोषणा गर्दा प्रयोगकर्ताको अनुरोध सबैभन्दा नजिकको सर्भरमा पुगी उच्च गति र DDoS प्रतिरोध मिल्दछ ।',
          ],
        },
      ],
      conclusion:
        'IPv6 प्राथमिकता र Anycast DNSSEC को समन्वयले CGNAT लागत घटाई सुरक्षित र तीव्र इन्टरनेट अनुभव प्रदान गर्दछ ।',
    },
    rubric: [
      {
        en: 'Explained Dual-Stack vs IPv6-only + NAT64/DNS64 reducing stateful CGNAT exhaustion.',
        ne: 'Dual-Stack र NAT64/DNS64 बाट CGNAT भार घट्ने स्पष्ट पारिएको ।',
      },
      {
        en: 'Detailed DNSSEC signature chain against cache poisoning and BGP Anycast proximity/resilience.',
        ne: 'DNSSEC हस्ताक्षर सुरक्षा र BGP Anycast क्षेत्रीय उपलब्धता व्याख्या गरिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-507',
    paper: 'NTC Paper II: Computer Engineering',
    subject: 'Transport Protocols & Congestion Engineering',
    postTarget: 'NTC Computer Engineer (Level 7)',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Nepal IT Officer & Telecom Systems Reference Syllabus (Paper II)',
    sourcePath: COMP_TECH_PHASE2_PDF,
    en: {
      title: 'TCP Congestion Control (CUBIC vs BBR) & QUIC/HTTP-3 Performance',
      question:
        'Why do loss-based TCP algorithms like CUBIC degrade throughput on high-BDP (Bandwidth-Delay Product) international links and wireless 4G/5G networks? Compare CUBIC with Google BBR and explain how QUIC (HTTP/3) eliminates head-of-line blocking.',
      marksAllocation: '2.5 + 2.5 = 5 Marks',
      introduction:
        'For landlocked Nepal routing content across long terrestrial/submarine links to Singapore or Mumbai, transport-layer congestion control strongly governs real user QoE.',
      sections: [
        {
          heading: '1. Loss-Based TCP CUBIC vs Model-Based BBR',
          points: [
            'CUBIC limitation: Halves/reduces cwnd whenever any packet loss occurs—mistaking random wireless bit errors for router congestion and causing bufferbloat on deep queues.',
            'BBR advantage: Models Bottleneck Bandwidth and minimum Round-Trip Propagation Time (BtlBw & RTprop) directly, pacing packets smoothly without filling buffers or collapsing on minor wireless packet loss.',
          ],
        },
        {
          heading: '2. How QUIC (HTTP/3) Solves TCP Head-of-Line Blocking',
          points: [
            'Built over UDP with integrated TLS 1.3 (0-RTT/1-RTT handshake), QUIC multiplexes independent streams inside one connection so losing a packet in Stream A never stalls Stream B, while Connection IDs survive Wi-Fi-to-4G IP handoffs seamlessly.',
          ],
        },
      ],
      conclusion:
        'Adopting BBR pacing on content caches and HTTP/3 QUIC slashes mobile handoff stalls and boosts international transit throughput.',
    },
    ne: {
      title: 'TCP कन्जेसन कन्ट्रोल (CUBIC र BBR) तथा QUIC/HTTP-3 को कार्यक्षमता',
      question:
        'लामो दूरीको अन्तर्राष्ट्रिय लिङ्क र वायरलेस ४जी/५जी नेटवर्कमा CUBIC जस्ता loss-based TCP अल्गोरिदमको गति किन खस्कन्छ ? CUBIC र BBR बीच तुलना गर्दै QUIC (HTTP/3) ले हेड–अफ–लाइन ब्लकिङ कसरी हटाउँछ, स्पष्ट पार्नुहोस् ।',
      marksAllocation: '२.५ + २.५ = ५ अङ्क',
      introduction:
        'भूपरिवेष्टित नेपालबाट सिङ्गापुर वा युरोपका सर्भरसँग उच्च विलम्बता भएको मार्गमा डेटा पठाउँदा ट्रान्सपोर्ट लेयरको प्रोटोकलले प्रयोगकर्ताको वास्तविक गति निर्धारण गर्दछ ।',
      sections: [
        {
          heading: '१. CUBIC र BBR बीचको तुलना',
          points: [
            'CUBIC को सीमा: वायरलेस सिग्नलका कारण सामान्य प्याकेट हराउँदा पनि नेटवर्क भरिएको ठानी कन्जेसन विन्डो (cwnd) घटाउने र बफरब्लोट (Bufferbloat) बढाउने गर्दछ ।',
            'BBR को विशेषता: प्याकेट क्षयको सट्टा वास्तविक बोटलनेक ब्यान्डविथ र न्यूनतम RTT (BtlBw र RTprop) मापन गरी बफर नभरिएरै स्थिर उच्च गति प्रदान गर्दछ ।',
          ],
        },
        {
          heading: '२. QUIC (HTTP/3) बाट Head-of-Line ब्लकिङ समाधान',
          points: [
            'UDP माथि एकीकृत TLS 1.3 (0-RTT/1-RTT) सहित चल्ने QUIC ले स्वतन्त्र स्ट्रिमहरू मल्टिप्लेक्स गर्ने भएकाले एउटा स्ट्रिमको प्याकेट हराउँदा अर्को स्ट्रिम रोकिँदैन र Connection ID ले वाइफाइ–४जी स्विचमा कनेक्सन टुट्न दिँदैन ।',
          ],
        },
      ],
      conclusion:
        'क्यास सर्भरमा BBR र क्लाइन्टमा HTTP/3 QUIC को प्रयोगले मोबाइल तथा अन्तर्राष्ट्रिय लिङ्कको गति र विश्वसनीयता उल्लेखनीय रूपमा बढाउँछ ।',
    },
    rubric: [
      {
        en: 'Contrasted loss-based CUBIC bufferbloat/wireless misfires against BBR BtlBw+RTprop pacing.',
        ne: 'CUBIC को प्याकेट क्षय संवेदनशीलता र BBR को BtlBw/RTprop मोडलिङ तुलना गरिएको ।',
      },
      {
        en: 'Explained UDP-based QUIC independent stream multiplexing, TLS 1.3 0-RTT, and Connection ID mobility.',
        ne: 'QUIC को स्वतन्त्र स्ट्रिम, TLS 1.3 र Connection ID रोमिङ स्पष्ट पारिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-508',
    paper: 'NTC Paper II: Computer Engineering',
    subject: 'Enterprise Software & Cloud-Native Architecture',
    postTarget: 'NTC Computer Engineer (Level 7)',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Nepal IT Officer & Telecom Systems Reference Syllabus (Paper II)',
    sourcePath: COMP_TECH_PHASE2_PDF,
    en: {
      title: 'Microservices vs Modular Monolith, Kubernetes Orchestration & High-Availability BSS',
      question:
        'A telecom operator plans to modernize its aging monolithic Self-Care & Recharge platform serving 15M+ subscribers. Evaluate Modular Monolith versus Microservices trade-offs and design a Kubernetes (K8s) deployment blueprint guaranteeing zero-downtime upgrades and fault isolation.',
      marksAllocation: '4 + 6 = 10 Marks',
      introduction:
        'Decomposing legacy telecom BSS blindly into dozens of chatty microservices often worsens latency and distributed-transaction failures unless bounded contexts and orchestration are engineered carefully.',
      sections: [
        {
          heading: '1. Modular Monolith vs Microservices Trade-Offs',
          points: [
            'Modular Monolith: Keeps single deployment unit with strict internal module boundaries and ACID local transactions—ideal for smaller teams needing low operational overhead without network serialization hops.',
            'Microservices (when justified): Independently scales bursty workloads (e.g., Dashain OTP/Recharge surges isolated from heavy monthly PDF Postpaid Billing jobs) via bounded domain APIs and Saga/Outbox eventual consistency, at the cost of distributed tracing and network complexity.',
          ],
        },
        {
          heading: '2. Zero-Downtime Kubernetes HA Blueprint',
          points: [
            'Multi-AZ Control Plane & Ingress: Deploy 3+ K8s worker zones behind redundant Envoy/NGINX Ingress + BGP MetalLB, using Horizontal Pod Autoscaler (HPA) and PodDisruptionBudgets (PDB).',
            'Safe rollouts & resilience patterns: Apply Readiness/Liveness probes, Blue-Green or Canary rollouts (Argo Rollouts), circuit breakers/bulkheads (Istio/Linkerd service mesh), idempotency keys on recharge APIs, and centralized Prometheus + OpenTelemetry observability.',
          ],
        },
      ],
      conclusion:
        'Selective decomposition around scaling boundaries—backed by HPA, PodDisruptionBudgets, Canary releases, and idempotent Saga APIs—delivers zero-downtime carrier reliability.',
    },
    ne: {
      title: 'माइक्रोसर्भिस र मोड्युलर मोनोलिथ तुलना तथा उच्च–उपलब्ध कुबर्नेटिज (Kubernetes) संरचना',
      question:
        '१.५ करोडभन्दा बढी ग्राहक भएको नेपाल टेलिकमको सेल्फ–केयर तथा रिचार्ज प्रणाली आधुनिकीकरणका लागि मोड्युलर मोनोलिथ र माइक्रोसर्भिसबीचको व्यापार–सन्तुलन मूल्याङ्कन गर्दै शून्य–डाउनटाइम (Zero-Downtime) ग्यारेन्टी गर्ने Kubernetes (K8s) डिजाइन प्रस्तुत गर्नुहोस् ।',
      marksAllocation: '४ + ६ = १० अङ्क',
      introduction:
        'पुरानो मोनोलिथलाई जथाभावी साना माइक्रोसर्भिसमा टुक्र्याउँदा नेटवर्क विलम्बता र वितरित ट्रान्जेक्सन जटिलता बढ्ने हुँदा डोमेन सीमा र अर्केस्ट्रेसनको सन्तुलित डिजाइन आवश्यक पर्दछ ।',
      sections: [
        {
          heading: '१. मोड्युलर मोनोलिथ र माइक्रोसर्भिसको तुलना',
          points: [
            'मोड्युलर मोनोलिथ: एउटै डिप्लोयमेन्टभित्र स्पष्ट कोड सीमा र सजिलो ACID ट्रान्जेक्सन—कम सञ्चालन जटिलता चाहिने मध्यम प्रणालीका लागि उपयुक्त ।',
            'माइक्रोसर्भिस: चाडपर्वको रिचार्ज र OTP जस्ता उच्च चाप आउने सेवालाई भारी मासिक बिलिङ कार्यबाट अलग गरी स्वतन्त्र स्केल गर्न र Saga/Outbox ढाँचा अपनाउन उपयोगी (तर वितरित ट्रेसिङ र अप्स लागत उच्च) ।',
          ],
        },
        {
          heading: '२. शून्य–डाउनटाइम Kubernetes (K8s) डिजाइन',
          points: [
            'Multi-AZ र स्वचालित स्केलिङ: ३+ जोनमा K8s नोडहरू राखी Envoy/NGINX Ingress, Horizontal Pod Autoscaler (HPA) र PodDisruptionBudget (PDB) बाट उच्च उपलब्धता सुनिश्चित गर्ने ।',
            'सुरक्षित रोलआउट र रेजिलिएन्स: Readiness/Liveness प्रोब, Canary/Blue-Green डिप्लोयमेन्ट, सर्किट ब्रेकर, रिचार्ज एपीआईमा Idempotency Key र Prometheus/OpenTelemetry निगरानी लागू गर्ने ।',
          ],
        },
      ],
      conclusion:
        'सही सेवा विभाजनसँगै K8s मा HPA, PDB, Canary रिलिज र Idempotent एपीआईको प्रयोगले बिनाअवरोध टेलिकम सेवा सञ्चालन सुनिश्चित गर्दछ ।',
    },
    rubric: [
      {
        en: 'Weighed Modular Monolith operational simplicity/ACID vs Microservices burst scaling and Saga complexity.',
        ne: 'मोड्युलर मोनोलिथ र माइक्रोसर्भिसका फाइदा–बेफाइदा तथा Saga ढाँचा तुलना गरिएको ।',
      },
      {
        en: 'Included HPA, PDB, Readiness probes, Canary/Blue-Green rollouts, circuit breakers, and idempotency keys.',
        ne: 'HPA, PDB, Canary/Blue-Green रोलआउट, सर्किट ब्रेकर र Idempotency Key समेटिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-509',
    paper: 'NTC Paper II: Computer Engineering',
    subject: 'Operating Systems & Resource Management',
    postTarget: 'NTC Computer Engineer (Level 7)',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Nepal IT Officer & Telecom Systems Reference Syllabus (Paper II)',
    sourcePath: COMP_TECH_PHASE2_PDF,
    en: {
      title: 'OS CPU Scheduling, Multi-Level Paging/TLB & Deadlock Prevention Strategies',
      question:
        'Compare Multi-Level Feedback Queue (MLFQ) and Linux CFS CPU scheduling for mixed interactive/batch server loads, explain how Multi-Level Paging with TLB and Copy-on-Write (`fork`) optimize virtual memory, and analyze all four Coffman deadlock prevention techniques.',
      marksAllocation: '4 + 3 + 3 = 10 Marks',
      introduction:
        'Operating-system kernels govern how telecom billing engines, kernel packet threads, and database caches multiplex CPU cores and RAM without starvation or thrashing.',
      sections: [
        {
          heading: '1. CPU Scheduling: MLFQ vs Linux Completely Fair Scheduler (CFS)',
          points: [
            'MLFQ: Uses tiered priority queues with aging/demotion—prioritizing short I/O-bound interactive tasks at top queues while pushing CPU-bound batch jobs downward without needing prior burst predictions.',
            'Linux CFS / EEVDF: Replaces fixed time slices with a Red-Black tree ordered by virtual runtime (`vruntime`), giving every runnable task proportional CPU shares scaled by `nice` weights.',
          ],
        },
        {
          heading: '2. Virtual Memory: Multi-Level Paging, TLB & Copy-on-Write',
          points: [
            '4-Level/5-Level Page Tables & HugePages: Avoids storing massive flat contiguous page tables per process; a hardware TLB (Translation Lookaside Buffer) caches hot VPN→PFN translations (plus 2MB HugePages to cut TLB misses on large DB buffers), while Copy-on-Write (`fork`) shares read-only physical frames until a write page-fault occurs.',
          ],
        },
        {
          heading: '3. Breaking Coffman Conditions for Deadlock Prevention',
          points: [
            'Negate one of the four necessary conditions: eliminate Hold-and-Wait (acquire all resources atomically upfront), allow Preemption (roll back lower-priority holder), or most practically break Circular Wait via strict global Lock-Ordering hierarchy (Mutex A always before Mutex B).',
          ],
        },
      ],
      conclusion:
        'Proportional vruntime scheduling, TLB/HugePage-aware paging, and strict global lock ordering keep high-concurrency server kernels fast and deadlock-free.',
    },
    ne: {
      title: 'OS CPU समयतालिका (MLFQ/CFS), भर्चुअल मेमोरी (TLB/Paging) र डेडलक रोकथाम',
      question:
        'मिश्रित सर्भर कार्यभारमा MLFQ र Linux CFS CPU तालिकाकरणबीच तुलना गर्दै बहु–तह पेजिङ (Paging), TLB र Copy-on-Write ले भर्चुअल मेमोरी कसरी अनुकूलन गर्दछ, व्याख्या गर्नुहोस् । साथै डेडलक रोकथामका चार कफम्यान (Coffman) उपायहरू विश्लेषण गर्नुहोस् ।',
      marksAllocation: '४ + ३ + ३ = १० अङ्क',
      introduction:
        'उच्च–दबावका टेलिकम सर्भरमा CPU कोर, भर्चुअल मेमोरी र थ्रेड लकहरूको कुशल व्यवस्थापनबिना थ्र्यासिङ र प्रणाली जाम रोक्न सकिँदैन ।',
      sections: [
        {
          heading: '१. CPU समयतालिका: MLFQ र Linux CFS',
          points: [
            'MLFQ: बहु–तह प्राथमिकता क्यु र एजिङ प्रयोग गरी छिटो I/O कामलाई माथि राख्दै CPU-भारी कामलाई तल सार्दछ ।',
            'Linux CFS: भर्चुअल रनटाइम (`vruntime`) अनुसार Red-Black ट्रीमा राखी प्रत्येक प्रक्रियालाई भारित समानुपातिक CPU समय दिन्छ ।',
          ],
        },
        {
          heading: '२. बहु–तह पेजिङ, TLB र Copy-on-Write',
          points: [
            '४/५-तह पेज टेबलले खाली एड्रेस स्पेसको मेमोरी जोगाउँछ; हार्डवेयर TLB र २ MB HugePages ले ठेगाना रूपान्तरण छिटो बनाउँछन् भने `fork` मा Copy-on-Write ले लेख्दा मात्र भौतिक फ्रेम प्रतिलिपि गर्दछ ।',
          ],
        },
        {
          heading: '३. डेडलक रोकथाम (Coffman सर्त भङ्ग)',
          points: [
            'Mutual Exclusion, Hold-and-Wait, No Preemption वा Circular Wait मध्ये कम्तीमा एक भङ्ग गरिन्छ—जसमा ग्लोबल Lock Ordering (क्रमबद्ध लक प्राप्ति) सबैभन्दा व्यावहारिक उपाय हो ।',
          ],
        },
      ],
      conclusion:
        'समानुपातिक थ्रेड तालिकाकरण, TLB-मैत्री मेमोरी डिजाइन र ग्लोबल लक क्रमिकताले सर्भर कर्नेललाई तीव्र र डेडलकरहित बनाउँछ ।',
    },
    rubric: [
      {
        en: 'Accurately compared MLFQ aging/queues vs CFS Red-Black vruntime fairness.',
        ne: 'MLFQ र Linux CFS (vruntime/Red-Black tree) सही तुलना गरिएको ।',
      },
      {
        en: 'Explained multi-level page table space savings, TLB/HugePages, CoW, and breaking Coffman Circular Wait.',
        ne: 'बहु–तह पेजिङ, TLB, CoW र कफम्यान सर्त (Circular Wait क्रम) स्पष्ट पारिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-510',
    paper: 'NTC Paper II: Computer Engineering',
    subject: 'Computer Architecture & Parallel Hardware',
    postTarget: 'NTC Computer Engineer (Level 7)',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Nepal IT Officer & Telecom Systems Reference Syllabus (Paper II)',
    sourcePath: COMP_TECH_PHASE2_PDF,
    en: {
      title: 'CPU Pipelining Hazards, MESI Cache Coherence & NUMA Server Tuning',
      question:
        'Explain the three classes of CPU instruction pipeline hazards with mitigation hardware, and show how the MESI cache-coherence protocol and NUMA memory pinning prevent performance collapse on multi-socket enterprise servers.',
      marksAllocation: '2.5 + 2.5 = 5 Marks',
      introduction:
        'Modern multi-socket telecom servers rely on deep out-of-order pipelines and L1/L2/L3 caches—where false sharing or cross-socket memory hops silently erase multi-core speedups.',
      sections: [
        {
          heading: '1. Pipeline Hazards & Hardware Mitigations',
          points: [
            'Structural, Data & Control hazards: Resolve Structural hazards by splitting L1 I-Cache/D-Cache; resolve RAW Data hazards via ALU-to-ALU operand forwarding (bypassing) and load-use stalling; mitigate Control hazards via dynamic TAGE branch predictors and speculative execution.',
          ],
        },
        {
          heading: '2. MESI Coherence & NUMA Affinity',
          points: [
            'MESI (Modified, Exclusive, Shared, Invalid): Coordinates L1/L2 cache lines across cores; aligning hot structs to 64-byte cache lines avoids "false sharing" invalidation storms.',
            'NUMA pinning: Pinning DPDK packet-processing and database threads to the same CPU socket holding their RAM and NIC PCIe lanes avoids slower cross-socket UPI/Infinity Fabric hops.',
          ],
        },
      ],
      conclusion:
        'Eliminating false sharing under MESI and enforcing NUMA-local thread/NIC affinity unlocks full multi-socket carrier throughput.',
    },
    ne: {
      title: 'CPU पाइपलाइन ह्याजार्ड, MESI क्यास कोहेरेन्स र NUMA सर्भर ट्युनिङ',
      question:
        'CPU इन्स्ट्रक्सन पाइपलाइनका तीन ह्याजार्ड (Hazards) र तिनको समाधान व्याख्या गर्दै मल्टी–सकेट सर्भरमा MESI क्यास कोहेरेन्स र NUMA पिनिङले कार्यक्षमता खस्किन नदिन कसरी मद्दत गर्दछन्, स्पष्ट पार्नुहोस् ।',
      marksAllocation: '२.५ + २.५ = ५ अङ्क',
      introduction:
        'उच्च गतिको टेलिकम र डेटाबेस सर्भरमा पाइपलाइन अवरोध, क्यास फल्स सेयरिङ र रिमोट NUMA मेमोरी पहुँचले मल्टी–कोर गतिलाई गम्भीर असर पार्दछ ।',
      sections: [
        {
          heading: '१. पाइपलाइन ह्याजार्ड र समाधान',
          points: [
            'Structural (पृथक I/D क्यास), Data RAW (ALU Forwarding/Stall) र Control (Dynamic Branch Prediction) संयन्त्रबाट पाइपलाइन बबल न्यून गरिन्छ ।',
          ],
        },
        {
          heading: '२. MESI कोहेरेन्स र NUMA लोकालिटी',
          points: [
            'MESI अवस्था (Modified, Exclusive, Shared, Invalid) ले कोरहरूबीच क्यास सिङ्क गर्दछ; ६४–बाइट क्यास–लाइन पङ्क्तिबद्धताले False Sharing रोक्दछ ।',
            'NUMA पिनिङले नेटवर्क कार्ड (NIC) र डेटाबेस थ्रेडलाई सोही सकेटको स्थानीय RAM मा बाँधी क्रस–सकेट विलम्बता हटाउँछ ।',
          ],
        },
      ],
      conclusion:
        'क्यास–लाइन सचेत डेटा संरचना र NUMA-स्थानीय थ्रेड पिनिङले आधुनिक मल्टी–सकेट सर्भरको पूर्ण क्षमता उपयोग गर्दछ ।',
    },
    rubric: [
      {
        en: 'Covered Structural, Data (forwarding), and Control (branch prediction) hazards accurately.',
        ne: 'Structural, Data (Forwarding) र Control (Branch Prediction) ह्याजार्ड सही व्याख्या गरिएको ।',
      },
      {
        en: 'Explained MESI false sharing avoidance and NUMA thread/NIC/RAM socket affinity.',
        ne: 'MESI, False Sharing र NUMA सकेट पिनिङ स्पष्ट पारिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-511',
    paper: 'NTC Paper II: Computer Engineering',
    subject: 'Algorithms & Graph Optimization',
    postTarget: 'NTC Computer Engineer (Level 7)',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Nepal IT Officer & Telecom Systems Reference Syllabus (Paper II)',
    sourcePath: COMP_TECH_PHASE2_PDF,
    en: {
      title: 'Shortest-Path Routing (Dijkstra vs Bellman-Ford), DP & Max-Flow in Telecom Topologies',
      question:
        'Analyze time-space complexities and negative-weight behavior of Dijkstra’s vs Bellman-Ford shortest-path algorithms, formulate how Dynamic Programming solves fiber-path redundancy / knapsack capacity allocation, and explain how Max-Flow Min-Cut identifies national backbone bottlenecks.',
      marksAllocation: '4 + 3 + 3 = 10 Marks',
      introduction:
        'Algorithmic graph theory underpins real telecom routing tables, optical ring protection, and bandwidth engineering across Nepal’s East–West and Mid-Hill fiber backbones.',
      sections: [
        {
          heading: '1. Dijkstra vs Bellman-Ford in Routing',
          points: [
            'Dijkstra (Greedy, O((V + E) log V) with binary heap): Powers OSPF/IS-IS link-state routing; fails on negative edge weights because finalized visited nodes are never re-relaxed.',
            'Bellman-Ford (DP edge relaxation, O(V·E)): Handles negative edge weights and detects negative cycles in the V-th pass; conceptually mirrors Distance-Vector routing (RIP/loop avoidance tricks).',
          ],
        },
        {
          heading: '2. Dynamic Programming in Capacity/Redundancy Allocation',
          points: [
            'Optimal substructure & overlapping subproblems: 0/1 Knapsack / Optical Regenerator Placement DP maximizes protected subscriber SLA revenue within fixed CAPEX budget (`dp[i][w] = max(dp[i-1][w], val_i + dp[i-1][w-cost_i])` in O(N·B) pseudo-polynomial time).',
          ],
        },
        {
          heading: '3. Max-Flow Min-Cut Bottleneck Identification',
          points: [
            'Ford–Fulkerson / Dinic’s algorithm (O(V²E)): Models fiber spans as directed link capacities from Regional Exchange `S` to International Gateway `T`; by the Max-Flow Min-Cut Theorem, the minimum saturated cut reveals exact single-point fiber spans requiring immediate parallel DWDM expansion.',
          ],
        },
      ],
      conclusion:
        'Dijkstra speeds real-time SPF routing, DP optimizes constrained CAPEX expansion, and Min-Cut pinpoints critical national backbone pinch points.',
    },
    ne: {
      title: 'टेलिकम नेटवर्कमा सर्टेस्ट–पाथ (Dijkstra/Bellman-Ford), DP र Max-Flow Min-Cut विश्लेषण',
      question:
        'Dijkstra र Bellman-Ford अल्गोरिदमको समय जटिलता र ऋणात्मक भार व्यवहार तुलना गर्दै Dynamic Programming ले सीमित बजेटमा फाइबर/ब्यान्डविथ बाँडफाँट कसरी अनुकूलन गर्दछ र Max-Flow Min-Cut प्रमेयले राष्ट्रिय ब्याकबोनको बोटलनेक कसरी पत्ता लगाउँछ, व्याख्या गर्नुहोस् ।',
      marksAllocation: '४ + ३ + ३ = १० अङ्क',
      introduction:
        'ग्राफ सिद्धान्त र डाइनामिक प्रोग्रामिङ टेलिकम राउटिङ, ब्यान्डविथ योजना र रिडन्डेन्सी इन्जिनियरिङका गणितीय आधार हुन् ।',
      sections: [
        {
          heading: '१. Dijkstra र Bellman-Ford बीचको तुलना',
          points: [
            'Dijkstra (O((V+E) log V)): ग्रिडी रणनीतिमा OSPF ले प्रयोग गर्दछ तर ऋणात्मक तौल (Negative Weight) मा असफल हुन्छ ।',
            'Bellman-Ford (O(V·E)): डाइनामिक रिल्याक्सेसनबाट ऋणात्मक तौल र नेगेटिभ साइकल पत्ता लगाउँछ (Distance-Vector अवधारणा) ।',
          ],
        },
        {
          heading: '२. क्षमता योजनामा Dynamic Programming',
          points: [
            '०/१ Knapsack DP (`dp[i][w]`) बाट सीमित पूँजीगत बजेटभित्र अधिकतम राजस्व वा SLA सुरक्षा दिने अप्टिकल लिङ्क स्तरोन्नति छनोट गर्न सकिन्छ ।',
          ],
        },
        {
          heading: '३. Max-Flow Min-Cut बाट बोटलनेक पहिचान',
          points: [
            'Dinic/Ford-Fulkerson अल्गोरिदमले स्रोत `S` देखि अन्तर्राष्ट्रिय गेटवे `T` सम्मको अधिकतम प्रवाह र न्यूनतम कट (Min-Cut) पत्ता लगाई तुरुन्त समानान्तर फाइबर थप्नुपर्ने साँघुरा लिङ्कहरू पहिचान गर्दछ ।',
          ],
        },
      ],
      conclusion:
        'Dijkstra, DP र Max-Flow Min-Cut को संयुक्त प्रयोगले टेलिकम टोपोलोजीलाई वैज्ञानिक र त्रुटिरहित बनाउँछ ।',
    },
    rubric: [
      {
        en: 'Compared Dijkstra O((V+E) log V) non-negative constraint vs Bellman-Ford O(VE) negative-cycle detection.',
        ne: 'Dijkstra र Bellman-Ford को समय जटिलता र ऋणात्मक तौल व्यवहार तुलना गरिएको ।',
      },
      {
        en: 'Formulated DP recurrence for constrained CAPEX selection and Max-Flow Min-Cut for bottleneck links.',
        ne: 'बजेट अनुकूलनमा DP र बोटलनेक पहिचानमा Max-Flow Min-Cut प्रयोग देखाइएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-512',
    paper: 'NTC Paper II: Computer Engineering',
    subject: 'Database Internals & Concurrency',
    postTarget: 'NTC Computer Engineer (Level 7)',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Nepal IT Officer & Telecom Systems Reference Syllabus (Paper II)',
    sourcePath: COMP_TECH_PHASE2_PDF,
    en: {
      title: 'B+ Tree Indexing, Cost-Based Query Optimization & MVCC Isolation Anomalies',
      question:
        'Explain why RDBMS engines use B+ Trees rather than Binary Search Trees or Hash Indexes for primary disk storage, detail how a Cost-Based Query Optimizer chooses Hash Join vs Nested-Loop Join, and distinguish MVCC Snapshot Isolation anomalies (Write Skew) from true Serializability.',
      marksAllocation: '4 + 3 + 3 = 10 Marks',
      introduction:
        'Scaling billion-row telecom CDR and subscriber tables requires understanding disk-page I/O layouts, join planner statistics, and lock-free MVCC snapshot semantics.',
      sections: [
        {
          heading: '1. B+ Trees vs BST & Hash Indexes on Disk',
          points: [
            'High fanout & shallow depth: B+ Trees pack hundreds of sorted keys per 8KB/16KB SSD/disk page (internal nodes hold keys only, leaves hold data/TIDs + doubly linked siblings)—finding any key among 1 billion rows in just 3–4 page hops.',
            'Range queries: Unlike O(1) Hash Indexes that cannot evaluate `BETWEEN` or `ORDER BY` range scans, linked B+ Tree leaf pages stream sequential date-range CDR queries cleanly.',
          ],
        },
        {
          heading: '2. Cost-Based Query Optimizer Join Selection',
          points: [
            'Using table histograms and NDV statistics: Chooses Index Nested-Loop Join when one selective filtered input is tiny (<few thousand rows) with an inner index, Sort-Merge Join when streams are pre-sorted, and Hash Join (`O(M+N)`) for large unindexed equi-joins fitting `work_mem`.',
          ],
        },
        {
          heading: '3. MVCC Isolation & Write Skew Anomaly',
          points: [
            'Readers never block writers: MVCC creates row versions (`xmin`/`xmax`) so SELECT reads a consistent snapshot without read locks.',
            'Write Skew under Snapshot Isolation: Two concurrent transactions read overlapping balances/slots (`A+B >= 100`), modify *disjoint* rows (`tx1` deducts `A`, `tx2` deducts `B`), and both commit—violating invariant unless upgraded to Serializable Snapshot Isolation (SSI) or explicit `SELECT ... FOR UPDATE`.',
          ],
        },
      ],
      conclusion:
        'Covering B+ Tree range indexes, accurate planner `ANALYZE` stats, and SSI/`FOR UPDATE` guards protect both CDR query speed and financial invariants.',
    },
    ne: {
      title: 'B+ Tree इन्डेक्सिङ, लागत–आधारित क्वेरी अप्टिमाइजर र MVCC आइसोलेसन विसङ्गति',
      question:
        'RDBMS ले डिस्क भण्डारणमा BST र Hash इन्डेक्सको सट्टा B+ Tree किन प्रयोग गर्दछ ? Cost-Based Optimizer ले Hash Join र Nested-Loop Join कसरी छनोट गर्दछ र MVCC Snapshot Isolation मा देखिने Write Skew विसङ्गतिबाट Serializable शुद्धता कसरी जोगाइन्छ, व्याख्या गर्नुहोस् ।',
      marksAllocation: '४ + ३ + ३ = १० अङ्क',
      introduction:
        'अर्बौं पङ्क्ति भएका टेलिकम CDR र ग्राहक तालिकामा छिटो क्वेरी र समवर्ती ट्रान्जेक्सन शुद्धताका लागि डेटाबेस इन्जिनको भित्री संरचना बुझ्नु आवश्यक छ ।',
      sections: [
        {
          heading: '१. डिस्क भण्डारणमा B+ Tree को श्रेष्ठता',
          points: [
            'उच्च फ्यानआउट र कम उचाइ: प्रत्येक पेजमा सयौँ कुञ्जी अट्ने र पात (Leaf) नोड मात्र डेटासँग जोडिने हुँदा ३–४ पेज रिडमै अर्बौं पङ्क्ति खोजिन्छ ।',
            'रेन्ज क्वेरी क्षमता: Hash इन्डेक्स `BETWEEN` वा मिति दायरा खोज्न असफल हुन्छ तर B+ Tree का जोडिएका पातहरूले क्रमिक स्क्यान छिटो बनाउँछन् ।',
          ],
        },
        {
          heading: '२. Cost-Based Optimizer को Join छनोट',
          points: [
            'हिस्टोग्राम र तथ्याङ्कका आधारमा: थोरै पङ्क्ति र इन्डेक्स हुँदा Index Nested-Loop Join, पूर्व–क्रमबद्ध डेटामा Merge Join र ठूला अक्रमबद्ध तालिकामा Hash Join छान्दछ ।',
          ],
        },
        {
          heading: '३. MVCC र Write Skew विसङ्गति',
          points: [
            'MVCC मा पाठकले लेखकलाई रोक्दैन, तर Snapshot Isolation मा दुई ट्रान्जेक्सनले एउटै स्न्यापसट पढी *फरक* पङ्क्ति अद्यावधिक गर्दा Write Skew हुन सक्दछ—जसलाई Serializable Snapshot Isolation (SSI) वा `SELECT FOR UPDATE` ले रोक्दछ ।',
          ],
        },
      ],
      conclusion:
        'उपयुक्त B+ Tree कभरिङ इन्डेक्स, अद्यावधिक तालिका तथ्याङ्क र SSI/`FOR UPDATE` नियन्त्रणले उच्च गति र शतप्रतिशत ट्रान्जेक्सन शुद्धता सुनिश्चित गर्दछ ।',
    },
    rubric: [
      {
        en: 'Explained B+ Tree internal-only keys, linked leaf range scans, and shallow disk page depth.',
        ne: 'B+ Tree को फ्यानआउट, पात लिङ्क रेन्ज स्क्यान र कम डिस्क I/O व्याख्या गरिएको ।',
      },
      {
        en: 'Differentiated Index Nested-Loop vs Hash Join costs and explained MVCC Write Skew + SSI fix.',
        ne: 'Nested-Loop/Hash Join छनोट र MVCC Write Skew/SSI समाधान स्पष्ट पारिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-513',
    paper: 'NTC Paper II: Computer Engineering',
    subject: 'Applied Cryptography & Key Management',
    postTarget: 'NTC Computer Engineer (Level 7)',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Nepal IT Officer & Telecom Systems Reference Syllabus (Paper II)',
    sourcePath: COMP_TECH_PHASE2_PDF,
    en: {
      title: 'ECC vs RSA Cryptography, HSM Architecture & Post-Quantum Migration',
      question:
        'Why have modern PKI and TLS 1.3 deployments shifted from RSA-2048 to Elliptic Curve Cryptography (Ed25519/P-256), what role do Hardware Security Modules (HSMs) play in sovereign key protection, and how should critical infrastructure prepare for Post-Quantum Cryptography (PQC)?',
      marksAllocation: '2 + 1.5 + 1.5 = 5 Marks',
      introduction:
        'Both RSA and ECC rely on mathematical hardness problems vulnerable to future fault-tolerant quantum computers running Shor’s algorithm ("Harvest Now, Decrypt Later" threat).',
      sections: [
        {
          heading: '1. ECC Efficiency vs RSA & HSM Hardware Roots',
          points: [
            'ECC key compacting: 256-bit ECC provides equivalent 128-bit security to 3072-bit RSA—slashing mobile TLS handshake CPU, battery, and SIM/eSIM certificate footprint.',
            'FIPS 140-3 Level 3 HSMs: Generate, store, and execute signing/decryption inside tamper-responsive silicon so private Root CA and payment keys never enter host server RAM.',
          ],
        },
        {
          heading: '2. Crypto-Agility & NIST PQC Migration',
          points: [
            'Deploy hybrid key exchange (X25519 + NIST ML-KEM/Kyber) and ML-DSA signatures inside TLS/VPN gateways now, inventory cryptographic assets, and decouple algorithms from application code for rapid rotation.',
          ],
        },
      ],
      conclusion:
        'Combining HSM-backed ECC today with hybrid ML-KEM crypto-agility safeguards long-lived national telecom and citizen data against tomorrow’s quantum decryption.',
    },
    ne: {
      title: 'ECC र RSA क्रिप्टोग्राफी, HSM कुञ्जी सुरक्षा र पोस्ट–क्वान्टम (PQC) तयारी',
      question:
        'आधुनिक PKI र TLS 1.3 मा RSA-2048 भन्दा इलिप्टिक कर्भ क्रिप्टोग्राफी (ECC) किन रुचाइन्छ ? संवेदनशील कुञ्जी जोगाउन HSM को भूमिका र भविष्यको क्वान्टम खतराविरुद्ध पोस्ट–क्वान्टम (PQC) रूपान्तरण कसरी गर्नुपर्दछ, स्पष्ट पार्नुहोस् ।',
      marksAllocation: '२ + १.५ + १.५ = ५ अङ्क',
      introduction:
        '"अहिले सङ्कलन गरी पछि क्वान्टम कम्प्युटरले डिक्रिप्ट गर्ने" (Harvest Now, Decrypt Later) खतराबाट दीर्घकालीन सरकारी तथा टेलिकम डेटा जोगाउन क्रिप्टोग्राफिक चपलता अनिवार्य भएको छ ।',
      sections: [
        {
          heading: '१. ECC को दक्षता र HSM हार्डवेयर सुरक्षा',
          points: [
            'समान सुरक्षामा सानो कुञ्जी: २५६-बिट ECC ले ३०७२-बिट RSA सरह सुरक्षा दिँदै मोबाइल र eSIM ह्यान्डसेक छिटो बनाउँछ ।',
            'HSM सुरक्षा: Root CA र बैंकिङ/बिलिङ निजी कुञ्जीहरू सर्भर RAM मा नआई फिजिकल ट्याम्पर–प्रुफ HSM भित्रै साइन र भण्डारण हुन्छन् ।',
          ],
        },
        {
          heading: '२. क्रिप्टो–चपलता र NIST PQC रूपान्तरण',
          points: [
            'VPN र TLS गेटवेमा हाइब्रिड कुञ्जी विनिमय (X25519 + NIST ML-KEM/Kyber) र ML-DSA हस्ताक्षर परीक्षण थाल्दै सफ्टवेयरलाई क्रिप्टो–चपल (Crypto-Agile) बनाउनुपर्दछ ।',
          ],
        },
      ],
      conclusion:
        'HSM आधारित ECC प्रयोग र हाइब्रिड पोस्ट–क्वान्टम तयारीले राष्ट्रिय डिजिटल पूर्वाधारलाई वर्तमान र भविष्य दुवैबाट सुरक्षित राख्दछ ।',
    },
    rubric: [
      {
        en: 'Compared 256-bit ECC vs 3072-bit RSA efficiency and defined FIPS HSM tamper-isolated private keys.',
        ne: 'ECC र RSA कुञ्जी आकार दक्षता तुलना र HSM ट्याम्पर–प्रुफ सुरक्षा व्याख्या गरिएको ।',
      },
      {
        en: 'Highlighted Shor’s/HNDL threat, crypto-agility, and hybrid X25519 + NIST ML-KEM PQC transition.',
        ne: 'क्वान्टम खतरा, क्रिप्टो–चपलता र हाइब्रिड ML-KEM/PQC तयारी सुझाइएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-514',
    paper: 'NTC Paper II: Computer Engineering',
    subject: 'Optical Transport & Core Backbone',
    postTarget: 'NTC Computer Engineer (Level 7)',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Nepal IT Officer & Telecom Systems Reference Syllabus (Paper II)',
    sourcePath: COMP_TECH_PHASE2_PDF,
    en: {
      title: 'DWDM Optical Transport, ROADM Switching & SDH-to-OTN Carrier Migration',
      question:
        'As Nepal’s FTTH and 4G/5G traffic explodes into terabits per second, explain how Dense Wavelength Division Multiplexing (DWDM) with CDC-ROADMs multiplies fiber capacity and why carriers are migrating legacy SDH rings to Optical Transport Network (OTN / ITU-T G.709).',
      marksAllocation: '2.5 + 2.5 = 5 Marks',
      introduction:
        'Laying new optical fiber across Nepal’s landslide-prone highways is slow and expensive; DWDM and OTN extract multi-terabit capacity from existing glass strands.',
      sections: [
        {
          heading: '1. DWDM & CDC-ROADM Optical Switching',
          points: [
            'C-Band multi-channel multiplexing: Packs 80–96+ independent coherent wavelengths (100G/200G/400G per lambda using DP-QPSK/16-QAM) onto a single fiber pair over EDFA/Raman amplifiers.',
            'Colorless-Directionless-Contentionless (CDC) ROADM: Software-reconfigurable WSS mirrors add/drop or optically bypass wavelengths remotely in milliseconds without manual patch-cord truck rolls.',
          ],
        },
        {
          heading: '2. Migrating Legacy SDH to OTN (G.709)',
          points: [
            'Legacy SDH tops out at STM-64 (10G) with rigid TDM grooming, whereas OTN ("Digital Wrapper") frames 10G/100G/400G Ethernet transparently with strong Forward Error Correction (FEC), multi-hop Tandem Connection Monitoring, and sub-50 ms ASON/GMPLS mesh restoration.',
          ],
        },
      ],
      conclusion:
        'CDC-ROADM DWDM paired with OTN framing maximizes capacity, simplifies O&M across Nepal’s hills, and guarantees sub-50 ms fiber-cut survival.',
    },
    ne: {
      title: 'DWDM अप्टिकल ट्रान्सपोर्ट, ROADM र SDH बाट OTN प्रणालीमा रूपान्तरण',
      question:
        'FTTH र ४जी/५जी ट्राफिक टेराबिट तहमा पुग्दा विद्यमान अप्टिकल फाइबरको क्षमता बढाउन DWDM र CDC-ROADM ले कसरी काम गर्दछन् ? साथै पुरानो SDH प्रणालीबाट OTN (ITU-T G.709) मा रूपान्तरण किन आवश्यक छ, स्पष्ट पार्नुहोस् ।',
      marksAllocation: '२.५ + २.५ = ५ अङ्क',
      introduction:
        'नेपालको पहाडी राजमार्गमा बारम्बार नयाँ फाइबर बिछ्याउनु महँगो र कठिन हुने हुँदा DWDM र OTN मार्फत भएकै फाइबरबाट टेराबिट क्षमता निकालिन्छ ।',
      sections: [
        {
          heading: '१. DWDM र CDC-ROADM अप्टिकल स्विचिङ',
          points: [
            'उच्च घनत्व वेभलेन्थ: एउटै फाइबर जोडीमा ८०–९६+ अलग–अलग कोहेरेन्ट वेभलेन्थ (१००G/४००G प्रति च्यानल) EDFA एम्प्लिफायरमार्फत लामो दूरी पठाइन्छ ।',
            'CDC-ROADM: साइटमै गई प्याच–कर्ड नफेरी सफ्टवेयरबाटै वेभलेन्थ रि–राउट वा एड/ड्रप गर्न सकिन्छ ।',
          ],
        },
        {
          heading: '२. SDH बाट OTN (G.709) मा रूपान्तरण',
          points: [
            'SDH १०G (STM-64) मा सीमित छ भने OTN ("Digital Wrapper") ले १००G/४००G इथरनेटलाई बलियो FEC त्रुटि सुधार र ५० मिलिसेकेन्डभित्रको ASON/GMPLS मेस सुरक्षासहित वहन गर्दछ ।',
          ],
        },
      ],
      conclusion:
        'CDC-ROADM सहितको DWDM र OTN ले नेपालको पहिरो–प्रवण पहाडी ब्याकबोनमा उच्च क्षमता र द्रुत स्वतः पुनर्स्थापना दिन्छ ।',
    },
    rubric: [
      {
        en: 'Explained 80–96 channel coherent DWDM + EDFA and remote CDC-ROADM WSS switching.',
        ne: 'DWDM च्यानल मल्टिप्लेक्सिङ र CDC-ROADM रिमोट स्विचिङ व्याख्या गरिएको ।',
      },
      {
        en: 'Contrasted 10G SDH rigidity against OTN G.709 100G/400G framing, FEC, and ASON restoration.',
        ne: 'SDH को सीमा र OTN को FEC/१००G+/ASON मेस पुनर्स्थापना स्पष्ट पारिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-515',
    paper: 'NTC Paper II: Computer Engineering',
    subject: 'Network Softwarization & Automation',
    postTarget: 'NTC Computer Engineer (Level 7)',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Nepal IT Officer & Telecom Systems Reference Syllabus (Paper II)',
    sourcePath: COMP_TECH_PHASE2_PDF,
    en: {
      title: 'Software-Defined Networking (SDN) & NFV MANO Automation in Telcos',
      question:
        'Differentiate Software-Defined Networking (SDN) from Network Functions Virtualization (NFV), explain the ETSI NFV-MANO orchestration layers, and describe how intent-based NetDevOps (NETCONF/YANG/Ansible) eliminates manual CLI misconfigurations.',
      marksAllocation: '2 + 3 = 5 Marks',
      introduction:
        'Manual router-by-router CLI changes cause major carrier outages; programmable SDN/NFV turns rigid telecom appliances into automated software platforms.',
      sections: [
        {
          heading: '1. SDN vs NFV Complementary Roles',
          points: [
            'SDN separates the Control Plane from the Data Plane: Centralized SDN controllers program switch/router forwarding tables dynamically (via OpenFlow/P4/BGP-LS/NETCONF) for agile SD-WAN and SR-TE traffic engineering.',
            'NFV replaces dedicated hardware appliances: Runs firewalls, vBNG, vIMS, and 5GC VNFs/CNFs as VMs/containers on commercial off-the-shelf (COTS) x86 servers managed by ETSI NFV-MANO (NFVO, VNFM, VIM).',
          ],
        },
        {
          heading: '2. Zero-Touch NetDevOps Automation',
          points: [
            'Store golden network configurations in Git, validate schema changes against YANG models in CI staging twins, and push atomic rollouts via NETCONF/RESTCONF/Ansible with automated BGP/telemetry rollback.',
          ],
        },
      ],
      conclusion:
        'SDN traffic agility, NFV COTS elasticity, and Git-backed YANG automation slash CAPEX and human-error downtime.',
    },
    ne: {
      title: 'सफ्टवेयर–डिफाइन्ड नेटवर्किङ (SDN), NFV MANO र NetDevOps स्वचालन',
      question:
        'SDN र NFV बीचको भिन्नता स्पष्ट पार्दै ETSI NFV-MANO का तहहरू व्याख्या गर्नुहोस् र NETCONF/YANG तथा Ansible मा आधारित NetDevOps स्वचालनले मानवीय CLI गल्ती कसरी हटाउँछ, चर्चा गर्नुहोस् ।',
      marksAllocation: '२ + ३ = ५ अङ्क',
      introduction:
        'प्रत्येक राउटरमा हातैले CLI कमान्ड टाइप गर्दा हुने साना गल्तीले ठूला टेलिकम आउटेज निम्त्याउने हुँदा प्रोग्रामेबल SDN/NFV अपरिहार्य भएको छ ।',
      sections: [
        {
          heading: '१. SDN र NFV को पूरक भूमिका',
          points: [
            'SDN: नेटवर्कको कन्ट्रोल र डेटा प्लेन छुट्याई केन्द्रीकृत कन्ट्रोलरबाट ट्राफिक मार्ग (SR-TE/SD-WAN) गतिशील रूपमा नियन्त्रण गर्दछ ।',
            'NFV: महँगो विशेष हार्डवेयरको सट्टा सामान्य COTS सर्भरमा भर्चुअल फायरवाल, vBNG वा कोर फङ्क्सन (VNF/CNF) चलाउँछ र ETSI NFV-MANO (NFVO, VNFM, VIM) ले तिनको जीवनचक्र व्यवस्थित गर्दछ ।',
          ],
        },
        {
          heading: '२. Git र YANG आधारित NetDevOps स्वचालन',
          points: [
            'सञ्जाल कन्फिगरेसनलाई Git मा राखी YANG डेटा मोडेलमा पूर्व–परीक्षण गरेर NETCONF/RESTCONF/Ansible मार्फत स्वचालित र रिभर्ट गर्न मिल्ने परिवर्तन लागू गरिन्छ ।',
          ],
        },
      ],
      conclusion:
        'SDN, NFV र Git–YANG स्वचालनको संयोजनले पूँजीगत खर्च घटाउँदै नेटवर्कलाई त्रुटिरहित र तीव्र बनाउँछ ।',
    },
    rubric: [
      {
        en: 'Distinguished SDN control/data plane separation from NFV hardware-to-VM/CNF decoupling + ETSI MANO.',
        ne: 'SDN कन्ट्रोल/डेटा पृथकीकरण र NFV/MANO (NFVO/VNFM/VIM) बीच स्पष्ट भेद देखाइएको ।',
      },
      {
        en: 'Explained Git-backed YANG validation and atomic NETCONF/Ansible rollout/rollback.',
        ne: 'Git–YANG परीक्षण र NETCONF/Ansible स्वचालन/रोलब्याक उल्लेख गरिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-516',
    paper: 'NTC Paper II: Computer Engineering',
    subject: 'Compilers, Static Analysis & Secure Code',
    postTarget: 'NTC Computer Engineer (Level 7)',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Nepal IT Officer & Telecom Systems Reference Syllabus (Paper II)',
    sourcePath: COMP_TECH_PHASE2_PDF,
    en: {
      title: 'Compiler Optimization Phases, Static Analysis (SAST) & Memory-Safe Systems',
      question:
        'Outline the six classic phases of a compiler highlighting Intermediate Representation (SSA IR) optimizations, and explain how Static Application Security Testing (SAST) and memory-safe languages (Rust) prevent C/C++ buffer-overflow vulnerabilities in network daemons.',
      marksAllocation: '2.5 + 2.5 = 5 Marks',
      introduction:
        'High-performance telecom packet processors and billing engines expose vast attack surfaces when written in unsafe manual-memory languages without static verification.',
      sections: [
        {
          heading: '1. Compiler Pipeline & SSA IR Optimization',
          points: [
            'Front-end & Back-end: Lexical analysis (tokens) → Syntax parsing (AST) → Semantic type checking → Intermediate Code (Three-Address Code / Static Single Assignment SSA IR) → Target-independent optimizations (dead-code elimination, loop-invariant code motion, constant folding) → Target register allocation & machine code generation.',
          ],
        },
        {
          heading: '2. SAST Taint Tracking & Memory Safety (Rust)',
          points: [
            'SAST & taint analysis: Walks AST/Control-Flow/Data-Flow graphs in CI pipelines to flag untrusted user input reaching `strcpy`, SQL sinks, or null-dereferences before deployment.',
            'Compile-time ownership (Rust): Enforces borrow-checker lifetime rules statically so use-after-free, data races, and out-of-bounds buffer overflows fail at compile time with zero GC pause.',
          ],
        },
      ],
      conclusion:
        'Embedding CFG/taint SAST gates in CI and migrating performance-critical parsers to memory-safe languages removes entire classes of remote-code exploits.',
    },
    ne: {
      title: 'कम्पाइलर चरण, स्ट्याटिक कोड विश्लेषण (SAST) र मेमोरी–सुरक्षित सफ्टवेयर विकास',
      question:
        'कम्पाइलरका छ चरण र SSA मध्यवर्ती कोड (IR) अप्टिमाइजेसन व्याख्या गर्दै नेटवर्क सफ्टवेयरमा देखिने C/C++ बफर–ओभरफ्लो कमजोरी रोक्न SAST तथा Rust जस्ता मेमोरी–सुरक्षित भाषाहरूले कसरी मद्दत गर्दछन्, स्पष्ट पार्नुहोस् ।',
      marksAllocation: '२.५ + २.५ = ५ अङ्क',
      introduction:
        'उच्च गतिको नेटवर्क डिमन र बिलिङ इन्जिनहरूमा हुने मेमोरी त्रुटि (Buffer Overflow/Use-after-free) गम्भीर साइबर आक्रमणको मुख्य द्वार बन्ने गर्दछन् ।',
      sections: [
        {
          heading: '१. कम्पाइलरका छ चरण र अप्टिमाइजेसन',
          points: [
            'Lexical Analysis → Syntax (AST) → Semantic जाँच → Intermediate Representation (Three-Address/SSA IR) → Code Optimization (Dead-code हटाउने, Loop अप्टिमाइजेसन) → Register Allocation र Machine Code निर्माण ।',
          ],
        },
        {
          heading: '२. SAST विश्लेषण र मेमोरी सुरक्षा (Rust)',
          points: [
            'CI पाइपलाइनमा SAST ले AST/Data-Flow ग्राफ जाँचेर SQL Injection वा असुरक्षित मेमोरी पहुँच पहिले नै पत्ता लगाउँछ ।',
            'Rust को Ownership र Borrow-Checker ले कम्पाइल समयमै बफर–ओभरफ्लो, Use-after-free र Data Race रोकिदिन्छ (Garbage Collection बिना नै) ।',
          ],
        },
      ],
      conclusion:
        'CI मा SAST जाँच र संवेदनशील पार्सरमा मेमोरी–सुरक्षित भाषाको प्रयोगले जटिल सुरक्षा कमजोरी जरामै समाप्त पार्दछ ।',
    },
    rubric: [
      {
        en: 'Listed all 6 compiler phases and SSA/IR optimizations accurately.',
        ne: 'कम्पाइलरका छैठौँ चरण र IR अप्टिमाइजेसन क्रमबद्ध व्याख्या गरिएको ।',
      },
      {
        en: 'Explained SAST CFG/taint checking and Rust compile-time ownership/borrow memory safety.',
        ne: 'SAST डेटा–फ्लो जाँच र Rust को कम्पाइल–टाइम मेमोरी सुरक्षा स्पष्ट पारिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-517',
    paper: 'NTC Paper II: Computer Engineering',
    subject: 'IoT & Smart Infrastructure',
    postTarget: 'NTC Computer Engineer (Level 7)',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Nepal IT Officer & Telecom Systems Reference Syllabus (Paper II)',
    sourcePath: COMP_TECH_PHASE2_PDF,
    en: {
      title: 'LPWAN (NB-IoT vs LoRaWAN), Smart Utility Metering & Edge Security Hardening',
      question:
        'As Nepal Electricity Authority (NEA) and municipal utilities roll out smart meters and landslide sensors, compare licensed NB-IoT against unlicensed LoRaWAN for Nepal’s geography and outline key IoT device-to-cloud security controls.',
      marksAllocation: '2.5 + 2.5 = 5 Marks',
      introduction:
        'Smart meters, Himalayan glacial sensors, and agricultural probes demand multi-year battery life and deep indoor penetration rather than broadband megabits.',
      sections: [
        {
          heading: '1. NB-IoT vs LoRaWAN in Nepalese Deployments',
          points: [
            'NB-IoT (3GPP licensed spectrum): Runs cleanly inside existing 4G LTE guard-bands/in-band carriers across NTC towers with carrier-grade SLA, deep concrete basement penetration (164 dB MCL), and eSIM provisioning—ideal for dense urban smart meters.',
            'LoRaWAN (Sub-GHz unlicensed ISM): Enables low-cost private gateways in off-grid Himalayan river valleys or remote farms lacking cellular coverage, using Chirp Spread Spectrum for >10 km line-of-sight range at the cost of duty-cycle/interference limits.',
          ],
        },
        {
          heading: '2. End-to-End IoT Security Hardening',
          points: [
            'Enforce hardware Root-of-Trust/unique X.509 device certs (no default passwords), DTLS/MQTT over TLS 1.3 transport, signed OTA firmware updates with anti-rollback counters, and private APN/VPN isolation.',
          ],
        },
      ],
      conclusion:
        'Combining NTC’s licensed NB-IoT for urban utilities with LoRaWAN for remote ecological telemetry—secured via signed OTA and private APNs—powers resilient smart infrastructure.',
    },
    ne: {
      title: 'LPWAN (NB-IoT र LoRaWAN), स्मार्ट मिटरिङ र IoT सुरक्षा सुदृढीकरण',
      question:
        'विद्युत् स्मार्ट मिटर र पहिरो/हिमताल सेन्सर विस्तारका क्रममा नेपालको भूगोलमा इजाजतप्राप्त NB-IoT र खुला LoRaWAN प्रविधिको तुलना गर्दै उपकरणदेखि क्लाउडसम्मका मुख्य IoT सुरक्षा उपायहरू उल्लेख गर्नुहोस् ।',
      marksAllocation: '२.५ + २.५ = ५ अङ्क',
      introduction:
        'स्मार्ट मिटर र दुर्गम विपद् सेन्सरहरूलाई उच्च ब्यान्डविथभन्दा लामो ब्याट्री आयु, भित्री भवन कभरेज र कम लागतको LPWAN जडान आवश्यक पर्दछ ।',
      sections: [
        {
          heading: '१. नेपालमा NB-IoT र LoRaWAN को तुलना',
          points: [
            'NB-IoT: भएकै ४जी LTE टावर र इजाजतप्राप्त स्पेक्ट्रममा चल्ने भएकाले सहरका स्मार्ट मिटरका लागि उच्च SLA र गहिरो कभरेज (१६४ dB MCL) दिन्छ ।',
            'LoRaWAN: मोबाइल टावर नपुगेका दुर्गम हिमाली उपत्यका र कृषि क्षेत्रमा निजी गेटवेमार्फत सस्तो र लामो दूरी (>१० किमी) सेन्सर नेटवर्क बनाउन उपयुक्त हुन्छ ।',
          ],
        },
        {
          heading: '२. IoT उपकरण र नेटवर्क सुरक्षा उपाय',
          points: [
            'प्रत्येक सेन्सरमा विशिष्ट X.509 प्रमाणपत्र (डिफल्ट पासवर्ड निषेध), MQTT/DTLS इन्क्रिप्सन, डिजिटल हस्ताक्षरित सुरक्षित OTA फर्मवेयर अपडेट र निजी APN/VPN आइसोलेसन लागू गर्नुपर्दछ ।',
          ],
        },
      ],
      conclusion:
        'सहरमा NB-IoT र दुर्गममा LoRaWAN को सन्तुलित प्रयोगसँगै सुरक्षित OTA र निजी APN ले राष्ट्रिय स्मार्ट पूर्वाधार भरपर्दो बनाउँछ ।',
    },
    rubric: [
      {
        en: 'Contrasted NB-IoT licensed LTE tower/SLA indoor penetration vs LoRaWAN off-grid unlicensed ISM gateways.',
        ne: 'NB-IoT (इजाजतप्राप्त/LTE/SLA) र LoRaWAN (दुर्गम निजी गेटवे/ISM) बीच सही तुलना गरिएको ।',
      },
      {
        en: 'Specified unique certs/no default creds, DTLS/TLS, signed OTA anti-rollback, and private APN.',
        ne: 'विशिष्ट प्रमाणपत्र, TLS/DTLS, हस्ताक्षरित OTA र निजी APN सुरक्षा उल्लेख गरिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-518',
    paper: 'NTC Paper II: Computer Engineering',
    subject: 'Site Reliability & Disaster Recovery',
    postTarget: 'NTC Computer Engineer (Level 7)',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Nepal IT Officer & Telecom Systems Reference Syllabus (Paper II)',
    sourcePath: COMP_TECH_PHASE2_PDF,
    en: {
      title: 'Geo-Redundant Disaster Recovery (RTO/RPO) & Site Reliability Engineering (SRE)',
      question:
        'In a seismically active country like Nepal, keeping core telecom billing and national citizen databases solely in Kathmandu Valley creates existential risk. Architect an Active-Active Geo-Redundant Disaster Recovery setup defining Tiered RTO/RPO targets alongside SRE Error Budgets and Chaos Game-Days.',
      marksAllocation: '5 + 5 = 10 Marks',
      introduction:
        'The 2015 earthquake underscored why critical national IT systems—such as telecom OCS, HLR/UDM, and GIDC—must survive a full regional seismic or power disaster cleanly.',
      sections: [
        {
          heading: '1. Tiered Geo-Redundant DR Architecture (Kathmandu + Hetauda/Butwal/Kohalpur)',
          points: [
            'Seismically separated zones: Pair primary Kathmandu Valley Tier-3+ data centers with physically isolated cross-fault DR sites (e.g., Hetauda GIDC DR / Kohalpur / Pokhara) over diverse DWDM fiber rings.',
            'Tiered RTO/RPO matching: Tier-0 Real-time Signaling/OCS Wallet runs Active-Active synchronous/quorum replication across sites (RPO = 0 sec, RTO < 30 sec via BGP/GSLB failover); Tier-1 Self-Care/ERP runs Warm-Standby async CDC replication (RPO < 5 min, RTO < 15 min); Tier-2 Cold archival backups use immutable air-gapped WORM object storage (preventing ransomware encryption of backups).',
          ],
        },
        {
          heading: '2. SRE Practices: SLIs/SLOs, Error Budgets & Chaos Testing',
          points: [
            'Error Budgets & Blameless Postmortems: Define explicit SLOs (e.g., 99.99% successful recharge API latency <250 ms); if feature releases burn the monthly 0.01% Error Budget, freeze feature deploys and prioritize reliability hardening.',
            'Quarterly DR Failover & Chaos Game-Days: Automate Infrastructure-as-Code (Terraform/Ansible) cutover runbooks and execute live quarterly traffic-drain drills (without waiting for real earthquakes) to expose stale DNS TTLs, split-brain bugs, or expired DR certificates.',
          ],
        },
      ],
      conclusion:
        'Tested multi-region Active-Active/immutable DR paired with disciplined SRE Error Budgets guarantees uninterrupted national digital resilience.',
    },
    ne: {
      title: 'भूकम्प–प्रतिरोधी भू–विविध विपद् पुनरुत्थान (RTO/RPO) र साइट रिलायबिलिटी इन्जिनियरिङ (SRE)',
      question:
        'भूकम्पीय जोखिमयुक्त नेपालमा टेलिकम बिलिङ तथा राष्ट्रिय डेटाबेस काठमाडौँमा मात्र राख्नु उच्च जोखिमपूर्ण छ । स्तरीकृत RTO/RPO लक्ष्यसहितको Active-Active भू–विविध विपद् पुनरुत्थान (DR) संरचना र SRE Error Budget/DR अभ्यास डिजाइन प्रस्तुत गर्नुहोस् ।',
      marksAllocation: '५ + ५ = १० अङ्क',
      introduction:
        '२०७२ को भूकम्पले राष्ट्रिय सूचना प्रणाली र दूरसञ्चार कोर डेटा सेन्टरहरू फरक भौगोलिक तथा भूकम्पीय क्षेत्रमा वितरित हुनुपर्ने अपरिहार्यता प्रमाणित गरेको छ ।',
      sections: [
        {
          heading: '१. भू–विविध विपद् पुनरुत्थान (DR) संरचना र RTO/RPO',
          points: [
            'फरक भौगोलिक क्षेत्र: काठमाडौँको मुख्य डेटा सेन्टरसँग हेटौँडा, कोहलपुर वा पोखराजस्ता फरक क्षेत्रको DR केन्द्रलाई वैकल्पिक DWDM फाइबर मार्गबाट जोड्ने ।',
            'स्तरीकृत RTO/RPO: Tier-0 (बिलिङ/सिग्नलिङ) मा Active-Active सिन्क्रोनस रेप्लिकेसन (RPO = ०, RTO < ३० सेकेन्ड); Tier-1 (ERP/सेल्फ–केयर) मा Warm-Standby (RPO < ५ मिनेट); र र्‍यानसमवेयरबाट जोगाउन अपरिवर्तनीय (Immutable/Air-gapped) ब्याकअप राख्ने ।',
          ],
        },
        {
          heading: '२. SRE अभ्यास: Error Budget र नियमित DR ड्रिल',
          points: [
            'SLO र Error Budget: जस्तै ९९.९९% उपलब्धता SLO तोकी मासिक Error Budget सकिएमा नयाँ फिचर रोकी प्रणाली स्थिरतामा केन्द्रित हुने र दोषरहित पोस्टमार्टम (Blameless Postmortem) गर्ने ।',
            'त्रैमासिक लाइव DR स्विचओभर अभ्यास: प्रकोप नकुरीकनै प्रत्येक त्रैमासिकमा स्वचालित Terraform/Ansible स्क्रिप्टबाट ट्राफिक DR साइटमा सार्ने अभ्यास गरी Split-Brain वा DNS त्रुटि पत्ता लगाउने ।',
          ],
        },
      ],
      conclusion:
        'अपरिवर्तनीय ब्याकअप, नियमित प्रत्यक्ष DR ड्रिल र SRE अनुशासनले प्रकोपका बेला पनि राष्ट्रिय दूरसञ्चार सेवा जीवन्त राख्दछ ।',
    },
    rubric: [
      {
        en: 'Defined cross-fault regional sites, tiered RPO=0/RTO<30s Active-Active vs Warm-Standby, and immutable backups.',
        ne: 'फरक भूकम्पीय क्षेत्र, स्तरीकृत RTO/RPO र Immutable ब्याकअप संरचना स्पष्ट पारिएको ।',
      },
      {
        en: 'Applied SRE SLOs, Error Budget release freeze, blameless postmortems, and quarterly live failover drills.',
        ne: 'SLO, Error Budget र त्रैमासिक प्रत्यक्ष DR अभ्यास समेटिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-519',
    paper: 'NTC Paper II: Computer Engineering',
    subject: 'Data Science & Telecom MLOps',
    postTarget: 'NTC Computer Engineer (Level 7)',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Nepal IT Officer & Telecom Systems Reference Syllabus (Paper II)',
    sourcePath: COMP_TECH_PHASE2_PDF,
    en: {
      title: 'Telecom MLOps Architecture: Customer Churn & SIM-Box Fraud Prediction',
      question:
        'Design an end-to-end MLOps pipeline for Nepal Telecom to predict prepaid subscriber churn and detect grey-route SIM-box call bypass in real time, addressing feature drift, class imbalance, and subscriber privacy.',
      marksAllocation: '3 + 2 = 5 Marks',
      introduction:
        'Traditional telecom ML models built on laptop notebooks decay rapidly in production when tariff plans change or SIM-box fraudsters alter calling patterns.',
      sections: [
        {
          heading: '1. End-to-End Streaming Feature & Training Pipeline',
          points: [
            'Real-time Feature Store: Stream anonymized CDR/recharge aggregates through Kafka + Flink into a shared Feature Store (Feast/Redis) ensuring identical online/offline features (e.g., 7-day recharge drop, high unique outbound-callee ratio with zero mobility for SIM-boxes).',
            'Handling imbalance & MLOps CI/CD: Use XGBoost/LightGBM with SMOTE/focal loss or PR-AUC tuning for rare (<1%) fraud detection; version datasets/models in MLflow, serve via fast REST/gRPC containers, and alert on PSI/KL-divergence data drift.',
          ],
        },
        {
          heading: '2. Privacy & Human-in-the-Loop Governance',
          points: [
            'Hash MSISDNs before training, audit false positives before suspending suspected fraud SIMs so legitimate call-center numbers are never wrongfully disconnected.',
          ],
        },
      ],
      conclusion:
        'Shared online/offline Feature Stores, drift monitoring, and hashed-MSISDN governance turn telecom ML into reliable revenue protection.',
    },
    ne: {
      title: 'टेलिकम MLOps संरचना: ग्राहक पलायन (Churn) र SIM-Box ठगी पहिचान प्रणाली',
      question:
        'नेपाल टेलिकमका प्रिपेड ग्राहकको पलायन (Churn) पूर्वानुमान र अवैध SIM-Box कल बाइपास वास्तविक समयमा पत्ता लगाउन MLOps पाइपलाइन डिजाइन गर्नुहोस्—फिचर ड्रिफ्ट, असन्तुलित डेटा (Class Imbalance) र गोपनीयता सुरक्षा समेत समेट्नुहोस् ।',
      marksAllocation: '३ + २ = ५ अङ्क',
      introduction:
        'नोटबुकमा मात्र तालिम दिइएका मेसिन लर्निङ मोडेलहरू ट्यारिफ योजना बदलिँदा वा ठगहरूले व्यवहार फेर्दा छिट्टै असफल हुने हुँदा स्वचालित MLOps आवश्यक पर्दछ ।',
      sections: [
        {
          heading: '१. स्ट्रिमिङ फिचर स्टोर र MLOps पाइपलाइन',
          points: [
            'Kafka + Flink र Feature Store: अनामिकृत CDR बाट वास्तविक–समय फिचर (जस्तै टावर नबदलिई असामान्य आउटगोइङ कल अनुपात) निकाली Feature Store मा राख्ने ताकि तालिम र प्रडक्सन फिचर समान रहून् ।',
            'असन्तुलित डेटा र ड्रिफ्ट निगरानी: न्यून (<१%) ठगी डेटाका लागि PR-AUC र Class-weighted XGBoost प्रयोग गर्ने, MLflow मा मोडेल भर्सन राखी डेटा ड्रिफ्ट (PSI) देखिए स्वतः पुनःतालिम ट्रिगर गर्ने ।',
          ],
        },
        {
          heading: '२. गोपनीयता र मानवीय प्रमाणीकरण',
          points: [
            'तालिमअगावै MSISDN ह्यास गर्ने र शङ्कास्पद SIM-Box बन्द गर्नुअघि वैध ग्राहक नपरून् भनी मानवीय समीक्षा (Human-in-the-loop) राख्ने ।',
          ],
        },
      ],
      conclusion:
        'एकीकृत Feature Store, डेटा ड्रिफ्ट अनुगमन र गोपनीयता ह्यासिंगले टेलिकमको राजस्व चुहावट रोक्न र ग्राहक टिकाउन मद्दत गर्दछ ।',
    },
    rubric: [
      {
        en: 'Included Kafka/Feature Store online-offline parity, PR-AUC/class-imbalance handling, and drift alerts.',
        ne: 'Feature Store, असन्तुलित डेटा (PR-AUC) र डेटा ड्रिफ्ट अनुगमन स्पष्ट पारिएको ।',
      },
      {
        en: 'Addressed hashed MSISDN subscriber privacy and human-in-the-loop review before SIM disconnection.',
        ne: 'MSISDN ह्यास गोपनीयता र सिम बन्दपूर्व मानवीय समीक्षा समेटिएको ।',
      },
    ],
  },
];
