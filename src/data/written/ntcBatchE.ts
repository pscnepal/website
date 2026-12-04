import { ntcWQ } from './writtenFactory';
import type { WrittenQuestion } from './types';

const NTC_PDF =
  'https://psc.gov.np/site_uploads/course/20231110070338654dd5cad73731.pdf';
const ETA_PDF =
  'https://giwmscdnone.gov.np/media/pdf_upload/15.%20%E0%A4%B5%E0%A4%BF%E0%A4%A6%E0%A5%8D%E0%A4%AF%E0%A5%81%E0%A4%A4%E0%A5%80%E0%A4%AF%20(%E0%A4%87%E0%A4%B2%E0%A5%87%E0%A4%95%E0%A5%8D%E0%A4%9F%E0%A5%8D%E0%A4%B0%E0%A5%8B%E0%A4%A8%E0%A4%BF%E0%A4%95)%20%E0%A4%95%E0%A4%BE%E0%A4%B0%E0%A5%8B%E0%A4%AC%E0%A4%BE%E0%A4%B0%20%E0%A4%90%E0%A4%A8%2C%20%E0%A5%A8%E0%A5%A6%E0%A5%AC%E0%A5%A9_jkxllj0.pdf';

export const NTC_BATCH_E_QUESTIONS: WrittenQuestion[] = [
  ntcWQ({
    id: 'PSC-WR-5111',
    subject: 'Mobile Transport Protocols',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Transport & Wireless Mobility',
    sourcePath: NTC_PDF,
    en: {
      title: 'Multipath TCP (MP-TCP), QUIC Connection Migration & 0-RTT Replay Defense Across Cellular/Wi-Fi',
      question:
        'Users walking out of home FTTH Wi-Fi onto NTC 4G/5G experience dropped banking apps and frozen streams because classic TCP binds sockets rigidly to a 4-tuple IP/port. Contrast MP-TCP, QUIC Connection Migration, and 0-RTT replay defenses.',
      introduction:
        'Decoupling transport sessions from volatile IP addresses enables seamless vertical handovers between Wi-Fi and cellular networks.',
      sections: [
        [
          '1. QUIC Connection IDs (CID) vs MP-TCP Subflows',
          'Standard TCP drops whenever a handset changes IP from Wi-Fi to 4G. **QUIC (RFC 9000)** identifies sessions by an opaque cryptographic **Connection ID (CID)** independent of source IP/port—migrating streams instantaneously on path switch and rotating fresh CIDs to prevent passive carrier tracking. **MP-TCP / MP-QUIC** goes further by striping/aggregating simultaneous subflows across **both Wi-Fi + 5G** (used in 3GPP ATSSS) for hitless reliability.',
        ],
        [
          '2. QUIC 0-RTT Early Data Replay Vulnerability & Guardrails',
          'To slash reconnect handshakes to zero RTT, QUIC caches session PSK tickets sending encrypted **0-RTT Early Data** alongside `Initial` packets—yet lacks anti-replay immunity if network attackers duplicate frames. Servers must restrict 0-RTT strictly to **idempotent `GET` lookups** (never payment POSTs) using single-use ticket caches and tight strike registers.',
        ],
      ],
      conclusion:
        'Connection-ID migration, dual-path MP-QUIC/ATSSS, and idempotent-only 0-RTT policies deliver unbroken roaming without replay exploits.',
    },
    ne: {
      title: 'MP-TCP, QUIC कनेक्सन माइग्रेसन र 0-RTT रिप्ले सुरक्षा (Wi-Fi बाट 4G/5G स्विच)',
      question:
        'मोबाइल प्रयोगकर्ता घरको Wi-Fi बाट निस्किएर 4G/5G मा सर्दा IP फेरिनाले पुरानो TCP सेसन टुट्छ । MP-TCP, QUIC Connection Migration र 0-RTT रिप्ले सुरक्षा स्पष्ट पार्नुहोस् ।',
      introduction:
        'नेटवर्क परिवर्तन हुँदासमेत सेसन नटुट्ने बनाउन IP ठेगानाबाट यातायात पहिचान अलग गर्नु आधुनिक प्रोटोकलको उपलब्धि हो ।',
      sections: [
        [
          '१. QUIC Connection ID (CID) र MP-TCP सबफ्लो',
          '**QUIC** ले ४–टपल IP को सट्टा क्रिप्टोग्राफिक **Connection ID** बाट सेसन चिन्ने हुँदा Wi-Fi बाट 5G मा सर्दा कल/स्ट्रिम तुरुन्तै निरन्तर हुन्छ । **MP-TCP / MP-QUIC (ATSSS)** ले त एकैसाथ दुवै लिङ्कबाट डेटा पठाई गति र विश्वसनीयता दिन्छ ।',
        ],
        [
          '२. QUIC 0-RTT रिप्ले जोखिम र समाधान',
          'शून्य–RTT सुरुवाती डेटामा आक्रमणकारीले प्याकेट दोहोर्‍याउन (Replay) सक्ने हुँदा 0-RTT केवल **idempotent `GET` अनुरोध** मा मात्र सीमित राखी भुक्तानी/परिवर्तन कार्यमा १–RTT कुर्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'CID माइग्रेसन, MP-QUIC र सुरक्षित 0-RTT नियमले मोबाइल र वाइफाइबीच अवरोधरहित अनुभव दिन्छन् ।',
    },
    rubric: [
      ['Explained QUIC Connection-ID roaming independence and MP-TCP/MP-QUIC dual-path ATSSS.', 'QUIC Connection-ID माइग्रेसन र MP-TCP/ATSSS दोहोरो मार्ग स्पष्ट पारिएको ।'],
      ['Restricted 0-RTT early data strictly to idempotent GET actions with anti-replay checks.', '0-RTT लाई idempotent कार्यमा सीमित राख्ने रिप्ले सुरक्षा लेखिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5112',
    subject: 'Carrier Enterprise WAN Architecture',
    marks: 10,
    sourceTitle: 'NTC Level 7 Syllabus — Carrier MPLS & Enterprise VPNs',
    sourcePath: NTC_PDF,
    en: {
      title: 'Carrier MPLS L3VPN (MP-BGP VRF) vs L2VPN (EVPN-VPWS / VPLS) for Nepalese Banks & Ministries',
      question:
        'Commercial banks and government offices across all 77 districts lease dedicated WAN circuits from Nepal Telecom. Contrast Carrier MPLS L3VPN against modern EVPN-VPWS/VPLS L2VPN architectures across scalability, customer routing control, and broadcast containment.',
      introduction:
        'Enterprise leased-line reliability underpins real-time banking RTGS, clearinghouses, and integrated treasury networks across Nepal.',
      sections: [
        [
          '1. MPLS L3VPN Architecture: VRFs, Route Distinguishers & MP-BGP',
          'In **MPLS L3VPN (RFC 4364)**, customer CE routers peer via BGP/OSPF directly with provider PE routers. Each enterprise receives an isolated **VRF (Virtual Routing and Forwarding)** table on PE nodes. Overlapping private RFC 1918 customer subnets (`10.0.0.0/8`) are disambiguated using 64-bit **Route Distinguishers (RD)** into unique **VPNv4/VPNv6 routes** distributed across the MPLS core via **MP-BGP**, while **Route Targets (RT)** control selective extranet/hub-and-spoke import/export.',
        ],
        [
          '2. Traditional L2VPN (VPLS) vs Modern EVPN-MPLS / EVPN-VPWS',
          'Legacy **VPLS** floods unknown unicast/ARP frames over full-mesh pseudowires—suffering MAC explosion and split-horizon loops. **EVPN (RFC 7432)** moves MAC/IP learning out of the data plane into the **MP-BGP EVPN control plane**, enabling **All-Active Multi-Homing** (active-active dual CPE links without STP blocking), ARP suppression, and ultra-lean **EVPN-VPWS** point-to-point banking backhauls.',
        ],
        [
          '3. Trade-Off Comparison for Banking & Government Tenants',
          '**L3VPN** scales effortlessly across 500+ bank branches because NTC handles WAN routing and blocks L2 broadcast storms completely. **EVPN L2VPN** fits data-center interconnect or ministries insisting on owning internal routing tables, L2 firewall clustering, or non-IP SCADA frames.',
        ],
        [
          '4. End-to-End Encryption Overlay Mandate',
          'Because MPLS labels encapsulate cleartext payloads by default, Nepal Rastra Bank / financial tenants must layer **IPsec or MACsec encryption** between branch CE devices alongside NTC MPLS QoS guarantees.',
        ],
      ],
      conclusion:
        'VRF-isolated MPLS L3VPN simplifies 77-district branch scaling while control-plane EVPN replaces legacy VPLS with active-active resilience.',
    },
    ne: {
      title: 'बैङ्क र सरकारी सञ्जालका लागि MPLS L3VPN (MP-BGP VRF) बनाम EVPN-VPWS/VPLS L2VPN',
      question:
        'नेपाल टेलिकमले ७७ ओटै जिल्लाका बैङ्क र मन्त्रालयलाई भाडाको WAN लाइन (Leased Line) दिँदा MPLS L3VPN र आधुनिक EVPN L2VPN प्रविधिबीच मापनयोग्यता र नियन्त्रणका आधारमा तुलना गर्नुहोस् ।',
      introduction:
        'देशभरका बैङ्किङ तथा सरकारी प्रणालीको सुरक्षा र स्थिरता टेलिकमको MPLS VPN इन्जिनियरिङमा टिकेको हुन्छ ।',
      sections: [
        [
          '१. MPLS L3VPN: VRF, Route Distinguisher (RD) र MP-BGP',
          '**L3VPN** मा प्रत्येक ग्राहकका लागि PE राउटरमा अलग **VRF** तालिका राखिन्छ; दोहोरिने प्राइभेट IP छुट्ट्याउन **RD** र नीति नियन्त्रण गर्न **RT** सहित **MP-BGP** मार्फत मार्ग साटासाट गरिन्छ ।',
        ],
        [
          '२. पुरानो VPLS बनाम आधुनिक EVPN-MPLS / VPWS',
          'पुरानो VPLS ले अननोन युनिकास्ट/ARP फ्लड गरी MAC भार बढाउँथ्यो; **EVPN** ले MAC/IP सिकाइलाई **MP-BGP कन्ट्रोल प्लेन** मा सारेर **All-Active Multi-Homing** र ARP दमन प्रदान गर्दछ ।',
        ],
        [
          '३. बैङ्क र सरकारी कार्यालयमा छनोट आधार',
          '५००+ शाखा भएको बैङ्कमा ब्रोडकास्ट स्टर्म रोक्न र सरल व्यवस्थापनका लागि **L3VPN** श्रेष्ठ हुन्छ; आफ्नै राउटिङ वा डाटा सेन्टर क्लस्टरिङ चाहने निकायमा **EVPN L2VPN** रोजिन्छ ।',
        ],
        [
          '४. MPLS माथि अनिवार्य इन्क्रिप्सन',
          'MPLS ले स्वचालित इन्क्रिप्सन नदिने हुँदा वित्तीय कारोबारमा शाखाहरूबीच **IPsec वा MACsec** थपिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'शाखा विस्तारका लागि VRF-आधारित L3VPN र सक्रिय–सक्रिय L2 जडानका लागि EVPN आधुनिक टेलिकम मानक हुन् ।',
    },
    rubric: [
      ['Detailed PE VRF isolation, RD disambiguation, and RT import/export over MP-BGP L3VPN.', 'L3VPN मा VRF, RD, RT र MP-BGP कार्यप्रणाली सटीक लेखिएको ।'],
      ['Contrasted VPLS flooding limits with EVPN control-plane MAC learning and dual-homing + IPsec.', 'VPLS को सीमा र EVPN सक्रिय मल्टी–होमिङ र IPsec सुरक्षा समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5113',
    subject: 'Private 5G & Enterprise Slices',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — 5G Enterprise & Edge Networks',
    sourcePath: NTC_PDF,
    en: {
      title: 'Private 5G Networks (SNPN vs PNI-NPN), Local Breakout UPF & URLLC Industrial Guarantees',
      question:
        'Major Nepalese hydropower dams, smart airports, and manufacturing hubs seek dedicated ultra-reliable 5G networks keeping telemetry traffic locally on-site. Contrast Standalone Non-Public Networks (SNPN) vs Public-Integrated NPNs (PNI-NPN).',
      introduction:
        'Private 5G merges deterministic indoor wireless performance with strict on-premise data sovereignty.',
      sections: [
        [
          '1. Deployment Topologies: SNPN vs PNI-NPN (Local Breakout UPF)',
          'A **Standalone Non-Public Network (SNPN)** runs completely isolated RAN + local mini-5GC + private SIMs inside a remote hydropower dam—operating autonomously even if fiber backhaul to Kathmandu cuts. Conversely, a **PNI-NPN** (Public Network Integrated NPN) leverages Nepal Telecom’s public RAN/5GC slice (`S-NSSAI` + Closed Access Group) while deploying an on-site **Local Breakout UPF** via UL-CL so sensitive CCTV/SCADA traffic exits locally without looping to central core.',
        ],
        [
          '2. Deterministic URLLC Guarantees',
          'Guaranteeing sub-5 ms mission-critical robotic/grid protection relies on **5G URLLC**: shorter mini-slot TDD intervals (2–7 symbols), 30/60 kHz subcarrier spacing, grant-free configured scheduling, and redundant Packet Duplication across dual gNodeBs.',
        ],
      ],
      conclusion:
        'SNPN fits air-gapped remote mega-projects whereas PNI-NPN with on-site Local Breakout UPF lets NTC monetize sovereign enterprise 5G slices.',
    },
    ne: {
      title: 'प्राइभेट 5G नेटवर्क (SNPN बनाम PNI-NPN), स्थानीय ब्रेकआउट UPF र URLLC सुनिश्चितता',
      question:
        'नेपालका ठूला जलविद्युत् आयोजना, विमानस्थल र उद्योगहरूले डेटा बाहिर नजाने समर्पित 5G चाहन्छन् । SNPN र PNI-NPN बीच भेद र स्थानीय UPF को भूमिका स्पष्ट पार्नुहोस् ।',
      introduction:
        'प्राइभेट 5G ले औद्योगिक स्तरको निश्चित वायरलेस गति र स्थानीय डेटा सम्प्रभुता दुवै प्रदान गर्दछ ।',
      sections: [
        [
          '१. SNPN बनाम PNI-NPN र अन–साइट लोकल UPF',
          '**SNPN** पूर्णतः स्वायत्त स्थानीय RAN+5GC हो जुन काठमाडौँको फाइबर काटिए पनि जलविद्युत् स्थलमै चल्छ । **PNI-NPN** ले टेलिकमकै नेटवर्क स्लाइस प्रयोग गर्दै कारखानामै **Local Breakout UPF** राखेर संवेदनशील SCADA ट्राफिक स्थानीय रूपमै राख्छ ।',
        ],
        [
          '२. अति–विश्वसनीय न्यून लेटेन्सी (URLLC)',
          'मिनी–स्लट तालिका, फराकिलो सबक्यारियर र दोहोरो प्याकेट डुप्लिकेसनले ५ मिलिसेकेन्डमुनिको निश्चित प्रतिक्रिया दिन्छ ।',
        ],
      ],
      conclusion:
        'दुर्गम एकान्त परियोजनामा SNPN र सहरी उद्योगमा स्थानीय UPF सहितको PNI-NPN 5G मोडेल उपयुक्त हुन्छन् ।',
    },
    rubric: [
      ['Contrasted air-gapped SNPN independence against PNI-NPN public slice with local UPF.', 'SNPN र स्थानीय ब्रेकआउट UPF सहितको PNI-NPN तुलना गरिएको ।'],
      ['Identified mini-slots, wider SCS, and packet duplication enabling <5ms URLLC.', 'मिनी–स्लट र प्याकेट डुप्लिकेसनद्वारा URLLC प्राप्ति लेखिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5114',
    subject: 'Microservices Networking & Service Mesh',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Cloud-Native Platforms',
    sourcePath: NTC_PDF,
    en: {
      title: 'Service Mesh Trade-Offs: Envoy Sidecar Overhead vs Istio Ambient Mesh (ztunnel/Waypoint)',
      question:
        'Deploying Envoy sidecar proxies inside 2,000 telecom BSS pods consumes hundreds of CPU cores, inflates tail latency, and complicates pod startups. Explain why Ambient Mesh replaces per-pod sidecars without losing mTLS or L7 routing.',
      introduction:
        'While Service Meshes automate mTLS and canary splits, traditional sidecar injection imposes steep resource and upgrade taxes at telco scale.',
      sections: [
        [
          '1. Sidecar Proxy Overhead vs Istio Ambient Split Architecture',
          'Each traditional Envoy sidecar parses L7 TCP/HTTP separately per pod, duplicating memory buffers and tripping init race conditions. **Istio Ambient Mesh** splits L4 and L7 cleanly: a lightweight shared **per-node Rust `ztunnel` DaemonSet** handles zero-trust **mTLS SPIFFE identity, L4 telemetry, and TCP policy** transparently at minimal memory cost—forwarding traffic to optional shared **Envoy Waypoint Proxies** only for namespaces needing L7 retries, header routing, or HTTP canary splits.',
        ],
        [
          '2. Operational Wins: Pod Lifecycle & Resource Savings',
          'Removing per-pod sidecars cuts mesh RAM/CPU overhead by **50–80%**, eliminates sidecar-restart disruption during zero-day Envoy CVEs, and lets application pods boot and terminate cleanly without race bugs.',
        ],
      ],
      conclusion:
        'Separating node-level `ztunnel` mTLS from optional L7 Waypoint proxies delivers full Zero-Trust mesh governance at a fraction of sidecar overhead.',
    },
    ne: {
      title: 'सर्भिस मेस तुलना: Envoy साइडकार भार बनाम Istio Ambient Mesh (ztunnel/Waypoint)',
      question:
        '२,००० टेलिकम पडमा अलग–अलग Envoy साइडकार राख्दा CPU/RAM खपत र लेटेन्सी अत्यधिक बढेको छ । Ambient Mesh ले mTLS नगुमाई कसरी यो भार घटाउँछ ?',
      introduction:
        'आधुनिक साइडकार–रहित सर्भिस मेसले सुरक्षा (L4 mTLS) र जटिल नियम (L7 राउटिङ) लाई अलग तहमा बाँडेर दक्षता बढाउँछ ।',
      sections: [
        [
          '१. साइडकार भार बनाम Ambient Mesh को विभाजन',
          '**Ambient Mesh** मा प्रत्येक पडमा प्रोक्सी नराखी प्रत्येक नोडमा एउटै हल्का Rust **`ztunnel`** राखी **mTLS र L4 सुरक्षा** दिइन्छ र HTTP/क्यानरी नियम चाहिने सेवामा मात्र साझा **Waypoint Proxy** जोडिन्छ ।',
        ],
        [
          '२. स्रोत बचत र शून्य–डाउनटाइम अपग्रेड',
          'साइडकार हटाउँदा मेमोरी/CPU खर्च **५०–८०% घट्छ**, पड सुरु हुने झन्झट हट्छ र भेद्यता (CVE) आउँदा पड रिस्टार्ट नगरी नोड प्रोक्सी अपडेट हुन्छ ।',
        ],
      ],
      conclusion:
        '`ztunnel` र साझा Waypoint को प्रयोगले टेलिकम क्लस्टरमा कम खर्चिलो र सरल जिरो–ट्रस्ट मेस उपलब्ध गराउँछ ।',
    },
    rubric: [
      ['Contrasted per-pod Envoy sidecar CPU/RAM bloat with node-level ztunnel + L7 Waypoint split.', 'साइडकार भार र Ambient ztunnel/Waypoint विभाजन स्पष्ट पारिएको ।'],
      ['Quantified 50-80% overhead drop and non-disruptive CVE upgrades without pod restarts.', 'स्रोत बचत र पड रिस्टार्टबिना अपग्रेड फाइदा उल्लेख गरिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5115',
    subject: 'Real-Time Telco Linux & Cloud Virtualization',
    marks: 10,
    sourceTitle: 'NTC Level 7 Syllabus — OS Real-Time Tuning & Open RAN vDU',
    sourcePath: NTC_PDF,
    en: {
      title: 'Deterministic Linux Tuning for 5G Open RAN vDU Servers: `PREEMPT_RT`, HugePages & `isolcpus`',
      question:
        'Virtualizing 5G Distributed Units (vDU) on COTS Linux servers fails strict 1 ms TTI radio deadlines whenever random kernel scheduling jitter, TLB page walks, or timer interrupts preempt PHY baseband threads. Design a deterministic Telco Linux profile.',
      introduction:
        'General-purpose Linux optimizes average throughput, whereas 5G PHY/FEC processing demands hard microsecond-level worst-case latency determinism.',
      sections: [
        [
          '1. `PREEMPT_RT` Real-Time Kernel & Tickless Isolation (`isolcpus` / `nohz_full`)',
          'Apply the **`PREEMPT_RT`** kernel patch converting spinlocks into preemptible sleeping mutexes and threaded interrupt handlers so high-priority `SCHED_FIFO` baseband workers preempt kernel tasks safely. Dedicate isolated vDU cores using boot args **`isolcpus=managed_irq,domain`**, **`nohz_full`** (suppressing 1000 Hz scheduler ticks on single-task PHY cores), and **`rcu_nocbs`** offloading RCU callbacks strictly onto housekeeping CPU 0–1.',
        ],
        [
          '2. 1GB/2MB HugePages & Eliminating TLB Misses / Swap Stalls',
          'Disable Linux memory swap completely (`vm.swappiness=0`, `swapoff`) and pre-allocate static **1 GB HugePages** at boot for DPDK ring buffers and baseband DMA memory—slashing TLB misses during massive MIMO FFT processing by orders of magnitude while preventing THP compaction stalls.',
        ],
        [
          '3. Hardware IRQ Affinity, BIOS C-States & Turbo Determinism',
          'Disable deep CPU sleep **C-states** (`intel_idle.max_cstate=0`), disable frequency scaling jitter (**`performance` governor**), steer non-vDU hardware interrupts away from PHY cores via `irqbalance --ban`, and offload LDPC FEC tasks onto PCIe **eASIC/FPGA look-aside accelerators**.',
        ],
        [
          '4. Kubernetes Node Tuning Operator &PTP Verification',
          'Enforce these sysctls cleanly via declarative **Node Tuning Profiles** and measure continuous `cyclictest` max wakeup latency under `<15 µs`.',
        ],
      ],
      conclusion:
        'Combining `PREEMPT_RT`, tickless `isolcpus`, static 1 GB HugePages, and disabled C-states converts commodity x86/ARM blades into carrier-grade 5G vDU engines.',
    },
    ne: {
      title: '5G Open RAN vDU का लागि डिटरमिनिस्टिक लिनक्स ट्युनिङ: `PREEMPT_RT`, HugePages र `isolcpus`',
      question:
        'सामान्य लिनक्स सर्भरमा 5G vDU चलाउँदा कर्नेल अवरोध, TLB मिस र टाइमर जिटरले १ मिलिसेकेन्ड रेडियो सीमा नाघेर कल काटिन्छ । उच्च–निश्चितता लिनक्स प्रोफाइल डिजाइन गर्नुहोस् ।',
      introduction:
        'सामान्य सर्भर औसत गतिको पछि लाग्छन्, तर 5G बेसव्यान्ड प्रशोधनमा एक माइक्रोसेकेन्डको ढिलाइ पनि अस्वीकार्य हुन्छ ।',
      sections: [
        [
          '१. `PREEMPT_RT`, `isolcpus` र टिकलेस (`nohz_full`) अलगाव',
          '**`PREEMPT_RT`** कर्नेलले स्पिनलक र इन्टरप्टलाई प्रिएम्प्टेबल बनाई `SCHED_FIFO` रेडियो थ्रेडलाई प्राथमिकता दिन्छ । बुटमै **`isolcpus`, `nohz_full` र `rcu_nocbs`** सेट गरी टाइमर टिक र RCU काम केवल हाउसकिपिङ कोरमा सीमित राखिन्छ ।',
        ],
        [
          '२. १ GB HugePages र स्वाप (Swap) निषेध',
          'मेमोरी स्वाप पूर्ण बन्द गरी **१ GB स्ट्याटिक HugePages** विनियोजन गर्दा DPDK र MIMO गणितमा TLB मिस र मेमोरी कम्प्याक्सन पज समाप्त हुन्छ ।',
        ],
        [
          '३. C-States बन्द, IRQ पिनिङ र FEC हार्डवेयर अफलोड',
          'BIOS बाट गहिरो **C-States** र फ्रिक्वेन्सी घटाउ बन्द गरी `performance` गभर्नर राख्ने, IRQ लाई अलग कोरमा सार्ने र LDPC त्रुटि सुधार FPGA/eASIC कार्डमा अफलोड गर्ने ।',
        ],
        [
          '४. `cyclictest` प्रमाणीकरण',
          'निरन्तर `cyclictest` चलाएर अधिकतम वेकअप ढिलाइ १५ माइक्रोसेकेन्डमुनि प्रमाणित गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        '`PREEMPT_RT`, `isolcpus`, १ GB HugePages र C-state नियन्त्रणले सामान्य सर्भरलाई 5G vDU योग्य बनाउँदछन् ।',
    },
    rubric: [
      ['Applied PREEMPT_RT, isolcpus, nohz_full, and rcu_nocbs to shield PHY threads.', 'PREEMPT_RT, isolcpus, nohz_full र rcu_nocbs सही व्याख्या गरिएको ।'],
      ['Enforced 1GB static HugePages, zero swap, disabled C-states, and cyclictest checks.', '१ GB HugePages, स्वाप निषेध, C-state बन्द र cyclictest परीक्षण समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5116',
    subject: 'Software-Defined Distributed Storage',
    marks: 10,
    sourceTitle: 'NTC Level 7 Syllabus — Cloud Storage & Reliability',
    sourcePath: NTC_PDF,
    en: {
      title: 'Ceph RADOS CRUSH Placement Algorithm, Erasure Coding vs 3× Replication & Split-Brain Recovery',
      question:
        'Hosting sovereign petabyte cloud block/object volumes without expensive proprietary SAN vendor lock-in requires Software-Defined Storage like Ceph. Explain how CRUSH avoids metadata bottlenecks, compare Erasure Coding vs 3× Replication, and prevent Ceph split-brain.',
      introduction:
        'Ceph scales linearly across commodity NVMe nodes by replacing central lookup metadata servers with pseudo-random algorithmic placement.',
      sections: [
        [
          '1. Eliminating Metadata Lookup Bottlenecks via CRUSH',
          'Traditional distributed filesystems query central metadata brokers on every I/O—becoming scalability bottlenecks. In **Ceph RADOS**, clients compute exact target **OSD** locations directly in microseconds using **`hash(object) → Placement Group (PG)`** passed into the deterministic **CRUSH (Controlled Replication Under Scalable Hashing)** function against a compact Cluster Map (`crushmap`). CRUSH honors failure domains (*host → rack → datacenter*) guaranteeing replicas never land on the same power/switch rack.',
        ],
        [
          '2. 3× Replication vs Reed-Solomon Erasure Coding ($k+m$)',
          '**3× Replication** stores three complete copies (200% storage overhead—3 PB raw for 1 PB usable), yielding lowest latency and fast single-drive rebuilds ideal for **Kubernetes RBD databases and VM boot disks**. **Erasure Coding (e.g., EC 4+2 or 8+3)** splits chunks mathematically adding $m$ parity shards (only 37–50% overhead), multiplying usable petabytes cleanly for **cold S3 object CDR archives and backups** at slightly higher CPU/network rebuild traffic.',
        ],
        [
          '3. Ceph Monitor Paxos Quorum & Preventing OSD Split-Brain',
          'Deploy an odd number (3 or 5) of **Ceph Monitors (`ceph-mon`)** across independent racks/AZs running **Paxos consensus**—strictly freezing writes if quorum drops below majority (`N/2 + 1`). When an OSD suffers silent network partitioning or flaky flaps, Monitors mark it `down` cleanly and mandate **PG Peering + Backfill** before admitting stale reads.',
        ],
        [
          '4. Hardware Sizing & BlueStore Best Practices',
          'Keep **BlueStore WAL/DB metadata on dedicated NVMe partitions**, separate public vs cluster-replication 25/100GbE VLANs, and cap PG utilization well below `nearfull` (85%) avoiding cascading rebalances.',
        ],
      ],
      conclusion:
        'Deterministic CRUSH rack-aware placement, tiered 3× RBD + EC S3 pools, and odd-numbered Paxos Monitors deliver vendor-free petabyte sovereignty.',
    },
    ne: {
      title: 'Ceph RADOS को CRUSH अल्गोरिदम, Erasure Coding बनाम ३× रेप्लिकेसन र स्प्लिट–ब्रेन सुरक्षा',
      question:
        'महँगो प्रोप्राइटरी SAN नकिनीकन स्वदेशी क्लाउडमा पेटाबाइट भण्डारण बनाउन Ceph प्रयोग गर्दा CRUSH ले कसरी मेटाडेटा जाम हटाउँछ र Erasure Coding बनाम ३× रेप्लिकेसन कसरी छानिन्छ ?',
      introduction:
        'सफ्टवेयर–परिभाषित Ceph भण्डारणले केन्द्रीय लुकअप सर्भर हटाएर सस्ता कमोडिटी नोडहरूबाटै उच्च मापनयोग्यता दिन्छ ।',
      sections: [
        [
          '१. CRUSH अल्गोरिदम र फेल्योर–डोमेन सचेत स्थान निर्धारण',
          'केन्द्रीय मेटाडेटा सर्भरमा सोध्नुपर्ने पुरानो बाध्यता हटाई **CRUSH** ले क्लस्टर नक्सा र `PG = hash(object)` बाट सिधै लक्ष्य OSD निकाल्छ र कपीहरू एउटै र्‍याक/स्विचमा नपरून् भनी फेल्योर डोमेन जोगाउँछ ।',
        ],
        [
          '२. ३× रेप्लिकेसन बनाम Erasure Coding ($k+m$)',
          '**३× रेप्लिकेसन** मा २००% अतिरिक्त स्पेस लागे पनि छिटो गति हुने हुँदा **VM/डाटाबेस (RBD)** का लागि उपयुक्त हुन्छ । **Erasure Coding (४+२ वा ८+३)** ले केवल ३७–५०% अतिरिक्त स्पेसमै **S3 ब्याकअप र CDR अभिलेख** सस्तोमा सुरक्षित राख्छ ।',
        ],
        [
          '३. Ceph Monitor (Paxos) कोरम र स्प्लिट–ब्रेन रोकथाम',
          'बिजोड सङ्ख्या (३ वा ५) **Monitor** मा Paxos कोरम राखी बहुमत नपुगे लेखाइ रोकिन्छ र विभाजित OSD लाई **Peering** पछि मात्र पुनःमिलाइन्छ ।',
        ],
        [
          '४. BlueStore र नेटवर्क पृथकीकरण',
          'BlueStore WAL/DB लाई छिटो NVMe मा राख्ने र पब्लिक तथा रेप्लिकेसन नेटवर्क अलग VLAN मा राख्ने गर्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'CRUSH प्लेसमेन्ट, दोहोरो पूल (३× र EC) तथा Paxos कोरमले भेन्डर–लकरहित पेटाबाइट स्वदेशी क्लाउड निर्माण गर्दछन् ।',
    },
    rubric: [
      ['Explained algorithmic CRUSH PG-to-OSD rack-aware mapping eliminating metadata bottlenecks.', 'CRUSH ले मेटाडेटा सर्भरबिना र्‍याक–सचेत OSD स्थान निकाल्ने विधि लेखिएको ।'],
      ['Compared 3x RBD low-latency vs EC (k+m) cold-object efficiency + odd Paxos Monitor quorum.', '३× रेप्लिकेसन बनाम EC र Paxos Monitor स्प्लिट–ब्रेन सुरक्षा स्पष्ट पारिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5117',
    subject: 'Database Reliability Engineering',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Relational Database Administration',
    sourcePath: NTC_PDF,
    en: {
      title: 'PostgreSQL MVCC Dead-Tuple Bloat, Autovacuum Freeze (XID Wraparound) & PgBouncer Pooling',
      question:
        'A busy PostgreSQL subscriber registry suddenly degrades to 10-second queries and threatens an emergency read-only shutdown due to Transaction ID wraparound while 4,000 microservice pods exhaust `max_connections`. Detail the root mechanics and fixes.',
      introduction:
        'PostgreSQL MVCC keeps old row versions inline inside heap tables—demanding disciplined Vacuum hygiene and transaction-level connection pooling at cloud scale.',
      sections: [
        [
          '1. MVCC Dead-Tuple Bloat & XID Wraparound Prevention',
          'PostgreSQL updates/deletes create new MVCC tuple versions without erasing old rows immediately. Left uncollected by long idle transactions (`idle in transaction`) or starved workers, dead tuples bloat tables/indexes causing sequential scan latency spikes. Crucially, 32-bit **Transaction IDs (XID)** wrap every ~2 billion transactions—forcing PostgreSQL to refuse writes entirely (`database must be vacuumed within...`) unless **Autovacuum `freeze`** marks old rows permanently visible in time.',
        ],
        [
          '2. PgBouncer Transaction Pooling Over Heavy Backend Processes',
          'Each Postgres backend forks a heavy OS process (~10 MB RAM + snapshot lock contention). Place **PgBouncer in `transaction` pooling mode** between thousands of Kubernetes pods and PostgreSQL—multiplexing 5,000 idle app sockets cleanly onto **100 active DB backends** while raising `autovacuum_max_workers` and killing orphaned idle sessions.',
        ],
      ],
      conclusion:
        'Aggressive Autovacuum XID-freeze tuning, killing long idle transactions, and PgBouncer transaction pooling keep PostgreSQL fast under massive microservice concurrency.',
    },
    ne: {
      title: 'PostgreSQL मा MVCC ब्लोट, Autovacuum (XID Wraparound) र PgBouncer कनेक्सन पुलिङ',
      question:
        'उच्च–व्यस्त PostgreSQL डाटाबेस मृत टुपलले सुस्त भई Transaction ID (XID) Wraparound बाट बन्द हुने स्थिति र ४,००० पडले `max_connections` भर्ने समस्या कसरी समाधान गरिन्छ ?',
      introduction:
        'PostgreSQL को MVCC मोडेलले पुराना पङ्क्ति तुरुन्त नमेट्ने हुँदा क्लाउड स्केलमा नियमित Vacuum र हल्का कनेक्सन पुलिङ अनिवार्य हुन्छ ।',
      sections: [
        [
          '१. MVCC मृत टुपल सफाइ र XID Wraparound रोकथाम',
          'लामो `idle in transaction` सेसनले सफाइ अड्काउँदा टेबल फुल्छ (Bloat) । ३२–बिट **Transaction ID (XID)** २ अर्बपछि घुमेर डाटाबेस लेखाइ रोकिन नदिन **Autovacuum Freeze** सक्रिय र छिटो राखिनुपर्दछ ।',
        ],
        [
          '२. PgBouncer `transaction` पुलिङ',
          'हरेक Postgres जडानले अलग OS प्रोसेस र मेमोरी खाने हुँदा ४,००० पडलाई सिधै नजोडी बीचमा **PgBouncer (`transaction` मोड)** मार्फत केवल ~१०० सक्रिय DB ब्याकेन्डमा मल्टीप्लेक्स गरिन्छ ।',
        ],
      ],
      conclusion:
        'सक्रिय Autovacuum XID फ्रिजिङ र PgBouncer ट्रान्जेक्सन पुलिङले PostgreSQL लाई उच्च समवर्ती भारमा पनि चपल राख्दछन् ।',
    },
    rubric: [
      ['Linked MVCC dead tuples and long idle transactions to bloat and 32-bit XID wraparound.', 'MVCC मृत टुपल, लामो निष्क्रिय सेसन र XID Wraparound सम्बन्ध स्पष्ट पारिएको ।'],
      ['Positioned PgBouncer transaction-mode pooling to multiplex thousands of pods onto ~100 backends.', 'PgBouncer ट्रान्जेक्सन पुलिङले कनेक्सन चाप घटाउने तरिका लेखिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5118',
    subject: 'Information Retrieval & Hybrid Search',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Search Engines & AI Knowledge Bases',
    sourcePath: NTC_PDF,
    en: {
      title: 'Inverted Indexes & BM25 Lexical Ranking vs Hybrid Lexical+Vector Search (RRF)',
      question:
        'Pure dense vector embeddings excel on paraphrased telecom help queries yet fail badly on exact error codes (`ERR_SIM_403` or `9841xxxxxx`) or exact Nepali statute section numbers. Show how Inverted Indexes, BM25, and Reciprocal Rank Fusion (RRF) solve this.',
      introduction:
        'Production enterprise search combines exact lexical token precision with dense semantic recall.',
      sections: [
        [
          '1. Inverted Index Internals & Okapi BM25 Scoring',
          'Engines like **Lucene / OpenSearch** build a disk-friendly **Inverted Index** mapping normalized terms (with Unicode/Devanagari stemmers) to compressed **Roaring Bitmap / skip-list posting lists** of document IDs. **BM25** ranks relevance robustly by saturating excessive term frequency ($TF$) using non-linear scaling ($k_1$), boosting rare discriminative error codes via Inverse Document Frequency ($IDF$), and normalizing unfair long-document bloat ($b$).',
        ],
        [
          '2. Hybrid Fusion via Reciprocal Rank Fusion (RRF)',
          'Execute **BM25 lexical search** and **HNSW dense vector search** in parallel; combine incompatible raw scores cleanly via parameter-free **Reciprocal Rank Fusion (`score = Σ 1/(k + rank_i)`, $k=60$)**—surfacing exact tariff/error matches alongside conceptual citizen questions reliably.',
        ],
      ],
      conclusion:
        'Combining BM25 inverted-index precision with HNSW semantic vectors through Reciprocal Rank Fusion eliminates blind spots of either engine alone.',
    },
    ne: {
      title: 'इन्भर्टेड इन्डेक्स र BM25 बनाम हाइब्रिड लेक्सिकल+भेक्टर खोज (Reciprocal Rank Fusion)',
      question:
        'शुद्ध भेक्टर खोजले भाव बुझे पनि `ERR_SIM_403` जस्ता सटीक कोड वा ऐनको दफा नम्बर खोज्न चुक्दछ । Inverted Index, BM25 र RRF हाइब्रिड खोजले कसरी दुवै समस्या हल गर्छन् ?',
      introduction:
        'उत्कृष्ट उद्यम खोज प्रणालीमा शब्द–स्तरीय सटीकता (Lexical) र अर्थ–स्तरीय समझ (Semantic Vector) को सन्तुलित मिलन आवश्यक हुन्छ ।',
      sections: [
        [
          '१. Inverted Index र Okapi BM25 अङ्कन',
          'Lucene/OpenSearch ले प्रत्येक शब्दलाई डकुमेन्ट ID को सूचीमा जोड्ने **Inverted Index** बनाउँछ । **BM25** ले दुर्लभ कोडलाई उच्च **$IDF$** र दोहोरिएको शब्दलाई सन्तुलित **$TF$ तथा लम्बाइ सामान्यीकरण ($b$)** द्वारा सटीक अङ्क दिन्छ ।',
        ],
        [
          '२. Reciprocal Rank Fusion (RRF) हाइब्रिड मिलन',
          '**BM25** र **HNSW भेक्टर** नतिजालाई समानान्तर चलाई असमान स्कोरको झन्झटबिना **`Σ 1/(60 + rank)` (RRF)** सूत्रबाट जोड्दा कोड र भाव दुवै सटीक फेला पर्छन् ।',
        ],
      ],
      conclusion:
        'BM25 र HNSW भेक्टरलाई RRF मार्फत जोड्नु नै टेलिकम र कानुनी खोज प्रणालीको सर्वोत्तम मानक हो ।',
    },
    rubric: [
      ['Explained Inverted Index posting lists and BM25 TF saturation + IDF + length normalization.', 'Inverted Index र BM25 को TF/IDF/लम्बाइ सन्तुलन स्पष्ट पारिएको ।'],
      ['Combined lexical BM25 and HNSW vector retrieval cleanly via Reciprocal Rank Fusion (RRF).', 'BM25 र HNSW लाई RRF सूत्रबाट जोड्ने हाइब्रिड विधि लेखिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5119',
    subject: 'Time-Series Telemetry Storage',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — NOC Monitoring & Time-Series DBs',
    sourcePath: NTC_PDF,
    en: {
      title: 'Time-Series Database Compression: Gorilla XOR Floats, Delta-of-Delta Timestamps & Rollups',
      question:
        'Polling CPU, RSSI, PRB utilization, and interface counters across 10,000 BTS cells every 10 seconds generates hundreds of millions of data points daily. Explain Gorilla compression and tiered downsampling used in Prometheus/VictoriaMetrics/TimescaleDB.',
      introduction:
        'Domain-specific time-series encodings shrink raw floating-point telemetry by over 90% so months of RAN history stay fast in RAM and SSD.',
      sections: [
        [
          '1. Gorilla Block Compression Physics (1.37 Bytes per Sample)',
          'Generic Gzip treats time series blindly. Facebook’s **Gorilla compression** encodes **64-bit timestamps** via **Delta-of-Delta (`D = (t_n - t_{n-1}) - (t_{n-1} - t_{n-2})`)**: regular 10-second polling yields `D = 0`, stored in a single **`0` bit**! Simultaneously, consecutive **64-bit float metrics** (e.g., RSSI changing slowly) are **XOR-ed (`v_n ⊕ v_{n-1}`)**: identical values compress to **`0` (1 bit)**, while small shifts pack strictly meaningful middle bits between leading/trailing zero bounds—achieving ~**12× reduction** (`16B → 1.37B`).',
        ],
        [
          '2. Tiered Retention & Continuous Rollups (Downsampling)',
          'Retain high-resolution 10s raw metrics for 15 days in fast NVMe chunks while asynchronously compacting **5-minute / 1-hour min-max-avg rollups** onto object storage for multi-year seasonal monsoon capacity forecasting.',
        ],
      ],
      conclusion:
        'Delta-of-delta timestamps, Gorilla XOR float packing, and continuous rollups enable economical multi-year RAN observability.',
    },
    ne: {
      title: 'टाइम–सिरिज डाटाबेस सङ्कुचन: Gorilla XOR फ्लोट, डेल्टा–अफ–डेल्टा समय र रोलअप',
      question:
        '१०,००० मोबाइल टावरबाट हरेक १० सेकेन्डमा सिग्नल र ट्राफिक डाटा लिँदा स्टोरेज भरिन्छ । Gorilla सङ्कुचन र क्रमिक डाउनस्याम्प्लिङ (Rollups) ले कसरी ९०%+ स्पेस बचाउँछन् ?',
      introduction:
        'नियमित अन्तरालमा थोरै मात्र बदलिने नेटवर्क टेलिमेट्रीका लागि सामान्य जिपभन्दा विशेष टाइम–सिरिज इन्कोडिङ अत्यधिक प्रभावकारी हुन्छ ।',
      sections: [
        [
          '१. Gorilla सङ्कुचन (१६ बाइटबाट ~१.३७ बाइट)',
          'नियमित १०–सेकेन्ड अन्तरालको ६४–बिट टाइमस्ट्याम्पमा **Delta-of-Delta** शून्य हुने हुँदा जम्मा **१ बिट** ले पुग्छ । यस्तै क्रमशः थोरै बदलिने फ्लोट मानलाई अघिल्लो मानसँग **XOR** गर्दा समान मान १ बिटमै अटाई करिब **१२ गुणा सङ्कुचन** हुन्छ ।',
        ],
        [
          '२. तहगत अवधि र कन्टिन्युअस रोलअप (Downsampling)',
          '१५ दिनका लागि १०–सेकेन्ड विस्तृत डाटा NVMe मा राखी पुराना महिनाको वर्षौँको इतिहास ५–मिनेट वा १–घण्टाको औसत/न्यूनतम/अधिकतम **Rollup** मा बदलेर सस्तो भण्डारणमा राखिन्छ ।',
        ],
      ],
      conclusion:
        'डेल्टा–अफ–डेल्टा, Gorilla XOR र रोलअप भण्डारणले टेलिकम NOC को बहु–वर्षीय ग्राफिङ सस्तो र तीव्र बनाउँछन् ।',
    },
    rubric: [
      ['Explained Delta-of-Delta 1-bit timestamp compression and XOR trailing/leading float packing.', 'Delta-of-Delta टाइमस्ट्याम्प र XOR फ्लोट सङ्कुचन गणित स्पष्ट पारिएको ।'],
      ['Added tiered 10s NVMe hot window vs automated 5m/1h downsampled historical rollups.', 'तातो १०–सेकेन्ड र ऐतिहासिक रोलअप डाउनस्याम्प्लिङ सुझाइएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5120',
    subject: 'Software Verification & Formal Methods',
    marks: 10,
    sourceTitle: 'NTC Level 7 Syllabus — Software Engineering & Formal Verification',
    sourcePath: NTC_PDF,
    en: {
      title: 'Property-Based Fuzzing (AFL++), Mutation Testing & Formal TLA+ Verification for Telecom Ledgers',
      question:
        'Traditional hand-written unit tests often achieve 90% line coverage yet miss subtle race conditions in distributed prepaid charging locks and buffer overflows in SIP parsers. Show how TLA+ formal modeling, property-based fuzzing, and mutation testing close these blind spots.',
      introduction:
        'Example-based tests only confirm scenarios engineers thought to imagine; adversarial fuzzing and formal model checkers hunt down edge-case concurrency bugs before launch.',
      sections: [
        [
          '1. Formal State Modeling With TLA+ Before Writing Code',
          'Distributed lock protocols, Raft failover variations, or two-step prepaid reservation state machines harbor deep interleaving race bugs invisible in unit tests. Modeling transitions in **TLA+ (Temporal Logic of Actions)** lets model checkers (`TLC`) exhaustively verify safety invariants (*"wallet never goes negative under arbitrary packet drops and node restarts"*) and liveness guarantees **before a single line of Go/Java is written**.',
        ],
        [
          '2. Coverage-Guided Fuzzing (AFL++ / LibFuzzer) & Property-Based Testing',
          'For C/C++ SIP, Diameter, and ASN.1 parsers exposed to untrusted external packets, run continuous **coverage-guided fuzzing (`AFL++`) + AddressSanitizer/UBSan** mutating malformed bitstreams 24/7 to catch heap overflows instantly. In business logic, use **Property-Based Testing (Hypothesis/jqwik)** generating thousands of random recharge/refund combinations verifying algebraic invariants (*round-trip tax rounding conservation*).',
        ],
        [
          '3. Mutation Testing: Auditing Test Suite Quality Beyond Line Coverage',
          'High code coverage can still reflect assertion-free "theater tests." **Mutation Testing (PITest / Stryker)** systematically flips operators (`>` → `>=`, removes null checks) inside source code—verifying whether existing tests fail (**Kill Mutant**). Surviving mutants immediately pinpoint weak assertions.',
        ],
        [
          '4. Integrating Verification Tiers Into Carrier CI',
          'Run fast property/unit gates per PR, nightly coverage-guided fuzzers on protocol parsers, and mandatory TLA+ specs on any distributed state-machine RFC.',
        ],
      ],
      conclusion:
        'TLA+ formal proofs, sanitizing protocol fuzzers, and mutation test audits harden billing invariants far beyond conventional coverage metrics.',
    },
    ne: {
      title: 'औपचारिक मोडेलिङ (TLA+), प्रोपर्टी/फजिङ परीक्षण (AFL++) र म्युटेसन टेस्टिङ',
      question:
        '९०% कोड कभरेज भएका सामान्य युनिट टेस्टले पनि बिलिङ लकको रेस–कन्डिसन र SIP पार्सरको मेमोरी बग पत्ता लगाउन सक्दैनन् । TLA+, फजिङ र म्युटेसन टेस्टिङले कसरी गुणस्तर सुनिश्चित गर्छन् ?',
      introduction:
        'सामान्य उदाहरण परीक्षणले इन्जिनियरले सोचेको मात्र जाँच्छ; गम्भीर टेलिकम बग भेट्न गणितीय मोडेल र स्वचालित फजिङ चाहिन्छ ।',
      sections: [
        [
          '१. कोड लेख्नुअघि TLA+ औपचारिक प्रमाणिकरण',
          'वितरित प्रिपेड ब्यालेन्स वा फेलओभर प्रोटोकलमा कोड लेख्नुअगावै **TLA+** मा अवस्था मोडल गरी `TLC` चेकरबाट हरेक सम्भावित प्याकेट ड्रप/क्र्यासमा अपरिवर्तनीय नियम (Invariant) प्रमाणित गरिन्छ ।',
        ],
        [
          '२. कभरेज–गाइडेड फजिङ (AFL++) र प्रोपर्टी परीक्षण',
          'बाह्य प्याकेट पार्सर (SIP/Diameter) मा बफर–ओभरफ्लो भेट्न **AFL++ + ASan** बाट २४सै घण्टा विकृत इनपुट पठाई जाँच्ने तथा बिलिङ नियममा हजारौँ अनियमित केस चलाउने **Property Testing** प्रयोग गरिन्छ ।',
        ],
        [
          '३. म्युटेसन टेस्टिङ (Test-the-Tests)',
          '**PITest/Stryker** ले कोडमा सानो गल्ती (`>` लाई `>=`) थप्दा टेस्ट फेल भयो भने मात्र टेस्ट बलियो मानिन्छ; नत्र कमजोर टेस्ट तुरुन्तै चिनिन्छ ।',
        ],
        [
          '४. CI पाइपलाइनमा स्तरबद्ध कार्यान्वयन',
          'हरेक PR मा प्रोपर्टी टेस्ट, रात्रिबेलुकी प्रोटोकल फजिङ र जटिल डिजाइनमा TLA+ अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'TLA+, AFL++ फजिङ र म्युटेसन टेस्टिङको संयोजनले टेलिकम बिलिङ र नेटवर्क प्रोटोकललाई शून्य–त्रुटिनजिक पुर्‍याउँछ ।',
    },
    rubric: [
      ['Positioned TLA+ model checking pre-code to exhaustively prove distributed invariants.', 'कोडअघिको TLA+ बाट वितरित अपरिवर्तनीय नियम प्रमाणित गर्ने विधि लेखिएको ।'],
      ['Combined AFL++/ASan protocol fuzzing, Property-Based tests, and Mutation testing audits.', 'AFL++ फजिङ, प्रोपर्टी टेस्ट र म्युटेसन टेस्टिङ समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5121',
    subject: 'API Gateway & Traffic Resilience',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Web & API Engineering',
    sourcePath: NTC_PDF,
    en: {
      title: 'Distributed Rate Limiting (Sliding Window Log vs Redis Lua Token Bucket) & Thundering Herd Fixes',
      question:
        'At Dashain midnight or concert-ticket/PSC result peaks, burst bots hammer API gateways simultaneously while expired cache keys trigger database thundering herds. Compare distributed rate-limiting algorithms and thundering-herd mitigations.',
      introduction:
        'Protecting downstream billing databases demands atomic edge rate control plus coordinated cache-miss coalescing.',
      sections: [
        [
          '1. Rate-Limiting Algorithms & Atomic Redis Lua Execution',
          '**Fixed Window Counters** fail boundary burst attacks (2× limit across `:59` and `:00`). **Sliding Window Logs** store exact microsecond timestamps in sorted sets (`ZSET`)—perfectly fair yet heavy on Redis RAM. Best carrier compromise: **Token Bucket** or **Sliding Window Counter** implemented inside an atomic **Redis Lua Script** (`EVALSHA`) executing refill + decrement in a single lock-free round-trip without race conditions.',
        ],
        [
          '2. Defeating Cache Stampedes & Retry Thundering Herds',
          'Mitigate simultaneous cache expirations via **Jittered TTLs**, **Singleflight Request Coalescing** (100 concurrent misses share 1 DB query), and **Probabilistic Early Expiration (XFetch)**—paired on clients with **Exponential Backoff + Full Jitter** rather than synchronized retries.',
        ],
      ],
      conclusion:
        'Atomic Redis Lua Token Buckets, Singleflight coalescing, and jittered backoff protect core billing databases from midnight traffic spikes.',
    },
    ne: {
      title: 'वितरित रेट लिमिटिङ (Sliding Window vs Redis Lua Token Bucket) र थन्डरिङ हर्ड (Thundering Herd) रोकथाम',
      question:
        'चाडपर्व वा नतिजा प्रकाशनको मध्यरातमा बट आक्रमण र क्यास म्याद एकैसाथ सकिँदा डेटाबेसमा एकैपटक चाप पर्ने समस्या कसरी रोकिन्छ ? रेट–लिमिटिङ अल्गोरिदम र थन्डरिङ हर्ड समाधान लेख्नुहोस् ।',
      introduction:
        'उच्च ट्राफिक विस्फोटबाट कोर डाटाबेस जोगाउन एटोमिक एज रेट–नियन्त्रण र क्यास–मिस समूहीकरण (Coalescing) आवश्यक छन् ।',
      sections: [
        [
          '१. Redis Lua स्क्रिप्टमा Token Bucket बनाम Sliding Window',
          'फिक्स्ड विन्डोमा सीमाना–क्षणमा दोब्बर ट्राफिक छिर्ने हुँदा तथा Sliding Log ले धेरै RAM खाने हुँदा **Redis Lua स्क्रिप्ट** मा एटोमिक **Token Bucket** वा Sliding Counter चलाउनु रेस–कन्डिसनमुक्त र छरितो हुन्छ ।',
        ],
        [
          '२. क्यास स्ट्याम्पिड र थन्डरिङ हर्ड नियन्त्रण',
          'TTL मा **अनिश्चित समय (Jitter)** मिसाउने, १०० समान अनुरोधलाई एउटै DB क्वेरीमा बाँड्ने **Singleflight**, र क्लाइन्टमा **Exponential Backoff + Full Jitter** लागू गर्ने ।',
        ],
      ],
      conclusion:
        'Redis Lua Token Bucket, Singleflight र जिटरयुक्त ब्याकअफले अचानक आउने ट्राफिक आँधीबाट डाटाबेस सुरक्षित राख्दछन् ।',
    },
    rubric: [
      ['Compared boundary spikes, Sliding Log RAM cost, and atomic Redis Lua Token Buckets.', 'Fixed/Sliding सीमा, RAM भार र एटोमिक Redis Lua Token Bucket तुलना गरिएको ।'],
      ['Applied TTL Jitter, Singleflight coalescing, and Exponential Backoff + Jitter.', 'TTL जिटर, Singleflight र Exponential Backoff + Jitter समाधान समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5122',
    subject: 'Distributed Observability & Tracing',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Site Reliability Engineering',
    sourcePath: NTC_PDF,
    en: {
      title: 'OpenTelemetry Distributed Tracing (W3C TraceContext), Tail-Based Sampling & Cardinality Control',
      question:
        'When a single customer mobile top-up fails across 14 async microservices and Kafka hops, grepping isolated log files takes hours—while naive tracing and unbounded user-ID metric labels bankrupt monitoring storage. Detail OpenTelemetry tracing and cardinality governance.',
      introduction:
        'Vendor-neutral OpenTelemetry binds metrics, logs, and distributed spans into unified root-cause telemetry without runaway storage bills.',
      sections: [
        [
          '1. W3C TraceContext Propagation & Tail-Based Sampling',
          'Instrument services with **OpenTelemetry (OTel)** injecting standardized **`traceparent` W3C TraceContext headers** across HTTP, gRPC, and Kafka message headers—linking every RPC span into one waterfall trace ID also stamped onto structured JSON logs. Instead of blind 1% Head-Sampling (dropping errors!), deploy an **OTel Collector Tail-Based Sampler** buffering traces briefly to retain **100% of `5xx` errors and >500ms latency outliers** while sampling healthy traffic at 1%.',
        ],
        [
          '2. Controlling High-Cardinality Prometheus Label Explosions',
          'Never attach unbounded values (`subscriber_id`, `IP`, `UUID`) as Prometheus metric labels—which explode time-series RAM/index size into OOM crashes; keep detailed IDs strictly inside **traces/logs** and bound metric labels to low-cardinality dimensions (`status_class`, `region`, `service`).',
        ],
      ],
      conclusion:
        'W3C TraceContext, error-biased Tail Sampling, and strict metric cardinality discipline enable instant microservice root-cause triage sustainably.',
    },
    ne: {
      title: 'OpenTelemetry डिस्ट्रिब्युटेड ट्रेसिङ (W3C TraceContext), टेल–आधारित स्याम्प्लिङ र कार्डिनालिटी नियन्त्रण',
      question:
        '१४ माइक्रोसर्भिस र Kafka हुँदै जाने टपअप असफल हुँदा कारण पत्ता लगाउन घण्टौँ लाग्ने र मनिटरिङमा युजर ID लेबल हाल्दा स्टोरेज क्र्यास हुने समस्या कसरी समाधान गरिन्छ ?',
      introduction:
        'OpenTelemetry ले लग, मेट्रिक र ट्रेसलाई एउटै सूत्रमा बाँधेर कम खर्चमै तत्काल मूल कारण पत्ता लगाउन सघाउँछ ।',
      sections: [
        [
          '१. W3C TraceContext र टेल–आधारित स्याम्प्लिङ (Tail Sampling)',
          'HTTP, gRPC र Kafka हेडरमा **`traceparent`** पठाएर सबै सेवाको एउटै ट्रेस–झरना (Waterfall) बनाउने । अन्धाधुन्ध १% हेड–स्याम्प्लिङको सट्टा **Tail-Based Sampling** ले सामान्य ट्राफिक १% राखी **१००% त्रुटि र सुस्त अनुरोध** सुरक्षित राख्दछ ।',
        ],
        [
          '२. उच्च–कार्डिनालिटी लेबल विस्फोट नियन्त्रण',
          'Prometheus मेट्रिक लेबलमा कहिल्यै `subscriber_id` वा `UUID` नराखी क्षेत्र/सेवामा सीमित गर्ने र विस्तृत ID लग तथा ट्रेसभित्र मात्र राख्ने ।',
        ],
      ],
      conclusion:
        'TraceContext, Tail Sampling र सीमित लेबल अनुशासनले माइक्रोसर्भिस डिबगिङलाई सेकेन्डमै सम्भव बनाउँछन् ।',
    },
    rubric: [
      ['Propagated W3C traceparent across RPC/Kafka and retained 100% errors via Tail Sampling.', 'W3C traceparent र शतप्रतिशत त्रुटि जोगाउने Tail Sampling स्पष्ट पारिएको ।'],
      ['Prevented Prometheus index OOMs by banning unbounded IDs from metric labels.', 'मेट्रिक लेबलबाट असीमित ID रोकी कार्डिनालिटी नियन्त्रण गरिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5123',
    subject: 'Privacy Cryptography & Digital Identity',
    marks: 10,
    sourceTitle: 'Electronic Transactions Act 2063 & Privacy Act 2075',
    sourcePath: ETA_PDF,
    en: {
      title: 'Zero-Knowledge Proofs (zk-SNARKs / BBS+ Credentials) & Selective-Disclosure KYC for Telecoms',
      question:
        'Under current SIM and wallet onboarding, citizens hand over full photocopies or full NID dumps revealing exact home address, parents’ names, and birthdates just to prove they are an eligible adult citizen—fuelling mass KYC leaks. Architect selective-disclosure Zero-Knowledge KYC.',
      introduction:
        'Cryptographic verifiable credentials allow citizens to prove statutory facts mathematically without surrendering raw personal dossiers to every vendor.',
      sections: [
        [
          '1. Flaws of Centralized Photocopy & Raw-Attribute KYC',
          'Replicating full scanned Citizenship/NID files across hundreds of telecom retailers and payment apps violates **Privacy Act 2075 data-minimization** principles and creates irresistible honeypots for identity thieves.',
        ],
        [
          '2. Selective-Disclosure Signatures (BBS+ / SD-JWT) in W3C Verifiable Credentials',
          'The government issuer (DoNIDCR) signs a citizen’s digital identity claims inside a **BBS+ Signature** (over pairing-friendly BLS12-381 curves) stored locally inside the citizen’s **Nagarik Wallet**. When activating an NTC SIM or mobile wallet, the citizen derives a zero-knowledge proof disclosing *strictly* `nationality = Nepali` and `age >= 18`—hiding birthdate, ward, and parents’ names completely while remaining unlinkable across verifiers.',
        ],
        [
          '3. Algebraic Zero-Knowledge Range Proofs (zk-SNARKs / Bulletproofs)',
          'To prove `"annual wallet limit < Rs. 500,000"` or `"age >= 18"` without revealing exact figures, lightweight **Bulletproofs or client-side zk-SNARK circuits** generate succinct millisecond mathematical proofs verified publicly using only the issuer’s public key—with zero central DoNIDCR tracking phone-home per verification.',
        ],
        [
          '4. Lawful Interception & Non-Repudiation Escrow Balance',
          'Preserve court-authorized lawful traceability when warranted under ETA/Telecom statutes via threshold **verifiable encryption escrow** held by judicial trustees, preventing criminal anonymity while defeating routine commercial mass-surveillance.',
        ],
      ],
      conclusion:
        'BBS+ selective-disclosure credentials and zk-SNARK range proofs harmonize airtight SIM/wallet regulatory verification with constitutional citizen privacy.',
    },
    ne: {
      title: 'जिरो–नलेज प्रुफ (zk-SNARK / BBS+) र गोपनीयता–संरक्षित छनोटपूर्ण डिजिटल KYC प्रणाली',
      question:
        'सिम कार्ड वा वालेट लिँदा हरेक पसल र एपमा पूरा नागरिकता/NID विवरण बुझाउनुपर्दा व्यक्तिगत डाटा चुहिने जोखिम छ । BBS+ प्रमाणपत्र र zk-SNARK ले गोपनीयता जोगाउँदै कसरी प्रमाणीकरण गर्छन् ?',
      introduction:
        'आधुनिक गोपनीयता क्रिप्टोग्राफीले पूरा कागजात नदेखाईकनै "योग्यता छ" भन्ने गणितीय प्रमाण पेस गर्न सम्भव बनाएको छ ।',
      sections: [
        [
          '१. पूरा KYC थुपार्ने हालको जोखिम',
          'सबै खुद्रा विक्रेता र एपमा पूरा नागरिकता स्क्यान जम्मा पार्नु गोपनीयता ऐन २०७५ को न्यूनतम डाटा सिद्धान्तविपरीत र ह्याकिङको खानी हो ।',
        ],
        [
          '२. BBS+ हस्ताक्षर र छनोटपूर्ण खुलासा (Selective Disclosure)',
          'परिचयपत्र निकायले जारी गरेको **BBS+ Verifiable Credential** बाट नागरिकले केवल `"नेपाली नागरिक"` र `"१८ वर्षमाथि"` भन्ने तथ्य मात्र शून्य–ज्ञान प्रमाणमार्फत प्रमाणित गरी जन्ममिति वा ठेगाना लुकाउन सक्छन् ।',
        ],
        [
          '३. zk-SNARK / Bulletproofs दायरा प्रमाण (Range Proofs)',
          'सटीक उमेर वा कारोबार रकम नखुलाईकनै सीमाभित्र रहेको प्रमाणित गर्न **zk-SNARK / Bulletproofs** मिलिसेकेन्डमै प्रमाण तयार पार्दछन् र राज्यले ट्र्याकिङ नगरी प्रमाणीकरण हुन्छ ।',
        ],
        [
          '४. अदालत–अनुमत कानुनी अनुसन्धान सन्तुलन',
          'अपराध अनुसन्धानका लागि अदालती आदेशमा मात्र खुल्ने थ्रेसहोल्ड एन्क्रिप्टेड एस्क्रो राख्दा सुरक्षा र गोपनीयता दुवै जोगिन्छ ।',
        ],
      ],
      conclusion:
        'BBS+ र zk-SNARK डिजिटल KYC ले सिम वितरणमा फर्जीवाडा रोक्दै नागरिकको संवैधानिक गोपनीयता रक्षा गर्दछ ।',
    },
    rubric: [
      ['Applied BBS+ Selective Disclosure credentials revealing minimal KYC predicates privately.', 'BBS+ बाट न्यूनतम योग्यता मात्र खुलाउने छनोटपूर्ण विधि स्पष्ट पारिएको ।'],
      ['Explained zk-SNARK/Bulletproofs range proofs plus judicial-escrow compliance balance.', 'zk-SNARK दायरा प्रमाण र अदालती अनुसन्धान एस्क्रो सन्तुलन समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5124',
    subject: 'Network Automation & GitOps',
    marks: 10,
    sourceTitle: 'NTC Level 7 Syllabus — SDN, Automation & DevOps',
    sourcePath: NTC_PDF,
    en: {
      title: 'Intent-Based Network Automation: Ansible Idempotency, Terraform State, NETCONF/YANG & Batfish',
      question:
        'Manual CLI copy-pasting on hundreds of BGP/MPLS core routers frequently triggers catastrophic nationwide outages from a single typoed ACL or route-map. Design a GitOps Network-as-Code pipeline uniting Terraform, Ansible, NETCONF/YANG, and Batfish.',
      introduction:
        'Treating network configs as hand-typed CLI art guarantees human error; automated GitOps pipelines test intent mathematically before touching live routers.',
      sections: [
        [
          '1. Structured Intent Modeling: NETCONF / RESTCONF & OpenConfig YANG',
          'Eliminate brittle regex CLI screen-scraping by managing routers via model-driven **NETCONF (RFC 6241)** over SSH or HTTP-based **RESTCONF** structured around vendor-neutral **OpenConfig YANG schemas**. NETCONF provides native **candidate-config locking, `validate`, and atomic `confirmed-commit`** rollback—automatically reverting misconfigurations if management reachability drops within 60 seconds.',
        ],
        [
          '2. Declarative Infrastructure State (Terraform) vs Idempotent Configuration (Ansible)',
          'Use **Terraform** with remote locked state (`S3 + DynamoDB/Consul`) to provision declarative cloud/VNFs and overlay topologies cleanly tracking drift; pair with **Ansible** (`ansible.netcommon` / `napalm`) enforcing **idempotent** router templates—running repeated playbooks safely converges only drifted deltas without flapping healthy interfaces.',
        ],
        [
          '3. Pre-Deployment Formal Verification Using Batfish & Containerlab Digital Twins',
          'Before merging a Pull Request, CI spins up **Batfish** (static data-plane analyzer) and **Containerlab** (`FRR`/`cEOS` virtual topologies) parsing exact candidate router configs to prove: *zero BGP routing loops, intact VRF isolation, and unblocked emergency prefixes*.',
        ],
        [
          '4. Automated Drift Detection & Zero-CLI Production Discipline',
          'Lock production router SSH write access behind break-glass audit approvals so **Git remains the single source of truth**, closing config drift automatically.',
        ],
      ],
      conclusion:
        'YANG/NETCONF atomic commits, Terraform/Ansible automation, and Batfish PR verification turn fragile CLI firefighting into deterministic GitOps engineering.',
    },
    ne: {
      title: 'इन्टेन्ट–आधारित नेटवर्क स्वचालन: Ansible, Terraform, NETCONF/YANG र Batfish GitOps पाइपलाइन',
      question:
        'कोर BGP/MPLS राउटरमा म्यानुअल CLI टाइप गर्दा एउटा सानो गल्तीले देशभर इन्टरनेट अवरुद्ध हुने जोखिम छ । Terraform, Ansible, NETCONF/YANG र Batfish प्रयोग गरी नेटवर्क GitOps पाइपलाइन डिजाइन गर्नुहोस् ।',
      introduction:
        'नेटवर्क कन्फिगरेसनलाई कोड (Network-as-Code) का रूपमा Git र स्वचालित परीक्षणबाट चलाउँदा मानवीय टाइप–त्रुटि शून्य हुन्छ ।',
      sections: [
        [
          '१. मोडेल–आधारित NETCONF/YANG र Confirmed-Commit सुरक्षा',
          'नाजुक CLI स्क्रिन–स्क्र्यापिङ छोडेर **OpenConfig YANG र NETCONF** प्रयोग गर्दा **candidate-config लक, `validate` र ६०–सेकेन्ड `confirmed-commit`** मार्फत लिङ्क टुटेमा स्वतः पुरानो कन्फिगमा फर्कन्छ ।',
        ],
        [
          '२. Terraform स्टेट र Ansible Idempotency',
          'क्लाउड र भर्चुअल नेटवर्क टोपोलोजी सिर्जना गर्न रिमोट लक सहितको **Terraform** तथा राउटर टेम्प्लेट पटक–पटक चलाउँदा पनि स्वस्थ इन्टरफेस नहल्लाई फरक मात्र मिलाउन **Ansible** प्रयोग गरिन्छ ।',
        ],
        [
          '३. पुस गर्नुअगावै Batfish र Containerlab डिजिटल ट्विन परीक्षण',
          'PR मर्ज हुनुअघि नै **Batfish** र **Containerlab** मा राउटर कन्फिग सिमुलेट गरी BGP लुप नभएको र VRF सुरक्षित रहेको प्रमाणित गरिन्छ ।',
        ],
        [
          '४. Git एकल सत्य स्रोत र म्यानुअल CLI निषेध',
          'आपत्कालीन अवस्थाबाहेक राउटरमा सिधै म्यानुअल CLI लेख्न बन्द गरी Git बाटै सबै परिवर्तन लागू गर्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'NETCONF `confirmed-commit`, Terraform/Ansible र Batfish परीक्षणले टेलिकम कोर नेटवर्कलाई सुरक्षित स्वचालनमा लैजान्छन् ।',
    },
    rubric: [
      ['Applied OpenConfig YANG + NETCONF confirmed-commit safety and Terraform vs Ansible split.', 'YANG/NETCONF confirmed-commit र Terraform/Ansible भूमिका स्पष्ट पारिएको ।'],
      ['Integrated Batfish/Containerlab PR loop verification and locked GitOps source-of-truth.', 'Batfish/Containerlab पूर्व–जाँच र म्यानुअल CLI नियन्त्रण समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5125',
    subject: 'Satellite & Emergency Communications',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Wireless & Satellite Engineering',
    sourcePath: NTC_PDF,
    en: {
      title: 'VSAT Link Budget Math ($EIRP$, $G/T$, $C/N_0$), Monsoon Rain Fade & Disaster Backhaul',
      question:
        'When earthquakes or landslides snap optical fiber trunks into Humla or Dolpa, rapid VSAT flyaway terminals restore emergency 4G backhaul. Formulate the satellite link budget equation and operational Ku/Ka-band trade-offs.',
      introduction:
        'Satellite link engineering quantifies exact antenna size, HPA power, and clear-sky vs monsoon margins across geostationary and LEO paths.',
      sections: [
        [
          '1. Core Link-Budget Equation ($C/N_0$)',
          'Total carrier-to-noise-density ratio (in dB-Hz) on uplink or downlink balances transmitted power against path losses and receiver figure-of-merit ($G/T$): $C/N_0 = EIRP - L_{FS} - L_{atm} - L_{rain} + (G/T) - k$, where $EIRP = P_t + G_t - L_{feed}$, **Free-Space Path Loss** $L_{FS} = 20\\log_{10}(4\\pi d / \\lambda)$ (~206 dB at 36,000 km GEO Ku-band), $k = -228.6\\text{ dBW/K/Hz}$ (Boltzmann constant), and overall $(C/N_0)_{total}^{-1} = (C/N_0)_{up}^{-1} + (C/N_0)_{down}^{-1}$.',
        ],
        [
          '2. Band Selection & Disaster Flyaway Resilience in Nepal',
          'While Ka-band delivers compact antennas and high Mbps, heavy Nepalese monsoon clouds attenuate Ka steeply (>15 dB fade); **Ku-band (14/12 GHz)** with **ACM + SCPC/TDMA fallback** or **C-band** emergency trunks with auto-pointing **flyaway VSAT kits** keep district command centers online within 15 minutes of fiber failure.',
        ],
      ],
      conclusion:
        'Rigorous $EIRP$ + $G/T$ link budgeting paired with ACM rain margins turns portable VSATs into lifeline backhaul across disaster zones.',
    },
    ne: {
      title: 'VSAT लिङ्क बजेट गणित ($EIRP$, $G/T$, $C/N_0$), मनसुनी वर्षा क्षय र विपद् ब्याकहल',
      question:
        'भूकम्प वा पहिरोले हुम्ला–डोल्पाको अप्टिकल फाइबर चुँडिँदा आपत्कालीन 4G चलाउन पोर्टेबल VSAT जोडिन्छ । स्याटेलाइट लिङ्क बजेट समीकरण र Ku/Ka ब्यान्ड तुलना गर्नुहोस् ।',
      introduction:
        'स्याटेलाइट सञ्चारमा एन्टेना साइज, ट्रान्समिट पावर र मनसुनी बादल सहने क्षमताको सटीक हिसाब लिङ्क बजेटले निर्धारण गर्दछ ।',
      sections: [
        [
          '१. मुख्य लिङ्क बजेट समीकरण ($C/N_0$)',
          'सञ्चार गुणस्तर: $C/N_0 = EIRP - L_{FS} - L_{atm} - L_{rain} + (G/T) - k$, जहाँ $k = -228.6\\text{ dBW/K/Hz}$, GEO दूरी (~३६,००० किमी) मा $L_{FS} \\approx 206\\text{ dB}$ हुन्छ र समग्र लिङ्क अपलिङ्क तथा डाउनलिङ्क दुवैको हार्मोनिक योगबाट सीमित हुन्छ ।',
        ],
        [
          '२. नेपालको मनसुन र विपद्मा Ku/C-ब्यान्ड बनाम Ka-ब्यान्ड',
          'Ka-ब्यान्ड छिटो भए पनि बाक्लो मनसुनी वर्षामा अत्यधिक क्षय हुने हुँदा आपत्कालीन अटो–प्वाइन्टिङ फ्लाइअवे **Ku/C-ब्यान्ड र ACM** ले फाइबर काटिएको १५ मिनेटमै जिल्ला कमान्ड केन्द्र र 4G जोड्दछन् ।',
        ],
      ],
      conclusion:
        'सटीक $EIRP$ र $G/T$ लिङ्क बजेट तथा वर्षा–सहने Ku/C-ब्यान्ड मार्जिनले विपद्मा दुर्गम सञ्चार अटुट राख्दछ ।',
    },
    rubric: [
      ['Wrote exact dB link-budget equation incorporating EIRP, FSPL, G/T, Boltzmann k, and up/down combine.', 'EIRP, FSPL, G/T, k=-228.6 र अप/डाउन संयोजन सूत्र सटीक लेखिएको ।'],
      ['Balanced Ka-band throughput vs Ku/C-band monsoon rain-fade resilience for disaster VSATs.', 'Ka बनाम Ku/C-ब्यान्ड मनसुन वर्षा क्षय र विपद् ब्याकहल तुलना गरिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5126',
    subject: 'IoT Protocols & Device Management',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — IoT & Embedded Protocols',
    sourcePath: NTC_PDF,
    en: {
      title: 'MQTT v5 Shared Subscriptions/QoS 2 vs CoAP (UDP/DTLS) & OMA LwM2M Over Constrained IoT',
      question:
        'Connecting 500,000 NEA NB-IoT smart meters and agricultural soil sensors over narrow radio links demands ultra-tiny packet overhead alongside secure OTA firmware updates. Compare MQTT v5, CoAP, and LwM2M.',
      introduction:
        'Heavy HTTP/JSON REST polling wastes battery and scarce NB-IoT airwaves; purpose-built pub-sub and constrained REST protocols fit embedded MCUs.',
      sections: [
        [
          '1. MQTT v5 (TCP Pub-Sub) vs CoAP (Constrained UDP REST)',
          '**MQTT v5** runs persistent TCP connections well suited for continuously powered gateways/meters—adding **Shared Subscriptions** (`$share/group/topic`) to load-balance millions of telemetry streams across microservices, **Reason Codes**, and 4-way handshake **QoS 2** (exactly-once delivery for billing commands). Conversely, **CoAP (RFC 7252)** runs RESTful `GET/POST/Observe` over **UDP + DTLS** using compact **4-byte binary headers**, ideal for 10-year coin-cell NB-IoT nodes sleeping in PSM.',
        ],
        [
          '2. OMA LwM2M Standard for Zero-Touch Smart Meter Lifecycle',
          'Built atop CoAP+DTLS, **OMA LwM2M** standardizes structured IPSO object models (`/3/0` device, `/5/0` firmware) enabling carrier IoT platforms to inspect battery telemetry and push **block-wise delta FOTA firmware updates** uniformly across multi-vendor smart meters.',
        ],
      ],
      conclusion:
        'MQTT v5 shared queues power scalable broker backhaul while CoAP/DTLS + LwM2M minimize energy and airwaves at battery-bound sensors.',
    },
    ne: {
      title: 'IoT प्रोटोकल: MQTT v5 Shared Subscriptions बनाम CoAP (UDP/DTLS) र OMA LwM2M',
      question:
        '५ लाख स्मार्ट विद्युत् मिटर र कृषि सेन्सरलाई NB-IoT मा जोड्दा कम ब्यान्डविथ र सुरक्षित OTA फर्मवेयर अपडेट आवश्यक हुन्छ । MQTT v5, CoAP र LwM2M तुलना गर्नुहोस् ।',
      introduction:
        'सामान्य HTTP/JSON ले सेन्सरको ब्याट्री र साँघुरो रेडियो स्पेक्ट्रम छिट्टै सिध्याउने हुँदा हल्का IoT प्रोटोकल अनिवार्य छन् ।',
      sections: [
        [
          '१. MQTT v5 (TCP) बनाम CoAP (४–बाइट UDP/DTLS)',
          'लगातार विद्युत् भएका मिटरमा **MQTT v5** ले **Shared Subscriptions** बाट लोड बाँड्छ र **QoS 2** ले ठ्याक्कै–एकपटक सन्देश सुनिश्चित गर्छ । ब्याट्रीमा चल्ने सेन्सरमा **CoAP** ले UDP माथि जम्मा **४–बाइट हेडर** र DTLS सुरक्षा दिई अति कम ऊर्जा खान्छ ।',
        ],
        [
          '२. OMA LwM2M द्वारा उपकरण तथा FOTA व्यवस्थापन',
          'CoAP माथि आधारित **LwM2M** ले मानकीकृत वस्तु मोडेल प्रयोग गरी विभिन्न भेन्डरका मिटरमा सुरक्षित **डेल्टा फर्मवेयर अपडेट (FOTA)** र ब्याट्री निगरानी एउटै प्रणालीबाट चलाउँछ ।',
        ],
      ],
      conclusion:
        'ब्रोकर स्केलिङका लागि MQTT v5 र कम ऊर्जा सेन्सर/FOTA का लागि CoAP+LwM2M सर्वोत्तम जोडी हुन् ।',
    },
    rubric: [
      ['Contrasted MQTT v5 TCP Shared Subscriptions/QoS 2 with 4-byte UDP/DTLS CoAP for PSM nodes.', 'MQTT v5 Shared Subscription/QoS 2 र CoAP को ४–बाइट UDP/DTLS तुलना गरिएको ।'],
      ['Integrated OMA LwM2M standardized object models for cross-vendor delta FOTA updates.', 'OMA LwM2M वस्तु मोडेल र FOTA अद्यावधिक समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5127',
    subject: 'Wireless Signal Processing (DSP)',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Digital Signal Processing & 5G PHY',
    sourcePath: NTC_PDF,
    en: {
      title: 'OFDM Peak-to-Average Power Ratio (PAPR) Mitigation & Adaptive MMSE/DFE Channel Equalization',
      question:
        'High Peak-to-Average Power Ratio (PAPR) in downlink OFDM pushes BTS high-power amplifiers (HPAs) into nonlinear clipping and battery drain on handsets, while fast-fading mountain valleys distort symbols. Explain PAPR mitigation and adaptive equalization.',
      introduction:
        'Maintaining high RF power-amplifier efficiency without spectral regrowth is one of the central DSP challenges in 4G/5G physical layers.',
      sections: [
        [
          '1. Why OFDM Suffers High PAPR & Mitigation Techniques',
          'Summing $N$ independent subcarriers in phase creates rare amplitude spikes proportional to $N$ (**PAPR $\\propto 10\\log_{10}N$**, often >10 dB)—forcing HPAs to back off far below saturation (killing battery/power efficiency) or cause out-of-band intermodulation distortion. Mitigation spans **3GPP DFT-s-OFDM (SC-FDMA)** on mobile uplinks flattening single-carrier envelopes, **Selected Mapping (SLM) / Partial Transmit Sequences (PTS)** scrambling phase vectors, and **Digital Pre-Distortion (DPD) + Crest Factor Reduction (CFR)** at gNodeBs.',
        ],
        [
          '2. Frequency-Domain MMSE vs Decision-Feedback Equalization (DFE)',
          'Inside multipath channels, naive **Zero-Forcing (ZF)** boosts noise catastrophically at deep spectral nulls (`1/H(f)`). **MMSE Equalizers** minimize mean-square error combining noise variance regularization (`H*/(|H|^2 + σ_n^2)`), while **DFE** subtracts post-cursor Inter-Symbol Interference cleanly using prior decoded symbols.',
        ],
      ],
      conclusion:
        'DFT-s-OFDM uplinks, DPD/CFR downlink linearization, and regularized MMSE equalizers maximize 5G range and power efficiency.',
    },
    ne: {
      title: 'OFDM को उच्च PAPR (Peak-to-Average Power Ratio) न्यूनीकरण र MMSE/DFE च्यानल इक्वलाइजेसन',
      question:
        'OFDM सिग्नलमा उच्च PAPR ले टावर एम्प्लिफायर (HPA) र मोबाइल ब्याट्रीमा भार पार्दछ र पहाडी मल्टिपाथले सिम्बोल बिगार्दछ । PAPR न्यूनीकरण र MMSE/DFE इक्वलाइजेसन व्याख्या गर्नुहोस् ।',
      introduction:
        'रेडियो एम्प्लिफायरलाई नन–लिनियर विकृतिबिना उच्च दक्षतामा चलाउन र मल्टिपाथ त्रुटि सच्याउन DSP प्रविधि आवश्यक पर्दछ ।',
      sections: [
        [
          '१. OFDM PAPR को कारण र न्यूनीकरण विधि',
          '$N$ सबक्यारियर एकै फेजमा जोडिँदा उच्च शिखर शक्ति (PAPR) बन्छ जसले HPA लाई ब्याक–अफ गराउँछ । मोबाइल अपलिङ्कमा **DFT-s-OFDM (SC-FDMA)**, टावरमा **DPD (Digital Pre-Distortion) र CFR**, तथा **SLM/PTS** फेज रोटेसनले PAPR र छिमेकी च्यानल विकृति घटाउँछन् ।',
        ],
        [
          '२. Zero-Forcing बनाम MMSE र DFE इक्वलाइजेसन',
          'सरल Zero-Forcing ले गहिरो फेदिङमा आवाज (Noise) धेरै बढाउँछ; **MMSE इक्वलाइजर** ले आवाज सन्तुलन राखेर सच्याउँछ र **DFE** ले अघिल्लो डिकोड गरिएको सिम्बोलबाट ISI घटाउँछ ।',
        ],
      ],
      conclusion:
        'DFT-s-OFDM, DPD/CFR र MMSE इक्वलाइजेसनले 5G सिग्नल गुणस्तर र ऊर्जा बचत सँगै सुनिश्चित गर्दछन् ।',
    },
    rubric: [
      ['Explained N-subcarrier PAPR spikes and DFT-s-OFDM, SLM/PTS, and DPD/CFR solutions.', 'PAPR कारण र DFT-s-OFDM, SLM/PTS तथा DPD/CFR समाधान लेखिएको ।'],
      ['Contrasted Zero-Forcing noise amplification against regularized MMSE and DFE equalizers.', 'ZF को आवाज वृद्धि विरुद्ध MMSE र DFE इक्वलाइजेसन तुलना गरिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5128',
    subject: 'Hardware Acceleration & SmartNICs',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Embedded, FPGA & Telco Acceleration',
    sourcePath: NTC_PDF,
    en: {
      title: 'HLS Pipelining, AXI-Stream Dataflow & SmartNIC/DPU Hardware Offload in Telco Clouds',
      question:
        'Running IPSec encryption, Open vSwitch (OVS) routing, and 5G LDPC decoding on host x86 server cores burns up to 30% of data-center CPUs—known as the "datacenter tax." Explain SmartNIC/DPU offloads and FPGA HLS AXI-Stream pipelining.',
      introduction:
        'Hardware-offloaded Data Processing Units (DPUs) and custom FPGA streaming pipelines reclaim valuable host CPU cores for revenue-generating workloads.',
      sections: [
        [
          '1. Reclaiming the "Datacenter Tax" With SmartNICs / DPUs',
          'Modern **DPUs / Infrastructure Processing Units (IPUs)** combine multi-core ARM CPUs with ASIC engines directly on the PCIe network card—offloading **OVS/VXLAN virtual switching, inline IPsec/TLS crypto, NVMe-oF storage virtualization, and hardware PTP telemetry** off host x86 CPUs completely while creating an air-gapped control boundary between tenant VMs and cloud hypervisor infrastructure.',
        ],
        [
          '2. FPGA High-Level Synthesis (HLS) & AXI-Stream Dataflow',
          'When building custom FPGA packet filters or baseband LDPC blocks in C/C++, **HLS pragmas (`#pragma HLS PIPELINE II=1`, `#pragma HLS DATAFLOW`)** connect tasks via lock-free **`AXI4-Stream` FIFOs**—launching a fresh 512-bit packet every single clock cycle (Initiation Interval = 1) for deterministic multi-hundred-Gbps line rates.',
        ],
      ],
      conclusion:
        'DPU inline virtualization and `II=1` AXI-Stream FPGA pipelines crush host CPU overhead while boosting hypervisor isolation.',
    },
    ne: {
      title: 'FPGA HLS पाइपलाइनिङ (AXI-Stream) र टेलिकम क्लाउडमा SmartNIC/DPU हार्डवेयर अफलोड',
      question:
        'सर्भरको मुख्य x86 CPU को ३०% शक्ति IPsec, भर्चुअल स्विच (OVS) र प्याकेट फर्वार्डिङमै खेर गइरहेको छ । SmartNIC/DPU अफलोड र FPGA HLS AXI-Stream पाइपलाइन व्याख्या गर्नुहोस् ।',
      introduction:
        'नेटवर्किङ र क्रिप्टोग्राफीका नियमित भारलाई विशेष हार्डवेयर चिपमा सारेर मुख्य प्रोसेसर जोगाउनु आधुनिक क्लाउडको प्रमुख रणनीति हो ।',
      sections: [
        [
          '१. SmartNIC / DPU द्वारा "डाटासेन्टर ट्याक्स" उन्मूलन',
          '**DPU/IPU** कार्डले **OVS/VXLAN स्विचिङ, इनलाइन IPsec/TLS र NVMe-oF** लाई मुख्य CPU बाट हटाएर हार्डवेयरमै चलाउँछ र प्रयोगकर्ता VM तथा हाइपरभाइजरबीच कडा सुरक्षा पर्खाल खडा गर्दछ ।',
        ],
        [
          '२. FPGA HLS र `AXI4-Stream` (`II=1`) डेटाफ्लो',
          'FPGA मा C/C++ बाट छिटो हार्डवेयर ब्लक बनाउन `#pragma HLS PIPELINE II=1` र **`AXI4-Stream` FIFO** प्रयोग गर्दा हरेक घडी चक्रमा (Clock Cycle) एक नयाँ प्याकेट प्रशोधित भई १००+ Gbps गति हासिल हुन्छ ।',
        ],
      ],
      conclusion:
        'DPU हार्डवेयर अफलोड र `II=1` AXI-Stream पाइपलाइनले सर्भर दक्षता र सुरक्षा दुवै एकसाथ उकास्दछन् ।',
    },
    rubric: [
      ['Showed DPU/SmartNIC offloading OVS, inline crypto, and storage with hypervisor isolation.', 'DPU बाट OVS, क्रिप्टो, भण्डारण अफलोड र सुरक्षा पृथकीकरण स्पष्ट पारिएको ।'],
      ['Explained HLS II=1 pipelining and AXI4-Stream FIFO dataflow throughput.', 'HLS II=1 र AXI4-Stream FIFO थ्रुपुट व्याख्या गरिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5129',
    subject: 'Edge Computer Vision & Telecom Inspection',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — AI, Embedded Edge & Operations',
    sourcePath: NTC_PDF,
    en: {
      title: 'Edge Computer Vision for Telecom Ops: Drone Tower Inspection With Quantized YOLO & ONNX Runtime',
      question:
        'Climbing 50-meter mountain lattice towers manually for visual rust, loose bolt, and antenna-tilt checks risks technician lives and delays audits. Design an edge drone inspection pipeline using INT8-quantized YOLO and ONNX Runtime.',
      introduction:
        'Lightweight quantized vision models turn routine drone flights into automated, repeatable preventive tower maintenance.',
      sections: [
        [
          '1. Domain Dataset, Synthetic Augmentation & Edge Object Detection',
          'Fine-tune lightweight anchor-free detectors (**YOLOv8n/v10n** + oriented bounding boxes) over high-resolution drone imagery labeled for rusted guy-wires, corroded RF feeder clamps, bird nests, and misaligned antenna azimuths—applying snow/fog/glare augmentations mirroring Nepal’s Himalayan ridges.',
        ],
        [
          '2. INT8 Post-Training Quantization, ONNX Runtime & Offline Field Sync',
          'Export FP32 weights cleanly into **ONNX / TensorRT**, running **INT8 Static Calibration** (cutting model size 4× and accelerating Jetson Orin Nano / NPU edge inference 3× with <1% mAP drop) so drones flag severe defects **in real time mid-flight without cloud 4G**, syncing geotagged anomaly reports into the NOC GIS once back online.',
        ],
      ],
      conclusion:
        'INT8-quantized YOLO models running offline on edge ONNX/TensorRT NPUs automate mountain tower safety inspections without risking climbers.',
    },
    ne: {
      title: 'टेलिकम टावर मर्मतमा एज कम्प्युटर भिजन: क्वान्टाइज्ड YOLO र ONNX Runtime ड्रोन निरीक्षण',
      question:
        '५० मिटर अग्ला पहाडी टावरमा खिया, खुकुलो नटबोल्ट र एन्टेना झुकाव हेर्न मान्छे चढाउँदा ज्यान जोखिम र ढिलाइ हुन्छ । INT8 YOLO र ONNX Runtime मा आधारित ड्रोन निरीक्षण प्रणाली डिजाइन गर्नुहोस् ।',
      introduction:
        'ड्रोन र हल्का क्वान्टाइज्ड AI मोडेलले दुर्गम टावरहरूको सुरक्षा जाँचलाई छिटो, सुरक्षित र प्रमाणमा आधारित बनाउँछन् ।',
      sections: [
        [
          '१. टावर त्रुटि पहिचान मोडेल र हिमाली मौसम अनुकूलन',
          'खिया लागेको तार, खुकुलो क्ल्याम्प र चराको गुँड चिन्ने **YOLOv8n/v10n** मोडेललाई कुहिरो, हिउँ र चहकिलो घामको डेटामा तालिम दिइन्छ ।',
        ],
        [
          '२. INT8 क्वान्टाइजेसन र अफलाइन ONNX/TensorRT एज इन्फरेन्स',
          'मोडेललाई **ONNX / TensorRT** मा **INT8 क्वान्टाइजेसन** (४ गुणा सानो र ३ गुणा छिटो) गरी ड्रोनकै एज चिपमा इन्टरनेटबिनै उडानमै खराबी पत्ता लगाई पछि जिओ–ट्याग रिपोर्ट NOC मा सिङ्क गरिन्छ ।',
        ],
      ],
      conclusion:
        'INT8 क्वान्टाइज्ड YOLO र एज ONNX ले इन्जिनियरको ज्यान जोखिम घटाउँदै टावर मर्मतलाई डिजिटल बनाउँछ ।',
    },
    rubric: [
      ['Tailored lightweight YOLO detectors to rusted clamps, azimuth tilt, and Himalayan glare.', 'हल्का YOLO र टावर त्रुटि/मौसम अनुकूलन स्पष्ट पारिएको ।'],
      ['Applied INT8 ONNX/TensorRT quantization enabling offline mid-flight drone inference.', 'INT8 क्वान्टाइजेसन र अफलाइन ONNX एज प्रशोधन उल्लेख गरिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5130',
    subject: 'Data Privacy Engineering',
    marks: 5,
    sourceTitle: 'Privacy Act 2075 & NTC Syllabus — Data Science & Security',
    sourcePath: ETA_PDF,
    en: {
      title: 'Differential Privacy ($\epsilon$-DP), k-Anonymity & Mobility Heatmaps Without Individual Tracking',
      question:
        'Urban planners and disaster agencies request NTC tower-ping footfall data for smart transport and earthquake crowd relief, yet stripping phone numbers alone ("naive anonymization") allows trivial re-identification via 4 spatiotemporal points. Apply k-Anonymity and Differential Privacy.',
      introduction:
        'Four cell-tower timestamps uniquely identify 95% of mobile users; mathematically bounded privacy is essential before sharing mobility analytics.',
      sections: [
        [
          '1. Why Naive Hashing & k-Anonymity Alone Fall Short',
          'Simply hashing MSISDNs fails completely because home–work commute trajectories remain unique fingerprints, while basic **$k$-anonymity / $l$-diversity** still buckles against linkage or homogeneity background attacks on sparse rural cells.',
        ],
        [
          '2. $\\epsilon$-Differential Privacy (Laplace/Gaussian Noise) & Privacy Budgets',
          'Before releasing municipal footfall or disaster displacement dashboards, aggregate counts strictly inside tower grids suppressing small cells (`<15 users`), inject calibrated **Laplace / Gaussian noise** scaled to query sensitivity divided by privacy budget **$\\epsilon$** ($\\Delta f / \\epsilon$), and enforce a cumulative **Privacy Budget Accountant** halting repetitive differencing queries.',
        ],
      ],
      conclusion:
        'Pairing spatial aggregation thresholds with mathematically proven $\\epsilon$-Differential Privacy unlocks civic mobility insights while honoring Nepal’s Privacy Act.',
    },
    ne: {
      title: 'डिफरेन्सियल प्राइभेसी ($\epsilon$-DP), k-Anonymity र व्यक्तिगत ट्र्याकिङरहित मोबिलिटी नक्सा',
      question:
        'यातायात र विपद् राहतका लागि टेलिकम टावर डेटा साझा गर्दा फोन नम्बर मेटाए पनि ४ लोकेसनबाट व्यक्ति सजिलै चिनिन्छन् । k-Anonymity र Differential Privacy ले कसरी गोपनीयता जोगाउँछन् ?',
      introduction:
        'मोबाइल प्रयोगकर्ताको घर–कार्यालय यात्रा ढाँचा अद्वितीय औँठाछाप जस्तै हुने हुँदा सामान्य नाम/नम्बर लुकाउनु पर्याप्त हुँदैन ।',
      sections: [
        [
          '१. ह्यास र k-Anonymity को कमजोरी',
          'MSISDN ह्यास गरे पनि यात्राको समय–स्थानबाट ९५% व्यक्ति पत्ता लाग्छन् र कम जनसङ्ख्या भएका टावरमा साधारण $k$-anonymity लिङ्केज आक्रमणमा कमजोर हुन्छ ।',
        ],
        [
          '२. $\\epsilon$-Differential Privacy र प्राइभेसी बजेट',
          'कम जनसङ्ख्याका सेल दबाउँदै परिणाममा संवेदनशीलताअनुसार गणितीय **Laplace/Gaussian न्वाइज ($\\Delta f / \\epsilon$)** मिसाउने र एकै प्रश्न दोहोर्‍याएर साँचो मान निकाल्न नदिन **Privacy Budget** सीमा तोक्ने गरिन्छ ।',
        ],
      ],
      conclusion:
        'समूहीकृत सीमा र $\\epsilon$-Differential Privacy ले गोपनीयता ऐन २०७५ पालना गर्दै विपद् र सहरी योजनामा सुरक्षित डेटा उपलब्ध गराउँछन् ।',
    },
    rubric: [
      ['Demonstrated why MSISDN hashing and naive k-anonymity fail against trajectory uniqueness.', 'ह्यास र k-anonymity यात्रा ढाँचामा असफल हुने कारण स्पष्ट पारिएको ।'],
      ['Applied Laplace/Gaussian epsilon-DP noise calibrated to sensitivity plus privacy budgets.', 'Laplace/Gaussian न्वाइज, प्राइभेसी बजेट र साना सेल दमन सुझाइएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5131',
    subject: 'Cloud FinOps & GPU Resource Governance',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Cloud Architecture & Resource Optimization',
    sourcePath: NTC_PDF,
    en: {
      title: 'Kubernetes Karpenter Consolidation, Fault-Tolerant Spot CDR Jobs & GPU MIG Partitioning',
      question:
        'Enterprise telco clouds hemorrhage capital when idle Kubernetes nodes sit 20% utilized and an expensive 80 GB H100 GPU gets pinned entirely to one tiny 5% OCR pod. Design technical FinOps optimizations using Karpenter, Spot/Preemptible pools, and NVIDIA MIG.',
      introduction:
        'Modern cloud FinOps turns static over-provisioned virtual clusters into tightly bin-packed, fractionally shared compute fabrics.',
      sections: [
        [
          '1. Dynamic Bin-Packing With Karpenter & Spot Batch Offloading',
          'Replace sluggish Cluster Autoscaler static NodeGroups with **Karpenter** provisioning exact right-sized VM shapes within seconds during load bursts and actively **consolidating under-utilized nodes** during night troughs. Route fault-tolerant Spark/Flink nightly **CDR ETL batch replays onto Spot/Preemptible pools** (60–80% cheaper) using checkpointed S3 state and termination-notice graceful drains.',
        ],
        [
          '2. Fractional AI Utilization via NVIDIA MIG & Time-Slicing',
          'Instead of letting a lightweight document-KYC OCR microservice lock an entire H100 GPU, split the silicon cleanly using **Hardware Multi-Instance GPU (MIG)** into up to **7 isolated GPU instances** (dedicated SM cores + HBM memory + fault boundaries) so 7 independent internal AI services run safely on one card.',
        ],
      ],
      conclusion:
        'Karpenter node consolidation, checkpointed Spot ETL batches, and hardware MIG partitioning double compute ROI without throttling SLAs.',
    },
    ne: {
      title: 'कुबरनेटिस Karpenter, Spot ब्याच CDR कार्य र GPU MIG विभाजनद्वारा क्लाउड FinOps बचत',
      question:
        'केवल २०% मात्र चल्ने निष्क्रिय नोड र सानो OCR पडले पूरै ८० GB H100 GPU ओगट्दा टेलिकम क्लाउड लागत चुलिन्छ । Karpenter, Spot पुल र NVIDIA MIG बाट कसरी खर्च घटाइन्छ ?',
      introduction:
        'प्राविधिक FinOps ले खाली बसेको कम्प्युट र ग्राफिक्स क्षमतालाई स्वचालित रूपले खाँदेर (Bin-Packing) क्लाउड खर्च आधा झार्दछ ।',
      sections: [
        [
          '१. Karpenter कन्सोलिडेसन र Spot ब्याच CDR',
          '**Karpenter** ले मागअनुसार तुरुन्त सही साइजको नोड थप्ने र राति खाली हुँदा नोडहरू एकीकृत (Consolidate) गर्ने गर्छ । रात्रिबेलुकी चल्ने Spark CDR ब्याच काम चेकपोइन्टसहित **६०–८०% सस्तो Spot नोड** मा चलाइन्छ ।',
        ],
        [
          '२. NVIDIA MIG (Multi-Instance GPU) हार्डवेयर विभाजन',
          'एउटै सानो KYC/OCR पडलाई पूरै GPU नदिई **NVIDIA MIG** ले एउटा कार्डलाई हार्डवेयर तहमै अलग मेमोरी र कोरसहित **७ सुरक्षित भागमा** बाँडी बहु–सेवा चलाउँछ ।',
        ],
      ],
      conclusion:
        'Karpenter, Spot ब्याच र GPU MIG विभाजनले कार्यसम्पादन नघटाई क्लाउड तथा AI पूर्वाधार लागत अत्यधिक घटाउँछन् ।',
    },
    rubric: [
      ['Used Karpenter dynamic consolidation plus checkpointed Spot pools for fault-tolerant CDR ETL.', 'Karpenter कन्सोलिडेसन र चेकपोइन्ट Spot ETL स्पष्ट पारिएको ।'],
      ['Applied hardware NVIDIA MIG up-to-7 isolated GPU slices eliminating idle VRAM waste.', 'हार्डवेयर NVIDIA MIG ७–भाग विभाजनद्वारा GPU बचत लेखिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5132',
    subject: 'Legacy Modernization & Zero-Downtime Cutover',
    marks: 10,
    sourceTitle: 'NTC Level 7 Syllabus — Enterprise Systems & Migration',
    sourcePath: NTC_PDF,
    en: {
      title: 'Zero-Downtime Telecom Database Cutover: Dual-Write Shadowing, Billing Reconciliation & Rollbacks',
      question:
        'Migrating 20 million live prepaid/postpaid subscriber ledgers off a 15-year-old legacy Oracle/mainframe billing stack onto a new cloud-native microservices platform cannot afford a weekend outage or one-paisa balance mismatch. Architect a bulletproof zero-downtime cutover.',
      introduction:
        'Big-bang weekend cutovers fail catastrophically on carrier billing; continuous CDC verification, dark-traffic shadowing, and reversible ramp-ups eliminate migration cliff risks.',
      sections: [
        [
          '1. Expand-Contract Schema & Log-Based CDC Backfill (Zero Lock)',
          'Keep legacy Oracle live as Source-of-Truth initially. Stream live WAL/Redo transactions cleanly via **Debezium/GoldenGate CDC** into the new PostgreSQL/distributed cluster while backfilling 20M historical balances cleanly in throttled chunks—performing **continuous automated row-hash & sum checksum reconciliation** eliminating silent drift.',
        ],
        [
          '2. Dark-Launch Shadow Reads & Parity Diffing',
          'Mirror real production API read/rating traffic asynchronously (**Shadow/Dark Traffic**) to the new billing engine—comparing tariff math, tax rules, and promo deductions silently against legacy outputs in real time without returning new responses until **99.9999% exact paisa parity** holds across 14 continuous days.',
        ],
        [
          '3. Reverse-Sync Safe Canary Cohorts (1% → 10% → 100%)',
          'Flip write ownership progressively by subscriber cohort (`MSISDN % 100` feature flags)—starting with internal NTC staff test SIMs, then 1%, 10%, and 100%. Crucially, run **Reverse CDC sync** streaming new-stack writes *back* into the legacy database throughout the canary window.',
        ],
        [
          '4. Instant Sub-Minute Rollback Trigger & Decommission',
          'Because Reverse CDC keeps the old Oracle ledger warm and consistent, any unforeseen SLA or billing anomaly flips the gateway feature flag back cleanly in **<30 seconds with zero lost recharges**, decommissioning legacy only after a 30-day calm soak.',
        ],
      ],
      conclusion:
        'CDC continuous parity checks, shadow rating comparison, and Reverse-CDC canary cohorts transform frightening legacy billing cutovers into boring, reversible steps.',
    },
    ne: {
      title: 'शून्य–डाउनटाइम टेलिकम डाटाबेस कटओभर: छाया परीक्षण (Shadow), मिलान र तत्काल रोलब्याक',
      question:
        '२ करोड सक्रिय ग्राहकको बिलिङ प्रणालीलाई १५ वर्ष पुरानो लिगेसी Oracle बाट नयाँ क्लाउड प्लेटफर्ममा सार्दा सेवा बन्द नहुने र एक पैसा पनि फरक नपर्ने सुरक्षित कटओभर रणनीति डिजाइन गर्नुहोस् ।',
      introduction:
        'एकै रातमा पुरानो बन्द गरेर नयाँ खोल्ने "बिग–ब्याङ" तरिका अत्यन्त जोखिमपूर्ण हुन्छ; क्रमिक समक्रमण र उल्ट्याउन मिल्ने कटओभर नै सुरक्षित मार्ग हो ।',
      sections: [
        [
          '१. CDC प्रत्यक्ष समक्रमण र ब्यालेन्स ह्यास मिलान',
          'पुरानो Oracle चलिरहेकै अवस्थामा **Debezium/GoldenGate CDC** मार्फत नयाँ डाटाबेसमा वास्तविक–समय ट्रान्जेक्सन सार्दै २ करोड खाताको रकम योग र ह्यास निरन्तर भिडाउने ।',
        ],
        [
          '२. डार्क–ट्राफिक छाया पठन (Shadow Rating Parity)',
          'ग्राहकलाई नतिजा नदेखाई वास्तविक कल र रिचार्जको प्रतिलिपि नयाँ प्रणालीमा पठाई १४ दिनसम्म **९९.९९९९% पैसा–पैसा मिलान** प्रमाणित गर्ने ।',
        ],
        [
          '३. रिभर्स–CDC सहित चरणबद्ध क्यानरी (१% → १०% → १००%)',
          'सुरुमा कर्मचारी सिम अनि १%, १०% गर्दै क्रमशः ग्राहकलाई नयाँ प्रणालीमा सार्दा **Reverse CDC** चलाएर नयाँ लेखाइ पुरानोमा पनि पठाइराख्ने ।',
        ],
        [
          '४. ३०–सेकेन्डभित्र सुरक्षित रोलब्याक',
          'रिभर्स–CDC का कारण पुरानो प्रणाली अद्यावधिक नै रहने हुँदा कुनै समस्या आए **३० सेकेन्डमै शून्य रिचार्ज हानिबिना** पुरानोमा फर्कन सकिन्छ ।',
        ],
      ],
      conclusion:
        'CDC समक्रमण, छाया मिलान र रिभर्स–CDC सहितको क्यानरी कटओभरले विशाल टेलिकम रूपान्तरणलाई जोखिरहित बनाउँछ ।',
    },
    rubric: [
      ['Combined CDC live backfill with continuous hash/sum parity verification and shadow rating.', 'CDC समक्रमण, ह्यास मिलान र १४–दिने छाया परीक्षण स्पष्ट पारिएको ।'],
      ['Built progressive cohorts backed by Reverse CDC enabling <30-second lossless rollback.', 'क्यानरी चरण र शून्य–हानि रोलब्याकका लागि Reverse CDC सुझाइएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5133',
    subject: 'Telecom NOC Security & Privileged IAM',
    marks: 5,
    sourceTitle: 'Electronic Transactions Act 2063 & ISO/IEC 27001 Telecom Security',
    sourcePath: ETA_PDF,
    en: {
      title: 'Telecom NOC Identity Hardening: Privileged Access Management (PAM), JIT Bastions & Break-Glass',
      question:
        'In many telecom NOCs, multiple engineers share root `admin` passwords on core HLR/PCRF nodes or hold permanent standing admin privileges on production Kubernetes clusters—hindering audit accountability under ISO 27001 and ETA 2063. Design a PAM Zero-Standing-Privilege architecture.',
      introduction:
        'Shared generic root logins make insider sabotage and compromised engineer laptops untraceable; Zero-Standing-Privilege (ZSP) isolates every administrative action to one verified human ticket.',
      sections: [
        [
          '1. Eliminating Standing Root & Shared Credentials via PAM Vault + JIT',
          'Decommission shared `root`/`enable` passwords entirely. Route all NOC SSH, Kubernetes, and router access through a **Privileged Access Management (PAM) Bastion / HashiCorp Boundary** backed by hardware **FIDO2 MFA**. Engineers hold **zero standing production privileges**; accessing a live 5GC node requires an approved **ITSM Change Ticket** granting automated **Just-In-Time (JIT) ephemeral certificates/vault tokens** expiring in 60 minutes.',
        ],
        [
          '2. Immutable Session Recording & Split-Custody Break-Glass Accounts',
          'Capture tamper-proof **SSH/RDP keystroke & video session logs** shipped immediately to write-once SIEM storage; safeguard rare total-IdP-outage survival via offline hardware-sealed **Break-Glass accounts** split across two executives triggering instant out-of-band Pager/CISO alerts.',
        ],
      ],
      conclusion:
        'Ticket-tied JIT ephemeral credentials, immutable PAM bastion recordings, and dual-custody Break-Glass accounts close NOC insider threats cleanly.',
    },
    ne: {
      title: 'टेलिकम NOC सुरक्षा: Privileged Access Management (PAM), JIT बास्टियन र Break-Glass खाता',
      question:
        'टेलिकम NOC मा धेरै इन्जिनियरले एउटै साझा `root` पासवर्ड चलाउँदा वा सधैँका लागि एडमिन अधिकार राख्दा ISO 27001 अडिट र आन्तरिक सुरक्षा जोखिम बढ्छ । जिरो–स्ट्यान्डिङ–प्रिभिलेज PAM संरचना बनाउनुहोस् ।',
      introduction:
        'साझा एडमिन पासवर्डले कुन व्यक्तिले कहिले के परिवर्तन गर्‍यो भन्ने जवाफदेहिता समाप्त पार्दछ ।',
      sections: [
        [
          '१. साझा रूट अन्त्य, PAM भल्ट र Just-In-Time (JIT) पहुँच',
          'सबै साझा `root` पासवर्ड हटाई FIDO2 MFA युक्त **PAM बास्टियन** बाट प्रवेश दिने; इन्जिनियरलाई स्थायी अधिकार नराखी स्वीकृत **परिवर्तन टिकट (ITSM)** का आधारमा ६० मिनेटमा सकिने **JIT अस्थायी टोकन** मात्र दिने ।',
        ],
        [
          '२. अपरिवर्तनीय सेसन रेकर्डिङ र Break-Glass सुरक्षा',
          'बास्टियनमा गरिएका हरेक कमान्ड र स्क्रिन **SIEM** मा सुरक्षित अभिलेख राख्ने तथा पूर्ण नेटवर्क अवरोधका लागि दुई उच्च अधिकारीको साझा अभिरक्षामा **Break-Glass आपत्कालीन खाता** (तत्काल अलर्टसहित) सुरक्षित राख्ने ।',
        ],
      ],
      conclusion:
        'टिकट–आधारित JIT पहुँच, सेसन रेकर्डिङ र दोहोरो Break-Glass नियन्त्रणले टेलिकम कोर NOC लाई आन्तरिक जोखिमबाट जोगाउँछन् ।',
    },
    rubric: [
      ['Replaced shared standing root with FIDO2 PAM bastions and ITSM ticket-scoped JIT tokens.', 'साझा रूट हटाई FIDO2 PAM, टिकट र JIT अस्थायी पहुँच स्पष्ट पारिएको ।'],
      ['Included immutable SIEM session recording and dual-custody Break-Glass emergency alerts.', 'सेसन रेकर्डिङ र दुई–अधिकारी Break-Glass अलर्ट समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5134',
    subject: 'Engineering Reliability & Delivery Metrics',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — DevOps & Site Reliability Engineering',
    sourcePath: NTC_PDF,
    en: {
      title: 'DORA Metrics, SLO Error Budgets & Automated Release Freeze Governance in Carrier IT',
      question:
        'Feature teams inside NTC’s digital apps wing push changes recklessly without stability checks, while overly conservative ops committees impose 6-month manual change freezes blocking bug fixes. Explain how DORA metrics and SLO Error Budgets resolve this dev-vs-ops deadlock.',
      introduction:
        'Objective reliability math aligns product velocity and network stability without subjective territorial fights.',
      sections: [
        [
          '1. Balancing Speed & Stability With the 4 DORA Metrics',
          'Measure engineering maturity objectively across four **DORA metrics**: **Deployment Frequency** & **Lead Time for Changes** (velocity) balanced strictly against **Change Failure Rate** (<5%) & **Mean Time to Recovery / MTTR** (<15 min via instant rollbacks)—preventing teams from gaming speed by shipping broken releases.',
        ],
        [
          '2. Mathematical SLO Error Budgets Replacing Arbitrary Freezes',
          'Agree jointly on a **99.95% Service Level Objective (SLO)** for the Self-Care/Top-Up API—yielding an explicit monthly **0.05% Error Budget** (~21.6 minutes downtime). While budget remains green, teams deploy freely via automated CI/CD; once budget burns past 100%, an **Automated Release Freeze** halts non-critical features forcing 100% engineering focus on reliability hardening.',
        ],
      ],
      conclusion:
        'DORA telemetry paired with shared SLO Error Budgets aligns developers and SREs behind fast yet rock-solid digital telecom releases.',
    },
    ne: {
      title: 'टेलिकम IT मा DORA मेट्रिक्स, SLO Error Budget र स्वचालित रिलिज–फ्रिज नीति',
      question:
        'सफ्टवेयर टोलीले हतारमा कोड पठाएर सेवा बिगारिरहने र अपरेसन टोलीले ६ महिनासम्म परिवर्तन रोकिदिने द्वन्द्व हटाउन DORA मेट्रिक्स र SLO Error Budget कसरी प्रयोग गरिन्छ ?',
      introduction:
        'वस्तुपरक विश्वसनीयता गणितले विकासको गति र प्रणाली स्थिरताबीचको राजनीतिक खिचातानीलाई अन्त्य गर्दछ ।',
      sections: [
        [
          '१. चार DORA मेट्रिक्सद्वारा गति र स्थिरता सन्तुलन',
          'डिप्लोयमेन्ट आवृत्ति र लिड–टाइम (गति) लाई **Change Failure Rate** र **MTTR** (पुनर्प्राप्ति समय) सँग जोडेर मापन गर्दा गुणस्तर नखस्काई छिटो डेलिभरी सम्भव हुन्छ ।',
        ],
        [
          '२. मनपरी फ्रिजको सट्टा गणितीय SLO Error Budget',
          '९९.९५% SLO तय गर्दा महिनाको **२१.६ मिनेट त्रुटि बजेट** बन्छ; बजेट छउन्जेल स्वतन्त्र डिप्लोय गर्न दिने र बजेट सकिनासाथ स्वचालित रूपमा नयाँ फिचर रोकी स्थिरीकरणमा केन्द्रित हुने नियम लगाइन्छ ।',
        ],
      ],
      conclusion:
        'DORA मेट्रिक्स र साझा SLO Error Budget ले डेभलपर र SRE टोलीलाई साझा लक्ष्यमा बाँध्दछ ।',
    },
    rubric: [
      ['Paired DORA velocity metrics with Change Failure Rate and MTTR quality guardrails.', 'चारै DORA मेट्रिक्सको गति र स्थिरता सन्तुलन व्याख्या गरिएको ।'],
      ['Used concrete 99.95% SLO Error Budgets to trigger objective automated freezes.', '९९.९५% SLO Error Budget र स्वचालित रिलिज–फ्रिज नीति लेखिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5135',
    subject: 'Capstone System Design Case Study',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'Disaster Risk Reduction Act 2074 & NTC Level 7 System Architecture',
    sourcePath: NTC_PDF,
    en: {
      title: 'Case Study / System Design: National Emergency Cell Broadcast (CBS) & Disaster Priority Network',
      question:
        'Minutes after a 7.8M earthquake hits central Nepal, millions of panic voice calls congest every 4G/5G RACH channel—blocking rescue commanders—while bulk SMS alerts lag 4 hours behind in queue. Architect Nepal Telecom’s resilient **Cell Broadcast System (CBS) + Disaster Priority Network** serving NDRRMA within 10 seconds.',
      introduction:
        'Congested SMSC store-and-forward queues fail catastrophically during disasters; national early warning demands congestion-immune Cell Broadcast channels paired with QoS preemption.',
      sections: [
        [
          '1. Why SMSC Fails & 3GPP Cell Broadcast (CBE → CBC → gNodeB/eNodeB) Architecture',
          'Point-to-point SMS queries HLR/UDM per subscriber and queues sequentially on saturated SDCCH/PCH channels—taking hours for 10 million phones. Instead, build a **CAP (Common Alerting Protocol v1.2)** API linking NDRRMA/DHM’s **Cell Broadcast Entity (CBE)** via geo-redundant private fiber + VSAT to NTC’s **Cell Broadcast Center (CBC)** pushing geo-fenced polygons over `SBc` (4G MME) and `N50` (5G AMF) straight to targeted BTS sectors in **<5 seconds** regardless of active call congestion.',
        ],
        [
          '2. 3GPP Unified Access Control (UAC) & Preemptive Rescue QoS (`5QI` / `ARP`)',
          'When earthquake panic floods RACH random access, broadcast **Access Class Barring (ACB) / UAC Categories** temporarily throttling routine consumer originations while exempting **AC 11–15 / Emergency Services**—assigning **Priority `QCI 1/65` (`5QI`)** and high **Allocation and Retention Priority (ARP)** preempting non-critical bandwidth cleanly for Army, Police, and hospital trauma responders.',
        ],
        [
          '3. Earthquake-Hardened Core, 72-Hour Power & Portable COWs',
          'Deploy geo-active-active **CBC + IMS nodes across Kathmandu (Seismic Zone V) and Kohalpur/Bhairahawa**, install **72-hour LFP + solar hybrid reserves** on critical anchor towers, and stage **Cell-on-Wheels (COW) + Ku-band VSAT/LEO flyaway kits** air-deployable to severed valleys.',
        ],
        [
          '4. Bilingual Alert UX & Security Authentication',
          'Require **mutual TLS + hardware HSM-signed CAP XML** blocking spoofed panic broadcasts, triggering distinct audible/vibration alerts in **Nepali + English** even on silent/do-not-disturb phones.',
        ],
      ],
      conclusion:
        'HSM-signed CAP Cell Broadcasts, UAC/ARP responder preemption, and dual-zone 72-hour power turn Nepal Telecom into an unbreakable national disaster lifeline.',
    },
    ne: {
      title: 'प्रकरण अध्ययन / प्रणाली डिजाइन: भूकम्प–प्रतिरोधी राष्ट्रिय Cell Broadcast (CBS) र विपद् प्राथमिकता नेटवर्क',
      question:
        '७.८ रेक्टरको भूकम्पपछि करोडौँ फोन कलले टावर जाम भएर उद्धार कमान्डरको कल नलाग्ने र सामान्य बल्क SMS ४ घण्टा ढिलो पुग्ने समस्या छ । १० सेकेन्डभित्रै सूचना पुग्ने CBS र विपद् प्राथमिकता सञ्जाल डिजाइन गर्नुहोस् ।',
      introduction:
        'विपद्का बेला एक–एक नम्बरमा जाने SMS पूर्णतः विफल हुन्छ; भिड र जामबाट प्रभावित नहुने ३GPP Cell Broadcast र प्राथमिकता QoS नै जीवनरक्षक विकल्प हुन् ।',
      sections: [
        [
          '१. SMSC को विफलता र Cell Broadcast (CBE → CBC → RAN) प्रणाली',
          'सामान्य SMS ले HLR सोध्दै एक–एक पठाउँदा घण्टौँ लाग्छ । NDRRMA/मौसम विभागको **CAP v1.2 CBE** बाट टेलिकमको **CBC** हुँदै **`SBc`/MME र `N50`/AMF** मार्फत लक्षित टावर क्षेत्रमा **५ सेकेन्डभित्रै** लाखौँ फोनमा एकैसाथ अलर्ट प्रसारण गर्ने ।',
        ],
        [
          '२. Access Class Barring / UAC र उद्धार प्राथमिकता QoS (`ARP/5QI`)',
          'सञ्जाल जाम हुँदा सामान्य कललाई अस्थायी रूपमा सीमित (**ACB/UAC**) गरी सेना, प्रहरी र अस्पतालका सिमलाई **उच्च ARP र `5QI` प्राथमिकता** द्वारा निर्बाध आवाज र डेटा सुनिश्चित गर्ने ।',
        ],
        [
          '३. भूकम्पीय दोहोरो कोर, ७२–घण्टे ऊर्जा र मोबाइल टावर (COW)',
          'काठमाडौँबाहिर भैरहवा/कोहलपुरमा सक्रिय–सक्रिय CBC राख्ने, मुख्य टावरमा **७२–घण्टे LFP/सोलार** र **Ku-ब्यान्ड VSAT सहितको सेल–अन–ह्विल्स (COW)** तयारी राख्ने ।',
        ],
        [
          '४. HSM हस्ताक्षर सुरक्षा र नेपाली–अङ्ग्रेजी साइरन अलर्ट',
          'नक्कली त्रास रोक्न **mTLS र HSM हस्ताक्षरित CAP सन्देश** मात्र स्वीकार गर्ने र साइलेन्ट फोनमा समेत नेपाली/अङ्ग्रेजी अलर्ट बज्ने बनाउने ।',
        ],
      ],
      conclusion:
        'HSM-सुरक्षित Cell Broadcast, UAC/ARP उद्धार प्राथमिकता र ७२–घण्टे ब्याकअपले विपद्मा नेपाल टेलिकमलाई राष्ट्रको जीवनरेखा बनाउँदछन् ।',
    },
    rubric: [
      ['Designed congestion-immune CAP v1.2 CBE -> CBC -> SBc/N50 Cell Broadcast under 5 seconds.', 'SMSC सीमा देखाई CAP CBE→CBC→SBc/N50 ५–सेकेन्ड प्रणाली डिजाइन गरिएको ।'],
      ['Integrated UAC/ACB rescue preemption, geo-redundant BH/KL core, 72h power, and HSM CAP auth.', 'UAC/ARP उद्धार प्राथमिकता, भैरहवा–काठमाडौँ कोर, ७२ घण्टे ऊर्जा र HSM सुरक्षा लेखिएको ।'],
    ],
  }),
];
