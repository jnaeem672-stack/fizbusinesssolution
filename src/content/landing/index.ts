import type { LandingContent } from './types';
import { AR_CITY_LINKS, AR_SERVICE_LINKS, AR_TECH_LINKS, SAUDI_CITY_SLUGS } from '@/constants/arLinks';
import { assignmentHelpUk } from './assignment-help-uk';
import { dissertationHelpUk } from './dissertation-help-uk';
import { mbaAssignmentHelp } from './mba-assignment-help';
import { assignmentHelpSaudiArabia } from './assignment-help-saudi-arabia';
import { arAssignmentHelpSaudiArabia } from './ar-assignment-help-saudi-arabia';
import { researchProposalHelp } from './research-proposal-help';
import { spssHelp } from './spss-help';
import { phdAdmissionScholarshipHelp } from './phd-admission-scholarship-help';
import { arPhdAdmissionScholarshipHelp } from './ar-phd-admission-scholarship-help';
import { assignmentHelpLondon } from './assignment-help-london';
import { assignmentHelpManchester } from './assignment-help-manchester';
import { assignmentHelpBirmingham } from './assignment-help-birmingham';
import { assignmentHelpRiyadh } from './assignment-help-riyadh';
import { assignmentHelpJeddah } from './assignment-help-jeddah';
import { assignmentHelpDammam } from './assignment-help-dammam';
import { essayHelp } from './essay-help';
import { courseworkReportHelp } from './coursework-report-help';
import { caseStudyHelp } from './case-study-help';
import { presentationHelp } from './presentation-help';
import { proofreadingEditingServices } from './proofreading-editing-services';
import { referencingHelp } from './referencing-help';
import { draftReviewFeedback } from './draft-review-feedback';
import { thesisHelp } from './thesis-help';
import { literatureReviewHelp } from './literature-review-help';
import { researchMethodologyHelp } from './research-methodology-help';
import { dataAnalysisHelp } from './data-analysis-help';
import { excelDataAnalysisHelp } from './excel-data-analysis-help';
import { nvivoThematicAnalysisHelp } from './nvivo-thematic-analysis-help';
import { pythonStataHelp } from './python-stata-help';
import { businessManagementAssignmentHelp } from './business-management-assignment-help';
import { marketingAssignmentHelp } from './marketing-assignment-help';
import { financeAccountingAssignmentHelp } from './finance-accounting-assignment-help';
import { healthcareNursingAssignmentHelp } from './healthcare-nursing-assignment-help';
import { lawAssignmentHelp } from './law-assignment-help';
import { computingItAssignmentHelp } from './computing-it-assignment-help';
import { engineeringAssignmentHelp } from './engineering-assignment-help';
import { architectureAssignmentHelp } from './architecture-assignment-help';
import { arAssignmentHelpRiyadh } from './ar-assignment-help-riyadh';
import { arAssignmentHelpJeddah } from './ar-assignment-help-jeddah';
import { arAssignmentHelpDammam } from './ar-assignment-help-dammam';
import { arDissertationHelpSaudiArabia } from './ar-dissertation-help-saudi-arabia';
import { cipdAssignmentHelp } from './cipd-assignment-help';
import { hndHncAssignmentHelp } from './hnd-hnc-assignment-help';
import { hncAssignmentHelp } from './hnc-assignment-help';
import { mfrdAssignmentHelp } from './mfrd-assignment-help';
import { cmiAssignmentHelp } from './cmi-assignment-help';
import { othmAtheAssignmentHelp } from './othm-athe-assignment-help';
import { ilmAssignmentHelp } from './ilm-assignment-help';
import { qualifiAssignmentHelp } from './qualifi-assignment-help';
import { cipsAssignmentHelp } from './cips-assignment-help';
import { healthSocialCareDiplomaHelp } from './health-social-care-diploma-help';
import { accessToHeAssignmentHelp } from './access-to-he-assignment-help';
import { cimLevel7AssignmentHelp } from './cim-level-7-assignment-help';
import { btecNationalsAssignmentHelp } from './btec-nationals-assignment-help';
import { cacheAssignmentHelp } from './cache-assignment-help';
import { neboshAssignmentHelp } from './nebosh-assignment-help';
import { assignmentHelpLeeds } from './assignment-help-leeds';
import { assignmentHelpGlasgow } from './assignment-help-glasgow';
import { assignmentHelpLiverpool } from './assignment-help-liverpool';
import { assignmentHelpBristol } from './assignment-help-bristol';
import { assignmentHelpLuton } from './assignment-help-luton';
import { assignmentHelpBradford } from './assignment-help-bradford';
import { hrmAssignmentHelp } from './hrm-assignment-help';
import { economicsAssignmentHelp } from './economics-assignment-help';
import { psychologyAssignmentHelp } from './psychology-assignment-help';
import { sociologyAssignmentHelp } from './sociology-assignment-help';
import { statisticsAssignmentHelp } from './statistics-assignment-help';
import { educationAssignmentHelp } from './education-assignment-help';
import { projectManagementAssignmentHelp } from './project-management-assignment-help';
import { supplyChainLogisticsAssignmentHelp } from './supply-chain-logistics-assignment-help';
import { assignmentHelpMakkah } from './assignment-help-makkah';
import { assignmentHelpUae } from './assignment-help-uae';
import { assignmentHelpUsa } from './assignment-help-usa';
import { assignmentHelpDubai } from './assignment-help-dubai';
import { assignmentHelpQatar } from './assignment-help-qatar';
import { assignmentHelpKuwait } from './assignment-help-kuwait';
import { arAssignmentHelpQatar } from './ar-assignment-help-qatar';
import { arAssignmentHelpKuwait } from './ar-assignment-help-kuwait';
import { assignmentHelpEgypt } from './assignment-help-egypt';
import { arAssignmentHelpEgypt } from './ar-assignment-help-egypt';
import { assignmentHelpOman } from './assignment-help-oman';
import { arAssignmentHelpOman } from './ar-assignment-help-oman';
import { assignmentHelpBahrain } from './assignment-help-bahrain';
import { arAssignmentHelpBahrain } from './ar-assignment-help-bahrain';
import { assignmentHelpTunisia } from './assignment-help-tunisia';
import { arAssignmentHelpTunisia } from './ar-assignment-help-tunisia';
import { arAssignmentHelpMakkah } from './ar-assignment-help-makkah';
import { arResearchProposalHelp } from './ar-research-proposal-help';
import { arSpssHelp } from './ar-spss-help';
import { arMbaAssignmentHelp } from './ar-mba-assignment-help';
import { arThesisHelp } from './ar-thesis-help';
import { ar3dsMaxDesignHelp } from './ar-3ds-max-design-help';
import { arAutocadHelp } from './ar-autocad-help';
import { arArchitectureAssignmentHelp } from './ar-architecture-assignment-help';
import { arSolidworksHelp } from './ar-solidworks-help';
import { arProgrammingHelp } from './ar-programming-help';
import { arStudentServices } from './ar-student-services';

