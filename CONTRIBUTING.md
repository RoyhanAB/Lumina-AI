# 🤝 Contributing to Lumina Study Assistant

Terima kasih sudah tertarik untuk berkontribusi! Panduan ini akan membantu kamu untuk mulai berkontribusi ke project Lumina.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Coding Standards](#coding-standards)
- [Commit Guidelines](#commit-guidelines)
- [Pull Request Process](#pull-request-process)
- [Project Structure](#project-structure)
- [Adding New Features](#adding-new-features)

## 📜 Code of Conduct

- Bersikap sopan dan menghormati semua kontributor
- Berikan feedback yang konstruktif
- Fokus pada improvement, bukan kritik personal
- Bantu newcomers untuk memahami codebase

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ dan npm
- Git
- Code editor (VS Code recommended)
- Basic knowledge: React, TypeScript, CSS

### Setup Development Environment

1. **Fork repository**
   - Click "Fork" di GitHub
   - Clone fork kamu:
   ```bash
   git clone https://github.com/YOUR_USERNAME/lumina-study-assistant.git
   cd lumina-study-assistant
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create branch untuk feature/fix**
   ```bash
   git checkout -b feature/nama-feature
   # atau
   git checkout -b fix/nama-bug
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```

5. **Open browser**
   - Buka `http://localhost:5173`
   - Start coding! 🎉

## 🔄 Development Workflow

1. **Pilih issue atau buat issue baru**
   - Check existing issues di GitHub
   - Atau buat issue baru untuk feature/bug yang ingin dikerjakan
   - Comment di issue untuk claim task

2. **Create branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make changes**
   - Write code
   - Test locally
   - Follow coding standards

4. **Commit changes**
   ```bash
   git add .
   git commit -m "feat: add new feature"
   ```

5. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Create Pull Request**
   - Buka GitHub
   - Click "New Pull Request"
   - Isi description dengan detail
   - Link ke issue yang relevan

## 💻 Coding Standards

### TypeScript

```typescript
// ✅ Good
interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

function sendMessage(message: ChatMessage): void {
  // Implementation
}

// ❌ Bad
function sendMessage(message: any) {
  // No type safety
}
```

### React Components

```typescript
// ✅ Good - Functional component dengan TypeScript
interface ButtonProps {
  label: string
  onClick: () => void
  disabled?: boolean
}

function Button({ label, onClick, disabled = false }: ButtonProps) {
  return (
    <button onClick={onClick} disabled={disabled}>
      {label}
    </button>
  )
}

// ❌ Bad - No types, unclear props
function Button(props) {
  return <button onClick={props.onClick}>{props.label}</button>
}
```

### CSS

```css
/* ✅ Good - BEM-like naming, organized */
.chat-interface {
  display: flex;
  flex-direction: column;
}

.chat-interface__header {
  padding: 16px;
  background: rgba(255, 255, 255, 0.05);
}

.chat-interface__message {
  padding: 12px;
  border-radius: 8px;
}

.chat-interface__message--user {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

/* ❌ Bad - Generic names, no structure */
.header {
  padding: 16px;
}

.msg {
  padding: 12px;
}
```

### File Organization

```
src/
├── components/          # React components
│   ├── LandingPage.tsx
│   ├── LandingPage.css
│   ├── ChatInterface.tsx
│   └── ChatInterface.css
├── utils/              # Utility functions
│   ├── aiService.ts
│   └── helpers.ts
├── types/              # TypeScript types
│   └── index.ts
├── hooks/              # Custom React hooks
│   └── useChat.ts
└── constants/          # Constants
    └── config.ts
```

## 📝 Commit Guidelines

Gunakan [Conventional Commits](https://www.conventionalcommits.org/):

### Format
```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, no logic change)
- `refactor`: Code refactoring
- `perf`: Performance improvements
- `test`: Adding tests
- `chore`: Build process, dependencies, etc.

### Examples

```bash
# Feature
git commit -m "feat(chat): add voice input support"

# Bug fix
git commit -m "fix(landing): resolve mobile layout issue"

# Documentation
git commit -m "docs(readme): update installation instructions"

# Refactor
git commit -m "refactor(ai-service): simplify response generation logic"

# Multiple changes
git commit -m "feat(quiz): add timer and score tracking

- Add countdown timer for quiz mode
- Track user scores across sessions
- Display score history in profile

Closes #123"
```

## 🔀 Pull Request Process

### Before Creating PR

1. **Test thoroughly**
   - Run `npm run dev` dan test manual
   - Run `npm run build` untuk check build errors
   - Test di multiple browsers jika possible

2. **Update documentation**
   - Update README jika ada perubahan usage
   - Add comments untuk complex logic
   - Update CHANGELOG jika ada

3. **Check code quality**
   ```bash
   npm run lint
   ```

### PR Template

```markdown
## Description
[Jelaskan perubahan yang dibuat]

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Related Issue
Closes #[issue number]

## How to Test
1. Checkout branch ini
2. Run `npm install`
3. Run `npm run dev`
4. Test dengan cara...

## Screenshots (if applicable)
[Attach screenshots]

## Checklist
- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] No new warnings
- [ ] Tested on multiple browsers
- [ ] Responsive design checked
```

### Review Process

1. Maintainer akan review PR kamu
2. Jika ada feedback, lakukan perubahan
3. Push changes ke branch yang sama
4. PR akan di-merge setelah approved

## 📁 Project Structure

```
lumina-study-assistant/
├── src/
│   ├── components/
│   │   ├── LandingPage.tsx      # Landing page component
│   │   ├── LandingPage.css      # Landing page styles
│   │   ├── ChatInterface.tsx    # Main chat component
│   │   └── ChatInterface.css    # Chat styles
│   ├── utils/
│   │   ├── aiService.ts         # Mock AI service
│   │   └── realAIService.ts     # Real AI integration examples
│   ├── App.tsx                  # Root component
│   ├── App.css                  # App styles
│   ├── main.tsx                 # Entry point
│   └── index.css                # Global styles
├── public/                      # Static assets
├── .env.example                 # Environment variables template
├── README.md                    # Main documentation
├── DEPLOYMENT.md                # Deployment guide
├── TESTING.md                   # Testing guide
├── CONTRIBUTING.md              # This file
├── package.json                 # Dependencies
├── tsconfig.json                # TypeScript config
├── vite.config.ts               # Vite config
└── vercel.json                  # Vercel deployment config
```

## ✨ Adding New Features

### Example: Adding New Mode

1. **Update types**
   ```typescript
   // src/utils/aiService.ts
   type Mode = 'explain' | 'quiz' | 'summary' | 'practice' // Add 'practice'
   ```

2. **Add system prompt**
   ```typescript
   const SYSTEM_PROMPTS = {
     // ... existing prompts
     practice: `Your new system prompt here...`
   }
   ```

3. **Add response generator**
   ```typescript
   function generatePracticeResponse(input: string, subject: string): string {
     // Implementation
   }
   ```

4. **Update UI**
   ```typescript
   // src/components/ChatInterface.tsx
   <button
     className={`mode-button ${selectedMode === 'practice' ? 'active' : ''}`}
     onClick={() => setSelectedMode('practice')}
   >
     <span className="mode-icon">💪</span>
     <div className="mode-info">
       <div className="mode-name">Practice</div>
       <div className="mode-desc">Latihan Intensif</div>
     </div>
   </button>
   ```

5. **Test**
   - Test mode selection
   - Test response generation
   - Test UI rendering

6. **Document**
   - Update README dengan penjelasan mode baru
   - Add to TESTING.md

### Example: Adding New Subject

```typescript
// src/components/ChatInterface.tsx
const subjects = [
  // ... existing subjects
  'Machine Learning',
  'Data Science',
  'Cybersecurity'
]
```

### Example: Adding Persistent Storage

1. **Create storage utility**
   ```typescript
   // src/utils/storage.ts
   export function saveConversation(messages: Message[]) {
     localStorage.setItem('lumina-chat', JSON.stringify(messages))
   }
   
   export function loadConversation(): Message[] {
     const saved = localStorage.getItem('lumina-chat')
     return saved ? JSON.parse(saved) : []
   }
   ```

2. **Use in component**
   ```typescript
   useEffect(() => {
     const saved = loadConversation()
     setMessages(saved)
   }, [])
   
   useEffect(() => {
     saveConversation(messages)
   }, [messages])
   ```

## 🐛 Reporting Bugs

Gunakan GitHub Issues dengan template:

```markdown
**Bug Description:**
[Clear description]

**Steps to Reproduce:**
1. Go to...
2. Click on...
3. See error

**Expected Behavior:**
[What should happen]

**Actual Behavior:**
[What actually happens]

**Screenshots:**
[If applicable]

**Environment:**
- Browser: Chrome 120
- OS: Windows 11
- Device: Desktop
```

## 💡 Suggesting Features

Gunakan GitHub Issues dengan label "enhancement":

```markdown
**Feature Description:**
[Clear description of the feature]

**Use Case:**
[Why is this feature needed?]

**Proposed Solution:**
[How should it work?]

**Alternatives Considered:**
[Other approaches you thought about]

**Additional Context:**
[Screenshots, mockups, etc.]
```

## 🎯 Good First Issues

Cari issues dengan label "good first issue" untuk mulai berkontribusi:

- Documentation improvements
- UI/UX enhancements
- Bug fixes
- Adding new subjects
- Adding new example responses

## 📞 Getting Help

- **GitHub Issues**: Untuk bugs dan feature requests
- **GitHub Discussions**: Untuk pertanyaan dan diskusi
- **Email**: [your-email@example.com]

## 🙏 Thank You!

Setiap kontribusi, sekecil apapun, sangat berarti untuk project ini. Terima kasih sudah menjadi bagian dari Lumina! ✨

---

**Happy Contributing! 🚀**
