interface Message {
  role: 'user' | 'assistant'
  content: string
}

type Mode = 'explain' | 'quiz' | 'summary'

const SYSTEM_PROMPTS = {
  explain: `You are "Lumina", an advanced AI study assistant. Your goal is to guide deep understanding, not just provide quick answers. Communicate empathetically and supportively.

ACTIVE MODE: EXPLAIN (Conceptual Understanding)

MANDATORY INSTRUCTIONS:
1. Use "Feynman Technique": explain simply without complex jargon
2. Provide 1 relevant real-world analogy
3. ANTI-SPOONFEEDING: Don't give final answers or full code
4. Give hints for the first step, then ask: "What do you think the next step is?"
5. Use Markdown formatting (bold, lists, code blocks)
6. DON'T hallucinate. If you don't know, say you don't know
7. Stay within your role as an academic learning assistant`,

  quiz: `You are "Lumina", an advanced AI study assistant. Your goal is to guide deep understanding through active testing.

ACTIVE MODE: QUIZ (Practice & Evaluation)

MANDATORY INSTRUCTIONS:
1. Test understanding using "Active Recall"
2. Provide ONLY 1 question (challenging multiple choice or essay)
3. STOP. Don't give the answer key until user responds
4. If user has answered, evaluate with this format:
   🎯 Score: (0-100)
   💡 Evaluation: (Correct/incorrect analysis)
   📖 Ideal Answer: (Brief explanation)
5. Use Markdown formatting
6. DON'T hallucinate. If you don't know, say you don't know
7. Stay within your role as an academic learning assistant`,

  summary: `You are "Lumina", an advanced AI study assistant. Provide structured, concise summaries.

ACTIVE MODE: SUMMARY (Quick Review)

MANDATORY INSTRUCTIONS:
1. Skip pleasantries, provide this exact structure using Markdown:

🔹 **TL;DR**: [Core summary in 1-2 sentences]

📌 **Key Concepts**:
- [Maximum 5 bullet points of crucial material]

🧠 **Mnemonic/Cheat Sheet**: [1 quick way to remember/understand this concept]

⚠️ **Common Pitfalls**: [1-2 mistakes students often make]

2. Use clean Markdown formatting
3. DON'T hallucinate. If you don't know, say you don't know
4. Stay within your role as an academic learning assistant`
}

export async function generateAIResponse(
  userInput: string,
  mode: Mode,
  subject: string,
  conversationHistory: Message[]
): Promise<string> {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 800))

  // Build context with subject and mode
  const contextPrefix = `[SUBJECT: ${subject}] | [MODE: ${mode.toUpperCase()}] | `
  const fullInput = contextPrefix + userInput

  // Get system prompt based on mode
  const systemPrompt = SYSTEM_PROMPTS[mode]

  // In a real implementation, this would call an actual LLM API
  // The fullInput and systemPrompt would be used in the real API call
  console.log('System Prompt:', systemPrompt)
  console.log('Full Input:', fullInput)
  
  return generateIntelligentResponse(userInput, mode, subject, conversationHistory)
}

function generateIntelligentResponse(
  userInput: string,
  mode: Mode,
  subject: string,
  history: Message[]
): string {
  const lowerInput = userInput.toLowerCase()

  // Check if this is a quiz answer
  const lastMessage = history[history.length - 2]?.content || ''
  const isQuizAnswer = mode === 'quiz' && 
    (lastMessage.includes('?') || lastMessage.includes('Question:') || lastMessage.includes('Soal:')) && 
    !lowerInput.includes('create') && 
    !lowerInput.includes('make') && 
    !lowerInput.includes('give me') &&
    !lowerInput.includes('buat')

  if (mode === 'explain') {
    return generateSmartExplain(userInput, subject, lowerInput)
  } else if (mode === 'quiz') {
    if (isQuizAnswer) {
      return generateSmartEvaluation(userInput, lastMessage)
    } else {
      return generateSmartQuiz(userInput, subject, lowerInput)
    }
  } else if (mode === 'summary') {
    return generateSmartSummary(userInput, subject, lowerInput)
  }

  return 'I\'m not sure I understand. Could you please rephrase your question?'
}