export type { LandingContent } from './types';
export { AR_CITY_LINKS, AR_SERVICE_LINKS, AR_TECH_LINKS } from '@/constants/arLinks';

export const SITE_URL = 'https://fizbusinessolutions.com';

/** English landing pages, served at /{slug} */
export const EN_LANDING_PAGES: LandingContent[] = [
  assignmentHelpUk,
  dissertationHelpUk,
  mbaAssignmentHelp,
  assignmentHelpSaudiArabia,
  researchProposalHelp,
  spssHelp,
  phdAdmissionScholarshipHelp,
  assignmentHelpLondon,
  assignmentHelpManchester,
  assignmentHelpBirmingham,
  assignmentHelpLeeds,
  assignmentHelpGlasgow,
  assignmentHelpLiverpool,
  assignmentHelpBristol,
  assignmentHelpLuton,
  assignmentHelpBradford,
  assignmentHelpRiyadh,
  assignmentHelpJeddah,
  assignmentHelpDammam,
  assignmentHelpMakkah,
  assignmentHelpUae,
  assignmentHelpDubai,
  assignmentHelpUsa,
  assignmentHelpQatar,
  assignmentHelpKuwait,
  assignmentHelpEgypt,
  assignmentHelpOman,
  assignmentHelpBahrain,
  assignmentHelpTunisia,
  essayHelp,
  courseworkReportHelp,
  caseStudyHelp,
  presentationHelp,
  proofreadingEditingServices,
  referencingHelp,
  draftReviewFeedback,
  thesisHelp,
  literatureReviewHelp,
  researchMethodologyHelp,
  dataAnalysisHelp,
  excelDataAnalysisHelp,
  nvivoThematicAnalysisHelp,
  pythonStataHelp,
  businessManagementAssignmentHelp,
  marketingAssignmentHelp,
  financeAccountingAssignmentHelp,
  healthcareNursingAssignmentHelp,
  lawAssignmentHelp,
  computingItAssignmentHelp,
  engineeringAssignmentHelp,
  architectureAssignmentHelp,
  hrmAssignmentHelp,
  economicsAssignmentHelp,
  psychologyAssignmentHelp,
  sociologyAssignmentHelp,
  statisticsAssignmentHelp,
  educationAssignmentHelp,
  projectManagementAssignmentHelp,
  supplyChainLogisticsAssignmentHelp,
  cipdAssignmentHelp,
  hndHncAssignmentHelp,
  hncAssignmentHelp,
  mfrdAssignmentHelp,
  cmiAssignmentHelp,
  othmAtheAssignmentHelp,
  ilmAssignmentHelp,
  qualifiAssignmentHelp,
  cipsAssignmentHelp,
  healthSocialCareDiplomaHelp,
  accessToHeAssignmentHelp,
  cimLevel7AssignmentHelp,
  btecNationalsAssignmentHelp,
  cacheAssignmentHelp,
  neboshAssignmentHelp,
];

