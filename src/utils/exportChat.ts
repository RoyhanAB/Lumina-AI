import jsPDF from 'jspdf'

interface Message {
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export function exportToMarkdown(messages: Message[], subject: string, mode: string): void {
  let markdown = `# Lumina Study Session\n\n`
  markdown += `**Subject:** ${subject}\n`
  markdown += `**Mode:** ${mode}\n`
  markdown += `**Date:** ${new Date().toLocaleDateString()}\n\n`
  markdown += `---\n\n`

  messages.forEach((msg, index) => {
    const role = msg.role === 'user' ? '👤 You' : '✨ Lumina'
    markdown += `### ${role}\n\n`
    markdown += `${msg.content}\n\n`
    if (index < messages.length - 1) {
      markdown += `---\n\n`
    }
  })

  const blob = new Blob([markdown], { type: 'text/markdown' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `lumina-chat-${Date.now()}.md`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export function exportToText(messages: Message[], subject: string, mode: string): void {
  let text = `Lumina Study Session\n\n`
  text += `Subject: ${subject}\n`
  text += `Mode: ${mode}\n`
  text += `Date: ${new Date().toLocaleDateString()}\n\n`
  text += `${'='.repeat(50)}\n\n`

  messages.forEach((msg, index) => {
    const role = msg.role === 'user' ? 'You' : 'Lumina'
    text += `${role}:\n${msg.content}\n\n`
    if (index < messages.length - 1) {
      text += `${'-'.repeat(50)}\n\n`
    }
  })

  const blob = new Blob([text], { type: 'text/plain' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `lumina-chat-${Date.now()}.txt`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export function exportToPDF(messages: Message[], subject: string, mode: string): void {
  const pdf = new jsPDF()
  const pageWidth = pdf.internal.pageSize.getWidth()
  const pageHeight = pdf.internal.pageSize.getHeight()
  const margin = 20
  const maxWidth = pageWidth - 2 * margin
  let yPosition = margin

  // Title
  pdf.setFontSize(20)
  pdf.setFont('helvetica', 'bold')
  pdf.text('Lumina Study Session', margin, yPosition)
  yPosition += 10

  // Metadata
  pdf.setFontSize(10)
  pdf.setFont('helvetica', 'normal')
  pdf.text(`Subject: ${subject}`, margin, yPosition)
  yPosition += 6
  pdf.text(`Mode: ${mode}`, margin, yPosition)
  yPosition += 6
  pdf.text(`Date: ${new Date().toLocaleDateString()}`, margin, yPosition)
  yPosition += 15

  // Messages
  messages.forEach((msg) => {
    const role = msg.role === 'user' ? 'You' : 'Lumina'
    
    // Check if we need a new page
    if (yPosition > pageHeight - 40) {
      pdf.addPage()
      yPosition = margin
    }

    // Role
    pdf.setFontSize(12)
    pdf.setFont('helvetica', 'bold')
    pdf.text(role + ':', margin, yPosition)
    yPosition += 8

    // Content
    pdf.setFontSize(10)
    pdf.setFont('helvetica', 'normal')
    const lines = pdf.splitTextToSize(msg.content, maxWidth)
    
    lines.forEach((line: string) => {
      if (yPosition > pageHeight - 20) {
        pdf.addPage()
        yPosition = margin
      }
      pdf.text(line, margin, yPosition)
      yPosition += 6
    })

    yPosition += 10
  })

  pdf.save(`lumina-chat-${Date.now()}.pdf`)
}
