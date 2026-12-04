import { p2Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';
const FED_PDF = '/materials/nepal-parichaya-federal-structure.pdf';
const GG_PDF = '/materials/good-governance-act-2064.pdf';
const LGOA_PDF = '/materials/local-government-operation-act-2074.pdf';
const CS_PDF = '/materials/civil-service-act-2049.pdf';

export const PAPER_2_BATCH_C_QUESTIONS: WrittenQuestion[] = [
  p2Q({
    id: 'PSC-WR-2059',
    subject: 'Administrative Tribunals & Justice',
    marks: 5,
    sourceTitle: 'Administrative Court Act 2076 & Civil Service Act 2049',
    sourcePath: CS_PDF,
    en: {
      title: 'Role of the Administrative Court in Safeguarding Civil Servants Against Arbitrary Penalties',
      question:
        'Explain the jurisdiction and composition of Nepal’s Administrative Court under the Administrative Court Act 2076, and assess how its appellate review over transfers, promotions, and departmental punishments balances administrative discipline with staff rights.',
      introduction:
        'Specialized administrative tribunals relieve regular courts while ensuring civil servants enjoy impartial external review against retaliatory transfers or flawed disciplinary dismissals.',
      sections: [
        [
          '1. Composition & Jurisdiction (Administrative Court Act 2076)',
          'Tripartite bench: Chaired by a High Court judge (or qualified jurist) alongside legal and administrative experts, hearing appeals within 35 days against departmental penalties, contested promotion points, and unlawful transfers across federal and subnational services.',
        ],
        [
          '2. Balancing Discipline vs Staff Protection',
          'Quashes orders lacking *audi alteram partem*, PSC consultation, or proportional reasoning while upholding genuine misconduct penalties—expanding benches regionally improves access for remote municipal staff.',
        ],
      ],
      conclusion:
        'Timely, regionally accessible Administrative Court adjudication deters vindictive personnel actions without shielding genuine corruption.',
    },
    ne: {
      title: 'प्रशासकीय अदालत ऐन २०७६ र निजामती कर्मचारीको सेवा सुरक्षा',
      question:
        'प्रशासकीय अदालत ऐन २०७६ अन्तर्गत प्रशासकीय अदालतको गठन र क्षेत्राधिकार स्पष्ट पार्दै विभागीय सजाय, बढुवा र सरुवासम्बन्धी पुनरावेदनले प्रशासनिक अनुशासन र कर्मचारीको हकबीच कसरी सन्तुलन राख्दछ, विश्लेषण गर्नुहोस् ।',
      introduction:
        'विभागीय कारबाही र वृत्ति विवादमा नियमित अदालतको बोझ घटाउँदै कर्मचारीलाई छिटो न्याय दिलाउन विशिष्टीकृत प्रशासकीय अदालतको व्यवस्था गरिएको हो ।',
      sections: [
        [
          '१. गठन र कार्यक्षेत्र (प्रशासकीय अदालत ऐन २०७६)',
          'उच्च अदालतका न्यायाधीश/विज्ञको अध्यक्षतामा कानुन र प्रशासन विज्ञ सदस्य रहने इजलासले विभागीय सजाय, बढुवा अङ्क विवाद र अनियमित सरुवाविरुद्ध ३५ दिने म्यादभित्रका पुनरावेदन सुन्दछ ।',
        ],
        [
          '२. अनुशासन र अधिकारको सन्तुलन',
          'सुनुवाइको मौका र लोक सेवा परामर्श नपुगेका स्वेच्छाचारी सजाय बदर गरी वास्तविक अनुशासनहीनतामा सजाय सदर गर्दछ; प्रादेशिक विस्तारले स्थानीय कर्मचारीको पहुँच बढाउँछ ।',
        ],
      ],
      conclusion:
        'छरितो र पहुँचयोग्य प्रशासकीय अदालतले प्रतिशोधपूर्ण कारबाही रोकी इमानदार कर्मचारीको मनोबल जोगाउँछ ।',
    },
    rubric: [
      ['Described tripartite bench composition and 35-day appeal jurisdiction over penalties/promotions/transfers.', 'प्रशासकीय अदालतको संरचना र विभागीय सजाय/बढुवा/सरुवा क्षेत्राधिकार समेटिएको ।'],
      ['Balanced anti-retaliation staff protection with upholding procedural misconduct penalties.', 'प्रशासनिक अनुशासन र कर्मचारी संरक्षणको सन्तुलन स्पष्ट पारिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2060',
    subject: 'Legislative Scrutiny & Public Accounts',
    marks: 5,
    sourceTitle: 'Constitution Art. 97 & Federal Parliament Rules',
    sourcePath: CONST_PDF,
    en: {
      title: 'Parliamentary Thematic Committees & the Public Accounts Committee (PAC)',
      question:
        'Often termed "mini-parliaments," why are parliamentary thematic committees—especially the Public Accounts Committee (PAC)—critical to executive accountability, and how can opposition chairing and technical secretariats enhance their effectiveness?',
      introduction:
        'Plenary parliamentary sittings are too brief and polarized for granular scrutiny; thematic committees examine draft bills line-by-line and audit spending rigorously.',
      sections: [
        [
          '1. Role of Thematic Committees & PAC',
          'PAC scrutinizes the Office of the Auditor General’s annual report, summons Chief Accounting Officers on Beruju, procurement irregularities, and mega-project overruns, and issues binding corrective directives.',
        ],
        [
          '2. Institutional Strengthening Reforms',
          'Preserve Westminster convention of Principal Opposition chairing PAC, bar members with commercial conflicts of interest from sector committees, and equip committee secretariats with independent economists and forensic auditors.',
        ],
      ],
      conclusion:
        'Conflict-free memberships, opposition-led PAC chairing, and expert research staff turn mini-parliaments into potent governance checks.',
    },
    ne: {
      title: 'संसदीय विषयगत समिति र सार्वजनिक लेखा समिति (PAC) को प्रभावकारिता',
      question:
        '"लघु संसद्" भनिने संसदीय विषयगत समिति—विशेषगरी सार्वजनिक लेखा समिति—कार्यपालिका उत्तरदायित्वका लागि किन महत्त्वपूर्ण छन् ? विपक्षी दलको नेतृत्व र विज्ञ सचिवालयले यिनको प्रभावकारिता कसरी बढाउँछन्, विश्लेषण गर्नुहोस् ।',
      introduction:
        'पूर्ण सदनको बैठक छोटो र राजनीतिक हुने हुँदा विधेयकको दफावार अध्ययन र सरकारी खर्चको गहन छानबिन संसदीय समितिबाटै सम्पन्न हुन्छ ।',
      sections: [
        [
          '१. विषयगत समिति र लेखा समितिको भूमिका',
          'लेखा समितिले महालेखापरीक्षकको प्रतिवेदनमाथि छलफल गरी बेरुजु, खरिद अनियमितता र राष्ट्रिय गौरवका आयोजनाको ढिलाइबारे सचिवहरूलाई जवाफदेही बनाउँछ ।',
        ],
        [
          '२. संस्थागत सुदृढीकरणका उपाय',
          'लेखा समिति सभापति प्रमुख प्रतिपक्षी दललाई दिने संसदीय मर्यादा कायम राख्ने, स्वार्थ बाझिने सांसदलाई सम्बन्धित समितिमा नराख्ने र विज्ञ अर्थशास्त्री–लेखापरीक्षक सचिवालय राख्ने ।',
        ],
      ],
      conclusion:
        'स्वार्थ–रहित सदस्यता, प्रतिपक्षी लेखा नेतृत्व र प्राविधिक विज्ञ सहयोगले संसदीय समितिको निगरानी शक्ति बलियो बनाउँछ ।',
    },
    rubric: [
      ['Explained mini-parliament bill scrutiny and PAC OAG/Beruju accountability.', 'विधेयक दफावार छलफल र PAC को OAG/बेरुजु निगरानी भूमिका समेटिएको ।'],
      ['Recommended opposition PAC chairing, conflict-of-interest recusal, and expert research staff.', 'प्रतिपक्षी नेतृत्व, स्वार्थ द्वन्द्व रोक र विज्ञ सचिवालय सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2061',
    subject: 'Provincial Law-Making & Schedules',
    marks: 5,
    sourceTitle: 'Constitution of Nepal 2072 (Arts. 57, 197–202 & Schedule 6)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Provincial Legislative Competence & the Doctrine of Repugnancy (Art. 57)',
      question:
        'Explain the distribution of legislative powers under Article 57 and Schedules 5–9, focusing on how the "Doctrine of Repugnancy" resolves conflicts between Federal laws and Provincial/Local laws on Concurrent Lists.',
      introduction:
        'Overlap across Concurrent Lists (Schedule 7 Federal–Provincial and Schedule 9 Three-Tier) requires clear constitutional conflict-resolution rules to maintain legal certainty.',
      sections: [
        [
          '1. Constitutional Distribution Under Article 57',
          'Exclusive lists (Schedule 5 Federation, Schedule 6 Provinces, Schedule 8 Local) grant primary autonomy; Schedule 7 (Federation–Province) and Schedule 9 (all three tiers) allow layered concurrent legislation alongside Art. 58 Federal Residual Power.',
        ],
        [
          '2. Doctrine of Repugnancy (Arts. 57(6)-(7) & 197)',
          'Subnational laws must stay consistent with Federal statutes on concurrent matters; any provincial or local provision inconsistent with valid Federal law is void to the extent of inconsistency (*Doctrine of Repugnancy*), tested by the Supreme Court’s Constitutional Bench (Art. 137).',
        ],
      ],
      conclusion:
        'Passing clear Federal framework standards while letting provinces tailor operational details avoids needless Schedule 7/9 litigation.',
    },
    ne: {
      title: 'प्रदेश र स्थानीय तहको विधायिकी अधिकार र बाझिएमा अमान्य हुने सिद्धान्त (धारा ५७)',
      question:
        'धारा ५७ र अनुसूची ५–९ को विधायिकी अधिकार बाँडफाँट व्याख्या गर्दै साझा अधिकार सूचीमा सङ्घीय कानुनसँग प्रदेश वा स्थानीय कानुन बाझिँदा लागू हुने "बाझिएमा अमान्य हुने सिद्धान्त" (Doctrine of Repugnancy) स्पष्ट पार्नुहोस् ।',
      introduction:
        'साझा अधिकार सूची (अनुसूची ७ र ९) मा तीनै तहले कानुन बनाउन पाउने हुँदा कानुनी अन्योल हटाउन संविधानले प्रबलताको नियम तय गरेको छ ।',
      sections: [
        [
          '१. धारा ५७ बमोजिम विधायिकी अधिकार विभाजन',
          'एकल सूची (अनुसूची ५ सङ्घ, ६ प्रदेश, ८ स्थानीय) र साझा सूची (अनुसूची ७ सङ्घ–प्रदेश, ९ तीन तह) सँगै धारा ५८ अनुसार अवशिष्ट अधिकार सङ्घमा रहन्छ ।',
        ],
        [
          '२. बाझिएमा अमान्य हुने सिद्धान्त (धारा ५७(६–७))',
          'साझा सूचीका विषयमा प्रदेश वा स्थानीय तहले बनाएको कानुन सङ्घीय कानुनसँग बाझिएमा बाझिएको हदसम्म अमान्य हुन्छ र सो विवाद धारा १३७ को संवैधानिक इजलासले टुङ्ग्याउँछ ।',
        ],
      ],
      conclusion:
        'सङ्घले स्पष्ट छाता मापदण्ड तोकी प्रादेशिक–स्थानीय विशिष्टताका लागि स्थान छोड्दा साझा सूचीको टकराव न्यून हुन्छ ।',
    },
    rubric: [
      ['Mapped Schedules 5–9 and Art. 58 residual powers accurately.', 'अनुसूची ५–९ र धारा ५८ अवशिष्ट अधिकार सही राखिएको ।'],
      ['Applied Art. 57(6)-(7) void-to-extent-of-inconsistency rule and Art. 137 Constitutional Bench.', 'धारा ५७(६–७) बाझिएमा अमान्य सिद्धान्त र धारा १३७ संवैधानिक इजलास स्पष्ट पारिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2062',
    subject: 'Local Governance & Urban Challenges',
    marks: 10,
    sourceTitle: 'Local Government Operation Act 2074 & Metropolitan Governance',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Metropolitan & Inter-Municipal Governance: Kathmandu Valley Shared Services Dilemma',
      question:
        'Kathmandu Valley comprises 18+ separate municipalities across three districts sharing one interconnected airshed, river basin, transit network, and solid-waste crisis. Evaluate why fragmented municipal governance fails metropolitan problems and design an institutional Valley Authority framework.',
      introduction:
        'Air pollution, Bagmati river sewage, landfill blockades, and chaotic bus routes ignore artificial municipal borders—exposing limits of isolated local autonomy.',
      sections: [
        [
          '1. Limits of Fragmented Municipal Silos',
          'Bancharedanda landfill blockades, incompatible road-digging schedules across utilities, duplicate municipal buses, and uncoordinated building permits stem from 18 mayors lacking binding joint executive authority.',
        ],
        [
          '2. Designing a Cooperative Metropolitan Valley Authority',
          'Joint Inter-Municipal Statutory Entity (LGOA Sec. 26 & Art. 232): Establish a Kathmandu Valley Metropolitan Authority jointly governed by the Valley Mayors’ Council + Bagmati Province + Federal reps—pooling unified authority over integrated BRT public transit, regional waste-to-energy landfills, Bagmati watershed sewerage, and unified air-quality zoning without abolishing Ward identities.',
        ],
      ],
      conclusion:
        'Voluntary yet binding Inter-Municipal Metropolitan Authorities solve cross-border urban crises while preserving grassroots Ward democracy.',
    },
    ne: {
      title: 'महानगरीय तथा अन्तर–पालिका शासन: काठमाडौँ उपत्यका साझा सेवा व्यवस्थापन मोडल',
      question:
        'एउटै वायुमण्डल, नदी प्रणाली, यातायात र फोहोर समस्यामा बाँधिएको काठमाडौँ उपत्यकामा १८+ अलग पालिकाले खण्डीकृत रूपमा काम गर्दा समस्या समाधान हुन सकेको छैन । साझा सहरी सङ्कट सुल्झाउन एकीकृत उपत्यका प्राधिकरण मोडल प्रस्ताव गर्नुहोस् ।',
      introduction:
        'फोहोरमैला, ढल, ट्राफिक र वायु प्रदूषणले नगरपालिकाको प्रशासनिक सिमाना नमान्ने हुँदा महानगरीय सहकार्य अपरिहार्य भएको छ ।',
      sections: [
        [
          '१. खण्डीकृत पालिका शासनका सीमा',
          'बन्चरेडाँडा फोहोर अवरोध, खानेपानी–विद्युत्–सडक खनाइमा समन्वय अभाव, असङ्गठित सार्वजनिक यातायात र असमान नक्सापास मापदण्ड अलग–अलग निर्णयका परिणाम हुन् ।',
        ],
        [
          '२. सहकारितामूलक उपत्यका विकास/महानगर प्राधिकरण मोडल',
          'स्थानीय सरकार सञ्चालन ऐन दफा २६ र धारा २३२ बमोजिम उपत्यकाका मेयरहरूको परिषद्, बागमती प्रदेश र सङ्घ सम्मिलित अधिकारसम्पन्न साझा प्राधिकरण बनाई एकीकृत सार्वजनिक यातायात (BRT), क्षेत्रीय फोहोर प्रशोधन र बागमती ढल व्यवस्थापन एउटै प्रणालीबाट सञ्चालन गर्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'वडाको स्वायत्तता जोगाउँदै साझा महानगरीय सेवाका लागि बाध्यकारी अन्तर–पालिका प्राधिकरण गठन नै दिगो समाधान हो ।',
    },
    rubric: [
      ['Diagnosed cross-boundary Valley failures (waste, transit, river sewage, utility digging).', 'फोहोर, यातायात, नदी र समन्वयहीन सडक खनाइका साझा समस्या पहिचान गरिएको ।'],
      ['Proposed statutory Inter-Municipal Valley Authority pooling BRT, waste, and watershed powers.', 'ऐन दफा २६ अन्तर्गत साझा महानगरीय प्राधिकरण मोडल सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2063',
    subject: 'Judicial Independence & Integrity',
    marks: 5,
    sourceTitle: 'Constitution Arts. 128–131 & 153 (Judicial Council)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Impeachment Mechanisms (Art. 101) & Judicial Accountability Safeguards',
      question:
        'Analyze how Article 101 impeachment protects constitutional accountability of judges and constitutional officeholders—and explain why leaving impeachment motions stalled indefinitely without floor votes threatens judicial independence.',
      introduction:
        'Impeachment is a constitutional last resort for grave incompetence or misconduct, never a political weapon to freeze suspended officials indefinitely.',
      sections: [
        [
          '1. Constitutional Impeachment Procedure (Art. 101)',
          'Filing & Inquiry Committee: One-fourth of HoR members may move an impeachment motion against the Chief Justice, SC judges, Judicial Council members, or constitutional heads on grounds of constitution violation, grave misconduct, or incompetence—evaluated by an 11-member Impeachment Recommendation Committee before requiring a two-thirds HoR vote.',
        ],
        [
          '2. Preventing Weaponized Stalling (Timely Disposal Reform)',
          'Because filing triggers automatic suspension (Art. 101(6)), parking motions indefinitely until retirement turns an accusation into punishment without trial; amending Parliamentary Rules to impose mandatory 90-day committee/floor disposal prevents political blackmail.',
        ],
      ],
      conclusion:
        'Binding 90-day resolution deadlines preserve impeachment as a genuine accountability tool while protecting judicial independence from intimidation.',
    },
    ne: {
      title: 'महाभियोग प्रक्रिया (धारा १०१): न्यायिक जवाफदेहिता बनाम राजनीतिक दुरुपयोग',
      question:
        'संविधानको धारा १०१ अन्तर्गतको महाभियोग प्रक्रिया स्पष्ट पार्दै महाभियोग प्रस्ताव दर्ता भएपछि लामो समय अनिर्णित राख्ने प्रवृत्तिले न्यायिक स्वतन्त्रतामा पार्ने असर र आवश्यक कार्यविधिगत सुधार विश्लेषण गर्नुहोस् ।',
      introduction:
        'गम्भीर कार्यक्षमता अभाव वा आचरण उल्लङ्घनमा संवैधानिक पदाधिकारी हटाउने अन्तिम अस्त्र महाभियोग भए पनि यसको कार्यविधिगत दुरुपयोगले संस्थागत स्वतन्त्रता जोखिममा पार्दछ ।',
      sections: [
        [
          '१. धारा १०१ को संवैधानिक प्रक्रिया',
          'प्रतिनिधि सभाका एक–चौथाइ सदस्यले प्रस्ताव दर्ता गरेपछि ११ सदस्यीय महाभियोग सिफारिस समितिले छानबिन गरी कुल सदस्य सङ्ख्याको दुई–तिहाइ बहुमतले पारित गर्नुपर्दछ ।',
        ],
        [
          '२. अनिर्णित निलम्बन रोक्ने सुधार',
          'प्रस्ताव दर्ता हुनासाथ स्वतः निलम्बन हुने (धारा १०१(६)) हुँदा निर्णय नगरी अवकाशसम्म लम्ब्याउनु न्यायको उपहास हो; संसद् नियमावलीमा ९० दिनभित्र अनिवार्य छानबिन र मतदान टुङ्ग्याउने समयसीमा तोक्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'समयबद्ध महाभियोग फस्र्योटले दण्डहीनता र राजनीतिक ब्ल्याकमेल दुवैलाई एकसाथ रोक्दछ ।',
    },
    rubric: [
      ['Stated Art. 101 1/4 trigger, 11-member committee, automatic suspension, and 2/3 HoR passage.', '१/४ प्रस्ताव, ११ सदस्य समिति, स्वतः निलम्बन र २/३ पारित प्रक्रिया सही राखिएको ।'],
      ['Critiqued indefinite limbo-suspension and proposed strict 90-day mandatory voting limits.', 'अनिर्णित निलम्बन आलोचना गरी ९० दिने अनिवार्य टुङ्गो सीमा सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2064',
    subject: 'Governance & Public Procurement Policy',
    marks: 5,
    sourceTitle: 'Public Procurement Monitoring Office (PPMO) Framework',
    sourcePath: '/materials/public-procurement-fiscal-act.pdf',
    en: {
      title: 'Role of the Public Procurement Monitoring Office (PPMO) & Open Contracting Data',
      question:
        'Assess the institutional mandate of Nepal’s Public Procurement Monitoring Office (PPMO) in operating e-GP and blacklisting defaulters, and explain how Open Contracting Data Standards (OCDS) deter bid rigging.',
      introduction:
        'Centralized policy oversight under OPMCM’s PPMO keeps public procurement transparent across thousands of federal, provincial, and municipal procuring entities.',
      sections: [
        [
          '1. Core Functions of PPMO (PPA 2063 Sec. 64–65)',
          'Standardized bidding documents, e-GP portal (`bolpatra.gov.np`) operation, procurement audits, capacity training, and statutory blacklisting (1–3 years) of fraudulent or defaulting contractors/consultants.',
        ],
        [
          '2. Deterrence Through Open Contracting (OCDS)',
          'Publishing real-time machine-readable OCDS data—exposing beneficial owners behind bidders, repeat single-bid awards, cost-estimate-to-bid ratios, and variation spikes—lets journalists, CIAA, and citizens spot collusion cartels instantly.',
        ],
      ],
      conclusion:
        'Combining PPMO’s e-GP mandate with public OCDS cartel analytics turns procurement transparency into automatic corruption deterrence.',
    },
    ne: {
      title: 'सार्वजनिक खरिद अनुगमन कार्यालय (PPMO) र खुला ठेक्का डेटा (OCDS) को भूमिका',
      question:
        'सार्वजनिक खरिद ऐन २०६३ बमोजिम खरिद अनुगमन कार्यालय (PPMO) को कार्यक्षेत्र व्याख्या गर्दै खुला ठेक्का डेटा मापदण्ड (OCDS) ले बोलपत्र मिलोमतो (Carteling) कसरी उजागर गर्दछ, स्पष्ट पार्नुहोस् ।',
      introduction:
        'तीनै तहका हजारौँ कार्यालयमा हुने सार्वजनिक खरिदलाई एकरूप र पारदर्शी बनाउन प्रधानमन्त्री कार्यालयअन्तर्गत PPMO ले नियामकीय नेतृत्व गर्दछ ।',
      sections: [
        [
          '१. PPMO का मुख्य कार्यहरू',
          'नमुना बोलपत्र कागजात निर्माण, विद्युतीय खरिद प्रणाली (e-GP) सञ्चालन, खरिद अनुगमन तथा दोषी निर्माण व्यवसायी/परामर्शदातालाई १–३ वर्ष कालोसूचीमा राख्ने ।',
        ],
        [
          '२. OCDS खुला डेटाबाट कार्टेल पहिचान',
          'कम्पनीका वास्तविक मालिक, एउटै बोलपत्र मात्र पर्ने ठेक्का, अनुमानित लागतसँगको मिलान र भेरिएसन वृद्धि मेसिन–पठनीय OCDS रूपमा सार्वजनिक गर्दा मिलोमतो तुरुन्त पत्ता लाग्दछ ।',
        ],
      ],
      conclusion:
        'ई–जीपी प्रणालीमा OCDS खुला डेटा र स्वचालित जोखिम सङ्केत जोड्दा ठेक्का सिन्डिकेट निस्तेज हुन्छ ।',
    },
    rubric: [
      ['Summarized PPMO e-GP operation, standard docs, audits, and blacklisting mandate.', 'PPMO को ई–जीपी, नमुना कागजात र कालोसूची अधिकार समेटिएको ।'],
      ['Explained OCDS machine-readable beneficial-owner and single-bid cartel detection.', 'OCDS खुला डेटाबाट वास्तविक मालिक र मिलोमतो पहिचान स्पष्ट पारिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2065',
    subject: 'Governance & Rule of Law',
    marks: 5,
    sourceTitle: 'Constitution Art. 20 & Legal Aid Framework',
    sourcePath: CONST_PDF,
    en: {
      title: 'Access to Justice & Free Legal Aid Reform for Indigent & Rural Citizens',
      question:
        'Under Article 20(10), indigent persons hold a constitutional right to free legal aid, yet high litigation fees and Kathmandu-centric lawyering alienate the poor. Evaluate Nepal’s Legal Aid Act 2054 system and propose accessible local reforms.',
      introduction:
        'Equal protection before law rings hollow if impoverished victims or wrongfully accused villagers cannot afford competent legal counsel.',
      sections: [
        [
          '1. Constitutional Promise vs Ground Gaps',
          'Fragmented stipends: District Legal Aid Committees (under Legal Aid Act 2054) and Court-appointed *Baitanik* lawyers suffer tiny fee caps, delayed reimbursements, zero defense during initial police interrogation, and weak outreach in remote districts.',
        ],
        [
          '2. Modernizing Community & Public-Defender Legal Aid',
          'Operationalize Integrated Legal Aid Policy 2076: create full-time Salaried Public Defenders stationed at police/court hubs from arrest onward, deploy university law-clinic paralegals inside municipal Judicial Committees, and simplify indigency self-certification.',
        ],
      ],
      conclusion:
        'Stationing full-time salaried Public Defenders alongside municipal paralegals makes Article 20(10) justice accessible regardless of wealth.',
    },
    ne: {
      title: 'असहायका लागि निःशुल्क कानुनी सहायता (धारा २०(१०)) र न्यायमा पहुँच सुधार',
      question:
        'संविधानको धारा २०(१०) ले असमर्थ पक्षलाई निःशुल्क कानुनी सहायताको हक दिए पनि महँगो वकालत र प्रक्रियागत जटिलताले गरिब नागरिक न्यायबाट वञ्चित छन् । कानुनी सहायता ऐन २०५४ को कमजोरी समीक्षा गर्दै सुधारका उपाय सुझउनुहोस् ।',
      introduction:
        'आर्थिक अभावका कारण कोही निर्दोष थुनामा नपरोस् र पीडितले न्याय नगुमाओस् भनी राज्यले निःशुल्क कानुनी सहायता सुनिश्चित गर्नुपर्दछ ।',
      sections: [
        [
          '१. विद्यमान कानुनी सहायताका कमजोरी',
          'जिल्ला कानुनी सहायता समिति र वैतनिक वकिलमा न्यून पारिश्रमिक, पक्राउकै चरणमा वकिल नपाइनु र दुर्गम गाउँमा जानकारी अभाव रहनु ।',
        ],
        [
          '२. न्याय पहुँच विस्तारका उपाय',
          'एकीकृत कानुनी सहायता नीति २०७६ अनुसार पूर्णकालीन तलबधारी सार्वजनिक प्रतिरक्षक (Public Defender), पक्राउबाटै सहायता र स्थानीय न्यायिक समितिमा पारालिगल डेस्क परिचालन गर्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'पक्राउकै क्षणदेखि पूर्णकालीन सार्वजनिक प्रतिरक्षक र स्थानीय पारालिगल सहयोगले गरिबको न्यायिक हक सुरक्षित गर्दछ ।',
    },
    rubric: [
      ['Identified low stipends, absence of arrest-stage counsel, and awareness gaps under Act 2054.', 'वैतनिक वकिल पारिश्रमिक कमी र पक्राउ चरणमा सहायता अभाव पहिचान गरिएको ।'],
      ['Proposed salaried Public Defenders from arrest and municipal Judicial Committee paralegals.', 'पूर्णकालीन सार्वजनिक प्रतिरक्षक र स्थानीय पारालिगल सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2066',
    subject: 'Civil Service & Digital HR',
    marks: 5,
    sourceTitle: 'Civil Service Act 2049 & PIS System',
    sourcePath: CS_PDF,
    en: {
      title: 'Modernizing Personnel Information System (PIS) & Objective Transfer Rules',
      question:
        'Arbitrary, opaque mid-term civil-servant transfers fuel political patronage and demoralize field offices. Explain how integrating the National Personnel Information System (PIS) with automated scoring enforces transparent transfer governance.',
      introduction:
        'Restoring predictability to postings—who serves in remote Karnali hubs versus Kathmandu ministries—is central to civil-service fairness.',
      sections: [
        [
          '1. Dysfunction of Discretionary Transfer Politics',
          'Frequent premature transfers (<1 year) violate Civil Service Rules 2050 tenure norms, reward politically connected staff with perpetual Kathmandu postings, and leave rural health/revenue desks empty.',
        ],
        [
          '2. Automated PIS-Driven Transfer Governance',
          'Score every officer transparently in PIS on remote-area service points (*Kha/Ga* district points), seniority, and verified family/medical grounds; publish annual pre-transfer priority lists digitally 30 days ahead and enforce hard automated locks against premature transfers.',
        ],
      ],
      conclusion:
        'Algorithmic, seniority-and-geography-scored PIS postings replace partisan phone calls with meritocratic predictability.',
    },
    ne: {
      title: 'कर्मचारी अभिलेख प्रणाली (PIS) को आधुनिकीकरण र पारदर्शी स्वचालित सरुवा नीति',
      question:
        'अपारदर्शी र समयावधि नपुगी गरिने सरुवाले कर्मचारीतन्त्रमा दलीय चाकडी बढाउनुका साथै दुर्गम कार्यालय रित्तिने गरेका छन् । राष्ट्रिय किताबखानाको PIS प्रणालीलाई स्वचालित अङ्कसँग जोडी सरुवा प्रणाली कसरी निष्पक्ष बनाउन सकिन्छ, स्पष्ट पार्नुहोस् ।',
      introduction:
        'दुर्गम र सुगम सेवाबीचको न्यायपूर्ण चक्रीय सरुवाले कर्मचारीको मनोबल र देशभर समान सेवा प्रवाह सुनिश्चित गर्दछ ।',
      sections: [
        [
          '१. तजबिजी सरुवा राजनीतिका विकृति',
          'नियमावली २०५० को २ वर्षे अवधि मिची छिटो सरुवा गर्नु, पहुँचवालाले सधैँ सहर रोज्नु र दुर्गममा दरबन्दी खाली रहनु ।',
        ],
        [
          '२. स्वचालित PIS आधारित सरुवा प्रणाली',
          'PIS मा दुर्गम क्षेत्र (क/ख/ग/घ) को सेवा अङ्क, ज्येष्ठता र प्रमाणित स्वास्थ्य/पारिवारिक आधारमा पारदर्शी रोस्टर बनाई ३० दिनअघि सम्भावित सूची प्रकाशित गर्ने र २ वर्षअघि सरुवा नहुने डिजिटल लक लगाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'भौगोलिक सेवा अङ्क र ज्येष्ठतामा आधारित स्वचालित PIS सरुवाले चाकडी प्रथा अन्त्य गर्दछ ।',
    },
    rubric: [
      ['Critiqued sub-1-year premature transfers and urban clustering bias.', 'समयावधि नपुगेका सरुवा र सुगम केन्द्रित प्रवृत्तिको आलोचना गरिएको ।'],
      ['Proposed PIS geography/seniority points, 30-day advance roster, and tenure lock.', 'PIS भौगोलिक अङ्क, अग्रिम सूची र २ वर्षे डिजिटल लक सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2067',
    subject: 'Good Governance & E-Petitions',
    marks: 5,
    sourceTitle: 'Good Governance Act 2064 & Hello Sarkar Framework',
    sourcePath: GG_PDF,
    en: {
      title: 'Upgrading Grievance Redressal (Hello Sarkar & Municipal Gunaso) Into Binding SLA Enforcement',
      question:
        'Evaluate Nepal’s centralized Hello Sarkar (1111) and municipal grievance mechanisms, analyzing why forwarding complaints without binding SLA resolution deadlines leads to citizen cynicism.',
      introduction:
        'Listening to citizens matters only when complaints produce visible corrective action rather than endless circular forwards.',
      sections: [
        [
          '1. Strengths & Weaknesses of Current Redressal Portals',
          'Accessible multi-channel intake (toll-free 1111, WhatsApp, portal) gathers rich real-time feedback—yet central desks often simply forward tickets to the very office accused of neglect without verifying actual resolution.',
        ],
        [
          '2. Shifting From Ticket Forwarding to Binding SLA Resolution',
          'Auto-escalate unresolved grievances to supervising Secretaries/CAOs after fixed 7/15-day SLAs, require photo/receipt proof plus caller confirmation before closing any ticket, and penalize repeat-offending desks via monthly OPMCM public scorecards.',
        ],
      ],
      conclusion:
        'Citizen-verified ticket closure and automatic SLA escalation convert Hello Sarkar from a suggestion box into real accountability.',
    },
    ne: {
      title: 'गुनासो सुनुवाइ प्रणाली (हेलो सरकार ११११ र स्थानीय गुनासो) मा बाध्यकारी SLA सुधार',
      question:
        'हेलो सरकार (११११) र स्थानीय तहका गुनासो सुनुवाइ संयन्त्रहरूको मूल्याङ्कन गर्दै गुनासो केवल तल्लो निकायमा फरवार्ड गर्ने प्रवृत्तिले घटाएको विश्वास सुधार्ने बाध्यकारी SLA उपायहरू प्रस्तुत गर्नुहोस् ।',
      introduction:
        'नागरिकको गुनासो दर्ता गर्नु मात्र पर्याप्त होइन; तोकिएको समयसीमाभित्र समाधान भई नागरिक सन्तुष्टि प्रमाणित हुनु नै सुशासन हो ।',
      sections: [
        [
          '१. विद्यमान प्रणालीको बलियो र कमजोर पक्ष',
          '११११ टोल–फ्री, सामाजिक सञ्जाल र पोर्टलबाट सहज दर्ता भए पनि पीडितकै आरोप लागेको कार्यालयमा पत्र पठाएर औपचारिकता पूरा गर्ने र वास्तविक फर्स्योट नजाँच्ने कमजोरी छ ।',
        ],
        [
          '२. बाध्यकारी SLA र प्रमाणीकरण सुधार',
          '७/१५ दिनमा समाधान नभए स्वतः माथिल्लो सचिव/CAO मा स्तरोन्नति (Auto-Escalation), पीडितको पुष्टि वा प्रमाणबिना फाइल बन्द गर्न नपाइने र मासिक कार्यालयगत अङ्क प्रकाशन लागू गर्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्वचालित समयसीमा उक्लिने व्यवस्था र नागरिक–प्रमाणित समाधानले गुनासो सुनुवाइलाई परिणाममुखी बनाउँछ ।',
    },
    rubric: [
      ['Identified complaint ping-pong/unverified ticket closure in Hello Sarkar.', 'केवल फरवार्ड गर्ने र पुष्टिबिना बन्द गर्ने कमजोरी पहिचान गरिएको ।'],
      ['Recommended 7/15-day auto-escalation, citizen closure confirmation, and OPMCM scorecards.', '७/१५ दिने स्वचालित उक्लिने सीमा र नागरिक पुष्टि सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2068',
    subject: 'Federalism & Resource Disputes',
    marks: 10,
    sourceTitle: 'Constitution Arts. 59–60, 250–251 & NNRFC Act 2074',
    sourcePath: FED_PDF,
    en: {
      title: 'Natural Resource Royalties & Inter-Jurisdictional Benefit-Sharing Under NNRFC',
      question:
        'Hydropower reservoirs, national parks, and mines span across municipal and provincial boundaries, sparking intense disputes over royalties and ecological burdens. Explain how the National Natural Resources and Fiscal Commission (NNRFC) allocates resource royalties and resolves inter-tier resource conflicts.',
      introduction:
        'Equitable sharing of hydropower, forestry, mountaineering, and mineral wealth between host communities and the wider federation prevents regional resentment.',
      sections: [
        [
          '1. Constitutional Mandate of NNRFC (Arts. 250–251)',
          'Statutory 50:25:25 royalty pool: Collects hydropower, forest, mineral, and mountaineering royalties federally, allocating 50% Federation, 25% concerned Province, and 25% concerned Local Governments—weighted by NNRFC criteria (geographic location, population, affected watershed area, and ecological impact).',
        ],
        [
          '2. Resolving Cross-Border Watershed & Burden Disputes',
          'Upstream–downstream equity: Upstream municipalities guarding catchment forests often bear land-use curbs while downstream municipalities hold powerhouse turbines; NNRFC should weight catchment/inundation area heavily alongside powerhouse footprint, mandate independent baseline data, and institutionalize Binding Watershed Mediation panels.',
        ],
      ],
      conclusion:
        'Transparent NNRFC weightings honoring upstream catchment conservation alongside project footprints sustain harmony over shared natural wealth.',
    },
    ne: {
      title: 'प्राकृतिक स्रोत रोयल्टी बाँडफाँट र अन्तर–तह विवाद समाधानमा वित्त आयोग (NNRFC)',
      question:
        'जलविद्युत् जलाशय, राष्ट्रिय निकुञ्ज र खानीहरू एकभन्दा बढी प्रदेश र पालिकामा फैलिँदा रोयल्टी र वातावरणीय भारमा विवाद देखिने गरेको छ । राष्ट्रिय प्राकृतिक स्रोत तथा वित्त आयोग (धारा २५०–२५१) को बाँडफाँट सूत्र र विवाद समाधान उपाय विश्लेषण गर्नुहोस् ।',
      introduction:
        'जलविद्युत्, वन, खानी र पर्वतारोहणबाट प्राप्त हुने रोयल्टीको न्यायोचित वितरणले सङ्घीय एकाइबीचको सहकार्य र स्थानीय स्वामित्व बलियो बनाउँछ ।',
      sections: [
        [
          '१. वित्त आयोगको रोयल्टी बाँडफाँट आधार (धारा २५०–२५१)',
          '५०:२५:२५ कोष: सङ्घीय सञ्चित कोषबाट ५०% सङ्घ, २५% प्रदेश र २५% प्रभावित स्थानीय तहमा भूगोल, जनसङ्ख्या, प्रभावित क्षेत्रफल र वातावरणीय असरका आधारमा वितरण गरिन्छ ।',
        ],
        [
          '२. माथिल्लो–तल्लो तटीय विवाद समाधान',
          'विद्युत् गृह रहने तल्लो पालिकाले मात्र होइन जलाधार संरक्षण र डुबान खेप्ने माथिल्लो तटीय पालिकाले समेत वैज्ञानिक भारका आधारमा न्यायपूर्ण हिस्सा पाउने सूत्र र साझा जलाधार संवाद संयन्त्र सुदृढ गर्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्रभावित जलाधार संरक्षण र परियोजना स्थल दुवैलाई न्याय गर्ने पारदर्शी NNRFC सूत्रले प्राकृतिक स्रोत द्वन्द्व अन्त्य गर्दछ ।',
    },
    rubric: [
      ['Cited Arts. 250–251 NNRFC 50:25:25 pool and ecological/area/population weightings.', 'धारा २५०–२५१, ५०:२५:२५ बाँडफाँट र क्षेत्रफल/असर सूचक उल्लेख गरिएको ।'],
      ['Addressed upstream catchment vs downstream powerhouse equity and mediation.', 'माथिल्लो जलाधार र तल्लो विद्युत् गृहबीचको न्यायोचित सन्तुलन सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2069',
    subject: 'Administrative Culture & Work Ethics',
    marks: 5,
    sourceTitle: 'Good Governance Act 2064 & Civil Service Act 2049',
    sourcePath: CS_PDF,
    en: {
      title: 'Transforming Bureaucratic Work Culture: From "Hakim" Patronage to Citizen-First Professionalism',
      question:
        'Feudal legacies of sycophancy (*Chakari*), file-sitting, and hierarchical arrogance (*Hakim-ism*) alienate Nepali citizens inside government offices. Diagnose cultural barriers to citizen-friendly administration and propose practical behavioral reforms.',
      introduction:
        'Laws and portals fail if officials treat citizens as subjects begging favors rather than sovereign taxpayers financing public salaries.',
      sections: [
        [
          '1. Cultural Pathologies in Traditional Offices',
          'Chakari & risk aversion: Promotions swayed by personal proximity reward upward flattery over frontline service; opaque terminology and unscheduled office breaks leave rural visitors waiting days.',
        ],
        [
          '2. Cultivating Citizen-First Professionalism',
          'Open-plan service halls with token counters replacing closed VIP chambers, mandatory empathetic communication modules in NASC/LDTA induction, peer 360-degree + citizen kiosk feedback ratings, and visible reward for fast, courteous problem-solvers.',
        ],
      ],
      conclusion:
        'Open counter designs paired with 360-degree citizen feedback dismantle feudal Hakim culture in favor of respectful public service.',
    },
    ne: {
      title: 'प्रशासनिक कार्यसंस्कृति रूपान्तरण: "हाकिम–तन्त्र" र चाकडीबाट नागरिक–केन्द्रित व्यावसायिकता',
      question:
        'चाकडी, फाइल अड्काउने र "हाकिमवाद" जस्ता सामन्ती कार्यसंस्कृतिले सरकारी कार्यालयमा नागरिकलाई पराइ महसुस गराएको छ । प्रशासनिक संस्कृतिको कमजोरी निदान गर्दै नागरिक–मैत्री व्यवहार निर्माणका व्यावहारिक उपाय सुझाउनुहोस् ।',
      introduction:
        'कानुन र सफ्टवेयर जति आधुनिक भए पनि कर्मचारीको व्यवहार करदाता नागरिकप्रति सम्मानजनक नहुँदासम्म सुशासनको अनुभूति हुँदैन ।',
      sections: [
        [
          '१. परम्परागत कार्यसंस्कृतिका रोगहरू',
          'चाकडी र निर्णय पन्छाउने प्रवृत्ति: माथिल्लो अधिकारी रिझाएर पदोन्नति पाइने सोच, बन्द कोठा संस्कृति र जटिल भाषाले सेवाग्राहीलाई सास्ती दिने गरेको छ ।',
        ],
        [
          '२. नागरिक–मैत्री संस्कृति निर्माणका उपाय',
          'बन्द कक्ष हटाई खुला डिजिटल टोकन सेवा हल, NASC तालिममा नागरिक संवेदनशीलता, ३६०–डिग्री सेवाग्राही मूल्याङ्कन र इमानदार छिटो काम गर्ने कर्मचारीको सार्वजनिक सम्मान ।',
        ],
      ],
      conclusion:
        'खुला सेवा कक्ष र सेवाग्राही–मूल्याङ्कित पुरस्कार प्रणालीले सामन्ती हाकिम संस्कृति अन्त्य गरी व्यावसायिक सेवाभाव स्थापित गर्दछ ।',
    },
    rubric: [
      ['Diagnosed Chakari, file-sitting, and hierarchical detachment accurately.', 'चाकडी, फाइल अड्काउने र हाकिमवाद पहिचान गरिएको ।'],
      ['Proposed open token halls, NASC empathy training, and 360-degree user ratings.', 'खुला सेवा हल, तालिम र सेवाग्राही मूल्याङ्कन सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2070',
    subject: 'Public Policy & Regulatory Impact',
    marks: 5,
    sourceTitle: 'Good Governance Act 2064 & Legislative Scrutiny',
    sourcePath: GG_PDF,
    en: {
      title: 'Post-Legislative Scrutiny (PLS): Auditing Whether Enacted Laws Actually Work',
      question:
        'Nepal passes dozens of Acts every decade yet rarely evaluates whether past statutes achieved intended outcomes or produced unintended harm. Explain Post-Legislative Scrutiny (PLS) and how Parliament and Law Ministry should institutionalize it.',
      introduction:
        'Passing an Act in the Gazette is merely the starting gun—many Nepalese statutes stall because Rules are delayed years or provisions prove unworkable locally.',
      sections: [
        [
          '1. Why Laws Fail After Gazette Publication',
          'Delayed subordinate Rules/Directives, missing budget appropriations, contradictory overlapping amendments, and lack of empirical field impact feedback.',
        ],
        [
          '2. Institutionalizing Post-Legislative Scrutiny (PLS)',
          'Require ministries to notify subordinate Rules within 120 days of Royal/Presidential assent, mandate a 3-to-5 year Post-Legislative Review tabled before the relevant Parliamentary Committee, and empower the Nepal Law Commission to consolidate obsolete overlapping clauses.',
        ],
      ],
      conclusion:
        'Systematic 120-day rule-making deadlines and 5-year Parliamentary PLS audits keep Nepal’s statute book lean, coherent, and effective.',
    },
    ne: {
      title: 'विधायिकापछिको परीक्षण (Post-Legislative Scrutiny): ऐन कार्यान्वयनको प्रभाव मूल्याङ्कन',
      question:
        'संसद्‌बाट दर्जनौँ ऐन पारित भए पनि ती ऐनले व्यवहारमा अपेक्षित नतिजा दिए–नदिएबारे समीक्षा हुने गरेको छैन । विधायिकापछिको परीक्षण (PLS) को अवधारणा व्याख्या गर्दै संसद् र कानुन मन्त्रालयले यसलाई कसरी संस्थागत गर्ने, स्पष्ट पार्नुहोस् ।',
      introduction:
        'राजपत्रमा ऐन छापिएपछि नियमावली वर्षौंसम्म नबन्दा वा अव्यावहारिक दफाका कारण धेरै नेपाली कानुन कागजमै निष्क्रिय रहने गरेका छन् ।',
      sections: [
        [
          '१. ऐन जारी भएपछि असफल हुनुका कारण',
          'नियमावली र कार्यविधि निर्माणमा वर्षौं ढिलाइ, बजेट स्रोत अभाव र कार्यान्वयन मूल्याङ्कनको शून्यता ।',
        ],
        [
          '२. PLS संस्थागत गर्ने उपाय',
          'ऐन प्रमाणीकरणको १२० दिनभित्र नियमावली अनिवार्य बनाउने, ३–५ वर्षपछि सम्बन्धित संसदीय समितिमा अनिवार्य प्रभाव समीक्षा पेस गर्ने र कानुन आयोगमार्फत दोहोरिएका पुराना ऐन खारेज/एकीकृत गर्ने ।',
        ],
      ],
      conclusion:
        'समयबद्ध नियमावली निर्माण र ५–वर्षे संसदीय प्रभाव परीक्षणले नेपालको कानुनी प्रणालीलाई जीवन्त र नतिजामुखी बनाउँछ ।',
    },
    rubric: [
      ['Identified post-enactment Rule delays and missing feedback loops.', 'ऐनपछिको नियमावली ढिलाइ र मूल्याङ्कन अभाव पहिचान गरिएको ।'],
      ['Proposed 120-day Rule deadline, 3–5 yr committee PLS review, and Law Commission consolidation.', '१२० दिने नियमावली सीमा र ३–५ वर्षे PLS समीक्षा सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2071',
    subject: 'Subnational Elections & Representation',
    marks: 5,
    sourceTitle: 'Constitution Arts. 84, 176, 215–216 & Local Election Act 2073',
    sourcePath: CONST_PDF,
    en: {
      title: 'Gender & Dalit Representation at the Local Level: Gains & Leadership Gaps',
      question:
        'The Local Level Election Act 2073 mandated two women ward members (including one Dalit woman) and one woman among Mayor/Deputy-Mayor nominees, placing 14,000+ women into office. Assess structural barriers keeping women out of top Mayoral executive seats.',
      introduction:
        'Nepal achieved a historic breakthrough in local female representation after 2017, yet numerical presence inside assemblies has not yet translated equally into Mayoral executive power.',
      sections: [
        [
          '1. Structural Breakthrough vs Executive Coalition Loophole',
          'Guaranteed seats: Mandatory two women (one Dalit) per Ward brought marginalized voices into 6,743 wards; however, when parties forged multi-party electoral alliances, male candidates monopolized both Mayor and Deputy Mayor tickets by invoking the single-party loophole.',
        ],
        [
          '2. Deepening Substantive Female Executive Leadership',
          'Close the coalition-ticket loophole requiring >=50% female Mayoral/Chair nominations even in alliances, mentor newly elected Dalit women members in budgeting and SuTRA oversight, and enforce zero-tolerance against proxy male-relative interference.',
        ],
      ],
      conclusion:
        'Closing alliance nomination loopholes alongside budget-literacy mentoring converts numeric ward representation into empowered executive leadership.',
    },
    ne: {
      title: 'स्थानीय तहमा महिला तथा दलित प्रतिनिधित्व: संवैधानिक उपलब्धि र नेतृत्व अन्तर',
      question:
        'स्थानीय तह निर्वाचन ऐन २०७३ ले वडामा दुई महिला (एक दलित महिला अनिवार्य) र प्रमुख/उपप्रमुखमध्ये एक महिलाको व्यवस्था गरी १४ हजारभन्दा बढी महिलालाई नेतृत्वमा ल्यायो । तर प्रमुख/अध्यक्ष पदमा महिला पहुँच कमजोर रहनुका कारण र सुधार विश्लेषण गर्नुहोस् ।',
      introduction:
        'वडा तहमा महिला तथा दलित महिलाको सुनिश्चित प्रतिनिधित्व नेपालको समावेशी लोकतन्त्रको ऐतिहासिक उपलब्धि हो, तर कार्यकारी प्रमुखमा अझै असमानता छ ।',
      sections: [
        [
          '१. उपलब्धि र चुनावी गठबन्धनको छिद्र',
          'प्रत्येक वडामा दलित महिला अनिवार्य हुनु क्रान्तिकारी छ; तर दलीय गठबन्धन हुँदा फरक दलले प्रमुख र उपप्रमुख दुवै पुरुष उठाउने कानुनी छिद्रले महिला कार्यकारी नेतृत्व घटायो ।',
        ],
        [
          '२. सार्थक नेतृत्व विस्तारका उपाय',
          'गठबन्धन हुँदासमेत कम्तीमा एक प्रमुख पदमा महिला अनिवार्य गर्ने, नवनिर्वाचित दलित महिला सदस्यलाई बजेट र सूत्र तालिम दिने तथा श्रीमान्/नातेदारको छाया हस्तक्षेप रोक्ने ।',
        ],
      ],
      conclusion:
        'गठबन्धन उम्मेदवारी छिद्र बन्द गरी बजेट क्षमता विकासमा लगानी गर्नाले स्थानीय महिला नेतृत्व निर्णायक बन्दछ ।',
    },
    rubric: [
      ['Credited 14,000+ women/Dalit Ward seats while diagnosing the alliance male-only ticket loophole.', 'वडा दलित महिला उपलब्धि र गठबन्धन उम्मेदवारी छिद्र पहिचान गरिएको ।'],
      ['Proposed alliance parity rules, budget/SuTRA mentoring, and anti-proxy-husband safeguards.', 'गठबन्धन महिला अनिवार्यता र बजेट/क्षमता तालिम सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2072',
    subject: 'Governance & Cooperative Accountability',
    marks: 5,
    sourceTitle: 'Constitution Art. 50(3) & Cooperative Governance Framework',
    sourcePath: CONST_PDF,
    en: {
      title: 'Constitutional Three-Pillar Economy: Balancing Public, Private & Cooperative Roles',
      question:
        'Article 50(3) commits Nepal to economic development through participation of the Public, Private, and Cooperative sectors. Clarify the distinct governance boundary of each pillar and explain why blurring roles creates market distortion.',
      introduction:
        'Constitutional pluralism encourages complementary partnerships across state, private enterprise, and community mutuals—yet blurred boundaries breed cronyism and shadow-banking risk.',
      sections: [
        [
          '1. Optimal Role Division Across Three Pillars',
          'Public Sector (Steerer & Regulator): Invests in public goods (grids, highways, schools, R&D), guards competition, and protects social equity.',
          'Private Sector (Growth & Innovation Engine) vs Cooperative Sector (Community Mutualism): Private firms drive scalable industry, exports, and risk capital; Cooperatives pool small rural producers, dairy/agri-marketing, and grassroots thrift—not speculative urban real estate.',
        ],
        [
          '2. Consequences of Role Blurring',
          'When state enterprises crowd out private airlines/factories inefficiently, or cooperatives operate like unregulated commercial banks, fiscal bailouts and depositor crises follow—demanding strict regulatory ring-fencing.',
        ],
      ],
      conclusion:
        'Respecting each pillar’s comparative domain under impartial regulation turns constitutional pluralism into balanced prosperity.',
    },
    ne: {
      title: 'तीन खम्बे अर्थनीति (सार्वजनिक, निजी र सहकारी): स्पष्ट कार्यसीमा र नियामकीय सन्तुलन',
      question:
        'संविधानको धारा ५०(३) ले अङ्गीकार गरेको सार्वजनिक, निजी र सहकारी तीन खम्बे अर्थनीतिको प्रत्येक खम्बाको स्पष्ट कार्यक्षेत्र परिभाषित गर्दै भूमिका मिसिँदा उत्पन्न हुने आर्थिक विकृति विश्लेषण गर्नुहोस् ।',
      introduction:
        'संवैधानिक तीन खम्बे मोडलले राज्य, बजार र समुदायको पूरक शक्ति परिचालन गर्ने लक्ष्य राखे पनि कार्यसीमा नाघिँदा संस्थान घाटा र सहकारी सङ्कट देखिएको छ ।',
      sections: [
        [
          '१. तीनै खम्बाको उपयुक्त कार्यक्षेत्र',
          'सार्वजनिक क्षेत्र: पूर्वाधार, नियमन र सामाजिक न्याय; निजी क्षेत्र: प्रतिस्पर्धी उद्योग, निर्यात र नवप्रवर्तन; सहकारी क्षेत्र: साना किसानको सामूहिक उत्पादन, प्रशोधन र सदस्य–केन्द्रित बचत ।',
        ],
        [
          '२. भूमिका मिसिँदाका जोखिम र सन्तुलन',
          'सहकारी अनियन्त्रित वाणिज्य बैङ्कजस्तो बन्दा बचतकर्ता डुब्ने र राज्य व्यावसायिक व्यापारमा अल्झिँदा घाटा बढ्ने भएकाले कडा नियामकीय सीमा आवश्यक छ ।',
        ],
      ],
      conclusion:
        'हरेक खम्बालाई आ–आफ्नो तुलनात्मक सबल क्षेत्रमा कडा नियमनसहित परिचालन गर्नाले तीन खम्बे अर्थनीति सफल हुन्छ ।',
    },
    rubric: [
      ['Defined distinct roles for Public (public goods/regulator), Private (enterprise/exports), and Cooperative (mutual production).', 'सार्वजनिक, निजी र सहकारी खम्बाको स्पष्ट कार्यक्षेत्र छुट्याइएको ।'],
      ['Analyzed shadow-banking cooperative failures and SOE crowding-out when roles blur.', 'भूमिका मिसिँदा हुने सहकारी सङ्कट र संस्थान घाटा विश्लेषण गरिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2073',
    subject: 'Governance & Digital Integrity',
    marks: 5,
    sourceTitle: 'Privacy Act 2075 & Digital Governance',
    sourcePath: GG_PDF,
    en: {
      title: 'Data Governance & Citizen Privacy Protection in Nepal’s Biometric NID Rollout',
      question:
        'As Nepal mandates biometric National IDs (NID) across banking, SIM cards, passports, and social security, evaluate privacy and cybersecurity risks under the Individual Privacy Act 2075 and propose data-protection safeguards.',
      introduction:
        'Centralizing fingerprints, iris scans, and civil records of 30 million citizens brings huge efficiency—but turns one central database breach into irreversible identity harm.',
      sections: [
        [
          '1. Privacy & Exclusion Risks in Biometric Centralization',
          'Function creep & breach permanence: Unlike passwords, stolen fingerprints cannot be reset; linking every private/public transaction to one raw NID creates profiling risks and excludes elderly/manual laborers whose worn fingerprints fail scanners.',
        ],
        [
          '2. Modern Data-Protection Safeguards',
          'Enact an independent Data Protection Authority (completing Privacy Act 2075 enforcement), issue tokenized Virtual IDs instead of exposing raw NID numbers everywhere, store biometrics hashed/salted in HSM-secured sovereign GIDC vaults, and mandate non-biometric OTP/offline fallback options.',
        ],
      ],
      conclusion:
        'Virtual ID tokenization, an independent Data Protection Authority, and fallback access keep NID convenient without sacrificing citizen privacy.',
    },
    ne: {
      title: 'राष्ट्रिय परिचयपत्र (NID) र नागरिक डेटा गोपनीयता संरक्षण (गोपनीयता ऐन २०७५)',
      question:
        'बैङ्क, सिम कार्ड, राहदानी र सामाजिक सुरक्षामा बायोमेट्रिक राष्ट्रिय परिचयपत्र अनिवार्य गरिँदै जाँदा व्यक्तिगत गोपनीयता ऐन २०७५ को आलोकमा डेटा सुरक्षा जोखिम र प्राविधिक/कानुनी संरक्षण उपायहरू विश्लेषण गर्नुहोस् ।',
      introduction:
        'करोडौँ नागरिकको औँठाछाप र आँखाको स्क्यान एउटै प्रणालीमा रहँदा सेवा छरितो भए पनि डेटा चुहावट र बहिष्करणको जोखिम उच्च हुन्छ ।',
      sections: [
        [
          '१. बायोमेट्रिक केन्द्रीकरणका जोखिम',
          'पासवर्डझैँ औँठाछाप फेर्न नमिल्नु, प्रत्येक सेवामा वास्तविक NID नम्बर खुल्दा प्रोफाइलिङ खतरा र श्रमजीवी/ज्येष्ठ नागरिकको औँठाछाप नमिल्दा सेवा रोकिनु ।',
        ],
        [
          '२. आधुनिक डेटा संरक्षण उपाय',
          'स्वतन्त्र डेटा संरक्षण प्राधिकरण गठन, वास्तविक नम्बरको सट्टा भर्चुअल टोकन ID प्रयोग, HSM इन्क्रिप्टेड स्वदेशी भण्डारण र औँठाछाप नचलेमा वैकल्पिक OTP/प्रमाणीकरण सुनिश्चित गर्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'भर्चुअल टोकन ID र स्वतन्त्र डेटा संरक्षण प्राधिकरणले डिजिटल सुविधा र नागरिक गोपनीयता सँगसँगै जोगाउँछन् ।',
    },
    rubric: [
      ['Identified biometric permanence, profiling/function creep, and manual-worker exclusion risks.', 'औँठाछाप नफेरिने जोखिम, प्रोफाइलिङ र बहिष्करण समस्या पहिचान गरिएको ।'],
      ['Proposed independent Data Protection Authority, Virtual ID tokenization, HSM encryption, and fallbacks.', 'डेटा संरक्षण प्राधिकरण, भर्चुअल टोकन ID र वैकल्पिक प्रमाणीकरण सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2074',
    subject: 'Administrative Law & Quasi-Judicial Powers',
    marks: 10,
    sourceTitle: 'Local Administration Act 2028, LGOA Sec. 47 & Administrative Law',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Quasi-Judicial Authorities in Nepal (CDOs, Tax/Forest Officers & Judicial Committees): Due-Process Reforms',
      question:
        'Numerous executive officials—Chief District Officers, Land Revenue Chiefs, Tax Officers, Forest Officers, and Municipal Judicial Committees—exercise quasi-judicial adjudication alongside administrative duties. Examine constitutional tensions around judicial separation (Art. 126) and propose due-process reforms.',
      introduction:
        'Vesting executive officials with summary fine and detention powers offers local speed, yet risks violating separation of powers when the prosecutor and judge sit in one chair.',
      sections: [
        [
          '1. Scope & Constitutional Tension of Quasi-Judicial Bodies',
          'Examples: CDOs hear arms/black-marketing/public-offense cases; Forest/Park Wardens try wildlife offenses; Malpot decides partition/name corrections; Local Judicial Committees (Art. 217/LGOA Sec. 47) adjudicate boundary/wage/alimony disputes.',
          'Due-process tension: Mixing executive policing/revenue targets with adjudication violates *Nemo Judex* neutrality and lacks trained legal reasoning.',
        ],
        [
          '2. Harmonizing Accessibility With Fair-Trial Safeguards',
          'Transfer imprisonment-carrying criminal trials progressively to District Courts (retaining only summary regulatory fines with executive officers), assign qualified Law Officers to every Judicial Committee and CDO bench, and guarantee mandatory reasoned speaking orders appealable to District/High Courts.',
        ],
      ],
      conclusion:
        'Stripping custodial sentencing from executive officers while equipping local Judicial Committees with legal officers reconciles speed with constitutional justice.',
    },
    ne: {
      title: 'प्रशासनमा अर्धन्यायिक निकाय (प्रजिअ, वन/मालपोत र न्यायिक समिति): शक्ति पृथकीकरण र सुधार',
      question:
        'प्रमुख जिल्ला अधिकारी, वन, मालपोत, कर अधिकृत र स्थानीय न्यायिक समितिहरूले प्रशासनिक कामसँगै अर्धन्यायिक मुद्दा हेर्दछन् । संविधानको धारा १२६ को शक्ति पृथकीकरणसँगको सन्तुलन विश्लेषण गर्दै स्वच्छ सुनुवाइ सुधारका उपाय प्रस्तुत गर्नुहोस् ।',
      introduction:
        'अर्धन्यायिक निकायले छिटो स्थानीय न्याय दिए पनि अभियोजनकर्ता र न्यायाधीश एउटै कार्यकारी अधिकारी हुँदा निष्पक्षतामाथि प्रश्न उठ्दछ ।',
      sections: [
        [
          '१. अर्धन्यायिक अधिकार र संवैधानिक तनाव',
          'प्रजिअ (कालोबजार/सार्वजनिक शान्ति), वन/वार्डेन (वन्यजन्तु मुद्दा), मालपोत र स्थानीय न्यायिक समिति (दफा ४७ विवाद) सँग न्यायिक अधिकार छ; तर राजस्व वा शान्ति सुरक्षा लक्ष्य राख्ने अधिकारी नै न्यायाधीश बन्दा प्राकृतिक न्याय कमजोर हुन्छ ।',
        ],
        [
          '२. स्वच्छ सुनुवाइ र संरचनागत सुधार',
          'कैद सजाय हुने फौजदारी मुद्दा क्रमशः नियमित जिल्ला अदालतमा सार्ने, प्रत्येक न्यायिक समिति र जिप्रकामा कानुन अधिकृत खटाउने र कारणयुक्त लिखित फैसला तथा सहज पुनरावेदन सुनिश्चित गर्ने ।',
        ],
      ],
      conclusion:
        'कैद सजाय नियमित अदालतमा सीमित गरी स्थानीय न्यायिक समितिमा कानुनी जनशक्ति थप्दा छरितो र निष्पक्ष न्याय मिल्दछ ।',
    },
    rubric: [
      ['Listed CDO, Forest, Malpot, Tax, and Art. 217 Judicial Committee powers and separation-of-powers conflict.', 'प्रजिअ, वन, मालपोत र न्यायिक समितिका अर्धन्यायिक अधिकार र शक्ति पृथकीकरण तनाव समेटिएको ।'],
      ['Recommended moving jail-term offenses to Courts, stationing Law Officers, and reasoned appeals.', 'कैद मुद्दा अदालत सार्ने, कानुन अधिकृत राख्ने र लिखित कारणयुक्त आदेश सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2075',
    subject: 'Public Administration & Project Governance',
    marks: 5,
    sourceTitle: 'PSC Section Officer Governance Syllabus',
    sourcePath: '/materials/psc-section-officer-syllabus.pdf',
    en: {
      title: 'Overcoming "Silo Mentality" Across Ministries Through Whole-of-Government Coordination',
      question:
        'Road departments blacktop highways days before drinking-water utilities dig them up again, and ministries guard isolated budgets defensively. Diagnose institutional "silo mentality" in Nepal and explain how Whole-of-Government (WoG) mechanisms cure fragmentation.',
      introduction:
        'Wicked public challenges—air pollution, highway safety, digital ID, nutrition—cut across ministerial jurisdictions, failing whenever each agency optimizes narrowly for its own ledger.',
      sections: [
        [
          '1. Causes of Ministerial Silos',
          'Line-item vertical budgeting, separate ministry KPIs, personal turf prestige over donor projects, and missing shared GIS spatial utility mapping cause repeated duplicate road-digging and fragmented portals.',
        ],
        [
          '2. Whole-of-Government (WoG) Coordination Tools',
          'Mandate shared GIS Underground Utility Corridors before urban road paving, pool joint inter-ministerial budgets for cross-cutting targets (nutrition/climate/urban mobility), tie Secretary performance contracts to joint outcomes, and empower OPMCM’s Delivery Unit.',
        ],
      ],
      conclusion:
        'Shared GIS planning, pooled cross-ministry budgets, and joint Secretary KPIs replace costly bureaucratic silos with seamless execution.',
    },
    ne: {
      title: 'मन्त्रालयगत विभाजन ("Silo Mentality") अन्त्य र समग्र–सरकार (Whole-of-Government) समन्वय',
      question:
        'सडक कालोपत्रे भएको भोलिपल्टै खानेपानी वा विद्युत्‌ले बाटो खन्ने र मन्त्रालयहरूले छुट्टाछुट्टै पोर्टल चलाउने "साइलो मानसिकता" का कारण विश्लेषण गर्दै समग्र–सरकार (WoG) समन्वयका उपाय प्रस्तुत गर्नुहोस् ।',
      introduction:
        'सहरी पूर्वाधार, पोषण, विपद् र डिजिटल सेवाजस्ता बहु–क्षेत्रीय कार्य एकल मन्त्रालयबाट पूरा नहुने हुँदा अन्तर–निकाय समन्वय अनिवार्य हुन्छ ।',
      sections: [
        [
          '१. साइलो मानसिकताका कारण',
          'मन्त्रालयगत छुट्टै बजेट र सूचक, दातृ परियोजनामा व्यक्तिगत अधिकारको मोह र साझा भूमिगत युटिलिटी जीआईएस नक्सा नहुनु ।',
        ],
        [
          '२. समग्र–सरकार (WoG) समन्वयका उपाय',
          'सहरी सडकमा साझा GIS भूमिगत युटिलिटी करिडोर, बहु–मन्त्रालय संयुक्त बजेट, सचिवहरूको कार्यसम्पादन करारमा साझा नतिजा सूचक र प्रधानमन्त्री कार्यालयको डेलिभरी युनिट सक्रिय पार्ने ।',
        ],
      ],
      conclusion:
        'साझा GIS पूर्वाधार योजना र संयुक्त नतिजा उत्तरदायित्वले दोहोरो खर्च र प्रशासनिक अलमल समाप्त गर्दछ ।',
    },
    rubric: [
      ['Diagnosed vertical budgeting, turf KPIs, and missing shared GIS utility mapping.', 'एक्लाएक्लै बजेट/सूचक र साझा GIS अभाव पहिचान गरिएको ।'],
      ['Proposed shared GIS utility corridors, pooled cross-ministry budgets, and joint Secretary KPIs.', 'साझा GIS युटिलिटी नक्सा, संयुक्त बजेट र साझा सचिव सूचक सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2076',
    subject: 'Constitutional Governance & Commissions',
    marks: 5,
    sourceTitle: 'Constitution Arts. 245–247 (Election Commission)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Strengthening the Election Commission’s Autonomy, Voter Roll Accuracy & Code Enforcement',
      question:
        'Assess the constitutional mandate and operational challenges of Nepal’s Election Commission (Arts. 245–247), focusing on fixing poll-date discretion by executives, updating biometric voter rolls, and enforcing the Election Code of Conduct.',
      introduction:
        'Credible periodic elections anchor democratic legitimacy; Nepal’s Election Commission has managed complex federal polls smoothly yet faces recurring friction over date-setting and code enforcement.',
      sections: [
        [
          '1. Mandate & Current Operational Friction',
          'Under Art. 246, the EC conducts, supervises, and controls federal, provincial, and local elections—yet relies on Cabinet date announcements, suffers high invalid ballot rates (>5–10% on complex multi-box sheets), and struggles to penalize powerful sitting ministers breaching the Code of Conduct.',
        ],
        [
          '2. Institutional Autonomy Reforms',
          'Enact fixed statutory election calendars empowered by the EC directly, sync NID/VERSP-MIS continuously for error-free voter rolls (turning 18 automatically), expand civic voter education to slash invalid votes, and give EC swift administrative fining teeth.',
        ],
      ],
      conclusion:
        'Statutory fixed election schedules, NID-synced rolls, and real code penalties insulate electoral integrity from incumbent advantage.',
    },
    ne: {
      title: 'निर्वाचन आयोगको स्वायत्तता (धारा २४५–२४७), मतदाता नामावली शुद्धता र आचारसंहिता पालना',
      question:
        'संविधानको धारा २४५–२४७ बमोजिम निर्वाचन आयोगको कार्यक्षेत्र र चुनौती मूल्याङ्कन गर्दै आवधिक निर्वाचन मिति तोक्ने अधिकार, बायोमेट्रिक मतदाता नामावली अद्यावधिक र आचारसंहिता कार्यान्वयन सुधार्ने उपाय प्रस्तुत गर्नुहोस् ।',
      introduction:
        'स्वच्छ, निष्पक्ष र आवधिक निर्वाचन लोकतन्त्रको प्राण भएकाले निर्वाचन आयोगलाई कार्यपालिकीय प्रभावबाट पूर्ण स्वायत्त बनाउनु आवश्यक छ ।',
      sections: [
        [
          '१. कार्यक्षेत्र र विद्यमान चुनौती',
          'आयोगले तीनै तहको निर्वाचन गराए पनि मिति घोषणामा सरकारमा निर्भर रहनुपर्ने, जटिल मतपत्रले बदर मत उच्च (>५–१०%) हुने र सत्तापक्षबाट हुने आचारसंहिता उल्लङ्घनमा कडा कारबाही कमजोर देखिएको छ ।',
        ],
        [
          '२. स्वायत्तता र सुधारका उपाय',
          'कानुनमै निश्चित आवधिक निर्वाचन तालिका तोक्ने, राष्ट्रिय परिचयपत्र/घटना दर्तासँग नामावली स्वतः जोड्ने, मतदाता शिक्षा बढाउने र आचारसंहिता उल्लङ्घनमा छिटो आर्थिक जरिवाना तथा उम्मेदवारी रद्द अधिकार प्रभावकारी बनाउने ।',
        ],
      ],
      conclusion:
        'कानुनद्वारा निश्चित निर्वाचन मिति, अद्यावधिक डिजिटल नामावली र कडा आचारसंहिता कारबाहीले निर्वाचनको निष्पक्षता उकास्दछ ।',
    },
    rubric: [
      ['Identified Cabinet date dependency, high invalid ballots, and weak incumbent code penalties.', 'मिति तोक्ने सरकारी निर्भरता, बदर मत र आचारसंहिता कारबाही कमजोरी समेटिएको ।'],
      ['Proposed fixed statutory calendars, NID-linked auto-rolls, voter education, and EC fines.', 'निश्चित निर्वाचन पात्रो, NID आबद्धता र कडा जरिवाना सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2077',
    subject: 'Civic Governance & Local Justice',
    marks: 5,
    sourceTitle: 'Local Government Operation Act 2074 (Sec. 47) & Mediation Act 2068',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Mediation vs Adjudication in Municipal Judicial Committees (LGOA Sec. 47)',
      question:
        'Distinguish the two categories of disputes handled by Municipal Judicial Committees under Section 47(1) (adjudication) and Section 47(2) (mediation) of LGOA 2074, and evaluate how Ward Mediation Centers prevent village disputes from turning into expensive District Court litigation.',
      introduction:
        'Under Article 217 and LGOA Section 47, Nepal institutionalized community-level restorative justice led by Deputy Mayors/Vice-Chairs inside every municipality.',
      sections: [
        [
          '1. Section 47(1) Decision vs Section 47(2) Mandatory Mediation',
          'Sec. 47(1) (13 adjudicable matters): Boundary/irrigation disputes, unpaid wages, damage to crops, senior-citizen neglect, and minor pasture/water conflicts—decided directly (appealable to District Court within 35 days).',
          'Sec. 47(2) (11 mediation-only matters): Land-title encroachment, minor domestic assault/defamation, divorce-related property reconciliation, and neighborhood disputes—resolved strictly via trained community mediators without coercive judgment.',
        ],
        [
          '2. Strengthening Grassroots ADR Impact',
          'Maintain neutral certified Ward Mediation panels free of political bias, appoint full-time Legal Facilitators per municipality, and enforce simple 90-day resolution timelines.',
        ],
      ],
      conclusion:
        'Well-trained neutral Ward mediators and municipal Legal Facilitators deliver fast, affordable, relationship-preserving local justice.',
    },
    ne: {
      title: 'स्थानीय न्यायिक समितिमा निर्णय र मेलमिलाप क्षेत्राधिकार (दफा ४७(१) र ४७(२))',
      question:
        'स्थानीय सरकार सञ्चालन ऐन २०७४ को दफा ४७(१) (निर्णय गर्ने) र दफा ४७(२) (मेलमिलाप गराउने) विवादबीचको भिन्नता स्पष्ट पार्दै वडा मेलमिलाप केन्द्रले कसरी गाउँका झगडालाई खर्चिलो अदालती मुद्दा बन्नबाट जोगाउँछन्, विश्लेषण गर्नुहोस् ।',
      introduction:
        'धारा २१७ र दफा ४७ ले उपप्रमुख/उपाध्यक्षको नेतृत्वमा गाउँ–नगरमै छिटो, सस्तो र सम्बन्ध नबिग्रने स्थानीय न्याय प्रणाली स्थापना गरेको छ ।',
      sections: [
        [
          '१. दफा ४७(१) र ४७(२) को कार्यक्षेत्र भेद',
          'दफा ४७(१) (१३ विषय—निरूपण): साँध–सँधियार, कुलो/पानी, ज्याला, बालीनाली नोक्सानी र ज्येष्ठ नागरिक पालनपोषणजस्ता विवादमा समितिले निर्णय गर्दछ (३५ दिनभित्र जिल्ला अदालतमा पुनरावेदन लाग्ने) ।',
          'दफा ४७(२) (११ विषय—मेलमिलाप मात्र): जग्गा मिचाहा, सामान्य कुटपिट, गालीबेइज्जती आदिमा तालिमप्राप्त मेलमिलापकर्ताबाट मात्र सहमति गराइन्छ ।',
        ],
        [
          '२. सामुदायिक मेलमिलाप सुदृढीकरण',
          'दलीय पूर्वाग्रहमुक्त प्रमाणित वडा मेलमिलापकर्ता रोस्टर, प्रत्येक पालिकामा कानुनी सहजकर्ता नियुक्ति र ९० दिने फस्र्योट समयसीमा पालना आवश्यक छ ।',
        ],
      ],
      conclusion:
        'तटस्थ सामुदायिक मेलमिलापकर्ता र कानुनी सहजकर्ताले स्थानीय न्यायिक समितिलाई भरपर्दो सामाजिक सद्भाव केन्द्र बनाउँछन् ।',
    },
    rubric: [
      ['Accurately separated Sec. 47(1) 13 adjudicable vs Sec. 47(2) 11 mediation-only disputes + 35-day appeal.', 'दफा ४७(१) र ४७(२) का विवाद तथा ३५ दिने पुनरावेदन सही छुट्याइएको ।'],
      ['Highlighted neutral Ward mediators, Legal Facilitators, and relationship preservation.', 'तटस्थ वडा मेलमिलापकर्ता र कानुनी सहजकर्ता सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2078',
    subject: 'Governance & Social Inclusion',
    marks: 5,
    sourceTitle: 'Constitution Art. 42 & Inclusive Public Governance',
    sourcePath: CONST_PDF,
    en: {
      title: 'Operationalizing "Proportional Inclusion" (Art. 42) Beyond Numerical Quotas',
      question:
        'Article 42 guarantees socially backward groups—women, Dalits, Indigenous Nationalities, Madhesis, Tharus, Muslims, minorities, persons with disabilities, sexual/gender minorities, and backward regions—the right to participation based on proportional inclusion. How should public governance translate numeric entry into genuine voice and decision-making influence?',
      introduction:
        'Opening recruitment gates through reserved seats is the vital first step; true inclusive governance requires career mentoring and accessible institutions afterward.',
      sections: [
        [
          '1. Limits of Entry-Only Token Inclusion',
          'Many reserved entrants cluster in junior clerical/assistant posts while top Secretary/policy tables remain homogenous, and physical offices/websites remain inaccessible to persons with disabilities.',
        ],
        [
          '2. From Entry Quotas to Substantive Voice',
          'Pair Art. 42 quotas with mid-career NASC leadership fellowships for underrepresented officers, mandatory sign-language/screen-reader accessibility across government offices, disaggregated service-outcome audits, and zero-tolerance against subtle workplace caste/gender bias.',
        ],
      ],
      conclusion:
        'Leadership mentoring, workplace accessibility, and inclusive policy design turn proportional entry into equitable public power.',
    },
    ne: {
      title: 'समानुपातिक समावेशी सिद्धान्त (धारा ४२) को सार्थक कार्यान्वयन: सङ्ख्याबाट निर्णय क्षमतासम्म',
      question:
        'संविधानको धारा ४२ ले महिला, दलित, आदिवासी जनजाति, मधेसी, थारू, मुस्लिम, अपाङ्गता भएका व्यक्ति, लैङ्गिक/यौनिक अल्पसङ्ख्यक र पिछडिएको क्षेत्रलाई समानुपातिक समावेशी सहभागिताको हक दिएको छ । प्रवेश कोटाभन्दा माथि उठी निर्णय तहमा अर्थपूर्ण पहुँच कसरी सुनिश्चित गर्ने, स्पष्ट पार्नुहोस् ।',
      introduction:
        'आरक्षणबाट तल्लो तहमा प्रवेश बढे पनि नीति निर्माण र उच्च नेतृत्वमा विविधता तथा कार्यस्थल पहुँचयोग्यता अझै अधुरो छ ।',
      sections: [
        [
          '१. प्रवेश–मात्र समावेशीकरणको सीमा',
          'आरक्षित कर्मचारी सहायक तहमा थुप्रिनु, उच्च सचिव तहमा सीमित विविधता देखिनु र कार्यालय/वेबसाइट अपाङ्गमैत्री नहुनु ।',
        ],
        [
          '२. सार्थक र निर्णायक समावेशिताका उपाय',
          'पिछडिएका वर्गका अधिकृतलाई मध्य–वृत्ति नेतृत्व तालिम/छात्रवृत्ति, सरकारी भवन र पोर्टलमा अनिवार्य अपाङ्गता पहुँच (साङ्केतिक/स्क्रीन रिडर) तथा कार्यस्थलमा सूक्ष्म जातीय/लैङ्गिक विभेदविरुद्ध शून्य सहनशीलता लागू गर्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'नेतृत्व विकास, भौतिक/डिजिटल पहुँच र सम्मानजनक कार्यवातावरणले धारा ४२ को समानुपातिक समावेशितालाई सार्थक बनाउँछ ।',
    },
    rubric: [
      ['Cited Art. 42 protected groups and senior leadership/accessibility gaps.', 'धारा ४२ का समूह र उच्च नेतृत्व/पहुँचयोग्यता अन्तर पहिचान गरिएको ।'],
      ['Proposed mid-career leadership fellowships, disability accessibility, and anti-bias norms.', 'नेतृत्व छात्रवृत्ति, अपाङ्गमैत्री पहुँच र कार्यस्थल सम्मान सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2079',
    subject: 'Governance & Crisis Readiness',
    marks: 5,
    sourceTitle: 'DRRM Act 2074 & NDRRMA Mandate',
    sourcePath: GG_PDF,
    en: {
      title: 'Role of NDRRMA & Paradigm Shift From Reactive Relief to Proactive Risk Reduction',
      question:
        'Evaluate how the Disaster Risk Reduction and Management Act 2074 and the National Disaster Risk Reduction and Management Authority (NDRRMA) shifted Nepal from reactive "relief distribution" toward proactive multi-hazard risk reduction.',
      introduction:
        'Situated across seismic faultlines and fragile Himalayan watersheds, Nepal historically mobilized state machinery only after disasters struck—losing lives and wealth needlessly.',
      sections: [
        [
          '1. Institutional Architecture Under DRRM Act 2074',
          'Replaced the 1982 relief-focused Natural Calamity Act with a four-tier governance grid—PM-chaired National Council, Home-Minister Executive Committee, dedicated technical NDRRMA, Provincial Committees, and 753 Municipal/District DMCs with dedicated Disaster Management Funds.',
        ],
        [
          '2. Closing the Proactive Preparedness Gap',
          'Accelerate municipal hazard/risk zoning (banning flood-plain construction), mandate Building Code seismic enforcement, operationalize SMS/siren Early Warning Systems for GLOFs and floods, and keep NDRRMA technical staffing and multi-agency relief caches pre-positioned.',
        ],
      ],
      conclusion:
        'Enforcing municipal land-use risk maps and pre-positioned early warnings fulfills the 2074 Act’s proactive life-saving vision.',
    },
    ne: {
      title: 'विपद् जोखिम न्यूनीकरण तथा व्यवस्थापन प्राधिकरण (NDRRMA) र सक्रिय पूर्वतयारी मोडल',
      question:
        'विपद् जोखिम न्यूनीकरण तथा व्यवस्थापन ऐन २०७४ र NDRRMA ले नेपालको विपद् शासनलाई घटनापछिको "राहत वितरण" बाट घटनाअघिको "सक्रिय जोखिम न्यूनीकरण" तर्फ कसरी मोडेको छ, मूल्याङ्कन गर्नुहोस् ।',
      introduction:
        'भूकम्पीय र बाढी–पहिरो उच्च जोखिमयुक्त नेपालमा क्षति भइसकेपछि त्रिपाल बाँड्नुभन्दा जोखिम पूर्वानुमान र सुरक्षित निर्माणमा लगानी गर्नु बुद्धिमानी हुन्छ ।',
      sections: [
        [
          '१. ऐन २०७४ अन्तर्गतको संस्थागत ढाँचा',
          'दैवी प्रकोप उद्धार ऐन २०३९ विस्थापन गरी प्रधानमन्त्रीय राष्ट्रिय परिषद्, गृहमन्त्रीय कार्यकारी समिति, प्राविधिक प्राधिकरण (NDRRMA), प्रदेश समिति र ७५३ स्थानीय विपद् कोष/समिति बनाइएको छ ।',
        ],
        [
          '२. सक्रिय पूर्वतयारी सुदृढीकरण',
          'स्थानीय जोखिम नक्साङ्कन (बगर/पहिरो क्षेत्रमा बस्ती निषेध), भूकम्प–प्रतिरोधी भवन संहिता कडाइ, बाढी/हिमताल पूर्वसूचना प्रणाली र अग्रिम राहत भण्डारण सुनिश्चित गर्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'भवन संहिता कडाइ, जोखिम भू–उपयोग र पूर्वसूचना प्रणालीले विपद्‌मा जनधन क्षति न्यून गर्दछ ।',
    },
    rubric: [
      ['Contrasted 1982 relief-centric Act vs 2074 four-tier proactive Council/NDRRMA/LDMC design.', '२०३९ को राहतमुखी र २०७४ को चार–तह सक्रिय जोखिम न्यूनीकरण तुलना गरिएको ।'],
      ['Emphasized hazard zoning, Building Code enforcement, Early Warning, and pre-positioned caches.', 'जोखिम नक्साङ्कन, भवन संहिता, पूर्वसूचना र अग्रिम भण्डारण सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2080',
    subject: 'Governance & Strategic Planning',
    marks: 5,
    sourceTitle: 'National Planning Commission Formation Order & Periodic Plans',
    sourcePath: FED_PDF,
    en: {
      title: 'Role & Relevance of the National Planning Commission (NPC) in Federal Nepal',
      question:
        'With 7 provinces and 753 local governments preparing independent budgets, critically evaluate how the National Planning Commission (NPC) must evolve from micro-project allocation toward strategic federal policy coordination and evaluation.',
      introduction:
        'In a three-tier federal republic, centralized project micro-management undermines local priority-setting while national strategic visioning remains indispensable.',
      sections: [
        [
          '1. Criticism of Centralized Micro-Planning Legacy',
          'NPC historically operated inside a unitary state where central ministries dictated district culverts and school roofs; post-2017, some political pressure still pushes NPC toward distributing scattered conditional projects.',
        ],
        [
          '2. Transforming NPC Into a Strategic Federal Think-Tank',
          'Focus strictly on macro-economic Periodic Plans (16th Plan), National Project Bank rigor for transformational federal mega-projects, MTEF–SDG alignment, independent impact evaluation, and technical mentoring of Provincial Planning Commissions.',
        ],
      ],
      conclusion:
        'Shedding petty project distribution lets NPC guide Nepal’s macro-transformation, mega-project quality, and provincial planning capacity.',
    },
    ne: {
      title: 'सङ्घीय नेपालमा राष्ट्रिय योजना आयोग (NPC) को भूमिका र रूपान्तरण',
      question:
        '७ प्रदेश र ७५३ स्थानीय तहले आफैँ बजेट र योजना बनाउने सङ्घीय प्रणालीमा राष्ट्रिय योजना आयोगले साना आयोजना बाँड्ने परम्परा त्यागी रणनीतिक नीति समन्वय र मूल्याङ्कनमा कसरी रूपान्तरण हुनुपर्दछ, समीक्षा गर्नुहोस् ।',
      introduction:
        'सङ्घीयतापछि पनि केन्द्रबाट टुक्रे योजना छनोट गर्ने अभ्यास कायम रहँदा योजना आयोगको रणनीतिक र प्राविधिक गरिमा कमजोर बन्ने जोखिम छ ।',
      sections: [
        [
          '१. केन्द्रीकृत सूक्ष्म–योजनाको सीमा',
          'एकात्मक कालमा जिल्ला–जिल्लाका साना कुलो/सडक तोक्ने अभ्यास सङ्घीयतामा स्थानीय तहको अधिकारसँग बाझिन्छ र आयोगको विज्ञ क्षमता अल्मलिन्छ ।',
        ],
        [
          '२. रणनीतिक सङ्घीय थिङ्क–ट्याङ्कको भूमिका',
          'आवधिक योजना (१६औँ योजना), राष्ट्रिय गौरव/रणनीतिक आयोजनाका लागि राष्ट्रिय आयोजना बैङ्क छनोट कडाइ, MTEF–SDG आबद्धता, स्वतन्त्र प्रभाव मूल्याङ्कन र प्रदेश योजना आयोगको क्षमता विकासमा केन्द्रित हुनुपर्दछ ।',
        ],
      ],
      conclusion:
        'टुक्रे योजनाबाट अलग भई बृहत् आर्थिक मार्गदर्शन र आयोजना बैङ्क गुणस्तरमा केन्द्रित हुँदा योजना आयोगको सान्दर्भिकता उँचो हुन्छ ।',
    },
    rubric: [
      ['Critiqued leftover centralized micro-project allocation under federal autonomy.', 'केन्द्रीकृत टुक्रे योजना प्रवृत्तिको आलोचना गरिएको ।'],
      ['Positioned NPC as macro Periodic Plan, National Project Bank gatekeeper, evaluation & provincial mentor.', 'आवधिक योजना, आयोजना बैङ्क, मूल्याङ्कन र प्रदेश सहजीकरण भूमिका स्पष्ट पारिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2081',
    subject: 'Governance & Sovereign Wealth / SOEs',
    marks: 5,
    sourceTitle: 'PSC Section Officer Governance Syllabus',
    sourcePath: '/materials/public-procurement-fiscal-act.pdf',
    en: {
      title: 'Autonomous Regulatory Agencies vs Ministerial Interference in Nepal',
      question:
        'Why do sector regulators like Nepal Rastra Bank (NRB), Nepal Telecommunications Authority (NTA), SEBON, and Civil Aviation Authority (CAAN) require statutory independence—and what governance safeguards prevent both political capture and unchecked regulatory unaccountability?',
      introduction:
        'Technical sectors involving systemic financial stability, telecom spectrum, and aviation safety demand expert predictability insulated from short-term electoral politics.',
      sections: [
        [
          '1. Rationale for Independent Sector Regulators',
          'Credible commitment & safety: Investors trust monetary/capital markets and aviation EU-safety audits only when NRB, SEBON, and CAAN (splitting CAAN into separate Regulator and Airport Operator!) enforce technical standards without ministerial favoritism.',
        ],
        [
          '2. Balancing Autonomy With Democratic Accountability',
          'Ensure fixed non-arbitrary tenure for governors/chairs (curbing opportunistic cabinet removals), transparent conflict-free board vetting, mandatory public notice-and-comment rulemaking, and annual parliamentary committee scrutiny.',
        ],
      ],
      conclusion:
        'Protected expert tenures combined with transparent notice-and-comment rules prevent both political interference and regulatory capture.',
    },
    ne: {
      title: 'स्वायत्त नियामक निकायको स्वतन्त्रता र मन्त्रालयगत हस्तक्षेपबीच सन्तुलन',
      question:
        'नेपाल राष्ट्र बैङ्क, दूरसञ्चार प्राधिकरण, धितोपत्र बोर्ड र नागरिक उड्डयन प्राधिकरणजस्ता नियामक निकायलाई वैधानिक स्वायत्तता किन आवश्यक छ ? राजनीतिक हस्तक्षेप र नियामकीय मनमानी दुवै रोक्ने सुशासन उपायहरू स्पष्ट पार्नुहोस् ।',
      introduction:
        'मौद्रिक स्थायित्व, पुँजी बजार र उड्डयन सुरक्षाजस्ता प्राविधिक क्षेत्रमा दलीय राजनीतिबाट मुक्त विज्ञ नियमन नहुँदा प्रणालीगत जोखिम बढ्दछ ।',
      sections: [
        [
          '१. स्वायत्त नियामकको आवश्यकता',
          'विश्वसनीयता र सुरक्षा: लगानीकर्ताको विश्वास र अन्तर्राष्ट्रिय सुरक्षा मापदण्ड (जस्तै CAAN लाई नियामक र सेवाप्रदायकमा अलग्याउने) कायम राख्न मन्त्रालयगत दबाबमुक्त नियमन आवश्यक हुन्छ ।',
        ],
        [
          '२. स्वायत्तता र जवाफदेहिताको सन्तुलन',
          'पदाधिकारीको निश्चित कार्यकाल सुरक्षा (मनोगत बर्खास्ती रोक), स्वार्थ–द्वन्द्वमुक्त नियुक्ति, नियमावली बनाउँदा खुला सार्वजनिक परामर्श र वार्षिक संसदीय समिति प्रतिवेदन अनिवार्य गर्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'सुरक्षित विज्ञ कार्यकाल र खुला परामर्श–आधारित नियमनले नियामक निकायलाई राजनीतिक हस्तक्षेप र स्वार्थ–कब्जा दुवैबाट जोगाउँछ ।',
    },
    rubric: [
      ['Justified expert technical insulation (NRB/SEBON/NTA/CAAN split) for investor/safety trust.', 'वित्तीय स्थायित्व र उड्डयन सुरक्षा (CAAN विभाजन) का लागि स्वायत्तता स्पष्ट पारिएको ।'],
      ['Balanced tenure protection against political firing with public rulemaking & parliamentary scrutiny.', 'निश्चित कार्यकाल र खुला परामर्श/संसदीय जवाफदेहिता सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2082',
    subject: 'Governance & Digital Public Service',
    marks: 5,
    sourceTitle: 'Good Governance Act 2064 & Digital Nepal',
    sourcePath: GG_PDF,
    en: {
      title: 'Eliminating Middlemen (Bichauliya) at Land Revenue, Transport & Passport Counters',
      question:
        'Despite decades of reform pledges, informal middlemen (*Lekhandas / Bichauliya*) continue dominating citizen queues at Malpot, Transport (DOTM), and District Administration offices. Diagnose why middlemen thrive and outline structural service reforms that make them obsolete.',
      introduction:
        'Citizens pay informal middlemen not out of preference, but because labyrinthine forms, broken portals, and opaque counter rules make self-application intimidating.',
      sections: [
        [
          '1. Why Informal Middlemen Thrive',
          'Complex paper/legal jargon, frequent server timeouts forcing multi-day trips, deliberate counter unhelpfulness toward unassisted applicants, and inside collusion between certain clerks and outside brokers.',
        ],
        [
          '2. Making Middlemen Obsolete Structurally',
          'Simplify pre-filled Nagarik App / plain-Nepali forms, enforce strict online time-slot queues + digital fee QR payments (zero cash at desks), install visible CCTV + salaried Office Helpdesks inside compounds, and rotate frontline counter staff regularly.',
        ],
      ],
      conclusion:
        'Intuitive plain-language portals, cashless QR payments, and salaried citizen helpdesks eliminate middlemen naturally by making self-service effortless.',
    },
    ne: {
      title: 'मालपोत, यातायात र राहदानीमा बिचौलिया (Bichauliya) प्रथा अन्त्य गर्ने संरचनागत सुधार',
      question:
        'बारम्बारको प्रतिबद्धताका बाबजुद मालपोत, यातायात र प्रशासन कार्यालयमा लेखनदास तथा बिचौलियाको वर्चस्व कायमै छ । बिचौलिया फस्टाउनुका कारण निदान गर्दै तिनलाई स्वतः अप्रासङ्गिक बनाउने संरचनागत सेवा सुधार सुझाउनुहोस् ।',
      introduction:
        'सेवाग्राहीले रहरले होइन, जटिल फारम, प्राविधिक झन्झट र काउन्टरको असहयोगका कारण बिचौलियालाई अतिरिक्त शुल्क तिर्न बाध्य हुनुपरेको हो ।',
      sections: [
        [
          '१. बिचौलिया फस्टाउनुका कारण',
          'जटिल कानुनी भाषा, सर्भर अवरोधले दिनहुँ धाउनुपर्ने बाध्यता, कर्मचारी र बाहिरका दलालबीच अघोषित मिलोमतो र सहायता कक्षको कमजोरी ।',
        ],
        [
          '२. बिचौलिया अप्रासङ्गिक बनाउने सुधार',
          'सरल नेपाली भाषाका डिजिटल/नागरिक एप फारम, अनलाइन समय–टोकन, नगदरहित QR भुक्तानी, परिसरभित्रै तलबधारी निःशुल्क सहायता डेस्क र काउन्टर कर्मचारीको नियमित चक्रीय सरुवा लागू गर्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'सरल डिजिटल प्रणाली, नगदरहित भुक्तानी र निःशुल्क कार्यालयीय सहायता कक्षले बिचौलियाको आवश्यकता स्वतः समाप्त गर्दछन् ।',
    },
    rubric: [
      ['Diagnosed jargon complexity, portal downtime, and clerk-broker collusion honestly.', 'जटिल भाषा, सर्भर समस्या र मिलोमतो कारण पहिचान गरिएको ।'],
      ['Recommended plain-Nepali digital forms, time-slots, cashless QR, CCTV, and salaried helpdesks.', 'सरल फारम, समय–टोकन, QR भुक्तानी र तलबधारी सहायता डेस्क सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2083',
    subject: 'Governance & Social Capital',
    marks: 5,
    sourceTitle: 'Nepal Parichaya & Community Forestry / Guthi Governance',
    sourcePath: '/materials/nepal-parichaya-culture-heritage.pdf',
    en: {
      title: 'Community Forestry & Guthi Institutions: Indigenous Social Capital in Nepal’s Governance',
      question:
        'Evaluate how Nepal’s Community Forest User Groups (22,000+ CFUGs) and traditional indigenous institutions (*Guthi, Parma, Kipat, Dhikur, Bheja*) represent grassroots polycentric governance—and examine legal safeguards against commercialization or state over-centralization.',
      introduction:
        'Long before modern NGOs arrived, Nepali communities governed forests, irrigation canals, heritage shrines, and mutual credit through trusted customary institutions.',
      sections: [
        [
          '1. Grassroots Governance Strengths of CFUGs & Guthis',
          'Polycentric stewardship: CFUGs doubled Nepal’s forest recovery by giving local users tenure security and conservation revenue, while Guthis sustained temples, pati-pauwa, and festivals for centuries via endowed lands (*Rajguthi/Chhutguthi/Niji Guthi*).',
        ],
        [
          '2. Safeguarding Autonomy Against Encroachment & Capture',
          'Protect CFUG decision-making under Forest Act 2076 from excessive bureaucratic timber bans, digitize and fence encroached Guthi lands under Guthi Corporation transparency reforms, and ensure inclusive gender/Dalit leadership inside user committees.',
        ],
      ],
      conclusion:
        'Respecting community forest autonomy and protecting Guthi heritage trusts preserves Nepal’s living social capital.',
    },
    ne: {
      title: 'सामुदायिक वन उपभोक्ता समूह र गुठी प्रणाली: स्थानीय सामाजिक पुँजी र सुशासन',
      question:
        'नेपालका २२,०००+ सामुदायिक वन उपभोक्ता समूह र परम्परागत गुठी/पर्मा/भेजाजस्ता संस्थाले आधारभूत तहको स्वशासनमा पुऱ्याएको योगदान मूल्याङ्कन गर्दै अतिक्रमण र अति–नियन्त्रणबाट जोगाउने उपाय प्रस्तुत गर्नुहोस् ।',
      introduction:
        'नेपाली समाजले आधुनिक कानुन बन्नुअघिदेखि नै वन, कुलो, सम्पदा र पारस्परिक सहयोगको व्यवस्थापन सामुदायिक संस्थाहरूबाट गर्दै आएको छ ।',
      sections: [
        [
          '१. सामुदायिक वन र गुठीको शासकीय योगदान',
          'स्थानीय स्वामित्वले सामुदायिक वनमार्फत हरियाली दोब्बर बनायो भने गुठी प्रथाले मन्दिर, पाटीपौवा, जात्रा र सांस्कृतिक सम्पदाको शताब्दीयौँसम्म दिगो संरक्षण गर्‍यो ।',
        ],
        [
          '२. अतिक्रमण र अति–केन्द्रीकरणबाट संरक्षण',
          'वन ऐन २०७६ बमोजिम उपभोक्ता समूहको स्वायत्तता जोगाउने, गुठी संस्थान सुधार गरी अतिक्रमित गुठी जग्गा डिजिटल अभिलेखमार्फत फिर्ता ल्याउने र समितिमा महिला–दलित नेतृत्व बढाउने ।',
        ],
      ],
      conclusion:
        'परम्परागत सामुदायिक संस्थाको स्वायत्तता र पारदर्शी संरक्षणले नेपालको सामाजिक पुँजी र सम्पदा सुरक्षित राख्दछ ।',
    },
    rubric: [
      ['Credited 22,000+ CFUG forest recovery and Guthi/customary community governance.', 'सामुदायिक वन र गुठी/पर्माजस्ता संस्थाको स्थानीय स्वशासन योगदान समेटिएको ।'],
      ['Recommended protecting CFUG autonomy, digital Guthi land protection, and inclusive leadership.', 'समूह स्वायत्तता, गुठी जग्गा डिजिटल सुरक्षा र समावेशी नेतृत्व सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2084',
    subject: 'Governance & Parliamentary Accountability',
    marks: 5,
    sourceTitle: 'Constitution Arts. 76 & 100',
    sourcePath: CONST_PDF,
    en: {
      title: 'Vote of Confidence & No-Confidence Motion (Art. 100): Balancing Stability & Accountability',
      question:
        'Explain the constitutional rules governing Vote of Confidence and No-Confidence Motions under Article 100—including the 2-year cooling-off protection and "constructive no-confidence" requirement naming an alternative Prime Minister.',
      introduction:
        'To curb reckless toppling of governments that plagued the 1990s without guaranteeing a successor, the 2072 Constitution engineered strict no-confidence guardrails.',
      sections: [
        [
          '1. Key Safeguards in Article 100',
          '2-year protection & 1-year interval: No motion of no-confidence may be tabled during the first 2 years after a Prime Minister’s appointment, nor more than once a year after failure.',
          'Constructive No-Confidence (Art. 100(5)): Any no-confidence motion moved by one-fourth of HoR members MUST propose the name of an alternative Prime Minister—preventing negative coalitions that agree only on ousting a PM without governing.',
        ],
        [
          '2. Confidence Trigger Upon Coalition Withdrawal (Art. 100(2))',
          'Whenever a coalition partner withdraws support or the ruling party splits, the PM must seek a Vote of Confidence within 30 days—yet frequent coalition flips show cultural maturity matters as much as constitutional text.',
        ],
      ],
      conclusion:
        'Article 100’s constructive alternative-PM clause prevents vacuum ousters while keeping coalition executives continuously answerable to House majorities.',
    },
    ne: {
      title: 'विश्वासको मत र अविश्वासको प्रस्ताव (धारा १००): स्थिरता र संसदीय उत्तरदायित्व',
      question:
        'संविधानको धारा १०० अन्तर्गत विश्वासको मत र अविश्वास प्रस्तावका नियमहरू—विशेषगरी सुरुका २ वर्ष अविश्वास नलाग्ने संरक्षण र वैकल्पिक प्रधानमन्त्रीको नाम अनिवार्य पेस गर्नुपर्ने व्यवस्था—विश्लेषण गर्नुहोस् ।',
      introduction:
        'विकल्प नदिई सरकार ढाल्ने अस्थिर राजनीतिक खेल रोक्न २०७२ को संविधानले धारा १०० मा रचनात्मक अविश्वास प्रस्तावको कडा प्रावधान राखेको छ ।',
      sections: [
        [
          '१. धारा १०० का सुरक्षात्मक प्रावधान',
          '२ वर्षे संरक्षण र १ वर्षे अन्तराल: प्रधानमन्त्री नियुक्त भएको पहिलो २ वर्षसम्म र असफल भएको १ वर्षभित्र पुनः अविश्वास प्रस्ताव ल्याउन पाइँदैन ।',
          'रचनात्मक अविश्वास (धारा १००(५)): प्रतिनिधि सभाका एक–चौथाइ सदस्यले अविश्वास प्रस्ताव पेस गर्दा भावी वैकल्पिक प्रधानमन्त्रीको नाम अनिवार्य प्रस्ताव गर्नुपर्दछ ।',
        ],
        [
          '२. समर्थन फिर्ता र ३० दिने विश्वासको मत (धारा १००(२))',
          'सत्ता साझेदार दलले समर्थन फिर्ता लिएमा ३० दिनभित्र विश्वासको मत लिनुपर्ने व्यवस्थाले अल्पमतको सरकार टिक्ने बाटो रोक्दछ ।',
        ],
      ],
      conclusion:
        'रचनात्मक वैकल्पिक नेतृत्वको सर्त र ३० दिने विश्वास परीक्षणले संसदीय उत्तरदायित्व र न्यूनतम स्थिरता सन्तुलित राख्दछ ।',
    },
    rubric: [
      ['Stated Art. 100 2-year bar, 1-year repeat limit, 1/4 trigger, and constructive alternative-PM requirement.', '२ वर्षे अवधि, १ वर्षे अन्तराल, १/४ र वैकल्पिक प्रधानमन्त्री नाम नियम सही राखिएको ।'],
      ['Noted Art. 100(2) 30-day confidence deadline upon coalition withdrawal.', 'धारा १००(२) को ३० दिने विश्वास मत बाध्यता उल्लेख गरिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2085',
    subject: 'Governance & Federal Transition',
    marks: 5,
    sourceTitle: 'Constitution Art. 295 & Federal Provinces Identity',
    sourcePath: '/materials/nepal-parichaya-federal-structure.pdf',
    en: {
      title: 'Provincial Naming & Capitals (Art. 295): Democratic Consensus vs Regional Polarization',
      question:
        'Evaluate how Nepal’s seven provinces settled their permanent names and capitals by two-thirds Provincial Assembly votes under Article 295—analyzing lessons from Koshi’s identity-based protests versus consensus models elsewhere.',
      introduction:
        'Completed between 2074 and 2079 BS, naming and locating provincial capitals tested Nepal’s balance between geographic convenience and historical-cultural identity.',
      sections: [
        [
          '1. Constitutional Rule & Provincial Outcomes',
          'Under Art. 295(2), Provincial Assemblies determined names (Karnali, Gandaki, Sudurpaschim, Bagmati, Lumbini, Madhesh, Koshi) and capitals via two-thirds majorities.',
        ],
        [
          '2. Lessons From Koshi Contestation vs Inclusive Dialogue',
          'While Karnali, Gandaki, and Madhesh built broad cross-party legitimacy, Koshi’s rapid vote omitting Kirat/Limbuwan heritage demands sparked prolonged polarization—demonstrating that even lawful 2/3 majorities require genuine minority dialogue, cultural respect, and decentralized provincial service hubs.',
        ],
      ],
      conclusion:
        'Combining majority legitimacy with empathetic cultural dialogue and balanced provincial sub-centers heals regional identity grievances.',
    },
    ne: {
      title: 'प्रदेशको नामकरण र राजधानी निर्धारण (धारा २९५): संवैधानिक सहमति र पहिचान संवाद',
      question:
        'संविधानको धारा २९५ बमोजिम प्रदेश सभाको दुई–तिहाइ बहुमतबाट सातै प्रदेशको नाम र राजधानी तय भएका छन् । कोशी प्रदेशको पहिचान–आधारित असन्तुष्टि र अन्य प्रदेशको सहमतीय अनुभवबाट सिकिएका पाठहरू विश्लेषण गर्नुहोस् ।',
      introduction:
        'सङ्घीय संरचनाको भावनात्मक अपनत्व भौगोलिक सुगमता र ऐतिहासिक–सांस्कृतिक पहिचानबीचको सन्तुलित सहमतिमा निर्भर गर्दछ ।',
      sections: [
        [
          '१. धारा २९५ र सात प्रदेशको पूर्णता',
          'प्रदेश सभाको दुई–तिहाइ बहुमतबाट कर्णाली, गण्डकी, सुदूरपश्चिम, बागमती, लुम्बिनी, मधेस र कोशी प्रदेशको नाम र राजधानी तय गरियो ।',
        ],
        [
          '२. कोशी विवाद र समावेशी संवादको पाठ',
          'कानुनी रूपमा दुई–तिहाइ पुगे पनि सरोकारवाला ऐतिहासिक समुदायसँग पर्याप्त संवाद नहुँदा कोशीमा असन्तुष्टि देखियो; अल्पसङ्ख्यक संवाद, सांस्कृतिक सम्मान र राजधानीबाहिर क्षेत्रीय सेवा केन्द्र विस्तार आवश्यक छ ।',
        ],
      ],
      conclusion:
        'अङ्कगणितीय बहुमतसँगै व्यापक सांस्कृतिक संवाद र प्रादेशिक सेवा विकेन्द्रीकरणले सङ्घीय एकता सुदृढ बनाउँछ ।',
    },
    rubric: [
      ['Cited Art. 295 2/3 PA rule and all 7 final provincial names.', 'धारा २९५ को दुई–तिहाइ नियम र सातै प्रदेशका नाम उल्लेख गरिएको ।'],
      ['Contrasted consensus outcomes with Koshi identity-dialogue gaps and regional service centers.', 'सहमतीय अनुभव, कोशी पहिचान संवाद र क्षेत्रीय सेवा केन्द्र सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2086',
    subject: 'Governance & Local Disaster / Urban Bylaws',
    marks: 5,
    sourceTitle: 'Local Government Operation Act 2074 (Secs. 27–44)',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Municipal Building Permits (Naksha Pass) & Enforcement of Seismic Building Codes',
      question:
        'Rapid concrete urbanization without setback or structural checks turns Nepalese towns into earthquake traps. Explain municipalities’ statutory duty under LGOA 2074 (Secs. 27–44) to enforce the National Building Code and curb illegal unauthorized construction.',
      introduction:
        'The 2015 earthquake and 2023 Jajarkot tremor proved that earthquakes do not kill people—unreinforced, code-violating structures and unchecked municipal extensions do.',
      sections: [
        [
          '1. Municipal Statutory Mandate Under LGOA Secs. 27–44',
          'Every construction inside a municipality requires formal Naksha Pass blueprint approval, seismic code compliance, mandatory setbacks/river-corridor buffers, and a post-construction Completion Certificate (*Nirman Sampanna*) before utility connections.',
        ],
        [
          '2. Stopping Illegal Floors & Code Violations',
          'Deploy e-BPS (Electronic Building Permit System) nationwide, enforce geo-tagged multi-stage engineer site inspections (plinth, beam, slab) before issuing Completion Certificates, prohibit NEA/water connections to uncertified buildings, and demolish dangerous RoW encroachments consistently.',
        ],
      ],
      conclusion:
        'Strict e-BPS stage-wise structural sign-offs and utility-linked Completion Certificates save lives before the next major tremor strikes.',
    },
    ne: {
      title: 'स्थानीय नक्सापास (Naksha Pass) र राष्ट्रिय भवन संहिता कार्यान्वयन',
      question:
        'मापदण्ड र भूकम्प–प्रतिरोधी परीक्षणबिना तीव्र सहरीकरण हुँदा नेपालका सहरहरू विपद् जोखिममा छन् । स्थानीय सरकार सञ्चालन ऐन २०७४ (दफा २७–४४) अन्तर्गत नक्सापास, भवन संहिता र अवैध निर्माण नियन्त्रण गर्ने उपायहरू स्पष्ट पार्नुहोस् ।',
      introduction:
        '२०७२ र २०८० को जाजरकोट भूकम्पले कमजोर संरचना र मापदण्डविपरीतका तला थप कति घातक हुन्छन् भन्ने स्पष्ट प्रमाणित गरेका छन् ।',
      sections: [
        [
          '१. दफा २७–४४ को वैधानिक दायित्व',
          'प्रत्येक भवनको नक्सापास, भूकम्पीय संहिता पालना, सडक–खोला मापदण्ड र निर्माण सम्पन्न प्रमाणपत्र अनिवार्य छ ।',
        ],
        [
          '२. मापदण्ड उल्लङ्घन रोक्ने उपाय',
          'सबै पालिकामा ई–बीपीएस (e-BPS) डिजिटल नक्सापास, जग–पिलर–ढलान चरणबद्ध प्राविधिक निरीक्षण, निर्माण सम्पन्न प्रमाणपत्रबिना बिजुली–पानी मिटर नदिने नियम र मापदण्डविपरीत संरचनामा समान कारबाही लागू गर्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'डिजिटल नक्सापास, चरणबद्ध इन्जिनियर जाँच र युटिलिटी आबद्धताले भूकम्प सुरक्षित सहर निर्माण गर्दछ ।',
    },
    rubric: [
      ['Cited LGOA Secs. 27–44 Naksha Pass, Building Code, setbacks, and Completion Certificate.', 'दफा २७–४४ नक्सापास, भवन संहिता र निर्माण सम्पन्न प्रमाणपत्र समेटिएको ।'],
      ['Recommended e-BPS, plinth/slab stage inspections, and blocking utilities for uncertified builds.', 'e-BPS, चरणबद्ध निरीक्षण र मिटर जडान रोक्का सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2087',
    subject: 'Public Administration & Knowledge Management',
    marks: 5,
    sourceTitle: 'PSC Section Officer Governance Syllabus',
    sourcePath: '/materials/psc-section-officer-syllabus.pdf',
    en: {
      title: 'Institutional Knowledge Management & Handover Protocols (Barabujharath) in Civil Service',
      question:
        'Frequent staff transfers strip Nepali public offices of hard-won operational wisdom, leaving new officers starting from scratch. Explain statutory handover rules (*Barabujharath*) and design a digital Knowledge Management strategy preserving institutional memory.',
      introduction:
        'When transferring officers walk away with unmarked folders or unwritten contractor histories inside their heads, taxpayers pay repeatedly for lost learning.',
      sections: [
        [
          '1. Statutory Handover (*Barabujharath*) & Its Erosion',
          'Civil Service & Fiscal Rules require outgoing chiefs and storekeepers to execute complete asset, advance, pending-Beruju, and active-file handovers within prescribed days—yet rushed political transfers often skip comprehensive briefing notes.',
        ],
        [
          '2. Building Digital Institutional Memory',
          'Mandate standardized digital Handover Briefs summarizing active litigation, contract milestones, and Beruju deadlines inside e-Office/PAMS before transfer release letters issue, paired with NASC open-access departmental SOP wikis.',
        ],
      ],
      conclusion:
        'Tying transfer clearance to verified digital Handover Briefs and searchable SOP wikis locks institutional wisdom inside the office permanently.',
    },
    ne: {
      title: 'संस्थागत ज्ञान व्यवस्थापन र कर्मचारी सरुवा बरबुझारथ (Barabujharath) सुधार',
      question:
        'छिटोछिटो हुने सरुवासँगै अघिल्लो अधिकारीको कार्यअनुभव र फाइल जानकारी हराउँदा नयाँ हाकिमले शून्यबाट सिक्नुपर्दछ । प्रचलित बरबुझारथ नियम र डिजिटल संस्थागत ज्ञान संरक्षण रणनीति प्रस्तुत गर्नुहोस् ।',
      introduction:
        'व्यक्ति सरुवा हुँदा संस्थागत स्मृति र ठेक्का/मुद्दाको पृष्ठभूमि हराउनाले प्रशासनिक निरन्तरता र बेरुजु फर्स्योटमा गम्भीर असर पर्दछ ।',
      sections: [
        [
          '१. बरबुझारथ नियम र व्यवहारिक कमजोरी',
          'नियमावलीअनुसार जिन्सी, पेस्की, बेरुजु र चालु मुद्दाको पूर्ण बरबुझारथ गर्नुपर्ने भए पनि हतारको सरुवामा रमाना लिँदा विस्तृत हस्तान्तरण नोट छुट्ने गरेको छ ।',
        ],
        [
          '२. डिजिटल संस्थागत स्मृति रणनीति',
          'रमाना लिनुअघि ई–अफिस/PAMS मा चालु मुद्दा, ठेक्का म्याद र बेरुजु स्थितिको डिजिटल हस्तान्तरण नोट अनिवार्य गर्ने तथा प्रत्येक निकायमा अद्यावधिक SOP ज्ञान भण्डार राख्ने ।',
        ],
      ],
      conclusion:
        'रमानासँग आबद्ध डिजिटल बरबुझारथ नोट र SOP ज्ञान भण्डारले कर्मचारी बदलिए पनि कार्यालयको कार्यदक्षता निरन्तर राख्दछ ।',
    },
    rubric: [
      ['Explained statutory Barabujharath asset/Beruju/file handover erosion under rushed transfers.', 'जिन्सी/बेरुजु बरबुझारथ र हतार सरुवाले स्मृति हराउने समस्या समेटिएको ।'],
      ['Proposed transfer-release-linked digital Handover Briefs inside e-Office/PAMS + SOP wikis.', 'रमानासँग डिजिटल हस्तान्तरण नोट र SOP ज्ञान भण्डार सुझाइएको ।'],
    ],
  }),
];
