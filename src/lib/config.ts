import type { Locale } from "./locale";

import type { EducationItem, ExperienceItem, Project } from "./types";

const HIPMI_DIRECTORY_URL = "https://ebooknetworth.com/";

export const PROFILE = {
  name: "Rahmad Maulidi Amri",
  alternateName: "Rahmad Amri",
  location: "Jakarta, Indonesia",
  email: "rahmadamri3@gmail.com",
  phone: "+628195696302",
  github: "https://github.com/RahmadAmri",
  linkedin: "https://www.linkedin.com/in/rahmad-amri",
};

export function getProfile(locale: Locale) {
  return {
    ...PROFILE,
    role: { en: "Full-Stack Developer", id: "Pengembang Full-Stack" }[locale],
    summary: {
      en: "I’m a full-stack JavaScript developer based in Jakarta, Indonesia, with 1+ year of experience building web applications with React, Next.js, Node.js, and PostgreSQL.",
      id: "Saya pengembang JavaScript full-stack di Jakarta, Indonesia. Saya memiliki pengalaman lebih dari satu tahun membangun aplikasi web dengan React, Next.js, Node.js, dan PostgreSQL.",
    }[locale],
  };
}

export function getProjects(locale: Locale): Project[] {
  return [
    {
      id: "padeltix",
      title: "Padeltix",
      category: "Full-stack",
      ...{
        en: {
          period: "Jul 2026 – Oct 2026",
          description:
            "A padel tournament platform for players and organizers, from team registration to the final score.",
          highlights: [
            "Built responsive player and organizer dashboards with Next.js, TypeScript, and Tailwind CSS, backed by Node.js and Express REST APIs.",
            "Implemented team registration, partner invitations, and eligibility checks with PostgreSQL and Sequelize. Transactions enforce tournament capacity.",
            "Developed round-robin and knockout brackets, group standings, qualifier progression, court scheduling, and match score tracking.",
            "Protected APIs with JWT, role-based access, and tournament ownership checks. Integrated Tripay for QRIS, e-wallets, and virtual accounts, with signed callback validation, payment-status reconciliation, and support for manual transfers.",
          ],
        },
        id: {
          period: "Jul 2026 – Okt 2026",
          description:
            "Platform turnamen padel untuk pemain dan penyelenggara, mulai dari pendaftaran tim hingga pencatatan skor akhir.",
          highlights: [
            "Saya membangun dasbor responsif untuk pemain dan penyelenggara dengan Next.js, TypeScript, dan Tailwind CSS, serta REST API berbasis Node.js dan Express.",
            "Saya membuat fitur pendaftaran tim, undangan untuk pasangan bermain, dan pemeriksaan kelayakan dengan PostgreSQL dan Sequelize. Transaksi basis data menjaga agar jumlah peserta tidak melebihi kuota turnamen.",
            "Saya mengembangkan bagan pertandingan untuk sistem setengah kompetisi dan gugur, klasemen grup, penentuan tim yang lolos, penjadwalan lapangan, dan pencatatan skor.",
            "Saya melindungi API dengan JWT, hak akses berbasis peran, dan pemeriksaan kepemilikan turnamen. Integrasi Tripay mendukung QRIS, dompet digital, dan virtual account, dengan verifikasi tanda tangan callback dan rekonsiliasi status pembayaran. Transfer manual juga tersedia.",
          ],
        },
      }[locale],
      links: [
        {
          label: { en: "Visit website", id: "Kunjungi situs" }[locale],
          url: "https://padeltix.id/",
        },
      ],
      image: "padeltix-thumbnail.png",
      tags: ["Next.js", "PostgreSQL", "Express", "Tripay"],
    },
    {
      id: "hebronstar",
      title: "Hebronstar",
      category: "Frontend",
      ...{
        en: {
          period: "Jan 2026 – Present",
          credit: "Frontend Developer · Client project via FaoTech",
          description:
            "A six-language corporate website and editorial dashboard for a strategy consulting company.",
          highlights: [
            "Built responsive React, TypeScript, and Tailwind CSS pages and an admin dashboard with six-language support using i18next and localized routing.",
            "Developed multilingual industry and service page editing, article and webinar workflows, rich-text editing, image and PDF uploads, job vacancy management, and applicant status updates.",
            "Integrated REST APIs with Axios and TanStack Query for caching, filtering, pagination, and data updates. Added token-based admin login and role-based route access.",
          ],
        },
        id: {
          period: "Jan 2026 – Sekarang",
          credit: "Pengembang Frontend · Proyek klien melalui FaoTech",
          description:
            "Situs perusahaan dan dasbor editorial dalam enam bahasa untuk perusahaan konsultan strategi.",
          highlights: [
            "Saya membangun halaman responsif dan dasbor admin dengan React, TypeScript, dan Tailwind CSS. i18next dan rute per bahasa mendukung enam versi bahasa.",
            "Saya mengembangkan fitur penyuntingan konten multibahasa untuk halaman industri dan layanan, pengelolaan artikel dan webinar, editor teks berformat, unggahan gambar dan PDF, serta pengelolaan lowongan dan status pelamar.",
            "Saya mengintegrasikan REST API melalui Axios dan TanStack Query untuk menyimpan data dalam cache, memfilter, membagi hasil per halaman, dan memperbarui data. Akses admin menggunakan token dan dibatasi sesuai peran.",
          ],
        },
      }[locale],
      links: [
        {
          label: { en: "Visit website", id: "Kunjungi situs" }[locale],
          url: "https://hebronstar.com/",
        },
      ],
      image: "hebronstar-thumbnail.png",
      tags: ["React", "TypeScript", "i18next", "TanStack Query"],
    },
    {
      id: "latako",
      title: "Latako",
      category: "Frontend",
      ...{
        en: {
          period: "2025",
          description:
            "An Indonesian-language website for PT Laa Tansa Konsulindo, a South Jakarta firm specializing in domestic content (TKDN) and management consulting.",
          highlights: [
            "Visitors can expand the service lists to explore TKDN assessments, monitoring, and verification, alongside business audits, market research, and contract management.",
            "The project history pairs each client with the year and type of engagement, including TKDN consulting for Hevilift Aviation Indonesia and monitoring for Integrated Petroleum Services.",
            "Prospective clients can find the firm’s email, start a WhatsApp conversation, or open a map to its South Jakarta office.",
            "My related work for Latako included the HIPMI Jakarta Selatan member directory, where I built a six-step registration form and a searchable public flipbook.",
          ],
        },
        id: {
          period: "2025",
          description:
            "Situs berbahasa Indonesia untuk PT Laa Tansa Konsulindo, perusahaan di Jakarta Selatan yang menyediakan jasa konsultansi Tingkat Komponen Dalam Negeri (TKDN) dan manajemen.",
          highlights: [
            "Pengunjung dapat membuka daftar layanan untuk melihat asesmen, pemantauan, dan verifikasi TKDN, serta layanan audit bisnis, riset pasar, dan manajemen kontrak.",
            "Riwayat proyek mencantumkan klien, tahun, dan jenis pekerjaan, termasuk konsultansi TKDN untuk Hevilift Aviation Indonesia serta pemantauan untuk Integrated Petroleum Services.",
            "Calon klien dapat menghubungi perusahaan melalui email atau WhatsApp, serta membuka peta menuju kantor di Jakarta Selatan.",
            "Untuk Latako, saya juga mengembangkan direktori anggota HIPMI Jakarta Selatan, termasuk formulir pendaftaran enam tahap dan buku digital yang dapat ditelusuri oleh publik.",
          ],
        },
      }[locale],
      links: [
        {
          label: { en: "Visit Latako", id: "Kunjungi Latako" }[locale],
          url: "https://latako.id/",
        },
        {
          label: {
            en: "HIPMI member directory",
            id: "Direktori anggota HIPMI",
          }[locale],
          url: HIPMI_DIRECTORY_URL,
        },
      ],
      image: "latako-thumbail.png",
      tags: ["Next.js", "Tailwind CSS"],
    },
    {
      id: "faotour",
      title: "FaoTour",
      category: "Full-stack",
      ...{
        en: {
          period: "Oct 2025",
          description:
            "Trip and passport management with AI-powered data extraction and cloud storage.",
          highlights: [
            "Integrated the Gemini API for passport OCR to extract structured data from passport images.",
            "Used sharp for image compression and AWS S3 for storage, with MD5 caching. Developed Excel and CSV exports with automated ZIP archives.",
            "Built mobile-first Next.js and TypeScript interfaces backed by PostgreSQL. Secured user access with JWT authentication and bcrypt password hashing.",
          ],
        },
        id: {
          period: "Okt 2025",
          description:
            "Aplikasi pengelolaan perjalanan dan paspor dengan ekstraksi data berbantuan AI dan penyimpanan di cloud.",
          highlights: [
            "Saya mengintegrasikan Gemini API untuk membaca teks pada foto paspor dan mengekstrak data terstruktur secara otomatis.",
            "Saya menggunakan sharp untuk mengompresi gambar, AWS S3 untuk penyimpanan, dan MD5 untuk pengelolaan cache. Saya juga membuat fitur ekspor Excel dan CSV yang otomatis dikemas dalam arsip ZIP.",
            "Saya membangun antarmuka Next.js dan TypeScript yang diutamakan untuk ponsel dengan PostgreSQL sebagai basis data. Akses pengguna dilindungi dengan autentikasi JWT dan hashing kata sandi menggunakan bcrypt.",
          ],
        },
      }[locale],
      links: [
        {
          label: { en: "View project file", id: "Lihat berkas proyek" }[locale],
          url: "https://drive.google.com/file/d/1fLCfhT3Nmffa3fHdtSXhamUakj0a5I7z/view?usp=drive_link",
        },
      ],
      tags: ["Next.js", "Gemini API", "AWS S3", "PostgreSQL"],
    },
    {
      id: "reddit",
      title: "Reddit",
      category: "Mobile",
      ...{
        en: {
          period: "Jun 2025",
          description:
            "A mobile social app for sharing posts, commenting, liking, and following other users.",
          highlights: [
            "Built a React Native and Expo social app with posts, comments, likes, and user following.",
            "Implemented GraphQL APIs, JWT sessions, MongoDB storage, and Redis caching, with Apollo Client integration.",
          ],
        },
        id: {
          period: "Jun 2025",
          description:
            "Aplikasi sosial untuk ponsel yang memungkinkan pengguna berbagi unggahan, berkomentar, memberi suka, dan mengikuti pengguna lain.",
          highlights: [
            "Saya membangun aplikasi dengan React Native dan Expo untuk mendukung unggahan, komentar, tanda suka, dan fitur mengikuti pengguna.",
            "Saya mengimplementasikan API GraphQL, sesi JWT, penyimpanan MongoDB, dan cache Redis yang terhubung ke aplikasi melalui Apollo Client.",
          ],
        },
      }[locale],
      links: [
        {
          label: { en: "View project file", id: "Lihat berkas proyek" }[locale],
          url: "https://drive.google.com/file/d/1s6t_5jH03bBPX0STOAG9FIwL8M3BrtTI/view?usp=drive_link",
        },
        {
          label: { en: "Source code", id: "Kode sumber" }[locale],
          url: "https://github.com/RahmadAmri/Reddit",
        },
      ],
      image: "Reddit.png",
      tags: ["React Native", "GraphQL", "MongoDB", "Redis"],
    },
    {
      id: "foxquiz",
      title: "FoxQuiz",
      category: "Full-stack",
      ...{
        en: {
          period: "May 2025",
          description:
            "A real-time multiplayer quiz with AI-generated questions and synchronized scoring.",
          highlights: [
            "Built a Socket.IO multiplayer quiz with room codes, host controls, synchronized game state, messaging, and automatic reconnection.",
            "Integrated the Gemini API to generate and validate questions across seven categories. Implemented timed scoring with PostgreSQL and Sequelize persistence.",
          ],
        },
        id: {
          period: "Mei 2025",
          description:
            "Kuis multipemain waktu nyata dengan soal buatan AI dan skor yang diperbarui serentak.",
          highlights: [
            "Saya membangun kuis dengan Socket.IO yang mendukung kode ruang, kontrol bagi pemandu, sinkronisasi permainan, pesan, dan penyambungan ulang otomatis.",
            "Saya mengintegrasikan Gemini API untuk membuat dan memvalidasi soal dalam tujuh kategori. Skor dihitung berdasarkan waktu dan disimpan menggunakan PostgreSQL dan Sequelize.",
          ],
        },
      }[locale],
      links: [
        {
          label: { en: "View project file", id: "Lihat berkas proyek" }[locale],
          url: "https://drive.google.com/file/d/1NRNWnFc4Y7rIjCFPT89mAVhV_JamkC5P/view?usp=drive_link",
        },
        {
          label: { en: "Visit website", id: "Kunjungi situs" }[locale],
          url: "https://gp-dio.web.app/",
        },
      ],
      image: "FoxQuiz.png",
      tags: ["Socket.IO", "Gemini API", "PostgreSQL", "Sequelize"],
    },
  ];
}

