"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { CheckCircle2 } from "lucide-react"

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState<Record<string, string>>({})
  const [message, setMessage] = useState("")
  const [currentStep, setCurrentStep] = useState(1)

  const [form, setForm] = useState({
    fullName: "",
    companyName: "",
    website: "",
    country: "",
    industry: "",
    email: "",
    phone: "",
    positionTitle: "",
    decisionMaker: "",
    budgetRange: "",
    timeline: "",
    lookingFor: "",
    briefDescription: "",
  })

  const handleInputChange = useCallback((
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }, [])

  const validateStep = useCallback(() => {
    const stepRequired: Record<number, string[]> = {
      1: ["companyName", "country"],
      2: ["fullName", "email"],
      3: ["industry", "positionTitle"],
      4: [],
      5: ["budgetRange"],
    }

    const required = stepRequired[currentStep] || []
    const newErr: Record<string, string> = {}

    for (const field of required) {
      if (!form[field as keyof typeof form] || form[field as keyof typeof form].toString().trim() === "") {
        newErr[field] = "Required"
      }
    }

    if (currentStep === 2 && form.email) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        newErr.email = "Invalid email"
      }
    }

    setErr(newErr)
    return Object.keys(newErr).length === 0
  }, [currentStep, form])

  const nextStep = useCallback(() => {
    if (validateStep()) {
      setCurrentStep(currentStep + 1)
      setErr({})
    }
  }, [currentStep, validateStep])

  const prevStep = useCallback(() => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
      setErr({})
    }
  }, [currentStep])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!validateStep()) return

    setLoading(true)
    setMessage("")

    try {
      const response = await fetch("/api/submitForm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })

      const data = await response.json()

      if (response.ok) {
        setSubmitted(true)
        setForm({
          fullName: "",
          companyName: "",
          website: "",
          country: "",
          industry: "",
          email: "",
          phone: "",
          positionTitle: "",
          decisionMaker: "",
          budgetRange: "",
          timeline: "",
          lookingFor: "",
          briefDescription: "",
        })
        setCurrentStep(1)
      } else {
        setMessage(data.error || "Error submitting form")
      }
    } catch (error) {
      setMessage("Error submitting form. Please try again.")
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="bg-card border-white/5 shadow-2xl">
      <CardHeader className="bg-muted/50 border-b border-white/5 p-8">
        <CardTitle className="text-2xl font-bold italic">AI Requirement Form</CardTitle>
        <CardDescription>
          Step {currentStep} of 5 - Tell us about your AI needs
        </CardDescription>
      </CardHeader>
      <CardContent className="p-8">
        {submitted ? (
          <div className="text-center py-12">
            <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500 animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Thank You!</h3>
            <p className="text-muted-foreground mb-8">
              Your inquiry has been received. Our AI experts will analyze your requirements and reach out shortly.
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSubmitted(false)
                setCurrentStep(1)
              }}
            >
              Submit another inquiry
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Step 1: Company Info */}
            {currentStep === 1 && (
              <>
                <div className="field-container">
                  <label>Company Name *</label>
                  <Input
                    name="companyName"
                    value={form.companyName}
                    onChange={handleInputChange}
                    placeholder="Your company name"
                    className={err.companyName ? "border-destructive" : ""}
                  />
                  {err.companyName && <p className="text-xs text-destructive">{err.companyName}</p>}
                </div>

                <div className="field-container">
                  <label>Website</label>
                  <Input
                    name="website"
                    value={form.website}
                    onChange={handleInputChange}
                    placeholder="https://example.com"
                    type="url"
                  />
                </div>

                <div className="field-container">
                  <label>Country *</label>
                  <Input
                    name="country"
                    value={form.country}
                    onChange={handleInputChange}
                    placeholder="Your country"
                    className={err.country ? "border-destructive" : ""}
                  />
                  {err.country && <p className="text-xs text-destructive">{err.country}</p>}
                </div>
              </>
            )}

            {/* Step 2: Personal Info */}
            {currentStep === 2 && (
              <>
                <div className="field-container">
                  <label>Full Name *</label>
                  <Input
                    name="fullName"
                    value={form.fullName}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    className={err.fullName ? "border-destructive" : ""}
                  />
                  {err.fullName && <p className="text-xs text-destructive">{err.fullName}</p>}
                </div>

                <div className="field-container">
                  <label>Email *</label>
                  <Input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleInputChange}
                    placeholder="john@company.com"
                    className={err.email ? "border-destructive" : ""}
                  />
                  {err.email && <p className="text-xs text-destructive">{err.email}</p>}
                </div>

                <div className="field-container">
                  <label>Phone</label>
                  <Input
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleInputChange}
                    placeholder="+91 00000 00000"
                  />
                </div>
              </>
            )}

            {/* Step 3: Role Info */}
            {currentStep === 3 && (
              <>
                <div className="field-container">
                  <label>Industry *</label>
                  <select
                    name="industry"
                    value={form.industry}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 rounded-md border border-input bg-background"
                  >
                    <option value="">Select industry</option>
                    <option value="Retail">Retail</option>
                    <option value="Manufacturing">Manufacturing</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Finance">Finance</option>
                    <option value="Education">Education</option>
                    <option value="Technology">Technology</option>
                    <option value="Other">Other</option>
                  </select>
                  {err.industry && <p className="text-xs text-destructive">{err.industry}</p>}
                </div>

                <div className="field-container">
                  <label>Position / Title *</label>
                  <select
                    name="positionTitle"
                    value={form.positionTitle}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 rounded-md border border-input bg-background"
                  >
                    <option value="">Select position</option>
                    <option value="CEO / Founder">CEO / Founder</option>
                    <option value="Director / VP">Director / VP</option>
                    <option value="Head of Department">Head of Department</option>
                    <option value="Manager">Manager</option>
                    <option value="Individual Contributor">Individual Contributor</option>
                  </select>
                  {err.positionTitle && <p className="text-xs text-destructive">{err.positionTitle}</p>}
                </div>

                <div className="field-container">
                  <label>Are you a decision maker?</label>
                  <select
                    name="decisionMaker"
                    value={form.decisionMaker}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 rounded-md border border-input bg-background"
                  >
                    <option value="">Select</option>
                    <option value="Yes">Yes</option>
                    <option value="Influencer">Influencer</option>
                    <option value="No">No</option>
                  </select>
                </div>
              </>
            )}

            {/* Step 4: Requirements */}
            {currentStep === 4 && (
              <>
                <div className="field-container">
                  <label>What are you looking for?</label>
                  <select
                    name="lookingFor"
                    value={form.lookingFor}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 rounded-md border border-input bg-background"
                  >
                    <option value="">Select an option</option>
                    <option value="AI Audit">AI Audit</option>
                    <option value="AI Consultancy & Automation">AI Consultancy & Automation</option>
                    <option value="AI Training & Education">AI Training & Education</option>
                    <option value="AI SaaS Solutions">AI SaaS Solutions</option>
                    <option value="AI Outsourcing / Dedicated Team">AI Outsourcing / Dedicated Team</option>
                    <option value="Custom AI Software / Product Development">
                      Custom AI Software / Product Development
                    </option>
                  </select>
                </div>

                <div className="field-container">
                  <label>Brief description of requirement</label>
                  <Textarea
                    name="briefDescription"
                    value={form.briefDescription}
                    onChange={handleInputChange}
                    placeholder="Tell us about your specific AI needs..."
                    className="min-h-[120px]"
                  />
                </div>
              </>
            )}

            {/* Step 5: Budget & Timeline */}
            {currentStep === 5 && (
              <>
                <div className="field-container">
                  <label>Estimated Budget for AI Initiative *</label>
                  <select
                    name="budgetRange"
                    value={form.budgetRange}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 rounded-md border border-input bg-background"
                  >
                    <option value="">Select budget</option>
                    <option value="<$1,000">{"<$1,000"}</option>
                    <option value="$1,000 – $5,000">$1,000 – $5,000</option>
                    <option value="$5,000 – $25,000">$5,000 – $25,000</option>
                    <option value="$25,000+">$25,000+</option>
                  </select>
                  {err.budgetRange && <p className="text-xs text-destructive">{err.budgetRange}</p>}
                </div>

                <div className="field-container">
                  <label>Timeline</label>
                  <select
                    name="timeline"
                    value={form.timeline}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 rounded-md border border-input bg-background"
                  >
                    <option value="">Select timeline</option>
                    <option value="Immediate (0–1 month)">Immediate (0–1 month)</option>
                    <option value="Short term (1–3 months)">Short term (1–3 months)</option>
                    <option value="Medium term (3–6 months)">Medium term (3–6 months)</option>
                  </select>
                </div>
              </>
            )}

            {/* Error/Success Messages */}
            {message && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-600 text-sm">
                {message}
              </div>
            )}

            {/* Navigation Buttons */}
