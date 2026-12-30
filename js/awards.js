/* ==========================================================================
   Global ID-Tech Summit 2027 — ID Excellence Awards Interactive Module
   ========================================================================== */

(function () {
  'use strict';

  const SEGS = {
    1: {
      n: 1,
      short: 'Technology & Innovation',
      color: '#C2410C',
      dot: '#F2671D',
      tint: '#FFF1E6',
      line: 'Building identity systems: technology that identifies and verifies people, bringing coverage, scale and reliability.',
      open: 'Open to industry, startups, government and academia.'
    },
    2: {
      n: 2,
      short: 'Security, Privacy & Fraud',
      color: '#2563EB',
      dot: '#2563EB',
      tint: '#E8F0FE',
      line: 'Creating trust: systems that protect ID programmes through cybersecurity, privacy and fraud management.',
      open: 'Open to industry and government.'
    },
    3: {
      n: 3,
      short: 'Adoption & Impact',
      color: '#15803D',
      dot: '#15803D',
      tint: '#E6F5EC',
      line: 'Identity in action: services and products built on identity platforms that deliver impact at scale.',
      open: 'Open to industry, startups and government.'
    }
  };

  const B = (label, text) => ({ label, india: text, global: '', both: true });

  const AWARDS = [
    {
      num: '01',
      seg: 1,
      title: 'Biometric Devices & Capture Technologies',
      chip: 'Industry · Govt',
      form: 'assets/forms/GITS_Awards_2027_Nomination_Form_Cat_01.docx',
      file: 'GITS_Awards_2027_Nomination_Form_Cat_01.docx',
      forWho: 'Device OEMs, sensor makers and biometric algorithm firms',
      objective: 'Recognise biometric devices, sensors and matching algorithms that deliver accurate, secure and inclusive identity capture at scale, from enrolment to everyday authentication.',
      who: 'Nominations are open to the following categories of organizations that design, build or deploy biometric capture and matching technologies: device makers and sensor OEMs that manufacture fingerprint, iris, face or multi-modal capture hardware; biometric algorithm firms that develop matching, quality-assessment or liveness-detection software; and government agencies or teams with proprietary in-house capture technology or matching algorithms. Indian and global organizations, whether private or government, are eligible to nominate.',
      criteria: [
        B('Certification', 'The organization must hold a relevant certification in the biometrics field, such as STQC/UIDAI certification (India), or an equivalent recognised international certification (e.g., NIST, ISO/IEC, FIDO, iBeta PAD). Other relevant certifications are also acceptable.'),
        B('Deployment scale', 'Proven deployment in at least one national ID, government, banking or large-scale commercial programme.'),
        B('Legal standing', 'Legally incorporated entity in good standing in its country of origin.')
      ],
      areas: [
        { label: 'Technical Innovation', w: '20%' },
        { label: 'Accuracy & Testing', w: '25%' },
        { label: 'Deployment Scale', w: '15%' },
        { label: 'Anti-Spoofing (PAD)', w: '15%' },
        { label: 'Inclusive Capture', w: '15%' },
        { label: 'Data Security', w: '10%' }
      ]
    },
    {
      num: '02',
      seg: 1,
      title: 'Top Innovator in Identity Technology',
      chip: 'Industry · Startups · Govt',
      form: 'assets/forms/GITS_Awards_2027_Nomination_Form_Cat_02.docx',
      file: 'GITS_Awards_2027_Nomination_Form_Cat_02.docx',
      forWho: 'Face authentication, QR-based offline verification, digital ID wallets, passwordless login',
      objective: 'Recognise the most innovative identity-technology solutions, from face authentication and QR-based offline verification to digital ID wallets and passwordless login, that make proving identity simpler, more secure and more trusted, with demonstrated real-world use.',
      who: 'Companies, startups, government technology teams and R&D units that have built an innovative identity-technology product or solution (e.g., face authentication, QR-based offline verification, digital ID wallets, passwordless login).',
      criteria: [
        B('Live solution', 'Live in production or a funded pilot with a government body, national ID programme, regulated entity or enterprise, with usage volumes disclosed.'),
        B('Innovation focus', 'Core innovation in identity technology, e.g. AI/ML verification, digital ID wallets, face/biometric authentication or offline/QR verification.'),
        B('Clean record', 'No open regulatory or legal violations relating to identity data.')
      ],
      areas: [
        { label: 'Innovation', w: '25%' },
        { label: 'AI & Emerging Tech', w: '15%' },
        { label: 'Deployment', w: '15%' },
        { label: 'Measurable Impact', w: '20%' },
        { label: 'Security & Privacy', w: '15%' },
        { label: 'Scale & Interoperability', w: '10%' }
      ]
    },
    {
      num: '03',
      seg: 1,
      title: 'ID-Tech Startup of the Year',
      chip: 'Startups',
      form: 'assets/forms/GITS_Awards_2027_Nomination_Form_Cat_03.docx',
      file: 'GITS_Awards_2027_Nomination_Form_Cat_03.docx',
      forWho: 'Breakthrough identity, KYC and trust-tech startups (Indian & international)',
      objective: 'Recognise a startup, Indian or international, building breakthrough products on identity, from authentication and KYC to wallets, biometrics and trust infrastructure.',
      who: 'Indian (DPIIT-recognised) and international startups in identity and trust technology.',
      criteria: [
        B('Incorporation', 'Startup incorporated within the last 10 years (DPIIT-recognised if Indian; proof of good standing if international).'),
        B('Turnover cap', 'Annual turnover not exceeding ₹200 crore (approx. US$24 million) in any financial year since incorporation.'),
        B('Core offering', 'Core offering in identity, authentication, KYC, biometrics or trust technology.'),
        B('Clean record', 'No regulatory or legal violations by the entity or its founders in any jurisdiction.')
      ],
      areas: [
        { label: 'Problem & Innovation', w: '25%' },
        { label: 'Market Traction', w: '20%' },
        { label: 'DPI Integration', w: '15%' },
        { label: 'Security & Privacy', w: '15%' },
        { label: 'Scalability', w: '15%' },
        { label: 'Team & Roadmap', w: '10%' }
      ]
    },
    {
      num: '04',
      seg: 1,
      title: 'Excellence in Academic R&D for Digital Identity',
      chip: 'Academia',
      form: 'assets/forms/GITS_Awards_2027_Nomination_Form_Cat_04.docx',
      file: 'GITS_Awards_2027_Nomination_Form_Cat_04.docx',
      forWho: 'Universities and research institutions',
      objective: 'Recognise academic research and development, from foundational research to working prototypes and tools, that advances digital identity and shows a credible pathway to real-world adoption.',
      who: 'Open exclusively to universities, research institutions, academic R&D groups and university-led labs or incubators, where the submission is research or R&D output (paper, prototype, open-source tool or dataset), not a commercial product.',
      criteria: [
        B('Institution', 'Recognised university, research institution or research group within a government/industry R&D lab, in India or abroad.'),
        B('Real-world applicability', 'Clear real-world applicability to digital identity, supported by a prototype, pilot or credible adoption pathway.')
      ],
      areas: [
        { label: 'Research Relevance', w: '20%' },
        { label: 'Novelty', w: '25%' },
        { label: 'Rigour & Credibility', w: '20%' },
        { label: 'Adoption Pathway', w: '15%' },
        { label: 'Limitations', w: '5%' },
        { label: 'Ethics & Privacy', w: '15%' }
      ]
    },
    {
      num: '05',
      seg: 2,
      title: 'Cybersecurity & Privacy for Identity Systems',
      chip: 'Industry · Govt',
      form: 'assets/forms/GITS_Awards_2027_Nomination_Form_Cat_05.docx',
      file: 'GITS_Awards_2027_Nomination_Form_Cat_05.docx',
      forWho: 'Security operators, privacy-tech providers and implementing entities',
      objective: 'Recognise organisations and solutions that keep identity systems and identity data secure and private, through strong security architecture, privacy by design, governance and resilience, backed by independent assurance.',
      who: 'Open to industry and government: ID system operators, AUAs/KUAs/ASAs, data centres and system integrators, cybersecurity and privacy-tech providers (e.g. consent managers, data vaults, ID masking), and government agencies/CERTs securing identity systems or data.',
      criteria: [
        B('Scope', 'Operates, secures or provides security/privacy technology for a national ID system or its ecosystem components.'),
        B('Operating maturity', 'Security and privacy programme (or product in production) for 12+ months, with a designated CISO and DPO/privacy lead.'),
        B('Track record', 'No reportable identity-data breach or adverse order from an ID or data protection regulator in the last 3 years.')
      ],
      areas: [
        { label: 'Governance', w: '15%' },
        { label: 'Threat Response', w: '20%' },
        { label: 'Data & Key Security', w: '20%' },
        { label: 'Privacy by Design', w: '20%' },
        { label: 'Data Rights', w: '10%' },
        { label: 'Resilience & Roadmap', w: '15%' }
      ]
    },
    {
      num: '06',
      seg: 2,
      title: 'Identity Fraud Detection & Prevention',
      chip: 'Industry · Govt',
      form: 'assets/forms/GITS_Awards_2027_Nomination_Form_Cat_06.docx',
      file: 'GITS_Awards_2027_Nomination_Form_Cat_06.docx',
      forWho: 'Fraud-detection technology providers and government anti-fraud units',
      objective: 'Recognise solutions and programmes that detect and prevent identity fraud, including impersonation, deepfakes, synthetic identities, document forgery and account takeover, accurately and fairly, with measurable impact.',
      who: 'Open to industry and government: providers of identity verification, de-duplication and fraud/deepfake/synthetic-identity detection technology (AI-based or otherwise), banks, fintechs and AUAs/KUAs with in-house fraud capability, and government anti-fraud units.',
      criteria: [
        B('Production use', 'Live production use by at least one bank, fintech, government agency or enterprise (or in-house), with indicative volumes.'),
        B('Measurable outcomes', 'Aggregate fraud-detection outcomes, e.g. fraud prevented, false-positive rate, synthetic/duplicate identities reduced.'),
        B('Responsible AI', 'Where AI/ML is used, a brief self-declaration on how accuracy and fairness are monitored; no sensitive data needed.')
      ],
      areas: [
        { label: 'Detection Techniques', w: '15%' },
        { label: 'Detection Accuracy', w: '25%' },
        { label: 'Real-World Impact', w: '20%' },
        { label: 'Adaptability', w: '15%' },
        { label: 'Fairness & Inclusion', w: '15%' },
        { label: 'Explainability', w: '10%' }
      ]
    },
    {
      num: '07',
      seg: 3,
      title: 'Leveraging Identity Platforms: Use Cases & Adoption',
      chip: 'Industry · Startups · Govt',
      form: 'assets/forms/GITS_Awards_2027_Nomination_Form_Cat_07.docx',
      file: 'GITS_Awards_2027_Nomination_Form_Cat_07.docx',
      forWho: 'Government, PSUs, industry and startups running live use cases',
      objective: 'Recognise the most impactful use cases built on identity platforms in India and globally, judged on how effectively the platform was leveraged, how widely the use case has been adopted and the measurable change it delivered.',
      who: 'Government and industry in India and globally: national and state government departments, PSUs/public bodies, industry and startups that run a live service or use case built on Aadhaar or another identity platform (e.g., national e-ID, e-KYC, face authentication).',
      criteria: [
        B('Nominating entity', 'Government department, PSU/public body, company or startup (India or global) that runs the live use case.'),
        B('Use case', 'A live service built on at least one identity platform (e.g. Aadhaar, a national e-ID or MOSIP-based ID etc.)'),
        B('Maturity', 'Live in production for at least 12 months, with disclosed adoption (active users, transactions or verifications).'),
        B('Impact evidence', 'Before-and-after outcome data (e.g. time or cost saved, users served, fraud reduced), certified by the nominee or an independent evaluator.')
      ],
      areas: [
        { label: 'Problem & Baseline', w: '10%' },
        { label: 'Use of ID Platform', w: '20%' },
        { label: 'Scale & Adoption', w: '25%' },
        { label: 'Measurable Impact', w: '25%' },
        { label: 'Trust & Privacy', w: '10%' },
        { label: 'Replicability', w: '10%' }
      ]
    },
    {
      num: '08',
      seg: 3,
      title: 'Build on Identity: Value-Added Solutions',
      chip: 'Industry · Startups · Govt',
      form: 'assets/forms/GITS_Awards_2027_Nomination_Form_Cat_08.docx',
      file: 'GITS_Awards_2027_Nomination_Form_Cat_08.docx',
      forWho: 'Liveness, anti-spoofing, eSign and trust layers built on ID systems',
      objective: 'Recognise products and services built on top of identity systems that add new value beyond basic verification, such as liveness and anti-spoofing, eSign and trust services, making identity checks safer, simpler and more useful at scale.',
      who: 'Industry, startups and government technology units in India and globally that have built a product or service on top of Aadhaar or any other identity system, e.g. face liveness and deepfake checks, fingerprint/iris anti-spoofing, eSign and verification-as-a-service.',
      criteria: [
        B('Nominating entity', 'Company, startup, PSU or government technology unit (India or global) that owns the product or service.'),
        B('Built on an ID system', 'Uses at least one identity system through authorised channels and adds a distinct capability beyond basic verification.'),
        B('Evidence of value', 'Usage and outcome data (e.g. clients, verifications, spoofs blocked); independent test results where relevant (e.g. ISO/IEC 30107-3 PAD).')
      ],
      areas: [
        { label: 'Value Added', w: '20%' },
        { label: 'ID System Integration', w: '15%' },
        { label: 'Innovation', w: '20%' },
        { label: 'Adoption & Scale', w: '20%' },
        { label: 'Security & Privacy', w: '15%' },
        { label: 'Impact & Roadmap', w: '10%' }
      ]
    }
  ];

  const STEPS = [
    { date: '4 Jan 2027', title: 'Nominations open', body: 'Fill in the registration form on this page to get your Nomination ID and submit by email.', tone: 'o' },
    { date: '18 Jan 2027', title: 'Applications close', body: 'Last day to submit your nomination email to the Secretariat. One email per award.', tone: 'o' },
    { date: '20 Jan 2027', title: 'Shortlist & pitch deck', body: 'Shortlisted candidates are contacted for additional information and a pitch deck.', tone: 'b' },
    { date: '22 Jan 2027', title: 'Jury results', body: 'Experts from government, industry, academia and abroad convey the final results.', tone: 'g' },
    { date: '28 Jan 2027', title: 'Awards Ceremony', body: 'Winners honoured at the Summit, Taj Yelahanka, Bengaluru.', tone: 'y' }
  ];

  const FAQS = [
    {
      q: 'How do I apply?',
      a: 'In the How to apply section, fill in your details and choose an award to generate your unique Nomination ID. Submit your nomination directly by email to globalidtechsummit@uidai.net.in by 18 January 2027 using the generated subject line. One email per award.'
    },
    {
      q: 'Who can apply?',
      a: 'Indian and international organisations. Each award sets out who may apply: for example, Startup of the Year is for startups, and Academic R&D is for universities and research institutions. Open an award to see its eligibility checklist.'
    },
    {
      q: 'Can I apply for more than one award?',
      a: 'Yes. Complete the registration form for each award to receive a Nomination ID and send each nomination in a separate email, with its own subject line.'
    },
    {
      q: 'Can I update my nomination after sending it?',
      a: 'Yes. Email updated information to globalidtechsummit@uidai.net.in, quoting your Nomination ID and original subject line before 18 January 2027.'
    },
    {
      q: 'How are winners chosen?',
      a: 'Applications close on 18 January 2027. On 20 January 2027, shortlisted candidates are asked for additional information and a pitch deck. A multi-stakeholder jury of international experts, government, industry, the startup ecosystem and academia then conveys the results on 22 January 2027.'
    },
    {
      q: 'When are the winners announced?',
      a: 'At the Awards Ceremony during the Global ID-Tech Summit on 28 January 2027 at Taj Yelahanka, Bengaluru.'
    }
  ];

  const COUNTRIES = [
    ['AF', 'Afghanistan', 93, '9'], ['AL', 'Albania', 355, '89'], ['DZ', 'Algeria', 213, '89'], ['AS', 'American Samoa', 1, 'A'],
    ['AD', 'Andorra', 376, '69'], ['AO', 'Angola', 244, '9'], ['AI', 'Anguilla', 1, 'A'], ['AG', 'Antigua and Barbuda', 1, 'A'],
    ['AR', 'Argentina', 54, 'AB'], ['AM', 'Armenia', 374, '8'], ['AW', 'Aruba', 297, '7'], ['AC', 'Ascension Island', 247, '5'],
    ['AU', 'Australia', 61, '9'], ['AT', 'Austria', 43, '456789ABCD'], ['AZ', 'Azerbaijan', 994, '9'], ['BS', 'Bahamas', 1, 'A'],
    ['BH', 'Bahrain', 973, '8'], ['BD', 'Bangladesh', 880, '6789A'], ['BB', 'Barbados', 1, 'A'], ['BY', 'Belarus', 375, '9'],
    ['BE', 'Belgium', 32, '89'], ['BZ', 'Belize', 501, '7'], ['BJ', 'Benin', 229, 'A'], ['BM', 'Bermuda', 1, 'A'],
    ['BT', 'Bhutan', 975, '78'], ['BO', 'Bolivia', 591, '8'], ['BA', 'Bosnia and Herzegovina', 387, '89'], ['BW', 'Botswana', 267, '78'],
    ['BR', 'Brazil', 55, 'AB'], ['IO', 'British Indian Ocean Territory', 246, '7'], ['VG', 'British Virgin Islands', 1, 'A'], ['BN', 'Brunei', 673, '7'],
    ['BG', 'Bulgaria', 359, '6789'], ['BF', 'Burkina Faso', 226, '8'], ['BI', 'Burundi', 257, '8'], ['CV', 'Cabo Verde', 238, '7'],
    ['KH', 'Cambodia', 855, '89'], ['CM', 'Cameroon', 237, '9'], ['CA', 'Canada', 1, 'A'], ['BQ', 'Caribbean Netherlands', 599, '7'],
    ['KY', 'Cayman Islands', 1, 'A'], ['CF', 'Central African Republic', 236, '8'], ['TD', 'Chad', 235, '8'], ['CL', 'Chile', 56, '9'],
    ['CN', 'China', 86, '789AB'], ['CX', 'Christmas Island', 61, '9'], ['CC', 'Cocos (Keeling) Islands', 61, '9'], ['CO', 'Colombia', 57, '8A'],
    ['KM', 'Comoros', 269, '7'], ['CG', 'Congo', 242, '9'], ['CK', 'Cook Islands', 682, '5'], ['CR', 'Costa Rica', 506, '8'],
    ['HR', 'Croatia', 385, '89'], ['CU', 'Cuba', 53, '678A'], ['CW', 'Curaçao', 599, '78'], ['CY', 'Cyprus', 357, '8'],
    ['CZ', 'Czechia', 420, '9'], ['CI', "Côte d'Ivoire", 225, 'A'], ['CD', 'DR Congo', 243, '789A'], ['DK', 'Denmark', 45, '8'],
    ['DJ', 'Djibouti', 253, '8'], ['DM', 'Dominica', 1, 'A'], ['DO', 'Dominican Republic', 1, 'A'], ['EC', 'Ecuador', 593, '89'],
    ['EG', 'Egypt', 20, '89A'], ['SV', 'El Salvador', 503, '8'], ['GQ', 'Equatorial Guinea', 240, '9'], ['ER', 'Eritrea', 291, '7'],
    ['EE', 'Estonia', 372, '78'], ['SZ', 'Eswatini', 268, '8'], ['ET', 'Ethiopia', 251, '9'], ['FK', 'Falkland Islands', 500, '5'],
    ['FO', 'Faroe Islands', 298, '6'], ['FJ', 'Fiji', 679, '7'], ['FI', 'Finland', 358, '56789A'], ['FR', 'France', 33, '9'],
    ['GF', 'French Guiana', 594, '9'], ['PF', 'French Polynesia', 689, '8'], ['GA', 'Gabon', 241, '78'], ['GM', 'Gambia', 220, '79'],
    ['GE', 'Georgia', 995, '9'], ['DE', 'Germany', 49, '56789ABCDEF'], ['GH', 'Ghana', 233, '9'], ['GI', 'Gibraltar', 350, '8'],
    ['GR', 'Greece', 30, 'A'], ['GL', 'Greenland', 299, '6'], ['GD', 'Grenada', 1, 'A'], ['GP', 'Guadeloupe', 590, '9'],
    ['GU', 'Guam', 1, 'A'], ['GT', 'Guatemala', 502, '8'], ['GG', 'Guernsey', 44, 'A'], ['GN', 'Guinea', 224, '89'],
    ['GW', 'Guinea-Bissau', 245, '9'], ['GY', 'Guyana', 592, '7'], ['HT', 'Haiti', 509, '8'], ['HN', 'Honduras', 504, '8'],
    ['HK', 'Hong Kong', 852, '8'], ['HU', 'Hungary', 36, '89'], ['IS', 'Iceland', 354, '79'], ['IN', 'India', 91, 'A'],
    ['ID', 'Indonesia', 62, '789ABC'], ['IR', 'Iran', 98, '67A'], ['IQ', 'Iraq', 964, '89A'], ['IE', 'Ireland', 353, '789A'],
    ['IM', 'Isle of Man', 44, 'A'], ['IL', 'Israel', 972, '89BC'], ['IT', 'Italy', 39, '6789ABC'], ['JM', 'Jamaica', 1, 'A'],
    ['JP', 'Japan', 81, '9A'], ['JE', 'Jersey', 44, 'A'], ['JO', 'Jordan', 962, '89'], ['KZ', 'Kazakhstan', 7, 'A'],
    ['KE', 'Kenya', 254, '789'], ['KI', 'Kiribati', 686, '58'], ['XK', 'Kosovo', 383, '89ABC'], ['KW', 'Kuwait', 965, '8'],
    ['KG', 'Kyrgyzstan', 996, '9'], ['LA', 'Laos', 856, '89A'], ['LV', 'Latvia', 371, '8'], ['LB', 'Lebanon', 961, '78'],
    ['LS', 'Lesotho', 266, '8'], ['LR', 'Liberia', 231, '789'], ['LY', 'Libya', 218, '9'], ['LI', 'Liechtenstein', 423, '79'],
    ['LT', 'Lithuania', 370, '8'], ['LU', 'Luxembourg', 352, '456789AB'], ['MO', 'Macao', 853, '8'], ['MG', 'Madagascar', 261, '9'],
    ['MW', 'Malawi', 265, '79'], ['MY', 'Malaysia', 60, '89A'], ['MV', 'Maldives', 960, '7'], ['ML', 'Mali', 223, '8'],
    ['MT', 'Malta', 356, '8'], ['MH', 'Marshall Islands', 692, '7'], ['MQ', 'Martinique', 596, '9'], ['MR', 'Mauritania', 222, '8'],
    ['MU', 'Mauritius', 230, '78'], ['YT', 'Mayotte', 262, '9'], ['MX', 'Mexico', 52, 'A'], ['FM', 'Micronesia', 691, '7'],
    ['MD', 'Moldova', 373, '8'], ['MC', 'Monaco', 377, '89'], ['MN', 'Mongolia', 976, '89A'], ['ME', 'Montenegro', 382, '8'],
    ['MS', 'Montserrat', 1, 'A'], ['MA', 'Morocco', 212, '9'], ['MZ', 'Mozambique', 258, '89'], ['MM', 'Myanmar', 95, '6789A'],
    ['NA', 'Namibia', 264, '89'], ['NR', 'Nauru', 674, '7'], ['NP', 'Nepal', 977, '8A'], ['NL', 'Netherlands', 31, '9B'],
    ['NC', 'New Caledonia', 687, '6'], ['NZ', 'New Zealand', 64, '89A'], ['NI', 'Nicaragua', 505, '8'], ['NE', 'Niger', 227, '8'],
    ['NG', 'Nigeria', 234, 'A'], ['NU', 'Niue', 683, '47'], ['NF', 'Norfolk Island', 672, '6'], ['KP', 'North Korea', 850, '8A'],
    ['MK', 'North Macedonia', 389, '8'], ['MP', 'Northern Mariana Islands', 1, 'A'], ['NO', 'Norway', 47, '8'], ['OM', 'Oman', 968, '8'],
    ['PK', 'Pakistan', 92, '9A'], ['PW', 'Palau', 680, '7'], ['PS', 'Palestine', 970, '89'], ['PA', 'Panama', 507, '78'],
    ['PG', 'Papua New Guinea', 675, '78'], ['PY', 'Paraguay', 595, '789'], ['PE', 'Peru', 51, '89'], ['PH', 'Philippines', 63, '689A'],
    ['PL', 'Poland', 48, '79'], ['PT', 'Portugal', 351, '9'], ['PR', 'Puerto Rico', 1, 'A'], ['QA', 'Qatar', 974, '8'],
    ['RO', 'Romania', 40, '69'], ['RU', 'Russia', 7, 'A'], ['RW', 'Rwanda', 250, '89'], ['RE', 'Réunion', 262, '9'],
    ['BL', 'Saint Barthélemy', 590, '9'], ['SH', 'Saint Helena', 290, '45'], ['KN', 'Saint Kitts and Nevis', 1, 'A'], ['LC', 'Saint Lucia', 1, 'A'],
    ['MF', 'Saint Martin', 590, '9'], ['PM', 'Saint Pierre and Miquelon', 508, '69'], ['VC', 'Saint Vincent and the Grenadines', 1, 'A'], ['WS', 'Samoa', 685, '567A'],
    ['SM', 'San Marino', 378, '8A'], ['ST', 'Sao Tome and Principe', 239, '7'], ['SA', 'Saudi Arabia', 966, '9'], ['SN', 'Senegal', 221, '9'],
    ['RS', 'Serbia', 381, '789ABC'], ['SC', 'Seychelles', 248, '7'], ['SL', 'Sierra Leone', 232, '8'], ['SG', 'Singapore', 65, '8'],
    ['SX', 'Sint Maarten', 1, 'A'], ['SK', 'Slovakia', 421, '679'], ['SI', 'Slovenia', 386, '8'], ['SB', 'Solomon Islands', 677, '57'],
    ['SO', 'Somalia', 252, '6789'], ['ZA', 'South Africa', 27, '56789'], ['KR', 'South Korea', 82, '5689A'], ['SS', 'South Sudan', 211, '9'],
    ['ES', 'Spain', 34, '9'], ['LK', 'Sri Lanka', 94, '9'], ['SD', 'Sudan', 249, '9'], ['SR', 'Suriname', 597, '67'],
    ['SJ', 'Svalbard and Jan Mayen', 47, '8'], ['SE', 'Sweden', 46, '789'], ['CH', 'Switzerland', 41, '9'], ['SY', 'Syria', 963, '89'],
    ['TW', 'Taiwan', 886, '89'], ['TJ', 'Tajikistan', 992, '9'], ['TZ', 'Tanzania', 255, '9'], ['TH', 'Thailand', 66, '89'],
    ['TL', 'Timor-Leste', 670, '78'], ['TG', 'Togo', 228, '8'], ['TK', 'Tokelau', 690, '4567'], ['TO', 'Tonga', 676, '57'],
    ['TT', 'Trinidad and Tobago', 1, 'A'], ['TA', 'Tristan da Cunha', 290, '4'], ['TN', 'Tunisia', 216, '8'], ['TM', 'Turkmenistan', 993, '8'],
    ['TC', 'Turks and Caicos Islands', 1, 'A'], ['TV', 'Tuvalu', 688, '567'], ['TR', 'Türkiye', 90, 'A'], ['VI', 'US Virgin Islands', 1, 'A'],
    ['UG', 'Uganda', 256, '9'], ['UA', 'Ukraine', 380, '9'], ['AE', 'United Arab Emirates', 971, '89'], ['GB', 'United Kingdom', 44, '9A'],
    ['US', 'United States', 1, 'A'], ['UY', 'Uruguay', 598, '8'], ['UZ', 'Uzbekistan', 998, '9'], ['VU', 'Vanuatu', 678, '57'],
    ['VA', 'Vatican City', 39, '6789AB'], ['VE', 'Venezuela', 58, 'A'], ['VN', 'Vietnam', 84, '9A'], ['WF', 'Wallis and Futuna', 681, '6'],
    ['EH', 'Western Sahara', 212, '9'], ['YE', 'Yemen', 967, '789'], ['ZM', 'Zambia', 260, '9'], ['ZW', 'Zimbabwe', 263, '9'],
    ['AX', 'Åland Islands', 358, '6789A']
  ];

  const CC = {};
  COUNTRIES.forEach(([iso, name, code, lens]) => {
    CC[iso] = { iso, name, code, lens: lens.split('').map((ch) => parseInt(ch, 36)) };
  });

  /* Form validation & abuse-prevention rules (repeat on backend when connected) */
  const LIMITS = { name: 80, company: 120, email: 254, phone: 20 };
  const MIN_FILL_MS = 4000;
  const RATE = { max: 5, windowMs: 15 * 60 * 1000, key: 'gits-awards-form-requests' };
  const DISPOSABLE = [
    'mailinator.com', 'guerrillamail.com', 'guerrillamail.net', 'sharklasers.com',
    '10minutemail.com', 'tempmail.com', 'temp-mail.org', 'tempmail.net', 'yopmail.com',
    'trashmail.com', 'getnada.com', 'dispostable.com', 'maildrop.cc', 'throwawaymail.com',
    'fakeinbox.com', 'mintemail.com', 'emailondeck.com', 'mohmal.com', 'burnermail.io',
    'tempr.email', 'spamgourmet.com', 'mailnesia.com', 'moakt.com', '33mail.com'
  ];
  const EMAIL_RE = /^[A-Za-z0-9](?:[A-Za-z0-9._%+-]{0,62}[A-Za-z0-9_%+-])?@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,24}$/;
  const NAME_RE = /^[\p{L}\p{M}][\p{L}\p{M} .'’-]*$/u;
  const ORG_RE = /^[\p{L}\p{M}\p{N}][\p{L}\p{M}\p{N} .,&'’()\/+#-]*$/u;

  const clean = (v, max) => String(v == null ? '' : v).replace(/[\u0000-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2060-\u2069\uFEFF]/g, '').slice(0, max);
  const oneLine = (v) => v.replace(/[\r\n|]+/g, ' ').replace(/\s{2,}/g, ' ').trim();
  const lenText = (r) => {
    const l = r.lens;
    if (!l.length) return 'your';
    const lo = Math.min(...l);
    const hi = Math.max(...l);
    return lo === hi ? lo + '-digit' : lo + '–' + hi + ' digit';
  };
  const escapeHtml = (s) => String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

  const loadAttempts = () => {
    try {
      const a = JSON.parse(localStorage.getItem(RATE.key) || '[]');
      return Array.isArray(a) ? a.filter((t) => typeof t === 'number') : [];
    } catch {
      return [];
    }
  };
  const saveAttempts = (a) => {
    try {
      localStorage.setItem(RATE.key, JSON.stringify(a));
    } catch {}
  };

  const state = {
    seg: 0,
    open: null,
    region: 'india',
    faq: 0,
    f: { name: '', company: '', email: '', country: '', cc: 'IN', phone: '', cat: '', consent: false, hp: '' },
    touched: {},
    ccTouched: false,
    startedAt: Date.now(),
    attempts: loadAttempts(),
    notice: '',
    done: false,
    nominationId: '',
    copiedEmail: false,
    copiedId: false,
    lastOpener: null
  };

  const SEG_ICONS = {
    1: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/></svg>',
    2: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z"/><path d="M9 12l2 2 4-4"/></svg>',
    3: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>'
  };

  const CHECK_SVG_SM = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const CHECK_SVG_MD = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const ARROW_RIGHT = '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  function chipFor(a) {
    return a.seg === 3
      ? { chip: a.chip, chipBg: '#E6F5EC', chipFg: '#14532D', chipBgDark: 'rgba(34,197,94,0.18)', chipFgDark: '#BBF7D0' }
      : { chip: a.chip, chipBg: '#EBF1F8', chipFg: '#0B2244', chipBgDark: 'rgba(250,179,27,0.18)', chipFgDark: '#FDE68A' };
  }

  function visibleAwards() {
    return AWARDS.filter((a) => !state.seg || a.seg === state.seg);
  }

  /* ------------------------------------------------------------------------
     1. Key Dates Live Card (Hero)
     ------------------------------------------------------------------------ */
  function renderKeyDates() {
    const now = Date.now();
    const T = {
      open: Date.parse('2027-01-04T00:00:00+05:30'),
      close: Date.parse('2027-01-18T23:59:59+05:30'),
      ceremony: Date.parse('2027-01-28T10:00:00+05:30')
    };
    const daysTo = (t) => Math.max(0, Math.ceil((t - now) / 86400000));
    const inDays = (t) => {
      const n = daysTo(t);
      return n <= 1 ? (n === 1 ? 'Tomorrow' : 'Today') : 'In ' + n + ' days';
    };
    const phase = now < T.open ? 'soon' : now <= T.close ? 'open' : now < T.ceremony ? 'review' : 'done';
    const left = daysTo(T.close);

    const P = {
      soon: {
        pill: 'Opening soon', pillBg: 'rgba(250,179,27,0.16)', pillFg: '#FDE68A', pillDot: '#FAB31B',
        headline: 'Nominations open 4 January',
        sub: 'Explore the eight awards now and find the one that fits your work.',
        cta: 'Explore the awards', ctaHref: '#awards'
      },
      open: {
        pill: 'Open now', pillBg: 'rgba(34,197,94,0.16)', pillFg: '#BBF7D0', pillDot: '#22C55E',
        headline: 'Nominations are open',
        sub: left <= 1 ? 'Last day to apply: applications close 18 January 2027.' : left + ' days left: applications close 18 January 2027.',
        cta: 'How to apply', ctaHref: '#apply'
      },
      review: {
        pill: 'Applications closed', pillBg: 'rgba(148,163,184,0.18)', pillFg: '#E2E8F0', pillDot: '#94A3B8',
        headline: 'Shortlisting & jury review',
        sub: 'Shortlisted candidates are contacted on 20 January; jury results are conveyed on 22 January 2027.',
        cta: 'See the award categories', ctaHref: '#awards'
      },
      done: {
        pill: 'Concluded', pillBg: 'rgba(148,163,184,0.18)', pillFg: '#E2E8F0', pillDot: '#94A3B8',
        headline: 'Winners announced',
        sub: 'The 2027 winners were honoured at the Global ID-Tech Summit in Bengaluru.',
        cta: 'See the award categories', ctaHref: '#awards'
      }
    }[phase];

    const plan = {
      soon: [['next', inDays(T.open)], ['later', ''], ['later', ''], ['later', '']],
      open: [['now', 'Open now'], ['next', left <= 1 ? 'Last day' : left + ' days left'], ['later', ''], ['later', '']],
      review: [['done', ''], ['done', ''], ['now', 'In progress'], ['next', inDays(T.ceremony)]],
      done: [['done', ''], ['done', ''], ['done', ''], ['done', '']]
    }[phase];

    const base = [
      { date: '4 Jan 2027', label: 'Nominations open' },
      { date: '18 Jan 2027', label: 'Applications close' },
      { date: '20–22 Jan 2027', label: 'Shortlist, pitch deck & jury results' },
      { date: '28 Jan 2027', label: 'Awards Ceremony, Bengaluru' }
    ];

    const pillEl = document.getElementById('awStatusPill');
    const headlineEl = document.getElementById('awDatesHeadline');
    const subEl = document.getElementById('awDatesSub');
    const listEl = document.getElementById('awDatesList');
    const ctaEl = document.getElementById('awDatesCta');

    if (pillEl) {
      pillEl.style.background = P.pillBg;
      pillEl.style.color = P.pillFg;
      pillEl.innerHTML = `<span class="aw-status-pill__dot" aria-hidden="true" style="background:${P.pillDot}"></span>${escapeHtml(P.pill)}`;
    }
    if (headlineEl) headlineEl.textContent = P.headline;
    if (subEl) subEl.textContent = P.sub;
    if (ctaEl) {
      ctaEl.setAttribute('href', P.ctaHref);
      ctaEl.innerHTML = `${escapeHtml(P.cta)} ${ARROW_RIGHT}`;
    }

    if (listEl) {
      listEl.innerHTML = base.map((b, i) => {
        const [st, chip] = plan[i];
        const last = i === base.length - 1;
        const dotBg = st === 'done' ? '#15803D' : st === 'now' ? '#F2671D' : 'transparent';
        const dotBorder = st === 'done' ? '#15803D' : st === 'now' ? '#F2671D' : st === 'next' ? '#FAB31B' : 'rgba(255,255,255,0.28)';
        const dotRing = st === 'now' ? '0 0 0 4px rgba(242,103,29,0.25)' : 'none';
        const line = last ? 'transparent' : (st === 'done' ? 'rgba(34,197,94,0.5)' : 'rgba(255,255,255,0.14)');
        const dateColor = st === 'later' ? '#94A3B8' : '#FAB31B';
        const labelColor = st === 'later' ? '#CBD5E1' : '#FFFFFF';
        const chipBg = st === 'now' ? 'rgba(242,103,29,0.2)' : 'rgba(250,179,27,0.14)';
        const chipFg = st === 'now' ? '#FDBA74' : '#FDE68A';

        return `
          <li class="aw-dates-row">
            <span class="aw-dates-row__rail" aria-hidden="true">
              <span class="aw-dates-row__dot" style="background:${dotBg};border:2px solid ${dotBorder};box-shadow:${dotRing}">
                ${st === 'done' ? CHECK_SVG_SM : ''}
              </span>
              <span class="aw-dates-row__line" style="background:${line}"></span>
            </span>
            <span class="aw-dates-row__content">
              <span>
                <span class="aw-dates-row__date" style="color:${dateColor}">${escapeHtml(b.date)}</span>
                <span class="aw-dates-row__label" style="color:${labelColor}">${escapeHtml(b.label)}</span>
              </span>
              ${chip ? `<span class="aw-dates-row__chip" style="background:${chipBg};color:${chipFg}">${escapeHtml(chip)}</span>` : ''}
            </span>
          </li>
        `;
      }).join('');
    }
  }

  /* ------------------------------------------------------------------------
     2. Segment Tabs & Award Cards Grid
     ------------------------------------------------------------------------ */
  function renderCategories() {
    const tabsEl = document.getElementById('awSegTabs');
    const statusEl = document.getElementById('awSegStatus');
    const gridEl = document.getElementById('awCardsGrid');

    if (tabsEl) {
      tabsEl.innerHTML = [0, 1, 2, 3].map((n) => {
        const on = state.seg === n;
        const s = SEGS[n];
        const label = n ? s.short : 'All awards';
        const count = n ? AWARDS.filter((a) => a.seg === n).length : AWARDS.length;
        const dot = n ? s.dot : '#FAB31B';
        return `
          <button type="button" role="tab" aria-selected="${on}" data-aw-seg="${n}" class="aw-tab${on ? ' is-active' : ''}">
            <span class="aw-tab__dot" aria-hidden="true" style="background:${dot}"></span>
            <span>${escapeHtml(label)}</span>
            <span class="aw-tab__count">${count}</span>
          </button>
        `;
      }).join('');
    }

    if (statusEl) {
      const line = state.seg ? SEGS[state.seg].line : 'Open to Indian and international organisations.';
      const open = state.seg ? SEGS[state.seg].open : 'Each award has its own eligibility criteria.';
      statusEl.innerHTML = `${escapeHtml(line)} <strong>${escapeHtml(open)}</strong>`;
    }

    if (gridEl) {
      const list = visibleAwards();
      gridEl.innerHTML = list.map((a) => {
        const seg = SEGS[a.seg];
        const ch = chipFor(a);
        return `
          <button type="button" class="aw-card" data-aw-open="${a.num}" aria-haspopup="dialog">
            <span class="aw-card__top">
              <span class="aw-card__icon" aria-hidden="true" style="background:${seg.tint};color:${seg.color}">
                ${SEG_ICONS[a.seg]}
              </span>
              <span class="aw-card__num" style="color:${seg.color};background:${seg.tint}">${a.num}</span>
            </span>
            <span class="aw-card__seg" style="color:${seg.color}">${escapeHtml(seg.short)}</span>
            <span class="aw-card__title">${escapeHtml(a.title)}</span>
            <span class="aw-card__who">${escapeHtml(a.forWho)}</span>
            <span class="aw-card__foot">
              <span class="aw-card__chip" style="background:${ch.chipBg};color:${ch.chipFg}">${escapeHtml(ch.chip)}</span>
              <span class="aw-card__details">Details ${ARROW_RIGHT}</span>
            </span>
          </button>
        `;
      }).join('');
    }
  }

  /* ------------------------------------------------------------------------
     3. Award Details Modal
     ------------------------------------------------------------------------ */
  function openAwardModal(num, opener) {
    state.open = num;
    if (opener) state.lastOpener = opener;
    renderModal();
    document.body.style.overflow = 'hidden';
    const closeBtn = document.getElementById('awModalClose');
    if (closeBtn) closeBtn.focus();
  }

  function closeAwardModal() {
    state.open = null;
    const modal = document.getElementById('awModal');
    if (modal) modal.hidden = true;
    document.body.style.overflow = '';
    if (state.lastOpener && typeof state.lastOpener.focus === 'function') {
      state.lastOpener.focus();
      state.lastOpener = null;
    }
  }

  function stepAwardModal(dir) {
    const list = visibleAwards().length ? visibleAwards() : AWARDS;
    let i = list.findIndex((a) => a.num === state.open);
    if (i < 0) i = 0;
    state.open = list[(i + dir + list.length) % list.length].num;
    renderModal();
  }

  function renderModal() {
    const modal = document.getElementById('awModal');
    if (!modal) return;
    if (!state.open) {
      modal.hidden = true;
      return;
    }
    const cur = AWARDS.find((a) => a.num === state.open) || AWARDS[0];
    const cs = SEGS[cur.seg];
    const ch = chipFor(cur);
    const list = visibleAwards().length ? visibleAwards() : AWARDS;
    const idx = list.findIndex((a) => a.num === cur.num);
    const prevA = list[(idx - 1 + list.length) % list.length];
    const nextA = list[(idx + 1) % list.length];
    const hasSplit = cur.criteria.some((r) => !r.both);
    const reg = hasSplit ? state.region : 'india';
    const checks = cur.criteria
      .map((r) => ({ label: r.label, text: r.both ? r.india : (reg === 'india' ? r.india : r.global) }))
      .filter((k) => k.text && k.text !== '—');

    document.getElementById('awModalBar').style.background = cs.dot;
    document.getElementById('awModalKicker').textContent = `Category ${cur.num} of 8 · Segment ${cur.seg}: ${cs.short}`;
    document.getElementById('awModalTitle').textContent = cur.title;
    document.getElementById('awModalChips').innerHTML = `
      <span class="aw-modal__chip" style="background:${ch.chipBgDark};color:${ch.chipFgDark}">${escapeHtml(ch.chip)}</span>
      <span class="aw-modal__chip aw-modal__chip--muted">For: ${escapeHtml(cur.forWho)}</span>
    `;

    ['awModalSec1', 'awModalSec2', 'awModalSec3', 'awModalSec4'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.style.color = cs.color;
    });

    document.getElementById('awModalObjective').textContent = cur.objective;
    document.getElementById('awModalWho').textContent = cur.who;

    document.getElementById('awModalAreas').innerHTML = cur.areas.map((a, i) => `
      <li class="aw-area-item">
        <span class="aw-area-item__q" style="color:${cs.color};background:${cs.tint}">Q${i + 1}</span>
        <span class="aw-area-item__label">${escapeHtml(a.label)}</span>
        <span class="aw-area-item__w">${escapeHtml(a.w)}</span>
      </li>
    `).join('');

    document.getElementById('awModalEligHint').textContent = hasSplit
      ? 'Meet every item before you apply. Choose your nominee type:'
      : 'Meet every item before you apply.';

    const regionBox = document.getElementById('awModalRegions');
    if (regionBox) {
      regionBox.hidden = !hasSplit;
      if (hasSplit) {
        regionBox.innerHTML = [['india', 'Indian nominees'], ['global', 'International nominees']].map(([k, label]) => `
          <button type="button" role="radio" aria-checked="${state.region === k}" data-aw-region="${k}" class="aw-region-btn${state.region === k ? ' is-active' : ''}">${label}</button>
        `).join('');
      }
    }

    document.getElementById('awModalChecks').innerHTML = checks.map((k) => `
      <li class="aw-check-item">
        <span class="aw-check-item__badge" aria-hidden="true" style="background:${cs.dot}">${CHECK_SVG_MD}</span>
        <span class="aw-check-item__copy"><strong>${escapeHtml(k.label)}</strong>${escapeHtml(k.text)}</span>
      </li>
    `).join('');

    document.getElementById('awModalPrevLabel').textContent = `${prevA.num} · ${prevA.title}`;
    document.getElementById('awModalNextLabel').textContent = `${nextA.num} · ${nextA.title}`;

    modal.hidden = false;
  }

  /* ------------------------------------------------------------------------
     4. Timeline Steps (Section #how)
     ------------------------------------------------------------------------ */
  function renderTimeline() {
    const el = document.getElementById('awStepsList');
    if (!el) return;
    el.innerHTML = STEPS.map((s) => {
      const dot = s.tone === 'o' ? '#F2671D' : s.tone === 'b' ? '#2563EB' : s.tone === 'g' ? '#15803D' : '#FAB31B';
      return `
        <li class="aw-step${s.tone === 'y' ? ' aw-step--ceremony' : ''}">
          <span class="aw-step__dot" aria-hidden="true" style="background:${dot}"></span>
          <div class="aw-step__date">${escapeHtml(s.date)}</div>
          <div class="aw-step__title">${escapeHtml(s.title)}</div>
          <div class="aw-step__body">${escapeHtml(s.body)}</div>
        </li>
      `;
    }).join('');
  }

  /* ------------------------------------------------------------------------
     5. Nomination Form Validation & Confirmation Flow
     ------------------------------------------------------------------------ */
  function populateSelects() {
    const countrySel = document.getElementById('f-country');
    const ccSel = document.getElementById('f-cc');
    const catSel = document.getElementById('f-cat');

    const others = COUNTRIES.filter((c) => c[0] !== 'IN');

    if (countrySel) {
      countrySel.innerHTML =
        '<option value="">Select country</option>' +
        '<option value="IN">India</option>' +
        '<option value="" disabled>──────────</option>' +
        others.map(([iso, name]) => `<option value="${iso}">${escapeHtml(name)}</option>`).join('');
    }

    if (ccSel) {
      ccSel.innerHTML =
        '<option value="IN">+91 India</option>' +
        '<option value="" disabled>──────────</option>' +
        others.map(([iso, name, code]) => `<option value="${iso}">+${code} ${escapeHtml(name)}</option>`).join('');
      ccSel.value = 'IN';
    }

    if (catSel) {
      catSel.innerHTML =
        '<option value="">Select one award</option>' +
        [1, 2, 3].map((n) => {
          const opts = AWARDS.filter((a) => a.seg === n)
            .map((a) => `<option value="${a.num}">${a.num} · ${escapeHtml(a.title)}</option>`)
            .join('');
          return `<optgroup label="Segment ${n} · ${escapeHtml(SEGS[n].short)}">${opts}</optgroup>`;
        }).join('');
    }
  }

  function phoneError(f) {
    const r = CC[f.cc] || CC.IN;
    const d = f.phone.replace(/[\s\-().]/g, '');
    if (!d) return 'Enter your contact number.';
    if (d[0] === '+') return 'Leave out the country code; choose it from the list.';
    if (!/^\d+$/.test(d)) return 'Use digits only.';
    const ok = r.lens.includes(d.length) || (d[0] === '0' && r.lens.includes(d.length - 1));
    if (!ok) {
      const lt = lenText(r);
      return 'Enter ' + (/^(8|11|18)\b/.test(lt) ? 'an ' : 'a ') + lt + ' number for ' + r.name + ' (+' + r.code + ').';
    }
    if (/^(\d)\1+$/.test(d)) return 'Enter a real contact number.';
    return '';
  }

  function computeErrors() {
    const f = state.f;
    const name = f.name.trim();
    const org = f.company.trim();
    const email = f.email.trim().toLowerCase();
    const repeats = (v) => /(.)\1{4,}/u.test(v);
    return {
      name: !name ? 'Enter your full name.'
        : name.length < 2 ? 'Name is too short.'
        : !NAME_RE.test(name) ? "Use letters, spaces and . ' - only."
        : repeats(name) ? 'Check your name for repeated characters.' : '',
      company: !org ? "Enter your organisation's name."
        : org.length < 2 ? 'Organisation name is too short.'
        : /(https?:\/\/|www\.)/i.test(org) ? "Enter the organisation's name, not a web address."
        : !ORG_RE.test(org) ? "Use letters, numbers, spaces and . , & ' ( ) / + # - only."
        : repeats(org) ? 'Check the name for repeated characters.' : '',
      email: !email ? 'Enter your work email.'
        : (email.length > LIMITS.email || email.includes('..') || !EMAIL_RE.test(email)) ? 'Enter a valid email, e.g. name@organisation.com.'
        : DISPOSABLE.some((dm) => email.endsWith('@' + dm) || email.endsWith('.' + dm)) ? "Temporary email addresses aren't accepted. Use your work email." : '',
      country: f.country && CC[f.country] ? '' : "Choose your organisation's country.",
      phone: phoneError(f),
      cat: f.cat ? '' : 'Choose one award.',
      consent: f.consent ? '' : 'Please confirm to continue.'
    };
  }

  function rateLeft() {
    const now = Date.now();
    const recent = state.attempts.filter((t) => now - t < RATE.windowMs);
    if (recent.length < RATE.max) return 0;
    return Math.max(1, Math.ceil((recent[0] + RATE.windowMs - now) / 60000));
  }

  function generateNominationId(catNum) {
    const code = String(Math.floor(1000 + Math.random() * 9000));
    return `GITS-27-C${catNum}-${code}`;
  }

  function subjectFor(f, nomId) {
    const a = AWARDS.find((x) => x.num === f.cat);
    return 'GITS Awards 2027 | ' + (nomId || '[Nomination ID]') + ' | Cat ' + (a ? a.num : '[No.]') + ' | ' + (a ? a.title : '[Award name]') + ' | ' + (oneLine(f.company) || '[Organisation name]');
  }

  function buildMailHref(f, picked, nomId) {
    const pr = CC[f.cc] || CC.IN;
    const subject = subjectFor(f, nomId);
    const body =
      'Dear Global ID-Tech Summit Secretariat,\n\n' +
      'Please find below our nomination registration details for the Global ID-Tech Summit 2027 ID Excellence Awards.\n\n' +
      'Nomination ID: ' + nomId + '\n' +
      'Award Category: Cat ' + picked.num + ' – ' + picked.title + '\n' +
      'Organisation: ' + oneLine(f.company) + '\n' +
      'Country: ' + (CC[f.country] ? CC[f.country].name : '') + '\n' +
      'Contact Person: ' + oneLine(f.name) + '\n' +
      'Work Email: ' + f.email.trim() + '\n' +
      'Contact Number: +' + pr.code + ' ' + f.phone.trim() + '\n\n' +
      'Regards,\n' + oneLine(f.name);
    return 'mailto:globalidtechsummit@uidai.net.in?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }

  function touchAll() {
    state.touched = { name: true, company: true, email: true, country: true, phone: true, cat: true, consent: true };
    renderFormUI();
  }

  function submitForm(ev) {
    if (ev && ev.preventDefault) ev.preventDefault();
    if (Object.values(computeErrors()).some(Boolean)) {
      touchAll();
      return;
    }
    const picked = AWARDS.find((a) => a.num === state.f.cat);
    if (!picked) {
      touchAll();
      return;
    }
    if (state.f.hp) {
      state.nominationId = generateNominationId(picked.num);
      state.done = true;
      renderFormUI();
      return;
    }
    if (Date.now() - state.startedAt < MIN_FILL_MS) {
      state.notice = 'Please take a moment to check your details, then try again.';
      renderFormUI();
      return;
    }
    const wait = rateLeft();
    if (wait) {
      state.notice = 'Too many requests from this browser. Please try again in ' + wait + (wait === 1 ? ' minute.' : ' minutes.');
      renderFormUI();
      return;
    }
    const now = Date.now();
    state.attempts = [...state.attempts.filter((t) => now - t < RATE.windowMs), now];
    saveAttempts(state.attempts);
    state.nominationId = generateNominationId(picked.num);
    state.done = true;
    state.notice = '';
    state.copiedId = false;
    renderFormUI();
    window.location.href = buildMailHref(state.f, picked, state.nominationId);
  }

  function renderFormUI() {
    const formPane = document.getElementById('awFormPane');
    const donePane = document.getElementById('awDonePane');
    const picked = AWARDS.find((a) => a.num === state.f.cat);
    const isDone = !!state.done && !!picked && !!state.nominationId;

    if (formPane) formPane.hidden = isDone;
    if (donePane) donePane.hidden = !isDone;

    const err = computeErrors();
    const ok = Object.values(err).every((v) => !v);
    const missing = Object.values(err).filter(Boolean).length;
    const pr = CC[state.f.cc] || CC.IN;

    const fieldMap = [
      ['name', 'f-name', 'err-name'],
      ['company', 'f-company', 'err-company'],
      ['email', 'f-email', 'err-email'],
      ['country', 'f-country', 'err-country'],
      ['phone', 'f-phone', 'err-phone'],
      ['cat', 'f-cat', 'err-cat'],
      ['consent', 'f-consent', 'err-consent']
    ];

    fieldMap.forEach(([k, inpId, errId]) => {
      const msg = state.touched[k] ? err[k] : '';
      const inp = document.getElementById(inpId);
      const errEl = document.getElementById(errId);
      if (inp) {
        inp.setAttribute('aria-invalid', msg ? 'true' : 'false');
        inp.classList.toggle('is-invalid', Boolean(msg));
      }
      if (k === 'phone') {
        const ccEl = document.getElementById('f-cc');
        if (ccEl) ccEl.classList.toggle('is-invalid', Boolean(msg));
      }
      if (errEl) errEl.textContent = msg;
    });

    const phoneInp = document.getElementById('f-phone');
    const phoneHint = document.getElementById('hint-phone');
    if (phoneInp) phoneInp.placeholder = pr.iso === 'IN' ? '98765 43210' : 'Phone number';
    if (phoneHint) {
      const shownPhoneErr = state.touched.phone ? err.phone : '';
      phoneHint.textContent = shownPhoneErr ? '' : `${pr.name} (+${pr.code}): ${lenText(pr)} number, without the country code.`;
    }

    const checkEligBtn = document.getElementById('awCheckEligBtn');
    if (checkEligBtn) checkEligBtn.hidden = !picked;

    const readyActions = document.getElementById('awReadyActions');
    const disabledActions = document.getElementById('awDisabledActions');
    if (readyActions) readyActions.hidden = !ok;
    if (disabledActions) disabledActions.hidden = ok;

    const gateEl = document.getElementById('awGateLine');
    if (gateEl) {
      gateEl.textContent = state.notice || (ok
        ? 'Ready. Click above to generate your Nomination ID and submit via email.'
        : `${missing} ${missing === 1 ? 'item left to complete' : 'items left to complete'}`);
      gateEl.classList.toggle('is-error', Boolean(state.notice));
    }

    if (isDone) {
      const mailHref = buildMailHref(state.f, picked, state.nominationId);
      const doneTitle = document.getElementById('awDoneTitle');
      const doneSub = document.getElementById('awDoneSub');
      const nomIdEl = document.getElementById('awNominationId');
      const copyIdBtn = document.getElementById('awCopyIdBtn');
      const openMailBtn = document.getElementById('awOpenMailBtn');

      if (doneTitle) doneTitle.textContent = 'Nomination ID generated';
      if (doneSub) doneSub.textContent = `Cat ${picked.num} · ${picked.title} — ${oneLine(state.f.company)}`;
      if (nomIdEl) nomIdEl.textContent = state.nominationId;
      if (copyIdBtn) copyIdBtn.textContent = state.copiedId ? 'Copied' : 'Copy ID';
      if (openMailBtn) openMailBtn.setAttribute('href', mailHref);
    }

    document.querySelectorAll('[data-aw-copy-email]').forEach((btn) => {
      btn.textContent = state.copiedEmail ? 'Copied' : 'Copy email';
    });
  }

  /* ------------------------------------------------------------------------
     6. FAQ Accordion
     ------------------------------------------------------------------------ */
  function renderFaq() {
    const el = document.getElementById('awFaqList');
    if (!el) return;
    el.innerHTML = FAQS.map((item, i) => {
      const open = state.faq === i;
      return `
        <div class="aw-faq-item">
          <h3>
            <button type="button" class="aw-faq-btn" data-aw-faq="${i}" aria-expanded="${open}">
              <span>${escapeHtml(item.q)}</span>
              <span class="aw-faq-sign" aria-hidden="true">${open ? '−' : '+'}</span>
            </button>
          </h3>
          ${open ? `<p class="aw-faq-ans">${escapeHtml(item.a)}</p>` : ''}
        </div>
      `;
    }).join('');
  }

  /* ------------------------------------------------------------------------
     7. Event Binding & Boot
     ------------------------------------------------------------------------ */
  function copyText(text, onDone) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onDone).catch(onDone);
    } else {
      onDone();
    }
  }

  function initAwardsPage() {
    if (!document.querySelector('.awards-page')) return;

    populateSelects();
    renderKeyDates();
    renderCategories();
    renderTimeline();
    renderFormUI();
    renderFaq();

    setInterval(renderKeyDates, 30000);

    // Segment tabs
    document.getElementById('awSegTabs')?.addEventListener('click', (ev) => {
      const btn = ev.target.closest('[data-aw-seg]');
      if (!btn) return;
      state.seg = Number(btn.getAttribute('data-aw-seg'));
      renderCategories();
    });

    // Open award modal from grid
    document.getElementById('awCardsGrid')?.addEventListener('click', (ev) => {
      const card = ev.target.closest('[data-aw-open]');
      if (!card) return;
      openAwardModal(card.getAttribute('data-aw-open'), card);
    });

    // Modal controls
    document.getElementById('awModalBackdrop')?.addEventListener('click', closeAwardModal);
    document.getElementById('awModalClose')?.addEventListener('click', closeAwardModal);
    document.getElementById('awModalPrev')?.addEventListener('click', () => stepAwardModal(-1));
    document.getElementById('awModalNext')?.addEventListener('click', () => stepAwardModal(1));
    document.getElementById('awModalRegions')?.addEventListener('click', (ev) => {
      const btn = ev.target.closest('[data-aw-region]');
      if (!btn) return;
      state.region = btn.getAttribute('data-aw-region');
      renderModal();
    });
    document.getElementById('awModalApply')?.addEventListener('click', () => {
      const num = state.open;
      closeAwardModal();
      state.done = false;
      state.nominationId = '';
      state.f.cat = num;
      state.touched.cat = true;
      const catSel = document.getElementById('f-cat');
      if (catSel) catSel.value = num;
      renderFormUI();
    });

    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && state.open) {
        closeAwardModal();
      }
    });

    // Form fields
    const bindInput = (id, key, transform) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('input', () => {
        const val = transform(el.value);
        if (el.value !== val) el.value = val;
        state.f[key] = val;
        state.notice = '';
        renderFormUI();
      });
      el.addEventListener('blur', () => {
        state.touched[key] = true;
        renderFormUI();
      });
    };

    bindInput('f-name', 'name', (v) => clean(v, LIMITS.name));
    bindInput('f-company', 'company', (v) => clean(v, LIMITS.company));
    bindInput('f-email', 'email', (v) => clean(v, LIMITS.email).replace(/\s/g, ''));
    bindInput('f-phone', 'phone', (v) => clean(v, LIMITS.phone).replace(/[^\d\s\-()+.]/g, ''));

    const hpEl = document.getElementById('f-website');
    hpEl?.addEventListener('input', () => {
      state.f.hp = clean(hpEl.value, 200);
    });

    const countrySel = document.getElementById('f-country');
    const ccSel = document.getElementById('f-cc');
    countrySel?.addEventListener('change', () => {
      const v = countrySel.value;
      state.f.country = v;
      state.touched.country = true;
      if (!state.ccTouched && CC[v]) {
        state.f.cc = v;
        if (ccSel) ccSel.value = v;
      }
      renderFormUI();
    });
    countrySel?.addEventListener('blur', () => {
      state.touched.country = true;
      renderFormUI();
    });

    ccSel?.addEventListener('change', () => {
      if (CC[ccSel.value]) {
        state.f.cc = ccSel.value;
        state.ccTouched = true;
        renderFormUI();
      }
    });
    ccSel?.addEventListener('blur', () => {
      state.touched.phone = true;
      renderFormUI();
    });

    const catSel = document.getElementById('f-cat');
    catSel?.addEventListener('change', () => {
      state.f.cat = catSel.value;
      state.touched.cat = true;
      renderFormUI();
    });
    catSel?.addEventListener('blur', () => {
      state.touched.cat = true;
      renderFormUI();
    });

    const consentEl = document.getElementById('f-consent');
    consentEl?.addEventListener('change', () => {
      state.f.consent = !!consentEl.checked;
      state.touched.consent = true;
      renderFormUI();
    });

    document.getElementById('awCheckEligBtn')?.addEventListener('click', (ev) => {
      if (state.f.cat) openAwardModal(state.f.cat, ev.currentTarget);
    });

    document.getElementById('awSubmitBtn')?.addEventListener('click', submitForm);
    document.querySelectorAll('[data-aw-touch-all]').forEach((btn) => {
      btn.addEventListener('click', touchAll);
    });

    document.getElementById('awAnotherBtn')?.addEventListener('click', () => {
      state.done = false;
      state.nominationId = '';
      state.notice = '';
      state.f.cat = '';
      state.touched.cat = false;
      state.copiedId = false;
      if (catSel) catSel.value = '';
      renderFormUI();
    });

    // Copy buttons
    document.querySelectorAll('[data-aw-copy-email]').forEach((btn) => {
      btn.addEventListener('click', () => {
        copyText('globalidtechsummit@uidai.net.in', () => {
          state.copiedEmail = true;
          renderFormUI();
        });
      });
    });

    document.getElementById('awCopyIdBtn')?.addEventListener('click', () => {
      if (!state.nominationId) return;
      copyText(state.nominationId, () => {
        state.copiedId = true;
        renderFormUI();
      });
    });

    // FAQ accordion
    document.getElementById('awFaqList')?.addEventListener('click', (ev) => {
      const btn = ev.target.closest('[data-aw-faq]');
      if (!btn) return;
      const idx = Number(btn.getAttribute('data-aw-faq'));
      state.faq = state.faq === idx ? -1 : idx;
      renderFaq();
    });
  }

  document.addEventListener('DOMContentLoaded', initAwardsPage);
})();