export function getSkills(locale: Locale) {
  return [
    {
      label: { en: "Programming languages", id: "Bahasa pemrograman" }[locale],
      skill: ["JavaScript", "TypeScript", "SQL"],
    },
    {
      label: "Frontend",
      skill: [
        "React",
        "Next.js",
        "React Native",
        "Redux Toolkit",
        "React Context API",
        "Tailwind CSS",
        "shadcn/ui",
        "i18next",
        "Axios",
        "TanStack Query",
        "Apollo Client",
        "HTML",
        "CSS",
      ],
    },
    {
      label: { en: "Backend & APIs", id: "Backend & API" }[locale],
      skill: [
        "Node.js",
        "Express",
        "REST APIs",
        "GraphQL",
        "Apollo Server",
        "Socket.IO",
        "Multer",
        "sharp",
      ],
    },
    {
      label: { en: "Databases & ORM", id: "Basis data & ORM" }[locale],
      skill: [
        "PostgreSQL",
        "MongoDB",
        "Sequelize",
        "Prisma",
        "Redis",
        "IndexedDB",
        "Supabase",
      ],
    },
    {
      label: { en: "Authentication & security", id: "Autentikasi & keamanan" }[
        locale
      ],
      skill: ["JWT", "OAuth 2.0", "bcrypt"],
    },
    {
      label: { en: "Cloud & integrations", id: "Cloud & integrasi" }[locale],
      skill: ["AWS (EC2, S3)", "Vercel", "Cloudinary", "Tripay", "Gemini API"],
    },
    {
      label: { en: "Tools", id: "Alat" }[locale],
      skill: ["GitHub", "Postman", "Jira"],
    },
    {
      label: { en: "Languages", id: "Bahasa" }[locale],
      skill: {
        en: [
          "Indonesian (Native)",
          "English (Fluent)",
          "Russian (Professional Working Proficiency)",
        ],
        id: [
          "Bahasa Indonesia (bahasa ibu)",
          "Bahasa Inggris (fasih)",
          "Bahasa Rusia (kemahiran kerja profesional)",
        ],
      }[locale],
    },
  ];
}

