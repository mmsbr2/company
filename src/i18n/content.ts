import { site } from '../data/site';

export type Lang = 'en' | 'id';

const en = {
  lang: 'en',
  meta: {
    title: 'Lontar Studio — Websites for Bali businesses',
    description:
      'Lontar Studio designs and builds fast, bilingual websites for villas, cafés, surf schools and studios in Bali. Chat with us on WhatsApp.',
  },
  waMessage: "Hi Lontar Studio, I'd like a website for my business.",
  nav: {
    home: 'Studio',
    offer: 'Offer',
    process: 'Process',
    types: 'Work',
    faq: 'FAQ',
    cta: 'WhatsApp',
    menu: 'Menu',
    close: 'Close',
    switchLabel: 'Bahasa Indonesia',
  },
  hero: {
    blurb: 'We design and build websites for villas, cafés, surf schools and studios across Bali.',
    lines: ['Websites', 'for', 'Bali', 'businesses.'],
    cardText:
      'Fast, bilingual websites for Bali businesses. You own the domain, the code and the content.',
    cardStrong: `From first chat to live site in ${site.days} days.`,
    cardLink: 'See the offer',
    cta: 'Chat on WhatsApp',
    footLeftLabel: 'Based in',
    footLeft: 'Bali',
    footRight: ['Web design', '& development studio'],
  },
  offer: {
    folio: 'The offer',
    folioRight: 'Fixed scope, fixed price',
    title: ['Everything your', 'business needs online.'],
    stats: [
      { value: site.priceFrom.en, label: 'Starting price', note: 'one-page site, both languages' },
      { value: site.days, label: 'Days to launch', note: 'typical, from agreed brief' },
      { value: '100%', label: 'Yours', note: 'domain, code and content' },
      { value: '2', label: 'Languages', note: 'English and Indonesian' },
    ],
    columns: [
      {
        title: 'Design',
        lines: [
          'Made for your business, not a template.',
          'Your photos, colours and voice.',
          'You approve the design before we build.',
        ],
      },
      {
        title: 'Build',
        lines: [
          'Mobile first, light on data.',
          'English and Indonesian versions.',
          'WhatsApp and maps wired in.',
        ],
      },
      {
        title: 'Launch',
        lines: [
          'Domain registered in your name.',
          'Hosting set up and connected.',
          'Google Business Profile linked.',
        ],
      },
      {
        title: 'After',
        lines: [
          'You keep every login.',
          'Small changes by WhatsApp.',
          'No lock-in, ever.',
        ],
      },
    ],
  },
  process: {
    folio: 'Process',
    folioRight: `Chat → live in ${site.days} days`,
    title: ['How', 'we', 'build.'],
    steps: [
      { title: 'Chat', text: 'We talk on WhatsApp, learn your business and send a fixed quote.' },
      { title: 'Design', text: 'We design your homepage first. Nothing is built until you approve it.' },
      { title: 'Build', text: 'Fast, mobile-first pages in English and Indonesian.' },
      { title: 'Launch', text: 'Domain, hosting and Google listing set up. You get the keys.' },
    ],
    day: ['Day 1', '', '', `Day ${site.days}`],
    mock: {
      chatIn: 'Hi! I run a villa in Ubud and need a website.',
      chatOut: `Fixed quote: from ${site.priceFrom.en}, live in ${site.days} days.`,
      approved: 'Approved',
      phone: ['Wake up in the rice fields.', 'Bangun di tengah sawah.'],
      domain: 'yourvilla.com',
      live: 'Live',
      listing: 'On Google Maps',
    },
  },
  types: {
    folio: 'What we build',
    folioRight: 'Ask about yours',
    title: ['What we', 'build.'],
    tag: 'Site type',
    open: 'Open sample site',
    items: [
      {
        photo: 'villa',
        alt: 'A private plunge pool beside a tropical villa in Ubud',
        name: 'Villas & stays',
        sub: 'Hospitality',
        goal: 'Direct enquiries',
        text: 'Rooms, photos, rates and availability requests that go straight to you, not a booking platform.',
      },
      {
        photo: 'cafe',
        alt: 'Wooden tables inside a rustic café in Bali',
        name: 'Cafés & restaurants',
        sub: 'Food & drink',
        goal: 'Menus & tables',
        text: 'A menu people can read on a phone, opening hours, location and table reservations by WhatsApp.',
      },
      {
        photo: 'surf',
        alt: 'A surfer riding a wave at Uluwatu',
        name: 'Surf & dive',
        sub: 'Activities',
        goal: 'Lessons booked',
        text: 'Lessons, packages, schedules and what to bring, so guests arrive ready.',
      },
      {
        photo: 'yoga',
        alt: 'Sesi yoga pagi di dek kayu di atas hutan Ubud',
        name: 'Yoga & wellness',
        sub: 'Studios & retreats',
        goal: 'Classes filled',
        text: 'Class timetables, teachers, retreat pages and a clear way to sign up.',
      },
    ],
  },
  faq: {
    folio: 'FAQ',
    folioRight: 'Still unsure? Just ask',
    title: ['Questions,', 'answered.'],
    items: [
      {
        q: 'Do I own the website?',
        a: 'Yes. The domain is registered in your name, and you keep the code, the content and every login. You can move to another developer whenever you like.',
      },
      {
        q: 'Can my site be in English and Indonesian?',
        a: 'Yes. Both languages are part of the standard build, so you can serve international guests and local customers from one site.',
      },
      {
        q: 'Who handles domain and hosting?',
        a: 'We do the setup for you: register the domain, connect hosting and point everything at your new site. You keep the accounts.',
      },
      {
        q: 'What do you need from me?',
        a: 'Your logo if you have one, some photos and a few sentences about your business. We help with the rest of the words.',
      },
      {
        q: 'How long does it take?',
        a: `Usually about ${site.days} days from an agreed brief to a live site. The biggest factor is how quickly we get your photos and feedback.`,
      },
    ],
  },
  contact: {
    folio: 'Contact',
    title: ['Ready to', 'go live?'],
    text: 'Tell us about your business on WhatsApp. We reply with a few questions, a fixed price and a timeline.',
    cta: 'Chat on WhatsApp',
    chips: [site.whatsappDisplay, site.email, site.serviceArea],
    columns: [
      {
        title: 'Send us',
        lines: [
          'Your business name.',
          'Your Instagram or current site.',
          'What visitors should do on it.',
        ],
      },
      {
        title: 'Then',
        lines: [
          'We reply with questions.',
          'You get a fixed quote.',
          'We design your homepage first.',
        ],
      },
    ],
  },
  footer: {
    tagline: 'Web studio',
    place: 'Bali, Indonesia',
    rights: 'All rights reserved.',
  },
};