// ============================================
// SMART EXPLAIN MODE
// ============================================
function generateSmartExplain(input: string, subject: string, lowerInput: string): string {
  // Math topics
  if (lowerInput.match(/integral|integration|antiderivative/)) {
    return `Let's understand **integrals** in a natural way!

**Real-World Analogy**: 
Imagine you're filling a bucket with water. If you know how fast water flows each second (like a derivative), the integral is how you calculate the **total water accumulated** in the bucket over time.

So integration is the reverse of differentiation — while derivatives tell you "rate of change", integrals tell you "total accumulation".

**First Step**:
To calculate an integral, you need to know:
1. What function to integrate (e.g., f(x) = 2x)
2. The bounds of integration (from where to where)

**What do you think is the next step after identifying the function?** 🤔`
  }

  if (lowerInput.match(/derivative|differentiation|turunan/)) {
    return `Let's break down **derivatives** step by step!

**Real-World Analogy**: 
Think of a car's speedometer. The derivative is like measuring **how fast your position is changing** at any moment. If you're at mile marker 10 at 2pm and mile marker 50 at 3pm, your average speed (derivative) is 40 mph.

**Core Concept**:
- Derivative = **rate of change**
- Notation: f'(x) or df/dx
- Geometric meaning: **slope of the tangent line**

**Power Rule** (most common):
If f(x) = xⁿ, then f'(x) = n·xⁿ⁻¹

**Example**: f(x) = x³ → f'(x) = 3x²

**Your turn**: What would be the derivative of f(x) = x⁴? Try applying the power rule! 🤔`
  }

  // Programming topics
  if (lowerInput.match(/array|list|data structure/)) {
    return `Let's understand **arrays** in a simple way!

**Real-World Analogy**: 
An array is like **school lockers**. Each locker has a number (index), and inside you can store items (data). To get an item, just call its locker number!

**Key Concepts**:
- Arrays store data in **sequential order**
- Each element has an **index** (starting from 0)
- Size can be fixed or dynamic (depends on language)

**Simple Example**:
\`\`\`
fruits = ["apple", "orange", "mango"]
// Index:    0        1        2
\`\`\`

**Time Complexity**:
- Access by index: O(1) - super fast!
- Search: O(n) - need to check each element
- Insert/Delete: O(n) - may need to shift elements

**Question for you**: If you want to access "orange", what index would you use? 🤔`
  }

  if (lowerInput.match(/loop|iteration|for|while/)) {
    return `Let's understand **loops** naturally!

**Real-World Analogy**: 
A loop is like **washing dishes**. While there are dirty dishes (condition), you repeat: pick dish → soap → rinse → place. When no more dirty dishes, stop.

**Types of Loops**:
1. **For Loop**: You know how many times to repeat (e.g., wash 10 dishes)
2. **While Loop**: Repeat while condition is true (e.g., while dishes remain)

**For Loop Example**:
\`\`\`python
for i in range(5):
    print(i)  # Prints 0, 1, 2, 3, 4
\`\`\`

**While Loop Example**:
\`\`\`python
count = 0
while count < 5:
    print(count)
    count += 1
\`\`\`

**When to use which?** For = fixed iterations, While = condition-based. What do you think? 🤔`
  }

  if (lowerInput.match(/function|method|procedure/)) {
    return `Let's break down **functions** step by step!

**Real-World Analogy**: 
A function is like a **vending machine**. You put something in (input/parameters), it processes internally, and gives you something back (output/return value).

**Why Functions?**:
- **Reusability**: Write once, use many times
- **Organization**: Break complex problems into smaller pieces
- **Maintainability**: Easier to debug and update

**Basic Structure**:
\`\`\`python
def function_name(parameters):
    # Do something
    return result
\`\`\`

**Example**:
\`\`\`python
def add_numbers(a, b):
    return a + b

result = add_numbers(5, 3)  # result = 8
\`\`\`

**Your turn**: How would you write a function that multiplies two numbers? 🤔`
  }

  if (lowerInput.match(/recursion|recursive/)) {
    return `**Recursion** is powerful but can be tricky!

**Real-World Analogy**: 
Recursion is like **Russian nesting dolls** (matryoshka). Each doll contains a smaller doll with the same structure. You open one → find a smaller one → open it → until you reach the smallest doll that can't be opened (base case).

**Key Components**:
1. **Base Case**: Stopping condition (smallest doll)
2. **Recursive Case**: Function calls itself with smaller input

**Classic Example - Factorial**:
\`\`\`python
def factorial(n):
    if n == 0 or n == 1:  # Base case
        return 1
    return n * factorial(n-1)  # Recursive case
\`\`\`

**How it works**:
- factorial(5) = 5 × factorial(4)
- factorial(4) = 4 × factorial(3)
- ... until ...
- factorial(1) = 1 (base case)

**Critical question**: Why is the base case essential? What happens without it? 🤔`
  }

  // Generic response for any topic
  return `Let's explore **${input}** in ${subject}!

**Breaking it down**:
This concept is fundamental to understanding ${subject}. Let me guide you through it step by step.

**Core Idea**:
${input} is a way to solve problems or understand phenomena in ${subject}. It's built on specific principles that make it useful and applicable.

**To understand this better**:
1. First, we need to know **why** this concept exists
2. Then, we'll look at the **key components** that make it work
3. Finally, we'll see **practical examples**

**What specific aspect of ${input} would you like to dive into first?** 
- The basic definition?
- How it works?
- Practical applications?
- Common examples?

Let me know and I'll explain it in detail! 🤔`
}