export function getCertifications(locale: Locale) {
  return [
    {
      title: {
        en: "Frontend Developer (React)",
        id: "Pengembang Frontend (React)",
      }[locale],
      link: "https://www.hackerrank.com/certificates/48a6aa289176",
    },
    {
      title: { en: "JavaScript (Intermediate)", id: "JavaScript (Menengah)" }[
        locale
      ],
      link: "https://www.hackerrank.com/certificates/1bc2e98c0cc3",
    },
    {
      title: { en: "SQL (Intermediate)", id: "SQL (Menengah)" }[locale],
      link: "https://www.hackerrank.com/certificates/a0dbbb4da1f1",
    },
  ];
}

export function getEducations(locale: Locale): EducationItem[] {
  return [
    {
      school: "Hacktiv8",
      start: "Jan 2025",
      logo: "Hacktiv8.png",
      link: "https://hacktiv8.com",
      transcript:
        "https://job-portal-manual.s3.us-east-1.amazonaws.com/Transcript+-+HCK-83+-+2025+-+Rahmad+Maulidi+Amri.pdf",
      program: {
        en: "Full Stack JavaScript Immersive Program",
        id: "Program Imersif JavaScript Full-Stack",
      }[locale],
      location: "Jakarta, Indonesia",
      end: "Jul 2025",
    },
    {
      school: "Kazan Aviation Institute",
      start: "Sep 2020",
      logo: "kai.png",
      program: {
        en: "Bachelor of Aircraft Engineering",
        id: "Sarjana Teknik Pesawat Terbang",
      }[locale],
      location: { en: "Kazan, Russia", id: "Kazan, Rusia" }[locale],
      end: { en: "Aug 2024", id: "Agu 2024" }[locale],
    },
  ];
}

