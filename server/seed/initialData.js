export const defaultFirmSettings = {
  key: 'primary',
  firmName: 'Ravindra Vikram Law Associates',
  tagline: 'Clarity in Law. Confidence in Every Decision.',
  locationShort: 'New Delhi, India',
  address: 'Chamber No. 87, Patiala House Courts, India Gate, New Delhi – 110001',
  phone: '+91 11 2338 0000',
  email: 'office@associatesandrv.in',
  officeHours: 'Monday – Saturday, 10:00 AM – 6:30 PM IST',
  managingAdvocate: {
    name: 'Adv. Ravindra Vikram',
    designation: 'Founder & Managing Advocate',
    bio: 'Practising advocate based in New Delhi focusing on strategic litigation, corporate advisory, commercial disputes, and constitutional remedies. Committed to rigorous legal research, transparent client communication, and mentoring emerging legal scholars through the firm’s online research internship initiative.',
    credentials: 'Patiala House Courts & High Court of Delhi · New Delhi',
  },
  aboutIntro:
    'Ravindra Vikram Law Associates is a Delhi-based full-service law firm committed to delivering thoughtful legal guidance, disciplined research, and strategic representation across litigation, advisory, and dispute resolution.',
  vision:
    'To stand as a trusted legal counsel anchored in integrity, precision, and intellectual rigour — ensuring every client understands both the letter of the law and its practical path forward.',
  mission:
    'To combine thorough statutory and precedent analysis with clear, responsive communication, offering practical solutions to individuals, enterprises, and institutions.',
  philosophy:
    'Law is neither abstract nor adversarial for its own sake. Effective advocacy begins with listening deeply, examining every factual nuance, and formulating a strategy grounded in statutory clarity and foresight.',
  socialLinks: {
    facebook: 'https://www.facebook.com/associatesandrv/',
    twitter: 'https://www.twitter.com/associatesandrv',
    youtube: 'https://www.youtube.com/channel/UCCDGK-3d2OhyF-Ehuqq_PMw',
    linkedin: 'https://www.linkedin.com/company/associatesandrv',
  },
  privacyPolicyHtml: `
    <h2>1. Scope & Commitment</h2>
    <p>Ravindra Vikram Law Associates ("the Firm", "we", "our") respects the privacy of visitors to associatesandrv.in. This Privacy Policy explains how personal information submitted through our consultation enquiry form and technical logs is collected, processed, and safeguarded.</p>
    <h2>2. Information We Collect</h2>
    <p>When you submit a consultation enquiry through our website, we collect only the details you voluntarily provide — such as your name, email address, phone number, subject area, and the details of your communication.</p>
    <h2>3. Purpose of Processing & Third-Party Services</h2>
    <ul>
      <li><strong>Transactional Email Delivery (Brevo):</strong> Consultation enquiry notifications and acknowledgements are transmitted securely via Brevo’s transactional email infrastructure.</li>
      <li><strong>Media Delivery (Cloudinary):</strong> Editorial blog imagery and public media assets are hosted and delivered via Cloudinary CDN.</li>
      <li><strong>Communication:</strong> We use your contact details solely to respond to your enquiry. We do not sell, rent, or trade personal data.</li>
    </ul>
    <h2>4. Data Retention & Security</h2>
    <p>Enquiry records are retained only for as long as necessary to address your request or fulfil professional record-keeping obligations. Reasonable technical and administrative safeguards are maintained to protect stored records against unauthorised access.</p>
    <h2>5. Confidentiality Notice</h2>
    <p>Submitting an enquiry through this website does not establish an advocate–client relationship. Please refrain from transmitting confidential, privileged, or time-sensitive court records until the Firm formally confirms engagement.</p>
    <h2>6. Contact & Grievance Redressal</h2>
    <p>For questions, correction requests, or deletion of submitted contact information, please write to us at <a href="mailto:office@associatesandrv.in">office@associatesandrv.in</a> or Chamber No. 87, Patiala House Courts, India Gate, New Delhi – 110001.</p>
  `,
  disclaimerHtml: `
    <h2>Bar Council of India Compliance & Informational Disclaimer</h2>
    <p>In accordance with the rules of the Bar Council of India, advocates and law firms are not permitted to solicit work or advertise. By accessing <strong>associatesandrv.in</strong>, the user acknowledges and confirms the following:</p>
    <ul>
      <li>There has been no advertisement, personal communication, solicitation, invitation, or inducement of any sort whatsoever from Ravindra Vikram Law Associates or any of its members to solicit any work through this website.</li>
      <li>The user wishes to gain more information about Ravindra Vikram Law Associates, its areas of legal knowledge, and published educational resources for their own information and use.</li>
      <li>All legal articles, case notes, and insights published on this website are strictly for general informational and educational purposes and do not constitute legal advice or a formal legal opinion.</li>
      <li>Transmission, receipt, or use of information from this website does not create an advocate–client relationship. Users should seek formal legal counsel tailored to their specific facts before acting upon any material contained herein.</li>
      <li>While the Firm strives to review and update published articles periodically, statutes, rules, and judicial precedents evolve over time; older insights should be verified against current law.</li>
    </ul>
  `,
  seoDefault: {
    metaTitle: 'Ravindra Vikram Law Associates | A Delhi Based Full Service Law Firm',
    metaDescription:
      'Ravindra Vikram Law Associates — A Delhi based full service law firm offering thoughtful legal guidance, strategic representation, legal insights, and online legal internships.',
  },
};

