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

const MAX_FILE_SIZE = 10 * 1024 * 1024;

const inputClass =
  'w-full px-4 py-3 rounded-xl bg-[#F5F1E8] border border-[#D6CCBB] text-[#1C1C1A] text-sm focus:outline-none focus:border-[#A8895B] focus:ring-2 focus:ring-[#A8895B]/20';

const labelClass =
  'block text-xs font-semibold text-[#6F6A60] uppercase tracking-wider mb-1.5';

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
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);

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

  // Update form when a service, project or AI concept is selected.
  useEffect(() => {
    setFormData((prev) => {
      const updated = { ...prev };

      if (prefilledService) {
        updated.serviceType = prefilledService.title;
      }

      if (prefilledProject) {
        const categoryServices: Record<string, string> = {
          '2d-floorplan': '2D Architectural Floor Plans',
          '3d-render': '3D House Interior & Exterior Designs',
          bungalow: 'Luxury Bungalow Designs',
          sketchup: 'SketchUp 3D Modeling Services',
        };

        updated.serviceType =
          categoryServices[prefilledProject.category] ||
          prefilledProject.category;

        updated.plotSizeSqFt =
          `${prefilledProject.areaSqFt} Sq Ft`;

        updated.message =
          `I'm interested in a house design similar to your portfolio project "${prefilledProject.title}".`;
      }

      if (prefilledAIData) {
        updated.message =
          `I generated an AI Layout Plan concept for "${prefilledAIData.recommendationTitle}". Budget: ${prefilledAIData.estimatedCostRange}. Please prepare formal 2D/3D drawings.`;
      }

      return updated;
    });
  }, [prefilledService, prefilledProject, prefilledAIData]);

  // File validation
  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) {
      setUploadedFile(null);
      setUploadedFileName(null);
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setSubmitSuccess('File size must be less than 10 MB.');
      setSubmitError(true);
      e.target.value = '';
      return;
    }

    setSubmitSuccess(null);
    setSubmitError(false);

    setUploadedFile(file);
    setUploadedFileName(file.name);
  };

  // WhatsApp message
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

  const whatsappUrl =
    `https://wa.me/919053854135?text=${waText}`;

  // Submit contact form
  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmitSuccess(null);
    setSubmitError(false);

    const cleanName = formData.fullName.trim();
    const cleanEmail = formData.email.trim();
    const cleanMessage = formData.message.trim();

    if (!cleanName || !cleanEmail) {
      setSubmitSuccess('Please enter your name and email address.');
      setSubmitError(true);
      setIsSubmitting(false);
      return;
    }

    if (uploadedFile && uploadedFile.size > MAX_FILE_SIZE) {
      setSubmitSuccess('File size must be less than 10 MB.');
      setSubmitError(true);
      setIsSubmitting(false);
      return;
    }

    if (formData.preferredContact === 'whatsapp') {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      setSubmitSuccess('WhatsApp opened. Please review and send your enquiry.');
      setSubmitError(false);
      setIsSubmitting(false);
      return;
    }

    if (formData.preferredContact === 'call') {
      window.location.href = 'tel:+919053854135';
      setSubmitSuccess('Opening phone dialer...');
      setSubmitError(false);
      setIsSubmitting(false);
      return;
    }

    try {
      const formPayload = new FormData();

      formPayload.append('fullName', cleanName);
      formPayload.append('email', cleanEmail);
      formPayload.append('phone', formData.phone.trim());
      formPayload.append('serviceType', formData.serviceType);
      formPayload.append('plotSizeSqFt', formData.plotSizeSqFt);
      formPayload.append('budgetRange', formData.budgetRange);
      formPayload.append('timeline', formData.timeline);
      formPayload.append('message', cleanMessage);
      formPayload.append(
        'preferredContact',
        formData.preferredContact
      );

      if (uploadedFile) {
        formPayload.append('file', uploadedFile);
      }

      let response: Response;

      try {
        response = await fetch('/api/contact', {
          method: 'POST',
          body: formPayload,
        });
      } catch {
        throw new Error('Unable to connect to the contact server. Please try again.');
      }

      if (response.status === 404 || response.status === 405) {
        throw new Error('Contact API is unavailable. Please try again later.');
      }

      let data: { message?: string; error?: string } = {};

      try {
        data = await response.json();
      } catch {
        throw new Error('Invalid response from server. Please try again.');
      }

      if (!response.ok) {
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

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-24 bg-[#F5F1E8] border-t border-[#D6CCBB] relative text-[#1C1C1A]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}

        <div className="text-center max-w-3xl mx-auto mb-16">

          <span className="text-[#A8895B] font-sans text-xs font-semibold px-3.5 py-1 rounded-full bg-[#A8895B]/10 border border-[#A8895B]/30 uppercase tracking-widest">
            Contact Us & Project Inquiry
          </span>

          <h2
            id="contact-heading"
            className="font-serif text-3xl sm:text-5xl font-bold text-[#1C1C1A] mt-4 tracking-tight"
          >
            Let's Design Your{' '}
            <span className="text-[#A8895B] italic font-serif">
              Dream House
            </span>
          </h2>

          <p className="mt-4 text-[#6F6A60] text-base sm:text-lg font-light leading-relaxed">
            Looking for 2D floor plans, 3D house elevations,
            bungalow designs or interior design in Hisar, Haryana?
            Share your project requirements, plot details and
            reference files with AV Architect.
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
                    WhatsApp Project Inquiry
                  </h3>

                  <p className="text-xs text-[#A8895B] font-mono uppercase tracking-wider">
                    Discuss Your Requirements
                  </p>
                </div>

              </div>

              <p className="text-xs text-[#6F6A60] leading-relaxed font-light">
                Prefer WhatsApp? Your project details will be
                added automatically to a message that you can
                review and send.
              </p>

              {/* WhatsApp Preview */}

              <div className="p-3.5 rounded-xl bg-[#F5F1E8] border border-[#D6CCBB] text-[11px] font-mono text-[#A8895B] space-y-1">

                <span className="text-[#6F6A60] block uppercase text-[9px] tracking-widest">
                  Message Preview
                </span>

                <p className="line-clamp-6 whitespace-pre-line break-words">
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
                aria-label="Contact AV Architect on WhatsApp"
                className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-lg"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>

              <p className="text-center text-[10px] text-[#6F6A60]">
                +91 9053854135
              </p>

            </div>

            {/* Studio Information */}

            <div className="bg-[#EDE6D8] p-6 sm:p-8 rounded-2xl border border-[#D6CCBB] space-y-6">

              <h3 className="font-serif text-xl font-bold text-[#1C1C1A]">
                Contact AV Architect
              </h3>

              <div className="space-y-4 text-xs text-[#6F6A60] font-light">

                {/* Location */}

                <div className="flex items-start gap-3">

                  <MapPin className="w-5 h-5 text-[#A8895B] shrink-0 mt-0.5" />

                  <div>
                    <span className="font-bold text-[#1C1C1A] block uppercase text-[10px] tracking-wider">
                      Location
                    </span>

                    <span>
                      Hisar, Haryana, India
                    </span>
                  </div>

                </div>

                {/* Phone */}

                <div className="flex items-start gap-3">

                  <Phone className="w-5 h-5 text-[#A8895B] shrink-0 mt-0.5" />

                  <div>
                    <span className="font-bold text-[#1C1C1A] block uppercase text-[10px] tracking-wider">
                      Phone / WhatsApp
                    </span>

                    <a
                      href="tel:+919053854135"
                      className="hover:text-[#A8895B] transition-colors"
                    >
                      +91 9053854135
                    </a>
                  </div>

                </div>

                {/* Email */}

                <div className="flex items-start gap-3">

                  <Mail className="w-5 h-5 text-[#A8895B] shrink-0 mt-0.5" />

                  <div>
                    <span className="font-bold text-[#1C1C1A] block uppercase text-[10px] tracking-wider">
                      Email
                    </span>

                    <a
                      href="mailto:jajay8125@gmail.com"
                      className="hover:text-[#A8895B] transition-colors"
                    >
                      jajay8125@gmail.com
                    </a>
                  </div>

                </div>

                {/* Working Hours */}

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
                Share your requirements for architectural
                planning, 2D drawings, 3D elevation or interior
                design. Optional fields can be left blank.
              </p>

            </div>

            {/* Success / Error Message */}

            {submitSuccess && (

              <div
                className={`mb-6 p-4 rounded-xl border text-xs flex items-start gap-2 ${
                  submitError
                    ? 'bg-red-500/10 border-red-500/30 text-red-600'
                    : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600'
                }`}
                role="status"
                aria-live="polite"
              >

                {submitError ? (
                  <X className="w-5 h-5 shrink-0" />
                ) : (
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                )}

                <span>{submitSuccess}</span>

              </div>

            )}

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              {/* Name + Email */}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div>

                  <label
                    htmlFor="contact-name"
                    className={labelClass}
                  >
                    Your Full Name *
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    required
                    maxLength={100}
                    autoComplete="name"
                    value={formData.fullName}
                    onChange={(e) =>
                      updateField('fullName', e.target.value)
                    }
                    placeholder="Your name"
                    className={inputClass}
                  />

                </div>

                <div>

                  <label
                    htmlFor="contact-email"
                    className={labelClass}
                  >
                    Email Address *
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    required
                    maxLength={150}
                    autoComplete="email"
                    value={formData.email}
                    onChange={(e) =>
                      updateField('email', e.target.value)
                    }
                    placeholder="your@email.com"
                    className={inputClass}
                  />

                </div>

              </div>

              {/* Phone + Service */}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div>

                  <label
                    htmlFor="contact-phone"
                    className={labelClass}
                  >
                    Phone / WhatsApp
                  </label>

                  <input
                    id="contact-phone"
                    type="tel"
                    autoComplete="tel"
                    maxLength={20}
                    value={formData.phone}
                    onChange={(e) =>
                      updateField('phone', e.target.value)
                    }
                    placeholder="+91 XXXXX XXXXX"
                    className={inputClass}
                  />

                </div>

                <div>

                  <label
                    htmlFor="contact-service"
                    className={labelClass}
                  >
                    What Do You Need?
                  </label>

                  <select
                    id="contact-service"
                    value={formData.serviceType}
                    onChange={(e) =>
                      updateField('serviceType', e.target.value)
                    }
                    className={inputClass}
                  >

                    <option value="">
                      Select a Service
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

              {/* Plot + Budget */}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div>

                  <label
                    htmlFor="contact-area"
                    className={labelClass}
                  >
                    Plot / Built-up Area
                  </label>

                  <input
                    id="contact-area"
                    type="text"
                    maxLength={100}
                    value={formData.plotSizeSqFt}
                    onChange={(e) =>
                      updateField('plotSizeSqFt', e.target.value)
                    }
                    placeholder="Example: 30x50 ft / 1500 sq ft"
                    className={inputClass}
                  />

                </div>

                <div>

                  <label
                    htmlFor="contact-budget"
                    className={labelClass}
                  >
                    Approx. Budget
                  </label>

                  <input
                    id="contact-budget"
                    type="text"
                    maxLength={100}
                    value={formData.budgetRange}
                    onChange={(e) =>
                      updateField('budgetRange', e.target.value)
                    }
                    placeholder="Example: ₹50,000 / Flexible"
                    className={inputClass}
                  />

                </div>

              </div>

              {/* Timeline + Preferred Contact */}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div>

                  <label
                    htmlFor="contact-timeline"
                    className={labelClass}
                  >
                    Required Timeline
                  </label>

                  <input
                    id="contact-timeline"
                    type="text"
                    maxLength={100}
                    value={formData.timeline}
                    onChange={(e) =>
                      updateField('timeline', e.target.value)
                    }
                    placeholder="Example: 1 week / Flexible"
                    className={inputClass}
                  />

                </div>

                <div>

                  <label
                    htmlFor="contact-preferred"
                    className={labelClass}
                  >
                    Preferred Contact
                  </label>

                  <select
                    id="contact-preferred"
                    value={formData.preferredContact}
                    onChange={(e) =>
                      updateField(
                        'preferredContact',
                        e.target.value
                      )
                    }
                    className={inputClass}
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

              {/* Project Details */}

              <div>

                <label
                  htmlFor="contact-message"
                  className={labelClass}
                >
                  Tell Us About Your Project
                </label>

                <textarea
                  id="contact-message"
                  rows={8}
                  maxLength={5000}
                  value={formData.message}
                  onChange={(e) =>
                    updateField('message', e.target.value)
                  }
                  placeholder={`Tell us anything you want.

For example:

• Type of house or project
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
• Any special requirements

Or simply explain your idea in your own words...`}
                  className={`${inputClass} resize-none leading-relaxed`}
                />

                <p className="text-right text-[10px] text-[#6F6A60] mt-1.5">
                  {formData.message.length}/5000 characters
                </p>

              </div>

              {/* File Upload */}

              <div>

                <label
                  htmlFor="contact-file"
                  className={labelClass}
                >
                  Upload Reference / Site File
                </label>

                <div className="relative border-2 border-dashed border-[#D6CCBB] hover:border-[#A8895B]/50 rounded-xl p-5 text-center bg-[#F5F1E8] transition-colors">

                  <input
                    id="contact-file"
                    type="file"
                    accept="image/jpeg,image/png,image/webp,application/pdf,.dwg,.skp"
                    onChange={handleFileChange}
                    className="w-full text-xs text-[#6F6A60] file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-[#A8895B] file:text-white file:font-semibold"
                  />

                  <div className="flex flex-col items-center justify-center gap-2 text-[#6F6A60] mt-3">

                    <Upload className="w-6 h-6 text-[#A8895B]" />

                    <span className="text-xs font-medium text-[#1C1C1A]">

                      {uploadedFileName
                        ? `Attached: ${uploadedFileName}`
                        : 'Upload your site plan, sketch or reference'}

                    </span>

                    <span className="text-[10px] text-[#6F6A60]">
                      JPG, PNG, WEBP, PDF, DWG, SKP — Maximum 10 MB
                    </span>

                  </div>

                </div>

              </div>

              {/* Submit Button */}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl bg-[#A8895B] hover:bg-[#B99B6B] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold uppercase tracking-widest text-xs shadow-xl transition-all flex items-center justify-center gap-2"
              >

                {isSubmitting ? (
                  <>
                    <Sparkles className="w-4 h-4 animate-pulse" />
                    <span>Sending Request...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Submit My Project Requirement</span>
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
