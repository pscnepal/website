import { ntcWQ } from './writtenFactory';
import type { WrittenQuestion } from './types';

const NTC_PDF =
  'https://psc.gov.np/site_uploads/course/20231110070338654dd5cad73731.pdf';
const ETA_PDF =
  'https://giwmscdnone.gov.np/media/pdf_upload/15.%20%E0%A4%B5%E0%A4%BF%E0%A4%A6%E0%A5%8D%E0%A4%AF%E0%A5%81%E0%A4%A4%E0%A5%80%E0%A4%AF%20(%E0%A4%87%E0%A4%B2%E0%A5%87%E0%A4%95%E0%A5%8D%E0%A4%9F%E0%A5%8D%E0%A4%B0%E0%A5%8B%E0%A4%A8%E0%A4%BF%E0%A4%95)%20%E0%A4%95%E0%A4%BE%E0%A4%B0%E0%A5%8B%E0%A4%AC%E0%A4%BE%E0%A4%B0%20%E0%A4%90%E0%A4%A8%2C%20%E0%A5%A8%E0%A5%A6%E0%A5%AC%E0%A5%A9_jkxllj0.pdf';

export const NTC_BATCH_D_QUESTIONS: WrittenQuestion[] = [
  ntcWQ({
    id: 'PSC-WR-5086',
    subject: 'Server Memory Architecture & Hardware Security',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Computer Architecture & Telco Hardware',
    sourcePath: NTC_PDF,
    en: {
      title: 'DDR5 On-Die ECC vs Sideband ECC, Rowhammer Mitigations (TRR/PRR) & CXL Memory Pooling',
      question:
        'Modern carrier servers handling high-throughput packet inspection and AI billing models face both silent DRAM bit-flips and severe memory stranding across racks. Differentiate DDR5 ECC layers, Rowhammer defenses, and Compute Express Link (CXL) memory pooling.',
      introduction:
        'Memory reliability, physical disturbance isolation, and elastic capacity sharing define total cost of ownership (TCO) in modern telco clouds.',
      sections: [
        [
          '1. DDR5 On-Die ECC, Sideband ECC & Rowhammer Defense',
          '**On-Die ECC** corrects single-bit internal cell leaks caused by sub-15nm density scaling inside the DRAM chip itself, whereas **Channel/Sideband ECC (SECDED)** adds dedicated bus check-bits enabling the CPU memory controller to detect channel transmission corruption and report Machine Check Exceptions (MCE). To defeat **Rowhammer** charge leakage across adjacent wordlines, controllers combine **Target Row Refresh (TRR)** and **Per-Row Activation Counting (PRAC)** refreshing neighbor rows proactively before bit-flips permit privilege escalation.',
        ],
        [
          '2. CXL Type-3 Memory Expansion & Stranded-RAM Reduction',
          '**CXL (over PCIe Gen5/6)** enables cache-coherent **Type-3 memory pooling** across compute blades—allowing RAM-hungry in-memory telecom subscriber caches or LLM KV-caches to dynamically borrow pooled DDR5 tiers with sub-microsecond load/store semantics rather than over-provisioning expensive DIMMs per host.',
        ],
      ],
      conclusion:
        'Layered ECC, PRAC Rowhammer hardware counters, and coherent CXL memory pooling deliver carrier-grade integrity and elastic RAM utilization.',
    },
    ne: {
      title: 'DDR5 अन–डाइ र साइडब्यान्ड ECC, रोह्यामर (Rowhammer) सुरक्षा तथा CXL मेमोरी पुलिङ',
      question:
        'उच्च गतिको टेलिकम सर्भर र AI बिलिङ प्रणालीमा मेमोरी बिट–फ्लिप र र्‍याम खेर जाने समस्या देखिन्छ । DDR5 ECC का तह, Rowhammer प्रतिरक्षा र CXL मेमोरी पुलिङ स्पष्ट पार्नुहोस् ।',
      introduction:
        'आधुनिक टेलिकम डाटा सेन्टरमा हार्डवेयर मेमोरी विश्वसनीयता र स्रोत उपयोगिताका लागि तहगत ECC र CXL प्रविधि महत्त्वपूर्ण छन् ।',
      sections: [
        [
          '१. अन–डाइ ECC, साइडब्यान्ड ECC र Rowhammer नियन्त्रण',
          '**On-Die ECC** ले सानो न्यानोमिटर DRAM चिपभित्रकै आन्तरिक त्रुटि सच्याउँछ भने **Sideband ECC** ले मेमोरी बसमा हुने डेटा गडबडी पत्ता लगाई सच्याउँछ र OS लाई अलर्ट दिन्छ । **Rowhammer** आक्रमण रोक्न Target Row Refresh (TRR) र **PRAC** काउन्टरले छिमेकी पङ्क्तिहरूलाई बिट पल्टिनुअघि नै रिफ्रेस गर्दछन् ।',
        ],
        [
          '२. CXL Type-3 मेमोरी पुलिङ र लागत बचत',
          'PCIe माथि चल्ने **CXL प्रोटोकल** ले धेरै सर्भरहरूबीच साझा **मेमोरी पुल (Memory Pool)** बनाई इन–मेमोरी सब्स्क्राइबर डाटाबेसलाई आवश्यक पर्दा अतिरिक्त RAM सेयर गर्न सघाउँछ ।',
        ],
      ],
      conclusion:
        'तहगत ECC, PRAC र CXL पुलिङले टेलिकम सर्भरमा उच्च विश्वसनीयता र मितव्ययी मेमोरी व्यवस्थापन सुनिश्चित गर्दछ ।',
    },
    rubric: [
      ['Distinguished DDR5 On-Die ECC from channel Sideband ECC and explained TRR/PRAC Rowhammer.', 'अन–डाइ र साइडब्यान्ड ECC बीचको भेद तथा TRR/PRAC रोह्यामर सुरक्षा स्पष्ट पारिएको ।'],
      ['Explained CXL Type-3 cache-coherent memory pooling reducing stranded server RAM.', 'CXL Type-3 कोहेरन्ट मेमोरी पुलिङले र्‍याम बचत गर्ने विधि लेखिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5087',
    subject: 'Linux Systems & Storage Engineering',
    marks: 10,
    sourceTitle: 'NTC Level 7 Syllabus — Operating Systems & Storage I/O',
    sourcePath: NTC_PDF,
    en: {
      title: '`io_uring` Zero-Syscall Async I/O, Direct I/O vs Page Cache & NVMe-oF Over RDMA/TCP',
      question:
        'Legacy POSIX AIO and synchronous `read()/write()` system calls choke high-concurrency CDR collectors and SSD storage arrays under Spectre/Meltdown syscall overhead. Explain how `io_uring`, Direct I/O trade-offs, and NVMe over Fabrics (NVMe-oF) transform telecom storage throughput.',
      introduction:
        'Microsecond NVMe flash and 100GbE NICs expose traditional Linux kernel I/O paths as the dominant latency bottleneck.',
      sections: [
        [
          '1. `io_uring` Dual Ring-Buffer Architecture & SQPOLL Mode',
          'Traditional syscalls incur costly user-to-kernel context switches per packet or block write. Linux **`io_uring`** maps two lockless circular buffers—a **Submission Queue (SQ)** and **Completion Queue (CQ)**—into shared user/kernel virtual memory. Applications batch hundreds of I/O descriptors without syscalls; with **`IORING_SETUP_SQPOLL`**, a dedicated kernel poller drains submissions continuously enabling true **zero-syscall I/O** plus fixed pre-registered DMA buffers.',
        ],
        [
          '2. `O_DIRECT` (Direct I/O) vs Kernel Page Cache Engineering',
          '**Buffered I/O** leverages the Linux Page Cache for read-ahead and write coalescing, ideal for general web/file servers—but risks **double-buffering** and unpredictable dirty-page writeback pauses in carrier databases (PostgreSQL/RocksDB). **`O_DIRECT`** bypasses the OS cache straight between aligned user-space memory and NVMe queues, giving databases deterministic WAL latency and custom eviction control.',
        ],
        [
          '3. NVMe-oF (RDMA RoCEv2 vs NVMe/TCP) Disaggregated Storage',
          'Replacing SCSI/iSCSI serialization overhead, **NVMe over Fabrics (NVMe-oF)** maps massive 64K-queue NVMe parallelism directly over lossless data-center Ethernet (**RoCEv2 RDMA**) for sub-10µs latency or standard **NVMe/TCP** across Spine-Leaf IP fabrics with minimal CPU overhead.',
        ],
        [
          '4. Carrier Application & Linux Tuning Checklist',
          'Apply `io_uring` + `O_DIRECT` for CDR ingestion engines while enforcing strict `seccomp` allowlists on containers and hardware NVMe namespaces across multi-tenant billing clusters.',
        ],
      ],
      conclusion:
        'Lockless `io_uring` submission rings, deterministic `O_DIRECT` buffers, and multi-queue NVMe-oF unlock multi-million-IOPS carrier storage.',
    },
    ne: {
      title: '`io_uring` शून्य–सिस्कल I/O, डाइरेक्ट I/O बनाम पेज क्यास र NVMe-oF (RDMA/TCP) भण्डारण प्रणाली',
      question:
        'उच्च गतिको CDR सङ्कलन र NVMe भण्डारणमा परम्परागत सिस्कल (`read/write`) र बफर I/O सुस्त साबित भइरहेका छन् । `io_uring`, `O_DIRECT` र NVMe-oF ले कसरी उच्च प्रदर्शन दिन्छन् ?',
      introduction:
        'माइक्रोसेकेन्ड गतिको NVMe SSD र १००G नेटवर्कको युगमा लिनक्स कर्नेलको कन्टेक्स्ट स्विच र लक नै मुख्य अवरोध बनेको छ ।',
      sections: [
        [
          '१. `io_uring` साझा रिंग बफर र शून्य–सिस्कल (SQPOLL)',
          '**`io_uring`** ले प्रयोगकर्ता र कर्नेलबीच साझा मेमोरीमा **Submission Queue (SQ)** र **Completion Queue (CQ)** रिंग बफर बनाउँछ । **`SQPOLL`** मोडमा कर्नेल थ्रेडले लगातार क्यू पढ्ने हुँदा बारम्बार सिस्कल कन्टेक्स्ट स्विच नगरी लाखौँ I/O ब्याचमा सम्पन्न हुन्छन् ।',
        ],
        [
          '२. `O_DIRECT` बनाम कर्नेल पेज क्यास छनोट',
          'सामान्य फाइलमा पेज क्यास उपयोगी भए पनि डाटाबेस (RocksDB/Postgres) मा **दोहोरो बफरिङ (Double Buffering)** र अचानक फ्लस पज हुने हुँदा **`O_DIRECT`** ले सिधै युजर बफरबाट NVMe मा निश्चित (Deterministic) लेटेन्सी दिन्छ ।',
        ],
        [
          '३. NVMe-oF (RoCEv2 RDMA र NVMe/TCP) भण्डारण नेटवर्किङ',
          'पुरानो iSCSI प्रोटोकल हटाएर **NVMe-oF** ले ६४ हजार समानान्तर क्यूलाई सिधै नेटवर्क फ्याब्रिक (**RoCEv2 RDMA** वा मानक **NVMe/TCP**) मार्फत विस्तार गरी स्थानीय SSD जत्तिकै गति दिन्छ ।',
        ],
        [
          '४. टेलिकम उपयोग र सुरक्षा (Seccomp)',
          'CDR र रियल–टाइम बिलिङमा `io_uring` प्रयोग गर्दा कन्टेनरमा अनावश्यक सिस्कल कडाइ (`seccomp`) र NVMe नेमस्पेस आइसोलेसन मिलाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        '`io_uring`, `O_DIRECT` र NVMe-oF को संयोजनले आधुनिक टेलिकम डाटाबेसलाई उच्चतम IOPS र न्यूनतम लेटेन्सी प्रदान गर्दछ ।',
    },
    rubric: [
      ['Explained io_uring shared SQ/CQ ring buffers and SQPOLL zero-syscall DMA execution.', 'io_uring को SQ/CQ रिंग र SQPOLL शून्य–सिस्कल कार्यप्रणाली स्पष्ट पारिएको ।'],
      ['Compared Page Cache vs O_DIRECT double-buffering and contrasted RoCEv2 vs NVMe/TCP.', 'पेज क्यास बनाम O_DIRECT र RoCEv2 बनाम NVMe/TCP तुलना गरिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5088',
    subject: 'Distributed Systems & Clocks',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Distributed Systems',
    sourcePath: NTC_PDF,
    en: {
      title: 'Lamport Timestamps, Vector Clocks, Hybrid Logical Clocks (HLC) & Spanner TrueTime',
      question:
        'In multi-datacenter Nepal Telecom billing nodes across Kathmandu and Bhairahawa, NTP clock drift breaks causal ordering of prepaid recharge vs call-deduction events. Contrast Lamport clocks, Vector Clocks, HLC, and TrueTime.',
      introduction:
        'Physical wall-clock time across distributed servers drifts unpredictably under NTP skew; logical and uncertainty-bounded clocks restore causal order.',
      sections: [
        [
          '1. Lamport Clocks vs Vector Clocks (Causality Detection)',
          '**Lamport Timestamps** guarantee that if event $A \\rightarrow B$ (happens-before), then $L(A) < L(B)$—yet cannot detect whether two events are *concurrent* since $L(A) < L(B)$ does not imply causality. **Vector Clocks** maintain an array `[c1..cn]` across $N$ nodes, detecting exact causal precedence vs concurrency ($V(A) \\parallel V(B)$) cleanly (e.g., Dynamo conflict resolution), at $O(N)$ metadata cost.',
        ],
        [
          '2. Hybrid Logical Clocks (HLC) & TrueTime in Multi-DC Databases',
          '**Hybrid Logical Clocks (HLC)** (used in CockroachDB/YugabyteDB) combine coarse NTP physical milliseconds with a monotonic logical counter keeping timestamps close to real time while preserving strict causal monotonicity. Conversely, Google **Spanner TrueTime** uses GPS + atomic clocks guaranteeing tight physical uncertainty `[earliest, latest]` ($\epsilon < 7\\text{ ms}$) and runs **Commit Wait ($2\\epsilon$)** for global external consistency.',
        ],
      ],
      conclusion:
        'HLC balances causal monotonicity with real-time queries over commodity NTP, while GPS/atomic TrueTime bounds global uncertainty directly.',
    },
    ne: {
      title: 'डिस्ट्रिब्युटेड प्रणालीमा लाम्पोर्ट क्लक, भेक्टर क्लक, HLC र Spanner TrueTime समयक्रम',
      question:
        'काठमाडौँ र भैरहवास्थित टेलिकम बिलिङ नोडहरूमा NTP घडी फरक पर्दा रिचार्ज र कल कटौतीको क्रम (Causal Order) बिग्रने जोखिम रहन्छ । विभिन्न समय–क्रम अल्गोरिदम तुलना गर्नुहोस् ।',
      introduction:
        'भौतिक सर्भर घडीहरू NTP ले पूर्ण नमिलेका कारण वितरित डाटाबेसमा घटनाको वास्तविक कारण–कार्य क्रम (Causality) जोगाउन तार्किक घडी आवश्यक हुन्छ ।',
      sections: [
        [
          '१. लाम्पोर्ट टाइमस्ट्याम्प बनाम भेक्टर क्लक',
          '**Lamport Clock** ले $A \\rightarrow B$ भए $L(A) < L(B)$ ग्यारेन्टी गर्छ तर दुई घटना समानान्तर (Concurrent) हुन् कि होइनन् छुट्याउन सक्दैन । **Vector Clock** ले हरेक नोडको काउन्टर एरे राखेर सटीक कारण र समानान्तर द्वन्द्व पत्ता लगाउँछ ।',
        ],
        [
          '२. हाइब्रिड लजिकल क्लक (HLC) र TrueTime',
          'CockroachDB जस्ता प्रणालीले **HLC** प्रयोग गरी NTP को भौतिक समय र तार्किक काउन्टर मिलाएर वास्तविक समयकै नजिक क्रमबद्धता जोगाउँछन् । **Spanner TrueTime** ले GPS र आणविक घडीबाट समय त्रुटि सीमा ($\\epsilon$) तोकी **Commit Wait** द्वारा विश्वव्यापी एकरूपता (External Consistency) दिन्छ ।',
        ],
      ],
      conclusion:
        'सामान्य नेटवर्कमा HLC र कडा ग्लोबल अर्डरका लागि TrueTime आधुनिक वितरित बिलिङको मेरुदण्ड हुन् ।',
    },
    rubric: [
      ['Showed Lamport one-way implication limit vs Vector Clock concurrency detection.', 'लाम्पोर्ट क्लकको सीमा र भेक्टर क्लकले समानान्तर घटना पहिचान गर्ने क्षमता व्याख्या गरिएको ।'],
      ['Contrasted HLC commodity-NTP causality with TrueTime GPS/atomic Commit Wait.', 'HLC र TrueTime को Commit Wait कार्यप्रणाली तुलना गरिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5089',
    subject: 'Distributed Consistency & Replication',
    marks: 10,
    sourceTitle: 'NTC Level 7 Syllabus — Distributed Computing',
    sourcePath: NTC_PDF,
    en: {
      title: 'Linearizability vs Sequential vs Causal+ Consistency & Conflict-Free Replicated Data Types (CRDTs)',
      question:
        'Telecom platforms juggle strict monetary balances alongside geo-distributed subscriber profile preferences and shopping carts. Contrast consistency models along the latency–availability trade-off and show how CRDTs guarantee Strong Eventual Consistency.',
      introduction:
        'Under network partitions (CAP/PACELC), choosing the weakest consistency model that safely meets business invariants maximizes uptime and speed.',
      sections: [
        [
          '1. Strict Hierarchy: Linearizability vs Sequential vs Causal+ Consistency',
          '**Linearizability** (external consistency) ensures every read observes the latest globally completed write in real wall-clock order—mandated for **prepaid wallet balances** despite cross-DC consensus RTT latency. **Sequential Consistency** preserves a single total order agreed by all processes matching each thread’s program order without strict real-time bounds. **Causal+ Consistency** tracks causally linked operations (*post followed by reply*) while permitting concurrent updates to execute locally at sub-millisecond speed.',
        ],
        [
          '2. CAP & PACELC Trade-Offs in Carrier Architecture',
          'Per **PACELC**, even without partitions (*Else*), systems trade **Latency vs Consistency**—routing financial balances to CP/Linearizable Raft groups while serving read-heavy subscriber metadata from local AP replicas.',
        ],
        [
          '3. Mathematical Foundations of CRDTs (Strong Eventual Consistency)',
          '**Conflict-Free Replicated Data Types (CRDTs)** eliminate distributed locks by modeling state transitions over a **Bounded Join-Semilattice** whose merge operation (`⊔`) is **Commutative, Associative, and Idempotent**. Any replicas receiving updates in arbitrary order or duplicated packets converge deterministically with zero conflicts.',
        ],
        [
          '4. Practical CRDT Structures: PN-Counter, LWW-Register & OR-Set',
          'Use **PN-Counters** (two G-Counters tracking increments/decrements per node) for distributed SMS quota counters, and **Observed-Remove Sets (OR-Set)** with unique causal tags per addition to handle add/remove toggles cleanly across disconnected edge towers.',
        ],
      ],
      conclusion:
        'Reserving Linearizability for monetary balances while applying Causal+ models and Join-Semilattice CRDTs for edge state maximizes carrier resilience.',
    },
    ne: {
      title: 'लिनियराइजेबिलिटी, सिक्वेन्सियल र कजल+ एकरूपता तथा द्वन्द्वरहित CRDT डाटा संरचना',
      question:
        'टेलिकम प्रणालीमा ब्यालेन्स कटौतीमा कडा शुद्धता र क्षेत्रीय प्रोफाइल वा काउन्टरमा तीव्र उपलब्धता दुवै चाहिन्छ । वितरित कन्सिस्टेन्सी मोडेल र CRDT ले कसरी द्वन्द्वरहित एकरूपता दिन्छन् ?',
      introduction:
        'CAP र PACELC सिद्धान्तअनुसार व्यवसायको जोखिम हेरी सही कन्सिस्टेन्सी तह छान्दा मात्र गति र विश्वसनीयता सन्तुलन हुन्छ ।',
      sections: [
        [
          '१. लिनियराइजेबिलिटी, सिक्वेन्सियल र कजल+ एकरूपता भेद',
          '**Linearizability** ले वास्तविक समयअनुसार सबैभन्दा पछिल्लो लेखाइ देखाउँछ (प्रिपेड ब्यालेन्समा अनिवार्य) । **Sequential Consistency** मा वास्तविक समय नबाँधी एउटै साझा क्रम राखिन्छ भने **Causal+ Consistency** ले कारण–कार्य क्रममात्र जोगाएर स्थानीय उच्च गति दिन्छ ।',
        ],
        [
          '२. टेलिकममा PACELC सन्तुलन',
          'नेटवर्क नटुटेको सामान्य अवस्थामा पनि **PACELC** ले लेटेन्सी र एकरूपताबीच छनोट गराउँछ—वित्तीय लेनदेनलाई CP नोड र क्याटलग/सेसनलाई छिटो स्थानीय रेप्लिकामा राखिन्छ ।',
        ],
        [
          '३. CRDT को गणितीय आधार (Join-Semilattice)',
          '**CRDT** मा मर्ज अपरेसन **क्रमविनिमेय (Commutative), साहचर्य (Associative) र आइडेम्पोटेन्ट (Idempotent)** हुने हुँदा प्याकेट ढिलो वा दोहोरिएर आए पनि सबै नोड स्वतः एउटै अन्तिम अवस्थामा पुग्दछन् ।',
        ],
        [
          '४. व्यावहारिक CRDT: PN-Counter र OR-Set',
          'वितरित एसएमएस कोटाका लागि **PN-Counter** (वृद्धि र घट्ने अलग G-Counter) र ट्यागमा आधारित **OR-Set** प्रयोग गरिन्छ ।',
        ],
      ],
      conclusion:
        'वित्तीय कारोबारमा Linearizability र एज काउन्टरमा CRDT प्रयोग गर्नु नै उच्च–उपलब्धता भएको टेलिकम डिजाइन हो ।',
    },
    rubric: [
      ['Clearly distinguished Linearizable, Sequential, and Causal+ guarantees under PACELC.', 'Linearizable, Sequential र Causal+ एकरूपता र PACELC भेद स्पष्ट पारिएको ।'],
      ['Explained Join-Semilattice CRDT merge properties plus PN-Counter and OR-Set usage.', 'CRDT को Semilattice मर्ज गुण तथा PN-Counter/OR-Set प्रयोग लेखिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5090',
    subject: 'Graph Algorithms & Network Optimization',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Algorithms & Data Structures',
    sourcePath: NTC_PDF,
    en: {
      title: 'Dinic’s & Push-Relabel Max-Flow vs Min-Cost Max-Flow in Carrier Traffic Engineering',
      question:
        'A carrier MPLS network controller must maximize simultaneous optical fiber flow from Pokhara to Biratnagar while minimizing total link latency and congestion tariffs. Compare Dinic’s, Push-Relabel, and Min-Cost Max-Flow algorithms.',
      introduction:
        'Going beyond simple shortest paths, network flow algorithms optimize multi-path bandwidth saturation and transmission cost jointly across backbone topologies.',
      sections: [
        [
          '1. Max-Flow Engines: Dinic’s Level Graphs vs Push-Relabel',
          'Unlike naive Ford-Fulkerson ($O(E \\cdot F^*)$) or Edmonds-Karp ($O(VE^2)$), **Dinic’s Algorithm** builds a BFS **Level Graph** and saturates a **Blocking Flow** via DFS with current-arc optimization in **$O(V^2 E)$** (and **$O(E\\sqrt{V})$** on unit-capacity links). **Push-Relabel** operates locally via excess preflow and height labels without global BFS sweeps, reaching **$O(V^3)$** (or $O(V^2\\sqrt{E})$ highest-label), excelling on dense parallel architectures.',
        ],
        [
          '2. Min-Cost Max-Flow (Successive Shortest Path + Johnson Potentials)',
          'To maximize Mbps throughput at minimum fiber lease/latency cost, **Min-Cost Max-Flow (MCMF)** runs **Successive Shortest Paths** on the residual graph—converting negative reverse-edge costs into non-negative weights via **Johnson vertex potentials** so fast Dijkstra ($O(F \\cdot E \\log V)$) or Cycle-Canceling scales cleanly inside SDN controllers.',
        ],
      ],
      conclusion:
        'Dinic’s blocking flows maximize raw capacity quickly, whereas Johnson-potential MCMF optimizes cost-aware MPLS traffic engineering.',
    },
    ne: {
      title: 'टेलिकम ट्राफिक इन्जिनियरिङमा Dinic र Push-Relabel Max-Flow बनाम Min-Cost Max-Flow',
      question:
        'नेपाल टेलिकमको MPLS नेटवर्कमा अधिकतम ब्यान्डविथ पठाउँदै लिङ्क लेटेन्सी र भाडा लागत समेत घटाउन आवश्यक छ । Dinic, Push-Relabel र Min-Cost Max-Flow अल्गोरिदम तुलना गर्नुहोस् ।',
      introduction:
        'एकल छोटो बाटोभन्दा अगाडि बढेर ब्याकबोन क्षमता र लागत सन्तुलन गर्न नेटवर्क फ्लो अल्गोरिदम प्रयोग गरिन्छ ।',
      sections: [
        [
          '१. Dinic को लेभल ग्राफ बनाम Push-Relabel',
          '**Dinic अल्गोरिदम** ले BFS बाट Level Graph बनाई DFS द्वारा Blocking Flow पठाउँदै $O(V^2 E)$ मा (एकाइ क्षमतामा $O(E\\sqrt{V})$) काम गर्छ । **Push-Relabel** ले स्थानीय उचाइ लेबल र अतिरिक्त प्रवाह (Preflow) चलाएर घना ग्राफमा समानान्तर गति दिन्छ ।',
        ],
        [
          '२. न्यूनतम लागत अधिकतम प्रवाह (Min-Cost Max-Flow)',
          'ब्यान्डविथसँगै लेटेन्सी/लागत घटाउन **MCMF** मा रेसिड्युअल ग्राफको ऋणात्मक लागतलाई **Johnson Potentials** बाट धनात्मक बनाई लगातार छिटो Dijkstra चलाइन्छ ।',
        ],
      ],
      conclusion:
        'क्षमताका लागि Dinic र लागत–सचेत MPLS रुटिङका लागि Johnson–आधारित MCMF सर्वोत्तम छनोट हुन् ।',
    },
    rubric: [
      ['Compared Dinic level-graph blocking flows O(V^2 E) with local Push-Relabel preflows.', 'Dinic को लेभल ग्राफ र Push-Relabel बीच समय जटिलता सहित तुलना गरिएको ।'],
      ['Formulated Min-Cost Max-Flow using Johnson potentials for fast non-negative Dijkstra routing.', 'Johnson Potentials सहितको Min-Cost Max-Flow सटीक लेखिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5091',
    subject: 'Combinatorial Optimization & Operations',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Algorithms & AI Optimization',
    sourcePath: NTC_PDF,
    en: {
      title: 'Dynamic Programming, Bitmask TSP & Integer Linear Programming (ILP) in Telecom Ops',
      question:
        'Telecom field teams must dispatch fiber-splicing vans across 14 fault sites, select tower upgrades under strict CAPEX budgets, and assign interference-free radio channels. Show how Knapsack DP, Bitmask TSP, and ILP model these exact problems.',
      introduction:
        'Combinatorial optimization transforms vague field intuition into provably optimal CAPEX and dispatch plans.',
      sections: [
        [
          '1. 0/1 Knapsack DP & Bitmask Held–Karp TSP',
          'Under fixed municipal CAPEX $B$, selecting towers maximizing subscriber ROI maps cleanly to **0/1 Knapsack DP** ($O(nB)$ pseudo-polynomial or scaled FPTAS). Scheduling one splicing van across $n \\le 18$ fault sites uses **Held–Karp Bitmask DP** (`dp[mask][u]`) reducing $O(n!)$ brute force down to **$O(n^2 2^n)$**.',
        ],
        [
          '2. Integer Linear Programming (ILP) for Spectrum & Routing',
          'For large constrained tasks like interference-free frequency coloring across hundreds of cells, define binary decision variables $x_{c,f} \\in \\{0,1\\}$ inside an **ILP / MILP solver** enforcing adjacency separation constraints via LP-relaxation and Branch-and-Cut.',
        ],
      ],
      conclusion:
        'Pairing Bitmask DP for small dispatch loops with Branch-and-Cut MILP for network-wide frequency planning drives high operational efficiency.',
    },
    ne: {
      title: 'टेलिकम सञ्चालनमा Knapsack DP, बिटमास्क TSP र Integer Linear Programming (ILP)',
      question:
        'सीमित बजेटमा टावर छनोट, १४ ठाउँको फाइबर मर्मत रुट र फ्रिक्वेन्सी च्यानल बाँडफाँडका लागि डाइनामिक प्रोग्रामिङ, बिटमास्क TSP र ILP कसरी प्रयोग गरिन्छ ?',
      introduction:
        'टेलिकमको पुँजीगत खर्च र मर्मत परिचालनलाई गणितीय अनुकूलन (Combinatorial Optimization) ले अधिकतम प्रतिफलमुखी बनाउँछ ।',
      sections: [
        [
          '१. ०/१ Knapsack DP र बिटमास्क Held–Karp TSP',
          'निश्चित बजेटमा अधिकतम ग्राहक समेट्ने टावर छान्न **0/1 Knapsack DP** र १८ भित्रका फाइबर खराबी साइटमा भ्यान घुमाउन `dp[mask][u]` **Held–Karp बिटमास्क DP** ($O(n^2 2^n)$) प्रयोग गरिन्छ ।',
        ],
        [
          '२. स्पेक्ट्रम र रुटिङका लागि ILP (Branch-and-Cut)',
          'सयौँ सेलमा हस्तक्षेपमुक्त फ्रिक्वेन्सी दिन बाइनरी रिएबल $x_{c,f} \\in \\{0,1\\}$ राखी **MILP/ILP सल्भर** मार्फत बाधा सर्तहरू हल गरिन्छ ।',
        ],
      ],
      conclusion:
        'बिटमास्क DP र Branch-and-Cut ILP ले सीमित स्रोतबाट अधिकतम टेलिकम सेवा उपलब्धता दिलाउँछ ।',
    },
    rubric: [
      ['Mapped CAPEX tower selection to 0/1 Knapsack DP and dispatch routes to O(n^2 2^n) Bitmask TSP.', 'Knapsack DP र O(n^2 2^n) बिटमास्क TSP को सही प्रयोग देखाइएको ।'],
      ['Formulated radio channel assignment via binary ILP variables and Branch-and-Cut.', 'बाइनरी ILP र Branch-and-Cut बाट स्पेक्ट्रम योजना बनाइएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5092',
    subject: 'Compilers, Toolchains & Edge Runtimes',
    marks: 10,
    sourceTitle: 'NTC Level 7 Syllabus — Compiler Design & Systems Programming',
    sourcePath: NTC_PDF,
    en: {
      title: 'LLVM IR Passes, Profile-Guided Optimization (PGO/LTO) & WebAssembly (Wasm) Edge Workers',
      question:
        'High-throughput C++/Rust telecom packet parsers and lightweight MEC edge microservices demand peak CPU instruction efficiency plus sub-millisecond cold starts. Explain LLVM middle-end optimizations, LTO/PGO builds, and Wasm Component sandboxing.',
      introduction:
        'Modern compiler infrastructures decouple language frontends from hardware targets while bridging native speed with portable micro-sandboxing.',
      sections: [
        [
          '1. LLVM Three-Phase Design & Middle-End IR Optimization Passes',
          'LLVM translates diverse languages (Clang/C++, `rustc`) into typed SSA **LLVM IR**—running target-independent passes like **GVN (Global Value Numbering)**, **LICM (Loop-Invariant Code Motion)**, **Loop Vectorization (AVX-512/NEON SIMD)**, and dead-code elimination once across all languages before lowering to x86/ARM64 machine code.',
        ],
        [
          '2. Whole-Program LTO (ThinLTO) & Profile-Guided Optimization (PGO)',
          'Isolated `.o` compilation blocks cross-file inlining. **ThinLTO** exports lightweight module summaries enabling parallel cross-translation-unit inlining and devirtualization. **PGO** instruments real production telecom traffic to guide basic-block layout, eliminating branch mispredictions and L1i-cache misses on hot billing paths (+15–25% IPC gain).',
        ],
        [
          '3. WebAssembly (Wasm) + WASI Component Model at Telco MEC Edge',
          'Full Linux containers still carry multi-second cold boots and kernel-syscall attack surfaces. **Wasm runtimes (Wasmtime)** execute ahead-of-time compiled sandboxed bytecode with **linear memory bounds enforcement**, booting isolated tenant filters in **under 50 microseconds**—ideal for Multi-Access Edge Computing (MEC) HTTP/packet inspection plugins.',
        ],
        [
          '4. Carrier Security & Toolchain Hygiene',
          'Enable compiler hardening flags (`-fstack-protector-strong`, Control-Flow Integrity CFI, `-D_FORTIFY_SOURCE=3`) alongside reproducible deterministic builds in NTC CI pipelines.',
        ],
      ],
      conclusion:
        'LLVM ThinLTO+PGO squeezes maximum performance from carrier silicon while Wasm/WASI delivers microsecond multi-tenant edge isolation.',
    },
    ne: {
      title: 'LLVM IR अप्टिमाइजेसन, PGO/LTO कम्पाइलेसन र एजमा WebAssembly (Wasm) स्यान्डबक्स',
      question:
        'टेलिकम प्याकेट पार्सरमा उच्चतम CPU दक्षता र एज कम्प्युटिङमा माइक्रोसेकेन्ड बुट गति आवश्यक छ । LLVM पास, ThinLTO/PGO र Wasm वर्करको भूमिका स्पष्ट पार्नुहोस् ।',
      introduction:
        'आधुनिक कम्पाइलर इन्जिन र पोर्टेबल बाइटकोड स्यान्डबक्सले सफ्टवेयर प्रदर्शन र सुरक्षाबीचको खाडल पुरेका छन् ।',
      sections: [
        [
          '१. LLVM त्रि–चरणीय संरचना र IR अप्टिमाइजेसन पास',
          'C++ र Rust लाई साझा SSA **LLVM IR** मा बदलेर **GVN, LICM र SIMD लुप भेक्टराइजेसन** जस्ता पास एकैपटक लागू गरी लक्षित मेसिन कोड बनाइन्छ ।',
        ],
        [
          '२. ThinLTO र Profile-Guided Optimization (PGO)',
          '**ThinLTO** ले फरक फाइलहरूबीच समेत समानान्तर इनलाइनिङ गर्छ भने **PGO** ले वास्तविक ट्राफिक प्रोफाइल हेरी तातो कोड (Hot Path) लाई L1 इन्स्ट्रक्सन क्यासमा मिलाई १५–२५% गति बढाउँछ ।',
        ],
        [
          '३. टेलिकम MEC एजमा WebAssembly (Wasm/WASI)',
          'कन्टेनरको तुलनामा **Wasm बाइटकोड** कडा लिनियर मेमोरी स्यान्डबक्सभित्र **५० माइक्रोसेकेन्डभन्दा कम** समयमा सुरु भई बहु–प्रयोगकर्ता एज फिल्टर चलाउन सुरक्षित छ ।',
        ],
        [
          '४. कम्पाइलर सुरक्षा झन्डा',
          'CI पाइपलाइनमा अनिवार्य `-fstack-protector-strong`, CFI र रिप्रोड्युसिबल बिल्ड लागू गर्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'ThinLTO+PGO र Wasm/WASI ले टेलिकम कोरमा गति र एजमा सुरक्षित माइक्रो–आइसोलेसन प्रदान गर्दछन् ।',
    },
    rubric: [
      ['Detailed LLVM SSA IR passes (LICM/GVN/SIMD) plus ThinLTO cross-module inlining and PGO.', 'LLVM IR पास, ThinLTO र PGO ले प्रदर्शन बढाउने तरिका स्पष्ट पारिएको ।'],
      ['Contrasted Wasm/WASI sub-millisecond micro-sandboxing against Linux container overhead at MEC.', 'Wasm को ५० माइक्रोसेकेन्ड आइसोलेसन र सुरक्षा लाभ उल्लेख गरिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5093',
    subject: '5G Radio & Core Signaling',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Wireless & Telecom Networks (3GPP Rel-17)',
    sourcePath: NTC_PDF,
    en: {
      title: '3GPP RRC/NAS Signaling Storms, Smart Paging & 5G RedCap (Reduced Capability) IoT',
      question:
        'Following sudden power outages in Nepalese cities, thousands of smart meters and smartphones simultaneously reconnect—triggering RRC/NAS signaling storms that overload AMF/MME cores. Explain storm mitigation and 5G RedCap IoT.',
      introduction:
        'Signaling-plane overload crashes mobile cores long before user-plane data links saturate; intelligent access barring and tailored 5G RedCap profiles stabilize massive IoT.',
      sections: [
        [
          '1. Defeating Signaling Storms: RRC Inactive, UAC & Smart Paging',
          'Mitigate mass reconnect storms using **Unified Access Control (UAC)** / Extended Access Barring assigning randomized **Wait Timers** to low-priority IoT SIMs while sparing voice/emergency traffic. Use **5G RRC_INACTIVE** state keeping core N2/N3 contexts alive at the gNodeB to cut NAS signaling by >70%, paired with **Last-Visited-gNB-First Smart Paging**.',
        ],
        [
          '2. 5G NR RedCap (Reduced Capability — 3GPP Rel-17)',
          'Bridging low-speed NB-IoT (<200 kbps) and costly full 5G eMBB, **5G RedCap** trims device bandwidth (20 MHz FR1), antenna count (1R/2R), and modulation complexity—extending battery life to years via **eDRX** for Nepalese smart-grid meters, industrial cameras, and wearables on the same 5G core.',
        ],
      ],
      conclusion:
        'UAC backoff timers, RRC_INACTIVE state retention, and 5G RedCap devices insulate telecom signaling cores during grid restorations.',
    },
    ne: {
      title: '३GPP सिग्नलिङ स्टर्म (Signaling Storm) नियन्त्रण र 5G RedCap IoT प्रविधि',
      question:
        'विद्युत् अवरोधपछि हजारौँ मोबाइल र स्मार्ट मिटर एकैसाथ जोडिँदा RRC/NAS सिग्नलिङ स्टर्म आई कोर नेटवर्क थला पर्न सक्छ । यसको समाधान र 5G RedCap IoT व्याख्या गर्नुहोस् ।',
      introduction:
        'डेटा ट्राफिकभन्दा पहिले सिग्नलिङ चापले टेलिकम कोर (AMF/MME) क्र्यास गराउन सक्छ; त्यसैले स्मार्ट पहुँच नियन्त्रण र RedCap प्रविधि आवश्यक छन् ।',
      sections: [
        [
          '१. UAC टाइमर, RRC_INACTIVE र स्मार्ट पेजिङ',
          '**Unified Access Control (UAC)** मार्फत आपत्कालीन र भ्वाइसलाई प्राथमिकता दिँदै IoT लाई अनियमित **Wait Timer** मा पछाडि सार्ने, **RRC_INACTIVE** अवस्थाले ७०% NAS सन्देश घटाउने र अन्तिम टावरबाट मात्र पेजिङ गर्ने ।',
        ],
        [
          '२. 5G NR RedCap (Reduced Capability — Rel-17)',
          'NB-IoT र महँगो पूर्ण 5G बीचको खाडल पुर्दै **5G RedCap** ले २० MHz ब्यान्डविथ, कम एन्टेना र **eDRX ब्याट्री बचत** मार्फत स्मार्ट मिटर, उद्योग र सुरक्षा क्यामेरालाई एउटै 5G कोरमा सस्तोमा चलाउँछ ।',
        ],
      ],
      conclusion:
        'UAC नियन्त्रण, RRC_INACTIVE र 5G RedCap ले बिजुली आएपछिको सिग्नलिङ आँधीबाट मोबाइल कोर सुरक्षित राख्दछन् ।',
    },
    rubric: [
      ['Applied UAC backoff wait timers, RRC_INACTIVE state retention, and smart local paging.', 'UAC वेट टाइमर, RRC_INACTIVE र स्मार्ट पेजिङ समाधान लेखिएको ।'],
      ['Defined 5G RedCap mid-tier bandwidth/antenna pruning and eDRX battery gains for IoT.', '5G RedCap को २० MHz/कम एन्टेना र eDRX IoT फाइदा स्पष्ट पारिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5094',
    subject: 'RF Propagation & Link Engineering',
    marks: 10,
    sourceTitle: 'NTC Level 7 Syllabus — Radio Propagation & Cellular Planning',
    sourcePath: NTC_PDF,
    en: {
      title: 'Okumura-Hata & COST-231 Propagation Models, Urban Multipath & Ka-Band Rain Fade',
      question:
        'Cellular planning in Kathmandu’s dense concrete alleys behaves starkly differently from Himalayan ridgelines and Terai monsoon links. Derive and compare empirical/deterministic RF propagation models, multipath mitigation, and rain fade.',
      introduction:
        'Accurate RF link planning avoids both coverage dead-zones and co-channel interference across Nepal’s extreme terrain diversity.',
      sections: [
        [
          '1. Empirical Path-Loss Models: Okumura-Hata vs COST-231 Hata',
          'For macro-cell planning (150–1500 MHz, $d = 1$–$20\\text{ km}$), the **Okumura-Hata model** computes median urban path loss: $L_u(\\text{dB}) = 69.55 + 26.16\\log_{10}f_c - 13.82\\log_{10}h_{bs} - a(h_{ms}) + (44.9 - 6.55\\log_{10}h_{bs})\\log_{10}d$, applying suburban/open-rural correction offsets. To cover 1800/2100 MHz PCS/3G/4G bands, **COST-231 Hata** extends the upper frequency limit to **2000 MHz** with a 3 dB dense-metropolitan clutter factor.',
        ],
        [
          '2. Deterministic 3D Ray Tracing & Terrain Diffraction in Nepal',
          'Empirical formulas fail in Kathmandu’s 5G 3.5 GHz urban canyons or deep Gandaki gorges; planners run **3D Ray Tracing** combining high-resolution **DEM topography, building footprints, and Knife-Edge Diffraction** models.',
        ],
        [
          '3. Multipath Fading, Coherence Bandwidth & Diversity Remedies',
          'Wall/mountain reflections create frequency-selective multipath fading when signal bandwidth exceeds **Coherence Bandwidth ($B_c \\approx 1/5\\sigma_\\tau$)**—mitigated via **OFDM subcarriers, Rake/MMSE equalizers, spatial MIMO diversity, and electrical downtilt**.',
        ],
        [
          '4. High-Frequency Rain Fade (ITU-R P.838) Above 10 GHz',
          'Monsoon raindrops scatter **15–80 GHz microwave/Ka-band backhaul** steeply ($\\gamma_R = k R^\\alpha$ dB/km). Engineers counter fade via **Adaptive Coding & Modulation (ACM)**, wider link-budget fade margins (30–40 dB), or **hybrid E-band + sub-6 GHz failover**.',
        ],
      ],
      conclusion:
        'Combining COST-231 macro sizing, DEM-based 3D ray tracing, OFDM equalization, and ACM rain margins yields rock-solid coverage from Terai to Himalaya.',
    },
    ne: {
      title: 'Okumura-Hata र COST-231 प्रोपेगेसन मोडेल, सहरी मल्टिपाथ र Ka-ब्यान्ड वर्षा क्षय (Rain Fade)',
      question:
        'काठमाडौँको बाक्लो गल्ली, तराईको मनसुन र हिमाली डाँडामा रेडियो तरङ्ग प्रसारण फरक–फरक हुन्छ । अनुभवजन्य RF मोडेल, मल्टिपाथ रोकथाम र वर्षा क्षयको प्राविधिक विश्लेषण गर्नुहोस् ।',
      introduction:
        'नेपालको विषम भूगोलमा सही RF योजनाबिना कभरेज शून्यता र सह–च्यानल हस्तक्षेप दुवै निम्तिन्छन् ।',
      sections: [
        [
          '१. Okumura-Hata र COST-231 Hata पाथ–लस मोडेल',
          '१५०–१५०० MHz म्याक्रो सेलका लागि **Okumura-Hata** सूत्रले फ्रिक्वेन्सी, बेस–स्टेशन उचाइ र दूरीअनुसार घाटा निकाल्छ । १८००/२१०० MHz 4G ब्यान्डका लागि **COST-231 Hata** ले फ्रिक्वेन्सी सीमा **२००० MHz** सम्म विस्तार गरी ३ dB घना सहरी फ्याक्टर थप्दछ ।',
        ],
        [
          '२. नेपालमा ३D रे ट्रेसिङ र डिफ्राक्सन मोडलिङ',
          '३.५ GHz 5G र गहिरा खोंचहरूमा सामान्य सूत्र अपुग हुने हुँदा **DEM उचाइ नक्सा र ३D Ray Tracing** प्रयोग गरिन्छ ।',
        ],
        [
          '३. मल्टिपाथ फेदिङ र कोहेरेन्स ब्यान्डविथ समाधान',
          'भित्ता र पहाडको परावर्तनले आउने **Frequency-Selective Fading** घटाउन **OFDM सबक्यारियर, MIMO डाइभर्सिटी र एन्टेना डाउनटिल्ट** अपनाइन्छ ।',
        ],
        [
          '४. १० GHz माथि मनसुनी वर्षा क्षय (ITU-R P.838)',
          'भारी वर्षाले १५–८० GHz माइक्रोवेभ कमजोर पार्ने ($\\gamma_R = k R^\\alpha$) हुँदा **Adaptive Coding & Modulation (ACM)** र उच्च फेड मार्जिन राखिन्छ ।',
        ],
      ],
      conclusion:
        'COST-231, ३D रे ट्रेसिङ, OFDM र ACM को संयोजनले नेपालको हरेक भूभागमा स्थिर वायरलेस कभरेज सम्भव बनाउँछ ।',
    },
    rubric: [
      ['Wrote Okumura-Hata formula parameters and COST-231 2000 MHz dense-urban extension.', 'Okumura-Hata सूत्र र COST-231 को २००० MHz विस्तार स्पष्ट पारिएको ।'],
      ['Connected 3D ray tracing, Coherence Bandwidth/OFDM multipath fixes, and ITU-R rain fade ACM.', '३D रे ट्रेसिङ, मल्टिपाथ OFDM र वर्षा क्षय ACM उपाय समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5095',
    subject: 'Telecom Power & Green Site Engineering',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Telecom Infrastructure Power Systems',
    sourcePath: NTC_PDF,
    en: {
      title: '-48V DC Telecom Rectifiers, LiFePO4 BMS vs VRLA Batteries & Solar Hybrid PUE Reduction',
      question:
        'Nepalese BTS towers suffer chronic diesel-generator theft/logistics costs and premature VRLA lead-acid battery deaths under rural grid outages. Explain why telecoms use -48V DC, LFP battery transitions, and solar-hybrid PUE optimizations.',
      introduction:
        'Site power reliability accounts for the single largest OPEX burden on rural Himalayan mobile networks.',
      sections: [
        [
          '1. Why Positive-Grounded -48V DC + Transition to LiFePO4 (LFP)',
          'Telecoms standardize on **-48V DC (positive terminal grounded)** because negative wire potential prevents anodic **electrolytic corrosion** of buried copper cables/joints while remaining safely below lethal shock thresholds (<60V). Replacing sulfated VRLA lead-acid banks with smart **LiFePO4 (LFP) batteries + CAN/SNMP BMS** triples cycle life (>4,000 cycles at 80% DoD), halves weight for mountain porters, and survives 50°C shelter temperatures.',
        ],
        [
          '2. Solar MPPT Hybridization & Passive Free-Cooling PUE Gains',
          'Direct **DC-coupled Solar MPPT** feeds the -48V bus avoiding double AC/DC inverter losses, while smart NOC telemetry slashes diesel runs and **DC inverter/thermosiphon free-cooling** trims site Power Usage Effectiveness (**PUE**) toward 1.15.',
        ],
      ],
      conclusion:
        'DC-coupled solar MPPT, LFP BMS banks, and passive free-cooling turn costly diesel BTS huts into resilient green towers.',
    },
    ne: {
      title: '-48V DC टेलिकम रेक्टिफायर, LFP बनाम VRLA ब्याट्री र सोलार हाइब्रिड PUE सुधार',
      question:
        'नेपालका ग्रामीण BTS टावरमा डिजेल ढुवानी खर्च र VRLA ब्याट्री चाँडै बिग्रने समस्या छ । -48V DC को कारण, LFP ब्याट्री र सोलार हाइब्रिड द्वारा ऊर्जा बचत व्याख्या गर्नुहोस् ।',
      introduction:
        'दुर्गम पहाडी मोबाइल सञ्जालमा टावर ऊर्जा निरन्तरता र OPEX न्यूनीकरण सबैभन्दा ठूलो इन्जिनियरिङ चुनौती हो ।',
      sections: [
        [
          '१. पोजिटिभ ग्राउन्डेड -48V DC र LiFePO4 (LFP) रूपान्तरण',
          'पोजिटिभ टर्मिनल अर्थिङ गरिएको **-48V DC** ले तामाको तारमा **विद्युतीय खिया (Electrolytic Corrosion)** हुन दिँदैन र मानवीय करेन्ट जोखिम कम हुन्छ । VRLA को सट्टा **LFP ब्याट्री र स्मार्ट BMS** राख्दा ४,०००+ साइकल, आधा तौल र उच्च तापक्रम सहने क्षमता मिल्दछ ।',
        ],
        [
          '२. DC–कपल्ड सोलार MPPT र फ्रि–कुलिङ PUE घटावट',
          'इन्भर्टर क्षय छल्दै सिधै -48V बसमा **सोलार MPPT** जोड्ने तथा प्राकृतिक हावा/थर्मोसाइफन कुलिङ अपनाउँदा **PUE** १.१५ नजिक झरी डिजेल खर्च जोगिन्छ ।',
        ],
      ],
      conclusion:
        '-48V DC, LFP ब्याट्री र सोलार–फ्रि–कुलिङले दुर्गम टावरहरूलाई हरित, सस्तो र भरपर्दो बनाउँछन् ।',
    },
    rubric: [
      ['Explained -48V DC corrosion physics plus LFP >4000-cycle/weight advantages over VRLA.', '-48V DC खिया सुरक्षा र LFP ब्याट्रीका जीवन/तौल फाइदा लेखिएको ।'],
      ['Detailed DC-coupled solar MPPT and passive free-cooling lowering BTS PUE.', 'DC सोलार MPPT र फ्रि–कुलिङबाट PUE घटाउने उपाय सुझाइएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5096',
    subject: 'Optical Core & Coherent Transmission',
    marks: 10,
    sourceTitle: 'NTC Level 7 Syllabus — Optical Fiber Communications',
    sourcePath: NTC_PDF,
    en: {
      title: 'Coherent 400G/800G Optical Transceivers, Probabilistic QAM Shaping & EDFA vs Raman Amplification',
      question:
        'Legacy 10G IM/DD OOK links choke Nepal’s East–West highway optical backbone under 5G and FTTH growth. Explain how Coherent DSP transceivers (400G ZR+), Probabilistic Constellation Shaping (PCS), and hybrid EDFA/Raman amplifiers scale multi-terabit fiber capacity.',
      introduction:
        'Modern DWDM trunks overcome dispersion and nonlinear fiber impairments entirely inside high-speed coherent digital signal processors (DSPs).',
      sections: [
        [
          '1. IM/DD Limits vs Dual-Polarization Coherent Optical DSP',
          'Traditional Intensity Modulation / Direct Detection (OOK) tracks amplitude alone and fails past ~10 Gbps over long spans due to chromatic dispersion (CD) and polarization mode dispersion (PMD). **Coherent Optics (400G/800G ZR+)** encode amplitude, phase, and orthogonal X/Y polarizations simultaneously (**DP-16QAM / DP-QPSK**) using an optical local-oscillator laser + ADC + **DSP chromatic/PMD electronic compensation**, stretching reach past 1,000+ km without inline Dispersion-Compensating Fibers.',
        ],
        [
          '2. Probabilistic Constellation Shaping (PCS) Near the Shannon Limit',
          'Standard uniform 16QAM/64QAM suffers high average launch power and nonlinear fiber Kerr distortion. **PCS** transmits lower-energy inner constellation symbols more frequently than outer corner points, tuning effective entropy smoothly (e.g., 4.5 bits/symbol) and gaining **~1–1.5 dB OSNR reach**. ',
        ],
        [
          '3. Optical Amplification Physics: EDFA vs Distributed Raman',
          '**Erbium-Doped Fiber Amplifiers (EDFA)** amplify 1530–1565 nm C-band channels cleanly via lumped 980/1480 nm pump lasers, adding ~4.5–5.5 dB noise figure. **Backward-Pumped Distributed Raman Amplification** uses stimulated Raman scattering inside the transmission fiber itself (~100 nm below signal) delivering negative effective noise figures and flat gain across ultra-long unrepeatered mountain hops.',
        ],
        [
          '4. Open Optical Disaggregation (IPoDWDM)',
          'Plugging coherent **400G ZR+** QSFP-DD optics directly inside core IP routers eliminates costly standalone OTN transponders and rack power.',
        ],
      ],
      conclusion:
        'Coherent DSP equalization, Shannon-approaching PCS modulation, and hybrid Raman-EDFA spans turn existing Nepal optical fiber into multi-terabit highways.',
    },
    ne: {
      title: 'कोहेरेन्ट 400G/800G अप्टिकल ट्रान्सिभर, PCS मोड्युलेसन र EDFA बनाम रमन एम्प्लिफिकेसन',
      question:
        'पुरानो 10G IM/DD लिङ्कले 5G र FTTH को उच्च ट्राफिक धान्न नसक्ने अवस्थामा कोहेरेन्ट DSP (400G ZR+), Probabilistic Constellation Shaping (PCS) र EDFA/Raman एम्प्लिफायरले कसरी टेराबिट क्षमता दिन्छन् ?',
      introduction:
        'आधुनिक DWDM ब्याकबोनले फाइबरभित्रको डिस्पर्सन र सिग्नल क्षयलाई उच्च गतिको कोहेरेन्ट DSP चिपबाट सच्याएर क्षमता दशौँ गुणा बढाउँछ ।',
      sections: [
        [
          '१. IM/DD को सीमा र डुअल–पोलराइजेसन कोहेरेन्ट DSP',
          '१०G ओओके (IM/DD) ले प्रकाशको तीव्रता मात्र नाप्ने हुँदा लामो दूरीमा CD/PMD ले बिग्रिन्छ । **Coherent 400G/800G** ले आयाम, फेज र X/Y पोलराइजेसन (**DP-16QAM**) मा डेटा पठाई रिसिभर DSP बाटै डिस्पर्सन सच्याएर १,०००+ किमी यात्रा गर्छ ।',
        ],
        [
          '२. Probabilistic Constellation Shaping (PCS)',
          'कम ऊर्जाका भित्री बिन्दुहरू धेरै पटक पठाएर **PCS** ले फाइबरको नन–लिनियर असर घटाई स्यान्नोन सीमाको नजिक ~१.५ dB अतिरिक्त OSNR लाभ दिन्छ ।',
        ],
        [
          '३. EDFA बनाम वितरित रमन (Raman) एम्प्लिफिकेसन',
          '**EDFA** ले C-ब्यान्डमा इर्बियम फाइबरमार्फत बलियो प्रवर्धन गर्छ तर आवाज (Noise Figure ~5 dB) थप्छ; **Raman पम्प** ले मुख्य फाइबरमै प्रवर्धन गरी अत्यन्त न्यून आवाज र लामो पहाडी हप पार गर्दछ ।',
        ],
        [
          '४. राउटरमै IPoDWDM (400G ZR+)',
          'कोर राउटरमै सिधै **400G ZR+** मोड्युल राख्दा छुट्टै ट्रान्सपोन्डर र बिजुली खर्च बच्दछ ।',
        ],
      ],
      conclusion:
        'कोहेरेन्ट DSP, PCS र EDFA–रमनको जोडीले भएकै अप्टिकल फाइबरमा बहु–टेराबिट क्षमता प्रदान गर्दछ ।',
    },
    rubric: [
      ['Contrasted 10G OOK dispersion limits with Coherent DP-16QAM DSP and 400G ZR+ IPoDWDM.', 'IM/DD सीमा, Coherent DP-QAM DSP र 400G ZR+ स्पष्ट पारिएको ।'],
      ['Explained PCS Shannon-limit shaping and lumped EDFA vs distributed Raman noise physics.', 'PCS मोड्युलेसन र EDFA बनाम रमन एम्प्लिफिकेसन तुलना गरिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5097',
    subject: 'Enterprise & Campus Network Security',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Network Security & Access Architecture',
    sourcePath: NTC_PDF,
    en: {
      title: 'IEEE 802.1X NAC (EAP-TLS), MACsec (802.1AE) Encryption & Zero-Trust Campus Segmentation',
      question:
        'Rogue laptops plugged into office Ethernet wall jacks inside telecom headquarters or ministries bypass perimeter firewalls effortlessly. Design a Zero-Trust wired campus using 802.1X, MACsec, and dynamic VLAN assignment.',
      introduction:
        'Flat campus L2 switches enable trivial ARP spoofing and lateral movement; port-level cryptographic identity closes the physical jack threat.',
      sections: [
        [
          '1. IEEE 802.1X Port-Based NAC With Mutual EAP-TLS',
          'Configure access switch ports to block all traffic except EAPoL frames until the supplicant authenticates to a **RADIUS/ISE** policy server via **EAP-TLS mutual X.509 device certificates** (stronger than phishable PEAP passwords), dynamically assigning **Quarantine vs Staff VLANs** and SGT tags.',
        ],
        [
          '2. IEEE 802.1AE MACsec Wire-Speed Link Encryption & Micro-Segmentation',
          'Enable hardware-offloaded **MACsec (802.1AE AES-GCM-256)** securing Ethernet frames hop-by-hop between access/distribution switches and sensitive servers against passive fiber taps, paired with **PVLANs / DAI (Dynamic ARP Inspection) + DHCP Snooping** stopping lateral intra-VLAN attacks.',
        ],
      ],
      conclusion:
        'Mutual EAP-TLS 802.1X authentication combined with wire-speed MACsec and DAI leaves zero unauthenticated switch ports exposed.',
    },
    ne: {
      title: 'IEEE 802.1X NAC (EAP-TLS), MACsec (802.1AE) र जिरो–ट्रस्ट क्याम्पस नेटवर्क सुरक्षा',
      question:
        'कार्यालयको भित्ते इथरनेट पोर्टमा अनधिकृत ल्यापटप जोडेर आन्तरिक नेटवर्कमा प्रवेश गर्ने जोखिम रोक्न 802.1X, MACsec र डायनामिक VLAN सहितको जिरो–ट्रस्ट क्याम्पस डिजाइन गर्नुहोस् ।',
      introduction:
        'सीमा फायरवाल जति कडा भए पनि भित्रको स्विच पोर्ट असुरक्षित रहे आन्तरिक आक्रमण सजिलै हुन्छ ।',
      sections: [
        [
          '१. 802.1X पोर्ट प्रमाणीकरण र EAP-TLS प्रमाणपत्र',
          'प्रमाणीकरण नभएसम्म स्विच पोर्ट बन्द राखी **RADIUS** सर्भरमार्फत **EAP-TLS दोहोरो X.509 प्रमाणपत्र** जाँचपछि मात्र कर्मचारी वा क्वारेन्टाइन VLAN प्रदान गर्ने ।',
        ],
        [
          '२. वायर–स्पिड MACsec (802.1AE) र DAI/DHCP Snooping',
          'हार्डवेयर तहमै **MACsec (AES-GCM-256)** चलाएर फाइबर/इथरनेट ट्यापिङ रोक्ने र **DAI र DHCP Snooping** मार्फत आन्तरिक ARP स्फुफिङ बन्द गर्ने ।',
        ],
      ],
      conclusion:
        'EAP-TLS 802.1X, MACsec र DAI ले क्याम्पस नेटवर्कको हरेक भित्ते पोर्टलाई जिरो–ट्रस्ट सुरक्षा दिन्छ ।',
    },
    rubric: [
      ['Configured 802.1X EAP-TLS mutual certificate RADIUS auth with dynamic VLAN placement.', 'EAP-TLS प्रमाणपत्र सहित 802.1X र डायनामिक VLAN स्पष्ट पारिएको ।'],
      ['Applied hardware MACsec 802.1AE link encryption plus DAI and DHCP Snooping.', 'MACsec लिंक इन्क्रिप्सन तथा DAI/DHCP Snooping समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5098',
    subject: 'Real-Time Media & Transport Protocols',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Multimedia & Internet Protocols',
    sourcePath: NTC_PDF,
    en: {
      title: 'WebRTC ICE/STUN/TURN NAT Traversal, SRTP Security & Adaptive Audio/Video Congestion Control',
      question:
        'Carrier WebRTC video/voice telehealth and customer-support portals regularly fail behind ISP CGNAT symmetric NATs or choke over jittery rural 4G links. Explain ICE/STUN/TURN traversal, DTLS-SRTP, and GCC rate adaptation.',
      introduction:
        'Low-latency peer media over carrier-grade NATs requires automated UDP hole-punching fallbacks and proactive packet-loss adaptation.',
      sections: [
        [
          '1. ICE Candidate Gathering: Host, STUN & TURN Relays',
          '**Interactive Connectivity Establishment (ICE)** gathers candidate endpoints in priority order: local **Host** interfaces, **STUN** server-reflexive public IP/ports (working across cone NATs), and fallback **TURN** relay servers over UDP/TCP-443 essential whenever Nepalese ISP **CGNAT / Symmetric NATs** block direct P2P hole-punching.',
        ],
        [
          '2. DTLS-SRTP Encryption & GCC / Opus Resilience',
          'Peers exchange **DTLS** keys directly in media streams to derive ephemeral **SRTP AES-GCM** keys preventing eavesdropping, while **Google Congestion Control (GCC)** and **Opus FEC/DTX** dynamically throttle video bitrate on delay-gradient jitter before queues bloat.',
        ],
      ],
      conclusion:
        'TURN-backed ICE probing, DTLS-SRTP media encryption, and GCC delay adaptation keep real-time WebRTC calls smooth over CGNAT.',
    },
    ne: {
      title: 'WebRTC मा ICE/STUN/TURN NAT पारगमन, DTLS-SRTP र अनुकूलन कन्जेसन नियन्त्रण',
      question:
        'नेपाली ISP को CGNAT र अस्थिर 4G नेटवर्कमा WebRTC अडियो/भिडियो कल अड्किने वा कनेक्ट नहुने समस्या कसरी समाधान गरिन्छ ? ICE/STUN/TURN र SRTP व्याख्या गर्नुहोस् ।',
      introduction:
        'वास्तविक–समयको ब्राउजर कलका लागि CGNAT पार गर्ने प्रविधि र जिटरअनुकूल बिटरेट नियन्त्रण अनिवार्य छ ।',
      sections: [
        [
          '१. ICE प्राथमिकता क्रम: Host, STUN र TURN रिले',
          '**ICE** ले क्रमशः स्थानीय Host, सार्वजनिक IP पत्ता लगाउने **STUN** र सिमेट्रिक/CGNAT ले सिधा मार्ग रोकेको बेला पोर्ट ४४३ मार्फत जडान जोड्ने **TURN रिले सर्भर** प्रयोग गर्दछ ।',
        ],
        [
          '२. DTLS-SRTP सुरक्षा र GCC/Opus अनुकूलन',
          '**DTLS** बाट साँचो साटी **SRTP** इन्क्रिप्सन लागू गरिन्छ भने **GCC** र **Opus FEC** ले प्याकेट ढिलाइ देख्नासाथ बिटरेट घटाएर जिटर र अडियो अवरोध रोक्दछन् ।',
        ],
      ],
      conclusion:
        'TURN ब्याकअप सहितको ICE, DTLS-SRTP र GCC ले CGNAT पछाडि पनि स्तरीय वास्तविक–समय कल सम्भव बनाउँछन् ।',
    },
    rubric: [
      ['Prioritized Host -> STUN -> TURN ICE traversal specifically handling CGNAT symmetric NATs.', 'CGNAT पार गर्न Host/STUN/TURN क्रम स्पष्ट पारिएको ।'],
      ['Included DTLS-SRTP key setup and GCC/Opus adaptive congestion/FEC controls.', 'DTLS-SRTP र GCC/Opus कन्जेसन नियन्त्रण उल्लेख गरिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5099',
    subject: 'SIM Architecture & Subscriber Provisioning',
    marks: 10,
    sourceTitle: 'NTC Level 7 Syllabus — Mobile Core & GSMA eSIM Standards',
    sourcePath: NTC_PDF,
    en: {
      title: 'GSMA eSIM Remote Provisioning (SGP.22 & SGP.32), SM-DP+ Architecture & iUICC Security',
      question:
        'Nepal Telecom must modernize plastic SIM logistics while supporting consumer eSIM QR downloads and zero-touch enterprise IoT fleets. Explain GSMA SGP.22 vs SGP.32 architectures, SM-DP+ profile security, and integrated SIM (iUICC) evolution.',
      introduction:
        'Remote SIM Provisioning (RSP) transforms physical plastic supply chains into cryptographically signed over-the-air subscriber profile lifecycles.',
      sections: [
        [
          '1. Consumer eSIM Architecture: GSMA SGP.22 & Key Nodes',
          'Under **SGP.22**, three standardized elements interact cleanly: the **eUICC** tamper-resistant chip inside the handset containing an **LPA (Local Profile Assistant)**, the operator’s **SM-DP+ (Subscription Manager Data Preparation+)** hosting encrypted SIM profiles (`K`, `OPc`, IMSI/IMPI), and **SM-DS (Discovery Server)**. Scanning an activation QR triggers mutual **GSMA CI (Certificate Issuer)** PKI authentication before downloading the profile over TLS.',
        ],
        [
          '2. Evolution From SGP.02 M2M to Lightweight IoT SGP.32',
          'Legacy **SGP.02 M2M** required complex SMS-driven SM-SR pushes unsuited for battery/firewall-bound NB-IoT meters. Modern **SGP.32 IoT** introduces a lightweight **eIM (eSIM IoT Remote Manager)** communicating via CoAP/IP or LwM2M allowing telecoms/utilities to swap 100,000 smart-meter operator profiles zero-touch without physical site visits.',
        ],
        [
          '3. Profile State Lifecycle, Memory Isolation & Anti-Cloning',
          'An eUICC isolates multiple operator **ISD-P** security domains strictly using GlobalPlatform firewalling, enforcing clean **Enable / Disable / Delete** transitions without exposing root `Ki` authentication secrets outside hardware secure elements.',
        ],
        [
          '4. Integrated SIM (iSIM / iUICC) Future & KYC Compliance',
          '**iSIM** embeds the tamper-resistant eUICC enclave straight inside the cellular SoC silicon cutting PCB space/cost for trackers—while NTC must bind every eSIM QR activation tightly to verified **Digital KYC / NID biometrics** per NTA rules.',
        ],
      ],
      conclusion:
        'SGP.22 consumer RSP, SGP.32 IoT eIM orchestration, and strict CI PKI + KYC binding future-proof Nepal Telecom’s digital subscriber onboarding.',
    },
    ne: {
      title: 'GSMA eSIM दूर–प्रावधान (SGP.22 र SGP.32), SM-DP+ आर्किटेक्चर र iUICC सुरक्षा',
      question:
        'भौतिक प्लास्टिक सिमको लागत घटाउन र स्मार्ट डिभाइस तथा IoT मा eSIM लागू गर्न GSMA SGP.22, SGP.32, SM-DP+ र iSIM सुरक्षा संरचना विस्तृत रूपमा व्याख्या गर्नुहोस् ।',
      introduction:
        'रिमोट सिम प्रोभिजनिङ (RSP) ले सिम वितरणलाई भौतिक कार्डबाट क्रिप्टोग्राफिक डिजिटल प्रोफाइल चक्रमा रूपान्तरण गर्दछ ।',
      sections: [
        [
          '१. उपभोक्ता eSIM (SGP.22) का मुख्य अङ्ग र सुरक्षा',
          '**SGP.22** मा फोनभित्रको **eUICC र LPA**, अपरेटरको एन्क्रिप्टेड प्रोफाइल राख्ने **SM-DP+** र **SM-DS** बीच **GSMA CI PKI** बाट दोहोरो प्रमाणीकरण भएपछि मात्र QR बाट सुरक्षित रूपमा `Ki/IMSI` डाउनलोड हुन्छ ।',
        ],
        [
          '२. पुरानो SGP.02 बाट आधुनिक IoT SGP.32 मा रूपान्तरण',
          'स्मार्ट मिटर र NB-IoT का लागि **SGP.32** ले **eIM (eSIM IoT Remote Manager)** ल्याएर लाखौँ डिभाइसमा एकैचोटि जिरो–टच प्रोफाइल बदल्न सम्भव बनाएको छ ।',
        ],
        [
          '३. GlobalPlatform आइसोलेसन र प्रोफाइल जीवनचक्र',
          'एउटै चिपभित्र विभिन्न अपरेटरका **ISD-P** क्षेत्र अलग सुरक्षित रहन्छन् र `Ki` साँचो चिपबाहिर कहिल्यै आउँदैन ।',
        ],
        [
          '४. iSIM (iUICC) र नेपालमा डिजिटल KYC आबद्धता',
          '**iSIM** ले सिमलाई सिधै मुख्य प्रोसेसर SoC भित्र एकीकृत गर्दछ; नेपालमा eSIM सक्रिय गर्दा NTA नियमअनुसार कडा **NID/बायोमेट्रिक KYC** जोड्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'SGP.22, SGP.32 eIM र कडा KYC प्रमाणीकरणले नेपाल टेलिकमको सिम प्रणालीलाई पूर्ण डिजिटल र सुरक्षित बनाउँछ ।',
    },
    rubric: [
      ['Explained SGP.22 eUICC/LPA/SM-DP+/GSMA-CI PKI flow and ISD-P isolation.', 'SGP.22 को LPA, SM-DP+, GSMA-CI प्रमाणीकरण र ISD-P आइसोलेसन लेखिएको ।'],
      ['Contrasted SGP.32 IoT eIM zero-touch management and SoC-integrated iSIM + NID KYC.', 'SGP.32 IoT eIM, iSIM र डिजिटल KYC आबद्धता समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5100',
    subject: 'Database Engines & Vector Indexing',
    marks: 10,
    sourceTitle: 'NTC Level 7 Syllabus — Database Systems & AI Storage',
    sourcePath: NTC_PDF,
    en: {
      title: 'LSM-Tree Compaction (Leveled vs Tiered), Write Amplification & Vector Indexing (HNSW/IVF)',
      question:
        'Modern telecom backends run high-ingest RocksDB/Cassandra time-series logs alongside AI semantic RAG embeddings for customer-care chatbots. Compare LSM-tree compaction strategies against B+ Trees and explain HNSW vs IVF vector indexing.',
      introduction:
        'Choosing storage structures requires balancing write amplification, point-lookup latency, and high-dimensional vector recall.',
      sections: [
        [
          '1. LSM-Tree Internals: MemTable, WAL & SSTable Immutability',
          'Unlike B+ Trees performing random in-place 4–16 KB page rewrites, **LSM-Trees** append writes sequentially to a **WAL + sorted in-memory MemTable**, flushing immutable sorted **SSTables** to SSDs—yielding vastly superior sustained write throughput.',
        ],
        [
          '2. Leveled vs Size-Tiered Compaction Trade-Offs (RUM Conjecture)',
          '**Size-Tiered Compaction (STCS)** merges similarly sized SSTables lazily: minimal **Write Amplification (WA)** ideal for append-heavy CDR telemetry, yet higher **Space Amplification (up to 50% overhead)** and slower reads checking many SSTables. **Leveled Compaction (LCS)** maintains disjoint key-ranges per exponentially larger level ($10\\times$): capping space waste near 10% and bounding read checks with **Bloom Filters**, at higher background compaction **Write Amplification (10–30×)**.',
        ],
        [
          '3. High-Dimensional Vector Search: IVF-PQ vs HNSW Graphs',
          'RAG embeddings (768–1536 dims) suffer the curse of dimensionality in B+/KD trees. **IVF-PQ** clusters vectors via k-means into Voronoi cells and compresses coordinates via Product Quantization—tiny RAM footprint, moderate recall. **HNSW (Hierarchical Navigable Small World)** builds multi-layer skip-list proximity graphs achieving **>98% recall at <5 ms latency**, at higher RAM consumption.',
        ],
        [
          '4. Operational Tuning in Carrier Stacks',
          'Pin RocksDB L0/L1 SSTable index/filter blocks in memory and pair HNSW indexes with scalar metadata pre-filtering for Nepalese telecom RAG systems.',
        ],
      ],
      conclusion:
        'Tiered vs Leveled LSM compaction tunes write vs read/space amplification, while HNSW graphs power millisecond RAG semantic search.',
    },
    ne: {
      title: 'LSM-Tree कम्प्याक्सन (Leveled बनाम Tiered), राइट एम्प्लिफिकेसन र भेक्टर इन्डेक्सिङ (HNSW/IVF)',
      question:
        'उच्च गतिको CDR लग भण्डारण गर्ने RocksDB/Cassandra र ग्राहक सेवा AI च्याटबोटको भेक्टर खोजका लागि LSM कम्प्याक्सन रणनीति तथा HNSW/IVF भेक्टर इन्डेक्स तुलना गर्नुहोस् ।',
      introduction:
        'डेटाबेस इन्जिन छनोट गर्दा लेखाइ भार (Write Amplification), पढाइ गति र उच्च–आयामिक समानता खोजको सन्तुलन मिलाउनुपर्दछ ।',
      sections: [
        [
          '१. LSM-Tree का मुख्य अङ्ग: WAL, MemTable र SSTable',
          'B+ Tree को अनियमित इन–प्लेस लेखाइको सट्टा **LSM-Tree** ले क्रमिक रूपमा **WAL र MemTable** मा लेखी अपरिवर्तनीय **SSTable** फ्लस गरेर अति उच्च लेखाइ गति दिन्छ ।',
        ],
        [
          '२. Size-Tiered बनाम Leveled कम्प्याक्सन',
          '**Size-Tiered (STCS)** ले कम Write Amplification दिन्छ तर ५०% सम्म अतिरिक्त डिस्क स्पेस खान्छ (लग/टेलिमेट्री उपयुक्त) । **Leveled (LCS)** ले प्रत्येक तहमा नदोहोरिने कुञ्जी रेन्ज र **Bloom Filter** राखी छिटो पढाइ र केवल १०% स्पेस खर्च गर्छ तर ब्याकग्राउन्ड लेखाइ भार बढाउँछ ।',
        ],
        [
          '३. भेक्टर इन्डेक्सिङ: IVF-PQ बनाम HNSW ग्राफ',
          '**IVF-PQ** ले k-means क्लस्टर र प्रोडक्ट क्वान्टाइजेसनबाट अति कम RAM मा खोज्छ भने **HNSW** ले बहु–स्तरीय स्किप–लिस्ट निकटता ग्राफ बनाई **५ मिलिसेकेन्डमै ९८%+ रिकल्ल (Recall)** दिन्छ ।',
        ],
        [
          '४. टेलिकम ट्युनिङ अभ्यास',
          'RocksDB मा L0/L1 ब्लुम फिल्टर RAM मा राखी HNSW सँगै मेटाडेटा फिल्टर चलाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'कार्यभारअनुसार STCS/LCS छनोट र HNSW भेक्टर इन्डेक्सले आधुनिक टेलिकम र AI डेटाबेसलाई तीव्र बनाउँछन् ।',
    },
    rubric: [
      ['Compared STCS vs LCS across Write, Read, and Space Amplification (RUM trade-offs).', 'STCS र LCS बीच Write/Read/Space Amplification भेद स्पष्ट पारिएको ।'],
      ['Explained IVF-PQ clustering/quantization memory savings vs HNSW layered graph speed/recall.', 'IVF-PQ कम RAM र HNSW उच्च Recall/गति बीच तुलना गरिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5101',
    subject: 'Stream Processing & Fraud Analytics',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Big Data & Real-Time Stream Processing',
    sourcePath: NTC_PDF,
    en: {
      title: 'Apache Flink Watermarks, Event-Time Windows & Late-Data Side Outputs in CDR Fraud',
      question:
        'Mobile towers in remote mountain districts flush queued CDR batches 20 minutes late over unstable microwave links—distorting real-time SIM-box fraud alarms if timed by arrival clock. Explain Flink Event-Time, Watermarks, and Side Outputs.',
      introduction:
        'Accurate carrier stream analytics must reason over *when a call actually occurred* (*Event Time*) rather than *when the Kafka broker received it* (*Processing Time*).',
      sections: [
        [
          '1. Event-Time Semantics & Bounded-Out-of-Orderness Watermarks',
          'Processing time breaks whenever tower backhaul queues replay delayed batches, falsely spiking 1-minute call windows. **Apache Flink** uses embedded **Event Time** paired with **Watermarks (`W(t)`)**—monotonic progress markers asserting no further events older than $t$ are expected (`maxTimestamp - Δ`). Sliding/Tumbling windows wait precisely until `W(t)` passes window end before emitting alerts.',
        ],
        [
          '2. Allowed Lateness & Side-Output Reprocessing',
          'Configure `allowedLateness(5m)` to incrementally update already-emitted fraud aggregates when stragglers arrive—and route ultra-late events (e.g., 2-hour blackout tower dumps) into a **Side Output tag** archived cleanly for batch reconciliation without stalling live windows.',
        ],
      ],
      conclusion:
        'Event-time watermarks, bounded allowed lateness, and side outputs keep streaming SIM-box detection accurate across intermittent mountain links.',
    },
    ne: {
      title: 'CDR ठगी पत्ता लगाउन Apache Flink वाटरमार्क, इभेन्ट–टाइम विन्डो र ढिलो डेटा (Side Output)',
      question:
        'दुर्गम पहाडी टावरको माइक्रोवेभ लिङ्क टुट्दा २० मिनेट ढिलो आउने CDR ब्याचले वास्तविक–समय सिम–बक्स ठगी अलार्म बिगार्दछ । Flink को Event-Time, Watermark र Side Output कसरी समाधान दिन्छन् ?',
      introduction:
        'प्रत्यक्ष स्ट्रिमिङमा सर्भरमा डेटा पुगेको समय होइन, वास्तवमा कल भएको समय (**Event Time**) का आधारमा गणना गरिनुपर्दछ ।',
      sections: [
        [
          '१. इभेन्ट–टाइम र Bounded-Out-of-Orderness वाटरमार्क',
          '**Apache Flink** ले प्याकेटभित्रको **Event Time** र प्रगति सूचक **Watermark (`W(t)`)** मार्फत निश्चित ढिलाइ ($\Delta$) पछि मात्र विन्डो नतिजा निकाली टावर ब्याचको गलत स्प्याइक रोक्दछ ।',
        ],
        [
          '२. Allowed Lateness र Side Output मार्ग',
          '`allowedLateness` ले केही मिनेट ढिला आएका कल अद्यावधिक गर्छ भने घण्टौँपछि आउने अति–ढिला टावर ब्याचलाई प्रत्यक्ष पाइपलाइन नअड्काई **Side Output** मार्फत ब्याच हिसाबमा पठाउँछ ।',
        ],
      ],
      conclusion:
        'Event-Time वाटरमार्क र Side Output ले अस्थिर पहाडी लिङ्कमा समेत ठगी विश्लेषण शुद्ध राख्दछ ।',
    },
    rubric: [
      ['Distinguished Event-Time from Processing-Time and explained bounded Watermark progression.', 'Event-Time बनाम Processing-Time र Watermark प्रगति स्पष्ट पारिएको ।'],
      ['Applied allowedLateness updates and Side Output routing for heavily delayed tower dumps.', 'allowedLateness र अति–ढिला डेटाका लागि Side Output प्रयोग लेखिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5102',
    subject: 'Data Lakehouse & Compliance Storage',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Data Warehousing & Analytics',
    sourcePath: NTC_PDF,
    en: {
      title: 'Apache Iceberg Open Table Format, Parquet Columnar Encoding & Partition Evolution',
      question:
        'Nepal Telecom must retain billions of historical CDR/IPDR records cheaply for statutory compliance while supporting schema updates without rewriting petabytes of files. Explain Apache Parquet encoding and Apache Iceberg table architecture.',
      introduction:
        'Open Lakehouse formats bring full ACID time-travel and schema evolution straight onto low-cost S3-compatible object storage.',
      sections: [
        [
          '1. Apache Parquet Columnar Storage & Compression Physics',
          'Rather than row-wise CSV/JSON, **Parquet** stores identical columns contiguously inside Row Groups—boosting compression ratios 5–10× via **Dictionary Encoding** (repeated tower/operator IDs), **Run-Length Encoding (RLE)**, Bit-Packing, and **Zstandard (Zstd)**—plus Page Min/Max statistics enabling predicate pushdown skipping 95% of I/O.',
        ],
        [
          '2. Apache Iceberg Metadata Snapshots, Time Travel & Partition Evolution',
          'Legacy Hive tracking fails on million-file S3 listings and breaks queries if partition schemes change. **Apache Iceberg** maintains atomic **Manifest Lists + Snapshot Trees** giving readers serializable snapshot isolation (**Time Travel**) and **Hidden Partition Evolution** (e.g., shifting daily to hourly CDR partitions seamlessly without rewriting historic petabyte files).',
        ],
      ],
      conclusion:
        'Parquet dictionary/RLE compression combined with Iceberg atomic snapshots delivers petabyte-scale CDR retention at a fraction of warehouse costs.',
    },
    ne: {
      title: 'Apache Iceberg खुला टेबल ढाँचा, Parquet स्तम्भ सङ्कुचन र पार्टिसन विकास',
      question:
        'अर्बौँ पुराना CDR/IPDR अभिलेख सस्तोमा सुरक्षित राख्न र पेटाबाइट फाइल पुनःनलेखी स्किमा/पार्टिसन बदल्न Apache Parquet र Apache Iceberg ले कसरी मद्दत गर्छन् ?',
      introduction:
        'लेकहाउस ओपन टेबल प्रविधिले सस्तो अब्जेक्ट स्टोरेजमै डाटा वेयरहाउस जस्तो ACID सुविधा र समय–यात्रा (Time Travel) प्रदान गर्दछ ।',
      sections: [
        [
          '१. Apache Parquet स्तम्भ भण्डारण र सङ्कुचन',
          '**Parquet** ले एउटै स्तम्भका मान सँगै राख्दै **Dictionary Encoding, RLE र Zstd** बाट ५–१० गुणा सानो बनाउँछ र Min/Max तथ्याङ्कले अनावश्यक फाइल नपढी गति बढाउँछ ।',
        ],
        [
          '२. Apache Iceberg स्न्यापसट र लुकेको पार्टिसन विकास',
          'पुरानो Hive संरचनाविपरीत **Iceberg** ले परमाणु **Snapshot मेटाडेटा रूख** राखेर एकरूपता, **Time Travel** र ऐतिहासिक फाइल नसारी **Partition Evolution** (दैनिकबाट घण्टागत) गर्न दिन्छ ।',
        ],
      ],
      conclusion:
        'Parquet को उच्च सङ्कुचन र Iceberg को मेटाडेटा स्न्यापसटले विशाल टेलिकम अभिलेख व्यवस्थापनलाई सस्तो र लचकदार बनाउँछन् ।',
    },
    rubric: [
      ['Explained Parquet columnar RLE/Dictionary/Zstd compression and min-max skipping.', 'Parquet को RLE/Dictionary/Zstd र Min/Max पठन बचत स्पष्ट पारिएको ।'],
      ['Detailed Iceberg snapshot manifests enabling Time Travel and zero-rewrite Partition Evolution.', 'Iceberg स्न्यापसट र फाइल नबदली Partition Evolution हुने विशेषता लेखिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5103',
    subject: 'Event-Driven Messaging Operations',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Distributed Messaging Systems',
    sourcePath: NTC_PDF,
    en: {
      title: 'Kafka Partition Rebalancing (Cooperative Sticky Assignor), Consumer Lag & DLQ Replay',
      question:
        'During Kubernetes autoscaling of recharge notification consumers, eager Kafka stop-the-world rebalances stall SMS alerts for minutes, while one malformed JSON record blocks a whole partition. How do you engineer resilient Kafka consumer operations?',
      introduction:
        'Operational mastery of Apache Kafka prevents noisy rebalances and poison-pill messages from halting carrier-wide pipelines.',
      sections: [
        [
          '1. Incremental Cooperative Rebalancing & Partition Key Affinity',
          'Replace legacy Eager Rebalance (which revokes *all* partitions across every consumer simultaneously causing global pause) with **`CooperativeStickyAssignor` + Static Group Membership (`group.instance.id`)**—only transferring moved partitions incrementally without halting healthy consumers. Choose high-cardinality partition keys (e.g., `hash(MSISDN)`) avoiding hot-partition skew.',
        ],
        [
          '2. Poison-Pill Isolation: Non-Blocking Retry Topics & Dead-Letter Queues (DLQ)',
          'Never loop infinitely on an unparseable message or drop it silently; use bounded retries with exponential backoff before routing failed records alongside error headers into a **Dead-Letter Queue (DLQ)**, alerting **Consumer Group Lag** via Prometheus before retention expiry so ops teams patch and replay cleanly.',
        ],
      ],
      conclusion:
        'Cooperative sticky rebalancing, static membership, and structured DLQ replay pipelines keep event consumers continuously flowing under autoscaling.',
    },
    ne: {
      title: 'Kafka पार्टिसन रिब्यालेन्स (Cooperative Sticky), कन्ज्युमर ल्याग र DLQ रिप्ले व्यवस्थापन',
      question:
        'कन्ज्युमर अटोस्केल हुँदा पूरै Kafka रिब्यालेन्स रोकिएर रिचार्ज SMS अड्किने र एउटा खराब रेकर्ड (Poison Pill) ले पूरै पार्टिसन जाम पार्ने समस्या कसरी समाधान गरिन्छ ?',
      introduction:
        'उत्पादन प्रणालीमा अनावश्यक रिब्यालेन्स र विषाक्त सन्देश (Poison Pill) व्यवस्थापनबिना Kafka पाइपलाइन भरपर्दो हुँदैन ।',
      sections: [
        [
          '१. CooperativeStickyAssignor र स्ट्याटिक सदस्यता',
          'सबै पार्टिसन रोक्ने पुरानो विधि हटाएर **`CooperativeStickyAssignor` र `group.instance.id`** प्रयोग गर्दा केवल सरेका पार्टिसन मात्र हस्तान्तरण भई बाँकी सेवा निरन्तर चल्दछन् ।',
        ],
        [
          '२. रिट्राई टपिक, Dead-Letter Queue (DLQ) र ल्याग अलार्म',
          'पार्स नहुने खराब सन्देशमा अड्किनुको सट्टा सीमित प्रयासपछि त्रुटि विवरणसहित **DLQ टपिक** मा पठाउने, Consumer Lag निगरानी गर्ने र समस्या सुधारेर सुरक्षित रिप्ले गर्ने ।',
        ],
      ],
      conclusion:
        'क्रमेण रिब्यालेन्सिङ र व्यवस्थित DLQ रिप्लेले अटोस्केलिङका बेला समेत टेलिकम सन्देश प्रवाह अटुट राख्दछ ।',
    },
    rubric: [
      ['Replaced Eager stop-the-world rebalances with CooperativeStickyAssignor and static IDs.', 'CooperativeStickyAssignor र स्ट्याटिक सदस्यताबाट पज रोकेको देखाइएको ।'],
      ['Handled poison-pill payloads cleanly with bounded retry topics, DLQs, and lag alerts.', 'खराब सन्देशका लागि रिट्राई, DLQ र Consumer Lag अनुगमन सुझाइएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5104',
    subject: 'Enterprise Software Architecture',
    marks: 10,
    sourceTitle: 'NTC Level 7 Syllabus — Software Engineering & Enterprise Design',
    sourcePath: NTC_PDF,
    en: {
      title: 'Domain-Driven Design (DDD): Bounded Contexts, Aggregates & Anti-Corruption Layers in Telco BSS',
      question:
        'Decades-old telecom billing monoliths collapse into Big Balls of Mud where "Subscriber" means 80 conflicting database columns shared across Billing, CRM, KYC, and Network Provisioning. Apply Domain-Driven Design (DDD) strategic and tactical patterns to cleanly untangle this mess.',
      introduction:
        'Domain-Driven Design aligns software boundaries strictly with real business linguistic boundaries rather than arbitrary technical layers.',
      sections: [
        [
          '1. Strategic DDD: Ubiquitous Language & Bounded Contexts',
          'Do not force one shared canonical "Customer/Order" table across the enterprise. Partition the telecom domain into explicit **Bounded Contexts** each speaking its own precise **Ubiquitous Language**: *Identity/KYC Context* tracks Citizenship/NID compliance; *Catalog/Charging Context* models rate plans and balances; *Fulfillment/Provisioning Context* manages IMSI/gNodeB states.',
        ],
        [
          '2. Tactical DDD: Aggregates, Root Invariants & Value Objects',
          'Inside a Bounded Context, encapsulate consistency rules inside **Aggregates** accessed strictly through one **Aggregate Root** (e.g., `SubscriptionAccount` enforcing non-negative wallet balance invariants). Model immutable attributes like `Money(currency, amount)` or `MSISDN` as **Value Objects** validated at creation, never raw floats/strings.',
        ],
        [
          '3. Context Mapping & Anti-Corruption Layer (ACL)',
          'Prevent bloated legacy mainframe schemas (e.g., old SOAP billing systems) from poisoning clean new 5G microservices by building an explicit **Anti-Corruption Layer (ACL)** adapter translating ugly legacy DTOs into pure domain models.',
        ],
        [
          '4. Cross-Context Decoupling via Domain Events',
          'Propagate state transitions cleanly via immutable **Domain Events** (`PlanActivated`, `SIMSwapped`) over Outbox + Kafka rather than brittle cross-database joins.',
        ],
      ],
      conclusion:
        'Explicit Bounded Contexts, strict Aggregate Roots, and Anti-Corruption Layers let modern telecom services evolve rapidly without breaking legacy billing.',
    },
    ne: {
      title: 'डोमेन–ड्रिभन डिजाइन (DDD): टेलिकम BSS मा Bounded Context, Aggregate र Anti-Corruption Layer',
      question:
        'पुरानो टेलिकम प्रणालीमा एउटै ८०–स्तम्भीय "Customer" टेबलमा बिलिङ, CRM, KYC र नेटवर्क प्रोभिजनिङ मिसिँदा सानो परिवर्तनले पूरै सफ्टवेयर बिग्रन्छ । DDD का रणनीतिक र रणकौशल (Tactical) ढाँचा कसरी लागू गर्नुहुन्छ ?',
      introduction:
        'Domain-Driven Design (DDD) ले प्रविधिको सट्टा व्यवसायको वास्तविक भाषा र सीमाअनुसार सफ्टवेयर मोड्युल अलग गर्दछ ।',
      sections: [
        [
          '१. रणनीतिक DDD: साझा भाषा र Bounded Context विभाजन',
          'एउटै साझा विशाल मोडेलको सट्टा **KYC/Identity, Charging/Billing र Network Fulfillment** जस्ता स्पष्ट **Bounded Context** बनाई हरेकभित्र सटीक **Ubiquitous Language** कायम राख्ने ।',
        ],
        [
          '२. रणकौशल DDD: Aggregate Root र Value Object',
          'व्यवसायका कडा नियम जोगाउन **Aggregate Root** मार्फत मात्र डेटा बदल्ने (जस्तै वालेट माइनस नहुने नियम) र `Money`/`MSISDN` लाई अपरिवर्तनीय **Value Object** बनाउने ।',
        ],
        [
          '३. Anti-Corruption Layer (ACL) बाट लिगेसी प्रणाली पृथकीकरण',
          'पुरानो SOAP/मेनफ्रेम बिलिङको फोहोर स्किमा नयाँ 5G माइक्रोसर्भिसमा नछिरोस् भनी बीचमा अनुवादक **Anti-Corruption Layer (ACL)** बनाउने ।',
        ],
        [
          '४. Domain Events द्वारा समन्वय',
          'सीधा डाटाबेस जोइनको सट्टा `PlanActivated` जस्ता अपरिवर्तनीय **Domain Event** बाट सेवाहरू जोड्ने ।',
        ],
      ],
      conclusion:
        'Bounded Context, Aggregate Root र ACL ले जटिल टेलिकम BSS लाई स्वच्छ, सुरक्षित र विस्तारयोग्य बनाउँछन् ।',
    },
    rubric: [
      ['Separated monolithic schemas into Bounded Contexts with distinct Ubiquitous Languages.', 'Bounded Context र Ubiquitous Language विभाजन स्पष्ट पारिएको ।'],
      ['Applied Aggregate Root invariants, Value Objects, Domain Events, and ACL adapters.', 'Aggregate Root, Value Object, Domain Events र ACL समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5105',
    subject: 'Concurrency & Reactive Systems',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Concurrent & Distributed Software',
    sourcePath: NTC_PDF,
    en: {
      title: 'Reactive Streams Backpressure, Actor Supervision Trees & Structured Concurrency',
      question:
        'When a fast Kafka SMS-gateway producer floods a slower downstream SMPP carrier link, unbounded buffers crash JVM heaps with Out-Of-Memory errors. Explain Reactive Streams backpressure, Actor Supervision, and Structured Concurrency.',
      introduction:
        'Resilient concurrent systems prevent cascading memory exhaustion by bounding queues explicitly and isolating worker crashes.',
      sections: [
        [
          '1. Reactive Streams Pull-Based Backpressure',
          'Instead of producers pushing unbounded messages blindly, **Reactive Streams** enforce non-blocking **pull-based flow control** (`Subscription.request(n)`): downstream SMPP consumers explicitly signal remaining capacity so upstream stages slow down or shed load cleanly rather than blowing heap memory.',
        ],
        [
          '2. Actor Model Supervision Trees & Structured Concurrency',
          'The **Actor Model (Erlang OTP / Akka)** encapsulates state inside message-passing actors arranged in hierarchical **Supervision Trees** (*Let It Crash* + automated parent restart/escalation policies). Meanwhile, **Structured Concurrency** (e.g., Java `StructuredTaskScope` / Kotlin `coroutineScope`) ties child task lifetimes strictly to lexical parent blocks, eliminating orphaned background thread leaks.',
        ],
      ],
      conclusion:
        'Demand-driven backpressure, isolated supervision hierarchies, and lexically scoped concurrency prevent memory leaks and silent failures.',
    },
    ne: {
      title: 'रिएक्टिभ ब्याकप्रेसर (Backpressure), एक्टर सुपरभिजन ट्री र स्ट्रक्चर्ड कन्करेन्सी',
      question:
        'तीव्र SMS उत्पादकले सुस्त SMPP गेटवेलाई असीमित सन्देश पठाउँदा सर्भरको मेमोरी भरिई (OOM) क्र्यास हुने समस्या कसरी रोकिन्छ ? ब्याकप्रेसर, एक्टर मोडेल र स्ट्रक्चर्ड कन्करेन्सी व्याख्या गर्नुहोस् ।',
      introduction:
        'उच्च समवर्ती प्रणालीमा मेमोरी विस्फोट रोक्न गति नियन्त्रण र सुरक्षित कार्य–जीवनचक्र व्यवस्थापन अनिवार्य हुन्छ ।',
      sections: [
        [
          '१. Reactive Streams को पुल–आधारित ब्याकप्रेसर',
          'अन्धाधुन्ध धकेल्नुको सट्टा ग्राहकले **`request(n)`** मार्फत आफूले पचाउन सक्ने सङ्ख्या मात्र माग्ने **Backpressure** प्रणालीले बफर र OOM क्र्यास रोक्दछ ।',
        ],
        [
          '२. Actor Supervision Tree र Structured Concurrency',
          '**Actor Model** ले थ्रेड साझेदारी नगरी सन्देशबाट काम गर्छ र त्रुटि आए अभिभावक **Supervision Tree** ले सुरक्षित पुनःसुरु गर्छ । **Structured Concurrency** ले बाल थ्रेडको आयु अभिभावक ब्लकसँगै समाप्त पारी अनाथ थ्रेड चुहावट (Leak) अन्त्य गर्दछ ।',
        ],
      ],
      conclusion:
        'मागअनुसारको ब्याकप्रेसर, सुपरभिजन ट्री र स्ट्रक्चर्ड कन्करेन्सीले समवर्ती टेलिकम सेवाहरूलाई स्थिर र चुहावटरहित बनाउँछन् ।',
    },
    rubric: [
      ['Explained Reactive pull-based request(n) backpressure preventing downstream OOM overload.', 'पुल–आधारित request(n) ब्याकप्रेसर र OOM सुरक्षा स्पष्ट पारिएको ।'],
      ['Contrasted Actor Supervision Tree fault isolation with lexical Structured Concurrency.', 'Actor Supervision र Structured Concurrency को थ्रेड–चुहावट नियन्त्रण लेखिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5106',
    subject: 'Public Key Infrastructure & Web Security',
    marks: 5,
    sourceTitle: 'Electronic Transactions Act 2063 & NTC Syllabus — Network Security',
    sourcePath: ETA_PDF,
    en: {
      title: 'ACME Automated Certificate Lifecycle, OCSP Stapling & Certificate Transparency (CT) Logs',
      question:
        'Expired TLS certificates routinely knock out government `.gov.np` and telecom portals because manual annual renewals fail, while traditional CRL/OCSP revocation slows handshakes and leaks browsing privacy. Explain ACME, OCSP Stapling, and CT monitoring.',
      introduction:
        'Short-lived automated X.509 certificates combined with public cryptographic audit logs make web PKI both unbreakable and outage-free.',
      sections: [
        [
          '1. ACME Automation & Short-Lived X.509 Certificates',
          'Under **ETA 2063** trust frameworks, replace error-prone manual spreadsheet renewals with **ACME (RFC 8555)** validation (`HTTP-01` / `DNS-01`) automating issuance and rotation every **45–90 days** (moving toward 47-day industry cycles)—drastically shrinking compromised-key blast radius.',
        ],
        [
          '2. OCSP Stapling vs Must-Staple & Certificate Transparency (CT)',
          'Instead of browsers pinging slow CA OCSP servers on every TLS handshake (privacy leak + soft-fail trap), **OCSP Stapling** caches the CA’s signed status right inside the web server’s `ServerHello`. **Certificate Transparency (CT)** enforces public append-only Merkle logs—letting NTC detect rogue mis-issued certificates for `ntc.net.np` instantly.',
        ],
      ],
      conclusion:
        'Zero-touch ACME rotation, OCSP stapling, and real-time CT log alerts eliminate both certificate outages and stealth CA compromises.',
    },
    ne: {
      title: 'ACME स्वचालित TLS प्रमाणपत्र नवीकरण, OCSP Stapling र Certificate Transparency (CT) लग',
      question:
        'म्याद गुज्रिएका TLS प्रमाणपत्रका कारण सरकारी र टेलिकम पोर्टल अचानक बन्द हुने तथा OCSP जाँचले गति र गोपनीयता बिगार्ने समस्या छ । ACME, OCSP Stapling र CT अनुगमन कसरी समाधान गर्छन् ?',
      introduction:
        'मानवीय भूलबिनाको स्वचालित प्रमाणपत्र चक्र र सार्वजनिक अडिट लगले डिजिटल विश्वास प्रणालीलाई सुरक्षित राख्दछन् ।',
      sections: [
        [
          '१. ACME (RFC 8555) स्वचालन र छोटो–अवधि प्रमाणपत्र',
          'विद्युतीय कारोबार ऐन २०६३ को प्रमाणिकरण मर्मअनुरूप वार्षिक म्यानुअल नवीकरणको सट्टा **ACME (`DNS-01`/`HTTP-01`)** बाट ४५–९० दिनमै स्वतः प्रमाणपत्र घुमाउँदा म्याद गुज्रने दुर्घटना समाप्त हुन्छ ।',
        ],
        [
          '२. OCSP Stapling र Certificate Transparency (CT)',
          '**OCSP Stapling** ले CA को हस्ताक्षरित वैधता वेब सर्भरमै संलग्न गरी ब्राउजरको गोपनीयता र गति जोगाउँछ । **CT Merkle Logs** ले `ntc.net.np` जस्ता डोमेनमा नक्कली प्रमाणपत्र जारी भए तत्काल अलर्ट दिन्छन् ।',
        ],
      ],
      conclusion:
        'ACME स्वचालन, OCSP Stapling र CT निगरानीले वेबसाइट ठप्प हुने र गुप्त CA दुरुपयोग दुवै रोक्दछन् ।',
    },
    rubric: [
      ['Replaced manual renewals with RFC 8555 ACME short-lived certificate rotation.', 'ACME RFC 8555 स्वचालित नवीकरण र छोटो अवधि लाभ स्पष्ट पारिएको ।'],
      ['Explained OCSP Stapling handshake privacy/speed and CT Merkle log rogue-cert detection.', 'OCSP Stapling र CT लग निगरानीको भूमिका लेखिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5107',
    subject: 'Cloud-Native & Kubernetes Security',
    marks: 10,
    sourceTitle: 'NTC Level 7 Syllabus — Cloud Security & Containerization',
    sourcePath: NTC_PDF,
    en: {
      title: 'Kubernetes Pod Security Admission, eBPF Cilium Policies, Distroless Images & Falco Runtime Defense',
      question:
        'Running carrier BSS microservices on Kubernetes inside a single shared cluster creates severe container-escape and lateral-movement risks if a billing API pod gets compromised. Architect multi-layered cloud-native Kubernetes hardening.',
      introduction:
        'Kubernetes defaults prioritize developer convenience over security; carrier production clusters demand defense-in-depth from build image to kernel syscall.',
      sections: [
        [
          '1. Build & Supply-Chain Hardening: Distroless Non-Root Images',
          'Strip shells (`bash`/`sh`), `curl`, and package managers completely using **Distroless / Chainguard minimal base images** signed with Cosign and verified via admission webhooks (**Kyverno/OPA Gatekeeper**). Enforce `runAsNonRoot: true`, `allowPrivilegeEscalation: false`, dropped Linux capabilities (`ALL`), and immutable `readOnlyRootFilesystem: true`.',
        ],
        [
          '2. Cluster Isolation: Pod Security Admission (PSA) & RBAC Least Privilege',
          'Enforce the **`restricted` Pod Security Standard** across tenant namespaces blocking `hostPath`, `hostNetwork`, and privileged pods; disable automatic service-account token mounting (`automountServiceAccountToken: false`) unless pods explicitly query the API server.',
        ],
        [
          '3. Zero-Trust eBPF Networking With Cilium L3–L7 Policies',
          'Replace brittle `iptables` chains with **eBPF-powered Cilium CNI**, enforcing identity-based **L3/L4 and HTTP/gRPC L7 NetworkPolicies** (`default-deny` ingress/egress) plus transparent **WireGuard node-to-node encryption** so compromised web pods cannot probe billing databases or cloud metadata IPs (`169.254.169.254`).',
        ],
        [
          '4. Runtime Intrusion Detection With eBPF Falco',
          'Deploy **Falco** inspecting kernel syscalls via eBPF rings to trigger real-time SIEM alerts and automated pod quarantine upon shell spawns, `/etc/shadow` reads, or unexpected outbound C2 connections.',
        ],
      ],
      conclusion:
        'Distroless non-root images, Restricted PSA, eBPF Cilium L7 micro-segmentation, and Falco syscall telemetry lock down carrier Kubernetes clusters end to end.',
    },
    ne: {
      title: 'कुबरनेटिस सुरक्षा: Pod Security, eBPF Cilium नीति, Distroless इमेज र Falco रनटाइम सुरक्षा',
      question:
        'एउटै कुबरनेटिस क्लस्टरमा चल्ने टेलिकम माइक्रोसर्भिसको एउटा पड ह्याक भए पूरै क्लस्टरमा पार्श्व आक्रमण (Lateral Movement) हुने जोखिम छ । बहु–तह कुबरनेटिस सुरक्षा संरचना डिजाइन गर्नुहोस् ।',
      introduction:
        'क्लाउड–नेटिभ सुरक्षाका लागि इमेज निर्माणदेखि कन्टेनर नेटवर्क र लिनक्स कर्नेल सिस्कलसम्म तहगत प्रतिरक्षा अनिवार्य छ ।',
      sections: [
        [
          '१. Distroless गैर–रूट इमेज र कडा कन्टेनर नीति',
          '`bash`, `curl` हटाएर **Distroless** नन–रूट इमेज प्रयोग गर्ने, Kyverno बाट हस्ताक्षर जाँच्ने तथा `readOnlyRootFilesystem: true` र `drop: ALL` क्यापाबिलिटी लागू गर्ने ।',
        ],
        [
          '२. Restricted Pod Security Admission (PSA) र RBAC',
          'नेमस्पेसमा **`restricted` PSA** लागू गरी `hostPath`/`privileged` पड रोक्ने र अनावश्यक सर्विस–अकाउन्ट टोकन माउन्ट बन्द गर्ने ।',
        ],
        [
          '३. eBPF Cilium L3–L7 जिरो–ट्रस्ट नेटवर्किङ',
          'कमजोर `iptables` को सट्टा **eBPF Cilium** प्रयोग गरी डिफल्ट–डिनाइ, HTTP/gRPC L7 नीति र WireGuard इन्क्रिप्सन लागू गरी मेटाडेटा IP वा डाटाबेस पहुँच रोक्ने ।',
        ],
        [
          '४. Falco मार्फत रनटाइम सिस्कल निगरानी',
          'eBPF बाट कर्नेल सिस्कल हेर्ने **Falco** जडान गरी कन्टेनरभित्र सेल खुल्ने वा शङ्कास्पद बाह्य जडान भए तत्काल अलर्ट र क्वारेन्टाइन गर्ने ।',
        ],
      ],
      conclusion:
        'Distroless इमेज, Restricted PSA, Cilium L7 र Falco सिस्कल निगरानीले टेलिकम कुबरनेटिस क्लस्टरलाई अभेद्य बनाउँदछन् ।',
    },
    rubric: [
      ['Combined Distroless read-only non-root images with Restricted Pod Security Admission.', 'Distroless गैर–रूट इमेज र Restricted PSA नीति स्पष्ट पारिएको ।'],
      ['Applied eBPF Cilium L3–L7 default-deny policies and Falco runtime syscall monitoring.', 'eBPF Cilium L7 नेटवर्किङ र Falco रनटाइम अलर्ट समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5108',
    subject: 'Embedded & Hardware Security',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Embedded Systems & Hardware Security',
    sourcePath: NTC_PDF,
    en: {
      title: 'Hardware Root of Trust, Secure Enclaves (ARM TrustZone), JTAG Lockout & Side-Channel Defense',
      question:
        'Unattended rural 5G small-cells, FTTH ONTs, and IoT smart meters can be physically stolen or probed in the field to extract firmware keys. Explain TrustZone isolation, JTAG/SWD fuses, and DPA side-channel countermeasures.',
      introduction:
        'Physical possession enables attackers to strip PCB debug ports and measure power draw unless cryptographic secrets stay locked inside silicon roots of trust.',
      sections: [
        [
          '1. Silicon Root of Trust, ARM TrustZone & JTAG eFuse Lockout',
          'Burn public-key hashes into immutable **One-Time Programmable (OTP) eFuses** establishing **Secure Boot** from immutable ROM. Isolate subscriber keys inside **ARM TrustZone** (*Secure World* vs *Normal World* RTOS) and permanently blow **JTAG/SWD debug lock fuses** before shipping field hardware so attackers cannot dump flash memory via PCB header pins.',
        ],
        [
          '2. Defending Side-Channel Attacks (DPA/SPA Timing)',
          'To thwart **Simple/Differential Power Analysis (SPA/DPA)** measuring nanosecond current spikes to steal AES keys, implement **constant-time arithmetic** (no secret-dependent branches), hardware **Boolean Masking**, and dual-rail logic balancing power signatures.',
        ],
      ],
      conclusion:
        'OTP Secure Boot, TrustZone enclaves, blown JTAG fuses, and constant-time masking safeguard unattended telecom hardware against physical reverse engineering.',
    },
    ne: {
      title: 'हार्डवेयर रूट अफ ट्रस्ट, ARM TrustZone, JTAG फ्युज लक र साइड–च्यानल (DPA) प्रतिरक्षा',
      question:
        'दुर्गममा रहेका FTTH ONT, स्मल–सेल वा स्मार्ट मिटर भौतिक रूपमा खोलेर फर्मवेयर साँचो चोर्ने खतरा रहन्छ । TrustZone, JTAG लक र साइड–च्यानल सुरक्षा व्याख्या गर्नुहोस् ।',
      introduction:
        'फील्डमा रहेका उपकरणमा भौतिक पहुँच रोक्न नसकिने हुँदा चिपभित्रै हार्डवेयर सुरक्षा तह निर्माण गरिनुपर्दछ ।',
      sections: [
        [
          '१. OTP eFuse सिक्योर बुट, TrustZone र JTAG लक',
          'अपरिवर्तनीय **OTP eFuse** बाट **Secure Boot** चलाउने, गोप्य साँचो **ARM TrustZone** (Secure World) मा राख्ने र बिक्रीअघि **JTAG/SWD डिबग पिनको फ्युज सधैँका लागि बन्द** गर्ने ।',
        ],
        [
          '२. साइड–च्यानल (SPA/DPA) आक्रमण प्रतिरक्षा',
          'चिपको विद्युत् खपत वा समय नापेर AES साँचो चोर्ने **DPA/SPA** रोक्न **Constant-Time अल्गोरिदम** र **हार्डवेयर मास्किङ** प्रयोग गरिन्छ ।',
        ],
      ],
      conclusion:
        'Secure Boot, TrustZone, JTAG लक र मास्किङले ग्रामीण टेलिकम हार्डवेयरलाई भौतिक रिभर्स–इन्जिनियरिङबाट जोगाउँछन् ।',
    },
    rubric: [
      ['Applied OTP eFuse Secure Boot, ARM TrustZone isolation, and permanent JTAG fuse disable.', 'OTP Secure Boot, TrustZone र JTAG फ्युज लक स्पष्ट पारिएको ।'],
      ['Mitigated SPA/DPA power/timing leaks using constant-time execution and hardware masking.', 'DPA/SPA विरुद्ध Constant-Time र मास्किङ उपाय लेखिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5109',
    subject: 'AI Engineering & LLM Serving Systems',
    marks: 10,
    sourceTitle: 'NTC Level 7 Syllabus — Artificial Intelligence & Machine Learning Systems',
    sourcePath: NTC_PDF,
    en: {
      title: 'LoRA/QLoRA Fine-Tuning, vLLM PagedAttention Serving & Nepali Dialect ASR Adaptation',
      question:
        'Nepal Telecom wants to deploy an on-premise bilingual Nepali/English call-center voice & support assistant under constrained H100/L40S GPU budgets. Explain LoRA/QLoRA parameter efficiency, vLLM PagedAttention memory scaling, and Nepali ASR adaptation.',
      introduction:
        'Full 70B-parameter LLM retraining and naive KV-cache allocation exhaust sovereign data-center GPUs rapidly; modern memory-efficient training and serving close the gap.',
      sections: [
        [
          '1. LoRA & 4-Bit QLoRA Parameter-Efficient Fine-Tuning',
          'Full fine-tuning of a 70B model requires >1 TB VRAM for optimizer states/gradients. **LoRA (Low-Rank Adaptation)** freezes pretrained weights $W_0$ and trains compact rank-$r$ matrices ($\\Delta W = B A$, where $r \\ll d$), slashing trainable parameters by >99%. **QLoRA** quantizes frozen base weights to **4-bit NormalFloat (NF4)** with Double Quantization and Paged Optimizers, fine-tuning 70B models inside a single 48 GB GPU.',
        ],
        [
          '2. High-Throughput LLM Inference: vLLM Continuous Batching & PagedAttention',
          'In naive serving, pre-allocating contiguous max-sequence **KV-Cache** buffers wastes **60–80% of GPU VRAM** to fragmentation. **vLLM PagedAttention** partitions KV blocks into non-contiguous virtual pages—mirroring OS virtual memory—paired with **Continuous Batching** and FlashAttention-2 to multiply concurrent telecom chat throughput **4–10×**.',
        ],
        [
          '3. Nepali + Mixed Code-Switched ("Nepanglish") ASR Engineering',
          'Telecom callers mix Nepali, Maithili/Tharu accents, and English technical nouns (*"router red batti balyo"*). Fine-tune **Whisper / Conformer ASR** using **SpecAugment** noise profiles matching 8 kHz PSTN telephony, custom BPE Devanagari + Latin vocabulary, and **CTC + Attention rescoring**.',
        ],
        [
          '4. Guardrails & PII Scrubbing at Inference Edge',
          'Apply streaming NER redaction stripping citizens’ Citizenship/bank details before logging call transcripts for retraining.',
        ],
      ],
      conclusion:
        'NF4 QLoRA adaptation, vLLM PagedAttention serving, and telephony-tuned Nepali ASR unlock affordable sovereign AI inside NTC’s own data center.',
    },
    ne: {
      title: 'LoRA/QLoRA फाइन–ट्युनिङ, vLLM PagedAttention सर्भिङ र नेपाली भाषी ASR अनुकूलन',
      question:
        'नेपाल टेलिकमको आफ्नै डेटा सेन्टरमा सीमित GPU भित्र नेपाली–अङ्ग्रेजी ग्राहक सेवा भ्वाइस/च्याट सहायक चलाउन LoRA/QLoRA, vLLM PagedAttention र नेपाली ASR प्रणाली कसरी डिजाइन गर्नुहुन्छ ?',
      introduction:
        'पूर्ण LLM तालिम र परम्परागत KV–क्यासले विशाल GPU मेमोरी सिध्याउने हुँदा आधुनिक मेमोरी–कुशल तालिम र सर्भिङ प्रविधि अनिवार्य छन् ।',
      sections: [
        [
          '१. LoRA र ४–बिट QLoRA तालिम दक्षता',
          '**LoRA** ले मूल तौल फ्रिज गरी सानो लो–र्‍याङ्क म्याट्रिक्स ($BA$) मात्र सिकाएर ९९% प्यारामिटर घटाउँछ । **QLoRA** ले आधार मोडेललाई **४–बिट NF4** मा राखेर ४८ GB GPU मै विशाल मोडेल फाइन–ट्युन गर्न दिन्छ ।',
        ],
        [
          '२. vLLM PagedAttention र Continuous Batching',
          'पुरानो तरिकाले ६०–८०% VRAM खेर फाल्ने समस्या हटाउन OS को भर्चुअल मेमोरीजस्तै **PagedAttention** ले KV–क्यासलाई स–साना पेजमा बाँडी Continuous Batching सहित थ्रुपुट **४–१० गुणा** बढाउँछ ।',
        ],
        [
          '३. टेलिफोनी र मिश्रित "नेपङ्ग्लिस" नेपाली ASR',
          '८ kHz फोन ध्वनि र स्थानीय लवजअनुसार **Whisper/Conformer** लाई SpecAugment र देवनागरी–रोमन शब्दावलीमा तालिम दिनुपर्दछ ।',
        ],
        [
          '४. PII गोपनीयता सफाइ',
          'कल ट्रान्सक्रिप्ट सुरक्षित गर्नुअघि ग्राहकको नागरिकता/बैङ्क विवरण स्वचालित रूपमा लुकाउने (Redaction) राखिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'QLoRA, PagedAttention र ८ kHz नेपाली ASR ले नेपाल टेलिकमलाई कम GPU खर्चमै स्वदेशी AI सेवा सञ्चालन गर्न सक्षम बनाउँछन् ।',
    },
    rubric: [
      ['Explained LoRA low-rank BA matrices and 4-bit NF4 QLoRA VRAM reduction.', 'LoRA र ४–बिट NF4 QLoRA को मेमोरी बचत स्पष्ट पारिएको ।'],
      ['Detailed vLLM PagedAttention virtual KV paging plus 8 kHz code-switched Nepali ASR tuning.', 'PagedAttention भर्चुअल KV पेज र ८ kHz नेपाली ASR अनुकूलन समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5110',
    subject: 'Telecom Regulation, Spectrum & Safety',
    marks: 5,
    sourceTitle: 'Radio Act 2014, Nepal Telecom Act 2053 & NTA Spectrum / Type-Approval Rules',
    sourcePath: NTC_PDF,
    en: {
      title: 'ITU-R Radio Regulations, Nepal Spectrum Table, NTA Type Approval & EMF Radiation Audits',
      question:
        'Before NTC launches a new 5G mmWave/3.5 GHz band or imports thousands of customer CPE routers, it must satisfy strict ITU-R and NTA compliance rules. Summarize spectrum coordination, Type Approval, and EMF radiation limits.',
      introduction:
        'Harmonized radio governance prevents cross-border frequency interference along open Nepal–India/China borders while guaranteeing equipment safety.',
      sections: [
        [
          '1. ITU-R Region 3 Allocation & Cross-Border Coordination',
          'Under **Radio Act 2014** and **Nepal’s National Frequency Allocation Table** aligned with **ITU-R Region 3**, mobile/satellite operators must coordinate border-zone base-station azimuths, TDD synchronization frames, and power flux density cleanly with Indian/Chinese neighbors to prevent mutual adjacent-channel interference.',
        ],
        [
          '2. Mandatory NTA Type Approval & Public EMF/SAR Audits',
          'Every radio transceiver (BTS, Wi-Fi 6E router, IoT node) requires **NTA Type Approval** verifying EMC compatibility, SAR limits, and locked permitted frequency masks before customs release. Operators must also certify **ICNIRP Electromagnetic Field (EMF)** compliance on school/hospital rooftop towers via periodic spectrum-analyzer drive audits.',
        ],
      ],
      conclusion:
        'ITU Region 3 border alignment, strict NTA Type Approval, and transparent ICNIRP EMF audits safeguard interference-free networks and public confidence.',
    },
    ne: {
      title: 'ITU-R रेडियो नियमन, नेपाल स्पेक्ट्रम तालिका, NTA टाइप एप्रुभल र EMF विकिरण परीक्षण',
      question:
        'नयाँ 5G ब्यान्ड वा हजारौँ राउटर/CPE आयात र टावर जडान गर्दा नेपाल दूरसञ्चार प्राधिकरण (NTA) र ITU-R का कस्ता नियामक तथा विकिरण सुरक्षा मापदण्ड पूरा गर्नुपर्दछ ?',
      introduction:
        'सीमावर्ती फ्रिक्वेन्सी हस्तक्षेप रोक्न र जनस्वास्थ्यमा विकिरण विश्वास कायम राख्न कडा रेडियो नियमन पालना अनिवार्य छ ।',
      sections: [
        [
          '१. ITU-R क्षेत्र–३ तालमेल र सीमावर्ती फ्रिक्वेन्सी समन्वय',
          'रेडियो ऐन २०१४ र **राष्ट्रिय फ्रिक्वेन्सी बाँडफाँड तालिका (ITU-R Region 3)** अनुसार भारत र चीनको सीमामा टावर एन्टेना र TDD फ्रेम समन्वय गरी पारस्परिक हस्तक्षेप रोक्नुपर्दछ ।',
        ],
        [
          '२. NTA टाइप एप्रुभल र ICNIRP EMF विकिरण परीक्षण',
          'भन्सार छुटाउनुअघि नै प्रत्येक राउटर/BTS को **NTA Type Approval** (अनुमत ब्यान्ड र EMC/SAR जाँच) तथा विद्यालय–अस्पताल नजिकका टावरमा नियमित **ICNIRP EMF विकिरण मापन** प्रमाणित गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सीमावर्ती समन्वय, NTA टाइप एप्रुभल र पारदर्शी EMF परीक्षणले स्वच्छ स्पेक्ट्रम र जनविश्वास सुनिश्चित गर्दछन् ।',
    },
    rubric: [
      ['Connected Radio Act 2014 and ITU-R Region 3 border frequency/TDD coordination.', 'रेडियो ऐन, ITU-R क्षेत्र–३ र सीमावर्ती फ्रिक्वेन्सी समन्वय उल्लेख गरिएको ।'],
      ['Detailed NTA Type Approval device verification and periodic ICNIRP EMF rooftop audits.', 'NTA टाइप एप्रुभल र ICNIRP EMF विकिरण मापन समेटिएको ।'],
    ],
  }),
];