/** Arabic landing pages, served at /ar/{slug} */
export const AR_LANDING_PAGES: LandingContent[] = [
  arAssignmentHelpSaudiArabia,
  arDissertationHelpSaudiArabia,
  arAssignmentHelpRiyadh,
  arAssignmentHelpJeddah,
  arAssignmentHelpDammam,
  arAssignmentHelpMakkah,
  arAssignmentHelpQatar,
  arAssignmentHelpKuwait,
  arAssignmentHelpEgypt,
  arAssignmentHelpOman,
  arAssignmentHelpBahrain,
  arAssignmentHelpTunisia,
  arMbaAssignmentHelp,
  arResearchProposalHelp,
  arThesisHelp,
  arSpssHelp,
  arPhdAdmissionScholarshipHelp,
  ar3dsMaxDesignHelp,
  arAutocadHelp,
  arArchitectureAssignmentHelp,
  arSolidworksHelp,
  arProgrammingHelp,
  arStudentServices,
];

export function getLandingPage(slug: string, locale: 'en' | 'ar' = 'en'): LandingContent | undefined {
  const list = locale === 'ar' ? AR_LANDING_PAGES : EN_LANDING_PAGES;
  return list.find((page) => page.slug === slug);
}

export function landingPath(page: Pick<LandingContent, 'slug' | 'locale'>): string {
  return page.locale === 'ar' ? `/ar/${page.slug}` : `/${page.slug}`;
}

/** Short link label, e.g. "Assignment Help UK" from "Assignment Help UK | Expert Support from £20" */
export function landingLabel(page: LandingContent): string {
  return page.metaTitle.split('|')[0].trim();
}

