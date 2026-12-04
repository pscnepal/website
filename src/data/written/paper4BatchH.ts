import { p4Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';
const GG_PDF = '/materials/good-governance-act-2064.pdf';
const LGOA_PDF = '/materials/local-government-operation-act-2074.pdf';
const CS_PDF = '/materials/civil-service-act-2049.pdf';
const PF_PDF = '/materials/public-procurement-fiscal-act.pdf';
const CORR_PDF = '/materials/corruption-prevention-act-2059.pdf';
const ETA_PDF =
  'https://giwmscdnone.gov.np/media/pdf_upload/15.%20%E0%A4%B5%E0%A4%BF%E0%A4%A6%E0%A5%8D%E0%A4%AF%E0%A5%81%E0%A4%A4%E0%A5%80%E0%A4%AF%20(%E0%A4%87%E0%A4%B2%E0%A5%87%E0%A4%95%E0%A5%8D%E0%A4%9F%E0%A5%8D%E0%A4%B0%E0%A5%8B%E0%A4%A8%E0%A4%BF%E0%A4%95)%20%E0%A4%95%E0%A4%BE%E0%A4%B0%E0%A5%8B%E0%A4%AC%E0%A4%BE%E0%A4%B0%20%E0%A4%90%E0%A4%A8%2C%20%E0%A5%A8%E0%A5%A6%E0%A5%AC%E0%A5%A9_jkxllj0.pdf';

export const PAPER_4_BATCH_H_QUESTIONS: WrittenQuestion[] = [
  p4Q({
    id: 'PSC-WR-4190',
    subject: 'Case Study: Social Inclusion & Verification Ethics',
    marks: 5,
    questionType: 'Case Study',
    sourceTitle: 'Rights of Persons with Disabilities Act 2074 & Corruption Prevention Act 2059',
    sourcePath: CORR_PDF,
    en: {
      title: 'Case Study: Fraudulent Disability Card Submitted for Civil Service Quota & Allowance',
      question:
        'During final document verification for a recommended candidate under the 5% Disability Inclusive Quota, you—the Section Officer—notice the candidate walks briskly yet presents a "Red (Profound)" Disability ID card signed hastily by a former rural municipal staffer. How do you handle this ethically and lawfully?',
      introduction:
        'Affirmative-action quotas exist to empower genuinely disabled citizens; fake disability cards steal scarce rights from vulnerable individuals and taint meritocracy.',
      sections: [
        [
          '1. Lawful Pause & Independent Medical Board Re-Verification',
          'Do not reject arbitrarily on visual appearance (since certain severe conditions are non-visible), nor rubber-stamp a suspicious card; suspend appointment issuance temporarily and refer the candidate under **Rights of Persons with Disabilities Act 2074** rules to an independent **District/Tertiary Hospital Medical Board** for objective clinical re-assessment and verify issuing-ledger authenticity.',
        ],
        [
          '2. Merit Protection, Prosecution & Future Guardrails',
          'If clinical evaluation confirms fraud, cancel the quota recommendation via PSC rules, notify the issuing municipality to revoke the fake card, recover any drawn allowances, and forward forged-document charges (*Kirte* & Sec. 16 false-credential offence) to CIAA/Police—while installing QR-verified central disability registries.',
        ],
      ],
      conclusion:
        'Independent medical re-verification protects non-visible legitimate claimants while decisively weeding out quota fraudsters.',
    },
    ne: {
      title: 'प्रकरण अध्ययन: आरक्षण र भत्ताका लागि नक्कली अपाङ्गता परिचयपत्र पेस भएको अवस्था',
      question:
        'अपाङ्गता समावेशी कोटाबाट सिफारिस एक उम्मेदवारको प्रमाणपत्र रुजु गर्दा शारीरिक रूपमा पूर्ण तन्दुरुस्त देखिने तर "रातो (पूर्ण अशक्त)" कार्ड पेस गरेको पाइयो । अधिकृतको रूपमा कानुनी र नैतिक कदम के लिनुहुन्छ ?',
      introduction:
        'समावेशी कोटा वास्तविक अपाङ्गता भएका नागरिकको संवैधानिक हक हो; नक्कली कार्डले वास्तविक हकदारमाथि अन्याय गर्दछ ।',
      sections: [
        [
          '१. नियुक्ति स्थगन र स्वतन्त्र मेडिकल बोर्डबाट पुनःपरीक्षण',
          'बाहिरी चालढालकै भरमा एकतर्फी खारेज नगरी (केही गम्भीर अपाङ्गता अदृश्य हुन सक्ने हुँदा) तत्काल नियुक्ति रोकी **अपाङ्गता अधिकार ऐन २०७४** बमोजिम **जिल्ला/प्रादेशिक अस्पतालको मेडिकल बोर्ड** मा स्वास्थ्य परीक्षण तथा जारी गर्ने पालिकाको ढड्डा रुजु गराउने ।',
        ],
        [
          '२. सिफारिस बदर, अख्तियार/प्रहरी कारबाही र प्रणाली सुधार',
          'नक्कली प्रमाणित भएमा लोक सेवा नियमअनुसार नियुक्ति रद्द गरी कार्ड खारेज गराउने, सरकारी सुविधा लिएको भए असुलउपर गरी कीर्ते/झुटा विवरण कसुरमा कारबाही पठाउने र QR सहितको केन्द्रीकृत अपाङ्गता अभिलेख लागू गर्ने ।',
        ],
      ],
      conclusion:
        'स्वतन्त्र मेडिकल बोर्ड जाँचले वास्तविक पीडितको हक जोगाउँदै आरक्षण चोरी गर्ने प्रवृत्तिलाई निरुत्साहित गर्दछ ।',
    },
    rubric: [
      ['Avoided snap visual prejudice by pausing appointment for Medical Board clinical verification.', 'हचुवा निर्णय नगरी मेडिकल बोर्ड र ढड्डा रुजुबाट प्रमाणिकरण सुझाइएको ।'],
      ['Triggered PSC cancellation, allowance recovery, and forgery prosecution upon confirmed fraud.', 'सिफारिस बदर, असुलउपर र कीर्ते/भ्रष्टाचार कारबाही स्पष्ट पारिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4191',
    subject: 'Case Study: Hospital Supply Crisis Management',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'Disaster Risk Reduction Act 2074 & Public Procurement Emergency Rules',
    sourcePath: PF_PDF,
    en: {
      title: 'Case Study: District Hospital Oxygen Vendor Fails 2 AM ICU Delivery Amid Sudden Highway Strike',
      question:
        'At 2:00 AM, as Hospital Administrative Officer of a 50-bed Provincial Hospital, the ICU matron alerts you that liquid-oxygen pressure will run dry in 4 hours, while the contracted vendor’s tanker is stranded behind an indefinite highway *Bandh* 70 km away. What immediate crisis, legal, and long-term steps do you execute?',
      introduction:
        'In a clinical emergency where lives hang in minutes, public administrators must deploy emergency procurement powers and inter-agency security coordination simultaneously.',
      sections: [
        [
          '1. Hour 0–1 Life-Saving Triage & Alternative Supply Mobilization',
          'Immediately activate the hospital **Code Red Disaster Plan**: switch stable ward patients off piped oxygen onto reserved portable D-type cylinders and bedside oxygen concentrators to double ICU runway; simultaneously phone neighboring private clinics, military camps, and municipal depots within 25 km to borrow standby filled cylinders on signed emergency loan receipts.',
        ],
        [
          '2. CDO Security Escort & PPA Sec. 66 Emergency Direct Procurement',
          'Alert the **Chief District Officer (CDO)** and District Police Chief immediately to dispatch an armed police pilot/escort clearing the stranded oxygen tanker—invoking Essential Services Protection laws; if blocked irreversibly, invoke **Public Procurement Act Section 66** (*Special Circumstances*) to procure backup cylinders directly from nearest local industrial air-separation plants with written record justification.',
        ],
        [
          '3. Transparent Communication & Vendor Contractual Review',
          'Keep attending ICU families truthfully informed without sparking panic; once the crisis passes, evaluate whether the vendor breached mandatory buffer-stock SLAs—deducting standby emergency cost differentials if negligence occurred.',
        ],
        [
          '4. Permanent Infrastructure Safeguard: On-Site PSA Plant',
          'Eliminate highway-strike vulnerability permanently by proposing an on-site **PSA Oxygen Generation Plant** backed by automatic dual-manifold backup and automated 48-hour minimum liquid telemetry alerts.',
        ],
      ],
      conclusion:
        'Immediate clinical conservation, police-escorted essential logistics, and PPA Sec. 66 emergency purchase protect ICU lives while preserving audit compliance.',
    },
    ne: {
      title: 'प्रकरण अध्ययन: राति २ बजे राजमार्ग बन्दका कारण अस्पतालको ICU अक्सिजन सकिने सङ्कट',
      question:
        'राति २ बजे ५० शय्याको प्रादेशिक अस्पतालको ICU इन्चार्जले ४ घण्टामा अक्सिजन सकिने र ठेकेदारको ट्याङ्कर ७० किमी पर चक्काजाममा फसेको खबर गर्छन् । अस्पताल प्रशासकको रूपमा तत्काल र दीर्घकालीन के कदम चाल्नुहुन्छ ?',
      introduction:
        'जीवनमरणको सङ्कटमा प्रशासकले मानवीय संवेदनशीलता, सुरक्षा समन्वय र विशेष परिस्थिति खरिद अधिकार तुरुन्त प्रयोग गर्नुपर्दछ ।',
      sections: [
        [
          '१. पहिलो घण्टाभित्रै आन्तरिक बचत र नजिकैको सिलिन्डर सापटी',
          'तुरुन्त **कोड रेड** लागू गरी सामान्य वार्डका बिरामीलाई कन्सन्ट्रेटर/पोर्टेबल सिलिन्डरमा सारी ICU का लागि अक्सिजन समय बढाउने; साथै २५ किमीभित्रका निजी अस्पताल, नेपाली सेना र पालिकाबाट भरपर्दा सिलिन्डर लिखित रसिदमा सापटी मगाउने ।',
        ],
        [
          '२. प्रजिअमार्फत प्रहरी एस्कर्ट र खरिद ऐन दफा ६६ प्रयोग',
          'तत्काल **प्रजिअ र प्रहरी प्रमुख** लाई अत्यावश्यक सेवा ऐनअन्तर्गत ट्याङ्करलाई सशस्त्र एस्कर्ट गर्न अनुरोध गर्ने; बाटो पूर्ण अवरुद्ध भए **सार्वजनिक खरिद ऐन दफा ६६ (विशेष परिस्थिति)** प्रयोग गरी नजिकको उद्योगबाट सिधै अक्सिजन खरिद गर्ने ।',
        ],
        [
          '३. बिरामी कुरुवासँग स्पष्ट संवाद र ठेकेदार दायित्व मूल्याङ्कन',
          'त्रास नफैलिने गरी यथार्थ जानकारी गराउने र सङ्कट टरेपछि ठेकेदारले बफर–स्टक सर्त उल्लङ्घन गरेको भए अतिरिक्त खर्च समायोजन गर्ने ।',
        ],
        [
          '४. दीर्घकालीन समाधान: अस्पतालमै PSA अक्सिजन प्लान्ट',
          'सडक अवरोधको जोखिम सदाका लागि अन्त्य गर्न अस्पताल परिसरमै **PSA अक्सिजन प्लान्ट** र ४८ घण्टे स्वचालित मौज्दात अलार्म जडानको प्रस्ताव अगाडि बढाउने ।',
        ],
      ],
      conclusion:
        'आन्तरिक कन्सन्ट्रेटर समायोजन, प्रहरी एस्कर्ट र दफा ६६ खरिदले ICU का बिरामीको ज्यान जोगाउँदै लेखापरीक्षण सुरक्षा दिन्छ ।',
    },
    rubric: [
      ['Combined immediate ICU rationing/local borrowing with CDO armed convoy escort.', 'कन्सन्ट्रेटर व्यवस्थापन, नजिकबाट सापटी र प्रजिअ एस्कर्ट समन्वय उल्लेख भएको ।'],
      ['Applied PPA Sec. 66 emergency direct procurement and long-term on-site PSA plant solution.', 'खरिद ऐन दफा ६६ को प्रयोग र दीर्घकालीन PSA प्लान्ट प्रस्तावित गरिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4192',
    subject: 'Case Study: Urban Waste & Environmental Conflict',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'Solid Waste Management Act 2068 & Environment Protection Act 2076',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Case Study: Host-Ward Residents Blockade Garbage Trucks Over Leachate Contamination',
      question:
        'For 10 days, urban streets have piled up with rotting garbage because residents of the host landfill rural municipality erected road barricades after untreated leachate polluted their village springs and ruined crops. As Chief Administrative Officer (CAO), how do you break the deadlock lawfully and sustainably?',
      introduction:
        'Treating host-community environmental grievances purely as a law-and-order nuisance fuels recurring waste blockades; scientific remediation and host equity end them permanently.',
      sections: [
        [
          '1. Immediate Empathetic De-Escalation & Public Health Relief',
          'Visit the affected village in person alongside environmental engineers and doctors rather than demanding riot-police force first; distribute safe drinking-water tankers immediately, test contaminated springs transparently, and pledge urgent medical camps for affected households.',
        ],
        [
          '2. Short-Term Technical Containment & Independent Monitoring Pact',
          'Sign a time-bound **Joint Remediation Agreement** committing within 15 days to install emergency **Leachate Holding Tanks/Aeration Lagoons**, daily soil/compost cover capping foul odor, fly/mosquito vector spraying, and a joint village–expert monitoring committee.',
        ],
        [
          '3. Fair Host-Municipality Compensation & Source Segregation Reform',
          'Operationalize statutory **Affected-Area Royalty/Compensatory Grants** (funding roads, scholarships, crop-loss relief, and piped water) directly into the host ward; simultaneously launch mandatory **urban household source segregation** (composting wet kitchen waste locally and banning organic dumping) cutting landfill volume by 65%.',
        ],
        [
          '4. Emergency Transfer Contingency & Waste-to-Resource Transition',
          'Designate temporary decentralized organic composting hubs within urban wards so city hygiene never again becomes captive to one single open dump.',
        ],
      ],
      conclusion:
        'Water relief, scientific leachate capping, statutory host royalties, and city-wide wet-waste composting transform bitter conflict into sustainable partnership.',
    },
    ne: {
      title: 'प्रकरण अध्ययन: लिचेट (Leachate) प्रदूषणका कारण ल्यान्डफिल प्रभावित बासिन्दाद्वारा फोहोर गाडी अवरोध',
      question:
        'ल्यान्डफिल साइटको लिचेटले मुहान र बाली बिगारेको भन्दै प्रभावित गाउँका बासिन्दाले १० दिनदेखि फोहोरका गाडी रोक्दा सहर दुर्गन्धित बनेको छ । प्रमुख प्रशासकीय अधिकृतको रूपमा विवाद कसरी समाधान गर्नुहुन्छ ?',
      introduction:
        'ल्यान्डफिल प्रभावित क्षेत्रको वातावरणीय पीडालाई केवल बल प्रयोगले दबाउन खोज्दा समस्या झन् बल्झिन्छ; प्राविधिक सुधार र न्यायपूर्ण क्षतिपूर्ति नै दिगो निकास हो ।',
      sections: [
        [
          '१. स्थलगत संवाद, तत्काल स्वच्छ पानी र स्वास्थ्य शिविर',
          'प्रहरी बल प्रयोगअघि नै प्राविधिक र चिकित्सकसहित प्रभावित गाउँ पुगेर तत्काल ट्याङ्करबाट **स्वच्छ खानेपानी**, मुहानको प्रयोगशाला जाँच र निःशुल्क स्वास्थ्य शिविर उपलब्ध गराउने ।',
        ],
        [
          '२. १५ दिने लिचेट नियन्त्रण र संयुक्त अनुगमन सम्झौता',
          'तत्काल अस्थायी **लिचेट सङ्कलन/प्रशोधन पोखरी**, दैनिक माटो पुर्ने र दुर्गन्ध नियन्त्रण स्प्रे गरी गाउँले समेतको संयुक्त अनुगमन समिति बनाउने लिखित समयबद्ध सम्झौता गर्ने ।',
        ],
        [
          '३. प्रभावित क्षेत्र रोयल्टी र सहरमै स्रोतमै फोहोर वर्गीकरण',
          'फोहोरमैला ऐनअनुसार प्रभावित वडालाई खानेपानी, बाटो र बाली क्षतिपूर्ति रकम पारदर्शी रूपमा दिने; सहरमा **कुहिने र नकुहिने फोहोर घरमै छुट्याउने** नियम कडा पारी ६५% जैविक फोहोर सहरमै मल बनाउने ।',
        ],
        [
          '४. विकेन्द्रीकृत कम्पोस्ट केन्द्र',
          'एकै खुला डम्पिङ साइटमा मात्र निर्भर नहुन वडास्तरमै जैविक फोहोर प्रशोधन केन्द्र विस्तार गर्ने ।',
        ],
      ],
      conclusion:
        'लिचेट प्रशोधन, प्रभावित क्षेत्रलाई न्याय र सहरमा फोहोर वर्गीकरणले सहर र गाउँबीचको द्वन्द्वलाई दिगो सहकार्यमा बदल्दछ ।',
    },
    rubric: [
      ['Rejected pure police force in favor of site visit, emergency safe water, and leachate lagoon fixes.', 'बल प्रयोगको सट्टा पानी आपूर्ति, स्थलगत संवाद र लिचेट प्रशोधन सम्झौता गरिएको ।'],
      ['Balanced host-ward environmental royalties with urban 65% wet-waste source segregation.', 'प्रभावित क्षेत्र रोयल्टी र सहरमा स्रोतमै फोहोर वर्गीकरण दीर्घकालीन उपाय राखिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4193',
    subject: 'Case Study: Education Governance & Integrity',
    marks: 5,
    questionType: 'Case Study',
    sourceTitle: 'Education Act 2028 & Local Government Operation Act 2074',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Case Study: Public School Headmaster Runs Paid Private Coaching During Official Teaching Hours',
      question:
        'During an unannounced inspection by the Municipal Education Unit, you discover a salaried community-school Headmaster holding paid private tuition classes in an adjacent rented hall at 1:30 PM while leaving public students unsupervised. What disciplinary and systemic steps follow?',
      introduction:
        'Drawing full state salary while selling private instruction during official teaching hours is grave misconduct stealing learning hours from poor children.',
      sections: [
        [
          '1. Evidence Capture & Statutory Disciplinary Action',
          'Prepare an immediate **on-the-spot inspection *Muchulka*** capturing timestamped attendance registers, student statements, and hall receipts; submit findings promptly through the School Management Committee (SMC) and Municipal Executive to issue formal **show-cause notice (*Spashtikaran*)**, suspend teaching/headmaster allowance, deduct absent salary, and impose statutory grade-freeze or transfer/dismissal proceedings under Education Rules.',
        ],
        [
          '2. Classroom Continuity & Systemic Accountability',
          'Assign a temporary acting headmaster immediately so SEE/board students do not suffer, enforce biometric attendance across all municipal schools, and ban dual-job/private coaching by permanent public teachers during 10–4 school hours via binding codes of conduct.',
        ],
      ],
      conclusion:
        'Documented *Muchulka* enforcement paired with biometric attendance restores instructional integrity inside public classrooms.',
    },
    ne: {
      title: 'प्रकरण अध्ययन: कार्यालय समयमा सामुदायिक विद्यालयका प्रधानाध्यापकद्वारा सशुल्क निजी कोचिङ सञ्चालन',
      question:
        'पालिकाको छड्के अनुगमनमा दिउँसो १:३० बजे सामुदायिक विद्यालयका प्रधानाध्यापक विद्यार्थी अलपत्र छाडी नजिकैको भाडाको हलमा पैसा लिएर निजी ट्युसन पढाउँदै गरेको भेटियो । कस्तो कारबाही र सुधार गर्नुहुन्छ ?',
      introduction:
        'सरकारी तलब खाएर १०–४ को पठनपाठन समयमा निजी व्यापार गर्नु पदीय आचरण र सार्वजनिक शिक्षाप्रतिको गम्भीर धोका हो ।',
      sections: [
        [
          '१. स्थलगत प्रमाण सङ्कलन र शिक्षा ऐनबमोजिम विभागीय कारबाही',
          'हाजिरी रजिस्टर, विद्यार्थी बयान र शुल्क रसिदसहित तत्काल **स्थलगत मुचुल्का** तयार गरी विद्यालय व्यवस्थापन समिति र कार्यपालिकामा पेस गर्ने; **स्पष्टीकरण सोधी** तलब कट्टा, प्रअ भत्ता खारेज तथा शिक्षा नियमावलीअनुसार निलम्बन/ग्रेड रोक्का कारबाही अगाडि बढाउने ।',
        ],
        [
          '२. पठनपाठन निरन्तरता र बायोमेट्रिक कडाइ',
          'विद्यार्थीको पढाइ नबिग्रियोस् भनी तुरुन्त कार्यवाहक प्रअ तोक्ने, सबै सामुदायिक विद्यालयमा बायोमेट्रिक हाजिरी र १०–४ समयमा निजी ट्युसन पूर्ण प्रतिबन्ध कडाइका साथ लागू गर्ने ।',
        ],
      ],
      conclusion:
        'प्रमाणसहितको विभागीय कारबाही र बायोमेट्रिक अनुगमनले सामुदायिक विद्यालयमा शैक्षिक अनुशासन पुनर्स्थापित गर्दछ ।',
    },
    rubric: [
      ['Secured field Muchulka/registers and triggered Education Rules show-cause/salary deduction.', 'स्थलगत मुचुल्का, स्पष्टीकरण र शिक्षा नियमअनुसार विभागीय कारबाही स्पष्ट पारिएको ।'],
      ['Protected student learning continuity alongside municipal biometric attendance controls.', 'कार्यवाहक प्रअ र बायोमेट्रिक हाजिरी प्रणाली सुधार सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4194',
    subject: 'Case Study: Credential Verification & Meritocracy',
    marks: 5,
    questionType: 'Case Study',
    sourceTitle: 'Civil Service Act 2049 & Corruption Prevention Act 2059 (Sec. 16)',
    sourcePath: CS_PDF,
    en: {
      title: 'Case Study: Unaccredited Foreign University Degree Discovered During Senior Promotion Scrutiny',
      question:
        'While processing promotion dossiers for senior technical officers, you discover a leading candidate’s Master’s degree—used 8 years ago for entry/increment—comes from an unaccredited overseas online diploma mill lacking mandatory **TU Equivalence (*Samakakshata*)**. How do you proceed legally?',
      introduction:
        'Length of service never legitimizes an invalid academic qualification; integrity demands equal application of promotion scrutiny laws without fear.',
      sections: [
        [
          '1. Promotion Deferral & Official TU/University Verification',
          'Remove the questionable degree immediately from promotion merit scoring under PSC/Civil Service Rules; write formally to the **Tribhuvan University Curriculum Development Centre** and relevant diplomatic mission/accreditation body to verify in writing whether the degree institution holds legal recognition.',
        ],
        [
          '2. Lawful Follow-Up Under Section 16 & Natural Justice',
          'Afford the officer due opportunity to submit authentic equivalence; if proven invalid or fabricated (*Nakkali Shaikshik Yogayta*), disqualify the promotion, refer forged/fake credentials to **CIAA under Sec. 16 of the Corruption Prevention Act 2059**, and audit previous promotion cohorts systematically.',
        ],
      ],
      conclusion:
        'Objective TU verification, fair hearing, and Sec. 16 referral safeguard civil-service meritocracy against credential inflation.',
    },
    ne: {
      title: 'प्रकरण अध्ययन: वरिष्ठ बढुवा जाँचका क्रममा मान्यता–अप्राप्त विदेशी शैक्षिक प्रमाणपत्र फेला पर्नु',
      question:
        'बढुवा फाइल रुजु गर्ने क्रममा एक प्रतिस्पर्धी अधिकृतले ८ वर्षअघि पेस गरेको विदेशी विश्वविद्यालयको स्नातकोत्तर प्रमाणपत्रले त्रिवि समकक्षता (Equivalence) नपाएको र नक्कली अनलाइन संस्थाको भएको भेटियो । के कदम चाल्नुहुन्छ ?',
      introduction:
        'नोकरी अवधि लामो हुँदैमा अमान्य शैक्षिक प्रमाणपत्र वैध हुँदैन; योग्यता प्रणाली जोगाउन निष्पक्ष कानुनी जाँच अनिवार्य छ ।',
      sections: [
        [
          '१. बढुवा अङ्क स्थगन र त्रिवि/विश्वविद्यालय आधिकारिक पुष्टि',
          'उक्त प्रमाणपत्रलाई तत्काल बढुवा मूल्याङ्कनबाट अलग राखी **त्रिभुवन विश्वविद्यालय पाठ्यक्रम विकास केन्द्र** र सम्बन्धित निकायसँग आधिकारिक समकक्षता तथा संस्था वैधता लिखित पुष्टि मगाउने ।',
        ],
        [
          '२. प्राकृतिक न्याय र भ्रष्टाचार निवारण ऐन दफा १६ बमोजिम कारबाही',
          'सम्बन्धित कर्मचारीलाई प्रमाण पेस गर्ने मौका दिई नक्कली वा अमान्य पुष्टि भएमा बढुवा अयोग्य ठहर गर्ने, **भ्रष्टाचार निवारण ऐन २०५९ को दफा १६ (झुटा विवरण)** अन्तर्गत अख्तियारमा पठाउने र पुराना फाइलसमेत छानबिन गर्ने ।',
        ],
      ],
      conclusion:
        'आधिकारिक समकक्षता पुष्टि र दफा १६ को कारबाहीले निजामती सेवाको शैक्षिक विश्वसनीयता कायम राख्दछ ।',
    },
    rubric: [
      ['Paused qualification credit pending formal TU Equivalence and accreditation inquiry.', 'बढुवा अङ्क रोकी त्रिवि समकक्षता र आधिकारिक पुष्टि मगाइएको ।'],
      ['Protected natural justice and applied Sec. 16 Corruption Prevention Act referral if fake.', 'सुनुवाइको मौका र प्रमाणित भएमा दफा १६ अन्तर्गत कारबाही उल्लेख गरिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4195',
    subject: 'Case Study: Coercion & Procurement Integrity',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'Public Procurement Act 2063 & Good Governance Act 2064',
    sourcePath: PF_PDF,
    en: {
      title: 'Case Study: Defaulting Contractor Threatens Self-Harm Outside Gate Demanding Illegal Variation Approval',
      question:
        'A contractor who abandoned a municipal culvert project midway marches to the office gate with 20 hired supporters, splashes fuel threatening self-immolation unless you—the CAO—immediately sign an unverified Rs. 6 million Variation Order and release full retention funds. How do you manage life safety and legal integrity?',
      introduction:
        'Public officers must protect human life from self-harm emergencies without ever capitulating to extortionate threats against public funds.',
      sections: [
        [
          '1. Immediate Emergency Rescue & Law-and-Order Containment',
          'Prioritize saving life first: alert **Police, Fire Brigade, and Ambulance** quietly within 60 seconds, dispatch calm de-escalation negotiators outside to secure the individual safely away from fuel/ignition sources, and capture continuous perimeter **CCTV/video recording** documenting extortion.',
        ],
        [
          '2. Unyielding Statutory Stance Against Illegal Variation & Retention Release',
          'Refuse categorically to sign any unverified Variation Order or forfeit retention securities under coercion—explaining calmly that public disbursements require **technical measurement books, Variation Committee engineering scrutiny, and PPA compliance**, and any coerced signature would be void and criminal (*Baddaniyat*).',
        ],
        [
          '3. Formal Legal Action & Fair Grievance Redress Channel',
          'Request Police action for **criminal intimidation and obstruction of public duty**, while directing any legitimate contractor claims strictly to the statutory **Contract Dispute Resolution / Arbitration channel** and preparing formal PPA Sec. 59 default notice and PPMO blacklisting dossier.',
        ],
        [
          '4. Institutional Security & Peer Backing',
          'Brief the Mayor/Executive and CDO factually so political pressure does not undercut lawful resistance to extortion.',
        ],
      ],
      conclusion:
        'Decisive police life-safety rescue coupled with immovable adherence to PPA variation rules defeats intimidation while protecting the treasury.',
    },
    ne: {
      title: 'प्रकरण अध्ययन: अवैध भेरिएसन पास गराउन ठेकेदारद्वारा कार्यालय गेटमा आत्मदाहको धम्की',
      question:
        'काम अलपत्र पारेको एक ठेकेदारले २० जना समर्थकसहित कार्यालय गेटमा पेट्रोल छर्की अवैध रु. ६० लाखको भेरिएसन र धरौटी फिर्ता नगरे आत्मदाह गर्ने धम्की दिइरहेको छ । प्रप्रअको रूपमा जीवनरक्षा र कानुनी अडान कसरी लिनुहुन्छ ?',
      introduction:
        'प्रशासकले मानव जीवन बचाउन तुरुन्त उद्धार गर्नुपर्दछ तर धम्कीको दबाबमा राज्यको ढुकुटीमाथि अवैध हस्ताक्षर कदापि गर्नु हुँदैन ।',
      sections: [
        [
          '१. तत्काल जीवनरक्षा, प्रहरी–दमकल र भिडियो अभिलेख',
          '६० सेकेन्डभित्रै **प्रहरी, दमकल र एम्बुलेन्स** बोलाई व्यक्तिलाई सुरक्षित नियन्त्रणमा लिने तथा हुलदङ्गा र धम्कीको निरन्तर CCTV/भिडियो प्रमाण सुरक्षित गर्ने ।',
        ],
        [
          '२. अवैध भेरिएसन र धरौटी फिर्तामा अटल कानुनी अडान',
          'दबाबमा कुनै पनि अप्राविधिक भेरिएसन वा धरौटी फुकुवा नगर्ने; भुक्तानीका लागि **नापी किताब, प्राविधिक परीक्षण र खरिद ऐन** अनिवार्य रहेको स्पष्ट अडान लिने ।',
        ],
        [
          '३. सार्वजनिक अपराध मुद्दा र मध्यस्थता/कालोसूची प्रक्रिया',
          'सार्वजनिक कर्तव्यमा बाधा र आपराधिक धम्कीमा प्रहरी कारबाही अगाडि बढाउने, ठेकेदारको जायज दाबी भए करारको **विवाद समाधान/मध्यस्थता** बाटो देखाउने र अधुरो काममा दफा ५९ अनुसार ठेक्का तोड्ने प्रक्रिया अघि बढाउने ।',
        ],
        [
          '४. प्रजिअ र कार्यपालिकालाई यथार्थ ब्रिफिङ',
          'राजनीतिक दबाबमा अनधिकृत सम्झौता नहोस् भनी नगरप्रमुख र प्रजिअलाई तत्काल कानुनी तथ्य अवगत गराउने ।',
        ],
      ],
      conclusion:
        'प्रहरीमार्फत जीवनरक्षा र खरिद ऐनप्रतिको अडिग निष्ठा नै धम्कीपूर्ण असुलीविरुद्ध राज्यको सही जवाफ हो ।',
    },
    rubric: [
      ['Prioritized immediate life-saving Police/Fire response and video documentation of coercion.', 'तत्काल प्रहरी–दमकलबाट जीवनरक्षा र भिडियो प्रमाण सुरक्षा लेखिएको ।'],
      ['Refused illegal coerced variation/retention release and routed claims to legal PPA channels.', 'दबाबमा अवैध हस्ताक्षर अस्वीकार गरी दफा ५९/मध्यस्थता कानुनी मार्ग देखाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4196',
    subject: 'Case Study: Civil Registration & Custody Disputes',
    marks: 5,
    questionType: 'Case Study',
    sourceTitle: 'National ID & Civil Registration Act 2076 & Muluki Civil Code 2074',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Case Study: Conflicting Ward Recommendations Demanded by Estranged Parents Over Child’s Record',
      question:
        'Divorced parents locked in an acrimonious custody battle demand contradictory actions at your Ward Registrar desk: the non-custodial father insists on deleting the child’s address migration record while the mother demands immediate passport/birth-certificate update without the father’s details. How do you decide lawfully?',
      introduction:
        'Ward Registrars (*Panjikadhikari*) are strictly bound by the Civil Registration Act and Family Law—never taking sides in marital hostility.',
      sections: [
        [
          '1. Checking Court Custody Decrees & Protecting Child Identity Rights',
          'Inspect the certified **District Court Divorce & Child Custody Order (*Anshabanda / Sanrakshakadesh*)** immediately; never alter or delete an already valid **Birth Registration** unlawfully, as a child’s legal birth identity cannot be weaponized by either parent.',
        ],
        [
          '2. Lawful Custodial Filing & Constitutional Single-Parent Documentation',
          'Process migration or passport-related ward recommendations strictly according to the **court-awarded custodial parent’s verified record**; where the mother holds lawful custody and father is non-cooperative or absent, record statutory **child-best-interest remarks** enabling passport/schooling without infringing either parent’s legal status or obstructing the child’s fundamental identity.',
        ],
      ],
      conclusion:
        'Adhering strictly to court custody decrees and protecting the child’s uninterrupted birth identity keeps ward registrars legally neutral.',
    },
    ne: {
      title: 'प्रकरण अध्ययन: सम्बन्धविच्छेद भएका अभिभावकबीच बालबालिकाको पञ्जीकरण र सिफारिस विवाद',
      question:
        'मुद्दामामिलामा रहेका सम्बन्धविच्छेदित आमा र बाबुमध्ये बाबुले बच्चाको बसाइँसराइ खारेज गर्न र आमाले बाबुको नाम हटाएर सिफारिस दिन वडा पञ्जीकाधिकारीसमक्ष दबाब दिइरहेका छन् । कानुनी समाधान के हो ?',
      introduction:
        'वडा पञ्जीकाधिकारी दम्पतीको व्यक्तिगत झगडाको पक्ष नबनी प्रचलित देवानी संहिता र पञ्जीकरण ऐनको अधीनमा चल्नुपर्दछ ।',
      sections: [
        [
          '१. अदालतको संरक्षकत्व आदेश र जन्मदर्ताको अविच्छिन्न हक',
          'सर्वप्रथम जिल्ला अदालतको **सम्बन्धविच्छेद र बालसंरक्षकत्व फैसला** हेर्ने; कानुनी रूपमा भइसकेको बालकको **जन्मदर्ता र पहिचान** कुनै अभिभावकको रिसको कारण खारेज वा मेट्ने काम नगर्ने ।',
        ],
        [
          '२. अदालतले तोकेको संरक्षकअनुसार बसाइँसराइ र सेवा प्रवाह',
          'अदालतले बच्चाको संरक्षक आमा वा बाबु जसलाई तोकेको छ, सोहीअनुसार पञ्जीकरण र सिफारिस गर्ने; यदि एक पक्ष असहयोगी भए बालबालिकाको सर्वोत्तम हित र कानुनी व्यवस्थाबमोजिम प्रस्ट कैफियत जनाई जन्मदर्ता/राहदानी सहजीकरण गर्ने ।',
        ],
      ],
      conclusion:
        'अदालतको संरक्षकत्व आदेश र बालकको जन्मपहिचान रक्षा गर्ने तटस्थ कार्यले वडालाई कानुनी विवादबाट जोगाउँछ ।',
    },
    rubric: [
      ['Required certified court divorce/custody order inspection and protected existing birth record.', 'अदालतको संरक्षकत्व आदेश जाँच र जन्मदर्ता सुरक्षित राख्ने अडान लिइएको ।'],
      ['Prioritized child best interest and custodial parent procedures neutrally.', 'बालहित र कानुनी संरक्षकअनुसार तटस्थ पञ्जीकरण/सिफारिस विधि लेखिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4197',
    subject: 'Case Study: Inter-Municipal Water Conflict',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'Constitution Art. 235, Water Resources Act & Coord. Act 2077',
    sourcePath: CONST_PDF,
    en: {
      title: 'Case Study: Upstream and Downstream Municipalities Clash Violently Over Dry-Season Water Intake',
      question:
        'During dry *Chaitra–Baisakh* months, an upstream rural municipality begins building a concrete diversion weir that cuts 70% of spring water feeding a downstream municipality’s 40,000 residents, sparking stone-pelting at the intake site. As Chief District Officer (CDO), how do you restore peace and broker an equitable water treaty?',
      introduction:
        'Inter-local natural-resource disputes carry explosive local-politics risk; effective CDO leadership pairs immediate security stabilization with constitutional basin mediation.',
      sections: [
        [
          '1. Immediate Cease-Clash Order & Joint Security Stabilization',
          'Deploy APF/Nepal Police peacekeepers cleanly to separate warring crowds, freeze unpermitted concrete pouring temporarily via statutory order to prevent irreversible destruction, and invite both Mayors/Chairs plus Water User Committees to neutral DAO mediation.',
        ],
        [
          '2. Scientific Hydrological Flow Measurement & Prior-Use Equity',
          'Bring **Division Water Supply / Irrigation engineers** into the room to measure exact spring discharge (*LPS*) rather than relying on rumors—recognizing both **constitutional downstream drinking-water priority** (highest hierarchy under Nepal’s Water Resources Act) and upstream community conservation rights.',
        ],
        [
          '3. Brokering a Volumetric Valve-Share Agreement & Watershed Royalty',
          'Facilitate a signed **Inter-Municipal Water Sharing Agreement** installing tamper-proof **calibrated flow-dividing proportional weirs** guaranteeing fixed dry-season drinking-water quotas downstream while ensuring the downstream city pays an annual **Upstream Source-Conservation Payment (PES)** funding recharge ponds and forest guards upstream.',
        ],
        [
          '4. Provincial Coordination Escalation Under Article 235 & Act 2077',
          'Register the pact with the **Provincial Coordination Council** and District Coordination Committee for binding legal oversight and future dry-season joint valve telemetry.',
        ],
      ],
      conclusion:
        'Temporary construction halt, scientific flow calibration, proportional weirs, and downstream-to-upstream PES conservation payments resolve water wars permanently.',
    },
    ne: {
      title: 'प्रकरण अध्ययन: सुख्खायाममा खानेपानी मुहान विषयमा माथिल्लो र तल्लो पालिकाबीच हिंस्रक झडप',
      question:
        'चैत–वैशाखको खडेरीमा माथिल्लो गाउँपालिकाले मुहानमा बाँध बनाएर ७०% पानी मोडेपछि तल्लो नगरपालिकाका ४० हजार बासिन्दा आक्रोशित भई ढुङ्गामुढा सुरु भएको छ । प्रजिअको रूपमा शान्ति र न्यायपूर्ण पानी बाँडफाँड कसरी गराउनुहुन्छ ?',
      introduction:
        'प्राकृतिक स्रोतको अन्तर–पालिका विवादमा तत्काल शान्ति स्थापनासँगै वैज्ञानिक प्रवाह मापन र पारस्परिक लाभको सम्झौता अपरिहार्य हुन्छ ।',
      sections: [
        [
          '१. तत्काल झडप नियन्त्रण र निर्माण कार्य अस्थायी स्थगन',
          'सुरक्षाकर्मी परिचालन गरी भिडन्त रोक्ने, विवादित ढलान अस्थायी रूपमा रोक्का राखी दुवै पालिकाका प्रमुख र उपभोक्ता समितिलाई जिल्ला प्रशासन कार्यालयमा तटस्थ संवादमा बोलाउने ।',
        ],
        [
          '२. प्राविधिक पानी बहाव मापन र खानेपानीको उच्च प्राथमिकता',
          'सिँचाइ/खानेपानी इन्जिनियरबाट मुहानको वास्तविक पानी प्रवाह मापन गराई **जलस्रोत ऐनअनुसार खानेपानीको पहिलो प्राथमिकता** र माथिल्लो समुदायको प्राकृतिक हकबीच सन्तुलन कायम गर्ने ।',
        ],
        [
          '३. समानुपातिक बाँडफाँड संरचना र मुहान संरक्षण शुल्क (PES)',
          'दुवै पक्षलाई निश्चित प्रतिशत पानी छुट्याउने **स्वचालित/नापयुक्त समानुपातिक बाँडफाँड मुहान (Proportional Weir)** जडान गर्ने तथा तल्लो नगरपालिकाले माथिल्लो पालिकाको मुहान रिचार्ज र वन जोगाउन वार्षिक **पारिस्थितिकीय सेवा भुक्तानी (PES)** दिने सम्झौता गराउने ।',
        ],
        [
          '४. प्रदेश समन्वय परिषद् र जिप्रकामा अभिलेखीकरण',
          'सम्झौतालाई **प्रदेश समन्वय परिषद् (धारा २३५)** र जिल्ला समन्वय समितिमा दर्ता गरी नियमित अनुगमनको व्यवस्था मिलाउने ।',
        ],
      ],
      conclusion:
        'निर्माण स्थगन, वैज्ञानिक पानी नाप र तल्लोबाट माथिल्लो भेगलाई मुहान संरक्षण शुल्कले जलविवादलाई दिगो सहकार्यमा बदल्दछ ।',
    },
    rubric: [
      ['Stabilized clashes, temporarily paused disputed concreting, and called neutral DAO talks.', 'झडप नियन्त्रण, अस्थायी रोक र प्रजिअमा तटस्थ वार्ता राखिएको ।'],
      ['Brokered hydrological proportional weirs plus downstream-to-upstream PES conservation fees.', 'वैज्ञानिक पानी मापन, समानुपातिक मुहान र PES संरक्षण भुक्तानी समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4198',
    subject: 'Case Study: Anti-Bribery & Workplace Ethics',
    marks: 5,
    questionType: 'Case Study',
    sourceTitle: 'Corruption Prevention Act 2059 (Sec. 3) & Civil Service Conduct Rules',
    sourcePath: CORR_PDF,
    en: {
      title: 'Case Study: Subordinate Accountant Leaves Sealed *Dashain* Envelope Containing Gold Coin in Drawer',
      question:
        'Days before *Dashain*, after you—a newly posted Section Officer—quietly return to your room, you notice an unmarked *Dashain* greetings envelope tucked into your drawer by a subordinate procurement accountant holding a gold coin and Rs. 50,000 cash. Nobody saw him drop it. What do you do immediately?',
      introduction:
        'Disguised "festival gifts" (*Dashain Koseli*) are classic grooming traps used to compromise new officers ahead of irregular procurement approvals.',
      sections: [
        [
          '1. Zero-Touch Witness Documentation & Immediate Deposit into Custody',
          'Do not pocket, silently return privately (which creates an invisible trap without proof), or ignore the envelope; summon a **senior administrative witness / Office Chief immediately**, open and inventory the envelope openly in front of witnesses, draft a **dated signed seizure/deposit memo (*Muchulka*)**, and deposit the cash/gold formally into office escrow or Treasury/CIAA.',
        ],
        [
          '2. Formal Written Warning, Ethics Line & Audit Vigilance',
          'Issue an unambiguous ethics notice banning all vendor/staff festival *Koselis* office-wide, reassign high-risk procurement scrutiny tasks if integrity risk exists, and inspect pending files handled by that accountant closely for hidden irregularities.',
        ],
      ],
      conclusion:
        'Witnessed immediate disclosure and documented return/seizure protect your personal integrity and deter disguised bribery culture.',
    },
    ne: {
      title: 'प्रकरण अध्ययन: दसैँ उपहारको नाममा अधीनस्थ लेखापालले घर्रामा सुन र नगदको खाम राखिदिनु',
      question:
        'दसैँको मुखमा खरिद शाखाका एक अधीनस्थ लेखापालले कसैले नदेख्ने गरी तपाईं (नयाँ अधिकृत) को टेबलको घर्रामा सुनको सिक्का र रु. ५०,००० सहितको "दसैँ शुभकामना" खाम राखिदिएको भेटियो । के कदम चाल्नुहुन्छ ?',
      introduction:
        '"चाडपर्व कोसेली" का नाममा दिइने यस्ता गुप्त खामहरू नयाँ अधिकृतलाई भविष्यको अवैध फाइलमा फसाउने मीठो पासो हुन् ।',
      sections: [
        [
          '१. एक्लै नराखी तत्काल साक्षीको रोहवरमा मुचुल्का र दाखिला',
          'खाम खल्तीमा नराखी वा गोप्य रूपमै फिर्ता नगरी (प्रमाण नरहने हुँदा) तुरुन्त **कार्यालय प्रमुख र साक्षी कर्मचारीको रोहवरमा** खाम खोलेर विवरण सहितको **मुचुल्का** तयार पारी कार्यालय धरौटी वा अख्तियार/कोषमा बुझाउने ।',
        ],
        [
          '२. विभागीय सचेत र खरिद फाइलमा कडा निगरानी',
          'लेखापालमाथि आचरण उल्लङ्घनको स्पष्टीकरण सोध्ने, कार्यालयमा कुनै पनि चाडपर्व उपहार निषेधको परिपत्र जारी गर्ने र निजले हेरिरहेका खरिद फाइलहरूको सूक्ष्म परीक्षण गर्ने ।',
        ],
      ],
      conclusion:
        'तत्काल पारदर्शी रोहवर मुचुल्का र कठोर आचरण अडानले तपाईंको व्यक्तिगत निष्ठा जोगाउँदै कार्यालयमा शून्य सहनशीलता स्थापित गर्दछ ।',
    },
    rubric: [
      ['Avoided keeping or secretly returning; documented immediately before senior witnesses.', 'गोप्य फिर्ता नगरी तत्काल साक्षी र प्रमुखसमक्ष मुचुल्का बनाउने कदम उठाइएको ।'],
      ['Deposited funds properly, issued workplace gift ban, and scrutinized pending procurement files.', 'रकम दाखिला, उपहार निषेध र शङ्कास्पद खरिद फाइल जाँच सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4199',
    subject: 'Case Study: Biosecurity & Border Pressure',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'Animal Health & Livestock Services Act 2055 & Customs Act',
    sourcePath: GG_PDF,
    en: {
      title: 'Case Study: Politician Pressures Border Quarantine Officer to Pass Unlicensed Sick Cattle Convoy',
      question:
        'At a Terai border checkpost, you—the Animal Quarantine Officer—intercept three trucks carrying 45 cattle lacking mandatory veterinary health certificates and visibly showing Foot-and-Mouth (FMD) salivation blisters. Within 20 minutes, an influential provincial leader phones ordering immediate release "for festival meat supply." Detail your exact actions.',
      introduction:
        'Biosecurity compromise at one border gate can wipe out millions of smallholders’ livestock nationwide; public-health statutes outrank informal phone orders.',
      sections: [
        [
          '1. Polite Firmness, Lawful Detention & Mandatory Written-Order Rule',
          'Politely explain to the caller that releasing FMD-infected cattle violates the **Animal Health & Livestock Services Act 2055** and threatens regional food security; maintain absolute calm and respectfully decline undocumented verbal phone directives—requiring any supervisory override strictly in writing (which unlawful callers avoid).',
        ],
        [
          '2. Immediate Veterinary Isolation, Lab Swabbing & Inter-Agency Backing',
          'Move the trucks swiftly to the **Border Quarantine Holding Yard**, collect clinical oral/hoof lesion swabs for confirmatory lab testing, inform the **Chief District Officer (CDO), Customs Chief, and APF border unit** immediately to prevent forced breakouts, and log an official **Detention *Muchulka*** citing truck plates and trader IDs.',
        ],
        [
          '3. Statutory Disposition: Re-Export / Confiscation & Disinfection',
          'If uncertified illegal import is confirmed, enforce mandatory **lawful re-export/denial of entry or humane quarantine destruction/disinfection** under statutory veterinary rules alongside Customs penalty—never releasing contagious stock into local *Haat Bazaars*.',
        ],
        [
          '4. Departmental Reporting & Checkpost CCTV Transparency',
          'Report political interference factually to your Department Director-General and preserve checkpost CCTV footage shielding your integrity.',
        ],
      ],
      conclusion:
        'Courteous refusal of verbal pressure, rapid CDO/APF backup, and strict veterinary holding prevent catastrophic nationwide livestock epidemics.',
    },
    ne: {
      title: 'प्रकरण अध्ययन: सीमा क्वारेन्टाइनमा राजनीतिक दबाबमा खोरेत (FMD) सङ्क्रमित पशु छुटाउन आदेश',
      question:
        'तराईको सीमा नाकामा स्वास्थ्य प्रमाणपत्र नभएका र खोरेत (FMD) को लक्षण देखिएका ४५ पशु बोकेका ३ ट्रक रोकेको २० मिनेटमै एक प्रभावशाली नेताले फोन गरी "तुरुन्त छाड्न" दबाब दिन्छन् । पशु क्वारेन्टाइन अधिकृतको रूपमा के गर्नुहुन्छ ?',
      introduction:
        'सीमाको जैविक सुरक्षा (Biosecurity) मा गरिने एक गल्तीले देशभरका हजारौँ किसानको पशुपालन ध्वस्त पार्न सक्दछ; कानुन फोन आदेशभन्दा माथि हुन्छ ।',
      sections: [
        [
          '१. शिष्ट तर अडिग अस्वीकार र लिखित आदेशको नियम',
          'पशु स्वास्थ्य तथा पशु सेवा ऐन २०५५ विपरीत रोगी पशु छोड्न नसकिने तथ्य विनम्रतापूर्वक राख्ने र अनधिकृत मौखिक फोन आदेश नमानी नियमअनुसार मात्र चल्ने अडान लिने ।',
        ],
        [
          '२. क्वारेन्टाइन आइसोलेसन, ल्याब नमुना र प्रजिअ/भन्सार समन्वय',
          'पशुहरूलाई तत्काल **क्वारेन्टाइन होल्डिङ यार्ड** मा सार्ने, स्वाब परीक्षणका लागि पठाउने र सम्भावित भिड वा जबरजस्ती रोक्न **प्रजिअ, भन्सार प्रमुख र सशस्त्र प्रहरी** लाई तुरुन्तै जानकारी गराई रोक्का मुचुल्का तयार गर्ने ।',
        ],
        [
          '३. फिर्ता पठाउने वा कानुनसम्मत जफत र निसङ्क्रमण',
          'अवैध र सङ्क्रमित पुष्टि भए भन्सार ऐन र पशु स्वास्थ्य ऐनअनुसार **सीमापार फिर्ता (Re-export) वा सुरक्षित नष्ट/निसङ्क्रमण** गरी स्थानीय हाटबजारमा प्रवेश पूर्ण रोक्ने ।',
        ],
        [
          '४. माथिल्लो विभागमा प्रतिवेदन र CCTV सुरक्षा',
          'विभागका महानिर्देशकलाई तथ्यगत प्रतिवेदन पठाउने र नाकाको CCTV फुटेज सुरक्षित राख्ने ।',
        ],
      ],
      conclusion:
        'अडिग व्यावसायिक निष्ठा, सुरक्षा निकायसँगको समन्वय र कडा क्वारेन्टाइनले राष्ट्रव्यापी पशु महामारीबाट देशलाई जोगाउँछ ।',
    },
    rubric: [
      ['Declined verbal phone interference politely and secured CDO/Customs/APF perimeter support.', 'मौखिक दबाब अस्वीकार गरी प्रजिअ/भन्सार/प्रहरी सहयोग लिइएको ।'],
      ['Applied Animal Health Act quarantine isolation, swab testing, and lawful re-export/disinfection.', 'क्वारेन्टाइन आइसोलेसन, स्वाब जाँच र फिर्ता/निसङ्क्रमण कार्यविधि लेखिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4200',
    subject: 'Case Study: Mountain Search & Rescue Protocol',
    marks: 5,
    questionType: 'Case Study',
    sourceTitle: 'Tourism Act 2035 & Mandatory Trekking Guide Regulations',
    sourcePath: GG_PDF,
    en: {
      title: 'Case Study: Unaccompanied Foreign Trekker Disappears in High Restricted Area Without TIMS/Guide',
      question:
        'An embassy alerts your Himalayan District Administration Office (DAO) that a solo foreign trekker missed check-in for 72 hours after sneaking past a trail checkpoint into a restricted snowy pass without a TIMS card, restricted-area permit, or licensed Nepali guide. What coordinated SAR and diplomatic actions do you take?',
      introduction:
        'High-altitude rescue demands rapid multi-agency search mobilization alongside clear consular coordination and post-rescue permit accountability.',
      sections: [
        [
          '1. Immediate Multi-Agency Search & Rescue (SAR) Dispatch',
          'Activate the District Disaster Rescue Committee immediately: mobilize high-altitude **Nepal Army / APF Mountain Rescue teams** and experienced local Sherpa guides, pull last mobile tower/GPS pings via NTA/police cyber help, check all tea-house guest registers along the valley, and request weather-window helicopter air-reconnaissance.',
        ],
        [
          '2. Consular Liaison, Cost Insurance Clarity & Strict Regulation Enforcement',
          'Establish a single focal desk updating the foreign embassy accurately every 6 hours while verifying travel/evacuation insurance coverage; once rescued safely, treat acute altitude illness humanely first before processing statutory **Immigration/Department of Tourism restricted-area fines** cleanly.',
        ],
      ],
      conclusion:
        'Speedy high-altitude SAR mobilization, tower-ping tracking, and transparent embassy coordination save lives while upholding mountain permit laws.',
    },
    ne: {
      title: 'प्रकरण अध्ययन: गाइड र TIMS बिना निषेधित हिमाली क्षेत्रमा एक्लै गएका विदेशी पर्यटक हराउनु',
      question:
        'अनिवार्य गाइड, निषेधित क्षेत्र अनुमति र TIMS बिना लुकेर हिमाली पासतिर गएका एक विदेशी पर्यटक ७२ घण्टादेखि सम्पर्कविहीन भएको भनी दूतावासले प्रजिअ कार्यालयमा खबर गर्छ । के कदम चाल्नुहुन्छ ?',
      introduction:
        'उच्च हिमाली क्षेत्रमा हराएका पर्यटकको खोजीमा समय अत्यन्त संवेदनशील हुने हुँदा तत्काल सुरक्षा उद्धार र कूटनीतिक समन्वय सँगसँगै चल्नुपर्दछ ।',
      sections: [
        [
          '१. तत्काल बहु–निकाय हिमाली उद्धार (SAR) र मोबाइल ट्र्याकिङ',
          'तुरुन्त जिल्ला विपद् व्यवस्थापन समिति सक्रिय पारी **नेपाली सेना र सशस्त्र प्रहरीको उच्च–पर्वतीय उद्धार टोली** तथा स्थानीय अनुभवी गाइड परिचालन गर्ने; प्रहरीमार्फत अन्तिम मोबाइल टावर लोकेसन र बाटोका होटल रजिस्टर जाँच गरी मौसम खुलेलगत्तै हेलिकप्टर रेकी गराउने ।',
        ],
        [
          '२. दूतावास समन्वय, बीमा पुष्टि र उद्धारपछिको कानुनी जरिवाना',
          'प्रत्येक ६ घण्टामा दूतावासलाई यथार्थ अद्यावधिक गराउँदै उद्धार बीमा यकिन गर्ने; जीवित उद्धारपछि पहिले लेक लागेको प्राथमिक उपचार गराई त्यसपछि **पर्यटन/अध्यागमन नियमअनुसार निषेधित क्षेत्र प्रवेश जरिवाना** प्रक्रिया अगाडि बढाउने ।',
        ],
      ],
      conclusion:
        'द्रुत हिमाली उद्धार परिचालन, टावर लोकेसन ट्र्याकिङ र दूतावास समन्वयले पर्यटकको ज्यान जोगाउँदै पर्वतीय कानुनको पालना गराउँछ ।',
    },
    rubric: [
      ['Mobilized Army/APF mountain rescue, mobile-tower pings, teahouse logs, and air recon.', 'सेना/सशस्त्र उद्धार, मोबाइल टावर ट्र्याकिङ र होटल रजिस्टर जाँच सुझाइएको ।'],
      ['Balanced 6-hour embassy updates and medical triage before applying permit-breach fines.', 'दूतावास समन्वय, पहिले स्वास्थ्य उपचार अनि अनुमति उल्लङ्घन जरिवाना उल्लेख भएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4201',
    subject: 'Case Study: Conflict of Interest & Split Procurement',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'Public Procurement Act 2063 (Sec. 8(2)) & Corruption Prevention Act',
    sourcePath: CORR_PDF,
    en: {
      title: 'Case Study: Internal Audit Reveals Deputy Mayor’s Spouse’s Firm Won Split Municipal Workshop Orders',
      question:
        'As newly transferred Municipal CAO, you review internal audit papers revealing that over the last 6 months a catering firm secretly owned by the Deputy Mayor’s spouse received 18 separate "below-Rs.-100,000" direct workshop lunch orders totaling Rs. 1.7 million without competition—and the Deputy Mayor demands you sign payment for the final 4 pending bills today. What do you do?',
      introduction:
        'Splitting contracts to bypass competitive thresholds while steering orders to a politician’s family firm constitutes classic **procurement splitting and conflict-of-interest corruption**.',
      sections: [
        [
          '1. Immediate Payment Freeze on Pending Irregular Bills',
          'Refuse unambiguously to release payment on the 4 pending bills under **Financial Procedures & Fiscal Accountability Act** rules, recording a clear written audit objection noting **two statutory violations**: illegal **Package Splitting** (PPA Sec. 8(2) prohibiting dividing requirements to evade sealed quotation/e-bidding) and acute **Conflict of Interest** (*Swartha Bajhiyeko*) under Good Governance and Procurement Acts.',
        ],
        [
          '2. Formal Disclosure Audit & Departmental/CIAA Escalation',
          'Order the Internal Audit & Store Sections to compile all 18 invoices, PAN ownership/tax registration details, and who authorized the split orders; report the conflict-of-interest dossier formally to the **Mayor/Municipal Executive, Office of the Auditor General (OAG), and CIAA**—shielding yourself from abetment liability.',
        ],
        [
          '3. Structural Preventive Safeguards Inside Municipal Procurement',
          'Enforce **SuTRA Cumulative PAN-Lock Rules** capping annual direct purchases per supplier across all wards/sections, require mandatory **Signed Conflict-of-Interest Declarations** from elected officials/staff families, and float an annual open competitive **Rate-Contract (Framework Agreement)** for municipal catering.',
        ],
        [
          '4. Principled Political Boundary Management',
          'Explain politely to the Deputy Mayor that protecting elected leaders themselves from CIAA prosecution requires halting unlawful split payouts immediately.',
        ],
      ],
      conclusion:
        'Halting split payouts, enforcing PAN-level cumulative locks, and adopting annual rate contracts end political patronage procurement cleanly.',
    },
    ne: {
      title: 'प्रकरण अध्ययन: उपप्रमुखको जीवनसाथीको फर्मलाई टुक्र्याएर (Split) दिइएका क्याटरिङ बिल भुक्तानी दबाब',
      question:
        'नयाँ प्रमुख प्रशासकीय अधिकृतका रूपमा हाजिर हुँदा ६ महिनामा उपप्रमुखको श्रीमान्/श्रीमतीको क्याटरिङ फर्मलाई प्रतिस्पर्धा छल्न १ लाखमुनि टुक्र्याएर १८ पटकमा रु. १७ लाखको काम दिइएको र बाँकी ४ बिल आजै पास गर्न उपप्रमुखले दबाब दिइरहनुभएको छ । के निर्णय लिनुहुन्छ ?',
      introduction:
        'खरिद सीमा छल्न काम टुक्र्याउनु र जनप्रतिनिधिको परिवारलाई ठेक्का दिनु **खरिद ऐन र स्वार्थको द्वन्द्व (Conflict of Interest)** विरुद्धको गम्भीर भ्रष्टाचार कसुर हो ।',
      sections: [
        [
          '१. बाँकी ४ बिल भुक्तानी तत्काल रोक्का र कानुनी अडान',
          'सार्वजनिक खरिद ऐन दफा ८(२) विपरीत **प्याकेज टुक्र्याएको** र **स्वार्थ बाझिएको** कारण देखाई बाँकी ४ बिलको भुक्तानी स्पष्ट लिखित कैफियतसहित तत्काल रोक्ने ।',
        ],
        [
          '२. १८ ओटै बिलको आन्तरिक छानबिन र अख्तियार/महालेखा प्रतिवेदन',
          'आन्तरिक लेखापरीक्षणमार्फत फर्मको PAN स्वामित्व र आदेश दिने अधिकारीको विवरण सङ्कलन गरी नगरप्रमुख, महालेखापरीक्षक र आवश्यक देखिए **अख्तियार दुरुपयोग अनुसन्धान आयोग** मा प्रतिवेदन पठाई आफू मतियार नबन्ने ।',
        ],
        [
          '३. संस्थागत सुधार: SuTRA PAN–लक र वार्षिक दररेट ठेक्का',
          'प्रणालीमै एउटै PAN नम्बरमा वर्षभरि सोझै खरिद सीमा नाघ्न नदिने लकिङ राख्ने, जनप्रतिनिधि/कर्मचारीको स्वार्थ घोषणापत्र अनिवार्य गर्ने र खाजा–नास्ताका लागि वार्षिक प्रतिस्पर्धी **दररेट सम्झौता (Framework Contract)** गर्ने ।',
        ],
        [
          '४. शालीन राजनीतिक संवाद',
          'अवैध भुक्तानी रोक्नु जनप्रतिनिधि स्वयम्लाई भविष्यको भ्रष्टाचार मुद्दाबाट जोगाउनु हो भनी कानुनी यथार्थ सम्झाउने ।',
        ],
      ],
      conclusion:
        'अवैध भुक्तानी रोक्का, PAN सीमा नियन्त्रण र वार्षिक दररेट ठेक्काले स्थानीय तहको स्वार्थपरक खरिद विकृति अन्त्य गर्दछ ।',
    },
    rubric: [
      ['Halted pending bills explicitly citing PPA Sec. 8(2) splitting and conflict-of-interest rules.', 'प्याकेज टुक्र्याउने दफा ८(२) र स्वार्थको द्वन्द्व देखाई भुक्तानी रोकिएको ।'],
      ['Escalated PAN/invoice audit and installed SuTRA PAN caps plus open catering rate contracts.', 'PAN स्वामित्व जाँच, SuTRA सीमा लकिङ र वार्षिक दररेट ठेक्का सुधार सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4202',
    subject: 'Case Study: AI Deepfake & Cyber Crisis',
    marks: 5,
    questionType: 'Case Study',
    sourceTitle: 'Electronic Transactions Act 2063 & National Cybersecurity Policy',
    sourcePath: ETA_PDF,
    en: {
      title: 'Case Study: Viral AI Deepfake Audio Impersonates CDO Demanding Bribes During Highway Talks',
      question:
        'At the height of sensitive highway land-acquisition compensation talks, an AI-cloned deepfake voice clip sounding exactly like you (the CDO) soliciting "5% cuts" from landowners goes viral on TikTok and local Facebook pages—threatening protests outside the DAO. What rapid crisis steps do you execute?',
      introduction:
        'Synthetic AI audio deepfakes weaponize instant virality against public trust; silent hesitation within the first hour is fatal to credibility.',
      sections: [
        [
          '1. Instant Transparent Public Rebuttal & Forensic Cyber Complaint',
          'Within **60 minutes**, publish an official signed DAO notice plus a **live video statement** alongside local journalists/CDO committee members exposing the synthetic audio, immediately filing a formal complaint with **Nepal Police Cyber Bureau** under **ETA 2063 Sec. 47 / Cyber Fraud** to trace originating accounts and demand platform takedowns.',
        ],
        [
          '2. Multi-Stakeholder Compensation Transparency Shield',
          'Protect the highway acquisition process by convening the all-party **Land Valuation Committee (*Mulya Nirdharan Samiti*)** publicly—publishing objective valuation rates and committing 100% direct bank-to-owner e-payments eliminating middleman suspicion completely.',
        ],
      ],
      conclusion:
        'Rapid live-video rebuttal, Cyber Bureau forensic tracing, and transparent valuation disclosures neutralize AI smear campaigns swiftly.',
    },
    ne: {
      title: 'प्रकरण अध्ययन: राजमार्ग मुआब्जा वार्ताका बेला प्रजिअकै आवाजमा नक्कली AI डिपफेक अडियो भाइरल हुनु',
      question:
        'संवेदनशील राजमार्ग मुआब्जा निर्धारणका बेला जग्गाधनीसँग "५% कमिसन मागेको" जस्तो ठ्याक्कै तपाईं (प्रजिअ) को आवाज मिल्ने AI डिपफेक अडियो टिकटक/फेसबुकमा भाइरल भई प्रदर्शन सुरु हुन लाग्यो । तत्काल के गर्नुहुन्छ ?',
      introduction:
        'कृत्रिम बौद्धिकता (AI Deepfake) बाट सिर्जित नक्कली अडियोले प्रशासनिक निष्ठामाथि क्षणभरमै आक्रमण गर्न सक्ने हुँदा तुरुन्त तथ्यपरक प्रतिकार आवश्यक हुन्छ ।',
      sections: [
        [
          '१. ६० मिनेटभित्र प्रत्यक्ष भिडियो खण्डन र साइबर ब्युरोमा उजुरी',
          'तत्काल आधिकारिक विज्ञप्ति र स्थानीय पत्रकारकै सामु **प्रत्यक्ष भिडियो मार्फत तथ्य खण्डन** सार्वजनिक गर्ने; साथै विद्युतीय कारोबार ऐन २०६३ बमोजिम स्रोत पहिचान र सामग्री हटाउन **नेपाल प्रहरी साइबर ब्युरो** मा फरेन्सिक जाँच उजुरी दर्ता गर्ने ।',
        ],
        [
          '२. मुआब्जा निर्धारण समितिको पूर्ण पारदर्शिता',
          'जग्गा मूल्याङ्कन समितिको बैठक र दररेट पूर्ण पारदर्शी रूपमा सार्वजनिक गरी शतप्रतिशत मुआब्जा बिचौलियारहित सिधै जग्गाधनीको बैङ्क खातामा पठाउने सुनिश्चितता देखाउने ।',
        ],
      ],
      conclusion:
        'द्रुत प्रत्यक्ष खण्डन, साइबर फरेन्सिक उजुरी र पारदर्शी मुआब्जा भुक्तानीले AI चरित्रहत्यालाई निस्तेज पार्दछ ।',
    },
    rubric: [
      ['Issued rapid 60-minute live rebuttal and triggered Nepal Police Cyber Bureau forensic tracing.', '६० मिनेटमै प्रत्यक्ष खण्डन र साइबर ब्युरो फरेन्सिक उजुरी गरिएको ।'],
      ['Shielded highway acquisition integrity via public rate disclosure and direct bank payouts.', 'मुआब्जा दररेट पारदर्शिता र सिधै बैङ्क भुक्तानी विश्वास बहाल सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4203',
    subject: 'Case Study: Exam Day Infrastructure Contingency',
    marks: 5,
    questionType: 'Case Study',
    sourceTitle: 'National Examination Board Guidelines & Local Administration Act',
    sourcePath: GG_PDF,
    en: {
      title: 'Case Study: High-Voltage Transformer Explodes Beside Exam Hall Hours Before Grade 12 Boards',
      question:
        'At 5:30 AM—just 2.5 hours before 650 students sit Grade 12 national board exams—an electrical transformer beside the school exam center catches fire, cutting power, leaving burnt smoke odor in Ground-Floor rooms and panicked parents outside. How do you rescue exam day smoothly?',
      introduction:
        'National examination disruptions risk mass trauma and unfair advantages unless administrators deploy swift safety-first engineering workarounds.',
      sections: [
        [
          '1. Immediate Safety Clearance, NEA Isolation & Venue Re-Allocation',
          'Coordinate instantly with **Fire Brigade and NEA Emergency Line** to isolate power, douse sparks, and obtain technical structural clearance declaring the school safe; relocate examinees out of smoky ground rooms into clean upper/adjacent classrooms or a pre-mapped **backup neighboring school hall** within walking distance.',
        ],
        [
          '2. Generator Lighting, NEB Protocol Compliance & Calm Parent Communication',
          'Borrow a portable municipal/hospital **silent generator** for dark/inner exam rooms if daylight is insufficient, notify **District Exam Coordination Committee (CDO/DECU)** formally logging a time-extension/grace-minute *Muchulka* if start shifts by 15–30 minutes, and announce clear seating maps over megaphones calming anxious parents.',
        ],
      ],
      conclusion:
        'NEA isolation, safe room shifts, backup generators, and official grace-time logs preserve both student safety and exam fairness.',
    },
    ne: {
      title: 'प्रकरण अध्ययन: कक्षा १२ परीक्षा सुरु हुनु २.५ घण्टाअघि परीक्षा केन्द्रछेउ ट्रान्सफर्मर पड्किनु',
      question:
        'बिहान ५:३० बजे ६५० विद्यार्थीको कक्षा १२ परीक्षा केन्द्रनजिकैको उच्च–भोल्टेज ट्रान्सफर्मर विस्फोट भई आगलागी र धुवाँ फैलिँदा अभिभावक आत्तिएका छन् । परीक्षा सुरक्षित र मर्यादित रूपमा कसरी सम्पन्न गर्नुहुन्छ ?',
      introduction:
        'राष्ट्रिय परीक्षाको दिनमा हुने आकस्मिक भौतिक दुर्घटनामा विद्यार्थीको सुरक्षा र परीक्षाको निष्पक्षता दुवैलाई तत्काल व्यावहारिक समन्वयले जोगाउनुपर्दछ ।',
      sections: [
        [
          '१. दमकल/प्राधिकरणबाट सुरक्षा प्रमाणीकरण र धुवाँमुक्त कक्षा स्थानान्तरण',
          'तुरुन्त **दमकल र नेपाल विद्युत् प्राधिकरण** बाट लाइन विच्छेद तथा आगो नियन्त्रण गरी प्राविधिक सुरक्षा यकिन गर्ने; धुवाँ पसेको भुइँतला खाली गरी माथिल्ला हावादार कोठा वा नजिकैको वैकल्पिक विद्यालयमा सिट व्यवस्थापन सार्ने ।',
        ],
        [
          '२. जेनेरेटर व्यवस्था, समय समायोजन मुचुल्का र अभिभावक सूचना',
          'उज्यालो नपुग्ने कोठामा पालिकाको वैकल्पिक जेनेरेटर राख्ने, १५–३० मिनेट ढिलाइ भए **जिल्ला परीक्षा समन्वय समिति (प्रजिअ)** सँग समन्वय गरी अतिरिक्त समय मुचुल्का गर्ने तथा लाउडस्पिकरबाट अभिभावकलाई स्पष्ट जानकारी दिने ।',
        ],
      ],
      conclusion:
        'विद्युत् सुरक्षा यकिन, वैकल्पिक कोठा र आधिकारिक समय समायोजनले विद्यार्थीको सुरक्षा र परीक्षाको मर्यादा दुवै जोगाउँछ ।',
    },
    rubric: [
      ['Secured NEA/Fire clearance before shifting examinees cleanly out of smoky rooms.', 'दमकल/प्राधिकरण सुरक्षा पक्का गरी धुवाँमुक्त कोठा/केन्द्रमा सारिएको ।'],
      ['Arranged backup generator power, parent megaphone updates, and NEB/CDO time-extension logs.', 'जेनेरेटर, अभिभावक सूचना र अतिरिक्त समय मुचुल्का समन्वय लेखिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4204',
    subject: 'Case Study: Foreign Investment & Local Authority Dispute',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'FITTA 2075, LGOA 2074 & Environment Protection Act 2076',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Case Study: Foreign Hydro Developer Threatens Arbitration After New Mayor Abruptly Seals Crusher Plant',
      question:
        'A newly elected Mayor abruptly orders municipal police to padlock the licensed aggregate crusher plant of a major foreign-funded hydropower project—citing dusty roads and election promises—without prior written notice or environmental hearing. The developer threatens international arbitration and Rs. 15 million/day delay claims. As CAO, how do you resolve this lawfully?',
      introduction:
        'Arbitrary municipal shutdowns of federally licensed FDI energy projects invite crippling sovereign compensation claims; lawful environmental regulation works through due process, not surprise padlocks.',
      sections: [
        [
          '1. Candid Legal Briefing on *Ultra Vires* Risk & Sovereign Liability',
          'Advise the Mayor respectfully in writing under **LGOA 2074 and Good Governance rules** that padlocking a federally licensed EIA-cleared project plant without statutory show-cause notice violates due process and exposes the municipality and federal government to massive contractual delay damages.',
        ],
        [
          '2. Lawful Conditional Unsealing Tied to Strict Dust & Royalty Compliance',
          'Convene an urgent tripartite meeting (Mayor, Project Director, DAO/EIA unit) replacing the unlawful lockout with a **Binding 10-Day Environmental Compliance Order**: unseal operations strictly conditional on installing water-sprinkler trucks, tarpaulin haulage covers, crusher enclosures, and clearing any verified **local aggregate extraction royalties** under provincial/local laws.',
        ],
        [
          '3. Tripartite Monitoring Committee & Community Benefit Resolution',
          'Establish a weekly joint compliance check featuring ward citizens alongside municipal engineers, ensuring dust pollution drops demonstrably while project concrete pours stay on schedule.',
        ],
        [
          '4. Federal–Local Jurisdictional Coordination',
          'Keep the **Investment Board / Ministry of Energy and CDO** formally briefed so investor confidence and local environmental dignity remain protected jointly.',
        ],
      ],
      conclusion:
        'Replacing surprise padlocks with conditional environmental compliance orders and royalty clarity satisfies local voters while neutralizing multi-million arbitration threats.',
    },
    ne: {
      title: 'प्रकरण अध्ययन: नयाँ नगरप्रमुखले पूर्वसूचनाबिना विदेशी जलविद्युत् आयोजनाको क्रसर प्लान्ट सिल गर्नु',
      question:
        'नवनिर्वाचित नगरप्रमुखले धुलो र चुनावी वाचाको नाममा बिनासूचना र सुनुवाइविना विदेशी लगानीको ठूलो जलविद्युत् आयोजनाको इजाजतप्राप्त क्रसर सिल गर्दा कम्पनीले दैनिक डेढ करोड क्षतिपूर्ति र अन्तर्राष्ट्रिय मध्यस्थताको चेतावनी दिएको छ । प्रप्रअको रूपमा कसरी सुल्झाउनुहुन्छ ?',
      introduction:
        'विधिसम्मत सूचना र वातावरणीय सुनुवाइबिना संघीय इजाजतप्राप्त FDI आयोजना अचानक बन्द गर्दा राज्यले ठूलो आर्थिक हर्जाना व्यहोर्नुपर्ने जोखिम आउँछ ।',
      sections: [
        [
          '१. नगरप्रमुखलाई कानुनी जोखिम र अधिकार क्षेत्रको स्पष्ट राय',
          'स्थानीय सरकार सञ्चालन ऐन र सुशासन ऐनबमोजिम सुनुवाइको मौका नदिई क्रसर बन्द गर्दा **अधिकार क्षेत्र नाघिने र दैनिक विलम्ब हर्जाना लाग्ने** कानुनी राय लिखित रूपमै नगरप्रमुखलाई अवगत गराउने ।',
        ],
        [
          '२. १० दिने सशर्त वातावरणीय सुधार र स्थानीय रोयल्टी सहमति',
          'नगरप्रमुख, आयोजना प्रमुख र प्रजिअबीच त्रिपक्षीय बैठक बसाई अवैध ताला खोल्ने र सोको बदलामा **१० दिनभित्र पानी छर्कने ट्याङ्कर, त्रिपाल, क्रसर कभर र बाँकी स्थानीय ढुङ्गा–गिट्टी रोयल्टी** बुझाउने बाध्यकारी सहमति गराउने ।',
        ],
        [
          '३. वडावासीसहितको संयुक्त साप्ताहिक अनुगमन',
          'वडा प्रतिनिधि र प्राविधिक सम्मिलित टोलीबाट साप्ताहिक धुलो नियन्त्रण जाँच गराई नागरिकको स्वास्थ्य र आयोजनाको समयतालिका दुवै सुरक्षित गर्ने ।',
        ],
        [
          '४. लगानी बोर्ड र ऊर्जा मन्त्रालयसँग समन्वय',
          'विदेशी लगानीको विश्वसनीयता कायम राख्न संघीय निकायलाई सकारात्मक निकासको जानकारी पठाउने ।',
        ],
      ],
      conclusion:
        'अवैध तालाबन्दीलाई कडा सशर्त वातावरणीय अनुपालन र रोयल्टी असुलीमा रूपान्तरण गर्नाले स्थानीय हित र लगानी सुरक्षा दुवै जोगिन्छ ।',
    },
    rubric: [
      ['Advised Mayor respectfully on due-process ultra-vires risks and sovereign delay claims.', 'सुनुवाइविना सिलबन्दीको कानुनी जोखिम र हर्जाना दायित्व स्पष्ट पारिएको ।'],
      ['Brokered conditional unsealing tied to dust-sprinkler compliance and local aggregate royalties.', 'पानी छर्कने/त्रिपाल सर्त र स्थानीय रोयल्टी असुलीसहित त्रिपक्षीय सहमति गरिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4205',
    subject: 'Case Study: Administrative Compassion & Documentation',
    marks: 5,
    questionType: 'Case Study',
    sourceTitle: 'Social Security Act 2075 & Citizen-Centric Administration',
    sourcePath: GG_PDF,
    en: {
      title: 'Case Study: Destitute 74-Year-Old Widow Denied Pension for 14 Months Over One-Letter Typo',
      question:
        'A frail 74-year-old single woman living alone breaks down crying at your municipal desk because computer software blocked her social security allowance for 14 months—merely because her old Citizenship card reads "Thapa Magar" while her new NID card dropped a space ("Thapamagar"). How do you resolve her hardship humanely and cleanly?',
      introduction:
        'Rigid software validation must serve vulnerable citizens, never punish illiterate elders for historical clerical spacing errors committed by the state itself.',
      sections: [
        [
          '1. Same-Day *Tadaak* Verification & Assisted Correction Bridge',
          'Do not bounce the elderly woman back to distant DAO queues alone; verify her original **Citizenship *Dhadda* photo, National ID number, and Ward relationship record** immediately, issue a fast-track **Same-Person Certification (*Ekai Vyakti Pramanit*)** / DAO clerical amendment forwarding slip under simplified mismatch rules, and assign a ward helpdesk staffer to assist her digitally.',
        ],
        [
          '2. Protecting Retroactive Arrears & System Mismatch Rule Patch',
          'Record formal administrative attestation proving continuous genuine identity so her missed **unpaid quarterly arrears** (subject to Social Security Act eligibility windows) are restored cleanly, while proposing fuzzy-string + biometric matching to DoNIDCR.',
        ],
      ],
      conclusion:
        'Compassion-driven same-day helpdesk intervention and single-person certification uphold substantive justice over petty clerical typos.',
    },
    ne: {
      title: 'प्रकरण अध्ययन: हिज्जेमा एक अक्षर/स्पेस फरक पर्दा ७४ वर्षीया असहाय एकल महिलाको भत्ता १४ महिना रोकिनु',
      question:
        'नागरिकतामा "Thapa Magar" र राष्ट्रिय परिचयपत्रमा स्पेस छुटेर "Thapamagar" टाइप भएकै कारण एक ७४ वर्षीया असहाय वृद्धाको सामाजिक सुरक्षा भत्ता १४ महिनादेखि सफ्टवेयरले रोकेको छ । मानवीय र कानुनसम्मत निकास कसरी दिनुहुन्छ ?',
      introduction:
        'सरकारी अभिलेखकै सामान्य टङ्कण त्रुटिको सजाय असहाय ज्येष्ठ नागरिकले पाउनु प्रशासनिक संवेदनहीनता हो ।',
      sections: [
        [
          '१. एकैदिनमै "एउटै व्यक्ति प्रमाणित" र हेल्पडेस्क सहजीकरण',
          'असहाय वृद्धालाई एक्लै विभिन्न अड्डा नदौडाई मूल **नागरिकता ढड्डा, बायोमेट्रिक NID र वडा अभिलेख** भिडाएर तत्काल **एउटै व्यक्ति सिफारिस/सच्चाउने सहजीकरण** गरी पञ्जीकरण तथा प्रजिअ कार्यालयसँग समन्वय गर्ने ।',
        ],
        [
          '२. रोक्का भत्ता र प्रणालीमा बायोमेट्रिक प्राथमिकता',
          'व्यक्ति एकै भएको प्रमाणित भएपछि सामाजिक सुरक्षा नियमानुसार पाउनुपर्ने रोकिएको भत्ता खुलाउने र भविष्यमा यस्ता स्पेस/हिज्जे फरकमा नागरिकता–NID बायोमेट्रिक आधारमा मिलान गर्ने सुधार प्रस्ताव पठाउने ।',
        ],
      ],
      conclusion:
        'संवेदनशील हेल्पडेस्क र बायोमेट्रिक पहिचान प्रमाणिकरणले अक्षर–त्रुटिका कारण गरिब वृद्धाको बाँच्ने अधिकार खोसिन दिँदैन ।',
    },
    rubric: [
      ['Avoided bouncing elder across offices; used Dhadda/NID cross-check and helpdesk support.', 'अड्डा नघुमाई ढड्डा/NID मिलान र हेल्पडेस्कबाट एकै व्यक्ति प्रमाणीकरण गरिएको ।'],
      ['Pursued lawful release of withheld allowance and DoNIDCR fuzzy-matching feedback.', 'रोकिएको भत्ता निकास र सफ्टवेयर हिज्जे–बायोमेट्रिक सुधार सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4206',
    subject: 'Case Study: Political Vendetta & Public Asset Destruction',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'Financial Procedures & Fiscal Accountability Act 2076 & LGOA 2074',
    sourcePath: PF_PDF,
    en: {
      title: 'Case Study: Newly Elected Rural Chair Orders Bulldozing Rival’s 80%-Built Community Shed',
      question:
        'A newly elected Rural Municipality Chair orders an office JCB driver to demolish an 80%-completed Rs. 4 million public agricultural collection shed initiated by the defeated former Chair—claiming "the location was politically biased" and wanting to build a park instead. As CAO, how do you stop wasteful destruction and guide lawful continuity?',
      introduction:
        'Public infrastructure funded by taxpayers belongs to citizens permanently, never to individual mayors or parties; demolishing usable state assets out of political spite is criminal fiscal waste.',
      sections: [
        [
          '1. Immediate Written Restraint Order Stopping Demolition',
          'Issue an immediate **written operational hold** instructing the municipal storekeeper and JCB operator **not to mobilize equipment** without legal Executive resolution and formal **Board-of-Survey Write-Off (*Lilaam / Minaha*)**—reminding the Chair politely that destroying Rs. 3.2 million of usable public assets triggers personal **OAG *Beruju* recovery (*Asul Upar*)** and CIAA prosecution for public property damage (*Sarwajanik Sampatti Hani*).',
        ],
        [
          '2. Invoking Statutory Asset-Protection & Handover Continuity Norms',
          'Cite constitutional and **Financial Accountability Act 2076** continuity duties showing that completed/near-completed public structures can never be bulldozed unless technically condemned as structurally unsafe by certified structural engineers.',
        ],
        [
          '3. Offering Constructive Win-Win Political Repurposing',
          'Give the new Chair an honorable policy exit: keep the existing 80% structure intact, complete the final 20% cleanly, and **repurpose or co-brand** half the facility under his priority mandate (e.g., Cold-Storage + Youth Digital Agri-Hub beside the proposed park) so his vision shines without wasting millions.',
        ],
        [
          '4. Safeguarding Subordinates & Escalating if Coerced',
          'Protect JCB drivers and junior engineers with written refusal records, alerting the **DCC, OAG, and CDO** immediately if unlawful demolition is attempted via hired private machines.',
        ],
      ],
      conclusion:
        'Firm written asset-protection stops, personal *Beruju* warnings, and constructive facility repurposing safeguard public wealth from partisan vandalism.',
    },
    ne: {
      title: 'प्रकरण अध्ययन: राजनीतिक प्रतिशोधमा पूर्वप्रमुखले बनाएको ८०% सम्पन्न कृषि केन्द्र डोजर लगाएर भत्काउने आदेश',
      question:
        'नवनिर्वाचित गाउँपालिका अध्यक्षले निवर्तमान अध्यक्षको पालामा रु. ४० लाख खर्चेर ८०% निर्माण भइसकेको सार्वजनिक कृषि संकलन केन्द्र "राजनीतिक पूर्वाग्रहले बनेको" भन्दै पालिकाकै JCB लगाएर भत्काउन आदेश दिनुहुन्छ । प्रप्रअको रूपमा कसरी रोक्नुहुन्छ ?',
      introduction:
        'करदाताको पैसाबाट बनेको सार्वजनिक संरचना कुनै नेता वा दलको निजी सम्पत्ति होइन; राजनीतिक इबीमा राज्यको सम्पत्ति भत्काउनु अक्षम्य आर्थिक अपराध हो ।',
      sections: [
        [
          '१. JCB परिचालनमा तत्काल लिखित रोक र असुलउपर चेतावनी',
          'जिन्सी र चालकलाई तत्काल **लिखित कार्यरोक्का आदेश** दिई प्राविधिक लिलाम/मिनाहा निर्णयबिना सरकारी मेसिन नचलाउन निर्देशन दिने; अध्यक्षज्यूलाई प्रचलित **आर्थिक कार्यविधि तथा वित्तीय उत्तरदायित्व ऐन** अनुसार रु. ३२ लाखको सार्वजनिक सम्पत्ति नष्ट गरेमा **व्यक्तिगत बेरुजु असुलउपर र अख्तियार मुद्दा** लाग्ने कानुनी तथ्य विनम्रतापूर्वक लिखित पेश गर्ने ।',
        ],
        [
          '२. प्राविधिक अयोग्यताबाहेक भत्काउन नपाइने कानुनी व्यवस्था',
          'स्वीकृत इन्जिनियरबाट संरचना जोखिमपूर्ण प्रमाणित नभएसम्म चालु सरकारी सम्पत्ति भत्काउन कानुनले पूर्ण निषेध गरेको स्पष्ट पार्ने ।',
        ],
        [
          '३. सम्मानजनक राजनीतिक निकास: बहुउपयोगी रूपान्तरण',
          'नयाँ अध्यक्षको प्रतिष्ठा पनि जोगिने गरी बाँकी २०% काम पूरा गरी सोही भवनलाई **शीतभण्डार र युवा कृषि सूचना केन्द्र** तथा वरपर उहाँले चाहेको पार्कसँग एकीकृत गर्ने विन–विन प्रस्ताव राख्ने ।',
        ],
        [
          '४. कर्मचारी संरक्षण र बाह्य डोजर विरुद्ध प्रजिअ/जिसस सूचना',
          'अवैध आदेश नमान्ने चालक र इन्जिनियरको सुरक्षा गर्दै निजी डोजर ल्याएमा तत्काल **प्रजिअ र जिसस** लाई रोक्न पत्राचार गर्ने ।',
        ],
      ],
      conclusion:
        'लिखित रोक्का, व्यक्तिगत हर्जानाको कानुनी बोध र सिर्जनात्मक बहुउपयोगी योजनाले सार्वजनिक सम्पत्तिलाई राजनीतिक प्रतिशोधबाट जोगाउँछ ।',
    },
    rubric: [
      ['Issued immediate written equipment hold and explained personal OAG Beruju/CIAA liability.', 'डोजर रोक्का आदेश र सार्वजनिक सम्पत्ति नष्ट गर्दा लाग्ने व्यक्तिगत बेरुजु/अख्तियार दायित्व बताइएको ।'],
      ['Proposed win-win structural completion and repurposing alongside CDO/DCC safeguard.', 'बाँकी काम पूरा गरी बहुउपयोगी बनाउने विन–विन निकास र प्रजिअ/जिसस सुरक्षा समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4207',
    subject: 'Case Study: Stateless/Undocumented Medical Distress',
    marks: 5,
    questionType: 'Case Study',
    sourceTitle: 'Constitution Art. 35, Immigration Act 2049 & Humanitarian Norms',
    sourcePath: CONST_PDF,
    en: {
      title: 'Case Study: Police Bring Injured Undocumented Foreign Traveler Without Embassy in Kathmandu',
      question:
        'District Police bring an injured, feverish foreign national holding zero passport or ID papers—claiming nationality of a small country with no resident embassy in Nepal—seeking both emergency hospital admission and immigration clearance. Outline your coordinated CDO response.',
      introduction:
        'Emergency healthcare is a non-derogable humanitarian imperative; administrative immigration verification follows after life stabilization.',
      sections: [
        [
          '1. Immediate Emergency Medical Admission & Welfare Custody',
          'Direct the Provincial/District Hospital immediately via DAO humanitarian letter to treat the trauma/fever first—never letting missing passport papers block emergency life-saving care—assigning a calm interpreter/social worker and secure hospital-ward police watch.',
        ],
        [
          '2. MoFA–Consular Channel, Interpol Verification & UNHCR Check',
          'Once medically stable, obtain voluntary fingerprints and photograph sent through **MoFA Consular Department and Department of Immigration** to the nearest non-resident **accredited embassy (e.g., New Delhi)** and **Interpol**, while checking respectfully with **UNHCR** whether asylum/trafficking protection applies before making any custody or repatriation order.',
        ],
      ],
      conclusion:
        'Humanitarian medical treatment first, followed by MoFA/Interpol non-resident consular verification, preserves life and border legality.',
    },
    ne: {
      title: 'प्रकरण अध्ययन: काठमाडौँमा दूतावास नभएको देशको घाइते तथा कागजातविहीन विदेशी नागरिक भेटिनु',
      question:
        'राहदानी र परिचयपत्र केही नभएका, नेपालमा आवासीय दूतावाससमेत नभएको देशका घाइते तथा ज्वरो आएका विदेशी नागरिकलाई प्रहरीले प्रजिअ कार्यालय ल्यायो । मानवीय र कानुनी समन्वय कसरी गर्नुहुन्छ ?',
      introduction:
        'आकस्मिक स्वास्थ्योपचार कागजपत्रमा अड्किनु हुँदैन; पहिले जीवनरक्षा अनि मात्र कूटनीतिक र अध्यागमन प्रमाणीकरण गरिनुपर्दछ ।',
      sections: [
        [
          '१. निःसर्त आकस्मिक उपचार र मानवीय सुरक्षा',
          'कागजात नभएको निहुँमा उपचार नरोक्न जिल्ला अस्पताललाई तत्काल मानवीय सिफारिस गरी भर्ना गराउने, दोभाषे तथा सामान्य प्रहरी निगरानीसहित सुरक्षित उपचार व्यवस्था मिलाउने ।',
        ],
        [
          '२. परराष्ट्र–कन्सुलर र गैर–आवासीय दूतावास/इन्टर्पोल समन्वय',
          'स्वास्थ्य स्थिर भएपछि बायोमेट्रिक विवरण र फोटोसहित **परराष्ट्र मन्त्रालय र अध्यागमन विभाग** मार्फत नयाँ दिल्लीस्थित **गैर–आवासीय दूतावास र इन्टर्पोल** बाट पहिचान यकिन गराउने तथा बेचबिखन वा शरणार्थी जोखिम भए **UNHCR** को रायसमेत लिने ।',
        ],
      ],
      conclusion:
        'पहिले आकस्मिक उपचार र त्यसपछि परराष्ट्र/इन्टर्पोल कन्सुलर समन्वयले मानवता र अध्यागमन कानुन दुवैको सम्मान गर्दछ ।',
    },
    rubric: [
      ['Guaranteed unconditional emergency medical admission prior to immigration formalities.', 'कागजातबिना नै पहिले जीवनरक्षक उपचार सुनिश्चित गरिएको ।'],
      ['Routed biometrics via MoFA/Immigration to accredited non-resident embassy and UNHCR.', 'परराष्ट्र/अध्यागमनमार्फत गैर–आवासीय दूतावास र UNHCR समन्वय उल्लेख गरिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4208',
    subject: 'Case Study: Pharmaceutical Crime & Public Health',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'Drugs Act 2035 & Consumer Protection Act 2075',
    sourcePath: CORR_PDF,
    en: {
      title: 'Case Study: Inspector Uncovers Politically Backed Wholesaler Erasing Expiry Dates on Pediatric Antibiotics',
      question:
        'During an inspection tip-off, you—the Drug Inspector—catch workers inside a politically connected regional medical wholesaler wiping old expiry dates off pediatric antibiotic syrups using thinner and stamping fresh 2028 dates. Local strongmen gather outside warning you to "compromise quietly." Detail your emergency and legal protocol.',
      introduction:
        'Counterfeiting expiry dates on pediatric medicines is tantamount to premeditated poisoning of infants; zero compromise is permissible.',
      sections: [
        [
          '1. Lockdown of Evidence, Live Video & Immediate Armed Backup',
          'Refuse intimidation immediately; alert the **CDO, District Police Chief, and DDA Director-General** discreetly within 2 minutes requesting armed squad perimeter security; meanwhile capture continuous **video of thinner bottles, rubber date stamps, and altered batches**, halting any stock movement.',
        ],
        [
          '2. Airtight Seizure, Three-Part Sampling & Warehouse Sealing',
          'Execute an ironclad **Seizure *Muchulka*** inside witness view, collecting **three-part sealed samples** of both altered and unaltered lots plus solvent/stamps for **National Medicines Laboratory (NML)** forensic confirmation, and affix official **Drug Act seals (*Silbandi*)** across the entire cold-room and godown.',
        ],
        [
          '3. Urgent Public Recall & License Suspension',
          'Issue an emergency **Batch-Number Public Recall Alert** within hours via provincial health portals and pharmacies so retailers pull toxic pediatric bottles off shelves immediately; suspend the wholesaler’s registration under **Drugs Act 2035**.',
        ],
        [
          '4. Non-Compoundable Criminal Prosecution',
          'File criminal prosecution in District Court seeking maximum imprisonment and asset forfeiture without settlement (*Milapatra*), shielding inspection officers via formal witness protection.',
        ],
      ],
      conclusion:
        'Rapid police perimeter, NML forensic sealing, urgent batch recalls, and uncompromising prosecution save children’s lives and smash medicine mafias.',
    },
    ne: {
      title: 'प्रकरण अध्ययन: बालबालिकाको एन्टिबायोटिकको म्याद मेटाएर नयाँ मिति छाप्ने राजनीतिक पहुँचवाला थोक औषधि पसल',
      question:
        'छड्के जाँचमा एक राजनीतिक पहुँचवाला थोक औषधि डिपोमा बालबालिकाले खाने एन्टिबायोटिकको पुरानो म्याद थिनरले मेटाएर सन् २०२८ को नक्कली मिति छाप्दै गरेको रङ्गेहात भेटियो र बाहिर गुन्डाहरू जम्मा भई मिल्न दबाब दिइरहेका छन् । के कदम चाल्नुहुन्छ ?',
      introduction:
        'बालबालिकाको जीवनरक्षक औषधिमा म्याद कीर्ते गर्नु नरसंहारसरह जघन्य अपराध हो; यसमा कुनै पनि सम्झौता वा डरको स्थान हुँदैन ।',
      sections: [
        [
          '१. २ मिनेटभित्र सशस्त्र प्रहरी र प्रजिअ सुरक्षा तथा भिडियो प्रमाण',
          'धम्कीलाई बेवास्ता गर्दै तुरुन्त **प्रजिअ, प्रहरी प्रमुख र औषधि व्यवस्था विभाग** मा मद्दत मागी घेराबन्दी गर्ने तथा थिनर, नक्कली छाप र कामदारको प्रत्यक्ष **भिडियो प्रमाण** सुरक्षित राख्ने ।',
        ],
        [
          '२. तीन–भाग नमुना सिलबन्दी, मुचुल्का र गोदाम सिल',
          'नक्कली र सक्कली ब्याचको **तीन–भाग लाहाछाप नमुना** र थिनर/रबर स्ट्याम्प राष्ट्रिय औषधि प्रयोगशालामा पठाउने गरी प्रमाणित मुचुल्का तयार पारी पूरै गोदाम **औषधि ऐन २०३५** बमोजिम सिलबन्दी गर्ने ।',
        ],
        [
          '३. तत्काल बजार रिकल (Recall) र इजाजत निलम्बन',
          'खुकुलो बजारमा गइसकेका बालऔषधि ब्याच तुरुन्त फिर्ता मगाउन **सार्वजनिक ब्याच–सूचना** जारी गर्ने र डिपोको दर्ता तत्काल निलम्बन गर्ने ।',
        ],
        [
          '४. फौजदारी मुद्दा र मिलापत्र निषेध',
          'जिल्ला अदालतमा हदैसम्मको कैद र जरिवाना मागदाबीसहित मिलापत्र नहुने फौजदारी मुद्दा दायर गरी निरीक्षक सुरक्षा सुनिश्चित गर्ने ।',
        ],
      ],
      conclusion:
        'सुरक्षा घेरा, फरेन्सिक नमुना सिलबन्दी, तत्काल बजार रिकल र कठोर फौजदारी मुुद्दाले कलिला बालबालिकाको ज्यान जोगाउँछ ।',
    },
    rubric: [
      ['Secured immediate CDO/Police cordon plus video capture of solvents, stamps, and lots.', 'प्रजिअ/प्रहरी सुरक्षा र थिनर/छापसहितको भिडियो प्रमाण सुरक्षित गरिएको ।'],
      ['Executed three-part NML sealing, godown lockdown, urgent retail recall, and criminal suit.', 'तीन–भाग सिलबन्दी, गोदाम सिल, बजार रिकल र फौजदारी मुद्दा उल्लेख भएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4209',
    subject: 'Case Study: Jail Logistics & Monsoon Severance',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'Prison Act 2079 & Disaster Risk Reduction Act 2074',
    sourcePath: PF_PDF,
    en: {
      title: 'Case Study: Monsoon Mudslide Cuts Supply Road to Mountain Jail With 180 Inmates & 3 Days’ Food',
      question:
        'Massive monsoon mudslides sever the sole jeep track and suspension bridge linking your mountain district headquarters to a prison housing 180 inmates and 35 guards—leaving just 3 days of rice/lentils and rapidly dwindling insulin/BP medicines. Roads may stay closed for 14 days. As CDO, manage security, food, and human rights.',
      introduction:
        'Incarcerated inmates depend 100% on the state for survival; monsoon supply breakdowns require rapid multi-modal emergency logistics and prison-unrest prevention.',
      sections: [
        [
          '1. Day 1 Immediate Ration Inventory, Medical Triage & Inmate Transparency',
          'Instruct the Jailer immediately to verify exact food, cooking-gas, safe water, and chronic medication stocks; communicate honestly with inmate representatives (*Naike/Chaukidar*) to **quash starvation rumors** that trigger prison riots, prioritizing diabetics/pregnant/ill inmates.',
        ],
        [
          '2. Multi-Modal Emergency Air-Drop & Mule/Porter Bypass Procurement',
          'Trigger **District Disaster Management Fund + PPA Sec. 66** emergency relief immediately: requisition a **Nepal Army / commercial Skytruck helicopter sling/sortie** via MoHA NEOC to airlift 14 days of rations, fuel, and cold-chain medicines onto the nearest safe ridge helipad; simultaneously hire local mountain porters/mules via foot-trails bypassing the mudslide.',
        ],
        [
          '3. Perimeter Security, Water Chlorination & Bail/Transfer Review',
          'Reinforce guard shifts ensuring clean chlorination of rainwater/spring sources to prevent prison diarrhea outbreaks; coordinate with the District Judge to process imminent release/bail orders reducing overcrowding safely.',
        ],
        [
          '4. Pre-Monsoon Mandatory 45-Day Buffer Policy',
          'Institutionalize a standing rule stocking all mountain jails with **45 days of dry rations and chronic drugs before Jestha 15** annually.',
        ],
      ],
      conclusion:
        'Honest inmate communication, MoHA helicopter sorties paired with porter trails, and pre-monsoon 45-day stocking avert starvation and prison unrest.',
    },
    ne: {
      title: 'प्रकरण अध्ययन: पहिरोले बाटो बगाउँदा १८० कैदीबन्दी रहेको हिमाली कारागारमा ३ दिनको मात्र रासन बाँकी रहनु',
      question:
        'पहिरोले जीप मार्ग र झोलुङ्गे पुल बगाउँदा १८० कैदी र ३५ सुरक्षाकर्मी रहेको दुर्गम कारागारमा जम्मा ३ दिनको रासन र इन्सुलिन/रक्तचाप औषधि मात्र बाँकी छ, र बाटो खुल्न १४ दिन लाग्ने देखिन्छ । प्रजिअको रूपमा कसरी व्यवस्थापन गर्नुहुन्छ ?',
      introduction:
        'थुनुवा र कैदीको जीवनरक्षा राज्यको पूर्ण दायित्व हो; विपद्मा रासन अभावले कारागार विद्रोह समेत निम्त्याउन सक्ने हुँदा बहु–माध्यम उद्धार जरुरी हुन्छ ।',
      sections: [
        [
          '१. भण्डार यकिन, औषधि प्राथमिकीकरण र कैदीसँग इमानदार संवाद',
          'तुरुन्त रासन, इन्धन र दीर्घरोगाका औषधि मौज्दात जाँच गरी **भोकमरीको हल्लाबाट विद्रोह नहोस्** भनी कैदी नाइकेहरूसँग स्पष्ट संवाद गर्ने र बिरामीलाई प्राथमिकता दिने ।',
        ],
        [
          '२. गृह मन्त्रालयमार्फत हेलिकप्टर उडान र खच्चड/भरिया वैकल्पिक ढुवानी',
          'जिल्ला विपद् कोष र खरिद ऐन दफा ६६ प्रयोग गरी गृह मन्त्रालय (NEOC) मार्फत **नेपाली सेनाको हेलिकप्टरबाट १४ दिनको रासन र औषधि एयरलिफ्ट** गराउने तथा पहिरो छल्ने पैदल गोरेटोमा स्थानीय भरिया/खच्चड परिचालन गर्ने ।',
        ],
        [
          '३. पानी शुद्धीकरण, सुरक्षा सतर्कता र धरौटी/म्याद रिहाइ सहजीकरण',
          'कारागारमा झाडापखाला रोक्न पानी क्लोरिनेसन र सुरक्षा कडाइ गर्ने तथा जिल्ला अदालतसँग समन्वय गरी छुट्न योग्य/धरौटी केसको छिटो फर्स्योट गराउने ।',
        ],
        [
          '४. जेठ १५ अगावै ४५ दिने बफर स्टक नियम',
          'स्थायी पाठस्वरूप हरेक हिमाली कारागारमा मनसुनअगावै कम्तीमा **४५ दिनको सुख्खा रासन र औषधि बफर स्टक** राख्ने अनिवार्य नीति लागू गर्ने ।',
        ],
      ],
      conclusion:
        'कैदीसँग पारदर्शी संवाद, सेनाको हेलिकप्टर/भरिया ढुवानी र जेठ १५ पूर्वभण्डारणले मानवीय र सुरक्षा दुवै सङ्कट टार्दछ ।',
    },
    rubric: [
      ['Combined honest inmate briefing against rumors with immediate ration/insulin inventory.', 'भण्डार यकिन, दीर्घरोगा औषधि रक्षा र कैदी विद्रोह रोक्ने संवाद समेटिएको ।'],
      ['Triggered MoHA/Army airlift + trail porters under PPA Sec. 66 and set 45-day pre-monsoon policy.', 'दफा ६६ र गृह हेलिकप्टर ढुवानी साथै ४५ दिने पूर्व–भण्डारण नीति प्रस्तावित भएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4210',
    subject: 'Case Study: Crowd Safety & Religious Harmony',
    marks: 5,
    questionType: 'Case Study',
    sourceTitle: 'Local Administration Act 2028 & Constitution Art. 26',
    sourcePath: CONST_PDF,
    en: {
      title: 'Case Study: Two Rival Religious Committees Demand Identical Narrow Bazaar Route at Same Auspicious Hour',
      question:
        'Two rival religious procession committees apply simultaneously to march with high-decibel DJ sound trucks down the same cramped 4-meter-wide old bazaar lane at the exact same auspicious morning hour—each refusing to yield. How do you, as CDO, uphold religious freedom while preventing a stampede or communal clash?',
      introduction:
        'Constitutional freedom of religion (*Art. 26*) is explicitly subject to public peace and order; impartial time-or-route separation keeps celebrations joyful and safe.',
      sections: [
        [
          '1. Impartial Joint Peace-Committee Dialogue & Time/Loop Staggering',
          'Summon elders of both committees together inside the DAO—treating both with equal dignity—and verify **historical traditional precedent** alongside fire-safety width limits. Propose transparent **60-to-90-minute staggered time windows** or parallel **clockwise vs counter-clockwise loop routes** ensuring zero physical convergence inside narrow chokepoints.',
        ],
        [
          '2. Binding Signed Undertaking, Volunteer Badges & Sound/Security Limits',
          'Bind both committees in a written peace undertaking limiting decibel volumes near hospitals, banning concealed weapons/sticks, assigning badged neutral **Community Peace Volunteers** alongside plainclothes/uniformed police at junctions, and enforcing live drone/CCTV monitoring.',
        ],
      ],
      conclusion:
        'Respectful neutral mediation, staggered chokepoint windows, and signed joint peace undertakings turn rival processions into peaceful festivals.',
    },
    ne: {
      title: 'प्रकरण अध्ययन: दुई धार्मिक समूहले एउटै समयमा एउटै साँघुरो बजार मार्गमा जुलुस निकाल्न दाबी गर्नु',
      question:
        'दुई फरक धार्मिक/जात्रा समितिले एउटै शुभसाइतमा ४ मिटर चौडा साँघुरो पुरानो बजार बाटोमा ठूला बाजा र गाडीसहित जुलुस निकाल्न एकैपटक निवेदन दिई टसमस नहुँदा प्रजिअको रूपमा सद्भाव र सुरक्षा कसरी कायम गर्नुहुन्छ ?',
      introduction:
        'धार्मिक स्वतन्त्रता सार्वजनिक शान्ति र सुरक्षाको अधीनमा रहने हुँदा तटस्थ संवाद र समय/रुटको वैज्ञानिक व्यवस्थापन अनिवार्य हुन्छ ।',
      sections: [
        [
          '१. सर्वपक्षीय शान्ति बैठक र ६०–९० मिनेट समय/चक्रपथ पृथकीकरण',
          'दुवै समितिका अगुवालाई प्रजिअ कार्यालयमा सम्मानपूर्वक बोलाई ऐतिहासिक परम्परा र दमकल/एम्बुलेन्स सुरक्षा मापदण्ड देखाई एउटै साँघुरो गल्लीमा भिडन्त नहोस् भनी **६०–९० मिनेट फरक समय–तालिका** वा **विपरीत घुम्ने चक्रपथ रुट** मा सहमति गराउने ।',
        ],
        [
          '२. लिखित आचारसंहिता, स्वयंसेवक ब्याच र सुरक्षा निगरानी',
          'अस्पतालक्षेत्रमा ध्वनि सीमा, लाठी/हतियार निषेध, दुवै पक्षका परिचयात्मक **शान्ति स्वयंसेवक** तथा दोबाटोमा पर्याप्त प्रहरी र CCTV/ड्रोन निगरानी सहितको लिखित प्रतिबद्धता हस्ताक्षर गराउने ।',
        ],
      ],
      conclusion:
        'समान सम्मानसहितको तटस्थ सहजीकरण र समय–रुट व्यवस्थापनले धार्मिक स्वतन्त्रता र सामुदायिक शान्ति दुवै सुरक्षित राख्दछ ।',
    },
    rubric: [
      ['Facilitated neutral joint dialogue using staggered time windows or non-intersecting loop routes.', 'समान व्यवहारसहितको बैठक, फरक समय वा चक्रपथ रुट प्रस्तावित गरिएको ।'],
      ['Secured signed conduct undertaking, decibel caps, badged volunteers, and police/CCTV staging.', 'लिखित आचारसंहिता, ध्वनि सीमा, स्वयंसेवक र प्रहरी/CCTV तैनाथी लेखिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4211',
    subject: 'Case Study: e-GP Bid Confidentiality Breach',
    marks: 5,
    questionType: 'Case Study',
    sourceTitle: 'Public Procurement Act 2063 (Sec. 62) & Cyber Ethics',
    sourcePath: PF_PDF,
    en: {
      title: 'Case Study: Officer Catches Colleague Photographing Confidential Cost-Estimate Sheet on WhatsApp',
      question:
        'Just two days before an open sealed e-bid closes, you walk into the engineering cabin and witness a close colleague secretly snapping photos of the confidential itemized **Cost Estimate (*Lagat Anuman*) breakdown** and sending them via WhatsApp to an external number. How do you uphold integrity over personal friendship?',
      introduction:
        'Leaking confidential cost estimates destroys fair competition and breeds bid rigging; loyalty to public duty strictly overrides office camaraderie.',
      sections: [
        [
          '1. Immediate Reporting, Tender Cancellation/Revision & Forensic Preservation',
          'Report the eyewitness breach immediately in writing to the **Office Chief / Procurement Unit Head** while preserving workstation audit logs—never covering up for friendship; recommend **canceling or revising and re-estimating the compromised tender prior to bid opening** under Procurement Rules so favored insiders gain zero unfair edge.',
        ],
        [
          '2. Statutory Misconduct & CIAA/Police Escalation',
          'Initiate immediate departmental suspension and forward cyber-forensic evidence under **PPA Section 62 (Breach of Conduct)** and **Corruption Prevention Act** rules—simultaneously enforcing strict **need-to-know encrypted e-GP locking** of itemized estimates across the office.',
        ],
      ],
      conclusion:
        'Putting legal integrity above friendship through instant breach disclosure, tender cancellation, and encrypted estimate locks protects procurement fairness.',
    },
    ne: {
      title: 'प्रकरण अध्ययन: सहकर्मीले गोप्य लागत अनुमान (Cost Estimate) को फोटो ह्वाट्सएपमा पठाउँदै गरेको देख्नु',
      question:
        'खुला बोलपत्र बन्द हुनु २ दिनअगाडि इन्जिनियरिङ शाखामा छिर्दा नजिकको सहकर्मी साथीले गोप्य **लागत अनुमानको विस्तृत पाना** मोबाइलले फोटो खिची बाहिरी नम्बरमा ह्वाट्सएप पठाइरहेको देख्नुहुन्छ । मित्रता र कर्तव्यबीच के निर्णय गर्नुहुन्छ ?',
      introduction:
        'गोप्य लागत अनुमान चुहावट गर्नु बोलपत्र प्रतिस्पर्धा र सार्वजनिक निष्ठामाथिको गम्भीर अपराध हो; यहाँ व्यक्तिगत मित्रताभन्दा पदीय कर्तव्य सर्वोपरि हुन्छ ।',
      sections: [
        [
          '१. तत्काल कार्यालय प्रमुखलाई लिखित रिपोर्ट र बोलपत्र रद्द/पुनर्मूल्याङ्कन',
          'मित्रताको आडमा घटना नलुकाई तुरुन्त **कार्यालय प्रमुख** लाई लिखित प्रतिवेदन दिई सूचना चुहिएको उक्त बोलपत्र **बोलपत्र खुल्नुअगावै रद्द वा परिमार्जन** गर्न सिफारिस गर्ने ।',
        ],
        [
          '२. दफा ६२ बमोजिम विभागीय कारबाही र प्रणालीगत गोपनीयता',
          'सार्वजनिक खरिद ऐन दफा ६२ (आचरण उल्लङ्घन) तथा भ्रष्टाचार ऐनबमोजिम निलम्बन र साइबर प्रमाणसहित कारबाही अगाडि बढाउने तथा लागत अनुमान फाइलमा **इन्क्रिप्टेड पहुँच सीमा** लागू गर्ने ।',
        ],
      ],
      conclusion:
        'समयमै बोलपत्र रद्द र दोषी सहकर्मीउपर कारबाहीले निष्पक्ष प्रतिस्पर्धा र तपाईंको नैतिक साख दुवै बचाउँछ ।',
    },
    rubric: [
      ['Placed public integrity above friendship by reporting promptly and advising tender cancellation.', 'मित्रता त्यागी तुरुन्त लिखित रिपोर्ट र बोलपत्र रद्द सिफारिस गरिएको ।'],
      ['Triggered PPA Sec. 62 disciplinary/forensic action and encrypted estimate access controls.', 'दफा ६२ कारबाही, प्रमाण सुरक्षा र इन्क्रिप्टेड गोपनीयता सुधार सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4212',
    subject: 'Case Study: Urban Epidemic & Water Emergency',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'Infectious Disease Act 2020, LGOA 2074 & Public Health Service Act 2075',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Case Study: Chlorination Plant Breaks Amid Rising Acute Cholera Outbreak in Riverside Settlement',
      question:
        'At 9:00 AM, 38 acute watery diarrhea/cholera cases from a dense informal riverside settlement arrive at municipal clinics, and your water utility reports the main chlorination dosing pump failed overnight—while private water tankers operate unchecked. As Municipal CAO, execute your 48-hour containment plan.',
      introduction:
        'Cholera outbreaks double in hours without decisive clean-water interruption; public health response demands synchronized epidemiological isolation, safe-water tankers, and market regulation.',
      sections: [
        [
          '1. Hour 0–4 Clinical Triage, ORS Corners & Water Cut-Off Warning',
          'Establish free **Oral Rehydration Corners (ORS + Zinc) & Cholera Treatment Isolation Wards** at the nearest municipal health post immediately; issue urgent SMS/ward-loudspeaker **"Boil or Chlorine-Drop Water"** alerts across the entire watershed and temporarily halt unchlorinated distribution lines until fixed.',
        ],
        [
          '2. Emergency Chlorination Bypass, Safe Tankers & Tanker-Water Policing',
          'Deploy emergency manual **bleaching-powder/HTH gravity dosing** inside reservoirs while sourcing spare dosing pumps under PPA Sec. 66; dispatch free treated municipal water tankers to the settlement, and inspect/chlorinate private water tankers at source checking **Free Residual Chlorine (0.2–0.5 mg/L)**.',
        ],
        [
          '3. Field Epidemiology, Hygiene Kits & Slum Sanitation Surge',
          'Send **Rapid Response Teams (RRTs)** for stool culture confirmation, distribute Piyush/Aquatabs chlorine tablets plus soap house-to-house, ban raw street-cut fruits/pani-puri temporarily, and clear blocked settlement open drains.',
        ],
        [
          '4. Post-Outbreak Safeguards: Dual Redundant Dosers & Sewage Diversion',
          'Prevent recurrence by installing **dual standby chlorinators**, daily automated residual-chlorine logging across ward taps, and separating sewage outfalls away from shallow settlement tube-wells.',
        ],
      ],
      conclusion:
        'Free ORS triage, emergency HTH reservoir chlorination, private-tanker chlorine policing, and RRT house-to-house Aquatab distribution break cholera transmission within days.',
    },
    ne: {
      title: 'प्रकरण अध्ययन: नदी किनारको बस्तीमा हैजा फैलिँदा खानेपानी क्लोरिनेसन प्लान्ट बिग्रनु',
      question:
        'बिहान ९ बजे नदी किनारको घना अव्यवस्थित बस्तीबाट ३८ जनामा कडा झाडापखाला/हैजा पुष्टि भएको र सोही रात मुख्य खानेपानी क्लोरिनेसन पम्प बिग्रिएको साथै निजी ट्याङ्कर अनियन्त्रित चलिरहेको खबर आउँछ । प्रप्रअको रूपमा ४८ घण्टे नियन्त्रण कार्ययोजना लेख्नुहोस् ।',
      introduction:
        'हैजा घण्टाभरमै फैलने संक्रामक महामारी भएकाले तत्काल जीवनजल उपचार, स्वच्छ पानीको वैकल्पिक आपूर्ति र दूषित पानी नियन्त्रण एकसाथ चल्नुपर्दछ ।',
      sections: [
        [
          '१. पहिलो ४ घण्टामै जीवनजल केन्द्र र पानी उमालेर पिउने आपत्कालीन सूचना',
          'बस्तीनजिकै निःशुल्क **जीवनजल/जिङ्क र हैजा उपचार केन्द्र** खोल्ने; वडा–माइक र SMS बाट **पानी उमालेर वा पियुष हालेर मात्र पिउन** सूचना दिई क्लोरिनविहीन पाइपलाइन अस्थायी रूपमा बन्द गर्ने ।',
        ],
        [
          '२. वैकल्पिक क्लोरिनेसन, निःशुल्क ट्याङ्कर र निजी ट्याङ्कर परीक्षण',
          'दफा ६६ अन्तर्गत तुरुन्त पार्ट्स मगाउँदै ट्याङ्कीमा म्यानुअल **ब्लिचिङ/HTH घोल** मिलाउने, बस्तीमा निःशुल्क सुरक्षित ट्याङ्कर पठाउने र निजी ट्याङ्करमा अनिवार्य **०.२–०.५ mg/L क्लोरिन परीक्षण** गर्ने ।',
        ],
        [
          '३. द्रुत प्रतिकार्य टोली (RRT), पियुष वितरण र बासी/सडक खाना रोक्का',
          'RRT परिचालन गरी घरघरै **पियुष/एक्वाट्याब र साबुन** बाँड्ने, काँटेको फलफूल/पानीपुरी बिक्री अस्थायी निषेध गर्ने र बस्तीको ढल सफाइ गर्ने ।',
        ],
        [
          '४. दीर्घकालीन सुरक्षा: दोहोरो क्लोरिनेटर र ढल–पानी पृथकीकरण',
          'प्लान्टमा ब्याकअप दोहोरो डोजर जडान, दैनिक क्लोरिन परीक्षण लग र बस्तीको ट्युबवेल नजिकको ढल व्यवस्थित गर्ने ।',
        ],
      ],
      conclusion:
        'द्रुत ORS उपचार, वैकल्पिक क्लोरिनेसन, निजी ट्याङ्कर जाँच र घरघरै पियुष वितरणले हैजा महामारीलाई ४८ घण्टामै नियन्त्रणमा ल्याउँछ ।',
    },
    rubric: [
      ['Launched ORS/isolation triage, boil-water alerts, and emergency HTH chlorination bypass.', 'जीवनजल केन्द्र, पानी उमाल्ने सूचना र वैकल्पिक HTH क्लोरिनेसन समेटिएको ।'],
      ['Policed private tankers for 0.2–0.5 mg/L chlorine, distributed Aquatabs, and added dual dosers.', 'निजी ट्याङ्कर क्लोरिन जाँच, घरघरै पियुष वितरण र दोहोरो डोजर दीर्घकालीन उपाय लेखिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4213',
    subject: 'Case Study: Meat Safety & Festival Pressure',
    marks: 5,
    questionType: 'Case Study',
    sourceTitle: 'Animal Slaughterhouse & Meat Inspection Act 2055',
    sourcePath: CORR_PDF,
    en: {
      title: 'Case Study: Veterinary Officer Pressured to Stamp Diseased Meat Consignment Ahead of Major Festival',
      question:
        'Two days before *Bada Dashain*, a powerful meat syndicate pressures you—the Municipal Veterinary Inspector—to place your green "Inspected & Safe" stamp on 1,200 kg of visibly bruised, foul-smelling buffalo meat stored without cold chains, arguing "people need meat urgently." How do you enforce safety cleanly?',
      introduction:
        'A veterinarian’s green inspection stamp is a solemn pledge of public health; stamping spoiled or diseased meat triggers mass food poisoning.',
      sections: [
        [
          '1. Immediate Refusal of Stamp & Scientifically Documented Condemnation',
          'Refuse unconditionally to stamp unsafe carcasses; execute a formal **Meat Inspection Condemnation *Muchulka*** under the **Animal Slaughterhouse & Meat Inspection Act 2055** recording organoleptic, temperature, and microbiological spoilage evidence in front of Municipal Police and Consumer representatives.',
        ],
        [
          '2. Safe Deep-Pit Disposal & Facilitating Clean Alternative Supply',
          'Denature and bury condemned meat in lime-treated deep disposal pits under video record so it cannot re-enter street eateries—while coordinating transparently with **compliant hygienic slaughterhouses** to ensure honest festival meat supply never dries up.',
        ],
      ],
      conclusion:
        'Fearless refusal to stamp spoiled carcasses, lime-pit disposal, and clean-vendor coordination uphold both health ethics and festive supply.',
    },
    ne: {
      title: 'प्रकरण अध्ययन: चाडपर्वको मुखमा सडेको मासुमा "स्वस्थकर" छाप लगाउन पशु चिकित्सकमाथि दबाब',
      question:
        'बडादसैँको २ दिनअघि एक शक्तिशाली मासु व्यापारी समूहले "बजारमा अभाव भयो" भन्दै कोल्ड–चेन बिना राखिएको गन्हाउने १,२०० केजी राँगाको मासुमा हरियो स्वस्थकर छाप लगाइदिन पशु चिकित्सकमाथि दबाब दिन्छ । के निर्णय गर्नुहुन्छ ?',
      introduction:
        'पशु चिकित्सकको हरियो छाप उपभोक्ताको स्वास्थ्य सुरक्षाको ग्यारेन्टी हो; सडेको मासु प्रमाणित गर्नु जनस्वास्थ्यमाथिको खेलवाड हो ।',
      sections: [
        [
          '१. छाप लगाउन ठाडो अस्वीकार र अयोग्य मासु जफत मुचुल्का',
          'पशु बधशाला तथा मासु जाँच ऐन २०५५ बमोजिम सडेको मासुमा छाप लगाउन स्पष्ट अस्वीकार गरी नगर प्रहरी र उपभोक्ता प्रतिनिधिको रोहवरमा **तत्काल जफत मुचुल्का** तयार पार्ने ।',
        ],
        [
          '२. चुन हालेर सुरक्षित नष्ट र स्वच्छ व्यवसायीबाट वैकल्पिक आपूर्ति',
          'जफत मासु होटल वा बजारमा पुनः नपुगोस् भनी भिडियो प्रमाणसहित खाल्डोमा **चुन छर्केर पुर्ने (Deep-pit Disposal)** तथा मापदण्ड पालना गर्ने स्वच्छ बधशालाहरूबाट बजारमा सहज आपूर्ति मिलाउने ।',
        ],
      ],
      conclusion:
        'अयोग्य मासुमा छाप अस्वीकार र सुरक्षित विसर्जनले चाडपर्वमा उपभोक्तालाई विषाक्त मासु खानबाट जोगाउँछ ।',
    },
    rubric: [
      ['Refused unsafe stamping outright and executed formal Meat Inspection Act condemnation.', 'छाप लगाउन अस्वीकार गरी मासु जाँच ऐनअनुसार जफत मुचुल्का बनाइएको ।'],
      ['Ensured lime-treated deep-pit burial preventing resale while backing compliant suppliers.', 'चुन हालेर सुरक्षित नष्ट र स्वच्छ व्यवसायीबाट आपूर्ति सहज बनाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4214',
    subject: 'Case Study: Election Code Freeze & Transfer Tension',
    marks: 5,
    questionType: 'Case Study',
    sourceTitle: 'Civil Service Act 2049 & Election Code of Conduct',
    sourcePath: CS_PDF,
    en: {
      title: 'Case Study: Municipal CAO Receives Conflicting Abrupt Transfer Letter Right Before Election Code Freeze',
      question:
        'While finalizing clean quarterly vendor payments and vital ward budgets, you—the Municipal CAO—receive a contentious abrupt transfer letter from MoFAGA 12 hours before Election Commission Code of Conduct takes effect, while the Mayor insists you stay to sign pending projects before leaving. How do you navigate both cleanly?',
      introduction:
        'Administrative transitions right at the cusp of Election Code freezes require spotless legal neutrality—neither overstaying unlawfully nor leaving sloppy handovers.',
      sections: [
        [
          '1. Immediate Verification of Statutory Transfer & Election Commission Rules',
          'Verify formally whether the MoFAGA transfer letter bears valid administrative dispatch prior to the **Election Code Freeze timestamp**; avoid rushing unverified lump-sum payouts or midnight politically tilted project signatures that trigger Election Commission or CIAA invalidation.',
        ],
        [
          '2. Lawful *Barabujharath* Handover & Incoming Continuity Protection',
          'Process strictly undisputed, measurement-verified routine statutory bills cleanly within regular hours; prepare an airtight **written *Barabujharath* Charge-Handover Dossier** covering treasury bank signatories, pending procurements, and court deadlines; and seek explicit MoFAGA/EC written clearance if extraordinary transition stay is warranted.',
        ],
      ],
      conclusion:
        'Rejecting rushed midnight signatures and executing a pristine *Barabujharath* protect Election Code neutrality and your service career.',
    },
    ne: {
      title: 'प्रकरण अध्ययन: निर्वाचन आचारसंहिता लागू हुनु ठीकअघि प्रप्रअको आकस्मिक सरुवा र भुक्तानी दबाब',
      question:
        'निर्वाचन आचारसंहिता लागू हुनु १२ घण्टाअगाडि संघीय मामिला मन्त्रालयबाट तपाईं (प्रप्रअ) को आकस्मिक सरुवा पत्र आउँछ, तर नगरप्रमुखले "जानुपूर्व आजै राति बाँकी ठेक्काका फाइल पास गरेर जाऊ" भनी दबाब दिनुहुन्छ । कसरी व्यवस्थापन गर्नुहुन्छ ?',
      introduction:
        'आचारसंहिताको पूर्वसन्ध्यामा गरिने सरुवा र हतारको आर्थिक हस्ताक्षरले प्रशासनिक तटस्थता र लेखापरीक्षण सुरक्षामा गम्भीर प्रश्न उठाउँछ ।',
      sections: [
        [
          '१. सरुवा पत्रको समय प्रमाणीकरण र रातिको हतार हस्ताक्षर अस्वीकार',
          'आचारसंहिता लागू हुनुअघि नै सरुवा आदेश जारी भएको यकिन गरी विवादास्पद वा आचारसंहिता छल्ने किसिमका हतारको **मध्यराति भुक्तानी/ठेक्का हस्ताक्षर कदापि नगर्ने** ।',
        ],
        [
          '२. कानुनसम्मत बरबुझारथ र स्वच्छ नियमित कार्य सम्पादन',
          'प्राविधिक रूपमा पूर्ण प्रमाणित नियमित तलब वा निर्विवाद बिलबाहेक अन्य छोडी बैङ्क दस्तखत, अलपत्र खरिद र मुद्दा विवरणसहितको पूर्ण **बरबुझारथ प्रतिवेदन** तयार पारी विधिसम्मत रमाना/हस्तान्तरण गर्ने ।',
        ],
      ],
      conclusion:
        'हतारको अवैध हस्ताक्षर त्यागी पारदर्शी बरबुझारथ गर्नाले निर्वाचन तटस्थता र कर्मचारीको व्यावसायिक मर्यादा जोगिन्छ ।',
    },
    rubric: [
      ['Verified lawful pre-freeze transfer timestamp and refused rushed midnight/partisan signing.', 'आचारसंहिताअघिको सरुवा यकिन गरी मध्यरातिको हतार हस्ताक्षर अस्वीकार गरिएको ।'],
      ['Executed a clean Barabujharath charge-handover dossier protecting treasury & audit integrity.', 'पूर्ण बरबुझारथ प्रतिवेदन र निर्विवाद नियमित कार्य मात्र गरिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4215',
    subject: 'Case Study: Multi-Incident Provincial EOC Command',
    marks: 10,
    questionType: 'Case Study',
    sourceTitle: 'Disaster Risk Reduction & Management Act 2074 & ICS Protocol',
    sourcePath: GG_PDF,
    en: {
      title: 'Case Study: Provincial EOC Receives Simultaneous SOS Calls From Bus, Petrol Station & Hospital Basement',
      question:
        'During an intense cloudburst, your Provincial Emergency Operations Center (PEOC) receives three simultaneous SOS calls within 5 minutes: (1) a tourist bus carrying 28 passengers dangling on a cracking river-bridge pier, (2) a highway petrol pump tanker leaking fuel near sparking fallen power lines, and (3) floodwaters breaching the Regional Hospital generator basement threatening ventilator ICU patients. Prioritize and command using Incident Command System (ICS) principles.',
      introduction:
        'Simultaneous mass-casualty emergencies overwhelm ad-hoc improvisation; disciplined **Incident Command System (ICS)** triage saves the maximum lives under finite rescue fleets.',
      sections: [
        [
          '1. Instant Triage Matrix & ICS Unified Command Activation',
          'Stand up **Unified Command** immediately uniting Police, APF, Nepal Army, NEA, and Provincial Health Director at the PEOC map board, assigning separate **On-Scene Incident Commanders** per site so resources never collide. Rank immediate thermal/electrocution/mass-fatality escalation rigorously across all three active sites.',
        ],
        [
          '2. Parallel Targeted Resource Dispatch (Zero Single-Site Over-Concentration)',
          '**Priority 1A (Catastrophic Explosion & Bus Plunge — Immediate Life-Loss)**: Order **NEA regional grid cut-off within 60 seconds** on the highway feeder to eliminate sparks at the leaking petrol station, dispatching District Fire Engines + foam tenders while police cordon 300 m; simultaneously dispatch the nearest **APF/Army swift-water & rope-rescue platoon** + municipal crane/excavator to evacuate all 28 bus passengers before the pier yields. **Priority 1B (Regional Hospital ICU)**: Dispatch municipal dewatering mud-pumps + portable truck-mounted backup generator immediately while hospital engineers shift critical ventilator patients to high floors/manual Ambu-bag ventilation.',
        ],
        [
          '3. Clear Inter-Agency Radio Channels & Traffic Sterile Corridors',
          'Enforce dedicated radio frequencies, clear highway traffic bottlenecks strictly for emergency rigs via traffic police, alert trauma beds at nearby private clinics for overflow diversion, and verify live headcounts every 15 minutes.',
        ],
        [
          '4. Calm Unified Citizen Communication & Post-Crisis Debrief',
          'Operate a single PEOC helpline/spokesperson directing relatives accurately rather than letting hospital/bus panic choke emergency roads, concluding with an ICS After-Action Review.',
        ],
      ],
      conclusion:
        'Disciplined ICS Unified Command, instant NEA grid cutoffs, and parallel specialized dispatch master simultaneous disasters without paralytic chaos.',
    },
    ne: {
      title: 'प्रकरण अध्ययन: प्रदेश आपत्कालीन केन्द्रमा बस, पेट्रोल पम्प र अस्पताल बेसमेन्टबाट एकैसाथ तीन SOS आउनु',
      question:
        'भीषण वर्षाबीच ५ मिनेटभित्रै प्रदेश आपत्कालीन कार्यसञ्चालन केन्द्र (PEOC) मा तीन ओटा आपत्कालीन कल आउँछन्: (१) २८ यात्रुसहितको बस भासिँदै गरेको पुलमा अड्किएको, (२) ढलेको बिजुली तारनजिकै पेट्रोल ट्याङ्कर चुहिरहेको र (३) क्षेत्रीय अस्पतालको ICU जेनेरेटर बेसमेन्ट डुबेको । ICS सिद्धान्तअनुसार कमान्ड र प्राथमिकीकरण कसरी गर्नुहुन्छ ?',
      introduction:
        'एकैसाथ आइलाग्ने बहु–विपद्मा स्रोत छरिने वा अलमलिने खतरा हुन्छ; तसर्थ **Incident Command System (ICS)** द्वारा समानान्तर र विशेषज्ञ परिचालन नै जीवनरक्षाको मूल आधार हो ।',
      sections: [
        [
          '१. एकीकृत कमान्ड (Unified Command) र घटनास्थल कमान्डर विभाजन',
          'PEOC मा प्रहरी, सेना, सशस्त्र, विद्युत् प्राधिकरण र स्वास्थ्य निर्देशकको **एकीकृत कमान्ड** तत्काल खडा गरी तीनै स्थानमा भिन्नाभिन्नै **साइट कमान्डर** तोक्ने ताकि सबै बल एकै ठाउँमा नथुप्रियोस् ।',
        ],
        [
          '२. समानान्तर तथा विशेषज्ञ स्रोत परिचालन (६० सेकेन्ड निर्णय)',
          '**तत्काल विस्फोट र बस खस्ने उच्च जोखिम**: ६० सेकेन्डमै **विद्युत् प्राधिकरणबाट फिडर लाइन काटी** पेट्रोल पम्पमा झिल्का र विस्फोट रोक्दै दमकल र ३०० मिटर घेराबन्दी पठाउने; सोही समयमा **सशस्त्र/सेनाको डोरी–जल उद्धार टोली** पठाई २८ यात्रु तत्काल बाहिर निकाल्ने । **अस्पताल ICU**: पालिकाको **पानी तान्ने मड–पम्प र मोबाइल जेनेरेटर** पठाई भेन्टिलेटरलाई माथिल्लो तला वा ब्याट्री/म्यानुअल अम्बु–ब्यागमा सार्ने समन्वय गर्ने ।',
        ],
        [
          '३. एम्बुलेन्स हरियो कोरिडोर र अस्पताल बेड समन्वय',
          'सडक जाम खुला राख्ने, नजिकका निजी अस्पतालमा आकस्मिक बेड तयारी राख्ने र प्रत्येक १५ मिनेटमा जीवित उद्धार संख्या अपडेट गर्ने ।',
        ],
        [
          '४. एकल PEOC हेल्पलाइन र घटनापछिको समीक्षा',
          'आफन्तको भीडले बाटो नथुनोस् भनी एकल सूचना केन्द्र चलाउने र पछि ICS समीक्षा बैठक गरी कमजोरी सुधार्ने ।',
        ],
      ],
      conclusion:
        'एकीकृत ICS कमान्ड, ६० सेकेन्डको विद्युत् कटौती र समानान्तर विशेषज्ञ उद्धारले एकैसाथ आएका तीनओटै महाविपत्तिमा अधिकतम जीवन बचाउँछ ।',
    },
    rubric: [
      ['Activated ICS Unified Command dividing distinct site commanders across all three emergencies.', 'ICS एकीकृत कमान्ड र तीनै स्थानमा अलग साइट कमान्डर खटाइएको ।'],
      ['Executed parallel dispatch: 60-sec NEA grid cut at pump, APF rope rescue at bus, pumps/generator at ICU.', '६० सेकेन्डमै लाइन काटेर पम्प बचाउने, बस उद्धार र अस्पताल पम्प/जेनेरेटर समानान्तर परिचालन लेखिएको ।'],
    ],
  }),
];
