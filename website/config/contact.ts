// set NEXT_PUBLIC_CONTACT_PHONE and NEXT_PUBLIC_CONTACT_ADDRESS in .env.local
export const contactConfig = {
  email: "contact@saksham.ai",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "+91 999 999 9999",
  address: process.env.NEXT_PUBLIC_CONTACT_ADDRESS ?? "Tech Hub, Bhayander, India",
  hours: "Mon-Fri, 9am - 6pm IST",
}
