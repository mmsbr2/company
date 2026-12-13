export type Lang = 'en' | 'id';

export type Sample = 'villa' | 'surf' | 'yoga' | 'cafe';

const en = {
  lang: 'en' as Lang,
  meta: {
    title: 'Cicak Studio — Design, websites, web apps and mobile apps, from Bali',
    description:
      'Cicak Studio is a design and development studio in Bali. We design brands and interfaces, and build websites, web apps and iOS and Android apps.',
  },
  waMessage: "Hi Cicak Studio, I'd like to talk about a project.",
  skip: 'Skip to content',
  nav: {
    label: 'Main',
    work: 'Work',
    services: 'Services',
    process: 'Process',
    contact: 'Contact',
    cta: 'WhatsApp',
    switchLabel: 'Baca dalam Bahasa Indonesia',
    switchShort: 'ID',
  },
  hero: {
    eyebrow: ['Design & development studio', 'Bali, Indonesia'],
    title: ['We design and build', 'websites, web apps', 'and mobile apps.'],
    lead: 'Cicak Studio takes a product from first sketch to launch: brand and interface design, the code behind it, and the release on the web, the App Store and Google Play.',
    primary: 'Start a project on WhatsApp',
    secondary: 'See our work',
    disciplinesLabel: 'Disciplines',
    disciplines: ['UI/UX design', 'Brand identity', 'Websites', 'Web apps', 'iOS & Android apps'],
    caption: 'Screens from Ombak, Sekar and Rumah Napas, sites designed and built by Cicak.',
    artAlt: 'Cicak, our yellow gecko mascot, waving hello.',
  },
  services: {
    label: 'Services',
    title: 'What we do',
    intro: 'Hire us for one of these, or for the whole path from brand to app store.',
    items: [
      {
        title: 'Design',
        sub: 'UI/UX and brand identity',
        text: 'We work out who uses the product and what they need to get done, then design every screen. For a new business we also design the identity it sits in.',
        list: ['User flows and wireframes', 'Clickable prototypes', 'Logo, colour and typography', 'Design system and brand guide'],
      },
      {
        title: 'Websites',
        sub: 'Company sites, landing pages, booking sites',
        text: 'Sites that load fast on a phone over mobile data and are easy for search engines to read. Your team can change the text and photos without us.',
        list: ['Responsive, phone first', 'English and Indonesian versions', 'Content editing for your team', 'WhatsApp, maps, forms and analytics'],
      },
      {
        title: 'Web apps',
        sub: 'Business systems in the browser',
        text: 'Tools for running the business: booking and reservation systems, customer portals, dashboards and admin panels, with separate accounts for your staff.',
        list: ['Logins and staff roles', 'Database and API', 'Dashboards and reports', 'Connections to tools you already use'],
      },
      {
        title: 'Mobile apps',
        sub: 'iOS and Android',
        text: 'Apps for your customers or your team, designed for each platform and taken through review on the App Store and Google Play.',
        list: ['iPhone and Android', 'Push notifications', 'Offline use where it matters', 'Store listing and release'],
      },
    ],
    concept: {
      label: 'App screens',
      text: 'A booking back office for Laras Villas and a surf-report app for Ombak.',
      browserTitle: 'Laras back office',
      dash: {
        nav: ['Arrivals', 'Villas', 'Guests', 'Requests'],
        heading: 'Arrivals this week',
        cols: ['Guest', 'Villa', 'Dates', 'Status'],
        rows: [
          ['M. Jensen', 'Villa Sawah', '14–19 Dec', 'Pickup booked'],
          ['A. Putri', 'Villa Tirta', '15–18 Dec', 'Confirmed'],
          ['L. Moreau', 'Villa Bukit', '16–22 Dec', 'Needs reply'],
          ['K. Tanaka', 'Villa Kabut', '18–21 Dec', 'Confirmed'],
        ],
        side: 'Requests',
        requests: ['Late checkout, Villa Pasir', 'Chef dinner, Villa Karang'],
      },
      app: {
        place: 'Uluwatu',
        time: 'Today, 05:30',
        size: '4–5 ft',
        wind: 'Offshore',
        water: 'Water 28°C',
        tide: 'Tide',
        lesson: 'Your lesson',
        lessonText: '07:30 with Wayan',
        button: 'Message coach',
      },
    },
  },
  workPage: {
    meta: {
      title: 'Work — Cicak Studio',
      description: 'Websites designed and built by Cicak Studio in Bali: a villa rental, a surf school, a yoga studio and a café.',
    },
    label: 'Work',
    title: 'Our work',
    intro: 'Websites we designed and built, from first sketch to launch. Every one of them runs on any phone: open it and click around.',
  },
  work: {
    label: 'Work',
    title: 'Selected work',
    intro: 'Four websites we designed and built: a villa rental, a surf school, a yoga studio and a café. Open any of them; they run on any phone.',
    tag: 'Website · design & build',
    open: 'Open the site',
    all: 'See all work',
    desktopAlt: 'Desktop view of the {name} website',
    phoneAlt: 'Phone view of the {name} website',
    items: {
      villa: {
        name: 'Laras Villas',
        kind: 'Private villa rentals',
        text: 'A quiet, high-end look: cream ground, Bodoni italic headlines and large photography. Guests browse villas from Ubud to Uluwatu, see what the hosts take care of, and switch between English and Indonesian.',
      },
      surf: {
        name: 'Ombak',
        kind: 'Surf school',
        text: 'A surf-magazine layout in cream and red with hand-lettered headlines. Lessons sorted by level, a morning surf report, the head coach, a map of four breaks on the Bukit and a five-day course timeline.',
      },
      yoga: {
        name: 'Rumah Napas',
        kind: 'Yoga studio',
        text: 'Black-and-white editorial design with large serif type. Classes, four teacher profiles, a step-by-step path for beginners and a short journal.',
      },
      cafe: {
        name: 'Sekar',
        kind: 'Brunch café',
        text: 'White and cobalt blue with a hand-drawn badge. The page shows whether the café is open right now, then the menu, the garden, opening hours and directions.',
      },
    } as Record<Sample, { name: string; kind: string; text: string }>,
  },
  process: {
    label: 'Process',
    title: 'How a project runs',
    intro: 'The same four steps for a landing page or a mobile app; only the length changes.',
    steps: [
      {
        title: 'Talk',
        text: 'A WhatsApp chat or a call about what the business does, who will use the product and when it needs to be live. You get a written scope of what we will and will not build.',
      },
      {
        title: 'Design',
        text: 'Wireframes first, then full designs as a clickable prototype. You try it on your own phone and we revise until you approve it.',
      },
      {
        title: 'Build',
        text: 'We build what you approved and share a private preview link, so you can follow the work and test it before anyone else sees it.',
      },
      {
        title: 'Launch and support',
        text: 'We set up the domain, hosting and analytics, or submit the app to the stores. After launch we fix issues and help with changes.',
      },
    ],
    own: 'You own the result: the domain, code, design files and store accounts are in your name.',
    bugs: 'We eat bugs for breakfast.',
  },
  contact: {
    label: 'Contact',
    title: 'Tell us what you want to build.',
    text: 'Send a short message: what your business does, what you need (design, website, web app or mobile app) and when. Write in English or Bahasa Indonesia.',
    wa: 'WhatsApp',
    email: 'Email',
    place: 'Cicak Studio · Bali, Indonesia',
    top: 'Back to top',
  },
};