export const SERVICE_LINKS: { label: string; href: string }[] = [
  { label: 'Assignment Help UK', href: '/assignment-help-uk' },
  { label: 'Dissertation Help UK', href: '/dissertation-help-uk' },
  { label: 'MBA Assignment Help', href: '/mba-assignment-help' },
  { label: 'Assignment Help Saudi Arabia', href: '/assignment-help-saudi-arabia' },
  { label: 'Assignment Help UAE', href: '/assignment-help-uae' },
  { label: 'Assignment Help USA', href: '/assignment-help-usa' },
  { label: 'Assignment Help Qatar', href: '/assignment-help-qatar' },
  { label: 'Assignment Help Kuwait', href: '/assignment-help-kuwait' },
  { label: 'Assignment Help Egypt', href: '/assignment-help-egypt' },
  { label: 'Assignment Help Oman', href: '/assignment-help-oman' },
  { label: 'Assignment Help Bahrain', href: '/assignment-help-bahrain' },
  { label: 'Assignment Help Tunisia', href: '/assignment-help-tunisia' },
  { label: 'Research Proposal Help', href: '/research-proposal-help' },
  { label: 'SPSS Help', href: '/spss-help' },
  { label: 'PhD Admission & Scholarship Help', href: '/phd-admission-scholarship-help' },
  { label: 'مساعدة في الواجبات الجامعية', href: '/ar/assignment-help-saudi-arabia' },
];

export const QUALIFICATION_LINKS: { label: string; href: string }[] = [
  { label: 'CIPD Assignment Help', href: '/cipd-assignment-help' },
  { label: 'HND & HNC Assignment Help', href: '/hnd-hnc-assignment-help' },
  { label: 'HNC Assignment Help', href: '/hnc-assignment-help' },
  { label: 'MFRD Assignment Help', href: '/mfrd-assignment-help' },
  { label: 'CMI Assignment Help', href: '/cmi-assignment-help' },
  { label: 'OTHM & ATHE Assignment Help', href: '/othm-athe-assignment-help' },
  { label: 'ILM Assignment Help', href: '/ilm-assignment-help' },
  { label: 'Qualifi Assignment Help', href: '/qualifi-assignment-help' },
  { label: 'CIPS Assignment Help', href: '/cips-assignment-help' },
  { label: 'Health & Social Care Diploma Help', href: '/health-social-care-diploma-help' },
  { label: 'Access to HE Assignment Help', href: '/access-to-he-assignment-help' },
  { label: 'CIM Level 7 Assignment Help', href: '/cim-level-7-assignment-help' },
  { label: 'BTEC Nationals Assignment Help', href: '/btec-nationals-assignment-help' },
  { label: 'CACHE & NCFE Assignment Help', href: '/cache-assignment-help' },
  { label: 'NEBOSH Support', href: '/nebosh-assignment-help' },
];

export const CITY_LINKS: { label: string; href: string }[] = [
  { label: 'Assignment Help London', href: '/assignment-help-london' },
  { label: 'Assignment Help Manchester', href: '/assignment-help-manchester' },
  { label: 'Assignment Help Birmingham', href: '/assignment-help-birmingham' },
  { label: 'Assignment Help Leeds', href: '/assignment-help-leeds' },
  { label: 'Assignment Help Glasgow', href: '/assignment-help-glasgow' },
  { label: 'Assignment Help Liverpool', href: '/assignment-help-liverpool' },
  { label: 'Assignment Help Bristol', href: '/assignment-help-bristol' },
  { label: 'Assignment Help Luton', href: '/assignment-help-luton' },
  { label: 'Assignment Help Bradford', href: '/assignment-help-bradford' },
  { label: 'Assignment Help Riyadh', href: '/assignment-help-riyadh' },
  { label: 'Assignment Help Jeddah', href: '/assignment-help-jeddah' },
  { label: 'Assignment Help Dammam', href: '/assignment-help-dammam' },
  { label: 'Assignment Help Makkah', href: '/assignment-help-makkah' },
];

