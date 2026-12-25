import type { Lang, Sample } from './content';

/** The studio's service pages, in the same order as `services.items` in content.ts. */
export const serviceKeys = ['design', 'website', 'webapp', 'mobile'] as const;
export type ServiceKey = (typeof serviceKeys)[number];

interface Item {
  title: string;
  text: string;
}

export interface ServicePage {
  meta: { title: string; description: string };
  title: string;
  intro: string;
  waMessage: string;
  gets: Item[];
  fits: string[];
  faq: Item[];
}

/** Sample sites shown on a service page. Only services the samples really demonstrate have any. */
export const serviceSamples: Partial<Record<ServiceKey, Sample[]>> = {
  design: ['yoga', 'kopi'],
  website: ['villa', 'cafe'],
};

export const servicesUi: Record<
  Lang,
  { more: string; gets: string; fits: string; samples: string; process: string; faq: string; others: string }
> = {
  en: {
    more: 'More about this service',
    gets: 'What you get',
    fits: 'A good fit if',
    samples: 'From our work',
    process: 'How it runs',
    faq: 'Questions',
    others: 'Other services',
  },
  id: {
    more: 'Selengkapnya',
    gets: 'Yang Anda dapat',
    fits: 'Cocok kalau',
    samples: 'Contoh karya',
    process: 'Prosesnya',
    faq: 'Pertanyaan',
    others: 'Layanan lain',
  },
};

