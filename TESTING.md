# 🧪 Testing Guide - Lumina Study Assistant

Panduan lengkap untuk testing aplikasi Lumina secara manual dan otomatis.

## 📋 Manual Testing Checklist

### 1. Landing Page Testing

#### Visual & Layout
- [ ] Logo dan judul "Lumina" tampil dengan benar
- [ ] Gradient text pada judul terlihat bagus
- [ ] Animasi float pada icon berjalan smooth
- [ ] Semua feature cards tampil dengan icon yang benar
- [ ] Button "Mulai Belajar Sekarang" terlihat jelas
- [ ] Responsive di mobile (< 768px)
- [ ] Responsive di tablet (768px - 1024px)
- [ ] Responsive di desktop (> 1024px)

#### Functionality
- [ ] Click button "Mulai Belajar Sekarang" → pindah ke chat interface
- [ ] Click button "Mulai Sekarang — Gratis" → pindah ke chat interface
- [ ] Scroll smooth tanpa lag
- [ ] Hover effect pada buttons bekerja

### 2. Chat Interface Testing

#### Initial State
- [ ] Settings panel tampil saat pertama kali masuk
- [ ] Dropdown mata kuliah menampilkan 15+ pilihan
- [ ] 3 mode buttons (Explain, Quiz, Summary) tampil dengan benar
- [ ] Default mode adalah "Explain"
- [ ] Default subject adalah "Matematika"

#### Mode Selection
- [ ] Click mode "Explain" → button active dengan gradient background
- [ ] Click mode "Quiz" → button active dengan gradient background
- [ ] Click mode "Summary" → button active dengan gradient background
- [ ] Hanya 1 mode yang bisa active di satu waktu

#### Subject Selection
- [ ] Dropdown bisa dibuka
- [ ] Semua 15+ mata kuliah tampil
- [ ] Pilih mata kuliah → value berubah
- [ ] Selected subject tampil di badge saat chat dimulai

#### Chat Functionality
- [ ] Ketik pesan di input box → text tampil
- [ ] Press Enter → pesan terkirim
- [ ] Shift+Enter → new line (tidak kirim pesan)
- [ ] Click button send → pesan terkirim
- [ ] Input disabled saat loading
- [ ] Typing indicator muncul saat AI sedang "berpikir"
- [ ] Pesan user tampil di kanan dengan gradient background
- [ ] Pesan AI tampil di kiri dengan background abu-abu
- [ ] Avatar user (👤) dan AI (✨) tampil dengan benar
- [ ] Timestamp tampil di setiap pesan
- [ ] Auto-scroll ke pesan terbaru

#### Message Formatting
- [ ] **Bold text** tampil dengan benar
- [ ] `Inline code` tampil dengan background
- [ ] Code blocks tampil dengan syntax highlighting
- [ ] Bullet points tampil dengan indentasi
- [ ] Line breaks tampil dengan benar
- [ ] Emoji tampil dengan benar

#### Mode Indicator
- [ ] Mode indicator tampil di bawah chat
- [ ] Icon dan nama mode sesuai dengan yang dipilih
- [ ] Button "Ubah" bisa toggle settings panel

#### Clear Chat
- [ ] Click "Clear Chat" → konfirmasi atau langsung clear
- [ ] Setelah clear → kembali ke settings panel
- [ ] Conversation history terhapus

#### Back Button
- [ ] Click "← Kembali" → kembali ke landing page
- [ ] Conversation history hilang (tidak persistent)

### 3. AI Response Testing

#### Explain Mode

**Test Case 1: Integral**
```
Input: "Jelaskan tentang integral"
Expected:
- Ada analogi dunia nyata
- Penjelasan sederhana (Feynman Technique)
- TIDAK ada jawaban langsung
- Ada pertanyaan balik untuk memandu
- Format Markdown rapi
```

**Test Case 2: Array**
```
Input: "Apa itu array?"
Expected:
- Ada analogi (loker sekolah)
- Penjelasan konsep dasar
- Contoh sederhana
- Pertanyaan untuk memandu pemahaman
```

**Test Case 3: Loop**
```
Input: "Jelaskan tentang loop"
Expected:
- Ada analogi (cuci piring)
- Perbedaan for vs while
- Hint langkah pertama
- Pertanyaan untuk critical thinking
```

#### Quiz Mode

**Test Case 1: Generate Quiz**
```
Input: "Buat soal tentang integral"
Expected:
- 1 soal pilihan ganda atau esai
- Jelas dan menantang
- TIDAK ada kunci jawaban
- Instruksi untuk menjawab
```

**Test Case 2: Answer Quiz**
```
Input: "A) x³ + x² + C karena..."
Expected:
- 🎯 Skor (0-100)
- 💡 Evaluasi detail
- 📖 Jawaban ideal
- Feedback konstruktif
```

#### Summary Mode