export const initialPracticeAreas = [
  {
    title: 'Corporate & Commercial Law',
    slug: 'corporate-law',
    tagline: 'Entity structuring, commercial contracts, governance & regulatory compliance.',
    shortDescription:
      'Advisory on business incorporation, commercial agreements, corporate governance, shareholder arrangements, and competition compliance across India.',
    overview:
      'Businesses operating in India navigate an evolving matrix of company law, commercial contracts, and regulatory compliances. Our corporate and commercial practice supports founders, closely held companies, and commercial enterprises from formation through day-to-day contracting and governance.',
    mattersCovered: [
      'Company incorporation including Private Limited, LLP & One Person Company (OPC)',
      'Drafting & vetting commercial contracts, NDAs, MoUs, and vendor agreements',
      'Shareholders’ agreements, founder arrangements, and corporate governance advisory',
      'Force majeure risk allocation and contractual performance disputes',
      'Competition & antitrust compliance advisory under the Competition Act, 2002',
    ],
    legalFramework: [
      { statute: 'Companies Act, 2013', description: 'Incorporation, director duties, board governance, and statutory filings.' },
      { statute: 'Indian Contract Act, 1872', description: 'Enforceability, breach remedies, indemnity, and frustration of contract.' },
      { statute: 'Competition Act, 2002', description: 'Anti-competitive agreements, abuse of dominance, and combination rules.' },
    ],
    firmApproach: [
      'Pre-emptive contract drafting focused on clarity and dispute avoidance.',
      'Commercial pragmatism paired with strict statutory compliance.',
      'Thorough due diligence before capital or strategic commitments.',
    ],
    image: { url: '/images/practice-scales.jpg', publicId: '' },
    order: 1,
    published: true,
  },
  {
    title: 'Family & Matrimonial Law',
    slug: 'family-law',
    tagline: 'Dignified counsel in mediation, custody, maintenance & domestic protection.',
    shortDescription:
      'Sensitive, structured representation in matrimonial disputes, mediation settlements, child custody, maintenance, and domestic violence proceedings.',
    overview:
      'Family disputes demand both legal precision and measured human empathy. We guide clients through contested and mediated resolutions with discretion, prioritising constructive settlement where possible and resolute court representation where necessary.',
    mattersCovered: [
      'Mutual consent divorce and court-referred matrimonial mediation',
      'Child custody, guardianship, and structured visitation arrangements',
      'Maintenance and alimony proceedings before Family Courts',
      'Protection orders and relief under domestic violence legislation',
      'Succession, wills, and family property settlement documentation',
    ],
    legalFramework: [
      { statute: 'Hindu Marriage Act, 1955 & Special Marriage Act, 1954', description: 'Matrimonial reliefs, judicial separation, and divorce procedures.' },
      { statute: 'Guardians and Wards Act, 1890', description: 'Welfare of the child standard in custody and guardianship matters.' },
      { statute: 'Protection of Women from Domestic Violence Act, 2005', description: 'Civil protection orders, residence orders, and monetary relief.' },
    ],
    firmApproach: [
      'Prioritising mediation and amicable settlement where constructive.',
      'Child-centric advocacy in custody and guardianship proceedings.',
      'Complete confidentiality and respectful client communication.',
    ],
    image: { url: '/images/about-chambers.jpg', publicId: '' },
    order: 2,
    published: true,
  },
  {
    title: 'Arbitration & Dispute Resolution',
    slug: 'arbitration',
    tagline: 'Domestic commercial arbitration, interim reliefs & enforcement strategy.',
    shortDescription:
      'Representation across institutional and ad-hoc arbitrations, Section 9 interim applications, Section 34 challenges, and commercial mediation.',
    overview:
      'Commercial disputes require timely, cost-conscious forums for resolution. We represent claimants and respondents across domestic arbitration proceedings, pre-arbitral interim measures before courts, and enforcement or challenge of arbitral awards.',
    mattersCovered: [
      'Drafting and review of enforceable arbitration clauses',
      'Interim measures under Section 9 & appointment of arbitrators under Section 11',
      'Representation in ad-hoc and institutional arbitral proceedings',
      'Setting aside applications (Section 34) and award enforcement (Section 36)',
      'Pre-institution commercial mediation and negotiated settlements',
    ],
    legalFramework: [
      { statute: 'Arbitration and Conciliation Act, 1996', description: 'Domestic arbitration procedure, interim reliefs, and award challenge.' },
      { statute: 'Commercial Courts Act, 2015', description: 'Dedicated commercial division timelines and mandatory pre-institution mediation.' },
      { statute: 'Mediation Act, 2023', description: 'Statutory recognition and enforcement of mediated settlement agreements.' },
    ],
    firmApproach: [
      'Early case assessment and documentary chronology building.',
      'Focused evidentiary strategy tailored for arbitral tribunals.',
      'Protecting commercial continuity alongside dispute resolution.',
    ],
    image: { url: '/images/hero-courthouse.jpg', publicId: '' },
    order: 3,
    published: true,
  },
  {
    title: 'Constitutional Law',
    slug: 'constitutional-law',
    tagline: 'Writ remedies, fundamental rights & administrative law accountability.',
    shortDescription:
      'Constitutional writ petitions before High Courts, judicial review of administrative action, and protection of fundamental rights.',
    overview:
      'Constitutional remedies serve as a vital safeguard against arbitrary state or statutory action. We assist individuals and institutions in evaluating writ jurisdiction, challenging ultra vires orders, and enforcing procedural fairness.',
    mattersCovered: [
      'Writ petitions under Article 226 (Certiorari, Mandamus, Prohibition, Quo Warranto)',
      'Judicial review of administrative and regulatory actions',
      'Fundamental rights enforcement and natural justice challenges',
      'Public law and statutory interpretation opinions',
    ],
    legalFramework: [
      { statute: 'Constitution of India (Articles 14, 19, 21, 32 & 226)', description: 'Fundamental rights guarantees and writ jurisdiction of High Courts and the Supreme Court.' },
      { statute: 'Principles of Administrative Law', description: 'Natural justice, proportionality, and reasoned decision-making.' },
    ],
    firmApproach: [
      'Rigorous constitutional research grounded in precedent.',
      'Careful evaluation of alternative statutory remedies prior to writ filing.',
      'Clear, persuasive written pleadings and oral submissions.',
    ],
    image: { url: '/images/insights-column.jpg', publicId: '' },
    order: 4,
    published: true,
  },
  {
    title: 'Intellectual Property Rights',
    slug: 'intellectual-property',
    tagline: 'Brand protection, copyright strategy, licensing & infringement remedies.',
    shortDescription:
      'Advisory on trademark registration, copyright protection, IP licensing contracts, and civil enforcement against infringement.',
    overview:
      'Intangible assets define modern enterprise value. We help creators, startups, and established businesses identify, register, commercialise, and defend their trademarks, copyrights, and proprietary know-how.',
    mattersCovered: [
      'Trademark clearance searches, prosecution, oppositions & renewals',
      'Copyright registration and ownership structuring for creative & software works',
      'IP assignment, licensing, and franchise agreements',
      'Cease-and-desist notices and civil passing-off / infringement actions',
    ],
    legalFramework: [
      { statute: 'Trade Marks Act, 1999', description: 'Registration, infringement remedies, and common law passing-off protection.' },
      { statute: 'Copyright Act, 1957', description: 'Literary, artistic, digital, and software work protections.' },
      { statute: 'Designs Act, 2000', description: 'Industrial design protection for visual product features.' },
    ],
    firmApproach: [
      'Aligning IP registration strategy with commercial growth milestones.',
      'Clear chain-of-title contracts with employees and external agencies.',
      'Measured enforcement balancing deterrence with commercial efficiency.',
    ],
    image: { url: '/images/internship-research.jpg', publicId: '' },
    order: 5,
    published: true,
  },
  {
    title: 'Cyber & Data Privacy Law',
    slug: 'cyber-law',
    tagline: 'Digital privacy compliance, cyber harassment remedies & IT Act advisory.',
    shortDescription:
      'Legal guidance on data protection obligations, cyber stalking remedies, online defamation, and electronic evidence.',
    overview:
      'As commerce and communication move online, legal exposure spans statutory data protection compliance and individual remedies against digital harassment, impersonation, and unauthorised data misuse.',
    mattersCovered: [
      'Advisory on India’s Digital Personal Data Protection (DPDP) framework',
      'Legal remedies for cyber stalking, impersonation, and online harassment',
      'Website terms of service, privacy notices, and consent architecture',
      'Digital evidence admissibility and intermediary takedown notices',
    ],
    legalFramework: [
      { statute: 'Information Technology Act, 2000', description: 'Cyber offences, intermediary guidelines, and electronic records.' },
      { statute: 'Digital Personal Data Protection Act, 2023', description: 'Consent-based personal data processing and Data Fiduciary duties.' },
      { statute: 'Bharatiya Nyaya Sanhita / IPC Provisions', description: 'Criminal remedies for stalking, intimidation, and identity fraud.' },
    ],
    firmApproach: [
      'Rapid documentation and preservation of digital evidence.',
      'Coordinated civil takedown and statutory complaint strategies.',
      'Practical privacy governance tailored for digital-first businesses.',
    ],
    image: { url: '/images/practice-scales.jpg', publicId: '' },
    order: 6,
    published: true,
  },
  {
    title: 'Civil & Criminal Law',
    slug: 'civil-criminal-law',
    tagline: 'Trial advocacy, bail, parole & furlough petitions, and civil litigation.',
    shortDescription:
      'Representation in civil suits, injunctions, recovery matters, criminal trials, bail applications, parole, and furlough proceedings before Delhi courts.',
    overview:
      'Rooted in active practice at Patiala House Courts and Delhi forums, our litigation team handles both civil disputes and criminal defence with disciplined courtroom preparation.',
    mattersCovered: [
      'Civil suits for recovery, specific performance, and permanent injunctions',
      'Regular and anticipatory bail applications and quashing petitions',
      'Parole and furlough applications and prisoner rights remedies',
      'Negotiable Instruments Act (Section 138) cheque dishonour proceedings',
    ],
    legalFramework: [
      { statute: 'Code of Civil Procedure, 1908', description: 'Civil pleadings, interim injunctions, execution, and appellate procedure.' },
      { statute: 'BNSS, 2023 / CrPC, 1973 & BNS, 2023', description: 'Criminal procedure, bail jurisprudence, and substantive offences.' },
      { statute: 'Delhi Prison Rules, 2018', description: 'Statutory framework governing parole and furlough eligibility.' },
    ],
    firmApproach: [
      'Meticulous case-file verification and witness preparation.',
      'Transparent updates at every procedural stage.',
      'Focused pleadings built for courtroom precision.',
    ],
    image: { url: '/images/hero-courthouse.jpg', publicId: '' },
    order: 7,
    published: true,
  },
  {
    title: 'Environmental Law',
    slug: 'environmental-law',
    tagline: 'Regulatory compliance, NGT representation & sustainability advisory.',
    shortDescription:
      'Counsel on environmental clearances, pollution control norms, and matters before the National Green Tribunal.',
    overview:
      'Industrial projects and urban developments increasingly require proactive environmental compliance. We assist stakeholders in interpreting statutory norms, responding to regulatory notices, and participating in environmental proceedings.',
    mattersCovered: [
      'Environmental Impact Assessment (EIA) and regulatory clearance review',
      'Representation before the National Green Tribunal (NGT)',
      'Pollution Control Board compliance notices and remediation plans',
      'Public interest environmental compliance research',
    ],
    legalFramework: [
      { statute: 'Environment (Protection) Act, 1986', description: 'Umbrella environmental standards and EIA notifications.' },
      { statute: 'National Green Tribunal Act, 2010', description: 'Specialised adjudication of environmental disputes and compensation.' },
    ],
    firmApproach: [
      'Technical-legal coordination on environmental compliance reports.',
      'Preventive audit of statutory permissions prior to project execution.',
    ],
    image: { url: '/images/insights-column.jpg', publicId: '' },
    order: 8,
    published: true,
  },
];

