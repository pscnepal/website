import type { QuizQuestion } from '../../types/assessment';

export const EXTRA_BATCH20_LAWS_QUESTIONS: QuizQuestion[] = [
  {
    id: 'PSC-LAW-567',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Revenue',
    post: 'Section Officer / Revenue Officer target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-TAX',
    topic: 'Customs & Border Trade Governance',
    subtopicId: 'LAW-TAX-01',
    subtopic: 'Customs Act, 2064 BS — HS Classification, Bonded Warehouse & Post-Clearance Audit',
    question:
      'Under the **Customs Act, 2064 BS (भन्सार ऐन, २०६४)**, which institutional framework administers cross-border tariff classification, customs valuation, and Post-Clearance Audit (PCA) in Nepal?',
    questionNe:
      '**भन्सार ऐन, २०६४** बमोजिम नेपालमा अन्तर्राष्ट्रिय व्यापारको भन्सार वर्गीकरण, मूल्याङ्कन र जाँचपास पछिको परीक्षण (Post-Clearance Audit) कुन निकाय तथा प्रणालीअन्तर्गत सञ्चालन गरिन्छ?',
    options: [
      {
        key: 'A',
        text: 'Ministry of Industry, Commerce and Supplies via municipal chambers',
        textNe: 'उद्योग, वाणिज्य तथा आपूर्ति मन्त्रालयअन्तर्गत नगरपालिका वाणिज्य शाखामार्फत',
      },
      {
        key: 'B',
        text: 'Nepal Rastra Bank exclusively without customs declarations',
        textNe: 'भन्सार प्रज्ञापनपत्र बिना नै केवल नेपाल राष्ट्र बैंकमार्फत',
      },
      {
        key: 'C',
        text: 'Department of Customs (Ministry of Finance) applying the WCO Harmonized System (HS), transaction-value customs valuation (GATT/WTO Art. VII), bonded warehouse controls, and Post-Clearance Audit up to 4 years',
        textNe: 'अर्थ मन्त्रालयअन्तर्गतको भन्सार विभागले WCO हार्मोनाइज्ड सिस्टम (HS), कारोबार मूल्यमा आधारित मूल्याङ्कन, बन्डेड वेयरहाउस नियन्त्रण र जाँचपास भएको ४ वर्षभित्र Post-Clearance Audit (PCA) मार्फत',
      },
      {
        key: 'D',
        text: 'Provincial Transport Management Offices collecting import duties on all air cargo',
        textNe: 'प्रदेश यातायात व्यवस्था कार्यालयले हवाई कार्गोमा आयात शुल्क सङ्कलन गरी',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Enacted to modernize trade facilitation and revenue compliance, the Customs Act, 2064 empowers the Department of Customs under the Ministry of Finance to apply HS tariff codes, WTO transaction-value hierarchy, ASYCUDA declarations, bonded warehouse regimes, and Post-Clearance Audit (within 4 years of clearance).',
    explanationNe:
      'भन्सार ऐन, २०६४ ले अर्थ मन्त्रालयअन्तर्गत भन्सार विभागमार्फत विश्व भन्सार सङ्गठन (WCO) को हार्मोनाइज्ड सिस्टम (HS) वर्गीकरण, कारोबार मूल्यमा आधारित भन्सार मूल्याङ्कन, बन्डेड वेयरहाउस र मालवस्तु जाँचपास भएको ४ वर्षभित्र जाँचपासपछिको परीक्षण (PCA) गर्ने व्यवस्था गरेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Customs Act, 2064 BS (Nepal Law Commission)',
    sourcePath: '/materials/customs-act-2064.pdf',
  },
  {
    id: 'PSC-LAW-568',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Revenue',
    post: 'Section Officer / Tax Officer target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-TAX',
    topic: 'Direct Taxation Law — Income Tax Act, 2058 BS',
    subtopicId: 'LAW-TAX-02',
    subtopic: 'Self-Assessment, Worldwide Income of Residents & Amended Tax Assessment',
    question:
      'Which core taxation principles are codified in Nepal’s **Income Tax Act, 2058 BS (आयकर ऐन, २०५८)** administered by the Inland Revenue Department (IRD)?',
    questionNe:
      'आन्तरिक राजस्व विभाग (IRD) द्वारा कार्यान्वयन गरिने **आयकर ऐन, २०५८** का मुख्य कानुनी सिद्धान्तहरू कुन हुन्?',
    options: [
      {
        key: 'A',
        text: 'Residents are taxed only on agricultural income while corporations are permanently exempt',
        textNe: 'बासिन्दा व्यक्तिलाई कृषि आयमा मात्र कर लाग्ने र कम्पनीहरूलाई स्थायी छुट हुने',
      },
      {
        key: 'B',
        text: 'All income tax returns are manually assessed by local ward offices without self-assessment',
        textNe: 'स्वयं कर निर्धारण बिना वडा कार्यालयबाट सबै आय विवरण म्यानुअल निर्धारण गरिने',
      },
      {
        key: 'C',
        text: 'Non-residents pay income tax on global income whereas Nepalese residents pay only on Kathmandu source income',
        textNe: 'गैरबासिन्दाले विश्वव्यापी आयमा कर तिर्ने तर नेपाली बासिन्दाले काठमाडौँ स्रोतको आयमा मात्र तिर्ने',
      },
      {
        key: 'D',
        text: 'Self-assessment (स्वयं कर निर्धारण) as the default rule, worldwide-income taxation for residents (and Nepal-source taxation for non-residents), four income heads (Employment, Business, Investment, Windfall Gain), and IRD amended assessment within 4 years',
        textNe: 'स्वयं कर निर्धारण (Self-Assessment) को मूल प्रणाली, बासिन्दालाई विश्वव्यापी आयमा र गैरबासिन्दालाई नेपाल-स्रोत आयमा कर, रोजगारी/व्यवसाय/लगानी/आकस्मिक लाभ गरी चार आय शीर्षक, तथा IRD द्वारा ४ वर्षभित्र संशोधित कर निर्धारण',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'The Income Tax Act, 2058 BS consolidated income taxation on modern OECD lines: resident natural persons/entities are taxed on worldwide income with foreign tax credit relief; non-residents on Nepal-source income; self-assessment applies upon filing return, subject to IRD amended assessment within 4 years (unlimited in case of fraud).',
    explanationNe:
      'आयकर ऐन, २०५८ ले स्वयं कर निर्धारण, बासिन्दाको विश्वव्यापी आय र गैरबासिन्दाको नेपाल स्रोतको आयमा कर, चार आय शीर्षक (रोजगारी, व्यवसाय, लगानी, आकस्मिक लाभ) तथा जालसाजी बाहेकको अवस्थामा ४ वर्षभित्र संशोधित कर निर्धारणको व्यवस्था गरेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Income Tax Act, 2058 BS',
    sourcePath: '/materials/income-tax-act-2058.pdf',
  },
  {
    id: 'PSC-LAW-569',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Revenue',
    post: 'Section Officer / Revenue Officer target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-TAX',
    topic: 'Indirect Consumption Control — Excise Duty Act, 2058 BS',
    subtopicId: 'LAW-TAX-03',
    subtopic: 'Physical Control vs Self-Removal System, Excise License & Stamps',
    question:
      'Under the **Excise Duty Act, 2058 BS (अन्तःशुल्क ऐन, २०५८)**, how does Nepal regulate the production, import, and removal of excisable goods such as liquor, beer, tobacco, and select industrial commodities?',
    questionNe:
      '**अन्तःशुल्क ऐन, २०५८** बमोजिम मदिरा, बियर, सुर्तीजन्य पदार्थ तथा तोकिएका औद्योगिक वस्तुहरूको उत्पादन, आयात र निष्कासन कसरी नियमन गरिन्छ?',
    options: [
      {
        key: 'A',
        text: 'Any retailer may manufacture spirits without a license provided VAT is paid annually',
        textNe: 'वार्षिक मु.अ.कर तिरेमा इजाजतपत्र बिना नै जोकोहीले मदिरा उत्पादन गर्न पाउने',
      },
      {
        key: 'B',
        text: 'Mandatory excise licensing prior to manufacture/import/sale, dual clearance via Physical Control System (भौतिक नियन्त्रण — mainly liquor/beer/spirits with excise officer supervision and security stickers) and Self-Removal System (स्वयं निष्कासन), and duty point upon factory removal or customs import',
        textNe: 'उत्पादन/आयात/बिक्रीपूर्व अनिवार्य अन्तःशुल्क इजाजतपत्र, मदिरा/बियरमा अन्तःशुल्क अधिकृतको प्रत्यक्ष निगरानी र स्टिकरसहित भौतिक नियन्त्रण प्रणाली तथा अन्यमा स्वयं निष्कासन प्रणाली र कारखाना निष्कासन वा आयात बिन्दुमा कर दायित्व',
      },
      {
        key: 'C',
        text: 'Excise duty applies solely to exported agricultural crops at zero domestic rate',
        textNe: 'अन्तःशुल्क केवल निर्यात गरिने कृषि उपजमा मात्र लाग्ने',
      },
      {
        key: 'D',
        text: 'Local rural municipalities fix national excise duty rates independently each quarter',
        textNe: 'गाउँपालिकाहरूले प्रत्येक त्रैमासिकमा स्वतन्त्र रूपमा राष्ट्रिय अन्तःशुल्क दर तोक्ने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'The Excise Duty Act, 2058 requires an excise license from IRD/Tax Office, enforces strict Physical Control (inspector sealing, strength gauging, and excise stickers/stamps on liquor/tobacco) alongside Self-Removal for general excisable manufactures, and levies duty at removal/import.',
    explanationNe:
      'अन्तःशुल्क ऐन, २०५८ अनुसार इजाजतपत्र अनिवार्य हुन्छ; मदिरा, बियर, सुर्ती आदिमा भौतिक नियन्त्रण प्रणाली (प्रत्यक्ष निगरानी र अन्तःशुल्क टिकट/स्टिकर) र अन्य तोकिएका वस्तुमा स्वयं निष्कासन प्रणाली लागू हुन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Excise Duty Act, 2058 BS',
    sourcePath: '/materials/excise-duty-act-2058.pdf',
  },
  {
    id: 'PSC-LAW-570',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Cooperative & Local Governance',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-COOP',
    topic: 'Member-Owned Enterprise — Cooperatives Act, 2074 BS',
    subtopicId: 'LAW-COOP-01',
    subtopic: 'Three-Tier Jurisdiction, Primary Purpose & Loan/Dividend Ceilings',
    question:
      'How does the **Cooperatives Act, 2074 BS (सहकारी ऐन, २०७४)** structure cooperative registration, primary scope, and governance across Nepal’s federal system?',
    questionNe:
      '**सहकारी ऐन, २०७४** ले नेपालको सङ्घीय संरचनाअनुसार सहकारी संस्थाको दर्ता, कार्यक्षेत्र र सुशासनसम्बन्धी के व्यवस्था गरेको छ?',
    options: [
      {
        key: 'A',
        text: 'One person can register a cooperative alone and distribute 100% net profit as unrestricted share dividend',
        textNe: '१ जनाले मात्र सहकारी दर्ता गर्न र शतप्रतिशत नाफा लाभांशका रूपमा बाँड्न पाउने',
      },
      {
        key: 'B',
        text: 'Cooperatives may issue shares on NEPSE and accept unlimited non-member retail deposits',
        textNe: 'सहकारीले नेप्सेमा सेयर सूचीकरण गरी गैरसदस्यबाट असीमित निक्षेप सङ्कलन गर्न पाउने',
      },
      {
        key: 'C',
        text: 'Aligned with Local/Provincial/Federal jurisdictions based on operational territory, requiring democratic one-member-one-vote governance, member-centric transactions, statutory Reserve Fund allocation (at least 25% of net surplus), and statutory caps on share dividends (max 18%)',
        textNe: 'कार्यक्षेत्रका आधारमा स्थानीय, प्रदेश र सङ्घीय तहमा नियमन/दर्ता, एक सदस्य एक मतको लोकतान्त्रिक शासन, सदस्यकेन्द्रित कारोबार, खुद बचतको कम्तीमा २५% जगेडा कोष र सेयर लाभांशको अधिकतम सीमा (१८%) को व्यवस्था',
      },
      {
        key: 'D',
        text: 'Cooperatives are exempt from Annual General Meetings and external audits indefinitely',
        textNe: 'सहकारीलाई वार्षिक साधारणसभा र बाह्य लेखापरीक्षणबाट स्थायी छुट दिइएको',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'The Cooperatives Act, 2074 aligns regulation across local levels (within one palika), provinces (multi-palika within a province), and federal authorities (inter-provincial/central unions), enforces member-only savings/credit, 25% minimum Reserve Fund, 18% share dividend cap, and mandatory AGM/audit.',
    explanationNe:
      'सहकारी ऐन, २०७४ ले कार्यक्षेत्रअनुसार स्थानीय, प्रदेश र सङ्घीय नियमन, एक व्यक्ति एक मत, सदस्यकेन्द्रित कारोबार, खुद बचतको न्यूनतम २५% जगेडा कोष र अधिकतम १८% लाभांश सीमा तोकेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Cooperatives Act, 2074 BS',
    sourcePath: '/materials/cooperatives-act-2074.pdf',
  },
  {
    id: 'PSC-LAW-571',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Security',
    post: 'Section Officer / Inspector target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-SEC',
    topic: 'Paramilitary Security — Armed Police Force Act, 2058 BS',
    subtopicId: 'LAW-SEC-01',
    subtopic: 'Statutory Mandate (Border Security, Disaster Rescue, Riot & Key Installations)',
    question:
      'Under Section 6 of the **Armed Police Force Act, 2058 BS (सशस्त्र प्रहरी ऐन, २०५८)**, which cluster of core statutory mandates is assigned to Nepal’s Armed Police Force (APF) operating under the Ministry of Home Affairs?',
    questionNe:
      '**सशस्त्र प्रहरी ऐन, २०५८** को दफा ६ बमोजिम गृह मन्त्रालयअन्तर्गत रहने सशस्त्र प्रहरी बल, नेपाललाई तोकिएका मुख्य कानुनी कार्यक्षेत्रहरू कुन हुन्?',
    options: [
      {
        key: 'A',
        text: 'Prosecuting civil tax cases and drafting municipal building bylaws',
        textNe: 'देवानी कर मुद्दा चलाउने र नगरपालिकाको भवन निर्माण आचारसंहिता बनाउने',
      },
      {
        key: 'B',
        text: 'Auditing commercial banks and issuing diplomatic passports abroad',
        textNe: 'वाणिज्य बैंकको लेखापरीक्षण गर्ने र विदेशमा कूटनीतिक राहदानी जारी गर्ने',
      },
      {
        key: 'C',
        text: 'Replacing the Supreme Court judiciary during provincial elections',
        textNe: 'प्रदेश निर्वाचनका समयमा सर्वोच्च अदालतको न्यायिक भूमिका प्रतिस्थापन गर्ने',
      },
      {
        key: 'D',
        text: 'Border security & customs/revenue security assistance, control of armed struggle/terrorist/separatist activities, riot control beyond civil police capacity, disaster rescue/relief, and protection of vital installations/VIPs as designated by Government of Nepal',
        textNe: 'सीमा सुरक्षा तथा भन्सार/राजस्व सुरक्षा सहयोग, सशस्त्र सङ्घर्ष/आतङ्कवादी/विखण्डनकारी गतिविधि नियन्त्रण, दङ्गा नियन्त्रण, विपद् उद्धार तथा महत्त्वपूर्ण प्रतिष्ठान र अति विशिष्ट व्यक्तिको सुरक्षा',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Enacted in 2058 BS (2001), Section 6 of the Armed Police Force Act designates the APF as a specialized paramilitary force for border security, revenue/customs support, counter-terrorism/armed insurgency control, riot suppression, disaster search-and-rescue, and VIP/key infrastructure protection.',
    explanationNe:
      'सशस्त्र प्रहरी ऐन, २०५८ को दफा ६ ले सशस्त्र प्रहरी बललाई सीमा सुरक्षा, भन्सार/राजस्व सहायता, सशस्त्र सङ्घर्ष/आतङ्कवाद नियन्त्रण, दङ्गा नियन्त्रण, विपद् उद्धार र महत्त्वपूर्ण प्रतिष्ठान सुरक्षाको जिम्मेवारी तोकेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Armed Police Force Act, 2058 BS',
    sourcePath: '/materials/apf-act-2058.pdf',
  },
  {
    id: 'PSC-LAW-572',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Constitutional Law',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-SEC',
    topic: 'Defence Governance — Nepal Army Act, 2063 BS & Art. 267',
    subtopicId: 'LAW-SEC-02',
    subtopic: 'National Security Council Recommendation, Presidential Mobilization & 1-Month Ratification',
    question:
      'Under **Article 267 of the Constitution of Nepal** read with the **Nepal Army Act, 2063 BS (सैनिक ऐन, २०६३)**, who serves as Supreme Commander-in-Chief and what procedural check governs military mobilization during war, external aggression, or armed rebellion?',
    questionNe:
      'नेपालको संविधानको **धारा २६७** र **सैनिक ऐन, २०६३** बमोजिम नेपाली सेनाको परमाधिपति को रहन्छन् तथा युद्ध, बाह्य आक्रमण वा सशस्त्र विद्रोहको अवस्थामा सेना परिचालन गर्दा कस्तो संवैधानिक प्रक्रिया पूरा गर्नुपर्छ?',
    options: [
      {
        key: 'A',
        text: 'The Prime Minister is Supreme Commander and mobilizes the Army without Cabinet or parliamentary notice',
        textNe: 'प्रधानमन्त्री परमाधिपति हुन्छन् र मन्त्रिपरिषद् वा संसद्लाई जानकारी नदिई सेना परिचालन गर्न पाउँछन्',
      },
      {
        key: 'B',
        text: 'Provincial Chief Ministers jointly order federal Army deployment subject to municipal approval',
        textNe: 'प्रदेश मुख्यमन्त्रीहरूले संयुक्त रूपमा स्थानीय तहको स्वीकृतिमा नेपाली सेना परिचालन गर्छन्',
      },
      {
        key: 'C',
        text: 'The President is Supreme Commander-in-Chief; mobilization (except disaster management) is declared by the President upon recommendation of the National Security Council and decision of the Government of Nepal (Council of Ministers), and must be ratified by the House of Representatives within 1 month',
        textNe: 'राष्ट्रपति परमाधिपति रहन्छन्; विपद् व्यवस्थापनबाहेक सेना परिचालन राष्ट्रिय सुरक्षा परिषद्को सिफारिसमा नेपाल सरकार (मन्त्रिपरिषद्) को निर्णयबमोजिम राष्ट्रपतिबाट घोषणा हुन्छ र घोषणा भएको १ महिनाभित्र प्रतिनिधिसभाबाट अनुमोदन हुनुपर्छ',
      },
      {
        key: 'D',
        text: 'The Chief Justice commands military operations and seeks ratification from the National Assembly within 6 months',
        textNe: 'प्रधानन्यायाधीशले सैन्य अपरेसनको नेतृत्व गरी ६ महिनाभित्र राष्ट्रियसभाबाट अनुमोदन गराउँछन्',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Article 267(2) designates the President as Supreme Commander-in-Chief of the Nepal Army. Under Art. 267(6), mobilization for grave threats (excluding disaster relief) occurs by Presidential declaration on NSC recommendation and Cabinet decision, requiring House of Representatives endorsement within 1 month.',
    explanationNe:
      'संविधानको धारा २६७ अनुसार राष्ट्रपति नेपाली सेनाको परमाधिपति हुन्छन्। विपद् बाहेकको अवस्थामा राष्ट्रिय सुरक्षा परिषद्को सिफारिस र मन्त्रिपरिषद्को निर्णयमा राष्ट्रपतिबाट सेना परिचालनको घोषणा भई १ महिनाभित्र प्रतिनिधिसभाबाट अनुमोदन हुनुपर्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Constitution of Nepal Art. 266–267 & Nepal Army Act, 2063 BS',
    sourcePath: '/materials/nepal-army-act-2063.pdf',
  },
  {
    id: 'PSC-LAW-573',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Constitutional Law',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-CONST',
    topic: 'Directive Principles, Policies & Obligations — Part 4',
    subtopicId: 'LAW-CONST-49',
    subtopic: 'Article 49 (Guiding Framework), Article 55 (Non-Justiciability) & Article 53 (Annual Report)',
    question:
      'Regarding **Part 4 (Articles 49–55) — Directive Principles, Policies and Obligations of the State** in the Constitution of Nepal, which legal distinction correctly captures **Articles 49, 53, and 55**?',
    questionNe:
      'नेपालको संविधानको **भाग ४ (धारा ४९–५५)** अन्तर्गत राज्यका निर्देशक सिद्धान्त, नीति तथा दायित्वसम्बन्धी **धारा ४९, ५३ र ५५** को सही संवैधानिक व्याख्या कुन हो?',
    options: [
      {
        key: 'A',
        text: 'Every policy under Article 51 can be directly enforced through a contempt petition in a District Court',
        textNe: 'धारा ५१ का प्रत्येक नीतिउपर जिल्ला अदालतमा सोझै अवहेलना मुद्दा दायर गरी कार्यान्वयन गराउन सकिन्छ',
      },
      {
        key: 'B',
        text: 'While Article 55 bars raising any court question over whether Part 4 matters have been implemented (non-justiciable), Article 49 makes them the fundamental guiding framework for governance, and Article 53 obligates the Government of Nepal to submit an annual implementation report to the Federal Parliament via the President',
        textNe: 'धारा ५५ ले यस भागको कार्यान्वयनबारे अदालतमा प्रश्न उठाउन नपाइने (अदालतीय प्रवर्तनीयता नहुने) व्यवस्था गरे तापनि धारा ४९ ले यिनलाई राज्य सञ्चालनको मुख्य मार्गनिर्देशन मानेको छ र धारा ५३ ले नेपाल सरकारले राष्ट्रपतिमार्फत सङ्घीय संसद्मा वार्षिक प्रतिवेदन पेस गर्नुपर्ने दायित्व तोकेको छ',
      },
      {
        key: 'C',
        text: 'Part 4 binds only Provincial Governments and excludes the Federal Cabinet',
        textNe: 'भाग ४ प्रदेश सरकारलाई मात्र लागू हुन्छ र सङ्घीय मन्त्रिपरिषद्लाई बाध्यकारी हुँदैन',
      },
      {
        key: 'D',
        text: 'The Election Commission evaluates Part 4 implementation annually and dissolves Parliament for non-compliance',
        textNe: 'निर्वाचन आयोगले वार्षिक मूल्याङ्कन गरी कार्यान्वयन नभएमा संसद् विघटन गर्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Part 4 balances aspirational governance with judicial restraint: Article 49 treats Directive Principles and Policies as the guiding roadmap of the State; Article 55 excludes direct judicial enforcement; Article 53 mandates an annual progress report laid before Parliament through the President, monitored by parliamentary committees (Art. 54).',
    explanationNe:
      'संविधानको धारा ५५ अनुसार भाग ४ का विषय कार्यान्वयन भए/नभएको भनी अदालतमा प्रश्न उठाउन पाइँदैन; तर धारा ४९ ले यसलाई राज्य सञ्चालनको आधारभूत मार्गनिर्देशन बनाएको छ र धारा ५३ बमोजिम राष्ट्रपतिमार्फत सङ्घीय संसद्मा वार्षिक प्रतिवेदन पेस गर्नुपर्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Constitution of Nepal — Part 4 (Articles 49–55)',
    sourcePath: '/materials/constitution-part4.pdf',
  },
  {
    id: 'PSC-LAW-574',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Constitutional Law',
    post: 'Section Officer / Parliament Service target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-CONST',
    topic: 'Accountability of Constitutional Commissions — Article 293',
    subtopicId: 'LAW-CONST-293',
    subtopic: 'Parliamentary Monitoring & Evaluation of Constitutional Bodies (Excl. NHRC Exclusion Clarification)',
    question:
      'Which accountability mechanism does **Article 293 of the Constitution of Nepal** establish over the Chiefs and Officials of Constitutional Bodies (such as CIAA, Auditor General, PSC, Election Commission, etc.)?',
    questionNe:
      'नेपालको संविधानको **धारा २९३** ले संवैधानिक निकायका प्रमुख र पदाधिकारीहरू (जस्तै अख्तियार, महालेखापरीक्षक, लोक सेवा आयोग, निर्वाचन आयोग आदि) माथि कुन उत्तरदायित्व प्रणाली स्थापित गरेको छ?',
    options: [
      {
        key: 'A',
        text: 'The Cabinet Secretary conducts confidential annual performance appraisals and may dismiss commissioners by executive order',
        textNe: 'मन्त्रिपरिषद् सचिवले गोप्य कार्यसम्पादन मूल्याङ्कन गरी कार्यकारी आदेशबाट पदमुक्त गर्न सक्ने',
      },
      {
        key: 'B',
        text: 'Constitutional bodies report exclusively to the Supreme Court Registrar',
        textNe: 'संवैधानिक निकायहरू केवल सर्वोच्च अदालतका रजिस्ट्रारप्रति उत्तरदायी हुने',
      },
      {
        key: 'C',
        text: 'Provincial Governors directly supervise and alter the budgets of federal constitutional commissions',
        textNe: 'प्रदेश प्रमुखहरूले सङ्घीय संवैधानिक निकायको बजेट र कामको प्रत्यक्ष सुपरिवेक्षण गर्ने',
      },
      {
        key: 'D',
        text: 'The Chiefs and Officials of Constitutional Bodies are accountable and responsible to the Federal Parliament, and Committees of the House of Representatives may monitor and evaluate their work (other than the National Human Rights Commission under the original text / specific proviso) and give necessary directives or suggestions',
        textNe: 'संवैधानिक निकायका प्रमुख र पदाधिकारीहरू सङ्घीय संसद्प्रति उत्तरदायी र जवाफदेही हुने, तथा प्रतिनिधिसभाका समितिहरूले (राष्ट्रिय मानव अधिकार आयोगबाहेक अन्यको कामको) अनुगमन तथा मूल्याङ्कन गरी आवश्यक निर्देशन वा रायसल्लाह दिन सक्ने',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Article 293 ("Monitoring and Evaluation of Constitutional Bodies") establishes democratic accountability without executive interference: heads and officials of constitutional bodies are answerable to the Federal Parliament, and House of Representatives committees monitor/evaluate their functioning (specifically carving out NHRC to protect Paris Principles independence) and issue necessary directives/advice.',
    explanationNe:
      'संविधानको धारा २९३ अनुसार संवैधानिक निकायका प्रमुख र पदाधिकारी सङ्घीय संसद्प्रति उत्तरदायी हुन्छन् र प्रतिनिधिसभाका समितिहरूले (राष्ट्रिय मानव अधिकार आयोगबाहेकको हकमा) अनुगमन तथा मूल्याङ्कन गरी आवश्यक निर्देशन वा रायसल्लाह दिन सक्छन्।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Constitution of Nepal — Article 293',
    sourcePath: '/materials/constitution-art293.pdf',
  },
  {
    id: 'PSC-LAW-575',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Judicial Service',
    post: 'Section Officer / Judicial Officer target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-CIV',
    topic: 'Contract Remedies — Muluki Civil Code, 2074 BS',
    subtopicId: 'LAW-CIV-01',
    subtopic: 'Specific Performance (यथार्थ परिपालना), Damages, Quantum Meruit & Injunction',
    question:
      'Under **Part 5, Chapter 6 (Remedies for Breach of Contract)** of the **Muluki Civil Code, 2074 BS (मुलुकी देवानी संहिता, २०७४)**, when is a court empowered to order **Specific Performance (यथार्थ परिपालना)** rather than limiting relief to monetary damages?',
    questionNe:
      '**मुलुकी देवानी संहिता, २०७४** (करार उल्लङ्घनसम्बन्धी उपचार) बमोजिम अदालतले मौद्रिक क्षतिपूर्ति मात्र नदिएर करारको **यथार्थ परिपालना (Specific Performance)** गराउन कहिले आदेश दिन सक्छ?',
    options: [
      {
        key: 'A',
        text: 'Even when monetary compensation would provide complete and adequate relief for ordinary fungible goods',
        textNe: 'साधारण बजारमा सजिलै पाइने वस्तुमा मौद्रिक क्षतिपूर्ति पर्याप्त हुने अवस्थामा समेत',
      },
      {
        key: 'B',
        text: 'Even for contracts requiring personal artistic skill or forced personal service against a person’s will',
        textNe: 'व्यक्तिगत कला वा इच्छाविपरीत व्यक्तिगत सेवा लिनुपर्ने करारमा समेत',
      },
      {
        key: 'C',
        text: 'When actual monetary compensation would NOT be reasonable and adequate (e.g., unique immovable property/heritage items), PROVIDED the contract does NOT involve purely personal skill/qualification, cannot be lawfully performed, or the aggrieved party itself is unwilling to perform its reciprocal promise',
        textNe: 'करार उल्लङ्घनबाट भएको नोक्सानीको वास्तविक क्षतिपूर्ति मौद्रिक रकमबाट उचित र पर्याप्त नहुने अवस्थामा (जस्तै अद्वितीय अचल सम्पत्ति), तर व्यक्तिगत सीप/योग्यतामा आधारित सेवा, कानुनतः असम्भव कार्य वा पीडित पक्ष स्वयंले दायित्व पूरा गर्न नचाहेको अवस्थामा बाहेक',
      },
      {
        key: 'D',
        text: 'Only in criminal prosecution cases transferred by the Attorney General',
        textNe: 'महान्यायाधिवक्ताले पठाएका फौजदारी मुद्दाहरूमा मात्र',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Section 536 of the Muluki Civil Code, 2074 mirrors classic equitable contract jurisprudence: specific performance is ordered when damages are inadequate (e.g., land/unique property), but barred where damages suffice, performance requires personal skill/agency, impossibility exists, or the plaintiff has not performed/is not ready to perform reciprocal obligations.',
    explanationNe:
      'मुलुकी देवानी संहिता, २०७४ को दफा ५३६ अनुसार क्षतिपूर्ति रकम पर्याप्त नहुने अवस्थामा यथार्थ परिपालनाको आदेश दिन सकिन्छ; तर व्यक्तिगत योग्यता/सीपमा आधारित काम, क्षतिपूर्ति नै पर्याप्त हुने अवस्था वा वादी स्वयंले आफ्नो दायित्व पूरा गर्न नचाहेको अवस्थामा यस्तो आदेश दिइँदैन।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Muluki Civil Code, 2074 BS — Section 536',
    sourcePath: '/materials/muluki-civil-code-2074.pdf',
  },
  {
    id: 'PSC-LAW-576',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Revenue & Land',
    post: 'Section Officer / Malpot Officer target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-LAND',
    topic: 'Land Records & Registration — Land Revenue Act, 2034 BS',
    subtopicId: 'LAW-LAND-01',
    subtopic: 'Malpot Office Records (Moth/Lagat), Dakhil Kharij, Rokka & Public Land Protection',
    question:
      'Under the **Land Revenue Act, 2034 BS (मालपोत ऐन, २०३४)**, which key statutory functions are discharged by the **Land Revenue Office (मालपोत कार्यालय)** regarding land ownership records and public land protection?',
    questionNe:
      '**मालपोत ऐन, २०३४** बमोजिम **मालपोत कार्यालय** ले जग्गाको अभिलेख, स्वामित्व हस्तान्तरण र सरकारी/सार्वजनिक जग्गा संरक्षणका सन्दर्भमा निर्वाह गर्ने मुख्य कानुनी कार्यहरू कुन हुन्?',
    options: [
      {
        key: 'A',
        text: 'Issuing municipal building permits and collecting national Value Added Tax',
        textNe: 'नगरपालिकाको नक्सा पास गर्ने र राष्ट्रिय मूल्य अभिवृद्धि कर असुल गर्ने',
      },
      {
        key: 'B',
        text: 'Maintaining official landholder registers (*Moth/Lagat*), registering deeds and executing ownership mutation (*Dakhil Kharij*), imposing/releasing encumbrance freezes (*Rokka*), and cancelling unlawful registration of government/public (*Sarkari/Sarbajanik*) land (Section 24)',
        textNe: 'जग्गाधनी स्रेस्ता (मोठ/लगत) अद्यावधिक राख्ने, लिखत रजिस्ट्रेसन तथा दाखिल खारेज गर्ने, रोक्का/फुकुवा गर्ने, र दफा २४ बमोजिम सरकारी वा सार्वजनिक जग्गा व्यक्ति विशेषका नाममा दर्ता भएको पाइएमा दर्ता बदर गर्ने',
      },
      {
        key: 'C',
        text: 'Adjudicating Supreme Court constitutional writs on land ceiling disputes',
        textNe: 'जग्गा हदबन्दीसम्बन्धी सर्वोच्च अदालतको संवैधानिक रिटको अन्तिम सुनुवाइ गर्ने',
      },
      {
        key: 'D',
        text: 'Conducting national geological mineral exploration surveys',
        textNe: 'राष्ट्रिय भूगर्भ तथा खनिज अन्वेषण सर्वेक्षण सञ्चालन गर्ने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'The Land Revenue Act, 2034 BS governs the Malpot Office’s core land-administration powers: maintaining Moth/Darta registers, registering transfers and Dakhil Kharij (mutation), recording Rokka (collateral/court holds), and Section 24 authority declaring void any private registration of Sarkari or Sarbajanik land.',
    explanationNe:
      'मालपोत ऐन, २०३४ अनुसार मालपोत कार्यालयले मोठ/श्रेस्ता राख्ने, लिखत पारित तथा दाखिल खारेज गर्ने, रोक्का/फुकुवा राख्ने र दफा २४ बमोजिम सरकारी/सार्वजनिक जग्गा अनधिकृत रूपमा दर्ता भएको पाइएमा बदर गर्ने अधिकार प्रयोग गर्दछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Land Revenue Act, 2034 BS',
    sourcePath: '/materials/land-revenue-act-2034.pdf',
  },
  {
    id: 'PSC-LAW-577',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Infrastructure Governance',
    post: 'Section Officer / Administrative Officer target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-LAND',
    topic: 'Eminent Domain — Land Acquisition Act, 2034 BS',
    subtopicId: 'LAW-LAND-02',
    subtopic: 'Public Purpose, Compensation Fixation Committee (CDO) & Return of Unused Land',
    question:
      'Under the **Land Acquisition Act, 2034 BS (जग्गा प्राप्ति ऐन, २०३४)**, who chairs the statutory **Compensation Fixation Committee (मुआब्जा निर्धारण समिति)** and what legal safeguard applies if acquired land is later NOT used for its stated public purpose?',
    questionNe:
      '**जग्गा प्राप्ति ऐन, २०३४** बमोजिम **मुआब्जा निर्धारण समिति** को अध्यक्षता कसले गर्दछन् र अधिग्रहण गरिएको जग्गा तोकिएको सार्वजनिक प्रयोजनमा प्रयोग नभएमा के कानुनी व्यवस्था छ?',
    options: [
      {
        key: 'A',
        text: 'Chaired by the Prime Minister; unused land is permanently auctioned to private real estate firms',
        textNe: 'प्रधानमन्त्रीको अध्यक्षतामा रहने; प्रयोग नभए निजी घरजग्गा कम्पनीलाई लिलाम गरिने',
      },
      {
        key: 'B',
        text: 'Chaired by the Land Reform Minister; no compensation is legally payable for agricultural plots',
        textNe: 'भूमिसुधार मन्त्रीको अध्यक्षतामा रहने; कृषि जग्गामा मुआब्जा नदिइने',
      },
      {
        key: 'C',
        text: 'Chaired by the District Judge; unused land automatically vests in the District Court Bar Association',
        textNe: 'जिल्ला न्यायाधीशको अध्यक्षतामा रहने; प्रयोग नभए बार एसोसिएसनको स्वामित्वमा जाने',
      },
      {
        key: 'D',
        text: 'Chaired by the Chief District Officer (CDO) (with Malpot Chief, Project Chief/Officer, and District Coordination Officer); if acquired land is unused for the specified purpose or surplus, Section 34 grants the original landowner a prior right to repurchase/return upon refunding the compensation received',
        textNe: 'प्रमुख जिल्ला अधिकारी (CDO) को अध्यक्षतामा रहने (मालपोत प्रमुख, आयोजना प्रमुख र जिल्ला समन्वय अधिकारीसमेत); दफा ३४ बमोजिम जुन प्रयोजनका लागि लिइएको हो सोमा आवश्यक नपरेमा वा बढी भएमा साविक जग्गाधनीले प्राप्त मुआब्जा फिर्ता गरी जग्गा फिर्ता पाउने अग्राधिकार रहने',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Under Section 13 of the Land Acquisition Act, 2034, the Compensation Fixation Committee is chaired by the CDO. Crucially, Section 34 protects property rights under Article 25: if acquired land is not needed or becomes surplus to the stated public purpose, it must be offered back to the previous owner upon refund of compensation.',
    explanationNe:
      'जग्गा प्राप्ति ऐन, २०३४ को दफा १३ अनुसार मुआब्जा निर्धारण समितिको अध्यक्ष प्रमुख जिल्ला अधिकारी हुन्छन्। साथै दफा ३४ बमोजिम जग्गा जुन प्रयोजनका लागि लिइएको हो सोमा आवश्यक नपरेमा मुआब्जा रकम फिर्ता बुझाई साविक धनीले नै फिर्ता पाउने व्यवस्था छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Land Acquisition Act, 2034 BS — Sections 13 & 34',
    sourcePath: '/materials/land-acquisition-act-2034.pdf',
  },
  {
    id: 'PSC-LAW-578',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Corporate Governance',
    post: 'Section Officer / Commerce Officer target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-COM',
    topic: 'Corporate Law — Companies Act, 2063 BS',
    subtopicId: 'LAW-COM-01',
    subtopic: 'Private vs Public Company Thresholds, OCR & Annual General Meeting Window',
    question:
      'Under the **Companies Act, 2063 BS (कम्पनी ऐन, २०६३)** (as amended in 2074 BS), which set of statutory parameters accurately distinguishes a **Private Company** from a **Public Company** and governs AGMs?',
    questionNe:
      '**कम्पनी ऐन, २०६३** (संशोधनसहित) बमोजिम **प्राइभेट कम्पनी**, **पब्लिक कम्पनी** र **वार्षिक साधारणसभा (AGM)** सम्बन्धी सही कानुनी मापदण्ड कुन हो?',
    options: [
      {
        key: 'A',
        text: 'Private company minimum 7 shareholders and unlimited public share offering; Public company max 50 shareholders',
        textNe: 'प्राइभेट कम्पनीमा न्यूनतम ७ सेयरधनी र सार्वजनिक निष्कासन खुला; पब्लिकमा अधिकतम ५० सेयरधनी',
      },
      {
        key: 'B',
        text: 'Both Private and Public companies must register with Nepal Rastra Bank and never hold AGMs',
        textNe: 'दुवै कम्पनी राष्ट्र बैंकमा दर्ता हुने र वार्षिक साधारणसभा गर्न नपर्ने',
      },
      {
        key: 'C',
        text: 'Private company: 1 to 101 shareholders (no public sale of shares/debentures); Public company: minimum 7 shareholders, no upper limit, min NPR 10 million paid-up capital; registered at the Office of the Company Registrar (OCR); Public company must hold its AGM within 6 months of fiscal year end',
        textNe: 'प्राइभेट कम्पनीमा १ देखि १०१ जनासम्म सेयरधनी (सर्वसाधारणलाई सेयर बेच्न नपाउने); पब्लिक कम्पनीमा न्यूनतम ७ र अधिकतम सीमा नरहेको तथा न्यूनतम रु. १ करोड चुक्ता पुँजी; कम्पनी रजिस्ट्रारको कार्यालय (OCR) मा दर्ता र पब्लिक कम्पनीले आर्थिक वर्ष समाप्त भएको ६ महिनाभित्र AGM गर्नुपर्ने',
      },
      {
        key: 'D',
        text: 'A single-shareholder company is legally prohibited in Nepal under Section 3',
        textNe: 'ऐनको दफा ३ ले नेपालमा एकल सेयरधनी भएको कम्पनी स्थापनामा पूर्ण प्रतिबन्ध लगाएको',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'The 2074 amendment raised a Private Company’s shareholder cap from 50 to 101 (1 minimum). A Public Company requires at least 7 founders, no maximum shareholder limit, and at least NPR 10 million (1 crore) paid-up capital, and under Section 76 must convene its Annual General Meeting within 6 months after expiry of each fiscal year.',
    explanationNe:
      'कम्पनी ऐन, २०६३ (२०७४ संशोधन) अनुसार प्राइभेट कम्पनीमा १ देखि १०१ जनासम्म सेयरधनी रहन्छन् भने पब्लिक कम्पनीमा न्यूनतम ७ सेयरधनी र न्यूनतम १ करोड चुक्ता पुँजी आवश्यक पर्दछ; पब्लिक कम्पनीले आर्थिक वर्ष समाप्त भएको ६ महिनाभित्र वार्षिक साधारणसभा गर्नुपर्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Companies Act, 2063 BS (Amended 2074)',
    sourcePath: '/materials/companies-act-2063.pdf',
  },
  {
    id: 'PSC-LAW-579',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Labour & Social Justice',
    post: 'Section Officer / Labour Officer target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-LAB',
    topic: 'Workplace Protections — Labour Act, 2074 BS',
    subtopicId: 'LAW-LAB-01',
    subtopic: 'Working Hours (8/48), Overtime (1.5x), Employment Types & Probation Period',
    question:
      'Which employment standards and working-hour limits are mandated by the **Labour Act, 2074 BS (श्रम ऐन, २०७४)** across private and formal enterprises in Nepal?',
    questionNe:
      '**श्रम ऐन, २०७४** ले नेपालका प्रतिष्ठान तथा श्रमिकहरूका लागि काम गर्ने समय, ओभरटाइम पारिश्रमिक र परीक्षणकाल सम्बन्धमा कस्तो न्यूनतम मापदण्ड तोकेको छ?',
    options: [
      {
        key: 'A',
        text: '12 hours/day normal shift, 1 year probation, and no overtime compensation required',
        textNe: 'दैनिक १२ घण्टा सामान्य कार्यसमय, १ वर्ष परीक्षणकाल र अतिरिक्त समयको भत्ता नपाइने',
      },
      {
        key: 'B',
        text: 'Maximum 8 hours/day and 48 hours/week normal working hours (max 4 hrs/day & 24 hrs/week overtime paid at 1.5× basic wage), maximum 6-month probation period (Section 13), five employment forms (Regular, Work-based, Time-bound, Casual, Part-time), and universal applicability even from 1 worker',
        textNe: 'दैनिक अधिकतम ८ र साप्ताहिक ४८ घण्टा सामान्य कार्यसमय (अतिरिक्त समय दैनिक ४/साप्ताहिक २४ घण्टासम्म आधारभूत पारिश्रमिकको १.५ गुणा भुक्तानी), अधिकतम ६ महिना परीक्षणकाल (दफा १३), ५ प्रकारका रोजगारी र १ जना मात्र श्रमिक भए पनि ऐन लागू हुने',
      },
      {
        key: 'C',
        text: 'The Act applies only to factories employing 500 or more permanent workers',
        textNe: 'यो ऐन ५०० वा सोभन्दा बढी स्थायी कामदार भएका कारखानामा मात्र लागू हुने',
      },
      {
        key: 'D',
        text: 'Workers must waive gratuity and provident fund rights during their first five years',
        textNe: 'श्रमिकले पहिलो पाँच वर्ष उपदान र सञ्चय कोष अधिकार त्याग गर्नुपर्ने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Replacing the 2048 Act (which had a 10-worker threshold), the Labour Act, 2074 applies regardless of firm size (even 1 employee), sets 8 hrs/day and 48 hrs/week with 1.5× overtime pay (max 4 hrs/day, 24 hrs/week), limits probation to 6 months, and mandates PF/gratuity from Day 1.',
    explanationNe:
      'श्रम ऐन, २०७४ एक जना श्रमिक कार्यरत प्रतिष्ठानमा समेत लागू हुन्छ। यसले दैनिक ८ र साप्ताहिक ४८ घण्टा कार्यसमय, १.५ गुणा ओभरटाइम भत्ता (अधिकतम दैनिक ४/साप्ताहिक २४ घण्टा) र अधिकतम ६ महिना परीक्षणकालको व्यवस्था गरेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Labour Act, 2074 BS',
    sourcePath: '/materials/labour-act-2074.pdf',
  },
  {
    id: 'PSC-LAW-580',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Judicial & Foreign Affairs',
    post: 'Section Officer / Foreign Service target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-INT',
    topic: 'Cross-Border Criminal Cooperation — Extradition Act, 2070 BS',
    subtopicId: 'LAW-INT-01',
    subtopic: 'Double Criminality, Rule of Specialty & Political/Capital Offence Bars',
    question:
      'Under Nepal’s **Extradition Act, 2070 BS (सुपुर्दगी ऐन, २०७०)**, which foundational international criminal-law safeguards MUST be satisfied before Nepal surrenders a requested person to a foreign state?',
    questionNe:
      'नेपालको **सुपुर्दगी ऐन, २०७०** बमोजिम कुनै विदेशी राज्यको अनुरोधमा अभियुक्त वा कसुरदारलाई सुपुर्दगी गर्नुअघि कुन अन्तर्राष्ट्रिय फौजदारी कानुनी मापदण्डहरू पूरा हुनुपर्दछ?',
    options: [
      {
        key: 'A',
        text: 'Nepal extradites Nepalese citizens automatically for political speeches without judicial hearing',
        textNe: 'नेपाली नागरिकलाई राजनीतिक अभिव्यक्तिसम्बन्धी कसुरमा न्यायिक सुनुवाइबिनै स्वतः सुपुर्दगी गरिने',
      },
      {
        key: 'B',
        text: 'Extradition requires only a municipal mayor’s letter regardless of offence severity',
        textNe: 'कसुरको गम्भीरता नहेरी नगर प्रमुखको सिफारिस मात्रले सुपुर्दगी हुने',
      },
      {
        key: 'C',
        text: 'A surrendered person may be tried by the requesting state for any unrelated past offence without restriction',
        textNe: 'अनुरोध गर्ने राज्यले सुपुर्दगी गरिएको व्यक्तिलाई अन्य जुनसुकै असम्बन्धित मुद्दामा समेत कारबाही गर्न पाउने',
      },
      {
        key: 'D',
        text: 'Dual/Double Criminality (punishable with ≥1 year imprisonment under BOTH states’ laws), the Rule of Specialty (tried ONLY for the extradited offence), judicial scrutiny by the District Court/appeal, and mandatory refusal for political offences, non-extradition of Nepalese citizens (absent specific treaty/conditions), or risk of death penalty/torture unless assured otherwise',
        textNe: 'दोहोरो अपराधको सिद्धान्त (दुवै देशको कानुनमा कम्तीमा १ वर्ष कैद हुने कसुर), विशिष्टताको सिद्धान्त (सुपुर्दगी गरिएकै कसुरमा मात्र कारबाही), अदालतको न्यायिक परीक्षण, तथा राजनीतिक कसुर, नेपाली नागरिक (विशेष व्यवस्थाबाहेक) वा मृत्युदण्ड/यातनाको जोखिम भएमा सुपुर्दगी अस्वीकार हुने व्यवस्था',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'The Extradition Act, 2070 BS embeds classic extradition safeguards: Double Criminality (minimum 1-year custodial sentence in both jurisdictions), Rule of Specialty, non-extradition for political offences or torture/death-penalty exposure without commutation assurances, and District Court judicial verification.',
    explanationNe:
      'सुपुर्दगी ऐन, २०७० ले दोहोरो अपराध (कम्तीमा १ वर्ष कैद), विशिष्टताको सिद्धान्त (जुन कसुरमा सुपुर्दगी गरिएको हो सोहीमा मात्र मुद्दा), राजनीतिक कसुर र यातना/मृत्युदण्डको जोखिममा निषेध तथा जिल्ला अदालतको न्यायिक परीक्षणको व्यवस्था गरेको छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Extradition Act, 2070 BS',
    sourcePath: '/materials/extradition-act-2070.pdf',
  },
  {
    id: 'PSC-LAW-581',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Energy & Infrastructure',
    post: 'Section Officer / Engineering Service target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-ENR',
    topic: 'Hydropower Licensing — Electricity Act, 2049 BS',
    subtopicId: 'LAW-ENR-01',
    subtopic: 'Maximum License Tenures (Survey 5 yrs, Generation/Trans/Dist 50 yrs) & Royalty',
    question:
      'Under the **Electricity Act, 2049 BS (विद्युत् ऐन, २०४९)** (Sections 5 & 10), what are the maximum statutory license periods for **Electricity Survey** and **Generation/Transmission/Distribution**, and what happens at expiry when foreign investment exceeds 50%?',
    questionNe:
      '**विद्युत् ऐन, २०४९** (दफा ५ र १०) बमोजिम **विद्युत् सर्वेक्षण** तथा **उत्पादन/प्रसारण/वितरण अनुमतिपत्र** को अधिकतम अवधि कति हुन्छ र ५०% भन्दा बढी विदेशी लगानी भएको परियोजनाको अवधि सकिएपछि के हुन्छ?',
    options: [
      {
        key: 'A',
        text: 'Survey 20 years; Generation 10 years with permanent private land perpetuity regardless of foreign equity',
        textNe: 'सर्वेक्षण २० वर्ष; उत्पादन १० वर्ष र विदेशी स्वामित्व जति भए पनि सदाका लागि निजी नै रहने',
      },
      {
        key: 'B',
        text: 'Survey 1 year; Generation unlimited perpetual license without royalty to Government of Nepal',
        textNe: 'सर्वेक्षण १ वर्ष; उत्पादन रोयल्टीबिना नै असीमित अवधिका लागि दिइने',
      },
      {
        key: 'C',
        text: 'Maximum 5 years for Survey License; maximum 50 years for Generation, Transmission, or Distribution License; and a plant built with >50% foreign investment transfers free of charge to the Government of Nepal in good operating condition upon license expiry (BOOT principle)',
        textNe: 'सर्वेक्षण अनुमतिपत्र अधिकतम ५ वर्ष; उत्पादन, प्रसारण वा वितरण अनुमतिपत्र अधिकतम ५० वर्ष; तथा ५०% भन्दा बढी विदेशी लगानीबाट निर्मित परियोजना अवधि समाप्त भएपछि चालू अवस्थामा निःशुल्क नेपाल सरकारलाई हस्तान्तरण हुने',
      },
      {
        key: 'D',
        text: 'All hydropower projects above 1 MW are licensed solely by Rural Municipalities for 15 years',
        textNe: '१ मेगावाटभन्दा माथिका सबै जलविद्युत् आयोजना गाउँपालिकाले १५ वर्षका लागि मात्र इजाजत दिने',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Under Section 5 of the Electricity Act, 2049, a survey license cannot exceed 5 years and a generation/transmission/distribution license cannot exceed 50 years (typically 30–35 years in practice). Under Section 10, projects with >50% foreign investment revert free of cost to the Government of Nepal in good running condition upon expiry.',
    explanationNe:
      'विद्युत् ऐन, २०४९ को दफा ५ अनुसार सर्वेक्षण अनुमतिपत्र अधिकतम ५ वर्ष र उत्पादन/प्रसारण/वितरण अनुमतिपत्र अधिकतम ५० वर्षको हुन्छ। दफा १० अनुसार ५०% भन्दा बढी विदेशी लगानीको आयोजना अवधि सकिएपछि निःशुल्क नेपाल सरकारलाई हस्तान्तरण गर्नुपर्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Electricity Act, 2049 BS — Sections 5 & 10',
    sourcePath: '/materials/electricity-act-2049.pdf',
  },
  {
    id: 'PSC-LAW-582',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Constitutional Law',
    post: 'Section Officer / Judicial Officer target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-WRIT',
    topic: 'Extraordinary Writ Jurisdiction — Articles 133 & 144',
    subtopicId: 'LAW-WRIT-01',
    subtopic: 'Habeas Corpus, Mandamus, Prohibition, Certiorari & Quo Warranto Scope',
    question:
      'Regarding Nepal’s five classic constitutional **Writs** exercised by the **Supreme Court (Article 133)** and **High Courts (Article 144)**, which statements are **CORRECT**? *(Select all that apply)*',
    questionNe:
      'नेपालको संविधानको **धारा १३३ (सर्वोच्च अदालत)** र **धारा १४४ (उच्च अदालत)** अन्तर्गत जारी गरिने पाँचवटा संवैधानिक **रिट** हरूका सम्बन्धमा कुन कथनहरू **सही** छन्? *(मिल्ने सबै छान्नुहोस्)*',
    options: [
      {
        key: 'A',
        text: 'Habeas Corpus (बन्दीप्रत्यक्षीकरण) commands production of an unlawfully detained person before the court to examine detention legality and grant release',
        textNe: 'बन्दीप्रत्यक्षीकरण (Habeas Corpus) रिट गैरकानुनी थुनामा राखिएका व्यक्तिलाई अदालतसमक्ष उपस्थित गराई थुनामुक्त गर्न जारी गरिन्छ',
      },
      {
        key: 'B',
        text: 'Mandamus (परमादेश) directs a public authority/official to perform a mandatory statutory duty they failed or refused to discharge',
        textNe: 'परमादेश (Mandamus) रिट सार्वजनिक पद वा निकायलाई कानुनबमोजिम पूरा गर्नुपर्ने कर्तव्य पालना गर्न आदेश दिन जारी गरिन्छ',
      },
      {
        key: 'C',
        text: 'Certiorari (उत्प्रेषण) is used solely to question how a Minister acquired parliamentary seat, whereas Quo Warranto quashes lower court judgments',
        textNe: 'उत्प्रेषण (Certiorari) रिट केवल मन्त्रीको योग्यता सोध्न प्रयोग हुन्छ भने अधिकारपृच्छा (Quo Warranto) ले तल्लो अदालतको फैसला बदर गर्छ',
      },
      {
        key: 'D',
        text: 'Prohibition (प्रतिषेध) prevents a lower court/quasi-judicial body from exceeding jurisdiction BEFORE final decision, Certiorari (उत्प्रेषण) quashes an ultra vires decision ALREADY rendered, and Quo Warranto (अधिकारपृच्छा) challenges a person’s legal authority to hold a public office',
        textNe: 'प्रतिषेध (Prohibition) ले निर्णय हुनुअघि नै क्षेत्राधिकार नाघ्न रोक्छ, उत्प्रेषण (Certiorari) ले क्षेत्राधिकारविपरीत भइसकेको निर्णय बदर गर्छ, र अधिकारपृच्छा (Quo Warranto) ले सार्वजनिक पद धारण गर्ने कानुनी अधिकारको वैधता प्रश्न गर्छ',
      },
    ],
    correct_options: ['A', 'B', 'D'],
    is_multi_select: true,
    explanation:
      'Statements A, B, and D accurately state Nepal’s writ jurisprudence under Articles 133 and 144. Statement C reverses Certiorari and Quo Warranto: Certiorari quashes completed unlawful judicial/quasi-judicial acts, whereas Quo Warranto requires a public officeholder to show lawful entitlement to office.',
    explanationNe:
      'कथन A, B र D सही छन्। कथन C गलत छ किनकि भइसकेको गैरकानुनी वा क्षेत्राधिकारविपरीतको निर्णय बदर गर्ने रिट उत्प्रेषण (Certiorari) हो भने सार्वजनिक पद धारण गर्ने वैधता सोध्ने रिट अधिकारपृच्छा (Quo Warranto) हो।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Constitution of Nepal — Articles 133(2) & 144(1)',
    sourcePath: '/materials/constitution-writs.pdf',
  },
];

export const EXTRA_BATCH20_PLANNING_AND_IQ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'PSC-PLN-648',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & Quantitative Aptitude',
    post: 'Section Officer / Economist / Planning Officer target',
    paper: 'Paper I & III: Development Economics & Governance',
    subject: 'Development Planning & Economics',
    topicId: 'PLN-DEV',
    topic: 'UNDP Human Development Indices',
    subtopicId: 'PLN-DEV-31',
    subtopic: 'Gender Development Index (GDI) — Female-to-Male HDI Ratio & Equality Groups',
    question:
      'How does the United Nations Development Programme (UNDP) construct the **Gender Development Index (GDI)**, introduced alongside the HDI?',
    questionNe:
      'संयुक्त राष्ट्रसङ्घीय विकास कार्यक्रम (UNDP) ले मानव विकास सूचकाङ्कसँगै प्रयोग गर्ने **लैङ्गिक विकास सूचकाङ्क (Gender Development Index - GDI)** कसरी गणना गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'As the percentage of women parliamentarians divided by national GDP growth',
        textNe: 'संसद्मा महिला प्रतिशतलाई कुल गार्हस्थ्य उत्पादन वृद्धिदरले भाग गरेर',
      },
      {
        key: 'B',
        text: 'As the difference between female literacy rate and total population density',
        textNe: 'महिला साक्षरता दर र कुल जनघनत्वबीचको अन्तरका रूपमा',
      },
      {
        key: 'C',
        text: 'As the ratio of female HDI to male HDI (GDI = HDI_female / HDI_male), measuring gender gaps across longevity, education, and estimated earned income (where 1.000 indicates full parity)',
        textNe: 'महिला र पुरुषका लागि छुट्टाछुट्टै गणना गरिएको मानव विकास सूचकाङ्कको अनुपात (GDI = HDI_female / HDI_male) का रूपमा, जसले आयु, शिक्षा र अनुमानित आर्जित आयमा लैङ्गिक समानता (१.००० = पूर्ण समानता) मापन गर्छ',
      },
      {
        key: 'D',
        text: 'As maternal mortality per 100,000 births minus Gini coefficient',
        textNe: 'मातृ मृत्युदरबाट गिनी गुणांक घटाएर निकालिने सूचकका रूपमा',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'GDI directly compares female and male human development achievements: GDI = Female HDI / Male HDI across the same three HDI dimensions (health, education, command over economic resources). Countries are grouped into Groups 1–5 by absolute deviation from parity (1.0).',
    explanationNe:
      'लैङ्गिक विकास सूचकाङ्क (GDI) महिला मानव विकास सूचकाङ्क र पुरुष मानव विकास सूचकाङ्कबीचको अनुपात (HDI_female / HDI_male) हो। यसको मान १.००० हुनुले महिला र पुरुषबीच पूर्ण लैङ्गिक विकास समानता रहेको जनाउँछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'UNDP Human Development Report — Technical Notes (GDI)',
    sourcePath: '/materials/development-planning-16th-plan.pdf',
  },
  {
    id: 'PSC-PLN-649',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & Quantitative Aptitude',
    post: 'Section Officer / Economist / Planning Officer target',
    paper: 'Paper I & III: Development Economics & Governance',
    subject: 'Development Planning & Economics',
    topicId: 'PLN-DEV',
    topic: 'Distributional Human Development Measurement',
    subtopicId: 'PLN-DEV-32',
    subtopic: 'Inequality-Adjusted HDI (IHDI) & Atkinson Inequality Metric',
    question:
      'What does the **Inequality-Adjusted Human Development Index (IHDI)** reveal when compared with a country’s headline **HDI**?',
    questionNe:
      'कुनै देशको नियमित मानव विकास सूचकाङ्क (**HDI**) सँग तुलना गर्दा **असमानता समायोजित मानव विकास सूचकाङ्क (IHDI)** ले के दर्शाउँछ?',
    options: [
      {
        key: 'A',
        text: 'IHDI always exceeds HDI whenever income inequality is high',
        textNe: 'आय असमानता उच्च हुँदा IHDI सधैँ HDI भन्दा बढी हुन्छ',
      },
      {
        key: 'B',
        text: 'IHDI adjusts HDI exclusively for international exchange-rate inflation',
        textNe: 'IHDI ले केवल विदेशी विनिमय दरको मुद्रास्फीति मात्र समायोजन गर्छ',
      },
      {
        key: 'C',
        text: 'IHDI measures only carbon emissions per capita without health or schooling',
        textNe: 'IHDI ले स्वास्थ्य र शिक्षा नसमेटेर प्रतिव्यक्ति कार्बन उत्सर्जन मात्र मापन गर्छ',
      },
      {
        key: 'D',
        text: 'IHDI discounts each HDI dimension (health, education, income) using the Atkinson inequality measure; under perfect equality IHDI = HDI, whereas inequality makes IHDI < HDI and (1 − IHDI/HDI) quantifies the percentage loss in human development due to inequality',
        textNe: 'IHDI ले स्वास्थ्य, शिक्षा र आय प्रत्येक आयामलाई एटकिन्सन (Atkinson) असमानता मापनमार्फत घटाउँछ; पूर्ण समानतामा IHDI = HDI हुन्छ भने असमानता हुँदा IHDI < HDI भई (1 − IHDI/HDI) ले असमानताका कारण भएको मानव विकास क्षति देखाउँछ',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Because HDI is a national average, it masks internal disparities. IHDI uses the distribution-sensitive Atkinson family (ε = 1) geometric mean across dimensions: HDI represents "potential" human development if distributed equally, and IHDI shows the "actual" level realized.',
    explanationNe:
      'HDI ले औसत स्थिति मात्र देखाउने हुँदा आन्तरिक असमानता समेट्न IHDI प्रयोग गरिन्छ। एटकिन्सन असमानता मापनका कारण असमानता भएमा IHDI सधैँ HDI भन्दा कम हुन्छ र यी दुईबीचको अन्तरले असमानताजन्य मानव विकास क्षति जनाउँछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'UNDP — Inequality-Adjusted HDI Methodology',
    sourcePath: '/materials/development-planning-16th-plan.pdf',
  },
  {
    id: 'PSC-PLN-650',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & Quantitative Aptitude',
    post: 'Section Officer / Economist / Environment Planning target',
    paper: 'Paper I & III: Development Economics & Governance',
    subject: 'Development Planning & Economics',
    topicId: 'PLN-ENV',
    topic: 'Growth & Environment Nexus',
    subtopicId: 'PLN-ENV-01',
    subtopic: 'Environmental Kuznets Curve (EKC) — Inverted-U Pollution vs Per Capita Income',
    question:
      'What hypothesis does the **Environmental Kuznets Curve (EKC)** propose regarding economic growth and environmental degradation?',
    questionNe:
      'आर्थिक वृद्धि र वातावरणीय ह्रासबीचको सम्बन्धबारे **वातावरणीय कुज्नेट्स वक्र (Environmental Kuznets Curve - EKC)** ले कुन परिकल्पना प्रस्तुत गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'Environmental pollution declines linearly from the very first dollar of industrialization',
        textNe: 'औद्योगीकरणको सुरुवाती अवस्थाबाटै वातावरणीय प्रदूषण सिधा रेखामा घट्दै जान्छ',
      },
      {
        key: 'B',
        text: 'An inverted-U relationship: environmental degradation initially rises with per capita income during early industrialization, reaches a turning point, and subsequently declines at higher income levels due to cleaner technology, service shifts, and stricter regulation',
        textNe: 'उल्टो अंग्रेजी अक्षर U (Inverted-U) आकारको सम्बन्ध: प्रारम्भिक औद्योगीकरणसँगै प्रतिव्यक्ति आय बढ्दा प्रदूषण बढ्छ, एक मोड (Turning point) मा पुगेपछि उच्च आय, स्वच्छ प्रविधि र कडा नियमनका कारण घट्न थाल्छ',
      },
      {
        key: 'C',
        text: 'Per capita GDP and local air pollution have zero statistical relationship across all stages',
        textNe: 'प्रतिव्यक्ति आय र स्थानीय वायु प्रदूषणबीच विकासका कुनै चरणमा सम्बन्ध हुँदैन',
      },
      {
        key: 'D',
        text: 'Only agrarian economies emit greenhouse gases while industrial economies have zero emissions',
        textNe: 'कृषि अर्थतन्त्रले मात्र हरितगृह ग्यास उत्सर्जन गर्छ तर औद्योगिक अर्थतन्त्रमा शून्य हुन्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Adapted from Simon Kuznets’ 1955 income-inequality inverted-U curve by Grossman & Krueger (1991), the EKC hypothesizes scale/composition/technique effects: local pollutants (SO₂, particulates) often follow an inverted-U against income, though global stock pollutants like CO₂ remain contested.',
    explanationNe:
      'वातावरणीय कुज्नेट्स वक्र (EKC) अनुसार आर्थिक विकासको प्रारम्भिक चरणमा आय बढेसँगै प्रदूषण बढ्छ तर निश्चित आयस्तर नाघेपछि प्रविधि सुधार, सेवा क्षेत्रको विस्तार र नीतिगत नियमनले वातावरणीय ह्रास घट्दै जान्छ (उल्टो U आकार)।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Environmental Economics — Grossman & Krueger (EKC)',
    sourcePath: '/materials/development-planning-16th-plan.pdf',
  },
  {
    id: 'PSC-PLN-651',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & Quantitative Aptitude',
    post: 'Section Officer / Central Bank & Trade Officer target',
    paper: 'Paper I & III: Development Economics & Governance',
    subject: 'Development Planning & Economics',
    topicId: 'PLN-INT',
    topic: 'Exchange Rate & Balance of Payments Theory',
    subtopicId: 'PLN-INT-05',
    subtopic: 'Marshall–Lerner Condition (Sum of Export + Import Elasticities > 1)',
    question:
      'Under the **Marshall–Lerner Condition** in international economics, when will a real currency depreciation/devaluation improve a country’s trade balance starting from initial trade balance?',
    questionNe:
      'अन्तर्राष्ट्रिय अर्थशास्त्रको **मार्सल–लर्नर सर्त (Marshall–Lerner Condition)** अनुसार सन्तुलित व्यापारको अवस्थाबाट मुद्रा अवमूल्यन गर्दा देशको व्यापार सन्तुलनमा कहिले सुधार आउँछ?',
    options: [
      {
        key: 'A',
        text: 'When both export and import demand are completely price-inelastic (sum equals 0)',
        textNe: 'निर्यात र आयात दुवैको माग मूल्य लोच पूर्णतः बेलोचदार (योगफल ०) हुँदा',
      },
      {
        key: 'B',
        text: 'When the sum of price elasticities of export demand and import demand equals exactly 0.5',
        textNe: 'निर्यात र आयातको माग मूल्य लोचको योगफल ठीक ०.५ हुँदा',
      },
      {
        key: 'C',
        text: 'When the sum of the absolute price elasticities of demand for exports (|ε_x|) and imports (|ε_m|) is greater than 1 (|ε_x| + |ε_m| > 1)',
        textNe: 'निर्यात मागको मूल्य लोच र आयात मागको मूल्य लोचको निरपेक्ष मानको योगफल १ भन्दा बढी (|ε_x| + |ε_m| > 1) हुँदा',
      },
      {
        key: 'D',
        text: 'Only when central bank reserve requirements are fixed at 100%',
        textNe: 'केन्द्रीय बैंकको अनिवार्य नगद मौज्दात १००% तोकिएको बेलामा मात्र',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Assuming infinite supply elasticities and initial zero trade deficit, devaluation raises export volumes and cuts import volumes enough to outweigh costlier imports (valuation effect) if and only if |ε_x| + |ε_m| > 1. Short-run inelasticity often causes the initial "J-curve" dip before improvement.',
    explanationNe:
      'मार्सल–लर्नर सर्तअनुसार मुद्रा अवमूल्यनबाट निर्यात परिमाण बढ्ने र आयात परिमाण घट्ने प्रभावले आयात महँगो पर्ने प्रभावलाई जित्न निर्यात र आयातको माग मूल्य लोचको निरपेक्ष योगफल १ भन्दा ठूलो (|ε_x| + |ε_m| > 1) हुनुपर्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'International Economics — Marshall–Lerner Condition',
    sourcePath: '/materials/development-planning-16th-plan.pdf',
  },
  {
    id: 'PSC-PLN-652',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & Quantitative Aptitude',
    post: 'Section Officer / Central Bank & Trade Officer target',
    paper: 'Paper I & III: Development Economics & Governance',
    subject: 'Development Planning & Economics',
    topicId: 'PLN-INT',
    topic: 'International Monetary Architecture',
    subtopicId: 'PLN-INT-06',
    subtopic: 'Triffin Dilemma — Global Reserve Currency Liquidity vs Confidence Paradox',
    question:
      'What structural tension inside the Bretton Woods and fiat-reserve monetary system did economist Robert Triffin identify as the **Triffin Dilemma**?',
    questionNe:
      'अर्थशास्त्री रोबर्ट ट्रिफिनले अन्तर्राष्ट्रिय मौद्रिक प्रणालीमा औँल्याएको **ट्रिफिन द्विविधा (Triffin Dilemma)** ले कुन संरचनात्मक विरोधाभासलाई जनाउँछ?',
    options: [
      {
        key: 'A',
        text: 'The conflict between agricultural tariffs and industrial patent expiry dates',
        textNe: 'कृषि भन्सार दर र औद्योगिक पेटेन्ट अवधिबीचको द्वन्द्व',
      },
      {
        key: 'B',
        text: 'The trade-off between minimum wage laws and municipal property tax rates',
        textNe: 'न्यूनतम ज्याला कानुन र स्थानीय सम्पत्ति कर दरबीचको सम्बन्ध',
      },
      {
        key: 'C',
        text: 'Why small open economies cannot raise income taxes during fiscal surplus years',
        textNe: 'बजेट बचत भएको वर्षमा साना अर्थतन्त्रले आयकर बढाउन नसक्नुको कारण',
      },
      {
        key: 'D',
        text: 'The country issuing the global reserve currency faces an inherent conflict: supplying enough liquidity for world trade growth requires running persistent external deficits, which over time erodes confidence in the reserve currency’s gold convertibility/stability',
        textNe: 'विश्वव्यापी सञ्चित मुद्रा (Reserve Currency) जारी गर्ने देशले विश्व व्यापारका लागि पर्याप्त तरलता दिन निरन्तर चालु/बाह्य घाटा बेहोर्नुपर्छ, तर निरन्तर घाटाले दीर्घकालमा सोही मुद्राप्रतिको विश्वास र स्थिरतामा क्षय ल्याउने अन्तरनिहित विरोधाभास',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Formulated in 1960 regarding the US dollar under Bretton Woods, the Triffin Dilemma explains why a national currency acting as global reserve creates tension between short-term global liquidity provision (requiring deficits/foreign dollar accumulation) and long-term confidence in its backing/value.',
    explanationNe:
      'ट्रिफिन द्विविधाअनुसार कुनै एक देशको राष्ट्रिय मुद्रालाई विश्वको प्रमुख सञ्चित मुद्रा बनाउँदा विश्व अर्थतन्त्रको तरलता आवश्यकता पूरा गर्न घाटा बेहोर्नुपर्ने र त्यसै घाटाले दीर्घकालमा मुद्राको विश्वसनीयता कमजोर बनाउने विरोधाभास उत्पन्न हुन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'International Monetary Economics — Triffin (1960)',
    sourcePath: '/materials/development-planning-16th-plan.pdf',
  },
  {
    id: 'PSC-PLN-653',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & Quantitative Aptitude',
    post: 'Section Officer / Central Bank & Finance target',
    paper: 'Paper I & III: Development Economics & Governance',
    subject: 'Development Planning & Economics',
    topicId: 'PLN-MAC',
    topic: 'Monetary Economics — Interest Rates & Inflation',
    subtopicId: 'PLN-MAC-18',
    subtopic: 'Fisher Equation (Nominal = Real + Expected Inflation) & Fisher Effect',
    question:
      'According to the **Fisher Equation** named after Irving Fisher, if an economy’s real interest rate (`r`) is `4%` and expected annual inflation (`πᵉ`) is `5%`, what are the approximate and exact nominal interest rates (`i`)?',
    questionNe:
      'अर्भिङ फिसरको **फिसर समीकरण (Fisher Equation)** अनुसार यदि कुनै अर्थतन्त्रमा वास्तविक ब्याजदर (`r`) `४%` र अपेक्षित वार्षिक मुद्रास्फीति (`πᵉ`) `५%` छ भने सन्निकट र यथार्थ मौद्रिक ब्याजदर (`i`) क्रमशः कति हुन्छन्?',
    options: [
      {
        key: 'A',
        text: 'Approximate 1.0%; exact 1.20%',
        textNe: 'सन्निकट १.०%; यथार्थ १.२०%',
      },
      {
        key: 'B',
        text: 'Approximate 9.0% (r + πᵉ); exact 9.20% via (1 + i) = (1 + r)(1 + πᵉ) = 1.04 × 1.05 − 1',
        textNe: 'सन्निकट ९.०% (r + πᵉ); यथार्थ ९.२०% [(1 + i) = (1 + r)(1 + πᵉ) = १.०४ × १.०५ − १]',
      },
      {
        key: 'C',
        text: 'Approximate 20.0%; exact 20.40%',
        textNe: 'सन्निकट २०.०%; यथार्थ २०.४०%',
      },
      {
        key: 'D',
        text: 'Approximate 4.5%; exact 4.55%',
        textNe: 'सन्निकट ४.५%; यथार्थ ४.५५%',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Exact Fisher identity: (1 + i) = (1 + r)(1 + πᵉ) ⇒ i = r + πᵉ + r·πᵉ. Here 0.04 + 0.05 = 0.09 (9.0% approx), and exact i = 1.04 × 1.05 − 1 = 1.092 − 1 = 0.092 = 9.20%.',
    explanationNe:
      'फिसर समीकरण (1 + i) = (1 + r)(1 + πᵉ) अनुसार सन्निकट दर r + πᵉ = ४% + ५% = ९.०% हुन्छ भने यथार्थ दर (१.०४ × १.०५) − १ = ०.०९२ अर्थात् ९.२०% हुन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Macroeconomics — Fisher Equation',
    sourcePath: '/materials/development-planning-16th-plan.pdf',
  },
  {
    id: 'PSC-PLN-654',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & Quantitative Aptitude',
    post: 'Section Officer / Economist target',
    paper: 'Paper I & III: Development Economics & Governance',
    subject: 'Development Planning & Economics',
    topicId: 'PLN-MAC',
    topic: 'Intertemporal Consumption Theories',
    subtopicId: 'PLN-MAC-19',
    subtopic: 'Friedman Permanent Income Hypothesis (PIH) & Modigliani Life-Cycle Hypothesis (LCH)',
    question:
      'Regarding intertemporal consumption smoothing under **Milton Friedman’s Permanent Income Hypothesis (PIH)** and **Franco Modigliani’s Life-Cycle Hypothesis (LCH)**, which statements are **CORRECT**? *(Select all that apply)*',
    questionNe:
      '**मिल्टन फ्रिडम्यानको स्थायी आय परिकल्पना (PIH)** र **फ्र्याङ्को मोदिग्लियानीको जीवनचक्र परिकल्पना (LCH)** सम्बन्धी कुन कथनहरू **सही** छन्? *(मिल्ने सबै छान्नुहोस्)*',
    options: [
      {
        key: 'A',
        text: 'Under PIH, households base steady consumption primarily on long-run expected "permanent income" (Y_P) rather than volatile short-run "transitory income" (Y_T)',
        textNe: 'PIH अनुसार घरपरिवारले उपभोग निर्णय अस्थायी आय उतारचढावको सट्टा दीर्घकालीन अपेक्षित "स्थायी आय" (Permanent Income) का आधारमा गर्दछन्',
      },
      {
        key: 'B',
        text: 'Both PIH and LCH predict that temporary windfall bonuses immediately raise current consumption by 100% (MPC = 1.0)',
        textNe: 'PIH र LCH दुवैले अस्थायी बोनस प्राप्त हुनासाथ चालू उपभोग शतप्रतिशत (MPC = १.०) ले बढ्ने भविष्यवाणी गर्दछन्',
      },
      {
        key: 'C',
        text: 'Under LCH, individuals borrow/save across youth, peak-earning middle age, and retirement dis-saving to maintain relatively smooth lifetime consumption, making wealth (W) a key consumption determinant',
        textNe: 'LCH अनुसार व्यक्तिले युवावस्था, कमाउने उमेर र निवृत्त उमेरबीच बचत र खर्च समायोजन गरी जीवनभरि उपभोग सन्तुलित राख्छन्, जसमा सम्पत्ति (Wealth) प्रमुख तत्त्व हुन्छ',
      },
      {
        key: 'D',
        text: 'Both theories explain why cross-sectional MPC out of current income is lower than the long-run aggregate APC, resolving Kuznets’ consumption puzzle',
        textNe: 'यी दुवै सिद्धान्तले अल्पकालीन सीमान्त उपभोग प्रवृत्ति (MPC) दीर्घकालीन औसत उपभोग प्रवृत्ति (APC) भन्दा कम हुनुको कारण स्पष्ट पार्दै कुज्नेट्सको उपभोग पजल समाधान गर्दछन्',
      },
    ],
    correct_options: ['A', 'C', 'D'],
    is_multi_select: true,
    explanation:
      'Statements A, C, and D accurately summarize PIH and LCH. Statement B is false: both theories imply a very low marginal propensity to consume out of temporary/windfall income (saved to smooth future periods), whereas permanent income changes produce a near-one MPC.',
    explanationNe:
      'कथन A, C र D सही छन्। कथन B गलत छ किनकि स्थायी आय र जीवनचक्र दुवै सिद्धान्तअनुसार अस्थायी वा आकस्मिक आयको ठूलो हिस्सा उपभोग नगरी भविष्यका लागि बचत गरिन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Macroeconomics — Consumption Theories (PIH & LCH)',
    sourcePath: '/materials/development-planning-16th-plan.pdf',
  },
  {
    id: 'PSC-PLN-655',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & Quantitative Aptitude',
    post: 'Section Officer / Economist target',
    paper: 'Paper I & III: Development Economics & Governance',
    subject: 'Development Planning & Economics',
    topicId: 'PLN-MIC',
    topic: 'Consumer Demand Theory — Slutsky Equation',
    subtopicId: 'PLN-MIC-08',
    subtopic: 'Decomposition of Marshallian Price Effect into Substitution & Income Effects',
    question:
      'What fundamental consumer-theory relationship does the **Slutsky Equation** express when the price (`p_i`) of good `i` changes?',
    questionNe:
      'कुनै वस्तु `i` को मूल्य (`p_i`) परिवर्तन हुँदा सूक्ष्म अर्थशास्त्रको **स्लट्स्की समीकरण (Slutsky Equation)** ले के आधारभूत सम्बन्ध व्यक्त गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'Total demand equals fixed capital stock multiplied by the central bank repo rate',
        textNe: 'कुल माग स्थिर पुँजी मौज्दात र केन्द्रीय बैंकको रिपो दरको गुणनफल बराबर हुन्छ',
      },
      {
        key: 'B',
        text: 'Only monopoly firms experience income effects while competitive consumers face zero substitution effect',
        textNe: 'एकाधिकार फर्ममा मात्र आय प्रभाव देखिन्छ र प्रतिस्पर्धी उपभोक्तामा प्रतिस्थापन प्रभाव शून्य हुन्छ',
      },
      {
        key: 'C',
        text: 'The total Marshallian price effect (∂x_i/∂p_i) decomposes into the Hicksian Substitution Effect along constant utility (∂h_i/∂p_i ≤ 0) MINUS the Income Effect weighted by quantity consumed (−x_i · ∂x_i/∂m)',
        textNe: 'कुल मार्सलियन मूल्य प्रभाव (∂x_i/∂p_i) दुई भागमा विभक्त हुन्छ: स्थिर उपयोगिताको हिक्सियन प्रतिस्थापन प्रभाव (∂h_i/∂p_i ≤ 0) र उपभोग परिमाणले गुणन गरिएको आय प्रभाव (−x_i · ∂x_i/∂m)',
      },
      {
        key: 'D',
        text: 'Consumer utility strictly equals producer marginal cost divided by elasticity',
        textNe: 'उपभोक्ता उपयोगिता सधैँ उत्पादकको सीमान्त लागतलाई लोचले भाग गर्दा आउने मान बराबर हुन्छ',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'The Slutsky equation ∂x_i(p,m)/∂p_j = ∂h_i(p,u)/∂p_j − x_j · ∂x_i(p,m)/∂m links observable Marshallian demand to unobservable Hicksian (compensated) demand: own substitution effect is always non-positive, explaining normal goods (SE and IE reinforce) vs inferior/Giffen goods (negative IE opposes SE).',
    explanationNe:
      'स्लट्स्की समीकरणले कुल मूल्य प्रभावलाई प्रतिस्थापन प्रभाव (सधैँ ऋणात्मक वा शून्य) र आय प्रभावमा विभाजन गरी सामान्य वस्तु, न्यूनतम् (Inferior) वस्तु तथा गिफेन वस्तुको माग व्यवहारको व्याख्या गर्दछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Microeconomic Theory — Slutsky Decomposition',
    sourcePath: '/materials/development-planning-16th-plan.pdf',
  },
  {
    id: 'PSC-PLN-656',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & Quantitative Aptitude',
    post: 'Section Officer / Project Planning Officer target',
    paper: 'Paper I & III: Development Economics & Governance',
    subject: 'Development Planning & Economics',
    topicId: 'PLN-PRJ',
    topic: 'Project Appraisal & Network Scheduling',
    subtopicId: 'PLN-PRJ-04',
    subtopic: 'Benefit–Cost Ratio (BCR > 1) & Critical Path Method (Zero-Slack Longest Path)',
    question:
      'In public-sector project appraisal and scheduling, what do an economic **Benefit–Cost Ratio (BCR)** and the **Critical Path Method (CPM)** respectively indicate?',
    questionNe:
      'सार्वजनिक परियोजना मूल्याङ्कन र समय तालिका निर्माणमा आर्थिक **लाभ–लागत अनुपात (BCR)** र **क्रिटिकल पाथ मेथड (CPM)** ले क्रमशः के जनाउँछन्?',
    options: [
      {
        key: 'A',
        text: 'BCR < 1 accepts the project; the Critical Path is the shortest path with maximum slack time',
        textNe: 'BCR < १ हुँदा परियोजना छनोट गरिन्छ र क्रिटिकल पाथ सर्वाधिक अतिरिक्त समय (Slack) भएको छोटो बाटो हो',
      },
      {
        key: 'B',
        text: 'BCR compares nominal revenue to taxes only; CPM tracks exclusively post-completion maintenance',
        textNe: 'BCR ले कर र मौद्रिक राजस्व मात्र दाँज्छ भने CPM ले निर्माणपछिको मर्मत मात्र हेर्छ',
      },
      {
        key: 'C',
        text: 'BCR ignores discounting across project years while CPM omits task precedence dependencies',
        textNe: 'BCR ले समय छुट (Discounting) लाई बेवास्ता गर्छ र CPM ले कार्यहरूको पूर्वशर्त सम्बन्ध छोड्छ',
      },
      {
        key: 'D',
        text: 'A standalone project is economically viable when discounted PV(Benefits)/PV(Costs) yields BCR > 1 (NPV > 0), while in a CPM network the Critical Path is the LONGEST-duration activity sequence with zero total float/slack determining the minimum project completion duration',
        textNe: 'वर्तमान मूल्यमा आधारित PV(लाभ)/PV(लागत) अर्थात् BCR > १ (NPV > ०) हुँदा परियोजना आर्थिक रूपले उपयुक्त ठहरिन्छ; र CPM नेटवर्कमा शून्य फ्लोट/स्ल्याक भएको सबैभन्दा लामो कार्यशृङ्खला क्रिटिकल पाथ हो जसले परियोजना सम्पन्न हुने न्यूनतम अवधि निर्धारण गर्छ',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'In cost-benefit analysis, discounting both social benefits and costs by the social discount rate gives BCR = PV(B)/PV(C), where BCR > 1 is equivalent to NPV > 0. In CPM scheduling, any delay on a zero-float Critical Path activity directly delays overall project completion.',
    explanationNe:
      'परियोजना मूल्याङ्कनमा लाभ र लागतको वर्तमान मूल्य अनुपात BCR > १ हुनुले NPV सकारात्मक भई परियोजना सम्भाव्य रहेको जनाउँछ। CPM मा शून्य फ्लोट भएको सबैभन्दा लामो कार्यमार्ग नै क्रिटिकल पाथ हो, जसको कुनै कार्य ढिलो भए सम्पूर्ण परियोजना पछि धकेलिन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'NPC Project Appraisal Guidelines & Project Scheduling',
    sourcePath: '/materials/development-planning-16th-plan.pdf',
  },
  {
    id: 'PSC-PLN-657',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & Quantitative Aptitude',
    post: 'Section Officer / Kharidar / Technical target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'IQ & Numerical Reasoning',
    topicId: 'IQ-MIX',
    topic: 'Alligation & Mixture Ratio',
    subtopicId: 'IQ-MIX-01',
    subtopic: 'Adding Pure Water to Alter Milk-to-Water Ratio',
    question:
      'A `60-litre` mixture of milk and water contains milk and water in the ratio `3 : 2`. How many litres of **pure water** must be added so that the new ratio of milk to water becomes `3 : 5`?',
    questionNe:
      'दूध र पानीको `६० लिटर` मिश्रणमा दूध र पानीको अनुपात `३ : २` छ। उक्त मिश्रणमा दूध र पानीको अनुपात `३ : ५` बनाउन कति लिटर **शुद्ध पानी** थप्नुपर्ला?',
    options: [
      { key: 'A', text: '24 litres', textNe: '२४ लिटर' },
      { key: 'B', text: '30 litres', textNe: '३० लिटर' },
      { key: 'C', text: '36 litres', textNe: '३६ लिटर' },
      { key: 'D', text: '42 litres', textNe: '४२ लिटर' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Initial milk = 60 × (3/5) = 36 litres; initial water = 60 × (2/5) = 24 litres. Since milk remains 36 litres (= 3 parts) and water must become 5 parts in the new 3:5 ratio, 1 part = 36/3 = 12 litres, so final water = 5 × 12 = 60 litres. Water to add = 60 − 24 = 36 litres.',
    explanationNe:
      'सुरुमा दूध = ६० × (३/५) = ३६ लिटर र पानी = ६० × (२/५) = २४ लिटर छ। दूधको मात्रा ३६ लिटर (३ भाग) स्थिर रहँदा नयाँ अनुपात ३ : ५ बनाउन १ भाग = १२ लिटरअनुसार कुल पानी ५ × १२ = ६० लिटर हुनुपर्छ। तसर्थ थप्नुपर्ने पानी = ६० − २४ = ३६ लिटर।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC IQ & Quantitative Reasoning Set',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-658',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & Quantitative Aptitude',
    post: 'Section Officer / Kharidar / Technical target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'IQ & Numerical Reasoning',
    topicId: 'IQ-TSD',
    topic: 'Boats & Streams Speed',
    subtopicId: 'IQ-TSD-04',
    subtopic: 'Finding Still-Water Boat Speed & Stream Velocity from Downstream/Upstream Times',
    question:
      'A boat travels `42 km` downstream in `3 hours` and returns the same `42 km` upstream in `7 hours`. What are the speed of the boat in still water and the speed of the river stream?',
    questionNe:
      'एउटा डुङ्गा नदीको बहावसँगै (Downstream) `४२ कि.मि.` दूरी `३ घण्टा` मा पार गर्छ र बहावविपरीत (Upstream) सोही `४२ कि.मि.` दूरी `७ घण्टा` मा फर्कन्छ। स्थिर पानीमा डुङ्गाको गति र नदीको बहाव गति क्रमशः कति हुन्?',
    options: [
      { key: 'A', text: '12 km/h and 2 km/h', textNe: '१२ कि.मि./घण्टा र २ कि.मि./घण्टा' },
      { key: 'B', text: '10 km/h and 4 km/h', textNe: '१० कि.मि./घण्टा र ४ कि.मि./घण्टा' },
      { key: 'C', text: '9 km/h and 5 km/h', textNe: '९ कि.मि./घण्टा र ५ कि.मि./घण्टा' },
      { key: 'D', text: '11 km/h and 3 km/h', textNe: '११ कि.मि./घण्टा र ३ कि.मि./घण्टा' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Downstream speed D = 42/3 = 14 km/h. Upstream speed U = 42/7 = 6 km/h. Boat speed in still water = (D + U)/2 = (14 + 6)/2 = 10 km/h. Stream speed = (D − U)/2 = (14 − 6)/2 = 4 km/h.',
    explanationNe:
      'बहावसँगै गति (D) = ४२/३ = १४ कि.मि./घण्टा र बहावविपरीत गति (U) = ४२/७ = ६ कि.मि./घण्टा। स्थिर पानीमा डुङ्गाको गति = (१४+६)/२ = १० कि.मि./घण्टा र नदीको बहाव गति = (१४−६)/२ = ४ कि.मि./घण्टा।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC IQ & Quantitative Reasoning Set',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-659',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & Quantitative Aptitude',
    post: 'Section Officer / Kharidar / Technical target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'IQ & Numerical Reasoning',
    topicId: 'IQ-PIP',
    topic: 'Pipes & Cisterns',
    subtopicId: 'IQ-PIP-01',
    subtopic: 'Two Inlet Pipes & One Outlet Drain Pipe Operating Together',
    question:
      'Inlet Pipe A can fill an empty reservoir in `12 hours`, Inlet Pipe B can fill it in `15 hours`, and Drain Pipe C can empty the full reservoir in `20 hours`. If all three pipes are opened simultaneously when the reservoir is empty, in how many hours will it be completely full?',
    questionNe:
      'पाइप A ले खाली ट्याङ्की `१२ घण्टा` मा र पाइप B ले `१५ घण्टा` मा भर्दछन्, जबकि निकास पाइप C ले भरिएको ट्याङ्की `२० घण्टा` मा खाली गर्दछ। ट्याङ्की खाली रहेको अवस्थामा तीनवटै पाइप एकैसाथ खोलिएमा ट्याङ्की कति घण्टामा पूर्ण रूपमा भरिनेछ?',
    options: [
      { key: 'A', text: '6 hours', textNe: '६ घण्टा' },
      { key: 'B', text: '8 hours', textNe: '८ घण्टा' },
      { key: 'C', text: '12 hours', textNe: '१२ घण्टा' },
      { key: 'D', text: '10 hours', textNe: '१० घण्टा' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Net hourly fill fraction = 1/12 + 1/15 − 1/20. Using LCM(12, 15, 20) = 60: (5 + 4 − 3)/60 = 6/60 = 1/10 of the tank per hour. Hence, the tank fills completely in 10 hours.',
    explanationNe:
      'तीनवटै पाइप खोल्दा १ घण्टामा भरिने भाग = १/१२ + १/१५ − १/२० = (५ + ४ − ३)/६० = ६/६० = १/१० भाग। तसर्थ पूरै ट्याङ्की भरिन १० घण्टा लाग्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC IQ & Quantitative Reasoning Set',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-660',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & Quantitative Aptitude',
    post: 'Section Officer / Kharidar / Technical target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'IQ & Numerical Reasoning',
    topicId: 'IQ-CLK',
    topic: 'Clock Angle Reasoning',
    subtopicId: 'IQ-CLK-01',
    subtopic: 'Smaller Angle Between Hour and Minute Hands at 3:40',
    question:
      'On a standard 12-hour analog clock, what is the smaller angle between the **hour hand** and the **minute hand** at **3:40**?',
    questionNe:
      'साधारण १२ घण्टे घडीमा ठीक **३:४०** बज्दा **घण्टा सुई** र **मिनेट सुई** बीच बन्ने सानो कोण कति डिग्री हुन्छ?',
    options: [
      { key: 'A', text: '120°', textNe: '१२०°' },
      { key: 'B', text: '125°', textNe: '१२५°' },
      { key: 'C', text: '130°', textNe: '१३०°' },
      { key: 'D', text: '140°', textNe: '१४०°' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Angle θ = |30H − 5.5M| = |30(3) − 5.5(40)| = |90° − 220°| = 130°. Since 130° < 180°, the smaller angle between the hands at 3:40 is 130°.',
    explanationNe:
      'सूत्र θ = |30H − 5.5M| प्रयोग गर्दा |३०(३) − ५.५(४०)| = |९० − २२०| = १३०° हुन्छ (१८०° भन्दा कम भएकाले यही सानो कोण हो)।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC IQ & Quantitative Reasoning Set',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-661',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & Quantitative Aptitude',
    post: 'Section Officer / Kharidar / Technical target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'IQ & Numerical Reasoning',
    topicId: 'IQ-CAL',
    topic: 'Calendar Odd-Days Logic',
    subtopicId: 'IQ-CAL-01',
    subtopic: 'Day of Week Across Leap-Year February (Jan 15, 2024 to Apr 10, 2024)',
    question:
      'If **January 15, 2024** fell on a **Monday**, which day of the week was **April 10, 2024** (noting that 2024 is a leap year)?',
    questionNe:
      'यदि **सन् २०२४ जनवरी १५** का दिन **सोमबार** परेको थियो भने **सन् २०२४ अप्रिल १०** का दिन हप्ताको कुन बार परेको थियो? (सन् २०२४ अधिक वर्ष हो)',
    options: [
      { key: 'A', text: 'Tuesday', textNe: 'मङ्गलबार' },
      { key: 'B', text: 'Wednesday', textNe: 'बुधबार' },
      { key: 'C', text: 'Thursday', textNe: 'बिहीबार' },
      { key: 'D', text: 'Friday', textNe: 'शुक्रबार' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Remaining days in Jan = 31 − 15 = 16; Feb (leap year 2024) = 29; Mar = 31; Apr = 10. Total days = 16 + 29 + 31 + 10 = 86 days. Dividing 86 by 7 leaves remainder 2 odd days (86 = 12×7 + 2). Monday + 2 days = Wednesday.',
    explanationNe:
      'जनवरीमा बाँकी १६ दिन + फेब्रुअरी (अधिक वर्ष) २९ दिन + मार्च ३१ दिन + अप्रिल १० दिन = जम्मा ८६ दिन। ८६ लाई ७ ले भाग गर्दा शेष २ दिन (Odd Days) बाँकी रहन्छ। सोमबार + २ दिन = बुधबार।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC IQ & Quantitative Reasoning Set',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-662',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & Quantitative Aptitude',
    post: 'Section Officer / Kharidar / Technical target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'IQ & Numerical Reasoning',
    topicId: 'IQ-CMB',
    topic: 'Combinatorics — Committee Selection',
    subtopicId: 'IQ-CMB-01',
    subtopic: 'Forming a 5-Member Committee with At Least 3 Women from 6 Men and 4 Women',
    question:
      'From a pool of `6 men` and `4 women`, an evaluation committee of `5 members` must be constituted such that **at least 3 women** are included. How many distinct committees are possible?',
    questionNe:
      '`६ जना पुरुष` र `४ जना महिला` मध्येबाट **कम्तीमा ३ जना महिला** अनिवार्य रहने गरी `५ सदस्यीय` मूल्याङ्कन समिति कति तरिकाले गठन गर्न सकिन्छ?',
    options: [
      { key: 'A', text: '56', textNe: '५६' },
      { key: 'B', text: '60', textNe: '६०' },
      { key: 'C', text: '72', textNe: '७२' },
      { key: 'D', text: '66', textNe: '६६' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'At least 3 women means either (3 women & 2 men) or (4 women & 1 man): C(4,3)×C(6,2) + C(4,4)×C(6,1) = (4 × 15) + (1 × 6) = 60 + 6 = 66 distinct committees.',
    explanationNe:
      'कम्तीमा ३ महिला हुने दुई अवस्था: (३ महिला र २ पुरुष) = C(४,३)×C(६,२) = ४×१५ = ६०; तथा (४ महिला र १ पुरुष) = C(४,४)×C(६,१) = १×६ = ६। जम्मा तरिका = ६० + ६ = ६६।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC IQ & Quantitative Reasoning Set',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-663',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & Quantitative Aptitude',
    post: 'Section Officer / Kharidar / Technical target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'IQ & Numerical Reasoning',
    topicId: 'IQ-VEN',
    topic: 'Three-Set Inclusion–Exclusion',
    subtopicId: 'IQ-VEN-02',
    subtopic: 'Finding Candidates Who Failed All Three Subjects in a 3-Set Venn Survey',
    question:
      'Out of `120` candidates taking a mock exam: `65` passed Nepali (`N`), `55` passed English (`E`), and `45` passed IQ (`I`). Additionally, `25` passed both `N & E`, `20` passed both `E & I`, `15` passed both `N & I`, and `10` passed all three subjects. How many candidates failed **all three** subjects?',
    questionNe:
      'एक नमुना परीक्षामा सहभागी `१२०` परीक्षार्थीमध्ये `६५` जना नेपाली (`N`), `५५` जना अङ्ग्रेजी (`E`) र `४५` जना IQ (`I`) मा उत्तीर्ण भए। यदि `२५` जना `N र E` दुवैमा, `२०` जना `E र I` दुवैमा, `१५` जना `N र I` दुवैमा र `१०` जना तीनवटै विषयमा उत्तीर्ण भए भने **तीनवटै विषयमा अनुत्तीर्ण** हुने परीक्षार्थी कति छन्?',
    options: [
      { key: 'A', text: '15', textNe: '१५' },
      { key: 'B', text: '10', textNe: '१०' },
      { key: 'C', text: '5', textNe: '५' },
      { key: 'D', text: '0', textNe: '०' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'By inclusion–exclusion: |N ∪ E ∪ I| = 65 + 55 + 45 − (25 + 20 + 15) + 10 = 165 − 60 + 10 = 115 candidates passed at least one subject. Therefore, candidates failing all three = 120 − 115 = 5.',
    explanationNe:
      'कम्तीमा एक विषयमा उत्तीर्ण = ६५ + ५५ + ४५ − (२५ + २० + १५) + १० = १६५ − ६० + १० = ११५ जना। तसर्थ तीनवटै विषयमा अनुत्तीर्ण = १२० − ११५ = ५ जना।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC IQ & Quantitative Reasoning Set',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-664',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & Quantitative Aptitude',
    post: 'Section Officer / Technical IQ target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'IQ & Numerical Reasoning',
    topicId: 'IQ-CUB',
    topic: 'Spatial Cube Cutting',
    subtopicId: 'IQ-CUB-01',
    subtopic: '5×5×5 Painted Cube Face Counts (3-Face, 2-Face, 1-Face, 0-Face Cubes)',
    question:
      'A solid wooden cube of side `5 cm` is painted red on all six exterior faces and then sliced evenly into `125` smaller `1 cm` unit cubes (`5 × 5 × 5`). Which of the following counts of smaller cubes are **TRUE**? *(Select all that apply)*',
    questionNe:
      '`५ से.मि.` भुजा भएको ठोस घनका सबै छवटै बाहिरी सतहमा रातो रङ लगाई `१ से.मि.` का `१२५` वटा साना घन (`५ × ५ × ५`) मा काटिँदा कुन कथनहरू **सही** छन्? *(मिल्ने सबै छान्नुहोस्)*',
    options: [
      { key: 'A', text: 'Exactly 8 smaller cubes have 3 faces painted red', textNe: 'ठीक ८ वटा साना घनका ३ सतह रातो रङिएका हुन्छन्' },
      { key: 'B', text: 'Exactly 36 smaller cubes have 2 faces painted red', textNe: 'ठीक ३६ वटा साना घनका २ सतह रातो रङिएका हुन्छन्' },
      { key: 'C', text: 'Exactly 27 smaller cubes have 0 faces painted (completely unpainted interior)', textNe: 'ठीक २७ वटा साना घनका कुनै पनि सतह नरङिएको (० सतह) हुन्छ' },
      { key: 'D', text: 'Exactly 48 smaller cubes have 1 face painted red', textNe: 'ठीक ४८ वटा साना घनका १ सतह रातो रङिएको हुन्छ' },
    ],
    correct_options: ['A', 'B', 'C'],
    is_multi_select: true,
    explanation:
      'For an n×n×n painted cube with n = 5: 3 faces painted (corners) = 8 (A is true); 2 faces painted (edges) = 12(n−2) = 12×3 = 36 (B is true); 0 faces painted (interior) = (n−2)³ = 3³ = 27 (C is true); 1 face painted (face centers) = 6(n−2)² = 6×9 = 54 (not 48, so D is false). Check sum: 8 + 36 + 54 + 27 = 125.',
    explanationNe:
      'n = ५ का लागि: ३ सतह रङिएका (कुना) = ८ (A सही); २ सतह रङिएका (किनारा) = १२(५−२) = ३६ (B सही); ० सतह रङिएका (भित्री) = (५−२)³ = २७ (C सही); १ सतह रङिएका = ६(५−२)² = ५४ हुन्छ, ४८ होइन (D गलत)। जम्मा = ८ + ३६ + ५४ + २७ = १२५।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'PSC Spatial IQ & Cube Reasoning Set',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
];
