import type { WrittenQuestion } from './types';

const COMP_TECH_PHASE2_PDF =
  'https://psc.gov.np/site_uploads/course/20231110070338654dd5cad73731.pdf';
const ETA_2063_PDF =
  'https://giwmscdnone.gov.np/media/pdf_upload/15.%20%E0%A4%B5%E0%A4%BF%E0%A4%A6%E0%A5%8D%E0%A4%AF%E0%A5%81%E0%A4%A4%E0%A5%80%E0%A4%AF%20(%E0%A4%87%E0%A4%B2%E0%A5%87%E0%A4%95%E0%A5%8D%E0%A4%9F%E0%A5%8D%E0%A4%B0%E0%A5%8B%E0%A4%A8%E0%A4%BF%E0%A4%95)%20%E0%A4%95%E0%A4%BE%E0%A4%B0%E0%A5%8B%E0%A4%AC%E0%A4%BE%E0%A4%B0%20%E0%A4%90%E0%A4%A8%2C%20%E0%A5%A8%E0%A5%A6%E0%A5%AC%E0%A5%A9_jkxllj0.pdf';

export const NTC_EXTRA_2_QUESTIONS: WrittenQuestion[] = [
  {
    id: 'PSC-WR-520',
    paper: 'NTC Paper II: Computer Engineering',
    subject: 'IMS Voice Core & Signaling',
    postTarget: 'NTC Computer Engineer (Level 7)',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Nepal IT Officer & Telecom Systems Reference Syllabus (Paper II)',
    sourcePath: COMP_TECH_PHASE2_PDF,
    en: {
      title: 'VoLTE/VoNR IMS Signaling (SIP/RTP/Diameter), eSRVCC & QoS Prioritization',
      question:
        'Explain the end-to-end SIP/SDP call setup and Diameter AAA/PCC signaling flow across IMS (P-CSCF, I-CSCF, S-CSCF, HSS) for VoLTE/VoNR voice calls, and detail how QoS Class Identifiers (QCI 1/5) and eSRVCC prevent call drops along Nepal’s highway corridors.',
      marksAllocation: '5 + 5 = 10 Marks',
      introduction:
        'Transitioning voice off legacy 2G/3G circuit switching onto all-IP 4G VoLTE and 5G VoNR requires deterministic IMS signaling and dedicated real-time RTP bearers that stay uninterrupted under heavy data congestion.',
      sections: [
        {
          heading: '1. IMS Call Control & Signaling Flow (SIP & Diameter)',
          points: [
            'CSCF triad & HSS: UE registers via SIP REGISTER through P-CSCF (edge proxy/IPsec), I-CSCF queries HSS over Diameter Cx to locate S-CSCF (session brain), which triggers TAS/online charging via Diameter Ro/Rx.',
            'Call establishment & media: SIP INVITE carries SDP codec offers (AMR-WB/EVS); Policy Control (PCRF/PCF) authorizes dedicated media bearers via Diameter Rx before 183 Session Progress, PRACK, 200 OK, and direct RTP/SRTP voice streaming.',
          ],
        },
        {
          heading: '2. Dedicated QoS Bearers & eSRVCC Continuity',
          points: [
            'QCI / 5QI Prioritization: Assign QCI-5 (strict signaling priority) to SIP messages and QCI-1 (Guaranteed Bit Rate, <100 ms PDB, <1% packet loss) to RTP voice packets—protecting voice clarity even when QCI-9 data is saturated.',
            'eSRVCC Handover: When a moving subscriber drives from 4G LTE into a 2G/3G-only mountain pocket, ATCF/ATGW anchors media and executes Enhanced Single Radio Voice Call Continuity (eSRVCC) under 300 ms without dropping the active call.',
          ],
        },
      ],
      conclusion:
        'Strict QCI-1/5 QoS separation paired with fast eSRVCC handover enables reliable carrier voice quality even across Nepal’s challenging terrain.',
    },
    ne: {
      title: 'VoLTE/VoNR IMS सिग्नलिङ (SIP/RTP/Diameter), QoS र eSRVCC निरन्तरता',
      question:
        'VoLTE/VoNR भ्वाइस कलका लागि IMS नोडहरू (P-CSCF, I-CSCF, S-CSCF, HSS) बीचको SIP/SDP र Diameter सिग्नलिङ प्रवाह व्याख्या गर्दै नेपालका राजमार्गमा कल नकाटिन QCI 1/5 प्राथमिकता र eSRVCC ले कसरी काम गर्दछन्, स्पष्ट पार्नुहोस् ।',
      marksAllocation: '५ + ५ = १० अङ्क',
      introduction:
        'पुरानो २जी/३जी सर्किट स्विचिङबाट अल–आईपी ४जी VoLTE र ५जी VoNR मा कल सेवा सार्दा डेटा ट्राफिक भिडभाडबीच पनि स्पष्ट आवाज र निर्बाध ह्यान्डओभर सुनिश्चित गर्नुपर्दछ ।',
      sections: [
        {
          heading: '१. IMS सिग्नलिङ प्रवाह (SIP र Diameter)',
          points: [
            'CSCF र HSS समन्वय: मोबाइलले P-CSCF मार्फत SIP REGISTER पठाउँछ, I-CSCF ले Diameter Cx बाट HSS सँग सोधपुछ गरी S-CSCF तोक्छ र चार्जिङ/नीति नियन्त्रणका लागि Diameter Ro/Rx प्रयोग हुन्छ ।',
            'कल र मिडिया स्थापना: SIP INVITE भित्र SDP मार्फत कोडेक (EVS/AMR-WB) तय भई PCRF/PCF ले समर्पित बेयरर स्वीकृत गरेपछि RTP भ्वाइस स्ट्रिम सुरु हुन्छ ।',
          ],
        },
        {
          heading: '२. QCI QoS प्राथमिकता र eSRVCC ह्यान्डओभर',
          points: [
            'QCI-5 र QCI-1: SIP सिग्नलिङलाई QCI-5 र वास्तविक भ्वाइस RTP प्याकेटलाई ग्यारेन्टी बिट–दर भएको QCI-1 (<१०० ms विलम्बता) दिनाले इन्टरनेट भिडमा पनि कल स्पष्ट रहन्छ ।',
            'eSRVCC: ४जी क्षेत्रबाट ३जी/२जी मात्र भएको पहाडी खण्डमा गाडी चल्दा eSRVCC ले ३०० मिलिसेकेन्डभित्रै सक्रिय कल नटुट्ने गरी स्विच गर्दछ ।',
          ],
        },
      ],
      conclusion:
        'समर्पित QCI-1/5 नीति र द्रुत eSRVCC ह्यान्डओभरले नेपालको जटिल भूगोलमा पनि भरपर्दो VoLTE/VoNR सेवा सम्भव बनाउँछ ।',
    },
    rubric: [
      {
        en: 'Accurately traced P/I/S-CSCF, HSS Diameter Cx/Rx/Ro, SIP INVITE/SDP, and RTP bearer flow.',
        ne: 'P/I/S-CSCF, HSS Diameter Cx/Rx/Ro, SIP/SDP र RTP प्रवाह सही व्याख्या गरिएको ।',
      },
      {
        en: 'Explained QCI-5 signaling vs QCI-1 GBR voice priority and <300ms eSRVCC highway handover.',
        ne: 'QCI-5/QCI-1 प्राथमिकता र eSRVCC ह्यान्डओभर स्पष्ट पारिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-521',
    paper: 'NTC Paper II: Computer Engineering',
    subject: 'Cybersecurity Operations & Incident Response',
    postTarget: 'NTC Computer Engineer (Level 7)',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Nepal IT Officer & Telecom Systems Reference Syllabus (Paper II)',
    sourcePath: COMP_TECH_PHASE2_PDF,
    en: {
      title: 'Zero-Day Incident Response, SOC/SIEM Architecture & Ransomware Containment',
      question:
        'Critical national telecom and banking networks face sophisticated ransomware and zero-day APT intrusions. Design a 24/7 SOC/SIEM + SOAR telemetry pipeline and walk through the NIST SP 800-61 incident-response playbook to contain, eradicate, and recover from an active enterprise ransomware attack.',
      marksAllocation: '5 + 5 = 10 Marks',
      introduction:
        'Because perimeter firewalls alone cannot stop zero-day exploits or phished admin credentials, resilient telecom operators assume breach and optimize Mean-Time-to-Detect (MTTD) and Contain (MTTC).',
      sections: [
        {
          heading: '1. Telecom SOC/SIEM, EDR & SOAR Detection Architecture',
          points: [
            'Unified telemetry ingestion: Stream firewall, BGP NetFlow, Linux/Windows auditd, Active Directory Kerberos tickets, Kubernetes logs, and Endpoint Detection & Response (EDR) behavioral telemetry into SIEM correlation rules mapped to MITRE ATT&CK.',
            'Automated SOAR enrichment: Auto-correlate suspicious lateral movement (PsExec, Mimikatz LSASS dumps, abnormal DNS C2 beacons) with MISP threat intel and trigger guarded playbooks.',
          ],
        },
        {
          heading: '2. NIST SP 800-61 Ransomware Containment & Recovery Playbook',
          points: [
            'Preparation & Rapid Containment: Isolate compromised VLANs/endpoints via EDR host-quarantine immediately (preserving RAM volatile memory—never abruptly powering off active forensic hosts), revoke compromised AD Kerberos krbtgt tickets twice, and sever C2 egress.',
            'Eradication & Clean Recovery: Patch initial zero-day/VPN entry vector, rebuild infected servers from verified golden IaC images (never simply decrypting attacker-tainted OS hosts), restore databases from offline immutable WORM backups, and conduct post-incident lessons learned with NTA/CERT reporting.',
          ],
        },
      ],
      conclusion:
        'MITRE-mapped EDR/SIEM visibility paired with disciplined NIST isolation and immutable IaC rebuilds defeats ransomware without paying extortion.',
    },
    ne: {
      title: 'जिरो–डे साइबर प्रतिकार्य, SOC/SIEM प्रणाली र र्‍यानसमवेयर नियन्त्रण कार्यविधि',
      question:
        'राष्ट्रिय दूरसञ्चार र वित्तीय प्रणालीमा जिरो–डे APT तथा र्‍यानसमवेयर आक्रमणको खतरा बढ्दो छ । २४/७ SOC/SIEM तथा SOAR अनुगमन संरचना डिजाइन गर्दै सक्रिय र्‍यानसमवेयर आक्रमण नियन्त्रण गर्न NIST SP 800-61 प्रतिकार्य चरणहरू प्रस्तुत गर्नुहोस् ।',
      marksAllocation: '५ + ५ = १० अङ्क',
      introduction:
        'केवल फायरवालले जिरो–डे आक्रमण रोक्न नसक्ने हुँदा छिटो पहिचान (MTTD) र तत्काल नियन्त्रण (MTTC) गर्न सक्रिय SOC/EDR क्षमता अनिवार्य छ ।',
      sections: [
        {
          heading: '१. SOC/SIEM, EDR र SOAR अनुगमन संरचना',
          points: [
            'एकीकृत लग र MITRE ATT&CK म्यापिङ: फायरवाल, NetFlow, Active Directory, सर्भर लग र EDR व्यवहारगत टेलिमेट्रीलाई SIEM मा ल्याई अनधिकृत पार्श्व गति (Lateral Movement) र C2 ट्राफिक तुरुन्त पहिचान गर्ने ।',
            'SOAR स्वचालन: शङ्कास्पद IP वा खाता पहिचान हुनासाथ खतरा गुप्तचर (MISP) सँग भिडाई तत्काल चेतावनी तथा अलगाव ट्रिगर गर्ने ।',
          ],
        },
        {
          heading: '२. NIST SP 800-61 र्‍यानसमवेयर नियन्त्रण र पुनरुत्थान',
          points: [
            'तत्काल अलगाव (Containment): सङ्क्रमित होस्टको VLAN/नेटवर्क EDR बाट तत्काल अलग गर्ने (फरेन्सिक RAM जोगाउन सिधै पावर अफ नगर्ने), सम्झौता भएका AD क्रेडेन्सियल र `krbtgt` कुञ्जी रिसेट गर्ने ।',
            'उन्मूलन र स्वच्छ पुनरुत्थान: सुरुआती सुरक्षा छिद्र टाल्ने, सङ्क्रमित सर्भरलाई सुरक्षित Golden IaC छविबाट पुनःनिर्माण गर्ने र अपरिवर्तनीय (Immutable) ब्याकअपबाट डेटा पुनर्स्थापना गरी नियामक/CERT मा प्रतिवेदन गर्ने ।',
          ],
        },
      ],
      conclusion:
        'MITRE आधारित EDR/SIEM निगरानी, तत्काल नेटवर्क अलगाव र अपरिवर्तनीय ब्याकअप पुनरुत्थानले र्‍यानसमवेयरलाई फिरौती नतिरी परास्त गर्दछ ।',
    },
    rubric: [
      {
        en: 'Designed unified firewall/AD/EDR/NetFlow SIEM ingestion mapped to MITRE ATT&CK + SOAR playbooks.',
        ne: 'EDR/AD/NetFlow लग SIEM र MITRE ATT&CK/SOAR संरचना डिजाइन गरिएको ।',
      },
      {
        en: 'Followed NIST SP 800-61 (VLAN quarantine preserving RAM, AD reset, patch entry, golden rebuild, immutable restore).',
        ne: 'NIST SP 800-61 (RAM जोगाउँदै अलगाव, AD रिसेट, स्वच्छ पुनर्निर्माण र Immutable ब्याकअप) क्रमबद्ध समेटिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-522',
    paper: 'NTC Paper II: Computer Engineering',
    subject: 'Data Engineering & Real-Time Streaming',
    postTarget: 'NTC Computer Engineer (Level 7)',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Nepal IT Officer & Telecom Systems Reference Syllabus (Paper II)',
    sourcePath: COMP_TECH_PHASE2_PDF,
    en: {
      title: 'Medallion Lakehouse Architecture & Real-Time Apache Kafka CDR Streaming',
      question:
        'Contrast Star-Schema OLAP Data Warehouses with modern Apache Iceberg/Delta Lakehouse (Bronze–Silver–Gold Medallion) architectures, and explain how Apache Kafka handles billions of daily telecom CDR events with exactly-once delivery guarantees.',
      marksAllocation: '2.5 + 2.5 = 5 Marks',
      introduction:
        'Telecom operators must unify high-velocity real-time CDR mediation with historical revenue-assurance BI analytics without duplicating fragile ETL pipelines.',
      sections: [
        {
          heading: '1. Star-Schema Data Warehouse vs Medallion Lakehouse',
          points: [
            'Star Schema vs Lakehouse: Traditional OLAP warehouses enforce strict schema-on-write Fact/Dimension tables on costly storage, whereas open Lakehouses (Parquet + Apache Iceberg/Delta Lake) layer ACID transactions and schema evolution directly over cheap object storage across Bronze (raw ingestion), Silver (deduplicated/conformed), and Gold (aggregated BI/ML star marts).',
          ],
        },
        {
          heading: '2. High-Throughput Kafka CDR Streaming',
          points: [
            'Partition CDR topics by MSISDN/cell-tower key for ordered parallel consumers, retain immutable logs for replayability, and pair idempotent producers with transactional consumer offsets (or Flink checkpointing) to achieve end-to-end exactly-once CDR mediation.',
          ],
        },
      ],
      conclusion:
        'Kafka streaming feeding a Bronze–Silver–Gold Iceberg Lakehouse unifies real-time billing alerts with cost-effective historical BI.',
    },
    ne: {
      title: 'मेडालियन लेकहाउस (Lakehouse) र वास्तविक–समय Apache Kafka CDR स्ट्रिमिङ',
      question:
        'परम्परागत Star-Schema डेटा वेयरहाउस र आधुनिक Bronze–Silver–Gold Medallion Lakehouse बीच तुलना गर्दै दैनिक अर्बौं टेलिकम CDR इभेन्टहरूमा Apache Kafka ले Exactly-Once प्रशोधन कसरी सुनिश्चित गर्दछ, स्पष्ट पार्नुहोस् ।',
      marksAllocation: '२.५ + २.५ = ५ अङ्क',
      introduction:
        'टेलिकम नेटवर्कमा वास्तविक–समय कल रेकर्ड (CDR) मध्यस्थता र ऐतिहासिक व्यावसायिक विश्लेषणलाई एकै मितव्ययी प्लेटफर्ममा जोड्न आधुनिक स्ट्रिमिङ र लेकहाउस प्रणाली प्रयोग गरिन्छ ।',
      sections: [
        {
          heading: '१. Star-Schema वेयरहाउस र Medallion Lakehouse',
          points: [
            'Star Schema ले महँगो भण्डारणमा कडा Fact/Dimension तालिका राख्दछ भने Iceberg/Delta Lakehouse ले सस्तो अब्जेक्ट स्टोरेजमै ACID ट्रान्जेक्सनसहित Bronze (कच्चा), Silver (सफा/एकीकृत) र Gold (BI/ML तालिका) तह प्रदान गर्दछ ।',
          ],
        },
        {
          heading: '२. Kafka मा Exactly-Once CDR स्ट्रिमिङ',
          points: [
            'MSISDN कुञ्जीअनुसार टपिक पार्टिसनिङ गरी समानान्तर प्रशोधन गर्ने तथा Idempotent Producer र ट्रान्जेक्सनल कन्ज्युमर चेकपोइन्टिङ (Flink) बाट दोहोरो गणनाबिना Exactly-Once डेलिभरी सुनिश्चित गरिन्छ ।',
          ],
        },
      ],
      conclusion:
        'Kafka स्ट्रिमिङ र Bronze–Silver–Gold लेकहाउसले वास्तविक–समय अलर्ट र दीर्घकालीन राजस्व विश्लेषण एउटै आर्किटेक्चरमा सम्भव बनाउँछ ।',
    },
    rubric: [
      {
        en: 'Contrasted Star-Schema OLAP vs Parquet/Iceberg Bronze-Silver-Gold ACID Lakehouse.',
        ne: 'Star-Schema र Bronze-Silver-Gold ACID Lakehouse को तुलना गरिएको ।',
      },
      {
        en: 'Explained Kafka partitioning by key, replay log, idempotent producers, and transactional offsets.',
        ne: 'Kafka पार्टिसनिङ, Idempotent Producer र Exactly-Once चेकपोइन्ट स्पष्ट पारिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-523',
    paper: 'NTC Paper II: Computer Engineering',
    subject: 'Distributed Systems & Fault Tolerance',
    postTarget: 'NTC Computer Engineer (Level 7)',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Nepal IT Officer & Telecom Systems Reference Syllabus (Paper II)',
    sourcePath: COMP_TECH_PHASE2_PDF,
    en: {
      title: 'Distributed Consensus (Raft & Paxos), Quorum Replication & Split-Brain Prevention',
      question:
        'Explain why distributed control planes (Kubernetes etcd, HLR/UDM subscriber metadata, distributed locks) require consensus algorithms rather than naive primary-backup replication. Detail Raft’s leader election, log replication, and safety invariants, and explain how odd-numbered quorums and fencing tokens prevent split-brain.',
      marksAllocation: '5 + 5 = 10 Marks',
      introduction:
        'Asynchronous networks drop and delay packets arbitrarily; without mathematical consensus, network partitions cause two nodes to claim leadership simultaneously and silently corrupt subscriber state.',
      sections: [
        {
          heading: '1. Raft Consensus Mechanics vs Naive Primary-Backup',
          points: [
            'Why naive replication fails: Without quorum consensus, an isolated primary keeps accepting stale writes during a partition while a promoted backup accepts conflicting writes ("split-brain").',
            'Raft decomposition (understandable Paxos equivalent): Elects one Leader per monotonically increasing Term via randomized election timeouts (`>= floor(N/2)+1` majority votes); all writes flow through the Leader via `AppendEntries`, committing only once replicated to a majority quorum while enforcing Log Matching and Leader Completeness (only candidates with up-to-date logs win election).',
          ],
        },
        {
          heading: '2. Split-Brain Prevention & Fencing Tokens',
          points: [
            'Odd-numbered quorums (3, 5, 7 nodes): A 5-node cluster across 3 sites tolerates `(N-1)/2 = 2` node/link failures while ensuring any two majorities strictly overlap—making dual leaders mathematically impossible.',
            'Fencing tokens & STONITH: Because GC pauses can briefly wake an old leader unaware it lost its lease, storage/lock servers verify a monotonically increasing Raft Term/Fencing Token and reject stale lower tokens outright.',
          ],
        },
      ],
      conclusion:
        'Majority quorum overlap in odd-numbered Raft clusters coupled with monotonic fencing tokens ensures strict linearizable state under partitions.',
    },
    ne: {
      title: 'वितरित सहमति (Raft/Paxos), कोरम रेप्लिकेसन र Split-Brain रोकथाम',
      question:
        'Kubernetes etcd र ग्राहक डेटाबेसजस्ता वितरित प्रणालीमा साधारण प्राइमरी–ब्याकअपको सट्टा Raft/Paxos सहमति अल्गोरिदम किन चाहिन्छ ? Raft को लिडर छनोट र लग रेप्लिकेसन व्याख्या गर्दै बिजोर कोरम र फेन्सिङ टोकनले Split-Brain कसरी रोक्दछन्, स्पष्ट पार्नुहोस् ।',
      marksAllocation: '५ + ५ = १० अङ्क',
      introduction:
        'असमकालिक (Asynchronous) नेटवर्क टुट्दा दुई नोडले एकैपटक आफूलाई लिडर ठान्ने समस्या (Split-Brain) बाट डेटा भ्रष्टाचार रोक्न वितरित सहमति अल्गोरिदम अपरिहार्य हुन्छ ।',
      sections: [
        {
          heading: '१. Raft सहमति संयन्त्र र साधारण रेप्लिकेसनको सीमा',
          points: [
            'साधारण रेप्लिकेसनको कमजोरी: नेटवर्क विभाजन हुँदा अलग भएको पुरानो प्राइमरी र नयाँ ब्याकअप दुवैले फरक–फरक डेटा लेखी असङ्गति पैदा गर्दछन् ।',
            'Raft प्रक्रिया: अनियमित टाइमआउट र बढ्दो Term सङ्ख्याबाट बहुमत मत (`N/2 + 1`) पाउने एक लिडर छानिन्छ; अद्यावधिक लग भएको नोडले मात्र चुनाव जित्ने र बहुमत नोडमा `AppendEntries` लेखिएपछि मात्र कमिट हुने नियमले सुरक्षा जोगाउँछ ।',
          ],
        },
        {
          heading: '२. बिजोर कोरम र फेन्सिङ टोकनबाट Split-Brain रोकथाम',
          points: [
            'बिजोर नोड (३, ५, ७): ५-नोड क्लस्टरले २ नोड असफलता सहन्छ र कुनै पनि दुई बहुमत समूहमा कम्तीमा एक साझा नोड पर्ने हुँदा एकै Term मा दुई लिडर असम्भव हुन्छ ।',
            'फेन्सिङ टोकन (Fencing Tokens): GC पजका कारण पुरानो लिडर ब्युँझिएमा भण्डारण तहले बढ्दो Term टोकन जाँची पुरानो लिडरको लेखाइ अस्वीकार गर्दछ ।',
          ],
        },
      ],
      conclusion:
        'बिजोर कोरम बहुमत र बढ्दो फेन्सिङ टोकनसहितको Raft/Paxos संरचनाले नेटवर्क विभाजनका बेला पनि डेटा शुद्धता अक्षुण्ण राख्दछ ।',
    },
    rubric: [
      {
        en: 'Explained Raft terms, randomized leader election, majority AppendEntries commit, and log completeness safety.',
        ne: 'Raft Term, लिडर छनोट, बहुमत AppendEntries र लग पूर्णता सुरक्षा व्याख्या गरिएको ।',
      },
      {
        en: 'Demonstrated odd quorum intersection `(N-1)/2` fault tolerance and monotonic fencing tokens.',
        ne: 'बिजोर कोरम प्रतिच्छेदन र फेन्सिङ टोकनबाट Split-Brain रोकथाम स्पष्ट पारिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-524',
    paper: 'NTC Paper II: Computer Engineering',
    subject: 'Web, Mobile & API Security',
    postTarget: 'NTC Computer Engineer (Level 7)',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Nepal IT Officer & Telecom Systems Reference Syllabus (Paper II)',
    sourcePath: COMP_TECH_PHASE2_PDF,
    en: {
      title: 'OWASP Top 10 & API Security: Hardening Telecom Self-Care & Payment Gateways',
      question:
        'Mobile self-care apps and e-governance portals in Nepal frequently suffer from Broken Object Level Authorization (BOLA/IDOR), OTP brute-forcing, and injection flaws. Detail top OWASP Web/API risks and design a defense-in-depth architecture using OAuth 2.0 + PKCE, OIDC, JWT hygiene, and API Gateway throttling.',
      marksAllocation: '4 + 6 = 10 Marks',
      introduction:
        'As telecom services expose REST/GraphQL APIs to millions of mobile apps and third-party wallets, every unvalidated parameter or weak token check becomes an immediate subscriber privacy breach.',
      sections: [
        {
          heading: '1. Critical OWASP Web & API Top-10 Vulnerabilities',
          points: [
            'Broken Object Level Authorization (BOLA / IDOR): Changing `/api/bills?msisdn=9841...` leaks another citizen’s call records or recharge history when the backend forgets server-side ownership checks.',
            'Broken Authentication, Injection & SSRF: Weak 4-digit OTP brute-forcing without exponential backoff, unsanitized SQL/NoSQL queries, XSS from unescaped output, and Server-Side Request Forgery against internal cloud metadata.',
          ],
        },
        {
          heading: '2. Defense-in-Depth API Security Architecture',
          points: [
            'OAuth 2.0 Authorization Code + PKCE & OIDC: Eliminate legacy implicit/password flows in mobile apps; bind sessions via short-lived RS256/EdDSA JWT access tokens (`aud`/`iss`/`exp` strictly validated) paired with rotating HttpOnly/Secure refresh tokens.',
            'Gateway Rate-Limiting & Server-Side AuthZ: Enforce WAF + Redis token-bucket rate limits on OTP/login endpoints, check `token.sub === resource.ownerId` on every object handler, use strict parameterized queries, and enforce strict Content-Security-Policy (CSP) headers.',
          ],
        },
      ],
      conclusion:
        'Object-level authorization checks on every API endpoint, OAuth 2.0 PKCE tokens, and gateway throttling harden citizen and telecom portals end-to-end.',
    },
    ne: {
      title: 'OWASP Top 10, OAuth 2.0 PKCE/OIDC र एपीआई गेटवे सुरक्षा सुदृढीकरण',
      question:
        'नेपालका मोबाइल सेल्फ–केयर एप र ई–गभर्नेन्स पोर्टलहरूमा BOLA (IDOR), OTP ब्रुट–फोर्स र इन्जेक्सन कमजोरी बारम्बार देखिन्छन् । प्रमुख OWASP वेब/एपीआई जोखिमहरू उल्लेख गर्दै OAuth 2.0 + PKCE, OIDC र एपीआई गेटवे रेट–लिमिटिङमा आधारित सुरक्षा संरचना डिजाइन गर्नुहोस् ।',
      marksAllocation: '४ + ६ = १० अङ्क',
      introduction:
        'लाखौँ प्रयोगकर्ताले प्रयोग गर्ने मोबाइल एप र भुक्तानी गेटवेका REST/GraphQL एपीआईहरूमा सानो प्रमाणीकरण त्रुटिले ठूलो गोपनीयता र वित्तीय क्षति निम्त्याउँछ ।',
      sections: [
        {
          heading: '१. प्रमुख OWASP वेब तथा एपीआई जोखिमहरू',
          points: [
            'Broken Object Level Authorization (BOLA/IDOR): एपीआईमा `/api/bills?id=...` फेरेर अरू ग्राहकको विवरण हेर्न मिल्नु (सर्भरमा स्वामित्व जाँच नहुनु) ।',
            'कमजोर प्रमाणीकरण, इन्जेक्सन र SSRF: OTP प्रयासमा सीमा नहुनु, SQL इन्जेक्सन, XSS र आन्तरिक सर्भरमा प्रहार गर्ने SSRF कमजोरी ।',
          ],
        },
        {
          heading: '२. बहु–स्तरीय एपीआई सुरक्षा संरचना',
          points: [
            'OAuth 2.0 + PKCE र OIDC: मोबाइल एपमा PKCE सहित Auth-Code प्रवाह लागू गरी छोटो अवधिको RS256/EdDSA JWT र सुरक्षित रिफ्रेस टोकन प्रयोग गर्ने ।',
            'एपीआई गेटवे रेट–लिमिटिङ र सर्भर–साइड जाँच: WAF र Redis टोकन–बकेटबाट OTP/लगइन दर सीमित गर्ने, हरेक एन्डपोइन्टमा प्रयोगकर्ता स्वामित्व जाँच्ने, Parameterized SQL प्रयोग गर्ने र कडा CSP हेडर लागू गर्ने ।',
          ],
        },
      ],
      conclusion:
        'हरेक वस्तु–स्तरमा सर्भर–साइड अधिकार जाँच, OAuth 2.0 PKCE र गेटवे दर–नियन्त्रणले डिजिटल पोर्टलहरूलाई सुरक्षित बनाउँछ ।',
    },
    rubric: [
      {
        en: 'Highlighted BOLA/IDOR, OTP brute-force, SQLi/XSS, and SSRF with concrete telecom examples.',
        ne: 'BOLA/IDOR, OTP ब्रुट–फोर्स, SQLi/XSS र SSRF जोखिम उदाहरणसहित स्पष्ट पारिएको ।',
      },
      {
        en: 'Applied OAuth 2.0 PKCE + OIDC, JWT verification, Redis rate-limiting, parameterized SQL, and object ownership checks.',
        ne: 'OAuth 2.0 PKCE/OIDC, JWT, गेटवे रेट–लिमिटिङ र सर्भर स्वामित्व जाँच समेटिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-525',
    paper: 'NTC Paper II: Computer Engineering',
    subject: 'Digital Signal Processing & Wireless PHY',
    postTarget: 'NTC Computer Engineer (Level 7)',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Nepal IT Officer & Telecom Systems Reference Syllabus (Paper II)',
    sourcePath: COMP_TECH_PHASE2_PDF,
    en: {
      title: 'FFT Complexity, FIR vs IIR Filters & OFDM Cyclic Prefix in 4G/5G PHY',
      question:
        'Compare FIR versus IIR digital filters for communications signal conditioning, show how Cooley–Tukey FFT accelerates spectral transformation, and explain why OFDM uses orthogonal subcarriers and a Cyclic Prefix (CP) to defeat multipath fading.',
      marksAllocation: '2 + 3 = 5 Marks',
      introduction:
        'Multipath reflections off Kathmandu Valley hills and urban buildings cause severe Inter-Symbol Interference (ISI) unless mitigated mathematically at the digital baseband PHY layer.',
      sections: [
        {
          heading: '1. FIR vs IIR Digital Filters & FFT Acceleration',
          points: [
            'FIR vs IIR: FIR (non-recursive) guarantees exact linear phase and inherent BIBO stability at higher tap count, whereas IIR (recursive poles+zeros) achieves sharp magnitude roll-off with lower order/latency but non-linear phase and potential quantization instability.',
            'Cooley–Tukey FFT: Reduces N-point DFT from O(N²) to O(N log₂ N) butterfly operations—making real-time multi-thousand-subcarrier OFDM baseband practical on DSP/FPGA silicon.',
          ],
        },
        {
          heading: '2. OFDM Orthogonality & Cyclic Prefix (CP)',
          points: [
            'Splits wideband channels into tightly overlapping orthogonal subcarriers (`Δf = 1/T_u`), while prepending the last `T_cp` samples (Cyclic Prefix >= channel delay spread) turns linear multipath convolution into circular convolution—enabling simple one-tap frequency-domain equalization without ISI.',
          ],
        },
      ],
      conclusion:
        'O(N log N) FFT/IFFT paired with Cyclic-Prefix OFDM converts severe hilly multipath interference into clean parallel wireless channels.',
    },
    ne: {
      title: 'डिजिटल सिग्नल प्रशोधन (FFT, FIR/IIR) र ४जी/५जी मा OFDM Cyclic Prefix',
      question:
        'सञ्चार प्रणालीमा FIR र IIR डिजिटल फिल्टरबीच तुलना गर्दै FFT ले प्रशोधन गति कसरी बढाउँछ र ४जी/५जी मा OFDM तथा Cyclic Prefix (CP) ले मल्टीपाथ फेडीङ (ISI) कसरी हटाउँछन्, स्पष्ट पार्नुहोस् ।',
      marksAllocation: '२ + ३ = ५ अङ्क',
      introduction:
        'पहाडी भूभाग र अग्ला भवनहरूबाट सिग्नल ठोकिएर आउने मल्टीपाथ विलम्बता र ISI नियन्त्रण गर्न आधुनिक वायरलेस PHY तहमा DSP प्रविधि प्रयोग गरिन्छ ।',
      sections: [
        {
          heading: '१. FIR र IIR फिल्टर तथा FFT गति',
          points: [
            'FIR र IIR: FIR फिल्टरले पूर्ण लिनियर फेज र स्थिरता दिन्छ भने IIR ले कम अर्डरमै तीखो कट–अफ दिए पनि नन–लिनियर फेज र अस्थिरताको जोखिम रहन्छ ।',
            'Cooley–Tukey FFT: N-पोइन्ट DFT को गणना जटिलता O(N²) बाट O(N log₂ N) मा झारी वास्तविक–समय OFDM प्रशोधन सम्भव बनाउँछ ।',
          ],
        },
        {
          heading: '२. OFDM अर्थोगोनालिटी र Cyclic Prefix',
          points: [
            'सिग्नलको अन्तिम भागलाई अगाडि Cyclic Prefix (CP) का रूपमा जोड्नाले मल्टीपाथ विलम्बताबाट हुने ISI हट्दछ र रिसिभरमा सरल One-Tap फ्रिक्वेन्सी इक्वलाइजेसन गर्न सकिन्छ ।',
          ],
        },
      ],
      conclusion:
        'O(N log N) FFT र Cyclic Prefix युक्त OFDM प्रविधिले पहाडी तथा सहरी मल्टीपाथ वातावरणमा उच्च गतिको ४जी/५जी सम्भव बनाउँछ ।',
    },
    rubric: [
      {
        en: 'Contrasted FIR linear-phase/BIBO stability vs IIR sharp roll-off/poles and O(N log N) FFT.',
        ne: 'FIR र IIR को फेज/स्थिरता तुलना र O(N log N) FFT स्पष्ट पारिएको ।',
      },
      {
        en: 'Explained OFDM subcarrier orthogonality and Cyclic Prefix preventing ISI via circular convolution.',
        ne: 'OFDM अर्थोगोनालिटी र Cyclic Prefix बाट ISI रोक्ने तरिका व्याख्या गरिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-526',
    paper: 'NTC Paper II: Computer Engineering',
    subject: 'Embedded Systems & Real-Time Hardware',
    postTarget: 'NTC Computer Engineer (Level 7)',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Nepal IT Officer & Telecom Systems Reference Syllabus (Paper II)',
    sourcePath: COMP_TECH_PHASE2_PDF,
    en: {
      title: 'Embedded RTOS Scheduling (RMS vs EDF), Priority Inversion & FPGA Acceleration',
      question:
        'Baseband radios, router control cards, and medical IoT require hard real-time determinism. Compare Rate Monotonic Scheduling (RMS) against Earliest Deadline First (EDF), explain how Priority Inheritance cures Priority Inversion, and justify FPGA acceleration over general-purpose MCUs.',
      marksAllocation: '3 + 2 = 5 Marks',
      introduction:
        'In hard real-time embedded telecom hardware, missing a microsecond deadline corrupts RF framing even if average throughput looks fast.',
      sections: [
        {
          heading: '1. Hard Real-Time Scheduling & Priority Inversion Fix',
          points: [
            'RMS vs EDF: Static-priority RMS assigns shorter periods higher priority (schedulable up to Liu–Layland bound `n(2^{1/n}-1) ≈ 69.3%` as `n→∞`), whereas dynamic EDF assigns earliest absolute deadlines highest priority—achieving up to 100% CPU utilization on uniprocessors.',
            'Priority Inversion & Inheritance: When a medium-priority task preempts a low-priority task holding a mutex needed by a high-priority task, the high-priority deadline fails; Priority Inheritance (or Priority Ceiling Protocol) temporarily boosts the lock holder to the waiter’s priority.',
          ],
        },
        {
          heading: '2. Deterministic FPGA Acceleration',
          points: [
            'FPGAs execute FFTs, CPRI framing, and AES/MACSec encryption in dedicated parallel spatial logic pipelines with cycle-accurate zero-jitter determinism unmatched by interrupt-driven MCUs.',
          ],
        },
      ],
      conclusion:
        'RMS/EDF schedulability bounds, Priority Inheritance mutexes, and FPGA datapath offloading guarantee deterministic embedded telecom timing.',
    },
    ne: {
      title: 'एम्बेडेड RTOS तालिकाकरण (RMS/EDF), Priority Inversion र FPGA गतिवर्द्धन',
      question:
        'बेसब्यान्ड रेडियो र राउटर कार्डजस्ता हार्ड रियल–टाइम प्रणालीमा RMS र EDF तालिकाकरण बीच तुलना गर्दै Priority Inversion समाधान र सामान्य MCU को सट्टा FPGA प्रयोगको औचित्य स्पष्ट पार्नुहोस् ।',
      marksAllocation: '३ + २ = ५ अङ्क',
      introduction:
        'हार्ड रियल–टाइम टेलिकम उपकरणमा औसत गति जति छिटो भए पनि माइक्रोसेकेन्डको समयसीमा नाघेमा फ्रेम खेर जाने समस्या आउँछ ।',
      sections: [
        {
          heading: '१. RMS vs EDF र Priority Inversion समाधान',
          points: [
            'RMS र EDF: स्थिर–प्राथमिकता RMS मा ६९.३% उपयोग सीमा हुन्छ भने गतिशील EDF ले छिटो डेडलाइन भएकालाई प्राथमिकता दिई १००% सम्म CPU उपयोग गर्न सक्दछ ।',
            'Priority Inheritance: निम्न–प्राथमिकता कार्यले म्युटेक्स समातेर उच्च कार्य रोक्दा मध्यम कार्यले बिचमा अवरोध नगरोस् भनी लक धारकको प्राथमिकता अस्थायी रूपमा बढाइन्छ ।',
          ],
        },
        {
          heading: '२. FPGA हार्डवेयर गतिवर्द्धन',
          points: [
            'FPGA ले FFT, CPRI फ्रेमिङ र क्रिप्टोग्राफीलाई समानान्तर हार्डवेयर लजिकमा निश्चित समय (Zero-Jitter Determinism) भित्र सम्पन्न गर्दछ ।',
          ],
        },
      ],
      conclusion:
        'EDF/RMS समयसीमा विश्लेषण, Priority Inheritance र FPGA अफलोडिङले एम्बेडेड टेलिकम उपकरणको समयबद्ध शुद्धता जोगाउँछ ।',
    },
    rubric: [
      {
        en: 'Contrasted RMS static ~69.3% bound vs EDF dynamic 100% bound and Priority Inheritance/Ceiling fix.',
        ne: 'RMS (~६९.३%) र EDF (१००%) सीमा तथा Priority Inheritance समाधान स्पष्ट पारिएको ।',
      },
      {
        en: 'Justified FPGA cycle-accurate spatial parallelism for PHY/crypto workloads over sequential MCUs.',
        ne: 'PHY र क्रिप्टो कार्यमा FPGA को शून्य–जिटर समानान्तरता स्पष्ट पारिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-527',
    paper: 'NTC Paper II: Computer Engineering',
    subject: 'Software Engineering & Security Governance',
    postTarget: 'NTC Computer Engineer (Level 7)',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Nepal IT Officer & Telecom Systems Reference Syllabus (Paper II)',
    sourcePath: COMP_TECH_PHASE2_PDF,
    en: {
      title: 'DevSecOps CI/CD Pipelines, Test-Driven Engineering & ISO/IEC 27001 Compliance',
      question:
        'Explain how embedding DevSecOps security gates (SAST, DAST, SBOM/SCA) inside CI/CD pipelines alongside TDD/regression suites accelerates safe telecom software delivery, and outline core Annex A / ISMS governance controls under ISO/IEC 27001:2022.',
      marksAllocation: '3 + 2 = 5 Marks',
      introduction:
        'Manual pre-release security audits at project end create weeks of bottleneck or pressure teams to ship unpatched bugs; DevSecOps shifts verification left into every commit.',
      sections: [
        {
          heading: '1. Shift-Left DevSecOps CI/CD & TDD Quality Gates',
          points: [
            'Automated pipeline stages: Every Git PR triggers TDD unit/integration tests, Software Composition Analysis (SCA/SBOM flagging vulnerable CVEs like Log4j), SAST code scans, container image signing (Cosign/Trivy), and DAST staging penetration checks prior to CD rollout.',
          ],
        },
        {
          heading: '2. ISO/IEC 27001:2022 ISMS Alignment',
          points: [
            'Establish PDCA risk assessment, Asset Inventory, Least-Privilege RBAC/MFA (Annex A.5/A.8), Cryptographic & Backup policies, Supplier Security SLAs, and periodic internal/external surveillance audits across data centers.',
          ],
        },
      ],
      conclusion:
        'Automated DevSecOps gates paired with ISO/IEC 27001 ISMS governance reconcile rapid agile iteration with telecom-grade security.',
    },
    ne: {
      title: 'DevSecOps CI/CD पाइपलाइन, TDD परीक्षण र ISO/IEC 27001 सुरक्षा सुशासन',
      question:
        'CI/CD पाइपलाइनभित्रै TDD परीक्षण र DevSecOps सुरक्षा जाँच (SAST, DAST, SBOM/SCA) एकीकृत गर्दा सफ्टवेयर डेलिभरी कसरी सुरक्षित र छिटो हुन्छ ? साथै ISO/IEC 27001:2022 ISMS का प्रमुख नियन्त्रणहरू उल्लेख गर्नुहोस् ।',
      marksAllocation: '३ + २ = ५ अङ्क',
      introduction:
        'रिलिजको अन्त्यमा मात्र म्यानुअल सुरक्षा परीक्षण गर्दा ढिलासुस्ती वा कमजोरीसहित सफ्टवेयर प्रकाशन हुने जोखिम भएकाले DevSecOps ले सुरुमै स्वचालित सुरक्षा जाँच गर्दछ ।',
      sections: [
        {
          heading: '१. Shift-Left DevSecOps र TDD गुणस्तर द्वार',
          points: [
            'प्रत्येक कोड कमिटमा स्वचालित TDD युनिट/इन्टिग्रेसन टेस्ट, बाह्य लाइब्रेरी जोखिम जाँच (SCA/SBOM), SAST कोड स्क्यान, कन्टेनर स्क्यान र स्टेजिङ DAST परीक्षण पार गरेपछि मात्र डिप्लोय गरिन्छ ।',
          ],
        },
        {
          heading: '२. ISO/IEC 27001:2022 ISMS मापदण्ड',
          points: [
            'PDCA चक्रमा जोखिम मूल्याङ्कन, सम्पत्ति सूची, न्यूनतम अधिकार/MFA, क्रिप्टोग्राफी र ब्याकअप नीति, तेस्रो–पक्ष आपूर्तिकर्ता सुरक्षा SLA तथा नियमित अडिट लागू गरिन्छ ।',
          ],
        },
      ],
      conclusion:
        'स्वचालित DevSecOps र ISO/IEC 27001 ISMS सुशासनले तीव्र सफ्टवेयर विकाससँगै कडा साइबर सुरक्षा अनुपालन सुनिश्चित गर्दछ ।',
    },
    rubric: [
      {
        en: 'Covered TDD tests plus SCA/SBOM, SAST, container signing, and DAST inside CI/CD.',
        ne: 'CI/CD भित्र TDD, SCA/SBOM, SAST र DAST परीक्षण क्रमबद्ध समेटिएको ।',
      },
      {
        en: 'Outlined ISO/IEC 27001:2022 PDCA risk assessment, least privilege/MFA, supplier SLAs, and audits.',
        ne: 'ISO 27001:2022 का PDCA जोखिम, न्यूनतम अधिकार/MFA र आपूर्तिकर्ता SLA उल्लेख गरिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-528',
    paper: 'NTC Paper II: Computer Engineering',
    subject: 'Cloud Economics & Data Sovereignty',
    postTarget: 'NTC Computer Engineer (Level 7)',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Nepal IT Officer & Telecom Systems Reference Syllabus (Paper II)',
    sourcePath: COMP_TECH_PHASE2_PDF,
    en: {
      title: 'Cloud-Native FinOps, Hybrid Multi-Cloud & Data Sovereignty Rules for Nepal',
      question:
        'Unchecked public-cloud sprawl drains foreign exchange and raises data-residency concerns under Nepalese law. Explain how FinOps cost governance and a Sovereign Hybrid Cloud architecture optimize costs while keeping sensitive citizen and subscriber data inside Nepal.',
      marksAllocation: '2.5 + 2.5 = 5 Marks',
      introduction:
        'While hyperscale public clouds offer instant Dev/Test elasticity, blind lift-and-shift migrations lock Nepalese institutions into unpredictable USD egress fees and cross-border legal exposure.',
      sections: [
        {
          heading: '1. Cloud FinOps Discipline',
          points: [
            'Unit-cost visibility & rightsizing: Enforce strict resource tagging by department/service, auto-scale down non-prod dev/staging environments off-hours, match steady baselines with private cloud/reserved capacity, and curb cross-region data egress charges.',
          ],
        },
        {
          heading: '2. Sovereign Hybrid Multi-Cloud Design',
          points: [
            'Data classification tiers: Keep citizen NID, telecom CDRs, and banking ledgers strictly inside domestic GIDC / NTC Sovereign OpenStack/Kubernetes private clouds (complying with Privacy Act 2075 and NRB directives), while bursting stateless static CDN/non-sensitive analytics to multi-cloud edges via portable CNCF Kubernetes abstractions.',
          ],
        },
      ],
      conclusion:
        'FinOps telemetry and portable Kubernetes hybrid clouds combine sovereign domestic data residency with agile global elasticity.',
    },
    ne: {
      title: 'क्लाउड FinOps लागत नियन्त्रण, हाइब्रिड क्लाउड र डेटा सार्वभौमिकता',
      question:
        'अनियन्त्रित विदेशी पब्लिक क्लाउड प्रयोगले विदेशी मुद्रा खर्च र नागरिक डेटा सुरक्षा चिन्ता बढाएको छ । FinOps लागत अनुशासन र सार्वभौम हाइब्रिड क्लाउड संरचनाले संवेदनशील नेपाली डेटा स्वदेशमै राखी लागत कसरी अनुकूलन गर्दछ, स्पष्ट पार्नुहोस् ।',
      marksAllocation: '२.५ + २.५ = ५ अङ्क',
      introduction:
        'पब्लिक क्लाउडको बिनायोजना प्रयोगले डलर इग्रेस शुल्क र सीमापार डेटा क्षेत्राधिकार जोखिम बढाउने हुँदा सन्तुलित हाइब्रिड रणनीति आवश्यक पर्दछ ।',
      sections: [
        {
          heading: '१. क्लाउड FinOps लागत सुशासन',
          points: [
            'विभागअनुसार ट्यागिङ र राइटसाइजिङ: प्रयोग नहुने बेला Dev/Test सर्भर स्वतः बन्द गर्ने, स्थिर लोडलाई निजी क्लाउडमा चलाउने र महँगो डेटा इग्रेस शुल्क नियन्त्रण गर्ने ।',
          ],
        },
        {
          heading: '२. डेटा सार्वभौमिकता र हाइब्रिड क्लाउड डिजाइन',
          points: [
            'संवेदनशील राष्ट्रिय परिचयपत्र, टेलिकम CDR र बैंकिङ डेटा गोपनीयता ऐन २०७५ अनुसार स्वदेशी GIDC/निजी क्लाउडमा सुरक्षित राखी सामान्य CDN र अस्थायी लोडलाई पोर्टेबल Kubernetes मार्फत हाइब्रिड स्केल गर्ने ।',
          ],
        },
      ],
      conclusion:
        'FinOps वित्तीय अनुशासन र डेटा वर्गीकरणमा आधारित हाइब्रिड क्लाउडले राष्ट्रिय डेटा सार्वभौमिकता र लागत मितव्ययिता दुवै हासिल गर्दछ ।',
    },
    rubric: [
      {
        en: 'Applied FinOps tagging, off-hour auto-shutdown, baseline sizing, and egress optimization.',
        ne: 'FinOps ट्यागिङ, अटो–सटडाउन, राइटसाइजिङ र इग्रेस नियन्त्रण उल्लेख गरिएको ।',
      },
      {
        en: 'Separated sovereign domestic data storage (Privacy Act 2075/GIDC/NTC) from portable stateless bursts.',
        ne: 'स्वदेशी संवेदनशील डेटा भण्डारण र पोर्टेबल हाइब्रिड स्केलिङ छुट्याइएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-529',
    paper: 'NTC Paper II: Computer Engineering',
    subject: 'Radio Spectrum Policy & Regulation',
    postTarget: 'NTC Computer Engineer (Level 7)',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Nepal Telecommunications Act 2053 & Radio Frequency Policy',
    sourcePath: COMP_TECH_PHASE2_PDF,
    en: {
      title: 'Telecom Radio Spectrum Allocation, Auctions vs Admin Pricing & ITU Coordination',
      question:
        'Radio spectrum is a finite sovereign resource vital for 4G/5G rollout across Nepal’s hills and plains. Compare spectrum assignment mechanisms (Auctions vs Administrative Pricing vs Technology-Neutral Refarming) and explain cross-border ITU frequency coordination.',
      marksAllocation: '3 + 2 = 5 Marks',
      introduction:
        'Sub-1 GHz coverage bands (700/800/900 MHz) and mid-band 5G capacity (3.5 GHz) determine whether rural citizens get affordable broadband or suffer dead zones.',
      sections: [
        {
          heading: '1. Spectrum Assignment & Refarming Mechanisms',
          points: [
            'Auctions vs Administrative Pricing: Transparent multi-round auctions discover fair market value and award spectrum to efficient operators, whereas excessively high reserve prices starve 5G CAPEX; hybrid coverage-linked admin pricing/auctions balance revenue with rural tower obligations.',
            'Technology-Neutral Refarming & Sharing: Allowing NTC/Ncell to refarm legacy 900/1800 MHz 2G/3G carriers into LTE/5G—plus Active/Passive RAN sharing in sparse Himalayan corridors—multiplies spectral efficiency.',
          ],
        },
        {
          heading: '2. Cross-Border ITU & Terai Interference Coordination',
          points: [
            'Coordinate TDD synchronization frames and border power-flux-density limits with Indian and Chinese operators under ITU Radio Regulations so adjacent Terai 4G/5G towers avoid destructive co-channel interference.',
          ],
        },
      ],
      conclusion:
        'Coverage-oriented spectrum pricing, technology-neutral refarming, and strict ITU border coordination accelerate nationwide 5G.',
    },
    ne: {
      title: 'दूरसञ्चार रेडियो स्पेक्ट्रम व्यवस्थापन, लिलामी/प्रशासनिक मूल्य र ITU समन्वय',
      question:
        'रेडियो स्पेक्ट्रम सीमित राष्ट्रिय स्रोत हो । स्पेक्ट्रम बाँडफाँटका विधिहरू (लिलामी vs प्रशासनिक शुल्क र प्रविधि–तटस्थ रिफार्मिङ) तुलना गर्दै नेपालका सीमावर्ती क्षेत्रमा ITU फ्रिक्वेन्सी समन्वयको महत्त्व स्पष्ट पार्नुहोस् ।',
      marksAllocation: '३ + २ = ५ अङ्क',
      introduction:
        '७००/९०० MHz जस्ता कम–फ्रिक्वेन्सी र ३.५ GHz ५जी ब्यान्डको नीतिगत वितरणले ग्रामीण ब्रोडब्यान्ड पहुँच र टेलिकम लगानी क्षमतामा प्रत्यक्ष असर पार्दछ ।',
      sections: [
        {
          heading: '१. स्पेक्ट्रम वितरण र रिफार्मिङ विधि',
          points: [
            'लिलामी vs प्रशासनिक मूल्य: लिलामीले बजार मूल्य पत्ता लगाए पनि अत्यधिक न्यूनतम मूल्य राख्दा ५जी विस्तार पूँजी घट्दछ; ग्रामीण कभरेज सर्तसहित सन्तुलित मूल्य निर्धारण उपयुक्त हुन्छ ।',
            'प्रविधि–तटस्थ रिफार्मिङ: पुरानो २जी/३जी का ९००/१८०० MHz ब्यान्डलाई ४जी/५जी मा रूपान्तरण र दुर्गममा टावर साझेदारी (RAN Sharing) ले दक्षता बढाउँछ ।',
          ],
        },
        {
          heading: '२. सीमापार ITU समन्वय',
          points: [
            'तराई र उत्तरी सीमामा भारत तथा चीनका टावरसँग फ्रिक्वेन्सी हस्तक्षेप नहोस् भनी ITU रेडियो नियमअनुसार TDD सिङ्क्रोनाइजेसन र सिग्नल सीमा समन्वय गरिन्छ ।',
          ],
        },
      ],
      conclusion:
        'लगानीमैत्री स्पेक्ट्रम नीति, प्रविधि–तटस्थ रिफार्मिङ र सीमापार ITU समन्वयले देशव्यापी ४जी/५जी विस्तार छिटो बनाउँछ ।',
    },
    rubric: [
      {
        en: 'Balanced auction market-discovery vs reserve-price CAPEX risks, plus tech-neutral refarming/sharing.',
        ne: 'लिलामी बनाम प्रशासनिक शुल्क, अत्यधिक मूल्य जोखिम र प्रविधि–तटस्थ रिफार्मिङ तुलना गरिएको ।',
      },
      {
        en: 'Included ITU border coordination and TDD synchronization preventing Terai co-channel interference.',
        ne: 'सीमावर्ती क्षेत्रमा ITU समन्वय र TDD सिङ्क्रोनाइजेसन उल्लेख गरिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-530',
    paper: 'NTC Paper II: Computer Engineering',
    subject: 'Parallel GPU Computing & AI Systems',
    postTarget: 'NTC Computer Engineer (Level 7)',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Nepal IT Officer & Telecom Systems Reference Syllabus (Paper II)',
    sourcePath: COMP_TECH_PHASE2_PDF,
    en: {
      title: 'GPU SIMT Parallelism, Tensor Cores & Quantized AI Inference Optimization',
      question:
        'Contrast CPU latency-optimized cores against GPU throughput-optimized SIMT architectures (Warps, Shared Memory, Tensor Cores), and explain how KV-caching and INT8/FP8 quantization enable affordable on-premise AI inference.',
      marksAllocation: '3 + 2 = 5 Marks',
      introduction:
        'Deploying Nepali voicebots, OCR document classifiers, and telecom network-anomaly transformers within constrained enterprise hardware budgets depends on GPU execution efficiency.',
      sections: [
        {
          heading: '1. CPU vs GPU SIMT Architecture',
          points: [
            'Latency vs Throughput: CPUs dedicate die area to deep caches, branch predictors, and out-of-order logic for single-thread latency, whereas GPUs pack thousands of ALUs executing 32-thread Warps in Single Instruction Multiple Thread (SIMT) lockstep fed by high-bandwidth HBM memory and on-chip Shared Memory.',
            'Tensor Cores: Specialized hardware units executing fused Matrix-Multiply-Accumulate (`D = A×B + C`) in one cycle—accelerating deep-learning GEMM workloads by orders of magnitude.',
          ],
        },
        {
          heading: '2. Optimizing On-Premise AI Inference',
          points: [
            'KV-Cache (PagedAttention) avoids recomputing past token attention keys/values during autoregressive generation, while INT8/INT4 weight quantization and FlashAttention slash VRAM footprint and memory-bandwidth bottlenecks by 2–4×.',
          ],
        },
      ],
      conclusion:
        'Exploiting Tensor Cores alongside PagedAttention KV-caching and INT8 quantization lets Nepalese organizations run sovereign AI economically.',
    },
    ne: {
      title: 'GPU समानान्तर संरचना (SIMT/Tensor Cores) र क्वान्टाइज्ड एआई इन्फेरेन्स',
      question:
        'विलम्बता–अनुकूलित CPU र थ्रुपुट–अनुकूलित GPU SIMT संरचना (Warp, Shared Memory, Tensor Cores) बीच तुलना गर्दै KV-Caching र INT8 क्वान्टाइजेसनले सीमित हार्डवेयरमै एआई सेवा कसरी किफायती बनाउँछन्, स्पष्ट पार्नुहोस् ।',
      marksAllocation: '३ + २ = ५ अङ्क',
      introduction:
        'नेपाली भाषाका च्याटबट, OCR र टेलिकम एआई मोडेलहरू सीमित सर्भर बजेटभित्रै छिटो चलाउन GPU आर्किटेक्चर र इन्फेरेन्स अप्टिमाइजेसन आवश्यक हुन्छ ।',
      sections: [
        {
          heading: '१. CPU vs GPU (SIMT र Tensor Cores)',
          points: [
            'CPU ले ठूला क्यास र ब्रान्च प्रेडिक्टरमार्फत एकल थ्रेड गति बढाउँछ भने GPU ले हजारौँ ALU र ३२-थ्रेड Warp मार्फत SIMT समानान्तरता दिन्छ ।',
            'Tensor Cores ले एकै साइकलमा म्याट्रिक्स गुणन (`A×B+C`) गरी डिप लर्निङ गति धेरै गुणा बढाउँछन् ।',
          ],
        },
        {
          heading: '२. एआई इन्फेरेन्स अप्टिमाइजेसन',
          points: [
            'KV-Cache (PagedAttention) ले अघिल्ला टोकनको दोहोरो गणना रोक्दछ र INT8/INT4 क्वान्टाइजेसनले VRAM मेमोरी खपत २–४ गुणा घटाएर सस्तो सर्भरमै मोडेल चलाउन सम्भव बनाउँछ ।',
          ],
        },
      ],
      conclusion:
        'Tensor Cores को उपयोगसँगै KV-Caching र क्वान्टाइजेसनले स्वदेशी एआई पूर्वाधार लागत उल्लेख्य रूपमा घटाउँछ ।',
    },
    rubric: [
      {
        en: 'Contrasted CPU single-thread cache/branch design vs GPU SIMT Warps, HBM, and Tensor Core GEMM.',
        ne: 'CPU र GPU SIMT/Warp/Tensor Core संरचनागत भिन्नता स्पष्ट पारिएको ।',
      },
      {
        en: 'Explained KV-Cache/PagedAttention and INT8/INT4 VRAM/bandwidth savings.',
        ne: 'KV-Cache र INT8/INT4 क्वान्टाइजेसनको फाइदा व्याख्या गरिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-531',
    paper: 'NTC Paper II: Computer Engineering',
    subject: 'Information Theory & Error Control Coding',
    postTarget: 'NTC Computer Engineer (Level 7)',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Nepal IT Officer & Telecom Systems Reference Syllabus (Paper II)',
    sourcePath: COMP_TECH_PHASE2_PDF,
    en: {
      title: 'Forward Error Correction (LDPC, Polar & Reed-Solomon) in 5G & Optical Links',
      question:
        'Approaching the Shannon–Hartley channel capacity limit requires modern Forward Error Correction (FEC). Compare Reed–Solomon, LDPC, and Polar codes, explaining why 5G NR selected LDPC for user data and Polar codes for control channels.',
      marksAllocation: '2.5 + 2.5 = 5 Marks',
      introduction:
        'Without near-capacity error correction, rain fade on microwave backhaul and noisy 5G radio edges would trigger endless ARQ retransmissions and collapse data rates.',
      sections: [
        {
          heading: '1. Algebraic Block Codes vs Capacity-Approaching Codes',
          points: [
            'Reed–Solomon (RS): Non-binary algebraic block codes excelling at correcting burst symbol errors in optical OTN/storage; however, lacks soft-decision iterative decoding efficiency at multi-gigabit wireless noise floors.',
            'LDPC & Polar Codes: Low-Density Parity-Check (LDPC) uses sparse bipartite Tanner graphs with parallel Belief Propagation achieving near-Shannon performance at huge data throughput; Polar codes (Arıkan) provably achieve capacity via channel polarization even on very short control blocks.',
          ],
        },
        {
          heading: '2. Why 5G NR Split LDPC (Data) & Polar (Control)',
          points: [
            '3GPP assigned QC-LDPC to high-throughput eMBB data channels (easy parallel hardware pipeline scaling to 20 Gbps and low error floor) and Polar + CRC-Aided SCL to short critical PDCCH/PUCCH control signaling where short-block reliability is paramount.',
          ],
        },
      ],
      conclusion:
        'Combining hardware-parallel LDPC data channels with ultra-reliable short-block Polar control coding brings 5G and optical transport right up to Shannon limits.',
    },
    ne: {
      title: 'फर्वार्ड एरर करेक्सन (LDPC, Polar र Reed-Solomon) को ५जी र अप्टिकल उपयोग',
      question:
        'शानोन–हार्टली (Shannon) च्यानल क्षमता नजिक पुग्न आधुनिक FEC कोड प्रयोग गरिन्छ । Reed–Solomon, LDPC र Polar कोडको तुलना गर्दै ५जी NR ले डेटा च्यानलमा LDPC र कन्ट्रोल च्यानलमा Polar कोड किन रोज्यो, स्पष्ट पार्नुहोस् ।',
      marksAllocation: '२.५ + २.५ = ५ अङ्क',
      introduction:
        'वर्षाका कारण माइक्रोवेभ लिङ्क र कमजोर ५जी सिग्नलमा हुने बिट त्रुटि बिनापुनःप्रसारण सच्याउन शक्तिशाली FEC कोड अनिवार्य हुन्छ ।',
      sections: [
        {
          heading: '१. Reed–Solomon, LDPC र Polar कोडको तुलना',
          points: [
            'Reed–Solomon: बस्ट त्रुटि सुधार्न अप्टिकल OTN/भण्डारणमा उत्कृष्ट तर सफ्ट–डिसिजन वायरलेस सीमामा कमजोर ।',
            'LDPC र Polar: LDPC स्पार्स ग्राफ र समानान्तर डिकोडिङबाट उच्च थ्रुपुटमा उत्कृष्ट छ भने Polar कोडले छोटा कन्ट्रोल ब्लकमा पनि गणितीय रूपमा च्यानल क्षमता हासिल गर्दछ ।',
          ],
        },
        {
          heading: '२. ५जी NR को कोड विभाजन',
          points: [
            'समानान्तर हार्डवेयर पाइपलाइनमा २० Gbps सम्म थ्रुपुट दिने हुँदा डेटा च्यानलमा QC-LDPC र छोटा तर अति संवेदनशील कन्ट्रोल सन्देश (PDCCH) मा Polar कोड रोजिएको हो ।',
          ],
        },
      ],
      conclusion:
        'उच्च गतिको LDPC र छोटो–ब्लकमा भरपर्दो Polar कोडको संयोजनले ५जी र अप्टिकल लिङ्कलाई अधिकतम दक्षतामा सञ्चालन गर्दछ ।',
    },
    rubric: [
      {
        en: 'Contrasted Reed–Solomon burst strength vs LDPC sparse-graph parallelism and Polar channel polarization.',
        ne: 'Reed–Solomon, LDPC र Polar कोडका गणितीय/व्यावहारिक विशेषता तुलना गरिएको ।',
      },
      {
        en: 'Justified 5G NR high-throughput eMBB data (LDPC) vs short-block control reliability (Polar).',
        ne: '५जी डेटामा LDPC र छोटो कन्ट्रोलमा Polar कोड छनोटको कारण स्पष्ट पारिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-532',
    paper: 'NTC Paper II: Computer Engineering',
    subject: 'Enterprise Architecture & Legacy Modernization',
    postTarget: 'NTC Computer Engineer (Level 7)',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Nepal IT Officer & Telecom Systems Reference Syllabus (Paper II)',
    sourcePath: COMP_TECH_PHASE2_PDF,
    en: {
      title: 'TOGAF Enterprise Architecture & Strangler-Fig Legacy Billing Migration',
      question:
        'Public-sector IT and telecom mega-rewrites often fail catastrophically under risky "Big-Bang" cutovers. Explain how TOGAF’s four architecture domains (BDAT) guide enterprise alignment and detail the Strangler-Fig + Dual-Write Shadow pattern to safely replace legacy billing/ERP systems.',
      marksAllocation: '2 + 3 = 5 Marks',
      introduction:
        'Replacing decades-old telecom CRM/billing cores serving millions of subscribers cannot risk weekend-long outages or lost balances.',
      sections: [
        {
          heading: '1. TOGAF ADM Four Domains (BDAT)',
          points: [
            'Business, Data, Application & Technology (BDAT): Aligns strategic telecom/e-gov business processes down to canonical customer data models, modular TM Forum Open APIs, and resilient cloud/network infrastructure across iterative Architecture Development Method (ADM) phases.',
          ],
        },
        {
          heading: '2. Safe Strangler-Fig & Dual-Write Shadow Migration',
          points: [
            'Incremental interception: Place an API Gateway/Proxy in front of the legacy monolith; peel off one domain at a time (e.g., Recharge History, then Roaming) into modern microservices.',
            'Shadow verification & CDC sync: Use Debezium Change Data Capture (CDC) to sync tables bidirectionally, shadow-run new billing logic against real production traffic comparing outputs silently, and shift live traffic gradually (1% → 100%) with instant rollback safety.',
          ],
        },
      ],
      conclusion:
        'TOGAF domain discipline combined with Strangler-Fig shadow-testing eliminates Big-Bang migration disasters.',
    },
    ne: {
      title: 'TOGAF इन्टरप्राइज आर्किटेक्चर र Strangler-Fig ढाँचाबाट लिगेसी प्रणाली रूपान्तरण',
      question:
        'एकैपटक पुरानो प्रणाली हटाउने "Big-Bang" रूपान्तरण प्रायः असफल हुने गर्दछ । TOGAF का चार आर्किटेक्चर डोमेन (BDAT) व्याख्या गर्दै पुरानो टेलिकम बिलिङ/ERP लाई सुरक्षित रूपमा बदल्न Strangler-Fig र Shadow परीक्षण विधि स्पष्ट पार्नुहोस् ।',
      marksAllocation: '२ + ३ = ५ अङ्क',
      introduction:
        'लाखौँ ग्राहकको सक्रिय डेटा बोकेको पुरानो बिलिङ वा सरकारी प्रणाली बदल्दा शून्य–डाउनटाइम र शतप्रतिशत डेटा मिलान सुनिश्चित गर्नुपर्दछ ।',
      sections: [
        {
          heading: '१. TOGAF का चार डोमेन (BDAT)',
          points: [
            'Business, Data, Application र Technology तहलाई एकरूपमा जोडी मानकीकृत डेटा मोडेल र TM Forum Open API मार्फत प्रणालीगत विच्छेद हटाइन्छ ।',
          ],
        },
        {
          heading: '२. Strangler-Fig र Shadow तुलनात्मक माइग्रेसन',
          points: [
            'एपीआई प्रोक्सीबाट क्रमिक विस्थापन: पुरानो मोनोलिथअगाडि राउटर राखी एक–एक मोड्युल (जस्तै रिचार्ज हिस्ट्री) नयाँ माइक्रोसर्भिसमा सार्ने ।',
            'CDC सिङ्क र Shadow परीक्षण: Debezium CDC बाट डेटा समकालिक राखी नयाँ सेवामा समानान्तर Shadow ट्राफिक पठाएर नतिजा शतप्रतिशत मिलेपछि मात्र १% → १००% ट्राफिक स्विच गर्ने ।',
          ],
        },
      ],
      conclusion:
        'TOGAF एकीकरण र Strangler-Fig Shadow प्रमाणिकरणले लिगेसी आधुनिकीकरणलाई जोखिममुक्त बनाउँछ ।',
    },
    rubric: [
      {
        en: 'Covered TOGAF BDAT domains (Business, Data, Application, Technology) cleanly.',
        ne: 'TOGAF का चारै डोमेन (BDAT) स्पष्ट व्याख्या गरिएको ।',
      },
      {
        en: 'Detailed API proxy routing, CDC sync, shadow traffic parity verification, and incremental rollout.',
        ne: 'Strangler-Fig प्रोक्सी, CDC सिङ्क र Shadow तुलनात्मक स्विचओभर सुझाइएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-533',
    paper: 'NTC Paper II: Computer Engineering',
    subject: 'Digital Forensics & Cyber Law',
    postTarget: 'NTC Computer Engineer (Level 7)',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Electronic Transactions Act, 2063 (Nepal Law Commission PDF)',
    sourcePath: ETA_2063_PDF,
    en: {
      title: 'Digital Forensics Order of Volatility & Admissible Evidence Under ETA 2063',
      question:
        'Improper shutdown or unhashed log copying renders crucial telecom and cybercrime evidence inadmissible before Nepal’s courts. Detail RFC 3227’s Order of Volatility for forensic acquisition, chain-of-custody documentation, and legal admissibility criteria under Nepal’s Electronic Transactions Act 2063 and Evidence Act 2031 (Sec. 6A).',
      marksAllocation: '5 + 5 = 10 Marks',
      introduction:
        'Whether investigating insider billing fraud or external APT intrusion, engineers must act in strict forensic order so digital artifacts survive cross-examination at the Information Technology Tribunal.',
      sections: [
        {
          heading: '1. RFC 3227 Order of Volatility & Forensic Acquisition',
          points: [
            'Capture most volatile state first: 1) CPU registers/cache → 2) Active RAM memory (`LiME`/`WinPmem`) holding decrypted malware/keys/network sockets (`netstat`) → 3) Swap/temporary state → 4) Bit-stream disk imaging via hardware Write-Blocker (`dd`/`FTK`) → 5) Remote syslog/CDR/router NetFlow → 6) Archival backups.',
            'Never work on original evidence: Generate cryptographic SHA-256 hashes immediately upon capture and analyze strictly on verified read-only clones.',
          ],
        },
        {
          heading: '2. Chain of Custody & Admissibility Under ETA 2063 / Evidence Act',
          points: [
            'Unbroken Chain of Custody: Log seizure time, GPS/location, collector identity, tamper-evident Faraday/seal numbers, SHA-256 digests, and every transfer custodian in signed Muchulka.',
            'Statutory admissibility (ETA 2063 Secs. 4–5 & Evidence Act Sec. 6A): Electronic records are admissible when acquired regularly without tampering, authenticated via OCC-verified digital signatures/timestamps or certified forensic hash integrity before the IT Tribunal (Secs. 60–64).',
          ],
        },
      ],
      conclusion:
        'Following RFC 3227 volatility discipline, hardware write-blocking, SHA-256 verification, and airtight Muchulka custody turns raw cyber logs into court-proof evidence.',
    },
    ne: {
      title: 'डिजिटल फरेन्सिक (Order of Volatility) र विद्युतीय कारोबार ऐन २०६३ अन्तर्गत प्रमाण मान्यता',
      question:
        'गल्तीले सर्भर बन्द गर्दा वा बिना–ह्यास कपी गर्दा महत्त्वपूर्ण साइबर प्रमाण अदालतमा अमान्य हुन्छ । RFC 3227 को अस्थिरता क्रम (Order of Volatility), चेन–अफ–कस्टडी र विद्युतीय कारोबार ऐन २०६३ तथा प्रमाण ऐन २०३१ (दफा ६क) बमोजिमको कानुनी ग्राह्यता स्पष्ट पार्नुहोस् ।',
      marksAllocation: '५ + ५ = १० अङ्क',
      introduction:
        'साइबर आक्रमण वा आन्तरिक बिलिङ ठगीको छानबिनमा प्राविधिक प्रमाण सूचना प्रविधि न्यायाधिकरणमा टिक्ने गरी फरेन्सिक मापदण्डअनुसार सङ्कलन गर्नुपर्दछ ।',
      sections: [
        {
          heading: '१. RFC 3227 Order of Volatility र फरेन्सिक सङ्कलन',
          points: [
            'सबैभन्दा छिटो मेटिने प्रमाण पहिले: १) CPU रजिस्टर → २) सक्रिय RAM मेमोरी (डिक्रिप्टेड कुञ्जी/प्रक्रिया) र खुला नेटवर्क सकेट → ३) हार्डवेयर Write-Blocker प्रयोग गरी डिस्कको बिट–बाइ–बिट इमेजिङ → ४) रिमोट Syslog/CDR → ५) ब्याकअप ।',
            'मौलिक प्रमाण नछुने: सङ्कलन लगत्तै SHA-256 ह्यास निकाली सधैँ प्रमाणित क्लोन प्रतिलिपिमा मात्र विश्लेषण गर्ने ।',
          ],
        },
        {
          heading: '२. चेन–अफ–कस्टडी र ऐन २०६३ / प्रमाण ऐन दफा ६क ग्राह्यता',
          points: [
            'अटुट मुचुल्का अभिलेख: जफत समय, अधिकारी, सिल नम्बर, SHA-256 ह्यास र हस्तान्तरण शृङ्खला लिखित प्रमाणित राख्ने ।',
            'विद्युतीय कारोबार ऐन २०६३ (दफा ४–५) र प्रमाण ऐन (दफा ६क): छेडछाड नभएको, नियमित प्रणालीबाट प्राप्त वा OCC डिजिटल हस्ताक्षर/ह्यासबाट प्रमाणित विद्युतीय अभिलेख अदालत र सूचना प्रविधि न्यायाधिकरणमा प्रमाणका रूपमा ग्राह्य हुन्छ ।',
          ],
        },
      ],
      conclusion:
        'Order of Volatility को पालना, Write-Blocker इमेजिङ, SHA-256 ह्यास र अटुट मुचुल्का नै विद्युतीय प्रमाण स्वीकृतिको आधार हो ।',
    },
    rubric: [
      {
        en: 'Ordered RFC 3227 capture (RAM/sockets before disk write-blocker & logs) plus SHA-256 clones.',
        ne: 'RFC 3227 क्रम (RAM/सकेट पहिले, Write-Blocker डिस्क इमेज र SHA-256 क्लोन) सही राखिएको ।',
      },
      {
        en: 'Connected unbroken Muchulka custody to ETA 2063 (Secs. 4–5/Tribunal) and Evidence Act Sec. 6A.',
        ne: 'चेन–अफ–कस्टडी मुचुल्का र ऐन २०६३/प्रमाण ऐन दफा ६क को ग्राह्यता जोडिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-534',
    paper: 'NTC Paper II: Computer Engineering',
    subject: 'Responsible AI & RAG Architecture',
    postTarget: 'NTC Computer Engineer (Level 7)',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Nepal IT Officer & Telecom Systems Reference Syllabus (Paper II)',
    sourcePath: COMP_TECH_PHASE2_PDF,
    en: {
      title: 'Sovereign Nepali RAG Deployment, Prompt-Injection Defense & Hallucination Guardrails',
      question:
        'Government portals and telecom helpdesks are piloting AI chatbots over Nepalese laws and tariff docs. Design a Retrieval-Augmented Generation (RAG) architecture mitigating LLM hallucinations, Nepali-script tokenization gaps, prompt injection, and citizen PII leakage.',
      marksAllocation: '3 + 2 = 5 Marks',
      introduction:
        'Unchecked standalone LLMs fabricate statutory deadlines or telecom tariffs confidently; grounded hybrid RAG with strict output guardrails is essential for public trust.',
      sections: [
        {
          heading: '1. Grounded Hybrid RAG for Bilingual Nepali/English Policies',
          points: [
            'Hybrid retrieval & citations: Combine multilingual dense embeddings (BGE-M3 / E5) with BM25 lexical search over versioned statutory chunks, rerank top passages, and mandate inline source-document citations—instructing the model to abstain ("Not found in official documents") on low retrieval confidence.',
          ],
        },
        {
          heading: '2. Security Guardrails: PII Redaction & Prompt-Injection Defense',
          points: [
            'Pre-mask citizenship/phone/NID numbers before inference, isolate system prompts from untrusted user/document input via strict privilege separation (blocking tool execution without RBAC checks), and audit queries locally for Privacy Act 2075 compliance.',
          ],
        },
      ],
      conclusion:
        'Hybrid BM25+vector RAG with mandatory statutory citations, abstention thresholds, and PII masking enables trustworthy public-service AI.',
    },
    ne: {
      title: 'स्वदेशी नेपाली RAG एआई प्रणाली, भ्रम नियन्त्रण र प्रम्प्ट–इन्जेक्सन सुरक्षा',
      question:
        'नेपाली कानुन र टेलिकम ट्यारिफसम्बन्धी च्याटबटमा एआईले गलत तथ्य (Hallucination) दिने जोखिम रहन्छ । देवनागरी खोज दक्षता, अनिवार्य स्रोत उद्धरण, प्रम्प्ट–इन्जेक्सन प्रतिरोध र नागरिक PII सुरक्षा समेटिएको RAG आर्किटेक्चर डिजाइन गर्नुहोस् ।',
      marksAllocation: '३ + २ = ५ अङ्क',
      introduction:
        'सरकारी तथा टेलिकम सहायता कक्षमा सामान्य LLM ले मिति वा दफा अनुमान गरी गलत उत्तर दिन सक्ने हुँदा आधिकारिक दस्तावेजमा आधारित RAG र सुरक्षा बार आवश्यक हुन्छ ।',
      sections: [
        {
          heading: '१. द्विभाषिक हाइब्रिड RAG र स्रोत उद्धरण',
          points: [
            'हाइब्रिड खोज: बहुभाषिक डेन्स इम्बेडिङ र BM25 शब्द–खोज मिलाई अद्यावधिक कानुनी खण्डहरू रि–र्याङ्क गर्ने, उत्तरमा अनिवार्य दफा/स्रोत उल्लेख गर्ने र पर्याप्त आधार नभए उत्तर दिन अस्वीकार गर्ने ।',
          ],
        },
        {
          heading: '२. PII मास्किङ र प्रम्प्ट–इन्जेक्सन सुरक्षा',
          points: [
            'प्रयोगकर्ताको नागरिकता/मोबाइल नम्बर इन्फेरेन्सअघि नै मास्क गर्ने, प्रणाली प्रम्प्टलाई बाह्य इनपुटबाट अलग राखी अनधिकृत एपीआई/टुल प्रयोग रोक्ने र गोपनीयता ऐन २०७५ अनुसार स्वदेशी सर्भरमै लग राख्ने ।',
          ],
        },
      ],
      conclusion:
        'हाइब्रिड RAG, कम–विश्वास अस्वीकार नियम र PII मास्किङले नागरिक सेवामा सुरक्षित र विश्वसनीय नेपाली एआई सम्भव बनाउँछ ।',
    },
    rubric: [
      {
        en: 'Combined dense+BM25 hybrid RAG retrieval, mandatory citations, and low-confidence abstention.',
        ne: 'डेन्स+BM25 हाइब्रिड RAG, अनिवार्य स्रोत उद्धरण र अनिश्चित उत्तर रोक्ने नियम समेटिएको ।',
      },
      {
        en: 'Addressed pre-inference PII redaction, prompt-injection privilege separation, and Privacy Act compliance.',
        ne: 'PII मास्किङ, प्रम्प्ट–इन्जेक्सन अलगाव र स्वदेशी डेटा गोपनीयता सुरक्षा स्पष्ट पारिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-535',
    paper: 'NTC Paper II: Computer Engineering',
    subject: 'Carrier System Design Case Study',
    postTarget: 'NTC Computer Engineer (Level 7)',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Case Study',
    sourceTitle: 'Nepal IT Officer & Telecom Systems Reference Syllabus (Paper II)',
    sourcePath: COMP_TECH_PHASE2_PDF,
    en: {
      title: 'Case Study / System Design: Architecting Nepal Telecom’s Mobile Money & eSIM Provisioning Platform',
      question:
        'Case: As Lead Computer Engineer at Nepal Telecom, you are tasked with architecting two tightly integrated national platforms launching concurrently: (1) a carrier mobile-money wallet (5,000 TPS peak during Dashain/festival transfers) complying with NRB Payment & Settlement rules, and (2) an automated GSMA-compliant eSIM Remote SIM Provisioning (SM-DP+) onboarding platform linked to Nepal’s National ID (NID). Design the high-level architecture, transaction ledger consistency, security, and failover plan.',
      marksAllocation: '5 + 5 = 10 Marks',
      introduction:
        'Combining high-concurrency sovereign mobile payments with cryptographic eSIM profile provisioning demands bank-grade financial consistency, KYC-linked identity binding, and zero-trust telecom security.',
      sections: [
        {
          heading: '1. Wallet Ledger Consistency & Peak 5,000 TPS Architecture',
          points: [
            'Double-entry immutable ledger (CP): Route API traffic via Anycast WAF/API Gateway into stateless Go/Java wallet services using Idempotency Keys (`UUIDv7`) so mobile network retries never double-debit; store double-entry debits/credits inside sharded PostgreSQL/Spanner-style Raft CP clusters with pessimistic row locks or serializable balances.',
            'Async isolation for non-critical paths: Offload SMS/push receipts, merchant loyalty points, and NRB FIU anti-money-laundering scoring onto partitioned Kafka topics while holding core wallet transfers sub-150 ms.',
          ],
        },
        {
          heading: '2. GSMA eSIM SM-DP+ Provisioning, KYC Security & Geo-DR',
          points: [
            'NID-verified zero-touch eSIM activation: Authenticate applicant via encrypted mTLS API call to DoNIDCR biometric/OTP gateway, reserve MSISDN/IMSI in HSS/UDM, and generate GSMA SGP.22 QR Activation Code via FIPS 140-3 HSM-backed SM-DP+ profile server—binding EID + IMSI securely.',
            'SIM-swap fraud defense & Active-Active DR: Enforce 24–48 hour cooling/alert locks on wallet high-value transfers immediately after any eSIM profile swap, mirror telemetry to 24/7 SIEM, and run Active-Active geo-redundancy across Kathmandu and Hetauda/Kohalpur with RPO = 0 and automated NRB audit trails.',
          ],
        },
      ],
      conclusion:
        'Idempotent double-entry CP ledgers, HSM-backed GSMA SM-DP+ eSIM binding with SIM-swap wallet locks, and dual-site RPO=0 DR deliver a resilient national fintech-telecom flagship.',
    },
    ne: {
      title: 'केस स्टडी / प्रणाली डिजाइन: नेपाल टेलिकमको मोबाइल मनी र eSIM प्रोभिजनिङ प्लेटफर्म',
      question:
        'समस्या: नेपाल टेलिकमको प्रमुख कम्प्युटर इन्जिनियरका रूपमा तपाईंलाई राष्ट्र बैङ्कको भुक्तानी नियमअनुरूप (दसैँमा प्रतिसेकेन्ड ५,००० TPS धान्न सक्ने) मोबाइल मनी वालेट र राष्ट्रिय परिचयपत्र (NID) सँग आबद्ध GSMA-अनुरूप eSIM (SM-DP+) प्लेटफर्म एकसाथ डिजाइन गर्ने जिम्मा दिइएको छ । उच्च–स्तरीय आर्किटेक्चर, लेजर शुद्धता, सुरक्षा र फेलओभर योजना प्रस्तुत गर्नुहोस् ।',
      marksAllocation: '५ + ५ = १० अङ्क',
      introduction:
        'उच्च–दबावको मोबाइल वित्तीय कारोबार र क्रिप्टोग्राफिक eSIM प्रोभिजनिङ एकीकृत गर्दा दोहोरो–प्रविष्टि वित्तीय शुद्धता, बलियो KYC र जिरो–ट्रस्ट सुरक्षा अपरिहार्य हुन्छ ।',
      sections: [
        {
          heading: '१. ५,००० TPS वालेट लेजर र उच्च–उपलब्ध संरचना',
          points: [
            'अपरिवर्तनीय Double-Entry CP लेजर: मोबाइल नेटवर्क पुनःप्रयासमा दोहोरो रकम नकाटियोस् भनी Idempotency Key अनिवार्य गर्ने र MSISDN अनुसार सार्डिङ गरिएको Raft/CP डेटाबेसमा सिङ्क्रोनाइज्ड डबल–इन्ट्री लेजर राख्ने ।',
            'असमकालिक अलग व्यवस्थापन: SMS रसिद, लोयल्टी र राष्ट्र बैङ्क AML/FIU जाँचलाई Kafka स्ट्रिममा पठाई मुख्य ब्यालेन्स ट्रान्सफर <१५० मिलिसेकेन्डमै सम्पन्न गर्ने ।',
          ],
        },
        {
          heading: '२. GSMA eSIM SM-DP+, सुरक्षा र भू–विविध DR योजना',
          points: [
            'NID प्रमाणीकरण र SM-DP+ प्रोभिजनिङ: mTLS मार्फत राष्ट्रिय परिचयपत्र प्रणालीबाट ग्राहक यकिन गरी HSS/UDM मा IMSI सुरक्षित गरेर HSM-आधारित GSMA SM-DP+ बाट सुरक्षित QR eSIM प्रोफाइल जारी गर्ने ।',
            'SIM-Swap ठगी प्रतिरक्षा र RPO=0 DR: eSIM परिवर्तन हुनासाथ २४–४८ घण्टा उच्च–रकम वालेट ट्रान्सफरमा सुरक्षा लक/चेतावनी राख्ने, २४/७ SIEM निगरानी गर्ने र काठमाडौँ–हेटौँडा/कोहलपुरबीच RPO=0 Active-Active DR सञ्चालन गर्ने ।',
          ],
        },
      ],
      conclusion:
        'Idempotent डबल–इन्ट्री लेजर, HSM सुरक्षित SM-DP+ eSIM, SIM-Swap वालेट सुरक्षा र द्वैध–क्षेत्रीय RPO=0 DR ले भरपर्दो राष्ट्रिय फिनटेक–टेलिकम प्लेटफर्म निर्माण गर्दछ ।',
    },
    rubric: [
      {
        en: 'Designed 5,000 TPS idempotent double-entry sharded CP ledger with async Kafka notifications/AML.',
        ne: '५,००० TPS का लागि Idempotent डबल–इन्ट्री CP लेजर र Kafka AML/नोटिफिकेसन डिजाइन गरिएको ।',
      },
      {
        en: 'Integrated NID KYC eKYC, HSM-backed GSMA SM-DP+ eSIM, post-swap wallet freeze, and RPO=0 Geo-DR.',
        ne: 'NID केवाईसी, HSM सुरक्षित SM-DP+ eSIM, SIM-Swap लक र RPO=0 भू–विविध DR समेटिएको ।',
      },
    ],
  },
];
