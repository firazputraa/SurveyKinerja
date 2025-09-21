export const surveyData = {
  dokter: {
    title: "Kinerja Dokter",
    questions: [
      "Dokter menjelaskan penyakit dengan bahasa yang mudah dipahami",
      "Dokter mendengarkan keluhan saya dengan sabar",
      "Dokter memberi penjelasan jelas tentang obat atau tindakan medis yang saya butuhkan",
      "Dokter terlihat teliti dan hati-hati dalam memeriksa saya",
      "Saya merasa yakin dengan keputusan dan tindakan dokter.",
    ],
  },
  perawat: {
    title: "Kinerja Perawat",
    questions: [
      "Perawat bersikap ramah dan sopan saat merawat saya.",
      "Perawat cepat tanggap ketika saya membutuhkan bantuan.",
      "Perawat melakukan tindakan dengan teliti dan hati-hati.",
      "Perawat menjelaskan prosedur yang akan dilakukan.",
      "Saya merasa nyaman saat dirawat oleh perawat.",
    ],
  },
  apoteker: {
    title: "Kinerja Petugas Farmasi",
    questions: [
      "Petugas melayani dengan ramah dan informatif.",
      "Penjelasan mengenai dosis dan cara minum obat sangat jelas.",
      "Waktu tunggu pelayanan resep tidak terlalu lama.",
      "Saya mendapat informasi yang cukup tentang efek samping obat.",
      "Ketersediaan obat yang diresepkan lengkap.",
    ],
  },
  petugasKebersihan: {
    title: "Kinerja Petugas Kebersihan",
    questions: [
      "Lingkungan rumah sakit secara umum terasa bersih dan terjaga.",
      "Kondisi toilet dan ruang tunggu selalu dalam keadaan bersih.",
      "Tempat sampah tersedia dan tidak dalam kondisi penuh.",
      "Lantai dan area umum terlihat dibersihkan secara rutin.",
      "Petugas kebersihan bekerja tanpa mengganggu kenyamanan pasien.",
    ],
  },
};

export const state = {
  selectedProfession: null,
  currentQuestionIndex: 0,
  ratings: [],

  resetSurvey() {
    this.selectedProfession = null;
    this.currentQuestionIndex = 0;
    this.ratings = [];
  },
};