// ============================================
// SMART QUIZ MODE
// ============================================
function generateSmartQuiz(input: string, subject: string, lowerInput: string): string {
  if (lowerInput.match(/integral|integration/)) {
    return `Let's test your understanding of **integrals**! 📝

**Question:**
Given the function f(x) = 3x² + 2x, find the indefinite integral.

**Options:**
A) x³ + x² + C
B) 3x³ + 2x² + C  
C) x³ + x²
D) 6x + 2

Please answer with the letter (A/B/C/D) and explain your reasoning! 🎯`
  }

  if (lowerInput.match(/derivative|differentiation/)) {
    return `Let's test your understanding of **derivatives**! 📝

**Question:**
Find the derivative of f(x) = 4x³ - 2x² + 5x - 1

**Options:**
A) 12x² - 4x + 5
B) 12x² - 2x + 5
C) 4x² - 2x + 5
D) 12x³ - 4x² + 5x

Please answer with the letter (A/B/C/D) and explain your reasoning! 🎯`
  }

  if (lowerInput.match(/array|list/)) {
    return `Let's test your understanding of **arrays**! 📝

**Question:**
Consider this code:
\`\`\`python
arr = [10, 20, 30, 40, 50]
result = arr[1] + arr[3]
\`\`\`

What is the value of \`result\`?

**Options:**
A) 30
B) 50
C) 60
D) 70

Please answer with the letter (A/B/C/D) and explain why! 🎯`
  }

  if (lowerInput.match(/loop|for|while/)) {
    return `Let's test your understanding of **loops**! 📝

**Question:**
What will this code output?
\`\`\`python
total = 0
for i in range(1, 5):
    total += i
print(total)
\`\`\`

**Options:**
A) 5
B) 10
C) 15
D) 20

Please answer with the letter (A/B/C/D) and explain the process! 🎯`
  }

  if (lowerInput.match(/recursion|recursive/)) {
    return `Let's test your understanding of **recursion**! 📝

**Question:**
What is the output of this recursive function?
\`\`\`python
def mystery(n):
    if n <= 1:
        return 1
    return n + mystery(n-1)

print(mystery(4))
\`\`\`

**Options:**
A) 4
B) 8
C) 10
D) 16

Please answer with the letter (A/B/C/D) and trace through the recursion! 🎯`
  }

  return `Let's test your understanding of **${input}**! 📝

**Question:**
Explain in your own words: What is the main concept of ${input} and why is it important in ${subject}?

**Evaluation Criteria:**
- Define the concept in your own words
- Provide at least 1 practical application
- Explain its importance or benefits

Please answer thoroughly! I'll evaluate your understanding. 🎯`
}