**Test Case 1: Integral**
```
Input: "Rangkum tentang integral"
Expected:
- 🔹 TL;DR (1-2 kalimat)
- 📌 Konsep Utama (5 poin)
- 🧠 Mnemonic/Cheat Sheet
- ⚠️ Jebakan Umum
- Format terstruktur dan rapi
```

**Test Case 2: Array**
```
Input: "Summary tentang array"
Expected:
- Struktur yang sama seperti di atas
- Informasi padat dan relevan
- Mudah di-scan
```

### 4. Responsive Testing

#### Mobile (< 768px)
- [ ] Landing page: Stack vertical, text readable
- [ ] Chat: Full width, input tidak terpotong
- [ ] Messages: Max width 90%
- [ ] Settings panel: Full width
- [ ] Mode buttons: Stack vertical
- [ ] Keyboard tidak menutupi input

#### Tablet (768px - 1024px)
- [ ] Landing page: 2 columns untuk features
- [ ] Chat: Comfortable width
- [ ] Messages: Max width 80%
- [ ] Settings panel: Centered dengan padding

#### Desktop (> 1024px)
- [ ] Landing page: 3 columns untuk features
- [ ] Chat: Max width dengan centering
- [ ] Messages: Max width 80%
- [ ] Settings panel: Centered, max 800px

### 5. Performance Testing

- [ ] Initial load < 3 seconds
- [ ] Page transitions smooth (no lag)
- [ ] Typing in input responsive (no delay)
- [ ] AI response appears within 1-2 seconds (mock)
- [ ] Scroll smooth dengan banyak messages
- [ ] No memory leaks (check DevTools)

### 6. Browser Compatibility

- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari (iOS)
- [ ] Chrome Mobile (Android)

### 7. Accessibility Testing

- [ ] Keyboard navigation works
- [ ] Tab order logical
- [ ] Focus indicators visible
- [ ] Color contrast sufficient (WCAG AA)
- [ ] Text scalable (zoom 200%)
- [ ] Screen reader friendly (test dengan NVDA/JAWS)

## 🤖 Automated Testing (Future)

### Unit Tests (Vitest)

```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom
```

**Test aiService.ts**
```typescript
describe('generateAIResponse', () => {
  it('should return explain response for integral', async () => {
    const response = await generateAIResponse('integral', 'explain', 'Matematika', [])
    expect(response).toContain('analogi')
    expect(response).toContain('Menurutmu')
  })
})
```

**Test ChatInterface.tsx**
```typescript
describe('ChatInterface', () => {
  it('should render settings panel initially', () => {
    render(<ChatInterface onBackToHome={() => {}} />)
    expect(screen.getByText('Pengaturan Sesi Belajar')).toBeInTheDocument()
  })
  
  it('should send message on Enter key', () => {
    // Test implementation
  })
})
```

### E2E Tests (Playwright)

```bash
npm install -D @playwright/test
```

**Test user flow**
```typescript
test('complete learning session', async ({ page }) => {
  await page.goto('http://localhost:5173')
  
  // Click start button
  await page.click('text=Mulai Belajar Sekarang')
  
  // Select subject
  await page.selectOption('select', 'Pemrograman')
  
  // Select mode
  await page.click('text=Quiz')
  
  // Type message
  await page.fill('textarea', 'Buat soal tentang array')
  await page.press('textarea', 'Enter')
  
  // Wait for response
  await page.waitForSelector('.message.assistant')
  
  // Verify response contains quiz
  const response = await page.textContent('.message.assistant')
  expect(response).toContain('Soal')
})
```

## 🐛 Bug Report Template

Jika menemukan bug, laporkan dengan format:

```markdown
**Bug Description:**
[Jelaskan bug secara singkat]

**Steps to Reproduce:**
1. Buka aplikasi
2. Click ...
3. Ketik ...
4. Bug muncul

**Expected Behavior:**
[Apa yang seharusnya terjadi]

**Actual Behavior:**
[Apa yang benar-benar terjadi]

**Screenshots:**
[Attach screenshot jika ada]

**Environment:**
- Browser: Chrome 120
- OS: Windows 11
- Screen size: 1920x1080
- Device: Desktop

**Console Errors:**
[Copy error dari browser console]
```

## ✅ Testing Checklist Summary

Sebelum deploy, pastikan:

- [ ] Semua visual testing passed
- [ ] Semua functionality testing passed
- [ ] Responsive di 3 breakpoints
- [ ] AI responses sesuai spesifikasi untuk 3 mode
- [ ] Performance acceptable
- [ ] Browser compatibility checked
- [ ] No console errors
- [ ] No console warnings (atau minimal)

## 🎯 Quality Metrics

Target metrics untuk production:

- **Lighthouse Score**: > 90 (Performance, Accessibility, Best Practices, SEO)
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3s
- **Cumulative Layout Shift**: < 0.1
- **Largest Contentful Paint**: < 2.5s

Run Lighthouse:
```bash
npm run build
npm run preview
# Buka DevTools → Lighthouse → Generate report
```

---

**Happy Testing! 🧪**
