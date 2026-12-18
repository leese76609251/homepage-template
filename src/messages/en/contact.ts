import type { Messages } from "..";

export const contact: Messages["contact"] = {
  description: "Leave us a message and our team will get back to you promptly.",
  info: {
    title: "From consultation\nto partnership",
    description: "Send us your inquiry and a member of our team will contact you within two business days.",
    labels: { tel: "Phone", email: "Email", businessHours: "Business hours" },
  },
  form: {
    fields: {
      type: { label: "Inquiry type", placeholder: "Select an inquiry type" },
      company: { label: "Company", placeholder: "Enter your company name" },
      name: { label: "Name", placeholder: "Enter your name" },
      phone: { label: "Phone", placeholder: "+82-10-0000-0000" },
      email: { label: "Email", placeholder: "example@company.com" },
      title: { label: "Subject", placeholder: "Enter a subject" },
      message: { label: "Message", placeholder: "Please describe your inquiry in detail." },
    },
    privacy: [
      "Information collected: company, name, phone number, email address",
      "Purpose: to review and respond to your inquiry",
      "Retention period: one year after your inquiry has been resolved",
    ],
    agree: "I agree to the collection and use of my personal information. (Required)",
    submit: "Submit inquiry",
    submitting: "Submitting…",
    done: {
      title: "Your inquiry has been received.",
      description: "A member of our team will reply using the contact details you provided within two business days.",
      again: "Submit another inquiry",
    },
    errors: {
      type: "Please select an inquiry type.",
      companyMax: "Company name must be {max} characters or fewer.",
      name: "Please enter your name.",
      nameMax: "Name must be {max} characters or fewer.",
      phone: "Please enter your phone number.",
      phoneInvalid: "Please enter a valid phone number. (e.g. +82-10-1234-5678)",
      email: "Please enter your email address.",
      emailInvalid: "Please enter a valid email address. (e.g. name@company.com)",
      title: "Please enter a subject.",
      titleMax: "Subject must be {max} characters or fewer.",
      message: "Please enter your message.",
      messageMax: "Message must be {max} characters or fewer.",
      agree: "Please agree to the collection and use of your personal information.",
      saveFailed: "We couldn't submit your inquiry due to a temporary error. Please try again later.",
    },
  },
};