export type Content = typeof en;

const id: Content = {
  lang: 'id',
  meta: {
    title: 'Lontar Studio — Website untuk bisnis di Bali',
    description:
      'Lontar Studio merancang dan membangun website cepat dua bahasa untuk villa, kafe, sekolah surfing dan studio di Bali. Chat lewat WhatsApp.',
  },
  waMessage: 'Halo Lontar Studio, saya ingin membuat website untuk bisnis saya.',
  nav: {
    home: 'Studio',
    offer: 'Layanan',
    process: 'Proses',
    types: 'Karya',
    faq: 'FAQ',
    cta: 'WhatsApp',
    menu: 'Menu',
    close: 'Tutup',
    switchLabel: 'English',
  },
  hero: {
    blurb: 'Kami merancang dan membangun website untuk villa, kafe, sekolah surfing dan studio di seluruh Bali.',
    lines: ['Website', 'untuk', 'bisnis', 'di Bali.'],
    cardText:
      'Website cepat dua bahasa untuk bisnis di Bali. Domain, kode dan konten sepenuhnya milik Anda.',
    cardStrong: `Dari chat pertama sampai online dalam ${site.days} hari.`,
    cardLink: 'Lihat layanan',
    cta: 'Chat di WhatsApp',
    footLeftLabel: 'Berbasis di',
    footLeft: 'Bali',
    footRight: ['Studio desain', '& pengembangan web'],
  },
  offer: {
    folio: 'Layanan',
    folioRight: 'Lingkup jelas, harga pasti',
    title: ['Semua yang bisnis', 'Anda butuhkan online.'],
    stats: [
      { value: site.priceFrom.id, label: 'Harga mulai', note: 'website satu halaman, dua bahasa' },
      { value: site.days, label: 'Hari sampai online', note: 'rata-rata, sejak brief disepakati' },
      { value: '100%', label: 'Milik Anda', note: 'domain, kode dan konten' },
      { value: '2', label: 'Bahasa', note: 'Inggris dan Indonesia' },
    ],
    columns: [
      {
        title: 'Desain',
        lines: [
          'Dibuat untuk bisnis Anda, bukan template.',
          'Foto, warna dan gaya bahasa Anda.',
          'Anda setujui desainnya sebelum dibangun.',
        ],
      },
      {
        title: 'Bangun',
        lines: [
          'Utamakan HP, hemat kuota.',
          'Versi Inggris dan Indonesia.',
          'WhatsApp dan peta terpasang.',
        ],
      },
      {
        title: 'Online',
        lines: [
          'Domain atas nama Anda.',
          'Hosting disiapkan dan tersambung.',
          'Google Business Profile ditautkan.',
        ],
      },
      {
        title: 'Setelahnya',
        lines: [
          'Semua akses tetap di tangan Anda.',
          'Perubahan kecil lewat WhatsApp.',
          'Tidak ada ikatan.',
        ],
      },
    ],
  },
  process: {
    folio: 'Proses',
    folioRight: `Chat → online dalam ${site.days} hari`,
    title: ['Cara', 'kami', 'bekerja.'],
    steps: [
      { title: 'Chat', text: 'Kita ngobrol di WhatsApp, kami pelajari bisnis Anda lalu kirim penawaran harga pasti.' },
      { title: 'Desain', text: 'Kami desain halaman utama dulu. Tidak ada yang dibangun sebelum Anda setuju.' },
      { title: 'Bangun', text: 'Halaman cepat, utamakan HP, dalam bahasa Inggris dan Indonesia.' },
      { title: 'Online', text: 'Domain, hosting dan Google listing disiapkan. Kuncinya Anda pegang.' },
    ],
    day: ['Hari 1', '', '', `Hari ${site.days}`],
    mock: {
      chatIn: 'Halo! Saya punya villa di Ubud, butuh website.',
      chatOut: `Harga pasti: mulai ${site.priceFrom.id}, online dalam ${site.days} hari.`,
      approved: 'Disetujui',
      phone: ['Wake up in the rice fields.', 'Bangun di tengah sawah.'],
      domain: 'villaanda.com',
      live: 'Online',
      listing: 'Ada di Google Maps',
    },
  },
  types: {
    folio: 'Yang kami bangun',
    folioRight: 'Tanyakan bisnis Anda',
    title: ['Yang kami', 'bangun.'],
    tag: 'Jenis situs',
    open: 'Buka contoh website',
    items: [
      {
        photo: 'villa',
        alt: 'Kolam renang pribadi di samping villa tropis di Ubud',
        name: 'Villa & penginapan',
        sub: 'Hospitality',
        goal: 'Pesan langsung',
        text: 'Kamar, foto, tarif dan permintaan ketersediaan yang langsung masuk ke Anda, bukan ke platform booking.',
      },
      {
        photo: 'cafe',
        alt: 'Meja kayu di dalam kafe rustic di Bali',
        name: 'Kafe & restoran',
        sub: 'Makanan & minuman',
        goal: 'Menu & reservasi',
        text: 'Menu yang enak dibaca di HP, jam buka, lokasi dan reservasi meja lewat WhatsApp.',
      },
      {
        photo: 'surf',
        alt: 'Peselancar menunggangi ombak di Uluwatu',
        name: 'Surfing & diving',
        sub: 'Aktivitas',
        goal: 'Kelas terisi',
        text: 'Kelas, paket, jadwal dan apa yang perlu dibawa, supaya tamu datang siap.',
      },
      {
        photo: 'yoga',
        alt: 'Sesi yoga pagi di dek kayu di atas hutan Ubud',
        name: 'Yoga & wellness',
        sub: 'Studio & retreat',
        goal: 'Peserta bertambah',
        text: 'Jadwal kelas, pengajar, halaman retreat dan cara daftar yang jelas.',
      },
    ],
  },
  faq: {
    folio: 'FAQ',
    folioRight: 'Masih ragu? Tanya saja',
    title: ['Pertanyaan,', 'terjawab.'],
    items: [
      {
        q: 'Apakah website-nya milik saya?',
        a: 'Ya. Domain terdaftar atas nama Anda, dan kode, konten serta semua akses tetap Anda pegang. Anda bebas pindah ke developer lain kapan saja.',
      },
      {
        q: 'Bisa dua bahasa, Inggris dan Indonesia?',
        a: 'Bisa. Dua bahasa sudah termasuk standar, jadi satu website melayani tamu mancanegara dan pelanggan lokal.',
      },
      {
        q: 'Siapa yang mengurus domain dan hosting?',
        a: 'Kami yang menyiapkan: daftar domain, sambungkan hosting dan arahkan semuanya ke website baru Anda. Akunnya tetap milik Anda.',
      },
      {
        q: 'Apa yang perlu saya siapkan?',
        a: 'Logo kalau ada, beberapa foto dan sedikit cerita tentang bisnis Anda. Sisanya kami bantu tulis.',
      },
      {
        q: 'Berapa lama pengerjaannya?',
        a: `Biasanya sekitar ${site.days} hari sejak brief disepakati sampai website online. Paling berpengaruh adalah seberapa cepat foto dan masukan dari Anda masuk.`,
      },
    ],
  },
  contact: {
    folio: 'Kontak',
    title: ['Siap', 'online?'],
    text: 'Ceritakan bisnis Anda lewat WhatsApp. Kami balas dengan beberapa pertanyaan, harga pasti dan jadwal.',
    cta: 'Chat di WhatsApp',
    chips: [site.whatsappDisplay, site.email, site.serviceArea],
    columns: [
      {
        title: 'Kirimkan',
        lines: [
          'Nama bisnis Anda.',
          'Instagram atau website sekarang.',
          'Apa yang harus dilakukan pengunjung.',
        ],
      },
      {
        title: 'Lalu',
        lines: [
          'Kami balas dengan pertanyaan.',
          'Anda terima penawaran harga pasti.',
          'Kami desain halaman utama dulu.',
        ],
      },
    ],
  },
  footer: {
    tagline: 'Studio web',
    place: 'Bali, Indonesia',
    rights: 'Hak cipta dilindungi.',
  },
};

export const content: Record<Lang, Content> = { en, id };
