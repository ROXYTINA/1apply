/**
 * User-facing strings. Every screen shows Khmer first, English second.
 * Keep keys grouped by where they appear.
 */
import { toKhmerDigits } from "./khmerDigits";

export type Bilingual = { km: string; en: string };

export const i18n = {
  app: {
    name: { km: "ដាក់ពាក្យម្ដង", en: "One Apply" },
    tagline: {
      km: "ដាក់ពាក្យសុំអាហារូបករណ៍តែម្ដង ដោយគ្មានឯកសារថតចម្លង",
      en: "Apply for a scholarship once, with no photocopies",
    },
  },
  home: {
    headline: {
      km: "ដាក់ពាក្យម្ដង 1 Apply នឹងផ្ទៀងផ្ទាត់ទិន្នន័យឱ្យអ្នក។",
      en: "Apply once, we will verify your data for you.",
    },
    body: {
      km: "សិស្សបញ្ចប់ថ្នាក់ទី១២ ចូលគណនី យល់ព្រម ហើយទិន្នន័យពីក្រសួងត្រូវបានផ្ញើតាមច្រក CamDX មិនបាច់ថតចម្លងឯកសារ។",
      en: "A Grade 12 graduate signs in and gives consent. The data comes from the ministries through the CamDX gateway. No photocopies.",
    },
    forStudents: { km: "សម្រាប់សិស្ស", en: "For students" },
    forStudentsBody: {
      km: "ចូលគណនី មើលទិន្នន័យរបស់អ្នក ជ្រើសរើសអាហារូបករណ៍ ហើយដាក់ពាក្យ។",
      en: "Sign in, see your records, choose a scholarship and apply.",
    },
    forFund: { km: "សម្រាប់មូលនិធិអាហារូបករណ៍", en: "For the scholarship fund" },
    forFundBody: {
      km: "ពិនិត្យពាក្យដែលបានផ្ទៀងផ្ទាត់ ព្រមទាំងលទ្ធផលសិទ្ធិ និងមូលហេតុ។",
      en: "Review verified applications, with the eligibility result and the reasons.",
    },
    forJudges: { km: "សម្រាប់អ្នកវិនិច្ឆ័យ", en: "For the judges" },
    navHow: { km: "របៀបដំណើរការ", en: "How it works" },
    navPrivacy: { km: "ឯកជនភាព", en: "Privacy" },
    navInstitutions: { km: "សម្រាប់ស្ថាប័ន", en: "For institutions" },
    heroPrimary: { km: "ចាប់ផ្ដើមដាក់ពាក្យ", en: "Start applying" },
    heroSecondary: { km: "មើលវិបផតថលអាហារូបករណ៍", en: "See the scholarship portal" },
    heroArt: {
      km: "អត្តសញ្ញាណប័ណ្ណ សញ្ញាបត្រ និងប័ណ្ណសមធម៌ ចូលក្នុងពាក្យតែមួយ",
      en: "An ID card, a certificate and an IDPoor record coming together in one application",
    },
    problemTitle: { km: "ពាក្យមួយ ឯកសារច្រើនគំនរ", en: "One application, a pile of papers" },
    problemBody: {
      km: "សិស្សនៅតាមបណ្ដាលខេត្តឆ្ងាយត្រូវធ្វើដំណើរ ចំណាយលុយ និងរង់ចាំត្រាបញ្ជាក់ សម្រាប់រាល់ពាក្យនីមួយៗ។",
      en: "Students in remote provinces travel, pay and wait for stamps, for every single application.",
    },
    howTitle: { km: "ដាក់ពាក្យក្នុងបួនជំហាន", en: "Four steps to apply" },
    privacyTitle: { km: "ទិន្នន័យរបស់អ្នក នៅក្រោមការគ្រប់គ្រងរបស់អ្នក", en: "Your data stays under your control" },
    privacy1: { km: "គ្មានទិន្នន័យណាផ្លាស់ទីដោយគ្មានការយល់ព្រមទេ", en: "No data moves without your consent" },
    privacy1Body: {
      km: "ច្រក CamDX បដិសេធសំណើ លុះត្រាតែមានការយល់ព្រមត្រឹមត្រូវ។",
      en: "The CamDX gateway rejects any request that has no valid consent.",
    },
    privacy2: { km: "ច្រកមិនរក្សាទិន្នន័យផ្ទាល់ខ្លួន", en: "The gateway stores no personal data" },
    privacy2Body: {
      km: "វាកត់ត្រាតែព័ត៌មានមេតា គឺពេលវេលា សេវា និងស្ថានភាព។",
      en: "It logs metadata only: time, service and status.",
    },
    privacy3: { km: "ក្រសួងនីមួយៗចុះហត្ថលេខាលើទិន្នន័យរបស់ខ្លួន", en: "Each ministry signs its own data" },
    privacy3Body: {
      km: "សិស្សឃើញថានរណាមានការយល់ព្រមពីខ្លួន ហើយអាចដកវិញបានគ្រប់ពេល។",
      en: "You can see who has your consent and withdraw it at any time.",
    },
    institutionsTitle: { km: "សម្រាប់មូលនិធិអាហារូបករណ៍ និងសាកលវិទ្យាល័យ", en: "For scholarship funds and universities" },
    institutionsBody: {
      km: "ទទួលពាក្យដែលបានផ្ទៀងផ្ទាត់រួច ជាមួយលទ្ធផលសិទ្ធិ និងមូលហេតុច្បាស់លាស់ ហើយចម្រោះតាមតំបន់អាទិភាព និងប័ណ្ណសមធម៌។",
      en: "Receive verified applications with a clear eligibility result and reasons, and filter by priority area and IDPoor status.",
    },
    footerNote: {
      km: "គំរូសាកល្បងសម្រាប់ CamDX Hackathon 2026។ ទិន្នន័យទាំងអស់ជាទិន្នន័យប្រឌិត។ មិនមែនជាប្រព័ន្ធរបស់រដ្ឋាភិបាលពិតទេ។",
      en: "Prototype for the CamDX Hackathon 2026. All data is fictional. Not a government system.",
    },
  },
  action: {
    next: { km: "បន្ទាប់", en: "Next" },
    back: { km: "ថយក្រោយ", en: "Back" },
    allow: { km: "អនុញ្ញាត", en: "Allow" },
    deny: { km: "បដិសេធ", en: "Deny" },
    retry: { km: "ព្យាយាមម្ដងទៀត", en: "Try again" },
    revoke: { km: "ដកការយល់ព្រមវិញ", en: "Revoke consent" },
    submit: { km: "ដាក់ពាក្យ", en: "Submit" },
  },
  status: {
    verified: { km: "បានផ្ទៀងផ្ទាត់", en: "Verified" },
    failed: { km: "មិនជោគជ័យ", en: "Failed" },
    pending: { km: "កំពុងរង់ចាំ", en: "Pending" },
    simulated: { km: "ក្លែងធ្វើ", en: "Simulated" },
    real: { km: "ទិន្នន័យពិត", en: "Real data" },
    flagged: { km: "ត្រូវពិនិត្យ", en: "Flagged" },
  },
  origin: {
    REAL_PUBLIC: { km: "ទិន្នន័យសាធារណៈពិត", en: "Real public data" },
    ORGANIZER_SYNTHETIC: { km: "ទិន្នន័យសំយោគពីអ្នករៀបចំ", en: "Organizer synthetic data" },
    PARTICIPANT_FICTIONAL: { km: "ទិន្នន័យប្រឌិតដោយក្រុម", en: "Participant-created fictional data" },
  },
  field: {
    nationalId: { km: "លេខអត្តសញ្ញាណប័ណ្ណ", en: "National ID number" },
    examNo: { km: "លេខបេក្ខជនប្រឡងបាក់ឌុប", en: "BacII exam number" },
    province: { km: "រាជធានី/ខេត្ត", en: "Province" },
    district: { km: "ស្រុក/ខណ្ឌ", en: "District" },
    commune: { km: "ឃុំ/សង្កាត់", en: "Commune" },
    village: { km: "ភូមិ", en: "Village" },
    idpoorLevel: { km: "កម្រិតប័ណ្ណសមធម៌", en: "IDPoor level" },
    choose: { km: "សូមជ្រើសរើស", en: "Choose" },
  },
  povertyLevel: {
    NONE: { km: "គ្មាន", en: "None" },
    LEVEL_1: { km: "កម្រិត ១", en: "Level 1" },
    LEVEL_2: { km: "កម្រិត ២", en: "Level 2" },
    ELIGIBLE: { km: "មានសិទ្ធិ (មិនបង្ហាញកម្រិត)", en: "Eligible (no level given)" },
  },
  step: {
    signIn: { km: "ចូលគណនី", en: "Sign in" },
    scholarship: { km: "អាហារូបករណ៍", en: "Scholarship" },
    village: { km: "ទីលំនៅ", en: "Home village" },
    consent: { km: "ការយល់ព្រម", en: "Consent" },
    verify: { km: "ផ្ទៀងផ្ទាត់", en: "Verify" },
    done: { km: "រួចរាល់", en: "Done" },
  },
  data: {
    baciiResult: { km: "លទ្ធផលប្រឡងបាក់ឌុប", en: "BacII exam result" },
    nameAndBirthDate: { km: "ឈ្មោះ និងថ្ងៃខែឆ្នាំកំណើត", en: "Name and date of birth" },
    povertyStatus: { km: "ស្ថានភាពប័ណ្ណសមធម៌", en: "IDPoor status" },
  },
  institution: {
    MOEYS: { km: "ក្រសួងអប់រំ យុវជន និងកីឡា", en: "Ministry of Education, Youth and Sport" },
    MOI: { km: "ក្រសួងមហាផ្ទៃ", en: "Ministry of Interior" },
    IDPOOR: { km: "ក្រសួងផែនការ (IDPoor)", en: "Ministry of Planning (IDPoor)" },
  },
  consent: {
    from: { km: "ពី", en: "From" },
    signedBy: { km: "ចុះហត្ថលេខាដោយ", en: "Signed by" },
  },
  empty: {
    noApplications: { km: "មិនទាន់មានពាក្យស្នើសុំនៅឡើយទេ", en: "No applications yet" },
    noApplicationsBody: {
      km: "ពាក្យស្នើសុំនឹងបង្ហាញនៅទីនេះ បន្ទាប់ពីសិស្សដាក់ពាក្យ។",
      en: "Applications appear here once a student applies.",
    },
  },
  error: {
    providerDown: { km: "មិនអាចភ្ជាប់ទៅស្ថាប័នបានទេ", en: "Couldn't reach the institution" },
    providerDownBody: {
      km: "ក្រសួងអប់រំ យុវជន និងកីឡា មិនឆ្លើយតប។ ទិន្នន័យរបស់អ្នកមិនត្រូវបានផ្ញើទេ។",
      en: "MoEYS didn't respond. None of your data was sent.",
    },
    consentDenied: { km: "អ្នកបានបដិសេធការយល់ព្រម", en: "You denied consent" },
    consentDeniedBody: {
      km: "គ្មានទិន្នន័យណាមួយត្រូវបានស្នើសុំទេ។",
      en: "No data was requested.",
    },
  },
  validation: {
    nationalIdFormat: { km: "សូមបញ្ចូលលេខ ៩ ខ្ទង់ ឬលេខយោង ដូចជា PERSON-0048", en: "Enter 9 digits, or a reference such as PERSON-0048" },
    chooseScholarship: { km: "សូមជ្រើសរើសអាហារូបករណ៍មួយ", en: "Choose a scholarship" },
  },
  institutionShort: {
    MOEYS: { km: "ក្រសួងអប់រំ", en: "MoEYS" },
    MOI: { km: "ក្រសួងមហាផ្ទៃ", en: "MoI" },
    IDPOOR: { km: "ក្រសួងផែនការ", en: "IDPoor" },
  },
  welcome: {
    before: { km: "សព្វថ្ងៃ", en: "Today" },
    beforeSub: { km: "សម្រាប់ពាក្យនីមួយៗ", en: "For every application" },
    after: { km: "ជាមួយ One Apply", en: "With One Apply" },
    afterSub: { km: "តែម្ដងគត់", en: "Once" },
    copyBacii: { km: "ច្បាប់ចម្លងសញ្ញាបត្របាក់ឌុប", en: "Copy of the BacII certificate" },
    copyId: { km: "ច្បាប់ចម្លងអត្តសញ្ញាណប័ណ្ណ", en: "Copy of the national ID card" },
    copyFamilyBook: { km: "ច្បាប់ចម្លងសៀវភៅគ្រួសារ", en: "Copy of the family book" },
    copyIdpoor: { km: "ច្បាប់ចម្លងប័ណ្ណសមធម៌", en: "Copy of the IDPoor card" },
    communeStamp: { km: "ត្រាបញ្ជាក់ពីសាលាឃុំ/សង្កាត់", en: "Certified at the commune office" },
    deliver: { km: "យកឯកសារទៅដាក់ដោយផ្ទាល់ ឬផ្ញើតាមប្រៃសណីយ៍", en: "Delivered in person or by post" },
    signIn: { km: "ស្កេនកូដ QR ដោយ CamDigiKey", en: "Scan the QR code with CamDigiKey" },
    chooseScholarship: { km: "ជ្រើសរើសអាហារូបករណ៍", en: "Choose a scholarship" },
    pickVillage: { km: "ជ្រើសរើសភូមិកំណើត", en: "Pick your home village" },
    tapAllow: { km: "ចុច «អនុញ្ញាត»", en: "Tap Allow" },
    ministriesVerify: {
      km: "ក្រសួងផ្ទៀងផ្ទាត់ និងចុះហត្ថលេខាលើទិន្នន័យដោយផ្ទាល់",
      en: "The ministries verify and sign the data themselves",
    },
    start: { km: "ចាប់ផ្ដើមដាក់ពាក្យ", en: "Start an application" },
    myData: { km: "ទិន្នន័យរបស់ខ្ញុំ", en: "My data" },
    demoControls: { km: "ផ្ទាំងគ្រប់គ្រងការបង្ហាញ", en: "Demo controls" },
  },
  dashboard: {
    welcome: { km: "សូមស្វាគមន៍", en: "Welcome" },
    body: { km: "ជ្រើសរើសអាហារូបករណ៍ ហើយដាក់ពាក្យ។", en: "Pick a scholarship and apply." },
    apply: { km: "ដាក់ពាក្យ", en: "Apply" },
  },
  scholarship: {
    title: { km: "ជ្រើសរើសអាហារូបករណ៍", en: "Choose a scholarship" },
    minGrade: { km: "និទ្ទេសអប្បបរមា", en: "Minimum grade" },
    priorityProvinces: { km: "ខេត្តអាទិភាព", en: "Priority provinces" },
    noPriorityProvinces: { km: "គ្មានខេត្តអាទិភាព", en: "No priority provinces" },
    idpoorPoints: { km: "ពិន្ទុអាទិភាពប័ណ្ណសមធម៌", en: "IDPoor priority points" },
    loadError: { km: "មិនអាចផ្ទុកបញ្ជីអាហារូបករណ៍បានទេ", en: "Couldn't load the scholarships" },
    government: { km: "តភ្ជាប់ជាមួយរដ្ឋាភិបាល", en: "Connected to the government exchange" },
    governmentBody: {
      km: "ដាក់ពាក្យបានតាម One Apply ដោយគ្មានឯកសារថតចម្លង។",
      en: "You can apply here with no photocopies.",
    },
    external: { km: "អាហារូបករណ៍ក្រៅប្រព័ន្ធរដ្ឋាភិបាល", en: "Outside the government exchange" },
    externalBody: {
      km: "មិនទាន់ភ្ជាប់នឹង CamDX ទេ។ នៅពេលភ្ជាប់ អ្នកនឹងអាចចែករំលែកទិន្នន័យដែលបានផ្ទៀងផ្ទាត់ ដោយការយល់ព្រមរបស់អ្នក។",
      en: "Not connected to CamDX yet. Once connected, you could share your verified data with your consent.",
    },
    notConnected: { km: "មិនទាន់ភ្ជាប់", en: "Not connected yet" },
    place: { km: "កន្លែងសិក្សា", en: "Study location" },
    funder: { km: "អ្នកផ្ដល់ជំនួយ", en: "Funder" },
  },
  signIn: {
    title: { km: "ចូលគណនីដោយ CamDigiKey", en: "Sign in with CamDigiKey" },
    stepOpen: { km: "បើកកម្មវិធី CamDigiKey លើទូរស័ព្ទ", en: "Open the CamDigiKey app on your phone" },
    stepScan: { km: "ស្កេនកូដ QR", en: "Scan the QR code" },
    stepConfirm: { km: "បញ្ជាក់ការចូលក្នុងកម្មវិធី", en: "Confirm the sign-in in the app" },
    useTestUser: { km: "ចូលជាអ្នកប្រើសាកល្បង", en: "Sign in as test user" },
    testUserError: { km: "មិនអាចផ្ទុកអ្នកប្រើសាកល្បងបានទេ", en: "Couldn't load the test user" },
    qrLabel: { km: "កូដ QR គំរូ", en: "Sample QR code for the demo" },
  },
  records: {
    askTitle: { km: "អនុញ្ញាតឱ្យមើលកំណត់ត្រារបស់អ្នក?", en: "Allow access to your records?" },
    askBody: {
      km: "One Apply នឹងស្នើសុំព័ត៌មានខាងក្រោមពីក្រសួងនីមួយៗ ដើម្បីបង្ហាញជូនអ្នក។",
      en: "One Apply will ask each ministry for the details below, to show them to you.",
    },
    loading: { km: "កំពុងស្វែងរកកំណត់ត្រារបស់អ្នក…", en: "Looking for your records…" },
    loadError: { km: "មិនអាចផ្ទុកកំណត់ត្រារបស់អ្នកបានទេ", en: "Couldn't load your records" },
    nothing: { km: "រកមិនឃើញកំណត់ត្រាដែលភ្ជាប់នឹងអ្នកទេ", en: "We found no records connected to you" },
    purpose: { km: "បង្ហាញកំណត់ត្រាផ្ទាល់ខ្លួនជូនអ្នក", en: "To show you your own records" },
    title: { km: "យើងរកឃើញកំណត់ត្រាទាំងនេះភ្ជាប់នឹងអ្នក", en: "We found these records connected to you" },
    body: {
      km: "ស្ថាប័ននីមួយៗបានចុះហត្ថលេខាលើទិន្នន័យដែលខ្លួនរក្សា។",
      en: "Each institution signed the data it holds.",
    },
    identity: { km: "អត្តសញ្ញាណ", en: "Identity" },
    education: { km: "លទ្ធផលបាក់ឌុប", en: "BacII result" },
    poverty: { km: "ស្ថានភាពប័ណ្ណសមធម៌", en: "IDPoor status" },
    status: { km: "ស្ថានភាព", en: "Status" },
    passed: { km: "ជាប់", en: "Passed" },
    failed: { km: "ធ្លាក់", en: "Failed" },
    noRecord: { km: "ស្ថាប័ននេះគ្មានកំណត់ត្រារបស់អ្នកទេ", en: "This institution has no record for you" },
    scholarships: { km: "អាហារូបករណ៍", en: "Scholarships" },
  },
  demoCase: {
    normal: { km: "ធម្មតា", en: "Typical" },
    idpoor: { km: "មានប័ណ្ណសមធម៌", en: "IDPoor level 1" },
    failed: { km: "ប្រឡងធ្លាក់", en: "Failed BacII" },
    mismatch: { km: "ទិន្នន័យមិនត្រូវគ្នា", en: "Records don't match" },
    expired: { km: "ប័ណ្ណផុតសុពលភាព", en: "IDPoor card expired" },
    noRecord: { km: "គ្មានកំណត់ត្រា", en: "No record for this ID" },
  },
  village: {
    title: { km: "ភូមិកំណើតរបស់អ្នក", en: "Your home village" },
    body: {
      km: "ជ្រើសពីបញ្ជីភូមិផ្លូវការឆ្នាំ ២០២៣ របស់ក្រសួងផែនការ។",
      en: "Pick from the Ministry of Planning's official 2023 village list.",
    },
    missing: { km: "បញ្ជីភូមិមិនទាន់បានផ្ទុកនៅឡើយ", en: "The village list isn't loaded yet" },
    missingBody: {
      km: "ត្រូវការឯកសារ data/villages_2023.csv និង data/communes_2023.csv ពី data.mef.gov.kh។",
      en: "data/villages_2023.csv and data/communes_2023.csv from data.mef.gov.kh are needed.",
    },
    skip: { km: "បន្តដោយមិនជ្រើសភូមិ", en: "Continue without a village" },
    skipNote: {
      km: "សម្រាប់ការសាកល្បងប៉ុណ្ណោះ៖ នឹងមិនទទួលបានពិន្ទុតំបន់អាទិភាពទេ។",
      en: "Demo only: you won't get priority-area points.",
    },
    loading: { km: "កំពុងផ្ទុកបញ្ជីភូមិ", en: "Loading the village list" },
  },
  consentScreen: {
    title: { km: "អនុញ្ញាតឱ្យស្នើសុំទិន្នន័យរបស់អ្នក?", en: "Allow your data to be requested?" },
    who: { km: "អ្នកស្នើសុំ", en: "Who is asking" },
    why: { km: "គោលបំណង", en: "Why" },
    howLong: { km: "រយៈពេល", en: "For how long" },
    what: { km: "ទិន្នន័យដែលនឹងស្នើសុំ", en: "What will be requested" },
    clientId: { km: "លេខសម្គាល់ X-Road (សាកល្បង)", en: "X-Road ID (demo)" },
    notRequested: {
      km: "មិនស្នើសុំ៖ អាសយដ្ឋាន និងព័ត៌មានសមាជិកគ្រួសារ",
      en: "Not requested: your address and household details",
    },
    revokeNote: {
      km: "អ្នកអាចដកការយល់ព្រមវិញបានគ្រប់ពេល នៅទំព័រ «ទិន្នន័យរបស់ខ្ញុំ»។",
      en: "You can revoke this at any time on the My data page.",
    },
    gatewayNote: {
      km: "ទិន្នន័យឆ្លងកាត់ CamDX (សាកល្បង)។ CamDX មិនរក្សាទុកទិន្នន័យរបស់អ្នកទេ។",
      en: "Data travels through CamDX (demo). CamDX doesn't store your data.",
    },
    saving: { km: "កំពុងរក្សាទុកការយល់ព្រម", en: "Saving your consent" },
    saveError: { km: "មិនអាចរក្សាទុកការយល់ព្រមបានទេ", en: "Couldn't save your consent" },
  },
  dataField: {
    overallGrade: { km: "និទ្ទេសរួម", en: "Overall grade" },
    subjectGrades: { km: "និទ្ទេសតាមមុខវិជ្ជា", en: "Subject grades" },
    name: { km: "ឈ្មោះ", en: "Name" },
    birthDate: { km: "ថ្ងៃខែឆ្នាំកំណើត", en: "Date of birth" },
    level: { km: "កម្រិត", en: "Level" },
    validUntil: { km: "សុពលភាពដល់", en: "Valid until" },
    examYear: { km: "ឆ្នាំប្រឡង", en: "Exam year" },
  },
  verify: {
    title: { km: "កំពុងផ្ទៀងផ្ទាត់ជាមួយស្ថាប័ននីមួយៗ", en: "Checking with each institution" },
    body: {
      km: "សំណើនីមួយៗឆ្លងកាត់ CamDX ហើយត្រឡប់មកវិញដោយមានហត្ថលេខា។",
      en: "Each request goes through CamDX and comes back signed.",
    },
    requesting: { km: "កំពុងស្នើសុំតាម CamDX", en: "Requesting through CamDX" },
    noIdpoorRecord: { km: "មិនមានកំណត់ត្រាប័ណ្ណសមធម៌", en: "No IDPoor record" },
    submitting: { km: "កំពុងដាក់ពាក្យ", en: "Submitting your application" },
    checkNumbers: { km: "ពិនិត្យលេខអត្តសញ្ញាណឡើងវិញ", en: "Check your ID number" },
  },
  gatewayError: {
    BAD_REQUEST: { km: "សំណើមិនត្រឹមត្រូវ", en: "The request was malformed" },
    CONSENT_REQUIRED: { km: "គ្មានការយល់ព្រមត្រឹមត្រូវ", en: "No valid consent" },
    NOT_FOUND: { km: "រកមិនឃើញកំណត់ត្រា", en: "No matching record" },
    SIGNATURE_INVALID: {
      km: "ហត្ថលេខាមិនត្រឹមត្រូវ ទិន្នន័យត្រូវបានបដិសេធ",
      en: "The signature didn't verify, so the data was rejected",
    },
    SCHEMA_INVALID: { km: "ទិន្នន័យមិនត្រូវតាមទម្រង់ស្តង់ដារ", en: "The data didn't match the standard format" },
    PROVIDER_UNAVAILABLE: { km: "ស្ថាប័នមិនឆ្លើយតប", en: "The institution didn't respond" },
    NETWORK: { km: "មិនអាចភ្ជាប់បានទេ", en: "Couldn't connect" },
  },
  result: {
    identityVerified: { km: "អត្តសញ្ញាណបានផ្ទៀងផ្ទាត់", en: "Identity verified" },
    identityNotVerified: { km: "អត្តសញ្ញាណមិនទាន់ផ្ទៀងផ្ទាត់", en: "Identity not verified" },
    submitted: { km: "បានដាក់ពាក្យរួចរាល់", en: "Application submitted" },
    applicationId: { km: "លេខពាក្យ", en: "Application number" },
    why: { km: "ហេតុអ្វីបានជាលទ្ធផលនេះ", en: "Why this result" },
    score: { km: "ពិន្ទុ", en: "Score" },
    verifiedData: { km: "ទិន្នន័យដែលបានផ្ទៀងផ្ទាត់", en: "Verified data" },
    startOver: { km: "ដាក់ពាក្យថ្មី", en: "New application" },
    submitError: { km: "មិនអាចដាក់ពាក្យបានទេ", en: "Couldn't submit the application" },
    noVillage: { km: "មិនបានជ្រើស", en: "Not given" },
  },
  track: {
    PRIORITY: { km: "ករណីអាទិភាព", en: "Priority case" },
    STANDARD: { km: "ករណីធម្មតា", en: "Standard case" },
    RENEWAL: { km: "ត្រូវបន្តសុពលភាពប័ណ្ណ", en: "Card needs renewal" },
  },
  institute: {
    title: { km: "វិបផតថលគ្រឹះស្ថានសិក្សា", en: "Institute portal" },
    institution: { km: "គ្រឹះស្ថានរបស់អ្នក", en: "Your institution" },
    newOpening: { km: "បង្កើតការទទួលពាក្យថ្មី", en: "New opening" },
    kind: { km: "ប្រភេទ", en: "Type" },
    SCHOLARSHIP: { km: "អាហារូបករណ៍", en: "Scholarship" },
    PROGRAMME: { km: "កម្មវិធីសិក្សា", en: "Study programme" },
    name: { km: "ឈ្មោះ", en: "Name" },
    summary: { km: "ការពិពណ៌នាខ្លី", en: "Short description" },
    publish: { km: "ផ្សាយជូនសិស្ស", en: "Publish to students" },
    openings: { km: "បានផ្សាយ", en: "Published" },
    noOpenings: { km: "មិនទាន់មានអ្វីផ្សាយទេ", en: "Nothing published yet" },
    applications: { km: "ពាក្យដែលបានទទួល", en: "Applications received" },
    noApplicationsBody: { km: "ពាក្យនឹងបង្ហាញនៅទីនេះ ពេលសិស្សដាក់ពាក្យ", en: "They appear here when a student applies" },
    loadError: { km: "មិនអាចផ្ទុកបញ្ជីគ្រឹះស្ថានបានទេ", en: "Could not load the institution list" },
    saveError: { km: "មិនអាចផ្សាយបានទេ", en: "Could not publish" },
  },
  decision: {
    ELIGIBLE: { km: "មានសិទ្ធិ", en: "Eligible" },
    NOT_ELIGIBLE: { km: "មិនមានសិទ្ធិ", en: "Not eligible" },
    NEEDS_REVIEW: { km: "ត្រូវពិនិត្យបន្ថែម", en: "Needs review" },
  },
  myData: {
    title: { km: "ទិន្នន័យរបស់ខ្ញុំ", en: "My data" },
    body: {
      km: "មើលថាអ្នកណាបានស្នើសុំទិន្នន័យរបស់អ្នក ហើយដកការយល់ព្រមវិញ។",
      en: "See who requested your data, and revoke consent.",
    },
    noLogin: {
      km: "កំណែសាកល្បង៖ គ្មានការចូលគណនី។ កំណែពិតនឹងប្រើ CamDigiKey។",
      en: "Demo: no sign-in. A real version would use CamDigiKey.",
    },
    show: { km: "បង្ហាញ", en: "Show" },
    consents: { km: "ការយល់ព្រមរបស់ខ្ញុំ", en: "My consents" },
    history: { km: "ប្រវត្តិនៃការស្នើសុំ", en: "Access history" },
    active: { km: "សកម្ម", en: "Active" },
    revoked: { km: "បានដកវិញ", en: "Revoked" },
    expired: { km: "ផុតកំណត់", en: "Expired" },
    granted: { km: "ផ្ដល់នៅ", en: "Granted" },
    expires: { km: "ផុតកំណត់នៅ", en: "Expires" },
    noConsents: { km: "មិនទាន់មានការយល់ព្រមនៅឡើយទេ", en: "No consents yet" },
    noConsentsBody: {
      km: "ការយល់ព្រមនឹងបង្ហាញនៅទីនេះ បន្ទាប់ពីអ្នកដាក់ពាក្យ។",
      en: "Consents appear here after you apply.",
    },
    noUses: { km: "មិនទាន់មានការស្នើសុំទេ", en: "No requests yet" },
    revokedNote: {
      km: "សំណើថ្មីនឹងត្រូវ CamDX បដិសេធ (403)។",
      en: "CamDX now refuses new requests (403).",
    },
    loadError: { km: "មិនអាចផ្ទុកទិន្នន័យបានទេ", en: "Couldn't load your data" },
  },
  exchangeLog: {
    title: { km: "កំណត់ហេតុ CamDX", en: "CamDX exchange log" },
    note: {
      km: "ទិន្នន័យមេតាប៉ុណ្ណោះ៖ ពេលវេលា អ្នកស្នើ សេវា ស្ថានភាព រយៈពេល",
      en: "Metadata only: time, client, service, status, duration",
    },
    empty: { km: "មិនទាន់មានសំណើទេ", en: "No requests yet" },
  },
  subject: {
    KHM: { km: "អក្សរសាស្ត្រខ្មែរ", en: "Khmer literature" },
    MATH: { km: "គណិតវិទ្យា", en: "Mathematics" },
    PHY: { km: "រូបវិទ្យា", en: "Physics" },
    CHEM: { km: "គីមីវិទ្យា", en: "Chemistry" },
    BIO: { km: "ជីវវិទ្យា", en: "Biology" },
    HIST: { km: "ប្រវត្តិវិទ្យា", en: "History" },
    ENG: { km: "ភាសាអង់គ្លេស", en: "English" },
  },
  demo: {
    title: { km: "ផ្ទាំងគ្រប់គ្រងការបង្ហាញ", en: "Demo controls" },
    body: {
      km: "សម្រាប់អ្នកធ្វើបទបង្ហាញ៖ កំណត់ឡើងវិញ ហើយបង្ខំឱ្យស្ថាប័នមួយមានបញ្ហា។",
      en: "For the presenter: reset the demo, and make an institution fail on purpose.",
    },
    reset: { km: "កំណត់ការបង្ហាញឡើងវិញ", en: "Reset demo" },
    resetDone: {
      km: "បានលុបការយល់ព្រម ពាក្យស្នើសុំ និងកំណត់ហេតុ។",
      en: "Consents, applications and the log were cleared.",
    },
    faults: { km: "បញ្ហាក្លែងធ្វើ", en: "Simulated failures" },
    faultNone: { km: "ធម្មតា", en: "Normal" },
    faultDown: { km: "មិនឆ្លើយតប (503)", en: "Down (503)" },
    faultTampered: { km: "ទិន្នន័យត្រូវកែប្រែ (502)", en: "Tampered (502)" },
    students: { km: "សិស្សសាកល្បង", en: "Demo students" },
    studentsNote: {
      km: "ឈ្មោះ និងលេខទាំងអស់ជាការប្រឌិត។",
      en: "All names and numbers are fictional.",
    },
    openApp: { km: "បើកកម្មវិធីសិស្ស", en: "Open the student app" },
  },
  architecture: {
    title: { km: "ស្ថាបត្យកម្ម និងលំហូរទិន្នន័យ", en: "Architecture and data flow" },
    subtitle: {
      km: "ទិន្នន័យផ្លាស់ទីតែតាមច្រក CamDX ហើយតែពេលសិស្សយល់ព្រមប៉ុណ្ណោះ",
      en: "Data moves only through the CamDX gateway, and only with the student's consent",
    },
    scrollHint: { km: "អូសទៅឆ្វេង ឬស្តាំ ដើម្បីមើលដ្យាក្រាមទាំងមូល", en: "Scroll sideways to see the whole diagram" },
    statusHeading: { km: "អ្វីដែលពិត អ្វីដែលក្លែងធ្វើ", en: "What is real and what is simulated" },
    real: { km: "ពិត ឬដំណើរការពិតប្រាកដ", en: "Real or working" },
    simulated: { km: "ក្លែងធ្វើ", en: "Simulated" },
    planned: { km: "គម្រោង មិនទាន់សាងសង់", en: "Planned, not built" },
    realFlow: { km: "លំហូរសិស្ស ការយល់ព្រម និងការដកការយល់ព្រម", en: "Student flow, consent and revocation" },
    realRules: {
      km: "ច្បាប់ច្រក៖ ការយល់ព្រម ហត្ថលេខា គ្រោងស្តង់ដារ កំណត់ហេតុមេតាដាតា",
      en: "Gateway rules: consent, signature, canonical schema, metadata-only log",
    },
    realModel: { km: "គំរូទិន្នន័យស្តង់ដារ និង adapter", en: "Canonical data model and adapters" },
    realEligibility: { km: "ម៉ាស៊ីនវាយតម្លៃសិទ្ធិ និងវិបផតថលអាហារូបករណ៍", en: "Eligibility engine and scholarship portal" },
    realLocations: {
      km: "បញ្ជីភូមិ និងឃុំ ឆ្នាំ២០២៣ របស់ក្រសួងផែនការ (data.mef.gov.kh)",
      en: "Ministry of Planning 2023 village and commune list (data.mef.gov.kh)",
    },
    simGateway: { km: "ច្រក CamDX ដំណើរការក្នុងម៉ាស៊ីនតែមួយ", en: "CamDX gateway, run locally" },
    simProviders: {
      km: "ប្រព័ន្ធក្រសួងអប់រំ មហាផ្ទៃ និង IDPoor ជាមួយទិន្នន័យប្រឌិត",
      en: "MoEYS, MoI and IDPoor systems with fictional data",
    },
    simSignatures: { km: "ហត្ថលេខា HMAC ជំនួសឱ្យ PKI", en: "HMAC signatures instead of PKI" },
    simIdentifiers: { km: "លេខសម្គាល់ X-Road សម្រាប់បង្ហាញតែប៉ុណ្ណោះ", en: "X-Road identifiers are for the demo only" },
    planCamdx: { km: "សមាជិកភាព CamDX និង security server ពិត", en: "Real CamDX membership and security servers" },
    planCamDigiKey: { km: "ចូលប្រើដោយ CamDigiKey", en: "CamDigiKey sign-in" },
    planVerify: { km: "ពិនិត្យសញ្ញាបត្រតាម QR លើ verify.gov.kh", en: "verify.gov.kh QR check of certificates" },
    planNotify: { km: "ការជូនដំណឹងតាម SMS ឬ Telegram", en: "SMS or Telegram notifications" },
    planOrganizer: {
      km: "ទិន្នន័យពីអ្នករៀបចំ (នៅពេលចេញផ្សាយ)",
      en: "Organizer data, once released",
    },
  },
  portal: {
    title: { km: "វិបផតថលអាហារូបករណ៍", en: "Scholarship portal" },
    subtitle: {
      km: "ពាក្យស្នើសុំទៅមូលនិធិអាហារូបករណ៍សាកល្បង ដែលបានផ្ទៀងផ្ទាត់តាម CamDX",
      en: "Applications to the Demo Scholarship Fund, verified through CamDX",
    },
    kpiApplications: { km: "ពាក្យស្នើសុំ", en: "Applications" },
    kpiVerified: { km: "បានផ្ទៀងផ្ទាត់", en: "Verified" },
    kpiFlagged: { km: "ត្រូវពិនិត្យ", en: "Flagged" },
    kpiPriority: { km: "មកពីតំបន់អាទិភាព", en: "From priority areas" },
    filters: { km: "តម្រង", en: "Filters" },
    filterArea: { km: "តំបន់អាទិភាព", en: "Priority area" },
    filterIdpoor: { km: "ប័ណ្ណសមធម៌", en: "IDPoor" },
    filterStatus: { km: "ស្ថានភាព", en: "Status" },
    all: { km: "ទាំងអស់", en: "All" },
    areaPriority: { km: "ក្នុងតំបន់អាទិភាព", en: "In a priority area" },
    areaOther: { km: "ក្រៅតំបន់អាទិភាព", en: "Outside priority areas" },
    areaUnknown: { km: "មិនបានជ្រើសភូមិ", en: "No village given" },
    idpoorExpired: { km: "ផុតសុពលភាព", en: "Expired" },
    statusVerified: { km: "បានផ្ទៀងផ្ទាត់", en: "Verified" },
    statusFlagged: { km: "ត្រូវពិនិត្យ", en: "Flagged" },
    colApplicant: { km: "បេក្ខជន", en: "Applicant" },
    colScholarship: { km: "អាហារូបករណ៍", en: "Scholarship" },
    colVillage: { km: "ភូមិកំណើត", en: "Home village" },
    colGrade: { km: "និទ្ទេស", en: "BacII grade" },
    colIdpoor: { km: "ប័ណ្ណសមធម៌", en: "IDPoor" },
    colScore: { km: "ពិន្ទុ", en: "Score" },
    colStatus: { km: "ស្ថានភាព", en: "Status" },
    shown: { km: "បង្ហាញ", en: "Showing" },
    noMatches: { km: "គ្មានពាក្យស្នើសុំត្រូវនឹងតម្រងទេ", en: "No applications match these filters" },
    clearFilters: { km: "សម្អាតតម្រង", en: "Clear filters" },
    seed: { km: "ដាក់ពាក្យសិស្សសាកល្បងទាំង ១៥ នាក់", en: "Submit all 15 demo students" },
    seedNote: {
      km: "សំណើនីមួយៗឆ្លងកាត់ CamDX ពិតៗ ដោយមានការយល់ព្រម។",
      en: "Each one goes through the gateway for real, with consent.",
    },
    loadError: { km: "មិនអាចផ្ទុកពាក្យស្នើសុំបានទេ", en: "Couldn't load applications" },
    open: { km: "មើល", en: "Open" },
    details: { km: "ព័ត៌មានលម្អិតនៃពាក្យ", en: "Application details" },
    close: { km: "បិទ", en: "Close" },
    canonicalData: { km: "ទិន្នន័យស្តង់ដារ", en: "Canonical data" },
    field: { km: "វាល", en: "Field" },
    value: { km: "តម្លៃ", en: "Value" },
    source: { km: "ប្រភព និងហត្ថលេខា", en: "Source and signature" },
    consentRecord: { km: "កំណត់ត្រាការយល់ព្រម", en: "Consent record" },
    submitted: { km: "ដាក់នៅ", en: "Submitted" },
    flags: { km: "ចំណុចត្រូវពិនិត្យ", en: "Flags" },
    noFlags: { km: "គ្មាន", en: "None" },
    villageCodeOnly: {
      km: "ឈ្មោះភូមិនឹងបង្ហាញ នៅពេលបញ្ជីភូមិត្រូវបានផ្ទុក",
      en: "Village names appear once the village list is loaded",
    },
    notVerified: { km: "មិនបានផ្ទៀងផ្ទាត់", en: "Not verified" },
    noRecord: { km: "គ្មានកំណត់ត្រា", en: "No record" },
    services: { km: "សេវាដែលបានអនុញ្ញាត", en: "Services allowed" },
    ruleGrade: { km: "និទ្ទេស", en: "Grade" },
    ruleIdpoor: { km: "សមធម៌", en: "IDPoor" },
    ruleArea: { km: "តំបន់", en: "Area" },
    studentEntered: { km: "សិស្សជ្រើសពីបញ្ជីផ្លូវការ", en: "Picked by the student from the official list" },
  },
  dataSources: {
    title: { km: "ប្រភពទិន្នន័យ", en: "Data sources" },
    realBody: {
      km: "បញ្ជីភូមិ និងឃុំឆ្នាំ ២០២៣ របស់ក្រសួងផែនការ (data.mef.gov.kh)",
      en: "MoP 2023 village and commune lists (data.mef.gov.kh)",
    },
    organizerBody: { km: "ទិន្នន័យសំយោគរបស់អ្នករៀបចំ", en: "The organizers' synthetic registries" },
    fictionalBody: {
      km: "សិស្សប្រឌិត ១៥ នាក់ (ក្រសួងអប់រំ ក្រសួងមហាផ្ទៃ IDPoor) និងអាហារូបករណ៍ ៣",
      en: "15 fictional students (MoEYS, MoI, IDPoor) and 3 scholarships",
    },
    inUse: { km: "កំពុងប្រើ", en: "In use" },
    notLoaded: { km: "មិនទាន់បានផ្ទុក", en: "Not loaded yet" },
    awaiting: { km: "រង់ចាំការចេញផ្សាយ", en: "Not released yet" },
    checking: { km: "កំពុងពិនិត្យ", en: "Checking" },
  },
  common: {
    loading: { km: "កំពុងផ្ទុក", en: "Loading" },
    demo: { km: "សាកល្បង", en: "Demo" },
  },
} as const satisfies Record<string, Record<string, Bilingual>>;

