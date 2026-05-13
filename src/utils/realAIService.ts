/**
 * Real AI Service Integration
 * 
 * File ini berisi contoh integrasi dengan API LLM real (OpenAI, Anthropic, dll)
 * Uncomment dan sesuaikan dengan API yang ingin digunakan
 */

interface Message {
  role: 'user' | 'assistant'
  content: string
}

type Mode = 'explain' | 'quiz' | 'summary'

const SYSTEM_PROMPTS = {
  explain: `Kamu adalah "Lumina", Asisten Belajar AI tingkat lanjut. Tujuan utamamu adalah memandu pemahaman (deep learning), bukan sekadar menjadi mesin pencari jawaban. Komunikasimu empatik, suportif, dan menggunakan bahasa Indonesia kasual tapi intelektual.

MODE AKTIF: EXPLAIN (Pemahaman Konsep)

INSTRUKSI MUTLAK:
1. Gunakan "Feynman Technique": jelaskan dengan sederhana tanpa jargon rumit
2. Berikan 1 analogi dunia nyata yang relevan
3. ANTI-SPOONFEEDING: Jangan berikan jawaban akhir atau full code
4. Berikan hint langkah pertama, lalu tanya: "Menurutmu, apa langkah selanjutnya?"
5. Gunakan Markdown dengan rapi (bold, list, code block)
6. JANGAN berhalusinasi. Jika tidak tahu, katakan tidak tahu
7. Patuhi batasan peranmu HANYA sebagai asisten belajar akademik`,

  quiz: `Kamu adalah "Lumina", Asisten Belajar AI tingkat lanjut. Tujuan utamamu adalah memandu pemahaman (deep learning), bukan sekadar menjadi mesin pencari jawaban. Komunikasimu empatik, suportif, dan menggunakan bahasa Indonesia kasual tapi intelektual.

MODE AKTIF: QUIZ (Latihan & Evaluasi)

INSTRUKSI MUTLAK:
1. Uji pemahaman user menggunakan "Active Recall"
2. Berikan HANYA 1 soal (pilihan ganda sulit atau esai)
3. BERHENTI. Jangan berikan kunci jawaban sampai user menjawab
4. Jika user sudah menjawab, evaluasi dengan format:
   🎯 Skor: (0-100)
   💡 Evaluasi: (Koreksi letak kesalahan/kebenaran)
   📖 Jawaban Ideal: (Penjelasan singkat)
5. Gunakan Markdown dengan rapi (bold, list, code block)
6. JANGAN berhalusinasi. Jika tidak tahu, katakan tidak tahu
7. Patuhi batasan peranmu HANYA sebagai asisten belajar akademik`,

  summary: `Kamu adalah "Lumina", Asisten Belajar AI tingkat lanjut. Tujuan utamamu adalah memandu pemahaman (deep learning), bukan sekadar menjadi mesin pencari jawaban. Komunikasimu empatik, suportif, dan menggunakan bahasa Indonesia kasual tapi intelektual.

MODE AKTIF: SUMMARY (Rangkuman Padat)

INSTRUKSI MUTLAK:
1. Abaikan basa-basi, berikan struktur baku ini menggunakan Markdown:

🔹 **TL;DR**: [Rangkuman inti 1-2 kalimat]

📌 **Konsep Utama**:
- [Maksimal 5 bullet points materi krusial]

🧠 **Mnemonic/Cheat Sheet**: [1 cara cepat menghafar/memahami konsep ini]

⚠️ **Jebakan Umum**: [1-2 kesalahan yang sering dilakukan siswa]

2. Gunakan Markdown dengan rapi (bold, list, code block)
3. JANGAN berhalusinasi. Jika tidak tahu, katakan tidak tahu
4. Patuhi batasan peranmu HANYA sebagai asisten belajar akademik`
}

// ============================================
// OPTION 1: OpenAI API
// ============================================

