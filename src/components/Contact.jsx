import React, { useState } from 'react';
import { submitContactForm } from '../service/API';

// Decorative vectors
import FooterVectorTopRight from '../assets/Footer Vector.png';
import FooterVectorBottomLeft from '../assets/Footer Vector1.png';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState(null);
  const [validationErrors, setValidationErrors] = useState({});
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (validationErrors[name]) setValidationErrors((v) => ({ ...v, [name]: null }));
  };

  const validate = () => {
    const errors = {};
    if (!form.name.trim()) errors.name = 'Name is required.';
    if (!form.email.trim()) errors.email = 'Email is required.';
    else if (!emailRegex.test(form.email)) errors.email = 'Invalid email format.';
    if (!form.message.trim()) errors.message = 'Message is required.';
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    if (!validate()) {
      setStatus({ type: 'error', message: 'Please correct the highlighted fields.' });
      return;
    }

    setStatus({ type: 'loading', message: 'Submitting your story...' });

    try {
      const response = await submitContactForm(form);
      console.log('✅ Successful API Response Data:', response.data);
      setStatus({ type: 'success', message: 'Form Submitted Successfully!' });
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch (error) {
      console.error('API Submission Error:', error);
      const errorMessage =
        error.response?.data?.message || 'Submission failed. Please try again.';
      setStatus({ type: 'error', message: errorMessage });
    }
  };

  return (
    <section
      className="relative w-full flex items-center 
                 pt-32 sm:pt-36 md:pt-40 lg:pt-48 
                 pb-16 sm:pb-20 md:pb-24 font-sans lg:overflow-hidden"
    >
      {/* Decorative Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(circle, #fcfcfc 1px, transparent 1px)',
            backgroundSize: '20px 20px',
            opacity: 0.8,
          }}
        />
      </div>

      {/* Decorative Vectors */}
      <img
        src={FooterVectorTopRight}
        alt="Decorative pattern top right"
        className=" fixed top-0 right-0 w-1/3 lg:w-1/4 h-auto opacity-80 object-contain mix-blend-multiply"
      />
      <img
        src={FooterVectorBottomLeft}
        alt="Decorative pattern bottom left"
        className=" fixed bottom-0 left-0 w-1/3 lg:w-1/4 h-auto opacity-80 object-contain mix-blend-multiply"
      />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-6 lg:-mt-30 relative z-10 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">
          
          {/* Left Column — Text */}
          <div className="text-center md:text-left order-2 md:order-1 space-y-5">
            <p className="text-base sm:text-lg md:text-xl text-gray-800 leading-relaxed">
              Whether you have an idea, a question, or simply want to explore how we can
              work together, <strong>we're just a message away.</strong>
            </p>
            <p className="text-sm sm:text-base md:text-lg text-gray-700 font-medium">
              Let’s catch up over coffee.<br />
              Great stories always begin with a good conversation.
            </p>
          </div>

          {/* Right Column — Contact Form */}
          <div className="order-1 md:order-2 w-full max-w-sm sm:max-w-md mx-auto md:mx-0">
            <div className="mb-6 text-center md:text-left">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-gray-900 mb-2 font-serif">
                Join the Story
              </h2>
              <p className="text-gray-600 text-sm sm:text-base">
                Ready to bring your vision to life? Let’s talk.
              </p>
            </div>

            {/* Status Message */}
            {status && (
              <div
                className={`py-2 px-3 rounded text-sm text-center mb-4 -mt-4 ${
                  status.type === 'success'
                    ? 'bg-green-100 text-green-700'
                    : status.type === 'error'
                    ? 'bg-red-100 text-red-700'
                    : 'bg-gray-100 text-gray-700'
                }`}
                role="status"
              >
                {status.message}
              </div>
            )}

            {/* Form */}
            <form className="space-y-4" onSubmit={handleSubmit} noValidate>
              {/* Name */}
              <div>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your name*"
                  value={form.name}
                  onChange={handleChange}
                  className={`h-11 w-full px-3 py-2 border rounded-lg text-base shadow-sm bg-white focus:ring-2 
                  ${
                    validationErrors.name
                      ? 'border-red-500 focus:ring-red-500'
                      : 'border-gray-300 focus:ring-red-500'
                  }`}
                />
                {validationErrors.name && (
                  <p className="text-xs text-red-600 mt-1">{validationErrors.name}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Your email*"
                  value={form.email}
                  onChange={handleChange}
                  className={`h-11 w-full px-3 py-2 border rounded-lg text-base shadow-sm bg-white focus:ring-2 
                  ${
                    validationErrors.email
                      ? 'border-red-500 focus:ring-red-500'
                      : 'border-gray-300 focus:ring-red-500'
                  }`}
                />
                {validationErrors.email && (
                  <p className="text-xs text-red-600 mt-1">{validationErrors.email}</p>
                )}
              </div>

              {/* Phone (Optional) */}
              <div>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="Phone"
                  value={form.phone}
                  onChange={handleChange}
                  className="h-11 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 text-base shadow-sm bg-white"
                />
              </div>

              {/* Message */}
              <div>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Your message*"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  className={`w-full h-20 px-3 py-2 border rounded-lg text-base shadow-sm bg-white resize-y focus:ring-2 
                  ${
                    validationErrors.message
                      ? 'border-red-500 focus:ring-red-500'
                      : 'border-gray-300 focus:ring-red-500'
                  }`}
                />
                {validationErrors.message && (
                  <p className="text-xs text-red-600 mt-1">{validationErrors.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={status?.type === 'loading'}
                  className={`px-6 py-2 rounded-lg text-white font-semibold shadow-md transition duration-200 transform 
                  ${
                    status?.type === 'loading'
                      ? 'bg-red-400 cursor-not-allowed'
                      : 'bg-red-600 hover:bg-red-700 hover:scale-105'
                  }`}
                >
                  {status?.type === 'loading' ? 'Sending...' : 'Submit'}
                </button>
              </div>
            </form>

            {/* Contact Links */}
            <div className="text-center md:text-left mt-6 border-t border-gray-200 pt-4">
              <a
                href="mailto:vernita@varnanfilms.co.in"
                className="text-red-700 hover:underline text-sm font-medium mr-4"
              >
                vernita@varnanfilms.co.in
              </a>
              <a
                href="tel:+919873684567"
                className="text-red-700 hover:underline text-sm font-medium"
              >
                +91 98736 84567
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