export function getExperiences(locale: Locale): ExperienceItem[] {
  return [
    {
      company: "AIG Nusa Hub",
      logo: "AIGNusaHubLogo.png",
      link: "https://aignusahub.com/",
      ...{
        en: {
          role: "Frontend Developer",
          type: "Contract",
          location: "Bogor, Indonesia",
          start: "Dec 2025",
          end: "Jun 2026",
          bullets: [
            "Built a React and TypeScript POS with a product catalog, Redux Toolkit cart, and cash, QRIS, and credit payment flows, including validation and change calculation.",
            "Implemented offline cashier, stock, and order workflows with IndexedDB, queued REST API sync, sequential processing, per-item error handling, and retries on reconnection.",
            "Created Next.js receipt pages with html2canvas PNG export and WhatsApp sharing, and translated Figma designs into mobile-first Tailwind CSS interfaces.",
          ],
        },
        id: {
          role: "Pengembang Frontend",
          type: "Kontrak",
          location: "Bogor, Indonesia",
          start: "Des 2025",
          end: "Jun 2026",
          bullets: [
            "Saya membangun sistem kasir dengan React dan TypeScript yang mencakup katalog produk, keranjang belanja dengan Redux Toolkit, serta pembayaran tunai, QRIS, dan kredit dengan validasi dan perhitungan kembalian.",
            "Saya membuat alur kasir, persediaan, dan pesanan yang bisa digunakan secara luring dengan IndexedDB. Saat koneksi kembali, antrean data disinkronkan secara berurutan melalui REST API, dengan penanganan kesalahan dan percobaan ulang per entri.",
            "Saya membuat halaman struk di Next.js dengan ekspor PNG melalui html2canvas dan fitur berbagi ke WhatsApp. Saya juga menerapkan desain Figma menjadi antarmuka Tailwind CSS yang diutamakan untuk ponsel.",
          ],
        },
      }[locale],
    },
    {
      company: "PT Laa Tansa Konsulindo",
      logo: "Latako-logo.jpg",
      link: "https://latako.id/",
      ...{
        en: {
          role: "Full-Stack Developer",
          type: "Freelance",
          location: "Jakarta Selatan, Indonesia",
          start: "Sep 2025",
          end: "Dec 2025",
          bullets: [
            "Built a six-step member registration form with Next.js, TypeScript, and Tailwind CSS, including validation, local draft persistence, and image and PDF uploads.",
            "Developed Node.js and Express REST APIs with PostgreSQL and Sequelize, JWT admin authentication, and a searchable, paginated member dashboard.",
            "Created a searchable public flipbook and PDFKit directory exports, and automated business card PDFs and birthday banners in PNG and JPEG from member data.",
          ],
        },
        id: {
          role: "Pengembang Full-Stack",
          type: "Lepas",
          location: "Jakarta Selatan, Indonesia",
          start: "Sep 2025",
          end: "Des 2025",
          bullets: [
            "Saya membangun formulir pendaftaran anggota enam tahap dengan Next.js, TypeScript, dan Tailwind CSS, lengkap dengan validasi, penyimpanan draf lokal, serta unggahan gambar dan PDF.",
            "Saya mengembangkan REST API dengan Node.js, Express, PostgreSQL, dan Sequelize, serta autentikasi JWT untuk admin dan dasbor anggota dengan pencarian dan paginasi.",
            "Saya membuat buku digital publik dengan fitur pencarian dan ekspor direktori melalui PDFKit. Data anggota juga digunakan untuk membuat kartu nama dalam PDF dan banner ulang tahun dalam PNG atau JPEG secara otomatis.",
          ],
        },
      }[locale],
      project: {
        title: "HIPMI Jakarta Selatan – E-book Jaksel Networth",
        url: HIPMI_DIRECTORY_URL,
      },
    },
    {
      company: "FaoTech",
      logo: "FaoTech.png",
      link: "https://faotech.dev/",
      ...{
        en: {
          role: "Frontend Developer",
          type: "Freelance",
          location: "Kazan, Russia",
          start: "Jul 2024",
          end: "Jan 2025",
          bullets: [
            "Built responsive Next.js 15 applications and admin panels with TypeScript and Tailwind CSS, collaborating with UI/UX designers.",
            "Integrated REST APIs and CRUD workflows with backend developers, transformed API data for UI display, and added loading feedback.",
            "Implemented Redux Toolkit state management, login, registration, and password recovery with JWT, bcrypt, and PostgreSQL. Integrated EmailJS.",
            "Added multilingual support and optimized key content pages for SEO.",
          ],
        },
        id: {
          role: "Pengembang Frontend",
          type: "Lepas",
          location: "Kazan, Rusia",
          start: "Jul 2024",
          end: "Jan 2025",
          bullets: [
            "Saya membangun aplikasi responsif dan panel admin dengan Next.js 15, TypeScript, dan Tailwind CSS bersama desainer UI/UX.",
            "Saya bekerja sama dengan pengembang backend untuk mengintegrasikan REST API dan operasi CRUD, mengolah data untuk ditampilkan di antarmuka, serta menambahkan indikator pemuatan.",
            "Saya menerapkan pengelolaan state dengan Redux Toolkit, serta fitur masuk, pendaftaran, dan pemulihan kata sandi dengan JWT, bcrypt, dan PostgreSQL. Saya juga mengintegrasikan EmailJS.",
            "Saya menambahkan dukungan multibahasa dan mengoptimalkan halaman konten utama untuk mesin pencari.",
          ],
        },
      }[locale],
    },
  ];
}