export const SUBJECT_LINKS: { label: string; href: string }[] = [
  { label: 'Business & Management', href: '/business-management-assignment-help' },
  { label: 'MBA', href: '/mba-assignment-help' },
  { label: 'Marketing', href: '/marketing-assignment-help' },
  { label: 'Finance & Accounting', href: '/finance-accounting-assignment-help' },
  { label: 'HRM', href: '/hrm-assignment-help' },
  { label: 'Economics', href: '/economics-assignment-help' },
  { label: 'Project Management', href: '/project-management-assignment-help' },
  { label: 'Supply Chain & Logistics', href: '/supply-chain-logistics-assignment-help' },
  { label: 'Healthcare & Nursing', href: '/healthcare-nursing-assignment-help' },
  { label: 'Psychology', href: '/psychology-assignment-help' },
  { label: 'Sociology', href: '/sociology-assignment-help' },
  { label: 'Statistics', href: '/statistics-assignment-help' },
  { label: 'Education', href: '/education-assignment-help' },
  { label: 'Law', href: '/law-assignment-help' },
  { label: 'Computing & IT', href: '/computing-it-assignment-help' },
  { label: 'Engineering', href: '/engineering-assignment-help' },
  { label: 'Architecture', href: '/architecture-assignment-help' },
];

/** Writing and research services, linked from the UK hub pages so each service sits under its hub */
export const UK_WRITING_SERVICE_LINKS: { label: string; href: string }[] = [
  { label: 'Essay Help', href: '/essay-help' },
  { label: 'Coursework & Report Help', href: '/coursework-report-help' },
  { label: 'Case Study Help', href: '/case-study-help' },
  { label: 'Presentation Help', href: '/presentation-help' },
  { label: 'Referencing Help', href: '/referencing-help' },
  { label: 'Proofreading & Editing', href: '/proofreading-editing-services' },
  { label: 'Draft Review & Feedback', href: '/draft-review-feedback' },
];
export const UK_RESEARCH_SERVICE_LINKS: { label: string; href: string }[] = [
  { label: 'Research Proposal Help', href: '/research-proposal-help' },
  { label: 'Literature Review Help', href: '/literature-review-help' },
  { label: 'Research Methodology Help', href: '/research-methodology-help' },
  { label: 'Data Analysis Help', href: '/data-analysis-help' },
  { label: 'SPSS Help', href: '/spss-help' },
  { label: 'NVivo & Thematic Analysis', href: '/nvivo-thematic-analysis-help' },
  { label: 'Excel Data Analysis', href: '/excel-data-analysis-help' },
  { label: 'Python & Stata Help', href: '/python-stata-help' },
  { label: 'Thesis Help', href: '/thesis-help' },
  { label: 'Proofreading & Editing', href: '/proofreading-editing-services' },
];

const SAUDI_CITY_HREFS = SAUDI_CITY_SLUGS.map((slug) => `/${slug}`);
/** UAE pages (hub first) */
export const UAE_LINKS: { label: string; href: string }[] = [
  { label: 'Assignment Help UAE', href: '/assignment-help-uae' },
  { label: 'Assignment Help Dubai', href: '/assignment-help-dubai' },
];
/** Gulf country pages, for cross-linking Saudi Arabia, the UAE, Qatar and Kuwait */
export const GULF_LINKS: { label: string; href: string }[] = [
  { label: 'Assignment Help Saudi Arabia', href: '/assignment-help-saudi-arabia' },
  { label: 'Assignment Help UAE', href: '/assignment-help-uae' },
  { label: 'Assignment Help Qatar', href: '/assignment-help-qatar' },
  { label: 'Assignment Help Kuwait', href: '/assignment-help-kuwait' },
  { label: 'Assignment Help Oman', href: '/assignment-help-oman' },
  { label: 'Assignment Help Bahrain', href: '/assignment-help-bahrain' },
];
export const UK_CITY_LINKS = CITY_LINKS.filter((l) => !SAUDI_CITY_HREFS.includes(l.href));
export const SAUDI_CITY_LINKS = CITY_LINKS.filter((l) => SAUDI_CITY_HREFS.includes(l.href));

const QUALIFICATION_GROUP_PAGES = [
  'assignment-help-uk',
  'business-management-assignment-help',
  'mba-assignment-help',
  'healthcare-nursing-assignment-help',
  'computing-it-assignment-help',
  'engineering-assignment-help',
  'coursework-report-help',
  ...QUALIFICATION_LINKS.map((l) => l.href.slice(1)),
];

