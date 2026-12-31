import { ref } from 'vue'

// Shared state so any CTA can preselect a topic in the contact form.
const topic = ref('General enquiry')

export function useEnquiryTopic() {
  const enquireAbout = (value) => {
    topic.value = value
    document.getElementById('contact')?.scrollIntoView()
  }
  return { topic, enquireAbout }
}
