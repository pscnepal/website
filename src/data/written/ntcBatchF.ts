import { ntcWQ } from './writtenFactory';
import type { WrittenQuestion } from './types';

const NTC_PDF =
  'https://psc.gov.np/site_uploads/course/20231110070338654dd5cad73731.pdf';

export const NTC_BATCH_F_QUESTIONS: WrittenQuestion[] = [
  ntcWQ({
    id: 'PSC-WR-5136',
    subject: 'Computer Architecture & Carrier Servers',
    marks: 10,
    sourceTitle: 'NTC Level 7 Syllabus — High-Performance Server Hardware',
    sourcePath: NTC_PDF,
    en: {
      title: 'Chiplet Interconnects (UCIe), Die-to-Die Latency & Thermal Throttling in Telecom Edge Servers',
      question:
        'Modern 128-core server CPUs powering telecom UPFs and vRAN pools move from monolithic dies to heterogeneous chiplets connected via UCIe. Analyze die-to-die bandwidth/latency trade-offs, cross-chiplet cache misses, and thermal throttling mitigation in high-density racks.',
      introduction:
        'Disaggregating compute, I/O, and AI-accelerator dies improves silicon yield, but turns intra-socket memory access into a miniature distributed topology.',
      sections: [
        [
          '1. Monolithic vs UCIe Chiplet Topology & Cross-Die Penalties',
          '**Yield vs Hop Latency**: Monolithic reticles suffer steep defect losses above 800 mm². **UCIe (Universal Chiplet Interconnect Express)** packs dense compute chiplets alongside separate I/O and HBM chiplets over silicon interposers or organic substrates (`< 2 ns` die-to-die latency, terabit/mm shoreline bandwidth).',
          '**SNC / Sub-NUMA Pinning**: Packet-processing threads scheduled on Chiplet A while NIC PCIe lanes terminate on Chiplet I/O die B incur extra cross-fabric hops and L3 snoop traffic. Telco DPDK workers must bind via **Sub-NUMA Clustering (SNC)** so each core polls local memory channels and co-located PCIe root ports.',
        ],
        [
          '2. Thermal Density & Carrier-Grade Throttling Defenses',
          'Stacked chiplets create localized **hotspots** (`> 95°C`) triggering aggressive P-state frequency drops (`PROCHOT`) that induce microsecond packet-jitter spikes on telco SLAs. Mitigations include **per-core thermal telemetry capping**, disabling non-deterministic Turbo Boost on pinned UPF cores, vapor-chamber cold plates, and **direct-to-chip liquid cooling** inside cramped urban CO racks.',
        ],
      ],
      conclusion:
        'Topology-aware Sub-NUMA pinning and deterministic thermal envelopes allow chiplet servers to sustain carrier-grade line rates without jitter.',
    },
    ne: {
      title: 'टेलिकम सर्भरमा चिपलेट इन्टरकनेक्ट (UCIe), लेटेन्सी र तापीय नियन्त्रण (Thermal Throttling)',
      question:
        'आधुनिक १२८–कोर टेलिकम सर्भरहरू मोनोलिथिक डाइबाट UCIe चिपलेट संरचनामा गइरहेका छन् । चिपलेटबीचको लेटेन्सी, क्यास-मिस र उच्च तापक्रमले ल्याउने फ्रिक्वेन्सी गिरावट (Throttling) कसरी समाधान गरिन्छ ?',
      introduction:
        'कम्प्युट र I/O चिपलेट अलग गर्दा उत्पादन लागत घटे पनि चिपभित्रै एक किसिमको वितरण गरिएको नेटवर्क (Fabric) बन्छ ।',
      sections: [
        [
          '१. UCIe टोपोलोजी र Sub-NUMA पिनिङ',
          '**डाइ–देखि–डाइ लेटेन्सी**: मोनोलिथिक चिप महँगो हुँदा **UCIe** ले स–साना चिपलेटलाई उच्च ब्यान्डविथ इन्टरपोजरले जोड्छ । तर DPDK थ्रेड एउटा चिपलेटमा र NIC PCIe लेन अर्को I/O चिपलेटमा पर्दा क्रस–डाइ हप र लेटेन्सी बढ्छ । यसलाई **Sub-NUMA Clustering (SNC)** मार्फत स्थानीय कोर–मेमोरी–NIC पिनिङ गरेर रोकिन्छ ।',
        ],
        [
          '२. तापीय घनत्व र टेलिकम जिटर नियन्त्रण',
          'चिपलेटको सानो भागमा ताप थुप्रिँदा **PROCHOT** सक्रिय भई CPU गति झर्छ र प्याकेट जिटर बढ्छ । समाधानका लागि निश्चित आधारभूत फ्रिक्वेन्सी लक गर्ने, टर्बो बुस्ट बन्द गर्ने र उच्च-घनत्व र्‍याकमा **लिक्विड कुलिङ** प्रयोग गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'SNC टोपोलोजी पिनिङ र स्थिर तापीय व्यवस्थापनले चिपलेट सर्भरमा अवरोधरहित टेलिकम लाइन–रेट सुनिश्चित गर्छ ।',
    },
    rubric: [
      ['Analyzed UCIe die-to-die hop latency, L3 snooping, and SNC core-to-NIC affinity', 'UCIe डाइ लेटेन्सी र Sub-NUMA (SNC) कोर-NIC पिनिङ स्पष्ट पारिएको'],
      ['Addressed chiplet hotspots, Turbo Boost jitter, and liquid cooling/frequency pinning', 'चिपलेट तापीय थ्रटलिङ र स्थिर फ्रिक्वेन्सी/कुलिङ उपाय लेखिएको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5137',
    subject: 'Systems Programming & Memory Allocators',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Memory Subsystems & Allocators',
    sourcePath: NTC_PDF,
    en: {
      title: 'NUMA-Aware Hugepage Allocators (jemalloc / tcmalloc vs Kernel Slab) in High-Throughput Daemons',
      question:
        'Explain why multi-threaded C++/Rust telecom ingress proxies suffer lock contention and TLB thrashing under default glibc `malloc`, and compare `jemalloc`/`tcmalloc` thread caches with Linux kernel SLUB allocators and 2MB/1GB hugepages.',
      introduction:
        'Every `alloc`/`free` across 64 concurrent packet threads stalls CPU pipelines if threads contend on global arenas or dirty page tables.',
      sections: [
        [
          '1. Thread-Local Arenas vs Global Locks (`jemalloc` / `tcmalloc`)',
          'Classic heap allocators serialize on arena mutexes and trigger cross-NUMA memory bouncing. **`jemalloc`** and **`tcmalloc`** partition allocations by **size classes** into per-thread caches (`tcache`) backed by NUMA-pinned arenas—satisfying 95%+ small allocations lock-free while decaying unused slabs back via `MADV_DONTNEED`.',
        ],
        [
          '2. Linux SLUB & Transparent vs Explicit Hugepages',
          'Inside the kernel, **SLUB** maintains lockless per-CPU fast paths for frequent fixed objects (`sk_buff`, inodes). In user space, backing `jemalloc` arenas with **explicit 2 MB / 1 GB HugePages** cuts 4-level page-table walks (`dTLB` misses) by 512×, avoiding the latency spikes caused by Linux **Transparent HugePages (THP)** background compaction.',
        ],
      ],
      conclusion:
        'NUMA-local thread-caching allocators paired with pre-reserved explicit hugepages eliminate heap locks and TLB stalls under telco burst loads.',
    },
    ne: {
      title: 'उच्च-गति डेमनमा NUMA-सचेत मेमोरी एलोकेटर (jemalloc/tcmalloc बनाम कर्नेल SLUB र HugePages)',
      question:
        'बहु–थ्रेड टेलिकम प्रोक्सीमा सामान्य glibc `malloc` किन लक–कन्टेन्सन र TLB थ्र्यासिङको सिकार हुन्छ ? `jemalloc`/`tcmalloc`, कर्नेल SLUB र 2MB/1GB HugePages को भूमिका तुलना गर्नुहोस् ।',
      introduction:
        'दर्जनौँ थ्रेडले एकैसाथ मेमोरी माग्दा र छोड्दा ग्लोबल लक र सानो ४ केबी पेज तालिकाले सीपीयू गति सुस्त बनाउँछ ।',
      sections: [
        [
          '१. थ्रेड–स्थानीय क्यास (tcache) र NUMA एरेना',
          '**`jemalloc`** र **`tcmalloc`** ले साइज–क्लास र प्रति–थ्रेड क्यास (`tcache`) मार्फत लक–रहित एलोकेसन गर्छन् र प्रत्येक थ्रेडलाई स्थानीय NUMA नोडबाटै मेमोरी दिन्छन् ।',
        ],
        [
          '२. कर्नेल SLUB र Explicit HugePages',
          'कर्नेलभित्र **SLUB** ले `sk_buff` जस्ता वस्तुलाई प्रति–CPU द्रुत पथ दिन्छ । प्रयोगकर्ता तहमा स्वचालित THP कम्पाक्सनको जिटर छल्न पूर्व–आरक्षित **2MB/1GB Explicit HugePages** प्रयोग गर्दा dTLB मिस नाटकीय रूपमा घट्छ ।',
        ],
      ],
      conclusion:
        'स्थानीय एरेना एलोकेटर र पूर्व–आरक्षित HugePages ले टेलिकम प्रोक्सीमा मेमोरी लेटेन्सी स्थिर राख्छन् ।',
    },
    rubric: [
      ['Contrasted glibc global arena locks against jemalloc/tcmalloc tcache and NUMA binding', 'jemalloc/tcmalloc को प्रति-थ्रेड क्यास र NUMA बाइन्डिङ तुलना गरेको'],
      ['Explained SLUB object caching and explicit hugepage dTLB miss reduction vs THP stalls', 'कर्नेल SLUB र Explicit HugePages बाट TLB मिस घटाउने फाइदा लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5138',
    subject: 'Operating Systems & Kernel Scheduling',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — OS Scheduling & Virtualization',
    sourcePath: NTC_PDF,
    en: {
      title: 'Linux CFS vs EEVDF Scheduler Fairness & Cgroup CPU Throttling Bugs in Microservices',
      question:
        'Latency-sensitive microservices inside Kubernetes frequently experience unexplained 100ms tail-latency spikes despite low average CPU utilization. Explain Linux CFS vs the newer EEVDF scheduler and diagnose CFS bandwidth cgroup throttling bugs.',
      introduction:
        'Container CPU limits enforce strict time-window quotas that interact destructively with multi-threaded runtimes like Go, JVM, and Node.js.',
      sections: [
        [
          '1. CFS Red-Black Tree vs EEVDF Virtual Deadlines',
          'Linux **CFS (Completely Fair Scheduler)** tracks accumulated `vruntime` in a red-black tree, requiring brittle `sched_latency` heuristics to keep I/O-bound tasks responsive. **EEVDF (Earliest Eligible Virtual Deadline First)** replaces these heuristics by tagging tasks with a **virtual eligible time** and **requested slice deadline**, dispatching latency-critical short-slice tasks deterministically without sacrificing long-run fairness.',
        ],
        [
          '2. Cgroup `cpu.max` Quota Exhaustion & Burst Throttling',
          'A Kubernetes pod limited to `1000m` (`100ms` per `100ms` CFS period) running 8 GC/worker threads burns its entire `100ms` slice in just **12.5 ms** of wall time—and the kernel freezes all threads for the remaining **87.5 ms**! Fixes include replacing rigid CFS CPU caps with **CPU shares/weights (`cpu.weight`)**, tuning shorter `cfs_period_us` carefully, or upgrading to kernels with **cgroup burst buffers**.',
        ],
      ],
      conclusion:
        'Understanding EEVDF virtual deadlines and removing destructive CFS hard quotas eliminates phantom container tail-latency spikes.',
    },
    ne: {
      title: 'लिनक्स CFS बनाम EEVDF सेड्युलर र कन्टेनरमा Cgroup CPU Throttling समस्या',
      question:
        'कम औसत सीपीयू प्रयोग हुँदाहुँदै पनि कुबर्नेटिज माइक्रोसर्भिसमा १०० मिलिसेकेन्डसम्मको टेल–लेटेन्सी किन देखिन्छ ? Linux CFS, नयाँ EEVDF र cgroup थ्रोटलिङ बग विश्लेषण गर्नुहोस् ।',
      introduction:
        'कन्टेनरको कडा सीपीयू सीमा (Limit) र बहु–थ्रेड रनटाइमबीचको टकरावले माइक्रोसर्भिसमा अनावश्यक रोकावट सिर्जना गर्छ ।',
      sections: [
        [
          '१. CFS बनाम EEVDF भर्चुअल डेडलाइन',
          'पुरानो **CFS** ले `vruntime` का आधारमा पालो दिँदा छोटा I/O कार्य कुर्नुपर्थ्यो, जसलाई **EEVDF** ले *Eligible Time* र *Virtual Deadline* मार्फत सटिक र निष्पक्ष समय-तालिकामा सुधार गरेको छ ।',
        ],
        [
          '२. Cgroup कोटा समाप्ति (Throttling) समस्या',
          '१००ms अवधिमा १ कोर कोटा पाएको पडका ८ थ्रेडले १२.५ms मै कोटा सिध्याएपछि कर्नेलले बाँकी **८७.५ms सबै थ्रेड रोकिदिन्छ (Throttling)** । यसलाई सुधार्न कडा CPU limit हटाई `cpu.weight` प्रयोग गर्ने वा बर्स्ट कोटा मिलाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'EEVDF सेड्युलिङ र अनावश्यक cgroup सीमा हटाउनाले कन्टेनरको टेल–लेटेन्सी पूर्णतः नियन्त्रण हुन्छ ।',
    },
    rubric: [
      ['Distinguished CFS vruntime scheduling from EEVDF virtual deadline eligibility', 'CFS र EEVDF भर्चुअल डेडलाइन कार्यप्रणाली स्पष्ट छुट्याएको'],
      ['Diagnosed multi-thread CFS quota depletion across 100ms periods and weight-based fixes', 'बहु-थ्रेड कोटा थ्रोटलिङ कारण र cpu.weight समाधान लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5139',
    subject: 'Storage Systems & NVMe Internals',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Storage Architecture & Flash FTL',
    sourcePath: NTC_PDF,
    en: {
      title: 'NVMe Zoned Namespaces (ZNS) vs Conventional FTL SSDs & Garbage-Collection Latency Spikes',
      question:
        'Conventional NVMe SSDs suffer severe p99 write-latency cliffs during background flash garbage collection under heavy RocksDB/CDR write workloads. Explain how Zoned Namespaces (ZNS) eliminate device-side Write Amplification and over-provisioning overhead.',
      introduction:
        'NAND flash cannot overwrite pages in place, forcing conventional Flash Translation Layers (FTLs) to hide block-erase cycles behind costly hidden copying.',
      sections: [
        [
          '1. Conventional FTL Hidden Copying & Latency Cliffs',
          'Conventional SSDs present flat logical block addresses (LBAs), forcing the SSD controller’s **FTL** to maintain huge DRAM mapping tables, reserve 20–28% hidden **over-provisioning**, and periodically pause incoming writes to copy valid pages and erase dirty blocks—causing sudden **GC tail spikes**.',
        ],
        [
          '2. ZNS Host-Managed Append-Only Zones',
          '**NVMe ZNS** exposes physical flash **erase zones** directly to host software like RocksDB or Ceph. Writes within each open zone must be strictly **sequential appends**, aligning LSM-tree SSTable compaction with flash erase boundaries (`Zone Reset`), slashing **Write Amplification Factor (WAF) near 1.0**, shrinking SSD DRAM cache, and delivering flat deterministic tail latency.',
        ],
      ],
      conclusion:
        'Coordinating LSM-tree compaction directly with ZNS append zones eliminates FTL double-GC and maximizes NVMe endurance.',
    },
    ne: {
      title: 'NVMe Zoned Namespaces (ZNS) बनाम परम्परागत FTL SSD र गार्बेज–कलेक्सन लेटेन्सी',
      question:
        'धेरै लेखिने RocksDB/CDR प्रणालीमा परम्परागत NVMe SSD मा किन अचानक p99 लेटेन्सी बढ्छ ? Zoned Namespaces (ZNS) ले कसरी Write Amplification र ओभर–प्रोभिजनिङ घटाउँछ ?',
      introduction:
        'NAND फ्ल्यासमा सिधै ओभरराइट गर्न नमिल्ने हुँदा आन्तरिक FTL ले लुकाएर गर्ने ब्लक सफाइ (GC) ले गम्भीर ढिलाइ ल्याउँछ ।',
      sections: [
        [
          '१. परम्परागत FTL समस्या',
          'सामान्य SSD ले समतल LBA देखाउँदा आन्तरिक **FTL** ले ठूलो DRAM नक्सा र २८% जगेडा स्थान राखेर पृष्ठभूमिमा पन्ना सार्दा आकस्मिक **GC लेटेन्सी स्पाइक** आउँछ ।',
        ],
        [
          '२. ZNS क्रमबद्ध अपेंड (Sequential Append) मोडेल',
          '**NVMe ZNS** ले फ्ल्यासका भौतिक इरेज जोन सिधै RocksDB जस्तो होस्ट सफ्टवेयरलाई दिन्छ, जहाँ क्रमबद्ध लेखाइ र **Zone Reset** मार्फत दोहोरो गार्बेज–कलेक्सन हटी WAF लगभग **१.०** मा झर्छ ।',
        ],
      ],
      conclusion:
        'ZNS जोन र LSM कम्पाक्सनको समन्वयले SSD आयु बढाउँदै स्थिर उच्च–गति लेखाइ दिन्छ ।',
    },
    rubric: [
      ['Explained FTL DRAM overhead, over-provisioning, and GC write-stall causes', 'परम्परागत FTL को ओभर-प्रोभिजनिङ र GC लेटेन्सी समस्या लेखेको'],
      ['Detailed ZNS sequential-append zones and Zone Reset alignment with LSM SSTables', 'ZNS अनुक्रमिक लेखाइ र LSM SSTable एकरूपताबाट WAF घट्ने स्पष्ट पारेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5140',
    subject: 'I/O Subsystems & Hardware Interrupts',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — PCIe Bus, IOMMU & Interrupt Handling',
    sourcePath: NTC_PDF,
    en: {
      title: 'PCIe Gen5 IOMMU Translation Caching (ATS/IOTLB) & NIC Interrupt Storm Mitigation',
      question:
        'At 100–400 Gbps wire speeds, enabling IOMMU DMA isolation can halve throughput due to IOTLB misses, while naive per-packet interrupts lock up CPU cores. Explain ATS/IOTLB acceleration and NAPI polling + interrupt coalescing defenses.',
      introduction:
        'High-speed SmartNICs push tens of millions of packets per second, turning naive address translation and IRQ dispatch into fatal CPU bottlenecks.',
      sections: [
        [
          '1. PCIe IOMMU Overhead vs IOTLB & ATS',
          'Strict **IOMMU** remaps IOVA addresses to physical RAM on every DMA descriptor to isolate VMs/containers, overflowing tiny **IOTLB** caches on random packet buffers. Mitigations include **1 GB / 2 MB hugepage IOVA mappings**, **PCIe Address Translation Services (ATS)** caching translations right on the NIC, or safe **VFIO pass-through** in dedicated trusted appliances.',
        ],
        [
          '2. Preventing Receive-Livelock: NAPI & Adaptive Coalescing',
          'Firing hardware IRQs per 64-byte packet causes **receive livelock** where CPUs spend 100% cycles saving registers without draining queues. Linux **NAPI** disables the RX IRQ after the first packet, polls up to `budget` frames in `softirq` batch mode, and pairs with **adaptive NIC interrupt moderation (`ethtool -C`)** to balance idle latency vs throughput.',
        ],
      ],
      conclusion:
        'Hugepage-backed IOTLBs, ATS caching, and NAPI adaptive coalescing prevent DMA translation and IRQ storms from choking 100G+ links.',
    },
    ne: {
      title: 'PCIe Gen5 IOMMU क्यासिङ (ATS/IOTLB) र १००Gbps NIC मा इन्टरप्ट आँधी नियन्त्रण',
      question:
        '१००–४०० Gbps गतिमा IOMMU सुरक्षा खोल्दा किन थ्रुपुट आधा घट्छ र प्रति–प्याकेट इन्टरप्टले CPU जाम हुन्छ ? ATS/IOTLB र NAPI को भूमिका व्याख्या गर्नुहोस् ।',
      introduction:
        'प्रतिसेकेन्ड करोडौँ प्याकेट आउँदा प्रत्येक DMA ठेगाना अनुवाद र हार्डवेयर इन्टरप्ट प्रणालीको मुख्य अवरोध बन्छन् ।',
      sections: [
        [
          '१. IOMMU IOTLB मिस र ATS समाधान',
          'सानो पेजमा DMA अनुवाद गर्दा **IOTLB** भरिने हुँदा **Hugepage IOVA म्यापिङ** र NIC मै अनुवाद राख्ने **PCIe ATS** प्रयोग गरी थ्रुपुट जोगाइन्छ ।',
        ],
        [
          '२. Receive-Livelock रोक्ने NAPI र Adaptive Coalescing',
          'प्रत्येक प्याकेटमा IRQ पठाउँदा सीपीयू जाम हुने समस्या (**Livelock**) रोक्न Linux **NAPI** ले पहिलो IRQ पछि इन्टरप्ट बन्द गरी ब्याचमा पोलिङ गर्छ र अनुकूलनीय समय सीमा (`ethtool -C`) मिलाउँछ ।',
        ],
      ],
      conclusion:
        'ATS/Hugepage अनुवाद र NAPI पोलिङले १००G+ नेटवर्कमा कम लेटेन्सी र उच्च थ्रुपुट सन्तुलन गर्छन् ।',
    },
    rubric: [
      ['Explained IOMMU IOTLB miss bottleneck and Hugepage/PCIe ATS acceleration', 'IOMMU IOTLB मिस समस्या र Hugepage/ATS समाधान स्पष्ट पारेको'],
      ['Described receive livelock and NAPI IRQ-suppression polling with adaptive coalescing', 'Receive-Livelock रोक्न NAPI पोलिङ र इन्टरप्ट कोलेसिङ लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5141',
    subject: 'Kernel Observability & eBPF Security',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Linux Kernel Internals & eBPF',
    sourcePath: NTC_PDF,
    en: {
      title: 'eBPF In-Kernel Verifier Safety, Bounded Loops & Zero-Copy Ring Buffers for Packet Telemetry',
      question:
        'How does the Linux eBPF verifier guarantee kernel safety without slowing packet paths, and why did `BPF_MAP_TYPE_RINGBUF` supersede older `PERF_EVENT_ARRAY` buffers for high-volume telecom telemetry?',
      introduction:
        'Loading custom bytecode directly into kernel hooks requires mathematical proof against infinite loops, null pointers, and out-of-bounds memory corruption.',
      sections: [
        [
          '1. Static Verifier Proofs & Bounded Loops',
          'Before JIT-compiling eBPF bytecode to native machine code, the **in-kernel verifier** performs **DAG symbolic execution**: proving every branch terminates (no unbounded loops—only `bpf_loop` or statically bounded loops), checking pointer arithmetic bounds against packet `data`/`data_end`, rejecting uninitialized stack reads, and enforcing **BTF type-safety**.',
        ],
        [
          '2. `BPF_MAP_TYPE_RINGBUF` vs `PERF_EVENT_ARRAY`',
          'Older `PERF_EVENT_ARRAY` allocated isolated per-CPU buffers forcing double-copying and out-of-order user-space event sorting. **`BPF_MAP_TYPE_RINGBUF`** provides a single shared multi-producer cache-aligned ring across all CPUs with **zero-copy `bpf_ringbuf_reserve()`**, strict chronological ordering, and adaptive epoll wakeups—eliminating dropped flow logs under burst traffic.',
        ],
      ],
      conclusion:
        'Static DAG verification and zero-copy shared ring buffers make eBPF safe and fast enough for production 5G core observability.',
    },
    ne: {
      title: 'लिनक्स eBPF भेरिफायर सुरक्षा, बाउन्डेड लुप र जिरो–कपी Ring Buffer टेलिमेट्री',
      question:
        'eBPF भेरिफायरले कर्नेल क्र्यास हुन नदिई कडा सुरक्षा कसरी सुनिश्चित गर्छ ? उच्च-चाप टेलिमेट्रीमा `PERF_EVENT_ARRAY` भन्दा `BPF_MAP_TYPE_RINGBUF` किन श्रेष्ठ छ ?',
      introduction:
        'कर्नेलभित्र सिधै बाइटकोड चलाउन अनन्त लुप र अवैध मेमोरी पहुँच असम्भव बनाउने गणितीय प्रमाण आवश्यक हुन्छ ।',
      sections: [
        [
          '१. भेरिफायर DAG परीक्षण र बाउन्डेड लुप',
          'JIT कम्पाइलअघि भेरिफायरले सबै बाटो समाप्त हुने (कुनै अनन्त लुप नभएको), प्याकेट सीमा (`data_end`) भित्रै रहेको र प्वइन्टर सुरक्षित भएको **स्थिर प्रमाण** जाँच्छ ।',
        ],
        [
          '२. साझा Ring Buffer को श्रेष्ठता',
          'पुरानो `PERF_EVENT_ARRAY` को दोहोरो कपी र क्रम बिग्रने समस्या हटाई **`BPF_MAP_TYPE_RINGBUF`** ले सबै CPU का लागि साझा क्रमबद्ध रिङ र **जिरो–कपी रिजर्भेसन** उपलब्ध गराउँछ ।',
        ],
      ],
      conclusion:
        'भेरिफायर प्रमाण र जिरो–कपी रिङ बफरले eBPF लाई उत्पादन टेलिकम निगरानीका लागि भरपर्दो बनाउँछन् ।',
    },
    rubric: [
      ['Detailed DAG path exploration, bounded loops, and pointer-bounds safety in verifier', 'भेरिफायरको DAG परीक्षण, बाउन्डेड लुप र प्वइन्टर सीमा सुरक्षा लेखेको'],
      ['Contrasted shared ordered zero-copy RINGBUF against per-CPU PERF_EVENT_ARRAY', 'RINGBUF को जिरो-कपी र क्रमबद्धता लाभ व्याख्या गरेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5142',
    subject: 'In-Memory Databases & OS Virtual Memory',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — OS Memory Management & Redis Internals',
    sourcePath: NTC_PDF,
    en: {
      title: 'Copy-on-Write (`fork`) Memory Amplification & Dirty-Page Writeback Stalls in Redis Snapshots',
      question:
        'When a busy 64 GB Redis telecom session cache triggers `BGSAVE` (`fork()`), latency can freeze and servers can hit OOM despite using only 55% RAM. Explain Copy-on-Write (CoW) page-fault amplification, THP bloat, and Linux `vm.dirty_bytes` writeback stalls.',
      introduction:
        'Virtual memory optimization via `fork()` assumes forked processes diverge slowly—an assumption broken under continuous telecom write storms.',
      sections: [
        [
          '1. CoW Page Faults & Transparent Hugepage (THP) 512× Bloat',
          '`fork()` clones only page-table entries (`PTEs`), marking pages read-only. As Redis handles incoming writes while the child dumps RDB snapshots, every modified page triggers a **Copy-on-Write fault**, allocating a new page copy—potentially **doubling RAM to 128 GB** (OOM). Worse, with **THP enabled**, touching 10 bytes copies an entire **2 MB hugepage** instead of **4 KB**, magnifying memory bloat and stall duration 512×.',
        ],
        [
          '2. Mitigating Writeback Freezes',
          'Disable **THP** (`never`), enable `vm.overcommit_memory=1`, cap writeback queues using **`vm.dirty_bytes` / `vm.dirty_background_bytes`** instead of percentages on large-RAM boxes, or partition shards under **32 GB** using **append-only diskless replication**.',
        ],
      ],
      conclusion:
        'Disabling THP, bounding dirty-page flush windows, and sizing shards within 50% physical headroom prevents `BGSAVE` OOM and pauses.',
    },
    ne: {
      title: 'Redis स्न्यापसटमा Copy-on-Write (fork) मेमोरी वृद्धि र Dirty-Page Writeback अवरोध',
      question:
        '६४ GB Redis सर्भरमा `BGSAVE` (`fork()`) चल्दा ५५% मात्र RAM प्रयोग भए पनि प्रणाली किन OOM भएर क्र्यास वा फ्रिज हुन्छ ? CoW, THP र `vm.dirty_bytes` को प्रभाव व्याख्या गर्नुहोस् ।',
      introduction:
        'पृष्ठभूमिमा ब्याकअप लिँदा लगातार भइरहेका लेखाइ कार्यले Copy-on-Write को फाइदालाई मेमोरी दोब्बर बनाउने जोखिममा बदल्छ ।',
      sections: [
        [
          '१. CoW र THP को ५१२× मेमोरी विस्तार',
          '`fork()` पछि मुख्य Redis ले डेटा फेर्दा **Copy-on-Write** ले पेजको प्रतिलिपि बनाउँदै मेमोरी दोब्बर पार्न सक्छ । **THP** सक्रिय भए सानो परिवर्तनमा पनि ४ KB को सट्टा **२ MB पेज** कपी भई लेटेन्सी र RAM खपत ५१२ गुणा बढ्छ ।',
        ],
        [
          '२. समाधान र कर्नेल ट्युनिङ',
          '**THP पूर्ण बन्द (`never`)** गर्ने, ठूलो RAM मा `vm.dirty_bytes` कडा सीमा तोक्ने र प्रति-इन्स्ट्यान्स ३२ GB मुनि साना शार्डमा बाँडेर **डिसलेस रेप्लिकेसन** अपनाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'THP निषेध र शार्ड आकार नियन्त्रणले Redis स्न्यापसट अवधिमा हुने अवरोध र OOM क्र्यास हटाउँछन् ।',
    },
    rubric: [
      ['Explained CoW memory doubling during RDB child dump and 512x THP page copy blowup', 'BGSAVE मा CoW दोब्बर मेमोरी र THP को २MB पेज विस्तार समस्या लेखेको'],
      ['Provided THP=never, vm.dirty_bytes tuning, and shard sizing/diskless replication fixes', 'THP=never, vm.dirty_bytes ट्युनिङ र सानो शार्ड उपाय प्रस्तुत गरेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5143',
    subject: 'Concurrent Programming & Low-Latency Queues',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Concurrent Data Structures',
    sourcePath: NTC_PDF,
    en: {
      title: 'Lock-Free Wait-Free Ring Buffers (LMAX Disruptor) & Cache-Line False Sharing Prevention',
      question:
        'Why do standard bounded blocking queues (`ArrayBlockingQueue`) fail sub-10-microsecond trading/telco rating engines, and how does the LMAX Disruptor pattern eliminate locks, GC churn, and false sharing?',
      introduction:
        'Mutexes trigger kernel context switches (~2–5 µs) and cache-coherency storms long before arithmetic logic executes.',
      sections: [
        [
          '1. Ring Buffer Pre-Allocation & Lock-Free Sequence Barriers',
          'Standard queues allocate/GC node objects and contend on shared `head`/`tail` locks. The **LMAX Disruptor** pre-allocates a power-of-2 **ring buffer** (`index & (size - 1)` bitmask) of reusable event slots. Producers claim slots via single atomic `compareAndSwap` on sequence cursors, while consumers read **WaitStrategies** (`BusySpin`, `Yielding`) and **SequenceBarriers** without locks—delivering predictable mechanical sympathy.',
        ],
        [
          '2. Eliminating False Sharing with 64-Byte Padding',
          'If producer `writeSeq` and consumer `readSeq` sit in the same **64-byte CPU cache line**, MESI cache-invalidation bounces across cores degrade performance by 10× (**false sharing**). Padding sequence counters to occupy isolated cache lines (`@Contended` or explicit 56-byte buffers) keeps core L1 caches strictly private.',
        ],
      ],
      conclusion:
        'Pre-allocated power-of-2 rings, lock-free sequence barriers, and cache-line padding achieve millions of events/sec at sub-microsecond latency.',
    },
    ne: {
      title: 'लक–रहित रिङ बफर (LMAX Disruptor) र Cache-Line False Sharing रोकथाम',
      question:
        'सामान्य ब्लकिङ क्युले माइक्रोसेकेन्ड तहको टेलिकम रेटिङ इन्जिनमा किन काम गर्दैन ? LMAX Disruptor ले लक, GC र False Sharing कसरी हटाउँछ ?',
      introduction:
        'म्युटेक्स लकले कर्नेल कन्टेक्स्ट–स्विच र कोरबीच क्यास इनभ्यालिडेसन निम्त्याई अत्यधिक समय खेर फाल्छ ।',
      sections: [
        [
          '१. पूर्व–आवंटित रिङ बफर र Sequence Barrier',
          '**Disruptor** ले २ को घाताङ्क आकारको स्थायी एरे प्रयोग गरी GC शून्य पार्छ र एकल एटोमिक `CAS` सिक्वेन्स कर्सरमार्फत लक–रहित लेखाइ–पढाइ समन्वय गर्छ ।',
        ],
        [
          '२. ६४–बाइट प्याडिङबाट False Sharing अन्त्य',
          'उत्पादक र उपभोक्ताका काउन्टर एउटै **६४–बाइट क्यास लाइन** मा पर्दा MESI प्रोटोकलले कोरहरू सुस्त पार्ने (**False Sharing**) हुँदा खाली बाइट प्याडिङ (`@Contended`) ले काउन्टर अलग गरिन्छ ।',
        ],
      ],
      conclusion:
        'स्थायी रिङ बफर र क्यास–लाइन प्याडिङले लक–रहित उच्च थ्रुपुट प्रणाली सम्भव बनाउँछन् ।',
    },
    rubric: [
      ['Described power-of-2 pre-allocated ring, CAS sequence barriers, and zero-GC behavior', 'Disruptor को पूर्व-आवंटित रिङ, CAS सिक्वेन्स र जिरो-GC लाभ लेखेको'],
      ['Explained 64-byte MESI false sharing and explicit padding/@Contended isolation', '६४-बाइट False Sharing र प्याडिङ समाधान स्पष्ट पारेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5144',
    subject: 'Vector Architectures & Signal Processing',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Vector ISAs & Codec Acceleration',
    sourcePath: NTC_PDF,
    en: {
      title: 'RISC-V Vector Extension (RVV 1.0) Variable-Length Vectors vs Fixed SIMD (AVX-512) in DSP/AI Codecs',
      question:
        'Contrast traditional fixed-width SIMD extensions (x86 AVX2 / AVX-512, ARM NEON) with the length-agnostic RISC-V Vector Extension (RVV 1.0) for telecom DSP filters and quantized AI inference workloads.',
      introduction:
        'Every time x86 widened SIMD from 128 to 256 to 512 bits, developers had to rewrite intrinsics and duplicate binaries.',
      sections: [
        [
          '1. Fixed-Width SIMD ISA Bloat & Downclocking',
          'Fixed SIMD (`AVX-512`) hardcodes register widths inside instruction opcodes, creating backward-compatibility bloat and scalar tail loops for non-multiple array sizes, while heavy 512-bit execution units often trigger **CPU thermal downclocking** across entire server sockets.',
        ],
        [
          '2. RVV 1.0 Vector-Length Agnostic (VLA) Programming',
          '**RISC-V RVV 1.0** exposes `vtype` and `vl` (dynamic vector length via `vsetvl`), enabling a **single compiled binary** to automatically scale across tiny 128-bit embedded IoT DSPs and 1024-bit data-center AI accelerators. Hardware register grouping (**LMUL** up to 8×) and built-in **per-element masking** eliminate scalar tail clean-up loops cleanly.',
        ],
      ],
      conclusion:
        'Length-agnostic RVV vector strips portable code from hardware register width while avoiding legacy SIMD instruction churn.',
    },
    ne: {
      title: 'RISC-V Vector Extension (RVV 1.0) बनाम निश्चित SIMD (AVX-512) आर्किटेक्चर',
      question:
        'टेलिकम DSP फिल्टर र एआई कोडेकमा परम्परागत निश्चित–चौडाइ SIMD (AVX-512/NEON) र लम्बाइ–निरपेक्ष RISC-V RVV 1.0 बीचको प्राविधिक भिन्नता तुलना गर्नुहोस् ।',
      introduction:
        'हार्डवेयर रजिस्टरको चौडाइ बढ्दा पुराना SIMD निर्देशनमा कोड पुनःलेखन र बाइनरी विभाजनको झन्झट रहन्थ्यो ।',
      sections: [
        [
          '१. निश्चित SIMD को सीमा र डाउनक्लकिङ',
          'AVX-512 ले ओपकोडमै ५१२ बिट स्थिर राख्ने हुँदा बाँकी तत्त्वका लागि स्केलर लुप चाहिन्छ र भारी युनिट चल्दा CPU फ्रिक्वेन्सी घट्छ ।',
        ],
        [
          '२. RVV 1.0 को Vector-Length Agnostic (VLA) डिजाइन',
          '**RVV** मा `vsetvl` र **LMUL** मार्फत एउटै कम्पाइल गरिएको बाइनरी १२८–बिट IoT चिपदेखि १०२४–बिट सर्भरसम्म स्वतः समायोजन हुन्छ र हार्डवेयर मास्किङले टेल लुप हटाउँछ ।',
        ],
      ],
      conclusion:
        'RVV १.० को लम्बाइ–निरपेक्ष ढाँचाले सफ्टवेयर पोर्टेबिलिटी र उच्च DSP/AI दक्षता एकसाथ प्रदान गर्छ ।',
    },
    rubric: [
      ['Identified fixed-SIMD opcode bloat, tail loops, and AVX-512 downclocking', 'निश्चित SIMD को बाइनरी दोहोरोपना र फ्रिक्वेन्सी गिरावट देखाएको'],
      ['Explained RVV vsetvl dynamic length, LMUL grouping, and hardware masking', 'RVV को vsetvl गतिशील लम्बाइ, LMUL र मास्किङ लाभ स्पष्ट पारेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5145',
    subject: 'System Binary Interfaces & ELF Security',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Compilers, Linkers & Binary Hardening',
    sourcePath: NTC_PDF,
    en: {
      title: 'System V ABI, Stack Frames & GOT/PLT Relocation Hardening (Full RELRO & PIE)',
      question:
        'Explain how Linux ELF dynamic linking resolves shared-library calls lazily via `.got.plt` and `.plt`, and detail how an attacker overwrites GOT pointers unless binaries enforce PIE, Stack Canaries, and Full RELRO.',
      introduction:
        'Understanding calling conventions and dynamic linker tables is foundational to eliminating memory-corruption exploits in C/C++ network daemons.',
      sections: [
        [
          '1. ABI Calling Convention & Lazy GOT/PLT Binding',
          'Under **x86-64 System V ABI**, arguments pass in `rdi, rsi, rdx, rcx, r8, r9`, keeping stack frames 16-byte aligned before `call`. Calls to `libc` jump via the **PLT** stub into the writable **GOT (Global Offset Table)**; on first invocation, the dynamic linker (`ld-linux.so`) resolves the symbol address lazily and patches `.got.plt`.',
        ],
        [
          '2. Hardening Against GOT Hijacking',
          'Because `.got.plt` remains writable at runtime, an arbitrary-write vulnerability lets attackers hijack `printf@GOT` to `system()`. Production telecom daemons must compile with **`-fPIE -pie`** (randomizing binary base via ASLR), **`-fstack-protector-strong`** (detecting stack overflows via canaries), and **`-Wl,-z,relro,-z,now` (Full RELRO)** to resolve all symbols at startup and remap the GOT strictly **read-only** before `main()`.',
        ],
      ],
      conclusion:
        'Full RELRO combined with PIE, stack canaries, and CET/shadow stacks neutralizes GOT-overwrite and return-oriented hijacks.',
    },
    ne: {
      title: 'ELF डायनामिक लिङ्किङ (GOT/PLT) र Full RELRO तथा PIE बाइनरी सुरक्षा',
      question:
        'Linux ELF बाइनरीमा `.got.plt` र `.plt` ले सेयर्ड लाइब्रेरी कल कसरी सुल्झाउँछन् ? आक्रमणकारीले GOT पोइन्टर बदल्न नपाउन PIE, Stack Canary र Full RELRO को भूमिका व्याख्या गर्नुहोस् ।',
      introduction:
        'C/C++ नेटवर्क डेमनमा हुने मेमोरी आक्रमण रोक्न एप्लिकेसन बाइनरी इन्टरफेस (ABI) र लिङ्कर तालिकाको सुरक्षा बुझ्नैपर्छ ।',
      sections: [
        [
          '१. System V ABI र Lazy GOT/PLT बाइन्डिङ',
          'PLT स्टबले पहिलो पटक `ld-linux.so` मार्फत ठेगाना खोजेर लेख्न मिल्ने **GOT** तालिकामा राख्छ ताकि अर्को कल सिधै पुगोस् ।',
        ],
        [
          '२. Full RELRO, PIE र Stack Canary रक्षा',
          'रनटाइममा GOT लेख्न मिल्ने हुँदा आक्रमणकारीले फंक्सन पोइन्टर बदल्ने जोखिम रहन्छ । **`-Wl,-z,relro,-z,now` (Full RELRO)** ले सुरुमै सबै प्रतीक समाधान गरी GOT लाई **Read-Only** बनाउँछ, जबकि **PIE** र **Stack Canary** ले ASLR र स्ट्याक सुरक्षा दिन्छन् ।',
        ],
      ],
      conclusion:
        'Full RELRO र PIE कम्पाइलेसन मानकले नेटवर्क सेवाका बाइनरीलाई GOT हाइज्याकबाट बचाउँछन् ।',
    },
    rubric: [
      ['Explained lazy PLT/GOT symbol resolution and arbitrary-write GOT hijack risk', 'PLT/GOT बाइन्डिङ र लेख्न मिल्ने GOT को जोखिम व्याख्या गरेको'],
      ['Specified Full RELRO (-z,relro,-z,now) read-only protection alongside PIE and stack canaries', 'Full RELRO, PIE र Stack Canary बाइनरी सुरक्षा उपाय लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5146',
    subject: 'Memory-Safe Systems Languages',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Secure Systems Software Engineering',
    sourcePath: NTC_PDF,
    en: {
      title: 'Rust Ownership, Lifetimes & Borrow Checker Eliminating Use-After-Free in Carrier Network Daemons',
      question:
        'Over 70% of critical CVEs in C/C++ network infrastructure stem from memory unsafety. Explain how Rust’s affine ownership rules, borrow checker (`&T` vs `&mut T`), and `Send`/`Sync` traits prevent use-after-free and data races at compile time without GC pauses.',
      introduction:
        'Telecom packet engines cannot afford stop-the-world garbage collection pauses yet demand absolute immunity from dangling pointers.',
      sections: [
        [
          '1. Compile-Time Ownership & Exclusive Borrowing',
          'In Rust, every value has a **single owner** whose scope exit deterministically inserts `drop()` (RAII without runtime GC). The **borrow checker** enforces **Aliasing XOR Mutability**: either multiple immutable readers (`&T`) OR exactly one exclusive mutable reference (`&mut T`), strictly bounded by compile-time **lifetimes (`\'a`)**—making dangling pointers, double-free, and iterator invalidation compiler errors.',
        ],
        [
          '2. Fearless Concurrency via `Send` / `Sync` & Isolated `unsafe`',
          'Data races across worker threads are blocked statically through marker traits **`Send`** (safe ownership transfer across threads) and **`Sync`** (safe shared `&T` access). Low-level hardware register MMIO or FFI calls stay quarantined inside audited **`unsafe` blocks** wrapped in safe abstractions.',
        ],
      ],
      conclusion:
        'Compile-time affine lifetimes give Rust C-equivalent deterministic performance while eliminating whole classes of memory and concurrency CVEs.',
    },
    ne: {
      title: 'टेलिकम नेटवर्क डेमनमा Rust ओनरसिप र बरो–चेकरद्वारा Use-After-Free तथा डेटा रेस उन्मूलन',
      question:
        'गार्बेज कलेक्टर (GC) विना नै Rust ले कसरी Use-After-Free, डबल-फ्री र बहु–थ्रेड डेटा रेस कम्पाइल समयमै रोक्छ ? Ownership, Borrow Checker र `Send`/`Sync` को भूमिका लेख्नुहोस् ।',
      introduction:
        'टेलिकम नेटवर्क सेवामा C/C++ का मेमोरी त्रुटि र GC पज दुवै अस्वीकार्य हुने हुँदा स्थिर मेमोरी सुरक्षा अपरिहार्य बनेको छ ।',
      sections: [
        [
          '१. एकल स्वामित्व र Aliasing XOR Mutability',
          'प्रत्येक मानको एकल मालिक भई स्कोप सकिएपछि स्वतः मेमोरी मुक्त हुन्छ । **Borrow Checker** ले कि त धेरै साझा पढाइ (`&T`) कि एक मात्र परिवर्तनशील (`&mut T`) अनुमति दिएर ड्याङ्लिङ पोइन्टर कम्पाइल समयमै रोक्छ ।',
        ],
        [
          '२. `Send`/`Sync` र सीमित `unsafe` घेरा',
          '**`Send`** र **`Sync`** ट्रेटले थ्रेडबीच असुरक्षित साझेदारी रोक्छन् भने हार्डवेयर/FFI कोड साना जाँचिएका **`unsafe`** ब्लकभित्र सुरक्षित राखिन्छन् ।',
        ],
      ],
      conclusion:
        'Rust को कम्पाइल–टाइम स्वामित्व प्रणालीले GC लेटेन्सीविनै शून्य मेमोरी-असुरक्षा लक्ष्य हासिल गर्छ ।',
    },
    rubric: [
      ['Explained single ownership RAII, &T vs &mut T aliasing rule, and lifetime bounds', 'एकल स्वामित्व, &T बनाम &mut T नियम र लाइफटाइम जाँच लेखेको'],
      ['Connected Send/Sync traits to data-race immunity and audited unsafe boundaries', 'Send/Sync थ्रेड सुरक्षा र सीमित unsafe ब्लक अभ्यास उल्लेख गरेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5147',
    subject: 'Dynamic Analysis & Program Sanitizers',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Software Testing & Verification',
    sourcePath: NTC_PDF,
    en: {
      title: 'Compiler Sanitizers (ASan, TSan, UBSan) vs Valgrind for Finding Memory & Race Bugs in C/C++',
      question:
        'Compare shadow-memory compiler sanitizers (`AddressSanitizer`, `ThreadSanitizer`, `UndefinedBehaviorSanitizer`) against dynamic binary instrumentation (`Valgrind Memcheck`) when debugging subtle heap corruption and race conditions in telecom billing C++ binaries.',
      introduction:
        'Memory corruption and heisenbugs often pass unit tests silently and surface only months later under production load.',
      sections: [
        [
          '1. Compiler Instrumentation (`ASan`, `TSan`, `UBSan`)',
          'Compiled directly via `-fsanitize=address,undefined` or `-fsanitize=thread`: **ASan** wraps allocations with **poisoned redzones** tracked via compact `1:8` **shadow memory** (~2× slowdown), catching out-of-bounds and use-after-free instantly. **TSan** tracks per-thread **vector clocks** in shadow state (~5–15× slowdown) to expose hidden data races, while **UBSan** traps signed integer overflow and misaligned access.',
        ],
        [
          '2. Valgrind Memcheck Comparison & CI Strategy',
          '**Valgrind** interprets unmodified release binaries on a synthetic CPU without recompilation, catching uninitialized reads well (`ASan` misses some without `MSan`), yet runs **20–50× slower** and cannot run multi-threaded `TSan`-grade race checks efficiently. Production pipelines pair **`ASan+UBSan` + LibFuzzer** on every PR and nightly **`TSan`** stress runs.',
        ],
      ],
      conclusion:
        'Shadow-memory sanitizers deliver order-of-magnitude faster feedback than binary emulators, catching fatal corruption prior to release.',
    },
    ne: {
      title: 'C/C++ बग पत्ता लगाउन Compiler Sanitizers (ASan, TSan, UBSan) बनाम Valgrind तुलना',
      question:
        'टेलिकम बिलिङको C++ बाइनरीमा हिप करप्सन र डेटा रेस पत्ता लगाउन `ASan`/`TSan`/`UBSan` र `Valgrind` को कार्यविधि, गति र उपयुक्तता तुलना गर्नुहोस् ।',
      introduction:
        'मेमोरी र थ्रेड रेसका सूक्ष्म त्रुटिहरू उत्पादन सर्भरमा क्र्यास हुनुअघि नै स्यानिटाइजर उपकरणबाट पत्ता लगाउनुपर्छ ।',
      sections: [
        [
          '१. स्याडो–मेमोरी स्यानिटाइजर (ASan, TSan, UBSan)',
          '**ASan** ले १:८ स्याडो मेमोरी र रेडजोन प्रयोग गरी ~२× सुस्त गतिमै बफर ओभरफ्लो र Use-After-Free समात्छ । **TSan** ले भेक्टर–क्लकबाट डेटा रेस र **UBSan** ले इन्टिजर ओभरफ्लो जाँच गर्छन् ।',
        ],
        [
          '२. Valgrind र CI परीक्षण रणनीति',
          '**Valgrind** पुन: कम्पाइल नगरी चले पनि **२०–५०× सुस्त** हुने र थ्रेड रेस समात्न नसक्ने हुँदा आधुनिक CI मा हरेक PR मा `ASan+UBSan` र रात्रिकालीन `TSan` फजिङ चलाइन्छ ।',
        ],
      ],
      conclusion:
        'स्याडो–मेमोरी स्यानिटाइजरहरूले Valgrind भन्दा कैयौँ गुणा छिटो मेमोरी र थ्रेड सुरक्षा सुनिश्चित गर्छन् ।',
    },
    rubric: [
      ['Explained ASan 1:8 shadow memory/redzones, TSan vector clocks, and UBSan checks', 'ASan स्याडो मेमोरी, TSan भेक्टर क्लक र UBSan जाँच स्पष्ट पारेको'],
      ['Contrasted 2x-15x sanitizer speed against 20x-50x Valgrind binary emulation', 'स्यानिटाइजर गति र Valgrind को सीमितता तथा CI उपयोग लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5148',
    subject: 'OS Networking & Socket Scalability',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Network Systems Programming',
    sourcePath: NTC_PDF,
    en: {
      title: 'Ephemeral Port Exhaustion, `TIME_WAIT` Recycling & File-Descriptor Limits in Reverse Proxies',
      question:
        'A high-traffic telecom API gateway starts throwing `EADDRNOTAVAIL` and `EMFILE` errors during top-up surges despite idle CPU. Diagnose ephemeral port exhaustion, `TIME_WAIT` socket buildup, and safe kernel tuning (`SO_REUSEADDR` vs `tcp_tw_reuse`).',
      introduction:
        'Each upstream TCP hop consumes kernel descriptors and a scarce 16-bit local port tuple against a given backend IP:port.',
      sections: [
        [
          '1. `EMFILE` Descriptors & Ephemeral 4-Tuple Ceiling',
          'Under `ulimit -n 1024`, gateways drop new accepts with **`EMFILE`**—fixed by raising systemd `LimitNOFILE` and `fs.nr_open`. Meanwhile, short-lived non-keepalive connections to a fixed backend IP:port max out the **`ip_local_port_range` (~28k–60k ports)** as closed sockets linger in **`TIME_WAIT` (2×MSL = 60s)** to absorb delayed duplicate segments, throwing **`EADDRNOTAVAIL`**.',
        ],
        [
          '2. Safe Mitigations vs Broken Hacks',
          'Never re-enable deprecated `tcp_tw_recycle` (breaks NAT clients violently). Fix properly by enabling **HTTP/gRPC persistent upstream connection pooling**, widening `net.ipv4.ip_local_port_range = 1024 65535`, using **multiple backend virtual IPs** (multiplying 64k tuples per IP), and enabling safe timestamp-checked **`tcp_tw_reuse=1`** for outbound sockets.',
        ],
      ],
      conclusion:
        'Upstream connection pooling and multi-IP socket distribution cure port exhaustion cleanly without violating TCP MSL safety.',
    },
    ne: {
      title: 'रिभर्स प्रोक्सीमा Ephemeral Port समाप्ति, `TIME_WAIT` थुप्रो र `EMFILE` त्रुटि समाधान',
      question:
        'टप–अप चापको बेला API गेटवेमा CPU खाली हुँदाहुँदै `EADDRNOTAVAIL` र `EMFILE` त्रुटि आउन थाल्छन् । फाइल डिस्क्रिप्टर सीमा, `TIME_WAIT` कारण र सुरक्षित कर्नेल समाधान लेख्नुहोस् ।',
      introduction:
        'ब्याकएन्डतर्फ खुल्ने प्रत्येक छोटो TCP कनेक्सनले कर्नेल डिस्क्रिप्टर र सीमित १६–बिट स्थानीय पोर्ट खपत गर्छ ।',
      sections: [
        [
          '१. `EMFILE` र `TIME_WAIT` (६० सेकेन्ड) अवरोध',
          'कम `LimitNOFILE` ले `EMFILE` निम्त्याउँछ भने ब्याकएन्डको एउटै IP:Port मा ६० सेकेन्ड **`TIME_WAIT`** मा अड्किने सकेटले स्थानीय पोर्ट रित्याएर `EADDRNOTAVAIL` दिन्छ ।',
        ],
        [
          '२. सुरक्षित कर्नेल र आर्किटेक्चर समाधान',
          'NAT बिगार्ने `tcp_tw_recycle` कहिल्यै नचलाउने; बरु **Persistent Connection Pooling**, फराकिलो `ip_local_port_range`, बहु–ब्याकएन्ड IP र आउटबाउन्ड **`tcp_tw_reuse=1`** लागू गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'कनेक्सन पुलिङ र पोर्ट दायरा विस्तारले TCP सुरक्षा नबिगारी पोर्ट समाप्ति पूर्ण रोक्छन् ।',
    },
    rubric: [
      ['Diagnosed ulimit/LimitNOFILE EMFILE and 2*MSL TIME_WAIT ephemeral port depletion', 'LimitNOFILE र TIME_WAIT का कारण पोर्ट र डिस्क्रिप्टर समाप्ति पहिचान गरेको'],
      ['Recommended persistent pooling, multi-IP backends, tcp_tw_reuse, and banned tw_recycle', 'कनेक्सन पुलिङ, बहु-IP, tcp_tw_reuse र tw_recycle निषेध उल्लेख गरेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5149',
    subject: 'Green Computing & Hardware Power Management',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Energy-Efficient Computing & RAN',
    sourcePath: NTC_PDF,
    en: {
      title: 'CPU Power-Gating, DVFS Governors & ACPI C-States Balancing Energy vs Wakeup Latency',
      question:
        'Telecom data centers consume massive off-peak idle electricity unless hardware power states are active—yet deep sleep states cause packet drops on bursty workloads. Contrast CPU **P-states (DVFS)** vs **C-states (power gating)** and configure power profiles for vRAN vs enterprise cloud pools.',
      introduction:
        'Modern processors scale dynamic switching power ($P \\propto C V^2 f$) alongside static leakage, trading microsecond wakeup latency for watt savings.',
      sections: [
        [
          '1. P-States (Frequency/Voltage) vs C-States (Clock/Power Gating)',
          '**P-states** dynamically scale voltage and frequency (`DVFS`, e.g., Linux `schedutil` vs `performance` governor) while cores remain actively executing. **C-states** shut down idle subsystems progressively: **C1** (clock gating, `< 2 µs` wakeup), **C1E**, up to **C6** (core power-gating flushing L1/L2 caches, `50–150 µs` wakeup penalty).',
        ],
        [
          '2. Workload-Split Tuning in Carrier Facilities',
          'Hard real-time **5G DU / UPF polling cores** (`isolcpus`) must lock `intel_idle.max_cstate=1` and `performance` P-state to guarantee sub-10µs jitter, while elastic **BSS/analytics worker nodes** use `schedutil` and deeper C6 states (or offload idle vRAN cells via NIC sleep triggers) to slash power draw by 30–40%.',
        ],
      ],
      conclusion:
        'Pinning shallow C1 on DPDK packet cores while enabling deep C6/DVFS on general cloud pools reconciles green efficiency with ultra-low latency.',
    },
    ne: {
      title: 'टेलिकम सर्भरमा CPU Power-Gating, DVFS (P-States) र C-States ऊर्जा–लेटेन्सी सन्तुलन',
      question:
        'अफ–पिक समयमा विद्युत् बचाउन गहिरो निद्रा (Deep C-states) खोल्दा बर्स्ट ट्राफिकमा प्याकेट ड्रप हुन सक्छ । P-states (DVFS) र C-states तुलना गर्दै vRAN र क्लाउड सर्भरको सेटिङ मिलाउनुहोस् ।',
      introduction:
        'आधुनिक प्रोसेसरले भोल्टेज–फ्रिक्वेन्सी घटाएर वा कोरको पावर काटेर ऊर्जा बचाउँछन्, जसले ब्युँझने समय (Wakeup Latency) सँग व्यापार गर्छ ।',
      sections: [
        [
          '१. P-States (DVFS) र C-States (Power Gating) भिन्नता',
          '**P-state** ले सक्रिय कोरको फ्रिक्वेन्सी/भोल्टेज (`schedutil`) घटाउँछ भने **C-state** ले खाली कोरको घडी (C1: `<2 µs`) देखि पूरै पावर (C6: `~100 µs`) बन्द गर्छ ।',
        ],
        [
          '२. टेलिकम कार्यभारअनुसार अलग ट्युनिङ',
          'वास्तविक–समय **vRAN/UPF** कोरमा `max_cstate=1` र `performance` लक गरी जिटर शून्य राखिन्छ भने सामान्य **BSS/क्लाउड** नोडमा `schedutil` र C6 प्रयोग गरी ३०–४०% बिजुली बचाइन्छ ।',
        ],
      ],
      conclusion:
        'कार्यभारअनुसार P/C-state वर्गीकरणले हरित ऊर्जा बचत र टेलिकम लेटेन्सी दुवै सुरक्षित गर्छ ।',
    },
    rubric: [
      ['Distinguished DVFS P-states from clock/power-gating C1..C6 wakeup latency costs', 'DVFS P-states र C1..C6 पावर गेटिङ ब्युँझने समय तुलना गरेको'],
      ['Assigned C1/performance to DPDK vRAN cores vs C6/schedutil to elastic cloud pools', 'vRAN कोर र सामान्य क्लाउड नोडका लागि अलग ऊर्जा सेटिङ तोकेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5150',
    subject: 'Database Engines & In-Memory Indexing',
    marks: 10,
    sourceTitle: 'NTC Level 7 Syllabus — High-Speed Indexing & Data Structures',
    sourcePath: NTC_PDF,
    en: {
      title: 'B-Tree vs Bw-Tree vs Adaptive Radix Tree (ART) for Latch-Free In-Memory Telco Routing Tables',
      question:
        'In-memory subscriber lookup and routing tables handling millions of concurrent reads/writes suffer cache misses and latch bottlenecks under classic B+ Trees. Compare conventional latched B+ Trees, Microsoft’s lock-free Bw-Tree, and the Adaptive Radix Tree (ART).',
      introduction:
        'When an index fits inside server DRAM, pointer chasing, L3 cache-line misses, and mutex latching dominate total lookup CPU cost.',
      sections: [
        [
          '1. Classic B+ Tree Latch Contention vs Lock-Free Bw-Tree',
          '**Latched B+ Trees** synchronize concurrent splits via pessimistic latch crabbing (`top-down`)—creating severe contention hotspots on root/hot pages, though **Optimistic Lock Coupling (OLC)** removes read latches via version counters.',
          'The **Bw-Tree** replaces in-place page writes with lock-free **CAS delta chains** prepended onto logical PIDs stored in a central mapping table—avoiding latches yet suffering high **pointer-chasing** and mapping-table indirection overhead in pure DRAM.',
        ],
        [
          '2. Adaptive Radix Tree (ART) & OLC Dominance',
          '**ART** abandons binary comparisons for a prefix-compressed **radix trie** whose node fanouts adapt dynamically (`Node4`, `Node16`, `Node48`, `Node256`) to stay memory-compact while using SIMD instructions (`_mm_cmpeq_epi8`) inside `Node16`. Height depends strictly on key length ($k$) rather than row count ($N$), making lookups $O(k)$ with far fewer cache misses—making **ART + Optimistic Lock Coupling** drastically faster than Bw-Trees in DRAM.',
        ],
      ],
      conclusion:
        'Adaptive Radix Trees paired with Optimistic Lock Coupling deliver predictable cache-friendly throughput unmatched by indirection-heavy lock-free trees.',
    },
    ne: {
      title: 'इन–मेमोरी टेलिकम राउटिङमा B-Tree, Bw-Tree र Adaptive Radix Tree (ART) को तुलना',
      question:
        'लाखौँ समवर्ती खोज र लेखाइ हुने इन–मेमोरी सब्सक्राइबर तालिकामा परम्परागत B+ Tree किन ल्याच र क्यास–मिसमा अड्किन्छ ? Bw-Tree र Adaptive Radix Tree (ART) सँग तुलना गर्नुहोस् ।',
      introduction:
        'सम्पूर्ण इन्डेक्स DRAM भित्रै अट्दा डिस्कभन्दा सीपीयू क्यास–मिस र थ्रेड ल्याच (Latch) मुख्य अवरोध बन्छन् ।',
      sections: [
        [
          '१. B+ Tree ल्याच र लक–रहित Bw-Tree को सीमितता',
          'सामान्य **B+ Tree** मा रुट/हट पेज लक हुँदा कन्टेन्सन बढ्छ । **Bw-Tree** ले म्यापिङ तालिका र CAS डेल्टा चेनमार्फत ल्याच हटाए पनि धेरै पोइन्टर घुम्नुपर्ने हुँदा शुद्ध मेमोरीमा सुस्त हुन्छ ।',
        ],
        [
          '२. Adaptive Radix Tree (ART) र SIMD गति',
          '**ART** ले डाइनामिक फ्यानआउट (`Node4/16/48/256`) र `Node16` भित्र **SIMD** तुलना प्रयोग गरी डेटाको सङ्ख्या $N$ होइन, कुञ्जी लम्बाइ $k$ अनुसार $O(k)$ गति दिन्छ । Optimistic Lock Coupling सँग जोड्दा यो अत्यधिक छिटो हुन्छ ।',
        ],
      ],
      conclusion:
        'ART र Optimistic Lock Coupling ले पोइन्टर घुमाइ र लक घटाएर इन–मेमोरी इन्डेक्समा उत्कृष्ट प्रदर्शन दिन्छन् ।',
    },
    rubric: [
      ['Compared B+ tree latch crabbing vs Bw-Tree CAS delta-chain mapping indirection overhead', 'B+ Tree ल्याच कन्टेन्सन र Bw-Tree डेल्टा-चेन ओभरहेड तुलना गरेको'],
      ['Explained ART Node4..Node256 compression, SIMD lookup, O(k) depth, and OLC concurrency', 'ART को गतिशील नोड, SIMD र O(k) लाभ लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5151',
    subject: 'Database Theory & Storage Trade-offs',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Storage Engines & Data Analytics',
    sourcePath: NTC_PDF,
    en: {
      title: 'RUM Conjecture (Read, Update, Memory/Space Amplification) & Bloom-Filter Sizing in LSM Trees',
      question:
        'Explain the **RUM Conjecture** governing storage-engine design, contrast B+ Trees vs LSM-Trees on Read, Write, and Space amplification, and calculate optimal Bloom-filter bit-budgeting in RocksDB.',
      introduction:
        'Every storage engine optimizes at most two of Read overhead, Update/Write cost, and Memory/Space amplification at the expense of the third.',
      sections: [
        [
          '1. RUM Trade-Off: B+ Tree vs Leveled LSM',
          '**B+ Trees** prioritize **Read speed** ($O(\\log_B N)$ single path) at the cost of high random-write **Write Amplification** (rewriting whole 16 KB pages for 100-byte updates) and 30%+ internal page fragmentation (**Space Amp**). **Leveled LSM-Trees** (RocksDB) convert writes into sequential WAL+MemTable bursts (**low Write Amp** ~10–15× leveled vs ~30× B+ tree) and ~1.1× **Space Amp**, paying **Read Amplification** across $L_0$ and multiple SSTable levels.',
        ],
        [
          '2. Bloom-Filter Bit Allocation Math',
          'To avoid checking absent keys in $L_1..L_k$ SSTables, RocksDB allocates roughly **`10 bits/key` (~1% false positive rate)** using $b \\approx -1.44 \\log_2(p)$. Reserving deeper bottommost level filters saves DRAM (`ribbon filters` save ~30% RAM over standard Bloom) where 90% of data resides.',
        ],
      ],
      conclusion:
        'Balancing leveled vs tiered compaction alongside 10-bit/key Ribbon/Bloom filters lets engineers tune RocksDB precisely along the RUM frontier.',
    },
    ne: {
      title: 'स्टोरेज इन्जिनको RUM Conjecture (Read, Update, Space Amplification) र Bloom Filter आकार',
      question:
        'स्टोरेज इन्जिन डिजाइनको **RUM Conjecture** व्याख्या गर्नुहोस् । Read, Update/Write र Space Amplification मा B+ Tree र LSM Tree तुलना गरी RocksDB को Bloom Filter बिट हिसाब गर्नुहोस् ।',
      introduction:
        'कुनै पनि डेटाबेस इन्जिनले पढ्ने गति, लेख्ने लागत र मेमोरी/डिस्क खपतमध्ये तीनैलाई एकैसाथ न्यूनतम पार्न सक्दैन ।',
      sections: [
        [
          '१. B+ Tree बनाम Leveled LSM',
          '**B+ Tree** पढाइमा छिटो भए पनि सानो अपडेटमा पूरै पेज लेख्दा उच्च Write Amplification बेहोर्छ, जबकि **LSM Tree** ले अनुक्रमिक लेखाइबाट छिटो अपडेट र कम Space Amplification दिन्छ तर बहु-स्तर जाँच्नुपर्ने Read मूल्य तिर्छ ।',
        ],
        [
          '२. Bloom Filter बिट गणना',
          'नभएको कुञ्जीका लागि डिस्क SSTable नखोल्न प्रति–कुञ्जी **~१० बिट (~१% False Positive)** छुट्याइन्छ ($b \\approx -1.44 \\log_2 p$) र ठूलो तल्लो तहमा Ribbon Filter ले ३०% RAM बचाउँछ ।',
        ],
      ],
      conclusion:
        'RUM सन्तुलन र उचित Bloom Filter आकारले LSM स्टोरेजलाई टेलिकम चापअनुसार ट्युन गर्न सघाउँछन् ।',
    },
    rubric: [
      ['Defined RUM Conjecture and contrasted B+ Tree vs Leveled LSM across R/W/S amplification', 'RUM Conjecture र B+ Tree बनाम LSM को त्रिकोणीय सन्तुलन लेखेको'],
      ['Calculated Bloom-filter bit ratio (~10 bits/key for 1% FPR) and ribbon/bottommost optimization', 'Bloom Filter को १० बिट/कुञ्जी सूत्र र मेमोरी बचत लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5152',
    subject: 'Distributed Transactions & Concurrency',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Distributed Systems & Transaction Safety',
    sourcePath: NTC_PDF,
    en: {
      title: 'Distributed Deadlock Detection (Wait-For Graphs vs Wound-Wait/Wait-Die) in Microservices',
      question:
        'Across sharded telecom billing databases, cyclic resource waits span multiple nodes. Compare centralized/distributed Wait-For Graph (WFG) deadlock detection against timestamp prevention schemes (**Wait-Die** and **Wound-Wait**) and edge-chasing timeout heuristics.',
      introduction:
        'Unlike single-node locks, cross-shard deadlocks cannot be observed locally by any single database node.',
      sections: [
        [
          '1. Global Wait-For Graphs & Phantom Deadlocks',
          'Detecting cross-node cycles requires exporting local lock-waits to build a **global Wait-For Graph (WFG)** or propagating **Chandy-Misra-Haas probe messages** along wait edges. Because network delays shift state while edges travel, asynchronous snapshots often flag **false "phantom" deadlocks** causing spurious aborts.',
        ],
        [
          '2. Timestamp Prevention (`Wound-Wait` / `Wait-Die`) & Bounded Timeouts',
          'Using unique HLC/Hyrise transaction timestamps ($T_1 < T_2$ means $T_1$ is older): **Wait-Die** allows older $T_1$ to wait for younger $T_2$, while younger $T_2$ aborts immediately ("dies") if blocked by older—avoiding cycles without global state. **Wound-Wait** preempts/aborts younger $T_2$ when older $T_1$ requests its lock, guaranteeing starvation-free forward progress and pairing cleanly with short **bounded lock timeouts**.',
        ],
      ],
      conclusion:
        'Timestamp ordering (`Wound-Wait`) combined with deterministic short timeouts avoids brittle global cycle scans and phantom aborts.',
    },
    ne: {
      title: 'डिस्ट्रिब्युटेड डेटाबेसमा डेडलक पत्ता लगाउने विधि (Wait-For Graph बनाम Wound-Wait / Wait-Die)',
      question:
        'शार्ड गरिएका टेलिकम बिलिङ डेटाबेसबीच हुने चक्रीय डेडलक कसरी समाधान गरिन्छ ? वैश्विक Wait-For Graph, Phantom Deadlock र `Wait-Die`/`Wound-Wait` टाइमस्ट्याम्प विधि तुलना गर्नुहोस् ।',
      introduction:
        'बहु–नोड कारोबारमा कुनै एउटा नोडले मात्र सम्पूर्ण प्रणालीको लक चक्र देख्न नसक्ने हुँदा विशेष डेडलक रोकथाम चाहिन्छ ।',
      sections: [
        [
          '१. वैश्विक Wait-For Graph र Phantom Deadlock',
          'विभिन्न नोडका लक जोडेर WFG वा प्रोब सन्देश पठाउँदा नेटवर्क ढिलाइका कारण वास्तवमा नभएको नक्कली (**Phantom**) डेडलक देखिने र सही कारोबार रद्द हुने जोखिम हुन्छ ।',
        ],
        [
          '२. `Wait-Die` र `Wound-Wait` टाइमस्ट्याम्प रोकथाम',
          'कारोबारको उमेर ($T_1$ पुरानो, $T_2$ नयाँ) अनुसार **Wait-Die** मा नयाँले कुर्न नपाएर मर्छ भने **Wound-Wait** मा पुरानोले नयाँलाई हटाएर अघि बढ्छ, जसले स्टारभेसनबिना चक्र असम्भव बनाउँछ ।',
        ],
      ],
      conclusion:
        'टाइमस्ट्याम्प–आधारित Wound-Wait र छोटा टाइमआउटले जटिल शार्ड प्रणालीमा सुरक्षित प्रगति दिन्छन् ।',
    },
    rubric: [
      ['Explained distributed WFG probing and network-delay phantom deadlock false positives', 'वितरित WFG र नेटवर्क ढिलाइले हुने Phantom Deadlock समस्या लेखेको'],
      ['Contrasted Wait-Die non-preemptive vs Wound-Wait preemptive timestamp prevention', 'Wait-Die र Wound-Wait टाइमस्ट्याम्प रोकथाम नियम स्पष्ट छुट्याएको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5153',
    subject: 'Database Concurrency Control',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Transaction Isolation & ACID Semantics',
    sourcePath: NTC_PDF,
    en: {
      title: 'Two-Phase Locking (2PL) vs Optimistic Concurrency Control (OCC) vs Serializable Snapshot Isolation (SSI)',
      question:
        'Why does Postgres `REPEATABLE READ` (Snapshot Isolation) permit **write skew anomalies** in telecom voucher redemptions, and how do **2PL**, **OCC**, and **SSI** prevent write skew under varying contention?',
      introduction:
        'Snapshot Isolation reads a consistent point-in-time snapshot without blocking writers—yet misses disjoint read-write anti-dependencies.',
      sections: [
        [
          '1. Write Skew Anomaly & Classic Fixes (`2PL`, `OCC`)',
          'If two concurrent transactions read the same voucher quota ("1 left"), update *different* rows, and commit, Snapshot Isolation detects no write-write conflict—causing **write skew** (double-redemption). **Strict 2PL** prevents this via shared/exclusive locks (`SELECT FOR UPDATE`), stalling under high read concurrency. **OCC** skips locks during execution and aborts conflicting transactions during a final **commit validation phase**, thriving on low contention yet thrashing on hot rows.',
        ],
        [
          '2. Serializable Snapshot Isolation (SSI)',
          '**SSI** (PostgreSQL `SERIALIZABLE`) preserves non-blocking snapshot reads while tracking **`rw-antidependency` edges** via lightweight `SIREAD` predicate locks. Whenever two consecutive dangerous anti-dependencies form a **dangerous structure cycle**, SSI aborts one transaction—delivering full **serializability** with near-SI speed under typical workloads.',
        ],
      ],
      conclusion:
        'SSI achieves strict serializability without pessimistic read locks, reserving explicit row locking only for extreme single-row hot spots.',
    },
    ne: {
      title: 'डेटाबेस कन्करेन्सी नियन्त्रण: 2PL, Optimistic (OCC) र Serializable Snapshot Isolation (SSI)',
      question:
        'टेलिकम भाउचर/कोटा रिडेम्सनमा Snapshot Isolation ले किन **Write Skew** समस्या निम्त्याउँछ ? उच्च र न्यून प्रतिस्पर्धामा **2PL**, **OCC** र **SSI** कसरी कार्य गर्छन् ?',
      introduction:
        'समान समयको स्न्यापसट पढ्दा दुई कारोबारले फरक पङ्क्ति अपडेट गरे पनि एकअर्काको पूर्वसर्त भङ्ग गर्ने खतरा रहन्छ ।',
      sections: [
        [
          '१. Write Skew र `2PL` बनाम `OCC`',
          'दुई कारोबारले एउटै कोटा पढेर फरक पङ्क्ति लेख्दा Snapshot Isolation ले द्वन्द्व देख्दैन (**Write Skew**) । **2PL** ले कडा लक लगाएर सुस्त बनाउँछ भने **OCC** ले अन्त्यमा जाँच्छ तर हट–स्पटमा धेरै कारोबार रद्द (Abort) गर्छ ।',
        ],
        [
          '२. Serializable Snapshot Isolation (SSI)',
          '**SSI** ले पढाइ नरोकीकनै `SIREAD` प्रेडिकेट लक र **`rw-antidependency`** चक्र जाँचेर खतरनाक संरचना बन्नेबित्तिकै एउटालाई रोकी पूर्ण Serializability प्रदान गर्छ ।',
        ],
      ],
      conclusion:
        'पढाइ नरोक्ने SSI ले सामान्य चापमा पूर्ण ACID सुरक्षा दिन्छ भने अत्यधिक हट–स्पटमा 2PL लक उपयुक्त हुन्छ ।',
    },
    rubric: [
      ['Illustrated Write Skew under Snapshot Isolation and compared 2PL locking vs OCC validation', 'Write Skew उदाहरणसहित 2PL र OCC बीचको व्यवहार तुलना गरेको'],
      ['Explained SSI SIREAD predicate tracking and rw-antidependency cycle detection', 'SSI को rw-antidependency र गैर-ब्लकिङ Serializability स्पष्ट पारेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5154',
    subject: 'Hybrid Analytical Database Architectures',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — HTAP & Columnar Database Design',
    sourcePath: NTC_PDF,
    en: {
      title: 'HTAP Engines: Row-Oriented Delta Stores Merged Into Columnar Segments for Real-Time Billing BI',
      question:
        'How do Hybrid Transactional/Analytical Processing (HTAP) databases serve real-time OLTP top-ups and vectorized OLAP revenue dashboards simultaneously from one engine without ETL lag?',
      introduction:
        'Classic architectures split Postgres (row OLTP) and ClickHouse/Snowflake (columnar OLAP) with minutes of fragile ETL pipeline lag.',
      sections: [
        [
          '1. Dual-Format Storage: Row/Delta + Columnar Main',
          'Pure columnar files compress brilliantly yet choke on single-row OLTP updates. **HTAP engines** (e.g., TiDB + TiFlash, DuckDB/SingleStore, SAP HANA) ingest live OLTP mutations into an **in-memory row/delta store** (or Raft-replicated row group) optimized for $O(1)$ primary-key point writes, then asynchronously compact frozen chunks into **SIMD-vectorized, dictionary-encoded columnar segments**.',
        ],
        [
          '2. Workload Isolation & Snapshot Coordination',
          'Analytical `GROUP BY` scans run across dedicated **columnar replicas or isolated CPU resource groups** reading consistent MVCC timestamps (`ReadIndex`), merging columnar segments seamlessly with tiny fresh delta buffers without starving sub-5ms OLTP checkout SLAs.',
        ],
      ],
      conclusion:
        'Row-delta ingestion with asynchronous columnar compaction and replica isolation eliminates ETL lag while protecting OLTP latency.',
    },
    ne: {
      title: 'HTAP आर्किटेक्चर: प्रत्यक्ष बिलिङ OLTP र स्तम्भीय (Columnar) OLAP को एकीकृत इन्जिन',
      question:
        'कुनै ETL ढिलाइविनै एउटै डेटाबेसले छिटो OLTP टप–अप र बृहत् OLAP राजस्व विश्लेषण कसरी सँगै चलाउँछ ? HTAP को Row-Delta र Columnar संरचना व्याख्या गर्नुहोस् ।',
      introduction:
        'पङ्क्ति (Row) र स्तम्भ (Column) ढाँचाका फरक आवश्यकताले परम्परागत प्रणालीमा ETL पाइप्लाइनको ढिलाइ ल्याउँथ्यो ।',
      sections: [
        [
          '१. Row Delta र Columnar Main दोहोरो भण्डारण',
          '**HTAP** इन्जिनले ताजा OLTP लेखाइलाई मेमोरीको **Row/Delta स्टोर** मा छिटो भण्डारण गरी पृष्ठभूमिमा त्यसलाई **SIMD–मैत्री संकुचित Columnar खण्ड** मा रूपान्तरण गर्छ ।',
        ],
        [
          '२. कार्यभार पृथकीकरण (Workload Isolation)',
          'ठूला `GROUP BY` विश्लेषणहरू अलग **Columnar रेप्लिका वा समर्पित CPU पुल** बाट समान MVCC टाइमस्ट्याम्पमा चल्ने हुँदा OLTP सेवाको लेटेन्सीमा कुनै असर पर्दैन ।',
        ],
      ],
      conclusion:
        'डेल्टा–कम्पाक्सन र कार्यभार पृथकीकरणले शून्य ETL ढिलाइमै वास्तविक–समय व्यापारिक विश्लेषण सम्भव पार्छन् ।',
    },
    rubric: [
      ['Explained row-delta ingestion plus background conversion into compressed SIMD columnar blocks', 'Row-Delta लेखाइ र पृष्ठभूमि Columnar संकुचन संयन्त्र स्पष्ट पारेको'],
      ['Addressed CPU/replica isolation and MVCC snapshot consistency for OLTP protection', 'OLTP सुरक्षाका लागि रेप्लिका पृथकीकरण र MVCC समन्वय लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5155',
    subject: 'Distributed Systems & Causality',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Distributed Consistency & Versioning',
    sourcePath: NTC_PDF,
    en: {
      title: 'Vector Clocks vs Dotted Version Vectors (DVV) Controlling Metadata Bloat in Dynamo-Style Stores',
      question:
        'In multi-master leaderless key-value stores (Dynamo/Riak style), why do naive **Vector Clocks** explode in size or generate false sibling conflicts under concurrent client updates, and how do **Dotted Version Vectors (DVV)** solve both?',
      introduction:
        'Tracking causality without a single primary requires causal version metadata—yet tracking per-client IDs scales poorly across millions of app servers.',
      sections: [
        [
          '1. Vector Clock Explosion & False Siblings',
          'If a Vector Clock creates an entry for every **client ID** that writes a key, millions of ephemeral microservices cause unbounded **clock metadata bloat**. Worse, if two clients concurrently overwrite a key via different servers without reusing server IDs properly, naive server-keyed clocks lose distinct write tracking and either silently clobber updates or explode into **duplicate siblings**.',
        ],
        [
          '2. Dotted Version Vectors (DVV) Solution',
          '**DVVs** tie version counters strictly to the **small fixed set of replica server nodes** (`N=3..5`), pairing a compact base summary vector (all causally seen versions per server) with a single **"dot" `(server_id, counter)`** representing the exact newly written value. Clients always attach the prior context they read, enabling exact causal dominance checks and bounded $O(N)$ metadata.',
        ],
      ],
      conclusion:
        'Dotted Version Vectors bound causal metadata strictly by replica factor while eliminating false sibling blowups in leaderless databases.',
    },
    ne: {
      title: 'Dynamo-शैली भण्डारणमा Vector Clocks बनाम Dotted Version Vectors (DVV) तुलना',
      question:
        'बहु–मास्टर की–भ्यालु डेटाबेसमा परम्परागत Vector Clock किन अत्यधिक ठूलो हुन्छ र झूटो सिब्लिङ (False Siblings) बनाउँछ ? Dotted Version Vectors (DVV) ले यो कसरी सुल्झाउँछ ?',
      introduction:
        'एकल लिडर नहुँदा समवर्ती लेखाइको कारण–कार्य सम्बन्ध पत्ता लगाउन सानो र सटिक संस्करण मेटाडेटा आवश्यक हुन्छ ।',
      sections: [
        [
          '१. Vector Clock को मेटाडेटा विस्फोट',
          'प्रत्येक **क्लाइन्ट ID** अनुसार भेक्टर राख्दा लाखौँ सर्भिसले घडीको आकार असीमित बनाउँछन्, र सानो राख्दा समवर्ती लेखाइ छुट्याउन नसकी गलत द्वन्द्व (False Siblings) बन्छन् ।',
        ],
        [
          '२. Dotted Version Vectors (DVV) समाधान',
          '**DVV** ले रेप्लिका सर्भर नोड ($N=3..5$) मात्र गन्ने सानो आधार भेक्टरसँग हरेक नयाँ लेखाइको एकल **Dot `(server_id, counter)`** जोडेर $O(N)$ आकारमै सटिक कारण–सम्बन्ध कायम राख्छ ।',
        ],
      ],
      conclusion:
        'DVV ले मेटाडेटा आकारलाई रेप्लिका सङ्ख्यामा सीमित गरी लिडर–रहित प्रणालीमा सही द्वन्द्व पहिचान दिलाउँछ ।',
    },
    rubric: [
      ['Identified client-ID vector bloat and server-ID false sibling merging pitfalls', 'क्लाइन्ट-ID भेक्टर आकार वृद्धि र झूटो सिब्लिङ समस्या देखाएको'],
      ['Explained DVV server-bounded summary vectors plus causal dot (node, counter)', 'DVV को सर्भर-सीमित आधार भेक्टर र एकल Dot संयन्त्र स्पष्ट पारेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5156',
    subject: 'Query Optimization & Relational Internals',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Database Query Planners',
    sourcePath: NTC_PDF,
    en: {
      title: 'Query Plan Stability, Parameter Sniffing & Adaptive Cardinality Feedback in Telecom Billing DBs',
      question:
        'A prepared SQL statement running smoothly for rural districts suddenly times out for Kathmandu subscribers due to **parameter sniffing** and stale histograms. Explain why cost-based optimizers mispick plans and how adaptive query execution fixes them.',
      introduction:
        'Skewed subscriber data causes one cached execution plan (`Nested Loop` vs `Hash Join`) to fail catastrophically across differing parameter values.',
      sections: [
        [
          '1. Parameter Sniffing & Correlated Predicate Misestimates',
          'When an optimizer compiles a prepared statement for a sparse district (`50 rows`), it caches an **Index Seek + Nested Loop Join** plan. When executed next for Kathmandu (`800,000 rows`), that cached plan triggers millions of random index lookups instead of a **Sequential Scan + Hash Join**. Multi-column **correlated predicates** (`district="Kathmandu" AND plan="5G"`) also suffer exponential underestimates under independence assumptions.',
        ],
        [
          '2. Multi-Column Stats & Adaptive Plan Execution',
          'Fixes include PostgreSQL **extended multi-column statistics (`CREATE STATISTICS`)**, Postgres 12+ `plan_cache_mode = force_custom_plan` for skewed queries, **dynamic plan switching** at runtime (switching Nested Loop to Hash Join mid-execution if row counts exceed thresholds), and **adaptive cardinality feedback** updating misestimated joins on subsequent runs.',
        ],
      ],
      conclusion:
        'Multi-column dependency statistics and runtime adaptive join switching shield skewed billing queries from catastrophic plan regressions.',
    },
    ne: {
      title: 'टेलिकम डेटाबेसमा Query Plan Stability, Parameter Sniffing र Adaptive Feedback',
      question:
        'कम ग्राहक भएको जिल्लाका लागि ठिक चल्ने तयार SQL क्वेरी काठमाडौँका ग्राहकमा किन अचानक टाइमआउट हुन्छ ? Parameter Sniffing र अनुकूली क्वेरी कार्यान्वयन व्याख्या गर्नुहोस् ।',
      introduction:
        'डेटा वितरणमा असमानता (Skew) हुँदा पहिलो पटक क्यास भएको क्वेरी योजना ठूलो डेटामा घातक बन्न पुग्छ ।',
      sections: [
        [
          '१. Parameter Sniffing र गलत कार्डिनालिटी अनुमान',
          'थोरै डेटाको लागि बनेको **Nested Loop Join** योजना ८ लाख ग्राहक भएको काठमाडौँमा चल्दा लाखौँ र्‍यान्डम I/O भई सर्भर सुस्त हुन्छ, र सहसम्बद्ध स्तम्भमा पङ्क्ति अनुमान गलत निस्कन्छ ।',
        ],
        [
          '२. बहु–स्तम्भ तथ्याङ्क र अनुकूली योजना',
          '`CREATE STATISTICS` बाट सहसम्बन्ध नाप्ने, तिरछा क्वेरीमा **Custom Plan** अपनाउने र रनटाइम पङ्क्ति सङ्ख्या नाघेमा बीचमै **Hash Join** मा सर्ने **Adaptive Execution** ले समस्या टार्छ ।',
        ],
      ],
      conclusion:
        'सहसम्बद्ध तथ्याङ्क र रनटाइम अनुकूली सुधारले विषम डेटामा समेत स्थिर क्वेरी प्रदर्शन दिन्छन् ।',
    },
    rubric: [
      ['Explained cached plan regression from skewed parameters (Nested Loop vs Hash Join)', 'असमान डेटामा Parameter Sniffing र Nested Loop को हानि स्पष्ट पारेको'],
      ['Proposed multi-column extended statistics, custom plans, and runtime adaptive switching', 'बहु-स्तम्भ तथ्याङ्क, Custom Plan र रनटाइम Adaptive Join समाधान लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5157',
    subject: 'Stream Processing & Lakehouse Sinks',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Exactly-Once Streaming Pipelines',
    sourcePath: NTC_PDF,
    en: {
      title: 'Streaming Exactly-Once Sinks: Two-Phase Commit (Kafka-to-Iceberg) vs Idempotent Upserts',
      question:
        'In Flink/Spark CDR pipelines writing to Apache Iceberg or transactional warehouses, contrast **Checkpoint-driven Two-Phase Commit (2PC) sinks** against **Idempotent Deterministic Upserts** during sudden worker crashes.',
      introduction:
        '"Exactly-once" processing inside an engine is meaningless if crash recovery duplicates records at the downstream database sink.',
      sections: [
        [
          '1. Checkpoint-Synchronized Two-Phase Commit (`2PC`)',
          'Flink injects **checkpoint barriers** into Kafka streams. On barrier arrival, the sink flushes uncommitted Parquet files to Iceberg staging (**pre-commit**) without updating metadata snapshots. Once the JobManager confirms every operator saved offsets atomically, the sink triggers **Iceberg snapshot commit** (`commit()`). Crashes before commit leave stale staged files invisible to readers, ensuring atomic exactly-once visibility.',
        ],
        [
          '2. Idempotent Keyed Upserts Trade-Offs',
          'Where sinks lack transactional commits (NoSQL/Redis/Elasticsearch), pipelines attach deterministic **composite keys `(partition, offset)` or `cdr_uuid`** so replays perform harmless **idempotent overwrites (`UPSERT`)**—requiring zero 2PC coordinator overhead yet unable to guarantee cross-partition read atomicity during partial replays.',
        ],
      ],
      conclusion:
        'Iceberg/Delta lakehouses leverage Flink 2PC commits for atomic snapshot batches, whereas non-transactional stores rely on deterministic idempotent keys.',
    },
    ne: {
      title: 'स्ट्रिमिङमा Exactly-Once सिङ्क: Two-Phase Commit (Kafka–Iceberg) बनाम Idempotent Upsert',
      question:
        'Flink बाट Apache Iceberg वा डेटाबेसमा CDR डेटा पठाउँदा बीचैमा क्र्यास भए दोहोरो डेटा नबनाउन Checkpoint-आधारित 2PC र Idempotent Upsert कसरी काम गर्छन् ?',
      introduction:
        'स्ट्रिम प्रोसेसिङ इन्जिनभित्रको शुद्धता बाहिरी भण्डारण (Sink) मा दोहोरो लेखाइ रोक्न नसके अधुरो रहन्छ ।',
      sections: [
        [
          '१. Checkpoint-आबद्ध 2PC सिङ्क',
          'Flink ले चेकपोइन्ट ब्यारियरमा नयाँ Parquet फाइल **Pre-Commit** गरी राख्छ र सबै अपरेटर सफल भएपछि मात्र **Iceberg Snapshot Commit** गरेर पाठकलाई एकैसाथ देखाउँछ ।',
        ],
        [
          '२. Idempotent Upsert को तुलना',
          'ट्रान्जेक्सन नचल्ने Redis/NoSQL सिङ्कमा अद्वितीय `cdr_uuid` कुञ्जीबाट दोहोरिने लेखाइलाई सुरक्षित **ओभरराइट (Idempotent)** बनाइन्छ, यद्यपि यसमा एकल स्न्यापसट परमाणुता हुँदैन ।',
        ],
      ],
      conclusion:
        'लेकहाउस स्न्यापसटमा २PC कमिट र NoSQL मा निर्धारक कुञ्जी Upsert ले सुरक्षित Exactly-Once व्यवहार दिन्छन् ।',
    },
    rubric: [
      ['Explained Flink checkpoint barrier pre-commit staging followed by atomic Iceberg snapshot commit', 'चेकपोइन्ट ब्यारियरमा Pre-commit र Iceberg एटोमिक कमिट प्रक्रिया लेखेको'],
      ['Contrasted deterministic UUID idempotent upserts for non-transactional sinks', 'गैर-ट्रान्जेक्सनल सिङ्कका लागि Idempotent कुञ्जी उपाए तुलना गरेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5158',
    subject: 'Compact Text Indexing & NLP Structures',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Data Structures & Local Language Processing',
    sourcePath: NTC_PDF,
    en: {
      title: 'Trie, DAWG & Finite State Transducer (FST) Compression for Devanagari Spell & NER Lookups',
      question:
        'Explain how Directed Acyclic Word Graphs (DAWGs) and **Finite State Transducers (FSTs)** compress multi-million-entry Nepali/Devanagari lexicons and telco prefix tables into tiny L3-resident structures compared to standard HashMaps or Tries.',
      introduction:
        'Pointer-heavy HashMaps storing Unicode strings bloat RAM by 5–10× and cannot execute fast prefix or fuzzy Levenshtein searches.',
      sections: [
        [
          '1. Trie to DAWG Suffix Sharing',
          'A **Trie** collapses common prefixes into shared ancestor paths yet explodes on inflectional suffixes (common in Nepali verb/case endings). Minimizing equivalent subtrees turns a Trie into a **DAWG (DAFSA)** merging identical **prefixes AND suffixes**, cutting node count by 5–10×.',
        ],
        [
          '2. FST Output Weighting & Lucene/Levenshtein Power',
          'An **FST** extends a DAWG by labeling transitions with partial output values (`bytes/ints`) summed along the traversal path—mapping Nepali root words or **E.164 dialing prefixes** directly to doc/tariff IDs inside **a few megabytes** of compact byte arrays. Combined with a **Levenshtein Automaton**, FSTs execute typo-tolerant Devanagari lookups in microseconds without scanning strings.',
        ],
      ],
      conclusion:
        'DAWG/FST minimization packs vast lexicons and routing tables into CPU cache while supporting instant prefix and fuzzy queries.',
    },
    ne: {
      title: 'नेपाली शब्दकोश र डायल-प्रिफिक्स खोजमा Trie, DAWG र Finite State Transducer (FST) संकुचन',
      question:
        'सामान्य HashMap वा Trie को तुलनामा **DAWG** र **FST** ले करोडौँ नेपाली/देवनागरी शब्द र टेलिकम नम्बर प्रिफिक्सलाई सानो L3 क्यासभित्र कसरी अटाउँछन् ?',
      introduction:
        'पोइन्टर–भरिएको HashMap ले धेरै RAM खान्छ र उपसर्ग वा हिज्जे–त्रुटि सहने खोज दिन सक्दैन ।',
      sections: [
        [
          '१. Trie बाट DAWG (उपसर्ग र प्रत्यय साझेदारी)',
          'Trie ले साझा सुरुवाती अक्षर जोड्छ भने **DAWG** ले समान अन्तिम **प्रत्यय (Suffix)** हाँगासमेत एकैमा गाभेर नोड सङ्ख्या ५–१० गुणा घटाउँछ ।',
        ],
        [
          '२. FST आउटपुट तौल र Levenshtein खोज',
          '**FST** ले किनारा (Edge) मै आंशिक मान जोड्दै नेपाली शब्द वा **E.164 नम्बर प्रिफिक्स** लाई सिधै ट्यारिफ ID मा पुर्‍याउँछ र लेभेन्स्टाइन अटोमेटनसँग मिलेर माइक्रोसेकेन्डमै त्रुटि–सहिष्णु खोज गर्छ ।',
        ],
      ],
      conclusion:
        'FST संकुचनले विशाल देवनागरी शब्दकोश र राउटिङ तालिकालाई सानो मेमोरीमै अत्यधिक छिटो खोजयोग्य बनाउँछ ।',
    },
    rubric: [
      ['Showed how DAWGs merge shared suffixes beyond Trie prefix sharing', 'Trie को उपसर्ग र DAWG को प्रत्यय दुवै साझेदारी संकुचन लेखेको'],
      ['Explained FST edge-output accumulation and Levenshtein fuzzy prefix search efficiency', 'FST आउटपुट मान जोड्ने तरिका र Levenshtein त्रुटि-सहिष्णु खोज लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5159',
    subject: 'String Algorithms & Deep Packet Indexing',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Algorithms & Pattern Matching',
    sourcePath: NTC_PDF,
    en: {
      title: 'Suffix Arrays, LCP Arrays & FM-Index (Burrows-Wheeler) for Substring Inspection in Massive Logs',
      question:
        'When inspecting gigabytes of archived telecom logs or malware payload corpora for arbitrary *infix* substrings, traditional inverted word indexes fail. Explain **Suffix Arrays + LCP** and the compressed **FM-Index**.',
      introduction:
        'Arbitrary substring search (`*pattern*`) across multi-gigabyte un-tokenized text demands full-text self-indexing without 10× space blowup.',
      sections: [
        [
          '1. Suffix Arrays & LCP Binary Search',
          'A **Suffix Tree** finds any $m$-length substring in $O(m)$, yet eats 15–20 bytes per input character. A **Suffix Array (SA)** stores simply the **sorted integer start offsets** of all suffixes (`4 bytes/char`), pairing with a **Longest Common Prefix (LCP)** array to locate all occurrences via binary search in $O(m + \\log n)$ time.',
        ],
        [
          '2. FM-Index via Burrows-Wheeler Transform (BWT)',
          'An **FM-Index** compresses the underlying text using the **Burrows-Wheeler Transform (BWT)** plus sampled **Rank/Select checkpoints** (`Occ` tables) using **Wavelet Trees**. It supports exact backward substring search in $O(m)$ time while using **less space than the uncompressed raw log itself**, ideal for compressed DPI/SIEM signature forensics.',
        ],
      ],
      conclusion:
        'Suffix Arrays with LCP and BWT-based FM-Indexes enable instant arbitrary substring forensics at a fraction of raw text size.',
    },
    ne: {
      title: 'विशाल लगमा मध्य–शब्द खोज (Substring Search) का लागि Suffix Array, LCP र FM-Index (BWT)',
      question:
        'शब्दमा नबाँडिएका विशाल टेलिकम लग वा मालवेयर डेटाभित्र जुनसुकै मध्य–भाग (`*pattern*`) खोज्न सामान्य इन्डेक्स असफल हुन्छ । **Suffix Array + LCP** र संकुचित **FM-Index** व्याख्या गर्नुहोस् ।',
      introduction:
        'कुनै पनि अक्षर–समूहको तत्काल खोजका लागि कम मेमोरीमै पूर्ण–पाठ इन्डेक्सिङ आवश्यक हुन्छ ।',
      sections: [
        [
          '१. Suffix Array र LCP बाइनरी खोज',
          'मेमोरी खाने Suffix Tree को सट्टा **Suffix Array** ले क्रमबद्ध अफसेट मात्र राख्छ र **LCP** तालिकाको मद्दतले $O(m + \\log n)$ समयमै नतिजा निकाल्छ ।',
        ],
        [
          '२. Burrows-Wheeler (BWT) आधारित FM-Index',
          '**FM-Index** ले BWT रूपान्तरण र `Rank/Select` वेभलेट ट्री प्रयोग गरी **मूल फाइलभन्दा पनि कम ठाउँमा** $O(m)$ गतिमा सटिक खोज गर्न सक्षम बनाउँछ ।',
        ],
      ],
      conclusion:
        'Suffix Array र FM-Index ले विशाल साइबर फरेन्सिक लगमा सानो मेमोरीबाटै तत्काल खोज सम्भव पार्छन् ।',
    },
    rubric: [
      ['Contrasted Suffix Tree bloat against Suffix Array + LCP O(m + log n) substring search', 'Suffix Array + LCP को कम मेमोरी र बाइनरी खोज समय लेखेको'],
      ['Explained BWT FM-Index Wavelet Rank/Select backward search smaller than raw corpus', 'BWT आधारित FM-Index को संकुचित O(m) खोज स्पष्ट पारेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5160',
    subject: 'Computational Geometry & RF Planning',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Algorithms & Spatial Cellular Coverage',
    sourcePath: NTC_PDF,
    en: {
      title: 'Voronoi Diagrams, Delaunay Triangulation & Planar Sweeps in Cellular BTS Coverage Planning',
      question:
        'How do RF planning tools model nearest-tower association polygons and handoff neighbor lists across thousands of NTC base stations using **Voronoi diagrams**, **Delaunay triangulation**, and **Fortune’s sweep-line algorithm**?',
      introduction:
        'Optimizing cell handovers and detecting coverage holes requires partitioning 2D/3D geographic coordinates cleanly in $O(n \\log n)$ time.',
      sections: [
        [
          '1. Voronoi Dominance Regions & Delaunay Dual',
          'Given $n$ tower coordinates, a **Voronoi diagram** partitions the terrain into convex dominance polygons where every point inside cell $i$ is closest to tower $i$. Its geometric dual—**Delaunay triangulation** (maximizing minimum triangle angles to avoid skinny sliver triangles)—connects **first-ring handover neighbor towers** directly, while empty circumcircle centers mark maximal **coverage dead-zone candidates**.',
        ],
        [
          '2. $O(n \\log n)$ Construction & Terrain Weighting',
          'Both structures compute in **$O(n \\log n)$** via **Fortune’s sweep-line** (beach-line parabolas) or Bowyer-Watson incremental flipping. Real mountainous Nepali RF planners generalize these into **Multiplicatively Weighted Voronoi diagrams** factoring antenna TX power and terrain elevation attenuation.',
        ],
      ],
      conclusion:
        'Delaunay-Voronoi duality computes nearest-cell boundaries, neighbor handover graphs, and dead-spot circumcenters efficiently in $O(n \\log n)$.',
    },
    ne: {
      title: 'सेलुलर BTS कभरेज योजनामा Voronoi Diagram, Delaunay Triangulation र स्वचालित छिमेकी सूची',
      question:
        'हजारौँ टेलिकम टावरको सेवा क्षेत्र र ह्यान्डओभर छिमेकी सूची तयार पार्न RF प्लानिङ टुलले **Voronoi**, **Delaunay Triangulation** र **Fortune’s Sweep** कसरी प्रयोग गर्छन् ?',
      introduction:
        'भौगोलिक नेटवर्कमा कुन क्षेत्र कुन टावरको नजिक छ र कभरेज खाली ठाउँ कहाँ छ भनी पत्ता लगाउन $O(n \\log n)$ ज्यामितीय एल्गोरिदम चाहिन्छ ।',
      sections: [
        [
          '१. Voronoi क्षेत्र र Delaunay द्वैत सम्बन्ध',
          '**Voronoi** ले प्रत्येक टावरको नजिकको क्षेत्र विभाजन गर्छ भने यसको द्वैत **Delaunay Triangulation** ले सीधा **ह्यान्डओभर छिमेकी टावर** जोड्छ र खालि वृत्त केन्द्रले कम कभरेज विन्दु देखाउँछ ।',
        ],
        [
          '२. $O(n \\log n)$ निर्माण र पहाडी समायोजन',
          '**Fortune’s Sweep-Line** बाट $O(n \\log n)$ मै बन्ने यस ढाँचामा नेपालको पहाडी भूगोलअनुसार ट्रान्समिट पावर समेटिएको **Weighted Voronoi** लागू गरिन्छ ।',
        ],
      ],
      conclusion:
        'Voronoi–Delaunay ज्यामितिले टावर सीमा, ह्यान्डओभर तालिका र ब्ल्याक–स्पट पत्ता लगाउन छिटो र गणितीय आधार दिन्छ ।',
    },
    rubric: [
      ['Linked Voronoi cells to tower dominance and Delaunay edges/circumcenters to handovers/holes', 'Voronoi क्षेत्र र Delaunay किनारा/ह्यान्डओभर तथा खाली विन्दु सम्बन्ध लेखेको'],
      ['Stated O(n log n) Fortune sweep-line complexity and TX-power weighted Voronoi adaptation', 'O(n log n) समय र पावर-आधारित Weighted Voronoi अनुकूलन उल्लेख गरेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5161',
    subject: 'Combinatorial Optimization & Scheduling',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Graph Algorithms & Resource Allocation',
    sourcePath: NTC_PDF,
    en: {
      title: 'Hungarian Algorithm (Bipartite Matching) & Gale-Shapley Stable Allocation in Telecom Scheduling',
      question:
        'Contrast the **$O(V^3)$ Hungarian Algorithm** for minimum-cost bipartite matching against the **$O(n^2)$ Gale-Shapley Deferred Acceptance** algorithm for allocating telecom field crews to maintenance dispatches and OFDMA frequency resource blocks.',
      introduction:
        'Assigning scarce engineers, wavelengths, or radio resource blocks optimally separates utilitarian efficiency from preference stability.',
      sections: [
        [
          '1. Hungarian Algorithm ($O(V^3)$): Global Cost Minimization',
          'When dispatching $n$ fiber-splicing crews to $n$ fault sites with travel-time cost matrix $C_{ij}$, the **Hungarian (Kuhn-Munkres) algorithm** adjusts dual vertex potentials (row/column reduction) and augments alternating paths to find the **globally minimum-sum total cost assignment** in $O(V^3)$—similarly maximizing sum-rate in cellular OFDMA subcarrier allocation.',
        ],
        [
          '2. Gale-Shapley ($O(n^2)$): Stability Against Rogue Pairs',
          'When both sides carry **ordinal preference rankings** (e.g., D2D pair selection or trainee-to-region postings), minimizing sum-cost may create unstable blocking pairs wanting to defect mutually. **Gale-Shapley Deferred Acceptance** guarantees a **stable matching** with zero blocking pairs in $O(n^2)$ runtime.',
        ],
      ],
      conclusion:
        'Use Hungarian matching when global numeric cost/throughput sums dominate, and Gale-Shapley when mutual preference stability prevents defection.',
    },
    ne: {
      title: 'टेलिकम कार्यतालिका र स्रोत बाँडफाँडमा Hungarian Algorithm र Gale-Shapley स्थिर म्याचिङ',
      question:
        'फाइबर मर्मत टोली खटाउँदा वा OFDMA सब–क्यारियर बाँड्दा विश्वव्यापी न्यूनतम लागत खोज्ने **$O(V^3)$ Hungarian Algorithm** र प्राथमिकता सन्तुलन राख्ने **$O(n^2)$ Gale-Shapley** कसरी फरक छन् ?',
      introduction:
        'सीमित प्राविधिक वा रेडियो स्रोत जोडा मिलाउँदा कुल दक्षता चाहिन्छ कि आपसी सहमतिमा आधारित स्थिरता भन्ने आधारमा एल्गोरिदम छानिन्छ ।',
      sections: [
        [
          '१. Hungarian (Kuhn-Munkres) कुल लागत न्यूनीकरण',
          'दूरी वा समय लागत तालिका भएको बेला डुअल पोटेन्सियल र अल्टरनेटिङ पाथमार्फत $O(V^3)$ समयमा **न्यूनतम कुल लागत वा अधिकतम थ्रुपुट** म्याचिङ निकाल्छ ।',
        ],
        [
          '२. Gale-Shapley स्थिर म्याचिङ',
          'दुवै पक्षको रुचि क्रम हुँदा आपसी सन्तुष्टि भङ्ग गर्ने जोडी (**Blocking Pair**) नबन्ने **स्थिर जोडा** $O(n^2)$ मै सुनिश्चित गर्छ ।',
        ],
      ],
      conclusion:
        'सङ्ख्यात्मक लागत/दर लक्ष्यमा Hungarian र रुचि स्थिरता चाहिने प्रणालीमा Gale-Shapley प्रयोग गरिन्छ ।',
    },
    rubric: [
      ['Explained O(V^3) Hungarian global cost-minimization/sum-rate bipartite matching', 'Hungarian को O(V^3) कुल लागत/थ्रुपुट म्याचिङ स्पष्ट पारेको'],
      ['Contrasted O(n^2) Gale-Shapley stability against blocking pairs under ordinal preferences', 'Gale-Shapley को Blocking-pair मुक्त स्थिर म्याचिङ तुलना गरेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5162',
    subject: 'Randomized Algorithms & Load Balancing',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Distributed Load Balancing & Hashing',
    sourcePath: NTC_PDF,
    en: {
      title: 'Power of Two Random Choices & Consistent Hashing with Bounded Loads in Stateless Proxies',
      question:
        'Why do stateless horizontal proxies using pure uniform random selection still produce $\\Theta(\\log n / \\log \\log n)$ server hot-spots, and how do the **Power of Two Choices (P2C)** and **Consistent Hashing with Bounded Loads** flatten cluster skew cleanly?',
      introduction:
        'Without central global state coordination, distributed proxies must prevent accidental queue pile-ups and cache-key stampedes.',
      sections: [
        [
          '1. Power of Two Random Choices ($O(\\log \\log n)$ Max Load)',
          'Throwing $n$ requests uniformly at random into $n$ servers yields a tallest queue of $\\Theta(\\log n / \\log \\log n)$—worsened by variable request latencies. Simply sampling **two random backends** (`P2C`, used in Envoy/NGINX) and picking the one with **fewer active inflight requests** shrinks maximum queue depth exponentially to **$\\Theta(\\log \\log n)$** with zero central lock!',
        ],
        [
          '2. Consistent Hashing with Bounded Loads',
          'Pure consistent hashing maintains cache locality yet crashes hot-key shards during viral events. **Bounded-load consistent hashing** imposes a load cap $c \\cdot \\text{avg\\_load}$ ($c \\approx 1.25$); if a key’s home node exceeds cap, requests walk clockwise on the hash ring to the next eligible server—preserving high cache hit rates without cascading shard collapse.',
        ],
      ],
      conclusion:
        'P2C crushes random queuing variance at $O(1)$ per request, while bounded-load rings protect stateful caches from viral hot-key meltdowns.',
    },
    ne: {
      title: 'प्रोक्सी लोड ब्यालेन्सिङमा Power of Two Random Choices (P2C) र Bounded-Load Consistent Hashing',
      question:
        'केन्द्रीय समन्वयविनै अनियमित (Random) लोड वितरण गर्दा सर्भरमा किन तातो विन्दु (Hot-spot) बन्छ ? **Power of Two Choices** र **Bounded-Load Consistent Hashing** ले यो कसरी सुल्झाउँछन् ?',
      introduction:
        'दर्जनौँ स्वतन्त्र प्रोक्सीले एकैसाथ ब्याकएन्ड छान्दा सानो सुधारले क्युको असमानता नाटकीय रूपमा घटाउन सकिन्छ ।',
      sections: [
        [
          '१. Power of Two Choices (P2C)',
          'एउटा मात्र ब्याकएन्ड छान्दा अधिकतम लोड $\\Theta(\\log n / \\log \\log n)$ पुग्छ, तर केवल **दुई र्‍यान्डम नोड छानेर कम लोड भएको लिँदा** अधिकतम क्यु घटेर **$\\Theta(\\log \\log n)$** मा झर्छ ।',
        ],
        [
          '२. सीमाबद्ध Consistent Hashing (Bounded Loads)',
          'भाइरल हट–कीले एउटै क्यास नोड नढालोस् भनी औसत लोडको $1.25\\times$ सीमा नाघ्नेबित्तिकै घडी दिशाको अर्को नोडमा ट्राफिक सारिन्छ ।',
        ],
      ],
      conclusion:
        'P2C र Bounded-Load रिङले केन्द्रीय लकविनै सन्तुलित लोड र उच्च क्यास हिट सुरक्षित गर्छन् ।',
    },
    rubric: [
      ['Showed P2C dropping max load from log n/log log n to O(log log n) without global state', 'P2C बाट अधिकतम क्यु भार O(log log n) मा झर्ने गणितीय लाभ लेखेको'],
      ['Explained 1.25x bounded-load clockwise spillover protecting stateful caches on hot keys', 'Bounded-Load रिङको हट-की सुरक्षा संयन्त्र स्पष्ट पारेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5163',
    subject: 'Probabilistic Data Structures',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — High-Speed Filtering & NAT Session Tables',
    sourcePath: NTC_PDF,
    en: {
      title: 'Cuckoo Filters & Quotient Filters Supporting Fast Deletion in Carrier CGNAT Session Tables',
      question:
        'Standard Bloom filters forbid item deletion without bloated 4-bit Counting Bloom arrays. Explain how **Cuckoo Filters** and **Quotient Filters** support rapid $O(1)$ insertion, lookup, and **deletion** in high-churn carrier CGNAT/firewall blocklists.',
      introduction:
        'Session tables add and expire tens of thousands of IP flows per second, breaking static append-only Bloom filters.',
      sections: [
        [
          '1. Cuckoo Filter Partial-Key Hashing & Relocation',
          'Instead of setting random bit positions, a **Cuckoo Filter** stores a compact $f$-bit **fingerprint** inside either of **two candidate buckets** $i_1 = h(x)$ or $i_2 = i_1 \\oplus h(\\text{fp})$ derived via **partial-key cuckoo hashing** (allowing relocation without seeing the original key!). Lookup checks two cache lines ($O(1)$), **deletion removes one matching fingerprint cleanly**, and space beats Bloom filters below ~3% FPR.',
        ],
        [
          '2. Quotient Filters & Mergeability',
          'A **Quotient Filter** splits an $n$-bit hash into a **$q$-bit quotient** (bucket index) and **$r$-bit remainder** stored compactly via 3 metadata bits (`is_occupied, is_continuation, is_shifted`), permitting **dynamic resizing and union/merging** directly via sorted scans—unlike standard Cuckoo tables.',
        ],
      ],
      conclusion:
        'Cuckoo filters deliver superior cache-local lookup and deletion for fast CGNAT blacklists, while Quotient filters shine when resizing or merging.',
    },
    ne: {
      title: 'CGNAT सेसन तालिकामा छिटो मेटाउन मिल्ने Cuckoo Filter र Quotient Filter',
      question:
        'परम्परागत Bloom Filter बाट डेटा मेटाउन नसकिने समस्या CGNAT/फायरवालमा कसरी समाधान हुन्छ ? **Cuckoo Filter** र **Quotient Filter** को कार्यप्रणाली व्याख्या गर्नुहोस् ।',
      introduction:
        'प्रतिसेकेन्ड हजारौँ फ्लो बन्ने र समाप्त हुने टेलिकम तालिकामा डिलिट समर्थन गर्ने सानो प्रोबाबिलिस्टिक संरचना आवश्यक हुन्छ ।',
      sections: [
        [
          '१. Cuckoo Filter को आंशिक–कुञ्जी फिङ्गरप्रिन्ट',
          'फिङ्गरप्रिन्टलाई दुई वैकल्पिक बकेट $i_1$ वा $i_2 = i_1 \\oplus h(\\text{fp})$ मा राखेर सिधै **मेटाउन (`Delete`)** मिल्छ र ३% भन्दा कम त्रुटि दरमा Bloom भन्दा कम मेमोरी लिन्छ ।',
        ],
        [
          '२. Quotient Filter र मर्ज क्षमता',
          'ह्यासलाई Quotient र Remainder मा बाँडेर ३ मेटाडेटा बिटसहित राख्दा खोज, डिलिट र दुई फिल्टरलाई **मर्ज वा पुनःआकार** गर्न सजिलो हुन्छ ।',
        ],
      ],
      conclusion:
        'द्रुत डिलिट चाहिने CGNAT मा Cuckoo र मर्ज/रिसाइज चाहिने विश्लेषणमा Quotient फिल्टर उपयुक्त हुन्छन् ।',
    },
    rubric: [
      ['Explained Cuckoo partial-key XOR second-bucket relocation and O(1) deletion', 'Cuckoo Filter को XOR वैकल्पिक बकेट र O(1) डिलिट विधि लेखेको'],
      ['Described Quotient Filter quotient/remainder splitting and merge/resize capability', 'Quotient Filter को संरचना र मर्ज/रिसाइज फाइदा तुलना गरेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5164',
    subject: 'Formal Languages & Application Security',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Automata Theory & Secure Parsing',
    sourcePath: NTC_PDF,
    en: {
      title: 'Regex Engine Architectures: Thompson NFA / DFA Minimization vs Backtracking ReDoS Attacks',
      question:
        'Explain why a single crafted HTTP header (`aaaa...X`) can freeze an entire Node.js/Python/Java API gateway at 100% CPU via **ReDoS**, and contrast backtracking NFA engines with **Thompson’s NFA / Hopcroft-minimized DFA** engines (`RE2`, Rust `regex`).',
      introduction:
        'Not all "regular expression" libraries run in linear time—many actually execute exponential DFS backtracking over ambiguous quantifiers.',
      sections: [
        [
          '1. Exponential Backtracking & ReDoS Denial of Service',
          'PCRE, Python `re`, and JS `RegExp` support backreferences using **recursive DFS backtracking**. Against evil regexes with overlapping nested repetition like `^(a+)+$`, a failing string of length $n$ explores **$2^n$ backtracking paths**, locking single-threaded event loops for hours (**ReDoS**).',
        ],
        [
          '2. Linear-Time Thompson NFA & Hopcroft DFA Minimization',
          'Engines like Google **RE2** and Rust `regex` drop backreferences and use **Thompson’s NFA construction** (simulating *all active state subsets simultaneously* in $O(n \\cdot m)$ linear time) or compile directly to a **lazy/minimized DFA** (via **Hopcroft’s $O(k \\log k)$ partition refinement**), guaranteeing strict **$O(n)$** worst-case throughput immune to adversarial input.',
        ],
      ],
      conclusion:
        'Enforcing linear-time Thompson/DFA engines (`RE2`) and banning nested-ambiguous patterns immunizes public API gateways against ReDoS.',
    },
    ne: {
      title: 'रेजेक्स इन्जिन: Backtracking ReDoS आक्रमण बनाम Thompson NFA / DFA Minimization',
      question:
        'एउटै खराब HTTP हेडरले Node.js/Python गेटवेलाई १००% CPU मा कसरी फ्रिज गर्छ (**ReDoS**) ? ब्याकट्र्याकिङ इन्जिन र **Thompson NFA / RE2** बीचको भिन्नता लेख्नुहोस् ।',
      introduction:
        'ब्याकरेफरेन्स समर्थन गर्ने रेजेक्स लाइब्रेरीहरूले अस्पष्ट दोहोरिएको ढाँचामा घाताङ्कीय (Exponential) समय लिँदा सेवा अवरुद्ध हुन सक्छ ।',
      sections: [
        [
          '१. ब्याकट्र्याकिङ र $O(2^n)$ ReDoS खतरा',
          '`(a+)+$` जस्ता ढाँचामा नमिल्ने स्ट्रिङ आउँदा PCRE/JS इन्जिनले $2^n$ बाटो जाँचेर सिङ्गल-थ्रेड इभेन्ट लुप घण्टौँ ठप्प पार्छन् ।',
        ],
        [
          '२. रेखीय समयको Thompson NFA र Hopcroft DFA',
          'Google **RE2** वा Rust `regex` ले एकैसाथ सबै सक्रिय अवस्था अनुसरण गरी (**Thompson NFA**) वा न्यूनतम **DFA** बनाएर जस्तोसुकै इनपुटमा पनि निश्चित **$O(n)$** समय ग्यारेन्टी गर्छन् ।',
        ],
      ],
      conclusion:
        'सार्वजनिक गेटवेमा RE2 जस्ता रेखीय–समय रेजेक्स इन्जिन अपनाउनाले ReDoS आक्रमण पूर्ण रोकिन्छ ।',
    },
    rubric: [
      ['Demonstrated 2^n backtracking blowup on nested quantifiers causing ReDoS CPU lockup', 'ओभरल्यापिङ क्वान्टिफायरमा 2^n ब्याकट्र्याकिङ ReDoS खतरा देखाएको'],
      ['Contrasted linear-time Thompson NFA / Hopcroft-minimized DFA engines (RE2)', 'Thompson NFA र Hopcroft DFA बाट रेखीय O(n) सुरक्षा लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5165',
    subject: 'Compiler Runtimes & Dynamic Languages',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — JIT Compilation & Virtual Machines',
    sourcePath: NTC_PDF,
    en: {
      title: 'JIT Inline Caching (PIC), Speculative Optimization & Deoptimization Bailouts in V8 / HotSpot JVM',
      question:
        'How do dynamic JIT engines (V8 JavaScript, HotSpot JVM) achieve near-C speed on polymorphic objects using **Hidden Classes + Inline Caching (IC)**, and what triggers costly **Deoptimization Bailout storms**?',
      introduction:
        'Dynamic languages lack static memory offsets—requiring adaptive runtime profiling to specialize hot loops safely.',
      sections: [
        [
          '1. Hidden Classes, Monomorphic/Polymorphic ICs & Tiered JIT',
          'V8 assigns objects internal **Hidden Classes (Shapes/Maps)** tracking fixed byte offsets. **Inline Caches (ICs)** record observed shapes at call sites: **Monomorphic** (1 shape: direct fixed-offset load) or **Polymorphic PIC** (2–4 shapes). HotSpot **tiered compilation** (C1 fast profiler -> C2 speculative optimizing JIT) compiles profiled hot paths into tight native machine code assuming observed types hold.',
        ],
        [
          '2. Megamorphic Degeneration & Deoptimization Traps',
          'Passing 5+ inconsistent object layouts turns a site **Megamorphic** (falling back to slow global hash lookups). Worse, if a speculative type guard or integer-overflow check fails, the runtime executes **Deoptimization (Bailout)**: reconstructing interpreter stack frames mid-execution from side-tables and dropping back to slow Ignition/interpreter mode.',
        ],
      ],
      conclusion:
        'Keeping data shapes uniform avoids megamorphic slowdowns and speculative deoptimization storms in latency-sensitive Node.js/JVM services.',
    },
    ne: {
      title: 'V8 / JVM मा JIT Inline Caching (PIC), Speculative Optimization र Deoptimization जोखिम',
      question:
        'डायनामिक भाषाका JIT इन्जिनले **Hidden Classes** र **Inline Caching** बाट कसरी C-नजिक गति प्राप्त गर्छन् ? खराब कोडले **Deoptimization आँधी** र Megamorphic ढिलाइ किन निम्त्याउँछ ?',
      introduction:
        'रनटाइम प्रोफाइलिङमा आधारित अनुमानित (Speculative) अप्टिमाइजेसन असफल हुँदा प्रदर्शन अचानक तल खस्छ ।',
      sections: [
        [
          '१. Hidden Classes र Monomorphic/Polymorphic IC',
          'समान संरचनाका वस्तुलाई **Hidden Class** म्याप दिएर **Inline Cache** ले सिधै बाइट अफसेटबाट पढ्छ र तातो लुपलाई **Tiered JIT** ले नेटिभ मेसिन कोड बनाउँछ ।',
        ],
        [
          '२. Megamorphic र Deoptimization बेलआउट',
          '५ भन्दा बढी फरक आकार आउँदा साइट **Megamorphic** भई ह्यास खोजमा झर्छ, र अनुमानित प्रकार फेल भए JIT ले फ्रेम भत्काएर सुस्त इन्टरप्रिटरमा फर्काउने (**Deoptimization**) गर्छ ।',
        ],
      ],
      conclusion:
        'एकरूप वस्तु संरचना राख्नाले JIT मा अनुमान फेल हुने बेलआउट र लेटेन्सी स्पाइक रोकिन्छन् ।',
    },
    rubric: [
      ['Explained Hidden Classes, Monomorphic/PIC inline caches, and tiered profiling', 'Hidden Class, Monomorphic/PIC र Tiered JIT व्याख्या गरेको'],
      ['Analyzed Megamorphic hash fallback and speculative Deoptimization frame bailouts', 'Megamorphic र Deoptimization को प्रदर्शन क्षति स्पष्ट पारेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5166',
    subject: 'Build Systems & Supply-Chain Engineering',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Compilers, Linkers & Reproducible Builds',
    sourcePath: NTC_PDF,
    en: {
      title: 'Incremental Linkers (`mold`/`lld`), Hermetic Remote Caching & Reproducible Builds (Bazel / Nix)',
      question:
        'Large telecom C++/Rust/Go monorepos waste hours waiting on single-threaded `ld` linking and dirty local caches. Explain how modern linkers (`lld`/`mold`), **content-addressed remote action caches (Bazel)**, and **Nix hermeticity** achieve minute-scale reproducible builds.',
      introduction:
        'Slow, non-deterministic builds choke engineering velocity and break cryptographic supply-chain verification.',
      sections: [
        [
          '1. Parallel Linker Architecture (`lld`, `mold`)',
          'Traditional GNU `ld` processes symbol resolution and relocations largely sequentially. **LLVM `lld`** and **`mold`** parallelize symbol hashing, string-merging, and section layout across all cores using concurrent hashmaps and pre-mapped output buffers—cutting 50-second link steps down to **1–2 seconds**.',
        ],
        [
          '2. Hermetic Sandboxing & Content-Addressed Caching',
          '**Bazel** and **Nix** strip ambient host dependencies (`/usr/lib`, timestamps, host paths), hashing exact inputs (compiler binary + flags + source tree) into a **content-addressed digest**. Any matching remote CI action returns byte-identical artifacts from a **Remote Build Execution cache**, guaranteeing **bit-for-bit reproducible binaries** verifiable against SLSA provenance.',
        ],
      ],
      conclusion:
        'Parallel linkers paired with hermetic content-addressed build caches eliminate wasted rebuild cycles and verify byte-identical production binaries.',
    },
    ne: {
      title: 'द्रुत लिङ्कर (`lld`/`mold`), रिमोट क्यासिङ र Hermetic Reproducible Builds (Bazel / Nix)',
      question:
        'ठूला C++/Rust मोनोरिपोमा पुरानो `ld` लिङ्कर र असंगत स्थानीय वातावरणले घण्टौँ बर्बाद गर्छ । `mold`/`lld`, Bazel कन्टेन्ट–क्यास र Nix हर्मेटिक बिल्डले कसरी बिट–समान छिटो बाइनरी दिन्छन् ?',
      introduction:
        'अस्थिर र सुस्त बिल्ड प्रक्रियाले विकास गति घटाउनुका साथै सफ्टवेयर सप्लाई–चेन सुरक्षा परीक्षण कमजोर बनाउँछ ।',
      sections: [
        [
          '१. समानान्तर लिङ्कर (`lld` / `mold`)',
          '**`lld`** र **`mold`** ले प्रतीक तालिका र रिलोकेसन सबै सीपीयू कोरमा समानान्तर चलाएर १ मिनेटको लिङ्क कार्य १–२ सेकेन्डमा झार्छन् ।',
        ],
        [
          '२. Hermetic स्यान्डबक्स र कन्टेन्ट–एड्रेस्ड क्यास',
          '**Bazel/Nix** ले होस्ट टाइमस्ट्याम्प र बाह्य लाइब्रेरी हटाएर इनपुटको ह्यासबाट रिमोट क्यास चलाउँछन्, जसले गर्दा जुनसुकै मेसिनमा **बिट–दर–बिट समान (Reproducible)** बाइनरी तयार हुन्छ ।',
        ],
      ],
      conclusion:
        'समानान्तर लिङ्किङ र हर्मेटिक क्यासिङले इन्जिनियरिङ समय बचाउँदै भरपर्दो बाइनरी प्रमाणिकरण दिलाउँछन् ।',
    },
    rubric: [
      ['Contrasted sequential GNU ld against multi-core parallel symbol resolution in lld/mold', 'ld बनाम lld/mold समानान्तर लिङ्किङ गति कारण लेखेको'],
      ['Explained hermetic input hashing, remote action caching, and bit-reproducible SLSA builds', 'Bazel/Nix हर्मेटिक स्यान्डबक्स र बिट-समान बिल्ड व्याख्या गरेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5167',
    subject: 'Compiler Optimization Passes',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Compiler Design & Middle-End Passes',
    sourcePath: NTC_PDF,
    en: {
      title: 'Compiler Optimization Mechanics: Dead-Code Elimination, Escape Analysis & Auto-Vectorization',
      question:
        'Detail how middle-end compiler passes (**DCE**, **Escape Analysis**, and **Loop Auto-Vectorization**) interact to eliminate heap allocations and vectorize hot loops—and explain what pointer aliasing traps block auto-vectorization.',
      introduction:
        'Optimal runtime speed arises from a cascade of intermediate representation (IR) transformations proving side-effect absence.',
      sections: [
        [
          '1. Escape Analysis & Dead-Code Cascade',
          '**Escape Analysis** proves whether an object’s lifetime escapes its allocating function or thread. Non-escaping structs undergo **Scalar Replacement of Aggregates (SROA)**—dissolving heap objects entirely into CPU registers and eliminating GC/malloc overhead. Subsequent **Dead-Code Elimination (DCE)** deletes unreachable branches and unused stores exposed after inlining.',
        ],
        [
          '2. Loop Auto-Vectorization & Pointer Aliasing Barriers',
          'To pack 4–16 scalar iterations into single **SIMD vector instructions**, the vectorizer checks loop-carried dependencies and **pointer aliasing**. If two pointers `a[]` and `b[]` might overlap in memory, C/C++ compilers refuse vectorization (falling back to scalar loops or runtime alias checks) unless given **`restrict` (`__restrict__`)** hints or using Rust’s exclusive **`&mut`** guarantees.',
        ],
      ],
      conclusion:
        'Inlining enables escape-analysis scalarization, while provable non-aliasing lets vectorizers unleash full SIMD throughput.',
    },
    ne: {
      title: 'कम्पाइलर अप्टिमाइजेसन: Dead-Code Elimination, Escape Analysis र Auto-Vectorization',
      question:
        'कम्पाइलरले **Escape Analysis**, **DCE** र **Auto-Vectorization** मार्फत हिप एलोकेसन र लुप कसरी गतिशील बनाउँछ ? Pointer Aliasing ले भेक्टराइजेसन किन रोक्छ ?',
      introduction:
        'मध्य–तहको IR रूपान्तरणले कोडको व्यवहार नफेरी अनावश्यक मेमोरी र स्केलर काम हटाउँछ ।',
      sections: [
        [
          '१. Escape Analysis (SROA) र DCE शृङ्खला',
          'कुनै वस्तु फंक्सनबाहिर नजाने प्रमाणित भए **Escape Analysis** ले त्यसलाई हिपको सट्टा सिधै **CPU रजिस्टर** मा राख्छ र पछि **DCE** ले मरेका शाखा हटाउँछ ।',
        ],
        [
          '२. Auto-Vectorization र Pointer Aliasing अवरोध',
          'धेरै लुप चरणलाई एउटै **SIMD** निर्देशनमा गाभ्न प्वइन्टर ओभरल्याप नहुने पक्का चाहिन्छ; नत्र `restrict` वा Rust को `&mut` ग्यारेन्टीविना कम्पाइलरले भेक्टराइज गर्न सक्दैन ।',
        ],
      ],
      conclusion:
        'एलिजिङ–मुक्त कोड र Escape Analysis ले कम्पाइलरलाई पूर्ण SIMD र रजिस्टर गति निकाल्न सघाउँछन् ।',
    },
    rubric: [
      ['Linked Escape Analysis/SROA heap elimination to Dead-Code Elimination', 'Escape Analysis/SROA र DCE बीचको अप्टिमाइजेसन शृङ्खला लेखेको'],
      ['Explained pointer-aliasing hazards blocking SIMD auto-vectorization and restrict/&mut fixes', 'Pointer Aliasing अवरोध र restrict/&mut समाधान स्पष्ट पारेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5168',
    subject: 'Digital Logic & RTL Timing Closure',
    marks: 10,
    sourceTitle: 'NTC Level 7 Syllabus — Digital Hardware Design & Timing Analysis',
    sourcePath: NTC_PDF,
    en: {
      title: 'Metastability MTBF Mathematics, Gray-Code Async FIFOs & Static Timing Analysis (Setup/Hold Slack)',
      question:
        'High-speed telecom FPGA/ASIC pipelines fail catastrophically if clock-domain crossings (CDC) or setup/hold constraints break. Derive **Metastability MTBF** behavior, explain **Gray-code asynchronous FIFO** pointer transfer, and differentiate fixing **Setup vs Hold slack violations**.',
      introduction:
        'Digital flip-flops rely on strict clock-edge timing budgets that collapse when signals cross asynchronous clock boundaries.',
      sections: [
        [
          '1. Metastability MTBF & Two-Flop Synchronizers',
          'If data toggles inside a flip-flop’s setup/hold aperture ($T_w$), output settles unpredictably between `0` and `1` (**metastability**). Mean Time Between Failures scales exponentially with settling time $T_r$ (extra slack beyond flop delay): $\\text{MTBF} = \\frac{e^{T_r / \\tau}}{T_w f_c f_d}$. Passing single-bit control flags through a **2- or 3-stage MTBF synchronizer chain** raises MTBF from seconds to billions of years.',
        ],
        [
          '2. Gray-Code Async FIFOs for Multi-Bit Buses',
          'Two-flop chains **cannot** synchronize multi-bit binary counters because bit skew creates false intermediate values (`0111` $\\to$ `1000` corrupts to `1111`). Converting read/write pointers to **Gray Code** ensures **only 1 bit flips** per step, keeping synchronized pointer error bounded to at most $\\pm 1$ position cleanly.',
        ],
        [
          '3. Static Timing Analysis: Setup vs Hold Slack Fixes',
          '**Setup Time** ($T_{\\text{clk}} + T_{\\text{skew}} \\ge T_{\\text{clk-q}} + T_{\\text{comb}} + T_{\\text{su}}$) is fixed by **pipelining (inserting registers)** or **lowering clock frequency**. **Hold Time** ($T_{\\text{clk-q}} + T_{\\text{comb}} \\ge T_{\\text{hold}} + T_{\\text{skew}}$) is **frequency-independent**—lowering MHz will NOT fix hold! It requires **inserting delay buffers** on fast paths or minimizing clock skew.',
        ],
      ],
      conclusion:
        'Proper CDC Gray-code FIFOs alongside distinct pipelining (setup) vs buffer-insertion (hold) closure guarantee silicon reliability at GHz rates.',
    },
    ne: {
      title: 'डिजिटल हार्डवेयरमा Metastability MTBF गणित, Gray-Code Async FIFO र Setup/Hold Slack सुधार',
      question:
        'टेलिकम FPGA/ASIC डिजाइनमा असङ्कालिक घडी पार गर्दा (CDC) र टाइमिङ भङ्ग हुँदा प्रणाली क्र्यास हुन्छ । **MTBF** सूत्र, **Gray-Code Async FIFO** र **Setup बनाम Hold** त्रुटि सुधार विधि लेख्नुहोस् ।',
      introduction:
        'फ्लिप–फ्लपको सेटअप/होल्ड सीमा नाघ्दा आउने अनिश्चित अवस्थाले डिजिटल सर्किटमा अदृश्य डेटा त्रुटि ल्याउँछ ।',
      sections: [
        [
          '१. Metastability MTBF र बहु–चरण सिन्क्रोनाइजर',
          '$\\text{MTBF} = \\frac{e^{T_r/\\tau}}{T_w f_c f_d}$ घाताङ्कीय सूत्रअनुसार २ वा ३ चरणको फ्लिप–फ्लप शृङ्खला जोड्दा असफलता अन्तराल अरबौँ वर्षमा पुग्छ ।',
        ],
        [
          '२. बहु–बिट बसका लागि Gray-Code Async FIFO',
          'सामान्य बाइनरी काउन्टरमा एकैसाथ धेरै बिट फेरिँदा गलत मान निस्कने हुँदा एक पटकमा **एक मात्र बिट** फेरिने **Gray Code** प्वइन्टर प्रयोग गरिन्छ ।',
        ],
        [
          '३. Setup बनाम Hold उल्लङ्घन सुधार',
          '**Setup त्रुटि** पाइपलाइन रजिस्टर थप्ने वा घडी फ्रिक्वेन्सी घटाएर सुध्रिन्छ, तर **Hold त्रुटि** घडी गतिमा निर्भर नहुने हुँदा सिधै बाटोमा **डिले बफर** थपेर वा क्लक–स्क्यु घटाएर मात्र ठीक पारिन्छ ।',
        ],
      ],
      conclusion:
        'Gray-Code CDC र अलग Setup/Hold समाधानले उच्च-गति FPGA/ASIC चिपमा त्रुटिरहित टाइमिङ क्लोजर दिन्छन् ।',
    },
    rubric: [
      ['Derived exponential MTBF scaling and multi-stage single-bit synchronizer operation', 'MTBF घाताङ्कीय सूत्र र सिन्क्रोनाइजर चेन स्पष्ट पारेको'],
      ['Explained single-bit transition Gray-code safety for multi-bit Async FIFO pointers', 'Gray-Code बाट बहु-बिट Async FIFO सुरक्षा व्याख्या गरेको'],
      ['Distinguished frequency-dependent Setup fixes (pipelining) from frequency-independent Hold fixes (delay buffers)', 'Setup (पाइपलाइनिङ) र Hold (डिले बफर) सुधारको स्पष्ट भेद देखाएको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5169',
    subject: 'FPGA Systems & High-Speed Interconnects',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Programmable Logic & High-Speed SerDes',
    sourcePath: NTC_PDF,
    en: {
      title: 'FPGA Dynamic Partial Reconfiguration & 28G/56G PAM4 SerDes Eye-Diagram Margining',
      question:
        'Explain how **Dynamic Partial Reconfiguration (DPR)** lets carrier SmartNIC FPGAs swap crypto/PHY accelerators without dropping live links, and interpret **NRZ vs PAM4 SerDes eye diagrams**, Equalization (CTLE/DFE), and bathtub jitter budgets.',
      introduction:
        'High-speed 100G–400G optical backplanes turn copper PCB traces into lossy transmission lines requiring active SerDes equalization.',
      sections: [
        [
          '1. Dynamic Partial Reconfiguration (DPR)',
          'Full FPGA reprogramming kills live PCIe/Ethernet links. **DPR** isolates static shell logic (PCIe DMA + QSFP MAC) from swappable **Reconfigurable Partitions (RPs)** via decoupling bus macros—loading partial bitstreams dynamically over ICAP/PCAP so operators upgrade MACsec or RAN FEC cores **hitlessly**.',
        ],
        [
          '2. PAM4 Eye Diagrams & SerDes Equalization',
          'Above 28 Gbps, copper skin-effect and dielectric loss close single NRZ eyes completely. **PAM4** packs 2 bits per symbol across **4 voltage levels (3 vertical sub-eyes)**, halving Nyquist frequency yet slashing SNR by ~9.5 dB. Receivers use **CTLE** (high-pass boost) + **TX FFE pre-emphasis** + **DFE** (eliminating post-cursor ISI without noise amplification) to reopen horizontal/vertical **eye-diagram openings** within `<10^-12` bathtub BER targets.',
        ],
      ],
      conclusion:
        'DPR enables hitless FPGA upgrades, while TX-FFE + CTLE + DFE equalization keeps multi-level PAM4 SerDes links open over lossy backplanes.',
    },
    ne: {
      title: 'FPGA आंशिक पुन: कन्फिगरेसन (DPR) र २८G/५६G PAM4 SerDes आइ–डायग्राम मार्जिन',
      question:
        'चलिरहेको नेटवर्क लिङ्क नटुटाई FPGA भित्र कसरी **Dynamic Partial Reconfiguration (DPR)** गरिन्छ ? उच्च-गति **PAM4 SerDes Eye Diagram**, CTLE/DFE र जिटर बजेट व्याख्या गर्नुहोस् ।',
      introduction:
        '१००G/४००G ब्याकप्लेनमा तामाको ट्रेसले सिग्नल खुम्च्याउने हुँदा सक्रिय इक्वलाइजेसन र हार्डवेयर निरन्तरता अपरिहार्य हुन्छन् ।',
      sections: [
        [
          '१. Dynamic Partial Reconfiguration (DPR)',
          'स्थिर PCIe/MAC सेल चल्दाचल्दै अलग **Reconfigurable Partition** मा मात्र आंशिक बिटस्ट्रिम लोड गरी बिनारोकावट FEC वा क्रिप्टो अपग्रेड गरिन्छ ।',
        ],
        [
          '२. PAM4 आँखा चित्र र CTLE/DFE इक्वलाइजेसन',
          '**PAM4** ले ४ तहमा ३ उप–आँखा बनाउँदा ९.५ dB SNR घट्ने हुँदा **TX FFE**, **CTLE** र **DFE** ले ISI हस्तक्षेप हटाएर सुरक्षित **Eye-Opening** र $<10^{-12}$ BER जोगाउँछन् ।',
        ],
      ],
      conclusion:
        'DPR र बहु–चरण SerDes इक्वलाइजेसनले उच्च–घनत्व टेलिकम हार्डवेयरलाई लचिलो र भरपर्दो राख्छन् ।',
    },
    rubric: [
      ['Explained static shell vs isolated DPR partitions for hitless accelerator upgrades', 'DPR द्वारा लिङ्क नटुटाई आंशिक बिटस्ट्रिम लोड गर्ने विधि लेखेको'],
      ['Analyzed PAM4 3-eye SNR loss and roles of TX-FFE, CTLE, and DFE equalization', 'PAM4 आँखा चित्र र CTLE/DFE/FFE इक्वलाइजेसन भूमिका लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5170',
    subject: 'SoC Bus Architecture & Hardware Coherency',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Embedded SoC Interconnects & DMA',
    sourcePath: NTC_PDF,
    en: {
      title: 'AMBA AXI4 Out-of-Order Bursts, Cache-Coherent CHI Interconnects & Scatter-Gather DMA',
      question:
        'Compare ARM **AMBA AXI4** split-channel non-coherent bursts against coherent **CHI / ACE** snooping for SoC network processors, and explain why **Scatter-Gather DMA** descriptors eliminate CPU memcpy overhead.',
      introduction:
        'Modern base-station SoCs connect dozens of ARM cores, DSPs, and Ethernet DMA engines across high-bandwidth NoCs.',
      sections: [
        [
          '1. AXI4 Channel Decoupling & Coherent CHI Fabrics',
          '**AXI4** decouples five independent valid/ready channels (`AR, R, AW, W, B`), letting masters issue multiple outstanding **out-of-order tagged transactions** (`AXI ID`) and burst transfers (`INCR`/`WRAP`) cleanly. However, AXI4 forces manual cache clean/invalidate software flushes before DMA. Coherent **AMBA CHI** adds **directory-based snoop filters** and home nodes (`HN-F`) so NIC DMA writes inject packets **directly into CPU L3 cache (DDIO/stashing)** with zero explicit cache-flush penalty.',
        ],
        [
          '2. Scatter-Gather (SG) Ring Descriptors',
          'Network buffers sit fragmented across non-contiguous physical pages. **Scatter-Gather DMA** walks linked descriptor rings in RAM—reading/gathering scattered header+payload fragments into one wire frame without costly CPU `memcpy()` linearization.',
        ],
      ],
      conclusion:
        'Coherent CHI fabrics coupled with Scatter-Gather DMA rings eliminate cache-maintenance stalls and memory copies on SoC dataplanes.',
    },
    ne: {
      title: 'SoC मा AMBA AXI4 बर्स्ट, Coherent CHI इन्टरकनेक्ट र Scatter-Gather DMA',
      question:
        'बेस–स्टेसन SoC मा **AXI4** च्यानल पृथकीकरण र क्यास–कोहेरेन्ट **AMBA CHI** कसरी फरक छन् ? **Scatter-Gather DMA** ले सीपीयूको `memcpy` कसरी हटाउँछ ?',
      introduction:
        'दर्जनौँ कोर र नेटवर्क इन्जिनबीच म्यानुअल क्यास फ्लस र मेमोरी कपी हटाउन स्मार्ट बस आर्किटेक्चर चाहिन्छ ।',
      sections: [
        [
          '१. AXI4 च्यानल बनाम Coherent CHI स्नुपिङ',
          '**AXI4** का ५ स्वतन्त्र च्यानलले क्रमरहित बर्स्ट दिए पनि म्यानुअल क्यास फ्लस चाहिन्छ, जबकि **CHI** ले स्नुप डिरेक्टरीमार्फत सिधै CPU L3 क्यासमै DMA प्याकेट राख्छ ।',
        ],
        [
          '२. Scatter-Gather DMA डिस्क्रिप्टर रिङ',
          'विभिन्न भौतिक पेजमा छरिएका हेडर र पेलोडलाई CPU `memcpy` नगरीकनै रिङ डिस्क्रिप्टरबाट सिधै एउटै फ्रेममा पठाउन Scatter-Gather DMA प्रयोग गरिन्छ ।',
        ],
      ],
      conclusion:
        'CHI कोहेरेन्सी र Scatter-Gather DMA ले एम्बेडेड नेटवर्क प्रोसेसरको गति र दक्षता अत्यधिक बढाउँछन् ।',
    },
    rubric: [
      ['Contrasted AXI4 5-channel manual cache-flush model against CHI snoop/L3 injection', 'AXI4 को ५ च्यानल बर्स्ट र CHI स्वचालित क्यास कोहेरेन्सी तुलना गरेको'],
      ['Explained Scatter-Gather descriptor rings bypassing fragmented-page memcpy()', 'Scatter-Gather डिस्क्रिप्टरले छरिएका पेजमा memcpy हटाउने लाभ लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5171',
    subject: 'Telecom Power & Field Hardware Protection',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Power Electronics, PoE++ & Lightning Earthing',
    sourcePath: NTC_PDF,
    en: {
      title: 'PoE++ (IEEE 802.3bt) Thermal Derating, DC-DC Efficiency & <2-Ohm Mountain Tower Earthing',
      question:
        'Deployments of 90W **PoE++** (4-pair) small cells and hilltop outdoor routers suffer cable overheating and monsoon lightning burnouts across Nepal. Explain PoE++ cable derating, synchronous buck DC-DC efficiency, and low-impedance hill-rock earthing techniques.',
      introduction:
        'Remote hilltop telecom equipment fails far more often from thermal derating and transient surge potential rise than from software crashes.',
      sections: [
        [
          '1. PoE++ 90W Derating & Synchronous DC-DC Conversion',
          '**IEEE 802.3bt Type 4** pushes ~90W across all 4 twisted pairs (`I^2 R` dissipation). Tightly bundled Cat6 cables above 45°C require **current derating** or 22/23AWG Cat6A foil shielding to prevent jacket melting. Inside the unit, replacing diode-rectified buck converters with **synchronous MOSFET buck converters** boosts step-down efficiency (`48V` to `1.0V/3.3V`) from ~75% to **>93%**, halving heat sink weight.',
        ],
        [
          '2. High-Resistivity Rocky Hill Earthing (< 2 Ω)',
          'Dry rocky Himalayan ridges exceed `1,000 Ω·m` soil resistivity. Achieving `< 2 Ω` telecom earth demands **chemical/bentonite backfill pits**, multi-rod **crow-foot/ring radial counterpoises**, **single-point equipotential bonding (MGB)** across tower steel, AC/DC mains SPD, and RF feeder ground kits so lightning strikes raise all grounds equally without flashover.',
        ],
      ],
      conclusion:
        'Proper Cat6A thermal spacing, synchronous conversion, and radial chemical equipotential grounding protect mountain telecom nodes year-round.',
    },
    ne: {
      title: 'पहाडी टेलिकम साइटमा PoE++ (८०२.३bt) ताप नियन्त्रण, DC-DC दक्षता र <२ ओम अर्थिङ',
      question:
        'नेपालका डाँडाकाँडामा जडित ९०W PoE++ राउटर र साना सेल मनसुनमा चट्याङ र केबल तातिने समस्याले बिग्रन्छन् । PoE++ थर्मल डिरेटिङ, सिन्क्रोनस बक कन्भर्टर र पहाडी अर्थिङ प्रविधि लेख्नुहोस् ।',
      introduction:
        'दुर्गम टेलिकम उपकरणको स्थिरताका लागि सफ्टवेयरजत्तिकै सुरक्षित पावर र चट्याङ ग्राउन्डिङ अनिवार्य हुन्छ ।',
      sections: [
        [
          '१. PoE++ केबल डिरेटिङ र सिन्क्रोनस DC-DC',
          '९० वाट चार-जोडी करेन्टले गुच्छा पारिएका केबल तात्ने हुँदा **23AWG Cat6A** र थर्मल डिरेटिङ चाहिन्छ, भने **सिन्क्रोनस MOSFET बक** ले ४८V बाट ऊर्जा दक्षता >९३% पुर्‍याउँछ ।',
        ],
        [
          '२. चट्टानी डाँडामा <२ ओम अर्थिङ प्रविधि',
          'बेन्टोनाइट/केमिकल अर्थिङ, काउन्टरपोइज रेडियल रड र सबै उपकरणलाई एकै विन्दुमा जोड्ने **Equipotential Bonding** ले चट्याङको भोल्टेज अन्तर शून्य पारेर उपकरण जोगाउँछ ।',
        ],
      ],
      conclusion:
        'मोटो केबल डिरेटिङ र एकीकृत केमिकल अर्थिङले हिमाली–पहाडी टेलिकम नोडलाई वर्षैभरि सुरक्षित राख्छन् ।',
    },
    rubric: [
      ['Addressed 802.3bt 90W I2R bundle heating/23AWG mitigation and synchronous buck >93% efficiency', 'PoE++ केबल तात्ने समस्या र सिन्क्रोनस बक कन्भर्टर दक्षता लेखेको'],
      ['Detailed chemical/bentonite radial earthing (<2 ohm) and equipotential bonding for lightning', 'बेन्टोनाइट रेडियल अर्थिङ र इक्विपोटेन्सियल बन्डिङ प्रविधि स्पष्ट पारेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5172',
    subject: 'Control Systems & Sensor Fusion',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Embedded DSP & Control Engineering',
    sourcePath: NTC_PDF,
    en: {
      title: 'Discrete Kalman Filter (EKF) vs Complementary Filter for Microwave Gimbal & Inspection Drone Alignment',
      question:
        'Telecom tower-inspection drones and auto-tracking microwave dishes fuse noisy accelerometers/magnetometers with drifting gyroscopes. Compare a lightweight **Complementary Filter** against a **Discrete / Extended Kalman Filter (EKF)**.',
      introduction:
        'Raw MEMS sensors fail individually: gyroscopes integrate bias drift over seconds while accelerometers corrupt instantaneously under rotor vibration.',
      sections: [
        [
          '1. Frequency-Domain Complementary Filter',
          'A **Complementary Filter** blends a **high-pass filter** on gyroscope integration (trusting fast short-term dynamics) with a **low-pass filter** on accelerometer/magnetometer tilt (trusting long-term gravity reference): $\\theta_k = \\alpha (\\theta_{k-1} + \\omega \\Delta t) + (1-\\alpha)\\theta_{\\text{acc}}$ ($\\alpha \\approx 0.98$). It costs just a few multiply-adds on bare-metal MCUs with zero matrix inversion.',
        ],
        [
          '2. Extended Kalman Filter (EKF) Optimal Covariance Fusion',
          'An **EKF** tracks state + **gyro bias** together inside state covariance matrices ($P$), weighting measurements dynamically by process noise ($Q$) vs measurement noise ($R$) through nonlinear quaternion kinematics—suppressing high-vibration motor noise far better and fusing **GPS + Barometer + IMU** cleanly for autonomous tower-hover stability.',
        ],
      ],
      conclusion:
        'Complementary filters excel on ultra-constrained 8/16-bit gimbal controllers, while EKFs deliver superior multi-sensor bias estimation on autonomous UAVs.',
    },
    ne: {
      title: 'टेलिकम ड्रोन र एन्टेना पङ्क्तिबद्धतामा Discrete/Extended Kalman Filter बनाम Complementary Filter',
      question:
        'टेलिकम टावर निरीक्षण ड्रोनमा कम्पन हुने एक्सेलेरोमिटर र बहकिने (Drift) जाइरोस्कोपको डेटा मिलाउन **Complementary Filter** र **EKF** बीचको प्राविधिक तुलना गर्नुहोस् ।',
      introduction:
        'कुनै एक MEMS सेन्सर मात्र भरपर्दो नहुने हुँदा स्थिर सन्तुलनका लागि सेन्सर–फ्युजन फिल्टर प्रयोग गरिन्छ ।',
      sections: [
        [
          '१. सरल Complementary Filter',
          'यसले जाइरोको छिटो प्रतिक्रिया (High-pass) र एक्सेलेरोमिटरको दीर्घकालीन गुरुत्व दिशा (Low-pass) लाई सानो म्यानुअल $\\alpha$ तौलबाट म्याट्रिक्स गणनाविनै सिधै जोड्छ ।',
        ],
        [
          '२. Extended Kalman Filter (EKF) को इष्टतम फ्युजन',
          '**EKF** ले जाइरो बायस, प्रोसेस न्वाइज ($Q$) र मापन न्वाइज ($R$) को कोभेरिएन्स अद्यावधिक गर्दै GPS, ब्यारोमिटर र IMU लाई क्वाटर्निअनमा उच्च–शुद्धतासहित मिलाउँछ ।',
        ],
      ],
      conclusion:
        'सानो माइक्रोकन्ट्रोलरमा Complementary र बहु–सेन्सर स्वायत्त ड्रोनमा EKF फिल्टर उत्कृष्ट साबित हुन्छन् ।',
    },
    rubric: [
      ['Showed Complementary high-pass gyro + low-pass accel equation and low MCU footprint', 'Complementary फिल्टरको सूत्र र न्यून गणना लागत लेखेको'],
      ['Explained EKF state-covariance Q/R weighting, gyro-bias tracking, and multi-sensor fusion', 'EKF को कोभेरिएन्स Q/R, बायस अनुमान र बहु-सेन्सर फ्युजन लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5173',
    subject: 'Digital Signal Processing & Time-Frequency Analysis',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Signals, Wavelets & Fault Diagnostics',
    sourcePath: NTC_PDF,
    en: {
      title: 'Discrete Wavelet Transform (DWT) vs STFT Time-Frequency Localization in RF Burst & Power Diagnostics',
      question:
        'Why does a fixed-window **Short-Time Fourier Transform (STFT)** fail to simultaneously pinpoint sharp nanosecond RF interference spikes and low-frequency rectifier harmonics, and how does **Discrete Wavelet Transform (DWT)** multi-resolution analysis solve it?',
      introduction:
        'Transient spikes and slow oscillations coexist inside real telecom power rectifiers and pulsed 5G TDD interference captures.',
      sections: [
        [
          '1. STFT Heisenberg Time-Frequency Resolution Box',
          'Due to Gabor’s uncertainty limit ($\\Delta t \\cdot \\Delta f \\ge \\frac{1}{4\\pi}$), **STFT** applies one fixed window length across all frequencies: a **narrow window** resolves fast spikes poorly in frequency, while a **wide window** sharpens 50 Hz harmonics yet smears transient bursts across milliseconds.',
        ],
        [
          '2. DWT Multi-Resolution Filter Banks',
          '**DWT** passes signals through cascaded half-band **quadrature mirror filters (Haar/Daubechies)** splitting Approximation ($cA$, low-freq) and Detail ($cD$, high-freq) coefficients via Mallat’s pyramid algorithm. High frequencies get **short time windows** (pinpointing exact impulse instants), while low frequencies get **wide frequency windows**—ideal for BTS rectifier arc detection and pulsed radar interference classification.',
        ],
      ],
      conclusion:
        'DWT adapts time-frequency tiling naturally across octaves, capturing microsecond bursts and slow harmonic drift in a single pass.',
    },
    ne: {
      title: 'RF बर्स्ट र पावर खराबी पहिचानमा Discrete Wavelet Transform (DWT) बनाम STFT तुलना',
      question:
        'एउटै सिग्नलमा क्षणिक RF स्पाइक र कम–फ्रिक्वेन्सी हार्मोनिक्स सँगै नाप्न निश्चित विन्डो भएको **STFT** किन असफल हुन्छ ? **DWT** ले बहु–रिजोलुसन विश्लेषण कसरी गर्छ ?',
      introduction:
        'समय र फ्रिक्वेन्सी दुवैको सटिक जानकारी एकैसाथ चाहिँदा निश्चित आकारको फुरियर विन्डो अपर्याप्त बन्छ ।',
      sections: [
        [
          '१. STFT को निश्चित रिजोलुसन सीमा',
          'ग्याबोर अनिश्चितता सीमाका कारण सानो विन्डोले फ्रिक्वेन्सी र ठूलो विन्डोले आकस्मिक पल्सको सटिक समय गुमाउँछ ।',
        ],
        [
          '२. DWT को बहु–रिजोलुसन फिल्टर ब्याङ्क',
          '**DWT** ले म्यालटको फिल्टर पिरामिडबाट उच्च फ्रिक्वेन्सीमा **छोटो समय विन्डो** (सटिक पल्स समय) र न्यून फ्रिक्वेन्सीमा **उच्च फ्रिक्वेन्सी स्पष्टता** एकसाथ उपलब्ध गराउँछ ।',
        ],
      ],
      conclusion:
        'DWT को अनुकूली समय–फ्रिक्वेन्सी विभाजनले टेलिकम पावर र RF स्पाइक निदानलाई अत्यन्त सटिक बनाउँछ ।',
    },
    rubric: [
      ['Derived Gabor uncertainty fixed-window STFT trade-off across slow vs fast events', 'STFT को अनिश्चितता सीमा र निश्चित विन्डो कमजोरी लेखेको'],
      ['Explained DWT filter-bank cascade yielding sharp time at high freq and sharp freq at low freq', 'DWT फिल्टर ब्याङ्कबाट दुवै तहमा उच्च रिजोलुसन मिल्ने स्पष्ट पारेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5174',
    subject: 'Information Theory & Data Compression',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Information Theory & Source/Channel Coding',
    sourcePath: NTC_PDF,
    en: {
      title: 'Shannon Capacity ($C = B \\log_2(1+S/N)$), Arithmetic / ANS Entropy Coding & Zstandard in Telemetry',
      question:
        'Derive key engineering trade-offs from the **Shannon-Hartley Channel Capacity** limit ($C = B \\log_2(1 + S/N)$), contrast **Huffman** vs **Asymmetric Numeral Systems (ANS)** entropy coding, and justify why `zstd` replaces `gzip` for streaming telecom logs.',
      introduction:
        'Both wireless RF links and petabyte CDR archives push aggressively toward Shannon’s fundamental entropy and channel limits.',
      sections: [
        [
          '1. Shannon Bandwidth vs Power Trade-Off',
          'From $C = B \\log_2(1 + S/N)$, channel capacity scales **linearly with bandwidth $B$** yet only **logarithmically with SNR**. Increasing 5G bandwidth (100 MHz C-band) beats brute-force tower TX power boosts—while hitting Shannon’s ultimate $E_b/N_0 = -1.59\\text{ dB}$ wideband limit bounds power efficiency.',
        ],
        [
          '2. Huffman vs FSE/ANS & `zstd` Telemetry Compression',
          '**Huffman coding** assigns integer bit lengths, wasting up to 1 bit/symbol on skewed probabilities ($p > 0.5$). **Arithmetic coding / Finite State Entropy (tANS)** encodes fractional bit rates close to true Shannon entropy $H(X)$ using fast table lookups. Facebook’s **`zstd`** pairs LZ77 sliding windows with **FSE (ANS)** + trained **dictionary presets**—delivering better compression ratios than `gzip` at **4–6× higher decompression speed** for real-time CDR lakes.',
        ],
      ],
      conclusion:
        'Bandwidth-driven Shannon gains and ANS-backed `zstd` compression form the mathematical backbone of modern 5G telemetry pipelines.',
    },
    ne: {
      title: 'स्यानान क्षमता ($C = B \\log_2(1+S/N)$), ANS/FSE एन्ट्रोपी कोडिङ र CDR लगमा Zstandard (`zstd`)',
      question:
        'स्यानान–हार्ट्ली सूत्रबाट ब्यान्डविथ र पावरबीचको सम्बन्ध देखाउनुहोस् । Huffman भन्दा **ANS/FSE** किन नजिक पुग्छ र CDR लगमा `gzip` को सट्टा `zstd` किन छानिन्छ ?',
      introduction:
        'रेडियो लिङ्कको क्षमता वृद्धि र पेटाबाइट लग संकुचन दुवै स्यानानको सूचना सिद्धान्तमा आधारित हुन्छन् ।',
      sections: [
        [
          '१. स्यानान ब्यान्डविथ बनाम SNR सीमा',
          '$C = B \\log_2(1 + S/N)$ अनुसार ब्यान्डविथ $B$ ले रेखीय र पावर (SNR) ले लघुगणकीय मात्र लाभ दिने हुँदा फ्रिक्वेन्सी विस्तार नै मुख्य उपाय हो ।',
        ],
        [
          '२. Huffman बनाम ANS (FSE) र `zstd`',
          'पूर्ण बिट लिने Huffman भन्दा **ANS/FSE** ले भिन्नात्मक बिटमा स्यानान एन्ट्रोपी $H(X)$ छुन्छ, जसलाई LZ77 र डिक्सनरीसँग जोडेर **`zstd`** ले `gzip` भन्दा ४–६× छिटो र उच्च संकुचन दिन्छ ।',
        ],
      ],
      conclusion:
        'ब्यान्डविथ विस्तार र ANS-आधारित `zstd` ले टेलिकम प्रसारण र भण्डारण दक्षता उच्च बनाउँछन् ।',
    },
    rubric: [
      ['Interpreted linear bandwidth vs logarithmic SNR scaling from Shannon-Hartley theorem', 'स्यानान सूत्रबाट ब्यान्डविथ र SNR बीचको रेखीय/लघुगणकीय प्रभाव लेखेको'],
      ['Contrasted Huffman integer-bit waste against fractional ANS/FSE and zstd speed/dictionary wins', 'Huffman को सीमितता र ANS/zstd को गति तथा संकुचन फाइदा लेखेको'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5175',
    subject: 'Error Control Coding & Algebraic Hardware',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Channel Coding & Data Integrity',
    sourcePath: NTC_PDF,
    en: {
      title: 'Cyclic Redundancy Check (CRC-32) Polynomial Burst Detection & BCH Flash Error Correction Math',
      question:
        'Explain over $GF(2)$ polynomial arithmetic why **CRC-32** guarantees detection of all burst errors up to 32 bits inside Ethernet/PCIe frames, and distinguish CRC error *detection* from algebraic **BCH** multi-bit error *correction* used in NAND flash controllers.',
      introduction:
        'Bit flips on copper wires require instant retransmission detection, whereas decaying NAND cells demand silent multi-bit forward correction.',
      sections: [
        [
          '1. CRC-32 Burst Error Detection over $GF(2)$',
          'Treating frame bits as polynomial $M(x)$ over $GF(2)$, the sender appends remainder $R(x) = x^r M(x) \\bmod G(x)$ using a primitive degree-32 generator $G(x)$ (e.g., CRC-32C Castagnoli). Any error pattern $E(x)$ goes undetected iff $G(x)$ divides $E(x)$. Choosing $G(x)$ with $(x+1)$ and degree $r=32$ guarantees catching **100% of odd bit flips, all double errors**, and every **burst error of length $\\le 32$ bits** via single-cycle XOR LFSR hardware.',
        ],
        [
          '2. Algebraic BCH Multi-Bit Correction',
          'Unlike detection-only CRCs, a **$t$-error-correcting BCH code** over extension field $GF(2^m)$ constructs $G(x) = \\text{LCM}(\\phi_1(x)..\\phi_{2t}(x))$ spanning consecutive roots $\\alpha^1..\\alpha^{2t}$. Computing **syndrome polynomials** followed by **Berlekamp-Massey** and **Chien Search** locates and flips up to $t$ corrupted flash bits per page cleanly.',
        ],
      ],
      conclusion:
        'GF(2) CRC-32 guards high-speed transport frames via tiny hardware LFSRs, while BCH algebraic syndromes heal aging NAND flash cells.',
    },
    ne: {
      title: '$GF(2)$ मा CRC-32 पोलिनोमियल बर्स्ट जाँच र NAND फ्ल्यासमा BCH त्रुटि सुधार गणित',
      question:
        'इथरनेट फ्रेममा **CRC-32** ले ३२–बिटसम्मका सबै बर्स्ट त्रुटि शतप्रतिशत कसरी पत्ता लगाउँछ ? त्रुटि *पहिचान* गर्ने CRC र बहु–बिट *सुधार* गर्ने **BCH कोड** को गणितीय भिन्नता स्पष्ट पार्नुहोस् ।',
      introduction:
        'नेटवर्क तारमा त्रुटि भेटिए पुनःपठाउन सकिन्छ तर फ्ल्यास मेमोरीमा डेटा नबिग्रियोस् भन्नका लागि स्वचालित सुधार कोड चाहिन्छ ।',
      sections: [
        [
          '१. CRC-32 $GF(2)$ बर्स्ट सुरक्षा',
          'सन्देश $M(x)$ लाई ३२–डिग्री जनरेटर $G(x)$ ले भाग गरी बाँकी $R(x)$ जोडिन्छ; ३२ बिटसम्मको कुनै पनि लगातार बर्स्ट $E(x)$ लाई $G(x)$ ले भाग गर्न नसक्ने हुँदा १००% त्रुटि समातिन्छ ।',
        ],
        [
          '२. BCH बहु–बिट सुधार (Syndrome र Berlekamp-Massey)',
          '$GF(2^m)$ मा लगातार मूलहरू भएको **BCH कोड** ले सिन्ड्रोम गणना र **Berlekamp-Massey / Chien Search** बाट खराब बिटको सटिक स्थान पत्ता लगाई सच्याउँछ ।',
        ],
      ],
      conclusion:
        'LFSR–आधारित CRC-32 ले वायर फ्रेमको शुद्धता जाँच्छ भने बीजगणितीय BCH कोडले फ्ल्यास भण्डारणको आयु बचाउँछ ।',
    },
    rubric: [
      ['Proved GF(2) generator divisibility guaranteeing <=32-bit burst & odd-error detection', 'GF(2) विभाज्यता र ३२-बिट बर्स्ट त्रुटि पहिचान प्रमाणित गरेको'],
      ['Explained GF(2^m) BCH consecutive roots, syndromes, and Berlekamp-Massey/Chien repair', 'BCH सिन्ड्रोम र Berlekamp-Massey त्रुटि सुधार विधि लेखेको'],
    ],
  }),
];