/** Groups of internal links shown inside the content of an Arabic landing page */
function arLinkGroupsForPage(slug: string): { title: string; links: { label: string; href: string }[] }[] {
  const self = `/ar/${slug}`;
  const groups: { title: string; links: { label: string; href: string }[] }[] = [];
  if (SAUDI_CITY_SLUGS.includes(slug) || slug === 'assignment-help-saudi-arabia' || slug === 'student-services') {
    groups.push({ title: 'ندعم الطلاب في مدن المملكة', links: AR_CITY_LINKS.filter((l) => l.href !== self) });
  }
  groups.push({ title: 'برامج التصميم والهندسة والبرمجة', links: AR_TECH_LINKS.filter((l) => l.href !== self) });
  groups.push({ title: 'خدمات أخرى بالعربية', links: AR_SERVICE_LINKS.filter((l) => l.href !== self) });
  return groups.filter((g) => g.links.length > 0);
}

/** Groups of internal links shown inside the content of a landing page */
export function linkGroupsForPage(slug: string, locale: 'en' | 'ar' = 'en'): { title: string; links: { label: string; href: string }[] }[] {
  if (locale === 'ar') return arLinkGroupsForPage(slug);
  const self = `/${slug}`;
  const groups: { title: string; links: { label: string; href: string }[] }[] = [];
  const isUkCity = UK_CITY_LINKS.some((l) => l.href === self);
  const isSaudiCity = SAUDI_CITY_LINKS.some((l) => l.href === self);
  if (isUkCity || slug === 'assignment-help-uk' || slug === 'dissertation-help-uk') {
    groups.push({ title: 'We support students across the UK', links: UK_CITY_LINKS.filter((l) => l.href !== self) });
  }
  if (slug === 'assignment-help-uk') {
    groups.push({ title: 'Subjects we support in the UK', links: SUBJECT_LINKS });
    groups.push({ title: 'Writing and research help', links: [...UK_WRITING_SERVICE_LINKS, ...UK_RESEARCH_SERVICE_LINKS.filter((l) => !UK_WRITING_SERVICE_LINKS.some((w) => w.href === l.href))] });
  }
  if (slug === 'dissertation-help-uk') {
    groups.push({ title: 'Help with each part of your dissertation', links: UK_RESEARCH_SERVICE_LINKS });
  }
  if (isSaudiCity || slug === 'assignment-help-saudi-arabia') {
    groups.push({ title: 'We support students across Saudi Arabia', links: SAUDI_CITY_LINKS.filter((l) => l.href !== self) });
  }
  if (UAE_LINKS.some((l) => l.href === self)) {
    groups.push({ title: 'We support students across the UAE', links: UAE_LINKS.filter((l) => l.href !== self) });
    groups.push({ title: 'We also support students in Saudi Arabia', links: SAUDI_CITY_LINKS.slice(0, 3) });
  }
  if (slug === 'assignment-help-qatar' || slug === 'assignment-help-kuwait' || slug === 'assignment-help-oman' || slug === 'assignment-help-bahrain') {
    groups.push({ title: 'We support students across the Gulf', links: GULF_LINKS.filter((l) => l.href !== self) });
  }
  if (slug === 'assignment-help-egypt' || slug === 'assignment-help-tunisia') {
    groups.push({ title: 'We also support students across the region', links: GULF_LINKS });
  }
  if (slug === 'assignment-help-usa') {
    groups.push({
      title: 'We also support students in the UK, Saudi Arabia and the UAE',
      links: [
        { label: 'Assignment Help UK', href: '/assignment-help-uk' },
        { label: 'Assignment Help Saudi Arabia', href: '/assignment-help-saudi-arabia' },
        { label: 'Assignment Help UAE', href: '/assignment-help-uae' },
      ],
    });
  }
  if (SUBJECT_LINKS.some((l) => l.href === self)) {
    groups.push({ title: 'Other subjects we support', links: SUBJECT_LINKS.filter((l) => l.href !== self) });
  }
  if (QUALIFICATION_GROUP_PAGES.includes(slug)) {
    groups.push({ title: 'Professional and vocational qualifications', links: QUALIFICATION_LINKS.filter((l) => l.href !== self) });
  }
  return groups.filter((g) => g.links.length > 0);
}