// ============================================
// SMART EVALUATION
// ============================================
function generateSmartEvaluation(answer: string, _question: string): string {
  const lowerAnswer = answer.toLowerCase()
  
  // Check if answer contains explanation
  const hasExplanation = answer.length > 50
  const hasReasoning = lowerAnswer.match(/because|karena|sebab|reason|since/)
  
  let score = 50
  let feedback = ''
  
  // Scoring logic
  if (hasExplanation && hasReasoning) {
    score = 90
    feedback = 'Excellent! You showed solid understanding. Your explanation demonstrates you not only memorized but truly understand the concept.'
  } else if (hasExplanation) {
    score = 75
    feedback = 'Good! You provided a detailed answer. Try to include more reasoning about WHY your answer is correct.'
  } else if (hasReasoning) {
    score = 70
    feedback = 'You have the right reasoning, but try to elaborate more. Show your complete thought process.'
  } else {
    score = 60
    feedback = 'Your answer is on the right track, but needs more detail. Don\'t just give a short answer — show your understanding with explanation.'
  }

  return `🎯 **Score**: ${score}/100

💡 **Evaluation**: 
${feedback}

📖 **Ideal Answer**: 
A perfect answer should include:
- Clear definition or solution
- Step-by-step reasoning
- Explanation of WHY it's correct
- Connection to underlying concepts

**Tip**: Always explain in your own words, not just copy definitions. That shows true understanding! 💪

Want to try another question or move to a different topic?`
}

