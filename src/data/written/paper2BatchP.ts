import { p2Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';
const FED_PDF = '/materials/nepal-parichaya-federal-structure.pdf';
const GG_PDF = '/materials/good-governance-act-2064.pdf';
const CS_PDF = '/materials/civil-service-act-2049.pdf';
const FIN_PDF = '/materials/public-procurement-fiscal-act.pdf';
const LGOA_PDF = '/materials/local-government-operation-act-2074.pdf';
const SO_PDF = '/materials/psc-section-officer-syllabus.pdf';
const CULT_PDF = '/materials/nepal-parichaya-culture-heritage.pdf';
const CORR_PDF = '/materials/corruption-prevention-act-2059.pdf';

export const PAPER_2_BATCH_P_QUESTIONS: WrittenQuestion[] = [
  p2Q({
    id: 'PSC-WR-2506',
    subject: 'Comparative Governance & Global Lessons',
    marks: 10,
    sourceTitle: 'Comparative Electoral Design — Nepal Parallel Mixed vs Germany MMP System',
    sourcePath: CONST_PDF,
    en: {
      title: 'Comparing Nepal’s Parallel Mixed Electoral System With Germany’s Personalized MMP Model',
      question:
        'Nepal blends 165 First-Past-The-Post (FPTP) seats with 110 Proportional Representation (PR) seats in a *parallel* system—producing permanent hung coalitions alongside elite PR list capture. Contrast this with Germany’s Mixed-Member Proportional (MMP) system.',
      introduction:
        'Electoral architecture shapes both coalition stability and how faithfully Parliament mirrors diverse citizen votes.',
      sections: [
        [
          '1. Structural Difference: Parallel vs Compensatory MMP',
          'Under **Nepal’s Parallel Mixed** system, PR seats are allocated separately without compensating FPTP winners’ over-representation, while closed party lists allow party bosses to pack PR seats with spouses and donors.',
          'Under **Germany’s Compensatory MMP**, overall seat shares match the national PR vote share accurately—preventing artificial seat distortions while maintaining a strict 5% threshold.',
        ],
        [
          '2. Targeted Reforms for Nepal',
          'Keep inclusive PR diversity while adopting **Open-List or Primary-Vetted PR Slates** so voters—not three party chairmen—rank inclusive nominees.',
          'Explore **two-round runoffs** or modest threshold tuning carefully without erasing genuine marginalized indigenous/Madhesi voices.',
        ],
      ],
      conclusion:
        'Opening PR candidate lists to democratic primaries cures insider nepotism without sacrificing Nepal’s historic constitutional diversity.',
    },
    ne: {
      title: 'नेपालको समानान्तर मिश्रित निर्वाचन प्रणाली र जर्मनीको क्षतिपूर्तियुक्त MMP प्रणालीको तुलना',
      question:
        'नेपालको १६५ प्रत्यक्ष र ११० समानुपातिकको समानान्तर मिश्रित प्रणालीमा समानुपातिक सूचीमा नेताको एकलौटी कब्जा र सधैँ त्रिशङ्कु संसद् देखिएको छ । जर्मनीको MMP प्रणालीसँग तुलनात्मक सुधार लेख्नुहोस् ।',
      introduction:
        'निर्वाचन प्रणालीको ढाँचाले संसद्को समावेशिता मात्र होइन, सरकारको स्थायित्व र दलभित्रको आन्तरिक लोकतन्त्रसमेत निर्धारण गर्दछ ।',
      sections: [
        [
          '१. समानान्तर र क्षतिपूर्तियुक्त MMP को भेद',
          '**नेपालको समानान्तर प्रणाली** मा प्रत्यक्ष र समानुपातिक मत अलग गणना हुन्छ तर बन्द सूचीले गर्दा शीर्ष नेताका नातेदार र दाता समानुपातिकमा छानिने विकृति बढेको छ ।',
          '**जर्मनीको MMP प्रणाली** मा समानुपातिक मतले समग्र संसदीय सिट अनुपात सन्तुलन गर्छ र ५% थ्रेसहोल्डले अस्थिर साना विभाजन रोक्छ ।',
        ],
        [
          '२. नेपालका लागि व्यावहारिक सुधार',
          'समानुपातिक समावेशी कोटा जोगाउँदै बन्द सूचीको सट्टा **खुला–सूची (Open-List) वा दलभित्र प्राथमिक मतदान (Primary Vote)** बाट क्रम निर्धारण गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'खुला–सूची र आन्तरिक प्राथमिक मतदानले समानुपातिक प्रणालीलाई नेताको खल्तीबाट निकाली वास्तविक सीमान्तकृत मतदाताको हातमा फर्काउँछ ।',
    },
    rubric: [
      ['Distinguished Nepal’s uncompensated parallel mix from Germany’s compensatory MMP.', 'नेपालको समानान्तर र जर्मनीको क्षतिपूर्तियुक्त MMP भेद देखाइएको ।'],
      ['Recommended open-list / primary-vetted PR slates while guarding inclusion.', 'समावेशिता जोगाउँदै खुला–सूची वा प्राथमिक मतदान सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2507',
    subject: 'Comparative Governance & Global Lessons',
    marks: 5,
    sourceTitle: 'Comparative Executives — Swiss Collegial Federal Council & Referenda',
    sourcePath: SO_PDF,
    en: {
      title: 'Drawing Pragmatic Lessons From Swiss Consensus Federalism for Nepal',
      question:
        'Like Nepal, Switzerland is a mountainous, multilingual federation balancing cantonal diversity—yet achieves extraordinary stability via a 7-member collegial Federal Council. Which Swiss mechanisms fit Nepal realistically, and which do not?',
      introduction:
        'Institutional borrowing succeeds when adapted to local civic sociology rather than copied mechanically.',
      sections: [
        [
          '1. Valuable Lessons for Nepal',
          '**Collegial Broad-Consensus Governance** on core constitutional/foreign treaties, **strong local communal tax autonomy**, and **advisory local municipal referenda** (*e.g., landfill/mega-dam consent*) strengthen civic legitimacy.',
        ],
        [
          '2. Non-Transferable Limits',
          'Replacing Nepal’s Westminster executive overnight with rotating powerless Swiss presidents could paralyze decisive emergency budgets in a developing state needing rapid infrastructure.',
        ],
      ],
      conclusion:
        'Importing local fiscal autonomy and municipal referenda—without wholesale executive dismantling—enriches Nepali federalism organically.',
    },
    ne: {
      title: 'स्विट्जरल्यान्डको बहुदलीय सहमति र जनमतसङ्ग्रह प्रणालीबाट नेपालका लागि पाठ',
      question:
        'हिमाली र बहुभाषिक विविधता बोकेको स्विट्जरल्यान्डको सात–सदस्यीय सामुहिक कार्यपालिका र प्रत्यक्ष लोकतन्त्रबाट नेपालले के सिक्न सक्छ र के अनुकरण गर्नु हुँदैन ? लेख्नुहोस् ।',
      introduction:
        'अन्तर्राष्ट्रिय संवैधानिक अभ्यासको अन्धानुकरण होइन, नेपालको विकास आवश्यकता र सामाजिक बनावट सुहाउँदो चयनात्मक सिकाइ उपयोगी हुन्छ ।',
      sections: [
        [
          '१. नेपालका लागि उपयोगी पक्ष',
          'परराष्ट्र र दीर्घकालीन नीतिमा **सर्वदलीय सहमति संस्कार**, **स्थानीय कर स्वायत्तता** र ठूला स्थानीय विवाद (जस्तै ल्यान्डफिल) मा **स्थानीय सल्लाहकार जनमतसङ्ग्रह** अपनाउन सकिन्छ ।',
        ],
        [
          '२. अनुकरण गर्न नहुने सीमा',
          'विकासोन्मुख पूर्वाधार गति चाहिने नेपालमा कमजोर रोटेशन कार्यपालिका हुबहु सार्दा निर्णायक बजेट र विपद् नेतृत्व सुस्त हुने जोखिम रहन्छ ।',
        ],
      ],
      conclusion:
        'स्थानीय वित्तीय स्वायत्तता र सामुदायिक जनमतसङ्ग्रह जस्ता उपयुक्त अङ्ग मात्र अँगाल्दा नेपाली सङ्घीयता परिपक्व बन्दछ ।',
    },
    rubric: [
      ['Identified Swiss local tax autonomy and municipal referenda as transferable.', 'स्थानीय कर स्वायत्तता र सल्लाहकार जनमतसङ्ग्रह उपयोगी देखाइएको ।'],
      ['Explained why rotating collegial executive slows developing-state decisions.', 'कमजोर सामुहिक कार्यपालिकाको विकास–गति सीमा स्पष्ट पारिएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2508',
    subject: 'Comparative Governance & Global Lessons',
    marks: 10,
    sourceTitle: 'Comparative Civil Service — India IAS vs Nepal Federal–Provincial Cadre Debates',
    sourcePath: FED_PDF,
    en: {
      title: 'India’s All-India Services (IAS/IPS) vs Separate Federal–Provincial Cadres in Nepal',
      question:
        'Debates around Nepal’s stalled Federal Civil Service Act center on whether Provincial Secretaries and Municipal Chief Administrative Officers (CAOs) should remain federally deputed (*like India’s IAS*) or belong purely to provincial cadres. Compare the models.',
      introduction:
        'Balancing subnational political autonomy against national administrative cohesion sits at the heart of federal civil-service design.',
      sections: [
        [
          '1. India’s Unified IAS Bridge vs Pure Devolution',
          '**Unified Deputation (IAS style)**: Builds national policy literacy, shields CAOs from local mayor cronyism, and bridges inter-governmental trust—yet fosters "central boss" arrogance and short rapid transfers.',
          '**Pure Provincial Recruitment (Art. 244 style)**: Deepens local language familiarity and loyalty to elected mayors—yet risks parochial capture and uneven rural quality.',
        ],
        [
          '2. Time-Bound Hybrid Transition for Nepal',
          'Move systematically from federal deputation toward **Provincial Service Cadres within a statutory 5–7 year roadmap**, while maintaining a **Shared Senior Executive Pool** enabling cross-province merit mobility and national uniform HR standards.',
        ],
      ],
      conclusion:
        'A phased transition toward provincial recruitment anchored in shared national exam and mobility standards unites local ownership with nationwide excellence.',
    },
    ne: {
      title: 'भारतको अखिल भारतीय सेवा (IAS) बनाम नेपालको सङ्घ–प्रदेश निजामती जनशक्ति मोडल',
      question:
        'प्रदेश सचिव र स्थानीय तहका प्रमुख प्रशासकीय अधिकृत (CAO) भारतको IAS मोडल जस्तो सङ्घबाट खटाउने कि पूर्णतः प्रदेश मातहत राख्ने ? तुलनात्मक विश्लेषण गरी सन्तुलित बाटो सुझाउनुहोस् ।',
      introduction:
        'सङ्घीय निजामती ऐनको मूल गाँठो नै स्थानीय–प्रदेश स्वायत्तता र राष्ट्रिय प्रशासनिक एकरूपताबीच सन्तुलन मिलाउनु हो ।',
      sections: [
        [
          '१. एकीकृत खटाइ र पूर्ण प्रादेशिक सेवाको तुलना',
          '**IAS शैलीको सङ्घीय खटाइ** ले राष्ट्रिय समन्वय र स्थानीय दबाबबाट सुरक्षा दिन्छ तर केन्द्रीकृत मानसिकता र छिटो सरुवाको दोष बोक्छ ।',
          '**पूर्ण प्रादेशिक भर्ती** ले स्थानीय भाषा र अपनत्व बढाउँछ तर दलीय घेराबन्दी र असमान गुणस्तरको जोखिम रहन्छ ।',
        ],
        [
          '२. नेपालका लागि चरणबद्ध हाइब्रिड मार्ग',
          '५–७ वर्षको स्पष्ट सङ्क्रमण तालिकामा क्रमशः **प्रदेश निजामती नेतृत्व विकास** गर्दै उच्च श्रेणीमा **साझा राष्ट्रिय कार्यकारी पुल (Executive Pool)** बाट अन्तर–प्रदेश प्रतिस्पर्धा खुला राखिनुपर्छ ।',
        ],
      ],
      conclusion:
        'चरणबद्ध प्रादेशिक हस्तान्तरण र साझा राष्ट्रिय मानकको संयोजनले स्थानीय अपनत्व र उच्च व्यावसायिक स्तर दुवै जोगाउँछ ।',
    },
    rubric: [
      ['Weighed IAS-style national cohesion/protection vs provincial linguistic loyalty.', 'IAS मोडल र प्रादेशिक सेवा दुवैका सबल–दुर्बल पक्ष सन्तुलित देखाइएको ।'],
      ['Proposed 5-7 yr phased devolution paired with shared national executive mobility.', 'चरणबद्ध हस्तान्तरण र साझा कार्यकारी पुल सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2509',
    subject: 'Comparative Governance & Global Lessons',
    marks: 5,
    sourceTitle: 'Bhutan GNH Policy Screening Tool — Holistic Policy Evaluation',
    sourcePath: SO_PDF,
    en: {
      title: 'Adapting Bhutan’s GNH Policy Screening Tool to Audit Nepali Infrastructure & Taxes',
      question:
        'Bhutan evaluates major government bills through a multi-dimensional Gross National Happiness (GNH) Policy Screening Tool covering ecological resilience, community vitality, and cultural dignity alongside GDP. How can Nepal adapt a similar tool?',
      introduction:
        'GDP-only cost-benefit appraisals approve highways that destroy community water springs and displace indigenous heritage invisibly.',
      sections: [
        [
          '1. What Pure Financial IRR Misses',
          'Conventional ministry project scoring ignores mental stress, heritage erosion, and rural social-capital breakdown.',
        ],
        [
          '2. Nepal "Prosperity & Well-Being" Policy Screen',
          'Add a mandatory **Four-Check NPC Well-Being Filter** inside Project Bank appraisals testing: (a) Ecological watershed security; (b) Local livelihood/migration impact; (c) Heritage/language preservation; and (d) Gender/marginalized burden.',
        ],
      ],
      conclusion:
        'Embedding well-being metrics alongside rupee returns ensures development enriches Nepali communities rather than hollowing out rural life.',
    },
    ne: {
      title: 'भुटानको GNH नीति स्क्रिनिङ उपकरणबाट नेपालको विकास मूल्याङ्कनमा सिकाइ',
      question:
        'आर्थिक प्रतिफल मात्र होइन पारिस्थितिक सन्तुलन, सामुदायिक जीवन्तता र सांस्कृतिक सम्मान नाप्ने भुटानको ‘कुल राष्ट्रिय खुसी (GNH)’ नीति परीक्षण प्रणाली नेपालमा कसरी अनुकूलित गर्न सकिन्छ ? लेख्नुहोस् ।',
      introduction:
        'केवल आर्थिक लाभ–लागत मात्र हेर्ने योजना छनोटले पहाडी पानीको मुहान सुक्ने र सामाजिक बस्ती विघटन हुने क्षति छुटाउने गर्दछ ।',
      sections: [
        [
          '१. शुद्ध वित्तीय मापनको कमी',
          'परम्परागत मूल्याङ्कनले सामाजिक पुँजी, मानसिक स्वास्थ्य र स्थानीय सांस्कृतिक सम्पदामा पर्ने दीर्घकालीन क्षति गन्दैन ।',
        ],
        [
          '२. नेपाल ‘समृद्धि र कल्याण’ नीति जाँच',
          'राष्ट्रिय योजना आयोगको प्रोजेक्ट बैंकमा वित्तीय प्रतिफलसँगै **जलाधार सुरक्षा, स्थानीय बसाइँसराइ प्रभाव, सांस्कृतिक संरक्षण र लैङ्गिक–सीमान्तकृत बोझ** जाँच्ने चार–बुँदे कल्याणकारी परीक्षण जोडिनुपर्छ ।',
        ],
      ],
      conclusion:
        'आर्थिक नाफासँगै मानव कल्याण र प्रकृति परीक्षण जोड्दा नेपालको ‘समृद्ध नेपाल, सुखी नेपाली’ लक्ष्य वास्तविक जीवनमा प्रतिबिम्बित हुन्छ ।',
    },
    rubric: [
      ['Identified ecological, cultural, and social-capital gaps in pure GDP appraisals.', 'शुद्ध वित्तीय मूल्याङ्कनले सामाजिक–सांस्कृतिक क्षति छुटाउने देखाइएको ।'],
      ['Recommended 4-check well-being screening inside NPC Project Bank vetting.', 'NPC प्रोजेक्ट बैंकमा ४–बुँदे कल्याण परीक्षण सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2510',
    subject: 'Comparative Governance & Global Lessons',
    marks: 10,
    sourceTitle: 'Singapore Civil Service Meritocracy & Competitive Pay vs Low-Pay Traps',
    sourcePath: CS_PDF,
    en: {
      title: 'Comparing Singapore’s Competitive-Pay Clean Bureaucracy With Nepal’s Low-Pay/Informal-Perk Trap',
      question:
        'Nepal pays top civil servants roughly one-tenth of equivalent corporate executive salaries while offering opaque fuel coupons, travel allowances, and post-retirement board seats—inviting integrity risk. Draw pragmatic reforms from Singapore’s meritocratic pay philosophy.',
      introduction:
        'Underpaying senior procurement and tax decision-makers handling billion-rupee files while subsidizing hidden perks breeds moral hypocrisy.',
      sections: [
        [
          '1. Hidden Pathology of Low Base Pay + Opaque Perks',
          'Artificially low statutory pay scales force honest mid-career officers to struggle over children’s tuition while chasing foreign *TADA* workshops, vehicle fuel quotas, or lucrative tax-office postings.',
        ],
        [
          '2. Transparent Total-Compensation Reform for Nepal',
          'Nepal lacks Singapore’s GDP per capita—yet can **monetize all hidden perks (fuel, phone, redundant foreign junkets, meeting *Bhattas*)** transparently into higher taxable base salaries.',
          'Tie competitive pay adjustments strictly to **shrinking overall headcount via digital automation** (*smaller, better-paid civil service*) and zero-tolerance **CPIB-grade asset-confiscation enforcement**.',
        ],
      ],
      conclusion:
        'Cutting redundant clerical bloat and converting hidden perks into clean livable base pay removes poverty-excuses for petty corruption.',
    },
    ne: {
      title: 'सिंगापुरको प्रतिस्पर्धी तलब–मेरिट मोडल र नेपालको न्यून आधार तलब–अदृश्य भत्ता पासो',
      question:
        'अर्बौँका खरिद र कर फाइल हेर्ने नेपाली निजामती अधिकृतलाई न्यून आधारभूत तलब तर इन्धन, भ्रमण र बैठक भत्तामा अल्झाउने प्रणाली र सिंगापुरको स्वच्छ मेरिट तलब प्रणालीबीच तुलनात्मक सुधार लेख्नुहोस् ।',
      introduction:
        'आधारभूत तलबले मर्यादित जीवन नधानिने तर लुकेका सुविधा र विदेश भ्रमणको पछि लाग्नुपर्ने प्रणालीले इमानदारीमाथि निरन्तर दबाब सिर्जना गर्दछ ।',
      sections: [
        [
          '१. न्यून तलब र भत्ता संस्कृतिको दोष',
          'सन्तानको शिक्षा र घरखर्च नधानिँदा योग्य अधिकारी विदेश पलायन हुने वा भत्ता–सुविधा हुने भन्सार–कर अड्डामा सरुवा माग्न बाध्य हुने विकृति छ ।',
        ],
        [
          '२. सिंगापुरबाट व्यावहारिक नेपाली रूपान्तरण',
          'नेपालको आर्थिक क्षमताभित्रै रहेर **इन्धन, बैठक भत्ता र अनावश्यक विदेश भ्रमण जस्ता लुकेका खर्च काटेर स्पष्ट करयोग्य आधार तलब** मा गाभिनुपर्छ ।',
          'ई–गभर्नेन्सबाट **अतिरिक्त तल्लो दरबन्दी घटाई सानो, उच्च–पारिश्रमिक र पूर्ण इमानदार प्रशासन** तथा शून्य–सहनशील दण्ड लागू गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'अनावश्यक दरबन्दी र लुकेका भत्ता कटौती गरी मर्यादित आधार तलब दिँदा दक्ष जनशक्ति टिक्ने र भ्रष्टाचार घट्ने दोहोरो लाभ मिल्दछ ।',
    },
    rubric: [
      ['Exposed moral hazard of low statutory pay masked by opaque fuel/TADA/meeting perks.', 'न्यून आधार तलब र लुकेका भत्ता–सुविधाको जोखिम देखाइएको ।'],
      ['Proposed monetizing perks into livable pay funded via digital headcount trimming.', 'भत्तालाई आधार तलबमा गाभ्ने र डिजिटल दरबन्दी कटौती सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2511',
    subject: 'Comparative Governance & Global Lessons',
    marks: 5,
    sourceTitle: 'Rwanda’s *Imihigo* Municipal Performance Contracts — Lessons for Nepal',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Adapting Rwanda’s Publicly Tracked *Imihigo* Mayoral Contracts to Nepal’s 753 Palikas',
      question:
        'Rwanda transformed post-conflict local service delivery by having mayors sign public *Imihigo* annual outcome pledges audited transparently before citizens and Parliament. How could Nepal adapt *Imihigo* without violating local federalism?',
      introduction:
        'Rwanda’s *Imihigo* blends traditional cultural honor pledges with crisp public performance scorecards.',
      sections: [
        [
          '1. Constitutional Federalism Distinction',
          'Unlike unitary Rwanda, Nepalese Mayors answer downward to local voters and *Sabhas*—so Kathmandu cannot *dismiss* them for missed targets.',
        ],
        [
          '2. Voluntary Civic *Sankalpa-Patra* Adaptation',
          'Have Mayors and Ward Chairs sign public **Annual Civic *Sankalpa-Patra* Pledges** covering 10 measurable local indicators (immunization, Grade-3 reading, road maintenance, clean audits), scored transparently by citizens and linked to NNRFC bonus grants.',
        ],
      ],
      conclusion:
        'Publicly audited local *Sankalpa* scorecards boost democratic accountability while respecting municipal autonomy.',
    },
    ne: {
      title: 'रुवान्डाको ‘इमिहिगो’ (Imihigo) स्थानीय कार्यसम्पादन करारबाट नेपालका ७५३ पालिकालाई पाठ',
      question:
        'स्थानीय मेयरहरूले नागरिकसामु सार्वजनिक लक्ष्य प्रतिज्ञा गर्ने रुवान्डाको ‘इमिहिगो’ प्रणालीलाई नेपालको सङ्घीय स्वायत्तता नखलबल्याई ७५३ पालिकामा कसरी अपनाउन सकिन्छ ? लेख्नुहोस् ।',
      introduction:
        'सार्वजनिक प्रतिबद्धता र वस्तुनिष्ठ नतिजा प्रकाशनले स्थानीय जनप्रतिनिधिमा काम देखाउने स्वस्थ प्रतिस्पर्धा सिर्जना गर्दछ ।',
      sections: [
        [
          '१. एकात्मक र सङ्घीय सन्दर्भको सीमा',
          'रुवान्डामा जस्तो केन्द्रले मेयर हटाउन नसक्ने भएकाले नेपालमा यो माथिल्लो दण्ड होइन, स्थानीय मतदाता र अनुदान प्रोत्साहनसँग जोडिनुपर्दछ ।',
        ],
        [
          '२. ‘स्थानीय नागरिक सङ्कल्प–पत्र’ मोडल',
          'हरेक मेयर र वडाध्यक्षले वर्षको सुरुमा खोप, कक्षा ३ सिकाइ, सडक मर्मत र शून्य बेरुजु जस्ता **१० मापनयोग्य ‘नागरिक सङ्कल्प–पत्र’** सार्वजनिक गरी वर्षान्तमा नागरिक–परीक्षित स्कोरकार्ड र वित्त आयोग प्रोत्साहन अनुदान पाउने व्यवस्था गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'सार्वजनिक सङ्कल्प–पत्र र नागरिक स्कोरकार्डले स्थानीय स्वायत्तताभित्रै नतिजामुखी प्रतिस्पर्धा जागृत गराउँछ ।',
    },
    rubric: [
      ['Respected federal mayor accountability vs unitary Rwanda central dismissal.', 'एकात्मक रुवान्डा र नेपालको सङ्घीय मेयर स्वायत्तताको भेद देखाइएको ।'],
      ['Proposed voluntary civic Sankalpa-Patra scorecards tied to NNRFC bonuses.', 'सार्वजनिक सङ्कल्प–पत्र र अनुदान प्रोत्साहन सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2512',
    subject: 'Comparative Governance & Global Lessons',
    marks: 10,
    sourceTitle: 'Constitutional Amendment Process (Art. 274) — Participatory Legitimacy',
    sourcePath: CONST_PDF,
    en: {
      title: 'Designing Inclusive, Transparent Constitutional Amendments Under Article 274',
      question:
        'Calls to amend Nepal’s 2072 Constitution—on electoral systems, provincial viability, or secular/judicial clauses—frequently spark fears of secret big-party deals. Outline constitutional and deliberative safeguards for legitimate Article 274 reform.',
      introduction:
        'Constitutions endure as living compacts when reforms emerge through open public deliberation rather than midnight partisan bargains.',
      sections: [
        [
          '1. Article 274 Rigid & Federal Safeguards',
          'Any amendment altering provincial boundaries or Schedule 6 powers requires **majority consent across a majority of Provincial Assemblies** alongside two-thirds majorities in both Federal Houses—barring amendments touching sovereignty, territorial integrity, or popular sovereignty.',
        ],
        [
          '2. Pre-Amendment Participatory Protocol',
          'Mandate an **Independent Eminent Constitutional Review Panel** publishing an evidence audit of 10-year implementation gaps first.',
          'Hold **60-Day Public & Marginalized-Caucus Deliberations** across all seven provinces prior to two-thirds floor voting.',
          'Keep core **Basic Structure Pillars** (federal republic, inclusion, human rights, judicial review) explicitly shielded.',
        ],
      ],
      conclusion:
        'Evidence audits, open 60-day provincial consultations, and Basic Structure guardrails ensure amendments deepen constitutional legitimacy rather than reopening conflict.',
    },
    ne: {
      title: 'संविधान संशोधन प्रक्रिया (धारा २७४): गोप्य दलीय सौदाबाजीको साटो सहभागितामूलक वैधानिकता',
      question:
        'निर्वाचन प्रणाली वा प्रदेश संरचनाबारे संविधान संशोधनको बहस चल्दा बन्द कोठाको दलीय सम्झौता हुने आशङ्का हटाइ धारा २७४ अन्तर्गत पारदर्शी र स्वीकार्य संशोधन प्रक्रिया कसरी अपनाउने ? लेख्नुहोस् ।',
      introduction:
        'संविधान जीवन्त दस्तावेज हो तर यसको संशोधन दलीय स्वार्थको रात्रि–सौदाबाजीबाट होइन, व्यापक नागरिक संवादबाट मात्र दिगो र वैध बन्दछ ।',
      sections: [
        [
          '१. धारा २७४ का संवैधानिक रक्षा कवच',
          'सार्वभौमसत्ता, भौगोलिक अखण्डता र जनतामा निहित सार्वभौम सत्तामा प्रतिकूल संशोधन गर्न नपाइने तथा प्रदेश सिमाना/अधिकारमा बहुसङ्ख्यक प्रदेश सभाको सहमति अनिवार्य गरिएको छ ।',
        ],
        [
          '२. संशोधनपूर्व पारदर्शी कार्यविधि',
          'पहिले विज्ञ **संविधान कार्यान्वयन समीक्षा आयोग** बाट १० वर्षको तथ्यगत मूल्याङ्कन सार्वजनिक गरिनुपर्छ ।',
          'विधेयक संसद्मा मतदानअघि सातै प्रदेशमा **६० दिने खुला नागरिक तथा सीमान्तकृत परामर्श** चलाउँदै गणतन्त्र, सङ्घीयता, समावेशिता र न्यायिक स्वतन्त्रता जस्ता आधारभूत संरचना सुरक्षित राखिनुपर्छ ।',
        ],
      ],
      conclusion:
        'तथ्यगत समीक्षा र ६० दिने खुला प्रादेशिक परामर्शले संविधान संशोधनलाई विवाद होइन राष्ट्रिय सहमतिको नयाँ कडी बनाउँछ ।',
    },
    rubric: [
      ['Cited Art. 274 unamendable cores and Provincial Assembly consent locks.', 'धारा २७४ का असंशोधनीय सीमा र प्रदेश सहमति प्रक्रिया देखाइएको ।'],
      ['Proposed 10-yr evidence audit, 60-day public hearings, and Basic Structure protection.', '१० वर्षे समीक्षा, ६० दिने परामर्श र आधारभूत संरचना रक्षा सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2513',
    subject: 'Comparative Governance & Global Lessons',
    marks: 5,
    sourceTitle: 'Out-of-Country (*Pravasi*) Voting Implementation — Supreme Court Directive',
    sourcePath: CONST_PDF,
    en: {
      title: 'Implementing Out-of-Country Voting for Four Million Nepali Migrants Safely',
      question:
        'In 2018 (*Prem Chandra Rai*), Nepal’s Supreme Court ordered arrangements allowing Nepali migrant workers abroad to vote. Analyze the logistical, diplomatic, and cybersecurity hurdles to delivering diaspora voting cleanly.',
      introduction:
        'Over 15% of Nepal’s electorate powers the nation’s foreign exchange from abroad yet remains disenfranchised every election cycle.',
      sections: [
        [
          '1. Operational Hurdles',
          'Host countries (*especially strict GCC monarchies*) restrict outdoor campaign rallies; remote embassy travel costs workers daily wages; and unverified online internet voting invites hacking distrust.',
        ],
        [
          '2. Phased Embassy-Booth & Postal-PR Rollout',
          'Begin cleanly with **PR-Ballot Voting** via expanded **Embassy + Labor-Camp Mobile Paper/Audit-Trail Booths** linked to NID voter rolls, excluding risky un-auditable smartphone voting until end-to-end cryptographic verifiability matures.',
        ],
      ],
      conclusion:
        'Phased labor-camp paper-audit booths for PR ballots fulfill the Supreme Court’s suffrage directive without compromising electoral integrity.',
    },
    ne: {
      title: 'वैदेशिक रोजगारीमा रहेका ४० लाख नेपालीको मताधिकार कार्यान्वयन चुनौती र चरणबद्ध समाधान',
      question:
        'सर्वोच्च अदालतको निर्देशनात्मक आदेशबमोजिम विदेशमा रहेका नेपाली नागरिकलाई मतदान अधिकार दिन देखिएका कूटनीतिक, प्राविधिक र गोपनीयताका चुनौती तथा चरणबद्ध समाधान लेख्नुहोस् ।',
      introduction:
        'देशको अर्थतन्त्र धान्ने प्रवासी नेपालीलाई मताधिकार दिनु लोकतान्त्रिक न्याय हो तर हतारको इन्टरनेट भोटिङले निर्वाचन विश्वसनीयता जोखिममा पार्न सक्छ ।',
      sections: [
        [
          '१. व्यावहारिक अवरोध',
          'खाडी राष्ट्रमा राजनीतिक प्रचार निषेध, दूतावास टाढा हुँदा श्रमिकको ज्याला गुम्ने र अनलाइन ई–भोटिङमा साइबर ह्याकिङको जोखिम प्रमुख चुनौती हुन् ।',
        ],
        [
          '२. चरणबद्ध दूतावास तथा शिविर मतपेटिका मोडल',
          'प्रारम्भमा अनलाइनको सट्टा विश्वसनीय **समानुपातिक मतका लागि दूतावास र प्रमुख श्रमिक शिविरमा घुम्ती कागजी मतपेटिका र NID प्रमाणीकरण** बाट सुरु गरी सुरक्षित परीक्षणपछि मात्र प्रविधि विस्तार गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'समानुपातिक मतमा आधारित शिविर मतपेटिकाले सुरक्षित, निष्पक्ष र व्यावहारिक ढङ्गले प्रवासी मताधिकारको ढोका खोल्दछ ।',
    },
    rubric: [
      ['Referenced Supreme Court directive and GCC/cybersecurity hurdles cleanly.', 'सर्वोच्च आदेश, खाडी कूटनीति र ई–भोटिङ जोखिम स्पष्ट पारिएको ।'],
      ['Proposed phased paper-audit embassy/camp PR booths over premature internet voting.', 'शिविर कागजी मतपेटिकाबाट समानुपातिक चरणबद्ध सुरुवात सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2514',
    subject: 'Comparative Governance & Global Lessons',
    marks: 5,
    sourceTitle: 'Constitutional Emergency Powers (Art. 273) — Non-Derogable Rights',
    sourcePath: CONST_PDF,
    en: {
      title: 'Preventing Authoritarian Drift Under Article 273 Constitutional Emergency Powers',
      question:
        'History shows democratic constitutions often collapse during declared states of emergency. Examine the strict parliamentary, temporal, and non-derogable human-rights locks built into Article 273 of Nepal’s Constitution.',
      introduction:
        'Remembering past Royal and Rana emergency suspensions, Nepal’s 2072 drafters wrapped Article 273 in dense democratic tripwires.',
      sections: [
        [
          '1. Parliamentary & Time Locks',
          'An emergency declaration requires ratification by **two-thirds of both Federal Houses within 30 days**, lasts maximum **3 months** (renewable once for 3 months), and automatically dies if unratified.',
        ],
        [
          '2. Absolute Non-Derogable Core Rights',
          'Even during war or grave crisis, **Habeas Corpus, Equality, Right to Life/Dignity, Justice/Fair Trial (Art. 20), Torture Prohibition (Art. 22), and Non-Discrimination** CANNOT be suspended—and Supreme Court judicial review remains open.',
        ],
      ],
      conclusion:
        'Thirty-day two-thirds legislative approval and untouchable habeas corpus guarantees keep emergency crises strictly temporary and constitutional.',
    },
    ne: {
      title: 'सङ्कटकालीन अधिकार (धारा २७३) र निलम्बन गर्न नपाइने असुरक्षित–रहित मौलिक हकहरू',
      question:
        'सङ्कटकालको नाममा अधिनायकवाद नआओस् भनी नेपालको संविधानको धारा २७३ ले राखेका संसदीय, समयगत र कहिल्यै निलम्बन नहुने मौलिक हकका सुरक्षा कवचहरू स्पष्ट पार्नुहोस् ।',
      introduction:
        'विगतका सङ्कटकालीन दुरुपयोगको पाठबाट विसं २०७२ को संविधानले सङ्कटकाललाई कडा संसदीय र न्यायिक घेराभित्र बाँधेको छ ।',
      sections: [
        [
          '१. संसदीय र समय सीमाका साँचा',
          'सङ्कटकाल घोषणा भएको **१ महिना (३० दिन) भित्र दुवै सदनको दुई–तिहाइ बहुमतले अनुमोदन** गर्नुपर्ने र अवधि अधिकतम ३ महिना (एकपटक मात्र ३ महिना थप) तोकिएको छ ।',
        ],
        [
          '२. निलम्बन नहुने हक (Non-Derogable Rights)',
          'सङ्कटकालमा समेत **बन्दीप्रत्यक्षीकरणको उपचार, सम्मानपूर्वक बाँच्ने हक, यातना विरुद्धको हक (धारा २२), न्यायसम्बन्धी हक (धारा २०) र समानता** निलम्बन गर्न पाइँदैन ।',
        ],
      ],
      conclusion:
        'एक महिने दुई–तिहाइ संसदीय साँचो र बन्दीप्रत्यक्षीकरणको निरन्तरताले सङ्कटकालमा पनि लोकतन्त्र जीवित राख्दछ ।',
    },
    rubric: [
      ['Stated 30-day 2/3 ratification, 3+3 month caps, and non-derogable rights accurately.', '३० दिने २/३ अनुमोदन, ३+३ महिना सीमा र निलम्बन नहुने हक दिइएको ।'],
      ['Highlighted active Habeas Corpus and judicial review throughout emergency.', 'सङ्कटकालमा बन्दीप्रत्यक्षीकरण खुला रहने पक्ष स्पष्ट पारिएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2515',
    subject: 'Comparative Governance & Global Lessons',
    marks: 5,
    sourceTitle: 'Constitution Article 4 — Understanding Nepali Constitutional Secularism (*Dharma Nirapekshata*)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Interpreting Article 4 Secularism (*Dharma Nirapekshata*) & Equal Religious Dignity',
      question:
        'Unlike aggressive French *Laïcité* banning religious symbols, Nepal’s Article 4 defines secularism alongside protecting *"Sanatana religious and cultural practices"* and barring forced conversion (Art. 26). Explain Nepal’s positive secular equilibrium.',
      introduction:
        'Nepal’s constitutional secularism embraces multi-faith coexistence while safeguarding deep indigenous, Hindu, Buddhist, Kirat, Islam, and Christian heritage.',
      sections: [
        [
          '1. Positive Neutrality vs Hostile Secularism',
          'The state maintains no official state religion, guarantees equal civic rights across faiths, protects ancient *Sanatana* traditions culturally, and protects minorities equally against discrimination.',
        ],
        [
          '2. Administrative Impartiality Duty',
          'District CDOs and Palikas must fund heritage upkeep transparently, protect peaceful festivals without favoritism, and enforce strict Art. 26(3) bans against coercive conversions fairly.',
        ],
      ],
      conclusion:
        'Respectful multi-faith neutrality protects religious harmony while keeping state power strictly impartial across communities.',
    },
    ne: {
      title: 'संविधानको धारा ४ अन्तर्गत ‘धर्मनिरपेक्षता’ र धार्मिक स्वतन्त्रता (धारा २६) को सन्तुलन',
      question:
        'फ्रान्सेली कट्टर धर्मनिरपेक्षताभन्दा फरक नेपालको धारा ४ ले सनातन धर्म–संस्कृतिको संरक्षण र धर्मनिरपेक्षतालाई सँगै राखेको छ । नेपालको सकारात्मक धर्मनिरपेक्षताको प्रशासनिक मर्म स्पष्ट पार्नुहोस् ।',
      introduction:
        'नेपालको धर्मनिरपेक्षता धर्मविरोधी होइन, बरु राज्य सबै धर्मप्रति समभाव र तटस्थता राख्दै ऐतिहासिक बहु–धार्मिक सहअस्तित्व जोगाउने अवधारणा हो ।',
      sections: [
        [
          '१. सकारात्मक सहअस्तित्व',
          'राज्यको कुनै एक आधिकारिक धर्म नहुने तर सनातनदेखि चलिआएका धार्मिक–सांस्कृतिक परम्पराको संरक्षण गर्दै सबै आस्थाका नागरिकलाई समान सम्मान दिइन्छ ।',
        ],
        [
          '२. प्रशासनिक तटस्थता र धारा २६ को पालना',
          'स्थानीय प्रशासनले सबै समुदायका पर्व र सम्पदामा निष्पक्ष सहयोग गर्दै बलपूर्वक वा प्रलोभनमा पारिने धर्म परिवर्तन विरुद्ध धारा २६(३) को कानुनी सीमा निष्पक्ष लागू गर्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'समान आदर र निष्पक्ष कानुन कार्यान्वयनले नेपालको अनुपम धार्मिक सद्भावलाई सदा जीवन्त राख्दछ ।',
    },
    rubric: [
      ['Contrasted French laïcité with Nepal’s Art. 4 Explanation protecting Sanatana traditions.', 'फ्रान्सेली मोडल र धारा ४ को सनातन संरक्षण स्पष्टीकरण छुट्याइएको ।'],
      ['Balanced state impartiality, heritage support, and Art. 26 anti-coercion limits.', 'निष्पक्ष संरक्षण र धारा २६ को बलजफ्ती धर्मपरिवर्तन निषेध दिइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2516',
    subject: 'Comparative Governance & Global Lessons',
    marks: 10,
    sourceTitle: 'Women’s Political Representation — Breaking the Deputy Mayor Glass Ceiling',
    sourcePath: CONST_PDF,
    en: {
      title: 'Breaking Tokenism: Moving Women From Mandatory Deputy Seats to Top Executive Leadership',
      question:
        'Nepal’s 33% parliamentary quota and 40%+ local-government female presence stand among Asia’s highest—yet coalition ticket alliances bypassed the Mayor/Deputy gender rule in 2022, slashing female representation in top municipal seats. Diagnose tokenism and propose structural remedies.',
      introduction:
        'Quotas brought tens of thousands of women through the civic door, yet patriarchal ticket gatekeepers still block access to top decision-making chairs.',
      sections: [
        [
          '1. The 2022 Alliance Loophole & Tokenism',
          'Local Level Election Act Sec. 17(4) required one female nominee only when a *single* party fielded both Mayor and Deputy—letting multi-party coalitions field two men across all key posts legally.',
          'Even elected female Ward Members (*Dalit/Women quotas*) often face sidelining in *Karyapalika* budget talks.',
        ],
        [
          '2. Closing Loopholes & Empowering Female Executives',
          'Amend Sec. 17(4) to require **50% Female Top-Ticket Allocations across Coalition Slates** and mandate **Alternating Gender Rotation** on Mayoral/Chair seats across two consecutive terms.',
          'Require **at least 33% Female FPTP Nominations** inside the National/Provincial Parliament rather than stuffing women disproportionately into non-constituency PR lists.',
          'Provide dedicated **LDTA Leadership & Municipal Budget Literacy Bootcamps** for elected Dalit and first-time female councilors.',
        ],
      ],
      conclusion:
        'Closing coalition loopholes, rotating mayoral seats, and enforcing FPTP nominations convert numeric quotas into equal executive power.',
    },
    ne: {
      title: 'महिला प्रतिनिधित्वमा ‘उप–पद’ को काँचको छत (Glass Ceiling) र गठबन्धन छिद्र सुधार',
      question:
        'स्थानीय तहमा ४०% र संसद्मा ३३% महिला उपस्थिति भए पनि दलीय गठबन्धनको नाममा प्रमुख–उपप्रमुख दुवै पुरुष उठाउने तथा प्रत्यक्ष टिकटमा महिला वञ्चित गर्ने प्रवृत्ति कसरी अन्त्य गर्ने ? लेख्नुहोस् ।',
      introduction:
        'संख्यात्मक कोटाले महिला प्रवेश सुनिश्चित गरे पनि नीति र बजेटको साँचो रहने प्रमुख कार्यकारी पदमा अझै पितृसत्तात्मक अवरोध कायम छ ।',
      sections: [
        [
          '१. २०७९ को गठबन्धन छिद्र र टोकनवाद',
          'एउटै दलले दुवै पदमा उम्मेदवारी दिँदा मात्र एक महिला अनिवार्य हुने कानुनी छिद्र प्रयोग गरी गठबन्धनले मेयर–उपमेयर दुवै पुरुष उठाउँदा महिला नेतृत्व घट्यो ।',
          'प्रत्यक्ष (FPTP) मा महिलालाई टिकट नदिई समानुपातिक कोटामा मात्र सीमित गर्ने र निर्वाचित दलित महिला सदस्यलाई बजेट निर्णयबाट अलग्याउने प्रवृत्ति छ ।',
        ],
        [
          '२. कानुनी छिद्र बन्द र नेतृत्व सशक्तीकरण',
          'गठबन्धन हुँदा पनि **कम्तीमा ५०% प्रमुख/उपप्रमुख सिटमा महिला अनिवार्य** र दुई कार्यकालमध्ये एक पटक **प्रमुख पद चक्रीय महिला आरक्षण** लागू गरिनुपर्छ ।',
          'संसद्को प्रत्यक्ष निर्वाचनमा दलहरूले कम्तीमा **३३% महिला उम्मेदवार** अनिवार्य खडा गर्नुपर्ने तथा नवनिर्वाचित महिला जनप्रतिनिधिलाई बजेट–कानुन तालिम दिइनुपर्छ ।',
        ],
      ],
      conclusion:
        'गठबन्धन छिद्रको अन्त्य र प्रत्यक्ष उम्मेदवारी अनिवार्य गर्नाले महिलाको संख्यात्मक उपस्थितिलाई निर्णायक कार्यकारी शक्तिमा बदल्दछ ।',
    },
    rubric: [
      ['Pinpointed the 2022 coalition loophole under Sec. 17(4) and FPTP ticket hoarding.', '२०७९ गठबन्धन छिद्र र प्रत्यक्ष टिकट वञ्चिति स्पष्ट पारिएको ।'],
      ['Proposed coalition gender-parity mandate, seat rotation, and 33% FPTP rules.', 'गठबन्धनमा महिला अनिवार्यता, चक्रीय प्रमुख र ३३% प्रत्यक्ष टिकट सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2517',
    subject: 'Comparative Governance & Global Lessons',
    marks: 5,
    sourceTitle: 'Disinformation & Deepfakes During Election Silence Periods (*Maun Awadhi*)',
    sourcePath: GG_PDF,
    en: {
      title: 'Combating AI Deepfakes & Paid Disinformation During Nepal’s Election Silence Periods',
      question:
        'During 48-hour pre-vote Silence Periods (*Maun Awadhi*), anonymous overseas Facebook pages, deepfake audio clips, and targeted SMS rumors sway voters unlawfully beyond ECN’s traditional poster patrols. Design modern electoral-integrity rules.',
      introduction:
        'Traditional Election Code enforcement tearing down paper banners misses viral 48-hour algorithmic disinformation blasts.',
      sections: [
        [
          '1. Borderless Digital Election Threats',
          'Offshore boosted attack ads escape local cyber jurisdiction during crucial final voting hours.',
        ],
        [
          '2. Rapid Platform Liaison & Digital Ad Libraries',
          'Establish an **ECN–Meta/TikTok/Google Rapid-Response Takedown Desk** flagging verified AI deepfakes within 2 hours during elections, require mandatory **Political Ad Watermarks & Real-Time Spend Libraries**, and run neutral youth fact-checking coalitions.',
        ],
      ],
      conclusion:
        'Real-time platform takedown desks and transparent ad libraries safeguard voter free will in the AI deepfake era.',
    },
    ne: {
      title: 'निर्वाचन मौन अवधिमा AI डिपफेक र भ्रामक डिजिटल प्रचार नियन्त्रण',
      question:
        'मतदानअघिको ४८ घण्टे मौन अवधिमा भित्ते पोस्टर हटाइए पनि विदेशबाट बुस्ट गरिने नक्कली अडियो/भिडियो (Deepfake) र प्रायोजित भ्रम रोक्न निर्वाचन आयोगले कस्तो संयन्त्र बनाउने ? लेख्नुहोस् ।',
      introduction:
        'सामाजिक सञ्जालको एल्गोरिदम र कृत्रिम बौद्धिकता (AI) ले परम्परागत भित्ते निर्वाचन आचारसंहितालाई अप्रभावी बनाउँदै लगेको छ ।',
      sections: [
        [
          '१. सीमापार डिजिटल चुनौती',
          'मौन अवधिमा विदेशबाट पेड बुस्ट गरी विरोधीको चरित्रहत्या गर्ने नक्कली क्लिप २ घण्टामै लाखौँ मतदातासम्म पुग्दछन् ।',
        ],
        [
          '२. प्लेटफर्म द्रुत डेस्क र विज्ञापन पारदर्शिता',
          'निर्वाचन आयोगमा **Meta, TikTok र Google सँग सिधा २–घण्टे द्रुत टेकडाउन डेस्क**, सबै राजनीतिक विज्ञापनमा अनिवार्य **‘प्रायोजित राजनीतिक विज्ञापन’ वाटरमार्क** र स्वतन्त्र तथ्य–जाँच (Fact-Check) सञ्जाल परिचालन गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'प्लेटफर्मसँगको द्रुत सहकार्य र विज्ञापन वाटरमार्कले एआई युगमा मतदाताको स्वतन्त्र निर्णय सुरक्षा गर्दछ ।',
    },
    rubric: [
      ['Contrasted traditional poster sweeps against offshore 48-hour deepfake ads.', 'परम्परागत पोस्टर अनुगमन र मौन अवधिको डिपफेक चुनौती देखाइएको ।'],
      ['Proposed 2-hr platform rapid takedown desk and mandatory ad-spend transparency.', '२ घण्टे टेकडाउन डेस्क र राजनीतिक विज्ञापन पारदर्शिता सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2518',
    subject: 'Comparative Governance & Global Lessons',
    marks: 5,
    sourceTitle: 'Constitutional Inclusion Commissions Rationalization (Art. 252–264)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Preventing Duplication & Boosting Impact Across Seven Thematic Constitutional Commissions',
      question:
        'The 2072 Constitution created seven thematic identity commissions (Women, Dalit, Inclusion, Indigenous, Madhesi, Tharu, Muslim) with overlapping mandates, thin budgets, and zero enforcement powers. How should Parliament empower and streamline them?',
      introduction:
        'Seven underfunded Kathmandu commissions publishing unread annual brochures dilute rather than amplify marginalized voices.',
      sections: [
        [
          '1. Overlap & Teeth Deficit',
          'Multiple commissions write identical reports on poverty and quotas without shared provincial offices or investigative subpoena powers.',
        ],
        [
          '2. Shared Provincial Hubs & Binding ATR Audits',
          'Create a **Shared Provincial Constitutional Rights Secretariat** pooling forensic, legal, and research staff across all seven commissions, mandate **10-Year Constitutional Mandate Reviews (Art. 265)** rigorously, and require binding **Action-Taken Parliamentary Hearings** on systemic exclusion alerts.',
        ],
      ],
      conclusion:
        'Pooling provincial support hubs and forcing binding parliamentary follow-up sharpens identity commissions from report-writers into policy champions.',
    },
    ne: {
      title: 'संवैधानिक समावेशी आयोगहरू (धारा २५२–२६४) बीच दोहोरोपन घटाई प्रभावकारिता बढाउने उपाय',
      question:
        'महिला, दलित, समावेशी, आदिवासी, मधेशी, थारू र मुस्लिम सात आयोगको कार्यक्षेत्र दोहोरिने, प्रदेश शाखा नहुने र सिफारिस कार्यान्वयन नहुने समस्या सुधार्ने उपाय लेख्नुहोस् ।',
      introduction:
        'कम बजेट र अधिकारविहीन सात अलग काठमाडौँकेन्द्रित आयोगभन्दा साझा प्राविधिक शक्ति र बाध्यकारी अनुगमनले सीमान्तकृत समुदायलाई वास्तविक लाभ दिन्छ ।',
      sections: [
        [
          '१. दोहोरोपन र शक्ति अभाव',
          'अनुसन्धान र क्षेत्रीय कार्यालय नहुँदा एउटै विषयमा उस्तै प्रतिवेदन दोहोरिने तर कार्यान्वयन नहुने कमजोरी छ ।',
        ],
        [
          '२. साझा प्रादेशिक सचिवालय र धारा २६५ समीक्षा',
          'सातै आयोगका लागि **साझा प्रादेशिक कानुनी तथा अनुसन्धान सचिवालय** खडा गरी प्रशासनिक खर्च घटाउनुपर्छ, **धारा २६५ बमोजिमको १०–वर्षे वैज्ञानिक पुनरावलोकन** र संसद्मा बाध्यकारी कार्यान्वयन सुनुवाइ लागू गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'साझा प्रादेशिक सचिवालय र बाध्यकारी संसदीय सुनुवाइले समावेशी आयोगहरूलाई प्रतिवेदन–दाताबाट नीति–परिवर्तनकारी बनाउँछ ।',
    },
    rubric: [
      ['Identified overlapping Kathmandu-bound reporting and weak enforcement teeth.', 'दोहोरोपन, काठमाडौँ केन्द्रीकरण र कार्यान्वयन अभाव देखाइएको ।'],
      ['Proposed shared provincial secretariats, Art. 265 reviews, and Parliament ATRs.', 'साझा प्रादेशिक सचिवालय, धारा २६५ समीक्षा र संसदीय ATR सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2519',
    subject: 'Comparative Governance & Global Lessons',
    marks: 5,
    sourceTitle: 'Parliamentary Budget Office (PBO) — Independent Fiscal Scrutiny',
    sourcePath: FIN_PDF,
    en: {
      title: 'Establishing a Parliamentary Budget Office (PBO) to Scrutinize Ministry Red Books',
      question:
        'Nepal’s MPs pass multi-trillion-rupee Finance Bills after brief floor speeches because lawmakers lack independent revenue forecasts, debt analytics, or Red Book costing staff. Explain why a Parliamentary Budget Office (PBO) is vital.',
      introduction:
        'In mature democracies from Canada and South Africa to Kenya, non-partisan Parliamentary Budget Offices level the analytical playing field between Parliament and Finance Ministries.',
      sections: [
        [
          '1. Executive Information Monopoly',
          'The Ministry of Finance publishes optimistic 18% revenue-growth targets that collapse mid-year, leaving MPs helpless to question assumptions during Jestha–Ashadh debates.',
        ],
        [
          '2. Non-Partisan PBO Mandate',
          'Create a lean statutory **Parliamentary Budget Office (10–15 non-partisan economists)** delivering independent macro-forecasts, costing major party election promises, and publishing plain-Nepali **Citizens’ Budget Risk Briefs** within 72 hours of Jestha 15 tabling.',
        ],
      ],
      conclusion:
        'A non-partisan PBO replaces theatrical budget speeches with razor-sharp fiscal oversight.',
    },
    ne: {
      title: 'रातो किताबको स्वतन्त्र जाँचका लागि ‘संसदीय बजेट कार्यालय’ (PBO) को आवश्यकता',
      question:
        'सांसदहरूसँग स्वतन्त्र आर्थिक विश्लेषक नहुँदा अर्थ मन्त्रालयको अति–आशावादी राजस्व अनुमान र रातो किताबमाथि गहिरो बहस नगरी पारित हुने अवस्था सुधार्न संसदीय बजेट कार्यालय (PBO) को औचित्य लेख्नुहोस् ।',
      introduction:
        'क्यानडा, केन्या र दक्षिण अफ्रिका जस्ता मुलुकमा संसदीय बजेट कार्यालयले कार्यपालिकाको वित्तीय एकाधिकार सन्तुलनमा राख्ने गर्दछ ।',
      sections: [
        [
          '१. सूचना असमानताको समस्या',
          'सरकारले प्रस्तुत गर्ने त्रुटिपूर्ण राजस्व वृद्धि लक्ष्य र लुकेको ऋण जोखिम जाँच्ने स्वतन्त्र प्राविधिक इकाई संसद्मा छैन ।',
        ],
        [
          '२. निष्पक्ष PBO को भूमिका',
          'गैर–दलीय **१०–१५ अर्थशास्त्री सम्मिलित संसदीय बजेट कार्यालय** ले जेठ १५ मा बजेट पेस भएको **७२ घण्टाभित्र राजस्व यथार्थता, ऋण दिगोपन र वितरण प्रभावको स्वतन्त्र विश्लेषण** सांसदलाई उपलब्ध गराउनुपर्छ ।',
        ],
      ],
      conclusion:
        'स्वतन्त्र संसदीय बजेट कार्यालयले बजेट बहसलाई भावनात्मक भाषणबाट तथ्यपरक वित्तीय उत्तरदायित्वमा रूपान्तरण गर्दछ ।',
    },
    rubric: [
      ['Exposed executive budget-forecast monopoly over unequipped MPs.', 'अर्थ मन्त्रालयको सूचना एकाधिकार र सांसदको विश्लेषण कमी देखाइएको ।'],
      ['Proposed non-partisan PBO delivering 72-hr post-budget fiscal briefs.', '७२ घण्टे स्वतन्त्र बजेट विश्लेषण दिने PBO सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2520',
    subject: 'Comparative Governance & Global Lessons',
    marks: 10,
    sourceTitle: 'Balancing Customary *Badghar / Mukhiya / Maijan* Systems With Constitutional Equality',
    sourcePath: CULT_PDF,
    en: {
      title: 'Harmonizing Nepal’s Indigenous Customary Institutions (*Badghar, Mukhiya, Choho*) With Constitutional Rights',
      question:
        'Tharu *Badghar/Bhalmansa*, Mustang *Mukhiya*, and Tamang *Choho* institutions mobilize rural canals, forests, and conflict mediation far faster than state courts—yet risk caste, gender, or due-process exclusions. Design a constitutional harmonization framework.',
      introduction:
        'Erasing indigenous self-governance erodes social cohesion, yet rubber-stamping patriarchal exclusions violates Article 18 Equality.',
      sections: [
        [
          '1. Strengths & Constitutional Tensions',
          '**Strengths**: Near-zero overhead, instantaneous *Kulo* irrigation labor mobilization, and trusted restorative dispute peace.',
          '**Tensions**: Historic restriction of *Badghar* leadership strictly to senior landowning men and informal social boycotts overriding women’s or Dalit property/dignity rights.',
        ],
        [
          '2. Conditional Municipal Charter Recognition',
          'Register voluntary customary assemblies formally under **LGOA Municipal Charters** strictly for **irrigation labor, commons stewardship, and Section 47(2) civil mediation**—never criminal penalties.',
          'Require **Minimum Female & Marginalized Participation Quotas** alongside explicit **Right of Appeal to Municipal Judicial Committees (*Nyayik Samiti*)** whenever constitutional rights are infringed.',
        ],
      ],
      conclusion:
        'Chartering inclusive indigenous assemblies with Judicial Committee appeal rights preserves centuries-old rural solidarity within constitutional equality.',
    },
    ne: {
      title: 'बडघर, मुखिया र चोहो जस्ता परम्परागत प्रथागत संस्था र संवैधानिक समानताबीच सामञ्जस्य',
      question:
        'थारू समुदायको बडघर, मुस्ताङको मुखिया र तामाङको चोहो जस्ता प्रथागत संस्थाले कुलो, वन र विवाद छिटो सुल्झाए पनि महिला–दलित सहभागिता र कानुनी सीमाका प्रश्न उठ्ने गरेका छन् । सामञ्जस्य ढाँचा लेख्नुहोस् ।',
      introduction:
        'मौलिक प्रथागत संस्थाको सामाजिक पुँजी जोगाउँदै तिनलाई संविधानको समानता र मौलिक हकको मर्मअनुसार परिष्कृत गर्नु समावेशी राज्यको दायित्व हो ।',
      sections: [
        [
          '१. सबल पक्ष र संवैधानिक तनाव',
          'शून्य प्रशासनिक खर्चमा सिँचाइ र मेलमिलाप चल्नु सबल पक्ष हो तर नेतृत्वमा महिला/दलित बहिष्करण र सामाजिक बहिष्कार जस्ता गैरकानुनी दण्ड संवैधानिक जोखिम हुन् ।',
        ],
        [
          '२. ससर्त स्थानीय बडापत्र मान्यता',
          'प्रथागत संस्थालाई फौजदारी सजायबाहेक **सामुदायिक कुलो–स्रोत व्यवस्थापन र देवानी मेलमिलाप** का लागि पालिकामा सूचीकृत गरी नेतृत्वमा **महिला/सीमान्तकृत सहभागिता र न्यायिक समितिमा पुनरावेदन हक** सुरक्षित गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'महिला सहभागिता र न्यायिक पुनरावेदनको सर्तसहितको मान्यताले परम्परागत संस्थाको जीवनशक्ति र संवैधानिक न्याय एकसाथ जोगाउँछ ।',
    },
    rubric: [
      ['Honored restorative/commons efficiency while flagging gender/caste/criminal risks.', 'प्रथागत कुशलता र महिला/फौजदारी सीमा दुवै सन्तुलित देखाइएको ।'],
      ['Proposed LGOA municipal charters, inclusive seats, and Nyayik Samiti appeal paths.', 'पालिका सूचीकरण, समावेशी प्रतिनिधित्व र न्यायिक समिति पुनरावेदन सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2521',
    subject: 'Comparative Governance & Global Lessons',
    marks: 5,
    sourceTitle: 'Global Governance — Worldwide Governance Indicators (WGI) & CPI Reform Action',
    sourcePath: CORR_PDF,
    en: {
      title: 'Turning Nepal’s CPI & World Bank Governance Scores Into Actionable Ministry Targets',
      question:
        'Nepal consistently hovers near 34–35/100 on Transparency International’s Corruption Perceptions Index (CPI) and struggles on World Bank Government Effectiveness. How should civil leaders translate global indices into concrete reform KPIs?',
      introduction:
        'Complaining about perception methodologies accomplishes nothing; diagnosing *which* regulatory bottlenecks drag scores down drives reform.',
      sections: [
        [
          '1. Underlying Drag Factors',
          'Contract kickbacks (*Control of Corruption*), stalled Red Book capital execution (*Government Effectiveness*), and frequent policy flip-flops (*Regulatory Quality*) pull composite indices down repeatedly.',
        ],
        [
          '2. Targeted Index-Linked Reforms',
          'Track **four domestic leading indicators** quarterly inside OPMCM: (1) % Public contracts awarded strictly competitively above threshold; (2) Days to clear VAT refunds & construction permits; (3) OAG *Beruju* settlement ratio; and (4) CIAA conviction quality on mega-cases.',
        ],
      ],
      conclusion:
        'Measuring competitive tender shares, permit delays, and *Beruju* recovery improves citizens’ daily lives first—lifting global governance indices naturally.',
    },
    ne: {
      title: 'विश्व सुशासन सूचकाङ्क (WGI) र भ्रष्टाचार सूचक (CPI) सुधारका लागि ठोस मन्त्रालय लक्ष्य',
      question:
        'ट्रान्सपरेन्सी इन्टरनेशनलको CPI र विश्व बैंकको सुशासन सूचकाङ्कमा नेपाल कमजोर देखिनुमा कार्यप्रणालीको कमजोरी जिम्मेवार छ । ती सूचक सुधार्ने ठोस आन्तरिक कार्यसूची लेख्नुहोस् ।',
      introduction:
        'अन्तर्राष्ट्रिय सूचकाङ्कको पद्धतिमाथि गुनासो गर्नुको साटो तिनमा अङ्क घटाउने आन्तरिक खरिद, नीति अस्थिरता र सेवा ढिलासुस्ती सच्याउनु बुद्धिमानी हुन्छ ।',
      sections: [
        [
          '१. अङ्क खसाल्ने मुख्य कारण',
          'ठेक्कापट्टामा मिलेमतो, न्यून पुँजीगत खर्च (*Government Effectiveness*) र आकस्मिक नीतिगत हेरफेरले नेपालको सुशासन अङ्क तल्लो तहमा रोकेका छन् ।',
        ],
        [
          '२. चार आन्तरिक अग्रणी सूचक',
          'प्रधानमन्त्री कार्यालयले त्रैमासिक रूपमा (१) पूर्ण प्रतिस्पर्धी बोलपत्र प्रतिशत, (२) VAT फिर्ता तथा इजाजत दिन, (३) बेरुजु फर्स्योट दर र (४) ठूला भ्रष्टाचार मुद्दामा अभियोजन गुणस्तर मापन गर्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'आन्तरिक खरिद स्वच्छता र समयबद्ध सेवा प्रवाह सुधार्दा नागरिकको जीवन सहज भई अन्तर्राष्ट्रिय सुशासन सूचकाङ्क स्वतः उक्लिन्छ ।',
    },
    rubric: [
      ['Linked CPI and WGI Effectiveness/Regulatory scores to concrete Nepal bottlenecks.', 'CPI र WGI सूचकलाई नेपालको खरिद–पुँजीगत खर्च कमजोरीसँग जोडिएको ।'],
      ['Listed 4 trackable quarterly domestic indicators beyond index PR debates.', 'चार मापनयोग्य त्रैमासिक आन्तरिक सूचक दिइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2522',
    subject: 'Comparative Governance & Global Lessons',
    marks: 5,
    sourceTitle: 'Post-Disaster Constitutional Continuity When Elections Cannot Occur',
    sourcePath: CONST_PDF,
    en: {
      title: 'Constitutional Deadlock Safeguards When Disasters Delay Local or Federal Elections',
      question:
        'Nepal’s Constitution fixes rigid 5-year terms for federal, provincial, and local assemblies—yet a catastrophic earthquake or pandemic could make voting physically impossible on deadline. How does the Constitution handle this gap?',
      introduction:
        'Unlike the Federal Parliament’s limited Art. 85(2) 1-year emergency extension clause, local government terms lack explicit extension mechanics.',
      sections: [
        [
          '1. Constitutional Asymmetry Risk',
          'Article 85 permits extending Federal HoR by max 1 year strictly during a declared Art. 273 emergency, whereas Article 215/216 leaves zero explicit caretaker extension for 753 municipalities.',
        ],
        [
          '2. Preventive Legal Clarity',
          'Enact clear **Supreme Court–aligned contingency amendments** barring arbitrary bureaucratic takeover (*avoiding 2002-style 15-year local vacuum*) while permitting strictly bounded 6-month disaster deferrals supervised by Parliament.',
        ],
      ],
      conclusion:
        'Preventing indefinite bureaucratic caretakers protects Nepal’s grassroots democracy even amid unimaginable natural calamities.',
    },
    ne: {
      title: 'महाविपद्मा निर्वाचन सार्नुपरेको अवस्थामा संवैधानिक निरन्तरताको प्रबन्ध',
      question:
        'महाभूकम्प वा महामारीले तोकिएको ५ वर्षमा स्थानीय वा संसदीय निर्वाचन असम्भव बनाएमा संवैधानिक शून्यता र कर्मचारीतन्त्रको अस्थायी कब्जा रोक्ने संवैधानिक स्पष्टता लेख्नुहोस् ।',
      introduction:
        '२०५९–२०७४ को पन्ध्र वर्षे जनप्रतिनिधिविहीन स्थानीय शून्यता दोहोरिन नदिन विपद्कालीन संवैधानिक स्पष्टता अनिवार्य छ ।',
      sections: [
        [
          '१. संवैधानिक असमानता',
          'धारा ८५(२) मा सङ्कटकालमा सङ्घीय संसद् १ वर्षसम्म थप्न मिल्ने व्यवस्था भए पनि स्थानीय तह (धारा २१५/२१६) मा स्पष्ट म्याद थप वा कामचलाउ प्रावधान अस्पष्ट छ ।',
        ],
        [
          '२. निवारक स्पष्टता',
          'अधिकतम **६ महिने संसद्–निगरानीयुक्त विपद् चुनाव सार्ने अपवाद** मा निर्वाचित कार्यपालिकालाई नै कामचलाउ निरन्तरता दिई कर्मचारी हातमा सत्ता सार्न निषेध गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'विपद्मा पनि निर्वाचित कामचलाउ निरन्तरताको स्पष्ट नियमले स्थानीय लोकतन्त्रको अविच्छिन्नता सुरक्षित गर्दछ ।',
    },
    rubric: [
      ['Noted Art. 85(2) HoR emergency 1-yr extension vs municipal term ambiguity.', 'धारा ८५(२) र स्थानीय तहको अस्पष्टता स्पष्ट पारिएको ।'],
      ['Proposed bounded disaster deferral keeping elected caretakers over bureaucrats.', 'विपद् अपवादमा कर्मचारी होइन निर्वाचित कामचलाउ निरन्तरता सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2523',
    subject: 'Comparative Governance & Global Lessons',
    marks: 5,
    sourceTitle: 'Strategic Foresight & Scenario Planning Inside OPMCM',
    sourcePath: GG_PDF,
    en: {
      title: 'Building a Strategic Foresight & Horizon-Scanning Unit Inside the Prime Minister’s Office',
      question:
        'Nepali administration reacts after crises strike—whether sudden remittance drops, AI job displacement, or glacial flood bursts—rather than preparing 10 years out. Design an OPMCM Strategic Foresight Unit.',
      introduction:
        'Borrowing from Singapore’s Centre for Strategic Futures and Finland’s Parliamentary Future Committee embeds long-range thinking into daily governance.',
      sections: [
        [
          '1. Short-Term Coalition Myopia',
          'Six-month coalition arithmetic crowds out decade-scale shocks like demographic aging, Gulf green-transition layoffs, and Himalayan permafrost thaw.',
        ],
        [
          '2. Lean Horizon-Scanning Architecture',
          'Establish a non-partisan **6-Person OPMCM Strategic Foresight Cell** partnering with NPC and NAST to issue annual **National Stress Scenarios** tabled in Parliament—testing budget resilience against 30% remittance shocks or monsoon extreme floods.',
        ],
      ],
      conclusion:
        'Institutionalized horizon scanning turns fragile crisis firefighting into proactive multi-decade resilience.',
    },
    ne: {
      title: 'प्रधानमन्त्री कार्यालय (OPMCM) मा रणनीतिक दूरदृष्टि र भविष्य–परिदृश्य एकाइ',
      question:
        'रेमिट्यान्स गिरावट, एआईले ल्याउने बेरोजगारी वा हिमताल विस्फोट जस्ता भविष्यका झट्काका लागि १० वर्षअगावै तयारी गर्न प्रधानमन्त्री कार्यालयमा ‘रणनीतिक दूरदृष्टि एकाइ’ को खाका लेख्नुहोस् ।',
      introduction:
        'गठबन्धन सरकारको अल्पकालीन दबाबबीच देशको दीर्घकालीन सुरक्षा र आर्थिक रूपान्तरण जोगाउन सिंगापुर वा फिनल्यान्डको जस्तो भविष्य–अध्ययन संयन्त्र आवश्यक छ ।',
      sections: [
        [
          '१. अल्पकालीन सोचको सङ्कट',
          'खाडी मुलुकको हरित ऊर्जा रूपान्तरणले ल्याउने श्रम माग गिरावट वा जनसाङ्ख्यिक बुढ्यौली जस्ता धीमा सङ्कटमा नीति ध्यान पुगेको छैन ।',
        ],
        [
          '२. छरितो दूरदृष्टि तथा स्ट्रेस–परिदृश्य एकाइ',
          'OPMCM मा योजना आयोग र NAST सँग आबद्ध **गैर–दलीय ६–सदस्यीय दूरदृष्टि सेल** राखी ३०% रेमिट्यान्स कटौती वा महाबाढीका लागि वार्षिक **राष्ट्रिय सङ्कट परिदृश्य प्रतिवेदन** संसद्मा पेस गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'सङ्कट आउनुअगावै परिदृश्य परीक्षण गर्ने दूरदृष्टि एकाइले प्रतिक्रियामुखी प्रशासनलाई पूर्वतयारीयुक्त राज्यमा बदल्दछ ।',
    },
    rubric: [
      ['Highlighted long-range shocks (remittance, AI, aging, GLOFs) ignored by coalition myopia.', 'रेमिट्यान्स, AI र हिमताल जस्ता दीर्घकालीन झट्का समेटिएको ।'],
      ['Recommended lean 6-person OPMCM Foresight Cell issuing annual Parliamentary stress scenarios.', 'OPMCM दूरदृष्टि सेल र वार्षिक परिदृश्य प्रतिवेदन सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2524',
    subject: 'Comparative Governance & Global Lessons',
    marks: 5,
    sourceTitle: 'Comparative Municipal Finance — Nordic Local Tax vs Nepal’s Transfer Mix',
    sourcePath: FED_PDF,
    en: {
      title: 'Comparative Municipal Finance: Why Nordic Councils Raise High Own Taxes While Nepal Relies on Grants',
      question:
        'Nordic municipalities fund 60%–70% of local schools and health clinics via predictable local income/property taxes, whereas Nepali municipalities rely mostly on federal grants. What structural lessons apply safely to Nepal?',
      introduction:
        'Accountability deepens when mayors spend rupees visibly collected from local property owners rather than costless central transfers.',
      sections: [
        [
          '1. Economic Base Differences',
          'High formal wage density lets Nordic councils piggyback piggyback income surtaxes cleanly; Nepal’s vast rural informality forbids complex local income taxes.',
        ],
        [
          '2. Applicable Reform Path for Nepal',
          'Mirror Nordic **Piggybacked Uniform Assessment Rolls** on urban **Property & Rental Taxes**, pair own-source jumps with matching federal infrastructure incentives, and mandate direct ward-level citizen budget transparency.',
        ],
      ],
      conclusion:
        'Strengthening automated urban property and house-rental taxes narrows Nepal’s unhealthy transfer dependency gradually.',
    },
    ne: {
      title: 'तुलनात्मक स्थानीय वित्त: नर्डिक नगर आयकर मोडल र नेपालको अनुदान निर्भरता घटाउने बाटो',
      question:
        'नर्डिक देशका पालिकाले ६०%–७०% खर्च स्थानीय करबाट उठाउँदा नेपालमा ७५% भन्दा बढी सङ्घीय अनुदानमा निर्भर हुनुपर्नाको कारण र नेपालले सिक्न सक्ने कर पाठ लेख्नुहोस् ।',
      introduction:
        'आफ्नै करदाताको पैसा खर्च गर्दा जनप्रतिनिधिमा जति वित्तीय जवाफदेहिता हुन्छ, केन्द्रबाट निःशुल्क आएको अनुदानमा त्यति अनुशासन देखिँदैन ।',
      sections: [
        [
          '१. आर्थिक संरचनात्मक भिन्नता',
          'नर्डिक देशको उच्च औपचारिक रोजगारीका कारण स्थानीय आयकर सम्भव छ तर अनौपचारिक अर्थतन्त्र भएको नेपालमा स्थानीय आयकर अव्यावहारिक हुन्छ ।',
        ],
        [
          '२. नेपालमा लागू हुने सुधार पाठ',
          'नेपालले सहरी **एकीकृत सम्पत्ति कर र घरबहाल कर** लाई डिजिटल नक्सामा बाँधी सङ्कलन क्षमता बढाउँदै आन्तरिक राजस्व बढाउने पालिकालाई म्याचिङ अनुदान प्रोत्साहन दिनुपर्छ ।',
        ],
      ],
      conclusion:
        'डिजिटल सम्पत्ति र घरबहाल कर सुदृढीकरणले अनुदान निर्भरता घटाउँदै वास्तविक स्थानीय वित्तीय स्वायत्तता निर्माण गर्दछ ।',
    },
    rubric: [
      ['Distinguished Nordic formal wage tax capacity from Nepal’s informal economy cleanly.', 'नर्डिक औपचारिक र नेपालको अनौपचारिक अर्थतन्त्र भेद देखाइएको ।'],
      ['Targeted digital urban property/rental taxes plus matching grants as realistic bridge.', 'सम्पत्ति–घरबहाल कर र म्याचिङ प्रोत्साहन सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2525',
    subject: 'Comparative Governance & Global Lessons',
    marks: 5,
    sourceTitle: 'Diplomatic Passport (*Red Passport*) & Protocol Accountability',
    sourcePath: GG_PDF,
    en: {
      title: 'Ending Diplomatic (*Red Passport*) & Official VIP Airport Protocol Abuses',
      question:
        'Past scandals involving legislators misusing Diplomatic Passports (*Rato Passport*) and unauthorized officials crowding VIP airport lounges eroded public respect. Recommend clean protocol governance.',
      introduction:
        'Diplomatic privileges exist strictly to facilitate official sovereign missions—never personal perks or customs-bypass prestige.',
      sections: [
        [
          '1. Protocol Abuses',
          'Retaining diplomatic/official passports past tenure expiry, extending VIP lounges to non-entitled relatives, and unrecorded junket foreign trips stain state dignity.',
        ],
        [
          '2. Automated Digital Expiry & Strict Protocol Lists',
          'Automatically **invalidate Diplomatic/Official Passports electronically in Immigration databases** the day tenure ends, restrict VIP airport channels strictly to **official Gazetted travel-order holders**, and publish all state-funded foreign delegation costs online within 15 days.',
        ],
      ],
      conclusion:
        'Automated immigration cancellation upon exit from office ends diplomatic-passport abuse permanently.',
    },
    ne: {
      title: 'कूटनीतिक राहदानी (रातो पासपोर्ट) र VIP प्रोटोकल दुरुपयोग अन्त्य गर्ने सुधार',
      question:
        'पद सकिएपछि पनि रातो पासपोर्ट नबुझाउने, अनावश्यक विदेश भ्रमण गर्ने र विमानस्थल VIP कक्ष दुरुपयोग रोक्ने पारदर्शी प्रोटोकल नियम लेख्नुहोस् ।',
      introduction:
        'कूटनीतिक राहदानी र विशेष सुविधा राज्यको आधिकारिक प्रतिनिधित्वका लागि मात्र हुन्, व्यक्तिगत रवाफ वा भन्सार छुटका लागि होइनन् ।',
      sections: [
        [
          '१. प्रोटोकल विकृति',
          'कार्यकाल सकिँदा राहदानी फिर्ता नगर्नु, असम्बन्धित परिवारजनमा VIP कक्ष दुरुपयोग र राज्यकोषबाट नतिजाविहीन भ्रमण प्रमुख गुनासा हुन् ।',
        ],
        [
          '२. स्वचालित डिजिटल खारेजी र भ्रमण पारदर्शिता',
          'पद समाप्त भएकै दिन अध्यागमन प्रणालीमा **रातो/विशेष राहदानी स्वतः निष्क्रिय (Auto-Deactivate)** हुने प्रविधि जोडी सरकारी भ्रमणको पूर्ण खर्च १५ दिनभित्र सार्वजनिक गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'अध्यागमनमै स्वचालित निष्क्रियता र खर्च प्रकाशनले राज्यको कूटनीतिक गरिमा र मितव्ययिता दुवै जोगाउँछ ।',
    },
    rubric: [
      ['Flagged retained expired diplomatic passports and junket/VIP lounge abuse.', 'म्याद सकिएको रातो पासपोर्ट र VIP दुरुपयोग देखाइएको ।'],
      ['Proposed automated immigration deactivation upon tenure exit plus cost disclosure.', 'कार्यकाल समाप्तिमा स्वतः निष्क्रियता र भ्रमण खर्च प्रकाशन सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2526',
    subject: 'Comparative Governance & Global Lessons',
    marks: 5,
    sourceTitle: 'GovLabs & Regulatory Sandboxes for Fintech, AgroTech & Telehealth',
    sourcePath: GG_PDF,
    en: {
      title: 'Using Public Sector Innovation Labs & Regulatory Sandboxes to Unlock Nepali Startups',
      question:
        'Rigid nineteenth-century licensing rules block Nepali startups piloting drone medicine delivery in remote hills, digital micro-lending, or telehealth prescriptions. Explain how Regulatory Sandboxes unlock safe innovation.',
      introduction:
        'Waiting five years for parliamentary amendments kills startups; bounded Regulatory Sandboxes test breakthroughs safely in real time.',
      sections: [
        [
          '1. Licensing Deadlock Against Tech Pioneers',
          'Startups sit caught between NRB, NTA, CAAN, and DDA circulars declaring new tech neither explicitly allowed nor banned.',
        ],
        [
          '2. Time-Bounded Regulatory Sandboxes',
          'Authorize **NRB, NTA, CAAN, and MoHP Joint Sandboxes** granting 12-month controlled trial waivers (*e.g., BVLOS medical drones in Jumla or AI triage clinics*) under strict consumer-loss caps before writing permanent regulations.',
        ],
      ],
      conclusion:
        'Controlled Regulatory Sandboxes let Nepal pioneer Himalayan drone logistics and fintech safely rather than exporting talent abroad.',
    },
    ne: {
      title: 'नेपाली स्टार्टअप र प्रविधि नवप्रवर्तनका लागि ‘नियामकीय स्यान्डबक्स’ (Regulatory Sandbox)',
      question:
        'पुराना इजाजत नियमले दुर्गममा मेडिकल ड्रोन, डिजिटल सूक्ष्म कर्जा वा टेलिहेल्थ सेवा परीक्षण गर्न रोकिरहँदा ‘नियामकीय स्यान्डबक्स’ र सरकारी नवप्रवर्तन प्रयोगशालाले कसरी निकास दिन्छ ? लेख्नुहोस् ।',
      introduction:
        'नयाँ प्रविधि आउँदा ऐन संशोधन कुर्न ५ वर्ष लाग्दा स्वदेशी स्टार्टअप पलायन हुने भएकाले सीमित जोखिममा परीक्षण अनुमति दिनु आधुनिक नियमन हो ।',
      sections: [
        [
          '१. इजाजत जडताको बाधा',
          'नयाँ डिजिटल वा ड्रोन सेवा कुन मन्त्रालयको नियममा पर्छ भन्ने अस्पष्टताले वैधानिक परीक्षण नै अवरुद्ध हुने गरेको छ ।',
        ],
        [
          '२. समय–सीमित नियामकीय स्यान्डबक्स',
          'राष्ट्र बैंक, उड्डयन प्राधिकरण र स्वास्थ्य मन्त्रालयले **उपभोक्ता क्षति सीमाभित्र रही १२ महिने नियन्त्रित परीक्षण अनुमति (Sandbox)** दिई सफल नतिजाका आधारमा स्थायी कानुन बनाइनुपर्छ ।',
        ],
      ],
      conclusion:
        'नियामकीय स्यान्डबक्सले उपभोक्ता सुरक्षा नगुमाई नेपालको हिमाली प्रविधि र फिनटेक नवप्रवर्तनलाई स्वदेशमै फुल्ने अवसर दिन्छ ।',
    },
    rubric: [
      ['Identified cross-agency licensing limbo stalling drones/fintech/telehealth.', 'नियामक अस्पष्टताले प्रविधि परीक्षण अड्किएको देखाइएको ।'],
      ['Proposed 12-month capped sandbox waivers informing final statute drafting.', '१२ महिने स्यान्डबक्स परीक्षण र अनुभवमा आधारित नियम सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2527',
    subject: 'Comparative Governance & Global Lessons',
    marks: 5,
    sourceTitle: 'UNSDCF & Aid Fragmentation — Aligning UN Agencies With Country Systems',
    sourcePath: FIN_PDF,
    en: {
      title: 'Aligning UN & International Development Frameworks With Nepal’s Sovereign Red Book',
      question:
        'Dozens of UN agencies and bilateral INGOs run micro-workshops and parallel strategy reports outside Nepalese country financial systems despite Paris/Busan Aid Effectiveness pledges. How should Nepal enforce genuine donor alignment?',
      introduction:
        'True aid partnership strengthens Nepalese ministries and palikas rather than sustaining parallel NGO project empires.',
      sections: [
        [
          '1. Parallel Aid Pitfalls',
          'High expatriate overhead, fragmented training *bhattas*, and uncoordinated district pilots distort civil-service focus.',
        ],
        [
          '2. Country-System Routing & Sunset on Parallel PIUs',
          'Require **100% AMIS On-Budget Disclosure**, route grants predominantly through **Single Treasury Accounts (FCGO/SuTRA)** for agreed sector outcomes (Health/Education SWAps), and wind down parallel Project Implementation Units (PIUs).',
        ],
      ],
      conclusion:
        'Routing donor funds through Nepal’s audited treasury and sector-wide programs converts fragmented charity into sovereign institutional strength.',
    },
    ne: {
      title: 'संयुक्त राष्ट्रसंघ र दातृ सहायतालाई नेपालको रातो किताब र सरकारी प्रणालीमा आबद्ध गर्ने उपाय',
      question:
        'पेरिस–बुसान सहायता प्रभावकारिता प्रतिबद्धताविपरीत दातृ निकाय र INGO हरूले समानान्तर गोष्ठी र बजेटबाहिरका परियोजना चलाउँदा प्रशासनिक विचलन बढेको छ । सरकारी प्रणालीमा जोड्ने उपाय लेख्नुहोस् ।',
      introduction:
        'वैदेशिक सहायताको उद्देश्य दाताको छुट्टै कार्यालय चलाउनु होइन, नेपालका आफ्नै मन्त्रालय र स्थानीय तहको स्थायी क्षमता निर्माण गर्नु हो ।',
      sections: [
        [
          '१. समानान्तर परियोजनाको हानि',
          'विदेशी परामर्शदाता खर्च, भत्तामुखी तालिम र बजेटबाहिरको कार्यान्वयनले सरकारी प्राथमिकता खण्डित पार्दछ ।',
        ],
        [
          '२. एकल कोष र समानान्तर इकाई अन्त्य',
          'सबै सहायता **AMIS र रातो किताबमा अनिवार्य प्रविष्ट** गरी क्षेत्रगत कार्यक्रम (SWAp) मार्फत **सरकारी कोष (FCGO/SuTRA)** बाटै खर्च गर्ने तथा समानान्तर परियोजना एकाइ (PIU) खारेज गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'सरकारी कोष र क्षेत्रगत कार्यक्रममा आधारित सहायताले वैदेशिक सहयोगलाई दिगो संस्थागत पुँजीमा रूपान्तरण गर्दछ ।',
    },
    rubric: [
      ['Critiqued off-budget workshops and parallel PIU overhead losses.', 'बजेटबाहिरका गोष्ठी र समानान्तर PIU खर्चको आलोचना गरिएको ।'],
      ['Recommended mandatory AMIS/Red Book entry and FCGO/SuTRA SWAp routing.', 'AMIS/रातो किताब र सरकारी कोष SWAp मार्ग सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2528',
    subject: 'Comparative Governance & Global Lessons',
    marks: 5,
    sourceTitle: 'Deliberative Mini-Publics & Citizens’ Juries Before Controversial Megaprojects',
    sourcePath: GG_PDF,
    en: {
      title: 'Using *Citizens’ Assemblies* to Build Consensus Around Controversial Dams, Landfills & Highways',
      question:
        'Major national projects—like Nijgadh Airport, Budhigandaki Hydro, or outer ring roads—stall for decades amid polarized court stays and protests. How can *Deliberative Mini-Publics* break social deadlocks?',
      introduction:
        'When technical planners ignore local anxieties until bulldozers arrive, years of court litigation follow inevitably.',
      sections: [
        [
          '1. Limit of Adversarial Hearings',
          'Conventional EIA hearings attract loud organized lobbies talking past each other without shared facts.',
        ],
        [
          '2. Randomly Selected Civic Panels',
          'Convene **Deliberative Citizens’ Assemblies** (60–100 demographically stratified residents of affected valleys) listening calmly to independent geologists, indigenous leaders, and engineers over 4 weekends before finalizing mitigation and resettlement compacts.',
        ],
      ],
      conclusion:
        'Early deliberative citizen panels transform adversarial project hostility into durable social license.',
    },
    ne: {
      title: 'विवादास्पद मेगाप्रोजेक्टमा ‘नागरिक सभा’ (Deliberative Citizens’ Assembly) बाट सामाजिक सहमति',
      question:
        'निजगढ विमानस्थल, बूढीगण्डकी वा ल्यान्डफिल जस्ता ठूला आयोजना विरोध र मुद्दामा वर्षौँ अल्झिने समस्या सुल्झाउन ‘नागरिक विचार–विमर्श सभा’ कसरी उपयोगी हुन्छ ? लेख्नुहोस् ।',
      introduction:
        'डोजर लिएर खेतमा पसेपछि मात्र स्थानीयसँग कुरा गर्दा विरोध चर्कन्छ; आयोजना निर्माणपूर्व तथ्यमा आधारित नागरिक संवाद अपरिहार्य हुन्छ ।',
      sections: [
        [
          '१. परम्परागत सार्वजनिक सुनुवाइको सीमा',
          'औपचारिक सुनुवाइमा दलीय नाराबाजी हुने तर विस्थापित र स्थानीयको वास्तविक चिन्तामा शान्त संवाद नहुने कमजोरी छ ।',
        ],
        [
          '२. छनोटयुक्त नागरिक विमर्श सभा मोडल',
          'प्रभावित क्षेत्रका सबै वर्ग समेटिने **६०–१०० नागरिकको विमर्श सभा** मा स्वतन्त्र भू–गर्भविद् र इन्जिनियरले तथ्य राखी पुनर्वास र लाभ–बाँडफाँड सहमति गरेपछि मात्र आयोजना अघि बढाइनुपर्छ ।',
        ],
      ],
      conclusion:
        'आयोजनापूर्वको सचेत नागरिक विमर्शले दीर्घकालीन अदालती अवरोध अन्त्य गरी स्थानीय अपनत्व दिलाउँछ ।',
    },
    rubric: [
      ['Critiqued polarized formal hearings occurring after project antagonism sets in.', 'विवादपछिका औपचारिक सुनुवाइको असफलता देखाइएको ।'],
      ['Outlined stratified deliberative citizen panels weighing neutral experts early.', 'तथ्यपरक नागरिक विमर्श सभाको प्रक्रिया स्पष्ट पारिएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2529',
    subject: 'Comparative Governance & Global Lessons',
    marks: 5,
    sourceTitle: 'Civil Service Transfer Calendar Predictability (*Sarwa-Badhuwa*)',
    sourcePath: CS_PDF,
    en: {
      title: 'Ending Arbitrary *Sarwa–Badhuwa* Chaos Through Automated Civil Service Transfer Calendars',
      question:
        'Secretaries and ministers spend nearly 30% of administrative energy processing off-season transfer requests (*Sarwa*) and last-minute *Badhuwa* lobbying. Propose an automated transparent HR calendar.',
      introduction:
        'Unpredictable mid-year transfers disrupt public projects and punish honest officials lacking party patrons.',
      sections: [
        [
          '1. Damage of Continuous *Sarwa* Lobbying',
          'District engineers and CDOs move within 4–6 months repeatedly, preventing anyone from owning project execution or *Beruju* audits.',
        ],
        [
          '2. Locked Bhadra–Ashoj Transfer Window & Open Points',
          'Enforce an **immutable annual 30-day Transfer Window (e.g., Bhadra)** managed by a **Digital Transfer Algorithm** ranking hardship-station tenure, health/family grounds, and clean conduct—forbidding off-season transfers outside disciplinary/promotion reasons.',
        ],
      ],
      conclusion:
        'A locked annual algorithm-assisted transfer calendar returns officers’ focus from Singha Durbar corridors back to citizens.',
    },
    ne: {
      title: 'निजामती सेवामा अनियन्त्रित सरुवा–बढुवा अन्त्य र स्वचालित वार्षिक पात्रो प्रणाली',
      question:
        'मन्त्रालयको झण्डै ३०% समय वर्षैभरि चल्ने सरुवाको भनसुनमा बित्दा काम अवरुद्ध हुने गरेको छ । अनुमानयोग्य र स्वचालित सरुवा–बढुवा पात्रो कसरी लागू गर्ने ? लेख्नुहोस् ।',
      introduction:
        'बेमौसमी र भनसुनका आधारमा हुने ४–६ महिने सरुवाले आयोजनाको स्वामित्व र प्रशासनिक जवाफदेहिता ध्वस्त पार्दछ ।',
      sections: [
        [
          '१. अस्थिर सरुवाको हानि',
          'कार्यालय प्रमुख छिटो फेरिँदा बेरुजु फर्स्योट र ठेक्का अनुगमनको जिम्मेवारी कसैले नलिने संस्कृति हुर्किएको छ ।',
        ],
        [
          '२. वर्षको एक निश्चित महिना र डिजिटल अङ्क प्रणाली',
          'बढुवा वा कारबाहीबाहेक **भदौ महिनाको ३० दिने निश्चित झ्याल** मा मात्र दुर्गम सेवा, कार्यअवधि र पारिवारिक आधारको **डिजिटल अङ्क सफ्टवेयर** बाट सरुवा गरी बेमौसमी सरुवा पूर्ण रोकिनुपर्छ ।',
        ],
      ],
      conclusion:
        'अनुमानयोग्य वार्षिक पात्रो र डिजिटल अङ्क प्रणालीले सरुवाको भनसुन समाप्त गरी कर्मचारीलाई कार्यक्षेत्रमा स्थिर बनाउँछ ।',
    },
    rubric: [
      ['Linked continuous 4-6 month turnover to abandoned accountability and lobbying.', 'बेमौसमी छिटो सरुवाले उत्तरदायित्व भङ्ग भएको देखाइएको ।'],
      ['Proposed locked 30-day annual transfer window scored by transparent algorithms.', 'निश्चित ३० दिने वार्षिक झ्याल र डिजिटल सरुवा सूत्र सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2530',
    subject: 'Comparative Governance & Global Lessons',
    marks: 10,
    sourceTitle: 'Cross-Border Digital Sovereignty, Data Localization & Cyber Jurisdiction',
    sourcePath: GG_PDF,
    en: {
      title: 'Crafting Pragmatic Data Localization & Cross-Border Cloud Rules for Nepal',
      question:
        'Should Nepal mandate keeping all citizen, banking, and health data strictly on physical servers inside Nepal (*Hard Data Localization*), or adopt tiered cross-border cloud governance? Weigh security, disaster resilience, and startup costs.',
      introduction:
        'Absolute server nationalism cuts off cheap global AI/cloud scale, yet shipping sovereign citizen biometrics onto unvetted foreign clouds creates intelligence exposure.',
      sections: [
        [
          '1. Trade-Offs of Extreme Localization vs Open Cloud',
          '**Hard Blanket Localization**: Protects data from foreign subpoenas yet cripples startups relying on global AI APIs and risks **single-country seismic disasters** if Kathmandu servers fail without foreign failover.',
        ],
        [
          '2. Tiered Three-Bucket Data Classification',
          '**Tier 1 (Strict Sovereign Domestic + Geo-Redundant Diplomatic Backup)**: National ID biometrics, land titles, defense intelligence, and tax ledgers must reside inside certified Nepali sovereign vaults with encrypted foreign embassy backup.',
          '**Tier 2 (Conditional Mirroring)**: Banking/health records may leverage accredited regional cloud zones provided **real-time domestic mirror logs** remain readable by NRB/courts.',
          '**Tier 3 (Free Flow)**: Non-sensitive commercial e-commerce and R&D data flow globally without barrier.',
        ],
      ],
      conclusion:
        'Three-tier data classification safeguards sovereign national security records while letting Nepal’s IT exporters thrive on global cloud infrastructure.',
    },
    ne: {
      title: 'नेपालमा डाटा सार्वभौमसत्ता र सीमापार क्लाउड डाटा व्यवस्थापन नीति',
      question:
        'नागरिकता, बैंकिङ र स्वास्थ्य डाटा अनिवार्य देशभित्रैको सर्भरमा राख्नुपर्छ (*Data Localization*) कि वर्गीकृत सीमापार क्लाउड खुला राखिनुपर्छ ? सुरक्षा, विपद् र स्टार्टअप लागतका आधारमा विवेचना गर्नुहोस् ।',
      introduction:
        'कठोर डाटा राष्ट्रवादले स्थानीय टेक स्टार्टअप महँगो बनाउँछ भने अनियन्त्रित विदेशी क्लाउडले राष्ट्रिय सुरक्षा जोखिम थप्दछ ।',
      sections: [
        [
          '१. एकपक्षीय नीतिका जोखिम',
          'सबै डाटा नेपालमै बाध्यकारी गर्दा महाभूकम्पमा डाटा नष्ट हुने र स्टार्टअपले विश्वस्तरीय AI/क्लाउड सेवा गुमाउने जोखिम रहन्छ ।',
        ],
        [
          '२. तीन–तह डाटा वर्गीकरण मोडल',
          '**तह १ (अतिसंवेदनशील सार्वभौम डाटा)**: राष्ट्रिय परिचयपत्र, जग्गा, रक्षा र कर अभिलेख अनिवार्य नेपालको सुरक्षित सर्भर र इन्क्रिप्टेड कूटनीतिक ब्याकअपमा राखिनुपर्छ ।',
          '**तह २ र ३**: बैंकिङ/स्वास्थ्यमा नियामकले तत्काल हेर्न मिल्ने घरेलु मिररसहित क्षेत्रीय क्लाउड र सामान्य व्यापारिक/शोध डाटामा **खुला अन्तरदेशीय प्रवाह** अनुमति दिइनुपर्छ ।',
        ],
      ],
      conclusion:
        'तीन–तह वर्गीकरणले संवेदनशील राष्ट्रिय अभिलेख जोगाउँदै नेपालको आइटी निर्यात र डिजिटल नवप्रवर्तनलाई विश्व बजारसँग जोडिराख्दछ ।',
    },
    rubric: [
      ['Weighed foreign-subpoena risk against seismic loss and startup cost of hard localization.', 'कठोर लोकलाइजेसनको भूकम्पीय/स्टार्टअप लागत र सुरक्षा जोखिम तुलना गरिएको ।'],
      ['Designed 3-tier sovereign/mirrored/open cloud classification cleanly.', 'तीन–तह सार्वभौम, मिरर र खुला डाटा वर्गीकरण दिइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2531',
    subject: 'Comparative Governance & Global Lessons',
    marks: 5,
    sourceTitle: 'Global Climate-Vulnerable Debt Swaps & Sovereign Green Finance',
    sourcePath: FIN_PDF,
    en: {
      title: 'Exploring Debt-for-Climate Swaps & Sovereign Green Bonds for Nepal’s Clean Transition',
      question:
        'As climate disasters damage roads and hydro intakes repeatedly, how can Nepal’s Ministry of Finance deploy Debt-for-Climate Swaps and Sovereign Green Bonds responsibly?',
      introduction:
        'Green debt instruments lower borrowing yields only when backed by rigorous, verified environmental impact tracking.',
      sections: [
        [
          '1. Eligibility & Credibility Preconditions',
          'Avoid "greenwashing": global green bond investors discount interest rates only if proceeds fund verifiable **glacial flood mitigation, EV transit grids, or clean hydro transmission** audited annually.',
        ],
        [
          '2. Bilateral Debt-for-Nature Diplomacy',
          'Negotiate **Debt-for-Climate Adaptation Swaps** redirecting bilateral debt repayments directly into domestically monitored **Himalayan Glacial Resilience & Chure Conservation Escrows**.',
        ],
      ],
      conclusion:
        'Credible impact audits turn Nepal’s Himalayan clean-energy profile into lower-cost sovereign green capital.',
    },
    ne: {
      title: 'जलवायु ऋण–सट्टापट्टा (Debt-for-Climate Swap) र हरित बन्ड (Green Bond) शासन',
      question:
        'बाढी र पहिरोको क्षति बढ्दै जाँदा नेपालले वैदेशिक ऋण तिर्नुपर्ने रकम जलवायु अनुकूलनमा मोड्ने ‘ऋण–सट्टापट्टा’ र सार्वभौम हरित बन्डको अवसर कसरी सदुपयोग गर्ने ? लेख्नुहोस् ।',
      introduction:
        'नेपालको स्वच्छ जलविद्युत् र हिमाली संरक्षण छविलाई सस्तो हरित पुँजीमा बदल्न पारदर्शी वातावरणीय लेखापरीक्षण आवश्यक हुन्छ ।',
      sections: [
        [
          '१. हरित आवरण (Greenwashing) बाट जोगिने सर्त',
          'हरित बन्डको रकम नियमित खर्चमा होइन, प्रमाणित **विद्युतीय यातायात, प्रसारण लाइन र हिमताल सुरक्षा** मा मात्र खर्च भएको वार्षिक अडिट गरिनुपर्छ ।',
        ],
        [
          '२. द्विपक्षीय जलवायु ऋण–सट्टापट्टा कूटनीति',
          'द्विपक्षीय ऋणदातासँग वार्ता गरी साँवा–ब्याज भुक्तानीको अंश **चुरे संरक्षण र हिमाली विपद् न्यूनीकरण कोष** मा रूपान्तरण गर्ने सम्झौता अघि बढाइनुपर्छ ।',
        ],
      ],
      conclusion:
        'प्रमाणित हरित खर्च र सक्रिय जलवायु कूटनीतिले बाह्य ऋण बोझलाई हरित अनुकूलन पुँजीमा रूपान्तरण गर्दछ ।',
    },
    rubric: [
      ['Warned against greenwashing and outlined strict impact audit requirements.', 'हरित आवरण जोखिम र प्रमाणित अडिट सर्त स्पष्ट पारिएको ।'],
      ['Connected debt-for-climate swaps cleanly to Himalayan/Chure resilience escrows.', 'चुरे र हिमाली अनुकूलन कोषसँग ऋण–सट्टापट्टा जोडिएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2532',
    subject: 'Comparative Governance & Global Lessons',
    marks: 5,
    sourceTitle: 'Constitutional Inclusion vs Economic-Class Affirmative Action Debate',
    sourcePath: CONST_PDF,
    en: {
      title: 'Refining Affirmative Action (Reservation) Beyond Pure Identity to Socio-Economic Disadvantage',
      question:
        'Periodic Supreme Court rulings and civil-service debates question whether affluent second-generation elites capture reservation quotas meant for genuinely marginalized Dalit, Janajati, Madhesi, and Karnali families. Propose an equitable reform.',
      introduction:
        'Social justice under Article 42 aims to lift historic structural exclusion—not create permanent hereditary privilege for urban elite families.',
      sections: [
        [
          '1. Balancing Group Exclusion & Creamy-Layer Equity',
          'Abandoning identity quotas prematurely ignores persistent caste discrimination; yet ignoring extreme wealth disparities lets urban private-school elites sweep reserved seats ahead of rural Dalit or Madhesi youths.',
        ],
        [
          '2. Two-Pronged Equity Refinement',
          'Follow Supreme Court jurisprudence on **Need-Within-Identity ("Creamy-Layer" & One-Time Usage Limits)**—capping repeat family reservation benefits at promotion/entry—while guaranteeing **Free Residential PSC/STEM Preparation Academies** inside disadvantaged districts.',
        ],
      ],
      conclusion:
        'Combining historic identity redress with creamy-layer fairness and rural coaching puts real disadvantaged youths onto equal footing.',
    },
    ne: {
      title: 'आरक्षण (सकारात्मक विभेद) मा सुधार: ऐतिहासिक वञ्चिति र आर्थिक–सामाजिक न्यायको सन्तुलन',
      question:
        'आरक्षणको लाभ एउटै सम्पन्न परिवारले दोहोर्याएर लिने र वास्तविक दुर्गम–विपन्न वर्ग छुट्ने बहसका सन्दर्भमा समावेशी आरक्षण नीतिलाई अझ न्यायपूर्ण बनाउने उपाय लेख्नुहोस् ।',
      introduction:
        'धारा ४२ को सामाजिक न्यायको मर्म जातीय–क्षेत्रीय संरचनात्मक विभेद अन्त्य गर्नु हो, पुस्ताँैपुस्ताको आन्तरिक अभिजात वर्ग जन्माउनु होइन ।',
      sections: [
        [
          '१. पहिचान र वर्गबीच सन्तुलन',
          'सामाजिक विभेद कायम रहँदा पहिचानमा आधारित आरक्षण हटाउन मिल्दैन तर सहरका महँगा विद्यालय पढेका सम्पन्नले मात्र कोटा लिँदा ग्रामीण दलित र मधेशी युवा पछि पर्दछन् ।',
        ],
        [
          '२. क्रिमी–लेयर र एक–पटक उपयोग सुधार',
          'एउटै व्यक्तिले सेवा प्रवेश र माथिल्लो पदमा **एक–पटक मात्र आरक्षण सुविधा पाउने**, उच्च आर्थिक/पदस्थ वर्गमा **क्रिमी–लेयर सीमा** लागू गर्ने र पिछडिएका जिल्लामा **निःशुल्क आवासीय लोकसेवा तथा STEM तयारी केन्द्र** चलाइनुपर्छ ।',
        ],
      ],
      conclusion:
        'एक–पटक उपयोग नियम र ग्रामीण निःशुल्क तयारी केन्द्रले आरक्षणलाई वास्तविक भुइँतहका वञ्चित युवामुखी बनाउँछ ।',
    },
    rubric: [
      ['Balanced anti-caste structural necessity against urban creamy-layer capture.', 'ऐतिहासिक विभेद सम्बोधन र सहरी क्रिमी–लेयर कब्जाबीच सन्तुलन देखाइएको ।'],
      ['Proposed one-time usage caps, need-within-identity screening, and district prep hubs.', 'एक–पटक सुविधा सीमा र जिल्लास्तरीय निःशुल्क तयारी सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2533',
    subject: 'Comparative Governance & Global Lessons',
    marks: 5,
    sourceTitle: 'Right to Employment (Art. 33) vs Fiscal Limits on Justiciability',
    sourcePath: CONST_PDF,
    en: {
      title: 'Enforceability Limits of Socio-Economic Rights: Article 33 Employment Guarantee',
      question:
        'Can an unemployed graduate directly sue the Supreme Court demanding a government job under Article 33’s Fundamental Right to Employment? Explain the legal mechanics of Nepal’s Directive Principles vs Enforceable Social Rights.',
      introduction:
        'Nepal’s 2072 Constitution boldly elevated housing, food, health, and employment from directive principles into Fundamental Rights—tempered by statutory implementation laws.',
      sections: [
        [
          '1. Statutory Mediation (*"As Provided by Law"*)',
          'Under Art. 33 and the Right to Employment Act 2075, citizens cannot demand specific permanent civil-service posts directly by writ; rather, registered unemployed citizens acquire a statutory claim to **100 days of minimum wage work or 50% subsistence allowance** via local *Rojgar Kendras*.',
        ],
        [
          '2. Beyond Cash Allowance Toward Skill Placement',
          'Strengthen legal enforcement by transforming statutory minimum-work guarantees toward accredited **vocational placement stipends** matched with private industry rather than unsustainable unemployment doles.',
        ],
      ],
      conclusion:
        'Socio-economic rights enforce statutory safety floors and fair non-discriminatory access—best realized via productive job-matching rather than endless cash doles.',
    },
    ne: {
      title: 'रोजगारीको मौलिक हक (धारा ३३): ‘कानुनबमोजिम’ को न्यायिक प्रवर्तनीयता र सीमा',
      question:
        'धारा ३३ ले रोजगारीलाई मौलिक हक बनाएकै आधारमा बेरोजगार युवाले सोझै अदालतबाट सरकारी जागिर दिलाउन माग गर्न मिल्छ कि मिल्दैन ? सामाजिक–आर्थिक हकको प्रवर्तनीयता स्पष्ट पार्नुहोस् ।',
      introduction:
        'विश्वकै दुर्लभ प्रगतिशील व्यवस्थाका रूपमा विसं २०७२ को संविधानले रोजगार, खाद्य र आवासलाई मौलिक हकमा राखे पनि कार्यान्वयन राज्यको कानुनी संरचनामा आधारित हुन्छ ।',
      sections: [
        [
          '१. ‘कानुनबमोजिम’ को अर्थ र रोजगारी ऐन २०७५',
          'रोजगारी हक ऐन २०७५ अनुसार नागरिकले रिटमार्फत स्थायी सरकारी जागिर माग्न नसके पनि **स्थानीय रोजगार केन्द्रमा सूचीकृत भई वर्षमा न्यूनतम १०० दिनको काम वा निर्वाह भत्ता** दाबी गर्ने वैधानिक हक राख्दछन् ।',
        ],
        [
          '२. भत्ताभन्दा सीपमूलक आबद्धता',
          'राज्यको वित्तीय दिगोपनका लागि यो हकलाई अनुत्पादक निर्वाह भत्ताको साटो **प्रमाणित सीप तालिम र निजी उद्योगमा रोजगारी मिलान** तर्फ केन्द्रित गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'सामाजिक–आर्थिक हकले भेदभावरहित न्यूनतम सुरक्षा सुनिश्चित गर्दछन् जसको दिगो समाधान सीप र उत्पादनशील रोजगार हो ।',
    },
    rubric: [
      ['Explained statutory mediation of Art. 33 via the 2075 Act (100 days/subsistence).', 'धारा ३३ र ऐन २०७५ को १०० दिने काम/भत्ता संयन्त्र स्पष्ट पारिएको ।'],
      ['Advocated shifting minimum guarantees toward skill-matched private employment.', 'भत्ताभन्दा सीप–आधारित निजी रोजगारी मिलान सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2534',
    subject: 'Comparative Governance & Global Lessons',
    marks: 5,
    sourceTitle: 'Comparative Local Governance — Citizen Assemblies & Open Budget Scorecards',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Measuring Local Democratic Maturity Through Independent Municipal Governance Scorecards',
      question:
        'Beyond LISA self-assessments, what independent citizen-verified indicators best measure whether a Nepali municipality is maturing democratically? Propose a compact Citizen Governance Scorecard.',
      introduction:
        'Internal bureaucratic checklists miss whether local democracy actually respects women, youth, and taxpayers at ward counters.',
      sections: [
        [
          '1. Limits of Official Self-Grading',
          'Municipalities game paperwork indicators (*filing minutes late*) to inflate LISA scores without improving actual public services.',
        ],
        [
          '2. Five-Indicator Citizen Governance Scorecard',
          'Track: (1) **% Public Hearing Queries Resolved Within 30 Days**; (2) **On-Time Ashadh Budget Transparency**; (3) **Average Waiting Time for Ward/Tax Certificates**; (4) **Youth/Dalit/Female Direct Procurement Participation**; and (5) **Non-Partisan *Nyayik Samiti* Satisfaction Rate**.',
        ],
      ],
      conclusion:
        'Independent citizen-surveyed governance scorecards keep local mayors accountable between five-year elections.',
    },
    ne: {
      title: 'नागरिक–परीक्षित स्थानीय लोकतन्त्र स्कोरकार्डका पाँच वस्तुनिष्ठ सूचक',
      question:
        'कार्यालयको आन्तरिक स्वमूल्याङ्कनबाहेक नेपाली नगरपालिकाको वास्तविक लोकतान्त्रिक परिपक्वता र जनमुखी सेवा मापन गर्ने पाँच नागरिक–केन्द्रित सूचकहरू लेख्नुहोस् ।',
      introduction:
        'फाइलबद्ध कागजी अङ्कभन्दा नागरिकले दैनिक भोग्ने सेवा समय, सुनुवाइ र पारदर्शिता नै स्थानीय लोकतन्त्रको साँचो कसी हो ।',
      sections: [
        [
          '१. स्वमूल्याङ्कनका सीमा',
          'पालिकाहरूले कागजी माइन्युट मिलाएर आन्तरिक सूचकमा उच्च अङ्क ल्याए पनि सेवाग्राहीको वास्तविक सास्ती घट्न सकेको छैन ।',
        ],
        [
          '२. नागरिक स्कोरकार्डका पाँच सूचक',
          '(१) **सार्वजनिक सुनुवाइमा उठेका गुनासाको ३० दिने समाधान दर**, (२) **असार १० भित्रै बजेट खुला प्रकाशन**, (३) **वडा सिफारिस तथा कर तिर्ने औसत समय**, (४) **सीमान्तकृत/महिला उद्यमको स्थानीय खरिद पहुँच** र (५) **न्यायिक समिति निर्णयप्रति पक्षकारको सन्तुष्टि दर** ।',
        ],
      ],
      conclusion:
        'पाँच वर्षे चुनावबीच स्वतन्त्र नागरिक स्कोरकार्डले स्थानीय सरकारलाई निरन्तर जनउत्तरदायी र सजग राख्दछ ।',
    },
    rubric: [
      ['Critiqued paper-gaming inside official municipal self-assessments.', 'कागजी स्वमूल्याङ्कनको सीमितता देखाइएको ।'],
      ['Formulated five concrete citizen-verified service and equity metrics.', 'पाँच ठोस नागरिक–अनुभूत सेवा र समता सूचक दिइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2535',
    subject: 'Comparative Governance & Global Lessons',
    marks: 10,
    sourceTitle: 'Ten Years Under Nepal’s 2072 Constitution — Comprehensive Governance Assessment',
    sourcePath: CONST_PDF,
    en: {
      title: 'Ten Years of Nepal’s 2072 Constitution: Federalism, Inclusion & Governance Scorecard',
      question:
        'Entering its second decade since promulgation on Ashoj 3, 2072, critically evaluate Nepal’s Constitution across three pillars: (1) Three-Tier Federalism; (2) Inclusive Representation; and (3) Governance & Service Delivery—proposing next-decade priorities.',
      introduction:
        'Nepal’s 2072 Constitution ended prolonged instability by enshrining republicanism, federalism, secularism, and inclusion—yet implementation maturity now faces its decisive second-decade test.',
      sections: [
        [
          '1. Major Constitutional Achievements',
          '**Deepened Grassroots Democracy**: Two successful 753-unit local elections brought over 14,000 elected women—including thousands of Dalit Ward Members—directly into local power.',
          '**Peaceful Institutional Continuity**: Smooth peaceful power transitions across multi-level coalitions and landmark judicial checks defending Parliament and Fundamental Rights.',
        ],
        [
          '2. Persistent Implementation Deficits',
          '**Incomplete Federal Devolution**: Stalled Federal Civil Service, Police, and Education framework statutes trap provinces in center-dependent limbo while frequent coalition switches drain provincial focus.',
          '**Governance & Fiscal Strain**: Rising youth brain drain, stagnant capital spending, cooperative/procurement scandals, and high *Beruju* breed citizen impatience.',
        ],
        [
          '3. Second-Decade Reform Priorities',
          'Complete all pending Schedule 6/7/9 **Federalism Framework Laws** cleanly, prune central *Darbandi* bloat, automate e-governance DPI counters to crush *Bichauliya*, and pivot economic governance ruthlessly toward **jobs, clean hydro exports, and meritocratic delivery**.',
        ],
      ],
      conclusion:
        'Nepal does not need to discard its hard-won 2072 Constitution; it needs courageous statutory completion, clean coalition ethics, and disciplined administrative execution.',
    },
    ne: {
      title: 'नेपालको संविधान २०७२ को एक दशक: सङ्घीयता, समावेशिता र सुशासनको समग्र समीक्षा',
      question:
        'असोज ३, २०७२ मा जारी संविधान दोस्रो दशकमा प्रवेश गर्दै गर्दा सङ्घीयता, समावेशी प्रतिनिधित्व र सेवा प्रवाह–सुशासनका उपलब्धि र अधुरा पक्षको आलोचनात्मक मूल्याङ्कन गर्दै आगामी प्राथमिकता लेख्नुहोस् ।',
      introduction:
        'लामो राजनीतिक सङ्क्रमण अन्त्य गर्दै गणतन्त्र, सङ्घीयता, धर्मनिरपेक्षता र समावेशी लोकतन्त्र संस्थागत गरेको संविधान २०७२ अब कार्यान्वयनको निर्णायक परिपक्वता चरणमा छ ।',
      sections: [
        [
          '१. ऐतिहासिक संवैधानिक उपलब्धि',
          'दुईपटक ७५३ स्थानीय तहको सफल निर्वाचन, १४ हजारभन्दा बढी महिला र हजारौँ दलित महिलाको निर्णायक तहमा प्रवेश तथा अदालतको सक्रिय संवैधानिक संरक्षण उल्लेखनीय उपलब्धि हुन् ।',
        ],
        [
          '२. अधुरा कार्यान्वयन पक्ष',
          'सङ्घीय निजामती, प्रहरी र शिक्षा ऐनको वर्षौँको ढिलाइले प्रदेश–स्थानीय स्वायत्तता अधुरो रहनु, प्रदेशमा छिटो सरकार ढल्नु, युवा पलायन र सुशासन–बेरुजु सङ्कट मुख्य कमजोरी हुन् ।',
        ],
        [
          '३. दोस्रो दशकको कार्यसूची',
          'बाँकी साझा **सङ्घीयता कार्यान्वयन ऐन तत्काल पूरा गर्ने**, केन्द्रको अनावश्यक प्रशासनिक बोझ घटाउने, बिचौलियामुक्त डिजिटल सेवा विस्तार र अर्थतन्त्रलाई **रोजगारी, हरित ऊर्जा र मेरिट–आधारित सुशासन** तर्फ मोड्नु आजको मुख्य प्राथमिकता हो ।',
        ],
      ],
      conclusion:
        'नेपालको सङ्कट संविधानको विकल्प खोज्नुमा होइन, बरु २०७२ को संविधानका बाँकी कानुन पूरा गरी इमानदार सुशासन र आर्थिक परिणाम दिनुमा समाधान निहित छ ।',
    },
    rubric: [
      ['Balanced historic local/inclusion gains against stalled federal laws and governance decay.', 'ऐतिहासिक समावेशी/स्थानीय उपलब्धि र अधुरा ऐन–सुशासन चुनौती सन्तुलित देखाइएको ।'],
      ['Set clear second-decade agenda: complete federal statutes, digital DPI, and job-first governance.', 'दोस्रो दशकको ठोस कार्यसूची (बाँकी ऐन, डिजिटल सेवा र रोजगारी सुशासन) दिइएको ।'],
    ],
  }),
];
