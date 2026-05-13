# ✨ Lumina - AI-Powered Study Assistant

Asisten belajar berbasis AI yang memandu pemahaman mendalam, bukan sekadar memberikan jawaban instan.

## 🎯 Fitur Utama

### 1. **Landing Page**
- Penjelasan lengkap tentang fitur aplikasi
- Design modern dan intuitif
- Call-to-action yang jelas

### 2. **Chat Interface dengan AI Tutor**
- Interface chat yang mirip ChatGPT
- Real-time conversation
- Conversation history tersimpan selama sesi
- Responsive design untuk mobile dan desktop

### 3. **3 Mode Belajar**

#### 🧠 Explain Mode (Pemahaman Konsep)
- Menggunakan **Feynman Technique** untuk penjelasan sederhana
- Analogi dunia nyata yang relevan
- **Anti-spoonfeeding**: Tidak memberikan jawaban langsung, tapi memandu dengan hint
- Mendorong critical thinking

#### 📝 Quiz Mode (Latihan & Evaluasi)
- Soal pilihan ganda atau esai yang menantang
- Evaluasi dengan format:
  - 🎯 Skor (0-100)
  - 💡 Evaluasi detail
  - 📖 Jawaban ideal
- Active recall untuk pembelajaran efektif

#### 📚 Summary Mode (Rangkuman Padat)
- Format terstruktur:
  - 🔹 TL;DR (ringkasan inti)
  - 📌 Konsep Utama (5 poin krusial)
  - 🧠 Mnemonic/Cheat Sheet
  - ⚠️ Jebakan Umum
- Ideal untuk review cepat

### 4. **Pilihan Mata Kuliah**
15+ mata kuliah tersedia:
- Matematika, Fisika, Kimia, Biologi
- Pemrograman, Algoritma, Basis Data
- Kalkulus, Aljabar Linear, Statistika
- Dan lainnya...

### 5. **System Prompt yang Powerful**
- AI berperan sebagai "Lumina" - tutor yang empatik dan suportif
- Komunikasi dalam Bahasa Indonesia kasual tapi intelektual
- Fokus pada deep learning, bukan jawaban instan
- Anti-halusinasi: jujur jika tidak tahu

## 🛠️ Tech Stack

- **React 19** - UI Framework
- **TypeScript** - Type safety
- **Vite** - Build tool & dev server
- **CSS3** - Styling (no framework, pure CSS)
- **useState & useEffect** - State management

## 🚀 Cara Menjalankan

### Prerequisites
- Node.js 18+ 
- npm atau yarn

### Installation

1. Clone repository
```bash
git clone <repository-url>
cd lumina-study-assistant
```

2. Install dependencies
```bash
npm install
```

3. Jalankan development server
```bash
npm run dev
```

4. Buka browser di `http://localhost:5173`

## 📦 Build untuk Production

```bash
npm run build
```

File hasil build akan ada di folder `dist/`

## 🌐 Deployment

### Vercel (Recommended)
1. Push code ke GitHub
2. Import project di [Vercel](https://vercel.com)
3. Deploy otomatis!

### Netlify
1. Push code ke GitHub
2. Import project di [Netlify](https://netlify.com)
3. Build command: `npm run build`
4. Publish directory: `dist`

### GitHub Pages
```bash
npm run build
# Upload folder dist ke GitHub Pages
```

## 🔧 Konfigurasi API (Opsional)

Saat ini aplikasi menggunakan mock AI responses. Untuk menggunakan AI real:

1. Copy `.env.example` ke `.env`
```bash
cp .env.example .env
```

2. Tambahkan API key (OpenAI, Anthropic, dll)
```env
VITE_OPENAI_API_KEY=your_api_key_here
```

3. Update `src/utils/aiService.ts` untuk integrasi API real

## 📁 Struktur Project

```
lumina-study-assistant/
├── src/
│   ├── components/
│   │   ├── LandingPage.tsx       # Landing page component
│   │   ├── LandingPage.css
│   │   ├── ChatInterface.tsx     # Chat interface component
│   │   └── ChatInterface.css
│   ├── utils/
│   │   └── aiService.ts          # AI service & system prompts
│   ├── App.tsx                   # Main app component
│   ├── App.css
│   ├── main.tsx                  # Entry point
│   └── index.css                 # Global styles
├── public/                       # Static assets
├── .env.example                  # Environment variables template
├── package.json
├── vite.config.ts
└── README.md
```

## 🎨 Design Philosophy

- **Simple & Clean**: Design minimalis seperti ChatGPT
- **Dark Theme**: Nyaman untuk mata, cocok untuk belajar lama
- **Responsive**: Bekerja sempurna di mobile dan desktop
- **Natural**: Tidak terlihat seperti buatan AI, terasa seperti chat dengan tutor sungguhan

## 🧪 Testing

Untuk testing manual:

1. **Test Explain Mode**:
   - Tanya: "Jelaskan tentang integral"
   - Cek: Apakah ada analogi? Apakah tidak langsung kasih jawaban?

2. **Test Quiz Mode**:
   - Tanya: "Buat soal tentang integral"
   - Jawab soal yang diberikan
   - Cek: Apakah ada evaluasi dengan skor?

3. **Test Summary Mode**:
   - Tanya: "Rangkum tentang integral"
   - Cek: Apakah ada TL;DR, Konsep Utama, Mnemonic, dan Jebakan Umum?

## 📝 Catatan Pengembangan

### Yang Sudah Dibuat ✅
- ✅ Landing page dengan penjelasan fitur
- ✅ Chat interface yang intuitif
- ✅ 3 mode belajar (Explain, Quiz, Summary)
- ✅ Pilihan mata kuliah
- ✅ System prompt yang sesuai spesifikasi
- ✅ Conversation history
- ✅ Responsive design
- ✅ Mock AI responses untuk demo

### Untuk Pengembangan Selanjutnya 🚀
- [ ] Integrasi dengan API LLM real (OpenAI/Anthropic)
- [ ] Persistent storage (LocalStorage/Database)
- [ ] Export conversation ke PDF
- [ ] Dark/Light theme toggle
- [ ] Voice input
- [ ] Multi-language support

## 👨‍💻 Developer

Dibuat dengan ❤️ untuk membantu mahasiswa belajar lebih efektif

## 📄 License

MIT License - Feel free to use for learning purposes

---

**Happy Learning with Lumina! ✨**