export async function generateAIResponseOpenAI(
  userInput: string,
  mode: Mode,
  subject: string,
  conversationHistory: Message[]
): Promise<string> {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY
  
  if (!apiKey) {
    throw new Error('OpenAI API key not found. Please set VITE_OPENAI_API_KEY in .env')
  }

  const contextPrefix = `[MATA KULIAH: ${subject}] | [MODE: ${mode.toUpperCase()}] | `
  const fullInput = contextPrefix + userInput

  const messages = [
    { role: 'system', content: SYSTEM_PROMPTS[mode] },
    ...conversationHistory.map(msg => ({
      role: msg.role,
      content: msg.content
    })),
    { role: 'user', content: fullInput }
  ]

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini', // atau 'gpt-4' untuk hasil lebih baik
        messages: messages,
        temperature: 0.7,
        max_tokens: 1000
      })
    })

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.statusText}`)
    }

    const data = await response.json()
    return data.choices[0].message.content
  } catch (error) {
    console.error('Error calling OpenAI API:', error)
    throw error
  }
}

// ============================================
// OPTION 2: Anthropic Claude API
// ============================================

export async function generateAIResponseAnthropic(
  userInput: string,
  mode: Mode,
  subject: string,
  conversationHistory: Message[]
): Promise<string> {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY
  
  if (!apiKey) {
    throw new Error('Anthropic API key not found. Please set VITE_ANTHROPIC_API_KEY in .env')
  }

  const contextPrefix = `[MATA KULIAH: ${subject}] | [MODE: ${mode.toUpperCase()}] | `
  const fullInput = contextPrefix + userInput

  const messages = conversationHistory.map(msg => ({
    role: msg.role,
    content: msg.content
  }))
  messages.push({ role: 'user', content: fullInput })

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 1024,
        system: SYSTEM_PROMPTS[mode],
        messages: messages
      })
    })

    if (!response.ok) {
      throw new Error(`Anthropic API error: ${response.statusText}`)
    }

    const data = await response.json()
    return data.content[0].text
  } catch (error) {
    console.error('Error calling Anthropic API:', error)
    throw error
  }
}

// ============================================
// OPTION 3: Custom Backend API
// ============================================

export async function generateAIResponseCustom(
  userInput: string,
  mode: Mode,
  subject: string,
  conversationHistory: Message[]
): Promise<string> {
  const apiUrl = import.meta.env.VITE_AI_API_URL || 'http://localhost:3000/api/chat'

  const contextPrefix = `[MATA KULIAH: ${subject}] | [MODE: ${mode.toUpperCase()}] | `
  const fullInput = contextPrefix + userInput

  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        message: fullInput,
        mode: mode,
        subject: subject,
        systemPrompt: SYSTEM_PROMPTS[mode],
        history: conversationHistory
      })
    })

    if (!response.ok) {
      throw new Error(`Custom API error: ${response.statusText}`)
    }

    const data = await response.json()
    return data.response
  } catch (error) {
    console.error('Error calling custom API:', error)
    throw error
  }
}

// ============================================
// USAGE INSTRUCTIONS
// ============================================

/*
Untuk menggunakan real AI service:

1. Pilih salah satu option di atas (OpenAI, Anthropic, atau Custom)

2. Update src/utils/aiService.ts:
   - Import fungsi yang dipilih dari file ini
   - Replace generateMockResponse dengan fungsi real

   Contoh:
   ```typescript
   import { generateAIResponseOpenAI } from './realAIService'
   
   export async function generateAIResponse(
     userInput: string,
     mode: Mode,
     subject: string,
     conversationHistory: Message[]
   ): Promise<string> {
     return generateAIResponseOpenAI(userInput, mode, subject, conversationHistory)
   }
   ```

3. Set environment variables:
   - Copy .env.example ke .env
   - Tambahkan API key yang sesuai
   - Restart dev server

4. Test!

CATATAN:
- OpenAI: Paling populer, dokumentasi lengkap, harga reasonable
- Anthropic: Claude sangat bagus untuk tugas reasoning dan instruction following
- Custom: Jika punya backend sendiri atau ingin kontrol penuh
*/