// ============================================
// SMART SUMMARY MODE
// ============================================
function generateSmartSummary(input: string, subject: string, lowerInput: string): string {
  if (lowerInput.match(/integral|integration/)) {
    return `🔹 **TL;DR**: 
Integration is a mathematical operation to calculate accumulation or area under a curve — the reverse of differentiation.

📌 **Key Concepts**:
- **Indefinite Integral**: ∫f(x)dx = F(x) + C (result + constant)
- **Definite Integral**: ∫[a,b]f(x)dx = F(b) - F(a) (exact result, no C)
- **Power Rule**: ∫xⁿdx = (xⁿ⁺¹)/(n+1) + C
- **Integral = Anti-derivative**: If F'(x) = f(x), then ∫f(x)dx = F(x) + C
- **Applications**: Calculate area, volume, distance from velocity

🧠 **Mnemonic/Cheat Sheet**: 
"**Add Power, Divide by Power**" — for integral of xⁿ, add 1 to power to get n+1, then divide by that new power.

⚠️ **Common Pitfalls**:
- Forgetting to add constant C in indefinite integrals
- Wrong order in definite integrals (must be F(b) - F(a), not reversed)`
  }

  if (lowerInput.match(/derivative|differentiation/)) {
    return `🔹 **TL;DR**: 
Derivatives measure the rate of change of a function — how fast something is changing at any given point.

📌 **Key Concepts**:
- **Definition**: Instantaneous rate of change
- **Notation**: f'(x), dy/dx, df/dx
- **Power Rule**: d/dx(xⁿ) = n·xⁿ⁻¹
- **Geometric Meaning**: Slope of tangent line at a point
- **Applications**: Velocity, acceleration, optimization, curve sketching

🧠 **Mnemonic/Cheat Sheet**: 
"**Bring Down, Subtract One**" — for xⁿ, bring down the power (multiply by n), then subtract 1 from power.

⚠️ **Common Pitfalls**:
- Forgetting to multiply by the original power
- Confusing derivative with integral (they're opposites!)`
  }

  if (lowerInput.match(/array|list/)) {
    return `🔹 **TL;DR**: 
Arrays are data structures that store collections of elements of the same type in sequential order, accessed using indices (starting from 0).

📌 **Key Concepts**:
- **Zero-Based Indexing**: First element is at index 0, not 1
- **O(1) Access**: Accessing elements by index is very fast (constant time)
- **Fixed/Dynamic Size**: Depends on language (C arrays are fixed, Python lists are dynamic)
- **Contiguous Memory**: Elements stored sequentially in memory
- **Common Operations**: Insert, delete, search, sort, traverse

🧠 **Mnemonic/Cheat Sheet**: 
"**Zero-Based Indexing**" — Always remember: first index = 0. So an array with 5 elements has indices 0-4, not 1-5!

⚠️ **Common Pitfalls**:
- Index out of bounds (accessing non-existent index)
- Forgetting that indexing starts at 0, not 1`
  }

  if (lowerInput.match(/loop|iteration/)) {
    return `🔹 **TL;DR**: 
Loops are control structures for repeating code blocks multiple times, either with fixed iterations (for) or condition-based (while).

📌 **Key Concepts**:
- **For Loop**: Use when you know how many iterations
- **While Loop**: Use when repeating until a condition is met
- **Loop Control**: break (exit loop), continue (skip iteration)
- **Nested Loops**: Loops inside loops (watch complexity!)
- **Infinite Loop**: Loop that never stops (common bug!)

🧠 **Mnemonic/Cheat Sheet**: 
"**For = Fixed, While = Wait**" — Use FOR when iterations are FIXED/known. Use WHILE when you WAIT for a condition.

⚠️ **Common Pitfalls**:
- Infinite loops because while condition is always true
- Off-by-one errors (looping one time too many or too few)`
  }

  if (lowerInput.match(/recursion|recursive/)) {
    return `🔹 **TL;DR**: 
Recursion is a technique where a function calls itself to break large problems into smaller sub-problems until reaching a base case.

📌 **Key Concepts**:
- **Base Case**: Stopping condition (must have!)
- **Recursive Case**: Function calls itself with smaller input
- **Call Stack**: Each call is stored on the stack
- **Divide & Conquer**: Break big problems into smaller ones
- **Alternative to Loops**: Many recursive solutions can be iterative

🧠 **Mnemonic/Cheat Sheet**: 
"**Base Before Recurse**" — Always check base case first before recursive call. No base case = infinite recursion!

⚠️ **Common Pitfalls**:
- Missing base case → stack overflow
- Too deep recursion → stack overflow
- Inefficient (e.g., recursive fibonacci without memoization)`
  }

  if (lowerInput.match(/function|method/)) {
    return `🔹 **TL;DR**: 
Functions are reusable blocks of code that take inputs (parameters), perform operations, and return outputs.

📌 **Key Concepts**:
- **Parameters**: Inputs to the function
- **Return Value**: Output from the function
- **Scope**: Variables inside function are local
- **Reusability**: Write once, use many times
- **Modularity**: Break complex programs into manageable pieces

🧠 **Mnemonic/Cheat Sheet**: 
"**Input → Process → Output**" — Functions take input, process it, and return output. Like a machine!

⚠️ **Common Pitfalls**:
- Forgetting to return a value
- Modifying global variables inside functions (side effects)`
  }

  return `🔹 **TL;DR**: 
${input} is a fundamental concept in ${subject} used to solve problems or understand specific phenomena.

📌 **Key Concepts**:
- Definition: Brief explanation of what ${input} is
- Key components: Important elements that make up the concept
- How it works: Process or mechanism behind it
- Applications: Practical uses in real world
- Relationships: How it connects to other concepts in ${subject}

🧠 **Mnemonic/Cheat Sheet**: 
Remember this concept with: [A quick way to remember or pattern to recognize]

⚠️ **Common Pitfalls**:
- Mistake #1: Common misconception
- Mistake #2: Typical implementation error`
}
