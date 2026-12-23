/* ==========================================================================
   Precizen Engineering Pvt. Ltd. — Centralized Source-of-Truth Content Data
   All facts, names, specifications, and asset URLs verified from:
   https://precizeneng.com/
   Edit this file to update company details or switch backend endpoints.
   ========================================================================== */

window.PRECIZEN = window.PRECIZEN || {};

window.PRECIZEN.CONFIG = {
  siteName: 'Precizen Engineering Pvt. Ltd.',
  liveOrigin: 'https://precizeneng.com',
  logoUrl: 'https://precizeneng.com/assets/public/media/setting/1777100150_logo.svg',
  worldMapUrl: 'https://precizeneng.com/assets/public/img/maps-world.png',
  contact: {
    phoneDisplay: '+91 7405455886',
    phoneHref: 'tel:+917405455886',
    email: 'sales@precizeneng.com',
    emailHref: 'mailto:sales@precizeneng.com',
    legalEmail: 'sanket.tank@precizeneng.com',
    address: 'Plot No. 11 & 12, Shed No. 3, Nr. Devla Patiya, Village : Chhapara, Taluka : Lodhika, Dist. : Rajkot, Gujarat 360021',
    creditName: 'Anmol Infotech',
    creditHref: 'tel:+919737972378',
  },
  // Independent backend endpoints (served by included server.js on localhost).
  // Change these URLs to point to your production API, SMTP handler, or form service.
  api: {
    enquiryEndpoint: '/api/enquiry',
    newsletterEndpoint: '/api/newsletter',
  },
};

window.PRECIZEN.BANNERS = {
  about: 'https://precizeneng.com/assets/public/media/banner/banner_1777384951.jpg',
  capabilities: 'https://precizeneng.com/assets/public/media/banner/banner_1777385059.jpg',
  infrastructure: 'https://precizeneng.com/assets/public/media/banner/banner_1777385178.jpg',
  manufacturing: 'https://precizeneng.com/assets/public/media/banner/banner_1777391973.jpg',
  qualityMeasuring: 'https://precizeneng.com/assets/public/media/banner/banner_1777394073.jpg',
  coreServices: 'https://precizeneng.com/assets/public/media/banner/banner_17773940731.jpg',
  managedServices: 'https://precizeneng.com/assets/public/media/banner/banner_17773940732.jpg',
  products: 'https://precizeneng.com/assets/public/media/banner/banner_1777394421.jpg',
  quality: 'https://precizeneng.com/assets/public/media/banner/banner_1777394468.jpg',
  privacy: 'https://precizeneng.com/assets/public/media/pages/pages_1777396765.jpg',
  terms: 'https://precizeneng.com/assets/public/media/pages/pages_1777396746.jpg',
};

window.PRECIZEN.HERO_SLIDES = [
  {
    id: 'slide-1',
    image: 'https://precizeneng.com/assets/public/media/slider/slider_1777383914.png',
    badgeKey: 'hero.badge1',
    titleKey: 'hero.slide1Title',
    subtitleKey: 'hero.slide1Subtitle',
    primaryCtaKey: 'hero.ctaCapabilities',
    primaryHref: 'capabilities.html',
    secondaryCtaKey: 'hero.ctaEnquire',
    secondaryHref: 'contact.html',
  },
  {
    id: 'slide-2',
    image: 'https://precizeneng.com/assets/public/media/slider/slider_1776615856.jpg',
    badgeKey: 'hero.badge2',
    titleKey: 'hero.slide2Title',
    subtitleKey: 'hero.slide2Subtitle',
    primaryCtaKey: 'hero.ctaProducts',
    primaryHref: 'products.html',
    secondaryCtaKey: 'hero.ctaServices',
    secondaryHref: 'core-services.html',
  },
  {
    id: 'slide-3',
    image: 'https://precizeneng.com/assets/public/media/slider/slider_1777394878.jpg',
    badgeKey: 'hero.badge3',
    titleKey: 'hero.slide3Title',
    subtitleKey: 'hero.slide3Subtitle',
    primaryCtaKey: 'hero.ctaFacility',
    primaryHref: 'manufacturing-facility.html',
    secondaryCtaKey: 'hero.ctaAbout',
    secondaryHref: 'about.html',
  },
];