<div className="buttons">
  {currentStep > 1 && (
    <Button type="button" className="btn prev" onClick={prevStep}>
      Previous
    </Button>
  )}

  {currentStep < 5 && (
    <Button type="button" className="btn next" onClick={nextStep}>
      Next
    </Button>
  )}

  {currentStep === 5 && (
    <Button type="submit" className="btn submit-btn" disabled={loading}>
      {loading ? "Submitting..." : "Submit"}
    </Button>
  )}
</div>
          </form>
        )}
      </CardContent>

      <style jsx>{`
        .field-container {
          margin-bottom: 18px;
        }

        .field-container label {
          display: block;
          font-weight: 600;
          margin-bottom: 8px;
          font-size: 14px;
        }

        .buttons {
          display: flex;
          gap: 12px;
          justify-content: flex-end;
          margin-top: 24px;
        }

        .btn {
          padding: 12px 24px;
          font-size: 15px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.2s;
          font-weight: 600;
        }

        .btn.next,
        .btn.submit-btn {
          background: #6366f1;
          color: white;
        }

        .btn.next:hover,
        .btn.submit-btn:hover {
          background: #4f46e5;
          transform: translateY(-2px);
        }

        .btn.prev {
          background: #f3f4f6;
          color: #374151;
        }

        .btn.prev:hover {
          background: #e5e7eb;
        }

        .btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
      `}</style>
    </Card>
  )
}