export const initialArticles = [
  {
    title: 'Data Privacy Laws in India: From IT Rules to the DPDP Framework',
    slug: 'data-privacy-laws-in-india',
    category: 'Cyber & Data Privacy Law',
    excerpt:
      'An analytical overview of personal data governance in India, tracing reasonable security practices under the IT Act to consent-centric obligations under the Digital Personal Data Protection Act, 2023.',
    content: `## Evolution of Data Protection in India

India’s data privacy architecture has undergone a decisive transformation over the past decade. What began as sector-specific safeguards and Rule 43A sensitivity norms under the Information Technology Act, 2000 has evolved into a dedicated statutory regime following the Supreme Court’s landmark recognition of privacy as a fundamental right in *Justice K.S. Puttaswamy (Retd.) v. Union of India*.

## Core Principles of the Digital Personal Data Protection Act

Under the Digital Personal Data Protection Act, 2023 (DPDP Act), entities that determine the purpose and means of processing digital personal datatermed **Data Fiduciaries**must anchor processing on free, specific, informed, and unambiguous consent or specified legitimate uses.

### Notice and Consent Standards

Before or at the time of requesting consent, a Data Fiduciary must provide a clear, itemised notice detailing the personal data sought and the specific purpose of processing, along with how the Data Principal can withdraw consent or file grievances.

### Rights of Data Principals

Individuals ("Data Principals") are empowered with rights to access information about processed data, seek correction and erasure, nominate representatives, and access accessible grievance redressal mechanisms.

## Practical Compliance Takeaways for Businesses

1. **Map Data Flows:** Identify what personal data is collected across websites, client intake forms, and HR workflows.
2. **Audit Consent Language:** Replace bundled, vague checkboxes with clear purpose-specific notices.
3. **Vendor & Processor Contracts:** Ensure cloud hosts, email gateways, and analytics partners maintain robust security safeguards.

## Conclusion

Compliance with modern Indian data privacy law is not merely a technical formalityit is foundational to institutional credibility and client trust.`,
    featuredImage: {
      url: '/images/practice-scales.jpg',
      publicId: '',
      alt: 'Sculptural scales of justice representing data privacy governance',
    },
    author: { name: 'Adv. Ravindra Vikram', role: 'Managing Advocate' },
    publishedAt: new Date('2025-11-18T10:00:00Z'),
    readingTime: 6,
    featured: true,
    tags: ['Data Privacy', 'DPDP Act', 'IT Act', 'Compliance'],
    status: 'published',
    legalReviewNote: 'Updated to reflect the Digital Personal Data Protection Act, 2023 alongside existing IT Act rules.',
  },
  {
    title: 'Force Majeure Clauses in Commercial Contracts: Scope & Judicial Interpretation',
    slug: 'force-majeure-clauses-in-contracts',
    category: 'Arbitration & Dispute Resolution',
    excerpt:
      'Examining when extraordinary events excuse contractual performance under Indian law, distinguishing express force majeure clauses from Section 56 frustration.',
    content: `## Understanding Force Majeure in Indian Contract Law

A **Force Majeure** clause allocates risk when extraordinary events beyond the reasonable control of contracting partiessuch as natural disasters, war, epidemics, or governmental prohibitionsprevent or delay performance. Unlike civil law jurisdictions where force majeure is implied by statute, Indian law treats force majeure strictly as a creature of contract.

## Express Clauses vs. Section 56 (Doctrine of Frustration)

Indian courts consistently draw a sharp boundary between:

### Section 32 of the Indian Contract Act, 1872

Where a contract itself contains an express or implied force majeure clause governing supervening events, Section 32 applies, and relief is strictly limited to the triggers, notice timelines, and consequences agreed in that clause.

### Section 56 of the Indian Contract Act, 1872

Only where there is no governing contractual provision does Section 56 operaterendering a contract void if performance becomes genuinely impossible or unlawful, not merely commercially onerous or expensive.

## Key Lessons from Supreme Court Precedents

In *Energy Watchdog v. CERC* and subsequent commercial rulings, courts reaffirmed that economic hardship, price escalation, or unexpected market shifts do not automatically excuse performance. Parties invoking force majeure must establish:

- The event falls squarely within the enumerated contractual definition.
- Non-performance was directly caused by the event, not pre-existing default.
- Mandatory notice and mitigation steps were diligently observed.

## Drafting Recommendations

Commercial contracts should avoid vague boilerplate. Precision in defining qualifying events, mandatory notice windows, suspension vs. termination rights, and payment obligations prevents protracted arbitral disputes.`,
    featuredImage: {
      url: '/images/hero-courthouse.jpg',
      publicId: '',
      alt: 'Neoclassical courthouse colonnade',
    },
    author: { name: 'Adv. Ravindra Vikram', role: 'Managing Advocate' },
    publishedAt: new Date('2025-09-12T10:00:00Z'),
    readingTime: 5,
    featured: true,
    tags: ['Contracts', 'Force Majeure', 'Arbitration', 'Indian Contract Act'],
    status: 'published',
    legalReviewNote: '',
  },
  {
    title: 'Divorce Through Mediation: A Constructive Path in Matrimonial Disputes',
    slug: 'divorce-through-mediation',
    category: 'Family & Matrimonial Law',
    excerpt:
      'How court-annexed and private mediation help separating spouses reach dignified, durable settlements over custody, maintenance, and property without prolonged adversarial trials.',
    content: `## Why Mediation Matters in Matrimonial Matters

Litigation in family courts often intensifies emotional strain while stretching over years. **Mediation** offers a confidential, structured, and voluntary dialogue facilitated by a neutral trained mediatorallowing parties to retain agency over decisions affecting their future and their children.

## Legal Recognition in India

Section 89 of the Code of Civil Procedure, 1908, Section 9 of the Family Courts Act, 1984, and the Mediation Act, 2023 strongly encourage courts to refer matrimonial disputes to mediation at the earliest stage.

### Confidentiality and Non-Binding Until Signed

Statements, proposals, or concessions made during mediation sessions are strictly confidential and cannot be used as admissions in contested court proceedings if mediation does not result in an agreement.

## Key Terms Addressed in a Mediated Settlement

1. **Parenting & Custody Schedules:** Tailored visitation, schooling, and holiday arrangements centred on the child’s welfare.
2. **Financial Maintenance & Alimony:** Clear lump-sum or periodic arrangements avoiding future execution disputes.
3. **Return of Stridhan & Joint Assets:** Transparent inventory and timelines for exchange or division.
4. **Withdrawal of Collateral Proceedings:** Coordinated closure of pending civil or criminal complaints once terms are honoured.

## Enforcing the Settlement

Once reduced into a signed **Settlement Agreement** and recorded by the Family Court, the terms form the basis of a binding decreetypically paving the way for a smooth mutual consent divorce under Section 13B of the Hindu Marriage Act or analogous provisions.`,
    featuredImage: {
      url: '/images/about-chambers.jpg',
      publicId: '',
      alt: 'Quiet advocate chambers and law library',
    },
    author: { name: 'Editorial Legal Desk', role: 'Ravindra Vikram Law Associates' },
    publishedAt: new Date('2025-07-04T10:00:00Z'),
    readingTime: 5,
    featured: true,
    tags: ['Mediation', 'Family Law', 'Divorce', 'Settlement'],
    status: 'published',
    legalReviewNote: '',
  },
  {
    title: 'One Person Company (OPC) Registration in India: Structure, Rules & Benefits',
    slug: 'one-person-company-registration-india',
    category: 'Corporate & Commercial Law',
    excerpt:
      'A practical guide for solo founders on incorporating an OPC under the Companies Act, 2013covering eligibility, nominee requirements, compliance, and conversion rules.',
    content: `## What is a One Person Company?

Introduced by the Companies Act, 2013, the **One Person Company (OPC)** enables a single entrepreneur to operate a corporate entity with limited liability and a separate legal identity, bridging the gap between a sole proprietorship and a private limited company.

## Eligibility & Nominee Requirement

- Only a natural person who is an Indian citizen (whether resident in India or otherwise, following 2021 amendments) can incorporate an OPC.
- One natural person cannot incorporate more than one OPC or act as nominee in more than one OPC.
- The sole member must designate a **nominee** who becomes the member in the event of the subscriber’s death or incapacity.

## Step-by-Step Incorporation Workflow

1. Obtain a **Digital Signature Certificate (DSC)** and Director Identification Number (DIN).
2. Reserve a unique company name via the MCA SPICe+ Part A portal.
3. File **SPICe+ Part B** along with e-MoA, e-AoA, and nominee consent (Form INC-3).
4. Receive the Certificate of Incorporation alongside PAN, TAN, and statutory registrations.

## Advantages & Limitations to Weigh

An OPC enjoys limited liability, perpetual succession via its nominee, and reduced compliance exemptions (such as fewer mandatory board meetings). However, an OPC cannot carry out Non-Banking Financial Investment activities and must convert into a Private or Public Limited Company if raising institutional equity from multiple shareholders.`,
    featuredImage: {
      url: '/images/internship-research.jpg',
      publicId: '',
      alt: 'Corporate legal brief and fountain pen on desk',
    },
    author: { name: 'Corporate Advisory Desk', role: 'Ravindra Vikram Law Associates' },
    publishedAt: new Date('2025-04-22T10:00:00Z'),
    readingTime: 4,
    featured: false,
    tags: ['OPC', 'Incorporation', 'Companies Act', 'Startups'],
    status: 'published',
    legalReviewNote: 'Reviewed against Companies (Incorporation) Second Amendment Rules relaxing residency & turnover thresholds.',
  },
  {
    title: 'Legal Remedies for Cyber Stalking & Online Harassment in India',
    slug: 'legal-remedy-for-cyber-stalking',
    category: 'Cyber & Data Privacy Law',
    excerpt:
      'Understanding statutory protections, digital evidence preservation, police reporting, and court takedown remedies available to victims of cyber stalking.',
    content: `## Recognising Cyber Stalking

Cyber stalking encompasses repeated digital monitoring, unwanted contact, threats, impersonation, doxxing, or sharing non-consensual imagery across messaging apps, email, or social platforms.

## Statutory Framework

Indian law addresses cyber stalking through both criminal sanctions and civil/intermediary remedies:

- **Bharatiya Nyaya Sanhita (BNS), 2023 (corresponding to Section 354D IPC):** Criminalises stalking, including monitoring the use of internet, email, or electronic communication.
- **Information Technology Act, 2000:** Penalises identity theft (Section 66C), cheating by personation (Section 66D), and violation of privacy / publication of private images (Sections 66E, 67, 67A).
- **IT (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021:** Requires social platforms to act swiftly upon grievances involving non-consensual imagery or impersonation.

## Immediate Practical Steps

1. **Preserve Digital Evidence:** Capture full-page screenshots showing URLs, timestamps, account handles, and message headersdo not delete threads prematurely.
2. **Report on Cybercrime Portal & Local Police:** File a complaint via *cybercrime.gov.in* or the jurisdictional cyber cell.
3. **Platform Grievance Officer & Civil Injunction:** Issue formal takedown requests and, where urgent restraint is needed, approach civil courts for John Doe or targeted injunctions.`,
    featuredImage: {
      url: '/images/insights-column.jpg',
      publicId: '',
      alt: 'Architectural shadow and light representing legal protection',
    },
    author: { name: 'Adv. Ravindra Vikram', role: 'Managing Advocate' },
    publishedAt: new Date('2025-02-15T10:00:00Z'),
    readingTime: 5,
    featured: false,
    tags: ['Cyber Stalking', 'IT Act', 'Digital Rights', 'Criminal Remedy'],
    status: 'published',
    legalReviewNote: 'Updated with references to BNS 2023 alongside legacy IPC Section 354D.',
  },
  {
    title: 'Antitrust Laws in India: Understanding the Competition Act, 2002',
    slug: 'antitrust-laws-in-india',
    category: 'Corporate & Commercial Law',
    excerpt:
      'How the Competition Commission of India regulates cartels, vertical restraints, abuse of dominance, and high-value mergers and acquisitions.',
    content: `## Purpose of Competition Law

Healthy markets depend on fair rivalry rather than collusion or exclusionary conduct. India’s **Competition Act, 2002** (enforced by the Competition Commission of India  CCI) replaced the erstwhile MRTP Act to promote consumer welfare and competitive markets.

## Three Pillars of Enforcement

### 1. Anti-Competitive Agreements (Section 3)

Horizontal agreements among competitorssuch as price fixing, bid rigging, or market allocation (cartels)are presumed to cause an Appreciable Adverse Effect on Competition (AAEC). Vertical agreements (such as resale price maintenance or exclusive supply) are assessed under the rule of reason.

### 2. Abuse of Dominant Position (Section 4)

Holding a dominant market share is lawful; *abusing* that dominance through predatory pricing, unfair conditions, or denial of market access is prohibited.

### 3. Regulation of Combinations (Sections 5 & 6)

Mergers, acquisitions, and amalgamations crossing prescribed asset, turnover, or deal-value thresholds require prior CCI notification and clearance.

## Key Compliance Considerations

Commercial distribution policies, trade association participation, and exclusivity clauses should be reviewed carefully to avoid inadvertent Section 3 exposure.`,
    featuredImage: {
      url: '/images/practice-scales.jpg',
      publicId: '',
      alt: 'Brass scales of justice on travertine stone',
    },
    author: { name: 'Corporate Advisory Desk', role: 'Ravindra Vikram Law Associates' },
    publishedAt: new Date('2024-11-08T10:00:00Z'),
    readingTime: 5,
    featured: false,
    tags: ['Antitrust', 'CCI', 'Competition Act', 'Corporate Law'],
    status: 'published',
    legalReviewNote: 'Reviewed in light of Competition (Amendment) Act, 2023 deal-value thresholds.',
  },
  {
    title: 'Regulations for Custody of a Child in India: The Welfare Principle',
    slug: 'regulations-for-custody-of-a-child',
    category: 'Family & Matrimonial Law',
    excerpt:
      'Exploring how Indian courts weigh the paramount welfare of the child across sole, joint, and interim custody applications.',
    content: `## The Paramount Consideration: Welfare of the Child

Across personal laws and the **Guardians and Wards Act, 1890**, Indian courts apply one overriding standard: the **best interests and welfare of the child**. Parental rights remain subordinate to the child’s emotional, educational, physical, and moral wellbeing.

## Types of Custody Orders

- **Physical Custody:** Where the child resides on a day-to-day basis, paired with structured visitation for the non-custodial parent.
- **Joint / Shared Parenting:** Increasingly encouraged by Family Courts where both parents cooperate effectively in the child’s upbringing.
- **Legal Custody:** Authority to take major decisions concerning schooling, healthcare, and travel.

## Factors Courts Evaluate

Courts assess stability of the home environment, emotional bond with each parent, availability of caregiving support, continuity of schooling, andwhere the child is mature enough to form an intelligent preferencethe child’s own wishes during judicial interaction.`,
    featuredImage: {
      url: '/images/about-chambers.jpg',
      publicId: '',
      alt: 'Law library bookshelves',
    },
    author: { name: 'Editorial Legal Desk', role: 'Ravindra Vikram Law Associates' },
    publishedAt: new Date('2024-08-19T10:00:00Z'),
    readingTime: 4,
    featured: false,
    tags: ['Child Custody', 'Guardianship', 'Family Court'],
    status: 'published',
    legalReviewNote: '',
  },
  {
    title: 'Parole and Furlough in India: Legal Distinction & Eligibility',
    slug: 'parole-and-furlough-in-india',
    category: 'Civil & Criminal Law',
    excerpt:
      'Clarifying the statutory distinction between parole and furlough, grounds for temporary release, and judicial safeguards under Delhi Prison Rules.',
    content: `## Temporary Release within Correctional Jurisprudence

Indian correctional law recognises that humane rehabilitation requires structured ties with family and society. **Parole** and **furlough** are both mechanisms for temporary release of a convict, yet they differ fundamentally in purpose and entitlement.

## Parole vs. Furlough

### Parole

Parole is granted for a specific, pressing exigencysuch as serious illness in the family, marriage of a close relative, childbirth, or filing a Special Leave Petition. It is discretionary and requires demonstrable cause.

### Furlough

Furlough is earned as an incentive for good conduct after serving a stipulated period of sentence, intended to break the monotony of prolonged incarceration and preserve family bonds. Unlike parole, furlough periods generally count toward the sentence served (subject to applicable prison rules).

## Judicial Review

Where administrative authorities reject parole or furlough arbitrarily or rely on mechanical police reports without assessing actual conduct, convicts may invoke writ jurisdiction before the High Court under Article 226.`,
    featuredImage: {
      url: '/images/hero-courthouse.jpg',
      publicId: '',
      alt: 'Courthouse stone pillars at dusk',
    },
    author: { name: 'Litigation Research Desk', role: 'Ravindra Vikram Law Associates' },
    publishedAt: new Date('2024-05-14T10:00:00Z'),
    readingTime: 4,
    featured: false,
    tags: ['Parole', 'Furlough', 'Criminal Law', 'Delhi Prison Rules'],
    status: 'published',
    legalReviewNote: '',
  },
  {
    title: 'Registering a Business in India: Choosing the Right Legal Vehicle',
    slug: 'registering-a-business-in-india',
    category: 'Corporate & Commercial Law',
    excerpt:
      'Comparing Sole Proprietorships, Partnerships, LLPs, and Private Limited Companies to help founders align liability, taxation, and investor readiness.',
    content: `## Selecting an Appropriate Business Structure

Before launching operations in India, founders must align their legal structure with capital plans, liability appetite, and regulatory obligations.

## Comparing Core Business Entities

1. **Sole Proprietorship:** Minimal setup cost, no separate legal personality, unlimited personal liability.
2. **Partnership Firm:** Governed by the Indian Partnership Act, 1932; flexible internal governance via partnership deed, though partners bear joint and several liability.
3. **Limited Liability Partnership (LLP):** Combines operational flexibility with limited liability and lower annual compliance than a company.
4. **Private Limited Company:** Preferred for institutional investment, ESOPs, and scalable governance under the Companies Act, 2013.

## Essential Post-Registration Compliances

Irrespective of entity choice, businesses should evaluate PAN/TAN, GST registration thresholds, Udyam MSME registration, Shops & Establishments licensing, and trademark protection early in their lifecycle.`,
    featuredImage: {
      url: '/images/internship-research.jpg',
      publicId: '',
      alt: 'Legal journals and fountain pen',
    },
    author: { name: 'Corporate Advisory Desk', role: 'Ravindra Vikram Law Associates' },
    publishedAt: new Date('2024-02-10T10:00:00Z'),
    readingTime: 5,
    featured: false,
    tags: ['Business Registration', 'LLP', 'Private Limited', 'Founders'],
    status: 'published',
    legalReviewNote: '',
  },
  {
    title: 'Protection Against Domestic Abuse and Violence: Civil & Criminal Remedies',
    slug: 'domestic-abuse-and-violence-legal-remedies',
    category: 'Family & Matrimonial Law',
    excerpt:
      'An overview of protection orders, right to residence, monetary relief, and criminal safeguards available to aggrieved persons in domestic relationships.',
    content: `## Dual Statutory Safeguards

Indian law provides both urgent **civil protection** under the Protection of Women from Domestic Violence Act, 2005 (PWDVA) and **criminal prosecution** for cruelty and assault under penal statutes.

## Reliefs Available Under the PWDVA, 2005

The Act adopts a broad definition of domestic abusecovering physical, sexual, verbal, emotional, and economic abuse within a shared household. An aggrieved woman may seek:

- **Protection Orders (Section 18):** Prohibiting the respondent from committing acts of violence or contacting the aggrieved person.
- **Residence Orders (Section 19):** Protecting the right to reside in the shared household without unlawful dispossession.
- **Monetary Relief & Maintenance (Section 20):** Covering medical expenses, loss of earnings, and daily sustenance.
- **Temporary Custody Orders (Section 21):** Interim custody of children during proceedings.

## Parallel Criminal Remedies

Where conduct amounts to cognisable cruelty or assault, complaints may also be lodged before police authorities or magistrates alongside civil PWDVA proceedings before the Metropolitan Magistrate.`,
    featuredImage: {
      url: '/images/insights-column.jpg',
      publicId: '',
      alt: 'Classical sandstone architectural detail',
    },
    author: { name: 'Editorial Legal Desk', role: 'Ravindra Vikram Law Associates' },
    publishedAt: new Date('2023-11-25T10:00:00Z'),
    readingTime: 5,
    featured: false,
    tags: ['PWDVA', 'Domestic Violence', 'Protection Orders', 'Family Law'],
    status: 'published',
    legalReviewNote: 'Historically reviewed; procedural references remain aligned with Magistrate reliefs under PWDVA 2005.',
  },
];
