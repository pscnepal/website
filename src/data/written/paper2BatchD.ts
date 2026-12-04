import { p2Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';
const FED_PDF = '/materials/nepal-parichaya-federal-structure.pdf';
const GG_PDF = '/materials/good-governance-act-2064.pdf';
const LGOA_PDF = '/materials/local-government-operation-act-2074.pdf';
const CS_PDF = '/materials/civil-service-act-2049.pdf';

export const PAPER_2_BATCH_D_QUESTIONS: WrittenQuestion[] = [
  p2Q({
    id: 'PSC-WR-2088',
    subject: 'Citizenship & Constitutional Rights',
    marks: 10,
    sourceTitle: 'Constitution of Nepal 2072 (Arts. 11–12) & Nepal Citizenship Act',
    sourcePath: CONST_PDF,
    en: {
      title: 'Citizenship by Descent, Mother’s Name Identity & Preventing Statelessness (Arts. 11–12)',
      question:
        'Critically analyze Articles 11 and 12 of the Constitution of Nepal 2072 regarding citizenship by descent through either parent, maternal identity recognition, and lingering statutory/administrative barriers that create risks of de facto statelessness.',
      introduction:
        'Single and sovereign federal Nepali citizenship under Part 2 anchors every citizen’s legal personality, voting right, property ownership, and state protection.',
      sections: [
        [
          '1. Constitutional Architecture (Arts. 11 & 12)',
          'Equality with residual hurdles: Article 12 explicitly entitles a person to obtain citizenship with gender identity by descent in the name of either father or mother; Article 11(2)(b) grants citizenship by descent if either parent is a Nepali citizen at birth, yet Article 11(5) imposes a harsher "unidentified father" condition when a Nepali mother’s foreign spouse is absent or unacknowledged.',
        ],
        [
          '2. Administrative Barriers & Statelessness Prevention Reforms',
          'Standardize District Administration Office (DAO) SOPs so single mothers’ sworn declarations suffice without humiliating paternity investigations, guarantee birth-registration-to-citizenship linkage for children of foundlings/orphans (Art. 11(4)), and repeal discriminatory naturalized-citizenship gaps between foreign spouses.',
        ],
      ],
      conclusion:
        'Replacing patriarchal administrative suspicion with faithful execution of Articles 11–12 eliminates de facto statelessness while preserving national security.',
    },
    ne: {
      title: 'वंशजको नागरिकता, आमाको नामबाट पहिचान र राज्यविहीनताको जोखिम (धारा ११–१२)',
      question:
        'नेपालको संविधान २०७२ को धारा ११ र १२ अन्तर्गत आमा वा बाबुमध्ये कुनै एकको नामबाट वंशजको नागरिकता पाउने संवैधानिक व्यवस्थाको समीक्षा गर्दै व्यवहारमा देखिने राज्यविहीनताको जोखिम हटाउने कानुनी र प्रशासनिक सुधार प्रस्तुत गर्नुहोस् ।',
      introduction:
        'संविधानको भाग २ ले समान र एकल सङ्घीय नागरिकताको व्यवस्था गरे पनि कार्यविधिगत अवरोधका कारण हजारौँ युवा नागरिकताविहीन हुने अवस्था सिर्जना भएको छ ।',
      sections: [
        [
          '१. संवैधानिक प्रावधान (धारा ११ र १२)',
          'धारा १२ ले आमा वा बाबुको नामबाट लैङ्गिक पहिचानसहितको नागरिकता सुनिश्चित गरेको छ भने धारा ११(२)(ख) ले जन्म हुँदा बाबु वा आमा नेपाली भए वंशज नागरिकता मिल्ने भनेको छ; तर धारा ११(५) को "बाबुको पहिचान नभएको" स्वघोषणा र वैवाहिक अङ्गीकृत प्रावधानमा असमानता बाँकी छ ।',
        ],
        [
          '२. राज्यविहीनता अन्त्य गर्ने प्रशासनिक सुधार',
          'जिल्ला प्रशासन कार्यालयमा आमाको स्वघोषणालाई अपमानजनक केरकारबिना स्वीकार गर्ने एकरूप कार्यविधि, अनाथ/बेवारिसे बालबालिकाको जन्मदर्ता–नागरिकता स्वचालित जोडान (धारा ११(४)) र वैवाहिक नागरिकतामा लैङ्गिक समता कायम गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'पितृसत्तात्मक प्रशासनिक शङ्का हटाई धारा ११ र १२ को अक्षरशः पालना गर्दा राष्ट्रिय सुरक्षासँगै राज्यविहीनता अन्त्य हुन्छ ।',
    },
    rubric: [
      ['Analyzed Art. 12 maternal-name guarantee alongside Art. 11(5) asymmetry.', 'धारा १२ को आमाको नाम र धारा ११(५) को विभेदकारी पक्ष विश्लेषण गरिएको ।'],
      ['Proposed standardized DAO self-declaration SOPs and foundling birth-to-citizenship linkage.', 'प्रशासनिक केरकार अन्त्य र अनाथ नागरिकता सरलीकरण सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2089',
    subject: 'Diaspora & Constitutional Law',
    marks: 5,
    sourceTitle: 'Constitution of Nepal 2072 (Art. 14) & Citizenship Amendment',
    sourcePath: CONST_PDF,
    en: {
      title: 'Non-Resident Nepali (NRN) Citizenship (Art. 14): Scope, Rights & Limits',
      question:
        'Explain the eligibility and constitutional scope of Non-Resident Nepali (NRN) citizenship under Article 14, detailing how it separates economic, social, and cultural rights from political voting and public-office eligibility.',
      introduction:
        'Recognizing global Nepali talent and diaspora capital, Article 14 created a specialized NRN citizenship category bridging homeland ties without permitting dual political allegiance.',
      sections: [
        [
          '1. Constitutional Eligibility & Economic-Cultural Scope',
          'Persons residing outside SAARC nations who previously held (or whose parents/grandparents held) Nepali citizenship and later acquired foreign nationality may receive NRN citizenship—granting equal economic rights (property inheritance, investment, banking), social, and cultural rights.',
        ],
        [
          '2. Exclusion of Political Rights & Operational Implementation',
          'Excludes voting rights, candidacy in federal/provincial/local elections, and constitutional or civil-service appointments; clear Land Revenue (*Malpot*) and NRB repatriation directives are needed so NRN cards work seamlessly across banks and courts.',
        ],
      ],
      conclusion:
        'Harmonizing land, banking, and visa rules with Article 14 converts symbolic NRN citizenship into productive diaspora investment.',
    },
    ne: {
      title: 'गैरआवासीय नेपाली नागरिकता (धारा १४): आर्थिक–सामाजिक अधिकार र राजनीतिक सीमा',
      question:
        'संविधानको धारा १४ बमोजिमको गैरआवासीय नेपाली नागरिकता पाउने योग्यता र क्षेत्राधिकार स्पष्ट पार्दै यसले आर्थिक, सामाजिक तथा सांस्कृतिक अधिकारलाई राजनीतिक अधिकारबाट कसरी अलग राखेको छ, व्याख्या गर्नुहोस् ।',
      introduction:
        'विदेशमा रहेका नेपाली मूलका नागरिकको पुँजी, सीप र ज्ञान स्वदेशमा जोड्न धारा १४ ले सार्क राष्ट्रबाहेकका प्रवासीका लागि गैरआवासीय नागरिकताको व्यवस्था गरेको हो ।',
      sections: [
        [
          '१. योग्यता र आर्थिक–सांस्कृतिक अधिकार',
          'स्वयं वा बाबुआमा/बाजेबज्यै नेपाली भई सार्कबाहेकका देशको नागरिकता लिएका व्यक्तिले प्राप्त गर्ने यो नागरिकताले सम्पत्ति, लगानी, सामाजिक तथा सांस्कृतिक अधिकार उपभोग गर्न दिन्छ ।',
        ],
        [
          '२. राजनीतिक अधिकारको सीमा र कार्यान्वयन',
          'यसले मताधिकार, निर्वाचन उम्मेदवारी तथा संवैधानिक/सरकारी पदको अधिकार दिँदैन; मालपोत, बैङ्किङ र मुनाफा फिर्ता निर्देशिका स्पष्ट पार्दा मात्र लगानी सहज हुन्छ ।',
        ],
      ],
      conclusion:
        'मालपोत र बैङ्किङ कार्यविधिमा एकरूपता ल्याउँदा धारा १४ ले प्रवासी पुँजी भित्र्याउन ठोस योगदान गर्दछ ।',
    },
    rubric: [
      ['Stated non-SAARC ancestry eligibility and economic/social/cultural scope under Art. 14.', 'सार्कबाहेक योग्यता र आर्थिक–सामाजिक–सांस्कृतिक अधिकार स्पष्ट गरिएको ।'],
      ['Clarified exclusion of voting/public office plus banking/Malpot implementation alignment.', 'राजनीतिक अधिकार नहुने र मालपोत/बैङ्किङ समन्वय आवश्यक रहेको सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2090',
    subject: 'Fundamental Rights & Liberty',
    marks: 5,
    sourceTitle: 'Constitution of Nepal 2072 (Arts. 17 & 23)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Preventive Detention (Art. 23) vs Personal Liberty: Constitutional Safeguards Against Abuse',
      question:
        'Examine Article 23’s constitutional checks on preventive detention—detaining persons without trial to avert threats to sovereignty or public order—and explain how habeas corpus writs curb executive misuse.',
      introduction:
        'Preventive detention suspends ordinary criminal-trial protections before any crime occurs, demanding strict judicial and procedural guardrails to prevent authoritarian abuse.',
      sections: [
        [
          '1. Constitutional Limits Under Article 23',
          'Permissible only when an immediate threat exists to Nepal’s sovereignty, integrity, or law and order—requiring written grounds to the detainee, immediate family notification (Art. 23(2)), strict maximum statutory time limits, and mandatory review by an independent Advisory Board.',
        ],
        [
          '2. Compensation & Habeas Corpus Oversight',
          'If detention proves unlawful or malicious, Article 23(3) entitles the victim to compensation; High Courts and the Supreme Court actively scrutinize executive satisfaction via *Habeas Corpus* writs to strike down vague or political detentions.',
        ],
      ],
      conclusion:
        'Strict grounds disclosure, independent review boards, and swift habeas corpus writs ensure preventive detention stays an extraordinary exception.',
    },
    ne: {
      title: 'निवारक नजरबन्दविरुद्धको हक (धारा २३) र बन्दीप्रत्यक्षीकरणको सुरक्षा कवच',
      question:
        'नेपालको संविधानको धारा २३ मा रहेको निवारक नजरबन्दसम्बन्धी संवैधानिक सीमा र सुरक्षा व्यवस्था व्याख्या गर्दै कार्यपालिकाको सम्भावित दुरुपयोग रोक्न बन्दीप्रत्यक्षीकरण रिटको भूमिका विश्लेषण गर्नुहोस् ।',
      introduction:
        'अपराध प्रमाणित हुनुअघि नै शङ्काका भरमा थुनामा राख्ने निवारक नजरबन्द व्यक्तिगत स्वतन्त्रतामाथिको कठोर अपवाद भएकाले कडा संवैधानिक नियन्त्रण आवश्यक हुन्छ ।',
      sections: [
        [
          '१. धारा २३ का संवैधानिक सर्तहरू',
          'सार्वभौमसत्ता, अखण्डता वा सार्वजनिक शान्तिमा तत्काल खतरा भए मात्र राख्न पाइने; थुनुवाको परिवारलाई तुरुन्त जानकारी दिनुपर्ने (धारा २३(२)) र लिखित कारणसहित निश्चित अवधि तोकिनुपर्दछ ।',
        ],
        [
          '२. क्षतिपूर्ति र बन्दीप्रत्यक्षीकरण निगरानी',
          'गैरकानुनी वा बदनियतपूर्ण नजरबन्द प्रमाणित भए पीडितलाई क्षतिपूर्तिको हक (धारा २३(३)) छ र सर्वोच्च/उच्च अदालतले बन्दीप्रत्यक्षीकरण रिटमार्फत गोश्वारा राजनीतिक थुना बदर गर्दछन् ।',
        ],
      ],
      conclusion:
        'लिखित कारण, स्वतन्त्र पुनरावलोकन र सक्रिय बन्दीप्रत्यक्षीकरण न्यायिक निगरानीले निवारक नजरबन्दको दुरुपयोग रोक्दछ ।',
    },
    rubric: [
      ['Listed Art. 23 threshold, family notification, grounds disclosure, and compensation.', 'धारा २३ को तत्काल खतरा सर्त, परिवार सूचना, कारण र क्षतिपूर्ति समेटिएको ।'],
      ['Highlighted active judicial scrutiny through habeas corpus against vague detention.', 'बन्दीप्रत्यक्षीकरण रिटमार्फत स्वेच्छाचारी थुना बदर हुने भूमिका स्पष्ट पारिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2091',
    subject: 'Criminal Justice & Constitutional Protections',
    marks: 5,
    sourceTitle: 'Constitution of Nepal 2072 (Arts. 20(6) & 45)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Constitutional Protection Against Exile (Art. 45) & Double Jeopardy (Art. 20(6))',
      question:
        'Explain the rationale and legal scope of Nepal’s constitutional prohibitions on exiling any citizen (Article 45) and subjecting anyone to Double Jeopardy (Article 20(6)), distinguishing criminal retrials from departmental disciplinary proceedings.',
      introduction:
        'Both banishment from one’s homeland and endless state re-prosecution for the same offense reflect historical tyrannies explicitly outlawed by Nepal’s Bill of Rights.',
      sections: [
        [
          '1. Right Against Exile (Art. 45)',
          'Zero citizen banishment: No citizen may be deported, stripped of domicile, or exiled abroad regardless of offense severity—affirming sovereign responsibility to try and rehabilitate citizens domestically and protecting citizens from arbitrary extradition without due treaty safeguards.',
        ],
        [
          '2. Protection Against Double Jeopardy (Art. 20(6))',
          'Prohibits prosecuting or punishing a person twice for the *same offense* in criminal courts after final acquittal or conviction; however, administrative/departmental disciplinary action under the Civil Service Act does not trigger criminal double jeopardy unless statutorily barred.',
        ],
      ],
      conclusion:
        'Absolute protection against exile and precise double-jeopardy boundaries preserve human dignity and legal finality in justice delivery.',
    },
    ne: {
      title: 'देश निकालाविरुद्धको हक (धारा ४५) र दोहोरो सजायविरुद्धको संरक्षण (धारा २०(६))',
      question:
        'संविधानको धारा ४५ को देश निकालाविरुद्धको हक र धारा २०(६) को दोहोरो खतराविरुद्धको हक (Double Jeopardy) को कानुनी क्षेत्राधिकार स्पष्ट पार्दै फौजदारी र विभागीय कारबाहीबीचको भिन्नता छुट्याउनुहोस् ।',
      introduction:
        'नागरिकलाई मातृभूमिबाट लखेट्ने र एउटै कसुरमा पटक–पटक मुद्दा चलाएर प्रताडित गर्ने राज्य–शक्तिको दुरुपयोग रोक्न संविधानले यी दुई ग्यारेन्टी प्रदान गरेको छ ।',
      sections: [
        [
          '१. देश निकालाविरुद्धको हक (धारा ४५)',
          'जुनसुकै गम्भीर कसुर भए पनि कुनै नागरिकलाई देश निकाला (Exile) गर्न पाइँदैन; राज्यले आफ्नै कानुनी प्रणालीभित्र पुर्पक्ष र सुधारको दायित्व लिनुपर्दछ ।',
        ],
        [
          '२. दोहोरो सजाय निषेध र विभागीय कारबाही (धारा २०(६))',
          'अन्तिम फैसला भइसकेको एउटै फौजदारी कसुरमा पुनः मुद्दा चलाउन वा सजाय गर्न पाइँदैन; तर सेवा अनुशासन भङ्गसम्बन्धी विभागीय कारबाही फौजदारी दोहोरो सजाय मानिँदैन ।',
        ],
      ],
      conclusion:
        'देश निकालामाथिको पूर्ण प्रतिबन्ध र दोहोरो सजायको स्पष्ट सीमाले न्यायिक निश्चिन्तता र मानवीय मर्यादा कायम राख्दछ ।',
    },
    rubric: [
      ['Explained absolute citizen protection against banishment under Art. 45.', 'धारा ४५ अन्तर्गत नागरिकलाई देश निकाला गर्न नपाइने पूर्ण हक स्पष्ट गरिएको ।'],
      ['Distinguished Art. 20(6) criminal double jeopardy from administrative disciplinary action.', 'धारा २०(६) को फौजदारी दोहोरो सजाय निषेध र विभागीय कारबाही छुट्याइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2092',
    subject: 'Separation of Powers & Parliament',
    marks: 5,
    sourceTitle: 'Constitution of Nepal 2072 (Arts. 103, 105 & 128)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Parliamentary Summons Power vs Judicial Sub Judice & Contempt Boundaries',
      question:
        'Analyze the constitutional friction when parliamentary committees summon officials or deliberate on matters pending before courts, referencing Article 105’s restriction on discussing sub judice cases and Article 128(4) contempt powers.',
      introduction:
        'Comity between Parliament and the Judiciary requires each branch to exercise oversight vigorously without encroaching on the other’s constitutional domain.',
      sections: [
        [
          '1. Parliamentary Oversight vs Sub Judice Rule (Art. 105)',
          'Parliamentary committees enjoy sweeping authority under Article 103 to summon Ministers, Secretaries, and records—yet Article 105 prohibits parliamentary debate on matters *sub judice* in any Nepali court so legislative pressure never sways judicial impartiality.',
        ],
        [
          '2. Respecting Judicial Finality & Institutional Comity',
          'Once a court delivers a verdict, committees may examine *policy gaps* or draft corrective amendments prospectively without retrying individual facts or issuing counter-directives that defy court orders (enforceable via contempt under Art. 128(4)).',
        ],
      ],
      conclusion:
        'Maintaining strict sub judice restraint while using post-judgment policy inquiry safeguards both separation of powers and legislative oversight.',
    },
    ne: {
      title: 'संसदीय समितिको बोलावट अधिकार बनाम विचाराधीन मुद्दा (Sub Judice) र अदालतको अवहेलना',
      question:
        'संसदीय समितिहरूले अदालतमा विचाराधीन विषयमा अधिकारी बोलाउने र निर्देशन दिने क्रममा देखिने संवैधानिक टकरावको विश्लेषण गर्दै धारा १०५ र धारा १२८(४) बीचको सन्तुलन स्पष्ट पार्नुहोस् ।',
      introduction:
        'विधायिका र न्यायपालिकाबीचको शक्ति सन्तुलन कायम राख्न एक अर्काको संवैधानिक कार्यक्षेत्रप्रति पारस्परिक सम्मान अपरिहार्य हुन्छ ।',
      sections: [
        [
          '१. संसदीय निगरानी र विचाराधीन मुद्दाको सीमा (धारा १०५)',
          'धारा १०३ ले समितिलाई मन्त्री–सचिव र कागजात झिकाउने अधिकार दिए पनि धारा १०५ ले अदालतमा विचाराधीन मुद्दा (Sub Judice) बारे संसद्मा बहस गर्न निषेध गरेको छ ।',
        ],
        [
          '२. न्यायिक आदेशको सम्मान र नीतिगत सुधार',
          'विचाराधीन मुद्दामा समानान्तर सुनुवाइ नगरी फैसलापछि कानुनी छिद्र टाल्ने नीतिगत संशोधन गर्नु उपयुक्त हुन्छ; अदालतको आदेश नमान्दा धारा १२८(४) अन्तर्गत अवहेलना आकर्षित हुन्छ ।',
        ],
      ],
      conclusion:
        'विचाराधीन मुद्दामा संयम र फैसलापछिको नीतिगत सुधारमा सक्रियताले संसदीय सर्वोच्चता र न्यायिक स्वतन्त्रता दुवै जोगाउँछ ।',
    },
    rubric: [
      ['Balanced Art. 103 committee summons power with Art. 105 sub judice restriction.', 'धारा १०३ को निगरानी अधिकार र धारा १०५ को विचाराधीन मुद्दा सीमा सन्तुलन गरिएको ।'],
      ['Noted Art. 128(4) contempt boundary and prospective legislative policy reform.', 'धारा १२८(४) अवहेलना सीमा र नीतिगत कानुनी सुधार मार्ग सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2093',
    subject: 'Federalism & Internal Security',
    marks: 10,
    sourceTitle: 'Constitution Schedule 6 & Police Personnel Adjustment Act 2076',
    sourcePath: FED_PDF,
    en: {
      title: 'Federal-Provincial Police Adjustment & Prison Concurrency: Resolving Security Friction',
      question:
        'Despite Schedule 6 vesting "Provincial Police Administration and Peace and Order" exclusively in Provinces and Nepal Police Adjustment Act 2076 being enacted, provincial police forces remain operational only on paper. Diagnose the structural bottlenecks and propose a cooperative security framework.',
      introduction:
        'Policing lies at the heart of executive credibility; denying provinces operational command over Schedule 6 police undermines constitutional federalism.',
      sections: [
        [
          '1. Constitutional Mandate vs Stalled Adjustment',
          'Schedule 6(1) empowers provinces over provincial policing, while Schedule 7/9 place prisons and inter-provincial crime in shared spheres; yet lingering delays over Kathmandu Valley policing jurisdiction, DSP/SP federal chain-of-command retention, and pension-liability formulas have stalled actual personnel adjustment under the 2076 Act.',
        ],
        [
          '2. Cooperative Multi-Tier Policing Framework',
          'Execute immediate Inspector-and-below integration into Provincial Police while preserving a unified National Police Academy curriculum and standardized forensic/IT crime databases (*Criminal Record System*); clearly demarcate CDO–Provincial Internal Affairs Minister coordination during public-order crises, and establish a Federal–Provincial Crime Intelligence Fusion Center.',
        ],
      ],
      conclusion:
        'Operationalizing Provincial Police alongside shared national forensic standards and clear CDO coordination satisfies both constitutional autonomy and national security.',
    },
    ne: {
      title: 'सङ्घ–प्रदेश प्रहरी समायोजन र कारागार व्यवस्थापन: सुरक्षा सङ्घीयताका गाँठा र समाधान',
      question:
        'संविधानको अनुसूची ६ ले प्रदेश प्रहरी र शान्तिसुरक्षाको एकल अधिकार प्रदेशलाई दिए पनि प्रहरी समायोजन ऐन २०७६ अझै कार्यान्वयनमा आउन सकेको छैन । अवरोधका कारण पहिचान गर्दै सहकारितामूलक सुरक्षा ढाँचा प्रस्ताव गर्नुहोस् ।',
      introduction:
        'शान्तिसुरक्षा बिना प्रादेशिक कार्यपालिका अधिकारविहीन हुने हुँदा प्रहरी समायोजन सङ्घीयता कार्यान्वयनको मुख्य परीक्षा बनेको छ ।',
      sections: [
        [
          '१. संवैधानिक व्यवस्था र समायोजन अवरोध',
          'अनुसूची ६(१) मा प्रदेश प्रहरी भए पनि काठमाडौँ उपत्यका सुरक्षा क्षेत्राधिकार, डीएसपी/एसपी कमान्ड चेन, पेन्सन दायित्व र सिडिओको भूमिकामा सङ्घ–प्रदेश मतभेदले समायोजन अड्किएको छ ।',
        ],
        [
          '२. सहकारितामूलक सुरक्षा ढाँचा',
          'प्रहरी निरीक्षक र मुनिको जनशक्ति तत्काल प्रदेशमा समायोजन गर्ने, राष्ट्रिय प्रहरी प्रशिक्षण र साझा अपराध डाटाबेस (CRS) एकीकृत राख्ने तथा प्रजिअ र प्रदेश आन्तरिक मामिला मन्त्रालयबीच स्पष्ट विपद्–दङ्गा समन्वय प्रोटोकल लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्रहरी समायोजन कार्यान्वयन र साझा राष्ट्रिय अपराध डेटा–प्रशिक्षण मानकले प्रादेशिक उत्तरदायित्व र राष्ट्रिय सुरक्षा सँगै बलियो बनाउँछन् ।',
    },
    rubric: [
      ['Diagnosed Schedule 6 mandate vs Valley police, SP chain-of-command, and CDO role bottlenecks.', 'अनुसूची ६ अधिकार र उपत्यका सुरक्षा/कमान्ड/सिडिओ भूमिकाका अवरोध पहिचान गरिएको ।'],
      ['Proposed immediate adjustment with unified training, shared CRS forensics, and crisis protocols.', 'तत्काल समायोजन, एकीकृत तालिम, साझा अपराध डाटाबेस र समन्वय प्रोटोकल सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2094',
    subject: 'Economic Federalism & Internal Market',
    marks: 5,
    sourceTitle: 'Constitution of Nepal 2072 (Art. 236)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Inter-Provincial Trade, Transit & Constitutional Ban on Internal Tariffs (Art. 236)',
      question:
        'Why did Nepal’s Constitution insert Article 236 safeguarding free movement of goods and services across provincial and local boundaries? Evaluate emerging municipal "scrap/agro-gate" levies that risk fragmenting Nepal’s domestic common market.',
      introduction:
        'Federalism fails economically if 753 municipalities and 7 provinces erect highway tax barriers turning one national economy into fragmented toll zones.',
      sections: [
        [
          '1. Constitutional Guarantee of Common Domestic Market (Art. 236)',
          'Article 236 expressly forbids any Province or Local Level from imposing discriminatory customs, transit duties, or physical obstructions on goods, capital, or services moving from one province/municipality to another—preserving a unified single national market.',
        ],
        [
          '2. Curbing Unconstitutional Highway Gates & Local Tolls',
          'Periodic municipal *Dhadha* gates charging highway transit fees on aggregates, herbs, or livestock violate Article 236 and Intergovernmental Fiscal Management Act limits; MoFAGA and Provincial Councils must enforce real-time injunctions and restrict local levies strictly to *origin-based* extraction royalties or registered local market fees.',
        ],
      ],
      conclusion:
        'Strict enforcement of Article 236 against municipal transit tolls lowers supply-chain logistics costs and upholds Nepal’s single market.',
    },
    ne: {
      title: 'अन्तर–प्रदेश व्यापार, पारवहन र आन्तरिक कर निषेध (धारा २३६)',
      question:
        'संविधानको धारा २३६ ले अन्तर–प्रदेश तथा स्थानीय तहबीच वस्तु र सेवाको अबाध ओसारपसार किन सुरक्षित गरेको छ ? राजमार्गमा पालिकाले उठाउने निकासी/ढाट करले राष्ट्रिय बजारमा पार्ने असर मूल्याङ्कन गर्नुहोस् ।',
      introduction:
        'एउटै राष्ट्रिय अर्थतन्त्रलाई ७ प्रदेश र ७५३ पालिकाका भन्सार चौकीमा टुक्रिन नदिन संविधानले आन्तरिक व्यापार स्वतन्त्रताको ग्यारेन्टी गरेको हो ।',
      sections: [
        [
          '१. एकल राष्ट्रिय बजारको संवैधानिक संरक्षण (धारा २३६)',
          'धारा २३६ ले एक प्रदेश वा स्थानीय तहबाट अर्कोमा जाने वस्तु, पुँजी वा सेवामा कुनै पनि भन्सार, मार्ग–कर, अवरोध वा विभेदपूर्ण शुल्क लगाउन पूर्णतः निषेध गरेको छ ।',
        ],
        [
          '२. अनधिकृत राजमार्ग ढाट र कर नियन्त्रण',
          'जडीबुटी, कृषि उपज वा खनिज ढुवानीमा राजमार्ग ढाट राखेर कर उठाउनु धारा २३६ विपरीत हो; स्थानीय कर केवल उत्पत्ति स्थानको रोयल्टी वा दर्तावाल हाटबजार सेवामा मात्र सीमित गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'धारा २३६ को कडाइका साथ पालनाले आन्तरिक ढुवानी लागत घटाई राष्ट्रिय एकल बजार सुदृढ गर्दछ ।',
    },
    rubric: [
      ['Explained Art. 236 single-market guarantee against inter-tier transit barriers.', 'धारा २३६ को अबाध आन्तरिक बजार र पारवहन निषेध व्याख्या गरिएको ।'],
      ['Critiqued highway toll gates and distinguished origin-based royalties from transit taxes.', 'राजमार्ग ढाट कर आलोचना गरी उत्पत्ति रोयल्टी र मार्ग–कर छुट्याइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2095',
    subject: 'Electoral Governance & Representation',
    marks: 10,
    sourceTitle: 'Constitution Arts. 84 & 176 & Election Acts',
    sourcePath: CONST_PDF,
    en: {
      title: 'Mixed Electoral System (FPTP + PR), 3% National Threshold & Proportional Inclusion Math',
      question:
        'Evaluate Nepal’s parallel Mixed Electoral System (60% FPTP + 40% PR) under Articles 84 and 176. Examine how the 3% / 1.5% thresholds balance coalition stability against representation of small marginalized parties, and critique closed-list PR selection abuses.',
      introduction:
        'Nepal adopted a parallel mixed system after 2063 to combine geographic constituency accountability with multi-ethnic, gender, and marginalized group inclusion.',
      sections: [
        [
          '1. Structural Architecture & Threshold Dynamics',
          'Federal House of Representatives mixes 165 FPTP seats (60%) with 110 PR seats (40%) distributed via modified Sainte-Laguë among parties crossing 3% national PR votes and winning at least 1 FPTP seat (1.5% at provincial assemblies under Art. 176), plus mandatory 33% total women representation (Art. 84(8)).',
        ],
        [
          '2. Critiques & Reforms for Authentic PR Representation',
          'Because party bosses fill closed PR lists overwhelmingly with relatives, financiers, or affluent elites instead of grassroots oppressed groups, reforms should mandate *open-list or sequential rank-order lock*, primary member voting inside parties, and stricter scrutiny of marginalized cluster definitions to curb "elite capture" of PR quotas.',
        ],
      ],
      conclusion:
        'Securing sequential closed-list transparency and internal party primaries fulfills the inclusive promise of Nepal’s mixed electoral architecture.',
    },
    ne: {
      title: 'मिश्रित निर्वाचन प्रणाली (६०% प्रत्यक्ष + ४०% समानुपातिक), ३% थ्रेसहोल्ड र सुधारका पक्ष',
      question:
        'धारा ८४ र १७६ बमोजिमको मिश्रित निर्वाचन प्रणालीको मूल्याङ्कन गर्दै ३%/१.५% थ्रेसहोल्डले राजनीतिक स्थायित्व र साना दलको प्रतिनिधित्वबीच पार्ने प्रभाव तथा समानुपातिक बन्दसूची दुरुपयोग सुधार्ने उपाय लेख्नुहोस् ।',
      introduction:
        'भौगोलिक प्रतिनिधित्व र सीमान्तकृत समुदायको समावेशी सहभागिता सँगै हासिल गर्न नेपालले प्रत्यक्ष र समानुपातिक मिश्रित प्रणाली अपनाएको हो ।',
      sections: [
        [
          '१. मिश्रित संरचना र थ्रेसहोल्ड व्यवस्था',
          'प्रतिनिधि सभामा १६५ प्रत्यक्ष र ११० समानुपातिक सिट (३% मत + कम्तीमा १ प्रत्यक्ष सिट थ्रेसहोल्ड; प्रदेशमा १.५%) र धारा ८४(८) अन्तर्गत ३३% महिला प्रतिनिधित्व अनिवार्य छ ।',
        ],
        [
          '२. बन्दसूची विकृति र सुधारका उपाय',
          'दलका शीर्ष नेताले नातावाद र धनवादका आधारमा समानुपातिक सिट बाँड्ने विकृति रोक्न क्रमसङ्ख्या नमिचिने नियम, आन्तरिक प्राथमिक निर्वाचन (Primary) र क्लस्टरभित्र वास्तविक विपन्न–सीमान्तकृत मापदण्ड लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'आन्तरिक दलीय लोकतन्त्र र क्रमबद्ध बन्दसूची पालनाले मिश्रित प्रणालीको समावेशी मर्म जोगाउँछ ।',
    },
    rubric: [
      ['Detailing 165 FPTP + 110 PR, 3%/1.5% thresholds, and 33% women rule accurately.', '१६५+११० संरचना, ३%/१.५% थ्रेसहोल्ड र ३३% महिला नियम सही उल्लेख गरिएको ।'],
      ['Critiqued elite capture of PR closed lists and suggested rank-order lock / party primaries.', 'बन्दसूची नातावाद आलोचना गरी क्रमबद्ध सूची र आन्तरिक प्राइमरी सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2096',
    subject: 'Parliamentary Neutrality & Ethics',
    marks: 5,
    sourceTitle: 'Constitution of Nepal 2072 (Arts. 91 & 182)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Constitutional Neutrality of the Speaker & Deputy Speaker (Arts. 91 & 182)',
      question:
        'Why must the Speaker and Deputy Speaker resign partisan whips and represent distinct parties and genders under Articles 91 and 182? Assess how partisan rulings by Presiding Officers erode parliamentary legitimacy.',
      introduction:
        'A legislature cannot serve as an impartial arena for government–opposition debate if its Presiding Officer acts as an extension of the ruling party’s whip.',
      sections: [
        [
          '1. Constitutional Design of Impartiality (Arts. 91 & 182)',
          'Articles 91(2) and 182(2) mandate that the Speaker/Deputy Speaker belong to *different political parties* and *different genders*, holding a casting vote only upon a tie—reflecting Westminster neutrality where the Chair steps away from partisan party membership.',
        ],
        [
          '2. Addressing Partisan Rulings & Coalition Loopholes',
          'Delaying opposition-requested divisions, selectively sitting on MP defection notices, or manipulating coalition splits to bypass the "different-party" rule weakens public trust; mandatory automatic party-membership suspension upon election and strict 15-day statutory timelines for procedural rulings restore institutional dignity.',
        ],
      ],
      conclusion:
        'Enforcing mandatory partisan detachment and time-bound procedural rulings anchors the Speaker’s moral authority above coalition politics.',
    },
    ne: {
      title: 'सभामुख र उपसभामुखको संवैधानिक तटस्थता (धारा ९१ र १८२)',
      question:
        'धारा ९१ र १८२ अनुसार सभामुख र उपसभामुख फरक दल र फरक लिङ्गको हुनुपर्ने कारण स्पष्ट पार्दै दलगत पक्षपाती रुलिङले संसदीय गरिमामा पार्ने असर विश्लेषण गर्नुहोस् ।',
      introduction:
        'सत्ता पक्ष र प्रतिपक्ष दुवैको साझा अभिभावक मानिने सभाध्यक्ष दलगत स्वार्थमा झुक्दा संसद्को विश्वसनीयता र कानुन निर्माण प्रक्रिया दुवै कमजोर हुन्छन् ।',
      sections: [
        [
          '१. धारा ९१ र १८२ को तटस्थता संरचना',
          'सभामुख र उपसभामुख फरक राजनीतिक दल र फरक लिङ्गको हुनुपर्ने तथा मत बराबर भए मात्र निर्णायक मत दिन पाउने व्यवस्थाले निष्पक्ष रेफ्रीको भूमिका परिकल्पना गरेको छ ।',
        ],
        [
          '२. पक्षपाती व्यवहार र संस्थागत सुधार',
          'दल त्याग सूचना थन्क्याउने, सत्ता–पक्षको इसारामा बैठक रोक्ने र दल विभाजनबाट फरक दलको मर्म छल्ने प्रवृत्ति रोक्न पदमा रहँदा दलको सदस्यता स्वतः निलम्बन र सूचना कारबाहीमा १५ दिने समयसीमा तोक्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'दलीय आबद्धताबाट स्पष्ट पृथकता र समयबद्ध रुलिङले सभामुखको संवैधानिक गरिमा अक्षुण्ण राख्दछ ।',
    },
    rubric: [
      ['Cited Art. 91/182 different-party, different-gender, and tie-breaking casting vote norms.', 'धारा ९१/१८२ को फरक दल, फरक लिङ्ग र निर्णायक मत नियम समेटिएको ।'],
      ['Critiqued partisan defection-notice delays and proposed formal party suspension + timelines.', 'पक्षपाती ढिलासुस्ती आलोचना गरी दल सदस्यता निलम्बन र समयसीमा सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2097',
    subject: 'Legal & Constitutional Governance',
    marks: 5,
    sourceTitle: 'Constitution of Nepal 2072 (Arts. 157–161)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Role of the Attorney General & Provincial Chief Attorneys (Arts. 157–161)',
      question:
        'Compare the constitutional duties of Nepal’s Attorney General and Provincial Chief Attorneys as Chief Legal Advisors and public prosecutors, highlighting safeguards required to insulate criminal prosecution from political interference.',
      introduction:
        'Fair law enforcement depends on prosecutors making charging decisions solely on admissible evidence and public interest rather than cabinet convenience.',
      sections: [
        [
          '1. Constitutional Architecture (Arts. 157–161)',
          'The Attorney General (Art. 157) acts as chief legal advisor to the Federal Government and holds final authority over criminal prosecution (Art. 158), while each Province appoints a Chief Attorney (Art. 160) advising provincial authorities on Schedule 6/7 legal matters and constitutional writs.',
        ],
        [
          '2. Insulating Prosecution From Political Withdrawal Abuse',
          'Controversial cabinet withdrawals of serious criminal cases (*Mudda Firta*) erode rule of law; establishing objective statutory withdrawal guidelines, judicial consent requirements, and a career-insulated Director of Public Prosecutions within OAG protects prosecutorial independence.',
        ],
      ],
      conclusion:
        'Transparent prosecution standards and strict limits on political case withdrawals uphold equal justice under Articles 157–161.',
    },
    ne: {
      title: 'महान्यायाधिवक्ता र प्रदेश मुख्य न्यायाधिवक्ताको संवैधानिक भूमिका (धारा १५७–१६१)',
      question:
        'संविधानको धारा १५७–१६१ अन्तर्गत महान्यायाधिवक्ता र मुख्य न्यायाधिवक्ताको कानुनी सल्लाहकार तथा अभियोजन भूमिका तुलना गर्दै फौजदारी अभियोजनलाई राजनीतिक दबाबबाट जोगाउने उपाय सुझउनुहोस् ।',
      introduction:
        'सरकारको कानुनी प्रतिरक्षा र फौजदारी मुद्दाको अभियोजन निष्पक्ष हुँदा मात्र विधिको शासन र पीडितको न्याय सुनिश्चित हुन्छ ।',
      sections: [
        [
          '१. संवैधानिक कार्यक्षेत्र (धारा १५७–१६१)',
          'महान्यायाधिवक्ता सङ्घीय सरकारको मुख्य कानुनी सल्लाहकार र फौजदारी अभियोजनको अन्तिम अधिकारी (धारा १५८) हुन् भने मुख्य न्यायाधिवक्ता (धारा १६०) ले प्रदेश सरकारलाई कानुनी सल्लाह र प्रतिरक्षा प्रदान गर्दछन् ।',
        ],
        [
          '२. मुद्दा फिर्ता र राजनीतिक हस्तक्षेप नियन्त्रण',
          'मन्त्रिपरिषद्को दबाबमा जघन्य मुद्दा फिर्ता लिने प्रवृत्ति रोक्न वस्तुगत मापदण्ड, पीडितको सहमति सहित न्यायिक स्वीकृति र स्थायी वृत्ति–संरक्षित अभियोजन निर्देशनालय सुदृढ गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'पारदर्शी अभियोजन नीति र मुद्दा फिर्तामा कडा न्यायिक नियन्त्रणले महान्यायाधिवक्ताको संस्थागत विश्वसनीयता बढाउँछ ।',
    },
    rubric: [
      ['Contrasted AG (federal/prosecution Art. 158) and Chief Attorney (provincial Art. 160).', 'महान्यायाधिवक्ता र मुख्य न्यायाधिवक्ताको कार्यक्षेत्र तुलना गरिएको ।'],
      ['Addressed political case withdrawals and proposed judicial-consent/prosecution safeguards.', 'राजनीतिक मुद्दा फिर्ता रोक्ने न्यायिक स्वीकृति र वस्तुगत मापदण्ड सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2098',
    subject: 'Fiscal Federalism & Subnational Finance',
    marks: 5,
    sourceTitle: 'Constitution Art. 251 & Intergovernmental Fiscal Management Act 2074',
    sourcePath: FED_PDF,
    en: {
      title: 'Subnational Borrowing Limits & Feasibility of Municipal Infrastructure Bonds',
      question:
        'Under the Intergovernmental Fiscal Management Act 2074 and NNRFC recommendations, provinces and municipalities may borrow domestically within ceilings—yet virtually none have issued municipal bonds. Analyze the legal, credit-rating, and fiscal bottlenecks.',
      introduction:
        'Grant transfers alone cannot finance urban water grids, waste plants, or provincial highways; prudent capital-market borrowing is essential for self-sustaining cities.',
      sections: [
        [
          '1. Statutory Borrowing Ceilings & Guardrails',
          'IGFM Act 2074 (Secs. 14–15) permits provinces and local levels to raise domestic loans with Federal approval up to NNRFC’s recommended ceiling (currently 12% of combined internal revenue + revenue sharing) exclusively for capital investment, forbidding deficit financing of salaries.',
        ],
        [
          '2. Creditworthiness Hurdles & Enabling Municipal Bonds',
          'Zero external credit ratings, high *Beruju* audit backlogs, weak SuTRA accrual accounting, and narrow own-source property tax yields deter bond buyers; resolving this requires mandatory municipal credit grading, Town Development Fund (TDF) credit-enhancement guarantees, and escrow-ringfenced project cashflows.',
        ],
      ],
      conclusion:
        'Clean audits, own-source property tax mobilization, and TDF guarantees can unlock responsible municipal bonds for urban infrastructure.',
    },
    ne: {
      title: 'प्रदेश तथा स्थानीय तहको आन्तरिक ऋण सीमा र नगरपालिका बन्ड (Municipal Bonds) को सम्भाव्यता',
      question:
        'अन्तर–सरकारी वित्त व्यवस्थापन ऐन २०७४ र NNRFC को सीमाभित्र प्रदेश र स्थानीय तहले ऋण लिन पाउने व्यवस्था भए पनि नगरपालिका बन्ड व्यवहारमा आउन नसक्नुका कानुनी र वित्तीय अवरोध विश्लेषण गर्नुहोस् ।',
      introduction:
        'सङ्घीय अनुदानमा मात्र निर्भर नरही दिगो सहरी पूर्वाधार (खानेपानी, बसपार्क, फोहोर प्रशोधन) बनाउन उपराष्ट्रिय पुँजी बजार परिचालन अपरिहार्य छ ।',
      sections: [
        [
          '१. कानुनी ऋण सीमा र सर्तहरू',
          'ऐनको दफा १४–१५ र NNRFC सिफारिसअनुसार आन्तरिक राजस्व र राजस्व बाँडफाँटको १२% भित्र पुँजीगत आयोजनाका लागि मात्र सङ्घको स्वीकृतिमा आन्तरिक ऋण लिन पाइन्छ ।',
        ],
        [
          '२. क्रेडिट रेटिङ र बन्ड जारी गर्ने उपाय',
          'न्यून आन्तरिक कर आधार, उच्च बेरुजु र क्रेडिट रेटिङ अभावले लगानीकर्ता आकर्षित छैनन्; नगर विकास कोष (TDF) को जमानी, स्वतन्त्र क्रेडिट ग्रेडिङ र आयोजनाको आय–सुरक्षित (Escrow) खाता मार्फत बन्ड सफल बनाउन सकिन्छ ।',
        ],
      ],
      conclusion:
        'लेखापारदर्शिता, क्रेडिट रेटिङ र नगर विकास कोषको सह–जमानीले समृद्ध पालिकाहरूका लागि म्युनिसिपल बन्ड सम्भव बनाउँछ ।',
    },
    rubric: [
      ['Cited IGFM Act Secs. 14–15 capital-only rule and 12% NNRFC borrowing ceiling.', 'ऐन दफा १४–१५ र १२% NNRFC ऋण सीमा सही उल्लेख गरिएको ।'],
      ['Identified credit rating/Beruju barriers and proposed TDF guarantees + escrow ringfencing.', 'क्रेडिट रेटिङ/बेरुजु अवरोध र TDF जमानी/एस्क्रो उपाय सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2099',
    subject: 'Civil Service & Federal Recruitment',
    marks: 5,
    sourceTitle: 'Constitution Art. 244 & Provincial PSC Model Criteria',
    sourcePath: CS_PDF,
    en: {
      title: 'Provincial Public Service Commissions (PPSC): Uniform Standards vs Local Autonomy (Art. 244)',
      question:
        'Examine the role of Provincial Public Service Commissions established under Article 244 in filling thousands of provincial and municipal vacancies, balancing federal merit baselines with local linguistic and administrative needs.',
      introduction:
        'Without active Provincial PSCs recruiting teachers, engineers, and ward secretaries locally, municipalities rely heavily on ad-hoc political contract staff (*Karar*).',
      sections: [
        [
          '1. Constitutional Architecture (Art. 244)',
          'Article 244 empowers each province to set up a Provincial PSC operating on the federal baseline criteria set by Parliament (*Provincial PSC Base and Standards Act 2075*)—ensuring double-blind exam coding, impartial interview boards, and constitutional independence.',
        ],
        [
          '2. Balancing National Equivalency With Provincial Needs',
          'Maintain uniform syllabus rigor and pension/transfer equivalency across provinces via an annual National–Provincial PSC Coordination Forum, while permitting provinces to test regional official languages and provincial governance realities so municipal *Karar* hiring stops.',
        ],
      ],
      conclusion:
        'Synchronizing national exam integrity with localized PPSC recruitment calendars replaces ad-hoc municipal contracting with enduring meritocracy.',
    },
    ne: {
      title: 'प्रदेश लोक सेवा आयोग (धारा २४४): राष्ट्रिय योग्यता मापदण्ड र प्रादेशिक स्वायत्तता',
      question:
        'संविधानको धारा २४४ अन्तर्गत गठित प्रदेश लोक सेवा आयोगहरूको भूमिका स्पष्ट पार्दै राष्ट्रिय योग्यता मापदण्ड र प्रादेशिक भाषिक–प्रशासनिक आवश्यकताबीच कसरी सन्तुलन कायम गर्न सकिन्छ, लेख्नुहोस् ।',
      introduction:
        'प्रदेश र स्थानीय तहमा स्थायी प्राविधिक तथा प्रशासनिक जनशक्ति अभाव हुँदा करार नियुक्ति बढेको सन्दर्भमा प्रदेश लोक सेवा आयोगको सक्रियता निर्णायक छ ।',
      sections: [
        [
          '१. धारा २४४ र आधार–मापदण्ड ऐन २०७५',
          'सङ्घीय संसद्ले बनाएको आधार र मापदण्डभित्र रही प्रत्येक प्रदेशमा गठित आयोगले दोहोरो कोडिङ, गोप्य प्रश्नपत्र र निष्पक्ष अन्तर्वार्तामार्फत पदपूर्ति गर्दछ ।',
        ],
        [
          '२. एकरूपता र स्थानीय विशिष्टताको सन्तुलन',
          'सङ्घ–प्रदेश लोक सेवा समन्वय मञ्चबाट पाठ्यक्रम समकक्षता कायम राख्दै प्रादेशिक कामकाजको भाषा र स्थानीय कानुन समावेश गरी छिटो पदपूर्ति गर्दा पालिकाको करार विकृति अन्त्य हुन्छ ।',
        ],
      ],
      conclusion:
        'परीक्षाको विश्वसनीयता जोगाउँदै स्थानीय आवश्यकताअनुसार नियमित विज्ञापन गर्दा प्रदेश–स्थानीय सेवा बलियो हुन्छ ।',
    },
    rubric: [
      ['Referenced Art. 244 and Federal Base and Standards Act 2075 merit safeguards.', 'धारा २४४ र आधार–मापदण्ड ऐन २०७५ को निष्पक्ष परीक्षा प्रणाली समेटिएको ।'],
      ['Balanced cross-province equivalency with local language testing to replace Karar hiring.', 'समकक्षता र स्थानीय आवश्यकता सन्तुलन गरी करार प्रथा हटाउने सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2100',
    subject: 'Inclusive Civil Service & Social Justice',
    marks: 10,
    sourceTitle: 'Civil Service Act 2049 (Sec. 7(7)) & Constitution Art. 42',
    sourcePath: CS_PDF,
    en: {
      title: 'Evaluating Nepal’s 45% Civil Service Reservation Quota: Outcomes & Creamy-Layer Reforms',
      question:
        'Since 2064 B.S., 45% of open civil service vacancies have been reserved across six inclusion clusters under Section 7(7) of the Civil Service Act. Assess its achievements, critiques of intra-group elite capture ("creamy layer"), and statutory sunset/refinement options.',
      introduction:
        'Affirmative action transformed the demographic face of Nepal’s historically homogenous bureaucracy, yet periodic ten-year audits must verify whether benefits reach genuinely disadvantaged sub-groups.',
      sections: [
        [
          '1. Measurable Gains & Structural Imbalances',
          'Women’s civil-service share climbed from ~11% (2064) past 28%+ today alongside visible gains for Janajati and Madheshi entrants; however, Dalits, Muslims, backward-region residents, and women within marginalized clusters remain starkly underrepresented at Joint-Secretary and Secretary tiers.',
        ],
        [
          '2. Addressing Elite Capture & Refining the Inclusion Model',
          'Prevent repeat-use ("one-time quota rule"): restrict reservation eligibility to *once per individual* across career stages (preventing Gazetted Officers from re-using quotas for promotion/lateral leaps), incorporate socio-economic poverty weightage or public-school schooling advantage alongside identity, and pair quotas with pre-exam PSC coaching for truly marginalized youth.',
        ],
      ],
      conclusion:
        'Limiting quotas to once per career and investing in rural pre-exam coaching directs affirmative action toward the most excluded rather than affluent repeat beneficiaries.',
    },
    ne: {
      title: 'निजामती सेवामा ४५% आरक्षण प्रणालीको समीक्षा: उपलब्धि, क्रिमी लेयर बहस र सुधार',
      question:
        'निजामती सेवा ऐन दफा ७(७) अन्तर्गत २०६४ यता लागू ४५% समावेशी आरक्षण नीतिको प्रभाव मूल्याङ्कन गर्दै समूहभित्रैको "क्रिमी लेयर" (सुविधाभोगी वर्ग) कब्जा रोक्ने र लक्षित वर्गमा पुर्‍याउने सुधार प्रस्तुत गर्नुहोस् ।',
      introduction:
        'विविधतापूर्ण राष्ट्रको ऐना बनाउन सकारात्मक विभेद अपरिहार्य रहे पनि एक दशकभन्दा लामो अभ्यासको वस्तुपरक लेखाजोखा आवश्यक भएको छ ।',
      sections: [
        [
          '१. सकारात्मक उपलब्धि र असन्तुलित वितरण',
          'महिला सहभागिता ११% बाट २८%+ नाघेको र जनजाति–मधेसी प्रवेश बढेको छ; तर दलित, मुस्लिम, पिछडिएको क्षेत्र र उच्च सहसचिव–सचिव तहमा प्रतिनिधित्व अझै कमजोर छ ।',
        ],
        [
          '२. क्रिमी लेयर नियन्त्रण र लक्षित सुधार',
          'एक व्यक्तिले सेवाकालमा *एक पटक मात्र* आरक्षण प्रयोग गर्न पाउने नियम लागू गर्ने, पहिचानसँगै सामुदायिक विद्यालय/आर्थिक विपन्नतालाई अङ्क दिने र दुर्गम लक्षित निःशुल्क तयारी कक्षा सञ्चालन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'आरक्षणलाई जीवनमा एक पटकमा सीमित गरी विपन्नमैत्री तयारी सहजीकरण जोड्दा मात्र समावेशी न्यायको वास्तविक लक्ष्य पूरा हुन्छ ।',
    },
    rubric: [
      ['Assessed women/group entry gains alongside persistent Dalit/senior-tier gaps.', 'महिला–समावेशी प्रवेश उपलब्धि र दलित/उच्च तहको खाडल मूल्याङ्कन गरिएको ।'],
      ['Proposed once-per-career quota cap, economic/schooling weightage, and targeted coaching.', 'एक पटक मात्र आरक्षण, आर्थिक/विद्यालय सूचक र लक्षित कोचिङ सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2101',
    subject: 'Organizational Design & HR Planning',
    marks: 5,
    sourceTitle: 'Civil Service Rules & O&M Survey Guidelines',
    sourcePath: CS_PDF,
    en: {
      title: 'Organization and Management (O&M) Survey & Job Analysis Before Creating Public Posts',
      question:
        'Why are arbitrary political creations of municipal or ministry positions fiscally unsustainable? Explain the scientific steps of an Organization and Management (O&M) survey and job analysis before approving *Darbandi* posts.',
      introduction:
        'Creating permanent civil-service positions without measuring actual workload locks taxpayers into 30+ years of salary and pension liabilities.',
      sections: [
        [
          '1. Core Steps of a Scientific O&M Survey',
          'Work-volume & time-motion audit: Analyze statutory mandate, annual citizen transaction volume, process automation potential, span of control, and overlap across adjacent desks before defining exact job descriptions (*Karya-Bibaran*) and minimum qualifications.',
        ],
        [
          '2. Enforcing MoF & MoFAGA Gatekeeping Discipline',
          'Require joint MoF (fiscal affordability) and MoFAGA/OPMCM (functional necessity) sign-off on all O&M reports; sunset redundant typist/peon posts replaced by e-office systems rather than rubber-stamping new *Darbandi* expansions.',
        ],
      ],
      conclusion:
        'Rigorous workload-based O&M surveys keep bureaucracy lean, digitally agile, and fiscally sustainable.',
    },
    ne: {
      title: 'सङ्गठन तथा व्यवस्थापन (O&M) सर्वेक्षण र दरबन्दी सिर्जनापूर्वको कार्यविश्लेषण',
      question:
        'हचुवाका भरमा सरकारी वा स्थानीय तहका दरबन्दी थप्दा पर्ने दीर्घकालीन वित्तीय भार स्पष्ट पार्दै वैज्ञानिक O&M सर्वेक्षण र कार्यविश्लेषणका चरणहरू व्याख्या गर्नुहोस् ।',
      introduction:
        'एक स्थायी दरबन्दी सिर्जनाले करदातामाथि ३० वर्षभन्दा लामो तलब र निवृत्तिभरण दायित्व थप्ने हुँदा दरबन्दी स्वीकृति तथ्यपरक हुनैपर्दछ ।',
      sections: [
        [
          '१. वैज्ञानिक O&M सर्वेक्षणका चरण',
          'कानुनी कार्यभार, वार्षिक सेवाग्राही चाप, ई–गभर्नेन्सबाट घट्ने समय, नियन्त्रणको दायरा र दोहोरो कार्य–क्षेत्र जाँचेर स्पष्ट कार्यविवरण र योग्यता निर्धारण गरिन्छ ।',
        ],
        [
          '२. अर्थ र सामान्य प्रशासनको कडा गेटकिपिङ',
          'अर्थ मन्त्रालयको वित्तीय सहमति र सामान्य प्रशासन/प्रधानमन्त्री कार्यालयको प्राविधिक परीक्षण अनिवार्य गरी अनावश्यक टाइप/पियन दरबन्दी खारेज गर्दै प्राविधिक जनशक्ति मात्र थप्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'कार्यचापमा आधारित O&M सर्वेक्षणले प्रशासनलाई छरितो, प्रविधिमैत्री र मितव्ययी राख्दछ ।',
    },
    rubric: [
      ['Listed workload measurement, automation check, span of control, and job description steps.', 'कार्यचाप, प्रविधि प्रभाव, नियन्त्रण दायरा र कार्यविवरण चरण समेटिएको ।'],
      ['Highlighted 30-year pension liability and strict MoF/MoFAGA O&M gatekeeping.', 'दीर्घकालीन वित्तीय भार र अर्थ/सामान्य प्रशासनको कडा परीक्षण सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2102',
    subject: 'Administrative Restructuring & Efficiency',
    marks: 5,
    sourceTitle: 'Public Expenditure Review Commission (PERC) Reports',
    sourcePath: GG_PDF,
    en: {
      title: 'Zero-Based Restructuring of Bloated Ministries & Redundant Development Boards',
      question:
        'Despite federalism transferring frontline service delivery to provinces and municipalities, the Federal Center still retains large ministries and dozens of legacy Development Committees (*Bikash Samiti*). Explain how Zero-Based Organization Restructuring reduces waste.',
      introduction:
        'True federalism requires shrinking central bureaucratic structures proportionately as functions devolve downward rather than duplicating parallel empires.',
      sections: [
        [
          '1. Problem of Legacy Central Duplication',
          'As recommended by the Public Expenditure Review Commission (PERC), dozens of federal boards, project implementation units, and overlapping department directorates persist purely for political appointments, inflating recurrent overheads.',
        ],
        [
          '2. Applying Zero-Based Restructuring Principles',
          'Instead of incremental cuts, evaluate every board and department from zero baseline against Schedule 5: abolish or merge legacy *Bikash Samitis* into line ministries or provincial bodies, consolidate fragmented ministries (from 22+ toward ~15), and redeploy surplus central staff to understaffed local levels.',
        ],
      ],
      conclusion:
        'Zero-based pruning of redundant central boards releases billions in recurrent waste for productive capital investment.',
    },
    ne: {
      title: 'शून्य–आधारित सङ्गठन पुनर्संरचना: भद्दा मन्त्रालय र अनावश्यक विकास समिति खारेजी',
      question:
        'सङ्घीयतामा सेवा प्रवाह प्रदेश र पालिकामा सर्दा पनि केन्द्रमा ठूलो मन्त्रालय सङ्ख्या र दर्जनौँ विकास समिति कायमै रहनुको आलोचना गर्दै शून्य–आधारित (Zero-Based) पुनर्संरचनाको आवश्यकता स्पष्ट पार्नुहोस् ।',
      introduction:
        'तल्ला तहमा अधिकार सरेपछि केन्द्रीय प्रशासन सानो, नीति–केन्द्रित र विज्ञमूलक हुनुपर्नेमा उल्टै दोहोरो संरचना कायम रहँदा चालु खर्च चुलिएको छ ।',
      sections: [
        [
          '१. दोहोरो केन्द्रीय संरचनाको समस्या',
          'सार्वजनिक खर्च पुनरावलोकन आयोग (PERC) ले औँल्याएझैँ काम सकिएका बोर्ड, आयोग र विकास समिति राजनीतिक नियुक्तिको थलो बनी बजेट रित्याइरहेका छन् ।',
        ],
        [
          '२. शून्य–आधारित पुनर्संरचनाको उपाय',
          'अनुसूची ५ को कार्यक्षेत्रसँग दाँजी प्रत्येक बोर्ड र विभागको शून्यबाट औचित्य जाँच्ने, दोहोरिएका विकास समिति खारेज/गाभ्ने, मन्त्रालय सङ्ख्या घटाउने र अतिरिक्त कर्मचारी स्थानीय तहमा पठाउने ।',
        ],
      ],
      conclusion:
        'शून्य–आधारित सङ्गठन छँटाइले अनुत्पादक चालु खर्च बचाई विकास बजेट बढाउँछ ।',
    },
    rubric: [
      ['Referenced PERC findings on redundant Bikash Samitis and federal duplication after devolution.', 'PERC सिफारिस र विकास समिति/केन्द्रीय दोहोरो संरचनाको समस्या औँल्याइएको ।'],
      ['Explained zero-based Schedule 5 justification, mergers, and staff redeployment.', 'अनुसूची ५ आधारित शून्य परीक्षण, गाभ्ने र जनशक्ति समायोजन सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2103',
    subject: 'Participatory Governance & Accountability',
    marks: 5,
    sourceTitle: 'Local Government Operation Act 2074 & Good Governance Act Sec. 30',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Social Audits, Public Hearings & Citizen Scorecards in Local Governance',
      question:
        'Why do mandatory municipal public hearings (*Sarbajanik Sunuwai*) and social audits (*Samajik Parikshan*) often degrade into stage-managed rituals? Propose actionable reforms including Citizen Report Cards.',
      introduction:
        'Downward accountability fails when officials handpick sympathetic attendees and read dry budget figures rather than inviting genuine citizen scrutiny.',
      sections: [
        [
          '1. Current Ritualism in Local Hearings & Social Audits',
          'Poor advance notice, technical budget jargon, exclusion of marginalized Dalit/women wards, and absence of follow-up action logs turn statutory hearings (Good Governance Act Sec. 30) into photo-ops.',
        ],
        [
          '2. Upgrading to Independent Facilitators & Citizen Scorecards',
          'Mandate independent CSO/youth facilitation selected randomly rather than by contractors, publish plain-Nepali visual project boards before meetings, deploy Citizen Report Cards scoring water/health/ward quality quarterly, and tie next-tranche conditional grants to verified social-audit compliance.',
        ],
      ],
      conclusion:
        'Independent facilitation and Citizen Report Cards linked to grant releases transform social audits into genuine local accountability.',
    },
    ne: {
      title: 'स्थानीय शासनमा सामाजिक परीक्षण, सार्वजनिक सुनुवाइ र नागरिक प्रतिवेदन कार्ड (Citizen Scorecard)',
      question:
        'ऐनले अनिवार्य गरेका सार्वजनिक सुनुवाइ र सामाजिक परीक्षणहरू प्रायः औपचारिकतामा सीमित हुनुका कारण खोतल्दै नागरिक प्रतिवेदन कार्डसहित प्रभावकारी सुधारका उपाय लेख्नुहोस् ।',
      introduction:
        'जनताको करबाट सञ्चालित विकास योजनाको गुणस्तर र खर्च नागरिककै सामु पारदर्शी बनाउने औजार औपचारिकतामा झर्दा स्थानीय भ्रष्टाचार बढ्दछ ।',
      sections: [
        [
          '१. विद्यमान कर्मकाण्डी अभ्यासका कमजोरी',
          'पूर्वसूचना अभाव, जटिल प्राविधिक भाषा, लक्षित विपन्न वर्गको अनुपस्थिति र सुनुवाइमा उठेका प्रश्नको कार्यान्वयन अनुगमन नहुनु मुख्य कमजोरी हुन् ।',
        ],
        [
          '२. स्वतन्त्र सहजकर्ता र सिटिजन स्कोरकार्ड सुधार',
          'उपभोक्ता/ठेकेदारको साटो स्वतन्त्र नागरिक समाजमार्फत सहजीकरण, सरल नेपाली सूचनापाटी, स्वास्थ्य/वडा सेवामा त्रैमासिक नागरिक स्कोरकार्ड र अनुदान निकासासँग सामाजिक परीक्षणको बाध्यकारी आबद्धता लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्वतन्त्र सहजीकरण र नतिजामूलक नागरिक स्कोरकार्डले सार्वजनिक सुनुवाइलाई वास्तविक जवाफदेहितामा बदल्दछ ।',
    },
    rubric: [
      ['Diagnosed stage-managed attendance, jargon, and missing follow-up in current hearings.', 'कर्मकाण्डी सुनुवाइ, पूर्वसूचना अभाव र फलोअप कमजोरी पहिचान गरिएको ।'],
      ['Proposed independent facilitators, Citizen Report Cards, and conditional grant linkage.', 'स्वतन्त्र सहजीकरण, सिटिजन स्कोरकार्ड र अनुदान आबद्धता सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2104',
    subject: 'Public Policy Theory & Practice',
    marks: 10,
    sourceTitle: 'Public Policy & Street-Level Bureaucracy Governance',
    sourcePath: GG_PDF,
    en: {
      title: 'Public Policy Implementation: Top-Down Statutory Command vs Bottom-Up Street-Level Reality',
      question:
        'Compare the "Top-Down" and "Bottom-Up" (Street-Level Bureaucracy) models of public policy implementation. Using Nepal’s examples like plastic bag bans or agricultural subsidies, explain why brilliant Singha Durbar policies fail without bottom-up co-design.',
      introduction:
        'In Nepal, the crisis is rarely an absence of progressive laws; it is the wide implementation gulf between Kathmandu’s Gazette and frontline Ward desks.',
      sections: [
        [
          '1. Top-Down vs Bottom-Up Implementation Logic',
          'Top-Down (Sabatier/Mazmanian) assumes clear statutory goals, hierarchical obedience, and uniform resources flow smoothly from center to field—explaining why abrupt top-down bans (e.g., thin plastic bans) collapse when municipal enforcement staff and affordable alternatives are missing. Bottom-Up (Lipsky/Hjern) recognizes frontline *street-level bureaucrats* (ward secretaries, police constables, agricultural technicians) adapt rules to scarce budgets and citizen pressure.',
        ],
        [
          '2. Designing Hybrid Implementation in Federal Nepal',
          'Combine clear federal statutory standards with bottom-up co-design: pilot policies in diverse ecological zones (Himal/Hill/Terai), consult street-level implementers before finalizing circulars, fund frontline operational budgets explicitly (e.g., direct digital QR subsidy wallets cutting middlemen), and build iterative feedback loops back to OPMCM.',
        ],
      ],
      conclusion:
        'Synthesizing top-down legal clarity with street-level feedback turns aspirational policy documents into durable ground outcomes.',
    },
    ne: {
      title: 'सार्वजनिक नीति कार्यान्वयन: माथि–देखि–तल (Top-Down) बनाम तल–देखि–माथि (Bottom-Up) मोडल',
      question:
        'सार्वजनिक नीति कार्यान्वयनका Top-Down र Bottom-Up (Street-Level Bureaucracy) मोडल तुलना गर्दै प्लास्टिक प्रतिबन्ध वा कृषि अनुदानजस्ता नेपाली उदाहरणमार्फत सिंहदरबारका नीति फिल्डमा असफल हुनाका कारण र हाइब्रिड समाधान प्रस्तुत गर्नुहोस् ।',
      introduction:
        'नेपालमा नीति र कानुनको कमीभन्दा पनि राजपत्रको प्रावधान र वडा कार्यालयको वास्तविक अभ्यासबीचको खाडल मुख्य समस्या हो ।',
      sections: [
        [
          '१. Top-Down र Bottom-Up मोडलको तुलना',
          'Top-Down ले माथिल्लो स्पष्ट आदेश र पदानुक्रमले नीति लागू हुन्छ भन्छ (तर विकल्प र जनशक्तिबिनाको प्लास्टिक प्रतिबन्ध जस्तै विफल हुन्छ); Bottom-Up ले वडा सचिव, कृषि प्राविधिक र प्रहरीजस्ता अग्रपङ्क्तिका कर्मचारी (Street-Level Bureaucrats) ले व्यावहारिक साधनअनुसार नीति रूपान्तरण गर्ने यथार्थ देखाउँछ ।',
        ],
        [
          '२. सङ्घीय नेपालमा हाइब्रिड नीति कार्यान्वयन',
          'स्पष्ट सङ्घीय मापदण्डसँगै हिमाल–पहाड–तराईमा पाइलट परीक्षण, कार्यविधि बन्नुअघि अग्रपङ्क्ति कर्मचारीसँग परामर्श र किसानको खातामा सिधा डिजिटल अनुदान पठाउने हाइब्रिड प्रणाली अपनाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'माथिको नीतिगत स्पष्टतामा फिल्ड कर्मचारीको व्यावहारिक पृष्ठपोषण जोड्दा मात्र नीति नतिजामा रूपान्तरित हुन्छ ।',
    },
    rubric: [
      ['Contrasted Top-Down command assumptions with Lipsky’s street-level bureaucracy reality using local examples.', 'Top-Down र Bottom-Up मोडल नेपाली उदाहरणसहित स्पष्ट तुलना गरिएको ।'],
      ['Designed hybrid pilot-testing, frontline consultation, and direct digital delivery fixes.', 'पाइलट परीक्षण, अग्रपङ्क्ति परामर्श र सिधा डिजिटल कार्यान्वयन सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2105',
    subject: 'Regulatory Reform & Ease of Doing Business',
    marks: 5,
    sourceTitle: 'Good Governance Act 2064 & Regulatory Reform',
    sourcePath: GG_PDF,
    en: {
      title: 'Regulatory Guillotine: Pruning Obsolete Licenses, Directives & Red Tape',
      question:
        'Businesses and citizens face thousands of overlapping ministerial directives (*Nirdeshika*), obsolete registration renewals, and archaic compliance forms. Explain how a "Regulatory Guillotine" works and how Nepal can deploy it.',
      introduction:
        'Cumulative layers of unrepealed directives inflate corruption rents and compliance costs far more than primary parliamentary statutes.',
      sections: [
        [
          '1. Concept & Mechanics of a Regulatory Guillotine',
          'Reverses the burden of proof: an independent high-level taskforce creates an exhaustive central e-registry of every ministerial directive, circular, and license—requiring ministries to prove legality, necessity, and public benefit within 180 days or face automatic repeal ("guillotined").',
        ],
        [
          '2. Application to Nepal’s Administrative Burden',
          'Target multi-desk enterprise renewals, duplicate municipal–industry registrations, and archaic paper stamp clearances; publish the surviving clean inventory on an official OPMCM portal (*Zero Unlisted Rules* policy so officials can never enforce unindexed directives).',
        ],
      ],
      conclusion:
        'Executing a statutory Regulatory Guillotine and banning unlisted directives cuts discretionary red tape dramatically.',
    },
    ne: {
      title: 'नियामकीय गिलोटिन (Regulatory Guillotine): पुराना निर्देशिका र झन्झटिलो लाइसेन्स खारेजी',
      question:
        'वर्षौँदेखि थुप्रिएका दोहोरिएका निर्देशिका, कार्यविधि र नवीकरण झन्झटले सेवाग्राही र व्यवसायलाई पारेको लागत उल्लेख गर्दै "नियामकीय गिलोटिन" विधि नेपालको प्रशासनिक सुधारमा कसरी लागू गर्न सकिन्छ, स्पष्ट पार्नुहोस् ।',
      introduction:
        'ऐनभन्दा पनि मन्त्रालय र विभागले थपेका हजारौँ अपारदर्शी कार्यविधि र निर्देशिका प्रशासनिक ढिलासुस्ती र घुसखोरीका मुख्य स्रोत हुन् ।',
      sections: [
        [
          '१. नियामकीय गिलोटिनको अवधारणा',
          'प्रमाणको भार उल्ट्याउने विधि हो: सबै चालु निर्देशिका, परिपत्र र इजाजतपत्रको डिजिटल सूची बनाई १८० दिनभित्र वैधानिकता र आवश्यकता प्रमाणित गर्न नसकिएका नियम स्वतः खारेज गरिन्छ ।',
        ],
        [
          '२. नेपालमा कार्यान्वयन मोडल',
          'व्यवसाय दर्ता–नवीकरण र स्थानीय–सङ्घीय दोहोरो अनुमतिलाई प्राथमिकतामा राखी छँटनी गरिएका नियम मात्र प्रधानमन्त्री कार्यालयको एकीकृत पोर्टलमा राख्ने र सूचीबाहिरको नियम लागू गर्न नपाइने नीति ल्याउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सूचीकृत बाहेकका नियम अमान्य हुने नियामकीय गिलोटिनले तजबिजी अवरोध हटाई व्यवसाय–मैत्री वातावरण बनाउँछ ।',
    },
    rubric: [
      ['Defined Regulatory Guillotine inventory-and-auto-repeal burden reversal accurately.', 'सूचीकरण गरी औचित्य साबित नभएका नियम स्वतः खारेज हुने विधि स्पष्ट गरिएको ।'],
      ['Applied to Nepal’s duplicate licenses/directives via an authoritative zero-unlisted portal.', 'दोहोरो लाइसेन्स र सूचीबाहिरका नियम अमान्य हुने पोर्टल सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2106',
    subject: 'Multi-Level Governance & SDGs',
    marks: 5,
    sourceTitle: 'National Planning Commission (NPC) & SDG Localization Guidelines',
    sourcePath: FED_PDF,
    en: {
      title: 'Multi-Level Governance & Localizing Sustainable Development Goals (SDGs) Across Three Tiers',
      question:
        'Nearly 65% of SDG targets depend on subnational execution—yet federal SDG baselines remain disconnected from ward plans. Explain how multi-level governance tools can embed SDG indicators into provincial and municipal budgets.',
      introduction:
        'Global Agenda 2030 goals on clean water, maternal health, and resilient cities are won or lost inside Nepal’s 753 rural and urban municipalities.',
      sections: [
        [
          '1. Multi-Level Governance Coordination Architecture',
          'Aligns National Planning Commission (NPC) national SDG frameworks with Provincial Planning Commissions and Municipal Periodic Plans through shared fiscal coding (*SDG Budget Tagging* inside LMBIS and SuTRA).',
        ],
        [
          '2. Practical Municipal Localization Tools',
          'Simplify 169 targets into user-friendly Ward indicator dashboards (stunting, birth registration, safe drinking water, school retention), reward SDG-performing municipalities via NNRFC performance grants, and collect disaggregated Ward data for Voluntary Local Reviews (VLRs).',
        ],
      ],
      conclusion:
        'Coding SDG indicators directly into SuTRA budgets and performance grants converts global goals into routine municipal delivery.',
    },
    ne: {
      title: 'बहु–तह शासन (Multi-Level Governance) र तीनै तहमा दिगो विकास लक्ष्य (SDG) स्थानीयकरण',
      question:
        'झन्डै ६५% दिगो विकास लक्ष्य (SDG) स्थानीय कार्यान्वयनमा निर्भर भए पनि सङ्घीय सूचक र पालिकाको बजेटबीच खाडल छ । बहु–तह शासनका औजारमार्फत प्रदेश र पालिका बजेटमा SDG कसरी आबद्ध गर्न सकिन्छ, लेख्नुहोस् ।',
      introduction:
        'स्वच्छ खानेपानी, गुणस्तरीय शिक्षा, मातृ स्वास्थ्य र समावेशी सहरसम्बन्धी सन् २०३० का लक्ष्य पालिका र वडाकै सेवाबाट हासिल हुन्छन् ।',
      sections: [
        [
          '१. बहु–तह समन्वय र बजेट कोडिङ',
          'राष्ट्रिय योजना आयोग, प्रदेश योजना आयोग र पालिकाको आवधिक योजनालाई LMBIS र SuTRA भित्रको साझा "SDG बजेट ट्यागिङ" प्रणालीबाट जोड्नुपर्दछ ।',
        ],
        [
          '२. स्थानीयकरणका व्यावहारिक औजार',
          '१६९ लक्ष्यलाई वडास्तरका सरल सूचकमा रूपान्तरण गर्ने, NNRFC को कार्यसम्पादन अनुदानमा SDG प्रगति जोड्ने र स्वैच्छिक स्थानीय समीक्षा (VLR) का लागि खण्डीकृत वडा डेटा सङ्कलन गर्ने ।',
        ],
      ],
      conclusion:
        'SuTRA बजेट कोडिङ र कार्यसम्पादन अनुदानमा आबद्धताले दिगो विकास लक्ष्यलाई पालिकाको नियमित काम बनाउँछ ।',
    },
    rubric: [
      ['Linked NPC, Provincial Planning Commissions, and LMBIS/SuTRA SDG budget tagging.', 'राष्ट्रिय–प्रादेशिक योजना आयोग र LMBIS/SuTRA बजेट ट्यागिङ जोडिएको ।'],
      ['Suggested Ward-level indicator dashboards, VLR disaggregated data, and NNRFC incentives.', 'वडास्तरीय सूचक, VLR र NNRFC कार्यसम्पादन अनुदान प्रोत्साहन सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2107',
    subject: 'Open Government & Civic Tech',
    marks: 5,
    sourceTitle: 'Good Governance Act 2064 & Open Government Standards',
    sourcePath: GG_PDF,
    en: {
      title: 'Open Government Principles: Fiscal Openness, Civic Participation & Algorithmic Transparency',
      question:
        'Explain the core pillars of Open Government—transparency, citizen participation, and public accountability—and examine how machine-readable open data portals elevate citizen oversight beyond passive PDF uploads.',
      introduction:
        'Publishing scanned 500-page PDF budgets buries crucial fiscal realities; genuine open governance unlocks reusable structured data for ordinary citizens.',
      sections: [
        [
          '1. Three Pillars of Open Government',
          'Proactive Open Data (searchable CSV/JSON datasets on budgets, contracts, and asset declarations), Participatory Co-Creation (inclusive policy drafting with youth/CSOs), and Responsiveness (binding mechanisms forcing agencies to act on civic findings).',
        ],
        [
          '2. Beyond Scanned PDFs in Nepal’s Public Portals',
          'Upgrade federal/municipal websites to publish machine-readable SuTRA expenditure feeds, real-time procurement APIs, and Citizen Budget visuals in plain Nepali—enabling civic-tech apps, journalists, and ward committees to track unspent funds or price anomalies effortlessly.',
        ],
      ],
      conclusion:
        'Shifting from scanned PDFs to open APIs and plain-language Citizen Budgets turns transparency into collaborative problem-solving.',
    },
    ne: {
      title: 'खुला सरकार (Open Government) का आधारस्तम्भ र मेसिन–पठनीय खुला डेटा',
      question:
        'खुला सरकारका प्रमुख स्तम्भहरू (पारदर्शिता, सहभागिता र जवाफदेहिता) व्याख्या गर्दै स्क्यान गरिएका PDF फाइलको सट्टा मेसिन–पठनीय खुला डेटा (CSV/API) ले नागरिक निगरानी कसरी सशक्त बनाउँछ, स्पष्ट पार्नुहोस् ।',
      introduction:
        'सयौँ पानाको स्क्यान गरिएको पीडीएफ वेबसाइटमा राख्नु वास्तविक पारदर्शिता होइन; नागरिकले सहजै विश्लेषण गर्न सक्ने संरचित डेटा नै खुला शासन हो ।',
      sections: [
        [
          '१. खुला सरकारका तीन स्तम्भ',
          'खोजी र प्रशोधन गर्न मिल्ने खुला डेटा, नीति निर्माणमा नागरिक सह–सिर्जना र नागरिकको निष्कर्षमाथि बाध्यकारी सरकारी जवाफदेहिता ।',
        ],
        [
          '२. PDF बाट खुला API र नागरिक बजेटतर्फ फड्को',
          'SuTRA को खर्च विवरण, खरिद डेटा र सम्पत्ति विवरण CSV/JSON फर्म्याट तथा सरल "नागरिक बजेट" ग्राफिक्समा प्रकाशन गर्दा पत्रकार र नागरिकले अनियमितता तुरुन्त पत्ता लगाउन सक्दछन् ।',
        ],
      ],
      conclusion:
        'मेसिन–पठनीय खुला डेटा र सरल नागरिक बजेटले पारदर्शितालाई सक्रिय जननिगरानीमा बदल्दछ ।',
    },
    rubric: [
      ['Defined transparency, participation, and accountability pillars of Open Government.', 'पारदर्शिता, सहभागिता र जवाफदेहिता तीन स्तम्भ स्पष्ट गरिएको ।'],
      ['Contrasted passive scanned PDFs against CSV/API open feeds and Citizen Budgets.', 'स्क्यान PDF को साटो CSV/API खुला डेटा र नागरिक बजेट सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2108',
    subject: 'Anti-Corruption & Whistleblowing',
    marks: 5,
    sourceTitle: 'Corruption Prevention Act 2059 & UNCAC Art. 33',
    sourcePath: '/materials/corruption-prevention-act-2059.pdf',
    en: {
      title: 'Whistleblower Protection Law & Anonymous Encrypted Reporting Channels',
      question:
        'Why do honest civil servants hesitate to expose procurement kickbacks or fake billing inside their own offices? Design a comprehensive Whistleblower Protection framework pairing statutory safeguards with encrypted reporting.',
      introduction:
        'Corruption rarely surfaces solely through external audits; insiders witness rigged specifications first—yet fear career ruin if left unprotected.',
      sections: [
        [
          '1. Deterrents Facing Internal Whistleblowers',
          'Under fragmented provisions of RTI Act Sec. 29 and UNCAC Art. 33, whistleblowers risk retaliatory remote transfers, withheld performance appraisal marks (*KaSaMu*), criminal defamation suits, and physical intimidation when identities leak.',
        ],
        [
          '2. Dedicated Whistleblower Act & Cryptographic Channels',
          'Enact a standalone *Whistleblower Protection Act* enforcing strict criminal penalties against identity leakers, reverse-burden anti-retaliation freezes (voiding punitive transfers within 2 years of disclosure), and deploy Tor/end-to-end encrypted anonymous intake portals jointly audited by CIAA and NVC.',
        ],
      ],
      conclusion:
        'Enacting standalone anti-retaliation law alongside encrypted metadata-scrubbed intake turns silent insiders into corruption’s strongest deterrent.',
    },
    ne: {
      title: 'सुराकी/सचेतक संरक्षण (Whistleblower Protection) र गोप्य डिजिटल उजुरी संयन्त्र',
      question:
        'कार्यालयभित्रकै खरिद कमिसन वा नक्कली बिलिङ देखेर पनि इमानदार कर्मचारी किन बोल्न डराउँछन् ? प्रतिशोध रोक्ने कानुनी ग्यारेन्टी र इन्क्रिप्टेड गोप्य रिपोर्टिङ मोडल प्रस्ताव गर्नुहोस् ।',
      introduction:
        'आर्थिक अनियमितताको पहिलो प्रत्यक्षदर्शी भित्री कर्मचारी नै हुने भए पनि सुरक्षा नहुँदा भ्रष्टाचार ढाकछोप हुने गर्दछ ।',
      sections: [
        [
          '१. भित्री सचेतकले भोग्ने जोखिम',
          'सूचनाको हक दफा २९ र UNCAC धारा ३३ रहे पनि गोपनीयता भङ्ग हुँदा दुर्गम सरुवा, कासमू नम्बर कटौती, मानहानि मुद्दा र भौतिक धम्कीको डर रहन्छ ।',
        ],
        [
          '२. छुट्टै कानुन र इन्क्रिप्टेड रिपोर्टिङ च्यानल',
          'पहिचान चुहाउनेमाथि कडा सजायसहितको छुट्टै *सचेतक संरक्षण ऐन*, उजुरीपछिको २ वर्ष प्रतिशोधी सरुवा रोक्ने नियम र अख्तियार/सतर्कता केन्द्रद्वारा मेटाडेटा–रहित इन्क्रिप्टेड डिजिटल ड्रपबक्स लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्रतिशोधी सरुवा निषेध गर्ने कानुन र अनाम इन्क्रिप्टेड पोर्टलले कर्मचारीलाई निर्भय भई अनियमितता उजागर गर्न प्रेरित गर्दछ ।',
    },
    rubric: [
      ['Identified retaliatory transfer/KaSaMu risks and gaps in fragmented RTI Sec. 29 rules.', 'प्रतिशोधी सरुवा/कासमू जोखिम र खण्डीकृत दफा २९ को कमी औँल्याइएको ।'],
      ['Proposed standalone Whistleblower Act, anti-retaliation freeze, and encrypted dropboxes.', 'छुट्टै संरक्षण ऐन, सरुवा सुरक्षा र इन्क्रिप्टेड पोर्टल सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2109',
    subject: 'Digital Governance & AI Ethics',
    marks: 5,
    sourceTitle: 'Good Governance Act 2064 & Digital Public Administration',
    sourcePath: GG_PDF,
    en: {
      title: 'Ethical Governance of Automated & AI-Assisted Decisions in Public Administration',
      question:
        'As public agencies adopt automated scoring for welfare targeting, tax-audit flags, and traffic enforcement, what administrative-law risks arise? Formulate governance guardrails preserving fairness, explainability, and human accountability.',
      introduction:
        'Delegating administrative discretion to opaque algorithms can scale efficiency—or automate discriminatory errors invisibly across millions of citizens.',
      sections: [
        [
          '1. Governance Risks of Algorithmic Discretion',
          'Opaque "black-box" models violate administrative law’s duty to give reasoned orders, risk encoding historic caste/gender/rural-data bias into credit or welfare rejections, and blur legal liability when wrongful benefit cutoffs occur.',
        ],
        [
          '2. Public-Sector AI Governance Guardrails',
          'Mandate Algorithmic Impact Assessments (AIAs) before procurement, preserve a citizen’s *Right to Human Review and Reasoned Explanation* in Nepali/local languages, forbid fully automated welfare termination without human sign-off, and subject high-risk state models to open bias audits.',
        ],
      ],
      conclusion:
        'Explainability, bias auditing, and mandatory human-in-the-loop appeal preserve constitutional due process in automated government.',
    },
    ne: {
      title: 'सार्वजनिक प्रशासनमा स्वचालित तथा एआई (AI) निर्णयको नैतिक र कानुनी नियमन',
      question:
        'सामाजिक सुरक्षा लक्षित छनोट, कर अडिट जोखिम मूल्याङ्कन र ट्राफिक प्रणालीमा स्वचालित/AI प्रविधि प्रयोग बढ्दा उत्पन्न हुने प्रशासकीय कानुनी जोखिम र उत्तरदायित्वका मापदण्ड प्रस्तुत गर्नुहोस् ।',
      introduction:
        'प्रविधिले सेवा छिटो बनाए पनि अपारदर्शी एल्गोरिदमलाई स्वविवेकीय अधिकार दिँदा नागरिकको सुनुवाइ र समानताको हक प्रभावित हुन सक्दछ ।',
      sections: [
        [
          '१. स्वचालित प्रशासनिक निर्णयका जोखिम',
          'कारणसहितको निर्णय पाउने प्राकृतिक न्यायको उल्लङ्घन ("ब्ल्याक–बक्स"), ऐतिहासिक डेटामा आधारित जातीय/भौगोलिक पूर्वाग्रह र त्रुटिपूर्ण भत्ता रोक्कामा जिम्मेवारी पन्छाउने प्रवृत्ति ।',
        ],
        [
          '२. सार्वजनिक एआई सुशासनका मापदण्ड',
          'प्रयोगपूर्व Algorithmic Impact Assessment, प्रत्येक प्रतिकूल निर्णयविरुद्ध "मानवीय पुनरावलोकन र सरल भाषामा कारण पाउने हक", पूर्ण स्वचालित लाभ कटौती निषेध र नियमित पूर्वाग्रह परीक्षण अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'व्याख्यायोग्यता, पूर्वाग्रह परीक्षण र मानवीय पुनरावलोकनले डिजिटल युगमा पनि संवैधानिक सुशासन जोगाउँछ ।',
    },
    rubric: [
      ['Identified black-box due-process loss, historical data bias, and blurred liability.', 'ब्ल्याक–बक्स अपारदर्शिता, डेटा पूर्वाग्रह र उत्तरदायित्व अन्योल पहिचान गरिएको ।'],
      ['Proposed AIAs, bias audits, reasoned explanation, and mandatory human review.', 'AIA परीक्षण, कारण पाउने हक र मानवीय पुनरावलोकन मापदण्ड सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2110',
    subject: 'Diplomatic Governance & International Law',
    marks: 5,
    sourceTitle: 'Vienna Convention on Diplomatic Relations 1961 & MoFA Guidelines',
    sourcePath: CONST_PDF,
    en: {
      title: 'Diplomatic Immunity, Vienna Convention 1961 & Host-State Sovereignty',
      question:
        'Explain the scope and functional limits of diplomatic immunity under the Vienna Convention on Diplomatic Relations 1961—and discuss how Nepal’s Ministry of Foreign Affairs addresses labor, traffic, or commercial abuse by foreign missions without breaching international law.',
      introduction:
        'Diplomatic privileges exist to guarantee fearless embassy functioning—never to grant impunity for exploiting local workers or flouting host laws.',
      sections: [
        [
          '1. Functional Scope Under Vienna Convention 1961',
          'Grants inviolability of mission premises (Art. 22) and personal criminal immunity to accredited diplomats (Art. 31) solely *to ensure efficient performance of diplomatic functions*, while explicitly obligating diplomats to respect host-state laws (Art. 41) and excluding purely commercial/private lawsuits.',
        ],
        [
          '2. Lawful Host-State Remedies Against Abuse',
          'MoFA can formally request waiver of immunity (Art. 32), enforce minimum wage/contract registration through Protocol Department clearances for locally hired staff, settle serious civil claims diplomatically, and declare persistent violators *Persona Non Grata* (Art. 9).',
        ],
      ],
      conclusion:
        'Firm MoFA enforcement of Art. 41 compliance, immunity waivers, and Art. 9 *Persona Non Grata* upholds host sovereignty within international law.',
    },
    ne: {
      title: 'कूटनीतिक उन्मुक्ति, भियना महासन्धि १९६१ र आतिथेय राष्ट्रको सार्वभौमसत्ता',
      question:
        'कूटनीतिक सम्बन्धसम्बन्धी भियना महासन्धि १९६१ अन्तर्गत कूटनीतिक उन्मुक्तिको क्षेत्र र सीमा व्याख्या गर्दै विदेशी नियोग वा कर्मचारीबाट हुने स्थानीय श्रम–नियम उल्लङ्घनमा परराष्ट्र मन्त्रालयले चाल्न सक्ने वैधानिक कदम लेख्नुहोस् ।',
      introduction:
        'कूटनीतिक विशेषाधिकार व्यक्तिलाई उन्मुक्त छाडापन दिन होइन, निर्भीक रूपमा कूटनीतिक कर्तव्य निर्वाह गर्न मात्र प्रदान गरिएको हो ।',
      sections: [
        [
          '१. भियना महासन्धि १९६१ को कार्यगत सीमा',
          'धारा २२ र ३१ ले नियोग परिसर र कूटनीतिज्ञलाई फौजदारी उन्मुक्ति दिए पनि धारा ४१ ले स्थानीय कानुनको सम्मान अनिवार्य गरेको छ र निजी व्यावसायिक कार्यमा उन्मुक्ति लाग्दैन ।',
        ],
        [
          '२. दुरुपयोग रोक्ने वैधानिक कूटनीतिक उपाय',
          'परराष्ट्र मन्त्रालयले प्रोटोकलमार्फत स्थानीय कर्मचारी श्रम–सम्झौता नियमन, धारा ३२ अनुसार उन्मुक्ति त्याग (Waiver) अनुरोध र गम्भीर उल्लङ्घनमा धारा ९ बमोजिम *Persona Non Grata* घोषणा गर्न सक्दछ ।',
        ],
      ],
      conclusion:
        'धारा ४१ को कडाइ र आवश्यक पर्दा उन्मुक्ति त्याग वा अवाञ्छित घोषणाको प्रयोगले अन्तर्राष्ट्रिय कानुनभित्रै राष्ट्रिय मर्यादा जोगाउँछ ।',
    },
    rubric: [
      ['Distinguished Vienna Arts. 22/31 functional immunity from Art. 41 duty to obey local laws.', 'भियना धारा २२/३१ उन्मुक्ति र धारा ४१ स्थानीय कानुन पालना कर्तव्य छुट्याइएको ।'],
      ['Named immunity waiver (Art. 32), local staff labor rules, and Persona Non Grata (Art. 9).', 'उन्मुक्ति त्याग (धारा ३२), श्रम नियमन र Persona Non Grata (धारा ९) उल्लेख गरिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2111',
    subject: 'Development Cooperation & Public Finance',
    marks: 10,
    sourceTitle: 'International Development Cooperation Policy 2076',
    sourcePath: '/materials/public-procurement-fiscal-act.pdf',
    en: {
      title: 'Foreign Aid Governance: Curbing Off-Budget Parallel Funding & Aid Fragmentation',
      question:
        'Under Nepal’s International Development Cooperation Policy 2076, foreign aid should strengthen national systems—yet significant grant financing still bypasses Nepal’s Red Book ("off-budget/off-treasury") through fragmented INGOs and parallel PMUs. Analyze the governance costs and alignment reforms.',
      introduction:
        'Unrecorded parallel donor spending distorts national budget priorities, undermines parliamentary oversight, and weakens public financial institutions.',
      sections: [
        [
          '1. Governance Costs of Off-Budget & Parallel Systems',
          'Bypasses Parliament & OAG: Parallel Project Management Units (PMUs) poach civil-service talent with higher pay, scatter tiny uncoordinated grants across districts without municipal knowledge, and escape MoF Red Book appropriation and Auditor General scrutiny—violating Paris Declaration ownership principles.',
        ],
        [
          '2. Enforcing Aid Harmonization & On-Budget Discipline',
          'Mandate strict Aid Management Information System (AMIS) pre-approval for every donor/INGO grant, channel Sector-Wide Approaches (SWAps) directly through Treasury Single Account (TSA), enforce minimum project threshold sizes to stop micro-fragmentation, and restrict INGOs strictly to technical partnerships approved by local municipalities.',
        ],
      ],
      conclusion:
        'Bringing aid onto the Red Book and TSA under AMIS discipline restores parliamentary supremacy and institutional capacity.',
    },
    ne: {
      title: 'वैदेशिक सहायता सुशासन: बजेट–बाहिर (Off-Budget) खर्च र समानान्तर संयन्त्र नियन्त्रण',
      question:
        'अन्तर्राष्ट्रिय विकास सहायता परिचालन नीति २०७६ ले राष्ट्रिय प्रणालीमै सहायता जोड्न खोजे पनि अझै ठुलो अनुदान बजेट–बाहिर र समानान्तर परियोजनामार्फत खर्च भइरहेको छ । यसका सुशासन लागत र सुधार उपाय विश्लेषण गर्नुहोस् ।',
      introduction:
        'संसद्को बजेट र सरकारी कोषबाहिरबाट समानान्तर रूपमा हुने वैदेशिक खर्चले राष्ट्रिय प्राथमिकता खल्बल्याउँछ र जवाफदेहिता कमजोर पार्दछ ।',
      sections: [
        [
          '१. बजेट–बाहिर सहायता र समानान्तर PMU का असर',
          'संसद् र महालेखापरीक्षकको निगरानी छलिने, समानान्तर एकाइले निजामती दक्ष जनशक्ति आकर्षित गर्ने र स्थानीय तहको जानकारीबिनै छरिएका साना परियोजना सञ्चालन हुने समस्या देखिन्छ ।',
        ],
        [
          '२. बजेटरी प्रणाली र AMIS सुशासन सुधार',
          'सबै दातृ तथा अन्तर्राष्ट्रिय गैरसरकारी सहायतालाई अनिवार्य AMIS दर्ता र रेडबुक–TSA मार्फत (SWAp) परिचालन गर्ने, न्यूनतम सहायता आकार तोक्ने र स्थानीय पालिकासँग अनिवार्य समन्वय लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'राष्ट्रिय बजेट र एकल कोष खाता (TSA) मार्फतको सहायता परिचालनले पारदर्शिता र संस्थागत स्वामित्व स्थापित गर्दछ ।',
    },
    rubric: [
      ['Critiqued off-budget parliamentary bypass, talent poaching by PMUs, and fragmentation.', 'बजेट–बाहिर खर्चले संसद्–OAG छल्ने र समानान्तर PMU को असर विश्लेषण गरिएको ।'],
      ['Recommended mandatory AMIS registration, TSA/SWAp channeling, and minimum project thresholds.', 'AMIS दर्ता, TSA/SWAp प्रणाली र न्यूनतम आकार सीमा सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2112',
    subject: 'Crisis & Disaster Federalism',
    marks: 10,
    sourceTitle: 'DRRM Act 2074 & Federal-Local Pandemic Coordination',
    sourcePath: FED_PDF,
    en: {
      title: 'Crisis Federalism: Lessons From COVID-19 & Disasters on National Standards vs Local Agility',
      question:
        'During COVID-19 lockdowns and recurring monsoon disasters, Nepal’s 753 municipalities outpaced central ministries in quarantine and relief outreach—yet suffered contradictory border closures and supply blockades. Extract institutional lessons for Crisis Federalism.',
      introduction:
        'Emergencies test whether a multi-tier federation coordinates seamlessly or fragments into panicked jurisdictional confusion.',
      sections: [
        [
          '1. Strengths & Fractures Exposed in Crisis Response',
          'Local wards excelled at household contact tracing, targeted food distribution, and rapid shelter mobilization; simultaneously, ad-hoc municipal highway closures, uncoordinated CDO vs Mayor orders, and slow central oxygen/fund releases revealed unclear vertical crisis protocols.',
        ],
        [
          '2. Institutionalizing Cooperative Crisis Federalism',
          'Codify clear *graded emergency triggers* under DRRM Act 2074 and Infectious Disease Act modernization: assign Federal/Provincial agencies strategic logistics, highway corridors, and medical stockpiles while funding pre-positioned Municipal Emergency Operations Centers (LEOCs) with standardized SOPs preventing illegal internal border closures.',
        ],
      ],
      conclusion:
        'Combining unified national supply/corridor rules with empowered municipal LEOC first-responders turns federalism into a crisis-resilience asset.',
    },
    ne: {
      title: 'सङ्कट सङ्घीयता (Crisis Federalism): कोभिड र विपद् व्यवस्थापनबाट सिकेका संस्थागत पाठ',
      question:
        'कोभिड–१९ महामारी र मनसुन विपद्मा स्थानीय तहले राहत र क्वारेन्टिनमा द्रुत काम गरे पनि राजमार्ग अवरोध र आदेशको दोहोरोपन देखियो । राष्ट्रिय मापदण्ड र स्थानीय तत्परता जोड्ने सङ्कट सङ्घीयताका पाठ विश्लेषण गर्नुहोस् ।',
      introduction:
        'विपद् र महामारीले तीन तहका सरकारबीच सहकार्य कति परिपक्व छ र अधिकार क्षेत्र कति स्पष्ट छ भन्ने यथार्थ उजागर गर्दछन् ।',
      sections: [
        [
          '१. सङ्कटमा देखिएको सबल र कमजोर पक्ष',
          'वडा र पालिकाले घरदैलो राहत र उद्धार छिटो गरे पनि पालिकैपिच्छे राजमार्ग नाकाबन्दी, सिडिओ र मेयरका बाझिने आदेश तथा केन्द्रबाट सामग्री/बजेट ढिलाइ देखियो ।',
        ],
        [
          '२. सहकारितामूलक सङ्कट सङ्घीयताको ढाँचा',
          'विपद् ऐन २०७४ र सङ्क्रामक रोग कानुन अद्यावधिक गरी राष्ट्रिय राजमार्ग र रणनीतिक भण्डार सङ्घ/प्रदेशमा राख्ने तथा साझा SOP भित्र स्थानीय आपत्कालीन कार्यसञ्चालन केन्द्र (LEOC) लाई पूर्व–कोष र अधिकार दिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'केन्द्रीय लजिस्टिक र राजमार्ग एकरूपतासँगै स्थानीय LEOC को अग्रपङ्क्ति सक्रियताले सङ्घीयतालाई विपद्–प्रतिरोधी बनाउँछ ।',
    },
    rubric: [
      ['Balanced municipal frontline agility against contradictory highway closures and CDO-Mayor friction.', 'स्थानीय तत्परता र राजमार्ग अवरोध/सिडिओ–मेयर टकराव सन्तुलित विश्लेषण गरिएको ।'],
      ['Proposed updated emergency triggers, uninterrupted national corridors, and pre-funded LEOCs.', 'अद्यावधिक विपद् प्रोटोकल, अबाध करिडोर र पूर्व–कोषसहितको LEOC सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2113',
    subject: 'Local Government Restructuring',
    marks: 5,
    sourceTitle: 'Local Government Operation Act 2074 & Boundary Commission Report',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Municipal Amalgamation vs Fragmentation: Optimal Scale for Viable Local Governance',
      question:
        'Many rural municipalities (*Gaunpalikas*) struggle with tiny populations and near-zero internal revenue, yet voters resist distant headquarters if units merge too aggressively. Analyze the trade-off between administrative viability and geographic accessibility.',
      introduction:
        'Designing optimal local unit sizes requires balancing economies of scale for technical engineers and hospitals against rugged mountain walking distances.',
      sections: [
        [
          '1. Administrative & Fiscal Costs of Over-Fragmentation',
          'Micro-municipalities spend disproportionate shares of grants on elected-representative perks and basic overheads, struggle to attract specialist doctors/civil engineers, and yield negligible own-source taxes.',
        ],
        [
          '2. Functional Cooperation & Conditional Voluntary Consolidation',
          'Rather than forced top-down boundary redrawing, incentivize voluntary mergers among contiguous hill/Terai units via multi-year infrastructure bonus grants, while deploying *Shared Service Clusters* (pooling 1 senior structural engineer, IT officer, and landfill across 3 adjacent Gaunpalikas) and strengthening remote Ward Service Centers.',
        ],
      ],
      conclusion:
        'Shared inter-municipal specialist pools and incentivized voluntary consolidation capture economies of scale without alienating remote hill wards.',
    },
    ne: {
      title: 'पालिका एकीकरण (Amalgamation) बनाम विखण्डन: दिगो स्थानीय शासनको उपयुक्त आकार',
      question:
        'कतिपय साना गाउँपालिकाले न्यून आन्तरिक आय र जनसङ्ख्याका कारण प्राविधिक जनशक्ति टिकाउन नसकेको र गाभ्दा भौगोलिक पहुँच टाढिने द्विविधा छ । प्रशासनिक सक्षमता र नागरिक पहुँचबीच सन्तुलन कसरी मिलाउने, विश्लेषण गर्नुहोस् ।',
      introduction:
        'हिमाली–पहाडी भौगोलिक विकटता र प्रशासनिक खर्च मितव्ययिताबीच उपयुक्त स्थानीय एकाइ आकार निर्धारण चुनौतीपूर्ण विषय हो ।',
      sections: [
        [
          '१. अत्यधिक खण्डीकरणको प्रशासनिक–वित्तीय भार',
          'अति साना पालिकामा अनुदानको ठुलो हिस्सा प्रशासनिक–सुविधा खर्चमा सकिने, विशेषज्ञ इन्जिनियर–चिकित्सक नटिक्ने र आन्तरिक राजस्व नगण्य हुने समस्या छ ।',
        ],
        [
          '२. साझा सेवा क्लस्टर र प्रोत्साहनमूलक एकीकरण',
          'जबरजस्ती सिमाना चलाउनुको साटो पूर्वाधार बोनस अनुदानमार्फत स्वैच्छिक एकीकरण प्रोत्साहन गर्ने र सँधियार २–३ पालिकाबीच साझा इन्जिनियर, आईटी र न्यायिक क्लस्टर तथा बलिया वडा सेवा केन्द्र चलाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'साझा प्राविधिक क्लस्टर र स्वैच्छिक एकीकरण प्रोत्साहनले दुर्गम पहुँच नगुमाई पालिकाको वित्तीय क्षमता बढाउँछ ।',
    },
    rubric: [
      ['Weighed overhead/specialist deficits of micro-units against mountain travel barriers.', 'साना पालिकाको खर्च/जनशक्ति अभाव र पहाडी पहुँच चुनौती तौलिएको ।'],
      ['Recommended incentive-based voluntary mergers and shared inter-municipal specialist pools.', 'स्वैच्छिक एकीकरण प्रोत्साहन र साझा विशेषज्ञ सेवा क्लस्टर सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2114',
    subject: 'Provincial Governance & Legislatures',
    marks: 5,
    sourceTitle: 'Constitution Part 14 (Provincial Legislature)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Strengthening Legislative Quality & Budget Oversight Inside Provincial Assemblies',
      question:
        'Many Provincial Assemblies suffer frequent prorogations, rubber-stamped budget approvals, and scarce independent bill drafting capacity. Propose practical measures to raise provincial legislative and oversight standards.',
      introduction:
        'Provincial Assemblies are the constitutional heart of regional democracy, yet executive coalition churn often sidelines law-making.',
      sections: [
        [
          '1. Causes of Weak Provincial Legislative Output',
          'Provinces rely heavily on federal model drafts (*Namuna Kanoon*) copied verbatim without regional tailoring, lack specialized legislative counsel/fiscal research offices, and rush multi-billion budgets through truncated night sittings.',
        ],
        [
          '2. Institutional Capacity & Calendar Reforms',
          'Fix mandatory minimum annual sitting days and a structured 30-day pre-budget scrutiny calendar, create dedicated non-partisan Provincial Parliamentary Research & Budget Offices, mandate Post-Legislative Scrutiny on enacted provincial laws, and livestream all committee hearings.',
        ],
      ],
      conclusion:
        'Independent research cells, fixed legislative calendars, and public committee broadcasts elevate Provincial Assemblies into genuine policy forums.',
    },
    ne: {
      title: 'प्रदेश सभाको कानुन निर्माण गुणस्तर र बजेट निगरानी क्षमता सुदृढीकरण',
      question:
        'सत्ता गठबन्धनको अस्थिरता, नमुना कानुनको हुबहु नक्कल र विज्ञ शोध अभावले प्रदेश सभाको विधायिकी भूमिका कमजोर देखिएको छ । कानुन निर्माण र बजेट निगरानी सुधार्ने व्यावहारिक उपाय सुझउनुहोस् ।',
      introduction:
        'प्रादेशिक पहिचान र आवश्यकताअनुसार मौलिक कानुन बनाउने प्रदेश सभा कार्यपालिकाको छाया बन्दा सङ्घीयताको मर्म कमजोर हुन्छ ।',
      sections: [
        [
          '१. प्रादेशिक विधायिकी कमजोरीका कारण',
          'सङ्घले पठाएको नमुना कानुन परिमार्जनबिना पारित गर्नु, कानुन मस्यौदा र बजेट विश्लेषण विज्ञ नहुनु तथा हतारमा बजेट पास गरेर अधिवेशन अन्त्य गर्नु ।',
        ],
        [
          '२. विधायिकी क्षमता र पात्रो सुधार',
          'वार्षिक न्यूनतम बैठक दिन र ३० दिने पूर्व–बजेट समीक्षा पात्रो तोक्ने, तटस्थ प्रदेश संसदीय शोध–बजेट इकाइ गठन गर्ने, कानुनपछिको प्रभाव परीक्षण र समिति बैठक प्रत्यक्ष प्रसारण गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'निश्चित संसदीय पात्रो र प्राविधिक शोध इकाइले प्रदेश सभालाई जीवन्त र उत्तरदायी विधायिका बनाउँछन् ।',
    },
    rubric: [
      ['Diagnosed verbatim federal template copying, missing research staff, and rushed budgets.', 'नमुना कानुन नक्कल, विज्ञ अभाव र हतारको बजेट पास पहिचान गरिएको ।'],
      ['Proposed fixed sitting/pre-budget calendars, legislative research units, and committee livestreams.', 'निश्चित बैठक पात्रो, शोध इकाइ र समिति प्रत्यक्ष प्रसारण सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2115',
    subject: 'E-Democracy & Legislative Transparency',
    marks: 5,
    sourceTitle: 'Parliamentary Rules & Digital Civic Engagement',
    sourcePath: CONST_PDF,
    en: {
      title: 'E-Parliament, Digital Bill Tracking & Structured Citizen Submissions on Pending Legislation',
      question:
        'How can adopting an integrated E-Parliament portal—featuring clause-by-clause bill tracking, MP voting records, and structured public comment windows—deepen democratic legitimacy in Nepal?',
      introduction:
        'Citizens and stakeholders frequently learn about impactful laws only after publication in the Nepal Gazette, missing the amendment stage inside committees.',
      sections: [
        [
          '1. Core Components of an Interactive E-Parliament',
          'Publish every registered bill alongside plain-Nepali explanatory memos, real-time committee amendment trackers, searchable Hansard verbatim transcripts, and individual MP attendance and division voting logs.',
        ],
        [
          '2. Structured Public Feedback Windows',
          'Institutionalize a mandatory 21-day digital public consultation portal on non-urgent bills—tagging clause-specific citizen/expert submissions so committees must publish summary *Response Matrices* explaining why key citizen suggestions were accepted or rejected.',
        ],
      ],
      conclusion:
        'Digital bill trackers and committee response matrices bridge the democratic gap between election days and law-making.',
    },
    ne: {
      title: 'ई–पार्लियामेन्ट (E-Parliament), डिजिटल विधेयक ट्र्याकिङ र नागरिक सुझाव पोर्टल',
      question:
        'दफावार विधेयक ट्र्याकिङ, सांसदको मतदान अभिलेख र विचाराधीन विधेयकमा नागरिकको संरचित सुझाव लिने एकीकृत ई–पार्लियामेन्ट प्रणालीले नेपालको लोकतान्त्रिक वैधता कसरी बढाउँछ, स्पष्ट पार्नुहोस् ।',
      introduction:
        'विधेयक राजपत्रमा छापिएपछि मात्र नागरिकले थाहा पाउने परम्परा तोडी कानुन निर्माणकै क्रममा जनसहभागिता जोड्नु ई–लोकतन्त्रको मर्म हो ।',
      sections: [
        [
          '१. अन्तरक्रियात्मक ई–पार्लियामेन्टका अङ्ग',
          'दर्ता भएका सबै विधेयकको सरल व्याख्या, समितिगत संशोधनको प्रत्यक्ष ट्र्याकर, खोज्न मिल्ने सदनको कार्यविवरण तथा सांसदको हाजिरी र मत अभिलेख अनलाइन प्रकाशन ।',
        ],
        [
          '२. बाध्यकारी डिजिटल जन–परामर्श पोर्टल',
          'सामान्य विधेयकमा कम्तीमा २१ दिने दफावार अनलाइन सुझाव खुला गरी समितिले प्राप्त सुझाव स्वीकार वा अस्वीकार गर्नुको कारणसहित *प्रतिक्रिया तालिका* प्रकाशित गर्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'विधेयक ट्र्याकिङ र समितिको जबाफदेही डिजिटल परामर्शले निर्वाचनबीचको समयमा पनि जनतालाई विधायिकी प्रक्रियामा जोड्दछ ।',
    },
    rubric: [
      ['Included clause trackers, searchable Hansard, and MP voting/attendance records.', 'दफावार ट्र्याकर, कार्यविवरण र सांसद मतदान अभिलेख समेटिएको ।'],
      ['Proposed 21-day digital consultation windows and committee Response Matrices.', '२१ दिने डिजिटल परामर्श र समितिको प्रतिक्रिया तालिका सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2116',
    subject: 'Checks & Balances on Oversight Bodies',
    marks: 5,
    sourceTitle: 'Constitution Parts 21–27 & Annual Parliamentary Review',
    sourcePath: CONST_PDF,
    en: {
      title: 'Ensuring Accountability & Administrative Integrity Inside Constitutional Body Secretariats',
      question:
        '"Who guards the guardians?" While Nepal’s constitutional commissions audit ministries and investigate corruption, how should Parliament and external checks guarantee financial, procurement, and ethical accountability inside their own secretariats without compromising independence?',
      introduction:
        'Constitutional autonomy shields commissions from executive retaliation—it never exempts their secretariats from clean procurement, asset audits, or ethical scrutiny.',
      sections: [
        [
          '1. Constitutional Independence vs Administrative Accountability',
          'Commissions (CIAA, PSC, ECN, NHRC, OAG) must remain insulated on core rulings/investigations; yet their internal procurement, foreign trips, IT contracting, and administrative staffing remain subject to OAG financial audits (with reciprocal external audit for OAG via Parliament-appointed auditors), RTI disclosure, and parliamentary review of annual reports.',
        ],
        [
          '2. Strengthening Internal Integrity Safeguards',
          'Enforce public conflict-of-interest and asset-disclosure transparency for commissioners, mandate open parliamentary committee evaluation of annual report *KPIs and clearance backlogs*, and establish independent internal ethics ombudsperson mechanisms protecting secretariat staff.',
        ],
      ],
      conclusion:
        'Peer OAG audits, public asset disclosures, and structured parliamentary KPI reviews keep oversight bodies exemplary without eroding autonomy.',
    },
    ne: {
      title: 'संवैधानिक निकायका सचिवालयहरूको आन्तरिक सुशासन र जवाफदेहिता ("Who Guards the Guardians?")',
      question:
        'अरू निकायको लेखापरीक्षण, छानबिन र निगरानी गर्ने संवैधानिक आयोगहरूको स्वायत्ततामा आँच नआउने गरी तिनकै सचिवालयभित्र वित्तीय, खरिद र नैतिक जवाफदेहिता कसरी सुनिश्चित गर्न सकिन्छ, विश्लेषण गर्नुहोस् ।',
      introduction:
        'संवैधानिक स्वायत्तताको अर्थ आन्तरिक खरिद, खर्च र आचरणमा स्वेच्छाचारिताको छुट हुनु होइन; निगरानीकर्ता संस्थाहरू झनै आदर्श र पारदर्शी हुनैपर्दछ ।',
      sections: [
        [
          '१. स्वायत्तता र प्रशासनिक जवाफदेहिताको सन्तुलन',
          'आयोगका मुख्य निर्णय–अनुसन्धानमा कार्यपालिकाको हस्तक्षेप निषेध रहे पनि तिनका खरिद, भ्रमण र प्रशासनिक खर्च महालेखापरीक्षकको लेखापरीक्षण (र OAG को संसद्–नियुक्त बाह्य लेखापरीक्षण), सूचनाको हक र संसदीय समीक्षाको दायरामा पर्दछन् ।',
        ],
        [
          '२. आन्तरिक नैतिकता सुदृढीकरणका उपाय',
          'पदाधिकारीको सम्पत्ति विवरण र स्वार्थ द्वन्द्व सार्वजनिक गर्ने, वार्षिक प्रतिवेदनमाथि संसदीय समितिमा सूचक–आधारित मूल्याङ्कन गर्ने तथा कर्मचारी उजुरीका लागि स्वतन्त्र आन्तरिक आचरण संयन्त्र राख्ने ।',
        ],
      ],
      conclusion:
        'बाह्य लेखापरीक्षण, सम्पत्ति पारदर्शिता र संसदीय नतिजा समीक्षाले संवैधानिक निकायको स्वायत्तता र नैतिक उच्चता दुवै जोगाउँछन् ।',
    },
    rubric: [
      ['Distinguished operational ruling independence from secretariat procurement/audit accountability.', 'निर्णय स्वतन्त्रता र सचिवालय खर्च/खरिद जवाफदेहिता छुट्याइएको ।'],
      ['Noted OAG/parliamentary audit check, public asset disclosure, and KPI annual-report review.', 'बाह्य लेखापरीक्षण, सम्पत्ति पारदर्शिता र संसदीय सूचक समीक्षा सुझाइएको ।'],
    ],
  }),
];
