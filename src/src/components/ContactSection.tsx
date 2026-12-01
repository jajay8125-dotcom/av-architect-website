import React, { useEffect, useState } from 'react';
import {
  ContactFormData,
  ServiceItem,
  PortfolioProject,
  AIDesignAdvisorResponse,
} from '../types';

import {
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageSquare,
  Send,
  CheckCircle2,
  Upload,
  Sparkles,
  X,
} from 'lucide-react';

interface ContactSectionProps {
  prefilledService?: ServiceItem | null;
  prefilledProject?: PortfolioProject | null;
  prefilledAIData?: AIDesignAdvisorResponse | null;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  prefilledService,
  prefilledProject,
  prefilledAIData,
}) => {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    email: '',
    phone: '',
    serviceType: prefilledService?.title || '',
    plotSizeSqFt: prefilledProject
      ? `${prefilledProject.areaSqFt} Sq Ft`
      : '',
    budgetRange: '',
    timeline: '',
    message: '',
    preferredContact: 'whatsapp',
  });

  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(
    null
  );

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState(false);

  const updateField = (
    field: keyof ContactFormData,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  useEffect(() => {
    if (prefilledService) {
      setFormData((prev) => ({
        ...prev,
        serviceType: prefilledService.title,
      }));
    }

    if (prefilledProject) {
      setFormData((prev) => ({
        ...prev,
        serviceType:
          prefilledProject.category === '2d-floorplan'
            ? '2D Architectural Floor Plans'
            : '3D House Interior & Exterior Designs',
        plotSizeSqFt: `${prefilledProject.areaSqFt} Sq Ft`,
        message: `I'm interested in a house design similar to your portfolio project "${prefilledProject.title}".`,
      }));
    }

    if (prefilledAIData) {
      setFormData((prev) => ({
        ...prev,
        message: `I generated an AI Layout Plan concept for "${prefilledAIData.recommendationTitle}". Budget: ${prefilledAIData.estimatedCostRange}. Please prepare formal 2D/3D drawings.`,
      }));
    }
  }, [prefilledService, prefilledProject, prefilledAIData]);

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) {
      setUploadedFile(null);
      setUploadedFileName(null);
      return;
    }

    setUploadedFile(file);
    setUploadedFileName(file.name);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setIsSubmitting(true);
    setSubmitSuccess(null);
    setSubmitError(false);

    try {
      const formPayload = new FormData();

      formPayload.append('fullName', formData.fullName);
      formPayload.append('email', formData.email);
      formPayload.append('phone', formData.phone);
      formPayload.append('serviceType', formData.serviceType);
      formPayload.append('plotSizeSqFt', formData.plotSizeSqFt);
      formPayload.append('budgetRange', formData.budgetRange);
      formPayload.append('timeline', formData.timeline);
      formPayload.append('message', formData.message);
      formPayload.append(
        'preferredContact',
        formData.preferredContact
      );

      if (uploadedFile) {
        formPayload.append('file', uploadedFile);
      }

      let res: Response | null = null;
      let data: any = null;

      try {
        res = await fetch('/api/contact', {
          method: 'POST',
          body: formPayload,
        });
        data = await res.json();
      } catch {
        // Server not available (e.g. static hosting): fall back to WhatsApp.
        res = null;
      }

      if (!res || (!res.ok && (res.status === 404 || res.status === 405))) {
        window.open(whatsappUrl, '_blank');
        setSubmitSuccess(
          'WhatsApp khul gaya hai. Apni details bhejne ke liye WhatsApp mein "Send" dabayein.'
        );
        setSubmitError(false);
        return;
      }

      if (!res.ok) {
        throw new Error(
          data.error || 'Failed to submit project inquiry.'
        );
      }

      setSubmitSuccess(
        data.message ||
          'Your project requirement has been submitted successfully!'
      );

      setSubmitError(false);

      setFormData({
        fullName: '',
        email: '',
        phone: '',
        serviceType: '',
        plotSizeSqFt: '',
        budgetRange: '',
        timeline: '',
        message: '',
        preferredContact: 'whatsapp',
      });

      setUploadedFile(null);
      setUploadedFileName(null);
    } catch (error) {
      console.error('Contact form error:', error);

      setSubmitSuccess(
        error instanceof Error
          ? error.message
          : 'Unable to submit your request. Please try again.'
      );

      setSubmitError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const waText = encodeURIComponent(
    `Hello AV Architect!

I would like to discuss a project with you.

Name:
${formData.fullName || 'Not provided'}

Email:
${formData.email || 'Not provided'}

Phone:
${formData.phone || 'Not provided'}

Service / Requirement:
${formData.serviceType || 'Custom architectural requirement'}

Plot / Built-up Area:
${formData.plotSizeSqFt || 'Not provided'}

Budget:
${formData.budgetRange || 'Not decided yet'}

Timeline:
${formData.timeline || 'Flexible'}

Preferred Contact:
${formData.preferredContact.toUpperCase()}

Project Details:
${formData.message || 'I would like to discuss my project requirements.'}

File:
${uploadedFileName || 'No file attached'}

Please let me know the next steps and estimated quotation.`
  );

  const whatsappUrl = `https://wa.me/919053854135?text=${waText}`;

  return (
    <section
      id="contact"
      className="py-24 bg-[#F5F1E8] border-t border-[#D6CCBB] relative text-[#1C1C1A]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#A8895B] font-sans text-xs font-semibold px-3.5 py-1 rounded-full bg-[#A8895B]/10 border border-[#A8895B]/30 uppercase tracking-widest">
            Contact Us & Project Inquiry
          </span>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#1C1C1A] mt-4 tracking-tight">
            Let's Design Your{' '}
            <span className="text-[#A8895B] italic font-serif">
              Dream House
            </span>
          </h2>

          <p className="mt-4 text-[#6F6A60] text-base sm:text-lg font-light leading-relaxed">
            Tell us what you need. You can describe your project in
            your own words, provide your plot details, budget and
            timeline, or upload your site plan or reference file.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* LEFT COLUMN */}

          <div className="lg:col-span-5 space-y-6">

            {/* WhatsApp Box */}

            <div className="bg-[#EDE6D8] p-6 sm:p-8 rounded-2xl border border-[#D6CCBB] shadow-xl space-y-4">

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#A8895B]/10 flex items-center justify-center text-[#A8895B] border border-[#A8895B]/30">
                  <MessageSquare className="w-6 h-6" />
                </div>

                <div>
                  <h3 className="font-serif text-xl font-bold text-[#1C1C1A]">
                    Instant WhatsApp Consultation
                  </h3>

                  <p className="text-xs text-[#A8895B] font-mono uppercase tracking-wider">
                    Fastest response time
                  </p>
                </div>
              </div>

              <p className="text-xs text-[#6F6A60] leading-relaxed font-light">
                Prefer WhatsApp? Fill in whatever information you
                have and click below. Your project details will
                automatically be added to the WhatsApp message.
              </p>

              {/* WhatsApp Preview */}

              <div className="p-3.5 rounded-xl bg-[#F5F1E8] border border-[#D6CCBB] text-[11px] font-mono text-[#A8895B] space-y-1">

                <span className="text-[#6F6A60] block uppercase text-[9px] tracking-widest">
                  Message Preview
                </span>

                <p className="line-clamp-6 whitespace-pre-line">
                  {`Hello AV Architect!

I would like to discuss:
${formData.serviceType || 'My project'}

Plot:
${formData.plotSizeSqFt || 'Not provided'}

Budget:
${formData.budgetRange || 'Not decided yet'}

Requirement:
${formData.message || 'Please contact me to discuss my project.'}`}
                </p>

              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-lg"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>

              <p className="text-center text-[10px] text-[#6F6A60]">
                +91 9053854135
              </p>

            </div>

            {/* Studio Info */}

            <div className="bg-[#EDE6D8] p-6 sm:p-8 rounded-2xl border border-[#D6CCBB] space-y-6">

              <h3 className="font-serif text-xl font-bold text-[#1C1C1A]">
                Freelancer Workstudio
              </h3>

              <div className="space-y-4 text-xs text-[#6F6A60] font-light">

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#A8895B] shrink-0 mt-0.5" />

                  <div>
                    <span className="font-bold text-[#1C1C1A] block uppercase text-[10px] tracking-wider">
                      Location / Base
                    </span>

                    <span>
                      Freelancer Architectural Designer —
                      Hisar City, Haryana, India
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#A8895B] shrink-0 mt-0.5" />

                  <div>
                    <span className="font-bold text-[#1C1C1A] block uppercase text-[10px] tracking-wider">
                      Direct Telephone / WhatsApp
                    </span>

                    <span>
                      +91 9053854135
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#A8895B] shrink-0 mt-0.5" />

                  <div>
                    <span className="font-bold text-[#1C1C1A] block uppercase text-[10px] tracking-wider">
                      Official Email
                    </span>

                    <a
                      href="mailto:jajay8125@gmail.com"
                      className="hover:text-[#A8895B] transition-colors"
                    >
                      jajay8125@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#A8895B] shrink-0 mt-0.5" />

                  <div>
                    <span className="font-bold text-[#1C1C1A] block uppercase text-[10px] tracking-wider">
                      Working Hours
                    </span>

                    <span>
                      Mon - Sat: 9:00 AM - 7:00 PM IST
                    </span>
                  </div>
                </div>

              </div>
            </div>

          </div>

          {/* RIGHT COLUMN */}

          <div className="lg:col-span-7 bg-[#EDE6D8] p-6 sm:p-8 rounded-2xl border border-[#D6CCBB] shadow-xl">

            <div className="mb-6">
              <h3 className="font-serif text-2xl font-bold text-[#1C1C1A]">
                Request a Custom Project Quote
              </h3>

              <p className="text-xs text-[#6F6A60] mt-2 leading-relaxed">
                There are no fixed requirements. Enter only the
                information you know. You can leave optional fields
                blank and explain your complete requirement below.
              </p>
            </div>

            {/* SUCCESS / ERROR */}

            {submitSuccess && (
              <div
                className={`mb-6 p-4 rounded-xl border text-xs flex items-start gap-2 ${
                  submitError
                    ? 'bg-red-500/10 border-red-500/30 text-red-600'
                    : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600'
                }`}
              >
                {submitError ? (
                  <X className="w-5 h-5 shrink-0" />
                ) : (
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                )}

                <span>
                  {submitSuccess}
                </span>
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              {/* NAME + EMAIL */}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div>
                  <label className="block text-xs font-semibold text-[#6F6A60] uppercase tracking-wider mb-1.5">
                    Your Full Name *
                  </label>

                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) =>
                      updateField(
                        'fullName',
                        e.target.value
                      )
                    }
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl bg-[#F5F1E8] border border-[#D6CCBB] text-[#1C1C1A] text-sm focus:outline-none focus:border-[#A8895B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#6F6A60] uppercase tracking-wider mb-1.5">
                    Email Address *
                  </label>

                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      updateField(
                        'email',
                        e.target.value
                      )
                    }
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#F5F1E8] border border-[#D6CCBB] text-[#1C1C1A] text-sm focus:outline-none focus:border-[#A8895B]"
                  />
                </div>

              </div>

              {/* PHONE + SERVICE */}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div>
                  <label className="block text-xs font-semibold text-[#6F6A60] uppercase tracking-wider mb-1.5">
                    Phone / WhatsApp
                  </label>

                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) =>
                      updateField(
                        'phone',
                        e.target.value
                      )
                    }
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full px-4 py-3 rounded-xl bg-[#F5F1E8] border border-[#D6CCBB] text-[#1C1C1A] text-sm focus:outline-none focus:border-[#A8895B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#6F6A60] uppercase tracking-wider mb-1.5">
                    What Do You Need?
                  </label>

                  <select
                    value={formData.serviceType}
                    onChange={(e) =>
                      updateField(
                        'serviceType',
                        e.target.value
                      )
                    }
                    className="w-full px-4 py-3 rounded-xl bg-[#F5F1E8] border border-[#D6CCBB] text-[#1C1C1A] text-sm focus:outline-none focus:border-[#A8895B]"
                  >
                    <option value="">
                      Select or describe below
                    </option>

                    <option value="2D Architectural Floor Plans">
                      2D Architectural Floor Plans
                    </option>

                    <option value="3D House Interior & Exterior Designs">
                      3D House Interior & Exterior Designs
                    </option>

                    <option value="Luxury Bungalow Designs">
                      Luxury Bungalow Designs
                    </option>

                    <option value="SketchUp 3D Modeling Services">
                      SketchUp 3D Modeling Services
                    </option>

                    <option value="Interior Design">
                      Interior Design
                    </option>

                    <option value="Exterior / Elevation Design">
                      Exterior / Elevation Design
                    </option>

                    <option value="Commercial Design">
                      Commercial Design
                    </option>

                    <option value="Renovation / Remodeling">
                      Renovation / Remodeling
                    </option>

                    <option value="Custom Requirement">
                      Custom Requirement
                    </option>
                  </select>
                </div>

              </div>

              {/* PLOT + BUDGET */}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div>
                  <label className="block text-xs font-semibold text-[#6F6A60] uppercase tracking-wider mb-1.5">
                    Plot / Built-up Area
                  </label>

                  <input
                    type="text"
                    value={formData.plotSizeSqFt}
                    onChange={(e) =>
                      updateField(
                        'plotSizeSqFt',
                        e.target.value
                      )
                    }
                    placeholder="Example: 30x50 ft / 1500 sq ft"
                    className="w-full px-4 py-3 rounded-xl bg-[#F5F1E8] border border-[#D6CCBB] text-[#1C1C1A] text-sm focus:outline-none focus:border-[#A8895B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#6F6A60] uppercase tracking-wider mb-1.5">
                    Approx. Budget
                  </label>

                  <input
                    type="text"
                    value={formData.budgetRange}
                    onChange={(e) =>
                      updateField(
                        'budgetRange',
                        e.target.value
                      )
                    }
                    placeholder="Example: ₹50,000 / Flexible"
                    className="w-full px-4 py-3 rounded-xl bg-[#F5F1E8] border border-[#D6CCBB] text-[#1C1C1A] text-sm focus:outline-none focus:border-[#A8895B]"
                  />
                </div>

              </div>

              {/* TIMELINE + CONTACT */}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div>
                  <label className="block text-xs font-semibold text-[#6F6A60] uppercase tracking-wider mb-1.5">
                    Required Timeline
                  </label>

                  <input
                    type="text"
                    value={formData.timeline}
                    onChange={(e) =>
                      updateField(
                        'timeline',
                        e.target.value
                      )
                    }
                    placeholder="Example: 1 week / Flexible"
                    className="w-full px-4 py-3 rounded-xl bg-[#F5F1E8] border border-[#D6CCBB] text-[#1C1C1A] text-sm focus:outline-none focus:border-[#A8895B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#6F6A60] uppercase tracking-wider mb-1.5">
                    Preferred Contact
                  </label>

                  <select
                    value={formData.preferredContact}
                    onChange={(e) =>
                      updateField(
                        'preferredContact',
                        e.target.value
                      )
                    }
                    className="w-full px-4 py-3 rounded-xl bg-[#F5F1E8] border border-[#D6CCBB] text-[#1C1C1A] text-sm focus:outline-none focus:border-[#A8895B]"
                  >
                    <option value="whatsapp">
                      WhatsApp
                    </option>

                    <option value="call">
                      Phone Call
                    </option>

                    <option value="email">
                      Email
                    </option>
                  </select>
                </div>

              </div>

              {/* CUSTOM REQUIREMENT */}

              <div>
                <label className="block text-xs font-semibold text-[#6F6A60] uppercase tracking-wider mb-1.5">
                  Tell Us About Your Project
                </label>

                <textarea
                  rows={8}
                  value={formData.message}
                  onChange={(e) =>
                    updateField(
                      'message',
                      e.target.value
                    )
                  }
                  placeholder={`Tell us anything you want.

For example:

• What type of house or project do you need?
• Number of bedrooms / bathrooms
• Ground floor / first floor / multiple floors
• Plot dimensions
• Vastu requirements
• Parking requirements
• Kitchen requirements
• Interior requirements
• Exterior / elevation requirements
• Preferred design style
• Reference ideas
• Renovation requirements
• Commercial requirements
• Any special requirements

Or simply explain your idea in your own words...`}
                  className="w-full px-4 py-3 rounded-xl bg-[#F5F1E8] border border-[#D6CCBB] text-[#1C1C1A] text-sm focus:outline-none focus:border-[#A8895B] resize-none leading-relaxed"
                />

                <p className="text-[10px] text-[#6F6A60] mt-1.5">
                  Don't worry about technical terms. Just describe
                  what you want in your own words.
                </p>
              </div>

              {/* FILE UPLOAD */}

              <div>
                <label className="block text-xs font-semibold text-[#6F6A60] uppercase tracking-wider mb-1.5">
                  Upload Reference / Site File
                </label>

                <div className="relative border-2 border-dashed border-[#D6CCBB] hover:border-[#A8895B]/50 rounded-xl p-5 text-center bg-[#F5F1E8] cursor-pointer transition-colors">

                  <input
                    type="file"
                    accept="image/*,.pdf,.dwg,.skp"
                    onChange={handleFileChange}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                  />

                  <div className="flex flex-col items-center justify-center gap-2 text-[#6F6A60]">

                    <Upload className="w-6 h-6 text-[#A8895B]" />

                    <span className="text-xs font-medium text-[#1C1C1A]">
                      {uploadedFileName
                        ? `Attached: ${uploadedFileName}`
                        : 'Click to upload your site plan, sketch or reference'}
                    </span>

                    <span className="text-[10px] text-[#6F6A60]">
                      JPG, PNG, PDF, DWG, SKP
                    </span>

                  </div>
                </div>
              </div>

              {/* SUBMIT */}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl bg-[#A8895B] hover:bg-[#B99B6B] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold uppercase tracking-widest text-xs shadow-xl transition-all flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Sparkles className="w-4 h-4 animate-pulse" />

                    <span>
                      Sending Request...
                    </span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />

                    <span>
                      Submit My Project Requirement
                    </span>
                  </>
                )}
              </button>

              <p className="text-center text-[10px] text-[#6F6A60]">
                We will review your requirement and contact you
                with the appropriate next steps and quotation.
              </p>

            </form>
          </div>
        </div>
      </div>
    </section>
  );
};