window.PRECIZEN.INDUSTRIES = [
  { key: 'agriculture', image: 'https://precizeneng.com/assets/public/media/setting/1777007054_agriculture.jpg' },
  { key: 'automotive', image: 'https://precizeneng.com/assets/public/media/setting/1777009254_automotive.jpg' },
  { key: 'construction', image: 'https://precizeneng.com/assets/public/media/setting/1777009254_construction.jpg' },
  { key: 'hydraulic', image: 'https://precizeneng.com/assets/public/media/setting/1777009254_hydraulic.jpg' },
  { key: 'materialHandling', image: 'https://precizeneng.com/assets/public/media/setting/1777009254_material-handling.jpg' },
  { key: 'oilGas', image: 'https://precizeneng.com/assets/public/media/setting/1777009254_oil-gas-industries.jpg' },
  { key: 'process', image: 'https://precizeneng.com/assets/public/media/setting/1777009254_process.jpg' },
  { key: 'pump', image: 'https://precizeneng.com/assets/public/media/setting/1777009254_pump.png' },
  { key: 'textile', image: 'https://precizeneng.com/assets/public/media/setting/1777009254_texttile.jpg' },
  { key: 'valve', image: 'https://precizeneng.com/assets/public/media/setting/1777009254_valve.jpg' },
];

window.PRECIZEN.ABOUT_IMAGE = 'https://precizeneng.com/assets/public/media/setting/1777445193_about-us.jpeg';

window.PRECIZEN.VISION_ICON = 'https://precizeneng.com/assets/public/media/setting/1776621017_vision.svg';
window.PRECIZEN.MISSION_ICON = 'https://precizeneng.com/assets/public/media/setting/1776621017_mission.svg';

window.PRECIZEN.STATS = [
  { target: 15, suffix: ' +', labelKey: 'stats.years', format: 'int' },
  { target: 1, suffixKey: 'stats.millionSuffix', labelKey: 'stats.capacity', format: 'int' },
  { target: 60, suffix: ' %', labelKey: 'stats.export', format: 'int' },
  { target: 500, suffix: ' +', labelKey: 'stats.parts', format: 'int' },
];

window.PRECIZEN.TEAM = [
  {
    name: 'Hardik Sorathia',
    roleKey: 'team.role1',
    image: 'https://precizeneng.com/assets/public/media/team/team_1778998884.png',
  },
  {
    name: 'Sanket Tank',
    roleKey: 'team.role2',
    image: 'https://precizeneng.com/assets/public/media/team/team_1777272488.jpeg',
  },
  {
    name: 'Jaydeep Galchar',
    roleKey: 'team.role3',
    image: 'https://precizeneng.com/assets/public/media/team/team_1778999240.jpeg',
  },
  {
    name: 'Yash Sakhiya',
    roleKey: 'team.role4',
    image: 'https://precizeneng.com/assets/public/media/team/team_1778999370.png',
  },
];

window.PRECIZEN.MATERIALS = [
  {
    nameKey: 'materials.carbonSteel',
    grades: ['AISI 1045', 'AISI 1144', 'ASTM A36', 'AISI 1040', 'AISI 1020', 'AISI 1018', 'EN8 (080M40)', '11SMn30', 'AISI 12L14'],
  },
  {
    nameKey: 'materials.alloySteel',
    grades: ['EN24', 'D2 / H13 / O1', 'AISI 4340', 'EN19', 'AISI 4140', 'AISI 4130', 'AISI 8620', '16MnCr5', '42CrMo4'],
  },
  {
    nameKey: 'materials.stainlessSteel',
    grades: ['AISI 430F', 'AISI 430C', 'AISI 303', 'AISI 321', 'AISI 316 / 316L', 'AISI 304 / 304L', 'AISI 410', 'AISI 416', 'AISI 420'],
  },
  {
    nameKey: 'materials.exoticStainless',
    grades: ['Monel', 'Titanium', '17-4 PH', 'Inconel', 'Nitronic 60', 'Nitronic 50', 'UNS S32205', 'Duplex 2205', 'Hastelloy'],
  },
  {
    nameKey: 'materials.aluminum',
    grades: ['AL 5083', 'AL 7075', 'AL 2024', 'AL 5052', 'AL 2014', 'AL 2011', 'AL 6060', 'AL 6061', 'AL 6082'],
  },
  {
    nameKey: 'materials.brassBronze',
    grades: ['C44300', 'CW617N', 'C38500', 'CZ121', 'C36000', 'C26000', 'C46400', 'C93200', 'C95400'],
  },
  {
    nameKey: 'materials.copper',
    grades: ['C18200', 'C70600', 'C12200', 'C18150', 'C11000', 'C10100', 'C17200', 'C95800', 'C17510'],
  },
  {
    nameKey: 'materials.plastics',
    grades: ['PEEK', 'UHMW-PE', 'PTFE', 'Polycarbonate', 'Delrin', 'Nylon', 'PVDF', 'PVC', 'ABS'],
  },
];

