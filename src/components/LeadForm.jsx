import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, AlertCircle, Send, Loader2 } from 'lucide-react';
import { industries } from '../data/industries';
import { PROJECT_ID } from '../config/site';

export default function LeadForm({ title, subtitle, variant = 'inline' }) {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    industry: '',
    email: '',
    phone: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState('');

  const requiredFields = ['name', 'company', 'email', 'message'];

  function validate() {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required.';
    if (!formData.company.trim()) newErrors.company = 'Company name is required.';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim()) newErrors.message = 'Please tell us how we can help.';
    return newErrors;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const payload = {
        projectId: PROJECT_ID,
        name: formData.name,
        email: formData.email,
        phone: formData.phone || undefined,
        company: formData.company,
        message: formData.industry
          ? `Industry: ${formData.industry}\n\n${formData.message}`
          : formData.message,
      };

      const res = await fetch('https://studio.forgegrowth.agency/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error(`Server responded with status ${res.status}`);
      }

      setStatus('success');
    } catch (err) {
      setStatus('error');
      setErrorMessage(
        'Something went wrong. Please try again or contact us directly.'
      );
    }
  }

  const isModal = variant === 'modal';

  const inputBase =
    'w-full rounded-xl border bg-[rgba(255,255,255,0.04)] px-4 py-3 text-sm text-[#f0f0ec] placeholder-[#6b7280] outline-none transition-colors focus:border-[#cd3e2d] focus:ring-1 focus:ring-[#cd3e2d]/30';
  const inputNormal = 'border-[rgba(255,255,255,0.1)]';
  const inputError = 'border-[#cd3e2d]/60 bg-[rgba(205,62,45,0.05)]';

  const labelClass = 'mb-1.5 block text-xs font-medium tracking-[0.08em] uppercase text-[#9ca3af]';
  const errorClass = 'mt-1.5 flex items-center gap-1 text-xs text-[#cd3e2d]';

  return (
    <div
      className={`relative w-full ${
        isModal
          ? 'rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[#0f172a] p-6 shadow-2xl'
          : 'rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.02)] p-8'
      }`}
    >
      {(title || subtitle) && (
        <div className="mb-8">
          {title && (
            <h3
              className={`font-display font-semibold tracking-tight text-[#f0f0ec] ${
                isModal ? 'text-xl' : 'text-2xl'
              }`}
            >
              {title}
            </h3>
          )}
          {subtitle && (
            <p className="mt-2 text-sm leading-relaxed text-[#9ca3af]">{subtitle}</p>
          )}
          <div className="mt-4 h-px w-12 bg-[#cd3e2d]" />
        </div>
      )}

      <AnimatePresence mode="wait">
        {status === 'success' ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center py-10 text-center"
          >
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[rgba(205,62,45,0.12)]">
              <CheckCircle className="h-8 w-8 text-[#cd3e2d]" strokeWidth={1.5} />
            </div>
            <h4 className="font-display text-xl font-semibold text-[#f0f0ec]">
              Message received.
            </h4>
            <p className="mt-3 max-w-[40ch] text-sm leading-relaxed text-[#9ca3af]">
              Thank you for reaching out. Our team will review your details and get back to you shortly to schedule your strategy call.
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="grid gap-5 sm:grid-cols-2">
              {/* Full Name */}
              <div>
                <label htmlFor="lead-name" className={labelClass}>
                  Full Name <span className="text-[#cd3e2d]">*</span>
                </label>
                <input
                  id="lead-name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Rajesh Kumar"
                  className={`${inputBase} ${errors.name ? inputError : inputNormal}`}
                  aria-required="true"
                  aria-describedby={errors.name ? 'error-name' : undefined}
                />
                {errors.name && (
                  <p id="error-name" className={errorClass} role="alert">
                    <AlertCircle className="h-3 w-3 flex-shrink-0" />
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Company Name */}
              <div>
                <label htmlFor="lead-company" className={labelClass}>
                  Company Name <span className="text-[#cd3e2d]">*</span>
                </label>
                <input
                  id="lead-company"
                  type="text"
                  name="company"
                  autoComplete="organization"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Acme Engineering Ltd."
                  className={`${inputBase} ${errors.company ? inputError : inputNormal}`}
                  aria-required="true"
                  aria-describedby={errors.company ? 'error-company' : undefined}
                />
                {errors.company && (
                  <p id="error-company" className={errorClass} role="alert">
                    <AlertCircle className="h-3 w-3 flex-shrink-0" />
                    {errors.company}
                  </p>
                )}
              </div>

              {/* Industry */}
              <div>
                <label htmlFor="lead-industry" className={labelClass}>
                  Industry
                </label>
                <select
                  id="lead-industry"
                  name="industry"
                  value={formData.industry}
                  onChange={handleChange}
                  className={`${inputBase} ${inputNormal} cursor-pointer appearance-none`}
                >
                  <option value="" style={{ background: '#0f172a' }}>
                    Select your industry
                  </option>
                  {industries.map((ind) => (
                    <option key={ind.id} value={ind.name} style={{ background: '#0f172a' }}>
                      {ind.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Email */}
              <div>
                <label htmlFor="lead-email" className={labelClass}>
                  Email Address <span className="text-[#cd3e2d]">*</span>
                </label>
                <input
                  id="lead-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="rajesh@acmeeng.com"
                  className={`${inputBase} ${errors.email ? inputError : inputNormal}`}
                  aria-required="true"
                  aria-describedby={errors.email ? 'error-email' : undefined}
                />
                {errors.email && (
                  <p id="error-email" className={errorClass} role="alert">
                    <AlertCircle className="h-3 w-3 flex-shrink-0" />
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Phone */}
              <div className="sm:col-span-2">
                <label htmlFor="lead-phone" className={labelClass}>
                  Phone Number
                </label>
                <input
                  id="lead-phone"
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  className={`${inputBase} ${inputNormal}`}
                />
              </div>

              {/* Message */}
              <div className="sm:col-span-2">
                <label htmlFor="lead-message" className={labelClass}>
                  How can we help? <span className="text-[#cd3e2d]">*</span>
                </label>
                <textarea
                  id="lead-message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your current sales challenges, target customers, or what you'd like to achieve..."
                  className={`${inputBase} resize-none ${errors.message ? inputError : inputNormal}`}
                  aria-required="true"
                  aria-describedby={errors.message ? 'error-message' : undefined}
                />
                {errors.message && (
                  <p id="error-message" className={errorClass} role="alert">
                    <AlertCircle className="h-3 w-3 flex-shrink-0" />
                    {errors.message}
                  </p>
                )}
              </div>
            </div>

            {/* Network error */}
            {status === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 flex items-start gap-2 rounded-xl border border-[#cd3e2d]/30 bg-[rgba(205,62,45,0.08)] px-4 py-3"
                role="alert"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#cd3e2d]" />
                <p className="text-sm text-[#f0f0ec]">{errorMessage}</p>
              </motion.div>
            )}

            <div className="mt-6">
              <motion.button
                type="submit"
                disabled={status === 'submitting'}
                whileHover={{ scale: status === 'submitting' ? 1 : 1.02 }}
                whileTap={{ scale: status === 'submitting' ? 1 : 0.98 }}
                transition={{ duration: 0.15 }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#cd3e2d] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#b83526] disabled:cursor-not-allowed disabled:opacity-70"
                aria-label="Submit lead form"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Book Your Free Strategy Call
                  </>
                )}
              </motion.button>
              <p className="mt-3 text-center text-xs text-[#6b7280]">
                No commitment required. Our team typically responds within one business day.
              </p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}