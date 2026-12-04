import { ntcWQ } from './writtenFactory';
import type { WrittenQuestion } from './types';

const NTC_PDF =
  'https://psc.gov.np/site_uploads/course/20231110070338654dd5cad73731.pdf';

export const NTC_BATCH_A_QUESTIONS: WrittenQuestion[] = [
  ntcWQ({
    id: 'PSC-WR-5001',
    subject: 'Computer Architecture & ISA',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Computer Architecture & Instruction Set Design',
    sourcePath: NTC_PDF,
    en: {
      title: 'RISC-V vs x86-64 / ARM ISA Design: Fixed Decoding, Micro-Ops & Telecom Edge Silicon',
      question:
        'Compare RISC (ARM/RISC-V) and CISC (x86-64) Instruction Set Architectures—explaining how modern x86 CPUs internally translate variable instructions into fixed micro-ops and why open RISC-V cores appeal to telecom ASICs.',
      introduction:
        'Instruction Set Architecture (ISA) dictates decode power, silicon area, compiler friendliness, and long-term licensing economics.',
      sections: [
        [
          '1. Architectural Trade-Offs & Micro-Op Translation',
          'x86-64 uses variable-length (1–15 byte) memory-operand instructions requiring complex parallel decoders and internal RISC-like micro-op ($\mu$-op) caches; ARM/RISC-V use fixed 32-bit load-store encodings enabling simple single-cycle decode, large general-purpose register files (32 registers), and low energy per instruction.',
        ],
        [
          '2. Strategic Value of Open RISC-V in Telecom Edge Systems',
          'RISC-V eliminates proprietary ISA royalties, permits custom vector/crypto extensions for 5G baseband DSP or packet inspection, and avoids single-vendor lock-in across smart meters and optical line-card management controllers.',
        ],
      ],
      conclusion:
        'Fixed-width RISC decoding saves silicon power while open RISC-V modularity speeds domain-specific telecom SoC innovation.',
    },
    ne: {
      title: 'RISC-V र x86-64 / ARM ISA संरचना: फिक्स्ड डिकोडिङ, माइक्रो–अप्स र टेलिकम सिलिकन',
      question:
        'RISC (ARM/RISC-V) र CISC (x86-64) निर्देशन सेट संरचना (ISA) को तुलना गर्दै आधुनिक x86 ले आन्तरिक रूपमा माइक्रो–अप्स कसरी प्रयोग गर्दछ र दूरसञ्चार ASIC मा खुला RISC-V को आकर्षण किन बढेको छ लेख्नुहोस् ।',
      introduction:
        'कम्प्युटरको ISA ले डिकोडरको जटिलता, ऊर्जा खपत, कम्पाइलर दक्षता र हार्डवेयर लाइसेन्स लागत निर्धारण गर्दछ ।',
      sections: [
        [
          '१. संरचनागत तुलना र माइक्रो–अप रूपान्तरण',
          'x86-64 मा १–१५ बाइटका परिवर्तनशील लम्बाइ र मेमोरी–अपेरेन्ड निर्देशन हुने हुँदा जटिल डिकोडर र आन्तरिक RISC-जस्तै माइक्रो–अप ($\mu$-op) क्यास चाहिन्छ; ARM/RISC-V मा स्थिर ३२–बिट लोड–स्टोर संरचना र ३२ रजिस्टर हुँदा डिकोड सरल र ऊर्जा खपत न्यून रहन्छ ।',
        ],
        [
          '२. टेलिकम एज र ASIC मा खुला RISC-V को महत्त्व',
          'रोयल्टी–मुक्त खुला इकोसिस्टम, ५जी सिग्नल वा क्रिप्टो एक्सेलरेसनका लागि कस्टम एक्सटेन्सन थप्ने सुविधा र स्मार्ट मिटर/राउटर नियन्त्रकमा एकल भेन्डर निर्भरता घटाउन RISC-V उपयोगी हुन्छ ।',
        ],
      ],
      conclusion:
        'सरल लोड–स्टोर डिकोडिङ र खुला अनुकूलन क्षमताले RISC-V लाई आधुनिक एम्बेडेड तथा टेलिकम चिप्समा सशक्त बनाएको छ ।',
    },
    rubric: [
      ['Contrasted x86 variable decoding + micro-op caches against RISC fixed load-store ISA.', 'x86 को परिवर्तनशील लम्बाइ/माइक्रो–अप क्यास र RISC को स्थिर लोड–स्टोर ISA तुलना गरिएको ।'],
      ['Explained RISC-V royalty-free custom telecom/crypto ASIC extensions.', 'RISC-V को खुला रोयल्टी–मुक्त प्रकृति र कस्टम टेलिकम एक्सटेन्सन समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5002',
    subject: 'Processor Microarchitecture',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — High-Performance Microarchitecture & Security',
    sourcePath: NTC_PDF,
    en: {
      title: 'Dynamic Branch Prediction (BTB & TAGE), Speculative Execution & Spectre Mitigations',
      question:
        'Explain why deep superscalar pipelines stall severely on conditional branches—detailing 2-bit saturating counters, Branch Target Buffers (BTB), TAGE predictors, and the microarchitectural trade-offs of Spectre speculative-execution defenses.',
      introduction:
        'With 14–20 stage pipelines executing 4+ instructions per cycle, every mispredicted branch flushes dozens of in-flight instructions.',
      sections: [
        [
          '1. Evolution From 2-Bit Counters to TAGE & BTB',
          'A 2-bit saturating state machine adds hysteresis so one loop exit avoids flipping predictions; Branch Target Buffers (BTB) cache jump destinations in Fetch before Decode; and modern TAGE predictors combine multiple geometric global-history table lengths to surpass 99% accuracy.',
        ],
        [
          '2. Speculative Side Channels & Mitigations',
          'Wrong-path transient execution leaves cache-line timing footprints exploited by Spectre (v1 bounds-check bypass, v2 indirect-branch poisoning); hardware mitigations include IBRS/STIBP isolation, Retpoline indirect-jump trampolines, and `lfence` speculation barriers—trading minor IPC throughput for tenant isolation in shared telecom clouds.',
        ],
      ],
      conclusion:
        'Accurate BTB/TAGE prediction unlocks superscalar speed while hardware isolation fences keep multi-tenant cloud workloads safe from speculative leaks.',
    },
    ne: {
      title: 'डाइनामिक ब्रान्च प्रेडिक्सन (BTB/TAGE), स्पेक्युलेटिभ कार्यान्वयन र स्पेक्टर (Spectre) सुरक्षा',
      question:
        'गहिरो पाइपलाइन भएका CPU मा कन्डिसनल ब्रान्चले किन स्टल (Stall) निम्त्याउँछ? २–बिट काउन्टर, BTB, TAGE प्रिडिक्टर तथा स्पेक्युलेटिभ साइड–च्यानल आक्रमण (Spectre) को प्रतिरक्षा उपाय लेख्नुहोस् ।',
      introduction:
        '१४–२० चरणको पाइपलाइनमा एउटा ब्रान्च गलत अनुमान हुँदा दर्जनौँ निर्देशन खेर गई कार्यक्षमतामा ठुलो गिरावट आउँछ ।',
      sections: [
        [
          '१. २–बिट काउन्टरदेखि BTB र TAGE प्रिडिक्टर',
          '२–बिट स्याचुरेटिङ काउन्टरले लुपको अन्तिम एक असफलतामै भविष्यवाणी उल्टन दिँदैन; BTB ले डिकोडअगावै जम्प ठेगाना दिन्छ; र आधुनिक TAGE प्रिडिक्टरले बहु–लम्बाइको ग्लोबल इतिहास तालिकाबाट ९९% भन्दा माथि सटीकता हासिल गर्दछ ।',
        ],
        [
          '२. स्पेक्टर साइड–च्यानल जोखिम र हार्डवेयर/सफ्टवेयर प्रतिरक्षा',
          'गलत मार्गको ट्रान्जिएन्ट कार्यान्वयनले CPU क्यासमा समय–छाप छोड्ने हुँदा Spectre आक्रमण सम्भव हुन्छ; यसको रोकथामका लागि Retpoline, IBRS/STIBP, र `lfence` स्पेकुलेसन ब्यारियर प्रयोग गरी साझा टेलिकम क्लाउडमा टेनेन्ट सुरक्षा कायम गरिन्छ ।',
        ],
      ],
      conclusion:
        'उन्नत TAGE प्रिडिक्टरले गति दिन्छ भने IBRS/Retpoline र फेन्स निर्देशनले साझा क्लाउडमा साइड–च्यानल चुहावट रोक्दछ ।',
    },
    rubric: [
      ['Explained 2-bit hysteresis, BTB fetch-stage targets, and multi-history TAGE prediction.', '२–बिट हिस्टेरेसिस, BTB र बहु–इतिहास TAGE प्रिडिक्टर स्पष्ट गरिएको ।'],
      ['Connected transient cache footprints (Spectre) to Retpoline, IBRS/STIBP, and lfence.', 'स्पेक्टर क्यास साइड–च्यानल र Retpoline/IBRS/`lfence` सुरक्षा उपाय समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5003',
    subject: 'Processor Microarchitecture',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Instruction-Level Parallelism',
    sourcePath: NTC_PDF,
    en: {
      title: 'Out-of-Order Execution (Tomasulo Algorithm), Register Renaming & Reorder Buffer (ROB)',
      question:
        'How does Tomasulo’s algorithm paired with a Reorder Buffer (ROB) unlock Instruction-Level Parallelism despite Write-After-Read (WAR), Write-After-Write (WAW) hazards, and asynchronous page faults?',
      introduction:
        'In-order cores stall behind a single slow L3 cache miss; Out-of-Order engines keep downstream independent instructions executing smoothly.',
      sections: [
        [
          '1. Register Renaming, Reservation Stations & Common Data Bus',
          'Frontend register renaming maps architectural registers (`r1–r31`) onto a wider Physical Register File, eliminating false WAR and WAW name dependencies completely; Reservation Stations hold decoded instructions until true RAW operands broadcast over the Common Data Bus (CDB).',
        ],
        [
          '2. In-Order Commit via Reorder Buffer (ROB)',
          'Even though functional units finish out of order, the ROB retires results strictly in program order—updating architectural state cleanly and discarding wrong-path or faulting instructions to preserve precise exceptions.',
        ],
      ],
      conclusion:
        'Dynamic register renaming removes false hazards while in-order ROB graduation guarantees exact sequential program semantics.',
    },
    ne: {
      title: 'आउट–अफ–अर्डर कार्यान्वयन (टोमासुलो एल्गोरिदम), रजिस्टर रिनेमिङ र रिअर्डर बफर (ROB)',
      question:
        'टोमासुलो एल्गोरिदम र रिअर्डर बफर (ROB) ले WAR/WAW ह्याजार्ड र क्यास मिस हुँदासमेत निर्देशन–तह समानान्तरता (ILP) कसरी बढाउँछन् र सटीक अपवाद (Precise Exception) कसरी जोगाउँछन् लेख्नुहोस् ।',
      introduction:
        'इन–अर्डर प्रोसेसर एउटा ढिलो मेमोरी लोडमै अड्किन्छन्, तर आउट–अफ–अर्डर इन्जिनले स्वतन्त्र पछिल्ला निर्देशनहरू अघि नै चलाएर समय जोगाउँछ ।',
      sections: [
        [
          '१. रजिस्टर रिनेमिङ, रिजर्भेसन स्टेसन र कमन डेटा बस (CDB)',
          'रजिस्टर रिनेमिङले आर्किटेक्चरल रजिस्टरलाई ठुलो भौतिक रजिस्टर फाइलमा जोडी कृत्रिम WAR र WAW ह्याजार्ड हटाउँछ; रिजर्भेसन स्टेसनले वास्तविक RAW अपेरेन्ड CDB बाट प्राप्त हुनासाथ निर्देशन निष्पादन गर्दछ ।',
        ],
        [
          '२. ROB मार्फत क्रमबद्ध कमिट र सटीक अपवाद सुरक्षा',
          'निर्देशनहरू असंगत क्रममा पूरा भए पनि रिअर्डर बफर (ROB) ले मूल प्रोग्राम क्रमअनुसार मात्र नतिजा पक्का (Commit) गर्दछ, जसले पेज फल्ट वा ब्रान्च त्रुटिमा सटीक अपवाद अवस्था सुरक्षित राख्दछ ।',
        ],
      ],
      conclusion:
        'रजिस्टर रिनेमिङले अनावश्यक अवरोध हटाउँछ र ROB ले असंगत निष्पादनमा पनि सटीक अपवाद सुनिश्चित गर्दछ ।',
    },
    rubric: [
      ['Showed how physical register renaming eliminates WAR/WAW while Reservation/CDB resolves RAW.', 'रजिस्टर रिनेमिङले WAR/WAW हटाउने र रिजर्भेसन/CDB ले RAW मिलाउने प्रक्रिया स्पष्ट गरिएको ।'],
      ['Explained in-order ROB commit preserving precise exceptions.', 'क्रमबद्ध ROB कमिटबाट सटीक अपवाद सुरक्षित रहने पक्ष लेखिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5004',
    subject: 'Memory Hierarchy & Performance',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Cache Systems & High-Throughput Code',
    sourcePath: NTC_PDF,
    en: {
      title: 'CPU Cache Organization, VIPT Indexing, False Sharing & Loop-Blocking Optimization',
      question:
        'Contrast Direct-Mapped, N-Way Set-Associative, and Fully Associative caches—explaining Virtually-Indexed Physically-Tagged (VIPT) L1 lookups, multi-core False Sharing, and matrix loop blocking.',
      introduction:
        'With DRAM latency exceeding 200+ CPU cycles, cache-aware architecture and code layout govern telecom packet-engine throughput.',
      sections: [
        [
          '1. Mapping Policies & VIPT Speed',
          'Direct-mapped caches suffer high conflict misses; Set-Associative caches balance parallel tag comparison against power; L1 uses VIPT so set index bits come directly from the invariant page-offset alongside TLB translation in parallel with zero aliasing.',
        ],
        [
          '2. Preventing False Sharing & Cache Thrashing in Software',
          'When two cores update distinct variables sitting inside the same 64-byte cache line, MESI coherence ping-pongs the line across cores (**False Sharing**)—fixed by `alignas(64)` padding; similarly, tiling nested matrix/packet loops keeps working sets strictly inside L1/L2 capacity.',
        ],
      ],
      conclusion:
        'Parallel VIPT lookup, 64-byte cache-line alignment, and cache-blocked loops bridge the processor–DRAM speed wall.',
    },
    ne: {
      title: 'CPU क्यास संरचना, VIPT इन्डेक्सिङ, फल्स सेयरिङ (False Sharing) र लुप–ब्लकिङ',
      question:
        'डाइरेक्ट–म्याप्ड र सेट–एसोसिएटिभ क्यासको तुलना गर्दै VIPT (Virtually-Indexed Physically-Tagged) L1 लुपअप, मल्टी–कोर फल्स सेयरिङ र सफ्टवेयर लुप टाइलिङ (Cache Blocking) व्याख्या गर्नुहोस् ।',
      introduction:
        'DRAM पहुँच गर्न २००+ CPU चक्र लाग्ने भएकाले हार्डवेयर क्यास संरचनासँगै सफ्टवेयर डेटा–लेआउट कार्यक्षमताको मुख्य निर्णायक बन्दछ ।',
      sections: [
        [
          '१. क्यास म्यापिङ र VIPT समानान्तर गति',
          'डाइरेक्ट–म्याप्डमा कन्फ्लिक्ट मिस बढी हुन्छ भने सेट–एसोसिएटिभले हिट दर र ऊर्जा सन्तुलन गर्दछ; L1 मा VIPT ले पेज–अफसेटबाट इन्डेक्स निकाली TLB अनुवादसँगै समानान्तर ट्याग तुलना गर्दछ ।',
        ],
        [
          '२. फल्स सेयरिङ (False Sharing) र लुप टाइलिङ सुधार',
          'दुई कोरले एउटै ६४–बाइट क्यास लाइनमा रहेका फरक रिएबल अपडेट गर्दा MESI प्रोटोकलले लाइन यताउता सार्ने (False Sharing) समस्या ६४–बाइट प्याडिङ (`alignas(64)`) बाट रोकिन्छ; त्यस्तै लुप ब्लकिङले डेटा L1/L2 क्यासभित्रै सीमित राख्दछ ।',
        ],
      ],
      conclusion:
        'VIPT समानान्तर लुपअप, ६४–बाइट एलाइनमेन्ट र क्यास–मैत्री टाइलिङले बहु–कोर प्रणालीको थ्रुपुट उच्च राख्दछ ।',
    },
    rubric: [
      ['Contrasted associativity policies and explained parallel VIPT offset indexing.', 'एसोसिएटिभिटी तुलना र VIPT समानान्तर TLB/क्यास पहुँच स्पष्ट गरिएको ।'],
      ['Diagnosed 64-byte False Sharing ping-pong (`alignas(64)`) and cache loop blocking.', '६४–बाइट फल्स सेयरिङ (`alignas(64)`) र लुप ब्लकिङ समाधान समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5005',
    subject: 'Virtualization & NFV Hardware',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Virtualization & Cloud Infrastructure',
    sourcePath: NTC_PDF,
    en: {
      title: 'Hardware Virtualization (VT-x/AMD-V), Nested Page Tables (EPT) & SR-IOV for Telco VMs',
      question:
        'Why did early software Trap-and-Emulate virtualization fail on x86, and how do Intel VT-x/AMD-V, Extended Page Tables (EPT), and SR-IOV enable near-native I/O inside telecom VNF workloads?',
      introduction:
        'Running carrier virtual network functions inside VMs demands hardware support to eliminate software hypervisor trap bottlenecks.',
      sections: [
        [
          '1. VT-x Root/Non-Root Modes & 2D EPT Page Walks',
          'Classic x86 had 17 non-trapping sensitive instructions (`popf`, `sgdt`), breaking Trap-and-Emulate until VT-x/AMD-V added VMX Root/Non-Root privilege rings and VMCS transitions; hardware EPT/NPT caches Guest-Virtual → Guest-Physical → Host-Physical translations directly in TLB (cautioning against 24-step nested 4-level walks mitigated via 2MB/1GB hugepages).',
        ],
        [
          '2. SR-IOV NIC Pass-Through in Carrier Virtualization',
          'Instead of routing every packet through an emulated QEMU/virtio software bridge, SR-IOV exposes PCIe Virtual Functions (VFs) directly into guest VMs with IOMMU isolation—achieving line-rate packet forwarding with sub-microsecond overhead.',
        ],
      ],
      conclusion:
        'VT-x VMCS, hugepage-backed EPT, and SR-IOV direct VF pass-through deliver bare-metal telecom speed with full VM isolation.',
    },
    ne: {
      title: 'हार्डवेयर भर्चुअलाइजेसन (VT-x/AMD-V), नेस्टेड पेज टेबल (EPT) र टेलिकम VNF मा SR-IOV',
      question:
        'प्रारम्भिक x86 मा Trap-and-Emulate किन असफल भयो? VT-x/AMD-V, Extended Page Tables (EPT) र उच्च–गतिको टेलिकम VNF I/O का लागि SR-IOV कसरी काम गर्दछ लेख्नुहोस् ।',
      introduction:
        'टेलिकम भर्चुअल नेटवर्क फङ्क्सन (VNF) चलाउँदा सफ्टवेयर हाइपरभाइजरको ओभरहेड घटाउन हार्डवेयर भर्चुअलाइजेसन अपरिहार्य हुन्छ ।',
      sections: [
        [
          '१. VT-x मोड र द्वि–आयामी EPT पेज अनुवाद',
          'पुराना x86 मा १७ संवेदनशील निर्देशनले ट्र्याप नदिँदा VT-x/AMD-V ले VMX Root/Non-Root मोड र VMCS भित्र्यायो; EPT ले Guest-Physical बाट Host-Physical अनुवाद हार्डवेयरमै गर्दछ (२४–चरणको नेस्टेड पेज वाक घटाउन Hugepages प्रयोग गरिन्छ) ।',
        ],
        [
          '२. भर्चुअल नेटवर्क कार्ड (SR-IOV) बाइपास गति',
          'हरेक प्याकेट सफ्टवेयर हाइपरभाइजर ब्रिजबाट लैजानुको सट्टा SR-IOV ले भौतिक NIC लाई PCIe Virtual Functions (VF) मा बाँडी IOMMU सुरक्षासहित सिधै VM मा जोडी लाइन–रेट प्याकेट गति प्रदान गर्दछ ।',
        ],
      ],
      conclusion:
        'VT-x, Hugepage-सहयोगी EPT र SR-IOV पास–थ्रुले VM सुरक्षासँगै बेयर–मेटल टेलिकम कार्यक्षमता दिन्छन् ।',
    },
    rubric: [
      ['Explained x86 virtualization holes, VT-x VMX modes, and EPT 2D page walks + hugepages.', 'x86 को कमजोरी, VT-x मोड र EPT नेस्टेड वाक/Hugepage स्पष्ट गरिएको ।'],
      ['Described SR-IOV Virtual Functions + IOMMU bypassing software virtual switches.', 'SR-IOV भर्चुअल फङ्क्सन र IOMMU मार्फत हाइपरभाइजर ब्रिज बाइपास समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5006',
    subject: 'I/O Subsystems & Storage',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — High-Speed I/O & Storage Buses',
    sourcePath: NTC_PDF,
    en: {
      title: 'PCIe Lanes, DMA Ring Buffers, Interrupt Coalescing & NVMe Multi-Queue Storage',
      question:
        'Why did legacy single-queue SATA/AHCI bottlenecks cripple flash SSD throughput, and how do NVMe’s 64K queues paired with PCIe DMA ring buffers and MSI-X interrupts unlock million-IOPS storage?',
      introduction:
        'Flash media outpaced spinning-disk SATA controllers by orders of magnitude—forcing complete PCIe-native queue redesign.',
      sections: [
        [
          '1. PCIe Point-to-Point Lanes & NVMe Lock-Free Queues',
          'SATA AHCI suffered 1 queue of 32 commands protected by heavy kernel locks; NVMe speaks straight over full-duplex PCIe lanes supporting up to 64K Submission/Completion Queue pairs—letting every CPU core submit I/O lock-free into its dedicated ring buffer via DMA.',
        ],
        [
          '2. Interrupt Storms, Coalescing & Hybrid Polling (`io_uring`)',
          'At 1M+ IOPS, per-I/O hardware interrupts crash CPUs via context-switch overhead; systems combine MSI-X per-core affinity, adaptive interrupt coalescing, or Linux `io_uring` shared Submission/Completion rings with `IOPOLL` polling for microsecond CDR database writes.',
        ],
      ],
      conclusion:
        'Per-core lock-free NVMe PCIe rings and `io_uring`/MSI-X interrupt moderation extract maximum flash IOPS cleanly.',
    },
    ne: {
      title: 'PCIe लेन, DMA रिङ बफर, इन्टरप्ट कोलेसिङ र NVMe मल्टी–क्यु स्टोरेज संरचना',
      question:
        'पुरानो SATA/AHCI प्रणालीले फ्ल्यास SSD को गति किन अड्कायो? NVMe को ६४ हजार क्यु, PCIe DMA रिङ बफर र `io_uring`/इन्टरप्ट नियन्त्रणले लाखौँ IOPS कसरी सम्भव बनाउँछ लेख्नुहोस् ।',
      introduction:
        'तीव्र गतिको फ्ल्यास मेमोरी आउँदासमेत एकल–क्यु र इन्टरप्ट–प्रधान पुरानो बस प्रणालीले आधुनिक सर्भरको गति सीमित पारेको थियो ।',
      sections: [
        [
          '१. SATA AHCI को अवरोध र NVMe को लक–मुक्त मल्टी–क्यु',
          'AHCI मा एउटै क्यु (३२ आदेश) र कर्नेल लक झन्झट थियो; NVMe ले सिधै PCIe लेनमा ६४ हजारसम्म Submission/Completion क्यु दिई प्रत्येक CPU कोरलाई लक–रहित DMA रिङ बफरमार्फत समानान्तर डेटा पठाउन दिन्छ ।',
        ],
        [
          '२. इन्टरप्ट आँधी रोकथाम र `io_uring` पोलिङ',
          'दसौँ लाख IOPS मा हरेक I/O पछि हार्डवेयर इन्टरप्ट आउँदा CPU थिचिन्छ; MSI-X कोर एफिनिटी, इन्टरप्ट कोलेसिङ तथा Linux `io_uring` साझा रिङ/पोलिङले माइक्रोसेकेन्डमा CDR लग लेख्न सघाउँछ ।',
        ],
      ],
      conclusion:
        'कोर–पिच्छे लक–रहित NVMe क्यु र `io_uring`/कोलेसिङ प्रविधिले आधुनिक फ्ल्यास र टेलिकम डेटाबेस गति उच्च राख्दछ ।',
    },
    rubric: [
      ['Contrasted SATA AHCI 1x32 lock contention vs NVMe 64K PCIe queues with DMA rings.', 'AHCI एकल क्यु लक र NVMe ६४K PCIe क्यु–DMA रिङ तुलना गरिएको ।'],
      ['Explained interrupt storms solved via MSI-X affinity, coalescing, and io_uring polling.', 'इन्टरप्ट कोलेसिङ, MSI-X र `io_uring` पोलिङ समाधान समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5007',
    subject: 'Systems & Carrier Networking',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — OS Kernel Bypass & High-Speed Packet Processing',
    sourcePath: NTC_PDF,
    en: {
      title: 'High-Speed Packet Processing: Kernel-Bypass (DPDK) vs In-Kernel eBPF / XDP',
      question:
        'At 100 Gbps carrier interfaces, traditional Linux socket interrupts and `sk_buff` allocations collapse CPUs at <10 Mpps. Compare DPDK Kernel-Bypass against eBPF/XDP for building telco routers and DDoS filters.',
      introduction:
        'Passing 148 million tiny packets per second through general-purpose OS syscalls requires avoiding per-packet kernel allocation and context switches.',
      sections: [
        [
          '1. DPDK User-Space Polling Architecture',
          'DPDK unbinds the NIC from the Linux kernel entirely, mapping DMA rings straight into hugepage user space with Poll-Mode Drivers (PMDs) pinned to isolated CPU cores—eliminating interrupts, syscalls, and `sk_buff` overhead to achieve maximum line-rate NFV throughput at the cost of 100% core burn and custom TCP/IP stacks.',
        ],
        [
          '2. eBPF / XDP Programmable Kernel Fast-Path',
          'XDP runs verifier-safe eBPF bytecode inside the NIC driver right before `sk_buff` allocation (`XDP_DROP`, `XDP_TX`, `XDP_REDIRECT`)—shedding DDoS SYN floods at tens of Mpps while preserving standard Linux sockets, routing tools, and dynamic CPU power scaling.',
        ],
      ],
      conclusion:
        'DPDK maximizes dedicated NFV forwarding planes whereas XDP/eBPF delivers ultra-fast programmable defense tightly integrated with standard Linux networking.',
    },
    ne: {
      title: 'उच्च–गति प्याकेट प्रशोधन: कर्नेल–बाइपास (DPDK) र इन–कर्नेल eBPF / XDP को तुलना',
      question:
        '१०० Gbps टेलिकम इन्टरफेसमा परम्परागत Linux सकेट र `sk_buff` किन ढिलो हुन्छन्? उच्च–गतिको राउटर र DDoS फिल्टरका लागि DPDK र eBPF/XDP प्रविधिको तुलना लेख्नुहोस् ।',
      introduction:
        'प्रतिसेकेन्ड करोडौँ साना प्याकेट आउँदा हरेक प्याकेटमा कर्नेल मेमोरी बाँडफाँड र कन्टेक्स्ट स्विच गर्दा CPU पूर्ण रूपमा जाम हुन्छ ।',
      sections: [
        [
          '१. DPDK युजर–स्पेस पोल–मोड संरचना',
          'DPDK ले NIC लाई कर्नेलबाट अलग गरी Hugepage युजर–स्पेसमा Poll-Mode Driver चलाउँछ; इन्टरप्ट र सिस्टम कल हट्दा अधिकतम लाइन–रेट गति मिल्दछ तर समर्पित कोर र छुट्टै नेटवर्क स्ट्याक चाहिन्छ ।',
        ],
        [
          '२. eBPF / XDP को सुरक्षित कर्नेल द्रुत–मार्ग',
          'XDP ले `sk_buff` बन्नुअगावै NIC ड्राइभर तहमा भेरिफायर–सुरक्षित eBPF कोड चलाएर (`XDP_DROP`/`REDIRECT`) करोडौँ प्याकेटको DDoS आक्रमण रोक्दछ—र सामान्य Linux सकेट तथा राउटिङ उपकरणसँग सहजै सहकार्य गर्दछ ।',
        ],
      ],
      conclusion:
        'समर्पित VNF फर्वार्डिङमा DPDK र Linux सँगै चल्ने तीव्र DDoS सुरक्षामा eBPF/XDP सर्वोत्कृष्ट विकल्प हुन् ।',
    },
    rubric: [
      ['Explained DPDK PMDs, hugepage user-space rings, zero-syscall speed vs 100% core use.', 'DPDK को PMD, युजर–स्पेस रिङ, उच्च गति र समर्पित कोर लागत स्पष्ट गरिएको ।'],
      ['Contrasted XDP pre-sk_buff verifier-safe execution preserving Linux networking stack.', 'XDP ले `sk_buff` अघि नै DDoS रोक्ने र मानक Linux स्ट्याक जोगाउने पक्ष समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5008',
    subject: 'Operating Systems Concurrency',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Threads, Synchronization & Lock-Free Algorithms',
    sourcePath: NTC_PDF,
    en: {
      title: 'M:N Coroutines/Goroutines, Compare-And-Swap (CAS), ABA Problem & RCU Synchronization',
      question:
        'Why do telecom gateways supporting 500K concurrent connections prefer M:N user-space scheduling and lock-free RCU/CAS over OS mutexes per thread—and how are CAS ABA hazards prevented?',
      introduction:
        'Spawning 500,000 heavyweight 1:1 kernel threads exhausts virtual stacks and scheduler locks; modern concurrency multiplexes lightweight tasks.',
      sections: [
        [
          '1. M:N Green-Thread Scheduling & Lock-Free CAS',
          'M:N runtimes (Go goroutines, Rust Tokio tasks) start with tiny 2–8 KB growable stacks multiplexed onto N OS worker threads—avoiding expensive kernel context switches via `epoll`/`kqueue` async I/O. Lock-free structures use atomic CPU Compare-And-Swap (`CAS`), avoiding mutex deadlocks/convoying.',
        ],
        [
          '2. Solving the ABA Problem & Read-Copy-Update (RCU)',
          'Raw CAS fails the **ABA problem** (a pointer freed and reallocated at the same address tricks CAS into corrupting lists)—mitigated via version-tagged pointers (double-wide CAS) or Hazard Pointers. For read-heavy Linux routing tables, **RCU** lets readers traverse lock-free at zero cost while writers publish new copies and wait for grace periods before freeing old memory.',
        ],
      ],
      conclusion:
        'M:N async runtimes, tagged CAS, and read-optimized RCU enable scalable carrier gateways without lock contention.',
    },
    ne: {
      title: 'M:N कोरुटिन/गोरुटिन, लक–मुक्त CAS, ABA समस्या र RCU सिङ्क्रोनाइजेसन',
      question:
        'लाखौँ समवर्ती जडान थाम्ने टेलिकम गेटवेमा OS थ्रेड र म्युटेक्सभन्दा M:N युजर–स्पेस सेड्युलिङ र लक–मुक्त CAS/RCU किन रोजिन्छ? CAS मा आउने ABA समस्या र यसको समाधान लेख्नुहोस् ।',
      introduction:
        'हरेक जडानका लागि अलग कर्नेल थ्रेड र म्युटेक्स बनाउँदा मेमोरी र कन्टेक्स्ट स्विचिङले सर्भर थला पर्दछ ।',
      sections: [
        [
          '१. M:N कोरुटिन र एटोमिक Compare-And-Swap (CAS)',
          'M:N प्रणाली (Go/Rust Tokio) ले स–साना केबी स्ट्याकका लाखौँ कार्यलाई सीमित OS थ्रेडमा `epoll` सँगै चलाउँछ; हार्डवेयर एटोमिक CAS निर्देशनले म्युटेक्स लक र डेडलकबिनै अद्यावधिक सम्भव बनाउँछ ।',
        ],
        [
          '२. ABA समस्या समाधान र Read-Copy-Update (RCU)',
          'पुरानै मेमोरी ठेगाना पुनः प्रयोग हुँदा CAS झुक्किने **ABA समस्या** ट्याग/भर्सन–काउन्टर पोइन्टर वा Hazard Pointer बाट रोकिन्छ; त्यस्तै राउटिङ टेबलजस्ता धेरै पढिने डेटामा **RCU** ले पाठकलाई शून्य लक र लेखकलाई नयाँ प्रतिलिपि पछि मात्र पुरानो मेमोरी मुक्त गर्ने सुविधा दिन्छ ।',
        ],
      ],
      conclusion:
        'M:N एसिन्क सेड्युलर, भर्सन–ट्याग्ड CAS र RCU ले उच्च समवर्ती दूरसञ्चार प्रणालीलाई लक–रहित गति दिन्छन् ।',
    },
    rubric: [
      ['Contrasted M:N async lightweight stacks against heavyweight 1:1 kernel thread/mutex costs.', 'M:N हल्का स्ट्याक र १:१ कर्नेल थ्रेड/म्युटेक्स लागत तुलना गरिएको ।'],
      ['Explained CAS ABA hazard, version-tagged pointer fix, and zero-read-overhead RCU.', 'CAS ABA समस्या, भर्सन ट्यागिङ र RCU प्रविधि स्पष्ट गरिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5009',
    subject: 'Operating Systems Memory Management',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Virtual Memory & Page Replacement',
    sourcePath: NTC_PDF,
    en: {
      title: 'Page Replacement (Clock/LRU-2Q), Belady’s Anomaly, Thrashing & Linux OOM Control',
      question:
        'Contrast FIFO, Optimal, and Clock (Second-Chance) page replacement algorithms—explaining Belady’s Anomaly, Working-Set thrashing collapse, and Linux `cgroups`/OOM-killer safeguards on production servers.',
      introduction:
        'When active RAM exceeds physical frames, bad page eviction spirals servers into 99% disk swap stalls instead of useful compute.',
      sections: [
        [
          '1. Page Replacement Policies & Belady’s Anomaly',
          'FIFO ignores access recency and suffers **Belady’s Anomaly** (adding physical frames paradoxically *increases* page faults); Optimal looks impossibly ahead; true LRU scales poorly in hardware, so OS kernels implement **Clock / Multi-Gen LRU (MGLRU)** scanning Accessed bits on active/inactive lists.',
        ],
        [
          '2. Working-Set Thrashing & Linux Production Tuning',
          'When total Working Sets exceed RAM, continuous page-faulting collapses CPU utilization (**Thrashing**). Mitigate by tuning `vm.swappiness` cleanly, reserving `zram`/SSD swap prudently, enforcing per-service `cgroups` `memory.high` limits, and adjusting `oom_score_adj` so critical telecom billing daemons survive over runaway batch jobs.',
        ],
      ],
      conclusion:
        'Stack-property algorithms like Clock/MGLRU plus working-set `cgroups` isolation keep servers free from thrashing collapse.',
    },
    ne: {
      title: 'पेज रिप्लेसमेन्ट (Clock/LRU), बेलाडी विसङ्गति, थ्र्यासिङ र Linux OOM नियन्त्रण',
      question:
        'FIFO, Optimal र Clock पेज रिप्लेसमेन्ट विधिको तुलना गर्दै बेलाडीको विसङ्गति (Belady’s Anomaly), वर्किङ–सेट थ्र्यासिङ र उत्पादन सर्भरमा Linux OOM/मेमोरी सुरक्षा उपाय लेख्नुहोस् ।',
      introduction:
        'भौतिक RAM भन्दा सक्रिय मेमोरी माग बढी हुँदा गलत पेज हटाइयो भने सर्भर स्वाप–थ्र्यासिङमा फसी सेवा ठप्प हुन्छ ।',
      sections: [
        [
          '१. पेज प्रतिस्थापन र बेलाडीको विसङ्गति',
          'FIFO ले प्रयोग आवृत्ति नहेर्ने हुँदा फ्रेम बढाउँदासमेत पेज–फल्ट बढ्ने **बेलाडी विसङ्गति** देखाउँछ; पूर्ण LRU महँगो पर्ने भएकाले आधुनिक OS ले Accessed बिट प्रयोग गर्ने **Clock / MGLRU** चलाउँछन् ।',
        ],
        [
          '२. थ्र्यासिङ रोकथाम र Linux सर्भर सुरक्षा',
          'प्रक्रियाहरूको कुल वर्किङ–सेट RAM भन्दा नाघ्दा CPU पूर्णतः पेज साटासाटमा अलमलिने (Thrashing) समस्या `vm.swappiness` सन्तुलन, `cgroups` मेमोरी सीमा र महत्त्वपूर्ण टेलिकम प्रक्रिया बचाउन `oom_score_adj` सेट गरेर रोकिन्छ ।',
        ],
      ],
      conclusion:
        'Clock/MGLRU र `cgroups`/OOM नियन्त्रणले मेमोरी चापका बेला पनि मुख्य सेवाहरूको स्थिरता सुरक्षित राख्दछन् ।',
    },
    rubric: [
      ['Defined Belady’s Anomaly in FIFO vs stack-safe Clock/MGLRU policies.', 'FIFO मा बेलाडी विसङ्गति र Clock/MGLRU कार्यविधि स्पष्ट गरिएको ।'],
      ['Explained working-set thrashing and Linux cgroups/oom_score_adj controls.', 'वर्किङ–सेट थ्र्यासिङ र `cgroups`/`oom_score_adj` उपाय समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5010',
    subject: 'Operating Systems Storage',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — File Systems & Storage Reliability',
    sourcePath: NTC_PDF,
    en: {
      title: 'Filesystems Under Crash: `ext4` Journaling vs ZFS/Btrfs Copy-on-Write (CoW) & Bit-Rot Defense',
      question:
        'How do `ext4` metadata journaling and ZFS/Btrfs Copy-on-Write (CoW) filesystems recover safely from sudden rural substation power cuts—and why does CoW uniquely defeat silent "bit-rot" corruption?',
      introduction:
        'Sudden grid blackouts across Nepal’s repeater stations corrupt in-place disk blocks unless filesystems guarantee atomic crash transitions.',
      sections: [
        [
          '1. `ext4` Journaling vs Copy-on-Write (CoW) Atomicity',
          '`ext4` (`data=ordered`) writes file data first, then logs metadata intents into a circular WAL journal before in-place commit—speeding crash recovery over `fsck`, yet risking *Write-Hole* or silent data tearing if disks ignore barriers. ZFS/Btrfs **Copy-on-Write (CoW)** never overwrites live blocks: new data and parent Merkle tree pointers flush before atomically flipping the root uberblock—enabling instant zero-cost snapshots.',
        ],
        [
          '2. End-to-End Checksums Against Silent Bit-Rot',
          'Hardware RAID controllers miss silent magnetic/SSD bit-flips ("bit-rot"); ZFS/Btrfs store cryptographic checksums (SHA-256/XXHash) inside parent block pointers, detecting corruption automatically on read and self-healing silently from mirror/RAID-Z parity.',
        ],
      ],
      conclusion:
        'Atomic CoW tree updates and parent-verified Merkle checksums protect critical telecom logs against blackouts and silent storage decay.',
    },
    ne: {
      title: 'फाइल प्रणाली सुरक्षा: `ext4` जर्नलिङ बनाम ZFS/Btrfs Copy-on-Write (CoW) र बिट–रट प्रतिरक्षा',
      question:
        'अचानक विद्युत् जाँदा `ext4` जर्नलिङ र ZFS/Btrfs को Copy-on-Write (CoW) फाइल प्रणालीले डेटा कसरी जोगाउँछन् र मौन डेटा क्षय (Silent Bit-Rot) रोक्न CoW किन श्रेष्ठ मानिन्छ लेख्नुहोस् ।',
      introduction:
        'दुर्गम टावर तथा सर्भरमा अचानक बिजुली जाँदा पुरानो फाइल प्रणाली बिग्रन सक्ने भएकाले एटोमिक ट्रान्जेक्सन र चेकसम सुरक्षा आवश्यक हुन्छ ।',
      sections: [
        [
          '१. जर्नलिङ बनाम एटोमिक Copy-on-Write (CoW)',
          '`ext4` ले पहिले मेटाडेटा जर्नलमा लेखेर मात्र इन–प्लेस अपडेट गर्दछ; तर ZFS/Btrfs को **CoW** ले सक्रिय ब्लक कहिल्यै ओभरराइट गर्दैन—नयाँ ब्लक र मर्कल रूख पोइन्टर पक्का भएपछि मात्र रूट ब्लक बदल्ने हुँदा क्र्यास–सुरक्षा र तत्काल स्न्यापसट सम्भव हुन्छ ।',
        ],
        [
          '२. मौन बिट–रट (Bit-Rot) विरुद्ध चेकसम स्व–उपचार',
          'हार्डवेयर RAID ले डिस्कको मौन बिट–परिवर्तन पत्ता लगाउन नसक्ने कमजोरी ZFS/Btrfs ले हरेक ब्लकको चेकसम अभिभावक पोइन्टरमा राखी पढ्दा रुजु गर्ने र मिरर/RAID-Z बाट स्वचालित मर्मत गरेर हटाउँछ ।',
        ],
      ],
      conclusion:
        'CoW एटोमिसिटी र मर्कल–चेकसमले विद्युत् अवरोध र मौन डिस्क क्षयबाट टेलिकम अभिलेख पूर्ण सुरक्षित राख्दछन् ।',
    },
    rubric: [
      ['Contrasted ext4 ordered WAL journaling vs CoW out-of-place atomic uberblock commits.', '`ext4` जर्नलिङ र CoW एटोमिक कमिट/स्न्यापसट सही तुलना गरिएको ।'],
      ['Explained parent-pointer Merkle checksums detecting and healing silent bit-rot.', 'अभिभावक पोइन्टर चेकसमबाट बिट–रट पहिचान र स्व–उपचार समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5011',
    subject: 'Container Internals & Security',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — OS Virtualization & Cloud Native Security',
    sourcePath: NTC_PDF,
    en: {
      title: 'Linux Container Internals: Namespaces, `cgroups v2`, OverlayFS & Seccomp Isolation',
      question:
        'Containers are not lightweight VMs—they are ordinary Linux processes constrained by kernel features. Explain how Namespaces, `cgroups v2`, and OverlayFS build containers, and why shared kernels require `seccomp-bpf`/rootless hardening.',
      introduction:
        'Deploying Docker/Kubernetes blindly with root privileges exposes the entire host kernel if one container application is compromised.',
      sections: [
        [
          '1. Three Kernel Primitives Behind Every Container',
          '**Namespaces** (`pid`, `net`, `mnt`, `ipc`, `uts`, `user`) isolate *what a process sees*; **`cgroups v2`** enforces hierarchical *resource limits* (CPU shares, unified memory/swap/I/O throttles preventing noisy neighbors); and **OverlayFS** merges immutable read-only image layers (`lowerdir`) with a thin copy-on-write runtime layer (`upperdir`).',
        ],
        [
          '2. Closing Shared-Kernel Breakout Risks',
          'Because all containers share one host Linux kernel syscall surface, production telco pods must drop `CAP_SYS_ADMIN` privileges, run non-root UIDs via `user` namespaces, attach tight **`seccomp-bpf`** syscall allowlists + AppArmor profiles, or wrap untrusted workloads in micro-VMs (Kata/Firecracker).',
        ],
      ],
      conclusion:
        'Combining Namespaces and `cgroups v2` with non-root UIDs and `seccomp-bpf` transforms Linux containers into disciplined multi-tenant sandboxes.',
    },
    ne: {
      title: 'Linux कन्टेनरको आन्तरिक संरचना: नेमस्पेस, `cgroups v2`, OverlayFS र Seccomp सुरक्षा',
      question:
        'कन्टेनर भर्चुअल मेसिन नभई कर्नेलका विशेष सुविधाबाट बाँधिएका प्रक्रिया हुन् । नेमस्पेस, `cgroups v2` र OverlayFS को भूमिका स्पष्ट पार्दै साझा कर्नेलमा सुरक्षा सुदृढीकरण (Seccomp/Rootless) किन चाहिन्छ लेख्नुहोस् ।',
      introduction:
        'उत्पादन प्रणालीमा रुट अधिकारसहित कन्टेनर चलाउँदा एउटै एप्लिकेसनको त्रुटिले सम्पूर्ण होस्ट सर्भर कब्जा हुने जोखिम रहन्छ ।',
      sections: [
        [
          '१. कन्टेनर निर्माण गर्ने तीन कर्नेल आधार',
          '**Namespaces** (`pid`, `net`, `mnt`, `user`) ले प्रक्रियाले *के देख्छ* भनी पृथक् गर्दछ; **`cgroups v2`** ले CPU, मेमोरी र I/O को सीमा बाँधी ‘नोइजी नेबर’ रोक्दछ; र **OverlayFS** ले पढ्न मात्र मिल्ने तहमाथि सानो लेख्ने तह (Copy-on-Write) जोड्दछ ।',
        ],
        [
          '२. साझा कर्नेल सुरक्षा र `seccomp-bpf` कडाइ',
          'सबै कन्टेनरले एउटै कर्नेल साझा गर्ने हुनाले गैर–रुट प्रयोगकर्ता, अनावश्यक Linux Capabilities खारेजी, **`seccomp-bpf`** बाट सिस्टम–कल फिल्टर वा उच्च जोखिममा Firecracker/Kata माइक्रो–VM प्रयोग गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'नेमस्पेस र `cgroups v2` सँगै गैर–रुट र `seccomp-bpf` कडाइले कन्टेनरलाई सुरक्षित बनाउँछ ।',
    },
    rubric: [
      ['Mapped Namespaces (visibility), cgroups v2 (quotas), and OverlayFS layers cleanly.', 'नेमस्पेस, `cgroups v2` र OverlayFS को कार्य स्पष्ट लेखिएको ।'],
      ['Addressed shared-kernel risks via non-root, capability drop, seccomp-bpf, and micro-VMs.', 'साझा कर्नेल जोखिममा गैर–रुट, `seccomp-bpf` र माइक्रो–VM उपाय समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5012',
    subject: 'OS Design Paradigms',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Operating System Architecture',
    sourcePath: NTC_PDF,
    en: {
      title: 'Monolithic vs Microkernel vs Exokernel OS: IPC Overhead vs Fault Isolation in Telecom Systems',
      question:
        'Compare Monolithic (Linux), Microkernel (seL4/QNX), and Exokernel architectures—analyzing why carrier control boards prioritize microkernel isolation while cloud servers stick to monolithic kernels.',
      introduction:
        'Choosing where drivers, filesystems, and network stacks run trades user-kernel context-switch latency against crash containment.',
      sections: [
        [
          '1. Privilege Boundary & Performance Trade-Offs',
          '**Monolithic kernels** execute drivers, VFS, and TCP/IP inside one shared Ring-0 address space—delivering fast direct procedure calls at the risk that one buggy driver panics the whole OS. **Microkernels** shrink Ring-0 solely to minimal IPC, scheduling, and address-space mapping, isolating filesystems/drivers as restartable user-space servers despite cross-process IPC costs. **Exokernels** expose raw hardware securely via libOS.',
        ],
        [
          '2. Telecom Deployment Fit',
          'Safety-critical base-station controllers and core-router line cards favor real-time microkernels (QNX/seL4) where crashing drivers restart in milliseconds without dropping carrier traffic, while cloud VMs optimize monolithic Linux throughput with eBPF extensions.',
        ],
      ],
      conclusion:
        'Microkernels trade slight IPC overhead for fault-tolerant carrier reliability; monolithic kernels maximize general server throughput.',
    },
    ne: {
      title: 'मोनोलिथिक, माइक्रोकर्नेल र एक्सोकर्नेल OS संरचना: IPC लागत र त्रुटि पृथकीकरण',
      question:
        'मोनोलिथिक (Linux), माइक्रोकर्नेल (seL4/QNX) र एक्सोकर्नेल अपरेटिङ सिस्टम संरचनाको तुलना गर्दै टेलिकम उपकरणको नियन्त्रण बोर्ड र क्लाउड सर्भरमा यिनको उपयुक्तता लेख्नुहोस् ।',
      introduction:
        'ड्राइभर र फाइल प्रणालीलाई कर्नेलभित्र राख्ने कि युजर–स्पेसमा पृथक् राख्ने निर्णयले प्रणालीको गति र क्र्यास प्रतिरोध तय गर्दछ ।',
      sections: [
        [
          '१. तीन संरचनाको कार्यविधि र सन्तुलन',
          '**मोनोलिथिक कर्नेल** मा ड्राइभर र नेटवर्क स्ट्याक एउटै Ring-0 मा चल्ने हुँदा छिटो हुन्छ तर एउटै ड्राइभर त्रुटिले पूरा प्रणाली क्र्यास हुन्छ; **माइक्रोकर्नेल** ले Ring-0 मा न्यूनतम IPC र तालिकाकरण मात्र राखी ड्राइभरलाई पुनःसुरु गर्न मिल्ने युजर–स्पेसमा अलग गर्दछ; **एक्सोकर्नेल** ले पुस्तकालय OS मार्फत सोझै हार्डवेयर पहुँच दिन्छ ।',
        ],
        [
          '२. टेलिकम र क्लाउडमा प्रयोग सान्दर्भिकता',
          'क्र्यास सहन नसक्ने ५जी बेस–स्टेसन/राउटर लाइन कार्डमा QNX/seL4 माइक्रोकर्नेल प्रयोग गरिन्छ भने उच्च–थ्रुपुट क्लाउड सर्भरमा eBPF–सक्षम मोनोलिथिक Linux उपयुक्त रहन्छ ।',
        ],
      ],
      conclusion:
        'टेलिकम हार्डवेयरमा त्रुटि पृथकीकरणका लागि माइक्रोकर्नेल र सामान्य सर्भरमा कार्यक्षमताका लागि मोनोलिथिक कर्नेल श्रेष्ठ हुन्छ ।',
    },
    rubric: [
      ['Contrasted Ring-0 shared monolithic calls vs user-space restartable microkernel IPC vs exokernel.', 'मोनोलिथिक, माइक्रोकर्नेल IPC/त्रुटि अलग्याइ र एक्सोकर्नेल सही तुलना गरिएको ।'],
      ['Matched QNX/seL4 to mission-critical telecom boards and Linux+eBPF to cloud compute.', 'QNX/seL4 टेलिकम बोर्ड र Linux+eBPF क्लाउड सर्भरमा जोडिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5013',
    subject: 'Parallel Architecture & Memory Models',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Multi-Core Memory Consistency',
    sourcePath: NTC_PDF,
    en: {
      title: 'Memory Consistency Models (SC vs x86 TSO vs ARM Weak Ordering) & Store-Buffer Fences',
      question:
        'Why can a multithreaded C++/Rust program running cleanly on x86-64 silently fail concurrency locks when ported to ARM64 servers? Explain Sequential Consistency (SC), x86 Total Store Order (TSO), and ARM Weak Ordering.',
      introduction:
        'Hardware store buffers reorder reads ahead of earlier writes silently—breaking naive lockless flags unless explicit memory fences intervene.',
      sections: [
        [
          '1. Spectrum From Strong SC to Weak ARM Ordering',
          '**Sequential Consistency (SC)** guarantees all cores agree on a single global interleaving matching program order—too slow for modern store buffers. **x86 TSO** preserves Store→Store and Load→Load order while allowing Store→Load reordering via FIFO store buffers. **ARM64/RISC-V** use **Weak Ordering**, permitting all four reorderings for maximum energy/throughput unless fenced.',
        ],
        [
          '2. Fixing Portability via Acquire-Release Barriers',
          'Using `std::atomic` with `memory_order_acquire`/`release` (or `seq_cst`) emits hardware `dmb`/`mfence` barriers accurately on ARM64 without over-penalizing x86 TSO.',
        ],
      ],
      conclusion:
        'Writing against formal C++/Rust `acquire`/`release` memory orders ensures portable lock-free correctness across x86 and ARM servers.',
    },
    ne: {
      title: 'मेमोरी कन्सिस्टेन्सी मोडेल (SC, x86 TSO र ARM विक अर्डरिङ) र हार्डवेयर फेन्स',
      question:
        'x86-64 सर्भरमा ठीक चल्ने मल्टी–थ्रेडेड प्रोग्राम ARM64 सर्भरमा सार्दा लक–मुक्त कोड किन फेल हुन सक्छ? SC, x86 TSO र ARM विक अर्डरिङ तथा मेमोरी ब्यारियर व्याख्या गर्नुहोस् ।',
      introduction:
        'प्रोसेसरका स्टोर बफरहरूले गति बढाउन पठन–लेखन क्रम अदलबदल गरिदिने हुँदा उपयुक्त मेमोरी फेन्सविना समवर्ती फ्ल्याग बिग्रन्छन् ।',
      sections: [
        [
          '१. SC देखि x86 TSO र ARM विक अर्डरिङसम्म',
          '**Sequential Consistency (SC)** कडा तर ढिलो हुन्छ; **x86 TSO** ले स्टोर–बफरका कारण Store→Load बाहेक अन्य क्रम जोगाउँछ; तर **ARM64/RISC-V** को **Weak Ordering** ले ऊर्जा र गतिका लागि सबै पठन–लेखन क्रम पुनःक्रमबद्ध गर्न सक्दछ ।',
        ],
        [
          '२. पोर्टेबल सफ्टवेयरका लागि Acquire-Release ब्यारियर',
          'कच्चा `volatile` को सट्टा `memory_order_acquire`/`release` एटोमिक्स प्रयोग गर्दा ARM64 मा आवश्यक `dmb` मेमोरी ब्यारियर स्वतः राखिई दुवै आर्किटेक्चरमा सुरक्षित नतिजा आउँछ ।',
        ],
      ],
      conclusion:
        'औपचारिक Acquire-Release एटोमिक अर्डरिङले x86 र ARM दुवै सर्भरमा क्रस–प्लेटफर्म समवर्ती शुद्धता कायम गर्दछ ।',
    },
    rubric: [
      ['Distinguished SC, x86 TSO (Store→Load store-buffer reordering), and ARM weak ordering.', 'SC, x86 TSO र ARM विक अर्डरिङबीचको क्रमबद्धता भेद स्पष्ट गरिएको ।'],
      ['Recommended formal acquire/release atomics and hardware fences (`dmb`/`mfence`).', '`acquire`/`release` एटोमिक्स र `dmb`/`mfence` ब्यारियर समाधान दिइएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5014',
    subject: 'Observability & Kernel Instrumentation',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Distributed Tracing & Systems Monitoring',
    sourcePath: NTC_PDF,
    en: {
      title: 'Low-Overhead Observability With Linux `eBPF` (`kprobes`/`uprobes`) vs Sidecar Agents',
      question:
        'Diagnosing tail-latency spikes inside telecom microservices often fails because traditional logging and service-mesh sidecars consume 15%+ CPU. Explain how Linux `eBPF` enables safe, zero-recompilation production observability.',
      introduction:
        'Modern observability instruments kernel syscalls and user functions dynamically without restarting critical billing containers.',
      sections: [
        [
          '1. How `eBPF` Works Safely Inside the Kernel',
          'Before loading, the in-kernel **eBPF Verifier** statically proves bounded loops, valid pointer access, and termination—preventing kernel panics. Probes attach dynamically to `kprobes` (TCP retransmits, disk I/O), `tracepoints`, and `uprobes` (TLS handshakes inside OpenSSL/Go binaries) collecting lock-free per-CPU histograms in eBPF maps.',
        ],
        [
          '2. Replacing Heavy Sidecar Proxies With Ambient `eBPF` Telemetry',
          'Compared to heavyweight L7 sidecars duplicating socket buffers per pod, Cilium/Pixie `eBPF` agents capture golden signals (latency percentiles, DNS failures, HTTP errors) across hundreds of pods at <1–2% CPU overhead.',
        ],
      ],
      conclusion:
        'Verifier-checked `eBPF` telemetry delivers deep packet-to-application visibility at production carrier scale without sidecar bloat.',
    },
    ne: {
      title: 'कम–ओभरहेड अवलोकनशीलता: Linux `eBPF` (`kprobes`/`uprobes`) र साइडकार एजेन्ट तुलना',
      question:
        'टेलिकम माइक्रोसर्भिसमा अत्यधिक लग र सर्भिस–मेस साइडकारले १५%+ CPU खाँदा टेल–लेटेन्सी पत्ता लगाउन कठिन हुन्छ । कोड पुनःकम्पाइल नगरी उत्पादन प्रणाली निगरानी गर्न `eBPF` कसरी काम गर्दछ लेख्नुहोस् ।',
      introduction:
        'आधुनिक क्लाउड प्रणालीमा सेवा बन्द नगरी कर्नेल र एप्लिकेसन तहको सूक्ष्म ढिलाइ मापन गर्न सुरक्षित इन–कर्नेल इन्स्ट्रुमेन्टेसन चाहिन्छ ।',
      sections: [
        [
          '१. कर्नेल भेरिफायर र `kprobes`/`uprobes` कार्यविधि',
          '**eBPF Verifier** ले कोड लोड गर्नुअगावै सिमित लुप र वैध मेमोरी पहुँच प्रमाणित गरी कर्नेल क्र्यास हुन दिँदैन; `kprobes`/`tracepoints` र `uprobes` बाट TCP पुनःप्रसारण, डिस्क I/O र TLS ढिलाइ ईबीपीएफ म्यापमा न्यूनतम खर्चमा संकलन गरिन्छ ।',
        ],
        [
          '२. साइडकार प्रक्सीको सट्टा `eBPF` टेलिमेट्री लाभ',
          'हरेक पोडमा दोहोरो सकेट बफर चलाउने साइडकारको तुलनामा `eBPF` एजेन्टले १–२% CPU भित्रै सबै पोडको लेटेन्सी, DNS र नेटवर्क त्रुटि प्रत्यक्ष देखाउँछ ।',
        ],
      ],
      conclusion:
        'भेरिफायर–प्रमाणित `eBPF` अवलोकनशीलताले टेलिकम माइक्रोसर्भिसमा न्यूनतम CPU लागतमा गहन टेलिमेट्री दिन्छ ।',
    },
    rubric: [
      ['Explained static eBPF Verifier guarantees, kprobes/uprobes, and per-CPU maps.', 'eBPF भेरिफायर सुरक्षा, `kprobes`/`uprobes` र नक्सा अभिलेखन स्पष्ट गरिएको ।'],
      ['Contrasted <2% CPU eBPF overhead against per-pod sidecar proxy buffer duplication.', 'साइडकार ओभरहेडको तुलनामा eBPF को १–२% लागत लाभ उल्लेख गरिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5015',
    subject: 'Hardware & Edge Platform Security',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Hardware Security & Edge Telecom Infrastructure',
    sourcePath: NTC_PDF,
    en: {
      title: 'Securing Mountain Telecom Edge Nodes: IOMMU/VT-d DMA Defense & TPM 2.0 Measured Boot',
      question:
        'Unattended base-station servers on remote Nepali hilltops face physical tampering and rogue PCIe/Thunderbolt DMA attacks. Explain how IOMMU remapping and TPM 2.0 Measured Boot enforce hardware root-of-trust.',
      introduction:
        'Operating system passwords mean nothing if an attacker plugs a rogue PCIe device into an unguarded hilltop cabinet to dump RAM directly.',
      sections: [
        [
          '1. Stopping Rogue DMA via IOMMU (Intel VT-d / AMD-Vi)',
          'Without an IOMMU, external PCIe/NVMe/Thunderbolt devices read or overwrite arbitrary physical RAM unchecked via Direct Memory Access (DMA). Enabling IOMMU isolation limits each device strictly to OS-allocated DMA buffers and enables secure SR-IOV virtualization.',
        ],
        [
          '2. TPM 2.0 Measured Boot & Remote Attestation',
          'Starting from immutable BootROM, each firmware/UEFI/shim/kernel stage hashes the next into tamper-resistant TPM 2.0 Platform Configuration Registers (PCRs); LUKS disk encryption keys unseal *only* if PCRs match expected clean builds, allowing central NOC servers to attest edge integrity remotely.',
        ],
      ],
      conclusion:
        'IOMMU DMA containment paired with TPM 2.0 PCR-sealed disk keys shields physically exposed rural telecom edge nodes.',
    },
    ne: {
      title: 'दुर्गम टेलिकम एज नोडको हार्डवेयर सुरक्षा: IOMMU DMA प्रतिरक्षा र TPM 2.0 मेजर्ड बुट',
      question:
        'पहाडी टावरका मानवरहित एज सर्भरमा भौतिक छेडछाड र अनधिकृत PCIe/DMA आक्रमणको जोखिम रहन्छ । IOMMU र TPM 2.0 मेजर्ड बुटले हार्डवेयर ट्रस्ट–रूट कसरी सुनिश्चित गर्दछन् लेख्नुहोस् ।',
      introduction:
        'भौतिक रूपमा असुरक्षित स्थलमा राखिएको सर्भरमा सफ्टवेयर पासवर्ड मात्र पर्याप्त हुँदैन; हार्डवेयर तहबाटै RAM र बुट सुरक्षा चाहिन्छ ।',
      sections: [
        [
          '१. IOMMU (VT-d / AMD-Vi) बाट अनधिकृत DMA रोकथाम',
          'IOMMU नहुँदा बाह्य PCIe उपकरणले DMA मार्फत सिधै सर्भरको सम्पूर्ण RAM पढ्न सक्दछ; IOMMU सक्षम पार्दा प्रत्येक उपकरण OS ले तोकेको सीमित मेमोरी बफरमै बाँधिन्छ ।',
        ],
        [
          '२. TPM 2.0 मेजर्ड बुट र रिमोट एटेस्टेसन',
          'अपरिवर्तनीय BootROM देखि UEFI र कर्नेलसम्म प्रत्येक चरणको ह्यास TPM 2.0 का PCR रजिस्टरमा सुरक्षित गरिन्छ; स्वच्छ बुट प्रमाणित भए मात्र डिस्क इन्क्रिप्सन कुञ्जी खुल्ने र केन्द्रीय NOC बाट रिमोट प्रमाणीकरण गर्न सकिन्छ ।',
        ],
      ],
      conclusion:
        'IOMMU र TPM 2.0 PCR–आधारित डिस्क लकिङले दुर्गम टेलिकम सर्भरलाई भौतिक–हार्डवेयर आक्रमणबाट जोगाउँछन् ।',
    },
    rubric: [
      ['Explained physical PCIe DMA memory-dump risks and IOMMU address isolation.', 'PCIe DMA जोखिम र IOMMU मेमोरी पृथकीकरण स्पष्ट गरिएको ।'],
      ['Detailed BootROM→PCR chain of trust, LUKS unsealing, and remote attestation.', 'BootROM–PCR मापन, डिस्क कुञ्जी सुरक्षा र रिमोट एटेस्टेसन समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5016',
    subject: 'Algorithms & Complexity Analysis',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Algorithm Analysis & Data Structures',
    sourcePath: NTC_PDF,
    en: {
      title: 'Amortized Analysis (Aggregate, Accounting & Potential Methods) on Dynamic Arrays & Splay Trees',
      question:
        'A dynamic array (`std::vector`) costs $O(n)$ on capacity-doubling resize—yet guarantees $O(1)$ average append performance. Rigorously explain Aggregate, Accounting, and Potential amortized analysis methods with practical system implications.',
      introduction:
        'Worst-case per-operation bounds often look overly pessimistic when rare expensive reorganizations buy thousands of cheap operations.',
      sections: [
        [
          '1. Three Formal Amortized Proof Techniques',
          '**Aggregate Method** sums $n$ operations ($n + \\sum 2^k < 3n$) and divides by $n = O(1)$; **Accounting Method** pre-charges $3$ credits per insert ($1$ to write, $2$ banked to copy itself + an older element on doubling); **Potential Method** defines $\\Phi(D_i) = 2n - c$, showing $\\hat{c}_i = c_i + \\Phi(D_i) - \\Phi(D_{i-1}) \\le 3$ across every step—similarly proving Splay Trees and Fibonacci Heaps.',
        ],
        [
          '2. Real-Time Latency Caveat in Telecom Engines',
          'Crucially, $O(1)$ amortized still suffers an occasional $O(n)$ latency spike—real-time telecom packet switches therefore pre-allocate capacity or use incremental background rehashing rather than abrupt resizing.',
        ],
      ],
      conclusion:
        'Amortized proofs establish throughput guarantees cleanly while real-time engineering must still guard against rare worst-case resize spikes.',
    },
    ne: {
      title: 'एमोर्टाइज्ड विश्लेषण (Aggregate, Accounting र Potential विधि) तथा वास्तविक–समय सीमा',
      question:
        'डाइनामिक एरे (`std::vector`) को आकार दोब्बर पार्दा $O(n)$ खर्च लागे पनि प्रत्येक अपरेसनको औसत लागत कसरी $O(1)$ हुन्छ? तीन एमोर्टाइज्ड विश्लेषण विधि र वास्तविक–समय टेलिकममा यसको सावधानी लेख्नुहोस् ।',
      introduction:
        'विरला आउने महँगो पुनर्गठनलाई हजारौँ सस्ता कार्यमा बाँडेर हेर्ने गणितीय विधिकै नाम एमोर्टाइज्ड विश्लेषण हो ।',
      sections: [
        [
          '१. एमोर्टाइज्ड विश्लेषणका तीन औपचारिक विधि',
          '**Aggregate** ले $n$ कार्यको कुल लागत ($<3n$) लाई $n$ ले भाग गरी $O(1)$ देखाउँछ; **Accounting** ले हरेक इन्सर्टमा ३ क्रेडिट शुल्क लगाई २ क्रेडिट भविष्यको प्रतिलिपि खर्चका लागि बचत गर्दछ; र **Potential** ले $\\Phi(D) = 2n - c$ पोटेन्सियल फलनबाट $\\hat{c}_i \\le 3$ प्रमाणित गर्दछ (यही विधि Splay Tree मा पनि प्रयोग हुन्छ) ।',
        ],
        [
          '२. वास्तविक–समय टेलिकम प्रणालीमा लेटेन्सी सावधानी',
          '$O(1)$ एमोर्टाइज्ड भए पनि कहिलेकाहीँ आउने एकल $O(n)$ रिसाइज स्पाइकले वास्तविक–समय प्याकेट ड्रप गराउने हुँदा पूर्व–आवन्टन (Pre-allocation) वा क्रमिक रिह्यासिङ अपनाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'एमोर्टाइज्ड विश्लेषणले थ्रुपुट प्रमाणित गर्दछ भने पूर्व–आवन्टनले वास्तविक–समय लेटेन्सी स्थिर राख्दछ ।',
    },
    rubric: [
      ['Demonstrated Aggregate, Accounting (3 credits), and Potential ($\Phi=2n-c$) on doubling.', 'Aggregate, Accounting र Potential तीनै विधि डाइनामिक एरेमा प्रमाणित गरिएको ।'],
      ['Noted worst-case tail-latency spikes mitigated via pre-allocation/incremental rehash.', 'एकल $O(n)$ स्पाइक जोखिम र पूर्व–आवन्टन/क्रमिक रिह्यासिङ सावधानी समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5017',
    subject: 'Data Structures & Routing Lookup',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Trees, Tries & Concurrent Structures',
    sourcePath: NTC_PDF,
    en: {
      title: 'Red-Black Trees vs Path-Compressed Tries (Radix) vs Skip Lists in Routing & In-Memory DBs',
      question:
        'Compare Red-Black Trees, Path-Compressed Radix Tries, and Probabilistic Skip Lists—identifying why Linux kernels use Red-Black Trees, IP routers use Radix Tries, and Redis/RocksDB MemTables pick Skip Lists.',
      introduction:
        'Balanced structures all offer $O(\\log n)$ or key-length bounds, yet structural locality, string prefix matching, and lock-free concurrency split their engineering niches.',
      sections: [
        [
          '1. Comparative Structural Mechanics',
          '**Red-Black Trees** guarantee worst-case $O(\\log n)$ with at most 2–3 rotations on insert/delete (simpler/faster writes than strict AVL), driving Linux’s CFS scheduler and `epoll` descriptors. **Radix/Patricia Tries** compress single-child bit paths into $O(W)$ ($W = 32/128$ bits) independent of total prefix count—ideal for IPv4/IPv6 Longest Prefix Matching (LPM). **Skip Lists** use randomized multi-level forward towers.',
        ],
        [
          '2. Concurrency & Production Choice',
          'Skip Lists modify only localized forward pointers rather than rebalancing global tree roots—making lock-free concurrent MemTables (LevelDB/RocksDB, Redis Sorted Sets) vastly simpler to synchronize than Red-Black rotations.',
        ],
      ],
      conclusion:
        'Matching Red-Black trees to kernel maps, Radix tries to IP prefixes, and Skip Lists to concurrent MemTables extracts peak algorithmic fit.',
    },
    ne: {
      title: 'रेड–ब्ल्याक रूख, रेडिक्स ट्राइ र स्किप लिस्ट: राउटिङ टेबल र इन–मेमोरी डेटाबेसमा प्रयोग',
      question:
        'रेड–ब्ल्याक ट्री (Red-Black Tree), पाथ–कम्प्रेस्ड रेडिक्स ट्राइ (Radix Trie) र स्किप लिस्ट (Skip List) बीच तुलना गर्दै Linux कर्नेल, IP राउटर र Redis/RocksDB ले अलग–अलग संरचना किन रोजेका हुन् लेख्नुहोस् ।',
      introduction:
        'समान सैद्धान्तिक समय–सीमा भए पनि रोटेसन खर्च, प्रिफिक्स मिलान र लक–मुक्त समवर्ती पहुँचका आधारमा प्रत्येक डेटा संरचनाको विशिष्ट क्षेत्र हुन्छ ।',
      sections: [
        [
          '१. तीन संरचनाको तुलनात्मक कार्यप्रणाली',
          '**रेड–ब्ल्याक ट्री** ले अधिकतम २–३ रोटेसनमै $O(\\log n)$ सन्तुलन दिने हुँदा Linux CFS र `epoll` मा चल्छ; **रेडिक्स/प्याट्रिसिया ट्राइ** ले IPv4/IPv6 बिट–प्रिफिक्स पथ सङ्कुचन गरी $O(W)$ मा Longest Prefix Matching (LPM) गर्दछ; **स्किप लिस्ट** ले अनियमित बहु–तह लिङ्क प्रयोग गर्दछ ।',
        ],
        [
          '२. समवर्ती पहुँच र इन–मेमोरी डेटाबेस छनोट',
          'ग्लोबल ट्री रोटेसनविना स्थानीय पोइन्टर मात्र बदले पुग्ने हुँदा लक–मुक्त RocksDB MemTable र Redis Sorted Sets मा स्किप लिस्ट अत्यन्त प्रभावकारी हुन्छ ।',
        ],
      ],
      conclusion:
        'कर्नेलमा रेड–ब्ल्याक, राउटिङमा रेडिक्स ट्राइ र समवर्ती डेटाबेसमा स्किप लिस्ट चयन गर्नु नै सटीक डेटा–संरचना इन्जिनियरिङ हो ।',
    },
    rubric: [
      ['Compared RB-Tree rotations, Radix O(W) LPM prefix lookups, and Skip List towers.', 'रेड–ब्ल्याक रोटेसन, रेडिक्स LPM र स्किप लिस्ट संरचना सही तुलना गरिएको ।'],
      ['Linked Skip Lists to lock-free localized updates in Redis/RocksDB MemTables.', 'स्किप लिस्टको स्थानीय अपडेटले समवर्ती MemTable/Redis सहज हुने पक्ष समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5018',
    subject: 'Range Query Structures',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Advanced Data Structures',
    sourcePath: NTC_PDF,
    en: {
      title: 'Segment Trees (With Lazy Propagation) vs Fenwick (Binary Indexed) Trees in Telemetry',
      question:
        'Real-time telecom traffic dashboards require dynamic prefix/range aggregations across sliding time buckets. Contrast Segment Trees (with Lazy Propagation) against Fenwick Trees (BIT) in time, memory, and query flexibility.',
      introduction:
        'Naively scanning arrays per dashboard refresh costs $O(n)$; binary hierarchical trees compress updates and range queries into $O(\\log n)$.',
      sections: [
        [
          '1. Segment Trees & Lazy Propagation',
          'A **Segment Tree** builds a $4n$-node binary interval tree answering *any* associative range query (min, max, sum, GCD) in $O(\\log n)$; adding **Lazy Propagation** defers range updates (`add(L, R, v)`) cleanly in pending node tags—converting $O(n)$ bulk updates into $O(\\log n)$.',
        ],
        [
          '2. Fenwick Tree (BIT) Trade-Offs',
          'A **Fenwick Tree** packs prefix aggregations strictly inside a compact $n$-element array using lowest-set-bit jumps (`i & -i`), cutting memory $4\\times$ and constant factors sharply over Segment Trees—though restricted purely to invertible operations (sum/XOR) rather than range `min`/`max`.',
        ],
      ],
      conclusion:
        'Pick Fenwick Trees for lightweight cumulative counters and Lazy Segment Trees for arbitrary range min/max/bulk-update analytics.',
    },
    ne: {
      title: 'सेगमेन्ट ट्री (Lazy Propagation) र फेनविक ट्री (BIT) को टेलिमेट्री तुलना',
      question:
        'वास्तविक–समय टेलिकम ट्राफिक ड्यासबोर्डमा रेन्ज–सम, न्यूनतम/अधिकतम र अपडेट छिटो गर्न सेगमेन्ट ट्री (Lazy Propagation सहित) र फेनविक ट्री (BIT) बीच मेमोरी, गति र प्रयोग क्षेत्र तुलना गर्नुहोस् ।',
      introduction:
        'लाखौँ टाइम–बकेट प्रत्येक पटक घुमेर जोड्दा $O(n)$ समय लाग्दछ; पदानुक्रमिक रूख संरचनाले अपडेट र रेन्ज–क्वेरी दुवै $O(\\log n)$ मा झार्दछ ।',
      sections: [
        [
          '१. सेगमेन्ट ट्री र लेजी प्रोपागेसन',
          '**सेगमेन्ट ट्री** ले $4n$ नोडमा कुनै पनि सहचारी अपरेसन (min, max, sum, GCD) $O(\\log n)$ मा निकाल्दछ; **Lazy Propagation** ले बल्क रेन्ज अपडेटलाई अस्थायी ट्यागमा थन्क्याएर $O(\\log n)$ मै पूरा गर्दछ ।',
        ],
        [
          '२. फेनविक ट्री (BIT) को सघनता र सीमा',
          '**फेनविक ट्री** ले `i & -i` बिट–ट्रिकबाट केबल $n$ आकारको एरेमै ४ गुणा कम मेमोरी र छिटो कन्स्ट्यान्ट–फ्याक्टर दिन्छ—तर यो उल्ट्याउन मिल्ने (जस्तै योग/XOR) मा मात्र सीमित रही range `min`/`max` गर्न सक्दैन ।',
        ],
      ],
      conclusion:
        'सामान्य योग काउन्टरमा सानो फेनविक ट्री र जटिल min/max वा बल्क अपडेटमा लेजी सेगमेन्ट ट्री उपयुक्त हुन्छ ।',
    },
    rubric: [
      ['Contrasted 4n Segment Tree + Lazy range updates vs compact n-array Fenwick i&-i jumps.', '४n सेगमेन्ट ट्री + Lazy ट्याग र n-आकार फेनविक `i & -i` तुलना गरिएको ।'],
      ['Noted associative generality (min/max) vs Fenwick invertibility limitation.', 'सेगमेन्ट ट्रीको min/max क्षमता र फेनविकको उल्ट्याउन मिल्ने सीमा स्पष्ट गरिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5019',
    subject: 'Graph Algorithms & Fiber Planning',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Greedy Graph Algorithms',
    sourcePath: NTC_PDF,
    en: {
      title: 'Disjoint-Set Union (Path Compression + Rank) & Kruskal vs Prim MST for Fiber Ring Planning',
      question:
        'To connect 77 Nepali district centers with minimum-trenching optical backbone cost, engineers compute Minimum Spanning Trees (MST). Compare Kruskal’s (with optimized Disjoint-Set Union) against Prim’s algorithm.',
      introduction:
        'Building optimal backbone topologies demands matching graph sparsity to the fastest greedy MST structure—plus knowing where MST alone falls short of redundancy.',
      sections: [
        [
          '1. Kruskal + DSU vs Prim Complexity',
          '**Kruskal’s algorithm** sorts edges in $O(E \\log E)$ and uses **Disjoint-Set Union (DSU)** with Union-by-Rank and Path Compression achieving near-constant $O(\\alpha(V))$ cycle checks—excelling on **sparse** optical-highway graphs. **Prim’s algorithm** grows one connected component using a binary/Fibonacci heap in $O((V+E)\\log V)$ or $O(E + V\\log V)$—beating Kruskal on dense graphs.',
        ],
        [
          '2. Engineering Note: From MST Tree to Resilient Fiber Rings',
          'Because a pure MST has zero backup loops (any landslide cut partitions the network), telecom engineers take the MST base and augment minimal 2-edge-connected backup rings.',
        ],
      ],
      conclusion:
        'Path-compressed DSU powers lightning-fast sparse Kruskal MST layouts, forming the baseline before adding resilient 2-connected telecom rings.',
    },
    ne: {
      title: 'अप्टिकल फाइबर योजनामा Disjoint-Set (DSU) र क्रुस्कल बनाम प्रिमको MST एल्गोरिदम',
      question:
        '७७ जिल्ला केन्द्रलाई न्यूनतम लागतमा अप्टिकल फाइबरले जोड्न मिनिमम स्प्यानिङ ट्री (MST) प्रयोग गरिन्छ । Path Compression सहितको DSU प्रयोग गर्ने क्रुस्कल र प्रिम एल्गोरिदम तुलना गरी दूरसञ्चारमा MST को सीमा लेख्नुहोस् ।',
      introduction:
        'न्यूनतम केबल लागत निकाल्न ग्राफको घनत्वअनुसार क्रुस्कल वा प्रिम छनोट गरिन्छ र पहिरो जोखिमका लागि अतिरिक्त रिङ जोडिन्छ ।',
      sections: [
        [
          '१. क्रुस्कल + DSU बनाम प्रिम एल्गोरिदम',
          '**क्रुस्कल** ले किनारा (Edge) क्रमबद्ध गरी Path Compression र Union-by-Rank युक्त DSU बाट $O(\\alpha(V))$ मै चक्र जाँची **Sparse** (कम किनारा भएको) नेटवर्कमा छिटो काम गर्दछ; **प्रिम** ले हिप प्रयोग गरी घना (Dense) ग्राफमा श्रेष्ठ नतिजा दिन्छ ।',
        ],
        [
          '२. टेलिकम रिडन्डन्सी सीमा: ट्रीबाट रिङ नेटवर्क',
          'शुद्ध MST मा एउटै केबल काटिए नेटवर्क विभाजित हुने हुँदा टेलिकम इन्जिनियरले MST आधारमा न्यूनतम २–किनारा सुरक्षित (Biconnected) रिङ लिङ्क थप्दछन् ।',
        ],
      ],
      conclusion:
        'DSU–सहायता प्राप्त क्रुस्कलले कम खर्चिलो कङ्काल निकाल्दछ र रिङ थपले पहाडी फाइबर नेटवर्कलाई कट–प्रतिरोधी बनाउँछ ।',
    },
    rubric: [
      ['Explained DSU Path Compression/Rank $O(\\alpha(V))$ and sparse Kruskal vs dense Prim fit.', 'DSU Path Compression/Rank र Sparse/Dense ग्राफ अनुकूलता तुलना गरिएको ।'],
      ['Added real telecom caveat that pure MST lacks loop resilience (requires 2-connectivity).', 'शुद्ध MST मा एकल–विफलता हुने भएकाले २–जडित रिङ थप्नुपर्ने पक्ष समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5020',
    subject: 'Graph Connectivity & Resilience',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Graph Traversal & Network Vulnerability',
    sourcePath: NTC_PDF,
    en: {
      title: 'Tarjan’s DFS Algorithm: Detecting Strongly Connected Components & Bridge/Articulation Points',
      question:
        'How does a single $O(V + E)$ DFS pass (Tarjan’s algorithm) expose critical **Articulation Points** (cut vertices) and **Bridges** in a carrier fiber topology, as well as **Strongly Connected Components (SCCs)** in directed routing graphs?',
      introduction:
        'Identifying which single PoP router or river-crossing fiber cable disconnects an entire province prevents silent single-point-of-failure outages.',
      sections: [
        [
          '1. Discovery (`disc`) vs Low-Link (`low`) Mechanics',
          'During Depth-First Search, each node tracks entry time `disc[u]` and the earliest ancestor reachable via at most one back-edge `low[u]`: in undirected carrier maps, edge $(u,v)$ is a **Bridge** iff `low[v] > disc[u]`, and vertex $u$ is an **Articulation Point** iff any child subtree has `low[v] >= disc[u]` (or root has $\\ge 2$ DFS children).',
        ],
        [
          '2. Directed SCCs & Carrier Remediation',
          'On directed routing/dependency graphs, Tarjan’s explicit stack groups mutually reachable cycles into SCCs (where `low[u] == disc[u]`) in one linear $O(V+E)$ pass—allowing engineers to pinpoint every vulnerable Bridge PoP and deploy redundant microwave or optical bypass paths systematically.',
        ],
      ],
      conclusion:
        'Linear-time `disc`/`low` DFS analysis turns massive carrier topology maps into automated lists of critical single-point-of-failure hubs.',
    },
    ne: {
      title: 'टार्जनको DFS एल्गोरिदम: ब्रिज, आर्टिकुलेसन पोइन्ट र Strongly Connected Components पहिचान',
      question:
        'टेलिकम फाइबर नेटवर्कमा एउटै राउटर वा केबल काटिँदा प्रदेश नै विच्छेद हुने **Articulation Point** र **Bridge** तथा डिरेक्टेड ग्राफमा **SCC** एउटै $O(V+E)$ DFS बाट कसरी पत्ता लाग्दछ व्याख्या गर्नुहोस् ।',
      introduction:
        'विशाल कोर तथा क्षेत्रीय टोपोलोजीमा लुकेको एकल विफलता बिन्दु (SPOF) पत्ता लगाउन ग्राफ जडान विश्लेषण अपरिहार्य हुन्छ ।',
      sections: [
        [
          '१. `disc` र `low` मानबाट ब्रिज तथा आर्टिकुलेसन पोइन्ट पहिचान',
          'DFS गर्दा नोडको प्रवेश समय `disc[u]` र ब्याक–एजबाट पुग्न सकिने न्यूनतम पूर्वज `low[u]` राखिन्छ: `low[v] > disc[u]` भए $(u,v)$ **Bridge** (निर्णायक लिङ्क) र `low[v] >= disc[u]` भए $u$ **Articulation Point** (निर्णायक PoP) ठहरिन्छ ।',
        ],
        [
          '२. डिरेक्टेड SCC र टेलिकम सुधार उपयोग',
          'डिरेक्टेड राउटिङ निर्भरतामा स्ट्याक प्रयोग गरी `low[u] == disc[u]` मा पूरा हुने एकल–पास $O(V+E)$ **SCC** निकालिन्छ; यिनै नतिजाबाट जोखिमपूर्ण ट्रान्जिट PoP मा अतिरिक्त माइक्रोवेभ/फाइबर बाइपास जोडिन्छ ।',
        ],
      ],
      conclusion:
        'रेखीय समयको `disc`/`low` परीक्षणले टेलिकम नेटवर्कको कमजोर कडी स्वचालित रूपमा उजागर गर्दछ ।',
    },
    rubric: [
      ['Stated exact `low[v] > disc[u]` Bridge and `low[v] >= disc[u]` Articulation conditions.', '`low[v] > disc[u]` ब्रिज र `low[v] >= disc[u]` आर्टिकुलेसन सर्त सही लेखिएको ।'],
      ['Explained linear $O(V+E)$ SCC stack pop and carrier SPOF bypass remediation.', '$O(V+E)$ SCC स्ट्याक र टेलिकम SPOF बाइपास उपयोग समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5021',
    subject: 'String Matching & DPI Engines',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Pattern Matching & Network Security',
    sourcePath: NTC_PDF,
    en: {
      title: 'Exact String & Multi-Pattern Matching: KMP vs Aho-Corasick vs Rabin-Karp in Packet Inspection',
      question:
        'Intrusion Detection Systems (IDS/Snort/Suricata) scan high-speed packets against 10,000+ malware signatures simultaneously. Contrast KMP, Rabin-Karp, and Aho-Corasick to explain why multi-pattern IDS chooses Aho-Corasick.',
      introduction:
        'Running 10,000 single-pattern KMP searches per packet multiplies CPU work 10,000×; carrier DPI must scan each byte strictly once.',
      sections: [
        [
          '1. Single-Pattern vs Multi-Pattern Bounds',
          '**KMP** builds an $O(m)$ LPS prefix-suffix table to scan single pattern in $O(n+m)$ without backtracking; **Rabin-Karp** uses rolling polynomial hashes to match $k$ equal-length patterns in average $O(n)$ (risking $O(nm)$ hash-collision worst cases); **Aho-Corasick** fuses all $k$ variable patterns into one Trie + KMP-style **failure links** + output links.',
        ],
        [
          '2. Single-Pass $O(n + z)$ Wire-Speed IDS Matching',
          'Aho-Corasick matches all 10,000+ exploit strings simultaneously in a single linear pass $O(n + \\sum m_i + z)$ (where $z$ = matched hits) with deterministic DFA transitions—powering Snort/Suricata DPI engines cleanly.',
        ],
      ],
      conclusion:
        'Combining Trie storage with KMP failure links makes Aho-Corasick the gold-standard multi-signature IDS inspection engine.',
    },
    ne: {
      title: 'प्याकेट निरीक्षण (DPI) मा स्ट्रिङ मिलान: KMP, राबिन–कार्प र आहो–कोरासिक तुलना',
      question:
        'IDS/Suricata जस्ता सुरक्षा प्रणालीले एउटै प्याकेटभित्र १०,०००+ मालवेयर सिग्नेचर एकैसाथ खोज्नुपर्दछ । KMP, राबिन–कार्प र आहो–कोरासिक (Aho-Corasick) को तुलना गर्दै DPI मा आहो–कोरासिक किन रोजिन्छ लेख्नुहोस् ।',
      introduction:
        'हरेक प्याकेटमा हजारौँ सिग्नेचरका लागि छुट्टाछुट्टै खोजी चलाउँदा नेटवर्कको गति स्वात्तै घट्दछ; DPI लाई एकल–पास स्क्यानिङ चाहिन्छ ।',
      sections: [
        [
          '१. एकल–ढाँचा बनाम बहु–ढाँचा एल्गोरिदम',
          '**KMP** ले एकल सिग्नेचरमा LPS तालिकाबाट $O(n+m)$ गति दिन्छ; **राबिन–कार्प** ले रोलिङ ह्यासबाट औसत $O(n)$ दिए पनि ह्यास टक्करमा $O(nm)$ खस्किन सक्छ; **आहो–कोरासिक** ले सबै सिग्नेचरलाई एउटै ट्राइमा राखी KMP जस्तै **Failure Links** र आउटपुट लिङ्क जोड्दछ ।',
        ],
        [
          '२. तार–गति (Wire-Speed) एकल–पास IDS मिलान',
          'आहो–कोरासिकले प्रत्येक बाइट केवल एकपटक हेरेर $O(n + \\sum m_i + z)$ निश्चित समयमै हजारौँ सिग्नेचर एकैसाथ भेटाउने हुँदा Snort/Suricata DPI को मुख्य इन्जिन बन्दछ ।',
        ],
      ],
      conclusion:
        'ट्राइ र फेलियर–लिङ्कको संगमले आहो–कोरासिकलाई उच्च–गतिको बहु–सिग्नेचर प्याकेट निरीक्षणमा बेजोड बनाउँछ ।',
    },
    rubric: [
      ['Contrasted KMP LPS single-pattern, Rabin-Karp rolling hash, and Aho-Corasick Trie+failure links.', 'KMP, राबिन–कार्प र आहो–कोरासिक ट्राइ+फेलियर लिङ्क तुलना गरिएको ।'],
      ['Demonstrated single-pass $O(n + z)$ deterministic wire-speed IDS signature scanning.', 'एकल–पास $O(n+z)$ IDS/Snort सिग्नेचर स्क्यानिङ लाभ स्पष्ट गरिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5022',
    subject: 'Streaming & Big-Data Structures',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Probabilistic Algorithms & Carrier Analytics',
    sourcePath: NTC_PDF,
    en: {
      title: 'Probabilistic Data Structures: Bloom Filters, Count-Min Sketch & HyperLogLog at Carrier Scale',
      question:
        'At 100M+ daily telecom CDRs and IP packets, storing exact hash sets in RAM is prohibitively expensive. Explain how **Bloom Filters**, **Count-Min Sketch**, and **HyperLogLog** deliver $O(1)$ space/time summaries.',
      introduction:
        'Trading tiny, mathematically bounded approximation errors for 100× RAM reduction lets routers and RocksDB nodes query billions of keys in microseconds.',
      sections: [
        [
          '1. Membership, Frequency & Cardinality Trio',
          'A **Bloom Filter** uses $k$ independent hashes over an $m$-bit array for set membership with zero false negatives and tunable low false-positive rate (saving costly SSTable disk reads in RocksDB/Cassandra); **Count-Min Sketch** uses a $d \\times w$ counter matrix returning $\\min_j C[j, h_j(x)]$ to detect top-K heavy-hitter DDoS source IPs in tiny fixed RAM; **HyperLogLog (HLL)** tracks maximum leading-zero bit runs across registers to estimate distinct user cardinality (e.g., 10M DAU) using ~1.5 KB RAM at <2% error.',
        ],
        [
          '2. Operational Caveats',
          'Standard Bloom filters cannot delete items (use Counting/Cuckoo Filters if deletions occur), and Count-Min Sketch slightly overestimates rather than underestimates frequencies.',
        ],
      ],
      conclusion:
        'Bloom, Count-Min Sketch, and HyperLogLog compress billion-event telco telemetry into fast L2/L3-cacheable memory footprints.',
    },
    ne: {
      title: 'प्रोब्याबिलिस्टिक डेटा संरचना: टेलिकम स्तरमा ब्लुम फिल्टर, Count-Min Sketch र HyperLogLog',
      question:
        'दैनिक १० करोड+ CDR र IP प्याकेटको गणना गर्न सटीक ह्यास तालिका राख्दा RAM खर्च अत्यधिक हुन्छ । $O(1)$ स्मृति र समयमा काम गर्ने **Bloom Filter**, **Count-Min Sketch** र **HyperLogLog** व्याख्या गर्नुहोस् ।',
      introduction:
        'नियन्त्रित सानो गणितीय सटीकता छुटका बदलामा १०० गुणा कम RAM मा अरबौँ घटना विश्लेषण गर्न प्रोब्याबिलिस्टिक संरचना प्रयोग गरिन्छ ।',
      sections: [
        [
          '१. सदस्यता, आवृत्ति र विशिष्ट गणनाको त्रिवेणी',
          '**Bloom Filter** ले $k$ ह्यास र बिट–एरेबाट शून्य फल्स–नेगेटिभसहित सदस्यता जाँच (RocksDB डिस्क बचाउने) गर्दछ; **Count-Min Sketch** ले $d \\times w$ म्याट्रिक्सको न्यूनतम मानबाट थोरै RAM मै DDoS हेभी–हिटर IP पत्ता लगाउँछ; र **HyperLogLog** ले करिब १.५ KB RAM मै करोडौँ अद्वितीय प्रयोगकर्ता गणना गर्दछ ।',
        ],
        [
          '२. व्यावहारिक सीमा र विकल्प',
          'सामान्य ब्लुम फिल्टरबाट मेटाउन नमिल्ने हुँदा आवश्यकताअनुसार Counting/Cuckoo Filter र Count-Min मा थोरै बढी अनुमान हुने तथ्य ध्यानमा राखिन्छ ।',
        ],
      ],
      conclusion:
        'यी तीन संरचनाले विशाल टेलिकम स्ट्रिम विश्लेषणलाई छिटो र कम मेमोरीमै सम्भव बनाउँछन् ।',
    },
    rubric: [
      ['Defined Bloom Filter (membership/0 FN), Count-Min Sketch (heavy hitters), and HLL (~1.5KB cardinality).', 'ब्लुम फिल्टर, Count-Min र HyperLogLog तीनैको कार्य र उपयोग स्पष्ट गरिएको ।'],
      ['Noted deletion constraints (Cuckoo/Counting) and Count-Min overestimation bias.', 'मेटाउने सीमा (Cuckoo) र Count-Min को हल्का बढी अनुमान प्रकृति समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5023',
    subject: 'Computability & Optimization',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — P vs NP & Approximation Heuristics',
    sourcePath: NTC_PDF,
    en: {
      title: 'NP-Completeness, 2-Approximation & Metaheuristics in Base-Station Tower Placement',
      question:
        'Optimal 5G base-station siting and frequency-channel assignment reduce to classic NP-Complete Set-Cover / Graph-Coloring problems. Distinguish P, NP, and NP-Complete, and explain how Approximation Guarantees and Metaheuristics solve telecom scale.',
      introduction:
        'Searching $2^n$ exact combinations across hundreds of Nepalese terrain hills is computationally impossible—forcing principled heuristics.',
      sections: [
        [
          '1. Complexity Classes & Reduction Logic',
          '**P** problems solve in polynomial time $O(n^k)$; **NP** solutions verify in polynomial time; **NP-Complete** problems sit in NP and every NP problem reduces to them in polynomial time (Cook-Levin/Karp reductions like 3-SAT → Vertex Cover → Set Cover), meaning no polynomial exact solver is known.',
        ],
        [
          '2. Provable Approximation vs Empirical Metaheuristics',
          'Use **Approximation Algorithms** with mathematical worst-case bounds (e.g., greedy Set Cover achieving $O(\\ln n)$ ratio, or 2-approximation matching for Vertex Cover) when guarantees matter; deploy **Simulated Annealing, Tabu Search, or Genetic Algorithms** to escape local optima cleanly under multi-objective terrain shadowing and interference constraints.',
        ],
      ],
      conclusion:
        'Recognizing NP-Completeness early steers telecom planners toward bounded approximation and multi-constraint metaheuristics instead of futile brute-force.',
    },
    ne: {
      title: 'NP-Completeness, एप्रोक्सिमेसन एल्गोरिदम र टेलिकम टावर स्थान छनोटमा मेटाह्युरिस्टिक्स',
      question:
        '५जी टावर स्थान चयन (Set Cover) र फ्रिक्वेन्सी वितरण (Graph Coloring) जस्ता समस्या NP-Complete हुन्छन् । P, NP र NP-Complete स्पष्ट पार्दै व्यावहारिक समाधानका लागि एप्रोक्सिमेसन र मेटाह्युरिस्टिक्स विधिको उपयोग लेख्नुहोस् ।',
      introduction:
        'नेपालका पहाडी भूभागमा सयौँ टावर विकल्पको $2^n$ सटीक संयोजन खोज्न असम्भव हुने हुँदा सैद्धान्तिक सन्निकटन र खोज विधि अपनाइन्छ ।',
      sections: [
        [
          '१. P, NP र NP-Complete को सैद्धान्तिक भेद',
          '**P** पोलिनोमियल समयमा समाधान हुन्छ; **NP** को उत्तर पोलिनोमियल समयमा प्रमाणित गर्न सकिन्छ; र **NP-Complete** मा सबै NP समस्या पोलिनोमियल रूपान्तरण (Reduction: जस्तै 3-SAT → Vertex/Set Cover) बाट आउँछन्—जसको छिटो सटीक समाधान ज्ञात छैन ।',
        ],
        [
          '२. प्रमाणित एप्रोक्सिमेसन र मेटाह्युरिस्टिक्स उपयोग',
          'गणितीय सीमा ग्यारेन्टी चाहिँदा $O(\\ln n)$ Set Cover वा २–एप्रोक्सिमेसन प्रयोग गरिन्छ; जटिल पहाडी अवरोध र इन्टरफेरेन्स सन्तुलन गर्न Simulated Annealing वा Genetic Algorithm ले स्थानीय न्यूनतम (Local Optima) बाट निकाली उत्कृष्ट समाधान दिन्छन् ।',
        ],
      ],
      conclusion:
        'NP-Completeness पहिचानले व्यर्थ ब्रुट–फोर्सको सट्टा प्रमाणित एप्रोक्सिमेसन र मेटाह्युरिस्टिक्समार्फत छिटो टेलिकम योजना सम्भव बनाउँछ ।',
    },
    rubric: [
      ['Defined P, NP, NP-Complete polynomial reductions (3-SAT/Set Cover/Graph Coloring).', 'P, NP र NP-Complete रूपान्तरण सही परिभाषित गरिएको ।'],
      ['Contrasted bounded Approximation ratios vs Simulated Annealing/GA multi-constraint heuristics.', 'प्रमाणित एप्रोक्सिमेसन र मेटाह्युरिस्टिक्स (SA/GA) उपयोग समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5024',
    subject: 'Automata Theory & Web Security',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Theory of Computation & Regular Expressions',
    sourcePath: NTC_PDF,
    en: {
      title: 'DFA vs NFA State Complexity, Thompson Construction & Defeating ReDoS Attacks in WAFs',
      question:
        'Why can a poorly written regular expression like `(a+)+$` freeze an API Gateway or Web Application Firewall (WAF) for minutes on a 40-character input? Explain NFA backtracking vs Thompson DFA execution.',
      introduction:
        'Choosing between NFA backtracking engines and linear-time DFA state machines separates resilient telecom portals from trivial ReDoS outages.',
      sections: [
        [
          '1. Automata Equivalence vs Runtime Behavior',
          'Kleene’s theorem guarantees every NFA has an equivalent DFA via subset construction (risking $O(2^n)$ DFA state blowup in worst cases). Most languages (PCRE, Python, JS) evaluate regexes using recursive backtracking **NFA search**—exploring exponential $O(2^n)$ failing paths on nested quantifiers (**ReDoS / Catastrophic Backtracking**).',
        ],
        [
          '2. Linear-Time Guarantees via Thompson NFA Simulation / RE2',
          'Russ Cox / **Thompson NFA** simulation (used in Go `regexp` and Google RE2) tracks the active state-set in parallel or builds a lazy memoized **DFA**, guaranteeing strictly $O(nm)$ / $O(n)$ scan speed independent of attacker payload—eliminating ReDoS cleanly alongside atomic/non-backtracking regex refactoring.',
        ],
      ],
      conclusion:
        'Using linear-time Thompson/RE2 regex engines and eliminating nested ambiguous quantifiers keeps telecom WAFs and APIs immune to ReDoS.',
    },
    ne: {
      title: 'DFA बनाम NFA, थम्पसन निर्माण र वेब फायरवाल (WAF) मा ReDoS आक्रमण रोकथाम',
      question:
        '`(a+)+$` जस्तो सामान्य रेगुलर एक्सप्रेशनले ४० अक्षरको इनपुटमै API गेटवे वा WAF लाई किन मिनेटौँसम्म ह्याङ (ReDoS) बनाउँछ? ब्याकट्र्याकिङ NFA र थम्पसन/DFA इन्जिनको भिन्नताबाट व्याख्या गर्नुहोस् ।',
      introduction:
        'रेगुलर एक्सप्रेशन इञ्जिनको आन्तरिक अटोमेटा डिजाइन नबुझ्दा एउटै इनपुटबाट पूरा टेलिकम पोर्टल Denial-of-Service को सिकार बन्दछ ।',
      sections: [
        [
          '१. ब्याकट्र्याकिङ NFA को घातीय विस्फोट (ReDoS)',
          'क्लिनीको प्रमेयअनुसार NFA र DFA समतुल्य भए पनि PCRE/Python/JS का ब्याकट्र्याकिङ NFA इञ्जिनले नेस्टेड क्वान्टिफायरमा असफल इनपुट आउँदा $O(2^n)$ बाटो जाँच्दै CPU शतप्रतिशत अड्काउँछन् ।',
        ],
        [
          '२. थम्पसन NFA / RE2 बाट रेखीय $O(n)$ सुरक्षा',
          'Go `regexp` र Google RE2 ले प्रयोग गर्ने **थम्पसन NFA** वा लेजी DFA ले एकैपटक सक्रिय राज्य–समूह (State Set) ट्र्याक गरी आक्रमणकारीको इनपुट जस्तोसुकै भए पनि $O(n)$ रेखीय समयमै मिलान पूरा गरी ReDoS शून्य पार्दछ ।',
        ],
      ],
      conclusion:
        'थम्पसन/RE2 रेखीय इन्जिन र अस्पष्ट नेस्टेड क्वान्टिफायर हटाउनाले API र WAF पूर्ण सुरक्षित रहन्छन् ।',
    },
    rubric: [
      ['Explained Kleene NFA/DFA equivalence vs PCRE $O(2^n)$ backtracking ReDoS hazard.', 'क्लिनी समतुल्यता र ब्याकट्र्याकिङ NFA को $O(2^n)$ ReDoS खतरा स्पष्ट गरिएको ।'],
      ['Detailed Thompson parallel state-set/RE2 lazy-DFA $O(n)$ guarantee.', 'थम्पसन समानान्तर स्टेट–सेट / RE2 को रेखीय $O(n)$ सुरक्षा समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5025',
    subject: 'Formal Languages & Grammars',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Theory of Computation (CFG & PDA)',
    sourcePath: NTC_PDF,
    en: {
      title: 'Context-Free Grammars (CFG), Ambiguity Elimination & Pushdown Automata (PDA) Limits',
      question:
        'Why can regular expressions never parse nested JSON or telecom ASN.1 protocol schemas cleanly—and how do Context-Free Grammars (CFGs), ambiguity disambiguation, and Chomsky Normal Form (CNF) enable deterministic Pushdown Automata (DPDA) parsing?',
      introduction:
        'Balanced parentheses and recursive protocol nesting sit strictly outside Finite Automata—requiring stack memory inside Pushdown Automata.',
      sections: [
        [
          '1. Chomsky Hierarchy & Why Stack Memory Matters',
          'By the Pumping Lemma for Regular Languages, DFAs cannot count unbounded balanced nesting ($\\{a^n b^n\\}$ / JSON brackets). **Context-Free Grammars** ($G=(V,\\Sigma,R,S)$) paired with a stack-equipped **PDA** parse arbitrary recursive structures cleanly—yet note non-deterministic PDAs are strictly stronger than deterministic DPDAs (and context-sensitive checks like "declare before use" require compiler symbol tables outside pure CFGs).',
        ],
        [
          '2. Eliminating Ambiguity & Chomsky Normal Form (CNF)',
          'Ambiguous grammars (like "dangling-else" or precedence-free $E \\to E+E \\mid E*E$) yield multiple parse trees; compilers enforce strict associativity/precedence rules in CFG productions before transforming grammars into **CNF** ($A \\to BC \\mid a$) for $O(n^3)$ CYK parsing or deterministic LL/LR tables.',
        ],
      ],
      conclusion:
        'Unambiguous CFGs plus stack-based deterministic parsing handle nested configs and ASN.1 telecom schemas reliably.',
    },
    ne: {
      title: 'कन्टेक्स्ट–फ्री ग्रामर (CFG), अस्पष्टता निवारण र पुसडाउन अटोमेटा (PDA) को सीमा',
      question:
        'रेगुलर एक्सप्रेशनले नेस्टेड JSON वा ASN.1 प्रोटोकल स्किमा किन पार्स गर्न सक्दैन? CFG, ग्रामर अस्पष्टता (Ambiguity) हटाउने उपाय, चम्स्की नर्मल फर्म (CNF) र PDA को स्ट्याक क्षमता व्याख्या गर्नुहोस् ।',
      introduction:
        'असीमित नेस्टेड कोष्ठक र पुनरावृत्त संरचना गन्न फाइनाइट अटोमेटाले नसक्ने हुँदा स्ट्याक–युक्त पुसडाउन अटोमेटा र CFG चाहिन्छ ।',
      sections: [
        [
          '१. चम्स्की पदानुक्रम र PDA स्ट्याकको आवश्यकता',
          'पम्पिङ लेमाअनुसार DFA ले नेस्टेड सन्तुलन ($\\{a^n b^n\\}$) जाँच्न नसक्ने हुँदा **CFG** र स्ट्याक भएको **PDA** चाहिन्छ; तथापि घोषणा–पूर्व–प्रयोगजस्ता कन्टेक्स्ट–सेन्सिभ जाँचका लागि कम्पाइलर सिम्बल तालिका आवश्यक पर्दछ ।',
        ],
        [
          '२. ग्रामर अस्पष्टता (Ambiguity) निवारण र CNF',
          'Dangling-else वा अपरेटर प्राथमिकताविहीन नियमले बहु–पार्स रूख बनाउने हुँदा स्पष्ट प्राथमिकता तह थपी ग्रामर निस्सन्दिग्ध बनाइन्छ; CYK पार्सिङका लागि **CNF** ($A \\to BC \\mid a$) मा रूपान्तरण गरिन्छ ।',
        ],
      ],
      conclusion:
        'अस्पष्टता–रहित CFG र स्ट्याक–आधारित पार्सिङले JSON, कन्फिगरेसन र ASN.1 प्रोटोकल डिकोडिङ त्रुटिरहित बनाउँछ ।',
    },
    rubric: [
      ['Applied Pumping Lemma nesting limits vs stack-based PDA/CFG plus context-sensitive symbol tables.', 'पम्पिङ लेमा सीमा, PDA स्ट्याक र सिम्बल तालिका आवश्यकता स्पष्ट गरिएको ।'],
      ['Demonstrated precedence/dangling-else disambiguation and CNF rules.', 'अपरेटर प्राथमिकता/अस्पष्टता निवारण र CNF नियम समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5026',
    subject: 'Compiler Design — Parsing',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Compiler Construction',
    sourcePath: NTC_PDF,
    en: {
      title: 'Top-Down `LL(k)` Recursive Descent vs Bottom-Up `LR(1)`/`LALR(1)` Shift-Reduce Parsers',
      question:
        'Compare Top-Down `LL(1)`/`LL(k)` parsers against Bottom-Up `LR(1)`/`LALR(1)` shift-reduce parsers—explaining left-recursion elimination, First/Follow sets, and Shift-Reduce vs Reduce-Reduce conflicts.',
      introduction:
        'Understanding parser trade-offs explains why Rust/Go hand-craft `LL(k)` recursive-descent parsers while Yacc/Bison generate `LALR(1)` tables.',
      sections: [
        [
          '1. Top-Down `LL(k)` Mechanics & Left-Recursion Removal',
          '`LL` scans **L**eft-to-right producing **L**eftmost derivations from the start symbol using **FIRST** and **FOLLOW** lookahead sets; immediate left recursion ($A \\to A\\alpha \\mid \\beta$) causes infinite descent and must be rewritten ($A \\to \\beta A\', A\' \\to \\alpha A\' \\mid \\varepsilon$) plus left-factored—rewarding engineers with ultra-readable recursive-descent code and crisp human syntax-error diagnostics.',
        ],
        [
          '2. Bottom-Up `LR(1)`/`LALR(1)` Power & Conflicts',
          '`LR` handles a strictly larger language class (including natural left recursion) via DFA shift-reduce item sets—merging lookahead-compatible `LR(1)` states into compact `LALR(1)` tables; ambiguity surfaces as **Shift-Reduce** (e.g., dangling `else`, typically resolved by preferring Shift) or **Reduce-Reduce** conflicts.',
        ],
      ],
      conclusion:
        '`LL(k)` dominates modern compiler error UX via clean hand-written descent, while `LALR(1)` powers concise declarative DSL grammar generators.',
    },
    ne: {
      title: 'टप–डाउन `LL(k)` र बटम–अप `LR(1)`/`LALR(1)` पार्सर: लेफ्ट–रिकर्सन र कन्फ्लिक्ट तुलना',
      question:
        'टप–डाउन `LL(1)`/`LL(k)` र बटम–अप `LR(1)`/`LALR(1)` सिफ्ट–रिड्युस पार्सरबीच तुलना गर्दै लेफ्ट–रिकर्सन हटाउने तरिका, FIRST/FOLLOW सेट र Shift-Reduce / Reduce-Reduce द्वन्द्व व्याख्या गर्नुहोस् ।',
      introduction:
        'आधुनिक कम्पाइलरले स्पष्ट त्रुटि सन्देशका लागि हातले लेखिने `LL(k)` र ग्रामर जेनेरेटरले संक्षिप्तताका लागि `LALR(1)` तालिका रोज्दछन् ।',
      sections: [
        [
          '१. टप–डाउन `LL(k)` र लेफ्ट–रिकर्सन निवारण',
          '`LL` ले स्टार्ट सिम्बलबाट तल **FIRST** र **FOLLOW** सेट हेर्दै Leftmost derivation गर्दछ; अनन्त लुप रोक्न लेफ्ट–रिकर्सन ($A \\to A\\alpha \\mid \\beta$) हटाई लेफ्ट–फ्याक्टरिङ गरिन्छ, जसले पढ्न र त्रुटि देखाउन सजिलो कोड दिन्छ ।',
        ],
        [
          '२. बटम–अप `LR(1)`/`LALR(1)` शक्ति र द्वन्द्व',
          '`LR` ले लेफ्ट–रिकर्सनसहित ठुलो भाषा वर्ग समेटी स्टेट–मिलाएर सानो `LALR(1)` तालिका बनाउँछ; ग्रामर अस्पष्टतामा **Shift-Reduce** (जस्तै dangling `else`) र गम्भीर **Reduce-Reduce** द्वन्द्व देखिन्छन् ।',
        ],
      ],
      conclusion:
        'सहज त्रुटि निदानका लागि `LL(k)` र स्वतः तालिका निर्माणका लागि `LALR(1)` आ–आफ्नो क्षेत्रमा उत्कृष्ट छन् ।',
    },
    rubric: [
      ['Explained FIRST/FOLLOW + left-recursion removal in LL(k) vs shift-reduce LR/LALR(1).', 'LL(k) मा FIRST/FOLLOW र लेफ्ट–रिकर्सन हटाउने तथा LR/LALR(1) तालिका स्पष्ट गरिएको ।'],
      ['Diagnosed Shift-Reduce vs Reduce-Reduce conflicts and error-reporting ergonomics.', 'Shift-Reduce र Reduce-Reduce द्वन्द्व तथा त्रुटि सन्देश सहजता समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5027',
    subject: 'Compiler Optimization & Backends',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Intermediate Representation & Register Allocation',
    sourcePath: NTC_PDF,
    en: {
      title: 'Compiler SSA Form, $\\phi$-Nodes & Graph-Coloring Register Allocation (Chaitin’s Algorithm)',
      question:
        'Why do LLVM, GCC, and JIT engines convert code into **Static Single Assignment (SSA)** IR—explaining Dominance Frontiers for $\\phi$-node placement and how Chaitin’s Graph Coloring allocates finite CPU registers?',
      introduction:
        'SSA transforms messy imperative variable mutations into clean explicit dataflow graphs that unlock dozens of machine optimizations effortlessly.',
      sections: [
        [
          '1. SSA Construction & Dominance Frontiers',
          'In **SSA**, every variable is assigned syntactically *once* (`x1`, `x2`), turning use-def chains trivial so Sparse Conditional Constant Propagation and Dead Code Elimination run in linear passes; where control paths merge (`if/else`), a **$\phi$-node** (`x3 = phi(x1, x2)`) is inserted strictly at the **Dominance Frontier** of defining blocks.',
        ],
        [
          '2. Chaitin’s Graph Coloring & Spill Costs',
          'Liveness analysis builds an **Interference Graph** connecting variables alive simultaneously; Chaitin’s heuristic attempts $K$-coloring ($K$ = physical registers) via Kempe simplification (pushing degree-$<K$ nodes onto a stack) and spills lowest-cost/highest-degree temporaries cleanly to stack RAM when registers saturate.',
        ],
      ],
      conclusion:
        'SSA $\\phi$-graphs simplify middle-end optimization while interference graph coloring packs hot temporaries densely into CPU registers.',
    },
    ne: {
      title: 'कम्पाइलर SSA रूप, $\\phi$-नोड र ग्राफ–कलरिङ रजिस्टर आवन्टन (Chaitin विधि)',
      question:
        'LLVM र GCC ले कोडलाई किन **Static Single Assignment (SSA)** मा रूपान्तरण गर्दछन्? $\\phi$-नोड राख्ने डोमिनेन्स फ्रन्टियर र Chaitin को ग्राफ–कलरिङ रजिस्टर आवन्टन व्याख्या गर्नुहोस् ।',
      introduction:
        'साधारण प्रोग्राममा एउटै चर पटक–पटक बदलिने हुँदा अप्टिमाइजेसन जटिल हुन्छ; SSA ले डेटा–प्रवाहलाई स्पष्ट ग्राफमा रूपान्तरण गर्दछ ।',
      sections: [
        [
          '१. SSA निर्माण र $\\phi$-नोडका लागि डोमिनेन्स फ्रन्टियर',
          '**SSA** मा प्रत्येक रिएबल एकपटक मात्र असाइन (`x1`, `x2`) हुने हुँदा कन्स्ट्यान्ट प्रोपागेसन र डेड–कोड हटाउन सरल हुन्छ; शाखा मिल्ने बिन्दुमा मान छान्न परिभाषा ब्लकको **डोमिनेन्स फ्रन्टियर** मा $\\phi$-नोड राखिन्छ ।',
        ],
        [
          '२. Chaitin को ग्राफ–कलरिङ र स्पिल व्यवस्थापन',
          'लाइभनेस विश्लेषणबाट एकैचोटि जीवित रिएबलबीच **इन्टरफेरेन्स ग्राफ** बनाई $K$ भौतिक रजिस्टरले रङ लगाइन्छ; रङ नपुगेमा कम आवृत्तिको मान स्ट्याक मेमोरीमा ‘स्पिल’ गरिन्छ ।',
        ],
      ],
      conclusion:
        'SSA ले मध्य–तह अप्टिमाइजेसन सहज बनाउँछ भने ग्राफ–कलरिङले सीमित CPU रजिस्टरको अधिकतम उपयोग गर्दछ ।',
    },
    rubric: [
      ['Explained single-assignment use-def clarity and Dominance Frontier $\\phi$-placement.', 'SSA एकल असाइनमेन्ट र डोमिनेन्स फ्रन्टियरमा $\\phi$-नोड प्रयोग स्पष्ट गरिएको ।'],
      ['Outlined Interference Graph $K$-coloring and frequency-weighted register spilling.', 'इन्टरफेरेन्स ग्राफ $K$-कलरिङ र स्ट्याक स्पिलिङ विधि समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5028',
    subject: 'Managed Runtimes & Memory',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Memory Management & Runtime Engineering',
    sourcePath: NTC_PDF,
    en: {
      title: 'Garbage Collection Engineering: Generational Copying vs Concurrent Low-Pause ZGC/Shenandoah',
      question:
        'Java, Go, and .NET power high-throughput billing and API microservices—yet classic "Stop-the-World" GC pauses trigger cascading microservice timeouts. Compare generational mark-sweep/copying against concurrent colored-pointer collectors like ZGC.',
      introduction:
        'Modern sub-millisecond collectors decouple pause duration from multi-gigabyte heap size via concurrent tri-color marking and relocation.',
      sections: [
        [
          '1. Weak Generational Hypothesis & Classic Pauses',
          'Because most objects die young (HTTP request DTOs), **Generational Collectors** copy survivors out of Eden into Tenured space rapidly—yet full Old-Generation mark-compact pauses scale painfully with heap gigabytes, tripping RPC circuit breakers.',
        ],
        [
          '2. Concurrent Tri-Color Marking & ZGC Colored Load Barriers',
          '**ZGC / Shenandoah** perform marking and heap compaction *concurrently* alongside running application threads using **Colored Pointers / Load Barriers** (self-healing stale object references on read) and **Brooks Forwarding Pointers**—capping GC pauses strictly under **1 millisecond** even across terabyte heaps.',
        ],
      ],
      conclusion:
        'Load-barrier concurrent collectors eliminate GC timeout storms in massive memory-intensive enterprise microservices.',
    },
    ne: {
      title: 'गार्बेज कलेक्सन (GC) इन्जिनियरिङ: जेनेरेसनल कपिङ बनाम न्यून–पज समवर्ती ZGC/Shenandoah',
      question:
        'Java/Go माइक्रोसर्भिसमा पुरानो Stop-the-World GC पजले नेटवर्क टाइमआउट निम्त्याउँछ । जेनेरेसनल GC र उप–मिलिसेकेन्ड पज दिने ZGC/Shenandoah को रङ्गिन–पोइन्टर लोड ब्यारियर प्रविधि व्याख्या गर्नुहोस् ।',
      introduction:
        'ठुलो हिप मेमोरी हुँदासमेत सेवा नरोकिने समवर्ती गार्बेज कलेक्सन आधुनिक टेलिकम ब्याकएन्डको आधार हो ।',
      sections: [
        [
          '१. कमजोर जेनेरेसनल परिकल्पना र परम्परागत पज',
          'अधिकांश वस्तु छिट्टै मर्ने हुँदा यङ–जेनेरेसन कपिङ छिटो चल्दछ, तर ओल्ड–जेनेरेसन एकमुष्ट सफा गर्दा हिपको आकारसँगै लामो पज आएर RPC टाइमआउट निम्तिन्छ ।',
        ],
        [
          '२. समवर्ती त्रि–रङ्ग मार्किङ र ZGC लोड ब्यारियर',
          '**ZGC/Shenandoah** ले अनुप्रयोग थ्रेड सँगसँगै हिप सार्न **रङ्गिन पोइन्टर र लोड ब्यारियर** (पढ्दा नै पुरानो ठेगाना स्व–सच्याउने) प्रयोग गरी टेराबाइट हिपमा समेत पज समय **१ मिलिसेकेन्डमुनि** सीमित राख्दछ ।',
        ],
      ],
      conclusion:
        'लोड–ब्यारियरमा आधारित समवर्ती ZGC ले ठुला माइक्रोसर्भिसमा GC टाइमआउटको समस्या समाप्त पार्दछ ।',
    },
    rubric: [
      ['Explained Generational Eden copying vs Old-Gen STW heap-scaling timeout pauses.', 'जेनेरेसनल परिकल्पना र ओल्ड–जेन STW टाइमआउट समस्या स्पष्ट गरिएको ।'],
      ['Detailed concurrent tri-color marking plus ZGC colored pointers / load barriers (<1ms).', 'समवर्ती मार्किङ र ZGC लोड ब्यारियर (<१ ms) प्रविधि समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5029',
    subject: 'Embedded Systems Reliability',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Embedded Controllers & Hardware Interfacing',
    sourcePath: NTC_PDF,
    en: {
      title: 'Embedded Firmware Reliability on Remote Mountain Repeaters: Interrupt Latency, DMA Coherency & Watchdogs',
      question:
        'Telecom microwave repeaters atop remote 4,000m Nepalese ridges cannot rely on manual power-button reboots. Explain best practices for deterministic Interrupt Service Routines (ISRs), DMA cache coherency, and hardware Watchdog Timers (WDT).',
      introduction:
        'Remote hilltop firmware must recover autonomously from cosmic-ray bit flips, RF lockups, and deadlocked tasks without human climbs.',
      sections: [
        [
          '1. Deterministic ISR Hygiene & DMA Cache Coherency',
          'Keep ISRs ultra-short (flagging events or pushing into RTOS deferred work queues—never running `printf`, floating-point, or blocking mutexes inside ISRs); flush/invalidate D-Cache cleanly around DMA TX/RX descriptor rings (`SCB_CleanInvalidateDCache`) or map descriptors in non-cacheable SRAM so CPUs never read stale cached RF packets.',
        ],
        [
          '2. Multi-Stage Watchdogs & A/B Failsafe Bootloaders',
          'Deploy an independent external hardware **Windowed Watchdog Timer (WDT)** that resets the MCU *only* if every supervisor task checks in healthy (never petting WDT blindly inside a timer ISR), paired with dual-bank A/B firmware partitions enabling automatic rollback after OTA failures.',
        ],
      ],
      conclusion:
        'Deferred ISRs, cache-coherent DMA rings, task-monitored hardware watchdogs, and A/B OTA rollback keep high-altitude repeaters self-healing.',
    },
    ne: {
      title: 'उच्च हिमाली रिपिटरमा एम्बेडेड फर्मवेयर विश्वसनीयता: ISR, DMA कोहेरेन्सी र वाचडग टाइमर',
      question:
        '४,००० मिटर उचाइका मानवरहित माइक्रोवेभ रिपिटरमा मानवीय रिबुट सम्भव हुँदैन । सटीक इन्टरप्ट (ISR), DMA क्यास कोहेरेन्सी र हार्डवेयर वाचडग टाइमर (WDT) डिजाइनका उत्तम अभ्यास लेख्नुहोस् ।',
      introduction:
        'विकट हिमाली टावरको फर्मवेयर कुनै सफ्टवेयर ह्याङ वा रिमोट अपडेट त्रुटिबाट स्वतः बौरिन सक्ने गरी निर्माण गरिनुपर्दछ ।',
      sections: [
        [
          '१. संक्षिप्त ISR अनुशासन र DMA क्यास कोहेरेन्सी',
          'ISR भित्रै `printf` वा ब्लकिङ कार्य नराखी केवल फ्ल्याग/क्युमा पठाउने; DMA बफरमा CPU ले पुरानो क्यास डेटा नपढोस् भनी D-Cache फ्ल्यास/इन्भ्यालिडेट गर्ने वा नन–क्यासेबल SRAM प्रयोग गरिनुपर्दछ ।',
        ],
        [
          '२. हार्डवेयर वाचडग (WDT) र A/B फेलसेफ ओटीए बुटलोडर',
          'अन्धाधुन्ध टाइमर ISR भित्र होइन सबै मुख्य कार्य स्वस्थ रहेको पुष्टि भए मात्र रिसेट टार्ने **हार्डवेयर वाचडग (WDT)** तथा रिमोट अपडेट बिग्रिए स्वचालित अघिल्लो संस्करणमा फर्कने डुअल–ब्याङ्क A/B बुटलोडर राखिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'डिफर्ड ISR, कोहेरेन्ट DMA, कार्य–आधारित वाचडग र A/B रोलब्याकले दुर्गम रिपिटरलाई स्व–सञ्चालित राख्दछन् ।',
    },
    rubric: [
      ['Required ultra-short deferred ISRs and D-Cache clean/invalidate around DMA buffers.', 'संक्षिप्त डिफर्ड ISR र DMA क्यास कोहेरेन्सी व्यवस्थापन स्पष्ट गरिएको ।'],
      ['Warned against blind-ISR WDT petting and mandated A/B rollback partitions.', 'कार्य–प्रमाणित वाचडग र A/B बुटलोडर रोलब्याक सुरक्षा समेटिएको ।'],
    ],
  }),
];