window.PRECIZEN.MACHINES = [
  { name: 'ACE - LT-20 XL', category: 'turning', image: 'https://precizeneng.com/assets/public/media/setting/1776882262_test.jpg' },
  { name: 'Macpower - Mono 200', category: 'turning', image: 'https://precizeneng.com/assets/public/media/setting/1776936339_mono-200-cnc-turning-center-machine.png' },
  { name: 'Shivam - SM 200', category: 'turning', image: 'https://precizeneng.com/assets/public/media/setting/1777444488_shivam-200.jpg' },
  { name: 'Macpower - VX300 Super', category: 'vmc', image: 'https://precizeneng.com/assets/public/media/setting/1777444747_VX-300-Super-CNC-Machine.jpg' },
  { name: 'Jyoti - VMC 850', category: 'vmc', image: 'https://precizeneng.com/assets/public/media/setting/1776936599_Jyoti_-_VMC_850.png' },
  { name: 'Ratnaparkhi - CNC Wire cut', category: 'vmc', image: 'https://precizeneng.com/assets/public/media/setting/1776936622_Ratnaparkhi_-_CNC_Wire_cut.jpg' },
  { name: 'Circular Bar Cutting Machine', category: 'finishing', image: 'https://precizeneng.com/assets/public/media/setting/1776882625_Cricular_Bar_Cutting_Machine.jpg' },
  { name: 'Grinding Machine', category: 'finishing', image: 'https://precizeneng.com/assets/public/media/setting/1776936703_Grinding_Machine.jpg' },
  { name: 'Honing Machine', category: 'finishing', image: 'https://precizeneng.com/assets/public/media/setting/1776936771_Honing_Machine.jpg' },
  { name: 'Laser Marking Machine', category: 'special', image: 'https://precizeneng.com/assets/public/media/setting/1776936844_Laser_Marking_Machine.jpg' },
  { name: 'Multi Purpose Abrasive Blasting Machine', category: 'special', image: 'https://precizeneng.com/assets/public/media/setting/1776937492_Suction-Blast-Machine.jpg' },
  { name: 'Ultrasonic Cleaning Machine', category: 'special', image: 'https://precizeneng.com/assets/public/media/setting/1776937546_Ultrasonic_Cleaning_Machine.jpg' },
  { name: 'Welding Machine', category: 'special', image: 'https://precizeneng.com/assets/public/media/setting/1776937593_Welding_Machine.jpg' },
];

window.PRECIZEN.INSTRUMENTS = [
  { name: 'CMM Machine', category: 'dimensional', image: 'https://precizeneng.com/assets/public/media/setting/1777313532_CMM.png' },
  { name: 'Video Measuring System', category: 'dimensional', image: 'https://precizeneng.com/assets/public/media/setting/1777313532_Video_Measuring_Machine__.png' },
  { name: 'Roughness Tester', category: 'surface', image: 'https://precizeneng.com/assets/public/media/setting/1777313532_Surface_Finish_Tester.png' },
  { name: 'Roundness Tester', category: 'surface', image: 'https://precizeneng.com/assets/public/media/setting/1777313532_Roundness_Meauring_Machine.png' },
  { name: 'Height Gauge', category: 'dimensional', image: 'https://precizeneng.com/assets/public/media/setting/1777313532_Height_Gauge.png' },
  { name: 'Hardness Tester', category: 'material', image: 'https://precizeneng.com/assets/public/media/setting/1777313532_Hardness_Tester.png' },
  { name: 'Air Gauge', category: 'dimensional', image: 'https://precizeneng.com/assets/public/media/setting/1777313532_Digital_Air_Gauge.png' },
  { name: 'Contracer Machine', category: 'surface', image: 'https://precizeneng.com/assets/public/media/setting/1777313532_Contracer.png' },
];

window.PRECIZEN.CORE_SERVICES = [
  {
    id: 'cnc-turning',
    num: '01',
    titleKey: 'coreServices.s1Title',
    descKey: 'coreServices.s1Desc',
    image: 'https://precizeneng.com/assets/public/media/services/services_1776874119.jpg',
  },
  {
    id: 'cnc-milling',
    num: '02',
    titleKey: 'coreServices.s2Title',
    descKey: 'coreServices.s2Desc',
    image: 'https://precizeneng.com/assets/public/media/services/services_1776874136.jpeg',
  },
  {
    id: 'sub-assembly',
    num: '03',
    titleKey: 'coreServices.s3Title',
    descKey: 'coreServices.s3Desc',
    image: 'https://precizeneng.com/assets/public/media/services/services_1776874152.jpg',
  },
  {
    id: 'machined-forging',
    num: '04',
    titleKey: 'coreServices.s4Title',
    descKey: 'coreServices.s4Desc',
    image: 'https://precizeneng.com/assets/public/media/services/services_1776874169.jpeg',
  },
  {
    id: 'machined-casting',
    num: '05',
    titleKey: 'coreServices.s5Title',
    descKey: 'coreServices.s5Desc',
    image: 'https://precizeneng.com/assets/public/media/services/services_1776874186.png',
  },
];

