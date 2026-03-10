export interface JoinFormData {
  name: string
  email: string
  phone: string
  experience: "beginner" | "intermediate" | "advanced" | "competitive"
  message: string
}

export interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
}

// Mock storage for form submissions (in production, use a database)
const formSubmissions = {
  joinApplications: [] as JoinFormData[],
  contactMessages: [] as ContactFormData[],
}

export async function submitJoinApplication(data: JoinFormData): Promise<{ success: boolean; message: string }> {
  try {
    // In production, this would send to an API endpoint or database
    formSubmissions.joinApplications.push(data)
    console.log("Join application submitted:", data)
    return {
      success: true,
      message: "Application submitted successfully! We'll review it and get back to you soon.",
    }
  } catch (error) {
    return {
      success: false,
      message: "Failed to submit application. Please try again.",
    }
  }
}

export async function submitContactMessage(data: ContactFormData): Promise<{ success: boolean; message: string }> {
  try {
    // In production, this would send to an API endpoint or database
    formSubmissions.contactMessages.push(data)
    console.log("Contact message submitted:", data)
    return {
      success: true,
      message: "Message sent successfully! We'll respond as soon as possible.",
    }
  } catch (error) {
    return {
      success: false,
      message: "Failed to send message. Please try again.",
    }
  }
}

export function getFormSubmissions() {
  return formSubmissions
}
