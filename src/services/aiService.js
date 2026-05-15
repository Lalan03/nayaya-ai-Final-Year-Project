// Simulated AI Service

export async function askLegalAI(prompt) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        response: `
AI Analysis Result:

Based on Indian legal provisions and judicial records,
the matter appears to involve contractual obligations
and civil liability.

Suggested Sections:
- Indian Contract Act
- IPC Section 420
- Civil Procedure Code
        `,
      })
    }, 1500)
  })
}