window.PRECIZEN.MANAGED_SERVICES = [
  {
    id: 'forging',
    titleKey: 'managedServices.m1Title',
    listKey: 'managedServices.m1Items',
    image: 'https://precizeneng.com/assets/public/media/services/services_1776874295.jpg',
  },
  {
    id: 'casting',
    titleKey: 'managedServices.m2Title',
    listKey: 'managedServices.m2Items',
    image: 'https://precizeneng.com/assets/public/media/services/services_1776874381.jpg',
  },
  {
    id: 'welding-fabrication',
    titleKey: 'managedServices.m3Title',
    listKey: 'managedServices.m3Items',
    image: 'https://precizeneng.com/assets/public/media/services/services_1776874465.jpg',
  },
  {
    id: 'heat-treatment',
    titleKey: 'managedServices.m4Title',
    listKey: 'managedServices.m4Items',
    image: 'https://precizeneng.com/assets/public/media/services/services_1776874524.jpg',
  },
  {
    id: 'surface-plating',
    titleKey: 'managedServices.m5Title',
    listKey: 'managedServices.m5Items',
    image: 'https://precizeneng.com/assets/public/media/services/services_1776874678.jpg',
  },
];

window.PRECIZEN.PRODUCTS = [
  {
    slug: 'carbon-steel',
    category: 'machined',
    titleKey: 'products.p1Title',
    introKey: 'products.p1Intro',
    descKey: 'products.p1Desc',
    image: 'https://precizeneng.com/assets/public/media/product/product_1777395141.png',
  },
  {
    slug: 'aluminium',
    category: 'machined',
    titleKey: 'products.p2Title',
    introKey: 'products.p2Intro',
    descKey: 'products.p2Desc',
    image: 'https://precizeneng.com/assets/public/media/product/product_1777395174.png',
  },
  {
    slug: 'stainless-steel',
    category: 'machined',
    titleKey: 'products.p3Title',
    introKey: 'products.p3Intro',
    descKey: 'products.p3Desc',
    image: 'https://precizeneng.com/assets/public/media/product/product_1777395192.png',
  },
  {
    slug: 'plastic',
    category: 'non-metallic',
    titleKey: 'products.p4Title',
    introKey: 'products.p4Intro',
    descKey: 'products.p4Desc',
    image: 'https://precizeneng.com/assets/public/media/product/product_1777395210.png',
  },
  {
    slug: 'copper-alloy',
    category: 'machined',
    titleKey: 'products.p5Title',
    introKey: 'products.p5Intro',
    descKey: 'products.p5Desc',
    image: 'https://precizeneng.com/assets/public/media/product/product_1777395234.png',
  },
  {
    slug: 'forged-components',
    category: 'formed',
    titleKey: 'products.p6Title',
    introKey: 'products.p6Intro',
    descKey: 'products.p6Desc',
    image: 'https://precizeneng.com/assets/public/media/product/product_1777395733.png',
  },
  {
    slug: 'cast-components',
    category: 'formed',
    titleKey: 'products.p7Title',
    introKey: 'products.p7Intro',
    descKey: 'products.p7Desc',
    image: 'https://precizeneng.com/assets/public/media/product/product_1777395763.png',
  },
];

window.PRECIZEN.CERTIFICATES = [
  {
    titleKey: 'quality.cert1Title',
    image: 'https://precizeneng.com/assets/public/media/quality/quality_1792751422.jpg',
  },
  {
    titleKey: 'quality.cert2Title',
    image: 'https://precizeneng.com/assets/public/media/quality/quality_1780062362.jpg',
  },
];

window.PRECIZEN.PROCESS_PHASES = [
  { num: '01', titleKey: 'process.p1Title', stepsKey: 'process.p1Steps' },
  { num: '02', titleKey: 'process.p2Title', stepsKey: 'process.p2Steps' },
  { num: '03', titleKey: 'process.p3Title', stepsKey: 'process.p3Steps' },
];