export type Content = typeof en;

const id: Content = {
  lang: 'id',
  meta: {
    title: 'Cicak Studio — Desain, website, aplikasi web dan aplikasi mobile, dari Bali',
    description:
      'Cicak Studio adalah studio desain dan pengembangan di Bali. Kami mendesain brand dan antarmuka, serta membangun website, aplikasi web dan aplikasi iOS dan Android.',
  },
  waMessage: 'Halo Cicak Studio, saya ingin membicarakan sebuah proyek.',
  skip: 'Lewati ke konten',
  nav: {
    label: 'Utama',
    work: 'Karya',
    services: 'Layanan',
    process: 'Proses',
    contact: 'Kontak',
    cta: 'WhatsApp',
    switchLabel: 'Read in English',
    switchShort: 'EN',
  },
  hero: {
    eyebrow: ['Studio desain & pengembangan', 'Bali, Indonesia'],
    title: ['Desain & bangun', 'website, web app', 'dan aplikasi mobile.'],
    lead: 'Cicak Studio mengerjakan produk dari sketsa pertama sampai rilis: desain brand dan antarmuka, kode di baliknya, dan peluncuran di web, App Store dan Google Play.',
    primary: 'Mulai proyek lewat WhatsApp',
    secondary: 'Lihat karya kami',
    disciplinesLabel: 'Bidang',
    disciplines: ['Desain UI/UX', 'Identitas brand', 'Website', 'Aplikasi web', 'Aplikasi iOS & Android'],
    caption: 'Tampilan Ombak, Sekar dan Rumah Napas, situs yang didesain dan dibangun Cicak.',
    artAlt: 'Cicak, maskot cicak kuning kami, melambaikan tangan.',
  },
  services: {
    label: 'Layanan',
    title: 'Yang kami kerjakan',
    intro: 'Pakai kami untuk salah satunya, atau untuk seluruh jalur dari brand sampai app store.',
    items: [
      {
        title: 'Desain',
        sub: 'UI/UX dan identitas brand',
        text: 'Kami pelajari siapa penggunanya dan apa yang perlu mereka selesaikan, lalu kami desain setiap layarnya. Untuk bisnis baru, kami juga mendesain identitas visualnya.',
        list: ['Alur pengguna dan wireframe', 'Prototipe yang bisa diklik', 'Logo, warna dan tipografi', 'Design system dan panduan brand'],
      },
      {
        title: 'Website',
        sub: 'Profil perusahaan, landing page, situs booking',
        text: 'Situs yang cepat dibuka di ponsel dengan data seluler dan mudah dibaca mesin pencari. Tim Anda bisa mengganti teks dan foto sendiri.',
        list: ['Responsif, mengutamakan ponsel', 'Versi Inggris dan Indonesia', 'Pengelolaan konten untuk tim Anda', 'WhatsApp, peta, formulir dan analitik'],
      },
      {
        title: 'Aplikasi web',
        sub: 'Sistem bisnis di browser',
        text: 'Alat untuk menjalankan bisnis: sistem booking dan reservasi, portal pelanggan, dashboard dan panel admin, dengan akun terpisah untuk staf Anda.',
        list: ['Login dan peran staf', 'Database dan API', 'Dashboard dan laporan', 'Terhubung ke alat yang sudah Anda pakai'],
      },
      {
        title: 'Aplikasi mobile',
        sub: 'iOS dan Android',
        text: 'Aplikasi untuk pelanggan atau tim Anda, didesain untuk tiap platform dan kami bawa sampai lolos review di App Store dan Google Play.',
        list: ['iPhone dan Android', 'Notifikasi push', 'Bisa offline bila perlu', 'Listing toko dan rilis'],
      },
    ],
    concept: {
      label: 'Layar aplikasi',
      text: 'Back office booking untuk Laras Villas dan aplikasi laporan ombak untuk Ombak.',
      browserTitle: 'Back office Laras',
      dash: {
        nav: ['Kedatangan', 'Vila', 'Tamu', 'Permintaan'],
        heading: 'Kedatangan minggu ini',
        cols: ['Tamu', 'Vila', 'Tanggal', 'Status'],
        rows: [
          ['M. Jensen', 'Villa Sawah', '14–19 Des', 'Jemputan siap'],
          ['A. Putri', 'Villa Tirta', '15–18 Des', 'Terkonfirmasi'],
          ['L. Moreau', 'Villa Bukit', '16–22 Des', 'Perlu dibalas'],
          ['K. Tanaka', 'Villa Kabut', '18–21 Des', 'Terkonfirmasi'],
        ],
        side: 'Permintaan',
        requests: ['Late checkout, Villa Pasir', 'Makan malam chef, Villa Karang'],
      },
      app: {
        place: 'Uluwatu',
        time: 'Hari ini, 05.30',
        size: '4–5 kaki',
        wind: 'Offshore',
        water: 'Air 28°C',
        tide: 'Pasang',
        lesson: 'Kelas Anda',
        lessonText: '07.30 bersama Wayan',
        button: 'Chat pelatih',
      },
    },
  },
  workPage: {
    meta: {
      title: 'Karya — Cicak Studio',
      description: 'Website yang didesain dan dibangun Cicak Studio di Bali: sewa vila, sekolah surf, studio yoga dan kafe.',
    },
    label: 'Karya',
    title: 'Karya kami',
    intro: 'Website yang kami desain dan bangun, dari sketsa pertama sampai rilis. Semuanya berjalan di ponsel apa pun: buka dan coba sendiri.',
  },
  work: {
    label: 'Karya',
    title: 'Karya pilihan',
    intro: 'Empat website yang kami desain dan bangun: sewa villa, sekolah surf, studio yoga dan kafe. Buka salah satunya; semuanya berjalan di ponsel apa pun.',
    tag: 'Website · desain & development',
    open: 'Buka situsnya',
    all: 'Lihat semua karya',
    desktopAlt: 'Tampilan desktop website {name}',
    phoneAlt: 'Tampilan ponsel website {name}',
    items: {
      villa: {
        name: 'Laras Villas',
        kind: 'Sewa vila pribadi',
        text: 'Tampilan tenang dan mewah: latar krem, judul Bodoni miring dan foto besar. Tamu menjelajah vila dari Ubud sampai Uluwatu, melihat apa yang diurus tuan rumah, dan bisa beralih bahasa Inggris–Indonesia.',
      },
      surf: {
        name: 'Ombak',
        kind: 'Sekolah selancar',
        text: 'Tata letak ala majalah selancar dalam krem dan merah dengan judul tulisan tangan. Kelas menurut level, laporan ombak pagi, pelatih kepala, peta empat spot di Bukit dan timeline kursus lima hari.',
      },
      yoga: {
        name: 'Rumah Napas',
        kind: 'Studio yoga',
        text: 'Desain editorial hitam-putih dengan huruf serif besar. Kelas, profil empat guru, langkah demi langkah untuk pemula dan jurnal singkat.',
      },
      cafe: {
        name: 'Sekar',
        kind: 'Kafe brunch',
        text: 'Putih dan biru kobalt dengan lencana gambar tangan. Halaman menunjukkan apakah kafe sedang buka, lalu menu, taman, jam buka dan petunjuk arah.',
      },
    },
  },
  process: {
    label: 'Proses',
    title: 'Jalannya sebuah proyek',
    intro: 'Empat langkah yang sama untuk landing page maupun aplikasi mobile; hanya lamanya yang berbeda.',
    steps: [
      {
        title: 'Ngobrol',
        text: 'Chat WhatsApp atau telepon tentang bisnis Anda, siapa penggunanya dan kapan harus live. Anda menerima lingkup kerja tertulis: apa yang kami bangun dan apa yang tidak.',
      },
      {
        title: 'Desain',
        text: 'Wireframe dulu, lalu desain lengkap sebagai prototipe yang bisa diklik. Anda mencobanya di ponsel sendiri dan kami revisi sampai Anda setuju.',
      },
      {
        title: 'Bangun',
        text: 'Kami membangun yang sudah Anda setujui dan membagikan tautan pratinjau pribadi, jadi Anda bisa mengikuti dan menguji sebelum dibuka untuk umum.',
      },
      {
        title: 'Rilis dan dukungan',
        text: 'Kami menyiapkan domain, hosting dan analitik, atau mengirim aplikasi ke store. Setelah rilis kami memperbaiki masalah dan membantu perubahan.',
      },
    ],
    own: 'Hasilnya milik Anda: domain, kode, file desain dan akun store atas nama Anda.',
    bugs: 'Bug? Kami santap buat sarapan.',
  },
  contact: {
    label: 'Kontak',
    title: 'Ceritakan apa yang ingin Anda bangun.',
    text: 'Kirim pesan singkat: bisnis Anda bergerak di bidang apa, apa yang dibutuhkan (desain, website, aplikasi web atau aplikasi mobile) dan kapan. Boleh dalam Bahasa Indonesia atau Inggris.',
    wa: 'WhatsApp',
    email: 'Email',
    place: 'Cicak Studio · Bali, Indonesia',
    top: 'Kembali ke atas',
  },
};

export const content: Record<Lang, Content> = { en, id };
