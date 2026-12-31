// Mock service layer. Replace the bodies with real API calls when a backend is available.
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export async function submitEnquiry(payload) {
  await wait(900)
  return { id: `AMP-${Date.now().toString().slice(-6)}`, ...payload }
}

export async function subscribeToNewsletter(email) {
  await wait(700)
  return { email, subscribed: true }
}
