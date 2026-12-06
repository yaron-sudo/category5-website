// English texts of the legal pages (/en/legal/terms, privacy, accessibility). The Hebrew terms and privacy
// texts live in the CMS; these are a translation of the text as published on 02.12.2026. The English legal
// wording is for the client's legal review before it goes live (flagged in the hand-off).
import type { LegalSection } from '@/components/c5/LegalPage.astro'

const url = (href: string) => `<a href="${href}" dir="ltr" target="_blank" rel="noopener" style="color: #141414; overflow-wrap: anywhere">${href}</a>`
const EMAIL = 'info@ethical-supplements.com'

export const TERMS_EN: LegalSection[] = [
  { title: 'Introduction', paragraphs: [
    'This website is operated by Ethical Supplements (hereinafter: “the Company”, “the Site”).',
    'Use of the Site and its services is subject to these terms. Entering the Site, making a purchase or using the services constitutes irrevocable agreement to the terms of use.',
    'If you do not agree to the terms, you may not use the Site.',
  ] },
  { title: 'Use of the Site', paragraphs: [
    'The Site is intended for users aged 18 and over. A minor requires the approval of a parent or guardian.',
    'It is prohibited to use the Site for any unlawful purpose, including fraud, infringement of intellectual property rights or intrusion into systems.',
    'The Company may restrict, suspend or terminate the use of a user who has breached these terms.',
  ] },
  { title: 'Purchases and payments', paragraphs: [
    'Prices shown on the Site include VAT as required by law, unless stated otherwise.',
    'The Company reserves the right to update prices and promotions at any time.',
    'Payment methods are secured in accordance with international standards (PCI DSS) and Israeli information security regulations.',
    'After an order is completed, the user will receive confirmation by email or message.',
  ] },
  { title: 'Shipping and returns', paragraphs: [
    'Delivery times are detailed on the product pages.',
    'Returns will be handled in accordance with the Consumer Protection Law, 5741-1981 (cancellation of a transaction within 14 days; products must be sealed and unused).',
    'Cancellation fees will be calculated in accordance with the law.',
  ] },
  { title: 'Warranty and disclaimers', paragraphs: [
    'The Site presents general information about products only and does not constitute medical or professional advice.',
    'Consult a physician before using dietary supplements, especially in special medical conditions, during pregnancy or for children.',
    'The Company is not liable for indirect or consequential damages arising from the use of the Site or the products.',
  ] },
  { title: 'Intellectual property', paragraphs: [
    'All copyrights, trademarks, content, images and designs on the Site belong solely to Ethical Supplements.',
    'No content from the Site may be copied, reproduced, distributed or used without the Company’s prior written approval.',
  ] },
  { title: 'Privacy and data protection', paragraphs: [
    'The Company collects personal information in accordance with the Privacy Policy.',
    'Information is stored and handled in accordance with the Protection of Privacy Law, 5741-1981, and Amendment 13 (2022–2025), which includes the obligation to appoint a Privacy Protection Officer (DPO), to secure databases, and the principles of “Privacy by Design”.',
    'The user has the right to request access to, correction of or deletion of personal information.',
  ] },
  { title: 'Cookies and monitoring tools', paragraphs: [
    'The Site uses cookies for operational, analytical and statistical purposes.',
    'The user may change the browser settings and block cookies, but some functions may then not work.',
  ] },
  { title: 'Limitation of liability', paragraphs: [
    'The Company shall not be liable for any direct or indirect damage arising from the use of the Site, including service interruptions, technological failures or unauthorised use.',
    'The Company’s sole liability regarding products is as defined in the Consumer Protection Law.',
  ] },
  { title: 'Changes to the terms of use', paragraphs: [
    'The Company reserves the right to update the terms of use from time to time.',
    'Publication of updated terms on the Site will be deemed notice to users, and continued use constitutes agreement.',
  ] },
  { title: 'Governing law and jurisdiction', paragraphs: [
    'These terms are governed by Israeli law only.',
    'The competent courts in the Tel Aviv–Jaffa district have exclusive jurisdiction.',
  ] },
  { title: 'Contact', html: `For questions or requests regarding the terms of use, contact us at: <a href="mailto:${EMAIL}" dir="ltr" style="color: #141414">${EMAIL}</a> or through the contact form on the Site.` },
]

