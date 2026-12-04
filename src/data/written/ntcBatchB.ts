import { ntcWQ } from './writtenFactory';
import type { WrittenQuestion } from './types';

const NTC_PDF =
  'https://psc.gov.np/site_uploads/course/20231110070338654dd5cad73731.pdf';

export const NTC_BATCH_B_QUESTIONS: WrittenQuestion[] = [
  ntcWQ({
    id: 'PSC-WR-5030',
    subject: 'Network Systems Programming',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Socket Internals & High-Concurrency Servers',
    sourcePath: NTC_PDF,
    en: {
      title: 'Linux Socket Scaling: `epoll` Edge vs Level Triggering, SYN Backlogs & Zero-Copy `sendfile`',
      question:
        'Why do naive `select`/`poll` loops stall under 100K concurrent telecom client sockets, and how do `epoll` (Edge vs Level Triggered), `somaxconn`/SYN cookies, and zero-copy `sendfile()`/`splice()` solve the C100K/C10M bottleneck?',
      introduction:
        'Every telecom push gateway and HTTP proxy lives or dies by how efficiently Linux multiplexes descriptors and moves bytes from NIC to socket.',
      sections: [
        [
          '1. `select`/`poll` $O(N)$ vs `epoll` $O(1)$ Ready-List & Trigger Modes',
          '`select`/`poll` copy and scan all $N$ file descriptors on every syscall; `epoll` keeps descriptors inside kernel red-black trees and returns *only* ready sockets in $O(k)$ time. **Level-Triggered (LT)** re-notifies while buffer data remains, whereas **Edge-Triggered (ET)** fires strictly on state transitions—requiring non-blocking loops draining `EAGAIN` completely to cut redundant syscalls.',
        ],
        [
          '2. Preventing Drops & Copy Overhead',
          'Tune `net.core.somaxconn` and `tcp_max_syn_backlog` (with `tcp_syncookies`) to prevent silent SYN handshake drops during bursty subscriber reconnects, and transfer static/media buffers straight from page cache or pipe buffers to NIC descriptors via zero-copy `sendfile()`/`splice()`, bypassing user-space round-trips.',
        ],
      ],
      conclusion:
        'Non-blocking `epoll` ET event loops, sized SYN backlogs, and zero-copy kernel paths scale carrier socket servers cleanly.',
    },
    ne: {
      title: 'Linux सकेट स्केलिङ: `epoll` Edge/Level मोड, SYN ब्याकलग र Zero-Copy `sendfile`',
      question:
        '१ लाख+ समवर्ती टेलिकम जडानमा `select`/`poll` किन ढिलो हुन्छन्? `epoll` (Edge र Level Triggered), `somaxconn`/SYN कुकीज र शून्य–प्रतिलिपि `sendfile()`/`splice()` ले C100K समस्या कसरी समाधान गर्दछन् लेख्नुहोस् ।',
      introduction:
        'टेलिकम पुस–गेटवे र प्रक्सी सर्भरको गति Linux कर्नेलले सकेट इभेन्ट र मेमोरी प्रतिलिपि कसरी व्यवस्थापन गर्दछ भन्नेमा निर्भर हुन्छ ।',
      sections: [
        [
          '१. `select`/`poll` को $O(N)$ सीमा र `epoll` को $O(1)$ रेडी–लिस्ट',
          '`select`/`poll` ले हरेक कलमा सबै $N$ डिस्क्रिप्टर स्क्यान गर्दछन्; `epoll` ले कर्नेलमै रेड–ब्ल्याक ट्रीमा राखी तयार भएका $k$ सकेट मात्र फर्काउँछ । **Level-Triggered** ले डेटा रहुन्जेल पुनः सूचना दिन्छ भने **Edge-Triggered** ले अवस्था परिवर्तनमा मात्र सूचना दिई नन–ब्लकिङ `EAGAIN` लुपमार्फत सिस्टम कल घटाउँछ ।',
        ],
        [
          '२. SYN प्याकेट ड्रप र मेमोरी प्रतिलिपि कटौती',
          'ग्राहक एकैसाथ जोडिँदा प्याकेट नखसोस् भनी `somaxconn` र `tcp_syncookies` ट्युन गर्ने तथा युजर–स्पेसमा डेटा नतानी पेज–क्यासबाट सिधै NIC मा पठाउन Zero-Copy `sendfile()`/`splice()` प्रयोग गरिन्छ ।',
        ],
      ],
      conclusion:
        'नन–ब्लकिङ `epoll` ET, पर्याप्त SYN क्यु र `sendfile()` ले उच्च–समवर्ती सकेट सर्भरलाई छिटो बनाउँछ ।',
    },
    rubric: [
      ['Contrasted select/poll O(N) scanning vs epoll O(k) red-black/ready-list & ET vs LT.', '`select`/`poll` बनाम `epoll` र Edge/Level ट्रिगरिङ स्पष्ट गरिएको ।'],
      ['Addressed somaxconn/syncookies burst defense and zero-copy sendfile/splice.', '`somaxconn`/SYN कुकीज र `sendfile()`/`splice()` शून्य–प्रतिलिपि समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5031',
    subject: 'Data Center Switching Fabrics',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Data Center Networking & EVPN-VXLAN',
    sourcePath: NTC_PDF,
    en: {
      title: 'Spine-Leaf EVPN-VXLAN Fabrics vs Legacy Spanning Tree (STP) in Telco Clouds',
      question:
        'Why have modern telecom private clouds replaced classic 3-tier Spanning Tree (STP) switching with **Spine-Leaf BGP EVPN-VXLAN** overlays—eliminating blocked backup links and East-West congestion?',
      introduction:
        'Classic enterprise STP was designed to prevent Layer-2 loops by disabling redundant links—wasting half of expensive data-center fiber capacity.',
      sections: [
        [
          '1. STP Limitations vs Clos Spine-Leaf ECMP Underlay',
          'STP/RSTP blocks redundant uplinks into passive standby, suffers broadcast-storm failures, and forces East-West microservice traffic up/down oversubscribed core layers. **Spine-Leaf Clos** topologies route Layer-3 ECMP across every spine path actively—giving predictable any-to-any 1–2 hop latency.',
        ],
        [
          '2. BGP EVPN Control Plane + VXLAN Encapsulation',
          'By encapsulating tenant Layer-2 frames inside UDP-based **VXLAN** (16M VNIs vs 4K VLAN limit) controlled cleanly by **MP-BGP EVPN** MAC/IP route distribution (with ARP suppression and anycast distributed gateways), telcos migrate VMs across racks seamlessly without brittle broadcast flooding.',
        ],
      ],
      conclusion:
        'Layer-3 Spine-Leaf ECMP paired with BGP EVPN-VXLAN delivers full multi-path bandwidth, 16M isolation tenants, and fast failover.',
    },
    ne: {
      title: 'टेलिकम डेटा सेन्टरमा स्पाइन–लिफ (Spine-Leaf) EVPN-VXLAN बनाम परम्परागत Spanning Tree (STP)',
      question:
        'आधुनिक टेलिकम क्लाउड डेटा सेन्टरले परम्परागत ३–तहको Spanning Tree (STP) त्यागेर **Spine-Leaf BGP EVPN-VXLAN** किन अपनाएका हुन्? ब्यान्डविथ उपयोग र East-West ट्राफिक सन्दर्भमा लेख्नुहोस् ।',
      introduction:
        'पुरानो STP प्रविधिले लेयर–२ लुप रोक्न जगेडा लिङ्क नै बन्द गरिदिने हुँदा महँगो डेटा–सेन्टर फाइबरको आधा क्षमता खेर जान्थ्यो ।',
      sections: [
        [
          '१. STP को अवरोध र लेयर–३ स्पाइन–लिफ ECMP अन्डरले',
          'STP ले रिडन्ड्यान्ट लिङ्क ब्लक गर्दछ र ब्रोडकास्ट आँधीको जोखिम राख्दछ; **Spine-Leaf Clos** मा सबै अपलिङ्क सक्रिय लेयर–३ ECMP बाट चल्ने हुँदा प्रत्येक र्‍याकबीच स्थिर १–२ हपको East-West गति प्राप्त हुन्छ ।',
        ],
        [
          '२. BGP EVPN कन्ट्रोल प्लेन र VXLAN ओभरले',
          '४,०९६ VLAN सीमा तोड्दै **VXLAN** ले १ करोड ६० लाख VNI दिन्छ र **BGP EVPN** ले ब्रोडकास्ट फ्लडिङ रोकी (ARP सप्रेशन र एनीकास्ट गेटवेसहित) MAC/IP रुट वितरण गरी लाइभ VM माइग्रेसन सहज बनाउँछ ।',
        ],
      ],
      conclusion:
        'स्पाइन–लिफ ECMP र EVPN-VXLAN ले डेटा सेन्टरको सम्पूर्ण फाइबर क्षमता, उच्च अलगाव र द्रुत फेलओभर दिन्छ ।',
    },
    rubric: [
      ['Contrasted STP link-blocking/flooding vs active Layer-3 ECMP Spine-Leaf Clos.', 'STP लिङ्क–ब्लक समस्या र स्पाइन–लिफ सक्रिय ECMP तुलना गरिएको ।'],
      ['Explained VXLAN 16M VNIs + BGP EVPN ARP suppression and anycast gateway.', 'VXLAN (१६M VNI) र BGP EVPN कन्ट्रोल प्लेन स्पष्ट गरिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5032',
    subject: 'Interior Gateway Routing',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — OSPF Multi-Area Architecture',
    sourcePath: NTC_PDF,
    en: {
      title: 'Scaling OSPF Across Regional Telecom Backbones: Multi-Area LSAs, Stub/NSSA & Summarization',
      question:
        'Running 800 regional PoP routers inside a single OSPF Area 0 triggers continuous Dijkstra SPF storms whenever one hill link flaps. Explain how Multi-Area OSPF design, LSA Types 1–7, Stub/NSSA areas, and ABR route summarization stabilize carrier IGPs.',
      introduction:
        'Link-state protocols require every router inside an area to hold an identical LSDB—making area partitioning essential at national scale.',
      sections: [
        [
          '1. LSA Scoping & Area Types',
          '**Router (Type 1)** and **Network (Type 2)** LSAs stay strictly inside their local area; Area Border Routers (ABRs) inject **Summary (Type 3)** routes across Area 0, while **ASBR Summary (Type 4)** and **External (Type 5)** propagate redistributed routes. Converting remote district spurs into **Totally Stubby** or **NSSA (Type 7 → 5)** areas strips thousands of external LSAs cleanly, leaving just a compact default route.',
        ],
        [
          '2. ABR VLSM Route Summarization & Fast Timers',
          'Assign contiguous regional `/20` IP blocks per province so ABRs advertise one aggregate Type-3 summary rather than dozens of `/28` link flaps—isolating local topology churn from national Area 0 SPF recalculations.',
        ],
      ],
      conclusion:
        'Hierarchical Area 0 design, Totally Stubby/NSSA edges, and contiguous ABR summarization keep national OSPF fast and flutter-free.',
    },
    ne: {
      title: 'क्षेत्रीय टेलिकम ब्याकबोनमा OSPF स्केलिङ: मल्टी–एरिया LSA (१–७), Stub/NSSA र समराइजेसन',
      question:
        'देशभरका ८०० PoP राउटर एउटै OSPF Area 0 मा राख्दा एउटा पहाडी लिङ्क फ्ल्याप हुँदासमेत सबैतिर SPF गणना आँधी आउँछ । मल्टी–एरिया OSPF, LSA प्रकार १–७, Stub/NSSA र ABR रुट समराइजेसनले नेटवर्क कसरी स्थिर पार्दछ लेख्नुहोस् ।',
      introduction:
        'लिङ्क–स्टेट प्रोटोकलमा एउटै एरियाका सबै राउटरले एउटै LSDB बोक्नुपर्ने भएकाले ठुलो नेटवर्कलाई एरिया विभाजन गर्नैपर्दछ ।',
      sections: [
        [
          '१. LSA प्रकार र Stub / NSSA एरिया डिजाइन',
          '**Type 1/2** LSA स्थानीय एरियाभित्रै सीमित रहन्छन्; ABR ले **Type 3** सार रुट Area 0 मा पठाउँछ र **Type 5** ले बाह्य रुट बोक्दछ । दुर्गम क्षेत्रीय एरियालाई **Totally Stubby** वा **NSSA (Type 7)** बनाउँदा हजारौँ बाह्य रुट हटेर सानो डिफल्ट रुट मात्र राउटरमा बस्दछ ।',
        ],
        [
          '२. ABR मा क्रमिक IP समराइजेसन र स्थायित्व',
          'हरेक प्रदेशमा नजिकका IP ब्लक मिलाएर ABR बाट एउटै सारांश रुट पठाउँदा स्थानीय लिङ्क अस्थिरताको असर राष्ट्रिय Area 0 मा पुग्दैन र मेमोरी/CPU सुरक्षित रहन्छ ।',
        ],
      ],
      conclusion:
        'स्तरीय एरिया विभाजन, Stub/NSSA किनारा र ABR समराइजेसनले राष्ट्रिय OSPF ब्याकबोनलाई स्थिर र तीव्र बनाउँछ ।',
    },
    rubric: [
      ['Mapped LSA Types 1–5/7 scopes and Totally Stubby/NSSA LSDB reduction.', 'LSA १–५/७ दायरा र Stub/NSSA बाट LSDB घट्ने प्रक्रिया लेखिएको ।'],
      ['Applied contiguous regional VLSM summarization at ABRs to contain flap storms.', 'ABR मा क्रमिक IP समराइजेसनबाट लिङ्क–फ्ल्याप अलगाव स्पष्ट गरिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5033',
    subject: 'BGP Policy & Routing Security',
    marks: 10,
    sourceTitle: 'NTC Level 7 Syllabus — Inter-Domain BGP Engineering & RPKI',
    sourcePath: NTC_PDF,
    en: {
      title: 'Carrier BGP Policy Control: Route Reflectors, Communities, Local-Pref/MED & RPKI ROV',
      question:
        'A single misconfigured BGP announcement from a peer once hijacked global traffic for hours. Explain how Nepalese Tier-1 ISPs scale internal iBGP using **Route Reflectors**, steer inbound/outbound transit via **Local-Pref / MED / Communities**, and stop hijacks with **RPKI Route Origin Validation (ROV)**.',
      introduction:
        'BGP runs solely on implicit inter-AS trust unless operators enforce strict IRR filtering and cryptographic RPKI validation.',
      sections: [
        [
          '1. Scaling iBGP & Traffic Steering Policy Levers',
          'Full-mesh iBGP requires $n(n-1)/2$ sessions; **Route Reflectors (RRs)** cluster peering cleanly (`ORIGINATOR_ID`/`CLUSTER_LIST` prevent loops). Outbound traffic selects highest **LOCAL_PREF** (preferring cheap local IXP NPIX peering over costly international transit); inbound traffic uses selective AS-Path prepending, **MED**, and upstream **BGP Communities** to signal preferred cross-border gateways.',
        ],
        [
          '2. Stopping Prefix Hijacks & Leaks With RPKI ROV & MANRS',
          'Publish cryptographic **ROAs (Route Origin Authorizations)** in APNIC authorizing exact origin ASNs and `maxLength` prefixes; deploy RPKI validators (Routinator/StayRTR) feeding edge eBGP routers to **Drop Invalid** announcements automatically alongside strict customer `max-prefix` and IRR prefix-list filters (MANRS compliance).',
        ],
      ],
      conclusion:
        'Redundant Route Reflectors, IXP-first Local-Pref communities, and RPKI Invalid-drop rules give national ISPs agile and hijack-proof routing.',
    },
    ne: {
      title: 'टेलिकम BGP नीति नियन्त्रण: रुट रिफ्लेक्टर, कम्युनिटी, Local-Pref/MED र RPKI हाइज्याक सुरक्षा',
      question:
        'गलत BGP घोषणाले देशभरको ट्राफिक अन्यत्र मोडिन (Hijack) सक्दछ । नेपाली ISP हरूले **Route Reflectors**, **Local-Pref/MED/Communities** बाट ट्राफिक नियन्त्रण तथा **RPKI ROV** बाट हाइज्याक कसरी रोक्दछन् व्याख्या गर्नुहोस् ।',
      introduction:
        'BGP प्रोटोकल परम्परागत रूपमा आपसी विश्वासमा चल्ने हुँदा क्रिप्टोग्राफिक प्रमाणीकरण र कडा नीति फिल्टरविना राउटिङ चुहावट वा हाइज्याक खतरा रहन्छ ।',
      sections: [
        [
          '१. iBGP रुट रिफ्लेक्टर र ट्राफिक नीति नियन्त्रण',
          'पूर्ण–मेस iBGP को $n(n-1)/2$ जटिलता घटाउन जोडी **Route Reflectors** (`ORIGINATOR_ID` लुप सुरक्षासहित) राखिन्छ; बाहिर जाने सस्तो NPIX पियरिङ रोज्न उच्च **LOCAL_PREF** र भित्रिने ट्राफिक मोड्न AS-Path Prepending, **MED** र **BGP Communities** प्रयोग गरिन्छ ।',
        ],
        [
          '२. RPKI ROV र MANRS बाट प्रिफिक्स हाइज्याक रोकथाम',
          'APNIC मा आधिकारिक **ROA (Route Origin Authorization)** प्रकाशित गरी एज राउटरमा RPKI भ्यालिडेटर जोडी ‘Invalid’ रुट स्वतः **Drop** गर्ने, ग्राहक पोर्टमा IRR प्रिफिक्स–लिस्ट र `max-prefix` सीमा लगाइनु अनिवार्य छ ।',
        ],
      ],
      conclusion:
        'रुट रिफ्लेक्टर, कम्युनिटी नीति र RPKI ‘Drop-Invalid’ फिल्टरिङले सुरक्षित र मितव्ययी इन्टरनेट राउटिङ सुनिश्चित गर्दछन् ।',
    },
    rubric: [
      ['Explained RR loop-prevention attributes plus Local-Pref (outbound) vs MED/Communities (inbound).', 'रुट रिफ्लेक्टर लुप एट्रिब्युट र Local-Pref/MED/कम्युनिटी ट्राफिक दिशा स्पष्ट गरिएको ।'],
      ['Detailed APNIC ROAs, RPKI ROV Drop-Invalid automation, and IRR/max-prefix MANRS guards.', 'APNIC ROA, RPKI ROV Invalid-Drop र IRR/`max-prefix` सुरक्षा समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5034',
    subject: 'IPv4 Exhaustion & CGNAT',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Carrier NAT & IPv6 Transition Mechanisms',
    sourcePath: NTC_PDF,
    en: {
      title: 'CGNAT (RFC 6598), IPv6 Transition (DS-Lite vs NAT64/DNS64) & Lawful Port-Block Logging',
      question:
        'With APNIC IPv4 blocks exhausted, how do Nepali telcos serve millions of LTE/FTTH subscribers safely using **Carrier-Grade NAT (CGNAT)**, **NAT64/DNS64** vs **DS-Lite**, while still answering law-enforcement IP attribution queries cleanly?',
      introduction:
        'Sharing one public IPv4 address across 32–64 households saves address space—yet breaks naive IP-based attribution and port-dependent apps unless engineered carefully.',
      sections: [
        [
          '1. CGNAT Architecture vs IPv6-Only Core (NAT64 / 464XLAT)',
          'CGNAT translates RFC 6598 (`100.64.0.0/10`) access pools onto shared public IPv4 addresses (using Endpoint-Independent Mapping + Hairpinning so P2P gaming works). Mobile 4G/5G networks increasingly run IPv6-only UEs reaching legacy IPv4 servers cleanly via **464XLAT / NAT64 + DNS64**, whereas FTTH residential routers commonly use **DS-Lite** (IPv4-in-IPv6 tunnels) to offload IPv4 routing from access BNGs.',
        ],
        [
          '2. Deterministic Port-Allocation Logging for Lawful Compliance',
          'Logging every transient TCP flow overwhelms syslog storage; deterministic **Port-Block Allocation (PBA)** pre-assigns fixed port chunks (e.g., 1,024 ports per session) so carriers log only session start/end blocks—cutting storage 99% while pinpointing exact subscribers under Nepal Police court warrants.',
        ],
      ],
      conclusion:
        'PBA-logged CGNAT bridges legacy access cleanly while 464XLAT/NAT64 carries mobile networks into native IPv6-only cores.',
    },
    ne: {
      title: 'CGNAT (RFC 6598), IPv6 रूपान्तरण (DS-Lite बनाम NAT64/464XLAT) र पोर्ट–ब्लक लगिङ',
      question:
        'IPv4 ठेगाना सकिएपछि टेलिकमले लाखौँ ग्राहकलाई **CGNAT**, **DS-Lite** र **NAT64/464XLAT** बाट कसरी सेवा दिन्छन्? साझा IP मा कानुनी अनुसन्धानका लागि सस्तो पोर्ट–ब्लक लगिङ (PBA) विधि लेख्नुहोस् ।',
      introduction:
        'एउटै पब्लिक IPv4 ठेगाना दर्जनौँ ग्राहकले साझा गर्दा कानुनी अपराध अनुसन्धानमा सही प्रयोगकर्ता पहिचान र गेमिङ एप स्थिरता जोगाउनु मुख्य चुनौती हो ।',
      sections: [
        [
          '१. CGNAT र IPv6–केन्द्रित NAT64/464XLAT तथा DS-Lite',
          'CGNAT ले RFC 6598 (`100.64.0.0/10`) लाई पब्लिक IPv4 मा अनुवाद गर्दछ; मोबाइल ४जी/५जी ले IPv6-only चलाएर **464XLAT/NAT64+DNS64** मार्फत पुरानो IPv4 साइट खोल्दछ भने FTTH मा **DS-Lite** (IPv4-in-IPv6 टनेल) प्रयोग हुन्छ ।',
        ],
        [
          '२. कानुनी अनुपालनाका लागि Port-Block Allocation (PBA)',
          'हरेक कनेक्सन लग गर्दा टेराबाइट डेटा भरिने हुँदा **PBA** बाट प्रत्येक सत्रलाई स्थिर पोर्ट–खण्ड (जस्तै १,०२४ पोर्ट) दिई सत्र सुरु–अन्त्य मात्र लग गरिन्छ—जसले ९९% स्टोरेज बचाउँदै अदालती पुर्जीमा सटीक ग्राहक पत्ता लगाउँछ ।',
        ],
      ],
      conclusion:
        'PBA लगिङसहितको CGNAT र 464XLAT/NAT64 ले न्यूनतम खर्चमा IPv6 संक्रमण र कानुनी पहिचान दुवै पूरा गर्दछन् ।',
    },
    rubric: [
      ['Distinguished RFC 6598 CGNAT, mobile NAT64/464XLAT, and FTTH DS-Lite transition paths.', 'RFC 6598 CGNAT, 464XLAT/NAT64 र DS-Lite सही छुट्याइएको ।'],
      ['Explained deterministic Port-Block Allocation slashing log volume by ~99% for compliance.', 'PBA पोर्ट–खण्ड लगिङबाट स्टोरेज बचत र कानुनी पहिचान स्पष्ट गरिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5035',
    subject: 'Enterprise VPN & Tunnel Cryptography',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Network Security & VPN Protocols',
    sourcePath: NTC_PDF,
    en: {
      title: 'IPsec (IKEv2 ESP Tunnel vs Transport), WireGuard & GRE-over-IPsec for Branch Connectivity',
      question:
        'Nepalese commercial banks run ATM and core-banking links across dual telco fiber and 4G links. Compare **GRE-over-IPsec** (IKEv2 ESP) against modern **WireGuard**, explaining MTU fragmentation traps and ESP Transport vs Tunnel modes.',
      introduction:
        'Choosing the wrong VPN encapsulation drops routing-protocol multicast or fragments banking packets silently across PPPoE links.',
      sections: [
        [
          '1. IPsec ESP Modes & Why GRE Pairs With IPsec',
          'Pure **IPsec ESP Tunnel** encrypts entire original IP headers + payloads for site-to-site gateways, whereas **Transport Mode** protects only L4 payloads (used end-to-end or inside **GRE-over-IPsec**). Because native IPsec drops OSPF/EIGRP multicast natively, wrapping **GRE** inside **IPsec ESP Transport** lets enterprise branches run dynamic OSPF failover cleanly over encrypted tunnels.',
        ],
        [
          '2. WireGuard Simplicity & MTU/MSS Clamping',
          '**WireGuard** shrinks 400K-line legacy IPsec/IKEv2 suites down to ~4K lines of modern kernel-space Noise/ChaCha20-Poly1305/Curve25519 crypto with roaming-friendly UDP stateless handshakes. Across all tunnels on 1492-byte PPPoE FTTH links, engineers MUST configure TCP **MSS Clamping** (`1360–1400` bytes) to defeat Path-MTU blackholes.',
        ],
      ],
      conclusion:
        'GRE-over-IPsec preserves enterprise dynamic routing while WireGuard delivers ultra-lean kernel crypto—both safeguarded by MSS clamping.',
    },
    ne: {
      title: 'सुरक्षित VPN संरचना: IPsec (IKEv2 ESP), GRE-over-IPsec र WireGuard तथा MTU समस्या',
      question:
        'नेपाली बैङ्क तथा शाखाले दोहोरो फाइबर/४जी लिङ्कमा VPN चलाउँछन् । IPsec ESP टनेल र ट्रान्सपोर्ट मोड, OSPF चलाउन GRE-over-IPsec को आवश्यकता र आधुनिक **WireGuard** तथा MTU/MSS Clamping को भूमिका लेख्नुहोस् ।',
      introduction:
        'गलत VPN इन्क्याप्सुलेसन छनोट गर्दा राउटिङ मल्टिकास्ट रोकिने र PPPoE लिङ्कमा प्याकेट फ्ग्याग्मेन्टेसनले कारोबार अड्किने समस्या आउँछ ।',
      sections: [
        [
          '१. IPsec ESP मोड र GRE-over-IPsec को औचित्य',
          '**ESP Tunnel** ले पूरा IP हेडरसहित इन्क्रिप्ट गर्दछ भने **Transport मोड** ले केवल पेलोड सुरक्षित गर्दछ । शुद्ध IPsec ले OSPF मल्टिकास्ट नबोक्ने भएकाले **GRE भित्र OSPF** राखी **IPsec ESP Transport** बाट इन्क्रिप्ट गर्दा गतिशील फेलओभर चल्दछ ।',
        ],
        [
          '२. आधुनिक WireGuard र MTU/MSS Clamping समाधान',
          '**WireGuard** ले जटिल IKEv2 को सट्टा करिब ४ हजार लाइनको छरितो Noise/ChaCha20-Poly1305 क्रिप्टो र रोमिङ–मैत्री UDP टनेल दिन्छ । १४९२–बाइट PPPoE लिङ्कमा टनेल हेडर थपिँदा प्याकेट नफसोस् भनी **TCP MSS Clamping (१३६०–१४०० बाइट)** अनिवार्य सेट गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'उद्यम डाइनामिक राउटिङमा GRE-over-IPsec र हल्का प्वाइन्ट–लिङ्कमा WireGuard दुवै MSS Clamping बाट स्थिर बन्दछन् ।',
    },
    rubric: [
      ['Distinguished ESP Tunnel vs Transport and explained GRE wrapper for OSPF multicast.', 'ESP टनेल/ट्रान्सपोर्ट भेद र OSPF मल्टिकास्टका लागि GRE-over-IPsec स्पष्ट गरिएको ।'],
      ['Contrasted lean WireGuard crypto and mandated TCP MSS Clamping over PPPoE links.', 'WireGuard आधुनिक क्रिप्टो र PPPoE मा TCP MSS Clamping अनिवार्यता समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5036',
    subject: 'Wireless LAN Engineering',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — IEEE 802.11ax/be Wireless Networks',
    sourcePath: NTC_PDF,
    en: {
      title: 'Wi-Fi 6 / 6E / 7 Engineering: OFDMA Resource Units, TWT, BSS Coloring & Multi-Link Operation',
      question:
        'In crowded stadiums, universities, and Kathmandu apartment towers, legacy CSMA/CA Wi-Fi collapses under airtime contention. Explain how Wi-Fi 6 (`802.11ax`) and Wi-Fi 7 (`802.11be`) fix dense wireless congestion.',
      introduction:
        'Legacy Wi-Fi wasted entire 80MHz channels transmitting tiny 100-byte TCP ACKs one client at a time; Wi-Fi 6/7 transforms WLAN into cellular-like scheduled access.',
      sections: [
        [
          '1. Wi-Fi 6 (`802.11ax`): OFDMA, BSS Coloring & TWT',
          '**UL/DL OFDMA** slices channels into fine-grained **Resource Units (RUs)** serving dozens of IoT/mobile clients simultaneously per TXOP; **BSS Coloring** tags overlapping neighbor AP frames spatially so co-channel APs transmit concurrently above adjusted thresholds; and **Target Wake Time (TWT)** schedules sleep intervals extending battery life dramatically.',
        ],
        [
          '2. Wi-Fi 7 (`802.11be`) Multi-Link Operation & Puncturing',
          'Wi-Fi 7 introduces 320MHz channels, 4096-QAM, **Preamble Puncturing** (carving around narrow interference rather than dropping an entire 160MHz channel), and **Multi-Link Operation (MLO)** aggregating 5GHz + 6GHz bands simultaneously for sub-2ms deterministic roaming and throughput.',
        ],
      ],
      conclusion:
        'Scheduled OFDMA RUs, BSS Coloring, Preamble Puncturing, and MLO bring deterministic carrier-grade density to indoor Wi-Fi.',
    },
    ne: {
      title: 'Wi-Fi 6 / 6E / 7 इन्जिनियरिङ: OFDMA, TWT, BSS Coloring र Multi-Link Operation (MLO)',
      question:
        'भीडभाडयुक्त कलेज, सभाहल र सहरका अपार्टमेन्टमा पुरानो CSMA/CA Wi-Fi किन जाम हुन्छ? Wi-Fi 6 (`802.11ax`) का OFDMA/BSS Coloring/TWT र Wi-Fi 7 (`802.11be`) को MLO ले कसरी सुधार गर्दछन् लेख्नुहोस् ।',
      introduction:
        'पुरानो Wi-Fi मा सानो प्याकेटका लागि पनि पूरा च्यानल एकल ग्राहकले रोक्ने हुँदा उच्च घनत्वमा कार्यक्षमता स्वात्तै घट्दथ्यो ।',
      sections: [
        [
          '१. Wi-Fi 6 का तीन स्तम्भ: OFDMA, BSS Coloring र TWT',
          '**OFDMA** ले च्यानललाई स–साना Resource Units (RUs) मा बाँडी एकैचोटि दर्जनौँ डिभाइसलाई सेवा दिन्छ; **BSS Coloring** ले छिमेकी AP को को–च्यानल सिग्नल छुट्याई समानान्तर प्रसारण बढाउँछ; र **TWT** ले डिभाइसको ब्याट्री आयु जोगाउँछ ।',
        ],
        [
          '२. Wi-Fi 7 को MLO र प्रियाम्बल पङ्क्चरिङ',
          'Wi-Fi 7 ले ४०९६-QAM, ३२० MHz च्यानल, **Preamble Puncturing** (बाधा भएको सानो भाग मात्र छलेर बाँकी च्यानल जोगाउने) र **MLO** मार्फत ५ GHz तथा ६ GHz ब्यान्ड एकैसाथ जोडी अति–कम लेटेन्सी दिन्छ ।',
        ],
      ],
      conclusion:
        'OFDMA समय–तालिका, BSS Coloring र MLO ले घना इनडोर Wi-Fi लाई उच्च गति र स्थिरता प्रदान गर्दछन् ।',
    },
    rubric: [
      ['Explained OFDMA Resource Units, spatial-reuse BSS Coloring, and TWT scheduling.', 'OFDMA RU, BSS Coloring र TWT ब्याट्री तालिकाकरण स्पष्ट गरिएको ।'],
      ['Covered Wi-Fi 7 320MHz/4K-QAM, Preamble Puncturing, and dual-band MLO.', 'Wi-Fi 7 को प्रियाम्बल पङ्क्चरिङ र MLO समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5037',
    subject: 'Open RAN & 5G Architecture',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Open RAN (O-RAN) Disaggregation',
    sourcePath: NTC_PDF,
    en: {
      title: 'Open RAN (O-RAN): Split 7.2x CU/DU/RU Disaggregation, eCPRI Fronthaul & Near-RT RIC',
      question:
        'Why do telecom operators pursue **O-RAN** to break single-vendor baseband lock-in—detailing the CU/DU/RU architectural splits (Option 2 vs 7.2x), strict eCPRI fronthaul timing budgets, and Near-Real-Time RIC `xApps`?',
      introduction:
        'Traditional RAN bundled proprietary radio units and baseband servers from one vendor; O-RAN standardizes open front/midhaul interfaces.',
      sections: [
        [
          '1. CU / DU / RU Disaggregation & Split 7.2x',
          'O-RAN splits gNodeB across **RU** (RF + Low-PHY), **DU** (High-PHY, MAC, RLC), and **CU** (PDCP, SDAP, RRC): Split **Option 2** (F1 midhaul between CU and DU) tolerates multi-millisecond fiber latency, whereas **Option 7.2x** fronthaul (`eCPRI` between RU and DU) balances RU antenna simplicity against strict **<100–250 $\\mu$s** one-way fiber propagation budgets (~10–20 km reach).',
        ],
        [
          '2. Intelligent RAN Control via Near-RT RIC & System Integration Risk',
          'A **Near-RT RIC** (10ms–1s loop over E2 interface) hosts third-party **xApps** for dynamic energy-saving cell sleep and load balancing—though telcos must manage multi-vendor system-integration complexity carefully.',
        ],
      ],
      conclusion:
        'Open 7.2x fronthaul and RIC `xApps` unlock vendor diversity and AI-driven energy efficiency—provided fiber fronthaul budgets are strictly met.',
    },
    ne: {
      title: 'ओपन रेन (O-RAN): स्प्लिट ७.२x CU/DU/RU विखण्डन, eCPRI फ्रन्टहल र Near-RT RIC',
      question:
        'एकल भेन्डर बन्देज तोड्न टेलिकमले **O-RAN** किन रोज्दछन्? CU/DU/RU विभाजन (Option 2 र 7.2x), eCPRI फ्रन्टहलको कडा समयसीमा तथा Near-RT RIC `xApps` को भूमिका लेख्नुहोस् ।',
      introduction:
        'परम्परागत बेस–स्टेसनमा हार्डवेयर र सफ्टवेयर एउटै भेन्डरसँग बाँधिएको हुन्छ; O-RAN ले खुला इन्टरफेसमार्फत बहु–भेन्डर प्रतिस्पर्धा खोल्दछ ।',
      sections: [
        [
          '१. CU/DU/RU विभाजन र Option 7.2x फ्रन्टहल सीमा',
          'gNodeB लाई **RU** (RF+Low-PHY), **DU** (High-PHY/MAC/RLC) र **CU** (PDCP/RRC) मा बाँडिन्छ: CU–DU बीचको Option 2 (F1) ले केही मिलिसेकेन्ड ढिलाइ सहन्छ, तर RU–DU बीचको **Option 7.2x (eCPRI)** फ्रन्टहलमा **१००–२५० $\\mu$s** भित्रकै कडा फाइबर लेटेन्सी र समय–समन्वयन अनिवार्य हुन्छ ।',
        ],
        [
          '२. Near-RT RIC xApps र एकीकरण चुनौती',
          '**Near-RT RIC** ले E2 इन्टरफेसबाट १०ms–१s चक्रमा ऊर्जा बचत (राति सेल सुताउने) र ट्राफिक सन्तुलन गर्ने `xApps` चलाउँछ, यद्यपि बहु–भेन्डर एकीकरण परीक्षण जटिल पक्ष हो ।',
        ],
      ],
      conclusion:
        'Option 7.2x र RIC `xApps` ले भेन्डर स्वतन्त्रता र ऊर्जा बचत दिन्छन्, तर फ्रन्टहल फाइबर दूरी र समय कडाईका साथ मिलाउनुपर्दछ ।',
    },
    rubric: [
      ['Mapped RU/DU/CU layers, Option 2 F1 midhaul, and 7.2x eCPRI <250us timing budget.', 'CU/DU/RU तह, Option 2 र 7.2x eCPRI फ्रन्टहल कडा समय–सीमा स्पष्ट गरिएको ।'],
      ['Explained Near-RT RIC E2 xApps (energy/load optimization) plus multi-vendor integration challenge.', 'Near-RT RIC `xApps` र बहु–भेन्डर एकीकरण चुनौती समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5038',
    subject: '5G Physical Layer & Antennas',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Massive MIMO & Smart Antenna Systems',
    sourcePath: NTC_PDF,
    en: {
      title: 'Massive MIMO & 3D Beamforming: TDD Channel Reciprocity, CSI Overhead & Pilot Contamination',
      question:
        'How do 64T64R Massive MIMO arrays multiply urban 5G spectral efficiency through spatial multiplexing—explaining why TDD leverages uplink-downlink **Channel Reciprocity** far better than FDD and what causes **Pilot Contamination**?',
      introduction:
        'Turning broad cell-sector broadcasts into pencil-thin spatial beams aimed straight at moving handsets unlocks massive urban capacity without extra spectrum.',
      sections: [
        [
          '1. Multi-User Beamforming & TDD Reciprocity Advantage',
          'Using 64-antenna active arrays (`64T64R`), precoders steer coherent constructive beams toward distinct users simultaneously on the same PRB (**MU-MIMO**), boosting SNR and slashing co-channel interference. In **TDD** (identical UL/DL frequency within coherence time), base stations measure uplink **SRS** sounding pilots directly to compute downlink beamforming weights via **Channel Reciprocity**—avoiding FDD’s massive downlink CSI-RS feedback overhead across 64 antennas.',
        ],
        [
          '2. Mitigating Pilot Contamination Across Dense Cells',
          'Because orthogonal uplink pilot sequences are finite, neighbor cells reusing identical SRS pilots confuse the gNodeB’s channel estimator (**Pilot Contamination**)—mitigated via shifted fractional pilot reuse and coordinated multi-cell scheduling.',
        ],
      ],
      conclusion:
        'TDD reciprocity makes 64T64R Massive MIMO practical in mid-band (`3.5 GHz`) 5G deployments when neighbor pilot reuse is coordinated carefully.',
    },
    ne: {
      title: 'म्यासिभ MIMO र ३D बिमफर्मिङ: TDD च्यानल पारस्परिकता र पाइलट कन्ट्यामिनेसन',
      question:
        '६४T६४R म्यासिभ MIMO एन्टेनाले सहरी ५जी क्षमता कसरी बहुगुणित गर्दछ? FDD भन्दा TDD मा **Channel Reciprocity** किन सरल हुन्छ र छिमेकी सेलबीच **Pilot Contamination** कसरी उत्पन्न हुन्छ लेख्नुहोस् ।',
      introduction:
        'चौडा सेक्टरमा सिग्नल छर्नुको सट्टा प्रत्येक प्रयोगकर्तातिर केन्द्रित बिम पठाउँदा थोरै स्पेक्ट्रमबाटै धेरै थ्रुपुट निकाल्न सकिन्छ ।',
      sections: [
        [
          '१. बहु–प्रयोगकर्ता बिमफर्मिङ र TDD पारस्परिकता लाभ',
          '६४T६४R एरेले एउटै फ्रिक्वेन्सी ब्लकमा फरक प्रयोगकर्तातिर सटीक बिम (MU-MIMO) पठाउँछ । **TDD** मा अपलिङ्क र डाउनलिङ्क एउटै फ्रिक्वेन्सीमा चल्ने हुँदा मोबाइलले पठाएको SRS बाटै च्यानल गुणस्तर अनुमान गरी डाउनलिङ्क बिम मिलाउन (**Channel Reciprocity**) मिल्छ—जसले FDD जस्तो ६४ एन्टेनाको भारी CSI फिडब्याक बचाउँछ ।',
        ],
        [
          '२. पाइलट कन्ट्यामिनेसन र न्यूनीकरण',
          'सीमित अर्थोगोनल पाइलट अनुक्रम छिमेकी सेलमा दोहोरिँदा बेस–स्टेसन झुक्किएर गलत दिशामा बिम पठाउने समस्या (**Pilot Contamination**) आंशिक पाइलट पुनःप्रयोग र अन्तर–सेल समन्वयबाट घटाइन्छ ।',
        ],
      ],
      conclusion:
        '३.५ GHz TDD मा च्यानल पारस्परिकता र समन्वित पाइलट योजनाले म्यासिभ MIMO लाई अत्यधिक प्रभावकारी बनाउँछ ।',
    },
    rubric: [
      ['Explained 64T64R MU-MIMO beams and why TDD SRS reciprocity avoids FDD 64-antenna CSI overhead.', 'MU-MIMO बिम र TDD च्यानल पारस्परिकताले FDD CSI भार बचाउने पक्ष स्पष्ट गरिएको ।'],
      ['Defined neighbor-cell SRS reuse Pilot Contamination and pilot-coordination fixes.', 'पाइलट कन्ट्यामिनेसन र अन्तर–सेल पाइलट समन्वय समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5039',
    subject: 'International Mobile Roaming',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Telecom Roaming & Core Interconnect',
    sourcePath: NTC_PDF,
    en: {
      title: 'International Roaming Evolution: 4G Diameter DEA vs 5G HTTP/2 SEPP & Steering of Roaming',
      question:
        'How does a Nepali traveler’s phone authenticate in Europe or India and maintain local data breakouts—comparing 4G **Diameter S6a/S8 Home Routing** against 5G **SEPP (Security Edge Protection Proxy)** N32-c/f interconnects and Steering of Roaming (SoR)?',
      introduction:
        'Seamless cross-border roaming requires secure signaling encryption and mutual billing trust between visited and home operators.',
      sections: [
        [
          '1. 4G Diameter S6a/S8 vs 5G SEPP End-to-End JSON Security',
          'In 4G LTE, visited MME authenticates via IPX **Diameter Edge Agents (DEA)** over S6a (`S8` GTP tunnel back to Home PGW for Home-Routed billing control). Legacy Diameter lacked native end-to-end attribute integrity across intermediate IPX hops—solved in **5G SBA** by **SEPP** peering over TLS/mTLS (`N32-c` handshake + `N32-f` JWE/JWS signed HTTP/2 messages), blocking intermediate IPX spoofing.',
        ],
        [
          '2. Steering of Roaming (SoR) & Silent Fraud Controls',
          'Home carriers steer inbound travelers toward preferred partner networks using SIM OTA/5G NAS SoR protection (avoiding unauthenticated radio hijack) paired with NRTRDE real-time fraud-alert ceilings preventing bill shock.',
        ],
      ],
      conclusion:
        '5G SEPP replaces vulnerable hop-by-hop Diameter trust with cryptographic end-to-end JWS/JWE roaming security.',
    },
    ne: {
      title: 'अन्तर्राष्ट्रिय रोमिङ प्रविधि: ४जी Diameter DEA बनाम ५जी HTTP/2 SEPP र रोमिङ स्टियरिङ',
      question:
        'नेपाली सिम विदेशमा चल्दा कसरी प्रमाणीकरण र बिलिङ हुन्छ? ४जी **Diameter S6a/S8** र ५जी **SEPP** (N32 इन्टरकनेक्ट) सुरक्षाको तुलना गर्दै रोमिङ स्टियरिङ (SoR) र बिल–झटका रोकथाम लेख्नुहोस् ।',
      introduction:
        'अन्तर्राष्ट्रिय रोमिङमा विदेशी IPX वाहकमार्फत सिग्नलिङ साटासाट हुँदा छली रोक्न र ग्राहक डेटा जोगाउन बलियो सुरक्षा तह चाहिन्छ ।',
      sections: [
        [
          '१. ४जी Diameter बाट ५जी SEPP एन्ड–टु–एन्ड सुरक्षामा रूपान्तरण',
          '४जी मा भिजिटेड MME र होम HSS बीच IPX DEA हुँदै Diameter S6a चल्दछ (र बिलिङ नियन्त्रणका लागि S8 Home-Routed GTP टनेल हुन्छ), तर मध्यवर्ती IPX मा पूर्ण म्यासेज इन्क्रिप्सन कमजोर थियो; ५जी मा **SEPP** ले N32-c/N32-f मा TLS र JWS/JWE हस्ताक्षरित HTTP/2 बाट एन्ड–टु–एन्ड सिग्नलिङ सुरक्षित गर्दछ ।',
        ],
        [
          '२. रोमिङ स्टियरिङ (SoR) र NRTRDE ठगी नियन्त्रण',
          'सस्तो साझेदार नेटवर्कमा जोड्न सुरक्षित ५जी NAS/OTA SoR प्रयोग गरिन्छ र अत्यधिक रोमिङ बिल रोक्न NRTRDE वास्तविक–समय अलर्ट राखिन्छ ।',
        ],
      ],
      conclusion:
        '५जी SEPP ले मध्यवर्ती IPX जोखिम हटाई सुरक्षित अन्तर्राष्ट्रिय रोमिङ र वास्तविक–समय बिल संरक्षण प्रदान गर्दछ ।',
    },
    rubric: [
      ['Contrasted 4G Diameter S6a/S8 IPX hopping vs 5G SEPP N32-c/f JWS/JWE end-to-end security.', '४जी Diameter S6a/S8 र ५जी SEPP N32 JWS/JWE सुरक्षा तुलना गरिएको ।'],
      ['Included Steering of Roaming (SoR) and NRTRDE bill-shock fraud prevention.', 'रोमिङ स्टियरिङ र NRTRDE वास्तविक–समय ठगी नियन्त्रण समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5040',
    subject: 'Satellite & Non-Terrestrial Networks',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Satellite Communications & 3GPP NTN',
    sourcePath: NTC_PDF,
    en: {
      title: 'Non-Terrestrial Networks (NTN): LEO Satellites (Starlink / 3GPP Rel-17) vs GEO in Himalayan Valleys',
      question:
        'Nepal’s steep Himalayan valleys like Humla, Dolpa, and Mustang face costly optical trenching and landslide cuts. Compare traditional **GEO VSAT** against **LEO Constellations & 3GPP Release-17 NTN** across latency, Doppler shift, and handover.',
      introduction:
        'Connecting isolated Himalayan health posts and border stations tests satellite physics—balancing 36,000 km GEO stability against dynamic 550 km LEO beams.',
      sections: [
        [
          '1. GEO vs LEO Physics & Link Performance',
          '**GEO satellites** hover stationary at 35,786 km, simplifying fixed parabolic dishes yet suffering ~250–600 ms round-trip latency and steep path loss; **LEO satellites** orbit at 500–1,200 km cutting RTT down to **25–45 ms** (enabling smooth VoLTE/video calls and 4G/5G backhaul) with smaller user terminals.',
        ],
        [
          '2. 3GPP Rel-17 NTN Engineering Hurdles: Doppler & Timing Advance',
          'Because LEO crafts race overhead at ~7.5 km/s, receivers face severe **Doppler frequency shifts** and fast 5–10 minute **beam/satellite handovers**—requiring 3GPP Rel-17 GNSS-assisted timing-advance pre-compensation, HARQ timer extensions, and inter-satellite optical laser links where local ground gateways are scarce.',
        ],
      ],
      conclusion:
        'LEO constellations and Rel-17 NTN turn satellite from last-resort high-latency backup into viable Himalayan 4G/5G backhaul.',
    },
    ne: {
      title: 'गैर–स्थलीय नेटवर्क (NTN): हिमाली भेगमा GEO VSAT बनाम LEO (Starlink/3GPP Rel-17)',
      question:
        'हुम्ला, डोल्पा र मुस्ताङजस्ता दुर्गम हिमाली जिल्लामा फाइबर कठिन हुने हुँदा स्याटेलाइट महत्त्वपूर्ण छ । परम्परागत **GEO VSAT** र **LEO / 3GPP Rel-17 NTN** बीच लेटेन्सी, डप्लर सिफ्ट र ह्यान्डओभर चुनौती तुलना गर्नुहोस् ।',
      introduction:
        '३६,००० किमी माथिको स्थिर GEO भन्दा ५५० किमी नजिकका LEO स्याटेलाइटले भ्वाइस र इन्टरनेट अनुभव पूर्ण बदलिदिएका छन् ।',
      sections: [
        [
          '१. GEO र LEO को भौतिक दूरी र लेटेन्सी तुलना',
          '३५,७८६ किमी उचाइको **GEO** मा स्थिर एन्टेना सहज भए पनि २५०–६०० ms ढिलाइ हुन्छ; ५००–१,२०० किमीको **LEO** ले केवल **२५–४५ ms** RTT दिई ४जी/५जी ब्याकहल र प्रत्यक्ष भिडियो कलिङ सम्भव बनाउँछ ।',
        ],
        [
          '२. 3GPP Rel-17 NTN का प्राविधिक चुनौती: डप्लर र ह्यान्डओभर',
          'LEO स्याटेलाइट ७.५ किमी/सेकेन्ड गतिमा घुम्ने हुँदा **डप्लर फ्रिक्वेन्सी सिफ्ट** र हरेक ५–१० मिनेटमा छिटो **बिम ह्यान्डओभर** हुन्छ; तसर्थ 3GPP Rel-17 ले GNSS-सहायता प्राप्त टाइम–एडभान्स पूर्व–समायोजन र विस्तारित HARQ टाइमर प्रयोग गर्दछ ।',
        ],
      ],
      conclusion:
        'डप्लर र ह्यान्डओभर समायोजनसहितको LEO र Rel-17 NTN हिमाली ४जी/५जी ब्याकहलको भरपर्दो माध्यम बन्दछन् ।',
    },
    rubric: [
      ['Contrasted 35,786km GEO (~500ms RTT) vs 550km LEO (~30ms RTT) backhaul.', '३५,७८६ किमी GEO र ५५० किमी LEO बीचको दूरी र लेटेन्सी तुलना गरिएको ।'],
      ['Explained 7.5km/s Doppler shifts, frequent handovers, and Rel-17 GNSS timing/HARQ.', 'डप्लर सिफ्ट, छिटो ह्यान्डओभर र Rel-17 GNSS टाइम–एडभान्स समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5041',
    subject: 'Microwave Radio Backhaul',
    marks: 10,
    sourceTitle: 'NTC Level 7 Syllabus — Line-of-Sight Microwave Link Engineering',
    sourcePath: NTC_PDF,
    en: {
      title: 'Mountain Microwave Backhaul Engineering: Link Budget, Fresnel Clearance, Rain Fade & XPIC',
      question:
        'Over half of rural Nepalese BTS towers rely on line-of-sight microwave hops leaping across valleys. Detail how engineers compute a **Microwave Link Budget**, verify **First Fresnel Zone** terrain clearance, design **Rain Fade Margin**, and double capacity with **ACM & XPIC**.',
      introduction:
        'One underestimated ridge tree-line or monsoon rainstorm collapses a whole chain of valley BTS sites unless RF budgets hold strict margins.',
      sections: [
        [
          '1. Link Budget Equation, Path Loss & Fresnel Clearance',
          'Receive Signal Level ($RSL = P_{tx} + G_{tx} - L_{tx} - FSL - L_{atmospheric} + G_{rx} - L_{rx}$) must exceed receiver threshold ($R_{th}$) by the required **Fade Margin** (typically 30–40 dB for 99.99% availability), accounting for Free-Space Path Loss ($FSL = 92.45 + 20\\log_{10} d_{\\text{km}} + 20\\log_{10} f_{\\text{GHz}}$). Paths MUST clear 60%+ of the **First Fresnel Zone radius** ($r_1 = 17.3\\sqrt{\\frac{d_1 d_2}{f_{\\text{GHz}} D}}$) plus $K=4/3$ earth-curvature bulge over ridges.',
        ],
        [
          '2. Surviving Monsoon Rain Fade, Multipath & Doubling Bitrate',
          'High frequencies (18/23/80 GHz E-band) suffer severe monsoon rain attenuation—mitigated via **Adaptive Coding & Modulation (ACM)** dropping seamlessly from 1024-QAM down to QPSK during downpours to preserve critical voice/signaling without link drop, **Space/Frequency Diversity** across wide river valleys, and **XPIC (Cross-Polarization Interference Cancellation)** doubling throughput by transmitting both V and H polarizations simultaneously on one channel.',
        ],
      ],
      conclusion:
        'Accurate $FSL$/Fresnel profiling paired with ACM graceful modulation stepping and XPIC dual-polarization maximizes Himalayan microwave uptime.',
    },
    ne: {
      title: 'पहाडी माइक्रोवेभ ब्याकहल इन्जिनियरिङ: लिङ्क बजेट, फ्रेस्नेल जोन, वर्षा क्षय र XPIC',
      question:
        'नेपालका ग्रामीण BTS टावर जोड्ने लाइन–अफ–साइट माइक्रोवेभ लिङ्क डिजाइन गर्दा **Link Budget**, **पहिलो फ्रेस्नेल जोन** अवरोध जाँच, **Rain Fade Margin** र क्षमता दोब्बर पार्ने **ACM/XPIC** को भूमिका व्याख्या गर्नुहोस् ।',
      introduction:
        'पहाडी डाँडाको रूख वा झरीले फ्रेस्नेल जोन र फेड मार्जिन अपुग भएमा दर्जनौँ टावरको सम्पर्क एकैचोटि विच्छेद हुन्छ ।',
      sections: [
        [
          '१. लिङ्क बजेट सूत्र, FSL र फ्रेस्नेल जोन क्लियरेन्स',
          'प्राप्त सिग्नल ($RSL = P_{tx} + G_{tx} - L_{tx} - FSL + G_{rx} - L_{rx}$) ले ९९.९९% उपलब्धताका लागि आवश्यक **Fade Margin** (३०–४० dB) नाघ्नुपर्दछ; जसमा $FSL = 92.45 + 20\\log d_{\\text{km}} + 20\\log f_{\\text{GHz}}$ गणना गरिन्छ । डाँडामाथि पृथ्वी वक्रता ($K=4/3$) सहित **पहिलो फ्रेस्नेल जोन** ($r_1 = 17.3\\sqrt{d_1 d_2 / (f D)}$) को कम्तीमा ६०% खुला हुनैपर्दछ ।',
        ],
        [
          '२. मनसुन वर्षा क्षय नियन्त्रण: ACM, डाइभर्सिटी र XPIC',
          'उच्च फ्रिक्वेन्सी (१८/२३/८० GHz) मा भारी वर्षाले सिग्नल घटाउँदा **ACM** ले लिङ्क नटुटाई १०२४-QAM बाट QPSK मा झारी अत्यावश्यक भ्वाइस जोगाउँछ; नदी उपत्यकामा स्पेस डाइभर्सिटी तथा एउटै च्यानलमा V र H दुवै पोलराइजेसन पठाएर ब्यान्डविथ दोब्बर पार्ने **XPIC** प्रयोग गरिन्छ ।',
        ],
      ],
      conclusion:
        'सटीक फ्रेस्नेल प्रोफाइलिङ, ACM गति–लचकता र XPIC ले नेपालका पहाडी माइक्रोवेभ लिङ्कलाई मनसुनमा समेत अटल राख्दछ ।',
    },
    rubric: [
      ['Wrote accurate RSL/FSL link-budget equation, Fade Margin, and 60% First Fresnel formula.', 'RSL/FSL लिङ्क बजेट सूत्र, फेड मार्जिन र ६०% फ्रेस्नेल जोन सही लेखिएको ।'],
      ['Applied ACM graceful QAM fallback for monsoon rain fade, diversity, and XPIC dual-pol.', 'मनसुन वर्षामा ACM, डाइभर्सिटी र XPIC दोहोरो–पोलराइजेसन समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5042',
    subject: 'Network Synchronization & Timing',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — 5G Timing Synchronization (SyncE & PTP)',
    sourcePath: NTC_PDF,
    en: {
      title: '5G TDD Synchronization: Synchronous Ethernet (SyncE), IEEE 1588v2 PTP & GNSS Resilience',
      question:
        'Unlike frequency-separated FDD, **5G TDD** base stations sharing the same band destroy each other via cross-link interference if clocks drift beyond $\\pm 1.5\\,\\mu\\text{s}$. Explain how **SyncE**, **IEEE 1588v2 PTP (Boundary Clocks)**, and terrestrial holdover defend against GNSS outages/spoofing.',
      introduction:
        'Microsecond-accurate phase alignment across thousands of towers turns packet-switched Ethernet backhaul into a precision timing plane.',
      sections: [
        [
          '1. Frequency (`SyncE`) vs Phase/Time (`IEEE 1588v2 PTP`)',
          '**SyncE (ITU-T G.8262)** locks physical-layer Ethernet bit clocks directly to PRC atomic clocks for zero-jitter **frequency** sync—but cannot carry absolute time-of-day. **IEEE 1588v2 PTP (G.8275.1 telecom profile)** exchanges hardware-timestamped Sync/Follow_Up/Delay_Req packets at every hop via **Telecom Boundary Clocks (T-BC)** to achieve sub-microsecond **phase alignment** ($<1.5\\,\\mu\\text{s}$ across multi-hop fiber).',
        ],
        [
          '2. Protecting Against GNSS Jamming & Spoofing',
          'Never rely purely on rooftop GPS antennas per tower: distribute multi-constellation (GPS+Galileo+BeiDou) protected PRTC grandmasters at regional core offices cascading SyncE+PTP over fiber—giving towers days of Rubidium/OCXO **holdover** stability during jamming.',
        ],
      ],
      conclusion:
        'Combining physical-layer SyncE with hop-by-hop T-BC PTP over fiber shields 5G TDD frames from both drift and GPS spoofing.',
    },
    ne: {
      title: '५जी TDD समय–समन्वयन: SyncE, IEEE 1588v2 PTP र GNSS अवरोध प्रतिरक्षा',
      question:
        '५जी TDD बेस–स्टेसनमा घडी $\\pm 1.5\\,\\mu\\text{s}$ भन्दा फरक परेमा क्रस–लिङ्क इन्टरफेरेन्सले नेटवर्क अवरुद्ध हुन्छ । **SyncE**, **IEEE 1588v2 PTP (Boundary Clocks)** र GPS जामिङबाट बच्ने रिडन्ड्यान्ट समय वितरण व्याख्या गर्नुहोस् ।',
      introduction:
        'प्याकेट–स्विच्ड इथरनेट नेटवर्कबाटै माइक्रोसेकेन्ड सटीकतामा फ्रिक्वेन्सी र फेज सिङ्क पुर्‍याउन विशेष प्रोटोकल आवश्यक पर्दछ ।',
      sections: [
        [
          '१. फ्रिक्वेन्सी (SyncE) र फेज/समय (IEEE 1588v2 PTP) को सहकार्य',
          '**SyncE** ले भौतिक तहको बिट–घडीलाई एटोमिक स्रोतसँग बाँधी सटीक फ्रिक्वेन्सी दिन्छ तर समय बताउँदैन; **IEEE 1588v2 PTP (G.8275.1)** ले हर स्विचमा हार्डवेयर टाइमस्ट्याम्पसहित **Telecom Boundary Clocks (T-BC)** बाट $<1.5\\,\\mu\\text{s}$ फेज सटीकता पुर्‍याउँछ ।',
        ],
        [
          '२. GPS स्पुफिङ र जामिङविरुद्ध फाइबर टाइम–होल्डओभर',
          'हरेक टावरको छतको GPS मा मात्र भर नपरी क्षेत्रीय कोरमा बहु–स्याटेलाइट PRTC मास्टर राखी फाइबरबाट SyncE+PTP पठाउने तथा OCXO/रुबिडियम होल्डओभर राख्दा GPS अवरुद्ध भए पनि टावर दिनौँसम्म सिङ्कमा चल्दछ ।',
        ],
      ],
      conclusion:
        'भौतिक SyncE, हप–बाइ–हप PTP र फाइबर–वितरित PRTC होल्डओभरले ५जी TDD फ्रेमलाई सुरक्षित राख्दछ ।',
    },
    rubric: [
      ['Separated SyncE physical-layer frequency vs 1588v2 PTP T-BC <1.5us phase sync.', 'SyncE फ्रिक्वेन्सी र PTP T-BC <१.५µs फेज समन्वय भेद स्पष्ट गरिएको ।'],
      ['Addressed GNSS jamming/spoofing via core PRTC fiber distribution + OCXO holdover.', 'GPS स्पुफिङविरुद्ध कोर फाइबर टाइम–वितरण र होल्डओभर समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5043',
    subject: 'Optical Fiber Testing & Physics',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Optical Fiber Maintenance & Dispersion',
    sourcePath: NTC_PDF,
    en: {
      title: 'Optical Fiber Diagnostics: OTDR Trace Interpretation, Chromatic vs PMD Dispersion & Macrobends',
      question:
        'During acceptance testing of a new Kathmandu–Pokhara OPGW fiber route, how do engineers read an **OTDR trace** (Rayleigh backscatter vs Fresnel reflections), detect tight **macrobends** via dual-wavelength comparison, and manage **Chromatic vs Polarization Mode Dispersion (PMD)** at 100G/400G?',
      introduction:
        'High-speed coherent optics fail catastrophically on dirty connectors, pinched splice trays, or aged high-PMD legacy fiber even when simple power meters read green.',
      sections: [
        [
          '1. Reading OTDR Traces & Catching Macrobends',
          'An **OTDR** injects narrow laser pulses measuring Rayleigh backscatter slope (dB/km fiber attenuation) and sharp Fresnel spikes (connectors, mechanical splices, breaks, vs non-reflective fusion splices). Testing both **1310 nm** and **1550 nm** exposes **macrobends** cleanly: bend losses spike dramatically higher at longer 1550/1625 nm wavelengths than at 1310 nm.',
        ],
        [
          '2. Chromatic Dispersion (CD) vs PMD at 100G+',
          '**Chromatic Dispersion** spreads pulse wavelengths linearly with fiber km (compensated cleanly inside modern coherent DSP or DCF), whereas **Polarization Mode Dispersion (PMD)** varies stochastically with temperature/wind stress due to core asymmetry ($\propto \\sqrt{L}$)—requiring ultra-low-PMD G.652D/G.654E cable selection for 400G long-haul spans.',
        ],
      ],
      conclusion:
        'Dual-wavelength 1310/1550nm OTDR sweeps and low-PMD G.652D/G.654E engineering keep multi-hundred-gigabit long-haul trunks clean.',
    },
    ne: {
      title: 'अप्टिकल फाइबर परीक्षण: OTDR ट्रेस व्याख्या, म्याक्रोबेन्ड र क्रोम्याटिक बनाम PMD डिस्पर्सन',
      question:
        'नयाँ अप्टिकल फाइबर रुट परीक्षणमा **OTDR ट्रेस** (Rayleigh बैकस्क्याटर र Fresnel स्पाइक) कसरी पढिन्छ? डुअल–वेभलेन्थबाट **म्याक्रोबेन्ड** पत्ता लगाउने तरिका र १००G/४००G मा **CD र PMD डिस्पर्सन** को प्रभाव लेख्नुहोस् ।',
      introduction:
        'सामान्य पावर मिटरमा सिग्नल देखिए पनि फोहोर कनेक्टर, कसिलो म्याक्रोबेन्ड वा उच्च PMD ले १००G/४००G कोहेरेन्ट लिङ्क चल्न दिँदैन ।',
      sections: [
        [
          '१. OTDR ट्रेस विश्लेषण र १३१०/१५५० nm म्याक्रोबेन्ड पहिचान',
          '**OTDR** ले Rayleigh बैकस्क्याटर ढलान (dB/km क्षय) र Fresnel स्पाइक (कनेक्टर/भाँचिएको बिन्दु बनाम नन–रिफ्लेक्टिभ फ्युजन स्प्लाइस) देखाउँछ; **१३१० nm** भन्दा **१५५० nm** मा क्षय एक्कासि धेरै बढेको पाइएमा केबल थिचिएको **म्याक्रोबेन्ड** ठहरिन्छ ।',
        ],
        [
          '२. क्रोम्याटिक डिस्पर्सन (CD) बनाम PMD',
          '**CD** दुरीसँगै रेखीय रूपमा बढ्ने र आधुनिक कोहेरेन्ट DSP बाट सजिलै सच्याइने समस्या हो; तर केबल कोरको असमानताले आउने **PMD** मौसम र कम्पनसँगै अनियमित बदलिने ($\\propto \\sqrt{L}$) हुँदा ४००G का लागि कम–PMD G.652D/G.654E फाइबर अनिवार्य हुन्छ ।',
        ],
      ],
      conclusion:
        'डुअल–वेभलेन्थ OTDR परीक्षण र कम–PMD फाइबर चयनले उच्च–गतिको लामो दूरी अप्टिकल ट्रङ्क सुरक्षित राख्दछ ।',
    },
    rubric: [
      ['Distinguished Rayleigh slope, Fresnel spikes, non-reflective splices, and 1310 vs 1550nm bend loss.', 'Rayleigh ढलान, Fresnel स्पाइक र १३१०/१५५० nm म्याक्रोबेन्ड पहिचान स्पष्ट गरिएको ।'],
      ['Contrasted deterministic DSP-compensated CD vs stochastic $\\sqrt{L}$ PMD limits.', 'DSP सच्याइने CD र अनियमित PMD बीचको भिन्नता समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5044',
    subject: 'Metro Ring Resilience',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Carrier Protection Switching (ERPS & TI-LFA)',
    sourcePath: NTC_PDF,
    en: {
      title: 'Sub-50ms Fiber Protection: ITU-T G.8032 ERPS vs MPLS Segment Routing TI-LFA',
      question:
        'During monsoon road-widening landslides, district fiber cuts happen weekly. Compare Layer-2 **ITU-T G.8032 Ethernet Ring Protection Switching (ERPS)** against Layer-3 **Topology-Independent Loop-Free Alternate (TI-LFA)** for guaranteed <50ms failover.',
      introduction:
        'Waiting seconds for STP or OSPF convergence drops VoLTE calls and ATM transactions—requiring pre-computed sub-50ms hardware protection.',
      sections: [
        [
          '1. G.8032 ERPS Metro Ring Protection',
          'In Layer-2 metro access rings, **ERPS (G.8032v2)** designates one Ring Protection Link (RPL) blocked by the RPL Owner to keep the ring loop-free; on detecting fiber failure (LOS or Ethernet CFM/CCM miss), adjacent nodes transmit R-APS Signal-Fail frames and unblock the RPL within **<50 milliseconds** (supporting revertive/non-revertive modes and multi-ring interconnection).',
        ],
        [
          '2. Routed Core/Aggregation **TI-LFA** Fast Reroute',
          'Where rings evolve into meshed IP/MPLS Segment Routing backbones, **TI-LFA** pre-computes an exact loop-free repair path (using Post-Convergence shortest path + minimal Repair List SIDs) directly inside forwarding hardware for 100% arbitrary topology coverage in <50ms without RSVP-TE state.',
        ],
      ],
      conclusion:
        'Use G.8032 ERPS for simple Layer-2 district rings and Segment Routing TI-LFA for meshed national IP/MPLS cores.',
    },
    ne: {
      title: '५० मिलिसेकेन्डमुनि फाइबर सुरक्षा: ITU-T G.8032 ERPS र MPLS TI-LFA फास्ट रिरुट',
      question:
        'पहिरो वा सडक विस्तारमा फाइबर काटिँदा VoLTE कल र बैङ्किङ नरोकियोस् भनी **ITU-T G.8032 ERPS** रिङ प्रोटेक्सन र राउटेड **SR-MPLS TI-LFA** ले ५० मिलिसेकेन्डभित्रै वैकल्पिक बाटो कसरी खोल्दछन् तुलना गर्नुहोस् ।',
      introduction:
        'साधारण STP वा OSPF कन्भर्जेन्स कुर्न केही सेकेन्ड लाग्दा वास्तविक–समय भ्वाइस र टेलिकम सत्र विच्छेद हुन्छन् ।',
      sections: [
        [
          '१. लेयर–२ मेट्रो रिङमा G.8032 ERPS',
          '**ERPS** ले लुप रोक्न एउटा Ring Protection Link (RPL) सामान्य अवस्थामा ब्लक राख्दछ; फाइबर काटिएको (LOS/CFM) थाहा पाउनसाथ छिमेकी नोडले R-APS सिग्नल पठाई **<५० ms** भित्रै RPL खोलेर ट्राफिक उल्टो दिशाबाट पठाउँछ ।',
        ],
        [
          '२. मेस कोर नेटवर्कमा Segment Routing TI-LFA',
          'जटिल मेस IP/MPLS नेटवर्कमा **TI-LFA** ले पहिले नै हार्डवेयरमै लुप–मुक्त वैकल्पिक रिपेयर पथ गणना गरी राख्ने हुँदा कुनै पनि लिङ्क वा नोड विफलतामा ५० ms भित्रै ट्राफिक मोडिन सक्दछ ।',
        ],
      ],
      conclusion:
        'सरल पहुँच रिङमा G.8032 ERPS र मेस कोरमा TI-LFA ले पहिरो प्रभावित फाइबरमा निर्बाध सेवा निरन्तरता दिन्छन् ।',
    },
    rubric: [
      ['Explained ERPS RPL blocking, CFM/LOS detection, and <50ms R-APS unblocking.', 'ERPS को RPL ब्लक, CFM/LOS पहिचान र <५० ms अनब्लक स्पष्ट गरिएको ।'],
      ['Contrasted TI-LFA pre-computed loop-free SR repair paths across arbitrary meshes.', 'मेस नेटवर्कमा TI-LFA को पूर्व–गणित लुप–रहित मार्ग समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5045',
    subject: 'Carrier Network Automation',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Network Management & Telemetry',
    sourcePath: NTC_PDF,
    en: {
      title: 'Streaming Telemetry (`gNMI` / OpenConfig YANG) vs Legacy SNMP Polling in Telecom NOCs',
      question:
        'Polling 2,000 core routers every 5 minutes via SNMPv2/v3 misses 30-second microburst packet drops and stalls router CPUs. Explain how model-driven **gNMI Streaming Telemetry** over gRPC + OpenConfig YANG transforms NOC observability.',
      introduction:
        'Pull-based SNMP MIB walks belong to slow 1G enterprise LANs—carrier automation runs on structured push telemetry and declarative YANG models.',
      sections: [
        [
          '1. Pull SNMP Bottlenecks vs Push `gNMI` Streams',
          'SNMP relies on brittle vendor-specific OIDs, slow UDP request-response polling every 300s (blind to 5-second microburst buffer drops), and insecure plaintext/heavy BER parsing. **gNMI** establishes persistent encrypted **HTTP/2 gRPC** streams where routers *push* compact Protobuf interface counters and BGP state transitions every 1–5 seconds—or **On-Change** instantly when a link flaps.',
        ],
        [
          '2. Vendor-Neutral OpenConfig YANG Schemas',
          'Using standardized **OpenConfig YANG** models decouples NOC dashboards and NetDevOps closed-loop scripts from Huawei/Cisco/Juniper CLI scraping—feeding Prometheus/InfluxDB time-series stores cleanly.',
        ],
      ],
      conclusion:
        'Persistent Protobuf `gNMI` push streams paired with OpenConfig YANG unlock real-time microburst visibility and automated self-healing.',
    },
    ne: {
      title: 'मोडेल–आधारित स्ट्रिमिङ टेलिमेट्री (`gNMI` / OpenConfig YANG) बनाम परम्परागत SNMP पोलिङ',
      question:
        '२,००० राउटरलाई ५–५ मिनेटमा SNMP बाट सोध्दा ३०–सेकेन्डको माइक्रोबर्स्ट प्याकेट ड्रप छुट्छ र राउटर CPU थिचिन्छ । gRPC/OpenConfig YANG प्रयोग गर्ने **gNMI स्ट्रिमिङ टेलिमेट्री** ले NOC अनुगमन कसरी सुधार्दछ लेख्नुहोस् ।',
      introduction:
        'पुरानो पुल–आधारित SNMP पोलिङ आधुनिक कोर राउटरको वास्तविक–समय स्वचालनका लागि अपर्याप्त भइसकेको छ ।',
      sections: [
        [
          '१. SNMP को पोलिङ सीमा बनाम `gNMI` पुस स्ट्रिम',
          'SNMP ले ५ मिनेटको अन्तरालमा सुस्त UDP पोलिङ गर्ने हुँदा आकस्मिक बफर–ड्रप देखिँदैन; **gNMI** ले इन्क्रिप्टेड **HTTP/2 gRPC** मा राउटरबाटै १–५ सेकेन्डमा वा **On-Change** (लिङ्क खस्नासाथ तुरुन्त) Protobuf डेटा पठाउँछ ।',
        ],
        [
          '२. OpenConfig YANG बाट भेन्डर–स्वतन्त्र स्वचालन',
          'मानकीकृत **OpenConfig YANG** डेटा मोडेलले फरक–फरक भेन्डरका CLI स्क्र्यापिङ हटाई टाइम–सिरिज डेटाबेस र स्वचालित ट्राफिक मर्मत स्क्रिप्ट सहज बनाउँछ ।',
        ],
      ],
      conclusion:
        'gNMI पुस टेलिमेट्री र OpenConfig YANG ले टेलिकम NOC लाई वास्तविक–समय सूक्ष्म दृश्यता र स्व–उपचार क्षमता दिन्छन् ।',
    },
    rubric: [
      ['Contrasted 5-min pull SNMP MIB polling vs persistent gRPC/Protobuf push & on-change gNMI.', 'SNMP पोलिङ सीमा र gNMI gRPC पुस/अन–चेन्ज तुलना गरिएको ।'],
      ['Highlighted vendor-neutral OpenConfig YANG schemas replacing brittle CLI scraping.', 'OpenConfig YANG द्वारा भेन्डर–स्वतन्त्र स्वचालन समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5046',
    subject: 'Carrier DDoS Defense',
    marks: 10,
    sourceTitle: 'NTC Level 7 Syllabus — Carrier Network Security & DDoS Mitigation',
    sourcePath: NTC_PDF,
    en: {
      title: 'Carrier-Scale Volumetric & Protocol DDoS Defense: BGP Flowspec, Anycast Scrubbing & SYN Cookies',
      question:
        'When a 400 Gbps NTP/DNS amplification or TCP SYN-flood DDoS strikes Nepal’s national data center or ISP DNS resolvers, downstream firewalls melt instantly. Design an upstream multi-layered carrier mitigation architecture.',
      introduction:
        'Stopping multi-hundred-gigabit DDoS attacks requires dropping malicious traffic *upstream* at peering edges and distributed scrubbing centers before metro links saturate.',
      sections: [
        [
          '1. Upstream Telemetry Detection & BGP Flowspec / RTBH',
          'Sample NetFlow/IPFIX/sFlow at border routers to spot sudden amplification (`UDP/123, 53, 1900`) or SYN anomalies within seconds; use **BGP Flowspec (RFC 8955)** to push granular multi-tuple ACLs (source/dest prefix + port + packet rate-limit/drop) across all transit border routers instantly rather than blunt **RTBH (Remote Triggered Black Hole)** which accidentally blocks legitimate victim traffic too.',
        ],
        [
          '2. Anycast Scrubbing Centers & L4/L7 Challenges',
          'Divert targeted `/24` prefixes via BGP cleanly into **Anycast Scrubbing Centers** (cleaning traffic across multiple peering PoPs and returning clean GRE/VLAN traffic to origin); enforce stateless **TCP SYN Cookies** (preserving zero half-open connection table memory), DNS Response Rate Limiting (RRL), and L7 HTTP bot JS/TLS fingerprinting for application-layer floods.',
        ],
      ],
      conclusion:
        'NetFlow detection + granular BGP Flowspec + distributed Anycast scrubbing + stateless SYN cookies defeat carrier DDoS without self-inflicted blackouts.',
    },
    ne: {
      title: 'टेलिकम स्तरको DDoS प्रतिरक्षा: BGP Flowspec, एनीकास्ट स्क्रबिङ र SYN कुकीज',
      question:
        '४०० Gbps को DNS/NTP एम्प्लिफिकेसन वा SYN–फ्लड DDoS आक्रमण हुँदा तलको फायरवाल नै पग्लिन्छ । अपस्ट्रिम राउटरदेखि एप्लिकेसन तहसम्मको बहु–तह टेलिकम DDoS प्रतिरक्षा संरचना डिजाइन गर्नुहोस् ।',
      introduction:
        'विशाल भोल्युमेट्रिक आक्रमण मेट्रो फाइबरमा छिर्नुअगावै पियरिङ एज र स्क्रबिङ केन्द्रमै छानिनुपर्दछ ।',
      sections: [
        [
          '१. NetFlow पहिचान र सूक्ष्म BGP Flowspec बनाम RTBH',
          'एज राउटरको NetFlow/IPFIX बाट केही सेकेन्डमै UDP एम्प्लिफिकेसन (पोर्ट ५३/१२३) पत्ता लगाई पीडितको पूरै ट्राफिक काट्ने कठोर **RTBH** को सट्टा **BGP Flowspec** बाट खास आक्रमण पोर्ट र दरमात्र सीमा/ड्रप गरिनुपर्दछ ।',
        ],
        [
          '२. एनीकास्ट स्क्रबिङ सेन्टर र स्टेटलेस SYN कुकीज',
          'लक्षित `/24` प्रिफिक्सलाई **Anycast स्क्रबिङ सेन्टर** मा मोडी सफा ट्राफिक मात्र भित्र पठाउने; कर्नेल क्यु नभरियोस् भनी स्टेटलेस **TCP SYN Cookies**, DNS RRL र L7 बोट–फिङ्गरप्रिन्टिङ प्रयोग गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'NetFlow–चालित BGP Flowspec, एनीकास्ट स्क्रबिङ र SYN कुकीजले वैध सेवा नरोकी विशाल DDoS निस्तेज पार्दछन् ।',
    },
    rubric: [
      ['Contrasted granular BGP Flowspec ACLs vs collateral-damage RTBH fed by NetFlow/IPFIX.', 'NetFlow पहिचान र RTBH को सट्टा सूक्ष्म BGP Flowspec स्पष्ट गरिएको ।'],
      ['Integrated Anycast scrubbing centers, stateless TCP SYN cookies, DNS RRL, and L7 filtering.', 'एनीकास्ट स्क्रबिङ, स्टेटलेस SYN कुकीज र DNS RRL/L7 उपाय समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5047',
    subject: 'Encrypted DNS Architecture',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — DNS Security & Privacy Protocols',
    sourcePath: NTC_PDF,
    en: {
      title: 'Encrypted DNS Privacy & ISP Security: DoT vs DoH vs ODoH & Response Policy Zones (RPZ)',
      question:
        'Why did classic plaintext UDP/53 DNS expose subscriber browsing to silent on-path hijacking? Compare **DNS-over-TLS (DoT)**, **DNS-over-HTTPS (DoH)**, and **Oblivious DoH (ODoH)**, and explain how ISPs deploy **RPZ** safely.',
      introduction:
        'Encrypting DNS stops local Wi-Fi eavesdroppers and forged ISP redirects—while shifting resolver governance toward trusted endpoints.',
      sections: [
        [
          '1. Transport Differences: DoT vs DoH vs ODoH',
          '**DoT (RFC 7858)** wraps DNS over dedicated TLS **TCP port 853**, making network visibility/management clear for enterprise IT. **DoH (RFC 8484)** multiplexes queries inside standard HTTPS **port 443**, resisting arbitrary port blocking and sharing HTTP/2/3 connections. **ODoH** splits client identity from query content via an oblivious proxy so even the target recursive resolver cannot tie queries to subscriber IP.',
        ],
        [
          '2. ISP Threat Defense via DNS RPZ Without Censorship Abuse',
          'ISPs deploy DNS **Response Policy Zones (RPZ)** on local recursive DoT/DoH resolvers to sinkhole botnet C2 domains and phishing links transparently—pairing low domestic latency with strict transparent governance logs.',
        ],
      ],
      conclusion:
        'Offering local ISP DoT/DoH resolvers with transparent RPZ malware filtering balances subscriber privacy, speed, and cyber-hygiene.',
    },
    ne: {
      title: 'इन्क्रिप्टेड DNS सुरक्षा: DoT, DoH र ODoH को तुलना तथा ISP मा RPZ उपयोग',
      question:
        'सामान्य UDP/53 DNS ले गोपनीयता र हाइज्याक जोखिम किन निम्त्यायो? **DoT (Port 853)**, **DoH (Port 443)** र **ODoH** तुलना गर्दै नेपाली ISP ले मालवेयर रोक्न **RPZ** कसरी प्रयोग गर्दछन् लेख्नुहोस् ।',
      introduction:
        'सादा टेक्स्ट DNS बाट बीचमै वेब ट्राफिक सुँघ्ने र नक्कली जवाफ पठाउने खतरा रोक्न ट्रान्सपोर्ट इन्क्रिप्सन अनिवार्य भएको छ ।',
      sections: [
        [
          '१. DoT, DoH र ODoH प्रोटोकलको भिन्नता',
          '**DoT** ले समर्पित TLS पोर्ट **८५३** प्रयोग गर्दछ (उद्यम व्यवस्थापनका लागि सहज); **DoH** ले मानक HTTPS पोर्ट **४४३** मा HTTP/2/3 सँग मिसिएर सहज अवरोध प्रतिरोध दिन्छ; र **ODoH** ले मध्यवर्ती प्रक्सीमार्फत रिजल्भरबाट ग्राहकको IP समेत अलग राख्दछ ।',
        ],
        [
          '२. स्थानीय ISP DoT/DoH र RPZ साइबर सुरक्षा',
          'स्थानीय ISP ले कम लेटेन्सीको आफ्नै DoT/DoH सर्भरमा **Response Policy Zones (RPZ)** राखी बोटनेट र फिसिङ डोमेन सिङ्कहोल गरेर ग्राहकलाई सुरक्षित राख्न सक्दछन् ।',
        ],
      ],
      conclusion:
        'स्वदेशी कम–लेटेन्सी DoT/DoH र पारदर्शी RPZ फिल्टरिङले गोपनीयता तथा साइबर सुरक्षा सन्तुलन गर्दछ ।',
    },
    rubric: [
      ['Distinguished DoT (port 853), DoH (port 443 HTTP/2), and ODoH proxy IP separation.', 'DoT (८५३), DoH (४४३) र ODoH प्रक्सी गोपनीयता स्पष्ट छुट्याइएको ।'],
      ['Explained ISP recursive RPZ malware/phishing sinkholing alongside low local latency.', 'ISP स्थानीय सर्भरमा RPZ मालवेयर सुरक्षा र कम लेटेन्सी समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5048',
    subject: 'Segment Routing & TE',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — MPLS Traffic Engineering & Segment Routing',
    sourcePath: NTC_PDF,
    en: {
      title: 'Segment Routing (SR-MPLS & SRv6) vs Legacy RSVP-TE: Source-Routed Traffic Engineering',
      question:
        'Legacy MPLS Traffic Engineering (`RSVP-TE`) choked mid-point core routers with tens of thousands of per-tunnel soft-state refresh messages. Explain how **Segment Routing (SR-MPLS & SRv6)** delivers agile TE and 5G network slicing without midpoint state.',
      introduction:
        'Moving explicit path instructions into packet headers instead of every transit router’s memory revolutionized carrier SDN backbones.',
      sections: [
        [
          '1. Eliminating Mid-Point State via Source Routing',
          'In **SR-MPLS**, ingress PE routers encode an explicit ordered **Segment List** (Node SIDs + Adjacency SIDs) straight onto the packet MPLS label stack using IGP/BGP extensions (IS-IS/OSPF)—eliminating `LDP` and `RSVP-TE` entirely while shrinking transit forwarding to stateless label pops.',
        ],
        [
          '2. SRv6 Unification for Cloud-to-5GC Slicing',
          '**SRv6** encodes 128-bit IPv6 Segment Identifiers (SIDs) inside native IPv6 Routing Headers (SRH), unifying underlay transport, L3VPN overlays, latency-bound 5G slices (via Flex-Algo), and service-function chaining across Linux containers and hardware routers seamlessly.',
        ],
      ],
      conclusion:
        'Stateless Segment Routing pairs Flex-Algo path slicing with centralized SDN controllers (PCE) to scale carrier traffic engineering effortlessly.',
    },
    ne: {
      title: 'सेगमेन्ट राउटिङ (SR-MPLS र SRv6) बनाम RSVP-TE: स्टेटलेस ट्राफिक इन्जिनियरिङ',
      question:
        'पुरानो `RSVP-TE` ले कोर राउटरमा हजारौँ टनेल स्टेट बोझ थुपार्दथ्यो । मध्य–राउटरमा स्टेट नराखी स्रोत राउटिङबाट ट्राफिक इन्जिनियरिङ र ५जी स्लाइसिङ गर्ने **SR-MPLS र SRv6** व्याख्या गर्नुहोस् ।',
      introduction:
        'मार्गनिर्देशन सूची राउटरको मेमोरीमा होइन सिधै प्याकेट हेडरमा पठाउनाले टेलिकम कोर नेटवर्क अत्यन्त सरल र स्केलेबल बन्दछ ।',
      sections: [
        [
          '१. स्रोत राउटिङ (Source Routing) बाट LDP/RSVP-TE विस्थापन',
          '**SR-MPLS** मा इनग्रेस राउटरले IGP बाट वितरित Node/Adjacency SID को क्रमबद्ध सूची प्याकेटको लेबल स्ट्याकमा राख्दछ—मध्यवर्ती राउटरले कोई टनेल स्टेट नराखी केवल लेबल पप गरी फर्वार्ड गर्दछन् ।',
        ],
        [
          '२. ५जी स्लाइसिङ र क्लाउड एकीकरणमा SRv6',
          '**SRv6** ले १२८–बिट IPv6 ठेगानाभित्रै SID र Flex-Algo बाट कम–लेटेन्सी ५जी स्लाइस मार्ग तय गरी हार्डवेयर राउटर र क्लाउड कन्टेनरबीच एउटै प्रोटोकलले काम गर्दछ ।',
        ],
      ],
      conclusion:
        'स्टेटलेस SR-MPLS/SRv6 र Flex-Algo ले ५जी तथा कोर ब्याकबोनमा सरल, तीव्र र लचिलो ट्राफिक नियन्त्रण दिन्छन् ।',
    },
    rubric: [
      ['Contrasted stateful per-tunnel RSVP-TE/LDP against stateless ingress SID stacks in SR-MPLS.', 'RSVP-TE स्टेट भार र SR-MPLS को स्टेटलेस इनग्रेस SID स्ट्याक तुलना गरिएको ।'],
      ['Explained SRv6 128-bit SRH/Flex-Algo unification for 5G slicing and cloud chaining.', 'SRv6, Flex-Algo र ५जी स्लाइसिङ/क्लाउड एकीकरण समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5049',
    subject: 'High-Availability Load Balancing',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Scalable Web & Carrier Gateways',
    sourcePath: NTC_PDF,
    en: {
      title: 'L4 vs L7 Load Balancing, Maglev Consistent Hashing & Direct Server Return (DSR)',
      question:
        'Scaling a telecom self-care and mobile-wallet API past millions of users quickly turns stateful software proxies into egress bottlenecks. Contrast **L4 vs L7 load balancing**, **Maglev consistent hashing**, and **Direct Server Return (DSR)**.',
      introduction:
        'Asymmetric video/file downloads dominate egress bandwidth—letting backend servers reply straight to clients bypasses the load balancer entirely on return traffic.',
      sections: [
        [
          '1. L4 Packet Switching vs L7 Application Routing',
          '**L4 balancers** (IPVS/XDP) inspect only 5-tuples (`src/dst IP+port+proto`) at tens of millions of PPS with ultra-low memory; **L7 proxies** (Envoy/NGINX) terminate TLS and inspect HTTP URLs/headers/JWTs for canary routing, rate limiting, and gRPC multiplexing at higher CPU cost.',
        ],
        [
          '2. Maglev Hashing & Direct Server Return (DSR)',
          'Clustered L4 balancers use **Maglev consistent hashing** across stateless ECMP nodes so backend pool additions minimally disrupt active TCP flows; enabling **DSR** (rewriting destination MAC or IP-in-IP/GRE) lets backends ship large HTTP responses directly to the gateway router without flowing back through the L4 balancer.',
        ],
      ],
      conclusion:
        'Pairing Maglev Anycast-DSR at L4 with auto-scaled Envoy L7 tiers unlocks massive horizontal web and API throughput.',
    },
    ne: {
      title: 'L4 बनाम L7 लोड ब्यालेन्सिङ, म्यागलेभ कन्सिस्टेन्ट ह्यास र Direct Server Return (DSR)',
      question:
        'लाखौँ ग्राहक चल्ने टेलिकम पोर्टलमा लोड ब्यालेन्सर आफैँ बोतलनेक बन्न सक्दछ । **L4 र L7 लोड ब्यालेन्सिङ**, **Maglev कन्सिस्टेन्ट ह्यासिङ** र फर्कने ब्यान्डविथ जोगाउने **Direct Server Return (DSR)** व्याख्या गर्नुहोस् ।',
      introduction:
        'डाउनलोड तथा API रेस्पोन्स ट्राफिक अनुरोधभन्दा कैयौँ गुणा ठुलो हुने हुँदा फर्कने डेटामा लोड ब्यालेन्सर छल्ने संरचना अत्यन्त प्रभावकारी हुन्छ ।',
      sections: [
        [
          '१. L4 प्याकेट फर्वार्डिङ बनाम L7 एप्लिकेसन राउटिङ',
          '**L4 ब्यालेन्सर** (IPVS/XDP) ले केवल IP/पोर्ट हेरी करोडौँ प्याकेट प्रतिसेकेन्ड सार्दछ; **L7 प्रक्सी** (Envoy/NGINX) ले TLS टर्मिनेट गरी URL/JWT हेरेर क्यानेरी राउटिङ र दर–सीमा (Rate Limiting) गर्दछ ।',
        ],
        [
          '२. Maglev ह्यासिङ र Direct Server Return (DSR)',
          '**Maglev कन्सिस्टेन्ट ह्यासिङ** ले ब्याकएन्ड सर्भर थपिँदा/हट्दासमेत सक्रिय TCP जडान टुट्न दिँदैन; **DSR** ले अनुरोध L4 बाट पठाए पनि ठुलो जवाफ (Response) ब्याकएन्डबाट सिधै राउटरमार्फत ग्राहकमा पठाएर ब्यालेन्सरको भार आधा घटाउँछ ।',
        ],
      ],
      conclusion:
        'ECMP Maglev L4-DSR सँगै L7 प्रक्सीको तहगत जोडीले उच्च–थ्रुपुट टेलिकम गेटवे सहजै स्केल गर्दछ ।',
    },
    rubric: [
      ['Contrasted fast 5-tuple L4 vs TLS-terminating HTTP/gRPC-aware L7 load balancing.', 'तीव्र ५–ट्युपल L4 र TLS/HTTP सचेत L7 लोड ब्यालेन्सिङ तुलना गरिएको ।'],
      ['Explained Maglev minimal-disruption hashing and DSR egress bypass.', 'Maglev कन्सिस्टेन्ट ह्यासिङ र DSR रिटर्न–बाइपास समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5050',
    subject: 'Enterprise Carrier Ethernet SLAs',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — MEF Carrier Ethernet & SLA Verification',
    sourcePath: NTC_PDF,
    en: {
      title: 'Carrier Ethernet (MEF CE 3.0) E-Line/E-LAN Services & Y.1564/TWAMP SLA Assurance',
      question:
        'Corporate banks and hydropower plants buy dedicated Carrier Ethernet leased circuits from NTC with strict uptime/jitter SLAs. Differentiate **E-Line**, **E-LAN**, and **E-Tree**, and explain **ITU-T Y.1564** turn-up testing and **TWAMP** continuous SLA monitoring.',
      introduction:
        'Enterprise buyers pay premium leased-line tariffs only when carriers prove guaranteed CIR/EIR bandwidth, frame delay, and loss continuously.',
      sections: [
        [
          '1. MEF Service Archetypes & Bandwidth Profiles',
          '**E-Line** provides point-to-point EVC pipes (e.g., bank HQ to DR site); **E-LAN** builds multipoint-to-multipoint bridged connectivity across branches; **E-Tree** isolates spoke branches from talking laterally (forcing traffic solely to a central hub). Enforcement uses **CIR** (Committed Information Rate — green guaranteed frames) vs **EIR** (Excess — yellow best-effort) color-aware policing.',
        ],
        [
          '2. Turning Up & Auditing SLAs (`Y.1564` & `TWAMP`)',
          'Before customer handover, engineers run **ITU-T Y.1564 (EtherSAM)** multi-service step-load tests proving simultaneous CIR throughput, Frame Delay (FD), Inter-Frame Delay Variation (Jitter), and Frame Loss Ratio; ongoing live SLA compliance is tracked cleanly via **TWAMP** / `Y.1731` OAM probes.',
        ],
      ],
      conclusion:
        'CIR/EIR policing paired with Y.1564 birth-certificate test reports and live TWAMP/Y.1731 telemetry makes carrier enterprise SLAs auditable.',
    },
    ne: {
      title: 'क्यारियर इथरनेट (MEF CE 3.0) E-Line/E-LAN सेवा र Y.1564/TWAMP SLA प्रमाणीकरण',
      question:
        'वाणिज्य बैङ्क र जलविद्युत् आयोजनालाई दिइने समर्पित इथरनेट लिज्ड–लाइनमा **E-Line**, **E-LAN** र **E-Tree** सेवाबीच भिन्नता स्पष्ट पार्दै **Y.1564** हस्तान्तरण परीक्षण र निरन्तर **TWAMP** अनुगमन लेख्नुहोस् ।',
      introduction:
        'संस्थागत ग्राहकले प्रिमियम शुल्क तिर्ने भएकाले टेलिकमले CIR ब्यान्डविथ, लेटेन्सी र जिटरको लिखित र प्राविधिक प्रमाण दिनुपर्दछ ।',
      sections: [
        [
          '१. MEF सेवा प्रकार र CIR/EIR ट्राफिक प्रोफाइल',
          '**E-Line** बिन्दु–देखि–बिन्दु (HQ–DR), **E-LAN** बहु–शाखा मेस, र **E-Tree** शाखा–शाखाबीच अलग राखी केन्द्रमा मात्र जोड्ने हब–स्पोक सेवा हो । **CIR** ग्यारेन्टीकृत हरियो ट्राफिक र **EIR** अतिरिक्त पहेंलो ट्राफिकका रूपमा मापन गरिन्छ ।',
        ],
        [
          '२. हस्तान्तरण परीक्षण (Y.1564) र निरन्तर निगरानी (TWAMP)',
          'सेवा सुरु गर्दा **ITU-T Y.1564** परीक्षणबाट CIR थ्रुपुट, Frame Delay, जिटर र फ्रेम लस प्रमाणित गरिन्छ; त्यसपछि **TWAMP** र `Y.1731` OAM प्रोबबाट २४ सै घण्टा SLA कायम राखिन्छ ।',
        ],
      ],
      conclusion:
        'CIR/EIR अनुपालना, Y.1564 जन्म–प्रमाणपत्र परीक्षण र TWAMP निगरानीले उद्यम लिज्ड–लाइनलाई विश्वसनीय बनाउँछन् ।',
    },
    rubric: [
      ['Differentiated E-Line, E-LAN, E-Tree plus CIR/EIR green/yellow policing.', 'E-Line, E-LAN, E-Tree र CIR/EIR ट्राफिक नियम सही छुट्याइएको ।'],
      ['Explained Y.1564 multi-service turn-up metrics and live TWAMP/Y.1731 SLA probes.', 'Y.1564 परीक्षण सूचक र TWAMP/`Y.1731` निरन्तर अनुगमन समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5051',
    subject: 'International Optical Transit Strategy',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Nepal Telecom International Gateway & Transit',
    sourcePath: NTC_PDF,
    en: {
      title: 'International Optical Transit Diversity for Landlocked Nepal: Reducing Single-Corridor Risks',
      question:
        'As a landlocked country, Nepal relies heavily on cross-border terrestrial optical routes through India (Raxaul/Bhairahawa/Biratnagar) plus northern links toward China. Analyze single-corridor vulnerabilities and technical transit-diversity strategies.',
      introduction:
        'When monsoon floods or border highway excavations cut southern terrestrial routes, Nepal’s national latency spikes unless diverse cross-border corridors protect traffic.',
      sections: [
        [
          '1. Geographic Bottlenecks & Submarine Cable Landing Distance',
          'Traffic traveling via Raxaul–Patna–Kolkata/Mumbai submarine cable landings faces multi-hundred-kilometer shared terrestrial duct risks, latency hops, and costly third-party Indian NLD transit fees. Relying on a single border gateway creates severe geopolitical and disaster exposure.',
        ],
        [
          '2. Multi-Gateway Geographic & Upstream Carrier Diversity',
          'Establish geographically separated optical border crossings across **East (Kakarbhitta/Biratnagar), Central (Birgunj/Raxaul), West (Bhairahawa/Nepalgunj/Mahendranagar)** paired with active **Northern Rasuwagadhi/Tatopani terrestrial capacity** toward Hong Kong/East Asia PoPs—buying diverse downstream submarine systems (SMW/AAE-1/BBG) via distinct Tier-1 transit ASNs and anchoring domestic caching/NPIX locally.',
        ],
      ],
      conclusion:
        'Diversifying East–West Indian gateways alongside northern trans-Himalayan routes and local caching insulates Nepal from cross-border blackouts.',
    },
    ne: {
      title: 'भूपरिवेष्टित नेपालका लागि अन्तर्राष्ट्रिय अप्टिकल ट्रान्जिट विविधता र जोखिम न्यूनीकरण',
      question:
        'भूपरिवेष्टित नेपालको इन्टरनेट ब्यान्डविथ मुख्यतः दक्षिणी सीमापार भारतीय भूमिगत अप्टिकल मार्गमा निर्भर रहँदाका जोखिम विश्लेषण गर्दै उत्तर–दक्षिण तथा पूर्व–पश्चिम विविध ट्रान्जिट रणनीति लेख्नुहोस् ।',
      introduction:
        'समुद्री केबलसम्म सिधा पहुँच नहुँदा एउटै सीमा नाका वा साझा भारतीय मार्ग अवरुद्ध भएमा देशको अन्तर्राष्ट्रिय जडान गम्भीर प्रभावित हुन्छ ।',
      sections: [
        [
          '१. एकल–करिडोर निर्भरता र समुद्री केबल दूरीको चुनौती',
          'रक्सौल–कोलकाता/मुम्बई समुद्री केबल बिन्दुसम्मको लामो स्थलगत मार्ग बाढी वा सडक खनाइले काटिने जोखिम, उच्च ट्रान्जिट शुल्क र अतिरिक्त लेटेन्सी नेपालको प्रमुख चुनौती हो ।',
        ],
        [
          '२. बहु–नाका भौगोलिक र अपस्ट्रिम विविधता रणनीति',
          'पूर्व (काँकडभिट्टा/विराटनगर), मध्य (वीरगञ्ज) र पश्चिम (भैरहवा/नेपालगञ्ज) का छुट्टाछुट्टै भारतीय नाकासँगै **रसुवागढी/तातोपानी उत्तरी अप्टिकल गेटवे** सक्रिय पारी हङकङ/पूर्वी एसियाली समुद्री केबल र भिन्न टियर–१ प्रदायकसँग जोड्ने तथा NPIX र स्वदेशी क्यासिङ विस्तार गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'पूर्व–पश्चिम र उत्तर–दक्षिण बहु–गेटवे विविधता तथा स्थानीय क्यासिङले भूपरिवेष्टित नेपालको डिजिटल सार्वभौमिकता जोगाउँछ ।',
    },
    rubric: [
      ['Identified shared terrestrial India corridor/flood/cost risks to submarine cable landings.', 'साझा स्थलगत मार्ग, बाढी कटान र महँगो ट्रान्जिट शुल्क जोखिम औँल्याइएको ।'],
      ['Proposed East/Central/West southern diversity + Northern gateway + Tier-1 & NPIX localization.', 'पूर्व–मध्य–पश्चिम नाका, उत्तरी रसुवागढी/तातोपानी गेटवे र NPIX स्थानीयकरण समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5052',
    subject: 'CDN & Caching Architecture',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Content Delivery & Edge Caching',
    sourcePath: NTC_PDF,
    en: {
      title: 'ISP Embedded CDN Caches, Consistent-Hash Edge Routing & Cache-Poisoning Defenses',
      question:
        'Video streaming and OS updates consume >70% of Nepalese residential bandwidth. Explain how ISP-embedded **Open Connect / Edge Caches** slash international transit costs, how CDNs route requests cleanly, and how engineers stop **HTTP Cache Poisoning**.',
      introduction:
        'Fetching the exact same 4K cricket stream or iOS update across Mumbai 50,000 times wastes scarce foreign exchange.',
      sections: [
        [
          '1. Edge Caching & Consistent-Hash Request Routing',
          'Placing provider cache appliances (Netflix/Google/Meta/Akamai) directly inside NTC’s regional PoPs (Kathmandu, Pokhara, Biratnagar, Nepalgunj) localized by BGP Anycast / EDNS-Client-Subnet DNS serves popular content straight over domestic fiber—cutting international transit demand by 50–65% and dropping latency to <5 ms; tiered origin shields use consistent hashing to avoid cache misses.',
        ],
        [
          '2. Defending Against Cache Poisoning & Thundering Herds',
          'Attackers exploit unkeyed HTTP headers (`X-Forwarded-Host`, `Vary` bugs) to inject XSS into shared CDN entries (**Web Cache Poisoning**)—stopped by strict cache-key canonicalization and unkeyed-header normalization; **Request Coalescing (Singleflight)** collapses thousands of simultaneous cold-cache misses into one origin fetch.',
        ],
      ],
      conclusion:
        'Regional ISP edge caches, request coalescing, and strict cache-key sanitation save massive transit cost safely.',
    },
    ne: {
      title: 'टेलिकम CDN क्यासिङ संरचना, कन्सिस्टेन्ट राउटिङ र वेब क्यास पोइजनिङ सुरक्षा',
      question:
        'भिडियो स्ट्रिमिङ र सफ्टवेयर अपडेटले ७०% भन्दा बढी ब्यान्डविथ ओगट्दछ । ISP भित्रै राखिने **Edge CDN Cache** ले विदेशी मुद्रा/ट्रान्जिट कसरी जोगाउँछ तथा **Request Coalescing** र **Web Cache Poisoning** सुरक्षा लेख्नुहोस् ।',
      introduction:
        'हजारौँ ग्राहकले एउटै भिडियो वा अपडेट बारम्बार भारत/सिंगापुरबाट तान्नुको सट्टा स्वदेशी PoP बाटै दिँदा लागत घट्छ र गति बढ्दछ ।',
      sections: [
        [
          '१. क्षेत्रीय एज क्यास र कन्सिस्टेन्ट ह्यास राउटिङ',
          'काठमाडौँ, पोखरा, विराटनगर र नेपालगञ्जका PoP मा ठूला प्लेटफर्मका एज क्यास उपकरण राखी एनीकास्ट/EDNS-Client-Subnet बाट स्थानीय फाइबरमै सेवा दिँदा अन्तर्राष्ट्रिय ट्रान्जिट ५०–६५% बच्दछ र लेटेन्सी <५ ms झर्दछ ।',
        ],
        [
          '२. क्यास पोइजनिङ रोकथाम र Request Coalescing',
          'कुनै अनकीड HTTP हेडर (`X-Forwarded-Host`) दुरुपयोग गरी साझा क्यासमा दुर्भावनापूर्ण पेज घुसाउने **Cache Poisoning** कडा क्यास–की नियमबाट रोकिन्छ; हजारौँ एकैसाथ आउने क्यास–मिसमा **Request Coalescing** ले मूल सर्भरलाई थिच्न दिँदैन ।',
        ],
      ],
      conclusion:
        'क्षेत्रीय एज क्यासिङ, Request Coalescing र सुरक्षित क्यास–की नीतिले स्वदेशी नेटवर्क सस्तो र द्रुत बनाउँछन् ।',
    },
    rubric: [
      ['Showed regional ISP caches + Anycast/EDNS-CS cutting transit 50–65% and <5ms latency.', 'क्षेत्रीय एज क्यास र एनीकास्ट/EDNS-CS बाट ट्रान्जिट बचत र कम लेटेन्सी स्पष्ट गरिएको ।'],
      ['Explained Web Cache Poisoning via unkeyed headers plus Singleflight coalescing.', 'अनकीड हेडर क्यास पोइजनिङ र Request Coalescing सुरक्षा समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5053',
    subject: 'QoS & Congestion Control',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Traffic Shaping, Policing & Active Queue Management',
    sourcePath: NTC_PDF,
    en: {
      title: 'QoS Shaping vs Policing (Token/Leaky Bucket), DiffServ DSCP & Anti-Bufferbloat FQ-CoDel',
      question:
        'Why do oversized home-router buffers freeze Zoom/gaming calls during file uploads (**Bufferbloat**)? Differentiate **Traffic Shaping** vs **Policing** (Leaky/Token Bucket), **DiffServ EF/AF classes**, and modern **FQ-CoDel / CAKE** queue management.',
      introduction:
        'Throwing megabytes of FIFO packet buffers onto broadband modems turns packet loss avoidance into 1,000-ms interactive latency disasters.',
      sections: [
        [
          '1. Token Bucket Policing vs Shaping & DiffServ Queuing',
          '**Policing** drops or re-marks out-of-profile bursts immediately without buffering (used at ingress BNGs), whereas **Shaping** buffers bursts inside queues to smooth transmission rates cleanly (used at enterprise egress). **DiffServ** marks real-time VoLTE/voice packets **EF (DSCP 46)** into strict Low-Latency Priority Queues while classifying video/data via **AF** classes.',
        ],
        [
          '2. Slaying Bufferbloat With `FQ-CoDel` / `CAKE`',
          'Instead of bloated Tail-Drop FIFOs that stay permanently full during bulk uploads, **FQ-CoDel** splits flows into separate fair queues and drops/ECN-marks packets whose *sojourn time* exceeds 5ms—preserving <15ms VoIP/gaming latency even while 100% of FTTH upload bandwidth runs saturated.',
        ],
      ],
      conclusion:
        'DiffServ priority classes paired with `FQ-CoDel` active queue management cure Bufferbloat across FTTH CPE and BNG routers.',
    },
    ne: {
      title: 'QoS सेपिङ र पोलिसिङ, DiffServ DSCP तथा बफरब्लोट निवारक FQ-CoDel व्यवस्थापन',
      question:
        'ठुलो फाइल अपलोड हुँदा घरको वाइफाइ राउटरमा **Bufferbloat** का कारण भ्वाइस/जुम कल किन अड्किन्छ? ट्राफिक सेपिङ बनाम पोलिसिङ (Token/Leaky Bucket), DiffServ DSCP र **FQ-CoDel** कसरी काम गर्दछन् लेख्नुहोस् ।',
      introduction:
        'ब्रोडब्यान्ड राउटरमा ठुला FIFO बफर भर्नाले प्याकेट त बच्दछ तर वास्तविक–समय कलमा १ सेकेन्डसम्मको भयानक ढिलाइ थप्दछ ।',
      sections: [
        [
          '१. ट्राफिक पोलिसिङ बनाम सेपिङ र DiffServ वर्ग',
          '**पोलिसिङ** ले बफर नगरी सीमा नाघेका प्याकेट तत्काल खसाल्दछ/चिन्ह बदल्दछ; **सेपिङ** ले बफर प्रयोग गरी दर समतल बनाएर पठाउँछ । **DiffServ** ले भ्वाइसलाई **EF (DSCP 46)** उच्च प्राथमिकता क्यु र अन्य डाटालाई **AF** वर्गमा राख्दछ ।',
        ],
        [
          '२. बफरब्लोट हटाउने आधुनिक `FQ-CoDel` प्रविधि',
          'ठुलो FIFO बफर भरिने **Bufferbloat** रोक्न **FQ-CoDel** ले हरेक प्रवाहलाई अलग फेयर–क्युमा राखी बफर बसाइ समय ५ ms नाघ्नासाथ ECN/ड्रप सिग्नल पठाउँछ—जसले अपलोड पूर्ण भरिँदासमेत कल लेटेन्सी १५ ms मुनि राख्दछ ।',
        ],
      ],
      conclusion:
        'DiffServ प्राथमिकता र `FQ-CoDel` क्यु व्यवस्थापनले ब्रोडब्यान्डमा अपलोडसँगै निर्बाध भ्वाइस/गेमिङ सुनिश्चित गर्दछ ।',
    },
    rubric: [
      ['Distinguished ingress Policing (drop/remark) vs buffered Shaping and DiffServ EF/AF.', 'पोलिसिङ र सेपिङ भिन्नता तथा DiffServ EF/AF स्पष्ट गरिएको ।'],
      ['Explained Bufferbloat FIFO lag solved via 5ms sojourn-time FQ-CoDel fair queuing.', 'बफरब्लोट समस्या र `FQ-CoDel` फेयर–क्यु/५ ms ड्रप समाधान समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5054',
    subject: 'Cellular RF & Spectrum Optimization',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Cellular Carrier Aggregation & RF Engineering',
    sourcePath: NTC_PDF,
    en: {
      title: '4G/5G Carrier Aggregation (CA), Supplementary Uplink (SUL) & Band-Pairing Strategy',
      question:
        'Low-band 800 MHz reaches deep rural Nepali valleys while 2600/3500 MHz carries huge speed only close to towers. Explain how **Intra/Inter-Band Carrier Aggregation (CA)** and **5G Supplementary Uplink (SUL)** combine coverage and capacity cleanly.',
      introduction:
        'High-frequency TDD mid-bands suffer severe uplink link-budget asymmetry because tiny 200 mW smartphones cannot scream back to distant towers.',
      sections: [
        [
          '1. Combining Coverage + Capacity via Carrier Aggregation',
          '**Carrier Aggregation (CA)** bonds multiple Component Carriers (up to 5+ CCs: Intra-band contiguous/non-contiguous or Inter-band e.g., **800 MHz FDD + 1800 MHz FDD + 2600/3500 MHz TDD**) logically inside MAC—letting macro low-band serve as the rock-solid **Primary Cell (PCell)** for mobility/control while high-band **Secondary Cells (SCells)** burst gigabit downlink throughput.',
        ],
        [
          '2. Fixing Smartphone Uplink Starvation With 5G SUL',
          'Because 3.5 GHz TDD uplink power decays early at cell edges, **Supplementary Uplink (SUL)** pairs a 3.5 GHz downlink carrier with an 800/1800 MHz low-band FDD uplink—expanding high-speed 5G cell radius by >40%.',
        ],
      ],
      conclusion:
        'Low-band PCell anchoring plus high-band SCells and SUL resolves cellular coverage-vs-capacity trade-offs cleanly.',
    },
    ne: {
      title: '४जी/५जी क्यारियर एग्रिगेसन (CA), सप्लिमेन्टरी अपलिङ्क (SUL) र ब्यान्ड संयोजन रणनीति',
      question:
        '८०० MHz ले टाढाको ग्रामीण भेगसम्म कभरेज दिन्छ भने २६००/३५०० MHz ले टावरनजिक मात्र उच्च गति दिन्छ । **Carrier Aggregation (CA)** र ५जी **Supplementary Uplink (SUL)** ले कभरेज र क्षमता कसरी जोड्दछन् लेख्नुहोस् ।',
      introduction:
        'उच्च फ्रिक्वेन्सीको ५जी टावरले तल बलियो सिग्नल पठाए पनि २०० mW ब्याट्री भएको सानो मोबाइलले टाढाबाट माथि सिग्नल पुर्‍याउन नसक्नु अपलिङ्क सीमा हो ।',
      sections: [
        [
          '१. CA मार्फत कम र उच्च ब्यान्डको एकीकरण',
          '**Carrier Aggregation** ले MAC तहमा ८००/१८०० MHz र २६००/३५०० MHz का धेरै क्यारियर एकैसाथ जोड्दछ: बलियो कम–ब्यान्डले **PCell** भई निरन्तर जडान सम्हाल्दछ र उच्च–ब्यान्ड **SCell** ले नजिकिँदा विशाल गति थप्दछ ।',
        ],
        [
          '२. सेल किनाराको समस्या हटाउने ५जी SUL',
          '३.५ GHz को अपलिङ्क छिट्टै कमजोर हुने हुँदा **SUL** ले डाउनलिङ्क ३.५ GHz मै चलाएर अपलिङ्क ८००/१८०० MHz मा सार्दछ, जसले उच्च–गतिको ५जी कभरेज दायरा ४०% भन्दा बढी फराकिलो बनाउँछ ।',
        ],
      ],
      conclusion:
        'कम–ब्यान्ड PCell, उच्च–ब्यान्ड SCell र SUL को संयोजनले सहरी गति र ग्रामीण कभरेज दुवै सन्तुलित बनाउँछ ।',
    },
    rubric: [
      ['Distinguished low-band PCell mobility anchoring vs high-band SCell burst CA.', 'कम–ब्यान्ड PCell स्थिरता र उच्च–ब्यान्ड SCell CA स्पष्ट गरिएको ।'],
      ['Explained 200mW smartphone uplink limit solved via low-band FDD 5G SUL pairing.', 'मोबाइल अपलिङ्क सीमा र कम–ब्यान्ड SUL समाधान समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5055',
    subject: 'RF Field Interference & PIM',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — RF Maintenance, PIM & Spectrum Diagnostics',
    sourcePath: NTC_PDF,
    en: {
      title: 'Hunting Cellular RF Interference: Passive Intermodulation (PIM), Rogue Repeaters & Spectrum Sweeps',
      question:
        'Kathmandu BTS sectors suddenly experience soaring UL noise floors and dropped calls despite clean core fiber links. Explain how engineers diagnose **Passive Intermodulation (PIM)**, illegal home cellular **boosters/repeaters**, and external interference using **Distance-to-PIM** and spectrum sweeps.',
      introduction:
        'Even 1 dB of unnoticed uplink interference halves cellular sector capacity—requiring disciplined field RF hunting beyond NOC screens.',
      sections: [
        [
          '1. Passive Intermodulation (PIM) From Loose/Rusty Connectors',
          'High transmit power mixing across non-linear corroded antenna bolts, loose DIN connectors, or nearby rusty rooftop tin sheets generates destructive $2f_1 - f_2$ third-order intermodulation falling straight inside sensitive UL receive bands—detected via specialized **two-tone PIM analyzers & Distance-to-PIM (DTP)** pinpointing exact faulty jumpers.',
        ],
        [
          '2. Stopping Rogue Boosters & External Noise',
          'Unlicensed basement cellular repeaters oscillate into nearby towers, saturating receiver AGC; field engineers track directional Yagi sweeps alongside NTA regulatory raids while enabling automated uplink interference-cancellation features in eNodeB/gNodeB.',
        ],
      ],
      conclusion:
        'Routine DTP PIM sweeps, weatherproof torque-checked jumpers, and NTA booster enforcement restore silent, high-capacity uplink floors.',
    },
    ne: {
      title: 'सेलुलर RF इन्टरफेरेन्स खोजी: प्यासिभ इन्टरमोड्युलेसन (PIM), अवैध रिपिटर र स्पेक्ट्रम स्क्यान',
      question:
        'कोर फाइबर ठीक हुँदाहुँदै सहरी BTS मा अपलिङ्क नोइज एक्कासि बढेर कल ड्रप हुने समस्या देखिन्छ । खिया/खुकुलो कनेक्टरबाट आउने **PIM**, अवैध मोबाइल बुस्टर र **Distance-to-PIM** पहिचान विधि लेख्नुहोस् ।',
      introduction:
        'अपलिङ्क नोइज थोरै मात्र बढ्दासमेत मोबाइल टावरको क्षमता र कभरेज आधा घट्दछ, जसको पहिचानका लागि फिल्ड RF जाँच अनिवार्य हुन्छ ।',
      sections: [
        [
          '१. प्यासिभ इन्टरमोड्युलेसन (PIM) र DTP पहिचान',
          'खुकुलो वा खिया लागेको एन्टेना कनेक्टर वा नजिकको जस्तापातामा उच्च सिग्नल ठोक्किँदा $2f_1 - f_2$ तेस्रो–क्रमको नोइज बनी अपलिङ्क ब्यान्डमा छिर्दछ; यसलाई **Two-tone PIM र Distance-to-PIM (DTP)** मिटरले ठीक बिन्दु पत्ता लगाई सच्याइन्छ ।',
        ],
        [
          '२. अवैध सिग्नल बुस्टर र बाह्य इन्टरफेरेन्स नियन्त्रण',
          'अवैध घरेलु रिपिटरले टावरको रिसिभर संतृप्त बनाउने हुँदा दिशात्मक यागी (Yagi) एन्टेना स्वीप र दूरसञ्चार प्राधिकरण (NTA) सँगको समन्वयमा जफत कारबाही गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'DTP परीक्षण, सुरक्षित टर्क–जडान जम्पर र अवैध बुस्टर नियन्त्रणले सेलुलर अपलिङ्क गुणस्तर उच्च राख्दछ ।',
    },
    rubric: [
      ['Explained corroded/loose metal non-linear $2f_1-f_2$ PIM and DTP fault location.', 'खिया/खुकुलो कनेक्टरबाट $2f_1-f_2$ PIM र DTP पहिचान स्पष्ट गरिएको ।'],
      ['Addressed oscillating unlicensed repeaters via directional Yagi sweeps & NTA action.', 'अवैध बुस्टरको दोलन प्रभाव, यागी स्वीप र NTA कारबाही समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5056',
    subject: 'Telecom Signaling Security',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — SS7, Diameter & 5G Signaling Firewalls',
    sourcePath: NTC_PDF,
    en: {
      title: 'Securing Telecom Signaling Planes: SS7 & Diameter Tracking Exploits vs STP/DEA Firewalls',
      question:
        'Legacy 2G/3G **SS7 (`MAP`)** and 4G **Diameter** roaming interconnects still allow rogue foreign partners to query subscriber GPS location (`ATI`/`SRI-SM`), intercept banking SMS OTPs, or trigger spoofed roaming redirects. Detail signaling firewall defenses.',
      introduction:
        'While Nepal upgrades toward 5G SEPP, fallback support for 2G/3G/4G visitors keeps legacy SS7 and Diameter attack surfaces wide open.',
      sections: [
        [
          '1. Classic SS7 & Diameter Signaling Exploits',
          'Attackers leasing compromised global SS7/Diameter point codes send unsolicited `MAP SendRoutingInfoForSM` or `AnyTimeInterrogation` queries to fetch victim IMSI/Cell-ID GPS locations silently, or inject `UpdateLocation` spoofing to hijack SMS OTPs destined for commercial banks.',
        ],
        [
          '2. GSMA FS.11/FS.19 Stateful Signaling Firewalls',
          'Deploy GSMA-compliant **STP/DRA Signaling Firewalls** enforcing Category-1/2/3 GSMA rules: strip inbound `ATI`/`PSI` queries from foreign peers unconditionally, run **Velocity/Plausibility Checks** (rejecting `UpdateLocation` from Europe 5 minutes after a genuine Kathmandu call), mask IMSI lookups via Home Routing (`SMS-HR`), and cross-correlate against live GTP mobility state.',
        ],
      ],
      conclusion:
        'Stateful GSMA STP/DRA firewalls, SMS Home Routing, and plausibility velocity checks shut down cross-border OTP and location exploits.',
    },
    ne: {
      title: 'टेलिकम सिग्नलिङ सुरक्षा: SS7 र Diameter बाट लोकेसन/OTP चोरी र STP/DEA फायरवाल प्रतिरक्षा',
      question:
        'पुरानो २जी/३जी **SS7** र ४जी **Diameter** रोमिङ नेटवर्क दुरुपयोग गरी बाह्य आक्रमणकारीले ग्राहकको लोकेसन पत्ता लगाउने र बैङ्कको SMS OTP चोर्ने खतरा कसरी उत्पन्न हुन्छ? GSMA सिग्नलिङ फायरवालका सुरक्षा उपाय लेख्नुहोस् ।',
      introduction:
        '५जी SEPP तिर जाँदासमेत २जी/३जी/४जी रोमिङ सँगै चल्ने हुनाले सिग्नलिङ कोर सधैँ सुरक्षित पारिनुपर्दछ ।',
      sections: [
        [
          '१. SS7 र Diameter बाट हुने मुख्य आक्रमण',
          'दुरुपयोग भएका विदेशी पोइन्ट–कोडबाट `AnyTimeInterrogation` वा `SendRoutingInfoForSM` पठाई ग्राहकको सेल–ID लोकेसन हेर्ने तथा नक्कली `UpdateLocation` पठाई बैङ्किङ SMS OTP अर्कैतर्फ मोड्ने गरिन्छ ।',
        ],
        [
          '२. GSMA मानक Stateful सिग्नलिङ फायरवाल र SMS Home Routing',
          'STP/DRA तहमा GSMA नियम लागु गरी विदेशीबाट आउने अनधिकृत `ATI`/`PSI` सिधै रोक्ने, **Velocity Check** (काठमाडौँमा भर्खर कल भएको सिम ५ मिनेटमै युरोप देखाए अस्वीकार गर्ने) र **SMS Home Routing** अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्टेटफुल सिग्नलिङ फायरवाल, गति–सम्भाव्यता जाँच र SMS Home Routing ले ग्राहकको गोपनीयता र वित्तीय OTP सुरक्षा गर्दछन् ।',
    },
    rubric: [
      ['Identified SS7 ATI/SRI-SM/UpdateLocation abuses enabling GPS tracking & SMS OTP hijack.', 'SS7/Diameter बाट लोकेसन ट्र्याकिङ र SMS OTP अपहरण कसुर स्पष्ट गरिएको ।'],
      ['Specified GSMA firewall Category blocking, velocity plausibility checks, and SMS-HR.', 'GSMA फायरवाल, भेलोसिटी जाँच र SMS Home Routing उपाय समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5057',
    subject: 'Broadband Access & Home Topology',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Broadband FTTH Last-Meter Engineering',
    sourcePath: NTC_PDF,
    en: {
      title: 'Last-Meter Broadband Bottlenecks: GPON Split Ratios, Wi-Fi ONT Saturation & FTTR Architecture',
      question:
        'Subscribers paying for "300 Mbps FTTH" frequently complain of 25 Mbps rooms and evening slowdowns despite clean OLT fiber links. Diagnose GPON split-ratio congestion, single-ONT concrete-wall Wi-Fi drops, and when **FTTR (Fiber-to-the-Room)** solves indoor gigabit delivery.',
      introduction:
        'Customer perception depends on the speed measured on their phone inside a concrete bedroom—not the fiber speed entering the hallway.',
      sections: [
        [
          '1. Shared PON Contention vs Concrete-Wall Indoor Attenuation',
          'On a 2.488/1.244 Gbps **GPON** port shared across 1:64 or 1:128 splitters, 4K evening peaks saturate shared downstream unless operators migrate high-tier users to 10G **XGS-PON** or tighten splits to 1:16/1:32. Worse, reinforced Nepali brick/concrete walls drop 5 GHz Wi-Fi by >20 dB—stranding multi-story homes on congested 2.4 GHz.',
        ],
        [
          '2. Wi-Fi Mesh Backhaul vs **FTTR** Transparent Micro-Fiber',
          'Wireless mesh repeaters halve airtime per hop across concrete slabs; running ultra-bendable transparent **FTTR** (`G.657.B3` micro-fiber) from a Primary ONT to Edge Wi-Fi 6/7 optical slave units delivers flat <2ms gigabit speed in every room cleanly.',
        ],
      ],
      conclusion:
        'Right-sizing PON split ratios alongside wired Ethernet or FTTR multi-room optical extensions fulfills advertised FTTH speeds.',
    },
    ne: {
      title: 'अन्तिम–मिटर ब्रोडब्यान्ड अवरोध: GPON स्प्लिट अनुपात, इँटा–पक्की घरको Wi-Fi र FTTR प्रविधि',
      question:
        '३०० Mbps FTTH लिँदा पनि राति गति घट्ने र अर्को कोठामा २५ Mbps मात्र आउने गुनासो आउँछ । GPON स्प्लिट अनुपात, पक्की पर्खालमा Wi-Fi क्षय र समाधानका रूपमा **FTTR (Fiber-to-the-Room)** को उपयोग लेख्नुहोस् ।',
      introduction:
        'घरको प्रवेशद्वारमा ३०० Mbps फाइबर आए पनि ग्राहकले मोबाइल चलाउने भित्री कोठासम्म उक्त गति नपुगेसम्म सेवा गुणस्तरीय मानिँदैन ।',
      sections: [
        [
          '१. साझा PON चाप र पक्की घरको सिग्नल अवरोध',
          '२.४८ Gbps GPON पोर्टमा १:६४ वा १:१२८ ग्राहक बाँड्दा बेलुकाको चापमा गति खस्किन्छ (जसलाई १:१६/१:३२ घटाउने वा १०G XGS-PON चाहिन्छ); साथै नेपालका इँटा–कङ्क्रिटका पर्खालले ५ GHz Wi-Fi सिग्नल २०+ dB घटाएर कोठाभित्र सुस्त २.४ GHz मा झार्दछ ।',
        ],
        [
          '२. वायरलेस मेसको सीमा र FTTR समाधान',
          'ताररहित मेस रिपिटरले प्रत्येक हपमा ब्यान्डविथ आधा घटाउँछ; मोड्दासमेत नभाँचिने पातलो **FTTR (`G.657.B3`)** फाइबर कोठा–कोठामा पुर्‍याई मुख्य ONT बाट उप–युनिट जोड्दा सबै तलामा स्थिर गिगाबिट गति मिल्दछ ।',
        ],
      ],
      conclusion:
        'नियन्त्रित PON स्प्लिट अनुपात र कोठा–केन्द्रित तारयुक्त/FTTR विस्तारले विज्ञापन गरिएअनुसारको वास्तविक FTTH अनुभव दिलाउँछ ।',
    },
    rubric: [
      ['Diagnosed 1:64/128 PON shared contention and >20dB brick/concrete 5GHz attenuation.', 'PON साझा स्प्लिट चाप र पक्की पर्खालको ५ GHz सिग्नल क्षय पहिचान गरिएको ।'],
      ['Contrasted half-rate wireless mesh hops against G.657.B3 micro-fiber FTTR multi-room delivery.', 'ताररहित मेसको ब्यान्डविथ ह्रास र FTTR (`G.657.B3`) समाधान समेटिएको ।'],
    ],
  }),
];
