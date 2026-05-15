// Simulated FIR Service

export async function generateFIR(data) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,

        fir: {
          id: Date.now(),
          complainant: data.complainant,
          location: data.location,
          description: data.description,
          status: 'Pending',
        },
      })
    }, 1200)
  })
}

export async function fetchFIRs() {
  return [
    {
      id: 1,
      title: 'Cyber Fraud FIR',
      date: '15 May 2026',
      status: 'Pending',
    },

    {
      id: 2,
      title: 'Property Dispute FIR',
      date: '12 May 2026',
      status: 'Approved',
    },
  ]
}