export const PRIVACY_EN: LegalSection[] = [
  { title: 'Introduction', paragraphs: ['This policy details how the Ethical Supplements website (“the Site”, “we”, “our”) collects, uses, stores and protects personal information provided by users (“you”, “users”).'] },
  { title: 'Collection of personal information', items: [
    'We may collect information such as: name, email address, phone number, IP address, browsing data, and details related to the use of services on the Site.',
    'Information is collected solely for the purpose for which it was provided (principle: minimal collection).',
  ] },
  { title: 'Use of personal information', items: [
    'For internal use only – for example: sending a newsletter, support, improving the interface, statistical analysis.',
    'The information will not be disclosed without the user’s consent, except where required by law, and as detailed in the section “Cookies and information-collection technologies”.',
  ] },
  { title: 'Cookies and information-collection technologies', htmlParagraphs: [
    'A. The Site uses cookies and similar technologies for the proper operation of the Site, for collecting statistical data on its use, for improving the browsing experience, and for tailoring advertisements relevant to you, including when you browse other sites and platforms.',
    'B. Cookies are small text files stored in the browser. They may include information such as the pages you visited, the time spent on the Site, your IP address and where you came to the Site from.',
    `C. The Site uses third-party tools, including Meta Pixel by Meta (Facebook and Instagram), and Google Analytics, Google Ads and Google Tag Manager by Google. More information on how they use information:<br>Meta: ${url('https://www.facebook.com/privacy/policies/cookies/')}<br>Google: ${url('https://policies.google.com/technologies/ads')}`,
    `D. You can block or delete cookies through the browser settings, and opt out of personalised advertising at: ${url('https://accountscenter.facebook.com/ads/')} and ${url('https://myadcenter.google.com/')}. Blocking cookies may impair some of the services on the Site.`,
    'E. Some of the information collected through these tools may be transferred outside Israel and stored on the servers of the companies mentioned.',
  ] },
  { title: 'Retention and security', items: ['Data is stored with appropriate technological and organisational security measures, in accordance with the Privacy Protection (Data Security) Regulations, 5777-2017, which require protection also for databases that are not subject to registration.'] },
  { title: 'Your rights regarding personal information', items: [
    'You are entitled to request access to the information we hold, to update or correct it, or to request its deletion – in accordance with the relevant sections of the Protection of Privacy Law.',
    `If you wish to exercise your rights, you may submit a request through the contact form on the Site or by email: ${EMAIL}.`,
  ] },
  { title: 'Appointment of a Privacy Protection Officer (DPO)', items: [
    'In accordance with Amendment 13, which requires many organisations to appoint a Privacy Protection Officer:',
    'We appoint a Privacy Protection Officer who is responsible for supervising compliance with the law.',
    'The Officer reports directly to management and receives all the tools required to perform the role.',
  ] },
  { title: 'Privacy by Design principles', items: [
    'The principles of “privacy by design” and “privacy by default” are implemented in the design of the Site and its information systems:',
    'limiting data collection to what is required;',
    'data is dispersed and retained as needed and no longer;',
    'using technologies that reduce privacy risks from the development stages.',
  ] },
  { title: 'Retention periods', items: ['Information is retained for the period required for the purpose for which it was collected, unless the law requires it to be retained for longer.'] },
  { title: 'International transfer', items: ['Where information is transferred to other countries – in accordance with the law – accepted safeguards are used.'] },
  { title: 'Changes to the policy', items: [
    'In the event of a legal or technological update, we reserve the right to update this policy.',
    'Changes will be published on the Site, and an effort will be made to notify users by email or another means of communication where necessary.',
  ] },
  { title: 'Appeals and sanctions', items: ['Breach of this policy may be considered a civil or criminal offence, and the user may sue for damages or apply to the authorities – as prescribed by law (including the possibility of up to 5 years’ imprisonment in the case of serious violations).'] },
  { title: 'Contact details and questions', items: [`For questions, consultations or to exercise your rights, contact us at: ${EMAIL}, or through the form on the Site / WhatsApp: 053-9325888.`] },
]
export const PRIVACY_UPDATED_EN = '02.12.2026'

export const ACCESSIBILITY_EN = (email: string): LegalSection[] => [
  { title: 'General', paragraphs: ['Category 5 Ethical Supplements attaches great importance to providing equal service to all visitors, and works to make its website available and easy to use also for people with disabilities.'] },
  { title: 'Accessibility level of the Site', paragraphs: ['The Site has been made accessible in accordance with the Equal Rights for Persons with Disabilities Regulations (Service Accessibility Adjustments), 5773-2013, and the Israeli Standard SI 5568, which is based on the WCAG 2.0 guidelines at conformance level AA.'] },
  { title: 'Accessibility adjustments made', items: [
    'A permanent accessibility menu on every page of the Site, on desktop and mobile (an accessibility button in the corner of the screen, or Alt+A on the keyboard), which allows: enlarging and reducing text, line and letter spacing, high contrast, inverted colours, greyscale, highlighting links, highlighting headings, a readable font, stopping animations, an enlarged mouse cursor, hiding images and resetting the settings.',
    'A “Skip to main content” link at the start of every page, and a link to the accessibility statement at the bottom of every page.',
    'Semantic structure and hierarchical heading tags, and alternative text for images.',
    'Full keyboard navigation and a visible focus indicator.',
    'Respecting the user’s reduced-motion preference (prefers-reduced-motion).',
    'Saving the user’s accessibility preferences between visits.',
  ] },
  { title: 'Known exceptions and limitations', paragraphs: ['Despite our efforts to make all pages and components accessible, some parts may not yet be fully accessible. We continue to improve accessibility on an ongoing basis. If you encounter a difficulty, please let us know and we will deal with it as soon as possible.'] },
  { title: 'Contact', html: `For accessibility enquiries: <a href="mailto:${email}" dir="ltr" style="color: #141414">${email}</a>` },
]
