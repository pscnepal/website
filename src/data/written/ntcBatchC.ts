import { ntcWQ } from './writtenFactory';
import type { WrittenQuestion } from './types';

const NTC_PDF =
  'https://psc.gov.np/site_uploads/course/20231110070338654dd5cad73731.pdf';
const ETA_PDF =
  'https://giwmscdnone.gov.np/media/pdf_upload/15.%20%E0%A4%B5%E0%A4%BF%E0%A4%A6%E0%A5%8D%E0%A4%AF%E0%A5%81%E0%A4%A4%E0%A5%80%E0%A4%AF%20(%E0%A4%87%E0%A4%B2%E0%A5%87%E0%A4%95%E0%A5%8D%E0%A4%9F%E0%A5%8D%E0%A4%B0%E0%A5%8B%E0%A4%A8%E0%A4%BF%E0%A4%95)%20%E0%A4%95%E0%A4%BE%E0%A4%B0%E0%A5%8B%E0%A4%AC%E0%A4%BE%E0%A4%B0%20%E0%A4%90%E0%A4%A8%2C%20%E0%A5%A8%E0%A5%A6%E0%A5%AC%E0%A5%A9_jkxllj0.pdf';

export const NTC_BATCH_C_QUESTIONS: WrittenQuestion[] = [
  ntcWQ({
    id: 'PSC-WR-5058',
    subject: 'Relational Database Design',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Relational Normalization & OLTP vs OLAP Modeling',
    sourcePath: NTC_PDF,
    en: {
      title: 'Database Normalization (1NF–BCNF & 4NF) vs Controlled Denormalization for Telecom Analytics',
      question:
        'Explain how **3NF**, **BCNF**, and **4NF** eliminate insertion, update, and deletion anomalies in subscriber CRM databases—and justify when telecom engineers deliberately denormalize schemas for high-speed CDR analytics.',
      introduction:
        'Unnormalized billing tables corrupt customer addresses across thousands of call rows; over-normalized OLAP warehouses stall dashboard joins.',
      sections: [
        [
          '1. Strict Normal Forms for OLTP Consistency',
          '**1NF** enforces atomic attributes; **2NF** removes partial dependencies on composite keys; **3NF** removes transitive non-key dependencies; **BCNF** guarantees every determinant is a candidate superkey (catching overlapping multi-key dependencies); and **4NF** eliminates independent multi-valued dependencies (e.g., splitting a subscriber’s multiple SIMs from multiple billing emails).',
        ],
        [
          '2. Controlled Denormalization in OLAP Warehouses',
          'For billion-row CDR reporting, multi-way OLTP joins crush I/O; engineers maintain BCNF/3NF in OLTP **system-of-record** tables while materializing pre-joined **Star/Snowflake Fact Tables** or summary cubes in OLAP analytics—preserving consistency via automated ETL/CDC pipelines.',
        ],
      ],
      conclusion:
        'Keep OLTP CRM/billing strictly BCNF-clean and denormalize selectively inside read-only analytical warehouse schemas.',
    },
    ne: {
      title: 'डेटाबेस नर्मलाइजेसन (1NF–BCNF र 4NF) बनाम टेलिकम विश्लेषणात्मक डिनर्मलाइजेसन',
      question:
        'ग्राहक CRM डेटाबेसमा **3NF**, **BCNF** र **4NF** ले अपडेट तथा डिलिट विसङ्गति (Anomalies) कसरी हटाउँछन्? र अरबौँ CDR पङ्क्ति विश्लेषण गर्दा कहिले नियन्त्रित डिनर्मलाइजेसन आवश्यक पर्दछ लेख्नुहोस् ।',
      introduction:
        'अव्यवस्थित OLTP तालिकाले ग्राहक डेटा असंगत बनाउँछ भने अत्यधिक नर्मलाइज्ड वेयरहाउसमा जटिल जोइनले रिपोर्टिङ सुस्त बनाउँछ ।',
      sections: [
        [
          '१. OLTP शुद्धताका लागि उच्च नर्मल रूपहरू',
          '**1NF** परमाणु मान, **2NF** आंशिक निर्भरता निवारण, **3NF** ट्रान्जिटिभ निर्भरता निवारण, **BCNF** (प्रत्येक निर्धारक सुपरकी हुनैपर्ने), र **4NF** ले स्वतन्त्र बहु–मान निर्भरता (जस्तै एउटै ग्राहकका अनेक सिम र अनेक इमेल अलग राख्ने) हटाई डेटा विसङ्गति रोक्दछन् ।',
        ],
        [
          '२. OLAP वेयरहाउसमा नियन्त्रित डिनर्मलाइजेसन',
          'मुख्य OLTP प्रणालीलाई BCNF/3NF मा शुद्ध राख्दै अरबौँ CDR विश्लेषणका लागि Star/Snowflake **Fact Table** र मटेरियलाइज्ड सारांश तालिकामा CDC मार्फत नियन्त्रित डिनर्मलाइजेसन गर्दा रिपोर्टिङ गति धेरै गुणाले बढ्दछ ।',
        ],
      ],
      conclusion:
        'मुख्य ट्रान्जेक्सन डेटाबेसमा BCNF कडाइ र पठन–मात्र OLAP वेयरहाउसमा डिनर्मलाइजेसन अपनाउनु उत्तम अभ्यास हो ।',
    },
    rubric: [
      ['Distinguished 3NF, BCNF (every determinant a superkey), and 4NF multi-valued dependencies.', '3NF, BCNF र 4NF बहु–मान निर्भरता निवारण सही स्पष्ट गरिएको ।'],
      ['Balanced strict OLTP BCNF integrity against OLAP star-schema denormalization via ETL/CDC.', 'OLTP शुद्धता र OLAP डिनर्मलाइजेसन सन्तुलन समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5059',
    subject: 'Advanced Database Indexing',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Database Internals & Spatial/Log Indexing',
    sourcePath: NTC_PDF,
    en: {
      title: 'Specialized Database Indexes: GIN, GiST, BRIN & Covering Indexes Beyond Standard B+ Trees',
      question:
        'Standard B+ Tree indexes choke on GIS cell-tower coverage polygons, nested JSONB logs, or 50-TB monotonic CDR tables. Explain PostgreSQL’s **GIN**, **GiST**, **BRIN**, and **Covering (`INCLUDE`) Indexes**.',
      introduction:
        'Picking specialized index structures shrinks index RAM footprints by 90%+ while turning sluggish spatial and JSON queries instantaneous.',
      sections: [
        [
          '1. Matching Index Structures to Data Shapes',
          '**GIN (Generalized Inverted Index)** maps multi-valued elements inside JSONB attributes, arrays, or full-text tokens with rapid reads at heavier write cost. **GiST (Generalized Search Tree)** indexes balanced R-tree bounding boxes for PostGIS queries ("all BTS towers within 3 km of landslide polygon"). **BRIN (Block Range Index)** stores only `min/max` timestamps per 128-page disk block—consuming <1% of B+ Tree size for naturally ordered append-only CDR/syslog tables.',
        ],
        [
          '2. Covering Indexes & Index-Only Scans',
          'Adding `INCLUDE (tariff_id, status)` onto a subscriber MSISDN B+ Tree lets queries read required columns straight out of the index leaf page via **Index-Only Scan**, skipping random heap page I/O completely.',
        ],
      ],
      conclusion:
        'Combining BRIN for time-ordered logs, GiST for GIS RF polygons, GIN for JSONB, and `INCLUDE` covering indexes unlocks extreme query efficiency.',
    },
    ne: {
      title: 'विशेष डेटाबेस इन्डेक्सहरू: B+ Tree बाहेक GIN, GiST, BRIN र कभरिङ इन्डेक्स',
      question:
        'टेलिकम GIS टावर कभरेज, JSONB कन्फिग र ५० TB क्रमिक CDR लगमा सामान्य B+ Tree इन्डेक्स भारी वा असफल हुन्छ । PostgreSQL का **GIN**, **GiST**, **BRIN** र **Covering (`INCLUDE`)** इन्डेक्सको उपयोग लेख्नुहोस् ।',
      introduction:
        'डेटाको प्रकृतिअनुसार सही इन्डेक्स छान्दा ९०% भन्दा बढी मेमोरी जोगिन्छ र जटिल स्थानिक तथा समय–शृङ्खला खोजी मिलिसेकेन्डमा पूरा हुन्छ ।',
      sections: [
        [
          '१. डेटा प्रकृतिअनुसार GIN, GiST र BRIN छनोट',
          '**GIN** ले JSONB र फुल–टेक्स्ट की–टोकनहरू इन्भर्टेड सूचीमा राख्दछ; **GiST** ले PostGIS R-tree बाट ‘३ किमी भित्रका सबै टावर’ जस्ता स्थानिक क्वेरी चलाउँछ; र **BRIN** ले क्रमिक समय–अङ्कित ठूला CDR तालिकाका प्रति १२८–पेज ब्लकको केवल `min/max` राखी B+ Tree को १% भन्दा कम आकारमै स्क्यान छिटो बनाउँछ ।',
        ],
        [
          '२. Covering (`INCLUDE`) इन्डेक्सबाट Index-Only Scan',
          'इन्डेक्समै `INCLUDE` मार्फत बारम्बार चाहिने अतिरिक्त कोलम राख्दा मुख्य हिप–टेबल डिस्कमा नपुगी **Index-Only Scan** बाटै नतिजा आउँछ ।',
        ],
      ],
      conclusion:
        'स्थानिक डेटामा GiST, समय–क्रममा BRIN, JSONB मा GIN र तातो क्वेरीमा कभरिङ इन्डेक्सले डेटाबेस गति बहुगुणित पार्दछन् ।',
    },
    rubric: [
      ['Mapped GIN (JSONB/FTS), GiST (PostGIS spatial), and BRIN (tiny min/max append logs).', 'GIN (JSONB), GiST (GIS) र BRIN (क्रमिक समय–लग) सही प्रयोग क्षेत्र देखाइएको ।'],
      ['Explained Covering INCLUDE indexes enabling heap-free Index-Only Scans.', 'कभरिङ (`INCLUDE`) इन्डेक्सबाट हिप–रहित Index-Only Scan स्पष्ट गरिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5060',
    subject: 'Distributed Databases & Transactions',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Sharding & Distributed Transaction Patterns',
    sourcePath: NTC_PDF,
    en: {
      title: 'Database Sharding, Hotspot Prevention & Distributed Saga Patterns vs Two-Phase Commit (2PC)',
      question:
        'When 15 million Nepali telecom subscribers exceed one PostgreSQL node, teams shard databases horizontally. Explain **Consistent Hashing vs Range Sharding hotspots**, and compare **Two-Phase Commit (2PC)** against **Choreography/Orchestration Sagas**.',
      introduction:
        'Naive timestamp sharding funnels 100% of live traffic onto a single "today" shard while blocking 2PC locks freeze microservices during outages.',
      sections: [
        [
          '1. Shard-Key Design & Hotspot Mitigation',
          'Range-partitioning strictly on `timestamp` hammers the latest shard relentlessly; hashing `subscriber_id` (MSISDN) distributes OLTP writes evenly across nodes via **Consistent Hashing** (virtual nodes minimizing resharding movement)—or combines `hash(MSISDN) + monthly time-range` partitions for smooth retention drops.',
        ],
        [
          '2. 2PC Blocking Risk vs Saga Compensating Transactions',
          '**2PC (XA)** enforces atomic cross-shard commits via Coordinator prepare/commit phases, yet blocks locks indefinitely if the coordinator crashes mid-phase and limits availability under network partitions. Cloud microservices therefore use **Sagas** (Choreography events or Orchestration workflows like Temporal): executing local ACID commits sequentially and firing explicit **Compensating Transactions** (e.g., refunding wallet balance if SIM activation fails).',
        ],
      ],
      conclusion:
        'Consistent-hashed MSISDN shard keys paired with idempotent Orchestrated Sagas scale distributed billing without 2PC deadlocks.',
    },
    ne: {
      title: 'डेटाबेस सार्डिङ, हटस्पट रोकथाम र टू–फेज कमिट (2PC) बनाम वितरित सागा (Saga) ढाँचा',
      question:
        '१.५ करोड ग्राहक हुँदा डेटाबेस तेर्सो विभाजन (Sharding) गरिन्छ । **कन्सिस्टेन्ट ह्यासिङ बनाम रेन्ज हटस्पट** व्याख्या गर्दै माइक्रोसर्भिसमा **2PC** भन्दा **Saga (कम्पेन्सेटिङ ट्रान्जेक्सन)** किन रुचाइन्छ लेख्नुहोस् ।',
      introduction:
        'गलत सार्ड–कीले सारा लोड एउटै नोडमा थुपार्दछ भने 2PC लकले नेटवर्क अवरोधमा सबै सेवा रोकिदिन्छ ।',
      sections: [
        [
          '१. सार्ड–की चयन र हटस्पट सन्तुलन',
          'केवल `timestamp` मा रेन्ज सार्डिङ गर्दा आजकै सार्डमा १००% लोड थुप्रिन्छ; **Consistent Hashing** (भर्चुअल नोडसहित `MSISDN` ह्यास) ले लेखन भार सबै नोडमा समान बाँड्दछ र नोड थप्दा न्यूनतम डेटा सार्दछ ।',
        ],
        [
          '२. ब्लकिङ 2PC बनाम नन–ब्लकिङ सागा (Saga)',
          '**2PC** ले समन्वयकर्ता क्र्यास हुँदा रिसोर्स लक गरी राख्दछ; **Saga** ढाँचाले प्रत्येक सेवामा स्थानीय ACID कमिट गरी पछिल्लो चरण असफल भएमा पूर्वनिर्धारित **Compensating Transaction** (जस्तै ब्यालेन्स फिर्ता) चलाएर अन्तिम सुसंगति कायम गर्दछ ।',
        ],
      ],
      conclusion:
        'MSISDN कन्सिस्टेन्ट ह्यासिङ र इडेम्पोटेन्ट अर्केस्ट्रेटेड सागाले वितरित बिलिङ प्रणालीलाई उच्च उपलब्ध बनाउँछन् ।',
    },
    rubric: [
      ['Contrasted timestamp hot-spotting vs Consistent Hashing on MSISDN with virtual nodes.', 'टाइमस्ट्याम्प हटस्पट र भर्चुअल नोडसहित MSISDN कन्सिस्टेन्ट ह्यासिङ स्पष्ट गरिएको ।'],
      ['Compared blocking XA/2PC locks against non-blocking Sagas + compensating actions.', 'ब्लकिङ 2PC र नन–ब्लकिङ सागा कम्पेन्सेसन तुलना गरिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5061',
    subject: 'Polyglot NoSQL Architectures',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — NoSQL Storage Engines & Polyglot Persistence',
    sourcePath: NTC_PDF,
    en: {
      title: 'Polyglot NoSQL Persistence: LSM-Tree Wide-Column, Time-Series & Graph Databases in Telecom',
      question:
        'Justify why carrier architectures combine **Wide-Column LSM stores (Cassandra/ScyllaDB)**, **Time-Series engines (TimescaleDB/InfluxDB)**, and **Graph DBs (Neo4j)** instead of forcing every dataset into one monolithic RDBMS.',
      introduction:
        'Append-heavy CDR ingestion, millisecond RF KPI streams, and multi-hop SIM-fraud rings exhibit radically opposite read/write geometry.',
      sections: [
        [
          '1. LSM-Tree Wide-Column & Time-Series Compression',
          '**Cassandra/ScyllaDB** replace random B-Tree disk seeks with sequential **LSM-Tree** (MemTable + CommitLog → immutable SSTables + Bloom filters + background compaction), sustaining millions of geo-replicated CDR/session writes per second cleanly. **Time-Series DBs** exploit Gorilla delta-of-delta + float XOR compression to shrink 1-second BTS KPI telemetry by 10–20× inside automated chunk retention policies.',
        ],
        [
          '2. Native Graph Traversal for Telecom Fraud Rings',
          'Relational self-joins degrade exponentially past 4 hops when tracing stolen mobile-money transfers or collusive SIM-box clusters; **Graph DBs** use **Index-Free Adjacency** (direct pointer hops) evaluating 5-hop mule networks in milliseconds.',
        ],
      ],
      conclusion:
        'Polyglot persistence places high-ingest CDRs on LSM stores, telemetry on TSDBs, and fraud rings on native Graph engines.',
    },
    ne: {
      title: 'टेलिकममा बहु–प्रकार NoSQL डेटाबेस: LSM वाइड–कोलम, टाइम–सिरिज र ग्राफ डेटाबेस',
      question:
        'सबै डेटा एउटै RDBMS मा राख्नुको सट्टा टेलिकमले **वाइड–कोलम LSM (Cassandra/ScyllaDB)**, **टाइम–सिरिज DB** र **ग्राफ DB (Neo4j)** किन सँगै प्रयोग गर्दछन् लेख्नुहोस् ।',
      introduction:
        'तीव्र CDR लेखन, सेकेन्ड–पिच्छेका टावर मेट्रिक्स र बहु–तह ठगी सञ्जाल खोजीका डेटा संरचनागत आवश्यकता नितान्त फरक हुन्छन् ।',
      sections: [
        [
          '१. LSM-Tree वाइड–कोलम र टाइम–सिरिज कम्प्रेसन',
          '**Cassandra/ScyllaDB** ले र्‍यान्डम B-Tree सिक हटाई **LSM-Tree** (MemTable र क्रमिक SSTable कम्प्याक्सन) बाट प्रतिसेकेन्ड लाखौँ CDR सहजै लेख्दछन्; **Time-Series DB** ले डेल्टा–अफ–डेल्टा कम्प्रेसनबाट टावर KPI स्टोरेज १०–२० गुणा सानो बनाउँछन् ।',
        ],
        [
          '२. ठगी सञ्जाल पत्ता लगाउन ग्राफ डेटाबेस',
          'चोरी रकम वा SIM-Box सञ्जालको ४–५ तहको सम्बन्ध खोज्दा SQL जोइन अत्यन्त सुस्त हुन्छ; **Graph DB** ले **Index-Free Adjacency** बाट प्रत्यक्ष नोड–एज फड्को मारी मिलिसेकेन्डमा ठगी चक्र पत्ता लगाउँछ ।',
        ],
      ],
      conclusion:
        'CDR मा LSM स्टोर, टेलिमेट्रीमा TSDB र ठगी विश्लेषणमा ग्राफ डेटाबेस प्रयोग गर्नु नै सटीक पोलिग्लट आर्किटेक्चर हो ।',
    },
    rubric: [
      ['Explained LSM MemTable/SSTable sequential write speed and TSDB delta compression.', 'LSM-Tree क्रमिक लेखन गति र TSDB डेल्टा कम्प्रेसन स्पष्ट गरिएको ।'],
      ['Justified Graph DB Index-Free Adjacency for multi-hop telecom fraud detection.', 'मल्टी–हप ठगी पहिचानमा ग्राफ DB को Index-Free Adjacency समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5062',
    subject: 'Distributed Caching Engineering',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — In-Memory Caching & High-Concurrency Resilience',
    sourcePath: NTC_PDF,
    en: {
      title: 'Distributed Caching Patterns (Redis): Cache-Aside, Cache Stampede, Penetration & Hotkeys',
      question:
        'During viral flash sales or exam results, Redis caches face three classic failure modes: **Cache Stampede**, **Cache Penetration**, and **Single Hot-Key Saturation**. Detail mitigation patterns alongside Cache-Aside vs Write-Through.',
      introduction:
        'Improper caching converts a millisecond Redis miss spike into a full-cluster database avalanche within seconds.',
      sections: [
        [
          '1. Cache Strategies: Cache-Aside vs Write-Through',
          '**Cache-Aside (Lazy Loading)** reads cache first, queries DB on miss, and populates Redis with jittered TTL—keeping cache lean for hot profiles; **Write-Through** updates cache and DB synchronously together for strong balance consistency at higher write latency.',
        ],
        [
          '2. Defeating Stampede, Penetration & Hot-Keys',
          'Stop **Cache Stampede** (thousands concurrently missing one expired key) via `Singleflight` request coalescing, distributed mutex locks, or probabilistic early refresh (`XFetch`); stop **Cache Penetration** (floods of non-existent subscriber IDs hitting DB) using negative caching (`NULL` short TTL) or front-door **Bloom Filters**; and spread **Hot-Keys** (viral promo banners) using client-side local L1 cache + randomized key suffixes.',
        ],
      ],
      conclusion:
        'Jittered TTLs, `Singleflight` coalescing, Bloom penetration shields, and L1 hot-key replication keep Redis and upstream DBs rock solid.',
    },
    ne: {
      title: 'वितरित क्यासिङ (Redis): Cache-Aside, क्यास स्ट्याम्पिड, पेनिट्रेसन र हट–की सुरक्षा',
      question:
        'नतिजा प्रकाशन वा अफरका बेला क्यास प्रणालीमा आउने **Cache Stampede**, **Cache Penetration** र **Hot-Key** अवरोध कसरी रोकिन्छ? Cache-Aside र Write-Through रणनीतिसहित लेख्नुहोस् ।',
      introduction:
        'त्रुटिपूर्ण क्यास डिजाइनले एउटै की समाप्त हुँदा हजारौँ क्वेरी सिधै मूल डेटाबेसमा पठाई सम्पूर्ण सेवा क्र्यास गराउन सक्दछ ।',
      sections: [
        [
          '१. Cache-Aside बनाम Write-Through र TTL जिटर',
          '**Cache-Aside** ले मिस भए मात्र डेटाबेसबाट तानेर अनियमित जिटरसहित TTL राख्दछ; **Write-Through** ले क्यास र DB सँगै अपडेट गर्दछ । एकैचोटि हजारौँ की म्याद नसकिऊन् भनी TTL मा र्‍यान्डम जिटर थपिन्छ ।',
        ],
        [
          '२. स्ट्याम्पिड, पेनिट्रेसन र हट–की समाधान',
          '**Stampede** रोक्न `Singleflight` अनुरोध एकीकरण वा अग्रिम रिफ्रेस (`XFetch`) प्रयोग गरिन्छ; **Penetration** (नभएका ID को आक्रमण) रोक्न नेगेटिभ क्यास र **Bloom Filter** राखिन्छ; र **Hot-Key** को लोड घटाउन स्थानीय L1 इन–प्रोसेस क्यास वा रिप्लिका–की प्रयोग गरिन्छ ।',
        ],
      ],
      conclusion:
        'TTL जिटर, `Singleflight`, ब्लुम फिल्टर र स्थानीय L1 क्यासले उच्च चापमा पनि डेटाबेस सुरक्षित राख्दछन् ।',
    },
    rubric: [
      ['Contrasted Cache-Aside vs Write-Through and explained TTL jitter.', 'Cache-Aside र Write-Through भिन्नता तथा TTL जिटर स्पष्ट गरिएको ।'],
      ['Solved Stampede (Singleflight/XFetch), Penetration (Bloom/Negative), and Hot-Keys (L1).', 'स्ट्याम्पिड, पेनिट्रेसन र हट–की तीनै विफलताको समाधान समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5063',
    subject: 'Data Synchronization & CDC',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Event Streaming & Reliable Data Sync',
    sourcePath: NTC_PDF,
    en: {
      title: 'Transactional Outbox Pattern & Debezium Log-Based CDC: Ending Dual-Write Inconsistency',
      question:
        'When a telecom service commits to PostgreSQL and then fails midway trying to publish an activation event to Kafka ("Dual-Write Problem"), billing and CRM fall permanently out of sync. Explain the **Transactional Outbox + Debezium WAL CDC** pattern.',
      introduction:
        'Two separate network calls across DB and Kafka cannot be atomic without either slow 2PC or database-log Change Data Capture.',
      sections: [
        [
          '1. Why Application Dual-Writes Silently Break',
          'If a microservice commits SQL first and crashes before `kafka.send()`, downstream billing never learns; reversing the order leaves phantom Kafka events when SQL rolls back. Polling `SELECT` queries every second adds lock/read load and misses rapid deletes.',
        ],
        [
          '2. Atomic Outbox Table + WAL Log-Based CDC',
          'Write both the domain entity update AND an event payload into an **`outbox` table inside the exact same local ACID DB transaction**. **Debezium** tails PostgreSQL’s internal Write-Ahead Log (`WAL`) asynchronously at near-zero query overhead—streaming committed `outbox` rows reliably to Kafka (`at-least-once`) where idempotent consumers deduplicate cleanly.',
        ],
      ],
      conclusion:
        'Transactional Outbox paired with WAL-tailing Debezium CDC guarantees atomic DB-to-Kafka consistency with zero dual-write drift.',
    },
    ne: {
      title: 'ट्रान्जेक्सनल आउटबक्स ढाँचा र Debezium WAL CDC: डुअल–राइट असंगति अन्त्य',
      question:
        'एप्लिकेसनले SQL डेटाबेसमा कमिट गरेपछि Kafka मा इभेन्ट पठाउँदा बीचमै क्र्यास भएमा प्रणाली असंगत (Dual-Write Problem) बन्दछ । **Transactional Outbox र Debezium WAL CDC** ले यो समस्या कसरी हल गर्दछ लेख्नुहोस् ।',
      introduction:
        'छुट्टाछुट्टै डेटाबेस र मेसेज ब्रोकरमा एउटै एप्लिकेसन कोडबाट एकैचोटि लेख्दा नेटवर्क वा क्र्यास विफलताले डेटा बेमेल बनाउँछ ।',
      sections: [
        [
          '१. डुअल–राइट विफलता र पोलिङको सीमा',
          'DB कमिट पछि Kafka फेल भए इभेन्ट हराउँछ र उल्टो क्रममा SQL रोलब्याक हुँदा झुटो इभेन्ट पुग्दछ; बारम्बार `SELECT` पोलिङ गर्दा डेटाबेस लोड बढ्छ ।',
        ],
        [
          '२. स्थानीय आउटबक्स र WAL-आधारित Debezium CDC',
          'मुख्य डेटा र इभेन्ट पेलोड एउटै **स्थानीय ACID ट्रान्जेक्सन** भित्रै `outbox` तालिकामा लेखिन्छ; **Debezium** ले डेटाबेसमा भार नपारी Write-Ahead Log (WAL) पढेर Kafka मा इभेन्ट पठाउँछ र इडेम्पोटेन्ट उपभोक्ताले डुप्लिकेट व्यवस्थापन गर्दछन् ।',
        ],
      ],
      conclusion:
        'एउटै स्थानीय ACID आउटबक्स र WAL CDC ले शून्य डुअल–राइट त्रुटिसहित विश्वसनीय इभेन्ट स्ट्रिमिङ दिन्छ ।',
    },
    rubric: [
      ['Diagnosed commit/crash dual-write divergence between RDBMS and Kafka.', 'DB कमिट र Kafka प्रकाशनबीचको डुअल–राइट विफलता स्पष्ट गरिएको ।'],
      ['Explained single-ACID Outbox table + non-intrusive WAL tailing CDC (Debezium).', 'स्थानीय ACID आउटबक्स र WAL-आधारित Debezium CDC समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5064',
    subject: 'Software Architecture & Design',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Object-Oriented Design & Clean Architecture',
    sourcePath: NTC_PDF,
    en: {
      title: 'SOLID Principles & Hexagonal (Ports & Adapters) Architecture in Carrier Rating Systems',
      question:
        'Telecom billing engines often collapse into "Big Balls of Mud" tightly coupled to legacy Oracle schemas and SOAP vendor APIs. Explain how **SOLID** (specifically Dependency Inversion) and **Hexagonal Architecture** isolate core business rules cleanly.',
      introduction:
        'When tariff calculations sit embedded inside database stored procedures and vendor XML parsers, swapping payment gateways becomes a multi-year nightmare.',
      sections: [
        [
          '1. Dependency Inversion & Core SOLID Discipline',
          '**Single Responsibility** isolates tariff math from SMS alerts; **Open-Closed** adds new 5G bundle rules via extensible strategies without editing core loops; **Interface Segregation** keeps client ports lean; and **Dependency Inversion (DIP)** dictates that high-level Domain Billing rules *never* import Postgres SQL drivers or vendor HTTP SDKs directly—both depend on abstract **Port interfaces**.',
        ],
        [
          '2. Hexagonal Ports & Adapters Testability',
          'Core Domain entities sit inside the inner Hexagon defining Driving Ports (API/CLI use-cases) and Driven Ports (`TariffRepository`, `SmsGateway`); concrete **Adapters** (Postgres/Kafka/vendor REST) plug cleanly around the perimeter—letting teams unit-test thousands of rating edge cases in milliseconds with pure in-memory fake adapters.',
        ],
      ],
      conclusion:
        'Hexagonal Ports & Adapters grounded in Dependency Inversion turn fragile vendor-locked telco monoliths into fast-evolving modular domains.',
    },
    ne: {
      title: 'SOLID सिद्धान्त र हेक्जागोनल (Ports & Adapters) आर्किटेक्चर: बिलिङ प्रणाली मोड्युलरिटी',
      question:
        'डेटाबेस स्किमा र भेन्डर SOAP/XML सँग सिधै टाँसिएको बिलिङ कोड परिवर्तन गर्न कठिन हुन्छ । **SOLID (विशेषतः Dependency Inversion)** र **Hexagonal आर्किटेक्चर** ले मुख्य व्यापार नियम कसरी अलग गर्दछन् लेख्नुहोस् ।',
      introduction:
        'प्रविधि र डेटाबेस भेन्डर फेरिरहन्छन् तर मुख्य टेलिकम ट्यारिफ नियम स्थिर रहन्छ; यिनलाई प्रविधिबाट स्वतन्त्र राख्न सफा आर्किटेक्चर चाहिन्छ ।',
      sections: [
        [
          '१. SOLID र Dependency Inversion (DIP) अनुशासन',
          'Single Responsibility र Open-Closed ले ट्यारिफ नियमलाई विस्तारयोग्य बनाउँछन् भने **DIP** अनुसार उच्च–स्तरीय डोमेन नियमले सिधै SQL वा बाह्य SDK निर्भरता नराखी अमूर्त **Port इन्टरफेस** मा मात्र निर्भर हुनुपर्दछ ।',
        ],
        [
          '२. हेक्जागोनल पोर्ट र एड्याप्टर परीक्षण सहजता',
          'भित्री हेक्जागनमा शुद्ध डोमेन नियम राखी बाहिरी घेरामा PostgreSQL, Kafka वा पेमेन्ट **Adapters** जोड्नाले डेटाबेस वा सर्भरबिनै इन–मेमोरी फेक एड्याप्टरबाट हजारौँ बिलिङ केस मिलिसेकेन्डमा परीक्षण गर्न सकिन्छ ।',
        ],
      ],
      conclusion:
        'Dependency Inversion र हेक्जागोनल ढाँचाले सफ्टवेयरलाई भेन्डर–स्वतन्त्र, परीक्षणयोग्य र दीर्घकालीन बनाउँछन् ।',
    },
    rubric: [
      ['Applied SRP, OCP, ISP, and especially DIP abstracting Domain logic from DB/vendor SDKs.', 'SOLID विशेषतः DIP बाट डोमेन नियमलाई प्रविधिबाट अलग गरिएको ।'],
      ['Illustrated Hexagonal Ports/Adapters enabling millisecond DB-free domain unit testing.', 'हेक्जागोनल पोर्ट–एड्याप्टर र द्रुत युनिट परीक्षण लाभ समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5065',
    subject: 'Resilient Software Patterns',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Design Patterns & Fault Tolerance',
    sourcePath: NTC_PDF,
    en: {
      title: 'Resilience & Behavioral Design Patterns: Circuit Breaker, Bulkhead, Strategy & Decorator',
      question:
        'When a single third-party mobile-banking API hangs for 30 seconds, cascading thread-pool exhaustion crashes an entire telecom self-care portal. Explain **Circuit Breaker**, **Bulkhead Isolation**, **Strategy**, and **Decorator** patterns.',
      introduction:
        'Clean enterprise platforms combine classic GoF flexibility patterns with cloud-era failure containment so one slow partner never downs the whole fleet.',
      sections: [
        [
          '1. Cloud Stability Patterns: Circuit Breaker & Bulkhead',
          'A **Circuit Breaker** tracks failure/timeout ratios across three states (`Closed` → trips `Open` failing fast in <1ms without tying up threads → tests `Half-Open` recovery). **Bulkhead Isolation** partitions thread/connection pools per downstream dependency (just like ship watertight compartments) so an unresponsive bank gateway never starves SIM-KYC or balance queries.',
        ],
        [
          '2. Flexible GoF Composition: Strategy & Decorator',
          '**Strategy** swaps prepaid rating/tax policies dynamically at runtime cleanly without giant `switch` chains; **Decorator** wraps base HTTP/RPC clients orthogonally with retries, jittered backoff, logging, and tracing headers without subclass explosion.',
        ],
      ],
      conclusion:
        'Pairing Bulkheads and Circuit Breakers with Strategy/Decorator composition keeps distributed telecom gateways both modular and outage-resistant.',
    },
    ne: {
      title: 'डिजाइन प्याटर्न र सहनशीलता: Circuit Breaker, Bulkhead, Strategy र Decorator',
      question:
        'तेस्रो पक्षको बैङ्किङ गेटवे ३० सेकेन्ड अड्किँदा पूरा टेलिकम पोर्टल क्र्यास हुने समस्या आउँछ । **Circuit Breaker**, **Bulkhead Isolation**, **Strategy** र **Decorator** प्याटर्नले प्रणाली कसरी जोगाउँछन् लेख्नुहोस् ।',
      introduction:
        'डिजाइन प्याटर्नले कोडको लचकता मात्र होइन, बाह्य सेवा विफल हुँदा पूरै प्रणाली ढल्न नदिने आइसोलेसन सुरक्षा समेत दिन्छ ।',
      sections: [
        [
          '१. विफलता नियन्त्रण: Circuit Breaker र Bulkhead',
          '**Circuit Breaker** (Closed → Open → Half-Open) ले बिग्रिएको बाह्य सेवामा थ्रेड नअड्काई तुरुन्त फेल–फास्ट जवाफ दिन्छ; **Bulkhead** ले जहाजका पानी–नछिर्ने कोठाझैँ प्रत्येक बाह्य साझेदारका लागि छुट्टै कनेक्सन/थ्रेड पुल राखी एकको ढिलाइले अरू सेवा रोकिन दिँदैन ।',
        ],
        [
          '२. मोड्युलर संरचना: Strategy र Decorator',
          '**Strategy** प्याटर्नले जटिल `if/else` हटाई रनटाइममा कर/ट्यारिफ नियम फेर्न दिन्छ भने **Decorator** ले मूल क्लास नछोई लगिङ, रिट्राई र ट्रेसिङ तह क्रमशः जोड्दछ ।',
        ],
      ],
      conclusion:
        'Bulkhead र Circuit Breaker सँग Strategy/Decorator को प्रयोगले वितरित टेलिकम सेवा सफा र विफलता–सहनशील बनाउँछ ।',
    },
    rubric: [
      ['Explained Circuit Breaker Open/Half-Open states and Bulkhead thread-pool isolation.', 'Circuit Breaker का तीन अवस्था र Bulkhead पुल पृथकीकरण स्पष्ट गरिएको ।'],
      ['Applied Strategy (swappable algorithms) and Decorator (orthogonal retries/telemetry).', 'Strategy र Decorator को व्यावहारिक कोड संरचना समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5066',
    subject: 'Distributed API Design',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — API Protocols (REST, gRPC & GraphQL)',
    sourcePath: NTC_PDF,
    en: {
      title: 'API Architecture Choices: REST/OpenAPI vs gRPC (Protobuf/HTTP2) vs GraphQL (`N+1` Trap)',
      question:
        'Contrast **REST (JSON/OpenAPI)**, **gRPC (Protobuf over HTTP/2)**, and **GraphQL**—identifying exact service-layer fit, serialization latency, and how DataLoaders eliminate GraphQL’s notorious `N+1` query trap.',
      introduction:
        'Using verbose JSON over REST between internal microservices burns 40% of CPU on serialization, while exposing raw gRPC to browsers breaks firewall ergonomics.',
      sections: [
        [
          '1. Comparing REST, gRPC & GraphQL Trade-Offs',
          '**REST/OpenAPI** excels for public/partner APIs via human-readable JSON, HTTP caching, and ubiquitous browser/gateway support. **gRPC** combines compact binary **Protobuf** schemas with **HTTP/2** multiplexing and bidirectional streaming—delivering 5–10× lower latency/CPU for internal service-to-service telco links. **GraphQL** empowers mobile UIs to fetch exact nested graphs in one round-trip, avoiding over-fetching.',
        ],
        [
          '2. Mitigating GraphQL Risks (`N+1` & Query Complexity)',
          'Without safeguards, nested GraphQL resolvers trigger `N+1` SQL storms or malicious deep recursive DoS queries—solved by batching per-request resolvers with **DataLoader**, enforcing strict query depth/complexity budgets, and using Persisted Queries.',
        ],
      ],
      conclusion:
        'Run public/partner boundaries on OpenAPI REST or DataLoader-guarded GraphQL (BFF) while wiring internal microservice meshes over gRPC.',
    },
    ne: {
      title: 'API प्रोटोकल चयन: REST/OpenAPI, gRPC (Protobuf/HTTP2) र GraphQL (`N+1` समस्या)',
      question:
        'टेलिकम माइक्रोसर्भिसमा **REST (JSON/OpenAPI)**, **gRPC (Protobuf/HTTP2)** र **GraphQL** बीच तुलना गर्दै आन्तरिक सेवामा gRPC को गति र GraphQL मा आउने `N+1` क्वेरी समस्याको समाधान लेख्नुहोस् ।',
      introduction:
        'गलत API प्रोटोकल छनोट गर्दा आन्तरिक माइक्रोसर्भिसको आधा CPU JSON पार्सिङमा खर्च हुन्छ वा मोबाइल एपमा अनावश्यक डेटा थुप्रिन्छ ।',
      sections: [
        [
          '१. REST, gRPC र GraphQL को तुलनात्मक उपयुक्तता',
          '**REST/OpenAPI** सार्वजनिक तथा साझेदार API मा HTTP क्यासिङ र सहजताका लागि उत्तम छ; **gRPC** ले बाइनरी **Protobuf** र **HTTP/2** स्ट्रिमिङबाट आन्तरिक सेवामा ५–१० गुणा छिटो सञ्चार दिन्छ; र **GraphQL** ले मोबाइल एपलाई चाहिने मात्र डेटा एकै कलमा ल्याई ओभर–फेचिङ हटाउँछ ।',
        ],
        [
          '२. GraphQL मा `N+1` समस्या र गहिराइ सुरक्षा',
          'नेस्टेड GraphQL रिजल्भरले हजारौँ SQL कल (`N+1`) वा गहिरो रिकर्सिभ DoS निम्त्याउन सक्छ—जसलाई **DataLoader** ब्याचिङ, अधिकतम क्वेरी गहिराइ सीमा र Persisted Queries बाट नियन्त्रण गरिन्छ ।',
        ],
      ],
      conclusion:
        'आन्तरिक सर्भिस–मेसमा gRPC र बाह्य/मोबाइल तहमा OpenAPI REST वा DataLoader–सुरक्षित GraphQL श्रेष्ठ जोडी हो ।',
    },
    rubric: [
      ['Contrasted REST caching/OpenAPI, gRPC Protobuf/HTTP2 internal speed, and GraphQL precision.', 'REST, gRPC Protobuf/HTTP2 र GraphQL को प्रयोग क्षेत्र सही तुलना गरिएको ।'],
      ['Solved GraphQL N+1 resolver storms via DataLoader batching plus depth limits.', 'GraphQL `N+1` मा DataLoader ब्याचिङ र गहिराइ सीमा समाधान समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5067',
    subject: 'Event-Driven Systems & Idempotency',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Event-Driven Architecture, CQRS & Payments',
    sourcePath: NTC_PDF,
    en: {
      title: 'Event-Driven Systems, CQRS & Idempotency Keys: Preventing Double-Deductions on Retries',
      question:
        'When a subscriber taps "Buy 500MB Data Pack" inside an elevator on flaky 3G, the app times out and retries 3 times. Explain how **Idempotency Keys**, **CQRS (Command Query Responsibility Segregation)**, and **Event Sourcing** prevent triple charging.',
      introduction:
        'Because networks deliver "at-least-once" retries silently, financial correctness demands strict server-side idempotency.',
      sections: [
        [
          '1. Server-Side Idempotency Keys & Atomic State Guards',
          'Clients generate a unique UUID **`Idempotency-Key`** per user intent; the server inserts `(idempotency_key, request_hash, state)` inside a UNIQUE-constrained SQL transaction (or Redis atomic `SET NX`), returning the exact cached original response on subsequent retries instead of re-debiting the balance.',
        ],
        [
          '2. CQRS & Event Sourcing Separation',
          '**CQRS** decouples strict validated write **Commands** (balance debits) from denormalized read **Query** projections (pack history dashboards) so heavy dashboards never lock write tables; pairing with **Event Sourcing** preserves an immutable financial audit trail (`PackPurchased`, `BalanceDebited`) enabling exact state replay.',
        ],
      ],
      conclusion:
        'Unique `Idempotency-Key` guards plus CQRS write/read separation eliminate duplicate top-up charges across flaky cellular links.',
    },
    ne: {
      title: 'इभेन्ट–ड्रिभन प्रणाली, CQRS र इडेम्पोटेन्सी (Idempotency) की: दोहोरो भुक्तानी रोकथाम',
      question:
        'कमजोर ३जी सिग्नलमा ग्राहकले डेटा प्याक किन्दा एप टाइमआउट भई ३ पटक पुनः प्रयास पठाउँछ । दोहोरो/तेहरो रकम नकाटियोस् भनी **Idempotency Keys**, **CQRS** र **Event Sourcing** कसरी प्रयोग गरिन्छ लेख्नुहोस् ।',
      introduction:
        'अस्थिर मोबाइल नेटवर्कमा अनुरोध एकभन्दा बढी पटक पुग्नु सामान्य हो; तसर्थ सर्भर तहबाटै दोहोरो प्रभाव रोक्ने ग्यारेन्टी चाहिन्छ ।',
      sections: [
        [
          '१. सर्भर इडेम्पोटेन्सी की (Idempotency-Key) र एटोमिक लक',
          'ग्राहक एपले प्रत्येक खरिद आशयमा अद्वितीय UUID **`Idempotency-Key`** पठाउँछ; सर्भरले SQL UNIQUE अवरोध वा एटोमिक ट्रान्जेक्सनमा सो की जाँची पुनः प्रयास आउँदा रकम नकाटी पुरानै सफल नतिजा फर्काउँछ ।',
        ],
        [
          '२. CQRS र अपरिवर्तनीय Event Sourcing लेजर',
          '**CQRS** ले कडा लेखन (Command: ब्यालेन्स कटौती) र छिटो पठन (Query: हिस्ट्री ड्यासबोर्ड) लाई अलग राख्दछ; **Event Sourcing** ले हर घटना अपरिवर्तनीय लगमा राख्दै लेखापरीक्षण र अवस्था पुनःनिर्माण सरल बनाउँछ ।',
        ],
      ],
      conclusion:
        'अद्वितीय इडेम्पोटेन्सी की र CQRS पृथकीकरणले कमजोर नेटवर्कमा समेत वित्तीय शुद्धता जोगाउँछ ।',
    },
    rubric: [
      ['Designed client UUID Idempotency-Key checked via DB UNIQUE / atomic transaction cache.', 'ग्राहक UUID Idempotency-Key र एटोमिक DB UNIQUE जाँच स्पष्ट गरिएको ।'],
      ['Connected CQRS read/write decoupling and immutable Event Sourcing auditability.', 'CQRS पठन–लेखन अलग्याइ र Event Sourcing लेखापरीक्षण समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5068',
    subject: 'Reliability Testing & Progressive Delivery',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Software Verification, Load & Chaos Engineering',
    sourcePath: NTC_PDF,
    en: {
      title: 'Progressive Delivery (Canary/Blue-Green), Load Testing & Chaos Engineering Before Peak Traffic',
      question:
        'Nepalese telecoms see massive midnight spikes on New Year, Dashain, and SEE result nights. Detail how **Soak/Spike Load Testing**, **Canary/Blue-Green Progressive Delivery**, and **Chaos Engineering** prevent outage disasters.',
      introduction:
        'Finding out a payment microservice deadlocks at 20,000 RPS during Dashain Eve midnight is too late—resilience must be rehearsed continuously.',
      sections: [
        [
          '1. Realistic Load Profiling & Progressive Deployment',
          'Run automated **k6/Locust/JMeter** tests simulating **Spike** (sudden 10× New-Year midnight SMS/voice bursts) and **Soak** (8-hour memory-leak detection) against production-sized staging; release updates safely via **Blue-Green** (instant DNS/LB switch + instant rollback) or automated **Canary rollouts** shifting 1% → 10% → 50% traffic gated by Prometheus error-rate/p99 SLO monitors.',
        ],
        [
          '2. GameDays & Chaos Engineering Under Blast-Radius Caps',
          'Inject controlled faults during business hours (killing a Kubernetes pod, injecting 200ms network latency, failing one availability zone) under strict blast-radius abort switches to prove failover playbooks work before real emergencies hit.',
        ],
      ],
      conclusion:
        'Spike/soak rehearsals, SLO-gated canaries, and controlled Chaos GameDays turn festive traffic peaks into non-events.',
    },
    ne: {
      title: 'प्रोग्रेसिभ डेलिभरी (Canary/Blue-Green), लोड परीक्षण र केओस इन्जिनियरिङ (Chaos Engineering)',
      question:
        'नयाँ वर्ष, दशैँ र SEE नतिजाको रात एक्कासि आउने ट्राफिक विस्फोटमा प्रणाली नढलोस् भनी **स्पाइक/सोक लोड परीक्षण**, **Canary/Blue-Green डेलिभरी** र **केओस इन्जिनियरिङ** कसरी प्रयोग गरिन्छ लेख्नुहोस् ।',
      introduction:
        'उत्पादन प्रणालीमा वास्तविक सङ्कट आएपछि मात्र कमजोरी थाहा पाउनुको सट्टा पूर्व–अभ्यास र क्रमिक रिलिजले जोखिम शून्य झार्दछ ।',
      sections: [
        [
          '१. यथार्थ लोड परीक्षण र क्रमिक रिलिज (Canary / Blue-Green)',
          'k6/JMeter बाट आकस्मिक १०–गुणा **Spike** र मेमोरी लिक समात्ने लामो **Soak** परीक्षण गर्ने; **Blue-Green** (तत्काल रोलब्याक) वा SLO मेट्रिक्स हेर्दै १% → १०% → ५०% ट्राफिक सार्ने **Canary** प्रणाली अपनाइनुपर्दछ ।',
        ],
        [
          '२. नियन्त्रित केओस इन्जिनियरिङ (Chaos Engineering)',
          'सक्षम विज्ञको निगरानी र तुरुन्त रोक्ने स्विच (Blast-radius limit) सहित जानिजानी पोड मार्ने वा नेटवर्क ढिलाइ थप्ने अभ्यास गरी स्वचालित फेलओभर वास्तविकतामा प्रमाणित गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्पाइक/सोक लोड परीक्षण, SLO–आधारित क्यानेरी र केओस अभ्यासले चाडपर्वको उच्च चापमा समेत सेवा स्थिर राख्दछन् ।',
    },
    rubric: [
      ['Differentiated Spike vs Soak load tests plus Blue-Green and SLO-gated Canary rollouts.', 'Spike र Soak लोड परीक्षण तथा Blue-Green/Canary रिलिज स्पष्ट गरिएको ।'],
      ['Explained blast-radius-bounded Chaos fault injection verifying automated failover.', 'नियन्त्रित केओस परीक्षण र स्वचालित फेलओभर प्रमाणीकरण समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5069',
    subject: 'Software Quality & Contract Testing',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Software Engineering & Testing Strategy',
    sourcePath: NTC_PDF,
    en: {
      title: 'Testing Pyramids, Consumer-Driven Contract Testing (Pact) & Managing Technical Debt',
      question:
        'Why do brittle end-to-end UI test suites slow CI/CD pipelines to hours while missing broken microservice API fields? Explain the **Testing Pyramid**, **Consumer-Driven Contract Testing**, and structured **Technical Debt** repayment.',
      introduction:
        'Skipping API contracts lets a Billing team rename one JSON field silently and break Mobile Top-Up in production.',
      sections: [
        [
          '1. Rebalancing the Testing Pyramid With Contract Testing',
          'Invert the slow "Ice-Cream Cone" anti-pattern back into a fast **Testing Pyramid**: 70% isolated sub-second **Unit Tests**, 20% containerized **Integration/Contract Tests**, and 10% critical-path **E2E tests**. Using **Pact Consumer-Driven Contracts**, mobile/web consumers publish exact expected request/response schemas verified automatically inside the Billing provider’s CI pipeline—catching breaking API changes in seconds without booting 20 microservices.',
        ],
        [
          '2. Disciplined Technical Debt Governance',
          'Separate intentional rapid-delivery debt from accidental rot via architectural decision records (ADRs), automated SonarQube complexity/coverage gates, and dedicating fixed 15–20% sprint capacity to refactoring hotspots before velocity stalls.',
        ],
      ],
      conclusion:
        'Fast unit bases, Pact API contracts, and 20% sprint refactoring budgets keep multi-team telco codebases nimble.',
    },
    ne: {
      title: 'परीक्षण पिरामिड, कन्ज्युमर–ड्रिभन कन्ट्र्याक्ट टेस्टिङ (Pact) र प्राविधिक ऋण (Technical Debt) व्यवस्थापन',
      question:
        'सुस्त End-to-End UI परीक्षणले CI/CD ढिलो पार्दापार्दै पनि माइक्रोसर्भिस API को सानो परिवर्तनले उत्पादन प्रणाली किन बिग्रन्छ? **Testing Pyramid**, **Contract Testing (Pact)** र प्राविधिक ऋण नियन्त्रण लेख्नुहोस् ।',
      introduction:
        'माइक्रोसर्भिसमा एउटै JSON फिल्डको नाम बदलिँदा अर्को टोलीको सेवा चुपचाप फेल हुने जोखिम API सम्झौता परीक्षणले तत्काल रोक्दछ ।',
      sections: [
        [
          '१. परीक्षण पिरामिड र Pact कन्ट्र्याक्ट परीक्षण',
          '७०% छिटो युनिट टेस्ट, २०% एकीकरण/कन्ट्र्याक्ट टेस्ट र १०% मुख्य E2E सन्तुलन राखिनुपर्दछ; **Pact** बाट उपभोक्ता सेवाले अपेक्षा गरेको स्किमा प्रदायक सेवाको CI पाइपलाइनमै जाँचेर २० वटै सर्भिस नचलाई API भङ्ग हुने त्रुटि सेकेन्डमै समातिन्छ ।',
        ],
        [
          '२. प्राविधिक ऋण (Technical Debt) अनुशासन',
          'अस्थायी छिटो समाधानलाई ADR र कोड–गुणस्तर गेट (SonarQube) मा अभिलेख राख्दै हरेक स्प्रिन्टको १५–२०% समय नियमित रिफ्याक्टरिङमा छुट्याइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'बलियो युनिट आधार, Pact API कन्ट्र्याक्ट र नियमित रिफ्याक्टरिङ कोटाले सफ्टवेयर गुणस्तर र गति जोगाउँछन् ।',
    },
    rubric: [
      ['Positioned 70/20/10 Testing Pyramid and fast Pact Consumer-Driven Contracts.', '७०/२०/१० परीक्षण पिरामिड र Pact कन्ट्र्याक्ट परीक्षण स्पष्ट गरिएको ।'],
      ['Outlined ADRs, SonarQube static gates, and dedicated sprint refactoring capacity.', 'ADR, गुणस्तर गेट र रिफ्याक्टरिङ समय कोटा समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5070',
    subject: 'Applied Cryptography Engineering',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Cryptography & Secure Credential Storage',
    sourcePath: NTC_PDF,
    en: {
      title: 'Applied Cryptography Pitfalls: AES-GCM Nonce Reuse vs ChaCha20-Poly1305 & Argon2id Hashing',
      question:
        'Implementing cryptography wrongly is worse than none at all. Explain why **AES-GCM nonce/IV reuse** catastrophically breaks confidentiality and integrity, when to pick **XChaCha20-Poly1305**, and why password databases require **Argon2id** over SHA-256.',
      introduction:
        'Developers who reuse AES-GCM IVs or hash user passwords with fast bare SHA-256 hand attackers plaintext keys and instant GPU cracks.',
      sections: [
        [
          '1. AEAD Ciphers: AES-GCM Nonce Sensitivity vs XChaCha20-Poly1305',
          'Modern transport/storage mandates **AEAD (Authenticated Encryption with Associated Data)** fusing confidentiality + integrity (`AES-256-GCM` or `ChaCha20-Poly1305`). Reusing a 96-bit `AES-GCM` nonce once leaks XORed plaintexts AND exposes the GHASH authentication key (`H`), allowing attackers to forge arbitrary packets! Without AES-NI hardware or deterministic counter coordination, **`XChaCha20-Poly1305`** offers safe 192-bit random nonces and constant-time software speed.',
        ],
        [
          '2. Memory-Hard Password Hashing (`Argon2id`) vs `SHA-256`/`SHA-3`',
          'Fast cryptographic hashes (`SHA-256`, `SHA-3`) compute billions of guesses/sec on GPUs—making them great for file integrity/HMACs (`HMAC-SHA256`), yet disastrous for passwords. Always hash user passwords with per-user unique salts using memory-hard **`Argon2id`** (resisting GPU/ASIC parallelization).',
        ],
      ],
      conclusion:
        'Strict unique AEAD nonces (or 192-bit XChaCha20) plus salted `Argon2id` password KDFs prevent silent cryptographic failures.',
    },
    ne: {
      title: 'व्यावहारिक क्रिप्टोग्राफी: AES-GCM नन्स पुनःप्रयोग खतरा, XChaCha20 र Argon2id पासवर्ड सुरक्षा',
      question:
        '**AES-GCM** मा एउटै Nonce/IV दोहोर्‍याउँदा किन पूर्ण सुरक्षा भङ्ग हुन्छ? कहिले **XChaCha20-Poly1305** छान्ने र पासवर्ड भण्डारणमा SHA-256 को सट्टा **Argon2id** किन अनिवार्य हुन्छ लेख्नुहोस् ।',
      introduction:
        'बलियो एल्गोरिदम छनोट गरे पनि गलत Nonce वा छिटो ह्यासको प्रयोगले क्रिप्टोग्राफिक सुरक्षा क्षणभरमै ध्वस्त पार्दछ ।',
      sections: [
        [
          '१. AEAD साइफर: AES-GCM नन्स संवेदनशीलता र XChaCha20-Poly1305',
          '**AES-GCM** मा ९६–बिट Nonce एकपटक मात्र दोहोरिएमा XOR बाट प्लेनटेक्स्ट र GHASH प्रमाणीकरण कुञ्जी दुवै चुहावट भई आक्रमणकारीले नक्कली प्याकेट बनाउन सक्दछ; AES-NI हार्डवेयर नहुँदा वा र्‍यान्डम नन्स चाहिँदा १९२–बिट नन्स र स्थिर–समय सफ्टवेयर सुरक्षा दिने **XChaCha20-Poly1305** उत्तम हुन्छ ।',
        ],
        [
          '२. फाइल ह्यास (SHA-256/SHA-3) बनाम मेमोरी–कठिन Argon2id',
          'GPU ले प्रतिसेकेन्ड अरबौँ `SHA-256`/`SHA-3` ह्यास जाँच्न सक्ने हुँदा यिनलाई फाइल जाँच/HMAC मा मात्र राखी प्रयोगकर्ताको पासवर्डमा अद्वितीय Salt सहित GPU–प्रतिरोधी मेमोरी–कठिन **`Argon2id`** प्रयोग गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'अद्वितीय AEAD नन्स (वा XChaCha20) र Salted `Argon2id` ले डेटा तथा पासवर्ड भण्डारण सुरक्षित बनाउँछन् ।',
    },
    rubric: [
      ['Explained catastrophic GHASH key recovery on AES-GCM nonce reuse vs 192-bit XChaCha20.', 'AES-GCM नन्स दोहोरिँदा हुने GHASH कुञ्जी खतरा र १९२–बिट XChaCha20 स्पष्ट गरिएको ।'],
      ['Justified memory-hard salted Argon2id over fast GPU-crackable SHA-256/SHA-3.', 'GPU क्र्याकविरुद्ध मेमोरी–कठिन Salted `Argon2id` आवश्यकता समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5071',
    subject: 'Zero-Trust Workload Identity',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Zero-Trust Cloud & Service Identity',
    sourcePath: NTC_PDF,
    en: {
      title: 'Zero-Trust Service Authentication: Automated mTLS, SPIFFE/SPIRE SVIDs & Ephemeral Secrets',
      question:
        'Why do static `.env` API keys and 3-year shared TLS certificates fail Zero-Trust Kubernetes security? Explain **mutual TLS (mTLS)** paired with **SPIFFE/SPIRE** cryptographic workload attestation and short-lived automated rotation.',
      introduction:
        'Inside dynamic Kubernetes clusters where pod IPs churn every minute, firewall IP allowlists and hardcoded bearer tokens break both security and operations.',
      sections: [
        [
          '1. Attesting Workload Identity via SPIFFE & SPIRE',
          'Rather than trusting IP addresses or static passwords, **SPIFFE** assigns every microservice a standardized URI identity (`spiffe://ntc.net.np/ns/billing/sa/ocs`) backed by short-lived **X.509 SVIDs** (1–4 hour TTL). The local **SPIRE Agent** verifies Kubernetes pod service-account tokens, node TPM/cloud metadata, and container digests before minting ephemeral certificates automatically via an in-memory Workload API.',
        ],
        [
          '2. Zero-Downtime mTLS & Blast-Radius Reduction',
          'Both caller and callee verify cryptographic identity and enforce fine-grained RBAC authorization on every RPC via **mTLS**; because SVIDs auto-rotate seamlessly before expiry in RAM, leaked credentials expire within hours and never sit inside Git or `.env` files.',
        ],
      ],
      conclusion:
        'SPIFFE/SPIRE automated mTLS eliminates static service secrets and limits credential compromise blast radius to minutes or hours.',
    },
    ne: {
      title: 'जिरो–ट्रस्ट सेवा पहिचान: स्वचालित mTLS, SPIFFE/SPIRE र अल्पकालीन प्रमाणपत्र',
      question:
        'कुबर्नेटिजमा स्थिर API की र वर्षौँ म्याद भएका प्रमाणपत्र जिरो–ट्रस्टमा किन असुरक्षित हुन्छन्? **mTLS** सँग **SPIFFE/SPIRE** कार्यभार प्रमाणीकरण र स्वचालित अल्पकालीन कुञ्जी रोटेसन व्याख्या गर्नुहोस् ।',
      introduction:
        'कन्टेनर IP मिनेट–मिनेटमा बदलिरहने क्लाउडमा IP फायरवाल र कोडमा लेखिएका पासवर्ड भरपर्दो नहुने हुँदा क्रिप्टोग्राफिक कार्यभार पहिचान चाहिन्छ ।',
      sections: [
        [
          '१. SPIFFE पहिचान र SPIRE स्वचालित प्रमाणीकरण',
          '**SPIFFE** ले प्रत्येक माइक्रोसर्भिसलाई अद्वितीय URI (`spiffe://ntc.net.np/...`) र १–४ घण्टे अल्पकालीन **X.509 SVID** दिन्छ; स्थानीय **SPIRE Agent** ले कुबर्नेटिज मेटाडेटा र कन्टेनर डाइजेस्ट जाँचेर सिधै RAM बाट प्रमाणपत्र जारी गर्दछ ।',
        ],
        [
          '२. शून्य–अवरोध mTLS र क्षति–सीमा न्यूनीकरण',
          'दुवै पक्षले **mTLS** बाट परस्पर प्रमाणपत्र रुजु गरी सूक्ष्म RBAC लागू गर्दछन्; प्रमाणपत्र स्वतः रोटेट हुने र `.env` फाइलमा स्थिर पासवर्ड नबस्ने हुँदा कुञ्जी चुहावटको जोखिम न्यूनतम हुन्छ ।',
        ],
      ],
      conclusion:
        'SPIFFE/SPIRE आधारित स्वचालित mTLS ले स्थिर गोप्य कुञ्जी हटाएर आधुनिक क्लाउडमा वास्तविक जिरो–ट्रस्ट सुरक्षा दिन्छ ।',
    },
    rubric: [
      ['Explained IP churn limits, SPIFFE URI workload IDs, and SPIRE short-lived X.509 SVIDs.', 'IP परिवर्तन सीमा, SPIFFE URI र SPIRE अल्पकालीन SVID स्पष्ट गरिएको ।'],
      ['Detailed bi-directional mTLS RBAC and zero-downtime RAM auto-rotation without static keys.', 'दोहोरो mTLS RBAC र स्थिर कुञ्जीरहित रोटेसन समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5072',
    subject: 'Enterprise Identity & Authentication',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Identity Federation & Phishing-Resistant Auth',
    sourcePath: NTC_PDF,
    en: {
      title: 'Enterprise Identity Architecture: Kerberos vs SAML 2.0 vs FIDO2/WebAuthn Passkeys',
      question:
        'Compare internal Active Directory **Kerberos**, web federation **SAML 2.0**, and **FIDO2/WebAuthn Passkeys**—explaining why SMS/TOTP MFA falls to reverse-proxy phishing and why privileged telecom NOC admins need FIDO2 hardware keys.',
      introduction:
        'Stealing one NOC administrator’s SMS OTP via an Evilginx phishing proxy hands attackers the keys to core network routers.',
      sections: [
        [
          '1. Protocol Roles: Kerberos vs SAML 2.0',
          '**Kerberos** secures internal LAN SSO via symmetric-key **TGT (Ticket-Granting Tickets)** from a KDC without transmitting passwords over the wire—yet struggles across external Internet boundaries. **SAML 2.0** bridges external cloud SaaS SSO via XML-signed IdP Assertions over browser redirects (heavier XML parsing vs lightweight JSON OIDC).',
        ],
        [
          '2. Stopping Phishing Proxies With FIDO2 / WebAuthn Passkeys',
          'SMS and 6-digit TOTP codes are **phishable** because users type them onto lookalike Adversary-in-the-Middle (AitM) domains. **FIDO2/WebAuthn** hardware keys/Passkeys bind asymmetric ECDSA/Ed25519 challenge signatures cryptographically straight to the exact TLS **Origin (`https://noc.ntc.net.np`)**—making AitM phishing mathematically impossible.',
        ],
      ],
      conclusion:
        'Keep Kerberos inside AD domains, federate web apps via OIDC/SAML, and mandate phishing-resistant FIDO2 hardware keys for every NOC/cloud admin.',
    },
    ne: {
      title: 'उद्यम पहिचान प्रोटोकल: Kerberos, SAML 2.0 र फिसिङ–प्रतिरोधी FIDO2/WebAuthn Passkeys',
      question:
        'आन्तरिक नेटवर्कको **Kerberos**, वेब SSO **SAML 2.0** र **FIDO2/WebAuthn Passkeys** बीच तुलना गर्दै SMS/TOTP OTP फिसिङ प्रक्सीमा किन चुकिन्छन् र NOC एडमिनका लागि FIDO2 हार्डवेयर की किन अनिवार्य छ लेख्नुहोस् ।',
      introduction:
        'नक्कली लगइन रिभर्स–प्रक्सी (AitM) मार्फत आक्रमणकारीले SMS वा ६–अङ्कको एप OTP समेत सजिलै चोर्न थालेका छन् ।',
      sections: [
        [
          '१. Kerberos बनाम SAML 2.0 को भूमिका',
          '**Kerberos** ले आन्तरिक Active Directory LAN मा KDC बाट एन्क्रिप्टेड टिकट (TGT) दिई पासवर्ड नपठाई SSO चलाउँछ; बाह्य क्लाउड वेब एपका लागि XML–हस्ताक्षरित Assertion पठाउने **SAML 2.0** (वा हल्का JSON OIDC) प्रयोग हुन्छ ।',
        ],
        [
          '२. FIDO2/WebAuthn बाट फिसिङ–प्रतिरोधी प्रमाणीकरण',
          'प्रयोगकर्ताले नक्कली साइटमा टाइप गर्न मिल्ने SMS/TOTP भन्दा फरक **FIDO2/WebAuthn Passkey** ले पब्लिक–की हस्ताक्षरलाई वास्तविक TLS **डोमेन Origin** सँगै बाँध्ने हुँदा फिसिङ साइटमा प्रमाणीकरण गणितीय रूपमै चल्दैन ।',
        ],
      ],
      conclusion:
        'उच्चाधिकार प्राप्त टेलिकम NOC तथा क्लाउड एडमिन खातामा FIDO2 हार्डवेयर सुरक्षा कुञ्जी अनिवार्य गरिनुपर्दछ ।',
    },
    rubric: [
      ['Distinguished LAN ticket-based Kerberos KDC/TGT vs federated XML SAML 2.0 assertions.', 'Kerberos TGT र SAML 2.0 XML फेडेरेसन भिन्नता स्पष्ट गरिएको ।'],
      ['Explained AitM proxy phishing vulnerability in SMS/TOTP solved by Origin-bound FIDO2.', 'SMS/TOTP फिसिङ जोखिम र TLS-Origin आबद्ध FIDO2 समाधान समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5073',
    subject: 'Software Supply-Chain Security',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — DevSecOps & Supply-Chain Governance',
    sourcePath: NTC_PDF,
    en: {
      title: 'Software Supply-Chain Defense: SBOM, Dependency Pinning, Sigstore Signing & Air-Gapped Registries',
      question:
        'Modern builds pull thousands of open-source npm/PyPI/Docker dependencies—creating SolarWinds/XZ-style supply-chain risks for critical telecom infrastructure. Outline practical build-to-deploy supply-chain controls (**SBOM**, **SLSA**, **Sigstore**).',
      introduction:
        'A clean custom application still gets compromised instantly if one transitive upstream package or poisoned container tag enters CI/CD unverified.',
      sections: [
        [
          '1. Build Provenance, Dependency Pinning & SBOMs',
          'Lock transitive dependencies with cryptographic SHA-256 lockfiles and immutable digest-pinned base images (`@sha256:...` instead of mutable `:latest`); generate automated **SBOMs (Software Bill of Materials — CycloneDX/SPDX)** per release so NOC teams immediately identify affected services within minutes when new zero-days (e.g., Log4Shell/OpenSSL) drop.',
        ],
        [
          '2. Sigstore Signing, Policy Gates & Private Curated Registries',
          'Proxy external npm/PyPI/OCI pulls through an internal scanned artifact repository (Harbor/Nexus with Trivy vulnerability blocking); sign container digests cryptographically via **Sigstore/Cosign** tied to **SLSA** build provenance; and block unsigned images in Kubernetes using OPA/Kyverno admission webhooks.',
        ],
      ],
      conclusion:
        'Digest-pinned private registries, automated CycloneDX SBOMs, and Sigstore admission enforcement lock down carrier CI/CD pipelines.',
    },
    ne: {
      title: 'सफ्टवेयर सप्लाई–चेन सुरक्षा: SBOM, डाइजेस्ट पिनिङ, Sigstore र आन्तरिक रेजिस्ट्री',
      question:
        'खुला–स्रोत प्याकेज र कन्टेनर छविमार्फत टेलिकम प्रणालीमा भित्रिने सप्लाई–चेन आक्रमण रोक्न **SBOM**, **SHA-256 पिनिङ**, **Sigstore हस्ताक्षर** र निजी आर्टिफ्याक्ट रेजिस्ट्री कसरी प्रयोग गरिन्छ लेख्नुहोस् ।',
      introduction:
        'आफ्नै कोड सुरक्षित हुँदासमेत बाह्य तेस्रो–पक्ष लाइब्रेरी वा `:latest` कन्टेनर ट्याग दूषित भएमा पूरा टेलिकम पूर्वाधार जोखिममा पर्दछ ।',
      sections: [
        [
          '१. डाइजेस्ट पिनिङ र स्वचालित SBOM अभिलेख',
          'परिवर्तनशील `:latest` ट्यागको सट्टा अपरिवर्तनीय `@sha256` डाइजेस्ट र लकफाइल प्रयोग गर्ने; प्रत्येक बिल्डमा **SBOM (CycloneDX/SPDX)** बनाई नयाँ कमजोरी (Zero-day) पत्ता लाग्दा प्रभावित सेवा मिनेटमै पहिचान गरिनुपर्दछ ।',
        ],
        [
          '२. स्क्यान गरिएको आन्तरिक रेजिस्ट्री र Sigstore प्रवेश नियन्त्रण',
          'बाह्य प्याकेज सिधै इन्टरनेटबाट नतानी Trivy स्क्यानयुक्त निजी Harbor/Nexus बाट लिने, कन्टेनरमा **Sigstore/Cosign** बाट क्रिप्टोग्राफिक हस्ताक्षर गर्ने र कुबर्नेटिजमा हस्ताक्षर नभएका इमेज Kyverno/OPA बाट रोक्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'निजी स्क्यान रेजिस्ट्री, SBOM र Sigstore एडमिसन गेटले टेलिकम सफ्टवेयर सप्लाई–चेन सुरक्षित गर्दछन् ।',
    },
    rubric: [
      ['Mandated SHA-256 lockfiles/digests and CycloneDX/SPDX SBOM rapid zero-day tracking.', 'SHA-256 पिनिङ र SBOM बाट छिटो कमजोरी पहिचान स्पष्ट गरिएको ।'],
      ['Combined private vulnerability-scanned Harbor/Nexus, Cosign signatures, and K8s admission gates.', 'निजी स्क्यान रेजिस्ट्री, Sigstore हस्ताक्षर र K8s एडमिसन नीति समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5074',
    subject: 'Threat Detection & Lateral Defense',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Network Threat Hunting & Egress Security',
    sourcePath: NTC_PDF,
    en: {
      title: 'Detecting Covert Exfiltration: DNS Tunneling, Periodic C2 Beacons & Living-off-the-Land Defense',
      question:
        'Sophisticated attackers inside telco subnets avoid loud malware binaries—hiding behind PowerShell/SSH (**Living-off-the-Land**) and exfiltrating subscriber data over **DNS Tunneling** or slow HTTPS beacons. Detail telemetry-based detection methods.',
      introduction:
        'Stopping advanced persistent threats requires hunting behavioral anomalies inside DNS, TLS metadata, and process trees rather than static antivirus hashes.',
      sections: [
        [
          '1. Catching DNS Tunneling & Periodic C2 Beaconing',
          '**DNS Tunneling** encodes payloads inside long base32/hex subdomains (`a9f4c2...evil.com` TXT/NULL records)—exposed instantly by measuring **Shannon subdomain entropy**, abnormal payload lengths (>50 chars), spike NXDOMAIN ratios, and forced DNS egress solely through inspected internal resolvers. **C2 Beacons** surface via periodic inter-arrival time-series autocorrelation / FFT analysis on egress proxy/NetFlow logs and **JA3/JA4 TLS fingerprinting**.',
        ],
        [
          '2. Stopping Living-off-the-Land (LotL) Lateral Movement',
          'Enforce strict microsegmentation blocking server-to-server East-West SMB/SSH/WinRM jumps, alert via EDR (`auditd`/Sysmon) on anomalous parent-child spawns (e.g., `nginx` spawning `/bin/sh` or `curl`), and isolate core billing VLANs cleanly.',
        ],
      ],
      conclusion:
        'DNS Shannon entropy, beacon interval analysis, JA4 TLS fingerprints, and EDR process-tree rules expose stealthy compromises early.',
    },
    ne: {
      title: 'गोप्य डेटा चोरी पहिचान: DNS टनेलिङ, C2 बिकनिङ र Living-off-the-Land प्रतिरक्षा',
      question:
        'दक्ष आक्रमणकारीले भाइरस फाइल नराखी वैध सिस्टम उपकरण (LotL) र **DNS टनेलिङ** वा सुस्त HTTPS बिकनबाट डेटा बाहिर पठाउँछन् । इन्ट्रोपी विश्लेषण, JA3/JA4 र EDR बाट कसरी पत्ता लगाउने लेख्नुहोस् ।',
      introduction:
        'परम्परागत एन्टिभाइरस ह्यासले आधुनिक मौन घुसपैठ समात्न नसक्ने हुँदा नेटवर्क र प्रक्रिया व्यवहार विश्लेषण अनिवार्य हुन्छ ।',
      sections: [
        [
          '१. DNS टनेलिङ र आवधिक C2 बिकन पहिचान',
          '**DNS टनेलिङ** मा लामा बेस–३२ सबडोमेन (`a9f4...evil.com`) प्रयोग हुने हुँदा **Shannon इन्ट्रोपी** र लम्बाइ जाँच तथा आन्तरिक रिजल्भरबाट बाहेक बाह्य UDP/५३ रोक्दा समातिन्छ; **C2 बिकन** लाई ट्राफिक समय–अन्तराल आवृत्ति (Beacon interval) र **JA3/JA4 TLS फिङ्गरप्रिन्ट** बाट चिनिन्छ ।',
        ],
        [
          '२. Living-off-the-Land (LotL) र लेटरल मुभमेन्ट रोकथाम',
          'माइक्रोसेगमेन्टेसनबाट अनावश्यक सर्भर–टु–सर्भर SSH/SMB रोक्ने तथा `nginx` वा डेटाबेसले `/bin/sh` खोल्ने जस्ता असामान्य अभिभावक–बाल प्रक्रिया **EDR (`auditd`/Sysmon)** बाट तत्काल अलर्ट गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'DNS इन्ट्रोपी, बिकन आवृत्ति विश्लेषण र EDR प्रक्रिया–रूख निगरानीले गोप्य डेटा चोरी समयमै रोक्दछ ।',
    },
    rubric: [
      ['Applied Shannon entropy/subdomain length + forced internal DNS against DNS tunneling.', 'DNS टनेलिङमा Shannon इन्ट्रोपी, लम्बाइ र आन्तरिक रिजल्भर कडाइ स्पष्ट गरिएको ।'],
      ['Covered periodic C2 beacon intervals, JA3/JA4 fingerprints, microsegmentation, and EDR process trees.', 'C2 बिकन आवृत्ति, JA3/JA4, माइक्रोसेगमेन्टेसन र EDR समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5075',
    subject: 'Deep Learning Architectures',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Artificial Intelligence & Neural Architectures',
    sourcePath: NTC_PDF,
    en: {
      title: 'Deep Learning Architectures: CNN Spatial Inductive Bias vs Transformer Self-Attention & KV-Cache',
      question:
        'Contrast **Convolutional Neural Networks (CNNs)** and **Transformer Self-Attention** architectures—explaining translation equivariance vs global context, the $O(n^2)$ attention bottleneck, and how **KV-Caching** accelerates LLM token generation.',
      introduction:
        'Selecting neural backbones for tower-inspection vision vs Nepali telecom customer-care LLMs trades local inductive bias against quadratic global attention.',
      sections: [
        [
          '1. CNN Spatial Hierarchy vs Transformer Self-Attention ($O(n^2)$)',
          '**CNNs** bake in strong **spatial locality and translation equivariance** via shared sliding kernels—achieving data efficiency and linear $O(n)$ scaling for tower-rust/OCR vision on small edge GPUs. **Transformers** compute pairwise **Scaled Dot-Product Attention** ($\\text{softmax}(\\frac{QK^T}{\\sqrt{d_k}})V$) capturing arbitrary long-range dependencies cleanly—at $O(n^2)$ memory/compute scaling across sequence length $n$.',
        ],
        [
          '2. Accelerating Autoregressive Serving via KV-Cache & FlashAttention',
          'During autoregressive LLM decoding, recomputing past Keys and Values at every token wastes compute; caching prior **Key/Value (`KV`) tensors** drops per-token generation to $O(n)$ (shifting bottlenecks to GPU HBM memory bandwidth, eased by **PagedAttention / GQA** and IO-aware **FlashAttention** tiling).',
        ],
      ],
      conclusion:
        'Use lean CNNs for edge vision telemetry and KV-cached/FlashAttention Transformers for enterprise language intelligence.',
    },
    ne: {
      title: 'डीप लर्निङ संरचना: CNN स्थानीय पूर्वाग्रह बनाम ट्रान्सफर्मर सेल्फ–एटेन्सन ($O(n^2)$) र KV-Cache',
      question:
        '**Convolutional Neural Network (CNN)** र **Transformer Self-Attention** संरचनाको तुलना गर्दै ट्रान्सफर्मरको $O(n^2)$ सीमा तथा LLM गति बढाउने **KV-Cache** र **FlashAttention** को भूमिका लेख्नुहोस् ।',
      introduction:
        'टावरको तस्बिर जाँच्ने एज भिजन र नेपाली भाषाका च्याटबट छनोट गर्दा संरचनाको गणना खर्च र डेटा आवश्यकता बुझ्नुपर्दछ ।',
      sections: [
        [
          '१. CNN स्थानीयता बनाम ट्रान्सफर्मर $O(n^2)$ सेल्फ–एटेन्सन',
          '**CNN** ले साझा कर्नेलमार्फत स्थानीय स्थानिक संरचना र थोरै डेटामा रेखीय $O(n)$ गति दिन्छ; **Transformer** ले $\\text{softmax}(\\frac{QK^T}{\\sqrt{d_k}})V$ बाट लामो दूरीको सन्दर्भ जोड्दछ तर क्रमिक लम्बाइअनुसार $O(n^2)$ मेमोरी र गणना खर्च लिन्छ ।',
        ],
        [
          '२. LLM सेवामा KV-Cache, GQA र FlashAttention',
          'शब्द–शब्द निकाल्दा पुरानो **Key र Value** पुनः गणना नगरी **KV-Cache** मा राख्दा गति बढ्दछ, तथा GPU मेमोरी ब्यान्डविथ बचाउन **FlashAttention** र **PagedAttention/GQA** प्रयोग गरिन्छ ।',
        ],
      ],
      conclusion:
        'एज भिजनमा हल्का CNN र भाषा मोडेलिङमा KV-Cache/FlashAttention सहितको ट्रान्सफर्मर सर्वोत्कृष्ट रहन्छ ।',
    },
    rubric: [
      ['Contrasted CNN spatial equivariance/O(n) vs Transformer $QK^T$ global $O(n^2)$ attention.', 'CNN स्थानीय गुण र ट्रान्सफर्मर $O(n^2)$ एटेन्सन सही तुलना गरिएको ।'],
      ['Explained autoregressive KV-Cache reuse plus FlashAttention/PagedAttention HBM savings.', 'KV-Cache पुनःप्रयोग र FlashAttention/PagedAttention मेमोरी लाभ समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5076',
    subject: 'Predictive Telecom AIOps',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Time-Series Analytics & Predictive Maintenance',
    sourcePath: NTC_PDF,
    en: {
      title: 'Telecom RAN Time-Series Anomaly Detection: Seasonal Decomposition, Isolation Forest & Autoencoders',
      question:
        'Static threshold alarms ("alert if CPU > 80%") either cry wolf during harmless evening video peaks or miss silent sleeping cells at 3:00 AM carrying zero traffic. Compare **Seasonal Holt-Winters**, **Isolation Forests**, and **LSTM Autoencoders** for proactive RAN AIOps.',
      introduction:
        'Cellular traffic exhibits sharp diurnal and Dashain/weekend seasonality—making context-aware baseline modeling vital for quiet fault catching.',
      sections: [
        [
          '1. Detecting Diurnal Anomalies & "Sleeping Cells"',
          'A **sleeping cell** passes hardware pings cleanly while dropping 100% of subscriber calls at zero traffic—invisible to high-threshold alerts. **STL / Triple Exponential Smoothing (Holt-Winters)** decomposes trend + 24-hour/7-day seasonality to flag any drop outside dynamic prediction intervals immediately.',
        ],
        [
          '2. Multivariate Correlation via Isolation Forests & Autoencoders',
          'For multi-KPI vectors (RRC setup failures + PRB load + voltage + backhaul jitter), **Isolation Forests** isolate rare multivariate outliers swiftly without heavy training labels, while **LSTM/Transformer Autoencoders** learn normal temporal trajectories and trigger maintenance tickets whenever reconstruction MSE error spikes ahead of battery or fiber failure.',
        ],
      ],
      conclusion:
        'Seasonality-aware baselines paired with multivariate Isolation Forests/Autoencoders catch silent sleeping cells before customers complain.',
    },
    ne: {
      title: 'टेलिकम RAN टाइम–सिरिज एनोमली पहिचान: Holt-Winters, Isolation Forest र Autoencoders',
      question:
        'स्थिर सीमा अलार्म ("CPU > ८०%") ले राति ३ बजे ट्राफिक शून्य हुने ‘स्लिपिङ सेल’ पत्ता लगाउन सक्दैन । सक्रिय RAN मर्मतका लागि **Holt-Winters**, **Isolation Forest** र **LSTM Autoencoders** को उपयोग तुलना गर्नुहोस् ।',
      introduction:
        'मोबाइल ट्राफिक बिहान–बेलुका र चाडपर्वअनुसार चक्रीय रूपमा बदलिने हुँदा गतिशील समय–शृङ्खला मोडेलले मात्र सूक्ष्म खराबी चिन्दछ ।',
      sections: [
        [
          '१. चक्रीय विचलन र ‘स्लिपिङ सेल’ पहिचान',
          'हार्डवेयर पिंग ठीक भए पनि ग्राहक कल नलिने **Sleeping Cell** स्थिर उच्च थ्रेसहोल्डमा देखिँदैन; **STL / Holt-Winters** ले २४–घण्टे र साप्ताहिक मौसमी ढाँचा छुट्याएर असामान्य गिरावट तुरुन्त समात्दछ ।',
        ],
        [
          '२. बहु–सूचक विश्लेषण: Isolation Forest र Autoencoders',
          'RRC असफलता, भोल्टेज र जिटर एकैसाथ जाँच्न लेबल नचाहिने **Isolation Forest** छिटो चल्दछ भने **LSTM Autoencoder** ले सामान्य व्यवहार सिकी रिकन्स्ट्रक्सन त्रुटि बढ्नासाथ टावर खराबीको पूर्वचेतावनी दिन्छ ।',
        ],
      ],
      conclusion:
        'मौसमी विश्लेषण र बहु–सूचक एनोमली मोडेलले ग्राहकको गुनासो आउनुअगावै सुतेको सेल र उपकरण खराबी पत्ता लगाउँछन् ।',
    },
    rubric: [
      ['Diagnosed static-threshold failure on 3 AM "sleeping cells" and diurnal seasonality.', 'स्थिर थ्रेसहोल्डको कमजोरी र ३ बजेको ‘स्लिपिङ सेल’ समस्या स्पष्ट गरिएको ।'],
      ['Compared Holt-Winters seasonal baselines, Isolation Forest outliers, and Autoencoder MSE.', 'Holt-Winters, Isolation Forest र Autoencoder पूर्वानुमान विधि तुलना गरिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5077',
    subject: 'DSP & Mixed-Signal Hardware',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Signal Conversion, Nyquist & ADC Architecture',
    sourcePath: NTC_PDF,
    en: {
      title: 'Mixed-Signal RF Physics: Nyquist Anti-Aliasing, Quantization SNR ($6.02N+1.76$ dB) & Delta-Sigma ADCs',
      question:
        'Before software-defined 5G baseband DSP touches a signal, analog-to-digital hardware sets the ceiling. Explain the **Nyquist Sampling Theorem**, **Anti-Aliasing Filters**, **Quantization SNR**, and why precision SDR/audio stages use **Oversampling Delta-Sigma ADCs**.',
      introduction:
        'Aliased out-of-band FM/radar interference folding into baseband cannot be rescued by digital algorithms afterward.',
      sections: [
        [
          '1. Sampling, Aliasing & Quantization Limits',
          'To reconstruct bandlimited signals ($B$) without spectral folding (**Aliasing**), sampling rate must satisfy $f_s > 2B$ preceded by an analog **Anti-Aliasing Low-Pass Filter** stripping energy above $f_s/2$. An ideal $N$-bit uniform ADC achieves maximum theoretical Signal-to-Quantization-Noise Ratio $\\text{SQNR} = 6.02N + 1.76\\text{ dB}$ (requiring extra ENOB bits for high PAPR 256-QAM waveforms).',
        ],
        [
          '2. Oversampling + Noise Shaping in $\\Delta\\Sigma$ ADCs',
          '**Delta-Sigma ($\\Delta\\Sigma$) ADCs** sample orders of magnitude faster than $2B$ ($f_s \\gg 2B$) using coarse 1–4 bit quantizers plus feedback integrators that push quantization noise out to ultra-high frequencies (**Noise Shaping**)—where sharp digital decimation filters strip it away, relaxing costly steep analog anti-aliasing coils.',
        ],
      ],
      conclusion:
        'Analog anti-aliasing, high-ENOB headroom, and oversampled noise-shaping $\\Delta\\Sigma$ converters protect dynamic range in RF receivers.',
    },
    ne: {
      title: 'मिश्रित–सिग्नल RF भौतिकी: नाइक्विस्ट प्रमेय, क्वान्टाइजेसन SNR र डेल्टा–सिग्मा ADC',
      question:
        'सफ्टवेयर–डिफाइन्ड ५जी बेस–ब्यान्डअघि एनालग–टु–डिजिटल हार्डवेयरले सिग्नलको सीमा तय गर्दछ । **Nyquist प्रमेय**, **Anti-Aliasing फिल्टर**, **SQNR ($6.02N+1.76$ dB)** र **Delta-Sigma ADC** को ओभरस्याम्पलिङ/नोइज–सेपिङ व्याख्या गर्नुहोस् ।',
      introduction:
        'डिजिटल रूपान्तरणअगावै एलियासिङ (Aliasing) पसेमा पछाडिको DSP एल्गोरिदमले कहिल्यै शुद्ध सिग्नल फर्काउन सक्दैन ।',
      sections: [
        [
          '१. नाइक्विस्ट दर, एन्टी–एलियासिङ र क्वान्टाइजेसन सीमा',
          'एनालग सिग्नल नबङ्गिई पुनःनिर्माण गर्न $f_s > 2B$ चाहिन्छ र $f_s/2$ माथिको ऊर्जा रोक्न पहिले एनालग **Anti-Aliasing फिल्टर** राखिन्छ; आदर्श $N$-बिट ADC को अधिकतम **SQNR $= 6.02N + 1.76\\text{ dB}$** हुन्छ ।',
        ],
        [
          '२. डेल्टा–सिग्मा ($\\Delta\\Sigma$) ADC मा ओभरस्याम्पलिङ र नोइज सेपिङ',
          '$\\Delta\\Sigma$ ADC ले $2B$ भन्दा कैयौँ गुणा छिटो स्याम्पलिङ गरी फिडब्याकमार्फत क्वान्टाइजेसन नोइजलाई उच्च फ्रिक्वेन्सीतिर धकेल्दछ (**Noise Shaping**), जसलाई डिजिटल डेसिमेसन फिल्टरले सजिलै हटाएर एनालग फिल्टर खर्च घटाउँछ ।',
        ],
      ],
      conclusion:
        'एनालग एन्टी–एलियासिङ, पर्याप्त बिट र ओभरस्याम्पल्ड डेल्टा–सिग्मा रूपान्तरणले सफा RF डायनामिक रेन्ज जोगाउँछन् ।',
    },
    rubric: [
      ['Stated $f_s > 2B$ Nyquist + pre-ADC analog anti-aliasing and $6.02N + 1.76$ dB SQNR.', 'नाइक्विस्ट दर, एन्टी–एलियासिङ फिल्टर र $6.02N+1.76$ dB SQNR सही लेखिएको ।'],
      ['Explained $\\Delta\\Sigma$ oversampling + noise shaping + digital decimation advantages.', '$\\Delta\\Sigma$ ओभरस्याम्पलिङ, नोइज सेपिङ र डिजिटल फिल्टर लाभ समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5078',
    subject: 'CMOS VLSI & Low-Power Design',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Digital VLSI Design & Timing Closure',
    sourcePath: NTC_PDF,
    en: {
      title: 'CMOS Low-Power VLSI Engineering: Dynamic ($\\alpha C V^2 f$) vs Static Leakage, Clock Gating & Timing',
      question:
        'Battery-backed IoT smart meters and dense telecom line-card ASICs must slash heat and wattage. Contrast **Dynamic Switching Power** vs **Static Subthreshold Leakage**, explain **Clock Gating & DVFS**, and state **Setup vs Hold Time** violations.',
      introduction:
        'Shrinking silicon below 7 nm trades quadratic voltage scaling gains against rising subthreshold leakage currents.',
      sections: [
        [
          '1. Power Equations & Low-Power Silicon Techniques',
          'Dynamic switching power scales as $P_{dyn} = \\alpha C V_{DD}^2 f$ (plus short-circuit current), making **$V_{DD}$ reduction quadratically potent**; Static leakage ($I_{leak} V_{DD}$) rises sharply at smaller threshold voltages ($V_{th}$). Engineers slash dynamic waste using **Clock Gating** (disabling idle register clocks) and **DVFS** (scaling voltage/frequency down cleanly), while taming leakage via **Power Gating** (sleep transistors) and **Multi-$V_{th}$** (high-$V_{th}$ on non-critical paths).',
        ],
        [
          '2. Setup vs Hold Time Violations',
          '**Setup violation** occurs when combinational delay + clock skew arrives too late before the next clock edge (fixed by lowering $f$, pipelining, or useful skew); **Hold violation** occurs when fast logic races early *past* the clock edge—frequency-independent and fatal on manufactured silicon unless fixed by inserting delay buffers cleanly.',
        ],
      ],
      conclusion:
        'Combining Clock/Power Gating with Multi-$V_{th}$ cells and strict zero-hold-violation timing closure yields cool, reliable ASICs.',
    },
    ne: {
      title: 'CMOS कम–ऊर्जा VLSI डिजाइन: डाइनामिक ($\\alpha C V^2 f$) बनाम लिकेज, क्लक गेटिङ र Setup/Hold समय',
      question:
        'स्मार्ट IoT मिटर र टेलिकम चिप्समा ऊर्जा र ताप घटाउन **डाइनामिक पावर** र **स्ट्याटिक लिकेज** कसरी नियन्त्रण गरिन्छ? क्लक/पावर गेटिङ, DVFS तथा **Setup र Hold समय** उल्लङ्घनको समाधान लेख्नुहोस् ।',
      introduction:
        'चिप आकार सानो हुँदै जाँदा डाइनामिक स्विचिङ सँगसँगै ट्रान्जिस्टर चुहावट (Leakage) व्यवस्थापन र सटीक समय मिलाउनु चुनौतीपूर्ण बन्दछ ।',
      sections: [
        [
          '१. डाइनामिक/लिकेज समीकरण र कम–ऊर्जा प्रविधि',
          'डाइनामिक ऊर्जा $P_{dyn} = \\alpha C V_{DD}^2 f$ मा $V_{DD}$ को वर्ग प्रभाव पर्ने हुँदा **DVFS** र निष्क्रिय ब्लकको क्लक रोक्ने **Clock Gating** अति प्रभावकारी हुन्छ; स्ट्याटिक लिकेज घटाउन **Power Gating** र गैर–निर्णायक मार्गमा **Multi-$V_{th}$** प्रयोग गरिन्छ ।',
        ],
        [
          '२. Setup र Hold समय उल्लङ्घन (Timing Closure)',
          'अर्को क्लक एजअगावै डेटा नपुगे **Setup त्रुटि** हुन्छ (फ्रिक्वेन्सी घटाएर वा पाइपलाइन थपेर मिलाउन सकिने); तर छिटो डेटा अर्को चक्रमा चाँडै छिरिदिने **Hold त्रुटि** फ्रिक्वेन्सी घटाएर पनि नसुध्रिने हुँदा बफर ढिलाइ थपेर सच्याउनैपर्दछ ।',
        ],
      ],
      conclusion:
        'क्लक/पावर गेटिङ, Multi-$V_{th}$ र शून्य–Hold त्रुटि समय सन्तुलनले भरपर्दो र कम–तातो चिप निर्माण गर्दछ ।',
    },
    rubric: [
      ['Wrote $\\alpha C V^2 f$ + leakage mechanics and matched Clock Gating, DVFS, Power Gating, Multi-Vth.', 'डाइनामिक/लिकेज समीकरण र Clock/Power Gating, DVFS, Multi-Vth सही लेखिएको ।'],
      ['Distinguished frequency-fixable Setup errors vs silicon-fatal Hold violations.', 'Setup र फ्रिक्वेन्सी–स्वतन्त्र Hold उल्लङ्घनबीचको फरक स्पष्ट गरिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5079',
    subject: 'Digital Logic & CDC Design',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — Digital Systems & Asynchronous Crossing',
    sourcePath: NTC_PDF,
    en: {
      title: 'Digital Logic & Clock-Domain Crossing (CDC): Carry-Lookahead, Booth Multiplication & Metastability',
      question:
        'Why do ripple-carry adders bottleneck wide ALUs, how does **Booth’s Algorithm** accelerate signed multiplication, and why do multi-clock ASICs suffer **Metastability** without **2-FF Synchronizers** and **Gray-coded Async FIFOs**?',
      introduction:
        'Telecom routers juggle dozens of asynchronous transceiver clocks; passing un-synchronized bits across clock domains corrupts state unpredictably.',
      sections: [
        [
          '1. High-Speed Arithmetic: CLA & Radix-4 Booth',
          'Instead of $O(n)$ ripple-carry propagation, **Carry-Lookahead Adders (CLA)** pre-compute Generate ($G_i = A_i B_i$) and Propagate ($P_i = A_i \\oplus B_i$) signals logarithmically; **Modified Booth (Radix-4)** encodes 3-bit overlapping triplets to halve partial products seamlessly for signed two’s-complement DSP MAC units.',
        ],
        [
          '2. Taming Metastability Across Clock Domains (CDC)',
          'Sampling an asynchronous signal inside a flip-flop’s setup/hold aperture stalls output voltage halfway (**Metastability**). Single-bit controls require a **Two-Flip-Flop (2-FF) Synchronizer** providing a full cycle for stabilization; multi-bit data buses NEVER use raw 2-FF per bit (skew corrupts values)—requiring **Gray-coded Asynchronous FIFOs** (only 1 bit toggles per increment) or handshake toggles.',
        ],
      ],
      conclusion:
        'CLA/Booth arithmetic speeds datapaths while 2-FF synchronizers and Gray-coded FIFOs make multi-clock ASIC transitions mathematically safe.',
    },
    ne: {
      title: 'डिजिटल तर्क र क्लक–डोमेन क्रसिङ: Carry-Lookahead, Booth गुणन र मेटास्टेबिलिटी सुरक्षा',
      question:
        'ठुलो ALU मा Ripple-Carry Adder किन ढिलो हुन्छ? **CLA** र **Booth गुणन** व्याख्या गर्दै भिन्न क्लक भएका चिप ब्लकबीच आउने **Metastability** रोक्न **2-FF सिङ्क्रोनाइजर** र **Gray-coded Async FIFO** किन चाहिन्छ लेख्नुहोस् ।',
      introduction:
        'टेलिकम स्विच र FPGA भित्र दर्जनौँ असंगत क्लक चल्ने हुँदा सिङ्क्रोनाइजरविना बिट सार्दा प्रणाली अनिश्चित अवस्थामा फस्दछ ।',
      sections: [
        [
          '१. द्रुत अङ्कगणित: Carry-Lookahead र Radix-4 Booth',
          '$O(n)$ रिपल ढिलाइ हटाउन **CLA** ले Generate ($G_i$) र Propagate ($P_i$) बाट एकैचोटि क्यारी निकाल्दछ; **Booth एल्गोरिदम** ले साइन्ड २–कम्प्लिमेन्ट गुणनमा आंशिक गुणनफल आधा घटाउँछ ।',
        ],
        [
          '२. मेटास्टेबिलिटी रोकथाम: 2-FF र Gray-Coded Async FIFO',
          'अर्को क्लकको Setup/Hold झ्यालमा सिग्नल पर्दा फ्लिप–फ्लप अनिर्णित भोल्टेज (**Metastability**) मा अड्किन्छ: १–बिट सिग्नलमा **२-FF सिङ्क्रोनाइजर** राखिन्छ, तर बहु–बिट बसमा सिधै २-FF राख्दा बिट स्क्युले डेटा बिगार्ने हुँदा **Gray-coded Async FIFO** (एकपटकमा १ बिट मात्र बदलिने) प्रयोग गरिन्छ ।',
        ],
      ],
      conclusion:
        'CLA/Booth ले गणना छिटो पार्दछन् र २-FF तथा Gray-coded FIFO ले बहु–क्लक चिप डिजाइन त्रुटिरहित बनाउँछन् ।',
    },
    rubric: [
      ['Explained CLA Generate/Propagate carry speed and signed Booth partial-product reduction.', 'CLA $G_i/P_i$ र Booth आंशिक गुणनफल कटौती स्पष्ट गरिएको ।'],
      ['Contrasted 1-bit 2-FF metastability recovery vs multi-bit skew requiring Gray-coded FIFOs.', '१–बिट २-FF र बहु–बिट स्क्यु रोक्ने Gray-coded Async FIFO समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5080',
    subject: 'Telecom Act & NTA Regulation',
    marks: 5,
    sourceTitle: 'Nepal Telecommunications Act 2053 & Infrastructure Sharing Regulations',
    sourcePath: ETA_PDF,
    en: {
      title: 'Nepal Telecommunications Act 2053 & NTA Governance: Interconnection, RTDF & Infrastructure Sharing',
      question:
        'How does the **Nepal Telecommunications Act 2053** (empowering the Nepal Telecommunications Authority — **NTA**) balance healthy operator competition with rural universal service via **Interconnection**, **Infrastructure Sharing**, and the **Rural Telecommunications Development Fund (RTDF)**?',
      introduction:
        'Natural monopoly bottlenecks in passive ducts, towers, and rural terrain require clear ex-ante regulatory rules to protect consumers and expand coverage.',
      sections: [
        [
          '1. Statutory Mandate, Interconnection & Passive Infrastructure Sharing',
          'Under the 2053 Act, NTA licenses operators transparently, enforces non-discriminatory cost-oriented **Interconnection** between NTC, private mobile operators, and ISPs (so calls/traffic cross carriers fairly), and mandates **Passive Infrastructure Sharing** (telecom towers, NEA OPGW optical cores, highway ducts) via the Infrastructure Sharing Bylaws—preventing wasteful duplicate hill towers and repeated street digging.',
        ],
        [
          '2. Rural Telecommunications Development Fund (RTDF) & Tariff Oversight',
          'All licensed operators contribute 2% of annual gross revenue into NTA’s **RTDF** to subsidize unviable remote fiber backbones (Mid-Hill Highway optical rings, Karnali/Himalayan broadband), paired with NTA tariff approvals preventing predatory dumping or cartel price-gouging.',
        ],
      ],
      conclusion:
        'Strict passive infrastructure sharing, fair interconnection, and transparent RTDF execution accelerate affordable broadband across Nepal.',
    },
    ne: {
      title: 'नेपाल दूरसञ्चार ऐन २०५३ र प्राधिकरण (NTA) नियमन: इन्टरकनेक्सन, सह–प्रयोग र RTDF',
      question:
        'नेपाल दूरसञ्चार ऐन २०५३ ले दूरसञ्चार प्राधिकरण (NTA) मार्फत स्वस्थ प्रतिस्पर्धा र ग्रामीण पहुँच कसरी सन्तुलन गर्दछ? **इन्टरकनेक्सन**, **पूर्वाधार सह–प्रयोग (Sharing)** र **ग्रामीण दूरसञ्चार विकास कोष (RTDF)** को भूमिका लेख्नुहोस् ।',
      introduction:
        'दोहोरो टावर निर्माण र सडक खन्ने विकृति रोक्दै दुर्गम भेगसम्म सस्तो ब्रोडब्यान्ड पुर्‍याउन प्रभावकारी नियामक हस्तक्षेप अपरिहार्य छ ।',
      sections: [
        [
          '१. इन्टरकनेक्सन र निष्क्रिय पूर्वाधार सह–प्रयोग',
          'ऐन २०५३ बमोजिम NTA ले सेवाप्रदायकबीच निष्पक्ष र लागत–आधारित **इन्टरकनेक्सन** अनिवार्य गर्दछ; पूर्वाधार सह–प्रयोग नियमावलीले टावर, विद्युत् प्राधिकरणको OPGW फाइबर र सडक डक्ट साझा गरी एउटै डाँडामा अनेक टावर थुपार्ने र सडक पटक–पटक खन्ने खर्च जोगाउँछ ।',
        ],
        [
          '२. ग्रामीण दूरसञ्चार विकास कोष (RTDF) र महसुल नियमन',
          'इजाजतप्राप्त सेवाप्रदायकको वार्षिक कुल आयको २% जम्मा हुने **RTDF** कोष मध्यपहाडी लोकमार्ग अप्टिकल फाइबर र दुर्गम ब्रोडब्यान्ड विस्तारमा परिचालन गरिन्छ र NTA ले उपभोक्ता ठगी रोक्न महसुल स्वीकृति नियमन गर्दछ ।',
        ],
      ],
      conclusion:
        'अनिवार्य पूर्वाधार सह–प्रयोग, निष्पक्ष इन्टरकनेक्सन र पारदर्शी RTDF परिचालनले देशभर सुलभ दूरसञ्चार विकास गर्दछ ।',
    },
    rubric: [
      ['Cited 2053 Act NTA interconnection mandate and passive tower/OPGW/duct sharing.', 'ऐन २०५३ का इन्टरकनेक्सन र टावर/OPGW/डक्ट सह–प्रयोग नियम स्पष्ट गरिएको ।'],
      ['Explained 2% gross-revenue RTDF subsidy for rural highways/Karnali plus tariff oversight.', '२% RTDF कोष दुर्गम फाइबर र महसुल नियमन समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5081',
    subject: 'NTA QoS & RAN Benchmarking',
    marks: 5,
    sourceTitle: 'NTA Quality of Service (QoS) Bylaws & Drive-Test Methodology',
    sourcePath: NTC_PDF,
    en: {
      title: 'Telecom QoS Engineering & Drive-Test Benchmarking: CSSR, DCR, MOS & Interference Audits',
      question:
        'NTA regularly conducts highway and city **Drive-Tests** penalizing mobile operators failing QoS thresholds. Define core radio/network KPIs (**CSSR**, **DCR**, **HOSR**, **MOS**, **Packet Loss**) and explain how engineers translate poor drive-test logs into RF fixes.',
      introduction:
        'High theoretical 4G/5G speeds in lab brochures fail subscribers if moving highway calls drop between mismatched neighbor sectors.',
      sections: [
        [
          '1. Statutory Cellular & Broadband QoS KPIs',
          '**Call Setup Success Rate (CSSR ≥ 98%)** measures successful paging/RRC/RAB establishment; **Drop Call Rate (DCR ≤ 2%)** tracks unintended mid-call disconnects; **Handover Success Rate (HOSR)** verifies seamless highway mobility; **MOS (Mean Opinion Score)** grades perceptual VoLTE voice clarity; and broadband benchmarks verify **DNS resolution time, throughput ratio, and <1% packet loss**.',
        ],
        [
          '2. From Drive-Test Logs to Concrete RF Remediation',
          'Drive-test scanners log GPS-stamped **RSRP** (coverage power), **SINR/RSRQ** (interference quality), and Layer-3 RRC messages—fixing "coverage holes" via azimuth/power tuning, "overshooting pilots" via electrical **antenna downtilt**, and "ping-pong handovers" via hysteresis (`A3` offset/Time-to-Trigger) tuning plus missing neighbor-relation updates.',
        ],
      ],
      conclusion:
        'Closing GPS drive-test SINR/RSRP loops with disciplined downtilting and A3 handover tuning lifts real subscriber QoS measurably.',
    },
    ne: {
      title: 'दूरसञ्चार गुणस्तर (QoS) मापन र ड्राइभ–टेस्ट: CSSR, DCR, MOS र RF सुधार',
      question:
        'दूरसञ्चार प्राधिकरण (NTA) ले सहर र राजमार्गमा गर्ने **ड्राइभ–टेस्ट** का मुख्य सूचक (**CSSR**, **DCR**, **HOSR**, **MOS**, प्याकेट लस) परिभाषित गर्दै कमजोर ड्राइभ–टेस्ट नतिजाबाट RF इन्जिनियरले टावर कसरी सच्याउँछन् लेख्नुहोस् ।',
      introduction:
        'प्रचारमा उच्च गति भनिए पनि यात्राका क्रममा कल काटिने र आवाज स्पष्ट नहुने समस्या वस्तुपरक ड्राइभ–टेस्टबाटै सुधार्न सकिन्छ ।',
      sections: [
        [
          '१. मुख्य सेलुलर तथा ब्रोडब्यान्ड QoS सूचकहरू',
          '**CSSR (≥९८%)** ले सफल कल जडान दर, **DCR (≤२%)** ले बीचमै कल टुट्ने दर, **HOSR** ले गुड्दा टावर सर्ने सफलता, **MOS** ले VoLTE आवाज गुणस्तर, तथा ब्रोडब्यान्डमा प्रतिबद्ध थ्रुपुट, लेटेन्सी र <१% प्याकेट लस मापन गरिन्छ ।',
        ],
        [
          '२. ड्राइभ–टेस्ट लगबाट वास्तविक RF सुधार',
          'GPS–अङ्कित **RSRP** (सिग्नल बल) र **SINR** (इन्टरफेरेन्स) लग हेरेर ‘ओभरसुटिङ’ रोक्न **एन्टेना डाउनटिल्ट**, अनावश्यक पिंग–पंग ह्यान्डओभर रोक्न **A3 हिस्टेरेसिस/Time-to-Trigger** समायोजन र छुटेका छिमेकी सेल (ANR) अद्यावधिक गरिन्छ ।',
        ],
      ],
      conclusion:
        'ड्राइभ–टेस्ट RSRP/SINR विश्लेषणमा आधारित डाउनटिल्ट र ह्यान्डओभर ट्युनिङले वास्तविक ग्राहक अनुभव र NTA अनुपालना सुधार्दछ ।',
    },
    rubric: [
      ['Defined CSSR, DCR, HOSR, MOS, and broadband latency/loss QoS thresholds accurately.', 'CSSR, DCR, HOSR, MOS र ब्रोडब्यान्ड मानक सही परिभाषित गरिएको ।'],
      ['Mapped RSRP/SINR drive-test defects to antenna downtilt, neighbor lists, and A3 hysteresis.', 'RSRP/SINR बाट एन्टेना डाउनटिल्ट, छिमेकी सूची र A3 ट्युनिङ समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5082',
    subject: 'National Data Center & Security Governance',
    marks: 5,
    sourceTitle: 'GIDC Standards, National Cyber Security Policy 2080 & ETA 2063',
    sourcePath: ETA_PDF,
    en: {
      title: 'Government Integrated Data Center (GIDC) Hosting, VAPT Audits & National Cyber Compliance',
      question:
        'Critical Nepalese public portals (Passport, NID, LRIMS, SuTRA) host inside the **Government Integrated Data Center (GIDC)** and Hetaunda DR. Explain mandatory technical governance controls: Tier-III redundancy, VAPT gating, and National Cyber Security Policy 2080 alignment.',
      introduction:
        'Consolidating fragmented ministry closets into resilient GIDC/DR racks fails if agencies upload unpatched web apps without mandatory security audits.',
      sections: [
        [
          '1. GIDC Physical Tier-III Resilience & Geo-DR Sync',
          'GIDC (Singha Durbar) and its geographically distant **Hetaunda Disaster Recovery (DR)** center enforce $N+1$ power/UPS/chiller cooling, dual-fiber telco diversity, continuous asynchronous DB/SAN replication, and regular annual live DR-switchover drills validating national RTO/RPO targets cleanly.',
        ],
        [
          '2. Pre-Production VAPT & NCSC SOC Integration',
          'Under Electronic Transactions Act 2063 & National Cyber Security Policy 2080, mandate accredited third-party **VAPT (Vulnerability Assessment & Penetration Testing)** clearance *before* launching or upgrading any public `.gov.np` app; forward centralized firewall/WAF/OS logs to the **National Cyber Security Center (NCSC) SOC**; and enforce strict server-side patch SLAs.',
        ],
      ],
      conclusion:
        'Hetaunda geo-DR drills, pre-launch VAPT gates, and continuous NCSC SOC monitoring harden Nepal’s sovereign digital infrastructure.',
    },
    ne: {
      title: 'सरकारी एकीकृत डेटा सेन्टर (GIDC), हेटौँडा DR, VAPT परीक्षण र राष्ट्रिय साइबर सुरक्षा नीति २०८०',
      question:
        'पासपोर्ट, NID, LRIMS र SuTRA जस्ता संवेदनशील प्रणाली होस्ट हुने **GIDC** र हेटौँडा DR सेन्टरमा अनिवार्य प्राविधिक सुशासन (**Tier-III** रिडन्डन्सी, **पूर्व–VAPT**, र **NCSC SOC** आबद्धता) बारे लेख्नुहोस् ।',
      introduction:
        'सबै मन्त्रालयका प्रणाली GIDC मा सारिँदा भौतिक सुरक्षा बलियो भए पनि असुरक्षित वेब सफ्टवेयरका कारण पोर्टल ह्याक हुने जोखिम रोक्न कडा सुरक्षा गेट चाहिन्छ ।',
      sections: [
        [
          '१. GIDC र हेटौँडा भू–विविध DR निरन्तरता',
          'सिंहदरबार GIDC र भूकम्पीय जोखिम अलग हेटौँडा DR मा $N+1$ विद्युत्/कुलिङ, दोहोरो फाइबर, निरन्तर डेटा रेप्लिकेसन तथा वार्षिक वास्तविक DR स्विचओभर अभ्यासबाट राष्ट्रिय RTO/RPO सुनिश्चित गरिनुपर्दछ ।',
        ],
        [
          '२. अनिवार्य VAPT र NCSC SOC निगरानी',
          'कुनै पनि `.gov.np` पोर्टल लाइभ वा ठुलो अपडेट गर्नुअघि मान्यताप्राप्त **VAPT (कमजोरी परीक्षण)** पास प्रमाणपत्र अनिवार्य गर्ने, लगहरू सिधै **राष्ट्रिय साइबर सुरक्षा केन्द्र (NCSC) SOC** मा जोड्ने र समयबद्ध प्याच अपडेट लागु गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'हेटौँडा DR अभ्यास, अनिवार्य VAPT गेट र NCSC SOC निगरानीले नेपालको डिजिटल सरकारी पूर्वाधार सुरक्षित राख्दछन् ।',
    },
    rubric: [
      ['Detailed Singha Durbar GIDC + Hetaunda DR N+1 resilience and live DR drills.', 'GIDC र हेटौँडा DR को $N+1$ सुरक्षा र प्रत्यक्ष DR अभ्यास स्पष्ट गरिएको ।'],
      ['Mandated pre-launch VAPT gates, Cyber Policy 2080, and centralized NCSC SOC logging.', 'पूर्व–VAPT अनिवार्यता, नीति २०८० र NCSC SOC लगिङ समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5083',
    subject: 'IT Service Management (ITIL v4)',
    marks: 5,
    sourceTitle: 'NTC Level 7 Syllabus — ITIL Service Management & Change Control',
    sourcePath: NTC_PDF,
    en: {
      title: 'ITIL v4 Telecom Operations: Incident vs Problem vs Change Enablement & Blameless Post-Mortems',
      question:
        'Why do uncoordinated late-night router patches trigger repeating outages? Differentiate ITIL **Incident**, **Problem**, and **Change Enablement** practices—and explain how **Blameless Post-Mortems** replace finger-pointing with systemic fixes.',
      introduction:
        'Heroic midnight firefighting masks deeper architectural defects unless Incident response feeds systematic Problem root-cause elimination and disciplined Change control.',
      sections: [
        [
          '1. Separating Incident Speed From Problem Root Cause & Change Control',
          '**Incident Management** restores normal subscriber service as fast as possible (e.g., failing over a card or rolling back a bad BGP config). **Problem Management** investigates *why* recurring incidents happen offline, logging workarounds inside a **Known Error Database (KEDB)** until permanently eliminated. **Change Enablement** splits routine pre-approved **Standard Changes** from risky **Normal Changes** vetted by peer/CAB blast-radius + rollback reviews (never skipping rollback scripts during Emergency changes).',
        ],
        [
          '2. Blameless Post-Mortems & Action Ownership',
          'Punishing engineers for honest operational mistakes drives incident hiding; **Blameless Post-Mortems** treat human error as a symptom of missing guardrails—yielding concrete, tracked engineering preventions (CI linter checks, canary caps, automated rollbacks).',
        ],
      ],
      conclusion:
        'Clear Incident-Problem-Change separation plus Blameless Post-Mortems steadily eliminate recurring core telecom outages.',
    },
    ne: {
      title: 'ITIL v4 सेवा सञ्चालन: इन्सिडेन्ट, प्रोब्लम, चेन्ज कन्ट्रोल र दोष–रहित पोस्ट–मार्टम',
      question:
        'समन्वयविनाका रात्रिकालीन राउटर प्याचले किन बारम्बार नेटवर्क अवरोध निम्त्याउँछन्? ITIL का **Incident**, **Problem** र **Change Enablement** बीच भिन्नता स्पष्ट पार्दै **Blameless Post-Mortem** को महत्त्व लेख्नुहोस् ।',
      introduction:
        'तत्काल सेवा ब्युँताउनु मात्र पर्याप्त हुँदैन; उही गल्ती दोहोरिन नदिन मूल कारण उन्मूलन र सुरक्षित परिवर्तन अनुशासन चाहिन्छ ।',
      sections: [
        [
          '१. इन्सिडेन्ट, प्रोब्लम र चेन्ज व्यवस्थापनको पृथकीकरण',
          '**Incident** ले छिटोभन्दा छिटो सेवा पुनःसञ्चालन (जस्तै रोलब्याक/फेलओभर) गर्दछ; **Problem** ले गहिरिएर मूल कारण खोजी **KEDB** मा अस्थायी समाधान राख्दै स्थायी मर्मत गर्दछ; र **Change Enablement** ले जोखिमपूर्ण परिवर्तनमा अनिवार्य रोलब्याक योजनासहित सहकर्मी/CAB समीक्षा गर्दछ ।',
        ],
        [
          '२. दोष–रहित (Blameless) पोस्ट–मार्टम संस्कृति',
          'गल्ती गर्ने इन्जिनियरलाई दण्डित गर्दा सत्य लुकाइन्छ; **Blameless Post-Mortem** ले ‘मानवीय त्रुटि प्रणालीगत सुरक्षा अभावको परिणाम हो’ भनी स्वचालित रोलब्याक र गार्डरेल थप्ने स्थायी सुधार निकाल्दछ ।',
        ],
      ],
      conclusion:
        'इन्सिडेन्ट–प्रोब्लम–चेन्ज अनुशासन र दोष–रहित पोस्ट–मार्टमले बारम्बार दोहोरिने टेलिकम अवरोध समाप्त गर्दछन् ।',
    },
    rubric: [
      ['Distinguished rapid Incident recovery, Problem root-cause/KEDB, and CAB Change rollback.', 'इन्सिडेन्ट, प्रोब्लम/KEDB र चेन्ज रोलब्याक समीक्षा सही छुट्याइएको ।'],
      ['Justified Blameless Post-Mortems producing automated engineering guardrails.', 'दोष–रहित पोस्ट–मार्टमबाट प्रणालीगत गार्डरेल निर्माण समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5084',
    subject: 'Digital Accessibility & Low-Bandwidth UX',
    marks: 5,
    sourceTitle: 'Government Web Standards, WCAG 2.2 AA & Digital Inclusion Guidelines',
    sourcePath: NTC_PDF,
    en: {
      title: 'Accessible Public Portals (WCAG 2.2 AA): Screen-Reader Semantics & Rural Low-Bandwidth Design',
      question:
        'Most Nepalese government and telecom web portals ship 8 MB unoptimized hero images and unreadable scanned PDF notices—shutting out visually impaired citizens and remote 3G users. Detail practical **WCAG 2.2 AA** and **frugal performance** engineering standards.',
      introduction:
        'Digital governance becomes digital exclusion unless public portals work cleanly over screen readers, keyboards, and congested rural 3G links.',
      sections: [
        [
          '1. WCAG 2.2 AA Core POUR Engineering',
          'Enforce **Perceivable, Operable, Understandable, Robust (POUR)**: semantic HTML5 landmarks (`<main>`, `<nav>`, proper `<h1>` hierarchy, explicit `<label>` forms), Nepali/English **`lang`** tags + alt-text for NVDA/TalkBack screen readers, ≥4.5:1 text contrast, visible keyboard focus rings without mouse traps, and machine-readable Unicode HTML/PDF notices instead of flat bitmap scans.',
        ],
        [
          '2. Rural 3G / Budget-Android Resilience',
          'Serve compressed WebP/AVIF assets, Brotli text compression, lean server-rendered/progressive payloads (<300 KB initial bundle), clear offline retry states, and simple Unicode Devanagari fonts so rural Karnali smartphones load forms instantaneously.',
        ],
      ],
      conclusion:
        'Semantic WCAG 2.2 AA HTML paired with lean <300 KB assets makes public e-services genuinely universal across abilities and regions.',
    },
    ne: {
      title: 'डिजिटल पहुँचयोग्यता (WCAG 2.2 AA) र दुर्गम ३जी मैत्री सरकारी पोर्टल इन्जिनियरिङ',
      question:
        'धेरै सरकारी र टेलिकम पोर्टलमा भारी तस्बिर र स्क्यान गरिएका JPEG/PDF राखिँदा दृष्टिविहीन र दुर्गम ३जी प्रयोगकर्ता सेवाबाट वञ्चित छन् । **WCAG 2.2 AA** र कम–ब्यान्डविथ वेब इन्जिनियरिङ मापदण्ड लेख्नुहोस् ।',
      introduction:
        'डिजिटल नेपालको लाभ सबै नागरिकसम्म पुर्‍याउन वेबसाइट स्क्रिन–रिडर, किबोर्ड र सुस्त मोबाइल नेटवर्कमा सहज चल्नुपर्दछ ।',
      sections: [
        [
          '१. WCAG 2.2 AA (POUR) का प्राविधिक मापदण्ड',
          'सिमान्टिक HTML5 (`<main>`, `<nav>`, सही हेडिङ र `<label>`), स्पष्ट `lang="ne"` ट्याग, तस्बिरमा alt-text, कम्तीमा ४.५:१ रङ्ग–कन्ट्रास्ट, पूर्ण किबोर्ड नेभिगेसन तथा स्क्यान तस्बिरको सट्टा युनिकोड पढ्न मिल्ने टेक्स्ट/PDF अनिवार्य गरिनुपर्दछ ।',
        ],
        [
          '२. ग्रामीण ३जी र सस्तो स्मार्टफोन अनुकूलन',
          'WebP/AVIF हल्का तस्बिर, Brotli कम्प्रेसन, सानो प्रारम्भिक बन्डल (<३०० KB) र नेटवर्क अवरोध सहने सरल युनिकोड फारमले दुर्गम क्षेत्रमा छिटो सेवा सुनिश्चित गर्दछ ।',
        ],
      ],
      conclusion:
        'सिमान्टिक WCAG 2.2 AA संरचना र हलुका पेलोडले सबै क्षमता र भूगोलका नागरिकलाई समान डिजिटल पहुँच दिन्छ ।',
    },
    rubric: [
      ['Applied WCAG 2.2 POUR semantics, lang tags, contrast ≥4.5:1, keyboard focus, and Unicode text.', 'WCAG POUR सिमान्टिक HTML, कन्ट्रास्ट, किबोर्ड र युनिकोड पाठ स्पष्ट गरिएको ।'],
      ['Targeted rural 3G latency via <300KB bundles, Brotli/WebP, and graceful retries.', 'हल्का बन्डल, Brotli/WebP र ग्रामीण ३जी अनुकूलन समेटिएको ।'],
    ],
  }),
  ntcWQ({
    id: 'PSC-WR-5085',
    subject: 'System Design: Real-Time Telecom Charging (OCS)',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'NTC Level 7 Syllabus — Distributed Systems & Carrier Charging Architecture',
    sourcePath: NTC_PDF,
    en: {
      title: 'System Design: Architecting Nepal Telecom’s Real-Time Prepaid Charging (OCS) & Rating Engine',
      question:
        'Design a fault-tolerant, active-active **Online Charging System (OCS)** handling 150,000 TPS across 20 million NTC prepaid subscribers—supporting Diameter `Gy`/5G `CHF` quota reservations, zero negative-balance leaks, idempotent CDR settlement, and multi-site failover.',
      introduction:
        'Unlike post-paid batch invoicing, prepaid OCS grants or cuts data/voice sessions in real time within <15ms—requiring memory-speed quota reservations with ironclad financial durability.',
      sections: [
        [
          '1. Credit-Control Session Protocol (`CCR-I/U/T` & Quota Reservation)',
          'Packet gateways (PGW/UPF) never forward un-authorized bytes: on session start (`CCR-Initial`), OCS checks subscriber balance + active pack priority (e.g., Night Pack → Bonus Data → Main Balance) and carves a bounded **Credit Slice** (say, 50 MB or 120s) atomically inside an in-memory **Clustered Balance Store (Aerospike / Redis Enterprise + Raft WAL)**, releasing unused slices cleanly on `CCR-Terminate` while keeping single-digit millisecond P99 latency.',
        ],
        [
          '2. Partitioning, Zero Double-Spend & Active-Active Multi-DC Consistency',
          'Shard subscribers cleanly by **Consistent-Hashed `MSISDN`** so every concurrent voice/data/SMS reservation for one user hits a single authoritative home shard using atomic Compare-And-Swap balance decrements (`balance >= reserved`)—eliminating negative-balance race conditions across parallel 4G data + VoLTE calls. Run Active-Active geo-clusters (Kathmandu + Pokhara/Birgunj) via asynchronous cross-DC CRDT/epoch replication with deterministic conflict fencing, streaming every rated slice into **Apache Kafka → Flink/Lakehouse** with unique `(session_id, sequence_no)` idempotency keys for zero-drift OAG/auditable CDR settlement.',
        ],
      ],
      conclusion:
        'MSISDN-sharded atomic quota slices over persistent memory stores paired with idempotent Kafka CDR pipelines keep real-time OCS both <15ms fast and penny-accurate.',
    },
    ne: {
      title: 'प्रणाली डिजाइन: नेपाल टेलिकमको वास्तविक–समय प्रिपेड चार्जिङ (OCS) र रेटिङ इन्जिन',
      question:
        '२ करोड प्रिपेड ग्राहकका लागि १ लाख ५० हजार TPS थाम्ने सक्रिय–सक्रिय **Online Charging System (OCS)** डिजाइन गर्नुहोस्—जसमा Diameter `Gy`/५जी `CHF` कोटा रिजर्भेसन, शून्य–नेगेटिभ ब्यालेन्स सुरक्षा, इडेम्पोटेन्ट CDR मिलान र बहु–केन्द्र फेलओभर समेटिएको होस् ।',
      introduction:
        'प्रिपेड OCS ले भ्वाइस वा डेटा सत्र चल्दाचल्दै १५ मिलिसेकेन्डभित्रै प्याक प्राथमिकता र ब्यालेन्स रिजर्भेसन गरी राजस्व चुहावट रोक्नुपर्दछ ।',
      sections: [
        [
          '१. वास्तविक–समय क्रेडिट–कन्ट्रोल (`CCR-I/U/T`) र कोटा रिजर्भेसन',
          'PGW/UPF बाट `CCR-Initial` आउनासाथ OCS ले बोनस प्याक–नाइट प्याक–मुख्य ब्यालेन्स प्राथमिकता जाँची इन–मेमोरी **स्थायी स्टोर (Aerospike / Raft-WAL Redis)** मा सानो कोटा खण्ड (जस्तै ५० MB / १२० सेकेन्ड) एटोमिक रूपमा आरक्षित गर्दछ र सत्र सकिँदा (`CCR-Terminate`) प्रयोग नभएको भाग तुरुन्त फिर्ता गर्दछ ।',
        ],
        [
          '२. MSISDN सार्डिङ, समानान्तर ब्यालेन्स सुरक्षा र बहु–केन्द्र CDR मिलान',
          'एउटै ग्राहकको भ्वाइस, डेटा र SMS सँगै चल्दा नेगेटिभ ब्यालेन्स नहोस् भनी **`MSISDN` कन्सिस्टेन्ट ह्यासिङ** बाट एकल आधिकारिक नोडमा एटोमिक CAS कटौती (`balance >= reserved`) गरिन्छ; काठमाडौँ र पोखरा/वीरगञ्ज सक्रिय–सक्रिय क्लस्टरबीच भौगोलिक रेप्लिकेसन र `(session_id, sequence_no)` इडेम्पोटेन्ट कीसहित **Kafka → Lakehouse** मार्फत लेखापरीक्षणयोग्य CDR फर्स्यौट सुनिश्चित गरिन्छ ।',
        ],
      ],
      conclusion:
        'MSISDN–आधारित एटोमिक कोटा रिजर्भेसन र इडेम्पोटेन्ट Kafka CDR पाइपलाइनले OCS लाई <१५ ms गति र शतप्रतिशत वित्तीय शुद्धता प्रदान गर्दछ ।',
    },
    rubric: [
      ['Designed Diameter Gy/5G CHF CCR-I/U/T bounded quota slicing with <15ms persistent RAM store.', 'Diameter/5G `CCR-I/U/T` कोटा स्लाइसिङ र द्रुत मेमोरी स्टोर स्पष्ट गरिएको ।'],
      ['Prevented negative-balance races via MSISDN sharding + atomic CAS plus Kafka CDR idempotency.', 'MSISDN सार्डिङ/एटोमिक CAS, बहु–केन्द्र DR र इडेम्पोटेन्ट Kafka CDR मिलान समेटिएको ।'],
    ],
  }),
];