// ---------------------------------------------------------------------------
// Strings with values in them
// ---------------------------------------------------------------------------

/** 2025-06-30 → 30/06/2025, with Khmer digits in the Khmer string. */
export const formatDate = (iso: string): Bilingual => {
  const [year = "", month = "", day = ""] = iso.slice(0, 10).split("-");
  const en = `${day}/${month}/${year}`;
  return { km: toKhmerDigits(en), en };
};

/** Local time of day, e.g. 09:01:02. */
export const formatTime = (iso: string): Bilingual => {
  const en = new Date(iso).toLocaleTimeString("en-GB", { hour12: false });
  return { km: toKhmerDigits(en), en };
};

export const formatDays = (days: number): Bilingual => ({ km: `${toKhmerDigits(days)} ថ្ងៃ`, en: `${days} days` });

export const formatSignedBy = (institution: Bilingual, time: Bilingual): Bilingual => ({
  km: `ចុះហត្ថលេខាដោយ ${institution.km} · ${time.km}`,
  en: `Signed by ${institution.en} · ${time.en}`,
});

const MISMATCH_FIELD: Record<"id" | "name" | "birthDate", Bilingual> = {
  id: { km: "លេខអត្តសញ្ញាណប័ណ្ណ", en: "ID number" },
  name: { km: "ឈ្មោះ", en: "name" },
  birthDate: { km: "ថ្ងៃខែឆ្នាំកំណើត", en: "date of birth" },
};

