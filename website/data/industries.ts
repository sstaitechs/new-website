export const industryData = {
  retail: {
    title: "AI for Retail",
    subtitle: "Transform customer experience and inventory with intelligent automation.",
    description:
      "AI-powered demand forecasting, personalized recommendations, and smart inventory management tailored for Indian retail SMEs.",
    features: [
      "Demand forecasting & inventory optimization",
      "Personalized customer recommendations",
      "AI-powered chatbots for 24/7 support",
      "Sentiment analysis on customer feedback",
      "Smart pricing and promotion insights",
    ],
    benefits:
      "Reduce stock-outs by 40% and increase customer retention with personalized AI-driven experiences.",
  },
  manufacturing: {
    title: "AI for Manufacturing",
    subtitle: "Optimize production, predict maintenance, and reduce downtime.",
    description:
      "Predictive maintenance, quality control automation, and production optimization for manufacturing SMEs.",
    features: [
      "Predictive maintenance and downtime reduction",
      "Quality control automation",
      "Production scheduling optimization",
      "Supply chain visibility",
      "Defect detection with computer vision",
    ],
    benefits:
      "Cut unplanned downtime by 30% and improve product quality with AI-powered insights.",
  },
  "health-care": {
    title: "AI for Health Care",
    subtitle: "Enhance patient engagement and operational efficiency.",
    description:
      "AI-driven appointment scheduling, patient communication, and administrative automation for healthcare providers.",
    features: [
      "Intelligent appointment scheduling",
      "Patient query automation",
      "Medical record summarization",
      "Follow-up and reminder automation",
      "Compliance and documentation support",
    ],
    benefits:
      "Free up staff time for patient care while improving scheduling efficiency and patient satisfaction.",
  },
  "banking-financial": {
    title: "AI for Banking & Financial Services",
    subtitle: "Smarter lending, fraud detection, and customer service.",
    description:
      "Credit risk assessment, fraud detection, and automated customer support for financial institutions.",
    features: [
      "Credit scoring and risk assessment",
      "Fraud detection and prevention",
      "Customer query automation",
      "Document processing and KYC",
      "Personalized financial recommendations",
    ],
    benefits:
      "Accelerate loan processing and reduce fraud while delivering faster, smarter customer service.",
  },
  telecom: {
    title: "AI for Telecom",
    subtitle: "Improve network performance and customer experience.",
    description:
      "Network optimization, churn prediction, and AI-powered customer support for telecom operators.",
    features: [
      "Churn prediction and retention",
      "Network traffic optimization",
      "AI-powered support automation",
      "Troubleshooting and diagnostics",
      "Customer satisfaction analytics",
    ],
    benefits:
      "Reduce customer churn and improve first-contact resolution with intelligent automation.",
  },
} as const

// Simplified industries for home page
export const industries = [
  {
    title: "Healthcare",
    gradient: "from-blue-400 to-blue-600",
    href: "/industries/healthcare",
    description: "Improve patient care, streamline operations, and enhance diagnostics with AI-driven health tech solutions.",
    image: "/images/industries/healthcare.jpg"  // use your provided image here
  },
  {
    title: "Manufacturing",
    gradient: "from-cyan-400 to-cyan-700",
    href: "/industries/manufacturing",
    description: "Optimize production, predict maintenance needs, and improve quality control with AI and IoT integration.",
    image: "/images/industries/manufacturing.jpg"
  },
  {
    title: "Professional Services",
    gradient: "from-gray-300 to-gray-600",
    href: "/industries/professional-services",
    description: "Enhance service delivery, improve client engagement, and automate administrative tasks with intelligent solutions.",
    image: "/images/industries/professional-services.jpg"
  },
  {
    title: "Retail",
    gradient: "from-amber-400 to-amber-700",
    href: "/industries/retail",
    description: "Personalize customer experience, optimize inventory, and boost sales with AI-powered retail technology.",
    image: "/images/industries/retail.jpg"
  }
]