export const servicePages: Record<Lang, Record<ServiceKey, ServicePage>> = {
  en: {
    design: {
      meta: {
        title: 'UI/UX and brand identity design · MBC Studio',
        description:
          'UI/UX design for websites and apps, plus logo, colour and typography. You try a clickable prototype on your phone before anything is built.',
      },
      title: 'UI/UX and brand design',
      intro: 'We plan every screen around what your customers came to do, then you try it on your phone before anyone writes code.',
      waMessage: "Hi MBC Studio, I'd like to talk about UI/UX or brand design.",
      gets: [
        { title: 'User flows and wireframes', text: 'The steps from opening the page to booking, buying or asking, drawn out before the visuals.' },
        { title: 'Clickable prototype', text: 'Real screens you can tap through on your own phone and show to your team.' },
        { title: 'Logo, colour and typography', text: 'A brand for a new business, or a tidier version of the one you have.' },
        { title: 'Design system and brand guide', text: 'The rules and parts in one place, so later pages still look like yours.' },
      ],
      fits: [
        'You are starting a business and need a brand and a website that match.',
        'People open your site or app but get lost before they finish.',
        'You have developers and need clear designs for them to build from.',
      ],
      faq: [
        { title: 'Can I order only the design?', text: 'Yes. You receive the design files, and any developer can build from them.' },
        { title: 'What if I do not like the first version?', text: 'We revise the prototype until you approve it. Building starts only after that.' },
        { title: 'What does it cost?', text: 'It depends on how many screens you need and whether a brand is included. Send us a message and you get a written scope before work starts.' },
      ],
    },
    website: {
      meta: {
        title: 'Website design and development · MBC Studio',
        description:
          'Company sites, landing pages and booking sites, designed and built by MBC Studio. Fast on phones, in English and Indonesian, and yours to edit.',
      },
      title: 'Website design and development',
      intro: 'Company sites, landing pages and booking sites that load fast on a phone and lead visitors to contact you.',
      waMessage: "Hi MBC Studio, I'd like to talk about a website.",
      gets: [
        { title: 'Designed for phones first', text: 'Easy to read and tap on a small screen, and just as good on a laptop.' },
        { title: 'English and Indonesian', text: 'Two full versions of the site, each written for the people who read it.' },
        { title: 'Text and photos you can edit', text: 'Your team changes the content without calling a developer.' },
        { title: 'WhatsApp, maps, forms and analytics', text: 'Visitors reach you in one tap, and you see which pages they read.' },
      ],
      fits: [
        'Your business only has social media and customers ask for a website.',
        'Your current site is slow, dated or hard to read on a phone.',
        'You need a page for one product, event or campaign.',
      ],
      faq: [
        { title: 'Who owns the website?', text: 'You do: the domain, the code, the design files and the content.' },
        { title: 'Will it show up on Google?', text: 'We build pages that search engines can read and submit the site to them. Nobody can honestly promise a position in the results.' },
        { title: 'What does it cost?', text: 'It depends on the number of pages and features. Send us a message and you get a written scope before work starts.' },
      ],
    },
    webapp: {
      meta: {
        title: 'Web app development · MBC Studio',
        description:
          'Booking systems, customer portals, dashboards and admin panels with staff logins, designed and built by MBC Studio around the way you work.',
      },
      title: 'Web app development',
      intro: 'Booking systems, customer portals and dashboards that replace the spreadsheet and the group chat.',
      waMessage: "Hi MBC Studio, I'd like to talk about a web app.",
      gets: [
        { title: 'Logins and staff roles', text: 'Each person sees and changes only what their job needs.' },
        { title: 'Database and API', text: 'One place for your data, ready for a mobile app later if you want one.' },
        { title: 'Dashboards and reports', text: 'The numbers you check every day, on one screen.' },
        { title: 'Connections to your tools', text: 'We link the app to the tools you already use, where they allow it.' },
      ],
      fits: [
        'Bookings, stock or orders live in spreadsheets that people overwrite.',
        'Staff type the same data into more than one place.',
        'Off-the-shelf software does not match how you work.',
      ],
      faq: [
        { title: 'Do we need to install anything?', text: 'No. It runs in the browser, on a computer or a phone.' },
        { title: 'Can we start small?', text: 'Yes. We can build the part that costs you the most time first, then add to it.' },
        { title: 'What does it cost?', text: 'It depends on the features and the tools it connects to. Send us a message and you get a written scope before work starts.' },
      ],
    },
    mobile: {
      meta: {
        title: 'iOS and Android app development · MBC Studio',
        description:
          'Mobile apps for your customers or staff, designed and built by MBC Studio and taken through App Store and Google Play review.',
      },
      title: 'iOS and Android app development',
      intro: 'Apps for your customers or your staff, from the first sketch to the App Store and Google Play.',
      waMessage: "Hi MBC Studio, I'd like to talk about a mobile app.",
      gets: [
        { title: 'iPhone and Android', text: 'The same app for both, so nobody is left out.' },
        { title: 'Push notifications', text: 'Reminders and updates that reach people when the app is closed.' },
        { title: 'Offline use where it matters', text: 'Key screens keep working when the signal drops.' },
        { title: 'Store listing and release', text: 'We prepare the listing and handle the review process with you.' },
      ],
      fits: [
        'Your customers come back often, and an app saves them time.',
        'Your staff work in the field and need the phone camera, location or offline use.',
        'You have an app idea and want a prototype to test before building.',
      ],
      faq: [
        { title: 'Do I need an app or a website?', text: 'If people visit once in a while, a website is usually enough. Tell us how they would use it and we will say which one fits.' },
        { title: 'Whose store account is used?', text: 'Yours. The App Store and Google Play accounts stay in your name. Apple and Google charge their own account fees.' },
        { title: 'What does it cost?', text: 'It depends on the features and whether it needs a server behind it. Send us a message and you get a written scope before work starts.' },
      ],
    },
  },
  id: {
    design: {
      meta: {
        title: 'Jasa Desain UI/UX dan Identitas Brand · MBC Studio',
        description:
          'Jasa desain UI/UX untuk website dan aplikasi, plus logo, warna dan tipografi. Coba prototipenya di ponsel Anda sebelum dibangun.',
      },
      title: 'Jasa desain UI/UX dan brand',
      intro: 'Setiap layar kami rancang dari kebutuhan pelanggan Anda. Anda coba dulu di ponsel, baru kodenya ditulis.',
      waMessage: 'Halo MBC Studio, saya ingin tanya soal desain UI/UX atau brand.',
      gets: [
        { title: 'Alur pengguna dan wireframe', text: 'Langkah dari membuka halaman sampai booking, membeli atau bertanya, digambar sebelum masuk ke visual.' },
        { title: 'Prototipe yang bisa diklik', text: 'Layar sungguhan yang bisa Anda coba di ponsel sendiri dan tunjukkan ke tim.' },
        { title: 'Logo, warna dan tipografi', text: 'Brand untuk bisnis baru, atau versi yang lebih rapi dari brand yang sudah ada.' },
        { title: 'Design system dan panduan brand', text: 'Aturan dan komponennya terkumpul, jadi halaman berikutnya tetap seragam.' },
      ],
      fits: [
        'Anda baru memulai bisnis dan butuh brand serta website yang serasi.',
        'Orang membuka situs atau aplikasi Anda, tapi bingung sebelum selesai.',
        'Anda sudah punya developer dan butuh desain yang jelas untuk dibangun.',
      ],
      faq: [
        { title: 'Bisa pesan desainnya saja?', text: 'Bisa. File desainnya Anda terima, dan developer mana pun bisa membangunnya.' },
        { title: 'Kalau versi pertama kurang cocok?', text: 'Prototipenya kami revisi sampai Anda setuju. Pembangunan baru mulai setelah itu.' },
        { title: 'Berapa biayanya?', text: 'Tergantung jumlah layar dan apakah brand ikut didesain. Kirim pesan ke kami, Anda dapat lingkup kerja tertulis sebelum mulai.' },
      ],
    },
    website: {
      meta: {
        title: 'Jasa Pembuatan Website · MBC Studio',
        description:
          'Jasa pembuatan website profil perusahaan, landing page dan situs booking. Cepat di ponsel, dua bahasa, dan isinya bisa Anda ganti sendiri.',
      },
      title: 'Jasa pembuatan website',
      intro: 'Website profil perusahaan, landing page dan situs booking yang cepat dibuka di ponsel dan mengajak pengunjung menghubungi Anda.',
      waMessage: 'Halo MBC Studio, saya ingin tanya soal pembuatan website.',
      gets: [
        { title: 'Dirancang untuk ponsel dulu', text: 'Mudah dibaca dan ditekan di layar kecil, dan sama nyamannya di laptop.' },
        { title: 'Bahasa Indonesia dan Inggris', text: 'Dua versi situs yang lengkap, masing-masing ditulis untuk pembacanya.' },
        { title: 'Teks dan foto bisa Anda ganti', text: 'Tim Anda mengubah isinya tanpa harus memanggil developer.' },
        { title: 'WhatsApp, peta, formulir dan analitik', text: 'Pengunjung menghubungi Anda dengan sekali tekan, dan Anda tahu halaman mana yang dibaca.' },
      ],
      fits: [
        'Bisnis Anda baru punya media sosial dan pelanggan mulai menanyakan website.',
        'Situs yang sekarang lambat, ketinggalan zaman atau susah dibaca di ponsel.',
        'Anda butuh satu halaman untuk produk, acara atau promosi.',
      ],
      faq: [
        { title: 'Website-nya milik siapa?', text: 'Milik Anda: domain, kode, file desain dan isinya.' },
        { title: 'Apakah akan muncul di Google?', text: 'Halamannya kami bangun supaya bisa dibaca mesin pencari, lalu situsnya kami daftarkan. Soal peringkat, tidak ada yang bisa menjanjikan dengan jujur.' },
        { title: 'Berapa biayanya?', text: 'Tergantung jumlah halaman dan fiturnya. Kirim pesan ke kami, Anda dapat lingkup kerja tertulis sebelum mulai.' },
      ],
    },
    webapp: {
      meta: {
        title: 'Jasa Pembuatan Aplikasi Web · MBC Studio',
        description:
          'Jasa pembuatan aplikasi web: sistem booking, portal pelanggan, dashboard dan panel admin dengan login staf, sesuai cara kerja bisnis Anda.',
      },
      title: 'Jasa pembuatan aplikasi web',
      intro: 'Sistem booking, portal pelanggan dan dashboard untuk menggantikan spreadsheet dan grup chat.',
      waMessage: 'Halo MBC Studio, saya ingin tanya soal pembuatan aplikasi web.',
      gets: [
        { title: 'Login dan peran staf', text: 'Setiap orang hanya melihat dan mengubah yang perlu untuk pekerjaannya.' },
        { title: 'Database dan API', text: 'Data Anda di satu tempat, siap disambung ke aplikasi mobile kalau nanti perlu.' },
        { title: 'Dashboard dan laporan', text: 'Angka yang Anda cek setiap hari, dalam satu layar.' },
        { title: 'Terhubung ke alat Anda', text: 'Kami sambungkan ke alat yang sudah Anda pakai, selama alat itu mengizinkan.' },
      ],
      fits: [
        'Booking, stok atau pesanan masih di spreadsheet yang sering tertimpa.',
        'Staf mengetik data yang sama di lebih dari satu tempat.',
        'Software yang dijual di pasaran tidak cocok dengan cara kerja Anda.',
      ],
      faq: [
        { title: 'Perlu instal sesuatu?', text: 'Tidak. Aplikasinya berjalan di browser, di komputer maupun ponsel.' },
        { title: 'Bisa mulai dari yang kecil?', text: 'Bisa. Bagian yang paling menyita waktu Anda kami bangun dulu, sisanya menyusul.' },
        { title: 'Berapa biayanya?', text: 'Tergantung fitur dan alat yang disambungkan. Kirim pesan ke kami, Anda dapat lingkup kerja tertulis sebelum mulai.' },
      ],
    },
    mobile: {
      meta: {
        title: 'Jasa Pembuatan Aplikasi Android dan iOS · MBC Studio',
        description:
          'Jasa pembuatan aplikasi Android dan iOS untuk pelanggan atau staf Anda, dari desain sampai lolos review App Store dan Google Play.',
      },
      title: 'Jasa pembuatan aplikasi Android dan iOS',
      intro: 'Aplikasi untuk pelanggan atau staf Anda, dari sketsa pertama sampai tayang di App Store dan Google Play.',
      waMessage: 'Halo MBC Studio, saya ingin tanya soal pembuatan aplikasi mobile.',
      gets: [
        { title: 'iPhone dan Android', text: 'Aplikasi yang sama untuk keduanya, jadi semua orang bisa memakainya.' },
        { title: 'Notifikasi push', text: 'Pengingat dan kabar baru tetap sampai saat aplikasinya ditutup.' },
        { title: 'Bisa offline bila perlu', text: 'Layar yang penting tetap jalan saat sinyal hilang.' },
        { title: 'Listing toko dan rilis', text: 'Kami siapkan listing-nya dan urus proses review bersama Anda.' },
      ],
      fits: [
        'Pelanggan Anda sering kembali, dan aplikasi menghemat waktu mereka.',
        'Staf Anda bekerja di lapangan dan butuh kamera, lokasi atau mode offline.',
        'Anda punya ide aplikasi dan ingin mencoba prototipenya dulu.',
      ],
      faq: [
        { title: 'Saya butuh aplikasi atau website?', text: 'Kalau orang hanya berkunjung sesekali, website biasanya cukup. Ceritakan cara pakainya, nanti kami bilang mana yang pas.' },
        { title: 'Akun store-nya atas nama siapa?', text: 'Atas nama Anda. Akun App Store dan Google Play tetap milik Anda. Apple dan Google menarik biaya akunnya sendiri.' },
        { title: 'Berapa biayanya?', text: 'Tergantung fitur dan apakah perlu server di belakangnya. Kirim pesan ke kami, Anda dapat lingkup kerja tertulis sebelum mulai.' },
      ],
    },
  },
};