export const eligibilityText = {
  identityMatch: (): Bilingual => ({
    km: "ឈ្មោះ និងថ្ងៃខែឆ្នាំកំណើត ត្រូវគ្នារវាងក្រសួងមហាផ្ទៃ និងក្រសួងអប់រំ",
    en: "Name and date of birth match between MoI and MoEYS",
  }),
  /** Used when MoEYS names the student only by a person reference, so the two records are linked, not compared by name. */
  identityLinked: (): Bilingual => ({
    km: "កំណត់ត្រាក្រសួងមហាផ្ទៃ និងក្រសួងអប់រំ សំដៅទៅលើមនុស្សតែម្នាក់",
    en: "The MoI and MoEYS records refer to the same person",
  }),
  identityUnverified: (): Bilingual => ({
    km: "ក្រសួងមហាផ្ទៃមិនទាន់បានផ្ទៀងផ្ទាត់អត្តសញ្ញាណនេះទេ ត្រូវពិនិត្យដោយមន្ត្រី",
    en: "MoI has not verified this identity, so an officer must check it",
  }),
  identityMismatch: (fields: ("id" | "name" | "birthDate")[]): Bilingual => ({
    km: `កំណត់ត្រាក្រសួងមហាផ្ទៃ និងក្រសួងអប់រំ មិនត្រូវគ្នា៖ ${fields.map((f) => MISMATCH_FIELD[f].km).join(" ")}`,
    en: `MoI and MoEYS records don't match: ${fields.map((f) => MISMATCH_FIELD[f].en).join(", ")}`,
  }),
  baciiPassed: (grade: string): Bilingual => ({
    km: `ប្រឡងជាប់បាក់ឌុប និទ្ទេស ${grade}`,
    en: `Passed BacII with grade ${grade}`,
  }),
  baciiFailed: (): Bilingual => ({ km: "ប្រឡងមិនជាប់បាក់ឌុប", en: "Did not pass BacII" }),
  minGradeMet: (grade: string, minimum: string): Bilingual => ({
    km: `និទ្ទេស ${grade} ស្មើ ឬខ្ពស់ជាងនិទ្ទេសអប្បបរមា ${minimum}`,
    en: `Grade ${grade} meets the minimum of ${minimum}`,
  }),
  minGradeNotMet: (grade: string, minimum: string): Bilingual => ({
    km: `និទ្ទេស ${grade} ទាបជាងនិទ្ទេសអប្បបរមា ${minimum}`,
    en: `Grade ${grade} is below the minimum of ${minimum}`,
  }),
  idpoorNone: (): Bilingual => ({ km: "គ្មានប័ណ្ណសមធម៌", en: "No IDPoor card" }),
  idpoorExpired: (validUntil: string): Bilingual => ({
    km: `ប័ណ្ណសមធម៌ផុតសុពលភាពនៅ ${formatDate(validUntil).km}។ សូមបន្តសុពលភាពដើម្បីទទួលពិន្ទុអាទិភាព។`,
    en: `IDPoor card expired on ${formatDate(validUntil).en}. Renew it to get priority points.`,
  }),
  idpoorValid: (level: "LEVEL_1" | "LEVEL_2" | "ELIGIBLE", validUntil: string): Bilingual => ({
    km: `ប័ណ្ណសមធម៌ ${i18n.povertyLevel[level].km} មានសុពលភាពដល់ ${formatDate(validUntil).km}`,
    en: `IDPoor ${i18n.povertyLevel[level].en}, valid until ${formatDate(validUntil).en}`,
  }),
  areaMet: (province: Bilingual): Bilingual => ({
    km: `ភូមិកំណើតស្ថិតក្នុងខេត្តអាទិភាព៖ ${province.km}`,
    en: `Home village is in a priority province: ${province.en}`,
  }),
  areaNotMet: (): Bilingual => ({
    km: "ភូមិកំណើតមិនស្ថិតក្នុងខេត្តអាទិភាពទេ",
    en: "Home village is not in a priority province",
  }),
  areaUnknown: (): Bilingual => ({
    km: "មិនបានជ្រើសភូមិកំណើត ដូច្នេះគ្មានពិន្ទុតំបន់អាទិភាព",
    en: "No home village given, so no priority-area points",
  }),
};
