// Simulated Authentication Service

export async function loginUser(data) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,

        user: {
          id: 1,
          name: 'Advocate Raj Sharma',
          email: data.email,
          role: 'Lawyer',
        },

        token: 'nyaya-ai-token',
      })
    }, 1000)
  })
}

export async function logoutUser() {
  return {
    success: true,
  }
}