import { p2Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';
const FED_PDF = '/materials/nepal-parichaya-federal-structure.pdf';
const GG_PDF = '/materials/good-governance-act-2064.pdf';
const LGOA_PDF = '/materials/local-government-operation-act-2074.pdf';
const CS_PDF = '/materials/civil-service-act-2049.pdf';

export const PAPER_2_BATCH_E_QUESTIONS: WrittenQuestion[] = [
  p2Q({
    id: 'PSC-WR-2117',
    subject: 'Civil Service Training & Probation',
    marks: 5,
    sourceTitle: 'Civil Service Act 2049 & NASC / LDTA Training Frameworks',
    sourcePath: CS_PDF,
    en: {
      title: 'Civil Service Probation, Induction Training (NASC/LDTA) & Sabbatical Study Governance',
      question:
        'Why do one-year probation confirmations and study-leave (*Adhyayan Bida*) approvals often fail to build real administrative competence? Propose reforms for NASC/LDTA induction and post-study service-bond enforcement.',
      introduction:
        'Investing in civil servants’ foundational training and advanced research yields public value only when probation rigorously filters aptitude and foreign-trained fellows return to apply expertise.',
      sections: [
        [
          '1. Probation & Study-Leave Weaknesses',
          'One-year probation (Civil Service Act Sec. 16) rarely screens out underperformers due to rubber-stamped confirmations; similarly, foreign study-leave recipients frequently switch to unrelated desks upon return or resign before completing service bonds.',
        ],
        [
          '2. Competency-Gated Induction & Bond Enforcement',
          'Require passing practical case-work and legal-drafting exams at NASC/LDTA before probation confirmation, align study-leave approvals strictly with verified sectoral skill shortages (e.g., hydrology, cyber-forensics, actuarial finance), and enforce digital bond tracking plus mandatory 3-year placement inside the sponsored domain.',
        ],
      ],
      conclusion:
        'Competency-gated probation and targeted post-study placement turn training budgets into lasting institutional capability.',
    },
    ne: {
      title: 'निजामती सेवा परीक्षणकाल, आधारभूत तालिम (NASC/LDTA) र अध्ययन बिदा सुशासन',
      question:
        'निजामती सेवाको १ वर्षे परीक्षणकाल (Probation) र अध्ययन बिदा प्रणालीले अपेक्षित प्रशासनिक दक्षता बढाउन नसक्नुका कारण औँल्याउँदै NASC/LDTA तालिम र सेवा–बन्ड कडाइका सुधार प्रस्तुत गर्नुहोस् ।',
      introduction:
        'नवप्रवेशी कर्मचारीको आधारभूत तालिम र उच्च अध्ययनमा राज्यले गरेको लगानी वास्तविक कार्यक्षमता र संस्थागत स्मृतिमा रूपान्तरण हुनुपर्दछ ।',
      sections: [
        [
          '१. परीक्षणकाल र अध्ययन बिदाका कमजोरी',
          'ऐन दफा १६ को परीक्षणकाल प्रायः औपचारिक रूपमा स्थायी हुने र सरकारी खर्चमा विदेश अध्ययन गरेका कर्मचारी फर्किएर असम्बन्धित फाँटमा बस्ने वा सेवा–अवधि नपुग्दै राजीनामा दिने प्रवृत्ति छ ।',
        ],
        [
          '२. क्षमता–आधारित परीक्षणकाल र बन्ड कार्यान्वयन',
          'NASC र LDTA मा व्यावहारिक टिप्पणी–कानुन मस्यौदा परीक्षा उत्तीर्ण नगरी स्थायी नगर्ने, संस्थागत आवश्यकता (जस्तै साइबर, हाइड्रोलोजी) मा मात्र अध्ययन बिदा दिने तथा फर्किएपछि कम्तीमा ३ वर्ष सोही क्षेत्रमा अनिवार्य खटाई बन्ड कडाइ गर्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'योग्यता–परीक्षित स्थायीकरण र लक्षित अध्ययन बिदा पदस्थापनले तालिम लगानीको उच्च प्रतिफल सुनिश्चित गर्दछ ।',
    },
    rubric: [
      ['Critiqued rubber-stamped probation confirmations and misallocated post-study postings.', 'औपचारिक परीक्षणकाल र अध्ययन बिदापछिको असम्बन्धित पदस्थापन आलोचना गरिएको ।'],
      ['Proposed NASC/LDTA practical exit exams and strict domain-locked study bonds.', 'व्यावहारिक तालिम परीक्षा र लक्षित सेवा–बन्ड कडाइ सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2118',
    subject: 'Civil Service Modernization',
    marks: 10,
    sourceTitle: 'Civil Service Act 2049 & Administrative Reform Commissions',
    sourcePath: CS_PDF,
    en: {
      title: 'Career Plateauing, Specialist Cadres & Controlled Lateral Entry in Nepal’s Bureaucracy',
      question:
        'Nepal’s generalist-dominated administration transfers a Joint Secretary seamlessly from Forestry to Finance to Federal Affairs while struggling with acute specialist shortages in AI, energy markets, and urban transport. Assess the case for specialist cadres and transparent lateral entry.',
      introduction:
        'Complex 21st-century policymaking demands deep domain mastery alongside generalist coordination—exposing limits of pure seniority rotation.',
      sections: [
        [
          '1. Costs of Generalist Over-Rotation & Career Plateauing',
          'Rapid generalist rotations erase institutional memory during critical multi-year treaty or hydropower negotiations; meanwhile, capable mid-level technical officers (*Upasachiv*/Engineers) face promotion bottlenecks leading to demoralized career plateauing.',
        ],
        [
          '2. Designing Specialist Clusters & PSC-Vetted Lateral Entry',
          'Cluster Senior Executive Service (SES) posts into 4–5 thematic streams (Economic/Fiscal, Infrastructure/Tech, Social/Health, Law/Diplomacy) capping cross-stream hops; reserve 10% of fixed-term 5-year Joint-Secretary specialist roles for open PSC-conducted competitive Lateral Entry open to diaspora academics and private-sector experts alongside clear conflict-of-interest cooling-off rules.',
        ],
      ],
      conclusion:
        'Domain-clustered executive tracks paired with strictly PSC-vetted lateral entry inject modern expertise without reviving political patronage.',
    },
    ne: {
      title: 'प्रशासनमा विशेषज्ञ क्लस्टर, वृत्ति अवरोध (Career Plateau) र नियन्त्रित पार्श्व प्रवेश (Lateral Entry)',
      question:
        'वन, अर्थ र सामान्य प्रशासनमा एकै जना सामान्यज्ञ सहसचिवको छिटो–छिटो सरुवा हुने तथा एआई, ऊर्जा व्यापार र सहरी यातायातमा विज्ञ अभाव हुने समस्या विश्लेषण गर्दै विशेषज्ञ क्लस्टर र पारदर्शी पार्श्व प्रवेश (Lateral Entry) को मोडल प्रस्तुत गर्नुहोस् ।',
      introduction:
        'जटिल प्राविधिक नीति र अन्तर्राष्ट्रिय सन्धि–वार्ताका लागि परम्परागत सामान्यज्ञ (Generalist) रोटेशन मात्र पर्याप्त नहुने यथार्थ स्पष्ट भइसकेको छ ।',
      sections: [
        [
          '१. अत्यधिक रोटेशन र वृत्ति–अवरोधको समस्या',
          'मन्त्रालय फेरिरहँदा संस्थागत स्मृति नष्ट हुने तथा प्राविधिक र मध्यम तहका कर्मचारी लामो समय एउटै पदमा अड्किँदा (Career Plateau) नवप्रवर्तन र मनोबल घट्ने समस्या छ ।',
        ],
        [
          '२. विषयगत क्लस्टर र लोक सेवा–परीक्षित पार्श्व प्रवेश',
          'उच्च प्रशासनलाई आर्थिक–वित्तीय, पूर्वाधार–प्रविधि, सामाजिक–स्वास्थ्य र कानुन–कूटनीति क्लस्टरमा वर्गीकरण गर्ने; १०% सम्म ५ वर्षे करार विशेषज्ञ सहसचिव पद लोक सेवा आयोगकै खुला प्रतिस्पर्धा (Lateral Entry) बाट भरी स्वार्थ द्वन्द्व र कूलिङ–अफ नियम लागू गर्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'विषयगत क्लस्टर र लोक सेवाबाटै छनोट हुने नियन्त्रित पार्श्व प्रवेशले राजनीतिक चाकडीबिनै उच्च विशेषज्ञता भित्र्याउँछ ।',
    },
    rubric: [
      ['Identified institutional-memory loss from generalist rotation and mid-career stagnation.', 'सामान्यज्ञ रोटेशनबाट स्मृति नष्ट र वृत्ति अवरोध पहिचान गरिएको ।'],
      ['Proposed 4-5 SES thematic clusters and PSC-examined fixed-term lateral entry with conflict rules.', 'विषयगत क्लस्टर र लोक सेवा–परीक्षित पार्श्व प्रवेश सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2119',
    subject: 'Civil Service Appraisal & Merit',
    marks: 5,
    sourceTitle: 'Civil Service Act 2049 (Sec. 24Ka) & Performance Appraisal Rules',
    sourcePath: CS_PDF,
    en: {
      title: 'Merit vs Seniority in Promotions: Fixing Performance Appraisal (*KaSaMu*) Grade Inflation',
      question:
        'Over 98% of civil servants routinely score full 40/40 marks in annual Performance Appraisal (*Karya Sampadan Mulyankan - KaSaMu*), reducing promotion contests purely to seniority and educational certificates. How can Nepal restore real merit differentiation?',
      introduction:
        'When every staffer receives identical maximum appraisal marks out of misplaced courtesy, excellence goes unrewarded and chronic underperformance faces zero penalty.',
      sections: [
        [
          '1. Causes of *KaSaMu* Grade Inflation',
          'Supervisors fear office friction, appeals, or political backlash if awarding 36 instead of 40; vague job descriptions prevent objective output measurement, collapsing Sec. 24Ka promotion differentiation into mere date-of-joining seniority.',
        ],
        [
          '2. Objective KPI Contracts & Forced-Distribution / 360 Reforms',
          'Replace generic forms with quantitative Annual Performance Contracts synced to digital e-office outputs (files cleared within SLA, audit/Beruju clearance); introduce moderated bell-curve review bands alongside confidential subordinate/citizen feedback so authentic high performers stand out fairly.',
        ],
      ],
      conclusion:
        'E-office KPI tracking and moderated appraisal bands transform *KaSaMu* from automatic charity into genuine merit recognition.',
    },
    ne: {
      title: 'बढुवामा ज्येष्ठता बनाम योग्यता: कार्यसम्पादन मूल्याङ्कन (कासमू) को अङ्क–स्फीति सुधार',
      question:
        'वार्षिक कार्यसम्पादन मूल्याङ्कन (कासमू) मा ९८% भन्दा बढी कर्मचारीले ४० मा ४० पूर्ण अङ्क पाउने प्रवृत्तिले बढुवा प्रणाली केवल ज्येष्ठतामा खुम्चिएको छ । वास्तविक कार्यदक्षता छुट्याउने सुधार उपाय लेख्नुहोस् ।',
      introduction:
        'सुपरिवेक्षकले असल र कामचोर सबैलाई समान शतप्रतिशत कासमू अङ्क दिँदा योग्य कर्मचारी निरुत्साहित हुन्छन् र नतिजामुखी प्रशासन बन्दैन ।',
      sections: [
        [
          '१. कासमू अङ्क–स्फीतिका कारण',
          'असन्तुष्टि र गुनासो छल्ने प्रवृत्ति, स्पष्ट कार्यविवरण अभाव र वस्तुगत नतिजा सूचक नहुँदा दफा २४क को योग्यता प्रणाली व्यावहारिक रूपमा ज्येष्ठतामा परिणत भएको छ ।',
        ],
        [
          '२. वस्तुगत KPI करार र सन्तुलित मूल्याङ्कन सुधार',
          'ई–अफिसमा समयसीमाभित्र फर्स्योट भएका फाइल, बेरुजु फस्र्योट र सेवाग्राही सन्तुष्टिसँग जोडिएको वार्षिक कार्यसम्पादन करार, सन्तुलित ग्रेडिङ ब्यान्ड र ३६०–डिग्री पृष्ठपोषण प्रणाली लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'डिजिटल नतिजा सूचक र सन्तुलित ग्रेडिङले कासमूलाई औपचारिकताबाट वास्तविक योग्यता मापनको औजार बनाउँछ ।',
    },
    rubric: [
      ['Diagnosed 40/40 KaSaMu grade inflation collapsing merit into seniority.', '४० मा ४० कासमू अङ्क–स्फीति र ज्येष्ठता निर्भरता पहिचान गरिएको ।'],
      ['Proposed e-office KPI contracts, SLA metrics, and moderated rating bands.', 'ई–अफिस KPI करार र सन्तुलित मूल्याङ्कन ब्यान्ड सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2120',
    subject: 'Public Compensation & Motivation',
    marks: 5,
    sourceTitle: 'Civil Service Act 2049 & Pay Commission Reports',
    sourcePath: CS_PDF,
    en: {
      title: 'Performance-Linked Incentive Pay vs Arbitrary Departmental Allowances',
      question:
        'Several revenue, customs, and constitutional offices offer 50%–100% flat monthly incentive allowances regardless of actual work quality, creating resentment across regular ministries. Evaluate performance-linked pay design in public administration.',
      introduction:
        'Flat sectoral allowances distort staff postings toward "lucrative" offices without automatically improving taxpayer compliance or service speed.',
      sections: [
        [
          '1. Flaws of Flat Sectoral Allowances',
          'Unconditional 100% top-ups inside select agencies trigger intense lobby battles for transfers into Customs/Tax/CIAA while demoralizing hardworking staff in Education, Agriculture, or remote Health posts doing equally vital national work.',
        ],
        [
          '2. Principled Performance & Hardship Incentive Design',
          'Rationalize base salaries toward a living wage recommended by an independent Pay Commission, scrap flat status-based allowances, and restrict variable bonuses strictly to *verified team/office KPI achievements* (e.g., SLA speed, zero-Beruju audits) plus transparent remote-hardship differentials.',
        ],
      ],
      conclusion:
        'Replacing privileged flat sectoral top-ups with living base pay and verified KPI incentives restores equity and productivity.',
    },
    ne: {
      title: 'नतिजा–आधारित प्रोत्साहन भत्ता बनाम तजबिजी विभागीय अतिरिक्त सुविधा',
      question:
        'कतिपय राजस्व, भन्सार वा आयोग कार्यालयमा कार्यसम्पादन नहेरी दिइने ५०%–१००% एकमुष्ट प्रोत्साहन भत्ताले अन्य मन्त्रालयमा असन्तुष्टि र सरुवाको होड बढाएको छ । न्यायपूर्ण कार्यसम्पादन–आधारित तलब नीति प्रस्ताव गर्नुहोस् ।',
      introduction:
        'केवल कार्यालय विशेषका आधारमा बिनासर्त अतिरिक्त भत्ता बाँड्दा प्रशासनभित्र आन्तरिक विभेद र अनुचित सरुवा दौड बढ्दछ ।',
      sections: [
        [
          '१. एकमुष्ट विभागीय भत्ताका विकृति',
          'नतिजा नजाँची दिइने भत्ताले भन्सार–राजस्वमा सरुवाको अस्वस्थ प्रतिस्पर्धा बढाएको छ भने शिक्षा, कृषि र दुर्गम सेवाका इमानदार कर्मचारीको मनोबल गिराएको छ ।',
        ],
        [
          '२. न्यायपूर्ण प्रोत्साहन र आधारभूत तलब सुधार',
          'स्वतन्त्र तलब आयोगको सिफारिसमा आधारभूत तलब जीवनयापन योग्य बनाउने, एकमुष्ट कार्यालय–केन्द्रित भत्ता खारेज गर्ने तथा प्रमाणित नतिजा सूचक (सेवा समयसीमा, शून्य बेरुजु) र दुर्गम कठिनाइका आधारमा मात्र परिवर्त्य प्रोत्साहन दिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'पर्याप्त आधारभूत तलब र नतिजा–प्रमाणित परिवर्त्य प्रोत्साहनले प्रशासनिक समता र उत्पादकत्व दुवै बढाउँछ ।',
    },
    rubric: [
      ['Critiqued flat agency top-ups fueling unhealthy transfer competition and inequality.', 'एकमुष्ट भत्ताले सरुवा दौड र कर्मचारी असमानता बढाएको विश्लेषण गरिएको ।'],
      ['Recommended living base pay via Pay Commission plus verified team-KPI and hardship incentives.', 'स्वतन्त्र तलब आयोग, नतिजा–आधारित र दुर्गम भत्ता नीति सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2121',
    subject: 'Civil Service HR & Welfare',
    marks: 5,
    sourceTitle: 'Civil Service Act 2049 & Administrative Workplace Standards',
    sourcePath: CS_PDF,
    en: {
      title: 'Internal Bureaucratic Grievance Redressal & Workplace Mental Health Governance',
      question:
        'Frontline ward secretaries, medical staff, and junior clerks endure intense citizen crowding, political intimidation, and chronic burnout without confidential internal support. Design an internal HR grievance and well-being architecture.',
      introduction:
        'Empathetic, resilient citizen service depends on a bureaucracy that treats its own frontline personnel with procedural fairness and psychological safety.',
      sections: [
        [
          '1. Unaddressed Stressors Inside Government Offices',
          'Junior officials facing unlawful verbal directives from elected leaders or public hostility during document backlogs lack safe, non-retaliatory escalation channels—fueling defensive apathy, absenteeism, and mental burnout.',
        ],
        [
          '2. Institutionalizing HR Ombudspersons & Well-Being Programs',
          'Designate neutral HR Welfare Officers inside every Ministry and Provincial Secretary office handling confidential transfer/harassment grievances within 15 days, provide Employee Assistance Program (EAP) mental-health counseling, and train supervisors on constructive stress management.',
        ],
      ],
      conclusion:
        'Confidential internal grievance channels and mental-health support reduce defensive cynicism and strengthen frontline service resilience.',
    },
    ne: {
      title: 'कर्मचारीतन्त्रभित्र आन्तरिक गुनासो सुनुवाइ र कार्यस्थल मानसिक स्वास्थ्य प्रवर्द्धन',
      question:
        'वडा सचिव, स्वास्थ्यकर्मी र सहायक कर्मचारीले सेवाग्राहीको भिड, राजनीतिक दबाब र तनाव झेल्नुपर्दा उत्पन्न हुने मानसिक थकान (Burnout) कम गर्न प्रभावकारी आन्तरिक गुनासो र कल्याणकारी संरचना प्रस्ताव गर्नुहोस् ।',
      introduction:
        'तनावग्रस्त र असुरक्षित महसुस गर्ने कर्मचारीबाट नागरिकले विनम्र र गुणस्तरीय सेवा पाउन कठिन हुन्छ ।',
      sections: [
        [
          '१. सरकारी कार्यस्थलका अदृश्य दबाब',
          'मौखिक गैरकानुनी दबाब, कार्यचाप असन्तुलन र सुरक्षित उजुरी माध्यम नहुँदा तल्लो तहका कर्मचारीमा उदासीनता र मानसिक थकान बढेको छ ।',
        ],
        [
          '२. आन्तरिक मानवस्रोत कल्याण र गुनासो संयन्त्र',
          'मन्त्रालय र प्रदेश सचिवालयमा १५ दिनभित्र गोप्य गुनासो सुन्ने तटस्थ कल्याण अधिकृत, निःशुल्क मनोवैज्ञानिक परामर्श (EAP) तथा सुपरिवेक्षकलाई संवेदनशील नेतृत्व तालिम अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सुरक्षित आन्तरिक सुनुवाइ र मनोवैज्ञानिक सहयोगले अग्रपङ्क्तिका कर्मचारीको कार्यउर्जा जोगाउँछ ।',
    },
    rubric: [
      ['Highlighted verbal political pressure, overload, and burnout among frontline staff.', 'राजनीतिक दबाब, कार्यचाप र थकानका समस्या औँल्याइएको ।'],
      ['Proposed 15-day internal HR Welfare Officers, confidential EAP counseling, and leader training.', '१५ दिने गोप्य गुनासो अधिकृत र मनोवैज्ञानिक परामर्श सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2122',
    subject: 'Administrative Law & Service Speed',
    marks: 5,
    sourceTitle: 'Good Governance Act 2064 (Sec. 25) & Right to Public Service Standards',
    sourcePath: GG_PDF,
    en: {
      title: 'Curbing Bureaucratic Pocket Vetoes Through Statutory Deemed-Approval (*Swataha Swikriti*)',
      question:
        'Officials often delay permits, environmental clearances, or municipal building approvals indefinitely without written rejection—forcing bribes ("speed money"). Explain how Deemed-Approval (*Swataha Swikriti*) laws eliminate file sitting.',
      introduction:
        'Silent inaction—neither approving nor rejecting an application in writing—breeds corruption rents while denying applicants an appealable order.',
      sections: [
        [
          '1. Anatomy of Bureaucratic Pocket Vetoes',
          'By keeping files "under review" (*Chalfal/Karbahi Ma*), rent-seeking officers dodge judicial review while exhausting small businesses, builders, and NGOs until informal middlemen intervene.',
        ],
        [
          '2. Designing Safe Deemed-Approval (*Swataha Swikriti*) Rules',
          'In low- and medium-risk standardized permits (municipal *Naksha* within zoning norms, business renewals, routine NOCs), prescribe strict digital timers (e.g., 15–30 days): if no written reasoned objection is issued inside the e-portal, the system auto-generates an electronic provisional certificate (*Swataha Swikriti*), triggering automatic disciplinary review of the negligent desk officer.',
        ],
      ],
      conclusion:
        'Digital timers paired with auto-generated *Swataha Swikriti* on routine permits crush rent-seeking delays without sacrificing high-risk safety checks.',
    },
    ne: {
      title: 'फाइल अड्काउने प्रवृत्तिको अन्त्य र कानुनी "स्वतः स्वीकृति" (Deemed Approval) प्रणाली',
      question:
        'इजाजतपत्र वा नक्सापासका फाइल लिखित अस्वीकृति पनि नदिई महिनौँ अड्काएर घुसको बाटो खोल्ने प्रवृत्तिको विश्लेषण गर्दै "स्वतः स्वीकृति" (Swataha Swikriti) व्यवस्थाले ढिलासुस्ती कसरी रोक्दछ, स्पष्ट पार्नुहोस् ।',
      introduction:
        'लिखित अस्वीकार नगर्ने तर निर्णय पनि नगरी फाइल थन्क्याउने मौन अवरोध प्रशासनिक भ्रष्टाचारको प्रमुख स्रोत हो ।',
      sections: [
        [
          '१. फाइल अड्काउने (Pocket Veto) प्रवृत्ति',
          '"कारबाही प्रक्रियामा छ" भन्दै अनिश्चितकाल फाइल रोक्दा सेवाग्राही पुनरावेदन गर्न पनि नपाउने र बिचौलिया गुहार्न बाध्य हुने अवस्था सिर्जना हुन्छ ।',
        ],
        [
          '२. सुरक्षित स्वतः स्वीकृति (Deemed Approval) मोडल',
          'नियमित व्यवसाय नवीकरण, मापदण्डभित्रको नक्सापास वा सामान्य सिफारिसमा डिजिटल टाइमर (१५–३० दिन) तोकी कारणसहित अस्वीकार नभएमा प्रणालीबाटै अस्थायी स्वतः स्वीकृति जारी हुने र ढिलाइ गर्ने कर्मचारीमाथि विभागीय सोधपुछ चल्ने व्यवस्था गर्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'नियमित सेवामा डिजिटल समयसीमा र स्वतः स्वीकृति प्रणालीले अनावश्यक फाइल अड्काउने बानी अन्त्य गर्दछ ।',
    },
    rubric: [
      ['Explained how silent file-sitting extracts bribes while blocking appeals.', 'लिखित निर्णय नगरी फाइल रोक्दा घुस र पुनरावेदन वञ्चित हुने औँल्याइएको ।'],
      ['Specified digital SLA timers, low/medium-risk Deemed Approval, and officer accountability.', 'डिजिटल टाइमर, स्वतः स्वीकृति र ढिलाइ गर्ने कर्मचारीमाथिको कारबाही सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2123',
    subject: 'Public-Private Partnerships & Governance',
    marks: 10,
    sourceTitle: 'Public-Private Partnership and Investment Act 2075',
    sourcePath: '/materials/public-procurement-fiscal-act.pdf',
    en: {
      title: 'Public-Private Partnership (PPP) Governance & Controlling Fiscal Contingent Liabilities',
      question:
        'Under the Public-Private Partnership and Investment Act 2075, federal and local governments increasingly pursue BOT/BOOT models for hydropower, cable cars, and waste plants—yet poorly negotiated contracts shift huge hidden debts onto taxpayers. Analyze PPP governance safeguards.',
      introduction:
        'PPPs mobilize private capital and efficiency only when contracts allocate construction, demand, and regulatory risks symmetrically rather than privatizing profits and socializing losses.',
      sections: [
        [
          '1. Institutional Framework & Hidden Contingent-Liability Traps',
          'IBN (for projects > Rs. 6 arba / > 200 MW) and federal/municipal PPP units execute BOOT/DBFOT concessions; however, hasty unsolicited proposals, opaque Viability Gap Funding (VGF), or unconditional minimum-revenue/power-purchase guarantees expose the Treasury to silent fiscal shocks (*contingent liabilities*) years later.',
        ],
        [
          '2. Robust PPP Risk-Allocation & Transparency Safeguards',
          'Enforce strict *Value-for-Money (VfM)* comparison against public procurement before PPP approval, curtail non-competitive Swiss-Challenge / unsolicited awards, disclose every concession agreement and termination clause publicly, and require MoF Fiscal Risk Division clearance plus a hard annual statutory cap on aggregate sovereign VGF/guarantee exposure.',
        ],
      ],
      conclusion:
        'Transparent Value-for-Money tests, competitive bidding, and MoF contingent-liability ceilings ensure PPPs build infrastructure without fiscal time bombs.',
    },
    ne: {
      title: 'सार्वजनिक–निजी साझेदारी (PPP) सुशासन र सम्भाव्य वित्तीय दायित्व (Contingent Liability) नियन्त्रण',
      question:
        'सार्वजनिक–निजी साझेदारी तथा लगानी ऐन २०७५ अन्तर्गत BOOT/BOT परियोजना बढ्दै जाँदा अपारदर्शी सम्झौताले राज्यकोषमाथि लुकेको दीर्घकालीन ऋण भार पार्ने जोखिम छ । PPP सुशासन र जोखिम बाँडफाँट का उपायहरू लेख्नुहोस् ।',
      introduction:
        'नाफा निजी क्षेत्रले राख्ने र घाटा राज्यले व्यहोर्ने असमान सम्झौता रोकिएमा मात्र सार्वजनिक–निजी साझेदारीले दिगो पूर्वाधार निर्माण गर्दछ ।',
      sections: [
        [
          '१. संस्थागत संरचना र लुकेको वित्तीय दायित्व जोखिम',
          'लगानी बोर्ड (IBN) र सङ्घ/पालिकाका PPP इकाइले सम्झौता गरे पनि प्रतिस्पर्धाबिनाका प्रस्ताव, न्यून आय ग्यारेन्टी वा अपारदर्शी VGF ले राज्यमाथि ठुलो सम्भाव्य दायित्व (Contingent Liability) सिर्जना गर्दछन् ।',
        ],
        [
          '२. कडा PPP जोखिम–सन्तुलन र पारदर्शिता सुधार',
          'स्वीकृतिपूर्व अनिवार्य Value-for-Money परीक्षण, स्विस च्यालेन्ज/प्रतिस्पर्धाहीन प्रस्तावमा कडाइ, सम्झौताका सर्त सार्वजनिक प्रकाशन र अर्थ मन्त्रालयको वित्तीय जोखिम महाशाखाबाट वार्षिक जमानी सीमा (Cap) स्वीकृति अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्रतिस्पर्धात्मक बोलपत्र, पूर्ण सम्झौता पारदर्शिता र अर्थ मन्त्रालयको जमानी सीमाले PPP लाई सुरक्षित र नतिजामुखी बनाउँछ ।',
    },
    rubric: [
      ['Referenced PPP Act 2075, IBN thresholds, and hidden contingent-liability/revenue-guarantee risks.', 'PPP ऐन २०७५, IBN क्षेत्राधिकार र सम्भाव्य दायित्व जोखिम पहिचान गरिएको ।'],
      ['Proposed VfM tests, limits on unsolicited proposals, contract disclosure, and MoF guarantee caps.', 'VfM परीक्षण, सम्झौता पारदर्शिता र अर्थ मन्त्रालयको जमानी सीमा सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2124',
    subject: 'Administrative Law & Tort Liability',
    marks: 5,
    sourceTitle: 'National Civil Code 2074 (Torts) & Constitution Art. 46',
    sourcePath: CONST_PDF,
    en: {
      title: 'Sovereign Immunity vs State Tort Liability for Negligent Public Works & Medical Harm',
      question:
        'When uncovered municipal drainage pits kill pedestrians or negligent public hospital care harms patients, officials routinely dodge accountability behind vague "sovereign immunity" excuses. Examine Nepal’s transition toward enforceable State Tort Liability.',
      introduction:
        'Under constitutional rule of law, the state cannot evade civil compensation when its agencies injure citizens through avoidable operational negligence.',
      sections: [
        [
          '1. Erosion of Archaic Sovereign Immunity',
          'While policy-level *acts of state* remain non-justiciable, Nepal’s Supreme Court and National Civil Code 2074 (Part 5 Chapter 17 on Torts/*Dushkriti*) establish strict vicarious state liability for negligent public engineering, custodial deaths, or public hospital malpractice.',
        ],
        [
          '2. Operationalizing Fast-Track Citizen Compensation',
          'Separate innocent sovereign policy discretion from operational contractor/agency negligence: mandate mandatory third-party public-liability insurance on all municipal road/trench contracts, enforce statutory strict liability payouts within 60 days, and recover gross negligence damages proportionally from culpable officials/contractors.',
        ],
      ],
      conclusion:
        'Enforcing Civil Code tort accountability and mandatory contractor liability insurance deters fatal public-works negligence.',
    },
    ne: {
      title: 'सार्वभौम उन्मुक्ति बनाम राज्यको अपकृत्य दायित्व (State Tort Liability)',
      question:
        'खुला सडकको खाल्डोमा परेर नागरिकको ज्यान जाँदा वा सरकारी अस्पतालको लापरबाहीमा क्षति पुग्दा राज्य "सार्वभौम उन्मुक्ति" को आडमा पन्छिन मिल्दैन । मुलुकी देवानी संहिता २०७४ र संवैधानिक न्यायका आधारमा राज्यको अपकृत्य दायित्व स्पष्ट पार्नुहोस् ।',
      introduction:
        'विधिको शासनमा राज्य वा यसका निकायको लापरबाहीबाट नागरिकले भोग्ने ज्यान वा सम्पत्तिको क्षतिको भरपाई राज्यले व्यहोर्नैपर्दछ ।',
      sections: [
        [
          '१. परम्परागत उन्मुक्तिको अन्त्य र कानुनी आधार',
          'नीतिगत राज्यकार्य बाहेक सडक निर्माण, थुनुवा सुरक्षा वा सरकारी सेवाको प्रत्यक्ष लापरबाहीमा मुलुकी देवानी संहिता २०७४ (अपकृत्य महल) र सर्वोच्च अदालतका नजिरले राज्यको क्षतिपूर्ति दायित्व स्थापित गरेका छन् ।',
        ],
        [
          '२. छिटो क्षतिपूर्ति र दोषीबाट असुली व्यवस्था',
          'सबै सरकारी ठेक्कामा तेस्रो–पक्ष सार्वजनिक दायित्व बिमा अनिवार्य गर्ने, पीडितलाई ६० दिनभित्र राज्य कोषबाट क्षतिपूर्ति दिलाउने र गम्भीर लापरबाही प्रमाणित भएमा दोषी कर्मचारी/ठेकेदारबाट असुल्ने प्रणाली लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'देवानी संहिताको अपकृत्य दायित्व र ठेक्कामा तेस्रो–पक्ष बिमा कडाइले सार्वजनिक निर्माणको लापरबाही रोक्दछ ।',
    },
    rubric: [
      ['Distinguished non-justiciable acts of state from Civil Code 2074 tort liability for negligence.', 'नीतिगत कार्य र देवानी संहिता २०७४ को अपकृत्य क्षतिपूर्ति दायित्व छुट्याइएको ।'],
      ['Proposed third-party contractor insurance, 60-day payout, and official recovery.', 'ठेक्का बिमा, ६० दिने क्षतिपूर्ति र दोषीबाट असुली सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2125',
    subject: 'Principles of Administrative Law',
    marks: 5,
    sourceTitle: 'Administrative Law Jurisprudence & Supreme Court Precedents',
    sourcePath: CONST_PDF,
    en: {
      title: 'Doctrine of Legitimate Expectation & Promissory Estoppel Against Capricious Policy U-Turns',
      question:
        'Explain the administrative-law doctrines of "Legitimate Expectation" and "Promissory Estoppel." How do Nepalese courts balance investor/student reliance on published tax holidays or exam rules against the government’s right to revise public policy?',
      introduction:
        'Citizens and investors organize careers and capital around official government notifications; sudden retroactive reversals destroy regulatory predictability.',
      sections: [
        [
          '1. Defining Legitimate Expectation & Promissory Estoppel',
          '*Legitimate Expectation* protects consistent past administrative practices or explicit official assurances (e.g., syllabus/exam patterns or licensing timelines) from abrupt revocation without fair hearing; *Promissory Estoppel* prevents the state from reneging on binding clear promises (e.g., statutory tax incentives in Industrial Enterprises Act) once a citizen/investor relies on them to their detriment.',
        ],
        [
          '2. Public-Interest Limits & Prospective Policy Transitions',
          'Neither doctrine freezes sovereign law-making forever: Parliament or Cabinet may still amend policies prospectively for compelling public interest (health, environment, fiscal crisis)—provided courts strike down *retroactive* forfeitures and demand reasonable transition windows.',
        ],
      ],
      conclusion:
        'Enforcing prospective transitions rather than retroactive U-turns safeguards citizen trust while preserving sovereign policy flexibility.',
    },
    ne: {
      title: 'प्रशासकीय कानुनमा वैध अपेक्षा (Legitimate Expectation) र प्रतिज्ञा–विबन्धन (Promissory Estoppel)',
      question:
        'प्रशासकीय कानुनका "वैध अपेक्षा" र "प्रतिज्ञा–विबन्धन" सिद्धान्त स्पष्ट पार्दै सरकारले अचानक कर छुट वा परीक्षा नियम उल्ट्याउँदा अदालतले नागरिक विश्वास र नीतिगत स्वतन्त्रताबीच कसरी सन्तुलन राख्दछ, व्याख्या गर्नुहोस् ।',
      introduction:
        'सरकारको राजपत्र र आधिकारिक वचनमा भरोसा गरेर लगानी वा अध्ययन थाल्ने नागरिकलाई आकस्मिक भूतलक्षी उल्टो निर्णयबाट जोगाउन यी सिद्धान्त विकसित भएका हुन् ।',
      sections: [
        [
          '१. वैध अपेक्षा र प्रतिज्ञा–विबन्धनको अर्थ',
          '*वैध अपेक्षा* ले विगतको स्थिर अभ्यास वा स्पष्ट आश्वासन अचानक सुनुवाइबिना भङ्ग गर्न रोक्दछ; *प्रतिज्ञा–विबन्धन* ले औद्योगिक कर छुट वा लाइसेन्सजस्ता सरकारी वचनका आधारमा लगानी गरिसकेपछि सरकार पछि हट्न नपाउने सुरक्षा दिन्छ ।',
        ],
        [
          '२. सार्वजनिक हित र भविष्यलक्षी संक्रमणकालीन सीमा',
          'यी सिद्धान्तले संसद् वा सरकारको भविष्यलक्षी नीति सुधार अधिकार सदाका लागि रोक्दैनन्; तर अदालतले भूतलक्षी हानि बदर गरी उचित संक्रमणकालीन अवधि अनिवार्य गर्दछ ।',
        ],
      ],
      conclusion:
        'भूतलक्षी उल्ट्याइमाथि रोक र उचित संक्रमणकालीन अवधिले राज्यको विश्वसनीयता र नीतिगत लचकता दुवै जोगाउँछ ।',
    },
    rubric: [
      ['Defined Legitimate Expectation and Promissory Estoppel distinctly with local examples.', 'वैध अपेक्षा र प्रतिज्ञा–विबन्धन सिद्धान्त उदाहरणसहित स्पष्ट गरिएको ।'],
      ['Balanced investor/citizen reliance against prospective overriding public interest.', 'नागरिक भरोसा र भविष्यलक्षी सार्वजनिक हितको सन्तुलन देखाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2126',
    subject: 'Constitutional Judiciary & PIL',
    marks: 10,
    sourceTitle: 'Constitution of Nepal 2072 (Art. 133(2)) & PIL Jurisprudence',
    sourcePath: CONST_PDF,
    en: {
      title: 'Public Interest Litigation (PIL): Empowering Marginalized Citizens vs Judicial Overreach Critique',
      question:
        'Under Article 133(2), Nepal’s Supreme Court pioneered Public Interest Litigation (PIL) protecting Godavari marble hills, Bagmati river ecology, and marginalized groups. Assess PIL’s democratic contributions alongside growing critiques of frivolous petitions and executive micro-management.',
      introduction:
        'Relaxing rigid *locus standi* opened Supreme Court doors to voiceless communities—yet unchecked PIL proliferation risks blurring constitutional roles.',
      sections: [
        [
          '1. Transformative Constitutional Contributions of PIL',
          'By granting standing to any public-spirited citizen over matters of public concern (Art. 133(2)), Nepal’s judiciary enforced environmental rights (*Surya Prasad Sharma Dhungel* / Godavari), protected third-gender identity (*Sunil Babu Pant*), curbed torture, and rescued stalled social protections when Parliament/Executive slumbered.',
        ],
        [
          '2. Critiques of Frivolous PILs, Delays & Policy Overreach',
          'Business rivals, publicity-seeking lawyers, and partisan proxies increasingly weaponize PILs to stall highway/hydro procurement via protracted interim stay orders, while sweeping judicial mandamus orders directing technical budget line-items encroach on executive competence. Solutions include strict *bona fide* threshold screening, heavy cost penalties on bad-faith petitioners, 30-day limits on ex-parte stays affecting public infrastructure, and leaving technical execution details to accountable ministries.',
        ],
      ],
      conclusion:
        'Filtering bad-faith commercial PILs and limiting ex-parte project stays preserves PIL as a genuine shield for the powerless.',
    },
    ne: {
      title: 'सार्वजनिक सरोकारको रिट (PIL): सीमान्तकृतको न्यायिक अस्त्र बनाम न्यायिक अतिसक्रियता',
      question:
        'संविधानको धारा १३३(२) अन्तर्गत सार्वजनिक सरोकारको रिट (PIL) ले वातावरण र मानव अधिकारमा पुर्‍याएको योगदान मूल्याङ्कन गर्दै प्रचारमुखी/व्यावसायिक रिट र कार्यपालिकाको काममा हुने न्यायिक हस्तक्षेप रोक्ने उपाय लेख्नुहोस् ।',
      introduction:
        'हकदैया (Locus Standi) को कडा सर्त खुकुलो पारेर आवाजविहीनका लागि अदालतको ढोका खोले पनि PIL को दुरुपयोगले नयाँ चुनौती थपेको छ ।',
      sections: [
        [
          '१. PIL का रूपान्तरणकारी योगदान',
          'गोदावरी मार्बल वातावरण मुद्दा, यौनिक तथा लैङ्गिक अल्पसङ्ख्यकको पहिचान, बागमती संरक्षण र उपभोक्ता अधिकारमा सर्वोच्च अदालतले कार्यपालिका निष्क्रिय हुँदा ऐतिहासिक न्याय प्रदान गरेको छ ।',
        ],
        [
          '२. दुरुपयोग, विकास अवरोध र सन्तुलनका उपाय',
          'व्यावसायिक प्रतिस्पर्धीले ठेक्का अड्काउन दायर गर्ने छद्म PIL, लामो अन्तरिम आदेश र बजेट–प्राविधिक विवरण तोक्ने न्यायिक अतिसक्रियता रोक्न कडा सुरुवाती *Bona Fide* जाँच, बदनियतपूर्ण निवेदकलाई जरिवाना र सार्वजनिक पूर्वाधारको एकपक्षीय अन्तरिम आदेशमा ३० दिने समयसीमा लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'बदनियतपूर्ण छद्म रिटमाथि कडा फिल्टरिङ र समयबद्ध अन्तरिम सुनुवाइले PIL लाई आमजनताको शुद्ध न्यायिक हतियार बनाउँछ ।',
    },
    rubric: [
      ['Highlighted Art. 133(2) landmark PIL gains in environment, inclusion, and rights.', 'धारा १३३(२) र वातावरण/समावेशिताका ऐतिहासिक PIL उपलब्धि उल्लेख गरिएको ।'],
      ['Critiqued proxy commercial stays/executive overreach and suggested bona fide screening + cost sanctions.', 'छद्म रिट र अन्तरिम आदेश अवरोध आलोचना गरी कडा जाँच र जरिवाना सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2127',
    subject: 'Justice Delivery & Dispute Resolution',
    marks: 5,
    sourceTitle: 'Arbitration Act 2055, Mediation Act 2068 & LGOA Sec. 47',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Alternative Dispute Resolution (ADR): Commercial Arbitration & Municipal Mediation Synergy',
      question:
        'Overburdened courts carry multi-year civil and commercial case backlogs. Analyze how scaling up Arbitration (Act 2055) for construction/contract disputes and Mediation (Act 2068) at local Judicial Committees speeds justice while lowering social friction.',
      introduction:
        'Adversarial litigation is slow, costly, and ruptures community and business relationships; structured ADR delivers faster win-win closure.',
      sections: [
        [
          '1. Dual-Track ADR Architecture in Nepal',
          'Mediation Act 2068 & LGOA Sec. 47 deploy trained Ward mediators to settle boundary, family-maintenance, and wage disputes amicably preserving neighborhood harmony; Arbitration Act 2055 handles complex technical procurement and engineering claims via expert panels faster than regular civil benches.',
        ],
        [
          '2. Resolving Execution & Independence Bottlenecks',
          'Curb frequent High Court routine challenges that nullify arbitration awards on trivial grounds, standardize NEPCA/municipal mediator accreditation and ethics codes, and link municipal mediation agreements automatically to enforceable LGOA execution logs.',
        ],
      ],
      conclusion:
        'Enforcing finality in commercial arbitration awards and professionalizing Ward mediators dramatically unclogs regular court dockets.',
    },
    ne: {
      title: 'वैकल्पिक विवाद समाधान (ADR): मध्यस्थता ऐन २०५५ र मेलमिलाप ऐन २०६८ को सहकार्य',
      question:
        'अदालतको वर्षौँ लामो मुद्दा चाप घटाउन निर्माण–व्यावसायिक विवादमा मध्यस्थता (Arbitration) र स्थानीय न्यायिक समितिमा सामुदायिक मेलमिलाप (Mediation) प्रणाली कसरी प्रभावकारी बनाउन सकिन्छ, स्पष्ट पार्नुहोस् ।',
      introduction:
        'जित–हारमा आधारित खर्चिलो अदालती प्रक्रियाको सट्टा छिटो, गोप्य र सम्बन्ध जोगाउने वैकल्पिक विवाद समाधान आधुनिक न्याय प्रणालीको अभिन्न अङ्ग हो ।',
      sections: [
        [
          '१. नेपालको द्वि–आयामिक ADR संरचना',
          'मेलमिलाप ऐन २०६८ र स्थानीय सरकार सञ्चालन ऐन दफा ४७ ले वडास्तरमै साँध–सँधियार, ज्याला र पारिवारिक विवाद मिलाउँछ भने मध्यस्थता ऐन २०५५ ले प्राविधिक ठेक्का–लगानी विवाद विज्ञ प्यानलबाट टुङ्ग्याउँछ ।',
        ],
        [
          '२. कार्यान्वयन र विश्वसनीयताका सुधार',
          'मध्यस्थताको निर्णय सामान्य बहानामा उच्च अदालतबाट बदर हुने प्रवृत्ति रोक्ने, मेलमिलापकर्ताको गुणस्तर र आचारसंहिता कडा बनाउने तथा स्थानीय मेलमिलाप सहमति तुरुन्त कार्यान्वयन हुने कानुनी बाध्यता सुदृढ गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'मध्यस्थता निर्णयको अन्तिम मान्यता र प्रशिक्षित वडा मेलमिलापकर्ताले अदालतको बोझ र सामाजिक वैमनस्य दुवै घटाउँछन् ।',
    },
    rubric: [
      ['Distinguished Mediation Act 2068/LGOA community settlement from Arbitration Act 2055.', 'मेलमिलाप ऐन २०६८ र मध्यस्थता ऐन २०५५ को कार्यक्षेत्र छुट्याइएको ।'],
      ['Suggested curbing routine award-annulment challenges and standardizing mediator quality.', 'निर्णय बदर प्रवृत्ति रोक र मेलमिलापकर्ता गुणस्तर मानक सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2128',
    subject: 'Constitutionalism & Political Ethics',
    marks: 5,
    sourceTitle: 'Constitution of Nepal 2072 (Preamble, Part 3 & Basic Structure)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Constitutional Morality vs Parliamentary Majoritarianism in Democratic Governance',
      question:
        'Explain the concept of "Constitutional Morality" and assess why holding a numerical parliamentary majority never grants an executive carte blanche to bypass constitutional norms, minority protections, or institutional conventions.',
      introduction:
        'Democracy is more than raw headcount at floor votes; constitutionalism disciplines temporary majorities with enduring rules of restraint and inclusion.',
      sections: [
        [
          '1. Meaning of Constitutional Morality',
          'Rooted in Ambedkar’s constitutional thought and Nepal’s 2072 Preamble, Constitutional Morality demands reverent adherence not merely to literal statutory loopholes—but to the *spirit* of pluralism, separation of powers, peaceful dissent, and protection of minority/marginalized dignity.',
        ],
        [
          '2. Restraining Majoritarian Overreach in Nepal',
          'Ruling coalitions commanding raw parliamentary numbers have repeatedly tested boundaries via midnight ordinance sprees (Art. 114), packing Constitutional Council seats via lowered quorums, or dissolving Parliament prematurely (struck down by SC in 2077/2078)—proving written rules collapse unless leaders internalize self-restraint.',
        ],
      ],
      conclusion:
        'Active judicial review, vigilant civic opinion, and ethical political culture anchor Constitutional Morality above fleeting parliamentary arithmetic.',
    },
    ne: {
      title: 'संवैधानिक नैतिकता (Constitutional Morality) बनाम संसदीय बहुमतवाद (Majoritarianism)',
      question:
        '"संवैधानिक नैतिकता" को अवधारणा स्पष्ट पार्दै संसद्मा अङ्कगणितीय बहुमत हुनुले कार्यपालिकालाई संवैधानिक मर्यादा, अल्पसङ्ख्यक संरक्षण र संस्थागत परम्परा मिच्ने छुट किन दिँदैन, विश्लेषण गर्नुहोस् ।',
      introduction:
        'लोकतन्त्र केवल ५१% बहुमतको शासन होइन; यो बहुमतलाई समेत संविधानको मर्म, शक्ति सन्तुलन र नागरिक स्वतन्त्रताको मर्यादामा बाँध्ने प्रणाली हो ।',
      sections: [
        [
          '१. संवैधानिक नैतिकताको मर्म',
          'संविधानका शब्दका छिद्र खोजेर स्वार्थ पूरा गर्ने होइन, बरु बहुलवाद, शक्ति पृथकीकरण, विमति र सीमान्तकृत समुदायको सम्मान गर्ने उच्च राजनीतिक–प्रशासनिक संस्कार नै संवैधानिक नैतिकता हो ।',
        ],
        [
          '२. नेपालमा बहुमतवादी अतिक्रमण र सन्तुलन',
          'अङ्कगणितीय दम्भमा मध्यरातमा अध्यादेश ल्याउनु, संवैधानिक परिषद्को गणपूरक सङ्ख्या घटाउनु वा संसद् विघटन गर्नु (सर्वोच्च अदालतले बदर गरेका नजिर) बहुमतवादका उदाहरण हुन् जसलाई न्यायिक पुनरावलोकन र सचेत नागरिक दबाबले मात्र रोक्दछ ।',
        ],
      ],
      conclusion:
        'सक्रिय संवैधानिक अदालत र नैतिक राजनीतिक संस्कारले क्षणिक संसदीय बहुमतमाथि संविधानको सर्वोच्चता कायम राख्दछन् ।',
    },
    rubric: [
      ['Defined Constitutional Morality as spirit-level fidelity to pluralism and restraint.', 'संवैधानिक नैतिकतालाई बहुलवाद र आत्मसंयमको संस्कारका रूपमा व्याख्या गरिएको ।'],
      ['Cited ordinance/CC/dissolution overreach checks demonstrating judicial guardrails.', 'अध्यादेश, संवैधानिक परिषद् र विघटन सन्दर्भमार्फत सन्तुलन देखाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2129',
    subject: 'Coalition Politics & Bureaucracy',
    marks: 5,
    sourceTitle: 'Constitution Art. 76 & Coalition Governance Practices',
    sourcePath: CONST_PDF,
    en: {
      title: 'Coalition Governance, Minimum Common Programs & Preserving Bureaucratic Continuity',
      question:
        'Under Nepal’s mixed electoral system, coalition governments under Article 76(2) are the structural norm—yet shifting coalition partners frequently disrupt ministry leadership and policy execution. How can Minimum Common Programs (CMP) and permanent civil service insulate governance?',
      introduction:
        'Frequent cabinet reshuffles are survivable only when transparent coalition agreements and a steady permanent civil service prevent policy paralysis.',
      sections: [
        [
          '1. Administrative Costs of Unstable Coalitions',
          'Coalition realignments every 6–12 months trigger mass Secretary transfers, frozen capital tenders, discarded predecessor budgets, and contradictory ministerial priorities across shared ministries.',
        ],
        [
          '2. Institutionalizing CMPs & Bureaucratic Insulation',
          'Enforce binding public Minimum Common Programs (CMPs) pegged to multi-year 16th Plan / MTEF baselines, create statutory 2-year minimum tenures for Ministry Secretaries barring sudden coalition-driven purges, and shift cabinet-split timelines away from the fiscal-year budget execution peak (Chaitra–Ashadh).',
        ],
      ],
      conclusion:
        'Aligning coalition CMPs with MTEF plans and protecting Secretary tenure safeguards policy continuity amid multi-party politics.',
    },
    ne: {
      title: 'गठबन्धन शासन, न्यूनतम साझा कार्यक्रम (CMP) र प्रशासनिक निरन्तरताको सुरक्षा',
      question:
        'मिश्रित निर्वाचन प्रणालीमा धारा ७६(२) अन्तर्गत गठबन्धन सरकार स्वाभाविक अभ्यास बने पनि सत्ता समीकरण फेरिँदा नीति र प्रशासन अस्थिर हुने गरेको छ । न्यूनतम साझा कार्यक्रम र स्थायी कर्मचारीतन्त्रले निरन्तरता कसरी जोगाउन सक्छन्, लेख्नुहोस् ।',
      introduction:
        'गठबन्धन राजनीतिको अस्थिरताबीच विकास आयोजना र दैनिक सेवा नरोक्न स्पष्ट साझा नीति दस्तावेज र पेशागत कर्मचारीतन्त्र मेरुदण्ड बन्दछन् ।',
      sections: [
        [
          '१. अस्थिर गठबन्धनको प्रशासनिक मूल्य',
          'मन्त्रिमण्डल फेरिएपिच्छे सचिव सरुवा हुनु, अघिल्लो सरकारका ठेक्का र बजेट प्राथमिकता रोकिनु तथा पुँजीगत खर्च अवरुद्ध हुनु मुख्य असर हुन् ।',
        ],
        [
          '२. साझा कार्यक्रम र प्रशासनिक स्थायित्वका उपाय',
          'आवधिक योजना र MTEF सँग बाझिन नपाउने गरी सार्वजनिक न्यूनतम साझा कार्यक्रम (CMP) बनाउने, सचिवको न्यूनतम २ वर्षे कार्यकाल सुरक्षित गर्ने र राजनीतिक परिवर्तनमा चालु आयोजना नरोकिने कानुनी ग्यारेन्टी गर्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'योजना–आबद्ध न्यूनतम साझा कार्यक्रम र सुरक्षित सचिव कार्यकालले गठबन्धन राजनीतिमा पनि विकासको लय जोगाउँछ ।',
    },
    rubric: [
      ['Linked Art. 76(2) coalition churn to Secretary transfers and stalled capital spending.', 'धारा ७६(२) अस्थिरताले सचिव सरुवा र पुँजीगत खर्च रोकेको औँल्याइएको ।'],
      ['Proposed MTEF-anchored CMPs and minimum 2-year protected Secretary tenures.', 'MTEF आबद्ध CMP र न्यूनतम २ वर्षे सचिव कार्यकाल सुरक्षा सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2130',
    subject: 'Local Executive & Ward Dynamics',
    marks: 5,
    sourceTitle: 'Local Government Operation Act 2074 (Secs. 12 & 16)',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Local Executive–Ward Coordination: Empowering Ward Committees Without Parallel Centers',
      question:
        'Tension frequently erupts between Mayors/Chairs holding central municipal budgets and Ward Chairs demanding direct ward-level spending autonomy. Analyze LGOA 2074 power distribution and propose balanced executive–ward coordination.',
      introduction:
        'Wards are the nearest face of democracy—yet fracturing municipal budgets blindly into equal Ward "pocket chunks" weakens strategic municipal infrastructure.',
      sections: [
        [
          '1. Statutory Balance in LGOA 2074 (Secs. 12 & 16)',
          'Section 12 assigns Wards 37 vital frontline functions (vital registration, local recommendations, neighborhood maintenance), while Section 16 vests consolidated executive/budget authority in the Municipal Executive (*Karyapalika*) to avoid isolated parochialism.',
        ],
        [
          '2. Ending Formulaic Fragmentation Through Strategic Co-Planning',
          'Eliminate political equal-splitting ("*Damasahi*") of capital budgets into tiny Ward slabs for random gravel roads; establish transparent *Deprivation-Weighted Ward Formula Grants* for local maintenance alongside joint Mayor–Ward Chair thematic prioritization for shared high-impact inter-ward water, health, and school projects.',
        ],
      ],
      conclusion:
        'Deprivation-weighted Ward allocations paired with joint inter-ward priority projects harmonize Ward responsiveness with strategic municipal impact.',
    },
    ne: {
      title: 'नगर कार्यपालिका र वडा समिति समन्वय: समानान्तर सत्ताबिनै वडाको सशक्तीकरण',
      question:
        'प्रमुख/अध्यक्ष र वडाध्यक्षहरूबीच बजेट विनियोजन र अधिकार क्षेत्रबारे देखिने टकराव स्थानीय सरकार सञ्चालन ऐन २०७४ का दफा १२ र १६ का आधारमा विश्लेषण गर्दै सन्तुलित समन्वय मोडल सुझउनुहोस् ।',
      introduction:
        'वडा कार्यालय नागरिकको घरदैलोको सरकार भए पनि नगर बजेटलाई सबै वडामा बराबर भाग लगाउने "दामासाही" प्रवृत्तिले ठुला साझा पूर्वाधार बन्न दिँदैन ।',
      sections: [
        [
          '१. ऐन दफा १२ र १६ को कानुनी सन्तुलन',
          'दफा १२ ले ३७ प्रकारका प्रत्यक्ष सिफारिस, पञ्जीकरण र सामुदायिक सेवा वडामा राखेको छ भने दफा १६ ले समग्र बजेट तथा कार्यकारी नेतृत्व कार्यपालिकामा राखेको छ ।',
        ],
        [
          '२. दामासाही बजेट अन्त्य र रणनीतिक सह–योजना',
          'सबै वडामा बराबर टुक्रे बजेट बाँड्नुको सट्टा जनसङ्ख्या, भौगोलिक दूरी र विपन्नता सूचकका आधारमा वडा मर्मत अनुदान दिने र अन्तर–वडा खानेपानी, विद्यालय तथा सडकमा कार्यपालिका–वडा संयुक्त प्राथमिकता लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सूचक–आधारित वडा बजेट र संयुक्त अन्तर–वडा योजनाले कार्यपालिका र वडाबीचको द्वन्द्वलाई रचनात्मक सहकार्यमा बदल्दछ ।',
    },
    rubric: [
      ['Distinguished LGOA Sec. 12 frontline Ward duties from Sec. 16 Municipal Executive control.', 'ऐन दफा १२ का वडा काम र दफा १६ को कार्यपालिका अधिकार छुट्याइएको ।'],
      ['Critiqued equal Damasahi splits and proposed deprivation-weighted + inter-ward joint planning.', 'दामासाही बजेट आलोचना गरी सूचक–आधारित अनुदान र अन्तर–वडा योजना सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2131',
    subject: 'Local Resilience & Disaster Governance',
    marks: 5,
    sourceTitle: 'DRRM Act 2074 & Local Disaster & Climate Resilience Plan (LDCRP)',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Disaster-Resilient Local Governance & Risk-Informed Municipal Budgeting',
      question:
        'Why do Nepalese municipalities build roads, schools, and settlements inside active landslide and flood zones, only to spend disaster funds repeatedly on emergency relief? Explain risk-informed local planning (LDCRP) and land-use zoning.',
      introduction:
        'Every rupee spent before monsoon on hazard mapping and resilient siting saves seven rupees in post-disaster reconstruction.',
      sections: [
        [
          '1. Failure of Reactive Relief-Only Local Budgets',
          'Despite LGOA Sec. 11 and DRRM Act 2074 mandating Local Disaster Management Committees (LDMC), municipalities allocate tiny contingency relief pools while ignoring geological risk during excavator road cutting (*Dozer Atanka*) and building approvals.',
        ],
        [
          '2. Mainstreaming LDCRP Into Annual Municipal Budgets',
          'Adopt mandatory GIS Hazard Mapping and Risk-Sensitive Land Use Plans (RSLUP) forbidding residential *Naksha* on floodplains/faults, ringfence minimum 5% of annual capital grants for preventive bio-engineering, early-warning sirens, and pre-positioned shelters via Local Disaster and Climate Resilience Plans (LDCRPs).',
        ],
      ],
      conclusion:
        'Integrating RSLUP zoning and LDCRP preventive budgets stops local development from manufacturing tomorrow’s disasters.',
    },
    ne: {
      title: 'विपद्–उत्थानशील स्थानीय शासन र जोखिम–संवेदनशील पालिका बजेट निर्माण',
      question:
        'पहिरो र बाढीको जोखिम क्षेत्रमा सडक र बस्ती बसाएर पछि राहत मात्र बाँड्ने स्थानीय प्रवृत्तिको आलोचना गर्दै जोखिम–संवेदनशील भू–उपयोग र LDCRP बजेटिङ कसरी अनिवार्य गर्ने, स्पष्ट पार्नुहोस् ।',
      introduction:
        'पूर्वतयारी र सुरक्षित योजनाबिनाको डोजरे विकासले प्राकृतिक प्रकोपलाई मानवनिर्मित विनाशमा बदलिदिएको छ ।',
      sections: [
        [
          '१. राहत–मुखी प्रतिक्रियात्मक बजेटका कमजोरी',
          'ऐन दफा ११ र विपद् ऐन २०७४ मा स्थानीय विपद् व्यवस्थापन समिति भए पनि भौगर्भिक जोखिम नहेरी सडक खन्ने र विपद् कोषलाई केवल त्रिपाल–चामल राहतमा सीमित गर्ने प्रवृत्ति छ ।',
        ],
        [
          '२. LDCRP र जोखिम–संवेदनशील नक्साङ्कन एकीकरण',
          'बाढी र पहिरो जोखिम क्षेत्रमा नक्सापास रोक्ने भू–उपयोग नक्सा (RSLUP), कुल पुँजीगत बजेटको कम्तीमा ५% पूर्वसूचना–बायोइन्जिनियरिङमा विनियोजन र वार्षिक बजेटमा LDCRP प्रमाणीकरण अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'जोखिम नक्सामा आधारित नक्सापास र पूर्वतयारी बजेटले स्थानीय विकासलाई विपद्–सुरक्षित बनाउँछ ।',
    },
    rubric: [
      ['Critiqued reactive relief budgets and hazard-blind municipal road/building permits.', 'राहत–केन्द्रित बजेट र जोखिम–अन्धा डोजर/नक्सापास आलोचना गरिएको ।'],
      ['Proposed GIS RSLUP zoning, 5% preventive ringfencing, and LDCRP integration.', 'RSLUP नक्साङ्कन, ५% पूर्वतयारी कोष र LDCRP एकीकरण सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2132',
    subject: 'Financial Integrity & AML Governance',
    marks: 10,
    sourceTitle: 'Money Laundering Prevention Act 2064 & FIU-Nepal / FATF Standards',
    sourcePath: '/materials/corruption-prevention-act-2059.pdf',
    en: {
      title: 'Anti-Money Laundering (AML/CFT) Institutional Architecture & Preventing FATF Grey-Listing',
      question:
        'Analyze Nepal’s Anti-Money Laundering and Counter-Terrorist Financing (AML/CFT) governance framework under the Prevention of Money Laundering Act 2064, identifying why weak enforcement in real estate, cooperatives, and casinos threatens FATF grey-listing—and detail institutional reforms.',
      introduction:
        'Combating illicit financial flows protects Nepal’s global correspondent banking links, remittance channels, and anti-corruption credibility.',
      sections: [
        [
          '1. Institutional Architecture & Compliance Vulnerabilities',
          'Guided by the Financial Information Unit (FIU-Nepal at NRB), Department of Money Laundering Investigation (DMLI), and sectoral regulators; yet Asia/Pacific Group (APG) mutual evaluations highlight dismal parallel money-laundering prosecution rates alongside unregulated cash flows through large cooperatives, gold/gem dealers, casinos, and real-estate *Malpot* valuations.',
        ],
        [
          '2. Structural Enforcement Reforms to Avoid Grey-Listing',
          'Operationalize the Beneficial Ownership (UBO) central registry linking OCR, banks, and *Malpot* offices; extend strict KYC/STR reporting enforcement to high-risk DNFBPs (real estate, cooperatives, casinos, jewelers) with digitized GoAML reporting; mandate parallel financial/asset-forfeiture investigations in every CIAA/DMLI corruption or tax-evasion case rather than closing predicate offenses alone.',
        ],
      ],
      conclusion:
        'Enforcing Beneficial Ownership transparency, DNFBP oversight, and parallel asset-forfeiture prosecutions safeguards Nepal’s global financial standing.',
    },
    ne: {
      title: 'सम्पत्ति शुद्धीकरण निवारण (AML/CFT) संरचना र FATF ग्रे–लिस्ट जोखिमबाट बच्ने सुधार',
      question:
        'सम्पत्ति शुद्धीकरण निवारण ऐन २०६४ अन्तर्गत नेपालको संस्थागत संरचना विश्लेषण गर्दै सहकारी, घरजग्गा र क्यासिनोमा कमजोर नियमनले निम्त्याएको FATF ग्रे–लिस्ट जोखिम र अनिवार्य सुधारात्मक कदमहरू प्रस्तुत गर्नुहोस् ।',
      introduction:
        'अवैध धनलाई वैध बनाउने क्रियाकलाप नरोकिए अन्तर्राष्ट्रिय बैङ्किङ कारोबार, रेमिट्यान्स र विदेशी लगानी नै गम्भीर सङ्कटमा पर्दछन् ।',
      sections: [
        [
          '१. संस्थागत ढाँचा र कमजोर क्षेत्रहरू',
          'राष्ट्र बैङ्कअन्तर्गतको वित्तीय जानकारी इकाइ (FIU-Nepal), सम्पत्ति शुद्धीकरण अनुसन्धान विभाग (DMLI) र नियामक रहे पनि सहकारी, घरजग्गा (मालपोत), सुनचाँदी र क्यासिनोमा शङ्कास्पद कारोबार रिपोर्टिङ (STR) र मुद्दा अभियोजन दर अत्यन्त न्यून छ ।',
        ],
        [
          '२. ग्रे–लिस्ट रोक्ने कडा संस्थागत सुधार',
          'कम्पनी रजिस्ट्रार, मालपोत र बैङ्क जोड्ने वास्तविक स्वामित्व (UBO) रजिस्ट्री कार्यान्वयन, गैर–वित्तीय क्षेत्र (DNFBPs) मा GoAML अनिवार्य गर्ने तथा भ्रष्टाचार र राजस्व छलीका हरेक मुद्दासँगै समानान्तर सम्पत्ति शुद्धीकरण र जफत अनुसन्धान चलाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'वास्तविक मालिक पारदर्शिता, उच्च–जोखिम सहकारी–घरजग्गा नियमन र समानान्तर सम्पत्ति जफतले अन्तर्राष्ट्रिय वित्तीय विश्वसनीयता जोगाउँछ ।',
    },
    rubric: [
      ['Mapped FIU-Nepal, DMLI, and APG vulnerabilities in cooperatives, real estate, and casinos.', 'FIU, DMLI र सहकारी–घरजग्गा–क्यासिनो कमजोरी पहिचान गरिएको ।'],
      ['Proposed UBO registry, DNFBP GoAML enforcement, and parallel asset-forfeiture prosecutions.', 'UBO रजिस्ट्री, DNFBP कडाइ र समानान्तर जफत अभियोजन सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2133',
    subject: 'Natural Resource Federalism',
    marks: 5,
    sourceTitle: 'Constitution Schedules 5–9 & Forest Act 2076',
    sourcePath: FED_PDF,
    en: {
      title: 'Cooperative Federalism in Community Forests, Protected Areas & Riverbed Mining',
      question:
        'Unchecked riverbed sand/boulder (*Dhunga-Gitti-Baluwa*) extraction and ambiguous Schedule 5/6/8 claims over national parks and community forests trigger chronic three-tier clashes. Propose a unified ecological governance model.',
      introduction:
        'Ecological watersheds cross municipal borders; uncoordinated resource extraction turns natural wealth into floods, revenue theft, and intergovernmental lawsuits.',
      sections: [
        [
          '1. Jurisdictional Overlap Under Schedules 5–9',
          'National parks and national forest policy rest Federally (Schedule 5), national forests within provinces fall under Provinces (Schedule 6), and local natural-resource conservation/mining royalties touch Schedule 8/9—producing conflicting tender rules for Chure/Terai riverbed mining.',
        ],
        [
          '2. Scientific Basin-Level Joint Governance',
          'Mandate binding federal-provincial scientific IEE/EIA replenishment ceilings per river basin prohibiting extraction during monsoon or near bridge piers, run transparent e-GP municipal auctions subject to Provincial Forest Office technical sign-off, and share 50:25:25 royalties transparently through NNRFC while preserving CFUG user autonomy.',
        ],
      ],
      conclusion:
        'Basin-wide scientific extraction ceilings paired with coordinated e-GP tenders reconcile local revenue needs with Chure ecological safety.',
    },
    ne: {
      title: 'वन, निकुञ्ज र नदीजन्य पदार्थ (ढुङ्गा–गिट्टी–बालुवा) मा सहकारितामूलक प्राकृतिक स्रोत शासन',
      question:
        'अनुसूची ५–९ को अस्पष्टताले वन, राष्ट्रिय निकुञ्ज र नदीजन्य पदार्थ उत्खननमा तीन तहबीच हुने विवाद विश्लेषण गर्दै चुरे र नदी संरक्षण गर्ने एकीकृत सहकारितामूलक ढाँचा प्रस्तुत गर्नुहोस् ।',
      introduction:
        'नदी र वन प्रणालीले पालिका वा प्रदेशको सिमाना नमान्ने हुँदा समन्वयहीन उत्खननले बाढी, तस्करी र अन्तर–तह विवाद बढाएको छ ।',
      sections: [
        [
          '१. अनुसूची ५–९ भित्रका अधिकार विवाद',
          'राष्ट्रिय निकुञ्ज र नीति सङ्घमा (अनुसूची ५), प्रदेशभित्रका राष्ट्रिय वन प्रदेशमा (अनुसूची ६) र स्थानीय खानी–वातावरण (अनुसूची ८/९) मा रहँदा नदीजन्य ठेक्का र रोयल्टीमा विवाद देखिने गरेको छ ।',
        ],
        [
          '२. जलाधार–आधारित वैज्ञानिक सह–शासन मोडल',
          'नदी बेसिनअनुसार वैज्ञानिक EIA/IEE उत्खनन सीमा र पुल–मनसुन प्रतिबन्ध सङ्घ/प्रदेशले तोक्ने, प्रदेश वन कार्यालयको प्राविधिक सहमतिमा पालिकाले ई–जीपी बोलपत्र गर्ने तथा सामुदायिक वनको स्वायत्तता जोगाउँदै NNRFC मार्फत रोयल्टी बाँडफाँट गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'वैज्ञानिक जलाधार उत्खनन सीमा र पारदर्शी ई–जीपी समन्वयले स्थानीय राजस्व र चुरे वातावरण सँगै सुरक्षित गर्दछन् ।',
    },
    rubric: [
      ['Mapped Schedule 5/6/8/9 forest and riverbed mining overlaps accurately.', 'अनुसूची ५–९ वन र नदीजन्य अधिकार दोहोरोपन सही देखाइएको ।'],
      ['Proposed basin-level EIA ceilings, e-GP tenders with Forest sign-off, and CFUG protection.', 'जलाधार EIA सीमा, वन सहमतिसहित ई–जीपी र सामुदायिक वन सुरक्षा सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2134',
    subject: 'Public Order & Civil Liberties',
    marks: 5,
    sourceTitle: 'Constitution Art. 17(2)(b) & Local Administration Act 2028',
    sourcePath: CONST_PDF,
    en: {
      title: 'Balancing Right to Peaceful Assembly (Art. 17(2)(b)) With Critical Infrastructure Protection',
      question:
        'How should District Administration Offices (CDOs) balance citizens’ constitutional freedom of peaceful assembly without arms (Article 17(2)(b)) against blocking emergency ambulances, schools, and power/telecom infrastructure?',
      introduction:
        'Democratic protest is a protected constitutional outlet—yet coercive shutdowns (*Nepal Bandh*) and hospital blockades inflict severe harm on ordinary citizens.',
      sections: [
        [
          '1. Constitutional Freedom vs Reasonable Restriction',
          'Article 17(2)(b) guarantees unarmed peaceful assembly subject only to reasonable statutory restrictions for public peace, sovereignty, and rights of others; blanket indefinite *Nishedhagya* (prohibited zones) across entire cities under the Local Administration Act 2028 breach proportionality.',
        ],
        [
          '2. Proportional Public-Order Policing Protocols',
          'Designate spacious, visible civic-protest zones near public hubs rather than gagging dissent entirely, guarantee uninterrupted zero-blockade corridors for ambulances, schools, and essential utilities under Essential Services Act 2014, and train police in de-escalation and non-lethal crowd management.',
        ],
      ],
      conclusion:
        'Protected visible protest spaces paired with strict ambulance/essential-service corridors preserve both civic dissent and public life.',
    },
    ne: {
      title: 'शान्तिपूर्ण भेला हुने स्वतन्त्रता (धारा १७(२)(ख)) र अत्यावश्यक सेवा सुरक्षाबीचको सन्तुलन',
      question:
        'संविधानको धारा १७(२)(ख) को शान्तिपूर्ण प्रदर्शनको हक र स्थानीय प्रशासन ऐन २०२८ अन्तर्गत निषेधाज्ञा, बन्द–हडताल तथा एम्बुलेन्स–अत्यावश्यक सेवा संरक्षणबीच प्रजिअ (CDO) ले कसरी सन्तुलन कायम गर्नुपर्दछ, स्पष्ट पार्नुहोस् ।',
      introduction:
        'शान्तिपूर्ण असहमति लोकतन्त्रको प्राण हो तर अस्पताल, विद्यालय र राजमार्ग ठप्प पार्ने जबर्जस्ती बन्दले आम नागरिकको मौलिक हक हनन गर्दछ ।',
      sections: [
        [
          '१. संवैधानिक हक र समानुपातिक सीमा',
          'धारा १७(२)(ख) ले विनाहातहतियार शान्तिपूर्ण भेला हुने हक सुनिश्चित गरेको छ; सहरभर अनिश्चितकालीन निषेधाज्ञा लगाउनु समानुपातिकताको सिद्धान्त विपरीत हुन्छ ।',
        ],
        [
          '२. सन्तुलित सार्वजनिक शान्ति व्यवस्थापन',
          'प्रदर्शनका लागि उपयुक्त र देखिने खुला सार्वजनिक स्थल तोक्ने, अत्यावश्यक सेवा ऐन २०१४ बमोजिम एम्बुलेन्स, बिजुली र विद्यालय करिडोर पूर्ण अबाध राख्ने तथा प्रहरीलाई अनावश्यक बल प्रयोग नगरी तनाव घटाउने तालिम दिइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'व्यवस्थित खुला प्रदर्शन स्थल र अत्यावश्यक सेवा सुरक्षाको सन्तुलनले लोकतान्त्रिक अभिव्यक्ति र जनजीवन दुवै जोगाउँछ ।',
    },
    rubric: [
      ['Balanced Art. 17(2)(b) peaceful protest against disproportionate city-wide Nishedhagya.', 'धारा १७(२)(ख) हक र अनावश्यक निषेधाज्ञाबीच सन्तुलन देखाइएको ।'],
      ['Proposed designated visible protest zones, Essential Services corridors, and de-escalation.', 'खुला प्रदर्शन स्थल, अत्यावश्यक सेवा करिडोर र बल–नियन्त्रण सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2135',
    subject: 'Digital Public Infrastructure',
    marks: 5,
    sourceTitle: 'Digital Nepal Framework & Public IT Standards',
    sourcePath: GG_PDF,
    en: {
      title: 'Digital Public Goods & Open-Standards Governance for National E-Systems',
      question:
        'Why do Nepalese ministries and municipalities repeatedly get locked into expensive proprietary vendor software (*Vendor Lock-In*) that fails to share data across agencies? Explain how Digital Public Goods (DPGs) and Open APIs solve this.',
      introduction:
        'Building isolated, vendor-owned software silos wastes public money and forces citizens to re-upload the same citizenship scan ten times.',
      sections: [
        [
          '1. Costs of Proprietary Vendor Lock-In',
          'Agencies procure bespoke closed-source portals without owning source code or API documentation—forcing taxpayers to pay perpetual upgrade ransoms and blocking interoperability with Nagarik App, NID, or PIS.',
        ],
        [
          '2. Adopting Digital Public Goods (DPGs) & Open Interoperability',
          'Mandate government software procurements follow *Open-Source & Modular Open API* standards hosted on DoIT national repositories (Digital Public Goods), enforce the "Ask Once" citizen-data exchange principle via a National Data Exchange Bus, and standardize REST/JSON schemas across federal, provincial, and local systems.',
        ],
      ],
      conclusion:
        'Mandating open-source ownership and unified Open APIs ends vendor lock-in and unlocks seamless "Ask Once" e-governance.',
    },
    ne: {
      title: 'डिजिटल पब्लिक गुड्स (DPGs) र खुला एपीआई (Open API) आधारित सरकारी प्रणाली सुशासन',
      question:
        'सरकारी निकाय र पालिकाले निजी भेन्डरको बन्द–सफ्टवेयर (Vendor Lock-In) किन्दा डेटा आदानप्रदान नहुने र मर्मत खर्च चुलिने समस्या छ । डिजिटल पब्लिक गुड्स र खुला एपीआई मापदण्डले यो समस्या कसरी हल गर्दछन्, लेख्नुहोस् ।',
      introduction:
        'सरकारी सफ्टवेयरमा स्रोत कोड र डेटा स्वामित्व राज्यसँग नहुँदा नागरिकले हरेक निकायमा उही कागजात पटक–पटक बुझाउनुपर्ने बाध्यता छ ।',
      sections: [
        [
          '१. भेन्डर लक–इन र खण्डीकृत प्रणालीको लागत',
          'स्रोत कोड र खुला एपीआई नहुँदा एउटै कम्पनीमा निर्भर रहनुपर्ने, महँगो वार्षिक शुल्क तिर्नुपर्ने तथा नागरिक एप र राष्ट्रिय परिचयपत्रसँग जोड्न नसकिने समस्या छ ।',
        ],
        [
          '२. DPG र खुला अन्तरसञ्चालनशीलता (Interoperability) नीति',
          'सूचना प्रविधि विभागमार्फत सरकारी सफ्टवेयरमा खुला स्रोत कोड (Open Source) र मोड्युलर Open API अनिवार्य गर्ने, राष्ट्रिय डेटा एक्सचेन्ज बस बनाउने र नागरिकसँग एक पटक मात्र डेटा माग्ने ("Ask Once") सिद्धान्त लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'खुला स्रोत स्वामित्व र साझा डेटा एक्सचेन्ज मानकले भेन्डर एकाधिकार तोडी एकीकृत ई–सेवा सम्भव बनाउँछ ।',
    },
    rubric: [
      ['Diagnosed proprietary vendor lock-in, lost source code, and zero cross-agency sharing.', 'भेन्डर लक–इन, स्रोत कोड अभाव र प्रणाली नजोडिने समस्या पहिचान गरिएको ।'],
      ['Recommended Digital Public Goods, DoIT open-source standards, and Ask-Once data bus.', 'खुला स्रोत, Open API र Ask-Once डेटा एक्सचेन्ज सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2136',
    subject: 'Gender & Intersectional Policy',
    marks: 5,
    sourceTitle: 'Constitution Art. 18/38 & Gender Responsive Budgeting (GRB) Guidelines',
    sourcePath: CONST_PDF,
    en: {
      title: 'Gender & Intersectionality in Governance: Moving Gender-Responsive Budgeting Beyond Tokenism',
      question:
        'Although Nepal allocates ~40%+ of its federal budget as "directly/indirectly gender-responsive," why do Dalit women, single mothers, and disabled rural women still face acute service exclusion? Critique GRB coding and apply an intersectional lens.',
      introduction:
        'Measuring gender equity merely by tagging big highway budgets as "indirectly benefiting women" masks overlapping caste, class, and disability barriers.',
      sections: [
        [
          '1. Limits of Aggregate GRB Tagging',
          'MoF’s Gender Responsive Budgeting (GRB) scores (~41% direct + indirect) often inflate percentages by tagging general construction or routine salaries rather than tracking actual *outcomes* for marginalized women.',
        ],
        [
          '2. Applying an Intersectional Governance Audit',
          'Disaggregate GRB audits across caste, disability, geography, and household headship; earmark dedicated *Direct Benefit* budgets for rural Dalit/disabled women’s land titling, accessible maternal health, and legal aid; and require Gender & Social Inclusion (GESI) impact audits on local budgets before release.',
        ],
      ],
      conclusion:
        'Intersectional GESI outcome audits replace cosmetic GRB percentages with targeted transformation for the most excluded women.',
    },
    ne: {
      title: 'लैङ्गिक तथा अन्तरसम्बन्धित (Intersectional) सुशासन: औपचारिक GRB कोडिङभन्दा माथि',
      question:
        'नेपालको बजेटमा ४०%+ बजेट लैङ्गिक उत्तरदायी (GRB) देखाइए पनि ग्रामीण दलित, एकल र अपाङ्गता भएका महिला अझै सेवाबाट वञ्चित हुनुको कारण समीक्षा गर्दै अन्तरसम्बन्धित (Intersectional) बजेट परीक्षण सुझउनुहोस् ।',
      introduction:
        'सामान्य सडक र चालु खर्चलाई समेत "अप्रत्यक्ष लैङ्गिक लाभ" मा गनेर अङ्क देखाउँदा पिँधका महिलाको वास्तविक रूपान्तरण ओझेलमा पर्दछ ।',
      sections: [
        [
          '१. एकमुष्ट GRB ट्यागिङका कमजोरी',
          'प्रत्यक्ष र अप्रत्यक्ष गरी ठुलो प्रतिशत देखिए पनि महिलाको जग्गा स्वामित्व, सुरक्षित मातृत्व वा ज्याला समानताको वास्तविक नतिजा मापन नहुने समस्या छ ।',
        ],
        [
          '२. अन्तरसम्बन्धित (Intersectional) GESI लेखापरीक्षण',
          'बजेट र सेवाको प्रभाव जात, अपाङ्गता, भूगोल र एकल महिला स्थितिअनुसार खण्डीकृत (Disaggregated) रूपमा नाप्ने, प्रत्यक्ष लाभ लक्षित कार्यक्रम बढाउने र स्थानीय बजेटमा वास्तविक GESI प्रभाव परीक्षण लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'खण्डीकृत अन्तरसम्बन्धित नतिजा मापनले लैङ्गिक बजेटलाई सङ्ख्याको खेलबाट वास्तविक सामाजिक न्यायमा रूपान्तरण गर्दछ ।',
    },
    rubric: [
      ['Critiqued inflated indirect GRB tagging masking outcomes for rural/Dalit/disabled women.', 'अप्रत्यक्ष GRB अङ्क–स्फीतिले पिँधका महिला ओझेलमा पारेको आलोचना गरिएको ।'],
      ['Proposed disaggregated intersectional GESI outcome audits and targeted direct benefits.', 'खण्डीकृत अन्तरसम्बन्धित GESI नतिजा लेखापरीक्षण सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2137',
    subject: 'Civic Participation & Youth Governance',
    marks: 5,
    sourceTitle: 'National Youth Policy & LGOA Participatory Planning',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Institutionalizing Youth & Civic Councils in Local Policy Planning',
      question:
        'Despite young Nepalis forming the largest demographic cohort and driving civic tech innovation, formal municipal planning remains dominated by elderly party elites. Propose institutional channels to integrate youth meaningfully into local governance.',
      introduction:
        'When young citizens feel alienated from local decision-making, civic idealism converts into apathy or brain-drain migration.',
      sections: [
        [
          '1. Causes of Youth Exclusion in Formal Institutions',
          'Token youth wings act purely as partisan election mobilizers while formal LGOA Ward planning meetings occur during work/college hours using inaccessible bureaucratic formats.',
        ],
        [
          '2. Institutionalizing Municipal Youth Parliaments & Participatory Budgets',
          'Create non-partisan statutory Municipal Youth Advisory Councils feeding proposals directly into Step 2/3 of the 7-Step Local Planning cycle, allocate a ringfenced youth participatory-budget window for local libraries/IT hubs/sports, and offer paid civic-fellowship internships inside Ward and CAO offices.',
        ],
      ],
      conclusion:
        'Statutory Youth Councils, participatory-budget windows, and paid municipal civic fellowships harness youth energy for local innovation.',
    },
    ne: {
      title: 'स्थानीय नीति निर्माणमा युवा र नागरिक परिषद्को संस्थागत सहभागिता',
      question:
        'जनसङ्ख्याको ठुलो हिस्सा युवा भए पनि स्थानीय योजना प्रक्रियामा दलगत वरिष्ठ नेतृत्वको मात्र वर्चस्व देखिएको छ । पालिकाको नीति तथा बजेट निर्माणमा युवालाई अर्थपूर्ण रूपमा जोड्ने संस्थागत माध्यम प्रस्तुत गर्नुहोस् ।',
      introduction:
        'युवाको नवीन सोच र प्रविधि क्षमतालाई स्थानीय शासनबाट अलग राख्दा युवामा राजनीतिप्रति वितृष्णा र पलायन बढ्दछ ।',
      sections: [
        [
          '१. स्थानीय शासनमा युवा वञ्चितीकरणका कारण',
          'युवालाई केवल चुनाव प्रचारमा सीमित राख्ने र ७–चरणको योजना बैठक काम–कलेज समय र परम्परागत ढाँचामा मात्र चल्ने प्रवृत्ति छ ।',
        ],
        [
          '२. युवा परिषद् र सहभागितामूलक बजेट मोडल',
          'गैर–दलीय पालिका युवा सल्लाहकार परिषद् बनाई ७–चरणको योजना तर्जुमामा सिधा प्रस्ताव राख्ने अधिकार दिने, पुस्तकालय/आईटी/खेलकुदका लागि युवा सहभागितामूलक बजेट छुट्याउने र पालिकामा सशुल्क सिभिक फेलोसिप सञ्चालन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'संस्थागत युवा सल्लाहकार परिषद् र पालिका फेलोसिपले युवा ऊर्जालाई स्थानीय सुशासनको नवप्रवर्तनमा जोड्दछ ।',
    },
    rubric: [
      ['Identified partisan tokenization and inaccessible planning schedules excluding youth.', 'दलीय उपयोग र अपहुँचयोग्य योजना समयतालिका पहिचान गरिएको ।'],
      ['Recommended non-partisan Youth Advisory Councils, participatory budgets, and paid civic fellowships.', 'गैर–दलीय युवा परिषद्, सहभागितामूलक बजेट र सिभिक फेलोसिप सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2138',
    subject: 'Fiscal Transparency & Subsidies',
    marks: 5,
    sourceTitle: 'Good Governance Act 2064 & Tax Expenditure / Subsidy Audits',
    sourcePath: '/materials/public-procurement-fiscal-act.pdf',
    en: {
      title: 'Transparency & Beneficiary Audits in State Subsidies, Grants & Tax Exemptions',
      question:
        'Billions of rupees flow annually through agricultural grants, interest subsidies, and customs/tax exemptions without public beneficiary disclosure—breeding "paper farmers" and crony rent-seeking. Design an open subsidy governance system.',
      introduction:
        'Hidden grants and selective tax exemptions represent silent public expenditure deserving the same scrutiny as formal budget line items.',
      sections: [
        [
          '1. Governance Leaks in Traditional Subsidy Programs',
          'Discretionary committee-selected grants reward politically connected intermediaries (*Jhole Krisak*), while MoF tax-expenditure rebates lack sunset clauses or performance conditions.',
        ],
        [
          '2. Public Beneficiary Registries & Direct Digital Transfers',
          'Publish every subsidy recipient’s name, municipality, and grant amount (matching NID/PAN) on an open portal, shift from opaque committee handouts to output-linked Direct Benefit Transfers (DBT) into farmer bank/wallet accounts, and attach mandatory Tax Expenditure Reports with sunset evaluations to every annual Finance Bill.',
        ],
      ],
      conclusion:
        'Open NID-linked beneficiary registries and output-based Direct Benefit Transfers stop crony subsidy capture.',
    },
    ne: {
      title: 'सरकारी अनुदान, सहुलियत र कर छुटमा पारदर्शिता तथा लाभग्राही लेखापरीक्षण',
      question:
        'कृषि अनुदान, ब्याज सहुलियत र कर छुटका नाममा अर्बौँ रुपैयाँ वितरण हुँदा "झोले किसान" र आसेपासे पुँजीवाद मौलाएको छ । लाभग्राही पारदर्शी बनाउने खुला अनुदान सुशासन प्रणाली प्रस्ताव गर्नुहोस् ।',
      introduction:
        'कर छुट र सिधा अनुदान पनि करदाताकै रकम भएकाले बजेट खर्चजत्तिकै कडा पारदर्शिता र नतिजा परीक्षण अनिवार्य हुन्छ ।',
      sections: [
        [
          '१. परम्परागत अनुदान वितरणका चुहावट',
          'समिति र पहुँचका भरमा छनोट गरिने अनुदान वास्तविक किसानसम्म नपुग्ने तथा कर छुटको म्याद र नतिजा मूल्याङ्कन नहुने समस्या छ ।',
        ],
        [
          '२. खुला लाभग्राही सूची र सिधा डिजिटल भुक्तानी (DBT)',
          'राष्ट्रिय परिचयपत्र/PAN सँग जोडेर अनुदान पाउने सबैको नाम, पालिका र रकम सार्वजनिक पोर्टलमा राख्ने, उत्पादनमा आधारित सिधा बैङ्क खाता भुक्तानी (DBT) अपनाउने र आर्थिक विधेयकसँगै कर खर्च (Tax Expenditure) प्रतिवेदन पेस गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'खुला लाभग्राही पोर्टल र उत्पादन–आधारित सिधा डिजिटल हस्तान्तरणले नक्कली अनुदान र बिचौलिया दोहन अन्त्य गर्दछ ।',
    },
    rubric: [
      ['Critiqued discretionary grant committees ("Jhole Krisak") and unaudited tax rebates.', 'समिति–आधारित अनुदान दुरुपयोग र कर छुट मूल्याङ्कन अभाव औँल्याइएको ।'],
      ['Proposed NID/PAN public subsidy portal, output-linked DBT, and Finance Bill Tax Expenditure reports.', 'खुला लाभग्राही पोर्टल, DBT र कर खर्च प्रतिवेदन सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2139',
    subject: 'Administrative Adjudication & Writs',
    marks: 5,
    sourceTitle: 'Constitution Art. 144 & Administrative Court / Specialized Tribunals',
    sourcePath: CONST_PDF,
    en: {
      title: 'Specialized Tribunals (Revenue, Debt, Foreign Employment) vs High Court Writ Jurisdiction',
      question:
        'Nepal created specialized quasi-judicial tribunals (Revenue Tribunal, Debt Recovery Tribunal, Foreign Employment Tribunal) for speedy expert justice—yet litigants routinely bypass or stall them via High Court writs under Article 144. Explain how to harmonize tribunal finality with writ review.',
      introduction:
        'Specialized tribunals fail their core purpose when parallel writ petitions restart every dispute from scratch inside regular High Court dockets.',
      sections: [
        [
          '1. Role of Specialized Tribunals vs Article 144 Writs',
          'Tribunals pool judicial chairs with tax/banking/labor specialists to settle technical disputes swiftly; however, litigants file certiorari/prohibition writs mid-proceeding under Art. 144 to freeze tribunal hearings indefinitely.',
        ],
        [
          '2. Respecting Exhaustion of Statutory Remedies & Fast Appeal Windows',
          'Enforce the strict constitutional doctrine of *exhaustion of alternative statutory remedies*—barring High Court writs unless patent lack of jurisdiction or gross breach of natural justice appears; digitize tribunal filings and upgrade specialist benches so litigants trust tribunal speed and quality.',
        ],
      ],
      conclusion:
        'Enforcing strict alternative-remedy exhaustion and strengthening tribunal expertise restores speedy specialized justice without eroding judicial review.',
    },
    ne: {
      title: 'विशिष्टीकृत न्यायाधिकरण (राजस्व, ऋण असुली, वैदेशिक रोजगार) र उच्च अदालतको रिट क्षेत्राधिकार',
      question:
        'छिटो र विज्ञ न्यायका लागि गठित विशिष्टीकृत न्यायाधिकरणहरूको कारबाही बीचमै धारा १४४ को रिट निवेदनबाट रोकिने प्रवृत्तिले न्यायिक लक्ष्य प्रभावित भएको छ । न्यायाधिकरण र रिट क्षेत्राधिकारबीच सामञ्जस्य कसरी ल्याउने, लेख्नुहोस् ।',
      introduction:
        'प्राविधिक र व्यापारिक विवाद छिटो टुङ्ग्याउन बनाइएका न्यायाधिकरणहरूलाई समानान्तर रिट अवरोधबाट जोगाउनु न्यायिक सुधारको महत्त्वपूर्ण पाटो हो ।',
      sections: [
        [
          '१. विशिष्टीकृत न्यायाधिकरण र धारा १४४ को रिट',
          'न्यायाधीशसँगै राजस्व, बैङ्किङ वा श्रम विज्ञ रहने न्यायाधिकरणको बीच–प्रक्रियामै उत्प्रेषण/प्रतिषेध रिट दर्ता गरी वर्षौँ मुद्दा अल्झाउने प्रवृत्ति बढेको छ ।',
        ],
        [
          '२. वैकल्पिक उपचार समाप्तिको सिद्धान्त र सुदृढीकरण',
          'स्पष्ट अधिकारक्षेत्र अभाव वा प्राकृतिक न्यायको गम्भीर उल्लङ्घन बाहेक वैकल्पिक कानुनी उपचार नसिध्याई रिट नलाग्ने सिद्धान्त कडाइका साथ लागू गर्ने तथा न्यायाधिकरणमै डिजिटल सुनुवाइ र विज्ञता बढाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'वैकल्पिक उपचार समाप्तिको कडा पालना र न्यायाधिकरणको प्राविधिक क्षमता अभिवृद्धिले छरितो न्याय सुनिश्चित गर्दछ ।',
    },
    rubric: [
      ['Identified mid-proceeding Art. 144 writ delays undermining Revenue/DRT/FE tribunals.', 'बीचमै रिटबाट राजस्व/ऋण/रोजगार न्यायाधिकरण अड्किने समस्या पहिचान गरिएको ।'],
      ['Applied exhaustion-of-remedies doctrine alongside digital tribunal capacity upgrades.', 'वैकल्पिक उपचार समाप्ति सिद्धान्त र न्यायाधिकरण सुदृढीकरण सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2140',
    subject: 'Political-Administrative Ethics',
    marks: 5,
    sourceTitle: 'Good Governance Act 2064 & Conflict of Interest Standards',
    sourcePath: GG_PDF,
    en: {
      title: 'Code of Conduct & Conflict-of-Interest Rules for Political Appointees & Advisors',
      question:
        'While civil servants face strict Civil Service Act discipline, dozens of ministerial advisors, public-enterprise board chairs, and political appointees access confidential files without enforceable conflict-of-interest or post-exit rules. Propose an accountability code.',
      introduction:
        'Informal shadow power exercised by unaccountable ministerial advisors distorts procurement and regulatory neutrality without leaving formal paper trails.',
      sections: [
        [
          '1. Accountability Vacuum Around Political Appointees',
          'Consultants, secretariat advisors, and SOE political nominees frequently retain private business stakes, lobby civil servants informally on tenders, and escape asset-declaration or cooling-off scrutiny.',
        ],
        [
          '2. Enforceable Statutory Code & Cooling-Off Rules',
          'Require mandatory public Conflict-of-Interest and Asset Declarations under OPMCM/CIAA oversight prior to swearing-in, prohibit oral policy instructions from personal secretariats (*all instructions logged in writing via Secretary*), and enforce a 2-year post-exit cooling-off bar against lobbying or joining regulated private contractors.',
        ],
      ],
      conclusion:
        'Mandatory conflict disclosures, written instruction logging, and 2-year cooling-off bars bring shadow political advisors under democratic law.',
    },
    ne: {
      title: 'राजनीतिक नियुक्ति, सल्लाहकार र बोर्ड सदस्यहरूका लागि आचारसंहिता र स्वार्थ–द्वन्द्व नियमन',
      question:
        'निजामती कर्मचारीमा कडा अनुशासन लागू भए पनि मन्त्रीका निजी सल्लाहकार र संस्थानका राजनीतिक नियुक्त पदाधिकारीहरू बिनाजवाफदेहिता गोप्य फाइल र ठेक्कामा हाबी हुने समस्या छ । तिनलाई बाँध्ने कानुनी आचारसंहिता प्रस्तुत गर्नुहोस् ।',
      introduction:
        'औपचारिक उत्तरदायित्व नलिने तर प्रशासनिक निर्णयमा छाया हस्तक्षेप गर्ने राजनीतिक सल्लाहकार र नियुक्त पदाधिकारीलाई कानुनी दायरामा ल्याउनैपर्दछ ।',
      sections: [
        [
          '१. राजनीतिक नियुक्तिमा जवाफदेहिताको शून्यता',
          'निजी व्यवसाय कायम राखी नियामक बोर्ड वा मन्त्रालय सल्लाहकारमा बस्ने, मौखिक दबाब दिने र पद छोडेलगत्तै सोही क्षेत्रको ठेक्कामा काम गर्ने प्रवृत्ति देखिन्छ ।',
        ],
        [
          '२. बाध्यकारी स्वार्थ–द्वन्द्व घोषणा र कूलिङ–अफ नियम',
          'नियुक्तिपूर्व सम्पत्ति र स्वार्थ–द्वन्द्व सार्वजनिक घोषणा, सचिवमार्फत लिखित बाहेक सल्लाहकारको मौखिक आदेश अमान्य तथा पदमुक्त भएको २ वर्षसम्म सम्बन्धित निजी वा परामर्श कार्यमा प्रतिबन्ध (Cooling-off Period) लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'अनिवार्य स्वार्थ घोषणा, लिखित पत्राचार र २ वर्षे कूलिङ–अफ व्यवस्थाले छाया शक्तिमाथि सुशासन स्थापित गर्दछ ।',
    },
    rubric: [
      ['Exposed informal advisor interference and unregulated SOE political-board conflicts.', 'सल्लाहकारको मौखिक हस्तक्षेप र बोर्ड स्वार्थ–द्वन्द्व पहिचान गरिएको ।'],
      ['Proposed upfront asset/COI disclosure, written Secretary routing, and 2-year cooling-off.', 'स्वार्थ घोषणा, लिखित प्रणाली र २ वर्षे कूलिङ–अफ नियम सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2141',
    subject: 'Data Sovereignty & Privacy Governance',
    marks: 5,
    sourceTitle: 'Privacy Act 2075 & National Cyber Security Policy 2080',
    sourcePath: GG_PDF,
    en: {
      title: 'Sovereign Data Residency, GIDC Cloud Resilience & Citizen Data Governance',
      question:
        'As citizen biometrics, health records, and land registries go digital, several public agencies still host sensitive files on ad-hoc foreign commercial servers. Explain Data Sovereignty governance principles combining GIDC security with Privacy Act 2075 protections.',
      introduction:
        'Protecting citizen records from foreign jurisdiction exposure and ransomware outages is a core pillar of modern national sovereignty.',
      sections: [
        [
          '1. Risks of Fragmented Foreign Hosting & Single-Point Failures',
          'Hosting municipal or hospital databases on unvetted external clouds exposes Nepali biometric data outside domestic court warrants—while relying on one Kathmandu GIDC facility without geo-redundant disaster recovery risks nationwide blackouts.',
        ],
        [
          '2. Tiered Data Classification & Geo-Redundant Sovereign Cloud',
          'Classify state datasets into Public Open Data vs Restricted Citizen Biometrics/Defense; mandate domestic hosting inside Tier-3 certified Government Integrated Data Center (GIDC) + Hetauda/Butwal geo-redundant DR backups, encrypted at rest, with independent Privacy Commissioner oversight under Privacy Act 2075.',
        ],
      ],
      conclusion:
        'Domestic geo-redundant GIDC architecture paired with Privacy Act data-protection audits safeguards digital sovereignty and uptime.',
    },
    ne: {
      title: 'राष्ट्रिय डेटा सार्वभौमसत्ता (Data Sovereignty), GIDC क्लाउड र नागरिक डेटा सुरक्षा',
      question:
        'नागरिकको बायोमेट्रिक्स, स्वास्थ्य र जग्गा अभिलेख डिजिटल हुँदै जाँदा संवेदनशील सरकारी डेटा विदेशी अनधिकृत सर्भरमा राख्नुका जोखिम औँल्याउँदै GIDC सुदृढीकरण र वैयक्तिक गोपनीयता ऐन २०७५ अनुरूप डेटा सुशासन मोडल प्रस्तुत गर्नुहोस् ।',
      introduction:
        'नागरिकका गोप्य अभिलेखमाथि स्वदेशी कानुनी नियन्त्रण र विपद्–निरन्तरता सुनिश्चित गर्नु आधुनिक डिजिटल सार्वभौमसत्ताको आधार हो ।',
      sections: [
        [
          '१. विदेशी होस्टिङ र एकल–केन्द्र (Single-Point) जोखिम',
          'बाह्य कमर्सियल सर्भरमा राख्दा नेपाली कानुनको क्षेत्राधिकार गुम्ने तथा काठमाडौँको एउटै GIDC मा मात्र निर्भर रहँदा भूकम्प वा साइबर हमलामा देशैभर सेवा ठप्प हुने जोखिम रहन्छ ।',
        ],
        [
          '२. वर्गीकृत डेटा और भू–पुनरावृत्ति (Geo-Redundant) सुरक्षा',
          'सार्वजनिक खुला डेटा र संवेदनशील बायोमेट्रिक डेटा वर्गीकरण गरी स्वदेशी GIDC तथा हेटौँडा/बुटवलजस्ता वैकल्पिक विपद् पुनरावृत्ति (DR) केन्द्रमा इन्क्रिप्टेड राख्ने र गोपनीयता ऐन २०७५ अनुसार नियमित डेटा अडिट गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्वदेशी बहु–केन्द्र GIDC होस्टिङ र गोपनीयता ऐनको कडाइले नागरिक डेटा सुरक्षित र सेवा अबाध राख्दछन् ।',
    },
    rubric: [
      ['Identified foreign-jurisdiction exposure and single-site GIDC outage vulnerabilities.', 'विदेशी सर्भर क्षेत्राधिकार र एकल–केन्द्र GIDC जोखिम पहिचान गरिएको ।'],
      ['Proposed data classification, geo-redundant domestic DR sites, and Privacy Act audits.', 'डेटा वर्गीकरण, स्वदेशी विपद् पुनरावृत्ति केन्द्र र गोपनीयता अडिट सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2142',
    subject: 'Electoral Technology & Trust',
    marks: 5,
    sourceTitle: 'Election Commission Act 2073 & Electoral Reforms',
    sourcePath: CONST_PDF,
    en: {
      title: 'Electronic Voting Machines (EVMs) & Diaspora Remote Voting: Feasibility & Trust Thresholds',
      question:
        'Should Nepal transition from bulky paper ballots to Electronic Voting Machines (EVMs) or internet voting for millions of diaspora workers? Analyze technical, legal, and political-trust prerequisites before adoption.',
      introduction:
        'Voting technology succeeds not merely by counting faster—it succeeds only when losing candidates and skeptical voters unreservedly trust the tally.',
      sections: [
        [
          '1. Case for EVMs vs Internet Voting Vulnerabilities',
          'Standalone EVMs equipped with paper audit trails (VVPAT) eliminate invalid votes (often 3%–5% in PR ballots) and speed local counts; conversely, pure internet/smartphone voting suffers severe risks of secret-ballot coercion, malware tampering, and un-auditable black-box counts.',
        ],
        [
          '2. Prerequisite Trust Guardrails for Nepal',
          'Never skip Voter-Verified Paper Audit Trail (VVPAT) slips allowing manual cross-audits of random booths, publish machine source-code audits verified by multi-party technical observers, and serve diaspora workers first via supervised *embassy-based VVPAT-EVM or sealed postal ballots* before testing online voting.',
        ],
      ],
      conclusion:
        'Mandatory VVPAT paper verification and embassy/postal diaspora ballots build inclusive speed without gambling electoral trust on opaque internet voting.',
    },
    ne: {
      title: 'विद्युतीय मतदान यन्त्र (EVM) र प्रवासी अनलाइन मतदान: सम्भाव्यता र विश्वासका सर्त',
      question:
        'नेपालले परम्परागत मतपत्रको सट्टा EVM वा विदेशमा रहेका लाखौँ नेपालीका लागि अनलाइन मतदान अपनाउनु कत्तिको उपयुक्त छ ? प्राविधिक सुरक्षा र राजनीतिक विश्वासका पूर्वसर्तहरू विश्लेषण गर्नुहोस् ।',
      introduction:
        'मतदान प्रविधि छिटो नतिजा निकाल्ने मात्र होइन, पराजित पक्षले समेत निश्चिन्त भई परिणाम स्वीकार गर्ने पारदर्शितामा टिकेको हुन्छ ।',
      sections: [
        [
          '१. EVM को लाभ बनाम इन्टरनेट मतदानका जोखिम',
          'कागजी रसिद (VVPAT) सहितको अफलाइन EVM ले बदर मत (३%–५%) घटाई गणना छिटो बनाउँछ; तर इन्टरनेट/मोबाइल मतदानमा गोप्य मतदान भङ्ग हुने (दबाब), साइबर ह्याक र पुनः परीक्षण नहुने गम्भीर जोखिम रहन्छ ।',
        ],
        [
          '२. नेपालमा अपनाउनुअघिका अनिवार्य सर्त',
          'प्रत्येक EVM मा अनिवार्य कागजी प्रमाण (VVPAT) र नमुना बुथको म्यानुअल मिलान, सर्वदलीय विज्ञबाट स्रोत–कोड परीक्षण तथा प्रवासीका लागि पहिले नियोग/हुलाक मतपत्र वा दूतावासमै सुरक्षित VVPAT-EVM बाट सुरुवात गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'VVPAT प्रमाणित अफलाइन EVM र दूतावास–आधारित प्रवासी मतदानले चुनावी विश्वसनीयता नगुमाई आधुनिकता भित्र्याउँछ ।',
    },
    rubric: [
      ['Contrasted VVPAT-backed offline EVMs against high-risk internet voting.', 'VVPAT अफलाइन EVM र जोखिमपूर्ण इन्टरनेट मतदान छुट्याइएको ।'],
      ['Demanded VVPAT paper audit trails, multi-party source verification, and embassy diaspora pilots.', 'VVPAT रसिद, सर्वदलीय परीक्षण र दूतावास–आधारित प्रवासी मतदान सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2143',
    subject: 'Borderland & Inter-Local Governance',
    marks: 5,
    sourceTitle: 'Constitution Art. 56, LGOA 2074 & Foreign Policy Guidelines',
    sourcePath: FED_PDF,
    en: {
      title: 'Cross-Border Municipal Cooperation on Flood Early Warning, Markets & Transit',
      question:
        'Nepalese Terai and border municipalities share flood-prone rivers, seasonal agricultural markets, and cross-border commuters with neighboring Indian/Chinese districts—yet foreign affairs stay exclusively Federal (Schedule 5). How should Nepal structure lawful subnational cross-border coordination?',
      introduction:
        'Local floods on the Kamala or Koshi tributaries and daily border haat-bazaars demand rapid cross-border communication within clear national diplomatic boundaries.',
      sections: [
        [
          '1. Constitutional Boundary: Federal Diplomacy vs Local Pragmatism',
          'Schedule 5 reserves foreign policy and treaties exclusively to the Federation; municipalities cannot sign international agreements independently, yet rigid Singha Durbar bottlenecks delay real-time monsoon embankment or fire-tender cooperation.',
        ],
        [
          '2. Institutionalizing Federally Cleared Border Coordination Desks',
          'Empower Joint District/Municipal Border Coordination Committees led by CDOs with Mayor/Chair participation under standardized MoFA/MoHA protocols—enabling instant monsoon early-warning sharing, transboundary ambulance/fire passage, and synchronized border haat-bazaar sanitation without crossing diplomatic treaty competence.',
        ],
      ],
      conclusion:
        'MoFA-mandated operational border protocols let CDOs and mayors solve daily flood and transit problems while preserving unified foreign policy.',
    },
    ne: {
      title: 'सीमावर्ती स्थानीय तह सहकार्य: बाढी पूर्वसूचना, बजार र पारवहन समन्वयको वैधानिक ढाँचा',
      question:
        'परराष्ट्र मामिला अनुसूची ५ अन्तर्गत सङ्घको एकल अधिकार भए पनि तराई र हिमाली सीमावर्ती पालिकाले छिमेकी सहरसँग साझा बाढी, आगलागी र हाटबजार चुनौती भोग्दछन् । कूटनीतिक सीमाभित्र वैधानिक समन्वय कसरी गर्ने, लेख्नुहोस् ।',
      introduction:
        'सीमापारिका नदीमा आउने बाढी र दैनिक जनजीवनका समस्या समाधान गर्न सङ्घीय परराष्ट्र नीति नखलबलिने व्यावहारिक स्थानीय समन्वय संयन्त्र आवश्यक छ ।',
      sections: [
        [
          '१. संवैधानिक सिमाना: सङ्घीय कूटनीति बनाम स्थानीय आवश्यकता',
          'पालिका वा प्रदेशले आफैँ अन्तर्राष्ट्रिय सन्धि–सम्झौता गर्न नपाए पनि मनसुनको बाढी सूचना वा दमकल–एम्बुलेन्स सहकार्यका लागि काठमाडौँको अनुमति कुर्दा ढिलाइ हुने समस्या छ ।',
        ],
        [
          '२. सङ्घीय प्रोटोकलभित्र सीमावर्ती समन्वय डेस्क',
          'परराष्ट्र र गृह मन्त्रालयको पूर्व–निर्देशिकाअन्तर्गत प्रजिअ (CDO) को नेतृत्व र मेयर/अध्यक्षको सहभागितामा नियमित सीमावर्ती जिल्ला–पालिका समन्वय बैठक राखी बाढी पूर्वसूचना, दमकल–एम्बुलेन्स आवागमन र साझा बजार सरसफाइ सञ्चालन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सङ्घीय गृह–परराष्ट्र प्रोटोकलभित्रका सीमा समन्वय डेस्कले एकल परराष्ट्र नीति जोगाउँदै स्थानीय विपद् र सेवा सहकार्य छिटो बनाउँछन् ।',
    },
    rubric: [
      ['Respected Schedule 5 exclusive federal foreign-policy authority.', 'अनुसूची ५ को सङ्घीय परराष्ट्र एकल अधिकार सम्मान गरिएको ।'],
      ['Proposed MoFA/MoHA-cleared CDO-Mayor coordination protocols for floods/emergencies.', 'गृह–परराष्ट्र प्रोटोकलअन्तर्गत प्रजिअ–मेयर बाढी–आपात समन्वय सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2144',
    subject: 'Economic Diplomacy & Constitutional Law',
    marks: 5,
    sourceTitle: 'Constitution Art. 279 & Treaty Act 2047',
    sourcePath: CONST_PDF,
    en: {
      title: 'Constitutional & Parliamentary Scrutiny of Bilateral Investment & Tariff Treaties',
      question:
        'Analyze how Article 279 and the Treaty Act 2047 govern economic agreements—such as Bilateral Investment Treaties (BITs), Double Taxation Avoidance Agreements (DTAAs), and trade/power accords—ensuring executive negotiators protect Nepal’s sovereign regulatory space.',
      introduction:
        'Poorly drafted investment or trade treaties can expose Nepal to multi-million-dollar international ISDS arbitration claims when passing environmental or tax laws.',
      sections: [
        [
          '1. Constitutional & Statutory Classification (Art. 279 & Treaty Act)',
          'While peace, territorial, defense, and long-term natural-resource treaties require 2/3 or simple parliamentary ratification under Art. 279, routine commercial agreements often bypass Parliament under Treaty Act 2047 Sec. 4—creating gaps in scrutiny over hidden Investor-State Dispute Settlement (ISDS) liabilities.',
        ],
        [
          '2. Safeguarding Sovereign Regulatory Space in Economic Agreements',
          'Adopt a standardized *Model Nepal BIT* explicitly carving out non-discriminatory environmental, labor, and public-health regulations from ISDS expropriation claims, require mandatory pre-signing Parliamentary Finance/International Committee briefings, and publish cost-benefit impact memos before cabinet approval.',
        ],
      ],
      conclusion:
        'A protective Model BIT and pre-ratification parliamentary briefings attract clean FDI without trading away Nepal’s public-interest regulatory powers.',
    },
    ne: {
      title: 'आर्थिक, लगानी तथा व्यापार सन्धिहरूको संवैधानिक र संसदीय परीक्षण (धारा २७९)',
      question:
        'धारा २७९ र सन्धि ऐन २०४७ ले द्विपक्षीय लगानी सम्झौता (BIT), दोहोरो कर मुक्ति (DTAA) र ऊर्जा–व्यापार सम्झौतालाई कसरी नियमन गर्दछन् ? राज्यको नियामकीय सार्वभौमसत्ता जोगाउने मस्यौदा सुरक्षाहरू लेख्नुहोस् ।',
      introduction:
        'अस्पष्ट लगानी वा व्यापार सन्धिका कारण भोलि वातावरण वा करसम्बन्धी कानुन बनाउँदा नेपालले अन्तर्राष्ट्रिय मध्यस्थता (ISDS) मा ठुलो क्षतिपूर्ति तिर्नुपर्ने जोखिम रहन्छ ।',
      sections: [
        [
          '१. धारा २७९ र सन्धि ऐन २०४७ को वर्गीकरण',
          'शान्ति, सिमाना, सुरक्षा र दीर्घकालीन प्राकृतिक स्रोत बाहेकका कतिपय वाणिज्य सम्झौता सन्धि ऐन दफा ४ अन्तर्गत संसद्मा नपुग्दा लुकेका अन्तर्राष्ट्रिय मध्यस्थता (ISDS) जोखिमको गहन परीक्षण छुट्ने गर्दछ ।',
        ],
        [
          '२. नियामकीय अधिकार जोगाउने मस्यौदा र संसदीय जाँच',
          'वातावरण, श्रम र जनस्वास्थ्य संरक्षणसम्बन्धी गैर–विभेदकारी कानुनलाई ISDS दाबीबाट मुक्त राख्ने *नेपाल नमुना BIT* लागू गर्ने तथा हस्ताक्षरअघि संसदीय अर्थ/अन्तर्राष्ट्रिय समितिमा लागत–लाभ परीक्षण पेस गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सुरक्षित नमुना लगानी सन्धि र पूर्व–संसदीय परीक्षणले स्वच्छ वैदेशिक लगानी भित्र्याउँदै राज्यको नीतिगत स्वतन्त्रता जोगाउँछन् ।',
    },
    rubric: [
      ['Distinguished Art. 279 parliamentary ratification from Treaty Act Sec. 4 executive commercial agreements.', 'धारा २७९ र सन्धि ऐन दफा ४ बीचको संसदीय परीक्षण अन्तर स्पष्ट गरिएको ।'],
      ['Proposed protective Model BIT carving out environmental/health rules from ISDS + committee review.', 'ISDS अपवादसहितको नमुना BIT र पूर्व–संसदीय समिति जाँच सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2145',
    subject: 'Governance Diagnostics & Global Indices',
    marks: 5,
    sourceTitle: 'World Governance Indicators (WGI), CPI & Nepal Reform Agenda',
    sourcePath: GG_PDF,
    en: {
      title: 'Measuring Governance Quality: Interpreting WGI, CPI & Rule-of-Law Indices for Reform',
      question:
        'Explain how global indices—World Bank’s Worldwide Governance Indicators (WGI), Transparency International’s Corruption Perceptions Index (CPI), and WJP Rule of Law Index—diagnose Nepal’s governance deficits, and warn against superficial "index-gaming" reforms.',
      introduction:
        'Global governance indices offer useful diagnostic mirrors on corruption control, regulatory quality, and judicial speed—if used for real structural reform rather than PR cosmetic tweaks.',
      sections: [
        [
          '1. Six WGI Dimensions & Nepal’s Persistent Bottlenecks',
          'WGI tracks Voice & Accountability, Political Stability, Government Effectiveness, Regulatory Quality, Rule of Law, and Control of Corruption; while Nepal scores relatively decently on electoral voice, weak *Government Effectiveness*, *Regulatory Predictability*, and low *CPI* (~34–35/100) drag investor and citizen confidence.',
        ],
        [
          '2. Beyond Index-Gaming Toward Substantive Outcomes',
          'Passing shiny unenforced laws solely to jump ranks fails; pair national administrative dashboards tracking real household grievances—average passport/Malpot service time, Beruju recovery %, and court disposal rates—alongside WGI/CPI audits to deliver felt governance change.',
        ],
      ],
      conclusion:
        'Using WGI/CPI diagnostics alongside grounded domestic service-time metrics drives substantive institutional improvement over cosmetic checklists.',
    },
    ne: {
      title: 'सुशासन मापन सूचक (WGI, CPI र विधिको शासन सूचकाङ्क) को नेपाल सन्दर्भमा विश्लेषण',
      question:
        'विश्व बैङ्कको WGI, ट्रान्सपरेन्सी इन्टरनेसनलको भ्रष्टाचार अवधारणा सूचकाङ्क (CPI) र विधिको शासन सूचकाङ्कले नेपालको सुशासनका कमजोरी कसरी औँल्याउँछन् ? देखावटी सूचकाङ्क सुधारभन्दा वास्तविक सुधार कसरी गर्ने, स्पष्ट पार्नुहोस् ।',
      introduction:
        'अन्तर्राष्ट्रिय सुशासन सूचकाङ्कहरूले नीतिगत र संस्थागत कमजोरीको ऐना देखाउँछन् तर तिनको उद्देश्य कागजी सुधार नभई नागरिक अनुभव बदल्नु हुनुपर्दछ ।',
      sections: [
        [
          '१. WGI का ६ आयाम र नेपालको अवस्था',
          'अभिव्यक्ति–उत्तरदायित्व र राजनीतिक स्थायित्वका सूचकसँगै सरकारी प्रभावकारिता, नियामकीय गुणस्तर, विधिको शासन र भ्रष्टाचार नियन्त्रण (CPI ~३४–३५/१००) मा नेपाल कमजोर देखिएको छ ।',
        ],
        [
          '२. सूचक–खेल (Index-Gaming) बाट वास्तविक सेवा सुधारतर्फ',
          'केवल अङ्क बढाउन कागजी कानुन थुपार्नुको साटो मालपोत–राहदानी सेवाको वास्तविक समय, बेरुजु असुली र अदालतको मुद्दा फर्स्योट दर नाप्ने आन्तरिक ड्यासबोर्ड जोडी ठोस सुधार गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'बाह्य सूचकाङ्कसँगै नागरिकले भोग्ने वास्तविक सेवा–समय र दण्डहीनता अन्त्यका आन्तरिक सूचक मिलाउँदा मात्र दिगो सुशासन आउँछ ।',
    },
    rubric: [
      ['Listed WGI dimensions and highlighted Nepal’s weak Effectiveness/Regulatory/CPI scores.', 'WGI का आयाम र नेपालको सरकारी प्रभावकारिता/CPI कमजोरी औँल्याइएको ।'],
      ['Warned against cosmetic index-gaming and paired metrics with real domestic SLA/Beruju tracking.', 'देखावटी सुधार आलोचना गरी आन्तरिक सेवा–समय र बेरुजु सूचक सुझाइएको ।'],
    ],
  }),
];
